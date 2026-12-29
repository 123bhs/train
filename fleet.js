'use strict';
// One representative configuration per type. Keep the passenger layout separate from the drive layout.
const standard = 'Tc M Tp M M Tp M Tc'
const cr250 = 'ZY48 ZE90 ZE90 ZE77 ZEC63 ZE90 ZE90 ZE65'
const cr350 = 'ZYS28+5 ZE90 ZE90 ZE75 ZEC63 ZE90 ZE90 ZES40+5'
const crh350 = 'ZYS28+5 ZE85 ZE85 ZE75 ZEC63 ZE85 ZE85 ZES40+5'
const models = [
  {
    id:'CR300AF', art:'a0', family:'复兴号', color:'#d82643', variant:'量产型', speed:250, length:208.95,
    cars:standard, seats:cr250, transformers:[3,6], max:5600, file:'CR300AF-1', pair:'CRH2A',
    intro:'浅蓝车身配红色飘带，车迷也叫它“蓝神龙”。选中 03 车，就能看到一节不驱动车轮、却负责取电和降压的拖车。',
    insight:'两端的司机室都在拖车上，02、04、05 和 07 车一起出力。中间的 05 车还有餐吧，卖餐食和驱动车轮可以发生在同一节车上。',
    extra:[['中国中车 · 贵南高铁上的蓝神龙','https://www.crrcgc.cc/crrcgc/2023-08/15/article_EC1BC3E332FA454A9E51B6029CCACD7B.html'],['中车浦镇 · CR300AF 技术参数','https://www.crrcgc.cc/pz/2021-09/01/article_C31B0F5F33FA44ED87F2CF36D7EE9F83.html']]
  },
  {
    id:'CRH380A', art:'a1', family:'和谐号', color:'#2859ac', variant:'统型', speed:350, length:203,
    cars:'Tc M M Mp M Mp M Tc', seats:crh350, transformers:[2,4,6], max:9600, file:'CRH380A-T', pair:'CRH380B',
    intro:'两端是带司机室的拖车，中间连续六节都是动车。把它和 CRH380B 并排看，同为 8 辆、556 席，动力却分布在不同的位置。',
    insight:'04、06 车既能受电，也有牵引电机。02 车有牵引变压器却没有受电弓，高压电可以通过车间电缆传送。',
    extra:[['中车四方 · CRH380A 的速度与编组','https://www.crrcgc.cc/sfgf/2013-12/05/article_6DE3945F7E2B4887A2D46B0618286261.html']]
  },
  {
    id:'CR400BF', art:'a2', family:'复兴号', color:'#c48a21', variant:'标准型', speed:350, length:209.06,
    cars:standard, seats:cr350, transformers:[3,6], max:10400, file:'CR400BF-1', pair:'CR400AF',
    intro:'金色腰线是识别这款“金凤凰”的线索。和同为 350 公里级的 CR400AF 相比，两列车的典型动拖顺序与席位布局相同。',
    insight:'按前后各四节划分，每个单元有两动两拖。两端都能操纵整列车，换向时可从另一端的司机室驾驶。',
    extra:[['中国中车 · 时速 350 公里复兴号','https://www.crrcgc.cc/crrcgc/2026-05/09/article_2026050916470529267.html']]
  },
  {
    id:'CR400AF', art:'a3', family:'复兴号', color:'#da2539', variant:'标准型', speed:350, length:208.95,
    cars:standard, seats:cr350, transformers:[3,6], max:10000, file:'CR400AF-1', pair:'CR400AF-A',
    intro:'银白车身配红色飘带。司机在两端的头车里操纵，真正驱动车轮的是 02、04、05 和 07 车上的牵引电机。',
    insight:'03 和 06 车的受电弓负责从接触网取电，牵引变压器为电能降压。相邻动车的变流器调节电流，再由电机带动车轮。成渝高铁提速时就开行过这款车。',
    extra:[['中车四方 · CR400AF 技术参数','https://www.crrcgc.cc/sfgf/2015-11/04/article_E7691BD1DADD4C799E29B682C86DADD3.html'],['中国新闻网 · 成渝高铁复兴号首发','https://www.chinanews.com.cn/cj/2020/12-24/9370158.shtml']]
  },
  {
    id:'CRH380B', art:'b0', family:'和谐号', color:'#2450a7', variant:'标准型', speed:350, length:202.95,
    cars:'Mc Tp M T T M Tp Mc', seats:crh350, transformers:[2,7], max:9376, file:'CRH380B', pair:'CRH380A',
    intro:'两端圆润的车头里既有司机室，也有旅客座席。头车下方还装有牵引电机，所以它们在编组图里写作 Mc。',
    insight:'02、07 车装有受电弓，两端 01、08 车和内侧 03、06 车提供牵引力。中间的 04、05 车则连在一起，都是拖车。'
  },
  {
    id:'CRH2A', art:'b1', family:'和谐号', color:'#12438e', variant:'统型', speed:250, length:201.4,
    cars:'Tc M M Tp T Mp M Tc', seats:cr250, transformers:[2,6], max:4800, file:'CRH2A-T', pair:'CR300AF',
    intro:'同样是 4 动 4 拖，这列车把动车两两排在一起。最适合拿来学习看弓识车的例子，就在 04 车和 06 车。',
    insight:'04 车与 06 车都装了受电弓，却分别是拖车和动车。要判断车轮有没有动力，要看车上是否装有牵引电机。',
    extra:[['中车四方 · CRH2A 型动车组','https://www.crrcgc.cc/sfgf/2013-12/05/article_3E46FD90D9594E7EB7DE5155C75C6126.html']]
  },
  {
    id:'CRH5A', art:'b2', family:'和谐号', color:'#243d80', variant:'622 席版', speed:250, length:211.5,
    cars:'Mc M Tp M T Tp M Mc', seats:'ZE74 ZE93 ZE93 ZE93 ZE93 ZEC42 ZE74 ZY60', transformers:[3,6], max:5680, file:'CRH5A', pair:'CRH2A',
    intro:'从 01 到 08 数过去，前半列有三节动车，后半列有两节。5 动 3 拖的组合打破了左右对称。',
    insight:'这款车每节动车有两根动力轴。统计有电机的车厢能得到 5 动 3 拖，统计有电机驱动的车轴却要另算。比较加速能力还得看功率和整车质量。'
  },
  {
    id:'CR200J1-A', art:'b3', family:'复兴号', color:'#eebd32', variant:'短编组', speed:160, length:234.5,
    cars:'Mpc T T T T T T T Tc', seats:'FXD0 ZE98 ZE98 ZE98 ZEC76 ZE98 ZE98 ZE98 ZY56', transformers:[1], file:'CR200J1-A', pair:'CR400AF', centralized:true,
    intro:'这列绿色复兴号采用动力集中方式。一端是专门的动力车，另一端的 08 车是可以载客、也可以驾驶的控制车。',
    insight:'动力车在前时牵引整列，在后时从尾部推送。司机可以在控制车里发出指令，另一端的动力车负责出力。客车编号从 01 开始，另计一节动力车。'
  },
  {
    id:'SFM06', art:'c1', family:'地铁', city:'成都', route:'1号线', color:'#1760b6', variant:'6 辆 B 型车', speed:80,
    cars:'Tc Mp M M Mp Tc', doors:4, supply:'直流 1,500 V', file:'540', pair:'SFM05',
    intro:'成都地铁 1 号线的 B 型车。中间四节都能驱动车轮，靠近两端的 02、05 车还负责从车顶接触网取电。',
    insight:'从任一端数三节，都是一拖两动。站间距离短、频繁起停的地铁，需要在短时间内加速和制动。与北京 4 号线相比，这两列六辆车的取电方式也不同。'
  },
  {
    id:'01A05', art:'c0', family:'地铁', city:'上海', route:'1号线', color:'#c52439', variant:'8 辆 A 型车', speed:80, length:188.42,
    cars:'Tc Mp M Mp M M Mp Tc', doors:5, supply:'直流 1,500 V', file:'206', pair:'SFM06',
    intro:'上海地铁 1 号线的 A 型车，每节车单侧有 5 对客室车门。观察一节车的车门数，可以初步体会大客流下的上下车设计。',
    insight:'八节车中有六节动车，和 CRH380A 的动拖比例相同。地铁还要留出更多的站立和上下车空间，设计目标与跨城高铁大不相同。'
  },
  {
    id:'SFM05', art:'c2', family:'地铁', city:'北京', route:'4号线', color:'#048f99', variant:'6 辆 B 型车', speed:80, length:117.88,
    cars:'Tc M M T M Tc', doors:4, supply:'直流 750 V', third:true, file:'145', pair:'SFM06',
    intro:'这款北京地铁 4 号线列车采用第三轨供电，受流器在车身下部。车顶没有受电弓，列车仍然可以用电力驱动。',
    insight:'本例的 02、03 和 05 车有动力。带司机室的两端以及中间的 04 车都是拖车。把图倒过来看，动车数相同，排列方向会变。',
    extra:[['北京交通运输职业学院 · 北京地铁 4 号线','https://www.bjjt.edu.cn/info/2005/20302.htm']]
  },
  {
    id:'CR400AF-A', art:'c3', family:'复兴号', color:'#dc3546', variant:'长编组', speed:350, length:414.15,
    cars:'Tc M Tp M M Tp M T T M Tp M M Tp M Tc', seats:'SW17 ZY60 ZE90 ZE90 ZE90 ZE90 ZE90 ZE75 ZEC48 ZE90 ZE90 ZE90 ZE90 ZE90 ZY60 ZYS28+5', transformers:[3,6,11,14], max:20000, file:'CR400AF-A', pair:'CR400AF',
    intro:'一整列固定的 16 辆长编组。08 车和 09 车之间可以步行通过，旅客能从车内走到另一半列车。',
    insight:'把两列 8 辆 CR400AF 重联，同样能凑成 16 辆，但两组相接处有两个车头，旅客不能直接穿行。比较时可以先找中间两节有没有司机室。'
  }
]
const fleet = Object.fromEntries(models.map(t=>{
  t.metro = !!t.city
  t.cars = t.cars.split(' ')
  t.seats = t.seats?.split(' ')
  t.n = t.cars.length
  t.m = t.cars.filter(c=>c.startsWith('M')).length
  t.ratio = t.m+'动'+(t.n-t.m)+'拖'
  t.type = t.metro ? t.city+'地铁'+t.route : t.family
  t.supply ||= '交流 25 kV'
  t.capacity = t.seats?.reduce((n,s)=>n+s.match(/\d+/g).reduce((v,k)=>v+Number(k),0),0)
  const src = t.metro ? 'www.china-emu.cn/Trains/UrbanRails/Model/M-'+t.file+'-T.html' :
     (t.id==='CRH380A'?'':'www.')+'china-emu.cn/Trains/Model/'+t.file+'/'
  t.sources = [...(t.extra||[]),['中国动车组 · '+t.id+' 车辆与编组资料','https://'+src]]
  return [t.id,t]
}))
const seatClasses = {ZY:'一等座',ZE:'二等座',ZEC:'二等座／餐吧',ZYS:'一等座／商务座',ZES:'二等座／商务座',SW:'商务座',FXD:'动力车'}
