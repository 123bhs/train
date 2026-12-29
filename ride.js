'use strict'
const rideKeys={
  play:'<path d="M6 4v16l13-8Z" fill="currentColor"/>',
  pause:'<path stroke-width="4" d="M8 5v14M16 5v14"/>',
  replay:'<path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/>',
  reverse:'<path d="M3 8h17l-4-4M21 16H4l4 4"/>',
  back:'<path d="M5 5v14M19 5v14L8 12z"/>',
  next:'<path d="M19 5v14M5 5v14l11-7z"/>'
}
const rideIcon=k=>`<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${rideKeys[k]}</svg>`
const limit=(x,a,b)=>Math.max(a,Math.min(b,x))
let ride=null
function ridePanel(l){
  return `<section class="ride" aria-label="行车地图">
   <div class="ride-screen">
    ${tripHTML()}
    <div class="geo-line">${l.name} · 模拟行车</div>
    <div class="ride-hud">
      <div><button class="geo-play" data-ride="quick" aria-label="在地图上播放"></button><b class="ride-state"></b><span class="ride-caption"></span></div>
      <label title="选择车站"><span class="ride-count"></span>${icon('down',15)}<select class="ride-picker" aria-label="跳到车站"></select></label>
    </div>
   </div>
   <div class="ride-belt">
    <div class="journey-track"><div class="journey-stops"></div><input type="range" min="0" step="0.001" class="journey-scrub" aria-label="列车位置"></div>
    <div class="journey-labels"><button data-edge="first"></button><span class="journey-progress"></span><button data-edge="last"></button></div>
   </div>
   <div class="ride-actions">
    <button data-ride="prev">${rideIcon('back')}上一站</button>
    <button data-ride="play"></button>
    <button data-ride="next">下一站${rideIcon('next')}</button>
    <label class="ride-rate"><select aria-label="播放倍速"><option value="0.5">0.5×</option><option value="1" selected>1×</option><option value="2">2×</option><option value="4">4×</option></select>${icon('down',15)}</label>
    <button data-ride="reverse" aria-label="换向" title="换向">${rideIcon('reverse')}<span>换向</span></button>
   </div>
   ${transferLink(l)}
   <div class="ride-tip">拖动地图上的列车或下方滑块，点站名可跳转。${tyPartner(l)?'按公开轨道走向绘制，浅色线为换乘线路。列车为模拟行驶。':'部分站点位置为估算，站间走向和行车过程为模拟。'}</div>
   <div class="ride-live" role="status" aria-live="polite"></div>
  </section>`
}
// Piecewise constant acceleration, cruise, then braking. Velocity is zero at both ends.
function rideCurve(t){
  const ramp=.28
  if(t<ramp)return t*t/(2*ramp*(1-ramp))
  if(t>1-ramp)return 1-(1-t)*(1-t)/(2*ramp*(1-ramp))
  return (t-ramp/2)/(1-ramp)
}
class RideTimeline{
  constructor(l){
    this.l=l
    this.rate=1
    this.setRange(0,l.stops.length-1)
  }
  setRange(start,end,pos=0){
    this.first=start
    this.last=end
    this.order=Array.from({length:Math.abs(end-start)+1},(_,i)=>start+i*Math.sign(end-start))
    this.max=this.order.length-1
    this.seek(pos)
  }
  seek(pos){
    this.playing=false
    this.continuous=false
    this.leg=null
    this.dwell=0
    this.pos=limit(pos,0,this.max)
  }
  index(i){return this.order[limit(i,0,this.max)]}
  name(i){return this.l.stops[this.index(i)]}
  length(i){
    const marks=this.l.kmMarks
    return marks?Math.abs(marks[this.index(i)]-marks[this.index(i+1)]):null
  }
  go(to,continuous=false){
    to=limit(to,0,this.max)
    const dist=Math.abs(this.pos-to)
    this.dwell=0
    this.continuous=continuous
    this.playing=dist>0
    if(!dist){this.seek(to);return}
    const km=this.length(Math.floor(Math.min(this.pos,to)))
    const base=km===null?(this.l.metro?2200:2880):limit(1640+Math.sqrt(km)*190,2080,3950)
    this.leg={from:this.pos,to,time:0,duration:base*limit(Math.sqrt(dist),.24,1.25)}
  }
  step(direction){
    this.go(direction===1?Math.floor(this.pos)+1:Math.ceil(this.pos)-1)
  }
  toggle(){
    if(this.playing){this.playing=false;return}
    if(this.leg||this.dwell){this.playing=true;return}
    if(this.pos===this.max)this.seek(0)
    this.go(Math.floor(this.pos)+1,true)
  }
  advance(ms){
    if(!this.playing)return
    if(this.dwell){
      this.dwell=Math.max(0,this.dwell-ms*this.rate)
      if(!this.dwell)this.go(this.pos+1,true)
      return
    }
    const leg=this.leg
    leg.time+=ms*this.rate
    if(leg.time<leg.duration){
      this.pos=leg.from+(leg.to-leg.from)*rideCurve(leg.time/leg.duration)
      return
    }
    this.pos=leg.to
    this.leg=null
    if(this.continuous&&this.pos<this.max)this.dwell=1150
    else this.playing=false
  }
}
function initRide(l){
  const root=$('.ride'),model=new RideTimeline(l),get=q=>root.querySelector(q)
  const screen=get('.ride-screen'),track=get('.journey-track'),slider=get('.journey-scrub')
  const first=get('[data-edge=first]'),last=get('[data-edge=last]'),progress=get('.journey-progress')
  const status=get('.ride-state'),caption=get('.ride-caption'),picker=get('.ride-picker'),count=get('.ride-count'),live=get('.ride-live')
  const play=get('[data-ride=play]'),quick=get('.geo-play'),prev=get('[data-ride=prev]'),next=get('[data-ride=next]')
  const tiles=$$('.stop-tile')
  const abort=new AbortController(),listen=(el,event,fn)=>el.addEventListener(event,fn,{signal:abort.signal})
  let frame=0,stamp=0,lastButton='',station=-1,scrubbing=false
  const trip=tripMap(root,model,{scrub,snap,go:jump},listen)
  const put=(el,value)=>{if(el.textContent!==value)el.textContent=value}
  function setRange(from,to,pos=0){
    stopFrame()
    scrubbing=false
    model.setRange(from,to,pos)
    picker.innerHTML=model.order.map((i,j)=>`<option value="${j}">${num(j+1)}　${l.stops[i]}</option>`).join('')
    slider.max=model.max
    slider.disabled=!model.max
    first.textContent=model.name(0)
    last.textContent=model.name(model.max)
    get('.journey-stops').innerHTML=model.order.map((_,j)=>`<i style="left:${100*j/(model.max||1)}%"></i>`).join('')
    station=-1
    paintFrame()
  }
  function paintFrame(){
    const p=model.pos,m=model.max,leg=model.leg,backwards=leg&&leg.to<leg.from
    const moving=!!leg||scrubbing&&!Number.isInteger(p)
    const base=backwards?Math.ceil(p):Math.floor(p),dest=leg?leg.to:Math.ceil(p)
    const at=Math.round(p),i=model.index(at)
    const t=leg?leg.time/leg.duration:0
    const place=moving?model.name(base)+' 至 '+model.name(dest):l.stops[i]
    const code=scrubbing?'拖动中':!m?'同一站':(leg||model.dwell)&&!model.playing?'已暂停':leg?(leg.release?'进站':t<.28?'加速':t>.72?'制动进站':'巡航'):model.dwell?'停站':p===m?'已到终点':'停靠'
    const km=model.length(Math.min(base,dest))
    put(status,code)
    const compact=screen.clientWidth<470
    put(caption,moving?place+(km!==null&&Math.abs(base-dest)===1&&!compact?'　'+km+' km':''):l.stops[i]+(p<m?(compact?' → ':'　下一站 ')+model.name(at+1):''))
    put(count,num((moving?base:at)+1)+' / '+num(m+1)+' 站')
    const pct=m?100*p/m:0
    track.style.setProperty('--pct',pct+'%')
    if(!scrubbing||Math.abs(+slider.value-p)>.001)slider.value=p
    slider.setAttribute('aria-valuetext',place)
    const marks=l.kmMarks
    const offset=marks?Math.abs(marks[model.index(Math.floor(p))]-marks[model.first])+(p%1)*model.length(Math.floor(p)):0
    put(progress,marks?offset.toFixed(1)+' / '+Math.abs(marks[model.last]-marks[model.first])+' km':Math.round(pct)+'%')
    root.classList.toggle('in-motion',!!(model.playing&&leg))
    if(station!==i||root.dataset.leg!==String(!!moving)){
      station=i
      root.dataset.leg=String(!!moving)
      tiles.forEach(el=>el.classList.toggle('ride-here',!moving&&+el.dataset.stop===i))
      if(!moving)put(live,code+'，'+place)
    }
    picker.value=moving?base:at
    trip.paint()
    prev.disabled=p<=0
    next.disabled=p>=m
    quick.disabled=play.disabled=!m
    const key=model.playing?'pause':leg||model.dwell?'resume':p>=m?'replay':'play'
    if(lastButton!==key){
      lastButton=key
      const artwork=rideIcon(key==='resume'?'play':key)
      const label=({play:'连续播放',pause:'暂停',resume:'继续',replay:'重新播放'})[key]
      play.innerHTML=artwork+label
      quick.innerHTML=artwork
      quick.title=label
      quick.setAttribute('aria-label','地图'+label)
    }
  }
  function stopFrame(){cancelAnimationFrame(frame);frame=0;stamp=0}
  function tick(now){
    frame=0
    if(!root.isConnected)return
    if(stamp)model.advance(Math.min(now-stamp,110))
    stamp=now
    draw()
  }
  function draw(){
    paintFrame()
    if(!model.playing||document.hidden)stopFrame()
    else if(!frame)frame=requestAnimationFrame(tick)
  }
  function jump(pos){
    trip.returnToTrain()
    scrubbing=false
    if(Math.abs(pos-model.pos)>1.01)model.seek(pos)
    else model.go(pos)
    draw()
  }
  function scrub(pos){
    scrubbing=true
    model.seek(pos)
    draw()
  }
  function snap(){
    if(!scrubbing)return
    scrubbing=false
    const stop=Math.round(model.pos),gap=Math.abs(stop-model.pos)
    if(gap<.06)model.seek(stop)
    else{
      model.go(stop)
      model.leg.duration=180+gap*420
      model.leg.release=true
    }
    draw()
  }
  listen(first,'click',()=>jump(0))
  listen(last,'click',()=>jump(model.max))
  listen(slider,'input',()=>{trip.returnToTrain();scrub(+slider.value)})
  listen(slider,'change',snap)
  listen(slider,'pointercancel',snap)
  listen(slider,'keydown',e=>{
    const before=Math.ceil(model.pos)-1,after=Math.floor(model.pos)+1
    const target={ArrowLeft:before,ArrowDown:before,ArrowRight:after,ArrowUp:after,Home:0,End:model.max}[e.key]
    if(target!==undefined){e.preventDefault();jump(limit(target,0,model.max))}
  })
  listen(root,'click',e=>{
    const key=e.target.closest('button[data-ride]')?.dataset.ride
    if(!key)return
    if(key==='reverse'){$('[data-action=reverse]').click();return}
    const toggle=key==='play'||key==='quick'
    if(!toggle||!model.playing)trip.returnToTrain()
    if(toggle)model.toggle()
    else model.step(key==='next'?1:-1)
    draw()
  })
  listen(get('.ride-rate select'),'change',e=>{model.rate=Number(e.target.value)})
  listen(picker,'change',()=>{trip.returnToTrain();model.seek(+picker.value);draw()})
  listen(document,'visibilitychange',()=>{stopFrame();draw()})
  function align(reversing=false){
    const reversed=$('[data-action=reverse]').getAttribute('aria-pressed')==='true'
    const start=l.kmMarks?+$('#km-start').value:reversed?l.stops.length-1:0
    const end=l.kmMarks?+$('#km-end').value:reversed?0:l.stops.length-1
    const pos=reversing&&model.pos>0?model.max-Math.round(model.pos):0
    setRange(start,end,pos)
  }
  function depart(i){
    let step=model.order.indexOf(i)
    if(step<0||step===model.max){
      if(l.kmMarks){
        $('#km-start').value=i
        const last=l.stops.length-1
        const reverse=$('[data-action=reverse]').getAttribute('aria-pressed')==='true'
        $('#km-end').value=i===last||reverse&&i!==0?0:last
        showDistance(l)
      }else if(step===model.max)$('[data-action=reverse]').click()
      step=model.order.indexOf(i)
    }
    trip.returnToTrain()
    model.seek(step)
    root.scrollIntoView({block:'center',behavior:'instant'})
    model.toggle()
    draw()
  }
  setRange(0,l.stops.length-1)
  const observer=new ResizeObserver(paintFrame)
  observer.observe(screen)
  function openMap(start){
    model.seek(limit(start,0,model.max))
    trip.expandView(true)
    if(model.pos<model.max&&!matchMedia('(prefers-reduced-motion: reduce)').matches)model.toggle()
    draw()
  }
  ride={align,depart,openMap,destroy(){stopFrame();observer.disconnect();abort.abort();trip.destroy()}}
}
