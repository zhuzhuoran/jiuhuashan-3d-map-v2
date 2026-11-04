#!/usr/bin/env python3
"""今天 weather for the map: a tiny local service that asks 高德 for 青阳县's weather and hands the page a small JSON.

The 高德 Web服务 key lives only on the server (/etc/jiuhuashan-map/amap.env, read by systemd into AMAP_WEB_KEY); the
page never sees it. Answers are cached, so however many visitors open the map, 高德 is asked at most twice per refresh
(live weather and the four-day forecast). If 高德 cannot be reached, the last good answer is served for a while, then
503, and the page simply leaves the weather out.

Listens on 127.0.0.1 only; the host Nginx forwards https://jhsjuzhilin.cn/api/weather here (nginx-weather.conf).
Standard library only, Python 3.6+.
"""
import json
import os
import socketserver
import sys
import threading
import time
import urllib.parse
import urllib.request
from http.server import BaseHTTPRequestHandler, HTTPServer

CITY = '341723'  # 青阳县: 九华山 is a scenic area, not a district, so 高德 has no adcode of its own for it
API = 'https://restapi.amap.com/v3/weather/weatherInfo'
REFRESH = 30 * 60     # seconds a good answer is reused
STALE = 6 * 3600      # how long an old answer may stand in while 高德 cannot be reached
RETRY = 2 * 60        # after a failure, wait this long before asking 高德 again
TIMEOUT = 6


def number(v):
    try:
        return int(round(float(v)))
    except (TypeError, ValueError):
        return None


def normalize(live, forecast):
    """高德's two answers -> the page's shape. Raises ValueError when either is not a usable answer."""
    if live.get('status') != '1' or not live.get('lives'):
        raise ValueError('live: %s' % live.get('info'))
    if forecast.get('status') != '1' or not forecast.get('forecasts'):
        raise ValueError('forecast: %s' % forecast.get('info'))
    now, f = live['lives'][0], forecast['forecasts'][0]
    days = []
    for c in f.get('casts') or []:
        high, low = number(c.get('daytemp')), number(c.get('nighttemp'))
        if not c.get('date') or high is None or low is None:
            continue
        days.append({'date': c['date'], 'day': c.get('dayweather') or '', 'night': c.get('nightweather') or '',
                     'high': max(high, low), 'low': min(high, low)})
    if not days:
        raise ValueError('forecast: no days')
    return {
        'city': now.get('city') or f.get('city') or '',
        'reportTime': now.get('reporttime') or f.get('reporttime') or '',
        'now': {'weather': now.get('weather') or '', 'temp': number(now.get('temperature')),
                'wind': now.get('winddirection') or '', 'power': now.get('windpower') or '',
                'humidity': number(now.get('humidity'))},
        'days': days,
        'source': '高德开放平台 · 青阳县',
    }


def fetch_amap(key, extensions):
    q = urllib.parse.urlencode({'key': key, 'city': CITY, 'extensions': extensions, 'output': 'JSON'})
    with urllib.request.urlopen(API + '?' + q, timeout=TIMEOUT) as r:
        return json.loads(r.read().decode('utf-8'))


class Weather:
    """The cached answer. fetch(extensions) returns 高德's parsed JSON; clock() returns seconds."""

    def __init__(self, fetch, clock=time.time):
        self.fetch, self.clock, self.lock = fetch, clock, threading.Lock()
        self.body, self.at, self.failed_at = None, 0, None

    def get(self):
        """(json bytes, age in seconds) or (None, None) when there is nothing fit to serve."""
        with self.lock:
            t = self.clock()
            due = self.body is None or t - self.at >= REFRESH
            waiting = self.failed_at is not None and t - self.failed_at < RETRY
            if due and not waiting:
                try:
                    data = normalize(self.fetch('base'), self.fetch('all'))
                    self.body, self.at, self.failed_at = json.dumps(data, ensure_ascii=False).encode('utf-8'), t, None
                except Exception as e:  # network, HTTP, bad JSON, an error answer from 高德: keep what we have
                    self.failed_at = t
                    # only the error's kind, and the text of the ones raised here: a network error may quote the
                    # request URL, which carries the key
                    msg = type(e).__name__ + (': %s' % e if isinstance(e, ValueError) else '')
                    sys.stderr.write('weather refresh failed: %s\n' % msg)
            if self.body is None or t - self.at >= STALE:
                return None, None
            return self.body, int(t - self.at)


def handler_for(weather):
    class Handler(BaseHTTPRequestHandler):
        server_version = 'jiuhua-weather'
        sys_version = ''

        def do_GET(self):
            if self.path.split('?', 1)[0] != '/weather':
                return self.reply(404, b'{"error":"not found"}', 'no-store')
            body, age = weather.get()
            if body is None:
                return self.reply(503, b'{"error":"weather unavailable"}', 'no-store')
            self.reply(200, body, 'public, max-age=600', age)

        def reply(self, code, body, cache, age=None):
            self.send_response(code)
            self.send_header('Content-Type', 'application/json; charset=utf-8')
            self.send_header('Content-Length', str(len(body)))
            self.send_header('Cache-Control', cache)
            self.send_header('X-Content-Type-Options', 'nosniff')
            if age is not None:
                self.send_header('Age', str(age))
            self.end_headers()
            self.wfile.write(body)

        def log_message(self, fmt, *args):  # the host Nginx keeps the access log
            pass

    return Handler


class Server(socketserver.ThreadingMixIn, HTTPServer):
    daemon_threads = True


def main():
    key = os.environ.get('AMAP_WEB_KEY', '').strip()
    if not key:
        sys.exit('AMAP_WEB_KEY is not set (systemd reads it from /etc/jiuhuashan-map/amap.env)')
    port = int(os.environ.get('WEATHER_PORT', '8091'))
    weather = Weather(lambda ext: fetch_amap(key, ext))
    Server(('127.0.0.1', port), handler_for(weather)).serve_forever()


if __name__ == '__main__':
    main()
