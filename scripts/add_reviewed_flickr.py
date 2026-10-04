"""Apply this batch's editorial photo selections from stored Flickr evidence."""
import hashlib,json,shutil
from pathlib import Path
from PIL import Image
from research_places import ROOT,OUT,save

SELECTIONS = [
 ('凤凰松','480936526','凤凰松古树与围栏，2006年实拍','逐张核对树干分叉、平展长枝、支撑架和石栏布局；与独立作者huimu的37995419172（画面明确写“凤凰古松”）及38026221581（凤凰松简介碑）一致。林业部门对其凤冠、凤尾状树姿的描述亦相符。'),
 ('祇园寺','31397099667','祇园禅寺山门与石狮','正面匾额“祇园禅寺”和文保标识可辨认；同作者在九华街区域的拍摄位置与寺院场景一致。'),
 ('百岁宫','31397096187','百岁宫山门与“护国万年禅寺”题额','正中匾额“护国万年禅寺”及两侧百岁宫文保碑可辨认，门洞和山门格局与已收录的百岁宫照片一致。'),
 ('化城寺','44519381480','化城寺正面山门与前庭','门额“化城寺”和前庭格局可清晰辨认，与既有化城寺照片一致。'),
 ('九华山历史文物馆','44519380470','化城寺藏经楼外观','匾额“藏经楼”可辨认；与同作者化城寺同一时段拍摄组相连。九华山文物馆位于化城寺，其藏经楼是既有资料与已收录照片明确对应的建筑；未把山下大愿文化园展馆配到这里。'),
 ('祇园寺','45423723515','祇园寺山门与两侧楼宇','门额“祇园禅寺”可辨认；是与正面山门不同的侧向视角。'),
 ('祇园寺','44519378270','祇园寺“东南第一山”匾额','拍摄坐标和相邻祇园寺正面照片连续，山门“东南第一山”及四天王题额可辨；没有把牌匾误配东崖。'),
 ('肉身宝殿','45612955654','肉身宝殿寺院群中的地藏殿','地藏殿题额可辨认；同作者拍摄坐标在神光岭肉身宝殿区域，建筑与既有收录场景一致。该图说明的是寺院群中的殿宇，未宣称为主殿内的肉身塔。'),
 ('肉身宝殿','32464219628','肉身宝殿前庭、香炉与殿宇','与同作者地藏殿照片拍摄位置一致，前庭与既有肉身宝殿寺院群照片吻合；未配到百岁宫肉身殿或小天台。'),
]


def main():
    path=ROOT/'research/place-photos/catalog.json';catalog=json.loads(path.read_text());ids={str(e.get('flickrPhotoId')) for e in catalog['photos']}
    for place,id,alt,verification in SELECTIONS:
        if id in ids:continue
        record=json.loads((OUT/'flickr'/f'photo-{id}.json').read_text()); model=next(p for p in record['models']['photo-models'] if p['id']==id)
        license=next(l for l in record['models']['license-models'] if l['id']==str(model['license']))
        assert license['url'].startswith('https://creativecommons.org/'), id
        content=(OUT/'review-previews'/f'full-{id}.jpg').read_bytes();width,height=Image.open(OUT/'review-previews'/f'full-{id}.jpg').size
        size=model['sizes']['k']; stats=next(p for p in record['models']['photo-stats-models'] if p['id']==id)
        dest=ROOT/'site/media/places'/f'flickr-{id}.jpg';dest.write_bytes(content)
        source=f"https://www.flickr.com/photos/{model['owner'].get('pathAlias') or model['owner']['id']}/{id}/"
        entry={'place':place,'flickrPhotoId':id,'status':'verified','verifiedOn':'2026-10-04','verification':verification,'src':f'media/places/flickr-{id}.jpg','alt':alt,'width':width,'height':height,'author':model['owner'].get('realname') or model['owner']['username'],'takenAt':stats['dateTaken'][:10],'sourceName':'Flickr','sourceUrl':source,'license':license['name'],'licenseUrl':license['url'],'originalTitle':model['title'],'originalUrl':source+'sizes/o/','downloadUrl':'https:'+size['url'] if size['url'].startswith('//') else size['url'],'originalWidth':model.get('oWidth',width),'originalHeight':model.get('oHeight',height),'sha256':hashlib.sha256(content).hexdigest(),'bytes':len(content),'changes':'Flickr提供的2048像素版本；本项目未修改图像内容；ND许可缩略图仅等比缩小、不裁剪。'}
        evidence=OUT/'evidence'/f'flickr-{id}.json';save(evidence,{'retrievedAt':record['retrievedAt'],'url':source,'id':id,'title':model['title'],'owner':entry['author'],'takenAt':stats['dateTaken'],'license':license,'dimensions':[width,height],'downloadUrl':entry['downloadUrl'],'geo':record['models'].get('photo-geo-models'),'verification':verification});catalog['photos'].append(entry)
    catalog['method']='逐张查看原始尺寸照片，核对可辨招牌、独立作者照片、明确地点说明及可用坐标；日期、作者和CC许可取自照片原始页面。地点或授权未确认的候选进入独立审查清单。'
    path.write_text(json.dumps(catalog,ensure_ascii=False,indent=1)+'\n')
    print({'catalogPhotos':len(catalog['photos']),'batchPhotos':len(SELECTIONS)})


if __name__=='__main__':main()
