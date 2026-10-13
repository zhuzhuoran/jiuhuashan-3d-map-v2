import hashlib
import importlib.util
import io
import json
from pathlib import Path
import tarfile
import tempfile
import unittest

MODULE = Path(__file__).with_name('release.py')
REV = 'a' * 40

class ReleaseTests(unittest.TestCase):
    def module(self):
        self.assertTrue(MODULE.exists(), 'release packaging/validation is not implemented')
        spec = importlib.util.spec_from_file_location('release', str(MODULE))
        assert spec is not None and spec.loader is not None
        module = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(module)
        return module

    def test_roundtrip_verifies_real_file_bytes_and_revision(self):
        mod = self.module()
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            site = root / 'site'
            site.mkdir()
            (site / 'index.html').write_bytes(b'<h1>map</h1>')
            (site / 'app.bundle.js').write_bytes(b'console.log("map")')
            archive = root / 'release.tgz'
            mod.package(site, REV, archive)
            dest = root / 'unpacked'
            manifest = mod.extract_verified(archive, dest, REV)
            self.assertEqual(manifest['revision'], REV)
            self.assertEqual((dest / 'site/index.html').read_bytes(), b'<h1>map</h1>')
            self.assertEqual(manifest['files']['index.html'], hashlib.sha256(b'<h1>map</h1>').hexdigest())

    def test_failed_live_check_restores_old_release(self):
        mod = self.module()
        self.assertTrue(hasattr(mod, 'activate'), 'Transactional activation is not implemented')
        class Backend:
            live = 'old'
            cleaned = False
            def prepare(self):
                pass
            def switch(self):
                self.live = 'new'
            def verify_live(self):
                raise RuntimeError('New release failed acceptance')
            def rollback(self):
                self.live = 'old'
            def cleanup_candidate(self):
                self.cleaned = True
        backend = Backend()
        with self.assertRaisesRegex(RuntimeError, 'acceptance'):
            mod.activate(backend)
        self.assertEqual(backend.live, 'old')
        self.assertTrue(backend.cleaned)

    def test_forced_command_only_accepts_fixed_deploy_operation(self):
        mod = self.module()
        self.assertTrue(hasattr(mod, 'parse_command'), 'Forced SSH command parser is missing')
        self.assertEqual(mod.parse_command('deploy ' + REV + ' ' + 'b' * 64), (REV, 'b' * 64))
        for value in ['bash', 'deploy ../root x', 'deploy ' + REV + ' ' + 'b' * 64 + '; id', 'deploy ' + 'A' * 40 + ' ' + 'b' * 64]:
            with self.assertRaises(ValueError):
                mod.parse_command(value)

    def test_archive_rejects_traversal_links_duplicates_and_tampering(self):
        mod = self.module()
        cases = [('site/../../escape', b'x', None), ('site/link', b'', 'symlink'), ('site/index.html', b'wrong', 'mismatch'), ('site/index.html', b'x', 'duplicate')]
        for name, data, special in cases:
            with self.subTest(case=special or name), tempfile.TemporaryDirectory() as tmp:
                root = Path(tmp)
                archive = root / 'bad.tgz'
                with tarfile.open(str(archive), 'w:gz') as tar:
                    info = tarfile.TarInfo(name)
                    info.size = len(data)
                    if special == 'symlink':
                        info.type = tarfile.SYMTYPE
                        info.linkname = '/etc/passwd'
                    tar.addfile(info, io.BytesIO(data))
                    if special == 'duplicate':
                        tar.addfile(info, io.BytesIO(data))
                    manifest = json.dumps({'revision': REV, 'files': {}}).encode()
                    info = tarfile.TarInfo('release.json')
                    info.size = len(manifest)
                    tar.addfile(info, io.BytesIO(manifest))
                with self.assertRaises(ValueError):
                    mod.extract_verified(archive, root / 'out', REV)
                self.assertFalse((root / 'escape').exists())

    def test_failed_candidate_never_switches_or_rolls_back_live(self):
        mod = self.module()
        class Backend:
            switched = False
            rolled_back = False
            cleaned = False
            def prepare(self):
                raise RuntimeError('Candidate rejected')
            def switch(self):
                self.switched = True
            def rollback(self):
                self.rolled_back = True
            def cleanup_candidate(self):
                self.cleaned = True
        backend = Backend()
        with self.assertRaisesRegex(RuntimeError, 'Candidate rejected'):
            mod.activate(backend)
        self.assertFalse(backend.switched)
        self.assertFalse(backend.rolled_back)
        self.assertTrue(backend.cleaned)

    def test_extended_metadata_is_rejected_before_tarfile_processes_it(self):
        from unittest.mock import patch
        mod = self.module()
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            archive = root / 'metadata-bomb.tgz'
            with tarfile.open(str(archive), 'w:gz', format=tarfile.PAX_FORMAT) as tar:
                info = tarfile.TarInfo('site/index.html')
                info.size = 1
                info.pax_headers = {'comment': 'x' * (2 * 1024 * 1024)}
                tar.addfile(info, io.BytesIO(b'x'))
            with patch.object(tarfile.TarInfo, '_proc_pax', side_effect=AssertionError('Unbounded extended metadata parser invoked')):
                with self.assertRaises(ValueError):
                    mod.extract_verified(archive, root / 'out', REV)

if __name__ == '__main__':
    unittest.main()
