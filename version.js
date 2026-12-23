/* Same-origin version check. Do not reload in-progress lessons automatically. */
(function(){
 'use strict';
 const button=document.getElementById('versionCheck'),status=document.getElementById('versionStatus');
 if(!button||!status)return;
 const own=document.querySelector('meta[name="earth-build"]')?.content||'';
 const numbers=v=>/^V(\d+)\.(\d+)(?:\.(\d+))?[-a-z0-9]*$/i.exec(v)?.slice(1,4).map(n=>Number(n||0));
 const short=v=>v.match(/^V\d+\.\d+(?:\.\d+)?/i)?.[0]||'版本';
 const cmp=(a,b)=>{const x=numbers(a),y=numbers(b);if(!x||!y)return null;for(let i=0;i<3;i++){if(x[i]!==y[i])return x[i]-y[i]}return 0};
 const base=new URL('./',location.href);
 let available=null,inflight=false,last=0;
 function show(state,text,help){button.dataset.state=state;status.textContent=text;button.title=help;button.setAttribute('aria-label',help)}
 function freshURL(prefix){let u=new URL(base);u.searchParams.set(prefix,String(Date.now()));return u}
 async function check(manual){
  if(inflight||(!manual&&Date.now()-last<300000))return;
  last=Date.now();inflight=true;
  if(manual)show('checking',short(own)+' · 检查中','正在检查最新版本');
  const timer=new AbortController(),timeout=setTimeout(()=>timer.abort(),12000);
  try{
   const r=await fetch(freshURL('versionCheck'),{cache:'no-store',credentials:'same-origin',signal:timer.signal,redirect:'error'});
   if(!r.ok||new URL(r.url).origin!==location.origin)throw Error('unavailable');
   const html=await r.text(),doc=new DOMParser().parseFromString(html,'text/html'),remote=doc.querySelector('meta[name="earth-build"]')?.content||'';
   const comparison=cmp(remote,own);
   if(comparison===null)throw Error('unknown');
   if(comparison>0){
    available=remote;show('new',short(remote)+' · 点击更新','发现 '+short(remote)+' 新版。点击刷新，已保存印章不会丢失，当前未完成练习将重新开始。');
   }else if(comparison===0){
    available=null;show('current',short(own)+' · 已是最新','当前 '+short(own)+' 已是最新版本。再次点击重新检查。');
   }else{
    // A stale CDN response must never trigger a downgrade.
    available=null;show('error',short(own)+' · 等待同步','服务器还在同步当前版本，请稍后再检查。');
   }
  }catch(e){
   if(manual||!available)show('error',short(own)+' · 点击重试','暂时无法确认最新版本，请稍后点击重试。');
  }finally{clearTimeout(timeout);inflight=false;}
 }
 button.addEventListener('click',()=>{
  if(available){location.assign(freshURL('v').href);return;}
  check(true);
 });
 // First check and checks when returning to this tab; never interrupt a lesson or record personal data.
 setTimeout(()=>{if(!document.hidden)check(false)},1200);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)check(false)});
 window.addEventListener('pageshow',()=>{if(!document.hidden)check(false)});
 setInterval(()=>{if(!document.hidden)check(false)},300000);
})();
