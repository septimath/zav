(() => {
  'use strict';
  const mount=document.getElementById('live-demo-stage');
  if(!mount)return;
  const slide=mount.closest('.slide');
  const base=new URL('photo/',document.currentScript.src);
  const src=name=>new URL(name+'.webp?v=20261209-whole5',base).href;
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const duration=n=>reduce?0:n;
  const all=Object.keys(FruitLink.fruits);
  const preload=new Map();
  function ready(name){
    if(!preload.has(name)){
      const img=new Image();img.decoding='async';img.src=src(name);
      preload.set(name,img.decode().catch(()=>new Promise((resolve,reject)=>{
        if(img.complete){img.naturalWidth?resolve():reject(new Error('Missing artwork: '+name));return;}
        img.addEventListener('load',resolve,{once:true});img.addEventListener('error',reject,{once:true});
      })));
    }
    return preload.get(name);
  }
  mount.classList.add('fruit-demo');
  mount.innerHTML=`<style>
    .fruit-demo{isolation:isolate;contain:layout paint style}
    .fruit-photo-bg{position:absolute;inset:0;width:1920px;height:1080px;pointer-events:none}
    .fruit-photo-hand{position:absolute;left:0;top:0;width:560px;height:700px;transform-origin:250px 340px;will-change:transform;pointer-events:none}
    .fruit-photo-hand img,.fruit-photo-flight{position:absolute;display:block;object-fit:contain;user-select:none;pointer-events:none;-webkit-user-drag:none}
    .fruit-photo-hand .hand-base,.fruit-photo-hand .hand-front,.hand-grip,.hand-palm-shadow{position:absolute;inset:0;width:560px;height:700px}
    .hand-palm-shadow{mask-size:100% 100%;mask-repeat:no-repeat}
    .hand-palm-shadow img{filter:url(#fruit-contact-shadow)}
    .hand-grip{--fruit-size:0px;--fruit-left:0px;--fruit-top:0px}
    .hand-grip .hand-held,.hand-palm-shadow img{left:var(--fruit-left);top:var(--fruit-top);width:var(--fruit-size);height:var(--fruit-size)}
    /* Keep the finger pads in front, with the boundary following the creases in the grip photo. */
    .fruit-photo-hand .hand-front{clip-path:path('M 40 0 H 440 V 103 C 412 133 377 123 354 139 C 335 154 313 159 285 143 C 271 134 274 107 265 106 C 247 125 222 136 198 135 C 188 141 179 154 165 158 C 147 163 141 157 130 150 C 145 163 155 178 151 195 C 148 207 136 215 122 218 C 102 233 74 233 48 219 Z M 388 207 H 529 V 306 C 503 322 482 349 457 340 C 434 336 426 320 416 310 C 407 301 398 298 388 298 Z')}
    .fruit-photo-flight{left:0;top:0;width:320px;height:320px;transform-origin:160px 160px;will-change:transform;z-index:4}
    .fruit-photo-hand [hidden],.fruit-photo-flight[hidden]{display:none!important}
  </style><svg class="fruit-photo-bg" viewBox="0 0 1920 1080" aria-hidden="true"><defs><pattern id="fruit-hand-grid" width="19" height="19" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.4" fill="#859998" opacity=".42"/></pattern>
    <filter id="fruit-contact-shadow" x="-20%" y="-20%" width="140%" height="145%" color-interpolation-filters="sRGB">
      <feGaussianBlur in="SourceAlpha" stdDeviation="9"/>
      <feOffset dx="-5" dy="11" result="soft-shadow"/>
      <feFlood flood-color="#452818" flood-opacity=".32"/>
      <feComposite in2="soft-shadow" operator="in"/>
    </filter>
  </defs><g class="fruit-demo-frame">
    <path d="M1119 459C1182 318 1354 259 1510 279c160 21 286 152 290 314 6 162-111 273-280 302-166 29-335-45-407-171-45-78-35-175 6-265Z" fill="#edf1e8"/>
    <path d="M1141 494c84-172 298-239 462-131 158 105 173 314 53 432-125 123-325 103-446-7" fill="none" stroke="#96b2aa" stroke-width="2.4" stroke-dasharray="6 11" opacity=".8"/>
    <path d="M1125 380v-40h56m526 495h57v-43" fill="none" stroke="#829a9d" stroke-width="2.1" opacity=".58"/>
    <path d="M1170 329h132v103h-132zm479 396h104v110h-104z" fill="url(#fruit-hand-grid)"/>
    <path d="M1766 464q0 12 12 12-12 0-12 12 0-12-12-12 12 0 12-12Zm-593 292q0 13 13 13-13 0-13 13 0-13-13-13 13 0 13-13Z" fill="#c9a85c"/>
  </g></svg><div class="fruit-photo-hand" aria-hidden="true"><img class="hand-base" alt="" decoding="async"><div class="hand-grip" hidden><div class="hand-palm-shadow"><img alt="" decoding="async"></div><img class="hand-held" alt="" decoding="async"><img class="hand-front" alt="" decoding="async"></div></div><img class="fruit-photo-flight" alt="" hidden decoding="async">`;
  const hand=mount.querySelector('.fruit-photo-hand'), image=mount.querySelector('.hand-base');
  const grip=hand.querySelector('.hand-grip'), held=grip.querySelector('.hand-held');
  const palm=grip.querySelector('.hand-palm-shadow'), front=grip.querySelector('.hand-front');
  const palmFruit=palm.querySelector('img'), flying=mount.querySelector('.fruit-photo-flight');
  const neutral={x:1452,y:650,a:-10,s:1.04};
  const carry={x:1415,y:659,a:-7,s:1.04};
  let pos={...neutral},pose=5,fruit=null,busy=false;
  const queue=[];
  const tr=p=>`translate3d(${p.x-250}px,${p.y-340}px,0) rotate(${p.a}deg) scale(${p.s})`;
  hand.style.transform=tr(pos);
  image.src=src('hand-5');
  front.src=src('hand-grip');
  palm.style.maskImage=`url("${front.src}")`;
  function move(target,ms,ease='cubic-bezier(.36,.0,.22,1)'){
    const next={...pos,...target},from=tr(pos),to=tr(next);pos=next;
    if(!duration(ms)){hand.style.transform=to;return Promise.resolve();}
    const a=hand.animate([{transform:from},{transform:to}],{duration:ms,easing:ease,fill:'forwards'});
    return a.finished.then(()=>{hand.style.transform=to;a.cancel();},()=>{hand.style.transform=to;});
  }
  function setPose(p){pose=p;image.src=src('hand-'+p);grip.hidden=true;}
  // One fully composed anatomical photo is visible at a time; no crossfade or duplicated fingers.
  async function changePose(p){
    await ready('hand-'+p);
    if(p===pose){await move(neutral,180);return;}
    await move({...neutral,a:neutral.a-5,y:neutral.y+16,s:1.025},130);
    setPose(p);
    await move(neutral,190);
  }
  // [centerX, centerY, square size] in the shared 560x700 canvas.
  const fits={apple:[316,217,340],pear:[330,217,353],banana:[308,205,340],plum:[325,214,320],peach:[315,215,340],orange:[315,215,340],mandarin:[319,218,338],kiwi:[333,215,344],pineapple:[342,227,365],mango:[328,218,349],watermelon:[320,218,348],grape:[335,222,353],lemon:[334,216,344],pomegranate:[316,215,340],strawberry:[332,217,345]};
  function fit(name){const [x,y,d]=fits[name]||[316,217,340];return {x,y,d:Math.round(d*1.15)};}
  function attach(name){
    const {x,y,d}=fit(name);
    held.src=palmFruit.src=src(name);
    grip.style.setProperty('--fruit-left',`${x-d/2}px`);
    grip.style.setProperty('--fruit-top',`${y-d/2}px`);
    grip.style.setProperty('--fruit-size',`${d}px`);
    fruit=name;
  }
  function world(x,y){const a=pos.a*Math.PI/180,dx=(x-250)*pos.s,dy=(y-340)*pos.s;return [pos.x+dx*Math.cos(a)-dy*Math.sin(a),pos.y+dx*Math.sin(a)+dy*Math.cos(a)];}
  async function toss(){
    if(!fruit)return;
    const old=fruit;await move({x:1515,y:660,a:9},200);
    const {x,y,d}=fit(old),[X,Y]=world(x,y),startScale=d*pos.s/320;
    flying.src=src(old);flying.hidden=false;
    const tf=(xx,yy,a,s)=>`translate3d(${xx-160}px,${yy-160}px,0) rotate(${a}deg) scale(${s})`;
    flying.style.transform=tf(X,Y,pos.a,startScale);
    fruit=null;setPose(5);
    const frames=[{transform:tf(X,Y,pos.a,startScale)},{transform:tf(X-400,Y-235,-36,startScale*.95),offset:.28},{transform:tf(520,235,-94,.8),offset:.65},{transform:tf(-220,490,-150,.62)}];
    const motion=duration(870)?flying.animate(frames,{duration:870,easing:'linear',fill:'forwards'}):null;
    await Promise.all([move({...neutral,a:-19},340).then(()=>move(neutral,160)),motion?motion.finished.catch(()=>{}):Promise.resolve()]);
    flying.hidden=true;motion?.cancel();
  }
  async function showFruit(name){
    if(!all.includes(name))return;
    await Promise.all([ready(name),ready('hand-grip')]);
    await toss();
    await move({...neutral,y:1510,a:13},500);
    setPose('grip');attach(name);
    await Promise.all([image.decode(), held.decode(), front.decode(), palmFruit.decode()]);
    grip.hidden=false;
    await move({...carry,y:carry.y-10,a:carry.a-3},610);
    await move(carry,135);
  }
  async function showPose(n){await toss();await changePose(n);}
  function enqueue(msg){
    if(!slide?.classList.contains('active'))return;
    if(msg.kind==='reset')queue.length=0;
    if(queue.length>=6)queue.shift();queue.push(msg);
    if(!busy)void next();
  }
  async function next(){busy=true;try{
    while(queue.length&&slide?.classList.contains('active')){
      const msg=queue.shift();try{
        if(msg.kind==='fruit')await showFruit(msg.value);
        else if(msg.kind==='pose')await showPose(msg.value);
        else {fruit=null;grip.hidden=true;flying.hidden=true;await changePose(5);}
      }catch(err){console.error('Fruit demo:',err);fruit=null;grip.hidden=true;flying.hidden=true;setPose(5);await move(neutral,0);}
    }
  }finally{busy=false;}}
  // Predecode the six hand poses first, then fruit assets in small batches.
  const warm=()=>{for(const n of [1,2,3,4,5,'grip'])ready('hand-'+n).catch(()=>{});let i=0;const batch=()=>{for(const n of all.slice(i,i+3))ready(n).catch(()=>{});i+=3;if(i<all.length)setTimeout(batch,90);};batch();};
  if('requestIdleCallback'in window)requestIdleCallback(warm,{timeout:1000});else setTimeout(warm,100);
  FruitLink.listen(enqueue);
  window.addEventListener('keydown',event=>{if(event.target.isContentEditable||event.ctrlKey||event.metaKey||event.altKey||event.repeat)return;if(/^[1-5]$/.test(event.key)&&slide?.classList.contains('active'))enqueue({kind:'pose',value:Number(event.key)});});
})();
