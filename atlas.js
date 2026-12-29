'use strict'
// One map unit is 10^-4 of a zoom-6 Web Mercator tile.
function projectStation([lng,lat]){
  return [(lng+180)*640000/360,320000-Math.asinh(Math.tan(lat*Math.PI/180))*320000/Math.PI]
}
const geoDistance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
const mixPt=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]
// Interpolating curves pass through every stop. Limit handles beside short intervals.
function lineGeometry(l,order=l.stops.map((_,i)=>i)){
  const controls=trackVia[l.id]
  const raw=stationGeo[l.id]
  if(!controls)return routeShape(order.map(i=>projectStation(raw[i])))
  const anchors=[],marks=[]
  for(const [j,i] of order.entries()){
    if(j){
      const prev=order[j-1]
      const via=controls[Math.min(i,prev)]
      anchors.push(...(i>prev?via:[...via].reverse()).map(projectStation))
    }
    marks.push(anchors.length)
    anchors.push(projectStation(raw[i]))
  }
  return routeShape(anchors,marks)
}
function routeShape(points,stationMarks){
  const path=[points[0]],arc=[0],anchors=[0],lastAnchor=points.length-1,N=stationMarks?7:24
  const handles=points.map((p,i)=>{
    const a=points[Math.max(i-1,0)],b=points[Math.min(i+1,lastAnchor)]
    const len=(i===0||i===lastAnchor?geoDistance(a,b):Math.min(geoDistance(p,a),geoDistance(b,p)))*.31
    return [(b[0]-a[0])*len/(geoDistance(a,b)||1),(b[1]-a[1])*len/(geoDistance(a,b)||1)]
  })
  for(let i=0;i<lastAnchor;i++){
    const a=points[i],b=points[i+1],c=handles[i],d=handles[i+1]
    for(let j=1;j<=N;j++){
      const t=j/N,r=1-t
      const pt=a.map((v,k)=>v*r*r*r+3*(v+c[k])*r*r*t+3*(b[k]-d[k])*r*t*t+b[k]*t*t*t)
      arc.push(arc.at(-1)+geoDistance(path.at(-1),pt));path.push(pt)
    }
    anchors.push(arc.at(-1))
  }
  const cuts=stationMarks?stationMarks.map(i=>anchors[i]):anchors
  if(stationMarks)points=stationMarks.map(i=>points[i])
  const n=points.length-1
  function at(s){
    if(!n)return [path[0][0]+s,path[0][1]]
    let a=0,b=arc.length-1
    while(b>a+1){
      const mid=(a+b)>>1
      if(arc[mid]<s)a=mid
      else b=mid
    }
    return mixPt(path[a],path[b],(s-arc[a])/(arc[b]-arc[a]||1))
  }
  function stationAt(s){
    let i=0
    while(i<n-1&&cuts[i+1]<s)i++
    return n?i+limit((s-cuts[i])/(cuts[i+1]-cuts[i]||1),0,1):0
  }
  function distanceAt(p){
    const j=Math.floor(limit(p,0,n))
    return j===n?cuts[n]:cuts[j]+(p-j)*(cuts[j+1]-cuts[j])
  }
  function nearest([x,y],current){
    let result=0,best=Infinity
    for(let j=1;j<path.length;j++){
      const a=path[j-1],b=path[j],dx=b[0]-a[0],dy=b[1]-a[1]
      const t=limit(((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy||1),0,1)
      const s=arc[j-1]+t*(arc[j]-arc[j-1])
      const dist=geoDistance(mixPt(a,b,t),[x,y])+Math.abs(s-current)*.0001
      if(dist<best){best=dist;result=s}
    }
    return stationAt(result)
  }
  return {points,path,arc,cuts,at,distanceAt,stationAt,nearest}
}
const atlasTextures=[]
let baseVectors,geographyRequest
// Keep the multi-megabyte basemap off the gallery's critical path. A classic
// script also works when the offline zip is opened directly with file://.
function loadGeography(){
  if(typeof baseGeography!=='undefined')return Promise.resolve()
  if(!geographyRequest){
    geographyRequest=new Promise((resolve,reject)=>{
      const tag=document.createElement('script')
      tag.src='basemap.js'
      tag.async=true
      tag.onload=()=>typeof baseGeography==='undefined'?reject(new Error('Map file is incomplete')):resolve()
      tag.onerror=()=>reject(new Error('Unable to load map data'))
      document.head.appendChild(tag)
    }).catch(error=>{geographyRequest=null;throw error})
  }
  return geographyRequest
}
function prepareGeography(onload){
  if(!baseVectors){
    baseVectors={cities:baseGeography.cities}
    for(const k of ['urban','roads','rivers','lakes','provinces']){
      baseVectors[k]=baseGeography[k].map(row=>{
        let l=Infinity,r=-Infinity,t=Infinity,b=-Infinity
        for(let i=1;i<row.length;i+=2){
          const x=row[i],y=row[i+1]
          l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y)
        }
        return {l,t,r,b,row}
      })
    }
    for(const [file,left,top,w,h] of [['relief',46,20,12,11],['relief-detail',50,23.75,3.5,2.75]]){
      const image=new Image()
      image.src='assets/'+file+'.webp'
      atlasTextures.push({image,left,top,w,h})
    }
  }
  for(const {image} of atlasTextures)if(!image.complete)image.addEventListener('load',onload,{once:true})
}
function drawGeography(ctx,center,z,w,h){
  const x0=center[0]-w/2/z,y0=center[1]-h/2/z,x1=x0+w/z,y1=y0+h/z
  const X=x=>(x-x0)*z,Y=y=>(y-y0)*z
  ctx.fillStyle='#f4f6ec'
  ctx.fillRect(0,0,w,h)
  if(!baseVectors)return
  for(const {image,left,top,w:dx,h:dy} of atlasTextures){
    if(!image.naturalWidth)continue
    ctx.drawImage(image,X(left*10000),Y(top*10000),z*dx*10000,z*dy*10000)
  }
  ctx.fillStyle='rgba(255,255,255,.18)'
  ctx.fillRect(0,0,w,h)
  ctx.lineCap='round'
  ctx.lineJoin='round'
  const vectors=(key,color,weight,filter,outline=false)=>{
    ctx.beginPath()
    for(const {l,t,r,b,row} of baseVectors[key]){
      if(l>x1||t>y1||r<x0||b<y0||filter&&!filter(row[0])||(b-t+r-l)*z<1.15)continue
      ctx.moveTo(X(row[1]),Y(row[2]))
      for(let k=3;k<row.length;k+=2)ctx.lineTo(X(row[k]),Y(row[k+1]))
      if(!weight)ctx.closePath()
    }
    if(!weight){ctx.fillStyle=color;ctx.fill();return}
    if(outline){ctx.strokeStyle='#fffdf4ef';ctx.lineWidth=weight+1.8;ctx.stroke()}
    ctx.strokeStyle=color;ctx.lineWidth=weight;ctx.stroke()
  }
  vectors('urban',z>.6?'#e1e4e2d6':'#e1ddd6bc',0)
  vectors('lakes','#9bceee',0)
  vectors('rivers','#94c9eb',limit(.65+z*3,.75,2),a=>a>5)
  vectors('rivers','#78bae6',limit(1.5+z*5,1.4,4.2),a=>a<=5)
  ctx.setLineDash([6,4])
  vectors('provinces','#958da5aa',1.2)
  ctx.setLineDash([])
  if(z>.035)vectors('roads',z>.19?'#faedd0':'#ffffffb8',z>.19?1.25:.8,a=>a>5,z>.19)
  vectors('roads',z<.04?'#fffdf2cc':'#f2d499',limit(.72+z*2.5,.8,2.7),a=>a<=5,z>.04)
}
function atlasTrain(ctx,pose,s,sign,kind,k,accent){
  const col=kind==='metro'?accent:kind==='taiwan'?'#f67222':'#ed2645'
  const [x,y]=pose(s)
  ctx.save()
  ctx.beginPath();ctx.arc(x,y,16*k,0,Math.PI*2)
  ctx.fillStyle=kind==='metro'?col+'30':'#1567fc30';ctx.fill()
  ctx.lineWidth=1.6;ctx.strokeStyle=kind==='metro'?col+'61':'#1567fc61';ctx.stroke()
  for(let j=2;j>=0;j--){
    const center=s+sign*(1-j)*20*k
    const pos=pose(center),p=pose(center-sign*9*k),q=pose(center+sign*9*k)
    ctx.save()
    ctx.translate(...pos);ctx.rotate(Math.atan2(q[1]-p[1],q[0]-p[0]));ctx.scale(k,k)
    if(j===2)ctx.rotate(Math.PI)
    if(kind==='metro'){
      // Short map marker. The diagram on the model page shows the actual car count.
      const cab=j!==1
      ctx.beginPath()
      ctx.roundRect(-10,-7.5,cab?22:20,15,cab?[1,4,4,1]:1)
      ctx.shadowColor='#182e5066';ctx.shadowBlur=5;ctx.shadowOffsetY=2
      ctx.fillStyle='#f3f7fb';ctx.fill();ctx.shadowColor='transparent'
      ctx.lineWidth=1.15;ctx.strokeStyle='#102749';ctx.stroke()
      for(const side of [-1,1]){
        ctx.fillStyle=col
        ctx.fillRect(-9,side*5.5-1,cab?18:18.2,2)
        ctx.fillStyle='#203954'
        for(let n=0;n<5;n++)ctx.fillRect(-8.4+n*(cab?2.8:3.55),side*3.5-.8,1.8,1.6)
      }
      ctx.fillStyle='#afc0cf';ctx.fillRect(-7,-1.6,10,3.2)
      if(cab){
        ctx.beginPath();ctx.roundRect(6,-4.8,4.5,9.6,1.8)
        ctx.fillStyle='#122a49';ctx.fill()
        ctx.fillStyle=j===2?'#e71738':'#ffdb76'
        ctx.fillRect(9.4,-5.3,2,2.2);ctx.fillRect(9.4,3.1,2,2.2)
      }
      ctx.restore()
      continue
    }
    ctx.beginPath()
    ctx.moveTo(-10,-7.5);ctx.lineTo(2,-7.5)
    if(j===1){ctx.lineTo(10,-7.5);ctx.lineTo(10,7.5)}
    else{ctx.bezierCurveTo(10,-7.5,17,-3.9,17,0);ctx.bezierCurveTo(17,3.9,10,7.5,2,7.5)}
    ctx.lineTo(-10,7.5);ctx.closePath()
    ctx.shadowColor='#17285266';ctx.shadowBlur=5;ctx.shadowOffsetY=2
    ctx.fillStyle='#fff';ctx.fill()
    ctx.shadowColor='transparent'
    ctx.lineWidth=1.3;ctx.strokeStyle='#172c52';ctx.stroke()
    ctx.fillStyle=col
    for(const a of [-6.7,4.6])ctx.fillRect(-9.4,a,j===1?18.8:14,2.1)
    ctx.fillStyle='#213856'
    for(const a of [-4.5,2.5])for(let n=0;n<(j===1?4:2);n++)ctx.fillRect(-8.5+n*4.5,a,3.2,2)
    ctx.fillStyle='#c2d2e1';ctx.fillRect(-6.5,-1.5,8,3)
    if(j!==1){
      ctx.beginPath();ctx.moveTo(2,-4.9);ctx.bezierCurveTo(10,-5.5,12,-1,12,0)
      ctx.bezierCurveTo(12,1,10,5.5,2,4.9);ctx.quadraticCurveTo(4,0,2,-4.9)
      ctx.fillStyle='#0c3259';ctx.fill()
      ctx.fillStyle=j===2?col:'#fcb64f';ctx.fillRect(12,-1.2,2.8,2.4)
    }
    ctx.restore()
  }
  ctx.restore()
}
function mapSources(){
  const records=[
    ['Natural Earth · 城市、道路、水系、城市范围和省级分界示意','https://www.naturalearthdata.com/'],
    ['AWS 开放数据 · Mapzen Terrain Tiles 高程（2026-12-27 访问）','https://registry.opendata.aws/terrain-tiles/'],
    ['Tilezen · 高程来源与署名','https://github.com/tilezen/joerd/blob/master/docs/attribution.md'],
    ['© OpenStreetMap 贡献者 · ODbL','https://www.openstreetmap.org/copyright'],
    ['大许南站 · OpenStreetMap / Mapcarta','https://mapcarta.com/N8402779618'],
    ['广西日报 · 峦城站位置参考','https://finance.sina.com.cn/jjxw/2024-07-06/doc-inccfahz6214865.shtml'],
    ...['碧江','肥东','东韩家','永安镇','黄梅南'].map(n=>[n+'站 · 维基百科','https://zh.wikipedia.org/wiki/'+n+'站']),
    ...coordRefs
  ]
  openModal('地图资料',`<div class="modal-top"><h2>地图资料</h2>${closeBtn}</div><div class="about">
  <p>太原地铁采用 OpenStreetMap 轨道走向和停站位置，大南门以两线交汇处为共同标记。其他线路根据站点经纬度插值绘制，地形由公开高程数据渲染。部分车站位置按周边地标估算，尤其是新线、地铁延伸段及预留站。站间曲线、速度和停站时间仅供演示。地图仅供学习，不作导航。</p>
  <p>站点位置摘自 wensimehrp 的中国铁路 GTFS（CC BY 4.0）等开放资料，按图鉴站序整理、补充和取整。© OpenStreetMap 贡献者。地名与地理要素来自 Natural Earth。</p>
  <p>太原的道路、河流、公园和站间折点由 © OpenStreetMap 贡献者提供，2026 年 12 月 29 日提取、简化，按 <a href="https://opendatacommons.org/licenses/odbl/1-0/" target="_blank" rel="noopener noreferrer">ODbL 1.0</a> 提供。<a href="taiyuan-data.js" download>下载地理要素</a> · <a href="waypoints.js" download>下载线路坐标</a></p>
  <p>Mapzen Terrain Tiles · SRTM and GMTED2010 data courtesy of the U.S. Geological Survey. Global ETOPO1 terrain data from NOAA.</p>
  ${sources(records)}</div>`)
}

// Optional city overlay. The track map, names and playback work independently if this layer is unavailable.
let tyLayers,tyRequest
function prepareCityBase(src){
  const unpack=([x,y,...coords])=>{
    const points=[[520000+x/100,247000+y/100]]
    for(let i=0;i<coords.length;i+=2){
      x+=coords[i];y+=coords[i+1]
      points.push([520000+x/100,247000+y/100])
    }
    const xs=points.map(p=>p[0]),ys=points.map(p=>p[1])
    return {points,l:Math.min(...xs),r:Math.max(...xs),t:Math.min(...ys),b:Math.max(...ys)}
  }
  return Object.fromEntries(Object.entries(src).map(([k,v])=>[k,k==='labels'?
    v.map(([name,x,y,kind])=>[name,520000+x/100,247000+y/100,kind]):v.map(unpack)]))
}
function loadCityBase(){
  if(tyLayers)return Promise.resolve()
  if(!tyRequest){
    tyRequest=new Promise((resolve,reject)=>{
      const tag=document.createElement('script')
      tag.src='taiyuan-data.js';tag.async=true
      tag.onload=()=>{
        try{tyLayers=prepareCityBase(tyBaseData);resolve()}catch(e){reject(e)}
      }
      tag.onerror=()=>reject(new Error('Taiyuan map unavailable'))
      document.head.appendChild(tag)
    }).catch(e=>{tyRequest=null;throw e})
  }
  return tyRequest
}
function drawCityBase(ctx,v,w,h){
  if(!tyLayers||v.z<.33)return
  const z=v.z,left=v.x-w/(2*z),right=v.x+w/(2*z),top=v.y-h/(2*z),bottom=v.y+h/(2*z)
  ctx.save()
  ctx.lineCap='round';ctx.lineJoin='round'
  const stroke=(layer,col,width=0,outline=false)=>{
    ctx.beginPath()
    for(const {l,r,t,b,points} of tyLayers[layer]){
      if(l>right||t>bottom||b<top||r<left)continue
      ctx.moveTo((points[0][0]-left)*z,(points[0][1]-top)*z)
      for(let i=1;i<points.length;i++)ctx.lineTo((points[i][0]-left)*z,(points[i][1]-top)*z)
      if(!width)ctx.closePath()
    }
    if(!width){ctx.fillStyle=col;ctx.fill();return}
    if(outline){ctx.strokeStyle='#d0d4d2';ctx.lineWidth=width+1.2;ctx.stroke()}
    ctx.strokeStyle=col;ctx.lineWidth=width;ctx.stroke()
  }
  stroke('park','#c5e4c2')
  stroke('water','#a5d8f5')
  if(z>1)stroke('stream','#abd7ef',limit(z*.45,.8,3))
  stroke('fen','#96cdec',limit(z*5,3,60))
  stroke('air','#b8c3cc',limit(z*1.5,2.6,8))
  if(z>.95)stroke('secondary','#ffffffde',limit(z*.8,1,5))
  stroke('primary','#fffefa',limit(z*1.35,1.2,8),z>1.65)
  stroke('trunk','#fbf1ce',limit(z*1.55,1.6,8),z>1.25)
  stroke('motorway','#f7db9e',limit(z*1.55,1.8,9),true)
  ctx.restore()
}
