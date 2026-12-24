// Only a deliberate submit invokes the anonymous receipt endpoint. No credentials or profile data.
(() => {
 const endpoint='https://earth-online-feedback.iamywei.chatgpt.site/feedback';
 function id(){
  if(crypto.randomUUID)return crypto.randomUUID();
  const b=crypto.getRandomValues(new Uint8Array(16));b[6]=(b[6]&15)|64;b[8]=(b[8]&63)|128;
  const s=Array.from(b,n=>n.toString(16).padStart(2,'0')).join('');return s.slice(0,8)+'-'+s.slice(8,12)+'-'+s.slice(12,16)+'-'+s.slice(16,20)+'-'+s.slice(20);
 }
 async function submit(payload){
  const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),12000);
  try{
   const response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},credentials:'omit',cache:'no-store',redirect:'error',body:JSON.stringify(payload),signal:ctrl.signal});
   let result;try{result=await response.json()}catch{}
   if(response.ok&&result?.ok===true&&result.id===payload.id)return result.id;
   throw new Error(response.status===429?'busy':response.status===400?'invalid':'network');
  }finally{clearTimeout(timer)}
 }
 function message(error){return error?.message==='busy'?'反馈暂时较多，请稍后重试；内容已保留。':error?.message==='invalid'?'反馈内容未通过检查，请核对后重试；内容已保留。':'暂未收到提交成功回执，请检查网络后重试；内容已保留，也可以复制反馈。'}
 window.EarthFeedback=Object.freeze({id,submit,message});
})();
