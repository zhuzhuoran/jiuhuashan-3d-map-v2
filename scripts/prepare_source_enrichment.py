"""Produce dated, source-attributed merchant facts with strict identity matching.

No review text, promotional promises, prices, hours, phone numbers or image
permissions are inferred. Ambiguous identities remain in the review manifest.
"""
import json,re
from pathlib import Path
from research_places import OUT,ROOT,save


def normalize(value):
    return re.sub(r'[\s·（）()\-，,。.：:]', '', value)


def main():
    places={p['n']:p for p in json.loads((ROOT/'site/data/geodata.json').read_text())['places']}
    confirmed=[];pending=[]
    for f in sorted((OUT/'sources').glob('*.json')):
        record=json.loads(f.read_text());text=record.get('text','')
        if 'hotels.ctrip.com' not in record['url'] or '酒店简介\n' not in text:
            continue
        name=record['places'][0]; place=places.get(name)
        if not place:continue
        title=record['title'].split('预订价格')[0]
        intro=text.split('酒店简介\n',1)[1].split('\n价格说明',1)[0]
        address=re.search(r'信息，酒店地址：\n([^\n]+)',text)
        address=address[1] if address else ''
        current=normalize(place.get('address','')); reported=normalize(address)
        identity=normalize(name)==normalize(title) and current and reported and (current in reported or reported in current)
        year=re.search(r'^开业：(\d{4})$',intro,re.M);reno=re.search(r'^装修：(\d{4})$',intro,re.M); rooms=re.search(r'^客房数：(\d+)$',intro,re.M)
        facts=[]
        if year and 1900 <= int(year[1]) <= 2026:facts.append(f'{year[1]}年开业')
        if reno and 1900 <= int(reno[1]) <= 2026:facts.append(f'{reno[1]}年装修')
        if rooms and 1 <= int(rooms[1]) <= 2000:facts.append(f'客房数为{rooms[1]}间')
        if not facts:continue
        # Restrict feature matching to the merchant's own introduction after its phone block.
        body=re.split(r'\n电话：\n[^\n]+(?:\n\d+)*\n',intro,maxsplit=1)
        body=body[-1] if len(body)>1 else ''
        feature_map=[(r'地暖','地暖'),(r'独立(?:观景)?阳台','独立阳台'),(r'全景落地窗|落地玻璃窗|落地窗','落地窗'),(r'巨幕影音|巨幕投影|投影仪','影音或投影设备'),(r'洗衣房','洗衣房'),(r'健身房','健身房'),(r'茶室','茶室'),(r'会议室','会议室'),(r'书吧','书吧'),(r'电梯','电梯')]
        features=[label for pattern,label in feature_map if any(not re.search(r'(?:无|没有|不设|暂无|未配)(?:\s|\w){0,3}$', body[max(0,m.start()-6):m.start()]) for m in re.finditer(pattern,body))]
        paragraph='携程酒店页面资料（2026年10月4日采集）记载：'+ '，'.join(facts)+'。'
        story=[{'kind':'提示','text':paragraph}]
        if re.search(r'(?:无|没有|不设|暂无)电梯',body):
            story.append({'kind':'提示','text':'携程酒店简介特别注明该住宿无电梯，上下楼需要走楼梯。携带大件行李或有登阶困难的旅客，可在预订前核对房间所在楼层。'})
        if features:story.append({'kind':'建筑','text':'该商家在携程“酒店简介”中介绍的空间或设施包括'+ '、'.join(features)+'。其中客房内设施可能因房型而异，实际配置以预订时对应房型的说明为准。'})
        evidence=OUT/'evidence'/f'ctrip-{f.stem}.json'
        save(evidence,{'url':record['url'],'retrievedAt':record['retrievedAt'],'title':record['title'],'place':name,'mapAddress':place.get('address'),'reportedAddress':address,'intro':intro,'identityCheck':'exact-normalized-name-and-address' if identity else 'address-or-name-review'})
        entry={'place':name,'status':'verified' if identity else 'needs-review','verification':'页面酒店名称与地图正式名一致，页面地址与地图地址经标点和空格标准化后一致或完整包含；仅采用酒店简介中的登记事实，并明确标注平台及采集日期。' if identity else '地址存在写法差异，需核实是否同一商家。','story':story,'sources':[{'name':'携程酒店商家资料（2026-10-04采集）','url':record['url'],'snapshot':str(evidence.relative_to(ROOT))}]}
        (confirmed if identity else pending).append(entry)
    save(OUT/'merchant-confirmed.json',confirmed);save(OUT/'merchant-pending.json',pending)
    print(json.dumps({'confirmed':len(confirmed),'pending':len(pending)},ensure_ascii=False))


if __name__=='__main__':main()
