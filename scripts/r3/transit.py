"""Attach official scenic-area transport facts (routes, stop order, hours) to stations. Run after merge.py.

Source: 九华山风景区管委会《九华山游客服务中心各交通节点直通车》https://www.jiuhuashan.gov.cn/Content/show/773634.html
(retrieved 2026-09-27) and 《关于新开通及优化公交线路的通告》https://www.jiuhuashan.gov.cn/Content/show/730866.html.
Stops without a published coordinate are listed but not placed. Hours change with season and crowds (the page says
so); cards show the retrieval date.
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
P = ROOT / 'site/data/geodata.json'
G = json.loads(P.read_text())
SRC = {'name': '九华山风景区官网 · 交通节点直通车', 'url': 'https://www.jiuhuashan.gov.cn/Content/show/773634.html'}
SRC2 = {'name': '九华山风景区官网 · 公交线路通告', 'url': 'https://www.jiuhuashan.gov.cn/Content/show/730866.html'}
ROUTES = [
    {'id': 'bus', 'name': '上山/下山大巴', 'hours': '上山 6:00–17:00，下山 6:30–17:30（节假日延至 22:00）',
     'stops': ['九华山游客服务中心', '大愿文化园', '南庄', '迎仙桥'], 'note': '前三站在山下柯村新区，位于模型范围以外；去甘露寺需上车时告知司机。', 'sources': [SRC]},
    {'id': 'tiantai', 'name': '天台景区专线', 'hours': '九华街→天台 6:30–17:00；天台→九华街 7:00–17:30',
     'stops': ['虎形山', '神光岭', '月身宝殿', '小天台', '平冈', '上闵园', '吊兰桥', '凤凰松'], 'sources': [SRC, SRC2]},
    {'id': 'loop', 'name': '九华街区环线公交', 'hours': '夏季 6:30–17:00，冬季 7:00–17:00；15 分钟一班，单程 18 分钟',
     'stops': ['虎形山', '芙蓉桥', '月亮湾', '龙庵', '电影院', '三角洲', '消防站', '九华山庄', '虎形山'], 'sources': [SRC, SRC2]},
]
CABLEWAYS = [
    {'name': '天台索道', 'hours': '7:00–17:00', 'phone': '0566-3289022', 'match': ('天台索道',)},
    {'name': '花台索道', 'hours': '7:40–17:30', 'phone': '0566-2832188', 'match': ('花台索道',)},
    {'name': '百岁宫缆车', 'hours': '6:30–17:00', 'phone': '0566-2831633', 'match': ('百岁宫缆车',)},
]
# Station places in the map ↔ stop names used by the official routes.
STOP_OF = {'迎仙桥': ('迎仙桥',), '虎形山': ('虎形山', '虎型山'), '凤凰松': ('凤凰松车站', '凤凰松站'), '月身宝殿': ('肉身宝殿',),
           '小天台': ('小天台',), '上闵园': ('上闵园',), '龙庵': ('龙庵',)}
linked = []
for p in G['places']:
    info = []
    name = p['n']
    for r in ROUTES:
        for stop in dict.fromkeys(r['stops']):
            keys = STOP_OF.get(stop, ())
            station = p['category'] in ('transport', 'service') and any(k in name for k in keys)
            landmark = stop in ('月身宝殿', '小天台', '上闵园', '龙庵') and name in keys and p['category'] in ('temple', 'village')
            if station or landmark:
                info.append({'route': r['name'], 'stop': stop, 'hours': r['hours'], 'order': ' → '.join(r['stops'])})
    for c in CABLEWAYS:
        if p['category'] in ('transport', 'service') and any(k in name for k in c['match']):
            info.append({'route': c['name'], 'hours': c['hours'], 'phone': c['phone'], 'stop': name})
    if info:
        p['transit'] = info
        urls = {s['url'] for s in p.get('sources', [])}
        p['sources'] = p.get('sources', []) + [s for s in (SRC,) if s['url'] not in urls]
        linked.append(name)
G['transit'] = {'routes': ROUTES, 'cableways': [{k: v for k, v in c.items() if k != 'match'} for c in CABLEWAYS],
                'hotlines': {'旅游咨询投诉': '0566-2831288', '紧急救援': '0566-2821219'}, 'retrieved': '2026-09-27',
                'unlocatedStops': ['芙蓉桥', '月亮湾', '电影院', '三角洲', '消防站', '九华山庄', '神光岭', '平冈', '吊兰桥'],
                'sources': [SRC, SRC2]}
P.write_text(json.dumps(G, ensure_ascii=False, separators=(',', ':')))
print('stations/landmarks with transit info:', linked)
