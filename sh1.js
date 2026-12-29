'use strict'
// Times are points inside each clip, not chapter boundaries. Train-set numbers follow the captions.
const shVideo='https://www.bilibili.com/video/BV17g411J7ZC/'
const shFilm=['01A05胖头鱼-150 · 上海地铁1号线所有列车出站合集（2022-12-19）',shVideo]
const shInventory=['中国动车组 · 上海轨道交通 1 号线配车','https://www.china-emu.cn/UrbanRails/Line/310001/']
const shExtension=['中国城市轨道交通协会 · 01A02 延寿改造首列车下线','https://www.camet.org.cn/sy/xydt/693744037474373.shtml']
const shRetired=['108 号车退役与车头保存 · 新浪财经','https://finance.sina.com.cn/jjxw/2023-10-30/doc-imzswrkn0585495.shtml']
const shReturn=['上海轨道交通展 · 115 号车完成试运营','https://artsexpo.cn/news/14369.html']
const shWiki=['01A01型、01A02','01A03型、01A04','01A05','01A06型、01A07型、02A05'].map(s=>['维基百科 · 上海地铁'+s+'型电动列车','https://zh.wikipedia.org/wiki/上海地铁'+s+'型电动列车'])
const shLicense='https://creativecommons.org/licenses/by-sa/4.0/'
const shPhotoFiles=[
  "SM01008_at_Lianhua_Road.jpg",
  "SM01015_at_Lianhua_Road.jpg",
  "120_exiting_Xinzhuang_(20180101161235).jpg",
  "SM01028_at_Lianhua_Road.jpg",
  "01A05_train_set_0155_departing_from_Lianhua_Road_Station_20250620123616.jpg",
  "01A06_train_set_01063_departing_from_Lianhua_Road_Station_20250620122557.jpg",
  "01A07_train_set_01079_departing_from_Lianhua_Road_Station_20250620124604.jpg"
]
const shRange=(low,high)=>Array.from({length:high-low+1},(_,j)=>low+j)
const shSeries=[
  {
    id:'01A01',nick:'老老八',former:'DC01A / DC01B',aliases:['DC01AB','老老六','不死老老八'],pair:'01A02',
    runs:[...shRange(101,110),114],range:'101–110、114',time:0,history:true,
    plate:'108',location:'莲花路',by:'YuDiao1118',focus:'76% 54%',wiki:0,
    intro:'白色车头下方有两组梯形灯，红腰线横穿车头。照片和片头都能找到 108 号，车迷叫它「老老八」。114 号也属这一型。',
    feature:'照片中的 108 号已经退役，93191 号头车被保留下来用于教学。这一型现已退出常规载客。',
    drive:'时代电气 TGN-51', motorName:'JD-118A',
    insight:'早期 DC01 是六节车，采用 AEG 直流斩波调压和直流牵引电机。扩编后的 01A01 改用逆变器和交流异步电机。这里画的是扩编后的八节车。',
    refs:[shRetired]
  },
  {
    id:'01A02',nick:'伪八二世',former:'DC01C',aliases:['伪二','伪八2世'],pair:'01A01',file:'202',
    runs:[111,112,113,115,116],range:'111–113、115、116',time:61,
    plate:'115',location:'莲花路',by:'YuDiao1118',focus:'51% 48%',wiki:0,
    intro:'车头和「老老八」很像。看照片，正面白牌上的 115 是列车编号，侧面的 94181 是单节车厢编号。认这批车先看车头，再看中间六节。',
    feature:'115 号也写作 01015。图中是延寿改造前的样子，2026 年这列车已完成延寿改造后的试运营。',
    drive:'时代电气 TGN-51',motorName:'JD-118A',
    insight:'两头保留老拖车，中间换入六节新造动车。延寿时需要重点评估的是 1990 年代投用的两端车体，不能只用一个年份概括整列车。',
    refs:[shExtension,shReturn]
  },
  {
    id:'01A03',nick:'老八',former:'AC01A / AC01C',aliases:['AC01AC','不死老八'],pair:'01A04',file:'208',
    runs:shRange(117,125),range:'117–125',time:138,
    plate:'120',location:'莘庄',by:'N509FZ',focus:'45% 43%',wiki:1,
    intro:'看 120 号车头，两侧灯组已变成长方形。它和「伪八」车头接近，区分时先读编号，再看中间车厢的门窗。',
    feature:'118 到 125 号通过调入同系列中间车扩编。117 号经历过修复，部分中间车不同，不能只按侧门判断。',
    drive:'西门子 GTO-VVVF（典型）',motorName:'1TB2010-1GA02',
    insight:'按图示方向，02、04、06 车带弓。与 01A04 相比，六节动车的位置相同，第三处受电弓却落在不同车厢。'
  },
  {
    id:'01A04',nick:'伪八',former:'AC01B',aliases:['AC01B型'],pair:'01A03',file:'204',
    runs:shRange(126,137),range:'126–137',time:182,
    plate:'128',location:'莲花路',by:'YuDiao1118',focus:'51% 49%',wiki:1,
    intro:'128 号和「老八」都有方灯。列车出站时，留意头车与中间车相接处，原有头车与新造中间车的门窗样式不同。',
    feature:'片中约 02:41 可见 127 号头车，随后是新造的中间车。片中编号 126–137 指这批扩编车。',
    drive:'西门子 IGBT-VVVF',motorName:'1TB2010-1GA02',
    insight:'保留两端带司机室的拖车，中间编入六节新造动车。「伪八」是车迷对这种扩编来历的称呼，实际仍是八节车。'
  },
  {
    id:'01A05',nick:'胖头鱼',former:'AC06',aliases:['白肥鱼','阿尔斯通'],pair:'01A06',file:'206',
    runs:shRange(140,155),range:'140–155',time:247,
    plate:'0155',location:'莲花路',by:'XiaYZ2023',focus:'76% 53%',wiki:2,
    intro:'看白色圆弧车头，左右各有一大一小两盏圆灯。侧窗连成宽黑带，下沿是一条红腰线。照片中的 0155，就是片中编号范围的最后一列。',
    feature:'这批车交付时就是八节编组。车迷把这种宽圆的车头叫作「胖头鱼」，旧型号为 AC06。',
    drive:'阿尔斯通 ONIX 1500',motorName:'4LCA-2138',
    insight:'两端有司机室但不带牵引电机，中间六节都有动力。按图示方向，02、04、07 车还装有受电弓。只数受电弓会少算三节动车。'
  },
  {
    id:'01A06',nick:'钢铁侠',former:'',aliases:['钢铁侠一世','钢一'],pair:'01A07',file:'230',
    runs:shRange(156,166),range:'156–166',time:290,
    plate:'0163',location:'莲花路',by:'XiaYZ2023',focus:'65% 55%',wiki:3,
    intro:'银灰色车头配深色前窗，一条红弧线把两侧灯组连起来。照片上的 0163 对应片中 163 号，属于第一代「钢铁侠」。',
    feature:'与 01A07 很像。先看车号，156 到 166 归这一型。照片里的四位写法是线索，遇到重新喷号的车要看完整编号。',
    drive:'株洲中车时代电气 IGBT-VVVF',motorName:'YQ-190-8H',
    insight:'两代「钢铁侠」的动拖排列和带弓位置相同。01A06 使用时代电气的牵引逆变器，01A07 则采用北京纵横的设备。'
  },
  {
    id:'01A07',nick:'钢铁侠二世',former:'',aliases:['钢铁侠二代','钢二','钢铁侠2世'],pair:'01A06',file:'220',
    runs:shRange(167,186),range:'167–186',time:311,
    plate:'01079',location:'莲花路',by:'XiaYZ2023',focus:'76% 50%',wiki:3,
    intro:'银灰车头和弧形红色饰带很像 01A06。照片上写着 01079，把它按 1 号线第 79 列来读，就能对上视频里的 179。',
    feature:'片中写作 167–186，五位写法是 01067–01086。两代车的正面几乎一样，看车号比猜外形更可靠。',
    drive:'北京纵横 TKQ506B-2000',motorName:'ZXAM-1901A-4',
    insight:'两代车都从直流接触网取电，再由逆变器为交流牵引电机供电。列车的走行音会随逆变器控制方式和速度变化，仅凭一段录音很难认准车号。'
  }
]
const shModels=shSeries.map((s,i)=>{
  const src='https://commons.wikimedia.org/wiki/File:'+shPhotoFiles[i]
  s.photo='assets/sh-'+s.id.toLowerCase()+'.jpg'
  s.credit=src
  s.clock=[Math.floor(s.time/60),s.time%60].map(n=>String(n).padStart(2,'0')).join(':')
  s.clip=shVideo+'?t='+s.time
  return {
    id:s.id,sh:s,city:'上海',family:'地铁',route:'1号线',color:'#c82038',variant:'8 辆 A 型车',
    speed:80,length:s.history?undefined:188.42,doors:5,supply:'直流 1,500 V',pair:s.pair,file:s.file,
    cars:i<3?'Tc Mp M Mp M Mp M Tc':'Tc Mp M Mp M M Mp Tc',
    intro:s.intro,insight:s.insight,extra:[
      shWiki[s.wiki],...(s.refs||[]),shInventory,shFilm,['实车照片 · '+s.by+' · Wikimedia Commons',src],
      ['照片许可 · CC BY-SA 4.0',shLicense]
    ]
  }
})

// Only accept a consist number in an explicit Line 1 format. Side stencils identify individual cars.
const shCode=value=>String(value||'').normalize('NFKC').trim().toUpperCase()
  .replace(/[\s\-()（）/,，、]/g,'').replace(/^(上海地铁|上海轨道交通)?1号线/,'').replace(/号(车组|列车|车)?$/,'')
function shRun(value){
  const code=shCode(value)
  if(/^0?1\d\d$/.test(code))return Number(code)
  if(/^010\d\d$/.test(code))return 100+Number(code.slice(-2))
  return 0
}
const shByRun=run=>shSeries.find(s=>s.runs.includes(run))
const shFive=run=>'010'+String(run-100).padStart(2,'0')
function shFind(value){
  const code=shCode(value)
  if(!code)return
  const run=shRun(code)
  if(run)return shByRun(run)
  return shSeries.find(s=>[s.id,s.nick,...s.former.split(' / '),...s.aliases].some(k=>k&&shCode(k)===code))
}
function shLink(value){
  const s=shFind(value)
  if(!s)return ''
  const run=shRun(value)
  return '#train/'+s.id+(run?'/'+shCode(value):'')
}
function shArt(s,detail=false){
  const label='上海地铁 1 号线 '+s.id+' '+s.nick+'，'+s.location+'站，'+s.plate+' 号车'
  return `<div class="art sh-art" style="--focus:${s.focus}">
    <img src="${s.photo}" alt="${label}" ${detail?'fetchpriority="high"':'loading="lazy"'} decoding="async">
    ${detail?'':'<span class="sh-stamp">实拍</span>'}
  </div>`
}
function shPhotoCredit(s){
  return `<figcaption class="sh-credit">${s.location}站 · ${s.plate}　<a target="_blank" rel="noopener noreferrer" href="${s.credit}">© ${s.by}</a> · <a target="_blank" rel="noopener noreferrer" href="${shLicense}">CC BY-SA 4.0</a></figcaption>`
}
// Crop coordinates are in the source thumbnail's pixel grid. Cropping only affects the view.
const shFrames={
  '01A01':[[522,194,400,400],[581,425,280,118]],
  '01A02':[[397,221,254,254],[409,363,152,66]],
  '01A03':[[179,64,505,505],[253,352,358,146]],
  '01A04':[[276,135,430,430],[336,381,320,131]],
  '01A05':[[491,154,451,451],[574,350,306,125]],
  '01A06':[[391,160,433,433],[475,369,285,117]],
  '01A07':[[498,140,440,440],[574,354,300,123]]
}
function shCrop(s,mode=0){
  const [x,y,w,h]=shFrames[s.id][mode],what=mode?'车头编号和灯组':'车头特写'
  return `<span class="sh-crop" style="aspect-ratio:${w}/${h}"><img src="${s.photo}" style="width:${96000/w}%;left:${-100*x/w}%;top:${-100*y/h}%" alt="${s.id} ${s.nick} · ${s.plate} 号车的${what}"></span>`
}
function shPhotoDialog(s){
  openModal('实车照片',`<div class="modal-top"><h2>${s.id} · ${s.nick}</h2>${closeBtn}</div>
    <div class="sh-inspect">
      <div class="switch" role="group" aria-label="照片视图">${['车头特写','车号与灯组','整张照片'].map((label,i)=>`<button data-photo-view="${i}" aria-pressed="${!i}">${label}</button>`).join('')}</div>
      <figure class="sh-full">
        <div class="sh-zoom">${shCrop(s)}</div>${shPhotoCredit(s)}
      </figure>
      <p class="caption">照片按视图裁切显示。点击摄影者名字可在 Wikimedia Commons 查看原图。</p>
    </div>`)
  const modes=$$('[data-photo-view]')
  modes.forEach((button,i)=>button.onclick=()=>{
    modes.forEach(b=>b.setAttribute('aria-pressed',b===button))
    $('.sh-zoom').innerHTML=i===2?`<img src="${s.photo}" alt="${s.plate} 号车实拍">`:shCrop(s,i)
  })
}
function shQuickLink(){
  return `<a class="sh-start" href="#train/01A05"><span class="sh-symbol">1</span>
    <span><b>上海地铁 1 号线 · 实车图鉴</b><small>七款列车实拍，按车头编号查车型</small></span>
    <span class="sh-pair">${[shSeries[0],shSeries[4],shSeries[6]].map(s=>`<img loading="lazy" src="${s.photo}" alt="" style="object-position:${s.focus}">`).join('')}</span>
  </a>`
}
function shLineGallery(){
  return `<div class="sh-line-grid" aria-label="上海地铁 1 号线七款列车">
    ${shSeries.map(s=>`<a href="#train/${s.id}">${shArt(s)}<b>${s.id} · ${s.nick}</b><small>${s.history?'历史 · ':''}${s.range}</small></a>`).join('')}
  </div>`
}
function shSwitcher(t){
  return `<div class="sh-switch" role="navigation" aria-label="按出站合集顺序选择车型">
    ${shSeries.map(s=>`<a href="#train/${s.id}" ${s.id===t.id?'aria-current="page"':''} aria-label="${s.id} ${s.nick}">
      <span class="sh-thumb"><img src="${s.photo}" alt="" style="object-position:${s.focus}">${s.history?'<i>历史</i>':''}</span>
      <strong>${s.id}</strong><span>${s.nick}</span>
    </a>`).join('')}
  </div>`
}
function shIntro(t,value){
  const s=t.sh,run=shRun(value)
  const selected=s.runs.includes(run),shown=String(value||'')
  return `<section class="sh-guide" aria-label="上海地铁 1 号线实车图鉴">
    <div class="sh-head">
      <div class="sh-heading"><a href="#lines/sh1"><span class="sh-symbol">1</span>上海地铁 1 号线</a><span>出站认车</span></div>
      <form id="sh-find" role="search" aria-label="按上海地铁 1 号线车头编号查找">
        <label>${icon('search',18)}<input id="sh-number" name="sh-number" type="text" maxlength="28" placeholder="车头编号或昵称，如 01079" aria-label="车头编号或昵称" autocomplete="off" value="${selected&&/^0?1[0-9]{2}$|^010[0-9]{2}$/.test(shown)?shown:''}"></label>
        <button type="submit">查车型</button>
        <output id="sh-message" aria-live="polite" hidden></output>
      </form>
    </div>
    ${shSwitcher(t)}
    <div class="sh-detail panel">
      <figure>
        <button class="sh-enlarge" data-sh-photo="${t.id}" aria-label="放大 ${t.id} 实车照片">
          ${shArt(s,true)}
          <span>看车头<svg width="16" height="16" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" fill="none" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M6 10h8m-4-4v8m5 1 6 6"/></svg></span>
        </button>
        ${shPhotoCredit(s)}
      </figure>
      <div class="sh-copy">
        <div class="train-title"><h1>${s.id} <em>${s.nick}</em></h1>${bookmark(t.id)}</div>
        <div class="sh-marks">${s.history?'<b>历史车型</b>':''}${s.former?`<span>${s.former}</span>`:''}<span>片中车号 ${s.range}</span></div>
        ${selected?`<p class="sh-hit">车号 ${shFive(run)} 对应片中 ${run} 号${shRun(s.plate)===run?'，与照片同列':'。照片为同型 '+s.plate+' 号车'}</p>`:''}
        <p>${s.intro}</p>
        <p>${s.feature}</p>
        <div class="pair-links sh-buttons">
          <a href="${s.clip}" class="sh-play" target="_blank" rel="noreferrer noopener" aria-label="去哔哩哔哩看 ${s.nick} 出站 ${s.clock}">${rideIcon('play')}看出站 ${s.clock}</a>
          <a class="secondary" href="#compare/${t.id},${t.pair}">${icon('compare',16)}与 ${t.pair} 对比</a>
          <a class="secondary" href="#lines/sh1">${icon('route',16)}行车地图</a>
        </div>
        <div class="sh-source"><a href="${shVideo}" target="_blank" rel="noopener noreferrer">出站合集 · 01A05胖头鱼-150</a> · 2022 年 12 月<br>时间点取自对应出站片段，照片另附署名。</div>
      </div>
    </div>
  </section>`
}
function shCenter(){
  const strip=$('.sh-switch'),current=strip?.querySelector('[aria-current]')
  if(current)strip.scrollLeft+=current.getBoundingClientRect().left-strip.getBoundingClientRect().left-(strip.clientWidth-current.offsetWidth)/2
}
function initShGuide(t){
  const form=$('#sh-find'),input=$('#sh-number'),out=$('#sh-message')
  shCenter()
  function report(message){
    out.textContent=message
    out.hidden=!message
    if(message)input.focus({preventScroll:true})
  }
  input.oninput=()=>report('')
  input.onkeydown=e=>{if(e.key==='Escape')report('')}
  form.onsubmit=e=>{
    e.preventDefault()
    const value=input.value.trim(),target=shLink(value),code=shCode(value)
    if(!target){
      if([138,139].includes(shRun(value)))report('138、139 不在这七款的片中编号内。请核对拍摄年份和车头号。')
      else if(!value)report('试试 114、0155、01079，或输入“老八”。')
      else if(code==='DC01'||code==='AC01')report(code+' 有多个改型。请补充后缀或输入车头编号。')
      else report('这七款里没找到。请看车头的列车编号，例如 115，车身侧面的单节车号不适用。')
      return
    }
    if(location.hash===target)report('当前车型为 '+t.id+' '+t.sh.nick+'。')
    else location.hash=target
  }
  $('[data-sh-photo]').addEventListener('click',()=>shPhotoDialog(t.sh))
}
function shOverview(t){
  return `<div class="sh-overview"><span>8A · ${t.ratio}</span><span>每节每侧 5 对门</span><span>运营上限 80 km/h</span><span>直流 1,500 V 接触网</span></div>`
}
function shFacts(t){
  const s=t.sh
  return `<section class="panel facts"><h2>车号和牵引设备</h2>
    <div><h3>怎么看车号</h3><p>${shRun(s.plate)}、0${shRun(s.plate)} 和 ${shFive(shRun(s.plate))} 都能查到照片里的这列车。${s.id} 表示一款车型，车头的列车编号才指向某一列。</p></div>
    <div><h3>${s.drive}</h3><p>代表性电机为 ${s.motorName}。按每节动车 4 台、每台 190 kW 算，6 节共有 24 台，电机额定功率合计 4,560 kW。设备以具体批次和改造情况为准。</p></div>
    <div><h3>三处受电，六节驱动</h3><p>按上图顺序，${pantoInfo(t)}装有受电弓。接触网供电经逆变器调节后驱动电机，没装弓的动车也能提供牵引力。</p></div>
  </section>`
}
// Metro cars on this page are schematic. Each side of an 8A car has five pairs of doors.
// Share the door spacing and bogie markers across all metro diagrams.
function metroElevation(t,i){
  const type=t.cars[i],cab=type.includes('c'),reverse=i===t.n-1,fish=t.id==='01A05'
  const steel=['01A06','01A07'].includes(t.id),old=!steel&&!fish
  const metal=steel?'#bfc6cd':'#f8fafc',band=steel?'#4d5660':fish?'#292e37':'#f2f5f7'
  const shell=!cab?'M2 17H134V38H2Z':fish?'M1 32Q4 17 15 17H134V38H4Z':steel?'M3 37V24Q3 17 12 17H134V38Z':'M3 38V19Q3 17 6 17H134V38Z'
  const left=cab?19:6,spacing=(cab?101.6:114.4)/(t.doors-1)
  return `<svg class="car-svg" viewBox="0 0 136 48" aria-hidden="true">
    <path d="M0 45H136" stroke="#aab7c6" stroke-width="1.7"/>
    <g transform="${reverse?'translate(136 0) scale(-1 1)':''}">
      ${[19,115].map(x=>`<rect x="${x-11}" y="37" width="22" height="5" rx="2" fill="#364354"/><circle cx="${x-6}" cy="41" r="3.4" fill="#27374f"/><circle cx="${x+6}" cy="41" r="3.4" fill="#27374f"/>${type.startsWith('M')||type==='TMc'&&x===115?`<rect x="${x-8}" y="38.4" width="16" height="2.1" rx="1" fill="#4cb8ff"/>`:''}`).join('')}
      <path d="M28 16H49M91 16H110" stroke="#738297" stroke-width="3" stroke-linecap="round"/>
      <path d="${shell}" fill="${metal}" stroke="#727e90" stroke-width="1.1"/>
      <rect x="${cab?13:3}" y="19" width="${cab?120:130}" height="10.8" fill="${band}"/>
      ${cab?`<path d="${fish?'M4 28L9 19H15V28Z':'M4 28V21Q4 19 7 19H15V28Z'}" fill="#202f3e"/><path d="M11 19V28" stroke="${metal}" stroke-width="1"/>`:''}
      <path d="M4 31H133" stroke="${t.sh?(steel?'#eb3038':'#c91c37'):t.color}" stroke-width="2.3"/>
      <path d="M5 36H133" stroke="#8994a2" stroke-width="1.4"/>
      ${Array.from({length:t.doors},(_,j)=>{
        const x=left+spacing*j
        return `<g class="sh-door" transform="translate(${x} 0)">
          <rect x="0" y="19.3" width="10" height="16.7" rx="1" fill="${metal}" stroke="#6a7483" stroke-width=".75"/>
          <rect x="1" y="20.6" width="3.2" height="6.9" rx=".8" fill="#273e51"/><rect x="5.8" y="20.6" width="3.2" height="6.9" rx=".8" fill="#273e51"/>
          <path d="M5 19V36" stroke="#69788b" stroke-width=".7"/>
          ${j===t.doors-1?'':`<rect x="12" y="20.6" width="${spacing-14}" height="7" rx="1" fill="${old?'#395269':'#263d50'}" stroke="#627284" stroke-width=".6"/>`}
        </g>`
      }).join('')}
      ${type.includes('p')?'<path d="M55 16v-2h20v2M59 14l12-6-12-5M51 3h17" stroke="#344662" stroke-width="1.8" fill="none" stroke-linejoin="round"/>':''}
    </g>
  </svg>`
}
