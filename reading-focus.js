/* Earth Online optional reading-room focus pilot; not a formal lesson or stamp. */
(function(root){
'use strict';
const DURATION=600000, MAX_GAP=2000, STORAGE='earth-online-reading-focus-v1';
// The existing privacy action removes each of these local study keys; a saved reading count may be absent.
const CLEARED_STUDY_KEYS=new Set([STORAGE,'earth-online-uk-passport-v7-all','earth-online-learner-v7','earth-online-last-mission-v1']);
function createClock(){
 let state='ready',elapsed=0,last=null;
 const snapshot=()=>({state,elapsed,remaining:DURATION-elapsed});
 function start(now){
  if((state==='ready'||state==='paused')&&Number.isFinite(now)){state='running';last=now;}
  return snapshot();
 }
 function pause(){
  if(state==='running'){state='paused';last=null;}
  return snapshot();
 }
 function tick(now,visible=true){
  if(state!=='running')return snapshot();
  if(!visible||!Number.isFinite(now)||now<last||now-last>MAX_GAP)return pause();
  elapsed=Math.min(DURATION,elapsed+now-last);last=now;
  if(elapsed===DURATION){state='complete';last=null;}
  return snapshot();
 }
 function reset(){state='ready';elapsed=0;last=null;return snapshot();}
 return Object.freeze({start,pause,tick,reset,snapshot});
}
function storedCount(){
 try{const v=Number(root.localStorage.getItem(STORAGE)||0);return Number.isSafeInteger(v)&&v>=0&&v<=1000000?v:0;}catch{return 0;}
}
function saveCompletion(){
 try{const before=storedCount(),after=Math.min(1000000,before+1);root.localStorage.setItem(STORAGE,String(after));return after;}catch{return null;}
}
function mount(host,lesson,onStart){
 if(!host||!lesson||host.querySelector('.rowan-focus'))return;
 const doc=host.ownerDocument,clock=createClock();
 const card=doc.createElement('details');card.className='rowan-focus';
 card.innerHTML='<summary><span class="focus-head"><span class="focus-avatar" aria-hidden="true"></span><span class="focus-title"><span class="focus-kicker">ROWAN’S READING CORNER</span><strong>陪 Rowan 安静读十分钟</strong><small>可选 · 不影响研学章</small></span><span class="focus-chevron" aria-hidden="true"></span></span></summary><section class="focus-content"><p class="focus-quote" lang="en">Let’s read together.</p><p>挑一页英文书，或复习本场景的词汇。Rowan 陪你，安静读一会儿。</p><div class="focus-clock" aria-label="剩余时间" role="timer">10:00</div><div class="focus-actions"><button type="button" class="primary focus-start">开始 10 分钟</button><button type="button" class="secondary focus-reset" hidden>结束本次</button></div><p class="focus-status" role="status">只在当前页面可见时计时；切到后台自动暂停。</p><p class="focus-history"></p><p class="focus-note">仅保存本机完成的计时，不上传、不计研学章。</p></section>';
 // Reuse the original brand character already delivered with the home screen.
 // Rename SVG paint IDs and remove home-only motion classes, so neither copy interferes.
 const original=doc.querySelector('#homeGuide svg.rowan');
 if(original){
  const portrait=original.cloneNode(true),ids=new Map();
  for(const e of portrait.querySelectorAll('[id]')){const id=e.id,local='focus-portrait-'+id;ids.set(id,local);e.id=local;}
  for(const e of portrait.querySelectorAll('*')){
   e.removeAttribute('class');
   for(const att of [...e.attributes]){let v=att.value;for(const [id,local] of ids)v=v.replaceAll('url(#'+id+')','url(#'+local+')');if(v!==att.value)e.setAttribute(att.name,v);}
  }
  portrait.setAttribute('class','focus-rowan');card.querySelector('.focus-avatar').append(portrait);
 }else card.querySelector('.focus-avatar').hidden=true;
 const display=card.querySelector('.focus-clock'),btn=card.querySelector('.focus-start'),reset=card.querySelector('.focus-reset'),status=card.querySelector('.focus-status'),history=card.querySelector('.focus-history');
 let timer=null, destroyed=false,counted=false;
 const allowed=()=>card.isConnected&&!lesson.hidden&&card.open&&!doc.hidden;
 function updateHistory(count=storedCount()){history.textContent=count===null?'本次完成，但设备未能保存记录。':'本机已完成 '+count+' 次 · '+(count*10)+' 分钟计时';}
 function clearTimer(){if(timer!==null){root.clearInterval(timer);timer=null;}}
 function update(s,reason){
  const n=Math.ceil(s.remaining/1000),text=String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
  if(display.textContent!==text)display.textContent=text;
  btn.textContent={ready:'开始 10 分钟',running:'暂停计时',paused:'继续计时',complete:'再读十分钟'}[s.state];
  reset.hidden=s.state==='ready'||s.state==='complete';
  if(s.state!=='running')clearTimer();
  if(reason)status.textContent=reason;
  if(s.state==='complete'&&!counted){counted=true;updateHistory(saveCompletion());status.textContent='Well done! 十分钟计时已完成。休息一下吧。';}
 }
 function pause(reason){if(clock.snapshot().state==='running')update(clock.pause(),reason);}
 function tick(){
  if(destroyed)return;
  if(!allowed()){pause('已暂停，回到阅览室后点击继续。');return;}
  const s=clock.tick(root.performance.now());
  update(s,s.state==='paused'?'页面长时间未响应，已暂停；点击继续。':null);
 }
 btn.addEventListener('click',()=>{
  if(!allowed())return;
  if(clock.snapshot().state==='running'){pause('已暂停，准备好后继续。');return;}
  if(clock.snapshot().state==='complete'){clock.reset();counted=false;}
  try{onStart?.();}catch{}
  update(clock.start(root.performance.now()),'Take your time. 安静读一会儿。');
  clearTimer();timer=root.setInterval(tick,250);
 });
 reset.addEventListener('click',()=>{clearTimer();counted=false;update(clock.reset(),'本次计时已结束，未完成的时长不计入记录。');btn.focus();});
 // React to a real same-origin storage event. Do not resurrect pre-clear timers or records.
 const storage=e=>{
  if(destroyed||!card.isConnected)return;
  try{if(e.storageArea!==root.localStorage)return;}catch{return;}
  if(e.key===null||CLEARED_STUDY_KEYS.has(e.key)&&e.newValue===null){
   clearTimer();counted=false;update(clock.reset(),'其他学习页面执行了清除，本次计时已重置。');updateHistory();return;
  }
  if(e.key===STORAGE)updateHistory();
 };
 const visibility=()=>{if(doc.hidden)pause('切到后台，已暂停；回来后点击继续。');};
 const pagehide=()=>pause('离开页面，已暂停。');
 const toggle=()=>{if(!card.open)pause('收起后已暂停。');};
 card.addEventListener('toggle',toggle);
 doc.addEventListener('visibilitychange',visibility);root.addEventListener('pagehide',pagehide);root.addEventListener('storage',storage);
 const observer=new MutationObserver(()=>{
  if(!card.isConnected||lesson.hidden){destroy();}
 });
 function destroy(){
  if(destroyed)return;destroyed=true;clock.pause();clearTimer();observer.disconnect();
  doc.removeEventListener('visibilitychange',visibility);root.removeEventListener('pagehide',pagehide);root.removeEventListener('storage',storage);card.removeEventListener('toggle',toggle);
  card.remove();
 }
 host.querySelector('.goal')?.before(card);
 if(!card.isConnected){destroy();return;}
 observer.observe(lesson,{attributes:true,attributeFilter:['hidden'],childList:true,subtree:true});
 updateHistory();
}
root.EarthReadingFocus=Object.freeze({createClock,mount});
})(globalThis);
