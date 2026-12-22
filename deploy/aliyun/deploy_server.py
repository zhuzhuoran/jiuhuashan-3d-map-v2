#!/usr/bin/python3 -I
"""Root-owned, fixed-purpose deployment receiver. No arbitrary commands or images."""
import concurrent.futures
import fcntl
import hashlib
import json
import os
from pathlib import Path
import re
import shutil
import signal
import subprocess
import sys
import tempfile
import time
import urllib.parse
import urllib.request
import uuid

sys.path.insert(0, str(Path(__file__).resolve().parent))
from release import MARKER, activate, extract_verified, parse_command

ROOT = Path('/opt/jiuhuashan-map')
TOOLS = ROOT / 'auto'
LIVE = 'jiuhuashan-map-v2'
DOMAIN = 'map.example.com'  # set to your own domain before installing
MAX_ARCHIVE = 128 * 1024 * 1024


def command(*args, **kwargs):
    p = subprocess.run(args, universal_newlines=True, stdout=subprocess.PIPE, stderr=subprocess.PIPE, timeout=kwargs.get('timeout', 180))
    if p.returncode:
        raise RuntimeError('Command failed: %s\n%s' % (' '.join(args), p.stderr[-6000:]))
    return p.stdout.strip()


def docker(*args, **kwargs):
    return command('/usr/bin/docker', *args, **kwargs)


def inspect(name):
    return json.loads(docker('inspect', name))[0]


def healthy(name):
    for _ in range(60):
        state = inspect(name)['State']
        if state.get('Health', {}).get('Status') == 'healthy':
            return
        if not state.get('Running'):
            raise RuntimeError('Container stopped before acceptance')
        time.sleep(1)
    raise RuntimeError('Container health timed out')


class DockerBackend:
    def __init__(self, sha, context, manifest):
        self.sha, self.context, self.manifest = sha, context, manifest
        self.image = 'jiuhuashan-map-v2:' + sha
        self.candidate = LIVE + '-candidate-' + uuid.uuid4().hex[:12]
        self.backup = LIVE + '-auto-backup-' + time.strftime('%Y%m%d%H%M%S') + '-' + uuid.uuid4().hex[:8]
        self.previous = inspect(LIVE)
        self.renamed = False
        self.new_id = None
        if self.previous['HostConfig']['PortBindings'] != {'8080/tcp': [{'HostIp': '127.0.0.1', 'HostPort': '8080'}]} or self.previous['Mounts']:
            raise RuntimeError('Unexpected live container layout; requires operator review')
        if not self.previous['Config']['Image'].startswith('jiuhuashan-map-v2:'):
            raise RuntimeError('Unexpected live image')

    def verify_files(self, port):
        def check(item):
            name, expected = item
            url = 'http://127.0.0.1:%s/%s' % (port, urllib.parse.quote(name))
            with urllib.request.urlopen(url, timeout=20) as response:
                digest = hashlib.sha256(response.read()).hexdigest()
            if digest != expected:
                raise RuntimeError('Served file mismatch: ' + name)
        with concurrent.futures.ThreadPoolExecutor(max_workers=6) as pool:
            list(pool.map(check, self.manifest['files'].items()))
        with urllib.request.urlopen('http://127.0.0.1:%s/%s' % (port, MARKER), timeout=10) as response:
            marker = json.load(response)
        if marker.get('revision') != self.sha:
            raise RuntimeError('Served revision mismatch')

    def prepare(self):
        # Build recipes are trusted, root-owned server files, never from the upload.
        shutil.copyfile(str(TOOLS / 'Dockerfile'), str(self.context / 'Dockerfile'))
        shutil.copyfile(str(TOOLS / 'nginx.conf'), str(self.context / 'nginx.conf'))
        (self.context / 'site' / MARKER).write_text(json.dumps({'revision': self.sha}))
        docker('build', '--network', 'none', '--label', 'io.jiuhuashan.autodeploy=true', '--label', 'org.opencontainers.image.revision=' + self.sha, '-t', self.image, str(self.context), timeout=300)
        docker('run', '-d', '--name', self.candidate, '--restart', 'no', '--security-opt', 'no-new-privileges:true', '-p', '127.0.0.1::8080', self.image)
        healthy(self.candidate)
        port = inspect(self.candidate)['NetworkSettings']['Ports']['8080/tcp'][0]['HostPort']
        self.verify_files(port)
        print(json.dumps({'candidate': 'verified', 'files': len(self.manifest['files']), 'revision': self.sha}), flush=True)

    def switch(self):
        if inspect(LIVE)['Id'] != self.previous['Id']:
            raise RuntimeError('Live container changed during preparation')
        docker('stop', '--time', '10', LIVE)
        docker('rename', LIVE, self.backup)
        self.renamed = True
        self.new_id = docker('run', '-d', '--name', LIVE, '--restart', 'unless-stopped', '--network', 'bridge', '--security-opt', 'no-new-privileges:true', '-p', '127.0.0.1:8080:8080', '--log-driver', 'json-file', '--log-opt', 'max-size=10m', '--log-opt', 'max-file=3', self.image)

    def verify_live(self):
        healthy(LIVE)
        self.verify_files(8080)
        # Verify the real vhost and valid certificate, without depending on DNS.
        result = command('/usr/bin/curl', '-fsS', '--max-time', '20', '--resolve', DOMAIN + ':443:127.0.0.1', 'https://' + DOMAIN + '/' + MARKER)
        if json.loads(result).get('revision') != self.sha:
            raise RuntimeError('Public vhost acceptance failed')

    def rollback(self):
        if self.renamed:
            names = docker('ps', '-a', '--format', '{{.Names}}').splitlines()
            if LIVE in names:
                current = inspect(LIVE)
                if current['Config']['Image'] != self.image or current['Id'] == self.previous['Id']:
                    raise RuntimeError('Refusing to remove an unexpected container during rollback')
                docker('rm', '-f', LIVE)
            docker('rename', self.backup, LIVE)
        docker('start', self.previous['Id'])
        healthy(self.previous['Id'])
        print(json.dumps({'rollback': 'restored', 'container': self.previous['Id']}), flush=True)

    def cleanup_candidate(self):
        p = subprocess.run(['/usr/bin/docker', 'inspect', self.candidate], stdout=subprocess.PIPE, stderr=subprocess.PIPE)
        if p.returncode == 0:
            docker('rm', '-f', self.candidate)


def main():
    if os.geteuid() != 0 or len(sys.argv) != 3:
        raise ValueError('Invoke through the restricted deployment gate')
    sha, expected = parse_command('deploy ' + sys.argv[1] + ' ' + sys.argv[2])
    signal.signal(signal.SIGHUP, signal.SIG_IGN)
    os.umask(0o077)
    with (ROOT / 'auto-deploy.lock').open('a') as lock:
        fcntl.flock(lock, fcntl.LOCK_EX | fcntl.LOCK_NB)
        if shutil.disk_usage(str(ROOT)).free < 2 * 1024 ** 3:
            raise RuntimeError('Less than 2 GiB free; refusing deployment')
        releases = ROOT / 'auto-releases'
        releases.mkdir(exist_ok=True)
        with tempfile.TemporaryDirectory(prefix='upload-', dir=str(ROOT)) as incoming:
            archive = Path(incoming) / 'release.tgz'
            digest = hashlib.sha256()
            count = 0
            with archive.open('xb') as out:
                while True:
                    data = sys.stdin.buffer.read(1024 * 1024)
                    if not data:
                        break
                    count += len(data)
                    if count > MAX_ARCHIVE:
                        raise ValueError('Upload is too large')
                    digest.update(data)
                    out.write(data)
            if digest.hexdigest() != expected:
                raise ValueError('Upload SHA256 mismatch')
            context = releases / (sha + '-' + uuid.uuid4().hex[:8])
            try:
                manifest = extract_verified(archive, context, sha)
                backend = DockerBackend(sha, context, manifest)
                activate(backend)
            except Exception:
                if context.exists():
                    shutil.rmtree(str(context))
                raise
            result = {'revision': sha, 'container': inspect(LIVE)['Id'], 'image': backend.image, 'backup': backend.backup, 'files': len(manifest['files']), 'context': str(context)}
            temp = ROOT / 'auto-current.json.new'
            temp.write_text(json.dumps(result, sort_keys=True))
            os.replace(str(temp), str(ROOT / 'auto-current.json'))
            # Prune only stopped backups created by this receiver; keep the last two.
            backups = []
            for name in docker('ps', '-a', '--format', '{{.Names}}').splitlines():
                if re.fullmatch(LIVE + r'-auto-backup-[0-9]{14}-[0-9a-f]{8}', name):
                    backups.append(name)
            for name in sorted(backups)[:-2]:
                if not inspect(name)['State']['Running']:
                    docker('rm', name)
            # Retain three source releases. Existing manual backups are not touched.
            contexts = sorted([p for p in releases.iterdir() if p.is_dir() and not p.is_symlink() and re.fullmatch(r'[0-9a-f]{40}-[0-9a-f]{8}', p.name)], key=lambda p: p.stat().st_mtime)
            for p in contexts[:-3]:
                if p != context:
                    shutil.rmtree(str(p))
            print(json.dumps({'deployed': result}), flush=True)


if __name__ == '__main__':
    try:
        main()
    except Exception as exc:
        print('DEPLOYMENT FAILED: ' + str(exc), file=sys.stderr, flush=True)
        sys.exit(1)
