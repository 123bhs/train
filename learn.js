'use strict'
const couplingSource=['中国铁路广州局 · 重联列车与长编组','https://m.thepaper.cn/newsDetail_forward_24944414']
const LESSONS=[
  {
    id:'model',title:'怎样认出坐的是哪款车？',words:'识别 编号 车型 车次 线路 速度 G D CRH 复兴号 和谐号',icon:'train',
    lead:'同一次旅行可以有三个名字。把它们分开记，就能把每次乘车变成一次观察。',
    parts:[
      ['先认车次','车票上的字母和数字合起来标识某趟列车，如 G875。它能帮你找车，却不能单独告诉你列车的具体型号。同一车次在不同日期也可能更换担当车型。'],
      ['再认车型','留意车身上的 CR300AF、CR400AF 或 CRH380A 等标识。先用配色缩小范围，再核对完整的字母和数字。CRH380A 与 CRH380B 只差一个字母，动拖布局就变了。'],
      ['最后认线路','以 2024 年 6 月 15 日的 G875 次为例，G875 是车次，CR400BF-Z 是当天担当的车型。它从武汉经广州南继续南下，行程中的武广段属于京广高铁。'],
      ['12 月 28 日起，字母怎么读？','按 2026 年 12 月 28 日零时起执行的新图，G 代表 350 公里级复兴号，T 代表 300 公里级动车组，K 代表 200 至 250 公里级动车组，D 代表 200 公里及以下动力集中动车组。查以前的乘车记录，要按当时的规则解读。'],
      ['数字不等于表显速度','CR300AF 和 CR400AF 在这里分别归入 250 和 350 公里级。线路限速、停车安排和调度共同决定当时的车速。对照实拍辨认时，记得核对完整的车身编号。']
    ],
    test:['下面哪个信息直接指向具体车型？',['G875','CR400BF-Z','京广高铁'],1,'车次、车型、线路各有分工。知道车次和日期后，才方便查那一趟的实际配车。'],
    link:['lines/jingguang','看看 G875 经过的干线'],refs:[lines[4].sources[2],newRules,couplingSource,fleet.CR300AF.sources[0],fleet.CR400AF.sources[0]]
  },
  {
    id:'formation',title:'4 动 4 拖怎么读？',words:'编组 牵引 动车 拖车 动拖比 司机室 M T Mp Tc 受电弓',icon:'cars',
    lead:'动车组是整列车的名字。拆到单节来看，有的车厢装了牵引电机，有的车厢靠相邻车辆带动。',
    parts:[
      ['M 和 T 先看动力','M 代表动车，至少有部分车轴由牵引电机驱动。T 代表拖车，没有牵引电机。车钩在车辆间传递推力和拉力，所以动车放在中间也能带动前后各车。'],
      ['小写字母再看设备','本图鉴用 c 标记司机室，p 标记受电弓。Tc 是带司机室的拖车，Mp 是带受电弓的动车。取电、驾驶和产生牵引力可以在不同车厢完成。'],
      ['4M4T 还没说完','它只说有四节动车和四节拖车。CR300AF 的 02、04、05、07 车有动力，CRH2A 的 02、03、06、07 车有动力。两者动车都占一半，位置却不同。']
    ],
    example:'formation',
    test:['在图里，Tp 表示哪一种车？',['带司机室的动车','带受电弓的拖车','带受电弓的动车'],1,'先用大写 T 判断它是拖车，再用小写 p 判断车顶装有受电弓。'],
    link:['compare/CR300AF,CRH2A','并排看两种 4 动 4 拖'],refs:[knownSource,fleet.CR300AF.sources.at(-1),fleet.CRH2A.sources.at(-1)]
  },
  {
    id:'energy',title:'电是怎样带动车轮的？',words:'牵引 变流器 变压器 逆变器 接触网 受电弓 轮轨 黏着 惰行 再生制动 刹车 加速',icon:'bolt',
    lead:'以 CR400AF 为例，沿着供电路径走一遍，再切换牵引、惰行和再生制动，看看能量往哪里去。',
    parts:[
      ['电从车顶来','牵引变电所为接触网供电。受电弓顶部的滑板贴着接触线滑动，把 25 千伏单相交流电引入列车。弓装在哪节车，要看车型。'],
      ['变压器降压，变流器调节','牵引变压器先把高电压降下来。变流器先把交流变成直流，再逆变成频率和电压可调的三相交流电，供牵引电机工作。'],
      ['车轮向后推钢轨','电机通过齿轮传动带动车轴。车轮在接触点对钢轨施加向后的力，钢轨给车轮向前的力。轮轨黏着有限，牵引力给得太大，车轮就可能空转。'],
      ['上坡和下坡','上坡时，一部分牵引力要用来克服重力沿坡向下的分量。下坡时，重力可以让列车越来越快，就需要制动来控制速度。']
    ],
    example:'flow',
    test:['再生制动时，牵引电机在做什么？',['像发电机一样工作','继续驱动列车加速','升起受电弓'],0,'车轮带动电机发电，列车一部分动能转回电能。能回收多少还取决于供电系统。'],
    link:['lines/daxi','看大西高铁的 30‰ 坡道'],refs:[tractionSource,controlSource,brakeSource,['中车 · 交直交牵引传动的组成','https://www.crrcgc.cc/crrcgc/2015-10/23/article_193DD15E28624C85AD11701EEBF70A6C.html']]
  },
  {
    id:'coupled',title:'16 辆车为什么有时不相通？',words:'长编组 重联 16 8 车钩 贯通',icon:'compare',
    lead:'站台上两列车看起来一样长，区别藏在 08 和 09 车中间。',
    parts:[
      ['固定长编组','CR400AF-A 出厂就是一列 16 辆车。只有最前、最后两端有司机室，车厢间有贯通道，中间两节可以从车内走通。'],
      ['两组重联','也可以把两列具备重联条件的 8 辆动车组通过车钩连在一起。两列车接受统一控制，同步牵引或制动，中间两个相对的车头没有旅客通道。'],
      ['从车票找线索','如果乘车信息提示重联，先分清车厢号属于前一组还是后一组，再按站台引导找车门。两个 8 辆编组相加不会让列车的速度等级翻倍。']
    ],
    example:'coupled',
    test:['两列 8 辆 CR400AF 重联，一共有几个司机室？',['2 个','3 个','4 个'],2,'每列短编组两端各有一个司机室。重联后中间两个司机室也保留着。'],
    link:['train/CR400AF-A','查看完整的 16 辆编组'],refs:[couplingSource,['京报网 · 重联后的控制方式','https://news.bjd.com.cn/2026/02/12/11580805.shtml'],fleet['CR400AF-A'].sources[0]]
  },
  {
    id:'metro',title:'地铁没有受电弓也能跑吗？',words:'地铁 A型 B型 6B 8A 受电弓 集电靴 第三轨 直流 供电',icon:'power',
    lead:'看地铁可以从车厢数量、车体规格和取电位置这三点开始。',
    parts:[
      ['读懂 6B 和 8A','6B 表示六辆 B 型车编组，8A 表示八辆 A 型车编组。字母表示车体规格。上海 01A05 的车体宽 3 米，北京 SFM05 宽 2.8 米。'],
      ['有的从上方取电','成都地铁 1 号线 SFM06 车顶有受电弓，从接触网取直流 1,500 伏的电。电能通过逆变器转换后供牵引电机使用。'],
      ['还有用交流电的地铁','广州 18 号线的 D1 型车从接触网取得 25 千伏交流电。与常见的直流地铁相比，车上多了牵引变压器降压这一步。'],
      ['有的从旁边取电','北京地铁 4 号线 SFM05 采用直流 750 伏第三轨供电。车辆下部的集电靴与接触轨滑动接触，完成受流。'],
      ['到站时看车门','上海 1 号线的 01A05「胖头鱼」每节车单侧有五对客室车门，成都 SFM06 和北京 SFM05 为四对。停站时多组车门同时开启，能让乘客分散上下车。']
    ],
    test:['看到 6B 能确定什么？',['有六节动车','从第三轨取电','有六节 B 型车'],2,'6B 只说明编组长度和车型规格。两款 6B 地铁的动拖比和取电方式可以不同。'],
    link:['compare/SFM06,SFM05','对比成都和北京的地铁'],refs:[fleet.D1.sources[0],fleet.SFM06.sources.at(-1),fleet.SFM05.sources.at(-1),fleet['01A05'].sources.at(-1)]
  },
  {
    id:'half',title:'四节都有动力，为什么叫三动一拖？',words:'半动车 福州地铁 6号线 TMc 动力转向架 3M1T',icon:'cars',
    lead:'看福州地铁 6 号线的 0620 号车。判断一节车有多少动力，还可以再往下看一层，数它的转向架。',example:'half',
    parts:[
      ['先数中间两节','车体下方的转向架承载车身和轮对。中间两节 Mp 每节各有两台动力转向架，合起来是四台。'],
      ['再看两端的 TMc','两端的司机室下面各有两台转向架，只有一台提供动力。因此一节头车相当于半节动车加半节拖车。'],
      ['换个单位就明白了','全列 8 台转向架，6 台提供动力、2 台没有动力。按每节车两台转向架来折算，正好是 3 动 1 拖。']
    ],
    test:['如果只数有牵引电机的车厢，会有几节？',['2 节','3 节','4 节'],2,'两端的半动车也装有牵引电机。这里的 3 动 1 拖是按动力转向架折算的。'],
    link:['train/FZ6','看看半动车下面的转向架'],refs:fleet.FZ6.sources
  }
]
function lessonExample(l){
  if(l.example==='flow')return flowPanel(fleet.CR400AF)
  if(l.example==='formation')return formationPanel(fleet.CR300AF)
  const diagram=(t,i)=>`<div class="couple-unit">${elevation(t,i)}<b>${i===7?'08':'09'} 车</b></div>`
  if(l.example==='coupled')return `<div class="coupling">${[fleet['CR400AF-A'],fleet.CR400AF].map((t,i)=>`<div><h3>${i?'两组重联':'固定长编组'}</h3><div>${diagram(t,7)}${diagram(t,i?0:8)}</div><small>${i?'两个车头相接，车内不通':'中间车相接，可从车内通过'}</small></div>`).join('')}</div>`
  const t=l.id==='model'?fleet.CR300AF:l.id==='half'?fleet.FZ6:fleet.SFM05
  return `<a class="lesson-image" href="#train/${t.id}">${art(t)}<div><h3>${modelTitle(t)}</h3><p>${t.type} · ${t.variant}</p>${specs(t)}<b>查看编组</b></div></a>`
}
function learnPage(id){
  const l=LESSONS.find(x=>x.id===id)||LESSONS[0]
  pageTitle(l.title+' · 轨道课堂')
  const [question,opts]=l.test
  state.car=0;state.showSeats=0
  main.innerHTML=subhead('轨道课堂','从站台上能看到的细节出发，读懂列车的编组、牵引和供电。')+`<div class="lessons">
   <aside class="lesson-nav panel">${LESSONS.map(v=>`<a href="#learn/${v.id}" ${l===v?'aria-current="true"':''}>${icon(v.icon,19)}${v.title}</a>`).join('')}</aside>
   <article class="lesson panel"><h2>${l.title}</h2><p class="lead">${l.lead}</p>
     ${lessonExample(l)}
     <div class="lesson-parts">${l.parts.map(([title,copy])=>`<section><h3>${title}</h3><p>${copy}</p></section>`).join('')}</div>
     <section class="quiz"><h3>随堂一问</h3><p>${question}</p>
       <div>${opts.map((v,i)=>`<button data-test="${i}" data-lesson="${l.id}">${v}</button>`).join('')}</div>
       <p id="answer" aria-live="polite"></p>
     </section>
     <div class="nextlesson"><a class="primary" href="#${l.link[0]}">${l.link[1]}</a>
       <a href="#learn/${LESSONS[(LESSONS.indexOf(l)+1)%LESSONS.length].id}">${l===LESSONS.at(-1)?'回到第一课':'下一课'}</a></div>
     ${sources(l.refs)}
   </article>
  </div>`
}
function exploreAction(d,b){
  if(d.car!==undefined){
    state.car=Number(d.car)
    $$('[data-car]').forEach(x=>x.setAttribute('aria-pressed',x===b))
    const t=fleet[$('#formation').dataset.model]
    $('.car-detail').innerHTML=carDetail(t,state.car)
  }else if(d.layout!==undefined){
    state.showSeats=Number(d.layout)
    $$('[data-layout]').forEach(x=>x.setAttribute('aria-pressed',x===b))
    $('#formation').innerHTML=formation(fleet[$('#formation').dataset.model])
  }else if(d.power!==undefined){
    state.power=Number(d.power)
    $$('[data-power]').forEach(x=>x.setAttribute('aria-pressed',x===b))
    $('#energy').innerHTML=flow(fleet[$('#energy').dataset.model])
  }else if(d.test!==undefined){
    const [,opts,i,desc]=LESSONS.find(l=>l.id===d.lesson).test
    $$('[data-test]').forEach(x=>x.className='')
    const ok=i===Number(d.test)
    b.className=ok?'correct':'wrong'
    $('#answer').textContent=(ok?'答对了！':'再想一下。')+desc
  }
}
