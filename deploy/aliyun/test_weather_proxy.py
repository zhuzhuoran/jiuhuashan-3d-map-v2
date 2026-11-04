import json
import threading
import unittest
import urllib.error
import urllib.request
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parent))
import weather_proxy as wp  # noqa: E402

LIVE = {'status': '1', 'info': 'OK', 'lives': [{'province': '安徽', 'city': '青阳县', 'adcode': '341723', 'weather': '多云',
        'temperature': '14', 'winddirection': '东北', 'windpower': '≤3', 'humidity': '61', 'reporttime': '2026-11-05 11:00:00'}]}
FORECAST = {'status': '1', 'info': 'OK', 'forecasts': [{'city': '青阳县', 'adcode': '341723', 'reporttime': '2026-11-05 11:00:00',
            'casts': [{'date': '2026-11-05', 'week': '4', 'dayweather': '多云', 'nightweather': '小雨', 'daytemp': '17', 'nighttemp': '9'},
                      {'date': '2026-11-06', 'week': '5', 'dayweather': '小雨', 'nightweather': '阴', 'daytemp': '13', 'nighttemp': '8'}]}]}


class Fake:
    def __init__(self):
        self.calls, self.fail, self.t = [], False, 1000.0

    def fetch(self, ext):
        self.calls.append(ext)
        if self.fail:
            raise urllib.error.URLError('down')
        return LIVE if ext == 'base' else FORECAST

    def clock(self):
        return self.t


class NormalizeTest(unittest.TestCase):
    def test_shape(self):
        d = wp.normalize(LIVE, FORECAST)
        self.assertEqual(d['city'], '青阳县')
        self.assertEqual(d['now']['temp'], 14)
        self.assertEqual(d['days'][0], {'date': '2026-11-05', 'day': '多云', 'night': '小雨', 'high': 17, 'low': 9})
        self.assertNotIn('key', json.dumps(d))

    def test_error_answers_are_rejected(self):
        with self.assertRaises(ValueError):
            wp.normalize({'status': '0', 'info': 'INVALID_USER_KEY'}, FORECAST)
        with self.assertRaises(ValueError):
            wp.normalize(LIVE, {'status': '1', 'forecasts': [{'casts': [{'date': '2026-11-05', 'daytemp': 'x'}]}]})


class CacheTest(unittest.TestCase):
    def test_asks_amap_once_per_refresh(self):
        f = Fake(); w = wp.Weather(f.fetch, f.clock)
        for _ in range(50):
            body, age = w.get()
        self.assertEqual(f.calls, ['base', 'all'])
        f.t += wp.REFRESH
        w.get()
        self.assertEqual(len(f.calls), 4)

    def test_serves_stale_then_gives_up(self):
        f = Fake(); w = wp.Weather(f.fetch, f.clock)
        w.get(); f.fail = True
        f.t += wp.REFRESH + 1
        body, age = w.get()
        self.assertIsNotNone(body)
        n = len(f.calls)
        f.t += 10; w.get()
        self.assertEqual(len(f.calls), n, 'waits before asking again after a failure')
        f.t += wp.STALE
        self.assertEqual(w.get(), (None, None))

    def test_nothing_before_first_success(self):
        f = Fake(); f.fail = True
        self.assertEqual(wp.Weather(f.fetch, f.clock).get(), (None, None))


class HttpTest(unittest.TestCase):
    def setUp(self):
        self.f = Fake()
        self.srv = wp.Server(('127.0.0.1', 0), wp.handler_for(wp.Weather(self.f.fetch, self.f.clock)))
        threading.Thread(target=self.srv.serve_forever, daemon=True).start()
        self.base = 'http://127.0.0.1:%d' % self.srv.server_address[1]

    def tearDown(self):
        self.srv.shutdown(); self.srv.server_close()

    def test_weather_and_nothing_else(self):
        with urllib.request.urlopen(self.base + '/weather') as r:
            self.assertEqual(r.status, 200)
            self.assertIn('max-age', r.headers['Cache-Control'])
            self.assertEqual(json.loads(r.read().decode())['days'][1]['day'], '小雨')
        for path in ('/', '/weather/../etc', '/api/weather'):
            with self.assertRaises(urllib.error.HTTPError) as e:
                urllib.request.urlopen(self.base + path)
            self.assertEqual(e.exception.code, 404)

    def test_unavailable(self):
        self.f.fail = True
        with self.assertRaises(urllib.error.HTTPError) as e:
            urllib.request.urlopen(self.base + '/weather')
        self.assertEqual(e.exception.code, 503)


class InstallFilesTest(unittest.TestCase):
    def test_service_keeps_the_key_file_out_of_reach(self):
        here = Path(__file__).resolve().parent
        unit = (here / 'jiuhuashan-weather.service').read_text(encoding='utf-8')
        self.assertIn('EnvironmentFile=/etc/jiuhuashan-map/amap.env', unit)
        self.assertIn('DynamicUser=yes', unit)
        self.assertIn('ProtectSystem=strict', unit)
        conf = (here / 'nginx-weather.conf').read_text(encoding='utf-8')
        self.assertIn('proxy_pass http://127.0.0.1:8091/weather;', conf)
        self.assertIn('location = /api/weather', conf)


if __name__ == '__main__':
    unittest.main()
