"use strict";
const canvas=document.querySelector('#scene'),ctx=canvas.getContext('2d'), lab=document.querySelector('#labels');
let W=0,H=0,F=0,dpr=1, last=0, dirty=true, markerDirty=true, zoom=1, currentScene=null; const pointers=new Map(); let pinchDistance=0;
const cam={x:0,y:2.6,z:19,yaw:0,pitch:.035}; let dest=null,drag=null,started=false,openingPose=null,clockObservation=null;
const faces=[], signs=[], obstacles=[], points=[], moving=new Set(), keys=new Set();
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), lerp=(a,b,t)=>a+(b-a)*t;
const shade=(hex,k)=>{let rgb;if(hex.startsWith('rgb'))rgb=(hex.match(/[\d.]+/g)||['128','128','128']).slice(0,3).map(Number);else{const h=hex.replace('#','');let c=parseInt(h,16);rgb=[c>>16&255,c>>8&255,c&255]}return 'rgb('+rgb.map(n=>clamp(Math.round(n*k),0,255)).join(',')+')'};
let makingNPC=false,rowanPart=0,rowanSmooth=false;
function face(v,c,stroke=null){faces.push({v,c,stroke,noTexture:makingNPC,rowanPart})}
function box(x,y,z,w,h,d,c,rot=0){const a=[[-w/2,0,-d/2],[w/2,0,-d/2],[w/2,0,d/2],[-w/2,0,d/2],[-w/2,h,-d/2],[w/2,h,-d/2],[w/2,h,d/2],[-w/2,h,d/2]].map(([X,Y,Z])=>[x+X*Math.cos(rot)-Z*Math.sin(rot),y+Y,z+X*Math.sin(rot)+Z*Math.cos(rot)]);[[[0,1,5,4],.77],[[1,2,6,5],.88],[[2,3,7,6],1],[[3,0,4,7],.73],[[4,5,6,7],1.13]].forEach(([idx,s])=>face(idx.map(i=>a[i]),shade(c,s)))}
function cyl(x,y,z,r,h,c,n=12,r2=r){const a=[],b=[];for(let i=0;i<n;i++){let t=i*2*Math.PI/n;a.push([x+r*Math.cos(t),y,z+r*Math.sin(t)]);b.push([x+r2*Math.cos(t),y+h,z+r2*Math.sin(t)])}for(let i=0;i<n;i++){let j=(i+1)%n;face([a[i],a[j],b[j],b[i]],shade(c,.8+.2*Math.cos(i*2*Math.PI/n+1)))}face(b,shade(c,1.12))}
function ball(x,y,z,r,c){cyl(x,y-r,z,r*.6,r*.6,c,9,r);cyl(x,y-r*.4,z,r,r*.85,c,9,r*.85);cyl(x,y+r*.45,z,r*.85,r*.52,c,9,r*.12)}
function roof(x,y,z,w,d,h,c){const p=[[x-w/2,y,z-d/2],[x+w/2,y,z-d/2],[x+w/2,y,z+d/2],[x-w/2,y,z+d/2]],a=[x-w/2,y+h,z],b=[x+w/2,y+h,z];face([p[0],p[1],b,a],shade(c,.81));face([p[3],p[2],b,a],c);face([p[0],p[3],a],shade(c,.9));face([p[1],p[2],b],shade(c,1.08))}
function frontSign(x,y,z,text,size=0.38,color='#faf2db'){signs.push({p:[x,y,z],text,size,color})}
const groundColor='#d8d0b4';box(0,-.16,0,150,.15,150,groundColor);
box(0,-.06,1,35,.07,37,'#d8c9a7');box(0,-.055,18,70,.06,6,'#7c8a89');
for(let x=-30;x<30;x+=4)box(x,.001,18,2,.008,.12,'#e5ddbe');
for(let x=-17;x<=17;x+=1.25){for(let z=-13;z<=14;z+=1.15){if(((Math.round(x*10)+Math.round(z*10))%5)==0)box(x,.050,z,1.215,.008,1.115,'#d1c1a0');}}
function building(x,z,w,d,h,col,shop,trim='#efe5d0',roofcol='#5a6267'){box(x,0,z,w,h,d,col);box(x,h-.35,z,w+.14,.36,d+.14,trim);roof(x,h,z,w+.55,d+.55,1.45,roofcol);const front=z+d/2;
for(let yy=3.2;yy<h-.9;yy+=2.25){for(let xx=x-w/2+1.25;xx<x+w/2-.6;xx+=2.1){box(xx,yy,front+.015,1.12,1.49,.12,trim);box(xx,yy+.13,front+.09,.85,1.2,.04,'#67888e');box(xx,yy+.1,front+.14,.08,1.27,.04,trim);box(xx,yy+.67,front+.14,.94,.08,.04,trim);box(xx,yy-.13,front+.16,1.34,.13,.31,'#d6c5a4')}}
box(x,0,front+.09,w-.36,2.7,.2,shop);box(x,2.17,front+.27,w-.24,.54,.25,shop);box(x-1.55,.39,front+.23,2.15,1.62,.11,'#718e91');box(x+1.8,.39,front+.23,2.15,1.62,.11,'#7a9697');box(x,.02,front+.27,1.25,2.08,.16,'#334e48');box(x,.18,front+.37,.97,1.62,.025,'#9eb3b0');for(let xx of [x-1.55,x+1.8]){box(xx,.40,front+.40,.06,1.63,.04,trim);box(xx,1.2,front+.40,2.15,.08,.04,trim)}// Stone string courses, recessed shop sashes, plinth, pilasters and lintels
for(let yy=2.89;yy<h-.32;yy+=2.25){box(x,yy,front+.075,w+.13,.10,.17,trim);}
for(let yy=3.2;yy<h-.9;yy+=2.25)for(let xx=x-w/2+1.25;xx<x+w/2-.6;xx+=2.1){
  box(xx,yy+1.56,front+.1,1.34,.13,.23,trim);
  box(xx,yy+.30,front+.175,.95,.028,.025,'#d7e4df');
  box(xx,yy+.16,front+.185,.035,1.18,.025,trim);
  box(xx,yy+1.02,front+.185,.95,.045,.025,trim);
  if(yy<4.0){box(xx,yy-.24,front+.25,1.20,.22,.32,'#3b5143');for(let j=0;j<3;j++)ball(xx-.36+j*.36,yy+.03,front+.33,.17,j%2?'#a36e52':'#71905b');}
}
for(let xx of [x-w/2+.21,x-2.72,x+2.72,x+w/2-.21])box(xx,0,front+.34,.18,2.7,.24,trim);
box(x,.05,front+.44,w-.42,.25,.13,'#6a6558');
box(x,2.73,front+.33,w+.13,.13,.48,trim);
for(let xx of [x-w/2+.2,x+w/2-.2])for(let yy=3.1;yy<h-.4;yy+=.48)box(xx,yy,front+.07,.48,.21,.14,trim);
for(let xx of [x-1.55,x+1.8]){box(xx,.3,front+.39,2.16,.13,.26,trim);box(xx+.48,.44,front+.42,.038,1.61,.04,trim);box(xx-.48,.44,front+.42,.038,1.61,.04,trim);}
box(x-.39,1.0,front+.42,.09,.13,.09,'#bb9e58');
for(let xx of [x-w*.29,x+w*.26]){box(xx,h+.55,z-.8,.54,1.43,.52,'#906f60');box(xx,h+1.87,z-.8,.72,.17,.67,trim);}
obstacles.push([x-w/2-.5,x+w/2+.5,z-d/2-.6,z+d/2+.7]);}
function tree(x,z,scale=1){cyl(x,0,z,.55*scale,.15,'#b2a586',10);cyl(x,.12,z,.14*scale,2.6*scale,'#705a42',9,.1);for(let i=0;i<7;i++){let a=i*2.399;let rr=(i%3===0?.7:.9)*scale;ball(x+Math.cos(a)*rr, (2.75+(i%3)*.30)*scale,z+Math.sin(a)*rr,(.68+(i%2)*.16)*scale,['#55794d','#6b8c54','#849b60','#597b4a'][i%4]);}ball(x,3.55*scale,z,.95*scale,'#77935d');}
function lamp(x,z){cyl(x,0,z,.19,.35,'#344d49');cyl(x,.32,z,.075,3.4,'#30413e');box(x,3.6,z,.48,.63,.48,'#eddcb1');box(x,3.59,z,.58,.11,.58,'#374842');roof(x,4.23,z,.65,.65,.23,'#30413e');for(let a of [-1,1])for(let b of [-1,1])box(x+a*.22,3.62,z+b*.22,.05,.6,.05,'#344640')}
function bench(x,z,rot=0){box(x,.55,z,2.8,.18,.65,'#b98c53',rot);box(x,1.02,z-.31,2.8,.65,.13,'#bd9968',rot);box(x-1.03,0,z,.14,.58,.52,'#40564f');box(x+1.03,0,z,.14,.58,.52,'#40564f')}
// Original adult-proportioned, stylised characters. No likeness or copied TV characters.
function ellipsoid(x,y,z,rx,ry,rz,c,n=14,rings=8){
 const rr=[];for(let k=0;k<=rings;k++){let th=-Math.PI/2+Math.PI*k/rings,rad=Math.cos(th);rr.push(Array.from({length:n},(_,i)=>{let a=i*2*Math.PI/n;return [x+rx*rad*Math.cos(a),y+ry*Math.sin(th),z+rz*rad*Math.sin(a)]}))}
 for(let k=0;k<rings;k++)for(let i=0;i<n;i++){let j=(i+1)%n;const v=[rr[k][i],rr[k][j],rr[k+1][j],rr[k+1][i]];face(v,rowanSmooth?c:shade(c,.89+.11*Math.cos(i*2*Math.PI/n-.7)+.08*k/rings));
 if(rowanSmooth)faces[faces.length-1].normals=v.map(q=>{let a=[(q[0]-x)/(rx*rx),(q[1]-y)/(ry*ry),(q[2]-z)/(rz*rz)],l=Math.hypot(...a)||1;return a.map(v=>v/l)})}
}
function jointTube(a,b,r1,r2,col,n=12){
 let d=b.map((v,i)=>v-a[i]),len=Math.hypot(...d)||1;d=d.map(v=>v/len);let v=Math.abs(d[1])>.9?[1,0,0]:[0,1,0];let u=[d[1]*v[2]-d[2]*v[1],d[2]*v[0]-d[0]*v[2],d[0]*v[1]-d[1]*v[0]],m=Math.hypot(...u)||1;u=u.map(x=>x/m);v=[d[1]*u[2]-d[2]*u[1],d[2]*u[0]-d[0]*u[2],d[0]*u[1]-d[1]*u[0]];
 let rings=[a,b].map((p,k)=>Array.from({length:n},(_,i)=>{let t=i*2*Math.PI/n,r=k?r2:r1;return p.map((x,j)=>x+r*(Math.cos(t)*u[j]+Math.sin(t)*v[j]))}));
 for(let i=0;i<n;i++){let j=(i+1)%n;face([rings[0][i],rings[0][j],rings[1][j],rings[1][i]],shade(col,.86+.16*Math.cos(i*2*Math.PI/n-.7)))}face(rings[1],shade(col,1.05));
}
function tailoredCoat(x,z,coat,longCoat){
 const n=12,profile=longCoat?[[.79,.36,.24],[1.15,.32,.22],[1.47,.29,.20],[1.83,.36,.22],[1.99,.37,.19],[2.05,.15,.14]]:[[1.04,.32,.23],[1.37,.29,.20],[1.76,.35,.23],[1.97,.36,.19],[2.05,.15,.14]];
 const rr=profile.map(([y,w,d])=>Array.from({length:n},(_,i)=>{let a=i*2*Math.PI/n;return[x+w*Math.cos(a),y,z+d*Math.sin(a)]}));
 for(let k=0;k<rr.length-1;k++)for(let i=0;i<n;i++){let j=(i+1)%n;face([rr[k][i],rr[k][j],rr[k+1][j],rr[k+1][i]],shade(coat,.86+.18*Math.cos(i*2*Math.PI/n-.4)))}
}
function person(x,z,coat,skin='#e5b97d',style='local'){
 makingNPC=true;
 const trouser=['detective','local','festive','traveller'].includes(style)?'#45464b':'#344656',boot='#303638';
 const hair=['guide','traveller'].includes(style)?'#866a55':'#493e36';const long=['detective','local','festive','traveller','teacher'].includes(style);
 // Adult silhouette: longer articulated legs, fitted shoulder line, restrained face, soft props.
 shadow(x+.12,z-.05,.56,.37);
 for(let d of [-1,1]){let heel=[x+d*.18,.16,z+.025],knee=[x+d*.18,.59,z+.035],hip=[x+d*.17,1.16,z];jointTube(heel,knee,.115,.13,trouser);jointTube(knee,hip,.135,.16,trouser);ellipsoid(x+d*.18,.105,z+.095,.14,.10,.24,boot,12,5)}
 tailoredCoat(x,z,coat,long);
 for(let d of [-1,1]){let shoulder=[x+d*.365,1.88,z],elbow=[x+d*.45,1.49,z+.025],wrist=[x+d*.42,1.17,z+.085];ellipsoid(...shoulder,.14,.16,.15,coat,9,5);jointTube(shoulder,elbow,.13,.108,coat,10);jointTube(elbow,wrist,.108,.086,coat,10);jointTube([x+d*.42,1.25,z+.085],wrist,.095,.09,shade(coat,.76),8);ellipsoid(x+d*.42,1.10,z+.087,.086,.115,.078,skin,10,6)}
 jointTube([x,2.02,z],[x,2.15,z],.105,.115,skin,10);
 ellipsoid(x,2.34,z,.205,.276,.195,skin,18,10);
 // Hair uses a rounded crown and side shape, not a block face or performer likeness.
 ellipsoid(x,2.54,z-.028,.206,.105,.193,hair,14,6);ellipsoid(x-.172,2.41,z-.063,.055,.13,.13,hair,10,6);
 ellipsoid(x+.17,2.41,z-.063,.055,.13,.13,hair,10,6);
 for(let d of [-1,1]){ellipsoid(x+d*.071,2.36,z+.179,.022,.014,.014,'#41352f',8,4);ellipsoid(x+d*.073,2.397,z+.176,.034,.012,.009,hair,8,3)}
 ellipsoid(x,2.31,z+.184,.028,.043,.041,shade(skin,1.06),8,4);box(x,2.255,z+.176,.062,.013,.012,'#936b59');
 // Tailored lapels, turned collar, scarf or staff name badge.
 face([[x-.28,1.98,z+.14],[x-.13,1.98,z+.205],[x-.022,1.63,z+.205],[x-.18,1.77,z+.212]],shade(coat,.70));
 face([[x+.28,1.98,z+.14],[x+.13,1.98,z+.205],[x+.022,1.63,z+.205],[x+.18,1.77,z+.212]],shade(coat,.77));
 for(let yy of [1.25,1.43,1.61])ellipsoid(x+.04,yy,z+.225,.025,.025,.012,'#9f8c6c',8,4);
 if(['detective','traveller','local','festive'].includes(style)){const scarf=style==='festive'?'#ae494a':'#a39269';cyl(x,2.03,z,.166,.095,scarf,14,.165);box(x+.075,1.66,z+.225,.13,.37,.035,scarf);for(let i=0;i<3;i++)box(x+.036+i*.04,1.63,z+.23,.018,.052,.02,'#e0c59d')}
 if(['station','rail','hotel','security'].includes(style)){cyl(x,2.57,z,.228,.125,'#273c4d',16,.215);box(x,2.57,z+.16,.36,.035,.19,'#23333c');box(x,2.63,z+.21,.075,.047,.025,'#d6b16e');box(x+.17,1.78,z+.225,.14,.075,.02,'#c8b58e')}
 if(style==='detective'){cyl(x,2.57,z,.24,.085,'#786d60',16,.23);ellipsoid(x,2.66,z,.203,.105,.18,'#857867',14,6);box(x,2.58,z+.17,.32,.036,.18,'#645b4d')}
 if(style==='guide'||style==='traveller'){cyl(x,2.54,z,.29,.047,'#ad8860',16,.29);cyl(x,2.59,z,.203,.15,'#b6966c',16,.17);cyl(x,2.61,z,.211,.045,'#48554d',16,.21)}
 if(['shop','barista','waiter'].includes(style)){box(x,1.15,z+.228,.48,.63,.025,'#9c815c');box(x,1.72,z+.25,.48,.045,.021,'#d7bea1');box(x+.08,1.27,z+.25,.24,.17,.025,'#8b714e')}
 if(style==='barista'||style==='waiter'){cyl(x+.49,1.11,z+.145,.09,.17,'#f0e5ce',12,.085);cyl(x+.49,1.28,z+.145,.07,.01,'#804f38',12)}
 if(style==='museum'||style==='gallery'||style==='teacher'){box(x+.14,1.75,z+.237,.13,.12,.022,'#eee0bc');box(x-.46,1.10,z+.10,.20,.33,.07,'#bca88a')}
 if(['shop','festive'].includes(style)){box(x+.49,.93,z+.11,.25,.27,.22,'#ba9156');ribbon([x+.395,1.2,z+.11],[x+.585,1.2,z+.11],.025,'#e4c68b')}
 makingNPC=false;
}

// One original, friendly staff prototype. Keep other travellers and Rowan unchanged.
// More natural head/shoulder proportions, rounded fabric folds and a relaxed stance.
// The cap and name rectangle are fictional, not real Border Force insignia.
function friendlyStaff(x,z,coat,skin,role='officer'){
 const hotel=role==='hotel';
 makingNPC=true;
 const hair=hotel?'#302822':'#524538',trouser='#344656',shoe='#30383e',shirt=hotel?'#e7ddc9':'#c3d1d7',trim='#334351';
 shadow(x+.08,z-.04,.57,.38);
 for(let d of [-1,1]){
  const heel=[x+d*.155,.16,z+(d===1?.065:.015)],knee=[x+d*.16,.59,z+(d===1?.045:0)],hip=[x+d*.145,1.20,z];
  jointTube(heel,knee,.103,.119,trouser,12);jointTube(knee,hip,.127,.143,trouser,12);
  ellipsoid(x+d*.155,.105,z+(d===1?.13:.08),.129,.095,.23,shoe,12,5);
 }
 tailoredCoat(x,z,coat,false);
 // Relaxed asymmetric sleeves; cuffs and rounded hands remain on the sides.
 for(let d of [-1,1]){
  let shoulder=[x+d*.335,1.88,z],elbow=[x+d*.407,1.51,z+(d===1?.06:.015)],wrist=[x+d*.365,1.18,z+(d===1?.14:.04)];
  rowanSmooth=true;ellipsoid(...shoulder,.143,.164,.16,coat,10,5);rowanSmooth=false;
  jointTube(shoulder,elbow,.128,.104,coat,12);jointTube(elbow,wrist,.106,.081,coat,12);
  jointTube([wrist[0]+d*.006,wrist[1]+.074,wrist[2]-.012],wrist,.091,.084,trim,10);
  rowanSmooth=true;ellipsoid(wrist[0],1.095,wrist[2]+.004,.077,.11,.069,skin,10,5);rowanSmooth=false;
 }
 jointTube([x,2.015,z],[x,2.18,z],.095,.105,skin,12);
 // Smooth skin normals only for this sample; retain deliberately simplified friendly features.
 rowanSmooth=true;
 ellipsoid(x,2.337,z,.193,.259,.186,skin,18,10);
 for(let d of [-1,1]){
  ellipsoid(x+d*.186,2.34,z+.002,.039,.075,.048,skin,10,5);
  ellipsoid(x+d*.196,2.343,z+.031,.018,.038,.013,shade(skin,.88),8,4);
 }
 ellipsoid(x,2.508,z-.039,.197,.112,.178,hair,14,6);
 if(hotel){ellipsoid(x-.039,2.548,z+.022,.157,.074,.153,hair,14,5);ellipsoid(x+.093,2.526,z+.006,.097,.079,.158,hair,10,5);}
 for(let d of [-1,1])ellipsoid(x+d*.162,2.395,z-.069,.048,.114,.096,hair,10,5);
 ellipsoid(x,2.305,z+.174,.022,.043,.042,skin,8,5);
 // Small warm natural eyes (no large bright sclera), subtly curved brows.
 for(let d of [-1,1]){
  ellipsoid(x+d*.070,2.36,z+.176,.032,.017,.012,'#d8bc9b',8,4);
  ellipsoid(x+d*.070,2.36,z+.185,.017,.013,.008,'#423b35',8,4);
  ellipsoid(x+d*.071,2.396,z+.176,.035,.008,.011,hair,8,4);
 }
 rowanSmooth=false;
 // Slight upturned corners, no teeth. Follow the curve of the rounded cheek.
 const smile=hotel?'#754f3c':'#875f51';for(let [a,b,h1,h2] of [[-.046,-.023,2.267,2.256],[-.023,0,2.256,2.253],[0,.023,2.253,2.256],[.023,.046,2.256,2.267]]){
  const za=z+.174+(hotel?.012:0)+(1-Math.abs(a)/.046)*.011,zb=z+.174+(hotel?.012:0)+(1-Math.abs(b)/.046)*.011;
  face([[x+a,h1,za],[x+b,h2,zb],[x+b,h2-.007,zb],[x+a,h1-.007,za]],smile)
 }
 // Folded collar, light shirt insert, dark tie and a fine seam.
 const collarDepth=hotel?.037:0;
 face([[x-.112,2.043,z+.136+collarDepth],[x+.112,2.043,z+.136+collarDepth],[x,1.72,z+.222+collarDepth]],shirt);
 face([[x-.026,1.97,z+.183+collarDepth],[x+.026,1.97,z+.183+collarDepth],[x+.025,1.80,z+.223+collarDepth],[x,1.75,z+.226+collarDepth],[x-.025,1.80,z+.223+collarDepth]],hotel?'#84524b':'#354654');
 face([[x-.275,1.97,z+.14],[x-.12,2.025,z+.164],[x-.038,1.75,z+.23],[x-.17,1.78,z+.213]],shade(coat,.77));
 face([[x+.275,1.97,z+.14],[x+.12,2.025,z+.164],[x+.038,1.75,z+.23],[x+.17,1.78,z+.213]],shade(coat,.84));
 box(x,1.23,z+.226,.014,.46,.014,shade(coat,.82));
 for(let yy of [1.26,1.43,1.60])ellipsoid(x+.035,yy,z+.228,.018,.020,.01,'#a89775',8,4);
 box(x+.165,1.785,z+.229,.142,.053,.018,'#c1b397');box(x+.165,1.773,z+.241,.115,.008,.005,'#9b8f78');
 // Distinct styling: hotel host wears a blazer and short hair, not a security cap.
 if(!hotel){cyl(x,2.53,z,.21,.119,'#2a3949',18,.202);
 rowanSmooth=true;ellipsoid(x,2.647,z-.016,.205,.065,.183,'#334857',14,5);
 ellipsoid(x,2.535,z+.148,.183,.027,.142,'#26333c',12,4);rowanSmooth=false;
 box(x,2.565,z+.189,.066,.039,.024,'#bcab86');}
 else {box(x-.18,1.69,z+.232,.085,.021,.009,'#84524b');}
 makingNPC=false;
}

// Georgian facades, Cafe, guesthouse and shops
building(-13,-15,8.5,7,7.9,'#b47e63','#3b685f');
building(13,-15,8.5,7,7.9,'#c9b798','#7a473d');frontSign(13,2.46,-11.12,'THE LONDON HOTEL',.34);
building(-22,-13,7,7,7.6,'#b5a589','#8b403a');frontSign(-22,2.47,-9.13,'MARKET',.46);
building(22,-13,7,7,7.4,'#9eada4','#335f64');frontSign(22,2.47,-9.13,'PHARMACY',.39);
// The existing pharmacy is an unbranded learning storefront: window display,
// recognisable green cross and stone threshold, without medicine names or claims.
const phZ=-9.0,phCream='#d9d8c5',phGreen='#39726c';
for(const x of [20.45,23.8]){
 box(x,.45,phZ,1.82,1.36,.025,'#a4bdb5');
 for(const y of [.71,1.12,1.52]){
  box(x,y,phZ+.045,1.78,.045,.085,'#f0e3bd');
  for(let k=0;k<5;k++){let q=x-.67+k*.32,hh=.16+.055*((k+Math.round(y*10))%3);box(q,y+.045,phZ+.078,.18,hh,.095,['#d9d2ac','#b2c8bf','#e5e1cf'][k%3]);}
 }
 for(const dx of [-.90,.90])box(x+dx,.44,phZ+.14,.065,1.40,.065,phCream);
 box(x,1.84,phZ+.14,1.86,.065,.065,phCream);
 box(x,.43,phZ+.14,1.86,.065,.065,phCream);
}
// A wall-mounted study notice (illustrative, not an actual pharmacy or medical service).
// Its shallow frame remains within the existing storefront and walking footprint.
{
 const X=20.45,Z=-8.71;
 box(X,.43,Z,1.76,1.49,.06,'#3e625d');
 box(X,.48,Z+.038,1.65,1.39,.022,'#f3efe2');
 box(X,1.62,Z+.055,1.65,.245,.025,'#31584f');
 box(X,.99,Z+.056,1.49,.53,.024,'#e0bfb1');
 box(X,.55,Z+.056,1.49,.39,.024,'#c8dbd2');
 frontSign(X,1.735,Z+.08,'HELP IN ENGLAND',.116,'#fff7e3');
 frontSign(X,1.36,Z+.08,'999',.26,'#793b33');
 frontSign(X,1.10,Z+.08,'LIFE-THREATENING',.105,'#663e33');
 frontSign(X,.815,Z+.08,'111',.215,'#28574f');
 frontSign(X,.635,Z+.08,'URGENT ADVICE',.105,'#28574f');
}
box(22,.13,phZ+.01,1.05,1.94,.07,'#355952');
box(22,.85,phZ+.056,.83,1.05,.026,'#6e9290');
box(22,1.33,phZ+.094,.86,.042,.045,phCream);
box(21.67,1.01,phZ+.11,.066,.18,.055,'#c4b48b');
box(22,.05,-8.82,1.45,.095,.50,'#9d998b');
box(24.72,2.84,phZ,.72,.72,.24,'#e4e4d3');
box(24.72,2.95,phZ+.135,.19,.50,.045,phGreen);
box(24.72,3.105,phZ+.135,.50,.19,.045,phGreen);
for(let ix=0;ix<10;ix++)for(let iz=0;iz<6;iz++){
 const xx=18.05+ix*.79,zz=-9+iz*.64,col=['#b9b4a4','#c4bdad','#ada99a'][(ix+iz)%3];
 face([[xx,.037,zz],[xx+.76,.037,zz],[xx+.76,.037,zz+.61],[xx,.037,zz+.61]],col);
}

// British Museum-inspired classical portico
box(0,0,-19,16,6.5,8,'#c7c1aa');box(0,.03,-13.65,15.5,.32,4.1,'#b4ae9b');box(0,.34,-14.0,14.8,.32,3.35,'#d2cbb5');box(0,.66,-14.3,14,.32,2.65,'#d9d4c2');
for(let x=-6.4;x<=6.5;x+=1.6){cyl(x,.97,-14.1,.48,.24,'#b5b4a6',12);cyl(x,1.2,-14.1,.31,4.25,'#e1ddd0',10,.27);cyl(x,5.45,-14.1,.43,.25,'#d0cbbb',12)}
box(0,5.75,-14.25,15.2,.68,1.4,'#dbd3bb');box(0,6.4,-14.35,15.7,.25,1.5,'#e5dbc3');face([[-7.5,6.65,-13.5],[7.5,6.65,-13.5],[0,8.85,-13.5]],'#d9d1b6');face([[-7.5,6.65,-15.1],[7.5,6.65,-15.1],[0,8.85,-15.1]],'#bdb6a2');face([[-7.5,6.65,-13.5],[0,8.85,-13.5],[0,8.85,-15.1],[-7.5,6.65,-15.1]],'#ebe3ca');face([[7.5,6.65,-13.5],[0,8.85,-13.5],[0,8.85,-15.1],[7.5,6.65,-15.1]],'#c7c1ae');box(0,1,-14.93,3.4,4.3,.14,'#324845');frontSign(0,6.07,-13.37,'BRITISH MUSEUM',.53,'#32453d');
for(let xx of [-4.7,4.7])box(xx,1.15,-14.95,2.3,3,.1,'#708985');obstacles.push([-8.0,8.0,-23.2,-11.7]);
// side arcade: airport terminal and practice kiosk
box(-19,0,3,8,4.7,6,'#b9c9c7');box(-19,4.7,3,8.6,.4,6.5,'#405e66');box(-19,0,6.05,7.8,3.3,.1,'#78999d');for(let x=-22;x<-15;x+=1.3)box(x,0,6.15,.07,3.3,.1,'#c0d2d1');box(-19,3.55,6.15,7.9,.7,.1,'#38545c');frontSign(-19,3.89,6.26,'ARRIVALS',.43);obstacles.push([-23.5,-14.5,-.5,6.7]);
// Underground station entrance
box(14,0,6,7.8,3.25,5.5,'#326760');roof(14,3.25,6,8.3,6,.65,'#42595c');box(14,0,8.8,3.7,2.55,.2,'#243f43');box(14,2.65,8.86,7.2,.5,.22,'#f1dfc1');frontSign(14,2.91,9.0,'UNDERGROUND',.43,'#264857');cyl(14,3.4,8.9,0.62,.12,'#b63e35',18);box(14,4.05,8.9,2.25,.43,.25,'#273b55');frontSign(14,4.28,9.05,'TUBE',.27);obstacles.push([9.7,18.3,2.8,9.2]);
// public square fountain, foliage, street furniture
// Original two-tier stone fountain with an open bowl, water surface and static
// jet ribbons. Build as annular bands (rather than capped cylinders) so the
// coping rises visibly above the water and the upper basin reads as a bowl.
{
 const n=32,stone='#c4bdab',dark='#9d9b8d',light='#d9d2bd';
 const surface=(r,y,i)=>[r*Math.cos(i*2*Math.PI/n),y,r*Math.sin(i*2*Math.PI/n)];
 function band(r0,y0,r1,y1,colour,narrow=false){
  for(let i=0;i<n;i++)face([surface(r0,y0,i),surface(r0,y0,i+1),surface(r1,y1,i+1),surface(r1,y1,i)],shade(colour,.89+.10*Math.cos(i*2*Math.PI/n-.65)+(narrow&&i%4===0?-.06:0)));
 }
 cyl(0,.015,0,2.52,.13,dark,n,2.55);
 band(2.55,.145,2.55,.39,stone,true);
 band(2.55,.39,2.48,.50,light);
 band(2.48,.50,2.50,.60,stone);
 band(2.50,.60,2.39,.65,light);
 band(2.39,.65,2.25,.65,light);
 band(2.25,.65,2.23,.43,dark);
 cyl(0,.43,0,2.235,.012,'#719da5',n);
 // Subtle tessellated ripple highlights, no new animated water or asset.
 for(const [r,col] of [[.88,'#8cb4b7'],[1.28,'#82a9ad'],[1.82,'#94b6b7'],[2.10,'#88abad']]){
  for(let i=0;i<n;i+=2){
   const r0=r,r1=r+.018+((i%6)*.002);
   face([surface(r0,.446,i),surface(r0,.446,i+1),surface(r1,.446,i+1),surface(r1,.446,i)],col);
  }
 }
 cyl(0,.44,0,.72,.13,stone,24,.62);cyl(0,.57,0,.62,.20,light,24,.48);
 cyl(0,.77,0,.48,.65,dark,24,.30);cyl(0,1.42,0,.30,.19,stone,24,.42);
 cyl(0,1.61,0,.42,.10,light,24,.62);
 band(.62,1.71,1.05,1.90,stone);
 band(1.05,1.90,1.045,2.00,light);
 band(1.045,2.00,.93,2.00,light);
 band(.93,2,.88,1.86,dark);
 cyl(0,1.86,0,.89,.018,'#7ea9b2',n);cyl(0,1.878,0,.14,.25,stone,16,.085);
 // Real geometry expressed as a narrow arch with highlight, rather than a
 // texture pretending to stream. Fixed in space to maintain the frame budget.
 for(let j=0;j<5;j++){const a=j*2*Math.PI/5+.3,at=(t,w)=>{const r=.07+1.72*t;return [r*Math.cos(a)-w*Math.sin(a),2.12+1.08*t-2.75*t*t,r*Math.sin(a)+w*Math.cos(a)]};
  for(let k=0;k<12;k++){let t=k/12,u=(k+1)/12;face([at(t,-.018),at(u,-.018),at(u,.018),at(t,.018)],k%2?'#b8d6da':'#a6cbd0')}
 }
}
// Garden-square trees: keep the eight teaching-space positions and footprints.
// A branching silhouette and uneven leaf masses rather than one faceted ball.
// Only the central hub uses this detail; procedural mesh, no photo textures.
function squareTree(x,z,scale=.9){
 const s=scale,point=(a,b,c)=>[x+a*s,b*s,z+c*s];
 const seed=(v)=>{const q=Math.sin(v*12.9898+x*.73+z*.53)*43758.5453;return q-Math.floor(q)};
 const bark='#78634a',dark='#594a39',leaf=['#587a43','#64864c','#74934f','#496d3d','#7d9c5c'];
 cyl(x,0,z,.55*s,.15*s,'#b2a586',16);
 const trunk=[point(0,.12,0),point(.04,1.05,-.02),point(-.06,1.93,.025),point(.08,2.76,.09)];
 for(let j=0;j<3;j++)jointTube(trunk[j],trunk[j+1],(.172-j*.045)*s,(.137-j*.041)*s,j===0?dark:bark,8);
 // Roots and limbs rise naturally from the original stone planting ring.
 for(let i=0;i<4;i++){let a=i*Math.PI*.5+.32;let p=point(.35*Math.cos(a),.15,.35*Math.sin(a));jointTube(point(0,.34,0),p,.078*s,.032*s,bark,6);}
 function cluster(cx,cy,cz,rx,ry,rz,k){
  // Low-poly irregular lobes with smooth normals and per-vertex leafy colour;
  // tapering top/bottom caps avoid the large planar faces of the old crowns.
  const n=9,rings=5,rows=[];let c0=leaf[k%leaf.length];
  for(let j=0;j<=rings;j++){
   const th=-Math.PI/2+j*Math.PI/rings;let row=[];
   for(let i=0;i<n;i++){let a=i*2*Math.PI/n+.16*j,rad=Math.cos(th)*(1+.10*(seed(k*93+j*11+i)-.5)),u=rad*Math.cos(a),v=Math.sin(th),w=rad*Math.sin(a);
    let norm=[u/rx,v/ry,w/rz],mag=Math.hypot(...norm)||1;norm=norm.map(t=>t/mag);
    let vv=point(cx+u*rx,cy+v*ry,cz+w*rz),c=shade(c0,.82+.23*(v*.5+.5)+.045*Math.sin(i*2*Math.PI/n+k*.63));let rgb=c.match(/\d+/g).map(Number).map(q=>q/255);
    row.push({v:vv,n:norm,c:rgb.concat(1)});
   }rows.push(row);
  }
  for(let j=0;j<rings;j++)for(let i=0;i<n;i++){
   let ii=(i+1)%n,a=rows[j][i],b=rows[j][ii],c=rows[j+1][ii],d=rows[j+1][i],vs=j===0?[a,c,d]:j===rings-1?[a,b,c]:[a,b,c,d];
   face(vs.map(t=>t.v),c0);let f=faces[faces.length-1];f.normals=vs.map(t=>t.n);f.vertexColours=vs.map(t=>t.c);f.materialOverride=5;
  }
 }
 // Five overlapping sprays of foliage supported by clearly visible branches.
 for(let i=0;i<5;i++){let a=i*2.399+.4+seed(i)*.30,rad=.68+.19*seed(i+7),cx=Math.cos(a)*rad,cz=Math.sin(a)*rad,cy=2.95+.29*seed(i+13);
  let fork=point(cx*.45,2.43,cz*.45),tip=point(cx*.91,cy+.06,cz*.91);
  jointTube(point(.02,1.66+.19*(i%3),.015),fork,.076*s,.043*s,dark,7);jointTube(fork,tip,.045*s,.02*s,bark,7);
  cluster(cx,cy,cz,.78+.13*seed(i+19),.76+.13*seed(i+23),.72+.16*seed(i+31),i);
  // The outward smaller cluster breaks the repetitive silhouette.
  cluster(cx*1.35,cy-.12,cz*1.35,.48,.47,.49,i+3);
 }
 cluster(.05,3.54,.04,.86,.75,.83,2);
 // No change to the walkable garden paths; only the existing tree trunk blocks feet.
 obstacles.push([x-.19*s,x+.19*s,z-.19*s,z+.19*s]);
}
for(let [x,z] of [[-7,-7],[7,-7],[-8,5],[8,5],[-19,-2],[19,-2],[-14,13],[14,13]])squareTree(x,z,.9);
// Cast-iron street furniture inspired by historic London lantern construction,
// not a reconstruction of a specific listed lamp. Only the six square lamps.
function squareLantern(x,z){
 const iron='#35423d',edge='#4b5850',dark='#263530',n=8,rot=Math.PI/8;
 const pt=(rad,y,i)=>[x+Math.cos(rot+i*2*Math.PI/n)*rad,y,z+Math.sin(rot+i*2*Math.PI/n)*rad];
 function ring(r0,y0,r1,y1,col,flute=false){
  for(let i=0;i<n;i++)face([pt(r0,y0,i),pt(r0,y0,i+1),pt(r1,y1,i+1),pt(r1,y1,i)],shade(col,.83+.14*Math.cos(i*2*Math.PI/n-.7)+(flute&&i%2?.06:0)));
 }
 // Moulded plinth, tapering shaft, fluted lower casting and collar.
 cyl(x,.01,z,.31,.10,dark,12,.30);cyl(x,.11,z,.30,.10,iron,12,.24);
 ring(.245,.21,.19,.38,edge);ring(.19,.38,.16,.78,iron,true);
 ring(.16,.78,.105,1.05,edge);cyl(x,1.05,z,.105,.07,dark,12);
 ring(.105,1.12,.076,3.40,iron,true);
 cyl(x,3.40,z,.115,.10,edge,12,.15);ring(.15,3.50,.24,3.61,iron);
 // Glazed faceted lantern with graduated panes and metallic corner mullions.
 ring(.24,3.61,.32,3.69,dark);
 for(let i=0;i<n;i++){
  let a=pt(.255,3.69,i),b=pt(.255,3.69,i+1),c=pt(.36,4.16,i+1),d=pt(.36,4.16,i);
  face([a,b,c,d],['#d5c7a0','#e3d4af','#b9c2b4','#c9d3c2'][i%4]);
  const top=pt(.36,4.16,i);jointTube(a,top,.018,.018,dark,5);
  let mid=(u,v)=>u.map((x,k)=>(x+v[k])/2),m0=mid(a,b),m1=mid(d,c);
  jointTube(m0,m1,.008,.009,edge,4);
 }
 ring(.36,4.16,.40,4.19,edge);ring(.40,4.19,.35,4.24,dark);
 ring(.35,4.24,.22,4.37,iron);ring(.22,4.37,.07,4.45,edge);
 cyl(x,4.45,z,.065,.045,dark,8,.06);ball(x,4.54,z,.07,edge);
 // Keep the walking position outside the cast base; no invisible large blocker.
 obstacles.push([x-.30,x+.30,z-.30,z+.30]);
}
for(let [x,z] of [[-5,-5],[5,-5],[-6,6],[6,6],[-11,12],[11,12]])squareLantern(x,z);
for(const [x,z] of [[-5,4],[5,4],[-7,-4],[7,-4]]){
 // Original timber slats with cast-metal side frames; match the footprint.
 for(let i=0;i<5;i++)box(x,.55,z-.258+i*.129,2.8,.10,.113,i%2?'#b48e62':'#c49a6a');
 for(let i=0;i<4;i++)box(x,.90+i*.17,z-.31,2.8,.14,.12,i%2?'#b48e62':'#c49a6a');
 for(let dx of [-1.24,1.24]){
  box(x+dx,0,z,.12,.56,.53,'#34443c');box(x+dx,.60,z-.02,.11,.30,.09,'#364b40');
  box(x+dx,.88,z-.04,.13,.08,.52,'#364b40');box(x+dx,.56,z-.32,.085,.91,.09,'#364b40');
 }
 obstacles.push([x-1.4,x+1.4,z-.38,z+.325]);
}

// Red telephone kiosk: original low-poly interpretation of K6 proportions.
{
 const X=-6,Z=9,R=.60,red='#b82e36',edge='#8f2129',trim='#ce4247';
 box(X,.00,Z,1.39,.11,1.39,'#8b8177');box(X,.10,Z,1.32,.12,1.32,edge);
 box(X,.22,Z,1.20,.42,1.20,red);
 // Recessed side glazing and eight horizontal divisions on three sides.
 for(const side of [-1,1]){
  const c=Z+side*R;
  for(const x of [-.53,.53])box(X+x,.22,c,.13,2.13,.12,red);
  box(X,.63,c, .92,1.42,.035,'#5e838c');
  for(let i=0;i<9;i++)box(X,.63+i*.1775,c+side*.022,.94,.033,.045,trim);
  for(let x of [-.32,.32])box(X+x,.64,c+side*.025,.034,1.40,.047,trim);
  box(X,2.06,c,1.10,.09,.14,red);
  box(X,2.16,c,1.11,.24,.11,edge);
  box(X,2.19,c+side*.063,.98,.18,.026,'#f4e5c4');
  if(side===1)frontSign(X,2.28,c+.088,'TELEPHONE',.128,'#542f2e');
  // Small crown-shaped relief, no official logo artwork.
  const zz=c+side*.069;
  box(X,2.45,zz,.30,.045,.044,trim);
  for(let k=-1;k<=1;k++)box(X+k*.105,2.48,zz,.075,.065+(.04*(1-Math.abs(k))),.04,trim);
 }
 for(const side of [-1,1]){
  const x=X+side*R;
  for(const z of [-.53,.53])box(x,.22,Z+z,.12,2.13,.13,red);
  box(x,.63,Z,.035,1.42,.92,'#617d85');
  for(let i=0;i<9;i++)box(x+side*.022,.63+i*.1775,Z,.045,.033,.94,trim);
  for(let z of [-.32,.32])box(x+side*.025,.64,Z+z,.047,1.40,.034,trim);
  box(x,2.06,Z,.14,.09,1.10,red);
  box(x,2.16,Z,.11,.24,1.11,edge);
  box(x+side*.064,2.19,Z,.025,.18,.98,'#efdbb7');
  box(x+side*.070,2.45,Z,.044,.045,.30,trim);
  for(let k=-1;k<=1;k++)box(x+side*.07,2.48,Z+k*.105,.040,.065+(.04*(1-Math.abs(k))),.075,trim);
 }
 // Door handle, hinges and low base plinth.
 box(X+.43,1.18,Z+.664,.043,.25,.058,'#d4b582');
 for(let y of [.35,1.88])box(X-.49,y,Z+.65,.06,.13,.047,edge);
 box(X,2.54,Z,1.37,.10,1.37,edge);
 // Shallow domed roof with square perimeter, rounded corners and tapered rows.
 const ring=(r,y)=>[[-r,-r*.86],[-r*.86,-r],[r*.86,-r],[r,-r*.86],[r,r*.86],[r*.86,r],[-r*.86,r],[-r,r*.86]].map(([x,z])=>[X+x,y,Z+z]);
 const rings=[ring(.66,2.64),ring(.61,2.74),ring(.47,2.84),ring(.27,2.895),ring(.085,2.91)];
 for(let i=0;i<rings.length-1;i++)for(let j=0;j<8;j++){let k=(j+1)%8;face([rings[i][j],rings[i][k],rings[i+1][k],rings[i+1][j]],j<4?'#c33a41':'#d64b4f');}
 face(rings.at(-1),'#d64b4f');
 obstacles.push([X-.70,X+.70,Z-.70,Z+.70]);
}
// Original full-size London study bus, sharing our small Westminster bus geometry.
// Reuse the existing footprint and vocabulary point; no real route number or livery.
{
 const X=-12,Z=16,start=faces.length;
 westminsterBus(X,Z,false);
 // Scale the static body to the existing local size; the wheels are separate
 // circular meshes to avoid distorting them with the vertical body scaling.
 for(const f of faces.slice(start)){
  f.v=f.v.map(([x,y,z])=>[X+(x-X)*2.0,(y-2.25)*2.70,Z+(z-Z)*1.54]);
  if(f.normals)f.normals=f.normals.map(([x,y,z])=>{let n=[x/2,y/2.7,z/1.54],m=Math.hypot(...n)||1;return n.map(v=>v/m)});
 }
 for(const d of [-1,1])for(const dx of [-1.88,1.88]){
  const x=X+dx,y=.44,z=Z+d*.91,N=16;
  const ring=(r,depth)=>Array.from({length:N},(_,i)=>[x+r*Math.cos(i*2*Math.PI/N),y+r*Math.sin(i*2*Math.PI/N),z+d*depth]);
  const rows=[ring(.39,-.12),ring(.44,-.055),ring(.44,.13),ring(.39,.20)];
  for(let j=0;j<3;j++)for(let i=0;i<N;i++){let k=(i+1)%N;face([rows[j][i],rows[j][k],rows[j+1][k],rows[j+1][i]],shade('#283335',.82+.15*Math.sin(i*2*Math.PI/N)))}
  face(rows[3],'#283335');face(ring(.262,.212),'#a3adaa');face(ring(.12,.218),'#596667');
  for(let i=0;i<6;i++){let a=i*Math.PI/3,xx=x+.176*Math.cos(a),yy=y+.176*Math.sin(a);face([[xx-.024,yy-.024,z+d*.222],[xx+.024,yy-.024,z+d*.222],[xx+.024,yy+.024,z+d*.222],[xx-.024,yy+.024,z+d*.222]],'#596667')}
 }
 // Side destination panel, an illustrative learning label rather than an actual service.
 box(X-.2,2.08,Z+1.05,2.4,.24,.025,'#29383c');
 frontSign(X-.2,2.20,Z+1.073,'WESTMINSTER',.147,'#f6daa0');
 signs[signs.length-1].squareBusSign=true;
 obstacles.push([-15.2,-8.8,14.5,17.4]);
}
// The world draws text and hotspots in a separate 2-D overlay. For this near
// opaque bus only, reject a ray that travels through its solid body before
// reaching a background sign/marker; don't hide any unrelated route globally.
function occludedBySquareBus(p){
 if(currentScene!==null||Math.hypot(cam.x+12,cam.z-16)>14)return false;
 const from=[cam.x,cam.y,cam.z],bounds=[[-14.78,-9.22],[.43,3.23],[15.00,17.00]];
 let lo=0,hi=1;
 for(let i=0;i<3;i++){const delta=p[i]-from[i],a=bounds[i][0],b=bounds[i][1];
  if(Math.abs(delta)<1e-8){if(from[i]<a||from[i]>b)return false;continue;}
  const t=(a-from[i])/delta,u=(b-from[i])/delta;
  lo=Math.max(lo,Math.min(t,u));hi=Math.min(hi,Math.max(t,u));if(lo>hi)return false;
 }
 return lo>0&&lo<.985&&hi>lo;
}
// Café terrace: original canvas parasols, timber bistro seats and cast-metal tables.
for(const x of [-15.4,-10.8]){
 const z=-8.7;
 shadow(x,z,.76,.78);
 cyl(x,.02,z,.40,.08,'#454943',16,.32);cyl(x,.10,z,.08,.80,'#424a43',12);
 for(const d of [-1,1]){box(x,.03,z+d*.25,.07,.08,.46,'#37413c');box(x+d*.25,.03,z,.46,.08,.07,'#37413c')}
 cyl(x,.86,z,.58,.10,'#92714e',24,.66);cyl(x,.95,z,.66,.08,'#c9aa7a',24);
 cyl(x,1.03,z,.046,1.92,'#66543d',12);
 const N=10;
 for(let k=0;k<N;k++){
  const a=k*2*Math.PI/N,b=(k+1)*2*Math.PI/N,edge=t=>[x+1.06*Math.cos(t),2.59,z+1.06*Math.sin(t)];
  const middle=t=>[x+.54*Math.cos(t),2.81,z+.54*Math.sin(t)];
  face([edge(a),edge(b),middle(b),middle(a)],k%2?'#b6a474':'#d8c79b');
  face([middle(a),middle(b),[x,2.96,z]],k%2?'#c2ae7e':'#e7d6a8');
  const e1=edge(a),e2=edge(b);face([e1,e2,[e2[0],2.49,e2[2]],[e1[0],2.49,e1[2]]],'#8c774e');
  ribbon(edge(a),middle(a),.016,'#84724e');ribbon(middle(a),[x,2.96,z],.015,'#84724e');
 }
 cyl(x,2.94,z,.055,.085,'#9a865d',12);
 // Chairs face the existing table. Four legs, timber slats and slim arms.
 for(const d of [-1,1]){
  const cx=x+d*.98;
  for(const dx of [-.23,.23])for(const dz of [-.23,.23])box(cx+dx,.02,z+dz,.045,.46,.045,'#34413b');
  for(let i=0;i<5;i++)box(cx-.24+i*.12,.44,z,.10,.065,.56,i%2?'#a78157':'#bd996c');
  for(const dz of [-.22,.22])box(cx+d*.25,.5,z+dz,.046,.61,.046,'#34413b');
  for(let j=0;j<4;j++)box(cx+d*.25,.69+j*.105,z,.062,.085,.50,j%2?'#92704d':'#ae8c63');
  obstacles.push([cx-.30,cx+.30,z-.29,z+.29]);shadow(cx,z,.31,.33);
 }
 obstacles.push([x-.66,x+.66,z-.66,z+.66]);
}
// Leave the central café doorway and pavement approach clear.
obstacles.push([-11.84,-11.16,-8.26,-7.74],[-16.36,-15.64,-8.29,-7.75]);
shadow(-11.5,-8,.38,.27);
person(-11.5,-8.0,'#648574','#d9a878','barista');person(2,-8.5,'#475e82','#bc8c60','museum');person(10,11,'#a14a47','#e5b97d','traveller');person(-3,10,'#6a8990','#e6b991','local');friendlyStaff(11.4,-8.4,'#344b63','#b68156','hotel');
// Big Ben silhouette beyond town
box(17,0,-35,3.9,15,3.9,'#aa8e67');for(let y=1;y<15;y+=2.8){box(17,y,-32.98,3.7,.22,.1,'#d2bc92');for(let x of [15.65,16.55,17.45,18.35])box(x,y+.25,-32.98,.37,1.32,.08,'#625e51')};box(17,15,-35,4.3,3.9,4.1,'#bca37a');box(17,16.1,-32.91,2.35,2.35,.08,'#ede3be');frontSign(17,17.22,-32.80,'◷',1.8,'#3c5048');roof(17,18.9,-35,4.5,4.5,3.8,'#61645c');cyl(17,22.7,-35,.18,1.55,'#a49164',6,.01);
// background row houses
for(let i=-4;i<=4;i++){let x=i*7;if(Math.abs(x-17)<4)continue;box(x,0,-30,6.75,5.8,5,i%2?'#b6ad95':'#a9aeb0');roof(x,5.8,-30,7,5.4,1.6,'#6a7677');}
// Modelled urban furniture & architectural detail. All geometry is reusable and camera-relative.
function plaque(x,y,z,w,h,col,txt,size=.2,ink='#f6e8c7'){box(x,y,z,w,h,.08,col);frontSign(x,y+h*.52,z+.06,txt,size,ink)}
// cobbled plaza with irregular stone colours and pavement kerbs
const stone=['#cfc7b4','#d8d0bd','#c6c1af','#e0d6c0','#c0baa9'];
for(let iz=0;iz<26;iz++)for(let ix=0;ix<32;ix++){
  let x=-17+ix*1.08+(iz%2)*.54,z=-13.5+iz*1.08;
  let n=(ix*37+iz*73)%5;face([[x,.018,z],[x+1.025,.018,z],[x+1.025,.018,z+1.02],[x,.018,z+1.02]],stone[n]);
}
for(let x=-25;x<25;x+=1.6){box(x,.02,14.45,1.54,.10,.32,'#b7b5a4');box(x,.02,21.4,1.54,.10,.32,'#b7b5a4')}
for(let i=0;i<7;i++)box(-1.8+i*.62,.022,18.6,.30,.008,3,'#e8e2d0');
// elegant museum frieze and Ionic-style fluting
for(let x=-6.4;x<=6.5;x+=1.6){
 for(let a=0;a<9;a++){let t=a*2*Math.PI/9;cyl(x+.28*Math.cos(t),1.39,-14.1+.28*Math.sin(t),.025,3.9,'#bebbac',5,.018)}
 for(let dx of [-.32,.32])ball(x+dx,5.61,-13.91,.17,'#d7ceba');
}
for(let xx=-6.6;xx<7;xx+=.62)box(xx,6.39,-13.43,.30,.17,.18,'#f1e5cd');
// cafe terrace: coffee cups, table settings, upholstered chairs, menu board and striped awning
// Original café tableware: tapered foot, recessed saucer, glazed bowl with an inner lip,
// curved open handle, coffee/tea surface, spoon and biscuit plate. No copied brand or texture.
function cafeRing(x,z,r0,y0,r1,y1,col,n=18){
 for(let i=0;i<n;i++){
  const a=i*2*Math.PI/n,b=(i+1)*2*Math.PI/n;
  const p=(r,y,t)=>[x+r*Math.cos(t),y,z+r*Math.sin(t)];
  face([p(r0,y0,a),p(r0,y0,b),p(r1,y1,b),p(r1,y1,a)],shade(col,.88+.12*Math.cos(a+1)));
 }
}
function cafeCup(x,z,d,coffee){
 const y=1.031,glaze=coffee?'#f6ebd3':'#d7e0d4',rim=coffee?'#fff9e9':'#f3f1e5';
 // Recessed saucer and narrow accent.
 cafeRing(x,z,.078,y,.150,y+.018,glaze);cafeRing(x,z,.150,y+.018,.158,y+.027,rim);
 cafeRing(x,z,.158,y+.027,.136,y+.031,'#af9978');cafeRing(x,z,.136,y+.031,.075,y+.012,glaze);
 cyl(x,y+.009,z,.077,.005,glaze,18);
 cafeRing(x,z,.059,y+.016,.059,y+.033,'#b9afa0');cafeRing(x,z,.059,y+.033,.082,y+.060,glaze);
 cafeRing(x,z,.082,y+.060,.104,y+.133,glaze);cafeRing(x,z,.104,y+.133,.108,y+.145,rim);
 cafeRing(x,z,.108,y+.145,.095,y+.144,rim);cafeRing(x,z,.095,y+.144,.086,y+.117,'#c8bb9e');
 cyl(x,y+.114,z,.087,.003,coffee?'#925b34':'#a76d3d',18);
 if(coffee){
  // Small original milk-foam leaf, contrasting with the espresso.
  for(let j=0;j<5;j++){
   let t=.038-j*.015,r=.021*(1-j*.09);
   face([[x,y+.118,z+t+.014],[x-r,y+.118,z+t],[x,y+.118,z+t-.011],[x+r,y+.118,z+t]],'#ebd4a8');
  }
 }
 // Swept oval handle with a visible open centre, on the outside of the cup.
 const centre=x+d*.105,cy=y+.087;
 for(let i=0;i<12;i++){
  const t0=-Math.PI/2+i*Math.PI/12,t1=-Math.PI/2+(i+1)*Math.PI/12;
  const v=(t,k)=>[centre+d*(.064+.012*Math.cos(k))*Math.cos(t),cy+(.052+.012*Math.cos(k))*Math.sin(t),z+.013*Math.sin(k)];
  for(let j=0;j<6;j++){
   let a=j*Math.PI/3,b=(j+1)*Math.PI/3;
   face([v(t0,a),v(t1,a),v(t1,b),v(t0,b)],shade(glaze,.82+.17*Math.sin(a+.7)));
  }
 }
 // A tiny spoon rests across the saucer, clear of handle and cup.
 box(x-d*.109,y+.035,z+.061,.018,.01,.135,'#9ca39e',d*.18);
 cyl(x-d*.109,y+.043,z+.12,.029,.006,'#aab5b0',10,.026);
}
for(let x of [-15.4,-10.8]){
 cafeCup(x-.27,-8.53,-1,true);cafeCup(x+.27,-8.53,1,false);
 // Biscuit plate and linen napkin on the far side of the parasol pole.
 cafeRing(x,-9.02,.08,1.031,.19,1.047,'#e8ddd1');
 cafeRing(x,-9.02,.19,1.047,.17,1.058,'#f6ecd8');
 cyl(x,1.042,-9.02,.172,.006,'#e7d8bc',20);
 for(let d of [-1,1]){
  const bx=x+d*.072,bz=-9.02+d*.032;
  cyl(bx,1.048,bz,.064,.025,'#926039',12,.061);cyl(bx,1.073,bz,.061,.01,'#d5a05b',12,.055);
  for(let k=0;k<4;k++){let a=k*Math.PI/2;cyl(bx+.025*Math.cos(a),1.083,bz+.025*Math.sin(a),.005,.002,'#795138',5);}
 }
 box(x+.40,1.031,-8.94,.17,.012,.19,'#eee6d9',-.18);
 box(x+.40,1.043,-8.94,.012,.005,.19,'#c5b8a0',-.18);
}
for(let i=0;i<9;i++){let x=-16.45+i*.83;face([[x,2.97,-11.02],[x+.83,2.97,-11.02],[x+.83,2.63,-9.28],[x,2.63,-9.28]],i%2?'#eddbba':'#637c5a');box(x+.41,2.45,-9.29,.81,.18,.06,i%2?'#eddbba':'#637c5a');}
// Original pavement menu: framed two-sided timber A-board, a chalk field and
// limited words from the existing café dialogue, not a live shop/price list.
const cafeBoardX=-16,cafeBoardZ=-7.94;
for(const d of [-1,1]){
 const xx=cafeBoardX+d*.47;
 box(xx,.035,cafeBoardZ,.075,1.51,.10,'#75563d');
 jointTube([xx,.07,cafeBoardZ-.60],[xx,1.48,cafeBoardZ-.025],.042,.042,'#8b6948',6);
 box(xx,.45,cafeBoardZ-.25,.052,.045,.55,'#94704b');
}
box(cafeBoardX,.22,cafeBoardZ,.87,1.23,.075,'#806147');
box(cafeBoardX,.265,cafeBoardZ+.051,.78,1.14,.025,'#294037');
box(cafeBoardX,1.45,cafeBoardZ,.99,.09,.13,'#a98458');
box(cafeBoardX,.19,cafeBoardZ,.99,.075,.13,'#a98458');
for(const y of [.48,.77,1.06])box(cafeBoardX,y,cafeBoardZ+.068,.66,.008,.003,'#a0a28a');
for(const dx of [-.43,.43])for(const y of [.24,1.42])cyl(cafeBoardX+dx,y,cafeBoardZ+.06,.018,.018,'#bda371',6);
for(const [y,label,size,ink] of [[1.31,'CAFÉ MENU',.105,'#f2d8a1'],[1.16,'FLAT WHITE',.107,'#fff4dc'],[.96,'REGULAR MILK',.082,'#f2e5c6'],[.84,'OAT MILK',.088,'#f2e5c6'],[.65,'EAT IN',.092,'#f3e0b9'],[.53,'TAKEAWAY',.084,'#f3e0b9'],[.36,'CARD WELCOME',.066,'#cbd8b7']]){
 frontSign(cafeBoardX,y,cafeBoardZ+.088,label,size,ink);signs[signs.length-1].cafeBoard=true;
}
obstacles.push([cafeBoardX-.49,cafeBoardX+.49,cafeBoardZ-.64,cafeBoardZ+.08]);
frontSign(-13,3.14,-10.74,'BLOOMSBURY CAFÉ',.35);
for(let [x,z] of [[-16.8,-9.8],[-9.2,-9.8],[9.5,-10.6],[16.5,-10.6]]){cyl(x,0,z,.34,.42,'#8f694e',12,.42);ball(x,.60,z,.38,'#6a8956');for(let j=0;j<3;j++)ball(x-.2+j*.2,.91,z,.09,'#cf957c');}
// London townhouse hotel: a layered, sheltered threshold and warm window bays.
// Original low-poly joinery, inspired by traditional London Georgian door surrounds.
const hotelFront=-11.0,hotelWood='#454a41',hotelBrass='#bda372',hotelStone='#b9a88e';
// Double timber doors with glazed upper leaves and raised solid lower panels.
box(13,.18,hotelFront,1.32,1.91,.12,hotelWood);
for(const dx of [-.30,.30]){
 box(13+dx,.93,hotelFront+.076,.49,1.04,.037,'#b3a17c');
 box(13+dx,1.00,hotelFront+.102,.38,.86,.014,'#667d76');
 box(13+dx,1.40,hotelFront+.119,.38,.031,.018,hotelWood);
 box(13+dx,.97,hotelFront+.119,.032,.96,.018,hotelWood);
 box(13+dx,.31,hotelFront+.076,.49,.53,.045,'#68705b');
 box(13+dx,.37,hotelFront+.104,.37,.41,.026,'#3f4a43');
 box(13+dx*.34,.93,hotelFront+.15,.065,.30,.06,hotelBrass);
}
box(13,.17,hotelFront+.13,.038,1.92,.048,'#2c342e');
// Projecting moulded doorcase, stone bases and a warm transom.
for(const dx of [-.77,.77]){
 box(13+dx,.14,hotelFront+.02,.18,1.99,.21,'#d0bea0');
 box(13+dx,.10,hotelFront+.07,.25,.19,.26,hotelStone);
 box(13+dx,1.96,hotelFront+.07,.27,.18,.26,'#e1cfac');
}
box(13,2.08,hotelFront,1.77,.17,.24,'#e2cfab');
box(13,2.12,hotelFront+.16,1.34,.20,.045,'#baa16d');
for(let j=-2;j<=2;j++)box(13+j*.22,2.14,hotelFront+.19,.025,.15,.018,'#5c5744');
// Side bays show amber lit interior tones, beadings and curtain folds instead of plain flat glass.
for(const x of [11.45,14.8]){
 for(const dx of [-.70,.70]){
  box(x+dx,.45,hotelFront+.025,.56,1.48,.025,'#ad9874');
  box(x+dx*.7,.46,hotelFront+.052,.18,1.46,.020,'#c8b990');
 }
 box(x,.43,hotelFront+.085,.065,1.60,.055,'#d4c4a6');
 box(x,1.20,hotelFront+.085,2.12,.062,.055,'#d4c4a6');
 box(x,.27,hotelFront+.072,2.12,.14,.15,'#a99a83');
}
// A quieter traditional green canopy with a trim edge; keep the original hotel name visible below.
box(13,3.04,-10.48,3.9,.13,1.32,'#394b3e');
box(13,3.01,-9.80,3.91,.07,.08,hotelBrass);
for(let dx of [-1.78,1.78]){
 box(13+dx,0,-9.94,.085,2.87,.10,'#4b5140');
 box(13+dx,2.81,-10.02,.17,.23,.21,'#ae9061');
 box(13+dx,.04,-9.94,.15,.14,.15,'#8e7753');
}
box(13,.018,-10.32,2.15,.075,1.18,'#795448');
box(13,.094,-10.32,1.91,.018,.96,'#a17d57');
box(13,.10,-10.29,1.68,.012,.75,'#7e5741');
for(let i=0;i<5;i++)box(12.32+i*.34,.114,-10.29,.013,.006,.68,'#bd9964');
// Warm lanterns and luggage silhouette.
for(let dx of [-1,1]){
 const x=13+dx*1.25;
 box(x,1.84,-11.08,.26,.43,.19,'#6d6147');
 box(x,1.91,-10.93,.16,.30,.05,'#f2d790');
 box(x,2.20,-10.99,.32,.08,.23,'#584e39');
 box(x,1.89,-10.89,.025,.30,.025,hotelBrass);
}
// Articulated period-inspired wheeled luggage: framed leather, corner guards,
// central seam and extended handle, with physical footprints away from the door.
const lx=10.36,lz=-8.44;
box(lx,.11,lz,.54,.70,.34,'#6d5240');
box(lx,.15,lz+.178,.48,.62,.032,'#896a4b');
box(lx,.15,lz-.178,.48,.62,.032,'#76583f');
for(const dx of [-.25,.25]){
 box(lx+dx,.12,lz,.036,.68,.36,'#4f3a30');
 for(const dz of [-.18,.18])for(const y of [.13,.72])box(lx+dx*.92,y,lz+dz,.082,.075,.035,'#a28a61');
}
for(const dx of [-.16,.16]){
 box(lx+dx,.16,lz+.198,.047,.61,.032,'#a7875a');
 box(lx+dx,.55,lz+.219,.075,.066,.022,'#c3a77b');
 box(lx+dx,.81,lz,.043,.25,.043,'#b4b6a8');
 for(const dz of [-.12,.12])ball(lx+dx,.085,lz+dz,.078,'#293331');
}
box(lx,.805,lz,.53,.027,.345,'#4f3b30');
box(lx,1.04,lz,.36,.055,.065,'#50443f');
box(lx,.61,lz+.209,.12,.075,.026,'#d6bd93');
shadow(lx,lz,.34,.23);shadow(11.4,-8.4,.38,.27);
// Receptionist and luggage should stop the visitor, not block the central entrance.
obstacles.push([11.06,11.74,-8.68,-8.12],[10.06,10.66,-8.66,-8.22]);
for(const x of [11.22,14.78])obstacles.push([x-.08,x+.08,-10.02,-9.86]);
// street name, traffic bollards, bins, flower planters
box(5.2,0,-6.5,.11,2.85,.11,'#40514b');plaque(5.2,2.41,-6.5,1.8,.42,'#f0e6d2','GREAT RUSSELL ST',.14,'#334842');
for(let x=-17;x<=17;x+=5){for(let z of [13.8]){cyl(x,0,z,.11,.92,'#42564d',10,.09);ball(x,.96,z,.13,'#42564d');}}
for(let [x,z] of [[-8,11],[8,11],[-8,-5],[8,-5]]){cyl(x,0,z,.27,.79,'#3e574e',12);cyl(x,.79,z,.33,.12,'#34483d',12);box(x,.64,z+.27,.25,.10,.06,'#27382f');for(let k=0;k<12;k++){const a=k*Math.PI/6;cyl(x+.265*Math.cos(a),.10,z+.265*Math.sin(a),.018,.64,'#55675b',6);}obstacles.push([x-.33,x+.33,z-.33,z+.33]);}
for(let [x,z] of [[-3.7,5],[3.7,5],[-3.7,-4],[3.7,-4]]){box(x,0,z,1.65,.48,.75,'#b0a58b');box(x,.43,z,1.65,.07,.75,'#c7bba1');box(x,.50,z,1.49,.012,.59,'#766c54');for(let j=0;j<5;j++){ball(x-.64+j*.32,.62,z,.24,'#637e4e');for(let k=0;k<4;k++){const a=k*Math.PI/2;ball(x-.64+j*.32+.075*Math.cos(a),.83,z+.075*Math.sin(a),.055,j%2?'#ddb56e':'#bf7d83');}ball(x-.64+j*.32,.84,z,.043,'#dfb358');}obstacles.push([x-.825,x+.825,z-.375,z+.375]);}
// Soft contact shadows: flattened translucent geometry, so they follow the camera in 3D.
function shadow(x,z,rx,rz){for(let k=0;k<3;k++){let v=[],a=1-k*.23;for(let i=0;i<20;i++){let t=2*Math.PI*i/20;v.push([x+rx*a*Math.cos(t),.026+k*.0004,z+rz*a*Math.sin(t)])}face(v,'rgba(56,54,42,0.09)')}}
shadow(0,0,3.3,2.8);shadow(-6,9,1.05,.92);shadow(-12,16,3.3,1.4);
for(let [x,z] of [[-7,-7],[7,-7],[-8,5],[8,5],[-19,-2],[19,-2],[-14,13],[14,13]])shadow(x+.4,z-.2,1.6,1.35);
for(let [x,z] of [[-11.5,-8.0],[2,-8.5],[10,11],[-3,10],[11.4,-8.4]])shadow(x,z,.38,.27);
// phone box, café cup and museum object vocabulary
function spot(id,x,y,z,emoji,english,zh,isWord=false){points.push({id,x,y,z,emoji,english,zh,isWord})}
spot('museum',0,6.25,-10.8,'🏛️','Museum','博物馆');spot('cafe',-13,2.95,-7.1,'☕','Café','咖啡店');spot('hotel',14.4,1.5,-8.3,'🛎️','Hotel','酒店');spot('transport',14,4.9,8.5,'🚇','Tube','地铁问路');spot('airport',-19,4.7,5.8,'🛬','Heathrow (LHR)','希思罗机场入境');spot('shopping',-22,3,-8.5,'🛍️','Market','购物');spot('emergency',22,3,-8.5,'✚','Pharmacy','紧急求助');spot('help-notice',20.45,1.10,-8.57,'','Help notice','近看求助牌',true);spot('fountain',0,2.85,0,'','fountain','喷泉',true);spot('phone',-6,3.17,9,'','phone box','电话亭',true);spot('bus',-12,3.73,16,'','double-decker bus','双层巴士',true);spot('bench',5,1.6,4,'','bench','长椅',true);spot('menu',-16,1.7,-8,'','menu','菜单',true);spot('street sign',5.2,3.2,-6.5,'','street sign','路牌',true);
// Seven distinct miniature destinations. Stylised educational reconstructions, not exact floor plans.
const district=(cx,ground='#d1c6ad')=>box(cx,-.14,0,48,.13,46,ground);
function wallArt(x,y,z,w,h,colors){box(x,y,z,w+.23,h+.23,.14,'#b2884a');box(x,y+.115,z+.09,w,h,.09,'#e3d6b5');for(let i=0;i<colors.length;i++){let yy=y+.17+(h-.12)*i/colors.length;box(x,yy,z+.15,w-.13,(h-.12)/colors.length,.02,colors[i])}ball(x-.23,y+h*.58,z+.19,.22,'#e6c77a')}
function roundel(x,y,z,t){box(x,y-.32,z,2.85,.56,.15,'#273b66');frontSign(x,y-.02,z+.11,t,.22);cyl(x,y+.25,z,.39,.08,'#bd3336',20)}
// Tube: ticket gate, tiled platform, route board, red and cream train.
district(100,'#a8a99f');box(100,0,-14,31,6.6,.45,'#e2dfd2');
// Enclose the authored opening view too: the previous shallow ceiling ended at z9,
// before the mobile camera at z19.5, exposing the outdoor sky above an underground hall.
box(100,6.6,3.2,31,.24,36.4,'#d4d0c1');
for(let x=86;x<=114;x+=4){
 box(x,6.4,3.2,.16,.20,36.4,'#777973');
 for(let z of [-8,-1,6,13,19]){
  box(x,6.30,z,1.18,.065,.27,'#f7eacd');
 }
}
for(let dx of [-14.8,14.8]){box(100+dx,0,3.2,.36,6.6,36.4,'#c6c2b5');box(100+dx,3.65,3.2,.12,.32,35.9,'#95714d')}
box(100,0,21.43,30,.6+6.04,.24,'#c6c2b5');box(100,3.65,21.27,29.6,.32,.08,'#95714d');
for(let x=86;x<=114;x+=2.8)box(x,0,21.25,.04,6.50,.045,'#b6b7ad');

for(let y=.5;y<5.5;y+=.55)box(100,y,-13.7,30,.025,.08,'#b7b7a9');
for(let x=85;x<=115;x+=2)box(x,0,-13.67,.025,5.5,.03,'#bfc0b4');
box(100,3.8,-13.6,30,.5,.1,'#95714d');frontSign(100,5.9,-13.45,'OXFORD CIRCUS · BAKERLOO LINE',.44,'#263b43');
// Separate the training passenger floor from the track. Safety stripe and
// simplified tactile blocks teach the visual boundary without replicating an actual layout.
box(100,-.10,7.48,30,.23,27.5,'#b4b5aa');
box(100,-.10,-8.7,30,.10,4.7,'#62686a');
box(100,.135,-6.25,30,.025,.25,'#dfb940');
for(let x=85.25;x<114.8;x+=.50){
 face([[x,.137,-5.98],[x+.46,.137,-5.98],[x+.46,.137,-5.67],[x,.137,-5.67]],'#999e93');
 for(let u of [.10,.24,.38])for(let z of [-5.91,-5.78]){
  const a=x+u,q=.035;face([[a-q,.140,z],[a,.140,z-q],[a+q,.140,z],[a,.140,z+q]],'#c0c1b0');
 }
}
box(100,.14,-6.10,30,.025,.045,'#e5ddc1');
box(100,-.005,-10.0,30,.08,.20,'#343d43');
// Original partial static 1972-stock-inspired study train: red paired doors,
// ivory/silver side and navy sill, curved shoulder/roof. No exact signage or
// real service identity. The geometry is five visible representative sections.
{
 const Z=-10.1,front=Z+1.16,white='#e2ded3',blue='#344e6d',red='#b74743',redDark='#993b38',glass='#536f7a';
 const profile=[[-.92,.25],[-1.14,.47],[-1.16,.9],[-1.16,2.35],[-1.04,2.76],[-.79,3.05],[-.42,3.22],[0,3.28],[.42,3.22],[.79,3.05],[1.04,2.76],[1.16,2.35],[1.16,.9],[1.14,.47],[.92,.25]];
 const q=(x,p)=>[x,p[1],Z+p[0]];
 const pane=(x,y,w,h,z,c)=>{const r=.08;return [[x-w/2+r,y],[x+w/2-r,y],[x+w/2,y+r],[x+w/2,y+h-r],[x+w/2-r,y+h],[x-w/2+r,y+h],[x-w/2,y+h-r],[x-w/2,y+r]].map(([a,b])=>[a,b,z]);};
 const quad=(x0,x1,y0,y1,z,c)=>face([[x0,y0,z],[x1,y0,z],[x1,y1,z],[x0,y1,z]],c);
 for(let x=88;x<=112;x+=6){
  const a=x-2.88,b=x+2.88;
  for(let i=0;i<profile.length;i++){const j=(i+1)%profile.length;
   const c=i===0||i===1||i===12||i===13?blue:i>=4&&i<=9?'#a6b0af':white;
   // Segment only the visible face bands beneath the windows and doors.
   // Canvas painter sorting now compares matching surface centres, not a whole carriage.
   const cuts=i>=9&&i<=13?[a,x-2.785,x-.935,x,x+.935,x+2.785,b]:[a,b];
   for(let k=0;k<cuts.length-1;k++)face([q(cuts[k],profile[i]),q(cuts[k+1],profile[i]),q(cuts[k+1],profile[j]),q(cuts[k],profile[j])],c)
  }
  face(profile.map(v=>q(a,v)).reverse(),redDark);face(profile.map(v=>q(b,v)),redDark);
  // Front-only raised visual seals and closed static doors are readable at walking distance.
  for(const [u,v] of [[a+.08,x-.935],[x-.935,x],[x,x+.935],[x+.935,b-.08]]){
   quad(u,v,.5,.9,front+.006,blue);quad(u,v,.905,.98,front+.009,'#9da8a8');
  }
  for(let dx of [-1.86,1.86]){
   const xc=x+dx;
   face(pane(xc,1.42,1.42,1.02,front+.015,'#303f47'),'#303f47');
   face(pane(xc,1.49,1.28,.88,front+.020,glass),glass);
   quad(xc-.52,xc+.52,2.25,2.30,front+.025,'#9bb0ad');
  }
  // Twin sliding leaves, no moving train or way to board this study-only platform.
  for(let sign of [-1,1]){
   const xc=x+sign*.4675;
   quad(xc-.4675,xc+.4675,.46,2.35,front+.020,'#713330');
   quad(xc-.43,xc+.43,.50,2.35,front+.025,sign<0?red:redDark);
   face([[xc-.43,2.35,front+.025],[xc+.43,2.35,front+.025],[xc+.43,2.76,Z+1.055],[xc-.43,2.76,Z+1.055]],red);
   face([[xc-.43,2.76,Z+1.055],[xc+.43,2.76,Z+1.055],[xc+.37,3.02,Z+.82],[xc-.37,3.02,Z+.82]],redDark);
   face(pane(xc,1.57,.62,.83,front+.032,'#2c424c'),'#2c424c');
   face(pane(xc,1.64,.48,.70,front+.038,glass),glass);
   quad(xc-.18,xc+.18,2.215,2.255,front+.042,'#9caca9');
  }
  quad(x-.023,x+.023,.51,2.35,front+.045,'#593b39');
  quad(x-.92,x+.92,.47,.54,front+.045,'#a6afac');
  // Simplified inter-section dark bellows and base separation.
  if(x<112){box(b+.12,.26,Z,.20,2.64,1.86,'#313e47');box(b+.12,.24,Z,.32,.10,1.3,'#444e56')}
 }
}
// Original lesson gateline: raised yellow reader on an angled head, a recessed
// indicator and brushed steel cabinet. Same footprint; illustrative, no fare transaction.
for(let x=96;x<=104;x+=2){
 const z=5,steel='#96aaa9',edge='#526b70',dark='#344c55';
 // Low chamfered cabinet, elongated side panels and dark base.
 const outline=[[-.43,-.675],[.43,-.675],[.55,-.53],[.55,.53],[.43,.675],[-.43,.675],[-.55,.53],[-.55,-.53]];
 const at=(p,y)=>[x+p[0],y,z+p[1]],lower=outline.map(p=>at(p,.12)),upper=outline.map(p=>at(p,1.18));
 box(x,0,z,.93,.12,1.19,edge);
 for(let k=0;k<8;k++){const j=(k+1)%8;face([lower[k],lower[j],upper[j],upper[k]],shade(steel,[.75,.84,.90,.95,1.07,.96,.88,.81][k]));}
 face(upper,'#b7c5c2');
 for(let d of [-1,1]){
  // inset service seam on long side, folded upper trim
  const sx=x+d*.552;
  face([[sx,.25,z-.43],[sx,.25,z+.43],[sx,1.01,z+.43],[sx,1.01,z-.43]],'#7c9698');
  face([[sx+d*.002,.31,z-.40],[sx+d*.002,.31,z+.40],[sx+d*.002,.33,z+.40],[sx+d*.002,.33,z-.40]],'#b3c2bf');
 }
 // Sloping top: passenger-facing forward end lower than rear lip, reader on plane.
 const pt=(u,v,w=0)=>[x+u,1.32+.16*(1-v)+w,z+.04+v*.57];
 face([pt(-.46,0),pt(.46,0),pt(.46,1),pt(-.46,1)],dark);
 face([[x-.46,1.18,z+.04],pt(-.46,0),pt(-.46,1),[x-.46,1.18,z+.61]],edge);
 face([[x+.46,1.18,z+.04],[x+.46,1.18,z+.61],pt(.46,1),pt(.46,0)],edge);
 face([[x-.46,1.18,z+.61],[x+.46,1.18,z+.61],pt(.46,1),pt(-.46,1)],'#48616a');
 // Yellow circular target, not a real payment device or logo.
 const disc=(r,col,h)=>face(Array.from({length:12},(_,i)=>{let a=i*Math.PI/6;return pt(.19+r*Math.cos(a),.52+(r/.57)*Math.sin(a),h)}),col);
 disc(.203,'#293f46',.008);disc(.165,'#edca48',.014);disc(.121,'#f3dc72',.018);
 face([pt(.13,.40,.021),pt(.25,.40,.021),pt(.25,.64,.021),pt(.13,.64,.021)],'#e5be37');
 // Neutral direction/reader panel inset rather than unsupported green status light.
 face([pt(-.35,.23,.009),pt(-.06,.23,.009),pt(-.06,.75,.009),pt(-.35,.75,.009)],'#203d47');
 face([pt(-.27,.54,.014),pt(-.145,.54,.014),pt(-.145,.65,.014),pt(-.27,.65,.014)],'#d5e2d4');
 face([pt(-.30,.52,.015),pt(-.205,.35,.015),pt(-.11,.52,.015)],'#d5e2d4');
 // Low front casing, inset black slot and small neutral teaching indicator.
 face([[x-.28,.79,z+.676],[x+.28,.79,z+.676],[x+.28,1.10,z+.676],[x-.28,1.10,z+.676]],'#526e75');
 face([[x-.19,.97,z+.678],[x+.19,.97,z+.678],[x+.19,1.02,z+.678],[x-.19,1.02,z+.678]],'#263e45');
}
box(100,0,-4.5,.12,3.20,.12,'#6b6b64');
box(100,3,-4.5,6.3,1.28,.16,'#20374e');
frontSign(100,3.91,-4.39,'NORTHBOUND',.34);
frontSign(100,3.43,-4.39,'BAKER STREET',.37);
// A second shallow teaching placard on the existing sign, not an official map.
box(100,2.46,-4.47,6.30,.48,.17,'#d8cbbb');
box(100,2.52,-4.37,6.13,.38,.026,'#f3e8ce');
frontSign(100,2.73,-4.35,'OXFORD CIRCUS  >  REGENT’S PARK  >  BAKER STREET',.118,'#664733');


person(102,1,'#2f4d70','#e0b174','station');spot('transport',98.6,2.0,-2.8,'🚇','Bakerloo line','地铁任务');spot('tap',96,2,5,'','tap in','刷卡进站',true);spot('platform',109,3,-7,'','platform','站台',true);
// Baker Street: 221B facade, street, magnifying glass and traditional townhouse.
district(200,'#c7bba2');
// Original Georgian-inspired teaching facade: four levels, sash reveals,
// moulded stone surround, radial fanlight, panelled black door. The separate
// North Gower Street cafe district, lesson anchors and approach remain unchanged.
function bakerTownhouse(x){
 const front=-6,brick='#9f7356',stone='#d9c9ae',cream='#e5dbc5',iron='#2b3432',wood='#182b28';
 box(x,0,-9,10,8.60,6,brick);
 // Shallow parapet, concealed roof and chimney stacks.
 box(x,8.37,-9,10.16,.28,6.14,stone);box(x,8.65,-9,10.04,.62,6.04,'#55524a');
 for(const xx of [x-3.35,x+3.10]){box(xx,9.1,-9.55,.90,.84,.65,brick);box(xx,9.92,-9.55,1.06,.14,.83,stone);for(const dx of [-.23,.23])cyl(xx+dx,10.06,-9.55,.115,.24,'#68483a',10);}
 // Rusticated lower storey with horizontal stone seams and substantial stringcourse.
 box(x,0,front+.095,10.02,3.42,.19,'#cdbda3');
 for(let y=.34;y<3.40;y+=.30)box(x,y,front+.20,10.04,.021,.025,'#ab9d86');
 for(const y of [3.38,3.51,8.23])box(x,y,front+.12,10.16,.10,.31,cream);
 // Sash units: shadow reveal, inset glass, six small lights, thin sash rails and projecting sills.
 function sash(xx,y,w,h,z,lower=false){
   box(xx,y-.04,z,w+.20,h+.13,.105,'#b3a28b');
   box(xx,y,z+.068,w+.055,h,.09,'#615d53');
   box(xx,y+.08,z+.12,w-.14,h-.17,.055,'#3f5960');
   const glass=['#59777e','#4a666d','#71888b','#45616a','#65818a','#536b71'];
   for(let j=0;j<3;j++)for(let i=0;i<2;i++)box(xx+(i-.5)*(w-.16)/2,y+.115+j*(h-.22)/3,z+.158,(w-.16)/2-.026,(h-.22)/3-.033,.012,glass[(i+j*2+(lower?1:0))%6]);
   const g=z+.188;
   for(const dx of [-(w-.055)/2,(w-.055)/2,0])box(xx+dx,y+.045,g,.047,h-.075,.044,cream);
   for(const dh of [.035,h/3,h*2/3,h-.06])box(xx,y+dh,g,w,.055,.045,cream);
   box(xx,y-.13,z+.14,w+.36,.115,.34,stone);box(xx,y-.18,z+.10,w+.24,.06,.22,'#baab93');
   if(!lower){
     // Gauge-brick lintel, individually shaded headers with central keystone.
     for(let j=-4;j<=4;j++)box(xx+j*(w+.22)/9,y+h+.045,z+.045,(w+.20)/9-.014,.16,.12,j===0?'#c79f78':['#ac7754','#be8860','#ad805e'][Math.abs(j)%3]);
   }else box(xx,y+h,z+.095,w+.24,.15,.23,stone);
 }
 for(const xx of [x-3.05,x+3.05])sash(xx,.66,1.64,1.90,front+.24,true);
 for(const y of [4.04,5.46,6.91])for(const xx of [x-2.92,x,x+2.92])sash(xx,y,1.31,y>6?1.02:1.17,front+.04);
 // Door surround and threshold. Tops of the steps project only into the doorway approach.
 box(x,.015,-5.19,2.47,.12,.76,'#ab9c86');box(x,.135,-5.38,2.25,.10,.56,stone);
 const dz=-5.30,base=.24,archY=2.62,r=.72;
 box(x,base,dz,1.48,2.38,.22,wood);
 box(x,base+.03,dz+.125,1.36,2.32,.07,'#263631');
 for(const yy of [base+.14,base+.89,base+1.64])for(const dx of [-.34,.34]){
   box(x+dx,yy,dz+.17,.58,.57,.04,'#111e1d');
   box(x+dx,yy+.045,dz+.202,.48,.48,.036,'#354741');
   box(x+dx,yy+.085,dz+.23,.39,.39,.022,'#25332f');
 }
 // Narrow raised stile and meeting rails.
 for(const dx of [-.69,0,.69])box(x+dx,base+.03,dz+.217,.065,2.30,.047,'#40514a');
 for(const yy of [base+.04,base+.76,base+1.51,base+2.27])box(x,yy,dz+.215,1.40,.065,.046,'#40514a');
 // Painted surround, plinth bases and arch: radial stone voussoirs and fanlight bars.
 for(const dx of [-.87,.87]){
   box(x+dx,.22,dz-.02,.26,2.42,.44,stone);
   box(x+dx,.22,dz+.21,.12,2.39,.075,cream);
   box(x+dx,.22,dz+.04,.38,.17,.46,'#b5a58a');
   box(x+dx,2.50,dz+.04,.39,.13,.48,cream);
 }
 const arc=(a,R,Z)=>[x+R*Math.cos(a),archY+R*Math.sin(a),Z];
 for(let i=0;i<18;i++){
   let a=i*Math.PI/18,b=(i+1)*Math.PI/18;
   face([[x,archY,dz+.19],arc(a,r-.025,dz+.19),arc(b,r-.025,dz+.19)],i%2?'#39545a':'#48636a');
   const t=a+.018,u=b-.018,outer=.99,inr=.76,Z=dz+.21;
   face([arc(t,inr,Z),arc(t,outer,Z),arc(u,outer,Z),arc(u,inr,Z)],i===8||i===9?'#e3d3b8':i%2?'#cdbda2':'#d9c9ae');
 }
 for(let i=1;i<6;i++){const a=i*Math.PI/6;const q=arc(a,r-.01,dz+.23),v=[x,archY,dz+.23];jointTube(v,q,.018,.018,'#ced2bd',6)}
 jointTube([x-r,archY,dz+.23],[x+r,archY,dz+.23],.023,.023,cream,6);
 // Brass letter plate, round knocker, and doorknob (not an interactive real-world door).
 box(x,1.39,dz+.26,.35,.10,.05,'#b69759');
 box(x,1.42,dz+.29,.26,.021,.023,'#4c3d2d');
 const ky=1.87,kz=dz+.26;for(let i=0;i<16;i++){let a=i*Math.PI/8,b=(i+1)*Math.PI/8;jointTube([x+.126*Math.cos(a),ky+.155*Math.sin(a),kz],[x+.126*Math.cos(b),ky+.155*Math.sin(b),kz],.022,.022,'#c7ab65',6)}
 ellipsoid(x+.50,1.14,dz+.31,.075,.075,.062,'#c2a261',12,7);
 plaque(x,2.30,dz+.26,.68,.25,'#263330','221B',.18,'#e8dbb4');
 // Low wrought-iron railings to either side only; leave the central doorway and directions hotspot clear.
 for(const pair of [[x-4.70,x-2.55],[x+2.55,x+4.70]]){
   const [a,b]=pair,Z=-4.85;box((a+b)/2,.11,Z,b-a,.15,.27,'#a89b84');
   for(let q=a;q<=b+.001;q+=.29){cyl(q,.23,Z,.023,.79,iron,8);cyl(q,1.02,Z,.043,.085,iron,8,.01);}
   box((a+b)/2,.44,Z,b-a,.047,.05,iron);box((a+b)/2,.93,Z,b-a,.047,.05,iron);
   obstacles.push([a-.17,b+.17,Z-.17,Z+.17]);
 }
 obstacles.push([x-5.5,x+5.5,-12.6,-5.30]);obstacles.push([x-1.30,x+1.30,-5.30,-4.81]);
}
bakerTownhouse(200);building(188,-9,9,6,7.5,'#b7a28a','#5f5146');building(212,-9,9,6,7.5,'#ac8c72','#6a4c3d');
plaque(200,3.65,-5.45,4.22,.39,'#e8e6d4','BAKER STREET',.24,'#203930');lamp(195,0);tree(207,1,.9);person(203,-2,'#384954','#e5bb83','detective');box(200,-.02,9,44,.05,5,'#798482');for(let x=182;x<220;x+=4)box(x,.01,9,2.1,.025,.1,'#eadcc0');
spot('directions',198.55,2.55,-4.8,'🔎','221B Baker Street','侦探问路');spot('door',200,1.5,-5,'','front door','正门',true);
// British Museum Great Court — an original ring-to-rectangle interpretation.
// Close the former sky gap with a continuous triangular canopy that meets the
// circular Reading Room cornice and the perimeter walls (not a measured survey).
district(300,'#e5e1d6');
{
 const cx=300,cz=-7,half=21.1,zBack=-14.5,zFront=21.0,outerY=6.60,innerY=7.12;
 // The court enclosure sits beyond the original walking bounds. The south
 // side is deliberately open for the study view; its high beam supports the roof.
 box(cx,0,zBack,42.5,outerY,.34,'#ddd7c9');
 for(const side of [-1,1]){
  const x=cx+side*21.23;
  box(x,0,(zBack+zFront)/2,.30,outerY,zFront-zBack,'#ddd7c9');
  box(x-side*.16,5.88,(zBack+zFront)/2,.35,.20,zFront-zBack,'#e9e3d6');
  for(let z=zBack+2.05;z<zFront-1.0;z+=5.65){
   box(x-side*.19,.16,z,.18,5.95,.31,'#e9e4d6');
   box(x-side*.20,5.93,z,.46,.25,.66,'#d5cebd');
   box(x-side*.18,3.08,z+1.80,.09,1.79,1.50,'#b5c3c2');
   box(x-side*.26,3.08,z+1.80,.05,1.82,.085,'#eee7d8');
   box(x-side*.26,3.90,z+1.80,.05,.075,1.50,'#eee7d8');
  }
 }
 for(let x=cx-19;x<=cx+19;x+=3.8){cyl(x,0,zBack+.58,.27,6.02,'#e6e1d3',12);box(x,6.02,zBack+.58,.69,.20,.69,'#dfd8c9')}
 box(cx,6.32,zBack+.35,42.35,.28,.45,'#eae3d5');
 box(cx,6.37,zFront,42.4,.23,.30,'#d6dacf');
 // Warm pale stone drum with an actual continuous upper cornice. Leave the
 // existing task label and object locations where they were.
 cyl(cx,0,cz,4.60,6.83,'#ddd5c1',36);
 for(const [y,r,h,c] of [[.04,4.72,.20,'#c5bcab'],[.24,4.66,.11,'#e5dece'],[3.64,4.66,.13,'#e7e0d1'],[6.60,4.75,.18,'#cfc8b8'],[6.78,4.90,.22,'#ebe3d2'],[7.00,4.95,.12,'#d9d3c5']])cyl(cx,y,cz,r,h,c,36);
 // Narrow original radial stone panels and window-like shallow recesses.
 for(let i=0;i<12;i++){
  const a=i*Math.PI/6,dx=Math.cos(a),dz=Math.sin(a),x=cx+4.63*dx,z=cz+4.63*dz;
  box(x,.36,z,.095,3.16,.22,'#d1c8b4',a);
  box(x,5.04,z,.10,1.13,.56,'#bbc4bd',a);
  box(cx+4.68*dx,5.04,cz+4.68*dz,.052,1.13,.045,'#e9e1d1',a);
 }
 frontSign(cx,4.58,-2.31,'GREAT COURT',.50,'#293d3d');
 // Every roof cell is split once into two triangles sharing exact vertices.
 // Include all rectangle-corner angles so the steel edge never cuts across a corner.
 const angles=Array.from({length:24},(_,i)=>i*2*Math.PI/24);
 for(const dx of [-half,half])for(const dz of [zBack-cz,zFront-cz])angles.push((Math.atan2(dz,dx)+2*Math.PI)%(2*Math.PI));
 angles.sort((a,b)=>a-b);
 const n=angles.length,levels=[0,.25,.50,.75,1],outer=(a)=>{
  const u=Math.cos(a),v=Math.sin(a),dx=Math.abs(u)>1e-9?half/Math.abs(u):Infinity,dz=Math.abs(v)>1e-9?(v>0?zFront-cz:cz-zBack)/Math.abs(v):Infinity;
  return Math.min(dx,dz);
 };
 const rings=levels.map(t=>angles.map(a=>{
  const r=lerp(4.92,outer(a),t),y=lerp(innerY,outerY,t)+1.38*Math.sin(Math.PI*t);
  return [cx+r*Math.cos(a),y,cz+r*Math.sin(a)];
 }));
 const edges=new Set();
 function mullion(i,j,k,l){
  const aa=i*n+j,bb=k*n+l,key=aa<bb?aa+':'+bb:bb+':'+aa;
  if(edges.has(key))return;edges.add(key);
  const u=rings[i][j],v=rings[k][l],dx=v[0]-u[0],dz=v[2]-u[2],m=Math.hypot(dx,dz)||1,ox=-dz/m*.038,oz=dx/m*.038;
  face([[u[0]+ox,u[1]-.024,u[2]+oz],[v[0]+ox,v[1]-.024,v[2]+oz],[v[0]-ox,v[1]-.024,v[2]-oz],[u[0]-ox,u[1]-.024,u[2]-oz]],'#e0e0d7');
 }
 for(let i=0;i<levels.length-1;i++)for(let j=0;j<n;j++){
  const k=(j+1)%n,a=rings[i][j],b=rings[i][k],c=rings[i+1][j],d=rings[i+1][k];
  if((i+j)%2===0){
   face([a,b,d],'rgba(211,228,230,.34)');face([a,d,c],'rgba(186,215,225,.27)');mullion(i,j,i+1,k);
  }else{
   face([a,b,c],'rgba(207,226,231,.30)');face([b,d,c],'rgba(223,235,230,.36)');mullion(i,k,i+1,j);
  }
  mullion(i,j,i,k);mullion(i+1,j,i+1,k);mullion(i,j,i+1,j);mullion(i,k,i+1,k);
 }
}
// Original teaching replicas, not a reconstruction of the museum's actual Room 4 displays.
function rosettaStudy(x,z){
 const y=1.24,profile=[[0,-.59,.60],[.29,-.63,.58],[.60,-.63,.65],[.89,-.65,.62],[1.08,-.59,.43],[1.23,-.56,.28],[1.39,-.47,.04],[1.52,-.35,-.12]];
 const ring=(r,depth)=>[[x+r[1],y+r[0],z+depth],[x+r[2],y+r[0],z+depth]];
 for(let k=0;k<profile.length-1;k++){
  const a=ring(profile[k],.17), b=ring(profile[k+1],.17), c=ring(profile[k],-.17),d=ring(profile[k+1],-.17);
  face([a[0],a[1],b[1],b[0]],['#434746','#404543','#474a48','#444947'][k%4]);
  face([c[1],c[0],d[0],d[1]],'#353936');face([c[0],a[0],b[0],d[0]],'#565b55');face([a[1],c[1],d[1],b[1]],'#303532');
 }
 const a=ring(profile.at(-1),.17),b=ring(profile.at(-1),-.17);face([a[0],a[1],b[1],b[0]],'#676b61');
 const bounds=h=>{for(let k=0;k<profile.length-1;k++){let A=profile[k],B=profile[k+1];if(h>=A[0]&&h<=B[0]){let t=(h-A[0])/(B[0]-A[0]);return [lerp(A[1],B[1],t)+.085,lerp(A[2],B[2],t)-.080]}}return null};
 // The three differently spaced bands are abstract incision marks, NOT transcribed scripts.
 for(let h=.105;h<1.43;h+=h<.50?.048:h<.94?.047:.077){
  let b=bounds(h);if(!b||b[1]-b[0]<.085)continue;
  const upper=h>=.94,middle=h>=.50&&!upper,step=upper?.080:middle?.047:.063;
  for(let i=0;i<Math.floor((b[1]-b[0])/step);i++){
   let q=b[0]+i*step+.012, l=step*(.46+.18*Math.sin(i*2.3+h*11)),dy=upper?.020:middle?.011:.014,ink=upper?'#aaa99a':middle?'#959e91':'#9ca197';
   face([[x+q,y+h,z+.173],[x+q+l,y+h,z+.173],[x+q+l*.70,y+h+dy,z+.173],[x+q+.004,y+h+dy,z+.173]],ink);
   if(upper||(!middle&&i%3===0))face([[x+q+.009,y+h-dy*.35,z+.174],[x+q+.019,y+h-dy*.35,z+.174],[x+q+.019,y+h+dy*1.55,z+.174],[x+q+.009,y+h+dy*1.55,z+.174]],ink);
  }
 }
 for(let i=0;i<33;i++){let h=.04+(i*67%133)/100,b=bounds(h);if(!b||b[1]-b[0]<.09)continue;let q=b[0]+(b[1]-b[0])*(i*37%101)/101;face([[x+q,y+h,z+.172],[x+q+.018,y+h+.003,z+.172],[x+q+.005,y+h+.014,z+.172]],i%3===0?'#787c70':'#515751')}
 for(let dx of [-.43,.43])box(x+dx,1.20,z+.12,.095,.13,.49,'#756b54');
}
// Lathed blue-and-white study vessels with foot, shoulder, neck, open rim and original ornament.
function ceramicStudy(x,z,type){
 let scale=type===1?1.10:.86, y=1.22;
 let p=type===1?[[0,.19],[.07,.19],[.13,.25],[.27,.34],[.52,.36],[.68,.29],[.77,.18],[.88,.145],[.96,.19],[.99,.19]]:
 [[0,.16],[.06,.17],[.12,.23],[.27,.31],[.43,.33],[.58,.24],[.64,.17],[.72,.17],[.75,.20],[.79,.20]];
 const blue='#355d89',white='#e8e9dc',n=24;
 function pt(r,h,i,d=0){let a=i/n*Math.PI*2;return [x+(r*scale+d)*Math.cos(a),y+h*scale,z+(r*scale+d)*Math.sin(a)]}
 for(let k=0;k<p.length-1;k++){
  const [h,r]=p[k],[H,R]=p[k+1];
  for(let i=0;i<n;i++){let kcol=k===1||k===p.length-2?blue:white;face([pt(r,h,i),pt(r,h,i+1),pt(R,H,i+1),pt(R,H,i)],shade(kcol,.85+.15*Math.sin(i/n*Math.PI*2)))}
  if(k===3||k===4){for(let i=0;i<n;i+=2){let h0=h+(H-h)*.12,h1=h+(H-h)*.85,r0=lerp(r,R,.12),r1=lerp(r,R,.85),rm=lerp(r,R,.5),hm=(h+H)*.5;face([pt(r0,h0,i+1,.004),pt(rm,hm,i+1.65,.004),pt(r1,h1,i+1,.004),pt(rm,hm,i+.35,.004)],blue)}}
 }
 let [h,r]=p.at(-1);
 for(let i=0;i<n;i++){face([pt(r,h,i),pt(r,h,i+1),pt(r-.034,h,i+1),pt(r-.034,h,i)],'#f7f1d9');face([pt(r-.034,h,i),pt(r-.034,h,i+1),pt(r-.043,h-.10,i+1),pt(r-.043,h-.10,i)],'#a8b5ad')}
 cyl(x,y+(h-.103)*scale,z,(r-.043)*scale,.005,'#718e9b',24);
}
// Original generic ceramics for the central comparison case: curved bowl and upright dish.
// Not named or copied historical objects; the existing right-hand blue-and-white study stays unchanged.
function ceramicBowlStudy(x,z){
 const n=16,y=1.22,profile=[[.0,.18],[.055,.19],[.085,.20],[.12,.27],[.21,.36],[.30,.405],[.35,.42],[.35,.393],[.25,.35],[.16,.26],[.115,.10],[.115,.045]];
 const pt=(r,h,j)=>[x+r*Math.cos(j/n*2*Math.PI),y+h,z+r*Math.sin(j/n*2*Math.PI)];
 for(let k=0;k<profile.length-1;k++){let [h,r]=profile[k],[H,R]=profile[k+1];
  for(let j=0;j<n;j++){let c=k===6?'#dae3c9':k<2?'#8a9b7d':k>6?'#a7c1a6':'#91b19a';face([pt(r,h,j),pt(r,h,j+1),pt(R,H,j+1),pt(R,H,j)],shade(c,.91+.09*Math.sin(j/n*2*Math.PI)));}}
 cyl(x,y+.11,z,.046,.006,'#a7c1a6',n);
}
function ceramicDishStudy(x,z){
 const y=1.71,n=20,profile=[[0,.115],[.025,.128],[.05,.24],[.088,.395],[.126,.46],[.158,.46],[.158,.426],[.114,.36],[.075,.23],[.063,.045]];
 // A shallow blue-white teaching dish on an angled stand; facing the aisle (+z).
 const pt=(r,h,j)=>{let a=j/n*2*Math.PI,u=r*Math.cos(a),v=r*Math.sin(a);return [x+u,y+v*.96+h*.28,z-v*.28+h*.96]};
 for(let k=0;k<profile.length-1;k++){let [h,r]=profile[k],[H,R]=profile[k+1];
  for(let j=0;j<n;j++){let c=k===4||k===6?'#355d89':k===7&&j%3===0?'#6686a7':'#e6e7db';face([pt(r,h,j),pt(r,h,j+1),pt(R,H,j+1),pt(R,H,j)],shade(c,.9+.1*Math.sin(j/n*2*Math.PI)));}}
 for(let j=0;j<n;j++){face([pt(.045,.063,j),pt(.045,.063,j+1),[x,y+.063*.28,z+.063*.96]],'#d5e1dc');}
 for(let dx of [-.22,.22])box(x+dx,1.22,z-.055,.055,.19,.35,'#756b54');
}
for(let i=0;i<3;i++){let x=296.3+3.7*i;box(x,0,2,2.7,1.1,2.1,'#cbc6b7');box(x,1.1,2,2.7,.10,2.1,'#303b41');
 if(i===0)rosettaStudy(x,2);
 else if(i===1){ceramicBowlStudy(x-.83,2);ceramicStudy(x,2,1);ceramicDishStudy(x+.83,2);}
 else for(let j=-1;j<=1;j++)ceramicStudy(x+j*.83,2,j===0?1:0);
}
// Existing display plinths: keep their actual footprint solid and the aisles open.
for(let x of [296.3,300,303.7])obstacles.push([x-1.35,x+1.35,.95,3.05]);
for(let x of [296.3,300,303.7]){for(let dx of [-1.25,1.25])for(let dz of [-.92,.92])box(x+dx,1.18,2+dz,.035,1.69,.035,'#afa994');box(x,2.87,2,2.55,.06,1.89,'#c3c0ad');for(let z of [1.08,2.92])box(x,1.16,z,2.55,.055,.05,'#c0bbaa');}
// Mount the labels below the cases, rather than obstructing the teaching pieces.
plaque(296.3,.77,3.07,2.25,.27,'#384844','ROSETTA STONE',.18);plaque(303.7,.77,3.07,2.25,.27,'#384844','CHINESE CERAMICS',.16);

person(302.7,4.1,'#547c76','#b7855e','museum');spot('museum',300,4,-2.2,'🏛️','Great Court','大英博物馆');spot('stone',296.3,2.88,2,'','Rosetta Stone','罗塞塔石碑',true);spot('porcelain',303.7,2.88,2,'','porcelain','瓷器',true);
// National Gallery: an original British gallery interior, not a survey of the actual Turner room.
district(400,'#b39a7c');
// Mineral-blue cloth-inspired colour (an original interpretation, not a room survey).
box(400,0,-13,30,7.8,.4,'#465f70');box(385,0,-3,.4,7.8,20,'#405967');box(415,0,-3,.4,7.8,20,'#405967');
// Warm oak parquet, modelled as flush alternating boards rather than a carpet texture.
const galleryOak=['#a98964','#b59671','#ae8e68','#bba07c','#a78660','#b39876'];
for(let r=0;r<16;r++){let z=-12.65+r*1.40;for(let i=0;i<8;i++){let x=385.5+i*3.62+((r%2)?1.05:0);let x2=Math.min(414.8,x+3.58);if(x2>x)face([[x,.025,z],[x2,.025,z],[x2,.025,z+1.365],[x,.025,z+1.365]],galleryOak[(r*5+i*3+(i*r)%5)%6]);}
 if(r%2)face([[385.2,.025,z],[386.51,.025,z],[386.51,.025,z+1.365],[385.2,.025,z+1.365]],galleryOak[r%6]);}
for(let x of [385.5,414.5]){box(x,.026,-2.6,.45,.012,20,'#77593d');box(x,.04,-2.6,.065,.008,20,'#c9ab7d')}
// Stone skirting and a projecting cream-gilt cornice anchor the cloth walls.
for(let y of [0,.48,6.35,6.54,7.10]){let h=y===0?.48:y===.48?.085:y===6.35?.17:y===6.54?.075:.20,c=y===6.54?'#b89b67':'#e5d2b2';box(400,y,-12.62,30,h,.22,c);for(let x of [385.28,414.72])box(x,y,-3,.22,h,20,c)}
for(let x of [387.5,397.3,402.7,412.5]){box(x,.56,-12.45,.48,5.75,.21,'#9a715f');box(x,.62,-12.30,.29,5.62,.08,'#b79a76');box(x,.52,-12.23,.75,.18,.34,'#dbc5a4');box(x,6.04,-12.24,.77,.26,.33,'#e2c99c');}
// Restrained decorative frieze: inset emerald panels and small gold lozenges.
for(let x of [389.8,394.7,400,405.3,410.2]){
 face([[x-1.75,6.72,-12.50],[x+1.75,6.72,-12.50],[x+1.15,7.05,-12.50],[x-1.15,7.05,-12.50]],'#69766a');
 face([[x-.18,6.88,-12.47],[x,7.02,-12.47],[x+.18,6.88,-12.47],[x,6.75,-12.47]],'#c8ae72');
}
// Side studies are invented miniature landscapes, not copied collection paintings.
for(let i of [0,1,3,4]){let x=390+i*5,w=3.5,y=2.0,z=-12.38;
 box(x,y,z,w+.3,3.25,.13,'#78512f');box(x,y+.09,z+.13,w+.13,3.06,.08,'#c6a260');box(x,y+.20,z+.18,w-.10,2.84,.035,'#e6c999');
 let l=x-1.59,r=x+1.59,zz=z+.214;
 face([[l,y+.26,zz],[r,y+.26,zz],[r,y+2.94,zz],[l,y+2.94,zz]],i%2?'#9caeaf':'#b0c1b4');
 face([[l,y+.26,zz+.006],[r,y+.26,zz+.006],[r,y+1.65,zz+.006],[x+.45,y+1.95,zz+.006],[x-.45,y+1.55,zz+.006],[l,y+1.85,zz+.006]],i%2?'#6f8276':'#899276');
 face([[l,y+.26,zz+.012],[r,y+.26,zz+.012],[r,y+.97,zz+.012],[x+.58,y+.78,zz+.012],[x-.25,y+1.12,zz+.012],[l,y+.92,zz+.012]],i%2?'#796e58':'#5d7c6e');
 face([[x-.35,y+.26,zz+.018],[x+.95,y+.26,zz+.018],[x+.42,y+.70,zz+.018],[x+.12,y+1.05,zz+.018]],'#c5b491');
 box(x,y-.24,z+.1,1.06,.17,.07,'#d4c8a9');
}
// Low upholstered settees stand clear of the main viewing aisle, with broad oak feet.
for(let x of [392.3,407.7]){for(let dx of [-1.30,1.30])box(x+dx,0,2.7,.23,.43,1.0,'#6c4c36');box(x,.38,2.7,3.0,.27,1.05,'#835d3e');box(x,.64,2.7,3.04,.18,1.08,'#7b4145');box(x,.81,2.7,2.87,.05,.96,'#a05d5c');obstacles.push([x-1.52,x+1.52,2.16,3.24]);}
person(402.45,-5.2,'#633d59','#e3be88','gallery');frontSign(400,6.05,-12.27,'THE NATIONAL GALLERY',.46,'#ecdbb8');spot('gallery',400,3.3,-7,'🖼️','National Gallery','国家美术馆');spot('painting',395,5.1,-11.9,'','painting','画作',true);
// York, Shambles-inspired timbering, wand shop, tavern & tables.
district(500,'#b8a084');for(let i=-2;i<=2;i++){let x=500+i*7;building(x,-8,6.6,6.5,7.6,'#dfc8a4',i===0?'#773e39':'#40574e','#e9d9bd','#57574f');for(let yy=3;yy<7;yy+=2){box(x,yy,-4.52,6.65,.16,.14,'#694735');for(let dx of [-2.7,-1.4,0,1.4,2.7])box(x+dx,yy,-4.42,.16,1.83,.11,'#614733');for(let d of [-1,1])face([[x+d*2.7,yy,-4.29],[x+d*.18,yy+1.9,-4.29],[x+d*.30,yy+1.9,-4.29],[x+d*2.84,yy,-4.29]],'#634737')}}
frontSign(500,2.43,-4.26,'THE SHAMBLES TAVERN',.26);frontSign(507,2.43,-4.26,'WAND & BOOKS',.33);plaque(493,3.02,-4.23,5.3,.4,'#f2e0b8','YORK',.28,'#423a31');
// Original framed menu case on the tavern frontage; menu language matches
// the existing ordering lesson. No actual business menu, price or allergy claim.
box(498.45,.78,-4.24,1.76,1.31,.10,'#9a7952');
box(498.45,.865,-4.175,1.59,1.14,.035,'#30463d');
frontSign(498.45,1.84,-4.14,'MENU',.22,'#ead2a2');
frontSign(498.45,1.54,-4.14,'FISH & CHIPS',.168,'#f7edd7');
frontSign(498.45,1.28,-4.14,'TEA',.158,'#f7edd7');
frontSign(498.45,1.04,-4.14,'ASK OUR STAFF',.12,'#ead2a2');
box(498.45,1.715,-4.148,1.30,.021,.018,'#cbb88b');

for(let x of [498,502]){
 // Existing two tables: bevelled wood edge and original settings, not a new lesson.
 cyl(x,0,0,.30,.08,'#6c5340',12,.24);cyl(x,.08,0,.10,.79,'#73523c',12);
 cyl(x,.87,0,.74,.055,'#9a7048',20,.72);cyl(x,.925,0,.72,.055,'#b99161',20);
 cyl(x-.19,.985,-.10,.24,.026,'#272f2a',16);cyl(x-.19,1.011,-.10,.21,.034,'#e8dec9',16);
 // One battered fish fillet with a crisp irregular surface, chunky chips,
 // and a lemon wedge, on the existing plate. This is an illustrative meal,
 // not a recipe or allergen declaration. The second table is set for ordering.
 if(x===498){
  const u=x-.245,v=-.11,outline=[[-.16,-.045],[-.12,-.105],[-.02,-.11],[.10,-.074],[.125,-.015],[.105,.056],[.015,.072],[-.12,.039]];
  const ring=(y,scale)=>outline.map(([a,b])=>[u+a*scale,y,v+b*scale]);
  const low=ring(1.041,.90),mid=ring(1.075,1),top=ring(1.100,.76),centre=[u-.019,1.118,v-.02];
  for(let i=0;i<outline.length;i++){let j=(i+1)%outline.length;face([low[i],low[j],mid[j],mid[i]],'#af7a43');face([mid[i],mid[j],top[j],top[i]],i%2?'#ca934f':'#dfac67');face([top[i],top[j],centre],i%2?'#e9b86f':'#dca056');}
  for(let i=0;i<5;i++)box(x-.08+(i%2)*.035,1.042+i%3*.016,-.04+Math.floor(i/2)*.049,.14,.035,.030,i%2?'#e9bf75':'#d6a05c',-.38+i*.27);
  face([[x-.33,1.044,.035],[x-.24,1.044,.072],[x-.28,1.10,.065]],'#e2c653');
  face([[x-.33,1.044,.035],[x-.24,1.044,.072],[x-.285,1.044,-.012]],'#f6e293');
 }else{
  // Folded menu on the unused plate, ready for an order.
  box(x-.20,1.047,-.10,.23,.023,.24,'#b39b71',-.12);
  box(x-.20,1.07,-.10,.20,.012,.21,'#eee2bf',-.12);
  box(x-.20,1.083,-.13,.13,.006,.018,'#40584b',-.12);
 }
 cyl(x+.33,.99,-.08,.10,.035,'#e0cda4',12);cyl(x+.33,1.025,-.08,.075,.16,'#e9ddc4',12,.095);cyl(x+.33,1.185,-.08,.071,.012,'#795b42',12);
 box(x+.21,.983,.26,.27,.02,.30,'#d1be9e',-.22);box(x+.26,1.006,.28,.032,.015,.29,'#a6aca5');
 // Lower, correctly oriented slat-backed seating faces the table, leaving the central route open.
 for(let j=0;j<5;j++)box(x,.55,1.4-.258+j*.129,2.8,.10,.113,j%2?'#b48e62':'#be9567');
 for(let j=0;j<3;j++)box(x,.83+j*.15,1.71,2.8,.13,.12,'#9e714e');
 for(let dx of [-1.22,1.22]){box(x+dx,0,1.4,.13,.55,.59,'#405047');box(x+dx,.55,1.70,.09,.72,.09,'#405047');}
 obstacles.push([x-1.4,x+1.4,1.025,1.78]);
}
// The waiting staff has a narrow physical footprint, not an invisible barrier across the aisle.
obstacles.push([501.66,502.34,-1.25,-.77]);

lamp(495,3);person(502,-1,'#386052','#ca976e','waiter');spot('restaurant',500,3.0,-3.8,'🍽️','York tavern','约克魔法小巷用餐');spot('tavern-menu',498.45,1.93,-4.10,'','Menu','点餐菜单',true);spot('wand',507,3.1,-3.8,'','wand','魔杖',true);
// Cambridge river, college silhouette and punt with pole.
district(600,'#88a36c');box(600,.01,-1,13,.025,37,'#558d8b');
for(let x of [591.5,608.5])box(x,0,-15,6,1.2,3,'#b4a78b');for(let x of [592,608]){box(x,1.2,-15,6,7,4,'#bdac8a');roof(x,8.2,-15,6.3,4.4,2,'#6b6a57');for(let d of [-1,1]){box(x+d*1.3,3,-12.9,.75,2.15,.04,'#536a6b');cyl(x+d*2.5,8,-14.9,.2,1.9,'#a08e6a',8,.04)}}
for(let x of [589,611])for(let z of [-10,0,10])tree(x,z,1.1);
// Original Cambridge punt, informed by the flat-bottomed, long wooden hulls
// used on the Cam. Broad squared ends and open interior, rather than a solid
// floating box. Fixed moored positions and the existing bank safety geometry
// are unchanged. No operator livery or third-party assets.
function timberPunt(x,z){
 const a=.14,co=Math.cos(a),si=Math.sin(a);
 const V=([u,y,v])=>[x+u*co-v*si,y,z+u*si+v*co];
 const quad=(p,c)=>face(p.map(V),c);
 const part=(u,y,v,W,H,D,c)=>{const P=V([u,y,v]);box(P[0],P[1],P[2],W,H,D,c,a)};
 const stations=[-3.10,-2.73,-2.48,2.48,2.73,3.10];
 const outerTop=[.79,.98,1.02,1.02,.98,.79],outerBottom=[.68,.80,.88,.88,.80,.68];
 const low=[.27,.12,.085,.085,.12,.27],top=.53,inner=.12;
 for(let i=0;i<stations.length-1;i++){
  const A=stations[i],B=stations[i+1];
  for(const side of [-1,1]){
   const u=side*outerBottom[i],v=side*outerBottom[i+1],U=side*outerTop[i],W=side*outerTop[i+1];
   const uI=U-side*inner,vI=W-side*inner;
   const midA=(u+U)/2,midB=(v+W)/2;
   quad([[u,low[i],A],[v,low[i+1],B],[midB,.34,B],[midA,.34,A]],'#81532f');
   quad([[midA,.34,A],[midB,.34,B],[W,top,B],[U,top,A]],'#a6713e');
   quad([[U,top,A],[W,top,B],[vI,top,B],[uI,top,A]],'#d5ab70');
   quad([[uI,top,A],[vI,top,B],[vI*.94,.23,B],[uI*.94,.23,A]],'#9d784a');
   // Slim hand-polished top edging and dark undercut, continuity at each station.
   quad([[U,.51,A],[W,.51,B],[W,.535,B],[U,.535,A]],'#6e442b');
  }
  quad([[-outerBottom[i],low[i],A],[outerBottom[i],low[i],A],[outerBottom[i+1],low[i+1],B],[-outerBottom[i+1],low[i+1],B]],'#6f4d32');
 }
 for(const d of [-1,1]){
  const j=d<0?0:5,b=stations[j],u=outerTop[j],v=outerBottom[j];
  quad([[-v,low[j],b],[v,low[j],b],[u,top,b],[-u,top,b]],'#936237');
  quad([[-u,top,b],[u,top,b],[u*.94,top,b-d*.1],[-u*.94,top,b-d*.1]],'#d1a56d');
 }
 // Warm wood floor, laid longitudinally; slight colour variation and fine seams.
 for(let i=0;i<7;i++)part((i-3)*.23,.19,0,.218,.052,4.95,['#be9764','#cda777','#b88d60','#b89165'][i%4]);
 // Cushioned passenger benches and low back rails; platforms at the squared ends.
 for(let v of [-1.70,.12,1.72]){
  part(0,.275,v,1.73,.105,.39,'#8c613e');
  for(const u of [-.64,.64])part(u,.23,v,.095,.18,.26,'#76502f');
  part(0,.385,v,1.49,.085,.35,'#596d58');
  part(0,.386,v+.22,1.63,.15,.075,'#bc925c');
 }
 for(let v of [-2.70,2.70]){
  part(0,.36,v,1.47,.15,.50,'#bc915b');
  for(let i=0;i<5;i++)part((i-2)*.28,.514,v,.255,.02,.46,i%2?'#cda575':'#c39a65');
  part(-.48,.54,v,.18,.035,.07,'#b7a77f');part(.48,.54,v,.18,.035,.07,'#b7a77f');
 }
 // Hand-cut shallow ribs and small fasteners on the visible interior.
 for(let side of [-1,1])for(let v of [-2.2,-1.25,-.45,.85,2.2]){
  part(side*.80,.24,v,.055,.23,.08,'#725332');
  part(side*.91,.53,v,.040,.012,.05,'#d6ba88');
 }
}
for(const [x,z] of [[598,1],[603,-6]])timberPunt(x,z);
// The guide stands on the raised stern platform, not through the boat floor.
{
 const first=faces.length;
 person(598,3,'#476a69','#d6a878','guide');
 for(const f of faces.slice(first))f.v=f.v.map(([x,y,z])=>[x,y+.37,z]);
 // An original tapered pole beside the guide; the lower end is in the water,
 // with the upper end slanting in toward the boat rather than floating upright.
 jointTube([599.35,.035,3.08],[598.71,4.42,2.98],.043,.035,'#c9aa75',10);
 // The existing River Cam task is now grounded by a legible landing sign.
 // Mount the post in the low bank curb, outside the original walking bounds.
 const sx=606.78,sz=8;
 box(sx,.1,sz,.22,1.8,.22,'#6d5843');
 box(sx,.30,sz,.34,.12,.34,'#9d9177');
 box(sx,1.30,sz,2.03,1.30,.13,'#bca378');
 box(sx,1.38,sz+.083,1.87,1.14,.04,'#38594d');
 frontSign(sx,2.24,sz+.12,'PUNT TICKETS',.23,'#f8eed5');
 frontSign(sx,1.94,sz+.12,'GUIDED TOUR',.16,'#f4ddb1');
 frontSign(sx,1.70,sz+.12,'SELF-HIRE',.16,'#f4ddb1');
 // Small brass direction arrow, part of the sign rather than a new route.
 box(sx-.16,1.48,sz+.12,.25,.045,.025,'#bca378');
 face([[sx+.09,1.40,sz+.14],[sx+.30,1.505,sz+.14],[sx+.09,1.61,sz+.14]],'#bca378');
}
// Original illustrative landing and continuous walking bank, inspired by the
// city's designated punt stations. This is a learning space, not a map.
// Extend the river surface to the edge of the model and give the foreground
// bank a tangible stone path; preserve the separate seated river viewpoint.
box(600,.012,21.15,13,.024,8.3,'#558d8b');
for(let x of [593.12,606.88])for(let z=16.65;z<24.3;z+=1.42){
 box(x,.02,z,.35,.27,1.34,'#817b60');box(x,.29,z,.46,.10,1.40,'#a9a184');
}
box(610.3,.015,9.7,6.4,.045,26.2,'#afa38b');
for(let z=-3.2;z<22.5;z+=.82)for(let i=0;i<6;i++){
 const x=607.39+i*.96+((Math.floor((z+4)/.82)&1)?.13:0);
 box(x,.061,z,.91,.018,.77,['#c7baa0','#b7a78d','#c1b39a','#cbbda6'][(i+Math.floor((z+4)/.82))%4]);
}
// Timber boarding platform with visible rail along non-boarding edges.
box(604.5,.12,19.55,6.2,.20,5.25,'#795b40');
for(let i=0;i<18;i++){
 const x=601.52+i*.34;box(x,.32,19.55,.305,.055,5.22,['#b0946e','#bb9c76','#a78860'][i%3]);
}
for(let x of [601.53,603.5,605.5,607.4]){box(x,.12,22.03,.14,1.32,.14,'#5f4a36');box(x,.12,17.04,.14,.96,.14,'#5f4a36');}
box(604.48,1.29,22.03,6.10,.12,.13,'#826547');
box(604.25,.96,17.04,5.55,.11,.13,'#826547');
box(601.53,.96,19.55,.13,.11,5.02,'#826547');
for(let x of [601.8,607.1])for(let z of [17.23,21.87])cyl(x,0,z,.12,.40,'#6a513a',10);
spot('punting',606.78,2.72,8,'🛶','River Cam','剑桥撑篙船');spot('punt',598,2.5,1,'','punt','撑篙船',true);spot('pole',598.76,4.1,3,'','pole','撑篙',true);
// King's Cross-inspired historic iron-and-glass train shed (original study model, not a survey).
district(700,'#b1aaa0');
const railArc=(i,den=12)=>{let a=Math.PI*i/den;return[700-15*Math.cos(a),7.15+7.3*Math.sin(a)]};
// The far end is golden London stock brick below a large curved clerestory.
box(700,0,-14,30,7.18,.6,'#b69b79');
for(let i=0;i<12;i++){let [x,y]=railArc(i),[X,Y]=railArc(i+1);face([[x,7.15,-13.65],[X,7.15,-13.65],[X,Y,-13.65],[x,y,-13.65]],i%2?'#c2d6d8':'#b7cdd0');}
for(let x=686;x<=714;x+=2){let y=7.15+7.3*Math.sqrt(Math.max(0,1-((x-700)/15)**2));box(x,7.14,-13.55,.095,y-7.14,.095,'#7a8c8e');}
for(let y of [8.2,9.75,11.3,12.8]){let w=30*Math.sqrt(Math.max(0,1-((y-7.15)/7.3)**2));box(700,y,-13.54,w,.095,.12,'#7f8f8e');}
for(let y of [.55,4.45,6.95])box(700,y,-13.55,30,.17,.21,'#d7c7a5');
// Longitudinal procession of curved roof ribs. Sparse pane strips stay lightweight.
for(let i=0;i<12;i++){let [x,y]=railArc(i),[X,Y]=railArc(i+1);
 face([[x,y,-14],[X,Y,-14],[X,Y,23],[x,y,23]],i>=3&&i<=8?(i%2?'#dce9e7':'#cbdcdd'):(i%2?'#bdc7c7':'#aebcbd'));
 for(let z of [-13.5,-7,-.5,6,12.5,19]){ribbon([x,y-.06,z],[X,Y-.06,z],.17,'#78898b');}
 if(i>0)face([[x-.035,y-.06,-14],[x+.035,y-.06,-14],[x+.035,y-.06,23],[x-.035,y-.06,23]],'#929f9d');
}
// Side brick arcades and pilasters establish the hall rather than an open square.
for(let d of [-1,1]){let x=700+d*15;
 box(x,0,4.5,.42,7.14,37,'#ab977e');
 for(let z=-12;z<=20;z+=6.4){
  box(x-d*.27,0,z,.34,7.15,.62,'#bfac8c');box(x-d*.33,5.72,z,.48,.23,.83,'#dbc7a0');
  if(z<18){let cut=x-d*.24,zc=z+3.2;face([[cut,2.15,zc-2.37],[cut,2.15,zc+2.37],[cut,4.94,zc+2.37],[cut,5.87,zc+1.68],[cut,6.27,zc],[cut,5.87,zc-1.68],[cut,4.94,zc-2.37]],'#78949e');
  for(let zz of [-1.2,0,1.2])box(cut-d*.025,2.16,zc+zz,.065,3.65,.055,'#d0ccc0');box(cut-d*.04,4.0,zc,.075,.10,4.66,'#c7c7ba');}
 }
 box(x-d*.21,6.95,4.5,.52,.23,37,'#d3bea0');
}
// Keep the original training departures board and service wording, with a simulation label.
plaque(700,4.8,-13.47,12,1.2,'#233c4c','KING’S CROSS  ·  DEPARTURES',.42);
for(let d of [-1,1])box(700+d*4.08,0,-9,.24,2.15,.25,'#546365');
box(700,2,-9,9.02,2.40,.22,'#475858');box(700,2.10,-8.85,8.8,2.20,.045,'#213744');
// The same two fictional services power the 3D board and the accessible
// reading exercise. No real-time schedules or platform assignments.
window.earthRailStudyBoard=Object.freeze([
 Object.freeze({time:'10:30',destination:'York',platform:'4'}),
 Object.freeze({time:'10:45',destination:'Cambridge',platform:'7'})
]);
// Increase legibility of the existing display without changing walking, camera or schedules.
frontSign(700,4.04,-8.80,'STUDY DEPARTURES · NOT LIVE',.23,'#d0dcda');
for(let yy of [3.50,3.00,2.48])box(700,yy,-8.798,8.48,.022,.014,'#76908d');
frontSign(696.9,3.68,-8.77,'TIME',.22,'#e5ece5');frontSign(700,3.68,-8.77,'DESTINATION',.22,'#e5ece5');frontSign(703.1,3.68,-8.77,'PLAT.',.22,'#e5ece5');
window.earthRailStudyBoard.forEach((r,i)=>{const y=3.30-i*.51;frontSign(696.9,y,-8.77,r.time,.39,'#ffdc87');frontSign(700,y,-8.77,r.destination.toUpperCase(),.39,'#ffdc87');frontSign(703.1,y,-8.77,r.platform,.39,'#ffdc87')});
frontSign(700,2.27,-8.77,'CHECK LIVE PLATFORM DISPLAY',.19,'#f2f1e6');
// Original compressed intercity teaching carriages; no operator livery or exact unit identification.
// The softly curved roof, contrast door surrounds, window seals and bogies give the platform a readable human scale.
{
 const cz=-12.1,front=-11.085;
 function coachPane(x,y,w,h,z,r,col){
  face([[x-w/2+r,y,z],[x+w/2-r,y,z],[x+w/2,y+r,z],[x+w/2,y+h-r,z],[x+w/2-r,y+h,z],[x-w/2+r,y+h,z],[x-w/2,y+h-r,z],[x-w/2,y+r,z]],col);
 }
 function coachWheel(x,z,r){
  const v=[],u=[];
  for(let i=0;i<12;i++){let t=i*Math.PI/6;v.push([x+r*Math.cos(t),.27+r*Math.sin(t),z]);u.push([x+r*Math.cos(t),.27+r*Math.sin(t),z-.14]);}
  for(let i=0;i<12;i++)face([v[i],v[(i+1)%12],u[(i+1)%12],u[i]],i%3?'#32393e':'#41484b');
  face(v,'#303a3e');face(v.map(([X,Y,Z])=>[x+(X-x)*.64,.27+(Y-.27)*.64,Z+.009]),'#707b7d');
  face(v.map(([X,Y,Z])=>[x+(X-x)*.24,.27+(Y-.27)*.24,Z+.017]),'#404e52');
 }
 for(let i=0;i<4;i++){
  let x=692+5*i;
  box(x,.18,cz,4.68,.39,1.9,'#4a585e');
  for(let d of [-1,1]){
   box(x+d*1.31,.10,cz,.94,.39,1.64,'#37454a');
   for(let q of [-.25,.25])coachWheel(x+d*1.31+q,-11.20,.255);
   box(x+d*1.31,.18,-11.14,.91,.15,.14,'#657075');
  }
  box(x,.52,cz,4.82,2.78,2.0,'#c5cbd0');
  // Rounded silver roof cross-section, capped at each coach end.
  const arc=[[-1,3.28],[-.94,3.48],[-.77,3.69],[-.43,3.83],[0,3.88],[.43,3.83],[.77,3.69],[.94,3.48],[1,3.28]];
  for(let j=0;j<arc.length-1;j++){
   let [z,y]=arc[j],[Z,Y]=arc[j+1],col=['#78878d','#91a0a6','#a2aeb2','#b9c4c7','#c1cccc','#aab8bc','#95a4a9','#87969b'][j];
   face([[x-2.41,y,cz+z],[x+2.41,y,cz+z],[x+2.41,Y,cz+Z],[x-2.41,Y,cz+Z]],col);
  }
  for(let d of [-1,1])face(arc.map(([z,y])=>[x+d*2.41,y,cz+z]),'#89989d');
  box(x,.53,front-.015,4.74,.16,.035,'#667c83');
  box(x,.72,front-.012,4.72,.14,.038,'#af8753');
  box(x,1.50,front-.014,4.72,1.30,.037,'#486772');
  box(x,2.86,front-.012,4.72,.047,.037,'#e1e6df');
  for(let dx of [-1.04,0,1.04]){
   coachPane(x+dx,1.57,.98,1.14,front+.018,.115,'#263b44');
   coachPane(x+dx,1.66,.82,.96,front+.032,.095,'#557d89');
   coachPane(x+dx,1.70,.72,.20,front+.044,.03,'#789299');
   face([[x+dx-.34,2.53,front+.050],[x+dx+.31,2.53,front+.050],[x+dx+.09,2.41,front+.050],[x+dx-.36,2.41,front+.050]],'#a8babd');
   box(x+dx,1.65,front+.045,.76,.034,.024,'#c0c6c2');
  }
  for(let dx of [-1.96,1.96]){
   coachPane(x+dx,.62,.72,2.48,front+.046,.10,'#344a50');
   coachPane(x+dx,.68,.61,2.36,front+.057,.08,'#b68d50');
   coachPane(x+dx,1.73,.47,.83,front+.069,.078,'#284851');
   coachPane(x+dx,1.81,.35,.64,front+.082,.058,'#7d9ba1');
   box(x+dx+.39,1.34,front+.066,.11,.19,.04,'#283e46');box(x+dx+.39,1.42,front+.096,.042,.065,.02,'#d1dcba');
   box(x+dx,.53,front+.085,.67,.06,.11,'#a6b0ae');
  }
  // Small fictional coach letter, closed doors and passenger-side join trim.
  coachPane(x-.55,1.13,.43,.24,front+.060,.033,'#243a43');
  frontSign(x-.55,1.25,front+.081,String.fromCharCode(65+i),.16,'#f5ead3');
  if(i<3){box(x+2.5,.56,cz,.18,2.85,1.58,'#39484b');for(let j=0;j<2;j++)box(x+2.45+j*.1,.62,-11.275,.045,2.69,.07,'#59696c');}
 }
}
box(700,.007,-10.25,29.0,.05,.24,'#e2c46d');
// Long floor joints emphasize depth; accessible training passenger area stops before the platform line.
for(let x=686;x<=714;x+=2.8)face([[x,.006,-9.8],[x+.033,.006,-9.8],[x+.033,.006,22],[x,.006,22]],'#8e9894');
for(let z=-9;z<=20;z+=3.8)face([[685.4,.007,z],[714.6,.007,z],[714.6,.007,z+.033],[685.4,.007,z+.033]],'#929b96');
// Passenger side of an original historic train-shed study model. This
// brick-and-arched-glass return is inspired by the 1852 screen, not a surveyed replica.
box(700,0,22.72,30,7.16,.34,'#b69b79');
for(let i=0;i<12;i++){let [x,y]=railArc(i),[X,Y]=railArc(i+1);
 face([[x,7.15,22.49],[X,7.15,22.49],[X,Y,22.49],[x,y,22.49]],i%2?'#b7d0d5':'#c2d6d8');
 ribbon([x,y,22.40],[X,Y,22.40],.15,'#6c818a');
}
for(let x=686;x<=714;x+=2){let y=7.15+7.3*Math.sqrt(Math.max(0,1-((x-700)/15)**2));box(x,7.14,22.39,.095,y-7.14,.095,'#6c818a');}
for(let y of [8.3,9.9,11.5,13.05]){let width=30*Math.sqrt(Math.max(0,1-((y-7.15)/7.3)**2));box(700,y,22.38,width,.095,.12,'#798a8c');}
for(let y of [.5,4.42,6.94])box(700,y,22.48,30,.14,.17,'#d4c3a3');
for(let x of [688,696,704,712]){
 box(x,0,22.48,4.55,4.12,.11,'#a38e71');box(x,.18,22.35,4.12,3.75,.09,'#7f9ca2');
 for(let d of [-1,1])box(x+d*1.38,.19,22.27,.065,3.74,.06,'#c1c9bf');
 box(x,2.64,22.26,4.13,.08,.065,'#c1c9bf');
}
// Dark blue-green iron bracing and suspended diffuse warm-white fixtures, 
// following the human-scale lighting of a historic shed; no per-frame geometry.
for(let z of [-7,-.5,6,12.5,19]){
 for(let i=0;i<12;i++){let [x,y]=railArc(i),[X,Y]=railArc(i+1);ribbon([x,y-.28,z],[X,Y-.28,z],.10,'#52717d');
  if(i%2===0)ribbon([x,y-.28,z],[X,Y-.10,z+.02],.055,'#627c83');}
 for(let x of [694,706]){let top=7.15+7.3*Math.sqrt(1-((x-700)/15)**2);
  box(x,8.08,z,.038,top-8.08,.038,'#657a80');
  box(x,7.95,z,.75,.14,.44,'#556b72');box(x,7.89,z,.65,.065,.34,'#f8e8bd');
 }
}
// Replace simple blocks with original linked station seating outside central aisle.
for(let x of [688,712]){
 for(let d of [-.9,0,.9]){
  box(x+d,.46,6,.82,.115,.66,'#6d8589');
  box(x+d,.57,5.71,.77,.48,.10,'#668083');
  for(let z of [5.77,6.22])box(x+d,.39,z,.08,.08,.08,'#596a70');
 }
 box(x,.33,6,2.58,.075,.12,'#4c5e62');
 for(let d of [-1,1]){box(x+d*.96,0,6,.11,.46,.57,'#52666c');box(x+d*.96,.66,6.01,.065,.06,.55,'#a5b3b1');box(x+d*.96,.48,6.24,.06,.19,.06,'#778e90');}
 obstacles.push([x-1.33,x+1.33,5.59,6.36]);
}
// Original station ticket counter for the existing return-ticket dialogue.
// No real fares, operator brand, booking flow or changes to the staff hotspot.
{
 const x=697.15,z=2.96;
 box(x,0,z,2.38,.91,.66,'#3d6263');
 box(x,.05,z+.335,2.19,.78,.045,'#527778');
 box(x,.90,z,2.55,.12,.78,'#cfb68e');
 box(x,.09,z+.365,2.34,.085,.07,'#314c50');
 for(const dx of [-.93,.93])box(x+dx,.15,z+.37,.063,.65,.025,'#83a2a0');
 plaque(x,.46,z+.394,1.76,.28,'#26484c','TICKETS',.20,'#f3e2bd');
 // Generic blank card reader and a little paper ticket. No machine simulation.
 box(x+.78,1.02,z-.056,.27,.115,.25,'#434c4e');
 box(x+.78,1.142,z-.056,.21,.02,.18,'#7e9a9b');
 box(x-.76,1.022,z+.115,.51,.027,.27,'#ede1c7');
 for(let j=0;j<3;j++)box(x-.76,1.05,z+.045+j*.055,.32,.008,.012,'#b49867');
 // A mounted destination board stands behind the staff desk, to one side.
 const bx=x-.82,bz=1.32;
 box(bx,0,bz,.115,2.41,.13,'#4c6468');
 box(bx,2.19,bz,1.42,.53,.10,'#39585b');
 frontSign(bx,2.56,bz+.065,'SINGLE',.145,'#f4d49f');
 frontSign(bx,2.33,bz+.065,'RETURN',.145,'#f4d49f');
 obstacles.push([x-1.29,x+1.29,z-.40,z+.40],[bx-.09,bx+.09,bz-.09,bz+.09]);
}
person(697,2,'#394e73','#a26f50','rail');
// Keep the original interactive rail employee reachable, but prevent clipping.
obstacles.push([696.52,697.48,1.70,2.32]);spot('rail',700,3,-8.7,'🚆','King’s Cross','火车去约克与剑桥');spot('timetable',705,4,-8.7,'','departure board','发车信息屏',true);
obstacles.push([695.5,704.5,-9.28,-8.72],[707.4,712.6,-5.06,-4.35],[709.2,710.8,-3.94,-2.8]);
// End original train shed study scene.

// Christmas research trail: miniature market, independent seasonal simulation.
district(800,'#c5c7bc');for(let i=-2;i<=2;i++){let x=800+i*7;building(x,-8,6.7,6.5,7.3,'#d5b693','#663e39','#f0ddbd','#53585a');for(let y=3.1;y<7;y+=2){box(x,y,-4.65,6.5,.14,.1,'#74513b');for(let dx of [-2.5,0,2.5])box(x+dx,y,-4.52,.15,1.9,.08,'#74513b')}for(let j=0;j<8;j++)ball(x-2.8+j*.8,2.75,-4.3,.075,'#ffd68d')}
for(let x of [794.6,805.4]){/* solid seasonal hut and front counter; preserve shop-side approach */obstacles.push([x-2,x+2,-1.6,2.06]);box(x,0,0,4,2.3,3.2,'#8e623e');roof(x,2.3,0,4.3,3.5,1.0,'#7c3239');box(x,.72,1.66,3.7,.13,.5,'#c9b585');for(let i=0;i<5;i++)ball(x-1.6+i*.8,2.45,1.7,.11,'#ffdf93');}

for(let x of [794.6,805.4]){
 box(x,.93,1.65,3.65,.88,.055,'#493b32');
 box(x,.89,1.79,3.9,.11,.54,'#c4a575');
 for(let d of [-1,1]){box(x+d*1.92,.02,1.78,.14,2.33,.13,'#594334');box(x+d*1.74,1.76,1.72,.34,.12,.11,'#ac8d59');}
 for(let y of [.23,.62])box(x,y,1.74,3.71,.07,.09,'#b28d5b');
 for(let j=0;j<8;j++){let dx=x-1.7+j*.48;box(dx,2.32,1.83,.36,.17,.08,j%2?'#d7bd88':'#763f45');}
 for(let j=0;j<5;j++){let dx=x-1.5+j*.75;box(dx,1.04,1.75,.30,.05,.25,'#d6c59a');if(x===805.4){cyl(dx,1.08,1.77,.12,.24,'#e8d8bd',14,.14);cyl(dx,1.32,1.77,.118,.012,'#754a34',14);for(let i=0;i<4;i++){let a=i*Math.PI/2;ball(dx+.05*Math.cos(a),1.35,1.77+.05*Math.sin(a),.035,'#f6ead5')}}else{box(dx,1.05,1.78,.24,.25,.22,j%2?'#7e4645':'#69816b');box(dx,1.05,1.90,.04,.25,.03,'#e8cb83')}}
 for(let j=0;j<3;j++){box(x-1.42+j*1.42,1.68,1.87,.11,.40,.10,'#af9368');ball(x-1.42+j*1.42,1.71,1.94,.08,'#f4d991');}
}
plaque(794.6,1.9,1.74,3.6,.35,'#314b3e','WANDS & GIFTS',.19);plaque(805.4,1.9,1.74,3.7,.35,'#314b3e','HOT CHOCOLATE',.19);
cyl(800,0,0,.51,.71,'#7a5540',10);for(let j=0;j<7;j++){let rr=2.3-j*.29;cyl(800,.72+j*.7,0,rr,.95,'#2c654a',16,.1);for(let a=0;a<7;a++){let t=a*2*Math.PI/7+j;ball(800+rr*.85*Math.cos(t),1+j*.7,rr*.85*Math.sin(t),.10,a%2?'#d9b84e':'#b54743')}}
ball(800,5.8,0,.27,'#e9b945');for(let i=0;i<4;i++){box(798+i*.8,.03,2.9,.65,.64,.62,i%2?'#7c3f42':'#b18c46');box(798+i*.8,.04,3.23,.11,.65,.03,'#f1d296');}
for(let x of [786,814])lamp(x,4);person(795.6,3,'#73434b','#e0a976','festive');person(804.4,4,'#345d4c','#be875a','shop');
frontSign(800,2.43,-4.28,'MAGICAL YORK · WINTER QUEST',.28);
spot('christmas',800,3.1,2.5,'🎄','Christmas Quest','圣诞魔法研学');spot('gift',794.6,3.6,1.8,'','gift wrapping','礼品包装',true);spot('chocolate',805.4,3.6,1.8,'','hot chocolate','热巧克力',true);spot('christmas',512,3.2,-3.8,'🎄','Christmas','圣诞彩蛋');

// Westminster, from the south bank: the textbook landmark comes alive.
// A stylised geographical study model, not a survey-accurate recreation.
district(900,'#a9afaa');
box(900,.01,-2,47,.055,13,'#628f99');for(let i=0;i<28;i++){let x=878+(i*7.31)%44,z=-8+(i*2.17)%12;box(x,.072,z,2.3+(i%4)*.6,.012,.055,'#a3c1bf')}
box(900,.02,9,47,.14,9,'#d1c9b5');box(900,.16,5.2,46.8,.68,.42,'#a6a29a');for(let x=878;x<=922;x+=2.5)box(x,.18,5.1,.2,.95,.5,'#a5a499');
// Parliamentary riverside Gothic facade
box(890,0,-13.5,18,6.8,5.5,'#bca276');box(890,6.8,-13.5,18.3,.22,5.7,'#d9c59b');
for(let xx=881.5;xx<900;xx+=1.22){for(let yy of [1.15,3.6,5.4]){box(xx,yy,-10.7,.56,1.32,.09,'#626e6a');box(xx,yy,-10.56,.065,1.36,.10,'#d9c39b');box(xx,yy+1.35,-10.52,.85,.13,.12,'#d3b98b')}box(xx,0,-10.48,.13,6.8,.2,'#c9b182')}
for(let xx of [882,888,894,899]){box(xx,0,-12.7,1.55,8.9,1.85,'#b99d74');for(let yy of [2,4.6,7])box(xx,yy,-11.72,1.72,.18,.14,'#d4b984');roof(xx,8.9,-12.7,1.95,2.05,1.2,'#72786c');cyl(xx,10,-12.7,.07,.9,'#a68c63',6,.02)}
// Elizabeth Tower: retained as exact Canvas/loading fallback.
const ASTRA_OLD_START=faces.length;
box(900,0,-13.6,4.1,12,4.1,'#bd9f6d');
for(let y of [1,3.8,6.7,9.5,11.8]){box(900,y,-13.6,4.3,.22,4.3,'#d3b580');for(let x of [898.4,899.5,900.5,901.6])box(x,y+.3,-11.49,.19,1.7,.09,'#5f665f')}
for(let x of [898.05,901.95])box(x,.1,-11.38,.32,11.7,.32,'#d1b784');
box(900,12,-13.6,4.7,3.4,4.7,'#d9c198');box(900,12.37,-11.18,3.5,2.5,.1,'#8e784e');box(900,12.62,-11.08,2.7,2.07,.08,'#e8e3cc');
for(let x of [898,902]){box(x,12,-11.18,.23,3.2,.24,'#a89062');cyl(x,15.4,-11.4,.15,.85,'#b59968',8,.025)}
box(900,15.45,-13.6,4.9,.27,4.9,'#ae986b');roof(900,15.7,-13.6,4.6,4.6,3.35,'#55675f');cyl(900,19.0,-13.6,.2,1.1,'#b89c69',8,.04);

 // V10 stone relief: distinct dial, tick marks, hands, tracery and roof pinnacles.
 // Clock is a static learning-model dial, not a real-time clock.
 function timeDial(cx,cy,cz,r){
  const disk=(rr,z,col,n=64)=>{const a=[];for(let i=0;i<n;i++){let t=2*Math.PI*i/n;a.push([cx+rr*Math.cos(t),cy+rr*Math.sin(t),z])}face(a,col)};
  disk(r,cz,'#725e3c');disk(r*.925,cz+.018,'#c8a45d');disk(r*.83,cz+.032,'#ede3c7');
  for(let j=0;j<60;j++){let t=j*Math.PI/30;let r1=r*(j%5===0?.60:.74),r2=r*.80;ribbon([cx+r1*Math.sin(t),cy+r1*Math.cos(t),cz+.045],[cx+r2*Math.sin(t),cy+r2*Math.cos(t),cz+.045],j%5===0?.055:.020,'#3b342a');}
  for(let [t,len,w] of [[Math.PI*5/3,.53,.07],[Math.PI/3,.75,.045]])ribbon([cx,cy,cz+.06],[cx+len*Math.sin(t),cy+len*Math.cos(t),cz+.06],w,'#282d2d');
  disk(.085,cz+.075,'#282b28');
 }
 timeDial(900,13.68,-10.93,1.16);
 for(let x of [898.24,901.76]){
  for(let y of [1.0,4.0,7.0,10.0]){box(x,y,-11.26,.11,1.75,.14,'#d8c69f');box(x,y+1.72,-11.17,.23,.12,.20,'#d8c69f');}
  box(x,15.48,-11.45,.52,.52,.52,'#c1a475');cyl(x,16.00,-11.45,.21,.81,'#9c8356',8,.045);
 }
 for(let y of [11.62,14.97,15.22])box(900,y,-11.21,4.25,.10,.28,'#cfb77e');
 for(let d of [-1,1]){box(900+d*1.40,12.15,-10.94,.12,3.03,.16,'#ad925d');for(let k=0;k<6;k++)box(900+d*1.38,12.35+k*.44,-10.82,.22,.12,.12,'#c7ad74')}
 const ASTRA_OLD_END=faces.length;
 for(let x=881.7;x<=898.8;x+=1.2){box(x,6.68,-10.49,.38,.50,.36,'#c5ae81');cyl(x,7.14,-10.49,.12,.48,'#d1bd93',6,.035)}
 for(let x=882.1;x<899;x+=2.4){for(let y of [1.2,3.6,5.4]){ribbon([x-.25,y+1.1,-10.48],[x,y+1.4,-10.48],.065,'#d2bb8b');ribbon([x,y+1.4,-10.48],[x+.25,y+1.1,-10.48],.065,'#d2bb8b');}}
const ASTRA_PLAQUE_START=faces.length, ASTRA_PLAQUE_SIGN=signs.length;
plaque(900,4,-10.5,4.6,.62,'#4a584f','ELIZABETH TOWER',.23);
const ASTRA_PLAQUE_END=faces.length;
// Westminster Bridge: stone piers, green arches, walkways, lamps and traffic.
for(let x of [905,910,915,920]){box(x,0,-2.75,.7,1.4,3.4,'#b0afa3');}
for(let xx=905;xx<=920;xx+=.55){let t=((xx-905)%5)/5;let a=Math.sin(t*Math.PI)*.8;box(xx,1.22-a,-2.7,.61,.6+a,2.3,'#668772')}
box(913,1.82,-2.7,22,.43,3.5,'#81928b');box(913,2.25,-.97,22,.42,.15,'#a9b9a6');box(913,2.25,-4.42,22,.42,.15,'#a9b9a6');for(let x=903;x<=923;x+=4)cyl(x,2.63,-.99,.06,1.3,'#384e45',8);
// Original static double-deck city buses, inspired by the iconic London
// red double-decker profile. Not a real route or licensed vehicle model.
// Keep both original poses and the deck footprint; do not add traffic or interaction.
function westminsterWheel(x,y,z,d){
 const n=12,circle=(r,zz)=>Array.from({length:n},(_,i)=>[x+r*Math.cos(2*Math.PI*i/n),y+r*Math.sin(2*Math.PI*i/n),zz]);
 const rings=[circle(.147,z-d*.073),circle(.164,z-d*.041),circle(.164,z+d*.061),circle(.142,z+d*.081)];
 for(let j=0;j<3;j++)for(let i=0;i<n;i++){let k=(i+1)%n;face([rings[j][i],rings[j][k],rings[j+1][k],rings[j+1][i]],shade('#2d383b',.80+.20*Math.sin(i*2*Math.PI/n)))}
 face(rings[3],'#2d383b');face(circle(.110,z+d*.088),'#a6afac');face(circle(.048,z+d*.091),'#59686a');
}
function westminsterBus(x,z,includeWheels=true){
 const g=2.25,L=1.45,W=.675,red='#b53c3e',dark='#39474b',glass='#7f9eab',hi='#abc2c5',base='#7d2f32';
 // Chamfered plan ring with slightly narrowed shoulders and a gently curved roof cap.
 const ring=(y,l,w)=>[[-l+.09,-w],[l-.09,-w],[l,-w+.09],[l,w-.09],[l-.09,w],[-l+.09,w],[-l,w-.09],[-l,-w+.09]].map(([a,b])=>[x+a,g+y,z+b]);
 const rings=[ring(.16,L-.05,W-.045),ring(.25,L,W-.025),ring(1.13,L,W-.025),ring(1.21,L-.035,W-.055),ring(1.27,L-.11,W-.12)];
 for(let j=0;j<rings.length-1;j++)for(let i=0;i<8;i++){let k=(i+1)%8;face([rings[j][i],rings[j][k],rings[j+1][k],rings[j+1][i]],shade(j===0?base:red,.85+.13*Math.sin(i*Math.PI/4+1)))}
 face(rings.at(-1),'#c04c4d');
 for(let d of [-1,1]){
  const side=z+d*(W-.023),outer=side+d*.014;
  // Two horizontal decks divided by a red belt, black window reveals and light reflections.
  for(let y of [.48,.91]){box(x,g+y,side,2.67,.31,.027,dark);for(let i=0;i<5;i++){const xx=x-1.06+i*.53;box(xx,g+y+.025,outer,.47,.26,.014,glass);box(xx,g+y+.235,outer+d*.009,.45,.024,.010,hi);if(i<4)box(xx+.256,g+y,outer+d*.009,.035,.31,.012,dark)}}
  // Lower entrance at the forward end: double glazed panels, slim centre seam.
  const doorx=x+1.02;box(doorx,g+.226,outer+d*.023,.48,.53,.019,dark);for(let q of [-1,1])box(doorx+q*.12,g+.285,outer+d*.033,.202,.41,.012,'#8ea9b1');
  box(doorx,g+.225,outer+d*.040,.025,.54,.012,'#2e4147');box(doorx,g+.203,outer+d*.032,.46,.055,.012,'#d1bd80');
  box(x,g+.818,outer+d*.01,2.70,.067,.018,'#cc5b54');box(x,g+.165,outer+d*.009,2.6,.058,.022,base);
  // Dark wheel surrounds and actual original rounded tyre meshes with hubs.
  for(let dx of [-.94,.94]){
   if(includeWheels)westminsterWheel(x+dx,g+.164,z+d*.56,d);
  }
  box(x+.08,g+.29,outer+d*.015,.045,.11,.018,'#b77a3a');
  box(x+1.31,g+.70,z+d*.65,.066,.105,.09,dark);ellipsoid(x+1.34,g+.80,z+d*.70,.065,.06,.048,dark,8,4);
 }
 for(let dir of [-1,1]){
  const end=x+dir*(L-.005);
  for(let y of [.48,.91]){
   box(end,g+y,z,.030,.31,1.06,dark);box(end+dir*.020,g+y+.025,z,.012,.26,1.0,glass);box(end+dir*.029,g+y+.236,z,.012,.023,.95,hi);
   box(end+dir*.032,g+y,z,.014,.30,.045,dark);
  }
  for(let d of [-1,1]){box(end,g+.28,z+d*.42,.048,.105,.16,dir===1?'#e8debd':'#953c41');box(end+dir*.025,g+.27,z+d*.49,.017,.045,.071,dir===1?'#d4a969':'#e67556')}
  box(end,g+.16,z,.04,.08,1.06,base);
 }
 // The front sign is intentionally plain, without operator branding, route number or registration.
 box(x+L,g+.741,z,.032,.119,.90,'#343c3b');
 box(x+.05,g+.777,z+W-.003,.88,.055,.025,'#a53033');
}
westminsterBus(909,-2.7);westminsterBus(917,-2.7);
// South-bank textbook stand: original reading lectern and open study atlas.
// An original miniature silhouette connects the printed landmark to the 3D skyline.
// Same external footprint, no replica of a commercial textbook or street signage.
{
 const X=900,Z=9.3,wood='#756052',edge='#b49b77',brass='#d1b47c',paper='#f6ebcf';
 for(const dx of [-1.62,1.62]){box(X+dx,.045,Z,.43,.94,1.24,wood);box(X+dx,.025,Z,.58,.08,1.42,'#4e4a3e');}
 box(X,.24,Z,3.26,.13,.21,wood);
 box(X,.8,Z,3.73,.25,1.55,wood);
 box(X,1.045,Z,3.96,.095,1.8,edge);
 box(X,1.10,Z+.82,3.90,.12,.08,'#bfa180');
 frontSign(X,1.16,Z+.90,'TEXTBOOK TO THE WORLD',.105,'#f7eed9');
 // One continuous inclined board: near fore-edge lower, rear edge higher.
 const P=(u,v,h=0)=>[X+u,1.18+v*.86+h,Z+.78-v*1.55];
 const rect=(l,r,a,b,c,h=0)=>face([P(l,a,h),P(r,a,h),P(r,b,h),P(l,b,h)],c);
 rect(-1.80,1.80,0,.99,'#365b51');
 // Two triangular timber braces visually connect the plane to the top.
 for(const dx of [-1.64,1.64]){
  face([[X+dx,1.14,Z-.75],[X+dx,1.14,Z+.78],P(dx,.99,-.045)],'#795b42');
  face([[X+dx+.08,1.14,Z-.75],[X+dx+.08,1.14,Z+.78],P(dx+.08,.99,-.045)],'#8a6b49');
  face([P(dx,.99,-.045),[X+dx,1.14,Z-.75],[X+dx+.08,1.14,Z-.75],P(dx+.08,.99,-.045)],'#a0835a');
 }

 face([P(-1.80,0,-.035),P(1.80,0,-.035),P(1.80,0),P(-1.80,0)],'#25493f');
 face([P(-1.80,0,-.035),P(-1.80,0),P(-1.80,.99),P(-1.80,.99,-.035)],'#25493f');
 face([P(1.80,0,-.035),P(1.80,.99,-.035),P(1.80,.99),P(1.80,0)],'#25493f');
 // Cover and two separate leaves with slight curvature near the gutter.
 rect(-1.55,1.55,.07,.91,'#ad8256',.018);
 for(const side of [-1,1]){
  let left=side===-1?-1.48:.035,right=side===-1?-.035:1.48;
  const f=(v,h=0)=>[P(left,v,h),P(right,v,h)];
  rect(left,right,.10,.88,'#d8c7a6',.044);
  rect(left,right,.113,.861,paper,.066);
  rect(left+.045,right-.045,.121,.845,side===-1?'#eee1be':'#f4e9cd',.071);
  for(let i=0;i<3;i++)rect(left+.04,right-.04,.104+i*.003,.107+i*.003,'#a99c84',.048+i*.004);
 }
 rect(-.027,.027,.105,.875,'#c6ac86',.077);
 // Left leaf: original geometric Elizabeth Tower study (not a copied illustration).
 rect(-1.32,-.20,.21,.74,'#b8cdca',.077);
 rect(-1.32,-.20,.21,.35,'#87a3a3',.079);
 const R=(l,r,a,b,c)=>rect(l,r,a,b,c,.082);
 R(-1.28,-.86,.315,.43,'#a48865');
 for(let i=0;i<4;i++){const u=-1.26+i*.105;R(u,u+.04,.35,.43,'#6f7062');}
 R(-.78,-.50,.30,.66,'#d2b17c');R(-.82,-.46,.58,.69,'#a68756');
 face([P(-.84,.69,.084),P(-.44,.69,.084),P(-.64,.82,.084)],'#405c57');
 R(-.65,-.63,.82,.87,'#b59f68');
 const centre=[-.64,.638],clock=[];
 for(let i=0;i<12;i++){const t=i*Math.PI/6;clock.push(P(centre[0]+Math.cos(t)*.093,centre[1]+Math.sin(t)*.045,.086));}
 face(clock,'#f5ead0');
 function ink(u,v,uu,vv,width,col){let a=[uu-u,vv-v],len=Math.hypot(a[0],a[1])||1,n=[-a[1]/len*width,a[0]/len*width];face([P(u+n[0],v+n[1],.09),P(uu+n[0],vv+n[1],.09),P(uu-n[0],vv-n[1],.09),P(u-n[0],v-n[1],.09)],col)}
 ink(-.64,.638,-.64,.669,.008,'#354c53');ink(-.64,.638,-.58,.625,.008,'#354c53');
 // Right leaf: simple original river route and a clock-observation sketch.
 R(.18,1.34,.70,.74,'#486c61');R(.18,1.11,.635,.65,'#baa987');
 for(let i=0;i<4;i++)R(.18,.83+(i%2)*.27,.55-i*.054,.563-i*.054,'#b9ae96');
 R(.18,1.34,.22,.27,'#9db7b7');ink(.23,.245,.51,.31,.014,'#607f71');ink(.51,.31,.82,.25,.014,'#607f71');ink(.82,.25,1.26,.31,.014,'#607f71');
 R(.22,.35,.30,.36,'#a48865');R(1.12,1.25,.27,.33,'#a48865');
 rect(.88,1.33,.42,.61,'#e8d3a4',.077);
 ink(1.10,.515,1.10,.585,.008,'#486c61');ink(1.10,.515,1.24,.492,.008,'#486c61');
}
// Collision footprint of the original textbook stand (widest top board).
obstacles.push([898.02,901.98,8.4,10.2]);
person(896,8,'#587a8a','#dcae81','traveller');lamp(893,6.8);tree(910,11,1);tree(884,12,.95);
spot('landmarks',900,3.1,8.9,'📖','Textbook to the World','课本里的大本钟');spot('bigben',900,14.2,-10.6,'','Big Ben','大本钟',true);spot('bridge',916,3,-.9,'','Westminster Bridge','威斯敏斯特桥',true);spot('thames',905,1.35,3.8,'','River Thames','泰晤士河',true);


function npc(id,x,z,name,role,emoji='💬'){points.push({id,x,y:3.22,z,emoji,english:name,zh:role,isWord:false,npc:true})}
person(-18,8,'#364e70','#d8a975','security');npc('immigration',-18,8,'Border officer','入境官 · 对话','💬');
person(-21,8,'#768b74','#ba865e','station');npc('baggage',-21,8,'Airport staff','行李服务员 · 对话');
person(23.7,-7,'#607869','#e9b57a','museum');npc('emergency',23.7,-7,'Pharmacist','药店人员 · 对话');
// Preserve walking space around the pharmacist but stop the camera passing through them.
obstacles.push([23.36,24.04,-7.22,-6.75]);shadow(23.7,-7,.38,.27);
// Car-hire lesson: original dimensional car-hire reception kiosk, same walking footprint.
// A real-looking service counter, paperwork and key display ground the existing English task.
{
 const X=-24,Z=7,ink='#304945',metal='#6e837c',stone='#a9b3a7',cream='#d7dbc8';
 box(X,0,8,5.2,.15,4.0,'#b9b5a7');
 // Base, enclosed rear and side walls; front workstation is a genuinely recessed opening.
 box(X,.15,6.31,4.70,2.48,.19,stone);
 for(let d of [-1,1]){
  box(X+d*2.25,.15,Z,.20,2.48,1.55,metal);
  box(X+d*2.16,.15,7.58,.25,2.48,.46,ink);
  box(X+d*2.18,.15,7.83,.30,.13,.34,'#88958a');
 }
 // Raised canopy with shadow line and shallow contemporary standing seams.
 box(X,2.51,Z,4.86,.11,1.80,ink);
 box(X,2.62,Z,4.99,.13,1.94,'#526a62');
 box(X,2.75,Z,4.82,.04,1.81,'#7b8d82');
 for(let dx of [-1.8,-.9,0,.9,1.8])face([[X+dx-.014,2.793,Z-.895],[X+dx+.014,2.793,Z-.895],[X+dx+.014,2.793,Z+.895],[X+dx-.014,2.793,Z+.895]],'#9eaaa0');
 // Warm back panel and recessed work surfaces instead of a single flat green window.
 box(X,.18,7.08,4.26,.73,.96,'#536b63');
 box(X,.82,7.12,4.37,.14,1.10,'#bfa97e');
 box(X,.96,7.12,4.49,.065,1.18,'#d1c8a8');
 box(X,.25,7.69,4.37,.56,.205,'#546c65');
 for(let dx of [-1.73,-.57,.57,1.73])face([[X+dx-.445,.31,7.829],[X+dx+.445,.31,7.829],[X+dx+.445,.68,7.829],[X+dx-.445,.68,7.829]],'#758e84');
 // Two counter stations, key tray, practice blank contract and pen: no personal data.
 for(let d of [-1,1]){
  const xx=X+d*1.20;
  box(xx,.98,6.87,.43,.04,.28,'#3c5453');
  box(xx,1.02,6.87,.085,.18,.085,'#526b68');
  box(xx,1.20,6.85,.62,.38,.075,'#263e40');
  face([[xx-.27,1.225,6.911],[xx+.27,1.225,6.911],[xx+.27,1.545,6.911],[xx-.27,1.545,6.911]],'#a7b9b3');
  box(xx,1.01,7.36,.50,.018,.28,'#ece5d0',d*.06);
  for(let n=0;n<3;n++){const zz=7.28+n*.065;face([[xx-.155,1.033,zz-.006],[xx+.155,1.033,zz-.006],[xx+.155,1.033,zz+.006],[xx-.155,1.033,zz+.006]],'#a6b0a2');}
  box(xx+.26,1.045,7.36,.023,.025,.23,'#384a4b',.21);
 }
 box(X,1.01,7.36,.40,.035,.23,'#94846b');
 box(X,1.055,7.34,.17,.045,.10,'#394648',.12);
 box(X+.10,1.066,7.35,.10,.02,.035,'#b5b9b0',.12);
 // A full three-row original desk placard matches the existing read-and-ask exercise.
 // It remains within the kiosk, with no change to its walkable footprint.
 box(X+1.62,.99,7.39,.89,.045,.34,'#40594d');
 box(X+1.62,1.02,7.32,.84,.83,.08,'#b8aa8c');
 box(X+1.62,1.055,7.365,.78,.76,.014,'#f4edda');
 box(X+1.62,1.72,7.388,.78,.09,.01,'#304945');
 frontSign(X+1.62,1.766,7.402,'STUDY SAMPLE',.080,'#f4edda');
 for(let yy of [1.48,1.25])box(X+1.62,yy,7.389,.72,.008,.006,'#c2b799');
 frontSign(X+1.62,1.655,7.402,'TRANSMISSION',.068,'#304945');
 frontSign(X+1.62,1.545,7.402,'AUTOMATIC',.091,'#263c33');
 frontSign(X+1.62,1.425,7.402,'FUEL POLICY',.069,'#304945');
 frontSign(X+1.62,1.31,7.402,'FULL TO FULL',.091,'#263c33');
 frontSign(X+1.62,1.20,7.402,'INSURANCE',.068,'#304945');
 frontSign(X+1.62,1.09,7.402,'ASK STAFF',.085,'#263c33');
 // Back wall has a small generic wayfinding header, with a softly shaded display.
 box(X,1.65,6.44,3.85,.48,.08,'#c8d1bd');
 frontSign(X,1.94,6.50,'COLLECT YOUR KEYS',.19,'#304945');
 box(X,2.10,7.78,4.44,.40,.19,ink);
 plaque(X,2.17,7.90,4.38,.38,'#324e4c','CAR HIRE · PICK UP',.22);
 // Canopy trims and glazing piers remain inside the previous collision boundary.
 for(let dx of [-2.03,2.03])box(X+dx,.94,7.65,.10,1.18,.12,'#465e57');
 box(X,2.03,7.67,4.17,.08,.09,'#436058');
 // Muted pavement inset and threshold. No change to walkability or car position.
 box(X,.153,8.03,4.60,.018,.25,'#9e9783');
 for(let d of [-1,1]){let x=X+d*2.15;face([[x-.0275,.166,8.17],[x+.0275,.166,8.17],[x+.0275,.166,8.93],[x-.0275,.166,8.93]],'#e6d7af');}
}
person(-25.1,9.4,'#435c71','#c69670','station');
spot('rental',-24,2.6,8.1,'🚗','Car hire','租车交接');
spot('hire-terms',-22.38,1.53,7.4,'','fuel policy','燃油规则',true);
npc('rental',-25.1,9.4,'Hire staff','租车工作人员 · 对话');
// Original unbranded parked compact car, with a tapered body and sloping glazing.
const hireCarX=-23.0,hireCarZ=10.15;
shadow(hireCarX,hireCarZ,1.12,2.15);
{
 const X=hireCarX,Z=hireCarZ,body='#587b83',trim='#3d5159',glass='#708f9b',hilite='#a5c3c8';
 const pt=(x,y,z)=>[X+x,y,Z+z];
 // Chamfered cross sections: lower sills, rounded shoulders, hood and tail.
 const ring=(z,w,bot,top)=>[[ -w*.86,bot],[-w,bot+.15],[-w,top-.17],[-w*.84,top],[w*.84,top],[w,top-.17],[w,bot+.15],[w*.86,bot]].map(([x,y])=>pt(x,y,z));
 const rings=[ring(-1.72,.71,.27,.72),ring(-1.43,.83,.27,.87),ring(-.86,.86,.25,.93),ring(.69,.86,.25,.90),ring(1.43,.80,.27,.78),ring(1.72,.67,.30,.68)];
 for(let i=0;i<rings.length-1;i++)for(let j=0;j<8;j++){
  let k=(j+1)%8;face([rings[i][j],rings[i+1][j],rings[i+1][k],rings[i][k]],[trim,body,'#6b939c','#779ba4',body,'#647f86',trim,'#39494f'][j]);
 }
 face(rings[0].slice().reverse(),body);face(rings.at(-1),body);
 // Pillars and sloping windscreen; roof is lower and narrower than body.
 const frontBottom=1.02,frontTop=.33,backBottom=-1.19,backTop=-.85;
 const fl=pt(-.72,.89,frontBottom),fr=pt(.72,.89,frontBottom),fu=pt(.59,1.49,frontTop),fv=pt(-.59,1.49,frontTop);
 const bl=pt(-.70,.91,backBottom),br=pt(.70,.91,backBottom),bu=pt(.59,1.49,backTop),bv=pt(-.59,1.49,backTop);
 face([fl,fr,fu,fv],glass);face([br,bl,bv,bu],'#607d88');
 face([fv,fu,bu,bv],'#42636e');
 for(const d of [-1,1]){
  const q=(y,z)=>pt(d*(.74-(y-.9)*.20),y,z);
  face([q(.91,frontBottom),q(.91,backBottom),q(1.49,backTop),q(1.49,frontTop)],glass);
  ribbon(q(.92,frontBottom),q(1.49,frontTop),.055,trim);
  ribbon(q(.92,backBottom),q(1.49,backTop),.055,trim);
  ribbon(q(.92,-.23),q(1.49,-.23),.075,trim);
  ribbon(q(.92,backBottom),q(.92,frontBottom),.055,hilite);
  ribbon(q(1.49,backTop),q(1.49,frontTop),.055,hilite);
  // Glazing highlight, doors and mirrors.
  ribbon(q(1.30,-.69),q(1.30,.10),.023,hilite);
  box(X+d*.88,.69,Z-.24,.020,.20,.035,'#3d5259');
  box(X+d*.88,.75,Z+.27,.03,.045,.16,'#c1c7bc');
  box(X+d*.82,.98,Z+.57,.11,.08,.15,trim);
  ellipsoid(X+d*.89,1.02,Z+.60,.15,.09,.15,body,10,5);
  for(let z of [Z-1.10,Z+1.10]){
   ellipsoid(X+d*.76,.35,z,.24,.35,.35,'#263136',14,7);
   ellipsoid(X+d*.89,.35,z,.09,.21,.21,'#a9b3b2',12,6);
   ellipsoid(X+d*.96,.35,z,.035,.075,.075,'#4d5f62',10,5);
  }
  box(X+d*.46,.59,Z+1.74,.34,.11,.035,'#e6e5cd');
  box(X+d*.48,.60,Z-1.74,.32,.12,.045,'#9f4d49');
 }
 ribbon(fl,fv,.045,trim);ribbon(fr,fu,.045,trim);ribbon(fv,fu,.055,hilite);ribbon(fl,fr,.055,trim);
 box(X,.41,Z+1.72,.94,.13,.06,'#334449');
 for(let x=-.37;x<=.37;x+=.15)box(X+x,.42,Z+1.76,.02,.1,.025,'#82918b');
 box(X,.29,Z+1.73,1.22,.075,.06,'#4b6269');
 box(X,.63,Z+1.76,.48,.10,.025,'#e3e2cc');
}
obstacles.push([-26.4,-21.6,6.1,8.2],[-23.96,-22.04,8.38,11.94],[-25.44,-24.76,9.06,9.74]);
shadow(-25.1,9.4,.38,.28);
npc('cafe',-11.5,-8.0,'Barista','咖啡师 · 对话','☕');
npc('hotel',11.4,-8.4,'Receptionist','酒店前台 · 对话');
npc('transport',102,1,'Tube staff','地铁站务员 · 对话','🚇');
npc('directions',203,-2,'The Detective','贝克街侦探 · 对话','🔎');
npc('museum',302.7,4.1,'Museum guide','博物馆向导 · 对话');
npc('gallery',402.45,-5.2,'Gallery guide','艺术馆向导 · 对话');
npc('restaurant',502,-1,'York waiter','约克服务员 · 对话');
npc('punting',598,3,'Punt guide','剑桥向导 · 对话','🛶');
npc('rail',697,2,'Rail staff','火车站务员 · 对话');
npc('christmas',795.6,3,'Gift seller','节日礼品商人 · 对话','🎄');
npc('landmarks',896,8,'Traveller','旅伴 · 对话','📷');

// Pocket-world depth: pavement blocks, kerbs, alley returns and handmade seasonal props.
function cobbles(cx,z0,z1,w=25,c=['#c8bca3','#c0b39c','#d9ccb3','#b8ae99']){for(let z=z0;z<z1;z+=.95){const iz=Math.round(z*10);for(let ix=-Math.floor(w/2);ix<Math.floor(w/2);ix++){let x=cx+ix+.43*(Math.round(z/.95)&1);if(Math.abs(x-cx)>w/2)continue;let t=Math.abs(ix*17+iz*31)%c.length;face([[x,.025,z],[x+.93,.025,z],[x+.93,.025,z+.87],[x,.025,z+.87]],c[t]);}}}
cobbles(200,-4,7,29);cobbles(500,-3,15,32);cobbles(800,-4,14,32,['#b6b0a2','#c3bba8','#ded8c2','#c2c3b9']);
for(let [cx,zz] of [[200,7],[500,10],[800,11]]){for(let x=cx-18;x<cx+18;x+=1.45)box(x,.03,zz,1.4,.12,.27,'#b4a99a');}
// 221B doorway is integrated into bakerTownhouse; retain the surrounding pavement and planters.
for(let x of [196,204]){box(x,0,1,.6,.45,.7,'#815c45');ball(x,.85,1,.42,'#52755b');}
for(let x of [884,916]){lamp(x,5.8);tree(x,14,.72)}
// King's Cross fiction-inspired luggage trolley and brick arch photo stop.
box(710,0,-4.7,5.0,4.5,.55,'#aa6a4d');for(let yy=.35;yy<4.2;yy+=.3)box(710,yy,-4.39,5,.02,.02,'#d1ad89');
plaque(710,3.85,-4.34,3.2,.58,'#354b44','MAGIC PLATFORM',.24);
// Original station luggage cart within the former obstacle. Modern rail
// furniture rather than a copy of the separate 9¾ stationary photo prop.
{
 const cx=710,zz=-3.38,steel='#a7b5b6',rubber='#354346',t=(a,b,r=.036,c=steel)=>jointTube(a,b,r,r,c,8);
 for(const dx of [-.59,.59]){
  const x=cx+dx;for(const z of [zz-.40,zz+.40]){
   t([x-.071,.15,z],[x+.071,.15,z],.146,rubber);
   t([x-.078,.15,z],[x+.078,.15,z],.082,'#8c9b9f');
   t([x-.086,.15,z],[x+.086,.15,z],.025,'#3c5054');
   t([x,.24,z],[x,.33,z],.041,steel);
  }
  t([x,.32,zz-.45],[x,.32,zz+.45],.042);t([x,.34,zz+.42],[x,1.20,zz+.46],.046);
  t([x,1.20,zz+.46],[x,1.40,zz+.46],.039);
 }
 for(let z=zz-.39;z<=zz+.4;z+=.15)t([cx-.59,.32,z],[cx+.59,.32,z],.027);
 t([cx-.59,1.40,zz+.46],[cx+.59,1.40,zz+.46],.055,'#315d57');
 t([cx-.59,.57,zz+.43],[cx+.59,.57,zz+.43],.035);
 function railCase(x,y,z,w,h,depth,colour,trim){
  const e=.075;
  const profile=[[-w/2+e,0],[w/2-e,0],[w/2,e],[w/2,h-e],[w/2-e,h],[-w/2+e,h],[-w/2,h-e],[-w/2,e]];
  const front=profile.map(([a,b])=>[x+a,y+b,z+depth/2]),back=profile.map(([a,b])=>[x+a,y+b,z-depth/2]);
  face(front,colour);face(back,shade(colour,.8));for(let i=0;i<8;i++){let j=(i+1)%8;face([front[i],front[j],back[j],back[i]],shade(colour,(i===3||i===4)?1.15:.85));}
  for(let k=-2;k<=2;k++)box(x+k*w*.15,y+.15,z+depth/2+.012,.026,h-.28,.025,trim);
  box(x,y+.075,z+depth/2+.015,w-.15,.026,.025,'#d0bb90');
  box(x,y+h-.10,z+depth/2+.016,.12,.063,.022,'#bda17b');
  for(let dx of [-.15,.15])t([x+dx,y+h,z],[x+dx,y+h+.095,z],.025,trim);
  t([x-.15,y+h+.095,z],[x+.15,y+h+.095,z],.033,rubber);
 }
 railCase(cx-.25,.36,zz,.68,.92,.62,'#45616c','#6e8b91');
 railCase(cx+.35,.36,zz-.04,.45,.68,.49,'#956c48','#c69a65');
}
spot('magicplatform',710,3.2,-3.35,'✨','Magic platform','魔法行李打卡');
spot('luggage',710,1.8,-3,'','luggage trolley','行李推车',true);
// Festive York: warm windows, peaked chalets, garland, strings and light points.
const festiveLights=[];
// The New Year default keeps standard streets clear of Christmas-only props.
// Mark the original geometry and light overlays in-place: no changes to face
// indices, collisions, lessons, or the dedicated Christmas/Windsor experiences.
function memoryLayer(build){
 const f=faces.length,l=festiveLights.length,g=signs.length;
 build();
 for(let i=f;i<faces.length;i++)faces[i].holidayOnly=true;
 for(let i=l;i<festiveLights.length;i++)festiveLights[i].holidayOnly=true;
 for(let i=g;i<signs.length;i++)signs[i].holidayOnly=true;
}
for(let k=-2;k<=2;k++)for(let j=0;j<3;j++){let x=800+k*7+j*1.6-1.6;box(x,3.51,-4.44,.76,.92,.04,'#c6a56a')}
for(let j=0;j<=20;j++){let x=790+j;let y=5.3+.45*Math.cos((x-800)/10*Math.PI);ball(x,y,1.85,.075,j%3===0?'#b75b44':'#f4d18a');festiveLights.push([x,y,1.85])}
for(let j=0;j<7;j++){let x=797.1+j*.83;box(x,1.02,2.7,.38,.31,.31,j%2?'#b34144':'#bdaa68');}
for(let x of [786.3,813.8]){box(x,0,5,.9,.71,.9,'#a66e47');ball(x,1.12,5,.72,'#476b50');for(let j=0;j<4;j++){ball(x+.44*Math.cos(j*1.57),1.25,5+.44*Math.sin(j*1.57),.1,'#dfac51')}}
for(let x of [791,809]){for(let j=-1;j<=1;j++){box(x+j*.65,1.01,1.46,.39,.44,.33,j===0?'#b76646':'#99714e');box(x+j*.65,1.45,1.46,.43,.055,.35,'#ddc89e')}
box(x,2.29,1.7,3.9,.14,.18,'#efdcb1')}
for(let j=0;j<5;j++){let x=800+(j-2)*.6;ball(x,3.3+Math.cos(j)*.6,.15,.09,'#ffd583');}
spot('christmas',794.8,1.75,1.85,'','a magic wand','魔杖',true);spot('christmas',805.4,1.65,1.85,'','a cup of cocoa','一杯可可',true);

// V6 reference-led miniature architecture. Original geometry; supplied photos are not bundled.
function gothicWindow(x,y,z,w,h,stone='#dbcaa0',glass='#374b56'){
  face([[x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h*.58,z],[x,y+h,z],[x-w/2,y+h*.58,z]],glass);
  face([[x-w/2-.09,y,z+.025],[x-w/2+.08,y,z+.025],[x-w/2+.08,y+h*.60,z+.025],[x,y+h+.10,z+.025],[x,y+h-.13,z+.025],[x-w/2-.09,y+h*.57,z+.025]],stone);
  face([[x+w/2+.09,y,z+.025],[x+w/2-.08,y,z+.025],[x+w/2-.08,y+h*.60,z+.025],[x,y+h+.10,z+.025],[x,y+h-.13,z+.025],[x+w/2+.09,y+h*.57,z+.025]],stone);
  box(x,y,z+.055,.08,h*.85,.035,stone);for(let a=.24;a<h*.65;a+=.34)box(x,y+a,z+.05,w,.045,.035,stone);
}
function ribbon(a,b,width,c){let [x,y,z]=a,[X,Y,Z]=b;let dx=X-x,dy=Y-y,l=Math.hypot(dx,dy)||1,nx=-dy/l*width/2,ny=dx/l*width/2;face([[x+nx,y+ny,z],[X+nx,Y+ny,Z],[X-nx,Y-ny,Z],[x-nx,y-ny,z]],c)}
// Tower Bridge: two stone towers with gothic crown, upper walkway and blue suspension structure.
district(1000,'#8a9fa1');box(1000,.01,-2,48,.04,29,'#527f8a');
for(let i=0;i<90;i++){let x=977+(i*9.67)%46,z=-15+(i*3.87)%27;box(x,.061,z,.6+(i%6)*.38,.012,.045,i%2?'#7fa9ac':'#406d7b')}
box(1000,.02,14,48,.22,8,'#9d9d8b');for(let x=978;x<1023;x+=1.45){box(x,.26,10.25,1.4,.2,.34,'#b4b0a0');cyl(x,.26,10.25,.072,.9,'#4a5758',8)}
for(let t of [993,1007]){
  box(t,0,-5,5.3,1.9,4.3,'#7e7c6e');box(t,1.9,-5,4.0,10.2,3.6,'#aa9681');
  box(t,2.1,-3.06,4.15,.3,.2,'#c2b29a');
  for(let y of [3.0,5.3,7.6,9.7]){box(t,y-.12,-5,4.18,.14,3.76,'#cbbda3');for(let dx of [-1.18,0,1.18])gothicWindow(t+dx,y,-3.12,.59,1.50,'#d3c1a4','#52646b')}
  for(let dx of [-1.93,1.93]){box(t+dx,1.9,-3.08,.18,10.1,.27,'#c4b29b');box(t+dx,11.5,-4.4,.85,2.1,1.0,'#b3a38c');roof(t+dx,13.6,-4.4,1,1.2,1.9,'#525e60');cyl(t+dx,15.5,-4.4,.07,.55,'#b79a69',6,.01)}
  box(t,12.0,-5,4.2,.22,3.8,'#c8baa3');roof(t,12.22,-5,3.4,3.6,2.9,'#5c6667');cyl(t,15.12,-5,.1,.6,'#c0a26e',7,.02)
}
// Tower Bridge's blue riveted steel links and high-level walkways, original
// geometry at diorama scale. Two parallel truss faces preserve the span silhouette.
const bridgeBlue='#427b9b',bridgeLight='#a7c7d6',bridgeDark='#315469';
box(1000,9.55,-5,10.6,.75,1.9,bridgeBlue);
for(let z of [-4.02,-5.98]){
 box(1000,9.58,z,10.60,.12,.10,bridgeLight);
 box(1000,10.82,z,10.60,.12,.10,bridgeBlue);
 box(1000,10.31,z,10.60,.07,.075,bridgeLight);
 for(let i=0;i<=13;i++){
  let x=994.8+i*.8;
  box(x,10.27,z,.085,.58,.09,bridgeBlue);
  if(i<13){
   ribbon([x,10.30,z+.02],[x+.8,10.82,z+.02],.075,bridgeBlue);
   ribbon([x,10.82,z+.025],[x+.8,10.30,z+.025],.075,bridgeLight);
   for(let dx of [.08,.72])box(x+dx,9.79,z+.055,.044,.044,.04,bridgeDark);
  }
 }
}
box(1000,2.18,-5,46,.42,3,'#798a92');
for(let z of [-3.46,-6.54]){
 box(1000,2.60,z,45,.12,.10,bridgeBlue);
 box(1000,3.10,z,45,.075,.08,bridgeLight);
 for(let x=978;x<1023;x+=.76)box(x,2.68,z,.05,.43,.065,bridgeBlue);
 box(1000,2.19,z,45,.12,.12,bridgeBlue);
}
box(1000,2.603,-5,.045,.013,2.82,'#454a51'); // closed bascule meeting seam
for(let side of [-1,1])for(let z of [-3.34,-6.66]){
 let tower=1000+side*7,prev=[tower,11.0,z];
 for(let i=1;i<=20;i++){
  let t=i/20,x=tower+side*t*15,y=2.8+8.1*Math.pow(1-t,1.75),pt=[x,y,z];
  ribbon(prev,pt,.23,bridgeBlue);
  ribbon([prev[0],prev[1]-.21,z+.029],[x,y-.21,z+.029],.12,bridgeLight);
  ribbon([x,y-.125,z],[x,2.7,z],.062,bridgeBlue);
  if(i%2===0)box(x,y-.17,z+.045,.16,.18,.07,bridgeDark);
  prev=pt;
 }
}
for(let x=978;x<1023;x+=3)box(x,1.96,-3.45,2.8,.14,.13,bridgeDark);
for(let xx of [980,986,1015,1021]){box(xx,0,-12,4,4.5+(xx%4)*.8,4,'#918b85');for(let y=1;y<4;y+=.9)box(xx,y,-9.97,3.7,.30,.03,'#6b858d')}
box(1008,.09,2.4,4.9,.38,1.5,'#e2d6b6',.08);box(1008,.48,2.45,3.4,.65,1.2,'#dbd9c8',.08);
person(997,10.8,'#3d6979','#c29670','traveller');npc('towerbridge',997,10.8,'River guide','泰晤士河向导');
// Original generic camera on a compact travel tripod, not a branded asset
// or a claim about permitted real-world tripod locations. Behind the safe virtual river barrier.
{
 const x=1000,z=11.6;shadow(x,z,.40,.33);
 const top=[x,1.28,z];
 for(let i=0;i<3;i++){let a=i*Math.PI*2/3+.15,foot=[x+.34*Math.cos(a),.045,z+.34*Math.sin(a)],joint=[x+.17*Math.cos(a),.63,z+.17*Math.sin(a)];jointTube(foot,joint,.033,.030,'#4a5355',8);jointTube(joint,top,.029,.044,'#596367',8);ellipsoid(foot[0],.043,foot[2],.040,.043,.040,'#343a3b',8,4);ellipsoid(joint[0],joint[1],joint[2],.043,.055,.043,'#353f42',8,4);}
 cyl(x,1.24,z,.075,.12,'#353e42',12);box(x,1.36,z,.20,.04,.17,'#626869');
 // The body/lens are enlarged just enough for a learning-scale observation.
 box(x,1.40,z,.49,.30,.24,'#303e43');box(x,1.65,z,.49,.045,.24,'#a7b0af');
 box(x+.18,1.40,z+.015,.12,.255,.29,'#465354');box(x-.02,1.69,z-.01,.19,.09,.17,'#a7b0af');
 box(x+.17,1.69,z,.084,.035,.09,'#353e42');
 // Horizontal faceted rings, bevel, dark glass and an offset blue reflection.
 const lens=(cy,start,end,r1,r2,col,n=20)=>{const a=[],b=[];for(let i=0;i<n;i++){let t=i*2*Math.PI/n;a.push([x-.035+r1*Math.cos(t),cy+r1*Math.sin(t),z+start]);b.push([x-.035+r2*Math.cos(t),cy+r2*Math.sin(t),z+end]);}for(let i=0;i<n;i++){let j=(i+1)%n;face([a[i],a[j],b[j],b[i]],shade(col,.82+.18*Math.sin(i*Math.PI*2/n+.7)));}return b;};
 lens(1.535,.11,.17,.13,.15,'#a0a9a8');lens(1.535,.17,.30,.15,.14,'#34454c');lens(1.535,.30,.34,.143,.143,'#707c7d');
 const glass=lens(1.535,.34,.318,.123,.092,'#252f39');for(let i=0;i<glass.length;i++)face([glass[i],glass[(i+1)%glass.length],[x-.035,1.535,z+.316]],'#3f6475');
 face([[x-.09,1.58,z+.32],[x-.045,1.61,z+.32],[x-.018,1.56,z+.32],[x-.061,1.545,z+.32]],'#93b9c4');
 box(x-.18,1.61,z+.125,.055,.038,.012,'#e3dbc3');box(x,1.47,z-.125,.30,.17,.014,'#162e38');
 obstacles.push([x-.36,x+.36,z-.36,z+.36]);
}
spot('towerbridge',1000,7.0,-3,'🌉','Tower Bridge','伦敦塔桥');spot('tower-bridge',1000,10.9,-3.2,'','high-level walkway','高空步道',true);
spot('thames',1005,1.15,6,'','River Thames','泰晤士河',true);spot('camera',1000,1.72,11.94,'','camera','拍照设备',true);
// Baker Street arrival: cream grid tiles, navy lettering, benches, yellow exit sign, detector silhouettes.
district(1100,'#78746a');box(1100,0,-11,32,6.4,.9,'#e6d9be');
// Original cut-and-cover-inspired vaulted study platform. The real 1863
// Baker Street vault motivates the profile, but this isn't a station survey.
const bkNear=-11.43,bkFar=19.64,bkL=1083.7,bkR=1116.3;
box(bkL,0,4.10,.72,13.52,31.8,'#bca992');box(bkR,0,4.10,.72,13.52,31.8,'#bca992');
box(1100,0,19.48,33.0,6.6,.62,'#e1d3ba');
const bkVault=u=>6.02+6.43*Math.sin(Math.PI*u)**.81;
for(let i=0;i<40;i++){
 const u=i/40,v=(i+1)/40,z=bkNear+(bkFar-bkNear)*u,Z=bkNear+(bkFar-bkNear)*v,y=bkVault(u),Y=bkVault(v);
 for(let j=0;j<12;j++){
  const x=bkL+(bkR-bkL)*j/12,X=bkL+(bkR-bkL)*(j+1)/12;
  face([[x,y,z],[X,y,z],[X,Y,Z],[x,Y,Z]],['#baa58b','#c3b29b','#c9b79f'][(i+j*2)%3]);
 }
 // Lightweight recessed mortar courses across the curve, with no texture dependency.
 for(const x of [1087,1094,1101,1108,1115]){
  face([[x,y-.018,z],[x+.035,y-.018,z],[x+.035,Y-.018,Z],[x,Y-.018,Z]],'#a89b84');
 }
}
for(const x of [1084,1090,1096,1102,1108,1114]){
 for(let i=0;i<26;i++){
  const u=i/26,v=(i+1)/26;
  jointTube([x,bkVault(u)-.12,bkNear+(bkFar-bkNear)*u],[x,bkVault(v)-.12,bkNear+(bkFar-bkNear)*v],.085,.085,'#a78d71',6);
 }
}
for(const x of [1084.1,1115.9]){
 const dd=x<1100?.12:-.12;
 box(x,1.08,4.04,.21,.16,31.1,'#a58e74');
 box(x,5.74,4.04,.32,.23,31.1,'#e1d1b6');
 for(const z of [-6,.5,7,13.5]){
  box(x,1.20,z,.15,4.45,5.3,'#846f5c');
  box(x+dd,1.42,z,.10,4.02,4.9,'#c2a989');
  for(let q=0;q<16;q++){
   let a=Math.PI*q/16,b=Math.PI*(q+1)/16,r=2.46;
   jointTube([x+dd*1.3,3.34+r*Math.sin(a),z+r*Math.cos(a)],[x+dd*1.3,3.34+r*Math.sin(b),z+r*Math.cos(b)],.11,.11,'#e0cfb3',6);
  }
  for(let zz=z-2.15;zz<z+2.3;zz+=.66)box(x+dd*1.7,1.44,zz,.035,1.62,.026,'#9e856b');
 }
}
for(let x=1084.4;x<1116;x+=.80)box(x,0,19.13,.022,6.3,.027,'#9a8e7e');
for(let y=.36;y<6.3;y+=.65)box(1100,y,19.12,32,.026,.025,'#9a8e7e');
for(const x of [1090,1100,1110]){
 box(x,2.79,19.04,5.8,1.02,.28,'#8b7965');box(x,3.0,18.86,5.45,.62,.12,'#30455a');
 frontSign(x,3.34,18.73,'BAKER STREET',.27,'#eee2c5');
}
for(const x of [1091,1100,1109])for(const z of [-4,5,14]){
 const u=(z-bkNear)/(bkFar-bkNear),y=bkVault(u)-1.0;
 // Suspended fixtures: metal stem and a soft warm, opaque lower light panel.
 jointTube([x,y+.12,z],[x,y+.92,z],.035,.035,'#746c5c',6);
 box(x,y,z,.42,.19,2.7,'#706959');
 face([[x-.15,y-.012,z-1.2],[x-.15,y-.012,z+1.2],[x+.15,y-.012,z+1.2],[x+.15,y-.012,z-1.2]],'#f4e2bd');
}

for(let x=1084;x<1117;x+=.64){box(x,0,-10.51,.022,6.3,.025,'#71695d');}
for(let y=.32;y<6.3;y+=.64)box(1100,y,-10.50,32,.025,.025,'#71695d');
box(1100,5.6,-10.35,32,.72,.12,'#e7dfd2');frontSign(1094,5.93,-10.18,'BAKER STREET',.52,'#233657');// Original illuminated-style teaching sign, inset beneath the upper band so
// the opening phone framing can show the yellow letters and separate arrow.
{
 const x=1107.4,z=-10.12,y=4.37;
 box(x,y,z,4.7,.77,.16,'#584a3e');
 box(x,y+.045,z+.09,4.54,.68,.022,'#242724');
 box(x,y+.05,z+.106,4.43,.021,.012,'#9b8050');
 box(x,y+.69,z+.106,4.43,.021,.012,'#9b8050');
 frontSign(x-.58,y+.40,z+.123,'WAY OUT',.37,'#f4cf61');
 // A solid original geometric right arrow instead of font-dependent tiny glyph.
 const X=x+1.49,Y=y+.38,Z=z+.126;
 face([[X-.62,Y-.07,Z],[X+.08,Y-.07,Z],[X+.08,Y+.07,Z],[X-.62,Y+.07,Z]],'#f4cf61');face([[X+.075,Y-.23,Z],[X+.57,Y,Z],[X+.075,Y+.23,Z]],'#f4cf61');
}
// Educational original roundel geometry (plain station lettering).
for(let i=0;i<40;i++){let a=i*Math.PI*2/40,b=(i+1)*Math.PI*2/40,R=1.45,r=.95;face([[1100+R*Math.cos(a),3.4+R*Math.sin(a),-10.32],[1100+R*Math.cos(b),3.4+R*Math.sin(b),-10.32],[1100+r*Math.cos(b),3.4+r*Math.sin(b),-10.32],[1100+r*Math.cos(a),3.4+r*Math.sin(a),-10.32]],'#ae3437')}
plaque(1100,3.12,-10.22,4.5,.56,'#29385e','BAKER STREET',.31);
for(let x of [1094,1106]){for(let j=-1;j<=1;j++){box(x+j*.86,.43,-9.65,.80,.13,.74,'#454c4d');box(x+j*.86,.61,-9.98,.80,.62,.12,'#464b4e');box(x+j*.86,0,-9.65,.12,.42,.48,'#3a3d3a');}for(let d of [-1,1])box(x+d*1.35,.48,-9.65,.085,.69,.65,'#d5b341')}
for(let x of [1096,1104]){face([[x-1.55,1.45,-10.23],[x-1.07,3.45,-10.23],[x-.68,3.90,-10.23],[x+.55,3.94,-10.23],[x+.87,3.58,-10.23],[x+1.03,3.20,-10.23],[x+.75,3.0,-10.23],[x+.71,2.75,-10.23],[x+.25,2.65,-10.23],[x+1.17,1.45,-10.23]],'#8a8271');}
box(1100,.01,-5,32,.024,1.3,'#a7a399');box(1100,.05,-4.38,32,.025,.23,'#e9bf39');
person(1108,-6,'#344d68','#d5a575','station');npc('bakerplatform',1108,-6,'Station staff','出站问路');
spot('bakerplatform',1100,4.8,-10.0,'🚇','Baker Street','瓷砖站台');spot('exit',1107.4,4.75,-9.99,'','Way out','出口',true);
for(const x of [1094,1106])obstacles.push([x-1.45,x+1.45,-10.09,-9.24]);
// Cambridge river bridge: Gothic covered stone arch spanning the river, brick college wing.
for(let i=0;i<25;i++){let a=Math.PI*i/25,b=Math.PI*(i+1)/25;let ox=600,oy=.12;for(let z of [-11.6,-14.1])face([[ox+7*Math.cos(a),oy+3.7*Math.sin(a),z],[ox+7*Math.cos(b),oy+3.7*Math.sin(b),z],[ox+6.3*Math.cos(b),oy+3.0*Math.sin(b),z],[ox+6.3*Math.cos(a),oy+3.0*Math.sin(a),z]],'#beb29a')}
// Open-sided Gothic gallery rather than solid coloured window slabs.
{
 const stone='#b8aa90',trim='#d6c6a8',shade='#8e826c';
 box(600,3.12,-13,13.7,.40,2.85,stone);
 box(600,3.48,-13,13.7,.12,2.85,trim);
 box(600,5.40,-13,13.7,.15,2.85,stone);
 for(const z of [-11.60,-14.40]){
  const d=z>-13?1:-1;
  for(let x=594;x<=606;x+=1.7){
   for(const dx of [-.77,.77])box(x+dx,3.55,z,.19,1.90,.28,stone);
   // Stone spandrels surround each pointed opening, with an actual open centre.
   for(const side of [-1,1]){
    const a=x+side*.68,b=x+side*.42;
    face([[a,4.67,z+d*.11],[a,5.40,z+d*.11],[x,5.40,z+d*.11],[x,5.28,z+d*.11],[b,5.06,z+d*.11]],stone);
    ribbon([a,3.60,z+d*.16],[a,4.67,z+d*.16],.075,trim);
    ribbon([a,4.67,z+d*.16],[b,5.06,z+d*.16],.075,trim);
    ribbon([b,5.06,z+d*.16],[x,5.28,z+d*.16],.075,trim);
   }
   for(const dx of [-.40,0,.40]){
    box(x+dx,3.56,z,.055,dx===0?1.63:1.40,.09,trim);
    // Thin dark iron bars within the open stone tracery.
    box(x+dx+.10,3.60,z-d*.035,.025,1.14,.035,shade);
   }
   box(x,4.49,z,1.25,.064,.11,trim);
   box(x,3.51,z,1.53,.08,.38,trim);
   box(x,5.55,z,.75,.42,.28,'#d4c19e');
  }
 }
 // Slender roof cap and a continuous dark soffit support the covered walkway.
 box(600,5.56,-13,13.85,.12,2.91,shade);
}

box(600,5.55,-13,13,.21,2.8,'#a99e87');for(let x of [593,597,603,607])cyl(x,5.7,-11.8,.18,.84,'#baa78b',8,.045)
// River-facing college wing: warm brick and pale stone dressed openings.
// Original interpretive details, no claim about the actual window count.
box(588,0,-9,7.9,7.8,10,'#9b806a');
for(const f of faces.slice(-5,-1))f.materialOverride=1;
function camBankWindow(x,d,z,y,w,h,pointed){
 const stone='#c8b799',light='#e1cbab',shadowTone='#4f5f60',glazing='#66878b';
 const P=(u,v,o=.08)=>[x+d*o,y+v,z+u];
 const loop=(W,H)=>pointed?[[-W/2,0],[W/2,0],[W/2,H*.63],[W*.33,H*.82],[0,H],[-W*.33,H*.82],[-W/2,H*.63]]:[[-W/2,0],[W/2,0],[W/2,H],[-W/2,H]];
 const outer=loop(w+.20,h+.16),inside=loop(w-.025,h-.025);
 face(outer.map(q=>P(q[0],q[1]-.08,.022)),stone);
 face(inside.map(q=>P(q[0],q[1]+.015,.049)),shadowTone);
 const glass=loop(w-.20,h-.19);
 face(glass.map(q=>P(q[0],q[1]+.075,.062)),glazing);
 // Pale mullion and transom, deep sill and short shadowed drip moulding.
 box(x+d*.09,y+.055,z,.08,h-.10,.065,light);
 box(x+d*.095,y+h*.49,z,.085,.065,w-.13,light);
 box(x+d*.115,y-.145,z,.27,.12,w+.28,stone);
 box(x+d*.16,y-.115,z,.32,.035,w+.30,light);
 if(!pointed)box(x+d*.095,y+h+.035,z,.18,.11,w+.26,stone);
}
for(let z=-12.4;z<-5;z+=2.25)for(let yy of [1.65,4.35])camBankWindow(591.95,1,z,yy,1.16,1.80,yy>3);
for(let y of [.44,3.75,7.42])box(592.02,y,-9,.20,.13,9.94,'#c2ad8c');
for(let z of [-11,-8,-5]){box(588,7.8,z,1.2,2.3,1.25,'#795f51');box(588,10.08,z,1.4,.18,1.45,'#b09d80')}
spot('camriver',600,6.2,-11,'🏰','Bridge of Sighs','叹息桥 · 康河探索');spot('cambridgecollege',588,4.6,-4,'🍎','College walk','学院与苹果树');
// Trinity Great Gate / apple tree as separate walkable educational model.
district(1200,'#8c9e74');cobbles(1200,-5,13,20,['#c1b39a','#d1c4a9','#b6a88f']);const TRINITY_OLD_START=faces.length;
// Original interpretive east elevation: Historic England NHLE 1106371 and 1125499.
// Great Gate has three storeys, ashlar east wall, heraldic carving and a statue niche above the arch.
// No photographic textures or heraldic copies; the scale and simplified carved figure are educational.
{
 const g=1200,stone='#b9aa93',light='#d3c3a6',dark='#8e8071',brick='#9b7867',wood='#58483a';
 box(g,0,-10.5,22,6.7,6,brick);
 roof(g,6.7,-10.5,22.3,6.3,1.55,'#66615c');
 box(g,6.51,-7.35,22,.23,.38,light);
 for(let x of [1190,1194,1206,1210]){
   for(let y of [1.3,3.9]){
     // Recessed glass, projecting freestone surround, three mullioned lights and sill.
     box(x,y,-7.46,1.56,1.87,.14,light);
     box(x,y+.13,-7.35,1.31,1.60,.08,'#4d6067');
     for(let dx of [-.225,.225])box(x+dx,y+.13,-7.27,.075,1.60,.10,stone);
     box(x,y+.90,-7.25,1.36,.085,.12,stone);
     box(x,y-.10,-7.26,1.72,.15,.32,light);
     box(x,y+1.75,-7.29,1.67,.12,.26,dark);
   }
   box(x,6.65,-9.95,.7,1.45,.7,'#86644f');
   box(x,8.1,-9.95,.90,.14,.90,light);
 }
 box(g,0,-7.48,5.9,8.75,1.85,stone);
 // The two foreground and two rear polygonal corner turrets give real silhouette and shadow.
 for(let dx of [-2.95,2.95])for(let z of [-8.47,-6.13]){
   const x=g+dx,h=z>-8?9.6:9.45;
   cyl(x,0,z,.88,h,stone,8,.83);
   cyl(x,.07,z,.98,.36,dark,8,.90);
   for(let y of (z>-8?[3.65,6.25,8.67]:[8.67]))cyl(x,y,z,.94,.15,light,8,.94);
   cyl(x,h-.1,z,.94,.19,light,8,.94);
   for(let a=0;a<8;a+=2){let r=.67,t=Math.PI*a/4;box(x+r*Math.cos(t),h+.09,z+r*Math.sin(t),.39,.57,.39,light,t);}
   if(z>-8){for(let y of [1.1,4.16,7.05]){box(x,y,z+.84,.17,.69,.035,'#675e54');box(x,y-.06,z+.87,.31,.08,.14,light);}}
 }
 // Raised stone courses are face strips (not thousands of heavy cubes).
 const gateFront=-6.538;
 for(let y=.45,j=0;y<8.7;y+=.46,j++){
   face([[g-2.64,y,gateFront],[g+2.64,y,gateFront],[g+2.64,y+.025,gateFront],[g-2.64,y+.025,gateFront]],'#a3937d');
   for(let x=g-2.48+(j%2)*.5;x<g+2.5;x+=.98)face([[x,y,gateFront],[x+.024,y,gateFront],[x+.024,y+.45,gateFront],[x,y+.45,gateFront]],'#aa9c88');
 }
 for(let y of [4.12,6.28,8.43])box(g,y,-6.48,5.96,.14,.36,light);
 // Low Tudor doorway: an arch with shallow sides and a rising four-centred crown.
 const contour=[[-1.65,.12],[-1.65,2.30],[-1.48,2.72],[-1.06,3.02],[-.52,3.35],[0,3.60],[.52,3.35],[1.06,3.02],[1.48,2.72],[1.65,2.30],[1.65,.12]];
 const arch=contour.map(([x,y])=>[g+x,y,-6.15]);
 face(arch,'#312d27');
 // Solid plank leaves follow the silhouette rather than the old glass Gothic window.
 for(let i=0;i<10;i++){
   let x0=-1.57+i*.314,x1=x0+.293;
   const top=x=>3.42-Math.abs(x)*.57;
   face([[g+x0,.14,-6.10],[g+x1,.14,-6.10],[g+x1,top(x1),-6.10],[g+x0,top(x0),-6.10]],i%3===0?'#625244':wood);
 }
 for(let i=0;i<contour.length-1;i++){
   const p=contour[i],q=contour[i+1];
   const out=([x,y])=>[g+x*1.15,y+.18*(y/3.6),-6.02];
   face([[g+p[0],p[1],-6.02],[g+q[0],q[1],-6.02],out(q),out(p)],i%2?stone:light);
   ribbon([g+p[0]*1.21,p[1]+.23*(p[1]/3.6),-5.94],[g+q[0]*1.21,q[1]+.23*(q[1]/3.6),-5.94],.10,dark);
 }
 for(let y of [.64,1.72])box(g,y,-6.04,3.03,.075,.055,'#343434');
 box(g,0,-6.00,.055,3.35,.07,'#312f2a');
 for(let d of [-1,1]){box(g+d*.28,1.06,-5.98,.10,.17,.09,'#a38b5f');}
 // Three-tier carved area: abstract stone shields, mullions and shallow statue niche.
 for(let dx of [-1.65,1.65]){
   box(g+dx,4.37,-6.36,.92,1.67,.23,light);box(g+dx,4.50,-6.20,.72,1.38,.055,'#516066');
   box(g+dx,4.50,-6.14,.065,1.38,.08,stone);box(g+dx,5.17,-6.14,.74,.07,.08,stone);
   box(g+dx,4.34,-6.15,1.06,.15,.32,light);
   box(g+dx,6.62,-6.36,1.0,1.22,.17,light);box(g+dx,6.78,-6.23,.77,.91,.06,'#58666a');box(g+dx,6.78,-6.16,.07,.91,.07,stone);
 }
 // Recessed pointed niche with stone rim, open dark core and no glass/mullions.
 const niche=[[-.66,4.23],[-.66,5.72],[-.47,6.03],[0,6.44],[.47,6.03],[.66,5.72],[.66,4.23]];
 face(niche.map(([x,y])=>[g+x,y,-6.08]),'#74695a');
 for(let j=0;j<niche.length-1;j++){
   const p=niche[j],q=niche[j+1],out=([x,y])=>[g+x*1.20,4.22+(y-4.22)*1.075,-5.99];
   face([[g+p[0],p[1],-5.99],[g+q[0],q[1],-5.99],out(q),out(p)],light);
 }

 box(g,4.31,-6.0,.66,.14,.32,light);
 // Simplified warm limestone silhouette, not a portrait/modern person.
 cyl(g,4.45,-5.96,.29,.80,'#c5b69c',10,.22);
 box(g,5.22,-5.94,.58,.19,.23,'#c5b69c');
 cyl(g,5.38,-5.87,.14,.30,'#cabc9e',8,.12);
 box(g,5.70,-5.92,.37,.10,.21,'#dac9ad');
 for(let dx of [-.98,0,.98]){
   let x=g+dx,y=6.72;box(x,y,-6.48,.64,.78,.20,dark);
   face([[x-.29,y+.67,-6.34],[x+.29,y+.67,-6.34],[x+.22,y+.23,-6.34],[x,y+.06,-6.34],[x-.22,y+.23,-6.34]],light);
   box(x,y+.38,-6.30,.32,.065,.03,stone);
 }
 box(g,8.77,-6.64,5.85,.28,.54,dark);
 for(let x=g-2.35;x<g+2.5;x+=.72)box(x,9.05,-6.60,.42,.48,.48,light);
 box(g,.015,-5.51,5.0,.13,1.2,'#a49a84');box(g,.13,-5.80,4.75,.12,.75,light);
 // Listed lamps and mixed cobblestone approach, kept outside walking/learning interaction.
 for(let dx of [-4.3,4.3]){let x=g+dx,z=-4.1;shadow(x,z,.39,.32);lamp(x,z);}
 for(let j=0;j<9;j++)for(let i=0;i<8;i++){
   let x=g-2.5+i*.67+(j%2)*.27,z=-4.8+j*.59;
   face([[x-.26,.115,z-.21],[x+.23,.115,z-.22],[x+.28,.115,z+.19],[x-.21,.115,z+.23]],['#a99983','#8e8779','#b7a68b','#908a85'][(i+2*j)%4]);
 }
}
box(1207,.075,1.7,4.2,.038,4.6,'#7c9469');for(let x of [1204.9,1209.1])box(x,.10,1.7,.15,.10,4.7,'#b4a58a');for(let z of [-.65,4.05])box(1207,.10,z,4.35,.10,.15,'#b4a58a');tree(1207,2,1.24);for(let a=0;a<11;a++){let t=a*2.4;ball(1207+1.03*Math.cos(t),3.5+(a%3)*.45,2+Math.sin(t),.12,'#b54a3e')}
// Trinity's 2026 reimagined Ray's Garden uses a woven hazel surround and
// wildflower understorey; this is original interpretive geometry, not a survey.
{
 const xl=1204.96,xr=1209.04,zf=4.0,zb=-.55;
 // The woven rails deliberately run around the entire small teaching bed.
 for(const z of [zf,zb]){
  for(let x=xl;x<=xr+.001;x+=.31)cyl(x,.12,z,.031,.79,'#7b6449',7);
  for(let band=0;band<6;band++)for(let j=0;j<26;j++){
   let a=xl+(xr-xl)*j/26,b=xl+(xr-xl)*(j+1)/26,h=.24+band*.105;
   ribbon([a,h,z+Math.sin(j*Math.PI/2+band*.5)*.041],[b,h+.014*Math.sin(j*1.3),z+Math.sin((j+1)*Math.PI/2+band*.5)*.041],.047,['#9b7a54','#846548','#b18c60'][band%3]);
  }
 }
 for(const x of [xl,xr]){
  for(let z=zb+.27;z<zf;z+=.32)cyl(x,.12,z,.031,.79,'#7b6449',7);
  for(let band=0;band<6;band++)for(let j=0;j<28;j++){
   let a=zb+(zf-zb)*j/28,b=zb+(zf-zb)*(j+1)/28,h=.24+band*.105;
   ribbon([x+Math.sin(j*Math.PI/2+band*.5)*.041,h,a],[x+Math.sin((j+1)*Math.PI/2+band*.5)*.041,h+.014*Math.sin(j*1.3),b],.047,['#9b7a54','#846548','#b18c60'][band%3]);
  }
 }
 for(let i=0;i<42;i++){
  let x=xl+.24+((i*1.397)%3.62),z=zb+.22+((i*1.113)%4.0);
  if(Math.hypot(x-1207,z-2)<.66)continue;
  let h=.25+(i%5)*.055,c=['#e2dfc3','#dabd5e','#a99bc4','#e8e0ce','#b8b3cf'][i%5];
  ribbon([x,.12,z],[x+.015,h,z+.045],.025,'#4f7146');
  for(let k=0;k<4;k++){const a=k*Math.PI/2+i*.6,dx=Math.cos(a)*.065,dz=Math.sin(a)*.065;face([[x,h,z+.045],[x+dx-dz*.36,h+.026,z+.045+dz+dx*.36],[x+dx+dz*.36,h+.026,z+.045+dz-dx*.36]],c)}
  ball(x,h+.035,z+.045,.026,'#c6a749',6,4);
 }
 // The garden isn't a walking route. The approach remains open on all sides.
 obstacles.push([xl-.05,xr+.05,zb-.05,zf+.05]);
}
for(let x of [1205.68,1208.32])box(x,.12,3.21,.09,1.20,.09,'#6e664f');
const TRINITY_PLAQUE_SIGN=signs.length;plaque(1207,1.12,3.2,3.3,.61,'#3b5e42','NEWTON’S APPLE TREE',.20);
const TRINITY_OLD_END=faces.length;
// Closed facade and projecting turret safety footprint, same for both renderers.
obstacles.push([1188.7,1211.3,-13.75,-7.15],[1196.04,1198.10,-7.20,-5.06],[1201.90,1203.96,-7.20,-5.06]);
person(1204.15,4.45,'#80604b','#d7a879','teacher');npc('cambridgecollege',1204.15,4.45,'College guide','学院导览');obstacles.push([1203.68,1204.63,4.15,4.78]);
spot('cambridgecollege',1200,3.65,-6.6,'🎓','Great Gate','剑桥学院');spot('apple-tree',1207,3.1,2,'','apple tree','苹果树',true);
// York magic shop and immersive timber-lined interior
district(1300,'#c1aa85');cobbles(1300,-5,12,26,['#bdad90','#c6b59a','#b2a18a']);
box(1300,0,-10,24,6.5,.5,'#47352e');box(1288,0,-4,.5,6.5,13,'#5d4435');box(1312,0,-4,.5,6.5,13,'#5d4435');
// Shambles-inspired independent shop room. Continuous shell: close the
// previously open sides/rear/roof without reproducing a real shop floorplan.
const shopL=1287.72,shopR=1312.28,shopN=-10.48,shopS=13.58,shopH=6.75;
const shopD=shopS-shopN,shopZ=(shopS+shopN)/2;
box(1300,-.06,shopN,25.03,shopH+.3,.55,'#584436');
box(shopL,-.06,shopZ,.55,shopH+.3,shopD+.55,'#634b3a');
box(shopR,-.06,shopZ,.55,shopH+.3,shopD+.55,'#634b3a');
box(1300,-.06,shopS,25.03,shopH+.3,.55,'#644b39');
box(1300,shopH,shopZ,25.2,.28,shopD+.75,'#614e3c');
face([[shopL-.3,shopH,shopN-.3],[shopR+.3,shopH,shopN-.3],[shopR+.3,shopH,shopS+.3],[shopL-.3,shopH,shopS+.3]],'#c8af8f');
// Staggered floorboards and static ambient contact / pool colours, not real-time lights.
box(1300,0,shopZ,24.6,.085,24.1,'#806046');
{
 const a=1288.04,b=1311.96,c=-10.2,d=13.3,cols=40;
 const furn=[[1297.35,1302.65,-3.1,-.9],[1288.1,1293.3,-9.8,-8.22],[1293.5,1298.4,-9.8,-8.22],[1301.5,1306.5,-9.8,-8.22],[1306.7,1311.9,-9.8,-8.22]];
 const db=(x,z,r)=>Math.hypot(Math.max(r[0]-x,0,x-r[1]),Math.max(r[2]-z,0,z-r[3]));
 function tone(x,z,v){let warm=Math.min(1.2,[1294,1306].reduce((n,u)=>n+Math.exp(-((x-u)**2+(z+4)**2)/32),0));
  let contact=Math.max(...furn.map(r=>Math.exp(-(db(x,z,r)**2)/.55))),edge=Math.exp(-(Math.min(x-a,b-x,z-c,d-z)**2)/.7),q=1-.17*contact-.09*edge;
  return [(165+v*2)*q+warm*20,(123+v*1.6)*q+warm*11,(87+v*1.3)*q+warm*3].map(n=>Math.min(1,n/255)).concat(1)}
 for(let i=0;i<cols;i++){let j=0,z=c;while(z<d-.01){let end=Math.min(d,z+(j?2.6+(i+j)%3*.43:1+.55*(i%4))),x=a+(b-a)*i/cols,X=a+(b-a)*(i+1)/cols;
  if(end-z>.025){let vs=[[x+.012,.100,end-.010],[X-.012,.100,end-.010],[X-.012,.100,z+.010],[x+.012,.100,z+.010]],vr=((i*17+j*29)%9)-4,vc=vs.map(q=>tone(q[0],q[2],vr)),rgb=[0,1,2].map(k=>Math.round(vc.reduce((n,q)=>n+q[k],0)*255/4));face(vs,'rgb('+rgb.join(',')+')');let f=faces[faces.length-1];f.vertexColours=vc;f.materialOverride=4}
  z=end;j++;
 }}
}
// Heavy oak transverse beams and small longitudinal ceiling battens.
for(let z=-9;z<13.5;z+=3.6){
 box(1300,6.32,z,24.8,.43,.38,'#5c4430');
 face([[1287.65,6.32,z-.2],[1312.35,6.32,z-.2],[1312.35,6.32,z+.2],[1287.65,6.32,z+.2]],'#735039');
}
for(let x=1289;x<1312;x+=2.1){box(x,6.59,shopZ,.14,.19,shopD,'#876649');face([[x-.08,6.59,shopN],[x+.08,6.59,shopN],[x+.08,6.59,shopS],[x-.08,6.59,shopS]],'#94704e')}
for(let side of [-1,1]){
 const x=1300+12.0*side;
 // Infilled panels, rails and exposed timber direction visible from the interior.
 for(let z=-7.6;z<13;z+=4.22){
  box(x-side*.19,1.22,z,.13,4.74,3.96,'#bb9d77');
  box(x-side*.29,3.63,z,.09,.14,4.06,'#6c4d34');
  box(x-side*.28,1.14,z,.11,.16,4.06,'#785739');
  box(x-side*.28,1.21,z-1.98,.12,4.75,.18,'#674b34');
  let w=x-side*.38;
  face([[w,3.76,z-1.87],[w,3.76,z-1.62],[w,5.85,z+1.57],[w,5.85,z+1.86]],'#79583c');
  face([[w,3.76,z+1.87],[w,3.76,z+1.62],[w,5.85,z-1.57],[w,5.85,z-1.86]],'#79583c');
 }
 box(x-side*.15,0,shopZ,.17,.17,shopD,'#472f25');
}
// Leaded display windows, carved door and warm panes at entrance.
for(let x of [1292.3,1307.7]){
 box(x,.40,13.22,6.4,4.75,.20,'#584235');
 box(x,1.12,13.08,5.75,3.40,.18,'#baa680');
 box(x,1.17,12.96,5.4,3.29,.11,'#728385');
 for(let j=-2;j<=2;j++)box(x+j*1.05,1.17,12.86,.085,3.26,.11,'#5b493a');
 for(let y of [1.19,2.26,3.34,4.42])box(x,y,12.86,5.6,.10,.11,'#5b493a');
 box(x,.28,12.91,6.13,.72,.21,'#745238');
}
box(1300,.08,13.06,2.92,4.65,.28,'#5d4230');box(1300,.18,12.89,2.68,4.25,.16,'#795637');
box(1300,2.25,12.77,2.28,1.85,.13,'#8b8c73');box(1300,2.31,12.68,.10,1.72,.10,'#624a33');
for(let y of [2.28,3.14,4.05])box(1300,y,12.68,2.28,.09,.10,'#624a33');
box(1300,.43,12.76,2.27,1.46,.11,'#916943');ball(1301.08,1.75,12.63,.11,'#d6ad62');
box(1300,4.70,13.00,3.56,.35,.35,'#67482f');
for(let x of [1294,1306])for(let z of [-3.8,5.8]){
 cyl(x,5.32,z,.032,1.30,'#463b2c',10);cyl(x,5.27,z,.17,.12,'#98743c',14);
 cyl(x,4.82,z,.38,.46,'#ba8e50',16,.18);cyl(x,4.77,z,.40,.055,'#d2a66a',16);
 const disk=[];for(let j=0;j<16;j++){let t=j*Math.PI/8;disk.push([x+.36*Math.cos(t),4.80,z+.36*Math.sin(t)])}face(disk,'#f6ddb0');
}
// Keep original display and payment paths; add only a return marker for the existing alley.
spot('yorkalley',1300,2.72,12.56,'','Back to the Shambles','返回约克古巷');
for(let x of [1291,1296,1304,1309])obstacles.push([x-2.27,x+2.27,-9.84,-8.24]);
for(let x of [1291,1296,1304,1309]){box(x,.8,-9.55,4.5,4.45,.42,'#755334');for(let y of [1.0,2.15,3.25,4.37]){box(x,y,-9.1,4.52,.12,.95,'#a37b49');for(let j=0;j<5;j++){let xx=x-1.65+j*.78;box(xx,y+.15,-8.72,.46,.48+(j%3)*.12,.34,['#594337','#4b6553','#8b4644','#c3a46d'][j%4]);box(xx,y+.46,-8.53,.23,.04,.03,'#d9b774')}}}
box(1300,0,-2,5.0,1.22,1.8,'#714c36');box(1300,1.23,-2,5.15,.16,1.9,'#a67b52');
// Original unbranded souvenir display: three angled velvet-lined trays,
// individually shaped wooden wands, and blank sample price cards. The counter
// and its collision footprint are unchanged. No film prop or branded design.
function wandDisplay(x,wood,grip,felting,variant){
 const y=1.40,z=-2.02,pt=(u,h,v)=>[x+u,y+h-v*.67,z+v];
 // Sloping rectangular tray with thickness, rear support and shallow rim.
 const corners=[[-.72,-.54],[.72,-.54],[.72,.54],[-.72,.54]];
 const lo=corners.map(([u,v])=>pt(u,.40,v)),hi=corners.map(([u,v])=>pt(u,.49,v));
 for(let i=0;i<4;i++)face([lo[i],lo[(i+1)%4],hi[(i+1)%4],hi[i]],'#755538');
 face(hi,'#d5b78a');
 const inside=[[-.64,-.46],[.64,-.46],[.64,.46],[-.64,.46]].map(([u,v])=>pt(u,.503,v));
 face(inside,felting);
 for(let i=0;i<4;i++)jointTube(hi[i],hi[(i+1)%4],.024,.024,'#b69664',6);
 box(x,1.395,-2.40,1.18,.47,.27,'#775439');
 // The handle and shaft rise above the felt and taper to a blunt small tip.
 const a=pt(-.55,.58,.23),b=pt(-.20,.58,.10),c=pt(.06,.58,-.015),e=pt(.54,.58,-.23);
 jointTube(a,b,.073,.059,grip,8);jointTube(b,c,.054,.042,wood,8);jointTube(c,e,.042,.014,wood,8);
 const at=t=>a.map((q,i)=>lerp(q,b[i],t));
 for(let t of [.14,.32,.50,.68])jointTube(at(t),at(t+.035),.078-.016*t,.075-.016*t,variant===1?'#cfb17a':shade(grip,.73),6);
 // Blank ivory sample label, no real product price or claim.
 const card=[[-.27,.38],[.27,.38],[.27,.49],[-.27,.49]].map(([u,v])=>pt(u,.526,v));
 face(card,'#f2e5c8');
}
wandDisplay(1298.45,'#be9470','#765032','#465b46',0);
wandDisplay(1300,'#af7e50','#46362c','#693e3d',1);
wandDisplay(1301.55,'#d3b180','#7d5635','#35484b',2);
// A shared teaching price, not an assertion about real shop stock or price.
plaque(1300,.94,-1.02,3.1,.28,'#4a624e','WOODEN WAND · DEMO £12',.15,'#f5e8c0');
for(let x of [1294,1306]){cyl(x,1.15,-6.5,.38,.75,'#374e55',12,.23);cyl(x,1.90,-6.5,.24,.10,'#a47e4d',12,.30)}
for(let x of [1294,1300,1306]){box(x,4.5,-6.0,.35,.62,.36,'#d2ac66');roof(x,5.12,-6,.55,.55,.22,'#5b4435')}
frontSign(1300,5.79,-9.6,'THE SHOP THAT MUST NOT BE NAMED',.36,'#ecce8a');
for(let j=0;j<10;j++){let x=1291+j*2;ball(x,5.20,-9.05,.13,'#ffcd7b');festiveLights.push([x,5.20,-9.05]);}
memoryLayer(()=>{for(let x of [1292.5,1307.5]){for(let j=0;j<6;j++){let a=j*Math.PI/3;ball(x+.38*Math.cos(a),3.85+.38*Math.sin(a),-8.98,.21,'#41664e');}ball(x,3.46,-8.89,.15,'#b63c43');}});
person(1303,-1.0,'#7b5148','#d1a075','shop');npc('shopping',1303,-1,'Shop staff','选择与付款');
spot('shopping',1300,2.5,-0.8,'🪄','Choose your wand','魔杖商店');spot('notebook',1295,2.7,-8.3,'','spell notebook','魔法笔记本',true);
spot('scarf',1306,2.7,-8.3,'','scarf','围巾',true);
// Mount the former floating menu on the original shopfront, where it belongs.
// Menu display is integrated into the tavern frontage above; avoid overlapping signs.
for(let x of [497.1,502.9]){box(x,2.20,-4.19,.16,.32,.18,'#4c3a30');box(x,2.23,-4.06,.12,.22,.09,'#e4c58c');roof(x,2.55,-4.13,.24,.25,.12,'#544237');}
spot('shopping',507,3.7,-3.8,'🪄','Wand shop','进入魔杖店');
// London West End theatre: angled corner, dark curved marquee, rows of art-deco windows.
const WEST_START=faces.length,WEST_SIGN=signs.length;
district(1400,'#8e918e');
// Original Shaftesbury Avenue-inspired paved frontage and roadway; no real road-layout claim.
box(1400,-.007,12,46,.022,22,'#59616a');
box(1400,.018,-2.0,46,.074,9.6,'#b2ab9c');
for(let row=0;row<9;row++)for(let x=1377.5+(row%2)*.5;x<1423;x+=1.0)
 box(x,.094,-6.55+row*1.05,.967,.012,1.015,['#afa99e','#bdb6a9','#a49e95','#b6afa4'][(Math.round(x*10)+row*7)%4]);
for(let x=1377.5;x<1423;x+=1.4)box(x,.05,2.92,1.36,.10,.24,'#a6a39b');
for(let x=1378;x<1422;x+=4.3)box(x,.018,11.0,1.9,.012,.11,'#b7b2a0');
box(1400,0,-11,12.7,8.9,8,'#474b4c');box(1400,2.7,-6.92,12.7,1.08,.24,'#142e52');frontSign(1400,3.24,-6.73,'SONDHEIM THEATRE',.40,'#f1d9a2');
for(let x=1395;x<=1405;x+=1.55){for(let y of [5.9,7.35]){box(x,y,-6.91,1.35,1.16,.1,'#455b6d');box(x,y+.10,-6.78,1.14,.97,.04,'#73909c');box(x,y+.57,-6.72,1.13,.055,.04,'#bec2b6')}}
let marquee=[[-6.6,-7],[-4.3,-6.42],[0,-6.12],[4.3,-6.42],[6.6,-7]];
for(let i=0;i<marquee.length-1;i++){let [a,z]=marquee[i],[b,Z]=marquee[i+1];face([[1400+a,3.9,z],[1400+b,3.9,Z],[1400+b,5.78,Z],[1400+a,5.78,z]],'#23416a');face([[1400+a,3.86,z+.07],[1400+b,3.86,Z+.07],[1400+b,3.62,Z+.07],[1400+a,3.62,z+.07]],'#ab4749')}
frontSign(1400,4.97,-5.99,'Les Misérables',.64,'#f2e4c6');frontSign(1400,4.25,-5.98,'WEST END MUSICAL',.23,'#e2cfad');
// Continuous canopy underside, warm edge lights and bronze metal window framing.
for(let i=0;i<marquee.length-1;i++){let [a,z]=marquee[i],[b,Z]=marquee[i+1];
 const A=1400+a,B=1400+b;
 face([[A,3.58,-7.02],[B,3.58,-7.02],[B,3.58,Z+.11],[A,3.58,z+.11]],'#d3b486');
 face([[A,5.78,-7.03],[B,5.78,-7.03],[B,5.78,Z],[A,5.78,z]],'#263446');
 face([[A,5.63,z+.018],[B,5.63,Z+.018],[B,5.77,Z+.018],[A,5.77,z+.018]],'#ac8954');
 for(let u=.09;u<1;u+=.12){const x=A+(B-A)*u,zz=z+(Z-z)*u;ball(x,3.59,zz+.06,.065,'#ffdda1',8);}
}
for(let x=1395;x<=1405;x+=1.55)for(let y of [5.9,7.35]){
 box(x,y-.085,-6.72,1.33,.095,.12,'#a49277');box(x,y+1.12,-6.73,1.33,.07,.10,'#a49277');
 box(x,y+.10,-6.70,.045,.97,.035,'#b7aa91');
}
for(let x of [1394.1,1398.25,1401.75,1405.8])box(x,.05,-6.72,.20,2.55,.28,'#b2976b');
for(let x of [1396.5,1400,1403.5]){box(x,.12,-6.91,2.2,2.5,.16,'#192b3b');box(x,.30,-6.76,1.9,2.06,.04,'#536675');box(x,1.3,-6.70,1.8,.075,.08,'#cfb16d')}
building(1388,-10,10,7.5,10.0,'#b5b2a2','#614a46','#ddceb5','#686964');building(1412,-10,10,7.6,10.8,'#996d5a','#405c57','#ccab89','#555b5c');
box(1406,.10,-3.6,2.4,2.5,1.4,'#303d50');plaque(1406,2.22,-2.83,2.2,.43,'#263c5b','BOX OFFICE',.25);
box(1406,.91,-2.84,1.90,1.20,.09,'#b0a37e');box(1406,1.025,-2.76,1.68,.98,.035,'#435665');
box(1406,1.62,-2.72,1.68,.05,.045,'#e5ba76');box(1406,.95,-2.63,2.12,.13,.38,'#c2a56d');
box(1406,2.60,-3.60,2.52,.13,1.52,'#b39765');obstacles.push([1404.75,1407.25,-4.36,-2.44]);
const WEST_END_FACES=faces.length;
for(let i=WEST_START;i<WEST_END_FACES;i++)faces[i].theatreLegacy=true;
for(let i=WEST_SIGN;i<signs.length;i++)signs[i].theatreLegacy=true;
person(1404,-1,'#374e64','#cca173','hotel');npc('theatre',1404,-1,'Theatre usher','剧院引导员');
spot('theatre',1400,4.15,-5.8,'🎭','Les Misérables','伦敦西区音乐剧');spot('boxoffice',1406,2.9,-2.7,'','box office','售票处',true);

// Photo-reference additions: York alley, Round Reading Room, and Speedy's-inspired cafe.
district(1500,'#a29a86');cobbles(1500,-14,18,8,['#9d9789','#b6ae9d','#b0aa9c','#837e75']);
for(const d of [-1,1]){
  const x=1500+d*5.5;
  // Distinct authored building bays on the same continuous footprint. Old
  // lower masonry is mixed brick and muted sandstone; the jettied plaster
  // panels carry subtly varied limewash, rather than one uniform corridor.
  const spans=[[-15,-9.3],[-9.3,-3.6],[-3.6,2.35],[2.35,7.9],[7.9,13]];
  const masonry=d===1?['#806655','#90745d','#68594b','#816b55','#8f795e']:['#9e8a6d','#88725b','#a38d73','#826d57','#a99478'];
  const limewash=d===1?['#d2c3a7','#e2d3b9','#c4b69b','#e6d7bb','#d1c1a2']:['#e7d8b8','#cbbda2','#e9dcc4','#d6c9ac','#e0d0af'];
  spans.forEach(([lo,hi],i)=>{
   box(x,0,(lo+hi)/2,6.5,7.6,hi-lo,masonry[i]);
   const u=Math.max(lo,-14.9),v=Math.min(hi,12.9);
   box(x-d*.5,3.4,(u+v)/2,6.35,3.6,v-u,limewash[i]);
   // Exposed joist ends and shaped timber brackets underneath the jetty.
   // Above the walking envelope; no new collision or invisible obstruction.
   const wall=1500+d*2.25,outer=wall-d*.51;
   for(const z of [lo+.33,hi-.32]){
    const poly=[[wall,2.87],[wall,3.42],[outer,3.42],[outer,3.30],[wall-d*.29,3.16],[wall-d*.11,2.87]];
    const p=(i,depth)=>[poly[i][0],poly[i][1],z+depth],n=poly.length;
    for(let j=1;j<n-1;j++){face([p(0,-.083),p(j,-.083),p(j+1,-.083)],'#594435');face([p(0,.083),p(j+1,.083),p(j,.083)],'#72573d')}
    for(let j=0;j<n;j++)face([p(j,-.083),p((j+1)%n,-.083),p((j+1)%n,.083),p(j,.083)],j===2?'#9d7951':'#4b392d');
   }
  });
  for(let y=.3;y<7.5;y+=.38){box(x-d*3.28,y,-1,.04,.025,28,d===1?'#a28c73':'#b8a184');for(let z=-14.4+(Math.round(y*100)%2)*.46;z<12.6;z+=.92)box(x-d*3.29,y,z,.037,.31,.025,d===1?'#aa9479':'#b7a388')}
  // Overhanging upper timber-framed facade, casement windows and side beams.
  for(let z=-14;z<=12;z+=1.65){box(x-d*3.72,3.4,z,.16,3.63,.15,'#4f4034');
    box(x-d*3.77,4.2,z+.7,.05,1.75,.85,'#354a48');box(x-d*3.80,4.25,z+.7,.05,1.64,.06,'#b2a28b');box(x-d*3.84,5.04,z+.7,.05,.055,.84,'#b2a28b')}
  for(let yy of [3.45,6.95])box(x-d*3.7,yy,-1,.15,.2,28,'#473e33');
  for(let z of [-10,-4,2,8]){box(x-d*3.55,0,z,.13,3.57,.14,'#433c33');}
  for(let z of [-9,-1,7]){box(x-d*2.94,0,z,1.05,2.45,1.82,'#46574c')}
}
// Shambles-inspired shopfronts: modern small-paned windows and surviving
// timber shelf tradition. Original geometry, not a recreation of any real shop.
for(const d of [-1,1]){
 const wall=1500+d*2.25,faceX=wall-d*.13,wood=d===-1?'#6d5140':'#46574b';
 for(let z of [-6.1,3.7,9.35]){
  box(faceX,.45,z,.26,2.19,1.92,wood);
  box(faceX-d*.15,.79,z,.07,1.59,1.57,'#253f43');
  for(let a of [-.50,0,.50])for(let b of [1.02,1.53,2.04]){
   box(faceX-d*.20,b,z+a,.035,.39,.435,(a===0&&b===1.53)?'#bfa479':'#72817e');
   if(b===2.04)box(faceX-d*.222,b+.10,z+a+.07,.012,.035,.29,'#c8d0bc');
  }
  for(let q of [-.75,-.25,.25,.75])box(faceX-d*.235,.78,z+q,.065,1.67,.053,wood);
  for(let y of [.81,1.29,1.80,2.30])box(faceX-d*.235,y,z,.065,.053,1.57,wood);
  // Shelves support the windows and remain part of the walking collision.
  box(wall-d*.28,.64,z,.60,.13,2.0,'#9b805a');
  for(let q of [-.72,.72]){
   box(wall-d*.23,.46,z+q,.21,.20,.13,'#674d39');
   ribbon([wall-d*.36,.60,z+q],[wall-d*.10,.37,z+q],.085,'#71563e');
  }
  const inner=wall-d*.58;
  obstacles.push([Math.min(wall,inner),Math.max(wall,inner),z-1.01,z+1.01]);
  box(faceX-d*.08,2.57,z,.22,.18,2.03,'#594637');
 }
 for(let z of [-9,-1,7]){
  // Panelled street doors; existing door leaf remains the substrate.
  const door=wall-d*.27;
  for(let y of [.15,2.37])box(door,y,z,.095,.14,1.62,wood);
  for(let q of [-.78,.78])box(door,.15,z+q,.095,2.26,.10,wood);
  for(let y of [.53,1.31])for(let q of [-.39,.39])box(door-d*.065,y,z+q,.065,.56,.62,'#53685d');
  box(door-d*.11,1.12,z+.60,.08,.10,.11,'#bea371');
 }
 // Diagonal braces make the upper rendered panels read as timber framing.
 for(let z of [-12.4,-6.5,-.6,5.3]){
  const x=wall-d*.41;
  ribbon([x,3.56,z],[x,5.4,z+.74],.13,'#564333');
  ribbon([x,3.56,z+1.48],[x,5.4,z+.74],.13,'#564333');
 }
}
// Original projecting shop signs; supports fixed to the timber wall, lettering
// follows the learner's existing route (wand shop left, tavern right).
// Names are generic teaching props, not replicas or real shop identification.
{
 const ink='#f3e6bf',brass='#ad9164',metal='#403d35';
 function signBoard(side,z,colour,title,kind){
  const wall=1500+side*2.19,x=1500+side*1.53,w=1.31,y=3.37;
  // Forged bracket and angled strut, above the walking envelope.
  box(wall,3.69,z,.14,.72,.125,metal);
  box((wall+x)/2,4.21,z,Math.abs(wall-x)+w*.56,.105,.11,metal);
  ribbon([wall,3.75,z],[x,4.21,z],.09,metal);
  for(let dx of [-.40,.40]){box(x+dx,4.12,z,.046,.17,.05,metal);box(x+dx,4.03,z,.075,.07,.08,brass)}
  // Shallow solid timber with clipped corners and inset panel.
  const outline=[[-.57,0],[.57,0],[.655,.10],[.655,.62],[.57,.72],[-.57,.72],[-.655,.62],[-.655,.10]];
  const panel=(coords,depth)=>coords.map(([a,b])=>[x+a,y+b,z+depth]);
  const a=panel(outline,-.07),b=panel(outline,.075);
  for(let i=0;i<a.length;i++){let j=(i+1)%a.length;face([a[i],a[j],b[j],b[i]],'#604d37')}
  face(a,colour);face(b,brass);
  const inner=outline.map(([a,b])=>[a*.91,.36+(b-.36)*.83]);face(panel(inner,.083),colour);
  // Simple original pictograms are meshes and remain visible without text.
  if(kind==='wand'){
    ribbon([x-.17,y+.42,z+.09],[x+.15,y+.63,z+.09],.035,ink);
    for(const [dx,dy] of [[.17,.635],[-.15,.60],[.24,.48]]){
      ribbon([x+dx-.035,y+dy,z+.09],[x+dx+.035,y+dy,z+.09],.014,ink);
      ribbon([x+dx,y+dy-.035,z+.09],[x+dx,y+dy+.035,z+.09],.014,ink);
    }
  }else{
    const cup=[[-.16,.61],[-.12,.43],[.11,.43],[.16,.61]];
    face(panel(cup,.095),ink);box(x, y+.40,z+.09,.38,.027,.025,ink);
    for(let i=0;i<6;i++){const a=i*.34-.85,b=(i+1)*.34-.85;ribbon([x+.15+.08*Math.cos(a),y+.525+.075*Math.sin(a),z+.095],[x+.15+.08*Math.cos(b),y+.525+.075*Math.sin(b),z+.095],.025,ink);}
  }
  frontSign(x,y+.207,z+.105,title,.165,ink);signs[signs.length-1].yorkWayfinding=true;
 }
 signBoard(-1,.45,'#35564b','WAND SHOP','wand');
 signBoard(1,-.10,'#724b38','TAVERN','tavern');
}
// stone alley lantern, cathedral-like gateway and medieval street depth
box(1500,0,-15,6.4,7,1.4,'#a09279');gothicWindow(1500,.4,-14.2,3.25,5.4,'#c7b699','#566259');
for(let z of [-7,1,9]){for(let x of [1497.9,1502.1]){box(x,3.18,z,.29,.10,.11,'#48433b');box(x,2.8,z,.31,.38,.28,'#e7bc65');roof(x,3.18,z,.45,.45,.18,'#514639')}}
// Winter study edition: overhead warm fairy lights, wreaths and evergreen garlands.
memoryLayer(()=>{for(let z of [-8,-1,6]){
 for(let j=0;j<17;j++){let x=1498.25+j*.22,y=4.55-.30*Math.sin(j/16*Math.PI);ball(x,y,z,.055,j%4===0?'#c34c48':'#ffdb91');festiveLights.push([x,y,z]);}
 for(const d of [-1,1]){let xx=1500+d*1.97;for(let j=0;j<8;j++){let a=j*Math.PI/4;ball(xx,2.3+.32*Math.sin(a),z+.32*Math.cos(a),.18,'#3f654c');}ball(xx-d*.09,2.0,z,.12,'#c34c48');}
}
plaque(1500,5.7,-13.99,4.9,.48,'#243e39','CHRISTMAS IN YORK',.25);});
spot('christmas',1500,3.5,-7,'🎄','Christmas lantern trail','圣诞魔法彩蛋');
// Reference-derived details: the York photograph shows overhung timber frames and narrow old brick walls.
for(let z of [-11,-5,1,7]){for(const d of [-1,1]){
 const x=1500+d*2.13;
 box(x,.1,z,.08,3.35,.08,'#3b3b35');
 box(x,3.28,z,.19,.18,.19,'#4b453c');
 box(x-d*.11,3.58,z+.7,.22,2.1,1.04,'#5c5044');
 box(x-d*.25,3.77,z+.7,.045,1.6,.84,'#485b59');
 for(let j of [-.24,.24])box(x-d*.29,3.84,z+.7+j,.055,1.45,.035,'#bbad91');
 box(x-d*.29,4.40,z+.7,.035,.05,.82,'#bbad91');
 box(x-d*.29,3.59,z+.7,.09,.13,1.13,'#ab9475');
}}
for(const d of [-1,1])for(let z=-12;z<=9;z+=3.2){let x=1500+d*1.97;box(x,6.75,z,.28,.17,3.2,'#443c35');}

// Optional English folklore object: original teaching prop, not a claim about a particular York shop.
const YORK_FOLKLORE={x:1501.92,y:3.02,z:6.56};
{
 const {x,y,z}=YORK_FOLKLORE;
 box(x+.15,y+.36,z-.09,.48,.09,.10,'#514435'); // bracket meets the right-hand exterior wall
 box(x,y-.41,z-.07,.79,.81,.09,'#bea581');
 for(let j=-3;j<=3;j++)box(x+j*.10,y-.38,z-.012,.017,.75,.008,'#9b7759');
 const r=.325,ri=.235,n=24,lo=.86*Math.PI,hi=2.14*Math.PI;
 const pt=(a,k,h)=>[x+k*Math.cos(a),y+k*Math.sin(a),z+h];
 for(let j=0;j<n;j++){let a=lo+(hi-lo)*j/n,b=lo+(hi-lo)*(j+1)/n;
  const a0=pt(a,r,.035),a1=pt(a,ri,.035),b0=pt(b,r,.035),b1=pt(b,ri,.035),a2=pt(a,r,.095),a3=pt(a,ri,.095),b2=pt(b,r,.095),b3=pt(b,ri,.095);
  face([a2,b2,b3,a3],['#555b5e','#5f6566','#51595e'][j%3]);face([a0,b0,b2,a2],'#303638');face([a1,a3,b3,b1],'#3c4244');face([a0,a1,b1,b0],'#353b3c');
  if(j===0)face([a0,a2,a3,a1],'#5e6263');if(j===n-1)face([b0,b1,b3,b2],'#4e5355');
  if([3,6,9,15,18,21].includes(j)){const t=(a+b)/2,u=pt(t,(r+ri)/2,.103);box(u[0],u[1]-.019,u[2],.038,.038,.012,'#a1a6a4');}
 }
 spot('folklore-horseshoe',x,y,z+.11,'','Look closer','观察历史小物件',true);
}
obstacles.push([1500.66,1501.34,-3.84,-3.16]);person(1501.0,-3.5,'#625345','#c1a075','shop');npc('yorkalley',1501.0,-3.5,'Street guide','魔法小巷问路');
spot('shopping',1498.4,-0+2.6,1,'🪄','Wand shop','进去购物');spot('restaurant',1501.7,2.25,-1.4,'🍽️','Tavern','去吃午餐');spot('yorkalley',1500,4.15,-11,'✨','Explore the Shambles','约克古巷');spot('yorkmarket',1500,2.20,-10.5,'','Shambles Market','走到约克集市');
// Circular Reading Room: azure radial dome cells, fine gold outlines, annular shelves.
district(1600,'#d3c5a7');const domeR=10.8, N=36, laylightRadius=2.25, domeExtent=Math.acos(laylightRadius/domeR), laylightY=9+6.8*Math.sin(domeExtent);
for(let i=0;i<N;i++){let a=i*2*Math.PI/N,b=(i+1)*2*Math.PI/N;let pt=(ang,r,y)=>[1600+r*Math.cos(ang),y,r*Math.sin(ang)];
 // Curved walnut library joinery. Continuous backing closes the former
 // bright seam at the mezzanine, and radial pilasters separate the bays.
 for(let y of [0,3.0]){
  face([pt(a,10,y),pt(b,10,y),pt(b,10,y+3.02),pt(a,10,y+3.02)],'#47392f');
  const panelA=a+.006,panelB=b-.006;
  for(let sh=.5;sh<2.6;sh+=.5){
   face([pt(panelA,9.91,y+sh),pt(panelB,9.91,y+sh),pt(panelB,9.91,y+sh+.075),pt(panelA,9.91,y+sh+.075)],'#ab8155');
   face([pt(panelA,9.88,y+sh+.075),pt(panelB,9.88,y+sh+.075),pt(panelB,9.73,y+sh+.075),pt(panelA,9.73,y+sh+.075)],'#c09b72');
   // Distinct, slightly irregular book sizes rather than a tiled strip.
   // No book titles, photographs or scanned textures are used.
   const row=Math.round(sh*2),count=7,span=(panelB-panelA)/count;
   for(let j=0;j<count;j++){
    const seed=(i*43+row*29+j*17+Math.round(y)*13)%97;
    const q=panelA+j*span+span*(.05+(seed%3)*.02),rr=q+span*(.72+(seed%5)*.033);
    const by=y+sh+.083,top=by+.21+(seed%11)*.017,br=9.76-(seed%3)*.018;
    const colours=['#784e40','#385351','#324a58','#59624b','#9b815f','#776048','#885c4d','#65737b'];
    const bookCol=colours[seed%colours.length];
    face([pt(q,br,by),pt(rr,br,by),pt(rr,br,top),pt(q,br,top)],bookCol);
    if(seed%3===0){
     let end=top-.041;face([pt(q+.001,br-.007,end-.017),pt(rr-.001,br-.007,end-.017),pt(rr-.001,br-.007,end),pt(q+.001,br-.007,end)],'#be9b5e');
    }
   }
  }
  face([pt(a-.004,9.66,y+.14),pt(a+.004,9.66,y+.14),pt(a+.004,9.66,y+2.65),pt(a-.004,9.66,y+2.65)],'#a77d52');
  face([pt(a,9.80,y+.15),pt(b,9.80,y+.15),pt(b,9.80,y+.24),pt(a,9.80,y+.24)],'#90643f');
 }
 for(const [bottom,top,col,rad] of [[2.68,2.86,'#805737',9.76],[2.86,2.94,'#c39a62',9.67],[2.94,3.05,'#66482f',9.64],[3.05,3.14,'#a87e50',9.70],[5.78,5.91,'#c9a06a',9.73]]){
  face([pt(a,rad,bottom),pt(b,rad,bottom),pt(b,rad,top),pt(a,rad,top)],col);
 }
 face([pt(a,10.08,5.9),pt(b,10.08,5.9),pt(b,10.08,9.2),pt(a,10.08,9.2)],'#e7dcc7');
 face([pt(a+.035,9.98,6.24),pt(b-.035,9.98,6.24),pt(b-.035,9.98,8.8),pt((a+b)/2,9.98,9.2),pt(a+.035,9.98,8.8)],'#9dbcc8');
 // Each high window retains its blue glass and gains a column and sill in the existing stone palette.
 let wa=a+.035,wb=b-.035,wm=(a+b)/2;
 face([pt(wa,9.955,6.20),pt(wb,9.955,6.20),pt(wb,9.955,6.33),pt(wa,9.955,6.33)],'#ddca9a');
 face([pt(wm-.006,9.94,6.30),pt(wm+.006,9.94,6.30),pt(wm+.006,9.94,8.85),pt(wm-.006,9.94,8.85)],'#e0d8be');
 for(let angle of [wa,wb])face([pt(angle-.004,9.92,6.3),pt(angle+.004,9.92,6.3),pt(angle+.004,9.92,8.76),pt(angle-.004,9.92,8.76)],'#d0bd8e');
 for(let k=0;k<7;k++){let p=k/7*domeExtent,q=(k+1)/7*domeExtent,r=domeR*Math.cos(p),R=domeR*Math.cos(q),y=9+6.8*Math.sin(p),Y=9+6.8*Math.sin(q);
 face([pt(a,r,y),pt(b,r,y),pt(b,R,Y),pt(a,R,Y)],i%2?'#819cac':'#98adba');
 face([pt(a,r-.019,y),pt(a+.019,r-.019,y),pt(a+.019,R-.019,Y),pt(a,R-.019,Y)],'#dfc89b');
 if(k===0||k===2||k===4||k===6){
  // Slightly raised transverse mouldings add visual rhythm without textures.
  face([pt(a,r-.043,y-.033),pt(b,r-.043,y-.033),pt(b,r-.083,y+.028),pt(a,r-.083,y+.028)],k===6?'#e1c98a':'#c7ad79');
 }}
}
// Historic central glazed lantern/laylight: original 20-sector interpretation,
// not a measured survey. Pale glazing, radial bronze bars and warm inner rim.
// The outer dome terminates into the circular ring rather than a pinched apex.
{
 const P=(a,r,y)=>[1600+r*Math.cos(a),y,r*Math.sin(a)];
 for(let i=0;i<36;i++){
  const a=i*Math.PI/18,b=(i+1)*Math.PI/18;
  face([P(a,laylightRadius,laylightY),P(b,laylightRadius,laylightY),P(b,2.03,laylightY-.12),P(a,2.03,laylightY-.12)],'#c4a878');
  face([P(a,2.03,laylightY-.12),P(b,2.03,laylightY-.12),P(b,1.90,laylightY-.05),P(a,1.90,laylightY-.05)],'#f3ddab');
 }
 for(let i=0;i<20;i++){
  const a=i*Math.PI/10,b=(i+1)*Math.PI/10,y=laylightY-.035;
  face([P(a,1.98,y),P(b,1.98,y),P(b,1.12,y+.012),P(a,1.12,y+.012)],i%2?'#c9e2dc':'#e2ece1');
  face([P(a,1.12,y+.012),P(b,1.12,y+.012),P(b,.28,y+.025),P(a,.28,y+.025)],i%2?'#dcece7':'#e8f1df');
  face([P(a-.011,1.98,y-.026),P(a+.011,1.98,y-.026),P(a+.025,.28,y-.001),P(a-.025,.28,y-.001)],'#ac986d');
  face([P(a,1.16,y-.025),P(b,1.16,y-.025),P(b,1.10,y-.025),P(a,1.10,y-.025)],'#a78a53');
  face([P(a,.29,y-.018),P(b,.29,y-.018),P(b,.22,y-.018),P(a,.22,y-.018)],'#ad8e58');
  face([P(a,.22,y-.005),P(b,.22,y-.005),P(0,0,y-.005)],'#f8ebbf');
 }
}
// Original radial reading desks, carpet ring and joinery; preserve clear walking aisles.
for(let i=0;i<72;i++){let a=i*Math.PI/36,b=(i+1)*Math.PI/36,pt=(ang,r,y)=>[1600+r*Math.cos(ang),y,r*Math.sin(ang)];
 face([pt(a,2.05,.009),pt(b,2.05,.009),pt(b,8.75,.009),pt(a,8.75,.009)],i%9===0?'#b7a086':'#c0ad95');
 for(let [r,R,col] of [[2.2,2.28,'#8e735e'],[7.9,8.0,'#8e735e'],[8.36,8.44,'#a78b6d']])
  face([pt(a,r,.016),pt(b,r,.016),pt(b,R,.016),pt(a,R,.016)],col);
}
cyl(1600,0,0,1.7,.8,'#8e6746',48);cyl(1600,.12,0,1.76,.10,'#a5815c',48);cyl(1600,.80,0,1.85,.16,'#b08b62',48);
for(let i=0;i<24;i++){let a=i*Math.PI/12;box(1600+1.72*Math.cos(a),.20,1.72*Math.sin(a),.045,.57,.095,'#bd9870',a);}
// Eight original study desks with actual joinery, leather writing mats,
// tucked chairs, open paper books and warm green-shade lamps. Each object
// follows the same radial placement and uses native geometry only.
function readingFurniture(x,z,a,centre=false){
 const pt=(u,y,v)=>[x+u*Math.cos(a)-v*Math.sin(a),y,z+u*Math.sin(a)+v*Math.cos(a)];
 const part=(u,y,v,w,h,d,c)=>{const [xx,,zz]=pt(u,y,v);box(xx,y,zz,w,h,d,c,a)};
 const madeCyl=(u,y,v,r,h,c,n=12,r2=r)=>{const [xx,,zz]=pt(u,y,v);cyl(xx,y,zz,r,h,c,n,r2)};
 const book=(u,y,v)=>{
  part(u,y,v,.72,.028,.46,'#60483b');
  // Folded pages catch light; tiny marks are abstract ruled lines, not text.
  for(const dir of [-1,1]){
   const p=pt(u,y+.059,v-.218),q=pt(u,y+.059,v+.218),r=pt(u+dir*.335,y+.036,v+.218),t=pt(u+dir*.335,y+.036,v-.218);
   face([p,q,r,t],dir>0?'#eadbb1':'#f5e8c8');
   for(let k=0;k<5;k++){const vv=v-.155+k*.067,ua=u+dir*.055,ub=u+dir*(k===4?.19:.285);
    const h=uu=>y+.061-.023*Math.abs(uu-u)/.335;
    face([pt(ua,h(ua),vv),pt(ub,h(ub),vv),pt(ub,h(ub),vv+.008),pt(ua,h(ua),vv+.008)],'#9c8b73');
   }
  }
  part(u,y+.057,v-.03,.017,.006,.43,'#ad9066');
 };
 const lamp=(u,y,v)=>{
  madeCyl(u,y,v,.16,.036,'#8e7039',16);
  madeCyl(u,y+.036,v,.11,.028,'#b89a54',12);
  madeCyl(u-.035,y+.06,v,.025,.34,'#bba368',10);
  part(u,y+.37,v,.46,.028,.042,'#ae9256');
  // Curved enamel shade, visible warm underside, brass rolled rim.
  const profile=[[-.16,.036],[-.13,.135],[-.073,.178],[.073,.178],[.13,.135],[.16,.036]];
  for(let i=0;i<profile.length-1;i++){
   const [v0,h0]=profile[i],[v1,h1]=profile[i+1],col=['#315a48','#426e55','#638c68','#426e55','#315a48'][i];
   face([pt(u-.225,y+.37+h0,v+v0),pt(u+.225,y+.37+h0,v+v0),pt(u+.225,y+.37+h1,v+v1),pt(u-.225,y+.37+h1,v+v1)],col);
  }
  for(const side of [-1,1]){const poly=profile.map(([vv,h])=>pt(u+side*.225,y+.37+h,v+vv));face(poly,'#365a48')}
  face([pt(u-.22,y+.407,v-.158),pt(u+.22,y+.407,v-.158),pt(u+.22,y+.407,v+.158),pt(u-.22,y+.407,v+.158)],'#f3d98e');
  for(const vv of [-.16,.16])part(u,y+.391,v+vv,.46,.022,.023,'#b4a16c');
 };
 if(centre){book(-.48,.965,.02);lamp(.48,.965,.14);part(-.40,.97,-.49,.47,.055,.30,'#704839');return}
 // Slender legs and apron keep sightlines open rather than the old solid box.
 for(const u of [-.84,.84])for(const v of [-.43,.43]){
  part(u,.02,v,.16,.12,.16,'#66452f');part(u,.13,v,.105,.62,.105,'#805a3f');
  part(u,.65,v,.145,.10,.145,'#a27a4e');
 }
 for(const v of [-.5,.5]){part(0,.67,v,1.86,.15,.105,'#855a3e');part(0,.73,v,1.70,.033,.113,'#b18c60')}
 for(const u of [-.87,.87]){part(u,.67,0,.11,.15,.95,'#765239');part(u,.15,0,.085,.045,.88,'#98704b')}
 part(0,.82,0,2.06,.07,1.21,'#8d633f');part(0,.89,0,2.11,.05,1.26,'#b88b55');
 for(const v of [-.49,.49])part(0,.941,v,1.87,.005,.018,'#67482f');
 part(-.25,.942,0,1.15,.013,.86,'#435d50');
 for(const v of [-.40,.40])part(-.25,.955,v,1.07,.005,.018,'#899473');
 book(-.26,.958,-.035);lamp(.64,.945,0);
 // A chair at each side. Its compact footprint is matched by canWalk.
 for(const side of [-1,1]){
  const v=side*.89;
  for(const u of [-.23,.23])for(const vv of [-.18,.18])part(u,0,v+vv,.067,.47,.067,'#755437');
  part(0,.43,v,.55,.09,.50,'#93683e');
  part(0,.52,v,.49,.052,.43,'#4f6353');
  const backV=v+side*.226;
  for(const u of [-.23,.23])part(u,.48,backV,.071,.56,.065,'#896340');
  part(0,.93,backV,.52,.095,.084,'#ad8052');
  for(const u of [-.14,0,.14])part(u,.55,backV,.053,.38,.047,'#8c633f');
 }
}
for(let i=0;i<8;i++){const a=i*Math.PI/4;readingFurniture(1600+5.35*Math.cos(a),5.35*Math.sin(a),a);}
readingFurniture(1600,0,0,true);
person(1602.05,-1.7,'#547166','#b59069','museum');npc('readingroom',1602.05,-1.7,'Reading Room guide','阅览室向导');
spot('readingroom',1600,4,-3,'📚','Round Reading Room','圆形阅览室');spot('bookshelf',1593,2.1,-4,'','bookshelf','书架',true);spot('dome',1600,10,-4,'','dome','穹顶',true);
// Baker Street literary landmark: original stylised bronze detective.
 // Deliberately not a reproduction of the real public sculpture or an actor:
 // the figure is studying a notebook through a magnifier, in an authored pose.
{
 const x=196.8,z=3.5,bronze='#6c725d',deep='#454b40',mid='#5a6251',light='#898b68';
 const V=(u,y,v)=>[x+u,y,z+v];
 const ring=(rows,n=12)=>{
  const R=rows.map(([y,u,v,rx,rz])=>Array.from({length:n},(_,j)=>V(u+rx*Math.cos(j*2*Math.PI/n),y,v+rz*Math.sin(j*2*Math.PI/n))));
  for(let i=0;i<R.length-1;i++)for(let j=0;j<n;j++){let k=(j+1)%n;face([R[i][j],R[i][k],R[i+1][k],R[i+1][j]],shade(bronze,.81+.17*Math.sin(j*2*Math.PI/n)+.06*(i%2)))}
  face(R.at(-1),mid);
 };
 const limb=(a,b,r,R,c=mid)=>jointTube(V(...a),V(...b),r,R,c,10);
 // Original layered stone base, recessed panels and bronze footing.
 box(x,0,z,1.92,.14,1.62,'#383c39');box(x,.14,z,1.75,.09,1.49,'#535950');
 box(x,.23,z,1.63,.40,1.40,'#414842');box(x,.63,z,1.90,.085,1.58,'#686b5e');
 box(x,.715,z,1.70,.155,1.37,'#55594e');
 for(const dx of [-.63,.63])box(x+dx,.28,z+.71,.045,.30,.035,'#77796a');
 // Boots and bent trousers. The entire sculpture stays on the existing slab.
 for(const [u,v] of [[-.24,.12],[.24,-.09]]){
  ellipsoid(x+u,.965,z+v+.105,.165,.105,.265,deep,10,5);
  limb([u,.99,v],[u*.83,1.50,v-.035],.13,.126);
  limb([u*.83,1.50,v-.035],[u*.69,2.04,0],.126,.155);
  limb([u,.99,v+.08],[u*.83,1.50,v+.058],.025,.021,light);
 }
 // Fitted long coat with alternating folds, broad shoulders, narrow collar.
 ring([[1.43,0,0,.40,.27],[1.68,0,0,.36,.245],[2.05,0,0,.30,.23],[2.34,0,0,.34,.22],[2.67,0,0,.42,.225],[2.79,0,0,.23,.165],[2.83,0,0,.115,.10]]);
 // Coat front seams and two asymmetric lapels cast shallow sculpted shadows.
 face([V(-.24,2.69,.16),V(-.05,2.46,.261),V(-.18,2.09,.235),V(-.34,2.51,.18)],deep);
 face([V(.19,2.71,.174),V(.06,2.46,.259),V(.13,2.17,.236),V(.32,2.56,.18)],light);
 for(let i=0;i<4;i++)ellipsoid(x+.033,2.39-i*.17,z+.235,.025,.023,.019,light,7,4);
 // A short pleated cape wraps the back and shoulders, opens at the front.
 const n=14;
 const layers=[Array.from({length:n+1},(_,i)=>{let t=(.18+i/n*1.64)*Math.PI;return V(.22*Math.sin(t),2.78,.17*Math.cos(t))}),Array.from({length:n+1},(_,i)=>{let t=(.18+i/n*1.64)*Math.PI;return V(.51*Math.sin(t),2.56,.30*Math.cos(t))}),Array.from({length:n+1},(_,i)=>{let t=(.18+i/n*1.64)*Math.PI;return V((.46+.035*Math.sin(i*2))*Math.sin(t),2.16+.055*Math.cos(i*2),(.30+.026*Math.sin(i*2))*Math.cos(t))})];
 for(let j=0;j<n;j++)for(let k=0;k<2;k++)face([layers[k][j],layers[k][j+1],layers[k+1][j+1],layers[k+1][j]],shade(mid,.81+.23*(j%2)));
 // The left hand supports a little open field notebook; the right holds the
 // original circular magnifier above it. No weapon, pipe or actor likeness.
 limb([-.38,2.58,0],[-.52,2.27,.08],.117,.093);
 limb([-.52,2.27,.08],[-.33,2.22,.40],.094,.075);
 ellipsoid(x-.32,2.22,z+.43,.095,.065,.093,light,9,5);
 box(x-.20,2.24,z+.44,.39,.043,.27,deep,.15);
 face([V(-.40,2.286,.32),V(-.20,2.313,.32),V(-.20,2.288,.56),V(-.39,2.268,.56)],light);
 face([V(-.20,2.313,.32),V(.01,2.273,.36),V(.01,2.260,.57),V(-.20,2.288,.56)],'#81846b');
 limb([.38,2.58,.01],[.52,2.29,.06],.104,.089);
 limb([.52,2.29,.06],[.30,2.51,.38],.089,.072);
 ellipsoid(x+.30,2.51,z+.40,.085,.082,.078,light,9,5);
 limb([.30,2.54,.40],[.22,2.69,.42],.031,.025,deep);
 for(let i=0;i<16;i++){let a=i*Math.PI/8,b=(i+1)*Math.PI/8;limb([.22+.13*Math.cos(a),2.80+.13*Math.sin(a),.43],[.22+.13*Math.cos(b),2.80+.13*Math.sin(b),.43],.018,.018,light);}
 // Tilted simplified face and cap, with separate nose, ears and brim.
 limb([0,2.78,0],[-.015,2.94,.027],.109,.106,light);
 ellipsoid(x-.015,3.025,z+.025,.174,.218,.161,bronze,14,7);
 ellipsoid(x-.045,3.015,z+.173,.057,.069,.058,light,8,5);
 for(let u of [-.177,.15])ellipsoid(x+u,3.03,z+.01,.027,.055,.042,mid,8,4);
 ellipsoid(x-.015,3.19,z+.025,.212,.136,.188,mid,14,6);
 ellipsoid(x-.015,3.147,z+.156,.235,.028,.155,deep,12,4);
 ellipsoid(x-.015,3.149,z-.116,.204,.026,.110,deep,12,4);
 // Fine cap seam and cuff details, stylized patina rather than texture.
 limb([-.015,3.31,-.03],[-.015,3.28,.15],.012,.011,light,6);
 for(const [u,y,v] of [[-.35,2.225,.39],[.33,2.49,.34]])ellipsoid(x+u,y,z+v,.088,.025,.080,deep,9,4);
 plaque(x,.27,z+.825,1.54,.30,'#4a5450','THE GREAT DETECTIVE',.112,'#eadabd');
 // Collision matches the actual stone footprint (was missing in the old model).
 obstacles.push([195.84,197.76,2.69,4.31]);
}
spot('statue',196.8,3.75,3.5,'','detective statue','侦探雕像',true);
// Cafe micro-scene based on the maroon awning and black Georgian door, no copied graffiti.
district(1700,'#a5a398');
// North Gower Street-inspired original pavement and carriageway, with a continuous walking surface.
box(1700,-.008,8.6,46,.025,17.7,'#656b6b');
box(1700,.025,-2.1,46,.075,6.7,'#b9b2a1');
for(let row=0;row<6;row++)for(let x=1677.5+(row%2)*.55;x<1723;x+=1.1)
 box(x,.102,-5.25+row*1.10,1.065,.012,1.065,['#b8b3a6','#c2bbac','#aba89d','#b9b6ad'][(Math.round(x*10)+row*7)%4]);
for(let x=1677.5;x<1723;x+=1.55)box(x,.064,1.30,1.50,.09,.22,'#a9a59a');
for(let x=1678;x<1723;x+=4.0)box(x,.022,8.6,1.7,.012,.11,'#d1cbbb');
{const offset=faces.length;building(1700,-9,10,7,9.4,'#9f998c','#39423b','#e0d1b8','#626661');const shell=faces.splice(offset);for(const f of shell){if(!f.v.every(p=>p[1]<2.87&&p[2]>-5.52))faces.push(f);}}
building(1710,-9,8,7,8,'#a2866d','#6a4c45','#cfbd9e');
// The adjoining Georgian terrace gives the café its street context; no copied façade texture.
building(1690,-9,8.75,7,9.4,'#a99780','#4c4b42','#d0c4ad');
for(let x of [1690,1700,1710]){
 const left=x===1700?1695.3:x-3.85,right=x===1700?1704.7:x+3.85;
 for(let y=3.15, row=0;y<9.1;y+=.24,row++)for(let xx=left+(row%2)*.31;xx<right;xx+=.62){
   // Fine mortar only in the solid side piers, avoiding the window glass.
   if(Math.abs(xx-x)<.48||Math.abs(xx-left)<.42||Math.abs(xx-right)<.42)box(xx,y,-5.408,.57,.018,.026,'#b7afa0');
 }
}
// Original North Gower Street study module. Generated from Blender mesh data.
{
 const palette=["122e2e","21433c","254c44","1b3731","18322c","143434","0f2626","0d2222","315c51","37685c","284b42","24443c","e0ab5f","fdc16b","b88c4e","a67f46","aa957b","c0a88b","8b7a65","7e6e5b","476363","678178","ac7b43","c28b4c","8d6537","7f5b32","edc484","172b2b","aa8963","c09b70","8b7051","7e6549","ebd1a3","ffecb8","c1ab86","ae9b79","8f7f63","395355","78523a","e8a259","567375","708985","f6c67b","fff0be","415955","4b6868","a45a31","b96637","864a28","794324","f2c38c","ffdc9e","c6a073","b39068","bc6938","ffe195","fff2be","eee4cb","ffffe5","c3bba6","b0a996","ffc979","d4cbab","bf4834","d8513b","9d3b2b","8d3526","d1c7ae","ece1c5","aba38f","9b9381","f9e1ac","fffec2","ccb88d","b8a67f","96324a","b34c5a","8d213b","761d35","ebae6c","85253b","862039","eda854","531e30","611d32","202d28","dfcba8","fce5be","b7a68a","a5967c","887c66","9b8d74","af9f83","283a35","2d423c","21302b","1e2b27","435549","4c6052","37463c","323f36","a7854d","bd9657","896d3f","7c6239"], xyz=[-49400,1100,250,49400,1100,250,49400,30000,250,-49400,30000,250,-48950,1200,5800,-45650,1200,5800,-45650,26700,5800,-48950,26700,5800,-45650,26700,300,-48950,26700,300,-48950,1200,300,-45650,1200,300,-49350,1200,6800,-45250,1200,6800,-45250,3600,6800,-49350,3600,6800,-45250,3600,5500,-49350,3600,5500,-49350,1200,5500,-45250,1200,5500,-49350,23800,6700,-45250,23800,6700,-45250,25600,6700,-49350,25600,6700,-45250,25600,4900,-49350,25600,4900,-49350,23800,4900,-45250,23800,4900,-48350,4200,5900,-46250,4200,5900,-46250,23100,5900,-48350,23100,5900,-49150,3600,6450,-45450,3600,6450,-45450,3920,6450,-49150,3920,6450,-45450,3920,5650,-49150,3920,5650,-49150,3600,5650,-45450,3600,5650,-47650,24300,6850,-46950,24300,6850,-46950,25050,6850,-47650,25050,6850,-9150,1200,5800,-5850,1200,5800,-5850,26700,5800,-9150,26700,5800,-5850,26700,300,-9150,26700,300,-9150,1200,300,-5850,1200,300,-9550,1200,6800,-5450,1200,6800,-5450,3600,6800,-9550,3600,6800,-5450,3600,5500,-9550,3600,5500,-9550,1200,5500,-5450,1200,5500,-9550,23800,6700,-5450,23800,6700,-5450,25600,6700,-9550,25600,6700,-5450,25600,4900,-9550,25600,4900,-9550,23800,4900,-5450,23800,4900,-8550,4200,5900,-6450,4200,5900,-6450,23100,5900,-8550,23100,5900,-9350,3600,6450,-5650,3600,6450,-5650,3920,6450,-9350,3920,6450,-5650,3920,5650,-9350,3920,5650,-9350,3600,5650,-5650,3600,5650,-7850,24300,6850,-7150,24300,6850,-7150,25050,6850,-7850,25050,6850,5850,1200,5800,9150,1200,5800,9150,26700,5800,5850,26700,5800,9150,26700,300,5850,26700,300,5850,1200,300,9150,1200,300,5450,1200,6800,9550,1200,6800,9550,3600,6800,5450,3600,6800,9550,3600,5500,5450,3600,5500,5450,1200,5500,9550,1200,5500,5450,23800,6700,9550,23800,6700,9550,25600,6700,5450,25600,6700,9550,25600,4900,5450,25600,4900,5450,23800,4900,9550,23800,4900,6450,4200,5900,8550,4200,5900,8550,23100,5900,6450,23100,5900,5650,3600,6450,9350,3600,6450,9350,3920,6450,5650,3920,6450,9350,3920,5650,5650,3920,5650,5650,3600,5650,9350,3600,5650,7150,24300,6850,7850,24300,6850,7850,25050,6850,7150,25050,6850,45650,1200,5800,48950,1200,5800,48950,26700,5800,45650,26700,5800,48950,26700,300,45650,26700,300,45650,1200,300,48950,1200,300,45250,1200,6800,49350,1200,6800,49350,3600,6800,45250,3600,6800,49350,3600,5500,45250,3600,5500,45250,1200,5500,49350,1200,5500,45250,23800,6700,49350,23800,6700,49350,25600,6700,45250,25600,6700,49350,25600,4900,45250,25600,4900,45250,23800,4900,49350,23800,4900,46250,4200,5900,48350,4200,5900,48350,23100,5900,46250,23100,5900,45450,3600,6450,49150,3600,6450,49150,3920,6450,45450,3920,6450,49150,3920,5650,45450,3920,5650,45450,3600,5650,49150,3600,5650,46950,24300,6850,47650,24300,6850,47650,25050,6850,46950,25050,6850,-49100,25800,6000,49100,25800,6000,49100,29000,6000,-49100,29000,6000,49100,29000,1200,-49100,29000,1200,-49100,25800,1200,49100,25800,1200,-49250,27900,6600,49250,27900,6600,49250,28350,6600,-49250,28350,6600,49250,28350,5200,-49250,28350,5200,-6000,1150,8600,6000,1150,8600,6000,1750,8600,-6000,1750,8600,6000,1750,200,-6000,1750,200,-6000,1150,200,6000,1150,200,-5900,1750,1800,5900,1750,1800,5900,25550,1800,-5900,25550,1800,5900,25550,700,-5900,25550,700,-5900,1750,700,5900,1750,700,-5790,1800,2400,-4910,1800,2400,-4910,25000,2400,-5790,25000,2400,-4910,25000,1600,-5790,25000,1600,-5790,1800,1600,-4910,1800,1600,4910,1800,2400,5790,1800,2400,5790,25000,2400,4910,25000,2400,5790,25000,1600,4910,25000,1600,4910,1800,1600,5790,1800,1600,-4550,9100,1950,4550,9100,1950,4550,21600,1950,-4550,21600,1950,-4550,12000,2020,4550,17600,2020,4550,21600,2020,-4550,21600,2020,-5100,1900,2300,5100,1900,2300,5100,2950,2300,-5100,2950,2300,5100,2950,1700,-5100,2950,1700,-5100,7900,2300,5100,7900,2300,5100,8950,2300,-5100,8950,2300,5100,8950,1700,-5100,8950,1700,-5100,21700,2300,5100,21700,2300,5100,22750,2300,-5100,22750,2300,5100,22750,1700,-5100,22750,1700,-4300,3400,2400,-400,3400,2400,-400,7400,2400,-4300,7400,2400,-400,7400,1900,-4300,7400,1900,-4300,3400,1900,-400,3400,1900,-3850,3900,2510,-850,3900,2510,-850,6900,2510,-3850,6900,2510,400,3400,2400,4300,3400,2400,4300,7400,2400,400,7400,2400,4300,7400,1900,400,7400,1900,400,3400,1900,4300,3400,1900,850,3900,2510,3850,3900,2510,3850,6900,2510,850,6900,2510,-4090,9400,3400,-3670,9400,3400,-3670,12600,3400,-4090,12600,3400,-3670,12600,2850,-4090,12600,2850,-4090,9400,2850,-3670,9400,2850,-4130,9600,3160,-3630,9600,3160,-3630,10050,3160,-4130,10050,3160,-3630,10050,1960,-4130,10050,1960,-4130,9600,1960,-3630,9600,1960,-4130,12100,3160,-3630,12100,3160,-3630,12550,3160,-4130,12550,3160,-3630,12550,1960,-4130,12550,1960,-4130,12100,1960,-3630,12100,1960,-4650,23050,2040,4650,23050,2040,4650,24650,2040,-4650,24650,2040,-2850,14850,2300,2850,14850,2300,2850,17100,2300,-2850,17100,2300,-1705,17120,2210,-1595,17120,2210,55,18500,2210,-55,18500,2210,1595,17120,2210,1705,17120,2210,-4450,2350,2460,4450,2350,2460,4450,2810,2460,-4450,2810,2460,-45550,1200,5500,-9150,1200,5500,-9150,6900,5500,-45550,6900,5500,-9150,6900,700,-45550,6900,700,-45550,1200,700,-9150,1200,700,-45650,1200,6300,-9050,1200,6300,-9050,2350,6300,-45650,2350,6300,-9050,2350,5100,-45650,2350,5100,-45650,1200,5100,-9050,1200,5100,-44700,2800,5700,-33600,2800,5700,-33600,6180,5700,-44700,6180,5700,-44375,3100,5800,-33925,3100,5800,-33925,5840,5800,-44375,5840,5800,-32900,2800,5700,-21800,2800,5700,-21800,6180,5700,-32900,6180,5700,-32575,3100,5800,-22125,3100,5800,-22125,5840,5800,-32575,5840,5800,-21100,2800,5700,-10000,2800,5700,-10000,6180,5700,-21100,6180,5700,-20775,3100,5800,-10325,3100,5800,-10325,5840,5800,-20775,5840,5800,-46150,6600,7200,-8550,6600,7200,-8550,7370,7200,-46150,7370,7200,-8550,7370,3500,-46150,7370,3500,-46150,6600,3500,-8550,6600,3500,-46350,7370,8200,-8350,7370,8200,-8350,8300,8200,-46350,8300,8200,-8350,8300,2700,-46350,8300,2700,-46350,7370,2700,-8350,7370,2700,9150,1200,5500,45550,1200,5500,45550,6900,5500,9150,6900,5500,45550,6900,700,9150,6900,700,9150,1200,700,45550,1200,700,9050,1200,6300,45650,1200,6300,45650,2350,6300,9050,2350,6300,45650,2350,5100,9050,2350,5100,9050,1200,5100,45650,1200,5100,10000,2800,5700,21100,2800,5700,21100,6180,5700,10000,6180,5700,10325,3100,5800,20775,3100,5800,20775,5840,5800,10325,5840,5800,21800,2800,5700,32900,2800,5700,32900,6180,5700,21800,6180,5700,22125,3100,5800,32575,3100,5800,32575,5840,5800,22125,5840,5800,33600,2800,5700,44700,2800,5700,44700,6180,5700,33600,6180,5700,33925,3100,5800,44375,3100,5800,44375,5840,5800,33925,5840,5800,8550,6600,7200,46150,6600,7200,46150,7370,7200,8550,7370,7200,46150,7370,3500,8550,7370,3500,8550,6600,3500,46150,6600,3500,8350,7370,8200,46350,7370,8200,46350,8300,8200,8350,8300,8200,46350,8300,2700,8350,8300,2700,8350,7370,2700,46350,7370,2700,-46200,8200,880,-8500,8200,880,-8500,25600,880,-46200,25600,880,-45750,8250,1050,-8950,8250,1050,-8950,14950,1050,-45750,14950,1050,-45750,14800,1160,-8950,14800,1160,-8950,15250,1160,-45750,15250,1160,-45540,15300,1270,-33440,15300,1270,-33440,20600,1270,-45540,20600,1270,-45390,15500,1340,-43140,15500,1340,-34890,20500,1340,-37590,20500,1340,-45340,21400,1450,-33640,21400,1450,-33640,23950,1450,-45340,23950,1450,-44990,21700,1510,-33990,21700,1510,-33990,22250,1510,-44990,22250,1510,-33400,15300,1270,-21300,15300,1270,-21300,20600,1270,-33400,20600,1270,-33250,15500,1340,-31000,15500,1340,-22750,20500,1340,-25450,20500,1340,-33200,21400,1450,-21500,21400,1450,-21500,23950,1450,-33200,23950,1450,-32850,21700,1510,-21850,21700,1510,-21850,22250,1510,-32850,22250,1510,-21260,15300,1270,-9160,15300,1270,-9160,20600,1270,-21260,20600,1270,-21110,15500,1340,-18860,15500,1340,-10610,20500,1340,-13310,20500,1340,-21060,21400,1450,-9360,21400,1450,-9360,23950,1450,-21060,23950,1450,-20710,21700,1510,-9710,21700,1510,-9710,22250,1510,-20710,22250,1510,-45350,8300,3600,-9350,8300,3600,-9350,9550,3600,-45350,9550,3600,-9350,9550,1300,-45350,9550,1300,-45350,8300,1300,-9350,8300,1300,-45350,9450,4200,-9350,9450,4200,-9350,10010,4200,-45350,10010,4200,-9350,10010,1300,-45350,10010,1300,-45350,9450,1300,-9350,9450,1300,-45950,8200,5700,-45170,8200,5700,-45170,24900,5700,-45950,24900,5700,-45170,24900,2050,-45950,24900,2050,-45950,8200,2050,-45170,8200,2050,-33810,8200,5700,-33030,8200,5700,-33030,24900,5700,-33810,24900,5700,-33030,24900,2050,-33810,24900,2050,-33810,8200,2050,-33030,8200,2050,-21670,8200,5700,-20890,8200,5700,-20890,24900,5700,-21670,24900,5700,-20890,24900,2050,-21670,24900,2050,-21670,8200,2050,-20890,8200,2050,-9530,8200,5700,-8750,8200,5700,-8750,24900,5700,-9530,24900,5700,-8750,24900,2050,-9530,24900,2050,-9530,8200,2050,-8750,8200,2050,-45750,20400,5800,-8950,20400,5800,-8950,21300,5800,-45750,21300,5800,-8950,21300,3950,-45750,21300,3950,-46000,24050,5900,-8700,24050,5900,-8700,25710,5900,-46000,25710,5900,-8700,25710,3400,-46000,25710,3400,-45650,20700,5870,-9050,20700,5870,-9050,20930,5870,-45650,20930,5870,8500,8200,880,46200,8200,880,46200,25600,880,8500,25600,880,8950,8250,1050,45750,8250,1050,45750,14950,1050,8950,14950,1050,8950,14800,1160,45750,14800,1160,45750,15250,1160,8950,15250,1160,9160,15300,1270,21260,15300,1270,21260,20600,1270,9160,20600,1270,9310,15500,1340,11560,15500,1340,19810,20500,1340,17110,20500,1340,9360,21400,1450,21060,21400,1450,21060,23950,1450,9360,23950,1450,9710,21700,1510,20710,21700,1510,20710,22250,1510,9710,22250,1510,21300,15300,1270,33400,15300,1270,33400,20600,1270,21300,20600,1270,21450,15500,1340,23700,15500,1340,31950,20500,1340,29250,20500,1340,21500,21400,1450,33200,21400,1450,33200,23950,1450,21500,23950,1450,21850,21700,1510,32850,21700,1510,32850,22250,1510,21850,22250,1510,33440,15300,1270,45540,15300,1270,45540,20600,1270,33440,20600,1270,33590,15500,1340,35840,15500,1340,44090,20500,1340,41390,20500,1340,33640,21400,1450,45340,21400,1450,45340,23950,1450,33640,23950,1450,33990,21700,1510,44990,21700,1510,44990,22250,1510,33990,22250,1510,9350,8300,3600,45350,8300,3600,45350,9550,3600,9350,9550,3600,45350,9550,1300,9350,9550,1300,9350,8300,1300,45350,8300,1300,9350,9450,4200,45350,9450,4200,45350,10010,4200,9350,10010,4200,45350,10010,1300,9350,10010,1300,9350,9450,1300,45350,9450,1300,8750,8200,5700,9530,8200,5700,9530,24900,5700,8750,24900,5700,9530,24900,2050,8750,24900,2050,8750,8200,2050,9530,8200,2050,20890,8200,5700,21670,8200,5700,21670,24900,5700,20890,24900,5700,21670,24900,2050,20890,24900,2050,20890,8200,2050,21670,8200,2050,33030,8200,5700,33810,8200,5700,33810,24900,5700,33030,24900,5700,33810,24900,2050,33030,24900,2050,33030,8200,2050,33810,8200,2050,45170,8200,5700,45950,8200,5700,45950,24900,5700,45170,24900,5700,45950,24900,2050,45170,24900,2050,45170,8200,2050,45950,8200,2050,8950,20400,5800,45750,20400,5800,45750,21300,5800,8950,21300,5800,45750,21300,3950,8950,21300,3950,8700,24050,5900,46000,24050,5900,46000,25710,5900,8700,25710,5900,46000,25710,3400,8700,25710,3400,9050,20700,5870,45650,20700,5870,45650,20930,5870,9050,20930,5870,-39590,18340,2100,-39390,18340,2100,-39390,20490,2100,-39590,20490,2100,-41630,17450,2200,-37350,17450,2200,-38790,18660,2200,-40190,18660,2200,-41090,16900,2300,-37890,16900,2300,-37890,17450,2300,-41090,17450,2300,-39965,16400,2350,-39015,16400,2350,-39015,17160,2350,-39965,17160,2350,-43640,10020,3850,-35340,10020,3850,-35340,10550,3850,-43640,10550,3850,-35340,10550,1710,-43640,10550,1710,-43640,10020,1710,-35340,10020,1710,-42960,10560,3460,-40900,10560,3460,-42960,12450,3460,-40510,10560,3460,-38450,10560,3460,-40510,12450,3460,-38060,10560,3460,-36000,10560,3460,-38060,12450,3460,-15310,18340,2100,-15110,18340,2100,-15110,20490,2100,-15310,20490,2100,-17350,17450,2200,-13070,17450,2200,-14510,18660,2200,-15910,18660,2200,-16810,16900,2300,-13610,16900,2300,-13610,17450,2300,-16810,17450,2300,-15685,16400,2350,-14735,16400,2350,-14735,17160,2350,-15685,17160,2350,-19360,10020,3850,-11060,10020,3850,-11060,10550,3850,-19360,10550,3850,-11060,10550,1710,-19360,10550,1710,-19360,10020,1710,-11060,10020,1710,-18680,10560,3460,-16620,10560,3460,-18680,12450,3460,-16230,10560,3460,-14170,10560,3460,-16230,12450,3460,-13780,10560,3460,-11720,10560,3460,-13780,12450,3460,-31500,10450,2600,-23200,10450,2600,-23200,19030,2600,-31500,19030,2600,-23200,19030,1900,-31500,19030,1900,-31500,10450,1900,-23200,10450,1900,-31120,10860,2800,-23580,10860,2800,-23580,18680,2800,-31120,18680,2800,-29865,11700,2950,-26515,11700,2950,-26515,11940,2950,-29865,11940,2950,-25420,11700,2950,-24560,11700,2950,-24560,11940,2950,-25420,11940,2950,-30065,12860,2950,-26315,12860,2950,-26315,13100,2950,-30065,13100,2950,-25420,12860,2950,-24560,12860,2950,-24560,13100,2950,-25420,13100,2950,-29865,14020,2950,-26515,14020,2950,-26515,14260,2950,-29865,14260,2950,-25420,14020,2950,-24560,14020,2950,-24560,14260,2950,-25420,14260,2950,-30065,15180,2950,-26315,15180,2950,-26315,15420,2950,-30065,15420,2950,-25420,15180,2950,-24560,15180,2950,-24560,15420,2950,-25420,15420,2950,15110,18340,2100,15310,18340,2100,15310,20490,2100,15110,20490,2100,13070,17450,2200,17350,17450,2200,15910,18660,2200,14510,18660,2200,13610,16900,2300,16810,16900,2300,16810,17450,2300,13610,17450,2300,14735,16400,2350,15685,16400,2350,15685,17160,2350,14735,17160,2350,11060,10020,3850,19360,10020,3850,19360,10550,3850,11060,10550,3850,19360,10550,1710,11060,10550,1710,11060,10020,1710,19360,10020,1710,11740,10560,3460,13800,10560,3460,11740,12450,3460,14190,10560,3460,16250,10560,3460,14190,12450,3460,16640,10560,3460,18700,10560,3460,16640,12450,3460,39390,18340,2100,39590,18340,2100,39590,20490,2100,39390,20490,2100,37350,17450,2200,41630,17450,2200,40190,18660,2200,38790,18660,2200,37890,16900,2300,41090,16900,2300,41090,17450,2300,37890,17450,2300,39015,16400,2350,39965,16400,2350,39965,17160,2350,39015,17160,2350,35340,10020,3850,43640,10020,3850,43640,10550,3850,35340,10550,3850,43640,10550,1710,35340,10550,1710,35340,10020,1710,43640,10020,1710,36020,10560,3460,38080,10560,3460,36020,12450,3460,38470,10560,3460,40530,10560,3460,38470,12450,3460,40920,10560,3460,42980,10560,3460,40920,12450,3460,23300,10100,3650,31400,10100,3650,31400,14600,3650,23300,14600,3650,31400,14600,1810,23300,14600,1810,23300,10100,1810,31400,10100,1810,22950,13830,3800,31750,13830,3800,31750,14640,3800,22950,14640,3800,31750,14640,1800,22950,14640,1800,22950,13830,1800,31750,13830,1800,24075,10690,3740,30625,10690,3740,30625,12730,3740,24075,12730,3740,25010,10670,3980,26290,10670,3980,26290,11920,3980,25010,11920,3980,26290,11920,3480,25010,11920,3480,25010,10670,3480,26290,10670,3480,28410,10670,3980,29690,10670,3980,29690,11920,3980,28410,11920,3980,29690,11920,3480,28410,11920,3480,28410,10670,3480,29690,10670,3480,-48600,36250,3300,-41657,36250,3300,-41657,29940,20900,-48600,29940,20900,-48540,36280,3300,-48260,36280,3300,-48260,29990,20950,-48540,29990,20950,-48600,25700,20900,-41657,25700,20900,-47211,25083,20900,-45823,24701,20900,-44434,24701,20900,-43046,25083,20900,-47211,25293,20960,-48600,25910,20960,-45823,24911,20960,-44434,24911,20960,-43046,25293,20960,-41657,25910,20960,-34714,36250,3300,-34714,29940,20900,-41597,36280,3300,-41317,36280,3300,-41317,29990,20950,-41597,29990,20950,-34714,25700,20900,-40269,25083,20900,-38880,24701,20900,-37491,24701,20900,-36103,25083,20900,-40269,25293,20960,-38880,24911,20960,-37491,24911,20960,-36103,25293,20960,-34714,25910,20960,-27771,36250,3300,-27771,29940,20900,-34654,36280,3300,-34374,36280,3300,-34374,29990,20950,-34654,29990,20950,-27771,25700,20900,-33326,25083,20900,-31937,24701,20900,-30549,24701,20900,-29160,25083,20900,-33326,25293,20960,-31937,24911,20960,-30549,24911,20960,-29160,25293,20960,-27771,25910,20960,-20829,36250,3300,-20829,29940,20900,-27711,36280,3300,-27431,36280,3300,-27431,29990,20950,-27711,29990,20950,-20829,25700,20900,-26383,25083,20900,-24994,24701,20900,-23606,24701,20900,-22217,25083,20900,-26383,25293,20960,-24994,24911,20960,-23606,24911,20960,-22217,25293,20960,-20829,25910,20960,-13886,36250,3300,-13886,29940,20900,-20769,36280,3300,-20489,36280,3300,-20489,29990,20950,-20769,29990,20950,-13886,25700,20900,-19440,25083,20900,-18051,24701,20900,-16663,24701,20900,-15274,25083,20900,-19440,25293,20960,-18051,24911,20960,-16663,24911,20960,-15274,25293,20960,-13886,25910,20960,-6943,36250,3300,-6943,29940,20900,-13826,36280,3300,-13546,36280,3300,-13546,29990,20950,-13826,29990,20950,-6943,25700,20900,-12497,25083,20900,-11109,24701,20900,-9720,24701,20900,-8331,25083,20900,-12497,25293,20960,-11109,24911,20960,-9720,24911,20960,-8331,25293,20960,-6943,25910,20960,0,36250,3300,0,29940,20900,-6883,36280,3300,-6603,36280,3300,-6603,29990,20950,-6883,29990,20950,0,25700,20900,-5554,25083,20900,-4166,24701,20900,-2777,24701,20900,-1389,25083,20900,-5554,25293,20960,-4166,24911,20960,-2777,24911,20960,-1389,25293,20960,0,25910,20960,6943,36250,3300,6943,29940,20900,60,36280,3300,340,36280,3300,340,29990,20950,60,29990,20950,6943,25700,20900,1389,25083,20900,2777,24701,20900,4166,24701,20900,5554,25083,20900,1389,25293,20960,2777,24911,20960,4166,24911,20960,5554,25293,20960,6943,25910,20960,13886,36250,3300,13886,29940,20900,7003,36280,3300,7283,36280,3300,7283,29990,20950,7003,29990,20950,13886,25700,20900,8331,25083,20900,9720,24701,20900,11109,24701,20900,12497,25083,20900,8331,25293,20960,9720,24911,20960,11109,24911,20960,12497,25293,20960,13886,25910,20960,20829,36250,3300,20829,29940,20900,13946,36280,3300,14226,36280,3300,14226,29990,20950,13946,29990,20950,20829,25700,20900,15274,25083,20900,16663,24701,20900,18051,24701,20900,19440,25083,20900,15274,25293,20960,16663,24911,20960,18051,24911,20960,19440,25293,20960,20829,25910,20960,27771,36250,3300,27771,29940,20900,20889,36280,3300,21169,36280,3300,21169,29990,20950,20889,29990,20950,27771,25700,20900,22217,25083,20900,23606,24701,20900,24994,24701,20900,26383,25083,20900,22217,25293,20960,23606,24911,20960,24994,24911,20960,26383,25293,20960,27771,25910,20960,34714,36250,3300,34714,29940,20900,27831,36280,3300,28111,36280,3300,28111,29990,20950,27831,29990,20950,34714,25700,20900,29160,25083,20900,30549,24701,20900,31937,24701,20900,33326,25083,20900,29160,25293,20960,30549,24911,20960,31937,24911,20960,33326,25293,20960,34714,25910,20960,41657,36250,3300,41657,29940,20900,34774,36280,3300,35054,36280,3300,35054,29990,20950,34774,29990,20950,41657,25700,20900,36103,25083,20900,37491,24701,20900,38880,24701,20900,40269,25083,20900,36103,25293,20960,37491,24911,20960,38880,24911,20960,40269,25293,20960,41657,25910,20960,48600,36250,3300,48600,29940,20900,41717,36280,3300,41997,36280,3300,41997,29990,20950,41717,29990,20950,48600,25700,20900,43046,25083,20900,44434,24701,20900,45823,24701,20900,47211,25083,20900,43046,25293,20960,44434,24911,20960,45823,24911,20960,47211,25293,20960,48600,25910,20960,-48700,29540,21040,48700,29540,21040,48700,29860,21040,-48700,29860,21040,-48600,25520,20780,48600,25520,20780,48600,29860,20780,-48600,29860,20780,-48600,25700,3300,-47477,22500,5400,-46807,22500,5400,-46807,28510,20670,-47477,28510,20670,-47677,21600,6500,-46607,21600,6500,-46607,24200,6500,-47677,24200,6500,-46607,24200,5300,-47677,24200,5300,-47677,21600,5300,-46607,21600,5300,48600,25700,3300,46807,22500,5400,47477,22500,5400,47477,28510,20670,46807,28510,20670,46607,21600,6500,47677,21600,6500,47677,24200,6500,46607,24200,6500,47677,24200,5300,46607,24200,5300,46607,21600,5300,47677,21600,5300,-44650,53450,4100,-30350,53450,4100,-30350,54510,4100,-44650,54510,4100,-30350,54510,2000,-44650,54510,2000,-44650,53450,2000,-30350,53450,2000,-43950,52950,3450,-31050,52950,3450,-31050,53450,3450,-43950,53450,3450,-31050,53450,2000,-43950,53450,2000,-44650,75950,4100,-30350,75950,4100,-30350,77010,4100,-44650,77010,4100,-30350,77010,2000,-44650,77010,2000,-44650,75950,2000,-30350,75950,2000,-43950,75450,3450,-31050,75450,3450,-31050,75950,3450,-43950,75950,3450,-31050,75950,2000,-43950,75950,2000,-23650,53450,4100,-9350,53450,4100,-9350,54510,4100,-23650,54510,4100,-9350,54510,2000,-23650,54510,2000,-23650,53450,2000,-9350,53450,2000,-22950,52950,3450,-10050,52950,3450,-10050,53450,3450,-22950,53450,3450,-10050,53450,2000,-22950,53450,2000,-23650,75950,4100,-9350,75950,4100,-9350,77010,4100,-23650,77010,4100,-9350,77010,2000,-23650,77010,2000,-23650,75950,2000,-9350,75950,2000,-22950,75450,3450,-10050,75450,3450,-10050,75950,3450,-22950,75950,3450,-10050,75950,2000,-22950,75950,2000,-2650,53450,4100,11650,53450,4100,11650,54510,4100,-2650,54510,4100,11650,54510,2000,-2650,54510,2000,-2650,53450,2000,11650,53450,2000,-1950,52950,3450,10950,52950,3450,10950,53450,3450,-1950,53450,3450,10950,53450,2000,-1950,53450,2000,-2650,75950,4100,11650,75950,4100,11650,77010,4100,-2650,77010,4100,11650,77010,2000,-2650,77010,2000,-2650,75950,2000,11650,75950,2000,-1950,75450,3450,10950,75450,3450,10950,75950,3450,-1950,75950,3450,10950,75950,2000,-1950,75950,2000,18350,53450,4100,32650,53450,4100,32650,54510,4100,18350,54510,4100,32650,54510,2000,18350,54510,2000,18350,53450,2000,32650,53450,2000,19050,52950,3450,31950,52950,3450,31950,53450,3450,19050,53450,3450,31950,53450,2000,19050,53450,2000,18350,75950,4100,32650,75950,4100,32650,77010,4100,18350,77010,4100,32650,77010,2000,18350,77010,2000,18350,75950,2000,32650,75950,2000,19050,75450,3450,31950,75450,3450,31950,75950,3450,19050,75950,3450,31950,75950,2000,19050,75950,2000,-47750,52600,5690,47750,52600,5690,47750,53180,5690,-47750,53180,5690,47750,53180,5110,-47750,53180,5110,-47750,52600,5110,47750,52600,5110,-47750,46150,5690,47750,46150,5690,47750,46590,5690,-47750,46590,5690,47750,46590,5110,-47750,46590,5110,-47750,46150,5110,47750,46150,5110,-45850,53190,5900,-44750,53190,5900,-44750,54060,5900,-45850,54060,5900,-44750,54060,4880,-45850,54060,4880,-45850,53190,4880,-44750,53190,4880,-24150,53190,5900,-23050,53190,5900,-23050,54060,5900,-24150,54060,5900,-23050,54060,4880,-24150,54060,4880,-24150,53190,4880,-23050,53190,4880,-550,53190,5900,550,53190,5900,550,54060,5900,-550,54060,5900,550,54060,4880,-550,54060,4880,-550,53190,4880,550,53190,4880,23050,53190,5900,24150,53190,5900,24150,54060,5900,23050,54060,5900,24150,54060,4880,23050,54060,4880,23050,53190,4880,24150,53190,4880,44750,53190,5900,45850,53190,5900,45850,54060,5900,44750,54060,5900,45850,54060,4880,44750,54060,4880,44750,53190,4880,45850,53190,4880], cells=[0,4,0,1,2,3,1,4,4,5,6,7,2,4,7,6,8,9,3,4,10,4,7,9,4,4,5,11,8,6,0,4,12,13,14,15,5,4,15,14,16,17,6,4,18,12,15,17,7,4,13,19,16,14,8,4,20,21,22,23,9,4,23,22,24,25,10,4,26,20,23,25,11,4,21,27,24,22,8,4,28,29,30,31,12,4,32,33,34,35,13,4,35,34,36,37,14,4,38,32,35,37,15,4,33,39,36,34,12,4,40,41,42,43,1,4,44,45,46,47,2,4,47,46,48,49,3,4,50,44,47,49,4,4,45,51,48,46,0,4,52,53,54,55,5,4,55,54,56,57,6,4,58,52,55,57,7,4,53,59,56,54,8,4,60,61,62,63,9,4,63,62,64,65,10,4,66,60,63,65,11,4,61,67,64,62,8,4,68,69,70,71,12,4,72,73,74,75,13,4,75,74,76,77,14,4,78,72,75,77,15,4,73,79,76,74,12,4,80,81,82,83,1,4,84,85,86,87,2,4,87,86,88,89,3,4,90,84,87,89,4,4,85,91,88,86,0,4,92,93,94,95,5,4,95,94,96,97,6,4,98,92,95,97,7,4,93,99,96,94,8,4,100,101,102,103,9,4,103,102,104,105,10,4,106,100,103,105,11,4,101,107,104,102,8,4,108,109,110,111,12,4,112,113,114,115,13,4,115,114,116,117,14,4,118,112,115,117,15,4,113,119,116,114,12,4,120,121,122,123,1,4,124,125,126,127,2,4,127,126,128,129,3,4,130,124,127,129,4,4,125,131,128,126,0,4,132,133,134,135,5,4,135,134,136,137,6,4,138,132,135,137,7,4,133,139,136,134,8,4,140,141,142,143,9,4,143,142,144,145,10,4,146,140,143,145,11,4,141,147,144,142,8,4,148,149,150,151,12,4,152,153,154,155,13,4,155,154,156,157,14,4,158,152,155,157,15,4,153,159,156,154,12,4,160,161,162,163,1,4,164,165,166,167,2,4,167,166,168,169,3,4,170,164,167,169,4,4,165,171,168,166,12,4,172,173,174,175,13,4,175,174,176,177,16,4,178,179,180,181,17,4,181,180,182,183,18,4,184,178,181,183,19,4,179,185,182,180,0,4,186,187,188,189,5,4,189,188,190,191,6,4,192,186,189,191,7,4,187,193,190,188,8,4,194,195,196,197,9,4,197,196,198,199,10,4,200,194,197,199,11,4,195,201,198,196,8,4,202,203,204,205,9,4,205,204,206,207,10,4,208,202,205,207,11,4,203,209,206,204,20,4,210,211,212,213,21,4,214,215,216,217,8,4,218,219,220,221,9,4,221,220,222,223,8,4,224,225,226,227,9,4,227,226,228,229,8,4,230,231,232,233,9,4,233,232,234,235,8,4,236,237,238,239,9,4,239,238,240,241,10,4,242,236,239,241,11,4,237,243,240,238,1,4,244,245,246,247,8,4,248,249,250,251,9,4,251,250,252,253,10,4,254,248,251,253,11,4,249,255,252,250,1,4,256,257,258,259,12,4,260,261,262,263,13,4,263,262,264,265,14,4,266,260,263,265,15,4,261,267,264,262,22,4,268,269,270,271,23,4,271,270,272,273,24,4,274,268,271,273,25,4,269,275,272,270,22,4,276,277,278,279,23,4,279,278,280,281,24,4,282,276,279,281,25,4,277,283,280,278,26,4,284,285,286,287,27,4,288,289,290,291,12,4,292,293,294,295,12,4,296,297,294,295,12,4,298,299,300,301,1,4,302,303,304,305,2,4,305,304,306,307,3,4,308,302,305,307,4,4,303,309,306,304,0,4,310,311,312,313,5,4,313,312,314,315,6,4,316,310,313,315,7,4,311,317,314,312,8,4,318,319,320,321,1,4,322,323,324,325,8,4,326,327,328,329,1,4,330,331,332,333,8,4,334,335,336,337,1,4,338,339,340,341,28,4,342,343,344,345,29,4,345,344,346,347,30,4,348,342,345,347,31,4,343,349,346,344,32,4,350,351,352,353,33,4,353,352,354,355,34,4,356,350,353,355,35,4,351,357,354,352,36,4,356,357,351,350,1,4,358,359,360,361,2,4,361,360,362,363,3,4,364,358,361,363,4,4,359,365,362,360,0,4,366,367,368,369,5,4,369,368,370,371,6,4,372,366,369,371,7,4,367,373,370,368,8,4,374,375,376,377,1,4,378,379,380,381,8,4,382,383,384,385,1,4,386,387,388,389,8,4,390,391,392,393,1,4,394,395,396,397,28,4,398,399,400,401,29,4,401,400,402,403,30,4,404,398,401,403,31,4,399,405,402,400,32,4,406,407,408,409,33,4,409,408,410,411,34,4,412,406,409,411,35,4,407,413,410,408,36,4,412,413,407,406,37,4,414,415,416,417,38,4,418,419,420,421,39,4,422,423,424,425,40,4,426,427,428,429,41,4,430,431,432,433,42,4,434,435,436,437,43,4,438,439,440,441,44,4,442,443,444,445,41,4,446,447,448,449,42,4,450,451,452,453,43,4,454,455,456,457,45,4,458,459,460,461,41,4,462,463,464,465,42,4,466,467,468,469,43,4,470,471,472,473,46,4,474,475,476,477,47,4,477,476,478,479,48,4,480,474,477,479,49,4,475,481,478,476,50,4,482,483,484,485,51,4,485,484,486,487,52,4,488,482,485,487,53,4,483,489,486,484,1,4,490,491,492,493,2,4,493,492,494,495,3,4,496,490,493,495,4,4,491,497,494,492,1,4,498,499,500,501,2,4,501,500,502,503,3,4,504,498,501,503,4,4,499,505,502,500,1,4,506,507,508,509,2,4,509,508,510,511,3,4,512,506,509,511,4,4,507,513,510,508,1,4,514,515,516,517,2,4,517,516,518,519,3,4,520,514,517,519,4,4,515,521,518,516,8,4,522,523,524,525,9,4,525,524,526,527,1,4,528,529,530,531,2,4,531,530,532,533,12,4,534,535,536,537,37,4,538,539,540,541,38,4,542,543,544,545,39,4,546,547,548,549,40,4,550,551,552,553,41,4,554,555,556,557,42,4,558,559,560,561,43,4,562,563,564,565,44,4,566,567,568,569,41,4,570,571,572,573,42,4,574,575,576,577,43,4,578,579,580,581,45,4,582,583,584,585,41,4,586,587,588,589,42,4,590,591,592,593,43,4,594,595,596,597,46,4,598,599,600,601,47,4,601,600,602,603,48,4,604,598,601,603,49,4,599,605,602,600,50,4,606,607,608,609,51,4,609,608,610,611,52,4,612,606,609,611,53,4,607,613,610,608,1,4,614,615,616,617,2,4,617,616,618,619,3,4,620,614,617,619,4,4,615,621,618,616,1,4,622,623,624,625,2,4,625,624,626,627,3,4,628,622,625,627,4,4,623,629,626,624,1,4,630,631,632,633,2,4,633,632,634,635,3,4,636,630,633,635,4,4,631,637,634,632,1,4,638,639,640,641,2,4,641,640,642,643,3,4,644,638,641,643,4,4,639,645,642,640,8,4,646,647,648,649,9,4,649,648,650,651,1,4,652,653,654,655,2,4,655,654,656,657,12,4,658,659,660,661,27,4,662,663,664,665,54,4,666,667,668,669,55,4,670,671,672,673,56,4,674,675,676,677,57,4,678,679,680,681,58,4,681,680,682,683,59,4,684,678,681,683,60,4,679,685,682,680,61,3,686,687,688,61,3,689,690,691,61,3,692,693,694,27,4,695,696,697,698,54,4,699,700,701,702,55,4,703,704,705,706,56,4,707,708,709,710,57,4,711,712,713,714,58,4,714,713,715,716,59,4,717,711,714,716,60,4,712,718,715,713,61,3,719,720,721,61,3,722,723,724,61,3,725,726,727,12,4,728,729,730,731,13,4,731,730,732,733,14,4,734,728,731,733,15,4,729,735,732,730,27,4,736,737,738,739,62,4,740,741,742,743,12,4,744,745,746,747,62,4,748,749,750,751,12,4,752,753,754,755,62,4,756,757,758,759,12,4,760,761,762,763,62,4,764,765,766,767,12,4,768,769,770,771,27,4,772,773,774,775,54,4,776,777,778,779,55,4,780,781,782,783,56,4,784,785,786,787,57,4,788,789,790,791,58,4,791,790,792,793,59,4,794,788,791,793,60,4,789,795,792,790,61,3,796,797,798,61,3,799,800,801,61,3,802,803,804,27,4,805,806,807,808,54,4,809,810,811,812,55,4,813,814,815,816,56,4,817,818,819,820,57,4,821,822,823,824,58,4,824,823,825,826,59,4,827,821,824,826,60,4,822,828,825,823,61,3,829,830,831,61,3,832,833,834,61,3,835,836,837,63,4,838,839,840,841,64,4,841,840,842,843,65,4,844,838,841,843,66,4,839,845,842,840,67,4,846,847,848,849,68,4,849,848,850,851,69,4,852,846,849,851,70,4,847,853,850,848,27,4,854,855,856,857,71,4,858,859,860,861,72,4,861,860,862,863,73,4,864,858,861,863,74,4,859,865,862,860,71,4,866,867,868,869,72,4,869,868,870,871,73,4,872,866,869,871,74,4,867,873,870,868,75,4,874,875,876,877,76,4,878,879,880,881,77,4,882,883,876,877,78,6,882,884,885,886,887,883,79,4,882,884,888,889,79,4,884,885,890,888,79,4,885,886,891,890,79,4,886,887,892,891,79,4,887,883,893,892,80,4,875,894,895,876,76,4,896,897,898,899,81,4,883,900,895,876,78,6,883,901,902,903,904,900,79,4,883,901,905,893,79,4,901,902,906,905,79,4,902,903,907,906,79,4,903,904,908,907,79,4,904,900,909,908,75,4,894,910,911,895,76,4,912,913,914,915,77,4,900,916,911,895,78,6,900,917,918,919,920,916,79,4,900,917,921,909,79,4,917,918,922,921,79,4,918,919,923,922,79,4,919,920,924,923,79,4,920,916,925,924,80,4,910,926,927,911,76,4,928,929,930,931,81,4,916,932,927,911,78,6,916,933,934,935,936,932,79,4,916,933,937,925,79,4,933,934,938,937,79,4,934,935,939,938,79,4,935,936,940,939,79,4,936,932,941,940,75,4,926,942,943,927,76,4,944,945,946,947,77,4,932,948,943,927,78,6,932,949,950,951,952,948,79,4,932,949,953,941,79,4,949,950,954,953,79,4,950,951,955,954,79,4,951,952,956,955,79,4,952,948,957,956,80,4,942,958,959,943,76,4,960,961,962,963,81,4,948,964,959,943,78,6,948,965,966,967,968,964,79,4,948,965,969,957,79,4,965,966,970,969,79,4,966,967,971,970,79,4,967,968,972,971,79,4,968,964,973,972,75,4,958,974,975,959,76,4,976,977,978,979,77,4,964,980,975,959,78,6,964,981,982,983,984,980,79,4,964,981,985,973,79,4,981,982,986,985,79,4,982,983,987,986,79,4,983,984,988,987,79,4,984,980,989,988,80,4,974,990,991,975,76,4,992,993,994,995,81,4,980,996,991,975,78,6,980,997,998,999,1000,996,79,4,980,997,1001,989,79,4,997,998,1002,1001,79,4,998,999,1003,1002,79,4,999,1000,1004,1003,79,4,1000,996,1005,1004,75,4,990,1006,1007,991,76,4,1008,1009,1010,1011,77,4,996,1012,1007,991,78,6,996,1013,1014,1015,1016,1012,79,4,996,1013,1017,1005,79,4,1013,1014,1018,1017,79,4,1014,1015,1019,1018,79,4,1015,1016,1020,1019,79,4,1016,1012,1021,1020,80,4,1006,1022,1023,1007,76,4,1024,1025,1026,1027,81,4,1012,1028,1023,1007,78,6,1012,1029,1030,1031,1032,1028,79,4,1012,1029,1033,1021,79,4,1029,1030,1034,1033,79,4,1030,1031,1035,1034,79,4,1031,1032,1036,1035,79,4,1032,1028,1037,1036,75,4,1022,1038,1039,1023,76,4,1040,1041,1042,1043,77,4,1028,1044,1039,1023,78,6,1028,1045,1046,1047,1048,1044,79,4,1028,1045,1049,1037,79,4,1045,1046,1050,1049,79,4,1046,1047,1051,1050,79,4,1047,1048,1052,1051,79,4,1048,1044,1053,1052,80,4,1038,1054,1055,1039,76,4,1056,1057,1058,1059,81,4,1044,1060,1055,1039,78,6,1044,1061,1062,1063,1064,1060,79,4,1044,1061,1065,1053,79,4,1061,1062,1066,1065,79,4,1062,1063,1067,1066,79,4,1063,1064,1068,1067,79,4,1064,1060,1069,1068,75,4,1054,1070,1071,1055,76,4,1072,1073,1074,1075,77,4,1060,1076,1071,1055,78,6,1060,1077,1078,1079,1080,1076,79,4,1060,1077,1081,1069,79,4,1077,1078,1082,1081,79,4,1078,1079,1083,1082,79,4,1079,1080,1084,1083,79,4,1080,1076,1085,1084,80,4,1070,1086,1087,1071,76,4,1088,1089,1090,1091,81,4,1076,1092,1087,1071,78,6,1076,1093,1094,1095,1096,1092,79,4,1076,1093,1097,1085,79,4,1093,1094,1098,1097,79,4,1094,1095,1099,1098,79,4,1095,1096,1100,1099,79,4,1096,1092,1101,1100,82,4,1102,1103,1104,1105,83,4,1106,1107,1108,1109,84,4,1110,882,877,874,85,4,1111,1112,1113,1114,12,4,1115,1116,1117,1118,13,4,1118,1117,1119,1120,14,4,1121,1115,1118,1120,15,4,1116,1122,1119,1117,84,4,1123,1092,1087,1086,85,4,1124,1125,1126,1127,12,4,1128,1129,1130,1131,13,4,1131,1130,1132,1133,14,4,1134,1128,1131,1133,15,4,1129,1135,1132,1130,86,4,1136,1137,1138,1139,87,4,1139,1138,1140,1141,88,4,1142,1136,1139,1141,89,4,1137,1143,1140,1138,90,4,1142,1143,1137,1136,91,4,1144,1145,1146,1147,92,4,1147,1146,1148,1149,86,4,1150,1151,1152,1153,87,4,1153,1152,1154,1155,88,4,1156,1150,1153,1155,89,4,1151,1157,1154,1152,90,4,1156,1157,1151,1150,91,4,1158,1159,1160,1161,92,4,1161,1160,1162,1163,86,4,1164,1165,1166,1167,87,4,1167,1166,1168,1169,88,4,1170,1164,1167,1169,89,4,1165,1171,1168,1166,90,4,1170,1171,1165,1164,91,4,1172,1173,1174,1175,92,4,1175,1174,1176,1177,86,4,1178,1179,1180,1181,87,4,1181,1180,1182,1183,88,4,1184,1178,1181,1183,89,4,1179,1185,1182,1180,90,4,1184,1185,1179,1178,91,4,1186,1187,1188,1189,92,4,1189,1188,1190,1191,86,4,1192,1193,1194,1195,87,4,1195,1194,1196,1197,88,4,1198,1192,1195,1197,89,4,1193,1199,1196,1194,90,4,1198,1199,1193,1192,91,4,1200,1201,1202,1203,92,4,1203,1202,1204,1205,86,4,1206,1207,1208,1209,87,4,1209,1208,1210,1211,88,4,1212,1206,1209,1211,89,4,1207,1213,1210,1208,90,4,1212,1213,1207,1206,91,4,1214,1215,1216,1217,92,4,1217,1216,1218,1219,86,4,1220,1221,1222,1223,87,4,1223,1222,1224,1225,88,4,1226,1220,1223,1225,89,4,1221,1227,1224,1222,90,4,1226,1227,1221,1220,91,4,1228,1229,1230,1231,92,4,1231,1230,1232,1233,86,4,1234,1235,1236,1237,87,4,1237,1236,1238,1239,88,4,1240,1234,1237,1239,89,4,1235,1241,1238,1236,90,4,1240,1241,1235,1234,91,4,1242,1243,1244,1245,92,4,1245,1244,1246,1247,93,4,1248,1249,1250,1251,94,4,1251,1250,1252,1253,95,4,1254,1248,1251,1253,96,4,1249,1255,1252,1250,97,4,1256,1257,1258,1259,98,4,1259,1258,1260,1261,99,4,1262,1256,1259,1261,100,4,1257,1263,1260,1258,101,4,1264,1265,1266,1267,102,4,1267,1266,1268,1269,103,4,1270,1264,1267,1269,104,4,1265,1271,1268,1266,101,4,1272,1273,1274,1275,102,4,1275,1274,1276,1277,103,4,1278,1272,1275,1277,104,4,1273,1279,1276,1274,101,4,1280,1281,1282,1283,102,4,1283,1282,1284,1285,103,4,1286,1280,1283,1285,104,4,1281,1287,1284,1282,101,4,1288,1289,1290,1291,102,4,1291,1290,1292,1293,103,4,1294,1288,1291,1293,104,4,1289,1295,1292,1290,101,4,1296,1297,1298,1299,102,4,1299,1298,1300,1301,103,4,1302,1296,1299,1301,104,4,1297,1303,1300,1298];
 const vertices=[];
 for(let j=0;j<xyz.length;j+=3)vertices.push([1700+xyz[j]/10000,xyz[j+1]/10000,-5.5+xyz[j+2]/10000]);
 for(let j=0;j<cells.length;){
   const c=palette[cells[j++]],n=cells[j++],v=[];
   for(let i=0;i<n;i++)v.push(vertices[cells[j++]]);
   face(v,'#'+c);
   faces[faces.length-1].materialOverride=0;
 }
 frontSign(1700,2.766,-3.38,'SPEEDY’S',.36,'#ffebbb');
 frontSign(1696.87,2.768,-3.38,'SANDWICH BAR',.173,'#ffe4ad');
 frontSign(1703.13,2.768,-3.38,'COFFEE & TEA',.173,'#ffe4ad');
 frontSign(1700,1.596,-5.245,'OPEN',.115,'#fff0c2');frontSign(1697.265,1.725,-5.19,'MENU',.131,'#ffe2a8');
}

for(let x of [1696.7,1703.55]){box(x,.11,-2.9,.62,.7,.65,'#94714f');ball(x,1.06,-2.9,.39,'#67805b');obstacles.push([x-.39,x+.39,-3.29,-2.51]);}
box(1700,4.35,-5.21,9.6,.14,.58,'#bcb7a7');for(let x=1695.4;x<1704.8;x+=.31)cyl(x,4.50,-4.97,.036,.76,'#3b443e',8);
person(1702,-1.5,'#496856','#d0a06d','barista');npc('speedys',1702,-1.5,'Café staff','英伦咖啡师');
spot('speedys',1700,3.65,-3.0,'☕','Speedy’s Café','神探剧集咖啡店取景地');spot('menu',1697,1.75,-3.0,'','sandwich menu','三明治菜单',true);

// Heathrow-inspired international arrivals hall (terminal-neutral study model): passport control, carousel, customs and rail onward.
district(1800,'#c0c9c6');box(1800,0,-13,36,7.6,.45,'#b7cbd0');
for(let x=1783;x<=1817;x+=2.6){box(x,0,-12.70,2.45,5.5,.09,'#7195a2');box(x+.05,0,-12.57,.13,7.25,.18,'#d2dedc')}
box(1820.7,0,-1.5,.16,6.9,23,'#93b4bd');
for(let z=-12.4;z<=9.4;z+=2.4)box(1820.54,0,z,.13,7.34,.10,'#c5d2d2');
box(1820.54,2.65,-1.5,.12,.10,23,'#d2dedc');
box(1820.54,0,-1.5,.16,.26,23,'#657a84');
for(let x of [1786,1793,1800,1807,1814]){cyl(x,0,-4,.28,7.5,'#a4adb0',16);box(x,7.4,-4,.64,.23,.7,'#d7dedb');obstacles.push([x-.28,x+.28,-4.28,-3.72])}
for(let z=-13;z<=10;z+=3.4){box(1801.5,7.7,z,38.5,.22,.22,'#a5b9c0');box(1801.5,7.47,z,35.5,.11,.16,'#ecede3')}
// Terminal-neutral enclosed concourse, retaining original three learning zones.
const hallL=1780.60,hallR=1820.70,hallBack=20.60,hallFront=-13.05,hallW=hallR-hallL,hallD=hallBack-hallFront,hallX=(hallL+hallR)/2,hallZ=(hallFront+hallBack)/2;
// A continuous acoustic-panel ceiling, with recessed neutral fixtures and seams.
box(hallX,7.63,hallZ,hallW+.42,.19,hallD+.38,'#b6c6c9');
for(let z=-10;z<20;z+=3.4){
 box(hallX,7.52,z,hallW,.065,.065,'#829aa3');
 for(let x of [1786,1794,1802,1810,1817]){
  box(x,7.36,z,3.05,.16,.56,'#728891');
  box(x,7.33,z,2.88,.06,.42,'#f2f2dc');
 }
}
// The original north and east glazing remain visible; neutral panels enclose
// the unbuilt west, rear, and the east extension behind the wayfinding board.
box(hallL,0,hallZ,.20,7.83,hallD,'#a1b8be');
box(hallR,0,15.05,.22,7.83,11.12,'#99b0b9');
box(hallX,0,hallBack,hallW+.12,7.83,.22,'#9eb4bd');
box(hallX,-.06,hallFront-.08,hallW+.60,7.91,.52,'#a7bfc7');
box(hallR+.08,-.06,hallZ,.38,7.91,hallD+.52,'#93b4bd');
box(hallL-.05,-.06,hallZ,.35,7.91,hallD+.52,'#a1b8be');
box(hallX,-.06,hallBack+.06,hallW+.6,7.91,.35,'#9eb4bd');
for(let x of [1780.76,1819.24])box(x,0,hallFront,1.86,7.83,.42,'#b7cbd0');
for(let z=hallFront+.7;z<hallBack;z+=3){
 box(hallL+.13,0,z,.14,7.8,.13,'#d3dedf');
 box(hallL+.16,1.0,z,.12,.10,2.84,'#829ba6');
}
for(let z=10.6;z<hallBack;z+=2.5){box(hallR-.14,0,z,.13,7.8,.13,'#d2dedc');box(hallR-.15,1.0,z,.1,.10,2.35,'#829ba6')}
for(let x=1782;x<1819;x+=3.2){
 box(x,0,hallBack-.15,.13,7.81,.16,'#d2dedc');
 box(x,1.0,hallBack-.17,3.05,.1,.13,'#829ba6');
}
box(hallX,0,hallBack-.20,hallW,.23,.18,'#707f85');
box(hallL+.18,0,hallZ,.17,.23,hallD,'#707f85');
box(hallR-.18,0,15.05,.17,.23,11.1,'#707f85');
// Architectural panels only; do not imply a particular terminal or live gate.
for(let x of [1785,1797,1809,1817]){
 box(x,.34,hallBack-.23,2.75,3.45,.12,'#607c89');
 box(x,.46,hallBack-.31,2.49,3.12,.06,'#8ba8b3');
 box(x,.52,hallBack-.36,.09,2.99,.04,'#c0cdd0');
 box(x,3.43,hallBack-.36,2.45,.085,.04,'#cad8d8');
}

// Compact two-line arrival signage with a separate interactive marker above it.
box(1794,4.92,-6.85,10.4,1.03,.10,'#293f58');
frontSign(1794,5.56,-6.73,'LONDON HEATHROW (LHR)',.39,'#f8e7b9');
frontSign(1794,5.15,-6.73,'ARRIVALS · PASSPORT CONTROL',.32,'#ede9d7');
for(let x of [1789.2,1798.8])box(x,5.95,-6.85,.065,1.67,.065,'#677e87');
// Original staffed study counters, not a reconstruction of a real border-control facility.
// A chamfered eight-sided shell gives the small desks volume without extra box stacks.
function arrivalBevel(x,z,y0,y1,w0,d0,w1,d1,col,top){
 const ring=(w,d,y)=>{const u=w/2,v=d/2,c=.13;return [[-u+c,-v],[u-c,-v],[u,-v+c],[u,v-c],[u-c,v],[-u+c,v],[-u,v-c],[-u,-v+c]].map(([a,b])=>[x+a,y,z+b])};
 const lo=ring(w0,d0,y0),hi=ring(w1,d1,y1);
 for(let i=0;i<8;i++){const j=(i+1)%8;face([lo[i],lo[j],hi[j],hi[i]],shade(col,[.79,.82,.88,.92,1.07,.92,.82,.79][i]))}
 if(top)face(hi,top);
}
for(let [n,x] of [1790,1794,1798].entries()){
 arrivalBevel(x,-8,0,.14,2.34,1.32,2.42,1.38,'#344853','#54666b');
 arrivalBevel(x,-8,.14,1.08,2.40,1.36,2.60,1.50,'#496677','#718993');
 // Inset blue fascia, satin metal strips and a pale solid-surface bevel.
 const y0=.24,y1=.99,z=-7.246;
 face([[x-1.05,y0,z],[x+1.05,y0,z],[x+1.15,y1,z],[x-1.15,y1,z]],'#365769');
 face([[x-1.12,.96,z+.005],[x+1.12,.96,z+.005],[x+1.12,.99,z+.005],[x-1.12,.99,z+.005]],'#aebec0');
 face([[x-1.04,.27,z+.005],[x+1.04,.27,z+.005],[x+1.04,.30,z+.005],[x-1.04,.30,z+.005]],'#819aa0');
 for(let u of [-.98,-.86,-.74,-.62,-.50])face([[x+u,.32,z+.008],[x+u+.035,.32,z+.008],[x+u+.035,.94,z+.008],[x+u,.94,z+.008]],'#4b6f80');
 arrivalBevel(x,-8,1.08,1.13,2.60,1.50,2.75,1.60,'#92a7aa',null);
 arrivalBevel(x,-8,1.13,1.22,2.75,1.60,2.70,1.56,'#bac8c7','#d6dfd8');
 // A low side screen and generic office kit preserve the face and pass-through.
 for(let sign of [-1,1]){box(x+sign*1.18,1.22,-8.05,.045,.38,.92,'#7c9298');box(x+sign*1.18,1.59,-8.05,.07,.04,.96,'#b4c7c8')}
 box(x+.66,1.22,-7.78,.46,.046,.28,'#647b83');
 box(x+.66,1.26,-7.80,.095,.15,.092,'#3a4f5b');
 box(x+.66,1.38,-7.80,.65,.415,.09,'#233d4b',-.08);
 box(x+.66,1.40,-7.854,.57,.35,.02,'#557786',-.08);
 box(x+.66,1.35,-7.744,.24,.05,.015,'#83999d',-.08);
 box(x+.1,1.22,-8.25,.46,.035,.22,'#5a6f75');
 box(x-.63,1.22,-7.52,.41,.055,.15,'#788e91');
 // Solid original counter collision extent preserved; no personal documents or data.
 obstacles.push([x-1.375,x+1.375,-8.8,-7.2]);
 plaque(x,3.25,-7.2,2.6,.51,'#30475b','PASSPORT CONTROL',.13);
 // Small desk number badge is ornamental, not a live service assignment.
 box(x-1.03,1.225,-7.55,.27,.23,.105,'#324a5a');
 frontSign(x-1.03,1.355,-7.49,'0'+(n+1),.13,'#f5e9be');
 person(x,-9,'#304d69','#c29b70','security');
}
for(let x of [1787,1791,1795,1799]){
 for(let z of [-2,1,4]){
  // Static broad foot, brushed upright, separate darker retractable head.
  cyl(x,0,z,.17,.055,'#899da1',8,.145);cyl(x,.055,z,.055,.88,'#a8b8bb',8);
  cyl(x,.935,z,.073,.095,'#455d6b',8);cyl(x,1.03,z,.067,.045,'#344a5a',8);
 }
 for(let z of [-2,1])box(x,1.005,z+1.5,.062,.06,2.88,'#416c87');
}
// Original, static inclined luggage carousel with rounded ends, separate steel skirt
// and charcoal tread slats. Generic airport teaching model; no live baggage allocation.
function baggageBelt(){
 const cx=1809,cz=-1;
 function ring(hx,hz,r){
  const result=[];
  for(let c=0;c<4;c++){
   let start=c*Math.PI/2,ex=c===0||c===3?hx-r:-hx+r,ez=c<2?hz-r:-hz+r;
   const arc=Array.from({length:7},(_,i)=>[ex+r*Math.cos(start+i*Math.PI/12),ez+r*Math.sin(start+i*Math.PI/12)]);
   result.push(...arc);
   let next=(c+1)%4,nx=next===0||next===3?hx-r:-hx+r,nz=next<2?hz-r:-hz+r,end=[nx+r*Math.cos(start+Math.PI/2),nz+r*Math.sin(start+Math.PI/2)],p=arc.at(-1),n=c%2===0?19:8;
   for(let i=1;i<=n;i++)result.push([lerp(p[0],end[0],i/(n+1)),lerp(p[1],end[1],i/(n+1))]);
  }return result;
 }
 const lower=ring(4.45,2.31,.56),outer=ring(4.50,2.35,.60),inner=ring(3.38,1.02,.52),island=ring(3.29,.94,.46);
 const pt=(q,y)=>[cx+q[0],y,cz+q[1]],tone=['#3e474a','#465053','#394347','#485155'];
 for(let i=0;i<outer.length;i++){
  let j=(i+1)%outer.length,lo=lower[i],L=lower[j],O=outer[i],P=outer[j],I=inner[i],J=inner[j],p=island[i],q=island[j];
  face([pt(lo,.05),pt(L,.05),pt(L,.15),pt(lo,.15)],'#303739');
  face([pt(lo,.15),pt(L,.15),pt(P,.55),pt(O,.55)],shade('#8f9da0',.86+.10*Math.cos(i*.4)));
  face([pt(O,.55),pt(P,.55),pt(P,.65),pt(O,.65)],'#b8c5c5');
  let u=[lerp(O[0],P[0],.04),lerp(O[1],P[1],.04)],v=[lerp(O[0],P[0],.96),lerp(O[1],P[1],.96)],f=[lerp(I[0],J[0],.04),lerp(I[1],J[1],.04)],g=[lerp(I[0],J[0],.96),lerp(I[1],J[1],.96)];
  face([pt(O,.65),pt(P,.65),pt(J,.90),pt(I,.90)],'#283137');
  face([pt(u,.659),pt(v,.659),pt(g,.909),pt(f,.909)],tone[i%4]);
  face([pt(I,.90),pt(J,.90),pt(q,.95),pt(p,.95)],'#aab7b8');
  face([pt(p,.95),pt(q,.95),[cx,.95,cz]],'#77898e');
 }
}
baggageBelt();
// Front and rear belt bags, deliberately unbranded; wheel, seam, handle and blank luggage tag.
function beltBag(x,z,h,col,rot=0){
 const y=.79,part=(u,v,w,W,H,D,c)=>box(x+u*Math.cos(rot)-w*Math.sin(rot),y+v,z+u*Math.sin(rot)+w*Math.cos(rot),W,H,D,c,rot);
 part(0,.02,0,.66,h,.34,col);part(0,.055,0,.70,h-.07,.29,col);part(0,h-.025,0,.65,.045,.32,shade(col,.85));
 for(let u of [-.21,0,.21])part(u,.13,.18,.023,h-.23,.018,shade(col,.75));
 part(0,.09,.175,.61,.033,.020,'#a3b2ab');
 for(let u of [-.12,.12])part(u,h-.008,0,.04,.09,.055,'#292f31');
 part(0,h+.08,0,.28,.043,.065,'#3d4546');
 for(let u of [-.24,.24])part(u,0,.02,.105,.09,.20,'#283438');
 part(.20,h-.10,.205,.11,.15,.023,'#d3bf8c');
}
beltBag(1806.80,.64,.60,'#3e7380',-.06);beltBag(1809.15,.62,.72,'#9d5147',.06);beltBag(1811.45,.62,.57,'#526857',-.06);
beltBag(1807.85,-2.68,.65,'#77704c',.08);beltBag(1810.50,-2.66,.73,'#464e70',-.04);
box(1809,3.03,-3.62,6.14,.065,.14,'#8296a0');
// Original teaching display: flight and belt align with the existing reading exercise.
// This is not a real airport allocation; keep the sign between task markers and bags.
box(1809,3.08,-3.62,6.14,1.18,.14,'#344957');
for(let x of [1806.52,1811.48])box(x,4.26,-3.62,.065,3.32,.065,'#758992');
box(1809,3.68,-3.535,5.86,.045,.025,'#81949a');
box(1809.65,3.19,-3.535,.045,.38,.025,'#81949a');
frontSign(1809,3.93,-3.505,'BAGGAGE RECLAIM',.36,'#f4de98');
frontSign(1808.02,3.39,-3.505,'STUDY A',.37,'#e9ece2');
frontSign(1810.95,3.39,-3.505,'BELT 5',.44,'#f4de98');
// One parked airport trolley: an original tubular metal frame, tray and wheels.
const trolleyX=1813.0,trolleyZ=3.2;
box(trolleyX,.19,trolleyZ,.64,.065,1.12,'#9babaf');
for(let z of [trolleyZ-.41,trolleyZ+.41])for(let x of [trolleyX-.265,trolleyX+.265]){
 cyl(x,0,z,.11,.17,'#394347',12);
 box(x,.15,z,.075,.14,.075,'#626f77');
}
for(let x of [trolleyX-.29,trolleyX+.29]){
 box(x,.21,trolleyZ,.048,.045,1.12,'#c2d0d3');
 box(x,.26,trolleyZ+.46,.055,.86,.055,'#b7c8cc');
 box(x,.26,trolleyZ-.48,.055,.36,.055,'#b7c8cc');
}
box(trolleyX,1.09,trolleyZ+.46,.66,.075,.065,'#344c56');
box(trolleyX,.59,trolleyZ-.48,.65,.055,.055,'#b7c8cc');
for(let i=0;i<5;i++)box(trolleyX-.24+i*.12,.26,trolleyZ,.025,.035,1.04,'#bccacc');
obstacles.push([trolleyX-.34,trolleyX+.34,trolleyZ-.59,trolleyZ+.59]);
person(1805.6,2.0,'#406271','#cfa878','station');npc('baggage',1805.6,2.0,'Baggage staff','行李服务');
// The nearby staff member was visible but had no collision footprint.
obstacles.push([1805.12,1806.08,1.70,2.32]);
friendlyStaff(1794,2.1,'#415571','#cfa878');npc('immigration',1794,2.1,'Border officer','入境官');
// A freestanding arrivals-to-rail directory, with a frame rather than floating boards.
for(let x of [1814.25,1819.75]){box(x,0,6.37,.13,4.36,.14,'#667c84');box(x,0,6.37,.48,.09,.46,'#829092')}
box(1817,1.56,6.35,6.1,2.69,.13,'#324b53');
plaque(1817,3.67,6.52,5.82,.46,'#263e50','TRAINS TO LONDON',.29,'#f9e6b1');
// Educational rail route schematic: examples, not terminal assignments,
// full lines, live times, prices or an official TfL map.
for(const [i,label,col,stops] of [[0,'HEATHROW EXPRESS','#795060',['HEATHROW','PADDINGTON']],[1,'ELIZABETH LINE','#7655a1',['HEATHROW','PADDINGTON','BOND STREET']],[2,'PICCADILLY LINE','#355d91',['HEATHROW','SOUTH KENSINGTON']]]){
 const y=2.99-i*.64;
 box(1817,y-.012,6.50,5.68,.59,.10,'#96a5a6');
 box(1817,y+.017,6.57,5.56,.54,.047,col);
 frontSign(1817,y+.433,6.607,label,.245,'#fff9ec');
 const xs=stops.length===3?[1815.85,1817,1818.15]:[1815.90,1818.05];
 box((xs[0]+xs.at(-1))/2,y+.266,6.609,xs.at(-1)-xs[0],.027,.018,'#ebdbc3');
 for(let j=0;j<xs.length;j++){
  box(xs[j],y+.226,6.62,.095,.095,.025,'#fff6dc',Math.PI/4);
  frontSign(xs[j],y+.088,6.641,stops[j],stops.length===3?.125:.145,'#fff6e4');
 }
}
frontSign(1817,1.60,6.45,'STUDY ROUTES  ·  CHECK LIVE SERVICE',.125,'#d0dfdd');
// Support the existing customs direction board, rather than leaving it floating over the walkway.
for(let x of [1785.7,1790.3]){box(x,0,6.4,.13,3.47,.14,'#667c84');box(x,0,6.4,.48,.09,.46,'#829092')}
plaque(1788,3.4,6.4,5.2,.7,'#224d54','CUSTOMS  ·  WAY OUT',.23);
spot('immigration',1794,6.80,-6.6,'🛂','Heathrow LHR','希思罗机场入境');spot('baggage',1809,5.04,-3.2,'🧳','Baggage reclaim','行李提取');
spot('airporttrain',1817,5.18,6.58,'🚆','Trains to London','机场铁路');spot('rail-directory',1817,2.65,6.72,'','Route board','近看线路牌',true);spot('customs',1788,5.7,6.5,'','customs','海关',true);spot('carousel',1810,2.2,-2.1,'','baggage carousel','行李转盘',true);

obstacles.push([1297.2,1302.8,-3.1,-.9],[1393.5,1406.5,-15.1,-6.65],[1399,1403,-6.5,-5.8],[1694.7,1705.3,-13,-5.1],[1197.3,1202.7,-12,-6.1],[1493,1498.05,-14,13],[1501.95,1507,-14,13],[1804.3,1813.7,-3.5,1.5],[1813.92,1820.08,6.19,6.69]);
// Seven Sisters coastline from a safe inland viewpoint. Scaled study model, not a route map.
const CHANNEL_START=faces.length;
district(1900,'#708764');
// Broad water surface, subtle wave ribbons, beach and soft blue headlands.
box(1900,-.035,-12,48,.075,33,'#608e99');
for(let j=0;j<35;j++){let x=1878+(j*7.819)%43,z=-20+(j*2.35)%25;box(x,.050,z,1.2+(j%5)*.4,.014,.045,j%3===0?'#b8d3d0':'#8db7bb')}
const coastEdge=x=>-5-(x-1884)*.40+1.65*Math.sin((x-1886)*Math.PI*2/5.3)+.16*Math.sin(x*1.8);
const ridge=x=>6.05+1.15*Math.tanh(1.6*Math.sin((x-1884)*Math.PI*2/5.3))+.36*Math.cos(x*.55);
for(let x=1884;x<1917;x+=.42){
 let xx=x+.42,z=coastEdge(x),zz=coastEdge(xx),h=ridge(x),hh=ridge(xx);
 // Irregular layered chalk face and exposed flint bands.
 let palette=['#dedbcc','#f3f1e4','#e8e6d9','#eceadd','#f1eee0','#f8f5e7'];
 for(let i=0;i<7;i++){let a=i/7,b=(i+1)/7,zz0=z+.15*Math.sin(x*2+i),zz1=zz+.15*Math.sin(xx*2+i);face([[x,h*a,zz0],[xx,hh*a,zz1],[xx,hh*b,zz1+.04],[x,h*b,zz0+.04]],palette[(i+Math.floor(x*1.9))%palette.length]);}
 face([[x,h,z],[xx,hh,zz],[xx,hh*.78,-20],[x,h*.78,-20]],['#779362','#7e9364','#879b67','#6e885a'][Math.floor(x*2)%4]);
 face([[x,h*.78,-20],[xx,hh*.78,-20],[xx,2.4,-23],[x,2.4,-23]],'#81976c');
 face([[x,h-.17,z+.045],[xx,hh-.17,zz+.045],[xx,hh+.08,zz+.045],[x,h+.08,z+.045]],'#6b8655');
}
for(let x=1884;x<1916.8;x+=.48){const z=coastEdge(x)+.39,zz=coastEdge(x+.48)+.39;face([[x,.071,z],[x+.48,.071,zz],[x+.48,.071,zz+.16],[x,.071,z+.16]],'#c5ddda');}
for(let j=0;j<75;j++){let x=1884.2+(j*2.813)%32,z=coastEdge(x)+.08,h=ridge(x),y=.25+(j*.631)%(h-.4);face([[x,y,z],[x+.09,y+.06,z+.04],[x+.16,y+.17,z+.04],[x+.03,y+.11,z+.02]],j%3===0?'#bfc2b9':'#fff8e9');}
for(let j=0;j<22;j++){let x=1885+(j*4.13)%31,z=coastEdge(x)+.62;box(x,.05,z,.58,.18,.38,j%2?'#ccc4ad':'#dfd9bd',j*.23);}
face([[1877,.02,6],[1923,.02,6],[1923,.02,25],[1877,.02,25]],'#9aa56e');
for(let x=1877;x<1923;x+=1.15){for(let z=6.5;z<24.8;z+=1.1){if(z>10&&z<13)continue;const k=Math.round((x+z)*7)%4;face([[x,.031,z],[x+1.12,.034,z],[x+1.06,.032,z+1.07],[x,.031,z+1.09]],['#8ca16a','#95a770','#81975f','#a1ab72'][k]);}}
for(let x=1881;x<1919;x+=1.4)box(x,.049,12,1.36,.014,2.05,'#b9b18a');
// The opening is a broad inland observation area, not a real route map.
// Continue the chalk-grass floor past the widest authored camera and connect
// the existing path to a meandering, lightly worn return trail.
{
 const pathX=z=>1900+.70*Math.sin((z-12)*.34)-.28*Math.sin(z*.67);
 for(let z=12.7;z<24.8;z+=.55){const Z=Math.min(24.85,z+.55),x=pathX(z),X=pathX(Z),r=.86+.11*Math.sin(z*1.7),R=.86+.11*Math.sin(Z*1.7);
  face([[x-r-.18,.042,z],[x-r,.048,z],[X-R,.048,Z],[X-R-.18,.042,Z]],'#a4a57a');
  face([[x-r,.049,z],[x+r,.049,z],[X+R,.049,Z],[X-R,.049,Z]],['#bfb28c','#c1b58f','#b9ad86'][Math.floor(z*7)%3]);
  face([[x+r,.048,z],[x+r+.18,.042,z],[X+R+.18,.042,Z],[X+R,.048,Z]],'#a4a57a');
 }
 for(let j=0;j<95;j++){let z=21+(j*1.733)%3.8,x=1880+(j*6.713)%40;if(Math.abs(x-pathX(z))<1.22)continue;
  let h=.12+(j%5)*.025;face([[x,.035,z],[x+.08,.035,z+.035],[x+.04,h,z-.04]],['#77925c','#b7b479','#83966b'][j%3]);
 }
}
const CHANNEL_END=faces.length;
// Continue the existing illustrative inland railing to the accessible sides.
// This is a visual safety cue only; the official park has no guaranteed fence.
for(let x of [1881,1883.4,1885.8,1888.2,1912.4,1914.8,1917.2,1919]){
 box(x,0,8.2,.12,.97,.12,'#716953');box(x,0,8.2,.19,.15,.19,'#8a8060');
}
for(let x of [1884.25,1915.75]){
 box(x,.78,8.2,7.5,.08,.08,'#5c6649');box(x,.39,8.2,7.5,.06,.06,'#627052');
}

for(let x=1889;x<1912;x+=2.4){box(x,0,8.2,.12,.97,.12,'#716953');box(x,0,8.2,.19,.15,.19,'#8a8060');}
box(1900,.78,8.2,23,.08,.08,'#5c6649');box(1900,.39,8.2,23,.06,.06,'#627052');
const CHANNEL_TUFTS=faces.length;
for(let j=0;j<160;j++){let x=1879+(j*7.37)%42,z=6.2+(j*3.57)%15;if(z>10.3&&z<13.4)continue;let h=.13+(j%5)*.029;face([[x,0,z],[x+.10,0,z+.04],[x+.06,h,z-.02]],j%2?'#718850':'#b1aa69');}
const CHANNEL_TUFT_END=faces.length;
// Original study signage: a timber fingerpost and an illustrated coast-safety panel.
// Educational cues, not real direction arrows or a scale representation of a safe distance.
box(1896,0,11,.16,2.13,.16,'#736445');
box(1896,1.55,11.1,2.34,.55,.13,'#355849');
box(1896,1.60,11.18,2.18,.45,.045,'#456c54');
frontSign(1896,1.91,11.23,'SOUTH DOWNS',.16,'#f0e5c8');
frontSign(1896,1.72,11.23,'FOOTPATH',.16,'#f0e5c8');
for(const x of [1902.41,1904.77])box(x,0,10.8,.17,2.30,.17,'#736445');
box(1903.59,1.16,10.91,3.02,1.18,.12,'#40594d');
box(1903.59,1.23,11.00,2.88,1.04,.045,'#eee6d0');
box(1903.59,2.01,11.04,2.82,.25,.035,'#40594d');
frontSign(1903.59,2.13,11.08,'CLIFF SAFETY',.18,'#fff6de');
face([[1902.41,1.43,11.081],[1902.83,1.43,11.081],[1902.62,1.86,11.081]],'#bd613a');
face([[1902.59,1.51,11.085],[1902.65,1.51,11.085],[1902.64,1.73,11.085],[1902.60,1.73,11.085]],'#fff6de');
frontSign(1903.77,1.78,11.08,'KEEP TO THE PATH',.145,'#304e42');
frontSign(1903.77,1.58,11.08,'AT LEAST 5 m',.15,'#304e42');
frontSign(1903.77,1.40,11.08,'FROM EDGE & BASE',.12,'#304e42');
person(1902,11.5,'#3d665f','#c8a077','traveller');npc('hiking',1902,11.5,'Coast guide','地理与徒步英语');
spot('hiking',1900,4.8,-7,'🌊','Seven Sisters','白崖与海峡');spot('chalk',1895,5.0,-8,'','chalk cliffs','白垩岩',true);spot('channel',1905,1.0,0,'','English Channel','英吉利海峡',true);spot('path',1896,2.08,11.2,'','footpath','步道',true);

// York city micro-scene: Shambles Market and distant Gothic Minster skyline.
district(2000,'#aaa493');cobbles(2000,-13,22,40,['#b5aa98','#a99e8d','#c5baa9','#918f83']);
const minsterStone='#c5bda8',minsterTrim='#e2d7bd',minsterShade='#a69a85';
// Original west-front study: pointed arches and the Heart of Yorkshire's stone tracery.
// Keep the existing city footprint, wayfinding, lessons and open walking aisle.
{
 const X=2000,Z=-11.47,stone=minsterStone,trim=minsterTrim,shadow='#817969',glass='#394b50',oak='#443a31';
 function arch(cx,y,z,w,h,shade,fill,detail=true){
  const shoulder=y+h*.62,half=w/2;
  function curve(sign,d=0){let pts=[[cx+sign*(half+d),y-d,z],[cx+sign*(half+d),shoulder,z]];for(let j=1,n=w>=2.8?12:6;j<=n;j++){const t=j/n;pts.push([cx+sign*(half+d)*(1-Math.pow(t,1.65)),shoulder+(y+h+d-shoulder)*t,z]);}return pts}
  const l=curve(-1),r=curve(1),outer=[...l,...r.slice(0,-1).reverse()];
  const centre=[cx,y+h*.36,z];for(let j=0;j<outer.length;j++)face([centre,outer[j],outer[(j+1)%outer.length]],fill);
  for(let side of [-1,1]){const i=curve(side),o=curve(side,.13);for(let j=0;j<i.length-1;j++){
   const q=i[j],p=i[j+1],u=o[j],v=o[j+1];face([[q[0],q[1],z+.07],[p[0],p[1],z+.07],[v[0],v[1],z+.13],[u[0],u[1],z+.13]],shade);
   if(w>=2.8)ribbon([q[0],q[1],z+.12],[p[0],p[1],z+.12],.065,shadow);
   if(w>=2.8)face([[q[0],q[1],z],[p[0],p[1],z],[p[0],p[1],z+.07],[q[0],q[1],z+.07]],shadow);
  }}
  if(detail){for(let k=-1;k<=1;k++)box(cx+k*w*.24,y+.055,z+.09,.055,h*.61,.07,shade);for(let j=1;j<5;j++)box(cx,y+j*h*.12,z+.08,w*.94,.027,.025,'#726e63');}
 }
 box(X,0,-18,16.8,7.5,10,stone);roof(X,7.5,-18,16.9,10.4,3.7,'#696c65');
 for(let x of [1993,2007]){
  box(x,0,-14,4.35,12.3,4.5,stone);
  for(let y of [2.1,6.0,9.0,11.5]){box(x,y,-14,4.57,.20,4.62,trim);box(x,y+.19,-14,4.46,.055,4.55,shadow);}
  for(let y of [3.05,7.93]){arch(x-.60,y,-11.70,.85,3.35,trim,glass,false);arch(x+.60,y,-11.70,.85,3.35,trim,glass,false);for(let a=.32;a<2.10;a+=.26)box(x,y+a,-11.60,1.99,.072,.08,'#71695b');}
  arch(x,.42,-11.68,1.95,2.55,trim,oak,false);
  for(let dx of [-1.65,1.65]){box(x+dx,0,-11.54,.33,11.8,.48,minsterShade);box(x+dx,1.2,-11.32,.54,.5,.44,trim);box(x+dx,11.9,-14,.47,1.6,.42,stone);cyl(x+dx,13.5,-14,.25,1.2,trim,6,.02);}
  for(let dx of [-1.72,1.72])for(let zz of [-16,-12.0]){box(x+dx,11.9,zz,.6,.61,.62,shadow);cyl(x+dx,12.51,zz,.27,2.0,stone,6,.07);cyl(x+dx,14.4,zz,.16,.75,trim,6,.02);}
  for(let dx=-1.6;dx<1.6;dx+=.46){box(x+dx,12.18,-11.84,.18,.47,.2,trim);box(x+dx,6.3,-11.54,.12,.47,.09,shadow);}
 }
 box(X,0,-12.2,9.65,10.4,1.2,stone);face([[X-4.8,10.4,Z],[X+4.8,10.4,Z],[X,12.05,Z]],trim);
 // Deep recessed door and nested stone mouldings.
 arch(X,.48,Z+.02,3.50,3.55,trim,oak,false);arch(X,.51,Z+.23,2.85,3.03,'#cbbb9f',oak,false);
 box(X,.55,Z+.35,.13,2.15,.10,shadow);for(let d of [-1,1]){for(let h of [.85,1.50]){box(X+d*.67,h,Z+.36,.89,.075,.08,'#77624a');}ball(X+d*.26,1.65,Z+.43,.06,'#b9a16b');}
 box(X,4.13,Z+.18,8.95,.24,.36,shadow);box(X,4.36,Z+.18,9.05,.19,.36,trim);
 // Great West Window: large pointed silhouette, colourful restrained glazed panels, real stonework heart.
 arch(X,4.69,Z+.07,4.50,5.72,trim,'#3c5158',false);
 for(let k=-3;k<=3;k++){
  const u=X+k*.57;for(let row=0;row<5;row++){let y=4.77+row*.55;box(u,y,Z+.12,.48,.48,.035,['#405564','#646e71','#7c6c65','#53696c','#666779'][((k+3)*3+row*2)%5]);}
  if(k<3)box(u+.285,4.75,Z+.19,.095,2.88,.115,trim);
 }
 for(let j=1;j<=5;j++)box(X,4.75+j*.55,Z+.20,4.06,.046,.07,'#9a907e');
 function trace(points,width,col,z=Z+.26){for(let j=0;j<points.length-1;j++)ribbon([X+points[j][0],points[j][1],z],[X+points[j+1][0],points[j+1][1],z],width,col)}
 const heart=[];for(let j=0;j<=48;j++){const t=j*2*Math.PI/48;heart.push([1.30*Math.pow(Math.sin(t),3),8.56+(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))*.085]);}
 trace(heart,.17,shadow);trace(heart,.103,trim,Z+.30);
 for(let d of [-1,1]){trace([[d*2.02,7.51],[d*1.47,8.14],[d*1.36,8.7],[d*1.0,9.42],[0,10.23]],.13,trim);trace([[d*.57,7.48],[d*.45,7.81],[d*.34,7.94]],.11,trim);trace([[d*1.68,7.48],[d*1.55,8.10],[d*1.19,8.42]],.10,trim);}
 // Flanking tall sculpted bays, buttresses and carved string course.
 for(let d of [-1,1]){let x=X+3.76*d;arch(x,.75,Z+.05,1.13,2.8,trim,oak,false);arch(x,5.03,Z+.05,1.12,4.2,trim,glass,false);
  for(let dx of [-.73,.73]){box(x+dx,.35,Z+.24,.21,9.78,.28,shadow);box(x+dx,.35,Z+.39,.13,9.78,.16,trim);box(x+dx,9.85,Z+.33,.33,.34,.33,trim);cyl(x+dx,10.15,Z+.33,.18,.8,trim,6,.015);}
 }
 for(let j=-8;j<=8;j++){const xx=X+j*.49;box(xx,4.40,Z+.42,.23,.11,.23,trim);}
}
box(2000,0,-11.06,20,.22,1.25,'#9f9988');box(2000,.22,-11.28,19,.24,1.1,minsterTrim);
for(let x of [1980,1986,2014,2020]){building(x,-13,6,6,6.6+(Math.abs(x)%4)*.55,'#92705f','#394b42','#d2c2a6','#525954');}
for(let x of [1985,2014])tree(x,-6,.81);
// Original craft examples for the near gift-stall observation, inspired by the
// kinds of artisan crafts found at the market, not a specific real trader.
function yorkGiftBowl(x,y,z){
 const n=16,profile=[[0,.20],[.05,.24],[.14,.36],[.29,.45],[.35,.47],[.365,.43],[.32,.40],[.20,.30],[.125,.16],[.115,.035]];
 const rings=profile.map(([h,r])=>Array.from({length:n},(_,i)=>{const a=i*Math.PI*2/n;return[x+r*Math.cos(a),y+h,z+r*Math.sin(a)]}));
 for(let j=0;j<rings.length-1;j++)for(let i=0;i<n;i++){
  const k=(i+1)%n,col=['#a77544','#b88953','#c79a63','#a77b4d','#e2b982','#b88d5b','#a87d4b','#986d40','#936337'][j];
  face([rings[j][i],rings[j][k],rings[j+1][k],rings[j+1][i]],shade(col,.93+.07*Math.cos(i*Math.PI*2/n)));
 }
 for(let i=0;i<n;i++){const k=(i+1)%n;face([rings.at(-1)[i],rings.at(-1)[k],[x,y+.115,z]],'#9a7148')}
 // two understated turned grooves, no photo textures.
 for(const [h,r] of [[.088,.291],[.254,.427]])for(let i=0;i<n;i++){
  const a=i*Math.PI*2/n,b=(i+1)*Math.PI*2/n;
  face([[x+r*Math.cos(a),y+h,z+r*Math.sin(a)],[x+r*Math.cos(b),y+h,z+r*Math.sin(b)],[x+(r+.004)*Math.cos(b),y+h+.012,z+(r+.004)*Math.sin(b)],[x+(r+.004)*Math.cos(a),y+h+.012,z+(r+.004)*Math.sin(a)]],'#875f3c');
 }
}
function yorkGiftCandle(x,y,z,r,h,c){
 cyl(x,y,z,r,h,c,12,r);cyl(x,y+h,z,r*.95,.027,'#e8ddbe',12,r*.95);
 cyl(x,y+h+.027,z,.017,.041,'#786b50',6,.012);
 // small unbranded warm paper label.
 box(x,y+h*.30,z+r*.985,r*1.15,h*.38,.014,'#e2cfac');
}
function yorkCraftCard(x,y,z,w,h,kind){
 // Leaning folded original paper art on a shallow wood stand; geometric skyline,
 // foliage and print borders are original, not merchant designs.
 const a=.24;const P=(u,v)=>[x+u,y+v,z-v*a];
 face([P(-w/2,0),P(w/2,0),P(w/2,h),P(-w/2,h)],'#efe3c7');
 face([P(w/2,0),P(w/2,h),[x+w/2,y,z-h*a-.10]],'#c5b895');
 const inr=w*.38,lo=.10*h,hi=.86*h;
 const F=(u,v)=>{let p=P(u,v);p[2]+=.012;return p};
 face([F(-inr,lo),F(inr,lo),F(inr,hi),F(-inr,hi)],kind===0?'#96aeb0':'#b6bf97');
 if(kind===0){
  for(const u of [-.26,.12]){const l=u*w,r=(u+.14)*w,top=h*(u<0?.65:.75);face([F(l,h*.24),F(r,h*.24),F(r,top),F(l,top)],'#d7c9a6');face([F(l,top),F(r,top),F((l+r)/2,top+h*.12)],'#6d7866')}
  face([F(-w*.33,h*.24),F(w*.33,h*.24),F(w*.33,h*.33),F(-w*.33,h*.33)],'#786856');
 }else for(let k=0;k<5;k++){
  let u=(k-2)*w*.12,v=h*(.35+k%2*.15);
  face([F(u-w*.065,v),F(u,v+h*.22),F(u+w*.065,v),F(u,v-h*.08)],k%2?'#566b4c':'#789064');
 }
}
// Open-air stalls, pitched canvas, baskets and original wayfinding board.
for(let side of [-1,1])for(let j=0;j<3;j++){
 const x=2000+side*(5.5+j*.15),z=6.5-j*6,col=['#69423d','#3d5d51','#82704f'][j];
 // Counter, posts and front sign have physical footprints; leave central aisle and gaps.
 obstacles.push([x-2.475,x+2.475,z-1.25,z+1.47]);
 box(x,0,z,4.8,.78,2.4,'#624a38');box(x,.78,z,4.95,.15,2.5,'#a08356');
 for(let dx of [-2.32,2.32])for(let dz of [-1.12,1.12])box(x+dx,0,z+dz,.14,2.85,.15,'#665541');
 roof(x,2.83,z,4.95,2.63,.87,col);
 for(let k=0;k<8;k++){let xx=x-2.1+k*.60;box(xx,2.72,z+1.36,.40,.25,.07,k%2?'#d4be90':col);}
 // Soft baked contact colours and striped canvas on the forward and rear pitches.
 face([[x-2.45,.035,z-1.35],[x+2.45,.035,z-1.35],[x+2.45,.035,z+1.39],[x-2.45,.035,z+1.39]],'#8a7e6d');
 for(let k=0;k<8;k++){let l=x-2.475+k*4.95/8,r=l+4.95/8;if(k%2===0){face([[l,2.837,z+1.315],[r,2.837,z+1.315],[r,3.710,z],[l,3.710,z]],'#d4be90');face([[l,2.837,z-1.315],[r,2.837,z-1.315],[r,3.710,z],[l,3.710,z]],'#c6af87');}}
 // The three existing traders sell different goods, not identical balls in baskets.
 for(let k=0;k<3;k++){
  const xx=x-1.55+k*1.50;
  if(j===0&&side===1){
   // A curated display: low open bowl, unlit candles, folded greeting cards.
   // Keep the original locked stall footprint and tabletop top at .93.
   if(k===0){
    box(xx,.93,z+.39,1.13,.11,1.18,'#d5bd8b');yorkGiftBowl(xx,1.04,z+.38);
    frontSign(xx,1.00,z+1.00,'WOODEN BOWL',.105,'#413e33');
   }else if(k===1){
    box(xx,.93,z+.27,1.26,.11,1.03,'#d6c6a3');
    yorkGiftCandle(xx-.32,1.04,z+.42,.21,.44,'#b98d64');yorkGiftCandle(xx+.19,1.04,z+.47,.24,.33,'#879c8b');
    yorkGiftCandle(xx+.34,1.04,z-.02,.19,.51,'#ded1b6');
    frontSign(xx,1.00,z+.94,'CANDLES',.115,'#413e33');
   }else{
    box(xx,.93,z+.39,1.12,.12,1.16,'#b7976e');box(xx,1.05,z+.01,1.0,.11,.72,'#76583d');
    yorkCraftCard(xx-.26,1.16,z+.40,.45,.62,0);yorkCraftCard(xx+.25,1.16,z+.39,.45,.54,1);
    box(xx,1.05,z+.78,.98,.065,.22,'#a47e55');frontSign(xx,1.00,z+1.00,'CARDS',.115,'#413e33');
   }
  }else if(j===0){for(let m=0;m<3;m++){const gx=xx-.30+m*.30,gz=z+.23+(m%2)*.34,hh=.23+.08*(m%2),cc=['#a5674d','#a3b19d','#d5c39a'][m];box(gx,.93,gz,.25,hh,.27,cc);box(gx,.93+hh,gz,.27,.035,.29,'#e4d7b6');box(gx,.93+hh+.036,gz,.048,.013,.30,'#7b5440');box(gx,.93+hh+.036,gz,.26,.013,.042,'#7b5440');}}
  else if(j===1){for(let m=0;m<3;m++){const gx=xx-.32+m*.32,gz=z+.25+(m%2)*.32,cc=['#d8c7a8','#d7e0cb','#99aaa4'][m];cyl(gx,.93,gz,.13,.035,'#8e8065',8,.13);cyl(gx,.965,gz,.082,.20,cc,8,.105);cyl(gx,1.168,gz,.079,.012,'#71503b',8);box(gx+.112,1.03,gz,.066,.095,.045,cc);}}
  else{box(xx,.93,z+.36,1.05,.18,.70,'#896943');for(let m=0;m<5;m++){let gx=xx-.35+(m%3)*.34,gz=z+.20+Math.floor(m/3)*.29;ball(gx,1.20,gz,.12,['#a96244','#b6a15e','#66834f'][(k+m)%3]);box(gx,1.30,gz,.025,.065,.03,'#536840');}}
 }
 plaque(x,2.32,z+1.40,3.75,.36,'#344b40',j===0?'LOCAL GIFTS':j===1?'TEA & COFFEE':'FRESH PRODUCE',.21);
 for(let k=0;k<8;k++){let xx=x-2.1+k*.6;ball(xx,2.53,z+1.43,.055,'#f3d49a');festiveLights.push([xx,2.53,z+1.43]);}
}
// The wayfinding board is at eye height; do not walk through it.
obstacles.push([1994.3,1997.7,10.9,11.2]);
box(1996,0,11,0.16,3.1,.18,'#574b38');box(1996,1.65,11.0,3.4,1.85,.15,'#423e35');box(1996,1.78,11.10,3.1,1.57,.04,'#d6cbb0');
frontSign(1996,3.02,11.20,'SHAMBLES MARKET',.22,'#2b4439');frontSign(1996,2.68,11.18,'YORK MINSTER  ↑',.17,'#594b37');frontSign(1996,2.28,11.18,'YOU ARE HERE',.16,'#594b37');
for(let x of [1988,2012])lamp(x,11.4);
memoryLayer(()=>{for(let j=0;j<24;j++){let x=1993+j*.6,y=4.8-.5*Math.sin(j/23*Math.PI);ball(x,y,5.2,.068,j%4===0?'#be5e4d':'#f4d493');festiveLights.push([x,y,5.2]);}});
person(2002,8.0,'#435f51','#c6a483','local');npc('yorkmarket',2002,8.0,'Market guide','问路和地标');

// Independent travel bookshop interior. Original geometry; not a copy of any shop or film set.
district(2700,'#a58c72');
// Staggered boards with static warm light / contact-colour approximation.
// Per-vertex colours are prepared once, not a dynamic shadow or path-traced GI pass.
box(2700,0,0,13.0,.08,13.8,'#8b6748');
{
 const xMin=2693.5,xMax=2706.5,zMin=-6.9,zMax=6.9,rows=27,step=(xMax-xMin)/rows;
 const furniture=[[2697.15,2702.85,-2.70,-.25],[2693.5,2696.6,1.50,2.9],[2693.6,2706.4,-6.8,-5.72]];
 const dBox=(x,z,r)=>Math.hypot(Math.max(r[0]-x,0,x-r[1]),Math.max(r[2]-z,0,z-r[3]));
 function light(x,z,base){
  const warm=Math.min(1.15,[2697,2703].reduce((sum,lx)=>sum+Math.exp(-((x-lx)**2+(z+1.5)**2)/15),0));
  const contact=Math.max(...furniture.map(r=>Math.exp(-(dBox(x,z,r)**2)/.48)));
  const edge=Math.exp(-(Math.min(x-xMin,xMax-x,z-zMin,zMax-z)**2)/.65);
  const k=1-.13*contact-.07*edge;
  return [Math.min(255,base[0]*k+warm*18),Math.min(255,base[1]*k+warm*10),Math.min(255,base[2]*k+warm*2)].map(v=>v/255).concat(1);
 }
 for(let row=0;row<rows;row++){
  let n=0,z=zMin,offset=(row%4)*.63;
  while(z<zMax-.001){
   const width=n===0?(offset||2.65):2.15+((row*11+n*7)%3)*.41;
   const end=Math.min(zMax,z+width),a=xMin+row*step+.009,b=xMin+(row+1)*step-.009,lo=z+.010,hi=end-.010;
   const vary=((row*17+n*11)%9)-4,base=[178+vary*2.1,139+vary*1.8,100+vary*1.4];
   if(hi>lo){const parts=Math.ceil((hi-lo)/.65);for(let j=0;j<parts;j++){
    const t=lerp(lo,hi,j/parts),u=lerp(lo,hi,(j+1)/parts),v=[[a,.105,u],[b,.105,u],[b,.105,t],[a,.105,t]];
    const vc=v.map(q=>light(q[0],q[2],base));
    const rgb=[0,1,2].map(k=>Math.round(vc.reduce((tot,c)=>tot+c[k],0)/4*255));
    face(v,'rgb('+rgb.join(',')+')');const f=faces[faces.length-1];f.vertexColours=vc;f.materialOverride=4;
   }}
   z=end;n++;
  }
 }
}
box(2700,0,-6.8,13,5.45,.28,'#728275');
// Inward ceiling surface: box() normally omits the underside.
box(2700,5.25,-.20,13.0,.20,13.45,'#d3be9f');
face([[2693.48,5.25,-6.94],[2706.52,5.25,-6.94],[2706.52,5.25,6.72],[2693.48,5.25,6.72]],'#d9cbb0');
for(let z of [-5.2,-2.6,0,2.6,5.2])box(2700,4.94,z,13,.31,.22,'#8c6b4e');
box(2693.6,0,-.25,.25,5.45,13,'#d8c9aa');
box(2706.4,0,-.25,.25,5.45,13,'#d8c9aa');
// Cornice and skirting join the room planes without shifting the walkable envelope.
for(let x of [2693.78,2706.22]){
 box(x,5.02,-.15,.20,.18,13.40,'#a88a66');
 box(x,5.18,-.15,.27,.07,13.40,'#e1ccb0');
 box(x,.105,-.15,.11,.15,13.40,'#8f7053');
}
box(2700,5.02,-6.62,12.75,.18,.18,'#a58c70');
box(2700,5.18,-6.62,12.75,.07,.24,'#d9cbb5');

// The original room was open to the featureless world behind the entry camera.
// Finish its interior-facing shopfront and keep the existing book/return tasks.
{
 const z=6.58,wood='#3a5142',bead='#a48a62',wall='#d9c7ab',glass=['#75949a','#8ca6a7','#6a888d'];
 // An uninterrupted backing plane behind the illustrative opaque shop glazing.
 box(2700,0,z+.17,13.1,5.45,.12,wall);
 for(const x of [2693.6,2706.4])box(x,0,6.35,.25,5.45,.47,wall);
 box(2700,4.10,z,12.8,1.36,.26,wall);
 box(2700,4.03,z-.18,12.9,.13,.16,bead);
 box(2700,4.91,z-.17,12.9,.16,.25,'#8b7051');
 // Front windows: inset coloured glazing, frame, sill and painted wainscot.
 for(const x of [2696.46,2703.54]){
  box(x,0,z,5.21,1.06,.26,wood);
  box(x,1.06,z-.16,5.34,.16,.33,'#b69b73');
  box(x,1.22,z,5.21,2.76,.22,'#334b45');
  for(let col=0;col<4;col++)for(let row=0;row<2;row++){
   const X=x-1.88+col*1.255,Y=1.38+row*1.26;
   box(X,Y,z-.142,1.15,1.16,.045,glass[(col+row)%glass.length]);
   // Narrow, softly coloured glass accents; no claim of live mirror reflection.
   face([[X-.51,Y+.18,z-.168],[X-.39,Y+.18,z-.168],[X+.44,Y+1.12,z-.168],[X+.31,Y+1.12,z-.168]],'#9cb8b8');
  }
  for(const dx of [-2.54,-1.28,0,1.28,2.54])box(x+dx,1.15,z-.18,.075,2.84,.15,wood);
  box(x,2.48,z-.18,5.21,.08,.15,wood);
  for(let j=0;j<4;j++){
   const xx=x-1.88+j*1.255;
   box(xx,.15,z-.164,1.13,.65,.09,'#506452');
   box(xx,.23,z-.22,.94,.49,.04,'#3f5848');
  }
  box(x,.04,z-.19,5.38,.085,.18,'#a08462');
 }
 // Closed double doors, with individual stiles, panel relief, bevel-like trims and brass handles.
 box(2700,0,z,1.9,4.06,.27,'#283f38');
 for(const x of [2699.54,2700.46]){
  box(x,.08,z-.17,.86,3.04,.12,wood);
  box(x,.27,z-.25,.66,.62,.065,'#607667');box(x,.34,z-.292,.50,.46,.036,'#344d40');
  box(x,1.02,z-.245,.66,1.91,.055,'#adc1be');
  for(const y of [1.12,2.08])box(x,y,z-.286,.56,.84,.025,y>2?'#8ca6a7':'#6e8e92');
  box(x,1.04,z-.305,.06,1.90,.045,wood);box(x,1.98,z-.30,.70,.075,.05,wood);
  box(x-.03,.96,z-.32,.10,.16,.055,'#bda06c');ball(x-.03,1.37,z-.35,.045,'#d1b575');
 }
 for(const x of [2699.06,2700.94])box(x,0,z-.20,.16,4.02,.20,'#ac9369');
 box(2700,3.12,z-.22,1.95,.14,.23,bead);
 box(2700,3.33,z-.19,1.55,.47,.18,'#314a40');
 frontSign(2700,3.59,z-.32,'EXIT',.27,'#f3e2b7');
 // A real threshold, not a walkable balcony outside the authored space.
 box(2700,.135,5.87,1.68,.045,.73,'#705b45');
 for(let i=0;i<9;i++)box(2699.28+i*.18,.18,5.87,.028,.012,.66,'#9b7e57');
}

const bookCols=['#47615b','#b88a44','#8e4d46','#687e9b','#d3b78a','#775e80','#4b626d'];
function nhShelf(x,z,w){
 box(x,.10,z,w,3.65,.38,'#604332');
 for(let y of [.23,1.08,1.95,2.8,3.70])box(x,y,z+.23,w,.10,.66,'#8f6645');
 for(let dx of [-w/2+.06,w/2-.06])box(x+dx,.16,z+.22,.13,3.54,.66,'#674937');
 for(let r=0;r<4;r++)for(let i=0;i<Math.floor(w/.21)-2;i++){
   let b=x-w/2+.29+i*.21,h=.37+((i*13+r*7)%4)*.095;
   box(b,.35+r*.86,z+.48,.15,h,.25,bookCols[(i+r*3)%bookCols.length]);
   box(b,.49+r*.86,z+.62,.10,.026,.03,'#e1c994');
 }
}
nhShelf(2696.5,-6.35,5.4);nhShelf(2703.5,-6.35,5.4);
plaque(2700,4.12,-6.60,6.2,.65,'#264f4b','TRAVEL BOOKS',.37,'#f1d6a0');
// Central display: three generic books with original covers and shelf labels.
box(2700,.12,-1.5,5.4,.95,2.2,'#8c6448');
box(2700,1.09,-1.5,5.62,.14,2.3,'#d7b68b');
// Recessed display-table joinery is within the existing collider.
box(2700,.13,-.396,5.32,.105,.032,'#664934');
for(let x of [2698.28,2700,2701.72]){
 box(x,.30,-.385,1.57,.52,.043,'#73553e');
 box(x,.36,-.357,1.42,.39,.031,'#a07953');
 box(x,.75,-.337,.12,.036,.035,'#c4a16c');
}

// Original tilted display editions corresponding to the three existing bookshop choices.
// Each cover shares the teaching price and colour; no real title/cover reproduction.
for(let i=0;i<3;i++){
 const x=2698.4+i*1.6,c=['#346451','#9b634c','#426d89'][i],ink=['#d6c18b','#f0d5b2','#d6dce3'][i];
 const P=(u,v,t=0)=>[x+u,1.43+v*.88+t*.72,-.80-v*.49+t*.42];
 const quad=(u,v,U,V,t,col)=>face([P(u,v,t),P(U,v,t),P(U,V,t),P(u,V,t)],col);
 const cover=(u,v,U,V,col)=>quad(u,v,U,V,.124,col);
 // Three timber easels bear the back of the cover within the existing table.
 for(const u of [-.40,.40]){
  face([[x+u-.035,1.23,-.92],[x+u-.035,1.23,-1.86],P(u-.035,1.19,-.025)],'#73553e');
  face([[x+u+.035,1.23,-.92],P(u+.035,1.19,-.025),[x+u+.035,1.23,-1.86]],'#967451');
  face([[x+u-.035,1.23,-1.86],[x+u+.035,1.23,-1.86],P(u+.035,1.19,-.025),P(u-.035,1.19,-.025)],'#856244');
 }
 // Sloped cover, ivory page block and back board; near and far edges are genuine surfaces.
 quad(-.60,0,.60,1.37,0,c);quad(-.58,.025,.58,1.345,.105,'#f3e3c2');
 for(const [u,v,U,V] of [[-.58,.025,.58,.025],[.58,.025,.58,1.345],[.58,1.345,-.58,1.345],[-.58,1.345,-.58,.025]])face([P(u,v,0),P(U,V,0),P(U,V,.105),P(u,v,.105)],'#e5d5b1');
 quad(-.61,-.018,.61,1.38,.12,c);
 // Thin printed frame and distinctive original pictograms.
 for(const [u,v,U,V] of [[-.52,.075,.52,.10],[-.52,1.26,.52,1.285],[-.52,.10,-.49,1.26],[.49,.10,.52,1.26]])cover(u,v,U,V,ink);
 if(i===0){
  cover(-.36,.22,.36,.25,ink);cover(-.13,.25,.13,.86,ink);
  face([P(-.18,.87,.124),P(0,1.10,.124),P(.18,.87,.124)],ink);
  cover(-.038,.68,.038,.78,c);cover(-.32,.28,-.19,.53,ink);cover(.21,.28,.34,.57,ink);
 }else if(i===1){
  face([P(-.30,.34,.124),P(.32,1.04,.124),P(.28,.71,.124),P(-.02,.44,.124)],ink);
  face([P(-.30,.34,.125),P(-.01,.73,.125),P(.32,1.04,.125),P(-.26,.32,.125)],'#f9e7cf');
  for(let j=0;j<3;j++)cover(-.32,.20+j*.055,.32-j*.08,.216+j*.055,ink);
 }else{
  for(const [u,v,U,V] of [[-.38,.23,-.09,.58],[-.38,.69,-.09,.98],[.03,.23,.36,.46],[.03,.59,.36,.98]])cover(u,v,U,V,'#7693a2');
  cover(-.07,.18,-.015,1.05,ink);cover(-.42,.51,.42,.56,ink);
  face([P(-.37,.25,.125),P(-.27,.22,.125),P(.33,.99,.125),P(.27,1.03,.125)],'#eedfc2');
 }
 // Price sits on the existing front display edge, separate from the tilted cover.
 box(x,1.20,-.78,1.30,.23,.07,c);
 frontSign(x,1.32,-.72,['LONDON £8','POETRY £6','MAP £4'][i],.145,'#fff0d5');
}
box(2695.3,.12,2.2,2.4,.92,1.1,'#5f4c3d');box(2695.3,1.04,2.2,2.55,.13,1.26,'#c5a67d');
box(2695.7,1.17,2.13,.47,.28,.38,'#3c4648');box(2695.7,1.45,2.14,.45,.16,.36,'#78948d');
person(2695.3,1.05,'#426357','#c6a483','local');
// Ceiling-mounted period-inspired brass pendants, with a real connection to the roof.
for(let x of [2697,2703]){
 const z=-1.5;
 cyl(x,5.16,z,.16,.09,'#71583a',16);cyl(x,3.83,z,.032,1.36,'#5b4938',10);
 cyl(x,3.50,z,.37,.36,'#b49450',20,.14);cyl(x,3.46,z,.385,.055,'#c7a86a',20);
 const disc=[];for(let k=0;k<20;k++){const a=k*2*Math.PI/20;disc.push([x+.35*Math.cos(a),3.50,z+.35*Math.sin(a)])}
 face(disc,'#f0d5a0');ball(x,3.47,z,.105,'#f5dfa8');
}
obstacles.push([2697.15,2702.85,-2.70,-.25],[2693.5,2696.6,1.50,2.9],[2693.2,2694.0,-6.9,6.5],[2706.0,2706.8,-6.9,6.5],[2693.2,2706.8,-7.0,-5.9]);
spot('nottingbook',2700,4.9,-.55,'📚','Travel bookshop','选书与付款');
// The three existing display editions are the same three choices in the original bookshop exercise.
spot('book-london',2698.4,2.05,-1.00,'','London £8','城市步行指南',true);
spot('book-poetry',2700,2.05,-1.00,'','Poetry £6','诗歌读本',true);
spot('book-map',2701.6,2.05,-1.00,'','Map £4','伦敦街道地图',true);

spot('nottinghill',2704,2.5,3.90,'🎶','Portobello Road','返回街区');
spot('nottinghill',2700,2.72,6.24,'','Exit to Portobello Road','从书店返回街区');

// Notting Hill: original, illustrative London streetscape, no reproduction of private residential address.
district(2100,'#bbb4a5');
box(2100,-.035,8,43,.055,10,'#666f74');box(2100,.025,1.5,43,.13,4.2,'#c2b9ab');
for(let x=2080;x<2121;x+=1.3){box(x,.16,1.5,1.26,.035,4.16,'#b7ab9a');box(x,.16,3.62,1.3,.09,.24,'#e5daca')}
for(let x=2080;x<2120;x+=3.7)box(x,.03,8.25,1.9,.015,.11,'#f0e7cf');
const nhColours=['#d6acaa','#8cb7bd','#e3c686','#bfa5c5','#8eb7a5','#e1b49e','#a9bdd4'];
for(let i=0;i<7;i++){
 const x=2083.5+i*5.5,c=nhColours[i],f=-.85,h=8.9+(i%2)*.42;
 box(x,0,-5,5.42,h,8.3,c);box(x,h-.22,-5,5.56,.3,8.45,'#f0dfcd');roof(x,h,-5,5.58,8.5,1.2,'#555d63');
 for(let yy of [2.9,5.15,7.2]){box(x,yy-.22,f,5.52,.105,.2,'#e5d8c9');for(let xx of [x-1.28,x+1.28]){
  box(xx,yy,f+.07,1.38,1.62,.18,'#f7ead5');box(xx,yy+.14,f+.19,1.08,1.31,.075,'#526e80');
  box(xx,yy+.13,f+.25,.064,1.36,.037,'#f3e5d1');box(xx,yy+.77,f+.25,1.12,.058,.037,'#f3e5d1');box(xx,yy-.12,f+.27,1.64,.13,.35,'#f1dfc6');
  if(yy===2.9){box(xx,yy-.17,f+.48,1.48,.2,.50,'#3d624e');for(let j=0;j<3;j++)ball(xx+(j-1)*.44,yy+.08,f+.52,.21,j%2===0?'#d2b57c':'#618355');}
 }}
 for(let xx of [x-2.55,x+2.55])for(let yy=.3;yy<h-.5;yy+=.49)box(xx,yy,f+.14,.26,.23,.18,'#ede1d1');
 // The blue entrance is an original townhouse design, separate from the
 // composite bookshop. No house number or private address is represented.
 if(i===4){
  const dz=f+.48,cream='#f2e9d6',blue='#284b81',trim='#416aa3',brass='#c8a875';
  box(x,0,f+.20,1.44,2.80,.25,cream);
  for(let dx of [-.63,.63]){box(x+dx,.13,f+.38,.18,2.53,.23,'#e6dbc7');box(x+dx,.12,f+.54,.23,.17,.13,cream);box(x+dx,2.46,f+.48,.25,.17,.19,cream)}
  box(x,.12,f+.40,1.08,2.40,.19,blue);box(x,.15,dz+.11,1.02,2.31,.034,'#2f588d');
  // Recessed panels, double stiles, rails and bevelled mouldings.
  for(let yy of [.38,1.30,1.93])for(let dx of [-.245,.245]){
   const h=yy===1.30?.46:yy===1.93?.37:.60,ww=.40;
   box(x+dx,yy,dz+.155,ww,h,.026,'#214375');
   for(let dd of [-1,1]){box(x+dx+dd*(ww/2-.026),yy,dz+.182,.034,h,.020,trim);box(x+dx,yy+(dd===1?h-.034:0),dz+.182,ww,.034,.020,trim)}
  }
  box(x,2.50,f+.39,1.09,.30,.11,'#344e63');
  for(let k=-2;k<=2;k++)box(x+k*.20,2.52,dz+.10,.025,.235,.018,cream);
  box(x,2.82,f+.49,1.64,.12,.43,cream);box(x,2.94,f+.48,1.78,.10,.47,'#e0d5c2');
  box(x,1.13,dz+.20,.35,.08,.025,brass);box(x,1.145,dz+.23,.26,.028,.018,'#655944');
  box(x+.38,1.40,dz+.19,.085,.23,.035,brass);ball(x+.38,1.49,dz+.24,.042,brass);
  // Small stylised brass ring knocker, no real-person or film props.
  const n=10;for(let k=0;k<n;k++){let A=k*2*Math.PI/n,B=(k+1)*2*Math.PI/n; ribbon([x+.095*Math.cos(A),1.80+.11*Math.sin(A),dz+.22],[x+.095*Math.cos(B),1.80+.11*Math.sin(B),dz+.22],.022,brass)}
  for(let dx of [-.83,.83]){let xx=x+dx;const pz=.21;cyl(xx,.15,pz,.19,.29,'#a46f53',12,.24);cyl(xx,.43,pz,.25,.05,'#c38b68',12);cyl(xx,.48,pz,.20,.025,'#4d4938',12);for(let k=0;k<5;k++){let a=k*Math.PI*2/5;ball(xx+.12*Math.cos(a),.57+(k%2)*.10,pz+.12*Math.sin(a),.12,k%2?'#466e50':'#779361')}}
 }else{
  box(x,0,f+.20,1.3,2.65,.24,'#eee1cb');box(x,.12,f+.36,1.03,2.38,.18,'#42504c');
  for(let yy of [.42,1.26,2.05])box(x,yy,f+.47,.79,.45,.035,'#57625b');
  box(x+.4,1.22,f+.5,.08,.09,.09,'#c8a36b');box(x,2.58,f+.36,1.6,.21,.36,'#eee3ce');
 }
 for(let j=0;j<3;j++)box(x,.04+j*.1,f+.78-j*.17,1.8,.10,.62,'#b8b4a8');
 for(let xx=x-2.35;xx<=x+2.35;xx+=.4){if(Math.abs(xx-x)<.9)continue;cyl(xx,.16,1.05,.026,1.02,'#303d3e',8);cyl(xx,1.14,1.05,.058,.13,'#394948',7,.008);}
 box(x-1.65,1.05,1.05,1.33,.055,.07,'#35433e');box(x+1.65,1.05,1.05,1.33,.055,.07,'#35433e');
 box(x+.95,h+.45,-6,.54,1.52,.58,'#917262');box(x+.95,h+1.91,-6,.7,.14,.7,'#e5d7b9');
 obstacles.push([x-2.75,x+2.75,-9.3,.6]);
}
// Bookshop composite and market cart on a fictional teaching block.
box(2100,.04,-.47,4.95,2.65,.40,'#284958');box(2100,2.28,-.13,5.08,.47,.26,'#223c45');
frontSign(2100,2.52,.03,'TRAVEL BOOKS',.28,'#f1d3a1');
for(let xx of [2098.45,2101.55]){box(xx,.50,-.09,1.70,1.52,.10,'#d5bf8f');for(let j=0;j<7;j++){box(xx-.69+j*.21,.60,-.005,.14,.72+(j%3)*.18,.13,['#345d60','#b18163','#7b6e90','#d1ac71'][j%4]);}box(xx,1.48,.005,1.65,.07,.10,'#264349');}
box(2100,.2,.06,.93,1.9,.14,'#30566a');box(2100,.7,.15,.64,.91,.035,'#7e9496');
plaque(2094,3.02,.26,4.0,.48,'#35545b','PORTOBELLO ROAD',.23,'#f4e9ce');
// Portobello Road: original antique/decor and produce stalls, guided by the
// council's description of antiques, fresh goods and food. Preserve the prior
// footprints, location, shop/lesson hotspots, and route collision.
function portobelloPot(x,y,z,r,h,col,band){
 const zs=12,levels=[[0,r*.62],[h*.12,r*.80],[h*.48,r],[h*.79,r*.76],[h*.92,r*.62],[h,r*.67]],rings=levels.map(([yy,rr])=>Array.from({length:zs},(_,i)=>{const a=2*Math.PI*i/zs;return [x+rr*Math.cos(a),y+yy,z+rr*Math.sin(a)]}));
 for(let j=0;j<rings.length-1;j++)for(let i=0;i<zs;i++){let k=(i+1)%zs;face([rings[j][i],rings[j][k],rings[j+1][k],rings[j+1][i]],shade(j===2?band:col,.85+.15*Math.cos(i*2*Math.PI/zs)))}
 const inner=rings.at(-1).map(([xx,yy,zz])=>[x+(xx-x)*.77,yy-.016,z+(zz-z)*.77]);
 for(let i=0;i<zs;i++){let k=(i+1)%zs;face([rings.at(-1)[i],rings.at(-1)[k],inner[k],inner[i]],'#d7c7ac');face([inner[i],inner[k],[x,y+h*.65,z]],shade(col,.67))}
}
function portobelloBook(x,y,z,w,h,d,col,rot=0){
 box(x,y,z,w,h,d,col,rot);box(x,y+h*.13,z,w*.93,h*.68,d*.88,'#e6d9bd',rot);box(x,y+h*.85,z,w,h*.15,d,col,rot);
}
for(let k=0;k<2;k++){
 const x=2093+k*14,z=5.3,col=k?'#6c8266':'#a65a57';
 // Timber trestles, apron, visible tabletop and open lower structure.
 box(x,.91,z,2.76,.11,1.42,'#b39568');
 for(let dx of [-1.12,1.12])for(let dz of [-.51,.51])box(x+dx,0,z+dz,.095,.93,.10,'#675645');
 for(let dx of [-1.12,1.12])box(x+dx,.24,z,.085,.10,1.10,'#7b6347');
 box(x,.37,z,2.27,.085,.10,'#7b6347');
 box(x,.83,z+.73,2.70,.10,.06,'#72563c');
 for(let j=0;j<11;j++){let xx=x-1.23+j*.245;box(xx,.86,z+.722,.23,.04,.075,'#c1a477')}
 // Stripe pitches follow the former canopy overall height and depth.
 for(let dx of [-1.22,1.22])for(let zz of [4.55,6.05])cyl(x+dx,.12,zz,.042,2.19,'#645642',8);
 for(let dx of [-1.24,1.24])box(x+dx,2.13,z,.05,.05,1.78,'#6a5747');
 box(x,2.33,z,2.78,.045,.055,'#785e48');
 for(let j=0;j<8;j++){let xx=x-1.4+.35*j,cc=j%2?col:'#e4d4a6';face([[xx,2.13,4.38],[xx+.35,2.13,4.38],[xx+.35,2.40,z],[xx,2.40,z]],shade(cc,.88));face([[xx,2.40,z],[xx+.35,2.40,z],[xx+.35,2.13,6.18],[xx,2.13,6.18]],cc);face([[xx,2.13,6.18],[xx+.35,2.13,6.18],[xx+.35,2.04,6.18],[xx+.175,1.99,6.18],[xx,2.04,6.18]],cc)}
 if(k===0){
   // Original unbranded second-hand books, a small ceramic collection.
   for(let j=0;j<3;j++){let xx=x-.98+j*.34;portobelloBook(xx,1.02,z-.15,.30,.07,.40,['#9b6753','#4f6559','#817995'][j],.03*(j-1));portobelloBook(xx,1.09,z-.15,.27,.064,.36,['#8d9b77','#9a7e51','#65717c'][j],-.05*(j-1));}
   for(let j=0;j<3;j++)portobelloBook(x-.75+j*.25,1.02,z+.30,.23,.065,.32,['#5d807d','#bf855f','#8c7862'][j],.06*(j-1));
   portobelloPot(x+.31,1.02,z+.28,.16,.26,'#e1d3ae','#5d8a91');
   portobelloPot(x+.77,1.02,z+.21,.20,.32,'#dcd6c4','#556b86');
   portobelloPot(x+.98,1.02,z-.29,.12,.18,'#b78562','#d7aa75');
   portobelloPot(x+.39,1.02,z-.29,.14,.14,'#bfc7b3','#668575');
 }else{
   // Two open timber crates, each visibly filled with different produce.
   for(let j=0;j<3;j++){let cx=x-.86+j*.86,cz=z+.04;box(cx,1.02,cz,.79,.055,.94,'#89633f');for(let dx of[-.37,.37])box(cx+dx,1.065,cz,.05,.17,.91,'#b08b5e');for(let dz of[-.44,.44]){box(cx,1.065,cz+dz,.76,.065,.05,'#ba9768');box(cx,1.18,cz+dz,.76,.055,.05,'#ba9768')}for(let a=0;a<3;a++)for(let b=0;b<2;b++){let xx=cx-.23+a*.23,zz=cz-.2+b*.33,r=j===2?.12:.10,cc=['#c45c43','#de9a4c','#728b57'][j];ball(xx,1.20,zz,r,shade(cc,.92+(a+b)*.03));box(xx,1.20+r*.75,zz,.015,.04,.015,'#526d3d')}}
 }
 plaque(x,1.89,6.175,2.60,.26,'#3e5248',k?'FRUIT & VEG':'BOOKS & CERAMICS',.14);
 obstacles.push([x-1.5,x+1.5,4.37,6.2]);
}
for(let x of [2086,2109,2118]){cyl(x,.12,3.5,.09,3.8,'#364448',10,.065);box(x,3.6,3.5,.32,.51,.32,'#e3d29b');box(x,4.1,3.5,.53,.12,.53,'#38434a')}
person(2096,2.5,'#526a78','#d2ab82','local');
spot('nottinghill',2100,3.0,.1,'🎶','Notting Hill','诺丁山 Citywalk');
spot('nottingbook',2100,1.65,.80,'📚','Travel books','走进特色书店');
spot('photo',2105.5,2.0,.8,'','photo','照片',true);
spot('yorkmarket',2000,5.9,-11,'','York Minster','约克大教堂');spot('yorkmarket',1996,3.70,11.25,'','Shambles Market','集市导向牌');spot('yorkalley',1992,3.02,6.2,'','The Shambles','返回魔法古巷');spot('restaurant',2007,2.65,5.8,'','Tea and food','约克点餐');
// Original gift models already exist on the front stall; only expose their choices in the close inspection.
spot('gift-bowl',2003.95,1.78,7.49,'','Wooden bowl','木碗',true);spot('gift-candle',2005.45,1.78,7.44,'','Candle','蜡烛',true);spot('gift-card',2006.95,1.88,7.5,'','Greeting card','贺卡',true);

// Festive learning interpretation across the whole UK itinerary, not a real-time event report.
function wreath(x,y,z,r=.40){
 for(let j=0;j<12;j++){let a=j*Math.PI/6;ball(x+r*Math.cos(a),y+r*Math.sin(a),z,.15,'#507450');if(j%3===0)ball(x+r*Math.cos(a),y+r*Math.sin(a),z+.1,.07,'#bc5652')}
 ball(x,y-r+.015,z+.16,.14,'#a64d48');
}
function holidayString(x,z,y,w){
 for(let j=0;j<=12;j++){let xx=x-w/2+j*w/12,yy=y-.34*Math.sin(j/12*Math.PI);ball(xx,yy,z,.055,j%5===0?'#bb5e54':'#eecb83');festiveLights.push([xx,yy,z]);}
}
function giftPair(x,z){box(x,0,z,.48,.48,.46,'#913e42');box(x,.49,z,.5,.05,.48,'#b34f53');box(x,.03,z+.235,.065,.51,.03,'#dfc895');box(x+.58,0,z+.10,.39,.34,.35,'#cba261');box(x+.58,0,z+.282,.06,.36,.03,'#963e43')}
function winterTree(x,z,h=2.6){cyl(x,0,z,.12,.35,'#786044',10);for(let j=0;j<5;j++){let t=j/5,r=(.96-t*.72)*h/2.6;cyl(x,.25+j*.43*h/2.6,z,r,.67*h/2.6,'#456c51',16,.10);for(let k=0;k<4;k++){let a=k*1.57+j*.7;ball(x+r*.85*Math.cos(a),.52+j*.43*h/2.6,z+r*.85*Math.sin(a),.065,k%2?'#c4a85f':'#b74e4b');}}ball(x,h+.13,z,.11,'#e7c37b')}
memoryLayer(()=>{
wreath(-13,2.91,-11.10,.42);wreath(13,2.91,-11.10,.42);holidayString(-13,-10.97,3.08,6.6);holidayString(13,-10.97,3.08,6.6);winterTree(4.7,-2.8,2.6);giftPair(5.4,-2.1);
wreath(100,3.8,-13.25);holidayString(100,-13.23,4.4,13);
wreath(200,3.05,-5.10);holidayString(200,-4.9,4.3,6.8);giftPair(197.1,1.4);
wreath(300,5.0,-2.19,.48);holidayString(300,-2.07,5.8,5.7);
wreath(400,6.3,-12.21,.48);holidayString(400,-12.21,6.6,13);
holidayString(500,-4.01,3.14,8.4);winterTree(495,2.1,2.1);giftPair(495.8,2.4);
holidayString(600,-8,4.55,8);wreath(600,3.5,-8,.35);
holidayString(700,-13.1,4.0,14);winterTree(694,-4,2.3);
holidayString(900,10.4,3.4,8);giftPair(904,10);
holidayString(1000,10.34,1.4,13);
wreath(1100,5.28,-10.02,.32);holidayString(1100,-10.1,5.47,18);
holidayString(1200,-6.52,4.6,8);wreath(1200,2.5,-6.48,.35);
holidayString(1300,-8.85,5.15,16);winterTree(1308,-3.8,2.3);giftPair(1307.2,-2.9);
holidayString(1400,-6.08,3.68,12);
wreath(1600,4.4,-7.15,.32);holidayString(1600,-7.04,4.88,7);
wreath(1700,2.31,-3.22,.34);holidayString(1700,-3.12,3.24,8.3);
holidayString(1794,-7.1,5.08,11);winterTree(1790,3.0,2.5);giftPair(1790.75,3.1);
holidayString(1809,-3.5,3.69,7.4);
holidayString(1812,-4.1,5.3,6.0);
giftPair(1895.4,11.4);wreath(1896,2.27,11.33,.23);
winterTree(2000,9.7,2.5);giftPair(2000.7,9.6);
});
// Contextual word buttons invite a short seasonal conversation without claiming actual decorations.
spot('fc1',1790.7,3.1,-6.93,'','Merry Christmas!','圣诞快乐',true);
spot('fc2',1100,2.36,-10.04,'','Happy Christmas!','圣诞祝福',true);
spot('fc3',500,2.2,-3.77,'','Christmas menu','圣诞菜单',true);
spot('fc4',1300,1.94,-.78,'','a Christmas present','圣诞礼物',true);
spot('fc5',1700,1.94,-3.16,'','hot chocolate','热巧克力',true);
spot('fc6',2000,3.8,9.6,'','Christmas gift','圣诞礼物',true);

// V7 architectural detail pass: original geometry, material variation, and human-scale interiors.
// Oxford-inspired oak panelling and warm brass lamps in the York shop.
box(1300,6.45,-3.6,24,.24,13,'#302c2b');
for(let z=-9;z<=2;z+=2.1)box(1300,6.15,z,24,.28,.27,'#664c39');
for(let x of [1288.35,1311.65]){for(let z=-9;z<=1;z+=1.92){box(x,0,z,.12,2.05,1.78,'#533b2c');box(x,2.00,z,.18,.12,1.79,'#b89358');}box(x,2.11,-3.5,.22,.15,12,'#90704d')}
for(let x of [1290.3,1309.7]){box(x,3.42,-8.85,.65,1.52,.13,'#b28a51');box(x,3.55,-8.73,.49,1.28,.08,'#e0bf78');}
for(let j=0;j<8;j++){let x=1296.25+j*1.02;for(let k=0;k<5;k++){box(x,.008+k*.001,3.4-k*.22,.95,.01,.19,['#82614c','#ab906c','#765043'][k%3]);}}
box(1300,.039,4,5.8,.012,6.9,'#6e3a37');box(1300,.052,4,5.4,.008,6.5,'#a4774d');box(1300,.064,4,5.1,.008,6.2,'#643b38');for(let x=1298.1;x<=1302;x+=.8){box(x,.075,4,.28,.01,5.5,'#a5754d');}
for(let x of [1294.2,1305.8]){box(x,0,-4.0,1.35,.93,1.35,'#684834');box(x,.95,-4,1.48,.15,1.48,'#ad8856');for(let j=0;j<4;j++){let a=j*1.57;let px=x+.40*Math.cos(a),z=-4+.40*Math.sin(a);cyl(px,1.13,z,.12,.39,'#755448',12,.11);cyl(px,1.52,z,.10,.04,'#c3a36b',12);}}
for(let x of [1295,1305]){cyl(x,4.9,-2.8,.045,1.45,'#775a39',10);cyl(x,4.3,-2.8,.34,.5,'#dec58d',16,.25);cyl(x,4.25,-2.8,.38,.05,'#a67b43',16);ball(x,4.48,-2.8,.15,'#f5df9f');}
for(let x of [1297.8,1300,1302.2]){box(x,1.45,-1.15,.98,.045,.33,'#44312a');ribbon([x-.40,1.55,-1.15],[x+.40,1.55,-1.15],.045,'#b28a5e');}
// Gallery wall: framed original sunset and silhouette, explicitly an educational interpretation.
// An original clerestory roof with softly lit panes and coved plaster side bays.
for(let side of [-1,1]){
 let x0=400+side*15,x1=400+side*10,x2=400+side*5.6;
 face([[x0,7.3,-13],[x1,8.5,-13],[x1,8.5,7],[x0,7.3,7]],'#bdb6a4');
 face([[x1,8.5,-13],[x2,9.1,-13],[x2,9.1,7],[x1,8.5,7]],'#e6dcc6');
 box(x1,8.43,-3,.14,.13,20,'#c7bb9e');box(x2,9.02,-3,.18,.13,20,'#c7bb9e');
}
for(let z=-12.6;z<7;z+=2.45){
 face([[394.4,9.1,z],[405.6,9.1,z],[405.6,9.1,Math.min(z+2.35,7)],[394.4,9.1,Math.min(z+2.35,7)]],'#d9e3df');
 box(400,9.02,z,11.36,.095,.12,'#b1b7ab');
}
for(let x of [396.3,398.15,400,401.85,403.7])box(x,9.0,-3,.095,.09,20,'#bbc3ba');
face([[385,7.25,-12.93],[390,8.49,-12.93],[394.4,9.1,-12.93],[405.6,9.1,-12.93],[410,8.49,-12.93],[415,7.25,-12.93]],'#ddd1b9');
for(let x=386;x<=414;x+=2.2){box(x,.61,-12.48,2.0,.76,.075,'#344b5a');face([[x-.85,.67,-12.42],[x+.85,.67,-12.42],[x+.85,1.30,-12.42],[x-.85,1.30,-12.42]],'#56717c');}
// A genuine hollow moulding, inspired by gilded fluted frames described in the
// Gallery's catalogue. The existing original sunset study below is untouched.
function turnerGiltFrame(cx,cy){
 const rings=[
  [2.50,1.84,-12.29,'#654522'],
  [2.49,1.83,-12.18,'#a67a39'],
  [2.455,1.795,-12.09,'#e0b969'],
  [2.42,1.76,-11.94,'#c39547'],
  [2.38,1.72,-11.89,'#e8c986'],
  [2.32,1.66,-12.015,'#89602e'],
  [2.27,1.61,-12.045,'#b98a45'],
  [2.23,1.57,-11.97,'#e4c385'],
  [2.19,1.53,-11.91,'#ba8d4d'],
  [2.14,1.48,-11.90,'#ecd698'],
  [2.075,1.445,-11.952,'#7f5b36']
 ];
 function rectangle(r){const [hx,hy,z]=r;return [[cx-hx,cy-hy,z],[cx+hx,cy-hy,z],[cx+hx,cy+hy,z],[cx-hx,cy+hy,z]]}
 for(let k=0;k<rings.length-1;k++){
  const a=rectangle(rings[k]),b=rectangle(rings[k+1]);
  for(let j=0;j<4;j++){
   const n=(j+1)%4;face([a[j],a[n],b[n],b[j]],shade(rings[k][3],[.83,1.03,1.12,.94][j]));faces[faces.length-1].materialOverride=0;
  }
 }
 // Narrow alternating raised/recessed ribs on the sloped hollow (not a flat texture).
 function rib(a,b,c,d){
  const mid=(u,v,t,z)=>[lerp(u[0],v[0],t),lerp(u[1],v[1],t),lerp(u[2],v[2],t)+z];
  const A=mid(a,b,.5,.017),B=mid(c,d,.5,.014);
  face([a,A,B,c],'#d5af6a');face([A,b,d,B],'#956a31');
 }
 for(const side of [-1,1]){
  for(let i=0;i<32;i++){const x0=cx-2.24+i*4.48/32,x1=x0+.073;
   rib([x0,cy+side*1.715,-11.898],[x1,cy+side*1.715,-11.898],[x0,cy+side*1.665,-12.00],[x1,cy+side*1.665,-12.00]);
  }
  for(let i=0;i<22;i++){const y0=cy-1.55+i*3.10/22,y1=y0+.073;
   rib([cx+side*2.375,y0,-11.899],[cx+side*2.375,y1,-11.899],[cx+side*2.325,y0,-12.00],[cx+side*2.325,y1,-12.00]);
  }
 }
 // Burnished beading along the inner slip and four restrained miter accents.
 function bead(x,y,sx,sy){
  const z=-11.885,k=.010;let p=[x,y,z+k],a=[x-sx,y,z],b=[x,y-sy,z],c=[x+sx,y,z],d=[x,y+sy,z];
  face([a,b,p],'#ae8147');face([b,c,p],'#ceaa65');face([c,d,p],'#f4d99b');face([d,a,p],'#dfbb75');
 }
 for(const side of [-1,1]){
  for(let i=0;i<32;i++)bead(cx-2.10+i*4.20/31,cy+side*1.49,.031,.018);
  for(let i=0;i<22;i++)bead(cx+side*2.145,cy-1.43+i*2.86/21,.018,.031);
  for(const other of [-1,1]){let x=cx+side*2.39,y=cy+other*1.73;bead(x,y,.063,.063);bead(x-side*.08,y-other*.08,.035,.035)}
 }
 // Backboard is recessed; paint study still occupies the same 4.12m canvas.
 box(cx,2.28,-12.23,4.17,2.94,.06,'#9e8b6a');
}
turnerGiltFrame(400,3.76);
const sunsetColors=['#607477','#7b9291','#ad9d89','#cba16e','#d8b387','#b5a99e','#9ca9a9'];
for(let i=0;i<sunsetColors.length;i++)box(400,2.31+i*.41,-12.04,4.12,.42,.025,sunsetColors[i]);
// Clearer warm dusk, low sun and watery reflections using original geometry.
const duskDisc=(x,y,r,z,c)=>face(Array.from({length:32},(_,i)=>[x+Math.cos(i*Math.PI/16)*r,y+Math.sin(i*Math.PI/16)*r,z]),c);
duskDisc(401.35,3.58,.38,-11.988,'#dba776');duskDisc(401.35,3.58,.24,-11.985,'#f0d5a0');duskDisc(401.35,3.58,.15,-11.982,'#f9edc5');
for(let j=0;j<9;j++){let yy=3.23-j*.085;box(401.35+(j%3-1)*.10,yy,-11.975,.14+j*.075,.024,.018,['#e3bc85','#c3aa89','#9b9890'][j%3]);}
for(let j=0;j<10;j++){let yy=2.48+(j%3)*.20;box(398.1+j*.35,yy,-11.978,.24+(j%4)*.13,.018,.016,['#809a9d','#9eb0ad','#c3b6a0'][j%3]);}
const zA=-11.96;
face([[398.1,3.20,zA],[399.93,3.2,zA],[400.20,3.44,zA],[397.78,3.44,zA]],'#e2d5b4');
for(let x of [398.2,398.8,399.43]){box(x,3.44,zA,.038,1.37,.025,'#e9dfc9');for(let y of [3.83,4.24,4.57])box(x,y,zA,.62,.028,.025,'#e2d5be');}
for(let x of [398.2,398.8,399.43])for(let k of [-1,1])ribbon([x,4.72,zA+.026],[x+k*.32,3.45,zA+.026],.017,'#d2c7b0');
ribbon([400.05,3.34,zA+.03],[400.41,3.32,zA+.03],.02,'#3f4b4e');

face([[400.18,3.18,zA],[401.22,3.18,zA],[401.39,3.39,zA],[400.02,3.39,zA]],'#514c47');box(400.64,3.37,zA,.20,.55,.028,'#4b4744');box(400.63,3.88,zA,.31,.11,.028,'#9b7050');
for(let j=0;j<4;j++)box(401.14,3.98+j*.13,zA,.55+j*.12,.05,.035,'#a19182');
plaque(400,1.57,-11.91,4.35,.36,'#4d3940','TURNER · 1839  |  STUDY MODEL',.18,'#ecdbbb');
spot('gallery',400,5.42,-11.72,'','Turner study','画作与 £20');
// More convincing tile station: brick arch rhythm, canopy, railway furniture.
box(1100,6.36,-3.3,32,.22,15,'#a19b8b');for(let z=-10.3;z<4.2;z+=1.55){box(1100,6.06,z,32,.13,.16,'#776f60');box(1100,5.91,z,22,.04,.13,'#c6bba0');}
for(let x=1085;x<=1115;x+=.86){let col=(Math.floor(x*10)%3===0)?'#d7c9af':'#e9dec6';box(x,5.19,-10.46,.83,.31,.028,col);}
for(let x of [1094,1106])for(let i=-5;i<=5;i++)for(let y of [.72,.87,1.02])box(x+i*.22,y,-9.90,.055,.045,.026,'#272d2d');
for(let x of [1091,1109]){box(x,3.25,-10.16,1.6,.56,.10,'#293f60');frontSign(x,3.57,-10.03,'WAY OUT',.19,'#e4ba57');}
// Airport canopy, wayfinding and welcome banner; no imagery or dialogue copied from the series.
box(1801.5,7.65,-1.5,38.5,.24,23,'#b9cbd0');for(let z=-11;z<10;z+=2.8){box(1801.5,7.42,z,38,.09,.15,'#e8efec');}
for(let x=1784;x<1818;x+=2.2){box(x,.06,-5,.032,.02,16,'#6e868a');}
plaque(1794,4.23,-7.12,6.8,.82,'#253b54','WELCOME TO LONDON',.40,'#f5e0a5');
spot('immigration',1797.3,3.35,-6.92,'','Welcome to London','入境欢迎语');
for(let x=1498.06;x<=1501.95;x+=3.84){for(let z of [-9,-3,3,9]){box(x,2.67,z,.11,.15,1.36,'#ac986f');box(x,3.05,z,.18,.20,1.62,'#645244');}}


// Windsor Castle: interpretive limestone Round Tower, fortified walls and chapel,
// with tasteful seasonal courtyard decorations inspired by the royal Christmas tradition.
district(2200,'#b4af9b');cobbles(2200,-2,22,43,['#b9b1a4','#c3baa9','#a59f93','#d0c4af']);
const wStone='#9f9d8f',wTrim='#c7bdaa',wDark='#59666c';
function windsorBattlement(x,y,z,w){box(x,y,z,w,.26,.65,wTrim);for(let off=-w/2+.42;off<w/2;off+=1.30)box(x+off,y+.26,z,.69,.72,.66,wStone);}
function windsorWall(x,z,w,h){box(x,0,z,w,h,1.8,wStone);box(x,h-.3,z,w+.16,.28,2.0,wTrim);windsorBattlement(x,h,z+.65,w);
 // Mortar seams are shallow, flat inlaid strips rather than thousands of
 // little five-sided solids. Keep the masonry pattern and reduce triangles.
 const zz=z+.914;
 for(let y=.45;y<h-.4;y+=.55){
  face([[x-w/2,y,zz],[x+w/2,y,zz],[x+w/2,y+.036,zz],[x-w/2,y+.036,zz]],'#827f74');
  for(let xx=x-w/2+.55+(Math.round(y*100)%2)*.44;xx<x+w/2;xx+=1.12)face([[xx-.022,y+.037,zz],[xx+.022,y+.037,zz],[xx+.022,y+.548,zz],[xx-.022,y+.548,zz]],'#88857a');
 }
}
windsorWall(2187,-8.6,15,5.8);windsorWall(2211,-8.6,17,5.8);
for(let xx of [2180,2220]){cyl(xx,0,-8.5,1.6,7.6,wStone,20);cyl(xx,7.3,-8.5,1.76,.32,wTrim,20);for(let k=0;k<10;k++){let a=k*Math.PI/5;box(xx+1.43*Math.cos(a),7.62,-8.5+1.43*Math.sin(a),.59,.72,.48,wStone,-a+Math.PI/2);}}
// Central gateway and wall returns at the foot of the Round Tower.
for(let x of [2197.25,2202.75]){box(x,0,-7.4,1.66,4.85,1.65,wStone);box(x,4.75,-7.4,1.84,.28,1.83,wTrim);box(x,5.03,-6.8,1.15,.63,.65,wStone)}
box(2200,3.78,-7.4,6.4,.86,1.66,wStone);box(2200,4.62,-7.4,6.55,.24,1.82,wTrim);
for(let k=0;k<14;k++){const a=Math.PI*k/14,b=Math.PI*(k+1)/14,r=1.38,R=1.70,y=2.18;face([[2200+r*Math.cos(a),y+r*Math.sin(a),-6.51],[2200+R*Math.cos(a),y+R*Math.sin(a),-6.51],[2200+R*Math.cos(b),y+R*Math.sin(b),-6.51],[2200+r*Math.cos(b),y+r*Math.sin(b),-6.51]],wTrim)}
// A recessed oak gate with the old semicircular outline, dressed voussoirs
// and simple forged straps. Remains a visual element, not an open path.
{
 const zz=-6.60,y0=2.18,rad=1.35,outline=[[2198.65,.07,zz],[2201.35,.07,zz]];
 for(let k=0;k<=16;k++){let a=k*Math.PI/16;outline.push([2200+rad*Math.cos(a),y0+rad*Math.sin(a),zz])}
 face(outline,'#51483e');
 for(let i=-6;i<=6;i++){const dx=i*.198,h=y0+Math.sqrt(Math.max(0,rad*rad-dx*dx))-.12;
  box(2200+dx,.11,zz+.017,.024,h-.11,.025,'#342f2a');
 }
 for(const y of [.72,1.82])box(2200,y,zz+.035,2.56,.105,.045,'#676b62');
 for(let k=0;k<14;k++){let a=(k+.5)*Math.PI/14,xx=2200+1.61*Math.cos(a),yy=y0+1.61*Math.sin(a);
  ribbon([xx-.075*Math.cos(a),yy-.075*Math.sin(a),-6.493],[xx+.075*Math.cos(a),yy+.075*Math.sin(a),-6.493],.025,'#9f937e');
 }
}
const tx=2200,tz=-12.5;
cyl(tx,0,tz,7.2,1.4,'#707c53',36,5.65);cyl(tx,1.4,tz,5.6,.58,'#7e846d',36,5.15);
cyl(tx,1.98,tz,5.0,9.1,wStone,48,4.72);
// Continuous stone courses, with a very subtle alternating limestone shade rather than checkerboard blocks.
for(let row=0;row<16;row++){const y=2.04+row*.55,top=y+.51,rr=5.015-(y-2)*.028,rt=rr-.015;for(let k=0;k<40;k++){const a=(k+(row%2)*.5)*Math.PI*2/40+.002,b=(k+1+(row%2)*.5)*Math.PI*2/40-.002;const c=['#a8a596','#aaa798','#ada99a','#a4a294'][(row*7+k*11)%4];face([[tx+rr*Math.cos(a),y,tz+rr*Math.sin(a)],[tx+rr*Math.cos(b),y,tz+rr*Math.sin(b)],[tx+rt*Math.cos(b),top,tz+rt*Math.sin(b)],[tx+rt*Math.cos(a),top,tz+rt*Math.sin(a)]],c);}}
for(let k=0;k<12;k++){const a=2*Math.PI*k/12,rr=4.93;let xx=tx+rr*Math.cos(a),zz=tz+rr*Math.sin(a);box(xx,5.6,zz,.30,1.05,.12,wDark,-a+Math.PI/2);box(xx,5.48,zz,.44,.10,.15,wTrim,-a+Math.PI/2)}
cyl(tx,10.9,tz,5.16,.4,wTrim,48);cyl(tx,11.30,tz,4.75,.28,'#929589',48);
for(let k=0;k<24;k++){let a=k*Math.PI/12;box(tx+4.84*Math.cos(a),11.58,tz+4.84*Math.sin(a),.78,.87,.56,wStone,-a+Math.PI/2);}
cyl(tx,11.5,tz,.085,2.8,'#b1a58d',12);
// Neutral burgundy pennant (not a replica royal standard or claim about the sovereign's presence).
face([[tx,14.1,tz],[tx+2.25,14.1,tz],[tx+1.84,13.45,tz],[tx+2.25,12.94,tz],[tx,12.94,tz]],'#7a3940');
// St George's Chapel, an original interpretation of English Perpendicular
// Gothic: broad four-centred window heads, vertical stone tracery, carved
// parapet and stepped buttresses. The existing chapel footprint is retained.
const chapelStone='#b5aa95',chapelLight='#d3c3a7',chapelDark='#8c897c',glazing=['#405465','#496269','#655c50','#46596c'];
box(2212,0,-3.8,12.8,6.7,6.8,chapelStone);roof(2212,6.65,-3.8,13,7.15,2.05,'#59666c');
// Thin courses behind the projection of the glass and the dressed pilasters.
for(let row=0;row<11;row++){
 const y=.48+row*.53;
 face([[2205.63,y,-.386],[2218.37,y,-.386],[2218.37,y+.022,-.386],[2205.63,y+.022,-.386]],'#918b7b');
 for(let x=2205.8+(row%2)*.39;x<2218.2;x+=.81)face([[x-.012,y-.49,-.381],[x+.012,y-.49,-.381],[x+.012,y-.01,-.381],[x-.012,y-.01,-.381]],'#9a9381');
}
for(const x of [2205.63,2218.37])for(let row=0;row<11;row++){
 const y=.48+row*.53,xx=x<2212?2205.585:2218.415;
 face([[xx,y,-7.15],[xx,y,-.44],[xx,y+.023,-.44],[xx,y+.023,-7.15]],'#958f80');
 for(let z=-6.8+(row%2)*.39;z<-.6;z+=.81)face([[xx,y-.49,z-.012],[xx,y-.49,z+.012],[xx,y-.01,z+.012],[xx,y-.01,z-.012]],'#9b9482');
}
for(const [y,h,col] of [[.08,.24,chapelDark],[.32,.16,chapelLight],[.84,.11,'#c8b99e'],[4.08,.07,'#b0a58e'],[6.34,.15,chapelLight],[6.49,.14,'#a89e8b']]){
 box(2212,y,-3.8,12.9,h,6.93,col);
}
// A curved, flattened pointed arch, sampled from two joined cubic Béziers.
// Outline widths, depth and transom proportions are study-model dimensions.
function chapelWindow(cx,base,z,width,height,seed=0){
 function head(w,h,y){
  const spring=y+h*.69,top=y+h,k=w/2;
  const v=[];
  for(let i=0;i<=9;i++){let t=i/9,u=1-t;
   v.push([u*u*u*k+3*u*u*t*k+3*u*t*t*(k*.35),u*u*u*spring+3*u*u*t*(spring+h*.18)+3*u*t*t*(top-h*.05)+t*t*t*top]);
  }
  return [[-k,y],[k,y],...v,...v.slice(0,-1).reverse().map(([x,y])=>[-x,y])];
 }
 const ring=(w,h,y,zz)=>head(w,h,y).map(([x,y])=>[cx+x,y,zz]);
 const outer=ring(width+.27,height+.22,base-.105,z+.10),inner=ring(width,height,base,z+.11);
 const cavity=ring(width-.07,height-.07,base+.035,z+.025);
 face(cavity,glazing[seed%glazing.length]);
 for(let i=0;i<outer.length;i++){
  let j=(i+1)%outer.length;
  face([outer[i],outer[j],inner[j],inner[i]],shade(chapelLight,[.83,1.02,1.09,.95][i%4]));
  face([inner[i],inner[j],cavity[j],cavity[i]],shade(chapelDark,i>2?1.08:.79));
 }
 // Three slender lights. The glazing remains dark enough to read as leaded
 // panels; abstract muted colours replace repetitive flat horizontal bars.
 const glassW=width*.91,span=glassW/3;
 for(let j=0;j<3;j++){
  const left=cx-glassW/2+j*span+.04,right=left+span-.08,mid=(left+right)/2;
  for(let row=0;row<6;row++){
   const lo=base+.10+row*height*.102,hi=lo+height*.098,colors=['#4e6774','#756a55','#45596b','#59636c','#597675','#6c6557'];
   face([[left,lo,z+.047],[right,lo,z+.047],[right,hi,z+.047],[left,hi,z+.047]],shade(colors[(seed+row*3+j*5)%colors.length],.83+(row%3)*.05));
   // Restrained lozenge leadwork, not an illustrated stained glass copy.
   if(row%2===0){ribbon([left,lo,z+.051],[mid,hi,z+.051],.012,'#a1a99a');ribbon([right,lo,z+.051],[mid,hi,z+.051],.012,'#a1a99a');}
   else ribbon([left,hi,z+.051],[right,lo,z+.051],.012,'#9b9a89');
  }
 }
 // Primary verticals and two genuine horizontal transoms; secondary curved
 // ribbons subdivide the window head into three softly pointed lancets.
 for(const side of [-1,1]){
  const x=cx+side*glassW/6,lo=base+.015,hi=base+height*.88;
  box(x,lo,z+.132,.067,hi-lo,.063,chapelLight);
  box(x,lo,z+.171,.019,hi-lo,.014,'#f1dfbb');
 }
 for(const frac of [.31,.61])box(cx,base+height*frac,z+.126,glassW,.062,.058,chapelLight);
 function arc(left,right,y,peak){
  const w=right-left, path=[];
  for(let side=0;side<2;side++){
   const a=side===0?left:right;
   for(let i=0;i<=6;i++){const t=i/6,u=1-t;
    const xx=u*u*u*a+3*u*u*t*a+3*u*t*t*(a+(left+right-2*a)*.24)+t*t*t*(left+right)/2;
    const yy=u*u*u*y+3*u*u*t*(y+(peak-y)*.72)+3*u*t*t*(peak-(peak-y)*.10)+t*t*t*peak;
    path.push([xx,yy,z+.155]);
   }
   for(let k=path.length-7;k<path.length-1;k++)ribbon(path[k],path[k+1],.052,chapelLight);
  }
 }
 for(let j=0;j<3;j++){const l=cx-glassW/2+j*span+.025;
  arc(l,l+span-.05,base+height*.67,base+height*(j===1?.96:.86));
 }
 box(cx,base-.16,z+.27,width+.44,.12,.39,chapelLight);
 box(cx,base-.20,z+.19,width+.35,.047,.27,chapelDark);
}
for(let [i,x] of [2207.65,2210.53,2213.43,2216.3].entries())chapelWindow(x,1.14,-.32,1.73,4.52,i);
// Dressed projecting buttresses with step mouldings, pointed crockets and
// crenel-like stone parapet. No part projects into the established walkway.
for(let x of [2206,2209.2,2212,2215.1,2218]){
 box(x,0,-.22,.61,.42,1.34,chapelDark); // frontmost .45, within collision .5
 box(x,.42,-.22,.52,2.05,1.23,chapelStone);
 box(x,2.43,-.29,.57,.12,1.07,chapelLight);
 box(x,2.55,-.29,.43,2.0,.91,chapelStone);
 box(x,4.49,-.39,.48,.15,.80,chapelLight);
 box(x,4.64,-.42,.35,1.34,.71,chapelStone);
 for(const y of [1.18,2.62,4.75])box(x,y,-.01,.17,.065,.09,chapelLight);
 box(x,5.96,-.42,.43,.16,.78,chapelLight);
 cyl(x,6.12,-.32,.195,1.06,chapelLight,8,.025);
 for(const y of [6.36,6.62,6.86]){box(x,y,-.32,.27,.055,.24,chapelDark)}
}
// Structural rhythm of the chapel; lower parapet keeps the existing slate roof.
box(2212,6.63,-.34,12.88,.19,.22,chapelLight);
for(let x=2206.52;x<2218;x+=.85){
 box(x,6.82,-.35,.47,.29,.23,chapelStone);
 box(x,7.11,-.35,.52,.07,.28,chapelLight);
}
for(let x of [2206.2,2217.8]){
 box(x,0,-.75,1.45,7.65,1.4,chapelStone);box(x,7.58,-.75,1.65,.27,1.65,chapelLight);
 for(let y=.62;y<7.4;y+=.55)face([[x-.715,y,-.024],[x+.715,y,-.024],[x+.715,y+.022,-.024],[x-.715,y+.022,-.024]],'#968e7c');
 for(let off of [-.53,.53]){
  box(x+off,7.86,-.08,.35,.61,.35,chapelStone);box(x+off,8.42,-.08,.43,.11,.42,chapelLight);
  cyl(x+off,8.53,-.08,.19,.79,chapelLight,8,.022);
 }
}
// Existing chapel entry stays at the same place behind its interpretive sign.
box(2212,0,-.07,1.52,2.71,.11,'#68503b');
for(let i=-3;i<=3;i++)box(2212+i*.19,.09,-.008,.028,2.43,.039,'#4e3e30');
for(const y of [.43,1.58])box(2212,y,.035,1.42,.07,.035,'#535b55');
box(2212,0,.08,1.68,.10,.61,chapelLight);

plaque(2212,.75,.20,5.1,.60,'#324c42','ST GEORGE’S CHAPEL',.24); 
// Visitor-facing decorative courtyard, not a recreation of the White Drawing Room.
for(let x of [2188.9,2191.0]){box(x,0,3.2,.6,1.72,.6,'#a59b84');cyl(x,1.72,3.2,.06,1.55,'#425747',12);box(x,3.05,3.2,.36,.4,.36,'#e6c78b');box(x,3.47,3.2,.45,.11,.45,'#404c45')}
winterTree(2193.5,2.6,4.3);giftPair(2192,3.6);giftPair(2194.4,3.7);holidayString(2212,.39,5.6,8.7);wreath(2212,2.28,.21,.40);
for(const [x,z,col,title,w,textSize] of [[2196.65,5.10,'#2b4944','WINDSOR CASTLE',3.18,.225]]){
 for(const u of [-w*.36,w*.36])box(x+u,0,z,.09,.96,.09,'#68635a');
 plaque(x,.86,z,w,.42,col,title,textSize,'#f2ddab');
}
// Interpretive broadcast display, not historic equipment or an actual Windsor facility.
// The original optional lesson explains the distinct Sandringham and Windsor locations.
{
 const x=2203.2,z=3.33;
 for(const dx of [-1.01,1.01])box(x+dx,0,z,.095,1.63,.12,'#68635a');
 box(x,.76,z,2.78,1.23,.105,'#624938');
 box(x+.0,.83,z+.064,2.61,.94,.025,'#e1d2b3');
 plaque(x,1.81,z+.04,2.78,.34,'#674745','CHRISTMAS BROADCAST',.153,'#f2ddab');
 // Shallow original reliefs keep the familiar courtyard footprint.
 const rz=z+.125;
 box(x-.82,1.19,rz,.83,.44,.13,'#76543b');
 box(x-.82,1.35,rz+.078,.71,.19,.025,'#aa8656');
 for(let j=0;j<5;j++)box(x-1.12+j*.10,1.37,rz+.098,.045,.14,.012,'#5c4633');
 box(x-.85,1.24,rz+.079,.51,.055,.016,'#d7c69d');
 // Televised message: unbranded retro cabinet, empty screen, two knobs.
 box(x+.25,1.13,rz,1.05,.54,.15,'#72503a');
 box(x+.12,1.20,rz+.085,.65,.39,.025,'#293c3e');
 box(x+.12,1.24,rz+.102,.56,.31,.018,'#6f9391');
 for(const y of [1.23,1.43])box(x+.68,y,rz+.097,.12,.12,.035,'#c7aa70');
 frontSign(x-.82,1.06,z+.10,'RADIO',.106,'#4b4540');
 frontSign(x+.25,1.06,z+.10,'TELEVISION',.106,'#4b4540');
 // Timeline clues are dates only: the existing lesson distinguishes 1957 from Windsor.
 frontSign(x,.91,z+.10,'1957   /   1982   /   2021',.102,'#4b4540');
}
person(2205.5,5.0,'#5a625b','#d0ad83','local');
spot('windsor',2200,4.4,-5.8,'🏰','Windsor Castle','温莎城堡');
spot('windsor',2203,2.2,3.34,'🎄','Christmas Broadcast','女王圣诞致辞');
spot('windsor',2212,3.1,.20,'✦','St George’s Chapel','圣乔治礼拜堂');
obstacles.push([2194.6,2205.4,-18.5,-6.5],[2205.5,2218.6,-7.3,.5],[2180,2195,-9.5,-7.6],[2205,2220,-9.5,-7.6]);

// King's Cross fictional platform photo opportunity: original model, no film artwork.
district(2300,'#b4b1a8');cobbles(2300,-4,21,31,['#c0bdb3','#b7b4a8','#cac6ba','#bdb9ae']);
const kpX=2300,kpZ=-4.0;
// Original station concourse context around the stationary photo prop. The
// steel-ribbed canopy and warm brick are interpretive, not a mapped station.
const kpLeft=2286,kpRight=2314,kpRear=19.3,kpFront=-4.7;
box(kpLeft,0,7.32,.65,10.1,24.1,'#917b66');box(kpRight,0,7.32,.65,10.1,24.1,'#917b66');
box(kpX,0,kpRear,28.8,12.95,.65,'#8d7b67');
box(kpX,7.5,-4.46,28.8,5.5,.52,'#a7937a');
const kpRoof=(u)=>9.58+3.15*Math.sin(Math.PI*u)**.88;
const kpZs=[kpFront,-.6,4.4,9.4,14.4,19.65];
for(let j=0;j<kpZs.length-1;j++){
 const a=kpZs[j],b=kpZs[j+1];
 for(let i=0;i<20;i++){
  const u=i/20,v=(i+1)/20,x=2285.66+28.68*u,X=2285.66+28.68*v,y=kpRoof(u),Y=kpRoof(v);
  // Opaque panes emulate filtered daylight; no outside image or reflected asset.
  face([[x,y,a],[x,y,b],[X,Y,b],[X,Y,a]],['#c2d1cc','#b9c9c7','#d3dbd1'][(i+j)%3]);
 }
}
for(const z of kpZs){
 for(let i=0;i<20;i++){const u=i/20,v=(i+1)/20;jointTube([2285.66+28.68*u,kpRoof(u)-.14,z],[2285.66+28.68*v,kpRoof(v)-.14,z],.105,.105,'#e4ded1',6);}
}
for(let i=0;i<=10;i++){
 const u=i/10,x=2285.66+28.68*u,y=kpRoof(u)-.13;
 jointTube([x,y,kpFront],[x,y,19.65],.055,.055,'#929c93',6);
}
for(const x of [kpLeft+.37,kpRight-.37]){
 for(const y of [.14,1.0,4.9,8.6,9.42])box(x,y,7.32,.27,.15,24.1,'#b8a68c');
 for(const z of [-2,3,8,13,17.4]){
  box(x,.20,z,.42,8.7,.42,'#bba68d');box(x,8.45,z,.57,.24,.64,'#d6c6ad');
  box(x,5.45,z,.12,2.45,3.24,'#6c7e7d');
  box(x+(x<kpX?.10:-.10),5.59,z,.05,2.14,2.99,'#9bb3b1');
  for(let i=-1;i<=1;i++)box(x+(x<kpX?.16:-.16),5.59,z+i*.79,.09,2.14,.048,'#d0c9b6');
  box(x+(x<kpX?.15:-.15),6.61,z,.08,.068,2.99,'#d0c9b6');
 }
}
for(const x of [2290,2300,2310]){
 // Warm indirect linear luminaires lie just beneath the roof, never above signage.
 const yd=kpRoof((x-2285.66)/28.68)-.70;
 for(const z of [2,11]){
  box(x,yd,z,.42,.15,3.8,'#6a7d79');
  face([[x-.15,yd-.005,z-1.75],[x-.15,yd-.005,z+1.75],[x+.15,yd-.005,z+1.75],[x+.15,yd-.005,z-1.75]],'#f8e5b2');
 }
 // Rear wall: framed smoked-glass panels and brass station-style lower rail.
 box(x,1.01,18.91,7.8,6.46,.22,'#5d6e69');
 box(x,1.21,18.74,7.34,6.07,.12,'#92aaa6');
 for(const dx of [-2.45,0,2.45])box(x+dx,1.13,18.61,.10,6.30,.14,'#c7bca8');
 for(const y of [1.12,3.91,7.31])box(x,y,18.61,7.56,.12,.13,'#c7bca8');
}
box(kpX,7.75,18.88,12.1,.67,.30,'#344951');
frontSign(kpX,8.07,18.66,'KING’S CROSS · CONCOURSE',.38,'#f4dca8');

box(kpX,0,kpZ-.3,28,7.6,.62,'#845e46');
for(let row=0;row<24;row++){
 let y=.13+row*.31;
 for(let i=-18;i<18;i++){
  let x=kpX+i*.78+(row%2)*.39;
  if(Math.abs(x-kpX)>13.8)continue;
  box(x,y,kpZ+.052,.747,.282,.057,['#9c6a4d','#906249','#a47556','#a17a5b','#986f55'][(row*13+i+72)%5]);
 }
}
box(kpX,0,kpZ+.10,28,.19,.25,'#726653');box(kpX,6.4,kpZ+.13,28,.25,.27,'#b8a082');
for(const x of [2290,2310]){
 box(x,0,kpZ+.2,.62,6.6,.55,'#b8a384');
 box(x,5.9,kpZ+.25,1.0,.38,.76,'#c8b394');
 // Warm platform-style lamp with brass trim.
 box(x,4.75,kpZ+.66,.41,.48,.42,'#e7c58b');box(x,4.67,kpZ+.66,.51,.10,.51,'#58504a');roof(x,5.23,kpZ+.66,.57,.57,.23,'#66534a');
}
plaque(kpX,3.29,kpZ+.22,5.8,.86,'#25364d','PLATFORM 9¾',.42,'#f4e7ca');
plaque(kpX,2.76,kpZ+.25,3.9,.35,'#58493d','KING’S CROSS',.15,'#f7e7c8');
// The actual attraction is a stationary photo prop, not a train platform.
// Frame, tilted handle, wheels, travel cases and striped scarf.
shadow(kpX,-2.60,1.2,1.40);
for(const x of [kpX-.60,kpX+.60]){
 jointTube([x,.35,-3.87],[x,.35,-2.03],.046,.046,'#aeb1aa',9);
 jointTube([x,.35,-2.03],[x,1.17,-1.88],.047,.047,'#b7bbb3',9);
 jointTube([x,1.17,-1.88],[x,1.29,-1.58],.047,.047,'#b7bbb3',9);
 jointTube([x-.10,.26,-2.28],[x+.10,.26,-2.28],.22,.22,'#39423e',20);
 jointTube([x-.11,.26,-2.28],[x+.11,.26,-2.28],.105,.105,'#8d9b92',15);
}
jointTube([kpX-.65,1.29,-1.58],[kpX+.65,1.29,-1.58],.070,.070,'#506858',12);
for(let z=-3.64;z<-2.08;z+=.25)jointTube([kpX-.59,.39,z],[kpX+.59,.39,z],.038,.038,'#a6aaa1',8);
// Handcrafted leather cases: softly bevelled edges, functional-looking straps,
// corner caps, metal buckles and arched handles. No branded luggage or copied prop.
function kpCase(x,y,z,w,h,d,leather,liner,strap){
 const b=.067,ring=(Y,r)=>[
  [-w/2+r,-d/2+b+r],[-w/2+b+r,-d/2+r],[w/2-b-r,-d/2+r],[w/2-r,-d/2+b+r],
  [w/2-r,d/2-b-r],[w/2-b-r,d/2-r],[-w/2+b+r,d/2-r],[-w/2+r,d/2-b-r]
 ].map(([X,Z])=>[x+X,Y,z+Z]);
 const rings=[ring(y,.032),ring(y+.045,0),ring(y+h-.05,0),ring(y+h,.036)];
 for(let i=0;i<3;i++)for(let j=0;j<8;j++){const k=(j+1)%8;face([rings[i][j],rings[i][k],rings[i+1][k],rings[i+1][j]],shade(leather,.80+.19*(j/7)+.06*i));}
 face(rings[3],shade(leather,1.12));
 // Piped join along lid, each side.
 for(let zz of [-1,1])box(x,y+h*.70,z+zz*d/2,w-.12,.029,.025,liner);
 for(let xx of [-1,1])box(x+xx*w/2,y+h*.70,z,.025,.029,d-.12,liner);
 for(let dx of [-w*.29,w*.29]){
  box(x+dx,y+.047,z+d/2+.013,.094,h-.087,.029,strap);
  box(x+dx,y+h+.001,z,.094,.025,d-.11,strap);
  box(x+dx,y+h*.43,z+d/2+.039,.128,.118,.025,'#c19c63');
  box(x+dx,y+h*.455,z+d/2+.052,.073,.067,.022,'#62472f');
  box(x+dx,y+h*.47,z+d/2+.069,.020,.055,.012,'#e2c68e');
  for(let r of [.09,h-.10])box(x+dx,y+r,z+d/2+.038,.024,.024,.014,'#d9b775');
 }
 for(let dz of [-1,1])for(let dx of [-1,1]){
  box(x+dx*(w/2-.072),y+.036,z+dz*(d/2-.016),.12,.105,.033,'#9c7449');
  box(x+dx*(w/2-.072),y+h-.126,z+dz*(d/2-.016),.12,.095,.033,'#9c7449');
  box(x+dx*(w/2-.07),y+h+.002,z+dz*(d/2-.07),.104,.022,.104,'#b68d55');
 }
 // Arched padded handle mounts face the traveller.
 const f=z+d/2+.055;
 for(let dx of [-.19,.19])box(x+dx,y+h*.59,f,.10,.068,.038,'#c19b61');
 jointTube([x-.19,y+h*.625,f],[x-.13,y+h*.64,f+.12],.032,.030,liner,8);
 jointTube([x-.13,y+h*.64,f+.12],[x+.13,y+h*.64,f+.12],.042,.042,'#533a2b',10);
 jointTube([x+.13,y+h*.64,f+.12],[x+.19,y+h*.625,f],.030,.032,liner,8);
}
kpCase(kpX,.40,-3.09,1.25,.46,1.12,'#674938','#b99063','#a97946');
kpCase(kpX+.03,.86,-3.09,1.10,.37,.94,'#bd8960','#b5a180','#704b35');
// A blank cream luggage tag hangs from the upper case, no personal data.
box(kpX+.36,.91,-2.565,.145,.20,.035,'#e5d7b9',-.12);
jointTube([kpX+.36,1.13,-2.54],[kpX+.36,1.08,-2.49],.012,.012,'#8c7758',6);
// Original unbranded seasonal scarf, no house crest or actor likeness.
box(kpX+.43,1.28,-1.63,.32,.08,.30,'#315c50');
for(let k=0;k<8;k++)box(kpX+.43,.66+k*.075,-1.61,.32,.079,.045,k%2?'#cfb575':'#315c50');
for(let i=0;i<5;i++)box(kpX+.29+i*.069,.56,-1.61,.035,.11,.035,'#315c50');
person(2303.5,-1.45,'#42594e','#d4aa85','traveller');
spot('magicplatform',2300,3.0,-3.78,'🚂','Platform 9¾','魔法站台拍照点');
obstacles.push([2286,2314,-4.75,-3.78],[2299.1,2300.9,-3.8,-1.4]);

// An original educational relief gallery, inspired by three National Gallery collection subjects.
// These handcrafted 3D interpretations are not reproductions or tracing of the actual artworks.
district(2400,'#b08e67');
for(let z=-6;z<20;z+=.65)for(let x=2383;x<2417;x+=2.4){let a=x+((Math.round(z*10)&1)?.45:0);face([[a,.024,z],[a+2.33,.024,z],[a+2.33,.024,z+.60],[a,.024,z+.60]],['#b2916d','#bc9a72','#a88664','#c3a27b'][(Math.round(x*10+z*10)+50000)%4]);}
box(2400,0,-6.7,34,12.6,.6,'#45615a');box(2400,7.40,-6.26,34,.28,.31,'#c5b497');box(2400,7.7,-6.28,34,4.8,.14,'#d2c8af');for(let x of [2388,2394,2400,2406,2412]){box(x,8.0,-6.04,4.0,3.0,.12,'#b6aa8d');box(x,8.12,-5.97,3.75,2.74,.10,'#d8cdb5');box(x,9.43,-5.90,3.6,.058,.045,'#b8aa8f');}
box(2383,0,3,.5,12.6,20,'#50665e');box(2417,0,3,.5,12.6,20,'#50665e');
// Enclosed, original gallery interior. Opaque ceiling and clerestory-inspired
// lighting panels are authored geometry, not a surveyed museum reconstruction.
box(2400,0,13.1,34.8,12.6,.65,'#45615a');
face([[2382.6,12.45,-7.2],[2382.6,12.45,13.45],[2417.4,12.45,13.45],[2417.4,12.45,-7.2]],'#d7cfb9');
for(const y of [.12,1.05,6.57,7.02,11.8,12.25]){
 box(2400,y,12.72,34,.16,.28,'#b5a588');
}
for(const x of [2383.45,2416.55]){
 box(x,11.95,3,.46,.30,20,'#b9aa90');box(x,12.23,3,.70,.22,20,'#ded4bd');
}
for(const x of [2390,2400,2410]){
 // Downward-facing opaque light surface with shadow line and moulded surround.
 box(x,12.17,2.6,7.45,.28,11.9,'#aa9b80');
 face([[x-3.72,12.17,-3.35],[x-3.72,12.17,8.55],[x+3.72,12.17,8.55],[x+3.72,12.17,-3.35]],'#b7a98c');
 face([[x-3.35,12.12,-2.95],[x-3.35,12.12,8.15],[x+3.35,12.12,8.15],[x+3.35,12.12,-2.95]],'#f3e9cd');
 for(const dx of [-3.39,3.39])box(x+dx,12.01,2.6,.10,.20,11.25,'#b8a479');
 for(const zz of [-2.96,.74,4.45,8.16])box(x,12.01,zz,6.8,.16,.085,'#c6b797');
}
// A legible return door, connected to the pre-existing National Gallery lesson.
for(const x of [2386.5,2393,2407,2413.5]){
 box(x,1.25,12.72,4.6,4.8,.15,'#708176');
 box(x,1.46,12.60,4.22,4.37,.10,'#536f65');
}
box(2400,.11,12.70,5.00,6.48,.24,'#c4b391');
box(2400,.14,12.52,4.55,6.06,.20,'#543e30');
for(const x of [2398.87,2401.13]){
 box(x,.18,12.40,2.10,5.88,.14,'#785443');
 for(const y of [.5,3.25]){
  box(x,y,12.29,1.70,2.34,.12,'#a17a57');
  box(x,y+.13,12.19,1.44,2.08,.08,'#694938');
 }
}
for(const x of [2399.76,2400.24])box(x,2.65,12.10,.13,.29,.13,'#ddc187');
box(2400,6.25,12.56,5.42,.40,.36,'#d0c0a0');
frontSign(2400,6.90,12.50,'GALLERY EXIT',.43,'#ece0c4');

for(let yy of [.12,1.05,6.57,7.02]){box(2400,yy,-6.32,34,.14,.20,'#b5a588');for(let xx of [2383.35,2416.65])box(xx,yy,3,.22,.14,20,'#b5a588')}
for(let x of [2384,2395,2405,2416]){box(x,.2,-6.15,.42,6.66,.56,'#728478');box(x,6.34,-6.12,.78,.25,.64,'#c7b899');box(x,.12,-6.05,.76,.24,.72,'#a6a28b');}
for(let x of [2390,2400,2410]){
 box(x,5.95,-6.21,2.2,.12,.43,'#d5bd88');for(let k=-1;k<2;k++)box(x+k*.69,5.89,-5.96,.36,.14,.20,'#f5e1b0');
}
function artFrame(x,y,w,h,back){
 const z=-6.23;
 box(x,y-.18,z,w+.54,h+.36,.30,'#78542c');box(x,y-.10,z+.20,w+.38,h+.20,.16,'#bda16d');
 box(x,y,z+.30,w,h,.12,'#cfb57b');box(x,y+.14,z+.40,w-.28,h-.28,.035,back);
 // layered rails, gilt beading, individually varied corner detailing.
 for(let sign of [-1,1]){box(x+sign*(w/2-.07),y,z+.44,.13,h,.12,'#a17b46');box(x,y+(sign<0?.01:h-.12),z+.44,w,.12,.12,'#ab884c');for(let i=0;i<15;i++){let xx=x-w*.43+i*w*.86/14;box(xx,y+(sign<0?-.07:h+.025),z+.43,.045,.035,.06,'#e5ce95');}}
}
function artPlane(x1,y1,x2,y2,z,col){face([[x1,y1,z],[x2,y1,z],[x2,y2,z],[x1,y2,z]],col)}
// 1: chair motif, terracotta tiles, cool wall and a warm yellow rush chair.
artFrame(2390,1.45,4.5,4.5,'#668d9c');
artPlane(2387.96,1.70,2392.04,3.03,-5.77,'#a35d45');
for(let i=0;i<7;i++)jointTube([2388+i*.64,1.73,-5.74],[2390+(i-3)*.29,3.0,-5.74],.017,.017,'#d19a74',6);
for(let i=0;i<3;i++)artPlane(2388,1.89+i*.40,2392,1.92+i*.40,-5.73,'#d59b77');
// Chair is an independent 3D educational object displayed in a gilt shadowbox.
const cch=2390,cz=-5.37,och='#d6ad49';
for(let dx of [-.74,.74])for(let dz of [-.34,.34])jointTube([cch+dx,1.98,cz+dz],[cch+dx*.85,3.02,cz+dz],.10,.13,och,12);
box(cch,2.95,cz,1.77,.18,.92,'#c1973a');
// Original rush-seat teaching relief: alternating over/under strips show woven texture from the oblique observation angle.
for(let k=-7;k<=7;k++)jointTube([cch-.86,3.15,cz+k*.054],[cch+.86,3.15,cz+k*.054],.023,.023,'#e7cb75',7);
for(let k=-8;k<=8;k++)for(let j=-6;j<=7;j++){
 const x=cch+k*.098,z=cz+(j-.5)*.054,y=3.15+((k+j)%2===0?.022:-.012);
 face([[x-.018,y+.015,z-.026],[x+.018,y+.015,z-.026],[x+.018,y+.015,z+.026],[x-.018,y+.015,z+.026]],(k+j)%2===0?'#e9cc83':'#c4a458');
}
for(let dx of [-.72,.72])jointTube([cch+dx,3.0,cz-.36],[cch+dx*.9,4.55,cz-.43],.08,.10,och,12);
for(let y of [3.7,4.15,4.47])jointTube([cch-.69,y,cz-.42],[cch+.69,y+.02,cz-.42],.095,.095,och,10);
plaque(2390,1.02,-5.92,4.4,.42,'#e6dcc2','VAN GOGH’S CHAIR · STUDY',.16,'#29463c');
// 2: still life with sculptural sunflower heads, ochre palette and ceramic vessel.
artFrame(2400,1.45,4.7,4.5,'#d9b960');
artPlane(2397.88,1.70,2402.12,2.49,-5.76,'#c39c41');
const sx=2400,sz=-5.41;
cyl(sx,1.82,sz,.51,.22,'#a98542',24,.65);cyl(sx,2.04,sz,.65,.70,'#c6a857',24,.48);cyl(sx,2.74,sz,.48,.23,'#a98645',24,.31);cyl(sx,2.97,sz,.40,.09,'#7b6635',24);
for(let i=0;i<9;i++){const a=i*2.399,rr=i===0?.02:.65+(i%3)*.20,xx=sx+Math.cos(a)*rr,yy=3.35+(i%4)*.43+Math.sin(a)*.15;
 jointTube([sx+(i%3-1)*.12,2.99,sz],[xx,yy,sz+.06],.025,.03,'#6c7439',8);
 ellipsoid((sx+xx)/2+ .18,2.98+(yy-2.98)*.54,sz+.10,.29,.10,.05,'#758049',9,5);
 const rad=.28+(i%3)*.035;for(let p=0;p<11;p++){let th=p*Math.PI*2/11;ellipsoid(xx+Math.cos(th)*rad,yy+Math.sin(th)*rad,sz+.12,.15,.115,.041,['#e4b52f','#efc954','#d69521'][i%3],8,4);}
 ellipsoid(xx,yy,sz+.16,rad*.66,rad*.66,.072,['#8d642c','#b38932','#745027'][i%3],12,5);
 for(let k=0;k<7;k++){let t=k*2.399;ellipsoid(xx+Math.cos(t)*rad*.39,yy+Math.sin(t)*rad*.39,sz+.23,.035,.035,.018,'#5b482e',6,3)}
}
plaque(2400,1.02,-5.92,4.4,.42,'#e6dcc2','SUNFLOWERS · COLOUR STUDY',.16,'#29463c');
// 3: a water-lily pond motif: bridge, reflections and petal colours, not a facsimile.
artFrame(2410,1.45,5.7,4.5,'#648976');
const mx=2410;
for(let i=0;i<65;i++){let x=mx-2.49+(i*73%100)/100*4.98,y=1.76+(i*41%100)/100*3.83;
 const c=y<3.35?['#507d82','#85a59a','#5f939c','#a0bca6']:['#315f4d','#5b8253','#88a276','#487662'];
 artPlane(x,y,x+.13+(i%5)*.033,y+.065+(i%4)*.040,-5.75-(i%2)*.003,c[i%4]);}
const bx=2410,by=3.38,bz=-5.31,r=2.1;
for(let i=0;i<18;i++){let a=-1+i*2/18,b=-1+(i+1)*2/18;let va=[bx+a*r,by+.60*(1-a*a),bz],vb=[bx+b*r,by+.60*(1-b*b),bz];jointTube(va,vb,.074,.074,'#426c68',8);jointTube([va[0],va[1]+.37,bz],[vb[0],vb[1]+.37,bz],.036,.036,'#b7ca9f',8);if(i%2===0)jointTube(va,[va[0],va[1]+.37,bz],.029,.029,'#739e86',7);}
for(let i=0;i<15;i++){let x=mx-2.20+(i*43%100)/100*4.40,y=1.92+(i*53%100)/100*1.25;ellipsoid(x,y,-5.48,.24,.073,.04,['#839c56','#64916e','#b0b477'][i%3],10,4);if(i%3!==1){for(let k=0;k<5;k++){let a=k*2*Math.PI/5;ellipsoid(x+Math.cos(a)*.10,y+.04+Math.sin(a)*.06,-5.39,.075,.05,.027,i%2?'#deb5bf':'#e8e0c0',8,4)}ellipsoid(x,y+.04,-5.35,.038,.038,.020,'#e4bd65',7,4)}}
plaque(2410,1.02,-5.92,5.4,.42,'#e6dcc2','THE WATER-LILY POND · LIGHT STUDY',.16,'#29463c');
for(let x of [2394,2406]){box(x,.06,2.65,3.4,.56,1.0,'#694d3c');box(x,.62,2.65,3.5,.18,1.08,'#774944');}
plaque(2400,6.48,-5.97,8.7,.46,'#324b45','ART & COLOUR · LEARNING ROOM',.23,'#e8d7b5');
spot('artchair',2390,4.9,-5.30,'🪑','Chair','梵高的椅子');
spot('artsun',2400,4.9,-5.30,'🌻','Sunflowers','向日葵');
spot('artmonet',2410,4.9,-5.30,'🌿','Water-Lily Pond','睡莲池');
spot('gallery',2400,3.4,12.50,'','Return to National Gallery','返回国家美术馆');
obstacles.push([2383,2417,-7.1,-5.45],[2382.5,2383.75,-6.4,13],[2416.25,2417.5,-6.4,13],[2392.2,2395.8,2.0,3.3],[2404.2,2407.8,2.0,3.3]);

// Westminster Abbey Poets' Corner study room: original, interpretive Gothic architecture.
// Teaching plaques, books and coloured glazing are newly modelled, not copies of art or memorials.
district(2500,'#b3a48c');
const poX=2500,poWall=-7.5;
box(poX,0,poWall-.4,34,15,.78,'#c0b69f');
box(2483,0,4.1,.72,14,24.2,'#b6aa91');box(2517,0,4.1,.72,14,24.2,'#b6aa91');
// Close the interpretive Gothic room with a continuous opaque rear wall.
box(poX,0,16,34.8,14.7,.8,'#b9ad96');
for(let z=-7;z<19;z+=1.0)for(let i=0;i<30;i++){let x=2485+i;face([[x,.025,z],[x+.96,.025,z],[x+.96,.025,z+.96],[x,.025,z+.96]],(i+Math.round(z))%2?'#a39882':'#c6bba5');}
for(let y=.65;y<14;y+=.6){box(poX,y,poWall+.015,34,.026,.035,'#a59b86');for(let i=0;i<22;i++){let x=2484.5+i*1.5+(Math.round(y*10)%2)*.75;if(x<2516)box(x,y,poWall+.025,.025,.56,.03,'#a99f89');}}
for(let y of [.16,.85,4.9,10.35,13.05])box(poX,y,poWall+.14,34,.16,.28,'#d7ceba');
function poPillar(x,z,h=8){
 box(x,0,z,1.4,.23,1.4,'#aba08c');box(x,.23,z,1.25,.18,1.25,'#d3c9b3');cyl(x,.41,z,.51,h-.8,'#c7bca5',18);
 for(let k=0;k<4;k++){let a=Math.PI/2*k;const dx=Math.cos(a)*.45,dz=Math.sin(a)*.45;cyl(x+dx,.42,z+dz,.16,h-.83,'#d6ccb7',10);}
 cyl(x,h-.42,z,.72,.20,'#af9f87',18);cyl(x,h-.22,z,.81,.12,'#ded4bd',18);box(x,h-.1,z,1.37,.18,1.37,'#c7bca5');
}
function poArch(a,b,base,peak,z,rad=.18){
 for(let i=0;i<24;i++){let u=i/24,v=(i+1)/24;let x=a+(b-a)*u,X=a+(b-a)*v;let yy=base+(peak-base)*Math.sin(Math.PI*u)**.78,YY=base+(peak-base)*Math.sin(Math.PI*v)**.78;jointTube([x,yy,z],[X,YY,z],rad,rad,'#d3c9af',8);}
}
// The rib vault is a simplified spatial study, seen overhead between clustered piers.
for(let x of [2485,2495,2505,2515]){poPillar(x,poWall+.62,7.2);}
for(let x of [2484,2516])for(let z of [-.4,7.1,14.4])poPillar(x,z,8.2);
for(let x of [2485,2495,2505])poArch(x,x+10,7.24,12.6,poWall+.57,.22);
for(let z of [-.4,7.1,14.4])poArch(2484,2516,8.25,14.25,z,.22);
// The original vault ribs now meet an opaque curved ceiling. The profile
// follows their authored arches; it is an original study, not a survey of the Abbey.
const poVaultZ=[-8.15,-.4,7.1,14.4,16.42],poVaultH=u=>8.43+6*Math.pow(Math.sin(Math.PI*u),.78);
for(let j=0;j<poVaultZ.length-1;j++){
 const a=poVaultZ[j],b=poVaultZ[j+1];
 for(let i=0;i<24;i++){
  const u=i/24,v=(i+1)/24,x=2484+32*u,X=2484+32*v,yy=poVaultH(u),YY=poVaultH(v);
  const c=shade('#c8bea7',.92+.09*Math.sin(Math.PI*(u+v)/2)+(j%2?.015:0));
  face([[x,yy,a],[x,yy,b],[X,YY,b],[X,YY,a]],c);
 }
 // Close the narrow springing ledges between the curved vault and side walls.
 for(const [x,X] of [[2482.55,2484],[2516,2517.45]])face([[x,8.43,a],[x,8.43,b],[X,8.43,b],[X,8.43,a]],'#c0b49d');
}
// Slender longitudinal ridge and curved diagonal ribs form the visual rhythm
// between transverse arches; no extra textures or light pass.
for(let j=0;j<poVaultZ.length-1;j++){
 const a=poVaultZ[j],b=poVaultZ[j+1];
 jointTube([2500,14.25,a],[2500,14.25,b],.12,.12,'#d8cdb3',8);
 if(j===3)continue;
 for(const [za,zb] of [[a,b],[b,a]]){
  for(let i=0;i<12;i++){
   const u=i/12,v=(i+1)/12;
   jointTube([2484+32*u,poVaultH(u)-.20,za+(zb-za)*u],[2484+32*v,poVaultH(v)-.20,za+(zb-za)*v],.11,.11,'#d8cdb3',6);
  }
 }
 ellipsoid(2500,14.02,(a+b)/2,.32,.20,.32,'#b39c73',12,6);
}
// Rear wall: an original carved arched timber doorway and restrained stone panels.
for(const y of [.16,.85,4.9,7.94])box(poX,y,15.48,34,.16,.26,'#d7ceba');
for(const x of [2487,2494,2506,2513]){
 box(x,1.1,15.44,5.18,5.5,.25,'#a99c85');
 box(x,1.32,15.29,4.86,5.06,.13,'#c5b9a1');
}
for(const x of [2497.3,2502.7]){
 box(x,0,15.38,.55,5.8,.72,'#d6cbb4');box(x,0,15.1,.83,.22,.74,'#bcaf96');
}
box(poX,.12,15.30,5.0,5.8,.24,'#695645');
for(const x of [2498.78,2501.22]){
 box(x,.16,15.15,2.25,5.64,.18,'#80634c');
 for(const y of [.55,3.12]){box(x,y,15.02,1.83,2.24,.11,'#b19a72');box(x,y+.14,14.95,1.57,1.97,.06,'#6f5642');}
}
for(const x of [2499.8,2500.2])box(x,2.58,14.84,.11,.25,.09,'#c6a46a');
for(let i=0;i<24;i++){
 const u=i/24,v=(i+1)/24;const h=t=>5.72+2.05*Math.sin(Math.PI*t)**.73;
 jointTube([2497.3+5.4*u,h(u),15.23],[2497.3+5.4*v,h(v),15.23],.25,.25,'#e0d5bc',9);
}
frontSign(poX,6.38,15.11,'LITERARY WALK',.36,'#5b5143');
function poWindow(x,z,w=5.1,h=6.7){
 const y=5.25;
 gothicWindow(x,y,z,w,h,'#dfd5bf','#425766');
 // Geometric original stained-glass mosaics within pointed lancet silhouette.
 const c=['#2f5975','#436a94','#b68a43','#7f394e','#658177','#b8c3a1'];
 for(let row=0;row<10;row++){
  let dy=row*.59,fr=dy/h,half=w*.46*(fr<.58?1:(1-fr)/.42);
  for(let i=-5;i<5;i++){let xx=x+(i+.5)*w/10;if(Math.abs(xx-x)+w*.043>half)continue;
   const py=y+.36+dy,rr=w*.048;face([[xx-rr,py,z+.097],[xx,py-.25,z+.097],[xx+rr,py,z+.097],[xx,py+.25,z+.097]],c[(row*3+i+18)%c.length]);}
 }
 for(let i=-1;i<=1;i++)box(x+i*w/3,y,z+.12,.08,h*.80,.045,'#c3b79d');
 // Rose-like tracery at crown.
 for(let k=0;k<8;k++){let a=k*Math.PI/4,b=(k+1)*Math.PI/4;const yy=y+h*.74,r=.42;
 jointTube([x+Math.cos(a)*r,yy+Math.sin(a)*r,z+.14],[x+Math.cos(b)*r,yy+Math.sin(b)*r,z+.14],.045,.045,'#eadac0',7);}
}
for(let x of [2490,2500,2510])poWindow(x,poWall+.07,6.0,6.8);
// Original informational wall plaques with gilded trim; not engraved replicas.
function poMemorial(x,y,w,h,heading,sub,year){
 const z=poWall+.21;
 box(x,y-.12,z,w+.48,h+.42,.25,'#9f927c');box(x,y,z+.16,w+.32,h+.17,.15,'#d7cdb7');box(x,y+.15,z+.26,w-.08,h-.12,.1,'#6e6b61');
 box(x,y-.10,z+.32,w+.51,.13,.22,'#d0c4ad');
 for(let side of [-1,1]){box(x+side*(w/2+.11),y,z+.34,.16,h+.14,.15,'#e6dbc5');box(x+side*(w/2+.11),y+h,z+.34,.30,.14,.22,'#c0ad90');}
 frontSign(x,y+h*.78,z+.40,heading,.35,'#f5e8c8');frontSign(x,y+h*.50,z+.40,sub,.24,'#e9dfc9');frontSign(x,y+h*.24,z+.40,year,.20,'#e3cd9d');
}
// Learning-labelled viewpoints, not the actual location or size of tablet.
poMemorial(2490,1.62,5.5,2.55,'JANE AUSTEN','1775 – 1817','MEMORIAL · 1967');
poMemorial(2500,1.65,6.5,2.65,'POETS’ CORNER','WESTMINSTER ABBEY','LITERATURE · LEARNING ROOM');
poMemorial(2510,1.62,5.6,2.55,'WILLIAM SHAKESPEARE','1564 – 1616','MEMORIAL · 1741');
// Two original oak reading lecterns. The open volume has a visibly bound
// spine, raised curved leaves and paper-edge layers; its footprint is unchanged.
function poBook(x,z,col,title,author){
 const oak='#795b3c',light='#a58353',dark='#59462e';
 box(x,0,z,1.58,.13,1.23,dark);box(x,.13,z,1.33,.12,.98,oak);
 // Four slender legs and cross braces, all within the old 1.76 x 1.30 footprint.
 for(const dx of [-.54,.54])for(const dz of [-.41,.41]){
  box(x+dx,.24,z+dz,.13,1.10,.14,oak);
  box(x+dx,.25,z+dz,.18,.13,.18,light);
 }
 for(const dz of [-.41,.41])box(x,.37,z+dz,1.20,.085,.10,light);
 for(const dx of [-.54,.54])box(x+dx,.37,z,.095,.085,.93,light);
 // Slope toward the learner. Each deck surface is a closed wedge.
 const y=v=>1.49-v*.46;
 const V=(u,v,h=0)=>[x+u,y(v)+h,z+v];
 const slab=(u,U,v,W,h,H,c,top=true)=>{
  const a=V(u,v,h),b=V(U,v,h),d=V(u,W,h),e=V(U,W,h),A=V(u,v,H),B=V(U,v,H),D=V(u,W,H),E=V(U,W,H);
  if(top)for(let n=0;n<8;n++){const t=v+(W-v)*n/8,T=v+(W-v)*(n+1)/8;face([V(u,t,H),V(U,t,H),V(U,T,H),V(u,T,H)],shade(c,1.12));}face([a,b,B,A],shade(c,.76));face([b,e,E,B],shade(c,.88));face([e,d,D,E],c);face([d,a,A,D],shade(c,.77));
 };
 slab(-.80,.80,-.55,.56,-.14,0,oak,false);for(const [u,U,v,W] of [[-.80,-.69,-.55,.56],[.69,.80,-.55,.56],[-.69,.69,-.55,-.45],[-.69,.69,.40,.56]])slab(u,U,v,W,-.015,0,oak);slab(-.81,.81,.48,.56,.005,.105,light);
 // The two covers project slightly beyond the pages.
 slab(-.69,-.018,-.45,.40,.026,.073,col,false);slab(.018,.69,-.45,.40,.026,.073,col,false);for(const [u,U,v,W] of [[-.69,-.65,-.45,.40],[.65,.69,-.45,.40],[-.65,.65,-.45,-.415],[-.65,.65,.366,.40]])slab(u,U,v,W,.028,.073,col);
 slab(-.046,.046,-.45,.40,.055,.115,col);
 const profile=[0,.033,.05,.052,.042,.018,-.004];
 for(const side of [-1,1]){
  const u=i=>side*(.035+i*.103),Y=i=>.116+profile[i];
  for(let i=0;i<6;i++){
   const A=V(u(i),-.415,Y(i)),B=V(u(i+1),-.415,Y(i+1)),C=V(u(i+1),.365,Y(i+1)),D=V(u(i),.365,Y(i));
   face([A,B,C,D],i===0?'#d6c6a4':i%2?'#eadbb8':'#f0e2c0');
   face([D,C,V(u(i+1),.365,.081),V(u(i),.365,.081)],'#cdb992');
   for(const h of [.091,.104])face([V(u(i),.367,h),V(u(i+1),.367,h),V(u(i+1),.367,h+.006),V(u(i),.367,h+.006)],'#a89373');
  }
  face([V(u(6),-.415,Y(6)),V(u(6),.365,Y(6)),V(u(6),.365,.080),V(u(6),-.415,.080)],'#d0bd96');
  // Authored abstract lines, not a reproduction of a printed edition.
  for(let row=0;row<7;row++){
   const v=-.32+row*.092,from=row===0?2:1,to=row===6?4:5;
   for(let i=from;i<to;i++)face([V(u(i),v,Y(i)+.003),V(u(i+1),v,Y(i+1)+.003),V(u(i+1),v+.012,Y(i+1)+.003),V(u(i),v+.012,Y(i)+.003)],row===0?'#876949':'#b4a180');
  }
 }
 // Ribbon follows the book's spine and extends past the fore edge.
 face([V(-.021,-.39,.123),V(.025,-.39,.123),V(.025,.39,.126),V(-.021,.39,.126)],col);
 face([V(-.021,.39,.126),V(.025,.39,.126),V(.025,.49,.07),V(-.021,.49,.04)],col);
 plaque(x,1.02,z+.60,1.58,.39,'#4c594a',title,.122,'#f8e9c5');frontSign(x,.97,z+.64,author,.105,'#f9eccf');
}
poBook(2490,-3.45,'#783d43','PRIDE & PREJUDICE','JANE AUSTEN · 1813');
poBook(2510,-3.45,'#405e61','HAMLET','WILLIAM SHAKESPEARE');
for(let x of [2494,2506]){box(x,.09,2.7,2.8,.50,.95,'#7e6950');box(x,.59,2.7,2.9,.12,1.0,'#967d5a');}
plaque(poX,4.65,poWall+.45,8.6,.45,'#46514b','WESTMINSTER · LITERARY WALK',.22,'#eddfba');
spot('poetscorner',2500,4.8,poWall+.72,'⛪','Poets’ Corner','文学研学');
spot('poetsausten',2490,4.65,poWall+.74,'📚','Jane Austen','简·奥斯汀');
spot('poetsshakespeare',2510,4.65,poWall+.74,'✍️','Shakespeare','莎士比亚');
obstacles.push([2483,2517,-8.2,-6.9],[2482.5,2483.8,-7.5,16.42],[2516.2,2517.5,-7.5,16.42],[2489.12,2490.88,-4.1,-2.8],[2509.12,2510.88,-4.1,-2.8],[2492.5,2495.5,2.15,3.25],[2504.5,2507.5,2.15,3.25]);

for(const x of [2484,2516])for(const z of [-.4,7.1,14.4])obstacles.push([x-.82,x+.82,z-.82,z+.82]);
for(const x of [2485,2495,2505,2515])obstacles.push([x-.76,x+.76,poWall-.14,poWall+1.38]);

// V10.13 Cambridge field study: river view, original Gothic chapel model, separate Trinity viewpoint.
// Covered bridge's stone arch and open window bays are illustrative geometry based on St John's history.
for(let k=0;k<24;k++){
 let a=Math.PI*k/24,b=Math.PI*(k+1)/24,o=600;
 const v=(t,z,r,h)=>[o+r*Math.cos(t),.12+h*Math.sin(t),z];
 for(let z of [-11.38,-14.22])face([v(a,z,6.82,3.66),v(b,z,6.82,3.66),v(b,z,6.29,3.10),v(a,z,6.29,3.10)],k%3?'#c5b89e':'#ac9e87');
 face([v(a,-11.38,6.29,3.10),v(b,-11.38,6.29,3.10),v(b,-14.22,6.29,3.10),v(a,-14.22,6.29,3.10)],'#8b8171');
}
for(let x=593.6;x<607;x+=.85){box(x,5.74,-11.63,.43,.36,.24,'#c3b69d');box(x,5.69,-11.78,.56,.09,.37,'#d4c7ac')}
for(let x of [593.4,606.6]){box(x,0,-12.6,1.0,3.48,3.2,'#b6a68d');box(x,3.28,-12.6,1.17,.22,3.35,'#cec0a4')}
// Low riverbank brick and greenery, stepped frontage on the right bank.
for(let k=0;k<23;k++){const z=-16+k*1.42;for(let x of [593.12,606.88]){box(x,.02,z,.35,.27,1.34,k%3?'#817b60':'#9d9075');box(x,.29,z,.46,.10,1.4,'#a9a184')}}
box(611,0,-9,7.1,7.3,8.4,'#a28d72');
for(const f of faces.slice(-5,-1))f.materialOverride=1;
roof(611,7.3,-9,7.5,8.8,1.6,'#635b51');
for(let z=-12.0;z<-5.5;z+=2.15)for(let yy of [1.35,3.85])camBankWindow(607.45,-1,z,yy,1.17,1.88,true);
for(let y of [.50,3.42,6.88])box(607.39,y,-9,.21,.12,8.28,'#d0ba97');
// Restrained corner quoins, high enough not to interfere with learning.
for(let y=.8;y<6.9;y+=.49)box(607.39,y,-4.94,.14,.23,.44,'#c5b295');
for(let x of [608.7,611,613.3]){for(let yy of [1.2,3.8]){gothicWindow(x,yy,-4.74,1.20,1.7,'#cfbe9d','#485c5c');box(x,yy-.12,-4.62,1.42,.12,.24,'#c2ad8c')}}
for(let y of [.65,3.45,6.8])box(611,y,-4.66,7.14,.11,.19,'#c7b392');
for(let x of [609,613]){box(x,8.05,-9,.78,1.45,.9,'#876850');box(x,9.50,-9,.98,.18,1.1,'#b9aa8c')}

// A stationary educational punt: flat bottom and flared bow. Seated viewpoint starts just behind its bow.
box(600,.012,-20.7,13,.025,4.5,'#558d8b');
box(600,.010,-29,13,.024,13.4,'#568b89');
// Replace only these six decorative, distant bank trees with lighter rounded
// crowns and exposed trunks. Keep the original positions and bank pads.
// Cam-only foliage primitive: genuine triangular polar caps and analytic
// unit normals. The shared ellipsoid/Rowan geometry is intentionally untouched.
// Avoid normalizing a zero-area fan triangle at the collapsed latitude ring.
function camCanopy(x,y,z,rx,ry,rz,c,n=8,rings=4,uniformColour=false){
 const rows=[];
 for(let k=0;k<=rings;k++){
  const t=-Math.PI/2+k*Math.PI/rings,rad=(k===0||k===rings)?0:Math.cos(t),sy=(k===0?-1:k===rings?1:Math.sin(t));
  rows.push(Array.from({length:n},(_,i)=>{
   const a=2*Math.PI*i/n,dx=rad*Math.cos(a),dz=rad*Math.sin(a);
   const v=[x+rx*dx,y+ry*sy,z+rz*dz],q=[dx/rx,sy/ry,dz/rz],m=Math.hypot(...q);
   return {v,n:q.map(a=>a/m)};
  }));
 }
 for(let k=0;k<rings;k++)for(let i=0;i<n;i++){
  const j=(i+1)%n,a=rows[k][i],b=rows[k][j],d=rows[k+1][i],e=rows[k+1][j];
  // One real triangle per polar sector; ordinary rings keep the original quad.
  const verts=k===0?[a,e,d]:k===rings-1?[a,b,e]:[a,b,e,d];
  const color=uniformColour?c:shade(c,.89+.11*Math.cos(i*2*Math.PI/n-.7)+.08*k/rings);
  face(verts.map(t=>t.v),color);
  const f=faces[faces.length-1];f.normals=verts.map(t=>t.n);f.materialOverride=0;f.camCrown=true;
 }
}
function camGroveTree(x,z,k){
 const h=3.9*k;
 cyl(x,.12,z,.13*k,2.48*k,'#705f48',8,.074*k);
 jointTube([x,1.66*k,z],[x-.56*k,2.77*k,z+.12*k],.069*k,.026*k,'#6d6149',6);
 jointTube([x,1.85*k,z],[x+.58*k,2.87*k,z-.16*k],.060*k,.022*k,'#6d6149',6);
 camCanopy(x-.51*k,h*.83,z+.19*k,1.20*k,1.19*k,.99*k,'#5c784d',9,4,true);
 camCanopy(x+.56*k,h*.88,z-.18*k,1.17*k,1.34*k,1.02*k,'#718756',9,4,true);
 camCanopy(x+.12*k,h*.99,z+.10*k,1.10*k,.98*k,1.06*k,'#819760',8,4,true);
}
for(let x of [591,609])for(let z of [-20,-28,-34]){camGroveTree(x,z,1.35);box(x,.01,z,3.6,.1,6.3,'#8c9b70')}
// Original static river colour study: softened green reflection beside the
// stone banks and cool sky tint down the central channel. No real-time
// reflection pass, added textures, or geographic navigation claim.
{
 const x0=593.36,x1=606.64,z0=-35.5,z1=24.0,NX=6,NZ=17;
 function tint(x,z){
  const u=Math.abs(x-600)/6.64,edge=Math.pow(u,2.6);
  const soft=.5+.5*Math.cos(z*.92+x*.71),under=Math.exp(-((z+12.7)**2)/14);
  return [79+12*soft-13*edge-16*under,127+11*soft-14*edge-17*under,128+9*soft-25*edge-16*under].map(v=>Math.max(0,Math.min(255,v)));
 }
 for(let i=0;i<NX;i++)for(let j=0;j<NZ;j++){
  const x=x0+(x1-x0)*i/NX,X=x0+(x1-x0)*(i+1)/NX,z=z0+(z1-z0)*j/NZ,Z=z0+(z1-z0)*(j+1)/NZ;
  const pts=[[x,.082,Z],[X,.082,Z],[X,.082,z],[x,.082,z]],rgb=pts.map(q=>tint(q[0],q[2]));
  face(pts,'rgb('+[0,1,2].map(k=>Math.round(rgb.reduce((n,a)=>n+a[k],0)/4)).join(',')+')');
  const f=faces[faces.length-1];f.vertexColours=rgb.map(q=>q.map(v=>v/255).concat(1));f.materialOverride=0;
 }
 for(let i=0;i<44;i++){
  let z=-34.8+(i*2.913)%58.2,x=594.25+(i*5.073)%11.5,w=.40+(i%7)*.24;
  if(x-w/2<593.4||x+w/2>606.6)continue;
  let c=i%5===0?'#99b3a6':i%3===0?'#507f7e':'#81a39a',y=.086;
  face([[x-w/2,y,z],[x+w*.37,y,z-.020],[x+w/2,y,z+.022],[x-w*.32,y,z+.036]],c);
 }
 // A gently receding scenic bend, behind the original bridge. This is
 // merely the distant study view; the interactive observation lane is unchanged.
 const sections=[[-35.5,600],[-41.0,600.6],[-47.0,603.0],[-53.0,607.0],[-59.0,611.0]];
 for(let i=0;i<sections.length-1;i++){
  let [z,c]=sections[i],[Z,C]=sections[i+1];
  face([[c-6.64,.082,z],[c+6.64,.082,z],[C+6.64,.082,Z],[C-6.64,.082,Z]],'#608c89');
  for(let d of [-1,1]){
   let a=c+d*6.64,b=C+d*6.64,A=c+d*18.5,B=C+d*15.8;
   face([[a,.09,z],[A,.12,z],[B,.12,Z],[b,.09,Z]],'#81966b');
   face([[a,.09,z],[b,.09,Z],[b+d*.55,.11,Z],[a+d*.55,.11,z]],'#637d56');
   // A low, continuous distant hedge follows the dry bank, never the water.
   let h=.58+(i%2)*.16,g=.62+((i+1)%2)*.17;
   face([[a+d*.70,.11,z],[b+d*.70,.11,Z],[b+d*.70,g,Z],[a+d*.70,h,z]],'#607d55');
   face([[a+d*.70,h,z],[b+d*.70,g,Z],[b+d*1.48,g-.08,Z],[a+d*1.48,h-.08,z]],'#7b9165');
  }
 }
 // Low-cost distant trees, silhouettes interleave along the banks. Avoid
 // blocking the water or recreating a particular historic garden.
 for(const [x,z,k] of [[591.5,-38,1.05],[609,-39,.9],[593,-42,.9],[611.5,-45,.85],[595.3,-48,1.02],[598.7,-53,.86],[601.5,-57,.98]]){
  const h=4.4*k;
  cyl(x,.12,z,.105*k,h*.62,'#665f48',7,.075*k);
  camCanopy(x-.37*k,h*.68,z+.17*k,1.67*k,1.30*k,1.24*k,'#5a7351',8,4);
  camCanopy(x+.64*k,h*.79,z-.29*k,1.44*k,1.42*k,1.32*k,'#72865c',8,4);
 }
}
const puntCx=600,puntZ=6.3;
box(puntCx,.14,puntZ,1.7,.20,4.4,'#886544');
box(puntCx,.34,puntZ,1.46,.08,4.0,'#c5a776');
for(let side of [-1,1]){box(puntCx+side*.81,.26,puntZ,.13,.52,4.5,'#a67a4a');box(puntCx+side*.82,.77,puntZ,.17,.10,4.6,'#d3af76')}
for(let zz of [-1.4,.15,1.35]){box(puntCx,.44,puntZ+zz,1.53,.14,.32,'#bd9865');box(puntCx,.59,puntZ+zz,1.43,.08,.29,'#536b66')}
for(let side of [-1,1]){face([[puntCx+side*.84,.26,puntZ-2.25],[puntCx+side*.83,.81,puntZ-2.25],[puntCx+side*.56,.59,puntZ-2.86],[puntCx+side*.46,.23,puntZ-2.86]],'#9b7247')}
box(puntCx,.23,puntZ-2.78,1.10,.36,.17,'#9b7247');
// King's College-inspired exterior and original science learning desk (not an actual memorial or exhibition).
district(2600,'#91a078');cobbles(2600,-2,18,21,['#b8ac92','#c8bda1','#a9a08d']);
// King's Chapel educational south elevation: late Perpendicular stonework, slender
// tracery, pinnacled buttresses and octagonal corner turrets. Sources: King's College
// Chapel history and heritage visual assessment, NHLE 1139003. Original geometry,
// clearly a compressed architectural impression, not measured survey or glass copy.
{
 const x0=2600,zWall=-8.5,body='#b9b1a0',stone='#d2c7ad',shadowStone='#918879',top='#c5baa4';
 // Exterior only: match the solid nave, foreground buttresses and four
 // corner turrets to walking collision. Leave the study lawn and paths open.
 obstacles.push([x0-12.5,x0+12.5,-14.5,-8.32]);
 for(let i=0;i<=10;i++){const x=x0-12+i*2.4;obstacles.push([x-.42,x+.42,-8.75,-7.16]);}
 for(let x of [2587.75,2612.25])for(let z of [-8.63,-14.36])obstacles.push([x-1.02,x+1.02,z-1.02,z+1.02]);
 box(x0,0,-11.5,25,10.4,6.0,body);
 roof(x0,10.4,-11.5,25.5,6.35,.73,'#6a7070'); // low lead roof behind pierced parapet
 box(x0,.15,zWall-.02,25,.28,.22,shadowStone);
 box(x0,1.72,zWall-.02,25,.17,.30,stone);
 for(let row=0;row<16;row++){
  let y=.53+row*.55;
  face([[x0-12.48,y,zWall+.01],[x0+12.48,y,zWall+.01],[x0+12.48,y+.025,zWall+.01],[x0-12.48,y+.025,zWall+.01]],'#a99f8e');
 }
 // Ten compressed bays: use flat, recess-coloured glass and fine leaded lights.
 for(let i=0;i<10;i++){
   const x=x0-10.8+i*2.4,y=2.08,w=1.76,h=6.48,z=zWall+.11;
   const outer=[[-w/2,0],[-w/2,4.86],[-.70,5.35],[-.43,5.80],[0,6.48],[.43,5.80],[.70,5.35],[w/2,4.86],[w/2,0]];
   const inner=outer.map(([a,b])=>[a*.86,.14+b*.94]);
   face(outer.map(([a,b])=>[x+a,y+b,z]),stone);
   face(inner.map(([a,b])=>[x+a,y+b,z+.02]),'#334c55');
   // Four narrow coloured lights (restrained exterior suggestion, no copied iconography).
   const h0=4.54;
   for(let k=0;k<4;k++)for(let r=0;r<5;r++){
     const a=-.718+k*.359,b=a+.315,bot=y+.22+r*.846,cap=bot+.78;
     const c=['#647b7f','#597580','#6f7c78','#8c8469','#49616b','#6b7377'][(i+2*k+r)%6];
     face([[x+a,bot,z+.026],[x+b,bot,z+.026],[x+b,cap,z+.026],[x+a,cap,z+.026]],c);
   }
   for(let dx of [-.37,0,.37])ribbon([x+dx,y+.18,z+.04],[x+dx,y+h0+.43,z+.04],.065,stone);
   for(let yy of [1.85,3.62,4.93])ribbon([x-.75,y+yy,z+.04],[x+.75,y+yy,z+.04],.065,stone);
   // Pointed Perpendicular subdivisions and branching upper tracery.
   for(let d of [-1,1]){
     ribbon([x+d*.73,y+4.96,z+.04],[x+d*.38,y+5.63,z+.04],.065,stone);
     ribbon([x+d*.38,y+5.63,z+.04],[x,y+6.22,z+.04],.065,stone);
     ribbon([x+d*.38,y+4.96,z+.04],[x+d*.22,y+5.47,z+.04],.065,stone);
     ribbon([x+d*.22,y+5.47,z+.04],[x,y+5.84,z+.04],.065,stone);
   }
   ribbon([x,y+4.95,z+.04],[x,y+6.20,z+.04],.075,stone);
   box(x,y-.15,z+.10,2.00,.16,.38,stone);
   // Lower blind quatrefoil panel hints at side chapel stonework without overloading.
   box(x,.64,zWall+.08,1.31,.81,.09,top);
   face([[x-.40,.80,z+.05],[x-.40,1.16,z+.05],[x,1.35,z+.05],[x+.40,1.16,z+.05],[x+.40,.80,z+.05]],'#9a9281');
 }
 // Ten pairs of stepped and gabled buttresses simplified to eleven foreground piers.
 for(let i=0;i<=10;i++){
  const x=x0-12+i*2.4;
  box(x,0,-8.09,.52,8.5,1.30,'#b3a998');
  box(x,.11,-7.91,.83,.32,1.34,shadowStone);
  box(x,.43,-7.87,.74,2.02,1.41,top);
  box(x,2.45,-7.92,.73,.14,1.52,stone);
  box(x,2.59,-8.10,.64,3.03,1.22,body);
  box(x,5.54,-8.04,.70,.21,1.33,stone);
  box(x,5.75,-8.19,.52,3.18,.95,top);
  const y=8.89;
  box(x,y,-8.15,.69,.19,.93,stone);
  face([[x-.36,y+.22,-7.66],[x+.36,y+.22,-7.66],[x,y+.80,-7.66]],stone);
  cyl(x,y+.25,-8.09,.31,1.37,top,6,.27);
  cyl(x,y+1.62,-8.09,.34,.64,stone,6,.045);
  cyl(x,y+2.25,-8.09,.08,.18,stone,6,.035);
 }
 // Pierced lozenge parapet, not castle crenellation.
 for(let z of [zWall]){
  box(x0,9.90,z,25.6,.19,.25,shadowStone);
  box(x0,10.12,z,25.6,.16,.23,stone);
  box(x0,10.61,z,25.6,.15,.25,stone);
  for(let i=0;i<25;i++){
    const x=x0-12+i;
    face([[x-.065,10.26,z+.12],[x+.065,10.26,z+.12],[x+.065,10.61,z+.12],[x-.065,10.61,z+.12]],top);
    face([[x+.13,10.27,z+.12],[x+.35,10.44,z+.12],[x+.13,10.61,z+.12],[x+.63,10.61,z+.12],[x+.85,10.44,z+.12],[x+.63,10.27,z+.12]],stone);
  }
 }
 // Four octagonal corner turrets with lantern stratum and crocketed silhouettes.
 for(let x of [2587.75,2612.25])for(let z of [-8.63,-14.36]){
   cyl(x,0,z,1.0,11.8,body,8,.88);
   for(let y of (z>-10?[.21,3.2,6.25,9.45,11.65]:[9.45,11.65]))cyl(x,y,z,.99,.18,stone,8,.99);
   for(let y of [1.3,4.1,7.2,10.3])if(z>-10){
     face([[x-.095,y,z+.94],[x+.095,y,z+.94],[x+.095,y+.76,z+.94],[x,y+.88,z+.94],[x-.095,y+.76,z+.94]],'#646459');
   }
   cyl(x,11.8,z,1.02,.23,stone,8,.94);
   cyl(x,12.03,z,.78,.71,top,8,.70);
   for(let t=0;t<8;t+=(z>-10?2:4)){
     let a=t*Math.PI/4,xx=x+.73*Math.cos(a),zz=z+.73*Math.sin(a);
     cyl(xx,12.10,zz,.18,.65,lightStone(),6,.15);
     cyl(xx,12.75,zz,.19,.54,stone,6,.025);
   }
   cyl(x,12.75,z,.52,.18,stone,8,.33);
   cyl(x,12.93,z,.33,.71,top,8,.06);
 }
 function lightStone(){return '#dfd4bc'}
 // Quiet lawn in front; extend the cobbled pedestrian approach behind the study desk.
 face([[2589,.027,18],[2611,.027,18],[2611,.027,26],[2589,.027,26]],'#a8a08a');
 for(let j=0;j<8;j++)for(let k=0;k<13;k++){
   let px=2594+k*.92+(j%2)*.45,pz=18+j;
   face([[px,.032,pz],[px+.85,.032,pz],[px+.85,.032,pz+.92],[px,.032,pz+.92]],['#b4ab96','#c0b4a0','#a39b88'][(j*2+k)%3]);
 }
}
for(let x of [2586,2614]){tree(x,1,1.3);bench(x,4)}
// Original learning furniture: mount the study board to the desk instead of
// floating it above the counter. The actual archive is not an outdoor exhibit.
obstacles.push([2595.45,2600.55,6.42,8.18],[2600.60,2601.40,8.70,9.50]);
box(2598,.04,7.3,4.9,.99,1.58,'#725944');
box(2598,1.03,7.3,5.1,.13,1.72,'#bd9b6b');
box(2598,.20,8.09,4.68,.74,.08,'#856a4c');
for(let x of [2596.1,2599.9])box(x,.06,8.12,.15,.92,.16,'#b39771');
for(let x of [2596.57,2599.43])box(x,1.16,6.78,.13,.83,.17,'#8e714f');
box(2598,1.66,6.78,3.25,1.26,.13,'#987951');
box(2598,1.75,6.86,3.04,1.08,.07,'#385b59');
frontSign(2598,2.48,6.92,'ALAN TURING · 1931',.20,'#fff0ce');
frontSign(2598,2.05,6.92,'KING’S COLLEGE · STUDY',.145,'#ecdfb6');
// Original tangible 3x3 computational-thinking board, matching the existing
// English direction puzzle. A teaching object, not an archival Turing machine.
{
 const center=2598,front=8.06,back=7.03,half=1.60,yFront=1.225,yBack=1.91;
 const pt=(u,v,h=0)=>[center+u,yFront+(yBack-yFront)*v+h,front+(back-front)*v];
 function plane(a,b,c,d,col,h=0){face([pt(a,c,h),pt(b,c,h),pt(b,d,h),pt(a,d,h)],col)}
 function panel(u0,u1,v0,v1,col,thick=.045){
  plane(u0,u1,v0,v1,col,thick);
  face([pt(u0,v0),pt(u1,v0),pt(u1,v0,thick),pt(u0,v0,thick)],shade(col,.74));
  face([pt(u0,v0),pt(u0,v1),pt(u0,v1,thick),pt(u0,v0,thick)],shade(col,.83));
  face([pt(u1,v0),pt(u1,v1),pt(u1,v1,thick),pt(u1,v0,thick)],shade(col,.89));
 }
 // Hinged wooden lectern with actual thickness and a bevelled solid rim.
 plane(-half,half,0,1,'#ac906b');
 face([pt(-half,0),pt(half,0),[center+half,1.16,front],[center-half,1.16,front]],'#70533d');
 for(let side of [-1,1])face([pt(side*half,0),pt(side*half,1),[center+side*half,1.16,back],[center+side*half,1.16,front]],'#8f6e4e');
 plane(-half+.085,half-.085,.067,.925,'#385d59',.023);
 const start=6,goal=2,walls=new Set([3,5]),gridW=2.92,cellW=gridW/3,cellV=.83/3;
 for(let i=0;i<9;i++){
  let r=Math.floor(i/3),c=i%3,u=-gridW/2+c*cellW+.045,U=u+cellW-.09,v=.072+(2-r)*cellV+.025,V=v+cellV-.05;
  const col=walls.has(i)?'#345251':i===goal?'#c99c52':i===start?'#91aa97':'#eadbb9';
  if(walls.has(i))panel(u,U,v,V,col,.131);else plane(u,U,v,V,col,.045);
  // Painted perimeter and clear cell gutters; keep the solids only for obstacles.
  if(walls.has(i)){
   const m=(u+U)/2,k=(v+V)/2;
   face([pt(m-.14,k-.06,.134),pt(m-.10,k-.085,.134),pt(m+.14,k+.06,.134),pt(m+.10,k+.085,.134)],'#b2bdad');
   face([pt(m-.14,k+.06,.134),pt(m-.10,k+.085,.134),pt(m+.14,k-.06,.134),pt(m+.10,k-.085,.134)],'#b2bdad');
  }
  if(i===start){
   const x=(u+U)/2,k=(v+V)/2,p=pt(x,k,.063);
   cyl(p[0],p[1]-.014,p[2],.115,.085,'#355c62',8,.122);
   face(Array.from({length:8},(_,j)=>{const a=j*Math.PI/4;return [p[0]+.104*Math.cos(a),p[1]+.075,p[2]+.104*Math.sin(a)]}),'#e5c780');
  }
  if(i===goal){
   const p=pt((u+U)/2,(v+V)/2,.07);
   box(p[0],p[1],p[2],.13,.035,.12,'#b08a4d');
   box(p[0],p[1]+.035,p[2],.024,.315,.024,'#c4b28a');
   face([[p[0],p[1]+.36,p[2]],[p[0]+.24,p[1]+.32,p[2]],[p[0],p[1]+.19,p[2]]],'#a45f4c');
  }
 }
 // Two original direction tiles near the board.
 for(const [x,d] of [[2595.98,-1],[2600.02,1]]){
  box(x,1.16,7.61,.62,.06,.63,'#6e5842');box(x,1.22,7.61,.57,.11,.58,'#d2c39e');
  const Z=7.61,Y=1.334;
  face([[x-d*.16,Y,Z-.045],[x+d*.031,Y,Z-.045],[x+d*.031,Y,Z-.142],[x+d*.18,Y,Z],[x+d*.031,Y,Z+.142],[x+d*.031,Y,Z+.045],[x-d*.16,Y,Z+.045]],'#3b6560');
 }
 plaque(center,1.035,8.218,2.5,.11,'#4b655c','FOLLOW INSTRUCTIONS',.082,'#f2dfb5');
}

person(2601,9.1,'#47635c','#d2a575','teacher');
spot('camturing',2598,4.8,6.9,'🎓','King’s College','图灵与计算思维');
for(let a of [[-.66,3.24,3.63],[.58,3.52,3.69],[-.17,3.82,3.60],[.98,3.13,3.55]]){ball(1207+a[0],a[1],a[2],.16,'#b43c35');jointTube([1207+a[0],a[1]+.12,a[2]],[1207+a[0]+.04,a[1]+.24,a[2]-.03],.018,.014,'#694b33',6)}
spot('camnewton',1207,5.05,2,'🍎','Newton study','苹果与重力');


// An optional original townhouse-hotel reception. No actual hotel, guest data,
// brand or extra stamp: learners return to the existing hotel dialogue.
{
 const X=2800, cream='#d6c5a9',wood='#725243',trim='#987155',dark='#3d4846',gold='#ba985e';
 const B=(x,y,z,w,h,d,c,rot=0)=>box(X+x,y,z,w,h,d,c,rot);
 const S=(x,y,z,t,size=.19,c='#f5e5c5')=>frontSign(X+x,y,z,t,size,c);
 const O=(a,b,c,d)=>obstacles.push([X+a,X+b,c,d]);
 district(X,'#766858');
 B(0,-.06,0,16,.06,16,'#9e8265');
 // Offset alternating oak boards, with thin seams rather than overlaying planes.
 for(let j=0;j<16;j++)for(let i=0;i<8;i++){
   const x=-7+i*2+(j%2?.45:0),z=-7.5+j;
   const a=Math.max(-7.9,x-.99),b=Math.min(7.9,x+.99);
   B((a+b)/2,0,z,b-a,.018,.97,['#9c7c60','#a3886d','#a98c70','#9b7e64'][(i+3*j)%4]);
 }
 // Cream plaster above dark timber dado; full enclosure and walkable clearance.
 B(0,0,-7.85,16,4.9,.25,cream);
 B(0,0,7.85,16,4.9,.25,cream);
 B(-7.85,0,0,.25,4.9,16,cream);B(7.85,0,0,.25,4.9,16,cream);
 // underside ceiling face (box() intentionally has no bottom face)
 face([[X-7.7,4.91,-7.7],[X-7.7,4.91,7.7],[X+7.7,4.91,7.7],[X+7.7,4.91,-7.7]],'#e1d2b8');
 for(const z of [-7.62,7.62]){
   B(0,.03,z,15.4,1.22,.15,wood);B(0,1.24,z,15.4,.11,.25,trim);
   B(0,.04,z,15.4,.18,.27,dark);B(0,4.62,z,15.4,.25,.25,'#eee0c5');
   for(let x=-6.95;x<=7;x+=1.68)B(x,.23,z+(z<0?.10:-.10),.075,.87,.075,trim);
 }
 for(const x of [-7.62,7.62]){
   B(x,.03,0,.15,1.22,15.4,wood);B(x,1.24,0,.25,.11,15.4,trim);
   B(x,.04,0,.27,.18,15.4,dark);B(x,4.62,0,.25,.25,15.4,'#eee0c5');
   for(let z=-6.9;z<=7;z+=1.68)B(x+(x<0?.10:-.10),.23,z,.075,.87,.075,trim);
 }
 // Recessed panelled reception backdrop: wide dark green, framed in brass.
 B(0,1.35,-7.48,6.8,2.78,.13,dark);
 for(let x of [-3.25,3.25])B(x,1.39,-7.35,.10,2.69,.06,gold);
 B(0,4.02,-7.35,6.55,.085,.08,gold);B(0,1.45,-7.35,6.55,.075,.08,gold);
 B(0,4.25,-7.43,3.75,.41,.12,wood);
 S(0,4.47,-7.28,'RECEPTION',.33);
 S(0,3.86,-7.27,'WELCOME',.19,'#dfc797');
 // Fictional breakfast notice uses the existing teaching example, not a real hotel schedule.
 B(-4.95,1.69,-7.43,2.05,1.67,.13,wood);
 B(-4.95,1.79,-7.31,1.86,1.47,.065,'#e2d3b3');
 S(-4.95,2.84,-7.22,'BREAKFAST',.17,'#334b42');
 S(-4.95,2.42,-7.22,'07:00 – 10:00',.18,'#334b42');
 S(-4.95,2.07,-7.22,'GROUND FLOOR',.112,'#334b42');
 B(5.00,.03,-7.42,2.25,3.23,.18,trim);
 B(5.00,.12,-7.29,1.93,2.97,.10,'#6c7775');
 B(5.00,.14,-7.22,.035,2.95,.035,'#495854');
 B(5.00,3.33,-7.35,1.40,.43,.10,dark);S(5,3.6,-7.22,'LIFT',.20);
 B(6.14,1.40,-7.12,.16,.29,.065,gold);
 // Original metal lift call buttons and floor indicator, with a direct study entry.
 B(6.14,1.57,-7.07,.065,.07,.025,'#f0e6cb');B(6.14,1.46,-7.07,.065,.07,.025,'#8aab91');
 B(5,3.11,-7.11,.55,.25,.075,'#425c53');S(5,3.25,-7.04,'G',.14,'#e7eac8');
 spot('hotel-lift',X+5,3.84,-7.10,'','Lift','找楼层',true);
// Original fluted walnut reception, +Y up, +Z faces guests. Lengths in world units.
// Slabs are closed continuous rounded lofts, bell is turned on a vertical axis.
// emit(points, sRGB hex, material, part, per-corner RGBA 0..1)
function reception(emit, detail='mobile') {
  const level=['far','mobile','high'].indexOf(detail);
  if(level<0)throw Error(detail);
  const n=[2,4,9][level], pi=Math.PI, cos=Math.cos, sin=Math.sin;
  const hex=v=>'#'+v.slice(0,3).map(x=>Math.round(x*255).toString(16).padStart(2,'0')).join('');
  const palette={walnut:0xa36948,bronze:0xe4bb74,stone:0xf2e3c9,ink:0x303334,
                 enamel:0x235951,linen:0xf9e6bc,leather:0x673f35};
  const tone=(m,k)=>[16,8,0].map(s=>Math.min(1,((palette[m]>>s)&255)*k/255)).concat(1);
  let part;
  function paint(v,m,light){
    // Analytic normals on the ellipsoidal bell keep the rim sharp.
    let normals;
    if(part==='Service bell'&&v.every(q=>q[1]>=1.328&&q[1]<1.456)){
      normals=v.map(([x,y,z])=>{
        const a=[(x+.94)/.14**2,(y-1.328)/.129**2,(z-.51)/.14**2];
        return a.map(q=>q/Math.hypot(...a));
      });
    }
    const cc=v.map(p=>tone(m,typeof light==='function'?light(...p):light));
    emit(v,hex([0,1,2].map(j=>cc.reduce((sum,c)=>sum+c[j],0)/v.length)),m,part,cc,normals);
  }
  // Rings traverse +X toward +Z. Reverse upper fan for upward normals.
  function loft(rings,styles){
    const last=rings.length-1;
    paint(rings[0],styles[0][0],.55);
    for(let j=1;j<=last;j++){
      const a=rings[j-1],b=rings[j];
      for(let i=0;i<a.length;i++){
        const k=(i+1)%a.length;
        paint([a[i],b[i],b[k],a[k]],...styles[j-1]);
      }
    }
    paint([...rings[last]].reverse(),...styles[last]);
  }
  function rounded(w,d,r,count=n){
    const a=[];
    for(let j=0;j<4;j++)for(let k=0;k<=count;k++){
      const t=(j+k/count)*pi/2;
      a.push([(j===0||j===3?1:-1)*(w/2-r)+r*cos(t),(j<2?1:-1)*(d/2-r)+r*sin(t)]);
    }
    return a;
  }
  function slab(x,z,w,d,r,rows,angle=0,count=n,transform=p=>p){
    loft(rows.map(([y,inset])=>rounded(w-2*inset,d-2*inset,r-inset,count).map(
      ([a,b])=>transform([x+a*cos(angle)-b*sin(angle),y,z+a*sin(angle)+b*cos(angle)]))),
      rows.map(v=>v.slice(2)));
  }
  function eased(x,y,z,w,h,d,r,b,m,k=1,ang=0,count=n,transform){
    slab(x,z,w,d,r,[[y,b,m,k*.68],[y+b,0,m,k*.84],[y+h-b,0,m,k*1.15],[y+h,b,m,k]],ang,count,transform);
  }
  part='Plinth';
  slab(0,0,4.57,1.22,.29,[[.018,.035,'ink',.56],[.05,0,'ink',.95],[.146,0,'bronze',.82],[.168,0,'ink',.6]]);
  part='Tambour';
  // Sculpt the entire front into one corrugated surface. There is no backing
  // plane behind these ribs. A short dark band models the overhang occlusion.
  const border=rounded(4.74,1.34,.31,n), path=border.slice(0,n+1);
  const ribs=[22,36,56][level],steps=[2,3,5][level];
  for(let i=1;i<ribs*steps;i++) {
    const f=i/steps;
    path.push([2.06-4.12*f/ribs,.67+.032*Math.abs(sin(f*pi))]);
  }
  path.push(...border.slice(n+1));
  const wood=(x,y,z)=>(.91+.032*sin(x*32)+.052*sin(14*x+3*y)+.072*cos(x+1))*
    (z>.669&&Math.abs(x)<=2.061?.65+9*(z-.67):.83)*(y>1?.53:y<.19?.68:1);
  const rings=[.168,.27,.973,1.122].map(y=>path.map(([x,z])=>[x,y,z]));
  for(let j=1;j<rings.length;j++)path.forEach((p,i)=>{
    let k=(i+1)%path.length;
    paint([rings[j-1][i],rings[j][i],rings[j][k],rings[j-1][k]],'walnut',wood);
  });
  // A centre fan across a scalloped edge would fold the end triangles over.
  // Close each corrugation at its troughs before capping the convex core.
  for(const j of [0,3]){
    const rim=rings[j],cap=v=>paint(j?v.reverse():v,'walnut',.7);
    for(let i=0;i<path.length;i++){
      let k=(i+1)%path.length;
      if(i>=n&&i<n+ribs*steps){
        if((i-n)%steps)continue;
        k=i+steps;
        let strip=rim.slice(i,k+1);
        if(steps>3)strip=strip.slice(2).concat(strip.slice(0,2));
        cap(strip);
      }
      cap([[0,rim[i][1],0],rim[i],rim[k]]);
    }
  }
  part='Honed limestone';
  const sunlight=(x,y,z)=>.958-.045*x/2.47+.032*sin(x*1.7-z*3);
  slab(0,0,4.94,1.48,.36,[[1.122,.032,'bronze',.93],[1.149,.032,'stone',.69],
    [1.168,.012,'stone',.90],[1.185,0,'stone',sunlight],[1.241,0,'stone',1.14],[1.26,.021,'stone',sunlight]]);
  part='Cloisonne';
  const upright=([x,y,z])=>[x,.644-z,y];
  eased(0,.681,0,1.12,.043,.697,.174,.006,'bronze',1,0,n,upright);
  eased(0,.724,0,1.055,.009,.634,.142,.003,'enamel',.91,0,n,upright);
  const facet=(x,y,w,h,z,m,k)=>paint([[x-w,y,z],[x,y-h,z],[x+w,y,z],[x,y+h,z]],m,k);
  facet(0,.644,.32,.214,.735,'bronze',1.1);
  facet(0,.644,.259,.166,.736,'enamel',.98);
  facet(0,.644,.122,.113,.737,'bronze',1.1);
  for(const s of [-1,1])for(let i=-1;i<=1;i++)
    facet(s*(i?.337:.397),.644+i*.071,.081,.019,.738,'bronze',1.04);
  part='Service bell';
  const turn=(rows)=>{
    const slices=[8,16,36][level];
    loft(rows.map(([y,r])=>Array.from({length:slices},(_,i)=>{
      const a=2*pi*i/slices;return [-.94+r*cos(a),y,.51+r*sin(a)];
    })),rows.map(([,r,m,k])=>[m,(x,y,z)=>k*(m==='bronze'?.79+.24*cos(4*Math.atan2(z-.51,x+.94))+.29*Math.exp(-(((x+.998)/.024)**2)):1)]));
  };
  turn([[1.26,.167,'ink',.66],[1.272,.18,'ink',.91],[1.294,.18,'bronze',1.07],
        [1.305,.167,'ink',.86],[1.316,.14,'bronze',.59],[1.328,.14,'bronze',1.03],
        ...Array.from({length:[2,4,9][level]},(_,i)=>{
          let t=1.30*(i+1)/[2,4,9][level];return [1.328+.129*sin(t),.14*cos(t),'bronze',1.22-.15*sin(t)];
        }),[1.46,.022,'ink',.9],[1.482,.022,'bronze',1.2],[1.489,.05,'bronze',.89],[1.505,.05,'bronze',1.19],[1.515,.039,'bronze',1.15]]);
  part='Leather folio';
  const a=-.16;
  eased(-.39,1.26,.455,.575,.025,.385,.046,.007,'leather',1,a,2);
  // Tilt the key in a shallow presentation wedge; lip remains inside the slab.
  part='Key card';
  const tilt=([x,y,z])=>{
    const v=y-1.285, t=z-.118, b=.47, u=.46+.118+t*cos(b)+v*sin(b);
    return [-.39+x*cos(a)-(u-.46)*sin(a),1.285+v*cos(b)-t*sin(b),.46+x*sin(a)+(u-.46)*cos(a)];
  };
  const card=(x,y,z,w,h,d,r,m,k)=>slab(x,z,w,d,r,[[y,0,m,.84],[y+h,0,m,k]],0,2,tilt);
  card(0,1.285,0,.374,.013,.236,.025,'enamel',1.12);
  card(-.113,1.298,0,.028,.002,.23,.005,'bronze',1.15);
  paint([[.032,1.301,-.066],[-.044,1.301,0],[.032,1.301,.066],[.108,1.301,0]].map(tilt),'linen',1);
  const hold=(x,y,z)=>[-.39+x*cos(a)-z*sin(a),y,.46+x*sin(a)+z*cos(a)];
  const lo=[-.134,.134].map(x=>[hold(x,1.285,-.079),hold(x,1.285,.117),hold(x,1.385,-.079)]);
  paint(lo[0],'leather',.91);paint([...lo[1]].reverse(),'leather',.9);
  for(let j=0;j<3;j++){let k=(j+1)%3;paint([lo[0][j],lo[1][j],lo[1][k],lo[0][k]],'leather',.87)}
}

 reception((points,c,material,part,vertexColours,normals)=>{
   faces.push({v:points.map(([x,y,z])=>[X+x,y,z-2.95]),c,vertexColours,normals,materialOverride:0});
 },'far');
 B(1.49,1.26,-3.02,.54,.045,.36,dark);
 B(1.49,1.3,-3.02,.095,.39,.095,dark);
 B(1.49,1.63,-3.02,.88,.60,.105,'#3b4848');
 B(1.49,1.70,-3.083,.77,.47,.025,'#86a7a4');
 friendlyStaff(X,-3.95,'#50605e','#d9aa80','hotel');
 npc('hotel',X+.80,-3.82,'Receptionist','酒店前台 · 对话');
 // Do not enter the desk, receptionist or staff-only side of the reception.
 O(-2.49,2.49,-7.48,-2.20);
 // Runner with simple inlaid border, not a copied design.
 B(0,.025,2.42,3.7,.027,7.4,'#355b51');
 B(0,.055,2.42,3.48,.008,7.18,'#64786b');
 B(0,.064,2.42,3.24,.008,6.94,'#35564e');
 for(let z=-.1;z<5.5;z+=1.18){
   B(0,.075,z,.66,.008,.66,'#4f7062',Math.PI/4);
   B(0,.084,z,.37,.008,.37,'#9c9d78',Math.PI/4);
 }
 // Waiting area: low sofa, upholstered seats, timber arms, coffee table and book.
 B(-5,.15,1.1,3.15,.39,1.13,'#425f58');
 B(-5,.50,1.1,2.76,.18,1.02,'#5c7769');
 B(-5,.56,.61,2.83,.82,.28,'#536c60');
 for(let x of [-6.47,-3.53])B(x,.40,1.10,.27,.65,1.15,'#6b7565');
 for(let x of [-6.20,-3.80])for(let z of [.70,1.48])B(x,.03,z,.13,.16,.13,wood);
 O(-6.61,-3.38,.43,1.69);
 cyl(X-5.0,.06,3.13,.62,.45,wood,20,.51);cyl(X-5.0,.51,3.13,.8,.10,'#b2956e',24);
 B(-5.14,.615,3.1,.34,.06,.42,'#9a5745',-.17);B(-4.70,.615,3.25,.21,.04,.16,'#ddcba6');
 O(-5.80,-4.20,2.33,3.93);
 // Original luggage-storage teaching alcove next to reception, not an
 // actual hotel policy or a place to leave bags unattended. Reuses the
 // existing luggage storage vocabulary/audio, without an extra lesson.
 {
   const x=-4.25,z=-5.32;
   B(x,.35,z,1.92,.11,.72,wood);
   for(const dx of [-.86,.86])for(const dz of [-.26,.26])B(x+dx,.04,z+dz,.10,.32,.10,trim);
   for(const dx of [-.86,.86]){
     B(x+dx,.20,z-.30,.08,1.77,.09,trim);
     B(x+dx,.20,z+.28,.08,.11,.09,trim);
   }
   B(x,1.46,z-.30,1.90,.13,.10,wood);
   B(x,1.61,z-.278,1.91,.41,.09,'#324f48');
   S(x,1.86,z-.215,'LUGGAGE STORAGE',.117,'#f7e3b6');
   S(x,1.68,z-.215,'ASK RECEPTION',.095,'#f0dfba');
   // Two rounded original cases, front seam, wheels, handles, blank claim tags.
   for(const [dx,w,h,c] of [[-.49,.71,.89,'#7a5750'],[.43,.60,.74,'#526d69']]){
    const a=x+dx,y=.47,depth=.45,r=.07;
    const profile=[[-w/2+r,0],[w/2-r,0],[w/2,r],[w/2,h-r],[w/2-r,h],[-w/2+r,h],[-w/2,h-r],[-w/2,r]];
    const front=profile.map(([u,v])=>[X+a+u,y+v,z+depth/2]),back=profile.map(([u,v])=>[X+a+u,y+v,z-depth/2]);
    face(front,c);face([...back].reverse(),shade(c,.78));
    for(let i=0;i<8;i++){let j=(i+1)%8;face([front[i],front[j],back[j],back[i]],shade(c,i===4?1.13:.88));}
    for(let i=-1;i<=1;i++)B(a+i*w*.23,y+.10,z+.236,.026,h-.23,.021,shade(c,1.16));
    for(let u of [-w*.30,w*.30])B(a+u,y-.07,z,.095,.10,.15,dark);
    for(let u of [-.15,.15])B(a+u,y+h,z,.045,.18,.05,dark);
    B(a,y+h+.16,z,.35,.065,.08,dark);
    B(a+w*.26,y+h-.18,z+.242,.10,.14,.023,'#dfc79b');
   }
   O(x-.98,x+.98,z-.36,z+.36);
   spot('hotel-luggage',X+x,1.94,z+.16,'','luggage storage','行李寄存',true);
 }
 // Original breakfast notice: discover the existing three-part hotel day.
 spot('hotel-breakfast',X-4.95,2.84,-7.18,'','Breakfast','早餐牌',true);
 // Two warm sconce fixtures plus a shaded central pendant, built geometry only.
 for(let x of [-3.65,3.65]){
   B(x,2.88,-7.34,.19,.43,.10,gold);
   B(x,3.04,-7.06,.12,.10,.46,gold);
   cyl(X+x,3.10,-6.86,.23,.28,'#f9e5b8',12,.14);
 }
 cyl(X,4.28,-.6,.035,.64,gold,10);cyl(X,4.04,-.6,.64,.28,'#eed8ad',20,.42);
 cyl(X,4.02,-.6,.64,.035,gold,20,.64);
 // An explicit floor-level threshold behind the learner, not a hidden teleport.
 B(0,.025,7.35,3.3,.07,.70,'#645144');
 // Original framed geometric wall art, and simple picture rails.
 for(const x of [-7.41,7.41]){
   const d=x<0?1:-1;
   B(x,3.82,0,.10,.06,14.95,trim);
   for(const z of [-3.5,2.3]){
     B(x,1.94,z,.12,1.52,2.05,wood);
     B(x+d*.071,2.04,z,.05,1.32,1.85,'#d7c8a8');
     // Layered abstract landscape, drawn with original geometry.
     B(x+d*.102,2.12,z,.025,.62,1.57,'#8a9c90');
     B(x+d*.120,2.12,z-.39,.025,.36,.76,'#657b65');
     B(x+d*.140,2.12,z+.38,.025,.24,.72,'#b69e6b');
     B(x+d*.124,2.87,z+.38,.025,.25,.25,'#edc88a');
   }
 }
}

const hotspotEls=points.map(p=>{let el=document.createElement('button');el.className='hotspot '+(p.isWord?'object':p.npc?'npc':'');el.innerHTML=p.id==='folklore-horseshoe'?'<span>🔎 Look closer</span>':p.id==='hotel-lift'?'<span>Lift</span> ↗':p.id==='hotel-breakfast'?'<span>Breakfast</span> ↗':p.id==='tavern-menu'?'<span>Menu</span> ↗':p.id==='help-notice'?'<span>Help notice</span> ↗':p.id==='rail-directory'?'<span>Route board</span> ↗':p.id==='poetsshakespeare'?'<span>Hamlet</span> ↗':p.id.startsWith('book-')?'<span>'+p.english+'</span> ↗':p.id.startsWith('gift-')?'<span>'+({ 'gift-bowl':'Bowl','gift-candle':'Candle','gift-card':'Card'}[p.id]||p.english)+'</span> ↗':p.isWord?'<span>'+p.english+'</span> 🔊':'<span style="font-size:18px">'+p.emoji+'</span><span>'+p.english+'<span class="mini">'+p.zh+'</span></span>';el.setAttribute('aria-label',p.english+' '+p.zh);if((p.id==='shopping'&&p.english==='Choose your wand')||(p.id==='magicplatform'&&p.english==='Platform 9¾')||p.id==='poetsausten'||p.id==='poetsshakespeare'||p.id==='hotel-lift'||p.id==='hotel-breakfast'||p.id==='tavern-menu'||p.id==='help-notice'||p.id==='rail-directory'||p.id.startsWith('gift-')||p.id.startsWith('book-'))el.style.minHeight='44px';el.onclick=()=>{if(!started)begin();if(p.id==='shopping'&&p.english==='Choose your wand'&&isWandView()){window.openWandReceipt?.();return;}if(p.id==='magicplatform'&&p.english==='Platform 9¾'&&currentScene==='magicplatform'){window.openLesson('magicplatform');return;}if(p.id==='poetsausten'&&currentScene==='poetsausten'){window.openAustenMemorial?.();return;}if(p.id==='poetsshakespeare'&&currentScene==='poetsshakespeare'){window.openShakespeareBook?.();return;}if(p.id==='gallery'&&p.english==='Turner study'&&currentScene==='gallery'){window.openTurnerQuest?.();return;}if(p.id==='windsor'&&p.english==='Christmas Broadcast'&&currentScene==='windsor'){window.openWindsorBroadcast?.();return;}if(p.id==='hotel-lift'){if(currentScene==='hotellobby')window.openHotelLift?.();return;}if(p.id==='hotel-breakfast'){if(currentScene==='hotellobby')window.openHotelBreakfast?.();return;}if(p.id==='tavern-menu'){if(currentScene==='restaurant')window.openTavernMenu?.();return;}if(p.id==='help-notice'){if(currentScene==='emergency'&&window.lookAtHelpBoard?.())document.querySelector('#camReturn').focus({preventScroll:true});return;}if(p.id==='rail-directory'){if(currentScene==='airporttrain'&&window.lookAtAirportDirectory?.())document.querySelector('#camReturn').focus({preventScroll:true});return;}if(p.id.startsWith('gift-')){if(currentScene==='yorkmarket'&&isMarketGiftView())window.openMarketGift?.(p.id);return;}if(p.id.startsWith('book-')){if(currentScene==='nottingbook'&&isBookDisplayView())window.openNottingBookChoice?.(p.id.slice(5));return;}if(p.isWord)window.openWord(p);else {// Opening the gravity activity from its own garden should preserve the observation camera.
if(!p.npc&&!(currentScene==='camnewton'&&p.id==='camnewton'))window.goTo(p.id);window.openLesson(p.id);if(p.npc)window.enterNPC?.(p)}};lab.append(el);return el});

// ROWAN: original field-guide fox, reusable independent 3D mesh.
// Forest wool, amber fur, linen scarf and study journal; no licensed character assets.
let guidePose=null, guideGoal=null, guideWalking=false,guideHeading=0,guideGait=0,guideSwing=0,activeGuideFrame=null;
let ambientRowan=false;
let guideMeshFaces;
function makeRowan(){
 const start=faces.length;makingNPC=true;rowanSmooth=true;
 const fur='#bd7445',cream='#eee2c7',dark='#483830',coat='#355a4c',gold='#c3a36a';
 // Tail tapers and curls behind the body, clear fox silhouette.
 rowanPart=-5; jointTube([-.27,.61,-.16],[-.56,.43,-.35],.18,.21,fur,12);
 jointTube([-.56,.43,-.35],[-.73,.52,-.16],.21,.19,fur,12);
 jointTube([-.73,.52,-.16],[-.78,.81,-.02],.19,.085,cream,12);
 ellipsoid(-.78,.82,-.02,.09,.12,.09,cream,12,6);
 rowanPart=0;
 for(let side of [-1,1]){
  rowanPart=side<0?-1:-2;
  jointTube([side*.15,.17,.02],[side*.16,.66,0],.105,.13,'#4b4640',12);
  ellipsoid(side*.15,.105,.085,.13,.10,.22,dark,14,7);
  rowanPart=side<0?-3:-4;
  jointTube([side*.27,1.14,0],[side*.37,.78,.08],.11,.08,coat,12);
  ellipsoid(side*.37,.74,.09,.09,.12,.08,fur,12,7);
 }
 rowanPart=0;
 ellipsoid(0,.89,0,.31,.43,.21,coat,18,10);
 ellipsoid(0,1.19,.015,.29,.22,.195,coat,18,10);
 face([[-.23,1.19,.14],[-.10,1.25,.20],[.01,.93,.215],[-.12,1.04,.205]],'#29463c');
 face([[.23,1.19,.14],[.10,1.25,.20],[.01,.93,.215],[.12,1.04,.205]],'#456f5d');
 for(let y of [.72,.85,.98])ellipsoid(.035,y,.218,.023,.023,.012,gold,8,4);
 // Scarf, leather cross-body strap, small field journal.
 cyl(0,1.27,0,.19,.105,'#d6c499',18,.19);
 box(.08,1.04,.204,.12,.28,.045,'#d6c499',.1);
 jointTube([-.22,1.19,.18],[.26,.70,.22],.024,.024,'#9c7547',8);
 box(.25,.61,.20,.22,.31,.14,'#987548',.10);box(.25,.65,.282,.17,.22,.022,'#e3d0a3');
 box(.25,.77,.296,.09,.04,.01,'#35594a'); 
 ellipsoid(0,1.53,.01,.28,.28,.245,fur,22,12);
 ellipsoid(-.14,1.44,.135,.151,.115,.151,cream,14,8);ellipsoid(.14,1.44,.135,.151,.115,.151,cream,14,8);
 ellipsoid(0,1.45,.245,.137,.098,.16,cream,16,8);
 ellipsoid(0,1.475,.389,.063,.040,.042,dark,12,7);
 for(let side of [-1,1]){
  const x=side*.18;
  // Pointed, thick ears made of actual triangular surfaces.
  const a=[x-side*.095,1.68,-.055],b=[x+side*.105,1.68,-.04],c=[x+side*.075,2.00,-.035],d=[x,1.70,.13],e=[x+side*.067,1.965,.02];
  face([a,b,c],shade(fur,.8));face([b,d,e,c],fur);face([d,a,c,e],shade(fur,1.05));
  face([[x-side*.05,1.73,.115],[x+side*.058,1.72,.12],[x+side*.065,1.93,.03]],'#ddab95');
  rowanPart=-6;ellipsoid(side*.119,1.585,.218,.036,.044,.029,'#302d2a',16,9);
  ellipsoid(side*.119-.009,1.599,.24,.009,.012,.007,'#fbf6e8',10,6);rowanPart=0;
  jointTube([side*.084,1.647,.205],[side*.15,1.65,.185],.012,.012,'#754c36',7);
 }
 ellipsoid(0,1.432,.315,.064,.014,.026,'#86543b',12,5);
 // A few fur whiskers and coat stitching; a real three-dimensional identity.
 for(let side of [-1,1]){for(let j=0;j<3;j++){jointTube([side*.14,1.445+j*.032,.259],[side*(.26+j*.014),1.43+j*.045,.251],.0045,.002,'#9d795e',6);}
  for(let y of [.69,.80,.91,1.02])ellipsoid(side*.17,y,.18,.012,.025,.012,'#738574',8,5);
  box(side*.18,.67,.187,.105,.097,.025,'#294b3e');}
 rowanPart=0;shadow(0,0,.58,.28);
 rowanSmooth=false;makingNPC=false;guideMeshFaces=faces.splice(start);
}
makeRowan();
function rowanIdle(){if(reducedMotion.matches)return [0,1,0,0];let t=last/1000;const speaking=!!window.rowanSpeaking,blink=(t%4.8);return [Math.sin(t*1.9)*.095+guideSwing*Math.sin(guideGait)*.08,blink<.15?Math.max(.10,Math.abs(blink-.075)/.075):1,speaking?Math.sin(t*4)*.9:0,Math.sin(t*2.2)]}
function guideTranslation(pose){return [pose.x,guideSwing*.026*Math.abs(Math.sin(guideGait)),pose.z]}
function guideFrameMode(){return W<650?'portrait':W<951&&H<510?'landscape':'wide'}
function guideView(point){
 const mode=guideFrameMode(),variant=point.mobileFrame?.[mode],p=variant?{...point,...variant}:point;
 const side=(p.gx??(p.x+(p.side??.64)))-p.x;
 // Authored mobile variants already fit the available teaching window.
 const goal={x:p.x+(isPortrait()&&!variant?clamp(side,-.95,.95):side),z:p.gz??(p.z-4.45)};
 const d={x:p.x,z:p.z,yaw:p.yaw||0,pitch:p.viewPitch??.33,eye:p.eye??1.28};
 return {mode,goal,d,zoom:clamp(p.zoom??.91,.72,1.65)};
}
function isAtGuideFrame(){
 const g=activeGuideFrame;if(!g||!guidePose||g.id!==currentScene||Math.abs(zoom-g.zoom)>.001)return false;
 const v=dest||cam,eye=dest?dest.eye:cam.y;
 return Math.hypot(v.x-g.d.x,v.z-g.d.z)<.20&&Math.abs(Math.atan2(Math.sin(v.yaw-g.d.yaw),Math.cos(v.yaw-g.d.yaw)))<.04&&Math.abs(v.pitch-g.d.pitch)<.035&&Math.abs(eye-g.d.eye)<.12;
}
function applyGuideView(v,immediate){
 guideGoal=v.goal;
 if(immediate){Object.assign(cam,{x:v.d.x,z:v.d.z,yaw:v.d.yaw,pitch:v.d.pitch,y:v.d.eye});guidePose={...guideGoal};guideHeading=0;guideSwing=0;dest=null}
 else dest=v.d;
 setZoom(v.zoom);dirty=true;
}
window.rowanCamera=(id,point,initial=false)=>{if(ambientRowan)window.rowanHide();if(clockObservation)exitClockObservation(false);
 const v=guideView(point),enter=initial||currentScene!==id;
 if(enter){window.goTo(id);guidePose={...v.goal};}
 activeGuideFrame=point.mobileFrame?{...v,id,point}:null;
 applyGuideView(v,enter||matchMedia('(prefers-reduced-motion: reduce)').matches);
};
window.rowanHide=()=>{ambientRowan=false;const visible=!!guidePose;guidePose=null;guideGoal=null;guideWalking=false;activeGuideFrame=null;if(visible)dirty=true;else markerDirty=true};
// A brief, independent 3D cameo; never moves the learner's camera or starts a lesson.
window.rowanAmbient=(show)=>{
 if(!show){if(ambientRowan)window.rowanHide();return false;}
 if(ambientRowan)return true;
 if(guidePose||!started||movementBlocked()||reducedMotion.matches||!isAtOpeningPose()||dest||moving.size||keys.size||pointers.size||!['hiking','landmarks','immigration'].includes(currentScene))return false;
 const sin=Math.sin(cam.yaw),cos=Math.cos(cam.yaw);
 const point=(side,forward)=>({x:cam.x+cos*side+sin*forward,z:cam.z+sin*side-cos*forward});
 const safe=p=>[-.38,0,.38].every(dx=>[-.38,0,.38].every(dz=>canWalk(p.x+dx,p.z+dz)));
 for(const side of [-1,1]){
  const distance=currentScene==='hiking'?7.65:4.95;const from=point(side*1.5,distance+.70),to=point(side*1.15,distance);
  if(!Array.from({length:7},(_,i)=>({x:lerp(from.x,to.x,i/6),z:lerp(from.z,to.z,i/6)})).every(safe))continue;
  const box=[view([to.x-.60,0,to.z]),view([to.x+.60,2.02,to.z])];
  if(box.some(v=>v[2]<=.22))continue;
  const q=box.map(project);if(q.some(v=>v[0]<W*.12||v[0]>W*.88||v[1]<H*.20||v[1]>H*.82))continue;
  guidePose=from;guideGoal=to;guideHeading=Math.atan2(to.x-from.x,to.z-from.z);guideGait=0;guideSwing=0;ambientRowan=true;dirty=true;return true;
 }
 return false;
};
window.rowanCanIdle=()=>started&&!movementBlocked()&&!dest&&!keys.size&&!moving.size&&!pointers.size&&(!guideWalking||ambientRowan);
function moveRowan(dt){if(!guidePose||!guideGoal)return;
 const dx=guideGoal.x-guidePose.x,dz=guideGoal.z-guidePose.z,d=Math.hypot(dx,dz);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 guideWalking=d>.12&&!reduced;
 if(d>.04){let k=1-Math.exp(-dt*4);guidePose.x+=dx*k;guidePose.z+=dz*k;guideGait+=Math.min(10,d*4)*dt*2.45;dirty=true}else if(d>0){guidePose={...guideGoal};dirty=true}
 const target=guideWalking?Math.atan2(dx,dz):Math.atan2(cam.x-guidePose.x,cam.z-guidePose.z);
 const delta=Math.atan2(Math.sin(target-guideHeading),Math.cos(target-guideHeading));
 if(Math.abs(delta)>.01||guideSwing>.015||guideWalking){guideHeading+=delta*(1-Math.exp(-dt*8));guideSwing=lerp(guideSwing,guideWalking?1:0,1-Math.exp(-dt*10));dirty=true}
}
function guideVertex(p,part){let [x,y,z]=p;
 if(part<0&&part>=-4){let pivot=part>=-2?.64:1.14;let a=Math.sin(guideGait)*guideSwing*(part===-1||part===-4?.44:-.44);let q=y-pivot;y=pivot+q*Math.cos(a)-z*Math.sin(a);z=q*Math.sin(a)+z*Math.cos(a);}
 const anim=rowanIdle();if(part===-5){const a=anim[0],px=x+.27,pz=z+.16;x=Math.cos(a)*px+Math.sin(a)*pz-.27;z=-Math.sin(a)*px+Math.cos(a)*pz-.16;}if(part===-6)y=1.585+(y-1.585)*anim[1];y+=anim[3]*.008*clamp((y-.6)/.9,0,1);
 let co=Math.cos(guideHeading),si=Math.sin(guideHeading);return [x*co+z*si,y,z*co-x*si]
}

const rankedHotspots=points.map((p,i)=>[p,i]).sort((a,b)=>(a[0].isWord?3:a[0].npc?1:0)-(b[0].isWord?3:b[0].npc?1:0));
const groundFaces=faces.filter(f=>f.v.every(p=>p[1]<.03)).sort((a,b)=>a.v[0][1]-b.v[0][1]);const aboveFaces=faces.filter(f=>!f.v.every(p=>p[1]<.03));
function view(p){let dx=p[0]-cam.x,dy=p[1]-cam.y,dz=p[2]-cam.z, co=Math.cos(cam.yaw),si=Math.sin(cam.yaw),cp=Math.cos(cam.pitch),sp=Math.sin(cam.pitch),dep=si*dx-co*dz;return [co*dx+si*dz,cp*dy+sp*dep,cp*dep-sp*dy]}
function project(v){return [W/2+F*v[0]/v[2],H*.53-F*v[1]/v[2]]}
function astraReady(){return !!gpu&&!!window.astraBigBenQA?.lod}
const ASTRA_CLOCK_Y=55*.209375,ASTRA_CLOCK_R=3.5*.209375,ASTRA_CLOCK_Z=-13.6,ASTRA_CLOCK_FACE=6.159*.209375;
function astraClockRects(){
 const r=ASTRA_CLOCK_R,y=ASTRA_CLOCK_Y,rects=[];
 for(const [nx,nz] of [[0,1],[1,0],[0,-1],[-1,0]]){
  const x=900+nx*ASTRA_CLOCK_FACE,z=ASTRA_CLOCK_Z+nz*ASTRA_CLOCK_FACE;
  if((cam.x-x)*nx+(cam.z-z)*nz<=0)continue;
  const vs=[[-r,-r],[r,-r],[-r,r],[r,r]].map(([a,b])=>view([x+nz*a,y+b,z-nx*a]));
  if(!vs.every(v=>v[2]>1.5))continue;
  const q=vs.map(project),box=[Math.min(...q.map(x=>x[0])),Math.min(...q.map(x=>x[1])),Math.max(...q.map(x=>x[0])),Math.max(...q.map(x=>x[1]))];
  if(box[2]>0&&box[0]<W&&box[3]>0&&box[1]<H)rects.push(box)
 }
 return rects;
}
function astraClockPixels(){return Math.max(0,...astraClockRects().map(r=>Math.max(r[2]-r[0],r[3]-r[1])))}
function clip(v){let out=[];for(let i=0;i<v.length;i++){let a=v[i],b=v[(i+1)%v.length],ia=a[2]>.22,ib=b[2]>.22;if(ia)out.push(a);if(ia!==ib){let k=(.22-a[2])/(b[2]-a[2]);out.push([lerp(a[0],b[0],k),lerp(a[1],b[1],k),.22])}}return out}
function polygon(v,c,stroke){if(v.length<3)return;let q=v.map(project);let xmin=Math.min(...q.map(p=>p[0])),xmax=Math.max(...q.map(p=>p[0])),ymin=Math.min(...q.map(p=>p[1])),ymax=Math.max(...q.map(p=>p[1]));if(xmax<0||xmin>W||ymax<0||ymin>H)return;ctx.beginPath();q.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.closePath();ctx.fillStyle=c;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=.6;ctx.stroke()}}
// GPU depth-buffered geometry renderer; retain CPU perspective fallback.
// Seven Sisters | project-internal adaptation of Gemini pilot 1ab0a79.
// The two profiles, two boosts and the summit setback are from build_seven_sisters.py.
// Shared section stations stitch the turf, exposed chalk, talus and wash. No route data.
function coastMesh(fine){
 const out=[],{sin,cos,PI,tanh,max,min,floor}=Math;
 const mix=(a,b,t)=>a.map((u,i)=>u+(b[i]-u)*t);
 const P=(x,y,z)=>[1900+x,y,z], sea=-.63;
 function add(m,v,c,vc){
  const a=vc||v.map(()=>c);
  if((m===7||m===8)&&v.length===4){
   const [u,w,t]=v;
   if((w[2]-u[2])*(t[0]-u[0])<(w[0]-u[0])*(t[2]-u[2])){v.reverse();a.reverse()}
  }
  out.push({v,c:'#ffffff',vertexColours:a.map(rgb=>[rgb[0]/255,rgb[1]/255,rgb[2]/255,1]),materialOverride:m});
 }
 let seed=13903;function rand(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
 const X=[-12,-3.7,1.8,6.2,10.1,14.5,18.6,23.9],Z=[.4,-5.4,-12.4,-21.4,-30.8,-42.6,-54.3,-67.5];
 function section(q){
  const k=min(floor(q),6),r=q-k, xr=q*5.3-.83,x=xr-16;
  const wave=sin(xr*PI*2/5.3),base=-5.5-xr*.35+1.65*wave+.16*sin((x+1900)*1.8);
  const h=6.20+1.25*tanh(1.6*wave)+.36*cos((x+1900)*.55)+1.65*max(0,1-Math.abs(x+14.5)/5.5)+1.05*max(0,1-Math.abs(x-4.5)/4.8);
  const u=X[k]+(X[k+1]-X[k])*r+.105*sin(q*5.86)+.15*wave;
  const z=Z[k]+(Z[k+1]-Z[k])*r+(base+5.5+xr*.35)*(.96+.19*cos(q*2.8))+.28*sin(2.73*q);
  const height=(h*.88+.39*sin(4.4*q)+.17*sin(9.7*q)+.31*cos(2.22*q)+.051*sin(27.*q))*(1-.68*max(0,q-6.5)*2);
  function cliff(t){
   const bump=.087*sin(x*1.8+t*15)+.058*sin(17*q+2*t)+.042*sin(q*42);
   return P(u,sea+.36+(height-.36)*t,z-.95*t**1.2+bump);
  }
  const top=cliff(1),toe=cliff(0);
  const strand=1.56+.32*cos(q*4.7)+.28*sin(q*11)+.052*sin(q*41);
  const shelf=(d,y)=>P(u,sea+y,toe[2]+d);
  const lip=[top[0],top[1]+.14,top[2]-.16];
  return {cliff,top,toe,lip,bank:P(u,lip[1]+.47+.24*sin(q*4.1),lip[2]-2.6),
   back:P(u,lip[1]-.83+.36*cos(q*3),lip[2]-7),
   hill:P(u,sea+1.6,lip[2]-15), foot:shelf(.48,.195),wet:shelf(strand*.82,.07),wash:shelf(strand,.035),
   foam:shelf(strand+.17+.09*sin(q*24),.015), shallows:shelf(strand+1.83+.65*sin(q*9),-.01),
   point:shelf(strand+.4,.003)};
 }
 const N=fine?21:11,L=fine?7:4;
 let a=section(0);
 for(let i=0;i<7*N;i++){
  const b=section((i+1)/N);
  const strip=(m,u,v,c,d=c)=>add(m,[a[u],b[u],b[v],a[v]],c,[c,c,d,d]);
  const dx=b.toe[0]-a.toe[0],dz=b.toe[2]-a.toe[2];
  const sun=max(0,min(1,(.61*dx-.68*dz)/Math.hypot(dx,dz)+.045));
  const rock=mix([140,159,174],[254,249,230],sun),tint=(t)=>mix([114,117,116],rock,min(1,.39+3.6*t)-.14*max(0,1-(1-t)*7));
  for(let j=0;j<L;j++){
   const t=j/L,T=(j+1)/L,lo=tint(t),hi=tint(T);
   add(5,[a.cliff(t),b.cliff(t),b.cliff(T),a.cliff(T)],rock,[lo,lo,hi,hi]);
  }
  strip(6,'top','lip',[87,93,58],[121,145,66]);strip(6,'lip','bank',[144,163,83],[117,151,79]);
  strip(6,'bank','back',[117,151,79],[91,132,79]);strip(6,'back','hill',[91,132,79],[101,132,74]);
  strip(7,'toe','foot',[137,134,122],[203,193,166]);strip(7,'foot','wet',[203,193,166],[148,143,131]);
  strip(7,'wet','wash',[148,143,131],[187,182,155]);
  strip(8,'wash','foam',[204,224,210],[243,249,237]);strip(8,'foam','point',[221,240,231],[121,190,188]);
  strip(8,'point','shallows',[121,190,188],[86,166,172]);
  if(fine&&i<85){
   const v=mix(a.foot,b.foot,.23+.54*rand()),s=.04+.14*rand();
   v[2]+=.04+rand()*.36;v[1]-=.035;
   const t=[v[0]+s*.21,v[1]+s,v[2]],l=[v[0]-s,v[1]-.06,v[2]],f=[v[0],v[1]-.04,v[2]+s],r=[v[0]+s,v[1]-.06,v[2]];
   add(7,[l,f,t],[161,158,143]);add(7,[f,r,t],[234,229,211]);
  }
  if(!i){
   // Let the first section drop into a low shingle spit and two folds of downland.
   // The cap is stitched to every height sample rather than a vertical end wall.
   const tip=P(-14.35,sea+.12,-4.7);
   for(let j=0;j<L;j++)add(5,[tip,a.cliff(j/L),a.cliff((j+1)/L)],[169,182,182]);
   for(const [u,v] of [['toe','foot'],['foot','wet'],['wet','wash'],['wash','foam'],['foam','point'],['point','shallows']])
    add(7,[tip,a[u],a[v]],[194,187,167]);
   for(const [u,v] of [['top','lip'],['lip','bank'],['bank','back'],['back','hill']])add(6,[tip,a[u],a[v]],[127,151,80]);
   let last=[a.foam,tip,a.hill,P(-12,sea+3,-31),P(-12,sea-.2,-42)];
   for(let j=1;j<=48;j++){
    const x=-14.35-j*1.25,z=-5.17-2*sin(j*.13)-.41*j;
    const ridge=1.05+.71*sin(j*.37)+.84*sin(j*.13)+1.5*(1-Math.exp(-j*.14));
    const row=[P(x,sea-.04,z+.24),P(x,sea+.14,z),P(x,ridge,z-6),P(x,3.1+1.5*sin(j*.19),z-21),P(x,sea-.2,z-40)];
    for(let k=0;k<4;k++)add(k===0?7:6,[last[k],row[k],row[k+1],last[k+1]],[[193,189,163],[142,160,89],[107,141,82],[111,142,97]][k]);
    last=row;
   }
  }
  a=b;
 }
 add(5,[a.toe,a.top,a.bank,a.back,a.hill,P(a.toe[0]-1900,sea,a.hill[2]),P(a.toe[0]-1900,sea,a.toe[2])],[193,204,192]);
 // Channel surface ends under turf. Ground stretches past the walkable rectangle.
 add(9,[P(-124,sea,6.6),P(124,sea,6.6),P(124,sea,-110),P(-124,sea,-110)],[67,149,164]);
 add(10,[P(-120,.01,116),P(120,.01,116),P(120,.01,6),P(-120,.01,6)],[128,150,74]);
 for(let i=0;i<36;i++){
  const verge=x=>P(x,.01,6),edge=x=>P(x,-.04,5.58+.24*sin(1.4*x)),slope=x=>P(x,-.86,5.21+.26*sin(1.4*x));
  const x=-27+i*1.5,X=x+1.5;
  add(6,[verge(x),verge(X),edge(X),edge(x)],[136,151,82]);
  add(7,[edge(x),edge(X),slope(X),slope(x)],[196,185,151]);
 }
 // Meadow tussocks, dry seed heads and sparse daisies along the eroded verge.
 const clusters=fine?815:259;
 for(let i=0;i<clusters;i++){
  const z=6.1+19*rand(),x=(rand()-.5)*(i%4?17:42),d=x-.70*sin((z-12)*.34)+.28*sin(z*.67);
  if(Math.abs(z-12)<1.14||z>12&&Math.abs(d)<1.12||Math.abs(d)>1.85&&rand()<.38)continue;
  const h=(.06+.19*rand())*(z<9?1.5:1.08),gold=rand()<.27;
  const c=gold?[207,183,101]:[142+31*rand(),163+20*rand(),68],b=[85,112,53];
  for(let j=0;j<(fine?5:3);j++){
   const u=x+.15*rand(),v=z+.12*rand(),s=h*(.39+.74*rand());
   add(11,[P(u,.008,v),P(u+.033,.008,v),P(u+.15*rand()-.018,s,v+.09*rand())],b,[b,b,c]);
  }
  if(fine&&i%7===0){
   const v=P(x+.082,h+.03,z+.04);
   add(11,[P(x,.01,z),P(x+.014,.01,z),v],b);
   add(11,[P(x+.052,h+.025,z+.04),P(x+.11,h+.019,z+.035),P(x+.09,h+.067,z+.03)],[255,241,194]);
  }
 }
 // Closed sky cube at the far clip plane. Rays stay fixed to the horizon when turning.
 const corners=[[-74,-78],[74,-78],[74,78],[-74,78]];
 for(let i=0;i<4;i++){const [x,z]=corners[i],[u,v]=corners[(i+1)%4];add(12,[P(x,-45,z),P(u,-45,v),P(u,80,v),P(x,80,z)],[255,255,255])}
 for(const y of [-45,80])add(12,corners.map(([x,z])=>P(x,y,z)),[255,255,255]);
 return out;
}
// One seamless 64 KiB noise tile. R is multiscale, G/B/A are independent fields.
function coastTile(){
 let s=321271;const roll=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)>>>24);
 const a=new Uint8Array(128*128*4);
 for(let i=0;i<a.length;i++)a[i]=roll();
 for(let k=0;k<2;k++){
  const b=a.slice();
  for(let j=0;j<128;j++)for(let i=0;i<128;i++){
   const n=4*(i+128*j)+k;
   function at(x,y){return b[((x&127)+(y&127)*128)*4+k]}
   a[n]=(at(i,j)*4+at(i-1,j)+at(i+1,j)+at(i,j-1)+at(i,j+1))>>3;
  }
 }
 return a;
}

// The static light spill does not depend on the eye. Bake 16k samples once on
// first entry, then displace a single bilinear fetch with pavement grain.
function westLight(){
 const dst=new Uint8ClampedArray(256*64*3);
 const {abs,exp,cos,sin,max,min}=Math;
 const smooth=x=>(x=min(1,max(0,x)),x*x*(3-2*x));
 for(let j=0;j<64;j++){
  const z=(j+.5)*.5-7,pool=exp(-.043*max(0,z+4)),booth=exp(-.27*abs(z+1.3));
  for(let i=0;i<256;i++){
   const x=(i+.5)*.125-16,t=x-.19+(z+4)*.031,r=x-.42+(z+5)*.052;
   const source=exp(-.036*r*r),gold=max(0,cos(t*1.84))**6+.32*max(0,cos(t*4.52))**4;
   const a=source*pool*(.15+.81*gold),b=source*pool*(.52+.4*sin(t*2.7)),c=booth*exp(-.028*(x-6)**2);
   const film=.5+.24*sin(x*1.34+z*.75)+.17*sin(z*3.5-x*.43)+.086*sin(x*7.78+z*5.4);
   const d=smooth((film-.54)*4)*source,blue=(.5+.45*film)*(.82-source*.65);
   const k=3*(j*256+i);
   dst[k]=255*(.84*a+.43*b+.77*c+.27*d+.25*blue);
   dst[k+1]=255*(.37*a+.015*b+.31*c+.23*d+.39*blue);
   dst[k+2]=255*(.115*a+.049*b+.146*c+.21*d+.57*blue);
  }
 }
 return new Uint8Array(dst.buffer)
}

// Static surfaces in the original R3 shading calculation are evaluated once rather
// than once per visible pixel. Generated locally; no downloaded textures or photos.
let westBakedGround=null,westBakedDetails=null;
function westBakedSurfaces(){
 if(westBakedGround&&westBakedDetails)return [westBakedGround,westBakedDetails];
 const {abs,exp,cos,sin,max,min,floor,sqrt}=Math,frac=x=>x-floor(x),clip=x=>min(1,max(0,x)),mix=(a,b,t)=>a+(b-a)*t;
 const sm=(a,b,v)=>{const x=clip((v-a)/(b-a));return x*x*(3-2*x)};
 const grit=(x,y)=>{let a=frac(x*.1031),b=frac(y*.103),c=frac(x*.0973),d=a*(b+33.33)+b*(c+33.33)+c*(a+33.33);a+=d;b+=d;c+=d;return frac((a+b)*c)};
 const lamp=westLight(),lampSample=(x,z,out)=>{const ax=min(255,max(0,x*256-.5)),az=min(63,max(0,z*64-.5)),i=floor(ax),j=floor(az),I=min(255,i+1),J=min(63,j+1),u=ax-i,v=az-j;
  for(let c=0;c<3;c++)out[c]=mix(mix(lamp[(j*256+i)*3+c],lamp[(j*256+I)*3+c],u),mix(lamp[(J*256+i)*3+c],lamp[(J*256+I)*3+c],u),v)/255;
 };
 // Tile 0 is the road, tile 1 the raised pavement (which needs a tighter z-range).
 // 512x512 per tile. The old fine-grain is approximated at texel centres.
 const ground=new Uint8Array(1024*512*3),l=[0,0,0];
 for(let k=0;k<2;k++){
  const stone=k===1,z0=stone?-7.2:-7.2,zspan=stone?10.25:36.2;
  for(let j=0;j<512;j++){
   const z=z0+(j+.5)*zspan/512;
   for(let i=0;i<512;i++){
    const x=-30.2+(i+.5)*60.4/512,grain=(grit(floor(x*47),floor(z*47))-.5)*.62,rip=(grit(floor(x*5),floor(z*27))-.5)*.42;
    let X=x*(stone?.84:1),Y=z*(stone?1.24:2.4);X+=frac(floor(Y)*.5);
    const cr=max(abs(frac(X)-.5),abs(frac(Y)-.5)),tile=grit(floor(X),floor(Y)),line=stone?sm(.458,.508,cr):0;
    lampSample((x+16+grain*.25+rip*.56)/32,(z+7)/32,l);
    const base=stone?[.313+tile*.093,.299+tile*.093,.319+tile*.093]:[.143,.179,.244];
    let mul=1-.31*line;
    if(stone){const bx=max(abs(x-6)-1.14,0),bz=max(abs(z+3.5)-.81,0);
      mul*= (1-.56*exp(-4*sqrt(bx*bx+bz*bz)))*(1-.58*exp(-2.6*sqrt((x-4)**2+((z+1)*1.58)**2)))*(.64+.36*sm(-6.84,-5.68,z));}
    const p=(j*1024+k*512+i)*3,light=(stone?.447:.353)*(.82+grain*.39+rip*.62);
    for(let c=0;c<3;c++)ground[p+c]=Math.round(255*clip((base[c]+l[c]*light+.064*grain+.052*rip)*mul));
   }
  }
 }
 // 4x128 tiles for curtain factor, art fan colour, window lighting factors,
 // and bulb colour. Sample centres with clamp to prevent crossing packed edges.
 const detail=new Uint8Array(512*128*3);
 for(let j=0;j<128;j++)for(let i=0;i<128;i++){
  const x=(i+.5)/128,y=(j+.5)/128,edge=min(x,1-x,y,1-y);
  const ck=cos(x*49),fold=ck*.15+(2*ck*ck-1)*.036;
  const curtains=(.83+.21*sin(y*Math.PI)+fold)/1.25;
  const sx=x-.5,sy=(y-.82)*1.6,r=sqrt(sx*sx+sy*sy),q=(sx*sx-sy*sy)/max(.000001,sx*sx+sy*sy),q2=q*q,ff=clip(abs(q*((16*q2-20)*q2+5))),fan=ff**13,arch=1-sm(.005,.023,abs(r-.457));
  let hue=[.13,.057,.104].map((v,k)=>mix(v,[.86,.292,.14][k],(.7+.26*fan)*sm(.04,.85,r)));
  hue=hue.map((v,k)=>mix(v,[1,.78,.41][k],max(arch,fan*.83)*(1-sm(.91,1.08,r))));if(r<.12)hue=[1,.819,.514];
  const edgeGain=.63+.37*sm(0,.063,edge),cone=exp(-4*sqrt(((x-.5)*1.1)**2+((y-.22)*1.8)**2));
  const windowFactor=(.66+.29*cos(y*Math.PI)+.13*(1-sm(.14,.19,abs(x-.5))))*edgeGain/1.08;
  const bulb=sqrt((x-.5)**2+((y-.5)*.71)**2),bulbcol=[.26,.099,.042].map((v,k)=>mix(v,[1,.6,.137][k],exp(-6*bulb))+[.92,.818,.671][k]*(1-sm(.142,.255,bulb)));
  const colors=[[curtains,curtains,curtains],hue,[windowFactor,cone*edgeGain,edgeGain],bulbcol];
  for(let k=0;k<4;k++){const p=(j*512+k*128+i)*3;for(let c=0;c<3;c++)detail[p+c]=Math.round(255*clip(colors[k][c]));}
 }
 westBakedGround=ground;westBakedDetails=detail;return [ground,detail];
}

// Original Earth Online study exterior. Local X=0 at 1400. Existing footprints, signs and lesson.
function westEndMesh(fine){
 const out=[], P=(x,y,z)=>[1400+x,y,z], pi=Math.PI;
 const brass='#c99957',gold='#ffe1a0',ink='#151b30',steel='#4c596d',dark='#201c2a',red='#792342';
 const rgb=new Map();
 function colour(c){
  if(!rgb.has(c)){const n=parseInt(c.slice(1),16);rgb.set(c,[n>>16,(n>>8)&255,n&255].map(x=>x/255))}
  return rgb.get(c);
 }
 // Colour contains baked local light. Normals encode panel UVs for custom surfaces only.
 function quad(v,c,m=9,uv=[0,0,1,1],opacity=1){
  const [u,t,U,T]=uv,cs=typeof c==='string'?[c,c,c,c]:c;
  out.push({v,order:(opacity===1?-1:1)*(v[0][2]+v[2][2]),c:opacity===1?'#ffffff':'rgba(255,255,255,.5)',materialOverride:m,
   vertexColours:cs.map(x=>[...colour(x),opacity]),normals:[[u,T,1],[U,T,1],[U,t,1],[u,t,1]]});
 }
 function panel(x,y,z,w,h,c,m,uv,opacity){
  quad([P(x-w/2,y,z),P(x+w/2,y,z),P(x+w/2,y+h,z),P(x-w/2,y+h,z)],c,m,uv,opacity)
 }
 function slab(x,y,z,w,d,c,m=9){
  quad([P(x-w/2,y,z+d/2),P(x+w/2,y,z+d/2),P(x+w/2,y,z-d/2),P(x-w/2,y,z-d/2)],c,m)
 }
 function trim(x,y,z,w,h,d,c,edge='#463642',bottom='#301f2c'){
  const a=x-w/2,b=x+w/2;
  panel(x,y,z,w,h,c);
  for(const u of [a,b])quad([P(u,y,z),P(u,y,z-d),P(u,y+h,z-d),P(u,y+h,z)],edge);
  if(fine||d>.09){slab(x,y,z-d/2,w,d,bottom);slab(x,y+h,z-d/2,w,d,edge)}
 }
 function frame(x,y,z,w,h,b,c){
  for(const k of [-1,1])panel(x+k*(w-b)/2,y,z,b,h,c);
  panel(x,y,z,w,b,c);panel(x,y+h-b,z,w,b,c)
 }
 function glow(x,y,z,r,c,a=.60){panel(x,y-r,z,r*2,2*r,c,18,undefined,a)}
 function text(x,y,z,w,h,slot){
  const [a,b,c,d]=[[68,0,444,52],[130,53,382,75],[71,76,441,103],[148,104,364,128]][slot];
  panel(x,y,z,w,h,slot===0?'#fff4cf':'#ffe8b9',11,[a/512,(b+.5)/128,c/512,(d-.5)/128],.98)
 }
 // Pavement replaces hundreds of invisible cuboid sides. Road stays at the former levels.
 slab(0,.015,10.9,60,36,'#25283d',6);slab(0,.106,-2.04,55,9.85,'#6f6570',7);
 trim(0,.015,3.04,50,.14,.24,'#9b9190','#7f777e','#5e5359');
 for(let x=-22;x<22;x+=4.3)slab(x,.023,11,1.9,.108,'#b1a99d');
 // Two surrounding terraces, predominantly masonry with splayed window reveals.
 for(const side of [-1,1]){
  const x=side*12,z=side<0?-6.25:-6.2,h=side<0?10.1:10.9;
  const stone=side<0?'#96877e':'#824e48',shop=side<0?'#462836':'#16373e';
  trim(x,0,z,10,h,10,stone,'#372e3b');
  panel(x,.1,z+.008,9.98,h-.12,stone,13);
  for(const [y,b] of [[h,.23],[h-.37,.13],[3.1,.17],[5.33,.08],[7.62,.08]]){
   trim(x,y,z+.24,10.1,b,.28,'#af9681','#736065','#422e36');
  }
  for(const u of [-4.76,4.76])trim(x+u,0,z+.22,.33,h,.26,'#b69880');
  for(let i=0;i<5;i++){
   const u=x+(i-2)*1.85;
   for(let j=0;j<3;j++){
    const y=3.58+j*2.22,lit=(i*3+j+(side+1))%4===1;
    panel(u,y-.05,z+.04,1.29,1.69,'#382832');
    panel(u,y,z+.055,1.09,1.43,lit?'#efac6d':'#3a4960',16);
    frame(u,y-.06,z+.082,1.2,1.56,.072,'#a58c78');
    panel(u,y+.78,z+.095,1.14,.066,'#6c6263');
    if(fine)panel(u,y,z+.098,.047,1.44,'#69575a');
    trim(u,y-.12,z+.21,1.41,.118,.2,'#d1ae8a');
   }
   panel(u,.32,z+.17,1.62,2.02,'#ed9a54',16);frame(u,.31,z+.19,1.67,2.14,.095,shop);
   panel(u,.6,z+.195,.06,1.75,shop);
  }
  trim(x,2.42,z+.36,9.84,.6,.38,shop);panel(x,2.94,z+.37,9.71,.035,brass);
  for(const u of [-3.7,3.3])trim(x+u,h,z-.51,.63,.89,.65,'#534553');
  // Distant illuminated street folds around the block, clear of all walking bounds.
  for(let j=0;j<4;j++){
   const x=side*(19.8+j*6.1),z=-12.6+j*.15,H=h-1.76+(j%3)*.89;
   trim(x,0,z,6.22,H,2.01,j%2?'#3d3544':'#493d44');
   panel(x,H-.25,z+.053,6.36,.146,'#796368');
   trim(x+side*1.97,H,z-.4,.59,.89,1.02,'#3b3545');
   for(let r=0;r<3;r++)for(let k=-1;k<2;k++){
    const xx=x+k*1.74;
    panel(xx,1.42+r*2.34,z+.047,.93,1.41,(k+2*r+j)%5===1?'#b98660':'#283246',16);
    if(fine)panel(xx,1.39+r*2.34,z+.079,1.17,.107,'#79615b')
   }
  }
  for(let j=0;j<2;j++){
   const u=side*(17.88+j*3.02),v=-10.66;
   trim(u,0,v,2.95,4.78+j*.57,1.9,'#443a41');
   panel(u,.4,v+.09,2.61,2.84,j?'#654942':'#916448',16);
   panel(u,3.51,v+.11,2.81,.21,brass);
   panel(u,.35,v+.12,.098,2.9,ink);
  }
  // Narrow masonry returns frame the glazed end.
  panel(side*6.8,0,-9.9,1.23,10.1,'#453440',13)
 }
 // Four-storey steel and glass frontage: straight mullions sweep round the street corner.
 const nodes=[];
 for(let i=0;i<=10;i++)nodes.push([-6.43+i*1.084,-6.76,0,1]);
 for(let i=1;i<=5;i++){const a=i*pi/10;nodes.push([4.41+2.02*Math.sin(a),-8.78+2.02*Math.cos(a),Math.sin(a),Math.cos(a)])}
 nodes.push([6.43,-11,1,0],[6.43,-14.95,1,0]);
 const Q=(p,y,d=0)=>P(p[0]+d*p[2],y,p[1]+d*p[3]);
 function band(a,b,y,h,d,c,m=9,uv,opacity){quad([Q(a,y,d),Q(b,y,d),Q(b,y+h,d),Q(a,y+h,d)],c,m,uv,opacity)}
 function soffit(a,b,y,d,D,c,m=9,uv){quad([Q(a,y,d),Q(b,y,d),Q(b,y,D),Q(a,y,D)],c,m,uv)}
 const interpolate=(a,b,s)=>a.map((v,i)=>v+(b[i]-v)*s);
 const floors=[5.64,7.85,10.06];
 for(let i=0;i<nodes.length-1;i++){
  const a=nodes[i],b=nodes[i+1];
  if(i>=10)band(a,b,.05,5.6,0,'#353344',13);
  for(let j=0;j<3;j++){
   const y=floors[j],lit=(i*17+j*13+(i>6?2:0))%7;
   const c=lit<2?'#eaa059':lit===3?'#b57c56':lit===5?'#637d98':'#374866';
   band(a,b,y,1.72,0,c,16);
   band(a,b,y+1.72,.49,.025,['#202b42','#2a3548','#101932','#10172a']);
   band(a,b,y+.07,.046,.074,'#d3a571');
   band(a,b,y+1.26,.052,.073,'#131e31');
   if(fine){
    band(a,b,y+1.68,.049,.07,'#a89375');
    band(a,b,y+1.91,.026,.061,'#596278');
    // A curtain, warm cove or translucent shadow behind individual bays.
    if(lit<2)band(a,interpolate(a,b,.19),y+.12,1.1,.015,'#a04b37',12);
    if(lit===1){const l=interpolate(a,b,.52),r=interpolate(a,b,.56);
     band(l,r,y+.72,.53,.024,'#645052');band(interpolate(a,b,.34),interpolate(a,b,.74),y+.56,.17,.024,'#fff0af',10)}
   }
  }
  band(a,b,12.26,.33,.14,ink);band(a,b,12.42,.045,.156,'#e9be82',10);
  soffit(a,b,12.26,-.02,.17,'#917358');band(a,b,12.59,.095,.09,'#92827c');
  // Shadowed edge, proud steel fin and sunlit bronze nose.
  const r=interpolate(a,b,i<10?.083:.131);
  band(a,r,5.54,6.72,.178,['#887869','#5c4e55','#a18a73','#c5ae86']);
  quad([Q(r,5.54,0),Q(r,5.54,.178),Q(r,12.26,.178),Q(r,12.26,0)],'#1f2334');
  if(fine)band(a,interpolate(a,r,.24),5.55,6.7,.188,'#deb375');
 }
 panel(-6.45,.06,-6.77,.37,12.31,'#948277',13);
 trim(-.51,12.31,-7.13,10.1,.7,6.8,'#3e4657');
 // Recessed portico. A real shallow lobby behind three paired doors.
 panel(-.27,.08,-9.2,12.48,3.38,'#964633',12);
 slab(-.29,.108,-7.95,12.25,2.55,'#7f3e34');slab(-.29,3.06,-7.86,12.27,2.59,'#eeb275');
 for(const x of [-6.23,-4.8,-1.78,1.78,4.8,5.79]){
  trim(x,.12,-6.67,.33,2.97,2.48,'#35293a');
  panel(x,.18,-6.65,.076,2.81,brass);
  for(const y of [.16,2.88])trim(x,y,-6.64,.43,.107,.29,'#b18659');
 }
 for(const x of [-3.38,0,3.38]){
  trim(x,.12,-8.82,2.38,2.5,.15,'#783339');frame(x,.18,-8.8,2.12,2.26,.056,'#eead5d');
  panel(x,.26,-8.76,1.93,2.04,'#f2b46a',12);
  for(let j=-2;j<=2;j++)panel(x+j*.36,.22,-8.5,.079,2.63,'#aa5938');
  if(fine){
   panel(x,2.09,-7.92,.033,.97,ink);
   for(const j of [-1,0,1]){const Y=2.21+.13*j;panel(x,Y,-7.86,.72-.16*Math.abs(j),.08,gold,10);glow(x,Y,-7.82,.38,gold,.31)}
   for(const j of [-1,1])trim(x+j*.96,.18,-7.74,.14,1.17,.14,'#c8863e');
   panel(x,1.14,-7.73,1.95,.068,'#822638');
  }
  for(const side of [-1,1]){
   const u=x+side*.59;
   panel(u,.19,-6.854,1.15,2.32,'#304464',8,undefined,.245);
   frame(u,.17,-6.78,1.19,2.41,.085,ink);
   frame(u,.31,-6.768,1.08,2.18,.029,brass);
   trim(u,.20,-6.716,1.06,.18,.071,'#77503d');
   trim(x+side*.129,.91,-6.685,.044,.76,.09,gold);
   panel(u,1.15,-6.745,1.11,.058,brass);
   if(fine)for(const y of [.942,1.633])panel(x+side*.132,y,-6.679,.084,.037,brass)
  }
  panel(x,2.59,-6.79,2.43,.39,'#d19357',16);
  frame(x,2.56,-6.747,2.52,.46,.052,brass);
 }
 // Theatre-original abstract fan motif, no characters or poster art.
 for(const x of [-5.52,5.46]){
  trim(x,.17,-6.82,1.22,2.66,.19,ink);
  panel(x,.51,-6.76,1.01,1.99,red,14);frame(x,.48,-6.74,1.08,2.06,.047,gold)
 }
 // Wrapped canopy. Bulbs are instanced optically in the strip shader, no per-bulb sphere.
 const rim=[[-6.58,-6.6,-1,0],[-6.58,-5.54,-1,0],[-6.36,-5.05,-.62,.8],[-5.85,-4.86,0,1],[-4.78,-4.86,0,1],[4.53,-4.86,0,1]];
 for(let j=1;j<=7;j++){let a=j*pi/14;rim.push([4.53+2.08*Math.sin(a),-6.94+2.08*Math.cos(a),Math.sin(a),Math.cos(a)])}
 rim.push([6.61,-9.03,1,0]);
 for(let j=0;j<rim.length-1;j++){
  const a=rim[j],b=rim[j+1],w=Math.hypot(a[0]-b[0],a[1]-b[1]);
  const uv=[0,0,Math.max(1,Math.round(w/.21)),1];
  band(a,b,3.04,2.56,0,['#241629','#291428','#59192e','#34172c'],15);
  band(a,b,3.11,.61,.026,ink);
  for(const y of [3.07,3.76,5.42]){
   band(a,b,y,.093,.099,brass);band(a,b,y+.071,.03,.103,gold,10);
   soffit(a,b,y,0,.10,'#814632');
  }
  band(a,b,3.89,.15,.029,'#ffc26a',17,uv);band(a,b,5.23,.175,.031,'#ffca71',17,uv);
  band(a,b,5.51,.112,.045,'#341826');
  if(j!==4){
   const u=j>4?((j-5)%3)/3:j===3?0:j/3;
   const U=j>4?u+1/3:j===3?1:u+1/3;
   band(a,b,4.09,1.10,.021,red,14,[u,0,U,1])
  }
 }
 slab(-.21,3.04,-5.88,11.41,1.97,'#c48b5c');
 for(const z of [-5.18,-5.85,-6.48])
  quad([P(-5.9,3.027,z+.10),P(5.34,3.027,z+.10),P(5.34,3.027,z-.1),P(-5.9,3.027,z-.1)],gold,17,[0,0,35,1]);
 text(0,4.34,-4.82,6.51,.91,0);text(0,4.027,-4.819,3.26,.34,1);text(0,3.172,-4.809,6.15,.469,2);
 for(const k of [-1,1]){
  panel(k*3.89,4.75,-4.827,1.08,.026,brass);
  panel(k*3.89,4.61,-4.827,.69,.020,brass);
  panel(k*4.32,4.20,-4.828,.07,.91,gold,10)
 }
 // Ticket kiosk lives strictly within the existing obstacle, including its shelf.
 trim(6,.11,-2.89,2.32,.89,1.32,'#17273c');
 trim(6,.13,-4.1,2.28,2.38,.15,'#753137');
 panel(6,1.07,-4.06,2.12,1.09,'#ebaf71',12);
 for(const x of [4.91,7.09]){
  trim(x,.13,-2.794,.143,2.52,1.47,ink);
  panel(x,.17,-2.78,.038,2.44,brass);
  quad([P(x,1,-2.86),P(x,1,-4.12),P(x,2.25,-4.12),P(x,2.25,-2.86)],'#436280',8,undefined,.53)
 }
 for(const x of [5.4,6,6.6]){frame(x,.23,-2.855,.491,.618,.024,brass);panel(x,.30,-2.85,.37,.47,red,14)}
 trim(6,.928,-2.485,2.33,.084,.75,'#aa7a46','#f6cd85');
 trim(6,1.014,-2.504,2.32,.044,.71,'#ffe0a3');
 for(const x of [5.3,6.7])trim(x,1.077,-3.48,.31,.43,.08,ink);
 for(const x of [5.28,6.58])panel(x,1.12,-3.455,.19,.28,'#dfc295');
 panel(6,1.097,-2.823,2.03,1.127,'#6f8ba5',8,undefined,.223);
 for(const x of [5.47,6.53])panel(x,1.1,-2.788,.034,1.114,'#c99850');
 frame(6,1.057,-2.79,2.04,1.19,.043,gold);
 panel(6,1.53,-2.762,2.03,.032,brass);
 if(fine){
  // Ticket grille, lamp, notices, desk equipment and physical programme stack.
  for(let i=0;i<11;i++)panel(5.80+i*.04,1.54,-2.74,.012,.20-.016*Math.abs(5-i),brass);
  panel(6,1.735,-2.741,.39,.012,brass);
  for(const x of [5.36,6.64]){
   trim(x,1.41,-3.981,.47,.62,.062,ink);
   frame(x,1.428,-3.972,.44,.583,.023,brass);
   panel(x,1.451,-3.96,.362,.52,red,14);
  }
  panel(6,1.94,-3.62,.031,.31,ink);
  panel(6,1.86,-3.595,.43,.118,gold,10);
  glow(6,1.915,-3.581,.38,'#ffad59',.73);
  panel(5.316,1.143,-3.43,.21,.291,'#f0d49b');
  for(let j=0;j<4;j++)panel(5.316,1.237+.034*j,-3.42,.15,.014,'#86513b');
  for(let j=0;j<6;j++)panel(6.7,1.179+.038*j,-3.421,.20,.014,'#246061');
  for(let j=0;j<5;j++)slab(5.34+.022*j,1.065+j*.008,-2.69,.286,.15,j%2?'#edcfa6':'#773441');
  trim(6,1.062,-2.624,.63,.024,.17,'#956035');
  slab(6,1.088,-2.625,.57,.132,'#35313a');
  slab(6.08,1.09,-2.59,.27,.095,'#f1dba5');
  for(const d of [-1,1]){
    panel(6+d*.37,1.124,-2.761,.027,.24,brass);
    panel(6+d*.37,1.124,-2.753,.009,.24,gold)
  }
  panel(6,1.361,-2.759,.77,.027,brass);
  for(let j=0;j<9;j++)panel(5.68+.079*j,1.15,-2.757,.014,.20,brass);
 }
 trim(6,2.222,-2.70,2.31,.473,1.49,'#241827');
 frame(6,2.24,-2.686,2.25,.433,.028,brass);
 text(6,2.326,-2.672,1.87,.251,3);
 trim(6,2.702,-2.638,2.46,.136,1.644,'#8d613b');
 panel(6,2.71,-2.625,2.45,.11,gold,17,[0,0,15,1]);
 panel(6,2.183,-2.772,2.03,.033,gold,10);
 // The encoder splits alpha and opaque. Front-to-back opaque, far-to-near glazing.
 return out.sort((a,b)=>a.order-b.order);
}
function theatreMask(){
 const encoded=atob('8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDwgAMHCATw8JALbwjw8PBwBJ8H8DALn/Dw8PDw8PDw8PDw8PDw8PDw8PDw8PBACj8MAfDwYARvDQLw8PBwBJ8H8DAKn/Dw8PDw8PDw8PDw8PDw8PDw8PDw8PAwCF8L8PBgDV8KAfDw8KAEDG8H8EACBn/w8PDw8PDw8PDw8PBg/y8E8PDw8PDfDfAwAQ7fAjABDm8D8PBAB18H8PDw0AlvB/BQAX/w8PDw8PDw8PDw8PBg/y8E8PDw8PDvBPAgB+8CMAJ/BfDwMAEOPw4D8PDw4AlvB/BQAX/w8PDw8PDw8PDw8PBgAgQGCAt/DQoIBgQC8PDw8PAAAgQGCAufC/AgDp8MCQYEAkABfwTw8DAJPwsB8PDw8AlvB/BQAX/w8PDw8PDw8PDw8PCgBH8I8PDw8PCQBK8D8AAGrwaQDF8OAfDwIAM/CPDw8PAQCW8H8FABf/Dw8PDw8PDw8PDw8KAEfwjw8PDw8JAErwnwAAyvBpADDk8F8PAwCx8OBfDw8PAgCW8H8FABf/Dw8PDw8PDw8PDw8KAEfwjw8PDw8JAEvwHgBL8GoAIKHgsE8PAwAR8NAvDw8PAwCW8H8FABf/Dw8PDw8PDw8PDw8KAEfwjw8PDw8JAELwp/B+ALLwp/BvDw8PDw8PDQCW8H8FABf/Dw8PDw8PDw8PDw8KAEfwjw8PDw8JAELwQObw7QAy8NBn8G8PDw8PDw8NAJbwbwUAF/8PDw8PDw8PDw8PDwoAR/CPDw8PDwkAQvBAl/BcAJLxZ/BvDw8PDw8PDQCW8G8FABf/Dw8PDw8PDw8PDw8KAEfwjw8PDw8JAELwQCfwywAS8OAAZ/BvDw8PDw8PDQCW8F8FABf/Dw8PDw8PDw8PDw8KAEfwjw4AEGCgwODw4NCwcDsAIHCw0ODw4NDAoIBgPwYAQvBAAKfwSgCC8HAAZ/BvCgAgcLDQ4PDg0MCggGA7ABBgoMDg8ODQsHA/CAAwkNHwFAAgQGCAoLHQ4fDg0LCAOgCW8EAAEGCQwODw4NCwcCkAF/sAEGCgwODw4NCwcDwAIHCw0ODw4NDAoIBgPw8PDw8PDw8PCQBH8I8MABCK8KAnABCb8N8GAELwQABH8KkAEOHw4BAAZ/BmAJnwJQAQm/DZABCK8KAkAHnwgwAgpPAUD/DAOACW8FCq8JAXABf5ABCK8KAoABCb8N8PDw8PDw8PDwkAR/CPCwAw1PDg1fDQJQAg0/DBoMTw3wYAQvBBAMfwKABi8JEAZ/BmAInwJAAg0/DBoMTw2AAw1PDg1fDQIwBp8JIAQOXwFATw4LCgkMfwRwCf9PDQJgAX+AAw1PDg1fDQJgAg0/DBoMTw3w8PDw8PDw8PCQBH8I8KACDk8LAQACDU8NUA0/BDABBg0fDfBgBC8EEAV/CIANLwIQBn8GcAIFDm8CQA0/BDABBg0fDXACDk8LAQACDU8NQAEDB28KEAd/AUAvCgRABW8OAWAJbw4JBQQCAwYNbw0BUAF/cAIOTwsBAAINTw1gDT8EMAEGDR8N8PDw8PDw8PDwkAR/CPCgDE8OASAGXwcwBz8HYAENDw3wYAQvBCAObw4BYAUvCiAGfwaQDm8CMAc/B2ABDQ8NcAxPDgEgBl8HUAFvCwAHjwFAHwpwCG8IYAlvB1ABDG8JUAF/cAxPDgEgBl8HQAc/B2ABDQ8N8PDw8PDw8PDwkAR/CPCQBl8KMAJfDTANPwRwCA8N8GAELwQgB38GYAsvBCAGfwaQDm8CMA0/BHAIDw1gBl8KMAJfDVABbwwHnwFAHwVwA28MYAlvB2ACfwFAAX9gBl8KMAJfDUANPwRwCA8N8PDw8PDw8PDwkAR/CPCQDF8HQA5fAxACTwVwBA8N8GAELwQgAQ5vDVADLwwwBn8GkA5vAiACTwVwBA8NYAxfB0AOXwNAAa8OCgYDAg0fAUAPDgFwAW8OYAlvB3AKbwdAAX9gDF8HQA5fAyACTwVwBA8N8PDw8PDw8PDwkAR/CPCAA28EQA1fBhAETwuACAfwYAQvBDAJfwVACi8FMAZ/BpAObwIgBE8LgAgHUANvBEANXwZAAY8MBkAHHwHwAH9gCW8HcAVvC0ABf1ADbwRADV8GIARPC4AIB/Dw8PDw8PDw8JAEfwjwgAdvA0ANXwkQBF8KAfDwBC8EMAJ/CzACLw1ABn8GkA5vAiAEXwoB4AdvA0ANXwlAAX8FYAEODwHwAH9gCW8HcAJvDkABf1AHbwNADV8JIARfCgHw8PDw8PDw8PDwIAR/CPCACm8CQAxfCxACfwkD8NAELwRAC38DIAgvBkAGfwaQDm8CIAJ/CQPACm8CQAxfC0ABf4AFCAHwAH9gCW8HgH8CMAF/UApvAkAMXwsgAn8JA/Dw8PDw8PDw8PAABH8I8IAMbwJADF8MIA6PDQgD8KAELwRABH8JEAEOHw4BQAZ/BpAObwIwDo8NCAOQDG8CQAxfDEABf/DAf2AJbweADW8EMAF/UAxvAkAMXwwwDo8NCAPw8PDw8PDw8PDQBH8I8IAO/z8MIAq/DATwgAQvBFAMfwEABy8IUAZ/BpAObwIwCr8MBHAO/z8MQAF/8CADBwkLDA0uj2AJbweADG8EMAF/UA7/PwwwCr8MBPDw8PDw8PDw8LAEfwjwgP9PDCAD3woB8GAELwRQBn8HAA0vAlAGfwaQDm8CMAPfCgFQ/08MQAF/8AAGDf8fYAlvB4AMbwUwAX9Q/08MMAPfCgHw8PDw8PDw8PCQBH8I8IB/zgswB98MAfBQBC8EYA5vDgUvCWAGfwaQDm8CQAffDAFAf84LQAF/4AELbw4LCRh/YAlvB4AMbwYwAX9Qf84LQAffDAHw8PDw8PDw8PCABH8I8IB/AvAQCN8J8FAELwRgCH8OLwNgBn8GkA5vAlAI3wlAfwLwEAF/4AtvCAEwf2AJbweADG8FMAF/UH8C8CAI3wnw8PDw8PDw8PCABH8I8BAUAjAObwLwIAQMzwLwQAQvBGABrwtwBn8GkA5vAmAEDM8CMA5vAvAQAX/QBW8KUH9gCW8HgA1vBDABf1AObwLwMAQMzwLw8PDw8PDw8PBwBH8I8AACHwgwDm8C8EAFCq8H8EAELwRwCZ8EcAZ/BpAObwKABQqvBzAObwLwEAF/0ApvBFB/YAlvB4ANbwMwAX9QDm8C8FAFCq8H8PDw8PDw8PDwcAR/CPAABh8HMAxvA/BgAQYLfwrwQAQvBHADjwyABn8GkA5vAqABBgt/CjAMbwPwEAF/0A5vAVB/YAlvB4BvDkABf1AMbwPwcAEGC38K8PDw8PDw8PDwcAR/CPAACh8FMAlvBfCQAwpfC/BABC8EgAt/BoAGfwaQDm8C0AMKXwswCW8F8BABf8ABbw5gf2AJbwdwAW8LQAF/UAlvBfCgAwpfC/Dw8PDw8PDw8HAEfwjwAA4fBDAGbwfgAggGkAhPC/BABC8EgARvDpAGfwaQDm8CIAIIBpAITwswBm8H8BABf8ACbw1gf2AJbwdwBG8IQAF/UAZvB/ACCAaQCE8L8PDw8PDw8PDwcAR/CPAELwMwAm8L4AMPDqAOPwrwQAQvBJANXweQBn8GkA5vAiADDw6gDj8KMAJvC/AQAX/AAm8NYH9gCW8HcAdvAkABf1ACbwvwAw8OoA4/CvDw8PDw8PDw8HAEfwjwCS8BQAtvA9ADHwOQDD8I8EAELwSQBk8OAZAGfwaQDm8CIAMfA5AMPwhAC28D8AABf8ABf2B/YAlvB3AMXwpQAX9gC28D4AMfA5AMPwjw8PDw8PDw8PBwBH8I8A0vUAVvDAHAAx8IkA0/A/BABC8EkAEOPwmgBn8GkA5vAiADHwiQDT8DQAVvDAHwAX/QDW8EUH9gCW8HYANvA1ABf2AFbwwB0AMfCJANPwPw8PDw8PDw8PBwBH8IoAECAwUILw1gC28MAnACARADHw4EcAQ/DPBQBC8EoAg/AqAGfwaQDm8CIAMfDgRwBD8MYAtvDAJwAgFAAX/QCW8LQAN/YAlvB1ABDF8HYAF/cAtvDAJwAgEgAx8OBHAEPwzw8PDw8PDw8PBAAgQGCQyPfq8MYAENfwwJFwgJCw4PBBADPwkDQAQOPwPwEAIEBgkMLwwJBwQCYAIvCnACBQcJDX8MCQcEAjACBQ5vBwMQAz8JA0AEDj8DYAENfwwJFwgJCw4PBCABAwd/BgQBoAJ/DBYJDY8GAkAJbwkDASAEDF8JYAIGfwYCUAENfwwJFwgJCw4PBCADPwkDQAQOPwPw8PDw8PDw8PBA//8PC3ABDP8DEANfDQoJCg1PBfAgzwRgCh8DYAb/HwIQCr8OAANfDQoJCg1PBYABDP8DEAbfDgKQB78OC48JMAmvDn8IYAy/DFABDP8DIANfDQoJCg1PBfDw8PDw8PDw8FD//w8JkAcNvwoEIAIMzwsC8DDPBGADDwxwBv8fAhALzwACDM8LArAHDb8KBCAH7wOgB48OCAEDjwowAQUICw7fCwNwDb8NcAcNvwoEMAIMzwsC8PDw8PDw8PDw8PDwQAQICw0ODw4NCwgFAWABBQgKDB4PDg0LBwLw8PDw8MABBQgKDB4PDg0LBwLwBAgLDQ4PDg0LCAUB8PAQAgcLDg8ODQoGAfBQAQQHCQsMDh8ODQsHA/DwEAQICw0ODw4NCwgFAXABBQgKDB4PDg0LBwLw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDwUA0PCSAGHwggCA8OUA1/BWAFCw4PDg0JAVAMjwPQDX8FYA0fAyABHwJQDT8OCwbwEA0fCTAGL2AfBzADHwRgBQsODw4NCQFgDQ8JcAULDg8NCwSgBx8LgA0PCfDw8PDw8PDw8PDw8PDw8PDwQAkPDCAKHwsgDA8KUA0PDl0EUAYfDQsNHwxQCy0fDi0D0A0PDl0EYA0fDCABHwJQDQ8ODQ4vDAHwDR8NMAovYB8HMAMfBFAGHw0LDR8MYA0PCWAKLw4vCJANLwJwDQ8J8PDw8PDw8PDw8PDw8PDw8PBABR8BEA0PDg8gDg8GUA0PCcANDwogBQ4MA4AfBvAQDQ8J0A0vBRABHwJQDQ8JEAEHHwrwDQ8ODwMQAR4fYB8HMAMfBFANDwogBQ4MA1ANDwlQBx8IAQABCR8DcAMPDgoPB3ANDwnw8PDw8PDw8PDw8PDw8PDw8EACHwQAAg8cDwMAAx8CUA0PCcAODwjwHwbwEA0PCdANDwoPDRABHwJQDQ8JMAgfAuANDwoPCBAFDwofYB8HMAMfBFAODwjADQ8JUA4PC0AbBHAIDwkFDwxwDQ8J8PDw8PDw8PDw8PDw8PDw8PBQDQ8HAAUPGQ8HAAYPDWANDwnACx8JBQHAHwbwEA0PCdANDwUNDwcAAR8CUA0PCTACHwbgDQ8HDwwQCQ8HH2AfBzADHwRQCx8JBQGQDQ8JQAMfBfAODwQBHwNgDQ8J8PDw8PDw8PDw8PDw8PDw8PBQCQ8LAAgPFg8KAAkPCmANbwxgAg0/DAgBkB8G8BANbwxwDQ8VDw4RHwJQDQ8JQA4PCOANDwUNDwIAHgMfYB8HMAMfBFACDT8MCAFgDQ8JQAQfA+AEDw4QCg8IYA0PCfDw8PDw8PDw8PDw8PDw8PDwUAUPDgAMDwMCDw4ADA8GYA0PDk0LgAQJDC8NAYAfBvAQDQ8OTQtwDQ8FAAwPCAEfAlANDwlAHwjgDQ8FCA8HAw8KAh9gHwcwAx8EcAQJDC8NAVANDwlABB8D4AkPCRAFDw1gDQ8J8PDw8PDw8PDw8PDw8PDw8PBQAh8CDw4QDg8CHwJgDQ8J8BABBx8HgB8G8BANDwnQDQ8FAAMfAh8CUA0PCTACHwbgDQ8FAw8LCA8GAh9gHwgwBB8DoAEHHwdQDQ8JQAIfBeAObwNQDQ8J8PDw8PDw8PDw8PDw8PDw8PBgDQ8IDwsQCg8IDw1wDQ8JsAQLDgEwCw8KgB8G8BANDwnQDQ8FEAoPCg4PAlANDwkwCR8B4A0PBQANDgwPAQIfYA0PCjAHHwFABAsOATALDwpQDQ8JUA0PDEAJCgRQBR89Dg8JUA0PCfDw8PDw8PDw8PDw8PDw8PDwYAkPDg8HEAcPDg8JcA0PCbACHwoBEAMODwiAHwbwEA0PCdANDwUQAj8CUA0PCSAHHwnwDQ8FAAkfCwACH2AJHwYQBA4PC1ACHwoBEAMODwhQDQ8JUAYfCQEAAQgfBlAKDwowBg8OUA0PCfDw8PDw8PDw8PDw8PDw8PDwYAUvBBAELwZwDQ8OXQlQBy8dHw0BgB8G8BANDw5dCWANDwUgCS8CUA0PDh0vCwHwDQ8FAAQfBgACH2ABDV8OAmAHLx0fDQFQDQ8JYAkvDi8JUAEfBTABHwRADQ8OTQvw8PDw8PDw8PDw8PDw8PDw8AABLwEgLwJwDX8KYAQKDQ8ODAgBkB8G8BANfwpgDQ8FIAEOHwJQDT8ODAbwEA0PBRAODwIAAh9wAQgNHw0IAYAECg0PDgwIAWANDwlwBQsODw4LBWAGHwFACw8KQA1vDfDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDwUAEGCw0ODw4NCgTwAwgMDg8ODQoFwAUvDgJQDB8GgAVfDg0LCALABS8EUAQvBoAFzwOABS8EgAU/CmAMPwLwQAvfcAUvBFAELwaABc8DwAQ/BbAL33AFjw4LBwGgBc8D8PDw8PDw8PDwgAMNjwrAAQqPDQOgBT8KUAwfBoAFrwkBoAUvBFAELwaABc8DgAUvBIAFPw5QAk8C8EAL33AFLwRQBC8GgAXPA8AKPwqwC99wBb8NA5AFzwPw8PDw8PDw8PCADS8MGQs/B6ABDD8ODQ5PBZAFTwNADB8GgAUvDRwNDj8MAZAFLwRQBC8GgAUvDYwCgAUvBIAFTwVABk8C8EAITC8NTHAFLwRQBC8GgAUvDYwCsAFfAaAITC8NTHAFLw08DT8OAYAFLw2MAvDw8PDw8PDw8HAFLwYwAg4fDqAKLwwEIAIJLw4CgAVPDEAMHwaABS8EMAQMLwqQBS8EUAQvBoAFLwTwIAUvBIAFHw0fCUALDx4fAvCQAy8HwAUvBFAELwaABS8E8FAGHxsfBvADLwfABS8EQAILLwaABS8E8PDw8PDw8PDw8BAHLwFABw0LCQGAAy8MAVAILwmABR8MDh8GMAwfBoAFLwRAAQwvBIAFLwRQBC8GgAUvBPAgBS8EgAUfDA0PDjABHwovAvCQAy8HwAUvBFAELwaABS8E8FAMHwcGHwzwAy8HwAUvBFACLwmABS8E8PDw8PDw8PDw8BAFLwfwIAgvA3ANHw6ABR8MBx8OASAMHwaABS8EUAMvCYAFLwRQBC8GgAUvBPAgBS8EgAUfDQgfBCAGHwYvAvCQAy8HwAUvBFAELwaABS8E8EACLwIBLwLgAy8HwAUvBGAvCoAFLwTw8PDw8PDw8PDwEAEOLwwHBAHgDB8NgAgvA3AFHw0ADR8IIAwfBoAFLwRgDR8MgAUvBFAELwaABS8E8CAFLwSABR8NBB8JIAofAi8C8JADLwfABS8EUAQvBoAFLwTwQAgfDBALHwjgAy8HwAUvBFACLwiABS8E8PDw8PDw8PDw8CAGbwwIBLAOHwuABS8FcAUfDQAELwIQDB8GgAUvBGAKHw6ABd8GgAW/B5AFLwSABR8NAA4PDhABHwwBLwLwkAMvB8AF3waABb8HsA0fBhAGHw3gAy8HwAUvBEACCy8DgAW/B/Dw8PDw8PDw8KADCn8MApAOHwqABC8GcAUfDRALHwoQDB8GgAUvBGAKL4AF3waABb8HkAUvBIAFHw0ACh8EAAUfBwEvAvCQAy8HwAXfBoAFvwegBC8BEAEvBNADLwfABS8NPA0/CZAFvwfw8PDw8PDw8PDAAQUICw4/DQGADR8LgAUvBXAFHw0QAi8EAAwfBoAFLwRgCx8OgAXfBoAFLw18BZAFLwSABR8NAAUfCQAKHwIBLwLwkAMvB8AF3waABS8NfAWgCR8LMAofCtADLwfABb8IoAUvDXwF8PDw8PDw8PDw8BAEDC8HgAwfDoAILwNwBR8NIAkfDAAMHwaABS8EYA4fDIAFLwRQBC8GgAUvBPAgBS8EgAUfDQABDg8NAA4PDAABLwLwkAMvB8AFLwRQBC8GgAUvBPAgAQ6fDgHAAy8HwAWvA7AFLwTw8PDw8PDw8PDwsAEOHwqACC8EcA0fDoAFHw0gAQ4fBgsfBoAFLwRQBC8IgAUvBFAELwaABS8E8CAFLwSABR8NEAofBR8HAAEvAvCQAy8HwAUvBFAELwaABS8E8CAFvwbAAy8HwAUvBCADLwuwBS8E8PDw8PDw8PDw8AABCQsNB2ANHwqAAi8NAVAHLwiABR8NMAcfDgsfBoAFLwRAAQ0vAoAFLwRQBC8GgAUvBPAgBS8EgAUfDRAFHw0fAgABLwLwkAMvB8AFLwRQBC8GgAUvBPAgCx8OWw0fC8ADLwfABS8EMAgvBqAFLwTw8PDw8PDw8PDwEA4fDgVABy8HkAkvDQQgAgkvDQGABR8NQA1PBoAFLwQwBAwvCJAFLwRQBC8GgAUvBPAgBS8EgAUfDRABDi8NEAEvAvCQAy8HwAUvBFAELwaABS8E8BABLwdQBi8CsAMvB8AFLwRADB8OApAFLwTw8PDw8PDw8PDwEAY/DgwLDA4vDgGQAQw/Dh0/DgOQBR8NQARPBoAFLw0sDj8MoAUvBFAELwaABS8NjAiABS8EgAUfDSAKLwgQAS8C8JADLwfABS8EUAQvBoAFLw2MCHAHLwJQAS8HsAMvB8AFLwRAAy8MkAUvDYwI8PDw8PDw8PDwgAafDQOwAQmPDAKgBR8NUAs/BoAFrwmwBS8EUAQvBoAFzwuABS8EgAUfDSAFLwMQAS8C8JADLwfABS8EUAQvBoAFzwtwDB8LcAsfDbADLwfABS8EUAgvCIAFzwvw8PDw8PDw8PCQAQcLDR8ODQoF8AIIDA4PDg0KBcAFHw1QAj8GgAVvDgwJA8AFLwRQBC8GgAXPC4AFLwSABR8NIAEfDSABLwLwkAMvB8AFLwRQBC8GgAXPC2ADLwZwBS8DoAMvB8AFLwRgDC8DcAXPC/Dw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDwQAZ/DgwHAeAECQ0ODw4MCAKgAQ4fClAJHw4B8IAECQ0ODw4MCALABq8McAavDHAGLwHABQoNDg8ODAgCoAa/CfDw8PDw8PDw8PDw8PDw8PDw8PAgBq8OA7ACDI8IoAUvBDADLwbwcAIMjwiwBq8McAavDHAGLwGgAw2PB5AGvwnw8PDw8PDw8PDw8PDw8PDw8PDwIAYvCSgJDC8NoAIOPwwLDT8JoAofDTAMHwvwcAIOPwwLDT8JoAYveghwBi96CHAGLwGQAw4vDgwLDT8HgAYvigbw8PDw8PDw8PDw8PDw8PDw8PDwIAYvAUAJLwOQDC8JASADDC8GkAEOHwcQBy8C8HAMLwkBIAMMLwaQBi8B8AYvAfAGLwGQDS8HMAMMLwJwBi8B8PDw8PDw8PDw8PDw8PDw8PDw8LAGLwFABC8EgAQvCFABDR8NoAYfDhIOHwjwcAQvCFABDR8NkAYvAfAGLwHwBi8BgAUvB2AMCwcCcAYvAfDw8PDw8PDw8PDw8PDw8PDw8PCwBi8BQAUvAoAJHw4BYAYvBKALHwsKHw3wgAkfDgFgBi8EgAYvAfAGLwHwBi8BgAofDvAwBi8B8PDw8PDw8PDw8PDw8PDw8PDw8LAGLwEgAQQNHwqQDR8KcAEvB6ACDk8E8IANHwpwAS8HgAYvAfAGLwHwBi8BgA0fCvAwBi8B8PDw8PDw8PDw8PDw8PDw8PDw8LAGrwkBkA4fCIAOHwmwBj8K8JAOHwiADh8JgAavCHAGrwhwBi8BgA4fCPAwBq8N8PDw8PDw8PDw8PDw8PDw8PDw8DAGnwwHAZAvB4ANHwqwBT8J8JAvB4ANHwqABq8IcAavCHAGLwGALwfwMAavDfDw8PDw8PDw8PDw8PDw8PDw8PAwBi8JKAkKDh8OBIAOHwiADh8JoAEOTwPwgA4fCIAOHwmABi96BXAGL3oFcAYvAYAOHwjwMAYvegnw8PDw8PDw8PDw8PDw8PDw8PDwMAYvAUABCx8NgAwfC3ABLwegCR8NDB8M8IAMHwtwAS8HgAYvAfAGLwHwBi8BgA0fCvAwBi8B8PDw8PDw8PDw8PDw8PDw8PDw8LAGLwFQBS8DcAkvAWAGLwOQBC8EAy8G8HAJLwFgBi8DgAYvAfAGLwHwBi8BgAkfDgHwIAYvAfDw8PDw8PDw8PDw8PDw8PDw8PCwBi8BUAUvA3ADLwlQAQ0fDZABDR8KEAkfDgHwYAMvCVABDR8NkAYvAfAGLwHwBi8BgAQvCGAKCwYBcAYvAfDw8PDw8PDw8PDw8PDw8PDw8PCwBi8BUAsvAYALLwkBIAMMLwSQCB8OARABDh8K8HALLwkBIAMMLwSQBi8B8AYvAfAGLwGQCy8IASACCi8GcAYvAfDw8PDw8PDw8PDw8PDw8PDw8PCwBi8JKAkKDi8KkAENPwwLDT8IkAMvBjAFLwTwYAENPwwLDT8IoAYvAfAGLwHwBi8BkAIOPwwLDT8KgAYvmgHw8PDw8PDw8PDw8PDw8PDw8PDwEAa/CwGgAQt/DgagDB8MUAsfDfBwAQt/DgawBi8B8AYvAfAGLwGgAgyPCZAGzwHw8PDw8PDw8PDw8PDw8PDw8PDwEAaPDQoF4AQJDQ4PDgsHAaAHLwNQAi8H8IAECQ0ODw4LBwHABi8B8AYvAfAGLwHABAkNDg8NDAcCoAbPAfDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDwgA=='),dst=new Uint8Array(512*128);
 let k=0;
 for(let i=0;i<encoded.length;i++){const b=encoded.charCodeAt(i),n=(b>>4)+1;dst.fill((b&15)*17,k,k+n);k+=n}
 if(k!==dst.length)throw Error('Invalid theatre lettering');
 return dst
}

function createGPU(){
 const surface=document.createElement('canvas');surface.className='gpu-scene';surface.setAttribute('aria-hidden','true');canvas.before(surface);
 try{
 const gl=surface.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:false,preserveDrawingBuffer:true});
 if(!gl){surface.remove();return null}
 const shaders=[
 [gl.VERTEX_SHADER,`attribute vec3 pos; attribute vec4 colour; attribute vec3 normal; attribute float material;
 uniform vec3 eye; uniform vec3 offset; uniform vec4 rowan; uniform vec4 rowanAnim; uniform vec4 direction; uniform vec2 focal;
 varying vec4 shade; varying float depth; varying vec3 worldPoint; varying vec3 surfaceNormal; varying float mat;
 void main(){
 vec3 point=pos;vec3 nrm=normal;
 if(rowan.w>.5){
  if(material<-.5&&material>-4.5){float pivot=material>=-2.5?.64:1.14;float a=sin(rowan.x)*rowan.y*((material> -1.5||material< -3.5)?.44:-.44)+(material< -3.5?rowanAnim.z*.18:0.);float py=point.y-pivot;float pz=point.z;point.y=pivot+py*cos(a)-pz*sin(a);point.z=py*sin(a)+pz*cos(a);}
  if(material< -4.5&&material> -5.5){float a=rowanAnim.x;vec2 q=point.xz-vec2(-.27,-.16);point.xz=vec2(cos(a)*q.x+sin(a)*q.y,-sin(a)*q.x+cos(a)*q.y)+vec2(-.27,-.16);}
  if(material< -5.5&&material> -6.5)point.y=1.585+(point.y-1.585)*rowanAnim.y;
  point.y+=rowanAnim.w*.008*smoothstep(.6,1.5,point.y);
  float c=cos(rowan.z),s=sin(rowan.z);point.xz=vec2(c*point.x+s*point.z,-s*point.x+c*point.z);nrm.xz=vec2(c*nrm.x+s*nrm.z,-s*nrm.x+c*nrm.z);
 }
 vec3 p=point+offset-eye;float co=direction.x,si=direction.y,cp=direction.z,sp=direction.w;
 float a=co*p.x+si*p.z;float ds=si*p.x-co*p.z;
 float b=cp*p.y+sp*ds;float d=cp*ds-sp*p.y;
 gl_Position=vec4(a*focal.x,b*focal.y-.06*d,1.0044097*d-.440970,d);
 depth=d; worldPoint=point+offset-vec3(floor(eye.x/100.0)*100.0,0.,0.); surfaceNormal=nrm;mat=material;float hemi=clamp(nrm.y*.5+.5,0.,1.);float light=dot(normalize(nrm),normalize(vec3(-.43,.87,.38)));float lit=rowan.w>.5?.67+.18*hemi+.27*max(light,0.):.76+.20*abs(light)+.05*hemi;
 shade=vec4(colour.rgb*lit,colour.a);
 #ifdef WEST_END
 if(material>5.5){worldPoint=point-vec3(1400.,0.,0.);shade=colour;}
 #endif

 #ifdef SOUTH_DOWNS
 if(material>4.5){
  worldPoint=point-vec3(1900.,0.,0.);shade=colour;
  if(material>11.5){worldPoint=p; gl_Position.z=.999999*d;}
 }
 #endif

 }`],
 [gl.FRAGMENT_SHADER,`precision highp float; varying vec4 shade;varying float depth;varying vec3 worldPoint;varying vec3 surfaceNormal;varying float mat;uniform vec3 mist;uniform sampler2D materials;

 #ifdef SOUTH_DOWNS
uniform sampler2D chalkNoise;
uniform float coastFine;
vec4 field(vec2 uv){return texture2D(chalkNoise,uv)-.5;}
vec3 southDowns(){
 vec3 p=worldPoint, c=shade.rgb;
 float haze=.57*smoothstep(19.,70.,depth)+.13*smoothstep(11.,36.,depth);
 if(mat>11.5){
  vec3 v=normalize(p);
  float h=max(.0,v.y);
  vec3 sky=mix(vec3(.871,.916,.909),vec3(.31,.63,.84),smoothstep(-.09,.60,h));
  vec2 uv=v.xz/(.17+h)*.091;
  float f=field(uv*.4).r*.95+field(uv*1.21).g*.53+field(uv*3.9).r*.21;
  if(coastFine>.5)f+=field(uv*7.5).g*.10;
  return mix(sky,vec3(.99,.984,.939),smoothstep(-.04,.34,f)*.62*smoothstep(0.,.24,h));
 }
 if(mat<5.5){
  vec2 cliff=vec2(p.x-.71*p.z,p.y);
  vec4 r=field(cliff*vec2(.13,.016)), s=field(cliff*vec2(.039,.046));
  float w=cliff.y+.037*cliff.x+.093*sin(.64*cliff.x)+.065*s.g+.024*r.r;
  float seam=abs(fract(w*.62+.12*sin(w*3.7))-.5);
  float f=.19*r.r+.13*s.g+.06*s.b-.094*smoothstep(.14,.39,r.g);
  if(coastFine>.5){
   vec4 t=field(cliff*vec2(.267,.14));
   f+=t.a*.075-.093*(1.-smoothstep(.008,.040,seam))*smoothstep(-.12,.18,t.g+s.r);
  }
  c+=vec3(1.,.97,.87)*f;
 }else if(mat<6.5){
  c+=field(p.xz*.045).r*.12+field(p.xz*.28).g*.14;
 }else if(mat<7.5){
  c+=field(p.xz*.25).b*.22;
 }else if(mat<8.5){
  c+=field(p.xz*vec2(.13,.74)).r*.22;
 }else if(mat<9.5){
  vec2 uv=p.xz;
  vec4 m=field(uv*vec2(.031,.057));
  vec4 r=texture2D(chalkNoise,uv*vec2(.018,.101)+m.r*.01,-1.)-.5;
  float bank=smoothstep(-1.,45.,-p.z+.18*p.x+8.*m.r);
  c=mix(vec3(.269,.664,.682),vec3(.184,.444,.604),bank);
  c+=.097*m.g+.171*r.r;
  if(coastFine>.5){
   float t=texture2D(chalkNoise,uv*vec2(.042,.33)+r.g*.018,-1.15).a-.5;
   c+=.17*t+.28*smoothstep(.28,.50,r.g+t*.48);
  }
  haze=.62*smoothstep(39.,98.,depth);
 }else if(mat<10.5){
  vec2 uv=p.xz;
  vec4 s=field(uv*.013),m=field(uv*.082),r=field(uv*vec2(.47,.23));
  float d=p.x-.70*sin((p.z-12.)*.34)+.28*sin(p.z*.67);
  float trail=min(abs(p.z-12.)-.97,max(12.-p.z,abs(d)-.84-.078*sin(1.7*p.z)));
  float verge=trail+.27*m.g+.21*s.b+.087*r.g;
  float worn=1.-smoothstep(-.22,.29,verge);
  vec3 green=mix(vec3(.304,.438,.202),vec3(.688,.706,.324),clamp(.50+.79*s.r+.66*m.g+.41*r.r,0.,1.));
  vec3 path=mix(vec3(.678,.594,.449),vec3(.874,.803,.66),.54+.42*m.b+.39*s.g);
  c=mix(green,path,worn)+.076*r.a;
  if(coastFine>.5){
   vec4 t=texture2D(chalkNoise,uv*1.05,-1.)-.5;
   c+=.114*t.r+.063*t.b+vec3(.109,.094,.063)*smoothstep(.19,.46,t.g)*worn;
  }
  // Lean shadows of the original rail and signs. No shadow map or additional draw.
  float z=8.20-p.z;
  float rail=max(1.-smoothstep(.023,.078,abs(z-.47)),1.-smoothstep(.02,.065,abs(z-.245)));
  float post=1.-smoothstep(.035,.106,abs(fract((p.x+.78*z+11.)/2.4+.5)-.5)*2.4);
  c*=1.-.27*max(rail,post*step(0.,z)*step(z,.58))*step(abs(p.x),11.36);
  vec2 u=vec2(abs(p.x+1.02)-4.,p.z-9.9);
  c*=1.-.22*(1.-smoothstep(.09,.27,abs(u.y)))*(1.-smoothstep(.96,1.28,abs(u.x)));
  vec2 feet=p.xz-vec2(2.,11.5);
  c*=1.-.27*(1.-smoothstep(.14,.55,length(feet*vec2(.95,1.4))));
  float along=clamp(dot(feet,vec2(-.50,-.58)),0.,1.);
  c*=1.-.18*(1.-smoothstep(.10,.41,length(feet+vec2(.91,1.04)*along)));
  haze=.6*smoothstep(14.,83.,depth);
 }
 return mix(c,vec3(.759,.837,.868),haze);
}

 #endif
 #ifdef WEST_END
uniform sampler2D playbill,streetLamp,detailAtlas;
vec3 westDetail(vec2 uv,float slot){
 vec2 q=clamp(uv,vec2(0.),vec2(1.));
 return texture2D(detailAtlas,vec2((slot*128.+.5+127.*q.x)/512.,(.5+127.*q.y)/128.)).rgb;
}
float grit(vec2 p){
 vec3 p3=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
 p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);
}
vec4 westSurface(){
 vec3 p=worldPoint,c=shade.rgb;float a=shade.a;
 vec2 t=surfaceNormal.xy;
 float edge=min(min(t.x,1.-t.x),min(t.y,1.-t.y));
 if(mat<7.5){
  bool stone=mat>6.5;
  vec2 q=clamp(vec2((p.x+30.2)/60.4,(p.z+7.2)/(stone?10.25:36.2)),0.,1.);
  c=texture2D(streetLamp,vec2(((stone?512.:0.)+.5+q.x*511.)/1024.,(.5+q.y*511.)/512.)).rgb;
 }else if(mat<8.5){
  float band=smoothstep(.69,.73,fract(.14*p.x+.48*p.y))*.46;
  c=mix(c,vec3(.86,.86,.88),band*.7);
  a+=.056*band;
 }else if(mat<9.5){
  c*=.89+.096*(1.-t.y)+.07*(1.-smoothstep(.0,.045,edge));
 }else if(mat<10.5){
  c+=vec3(.17,.127,.09);
 }else if(mat<11.5){
  float glyph=texture2D(playbill,t).r;
  a=smoothstep(.10,.78,glyph);c*=1.11;
 }else if(mat<12.5){
  c*=1.25*westDetail(t,0.).r;
 }else if(mat<13.5){
  vec2 u=vec2(p.x*1.93,p.y*5.33);u.x+=.5*mod(floor(u.y),2.);
  float brick=grit(floor(u));vec2 joint=abs(fract(u)-.5);
  c*=.72+.16*brick+.16*smoothstep(.39,.495,max(joint.x,joint.y));
  c+=vec3(.063,.031,.013)*max(0.,1.-abs(p.y-3.)*.21);
 }else if(mat<14.5){
  c=westDetail(t,1.);
 }else if(mat<15.5){
  float k=.5+.5*cos(p.x*1.39);
  c+=vec3(.216,.031,.024)*(.51+.49*k)*sin(t.y*3.14159);
  c+=vec3(.19,.102,.039)*(exp(-abs(p.y-5.31)*6.)+exp(-abs(p.y-3.96)*7.));
 }else if(mat<16.5){
  vec3 baked=westDetail(t,2.);
  float sheen=smoothstep(.16,.41,fract(.073*p.x+.17*p.y+.034*p.z))*.048;
  c*=1.08*baked.r;
  c+=vec3(.47,.27,.091)*baked.g;
  c+=(vec3(.087,.14,.23)*(.36+sheen*4.)+sheen*.32+vec3(.22,.113,.051)*(1.-smoothstep(.009,.048,abs(t.y-.148))))*baked.b;
 }else if(mat<17.5){
  c=westDetail(vec2(fract(t.x),t.y),3.);
 }else{
  float f=max(0.,1.-length(t-.5)*2.);a*=f*f;
 }
 return vec4(mix(c,vec3(.354,.365,.463),.58*smoothstep(29.,65.,depth)),a);
}

 #endif
 void main(){
 #ifdef WEST_END
 if(mat>5.5){gl_FragColor=westSurface();return;}
 // Only the original guide, usher and optional holiday trim use standard colours here.
 float d=clamp((depth-24.)/58.,0.,.74);
 gl_FragColor=vec4(mix(shade.rgb*(.925+.075*smoothstep(.0,1.6,worldPoint.y)),mist,d),shade.a);
 #else
 #ifdef SOUTH_DOWNS
 if(mat>4.5){gl_FragColor=vec4(southDowns(),1.);return;}
 #endif
 float f=clamp((depth-24.)/58.,0.,.74);vec3 p=floor(worldPoint*vec3(25.,31.,27.));float n=fract(sin(dot(p,vec3(12.9898,78.233,39.425)))*43758.5453);float grain=(n-.5)*.055*clamp((45.-depth)/32.,0.,1.);
 float tone=0.;
 if(mat>4.5&&mat<5.5){
  vec2 q=vec2(worldPoint.x+worldPoint.z*.68,worldPoint.y+worldPoint.z*.31)*13.;
  vec2 cell=floor(q),uv=fract(q)-.5;float h=fract(sin(dot(cell,vec2(41.231,27.819)))*17329.31);
  float angle=h*6.28318,c=cos(angle),ss=sin(angle);vec2 p=vec2(uv.x*c-uv.y*ss,uv.x*ss+uv.y*c);
  float leaf=1.-smoothstep(.19,.45,length(p*vec2(1.72,.79)));
  float detail=1.-smoothstep(10.,29.,depth);tone=(leaf*(.07+h*.11)-.045)*detail;
 }else if(mat>.5){vec2 uv;
  if(mat>3.5&&abs(surfaceNormal.y)>.8)uv=worldPoint.zx*vec2(.22,1.90);
  else if(mat>2.5&&mat<3.5)uv=worldPoint.xz*.70;
  else uv=vec2(abs(surfaceNormal.x)>abs(surfaceNormal.z)?worldPoint.z:worldPoint.x,worldPoint.y)*vec2(.65,.82);
  vec2 tile=vec2(mod(floor(mat-.5),2.),floor(floor(mat-.5)/2.));
  vec2 tc=tile*.5+vec2(.002)+fract(uv)*.496;
  tone=(texture2D(materials,tc).r-.5)*.52;
 }
 float groundAO=1.-.075*exp(-max(worldPoint.y,0.)*2.2);gl_FragColor=vec4(mix(shade.rgb*(1.+grain+tone)*groundAO,mist,f),shade.a);
 #endif
 }`]];
 const program=gl.createProgram();
 for(const [type,source] of shaders){let q=gl.createShader(type);gl.shaderSource(q,source);gl.compileShader(q);if(!gl.getShaderParameter(q,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(q));gl.attachShader(program,q)}
 gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));gl.useProgram(program);
 const loc=Object.fromEntries(['pos','colour','normal','material'].map(n=>[n,gl.getAttribLocation(program,n)]));
 let uni=Object.fromEntries(['eye','offset','rowan','rowanAnim','direction','focal','mist','materials'].map(n=>[n,gl.getUniformLocation(program,n)]));
 function color(s){if(s[0]==='#'){let t=s.slice(1);if(t.length===3)t=t.split('').map(c=>c+c).join('');return [parseInt(t.slice(0,2),16)/255,parseInt(t.slice(2,4),16)/255,parseInt(t.slice(4,6),16)/255,1]}let m=s.match(/[\d.]+/g).map(Number);return [m[0]/255,m[1]/255,m[2]/255,m[3]??1]}
 const tex=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([128,128,128,255]));gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
 const materialAtlas=document.createElement('canvas');materialAtlas.width=materialAtlas.height=1024;const mg=materialAtlas.getContext('2d');mg.scale(2,2);
 // Original procedural masonry, paving and wood. No photo derivatives in this release.
 let rndSeed=756;const noise=()=>{rndSeed=(rndSeed*1664525+1013904223)>>>0;return rndSeed/4294967296};
 for(let tile=0;tile<4;tile++){const ox=tile%2*256,oy=Math.floor(tile/2)*256;mg.fillStyle=tile===3?'#898989':'#858585';mg.fillRect(ox,oy,256,256);
  if(tile<3){const wide=tile===0?58:tile===1?82:80,high=tile===0?27:tile===1?43:60;for(let y=0;y<256;y+=high)for(let x=-wide;x<256;x+=wide){const xx=x+(Math.floor(y/high)%2)*wide*.49;let k=115+Math.floor(noise()*40);mg.fillStyle='rgb('+k+','+k+','+k+')';mg.fillRect(ox+Math.max(0,xx+1),oy+y+1,Math.max(0,Math.min(xx+wide-1,256)-Math.max(0,xx+1)),Math.min(high-2,256-y-1));}}
  else{for(let y=0;y<256;y+=3){const k=115+Math.round(noise()*30);mg.fillStyle='rgb('+k+','+k+','+k+')';mg.fillRect(ox,oy+y,256,2)}}
  for(let n=0;n<2100;n++){const k=105+Math.floor(noise()*55);mg.fillStyle='rgba('+k+','+k+','+k+',.22)';mg.fillRect(ox+Math.floor(noise()*255),oy+Math.floor(noise()*255),1+Math.floor(noise()*2),1+Math.floor(noise()*2));}
 }
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,materialAtlas);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);dirty=true;
 gl.uniform1i(uni.materials,0);
 // Compile the landscape only on first arrival. Other scenes retain the original program.
 const standardUni=uni;
 let shoreProgram=null,shoreUni=null,shoreAttempt=false;
 function selectShore(active){
  if(active&&!shoreAttempt){
   shoreAttempt=true;
   const next=gl.createProgram();
   try{
    for(const [type,source] of shaders){
     const stage=gl.createShader(type);
     gl.shaderSource(stage,'#define SOUTH_DOWNS 1\n'+source);gl.compileShader(stage);
     const ok=gl.getShaderParameter(stage,gl.COMPILE_STATUS);
     if(ok)gl.attachShader(next,stage);
     const log=ok?'':gl.getShaderInfoLog(stage);gl.deleteShader(stage);
     if(!ok)throw Error(log);
    }
    for(const [name,index] of Object.entries(loc))gl.bindAttribLocation(next,index,name);
    gl.linkProgram(next);if(!gl.getProgramParameter(next,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(next));
    shoreUni=Object.fromEntries([...Object.keys(standardUni),'chalkNoise','coastFine'].map(n=>[n,gl.getUniformLocation(next,n)]));
    shoreProgram=next;
   }catch(e){gl.deleteProgram(next);console.warn('Keeping existing WebGL coastline',e.message)}
  }
  uni=active&&shoreProgram?shoreUni:standardUni;gl.useProgram(active&&shoreProgram?shoreProgram:program);
 }
 let shoreTex=null,shoreFine=null;
 function channelSurface(fine){
  gl.activeTexture(gl.TEXTURE3);
  if(!shoreTex){
   shoreTex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,shoreTex);
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,128,128,0,gl.RGBA,gl.UNSIGNED_BYTE,coastTile());
   gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
  }else gl.bindTexture(gl.TEXTURE_2D,shoreTex);
  gl.activeTexture(gl.TEXTURE0);gl.uniform1i(uni.chalkNoise,3);gl.uniform1f(uni.coastFine,fine?1:0);
 }
 let theatreProgram=null,theatreUni=null,theatreTex=null,streetTex=null,detailTex=null,theatreAttempt=false,theatreFine=null,theatreBuildMs=null;
 function releaseTheatre(){
  for(const t of [theatreTex,streetTex,detailTex])if(t)gl.deleteTexture(t);
  theatreTex=streetTex=detailTex=null;theatreFine=null;
  for(const key of [1400,1001400])if(mesh.has(key)){for(const part of mesh.get(key))gl.deleteBuffer(part.buffer);mesh.delete(key)}
 }
 function selectTheatre(){
  if(!theatreAttempt){
   theatreAttempt=true;const next=gl.createProgram();
   try{
    for(const [type,src] of shaders){
     const stage=gl.createShader(type);gl.shaderSource(stage,'#define WEST_END 1\n'+src);
     gl.compileShader(stage);const ok=gl.getShaderParameter(stage,gl.COMPILE_STATUS),log=ok?'':gl.getShaderInfoLog(stage);
     if(ok)gl.attachShader(next,stage);gl.deleteShader(stage);if(!ok)throw Error(log);
    }
    for(const [key,idx] of Object.entries(loc))gl.bindAttribLocation(next,idx,key);
    gl.linkProgram(next);if(!gl.getProgramParameter(next,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(next));
    theatreUni=Object.fromEntries([...Object.keys(standardUni),'playbill','streetLamp','detailAtlas'].map(n=>[n,gl.getUniformLocation(next,n)]));theatreProgram=next;
   }catch(e){gl.deleteProgram(next);console.warn('Original theatre retained',e.message)}
  }
  if(!theatreProgram){selectShore(false);return}
  if(!theatreTex){
   const begin=performance.now();
   try{
    const [ground,detail]=westBakedSurfaces();
    const upload=(slot,w,h,format,data,mip=false)=>{
      let t=gl.createTexture();if(!t)throw Error('Theatre texture allocation');
      gl.activeTexture(gl.TEXTURE0+slot);gl.bindTexture(gl.TEXTURE_2D,t);
      gl.texImage2D(gl.TEXTURE_2D,0,format,w,h,0,format,gl.UNSIGNED_BYTE,data);
      if(mip){gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)}else gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
      for(const axis of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,axis,gl.CLAMP_TO_EDGE);
      return t;
    };
    theatreTex=upload(4,512,128,gl.LUMINANCE,theatreMask(),true);
    streetTex=upload(5,1024,512,gl.RGB,ground);
    detailTex=upload(6,512,128,gl.RGB,detail);
    theatreBuildMs=Math.round(performance.now()-begin);
   }catch(e){releaseTheatre();gl.deleteProgram(theatreProgram);theatreProgram=null;console.warn('Original theatre retained',e.message);gl.activeTexture(gl.TEXTURE0);selectShore(false);return}
  }
  gl.useProgram(theatreProgram);uni=theatreUni;
  for(const [n,slot,t] of [['playbill',4,theatreTex],['streetLamp',5,streetTex],['detailAtlas',6,detailTex]]){gl.activeTexture(gl.TEXTURE0+slot);gl.bindTexture(gl.TEXTURE_2D,t);gl.uniform1i(uni[n],slot)}
  gl.activeTexture(gl.TEXTURE0);
 }
 function materialFor(group,v,n,c){
  const dx=Math.max(...v.map(p=>p[0]))-Math.min(...v.map(p=>p[0])),dy=Math.max(...v.map(p=>p[1]))-Math.min(...v.map(p=>p[1])),dz=Math.max(...v.map(p=>p[2]))-Math.min(...v.map(p=>p[2]));
  const bright=(c[0]+c[1]+c[2])/3,neutral=Math.max(...c.slice(0,3))-Math.min(...c.slice(0,3))<.26;
  if(c[3]<.98)return 0;
  if(Math.abs(n[1])>.8){if(group===1900||group===900&&c[2]>c[0]||group===1000&&c[2]>c[0])return 0;if(Math.max(dx,dz)>.65&&bright>.43&&neutral&&c[0]>=c[2])return 3;return 0;}
  if(dy<.27||Math.max(dx,dz)<.28)return 0;
  if(group===1900)return 0;if(group===2000&&bright>.52&&neutral)return 2;if(group===2000&&c[0]>c[2]+.07&&bright<.62)return 1;
  if(group===1500&&bright<.68&&c[0]>=c[1]&&c[0]>=c[2])return 1;
  if(group===1300&&c[0]>c[2]+.08&&bright<.62)return 4;
  if(group===1100||group===1800)return 0;
  if(group===1200&&bright<.65&&c[0]>c[1]+.025&&c[0]>c[2]+.045)return 1;
  if((group===900||group===1000||group===1200||group===1500||group===1600||group===300)&&bright>.42&&neutral)return 2;
  if((group===0||group===200||group===500||group===700||group===800||group===1700)&&bright>.36&&c[0]>c[2]+.07&&Math.max(dx,dz)>1.5)return 1;
  return 0;
 }
 // Build only the current district's mesh instead of uploading all 26 districts at launch.
 const astra=window.createAstraBigBen?.(gl,program,()=>{dirty=true});
 const trinity=window.createTrinityGate?.(gl,program,()=>{dirty=true});
 const TRINITY_OLD_GROUP=1200001,trinityOld=trinity?new Set(faces.slice(TRINITY_OLD_START,TRINITY_OLD_END)):null;
 const ASTRA_OLD_GROUP=900001,astraOld=astra?new Set([...faces.slice(ASTRA_OLD_START,ASTRA_OLD_END),...faces.slice(ASTRA_PLAQUE_START,ASTRA_PLAQUE_END)]):null;
 const grouped=new Map(),mesh=new Map(),rowanSet=new Set(guideMeshFaces);
 for(let i=CHANNEL_START;i<CHANNEL_END;i++)faces[i].coastCanvas=true;
 for(let i=CHANNEL_TUFTS;i<CHANNEL_TUFT_END;i++)faces[i].coastCanvas=true;
 for(let f of [...faces,...guideMeshFaces]){if(f.v.length<3)continue;const group=astraOld?.has(f)?ASTRA_OLD_GROUP:trinityOld?.has(f)?TRINITY_OLD_GROUP:rowanSet.has(f)?99999:100*Math.round(f.v.reduce((sum,q)=>sum+q[0],0)/f.v.length/100);if(!grouped.has(group))grouped.set(group,[]);grouped.get(group).push(f)}
 const groupLatency=[];
 const memoryDistricts=new Set([...grouped].filter(([,list])=>list.some(f=>f.holidayOnly)).map(([group])=>group));
 function meshFor(group,showMemory=false){
  // Same district batches and LRU cap, with at most one cached edition of a
  // district. Rebuild only upon an explicit change of edition, not every frame.
  const edition=showMemory&&memoryDistricts.has(group);
  const otherKey=edition?group:group+1000000, key=edition?group+1000000:group;
  if(memoryDistricts.has(group)&&mesh.has(otherKey)){for(const part of mesh.get(otherKey))gl.deleteBuffer(part.buffer);mesh.delete(otherKey)}
  if(group===1400&&theatreProgram){
   const next=qualityMode==='quality'||(qualityMode==='auto'&&renderScale>.86);
   if(theatreFine!==next&&mesh.has(key)){for(const p of mesh.get(key))gl.deleteBuffer(p.buffer);mesh.delete(key)}
   theatreFine=next;
  }
  if(group===1900&&shoreProgram){
   const fine=qualityMode==='quality'||(qualityMode==='auto'&&renderScale>.86);
   channelSurface(fine);
   if(shoreFine!==fine&&mesh.has(key)){for(const part of mesh.get(key))gl.deleteBuffer(part.buffer);mesh.delete(key)}
   shoreFine=fine;
  }
  if(mesh.has(key)){const val=mesh.get(key);mesh.delete(key);mesh.set(key,val);return val}
  const t0=performance.now(),arrays=[[],[]];
  const base=grouped.get(group)||[],list=group===1400&&theatreProgram?base.filter(f=>!f.theatreLegacy).concat(westEndMesh(theatreFine)):group===1900&&shoreProgram?base.filter(f=>!f.coastCanvas).concat(coastMesh(shoreFine)):base;
  for(let f of list){if(f.holidayOnly&&!showMemory)continue;let v=f.v,c=color(f.c),target=arrays[c[3]<.99?1:0],u=v[1].map((x,i)=>x-v[0][i]),w=v[2].map((x,i)=>x-v[0][i]),n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]],m=Math.hypot(...n)||1;n=n.map(x=>x/m);let mat=f.rowanPart||(f.noTexture?0:(f.materialOverride??materialFor(group===ASTRA_OLD_GROUP?900:group===TRINITY_OLD_GROUP?1200:group,v,n,c)));for(let i=1;i<v.length-1;i++)for(let k of [0,i,i+1])target.push(...v[k],...(f.vertexColours?.[k]||c),...(f.normals?.[k]||n),mat)}
  const pack=arrays.map(a=>{let buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(a),gl.STATIC_DRAW);return{buffer,count:a.length/11}});mesh.set(key,pack);groupLatency.push(Math.round(performance.now()-t0));if(groupLatency.length>12)groupLatency.shift();
  const cap=isPortrait()?5:8;
  while(mesh.size>cap){let evict=[...mesh.keys()].find(k=>k!==99999&&k!==key);if(evict===undefined)break;for(let m of mesh.get(evict))gl.deleteBuffer(m.buffer);mesh.delete(evict)}
  return pack
 }
 function draw(m){if(!m?.count)return;gl.bindBuffer(gl.ARRAY_BUFFER,m.buffer);for(let [n,size,off] of [['pos',3,0],['colour',4,12],['normal',3,28],['material',1,40]]){gl.enableVertexAttribArray(loc[n]);gl.vertexAttribPointer(loc[n],size,gl.FLOAT,false,44,off)}gl.drawArrays(gl.TRIANGLES,0,m.count)}
 surface.addEventListener('webglcontextlost',()=>activateFallback(surface));
 return {surface,get theatreActive(){return !!theatreProgram&&!!theatreTex},disposeAssets(){releaseTheatre();if(theatreProgram)gl.deleteProgram(theatreProgram);astra?.dispose();trinity?.dispose();if(shoreTex)gl.deleteTexture(shoreTex);if(shoreProgram)gl.deleteProgram(shoreProgram)},get stats(){return {theatre:theatreFine===null?null:(theatreFine?'fine':'lean'),theatreBuildMs,theatreTextures:theatreTex?3:0,coast:shoreProgram&&mesh.has(1900)?(shoreFine?"fine":"lean"):null,resident:mesh.size,districts:grouped.size,groupBuildMs:groupLatency.slice(),memoryEdition:mesh.has(Math.round(cam.x/100)*100+1000000)}},render(){if(surface.width!==canvas.width||surface.height!==canvas.height){surface.width=canvas.width;surface.height=canvas.height}gl.viewport(0,0,surface.width,surface.height);
 const festive=((cam.x>775&&cam.x<850)||(cam.x>1475&&cam.x<1525)||(cam.x>1975&&cam.x<2025)||(cam.x>2175&&cam.x<2225));const dusk=(cam.x>1275&&cam.x<1450)||cam.x>1475&&cam.x<1550||cam.x>1975&&cam.x<2025;surface.style.background=dusk?'linear-gradient(#33485c,#a1afb4 70%,#b3aca1)':festive?'linear-gradient(#384963, #c4cdce 75%, #d3d0bf)':'linear-gradient(#80b4d2,#e8ece2 73%,#dad4bd)';
 gl.clearColor(0,0,0,0);gl.clearDepth(1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);if(Math.round(cam.x/100)===14){selectTheatre();if(theatreProgram)surface.style.background='linear-gradient(#0f1936,#596687 70%,#b78b89)'}else{if(theatreTex)releaseTheatre();selectShore(Math.round(cam.x/100)===19)}gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);
 gl.uniform3f(uni.eye,cam.x,cam.y,cam.z);gl.uniform3f(uni.offset,0,0,0);gl.uniform4f(uni.rowan,0,0,0,0);gl.uniform4f(uni.rowanAnim,0,1,0,0);gl.uniform4f(uni.direction,Math.cos(cam.yaw),Math.sin(cam.yaw),Math.cos(cam.pitch),Math.sin(cam.pitch));
 gl.uniform2f(uni.focal,2*F/W,2*F/H);gl.uniform3f(uni.mist,festive?.66:.79,festive?.71:.85,festive?.77:.86);
 const district=Math.round(cam.x/100)*100,ready=astra?.sync(district,district===900?astraClockPixels():0,!!clockObservation),trinityReady=trinity?.sync(district,qualityMode);
 const m=meshFor(district,holidayWeather());gl.depthMask(true);gl.disable(gl.BLEND);draw(m?.[0]);
 if(astra){const old=mesh.get(ASTRA_OLD_GROUP);if(district===900&&!ready)draw(meshFor(ASTRA_OLD_GROUP)?.[0]);else if(old){for(const part of old)gl.deleteBuffer(part.buffer);mesh.delete(ASTRA_OLD_GROUP)}
  if(ready)astra.draw(cam,[2*F/W,2*F/H],[festive?.66:.79,festive?.71:.85,festive?.77:.86]);
 }if(trinity){const old=mesh.get(TRINITY_OLD_GROUP);if(district===1200&&!trinityReady)draw(meshFor(TRINITY_OLD_GROUP)?.[0]);else if(old){for(const part of old)gl.deleteBuffer(part.buffer);mesh.delete(TRINITY_OLD_GROUP)}
 if(trinityReady)trinity.draw(cam,[2*F/W,2*F/H],[festive?.66:.79,festive?.71:.85,festive?.77:.86]);}
 if(guidePose){gl.uniform3f(uni.offset,...guideTranslation(guidePose));gl.uniform4f(uni.rowan,guideGait,guideSwing,guideHeading,1);gl.uniform4f(uni.rowanAnim,...rowanIdle());draw(meshFor(99999)?.[0]);gl.uniform3f(uni.offset,0,0,0);gl.uniform4f(uni.rowan,0,0,0,0)}gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);draw(m?.[1]);if(guidePose){gl.uniform3f(uni.offset,guidePose.x,0,guidePose.z);gl.uniform4f(uni.rowan,0,0,guideHeading,1);gl.uniform4f(uni.rowanAnim,0,1,0,0);draw(meshFor(99999)?.[1]);gl.uniform3f(uni.offset,0,0,0);gl.uniform4f(uni.rowan,0,0,0,0)}gl.depthMask(true);}
 };
 }catch(e){surface.remove();console.warn('WebGL fallback',e.message);return null}
}
let gpu=createGPU();
// A single renderer for the remainder of this page avoids repeatedly allocating a
// lost context. A mixed-renderer benchmark is discarded rather than mislabelled.
function activateFallback(surface){
 surface.remove();if(gpu?.surface!==surface)return;
 gpu.disposeAssets?.();gpu=null;if(clockObservation)exitClockObservation(false);document.querySelector("#clockObserve").hidden=true;dirty=true;renderSamples=[];slowFrames=0;
 cancelBenchmark();
 window.dispatchEvent(new Event('earth-renderer-change'));
}
// Cache the visible district's candidate faces, with a margin for movement.
// The original exact distance predicate and drawing order remain unchanged.
let cpuBucket=null,cpuGround=[],cpuAbove=[];
function cpuNearby(){
 const bucket=Math.round(cam.x/50)*50;
 if(cpuBucket!==bucket){
  const candidate=f=>f.v.some(p=>Math.abs(p[0]-bucket)<71);
  cpuGround=groundFaces.filter(candidate);cpuAbove=aboveFaces.filter(candidate);cpuBucket=bucket;
 }
}
// The WebGL surface preserves its drawing buffer. Only reuse an unchanged
// static scene for a decorative overlay tick; direct captures and benchmark
// always call the full renderer, and Canvas fallback still renders all faces.
function render(repaintGeometry=true,paintMarkers=true,maxSignSize=25){ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);if(gpu&&repaintGeometry){try{gpu.render()}catch(e){console.warn('WebGL renderer fallback',e.message);activateFallback(gpu.surface)}}if(!gpu){let sky=ctx.createLinearGradient(0,0,0,H);const festive=((cam.x>775&&cam.x<850)||(cam.x>1475&&cam.x<1525)||(cam.x>1975&&cam.x<2025)||(cam.x>2175&&cam.x<2225));sky.addColorStop(0,festive?'#384c70':'#83aac1');sky.addColorStop(.66,festive?'#bcc4c7':'#e1e7df');sky.addColorStop(1,festive?'#c9c9c2':'#c7c6b7');ctx.fillStyle=sky;ctx.fillRect(0,0,W,H);
ctx.fillStyle='#fff9';for(let i=0;i<7;i++){let xx=((i*193+80-(cam.yaw*W*.24))%(W+280)+W+280)%(W+280)-140,yy=30+(i%3)*45;ctx.beginPath();ctx.ellipse(xx,yy,65,14,0,0,7);ctx.ellipse(xx+30,yy-8,42,19,0,0,7);ctx.fill()}
cpuNearby();const near=f=>f.v.some(p=>Math.abs(p[0]-cam.x)<45);
const visible=f=>near(f)&&(!f.holidayOnly||holidayWeather());
const floor=cpuGround.filter(visible);for(const f of floor)polygon(clip(f.v.map(view)),f.c,f.stroke);
const guide=guidePose?guideMeshFaces.map(f=>({...f,v:f.v.map(p=>guideVertex(p,f.rowanPart).map((v,i)=>v+guideTranslation(guidePose)[i]))})):[];const sorted=[...cpuAbove.filter(visible),...guide].map(f=>{let v=f.v.map(view);return{...f,v,d:v.reduce((s,p)=>s+p[2],0)/v.length,max:Math.max(...v.map(p=>p[2]))}}).filter(f=>f.max>.22).sort((a,b)=>b.d-a.d);
for(let f of sorted)polygon(clip(f.v),f.c,f.stroke);}
for(let s of signs){if(s.squareBusSign&&cam.z<=17.075)continue;if(!s.squareBusSign&&occludedBySquareBus(s.p))continue;if(s.yorkWayfinding&&(currentScene!=='yorkalley'||cam.z<=s.p[2]+.8||Math.abs(Math.atan2(Math.sin(cam.yaw),Math.cos(cam.yaw)))>1.05))continue;if(isCafeMenuView()&&!s.cafeBoard)continue;if(isHelpBoardView()&&!(s.p[0]===20.45&&s.p[2]>-8.7&&s.p[2]<-8.5))continue;if(isMarketGiftView()&&!(s.p[0]>2002.9&&s.p[0]<2008.1&&s.p[2]>7.32&&s.p[2]<8.05&&['LOCAL GIFTS','WOODEN BOWL','CANDLES','CARDS'].includes(s.text)))continue;if(s.theatreLegacy&&gpu?.theatreActive&&Math.round(cam.x/100)===14)continue;if(s.holidayOnly&&!holidayWeather())continue;if(astraReady()&&s===signs[ASTRA_PLAQUE_SIGN])continue;if(gpu&&window.trinityAssetQA?.lod&&s===signs[TRINITY_PLAQUE_SIGN])continue;if(currentScene==='rental'&&Math.hypot(cam.x-framing('rental')[0],cam.z-framing('rental')[1])<4&&Math.abs(cam.yaw)<.3&&s.text!=='CAR HIRE · PICK UP')continue;if(Math.abs(s.p[0]-cam.x)>54)continue;let v=view(s.p);if(v[2]<1||v[2]>52)continue;let [x,y]=project(v);let fs=clamp(F*s.size/v[2],5,maxSignSize);if(guidePose){const gv=view([guidePose.x,1.57,guidePose.z]);if(gv[2]>.2){const [gx,gy]=project(gv);if(Math.abs(x-gx)<fs*s.text.length*.28+F*.37/gv[2]&&Math.abs(y-gy)<F*.4/gv[2])continue;}}ctx.font='700 '+fs+'px Arial';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=s.color;ctx.fillText(s.text,x,y)}
if(started){for(let i=0;i<festiveLights.length;i++){if(festiveLights[i].holidayOnly&&!holidayWeather())continue;if(Math.abs(festiveLights[i][0]-cam.x)>48)continue;let v=view(festiveLights[i]);if(v[2]<1)continue;let [x,y]=project(v);let r=Math.max(3,Math.min(13,F*.17/v[2]));let g=ctx.createRadialGradient(x,y,0,x,y,r*2.3);g.addColorStop(0,'rgba(255,216,131,.40)');g.addColorStop(1,'rgba(255,216,131,0)');ctx.fillStyle=g;ctx.fillRect(x-r*2.3,y-r*2.3,r*4.6,r*4.6)}if(holidayWeather()&&!reducedMotion.matches&&[0,200,500,800,900,1000,1200,1400,1500,1700,2000,2200].includes(Math.round(cam.x/100)*100)){ctx.fillStyle='rgba(252,249,236,.73)';for(let i=0;i<44;i++){let speed=.016+(i%4)*.006,xx=((i*137.3+Math.sin(last*.00045+i)*24)%W+W)%W,yy=(i*71.5+last*speed)%(H-100);ctx.beginPath();ctx.arc(xx,yy,1+(i%4)*.35,0,6.283);ctx.fill()}}}
if(started&&currentScene==='hiking'&&!reducedMotion.matches){ctx.save();for(let i=0;i<12;i++){let xx=((i*131.7+last*.032*(i%3+1))%(W+80))-40,yy=H*(.22+(i%7)*.074);ctx.strokeStyle='rgba(229,247,245,'+(.12+(i%3)*.055)+')';ctx.lineWidth=1.0;ctx.beginPath();ctx.moveTo(xx,yy);ctx.quadraticCurveTo(xx+17,yy+Math.sin(last*.002+i)*3,xx+35,yy-.8);ctx.stroke()}ctx.restore()}
if(paintMarkers)renderMarkers();}
 // Recalculate hotspots independently of 3D geometry when a stationary
 // scene's controls appear, disappear or change their footprint.
// An opt-in seasonal layer for ordinary streets. The original York and Windsor lessons retain their own setting.
const memoryWords=document.querySelector('#memoryWords');
const archiveWords=new Set(['fc1','fc2','fc3','fc4','fc6']);
function holidayWeather(){return memoryWords.checked||currentScene==='christmas'||currentScene==='windsor'}
memoryWords.addEventListener('change',()=>{dirty=true});
function isCafeMenuView(){return currentScene==='cafe'&&document.querySelector('#camMove').dataset.near==='true'&&Math.hypot(cam.x-cafeBoardX,cam.z+5.34)<.55&&Math.abs(cam.yaw)<.14;}
function cafeMenuPose(){return {x:cafeBoardX,z:-5.34,y:1.83,yaw:0,pitch:isPortrait()?.53:.35,zoom:isPortrait()?.89:W<951&&H<510?1.10:1.04};}
function isDomeView(){return currentScene==='readingroom'&&document.querySelector('#camMove').dataset.near==='true'&&cam.pitch<-.68;}
function isHelpBoardView(){return currentScene==='emergency'&&Math.hypot(cam.x-20.45,cam.z-(isPortrait()?-4.25:-4.85))<.65&&Math.abs(cam.yaw)<.15&&document.querySelector('#camMove').dataset.near==='true';}
function isAirportDirectoryView(){return currentScene==='airporttrain'&&Math.hypot(cam.x-1817,cam.z-13.45)<.65&&Math.abs(cam.yaw)<.15&&document.querySelector('#camMove').dataset.near==='true';}
function isMarketGiftView(){return currentScene==='yorkmarket'&&Math.hypot(cam.x-2005.5,cam.z-(isPortrait()?13.15:12.65))<.65&&Math.abs(cam.yaw)<.15&&document.querySelector('#camMove').dataset.near==='true';}
function isWandView(){return currentScene==='shopping'&&Math.hypot(cam.x-1300,cam.z-4.75)<.75&&Math.abs(cam.yaw)<.17&&document.querySelector('#camMove').dataset.near==='true';}
function turnerTall(){return W<=650&&H>=510;}
function isTurnerView(){return currentScene==='gallery'&&Math.hypot(cam.x-400,cam.z+4.15)<.85&&Math.abs(cam.yaw)<.17&&document.querySelector('#camMove').dataset.near==='true';}
function isBookDisplayView(){return currentScene==='nottingbook'&&Math.hypot(cam.x-2700,cam.z-4.65)<.75&&Math.abs(cam.yaw)<.17&&document.querySelector('#camMove').dataset.near==='true';}
function renderMarkers(){
markerDirty=false;
 const bar=document.querySelector('#clockObservationBar');
 if(clockObservation){for(const el of hotspotEls)el.style.display='none';
  const state=window.astraBigBenQA,lod=state?.lod,detail=document.querySelector('#clockObservationStatus');
  const text=lod==='mid'?'精细模型 · It’s ten past ten.（固定 10:10）':state?.error?'精细档暂未加载 · 保留可用模型':lod==='far'?'正在加载精细钟面…':'正在加载大本钟模型…';
  if(detail.textContent!==text)detail.textContent=text;
  if(state?.error&&!lod&&state.phase==='fallback')queueMicrotask(()=>{if(clockObservation&&window.astraBigBenQA?.phase==='fallback'&&!window.astraBigBenQA?.lod){exitClockObservation(false);window.notify?.('精细模型暂时无法加载，已返回河畔。')}});
  return;
 }
 // Protect compact-layout controls from overlapping 3D markers. Rectangles are read once
// per update before marker style writes; navigation remains available even if a marker is hidden.
const compactLayout=W<651||(H<510&&W<951);
const blocked=[];if(started&&compactLayout){const base=canvas.getBoundingClientRect();for(const el of document.querySelectorAll('.topbar,.dpad,.compass,#sceneTools,#guideLaunch,#guideCard,#places')){if(el.hidden||getComputedStyle(el).visibility==='hidden')continue;const r=el.getBoundingClientRect();if(r.width>0&&r.height>0)blocked.push([r.left-base.left,r.top-base.top,r.right-base.left,r.bottom-base.top]);}}
// Compact overlays may shift near the opening camera, but must not cling to a screen edge while walking or turning away.
// In the two focused guides, preserve actual sight lines to Rowan's full silhouette
// and the arrivals sign. Test bounding projections against existing marker placement;
// no scene hotspots are removed, and all restore immediately on leaving the guide.
if(compactLayout&&activeGuideFrame&&guidePose&&currentScene===activeGuideFrame.id){
 const protect=(vertices)=>{const vs=vertices.map(view);if(!vs.every(v=>v[2]>.22))return;const xy=vs.map(project);blocked.push([Math.min(...xy.map(p=>p[0])),Math.min(...xy.map(p=>p[1])),Math.max(...xy.map(p=>p[0])),Math.max(...xy.map(p=>p[1]))]);};
 const box=[];for(const x of [-.72,.72])for(const y of [0,2.03])for(const z of [-.72,.72])box.push([guidePose.x+x,y,guidePose.z+z]);
 protect(box);
 if(currentScene==='immigration')protect([[1788.8,4.92,-6.73],[1799.2,4.92,-6.73],[1788.8,5.95,-6.73],[1799.2,5.95,-6.73]]);
}
const openingFrame=framing(currentScene),openingTurn=Math.abs(Math.atan2(Math.sin(cam.yaw),Math.cos(cam.yaw))),openingDistance=Math.hypot(cam.x-openingFrame[0],cam.z-openingFrame[1]);
// In the ordinary Heathrow opening, keep the real desk officers and arrivals
// board visible. Only relocate existing nearby markers; manual walking and
// Rowan's separately framed guide retain their original marker behavior.
const ordinaryAirport=compactLayout&&currentScene==='immigration'&&!activeGuideFrame&&isAtOpeningPose();
const airportProtected=[];
if(ordinaryAirport){
 const protect=vertices=>{
  const v=vertices.map(view);if(!v.every(p=>p[2]>.22))return;
  const xy=v.map(project);airportProtected.push([Math.min(...xy.map(p=>p[0])),Math.min(...xy.map(p=>p[1])),Math.max(...xy.map(p=>p[0])),Math.max(...xy.map(p=>p[1]))]);
 };
 for(const [cx,cz] of [[1790,-9],[1794,-9],[1798,-9],[1794,2.1]]){
  protect([[cx-.26,2.02,cz+.2],[cx+.26,2.76,cz+.2],[cx-.26,2.76,cz+.2],[cx+.26,2.02,cz+.2]]);
 }
 protect([[1788.8,4.92,-6.73],[1799.2,4.92,-6.73],[1788.8,5.95,-6.73],[1799.2,5.95,-6.73]]);
}

// Very short safe-area landscape can leave only a narrow L-shaped opening.
// Plan all three existing cards jointly when a complete non-overlapping layout exists,
// rather than greedily using the only viable location for a later card.
let shortWindsorPlan=null;
if(compactLayout&&currentScene==='windsor'&&!isPortrait()&&W<620&&H<300&&!activeGuideFrame&&isAtOpeningPose()){
 const names=['Windsor Castle','St George’s Chapel','Christmas Broadcast'];
 const anchors=[[W*.33,H*.43],[W*.72,H*.48],[W*.36,H*.70]],hw=68,hh=27,sx=136,sy=48;
 const xs=[hw+3,W-hw-3,...anchors.map(a=>a[0])],ys=[50,H-60,...anchors.map(a=>a[1])];
 for(const r of blocked){xs.push(r[0]-hw-4,r[2]+hw+4);ys.push(r[1]-hh-4,r[3]+hh+4);}
 const expand=(arr,sep)=>[...new Set(arr.flatMap(v=>[v,v-sep,v+sep]))];
 const pts=[];
 for(const x of expand(xs,sx))for(const y of expand(ys,sy)){
  if(x-hw<3||x+hw>W-3||y<50||y>H-60||blocked.some(r=>x+hw>r[0]-4&&x-hw<r[2]+4&&y+hh>r[1]-4&&y-hh<r[3]+4))continue;
  pts.push([x,y]);
 }
 const choices=anchors.map(([x,y])=>pts.filter(p=>Math.abs(p[0]-x)<=W*.38&&Math.abs(p[1]-y)<=H*.45).map(p=>({p,c:(p[0]-x)**2+(p[1]-y)**2})).sort((a,b)=>a.c-b.c));
 const clear=(a,b)=>Math.abs(a[0]-b[0])>=sx||Math.abs(a[1]-b[1])>=sy;
 let best=Infinity;
 for(const a of choices[0]){if(a.c>=best)break;
  for(const b of choices[1]){if(a.c+b.c>=best)break;if(!clear(a.p,b.p))continue;
   for(const c of choices[2]){const cost=a.c+b.c+c.c;if(cost>=best)break;
    if(!clear(a.p,c.p)||!clear(b.p,c.p))continue;
    best=cost;shortWindsorPlan=new Map(names.map((name,i)=>[name,[a.p,b.p,c.p][i]]));
   }
  }
 }
}
const railNarrow=compactLayout&&currentScene==='rail'&&isPortrait()&&W<=350&&!activeGuideFrame&&isAtOpeningPose();
const railShort=compactLayout&&currentScene==='rail'&&(!isPortrait()&&H<360||railNarrow)&&!activeGuideFrame&&isAtOpeningPose();
const collegeShort=compactLayout&&currentScene==='cambridgecollege'&&!isPortrait()&&H<360&&!activeGuideFrame&&isAtOpeningPose();
const placed=[],pictureFocus=['gallery','landmarks','towerbridge'].includes(currentScene)&&Math.abs(cam.yaw)<.3&&Math.hypot(cam.x-targets[currentScene][0],cam.z-(isPortrait()&&mobileViews[currentScene]?mobileViews[currentScene][1]:targets[currentScene][1]))<7,cultureFocus=['cafe','speedys','museum','readingroom'].includes(currentScene)&&Math.hypot(cam.x-targets[currentScene][0],cam.z-targets[currentScene][1])<4,yorkFocus=['yorkalley','shopping','yorkmarket','restaurant'].includes(currentScene)&&Math.abs(cam.yaw)<.3&&Math.hypot(cam.x-targets[currentScene][0],cam.z-(isPortrait()&&mobileViews[currentScene]?mobileViews[currentScene][1]:targets[currentScene][1]))<5,camFocus=['punting','cambridgecollege','camturing','camnewton'].includes(currentScene)&&Math.abs(cam.yaw)<.30&&Math.hypot(cam.x-framing(currentScene)[0],cam.z-framing(currentScene)[1])<5,coastalFocus=['hiking','nottinghill','nottingbook','windsor'].includes(currentScene)&&Math.abs(cam.yaw)<.30&&Math.hypot(cam.x-framing(currentScene)[0],cam.z-framing(currentScene)[1])<5,serviceFocus=['rental','emergency','christmas'].includes(currentScene)&&Math.abs(cam.yaw)<.3&&Math.hypot(cam.x-framing(currentScene)[0],cam.z-framing(currentScene)[1])<5,stationFocus=['rail','theatre','magicplatform','bakerplatform'].includes(currentScene)&&Math.abs(cam.yaw)<.30&&Math.hypot(cam.x-framing(currentScene)[0],cam.z-framing(currentScene)[1])<5,airportFocus=['immigration','baggage','airporttrain'].includes(currentScene),townFocus=['hotel','transport','directions'].includes(currentScene)&&openingTurn<.33&&openingDistance<5,focused=airportFocus||townFocus||cultureFocus||pictureFocus||yorkFocus||camFocus||coastalFocus||stationFocus||serviceFocus; (focused?[...rankedHotspots].sort((a,b)=>{
 if(coastalFocus&&compactLayout&&!isPortrait()&&currentScene==='windsor'&&!activeGuideFrame&&isAtOpeningPose()){
  const order=p=>p.english==='Windsor Castle'?0:p.english==='St George’s Chapel'?1:p.english==='Christmas Broadcast'?2:3;
  const delta=order(a[0])-order(b[0]);if(delta)return delta;
 }
 if(pictureFocus&&currentScene==='towerbridge'&&!activeGuideFrame&&openingTurn<.30&&openingDistance<2.5){
  const order=p=>p.id==='towerbridge'&&!p.npc?0:p.id==='tower-bridge'?1:p.id==='camera'?2:3;const delta=order(a[0])-order(b[0]);if(delta)return delta;
 }
 if(collegeShort){const order=p=>p.english==='Great Gate'?0:p.npc&&p.id==='cambridgecollege'?1:p.id==='apple-tree'?2:p.id==='camnewton'?3:4;const delta=order(a[0])-order(b[0]);if(delta)return delta;}
 if(railShort){const order=p=>p.english==='King’s Cross'?0:p.npc&&p.id==='rail'?1:p.english==='Magic platform'?2:p.id==='timetable'?3:p.id==='luggage'?4:5;const delta=order(a[0])-order(b[0]);if(delta)return delta;}
 if(currentScene==='yorkalley'&&compactLayout&&openingTurn<.38&&openingDistance<6){const priority=p=>p.id==='yorkalley'&&!p.npc?0:p.id==='shopping'||p.id==='restaurant'?1:p.id==='yorkalley'&&p.npc?2:3;let delta=priority(a[0])-priority(b[0]);if(delta)return delta;}
 if(ordinaryAirport){
  const order=p=>p.english==='Heathrow LHR'?0:p.id==='fc1'?1:p.english==='Welcome to London'?2:3;
  const delta=order(a[0])-order(b[0]);if(delta)return delta;
 }
 // Keep the two existing Speedy's word markers reachable on narrow openings.
 if(currentScene==='speedys'&&compactLayout&&openingTurn<.30&&openingDistance<2){
  const order=p=>p.id==='speedys'&&!p.npc?0:p.id==='speedys'&&p.npc?1:p.id==='menu'?2:p.id==='fc5'?3:4;
  const delta=order(a[0])-order(b[0]);if(delta)return delta;
 }
 // In a compact Christmas opening view, give the existing recorded stall words first use of the limited hit regions.
 if(serviceFocus&&compactLayout&&currentScene==='christmas'){
  const priority=p=>p.isWord?(['gift','chocolate'].includes(p.id)?2:3):p.id==='christmas'?0:1;
  const delta=priority(a[0])-priority(b[0]);if(delta)return delta;
 }
 return Number(b[0].id===currentScene)-Number(a[0].id===currentScene)||(yorkFocus||camFocus||coastalFocus||stationFocus||serviceFocus?Number(a[0].npc===true)-Number(b[0].npc===true):0)
 }):rankedHotspots).forEach(([p,i])=>{let el=hotspotEls[i];
 // Museum: desktop-only opening layout. Keep class state current on route change.
 const museumDesktop=W>=1000&&H>=600&&!compactLayout&&cultureFocus&&currentScene==='museum'&&openingTurn<.30&&openingDistance<4&&!activeGuideFrame;
 const museumCard=museumDesktop&&Math.abs(p.x-300)<20&&(p.id==='museum'||p.id==='stone'||p.id==='porcelain');
 el.classList.toggle('museum-desktop-card',museumCard);

 const marketPick=p.id.startsWith('gift-'),bookPick=p.id.startsWith('book-');if(isCafeMenuView()&&!(p.id==='menu'&&p.x===cafeBoardX)){el.style.display='none';return;}if(isDomeView()&&p.id!=='dome'){el.style.display='none';return;}if(isWandView()&&p.english!=='Choose your wand'){el.style.display='none';return;}if(isTurnerView()&&p.english!=='Turner study'){el.style.display='none';return;}if((isBookDisplayView()&&!bookPick)||(bookPick&&!isBookDisplayView())||(isMarketGiftView()&&!marketPick)||(marketPick&&!isMarketGiftView())||isHelpBoardView()||isAirportDirectoryView()||(p.id==='help-notice'&&currentScene!=='emergency')||(p.id==='rail-directory'&&currentScene!=='airporttrain')){el.style.display='none';return;}
 if(currentScene==='camnewton'&&camFocus&&!['camnewton','apple-tree'].includes(p.id)){el.style.display='none';return;}
 if(p.id!=='bus'&&occludedBySquareBus([p.x,p.y,p.z])){el.style.display='none';return;}
 if(p.id==='folklore-horseshoe'&&(currentScene!=='yorkalley'||Math.hypot(p.x-cam.x,p.z-cam.z)>6.8)){el.style.display='none';return;}
 if(currentScene==='nottingbook'&&p.english==='Portobello Road'&&p.x===2704&&Math.cos(cam.yaw)<-.35){el.style.display='none';return;}
 if(!memoryWords.checked&&archiveWords.has(p.id)){el.style.display='none';return;}
 el.classList.toggle('rail-short-card',(railShort&&['rail','magicplatform','timetable','luggage'].includes(p.id))||(collegeShort&&['cambridgecollege','apple-tree','camnewton'].includes(p.id)));el.classList.toggle("airport-word-compact",ordinaryAirport&&H<300&&p.id==="fc1");const windsorShort=coastalFocus&&compactLayout&&!isPortrait()&&H<300&&currentScene==="windsor"&&!activeGuideFrame&&isAtOpeningPose()&&["Windsor Castle","Christmas Broadcast","St George’s Chapel"].includes(p.english);el.classList.toggle("windsor-short-card",windsorShort);if(serviceFocus&&currentScene!=='christmas'&&p.id!==currentScene&&!(currentScene==='rental'&&p.id==='hire-terms')&&!(currentScene==='emergency'&&p.id==='help-notice')){el.style.display='none';return;}if(currentScene==='hotel'&&compactLayout&&p.id!=='hotel'){el.style.display='none';return;}if(airportFocus&&!isPortrait()&&compactLayout&&p.english==='Welcome to London'){el.style.display='none';return;}if((currentScene==='airporttrain'&&['baggage','carousel','immigration','fc1'].includes(p.id))||(currentScene==='immigration'&&['baggage','carousel','airporttrain','customs'].includes(p.id))||(currentScene==='baggage'&&['immigration','airporttrain','fc1'].includes(p.id))){el.style.display='none';return;}if(['artchair','artsun','artmonet','poetscorner'].includes(currentScene)&&p.id===currentScene){el.style.display='none';return;}if(Math.abs(p.x-cam.x)>60){if(el.style.display!=='none')el.style.display='none';return;}let v=view([p.x,p.y,p.z]);if(v[2]<1.5||v[2]>58){el.hidden=true;el.style.display='none';return;}let [x,y]=project(v);
 if(p.id==='folklore-horseshoe'){y+=Math.max(52,Math.min(84,F*.43/v[2]+26));}
 // In the square opening view keep the Museum task just above its physical lettering.
if(compactLayout&&currentScene===null&&openingTurn<.30&&openingDistance<5&&p.id==='museum'&&p.english==='Museum'){
 const sign=view([0,6.07,-13.37]);if(sign[2]>1.5)y=Math.min(y,project(sign)[1]-(H<510?45:74));
 if((isPortrait()&&W<385)||(!isPortrait()&&H<360))y=Math.max(y,H*.32);
}
// The original fountain word fits after the sign moves. In tight landscape
// keep it below the background guide's face; in taller views shift it slightly left.
if(compactLayout&&currentScene===null&&openingTurn<.30&&openingDistance<5&&p.id==='fountain'){
 if(H<510){const head=view([2,2.05,-8.3]);if(head[2]>1.5)y=Math.max(y,project(head)[1]+27);}
 else x-=16;
}
// Keep the airport guide's clickable welcome card away from the far passport desks.
if(compactLayout&&isPortrait()&&currentScene==='immigration'&&activeGuideFrame?.id==='immigration'&&isAtGuideFrame()&&p.english==='Welcome to London'){
 const head=view([1798,2.05,-8.8]);if(head[2]>1.5){x=clamp(W*.78,85,W-85);y=Math.max(y,project(head)[1]+25);}
}
if(airportFocus&&!isPortrait()&&compactLayout&&p.id===currentScene&&p.emoji&&!p.npc){x+=138;y+=63;}if(townFocus&&compactLayout){
 if(p.npc&&p.id===currentScene){x=clamp(x+(currentScene==='hotel'?-31:24),85,W-85);y-=currentScene==='transport'?90:52;if(!isPortrait())y=clamp(y,94,H*.38);}
 if(p.id===currentScene&&!p.npc){x=clamp(x,85,W-85);if(currentScene==='hotel'&&isPortrait())y-=128;if(!isPortrait()){x=clamp(x+(currentScene==='hotel'?65:190),85,W-85);y=clamp(y,H*.48,H*.56);}}
}
// In Baker Street, keep the recorded statue word reachable without covering
// the original bronze head or the 221B doorway. Applies only to the forward
// view from the existing approach; free roaming still uses projected labels.
if(compactLayout&&currentScene==='directions'&&Math.abs(cam.yaw)<.30&&cam.z>5.0&&cam.z<18&&Math.abs(cam.x-198.8)<4.3){
 const portrait=isPortrait(),near=cam.z<10;
 if(p.id==='statue'){x=W*(portrait?.23:.28);y=H*(portrait?.35:.62);}
 if(p.id==='directions'&&!p.npc){if(near){x=W*(portrait?.77:.70);y=H*(portrait?.37:.50);}else if(portrait){x=W*.64;y=H*.60;}}
}
// Show the existing hotel vocabulary at its physical luggage alcove;
// keep it clear of the receptionist and desk while viewing the room.
if(p.id==='hotel-luggage'){
 if(currentScene!=='hotellobby'){el.style.display='none';return;}
 if(compactLayout&&!activeGuideFrame&&Math.abs(cam.yaw)<.32){
   if(openingDistance<2){x=W*(isPortrait()?.23:.225);y=H*(isPortrait()?.27:.38);}
   else if(isPortrait()&&Math.abs(cam.x-2795.75)<2.1&&cam.z>-4.0&&cam.z<4.8){x=W*.74;y=H*.30;}
 }
}
// Keep the direct lift label beside the door without covering the left luggage or receptionist.
if(p.id==='hotel-lift'){
 if(currentScene!=='hotellobby'){el.style.display='none';return;}
 if(compactLayout&&!activeGuideFrame&&Math.abs(cam.yaw)<.30&&openingDistance<2){x=W*(isPortrait()?.76:.68);y=H*(isPortrait()?.27:H<360?.66:.38);}
}
// The original tavern menu case is a direct route into the existing receipt exercise.
if(p.id==='tavern-menu'){
 if(currentScene!=='restaurant'){el.style.display='none';return;}
 if(!activeGuideFrame&&openingTurn<.30&&openingDistance<3){
  x=W*(isPortrait()?.23:.30);y=H*(isPortrait()?.57:.64);
 }
}
// The breakfast notice belongs only to the original hotel lobby, near the left wall.
if(p.id==='hotel-breakfast'){
 if(currentScene!=='hotellobby'){el.style.display='none';return;}
 if(!activeGuideFrame&&Math.abs(cam.yaw)<.30&&openingDistance<2){
  x=W*(isPortrait()?.23:.22);y=H*(isPortrait()?.48:H<360?.63:.52);
 }
}
// In the short hotel lobby opening, keep the receptionist clear of the tool row.
if(currentScene==='hotellobby'&&compactLayout&&!isPortrait()&&H<360&&!activeGuideFrame&&openingTurn<.30&&openingDistance<2&&p.npc&&p.id==='hotel'){
 // On rotation from portrait, a wider reception/luggage separation leaves
 // room for font and touch-target differences. Keep the original four labels.
 x=W*(W>=760?.45:.43);y=H*.43;
}
// Keep the original station and baggage tasks accessible while the nearby 3D subject is in the opening frame.
if(compactLayout&&['transport','baggage'].includes(currentScene)&&openingTurn<.30&&openingDistance<5){
 const portrait=isPortrait();
 if(currentScene==='transport'){
  if(p.id==='transport'&&!p.npc){x=W*(portrait?.26:.33);y=H*(portrait?.36:.44);}
  if(p.id==='transport'&&p.npc){x=W*(portrait?.76:.72);y=H*(portrait?.36:.49);}
  if(p.id==='tap'){x=W*(portrait?.25:.30);y=H*(portrait?.55:.63);}
  if(p.id==='platform'){x=W*(portrait?.76:.50);y=H*(portrait?.55:.63);}
 }
 if(currentScene==='baggage'){
  if(p.id==='baggage'&&!p.npc){x=W*(portrait?.74:.68);y=H*(portrait?.32:H<510?.46:.36);}
  if(p.id==='baggage'&&p.npc){x=W*(portrait?.25:H<510?.42:.33);y=H*(portrait?.33:H<510?.33:.36);}
  if(p.id==='carousel'){x=W*(portrait?.73:.52);y=H*(portrait?.55:.66);}
 }
}
if(cultureFocus&&compactLayout&&p.id===currentScene&&Math.abs(cam.yaw)<.33){
 // Shift the two existing task markers towards the clear space above the models.
 // Keep them anchored in the actual view; no distant markers are fabricated.
 if(isPortrait()){
   x=p.npc?W*.75:W*.28;
   y=p.npc?H*.36:(currentScene==='museum'?H*.40:H*.48);
 }else{
   x=p.npc?W*.32:W*.75;
   y=p.npc?H*.38:H*.47;
 }
}
// On wide desktop the raw dome anchor projects above the viewport at the
// default close reading-room camera. Preserve the word in the visible dome.
if(currentScene==='readingroom'&&p.id==='dome'&&!compactLayout&&cultureFocus&&openingTurn<.30&&openingDistance<2&&!activeGuideFrame){x=W*.28;y=H*.25;}
if(cultureFocus&&compactLayout&&p.isWord&&Math.abs(cam.yaw)<.33&&isPortrait()){
 if(currentScene==='museum'&&['stone','porcelain'].includes(p.id)){x=p.id==='stone'?W*.205:W*.795;y=H*.52;}
 if(currentScene==='readingroom'&&p.id==='dome'){x=W*.27;y=H*.35;}
 if(currentScene==='readingroom'&&p.id==='bookshelf'){x=W*.24;y=H*.625;}
 if(currentScene==='speedys'&&p.id==='fc5'){x=W*.73;y=H*.51;}
 if(currentScene==='cafe'&&!isCafeMenuView()&&p.id==='menu'){x=W*.22;y=H*.60;}
}
if(cultureFocus&&compactLayout&&p.isWord&&Math.abs(cam.yaw)<.33&&!isPortrait()){
 if(currentScene==='museum'&&['stone','porcelain'].includes(p.id)){x=p.id==='stone'?W*.34:W*.56;y=H*.60;}
 if(currentScene==='readingroom'&&['bookshelf','dome'].includes(p.id)){x=p.id==='bookshelf'?W*.34:W*.56;y=H*.60;}
 if(currentScene==='speedys'&&['menu','fc5'].includes(p.id)){x=p.id==='menu'?W*.34:W*.56;y=H*.60;}
 if(currentScene==='cafe'&&!isCafeMenuView()&&p.id==='menu'){x=W*.34;y=H*.60;}
}
// Preserve existing task, barista and menu click targets in a short landscape opening.
if(currentScene==='cafe'&&!isCafeMenuView()&&cultureFocus&&compactLayout&&!isPortrait()&&H<360&&!activeGuideFrame&&isAtOpeningPose()){
 if(p.id==='cafe'){x=W*(p.npc?.42:.76);y=H*(p.npc?.46:.47);}
 if(p.id==='menu'){x=W*.57;y=H*.65;}
}
// Desktop Great Court: projected porcelain word was covered by the NPC card.
 // Spread the four existing opening markers over separate spaces; the physical
 // sign, exhibit and guide remain readable. Keep ordinary projections on pan,
 // near walking, other routes and every compact/mobile window.
 if(museumCard){
  if(p.id==='museum'&&!p.npc){x=W*.50;y=H*.30;}
  if(p.id==='museum'&&p.npc){x=W*.76;y=H*.39;}
  if(p.id==='stone'){x=W*.30;y=H*.52;}
  if(p.id==='porcelain'){x=W*.72;y=H*.54;}
 }
// Speedy's existing opening tasks must not cover the actual café worker or awning sign.
if(currentScene==='speedys'&&cultureFocus&&compactLayout&&openingTurn<.30&&openingDistance<5){
 const tall=isPortrait(),short=H<510;
 if(!tall&&!short&&p.id==='speedys'&&!p.npc)y=H*.37;
 if(!tall&&short&&p.id==='fc5')x=W*(W<700?.67:.65);
 if(!tall&&short&&H>=300&&p.id==='speedys'&&!p.npc)x=W*.86;
 if(tall&&p.id==='fc5'){
  const head=view([1702,2.72,-1.3]),sign=view([1700,2.97,-3.28]);
  if(head[2]>1.5)y=Math.min(y,project(head)[1]-27);
  if(sign[2]>1.5)y=Math.min(y,project(sign)[1]-27);
 }
}
// The optional river tour shares the usual punt geometry; keep its existing
// Bridge of Sighs task clear of the tool row in short landscape only.
if(compactLayout&&!isPortrait()&&H<360&&currentScene==='camriver'&&isAtOpeningPose()&&!activeGuideFrame&&p.id==='camriver'){
 x=W*.77;y=H*.56;
}
// Preserve the river and college facades, with the two existing task markers separated.
if(camFocus&&compactLayout){
 const portrait=isPortrait();
 if(currentScene==='punting'){
  if(p.id==='punting'&&!p.npc){x=W*.75;y=H*(portrait?.30:.49);}
  if(p.id==='punting'&&p.npc){x=W*(portrait?.25:.35);y=H*(portrait?.45:.38);}
  // In a short landscape canvas, both words previously sat under the
  // D-pad or bottom route rail. Place them in the two central clear bands.
  if(p.id==='punt'){x=W*(portrait?.24:H<360?.43:.44);y=H*(portrait?.59:H<360?.65:.70);}
  if(p.id==='pole'){x=W*(portrait?.25:H<360?.58:.25);y=H*(portrait?.30:H<360?.285:H>=510?.53:.66);}
 }
 if(currentScene==='camturing'&&p.id==='camturing'){x=W*(portrait?.72:.59);y=H*(portrait?.24:H<360?.49:.36);}
 if(currentScene==='cambridgecollege'){
  if(p.id==='cambridgecollege'&&!p.npc){x=W*(portrait?.25:.24);y=H*(portrait?(W<385?.36:.28):.49);}
  if(p.id==='cambridgecollege'&&p.npc){x=W*(portrait?.76:.77);y=H*(portrait?.49:.37);}
  if(p.id==='apple-tree'){x=W*(portrait?.75:.67);y=H*(portrait?.32:.70);}
 }
}
// The apple-tree word and existing gravity activity must stay visible without
// covering the centre canopy, both at the opening and the safe garden approach.
if(currentScene==='camnewton'&&camFocus&&['camnewton','apple-tree'].includes(p.id)){
 const tall=isPortrait(),task=p.id==='camnewton',hw=task?80:68,hh=task?31:24;
 if(compactLayout){
  const aimX=W*(task?(tall?.75:.73):(tall?.25:.28)),aimY=H*(task?(tall?.59:.42):(tall?.40:.64));
  const ok=(xx,yy)=>xx-hw>=3&&xx+hw<=W-3&&yy>=50&&yy<=H-60&&
   !blocked.some(r=>xx+hw>r[0]-4&&xx-hw<r[2]+4&&yy+hh>r[1]-4&&yy-hh<r[3]+4)&&
   !placed.some(q=>Math.abs(q[0]-xx)<145&&Math.abs(q[1]-yy)<55);
  let best=null,score=Infinity;
  for(const xx of [aimX,W*.25,W*.35,W*.65,W*.75,W*.5])for(const yy of [aimY,H*.28,H*.37,H*.47,H*.57,H*.65,H*.72]){
   const dist=(xx-aimX)**2+(yy-aimY)**2;
   if(dist<score&&ok(xx,yy)){best=[xx,yy];score=dist}
  }
  if(best)[x,y]=best;
 }else{
  const trunk=project(view([1207,2.8,2]));
  x=clamp(trunk[0]+(task?170:-155),90,W-90);y=clamp(trunk[1]+(task?38:-50),100,H-165);
 }
}
// On wide opening views, keep the three teaching markers beside/above
// the original station departure screen rather than hiding its sample rows.
if(currentScene==='rail'&&stationFocus&&!compactLayout&&W>=1000&&H>=600&&openingTurn<.30&&openingDistance<4&&!activeGuideFrame){
 if(p.english==='King’s Cross'){x=W*.46;y=H*.33;}
 if(p.id==='timetable'){x=W*.60;y=H*.37;}
 if(p.id==='rail'&&p.npc){x=W*.27;y=H*.51;}
}
// Separate the existing training markers from the departure board, marquee and photo prop.
if(stationFocus&&compactLayout){
 const portrait=isPortrait();
 if(currentScene==='rail'){
  if(p.english==='King’s Cross'){x=W*(portrait?.25:.52);y=H*(portrait?.31:.49);}
  if(p.id==='rail'&&p.npc){x=W*(portrait?.25:.32);y=H*(portrait?.43:.49);}
  if(p.english==='Magic platform'){x=W*(portrait?.76:.76);y=H*(portrait?.43:.50);}
  if(p.id==='timetable'){x=W*(portrait?.78:.63);y=H*(portrait?.30:.70);}
  if(p.id==='luggage'){x=W*(portrait?.52:.73);y=H*(portrait?.59:.70);}
 }
 if(currentScene==='theatre'){
  if(p.id==='theatre'&&!p.npc){x=W*(portrait?.25:.33);y=H*(portrait?.32:.47);}
  if(p.id==='theatre'&&p.npc){x=W*(portrait?.76:H<360?.78:.73);y=H*(portrait?.43:.56);}
  if(p.id==='boxoffice'){x=W*(portrait?.77:H<360?.54:.64);y=H*(portrait?.57:H<360?.44:.70);}
 }
 if(currentScene==='bakerplatform'){
  if(p.id==='bakerplatform'&&!p.npc){x=W*(portrait?.26:.33);y=H*(portrait?.36:.44);}
  if(p.id==='bakerplatform'&&p.npc){x=W*(portrait?.76:.72);y=H*(portrait?.36:.49);}
  if(p.id==='exit'){x=W*(portrait?.76:.50);y=H*(portrait?.53:.63);}
  if(p.id==='fc2'){x=W*(portrait?.25:.30);y=H*(portrait?.53:.63);}
 }
 if(currentScene==='magicplatform'&&p.id==='magicplatform'){x=W*(portrait?.26:.34);y=H*(portrait?.34:.45);}
}
// Retain the original staff dialogue as learners approach the new ticket
// counter, rather than hiding its label under the main station marker.
if(currentScene==='rail'&&compactLayout&&isPortrait()&&p.npc&&p.id==='rail'&&!activeGuideFrame&&Math.abs(cam.yaw)<.30&&Math.abs(cam.x-697.15)<4.5&&cam.z>4.0&&cam.z<22){x=W*.25;y=H*.30;}
// When the learner walks up to the station trolley, the vocabulary card
// sits beside the cases, not across the actual handle and suitcase fronts.
if(currentScene==='rail'&&compactLayout&&Math.abs(cam.yaw)<.30&&cam.z>-1&&cam.z<9&&Math.abs(cam.x-710)<4&&p.id==='luggage'){
 x=clamp(x+(x>=W*.5?-105:105),66,W-66);y-=32;
}
// Keep service signs, staff and the Christmas tree free of overlapping markers.
if(serviceFocus&&compactLayout){
 const portrait=isPortrait();
 if(currentScene==='rental'||currentScene==='emergency'){
  const rentalShort=currentScene==='rental'&&!portrait&&H<360&&!activeGuideFrame&&isAtOpeningPose();
  if(p.id===currentScene&&!p.npc){x=W*(portrait?(currentScene==='rental'?.76:.25):rentalShort?.76:.66);y=H*(portrait?.33:rentalShort?.51:currentScene==='rental'?.35:.49);}
  if(currentScene==='rental'&&p.id==='hire-terms'){x=W*(portrait?.71:.73);y=H*(portrait?.56:rentalShort?.29:.57);}
  if(currentScene==='emergency'&&p.id==='help-notice'){x=W*(portrait?.38:.34);y=H*(portrait?.62:.70);}
  if(p.id===currentScene&&p.npc){x=W*(portrait?(currentScene==='rental'?.25:.76):rentalShort?.42:.34);y=H*(currentScene==='rental'?(portrait?.39:rentalShort?.48:H<510?.36:.37):portrait?.45:.55);}
 }
 if(currentScene==='christmas'){
  const tall=portrait||(W<651&&H>=510);
  if(tall){
   // Keep the two existing stall vocabularies above the actual sellers' heads.
   // The paired anchors move together so all six original targets keep their clearance.
   const leftHead=view([795.6,2.72,3.2]),rightHead=view([804.4,2.72,4.2]);
   const giftY=Math.min(H*(W<390?.525:.535),leftHead[2]>1.5?project(leftHead)[1]-26:Infinity);
   const cocoaY=Math.min(H*.56,rightHead[2]>1.5?project(rightHead)[1]-26:Infinity);
   const sellerY=Math.min(H*.43,giftY-57),hotY=Math.min(H*.43,cocoaY-57);
   if(p.id==='christmas'&&!p.npc&&!p.isWord){x=W*.50;y=Math.min(H*.31,sellerY-57,hotY-57);}
   if(p.id==='christmas'&&p.npc){x=W*.25;y=sellerY;}
   if(p.id==='gift'){x=W*.25;y=giftY;}
   if(p.id==='chocolate'){x=W*.76;y=hotY;}
   if(p.english==='a magic wand'){x=W*(W<390?.192:.22);y=H*(W<390?.62:.63);}
   if(p.english==='a cup of cocoa'){x=W*.76;y=cocoaY;}
  }else{
   // On wide short screens the two stalls fit opposite each other, with the
   // existing quest above the tree and the two active word cards below the signs.
   const wide=W>=700&&H>=300;
   if(p.id==='christmas'&&!p.npc&&!p.isWord){x=W*(wide?.50:.33);y=H*(wide?.30:.44);}
   if(p.id==='christmas'&&p.npc){x=W*(wide?.30:.72);y=H*(wide?.33:.49);}
   if(p.id==='gift'){x=W*.30;y=H*(wide?.66:.63);}
   if(p.id==='chocolate'){x=W*(wide?.71:.50);y=H*(wide?.66:.63);}
   if(p.english==='a magic wand'){x=W*.36;y=H*.72;}
   if(p.english==='a cup of cocoa'){x=W*.74;y=H*(wide&&W>=800?.46:.65);}
  }
 }
}
// In the blue-door approach, keep the photo word beside, not over, the panel
// and brass fittings while the learner is facing the door from the pavement.
if(currentScene==='nottinghill'&&compactLayout&&p.id==='photo'&&Math.abs(cam.yaw)<.30&&cam.z>4&&cam.z<14&&Math.abs(cam.x-2105.5)<5){
 x=clamp(x+(x>=W*.50?-106:106),49,W-49);y-=27;
}
// Keep opening labels clear of the chalk silhouette, bookshop door and castle tower.
if(coastalFocus&&compactLayout){
 const portrait=isPortrait();
 if(currentScene==='hiking'){
  if(p.id==='hiking'&&!p.npc){x=W*(portrait?.26:.36);y=H*(portrait?.33:.49);}
  if(p.id==='hiking'&&p.npc){x=W*(portrait?.76:.71);y=H*(portrait?.33:.50);}
  if(p.id==='chalk'){x=W*(portrait?.22:.50);y=H*(portrait?.46:.30);}
  if(p.id==='channel'){x=W*(portrait?.25:.57);y=H*(portrait?.58:.68);}
  if(p.id==='path'){x=W*(portrait?.65:.27);y=H*(portrait?.56:.68);}
 }
 if(currentScene==='nottinghill'){
  // The composite bookshop is left of the blue entrance in the opening camera.
  if(p.id==='nottinghill'){x=W*.50;y=H*(portrait?.25:.34);}
  if(p.id==='nottingbook'){x=W*(portrait?.28:.29);y=H*(portrait?.40:.55);}
  if(p.id==='photo'){x=W*(portrait?.73:.74);y=H*(portrait?.42:.50);}
 }
 if(currentScene==='nottingbook'){
  if(p.id==='nottingbook'){x=W*(portrait?.26:.35);y=H*(portrait?.33:.43);}
  if(p.id==='nottinghill'){x=W*(portrait?.76:.71);y=H*(portrait?.33:.57);}
 }
 if(currentScene==='windsor'){
  if(p.english==='Windsor Castle'){x=W*(portrait?.24:.33);y=H*(portrait?.29:.43);}
  if(p.english==='Christmas Broadcast'){x=W*(portrait?.26:.36);y=H*(portrait?.57:.70);}
  if(p.english==='St George’s Chapel'){x=W*(portrait?.76:.72);y=H*(portrait?.42:.48);}
 }
}
// Keep the broadcast learning target clear and reachable while learners approach
// its relief exhibit; do not pin it when they turn away or pass the display.
if(currentScene==='windsor'&&p.english==='Christmas Broadcast'&&compactLayout&&isPortrait()&&!activeGuideFrame&&Math.abs(cam.yaw)<.30&&Math.abs(cam.x-2203.2)<4&&cam.z>8&&cam.z<20){x=W*.74;y=H*.30;}
// In a close, forward inspection of the new teaching sign, keep the
// sea vocabulary card above the physical panel rather than over its words.
if(currentScene==='hiking'&&p.id==='channel'&&compactLayout&&isPortrait()&&!activeGuideFrame&&Math.abs(cam.yaw)<.30&&Math.abs(cam.x-1903.59)<1.9&&cam.z>13&&cam.z<18){x=W*.71;y=H*.31;}
// Desktop opening: use the open wall/paving space instead of stacking five
// projected cards over the vanishing point, physical signs and street guide.
// Only the existing visible markers in the normal forward view are relocated.
if(W>=1000&&H>=600&&!compactLayout&&yorkFocus&&currentScene==='yorkalley'&&openingTurn<.30&&openingDistance<4&&!activeGuideFrame){
 if(p.id==='yorkalley'&&!p.npc){x=W*.50;y=H*.30;}
 if(p.id==='shopping'){x=W*.30;y=H*.53;}
 if(p.id==='restaurant'){x=W*.70;y=H*.53;}
 if(p.id==='yorkmarket'){x=W*.30;y=H*.67;}
 if(p.id==='christmas'){x=W*.30;y=H*.38;}
 if(p.id==='folklore-horseshoe'){x=W*.80;y=H*.38;}
 if(p.id==='yorkalley'&&p.npc){x=W*.70;y=H*.67;}
}
// Keep the medieval shopfronts, cathedral and guide visible in the opening York view.
if(yorkFocus&&compactLayout){
 const portrait=isPortrait();
 if(currentScene==='yorkalley'){
  const short=!portrait&&H<360&&!activeGuideFrame&&isAtOpeningPose(),forward=openingTurn<.38&&openingDistance<6;
  if(p.id==='yorkalley'&&!p.npc){x=W*(portrait?(forward?.50:.26):short?.28:.5);y=H*(portrait?(forward?.43:.34):short?.32:.40);}
  // Existing left and right destinations have a clear reachable marker below the new signs.
  if(forward){
    if(p.id==='shopping'){x=W*(portrait?.25:.28);y=H*(portrait?.56:.55);}
    if(p.id==='restaurant'){x=W*(portrait?.75:.72);y=H*(portrait?.56:.55);}
  }
  if(p.id==='christmas'){x=W*(portrait?.25:short?.28:.30);y=H*(portrait?(forward?.72:.58):short?.77:.59);}
  if(p.id==='yorkalley'&&p.npc){x=W*(portrait?.76:short?.73:.70);y=H*(portrait?(forward?.70:.49):short?.76:.59);}
  if(short&&p.id==='shopping'&&!forward){x=W*.42;y=H*.58;}
 }
 if(currentScene==='shopping'){
  if(p.id==='shopping'&&!p.npc){x=W*(portrait?.24:.32);y=H*(portrait?.40:.43);}
  if(p.id==='shopping'&&p.npc){
   x=W*(portrait?.76:.72);y=H*(portrait?.60:.45);
   // At the original portrait approach the low card intersects the tool row
   // on 375x667, and hides the display on taller phones. Keep it above the
   // counter alongside the existing lesson, without changing roaming labels.
   if(portrait&&openingTurn<.30&&openingDistance<2&&!activeGuideFrame)y=H*.40;
  }
  if(p.id==='fc4'){x=W*(portrait?.28:.45);y=H*(portrait?.55:.64);}
 }
 if(currentScene==='yorkmarket'){
  if(p.english==='York Minster'){x=W*.5;y=H*(portrait?.34:.36);}
  if(p.id==='yorkmarket'&&p.npc){x=W*(portrait?.76:.73);y=H*(portrait?.49:.58);}
  if(p.english==='Shambles Market'){x=W*(portrait?.23:H<360?.33:.30);y=H*(portrait?.50:H<360?.57:.57);}
 }
 if(currentScene==='restaurant'){
  if(p.id==='restaurant'&&!p.npc){x=W*(portrait?.24:.32);y=H*(portrait?.37:.40);}
  if(p.id==='restaurant'&&p.npc){x=W*(portrait?.76:.72);y=H*(portrait?.44:.60);}
 }
}
// In the opening framing, move the existing labels off the subject itself.
if(pictureFocus&&compactLayout){
 if(currentScene==='gallery'){
   if(p.id==='gallery'){x=W*(isPortrait()?(p.english==='Turner study'?.76:.24):(p.english==='Turner study'?.74:.32));y=H*(isPortrait()?.57:.56);}
   if(p.id==='painting'){x=W*(isPortrait()?.20:.26);y=H*(isPortrait()?.35:.38);}
 }
 if(currentScene==='landmarks'){
   if(p.id==='landmarks'){x=W*(isPortrait()?.7:.67);y=H*(isPortrait()?.56:.47);}
   if(p.id==='bigben'){x=W*(isPortrait()?.19:.30);y=H*(isPortrait()?.34:.37);}
 }
 if(currentScene==='towerbridge'){
   if(p.id==='towerbridge'){x=W*(isPortrait()?.5:.68);y=H*(isPortrait()?.55:.45);}
   if(p.id==='tower-bridge'){x=W*(isPortrait()?.5:.32);y=H*(isPortrait()?.34:.40);}
 }
}
let airportSize=p.id==='hotel-lift'?[48,24]:p.id==='hotel-breakfast'?[64,24]:p.id==='tavern-menu'?[51,24]:null;
if(currentScene==='gallery'&&pictureFocus&&compactLayout&&!activeGuideFrame&&p.id==='gallery'&&!isTurnerView()){
 const hw=80,hh=31,prefer=[W*(p.english==='Turner study'?.75:.25),H*(isPortrait()?.47:.48)];
 const fits=(xx,yy)=>xx-hw>=3&&xx+hw<=W-3&&yy>=50&&yy<=H-60&&!blocked.some(r=>xx+hw>r[0]-4&&xx-hw<r[2]+4&&yy+hh>r[1]-4&&yy-hh<r[3]+4)&&!placed.some(q=>Math.abs(q[0]-xx)<145&&Math.abs(q[1]-yy)<55);
 const xs=[prefer[0],W*.25,W*.5,W*.75],ys=[prefer[1],H*.37,H*.40,H*.51,H*.58,H*.66,H*.70];
 for(const r of blocked){xs.push(r[0]-hw-5,r[2]+hw+5);ys.push(r[1]-hh-5,r[3]+hh+5)}
 let best=null,cost=Infinity;for(const xx of xs)for(const yy of ys){if(!fits(xx,yy))continue;const d=(xx-prefer[0])**2+(yy-prefer[1])**2;if(d<cost){cost=d;best=[xx,yy]}}
 if(best){[x,y]=best;airportSize=[hw,hh];}
}

// Keep the existing painting vocabulary accessible on the opening and near
// manual viewpoints in a short landscape gallery. Only place the real anchor
// while it projects into view, and never overlap controls or mandatory lessons.
if(currentScene==='gallery'&&p.id==='painting'&&compactLayout&&!isPortrait()&&H<360&&
 !activeGuideFrame&&Math.abs(cam.yaw)<.30&&Math.hypot(cam.x-p.x,cam.z-p.z)<25){
 const raw=project(v);
 if(raw[0]>0&&raw[0]<W&&raw[1]>0&&raw[1]<H){
  const hw=68,hh=24,sepX=145,sepY=55;
  const ok=(xx,yy)=>xx-hw>=3&&xx+hw<=W-3&&yy>=50&&yy<=H-60&&
   !blocked.some(r=>xx+hw>r[0]-4&&xx-hw<r[2]+4&&yy+hh>r[1]-4&&yy-hh<r[3]+4)&&
   !placed.some(q=>Math.abs(q[0]-xx)<sepX&&Math.abs(q[1]-yy)<sepY);
  const xs=[x,raw[0],W*.22,W*.29,W*.37,W*.45,W*.55,W*.64],ys=[y,raw[1],H*.32,H*.39,H*.46,H*.65];
  for(const r of blocked){xs.push(r[0]-hw-5,r[2]+hw+5);ys.push(r[1]-hh-5,r[3]+hh+5)}
  for(const q of placed){xs.push(q[0]-sepX-1,q[0]+sepX+1);ys.push(q[1]-sepY-1,q[1]+sepY+1)}
  let best=null,cost=Infinity;
  for(const xx of xs)for(const yy of ys){
   if(Math.abs(xx-raw[0])>W*.42||Math.abs(yy-raw[1])>H*.44||!ok(xx,yy))continue;
   const score=(xx-x)**2+(yy-y)**2;
   if(score<cost){best=[xx,yy];cost=score}
  }
  if(best){[x,y]=best;airportSize=[hw,hh];}
 }
}
if((railShort&&['rail','magicplatform','timetable','luggage'].includes(p.id))||(collegeShort&&['cambridgecollege','apple-tree','camnewton'].includes(p.id))){
 const hw=66,hh=25,sepX=136,sepY=48;
 const a=collegeShort?(p.english==='Great Gate'?[W*.46,H*.41]:p.npc?[W*.73,H*.46]:p.id==='camnewton'?[W*.69,H*.65]:[W*.48,H*.65]):railNarrow?(p.english==='King’s Cross'?[W*.25,H*.32]:p.npc?[W*.25,H*.49]:p.english==='Magic platform'?[W*.75,H*.49]:p.id==='timetable'?[W*.75,H*.32]:[W*.50,H*.66]):p.english==='King’s Cross'?[W*.49,H*.40]:p.npc?[W*.29,H*.42]:p.english==='Magic platform'?[W*.76,H*.47]:p.id==='timetable'?[W*.48,H*.67]:[W*.72,H*.68];
 const xs=[a[0],W*.21,W*.32,W*.44,W*.56,W*.68,W*.77],ys=[a[1],H*.32,H*.42,H*.52,H*.64,H*.70];
 for(const r of blocked){xs.push(r[0]-hw-5,r[2]+hw+5);ys.push(r[1]-hh-5,r[3]+hh+5)}
 for(const q of placed){xs.push(q[0]-sepX,q[0]+sepX);ys.push(q[1]-sepY,q[1]+sepY)}
 const ok=(xx,yy)=>xx-hw>=3&&xx+hw<=W-3&&yy>=50&&yy<=H-60&&!blocked.some(r=>xx+hw>r[0]-4&&xx-hw<r[2]+4&&yy+hh>r[1]-4&&yy-hh<r[3]+4)&&!placed.some(q=>Math.abs(q[0]-xx)<sepX&&Math.abs(q[1]-yy)<sepY);
 let best=null,cost=Infinity;for(const xx of xs)for(const yy of ys){if(!ok(xx,yy))continue;const c=(xx-a[0])**2+(yy-a[1])**2;if(c<cost){cost=c;best=[xx,yy]}}
 if(!best){el.style.display='none';return;}[x,y]=best;airportSize=[hw,hh];
}

if(ordinaryAirport&&(p.id==='immigration'||p.id==='fc1')){
 // Measured CSS card bounds, with padding for font rounding. Candidate
 // positions are derived from the visible controls and protected geometry;
 // choose the nearest safe position, not arbitrary screen-edge pinning.
 const hw=p.npc?74:p.id==='fc1'&&H<300?56:p.english==='Merry Christmas!'?70:74;
 const hh=p.npc?32:(isPortrait()?23:27);
 const intersects=(r,xx,yy,pad)=>xx+hw>r[0]-pad&&xx-hw<r[2]+pad&&yy+hh>r[1]-pad&&yy-hh<r[3]+pad;
 const ok=(xx,yy)=>xx-hw>=3&&xx+hw<=W-3&&yy>=50&&yy<=H-60&&
  !blocked.some(r=>intersects(r,xx,yy,4))&&!airportProtected.some(r=>intersects(r,xx,yy,2))&&
  !placed.some(q=>Math.abs(q[0]-xx)<145&&Math.abs(q[1]-yy)<55);
 if(!ok(x,y)){
  const xs=[x,W*.23,W*.30,W*.50,W*.70,W*.77],ys=[y,H*.27,H*.36,H*.45,H*.54,H*.63,H*.72];
  for(const r of blocked){xs.push(r[0]-hw-4,r[2]+hw+4);ys.push(r[1]-hh-4,r[3]+hh+4);}
  for(const r of airportProtected){xs.push(r[0]-hw-2,r[2]+hw+2);ys.push(r[1]-hh-2,r[3]+hh+2);}
  for(const q of placed){xs.push(q[0]-145,q[0]+145);ys.push(q[1]-55,q[1]+55);}
  let best=null,score=Infinity;
  for(const xx of xs)for(const yy of ys){
   if(Math.abs(xx-x)>W*.5||Math.abs(yy-y)>H*.5||!ok(xx,yy))continue;
   const d=(xx-x)**2+(yy-y)**2;if(d<score){best=[xx,yy];score=d;}
  }
  if(!best){el.style.display='none';return;}
  [x,y]=best;
 }
 airportSize=[hw,hh];
}
// Restore the existing Christmas Broadcast marker on compact landscape.
// Use the same control and marker clearance predicates as the final layout,
// only at the untouched opening camera, with the other two targets placed first.
if(coastalFocus&&compactLayout&&!isPortrait()&&currentScene==='windsor'&&!activeGuideFrame&&isAtOpeningPose()&&(p.english==='Christmas Broadcast'||H<300&&['Windsor Castle','St George’s Chapel'].includes(p.english))){
 const hw=windsorShort?68:80,hh=windsorShort?27:31,sepX=windsorShort?136:154,sepY=windsorShort?48:70;if(windsorShort)airportSize=[hw,hh];
 const ok=(xx,yy)=>xx-hw>=3&&xx+hw<=W-3&&yy>=50&&yy<=H-60&&
  !blocked.some(r=>xx+hw>r[0]-4&&xx-hw<r[2]+4&&yy+hh>r[1]-4&&yy-hh<r[3]+4)&&
  !placed.some(q=>Math.abs(q[0]-xx)<sepX&&Math.abs(q[1]-yy)<sepY);
 if(shortWindsorPlan?.has(p.english)){[x,y]=shortWindsorPlan.get(p.english);}
 else if(!ok(x,y)){
  const xs=[x,W*.32,W*.44,W*.5,W*.56,W*.64],ys=[y,H*.40,H*.48,H*.55,H*.62,H*.69];
  for(const r of blocked){xs.push(r[0]-hw-4,r[2]+hw+4);ys.push(r[1]-hh-4,r[3]+hh+4);}
  for(const q of placed){xs.push(q[0]-sepX,q[0]+sepX);ys.push(q[1]-sepY,q[1]+sepY);}
  let best=null,score=Infinity;
  for(const xx of xs)for(const yy of ys){if(Math.abs(xx-x)>W*.38||Math.abs(yy-y)>H*.45||!ok(xx,yy))continue;const d=(xx-x)**2+(yy-y)**2;if(d<score){best=[xx,yy];score=d}}
  if(best)[x,y]=best;
 }
}
if(!pictureFocus&&guidePose&&p.english==='Big Ben'&&currentScene==='landmarks'){x=clamp(x+73,68,W-72);y-=22}
// Keep the actual clock dial readable during manual pan/zoom as well as the
// authored opening shot. Relocate its word only when it covers the dial.
if(currentScene==='landmarks'&&p.id==='bigben'&&p.isWord&&x>=30&&x<=W-30&&y>=50&&y<=H-60){
 const vs=[[898.84,12.52,-10.85],[901.16,12.52,-10.85],[898.84,14.84,-10.85],[901.16,14.84,-10.85]].map(view);
 const rects=astraReady()?astraClockRects():vs.every(v=>v[2]>1.5)?[(()=>{const xy=vs.map(project);return [Math.min(...xy.map(q=>q[0])),Math.min(...xy.map(q=>q[1])),Math.max(...xy.map(q=>q[0])),Math.max(...xy.map(q=>q[1]))]})()]:[];
 if(rects.length){
  const dial=[Math.min(...rects.map(r=>r[0])),Math.min(...rects.map(r=>r[1])),Math.max(...rects.map(r=>r[2])),Math.max(...rects.map(r=>r[3]))];
  const hw=focused?68:58,hh=focused?24:22;
  const intersects=(r,xx,yy,pad)=>xx+hw>r[0]-pad&&xx-hw<r[2]+pad&&yy+hh>r[1]-pad&&yy-hh<r[3]+pad;
  if(dial[2]>0&&dial[0]<W&&dial[3]>0&&dial[1]<H&&intersects(dial,x,y,5)){
   const minY=compactLayout?50:85,maxY=compactLayout?H-60:H-155,sepX=focused?110:95,sepY=focused?55:45;
   let guideRect=null;
   const ok=(xx,yy)=>xx-hw>=3&&xx+hw<=W-3&&yy>=minY&&yy<=maxY&&!intersects(dial,xx,yy,5)&&!blocked.some(r=>intersects(r,xx,yy,4))&&(!guideRect||!intersects(guideRect,xx,yy,0))&&!placed.some(q=>Math.abs(q[0]-xx)<sepX&&Math.abs(q[1]-yy)<sepY);
   const xs=[x,dial[0]-hw-6,dial[2]+hw+6,W*.22,W*.5,W*.78],ys=[y,dial[1]-hh-6,dial[3]+hh+6,H*.3,H*.45,H*.6];
   if(guidePose){const gv=view([guidePose.x,1.55,guidePose.z]);if(gv[2]>.3){const [gx,gy]=project(gv);guideRect=[gx-64-F*.30/gv[2],gy-25-F*.32/gv[2],gx+64+F*.30/gv[2],gy+25+F*.32/gv[2]]}}
   let best=null,cost=Infinity;for(const xx of xs)for(const yy of ys){if(!ok(xx,yy)||Math.abs(xx-x)>W*.40||Math.abs(yy-y)>H*.40)continue;const dd=(xx-x)**2+(yy-y)**2;if(dd<cost){best=[xx,yy];cost=dd}}
   if(best){[x,y]=best;airportSize=[hw,hh];}else {el.hidden=true;el.style.display='none';return;}
  }
 }
}
// Keep the nearby fountain vocabulary accessible on a short landscape view
// even when the ordinary projection lands under the navigation controls.
if(currentScene===null&&p.id==='fountain'&&compactLayout&&!isPortrait()&&!activeGuideFrame&&Math.hypot(cam.x,cam.z)<12&&x>0&&x<W&&y>0&&y<H){
 const hw=58,hh=23,original=[x,y];
 const fits=(xx,yy)=>xx-hw>=3&&xx+hw<=W-3&&yy>=50&&yy<=H-60&&
  !blocked.some(r=>xx+hw>r[0]-4&&xx-hw<r[2]+4&&yy+hh>r[1]-4&&yy-hh<r[3]+4)&&
  !placed.some(q=>Math.abs(q[0]-xx)<100&&Math.abs(q[1]-yy)<48);
 const xs=[x,x-84,x+84,x-130,x+130,W*.35,W*.50,W*.65],ys=[y,y-53,y+53,H*.38,H*.50,H*.62];
 let best=null,cost=Infinity;
 for(const xx of xs)for(const yy of ys){
  if(Math.abs(xx-x)>W*.35||Math.abs(yy-y)>H*.38||!fits(xx,yy))continue;
  const dd=(xx-original[0])**2+(yy-original[1])**2;if(dd<cost){best=[xx,yy];cost=dd}
 }
 if(best){[x,y]=best;airportSize=[hw,hh];}
}
// A nearby phone box word can be crowded out by a distant museum task.
if(currentScene===null&&p.id==='phone'&&compactLayout&&!activeGuideFrame&&
 Math.hypot(cam.x-p.x,cam.z-p.z)<10&&x>0&&x<W&&y>0&&y<H){
 const hw=58,hh=23,original=[x,y],roof=view([-6,2.92,9]);
 const roofY=roof[2]>1.5?project(roof)[1]:y+20;
 const fits=(xx,yy)=>xx-hw>=3&&xx+hw<=W-3&&yy>=50&&yy<=H-60&&
 !blocked.some(r=>xx+hw>r[0]-4&&xx-hw<r[2]+4&&yy+hh>r[1]-4&&yy-hh<r[3]+4)&&
 !placed.some(q=>Math.abs(q[0]-xx)<105&&Math.abs(q[1]-yy)<52);
 const xs=[x,x-75,x+75,x-118,x+118,W*.34,W*.47],ys=[Math.min(y,roofY-29),y-48,y-88,y+42,H*.43,H*.56];
 let best=null,cost=Infinity;
 for(const xx of xs)for(const yy of ys){
  if(Math.abs(xx-x)>W*.36||Math.abs(yy-y)>H*.33||!fits(xx,yy))continue;
  const dd=(xx-original[0])**2+(yy-original[1])**2;if(dd<cost){best=[xx,yy];cost=dd}
 }
 if(best){[x,y]=best;airportSize=[hw,hh];}
}
// When learners approach the box office, retain its word/seat-practice entry.
 // Place the word beside the window rather than over the illuminated sign.
 if(currentScene==='theatre'&&p.id==='boxoffice'&&compactLayout&&!activeGuideFrame&&Math.abs(cam.yaw)<.3&&Math.abs(cam.x-1406)<1.6&&cam.z>-.1&&cam.z<5.5){
  const hw=58,hh=23,aimX=W*(isPortrait()?.73:.72),aimY=H*(isPortrait()?.32:.54);
  const ok=(xx,yy)=>xx-hw>=3&&xx+hw<=W-3&&yy>=50&&yy<=H-60&&
   !blocked.some(r=>xx+hw>r[0]-4&&xx-hw<r[2]+4&&yy+hh>r[1]-4&&yy-hh<r[3]+4)&&
   !placed.some(q=>Math.abs(q[0]-xx)<110&&Math.abs(q[1]-yy)<55);
  let best=null,score=Infinity;
  for(const xx of [aimX,W*.25,W*.36,W*.66,W*.5])for(const yy of [aimY,H*.29,H*.37,H*.47,H*.57,H*.66]){
   const dist=(xx-aimX)**2+(yy-aimY)**2;if(dist<score&&ok(xx,yy)){best=[xx,yy];score=dist}
  }
  if(best){[x,y]=best;airportSize=[hw,hh];}
 }
 // Theatre's physical illuminated lettering stays readable while panning.
// Move only visible existing markers, preserving their true 3D anchors.
if(currentScene==='theatre'&&gpu?.theatreActive&&compactLayout&&['theatre','boxoffice'].includes(p.id)&&x>0&&x<W&&y>0&&y<H){
 const hw=p.isWord?58:80,hh=p.isWord?23:31,sepX=p.isWord?105:145,sepY=55;
 const rect=(x0,x1,y0,y1,z)=>{let v=[[x0,y0,z],[x0,y1,z],[x1,y0,z],[x1,y1,z]].map(view);if(!v.every(q=>q[2]>.22))return null;let q=v.map(project),r=[Math.min(...q.map(a=>a[0])),Math.min(...q.map(a=>a[1])),Math.max(...q.map(a=>a[0])),Math.max(...q.map(a=>a[1]))];return r[0]<W&&r[2]>0&&r[1]<H&&r[3]>0?r:null};
 const signs=[rect(1396.75,1403.25,4.34,5.25,-4.82),rect(1396.92,1403.08,3.17,3.65,-4.81),rect(1405.06,1406.94,2.326,2.58,-2.67)].filter(Boolean);
 const touches=(r,xx,yy,pad)=>xx+hw>r[0]-pad&&xx-hw<r[2]+pad&&yy+hh>r[1]-pad&&yy-hh<r[3]+pad;
 const ok=(xx,yy,protect)=>xx-hw>=3&&xx+hw<=W-3&&yy>=50&&yy<=H-60&&!blocked.some(r=>touches(r,xx,yy,4))&&!placed.some(q=>Math.abs(q[0]-xx)<sepX&&Math.abs(q[1]-yy)<sepY)&&(!protect||!signs.some(r=>touches(r,xx,yy,3)));
 if(!ok(x,y,true)){
  const xs=[x,x-90,x+90,W*.25,W*.47,W*.72,W*.78],ys=[y,y-62,y+62,y-110,y+110,H*.30,H*.43,H*.55,H*.68];
  for(const r of [...blocked,...signs]){xs.push(r[0]-hw-5,r[2]+hw+5);ys.push(r[1]-hh-6,r[3]+hh+6)}
  let best=null,score=Infinity;
  for(const protect of [true,false]){
   for(let xx of xs)for(let yy of ys){if(Math.abs(xx-x)>W*.45||Math.abs(yy-y)>H*.42||!ok(xx,yy,protect))continue;let dd=(xx-x)**2+(yy-y)**2;if(dd<score){best=[xx,yy];score=dd}}
   if(best)break;
  }
  if(best){[x,y]=best;airportSize=[hw,hh]}
 }
}
// Preserve the existing airport railway lesson during close inspection.
// The real anchor is still in front of the traveller; keep the card off
// the three route labels and avoid the navigation controls.
if(currentScene==='airporttrain'&&p.id==='airporttrain'&&compactLayout&&isPortrait()&&!activeGuideFrame&&Math.abs(cam.yaw)<.30&&Math.abs(cam.x-1817)<2.6&&cam.z>8.4&&cam.z<16.4){
 const hw=76,hh=27,pp=view([1817,1.56,6.64]),bottom=pp[2]>.3?project(pp)[1]:H*.67;
 const ok=(xx,yy)=>xx-hw>=3&&xx+hw<=W-3&&yy>=50&&yy<=H-60&&
  !blocked.some(r=>xx+hw>r[0]-4&&xx-hw<r[2]+4&&yy+hh>r[1]-4&&yy-hh<r[3]+4)&&
  !placed.some(q=>Math.abs(q[0]-xx)<145&&Math.abs(q[1]-yy)<55);
 const xs=[W*.26,W*.50,W*.74],ys=[bottom+hh+8,H*.72,H*.66,H*.59,H*.28,H*.37,H*.46];
 for(const r of blocked){xs.push(r[0]-hw-5,r[2]+hw+5);ys.push(r[1]-hh-5,r[3]+hh+5)}
 let best=null,cost=Infinity;
 for(const xx of xs)for(const yy of ys){if(!ok(xx,yy))continue;const d=(xx-W*.26)**2+(yy-(bottom+hh+8))**2+(yy<bottom-8?4000:0);if(d<cost){best=[xx,yy];cost=d}}
 if(best){[x,y]=best;airportSize=[hw,hh];}
}
// Give the new notice marker only spare space; never sacrifice the original lesson or staff card.
if(currentScene==='emergency'&&p.id==='help-notice'&&compactLayout&&serviceFocus&&!activeGuideFrame){
 const hw=68,hh=24,p0=[x,y],fits=(xx,yy)=>xx-hw>=3&&xx+hw<=W-3&&yy>=50&&yy<=H-60&&!blocked.some(r=>xx+hw>r[0]-4&&xx-hw<r[2]+4&&yy+hh>r[1]-4&&yy-hh<r[3]+4)&&!placed.some(q=>Math.abs(q[0]-xx)<145&&Math.abs(q[1]-yy)<55);
 if(!fits(x,y)){const xs=[x,W*.25,W*.37,W*.50,W*.63,W*.75],ys=[y,H*.25,H*.33,H*.40,H*.48,H*.55,H*.63,H*.71];for(const r of blocked){xs.push(r[0]-hw-5,r[2]+hw+5);ys.push(r[1]-hh-5,r[3]+hh+5)}let best=null,cost=Infinity;for(const xx of xs)for(const yy of ys){if(!fits(xx,yy))continue;let dd=(xx-p0[0])**2+(yy-p0[1])**2;if(dd<cost){cost=dd;best=[xx,yy]}}if(best){[x,y]=best;airportSize=[hw,hh];}}
}
if(isWandView()&&p.english==='Choose your wand'){
 // Leave the original three trays and the shared DEMO price readable.
 const hw=78,hh=29;
 const rect=(x0,x1,y0,y1,z)=>{const v=[[x0,y0,z],[x0,y1,z],[x1,y0,z],[x1,y1,z]].map(view);if(!v.every(q=>q[2]>.22))return null;const q=v.map(project);return [Math.min(...q.map(a=>a[0])),Math.min(...q.map(a=>a[1])),Math.max(...q.map(a=>a[0])),Math.max(...q.map(a=>a[1]))]};
 const protectedRects=[rect(1297.70,1302.30,1.48,2.35,-1.47),rect(1298.45,1301.55,.94,1.22,-.99)].filter(Boolean);
 const touches=(r,xx,yy,pad)=>xx+hw>r[0]-pad&&xx-hw<r[2]+pad&&yy+hh>r[1]-pad&&yy-hh<r[3]+pad;
 const safe=(xx,yy)=>xx-hw>=3&&xx+hw<=W-3&&yy>=50&&yy<=H-(compactLayout?60:155)&&!blocked.some(r=>touches(r,xx,yy,4))&&!protectedRects.some(r=>touches(r,xx,yy,3));
 const aim=isPortrait()?[W*.5,H*.30]:[W*.24,H*.44];
 const xs=[aim[0],W*.24,W*.5,W*.76],ys=[aim[1],H*.24,H*.28,H*.35,H*.45,H*.58,H*.66];
 for(const r of [...blocked,...protectedRects]){xs.push(r[0]-hw-5,r[2]+hw+5);ys.push(r[1]-hh-5,r[3]+hh+5)}
 let best=null,cost=Infinity;for(const xx of xs)for(const yy of ys){if(!safe(xx,yy))continue;const dd=(xx-aim[0])**2+(yy-aim[1])**2;if(dd<cost){cost=dd;best=[xx,yy]}}
 if(best){[x,y]=best;airportSize=[hw,hh]}else{el.style.display='none';return;}
}
if(currentScene==='magicplatform'&&p.english==='Platform 9¾'&&!activeGuideFrame&&Math.abs(cam.yaw)<.33&&Math.abs(cam.x-2300)<2.2&&cam.z>2.2&&cam.z<8.2){
 // Keep both physical sign inscriptions and the trolley visible from the photo viewpoint.
 const hw=75,hh=27;
 const rect=(x0,x1,y0,y1,z)=>{const v=[[x0,y0,z],[x0,y1,z],[x1,y0,z],[x1,y1,z]].map(view);if(!v.every(q=>q[2]>.22))return null;const q=v.map(project);return [Math.min(...q.map(a=>a[0])),Math.min(...q.map(a=>a[1])),Math.max(...q.map(a=>a[0])),Math.max(...q.map(a=>a[1]))]};
 const protectedRects=[rect(2297.10,2302.90,3.29,4.15,-3.55),rect(2298.05,2301.95,2.76,3.11,-3.52),rect(2299.28,2300.72,.12,1.40,-1.57),rect(2303.05,2303.95,.10,2.08,-1.15)].filter(Boolean);
 const touches=(r,xx,yy,pad)=>xx+hw>r[0]-pad&&xx-hw<r[2]+pad&&yy+hh>r[1]-pad&&yy-hh<r[3]+pad;
 const safe=(xx,yy)=>xx-hw>=3&&xx+hw<=W-3&&yy>=50&&yy<=H-(compactLayout?60:155)&&!blocked.some(r=>touches(r,xx,yy,4))&&!protectedRects.some(r=>touches(r,xx,yy,3))&&!placed.some(q=>Math.abs(q[0]-xx)<145&&Math.abs(q[1]-yy)<55);
 const aim=isPortrait()?[W*.5,H*.48]:[W*.23,H*.47];
 const xs=[aim[0],W*.22,W*.5,W*.78],ys=[aim[1],H*.28,H*.38,H*.45,H*.55,H*.63];
 for(const r of [...blocked,...protectedRects]){xs.push(r[0]-hw-5,r[2]+hw+5);ys.push(r[1]-hh-5,r[3]+hh+5)}
 let best=null,cost=Infinity;for(const xx of xs)for(const yy of ys){if(!safe(xx,yy))continue;const dd=(xx-aim[0])**2+(yy-aim[1])**2;if(dd<cost){cost=dd;best=[xx,yy]}}
 if(best){[x,y]=best;airportSize=[hw,hh]}
}
if(['poetsausten','poetsshakespeare'].includes(currentScene)&&p.id===currentScene&&!activeGuideFrame&&Math.abs(cam.yaw)<.33&&Math.abs(cam.x-(currentScene==='poetsausten'?2490:2510))<2.5&&cam.z>-.5&&cam.z<7){
 // The existing Austen marker is an action on the memorial, not a replacement for the plaque.
 // Preserve its engraved-model lettering and the book when choosing a control-safe nearby position.
 const hw=currentScene==='poetsshakespeare'?46:70,hh=currentScene==='poetsshakespeare'?25:28;
 const rect=(x0,x1,y0,y1,z)=>{const v=[[x0,y0,z],[x0,y1,z],[x1,y0,z],[x1,y1,z]].map(view);if(!v.every(q=>q[2]>.22))return null;const q=v.map(project);return [Math.min(...q.map(a=>a[0])),Math.min(...q.map(a=>a[1])),Math.max(...q.map(a=>a[0])),Math.max(...q.map(a=>a[1]))]};
 const bx=currentScene==='poetsausten'?2490:2510;
 const protectedRects=[rect(bx-(bx===2490?2.75:2.85),bx+(bx===2490?2.75:2.85),bx===2490?1.72:1.62,bx===2490?4.16:4.28,-6.88),rect(bx-.83,bx+.83,bx===2490?.95:.9,1.83,-2.82)].filter(Boolean);
 const touches=(r,xx,yy,pad)=>xx+hw>r[0]-pad&&xx-hw<r[2]+pad&&yy+hh>r[1]-pad&&yy-hh<r[3]+pad;
 const fits=(xx,yy)=>xx-hw>=3&&xx+hw<=W-3&&yy>=Math.max(50,hh+3)&&yy<=H-(compactLayout?60:155)&&!blocked.some(r=>touches(r,xx,yy,4))&&!protectedRects.some(r=>touches(r,xx,yy,3))&&!placed.some(q=>Math.abs(q[0]-xx)<145&&Math.abs(q[1]-yy)<55);
 const aim=isPortrait()?[W*.75,H*.25]:[W*(currentScene==='poetsshakespeare'?.78:.23),H*.42];
 const xs=[aim[0],W*.25,W*.5,W*.75],ys=[aim[1],H*.24,H*.30,H*.38,H*.50,H*.60];
 for(const r of [...blocked,...protectedRects]){xs.push(r[0]-hw-5,r[2]+hw+5);ys.push(r[1]-hh-5,r[3]+hh+5)}
 let best=null,cost=Infinity;for(const xx of xs)for(const yy of ys){if(!fits(xx,yy))continue;const dd=(xx-aim[0])**2+(yy-aim[1])**2;if(dd<cost){cost=dd;best=[xx,yy]}}
 if(best){[x,y]=best;airportSize=[hw,hh]}else{el.style.display='none';return;}
}
if(isTurnerView()&&p.english==='Turner study'){
 // Keep the original model unobstructed in the authored near view.
 const hw=80,hh=31,at=project(view([400,1.70,-11.91])),target=turnerTall()?[W*.5,at[1]+42]:[W*.76,H*.65];
 if(compactLayout){
  const fits=(xx,yy)=>xx-hw>=3&&xx+hw<=W-3&&yy-hh>=53&&yy+hh<=H-61&&!blocked.some(r=>xx+hw>r[0]-4&&xx-hw<r[2]+4&&yy+hh>r[1]-4&&yy-hh<r[3]+4);
  const xs=[target[0],W*.23,W*.77],ys=[target[1],H*.72,H*.69,H*.22,H*.26,H*.32];
  for(const r of blocked){xs.push(r[0]-hw-5,r[2]+hw+5);ys.push(r[1]-hh-5,r[3]+hh+5)}
  let best=null,cost=Infinity;for(const xx of xs)for(const yy of ys){if(!fits(xx,yy))continue;const d=(xx-target[0])**2+(yy-target[1])**2;if(d<cost){cost=d;best=[xx,yy]}}
  if(best){[x,y]=best;airportSize=[hw,hh];}
 }else{x=target[0];y=Math.min(H-170,target[1]);}
}
if(bookPick&&isBookDisplayView()){
 const order=['book-london','book-poetry','book-map'].indexOf(p.id);
 // In the close view, preserve book covers and price lettering; put the matching targets in one aligned row.
 if(compactLayout){
  if(isPortrait()){x=W*(.18+.32*order);y=H*.34;}
  else if(H>=510){x=W*(.25+.25*order);y=H*.30;}
  else{x=W*.5+(order-1)*Math.max(114,W*.135);y=H*.65;}
  airportSize=[56,24];
 }else{y-=Math.min(82,H*.12);}
}
if(marketPick&&isMarketGiftView()){
 const order=['gift-bowl','gift-candle','gift-card'].indexOf(p.id);
 // Preserve original sign lettering below each item. On compact screens use a
 // nearby aligned row; keep all three targets distinct and outside controls.
 if(compactLayout){
  if(isPortrait()){x=W*(.18+.32*order);y=Math.min(y,H*.49);}
  else if(W>=760&&H<510){x=W*(.365+.135*order);y=H*.46;}
  else{x=W*(.27+.23*order);y=Math.max(y,H*.38);}
  airportSize=[46,24];
 }
}
// Heathrow baggage: keep the three existing interactions usable even at 320px,
 // with the newly legible flight/belt board reserved as a physical object.
if(currentScene==='baggage'&&compactLayout&&!activeGuideFrame&&openingTurn<.30&&openingDistance<2&&['baggage','carousel'].includes(p.id)){
 const portrait=isPortrait(),hw=p.isWord?68:78,hh=p.isWord?24:31;
 const va=view([1805.93,3.03,-3.505]),vb=view([1812.07,4.26,-3.505]);
 const board=va[2]>.22&&vb[2]>.22?[Math.min(project(va)[0],project(vb)[0])-3,Math.min(project(va)[1],project(vb)[1])-3,Math.max(project(va)[0],project(vb)[0])+3,Math.max(project(va)[1],project(vb)[1])+3]:null;
 const aim=portrait?(p.isWord?[W*.73,H*.55]:p.npc?[W*.25,H*.32]:[W*.74,H*.32]):(p.isWord?[W*.52,H*.66]:p.npc?[W*.33,H*.33]:[W*.73,H*.40]);
 const reserved=board?[...blocked,board]:blocked;
 const safe=(xx,yy)=>xx-hw>=3&&xx+hw<=W-3&&yy>=50&&yy<=H-60&&!reserved.some(r=>xx+hw>r[0]-4&&xx-hw<r[2]+4&&yy+hh>r[1]-4&&yy-hh<r[3]+4)&&!placed.some(q=>Math.abs(q[0]-xx)<(p.isWord?145:147)&&Math.abs(q[1]-yy)<58);
 const xs=[aim[0],W*.25,W*.75,W*.30,W*.70,W*.5,hw+5,W-hw-5],ys=[aim[1],H*.23,H*.28,H*.33,H*.39,H*.45,H*.51,H*.57,H*.63,H*.70];
 for(const r of reserved){xs.push(r[0]-hw-5,r[2]+hw+5);ys.push(r[1]-hh-5,r[3]+hh+5)}
 for(const q of placed){xs.push(q[0]-160,q[0]+160);ys.push(q[1]-59,q[1]+59)}
 let best=null,cost=Infinity;for(const xx of xs)for(const yy of ys){if(!safe(xx,yy))continue;let dd=(xx-aim[0])**2+(yy-aim[1])**2;if(dd<cost){cost=dd;best=[xx,yy]}}if(best){[x,y]=best;airportSize=[hw,hh]}else{el.style.display='none';return;}
}
// The airport directory marker must not cover the original rail lesson or controls.
// The existing viewpoint row must not crowd out the four opening room markers.
if(currentScene==='readingroom'&&compactLayout&&!isDomeView()&&!activeGuideFrame&&openingTurn<.30&&openingDistance<2&&['readingroom','bookshelf','dome'].includes(p.id)){
 const hw=p.isWord?58:76,hh=p.isWord?24:31,portrait=isPortrait();
 const aim=portrait?(p.id==='dome'?[W*.25,H*.33]:p.id==='bookshelf'?[W*.75,H*.33]:p.npc?[W*.75,H*.48]:[W*.25,H*.48]):(p.id==='dome'?[W*.29,H*.37]:p.id==='bookshelf'?[W*.70,H*.37]:p.npc?[W*.70,H*.58]:[W*.29,H*.58]);
 const safe=(xx,yy)=>xx-hw>=3&&xx+hw<=W-3&&yy>=50&&yy<=H-60&&!blocked.some(r=>xx+hw>r[0]-4&&xx-hw<r[2]+4&&yy+hh>r[1]-4&&yy-hh<r[3]+4)&&!placed.some(q=>Math.abs(q[0]-xx)<(p.isWord?108:145)&&Math.abs(q[1]-yy)<55);
 const xs=[aim[0],W*.25,W*.75,W*.26,W*.74,W*.50,hw+4,W-hw-4],ys=[aim[1],H*.26,H*.33,H*.39,H*.44,H*.48,H*.53,H*.58,H*.64];
 for(const r of blocked){xs.push(r[0]-hw-5,r[2]+hw+5);ys.push(r[1]-hh-5,r[3]+hh+5);}
 for(const q of placed){xs.push(q[0]-146,q[0]+146);ys.push(q[1]-56,q[1]+56);}
 let best=null,cost=Infinity;for(const xx of xs)for(const yy of ys){if(!safe(xx,yy))continue;const d=(xx-aim[0])**2+(yy-aim[1])**2;if(d<cost){best=[xx,yy];cost=d}}
 if(best){[x,y]=best;airportSize=[hw,hh];}else{el.style.display='none';return;}
}
// Keep all three original café entry points visible beside the new viewpoint control.
// Fit the existing two café task markers and the two existing words around
// UI controls. At 320px the projected sandwich marker previously disappeared.
if(currentScene==='speedys'&&compactLayout&&!activeGuideFrame&&openingTurn<.30&&openingDistance<2&&['speedys','menu','fc5'].includes(p.id)){
 const portrait=isPortrait(),hw=p.isWord?64:76,hh=p.isWord?24:31;
 const aim=portrait?(p.id==='menu'?[W*.24,H*.60]:p.id==='fc5'?[W*.75,H*.46]:p.npc?[W*.75,H*.36]:[W*.26,H*.40]):(p.id==='menu'?[W*.34,H*.63]:p.id==='fc5'?[W*.67,H*.63]:p.npc?[W*.32,H*.39]:[W*.78,H*.40]);
 const safe=(xx,yy)=>xx-hw>=3&&xx+hw<=W-3&&yy>=50&&yy<=H-60&&!blocked.some(r=>xx+hw>r[0]-4&&xx-hw<r[2]+4&&yy+hh>r[1]-4&&yy-hh<r[3]+4)&&!placed.some(q=>Math.abs(q[0]-xx)<(p.isWord?132:153)&&Math.abs(q[1]-yy)<58);
 const xs=[aim[0],W*.23,W*.77,W*.28,W*.72,W*.5,hw+5,W-hw-5],ys=[aim[1],H*.27,H*.32,H*.36,H*.41,H*.46,H*.52,H*.57,H*.62,H*.68,H*.73];
 for(const r of blocked){xs.push(r[0]-hw-5,r[2]+hw+5);ys.push(r[1]-hh-5,r[3]+hh+5)}
 for(const q of placed){xs.push(q[0]-154,q[0]+154);ys.push(q[1]-59,q[1]+59)}
 let best=null,cost=Infinity;for(const xx of xs)for(const yy of ys){if(!safe(xx,yy))continue;const d=(xx-aim[0])**2+(yy-aim[1])**2;if(d<cost){best=[xx,yy];cost=d}}
 if(best){[x,y]=best;airportSize=[hw,hh];}else{el.style.display='none';return;}
}
if(currentScene==='cafe'&&compactLayout&&!isCafeMenuView()&&!activeGuideFrame&&openingTurn<.30&&openingDistance<2&&['cafe','menu'].includes(p.id)){
 const portrait=isPortrait(),hw=p.isWord?45:63,hh=p.isWord?24:30;
 const aim=portrait?(p.isWord?[W*.22,H*.56]:p.npc?[W*.76,H*.38]:[W*.28,H*.38]):(p.isWord?[W*.58,H*.63]:p.npc?[W*.40,H*.42]:[W*.76,H*.43]);
 const safe=(xx,yy)=>xx-hw>=3&&xx+hw<=W-3&&yy-hh>=48&&yy+hh<=H-42&&!blocked.some(r=>xx+hw>r[0]-4&&xx-hw<r[2]+4&&yy+hh>r[1]-4&&yy-hh<r[3]+4)&&!placed.some(q=>Math.abs(q[0]-xx)<(p.isWord?103:130)&&Math.abs(q[1]-yy)<54);
 const xs=[aim[0],W*.22,W*.78,W*.3,W*.7,W*.5,hw+5,W-hw-5],ys=[aim[1],H*.25,H*.32,H*.39,H*.46,H*.53,H*.59,H*.64,H*.70];
 for(const r of blocked){xs.push(r[0]-hw-5,r[2]+hw+5);ys.push(r[1]-hh-5,r[3]+hh+5);}
 for(const q of placed){xs.push(q[0]-135,q[0]+135);ys.push(q[1]-56,q[1]+56);}
 let best=null,cost=Infinity;for(const xx of xs)for(const yy of ys){if(safe(xx,yy)){const d=(xx-aim[0])**2+(yy-aim[1])**2;if(d<cost){best=[xx,yy];cost=d}}}
 if(best){[x,y]=best;airportSize=[hw,hh];}else{el.style.display='none';return;}
}
if(isCafeMenuView()&&p.id==='menu'){
 const hw=46,hh=23,px=W*(isPortrait()?.19:.28),py=H*.42;
 const v1=view([cafeBoardX-.51,.19,cafeBoardZ+.09]),v2=view([cafeBoardX+.51,1.54,cafeBoardZ+.09]);
 const pp=[project(v1),project(v2)],board=[Math.min(pp[0][0],pp[1][0])-10,Math.min(pp[0][1],pp[1][1])-10,Math.max(pp[0][0],pp[1][0])+10,Math.max(pp[0][1],pp[1][1])+10];
 const safe=(xx,yy)=>xx-hw>=3&&xx+hw<=W-3&&yy-hh>=42&&yy+hh<=H-44&&![...blocked,board].some(r=>xx+hw>r[0]-3&&xx-hw<r[2]+3&&yy+hh>r[1]-3&&yy-hh<r[3]+3);
 const xs=[px,W*.19,W*.81,W*.28,W*.72,hw+5,W-hw-5],ys=[py,H*.25,H*.31,H*.40,H*.52,H*.62,H*.73];for(const r of blocked){xs.push(r[0]-hw-4,r[2]+hw+4);ys.push(r[1]-hh-4,r[3]+hh+4);}
 let best=null,cost=Infinity;for(let xx of xs)for(let yy of ys){if(safe(xx,yy)){let d=(xx-px)**2+(yy-py)**2;if(d<cost){best=[xx,yy];cost=d}}}
 if(best){[x,y]=best;airportSize=[hw,hh];}else{el.style.display='none';return;}
}
if(isDomeView()&&p.id==='dome'){
 const hw=58,hh=24,ax=W*(isPortrait()?.24:.23),ay=H*(isPortrait()?.61:.58);
 const mid=view([1600,laylightY,0]),pr=mid[2]>.2?project(mid):null,protect=pr?[pr[0]-F*2.45/mid[2],pr[1]-F*2.45/mid[2],pr[0]+F*2.45/mid[2],pr[1]+F*2.45/mid[2]]:null;
 const unblocked=(xx,yy)=>xx-hw>=3&&xx+hw<=W-3&&yy>=85&&yy<=H-(compactLayout?60:155)&&![...blocked,...(protect?[protect]:[])].some(r=>xx+hw>r[0]-4&&xx-hw<r[2]+4&&yy+hh>r[1]-4&&yy-hh<r[3]+4);
 const xs=[ax,W*.24,W*.76,W*.50],ys=[ay,H*.40,H*.52,H*.65,H*.72,H*.78];for(const r of blocked){xs.push(r[0]-hw-5,r[2]+hw+5);ys.push(r[1]-hh-5,r[3]+hh+5);}
 let chosen=null,best=Infinity;for(const xx of xs)for(const yy of ys){if(!unblocked(xx,yy))continue;const cost=(xx-ax)**2+(yy-ay)**2;if(cost<best){best=cost;chosen=[xx,yy]}}
 if(chosen){[x,y]=chosen;airportSize=[hw,hh];}else{el.style.display='none';return;}
}
if(currentScene==='airporttrain'&&p.id==='rail-directory'&&compactLayout&&!activeGuideFrame&&Math.abs(cam.yaw)<.3&&openingDistance<5){
 const hw=68,hh=24,ax=W*(isPortrait()?.5:.50),ay=H*(isPortrait()?.56:.56),fits=(xx,yy)=>xx-hw>=3&&xx+hw<=W-3&&yy>=50&&yy<=H-60&&!blocked.some(r=>xx+hw>r[0]-4&&xx-hw<r[2]+4&&yy+hh>r[1]-4&&yy-hh<r[3]+4)&&!placed.some(q=>Math.abs(q[0]-xx)<145&&Math.abs(q[1]-yy)<55);
 const xs=[ax,W*.25,W*.38,W*.63,W*.75],ys=[ay,H*.3,H*.4,H*.48,H*.63,H*.71];for(const r of blocked){xs.push(r[0]-hw-5,r[2]+hw+5);ys.push(r[1]-hh-5,r[3]+hh+5)}let best=null,cost=Infinity;for(const xx of xs)for(const yy of ys){if(!fits(xx,yy))continue;let d=(xx-ax)**2+(yy-ay)**2;if(d<cost){cost=d;best=[xx,yy]}}if(best){[x,y]=best;airportSize=[hw,hh];}
}
if(p.id==='hotel-breakfast'&&currentScene==='hotellobby'&&compactLayout&&!activeGuideFrame&&Math.abs(cam.yaw)<.3&&openingDistance<2){
 const hw=64,hh=24,ax=x,ay=y;
 const fits=(xx,yy)=>xx-hw>=3&&xx+hw<=W-3&&yy>=50&&yy<=H-60&&!blocked.some(r=>xx+hw>r[0]-4&&xx-hw<r[2]+4&&yy+hh>r[1]-4&&yy-hh<r[3]+4)&&!placed.some(q=>Math.abs(q[0]-xx)<125&&Math.abs(q[1]-yy)<55);
 if(!fits(x,y)){let best=null,cost=Infinity;for(const xx of [ax,W*.20,W*.24,W*.33,W*.45])for(const yy of [ay,H*.38,H*.48,H*.55,H*.61,H*.68,H*.72]){if(!fits(xx,yy))continue;const dd=(xx-ax)**2+(yy-ay)**2;if(dd<cost){cost=dd;best=[xx,yy]}}if(best)[x,y]=best;}
}
if(p.id==='tavern-menu'&&currentScene==='restaurant'&&compactLayout&&!activeGuideFrame&&openingTurn<.30&&openingDistance<3){
 const hw=51,hh=24,ax=x,ay=y;
 const fits=(xx,yy)=>xx-hw>=3&&xx+hw<=W-3&&yy>=50&&yy<=H-60&&!blocked.some(r=>xx+hw>r[0]-4&&xx-hw<r[2]+4&&yy+hh>r[1]-4&&yy-hh<r[3]+4)&&!placed.some(q=>Math.abs(q[0]-xx)<110&&Math.abs(q[1]-yy)<50);
 if(!fits(x,y)){let best=null,cost=Infinity;for(const xx of [ax,W*.21,W*.28,W*.37,W*.45])for(const yy of [ay,H*.40,H*.48,H*.55,H*.63,H*.68,H*.72]){if(!fits(xx,yy))continue;const dd=(xx-ax)**2+(yy-ay)**2;if(dd<cost){cost=dd;best=[xx,yy]}}if(best)[x,y]=best;}
}
if(p.id==='camera'&&currentScene==='towerbridge'&&compactLayout&&!activeGuideFrame&&Math.abs(cam.yaw)<.30&&openingDistance<2.5){
 const hw=48,hh=24,ax=x,ay=y-45,portrait=isPortrait();
 const lower=project(view([1000,1.27,11.94])),upper=project(view([1000,1.82,11.94]));
 const protect=[Math.min(lower[0],upper[0])-F*.30/v[2]-8,Math.min(lower[1],upper[1])-8,Math.max(lower[0],upper[0])+F*.30/v[2]+8,Math.max(lower[1],upper[1])+8];
 const fits=(xx,yy)=>xx-hw>=3&&xx+hw<=W-3&&yy>=50&&yy<=H-60&&![...blocked,protect].some(r=>xx+hw>r[0]-4&&xx-hw<r[2]+4&&yy+hh>r[1]-4&&yy-hh<r[3]+4)&&!placed.some(q=>Math.abs(q[0]-xx)<145&&Math.abs(q[1]-yy)<55);
 const xs=[ax,W*.20,W*.78,W*.5,W*.27,W*.72,hw+5,W-hw-5],ys=[ay,H*.31,H*.39,H*.47,H*.55,H*.62,H*.69,H*.74];
 for(const r of [...blocked,protect]){xs.push(r[0]-hw-5,r[2]+hw+5);ys.push(r[1]-hh-5,r[3]+hh+5)}
 let best=null,cost=Infinity;for(const xx of xs)for(const yy of ys){if(!fits(xx,yy))continue;let dd=(xx-ax)**2+(yy-ay)**2;if(dd<cost){cost=dd;best=[xx,yy]}}if(best){[x,y]=best;airportSize=[hw,hh]}
}
if(p.id==='hotel-lift'&&currentScene==='hotellobby'&&compactLayout&&!activeGuideFrame&&Math.abs(cam.yaw)<.3&&openingDistance<2){
 const hw=48,hh=24,ax=x,ay=y;
 const fits=(xx,yy)=>xx-hw>=3&&xx+hw<=W-3&&yy>=50&&yy<=H-60&&!blocked.some(r=>xx+hw>r[0]-4&&xx-hw<r[2]+4&&yy+hh>r[1]-4&&yy-hh<r[3]+4)&&!placed.some(q=>Math.abs(q[0]-xx)<105&&Math.abs(q[1]-yy)<48);
 if(!fits(x,y)){let best=null,cost=Infinity;for(const xx of [ax,W*.64,W*.72,W*.80])for(const yy of [ay,H*.48,H*.56,H*.62,H*.67,H*.72]){if(!fits(xx,yy))continue;const dd=(xx-ax)**2+(yy-ay)**2;if(dd<cost){cost=dd;best=[xx,yy]}}if(best)[x,y]=best;}
}
if(x<30||x>W-30||y<50||y>H-60||(!started)){el.style.display='none';return}if(compactLayout){const hw=airportSize?.[0]??(focused?(p.isWord?68:80):(p.isWord?58:76)),hh=airportSize?.[1]??(focused?(p.isWord?24:31):(p.isWord?18:25));if(x-hw<3||x+hw>W-3||blocked.some(r=>x+hw>r[0]-4&&x-hw<r[2]+4&&y+hh>r[1]-4&&y-hh<r[3]+4)){el.style.display='none';return}}else if(y<85||y>H-155){el.style.display='none';return}if(guidePose){const gv=view([guidePose.x,1.55,guidePose.z]);if(gv[2]>.3){const [gx,gy]=project(gv);if(Math.abs(x-gx)<64+F*.30/gv[2]&&Math.abs(y-gy)<25+F*.32/gv[2]){el.style.display='none';return}}}if(compactLayout){if(placed.some(q=>Math.abs(q[0]-x)<(bookPick?108:windsorShort||railShort||collegeShort?136:focused?(cultureFocus&&p.isWord?108:145):(p.isWord?95:110))&&Math.abs(q[1]-y)<(windsorShort||railShort||collegeShort?48:focused?55:45))){el.style.display='none';return}placed.push([x,y]);}el.hidden=false;el.style.display='flex';el.style.left=x+'px';el.style.top=y+'px';el.style.zIndex=p.isWord?1:p.npc?3:2;});document.querySelector('#compass').style.transform='rotate('+(-cam.yaw*180/Math.PI)+'deg)';}
function isPortrait(){return W<650&&H>W*1.25}
function lens(){F=(isPortrait()?Math.min(H*.84,W*1.42):Math.min(H*.89,W*.90))*zoom;dirty=true}
let qualityMode='auto',renderScale=1,renderSamples=[],frameProbe=null,slowFrames=0,frameCount=0,autoIdleSince=null;
function cancelBenchmark(){if(!frameProbe)return false;const b=frameProbe;frameProbe=null;b.resolve(null);return true;}
function frameMode(){return isPortrait()?'portrait':W<951&&H<510?'compact-landscape':'wide'}
function defaultSceneZoom(id){return id==='rail'&&isPortrait()?.90:id==='punting'&&isPortrait()?.84:id==='hotellobby'&&isPortrait()?.80:id==='camriver'&&isPortrait()?.84:id==='windsor'&&isPortrait()?.76:id==='hiking'&&isPortrait()?.78:id==='museum'&&!isPortrait()?1.24:!isPortrait()&&W<951&&H<510&&['landmarks','towerbridge'].includes(id)?.83:1}
function rememberOpeningPose(id,p){openingPose={id,mode:frameMode(),x:p[0],z:p[1],yaw:p[2],pitch:p[3],eye:p[4],zoom:defaultSceneZoom(id)}}
function isAtOpeningPose(){
 const p=openingPose;if(!p||p.id!==currentScene||Math.abs(zoom-p.zoom)>.001)return false;
 const v=dest||cam,eye=dest?dest.eye:cam.y;
 return Math.hypot(v.x-p.x,v.z-p.z)<.20&&Math.abs(Math.atan2(Math.sin(v.yaw-p.yaw),Math.cos(v.yaw-p.yaw)))<.04&&Math.abs(v.pitch-p.pitch)<.035&&Math.abs(eye-p.eye)<.12;
}
function resize(){let b=canvas.getBoundingClientRect(),oldW=W,oldH=H,oldDpr=dpr;const atOpening=started&&currentScene&&isAtOpeningPose(),atGuide=started&&isAtGuideFrame(),wasTurnerTall=turnerTall(),atCafe=started&&isCafeMenuView()&&Math.abs(cam.x-cafeBoardX)<.025&&Math.abs(cam.z+5.34)<.025&&Math.abs(cam.pitch-cafeMenuPose().pitch)<.025&&Math.abs(zoom-cafeMenuPose().zoom)<.015,atTurner=started&&isTurnerView()&&Math.abs(cam.pitch-(wasTurnerTall?.16:0))<.025&&Math.abs(cam.yaw)<.025;W=b.width;H=b.height;
 // A real change to the layout's opening framing adapts only an untouched opening camera.
 // A short narrow window (e.g. keyboard/toolbars) and manual walks/zoom keep the learner's view.
 if(started&&currentScene&&oldW>0&&Math.abs(W-oldW)>100)clearManualInput();
 if(atCafe&&oldW>0&&(oldW!==W||oldH!==H)){const {zoom:z,...pose}=cafeMenuPose();Object.assign(cam,pose);zoom=z;dest=null;}if(atTurner&&oldW>0&&wasTurnerTall!==turnerTall()){cam.pitch=turnerTall()?.16:0;dest=null;}if(clockObservation&&oldW>0&&(oldW!==W||oldH!==H)){setClockFace(clockObservation.side)}else if(atGuide&&activeGuideFrame.mode!==guideFrameMode()){
  const {id,point}=activeGuideFrame,v=guideView(point);activeGuideFrame={...v,id,point};applyGuideView(v,true);
 }else if(atOpening&&openingPose.mode!==frameMode()&&(isPortrait()||W>=650||(W>=510&&H>=510&&W!==oldW))){
  // A real width change into a medium, tall viewport is a wide opening,
  // not a narrow keyboard/toolbar collapse. Keep the direct-entry camera
  // consistent without resetting a user's manual walk, turn or zoom.
  const p=framing(currentScene);cam.x=p[0];cam.z=p[1];cam.yaw=p[2];cam.pitch=p[3];cam.y=p[4];dest=null;rememberOpeningPose(currentScene,p);zoom=openingPose.zoom;
 }
 let target=qualityMode==='smooth'?.95:qualityMode==='quality'?1.70:(isPortrait()?1.25:1.65)*renderScale;dpr=Math.max(.70,Math.min(devicePixelRatio||1,target));const w=Math.round(W*dpr),h=Math.round(H*dpr),changed=oldW!==W||oldH!==H||oldDpr!==dpr||canvas.width!==w||canvas.height!==h;if(canvas.width!==w)canvas.width=w;if(canvas.height!==h)canvas.height=h;lens();
 if(changed){cancelBenchmark();renderSamples=[];window.dispatchEvent(new Event('earth-performance-change'));}
}
function setQuality(mode){cancelBenchmark();qualityMode=['auto','smooth','quality'].includes(mode)?mode:'auto';renderScale=1;slowFrames=0;autoIdleSince=null;renderSamples=[];resize();window.dispatchEvent(new Event('earth-performance-change'));}
function benchmark(){return new Promise(resolve=>{if(frameProbe||document.hidden){resolve(null);return}frameProbe={start:performance.now(),count:0,total:0,resolve};dirty=true})}
function performanceStats(){return {mode:qualityMode,renderer:gpu?'WebGL':'Canvas fallback',pixelRatio:Number(dpr.toFixed(2)),resolution:canvas.width+'×'+canvas.height,mesh:gpu?.stats??null,renderMs:renderSamples.length?Math.round(renderSamples.reduce((a,b)=>a+b,0)/renderSamples.length*10)/10:null}}
new ResizeObserver(resize).observe(canvas);resize();
function canWalk(x,z){const c=Math.round(cam.x/100)*100,maxZ=c===2600?31:c===1900?24.0:21;
 // Some deliberately wide opening cameras are beyond the ordinary walking limit.
 // Permit only inward progress from those authored views, never walking farther
 // outside or sideways until the ordinary boundary has been re-entered.
 const entering=[600,2000,2200].includes(c)&&cam.z>maxZ&&z<cam.z&&x===cam.x;
 if(x<c-(c?21:27)||x>c+(c?21:27)||z<-11||(z>maxZ&&!entering))return false;if(c===0&&Math.hypot(x,z)<2.79)return false;/* Tube study platform: never walk past the yellow safety strip or through side walls. */if(c===100&&(x<85.62||x>114.38||z<-6.04||z>21.10))return false;if(c===1300&&(x<1288.30||x>1311.70||z<-9.89||z>12.63))return false;if(c===1800&&(x<1780.94||x>1820.36||z>20.26))return false;if(c===1100&&(x<1084.30||x>1115.70||z<-10.12||z>18.91))return false;if(c===2300&&(x<2286.64||x>2313.36||z<-3.48||z>18.65))return false;if(c===2500&&(x<2484.04||x>2515.96||z<-6.66||z>15.35))return false;if(c===2400&&(x<2383.99||x>2416.01||z<-5.21||z>12.53))return false;if(c===1900&&(z<9.6||Math.abs(x-c)>19))return false;if(c===600&&currentScene==='punting'){const onBank=x>=607.36&&x<=613.45&&z>=-3.10&&z<=21.0,onLanding=x>=601.84&&x<607.36&&z>=17.32&&z<=21.0;if(!onBank&&!onLanding)return false;}if(c===600&&currentScene==='camriver'&&(Math.abs(x-600)>.52||z<-4.3||z>8.35))return false;if(c===1500&&Math.abs(x-c)>1.75)return false;if(c===1600){
 const r=Math.hypot(x-c,z);if(r>9.05||r<2.09)return false;
 for(let i=0;i<8;i++){const a=i*Math.PI/4,dx=x-c-5.35*Math.cos(a),dz=z-5.35*Math.sin(a),u=dx*Math.cos(a)+dz*Math.sin(a),v=-dx*Math.sin(a)+dz*Math.cos(a);if(Math.abs(u)<1.30&&Math.abs(v)<.94)return false;
  // Chair back and seat extend tangent to the desk, without widening the
  // entire radial footprint or blocking the between-desk aisles.
  if(Math.abs(u)<.54&&Math.abs(v)<1.36)return false;}
 }if(c===2800&&(x<2792.50||x>2807.50||z<-7.45||z>7.42))return false;if(c===2700&&(x<2694.0||x>2706.0||z<-5.66||z>6.17))return false;if(c===1000&&z<10.8)return false;if(c===900&&z<5.7)return false;if(c===300&&Math.hypot(x-300,z+7)<4.84)return false;if(c===500&&[498,502].some(t=>Math.hypot(x-t,z)<.98))return false;if(c===400&&(Math.abs(x-c)>14.6||z>7))return false;if(c===700&&(Math.abs(x-c)>14.6||z<-9.7))return false;return !obstacles.some(a=>x>a[0]-.24&&x<a[1]+.24&&z>a[2]-.24&&z<a[3]+.24)}
function move(dt){if(dest){const d=dest;const p=1-Math.exp(-dt*5);cam.x=lerp(cam.x,d.x,p);cam.z=lerp(cam.z,d.z,p);cam.yaw+=Math.atan2(Math.sin(d.yaw-cam.yaw),Math.cos(d.yaw-cam.yaw))*p;cam.pitch=lerp(cam.pitch,d.pitch??.045,p);cam.y=lerp(cam.y,d.eye??2.15,p);dirty=true;if(Math.hypot(cam.x-d.x,cam.z-d.z)<.12&&Math.abs(Math.atan2(Math.sin(d.yaw-cam.yaw),Math.cos(d.yaw-cam.yaw)))<.03){cam.x=d.x;cam.z=d.z;cam.yaw=d.yaw;cam.pitch=d.pitch??.045;cam.y=d.eye??2.15;dest=null;}return}
if((moving.size||keys.size)&&movementBlocked()){clearManualInput();return;}let f=(moving.has('forward')||keys.has('w')||keys.has('arrowup')?1:0)-(moving.has('back')||keys.has('s')||keys.has('arrowdown')?1:0),r=(moving.has('right')||keys.has('d')||keys.has('arrowright')?1:0)-(moving.has('left')||keys.has('a')||keys.has('arrowleft')?1:0);if(!f&&!r)return;let speed=isPortrait()?3.3:5.1,mag=Math.hypot(f,r)||1;let dx=(Math.sin(cam.yaw)*f+Math.cos(cam.yaw)*r)*dt*speed/mag,dz=(-Math.cos(cam.yaw)*f+Math.sin(cam.yaw)*r)*dt*speed/mag;const ox=cam.x,oz=cam.z;if(canWalk(cam.x+dx,cam.z))cam.x+=dx;if(canWalk(cam.x,cam.z+dz))cam.z+=dz;
const eye=isPortrait()?2.05:2.35;
if(Math.round(cam.x/100)*100===1900){
 // Blend the panoramic viewing eye into walking height, not an instant drop;
 // if a safe boundary rejects motion, the viewpoint must remain stable.
 if(Math.hypot(cam.x-ox,cam.z-oz)>.0001){const u=clamp((cam.z-17.5)/5.2,0,1),pan=u*u*(3-2*u),target=lerp(eye,3.65,pan)+Math.sin(last*.010)*.018;cam.y=lerp(cam.y,target,1-Math.exp(-dt*7));dirty=true;}
}else if(Math.round(cam.x/100)*100===600&&currentScene==='camriver'){
 // Keep the established low seated river-observation eye while using the
 // direction controls; the edge of the authored observation lane is stable.
 if(Math.hypot(cam.x-ox,cam.z-oz)>.0001){cam.y=1.58+Math.sin(last*.010)*.008;dirty=true;}
}else if(Math.round(cam.x/100)*100===600&&currentScene==='punting'){
 if(Math.hypot(cam.x-ox,cam.z-oz)>.0001){const deck=cam.x<607.36?.32:.08;cam.y=lerp(cam.y,eye+deck+Math.sin(last*.010)*.018,1-Math.exp(-dt*7));dirty=true;}
}else{cam.y=eye+Math.sin(last*.010)*.018;dirty=true}}
let lastFestive=0;const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
function animate(t){if(document.hidden){cancelBenchmark();autoIdleSince=null;last=t;requestAnimationFrame(animate);return;}
 const movement=!!dest||moving.size>0||keys.size>0||guideWalking||pointers.size>0;
 // Recover the full auto detail after a genuine stationary interval; reset on
 // manual movement, hidden page or explicit performance probe. No timer redraw loop.
 if(movement||frameProbe||qualityMode!=='auto'||renderScale>=1)autoIdleSince=null;
 else if(autoIdleSince===null)autoIdleSince=t;
 else if(t-autoIdleSince>=1000){renderScale=1;slowFrames=0;autoIdleSince=null;resize();dirty=true;}

 const seasonal=started&&(currentScene==='hiking'||holidayWeather())&&[0,200,500,800,900,1000,1200,1400,1500,1700,1900,2000,2200].includes(Math.round(cam.x/100)*100);
 const interval=window.rowanSpeaking?42:guidePose?78:135;
 const effectTick=!reducedMotion.matches&&(seasonal||guidePose)&&t-lastFestive>interval;
 // Movement and external dirty flags (resize, scene switching, material
 // or marker changes) still trigger a full redraw.
 let frameInterval=t-last,dt=Math.min(.085,frameInterval/1000||0);last=t;moveRowan(dt);move(dt);if(frameProbe)dirty=true;
 const reuseGeometry=!!gpu&&!dirty&&!movement&&!guidePose&&effectTick;
 if(effectTick){dirty=true;lastFestive=t}
 if(dirty){const startedAt=performance.now();render(!reuseGeometry);const ms=performance.now()-startedAt;dirty=false;frameCount++;renderSamples.push(ms);if(renderSamples.length>40)renderSamples.shift();
  if(frameProbe){frameProbe.count++;frameProbe.total+=ms;let elapsed=performance.now()-frameProbe.start;if(elapsed>=2200){const b=frameProbe;frameProbe=null;b.resolve({...performanceStats(),fps:Math.round(b.count*1000/elapsed*10)/10,avgRenderMs:Math.round(b.total/b.count*10)/10,ms:Math.round(elapsed)})}}
  else if(qualityMode==='auto'&&isPortrait()&&movement){slowFrames=(ms>30||frameInterval>48)?slowFrames+1:Math.max(0,slowFrames-1);if(slowFrames>=10&&renderScale>.76){renderScale=Math.max(.74,renderScale-.10);slowFrames=0;resize();dirty=true}}
 }else if(markerDirty){renderMarkers();}
 requestAnimationFrame(animate)
}requestAnimationFrame(animate);
let gestureTimer=0;
function begin(){
 started=true;document.querySelector('#intro').hidden=true;document.querySelector('#homeBack').hidden=false;
 document.querySelector('#sceneTools').hidden=false;document.querySelector('#gesture').hidden=false;dirty=true;
 clearTimeout(gestureTimer);gestureTimer=setTimeout(()=>document.querySelector('#gesture').hidden=true,5000);
}
// The learning controller owns the start action; boot enables it after all handlers are ready.
function setZoom(value){zoom=clamp(value,.72,1.65);lens()}
function separation(){const p=[...pointers.values()];return p.length>=2?Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y):0}
const padPointers=new Map();
const movementPanels='#intro,#lesson,#mapPanel,#photoOverlay,#profileOverlay,#deviceOverlay';
function movementBlocked(){return !!clockObservation||!started||document.hidden||Boolean(document.querySelector(movementPanels.split(',').map(q=>q+':not([hidden])').join(',')))}
function releaseCapture(el,id){try{if(el.hasPointerCapture(id))el.releasePointerCapture(id)}catch{}}
function clearManualInput(){
 const sceneIds=[...pointers.keys()],padIds=[...padPointers.entries()];
 keys.clear();moving.clear();pointers.clear();padPointers.clear();pinchDistance=0;
 for(const id of sceneIds)releaseCapture(canvas,id);
 for(const [id,el] of padIds)releaseCapture(el,id);
 for(const el of document.querySelectorAll('.dpad .pressed'))el.classList.remove('pressed');
}
canvas.addEventListener('pointerdown',e=>{if(movementBlocked()||e.button!==0)return;dest=null;pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});try{canvas.setPointerCapture(e.pointerId)}catch{endPointer(e)}pinchDistance=separation()});
canvas.addEventListener('pointermove',e=>{const p=pointers.get(e.pointerId);if(!p||movementBlocked())return;pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pointers.size>=2){const d=separation();if(pinchDistance>5)setZoom(zoom*d/pinchDistance);pinchDistance=d;}else{cam.yaw-=(e.clientX-p.x)*(isPortrait()?.0045:.006);cam.pitch=clamp(cam.pitch+(e.clientY-p.y)*.004,currentScene==='readingroom'?-1.38:-.62,.6);dirty=true}});
function endPointer(e){pointers.delete(e.pointerId);pinchDistance=separation()}
canvas.addEventListener('pointerup',endPointer);canvas.addEventListener('pointercancel',endPointer);canvas.addEventListener('lostpointercapture',endPointer);
canvas.addEventListener('wheel',e=>{if(movementBlocked())return;e.preventDefault();setZoom(zoom*Math.exp(-e.deltaY*.001))},{passive:false});
window.addEventListener('keydown',e=>{
 const k=e.key.toLowerCase(),active=document.activeElement;
 if(!['arrowup','arrowdown','arrowleft','arrowright','w','a','s','d'].includes(k)||movementBlocked()||e.ctrlKey||e.metaKey||e.altKey||active?.closest('input,textarea,select,[contenteditable],#guideCard,#places'))return;
 if(e.repeat&&!keys.has(k))return;
 e.preventDefault();dest=null;keys.add(k);
});
window.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));
window.addEventListener('blur',clearManualInput);
window.addEventListener('pagehide',()=>{clearManualInput();cancelBenchmark()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){clearManualInput();cancelBenchmark()}else dirty=true});
// Opening any existing learning sheet releases held input without disturbing
// the destination's intentional camera animation.
document.addEventListener('DOMContentLoaded',()=>{
 const observer=new MutationObserver(records=>{
  if(records.some(r=>!r.target.hidden))clearManualInput();
 });
 for(const panel of document.querySelectorAll(movementPanels))observer.observe(panel,{attributes:true,attributeFilter:['hidden']});
},{once:true});
// ResizeObserver picks up real footprint changes (including guide question
// height); visibility-only switches are covered by a narrowly scoped observer.
document.addEventListener('DOMContentLoaded',()=>{
 const controls=[...document.querySelectorAll('.topbar,.dpad,.compass,#sceneTools,#guideLaunch,#guideCard,#places')];
 const ro=new ResizeObserver(()=>{markerDirty=true;});
 for(const el of controls)ro.observe(el);
 const mo=new MutationObserver(records=>{
  if(records.some(r=>r.oldValue!==r.target.getAttribute(r.attributeName)))markerDirty=true;
 });
 for(const el of [...new Set([...controls,document.body,document.querySelector('#world'),...document.querySelectorAll(movementPanels)])]){
  mo.observe(el,{attributes:true,attributeOldValue:true,attributeFilter:['hidden','class']});
 }
 window.addEventListener('earth-renderer-change',()=>{markerDirty=true});
},{once:true});
function stopPad(e){
 const el=padPointers.get(e.pointerId);if(!el)return;padPointers.delete(e.pointerId);
 if(![...padPointers.values()].includes(el)){moving.delete(el.dataset.move);el.classList.remove('pressed')}
}
document.querySelectorAll('[data-move]').forEach(el=>{
 const k=el.dataset.move;
 el.addEventListener('pointerdown',e=>{if(movementBlocked()||e.button!==0)return;e.preventDefault();dest=null;padPointers.set(e.pointerId,el);moving.add(k);el.classList.add('pressed');try{el.setPointerCapture(e.pointerId)}catch{stopPad(e)}});
 el.addEventListener('pointerup',stopPad);el.addEventListener('pointercancel',stopPad);el.addEventListener('lostpointercapture',stopPad);
 // A keyboard or assistive-technology click has no pointer hold to drive a
 // frame. Give it one bounded step via the existing movement/collision path;
 // real pointer clicks already moved while held and must not add another step.
 el.addEventListener('click',e=>{
  if(e.detail!==0||movementBlocked()||moving.size||keys.size)return;
  dest=null;moving.add(k);
  try{move(.085)}finally{moving.delete(k)}
 });
});
// Also handle release outside the original target if a browser loses capture.
window.addEventListener('pointerup',e=>{endPointer(e);stopPad(e)});
window.addEventListener('pointercancel',e=>{endPointer(e);stopPad(e)});
const targets={hotellobby:[2800,6.55,0],nottingbook:[2700,5.8,0],camriver:[600,7.4,0],camturing:[2600,30,0],camnewton:[1207,7.1,0],poetscorner:[2500,12.7,0],poetsausten:[2490,2.65,0],poetsshakespeare:[2510,2.65,0],artchair:[2390,5.3,0],artsun:[2400,5.3,0],artmonet:[2410,5.3,0],magicplatform:[2300,8.4,0],windsor:[2200,20,0],nottinghill:[2100,15,0],yorkmarket:[2000,19,0],airporttrain:[1817,19.0,0],yorkalley:[1500,12,0],readingroom:[1600,8.3,0],speedys:[1700,11,0],towerbridge:[1000,17,0],bakerplatform:[1100,8,0],cambridgecollege:[1201.2,16,0],shopping:[1300,11,0],theatre:[1400,13,0],landmarks:[900,18,0],christmas:[800,21,0],gallery:[400,6.2,0],rail:[702,18,0],punting:[605.1,20.6,-.18],museum:[300,19.8,0],cafe:[-13,2.1,0],hotel:[13,2.0,0],transport:[100,13.8,0],airport:[1794,12.5,0],emergency:[22.5,5.2,0],restaurant:[500,12,0],immigration:[1794,12.5,0],baggage:[1808,12.5,0],rental:[-23.25,20.8,0],hiking:[1900,18.5,0],directions:[200,13.5,0],help:[20,0,0]};
const mobileViews={hotellobby:[2800,6.55,0,.13,2.15],rental:[-23.25,20.8,0,.015,2.25],emergency:[22.5,5.2,0,-.06,2.15],cafe:[-13,2.1,0,-.07,2.05],museum:[300,19.8,0,-.065,2.3],hotel:[13,2.0,0,-.075,2.05],transport:[101.5,19.5,0,-.055,2.05],directions:[198.65,14.8,0,-.055,2.1],nottingbook:[2700,5.8,0,.05,2.05],punting:[605.1,20.6,-.12,.095,2.35],camriver:[600,7.4,0,.02,1.58],camturing:[2600,30,0,.035,2.35],camnewton:[1207,10.6,0,.015,2.25],poetscorner:[2500,12.7,0,-.12,2.65],poetsausten:[2490,2.65,0,.155,2.55],poetsshakespeare:[2510,2.65,0,.155,2.55],artchair:[2390,5.3,0,.035,2.45],artsun:[2400,5.3,0,.035,2.45],artmonet:[2410,6.3,0,.035,2.45],magicplatform:[2301,12.6,0,.025,2.05],windsor:[2202.5,25,0,-.11,3.25],nottinghill:[2102.4,18.5,0,.045,2.3],yorkmarket:[2000,21.5,0,-.09,2.35],hiking:[1900,22.7,0,.17,3.65],shopping:[1300.8,8.8,0,.04,2.15],christmas:[800,20.5,0,-.02,2.45],restaurant:[500,12,0,.005,2.35],yorkalley:[1500,10,0,.065,2.05],gallery:[400,5.0,0,.012,2.15],bakerplatform:[1102,18,0,.025,2.20],speedys:[1700,11,0,-.07,2.05],rail:[703.5,21.5,0,.015,2.15],immigration:[1794,11.5,0,.04,2.05],baggage:[1809,14.8,0,.07,2.05],airporttrain:[1817,19,0,.025,2.05],towerbridge:[1000,21,0,-.19,2.50],landmarks:[900,20,0,-.15,2.35],cambridgecollege:[1202.5,21,0,-.07,2.20],theatre:[1402,20,0,-.10,2.15],readingroom:[1600,8.3,0,-.07,2.4]};
function framing(id){if(id==='hotellobby'&&!isPortrait())return [2800,6.55,0,.13,2.35];let p=targets[id]||[0,18,0];if(!isPortrait()&&W<951&&H<510){if(id==='rental')return [-23.25,20.8,0,.015,2.35];if(id==='yorkalley')return [1500,8.7,0,.015,2.25];if(id==='emergency')return [22.5,5.2,0,-.04,2.35];if(id==='christmas')return [800,19,0,-.03,2.45];if(id==='gallery')return [400,6.2,0,-.015,2.15];if(id==='rail')return [702,19,0,-.04,2.35];if(id==='theatre')return [1402,19,0,-.10,2.35];if(id==='magicplatform')return [2301,12.6,0,.02,2.35];if(id==='hiking')return [1900,23,0,.12,3.65];if(id==='nottinghill')return [2100,20,0,-.08,2.3];if(id==='windsor')return [2202.5,25,0,-.12,3.25];if(id==='punting')return [605.1,20.6,-.18,.08,2.55];if(id==='cambridgecollege')return [1201.5,15,0,.02,2.35];if(id==='landmarks')return [900,20,0,-.20,2.35];if(id==='towerbridge')return [1000,21,0,-.18,2.5];}return (isPortrait()||['camriver','camturing','camnewton'].includes(id))&&mobileViews[id]?mobileViews[id]:[...p,.02,2.35]}
function sceneTools(id){const lobbyToggle=document.querySelector('#hotelLobbyToggle'),inLobby=id==='hotellobby';lobbyToggle.hidden=id!=='hotel'&&!inLobby;lobbyToggle.textContent=inLobby?'返回外景':'进入大堂';lobbyToggle.setAttribute('aria-label',inLobby?'返回酒店外景':'进入酒店大堂');document.querySelector('#hotelLobbyLesson').hidden=!inLobby;document.querySelector('#clockObserve').hidden=id!=='landmarks'||!gpu||!window.astraBigBenQA;document.querySelector('#world').classList.toggle('york-alley-focus',id==='yorkalley');document.querySelector('#world').classList.toggle('coastal-focus',['hiking','nottinghill','nottingbook','windsor'].includes(id));document.querySelector('#world').classList.toggle('station-focus',['rail','theatre','magicplatform','bakerplatform','rental','emergency','christmas'].includes(id));document.querySelector('#world').classList.toggle('airport-focus',['immigration','baggage','airporttrain'].includes(id));document.querySelector('#world').classList.toggle('town-focus',['hotel','transport','directions','cafe','speedys','museum','readingroom'].includes(id));const has=Boolean(window.photoInfo?.[id]);document.querySelector('#livePhoto').hidden=!has;document.querySelector('#magicReturn').hidden=id!=='magicplatform';document.querySelector('#artReturn').hidden=!['artchair','artsun','artmonet'].includes(id);document.querySelector('#bookReturn').hidden=id!=='nottingbook';document.querySelector('#camReturn').hidden=!['camriver','camturing','camnewton'].includes(id);document.querySelector('#camReturn').textContent='继续任务';document.querySelector('#camReturn').setAttribute('aria-label','继续剑桥科学任务');const camMove=document.querySelector('#camMove');camMove.hidden=!['cafe','camriver','camturing','camnewton','theatre','yorkmarket','emergency','airporttrain','nottingbook','gallery','shopping','readingroom'].includes(id);camMove.textContent=id==='cafe'?'近看咖啡菜单':id==='readingroom'?'仰望穹顶':id==='shopping'?'近看魔杖':id==='gallery'?'近看画作':id==='nottingbook'?'近看书台':id==='airporttrain'?'近看线路牌':id==='emergency'?'近看求助牌':id==='yorkmarket'?'近看礼品':id==='camturing'?'近看指令桌':id==='camnewton'?'近看苹果':id==='theatre'?'近看售票处':'向桥靠近';camMove.setAttribute('aria-label',id==='cafe'?'近看咖啡店菜单':id==='readingroom'?'仰望阅览室圆顶和彩色天窗':id==='shopping'?'近看原木魔杖陈列台':id==='gallery'?'近看透纳画作原创教学模型':id==='nottingbook'?'近看三本原创书籍并练习选书':id==='airporttrain'?'近看希思罗铁路线路牌':id==='emergency'?'近看英国求助信息牌':id==='yorkmarket'?'近看约克集市手作礼品':id==='camturing'?'切换图灵指令桌近景':id==='camnewton'?'在步道近看牛顿苹果树':id==='theatre'?'靠近剧院售票窗口':'靠近叹息桥');camMove.dataset.near='false';document.querySelector('#poetsReturn').hidden=!['poetscorner','poetsausten','poetsshakespeare'].includes(id);document.querySelector('#sceneTools').hidden=!started;}
// Keep the destination rail aligned with the actual 3D place, not the open lesson.
function sceneRailId(){return ({hotellobby:'hotel',nottingbook:'nottinghill',artsun:'artchair',artmonet:'artchair',poetsausten:'poetscorner',poetsshakespeare:'poetscorner',camturing:'camriver',camnewton:'camriver',airport:'immigration',help:'emergency'})[currentScene]||currentScene;}
window.syncSceneRail=(reveal=false)=>{
 const nav=document.querySelector('#places'),id=sceneRailId();if(!nav)return;
 let selected=null;
 for(const b of nav.querySelectorAll('button[data-id]')){const on=b.dataset.id===id;b.classList.toggle('active',on);if(on){b.setAttribute('aria-current','location');selected=b}else b.removeAttribute('aria-current');}
 if(reveal&&selected&&nav.clientWidth&&getComputedStyle(nav).visibility!=='hidden'){
  const r=selected.getBoundingClientRect(),n=nav.getBoundingClientRect();
  if(r.left<n.left+6||r.right>n.right-6)
   nav.scrollTo({left:nav.scrollLeft+(r.left+r.right-n.left-n.right)/2,behavior:'instant'});
 }
 return selected;
};
// Existing sheets are modal: keep background controls visible but inert, including
// when a smaller device/profile sheet temporarily covers an open lesson.
const modalOrder=['deviceOverlay','profileOverlay','lesson','photoOverlay','mapPanel'];
const modalStart={deviceOverlay:'#closeDevice',profileOverlay:'#profileName',lesson:'#closeLesson',photoOverlay:'#closePhoto',mapPanel:'#closeMap'};
const modalEnd={deviceOverlay:'#closeDevice',profileOverlay:'#skipProfile',lesson:'#closeLesson',photoOverlay:'#closePhoto',mapPanel:'#closeMap'};
const modalInert=new Set();
function currentModal(){return modalOrder.map(id=>document.getElementById(id)).find(el=>el&&!el.hidden)||null;}
window.syncModalFocus=()=>{
 if(document.documentElement.dataset.boot!=='ready')return;
 const modal=currentModal(),keep=new Set();
 if(modal){
  for(let node=modal;node&&node!==document.body;node=node.parentElement){
   for(const sibling of node.parentElement.children){
    if(sibling!==node&&!['SCRIPT','STYLE','LINK','AUDIO'].includes(sibling.tagName)&&sibling.id!=='toast')keep.add(sibling);
   }
  }
 }
 for(const el of modalInert)if(!keep.has(el)){el.inert=false;modalInert.delete(el);}
 for(const el of keep)if(!el.inert){el.inert=true;modalInert.add(el);}
};
function modalTabStops(modal){
 return [...modal.querySelectorAll('button,input,textarea,select,a[href],summary,[tabindex],audio[controls],video[controls]')]
 .filter(el=>!el.disabled&&el.tabIndex>=0&&!el.closest('[hidden],[inert]')&&el.getClientRects().length&&getComputedStyle(el).visibility==='visible');
}
document.addEventListener('keydown',e=>{
 const modal=currentModal();if(!modal||document.documentElement.dataset.boot!=='ready'||e.defaultPrevented)return;
 if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();modal.querySelector(modalEnd[modal.id])?.click();return;}
 if(e.key!=='Tab')return;
 const stops=modalTabStops(modal),first=stops[0],last=stops.at(-1),active=document.activeElement;
 if(!first){e.preventDefault();return;}
 if(!modal.contains(active)||(!e.shiftKey&&active===last)||(e.shiftKey&&active===first)){
  e.preventDefault();(e.shiftKey?last:first).focus();
 }
},true);
document.addEventListener('focusin',e=>{
 const modal=currentModal();if(modal&&document.documentElement.dataset.boot==='ready'&&!modal.contains(e.target)){
  modal.querySelector(modalStart[modal.id])?.focus({preventScroll:true});
 }
});
document.addEventListener('DOMContentLoaded',()=>{
 const obs=new MutationObserver(()=>window.syncModalFocus());
 for(const id of modalOrder){const el=document.getElementById(id);if(el)obs.observe(el,{attributes:true,attributeFilter:['hidden']});}
 window.syncModalFocus();
});
window.closeRouteMap=(restoreFocus=false)=>{
 const map=document.querySelector('#mapPanel'),button=document.querySelector('#map');if(!map||map.hidden)return;
 window.EarthDiscoveryMap?.stopAudio?.();map.hidden=true;window.syncModalFocus();button.setAttribute('aria-expanded','false');if(restoreFocus)button.focus({preventScroll:true});
};
window.goTo=(id)=>{if(ambientRowan)window.rowanHide();if(clockObservation)exitClockObservation(false);clearManualInput();if(!started)begin();currentScene=id;const p=framing(id);rememberOpeningPose(id,p);setZoom(openingPose.zoom);if(Math.abs(cam.x-p[0])>50||isPortrait()||['immigration','baggage','airporttrain'].includes(id)){cam.x=p[0];cam.z=p[1];cam.yaw=p[2];cam.pitch=p[3];cam.y=p[4];dest=null;}else dest={x:p[0],z:p[1],yaw:p[2],pitch:p[3],eye:p[4]};document.querySelector('#locName').textContent=(id==='immigration'?'希思罗机场 LHR':id==='baggage'?'希思罗 · 行李':id==='airporttrain'?'希思罗 · 铁路':id==='hotellobby'?'Hotel reception · 酒店大堂':id==='nottingbook'?'Notting Hill · Travel Books':id==='nottinghill'?'Notting Hill · 诺丁山':id==='windsor'?'Windsor Castle · 温莎城堡':id==='magicplatform'?'King’s Cross · 9¾ 站台':id==='camriver'?'River Cam · Bridge of Sighs':id==='camturing'?'King’s College · Alan Turing':id==='camnewton'?'Trinity College · Newton':id==='poetscorner'?'Westminster Abbey · 诗人角':id==='poetsausten'?'Poets’ Corner · 简·奥斯汀':id==='poetsshakespeare'?'Poets’ Corner · 莎士比亚与文学':id==='artchair'?'National Gallery · 梵高椅子':id==='artsun'?'National Gallery · 向日葵':id==='artmonet'?'National Gallery · 莫奈睡莲池':window.lessons?.[id]?.en)||'Bloomsbury Square';window.closeRouteMap();sceneTools(id);window.syncSceneRail(true);dirty=true};
// Render a consistent souvenir composition from the original 3D scene,
// independent of the phone's aspect ratio. The live camera, buffers, zoom,
// input state and marker positions are restored before returning.
// The existing Art Look button now offers a deliberately oblique close view of the authored relief.
window.inspectArt=(id)=>{
 if(!['artchair','artsun','artmonet'].includes(id))return false;
 window.goTo(id);clearManualInput();
 const centre={artchair:2390,artsun:2400,artmonet:2410}[id],offset=id==='artmonet'?2.25:-2.25;
 const x=centre+offset,z=isPortrait()?2.1:1.25,eye=id==='artchair'?4.12:3.42;
 if(!canWalk(x,z))return false;
 const dz=z+5.4,yaw=Math.atan2(-offset,dz),pitch=-Math.atan2((isPortrait()?2.65:3.18)-eye,Math.hypot(offset,dz));
 Object.assign(cam,{x,z,y:eye,yaw,pitch});dest=null;
 setZoom(isPortrait()?(id==='artmonet'?.79:.90):.96);
 dirty=true;markerDirty=true;return true;
};
window.captureMagicScene=()=>{
 if(currentScene!=='magicplatform')throw Error('Return to the station first.');
 const saved={W,H,F,dpr,canvasWidth:canvas.width,canvasHeight:canvas.height,cam:{...cam}};
 const cap=document.createElement('canvas');cap.width=1404;cap.height=710;
 const g=cap.getContext('2d');
 try{
  W=cap.width;H=cap.height;dpr=1;F=840;canvas.width=W;canvas.height=H;
  Object.assign(cam,{x:2300.65,z:3.9,y:1.80,yaw:0,pitch:.025});
  render(true,false,48);
  g.fillStyle='#a6b2b1';g.fillRect(0,0,W,H);
  if(gpu)g.drawImage(gpu.surface,0,0,W,H);
  g.drawImage(canvas,0,0,W,H);
  return cap;
 }finally{
  W=saved.W;H=saved.H;F=saved.F;dpr=saved.dpr;canvas.width=saved.canvasWidth;canvas.height=saved.canvasHeight;
  Object.assign(cam,saved.cam);render(true,true);dirty=true;
 }
};
window.magicApproach=()=>{if(currentScene!=='magicplatform')window.goTo('magicplatform');clearManualInput();setZoom(1);const x=2300,z=5.8,yaw=0,pitch=.06,eye=1.76;if(matchMedia('(prefers-reduced-motion: reduce)').matches){Object.assign(cam,{x,z,y:eye,yaw,pitch});dest=null;dirty=true;}else{dest={x,z,yaw,pitch,eye};dirty=true;}};
document.querySelector('#bookReturn').onclick=()=>window.openLesson('nottingbook');
function setClockFace(side){if(!clockObservation)return;clockObservation.side=(side+4)%4;const a=clockObservation.side*Math.PI/2;const d=isPortrait()?6.1:5.8;Object.assign(cam,{x:900+d*Math.sin(a),y:ASTRA_CLOCK_Y,z:ASTRA_CLOCK_Z+d*Math.cos(a),yaw:-a,pitch:isPortrait()?.125:.015});dest=null;setZoom(1.03);dirty=true;}
function exitClockObservation(returnLesson=false){if(!clockObservation)return;const prev=clockObservation;clockObservation=null;clearManualInput();Object.assign(cam,prev.cam);dest=null;setZoom(prev.zoom);document.querySelector('#world').classList.remove('clock-observing');document.querySelector('#clockObservationBar').hidden=true;dirty=true;if(returnLesson&&prev.fromLesson&&currentScene==='landmarks')window.openLesson('landmarks');else document.querySelector('#clockObserve').focus({preventScroll:true});}
window.openClockObservation=(fromLesson=false)=>{if(currentScene!=='landmarks'||!gpu||!window.astraBigBenQA){window.notify?.('当前设备使用兼容模式；仍可完成读钟任务。');return false;}if(clockObservation){exitClockObservation(true);return true}clearManualInput();clockObservation={cam:{...cam},zoom,fromLesson,side:0};document.querySelector('#world').classList.add('clock-observing');document.querySelector('#clockObservationBar').hidden=false;document.querySelector('#clockObservationStatus').textContent='正在加载精细钟面…';setClockFace(0);document.querySelector('#clockReturn').focus({preventScroll:true});return true;};
document.querySelector('#clockObserve').onclick=()=>window.openClockObservation();
document.querySelector('#clockReturn').onclick=()=>exitClockObservation(true);
document.querySelector('#clockNextFace').onclick=()=>setClockFace((clockObservation?.side??0)+1);
document.querySelector('#hotelLobbyToggle').onclick=()=>{if(currentScene==='hotel')window.goTo('hotellobby');else if(currentScene==='hotellobby')window.goTo('hotel')};
document.querySelector('#hotelLobbyLesson').onclick=()=>{if(currentScene==='hotellobby')window.openLesson('hotel')};
document.querySelector('#camReturn').onclick=()=>{if(currentScene==='airporttrain'){window.openAirportRoutePractice?.();return;}if(currentScene==='emergency'){window.openHelpBoardPractice?.();return;}if(currentScene==='camturing'&&document.querySelector('#camMove').dataset.near==='true'){window.openTuringPuzzle?.();return;}window.openLesson(currentScene)};
window.lookAtAirportDirectory=()=>{if(currentScene!=='airporttrain')window.goTo('airporttrain');clearManualInput();const x=1817,z=13.45;if(!canWalk(x,z)){window.notify?.('请从机场公共步道观察线路牌。');return false;}Object.assign(cam,{x,z,y:2.75,yaw:0,pitch:isPortrait()?.19:.01});dest=null;setZoom(isPortrait()?.72:W<951&&H<510?1.15:1.02);const b=document.querySelector('#camMove');b.dataset.near='true';b.textContent='回全景';b.setAttribute('aria-label','返回机场铁路全景');const r=document.querySelector('#camReturn');r.hidden=false;r.textContent='读牌选线';r.setAttribute('aria-label','阅读线路牌并开始选线练习');dirty=true;return true;};
window.lookAtHelpBoard=()=>{if(currentScene!=='emergency')window.goTo('emergency');clearManualInput();const x=20.45,z=isPortrait()?-4.25:-4.85;if(!canWalk(x,z)){window.notify?.('请从药店门前步道观察。');return false;}Object.assign(cam,{x,z,y:1.77,yaw:0,pitch:isPortrait()?.275:.152});dest=null;setZoom(isPortrait()?1.08:1.22);const b=document.querySelector('#camMove');b.dataset.near='true';b.textContent='回全景';b.setAttribute('aria-label','返回药店全景');const r=document.querySelector('#camReturn');r.hidden=false;r.textContent='读牌练习';r.setAttribute('aria-label','阅读求助信息牌并开始模拟练习');dirty=true;return true;};
window.lookAtMarketGifts=()=>{if(currentScene!=='yorkmarket')window.goTo('yorkmarket');clearManualInput();const x=2005.50,z=isPortrait()?13.15:12.65;if(!canWalk(x,z)){window.notify?.('请从集市步道观察礼品。');return false;}Object.assign(cam,{x,z,y:2.36,yaw:0,pitch:isPortrait()?.24:.25});dest=null;setZoom(isPortrait()?.88:1.02);const b=document.querySelector('#camMove');b.dataset.near='true';b.textContent='回全景';b.setAttribute('aria-label','返回约克集市全景');const r=document.querySelector('#camReturn');r.hidden=false;r.setAttribute('aria-label','继续约克集市英语任务');dirty=true;return true;};
window.lookAtWandDisplay=()=>{if(currentScene!=='shopping')window.goTo('shopping');clearManualInput();const x=1300,z=4.75;if(!canWalk(x,z)){window.notify?.('请在柜台外侧观察。');return false;}Object.assign(cam,{x,z,y:2.55,yaw:0,pitch:.23});dest=null;setZoom(.88);const b=document.querySelector('#camMove');b.dataset.near='true';b.textContent='回全景';b.setAttribute('aria-label','返回约克魔杖商店全景');dirty=true;markerDirty=true;return true;};
window.lookAtBookDisplay=()=>{if(currentScene!=='nottingbook')window.goTo('nottingbook');clearManualInput();const x=2700,z=4.65;if(!canWalk(x,z)){window.notify?.('请在书台外侧观察。');return false;}Object.assign(cam,{x,z,y:2.45,yaw:0,pitch:isPortrait()?.19:.19});dest=null;setZoom(isPortrait()?.85:1.05);const b=document.querySelector('#camMove');b.dataset.near='true';b.textContent='回全景';b.setAttribute('aria-label','返回书店全景');dirty=true;return true;};
window.lookAtTurner=()=>{if(currentScene!=='gallery')window.goTo('gallery');clearManualInput();const x=400,z=-4.15;if(!canWalk(x,z)){window.notify?.('请在展厅步道观察。');return false;}Object.assign(cam,{x,z,y:3.72,yaw:0,pitch:turnerTall()?.16:0});dest=null;setZoom(.85);const b=document.querySelector('#camMove');b.dataset.near='true';b.textContent='回全景';b.setAttribute('aria-label','返回国家美术馆展厅全景');dirty=true;return true;};
window.lookAtCafeMenu=()=>{if(currentScene!=='cafe')return false;clearManualInput();const v=cafeMenuPose();if(!canWalk(v.x,v.z))return false;const {zoom:z,...pose}=v;Object.assign(cam,pose);dest=null;setZoom(z);const b=document.querySelector('#camMove');b.dataset.near='true';b.textContent='回全景';b.setAttribute('aria-label','返回咖啡店全景');const r=document.querySelector('#camReturn');r.hidden=false;r.textContent='继续点单';r.setAttribute('aria-label','继续咖啡店原英语点单');dirty=true;markerDirty=true;return true;};
window.lookAtReadingDome=()=>{
 if(currentScene!=='readingroom')return false;
 clearManualInput();const x=1600,z=8.3,eye=2.2;if(!canWalk(x,z))return false;
 Object.assign(cam,{x,z,y:eye,yaw:0,pitch:-Math.atan2(laylightY-eye,z)});dest=null;setZoom(.79);
 const b=document.querySelector('#camMove');b.dataset.near='true';b.textContent='回阅览室';b.setAttribute('aria-label','返回圆形阅览室全景');dirty=true;return true;
};
document.querySelector('#camMove').onclick=e=>{if(currentScene==='cafe'){if(e.currentTarget.dataset.near==='true'){window.goTo('cafe');return;}window.lookAtCafeMenu();return;}if(currentScene==='readingroom'){if(e.currentTarget.dataset.near==='true'){window.goTo('readingroom');return;}window.lookAtReadingDome();return;}if(currentScene==='shopping'){if(e.currentTarget.dataset.near==='true'){window.goTo('shopping');return;}window.lookAtWandDisplay();return;}if(currentScene==='gallery'){if(e.currentTarget.dataset.near==='true'){window.goTo('gallery');return;}window.lookAtTurner();return;}if(currentScene==='nottingbook'){if(e.currentTarget.dataset.near==='true'){window.goTo('nottingbook');return;}window.lookAtBookDisplay();return;}if(currentScene==='airporttrain'){if(e.currentTarget.dataset.near==='true'){window.goTo('airporttrain');return;}window.lookAtAirportDirectory();return;}if(currentScene==='emergency'){if(e.currentTarget.dataset.near==='true'){window.goTo('emergency');return;}window.lookAtHelpBoard();return;}if(currentScene==='yorkmarket'){if(e.currentTarget.dataset.near==='true'){window.goTo('yorkmarket');return;}window.lookAtMarketGifts();return;}if(currentScene==='theatre'){const b=e.currentTarget;if(b.dataset.near==='true'){window.goTo('theatre');return;}clearManualInput();const x=1406,z=isPortrait()?3.15:2.8;if(!canWalk(x,z)){window.notify?.('请在售票窗口外观察。');return;}Object.assign(cam,{x,z,y:2.15,yaw:0,pitch:isPortrait()?.04:.06});dest=null;setZoom(isPortrait()?.97:1.08);b.dataset.near='true';b.textContent='回全景';b.setAttribute('aria-label','返回西区剧院全景');dirty=true;return;}if(currentScene==='camnewton'){const b=e.currentTarget;if(b.dataset.near==='true'){window.goTo('camnewton');return;}clearManualInput();const x=1207,z=isPortrait()?8.2:7.5;if(!canWalk(x,z)){window.notify?.('请在花园外步道观察。');return;}Object.assign(cam,{x,z,y:2.35,yaw:0,pitch:isPortrait()?-.10:-.12});dest=null;setZoom(isPortrait()?.94:1.02);b.dataset.near='true';b.textContent='回全景';b.setAttribute('aria-label','返回牛顿苹果树全景');dirty=true;return;}if(currentScene==='camturing'){const b=e.currentTarget;if(b.dataset.near==='true'){window.goTo('camturing');return;}clearManualInput();const x=2598,z=isPortrait()?12.70:12.00;if(!canWalk(x,z)){window.notify?.('请从学院外景靠近观察桌。');return;}Object.assign(cam,{x,z,y:2.90,yaw:0,pitch:isPortrait()?.35:.40});dest=null;setZoom(isPortrait()?.98:1.12);b.dataset.near='true';b.textContent='回远景';b.setAttribute('aria-label','返回国王学院远景');dirty=true;return;}if(currentScene!=='camriver')return;setZoom(1);if(matchMedia('(prefers-reduced-motion: reduce)').matches){cam.x=600;cam.z=-3.3;cam.y=1.58;cam.yaw=0;cam.pitch=-.18;dest=null;}else dest={x:600,z:-3.3,yaw:0,pitch:-.18,eye:1.58};dirty=true;};
document.querySelector('#poetsReturn').onclick=()=>window.openLesson(currentScene);document.querySelector('#artReturn').onclick=()=>window.openLesson(currentScene);document.querySelector('#magicReturn').onclick=()=>window.openLesson('magicplatform');
document.querySelector('#zoomIn').onclick=()=>setZoom(zoom*1.16);document.querySelector('#zoomOut').onclick=()=>setZoom(zoom/1.16);
document.querySelector('#recenter').onclick=()=>currentScene?window.goTo(currentScene):document.querySelector('#reset').click();
document.querySelector('#livePhoto').onclick=()=>{let info=window.photoInfo?.[currentScene];if(!info)return;document.querySelector('#photoHeading').textContent=info[1];const img=document.querySelector('#photoImage');img.src=info[0];img.alt=info[1];document.querySelector('#photoCaption').textContent=info[2];document.querySelector('#photoOverlay').hidden=false;window.syncModalFocus();document.querySelector('#closePhoto').focus()};
document.querySelector('#closePhoto').onclick=()=>{document.querySelector('#photoOverlay').hidden=true;window.syncModalFocus();document.querySelector('#livePhoto').focus()};
document.querySelector('#photoToLesson').onclick=()=>{document.querySelector('#photoOverlay').hidden=true;window.syncModalFocus();if(currentScene)window.openLesson(currentScene)};

document.querySelector('#reset').onclick=()=>{if(clockObservation)exitClockObservation(false);clearManualInput();if(!started)begin();currentScene=null;window.closeRouteMap();window.syncSceneRail();document.querySelector('#places').scrollTo({left:0,behavior:'instant'});setZoom(1);sceneTools(null);const square={x:0,z:18,yaw:0,pitch:.035,eye:2.15};if(Math.abs(cam.x)>50){cam.x=square.x;cam.z=square.z;cam.yaw=square.yaw;cam.pitch=square.pitch;cam.y=square.eye;dest=null;}else dest=square;document.querySelector('#locName').textContent='Bloomsbury Square';dirty=true};
// The plaza reset and home navigation are different actions. On home return
// stop transient activity but preserve every saved stamp, local profile and the
// last formal course; begin() re-enters the world on the next explicit choice.
function returnToStudyHome(){
 if(!started||currentModal())return false;
 if(clockObservation)exitClockObservation(false);
 clearManualInput();cancelBenchmark();window.dispatchEvent(new Event('earth-home-return'));
 stopAudio();clearRecord();window.rowanHide();
 clearTimeout(gestureTimer);document.querySelector('#gesture').hidden=true;
 started=false;currentScene=null;openingPose=null;dest=null;
 Object.assign(cam,{x:0,y:2.6,z:19,yaw:0,pitch:.035});setZoom(1);sceneTools(null);
 document.querySelector('#homeBack').hidden=true;document.querySelector('#locName').textContent='Bloomsbury Square';
 const intro=document.querySelector('#intro');
 for(const id of ['homeExplore','holidayMemories'])document.querySelector('#'+id).open=false;
 intro.hidden=false;intro.scrollTop=0;
 window.syncModalFocus();state();dirty=true;markerDirty=true;
 document.querySelector('#start').focus({preventScroll:true});return true;
}
document.querySelector('#homeBack').onclick=returnToStudyHome;
document.querySelector('#map').onclick=()=>{let m=document.querySelector('#mapPanel');if(!m.hidden){window.closeRouteMap(true);return;}m.hidden=false;window.syncModalFocus();document.querySelector('#map').setAttribute('aria-expanded','true');document.querySelector('#closeMap').focus({preventScroll:true});};document.querySelector('#closeMap').onclick=()=>window.closeRouteMap(true);
window.seekYorkFolklore=()=>{if(currentScene!=='yorkalley')window.goTo('yorkalley');clearManualInput();dest=null;Object.assign(cam,{x:1499.60,y:2.15,z:10.7,yaw:.50,pitch:-.12});setZoom(1);dirty=true;};
window.worldDebug={cam,faces,points,render,goTo:window.goTo,astraClockRects,astraClockPixels,get rowan(){return guidePose?{...guidePose,walking:guideWalking,ambient:ambientRowan}:null},get renderer(){return gpu?'WebGL (depth-buffered)':'Canvas perspective fallback'},stats:performanceStats,benchmark,cancelBenchmark,setQuality};
