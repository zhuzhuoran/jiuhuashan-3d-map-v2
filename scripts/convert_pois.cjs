const fs=require('fs'),path=require('path'),coord=require('./lib/package/index.js');
const root=path.resolve(__dirname,'..');
const entries=['business-pois.json','restaurant-pois.json'].flatMap(f=>JSON.parse(fs.readFileSync(path.join(root,'research',f),'utf8')).entries);
for(const p of entries){const c=p.rawCoordinate;if(c.crs!=='BD-09')throw Error('unexpected CRS');const g=coord.bd09togcj02(c.longitude,c.latitude),w=coord.gcj02towgs84(...g);p.wgs84={longitude:w[0],latitude:w[1],method:'coordtransform 2.1.2 BD09 -> GCJ02 -> approximate WGS84',quality:'approximate_conversion_not_surveyed'};}
fs.writeFileSync(path.join(root,'research/converted-pois.json'),JSON.stringify(entries,null,2));console.log('Converted',entries.length,'public coordinates; original CRS retained.');
