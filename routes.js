'use strict'
const december28 = [
  {
    id: "henggang",
    name: "衡港高铁",
    from: "衡水",
    to: "黄骅港",
    region: "华北",
    km: "224",
    speed: "250",
    speedType: "最高运营时速",
    date: "2026-12-28",
    milestone: "全线开通",
    corridor: "石衡沧港城际铁路",
    stops: ["衡水北","武邑","阜城南","交河","泊头西","泊头东","沧州西","沧州东","黄骅南","黄骅东","黄骅港"],
    summary: "从衡水北往东北走，经过泊头和沧州，再向东接入黄骅港。全线 11 座车站都在河北。",
    sections: [["从内陆到渤海湾","新建线路从石济客专的杜家村线路所接出，正线约 224 公里。线路所办理列车进路，不是乘客上下车的车站。"],["两座老站，九座新站","衡水北、沧州西利用既有车站改建，其余九座为新站。开通初期每日最多开行 18 列动车组列车，其中 14 列跨线运行。"]],
    tip: "点衡水北可转到石济客专，点沧州西可以看京沪高铁。站序列出沿途车站，实际停车看具体车次。",
    sources: [["新华社 · 衡港高铁开通运营","https://www.xinhuanet.com/politics/20261228/e62e98315cea4bde9bf929a945654d73/c.html"],["北京日报 · 11 座车站和正线里程","https://news.bjd.com.cn/2026/12/26/12082720.shtml"]]
  },
  {
    id: "yinba",
    name: "银巴铁路",
    from: "银川",
    to: "巴彦浩特",
    region: "西北、华北",
    km: "111.106",
    speed: "200",
    speedType: "设计时速",
    date: "2026-12-28",
    milestone: "全线开通",
    corridor: "京兰通道延伸线",
    stops: ["银川","巴润别立","巴彦浩特"],
    summary: "列车从宁夏银川向西穿过贺兰山，经巴润别立到内蒙古阿拉善左旗的巴彦浩特。",
    sections: [["翻越贺兰山","线路由银川站引出，通过永宁县一带后穿山进入内蒙古。巴润别立、巴彦浩特为两座新建车站。"],["单线怎么会车","两个方向的列车共用一条正线，需要按运行图在有条件的地点交会。2026 年 12 月 28 日，K9668 次从巴彦浩特开出。"]],
    tip: "开通时银川与巴彦浩特之间的乘车时间约 50 分钟。图上列出全线车站，部分列车会通过中间站。",
    sources: [["新华社 · 首发列车与全长","https://www.xinhuanet.com/20261228/bead85d9eea74e3b999572b2bc82d27e/c.html"],["人民网宁夏频道 · 线路走向","https://nx.people.com.cn/n2/2026/1228/c192493-41791863.html"],["新华社内蒙古频道 · 单线与车站","https://nmg.xinhuanet.com/20261228/ebbf1cae37084ef8ac07de1c1f5b7172/c.html"]]
  }
]
const lines = [...window.CORE_LINES,...window.RECENT_LINES,...window.REGION_LINES,...window.EAST_LINES,...window.CONNECTING_LINES,...december28,...window.METRO_LINES]
const railById=id=>lines.find(l=>l.id===id)
const newRules=['新华社 · 12 月 28 日起实施新运行图与车次编码','https://www.xinhuanet.com/politics/20261228/2518541012f74f568dd6ececd63acb2a/c.html']
const telegrams=[
 ['12 月 28 日','全国铁路启用新运行图','动车组车次编码已同步调整。新图中 G 对应 350 公里级复兴号，T 对应 300 公里级动车组，K 对应 200 至 250 公里级动车组，D 对应时速 200 公里及以下的动力集中动车组。另有 C 字头城际、S 字头市郊列车。',newRules],
 ['12 月 18 日报道','渝万、雄忻高铁联调联试','新华社援引国铁集团消息，重庆至万州新建高速铁路、雄安新区至忻州高速铁路正在推进联调联试。此处记录报道当日进展。',['新华社 · 铁路新线建设进展','https://www.news.cn/20261218/ab1619011f334f3eb6ddd6bb2f6a8ee0/c.html']],
 ['12 月 9 日','台湾高铁通过新一批增购决议','继此前订购的 12 组后，运营方董事会通过再采购 12 组 N700ST 的决议。首批新车仍处于试验阶段。',railById('taiwan').sources[3]]
]
const colorSet=['#155fee','#d95729','#764bcb','#078d93','#c23769','#328241','#145dac','#a06a0e']
const metroColor=l=>l.id==='sh1'?'#c81b39':fleet[linksByLine[l.id]?.[0]]?.color||'#087b93'
const paint=l=>l.metro?metroColor(l):colorSet[lines.indexOf(l)%colorSet.length]
const lineState={category:'全部',q:'',region:'',sort:'推荐',scroll:0}
function resetLineFilters(){Object.assign(lineState,{category:'全部',q:'',region:'',sort:'推荐',scroll:0})}
function lineShortcuts(){
  return `<section class="route-shortcuts">
    <div class="section-head"><h2>沿着线路看中国</h2><a href="#lines/map/daxi">${icon('route',17)}铁路网图</a></div>
    <div>${lines.slice(0,3).map(l=>`<a class="panel" href="#lines/${l.id}" style="--line:${paint(l)}"><b>${l.name}</b><div class="endpoints">${l.from}<i></i>${l.to}</div><small>${l.stops.length} 站　·　${l.km} km</small></a>`).join('')}
      <a class="panel" href="#lines/news"><b>12 月动态</b><div>新线开通与运行图调整</div><small>2026.12.29 更新</small></a>
    </div></section>`
}
const htmlEscape=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const regionKeys=['华北','东北','华东','华中','华南','西南','西北','台湾']
const fmtDate=d=>d.replaceAll('-','.')
function findLines(q){
  q=norm(q||'').replace(/站$/,'').replaceAll('臺','台').replaceAll('灣','湾').replaceAll('鐵','铁')
  if(!q)return lines.slice()
  const shMatch=shFind(q)
  const score=l=>{
    if(l.id==='sh1'&&shMatch)return 6
    const test=v=>norm(v).includes(q)
    if(test(l.name)||l.id.toUpperCase()===q||l.metro&&test(l.name.replace(/地铁|轨道交通/,'')))return 5
    if(l.metro&&q.length>=3&&linksByLine[l.id]?.some(id=>norm(id)===q||test(photoSearch(fleet[id]))))return 4
    if([l.from,l.to,l.from+l.to,l.to+l.from].some(test)||l.stops.includes(q))return 4
    if(l.stops.some(test)||l.id==='taiwan'&&test('700T N700ST'))return 3
    const isYearOrDate=/^20\d\d(?:\d{2}){0,2}$/.test(q)
    if([l.corridor,l.region,l.summary].some(test)||isYearOrDate&&test(l.date))return 2
    return 0
  }
  return lines.map(l=>[l,score(l)]).filter(item=>item[1]).sort((a,b)=>b[1]-a[1]).map(v=>v[0])
}
function lineTop(mode,l){
  return `<div class="routes-heading"><div><h1>线路探索</h1><p>已收录 ${lines.length} 条线路及区段，含 ${lines.filter(x=>x.metro).length} 条地铁线</p></div>
  <div class="asof">${icon('info',16)} 资料更新至 2026 年 12 月 29 日</div></div>
  <nav class="route-tabs" aria-label="线路视图">
    <a href="#lines/${l.id}" ${mode==='info'?'aria-current="page"':''}>${icon('list',18)}线路档案</a>
    <a href="#lines/map/${l.metro?'daxi':l.id}" ${mode==='map'?'aria-current="page"':''}>${icon('route',18)}铁路网图</a>
    <a href="#lines/news" ${mode==='news'?'aria-current="page"':''}>${icon('bolt',18)}12 月动态</a>
  </nav>`
}
function directory(mode){
  const choices=mode==='map'?['全部','2026 新线']:['全部','铁路','地铁','2026 新线']
  if(!choices.includes(lineState.category))lineState.category='全部'
  return `<aside class="panel directory">
   <div class="dir-top"><div class="directory-input">${icon('search',18)}<input type="search" id="line-query" value="${htmlEscape(lineState.q)}" aria-label="按线路或站名搜索" placeholder="搜索线路、站名或通道"></div><button class="dir-toggle" aria-expanded="false" data-action="toggle-directory">线路目录 ${icon('down',15)}</button></div>
   <div class="line-picks">${choices.map(c=>`<button data-pick="${c}" aria-pressed="${lineState.category===c}">${c}</button>`).join('')}</div>
   <div class="line-selects">
    <label><select id="region-q" aria-label="地区"><option value="">全部地区</option>${regionKeys.map(c=>`<option ${c===lineState.region?'selected':''}>${c}</option>`).join('')}</select>${icon('down',14)}</label>
    <label><select id="sort-q" aria-label="排列顺序">${['推荐','最新优先','里程从长到短','速度从高到低'].map(v=>`<option ${v===lineState.sort?'selected':''}>${v}</option>`).join('')}</select>${icon('down',14)}</label>
   </div>
   <div class="dir-count"><span id="dir-num" aria-live="polite"></span><button data-action="clear-lines">重置</button></div>
   <div class="dir-results" aria-label="线路列表"></div>
  </aside>`
}
function filteredLines(mode){
  const f=lineState
  return findLines(f.q).filter(x=>(!x.metro||mode!=='map')&&(!f.region||x.region.includes(f.region))&&(f.category==='全部'||(f.category==='铁路'&&!x.metro)||(f.category==='地铁'&&x.metro)||(f.category==='2026 新线'&&x.date.startsWith('2026'))))
}
function directoryRows(l,mode,position=false){
  const f=lineState
  const choices=filteredLines(mode)
  if(f.sort==='最新优先'||f.category==='2026 新线'&&f.sort==='推荐')choices.sort((a,b)=>b.date.localeCompare(a.date))
  if(f.sort==='里程从长到短')choices.sort((a,b)=>parseFloat(String(b.km).replace('约',''))-parseFloat(String(a.km).replace('约','')))
  if(f.sort==='速度从高到低')choices.sort((a,b)=>Math.max(...String(b.speed).match(/\d+/g))-Math.max(...String(a.speed).match(/\d+/g)))
  $('#dir-num').textContent=choices.length+' 条匹配线路'
  const root=$('.dir-results')
  root.innerHTML=choices.length?choices.map(x=>`<a href="#lines/${mode==='map'?'map/':''}${x.id}" ${x.id===l.id?'aria-current="true"':''} style="--line:${paint(x)}">
    <i></i><div><b>${x.name}</b><small>${x.from} — ${x.to}</small></div>
    <em>${x.speed}<small>km/h</small></em>
  </a>`).join(''):'<p>未找到线路，试试车站简称或重置筛选。</p>'
  root.scrollTop=position?lineState.scroll:0
  const current=root.querySelector('[aria-current]')
  if(position&&current&&(current.offsetTop<root.scrollTop||current.offsetTop+current.offsetHeight>root.scrollTop+root.clientHeight))root.scrollTop=current.offsetTop
  root.onscroll=()=>lineState.scroll=root.scrollTop
}
function factsHeader(l){
  const tail=l.id==='hainan'?'环岛':l.to
  return `<header class="route-hero panel" style="--line:${paint(l)}">
    <div class="r-name"><div><span>${l.metro?'城市轨道':l.corridor}</span><h2>${l.name}</h2></div>
      <div class="endpoints">${l.from}<i></i>${tail}</div></div>
    ${l.id==='sh1'?shQuickLink():l.metro?metroCard(l):''}
    ${ridePanel(l)}
    <p>${l.summary}</p>
    <dl>
      <div><dt>${l.kmMarks?'示例径路计价里程':'线路里程'}</dt><dd>${l.km} <small>km</small></dd></div>
      <div><dt>${l.speedType}</dt><dd>${l.speed} <small>km/h</small></dd></div>
      <div><dt>图示车站</dt><dd>${l.stops.length} <small>站</small></dd></div>
      <div><dt>${l.milestone}</dt><dd>${fmtDate(l.date)}</dd></div>
    </dl>
  </header>`
}
const linksByLine={...urbanRoutes,chengyu:['CR400AF'],guinan:['CR300AF'],bj4:['SFM05'],cd1:['SFM06'],sh1:shSeries.map(s=>s.id)}
function metroCard(l){
  const t=fleet[linksByLine[l.id][0]],p=livePhoto(t.id)
  return `<a class="on-line-model" href="#train/${t.id}">
    <img src="${railFile(p,true)}" alt="${p.title}" style="object-position:${p.focus}">
    <div><b>${modelTitle(t)} · ${p.tag}</b><span>${t.variant}　${t.ratio}${t.half?'（等效）':''}</span></div>
    <strong>查看编组${icon('right',16)}</strong>
  </a>`
}
function tyPartner(l){
  if(l.id==='ty1'||l.id==='ty2')return railById(l.id==='ty1'?'ty2':'ty1')
}
function interchangeHref(o,name){
  return '#lines/'+o.id+'/ride/'+(o.stops.indexOf(name)+1)
}
function transferLink(l){
  const o=tyPartner(l)
  return o?`<div class="ty-transfer"><span>大南门换乘</span>
    <a href="${interchangeHref(l,'大南门')}" style="--accent:${paint(l)}">从大南门出发</a>
    <a href="${interchangeHref(o,'大南门')}" style="--accent:${paint(o)}">换乘 ${o.id.slice(-1)} 号线${icon('right',14)}</a>
  </div>`:''
}
function linkedLines(l,s){
  if(l.metro)return tyPartner(l)&&s==='大南门'?[tyPartner(l)]:[]
  return lines.filter(x=>x!==l&&!x.metro&&x.stops.includes(s))
}
function stopSheet(l){
  const marks=l.kmMarks
  const memo=marks?'数字为距图示首站的累计计价里程。选择两个车站可查看区间里程。':l.metro?'按图示方向排列，支线和贯通交路见下方说明。':'列出主要沿线站点，含部分预留或暂未办客站。具体车次不一定停靠所有站。'
  const crossings=l.stops.map(s=>linkedLines(l,s))
  const xlinks=[...new Set(crossings.flat())]
  return `<section class="panel stops-sheet" style="--line:${paint(l)}" data-current="${l.id}">
   <div class="section-head"><h2>沿线站序</h2>
     <div class="station-tools">${xlinks.length?'<button data-action="hubs" aria-pressed="false">只看交会站</button>':''}
     <button data-action="reverse" aria-pressed="false">反向排列</button></div></div>
   <p class="caption">${memo}${xlinks.length?' 双圈表示交会站，点站名可查看衔接线路。':' 点站名可查看相邻站点。'}</p>
   ${marks?mileagePick(l):''}
   <div class="route-stops">${l.stops.map((s,i)=>`<button data-stop="${i}" class="stop-tile ${crossings[i].length?'hub':''}" aria-pressed="false" title="${s.endsWith('站')?s:s+'站'} · 查看站点关联">
   <span class="stop-index">${num(i+1)}</span><i></i><span class="st-n">${s}</span>${marks?`<small>${marks[i]} km</small>`:''}
   </button>`).join('')}</div>
   <div class="stop-readout" id="stop-readout" aria-live="polite" hidden></div>
  </section>`
}
function mileagePick(l){
  const sel=(name,i,key)=>`<label><select id="${key}" aria-label="${name}">${l.stops.map((s,j)=>`<option value="${j}" ${i===j?'selected':''}>${s}</option>`).join('')}</select>${icon('down',15)}</label>`
  return `<div class="mileage">${sel('区间起点',0,'km-start')}<span>至</span>${sel('区间终点',l.stops.length-1,'km-end')}<output id="distance"></output></div>`
}
function showDistance(l,reversing=false){
  const a=Number($('#km-start').value),b=Number($('#km-end').value)
  const delta=Math.abs(l.kmMarks[a]-l.kmMarks[b])
  ride?.align(reversing)
  $('#distance').innerHTML=a===b?'请选择两个不同车站':`<b>${Number(delta.toFixed(2))} km</b> · ${Math.abs(a-b)} 个区间`
  $$('.stop-tile').forEach(t=>{
    const n=Number(t.dataset.stop)
    t.classList.toggle('outside',n<Math.min(a,b)||n>Math.max(a,b))
    t.classList.toggle('chosen',n===a||n===b)
  })
}
function closeStation(){
  const info=$('#stop-readout')
  info.hidden=true
  $('.stops-sheet').append(info)
  $$('.stop-tile[aria-pressed=true]').forEach(el=>el.setAttribute('aria-pressed','false'))
}
function placeStation(){
  const info=$('#stop-readout')
  const current=$('.stop-tile[aria-pressed=true]')
  if(!current||!current.offsetWidth){closeStation();return}
  info.hidden=true
  const rowEnd=$$('.stop-tile').filter(el=>el.offsetWidth&&el.offsetTop===current.offsetTop).at(-1)
  rowEnd.after(info)
  info.hidden=false
}
function inspectStop(l,i,reveal=false){
  const n=l.stops[i],reverse=$('[data-action=reverse]').getAttribute('aria-pressed')==='true',delta=reverse?-1:1
  $$('[data-stop]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.stop)===i))
  const others=linkedLines(l,n)
  const neighbor=j=>l.stops[j]?l.stops[j]+(l.kmMarks?' · '+Math.abs(l.kmMarks[i]-l.kmMarks[j])+' km':''):'—'
  $('#stop-readout').innerHTML=`<button class="close-station" aria-label="收起车站详情" data-action="close-station">${icon('close',17)}</button><h3>${n.endsWith('站')?n:n+'站'}</h3><div class="near-stops"><span>上一站　${neighbor(i-delta)}</span><span>下一站　${neighbor(i+delta)}</span></div>
   ${others.length?`<div class="junctions">同站线路　${others.map(o=>`<a href="${l.metro?interchangeHref(o,n):'#lines/'+o.id}" style="--line:${paint(o)}">${o.name}</a>`).join('')}</div>`:''}
   <div class="junctions"><button data-ride-start="${i}">${rideIcon('play')}从本站出发</button>${l.kmMarks?`<button data-as-start="${i}">设为区间起点</button><button data-as-end="${i}">设为区间终点</button>`:''}</div>`
  placeStation()
  if(reveal)$('#stop-readout').scrollIntoView({block:'nearest'})
}
const twFleet=[
  {id:'700T',status:'载客运营',mix:'9 动 3 拖',power:'10,260',cars:'Tc M M Mp T M Mp M Mp M M Tc'.split(' ')},
  {id:'N700ST',status:'试验验证',mix:'10 动 2 拖',power:'12,200',cars:'Tc M M Mp M M M M Mp M M Tc'.split(' ')}
]
const twSources=twFleet.map(t=>['中国动车组 · '+t.id+' 逐车配置','https://www.china-emu.cn/Trains/Model/'+t.id+'/'])
function twReadout(i){
  const describe=c=>(c[0]==='M'?'动车':'拖车')+(c.endsWith('p')?'，配受电弓':c.endsWith('c')?'，带司机室':'')
  const diff=i===4?'新一代增加的那节动车就在这里。':i===6?'两车都能驱动车轮，取电设备的分布有变化。':i===3||i===8?'这节车兼有取电和驱动车轮两种功能。':i===0||i===11?'司机在这里操纵全列，牵引力来自其他车厢。':i===5?'两代车的商务车厢都能提供牵引力。':'两代列车的这节车都能提供牵引力。'
  return `<b>${num(i+1)} 车</b>　${twFleet.map(t=>t.id+' 为'+describe(t.cars[i])).join('。')}。<br>${diff}`
}
function twTrains(){
  return `<div class="tw-block"><h2>台湾高铁两代列车</h2><div class="tw-photos">${photoFigure('700T')}${photoFigure('N700ST')}</div><p class="caption">蓝色是动车，灰色是拖车。p 代表受电弓，c 代表司机室。点选车厢对照同一车号。</p>
    ${twFleet.map(({id,status,mix,power,cars})=>`<div class="tw-row"><div><b>${id}</b><span>${status}</span>　${mix}　·　${power} kW</div><div class="tw-cars">${cars.map((c,i)=>`<button data-tw="${i}" class="${c[0]==='M'?'is-m':''}" aria-label="${id} ${num(i+1)} 车 ${c}" aria-pressed="${i===4}">${num(i+1)} ${c}</button>`).join('')}</div></div>`).join('')}
    <div class="tw-readout" aria-live="polite">${twReadout(4)}</div>
    <p class="caption">两款车均为 12 辆、全长约 304.7 米。装机功率分别为 36 台 × 285 kW 和 40 台 × 305 kW。逐车配置参考中国动车组资料，试验车型以正式交付为准。</p></div>`
}
function lineStory(l){
  const modelsForLine=l.id==='sh1'?[]:linksByLine[l.id]||[]
  return `<section class="panel line-notes">
     ${l.id==='taiwan'?twTrains():''}
     <h2>读懂这条线</h2>
     <div class="segments">${l.sections.map(([t,copy])=>`<div><h3>${t}</h3><p>${copy}</p></div>`).join('')}</div>
     ${note(l.tip)}
     ${l.id==='sh1'?shLineGallery():''}
     <div class="cross-links">${modelsForLine.map(t=>`<a class="secondary" href="#train/${t}">${icon('train',17)}${modelTitle(fleet[t])} 逐车编组</a>`).join('')}
     ${l.metro?'':`<a class="secondary" href="#lines/map/${l.id}">${icon('route',18)}在铁路网图中查看</a>`}
     <a class="secondary" href="#learn/${l.metro?'metro':'energy'}">${icon('book',17)}${l.metro?'地铁怎样取电':'牵引与制动'}</a></div>
     ${sources(l.id==='taiwan'?[...l.sources,...twSources]:l.sources)}
   </section>`
}
function railNews(){
  return `<section class="news-layout"><div class="panel newsfeed"><h2>本月通车与延伸</h2>
   <p class="caption">以正式开通或延伸日期排列，点击线路查看车站与资料。</p>
   ${lines.filter(l=>l.date.startsWith('2026-12')).sort((a,b)=>b.date.localeCompare(a.date)).map(l=>`<a class="news-item" href="#lines/${l.id}"><time>${l.date.slice(5).replace('-','.')}</time><div><h3>${l.name}<span>${l.milestone}</span></h3><p>${l.summary}</p></div></a>`).join('')}
   <h2 class="earlier">今年更早开通的线路与区段</h2><div class="junctions">${lines.filter(l=>l.date.startsWith('2026')&&l.date.slice(5,7)!=='12').map(l=>`<a href="#lines/${l.id}">${l.name}</a>`).join('')}</div>
   </div><div class="panel newsfeed"><h2>调图与建设进展</h2><p class="caption">按报道日期列出。计划和试验不计入已开通线路。</p>
     ${telegrams.map(([date,title,copy,src])=>`<div class="news-entry"><time>${date}</time><h3>${title}</h3><p>${copy}</p><a target="_blank" rel="noopener noreferrer" href="${src[1]}">${src[0]}</a></div>`).join('')}
   </div></section>`
}
let lastRail
function linePage(id,sub){
  const mode=id==='map'||id==='news'?id:'info'
  const target=mode==='news'?lastRail:railById(mode==='map'?sub:id)
  const l=(!target||mode==='map'&&target.metro)?lines[0]:target
  lastRail=l
  if(!id||mode!=='news'&&!filteredLines(mode).includes(l))resetLineFilters()
  pageTitle((mode==='info'?l.name:mode==='map'?'铁路网图':'12 月动态')+' · 线路探索')
  main.innerHTML=lineTop(mode,l)+(mode==='news'?railNews():`<div class="line-layout" data-viewmode="${mode}" data-lineid="${l.id}">${directory(mode)}
    <div class="line-document">${mode==='map'?railMap(l):factsHeader(l)+stopSheet(l)+lineStory(l)}</div>
  </div>`)
  if(mode==='news')return
  directoryRows(l,mode,true)
  $('#line-query').onfocus=()=>{if($('.dir-toggle').offsetWidth)toggleDirectory(true,l,mode)}
  $('#line-query').oninput=e=>{lineState.q=e.target.value;directoryRows(l,mode)}
  $('#line-query').onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)$('.dir-results a')?.click()}
  $('#region-q').onchange=e=>{lineState.region=e.target.value;directoryRows(l,mode)}
  $('#sort-q').onchange=e=>{lineState.sort=e.target.value;directoryRows(l,mode)}
  if(mode==='map')initMap(l)
  else initRide(l)
  if(mode!=='map'&&l.kmMarks){
    $('#km-start').onchange=$('#km-end').onchange=()=>showDistance(l)
    showDistance(l)
  }
  if(mode==='info'&&sub==='ride')ride.openMap((parseInt(route()[3],10)||1)-1)
}
function toggleDirectory(open,l,mode){
  $('.directory').classList.toggle('is-open',open)
  const b=$('.dir-toggle')
  b.setAttribute('aria-expanded',open)
  b.innerHTML=(open?'收起目录':'线路目录')+icon('down',15)
  if(open)directoryRows(l,mode,true)
}
function lineAction(d,b){
  const holder=$('.line-layout')
  if(!holder)return false
  const l=railById(holder.dataset.lineid)
  if(d.pick||d.action==='clear-lines'){
    if(d.pick)lineState.category=d.pick
    else{resetLineFilters();$('#line-query').value='';$('#region-q').value='';$('#sort-q').value='推荐'}
    $$('[data-pick]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.pick===lineState.category))
    directoryRows(l,holder.dataset.viewmode)
  }else if(d.action==='toggle-directory')toggleDirectory(b.getAttribute('aria-expanded')!=='true',l,holder.dataset.viewmode)
  else if(d.action==='close-station')closeStation()
  else if(d.rideStart!==undefined)ride.depart(Number(d.rideStart))
  else if(d.ride||d.station!==undefined)return true
  else if(d.tw!==undefined){
    $$('[data-tw]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.tw===d.tw))
    $('.tw-readout').innerHTML=twReadout(Number(d.tw))
  }
  else if(d.stop!==undefined){
    if(b.getAttribute('aria-pressed')==='true')closeStation()
    else inspectStop(l,Number(d.stop),true)
  }
  else if(d.action==='hubs'||d.action==='reverse'){
    const enabled=b.getAttribute('aria-pressed')!=='true'
    b.setAttribute('aria-pressed',enabled)
    if(d.action==='hubs'){
      $('.route-stops').classList.toggle('hubs-only',enabled)
      placeStation()
    }
    else{
      const current=$('.stop-tile[aria-pressed=true]')
      closeStation()
      const nodes=$$('.stop-tile').reverse()
      $('.route-stops').replaceChildren(...nodes)
      nodes.forEach((el,i)=>el.querySelector('.stop-index').textContent=num(i+1))
      if(l.kmMarks){
        for(const el of nodes){
          const k=l.kmMarks[Number(el.dataset.stop)]
          el.querySelector('small').textContent=(enabled?l.kmMarks.at(-1)-k:k)+' km'
        }
        const start=$('#km-start'),end=$('#km-end'),v=start.value
        start.value=end.value;end.value=v;showDistance(l,true)
      }else ride.align(true)
      if(current)inspectStop(l,Number(current.dataset.stop))
    }
  }else if(d.asStart!==undefined||d.asEnd!==undefined){
    if(d.asStart!==undefined)$('#km-start').value=d.asStart
    else $('#km-end').value=d.asEnd
    showDistance(l)
    const out=$('#distance')
    toast(out.textContent)
  }else if(d.zoom)zoomMap(d.zoom)
  else return false
  return true
}
