(() => {
  const mount=document.getElementById('live-demo-stage');
  if(!mount)return;
  const slide=mount.closest('.slide');
  const outline='#614744';
  mount.classList.add('fruit-demo');
  mount.innerHTML=`<svg class="fruit-demo-svg" viewBox="0 0 1920 1080" aria-hidden="true">
    <defs>
      <linearGradient id="fruit-wrist-fade" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="white"/><stop offset=".89" stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/>
      </linearGradient>
      <mask id="fruit-wrist-mask" maskUnits="userSpaceOnUse" x="-350" y="-400" width="760" height="668">
        <rect x="-350" y="-400" width="760" height="668" fill="url(#fruit-wrist-fade)"/>
      </mask>

      <radialGradient id="fruit-skin" gradientUnits="userSpaceOnUse" cx="-38" cy="-30" r="265" gradientTransform="translate(0 -93) scale(1 1.76)">
        <stop stop-color="#ffe0bf"/><stop offset=".46" stop-color="#edb895"/><stop offset=".76" stop-color="#d6967c"/><stop offset="1" stop-color="#ad6f65"/>
      </radialGradient>
      <radialGradient id="fruit-thenar" cx=".29" cy=".28" r=".78"><stop stop-color="#f6c5a4"/><stop offset=".6" stop-color="#d99a83"/><stop offset="1" stop-color="#bd7d72"/></radialGradient>
      <linearGradient id="fruit-thumb" x1="0" x2="1" y1="0" y2=".55"><stop stop-color="#f8ceac"/><stop offset=".57" stop-color="#e5aa8e"/><stop offset="1" stop-color="#ba7b70"/></linearGradient>
      <linearGradient id="fruit-nail" x1="0" x2="1" y1=".5" y2="0"><stop stop-color="#c88383"/><stop offset=".68" stop-color="#efbcb3"/><stop offset="1" stop-color="#f9d9ce"/></linearGradient>
      <filter id="fruit-skin-outline" x="-18%" y="-14%" width="136%" height="128%" color-interpolation-filters="sRGB">
        <feMorphology in="SourceAlpha" operator="dilate" radius="1.45" result="edge"/>
        <feFlood flood-color="#654844"/>
        <feComposite in2="edge" operator="in"/>
        <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
      <pattern id="fruit-skin-grain" width="17" height="19" patternUnits="userSpaceOnUse">
        <circle cx="3" cy="4" r=".4" fill="#724943" opacity=".42"/>
        <circle cx="14" cy="7" r=".45" fill="#9c5d4e" opacity=".36"/>
        <circle cx="9" cy="14" r=".40" fill="#fff3dd" opacity=".65"/>
        <path d="m2 15 .8-1m10 3 .9-1m-5-7 1-.9" stroke="#9d6459" stroke-width=".36" opacity=".35"/>
      </pattern>
      <pattern id="fruit-hand-grid" width="19" height="19" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.4" fill="#859998" opacity=".42"/></pattern>
    </defs>
    <g class="fruit-demo-frame">
      <path d="M1119 459C1182 318 1354 259 1510 279c160 21 286 152 290 314 6 162-111 273-280 302-166 29-335-45-407-171-45-78-35-175 6-265Z" fill="#edf1e8"/>
      <path d="M1141 494c84-172 298-239 462-131 158 105 173 314 53 432-125 123-325 103-446-7" fill="none" stroke="#96b2aa" stroke-width="2.4" stroke-dasharray="6 11" opacity=".8"/>
      <path d="M1125 380v-40h56m526 495h57v-43" fill="none" stroke="#829a9d" stroke-width="2.1" opacity=".58"/>
      <path d="M1170 329h132v103h-132zm479 396h104v110h-104z" fill="url(#fruit-hand-grid)"/>
      <path d="M1766 464q0 12 12 12-12 0-12 12 0-12-12-12 12 0 12-12Zm-593 292q0 13 13 13-13 0-13 13 0-13-13-13 13 0 13-13Z" fill="#c9a85c"/>
    </g>
    <g id="fruit-hand"><g mask="url(#fruit-wrist-mask)">
      <g id="fruit-gesture">
        <g filter="url(#fruit-skin-outline)"><g id="fruit-fingers"></g>
          <path d="M-63 270C-63 245-60 224-67 202c-8-27-30-51-43-77-14-28-18-59-15-91 1-14 16-23 32-21 11 1 22-5 32-7 21-3 34 4 51 1 22-4 38-4 57 1 24 5 33 23 37 39 4 20 13 34 28 48 17 17 14 47 2 69-18 33-29 59-28 106Z" fill="url(#fruit-skin)"/>
        </g>
        <path d="M-112 88q14 26 38 38 29 16 42 47 7 19 7 46-11-48-40-69-34-25-47-62Z" fill="#b97d70" opacity=".24"/>
        <path d="M35 179Q28 154 41 126 56 93 81 81c18 9 34 27 34 52-5 27-30 55-34 75-10-12-21-22-46-29Z" fill="url(#fruit-thenar)" opacity=".8"/>
        <path d="M-108 57q39-23 82-21 53 0 74 21-53-16-97-10-32 7-59 10ZM-91 101q27 15 58 5 18-4 35-16-11 25-42 31-26 4-51-20Z" fill="#ffe0bf" opacity=".38"/>
        <path d="M-107 69q35-28 78-23m-61 53q37 20 88-4 13-7 34-12m-6 8q-22 19-26 43-4 27 14 49m57-77q-15 4-23 17m-8 27q-3 12 2 19m-97 24q23 15 51 19m-29-8q19 8 38 8m-37 12q38 11 74 0" fill="none" stroke="#a56a60" stroke-width="2" stroke-linecap="round" opacity=".65"/>
        <path d="M-113 79q13-12 24-14m-16 22 19-11m-3 44 22 8m-16-2 23 8m44 2q-3 10 1 21m64-42q8-14 22-20m-16 18q6-9 17-14m-25 63q-3 17 6 25m-51 34q18 2 37-3m-71-18q10 5 18 6" fill="none" stroke="#bd8170" stroke-width="1" stroke-linecap="round" opacity=".55"/>
        <path d="M-49 136q19 7 31 20m35-30q-8 13-5 27m-16 77q27 3 46-3" fill="none" stroke="#ffdbb6" stroke-width="2" opacity=".55" stroke-linecap="round"/>
        <path d="M-117 36q34-19 62-19h89q33 1 40 27l13 50 22 17q21 34-18 85l-10 66H-58l-12-61-39-73q-23-44-8-92Z" fill="url(#fruit-skin-grain)" opacity=".52"/>
      </g>
      <g id="fruit-holding">
        <path d="M-65 267c0-39 5-56-11-81-23-33-44-60-53-96-8-31-6-58 0-81 3-14 12-26 24-27 8-1 16 4 19 11 0-16 4-40 17-50 8-6 19-6 26 0 6-17 17-24 30-22 10 2 17 8 17 20 15-15 35-4 34 16-2 23-15 45-7 68 8 22 46 33 56 68 11 36-14 69-26 104-7 23-5 47-4 70Z" fill="url(#fruit-skin)" stroke="#654844" stroke-width="1.5" stroke-linejoin="round"/>
        <path d="M-123 71q15 27 45 68 45 61 39 114h-25q2-44-13-66c-31-43-46-76-46-116Z" fill="#b47971" opacity=".37"/>
        <path d="M-73 136q29 37 41 54m-17-18q11 19 12 24m-5 25q24 9 43 6m-42 13q32 10 62 1" fill="none" stroke="#ae7568" stroke-linecap="round" stroke-width="1.6" opacity=".70"/>
      </g>
      <g id="fruit-held"></g>
      <g id="fruit-grip"></g>
    </g></g>
    <g id="fruit-flying"></g></svg>`;
  const hand=mount.querySelector('#fruit-hand'), fingers=mount.querySelector('#fruit-fingers');
  const gesture=mount.querySelector('#fruit-gesture'), holding=mount.querySelector('#fruit-holding');
  const held=mount.querySelector('#fruit-held'), grip=mount.querySelector('#fruit-grip'), flying=mount.querySelector('#fruit-flying');
  const poseMap=[[1,1,1,0,1],[1,1,0,0,1],[1,1,0,0,0],[0,0,0,0,1],[0,0,0,0,0]];
  // Pinky to index, followed by the thumb. The palm faces the audience.
  const bones=[
    {x:-104,y:24,length:137,width:34,angle:-.15},
    {x:-61,y:12,length:174,width:39,angle:-.09},
    {x:-13,y:6,length:193,width:41,angle:0},
    {x:39,y:12,length:177,width:41,angle:.095},
    {x:69,y:121,length:145,width:46,angle:.73}
  ];
  const state={x:1446,y:654,angle:-11,scale:1.62,grip:0,fold:[...poseMap[4]]};
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const q=n=>n.toFixed(1);
  const round=p=>p.map(q).join(' ');
  const mix=(a,b,t)=>a+(b-a)*t;
  const curve=t=>t*t*(3-2*t);
  const p=(d,fill,stroke='none',w=1)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  function digit(b,c,index){
    const thumb=index===4;
    const base=[b.x,b.y+27];
    const bent=[
      b.angle+(thumb?-.48:.17)*c,
      b.angle+(thumb?-.96:1.86)*c,
      b.angle+(thumb?-1.83:2.91)*c
    ];
    const lengths=(thumb?[.46,.29,.25]:[.43,.32,.25]).map((value,j)=>b.length*value*(1-c*(thumb?.15:[.25,.35,.33][j])));
    const points=[base];
    bent.forEach((a,i)=>{const prev=points[i];points.push([prev[0]+Math.sin(a)*lengths[i],prev[1]-Math.cos(a)*lengths[i]]);});
    const rs=[.54,.51,.44,.38].map(r=>r*b.width);
    const side=sign=>points.map((pt,i)=>{
      const a=i===0?bent[0]:i===3?bent[2]:(bent[i-1]+bent[i])/2;
      return [pt[0]+sign*Math.cos(a)*rs[i],pt[1]+sign*Math.sin(a)*rs[i]];
    });
    const l=side(-1),r=side(1);
    const a=bent[2];
    const cap=pt=>[pt[0]+Math.sin(a)*rs[3]*1.19,pt[1]-Math.cos(a)*rs[3]*1.19];
    const midpoint=(a,b)=>a.map((x,i)=>(x+b[i])/2);
    const d=`M${round(l[0])} Q${round(l[1])} ${round(midpoint(l[1],l[2]))} Q${round(l[2])} ${round(l[3])} C${round(cap(l[3]))} ${round(cap(r[3]))} ${round(r[3])} Q${round(r[2])} ${round(midpoint(r[2],r[1]))} Q${round(r[1])} ${round(r[0])}Z`;
    let markup=p(d,'url(#fruit-skin)')+p(d,'url(#fruit-skin-grain)');
    markup+=p(`M${round(midpoint(l[1],points[1]))} Q${round(midpoint(l[2],points[2]))} ${round(midpoint(l[3],points[3]))}`,'none','#fbd5b4',1.65);
    for(let j=1;j<3;j++){
      const left=midpoint(l[j],points[j]),right=midpoint(r[j],points[j]),pt=points[j];
      markup+=p(`M${round(left)} Q${q(pt[0])} ${q(pt[1]+3)} ${round(right)}`,'none','#ad786b',1.3);
    }
    if(c>.58){
      const center=points[3];
      markup+=`<ellipse cx="${q(center[0])}" cy="${q(center[1])}" rx="${q(b.width*.23)}" ry="${q(b.width*.15)}" fill="#f1c5a5" transform="rotate(${a*180/Math.PI} ${q(center[0])} ${q(center[1])})"/>`;
    }
    return markup;
  }
  let paintedFold=null, paintedGrip=-1, paintedFruit=null;
  function render(){
    hand.setAttribute('transform',`translate(${q(state.x)} ${q(state.y)}) rotate(${q(state.angle)}) scale(${state.scale})`);
    const opacity=state.grip;
    const fold=state.fold.map(q).join(',');
    if(opacity<1 && fold!==paintedFold){
      fingers.innerHTML=bones.map((bone,i)=>digit(bone,state.fold[i],i)).join('');
      paintedFold=fold;
    }
    if(opacity===paintedGrip&&graspName===paintedFruit)return;
    paintedGrip=opacity;paintedFruit=graspName;
    gesture.setAttribute('opacity',1-opacity);
    holding.setAttribute('opacity',opacity);
    // The pads merge into the outer edge of the cupped palm.
    const fit=fruitFit[graspName]||[1.27,0,8,0];
    const lean=fit[3];

    // Finger pads are drawn in front of the fruit, with the palm and extended part behind it.
    grip.innerHTML=opacity>0?`<g opacity="${opacity}">
      <path d="M-128 85q-8-21-3-39 4-12 15-16l42-9q12-2 17 6 4 9-6 16l-26 13-10 24q-12 17-29 5Z" fill="url(#fruit-thumb)"/>
      <path d="M-131 48q4-13 15-18l42-9q12-2 17 6 4 9-6 16l-26 13-10 24" fill="none" stroke="${outline}" stroke-width="1.65" stroke-linecap="round"/>
      <path d="M-125 83q14 9 23-2m-18-10q8 1 13 5m-10-15q9-3 16 0m10-25 15-5" fill="none" stroke="#9d625b" stroke-width="1.15" stroke-linecap="round" opacity=".75"/>
      <g transform="translate(${lean} 0)">
        <path d="M83 183q16-26 26-48 12-32-9-54-8-9-26-17L49 51q-12-6-19 0-8 7-4 15 3 7 13 12l30 23q13 11 7 28l-8 28q-2 15 15 26Z" fill="url(#fruit-thumb)"/>
        <path d="M95 158q8-13 14-23 12-32-9-54-8-9-26-17L49 51q-12-6-19 0-8 7-4 15 3 7 13 12l30 23q13 11 7 28l-8 28" fill="none" stroke="${outline}" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M33 55q9-6 20 1l-1 12q-9 5-18-1-5-5-1-12Z" fill="url(#fruit-nail)" stroke="#a66e67" stroke-width=".9"/>
        <path d="M35 56q4-3 11-1m15 18q8-2 15 1m-10 5 12 1m-1 17q9-3 15 1m3 12q7 6 8 14" fill="none" stroke="#9e655d" stroke-width="1.25" stroke-linecap="round" opacity=".7"/>
      </g>
      </g>`:'';
  }
  const animate=(ms,paint)=>new Promise(resolve=>{
    let start;
    const tick=now=>{
      if(start===undefined)start=now;
      const t=reduce?1:Math.min(1,(now-start)/ms);
      paint(t);if(t<1)requestAnimationFrame(tick);else resolve();
    };
    requestAnimationFrame(tick);
  });
  async function move(target,ms) {
    const from={...state,fold:[...state.fold]};
    await animate(ms,t=>{
      t=curve(t);
      for(const k of ['x','y','angle','scale','grip']) if(k in target) state[k]=mix(from[k],target[k],t);
      if(target.fold) state.fold=from.fold.map((old,i)=>mix(old,target.fold[i],t));
      render();
    });
  }
  const neutral={x:1446,y:654,angle:-11,scale:1.62};
  const carry={x:1449,y:638,angle:-9,scale:1.62};
  let fruit=null, busy=false, graspName=null;
  // Fruit silhouettes are measured in their own 200 × 200 art boxes.
  const fruitFit={
    apple:[1.33,0,0,0], pear:[1.31,0,-5,1], banana:[1.41,-4,-5,1],
    plum:[1.36,-1,-2,-2], peach:[1.30,0,-4,0], orange:[1.29,-2,-6,0],
    mandarin:[1.35,-1,-3,1], kiwi:[1.37,0,-8,-2], pineapple:[1.28,-2,-10,2],
    mango:[1.34,-1,-6,-1], watermelon:[1.37,-4,-3,1], grape:[1.38,-3,-5,0],
    lemon:[1.33,-1,-6,-2], pomegranate:[1.31,-1,-7,0], strawberry:[1.36,-2,-7,-2]
  };
  const queue=[];
  function drawFruit(name) {return window.FruitArt[name]||'';}

  function attach(name) {
    const [size,x,y]=fruitFit[name];
    graspName=name;
    held.innerHTML=`<g transform="translate(${x} ${y+26}) scale(${size}) translate(-100 -100)">${drawFruit(name)}</g>`;
  }
  async function toss() {
    const current=fruit;
    if(!current)return;
    await move({x:1510,y:660,angle:8},220);
    const launch={x:1519,y:666};
    held.innerHTML='';fruit=null;
    flying.innerHTML=drawFruit(current);
    await Promise.all([
      move({...neutral,angle:-29,grip:0,fold:poseMap[4]},390),
      animate(980,t=>{
        const x=mix(launch.x,-200,t);
        const y=mix(launch.y,450,t)-Math.sin(t*Math.PI)*250;
        flying.setAttribute('transform',`translate(${x} ${y}) rotate(${-140*t}) scale(${mix(1.83,1.2,t)}) translate(-100 -100)`);
      })
    ]);
    flying.innerHTML='';
  }
  async function showFruit(name) {
    await toss();
    await move({...neutral,fold:poseMap[4],grip:0},320);
    await move({x:1465,y:1510,angle:17,fold:[.16,.18,.18,.2,.12]},670);
    attach(name);
    await move({fold:[.91,.89,.85,.78,.61],grip:1},250);
    await move(carry,780);
    fruit=name;
  }
  async function showPose(n) {
    await toss();
    await move({...neutral,fold:poseMap[n-1],grip:0},380);
  }
  function enqueue(msg){
    if(!slide.classList.contains('active'))return;
    if(msg.kind==='reset') queue.length=0;
    if(queue.length>=12)queue.shift();
    queue.push(msg);
    if(!busy)void next();
  }
  async function next(){
    busy=true;
    try {
      while(queue.length&&slide.classList.contains('active')) {
        const msg=queue.shift();
        if(msg.kind==='fruit')await showFruit(msg.value);
        else if(msg.kind==='pose')await showPose(msg.value);
        else {
          fruit=null;held.innerHTML='';flying.innerHTML='';
          await move({...neutral,grip:0,fold:poseMap[4]},300);
        }
      }
    } finally {busy=false;}
  }
  render();
  FruitLink.listen(enqueue);
  // Local number keys make the five poses testable without touching Firebase.
  window.addEventListener('keydown',event=>{
    if(event.target.isContentEditable||event.ctrlKey||event.metaKey||event.altKey||event.repeat)return;
    if(/^[1-5]$/.test(event.key)&&slide.classList.contains('active'))enqueue({kind:'pose',value:Number(event.key)});
  });
})();
