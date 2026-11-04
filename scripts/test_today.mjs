import {test} from 'node:test';
import assert from 'node:assert/strict';
import {weatherRows,sunTimes} from '../site/today.js';
const W={city:'青阳县',days:[{date:'2026-11-05',day:'多云',night:'小雨',high:17,low:9},{date:'2026-11-06',day:'小雨',night:'小雨',high:13,low:8}]};
const alts={street:620,top:1310};

test('the county forecast is carried up to 九华街 and 天台 by height',()=>{
 const rows=Object.fromEntries(weatherRows(W,'2026-11-05',alts));
 assert.equal(rows['天气'],'多云转小雨');
 // 590 m above the county town: about 3.5 degrees colder; 天台, 1280 m: about 7.7
 assert.equal(rows['九华街'],'约 5–13°');
 assert.equal(rows['天台'],'约 1–9°');
 assert.equal(rows['明天'],'小雨 · 九华街约 4–9°');
});

test('no weather rows when the answer is missing, stale or broken',()=>{
 assert.deepEqual(weatherRows(null,'2026-11-05',alts),[]);
 assert.deepEqual(weatherRows(W,'2026-11-09',alts),[]);
 assert.deepEqual(weatherRows({days:[{date:'2026-11-05',day:'晴',high:null,low:3}]},'2026-11-05',alts),[]);
 assert.equal(weatherRows({days:[W.days[0]]},'2026-11-05',alts).length,3,'no 明天 row without tomorrow');
});

test('sunrise and sunset at 九华山 on 5 November',()=>{
 const {rise,set}=sunTimes(new Date(2026,10,5));
 assert.ok(Math.abs(rise-(6*60+26))<=2&&Math.abs(set-(17*60+19))<=2,`${rise} ${set}`);
});
