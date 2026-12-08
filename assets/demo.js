(() => {
  const mount=document.getElementById('live-demo-stage');
  if(!mount)return;
  const slide=mount.closest('.slide');
  const outline='#41424b';
  mount.classList.add('fruit-demo');
  mount.innerHTML=`<svg class="fruit-demo-svg" viewBox="0 0 1920 1080" aria-hidden="true">
    <defs>
      <linearGradient id="fruit-wrist-fade" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="white"/><stop offset=".89" stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/>
      </linearGradient>
      <mask id="fruit-wrist-mask" maskUnits="userSpaceOnUse" x="-350" y="-400" width="760" height="668">
        <rect x="-350" y="-400" width="760" height="668" fill="url(#fruit-wrist-fade)"/>
      </mask>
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
      <g id="fruit-fingers"></g>
      <g id="fruit-palm">
        <path d="M-69 266c3-37-2-64-21-92-16-24-25-47-30-75-5-23-5-49-6-72-1-15 10-25 27-25 17 0 22 10 27 4 7-11 22-13 34-6 10 6 14 6 23 1 15-8 30-8 38 3 7 9 12 7 19 1 11-9 26-8 36 5 8 11 5 33 12 54 8 23 24 23 34 48 11 27-5 45-20 64-14 16-23 37-22 90Z" fill="#efbf9b" stroke="${outline}" stroke-width="3.6" stroke-linejoin="round"/>
        <path d="M-123 44q17 21 23 56c8 48 51 68 54 126l1 40h-24c3-37-2-64-21-92-16-24-25-47-30-75-4-20-5-38-3-55Z" fill="#d59881" opacity=".8"/>
        <path d="M31 158c7-35 31-67 57-76 9-3 20 7 27 17 17 22 9 44-1 57-20 28-31 68-31 110H55q-2-60-24-108Z" fill="#e0a78c"/>
        <path d="M-74 47q32-16 59-12 36 6 45 29 10 29-19 49-45 30-83 5-28-21-21-44 4-14 19-27Z" fill="#f8d0a8" opacity=".83"/>
        <path d="M-111 72q46-39 111-22m-93 57q49 18 107-18M62 66q-54 11-69 62-6 24-2 56m48-66q-16 10-24 30m52-51q18 0 29 11m-142 78q18 15 56 17m-53 5q40 16 82 1m-76 16q29 8 53 3" fill="none" stroke="#b47b6d" stroke-width="2.15" stroke-linecap="round" opacity=".79"/>
        <path d="M-109 79q15-12 30-14m5 45q27 10 53 2m37 29q-9 10-11 26m54 2q12-21 29-40m-122 80 22 7m25-14 20-3" fill="none" stroke="#ffe2bc" stroke-width="2.1" stroke-linecap="round" opacity=".83"/>
        <path d="M-87 78q11-4 21-4m-29 14q13-7 24-8m-8 48q14 3 25 2m-20 7q13 3 26 2m63 5q-7 12-8 23m8-16q-5 11-7 24m35-89q11-2 22 1m-16 5q14 0 23 4m-10 30q9-6 16-4m-16 11q6-5 12-4m-125 26 11 4m-7-14 14 4" fill="none" stroke="#ac7b6a" stroke-width="1" stroke-linecap="round" opacity=".52"/>
        <path d="M-51 230q8-1 18 2m99-34q-10 15-12 34" fill="none" stroke="#af7e71" stroke-width="1.4" opacity=".53"/>
      </g>
      <g id="fruit-held"></g>
      <g id="fruit-grip"></g>
    </g></g>
    <g id="fruit-flying"></g></svg>`;
  const hand=mount.querySelector('#fruit-hand'), fingers=mount.querySelector('#fruit-fingers');
  const held=mount.querySelector('#fruit-held'), grip=mount.querySelector('#fruit-grip'), flying=mount.querySelector('#fruit-flying');
  const poseMap=[[1,1,1,0,1],[1,1,0,0,1],[1,1,0,0,0],[0,0,0,0,1],[0,0,0,0,0]];
  // Pinky to index, followed by the thumb. The palm faces the audience.
  const bones=[
    {x:-104,y:24,length:141,width:27,angle:-.12},
    {x:-58,y:12,length:181,width:34,angle:-.06},
    {x:-9,y:5,length:203,width:36,angle:0},
    {x:45,y:12,length:185,width:35,angle:.095},
    {x:85,y:105,length:138,width:37,angle:.69}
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
    const base=[b.x,b.y+17];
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
    const tip=points[3], a=bent[2];
    const cap=pt=>[pt[0]+Math.sin(a)*rs[3]*1.19,pt[1]-Math.cos(a)*rs[3]*1.19];
    const midpoint=(a,b)=>a.map((x,i)=>(x+b[i])/2);
    const d=`M${round(l[0])} Q${round(l[1])} ${round(midpoint(l[1],l[2]))} Q${round(l[2])} ${round(l[3])} C${round(cap(l[3]))} ${round(cap(r[3]))} ${round(r[3])} Q${round(r[2])} ${round(midpoint(r[2],r[1]))} Q${round(r[1])} ${round(r[0])}Z`;
    let markup=p(d,c>.62?'#dfa58b':'#efbd9b',outline,3.35);
    markup+=p(`M${round(midpoint(l[0],points[0]))} Q${round(midpoint(l[1],points[1]))} ${round(midpoint(l[2],points[2]))}`,'none','#ffdfb8',2.5);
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
  function render(){
    hand.setAttribute('transform',`translate(${q(state.x)} ${q(state.y)}) rotate(${q(state.angle)}) scale(${state.scale})`);
    const order=[0,1,2,3,4];
    fingers.innerHTML=order.map(i=>digit(bones[i],state.fold[i],i)).join('');
    const opacity=state.grip;
    // Finger pads are drawn in front of the fruit, with the palm and extended part behind it.
    grip.innerHTML=opacity>0?`<g opacity="${opacity}">
      <path d="M-94 30q-6-18 7-30 8-6 19-5l39 5q14 3 14 13 0 11-15 14l-29 1-9 12q-6 9-16 5Z" fill="#efbf9b" stroke="${outline}" stroke-width="3.4"/>
      <path d="M-77 5q17-1 44 4m-48 15q10-2 17 4" fill="none" stroke="#ab786d" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M114 126q25-15 19-44-6-21-22-30L78 34q-13-8-22 2-8 11 3 23l28 24-5 22q-3 24 14 27Z" fill="#e9b498" stroke="${outline}" stroke-width="3.6" stroke-linejoin="round"/>
      <path d="M60 43q15-7 26 5m-5 18q11-5 20 7m-4 16 12 7" fill="none" stroke="#ae786d" stroke-width="1.7" stroke-linecap="round"/>
      <path d="M61 42q12-5 20 4l-2 8q-6 7-14-1Z" fill="#f7d3ba" stroke="#ad8379" stroke-width="1.1"/>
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
  let fruit=null, busy=false;
  const queue=[];
  function drawFruit(name) {return window.FruitArt[name]||'';}
  const size=name=>name==='pineapple'?1.06:name==='banana'?1.18:1.12;
  function attach(name) {
    held.innerHTML=`<g transform="translate(-100 -67) scale(${size(name)})">${drawFruit(name)}</g>`;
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
