// Chennai is the centre of the illustration's routes. No real traffic is displayed.
(() => {
  'use strict';
  const canvas = document.querySelector('#globe');
  if (!canvas || !window.RHK_LAND) return;
  const ctx = canvas.getContext('2d');
  const layer = document.createElement('canvas');
  const c = layer.getContext('2d');
  if (!ctx || !c) return;
  const {cos,sin,PI,sqrt,min,max,round,pow,hypot} = Math;
  const TAU = 2 * PI, D = PI / 180;
  const mask = atob(window.RHK_LAND);
  const home = [80.27, 13.08];
  const tilt = -0.16;
  const centre = [68, 24];
  const ct = cos(tilt), st = sin(tilt);
  const points = [];
  let seed = 378;
  function random() {seed = seed * 16807 % 2147483647; return seed / 2147483647}
  function project(lon, lat) {
    const a = (lon - centre[0]) * D, b = lat * D, h = centre[1] * D;
    const x = sin(a) * cos(b), y = sin(h)*cos(b)*cos(a) - cos(h)*sin(b);
    return [ct*x-st*y, st*x+ct*y, sin(h)*sin(b) + cos(h)*cos(b)*cos(a)];
  }
  let idx = 0;
  for (let i=0; i<=220; i++) {
    const lat = 88 - i*.8, n = round(cos(D*lat)*450);
    for (let j=0; j<n; j++,idx++) {
      const land = mask.charCodeAt(idx >> 3) & (128 >> (idx % 8));
      const [x,y,z] = project((j+.5*(i%2))*360/n-180,lat);
      if (z<.014 || (!land && (j%3 || i%3))) continue;
      points.push([x,y,z,land,random()]);
    }
  }
  const city = project(...home);
  const stops = [[-.12,51.50],[18.42,-33.93],[55.27,25.2],[103.82,1.35],[139.69,35.68],[116.4,39.9],[37.62,55.75],[151.2,-33.8],[3.38,6.52],[77.2,28.61],[-26,52],[130,-12],[13.4,52.5],[28.98,41],[121,14],[114,22],[44,34],[32.6,.35]];
  const endpoints = stops.map(q=>project(...q));
  let size, ratio, r, mid, light, frame = 0, visible = true, previous = 0;
  let paths=[];
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const dot = (g,x,y,s,col) => {
    g.fillStyle=col;g.beginPath();g.arc(x,y,s,0,TAU);g.fill();
  };
  function bloom(g,x,y,s,col,alpha) {
    const h=g.createRadialGradient(x,y,0,x,y,s);
    h.addColorStop(0,'rgba('+col+','+alpha+')');h.addColorStop(1,'rgba('+col+',0)');
    g.fillStyle=h;g.fillRect(x-s,y-s,2*s,2*s);
  }
  function ring(g,x,y,s,col,w){
    g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.arc(x,y,s,0,TAU);g.stroke()
  }
  function route(i,j,lift,bulge) {
    const start = i===-1 ? city : endpoints[i], end = endpoints[j];
    const dx = end[0]-start[0],dy = end[1]-start[1], distance=hypot(dx,dy);
    const bx=(end[0]+start[0])/2-dy*bulge, by=(end[1]+start[1])/2+dx*bulge-lift;
    const path=[];
    for(let s=0;s<=80;s++){
      const u=s/80,v=1-u;
      const x=(start[0]*v*v+2*bx*u*v+end[0]*u*u)*r;
      const y=(start[1]*v*v+2*by*u*v+end[1]*u*u)*r;
      if((start[2]<0 && u<.5 && hypot(x,y)<r) || (end[2]<0 && u>.5 && hypot(x,y)<r))continue;
      path.push([x,y])
    }
    if(!path.length)return;
    c.beginPath();
    for(const p of path) c.lineTo(...p);
    c.strokeStyle=light?'#437821':'#c4ff72';
    c.globalAlpha=i===-1?.63:.32;
    c.lineWidth=max(.65,min(1.1,r/260));
    c.stroke();c.globalAlpha=1;
    paths.push({path, speed:.07+.06*random()+.044/max(distance,.4), offset:random()});
  }
  function renderStatic() {
    const rect=canvas.getBoundingClientRect();
    if(!rect.width)return;
    seed=346;
    size=rect.width;ratio=min(2,window.devicePixelRatio||1,1800/size);
    const px=round(size*ratio);
    layer.width=layer.height=canvas.width=canvas.height=px;
    ratio=px/size;
    r=size*.378;mid=px/2;
    c.setTransform(ratio,0,0,ratio,mid,mid);
    light=document.documentElement.dataset.theme==='light';
    const green=light?'29,78,216':'178,255,88';
    const tint=light?'30,58,138':'188,255,111';
    const shine=light?'#C2410C':'#d1ff75';
    const alpha = light?.58:1;
    const haze=c.createRadialGradient(0,0,r*.925,0,0,r*1.29);
    haze.addColorStop(0,'rgba('+green+',.15)');
    haze.addColorStop(.2,'rgba('+green+',.072)');
    haze.addColorStop(.52,'rgba('+green+',.025)');
    haze.addColorStop(1,'rgba('+green+',0)');
    c.fillStyle=haze;c.fillRect(-size/2,-size/2,size,size);
    for(let i=0;i<700;i++){
      const angle=random()*TAU,rad=r*(.96+random()*.34);
      dot(c,cos(angle)*rad,sin(angle)*rad,random()*.9+.16,'rgba('+tint+','+(random()*.52*(1.31-rad/r)/.34)+')');
    }
    c.setLineDash([1,5]);ring(c,0,0,r*1.105,'rgba('+tint+',.27)',.8);c.setLineDash([]);
    for (let i=0;i<120;i++){
      const a=i*TAU/120, l=i%10===0?.026:.008;
      c.strokeStyle='rgba('+tint+','+(i%10===0?.36:.15)+')';c.lineWidth=1;
      c.beginPath();c.moveTo(r*1.09*cos(a),r*1.09*sin(a));c.lineTo(r*(1.09+l)*cos(a),r*(1.09+l)*sin(a));c.stroke();
    }
    c.save();
    c.beginPath();c.arc(0,0,r,0,TAU);c.clip();
    const ocean=c.createRadialGradient(-r*.28,-r*.53,0,0,0,r*1.06);
    [light?'#FAF7F2':'#19261b',light?'#EFF6FF':'#0d1712',light?'#DBEAFE':'#08100f',light?'#BFDBFE':'#1e3219'].forEach((color,k)=>ocean.addColorStop([0,.47,.89,1][k],color));
    c.fillStyle=ocean;c.fillRect(-r,-r,r*2,r*2);
    const grid='rgba('+tint+','+(light?.16:.11)+')';
    function gridline(coords){
      c.strokeStyle=grid;c.lineWidth=.63;c.beginPath();let pen=false;
      for(const [x,y,z] of coords){
        if(z<0){pen=false;continue}
        if(pen)c.lineTo(x*r,y*r);else c.moveTo(x*r,y*r);pen=true;
      }
      c.stroke()
    }
    for(let lat=-75;lat<90;lat+=15)gridline(Array.from({length:241},(_,i)=>project(i*1.5-180,lat)));
    for(let lon=-180;lon<180;lon+=15)gridline(Array.from({length:121},(_,i)=>project(lon,i*1.5-90)));
    const ground=c.createLinearGradient(-r*.42,-r*.9,r*.25,r);
    [light?'#1E3A8A':'#deffa9',light?'#1D4ED8':'#afda79',light?'#3B82F6':'#60825b',light?'#93C5FD':'#233c36'].forEach((color,k)=>ground.addColorStop([0,.4,.74,1][k],color));
    for (const [x,y,z,isLand,p] of points) {
      const fall=min(1,.29+z*1.35);
      c.globalAlpha=(isLand?(.45+p*.52):.22)*fall;
      const sz=(isLand?.00385+.0016*p:.00235)*r;
      dot(c,x*r,y*r,sz,isLand?ground:shine);
    }
    c.globalAlpha=1;
    const dusk=c.createLinearGradient(0,-r,0,r);
    dusk.addColorStop(0,'rgba(8,13,11,0)');dusk.addColorStop(.48,'rgba(8,13,11,0)');
    dusk.addColorStop(1,light?'rgba(247,250,245,.18)':'rgba(5,8,10,.47)');
    c.fillStyle=dusk;c.fillRect(-r,-r,r*2,r*2);
    c.restore();
    const rim=c.createLinearGradient(0,-r,0,r);
    rim.addColorStop(0,'rgba('+tint+',.8)');rim.addColorStop(.5,'rgba('+tint+',.21)');rim.addColorStop(1,'rgba('+tint+',.08)');
    ring(c,0,0,r,rim,1.1);
    paths=[];
    [[-1,0,.72,.17],[-1,1,.26,.28],[-1,3,.14,-.12],[-1,4,.47,-.03],[-1,5,.29,0],[-1,8,.39,.03],[0,6,.34,0],[4,7,.16,-.55],[12,8,.01,.51],[8,1,0,.35],[0,2,.16,0],[2,3,.1,0],[5,6,.22,.07],[15,11,.08,-.23],[1,3,-.04,.4],[3,7,.18,-.12],[2,9,.09,0],[6,4,.34,0]].forEach(params=>route(...params));
    for(const [x,y,z] of endpoints)if(z>0){
      bloom(c,x*r,y*r,15,green,.34*alpha);
      dot(c,x*r,y*r,max(1.7,.0085*r),light?'#C2410C':'#caff74');
      if(z>.37)ring(c,x*r,y*r,5,'rgba('+tint+',.44)',.85);
    }
    const [x,y]=[city[0]*r,city[1]*r];
    const label=size<440?'Chennai':'Chennai, IN';
    const fs=max(12,min(15,r*.051));
    c.font='bold '+fs+'px "DM Sans",Arial,sans-serif';
    const bw=c.measureText(label).width+22, bh=fs+16;
    const tx=x+min(r*.21,54),ty=y+max(31,r*.15);
    c.strokeStyle=shine;c.lineWidth=1;
    c.beginPath();c.moveTo(x,y);c.lineTo(tx-12,ty);c.lineTo(tx,ty);c.stroke();
    c.fillStyle=light?'#1C1917':'#c3f773';
    c.beginPath();c.roundRect(tx,ty-bh/2,bw,bh,6);c.fill();
    c.fillStyle=light?'#FAF7F2':'#142004';c.textBaseline='middle';c.textAlign='center';c.fillText(label,tx+bw/2,ty+.5);
    bloom(c,x,y,26,green,.60);
    dot(c,x,y,6,shine);dot(c,x,y,2.25,light?'#fff':'#182410');
  }
  function draw(t){
    if(!r)return;
    ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,canvas.width,canvas.height);ctx.drawImage(layer,0,0);
    ctx.setTransform(ratio,0,0,ratio,mid,mid);
    const color=light?'194,65,12':'221,255,133';
    for(const a of paths){
      const u=((t*.001*a.speed+a.offset)%1)*(a.path.length-1);
      const i=Math.floor(u),q=u-i,p=a.path[i],next=a.path[i+1]||p;
      const x=p[0]+(next[0]-p[0])*q, y=p[1]+(next[1]-p[1])*q;
      bloom(ctx,x,y,7,color,.34);
      dot(ctx,x,y,1.58,light?'#C2410C':'#f0ffcd');
    }
    const pulse=motion.matches?.4:(t*.00062)%1;
    ring(ctx,city[0]*r,city[1]*r,8+15*pulse,'rgba('+color+','+(.9*(1-pulse))+')',1.2);
  }
  function tick(t){
    if(t-previous>33){draw(t);previous=t}
    frame=requestAnimationFrame(tick)
  }
  function update(){
    cancelAnimationFrame(frame);draw(0);
    if(visible&&!document.hidden&&!motion.matches)frame=requestAnimationFrame(tick)
  }
  function refresh(){renderStatic();update()}
  new ResizeObserver(refresh).observe(canvas);
  new MutationObserver(refresh).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update()}).observe(canvas);
  document.addEventListener('visibilitychange',update);
  motion.addEventListener('change',update);
  refresh();
  document.fonts.ready.then(refresh);
})();
