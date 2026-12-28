'use strict';
// Local comparison prototype only; guided shortcuts never award a passport stamp.
const tours={
 immigration:{name:'希思罗机场入境',tag:'01 · HEATHROW',stops:[
  {title:'Look up · 欢迎抵达',hint:'欢迎来到伦敦希思罗机场。看看 ARRIVALS 标识，Rowan 在等你。',phrase:'Welcome to London!',zh:'欢迎来到伦敦！',q:'ARRIVALS 是什么意思？',options:['抵达','出发'],a:0,x:1796,z:8,gx:1794.85,gz:4.0,yaw:0,pitch:.04,mobileFrame:{portrait:{x:1794.6,z:14.6,gx:1792.8,gz:2.4,eye:1.08,viewPitch:.385,zoom:.75},landscape:{x:1794.6,z:13.2,gx:1792.8,gz:3.8,eye:1.42,viewPitch:.10,yaw:-.54,zoom:1.03}}},
  {title:'Passport control · 入境',hint:'Officer: What is the purpose of your visit? · 来访目的是什么？',extra:'What is the purpose of your visit?',extraFirst:true,phrase:'I’m here on holiday.',zh:'我来度假。',q:'入境官问来访目的，你来度假该怎么说？',options:['I’m here on holiday.','Where is the exit?'],a:0,x:1795.8,z:3.9,gx:1793.7,gz:.1,pitch:.02,mobileFrame:{portrait:{x:1794.8,z:13.2,gx:1792.2,gz:1.6,eye:1.08,viewPitch:.385,zoom:.75},landscape:{x:1794.8,z:13.2,gx:1792.2,gz:3.5,eye:1.42,viewPitch:.10,yaw:-.54,zoom:1.03}}}]},
 bakerplatform:{name:'贝克街探案',tag:'02 · BAKER STREET',stops:[
  {title:'Spot the station · 找站牌',hint:'看圆形站牌。Staff: Yes. This is Baker Street.',extra:'Yes. This is Baker Street.',phrase:'Is this Baker Street?',zh:'这是贝克街吗？',q:'你想确认自己到了哪个站，怎么问？',options:['Is this Baker Street?','Can I pay by card?'],a:0,x:1100.4,z:4.4,gx:1098.9,gz:0.3,yaw:0,pitch:.05},
  {title:'Find the way out · 寻找出口',hint:'Staff: Follow the yellow signs for the way out. · 跟着黄牌。',extra:'Follow the yellow signs for the way out.',phrase:'Which way is the exit?',zh:'出口怎么走？',q:'Way out 指向哪里？',options:['行李处','出口'],a:1,x:1107.1,z:3.4,gx:1105.6,gz:-.5,yaw:0,pitch:.05}]},
 christmas:{name:'约克圣诞寻宝',tag:'03 · CHRISTMAS IN YORK',stops:[
  {title:'A Christmas present · 找礼物',hint:'先从圣诞树出发，左边是礼物摊。邀请 Rowan 一起选礼物。',phrase:'Where is the wand shop?',zh:'魔杖店在哪里？',q:'你想找到魔杖店，应该问？',options:['Where is the wand shop?','Where is the train?'],a:0,x:796.5,z:10.7,gx:795.3,gz:6.5,yaw:0,pitch:.075},
  {title:'Wrap it up · 包装礼物',hint:'I’m looking for a Christmas present. · 我在找圣诞礼物。',extra:'I’m looking for a Christmas present.',extraFirst:true,phrase:'Could you gift-wrap this?',zh:'可以帮我包装一下吗？',q:'请店主包装礼物：',options:['Could you check my passport?','Could you gift-wrap this?'],a:1,x:794.0,z:8.7,gx:793.0,gz:4.3,yaw:0,pitch:.04},
  {title:'Hot chocolate · 冬日热饮',hint:'Stallholder: Would you like marshmallows? · 要棉花糖吗？',extra:'Would you like marshmallows?',phrase:'Could I have a hot chocolate, please?',zh:'请给我一杯热巧克力。',q:'请点一杯热巧克力：',options:['A return ticket, please.','Could I have a hot chocolate, please?'],a:1,x:805.6,z:9.9,side:-.75,gx:804.4,gz:5.6,yaw:0,pitch:.04}]}
};
Object.assign(tours,{
 landmarks:{name:'从课本到大本钟',tag:'02 · BIG BEN',stops:[
  {title:'Textbook to the world · 课本地标',hint:'看看泰晤士河对岸的大本钟和议会大厦。',phrase:'Look! That’s Big Ben, just like in my English textbook.',extra:'We’re standing by the River Thames.',zh:'看！那是大本钟，跟我的英语课本一样。',q:'威斯敏斯特旁这条河是？',options:['The River Thames.','The River Cam.'],a:0,x:903,z:20.5,side:.64,viewPitch:.24,eye:1.10,zoom:.68},
  {title:'A real landmark · 合照请求',hint:'沿南岸步道换个角度，用英语邀请同行者帮你拍照。',phrase:'Could you take a photo of me with Big Ben in the background?',zh:'能帮我拍张以大本钟为背景的照片吗？',q:'想与地标合影时怎么说？',options:['Could I have the bill, please?','Could you take a photo of me with Big Ben in the background?'],a:1,x:897.8,z:18.8,side:-.8,viewPitch:.24,eye:1.10,zoom:.68}]},
 gallery:{name:'20英镑里的名画',tag:'04 · NATIONAL GALLERY',stops:[
  {title:'Meet Turner · 寻找画家',hint:'观察红墙和金色画框。这是透纳画作的教学模型。',phrase:'Who painted this?',extra:'J. M. W. Turner, in 1839. It is called The Fighting Temeraire.',zh:'这幅画是谁画的？',q:'这幅画是谁创作的？',options:['J. M. W. Turner.','Isaac Newton.'],a:0,x:399,z:3,side:-.7,viewPitch:.32},
  {title:'The £20 clue · 纸币里的画',hint:'找画上的船与日落，再想想它与20英镑纸币的联系。',phrase:'I can see a ship and a sunset.',extra:'Look for this painting on the twenty-pound note.',zh:'我能看到一艘船和日落。',q:'哪张英镑纸币有这幅画的图案？',options:['Five pounds.','Twenty pounds.'],a:1,x:402,z:0,side:.8,viewPitch:.28}]},
 cambridgecollege:{name:'剑桥学院与苹果树',tag:'05 · CAMBRIDGE',stops:[
  {title:'Which college? · 学院识别',hint:'Look at the Great Gate. · 看剑桥三一学院大门。',phrase:'Which college is this?',extra:'This is Trinity College.',zh:'这是哪所学院？',q:'这是哪所学院？',options:['Trinity College.','Baker Street.'],a:0,x:1200,z:14,side:.6,viewPitch:.28},
  {title:'Newton’s apple tree · 寻访苹果树',hint:'跟 Rowan 走向树旁，认识牛顿与重力。',phrase:'Where is Newton’s apple tree?',extra:'It’s near the Great Gate.',zh:'牛顿苹果树在哪里？',q:'gravity 是什么意思？',options:['光线','重力'],a:1,x:1207,z:9.6,side:-.85,viewPitch:.30}]}
});
tours.hiking={name:'英吉利海风与七姐妹白崖',tag:'06 · SEVEN SISTERS',stops:[
 {title:'The English Channel · 认识海峡',hint:'从安全的步道看白崖和海面。海峡位于英格兰与法国之间。',phrase:'Is that the English Channel?',extra:'Yes. It lies between England and France.',zh:'那就是英吉利海峡吗？',q:'海峡位于哪两国之间？',options:['England and France.','England and Canada.'],a:0,x:1898,z:19.2,gx:1896.8,gz:15.4,eye:3.3,viewPitch:.17,zoom:.83,mobileFrame:{portrait:{x:1898,z:20.8,gx:1897.1,gz:12.2,eye:1.55,viewPitch:.48,zoom:.75},landscape:{x:1898,z:20.8,gx:1897.1,gz:12.2,eye:2.2,viewPitch:.25,yaw:-.55,zoom:.94}}},
 {title:'Feel the wind · 英吉利的海风',hint:'海岸天气会变化。留在正式步道，远离崖边与崖脚，出行前查天气和潮汐。',phrase:'Is it windy today? Should we check the tide times?',extra:'Yes. Check the weather and tide times before you go.',zh:'今天风大吗？要检查潮汐时间吗？',q:'徒步前应该做什么？',options:['Check the weather and tide times.','Walk right to the edge.'],a:0,x:1904,z:19.1,gx:1902.8,gz:15.1,eye:3.3,viewPitch:.17,zoom:.83,mobileFrame:{portrait:{x:1904,z:20.8,gx:1903.1,gz:12.2,eye:1.55,viewPitch:.48,zoom:.75},landscape:{x:1904,z:20.8,gx:1903.1,gz:12.2,eye:2.2,viewPitch:.25,yaw:-.55,zoom:.94}}}]};
const itinerary=['immigration','landmarks','bakerplatform','gallery','cambridgecollege','hiking','christmas'];
tours.bakerplatform.tag='03 · BAKER STREET';tours.christmas.tag='07 · CHRISTMAS IN YORK';
const guideButton=document.createElement('button');guideButton.id='guideLaunch';guideButton.textContent='🧭 Rowan 向导';guideButton.hidden=true;
const card=document.createElement('section');card.id='guideCard';card.hidden=true;card.setAttribute('aria-label','Rowan 原创研学向导');
document.querySelector('#world').append(guideButton,card);
const entry=document.createElement('button');entry.id='guideInLesson';entry.className='secondary';entry.textContent='🧭 跟 Rowan 探索';entry.hidden=true;
document.querySelector('#lesson .sheethead').after(entry);
let route=null,step=0,solved=false,wrong=false,heard=false,sceneForGuide=null,lastGuided=null,guideStartPending=false,guidePausedForMap=false,guideAudioToken=null,guideAudioLabel='';
function prefetchLine(t){const f=clipPath(t),p=audioCatalog().packed?.[f];if(p)loadAudioPack(p).catch(()=>{});}
const guideMap=document.querySelector('#mapPanel');
function updateGuideEntry(){entry.hidden=!(current&&tours[current]);guideButton.hidden=!document.querySelector('#intro').hidden||!document.querySelector('#lesson').hidden||!card.hidden||!guideMap.hidden;}
function leaveGuide(){stopAudio();guidePausedForMap=false;route=null;card.hidden=true;delete card.dataset.framing;document.body.classList.remove('guided');window.rowanHide();updateGuideEntry()}
// Compact, scrollable cards announce hidden content visually without changing the lesson flow.
function updateGuideScrollCue(){
 const cue=card.querySelector('.guide-scroll-cue');if(!cue)return;
 const max=card.scrollHeight-card.clientHeight;
 if(card.hidden||max<=2){cue.hidden=true;return;}
 cue.hidden=false;const label=card.scrollTop<max-2?'↓ 下滑':'↑ 上滑';if(cue.textContent!==label)cue.textContent=label;
}
card.addEventListener('scroll',updateGuideScrollCue,{passive:true});
window.addEventListener('resize',updateGuideScrollCue,{passive:true});
if(typeof ResizeObserver==='function')new ResizeObserver(updateGuideScrollCue).observe(card);
function focusGuidePrompt(){const title=card.querySelector('.guide-content h3');if(!title)return;card.scrollTop=0;title.tabIndex=-1;title.setAttribute('aria-label',(card.querySelector('.guide-count')?.textContent||'')+'：'+title.textContent);title.focus({preventScroll:true});updateGuideScrollCue();}
function closeGuideByUser(){leaveGuide();guideButton.focus({preventScroll:true});}
function chooseTour(id){if(!tours[id])return;leaveGuide();closeLesson();sceneForGuide=id;route=id;step=0;solved=false;wrong=false;heard=false;card.hidden=false;document.body.classList.add('guided');window.rowanCamera(id,tours[id].stops[0],true);renderGuide();updateGuideEntry();focusGuidePrompt();}
function showTourPicker(){if(current&&tours[current]){chooseTour(current);return;}card.hidden=false;delete card.dataset.framing;document.body.classList.add('guided');card.innerHTML='<div class="guide-header"><div class="guide-identity"><small>CHOOSE A MINI TOUR</small><b>Rowan · 罗文</b></div><button data-guide-close aria-label="关闭向导菜单">×</button></div><p>选择七段精彩导览；全部26个章仍需逐场完成。</p>'+itinerary.map(id=>[id,tours[id]]).map(([id,t])=>'<button class="guide-pick" data-guide-route="'+id+'">'+t.tag+' · '+t.name+' <span>→</span></button>').join('');card.querySelector('[data-guide-close]').onclick=closeGuideByUser;card.querySelectorAll('[data-guide-route]').forEach(b=>b.onclick=()=>chooseTour(b.dataset.guideRoute));updateGuideEntry();focusLearningPart(card,'.guide-pick',true);}
const faceIcon='<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M15 29 9 4 30 20 34 20 55 4 49 29" fill="#bd7445" stroke="#71442e" stroke-width="1.5"/><path d="M15 23 13 9 25 21M49 23 51 9 39 21" fill="#e8bba3"/><path d="M8 32Q8 18 32 19Q56 18 56 32Q54 47 32 55Q10 47 8 32Z" fill="#bd7445"/><path d="M10 38Q18 30 32 42Q46 30 54 38Q48 50 32 55Q16 50 10 38Z" fill="#f5e5c8"/><g class="rowan-eyes"><circle cx="22" cy="31" r="3" fill="#39322a"/><circle cx="42" cy="31" r="3" fill="#39322a"/></g><path d="M26 43Q32 40 38 43L32 48Z" fill="#493730"/><path d="M19 56Q32 62 45 56L47 62H17Z" fill="#355a4c"/></svg>';
guideButton.innerHTML='<span class="rowan-mini-face">'+faceIcon+'</span><span>Rowan 向导</span>';
function renderGuide(){
 guideAudioToken=null;guideAudioLabel='';
 card.dataset.framing=['hiking','immigration'].includes(route)?route:'';
 const t=tours[route],p=t.stops[step],end=step===t.stops.length-1;
 prefetchLine(p.phrase);if(p.extra)prefetchLine(p.extra);
 card.innerHTML='<div class="guide-header"><div class="rowan-avatar">'+faceIcon+'</div><div class="guide-identity"><small>'+t.tag+' · 原创向导</small><b>Rowan · 罗文</b></div><span class="guide-count">'+(step+1)+'/'+t.stops.length+'</span><span class="guide-scroll-cue" aria-hidden="true" hidden></span><button data-guide-close aria-label="退出向导">×</button></div><div class="guide-content"><h3>'+p.title+'</h3><p class="guide-hint">'+p.hint+'</p><div class="guide-phrase"><div><b>'+p.phrase+'</b><small>'+p.zh+'</small></div><button data-guide-say aria-label="听句子">'+(p.extra?'🔊 对话':'🔊 听')+'</button><button data-guide-slow aria-label="慢速跟读">慢读</button><button data-guide-record aria-label="录音跟读">🎙️</button></div><p class="guide-question">'+p.q+'</p><div class="guide-choices">'+p.options.map((o,i)=>'<button data-guide-answer="'+i+'" '+(solved?'disabled':'')+' class="'+(solved&&i===p.a?'good':'')+'">'+o+'</button>').join('')+'</div><div class="guide-footer"><span role="status" id="guideStatus">'+(solved?'✓ 说得好！'+(end?'正式挑战集章。':'走向下一站。'):wrong?'再观察一下，继续试。':heard?'跟读一次后选择。':'先听一句，再回答。')+'</span>'+(solved?'<button class="guide-next" data-guide-next aria-describedby="guideStatus">'+ (end?'正式挑战 · 盖章':'跟 Rowan 走 →')+'</button>':'')+'</div></div>';
 updateGuideScrollCue();
 card.querySelector('[data-guide-close]').onclick=closeGuideByUser;
 card.querySelector('[data-guide-record]').onclick=()=>{if(guideAudioToken!==null){stopAudio();guideAudioToken=null;card.querySelector('#guideStatus').textContent='录音跟读后，可返回重新播放。';}window.openVoicePractice?.(p.phrase,p.zh);};
 for(let [sel,rate] of [['[data-guide-say]',.92],['[data-guide-slow]',.67]])card.querySelector(sel).onclick=()=>{
  heard=true;stopAudio();const status=card.querySelector('#guideStatus'),token=audioToken;
  guideAudioToken=token;
  const active=()=>token===audioToken&&guideAudioToken===token&&status.isConnected&&!card.hidden;
  const label=msg=>{guideAudioLabel=msg;status.textContent=msg;};
  const finish=msg=>{if(active()){status.textContent=msg;guideAudioToken=null;guideAudioLabel='';}};
  if(p.extra&&rate===.92){
   const [a,b]=p.extraFirst?[p.extra,p.phrase]:[p.phrase,p.extra];
   label('正在听第1句…');speak(a,rate,()=>{if(!active())return;label('正在听第2句…');speak(b,rate,()=>finish('轮到你了：可以慢读或录音。'));});
  }else{label(rate===.92?'正在听示范…':'正在慢速示范…');speak(p.phrase,rate,()=>finish('轮到你了：说一遍，再选择。'));}
 };
 card.querySelectorAll('[data-guide-answer]').forEach(b=>b.onclick=()=>{stopAudio();guideAudioToken=null;solved=+b.dataset.guideAnswer===p.a;wrong=!solved;if(!solved){const status=card.querySelector('#guideStatus');status.textContent='再观察一下，继续试。';const cue=card.querySelector('.guide-scroll-cue');if(cue&&cue.offsetWidth){const need=status.getBoundingClientRect().bottom-card.getBoundingClientRect().bottom+4;if(need>0)card.scrollTop+=need;}updateGuideScrollCue();return;}renderGuide();focusLearningPart(card,'[data-guide-next]');});
 card.querySelector('[data-guide-next]')?.addEventListener('click',()=>{
  if(end){let id=route;lastGuided=id;leaveGuide();openLesson(id);phase='quiz';stepIndex=0;correctCount=0;selected=null;renderLesson();focusLessonStep();updateGuideEntry();}
  else {stopAudio();step++;solved=false;wrong=false;heard=false;window.rowanCamera(route,t.stops[step]);renderGuide();focusGuidePrompt();}
 });
}
entry.onclick=()=>chooseTour(current);guideButton.onclick=showTourPicker;
const homeGuide=document.querySelector('#homeGuide');
window.startRowanImmigration=()=>{guideStartPending=true;launch('immigration');if(localProfile.registered&&current==='immigration'&&!lesson.hidden){guideStartPending=false;chooseTour('immigration')}};
homeGuide.onclick=()=>window.openFamilyJourney?window.openFamilyJourney():window.startRowanImmigration();
function handleGuideStart(){if(guideStartPending&&!lesson.hidden&&current==='immigration'){guideStartPending=false;chooseTour('immigration')}}
function showGuideContinue(){
 if(!lastGuided||current!==lastGuided||phase!=='done'||correctCount!==lessons[current].quiz.length)return;
 if(document.querySelector('#guideContinue'))return;
 const idx=itinerary.indexOf(current),next=itinerary[idx+1];const block=document.createElement('section');block.id='guideContinue';block.className='guide-continue';
 block.innerHTML='<b>Rowan · 下一站</b><p>'+(next?'继续我们的七段精彩旅程：'+tours[next].name:'七段精彩导览已结束；完成其余研学场景才能领取证书。')+'</p><button class="primary full" id="guideContinueNext">'+(next?'跟 Rowan 继续 →':'查看完整研学手册')+'</button>'+(current==='landmarks'?'<button class="secondary full" id="guideMakeCheckin">📖 制作课本地标打卡卡片</button>':'');
 const anchor=document.querySelector('.stamp-result');if(anchor)anchor.after(block);else body.append(block);
 block.querySelector('#guideContinueNext').onclick=()=>{if(next)chooseTour(next);else showPassport()};
 block.querySelector('#guideMakeCheckin')?.addEventListener('click',()=>{openLesson('landmarks');const e=document.querySelector('[data-checkin]');e?.scrollIntoView({block:'center'});});
}
new MutationObserver(()=>{handleGuideStart();showGuideContinue()}).observe(document.querySelector('#lessonBody'),{childList:true,subtree:false});
const oldGo=window.goTo;window.goTo=(id)=>{if(route&&id!==route)leaveGuide();sceneForGuide=id;oldGo(id);updateGuideEntry()};
const oldOpen=window.openLesson;window.openLesson=(id)=>{if(route)leaveGuide();oldOpen(id);updateGuideEntry()};
new MutationObserver(()=>{if(!lesson.hidden&&route)leaveGuide();updateGuideEntry()}).observe(document.querySelector('#lesson'),{attributes:true,attributeFilter:['hidden']});
new MutationObserver(updateGuideEntry).observe(document.querySelector('#lessonTitle'),{childList:true,subtree:true});
new MutationObserver(updateGuideEntry).observe(document.querySelector('#intro'),{attributes:true,attributeFilter:['hidden']});
// Glancing at the route map should pause, not discard, the active guide question.
new MutationObserver(()=>{
 if(!guideMap.hidden){
  if(route&&!card.hidden){guidePausedForMap=true;stopAudio();card.hidden=true;document.body.classList.remove('guided');}
  else if(!card.hidden)leaveGuide();
 }else if(guidePausedForMap){
  guidePausedForMap=false;
  if(route&&lesson.hidden){card.hidden=false;document.body.classList.add('guided');renderGuide();}
 }
 updateGuideEntry();
}).observe(guideMap,{attributes:true,attributeFilter:['hidden']});
document.querySelector('#reset').addEventListener('click',()=>{leaveGuide();sceneForGuide=null});window.addEventListener('earth-home-return',()=>{leaveGuide();sceneForGuide=null;guideStartPending=false;lastGuided=null});document.querySelector('#progress').addEventListener('click',()=>{if(route)leaveGuide()});
updateGuideEntry();

window.onGuideAudioState=msg=>{
 if(card.hidden||!route||guideAudioToken===null)return;
 const status=card.querySelector('#guideStatus');if(!status)return;
 if(/^已暂停/.test(msg)){guideAudioToken=null;guideAudioLabel='';status.textContent=msg;return;}
 if(guideAudioToken!==audioToken)return;
 if(/^正在播放/.test(msg)){status.textContent=guideAudioLabel||msg;return;}
 if(/音频正在加载|正在加载所选音频|音频仍在加载|内置音频已就绪|音频文件未就绪|此句音频暂不可用|音频加载失败|音频未播放|系统语音未播放|系统朗读不可用/.test(msg))status.textContent=msg;
};

// Rowan companion: gentle, non-modal, local-only feedback. The original
// launch buttons remain the only navigation actions. Speaking is click-only.
(()=>{
 const intro=document.querySelector('#intro'),world=document.querySelector('#world'),hero=intro.querySelector('.trip-hero');
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const idleMs=14000,cooldownMs=50000,pulseMs=4400;
 let timer=0,hideTimer=0,reactTimer=0,lastAction=performance.now(),lastShow={home:-Infinity,scene:-Infinity},shown=0,voiceRequests=0,voiceToken=null,welcomed=false,active=null,lastSurface=null;
 function makePrompt(id,parent){
  const b=document.createElement('button');b.id=id;b.type='button';b.className='rowan-companion-prompt';b.hidden=true;b.lang='en-GB';
  b.innerHTML='<span class="rowan-companion-words"></span><span aria-hidden="true">🔊</span>';parent.append(b);
  b.addEventListener('click',e=>{
   e.stopPropagation();
   if(b!==active||!available(surface())||recButton||!lessonAudio.paused||speechSynthesisBusy())return;
   lastAction=performance.now();voiceRequests++;stopAudio();voiceToken=audioToken;
   speak(b.dataset.phrase,.92,()=>{if(voiceToken===audioToken)voiceToken=null});
   // A voice request is the user's gesture, never a promise that device audio played.
   if(hideTimer)clearTimeout(hideTimer);
   hideTimer=setTimeout(()=>finish(false),pulseMs);
  });
  b.addEventListener('blur',()=>{if(active===b&&b.dataset.expired==='yes'){finish(false);arm()}});
  return b;
 }
 const homePrompt=makePrompt('homeRowanSpeech',hero),scenePrompt=makePrompt('sceneRowanSpeech',world);
 const speechSynthesisBusy=()=>('speechSynthesis' in window)&&speechSynthesis.speaking;
 function surface(){return intro.hidden?'scene':'home'}
 function available(which){
  if(document.hidden||document.documentElement.dataset.boot!=='ready'||!card.hidden||route||guidePausedForMap||!lesson.hidden||!guideMap.hidden||recButton||!lessonAudio.paused||speechSynthesisBusy())return false;
  if(['profileOverlay','deviceOverlay','photoOverlay'].some(id=>!document.getElementById(id)?.hidden))return false;
  if(which==='home')return !intro.hidden&&!homeGuide.disabled&&homeGuide.getClientRects().length>0;
  return !guideButton.hidden&&guideButton.getClientRects().length>0&&window.rowanCanIdle?.()===true;
 }
 function clearMotion(){
  delete homeGuide.dataset.rowanState;delete guideButton.dataset.rowanState;
  window.rowanAmbient?.(false);
 }
 function finish(cancelVoice=true,force=false){
  clearTimeout(hideTimer);hideTimer=0;clearMotion();
  if(cancelVoice&&voiceToken!==null&&voiceToken===audioToken)stopAudio();
  if(cancelVoice)voiceToken=null;
  if(active){
   if(!force&&!cancelVoice&&document.activeElement===active){active.dataset.expired='yes';return}
   active.hidden=true;delete active.dataset.expired;active=null;
  }
 }
 function overlap(a,b,margin=3){return a.left<b.right+margin&&a.right>b.left-margin&&a.top<b.bottom+margin&&a.bottom>b.top-margin}
 function place(which,b,anchor){
  const parent=which==='home'?hero:world,r=parent.getBoundingClientRect(),a=anchor.getBoundingClientRect();
  const exclude=which==='home'?[...hero.querySelectorAll('.trip-copy,.trip-pin')]:[...world.querySelectorAll('.topbar,.dpad,.compass,#sceneTools,#places,#guideCard,#labels .hotspot,#gesture')];
  const rects=exclude.filter(e=>!e.hidden&&e.getClientRects().length&&getComputedStyle(e).visibility==='visible').map(e=>e.getBoundingClientRect());
  if(which==='home')b.style.maxWidth=Math.max(80,Math.floor(a.width+7))+'px';
  const bw=b.offsetWidth,bh=b.offsetHeight;
  const spots=which==='home'?[[a.right-bw,a.top-bh-5],[a.right-bw,a.top-bh-2],[a.right-bw,a.top-bh-17],[a.left-bw-5,a.top+6]]:[[a.right+6,a.top+(a.height-bh)/2],[a.right+6,a.top+6],[a.left,a.bottom+6]];
  for(const [x,y] of spots){
   const box={left:x,right:x+bw,top:y,bottom:y+bh};
   if(box.left<r.left+4||box.right>r.right-4||box.top<r.top+4||box.bottom>r.bottom-4||rects.some(el=>overlap(box,el)))continue;
   b.style.left=(x-r.left)+'px';b.style.top=(y-r.top)+'px';return true;
  }
  return false;
 }
 function show(welcome=false){
  const which=surface();if(!available(which))return false;
  finish(true,true);
  const anchor=which==='home'?homeGuide:guideButton,b=which==='home'?homePrompt:scenePrompt;
  // Reuse exact existing English recordings; never require system TTS.
  const phrase=which==='home'?'Welcome to London!':'Hello! Can I help you?';
  const target=which==='home'?homeGuide:guideButton;
  if(!motion.matches)anchor.dataset.rowanState=welcome?'hello':'idle';
  b.dataset.phrase=phrase;b.querySelector('.rowan-companion-words').textContent=phrase;b.setAttribute('aria-label','听 Rowan 说 '+phrase);
  b.hidden=false;
  if(!place(which,b,anchor)){b.hidden=true;return false}
  prefetchLine(phrase);
  active=b;lastShow[which]=performance.now();shown++;lastSurface=which;
  if(which==='scene'&&!motion.matches)window.rowanAmbient?.(true);
  // Target is a real, already actionable control; no click, focus or camera manipulation.
  target.dataset.rowanState=motion.matches?'still':welcome?'hello':'idle';
  hideTimer=setTimeout(()=>{finish(false);arm()},pulseMs);
  return true;
 }
 function arm(welcome=false){
  clearTimeout(timer);timer=0;
  if(!available(surface())||(active&&document.activeElement===active))return;
  welcome=welcome||(!welcomed&&surface()==='home');
  const now=performance.now(),delay=welcome?700:Math.max(100,idleMs-(now-lastAction),cooldownMs-(now-lastShow[surface()]));
  timer=setTimeout(()=>{
   timer=0;if(!available(surface()))return;
   if(welcome)welcomed=true;
   if(!show(welcome)){lastAction=performance.now();arm();return}
  },delay);
 }
 function onActivity(e){
  const t=e.target;if(t instanceof Element&&t.closest('.rowan-companion-prompt'))return;
  const target=t instanceof Element?t.closest('#homeGuide,#guideLaunch,#start'):null,was=available(surface());
  if(was&&surface()==='home'&&['pointerdown','keydown','click','touchstart','wheel'].includes(e.type))welcomed=true;
  lastAction=performance.now();finish(true,true);
  if(target&&was&&!motion.matches){
   const a=surface()==='home'?homeGuide:guideButton;
   a.dataset.rowanState='react';clearTimeout(reactTimer);
   reactTimer=setTimeout(()=>{if(a.dataset.rowanState==='react')delete a.dataset.rowanState},650);
  }
  arm();
 }
 function onContext(){
  const which=surface();
  if(!available(which)){clearTimeout(timer);timer=0;finish(true,true);lastAction=performance.now();lastSurface=which;return}
  if(which!==lastSurface){finish(true,true);lastSurface=which;lastAction=performance.now();}
  if(!welcomed&&which==='home'){arm(true);return}
  if(!active)arm();
 }
 for(const ev of ['pointerdown','keydown','wheel','scroll','click','touchstart'])document.addEventListener(ev,onActivity,{capture:true,passive:true});
 document.addEventListener('pointermove',e=>{if(e.buttons||e.pointerType==='touch'&&e.pressure>0)onActivity(e)},{capture:true,passive:true});
 document.addEventListener('visibilitychange',onContext);
 window.addEventListener('resize',()=>{if(active){finish(true,true);lastAction=performance.now()}arm()},{passive:true});
 motion.addEventListener?.('change',()=>{finish(true,true);lastAction=performance.now();arm()});
 new MutationObserver(onContext).observe(document.documentElement,{attributes:true,attributeFilter:['data-boot']});
 const ob=new MutationObserver(onContext);for(const e of [intro,lesson,guideMap,card,guideButton,document.querySelector('#profileOverlay'),document.querySelector('#deviceOverlay'),document.querySelector('#photoOverlay')].filter(Boolean))ob.observe(e,{attributes:true,attributeFilter:['hidden']});
 // Read-only QA signal, no user identifiers, persistence or analytics.
 window.rowanCompanionStatus=()=>({active:active?.id??null,phrase:active?.dataset.phrase??null,shown,voiceRequests,surface:surface(),motion:!motion.matches,ambient:window.worldDebug?.rowan?.ambient===true,available:available(surface())});
 onContext();
})();
