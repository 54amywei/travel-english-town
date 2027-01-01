/* Earth Online: session-only creative souvenirs.
 * Holds at most one recent generated artifact per allowlisted anonymous route.
 * No storage APIs, network calls, user identity, drafts, or learning progress.
 */
(function(root){
'use strict';
const types=Object.freeze({
 'paper-landmarks':{title:'大本钟 · 原创纸艺',subtitle:'Westminster · London',names:['Earth-Online-landmarks-front.png','Earth-Online-landmarks-back.png']},
 'paper-towerbridge':{title:'伦敦塔桥 · 原创纸艺',subtitle:'River Thames · London',names:['Earth-Online-towerbridge-front.png','Earth-Online-towerbridge-back.png']},
 'paper-hiking':{title:'七姐妹白崖 · 原创纸艺',subtitle:'East Sussex · English Channel',names:['Earth-Online-hiking-front.png','Earth-Online-hiking-back.png']},
 'fountain':{title:'广场喷泉 · 探索明信片',subtitle:'Bloomsbury Square · London',names:['Earth-Online-Bloomsbury-Discovery.png']},
 'art-light':{title:'光与色 · 原创配色习作',subtitle:'National Gallery · Colour study',names:['Earth-Online-Quiet-Pond.png']},
 'magic':{title:'9¾站台 · 魔法拍照',subtitle:'King’s Cross · London',names:['Earth-Online-Kings-Cross.png']}
});
const memory=new Map(),maxImage=8_000_000,maxTotal=20_000_000;
let mounted=null,createCallback=null,confirmation=null;
function validPng(value){
 // All existing producers use Canvas.toDataURL; do not accept remote URL or other MIME.
 return typeof value==='string'&&value.startsWith('data:image/png;base64,iVBORw0KGgo')&&value.length<=maxImage;
}
function previewImage(preview,source,alt){
 // Reserve the real PNG ratio before lazy decoding so controls don't jump.
 try {
  const bytes=root.atob(source.slice(source.indexOf(',')+1,source.indexOf(',')+33));
  const uint=offset=>{let n=0;for(let i=offset;i<offset+4;i++)n=n*256+bytes.charCodeAt(i);return n};
  const width=uint(16),height=uint(20);
  if(bytes.slice(12,16)==='IHDR'&&width>0&&width<=4096&&height>0&&height<=4096){preview.width=width;preview.height=height}
 }catch{}
 preview.alt=alt;preview.src=source;
}
function register(key,images){
 const type=Object.prototype.hasOwnProperty.call(types,key)?types[key]:null;
 if(!type||!Array.isArray(images)||images.length!==type.names.length||!images.every(validPng))return false;
 const previous=memory.get(key),bytes=images.reduce((sum,image)=>sum+image.length,0);
 let used=0;for(const [id,item] of memory)if(id!==key)used+=item.bytes;
 if(used+bytes>maxTotal)return false; // Never silently evict another creation; download in place still works.
 if(previous)memory.delete(key);
 memory.set(key,{images:images.slice(),bytes});
 render();return true;
}
function el(tag,cls,text){const e=root.document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}
function button(text,cls='secondary'){const b=el('button',cls,text);b.type='button';return b}
function active(){return mounted&&mounted.isConnected}
function live(node){return !!node?.isConnected&&active()&&mounted.open&&mounted.contains(node)&&!node.closest('[hidden],[inert]');}
function dismissConfirmation(restoreFocus=false){
 if(!confirmation)return;
 const {panel,trigger}=confirmation;confirmation=null;
 panel.remove();trigger.removeAttribute('aria-expanded');trigger.removeAttribute('aria-controls');
 if(restoreFocus&&trigger.isConnected)trigger.focus({preventScroll:true});
}
function requestConfirmation(trigger,key){
 if(!live(trigger))return;
 if(confirmation?.trigger===trigger)return;
 dismissConfirmation(false);
 const n=memory.size,all=key==null;if(!n||(!all&&!memory.has(key)))return;
 const panel=el('div','eo-creation-confirm');panel.id='eoCreationConfirm';
 panel.setAttribute('role','group');panel.setAttribute('aria-labelledby','eoCreationConfirmText');
 const question=el('p','',all?'清空本次作品册中的 '+n+' 件作品？':'从本次作品册移除「'+types[key].title+'」？');question.id='eoCreationConfirmText';
 const detail=el('p','eo-creation-confirm-note','作品仅在本页临时保留，删除后无法恢复。不影响已下载的 PNG 或研学印章。');
 const actions=el('div','eo-creation-confirm-actions');
 const cancel=button('取消 · 保留作品','secondary eo-creation-cancel');
 const confirm=button(all?'确认清空':'确认移除','secondary eo-creation-confirm-yes');
 actions.append(cancel,confirm);panel.append(question,detail,actions);
 trigger.after(panel);trigger.setAttribute('aria-expanded','true');trigger.setAttribute('aria-controls',panel.id);confirmation={panel,trigger};
 cancel.onclick=()=>{if(live(cancel)&&confirmation?.panel===panel)dismissConfirmation(true)};
 panel.onkeydown=e=>{if(e.key==='Escape'&&live(panel)&&confirmation?.panel===panel){e.preventDefault();e.stopPropagation();dismissConfirmation(true)}};
 confirm.onclick=()=>{if(!live(confirm)||confirmation?.panel!==panel)return;const summary=mounted?.querySelector('summary');dismissConfirmation(false);if(all)clear();else remove(key);summary?.focus({preventScroll:true});};
 cancel.focus({preventScroll:true});
 const sheet=panel.closest('#lesson');if(sheet){const p=panel.getBoundingClientRect(),s=sheet.getBoundingClientRect(),top=s.top+Math.max(85,(s.height-p.height)/2);sheet.scrollTo({top:sheet.scrollTop+p.top-top,behavior:'instant'})}else panel.scrollIntoView({block:'center',behavior:'instant'});
}
function clear(){
 memory.clear();render();
}
function remove(key){const result=memory.delete(key);render();return result}
function count(){return memory.size}
function mount(parent,after,onCreate){
 if(!root.document||!parent)return null;
 if(active()&&parent.contains(mounted))return mounted;
 dismissConfirmation(false);
 const details=el('details','eo-creation-album');details.id='eoCreatorAlbum';
 const summary=el('summary','eo-creation-summary');
 summary.append(el('span','eo-creation-icon','▤'));
 const titles=el('span','eo-creation-title');titles.append(el('b','','本次旅程作品册'));titles.append(el('small','','发现 · 互动 · 创作成果'));
 summary.append(titles,el('span','eo-creation-count','0 件'));
 const inside=el('div','eo-creation-content');
 const notice=el('p','eo-creation-note','此处只回看当前标签页最近生成的纸艺、喷泉和站台纪念品。每类只保留最近一件；重新制作同类会替换旧作品。刷新或关闭页面会清空，请及时保存 PNG；不上传，不计正式印章，不改变打卡或证书。');
 const list=el('div','eo-creation-list');
 const clearButton=button('清空本次作品','secondary full eo-creation-clear');clearButton.setAttribute('aria-label','清空当前页面的临时作品，不会删除已下载图片或学习进度');
 clearButton.onclick=()=>requestConfirmation(clearButton,null);
 details.addEventListener('toggle',()=>{if(!details.open)dismissConfirmation(false)});
 inside.append(notice,list,clearButton);details.append(summary,inside);
 if(after&&after.isConnected&&parent.contains(after))after.after(details);else parent.append(details);
 mounted=details;createCallback=typeof onCreate==='function'?onCreate:null;
 render();return details;
}
function render(){
 dismissConfirmation(false);
 if(!active()){mounted=null;createCallback=null;return;}
 const n=memory.size,summary=mounted.querySelector('summary'),counter=mounted.querySelector('.eo-creation-count'),list=mounted.querySelector('.eo-creation-list'),clearButton=mounted.querySelector('.eo-creation-clear');
 counter.textContent=n+' 件';clearButton.hidden=!n;
 list.replaceChildren();if(!n){
  list.append(el('p','eo-creation-empty','还没有作品。在大本钟、伦敦塔桥或七姐妹白崖选择「原创纸艺」，也可以去广场喷泉观察、国王十字站台拍照。完成的作品会在这里出现。'));
  if(createCallback){
   const next=button('去大本钟 · 创作第一张明信片','primary full');next.onclick=()=>{if(live(next)&&createCallback)createCallback('landmarks')};list.append(next);
  }
  return;
 }
 for(const [key,item] of [...memory].reverse()){
  const type=types[key],card=el('article','eo-creation-card');
  card.append(el('h3','',type.title),el('small','',type.subtitle));
  const preview=el('img','eo-creation-preview');preview.loading='lazy';preview.decoding='async';previewImage(preview,item.images[0],type.title+' · '+(item.images.length===2?'正面':'纪念卡'));
  if(item.images.length===2){
   const tabs=el('div','eo-creation-tabs');
   const front=button('正面'),back=button('背面');front.setAttribute('aria-pressed','true');back.setAttribute('aria-pressed','false');
   const select=index=>{previewImage(preview,item.images[index],type.title+' · '+(index?'背面':'正面'));front.setAttribute('aria-pressed',String(!index));back.setAttribute('aria-pressed',String(!!index))};
   front.onclick=()=>{if(live(front)&&memory.get(key)===item)select(0)};back.onclick=()=>{if(live(back)&&memory.get(key)===item)select(1)};
   tabs.append(front,back);card.append(tabs);
  }
  card.append(preview);
  const actions=el('div','eo-creation-actions');
  item.images.forEach((src,index)=>{
   const link=el('a','certificate-download',item.images.length===2?(index?'保存背面 PNG':'保存正面 PNG'):'保存 PNG');link.href=src;link.download=type.names[index];const guard=e=>{if(!live(link)||memory.get(key)!==item)e.preventDefault()};link.addEventListener('click',guard);link.addEventListener('auxclick',guard);actions.append(link);
  });
  const del=button('移除这件作品','secondary eo-creation-remove');
  del.setAttribute('aria-label','从本次作品册移除 '+type.title+'（不删除已下载的图片）');
  del.onclick=()=>requestConfirmation(del,key);
  actions.append(del);card.append(actions);list.append(card);
 }
}
function appendReturn(output,registered,onOpen){
 if(!output||!root.document)return;
 if(!registered){output.append(el('p','eo-creation-note','这张图片未能放入本次作品册；请直接保存上方 PNG。'));return;}
 const btn=button('✓ 已收录 · 在本次作品册查看','secondary full eo-creation-return');btn.onclick=()=>{if(btn.isConnected&&output.contains(btn)&&!btn.closest('[hidden],[inert]')&&typeof onOpen==='function')onOpen()};output.append(btn);
}
// A BFCache return is still the same tab/document. Actual page disposal releases
// references; a new page or refresh starts with empty in-memory state.
if(typeof root.addEventListener==='function'){
 // The lesson panel catches Escape at document capture. Cancel the nearer
 // confirmation first when focus is inside it, without closing the lesson.
 root.addEventListener('keydown',e=>{if(e.key==='Escape'&&confirmation?.panel?.isConnected&&confirmation.panel.contains(e.target)){e.preventDefault();e.stopImmediatePropagation();dismissConfirmation(true)}},true);
 root.addEventListener('pagehide',event=>{if(!event.persisted){clear();mounted=null;createCallback=null}});
}
const api=Object.freeze({register,mount,appendReturn,clear,remove,count,types});
root.EarthCreatorAlbum=api;
if(typeof module==='object'&&module.exports)module.exports=api;
})(typeof window==='object'?window:globalThis);
