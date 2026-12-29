'use strict'
const num = n=>String(n).padStart(2,'0')
const carNo = (t,i)=> t.centralized?(i===0?'动力':num(i)):num(i+1)
const carTitle = (t,i)=>t.centralized&&i===0?'动力车':carNo(t,i)+' 车'
const tractionSource=['新华网 · 高铁是如何供电的','https://www.news.cn/politics/20250523/99c0b45dfbc04960a2ac25f156633ba0/c.html']
const brakeSource=['新华网 · 地铁再生制动能量回收','https://www.news.cn/info/20210906/80c214c5cbff4aa3a61137959806212f/c.html']
const controlSource=['中车四方所 · 动车组牵引控制系统','https://www.crrcgc.cc/sfs/2016-04/18/article_F645D582A32140EF90086FD9D50A120D.html']
const knownSource=['福建省发改委 · 高速列车为什么采用动车组型式','https://fgw.fujian.gov.cn/ztzl/tljsbgs/fjstlfzqk/fjtljscg/201802/t20180203_808031.htm']
const pantoInfo=t=>t.pantoUnknown?'安装位置待核':t.third?'无，采用第三轨':t.centralized?'动力车':t.cars.map((v,i)=>v.includes('p')?carNo(t,i):'').filter(Boolean).join('、')+' 车'
const supply=t=>(t.third?'第三轨':'接触网')+' · '+t.supply
const meter=t=>t.length?t.length+' m':'—'
const powerVal=t=>t.max?t.max.toLocaleString('en-US')+' kW':'—'
function seat(t,i){
  if(!t.seats)return {name:'通勤客室',info:'每节车单侧 '+t.doors+' 个客室门'}
  const value=t.seats[i],type=value.match(/[A-Z]+/)[0],counts=value.match(/\d+/g)
  return {name:seatClasses[type],info:type==='FXD'?'不设旅客座席':
    counts.length===2?seatClasses[type].split('／').map((c,j)=>c+' '+counts[j]+' 席').join(' · '):
    seatClasses[type]+' '+counts[0]+' 席'}
}
// A compact side elevation. Equipment markers show installation positions, not operation status.
function elevation(t,i){
  if(t.metro)return metroElevation(t,i)
  const type=t.cars[i], end=i===0||i===t.n-1, motor=type[0]==='M',p=type.includes('p')
  const reverse=i===t.n-1
  const box=t.centralized
  const edge=end?(box?16:48):4
  const fill=t.centralized?'#80bd64':t.id==='CR300AF'?'#bbddfa':'#f4f8fe'
  const path=!end?'M2 19Q2 16 6 16H131Q134 16 134 19V38H2Z':box?
    'M2 35L5 20Q6 16 11 16H134V38H4Z':'M1 35Q4 29 22 25L40 17Q45 16 55 16H134V38H8Q1 38 1 35Z'
  const windows=Array.from({length:12},(_,j)=>edge+10+j*9).filter(x=>x<123)
  const wheels=[end&&!box?42:19,113].map(x=>`<rect x="${x-11}" y="37" width="22" height="5" rx="2" fill="#34455e"/><circle cx="${x-6}" cy="41" r="3.5" fill="#23374a"/><circle cx="${x+6}" cy="41" r="3.5" fill="#23374a"/>${motor?`<rect x="${x-9}" y="38.5" width="18" height="2.2" rx="1" fill="#42a6ff"/>`:''}`).join('')
  const doors=[edge+1,122].map(x=>`<rect x="${x}" y="19" width="7" height="16" rx="1.3" fill="${fill}" stroke="#7f92ab" stroke-width=".8"/><rect x="${x+1.6}" y="21" width="4" height="6" rx="1" fill="#324968"/>`).join('')
  return `<svg viewBox="0 0 136 48" class="car-svg" aria-hidden="true">
     <path d="M0 45H136" stroke="#9cabc1" stroke-width="1.7"/>
     <g transform="${reverse?'translate(136 0) scale(-1 1)':''}">
     ${wheels}
     <path d="${path}" stroke="#6e819b" stroke-width="1" fill="${fill}"/>
     <path d="M${edge} 34H134V38H${edge}Z" fill="#98aec1" opacity=".58"/>
     ${end ? (box?'<path d="M6 20h11v7H5Z" fill="#182f4e"/>':'<path d="M22 26l18-8h9l-8 7Z" fill="#1c334e"/><path d="M9 32L31 28L24 31Z" fill="'+t.color+'"/>'):''}
     <rect x="${edge}" y="21" width="${133-edge}" height="7" rx="1" fill="#263b55"/>
     <path d="M${end?17:2} 31L${edge+7} 29H134" stroke="${t.color}" stroke-width="2" fill="none"/>
     ${t.centralized&&i===0?'<rect x="51" y="18" width="66" height="14" fill="#6ead57"/><path d="M58 20h52M58 23h52M58 26h52" stroke="#356640"/>':windows.map(x=>`<rect x="${x}" y="22" width="6.6" height="5" rx="1" fill="#577186"/>`).join('')}
     ${doors}
     ${p?'<g stroke="#344662" stroke-width="1.8" fill="none" stroke-linejoin="round"><path d="M72 16v-2h22v2M77 14l14-6-13-5M68 3h18" /></g>':''}
     </g>
  </svg>`
}
function carButton(t,c,i){
  const m=c.includes('M'),name=c==='TMc'?'半动车':m?'动车':'拖车',s=seat(t,i)
  const label=state.showSeats?s.name:(m?icon('bolt',14):'')+name
  return `<button class="car ${m?'motor':'trailer'}${c==='TMc'?' half-motor':''}" data-car="${i}" aria-pressed="${state.car===i}" aria-label="${carTitle(t,i)}，${name} ${c}，${s.info}">
    <span class="car-number">${carTitle(t,i)}</span>${elevation(t,i)}
    <span class="car-kind">${label}</span><b>${state.showSeats?t.seats[i].match(/\d+/g).join('+')+' 席':c}</b>
  </button>`
}
function bogieCount(t,i){
  if(!t.half)return ''
  const half=t.cars[i]==='TMc'
  return `<div class="bogie-row">
    ${[true,!half].map(m=>`<span class="${m?'powered':''}"><svg aria-hidden="true" width="45" height="23" viewBox="0 0 46 23"><path d="M4 4h38l-3 8H7Z" fill="currentColor"/><g stroke="currentColor" fill="white" stroke-width="3"><circle cx="10" cy="15" r="6"/><circle cx="36" cy="15" r="6"/></g></svg>${m?'动力转向架':'非动力转向架'}</span>`).join('')}
    <b>${half?'折算 0.5 动':'折算 1 动'}</b></div>`
}
function carDetail(t,i){
  const c=t.cars[i],m=c.includes('M'),cab=c.includes('c'),bow=c.includes('p'),transform=t.transformers?.includes(i+1)
  const badges=[cab?'司机室':'',bow?'受电弓':'',transform?'牵引变压器':'',m?'牵引电机':''].filter(Boolean)
  let desc
  if(c==='TMc')desc='这节头车有司机室。车下两台转向架中，一台由牵引电机驱动，另一台随车滚动。按动力转向架数折算，这里算半节动车。'
  else if(t.centralized&&m)desc='这节动力车集中了全列的牵引设备，能在前方牵引，也能从后方推送其余八节车。'
  else if(cab&&m)desc='司机室和牵引电机在同一节车上。这一端既能操控整列车，也能直接驱动车轮。'
  else if(cab&&t.id==='TYM02')desc='这里是开放式司机室。全自动运行时，列车控制系统指挥列车起停。头车下方没有牵引电机，真正驱动车轮的是中间四节。'
  else if(cab)desc='司机可以在这里控制整列车。车下没有牵引电机，列车起步要靠其他车辆出力。'
  else if(bow&&!m)desc='车顶的受电弓可以从接触网取电，'+(transform?'车下的变压器还负责降压。':'电能通过车间线路送往牵引设备。')+'这节车没有牵引电机。'
  else if(bow)desc='这节车既装有受电弓，也有牵引电机。'+(transform?'车下还装有牵引变压器，负责降压。':'它可以取电，也能驱动车轮，是一节带弓动车。')
  else if(m)desc=(transform?'这节车虽然没有受电弓，却装有牵引变压器。':'')+'牵引变流器调节送给电机的电流。电机通过传动机构带动车轮，这节车就能为全列出力。'
  else desc='车轮随列车滚动，车下没有牵引电机。它通过车钩与相邻车辆传递纵向力，也能通过自身的制动装置参与减速。'
  if(t.sh&&m)desc+='本型代表性牵引电机为 '+t.sh.motorName+'。'
  return `<div class="car-readout-top"><h3>${carTitle(t,i)} <span>·</span> ${c==='TMc'?'半动车':m?'动车':'拖车'} <em>${c}</em></h3>
   <div class="hardware">${badges.map(b=>'<span>'+b+'</span>').join('')}</div></div>
   <p>${desc}</p>${bogieCount(t,i)}<div class="seat-info">${icon('chair',18)}${seat(t,i).info}</div>${carPhotograph(t,i)}`
}
function formation(t){
  return `<div class="car-grid" style="--count:${t.n===16?8:t.n};--small:${t.n===6||t.n===9?3:4}">${t.cars.map((c,i)=>carButton(t,c,i)).join('')}</div>
    <div class="car-detail" aria-live="polite">${carDetail(t,state.car)}</div>`
}
function formationPanel(t){
  return `<section class="panel formation">
    <div class="section-head"><h2>逐车看编组</h2>${t.metro?'':segments(['动力分布','席位分布'],'layout',state.showSeats)}</div>
    ${t.sh?shOverview(t):''}
    <div class="legend"><span><i></i>M 动车</span>${t.half?'<span class="half-key"><i></i>TMc 半动车</span>':'<span><i></i>T 拖车</span>'}<span>c 司机室</span>${t.third||t.pantoUnknown?'':'<span>p 受电弓</span>'}<span class="hint">点选任意车厢查看设备</span></div>
    <div id="formation" data-model="${t.id}">${formation(t)}</div>
    <p class="caption">${t.sh?'按图示顺序从左到右编号，换一端看时顺序相反。':t.metro?'车厢按图示顺序编号。':'本图采用'+t.variant+'，不同批次的席位与设备可能有别。'}${t.half?'蓝色短线表示动力转向架，头车按半节折算，图示不区分具体朝向。':''}${t.pantoUnknown?'受电弓安装位置待核，图中未标示。':t.third?'车辆从第三轨取电。':'弓形标记只表示安装位置，实际升弓按运行需要决定。'}</p>
  </section>`
}
function flow(t){
  const mode=state.power
  const nodes=[[t.third?'power':'panto',t.third?'第三轨':'接触网'],...(!t.metro||t.ac?[['power','变压器']]:[]),['wave','变流器'],['motor','牵引电机'],['wheel','车轮']]
  const descriptions=[
    (t.third?'受流器从第三轨': '受电弓从接触网')+'引入'+t.supply+' 的电。'+(t.metro&&!t.ac?'逆变器把直流电变为可调的三相交流电。':'牵引变压器先降压，变流器再整流、逆变，输出可调的三相交流电。')+'电机带动车轮，轮轨间的黏着力推动列车前进。',
    '司机或自动控制系统撤去牵引力，列车靠惯性继续前行。平直线路上的阻力会让速度逐渐下降，较陡的下坡上却可能加速。照明、空调等辅助设备仍可用电。',
    '车轮反过来带动电机发电，电机产生与转动方向相反的转矩，列车因此减速。供电系统能接收时，部分能量可以回送电网。实际制动还需要与空气制动配合。'
  ]
  return `<div class="flow mode-${mode}" aria-label="${['电能从电网流向车轮','惰行，车轮继续滚动','能量由车轮向电网回送'][mode]}">${nodes.map(([ic,name])=>`<div class="node"><span>${icon(ic,25)}</span>${name}</div>`).join('')}</div>
    <p>${descriptions[mode]}</p>`
}
function flowPanel(t){
  return `<section class="panel energy"><div class="section-head"><h2>牵引与制动</h2>${segments(['牵引','惰行','再生制动'],'power',state.power)}</div>
    <div id="energy" data-model="${t.id}" aria-live="polite">${flow(t)}</div>
    <p class="caption">能量路径示意，省略辅助回路和部分电气设备。实际能量回收受车型与供电条件限制。</p>
  </section>`
}
function trainPage(t,value){
  if(t.sh)return shIntro(t,value)+formationPanel(t)+note(t.insight)+flowPanel(t)+shFacts(t)+sources([...t.sources,brakeSource])
  const line=lines.find(l=>linksByLine[l.id]?.includes(t.id))
  const stats=[['速度等级',t.speed+' km/h'],['编组',t.n+' 辆 · '+t.ratio+(t.half?'（等效）':'')],['供电制式',supply(t)],...(t.metro?[['单侧客室车门',t.doors+' 个／车']]:[['示例定员',t.capacity+' 人'],['全长',meter(t)]])]
  return `<div class="trail"><a href="#trains">列车图鉴</a> / <span>${modelTitle(t)}</span></div>
   <section class="train-intro panel">
     ${photoFigure(t.id,Math.max(0,photoKeys[t.id].indexOf(value)))}
     <div class="train-summary"><div class="train-title"><h1>${modelTitle(t)}</h1>${badge(t)}${bookmark(t.id)}</div>
       <div class="variant">${t.metro?t.type:'中国铁路'}　/　${t.variant}　/　${typeOfPower(t)}</div><p>${t.intro}</p>
       <div class="pair-links"><a class="secondary" href="#compare/${t.id},${t.pair}">${icon('compare',17)}与 ${modelTitle(fleet[t.pair])} 对比</a>${line?`<a class="secondary" href="#lines/${line.id}">${icon('route',17)}${line.name} · 看地图</a>`:''}</div>
     </div>
     <dl class="stats">${stats.map(([k,v])=>`<div><dt>${t.metro&&k==='速度等级'?'线路速度上限':k}</dt><dd>${v}</dd></div>`).join('')}</dl>
   </section>
   ${formationPanel(t)}
   ${note(t.insight)}
   ${flowPanel(t)}
   <section class="panel facts"><h2>再看一眼参数</h2>
     <div><h3>${t.third?'受流方式':'受电弓位置'}</h3><p>${t.pantoUnknown?'列车通过接触网取电，具体安装位置待核。':t.third?'接触轨旁的受流器从第三轨接触面取电。':pantoInfo(t)+'装有受电弓。取电设备与牵引电机可以分布在不同车厢。'}</p></div>
     <div><h3>${t.max?'最大功率约 '+powerVal(t):typeOfPower(t)}</h3><p>${t.max?'采用车型资料页的整列最大功率口径。电机、传动装置有损耗，这一数值与制造商标注的轮周牵引功率可能不同。':t.centralized?'整列牵引设备集中在一节动力车上，改变行驶方向时也能在另一端操纵。':'多节车辆参与牵引。地铁的定员包含站立乘客，不与跨城列车按座位统计的定员直接比较。'}</p></div>
     <div><h3>${t.speed} km/h 的含义</h3><p>${t.metro?'这里按该线路公布的速度上限列示，车辆设计速度可能更高。':'这里标的是车型速度等级。'+(t.id.startsWith('CRH38')?'380 系列按 350 公里级展示，型号中的 380 不能当作日常车速。':'')}实际速度还要看线路条件、调度安排和停站间距。</p></div>
   </section>
   ${sources([...t.sources,tractionSource,controlSource,brakeSource])}`
}
function compareCell(t){
  return `<div class="mini-cars" style="--n:${t.n===16?8:t.n}">${t.cars.map(c=>`<span class="${c==='TMc'?'is-half':c[0]==='M'?'is-m':''}">${c}</span>`).join('')}</div>`
}
function compareHeading(t,other,i){
  return `<div class="comp-model">
    <a href="#train/${t.id}" aria-label="查看 ${modelTitle(t)}">${t.sh?shCrop(t.sh):art(t)}</a>
    <label><select aria-label="选择第 ${i+1} 款车型" data-compare="${i}">${models.map(m=>`<option ${t===m?'selected':''} ${m===other?'disabled':''} value="${m.id}">${modelTitle(m)}</option>`).join('')}</select>${icon('down',17)}</label>
    <a href="#train/${t.id}">查看逐车编组</a>
  </div>`
}
function comparison(key){
  const ids=key?.split(',')||[]
  const a=models.find(t=>t.id===ids[0])||fleet.CRH380A
  const b=models.find(t=>t.id===ids[1]&&t!==a)||fleet[a.pair]
  const fields=[['车型',t=>t.type+' · '+t.variant],['速度等级',t=>t.speed+' km/h'],['编组长度',t=>t.n+' 辆'],['动力配置',t=>t.ratio+(t.half?'（等效）':'')+' · '+typeOfPower(t)],['动车占比',t=>Number((100*t.m/t.n).toFixed(1))+'%'],['逐车排列',compareCell],['受电弓位置',pantoInfo],['供电',supply],['车长',meter],['最大功率',powerVal],['示例定员',t=>t.capacity?t.capacity+' 人':'—'],['客室车门',t=>t.doors?'每侧 '+t.doors+' 个':'—']]
  if(a.sh||b.sh)fields.unshift(['车迷昵称',t=>t.sh?.nick||'—'],['片中车号',t=>t.sh?.range||'—'],['牵引设备',t=>t.sh?.drive||'—'],['牵引电机',t=>t.sh?.motorName||'—'])
  let keyPoint
  const pair=[a.id,b.id].sort().join()
  if(pair==='TYM01,TYM02')keyPoint='两列车都是 6 辆 A 型车，动力、受电弓与司机室的排列相同。照片里，1 号线车厢用了蓝色吊环，2 号线展车用了红边前窗和红色吊环。点击照片可以查看客室细节。'
  else if(pair==='CR400AF,CR400BF')keyPoint='两张照片都拍于 2019 年 4 月 21 日的柳州磨滩。沿着前窗看向车身，红色飘带的是 CR400AF，金色线条的是 CR400BF。再看下面的动力配置，两列车恰好都是 4 动 4 拖。'
  else if(a.half||b.half)keyPoint='福州 6 号线的 TMc 为半动车，每端各有一台动力转向架。表中 3 动 1 拖和 75% 均按转向架折算，实际四节车都能出力。'
  else if(a.pantoUnknown||b.pantoUnknown)keyPoint='长春 1 号线按 4 动 2 拖展示。受电弓安装车位尚待核实，表格留有说明。'
  else if(pair==='01A06,01A07')keyPoint='相近的银灰色车头配红色弧线，先看车号。片中 166 号属于 01A06，167 号起属于 01A07。两款车的受电弓位置一致，牵引逆变器和电机型号不同。'
  else if(pair==='01A03,01A04')keyPoint='两款车头都用方灯。除了看车号，还能对照车顶。按图示排列，01A03 的第三处受电弓在 06 车，01A04 的在 07 车。'
  else if(pair==='01A01,01A02')keyPoint='看中间六节车。01A02 的两端沿用旧车，中间是新造动车。片中的 114 号归 01A01，115 号归 01A02。01A01 已退出常规载客。'
  else if(a.centralized||b.centralized)keyPoint='留意专用动力车。CR200J1-A 把动力集中在一端，另一款车则由多节动车共同出力。'
  else if(a.m===b.m&&a.n===b.n)keyPoint=a.cars.join()===b.cars.join()?'两列车的动拖和受电弓位置一致。相同的编组也可以搭配不同的动力设备和车体。':'两列车的动车占比一致，车厢排列或受电弓位置却不同。对照逐车排列读一遍就能发现。'
  else if(a.n===16||b.n===16)keyPoint='长编组列车中间的两节为无司机室的拖车，车厢之间有通道。两列短编组重联时，相接处各有一个车头，旅客无法从车内通过。'
  else keyPoint=`${modelTitle(a)} 有 ${a.m} 节动车，${modelTitle(b)} 有 ${b.m} 节。比较加速能力还要看电机功率、重量和轮轨黏着条件，单看动车数量无法判断谁更快。`
  main.innerHTML=subhead('车型对比',(a.sh&&b.sh?'点击车头实拍可查看车号和原片。':'点击照片可进入车型页查看原图。')+(a.half||b.half?'TMc 为半动车。':'')+'蓝色代表动车，灰色代表拖车，p 表示受电弓，c 表示司机室。')+`
    <div class="comparison panel"><div class="comp-head"><div>选择车型</div>${compareHeading(a,b,0)}${compareHeading(b,a,1)}</div>
    ${fields.filter(([,f])=>f(a)!=='—'||f(b)!=='—').map(([label,f])=>`<div class="comp-row"><span>${label}</span><div>${f(a)}</div><div>${f(b)}</div></div>`).join('')}</div>
    ${note(keyPoint)}
    <p class="caption">地铁列线路速度上限，其他车型列速度等级。最大功率按车型资料页口径，非轮周功率。横线表示不适用或未列数据。</p>
    ${sources([...new Map([...a.sources,...b.sources].map(row=>[row[1],row])).values()])}`
  $$('[data-compare]').forEach(el=>el.onchange=()=>{location.hash='compare/'+$$('[data-compare]').map(s=>s.value).join(',')})
}
