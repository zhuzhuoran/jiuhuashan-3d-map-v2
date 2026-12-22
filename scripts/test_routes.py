"""Regression checks for edge costs, provenance boundaries and generated itineraries."""
import importlib.util
import json
import math
import unittest
from unittest.mock import patch
from pathlib import Path

spec = importlib.util.spec_from_file_location('routes', Path(__file__).parent / 'r3/routes.py')
r = importlib.util.module_from_spec(spec)
spec.loader.exec_module(r)

class RoutesTest(unittest.TestCase):
    def test_walk_costs_and_path_types(self):
        for kinds in [('path', 'path'), ('steps', 'steps'), ('steps', 'path')]:
            with self.subTest(kinds=kinds), patch.object(r, 'height', return_value=0):
                net = ({0:[(1,kinds[0])], 1:[(2,kinds[1])], 2:[]}, {0:(0,0),1:(100,0),2:(200,0)}, [0,1,2])
                pts, got = r.shortest(net, 0, 2, True)
                self.assertEqual(got, list(kinds))
                expected = sum(r.walk_minutes(100, 0, k) for k in kinds)
                self.assertAlmostEqual(r.measure(pts, kinds=got)[3], expected)
                self.assertAlmostEqual(sum(s['minutes'] for s in r.route_segments(pts, got)), expected)

    def test_route_choice_uses_steps_penalty(self):
        net = ({0:[(1,'steps'),(2,'path')],1:[(3,'steps')],2:[(3,'path')],3:[]},
               {0:(0,0),1:(100,0),2:(100,50),3:(200,0)},[0,1,2,3])
        with patch.object(r, 'height', return_value=0):
            pts, kinds = r.shortest(net,0,3,True)
        self.assertIn((100,50),pts)
        self.assertEqual(kinds,['path','path'])

    def test_internal_and_terminal_connections(self):
        net = ({0:[(1,'steps')],1:[(0,'steps')]},{0:(0,0),1:(100,0)},[0,1])
        with patch.object(r,'WALK',net),patch.object(r,'height',return_value=0):
            pts, kinds = r.walk_part((-10,0),(110,0),[r.S(-5,0), (100,0), r.S(105,0)])
            segs = r.route_segments(pts,kinds)
        self.assertEqual(len(kinds),len(pts)-1)
        self.assertEqual([s['kind'] for s in segs],['direct','connector','steps','direct','connector'])
        self.assertTrue(segs[-1]['estimated'])
        self.assertTrue(segs[3]['estimated'])
        for a,b in zip(segs,segs[1:]): self.assertEqual(a['pts'][-1],b['pts'][0])

    def test_generated_routes_are_complete_and_consistent(self):
        for route in r.G['routes']:
            for leg in route['legs']:
                for p in leg['parts']:
                    if p['mode'] not in ('walk','bus'): continue
                    segs=p['segments']
                    self.assertEqual(segs[0]['pts'][0],p['pts'][0])
                    self.assertEqual(segs[-1]['pts'][-1],p['pts'][-1])
                    for a,b in zip(segs,segs[1:]): self.assertEqual(a['pts'][-1],b['pts'][0])
                    self.assertEqual(round(sum(s['m'] for s in segs)),p['m'])
                    if p['mode']=='walk': self.assertEqual(max(1,round(sum(s['minutes'] for s in segs))),p['minutes'])
            expected=sum(sum(p['minutes'] for p in l['parts'] if p['mode']=='walk') if l['minutesBy']=='估算' else l['minutes'] for l in route['legs'])
            self.assertEqual(expected,route['walkMinutes'])
        half=r.G['routes'][0]
        leg=next(l for l in half['legs'] if half['stops'][l['from']]['n']=='旃檀禅林')
        end=leg['parts'][0]['segments'][-1]
        self.assertEqual(end['kind'],'connector')
        self.assertTrue(100<end['m']<120)
        self.assertEqual([s['n'] for s in half['stops']][:2],['三角洲车站','肉身宝殿北门'])
        self.assertTrue(all(l['minutesBy']=='估算' for route in r.G['routes'] for l in route['legs']))

if __name__=='__main__': unittest.main()
