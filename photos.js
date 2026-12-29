'use strict'
// Coordinates describe display windows on the 960px files. All image files are original Commons thumbnails.
const guidePhotos={
  ca5: {"key":"ca5","id":"CR300AF","title":"CR300AF-2034 · 大同南站","tag":"车头实拍","focus":"32% 65%","rect":[42,114,568,477],"note":"D2815 次停站，红色灯光映在浅蓝色车头上。","by":"P.Y.Rail","date":"2026.01.30","src":"https://commons.wikimedia.org/wiki/File:CR300AF-2034_at_Datongnan_Railway_Station_(Jan_2026).jpg","terms":"CC BY 4.0","license":"https://creativecommons.org/licenses/by/4.0/"},
  ca2: {"key":"ca2","id":"CR300AF","title":"CR300AF · 紫金山东站","tag":"沿线实拍","focus":"69% 54%","rect":[493,171,307,277],"note":"列车通过站台。侧面可以看到红色飘带和连排车窗。","by":"A Chinese user","date":"2022.06.07","src":"https://commons.wikimedia.org/wiki/File:CR300AF_Passing_Zijinshandong_Railway_Station,_Jun_2022.jpg","terms":"CC BY-SA 4.0","license":"https://creativecommons.org/licenses/by-sa/4.0/"},
  ca1st: {"key":"ca1st","id":"CR300AF","title":"CR300AF-2041 · 一等座","tag":"客室实拍","focus":"50% 67%","rect":[42,225,840,478],"note":"看座椅和过道的相对位置，一等座采用 2＋2 布局。","by":"Shwangtianyuan","date":"2021.05.16","src":"https://commons.wikimedia.org/wiki/File:Interior_of_First_Class_of_CR300AF-2041.jpg","terms":"CC BY-SA 4.0","license":"https://creativecommons.org/licenses/by-sa/4.0/"},
  ca2nd: {"key":"ca2nd","id":"CR300AF","title":"CR300AF-2027 · 二等座","tag":"客室实拍","focus":"50% 56%","rect":[40,195,869,505],"note":"从过道看过去，二等座每排一侧三席，另一侧两席。","by":"Junyi Lou","date":"2021.02.03","src":"https://commons.wikimedia.org/wiki/File:Interior_of_Second_Class_Seat_CR300AF-2027.jpg","terms":"CC BY-SA 4.0","license":"https://creativecommons.org/licenses/by-sa/4.0/"},
  ha3: {"key":"ha3","id":"CRH380A","title":"CRH380A-2825 · G28 次","tag":"车头实拍","focus":"78% 70%","rect":[260,168,673,515],"note":"白天从侧前方看修长的鼻尖和上扬的前窗。","by":"N509FZ","date":"2016.01.24","src":"https://commons.wikimedia.org/wiki/File:CRH380A-2825@LOH_(20160124124019).jpg","terms":"CC BY-SA 4.0","license":"https://creativecommons.org/licenses/by-sa/4.0/"},
  ha2: {"key":"ha2","id":"CRH380A","title":"CRH380A-2825 · 北京南站","tag":"车头实拍","focus":"74% 79%","rect":[336,173,620,488],"note":"同一组车抵达北京南站，站台灯光照出了车头的曲面。","by":"N509FZ","date":"2016.01.24","src":"https://commons.wikimedia.org/wiki/File:CRH380A-2825@BJN_(20160124181145).jpg","terms":"CC BY-SA 4.0","license":"https://creativecommons.org/licenses/by-sa/4.0/"},
  habiz: {"key":"habiz","id":"CRH380A","title":"CRH380A-2825 · 01 车商务座","tag":"客室实拍","focus":"50% 56%","rect":[35,141,864,516],"note":"2016 年春运首日，G28 次抵达北京南站后拍摄。01 车靠近司机室的区域布置了商务座。","by":"N509FZ","date":"2016.01.24","src":"https://commons.wikimedia.org/wiki/File:Business_class_interior_of_CRH380A-2825_(20160124181350).jpg","terms":"CC BY-SA 4.0","license":"https://creativecommons.org/licenses/by-sa/4.0/"},
  haint: {"key":"haint","id":"CRH380A","title":"CRH380A-2825 · 05 车二等座","tag":"客室实拍","focus":"50% 64%","rect":[93,130,770,543],"note":"同一列 G28 次的 05 车。这里除了二等座还设有餐吧，编组中记作 ZEC。","by":"N509FZ","date":"2016.01.24","src":"https://commons.wikimedia.org/wiki/File:Interior_of_CRH380A-2825_(20160124111539).jpg","terms":"CC BY-SA 4.0","license":"https://creativecommons.org/licenses/by-sa/4.0/"},
  af: {"key":"af","id":"CR400AF","title":"CR400AF-2033 · 柳州磨滩","tag":"沿线实拍","focus":"72% 62%","rect":[535,214,396,310],"note":"G424 次驶过弯道。与同日、同机位拍摄的 CR400BF 对比，先看红色侧带和前窗轮廓。","by":"N509FZ","date":"2019.04.21","src":"https://commons.wikimedia.org/wiki/File:CR400AF-2033_at_Motan_(20190421101411).jpg","terms":"CC BY-SA 4.0","license":"https://creativecommons.org/licenses/by-sa/4.0/"},
  af2: {"key":"af2","id":"CR400AF","title":"CR400AF-2007 · 0G66 次","tag":"车头实拍","focus":"79% 52%","rect":[418,177,520,345],"note":"侧面的红色腰线在靠近司机室处向车头收拢。","by":"N509FZ","date":"2018.11.07","src":"https://commons.wikimedia.org/wiki/File:CR400AF-2007_at_Guangnan_(20181107092901).jpg","terms":"CC BY-SA 4.0","license":"https://creativecommons.org/licenses/by-sa/4.0/"},
  affirst: {"key":"affirst","id":"CR400AF","title":"CR400AF-2237 · 01 车一等座","tag":"客室实拍","focus":"50% 54%","rect":[45,202,861,405],"note":"01 车的一等座区，每排两侧各有两个座位。","by":"N509FZ","date":"2024.06.15","src":"https://commons.wikimedia.org/wiki/File:Car_1_first_class_interior_of_CR400AF-2237_(20240615135328).jpg","terms":"CC BY-SA 4.0","license":"https://creativecommons.org/licenses/by-sa/4.0/"},
  afbiz: {"key":"afbiz","id":"CR400AF","title":"CR400AF-2012 · 商务座","tag":"客室实拍","focus":"50% 58%","rect":[89,142,786,454],"note":"宽大的座椅外壳把相邻乘客分隔开，过道两侧座位数量不同。","by":"N509FZ","date":"2018.02.23","src":"https://commons.wikimedia.org/wiki/File:Business_class_interior_of_CR400AF-2012_(20180223175124).jpg","terms":"CC BY-SA 4.0","license":"https://creativecommons.org/licenses/by-sa/4.0/"},
  afbar: {"key":"afbar","id":"CR400AF","title":"CR400AF-2006 · 餐吧","tag":"客室实拍","focus":"50% 52%","rect":[102,78,695,502],"note":"餐吧的售货窗口。CR400AF 标准型的 05 车既提供餐饮服务，也驱动车轮。","by":"N509FZ","date":"2017.12.29","src":"https://commons.wikimedia.org/wiki/File:Bar_area_of_CR400AF-2006_(20171229120327).jpg","terms":"CC BY-SA 4.0","license":"https://creativecommons.org/licenses/by-sa/4.0/"},
  bf: {"key":"bf","id":"CR400BF","title":"CR400BF-3047 · 柳州磨滩","tag":"沿线实拍","focus":"70% 59%","rect":[540,205,390,290],"note":"G1504 次通过弯道。金色线条从侧窗下方延伸到前脸，注意看深色前窗向侧面的过渡。","by":"N509FZ","date":"2019.04.21","src":"https://commons.wikimedia.org/wiki/File:CR400BF-3047_at_Motan_(20190421111635).jpg","terms":"CC BY-SA 4.0","license":"https://creativecommons.org/licenses/by-sa/4.0/"},
  bfbiz: {"key":"bfbiz","id":"CR400BF","title":"CR400BF · 商务座","tag":"客室实拍","focus":"50% 54%","rect":[98,166,747,445],"note":"商务座客室的深红色座椅，靠近端墙的一排留出了更多空间。","by":"MNXANL","date":"2017.06.27","src":"https://commons.wikimedia.org/wiki/File:201706_Business_Class_Cabin_of_CR400BF.jpg","terms":"CC BY-SA 4.0","license":"https://creativecommons.org/licenses/by-sa/4.0/"},
  bf1st: {"key":"bf1st","id":"CR400BF","title":"CR400BF · 一等座","tag":"客室实拍","focus":"50% 58%","rect":[119,153,709,438],"note":"一等座采用 2＋2 布局。留意过道两边各有几只头枕。","by":"MNXANL","date":"2017.06.27","src":"https://commons.wikimedia.org/wiki/File:201706_First_Class_Interior_of_CR400BF.jpg","terms":"CC BY-SA 4.0","license":"https://creativecommons.org/licenses/by-sa/4.0/"},
  bf2nd: {"key":"bf2nd","id":"CR400BF","title":"CR400BF · 二等座","tag":"客室实拍","focus":"50% 54%","rect":[47,135,865,443],"note":"二等座采用 3＋2 布局。过道两侧每排座位数不同。","by":"MNXANL","date":"2017.06.27","src":"https://commons.wikimedia.org/wiki/File:201706_Second_Class_Interior_of_CR400BF.jpg","terms":"CC BY-SA 4.0","license":"https://creativecommons.org/licenses/by-sa/4.0/"},
  hb: {"key":"hb","id":"CRH380B","title":"CRH380B-3632 · 北京西站","tag":"车头实拍","focus":"24% 90%","rect":[34,260,399,372],"note":"圆润的白色车头、深色椭圆前窗和蓝色腰线。","by":"N509FZ","date":"2015.01.18","src":"https://commons.wikimedia.org/wiki/File:CRH380B-3632@BJX_(20150118144654).JPG","terms":"CC BY-SA 4.0","license":"https://creativecommons.org/licenses/by-sa/4.0/"},
  hbint: {"key":"hbint","id":"CRH380B","title":"CRH380B-3591 · 二等座","tag":"客室实拍","focus":"50% 64%","rect":[46,147,845,530],"note":"二等座客室，行李架沿车窗延伸。座椅配色和椅套随批次或运营安排变化。","by":"Shwangtianyuan","date":"2020.06.07","src":"https://commons.wikimedia.org/wiki/File:Second_class_cabin_in_CRH380B-3591-20200607.jpg","terms":"CC BY-SA 4.0","license":"https://creativecommons.org/licenses/by-sa/4.0/"},
  hh: {"key":"hh","id":"CRH2A","title":"CRH2A-2377 · 柳州磨滩","tag":"沿线实拍","focus":"73% 57%","rect":[558,233,367,248],"note":"D8404 次通过磨滩。照片用来辨认外形，座席和设备按图鉴中的统型示例展示。","by":"N509FZ","date":"2019.04.20","src":"https://commons.wikimedia.org/wiki/File:CRH2A-2377_at_Motan_(20190420133135).jpg","terms":"CC BY-SA 4.0","license":"https://creativecommons.org/licenses/by-sa/4.0/"},
  hh1: {"key":"hh1","id":"CRH2A","title":"CRH2A-2454 · 01 车一等座","tag":"客室实拍","focus":"50% 65%","rect":[57,128,836,486],"note":"同一列 G3002 次的 01 车，一侧两席，过道另一侧也有两席。","by":"N509FZ","date":"2019.05.10","src":"https://commons.wikimedia.org/wiki/File:Car_1_interior_of_CRH2A-2454_(20190510185629).jpg","terms":"CC BY-SA 4.0","license":"https://creativecommons.org/licenses/by-sa/4.0/"},
  hhs: {"key":"hhs","id":"CRH2A","title":"CRH2A-2454 · 02 车二等座","tag":"客室实拍","focus":"50% 60%","rect":[67,156,813,477],"note":"从 01 车走进 02 车，座椅变成了 2＋3 排列，配色也有变化。","by":"N509FZ","date":"2019.05.10","src":"https://commons.wikimedia.org/wiki/File:Car_2_interior_of_CRH2A-2454_(20190510185407).jpg","terms":"CC BY-SA 4.0","license":"https://creativecommons.org/licenses/by-sa/4.0/"},
  hw: {"key":"hw","id":"CRH5A","title":"CRH5A-5006 · D1091 次","tag":"沿线实拍","focus":"81% 48%","rect":[552,166,389,279],"note":"冬季线路上的 CRH5A。侧窗下方的蓝色线条一直延伸到司机室附近。","by":"N509FZ","date":"2025.01.08","src":"https://commons.wikimedia.org/wiki/File:CRH5A-5006_at_Chengjiayao_(20250108110024).jpg","terms":"CC BY-SA 4.0","license":"https://creativecommons.org/licenses/by-sa/4.0/"},
  hwint: {"key":"hwint","id":"CRH5A","title":"CRH5A · 二等座","tag":"客室实拍","focus":"50% 61%","rect":[92,234,775,442],"note":"蓝色座椅的二等座车厢。照片未注明具体车组，图鉴中的 622 席为一个配置示例。","by":"Liuxingy","date":"2025.08.08","src":"https://commons.wikimedia.org/wiki/File:CRH5A%E4%B9%8B%E4%BA%8C%E7%AD%89%E5%BA%A7%E5%86%85%E9%83%A8.jpg","terms":"CC BY-SA 4.0","license":"https://creativecommons.org/licenses/by-sa/4.0/"},
  fa: {"key":"fa","id":"CR400AF-A","title":"CR400AF-A-1002 · 长编组","tag":"沿线实拍","focus":"24% 56%","rect":[47,148,474,341],"note":"16 辆固定长编组。车头与标准型相近，辨别长度要结合完整车号和编组。","by":"N509FZ","date":"2018.04.15","src":"https://commons.wikimedia.org/wiki/File:CR400AF-A-1002@BCR_(20180415163155).jpg","terms":"CC BY-SA 4.0","license":"https://creativecommons.org/licenses/by-sa/4.0/"},
  fa8: {"key":"fa8","id":"CR400AF-A","title":"CR400AF-A-2081 · 08 车","tag":"客室实拍","focus":"50% 56%","rect":[63,166,824,444],"note":"G80 次列车的第 08 车。向前走过车厢连接处，就能到达同一列车的第 09 车。","by":"N509FZ","date":"2018.12.16","src":"https://commons.wikimedia.org/wiki/File:Car_8_interior_of_CR400AF-A-2081_(20181216160649).jpg","terms":"CC BY-SA 4.0","license":"https://creativecommons.org/licenses/by-sa/4.0/"},
  fa9: {"key":"fa9","id":"CR400AF-A","title":"CR400AF-A-2081 · 09 车","tag":"客室实拍","focus":"50% 57%","rect":[70,163,818,441],"note":"同一组长编列车的第 09 车。车顶中央多了环形灯，两个车厢之间没有司机室。","by":"N509FZ","date":"2018.12.16","src":"https://commons.wikimedia.org/wiki/File:Car_9_interior_of_CR400AF-A-2081_(20181216160559).jpg","terms":"CC BY-SA 4.0","license":"https://creativecommons.org/licenses/by-sa/4.0/"},
  j36: {"key":"j36","id":"CR200J1-A","title":"CR200J-2036 · 溪口站","tag":"动力车实拍","focus":"48% 55%","rect":[253,128,408,422],"note":"C696 次进站，前端是 FXD1-J0054 动力车。","by":"Tim Wu","date":"2025.06.01","src":"https://commons.wikimedia.org/wiki/File:FXD1-J0054_entering_Xikou_Railway_Station_20250601.jpg","terms":"CC BY-SA 4.0","license":"https://creativecommons.org/licenses/by-sa/4.0/"},
  j15: {"key":"j15","id":"CR200J1-A","title":"CR200J-2015 · 太仓南站","tag":"动力车实拍","focus":"39% 57%","rect":[72,137,626,509],"note":"C462 次进站，动力车编号 FXD1-J0050。近看绿色车身和侧面的黄色闪电纹。","by":"4084470 0.smil","date":"2025.10.26","src":"https://commons.wikimedia.org/wiki/File:CR200J-2015_at_Taicangnan_Railway_Station_20251026.jpg","terms":"CC BY 4.0","license":"https://creativecommons.org/licenses/by/4.0/"},
  jfirst: {"key":"jfirst","id":"CR200J1-A","title":"CR200J 系列 · 一等座","tag":"客室实拍","focus":"50% 57%","rect":[100,428,762,534],"note":"动力集中型动车组的一等座客室。照片未注明子型，只用于辨认同系列的客室布局。","by":"Arnie97","date":"2019.02.18","src":"https://commons.wikimedia.org/wiki/File:Interiors_of_CR200J_first_class_coach_20190218.jpg","terms":"CC BY-SA 4.0","license":"https://creativecommons.org/licenses/by-sa/4.0/"},
  jint: {"key":"jint","id":"CR200J1-A","title":"CR200J 系列 · 二等座","tag":"客室实拍","focus":"50% 58%","rect":[61,197,829,481],"note":"CR200J 系列的二等座，过道两侧分别有两席和三席。原图未注明具体子型。","by":"Arnie97","date":"2019.02.18","src":"https://commons.wikimedia.org/wiki/File:Interiors_of_CR200J_second_class_coach_20190218.jpg","terms":"CC BY-SA 4.0","license":"https://creativecommons.org/licenses/by-sa/4.0/"},
  bj04: {"key":"bj04","id":"SFM05","title":"北京 4 号线 · 安河桥北站","tag":"车头实拍","focus":"75% 57%","rect":[516,164,350,369],"note":"001 号车进站。前脸两侧的青绿色饰带和方正的驾驶室轮廓都很醒目。","by":"N509FZ","date":"2021.02.18","src":"https://commons.wikimedia.org/wiki/File:001_entering_Anheqiao_North_(20210218162230).jpg","terms":"CC BY-SA 4.0","license":"https://creativecommons.org/licenses/by-sa/4.0/"},
  cd01d: {"key":"cd01d","id":"SFM06","title":"成都 1 号线 · 蓝色吊环","tag":"客室实拍","focus":"50% 43%","rect":[150,305,647,578],"note":"作者标注为成都 1 号线客室，未注明车辆批次。下方单独以 SFM06 讲解编组。","by":"来斤小仓鼠吧","date":"2019.06.14","src":"https://commons.wikimedia.org/wiki/File:Chengdu_Metro_Line_1_Train_inner_view.jpeg","terms":"CC BY-SA 4.0","license":"https://creativecommons.org/licenses/by-sa/4.0/"},
  ty01: {"key":"ty01","id":"TYM01","title":"太原 1 号线 · 贯通道","tag":"客室实拍","focus":"50% 49%","rect":[217,137,496,472],"note":"透过贯通道能看到蓝色吊环和座椅端板上的蓝色装饰。相邻两节车之间可以直接走通。","by":"Liuxingy","date":"2025.08.28","src":"https://commons.wikimedia.org/wiki/File:%E5%A4%AA%E5%8E%9F%E5%9C%B0%E9%93%81%E4%B8%80%E5%8F%B7%E7%BA%BF%E8%BD%A6%E5%8E%A2%E5%86%85.jpg","terms":"CC BY-SA 4.0","license":"https://creativecommons.org/licenses/by-sa/4.0/"},
  ty02: {"key":"ty02","id":"TYM02","title":"太原 2 号线 · 北京展车","tag":"展车实拍","focus":"87% 66%","rect":[658,185,286,326],"note":"中国国际展览中心展出的单节头车。数一数单侧五处客室门，再看红边前窗。","by":"Wei Kakurai","date":"2020.10.21","src":"https://commons.wikimedia.org/wiki/File:%E5%A4%AA%E5%8E%9F%E5%9C%B0%E9%93%812%E5%8F%B7%E7%BA%BF%E5%88%97%E8%BD%A6%E5%9C%A8%E4%B8%AD%E5%9B%BD%E5%9B%BD%E9%99%85%E5%B1%95%E8%A7%88%E4%B8%AD%E5%BF%83%E8%80%81%E9%A6%86%E5%B1%95%E5%87%BA%EF%BC%882020%E5%B9%B410%E6%9C%88%EF%BC%89.jpg","terms":"CC BY-SA 4.0","license":"https://creativecommons.org/licenses/by-sa/4.0/"},
  ty02in: {"key":"ty02in","id":"TYM02","title":"太原 2 号线 · 展车内部","tag":"客室实拍","focus":"50% 55%","rect":[126,78,629,441],"note":"展出时的车厢内部，可见红色吊环和纵向座席。","by":"Wei Kakurai","date":"2020.10.21","src":"https://commons.wikimedia.org/wiki/File:%E5%A4%AA%E5%8E%9F%E5%9C%B0%E9%93%812%E5%8F%B7%E7%BA%BF%E5%88%97%E8%BD%A6%E8%BD%A6%E5%8E%A2%E5%86%85%E9%83%A8.jpg","terms":"CC BY-SA 4.0","license":"https://creativecommons.org/licenses/by-sa/4.0/"},
  ty2front: {"key":"ty2front","id":"TYM02","title":"太原 2 号线 · 展车前窗","tag":"司机室实拍","focus":"50% 48%","rect":[183,42,687,456],"note":"从展车内向前看。中车资料称其为开放式司机室，图中可以看到前窗和覆盖的操作台区域。","by":"Wei Kakurai","date":"2020.10.21","src":"https://commons.wikimedia.org/wiki/File:%E5%A4%AA%E5%8E%9F%E5%9C%B0%E9%93%812%E5%8F%B7%E7%BA%BF%E5%88%97%E8%BD%A6%E4%B8%8D%E8%AE%BE%E6%9C%89%E9%A9%BE%E9%A9%B6%E5%AE%A4.jpg","terms":"CC BY-SA 4.0","license":"https://creativecommons.org/licenses/by-sa/4.0/"},
  bj22: {"key":"bj22","id":"ZBS01","title":"北京 22 号线 · 齐心庄站","tag":"车头实拍","focus":"28% 55%","rect":[65,119,403,415],"note":"22033 号车，白色车身配红色沿窗饰带，前窗下方能读到编号。","by":"N509FZ","date":"2026.12.26","src":"https://commons.wikimedia.org/wiki/File:22_033_entering_Qixinzhuang_(20261226130418).jpg","terms":"CC BY-SA 4.0","license":"https://creativecommons.org/licenses/by-sa/4.0/"},
  qd2: {"key":"qd2","id":"SFM43","title":"青岛 2 号线 · 苗岭路站","tag":"车头实拍","focus":"56% 51%","rect":[309,95,437,430],"note":"列车驶离站台，尾灯亮起。照片可确认线路，具体车号未注明。","by":"N509FZ","date":"2023.04.28","src":"https://commons.wikimedia.org/wiki/File:A_QDM2_train_leaving_Miaoling_Rd_(20230428162605).jpg","terms":"CC BY-SA 4.0","license":"https://creativecommons.org/licenses/by-sa/4.0/"},
  cc1: {"key":"cc1","id":"DKZ60","title":"长春 1 号线 · 红嘴子站","tag":"车头实拍","focus":"54% 52%","rect":[316,74,432,469],"note":"车尾编号 0110。照片可确认线路，未据此区分 DKZ60 与 DKZ61。","by":"N509FZ","date":"2022.08.25","src":"https://commons.wikimedia.org/wiki/File:0110_leaving_Hongzuizi_(20220825160632).jpg","terms":"CC BY-SA 4.0","license":"https://creativecommons.org/licenses/by-sa/4.0/"},
  hz19: {"key":"hz19","id":"PM179","title":"杭州 19 号线 · 御道站","tag":"车头实拍","focus":"30% 52%","rect":[141,95,429,451],"note":"190226 号车进站。前脸的深色三角形区域向下收窄，车侧有蓝色饰带。","by":"MasaneMiyaPA","date":"2022.09.22","src":"https://commons.wikimedia.org/wiki/File:2022092219%E5%8F%B7%E7%BA%BF%E5%88%97%E8%BD%A6%E8%BF%9B%E5%85%A5%E5%BE%A1%E9%81%93%E7%AB%99.jpg","terms":"CC BY-SA 4.0","license":"https://creativecommons.org/licenses/by-sa/4.0/"},
  sz14: {"key":"sz14","id":"CCD5055","title":"深圳 14 号线 · 1430 号列车","tag":"车头实拍","focus":"62% 58%","rect":[324,75,491,436],"note":"前窗下缘左侧是「14A4408长」车型标记，右侧是 14301 车辆编号。","by":"Wei Kakurai","date":"2023.04.16","src":"https://commons.wikimedia.org/wiki/File:Shenzhen_Metro_Line_14_Set_1430.jpg","terms":"CC BY-SA 4.0","license":"https://creativecommons.org/licenses/by-sa/4.0/"},
  fz6: {"key":"fz6","id":"FZ6","title":"福州 6 号线 · 营前站","tag":"车头实拍","focus":"41% 55%","rect":[192,62,414,520],"note":"列车进站，车标下方写着 0620。司机室下面的一台转向架也能出力。","by":"N509FZ","date":"2025.01.26","src":"https://commons.wikimedia.org/wiki/File:0620_entering_Yingqian_(20250126144549).jpg","terms":"CC BY-SA 4.0","license":"https://creativecommons.org/licenses/by-sa/4.0/"},
  gz18: {"key":"gz18","id":"D1","title":"广州 18 号线 · D1 客室","tag":"客室实拍","focus":"50% 53%","rect":[154,74,634,500],"note":"18x017–018 号列车的 18C018 车厢，过道两侧为横排座椅，圆环灯沿车顶排开。","by":"Tim Wu","date":"2021.09.29","src":"https://commons.wikimedia.org/wiki/File:Interior_of_D1_Train_(18C018),_Guangzhou_Metro_20210929.jpg","terms":"CC BY-SA 4.0","license":"https://creativecommons.org/licenses/by-sa/4.0/"},
  gz18b: {"key":"gz18b","id":"D1","title":"广州 18 号线 · 商务车厢","tag":"客室实拍","focus":"50% 60%","rect":[77,136,788,443],"note":"18x041–042 号列车的商务车厢。近处为红色横向座椅，远处可见车门旁的纵向座椅。","by":"Tim Wu","date":"2022.04.04","src":"https://commons.wikimedia.org/wiki/File:Business_Car_of_D1_Train_(18041),_Guangzhou_Metro_20220404.jpg","terms":"CC BY-SA 4.0","license":"https://creativecommons.org/licenses/by-sa/4.0/"},
  sjzi: {"key":"sjzi","id":"SJZ1","title":"石家庄 1 号线 · 客室","tag":"客室实拍","focus":"42% 31%","rect":[91,155,713,504],"note":"直通车厢的过道、红色吊环和纵排座椅。原图未注明具体车辆批次。","by":"我乃野云鹤","date":"2017.12.10","src":"https://commons.wikimedia.org/wiki/File:Line_1,_Shijiazhuang_Metro_inside.jpg","terms":"CC BY-SA 4.0","license":"https://creativecommons.org/licenses/by-sa/4.0/"},
  tw: {"key":"tw","id":"700T","title":"700T · TR17 · 台南站","tag":"沿线实拍","focus":"70% 75%","rect":[561,250,310,284],"note":"白色车头两侧的橙色饰带与车身腰线连成一体。","by":"Takeshi Aida","date":"2025.03.08","src":"https://commons.wikimedia.org/wiki/File:%E5%8F%B0%E7%81%A3%E9%AB%98%E9%90%B5700T_TR17,_%E5%8F%B0%E5%8D%97%E8%BB%8A%E7%AB%99_(20250308)_(54385896954).jpg","terms":"CC BY-SA 2.0","license":"https://creativecommons.org/licenses/by-sa/2.0/"},
  twn: {"key":"twn","id":"N700ST","title":"N700ST · 高雄港","tag":"运输实拍","focus":"65% 63%","rect":[393,288,460,234],"note":"新车到港时由平板车转运，照片记录的是交付运输过程。","by":"高雄市政府","date":"2026.08.15","src":"https://commons.wikimedia.org/wiki/File:%E8%87%BA%E7%81%A3%E9%AB%98%E9%90%B5N700ST%E5%9E%8B%E9%9B%BB%E8%81%AF%E8%BB%8A%E6%96%BC%E9%AB%98%E9%9B%84%E6%B8%AF_20260815.jpg","terms":"署名使用","license":"https://commons.wikimedia.org/wiki/File:%E8%87%BA%E7%81%A3%E9%AB%98%E9%90%B5N700ST%E5%9E%8B%E9%9B%BB%E8%81%AF%E8%BB%8A%E6%96%BC%E9%AB%98%E9%9B%84%E6%B8%AF_20260815.jpg#Licensing","original":"https://www.kcg.gov.tw/CityNews_Detail1.aspx?n=3A379BB94CA5F12D&ss=C6A7FC04615517C3"}
}
const photoKeys={
 "CR300AF": [
  "ca5",
  "ca2",
  "ca1st",
  "ca2nd"
 ],
 "CRH380A": [
  "ha3",
  "ha2",
  "habiz",
  "haint"
 ],
 "CR400AF": [
  "af",
  "af2",
  "affirst",
  "afbiz",
  "afbar"
 ],
 "CR400BF": [
  "bf",
  "bfbiz",
  "bf1st",
  "bf2nd"
 ],
 "CRH380B": [
  "hb",
  "hbint"
 ],
 "CRH2A": [
  "hh",
  "hh1",
  "hhs"
 ],
 "CRH5A": [
  "hw",
  "hwint"
 ],
 "CR400AF-A": [
  "fa",
  "fa8",
  "fa9"
 ],
 "CR200J1-A": [
  "j36",
  "j15",
  "jfirst",
  "jint"
 ],
 "SFM05": [
  "bj04"
 ],
 "SFM06": [
  "cd01d"
 ],
 "TYM01": [
  "ty01"
 ],
 "TYM02": [
  "ty02",
  "ty02in",
  "ty2front"
 ],
 "ZBS01": [
  "bj22"
 ],
 "SFM43": [
  "qd2"
 ],
 "DKZ60": [
  "cc1"
 ],
 "PM179": [
  "hz19"
 ],
 "CCD5055": [
  "sz14"
 ],
 "FZ6": [
  "fz6"
 ],
 "D1": [
  "gz18",
  "gz18b"
 ],
 "SJZ1": [
  "sjzi"
 ],
 "700T": [
  "tw"
 ],
 "N700ST": [
  "twn"
 ]
}

const norm=s=>String(s).normalize('NFKC').toUpperCase().replace(/[\s-]/g,'')
const livePhoto=(id,index=0)=>guidePhotos[photoKeys[id][index]]
const railFile=(p,small=false)=>'assets/'+(small?'s-':'train-')+p.key+'.jpg'
const externalLink=(url,label)=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`
function photoSearch(t){
  if(t.sh)return t.sh.plate
  return [t.other,t.city&&t.city+t.route,t.city&&t.city+'地铁'+t.route,modelTitle(t),...photoKeys[t.id].map(k=>guidePhotos[k].title+' '+guidePhotos[k].note)].filter(Boolean).join(' ')
}
function modelMatches(input){
  const q=norm(input),hit=shFind(input)
  const finds=v=>v&&norm(v).includes(q)
  const line=q?models.filter(t=>t.metro&&[t.city,t.city+t.route,t.city+'地铁',t.city+'地铁'+t.route,t.type].some(v=>norm(v)===q)):[]
  if(line.length)return line
  const exact=q?models.filter(t=>norm(t.id)===q):[]
  if(exact.length)return exact
  const byCode=q?models.filter(t=>finds(t.id)||finds(t.other)):[]
  const plates=q.length>=3?models.filter(t=>!t.sh&&finds(photoSearch(t))):[]
  if(hit||byCode.length)return [...new Set([...(hit?[fleet[hit.id]]:[]),...byCode,...plates])]
  return models.filter(t=>finds([t.id,t.type,t.sh?.nick,t.sh?.former,t.variant,t.ratio,t.speed+'km/h',t.m+'M'+(t.n-t.m)+'T',typeOfPower(t),t.intro,t.insight,photoSearch(t)].join(' ')))
}
function modelSearchLink(t,term){
  const hit=t.sh&&shFind(term)
  const q=norm(term)
  const selected=!t.sh&&q.length>=2?photoKeys[t.id].find(key=>{
    const p=guidePhotos[key]
    return norm(p.title).includes(q)||norm(p.note).includes(q)
  }):null
  const chosen=selected&&photoKeys[t.id][0]!==selected
  const href=hit?.id===t.id?shLink(term):'#train/'+t.id+(chosen?'/'+selected:'')
  return `<a href="${href}">${chosen?photoArt(guidePhotos[selected]):art(t)}${modelTitle(t)}${t.sh?' · '+t.sh.nick:''}<small>${t.type}</small></a>`
}
function photoArt(p,detail=false){
  return `<div class="art sh-art real-view" style="--focus:${p.focus}">
    <img src="${railFile(p,!detail)}" alt="${p.title}，${p.tag}" ${detail?'fetchpriority="high"':'loading="lazy"'} decoding="async">
    <span class="sh-stamp">${p.tag}</span>
  </div>`
}
function photoByline(p,extended=false){
  return `<figcaption class="sh-credit"><span>${p.title}</span>${extended?' · '+p.date:''}<br>
    ${externalLink(p.src,'© '+p.by+' ↗')} · ${externalLink(p.license,p.terms)}${p.original?' · '+externalLink(p.original,'市政府原文'):''}
    </figcaption>`
}
function photoCut(p){
  const [x,y,w,h]=p.rect
  return `<span class="sh-crop" style="aspect-ratio:${w}/${h}"><img src="${railFile(p)}" style="width:${96000/w}%;left:${-100*x/w}%;top:${-100*y/h}%" alt="${p.title} 局部"></span>`
}
const shortCaptions={
  ca1st:'一等座',ca2nd:'二等座',ha3:'站台',ha2:'到站',ty2front:'前窗',
  affirst:'一等座',afbiz:'商务座',afbar:'餐吧',bfbiz:'商务座',bf1st:'一等座',bf2nd:'二等座',
  habiz:'商务座',haint:'05 车',hbint:'二等座',hh1:'一等座',hhs:'二等座',fa8:'08 车',fa9:'09 车',
  hwint:'二等座',jfirst:'一等座',jint:'二等座',gz18b:'商务车',gz18:'普通车',j36:'溪口',j15:'太仓南'
}
const exteriorSources={
  TYM01:['非人狂想屋 · 列车外观与客室','https://www.trainnets.com/archives/79301'],
  D1:['非人狂想屋 · 外观与转向架','https://www.trainnets.com/archives/55949'],
  SJZ1:['非人狂想屋 · 列车外观','https://www.trainnets.com/archives/17983'],
  SFM06:['青岛新闻网 · 首列车组图','https://www.qingdaonews.com/content/2009-04/16/content_8031455.htm']
}
const specificCars={
  CRH380A:{0:'habiz',4:'haint'},CR400AF:{0:'affirst',4:'afbar'},
  CRH2A:{0:'hh1',1:'hhs'},'CR400AF-A':{7:'fa8',8:'fa9'}
}
const cabinExamples={
  CR300AF:{ZY:'ca1st',ZE:'ca2nd',ZEC:'ca2nd'},
  CR400AF:{ZYS:'afbiz',ZES:'afbiz'},CR400BF:{ZYS:'bf1st',ZES:'bfbiz',ZE:'bf2nd',ZEC:'bf2nd'},
  CRH380B:{ZE:'hbint',ZEC:'hbint',ZES:'hbint'},CRH5A:{ZE:'hwint',ZEC:'hwint'},
  'CR200J1-A':{ZE:'jint',ZEC:'jint',ZY:'jfirst'}
}
function carPhotograph(t,i){
  const cls=t.seats?.[i].match(/^[A-Z]+/)[0]
  const key=specificCars[t.id]?.[i]||cabinExamples[t.id]?.[cls]||
    (t.id==='TYM02'?(t.cars[i].includes('c')?'ty2front':'ty02in'):
      t.id==='TYM01'?'ty01':t.id==='SFM06'?'cd01d':t.id==='SJZ1'?'sjzi':t.id==='D1'?'gz18':'')
  if(!key)return ''
  const p=guidePhotos[key]
  return `<button class="car-photo-btn" data-zoom-photo="${key}"><img src="${railFile(p,true)}" alt="" loading="lazy"><span>${p.title}<small>${specificCars[t.id]?.[i]?'实拍对照':'客室示例 · 具体批次可能不同'}</small></span>${icon('search',17)}</button>`
}
function photoFigure(id,chosen=0){
  const outside=exteriorSources[id]
  const keys=photoKeys[id],p=livePhoto(id,chosen),more=keys.length>1
  const notice=['SFM06','SJZ1','DKZ60','SFM43'].includes(id)?'仅确认线路，未据照片判断批次。':''
  return `<figure class="train-photo" data-album="${id}">
    <button type="button" class="photo-open" data-zoom-photo="${p.key}" aria-label="放大查看${p.title}">${photoArt(p,true)}<span>${icon('search',14)} 放大</span></button>
    ${more?`<div class="photo-tabs" role="group" aria-label="切换${id}照片">${keys.map((key,i)=>`<button data-pick-photo="${i}" aria-label="查看${guidePhotos[key].title}" aria-pressed="${i===chosen}"><img src="${railFile(guidePhotos[key],true)}" alt="" style="object-position:${guidePhotos[key].focus}"><span>${shortCaptions[key]||guidePhotos[key].tag.replace('实拍','')}</span></button>`).join('')}</div>`:''}
    ${photoByline(p)}
    ${notice?`<small>${notice}</small>`:''}
    ${outside?`<small>${externalLink(outside[1],outside[0]+' ↗')}</small>`:''}
  </figure>`
}
function selectPhoto(b){
  const parent=b.closest('[data-album]'),i=Number(b.dataset.pickPhoto)
  if(!parent||b.getAttribute('aria-pressed')==='true')return
  const host=parent.parentElement
  const id=parent.dataset.album
  parent.outerHTML=photoFigure(id,i)
  host.querySelector('[data-album="'+id+'"] [data-pick-photo="'+i+'"]').focus({preventScroll:true})
}
function openRailPhoto(p){
  const keys=photoKeys[p.id]
  openModal('实车照片',`<div class="modal-top"><h2>${p.title}</h2>${closeBtn}</div>
    <div class="sh-inspect guide-viewer">
      <div class="switch" role="group" aria-label="照片视图"><button data-detail-view="0" aria-pressed="true">整张照片</button><button data-detail-view="1" aria-pressed="false">${p.tag==='客室实拍'?'客室细节':p.key==='ty2front'?'前窗细节':'车头特写'}</button></div>
      <figure class="sh-full">
        <div class="sh-zoom"></div>
        ${photoByline(p,true)}
      </figure>
      <p class="photo-annotation">${p.note}</p>
      <p class="caption">原图来自 Wikimedia Commons，按版面缩放或裁切显示。${externalLink(p.src,'查看原图与授权 ↗')}</p>
      ${keys.length>1?`<div class="viewer-photos" aria-label="这款车的其他照片">${keys.map(k=>`<button data-another-photo="${k}" aria-pressed="${k===p.key}" aria-label="查看${guidePhotos[k].title}"><img src="${railFile(guidePhotos[k],true)}" alt=""></button>`).join('')}</div>`:''}
    </div>`)
  const draw=detail=>{
    $$('.guide-viewer [data-detail-view]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.detailView)===detail))
    $('.guide-viewer .sh-zoom').innerHTML=detail?photoCut(p):`<img src="${railFile(p)}" alt="${p.title}">`
  }
  draw(0)
  $$('[data-detail-view]').forEach(b=>b.onclick=()=>draw(Number(b.dataset.detailView)))
  $$('[data-another-photo]').forEach(b=>b.onclick=()=>{
    const key=b.dataset.anotherPhoto
    if(key!==p.key){openRailPhoto(guidePhotos[key]);$('[data-another-photo="'+key+'"]').focus({preventScroll:true})}
  })
}
function creditIndex(){
  return `<details class="credit-index"><summary>其他列车照片与授权 · ${Object.keys(guidePhotos).length} 张</summary><p>来源为 Wikimedia Commons。点击作者名打开对应文件页，点击许可名查看条款。照片按版面缩放或裁切显示。</p>
    ${Object.values(guidePhotos).map(p=>`<div><b>${p.title}</b><span>${p.date} · ${externalLink(p.src,'© '+p.by)} · ${externalLink(p.license,p.terms)}</span></div>`).join('')}
  </details>`
}
function heroPhoto(t){
  const p=guidePhotos[({CR400AF:'af',CR300AF:'ca2',CRH380A:'ha3'})[t.id]]
  return `<img class="panorama hero-${p.key}" fetchpriority="high" src="${railFile(p)}" srcset="${railFile(p)} 960w, assets/wide-${p.key}.jpg 1920w" sizes="(max-width: 600px) 100vw, (max-width: 1400px) 74vw, 970px" style="--frame:${p.focus}" alt="${p.title}，${p.tag}">
     <div class="hero-source">${externalLink(p.src,'实拍 © '+p.by+' ↗')}<span> · ${externalLink(p.license,p.terms)}</span></div>`
}
function cityStart(){
  return `<div class="metro-start">
    <div>${icon('route',19)}<b>太原地铁</b></div>
    <a class="ty-blue" href="#lines/ty1"><i></i>1 号线</a>
    <a class="ty-red" href="#lines/ty2"><i></i>2 号线</a>
    <a class="ty-start" href="#lines/ty1/ride/9">${icon('route',15)}从大南门出发</a>
    <a class="ty-compare" href="#compare/TYM01,TYM02">对比列车${icon('right',15)}</a>
  </div>`
}
