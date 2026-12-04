"""Swap the terrain to the Copernicus GLO-30 candidate (research/r3/terrain-report.json) with the artefact patch.

Current r2 terrain = AWS terrarium z14 (SRTM). The candidate is Copernicus GLO-30 DSM resampled to the same
257x257 grid (research/r3/terrain-candidate.json). The verifier found one artefact blob near 龙池瀑布 /
观瀑台 (up to +85 m); cells where Copernicus departs by more than 30 m from the median of SRTM, ALOS AW3D30
and NASADEM take the median of all four sources instead. Output keeps the exact encoding app.js expects (uint16 LE, 0.25 m steps).
Building bases are recomputed from this file by merge.py.
"""
import base64, json, struct
from pathlib import Path
from place_scope import keep_place
import numpy as np

ROOT = Path(__file__).resolve().parents[2]
R3 = ROOT / 'research/r3'
TMP = R3 / 'tmp-terrain'
LON0, LAT0, KX, KY = 117.8115, 30.482, 95950., 110900.

base_file = R3 / 'base-terrain-r2.json'
if not base_file.exists():
    base_file.write_text((ROOT / 'site/data/terrain.json').read_text())
cur = json.loads(base_file.read_text())
cand = json.loads((R3 / 'terrain-candidate.json').read_text())
W, D, N = cand['W'], cand['D'], cand['N']
assert (W, D, N) == (cur['W'], cur['D'], cur['N'])


def decode(m):
    return np.array(struct.unpack('<' + 'H' * N * N, base64.b64decode(m['h'])), dtype=np.float64).reshape(N, N) / 4


def sampler(name):
    arr = np.load(TMP / f'{name}.npy').astype(np.float64)
    t = json.loads((TMP / f'{name}_meta.json').read_text())['transform']
    def at(lon, lat):
        c = (lon - t[2]) / t[0] - .5
        r = (lat - t[5]) / t[4] - .5
        i, j = np.floor(c).astype(int), np.floor(r).astype(int)
        a, b = c - i, r - j
        i = np.clip(i, 0, arr.shape[1] - 2); j = np.clip(j, 0, arr.shape[0] - 2)
        return (arr[j, i] * (1 - a) + arr[j, i + 1] * a) * (1 - b) + (arr[j + 1, i] * (1 - a) + arr[j + 1, i + 1] * a) * b
    return at


Hc, Hn = decode(cur), decode(cand)
xs = -W / 2 + np.arange(N) * W / (N - 1)
zs = -D / 2 + np.arange(N) * D / (N - 1)
X, Z = np.meshgrid(xs, zs)
LON, LAT = LON0 + X / KX, LAT0 - Z / KY
alos, nasa = sampler('alos')(LON, LAT), sampler('nasadem')(LON, LAT)
# Robust patch: where Copernicus departs from the median of the other three sources (SRTM terrarium,
# ALOS AW3D30, NASADEM) by more than 30 m, take the median of all four. This removes the documented
# artefact blob near 龙池瀑布 / 观瀑台 without trusting any single DEM in steep gorges.
others = np.median(np.stack([Hc, alos, nasa]), axis=0)
bad = np.abs(Hn - others) > 30
H = Hn.copy()
H[bad] = np.median(np.stack([Hn, Hc, alos, nasa]), axis=0)[bad]
q = np.clip(np.round(H * 4), 0, 65535).astype('<u2')
out = dict(cur)
for obsolete in ('roads', 'water', 'cables', 'funi', 'town', 'routes'):
    out.pop(obsolete, None)
out['h'] = base64.b64encode(q.tobytes()).decode()
out['source'] = 'Copernicus GLO-30 DSM (ESA, via AWS open data), resampled to the r2 grid; cells departing >30 m from the other DEMs set to the 4-source median (Copernicus, SRTM, ALOS, NASADEM)'
out['places'] = [p for p in out.get('places', []) if keep_place(p)]
(ROOT / 'site/data/terrain.json').write_text(json.dumps(out, separators=(',', ':')))
d = H - Hc
report = {'patchedCells': int(bad.sum()), 'patchedBox': [float(LON[bad].min()), float(LAT[bad].min()), float(LON[bad].max()), float(LAT[bad].max())] if bad.any() else None,
          'newMinusR2': {'mean': round(float(d.mean()), 2), 'rms': round(float(np.sqrt((d ** 2).mean())), 2), 'maxAbs': round(float(np.abs(d).max()), 2)},
          'range': [round(float(H.min()), 1), round(float(H.max()), 1)]}
(R3 / 'terrain-applied.json').write_text(json.dumps(report, ensure_ascii=False, indent=1))
print(report)
