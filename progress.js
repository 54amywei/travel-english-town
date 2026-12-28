'use strict';
// Portable local-only progress. Self-reported study data, not a server-verified record.
const backupVersion='earth-online-progress-1',backupVersionUndated='earth-online-progress-2';
function safeDate(s){if(typeof s!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(s))return null;const t=Date.parse(s+'T00:00:00Z');return Number.isFinite(t)&&new Date(t).toISOString().slice(0,10)===s?s:null}
function backupPayload(){refreshPassportStorage();refreshProfileStorage();const stamps=allMissions.filter(id=>saved[id]===true).map(id=>({id,date:safeDate(stampDates[id])}));return {format:stamps.some(x=>x.date===null)?backupVersionUndated:backupVersion,course:'uk-travel-english',stamps,checkins:['landmarks','towerbridge'].filter(id=>localProfile.checkins.includes(id))}}
function validateProgress(raw){
 if(!raw||![backupVersion,backupVersionUndated].includes(raw.format)||raw.course!=='uk-travel-english'||!Array.isArray(raw.stamps)||raw.stamps.length>26||!Array.isArray(raw.checkins)||raw.checkins.length>2)throw Error('不是此课程支持的进度备份');
 const topKeys=Object.keys(raw);if(topKeys.some(k=>!['format','course','stamps','checkins'].includes(k)))throw Error('备份包含未知字段，已拒绝导入');
 const list=[],seen=new Set();
 for(const item of raw.stamps){if(!item||Object.keys(item).some(k=>!['id','date'].includes(k))||!allMissions.includes(item.id)||seen.has(item.id)||!(safeDate(item.date)||(raw.format===backupVersionUndated&&item.date===null)))throw Error('印章数据不合法');seen.add(item.id);list.push({id:item.id,date:item.date})}
 if(raw.checkins.some(id=>!['landmarks','towerbridge'].includes(id)))throw Error('打卡记录不合法');
 return {stamps:list,checkins:[...new Set(raw.checkins)]}
}
function insertPrivacyBox(){if(!document.querySelector('.passport-cover')||document.querySelector('#localBackupBox'))return;
 const box=document.createElement('section');box.id='localBackupBox';box.className='local-backup';
 box.innerHTML='<small>PRIVATE STUDY RECORD · 本机数据</small><h3>换手机也能带走研学进度</h3><p>昵称、头像、印章、打卡、最近学习站点与完成的阅读计时仅保存在当前浏览器；录音不上传。备份<strong>只含已盖章场景、日期和地标打卡状态</strong>，无姓名、头像、录音或设备标识；暂不含阅读计时；旧印章若无可靠日期，备份保留为未知。</p><div class="backupActions"><button class="secondary" id="createBackup">生成进度备份</button><label for="importBackup" class="backupFile">导入进度备份</label><input id="importBackup" aria-label="导入进度备份文件" type="file" accept=".json,application/json" style="position:absolute;opacity:0;width:1px;height:1px"></div><details class="backupPaste"><summary>从其他设备粘贴备份文本</summary><label for="backupPasteText">JSON 备份文本（不含个人身份）</label><textarea id="backupPasteText" rows="4" maxlength="65536" placeholder="粘贴进度备份 JSON"></textarea><button id="backupPasteCheck" class="secondary full">预览恢复内容</button></details><div id="backupResult" aria-live="polite"></div><small>自学记录可自行备份和恢复，不构成学校认证、官方语言等级或后台核验记录。</small><details><summary>本机数据说明</summary><p>清除浏览器缓存可能删除进度。内测暂不上传学员资料，如未来启用班级同步须另行说明、征得同意。</p><button id="deleteLocalStudy" class="secondary full">清除本机学习数据</button><div id="deleteConfirm"></div></details>';
 (document.querySelector('.local-pass-profile')||document.querySelector('.passport-cover')).after(box);
 const out=box.querySelector('#backupResult');let pendingBackup=null,request=0;const active=()=>box.isConnected&&!lesson.hidden;
 function invalidate(){request++;pendingBackup=null;out.replaceChildren()}
 box.querySelector('#deleteLocalStudy').onclick=()=>{const e=box.querySelector('#deleteConfirm');e.innerHTML='<p>清除会删除当前浏览器的印章、昵称、头像、打卡状态及阅读计时记录，并清空本次临时作品册（不删除已下载的图片）。建议先备份印章与打卡进度（计时记录不在备份中）。</p><button id="cancelLocalClear" class="secondary full">取消</button><button id="confirmLocalClear" class="secondary full">确认清除（不可撤销）</button>';e.querySelector('#cancelLocalClear').onclick=()=>e.replaceChildren();e.querySelector('#confirmLocalClear').onclick=()=>{
  invalidate();const failed=[];window.EarthCreatorAlbum?.clear();window.EarthPaperJournal?.reset();
  for(const [key,label,onClear] of [[passportKey,'印章',()=>{saved={};stampDates={};passportRaw=null;unsavedStamps={}}],[profileKey,'昵称、头像及打卡',()=>{localProfile={name:'',avatar:'',registered:false,checkins:[]};profileRaw=null;unsavedCheckins=[]}],[lastMissionKey,'最近学习站点',()=>{lastMission=null}],[studyFocusStorageKey,'阅读计时记录',()=>{}]]){
   try{localStorage.removeItem(key);onClear()}catch{failed.push(label)}
  }
  syncProfileUI();state();showPassport();
  const msg=failed.length?'未能清除：'+failed.join('、')+'。浏览器拒绝访问本机存储，请重试或通过浏览器的网站数据设置清除。':'本机学习数据已清除。备份文件如存在，请自行管理。';
  notify(msg);if(failed.length)queueMicrotask(()=>{const target=document.querySelector('#backupResult');if(target){const p=document.createElement('p');p.textContent=msg;target.append(p)}});
 };};
 function preview(raw){
  if(!active())return;refreshPassportStorage();refreshProfileStorage();pendingBackup=validateProgress(raw);const data=pendingBackup,token=request;out.replaceChildren();
  const msg=document.createElement('p');msg.dataset.backupCount='';const previewText=()=>{const n=data.stamps.filter(x=>!saved[x.id]).length;msg.textContent='已识别 '+data.stamps.length+' 枚印章；合并将增加 '+n+' 枚，不删除当前进度。'};previewText();
  const confirm=document.createElement('button');confirm.className='primary full';confirm.textContent='确认合并恢复';
  confirm.onclick=()=>{
   syncSharedStudy();if(!active()||token!==request||pendingBackup!==data)return;confirm.disabled=true;pendingBackup=null;
   const stampsStored=addPassportStamps(data.stamps);
   const profileStored=persistProfile({checkins:data.checkins});const status=stampsStored&&profileStored?'学习进度已合并恢复':'本次合并已显示，但'+(!stampsStored&&!profileStored?'印章及打卡':!stampsStored?'印章':'打卡资料')+'未能持久保存。请先生成进度备份，避免刷新丢失。';
   showPassport();notify(status);
   if(!stampsStored||!profileStored)queueMicrotask(()=>{const target=document.querySelector('#backupResult');if(target){const p=document.createElement('p');p.textContent=status;target.append(p)}});
  };out.append(msg,confirm)
 }
 function error(msg){pendingBackup=null;out.replaceChildren();const m=document.createElement('p');m.textContent='无法导入：'+msg;out.append(m)}
 box.querySelector('#createBackup').onclick=()=>{invalidate();const data=backupPayload();const json=JSON.stringify(data,null,2);out.replaceChildren();const p=document.createElement('p');p.textContent='已生成 '+data.stamps.length+'/26 进度备份。不包含个人身份或录音。';const a=document.createElement('a');a.className='certificate-download';a.href='data:application/json;charset=utf-8,'+encodeURIComponent(json);a.download='Earth-Online-Progress.json';a.textContent='下载备份 JSON';const copy=document.createElement('button');copy.className='secondary full';copy.textContent='复制备份文本';const textarea=document.createElement('textarea');textarea.className='backupText';textarea.readOnly=true;textarea.value=json;textarea.setAttribute('aria-label','进度备份JSON');textarea.hidden=true;copy.onclick=async()=>{try{await navigator.clipboard.writeText(json);notify('备份已复制，可粘贴到自己的备忘录或另一台设备')}catch{textarea.hidden=false;textarea.select();notify('复制接口不可用，请长按文本复制')}};out.append(p,a,copy,textarea);};
 box.querySelector('#importBackup').onchange=async e=>{const file=e.target.files?.[0];if(!file)return;e.target.value='';invalidate();const token=request;try{if(file.size>64*1024)throw Error('文件超过64KB');const raw=JSON.parse(await file.text());if(active()&&token===request)preview(raw)}catch(e){if(active()&&token===request)error(e.message)}};
 box.addEventListener('study-storage-update',e=>{if(!box.isConnected)return;if(e.detail?.cleared){invalidate();return}
  if(pendingBackup){const m=out.querySelector('[data-backup-count]');if(m)m.textContent='已识别 '+pendingBackup.stamps.length+' 枚印章；合并将增加 '+pendingBackup.stamps.filter(x=>!saved[x.id]).length+' 枚，不删除当前进度。';}
  else if(out.querySelector('.backupText')){invalidate();const p=document.createElement('p');p.textContent='本机进度已在另一页面更新，请重新生成备份。';out.append(p)}
 });
 const paste=box.querySelector('#backupPasteText');paste.addEventListener('input',invalidate);
 box.querySelector('#backupPasteCheck').onclick=()=>{invalidate();try{let t=paste.value;if(t.length>65536)throw Error('文本过长');preview(JSON.parse(t))}catch(e){error(e.message)}};


}
new MutationObserver(insertPrivacyBox).observe(document.querySelector('#lessonBody'),{childList:true,subtree:false});
