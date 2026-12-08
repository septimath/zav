(() => {
  const mount=document.getElementById('live-demo-stage');
  if(!mount)return;
  const slide=mount.closest('.slide');
  mount.classList.add('fruit-demo');
  mount.innerHTML=`<svg class="fruit-demo-svg" viewBox="0 0 1920 1080" aria-hidden="true">
    <defs>
      <linearGradient id="fruit-wrist-fade" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="210" y2="281"><stop stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
      <mask id="fruit-wrist-mask" maskUnits="userSpaceOnUse" x="-360" y="-380" width="720" height="680"><rect x="-360" y="-380" width="720" height="680" fill="#fff"/><rect x="-360" y="210" width="720" height="90" fill="url(#fruit-wrist-fade)"/><rect x="-360" y="281" width="720" height="19" fill="#000"/></mask>
      <linearGradient id="fruit-wrist-alpha" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="213" y2="285"><stop stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>
      <mask id="fruit-hand-fade" maskUnits="userSpaceOnUse" x="-360" y="-380" width="720" height="680"><rect x="-360" y="-380" width="720" height="593" fill="#fff"/><rect x="-360" y="213" width="720" height="87" fill="url(#fruit-wrist-alpha)"/></mask>
      <linearGradient id="fruit-palm" x1="0" y1=".26" x2="1" y2=".64"><stop stop-color="#9d5847"/><stop offset=".13" stop-color="#c88a6f"/><stop offset=".34" stop-color="#f0bd99"/><stop offset=".53" stop-color="#f6cbaa"/><stop offset=".75" stop-color="#e4a98b"/><stop offset=".91" stop-color="#c4826b"/><stop offset="1" stop-color="#a66051"/></linearGradient>
      <radialGradient id="fruit-palm-light" cx="39%" cy="28%" r="67%"><stop stop-color="#ffe4c5" stop-opacity=".85"/><stop offset=".43" stop-color="#fbd2b1" stop-opacity=".42"/><stop offset="1" stop-color="#f6b799" stop-opacity="0"/></radialGradient>
      <radialGradient id="fruit-thenar" cx="37%" cy="35%" r="72%"><stop stop-color="#ffe0bf"/><stop offset=".46" stop-color="#efbb98"/><stop offset=".78" stop-color="#d69679"/><stop offset="1" stop-color="#bd7d63" stop-opacity="0"/></radialGradient>
      <radialGradient id="fruit-hypothenar" cx="31%" cy="35%" r="72%"><stop stop-color="#ffdab6"/><stop offset=".53" stop-color="#eab293"/><stop offset="1" stop-color="#bf7964" stop-opacity="0"/></radialGradient>
      <linearGradient id="fruit-digit" x1="0" y1=".35" x2="1" y2=".45"><stop stop-color="#ae6b56"/><stop offset=".15" stop-color="#d49779"/><stop offset=".37" stop-color="#f8caaa"/><stop offset=".55" stop-color="#ffdcbc"/><stop offset=".76" stop-color="#eab18f"/><stop offset="1" stop-color="#b87560"/></linearGradient>
      <radialGradient id="fruit-pad" cx="38%" cy="32%" r="76%"><stop stop-color="#ffe2c4"/><stop offset=".35" stop-color="#f7c4a4"/><stop offset=".72" stop-color="#e5a487"/><stop offset="1" stop-color="#ad6755"/></radialGradient>
      <radialGradient id="fruit-knuckle" cx="32%" cy="22%" r="79%"><stop stop-color="#ffe0bf"/><stop offset=".48" stop-color="#edb28f"/><stop offset=".82" stop-color="#d08e73"/><stop offset="1" stop-color="#ad6b58"/></radialGradient>
      <linearGradient id="fruit-thumb" x1=".2" y1="0" x2=".8" y2="1"><stop stop-color="#ffe2c3"/><stop offset=".26" stop-color="#f9c9a7"/><stop offset=".6" stop-color="#e6a98a"/><stop offset=".85" stop-color="#d18d72"/><stop offset="1" stop-color="#b4735e"/></linearGradient>
      <radialGradient id="fruit-nail" cx="38%" cy="22%" r="80%"><stop stop-color="#ffe3dc"/><stop offset=".42" stop-color="#eebdb1"/><stop offset=".76" stop-color="#cc8d84"/><stop offset="1" stop-color="#b97470"/></radialGradient>
      <radialGradient id="fruit-contact"><stop stop-color="#6d392e" stop-opacity=".53"/><stop offset="1" stop-color="#6d392e" stop-opacity="0"/></radialGradient>
      <pattern id="fruit-skin-grain" width="23" height="19" patternUnits="userSpaceOnUse"><circle cx="2" cy="3" r=".27" fill="#8f584c" opacity=".34"/><circle cx="14" cy="5" r=".34" fill="#a96c57" opacity=".42"/><circle cx="7" cy="13" r=".25" fill="#a96c57" opacity=".45"/><circle cx="20" cy="15" r=".29" fill="#fff4dd" opacity=".6"/><path d="M4 8l.6-.7m12 3 .7-.8M10 17l.5-.8" stroke="#fff4df" stroke-width=".28" opacity=".5"/></pattern>
      <filter id="fruit-hand-shadow" x="-20%" y="-15%" width="150%" height="145%"><feDropShadow dx="3" dy="6" stdDeviation="7" flood-color="#705146" flood-opacity=".17"/></filter>
      <filter id="fruit-grip-shadow" x="-25%" y="-30%" width="150%" height="160%"><feDropShadow dx="2" dy="3" stdDeviation="2.5" flood-color="#512921" flood-opacity=".28"/></filter>
      <pattern id="fruit-hand-grid" width="19" height="19" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.4" fill="#859998" opacity=".42"/></pattern>
    </defs>
    <g class="fruit-demo-frame">
      <path d="M1119 459C1182 318 1354 259 1510 279c160 21 286 152 290 314 6 162-111 273-280 302-166 29-335-45-407-171-45-78-35-175 6-265Z" fill="#edf1e8"/>
      <path d="M1141 494c84-172 298-239 462-131 158 105 173 314 53 432-125 123-325 103-446-7" fill="none" stroke="#96b2aa" stroke-width="2.4" stroke-dasharray="6 11" opacity=".8"/>
      <path d="M1125 380v-40h56m526 495h57v-43" fill="none" stroke="#829a9d" stroke-width="2.1" opacity=".58"/>
      <path d="M1170 329h132v103h-132zm479 396h104v110h-104z" fill="url(#fruit-hand-grid)"/>
      <path d="M1766 464q0 12 12 12-12 0-12 12 0-12-12-12 12 0 12-12Zm-593 292q0 13 13 13-13 0-13 13 0-13-13-13 13 0 13-13Z" fill="#c9a85c"/>
    </g>
    <g id="fruit-hand" filter="url(#fruit-hand-shadow)"><g mask="url(#fruit-hand-fade)">
      <g id="fruit-gesture"><g id="fruit-fingers"></g>
        <g id="fruit-palm-base"></g><g id="fruit-folded"></g><g id="fruit-thumb-shape"></g>
      </g>
      <g id="fruit-held"></g><g id="fruit-grip"></g>
    </g></g><g id="fruit-flying"></g></svg>`;
  const hand=mount.querySelector('#fruit-hand'), fingers=mount.querySelector('#fruit-fingers');
  const folded=mount.querySelector('#fruit-folded'), thumb=mount.querySelector('#fruit-thumb-shape');
  const palm=mount.querySelector('#fruit-palm-base');
  const held=mount.querySelector('#fruit-held'), grip=mount.querySelector('#fruit-grip'), flying=mount.querySelector('#fruit-flying');
  const poseMap=[[1,1,1,0,1],[1,1,0,0,1],[1,1,0,0,0],[0,0,0,0,1],[0,0,0,0,0]];
  // A single palm-facing hand; pinky, ring, middle, index, then thumb.
  // Flexion is towards the viewer, not a sideways rotation in the image plane.
  const bones=[
    {x:-102,y:22,length:118,width:35,splay:-.125},
    {x:-59,y:9,length:160,width:42,splay:-.06},
    {x:-9,y:2,length:178,width:46,splay:0},
    {x:44,y:8,length:163,width:43,splay:.065}
  ];
  const state={x:1446,y:654,angle:-11,scale:1.62,grip:0,fold:[...poseMap[4]]};
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const q=n=>Number(n.toFixed(2));
  const mix=(a,b,t)=>a+(b-a)*t;
  const curve=t=>t*t*(3-2*t);
  const p=(d,fill,stroke='none',w=1,opacity=1)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" opacity="'+opacity+'"/>';
  const e=(x,y,rx,ry,fill,opacity=1)=>'<ellipse cx="'+q(x)+'" cy="'+q(y)+'" rx="'+q(rx)+'" ry="'+q(ry)+'" fill="'+fill+'" opacity="'+opacity+'"/>';
  const crease=(d,opacity=.56,w=1.15)=>p(d,'none','#a36555',w,opacity);
  const light=(d,opacity=.58,w=1.2)=>p(d,'none','#ffe2c5',w,opacity);
  const grain=d=>p(d,'url(#fruit-skin-grain)','none',1,.67);
  const skin=(d,fill='url(#fruit-digit)')=>p(d,fill)+grain(d);
  const svgGroup=(x,y,angle,content)=>'<g transform="translate('+q(x)+' '+q(y)+') rotate('+q(angle)+')">'+content+'</g>';
  const palmD='M-67 286 C-67 260 -64 235 -68 214 C-73 190 -89 170 -104 144 C-119 118 -126 89 -125 61 C-125 43 -124 26 -117 13 C-112 4 -102 4 -92 11 C-84 16 -79 13 -74 5 C-67 -6 -54 -9 -43 -3 C-32 2 -28 -1 -23 -7 C-15 -16 0 -16 10 -8 C17 -2 23 -4 30 -9 C40 -16 55 -9 63 0 C73 12 74 31 82 49 C89 66 103 83 117 105 C133 130 127 158 112 182 C98 204 91 228 91 252 L91 286Z';
  palm.innerHTML=skin(palmD,'url(#fruit-palm)')+p(palmD,'url(#fruit-palm-light)')+
    p('M-122 64 C-116 91 -100 122 -75 146 C-44 172 -42 202 -57 224 C-66 188 -92 169 -105 145 C-120 115 -126 92 -122 64Z','url(#fruit-hypothenar)')+
    p('M66 51 C87 57 113 92 119 121 C125 153 97 175 85 193 C64 189 39 166 32 143 C25 112 40 77 66 51Z','url(#fruit-thenar)')+
    p('M-105 25 C-99 8 -85 16 -73 30 C-63 7 -39 7 -27 26 C-17 1 11 2 24 24 C37 2 57 7 67 29 C45 44 14 43 -11 40 C-49 43 -79 42 -105 25Z','#ffdfb9','none',1,.19)+
    crease('M-113 65 C-86 48 -65 40 -42 44 C-21 48 7 54 28 44',.46,1.35)+light('M-111 68 C-86 51 -65 43 -42 47 C-21 51 7 57 28 47',.52,1.1)+
    crease('M-105 111 C-83 128 -49 126 -21 111 C-2 100 19 86 43 79',.61,1.55)+light('M-104 114 C-81 131 -49 129 -19 114 C0 103 20 89 43 82',.44,1)+
    crease('M47 54 C26 76 17 107 21 135 C26 163 43 188 63 207',.62,1.55)+light('M50 55 C29 77 20 107 24 135 C29 162 44 185 66 205',.42,1.2)+
    crease('M-77 132 Q-50 150 -39 181 M-20 87 Q-33 104 -35 120 M-64 61 Q-58 72 -55 83 M-3 53 Q8 64 11 73',.29,.85)+
    crease('M78 83 Q53 103 49 127 M88 95 Q68 104 61 119 M79 157 Q66 173 68 188 M-99 129 Q-91 151 -73 164',.32,.9)+
    crease('M-64 217 Q-31 228 2 223 M-52 230 Q-12 242 31 231 M-44 245 Q0 255 43 244 M20 218 Q48 221 76 212',.42,1.2)+
    light('M-53 233 Q-10 245 30 234 M-40 248 Q0 258 42 247',.4,1)+
    p('M-52 196 Q-41 223 -45 284 L-21 284 Q-27 228 -37 203Z','#fbd3b2','none',1,.15)+
    p('M22 208 Q33 248 30 286 L40 286 Q44 244 30 210Z','#9b6b60','none',1,.13);
  function finger(b,c,i){
    const w=b.width/2,L=b.length;
    // The projected proximal phalanx stays long enough to preserve its connection.
    // The distal pad moves toward the palm and remains the same width throughout flexion.
    const top=-L*(1-.82*curve(c));
    const dx=Math.sin(b.splay)*L*(1-c*.77);
    const y0=31;
    const d='M'+q(-w*.95)+' '+y0+
      ' C'+q(-w*1.04)+' '+q(top*.30)+' '+q(dx-w*1.02)+' '+q(top*.67)+' '+q(dx-w*.75)+' '+q(top+12)+
      ' C'+q(dx-w*.53)+' '+q(top-3)+' '+q(dx+w*.50)+' '+q(top-4)+' '+q(dx+w*.76)+' '+q(top+12)+
      ' C'+q(dx+w*1.01)+' '+q(top*.68)+' '+q(w*1.01)+' '+q(top*.31)+' '+q(w*.95)+' '+y0+' Z';
    let back=skin(d);
    const k1=top*.63,k2=top*.31;
    const a=1-c*.76;
    back+=light('M'+q(dx-w*.39)+' '+q(top+10)+' Q'+q(dx-w*.55)+' '+q(top*.72)+' '+q(-w*.32)+' '+q(top*.18),.64*a,1.45);
    for(const [y,s] of [[k1,.8],[k2,1]]){
      const kx=dx*(y/top);
      back+=crease('M'+q(kx-w*.77)+' '+q(y)+' Q'+q(kx)+' '+q(y+4*s)+' '+q(kx+w*.74)+' '+q(y-1),.59*a,1.05);
      back+=light('M'+q(kx-w*.63)+' '+q(y+2.6)+' Q'+q(kx)+' '+q(y+6*s)+' '+q(kx+w*.56)+' '+q(y+2),.55*a,.85);
      back+=crease('M'+q(kx-w*.59)+' '+q(y+6)+' Q'+q(kx)+' '+q(y+8)+' '+q(kx+w*.44)+' '+q(y+5),.30*a,.75);
    }
    back+=p('M'+q(dx-w*.66)+' '+q(top+17)+' Q'+q(dx-w*.78)+' '+q(top+5)+' '+q(dx-w*.24)+' '+q(top+3)+' Q'+q(dx+w*.15)+' '+q(top)+' '+q(dx+w*.56)+' '+q(top+10)+' Q'+q(dx)+' '+q(top+5)+' '+q(dx-w*.66)+' '+q(top+17)+'Z','#ffe8cb','none',1,.25*a);
    // Fine natural fingerprint arcs, confined to the fingertip.
    for(let n=0;n<6;n++){const yy=top+13+n*2.7;back+=crease('M'+q(dx-w*.43+n*.22)+' '+q(yy)+' Q'+q(dx)+' '+q(yy-3.1)+' '+q(dx+w*.41-n*.20)+' '+q(yy+1),.16*a,.42)}
    let front='';
    if(c>.12){
      const t=curve(Math.min(1,(c-.12)/.88));
      const y1=top+Math.min(17,10+c*7),bottom=mix(top+28,49+(i===0?8:0),t);
      const mid=(y1+bottom)*.53;
      const fw=w*(.78+.18*t),fx=dx*.49;
      const pad='M'+q(fx-fw*.88)+' '+q(y1)+' C'+q(fx-fw*1.10)+' '+q(mid-3)+' '+q(fx-fw*1.09)+' '+q(bottom-9)+' '+q(fx-fw*.72)+' '+q(bottom-3)+' Q'+q(fx)+' '+q(bottom+7)+' '+q(fx+fw*.72)+' '+q(bottom-3)+' C'+q(fx+fw*1.07)+' '+q(bottom-10)+' '+q(fx+fw*1.05)+' '+q(mid-4)+' '+q(fx+fw*.86)+' '+q(y1)+' Q'+q(fx)+' '+q(y1-9)+' '+q(fx-fw*.88)+' '+q(y1)+'Z';
      let v=e(fx,bottom-5,fw*1.14,10+t*3,'url(#fruit-contact)',.46*t)+skin(pad,'url(#fruit-pad)');
      const py=y1+(bottom-y1)*.39;
      v+=crease('M'+q(fx-fw*.75)+' '+q(py)+' Q'+q(fx)+' '+q(py-3.5)+' '+q(fx+fw*.70)+' '+q(py+.5),.64,1.1);
      v+=light('M'+q(fx-fw*.65)+' '+q(py+2)+' Q'+q(fx)+' '+q(py-.5)+' '+q(fx+fw*.6)+' '+q(py+2),.48,.9);
      // A nail is seen only on the turned-over distal phalanx.
      const nw=fw*.68,nh=Math.min(23,Math.max(9,(bottom-y1)*.39)),ny=bottom-nh-3;
      const nail='M'+q(fx-nw)+' '+q(ny+4)+' Q'+q(fx-nw*.75)+' '+q(ny-3)+' '+q(fx)+' '+q(ny-3)+' Q'+q(fx+nw*.79)+' '+q(ny-3)+' '+q(fx+nw)+' '+q(ny+4)+' L'+q(fx+nw*.88)+' '+q(bottom-7)+' Q'+q(fx)+' '+q(bottom-1)+' '+q(fx-nw*.88)+' '+q(bottom-7)+'Z';
      v+=p(nail,'url(#fruit-nail)','#b17c6d',.56,.94)+light('M'+q(fx-nw*.68)+' '+q(bottom-8)+' Q'+q(fx)+' '+q(bottom-3)+' '+q(fx+nw*.68)+' '+q(bottom-8),.9,1.4)+light('M'+q(fx-nw*.65)+' '+q(ny+4)+' Q'+q(fx-nw*.7)+' '+q(ny+9)+' '+q(fx-nw*.5)+' '+q(bottom-9),.48,.65);
      front='<g opacity="'+q(t)+'">'+v+'</g>';
    }
    return [svgGroup(b.x,b.y,0,back),svgGroup(b.x,b.y,0,front)];
  }
  // The thumb is part of the thenar eminence, with a continuous web and
  // a separate distal joint. Interpolate corresponding Bézier control points.
  const thumbOpen=[76,145, 83,112,86,87,104,61, 119,39,132,17,144,8, 155,-1,167,2,170,13, 174,25,159,44,148,60, 137,77,133,98,124,121, 113,146,101,161,88,174, 76,176,69,166,76,145];
  const thumbClosed=[76,145, 82,120,89,101,78,83, 67,68,43,58,25,56, 13,54,4,62,7,73, 10,85,27,89,42,96, 59,105,66,119,67,140, 67,156,78,169,88,174, 76,176,69,166,76,145];
  function makeThumb(c){
    const t=curve(c),v=thumbOpen.map((a,i)=>q(mix(a,thumbClosed[i],t)));
    const d='M'+v.slice(0,2).join(' ')+' '+Array.from({length:7},(_,i)=>'C'+v.slice(2+6*i,8+6*i).join(' ')).join(' ')+'Z';
    let s=skin(d,'url(#fruit-thumb)');
    const a=mix(138,24,t),b=mix(56,83,t);
    s+=crease('M'+q(a-9)+' '+q(b-3)+' Q'+q(a+1)+' '+q(b+1)+' '+q(a+9)+' '+q(b+8),.56,1.15)+light('M'+q(a-8)+' '+q(b-1)+' Q'+q(a+1)+' '+q(b+3)+' '+q(a+8)+' '+q(b+10),.5,.9);
    s+=crease('M76 146 Q81 127 86 121',.42,1.05)+light('M78 145 Q85 128 89 122',.42,.85);
    if(c>.22){let nt=curve((c-.22)/.78);s+='<g opacity="'+q(nt)+'" transform="translate('+q(mix(154,18,t))+' '+q(mix(20,68,t))+') rotate('+q(mix(34,-72,t))+')">'+p('M-9 -10 Q0 -15 9 -10 L10 8 Q0 13 -10 8Z','url(#fruit-nail)','#ae766c',.68)+light('M-7 7 Q0 10 7 7',.92,1.35)+'</g>'}
    return s;
  }
  function gripOverlay(amount,name){
    if(amount<=0)return '';
    const fit=fruitFit[name]||[1.4,0,0,0],lean=fit[3];
    // These visible distal pads overlap their continuous proximal fingers,
    // emerging from the left silhouette; the thumb is rooted in the palm.
    const narrow=['banana','lemon','watermelon'].includes(name);
    const l=narrow?10:0;
    const right=narrow?-8:0;
    let s='<g opacity="'+q(amount)+'" filter="url(#fruit-grip-shadow)">';
    const pads=[
      {x:-117+l,y:23,w:35,h:57,a:39},
      {x:-112+l,y:56,w:38,h:59,a:49},
      {x:-103+l,y:90,w:37,h:54,a:53},
      {x:-87+l,y:122,w:32,h:42,a:56}
    ];
    for(const [i,b] of pads.entries()){
      const w=b.w/2,h=b.h;
      const d='M'+q(-w)+' 20 C'+q(-w-3)+' 4 '+q(-w-2)+' '+q(-h*.60)+' '+q(-w*.75)+' '+q(-h+9)+' Q0 '+q(-h-5)+' '+q(w*.76)+' '+q(-h+9)+' C'+q(w+3)+' '+q(-h*.58)+' '+q(w+1)+' 4 '+q(w)+' 20 Q0 31 '+q(-w)+' 20Z';
      let detail=skin(d,'url(#fruit-pad)')+crease('M'+q(-w*.76)+' -4 Q0 -9 '+q(w*.71)+' -3',.48,.95)+light('M'+q(-w*.64)+' -2 Q0 -6 '+q(w*.62)+' 0',.5,.8);
      for(let j=0;j<5;j++)detail+=crease('M'+q(-w*.46+j*.15)+' '+q(-h+16+j*2.5)+' Q0 '+q(-h+12+j*2.5)+' '+q(w*.44-j*.15)+' '+q(-h+16+j*2.5),.18,.4);
      s+=svgGroup(b.x,b.y,b.a,detail);
    }
    const tx=right+lean;
    const gd='M79 180 C94 166 105 145 113 125 C123 100 113 82 97 67 C82 53 62 38 47 36 C33 34 25 43 28 55 C30 66 43 75 56 85 C70 97 77 110 74 130 C70 146 67 162 79 180Z';
    let th=skin(gd,'url(#fruit-thumb)')+p('M34 42 C41 36 49 37 58 44 L52 59 C42 63 33 55 34 42Z','url(#fruit-nail)','#ad7569',.7)+light('M36 44 Q43 39 52 43',.8,.85)+crease('M59 72 Q72 69 83 77 M63 78 Q73 76 82 82 M85 105 Q96 110 101 119 M80 148 Q84 154 86 157',.51,1.02)+light('M60 74 Q73 72 82 79 M86 107 Q97 112 100 121',.47,.85);
    s+=svgGroup(tx,0,0,th);
    return s+'</g>';
  }
  let paintedFold=null, paintedGrip=-1, paintedFruit=null;
  function render(){
    hand.setAttribute('transform','translate('+q(state.x)+' '+q(state.y)+') rotate('+q(state.angle)+') scale('+state.scale+')');
    const key=state.fold.map(q).join(',');
    if(key!==paintedFold){
      const pieces=bones.map((b,i)=>finger(b,state.fold[i],i));
      fingers.innerHTML=pieces.map(p=>p[0]).join('');
      folded.innerHTML=pieces.map(p=>p[1]).join('');
      thumb.innerHTML=makeThumb(state.fold[4]);
      paintedFold=key;
    }
    if(state.grip===paintedGrip&&graspName===paintedFruit)return;
    paintedGrip=state.grip;paintedFruit=graspName;
    thumb.setAttribute('opacity',q(1-state.grip));
    grip.innerHTML=gripOverlay(state.grip,graspName);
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
    held.innerHTML=`<g transform="translate(${x} ${y+17}) scale(${size*1.065}) translate(-100 -100)">${drawFruit(name)}</g>`;
  }
  async function toss() {
    const current=fruit;
    if(!current)return;
    await move({x:1510,y:660,angle:8},220);
    const [size,localX,localY]=fruitFit[current];
    const a=state.angle*Math.PI/180, lx=localX*state.scale,ly=(localY+17)*state.scale;
    const launch={x:state.x+lx*Math.cos(a)-ly*Math.sin(a),y:state.y+lx*Math.sin(a)+ly*Math.cos(a),angle:state.angle,scale:size*1.065*state.scale};
    held.innerHTML='';fruit=null;
    flying.innerHTML=drawFruit(current);
    await Promise.all([
      move({...neutral,angle:-29,grip:0,fold:poseMap[4]},390),
      animate(980,t=>{
        const x=mix(launch.x,-200,t);
        const y=mix(launch.y,450,t)-Math.sin(t*Math.PI)*250;
        flying.setAttribute('transform',`translate(${x} ${y}) rotate(${mix(launch.angle,-140,t)}) scale(${mix(launch.scale,1.2,t)}) translate(-100 -100)`);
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
