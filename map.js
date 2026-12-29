'use strict'
// Hand-drawn network coordinates. A single node can represent several stations in one city.
const mapCities={
  衡水:[729,247,0],沧州:[809,207,0],黄骅港:[881,195,0],巴彦浩特:[299,160,0],
  乌鲁木齐:[75,90],哈密:[153,168],嘉峪关:[227,242],西宁:[248,310],兰州:[320,310],银川:[357,189],中卫:[319,237,0],
  呼和浩特:[472,96],乌兰察布:[551,96,0],大同:[557,148],怀安:[611,96,0],张家口:[659,96,0],
  北京:[730,122],天津:[809,171],秦皇岛:[877,171,0],承德:[817,70,0],沈阳:[963,135],大连:[965,214],长春:[1014,84],哈尔滨:[1066,32],
  长白山:[1097,147],吉林:[1072,84,0],珲春:[1176,112],伊春:[1124,22,0],牡丹江:[1176,71,0],佳木斯:[1178,32,0],
  雄安:[705,179,0],良乡:[672,149,0],石家庄:[654,226],太原:[557,226],原平:[557,189,0],延安:[460,245],西安:[460,320],安康:[460,401,0],宝鸡:[391,320,0],
  郑州:[654,320],洛阳:[579,320,0],商丘:[760,320,0],徐州:[852,320],连云港:[961,320,0],青岛:[1011,257],济南:[809,247],滨州:[863,213,0],
  成都:[298,438],汉中:[392,388,0],重庆:[406,496],万州:[480,460,0],黔江:[494,544,0],张家界:[550,519,0],怀化:[550,601,0],宜宾:[322,552,0],蒲江:[245,491,0],
  贵阳:[384,602],昆明:[240,681],南宁:[452,742],玉林:[549,742,0],岑溪:[587,742,0],海口:[510,821],三亚:[510,880,0],
  南阳:[617,365,0],襄阳:[617,412],十堰:[540,385,0],兴山:[541,462,0],宜昌:[572,490],武汉:[706,481],长沙:[687,601],
  阜阳:[768,386,0],合肥:[851,428],淮北:[824,349,0],双堆集:[836,370,0],蚌埠:[867,389,0],巢湖:[878,459,0],马鞍山:[930,459,0],
  盐城:[1034,353,0],南京:[930,423],镇江:[982,422,0],苏州:[1040,440,0],上海:[1115,440],湖州:[1016,480,0],
  杭州:[1042,517],宁波:[1144,517],温岭:[1138,577,0],玉环:[1138,613,0],建德:[972,557,0],兰溪:[978,601,0],
  安庆:[830,506,0],九江:[796,530,0],南昌:[800,601],上饶:[900,601,0],黄山:[930,537,0],赣州:[804,692,0],南平:[931,655,0],龙岩:[895,705,0],
  福州:[1013,668],厦门:[967,740],漳州:[927,747,0],汕尾:[850,769,0],广州:[690,757],深圳:[777,792],香港:[777,836],珠海:[690,818],湛江:[611,814,0],
  新乡:[689,286,0],吴忠:[382,214,0],绍兴:[1082,517,0],温州:[1090,625],天府:[285,466,0],竹料:[674,698,0],新塘南:[740,741,0],南港:[1159,709],台中:[1111,769,0],左营:[1099,833]
}
const paths={
  henggang:'衡水 769,207 沧州 869,207 黄骅港',yinba:'银川 328,189 巴彦浩特',
  jizheng:'济南 770,286 新乡 郑州',shitai:'石家庄 太原',yinzhong:'银川 吴忠 359,237 中卫',
  changji:'长春 吉林',hewu:'合肥 798,481 武汉',hening:'合肥 南京',hangtai:'杭州 绍兴 温岭',yongwen:'宁波 温岭 温州',wenfu:'温州 1056,659 福州',
  daxi:'大同 原平 太原 515,268 515,288 西安',chengyu:'成都 350,438 重庆',
  xulan:'徐州 商丘 郑州 洛阳 西安 宝鸡 兰州',jinghu:'北京 天津 沧州 济南 徐州 蚌埠 南京 镇江 苏州 上海',
  jingguang:'北京 683,169 石家庄 郑州 654,429 武汉 706,582 长沙 687,731 广州',
  hukun:'上海 1115,467 杭州 兰溪 上饶 南昌 长沙 怀化 贵阳 319,602 昆明',
  jibin:'济南 829,227 滨州',yucen:'玉林 岑溪',chaoma:'巢湖 马鞍山',huaibeng:'淮北 双堆集 蚌埠',huaifu:'双堆集 784,370 阜阳',tianpu:'天府 蒲江',
  xiongshang:'雄安 760,229 商丘',xikang:'西安 安康',hayi:'哈尔滨 伊春',yixing:'宜昌 兴山',wenyu:'温岭 玉环',suishenzhuxin:'竹料 新塘南',beijingfuxi:'北京 良乡',xishi:'西安 501,361 十堰',
  taiwan:'南港 台中 左营',jingha:'北京 782,70 承德 900,70 沈阳 长春 哈尔滨',hada:'哈尔滨 长春 沈阳 大连',hamu:'哈尔滨 1137,32 牡丹江',hajia:'哈尔滨 佳木斯',jitu:'吉林 1120,84 珲春',shenbai:'沈阳 1021,147 长白山',
  zhanghu:'张家口 怀安 乌兰察布 呼和浩特',zhangda:'怀安 大同',jidayuan:'乌兰察布 大同 原平',zhengtai:'太原 583,252 郑州',xiyan:'西安 延安',xicheng:'西安 汉中 348,388 成都',
  yinxi:'银川 吴忠 412,244 412,272 西安',lanxin:'兰州 西宁 嘉峪关 哈密 乌鲁木齐',yinlan:'中卫 兰州',zhengyu:'郑州 南阳 襄阳 兴山 万州 重庆',zhengfu:'郑州 720,386 阜阳',
  lianxu:'徐州 连云港',hehang:'商丘 阜阳 811,386 合肥 巢湖 935,480 湖州 杭州',jinjian:'兰溪 建德',
  chenggui:'成都 298,527 宜宾 343,561 贵阳',chengzi:'成都 335,475 335,538 宜宾',yukun:'重庆 378,525 宜宾',yuqian:'重庆 406,579 贵阳',yuqianjiang:'重庆 450,496 黔江',
  guiguang:'贵阳 535,689 622,689 广州',guinan:'贵阳 452,670 南宁',nankun:'南宁 331,742 昆明',hainan:'海口 480,850 三亚 540,850 海口',
  hanshi:'武汉 襄阳 十堰',wuyi:'武汉 625,490 宜昌',changgan:'南昌 赣州',ganshen:'赣州 804,765 深圳',huaihua:'张家界 怀化',wujiu:'武汉 755,530 九江',anjiu:'安庆 九江',he_an:'合肥 安庆',nanyu:'南宁 玉林',nanlong:'南平 龙岩',
  jingjin:'北京 780,122 天津',jingxiong:'北京 雄安',jingzhang:'北京 704,96 张家口',jinqin:'天津 秦皇岛',shiji:'石家庄 衡水 济南',jiqing:'济南 938,247 青岛',qingyan:'青岛 连云港 1001,320 盐城',
  lianzhen:'连云港 961,401 镇江',huning:'南京 987,453 1080,453 上海',ninghang:'南京 湖州 杭州',hangyong:'杭州 绍兴 宁波',hangchang:'杭州 建德 黄山 888,537 南昌',hefu:'合肥 黄山 上饶 南平 福州',fuxia:'福州 厦门 漳州',husuhu:'上海 湖州',xiashen:'厦门 886,769 汕尾 深圳',guangshengang:'广州 744,757 深圳 香港',guangzhu:'广州 珠海',guangshan:'广州 740,741 817,741 汕尾',guangzhan:'广州 659,757 湛江'
}
function pointsFor(l){return paths[l.id].split(' ').map(key=>mapCities[key]?.slice(0,2)||key.split(',').map(Number))}
function railMap(l){
  const routeLines=lines.filter(x=>paths[x.id]&&x!==l)
  const selected=paths[l.id].split(' ')
  const label=(name,x,y,main)=>{
    const active=selected.includes(name)
    const move={巴彦浩特:[0,-19],黄骅港:[45,6],沧州:[-33,-14],衡水:[0,28],温州:[-12,-19],温岭:[36,7],玉环:[35,8],吉林:[0,30],乌兰察布:[0,-18],新乡:[0,-14],天府:[29,8],新塘南:[10,-19],怀安:[0,-19],张家口:[9,-19],天津:[22,23],沈阳:[-19,-17],长春:[-22,-16],哈尔滨:[-39,5],香港:[34,7],海口:[-8,-19],杭州:[0,31],南京:[0,-20],宁波:[1,28],济南:[23,28],南昌:[-30,31],成都:[-4,-20],昆明:[0,33],大同:[-34,5],贵阳:[0,34],左营:[33,0],青岛:[0,32],广州:[-9,-18],深圳:[34,8],北京:[0,-20],西安:[0,-19],福州:[0,-20],呼和浩特:[-3,-22],上海:[41,5],徐州:[0,-20],郑州:[0,-20],兰州:[0,-19],玉林:[0,-20],岑溪:[6,30],长沙:[-32,27],石家庄:[6,-20]}
    const [dx,dy]=move[name]||[0,-17]
    const show=main!==0||active
    return `<g class="map-city ${active?'on':''}"><circle cx="${x}" cy="${y}" r="${active?7.7:show?5:3.3}"/>${show?`<text x="${x+dx}" y="${y+dy}" text-anchor="middle">${name}</text>`:''}</g>`
  }
  const draw=(x,color,weight)=>`<polyline fill="none" stroke-linecap="round" stroke-linejoin="round" points="${pointsFor(x).map(n=>n.join(',')).join(' ')}" stroke="${color}" stroke-width="${weight}"/>`
  return `<div class="panel railmap" style="--line:${paint(l)}">
    <div class="section-head"><h2>${l.name}</h2><div class="map-zoom"><button data-zoom="less" aria-label="缩小">−</button><button data-zoom="reset">全图</button><button data-zoom="more" aria-label="放大">＋</button></div></div>
    <div class="scrollmap"><svg viewBox="0 -12 1240 936" role="group" aria-label="全国铁路选线示意，选择彩色线条可切换线路">
      <defs><pattern id="mesh" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.1" fill="#c2d3e6"/></pattern></defs>
      <path d="M0 0h1240v928H0z" fill="url(#mesh)"/>
      ${routeLines.map(x=>`<a href="#lines/map/${x.id}" aria-label="${x.name}" class="rail-edge"><title>${x.name}</title>${draw(x,'transparent',18)}${draw(x,paint(x),5)}</a>`).join('')}
      ${draw(l,'#fff',15)}${draw(l,paint(l),9)}
      ${Object.entries(mapCities).sort(([k],[j])=>Number(selected.includes(k))-Number(selected.includes(j))).map(([name,v])=>label(name,...v)).join('')}
    </svg></div>
    <p class="caption">彩色粗线为所选线路。按城市合并枢纽，位置、距离与走向已简化，交叉处不一定能换乘。放大后可拖动。</p>
    <div class="map-selection"><div><h3>${l.from} — ${l.to}</h3><p>${l.km} km　·　${l.speedType} ${l.speed} km/h</p></div><a class="primary" href="#lines/${l.id}">查看行车地图</a></div>
   </div>`
}
let mapScale=1
function zoomMap(action){
  const view=$('.scrollmap')
  const previous=mapScale
  mapScale=action==='reset'?1:Math.max(1,Math.min(3.75,mapScale+(action==='more' ? .55 : -.55)))
  const graphic=$('.scrollmap svg')
  const line=railById($('.line-layout').dataset.lineid)
  const coords=pointsFor(line)
  const mid=axis=>{
    const values=coords.map(pt=>pt[axis])
    return (Math.min(...values)+Math.max(...values))/2
  }
  const x=previous===1?mid(0)/1240:(view.scrollLeft+view.clientWidth/2)/graphic.clientWidth
  const y=previous===1?(mid(1)+12)/936:(view.scrollTop+view.clientHeight/2)/graphic.clientHeight
  graphic.style.width=mapScale*100+'%'
  view.scrollLeft=x*graphic.clientWidth-view.clientWidth/2
  view.scrollTop=y*graphic.clientHeight-view.clientHeight/2
}
function initMap(l){
  mapScale=1
  const v=$('.scrollmap')
  let origin,drag=false
  v.onpointerdown=e=>{
    drag=false
    if(e.pointerType==='touch'||e.button!==0)return
    origin={x:e.clientX,y:e.clientY,left:v.scrollLeft,top:v.scrollTop}
  }
  v.onpointermove=e=>{
    if(!origin||!(e.buttons&1))return
    const dx=e.clientX-origin.x,dy=e.clientY-origin.y
    if(!drag&&Math.abs(dx)+Math.abs(dy)<6)return
    if(!drag)v.setPointerCapture(e.pointerId)
    drag=true;v.scrollLeft=origin.left-dx;v.scrollTop=origin.top-dy
  }
  v.onpointerup=v.onpointercancel=()=>origin=null
  v.addEventListener('click',e=>{if(drag){e.preventDefault();drag=false}},true)
  v.ondragstart=e=>e.preventDefault()
}
