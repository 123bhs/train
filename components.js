'use strict'
const $ = q=>document.querySelector(q)
const $$ = q=>[...document.querySelectorAll(q)]
const glyphs = {
  search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5.2 5.2"/>',
  save:'<path d="M6.8 3h10.4A1.8 1.8 0 0 1 19 4.8v16L12 16l-7 4.8v-16A1.8 1.8 0 0 1 6.8 3Z"/>',
  left:'<path d="m14.5 5.5-6.5 6.5 6.5 6.5"/>',
  right:'<path d="m9.5 5.5 6.5 6.5-6.5 6.5"/>',
  down:'<path d="m6 9 6 6 6-6"/>',
  close:'<path d="m6 6 12 12m0-12L6 18"/>',
  check:'<path d="m4 12 5 5 11-11"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1.4"/><rect x="3" y="14" width="7" height="7" rx="1.4"/><rect x="14" y="3" width="7" height="7" rx="1.4"/><rect x="14" y="14" width="7" height="7" rx="1.4"/>',
  list:'<path d="M8 5h13M8 12h13M8 19h13M3 5h.5M3 12h.5M3 19h.5"/>',
  filter:'<path d="M3 7h3m5 0h10M3 17h10m5 0h3"/><circle cx="8.5" cy="7" r="2.5"/><circle cx="15.5" cy="17" r="2.5"/>',
  gauge:'<path d="M3.2 18A10 10 0 1 1 20.8 18Z"/><path d="m12 14 5-6M5.5 12l1 .2m1.4-5.3.6 1M12 5v1"/> <circle cx="12" cy="14" r="1" />',
  bolt:'<path d="M13.8 2 4 13h7l-1 9 10-12h-7.3z"/>',
  train:'<rect x="5" y="2.5" width="14" height="16" rx="3.5"/><path d="M5 10.5h14M8.7 14.5h.1m6.5 0h.1m-7.2 4-2.7 3m10.2-3 2.7 3M10.2 6h3.6"/>',
  cars:'<path d="M2 18.5h20M6 15.5h14a1.5 1.5 0 0 0 1.5-1.5V6.5A1.5 1.5 0 0 0 20 5H9.5c-2 0-3.1.3-4 2l-3 5.5c-.8 1.5 0 3 3.5 3Zm0-6h3.5m4.1 0h.1m3.5 0h.1"/>',
  book:'<path d="M12 6C9 3.8 5.5 4 2 4.8v14c3.5-.8 7-1 10 1.2 3-2.2 6.5-2 10-1.2v-14C18.5 4 15 3.8 12 6Zm0 0v14"/>',
  compare:'<path d="M12 2v20M8 5H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h4m8 0h4a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-4"/>',
  track:'<path d="m9 2-5 20m11-20 5 20M7 5h10M5.5 10h13M4 15h16M2 20h20"/>',
  route:'<circle cx="6" cy="5" r="2.6"/><circle cx="18" cy="19" r="2.6"/><path d="M9 5h8.5a3.5 3.5 0 0 1 0 7h-11a3.5 3.5 0 0 0 0 7H15"/>',
  bulb:'<path d="M9 18h6m-5 3h4M8.5 15c0-2-3.5-3.3-3.5-7a7 7 0 0 1 14 0c0 3.7-3.5 5-3.5 7Z"/>',
  power:'<path d="M5 3v5h14V3M2 8h20M6 8v3a6 6 0 0 0 12 0V8m-6 9v5"/>',
  motor:'<circle cx="12" cy="12" r="9.5"/><path d="M8 16V8l4 5 4-5v8"/>',
  wheel:'<circle cx="12" cy="11" r="9"/><circle cx="12" cy="11" r="3"/><path d="M2 21h20"/>',
  wave:'<rect x="2" y="3" width="20" height="18" rx="3"/><path d="M5 12q3.5-8 7 0t7 0"/>',
  panto:'<path d="M4 20h16m-7 0-8-8 10-7M4 3h16"/>',
  info:'<circle cx="12" cy="12" r="9.5"/><path d="M12 11v5m0-9v.5"/>',
  chair:'<path d="M6 3h2l1 8a2 2 0 0 0 2 1.5h7a2 2 0 0 1 0 4H8a3 3 0 0 1-3-2.8l-1-8A2 2 0 0 1 6 3Zm6 14v4m-4 0h8"/>',
  dot:'<circle cx="12" cy="12" r="7"/>'
}
const icon = (name,n=20)=>`<svg aria-hidden="true" class="icon ic-${name}" width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${glyphs[name]}</svg>`
const navItems=[['trains','列车图鉴'],['lines','线路探索'],['learn','轨道课堂'],['compare','车型对比']]
function header(page){
  $('#top').innerHTML=`<div class="wrap navinner">
    <a class="brand" href="#trains"><img src="assets/mark.svg" alt="" width="46" height="36">轨道之旅</a>
    <nav>${navItems.map(([h,label])=>`<a href="#${h}" ${h===page?'aria-current="page"':''}>${label}</a>`).join('')}</nav>
    <div class="toolbar">
      <button class="searchbox" data-action="search" aria-label="搜索车型、线路和知识">${icon('search',19)}<span>搜索车型、线路…</span><kbd>/</kbd></button>
      <a class="favorites" href="#saved" ${page==='saved'?'aria-current="page"':''}>${icon('save',20)}<span>我的收藏</span></a>
    </div>
  </div>`
}
const savedLabel=(id,on)=> (on?'取消收藏 ':'收藏 ')+id
function bookmark(id,cls=''){
  const on=state.saved.has(id)
  return `<button class="bookmark ${cls}" data-save="${id}" title="${savedLabel(id,on)}" aria-pressed="${on}" aria-label="${savedLabel(id,on)}">${icon('save',19)}</button>`
}
const art = t=>t.sh?shArt(t.sh):`<div class="art"><div class="photo sheet-${t.art[0]} cell-${t.art[1]}" role="img" aria-label="${t.id} 外观插画"></div></div>`
const badge = t=>`<span class="badge ${t.metro?'metro':t.family==='和谐号'?'hexie':'fuxing'}">${t.sh?.history?'历史车型':t.metro?t.city+'地铁':t.family}</span>`
function specs(t,large=false){
  const p = large?20:16
  return `<div class="specs">
     <span title="${t.metro?'最高运营速度':'车型速度等级'}">${icon('gauge',p)}${t.speed} km/h</span>
     <span>${icon('cars',p)}${t.n} 辆${large?'编组':''}</span>
     <span>${icon('bolt',p)}${t.ratio}</span>
  </div>`
}
function card(t){
  return `<article class="train-card${t.sh?' sh-card':''}"><a class="cardlink" href="#train/${t.id}">${art(t)}
    <div class="card-text"><div class="card-title"><h3>${t.id}${t.sh?`<span class="sh-nick">${t.sh.nick}</span>`:''}</h3>${badge(t)}</div>${specs(t)}</div></a>${bookmark(t.id)}</article>`
}
const features=['CR400AF','CR300AF','CRH380A']
function heroContent(){
  const t = fleet[features[state.slide]]
  return `<img class="panorama" fetchpriority="high" width="2172" height="724" src="assets/${t.id.toLowerCase()}.jpg" alt="${t.id} 高速列车行驶在高架桥上的风景插画">
    <div class="hero-copy">
      <div class="eyebrow"><span class="speedmarks" aria-hidden="true"><i></i><i></i><i></i></span>${t.family} <b>·</b> 高速动车组</div>
      <h1>${t.id}</h1>
      ${specs(t,true)}
      <div class="actions"><a class="primary" href="#train/${t.id}">${icon('train',19)}查看编组</a>${bookmark(t.id,'big')}</div>
    </div>`
}
function hero(){
  return `<section class="hero" aria-label="精选车型" aria-roledescription="轮播图">
    <div class="slide" aria-live="polite">${heroContent()}</div>
    <div class="pager">${features.map((id,i)=>`<button data-slide="${i}" aria-label="展示 ${id}" aria-pressed="${i===state.slide}"></button>`).join('')}</div>
    <div class="hero-controls"><button aria-label="上一款车型" data-action="prev">${icon('left')}</button><button aria-label="下一款车型" data-action="next">${icon('right')}</button></div>
  </section>`
}
function gridTools(saved){
  return `<div class="section-title">
  <h2>${saved?'我的收藏':'列车图鉴'}</h2>
  <div class="category" aria-label="车型分类">${['全部','复兴号','和谐号','地铁'].map(n=>`<button data-category="${n}" aria-pressed="${state.category===n}">${n}</button>`).join('')}</div>
  <div class="tools">
    <button class="filter" data-action="filter" aria-expanded="false">${icon('filter',18)}筛选<span id="filter-number"></span></button>
    <div class="switch"><button title="网格视图" aria-label="网格视图" data-view="grid" aria-pressed="${state.view==='grid'}">${icon('grid',18)}</button><button title="列表视图" aria-label="列表视图" data-view="list" aria-pressed="${state.view==='list'}">${icon('list',19)}</button></div>
  </div></div>
  <div id="filters" class="panel" hidden></div>
  <div class="sh-list-entry"></div>
  <div id="catalog" class="catalog" aria-live="polite"></div>`
}
function empty(msg,button){
  return `<div class="empty">${icon('search',34)}<h3>${msg}</h3>${button}</div>`
}
function sources(items){
  return `<details class="sources"><summary>${icon('book',18)} 参考资料 <span>${items.length} 条</span>${icon('down',16)}</summary>
    <div>${items.map(([title,link])=>`<a href="${link}" target="_blank" rel="noopener noreferrer">${title}</a>`).join('')}</div></details>`
}
function note(s){return `<div class="note">${icon('bulb',21)}<div>${s}</div></div>`}
function subhead(title,desc=''){
  return `<div class="subhead"><h1>${title}</h1>${desc?`<p>${desc}</p>`:''}</div>`
}
function segments(values,key,selected){
  return `<div class="switch">${values.map((v,i)=>`<button data-${key}="${i}" aria-pressed="${i===selected}">${v}</button>`).join('')}</div>`
}
