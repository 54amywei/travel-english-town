/* Same-origin version check. Never reload ongoing learning automatically. */
(function(){
 'use strict';
 const button=document.getElementById('versionCheck'),status=document.getElementById('versionStatus');
 if(!button||!status)return;
 const own=document.querySelector('meta[name="earth-build"]')?.content||'';
 const numbers=v=>/^V(\d+)\.(\d+)(?:\.(\d+))?[-a-z0-9]*$/i.exec(v)?.slice(1,4).map(n=>Number(n||0));
 const short=v=>v.match(/^V\d+\.\d+(?:\.\d+)?/i)?.[0]||'版本';
 const cmp=(a,b)=>{const x=numbers(a),y=numbers(b);if(!x||!y)return null;for(let i=0;i<3;i++){if(x[i]!==y[i])return x[i]-y[i]}return 0};
 const base=new URL('./',location.href);
 let available=null,inflight=false,last=0,updating=false,interrupted=false;
 const learnOpen=()=>Boolean(document.querySelector('#lesson:not([hidden]),#profileOverlay:not([hidden]),#deviceOverlay:not([hidden]),#photoOverlay:not([hidden]),#mapPanel:not([hidden]),#guideCard:not([hidden])'));
 function show(state,text,help){button.dataset.state=state;status.textContent=text;button.title=help;button.setAttribute('aria-label',help)}
 function freshURL(prefix){let u=new URL(base);u.searchParams.set(prefix,String(Date.now()));return u}
 function showNew(help='点击确认新版并刷新；已经保存的印章不会丢失，未完成练习会重新开始。'){
  show('new',short(available)+' · 点击更新','发现 '+short(available)+' 新版。'+help);
 }
 function waitForSync(){
  show('error',short(available||own)+' · 等待同步','服务器尚未确认最新版本，保留当前页面。稍后点击重试。');
 }
 async function readBuild(url,cache){
  const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),12000);
  try{
   const r=await fetch(url,{cache,credentials:'same-origin',signal:controller.signal,redirect:'error'});
   if(!r.ok||new URL(r.url).origin!==location.origin)throw Error('unavailable');
   const html=await r.text(),doc=new DOMParser().parseFromString(html,'text/html'),remote=doc.querySelector('meta[name="earth-build"]')?.content||'';
   if(cmp(remote,own)===null)throw Error('unknown');
   return remote;
  }finally{clearTimeout(timeout)}
 }
 async function check(manual,resumed=false){
  if(inflight){if(manual&&!updating)show('checking',short(own)+' · 检查中','正在检查最新版本，请稍候。');return;}
  if(!manual&&Date.now()-last<(resumed?60000:300000))return;
  last=Date.now();inflight=true;
  if(manual)show('checking',short(own)+' · 检查中','正在检查最新版本');
  try{
   const remote=await readBuild(freshURL('versionCheck'),'no-store'),comparison=cmp(remote,own);
   // An older CDN response cannot erase a newer version already seen in this session.
   if(available&&cmp(remote,available)<0){waitForSync();return;}
   if(comparison>0){available=remote;showNew();}
   else if(comparison===0){available=null;show('current',short(own)+' · 已是最新','当前 '+short(own)+' 已是最新版本。再次点击重新检查。');}
   else waitForSync();
  }catch(e){
   show('error',short(available||own)+' · 点击重试','暂时无法确认最新版本，当前页面仍可继续使用。请稍后点击重试。');
  }finally{inflight=false}
 }
 async function upgrade(){
  if(inflight){if(!updating)show('checking',short(available)+' · 检查中','正在确认新版，完成检查后再点击更新。');return;}
  if(learnOpen()){showNew('请先退出当前学习或导览，再点击更新。');return;}
  const requested=available,url=freshURL('v');
  updating=true;interrupted=false;inflight=true;last=Date.now();
  show('checking',short(requested)+' · 确认中','正在确认新版可访问，当前页面仍可使用。');
  try{
   // Revalidate the exact target before leaving the working page. A cached
   // announcement alone is not enough to navigate; reload warms this URL's
   // HTTP cache when the server permits it.
   const remote=await readBuild(url,'reload');
   if(cmp(remote,own)<=0||cmp(remote,requested)<0){waitForSync();return;}
   available=remote;
   // The person may start a new lesson while a slow request is still pending.
   if(interrupted||document.hidden||learnOpen()||button.closest('[inert]')){
    showNew('当前页面未刷新，完成手头学习后再更新。');return;
   }
   show('checking',short(remote)+' · 更新中','已确认新版，正在打开。');
   location.assign(url.href);
  }catch(e){
   show('error',short(requested)+' · 点击重试','新版暂不可访问，保留当前页面和进度；网络恢复后再试。');
  }finally{updating=false;inflight=false}
 }
 button.addEventListener('click',()=>{if(available)upgrade();else check(true);});
 function noteInteraction(e){if(updating&&!button.contains(e.target))interrupted=true;}
 for(const event of ['pointerdown','click','keydown','input'])document.addEventListener(event,noteInteraction,true);
 setTimeout(()=>{if(!document.hidden)check(false)},1200);
 document.addEventListener('visibilitychange',()=>{if(document.hidden){if(updating)interrupted=true;}else check(false,true);});
 window.addEventListener('pageshow',()=>{if(!document.hidden)check(false,true)});
 setInterval(()=>{if(!document.hidden)check(false)},300000);
})();
