'use strict';
// Mobile Safari's visible area can shrink when the address bar or keyboard opens.
// Respect pinch zoom: only snap the app to the visual viewport at scale ~1.
let layoutRaf=0,previousViewHeight=0,previousViewTop=0,previousEditor=null;
function currentEditor(){const e=document.activeElement;return e?.matches('textarea:not([readonly]),input:not([type=file]):not([type=checkbox]):not([type=radio]):not([readonly])')&&!e.disabled?e:null}
function keepEditorVisible(editor,height,viewTop){
 const scroller=editor.closest('.profileSheet,#lesson,.deviceSheet');if(!scroller||scroller.closest('[hidden]'))return;
 const field=editor.getBoundingClientRect(),panel=scroller.getBoundingClientRect(),sticky=scroller.matches('#lesson')?scroller.querySelector('.sheethead'):scroller.matches('.deviceSheet')?scroller.querySelector('.deviceTop'):null;
 const top=Math.max(panel.top+12,viewTop+12,sticky?sticky.getBoundingClientRect().bottom+8:0),bottom=Math.min(panel.bottom-12,viewTop+height-12);
 if(bottom<=top)return;
 const action=editor.id==='profileName'?scroller.querySelector('.profile-actions'):editor.id==='learner'?scroller.querySelector('#cert'):null;
 const end=action?.getBoundingClientRect().bottom||field.bottom;
 if(action&&end-field.top<=bottom-top&&field.top>=top&&end>bottom)scroller.scrollTop+=end-bottom;
 else if(field.height>bottom-top||field.top<top)scroller.scrollTop+=field.top-top;
 else if(field.bottom>bottom)scroller.scrollTop+=field.bottom-bottom;
}
function refreshMobileLayout(){
 layoutRaf=0;const v=window.visualViewport,root=document.documentElement,compact=matchMedia('(max-width:650px), (max-width:950px) and (max-height:510px)').matches,unzoomed=v&&Math.abs(v.scale-1)<.03;
 const height=unzoomed?Math.min(window.innerHeight,v.height):window.innerHeight,editor=currentEditor(),short=compact&&height<=520,keyboard=compact&&unzoomed&&window.innerHeight-height>70;
 const viewTop=keyboard?Math.max(0,Number(v.offsetTop)||0):0;
 if(compact&&height>100){root.style.setProperty('--available-h',Math.floor(height)+'px');root.style.setProperty('--visible-top',Math.round(viewTop)+'px')}else{root.style.removeProperty('--available-h');root.style.removeProperty('--visible-top')}
 root.toggleAttribute('data-short-view',short);
 if(short&&editor&&(height<previousViewHeight||viewTop!==previousViewTop||editor!==previousEditor))keepEditorVisible(editor,height,viewTop);
 previousViewHeight=height;previousViewTop=viewTop;previousEditor=editor;
 if(!diag?.hidden)updateDeviceReport();
}
function queueMobileLayout(){if(!layoutRaf)layoutRaf=requestAnimationFrame(refreshMobileLayout);}
window.addEventListener('resize',queueMobileLayout,{passive:true});window.addEventListener('orientationchange',queueMobileLayout,{passive:true});window.visualViewport?.addEventListener('resize',queueMobileLayout,{passive:true});window.visualViewport?.addEventListener('scroll',queueMobileLayout,{passive:true});
document.addEventListener('focusin',queueMobileLayout);document.addEventListener('focusout',queueMobileLayout);

// On-device checks: nothing is uploaded; no speech score is generated.
const diag=document.createElement('div');diag.id='deviceOverlay';diag.hidden=true;diag.setAttribute('role','dialog');diag.setAttribute('aria-modal','true');diag.setAttribute('aria-labelledby','deviceTitle');
document.body.append(diag);
const deviceBtn=document.createElement('button');deviceBtn.id='deviceCheck';deviceBtn.className='device-check';deviceBtn.textContent='设备/反馈';deviceBtn.setAttribute('aria-label','设备检测与问题反馈');document.querySelector('header').append(deviceBtn);
let diagReturnFocus=null,diagBenchPending=false,diagReplayEpoch=0,diagReplayPending=false;
let diagState={mode:'diagnostics',phrase:'Welcome to London!',zh:'欢迎来到伦敦！'},diagRec=null,diagStream=null,diagURL=null,diagEpoch=0,diagTimer=null,diagResult={audio:'未试听',hearing:'未确认',recording:'未录音',performance:'未测试',quality:'自动'},diagAudioRequested=false;
const escText=s=>String(s).replace(/[&<>"]/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[x]));
function diagStatus(id,text){const e=diag.querySelector('#'+id);if(e)e.textContent=text;}
function cleanupDevice(){diagReplayEpoch++;diagReplayPending=false;if(diagBenchPending){diagBenchPending=false;diagResult.performance='上次测速已取消';}window.worldDebug?.cancelBenchmark?.();diagEpoch++;if(diagTimer)clearTimeout(diagTimer);diagTimer=null;try{if(diagRec?.state==='recording')diagRec.stop()}catch{}diagStream?.getTracks().forEach(t=>t.stop());diagStream=null;diagRec=null;if(diagURL)URL.revokeObjectURL(diagURL);diagURL=null;diag.querySelector('#devicePlayback')?.pause();stopAudio();}
function dismissDevice(){cleanupDevice();diag.hidden=true;window.syncModalFocus();deviceBtn.setAttribute('aria-expanded','false');if(diagReturnFocus?.isConnected)diagReturnFocus.focus();else if(diagState.mode==='diagnostics'||diagState.mode==='feedback')deviceBtn.focus();diagReturnFocus=null;if(diagState.mode==='feedback'){diag.innerHTML='';diagState.bugSnapshot=null;}}
function fmtStats(s){return s.renderer+' · '+s.resolution+' · '+s.pixelRatio+'×'+(s.mesh?' · '+s.mesh.resident+'/'+s.mesh.districts+'区已载入':'')}
window.addEventListener('earth-renderer-change',()=>{
 diagResult.performance='渲染方式已切换，需重新测试';
 if(!diag.hidden){diagStatus('deviceRenderInfo',fmtStats(window.worldDebug.stats()));diagStatus('deviceBenchState','3D已切换为兼容渲染，原测速结果失效，可重新测试。');updateDeviceReport();}
});
window.addEventListener('earth-performance-change',()=>{
 diagResult.performance='画质或画面尺寸已变化，需重新测试';
 if(!diag.hidden){diagStatus('deviceRenderInfo',fmtStats(window.worldDebug.stats()));diagStatus('deviceBenchState',diagResult.performance);updateDeviceReport();}
});
function renderDevice(){// A new panel is a new test; never carry a result from another phrase or a discarded recording.
 diagAudioRequested=false;diagResult={audio:'未试听',hearing:'未确认',recording:'未录音',performance:'未测试',quality:'自动'};
 let isPractice=diagState.mode==='pronunciation',isGuide=diagState.mode==='guide'||isPractice;const secure=window.isSecureContext,canMic=!!navigator.mediaDevices?.getUserMedia&&!!window.MediaRecorder;const s=window.worldDebug.stats();
 diag.innerHTML='<section class="deviceSheet"><div class="deviceTop"><div><small>'+ (isPractice?'SPEAKING LAB · 本机回听':isGuide?'ROWAN · SPEAK WITH ME':'MOBILE TEST · 本机检测')+'</small><h2 id="deviceTitle">'+(isPractice?'英式自然口语 · 本机回听':isGuide?'跟 Rowan 开口说':'手机体验自检')+'</h2></div><button id="closeDevice" aria-label="关闭设备检测">×</button></div>'+
 '<p class="deviceIntro">'+(isGuide?'先听本站英式范读，再录一遍并回听。练习不评分，也不影响研学纪念章。':'无需登录。用三步验证这部手机能否正常听音、录音和渲染3D。测试数据不上传。')+'</p>'+
 (isGuide?'':'<button id="bugFeedbackOpen" class="secondary full bug-entry">反馈问题 · Bug</button><p class="deviceStatus">遇到无法点击、听不到声音或画面异常？可生成设备信息和问题报告。</p>')+
 '<section class="deviceBlock"><b>1 · 听与跟读</b><div class="devicePhrase"><strong>'+escText(diagState.phrase)+'</strong><small>'+escText(diagState.zh)+'</small></div><div class="deviceActions"><button id="devicePlay" class="primary">▶ 正常速度</button><button id="deviceSlow" class="secondary">🐢 慢速</button></div><p id="deviceAudioState" class="deviceStatus" role="status">点击播放，确认听到声音。</p><div class="deviceActions"><button id="deviceHeard" class="secondary" disabled>听到了</button><button id="deviceSilent" class="secondary" disabled>没有声音</button></div></section>'+
 '<section class="deviceBlock"><b>2 · 录音回听</b><small class="deviceStatus">'+(secure&&canMic?'浏览器支持录音接口；真正权限需点击后验证。':!secure?'当前页面不是安全连接；请使用 HTTPS Safari。':'浏览器未提供录音接口；请改用支持录音的 Safari。')+'</small><div class="deviceActions"><button id="deviceRecord" class="primary" '+(secure&&canMic?'':'disabled')+'>● 开始录音</button><button id="deviceStop" class="secondary" disabled>停止</button></div><p id="deviceRecordState" class="deviceStatus" role="status">录制最长 8 秒，仅保留在本次页面。</p><audio id="devicePlayback" controls playsinline preload="metadata" hidden></audio><button id="deviceReplay" class="secondary" hidden>▶ 回听我的声音</button></section>'+
 (isGuide?'':'<section class="deviceBlock"><b>3 · 3D性能</b><p class="deviceStatus" id="deviceRenderInfo">'+escText(fmtStats(s))+'</p><label for="deviceQuality">画质选择</label><select id="deviceQuality"><option value="auto">自动（推荐）</option><option value="smooth">流畅优先</option><option value="quality">细节优先</option></select><div class="deviceActions"><button id="deviceBench" class="primary">测3D渲染速度（约2秒）</button></div><p id="deviceBenchState" class="deviceStatus" role="status">测量当前浏览器画面提交频率及CPU提交耗时，不等同于显示器刷新率或标准跑分。</p></section><section class="deviceBlock"><b>结果</b><textarea id="deviceReport" readonly aria-label="本机检测结果"></textarea><button id="deviceCopy" class="secondary">复制结果（不含录音）</button><p id="deviceCopyState" class="deviceStatus" role="status"></p></section>')+
 '<button id="deviceDone" class="primary full">'+(isPractice?'完成回听，返回口语练习':isGuide?'完成练习，回到向导':'关闭并继续研学')+'</button></section>';
 diag.querySelector('#closeDevice').onclick=dismissDevice;diag.querySelector('#deviceDone').onclick=dismissDevice;diag.querySelector('#bugFeedbackOpen')?.addEventListener('click',()=>openBugFeedback(true));
 const phrase=diagState.phrase;prefetchLine(phrase);
 function requestDeviceAudio(rate){
  diagAudioRequested=true;diagResult.audio=rate===.67?'慢速播放请求':'播放请求';diagResult.hearing='未确认';
  diag.querySelector('#devicePlayback')?.pause();
  for(const id of ['deviceHeard','deviceSilent'])diag.querySelector('#'+id).disabled=false;
  diagStatus('deviceAudioState',diagResult.audio+' · 等待浏览器播放。');updateDeviceReport();listen(phrase,rate);
 }
 diag.querySelector('#devicePlay').onclick=()=>requestDeviceAudio(.92);
 diag.querySelector('#deviceSlow').onclick=()=>requestDeviceAudio(.67);
 diag.querySelector('#deviceHeard').onclick=()=>{if(!diagAudioRequested)return;diagResult.hearing='用户确认听到';diagStatus('deviceAudioState','✓ 你确认已经听到声音。');updateDeviceReport()};
 diag.querySelector('#deviceSilent').onclick=()=>{if(!diagAudioRequested)return;diagResult.hearing='用户反馈无声音';diagStatus('deviceAudioState','未听到：请调高媒体音量、切换 Safari 并确认蓝牙输出后重试。');updateDeviceReport()};
 diag.querySelector('#deviceRecord').onclick=startDeviceRecord;diag.querySelector('#deviceStop').onclick=stopDeviceRecord;diag.querySelector('#devicePlayback').onplay=()=>stopAudio();
 const replay=diag.querySelector('#deviceReplay');replay.onclick=()=>{const a=diag.querySelector('#devicePlayback'),epoch=++diagReplayEpoch;diagReplayPending=true;stopAudio();a.play().then(()=>{if(epoch!==diagReplayEpoch||!a.isConnected||diag.hidden)return;diagReplayPending=false;if(document.hidden||a.paused)return;diagResult.recording='已开始回放（是否听到需本人确认）';diagStatus('deviceRecordState','正在回听本机录音。');updateDeviceReport()}).catch(e=>{if(epoch!==diagReplayEpoch||!a.isConnected||diag.hidden)return;diagReplayPending=false;if(!document.hidden)diagStatus('deviceRecordState','回放未启动：'+e.name+'，请点击音频控件重试。')})};
 if(!isGuide){let q=diag.querySelector('#deviceQuality');q.value=s.mode;diagResult.quality=q.options[q.selectedIndex].text;q.onchange=()=>{diagResult.quality=q.options[q.selectedIndex].text;window.worldDebug.setQuality(q.value);diagStatus('deviceRenderInfo',fmtStats(window.worldDebug.stats()));updateDeviceReport();};
 const b=diag.querySelector('#deviceBench');b.onclick=async()=>{b.disabled=true;diagBenchPending=true;diagResult.performance='正在采样';updateDeviceReport();diagStatus('deviceBenchState','正在采样，请保持页面前台…');try{const r=await window.worldDebug.benchmark();if(!b.isConnected||diag.hidden)return;if(!r){if(!/已变化|已切换/.test(diagResult.performance))diagResult.performance='测试中断（页面、画质或渲染方式改变），请保持前台并重试。';diagStatus('deviceBenchState',diagResult.performance);updateDeviceReport();return}diagStatus('deviceRenderInfo',fmtStats(window.worldDebug.stats()));diagResult.performance=r.fps+' 帧/秒（当前浏览器提交速率），CPU提交平均 '+r.avgRenderMs+'ms/帧；'+fmtStats(r);diagStatus('deviceBenchState',diagResult.performance);updateDeviceReport()}catch(e){if(b.isConnected&&!diag.hidden){diagResult.performance='性能采样未完成：'+e.message;diagStatus('deviceBenchState',diagResult.performance);updateDeviceReport()}}finally{if(b.isConnected){diagBenchPending=false;b.disabled=false}}};
 diag.querySelector('#deviceCopy').onclick=async()=>{let t=diag.querySelector('#deviceReport');try{await navigator.clipboard.writeText(t.value);diagStatus('deviceCopyState','已复制检测结果。')}catch{t.select();diagStatus('deviceCopyState','请长按选中文本后复制。')}};updateDeviceReport();}
}

// User-initiated bug feedback. Submit explicitly to the private feedback receiver; no profile data.
function bugTerminalFamily(ua,platform,touches){
 const system=/iPhone|iPod/.test(ua)?'iPhone / iOS':/iPad/.test(ua)||(/Mac/.test(platform)&&touches>1)?'iPad / iPadOS':/Android/.test(ua)||platform==='Android'?'Android':/Windows/.test(ua)||platform==='Windows'?'Windows':/Mac/.test(platform)||/Macintosh/.test(ua)?'macOS':/Linux/.test(ua)||platform==='Linux'?'Linux':'未知';
 const browser=/MicroMessenger/i.test(ua)?'微信内置浏览器':/MQQBrowser/i.test(ua)?'QQ 浏览器':/HuaweiBrowser/i.test(ua)?'华为浏览器':/MiuiBrowser/i.test(ua)?'小米浏览器':/UCBrowser/i.test(ua)?'UC 浏览器':/VivoBrowser/i.test(ua)?'vivo 浏览器':/HeyTapBrowser|OPPOBrowser/i.test(ua)?'OPPO 浏览器':/EdgiOS|EdgA|Edg\//.test(ua)?'Edge':/CriOS/.test(ua)?'Chrome iOS':/FxiOS|Firefox/.test(ua)?'Firefox':/SamsungBrowser/.test(ua)?'Samsung Internet':/Chrome|Chromium/.test(ua)?'Chrome / Chromium':/Safari/.test(ua)?'Safari':'未知';
 return {system,browser};
}
function bugSnapshot(){
 const terminal=bugTerminalFamily(navigator.userAgent||'',navigator.userAgentData?.platform||navigator.platform||'',navigator.maxTouchPoints||0);
 const section=!document.getElementById('lesson').hidden?'课程':!document.getElementById('guideCard')?.hidden?'Rowan 导览':!document.getElementById('intro').hidden?'首页':'3D 场景';
 const scene=section==='首页'?'Earth Online 首页':section==='课程'?(document.getElementById('lessonTitle')?.textContent?.trim()||'课程'):(document.getElementById('locName')?.textContent?.trim()||'未知场景');
 const stage=section==='课程'&&current?({demo:'示范',repeat:'跟读',roleplay:'角色扮演',quiz:'情境题',done:'通关'}[phase]||'学习中'):'';
 return {version:document.querySelector('meta[name=earth-build]')?.content||'未知版本',section,scene,stage,...terminal,screen:screen.width+'×'+screen.height+' CSS px',viewport:innerWidth+'×'+innerHeight+' CSS px',renderer:window.worldDebug?.stats?.().renderer||'未知'};
}
function openBugFeedback(fromDiagnostics=false){
 const snapshot=bugSnapshot();
 if(!fromDiagnostics)diagReturnFocus=document.activeElement;
 // Cancel only an active/pending lesson recording. A completed local recording is not erased.
 if(recButton)clearRecord();document.querySelector('#lesson #recorded')?.pause();
 cleanupDevice();window.onGuideAudioState?.('已暂停 · 返回向导后点击播放');diagState={...diagState,mode:'feedback',bugSnapshot:snapshot,fromDiagnostics};
 diag.hidden=false;window.syncModalFocus();deviceBtn.setAttribute('aria-expanded','true');renderBugFeedback();
}
function renderBugFeedback(){
 const snap=diagState.bugSnapshot||bugSnapshot(),fromDiagnostics=diagState.fromDiagnostics;
 diag.innerHTML='<section class="deviceSheet bug-sheet cn-bug-sheet"><div class="deviceTop"><div><small>EARTH ONLINE · BUG REPORT</small><h2 id="deviceTitle" tabindex="-1">反馈问题</h2></div><button id="closeDevice" aria-label="关闭问题反馈">×</button></div>'+
 '<p class="deviceIntro">填写后点击提交，无需登录。看到「反馈已提交成功」与编号即已保存；无需重复提交。请勿填写个人隐私。</p>'+
 '<div class="cn-bug-frame"><iframe id="cnBugFrame" title="研学问题反馈表单" sandbox="allow-scripts allow-forms allow-same-origin" referrerpolicy="no-referrer"></iframe></div>'+
 '<p class="deviceStatus">终端信息仅用于排查 · 其他问题请关闭后重新打开反馈</p>'+
 '<details class="deviceBlock bug-details"><summary>表单无法加载？</summary><a id="cnBugLink" class="secondary full cn-bug-link" target="_blank" rel="noopener noreferrer">直接打开国内表单</a><button id="cnBugBackup" class="secondary full">备用提交（其他网络）</button></details>'+
 '<button id="bugBack" class="secondary full">'+(fromDiagnostics?'返回设备检测':'关闭反馈，继续研学')+'</button></section>';
 // The provider owns the cross-origin receipt. A frame load alone cannot
 // prove success; simply bring its current page into view after navigation.
 // No automatic reset, duplicate submission or false receipt.
 const frame=diag.querySelector('#cnBugFrame'),sheet=frame.closest('.deviceSheet');
 frame.addEventListener('load',()=>{if(frame.isConnected&&!diag.hidden)requestAnimationFrame(()=>{if(frame.isConnected&&!diag.hidden)sheet.scrollTop=0;});});
 frame.src=window.EarthFeedback.domesticURL(snap,true);
 diag.querySelector('#cnBugLink').href=window.EarthFeedback.domesticURL(snap);
 diag.querySelector('#closeDevice').onclick=dismissDevice;
 diag.querySelector('#bugBack').onclick=()=>{if(!fromDiagnostics){dismissDevice();return;}diagState.mode='diagnostics';renderDevice();diag.querySelector('#bugFeedbackOpen').focus({preventScroll:true});};
 diag.querySelector('#cnBugBackup').onclick=renderDatabaseBugFeedback;
 diag.querySelector('#deviceTitle').focus({preventScroll:true});
}
function renderDatabaseBugFeedback(){
 const snap=diagState.bugSnapshot||bugSnapshot(),fromDiagnostics=diagState.fromDiagnostics;
 diag.innerHTML='<section class="deviceSheet bug-sheet"><div class="deviceTop"><div><small>EARTH ONLINE · BUG REPORT</small><h2 id="deviceTitle" tabindex="-1">反馈问题</h2></div><button id="closeDevice" aria-label="关闭问题反馈">×</button></div>'+
 '<button id="cnBugReturn" class="secondary full">← 返回国内反馈表单</button><p class="deviceIntro">告诉我们哪里出了问题，填写后直接提交即可，不需要登录。只发送反馈内容及必要终端信息；请勿填写姓名、手机号、定位或其他个人隐私。</p>'+
 '<section class="deviceBlock"><b>描述问题</b><label for="bugDescription">发生了什么？（必填）</label><textarea id="bugDescription" maxlength="350" rows="3" placeholder="例如：酒店场景点击慢读，没有声音"></textarea><label for="bugType">问题类型</label><select id="bugType"><option>页面布局 / 点击</option><option>听音 / 录音</option><option>3D / 卡顿</option><option>研学手册 / 印章 / 证书</option><option>学习内容错误</option><option>其他问题</option></select></section>'+
 '<details class="deviceBlock bug-details"><summary>补充信息 · 终端已自动识别</summary><label for="bugSteps">怎样复现？（选填）</label><textarea id="bugSteps" maxlength="200" rows="2" placeholder="例如：进入酒店 → 点击慢读 → 没有声音"></textarea><p id="bugContext" class="deviceStatus"></p><label for="bugModel">手机/电脑型号（选填）</label><input id="bugModel" type="text" maxlength="80" placeholder="例如 iPhone 16、华为 Mate 70"><label for="bugOSVersion">系统版本（选填）</label><input id="bugOSVersion" type="text" maxlength="50" placeholder="例如 iOS 26、Android 16"><label for="bugPreview">核对发送内容</label><textarea id="bugPreview" readonly rows="5" aria-label="将要提交的反馈内容"></textarea></details>'+
 '<section class="deviceBlock"><button id="bugSubmit" type="button" class="primary full" disabled>提交反馈</button><p id="bugSubmitState" class="deviceStatus bug-submit-state" role="status" aria-live="polite">反馈仅由维护人员处理，不公开展示。</p><button id="bugCopy" class="secondary full" disabled>复制反馈（网络异常时备用）</button><p id="bugCopyState" class="deviceStatus" role="status"></p></section>'+
 '<button id="bugBack" class="secondary full">'+(fromDiagnostics?'返回设备检测':'关闭反馈，继续研学')+'</button></section>';
 diag.querySelector('#cnBugReturn').onclick=renderBugFeedback;
 const fields=['bugModel','bugOSVersion','bugType','bugDescription','bugSteps'].map(id=>diag.querySelector('#'+id));
 const [model,osVersion,type,desc,steps]=fields,preview=diag.querySelector('#bugPreview'),copy=diag.querySelector('#bugCopy'),submit=diag.querySelector('#bugSubmit');
 const context=['版本：'+snap.version,'位置：'+snap.section+' · '+snap.scene+(snap.stage?' · '+snap.stage:''),'终端：'+snap.system,'浏览器：'+snap.browser,'屏幕：'+snap.screen,'视口：'+snap.viewport,'3D 渲染：'+snap.renderer];
 diag.querySelector('#bugContext').textContent=context.join(' · ');
 let pending=false,finished=false,previous='',receipt='';
 function reportData(){return {...snap,model:model.value.trim(),os_version:osVersion.value.trim(),category:type.value,description:desc.value.trim(),steps:steps.value.trim()}}
 function update(){
  const report=['Earth Online Bug 反馈',...context,'设备型号：'+(model.value.trim()||'未填写'),'系统版本：'+(osVersion.value.trim()||'未填写'),'问题类型：'+type.value,'发生的问题：'+(desc.value.trim()||'未填写'),'复现步骤：'+(steps.value.trim()||'未填写')].join('\n');
  preview.value=report;
  const ready=!!desc.value.trim();copy.disabled=!ready||pending;submit.disabled=!ready||pending||finished;
 }
 fields.forEach(e=>e.addEventListener('input',update));type.addEventListener('change',update);
 copy.onclick=async()=>{try{await navigator.clipboard.writeText(preview.value);diagStatus('bugCopyState','已复制反馈，可发送给提供研学链接的人。')}catch{preview.closest('details').open=true;preview.focus();preview.select();diagStatus('bugCopyState','请选择并长按复制反馈内容。')}};
 submit.onclick=async()=>{
  if(pending||finished||!desc.value.trim())return;
  const data=reportData(),body=JSON.stringify(data);
  try{if(body!==previous||!receipt){receipt=window.EarthFeedback.id();previous=body}}catch{diagStatus('bugSubmitState','提交服务暂时不可用，请复制反馈。');return}
  pending=true;update();fields.forEach(e=>e.disabled=true);submit.textContent='正在提交…';diagStatus('bugSubmitState','正在提交，请稍候。');
  try{
   const id=await window.EarthFeedback.submit({...data,id:receipt});
   if(!submit.isConnected)return;
   finished=true;submit.textContent='已提交 ✓';diagStatus('bugSubmitState','提交成功，感谢反馈！编号：'+id.slice(-12).toUpperCase()+'。你可以继续研学。');
  }catch(error){
   if(submit.isConnected){submit.textContent='重新提交';diagStatus('bugSubmitState',window.EarthFeedback?.message(error)||'暂未成功，内容已保留。')}
  }finally{if(submit.isConnected){pending=false;fields.forEach(e=>e.disabled=finished);update()}}
 };
 diag.querySelector('#closeDevice').onclick=dismissDevice;
 diag.querySelector('#bugBack').onclick=()=>{if(!fromDiagnostics){dismissDevice();return;}diagState.mode='diagnostics';renderDevice();diag.querySelector('#bugFeedbackOpen').focus({preventScroll:true});};
 update();diag.querySelector('#deviceTitle').focus({preventScroll:true});
}
const lessonBug=document.createElement('button');lessonBug.id='lessonBugFeedback';lessonBug.className='lesson-bug-feedback';lessonBug.textContent='反馈';lessonBug.setAttribute('aria-label','反馈当前课程的问题');lessonBug.onclick=()=>openBugFeedback(false);document.querySelector('#lesson .sheethead').insertBefore(lessonBug,document.querySelector('#closeLesson'));
function updateDeviceReport(){const e=diag.querySelector('#deviceReport');if(e){e.value=['Earth Online '+(document.querySelector('meta[name=earth-build]')?.content?.match(/^V\d+\.\d+/)?.[0]||'')+' 本机检测','播放：'+diagResult.audio,'听感反馈：'+diagResult.hearing,'录音：'+diagResult.recording,'性能：'+diagResult.performance,'画质：'+diagResult.quality,'视口：'+innerWidth+'×'+innerHeight,'可见区域：'+(window.visualViewport?Math.round(visualViewport.width)+'×'+Math.round(visualViewport.height):'未提供'),'安全区（上／右／下／左）：'+[getComputedStyle(document.body).paddingTop,getComputedStyle(document.body).paddingRight,getComputedStyle(document.body).paddingBottom,getComputedStyle(document.body).paddingLeft].join(' / '),'说明：没有上传音频、照片、姓名或定位。'].join('\n')}}
function lockDeviceModel(locked){for(const id of ['devicePlay','deviceSlow','deviceReplay']){const b=diag.querySelector('#'+id);if(b)b.disabled=locked}}
async function startDeviceRecord(){diagReplayEpoch++;diagReplayPending=false;const epoch=++diagEpoch,btn=diag.querySelector('#deviceRecord'),stopBtn=diag.querySelector('#deviceStop');btn.disabled=true;stopBtn.disabled=false;stopBtn.textContent='取消授权等待';lockDeviceModel(true);stopAudio();if(diagAudioRequested&&/正在播放|播放请求|准备|加载/.test(diagResult.audio)){diagResult.audio='已停止范读 · 开始录音';updateDeviceReport()}const playback=diag.querySelector('#devicePlayback');playback.pause();playback.hidden=true;diag.querySelector('#deviceReplay').hidden=true;if(diagURL)URL.revokeObjectURL(diagURL);diagURL=null;playback.removeAttribute('src');let stream=null;
 try{diagResult.recording='等待系统麦克风授权';diagStatus('deviceRecordState','等待系统麦克风授权…');updateDeviceReport();stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true}});
  if(epoch!==diagEpoch||diag.hidden||document.hidden){stream.getTracks().forEach(t=>t.stop());return}diagStream=stream;stopBtn.textContent='停止';
  diag.querySelector('#devicePlayback').pause();if(diagURL)URL.revokeObjectURL(diagURL);diagURL=null;
  const mime=['audio/mp4','audio/webm;codecs=opus','audio/webm'].find(t=>typeof MediaRecorder.isTypeSupported==='function'&&MediaRecorder.isTypeSupported(t));
  diagRec=new MediaRecorder(stream,mime?{mimeType:mime}:undefined);const chunks=[],rec=diagRec;
  rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
  rec.onerror=e=>{if(epoch!==diagEpoch||diag.hidden)return;diagStatus('deviceRecordState','录音错误：'+(e.error?.name||'未知错误'));stopDeviceRecord()};
  rec.onstop=()=>{stream.getTracks().forEach(t=>t.stop());if(epoch!==diagEpoch||diag.hidden)return;if(diagTimer)clearTimeout(diagTimer);diagTimer=null;diagStream=null;diagRec=null;btn.disabled=false;lockDeviceModel(false);stopBtn.disabled=true;stopBtn.textContent='停止';
   const blob=new Blob(chunks,{type:rec.mimeType||chunks[0]?.type||mime||'audio/mp4'});if(!blob.size){diagResult.recording='未收到录音数据';diagStatus('deviceRecordState','没有录到音频，请检查麦克风权限并重试。');updateDeviceReport();return}
   diagURL=URL.createObjectURL(blob);let a=diag.querySelector('#devicePlayback');a.src=diagURL;a.hidden=false;diag.querySelector('#deviceReplay').hidden=false;diagResult.recording='录音数据已生成 '+Math.round(blob.size/1024)+'KB · '+(rec.mimeType||blob.type);diagStatus('deviceRecordState','✓ '+diagResult.recording+'。点击回听确认声音。');updateDeviceReport();
  };rec.start();diag.querySelector('#deviceStop').disabled=false;diagResult.recording='录音中';diagStatus('deviceRecordState','● 录音中… 请大声说出英文；8秒后自动停止。');updateDeviceReport();diagTimer=setTimeout(stopDeviceRecord,8000)
 }catch(e){stream?.getTracks().forEach(t=>t.stop());if(epoch!==diagEpoch||diag.hidden)return;diagRec=null;diagStream=null;btn.disabled=false;stopBtn.disabled=true;stopBtn.textContent='停止';lockDeviceModel(false);diagResult.recording='录音未启动：'+e.name;diagStatus('deviceRecordState',diagResult.recording+'。如果在iPhone上，请在Safari网站设置允许麦克风后重试。');updateDeviceReport()}
}
function stopDeviceRecord(){
 if(diagTimer)clearTimeout(diagTimer);diagTimer=null;
 const stopBtn=diag.querySelector('#deviceStop');
 if(!diagRec){
  diagEpoch++;diagStream?.getTracks().forEach(t=>t.stop());diagStream=null;
  diag.querySelector('#deviceRecord').disabled=false;stopBtn.disabled=true;stopBtn.textContent='停止';lockDeviceModel(false);
  diagResult.recording='已取消本次录音';diagStatus('deviceRecordState','已取消本次录音，可重新开始。');updateDeviceReport();return;
 }
 stopBtn.disabled=true;
 try{if(diagRec.state==='recording')diagRec.stop()}catch(e){diagEpoch++;diagStream?.getTracks().forEach(t=>t.stop());diagStream=null;diagRec=null;diag.querySelector('#deviceRecord').disabled=false;lockDeviceModel(false);diagStatus('deviceRecordState','停止录音失败：'+e.name)}
}
function openDevice(mode='diagnostics',phrase='Welcome to London!',zh='欢迎来到伦敦！'){diagReturnFocus=document.activeElement;if(recButton)clearRecord();cleanupDevice();diagState={mode,phrase,zh};diag.hidden=false;window.syncModalFocus();deviceBtn.setAttribute('aria-expanded','true');renderDevice();diag.querySelector('#closeDevice').focus()}
window.openVoicePractice=(phrase,zh,mode='guide')=>openDevice(mode==='pronunciation'?'pronunciation':'guide',phrase,zh);
deviceBtn.onclick=()=>openDevice();
// The separate diagnostics / speaking-lab player must also pause when
// the learner leaves the page. Preserve the local recording for manual replay.
document.addEventListener('visibilitychange',()=>{
 if(!document.hidden||diag.hidden)return;
 const playback=diag.querySelector('#devicePlayback');
 if(playback&&!playback.hidden&&(!playback.paused||diagReplayPending||diagResult.recording.startsWith('已开始回放'))){
  diagReplayEpoch++;diagReplayPending=false;playback.pause();
  diagResult.recording='回听已暂停，可返回后继续回听';
  diagStatus('deviceRecordState',diagResult.recording);
  updateDeviceReport();
 }
 if(diag.querySelector('#deviceRecord')?.disabled)stopDeviceRecord();
});
window.addEventListener('pagehide',cleanupDevice);
window.onDeviceAudioState=msg=>{
 if(diag.hidden||!diagAudioRequested||!diag.querySelector('#deviceAudioState'))return;
 // The browser's playback state is evidence of media activity, not evidence that the learner heard it.
 diagResult.audio=msg;
 if(diagResult.hearing==='未确认')diagStatus('deviceAudioState',msg);
 updateDeviceReport();
};

queueMobileLayout();
