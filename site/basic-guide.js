import {$, node, dialogIsOpen, showDialog} from './dom.js';
import {amapUrl} from './amap.js';
import {createPlaceSearch} from './place-search.js';

function navigation(place, geo, text = '高德导航') {
  const name = place.featured ? '居之林民宿' : place.displayName || place.n;
  const link = node('a', 'btn', text);
  link.href = amapUrl(place, name, geo);
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.setAttribute('aria-label', '用高德地图导航到' + name);
  return link;
}

export function openBasicGuide(data) {
  const dialog = $('#basic-guide');
  if (dialogIsOpen(dialog)) return;
  const places = data?.places || [];
  const featured = places.find(p => p.featured);
  const lodge = $('#basic-guide-lodge');
  lodge.querySelector('a')?.remove();
  if (featured?.address) lodge.querySelector('p').textContent = featured.address;
  if (featured && data.geo) lodge.append(navigation(featured, data.geo));

  const routeList = $('#basic-guide-routes');
  routeList.replaceChildren();
  for (const route of data?.routes || []) {
    const detail = node('details');
    detail.append(node('summary', '', route.name + ' · ' + route.duration), node('p', '', route.summary));
    const stops = node('ol');
    for (const stop of route.stops) stops.append(node('li', '', stop.n));
    detail.append(stops);routeList.append(detail);
  }
  const search = $('#basic-guide-search');
  const results = $('#basic-guide-places');
  const index = createPlaceSearch(places);
  const popular = ['化城寺','肉身宝殿','百岁宫','天台禅寺','凤凰松','三角洲车站','迎仙桥游客服务分中心'];
  function render() {
    const query = search.value.trim();
    const found = query ? index.search(query) : popular.map(name => places.find(p => p.n === name)).filter(Boolean);
    results.replaceChildren();
    if (!found.length) {
      results.append(node('li', '', query ? '没有匹配的地点。试试寺庙、景点或车站名称。' : '地点资料暂时无法加载。'));
      return;
    }
    for (const place of found.slice(0, 12)) {
      const item = node('li'), info = node('div');
      info.append(node('b', '', place.displayName || (place.featured ? '居之林民宿' : place.n)));
      if (place.address || place.zone) info.append(node('small', '', place.address || place.zone));
      item.append(info);
      if (data.geo && Number.isFinite(place.x) && Number.isFinite(place.z)) item.append(navigation(place, data.geo, '导航'));
      results.append(item);
    }
    if (found.length > 12) results.append(node('li', '', '还有 ' + (found.length - 12) + ' 处。输入更具体的名称可缩小范围。'));
  }
  search.disabled = !places.length;
  search.oninput = render;
  render();
  showDialog(dialog);
}
