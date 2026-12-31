/* Earth Online · Original UK study coach. Lazy, optional, local learning; not an actual vehicle. */
(function(root){
'use strict';
const views=[
 {en:'Aisle',zh:'过道',p:[0,1.62,-4.79,0,-.042,19],note:'Keep the aisle clear. · 保持过道畅通。'},
 {en:'Seat',zh:'座椅',p:[-.10,1.47,-2.02,0,-.1055,20],note:'Find your seat. · 找到自己的座位。'},
 {en:'Window',zh:'窗边',p:[.09,1.35,-2.4,.609,-.082,23],note:'A window seat. · 靠窗的座位。'},
 {en:'Luggage rack',zh:'行李架',p:[0,1.5,-4.67,.559,.42,18],note:'The overhead luggage rack. · 头顶的行李架。'}
];
let cachedAsset=null;
function fetchAsset(){
 if(!cachedAsset)cachedAsset=root.fetch('assets/UK-Rail-Coach-M.glb').then(r=>{if(!r.ok)throw Error('model unavailable');return r.arrayBuffer()}).then(b=>{if(b.byteLength!==719700)throw Error('Unexpected model size');return b}).catch(e=>{cachedAsset=null;throw e});
 return cachedAsset;
}
function createRenderer(canvas,asset){
 const gl=canvas.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'low-power'});if(!gl)throw Error('WebGL2 unavailable');
 const buffers=[],vaos=[],shaders=[];let program;
 function dispose(){for(const vao of vaos)gl.deleteVertexArray(vao);for(const b of buffers)gl.deleteBuffer(b);for(const s of shaders)gl.deleteShader(s);if(program)gl.deleteProgram(program);}
 try{
  program=gl.createProgram();
  function shader(type,src){let s=gl.createShader(type);shaders.push(s);gl.shaderSource(s,'#version 300 es\nprecision highp float;\n'+src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error('Shader compile');gl.attachShader(program,s)}
  shader(gl.VERTEX_SHADER,`
  layout(location=0)in vec3 vert;layout(location=1)in vec3 normal;layout(location=2)in vec3 col;
  uniform vec3 eye;uniform vec4 view;out vec3 P,N,C;
  void main(){
   P=vert;N=normal;C=col;vec3 v=vert-eye;float y=view.x,p=view.y;
   vec3 F=vec3(sin(y)*cos(p),sin(p),cos(y)*cos(p)),R=vec3(-cos(y),0.,sin(y));float z=dot(v,F);
   gl_Position=vec4(dot(v,R)*view.z,dot(v,cross(R,F))*view.w,z*1.004008-.08016,z);
  }`);
  shader(gl.FRAGMENT_SHADER,`
  in vec3 P,N,C;uniform vec3 base,glow,eye;uniform bool horizon;out vec4 rgba;
  void main(){
    vec3 n=normalize(N),L=normalize(vec3(1.,.51,-.87));if(dot(n,eye-P)<0.)n=-n;
    vec3 e=vec3(.47,.46,.44)+max(n.y,0.)*.51*vec3(1.,.87,.72);
    float h=P.y+(1.45-P.x)*.51;
    float win=smoothstep(.93,1.02,h)*(1.-smoothstep(1.83,1.96,h));
    float band=abs(mod(P.z-(1.45-P.x)*.87+1.05,1.9)-.95);
    float sun=win*(1.-smoothstep(.73,.90,band));
    e+=max(dot(n,L),0.)*(vec3(.44,.52,.62)+vec3(1.,.76,.49)*sun*1.75);
    e+=vec3(.42,.46,.57)*max(dot(n,normalize(vec3(-1.,.42,-.3))),0.);
    float ao=mix(.46,1.,smoothstep(.0,.59,P.y)+.41*(1.-smoothstep(.34,.53,abs(P.x)))*(1.-smoothstep(.02,.4,P.y)));
    vec3 rgb=horizon?C*1.64:base*e*ao+glow;rgb=rgb*(2.51*rgb+.03)/(rgb*(2.43*rgb+.59)+.14);
    rgba=vec4(pow(clamp(rgb,0.,1.),vec3(.45455)),1.);
  }`);
  gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('Shader link');gl.useProgram(program);gl.enable(gl.DEPTH_TEST);gl.clearColor(.12,.24,.22,1);
  const u=Object.fromEntries(['eye','view','base','glow','horizon'].map(k=>[k,gl.getUniformLocation(program,k)]));
  const d=new DataView(asset),n=d.getUint32(12,true),j=JSON.parse(new TextDecoder().decode(new Uint8Array(asset,20,n)));
  if(d.getUint32(0,true)!==0x46546c67||d.getUint32(4,true)!==2||j.nodes.some(n=>n.matrix||n.translation||n.rotation||n.scale||n.children)||j.images?.length||j.buffers?.some(b=>b.uri))throw Error('Unexpected model');
  const objects=[];
  for(const mesh of j.meshes)for(const p of mesh.primitives){
   const vao=gl.createVertexArray();vaos.push(vao);gl.bindVertexArray(vao);
   function put(id,i){const a=j.accessors[id],v=j.bufferViews[a.bufferView],target=i<0?gl.ELEMENT_ARRAY_BUFFER:gl.ARRAY_BUFFER,x=gl.createBuffer();buffers.push(x);
    gl.bindBuffer(target,x);gl.bufferData(target,new Uint8Array(asset,n+28+(v.byteOffset||0),v.byteLength),gl.STATIC_DRAW);
    if(i>=0){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,+a.type.slice(-1),a.componentType,!!a.normalized,v.byteStride||0,a.byteOffset||0)}return a;
   }
   put(p.attributes.POSITION,0);put(p.attributes.NORMAL,1);const horizon=p.attributes.COLOR_0!=null;if(horizon)put(p.attributes.COLOR_0,2);
   const a=put(p.indices,-1),m=j.materials[p.material];objects.push({vao,a,horizon,base:(m.pbrMetallicRoughness.baseColorFactor||[1,1,1]).slice(0,3),glow:m.emissiveFactor||[0,0,0]});
  }
  gl.bindVertexArray(null);
  function draw(i){
   const b=canvas.getBoundingClientRect();if(!b.width||!b.height||gl.isContextLost())return false;
   // Bounded back buffer instead of native-DPR rendering; no continuous animation.
   const scale=Math.min(.82,440/Math.max(b.width,b.height));
   const w=Math.max(1,Math.round(b.width*scale)),h=Math.max(1,Math.round(b.height*scale));
   if(canvas.width!==w)canvas.width=w;if(canvas.height!==h)canvas.height=h;
   const [x,y,z,yaw,pitch,lens]=views[i].p,k=Math.max(w,h)*lens/18;
   gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(program);gl.uniform3f(u.eye,x,y,z);gl.uniform4f(u.view,yaw,pitch,k/w,k/h);
   for(const obj of objects){gl.bindVertexArray(obj.vao);gl.uniform3fv(u.base,obj.base);gl.uniform3fv(u.glow,obj.glow);gl.uniform1i(u.horizon,+obj.horizon);gl.drawElements(gl.TRIANGLES,obj.a.count,obj.a.componentType,obj.a.byteOffset||0)}
   gl.bindVertexArray(null);return true;
  }
  return {draw,dispose};
 }catch(e){dispose();throw e}
}
const fallbackMarkup='<svg viewBox="0 0 260 156" role="img" aria-label="原创车厢示意：左右两排座位和中央过道，行李架在上方" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="9" width="240" height="138" rx="14" fill="#e9ddc3" stroke="#647e72" stroke-width="2"/><rect x="104" y="19" width="52" height="118" rx="7" fill="#c9c7b3"/><path d="M130 27v102" stroke="#e9ddc3" stroke-width="2" stroke-dasharray="5 6"/><g fill="#27695c" stroke="#184840" stroke-width="1.4"><rect x="29" y="27" width="26" height="31" rx="7"/><rect x="64" y="27" width="26" height="31" rx="7"/><rect x="170" y="27" width="26" height="31" rx="7"/><rect x="205" y="27" width="26" height="31" rx="7"/><rect x="29" y="67" width="26" height="31" rx="7"/><rect x="64" y="67" width="26" height="31" rx="7"/><rect x="170" y="67" width="26" height="31" rx="7"/><rect x="205" y="67" width="26" height="31" rx="7"/><rect x="29" y="107" width="26" height="22" rx="7"/><rect x="64" y="107" width="26" height="22" rx="7"/><rect x="170" y="107" width="26" height="22" rx="7"/><rect x="205" y="107" width="26" height="22" rx="7"/></g><g stroke="#658a9a" stroke-width="4" stroke-linecap="round"><path d="M16 34v22m0 14v22m0 14v22M244 34v22m0 14v22m0 14v22"/></g><g stroke="#8b8060" stroke-width="3" stroke-dasharray="5 3"><path d="M23 23v110M237 23v110"/></g><g data-rail-mark="0" fill="#f4d18a" fill-opacity=".35" stroke="#966522" stroke-width="2"><rect x="105" y="19" width="50" height="118" rx="7"/></g><g data-rail-mark="1" hidden fill="none" stroke="#edc875" stroke-width="4"><rect x="29" y="67" width="26" height="31" rx="7"/><rect x="64" y="67" width="26" height="31" rx="7"/><rect x="170" y="67" width="26" height="31" rx="7"/><rect x="205" y="67" width="26" height="31" rx="7"/></g><g data-rail-mark="2" hidden fill="none" stroke="#e6ad4f" stroke-width="5" stroke-linecap="round"><path d="M16 34v22m0 14v22m0 14v22M244 34v22m0 14v22m0 14v22"/></g><g data-rail-mark="3" hidden fill="none" stroke="#a96522" stroke-width="5" stroke-linecap="round" stroke-dasharray="5 3"><path d="M23 23v110M237 23v110"/></g><text x="130" y="80" text-anchor="middle" fill="#183e36" font-size="11" font-weight="700">aisle</text></svg>';
function mount(host,onContinue){
 if(!host||host.querySelector('[data-eo-rail-coach]'))return null;
 const doc=host.ownerDocument,win=doc.defaultView||root,section=doc.createElement('details');section.className='eo-rail-coach';section.setAttribute('data-eo-rail-coach','');
 section.innerHTML='<summary><span class="eo-rail-emblem" aria-hidden="true">▰</span><span class="eo-rail-title"><b>走进英国铁路车厢</b><small>看看座位、窗景和行李架，试着安排自己的乘车位置</small></span><span aria-hidden="true">›</span></summary><div class="eo-rail-content"><div class="eo-rail-stage"><canvas role="img" aria-label="原创英国铁路车厢学习模型"></canvas><div class="eo-rail-diagram" hidden>'+fallbackMarkup+'<p class="eo-rail-diagram-label">过道 · Aisle</p></div><span class="eo-rail-mode" role="status">准备 3D 观察</span></div><div class="eo-rail-views" role="group" aria-label="选择车厢观察视角"></div><p class="eo-rail-observation" aria-live="polite"></p><p class="eo-rail-caption">原创示意车厢，不代表实际车型、班次、座位或实时预订。</p><div class="eo-rail-task"><small>YOUR SEAT · YOUR BAG</small><h4>你选哪种座位？</h4><div class="eo-rail-pref" role="group" aria-label="选择座位偏好"><button type="button" data-seat="window" aria-pressed="false">Window seat<br>靠窗座</button><button type="button" data-seat="aisle" aria-pressed="false">Aisle seat<br>靠过道座</button></div><h4>小背包放在哪里？</h4><div class="eo-rail-bag" role="group" aria-label="选择小背包位置"><button type="button" data-bag="rack" aria-pressed="false">Luggage rack<br>行李架</button><button type="button" data-bag="aisle" aria-pressed="false">In the aisle<br>放在过道</button></div><p class="eo-rail-feedback" role="status">先选择你的座位，然后找到行李的位置。</p><div class="eo-rail-recap" hidden><small>READY TO TRAVEL</small><p class="eo-rail-phrase" lang="en"></p><p lang="en">Where can I put my bag?</p><p>试着向工作人员说出你的座位偏好，再问行李放在哪里。</p><button type="button" class="eo-rail-continue">继续原有铁路英语对话 →</button></div></div></div>';
 const sheet=host.closest('#lesson');
 const stage=section.querySelector('.eo-rail-stage'),diagram=section.querySelector('.eo-rail-diagram'),status=section.querySelector('.eo-rail-mode'),viewBar=section.querySelector('.eo-rail-views'),note=section.querySelector('.eo-rail-observation'),recap=section.querySelector('.eo-rail-recap'),feedback=section.querySelector('.eo-rail-feedback');
 let canvas=stage.querySelector('canvas'),renderer=null,activeGL=null,resizer=null,index=0,generation=0,frame=0,seat='',bag='',removed=false;
 const active=()=>!removed&&section.isConnected&&section.open&&!sheet?.hidden;
 const viewBtns=views.map((v,i)=>{let b=doc.createElement('button');b.type='button';b.innerHTML='<span>'+v.zh+'</span><small>'+v.en+'</small>';b.setAttribute('aria-pressed',String(i===0));b.setAttribute('aria-label',v.zh+' · '+v.en);b.onclick=()=>{if(!active())return;choose(i);stage.scrollIntoView({block:'center',behavior:'instant'})};viewBar.append(b);return b});
 function releaseGL(lose=true){renderer?.dispose();renderer=null;const gl=activeGL;activeGL=null;if(lose&&gl&&!gl.isContextLost()){try{gl.getExtension('WEBGL_lose_context')?.loseContext()}catch{}}}
 const showFallback=()=>{if(!active())return;resizer?.disconnect();resizer=null;releaseGL();canvas.hidden=true;diagram.hidden=false;status.textContent='学习示意图 · 点击切换';section.dataset.renderer='diagram'};
 function update(){const view=views[index];note.textContent=view.note;viewBtns.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
  diagram.querySelectorAll('[data-rail-mark]').forEach(mark=>{mark.toggleAttribute('hidden',Number(mark.dataset.railMark)!==index)});
  diagram.querySelector('.eo-rail-diagram-label').textContent=view.zh+' · '+view.en+(index===3?'（座位上方）':'');
  diagram.querySelector('svg').setAttribute('aria-label','原创车厢示意 · 已标出'+view.zh);
  if(renderer&&active())drawSoon()
 }
 function choose(i){index=i;update()}
 function drawSoon(){if(frame||!renderer||!active())return;frame=win.requestAnimationFrame(()=>{frame=0;if(renderer&&active()){try{if(renderer.draw(index)){status.textContent='3D 观察 · 点击切换';section.dataset.renderer='webgl2'}}catch{showFallback()}}})}
 function resetRenderer(){
  ++generation;if(frame)win.cancelAnimationFrame(frame);frame=0;
  resizer?.disconnect();resizer=null;
  releaseGL();
  // Drop the old canvas and its context on collapse/reopen, rather than keeping a GPU scene alive.
  const next=doc.createElement('canvas');next.setAttribute('role','img');next.setAttribute('aria-label','原创英国铁路车厢学习模型');canvas.replaceWith(next);canvas=next;section.dataset.renderer='idle';diagram.hidden=true;
 }
 async function open(){
  if(!active())return;
  const token=++generation;canvas.hidden=false;diagram.hidden=true;status.textContent='正在准备 3D 模型…';section.dataset.renderer='loading';
  // Fail cheaply when WebGL2 is unavailable; still use accessible schematic/learning choices.
  try{activeGL=canvas.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'low-power'})}catch{}if(!activeGL){showFallback();return}
  try{const asset=await fetchAsset();if(token!==generation||!active())return;
   renderer=createRenderer(canvas,asset);
   const source=canvas;canvas.addEventListener('webglcontextlost',e=>{if(token!==generation||source!==canvas||!active())return;e.preventDefault();showFallback()},{once:true});
   if(win.ResizeObserver){resizer=new win.ResizeObserver(()=>drawSoon());resizer.observe(canvas)}
   drawSoon();
  }catch{if(token===generation&&active())showFallback()}
 }
 function updateTask(){
  recap.hidden=!(seat&&bag==='rack');
  if(seat&&bag==='rack'){recap.querySelector('.eo-rail-phrase').textContent=seat==='window'?'A window seat, please.':'An aisle seat, please.';feedback.textContent='做得好！不要堵住过道，按实际列车规定放置行李。'}
  else if(bag==='aisle')feedback.textContent='Try again. 保持过道畅通，请另找适合存放行李的位置。';
  else if(bag==='rack')feedback.textContent='正确，请记得选择你喜欢的座位。';
  else feedback.textContent='已选择座位，接下来为小背包找位置。';
 }
 section.querySelectorAll('[data-seat]').forEach(b=>b.onclick=()=>{if(!active())return;seat=b.dataset.seat;section.querySelectorAll('[data-seat]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));choose(seat==='window'?2:1);updateTask()});
 section.querySelectorAll('[data-bag]').forEach(b=>b.onclick=()=>{if(!active())return;bag=b.dataset.bag;section.querySelectorAll('[data-bag]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));choose(bag==='rack'?3:0);updateTask()});
 const cont=recap.querySelector('.eo-rail-continue');cont.hidden=typeof onContinue!=='function';if(!cont.hidden)cont.onclick=()=>{if(active()&&seat&&bag==='rack')onContinue()};
 function suspend(){if(section.open)section.open=false;if(section.dataset.renderer!=='idle'){resetRenderer();status.textContent='准备 3D 观察'}}
 section.dataset.renderer='idle';
 section.addEventListener('toggle',()=>{if(active()&&section.dataset.renderer==='idle')open();else if(!active())suspend()});
 // Closing the lesson hides its retained DOM instead of removing it. Release
 // the optional coach's context immediately and cancel any pending model draw.
 const watch=new win.MutationObserver(()=>{if(!section.isConnected){removed=true;suspend();watch.disconnect()}else if(sheet?.hidden)suspend()});
 watch.observe(host,{childList:true});if(sheet)watch.observe(sheet,{attributes:true,attributeFilter:['hidden']});
 update();host.append(section);return section;
}
root.EarthRailCoach={mount};
})(window);
