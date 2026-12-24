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
const deviceBtn=document.createElement('button');deviceBtn.id='deviceCheck';deviceBtn.className='device-check';deviceBtn.textContent='设备检测';deviceBtn.setAttribute('aria-label','手机音频录音与性能检查');document.querySelector('header').append(deviceBtn);
let diagReturnFocus=null,diagBenchPending=false;
let diagState={mode:'diagnostics',phrase:'Welcome to London!',zh:'欢迎来到伦敦！'},diagRec=null,diagStream=null,diagURL=null,diagEpoch=0,diagTimer=null,diagResult={audio:'未试听',recording:'未录音',performance:'未测试',quality:'自动'};
const escText=s=>String(s).replace(/[&<>"]/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[x]));
function diagStatus(id,text){const e=diag.querySelector('#'+id);if(e)e.textContent=text;}
function cleanupDevice(){if(diagBenchPending){diagBenchPending=false;diagResult.performance='上次测速已取消';}window.worldDebug?.cancelBenchmark?.();diagEpoch++;if(diagTimer)clearTimeout(diagTimer);diagTimer=null;try{if(diagRec?.state==='recording')diagRec.stop()}catch{}diagStream?.getTracks().forEach(t=>t.stop());diagStream=null;diagRec=null;if(diagURL)URL.revokeObjectURL(diagURL);diagURL=null;diag.querySelector('#devicePlayback')?.pause();stopAudio();}
function dismissDevice(){cleanupDevice();diag.hidden=true;window.syncModalFocus();deviceBtn.setAttribute('aria-expanded','false');if(diagReturnFocus?.isConnected)diagReturnFocus.focus();else if(diagState.mode==='diagnostics')deviceBtn.focus();diagReturnFocus=null;}
function fmtStats(s){return s.renderer+' · '+s.resolution+' · '+s.pixelRatio+'×'+(s.mesh?' · '+s.mesh.resident+'/'+s.mesh.districts+'区已载入':'')}
window.addEventListener('earth-renderer-change',()=>{
 diagResult.performance='渲染方式已切换，需重新测试';
 if(!diag.hidden){diagStatus('deviceRenderInfo',fmtStats(window.worldDebug.stats()));diagStatus('deviceBenchState','3D已切换为兼容渲染，原测速结果失效，可重新测试。');updateDeviceReport();}
});
window.addEventListener('earth-performance-change',()=>{
 diagResult.performance='画质或画面尺寸已变化，需重新测试';
 if(!diag.hidden){diagStatus('deviceRenderInfo',fmtStats(window.worldDebug.stats()));diagStatus('deviceBenchState',diagResult.performance);updateDeviceReport();}
});
function renderDevice(){let isPractice=diagState.mode==='pronunciation',isGuide=diagState.mode==='guide'||isPractice;const secure=window.isSecureContext,canMic=!!navigator.mediaDevices?.getUserMedia&&!!window.MediaRecorder;const s=window.worldDebug.stats();
 diag.innerHTML='<section class="deviceSheet"><div class="deviceTop"><div><small>'+ (isPractice?'SPEAKING LAB · 本机回听':isGuide?'ROWAN · SPEAK WITH ME':'MOBILE TEST · 本机检测')+'</small><h2 id="deviceTitle">'+(isPractice?'英式自然口语 · 本机回听':isGuide?'跟 Rowan 开口说':'手机体验自检')+'</h2></div><button id="closeDevice" aria-label="关闭设备检测">×</button></div>'+
 '<p class="deviceIntro">'+(isGuide?'先听本站英式范读，再录一遍并回听。练习不评分，也不影响护照印章。':'无需登录。用三步验证这部手机能否正常听音、录音和渲染3D。测试数据不上传。')+'</p>'+
 '<section class="deviceBlock"><b>1 · 听与跟读</b><div class="devicePhrase"><strong>'+escText(diagState.phrase)+'</strong><small>'+escText(diagState.zh)+'</small></div><div class="deviceActions"><button id="devicePlay" class="primary">▶ 正常速度</button><button id="deviceSlow" class="secondary">🐢 慢速</button></div><p id="deviceAudioState" class="deviceStatus" role="status">点击播放，确认听到声音。</p><div class="deviceActions"><button id="deviceHeard" class="secondary">听到了</button><button id="deviceSilent" class="secondary">没有声音</button></div></section>'+
 '<section class="deviceBlock"><b>2 · 录音回听</b><small class="deviceStatus">'+(secure&&canMic?'浏览器支持录音接口；真正权限需点击后验证。':!secure?'当前页面不是安全连接；请使用 HTTPS Safari。':'浏览器未提供录音接口；请改用支持录音的 Safari。')+'</small><div class="deviceActions"><button id="deviceRecord" class="primary" '+(secure&&canMic?'':'disabled')+'>● 开始录音</button><button id="deviceStop" class="secondary" disabled>停止</button></div><p id="deviceRecordState" class="deviceStatus" role="status">录制最长 8 秒，仅保留在本次页面。</p><audio id="devicePlayback" controls playsinline preload="metadata" hidden></audio><button id="deviceReplay" class="secondary" hidden>▶ 回听我的声音</button></section>'+
 (isGuide?'':'<section class="deviceBlock"><b>3 · 3D性能</b><p class="deviceStatus" id="deviceRenderInfo">'+escText(fmtStats(s))+'</p><label for="deviceQuality">画质选择</label><select id="deviceQuality"><option value="auto">自动（推荐）</option><option value="smooth">流畅优先</option><option value="quality">细节优先</option></select><div class="deviceActions"><button id="deviceBench" class="primary">测3D渲染速度（约2秒）</button></div><p id="deviceBenchState" class="deviceStatus" role="status">测量当前浏览器画面提交频率及CPU提交耗时，不等同于显示器刷新率或标准跑分。</p></section><section class="deviceBlock"><b>结果</b><textarea id="deviceReport" readonly aria-label="本机检测结果"></textarea><button id="deviceCopy" class="secondary">复制结果（不含录音）</button><p id="deviceCopyState" class="deviceStatus" role="status"></p></section>')+
 '<button id="deviceDone" class="primary full">'+(isPractice?'完成回听，返回口语练习':isGuide?'完成练习，回到向导':'关闭并继续研学')+'</button></section>';
 diag.querySelector('#closeDevice').onclick=dismissDevice;diag.querySelector('#deviceDone').onclick=dismissDevice;
 const phrase=diagState.phrase;prefetchLine(phrase);
 diag.querySelector('#devicePlay').onclick=()=>{diagResult.audio='播放请求';updateDeviceReport();diag.querySelector('#devicePlayback')?.pause();listen(phrase,.92);};
 diag.querySelector('#deviceSlow').onclick=()=>{diagResult.audio='慢速播放请求';updateDeviceReport();diag.querySelector('#devicePlayback')?.pause();listen(phrase,.67);};
 diag.querySelector('#deviceHeard').onclick=()=>{diagResult.audio='用户确认听到';diagStatus('deviceAudioState','✓ 你确认已经听到声音。');updateDeviceReport()};
 diag.querySelector('#deviceSilent').onclick=()=>{diagResult.audio='用户反馈无声音';diagStatus('deviceAudioState','未听到：请调高媒体音量、切换 Safari 并确认蓝牙输出后重试。');updateDeviceReport()};
 diag.querySelector('#deviceRecord').onclick=startDeviceRecord;diag.querySelector('#deviceStop').onclick=stopDeviceRecord;diag.querySelector('#devicePlayback').onplay=()=>stopAudio();
 const replay=diag.querySelector('#deviceReplay');replay.onclick=()=>{const a=diag.querySelector('#devicePlayback');stopAudio();a.play().then(()=>{diagResult.recording='已开始回放（是否听到需本人确认）';diagStatus('deviceRecordState','正在回听本机录音。');updateDeviceReport()}).catch(e=>diagStatus('deviceRecordState','回放未启动：'+e.name+'，请点击音频控件重试。'))};
 if(!isGuide){let q=diag.querySelector('#deviceQuality');q.value=s.mode;diagResult.quality=q.options[q.selectedIndex].text;q.onchange=()=>{diagResult.quality=q.options[q.selectedIndex].text;window.worldDebug.setQuality(q.value);diagStatus('deviceRenderInfo',fmtStats(window.worldDebug.stats()));updateDeviceReport();};
 const b=diag.querySelector('#deviceBench');b.onclick=async()=>{b.disabled=true;diagBenchPending=true;diagResult.performance='正在采样';updateDeviceReport();diagStatus('deviceBenchState','正在采样，请保持页面前台…');try{const r=await window.worldDebug.benchmark();if(!b.isConnected||diag.hidden)return;if(!r){if(!/已变化|已切换/.test(diagResult.performance))diagResult.performance='测试中断（页面、画质或渲染方式改变），请保持前台并重试。';diagStatus('deviceBenchState',diagResult.performance);updateDeviceReport();return}diagStatus('deviceRenderInfo',fmtStats(window.worldDebug.stats()));diagResult.performance=r.fps+' 帧/秒（当前浏览器提交速率），CPU提交平均 '+r.avgRenderMs+'ms/帧；'+fmtStats(r);diagStatus('deviceBenchState',diagResult.performance);updateDeviceReport()}catch(e){if(b.isConnected&&!diag.hidden){diagResult.performance='性能采样未完成：'+e.message;diagStatus('deviceBenchState',diagResult.performance);updateDeviceReport()}}finally{if(b.isConnected){diagBenchPending=false;b.disabled=false}}};
 diag.querySelector('#deviceCopy').onclick=async()=>{let t=diag.querySelector('#deviceReport');try{await navigator.clipboard.writeText(t.value);diagStatus('deviceCopyState','已复制检测结果。')}catch{t.select();diagStatus('deviceCopyState','请长按选中文本后复制。')}};updateDeviceReport();}
}
function updateDeviceReport(){const e=diag.querySelector('#deviceReport');if(e){e.value=['Earth Online '+(document.querySelector('meta[name=earth-build]')?.content?.match(/^V\d+\.\d+/)?.[0]||'')+' 本机检测','播放：'+diagResult.audio,'录音：'+diagResult.recording,'性能：'+diagResult.performance,'画质：'+diagResult.quality,'视口：'+innerWidth+'×'+innerHeight,'可见区域：'+(window.visualViewport?Math.round(visualViewport.width)+'×'+Math.round(visualViewport.height):'未提供'),'安全区（上／右／下／左）：'+[getComputedStyle(document.body).paddingTop,getComputedStyle(document.body).paddingRight,getComputedStyle(document.body).paddingBottom,getComputedStyle(document.body).paddingLeft].join(' / '),'说明：没有上传音频、照片、姓名或定位。'].join('\n')}}
function lockDeviceModel(locked){for(const id of ['devicePlay','deviceSlow','deviceReplay']){const b=diag.querySelector('#'+id);if(b)b.disabled=locked}}
async function startDeviceRecord(){const epoch=++diagEpoch,btn=diag.querySelector('#deviceRecord'),stopBtn=diag.querySelector('#deviceStop');btn.disabled=true;stopBtn.disabled=false;stopBtn.textContent='取消授权等待';lockDeviceModel(true);stopAudio();const playback=diag.querySelector('#devicePlayback');playback.pause();playback.hidden=true;diag.querySelector('#deviceReplay').hidden=true;if(diagURL)URL.revokeObjectURL(diagURL);diagURL=null;playback.removeAttribute('src');let stream=null;
 try{diagStatus('deviceRecordState','等待系统麦克风授权…');stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true}});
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
document.addEventListener('visibilitychange',()=>{if(document.hidden&&!diag.hidden&&diag.querySelector('#deviceRecord')?.disabled)stopDeviceRecord()});
window.addEventListener('pagehide',cleanupDevice);
window.onDeviceAudioState=msg=>{if(!diag.hidden)diagStatus('deviceAudioState',msg)};

queueMobileLayout();
