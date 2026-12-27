/* Original Gemini Trinity Great Gate pilot, integrated into the existing native WebGL renderer. */
window.createTrinityGate=(gl,original,requestFrame)=>{
 const q=new URLSearchParams(location.search);if(q.has('qaTrinityOff'))return null;
 const state={phase:'outside',lod:null,want:null,requests:0,uploads:0,draws:0,triangles:0,primitives:0,textures:0,textureBytes:0,bufferBytes:0,releases:0,aborts:0,error:null,contexts:1};
 window.trinityAssetQA=state;
 let tag=0,asset=null,pending=null,failed=new Set(),active=false,dead=false,program=null;
 const spec={mobile:{bytes:802892,triangles:7446,primitives:9,images:9,url:'./assets/Trinity-Great-Gate-M.glb'},high:{bytes:1251980,triangles:11540,primitives:9,images:9,url:'./assets/Trinity-Great-Gate-H.glb'}};
 const V=`attribute vec3 aPos;attribute vec3 aNormal;attribute vec2 aUV;
 uniform vec3 uEye;uniform vec4 uDirection;uniform vec2 uFocal;
 varying vec3 vNormal;varying vec3 vP;varying vec2 vUV;varying float vDepth;
 void main(){vec3 point=aPos+vec3(1200.,0.,0.);
 vec3 p=point-uEye;float co=uDirection.x,si=uDirection.y,cp=uDirection.z,sp=uDirection.w;
 float a=co*p.x+si*p.z;float ds=si*p.x-co*p.z;float b=cp*p.y+sp*ds;float d=cp*ds-sp*p.y;
 gl_Position=vec4(a*uFocal.x,b*uFocal.y-.06*d,1.0044097*d-.440970,d);
 vNormal=aNormal;vUV=aUV;vDepth=d;vP=point;}`;
 const F=`precision highp float;
 varying vec3 vNormal;varying vec3 vP;varying vec2 vUV;varying float vDepth;
 uniform vec3 uEye,uMist,uEmit;uniform vec4 uBase;
 uniform float uUseBase,uUseEmit,uMetal,uRough,uUnlit;
 uniform sampler2D uBaseTex,uEmitTex;
 vec3 linearize(vec3 x){return mix(x/12.92,pow((x+.055)/1.055,vec3(2.4)),step(vec3(.04045),x));}
 vec3 encode(vec3 x){x=max(x,vec3(0.));return mix(x*12.92,1.055*pow(x,vec3(1./2.4))-.055,step(vec3(.0031308),x));}
 void main(){vec3 n=normalize(vNormal);if(!gl_FrontFacing)n=-n;
 vec3 l=normalize(vec3(-.43,.87,.38)),v=normalize(uEye-vP),h=normalize(l+v);
 vec3 base=uBase.rgb;if(uUseBase>.5)base*=linearize(texture2D(uBaseTex,vUV).rgb);
 vec3 emit=uEmit;if(uUseEmit>.5)emit*=linearize(texture2D(uEmitTex,vUV).rgb);
 
 float hemi=clamp(n.y*.5+.5,0.,1.),nl=max(dot(n,l),0.);
 vec3 spec=mix(vec3(.04),base,uMetal)*pow(max(dot(n,h),0.),mix(72.,5.,uRough))*nl*.4;
 vec3 rgb=uUnlit>.5?base:base*(.61+.13*hemi+.26*nl)+spec+emit;
 float fog=clamp((vDepth-24.)/58.,0.,.74);
 gl_FragColor=vec4(mix(clamp(encode(rgb),0.,1.),uMist,fog),1.);}
 `;
 function makeProgram(){const p=gl.createProgram(),ss=[];try{
  for(const [type,src] of [[gl.VERTEX_SHADER,V],[gl.FRAGMENT_SHADER,F]]){const sh=gl.createShader(type);ss.push(sh);gl.shaderSource(sh,src);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));gl.attachShader(p,sh)}
  gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
  return {p,a:Object.fromEntries(['aPos','aNormal','aUV'].map(k=>[k,gl.getAttribLocation(p,k)])),u:Object.fromEntries(['uEye','uDirection','uFocal','uMist','uEmit','uBase','uUseBase','uUseEmit','uMetal','uRough','uUnlit','uBaseTex','uEmitTex'].map(k=>[k,gl.getUniformLocation(p,k)]))}
 }catch(e){gl.deleteProgram(p);throw e}finally{ss.forEach(s=>gl.deleteShader(s))}}

 function cleanup(a){if(!a)return;for(const b of a.buffers)gl.deleteBuffer(b);for(const t of a.textures)gl.deleteTexture(t);if(a.buffers.length||a.textures.length)state.releases++}
 function cancel(){if(pending){tag++;pending.controller.abort();pending=null;state.aborts++}}
 function stop(){cancel();cleanup(asset);asset=null;active=false;failed.clear();Object.assign(state,{phase:'outside',lod:null,want:null,triangles:0,primitives:0,textures:0,textureBytes:0,bufferBytes:0,error:null});}
 function parse(b,lod){
  const expected=spec[lod],d=new DataView(b);if(b.byteLength!==expected.bytes||d.getUint32(0,true)!==0x46546c67||d.getUint32(4,true)!==2||d.getUint32(8,true)!==b.byteLength)throw Error('GLB header');
  const n=d.getUint32(12,true);if(d.getUint32(16,true)!==0x4e4f534a||d.getUint32(24+n,true)!==0x004e4942||28+n+d.getUint32(20+n,true)!==b.byteLength)throw Error('GLB chunks');
  const j=JSON.parse(new TextDecoder().decode(new Uint8Array(b,20,n))),bin=28+n;
  if(j.meshes.length!==1||j.meshes[0].primitives.length!==expected.primitives||j.images.length!==expected.images||j.materials.length!==expected.primitives||j.nodes.length!==1||j.nodes[0].mesh!==0||j.nodes.some(x=>Object.keys(x).some(k=>!['name','extras','mesh'].includes(k)))||j.extensionsUsed?.some(x=>x!=='KHR_materials_unlit')||j.buffers.some(x=>x.uri)||j.images.some(x=>x.uri))throw Error('GLB structure');
  const view=i=>{const v=j.bufferViews[i];if(!v||v.buffer!==0||v.byteStride||bin+(v.byteOffset||0)+v.byteLength>b.byteLength)throw Error('view');return new Uint8Array(b,bin+(v.byteOffset||0),v.byteLength)};
  const read=(i,type,ct,cols)=>{const a=j.accessors[i],v=view(a.bufferView);if(a.type!==type||a.componentType!==ct||a.sparse||(a.byteOffset||0)!==0||v.byteLength!==a.count*cols*(ct===5126?4:2))throw Error('accessor');return ct===5126?new Float32Array(b,v.byteOffset,v.byteLength/4):new Uint16Array(b,v.byteOffset,v.byteLength/2)};
  const primitives=j.meshes[0].primitives.map(p=>{const a=p.attributes,mat=j.materials[p.material];if((p.mode??4)!==4||!mat||mat.alphaMode||mat.normalTexture||mat.occlusionTexture||mat.pbrMetallicRoughness?.metallicRoughnessTexture)throw Error('material');
   const pos=read(a.POSITION,'VEC3',5126,3),normal=read(a.NORMAL,'VEC3',5126,3),uv=a.TEXCOORD_0===undefined?(mat.pbrMetallicRoughness.baseColorTexture||mat.emissiveTexture?null:new Float32Array(pos.length/3*2)):read(a.TEXCOORD_0,'VEC2',5126,2),idx=read(p.indices,'SCALAR',5123,1),nv=pos.length/3;
   if(!uv||normal.length!==pos.length||uv.length!==nv*2||idx.length%3||idx.some(k=>k>=nv)||[pos,normal,uv].some(a=>a.some(x=>!Number.isFinite(x))))throw Error('geometry');return {pos,normal,uv,idx,mat};
  });if(primitives.reduce((n,p)=>n+p.idx.length/3,0)!==expected.triangles)throw Error('triangle count');return {j,view,primitives};
 }
 async function decode(bytes,mime){const url=URL.createObjectURL(new Blob([bytes],{type:mime}));try{const im=new Image();im.src=url;await im.decode();return im}finally{URL.revokeObjectURL(url)}}
 function texture(im,out){const w=im.naturalWidth,h=im.naturalHeight;if(!w||!h||w>2048||h>2048||w>gl.getParameter(gl.MAX_TEXTURE_SIZE)||h>gl.getParameter(gl.MAX_TEXTURE_SIZE))throw Error('texture dimensions');const t=gl.createTexture();if(!t)throw Error('texture allocation');out.textures.push(t);gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);if((w&(w-1))===0&&(h&(h-1))===0){gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);const ext=gl.getExtension('EXT_texture_filter_anisotropic');if(ext)gl.texParameterf(gl.TEXTURE_2D,ext.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(4,gl.getParameter(ext.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));out.textureBytes+=Math.ceil(w*h*4*4/3)}else{gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);out.textureBytes+=w*h*4;}}
 async function load(lod){const seq=++tag,controller=new AbortController();pending={controller,lod};state.phase=asset?'switching':'loading';state.requests++;state.error=null;
  let out={lod,buffers:[],textures:[],primitives:[],textureBytes:0,bufferBytes:0};try{
   const url=q.get('qaTrinityFail')===lod||q.get('qaTrinityFail')==='both'?'./assets/missing-trinity-'+lod+'.glb':spec[lod].url;
   const resp=await fetch(url,{signal:controller.signal});if(!resp.ok)throw Error('HTTP '+resp.status);
   const buffer=await resp.arrayBuffer();if(q.get('qaTrinityDelay')===lod)await new Promise(r=>setTimeout(r,1200));if(!active||dead||seq!==tag)return;
   const {j,view,primitives}=parse(buffer,lod);
   const images=await Promise.all(j.images.map(i=>{if(i.mimeType!=='image/png')throw Error('image');return decode(view(i.bufferView),i.mimeType)}));
   if(!active||dead||seq!==tag)return;
   program=program||makeProgram();gl.activeTexture(gl.TEXTURE1);for(const im of images)texture(im,out);
   function upload(target,data){const b=gl.createBuffer();if(!b)throw Error('buffer allocation');out.buffers.push(b);gl.bindBuffer(target,b);gl.bufferData(target,data,gl.STATIC_DRAW);out.bufferBytes+=data.byteLength;return b}
   for(const p of primitives){const pos=upload(gl.ARRAY_BUFFER,p.pos),normal=upload(gl.ARRAY_BUFFER,p.normal),uv=upload(gl.ARRAY_BUFFER,p.uv),idx=upload(gl.ELEMENT_ARRAY_BUFFER,p.idx);out.primitives.push({pos,normal,uv,idx,count:p.idx.length,mat:p.mat})}
   const tx=i=>out.textures[j.textures[i].source];for(const x of out.primitives){const m=x.mat,pm=m.pbrMetallicRoughness;x.baseTex=pm.baseColorTexture?tx(pm.baseColorTexture.index):null;x.emitTex=m.emissiveTexture?tx(m.emissiveTexture.index):null}
   if(gl.getError()!==gl.NO_ERROR||gl.isContextLost())throw Error('GPU upload');cleanup(asset);asset=out;out=null;state.uploads++;Object.assign(state,{phase:'ready',lod,triangles:spec[lod].triangles,primitives:spec[lod].primitives,textures:asset.textures.length,textureBytes:asset.textureBytes,bufferBytes:asset.bufferBytes});requestFrame();
  }catch(e){if(active&&!dead&&seq===tag){failed.add(lod);state.phase=asset?'ready':'fallback';state.error=String(e.message).slice(0,120);requestFrame()}}
  finally{if(out&&(out.buffers.length||out.textures.length))cleanup(out);gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,null);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,null);gl.activeTexture(gl.TEXTURE0);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,null);if(seq===tag)pending=null}
 }
 function sync(district,quality){if(dead)return false;if(district!==1200){if(active)stop();return false}
  if(!active){active=true;state.error=null}
  let want=quality==='quality'?'high':'mobile';
  if(q.get('qaTrinityLod')==='mobile'||q.get('qaTrinityLod')==='high')want=q.get('qaTrinityLod');
  state.want=want;
  // If the requested LOD fails, keep the already resident asset or try the alternate once.
  let target=failed.has(want)?(asset?.lod||(!failed.has(want==='mobile'?'high':'mobile')?(want==='mobile'?'high':'mobile'):null)):want;
  if(pending&&pending.lod!==target)cancel();
  if(target&&asset?.lod!==target&&!pending&&!failed.has(target))void load(target);
  return !!asset
 }
 function draw(cam,focal,mist){if(!asset||!program)return false;
  const {p,a,u}=program;const was=gl.isEnabled(gl.CULL_FACE),oldCull=gl.getParameter(gl.CULL_FACE_MODE),oldFront=gl.getParameter(gl.FRONT_FACE);gl.enable(gl.CULL_FACE);gl.cullFace(gl.BACK);gl.frontFace(gl.CCW);gl.useProgram(p);gl.uniform3f(u.uEye,cam.x,cam.y,cam.z);gl.uniform4f(u.uDirection,Math.cos(cam.yaw),Math.sin(cam.yaw),Math.cos(cam.pitch),Math.sin(cam.pitch));gl.uniform2f(u.uFocal,...focal);gl.uniform3f(u.uMist,...mist);gl.uniform1i(u.uBaseTex,1);gl.uniform1i(u.uEmitTex,2);
  try{for(const part of asset.primitives){const m=part.mat,pm=m.pbrMetallicRoughness;gl.uniform4f(u.uBase,...(pm.baseColorFactor||[1,1,1,1]));gl.uniform3f(u.uEmit,...(m.emissiveFactor||[0,0,0]));gl.uniform1f(u.uMetal,pm.metallicFactor??1);gl.uniform1f(u.uRough,pm.roughnessFactor??1);gl.uniform1f(u.uUnlit,m.extensions?.KHR_materials_unlit?1:0);
   gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,part.baseTex||asset.textures[0]);gl.uniform1f(u.uUseBase,part.baseTex?1:0);gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,part.emitTex||asset.textures[0]);gl.uniform1f(u.uUseEmit,part.emitTex?1:0);
   for(const [name,size,key] of [['aPos',3,'pos'],['aNormal',3,'normal'],['aUV',2,'uv']]){gl.bindBuffer(gl.ARRAY_BUFFER,part[key]);gl.enableVertexAttribArray(a[name]);gl.vertexAttribPointer(a[name],size,gl.FLOAT,false,0,0)}
   gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,part.idx);gl.drawElements(gl.TRIANGLES,part.count,gl.UNSIGNED_SHORT,0);state.draws++;
  }}finally{Object.values(a).forEach(i=>gl.disableVertexAttribArray(i));gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,null);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,null);gl.activeTexture(gl.TEXTURE0);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,null);gl.cullFace(oldCull);gl.frontFace(oldFront);if(was)gl.enable(gl.CULL_FACE);else gl.disable(gl.CULL_FACE);gl.useProgram(original);}
  return true
 }
 function dispose(){if(dead)return;stop();dead=true;if(program)gl.deleteProgram(program.p);program=null;state.phase='disposed'}
 window.addEventListener('pagehide',e=>{if(e.persisted)stop();else dispose()});
 window.addEventListener('pageshow',e=>{if(e.persisted&&!dead)requestFrame()});
 return {sync,draw,dispose};
}
