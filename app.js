'use strict'
const route = ()=>location.hash.slice(1).split('/')
function readSaved(){
  try {return JSON.parse(localStorage.getItem('rail.saved.v1')||'[]').filter(id=>models.some(t=>t.id===id))}
  catch{return []}
}
const state = {slide:0,category:'全部',view:'grid',speed:0,size:0,mode:'',saved:new Set(readSaved()),car:0,showSeats:0,power:0,results:-1}
const main = $('#main'),modal=$('#modal')
const filterDefs=[['speed','速度等级',[80,160,250,350],n=>n+' km/h'],['size','编组长度',[6,8,9,16],n=>n+' 辆'],['mode','动力方式',['动力分散','动力集中'],n=>n]]
const typeOfPower=t=>t.centralized?'动力集中':'动力分散'
function resetFilters(){Object.assign(state,{speed:0,size:0,mode:'',category:'全部'})}
function showCards(){
  const saved = route()[0]==='saved'
  let list=models.filter(t=>(!saved||state.saved.has(t.id)) && (state.category==='全部'||t.family===state.category) &&
     (!state.speed||state.speed===t.speed)&&(!state.size||state.size===t.n)&&(!state.mode||state.mode===typeOfPower(t)))
  if(saved)list.sort((a,b)=>[...state.saved].indexOf(b.id)-[...state.saved].indexOf(a.id))
  $$('[data-category]').forEach(b=>b.setAttribute('aria-pressed',state.category===b.dataset.category))
  $$('[data-view]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===state.view))
  const count=filterDefs.filter(([k])=>state[k]).length
  $('#filter-number').textContent=count||''
  $('.filter').classList.toggle('active',!!count)
  $('#filters').innerHTML=filterDefs.map(([k,label,vs,fmt])=>`<div class="filters-row"><b>${label}</b>${['',...vs].map((v,i)=>`<button data-filter="${k}" data-opt="${i}" aria-pressed="${i?state[k]===v:!state[k]}">${i?fmt(v):'不限'}</button>`).join('')}</div>`).join('')+'<button data-action="reset">清除筛选</button>'
  $('.sh-list-entry').innerHTML=!saved&&state.category==='地铁'&&list.some(t=>t.sh)?shQuickLink():''
  $('#catalog').className='catalog '+state.view
  $('#catalog').innerHTML=list.length?list.map(card).join(''):saved&&!state.saved.size?
    empty('你还没有收藏车型','<a class="primary" href="#trains">浏览列车图鉴</a>'):
    empty('没有符合条件的列车','<button class="secondary" data-action="reset">重置筛选</button>')
}
function changeSlide(i){
  state.slide=(i+features.length)%features.length
  $('.slide').innerHTML=heroContent()
  $$('[data-slide]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.slide)===state.slide))
}
function home(saved){
  main.innerHTML=(saved?'<p class="save-info">收藏保存在此浏览器中，点书签图标可取消收藏。</p>':hero())+gridTools(saved)+(saved?'':lineShortcuts())
  showCards()
  if(!saved){
    let start
    $('.hero').addEventListener('touchstart',e=>{start=e.touches[0]},{passive:true})
    $('.hero').addEventListener('touchend',e=>{
      if(!start)return
      const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY
      if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy)*1.3)changeSlide(state.slide+(dx<0?1:-1))
    },{passive:true})
  }
}
let toastTimer
function toast(text){
  clearTimeout(toastTimer)
  $('#toast').textContent=text
  $('#toast').classList.add('show')
  toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),1800)
}
function save(id){
  const isNew=!state.saved.has(id)
  if(isNew)state.saved.add(id)
  else state.saved.delete(id)
  let message=isNew?'已收藏 '+id:'已取消收藏 '+id
  try {localStorage.setItem('rail.saved.v1',JSON.stringify([...state.saved]))}catch{message+='，仅本次访问有效'}
  $$('[data-save="'+id+'"]').forEach(b=>{
    b.setAttribute('aria-pressed',isNew)
    b.setAttribute('aria-label',savedLabel(id,isNew))
    b.title=savedLabel(id,isNew)
  })
  if(route()[0]==='saved')showCards()
  toast(message)
}
function openModal(title,html){
  modal.setAttribute('aria-label',title)
  modal.innerHTML=html
  modal.showModal()
}
const closeBtn=`<button aria-label="关闭" data-action="close">${icon('close')}</button>`
function about(){
  openModal('资料来源与说明',`<div class="modal-top"><h2>资料来源与说明</h2>${closeBtn}</div>
  <div class="about">
    <p>图鉴收录 ${models.length} 款列车和 ${lines.length} 条线路及区段，基础资料截至 2026 年 12 月 26 日。上海地铁 1 号线车型于 12 月 29 日单独核对。点击车型或线路后，在页面末尾展开“参考资料”，可查阅制造商介绍、编组数据库和公开报道。</p>
    <p>每款列车展示一种代表性配置。不同批次、改造和定制车型的车厢设备与定员可能不同。地铁从图示左端编号，方便对照。</p>
    <p>高铁和普速动车组按车型速度等级归类，地铁列出最高运营速度。乘车时的实际速度受线路、调度和停车安排影响。上海地铁 1 号线采用实拍照片，其他车型的外观插画由 AI 生成。编组图为简化示意，车身细节以实车为准。</p>
    <p class="sh-credits">上海地铁 1 号线照片来自 Wikimedia Commons，按 <a target="_blank" rel="noopener noreferrer" href="${shLicense}">CC BY-SA 4.0</a> 使用，按版面裁切显示。点击查看各张原图。<br>
    ${shSeries.map(s=>`<a target="_blank" rel="noopener noreferrer" href="${s.credit}">${s.id} © ${s.by}</a>`).join('')}</p>
    <p>铁路网图按城市绘制，部分线路仅列主要站点。区间计算采用计价里程，工程长度和实际行驶距离可能不同。12 月动态将已通车项目与开通计划分列。</p>
    <p>本站供爱好者学习使用，不提供实时配车或运行图。收藏只保存在当前浏览器，清除站点数据后会丢失。</p>
  </div>`)
}
const norm=s=>s.toUpperCase().replace(/[\s-]/g,'')
function searchResults(term=''){
  const q=norm(term),match=label=>norm(label).includes(q)
  const shHit=shFind(term)
  const modelHits=shHit?[fleet[shHit.id]]:q?models.filter(t=>match(t.id)).sort((a,b)=>Number(norm(b.id)===q)-Number(norm(a.id)===q)):[]
  const trains=modelHits.length?modelHits:models.filter(t=>match([t.id,t.type,t.sh?.nick,t.sh?.former,t.variant,t.ratio,t.speed+'km/h',t.m+'M'+(t.n-t.m)+'T',typeOfPower(t),t.intro,t.insight].join(' ')))
  const lineMatches=findLines(q)
  const lessons=LESSONS.filter(l=>match(l.title+l.words))
  let html=''
  if(trains.length)html+='<h3>'+(q?'列车图鉴':'热门车型')+'</h3>'+trains.slice(0,q?trains.length:3).map(t=>`<a href="${shHit?.id===t.id?shLink(term):'#train/'+t.id}">${art(t)}${t.id}${t.sh?' · '+t.sh.nick:''}<small>${t.type}</small></a>`).join('')
  if(lineMatches.length)html+='<h3>线路探索</h3>'+lineMatches.slice(0,q?lineMatches.length:3).map(l=>`<a href="#lines/${l.id}">${icon('route')}${l.name}<small>${l.from} 至 ${l.to}</small></a>`).join('')
  if(lessons.length)html+='<h3>轨道课堂</h3>'+lessons.slice(0,q?lessons.length:2).map(l=>`<a href="#learn/${l.id}">${icon('book')}${l.title}</a>`).join('')
  $('#results').innerHTML=html||'<p>没找到相关内容，试试“380”或“西安”。</p>'
  $('#results').scrollTop=0
  state.results=-1
}
function search(){
  openModal('搜索',`<div class="search-head">${icon('search',22)}<input type="search" id="query" placeholder="搜车型、车头编号、线路或车站" aria-label="输入关键词" autocomplete="off" autofocus>${closeBtn}</div><div id="results" aria-live="polite"></div>`)
  searchResults()
  $('#query').focus()
  $('#query').addEventListener('input',e=>searchResults(e.target.value))
}
function pageTitle(name){document.title=name+' · 轨道之旅'}
let lastPage,scrollBeforeDetail=0
function render(){
  if(ride){ride.destroy();ride=null}
  if(modal.open)modal.close()
  let [page,id]=route()
  if(!['train','trains','lines','learn','saved','compare'].includes(page))page='trains'
  if(page==='train'&&!models.some(t=>t.id===id))page='trains'
  if(lastPage==='trains'||lastPage==='saved'){
    if(page==='train')scrollBeforeDetail=scrollY
    if(page!==lastPage&&page!=='train')resetFilters()
  }
  let nav=page==='train'?'trains':page
  if(page!=='lines'||lastPage!=='lines')resetLineFilters()
  header(nav)
  pageTitle(navItems.find(n=>n[0]===nav)?.[1]||'我的收藏')
  state.power=0
  if(page==='trains'||page==='saved'){
    home(page==='saved')
  }else if(page==='train'){
    state.car=0
    state.showSeats=0
    const t=fleet[id]
    pageTitle(id+(t.sh?' '+t.sh.nick+' · 上海地铁 1 号线':' 逐车编组'))
    main.innerHTML=trainPage(t,route()[2])
    if(t.sh)initShGuide(t)
  }else if(page==='compare'){
    comparison(id)
  }else if(page==='lines'){
    linePage(id,route()[2])
  }else if(page==='learn'){
    learnPage(id)
  }
  const y=lastPage==='train'&&['saved','trains'].includes(page)?scrollBeforeDetail:0
  lastPage=page
  window.scrollTo({top:y,behavior:'instant'})
}
document.addEventListener('click',event=>{
  const link=event.target.closest('a')
  if(link?.hash){
    if(modal.open)modal.close()
    if(link.hash==='#main'){event.preventDefault();main.focus();return}
    if(link.classList.contains('brand')){resetFilters();state.slide=0}
    if(link.hash===location.hash){event.preventDefault();render()}
    return
  }
  const button=event.target.closest('button')
  if(!button)return
  const d=button.dataset
  if(d.save)save(d.save)
  else if(d.category){state.category=d.category;showCards()}
  else if(d.view){state.view=d.view;showCards()}
  else if(d.filter){
    const def=filterDefs.find(([k])=>k===d.filter)
    state[d.filter]=def[2][Number(d.opt)-1]||''
    showCards()
    $('button[data-filter="'+d.filter+'"][data-opt="'+d.opt+'"]').focus({preventScroll:true})
  }
  else if(d.slide!==undefined)changeSlide(Number(d.slide))
  else if(d.action==='prev')changeSlide(state.slide-1)
  else if(d.action==='next')changeSlide(state.slide+1)
  else if(d.action==='filter'){
    $('#filters').hidden=!$('#filters').hidden
    button.setAttribute('aria-expanded',!$('#filters').hidden)
  }
  else if(d.action==='reset'){resetFilters();showCards()}
  else if(d.action==='search')search()
  else if(d.action==='close')modal.close()
  else if(d.action==='about')about()
  else if(!lineAction(d,button))exploreAction(d,button)
})
modal.addEventListener('click',event=>{
  const r=modal.getBoundingClientRect()
  if(event.target===modal&&(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom))modal.close()
})
document.addEventListener('keydown',event=>{
  if(event.isComposing||event.altKey)return
  if(!modal.open&&event.target.id!=='sh-number'&&((event.key==='/'&&!event.ctrlKey)||((event.metaKey||event.ctrlKey)&&event.key.toLowerCase()==='k'))){
    event.preventDefault();search()
  }else if(event.target.id==='query'){
    const links=$$('#results a')
    if(links.length&&['ArrowDown','ArrowUp','Enter'].includes(event.key)){
      event.preventDefault()
      if(event.key==='Enter'){links[Math.max(state.results,0)].click();return}
      if(event.key==='ArrowUp'&&state.results<0)state.results=0
      state.results=(state.results+links.length+(event.key==='ArrowDown'?1:-1))%links.length
      links.forEach((a,i)=>a.classList.toggle('active',i===state.results))
      links[state.results].scrollIntoView({block:'nearest'})
    }
  }
})
if('scrollRestoration' in history)history.scrollRestoration='manual'
window.addEventListener('hashchange',render)
window.addEventListener('resize',()=>{shCenter();if($('.stop-tile[aria-pressed=true]'))placeStation()})
render()
