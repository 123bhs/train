'use strict'
function tripHTML(){
 return `<canvas class="geo-view" role="img" aria-label="按站序行驶的列车地图"></canvas>
  <div class="geo-tools">
    <button data-geo="expand" title="展开地图" aria-label="展开地图"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6"/></svg></button>
    <div><button data-geo="plus" aria-label="放大地图">+</button><button data-geo="minus" aria-label="缩小地图">−</button></div>
  </div>
  <div class="geo-nav">
    <button data-geo="follow" aria-pressed="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2" fill="currentColor"/><path d="M12 1v4m0 14v4M1 12h4m14 0h4"/></svg>跟随</button>
    <button data-geo="all" aria-pressed="false">全线</button>
  </div>
  <button class="geo-credit" data-geo="credit" aria-label="地图资料">© OSM · Natural Earth ${icon('info',13)}</button>`
}
function tripMap(root,model,callbacks,listen){
  const get=q=>root.querySelector(q),screen=get('.ride-screen')
  const canvas=get('.geo-view'),ctx=canvas.getContext('2d')
  const cached=document.createElement('canvas'),bg=cached.getContext('2d')
  const follow=get('[data-geo=follow]'),all=get('[data-geo=all]'),expand=get('[data-geo=expand]')
  const l=model.l,geo=stationGeo[l.id].map(projectStation)
  const partner=tyPartner(l),branch=partner&&lineGeometry(partner)
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
  let W,H,D,cache=null,shape=null,order=null,mode='follow',view,focus=-1
  let hits=[],train=[],gesture,animation=0,zoomFactor=1,dragTrain=false
  const pointers=new Map()
  const px=([x,y])=>[W/2+(x-view.x)*view.z,H/2+(y-view.y)*view.z]
  const world=([x,y])=>[view.x+(x-W/2)/view.z,view.y+(y-H/2)/view.z]
  const maxZoom=l.metro?17:2.9
  function resize(){
    const w=screen.clientWidth,h=screen.clientHeight,d=Math.min(devicePixelRatio,2)
    if(w===W&&h===H&&d===D)return
    W=w;H=h;D=d
    canvas.width=Math.round(W*D);canvas.height=Math.round(H*D)
    ctx.setTransform(D,0,0,D,0,0)
    cache=null;focus=-1
    cancelAnimationFrame(animation)
  }
  function overview(){
    const xs=shape.points.map(p=>p[0]),ys=shape.points.map(p=>p[1])
    const a=Math.min(...xs),b=Math.max(...xs),c=Math.min(...ys),d=Math.max(...ys)
    const z=Math.min(maxZoom,(W-130)/Math.max(1,b-a),(H-155)/Math.max(1,d-c))
    return {x:(a+b)/2+10/z,y:(c+d)/2-3/z,z}
  }
  function near(i){
    const m=model.max,here=shape.points[i],there=shape.points[Math.min(i+1,m)]
    const ds=shape.cuts.slice(1).map((s,i)=>s-shape.cuts[i]).sort((a,b)=>a-b)
    const median=ds[ds.length>>1]||100
    const mid=mixPt(here,there,.54)
    const zoom=Math.min((W-144)/(Math.abs(there[0]-here[0])||1),(H-164)/(Math.abs(there[1]-here[1])||1),limit(W*.24,87,155)/median)
    const z=limit(zoom*zoomFactor,.008,maxZoom)
    return {x:mid[0]+12/z,y:mid[1]-3/z,z}
  }
  function setMode(which){
    mode=which
    follow.setAttribute('aria-pressed',mode==='follow')
    all.setAttribute('aria-pressed',mode==='all')
  }
  function reposition(v,smooth){
    cancelAnimationFrame(animation)
    if(!smooth||!view||reduced){view=v;return}
    const from=view,start=performance.now()
    const move=now=>{
      const t=limit((now-start)/Math.max(140,470/model.rate),0,1)
      const f=t*t*(3-2*t)
      view={x:from.x+(v.x-from.x)*f,y:from.y+(v.y-from.y)*f,z:from.z+(v.z-from.z)*f}
      render()
      if(t<1)animation=requestAnimationFrame(move)
    }
    animation=requestAnimationFrame(move)
  }
  function paint(){
    resize()
    if(order!==model.order){
      order=model.order
      shape=lineGeometry(l,order)
      focus=-1
      if(mode==='manual')setMode('follow')
    }
    const j=model.leg?Math.min(Math.floor(model.leg.from),model.leg.to):Math.floor(model.pos)
    if(!view||focus<0){
      if(mode!=='manual')reposition(mode==='all'?overview():near(j),false)
      focus=j
    }else if(mode==='follow'&&!dragTrain&&focus!==j){
      const smooth=Math.abs(j-focus)===1&&model.max>1
      focus=j
      if(j<model.max||!smooth)reposition(near(j),smooth)
    }
    render()
  }
  function drawBase(){
    const v=view
    if(!cache||cache.z!==v.z||Math.abs(cache.x-v.x)*v.z>W*.22||Math.abs(cache.y-v.y)*v.z>H*.22){
      const cw=Math.ceil(W*1.52),ch=Math.ceil(H*1.52)
      if(cached.width!==Math.round(cw*D)||cached.height!==Math.round(ch*D)){
        cached.width=Math.round(cw*D);cached.height=Math.round(ch*D)
      }
      bg.setTransform(D,0,0,D,0,0)
      drawGeography(bg,[v.x,v.y],v.z,cw,ch)
      if(partner)drawCityBase(bg,v,cw,ch)
      cache={...v,cw,ch}
    }
    const [x,y]=px([cache.x,cache.y])
    ctx.drawImage(cached,x-cache.cw/2,y-cache.ch/2,cache.cw,cache.ch)
  }
  function render(){
    if(!W||!H||!view||!shape||!canvas.isConnected)return
    drawBase()
    const p=model.pos,m=model.max,points=shape.points.map(px)
    const small=W<485,zoom=view.z
    const d=shape.distanceAt(p),at=s=>px(shape.at(s/zoom)),s=d*zoom
    const backwards=model.leg&&model.leg.from>model.leg.to,sign=backwards?-1:1
    const color=l.metro?metroColor(l):'#1563ea'
    if(branch){
      const alt=metroColor(partner)
      ctx.save();ctx.beginPath()
      for(const [i,point] of branch.path.entries()){
        const [x,y]=px(point)
        if(i===0)ctx.moveTo(x,y)
        else ctx.lineTo(x,y)
      }
      ctx.lineWidth=6;ctx.strokeStyle='#ffffffd9';ctx.stroke()
      ctx.lineWidth=3;ctx.strokeStyle=alt+'a6';ctx.stroke()
      for(const point of branch.points){
        const [x,y]=px(point)
        if(x<0||x>W||y<0||y>H)continue
        ctx.beginPath();ctx.arc(x,y,3,0,Math.PI*2);ctx.fillStyle='white';ctx.fill()
        ctx.lineWidth=1.5;ctx.stroke()
      }
      ctx.restore()
    }
    const trace=(width,col,partial=false)=>{
      ctx.beginPath()
      ctx.moveTo(...points[0])
      for(let i=1;i<shape.path.length;i++){
        if(partial&&shape.arc[i]>d){ctx.lineTo(...at(s));break}
        ctx.lineTo(...px(shape.path[i]))
      }
      ctx.lineWidth=width;ctx.strokeStyle=col;ctx.stroke()
    }
    ctx.lineJoin=ctx.lineCap='round'
    trace(10,'#38578427');trace(8,'#ffffff');trace(4.6,color);trace(4.6,'#02a889',true)
    const drawn=[]
    for(const [j,[x,y]] of points.entries()){
      if(x<0||x>W||y<0||y>H)continue
      if(j!==m&&drawn.some(t=>geoDistance(t,[x,y])<9))continue
      drawn.push([x,y])
      const hub=partner&&model.name(j)==='大南门'
      if(hub){
        ctx.beginPath();ctx.arc(x,y,9,0,Math.PI*2)
        ctx.fillStyle=metroColor(partner);ctx.fill()
      }
      const r=hub?5.5:j===0||j===m?6:4.5
      ctx.beginPath();ctx.arc(x,y,r+1.5,0,Math.PI*2)
      ctx.fillStyle='#fff';ctx.fill()
      ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2)
      ctx.lineWidth=2.5;ctx.strokeStyle=j<p?'#078673':color;ctx.stroke()
    }
    const trainSize=(small ? .83 : 1)*(mode==='all' ? .73 : 1)
    train=[-20,0,20].map(t=>at(s-sign*t*trainSize))
    const rects=[[W-53,51,W,H-46],[0,0,W,small?48:55],[0,H-51,139,H],[W-146,H-28,W,H]]
    const avoid=(x,y,w,h)=>rects.push([x-w/2,y-h/2,x+w/2,y+h/2])
    const free=(x,y,w,h)=>x-w/2>3&&x+w/2<W-3&&y-h/2>1&&y+h/2<H-1&&!rects.some(([a,b,c,d])=>x+w/2>a&&x-w/2<c&&y+h/2>b&&y-h/2<d)
    for(const [x,y] of train)avoid(x,y,24,24)
    for(const [x,y] of drawn)avoid(x,y,13,13)
    ctx.textAlign='center';ctx.textBaseline='middle'
    hits=[]
    const current=backwards?Math.ceil(p):Math.floor(p)
    const priority=[current,limit(current+sign,0,m),0,m,...(partner?[order.indexOf(l.stops.indexOf('大南门'))]:[]),...points.map((_,i)=>i).sort((a,b)=>Math.abs(a-p)-Math.abs(b-p))]
    const face='"Microsoft YaHei","PingFang SC",sans-serif'
    for(const j of new Set(priority)){
      const [x,y]=points[j]
      if(x<3||x>W-3||y<3||y>H-3)continue
      const active=current===j,adj=j===current+sign
      const name=model.name(j),font=(small?12:13)+(active?2:adj?1:0)
      ctx.font='bold '+font+'px '+face
      const w=Math.ceil(ctx.measureText(name).width)+(active?18:10),h=active?27:22
      const a=points[Math.max(0,j-1)],b=points[Math.min(m,j+1)]
      const vertical=Math.abs(a[1]-b[1])>Math.abs(a[0]-b[0])
      const offsets=vertical?[[1,0],[-1,0],[0,1],[0,-1]]:[[0,-1],[0,1],[1,0],[-1,0]]
      const opts=[...offsets,[1,-1],[-1,-1],[1,1],[-1,1]]
      hits.push([x,y,23,23,j])
      for(const [dx,dy] of opts){
        const cx=x+dx*(w/2+(active?19:9)),cy=y+dy*(h/2+(active?15:7))
        if(!free(cx,cy,w+3,h))continue
        avoid(cx,cy,w+5,h+4)
        if(active){
          ctx.beginPath();ctx.roundRect(cx-w/2,cy-h/2,w,h,7);ctx.fillStyle=l.metro?color:'#104fc5';ctx.fill()
          ctx.lineWidth=1.6;ctx.strokeStyle='white';ctx.stroke()
          ctx.fillStyle='white'
        }else{
          ctx.strokeStyle='#ffffff';ctx.lineWidth=4;ctx.strokeText(name,cx,cy+1)
          ctx.fillStyle=adj?'#064cb8':'#153253'
        }
        ctx.fillText(name,cx,cy+1)
        hits.push([cx,cy,w,h,j])
        break
      }
    }
    if(partner&&tyLayers){
      const shown=new Set(),limitLabels=small?6:11
      for(const [name,X,Y,kind] of tyLayers.labels){
        if(shown.size>=limitLabels)break
        if(shown.has(name)||l.stops.includes(name)||kind===2&&view.z<2.5||kind===1&&view.z<1.7)continue
        const [x,y]=px([X,Y]),f=kind===0?13:11
        ctx.font='600 '+f+'px '+face
        const w=ctx.measureText(name).width+6
        if(!free(x,y,w+12,22))continue
        avoid(x,y,w+12,26)
        ctx.strokeStyle='#fffffff0';ctx.lineWidth=3;ctx.strokeText(name,x,y+1)
        ctx.fillStyle=['#1573a4','#468357','#73746a','#4f6487'][kind]
        ctx.fillText(name,x,y+1)
        shown.add(name)
      }
    }
    for(const [name,X,Y,pop] of baseVectors?.cities||[]){
      const [x,y]=px([X,Y])
      if(x<0||x>W||y<0||y>H||zoom<.04&&pop<1200000)continue
      if(l.stops.some((n,j)=>n.startsWith(name)&&Math.hypot(pointsIndex(j)[0]-x,pointsIndex(j)[1]-y)<50))continue
      const f=pop>2000000?14:12
      ctx.font=(pop>2000000?'600 ':'500 ')+f+'px '+face
      const w=ctx.measureText(name).width+13
      if(!free(x+w/2,y,w+11,26))continue
      avoid(x+w/2,y,w+12,29)
      ctx.beginPath();ctx.arc(x,y,2.8,0,Math.PI*2);ctx.fillStyle='#87929c';ctx.fill()
      ctx.strokeStyle='#ffffffdc';ctx.lineWidth=3;ctx.stroke()
      ctx.strokeText(name,x+w/2+2,y+1);ctx.fillStyle='#5d6f78';ctx.fillText(name,x+w/2+2,y+1)
    }
    function pointsIndex(j){return px(geo[j])}
    atlasTrain(ctx,at,s,sign,l.metro?'metro':l.id==='taiwan'?'taiwan':'rail',trainSize,color)
  }
  function zoomBy(factor,at=[W/2,H/2]){
    const [x,y]=world(at)
    cancelAnimationFrame(animation)
    view.z=limit(view.z*factor,Math.max(.004,overview().z*.62),maxZoom)
    view.x=x-(at[0]-W/2)/view.z
    view.y=y-(at[1]-H/2)/view.z
    setMode('manual')
    render()
  }
  function expandView(open){
    root.classList.toggle('geo-expanded',open)
    document.body.classList.toggle('geo-locked',open)
    expand.title=open?'退出大图':'展开地图'
    expand.setAttribute('aria-label',expand.title)
    if(!open&&route()[2]==='ride')history.replaceState(null,'','#lines/'+l.id)
    expand.focus({preventScroll:true})
    paint()
  }
  listen(screen,'click',e=>{
    const a=e.target.closest('[data-geo]')?.dataset.geo
    if(a==='plus'||a==='minus')zoomBy(a==='plus'?1.45:1/1.45)
    if(a==='all'||a==='follow'){
      zoomFactor=1
      setMode(a);focus=-1;paint()
    }
    if(a==='expand')expandView(!root.classList.contains('geo-expanded'))
    if(a==='credit'){
      if(credit.dataset.retry)showBase()
      else mapSources()
    }
  })
  listen(document,'keydown',e=>{if(e.key==='Escape'&&!modal.open&&root.classList.contains('geo-expanded'))expandView(false)})
  function local(e){
    const r=canvas.getBoundingClientRect()
    return [e.clientX-r.left,e.clientY-r.top]
  }
  listen(canvas,'wheel',e=>{
    if(!root.classList.contains('geo-expanded')&&!e.ctrlKey&&!e.metaKey)return
    e.preventDefault()
    zoomBy(Math.exp(-limit(e.deltaY,-120,120)*.003),local(e))
  })
  const onTrain=v=>train.some(pt=>geoDistance(pt,v)<19)
  listen(canvas,'pointerdown',e=>{
    if(e.button!==0)return
    const pt=local(e)
    pointers.set(e.pointerId,pt)
    canvas.setPointerCapture(e.pointerId)
    cancelAnimationFrame(animation)
    if(pointers.size>=2){
      gesture={pinch:geoDistance(...pointers.values())||1}
      return
    }
    gesture={pt,view:{...view},vehicle:onTrain(pt),moved:false}
  })
  listen(canvas,'pointermove',e=>{
    const pt=local(e)
    if(!gesture||!pointers.has(e.pointerId)){
      canvas.style.cursor=onTrain(pt)?'grab':hit(pt)?'pointer':'move'
      return
    }
    pointers.set(e.pointerId,pt)
    if(gesture.pinch){
      if(pointers.size===2){
        const [a,b]=pointers.values(),dist=geoDistance(a,b)||1
        zoomBy(dist/gesture.pinch,mixPt(a,b,.5))
        gesture.pinch=dist
      }
      return
    }
    if(!gesture.moved&&geoDistance(gesture.pt,pt)<4)return
    gesture.moved=true
    if(gesture.vehicle&&model.max){
      dragTrain=true
      const progress=shape.nearest(world(pt),shape.distanceAt(model.pos))
      callbacks.scrub(progress)
    }else{
      setMode('manual')
      view.x=gesture.view.x-(pt[0]-gesture.pt[0])/view.z
      view.y=gesture.view.y-(pt[1]-gesture.pt[1])/view.z
      render()
    }
  })
  function hit([x,y]){
    return hits.find(([cx,cy,w,h])=>Math.abs(x-cx)<=w/2&&Math.abs(y-cy)<=h/2)
  }
  function release(e){
    pointers.delete(e.pointerId)
    if(pointers.size||!gesture)return
    const g=gesture
    gesture=null
    if(dragTrain){dragTrain=false;callbacks.snap()}
    else if(e.type==='pointerup'&&!g.moved&&!g.pinch){
      const n=hit(local(e))
      if(n)callbacks.go(n[4])
    }
  }
  for(const evt of ['pointerup','pointercancel','lostpointercapture'])listen(canvas,evt,release)
  const credit=get('[data-geo=credit]'),attribution=credit.innerHTML
  function redrawBase(){
    if(canvas.isConnected){cache=null;render()}
  }
  async function showBase(){
    if(baseVectors){prepareGeography(redrawBase);return}
    credit.disabled=true
    credit.textContent='正在加载底图…'
    credit.setAttribute('aria-label',credit.textContent)
    try{
      await loadGeography()
      if(!canvas.isConnected)return
      prepareGeography(redrawBase)
      credit.innerHTML=attribution
      credit.setAttribute('aria-label','地图资料')
      delete credit.dataset.retry
      redrawBase()
    }catch{
      credit.dataset.retry='true'
      credit.textContent='重新加载底图'
      credit.setAttribute('aria-label',credit.textContent)
    }finally{credit.disabled=false}
  }
  showBase()
  if(partner)loadCityBase().then(redrawBase).catch(()=>{})
  return {paint,expandView,returnToTrain(){if(mode==='manual'){setMode('follow');focus=-1}},destroy(){
    cancelAnimationFrame(animation)
    document.body.classList.remove('geo-locked')
  }}
}
