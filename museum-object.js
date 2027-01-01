/* Original geometric learning model, not a museum object scan. Canvas2D, no dependencies. */
(function(root){
'use strict';
const TAU=Math.PI*2,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),mod=(v,m)=>((v%m)+m)%m;
const profile=[[-1.22,.35],[-1.19,.38],[-1.13,.38],[-1.07,.43],[-.92,.50],[-.73,.64],[-.48,.72],[-.22,.76],[.04,.73],[.30,.64],[.53,.49],[.70,.34],[.82,.29],[.96,.30],[1.12,.40],[1.17,.42],[1.22,.40]];
const yMin=profile[0][0],yMax=profile[profile.length-1][0];
function radius(y){
  y=clamp(y,yMin,yMax);
  let j=0;while(j<profile.length-2&&y>profile[j+1][0])j++;
  const a=profile[j],b=profile[j+1],p=profile[Math.max(j-1,0)],q=profile[Math.min(j+2,profile.length-1)];
  const h=b[0]-a[0],t=(y-a[0])/h;
  const m0=(b[1]-p[1])/(b[0]-p[0]),m1=(q[1]-a[1])/(q[0]-a[0]);
  return (2*t*t*t-3*t*t+1)*a[1]+(t*t*t-2*t*t+t)*h*m0+(-2*t*t*t+3*t*t)*b[1]+(t*t*t-t*t)*h*m1;
}
function slope(y){return (radius(y+.002)-radius(y-.002))/.004}
function p3(y,t,offset=0){let r=radius(y)+offset;return [r*Math.cos(t),y,r*Math.sin(t)]}
function n3(y,t){let dr=slope(y),k=Math.hypot(1,dr);return [Math.cos(t)/k,-dr/k,Math.sin(t)/k]}
function getTransform(yaw,pitch){
 const a=Math.cos(yaw),b=Math.sin(yaw),c=Math.cos(pitch),d=Math.sin(pitch);
 return p=>{let x=p[0]*a+p[2]*b,z=-p[0]*b+p[2]*a;return [x,p[1]*c-z*d,p[1]*d+z*c]};
}
const rings=68,segments=72;
const bands=[[-1.11,.017],[-1.045,.012],[-.83,.012],[-.77,.017],[.46,.019],[.51,.011],[.61,.013],[.80,.013],[1.07,.015],[1.13,.016]];
const geometry=[];
function ringMesh(levels,inside=false){
 for(let j=0;j<levels.length-1;j++){
  let a=levels[j],b=levels[j+1],cy=(a[0]+b[0])*.5,dr=(b[1]-a[1])/(b[0]-a[0]||.00001),k=Math.hypot(1,dr),sign=inside?-1:1;
  for(let i=0;i<segments;i++){
    let t=i*TAU/segments,u=(i+1)*TAU/segments,m=(t+u)*.5,cc=Math.cos(m),ss=Math.sin(m);
    const points=[[a[1]*Math.cos(t),a[0],a[1]*Math.sin(t)],[a[1]*Math.cos(u),a[0],a[1]*Math.sin(u)],[b[1]*Math.cos(u),b[0],b[1]*Math.sin(u)],[b[1]*Math.cos(t),b[0],b[1]*Math.sin(t)]];
    geometry.push({points,normal:[sign*cc/k,-sign*dr/k,sign*ss/k],kind:inside?'inside':'outer',cy,angle:m});
  }
 }
}
{const yy=Array.from({length:rings+1},(_,i)=>yMin+(yMax-yMin)*i/rings);for(const [y,w] of bands)yy.push(y-w,y+w);const levels=[...new Set(yy.map(v=>Number(v.toFixed(8))))].sort((a,b)=>a-b).map(y=>[y,radius(y)]);ringMesh(levels);}
ringMesh([[.54,.20],[.70,.25],[.83,.235],[.98,.248],[1.12,.338],[1.22,.345]],true);
function cap(y,a,b,ny,kind){
 for(let i=0;i<segments;i++){
  const t=i*TAU/segments,u=(i+1)*TAU/segments;
  geometry.push({points:[[a*Math.cos(t),y,a*Math.sin(t)],[b*Math.cos(t),y,b*Math.sin(t)],[b*Math.cos(u),y,b*Math.sin(u)],[a*Math.cos(u),y,a*Math.sin(u)]],normal:[0,ny,0],kind,cy:y,angle:(t+u)*.5});
 }
}
cap(1.22,.345,.40,1,'rim');cap(.54,0,.20,1,'inside-bottom');cap(-1.22,0,.35,-1,'base');
const ornaments=[];
function track(y,t,pts,width=1.2){ornaments.push({pts:pts.map(([u,v])=>p3(y+v,t+u,.004)),normals:pts.map(([u,v])=>n3(y+v,t+u)),width})}
function smoothTrack(y,t,pts,width=1.2){
 const samples=[];
 for(let i=0;i<pts.length-1;i++){
  const a=pts[Math.max(i-1,0)],b=pts[i],c=pts[i+1],d=pts[Math.min(i+2,pts.length-1)];
  for(let j=0;j<8;j++){
   const u=j/8,u2=u*u,u3=u2*u;
   samples.push([0,1].map(k=>.5*((2*b[k])+(-a[k]+c[k])*u+(2*a[k]-5*b[k]+4*c[k]-d[k])*u2+(-a[k]+3*b[k]-3*c[k]+d[k])*u3)));
  }
 }
 samples.push(pts[pts.length-1]);track(y,t,samples,width);
}
function circle(steps,f){return Array.from({length:steps+1},(_,i)=>f(i*TAU/steps))}
for(let k=0;k<6;k++){
 const t=k*TAU/6+.15;
 track(-.13,t,circle(64,a=>{let r=.080+.067*Math.cos(7*a);return [.99*r*Math.cos(a),1.18*r*Math.sin(a)]}),2.0);
 track(-.13,t,circle(32,a=>[.035*Math.cos(a),.05*Math.sin(a)]),1.6);
 smoothTrack(-.13,t,[[-.02,-.04],[-.13,-.20],[-.25,-.24],[-.31,-.37],[-.18,-.45],[-.02,-.41],[.03,-.27],[.19,-.18],[.30,-.19]],1.65);
 smoothTrack(-.13,t,[[-.13,-.20],[-.25,-.10],[-.34,-.15],[-.24,-.24],[-.13,-.20]],1.25);
 smoothTrack(-.13,t,[[.18,-.18],[.25,-.08],[.35,-.12],[.30,-.20],[.18,-.18]],1.25);
 smoothTrack(.34,t,[[-.44,-.03],[-.31,.07],[-.20,-.02],[-.06,.09],[.08,-.02],[.22,.07],[.36,-.03]],1.55);
}
for(let k=0;k<12;k++){
 const t=k*TAU/12;
 smoothTrack(.96,t,[[-.13,-.09],[0,.08],[.13,-.09],[0,-.045],[-.13,-.09]],1.15);
 smoothTrack(-.88,t,[[-.14,.025],[0,-.06],[.14,.025]],1.35);
}
function colorFor(face,n){
 let base;
 if(face.kind==='inside'||face.kind==='inside-bottom')base=[151,159,148];
 else if(face.kind==='base')base=[204,199,181];
 else if(face.kind==='rim')base=[231,233,218];
 else {
   const blue=bands.some(([y,w])=>Math.abs(face.cy-y)<w);
   base=blue?[38,77,118]:[234,232,217];
 }
 const light=Math.max(0,n[0]*-.49+n[1]*.66+n[2]*.57);
 const soft=Math.max(0,n[0]*.6+n[2]*.8);
 const sheen=Math.pow(Math.max(0,n[0]*-.30+n[1]*.34+n[2]*.89),24)*.13;
 const f=.58+.39*light+.08*soft;
 const rgb=base.map(x=>Math.round(clamp(x*f+255*sheen,0,255)));
 return 'rgb('+rgb.join(',')+')';
}
function polygon(ctx,verts,fill){ctx.beginPath();ctx.moveTo(verts[0][0],verts[0][1]);for(let i=1;i<verts.length;i++)ctx.lineTo(verts[i][0],verts[i][1]);ctx.closePath();ctx.fillStyle=fill;ctx.strokeStyle=fill;ctx.lineWidth=.48;ctx.fill();ctx.stroke();}
function render(ctx,w,h,state){
 const transform=getTransform(state.yaw,state.pitch);
 const scale=Math.min(w/2.72,h/3.35)*state.zoom;
 const proj=p=>[w*.5+p[0]*scale,h*.48-p[1]*scale,p[2]];
 const bg=ctx.createLinearGradient(0,0,w,h);bg.addColorStop(0,'#1f4743');bg.addColorStop(.65,'#183633');bg.addColorStop(1,'#102b2d');ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);
 ctx.save();
 ctx.strokeStyle='#839c83';ctx.globalAlpha=.12;ctx.lineWidth=.8;
 const r=Math.min(w,h)*.35;ctx.beginPath();ctx.arc(w*.5,h*.48,r,0,TAU);ctx.stroke();ctx.beginPath();ctx.arc(w*.5,h*.48,r*1.13,0,TAU);ctx.stroke();
 ctx.globalAlpha=1;
 const shadow=ctx.createRadialGradient(w*.5,h*.88,0,w*.5,h*.88,w*.35);shadow.addColorStop(0,'rgba(0,0,0,.48)');shadow.addColorStop(1,'rgba(0,0,0,0)');
 ctx.save();ctx.translate(w*.5,h*.88);ctx.scale(1,.22);ctx.translate(-w*.5,-h*.88);ctx.fillStyle=shadow;ctx.fillRect(0,0,w,h);ctx.restore();
 const faces=[];
 for(const face of geometry){
  const n=transform(face.normal);if(n[2]<-.015)continue;
  const v=face.points.map(p=>proj(transform(p))),depth=v.reduce((s,p)=>s+p[2],0)/v.length;
  faces.push({v,depth,fill:colorFor(face,n)});
 }
 faces.sort((a,b)=>a.depth-b.depth);
 for(const f of faces)polygon(ctx,f.v,f.fill);
 ctx.lineCap='round';ctx.lineJoin='round';
 for(const o of ornaments){
  ctx.beginPath();
  let open=false;
  for(let i=0;i<o.pts.length;i++){
   const n=transform(o.normals[i]),p=proj(transform(o.pts[i]));
   if(n[2]<.075){open=false;continue;}
   if(!open){ctx.moveTo(p[0],p[1]);open=true}else ctx.lineTo(p[0],p[1]);
  }
  ctx.strokeStyle='rgba(28,64,111,.85)';ctx.lineWidth=o.width*Math.max(.6,Math.min(1.7,scale/105));ctx.stroke();
 }
 ctx.restore();
}
function defaultState(){return {yaw:.13,pitch:.10,zoom:.98,view:'front'} }
function mutate(s,action){
 switch(action){
 case 'left':s.yaw-=.30;s.view='free';break;
 case 'right':s.yaw+=.30;s.view='free';break;
 case 'plus':s.zoom=clamp(s.zoom+.12,.76,1.55);break;
 case 'minus':s.zoom=clamp(s.zoom-.12,.76,1.55);break;
 case 'mouth':s.pitch=1.03;s.zoom=1.04;s.view='mouth';break;
 case 'base':s.pitch=-1.03;s.zoom=1.04;s.view='base';break;
 case 'front':return Object.assign(s,defaultState());
 }
 s.yaw=mod(s.yaw,TAU);
 return s;
}
const questions=[
 {q:'What colour is the decoration?',zh:'转动花瓶，仔细看装饰是什么颜色。',a:['Blue.','Red.','Green.'],correct:0,yes:'The decoration is blue. 装饰是蓝色的。',retry:'再观察瓶身的花纹，试着说颜色。'},
 {q:'Is the neck narrower than the body?',zh:'找到瓶颈，再比较瓶身，哪个更窄？',a:['Yes, it is.','No, it isn’t.'],correct:0,yes:'The neck is narrower than the body. 瓶颈比瓶身窄。',retry:'观察中间鼓起的瓶身和上方收窄的瓶颈。'}
];
function element(doc,tag,cls,text){const e=doc.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}
// Original schematic of a broken carved stela, deliberately not a facsimile.
function stonePanel(doc,onContinue){
 const section=element(doc,'section','eo-stone-panel');
 section.id='eo-stone-panel';section.hidden=true;
 const mark=(row,n,kind)=>{
  let s='';for(let i=0;i<n;i++){
   const x=99+i*7.2,y=row+(i%3)*.7;
   const shape=kind===0?['m0 5v-5h4v5','m0 5q5 -7 5 0m-5 -3h5','m0 0v5l4 -2','m0 1l5 3m-5 0l5 -3'][i%4]:kind===1?['m0 4q1 -7 5 -2l-2 3','m0 1q4 -3 5 3','m0 4l3 -3l3 2','m0 1h5l-2 4'][i%4]:['m0 5l2.5 -5l2.5 5m-4 -2h3','m0 0v5m0 -5h5m-5 2h4m-4 3h5','m0 0l5 5m0 -5l-5 5','m0 5v-5h4v3h-4'][i%4];
   s+='<path d="M'+x+' '+y+shape+'"/>';
  }return s;
 };
 const rows=(start,count,kind)=>Array.from({length:count},(_,i)=>mark(start+i*9,kind===0?(i<2?12+i*3:23):23,kind)).join('');
 section.innerHTML='<div class="eo-stone-heading"><span>OBJECT 02 · ROOM 4</span><h4>Rosetta Stone · 罗塞塔石碑</h4><p>同一个古代法令，写成三种文字。直接点击石碑上方、中部、下方的文字区域，找出解读线索；也可使用下面的三个按钮。</p></div><div class="eo-stone-stage"><svg viewBox="0 0 365 315" role="img" aria-label="原创石碑示意：上方象形文字、中部世俗体、下方古希腊文的三个区域。非真实铭文。"><defs><linearGradient id="eoStoneFill" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#57605d"/><stop offset=".5" stop-color="#333f3e"/><stop offset="1" stop-color="#293333"/></linearGradient><linearGradient id="eoStoneSide"><stop stop-color="#192928"/><stop offset="1" stop-color="#4a5652"/></linearGradient></defs><ellipse cx="183" cy="293" rx="121" ry="10" fill="#091c1c" opacity=".65"/><path d="M75 280L64 109 92 84 116 31 142 39 157 23 176 52 229 64 253 95 290 112 286 280 263 290 94 290Z" fill="url(#eoStoneSide)" stroke="#67706b" stroke-width="2"/><path d="M81 277L74 110 101 86 125 37 145 46 160 29 181 57 233 70 249 98 279 115 275 277 259 282 100 284Z" fill="url(#eoStoneFill)" stroke="#9a9b88" stroke-width="1.2"/><g fill="none" stroke="#c0bca5" stroke-width="1.05" opacity=".7">'+rows(91,6,0)+rows(151,7,1)+rows(221,6,2)+'</g><g class="eo-stone-zones" fill="#e7c57d" stroke="#e7c57d" stroke-width="2"><rect data-zone="0" x="94" y="85" width="168" height="59" rx="5"/><rect data-zone="1" x="94" y="148" width="168" height="66" rx="5"/><rect data-zone="2" x="94" y="218" width="168" height="57" rx="5"/></g><g fill="#f2dba3" font-size="13" font-weight="700" text-anchor="middle"><circle data-stone-marker="0" cx="291" cy="124" r="13" fill="#68573b"/><text x="291" y="129">1</text><circle data-stone-marker="1" cx="291" cy="181" r="13" fill="#68573b"/><text x="291" y="186">2</text><circle data-stone-marker="2" cx="291" cy="246" r="13" fill="#68573b"/><text x="291" y="251">3</text></g><g class="eo-stone-hit-zones" aria-hidden="true"><rect data-stone-hit="0" x="90" y="85" width="218" height="60" rx="5"/><rect data-stone-hit="1" x="90" y="148" width="218" height="66" rx="5"/><rect data-stone-hit="2" x="90" y="218" width="218" height="60" rx="5"/></g></svg><small>点击 ① ② ③ 三处文字 · 铭文为抽象刻痕示意</small></div><div class="eo-stone-controls" role="group" aria-label="依次查看三种文字"></div><div class="eo-stone-reading" role="status" aria-live="polite"><b></b><p lang="en"></p><small></small></div><section class="eo-stone-challenge"><h4>What helped scholars read hieroglyphs?</h4><p>先找齐三种文字，再选择线索。</p><div class="eo-stone-answers" role="group" aria-label="选择英语回答"><button type="button" data-answer="false" disabled>Three different stories.</button><button type="button" data-answer="true" disabled>The same decree in three scripts.</button></div><p class="eo-stone-result" role="status" aria-live="polite"></p><button type="button" class="eo-stone-continue" hidden>继续：和博物馆工作人员对话 →</button></section><p class="eo-museum-caption">石碑年代为公元前196年，现藏大英博物馆。原作是三种文字版本的同一法令。此次观察不增加正式研学章。<a href="https://www.britishmuseum.org/sites/default/files/2024-06/Museum_explorers_Ancient_Egypt.pdf#page=9" target="_blank" rel="noopener noreferrer">馆方探索指南</a></p>';
 const scripts=[['Hieroglyphs · 象形文字','These are Egyptian hieroglyphs.','古埃及文字，包含图形符号，也能表示语音。'],['Demotic · 世俗体','This is another Egyptian script.','这是一种书写古埃及语的字体，形态更连贯。'],['Ancient Greek · 古希腊文','This is ancient Greek.','古希腊文是当时学者较熟悉的文字，可用于比较另外两种文字。']];
 const controls=section.querySelector('.eo-stone-controls'),reading=section.querySelector('.eo-stone-reading'),visited=new Set(),answers=[...section.querySelectorAll('[data-answer]')],result=section.querySelector('.eo-stone-result'),next=section.querySelector('.eo-stone-continue');
 function select(i,learn=true){
  if(learn)visited.add(i);
  controls.querySelectorAll('button').forEach((b,k)=>{b.setAttribute('aria-pressed',String(k===i));b.classList.toggle('is-seen',visited.has(k))});
  section.querySelectorAll('[data-zone],[data-stone-marker]').forEach(z=>{const k=Number(z.dataset.zone??z.dataset.stoneMarker);z.classList.toggle('is-active',k===i);z.classList.toggle('is-seen',visited.has(k))});
  reading.querySelector('b').textContent=scripts[i][0];reading.querySelector('p').textContent=scripts[i][1];reading.querySelector('small').textContent=scripts[i][2]+' · 已观察 '+visited.size+'/3';
  answers.forEach(b=>b.disabled=visited.size!==3);if(visited.size===3&&!result.textContent)result.textContent='三种文字已找到，试着用英语回答。';
 }
 scripts.forEach(([title],i)=>{const b=element(doc,'button',null,(i+1)+' · '+title.split(' · ')[0]);b.type='button';b.dataset.script=String(i);b.setAttribute('aria-pressed','false');b.addEventListener('click',()=>select(i));controls.append(b)});
 // Visual hit zones share exactly the same observation state as the keyboard-accessible buttons.
 section.querySelectorAll('[data-stone-hit]').forEach(z=>z.addEventListener('click',()=>{if(!section.hidden&&section.closest('details')?.open)select(Number(z.dataset.stoneHit));}));
 answers.forEach(b=>{b.setAttribute('aria-pressed','false');b.onclick=()=>{const correct=b.dataset.answer==='true';answers.forEach(v=>v.setAttribute('aria-pressed',String(v===b)));result.textContent=correct?'✓ The same message helped scholars compare the scripts. 同一法令的三个版本帮助学者比对文字。':'Try again. 看看它们是否表达同一个法令。';result.dataset.correct=String(correct);next.hidden=!correct||typeof onContinue!=='function';}});
 next.onclick=()=>{if(typeof onContinue==='function')onContinue()};select(0,false);return section;
}

function mount(host,onContinue){
 if(!host||host.querySelector('[data-eo-museum-lab]'))return null;
 const doc=host.ownerDocument,win=doc.defaultView||root,details=element(doc,'details','eo-museum-lab');details.setAttribute('data-eo-museum-lab','');
 details.innerHTML='<summary><span class="eo-museum-icon" aria-hidden="true"><svg viewBox="0 0 32 42" fill="none"><path d="M12 4h8l-2 7q9 9 9 17 0 10-11 10T5 28q0-8 9-17z" fill="#eee6cd" stroke="#bdd2c6" stroke-width="1.2"/><path d="M8 27q8-8 16 0m-10-9q-5-3 0-5m1 17q-3-4 0-5t4 5m-7 4h8" stroke="#356287" stroke-width="1.6" stroke-linecap="round"/></svg></span><span class="eo-museum-title"><b>博物馆 · 指尖展品观察台</b><small>旋转青花瓷 · 探索罗塞塔石碑 · 用英语表达</small></span><span class="eo-museum-chevron" aria-hidden="true">›</span></summary><div class="eo-museum-content"><figure class="eo-museum-stage"><canvas tabindex="0" role="img" aria-label="原创蓝白瓷瓶学习模型。单指拖动旋转，双指缩放，也可使用下方按钮。"></canvas><div class="eo-museum-stage-title">EARTH ONLINE · OBJECT 01</div><div class="eo-museum-stage-label"><span>Blue &amp; White</span><br>Porcelain study model</div><div class="eo-museum-scale">100%</div><p class="eo-museum-fallback" hidden>此设备无法开启画布。仍可练习：装饰是蓝色的，瓶颈比瓶身窄。</p></figure><p class="eo-museum-hint">单指拖动旋转，双指捏合缩放；也可用按钮查看瓶口与器底。在展品外滑动页面。</p><div class="eo-museum-buttons" role="group" aria-label="展品控制"></div><div class="eo-museum-views" role="group" aria-label="观察角度"></div><p class="eo-museum-caption">学习用原创示意模型，非馆藏实物扫描，不代表具体年代、来源或鉴定结果。本观察不新增研学章。</p><section class="eo-museum-observe" aria-label="两道英语观察题"><div class="eo-museum-observe-heading"><small class="eo-museum-step"></small><h4 class="eo-museum-question"></h4><p class="eo-museum-zh"></p></div><div class="eo-museum-choice" role="group" aria-label="选择英语回答"></div><div class="eo-museum-answer" role="status" aria-live="polite"></div><div class="eo-museum-recap" hidden><small>YOUR MUSEUM NOTES</small><p lang="en">The decoration is blue.<br>The neck is narrower than the body.</p><p>试着用这两句向同伴描述展品。</p><button type="button" class="eo-museum-conversation">继续：和博物馆工作人员对话 →</button><span class="eo-museum-conversation-note">回到原有 4 轮情景对话，不新增研学章。</span></div><button type="button" class="eo-museum-next" disabled>下一项观察</button></section></div>';
 const canvas=details.querySelector('canvas'),controls=details.querySelector('.eo-museum-buttons'),views=details.querySelector('.eo-museum-views'),scale=details.querySelector('.eo-museum-scale'),fallback=details.querySelector('.eo-museum-fallback');
 let state=defaultState(),ctx=null,queued=false,frameW=0,frameH=0;
 const pointers=new Map();let pinch=null;
 const active=()=>details.isConnected&&details.open&&!canvas.closest('[hidden],[inert]');
 function clearGesture(){const ids=[...pointers.keys()];pointers.clear();pinch=null;for(const id of ids){try{if(canvas.hasPointerCapture(id))canvas.releasePointerCapture(id)}catch{}}}
 function distance(){const [a,b]=pointers.values();return a&&b?Math.hypot(a.x-b.x,a.y-b.y):0;}
 function beginPinch(){pinch={distance:Math.max(8,distance()),zoom:state.zoom};}
 function apply(action){clearGesture();mutate(state,action);drawSoon();updateButtons()}
 function updateButtons(){scale.textContent=Math.round(state.zoom/.98*100)+'%';for(const b of views.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.dataset.view===state.view));controls.querySelector('[data-act="minus"]').disabled=state.zoom<=.76001;controls.querySelector('[data-act="plus"]').disabled=state.zoom>=1.54999;}
 function redraw(){queued=false;if(!active()||!ctx)return;const box=canvas.getBoundingClientRect(),w=Math.round(box.width),h=Math.round(box.height);if(!w||!h)return;const dpr=Math.min(2,win.devicePixelRatio||1);if(frameW!==w||frameH!==h||canvas.width!==Math.round(w*dpr)){canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);frameW=w;frameH=h;}ctx.setTransform(dpr,0,0,dpr,0,0);render(ctx,w,h,state)}
 function drawSoon(){if(queued||!details.open)return;queued=true;(win.requestAnimationFrame||function(fn){return win.setTimeout(fn,16)}).call(win,redraw)}
 function btn(host,label,aria,act,isView){const b=element(doc,'button',null,label);b.type='button';b.setAttribute('aria-label',aria);b.dataset[isView?'view':'act']=act;b.addEventListener('click',()=>apply(act));host.append(b);return b;}
 btn(controls,'↶','向左旋转','left');btn(controls,'↷','向右旋转','right');btn(controls,'−','缩小展品','minus');btn(controls,'＋','放大展品','plus');btn(controls,'⟲','重置展品视角','front');
 btn(views,'正面','观察展品正面','front',true);btn(views,'看瓶口','查看瓶口内部','mouth',true);btn(views,'看器底','查看器底','base',true);updateButtons();
 // Only two touch contacts may pinch; mouse/pen retain the original single-contact rotation.
 canvas.addEventListener('pointerdown',e=>{
  if(!active()||e.button>0||pointers.has(e.pointerId)||pointers.size>=2)return;
  if(pointers.size&&(e.pointerType!=='touch'||[...pointers.values()].some(p=>p.type!=='touch')))return;
  pointers.set(e.pointerId,{x:e.clientX,y:e.clientY,type:e.pointerType});
  if(pointers.size===2)beginPinch();
  try{canvas.setPointerCapture(e.pointerId)}catch{}
  canvas.focus({preventScroll:true});e.preventDefault();e.stopPropagation();
 });
 canvas.addEventListener('pointermove',e=>{
  const point=pointers.get(e.pointerId);if(!point)return;
  if(!active()){clearGesture();return;}
  const dx=e.clientX-point.x,dy=e.clientY-point.y;point.x=e.clientX;point.y=e.clientY;
  if(pointers.size===2&&pinch){state.zoom=clamp(pinch.zoom*Math.max(8,distance())/pinch.distance,.76,1.55);}
  else if(dx||dy){state.yaw=mod(state.yaw+dx*.010,TAU);state.pitch=clamp(state.pitch-dy*.008,-1.32,1.32);state.view='free';}
  drawSoon();updateButtons();e.preventDefault();e.stopPropagation();
 });
 function release(e){if(!pointers.has(e.pointerId))return;pointers.delete(e.pointerId);pinch=null;e.stopPropagation();}
 canvas.addEventListener('pointerup',release);canvas.addEventListener('pointercancel',release);canvas.addEventListener('lostpointercapture',release);
 canvas.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')apply('left');else if(e.key==='ArrowRight')apply('right');else if(e.key==='ArrowUp'||e.key==='ArrowDown'){state.pitch=clamp(state.pitch+(e.key==='ArrowUp'?.14:-.14),-1.32,1.32);state.view='free';drawSoon();updateButtons()}else if(e.key==='+'||e.key==='=')apply('plus');else if(e.key==='-')apply('minus');else if(e.key==='Home')apply('front');else return;e.preventDefault();e.stopPropagation()});
 let observed=false,ro=null,observer=null;
 if(win.MutationObserver){observer=new win.MutationObserver(()=>{if(!details.isConnected){ro?.disconnect();observer.disconnect();win.removeEventListener('resize',clearGesture);clearGesture();}else if(!active())clearGesture();});observer.observe(host,{childList:true});const sheet=host.closest('#lesson');if(sheet)observer.observe(sheet,{attributes:true,attributeFilter:['hidden']});}
 details.addEventListener('toggle',()=>{
  if(details.open){
   win.addEventListener('resize',clearGesture);
   if(!ctx){try{ctx=canvas.getContext('2d',{alpha:false})}catch{}if(!ctx){canvas.hidden=true;fallback.hidden=false;controls.hidden=true;views.hidden=true;return}}
   drawSoon();
   if(!observed&&win.ResizeObserver){ro=new win.ResizeObserver(()=>{if(!details.isConnected){ro.disconnect();return}const box=canvas.getBoundingClientRect();if(Math.round(box.width)!==frameW||Math.round(box.height)!==frameH)clearGesture();drawSoon()});ro.observe(canvas);observed=true}
  }else{win.removeEventListener('resize',clearGesture);clearGesture();if(ro){ro.disconnect();ro=null;observed=false;}}
 });
 // The scoped resize listener and observers detach when the lesson body is replaced.
 let step=0,correct=false;
 const qHead=details.querySelector('.eo-museum-question'),zh=details.querySelector('.eo-museum-zh'),stepEl=details.querySelector('.eo-museum-step'),choice=details.querySelector('.eo-museum-choice'),answer=details.querySelector('.eo-museum-answer'),next=details.querySelector('.eo-museum-next');
 const recap=details.querySelector('.eo-museum-recap'),conversation=details.querySelector('.eo-museum-conversation');
 const canContinue=typeof onContinue==='function';conversation.hidden=!canContinue;details.querySelector('.eo-museum-conversation-note').hidden=!canContinue;
 if(canContinue)conversation.addEventListener('click',()=>onContinue());
 function prompt(){
   recap.hidden=true;next.classList.remove('eo-museum-replay');
   const q=questions[step];correct=false;answer.dataset.correct='';answer.textContent='先观察，再说出你的答案。';next.disabled=true;next.textContent=step===questions.length-1?'完成观察':'下一项观察';stepEl.textContent='OBJECT OBSERVATION '+(step+1)+' / '+questions.length;qHead.textContent=q.q;zh.textContent=q.zh;choice.replaceChildren();
   for(let i=0;i<q.a.length;i++){
    const b=element(doc,'button',null,q.a[i]);b.type='button';b.setAttribute('aria-pressed','false');b.addEventListener('click',()=>{
     correct=i===q.correct;for(const bb of choice.querySelectorAll('button'))bb.setAttribute('aria-pressed',String(bb===b));answer.dataset.correct=String(correct);answer.textContent=correct?'✓ '+q.yes:'Try again. '+q.retry;next.disabled=!correct;
    });choice.append(b);
   }
 }
 next.addEventListener('click',()=>{if(next.dataset.done==='true'){next.dataset.done='false';step=0;prompt();apply('front');choice.querySelector('button')?.focus({preventScroll:true});return;}if(!correct)return;if(step<questions.length-1){step++;prompt();choice.querySelector('button')?.focus({preventScroll:true})}else{qHead.textContent='Well observed!';zh.textContent='你完成了两次展品观察。现在可以用英语问工作人员：Where is this vase from?';stepEl.textContent='OBJECT OBSERVATION · COMPLETE (OPTIONAL)';choice.replaceChildren();answer.textContent='观察 2/2 · 不影响正式 26 章进度。';answer.dataset.correct='true';recap.hidden=false;next.textContent='再观察一次';next.classList.add('eo-museum-replay');next.dataset.done='true';next.disabled=false;if(canContinue){conversation.focus({preventScroll:true});conversation.scrollIntoView({block:'nearest',behavior:'instant'})}}});
 prompt();
 const content=details.querySelector('.eo-museum-content'),vase=element(doc,'section','eo-museum-vase');
 vase.id='eo-museum-vase';while(content.firstChild)vase.append(content.firstChild);
 const stone=stonePanel(doc,onContinue),tabs=element(doc,'div','eo-museum-switch');
 tabs.setAttribute('role','group');tabs.setAttribute('aria-label','选择观察展品');
 for(const [i,label,panel] of [[0,'01 青花瓷',vase],[1,'02 罗塞塔石碑',stone]]){
  const b=element(doc,'button',null,label);b.type='button';b.dataset.object=String(i);b.setAttribute('aria-pressed',String(i===0));b.setAttribute('aria-controls',panel.id);b.onclick=()=>{clearGesture();vase.hidden=i!==0;stone.hidden=i!==1;tabs.querySelectorAll('button').forEach(t=>t.setAttribute('aria-pressed',String(t===b)));if(i===0)drawSoon();};tabs.append(b);
 }
 content.append(tabs,vase,stone);host.append(details);return {element:details};
}
const api={mount,render,defaultState,mutate,geometryStats:()=>({faces:geometry.length,ornaments:ornaments.length,profileMin:yMin,profileMax:yMax})};
if(typeof module==='object'&&module.exports)module.exports=api;else root.EarthMuseumObject=api;
})(typeof window==='undefined'?globalThis:window);
