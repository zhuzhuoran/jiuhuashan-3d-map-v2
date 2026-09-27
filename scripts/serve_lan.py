"""Serve site/ to phones on the same Wi-Fi, over HTTP and HTTPS on one port (development only).

Recent iPhone Safari upgrades a typed address to https:// by itself; a plain HTTP server then only receives a TLS
handshake it cannot answer, and the page never loads. This server peeks at each connection: a TLS ClientHello (first
byte 0x16) is answered with a self-signed certificate for this Mac's LAN addresses, anything else is served as plain
HTTP. Safari shows a one-time "not private" warning for the self-signed certificate.

    python3 scripts/serve_lan.py [port]        # default 8770; Ctrl+C to stop
"""
import ipaddress
import socket
import ssl
import subprocess
import sys
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / 'site'
CERT_DIR = ROOT / 'build' / 'lan-cert'


def lan_ips():
    """Private IPv4 addresses of this machine (macOS interfaces first, then the default-route address)."""
    ips = []
    try:
        for name in subprocess.run(['ifconfig', '-l'], capture_output=True, text=True).stdout.split():
            ip = subprocess.run(['ipconfig', 'getifaddr', name], capture_output=True, text=True).stdout.strip()
            if ip:
                ips.append(ip)
    except FileNotFoundError:
        pass
    try:
        with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as s:
            s.connect(('192.168.0.1', 9))  # no packet is sent; this only picks the outgoing interface
            ips.append(s.getsockname()[0])
    except OSError:
        pass
    proxy_range = ipaddress.ip_network('198.18.0.0/15')  # fake-IP adapters of proxy apps (Surge, Clash)
    usable = {ip for ip in ips if (a := ipaddress.ip_address(ip)).is_private and not a.is_loopback and not a.is_link_local and a not in proxy_range}
    return sorted(usable)


def certificate(ips):
    """Self-signed server certificate covering the LAN addresses; regenerated when they change."""
    CERT_DIR.mkdir(parents=True, exist_ok=True)
    cert, key, stamp = CERT_DIR / 'cert.pem', CERT_DIR / 'key.pem', CERT_DIR / 'ips.txt'
    wanted = ','.join(ips)
    if cert.exists() and key.exists() and stamp.exists() and stamp.read_text() == wanted:
        return cert, key
    san = ','.join([f'IP:{ip}' for ip in ips] + ['IP:127.0.0.1', 'DNS:localhost'])
    config = CERT_DIR / 'openssl.cnf'
    config.write_text('[req]\ndistinguished_name=dn\nx509_extensions=v3\nprompt=no\n[dn]\nCN=Jiuhua local preview\n'
                      f'[v3]\nsubjectAltName={san}\nextendedKeyUsage=serverAuth\nbasicConstraints=critical,CA:FALSE\n'
                      'keyUsage=critical,digitalSignature,keyEncipherment\n')
    subprocess.run(['openssl', 'req', '-x509', '-newkey', 'rsa:2048', '-nodes', '-sha256', '-days', '365',
                    '-keyout', str(key), '-out', str(cert), '-config', str(config)], check=True, capture_output=True)
    stamp.write_text(wanted)
    return cert, key


class Handler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-cache')  # phones always revalidate, so edits show up on reload
        super().end_headers()


class DualServer(ThreadingHTTPServer):
    daemon_threads = True

    def __init__(self, address, handler, context):
        super().__init__(address, handler)
        self.context = context

    def finish_request(self, request, client_address):
        request.settimeout(30)
        try:
            tls = request.recv(1, socket.MSG_PEEK) == b'\x16'
        except OSError:
            return
        if tls:
            try:
                request = self.context.wrap_socket(request, server_side=True)
            except (ssl.SSLError, OSError):
                return  # e.g. the browser declined the self-signed certificate; it may retry over plain HTTP
        try:
            self.RequestHandlerClass(request, client_address, self)
        finally:
            if tls:
                request.close()


def main():
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8770
    ips = lan_ips()
    cert, key = certificate(ips)
    context = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER)
    context.load_cert_chain(cert, key)
    server = DualServer(('0.0.0.0', port), partial(Handler, directory=str(SITE)), context)
    for ip in ips:
        print(f'http://{ip}:{port}/   (https://{ip}:{port}/ also works, with a certificate warning)', flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass


if __name__ == '__main__':
    main()
