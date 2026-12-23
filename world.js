"use strict";
const canvas=document.querySelector('#scene'),ctx=canvas.getContext('2d'), lab=document.querySelector('#labels');
let W=0,H=0,F=0,dpr=1, last=0, dirty=true;
const cam={x:0,y:2.6,z:19,yaw:0,pitch:.035}; let dest=null,drag=null,started=false;
const faces=[], signs=[], obstacles=[], points=[], moving=new Set(), keys=new Set();
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), lerp=(a,b,t)=>a+(b-a)*t;
const shade=(hex,k)=>{const h=hex.replace('#','');let c=parseInt(h,16);return 'rgb('+[c>>16&255,c>>8&255,c&255].map(n=>clamp(Math.round(n*k),0,255)).join(',')+')'};
function face(v,c,stroke=null){faces.push({v,c,stroke})}
function box(x,y,z,w,h,d,c,rot=0){const a=[[-w/2,0,-d/2],[w/2,0,-d/2],[w/2,0,d/2],[-w/2,0,d/2],[-w/2,h,-d/2],[w/2,h,-d/2],[w/2,h,d/2],[-w/2,h,d/2]].map(([X,Y,Z])=>[x+X*Math.cos(rot)-Z*Math.sin(rot),y+Y,z+X*Math.sin(rot)+Z*Math.cos(rot)]);[[[0,1,5,4],.77],[[1,2,6,5],.88],[[2,3,7,6],1],[[3,0,4,7],.73],[[4,5,6,7],1.13]].forEach(([idx,s])=>face(idx.map(i=>a[i]),shade(c,s)))}
function cyl(x,y,z,r,h,c,n=12,r2=r){const a=[],b=[];for(let i=0;i<n;i++){let t=i*2*Math.PI/n;a.push([x+r*Math.cos(t),y,z+r*Math.sin(t)]);b.push([x+r2*Math.cos(t),y+h,z+r2*Math.sin(t)])}for(let i=0;i<n;i++){let j=(i+1)%n;face([a[i],a[j],b[j],b[i]],shade(c,.8+.2*Math.cos(i*2*Math.PI/n+1)))}face(b,shade(c,1.12))}
function ball(x,y,z,r,c){cyl(x,y-r,z,r*.6,r*.6,c,9,r);cyl(x,y-r*.4,z,r,r*.85,c,9,r*.85);cyl(x,y+r*.45,z,r*.85,r*.52,c,9,r*.12)}
function roof(x,y,z,w,d,h,c){const p=[[x-w/2,y,z-d/2],[x+w/2,y,z-d/2],[x+w/2,y,z+d/2],[x-w/2,y,z+d/2]],a=[x-w/2,y+h,z],b=[x+w/2,y+h,z];face([p[0],p[1],b,a],shade(c,.81));face([p[3],p[2],b,a],c);face([p[0],p[3],a],shade(c,.9));face([p[1],p[2],b],shade(c,1.08))}
function frontSign(x,y,z,text,size=0.38,color='#faf2db'){signs.push({p:[x,y,z],text,size,color})}
const groundColor='#d8d0b4';box(0,-.16,0,150,.15,150,groundColor);
box(0,-.06,1,35,.07,37,'#d8c9a7');box(0,-.055,18,70,.06,6,'#7c8a89');
for(let x=-30;x<30;x+=4)box(x,.001,18,2,.008,.12,'#e5ddbe');
for(let x=-17;x<=17;x+=1.25){for(let z=-13;z<=14;z+=1.15){if(((Math.round(x*10)+Math.round(z*10))%5)==0)box(x,.007,z,1.215,.008,1.115,'#d1c1a0');}}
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
function person(x,z,coat,skin='#e5b97d',style='local'){
 // A playful, original block-figure model, rounded head, articulated-looking arms, cap and outfit.
 const trouser=style==='guide'?'#ded3b6':style==='detective'?'#4c4542':'#30475b';
 const boot='#303534', hair=style==='guide'?'#94684b':'#533c30';
 shadow(x+.35,z-.25,.67,.50);
 for(let dx of [-.22,.22]){
   box(x+dx,.06,z,.39,.76,.43,trouser);box(x+dx,0,z+.09,.42,.20,.61,boot);
   box(x+dx,.20,z+.23,.36,.13,.045,shade(trouser,1.1));
 }
 box(x,.82,z,.86,.20,.45,trouser);
 box(x,1.02,z,.85,.87,.54,coat);
 box(x,1.07,z+.29,.71,.70,.045,coat);
 box(x,1.80,z,.79,.10,.49,shade(coat,1.15));
 for(let dx of [-.54,.54]){
  cyl(x+dx,1.13,z,.16,.62,coat,9,.19);
  cyl(x+dx,1.02,z+.07,.17,.22,skin,10,.17);
  box(x+dx,1.19,z+.12,.26,.09,.24,shade(coat,1.1));
 }
 cyl(x,1.88,z,.17,.10,skin,12);
 cyl(x,2.02,z,.35,.59,skin,16,.33);
 cyl(x,2.61,z,.30,.06,skin,16,.26);
 for(let dx of [-.115,.115]){
   ball(x+dx,2.36,z+.325,.046,'#332b2b');
   ball(x+dx-.012,2.375,z+.366,.014,'#f9f2dd');
 }
 // Smiling mouth and cheeks, not photorealistic.
 box(x,2.19,z+.337,.15,.028,.022,'#825449');
 box(x-.082,2.205,z+.337,.027,.039,.022,'#825449');
 box(x+.082,2.205,z+.337,.027,.039,.022,'#825449');
 for(let dx of [-.23,.23])box(x+dx,2.25,z+.28,.072,.035,.035,'#d99d75');
 // Outfit chest panels and lapels
 if(['detective','local','traveller','teacher','museum','gallery'].includes(style)){
  face([[x-.33,1.82,z+.31],[x-.05,1.44,z+.31],[x-.13,1.83,z+.31]],shade(coat,.65));
  face([[x+.33,1.82,z+.31],[x+.05,1.44,z+.31],[x+.13,1.83,z+.31]],shade(coat,.65));
  box(x,1.48,z+.33,.11,.31,.03,'#f0e0c4');
  for(let y of [1.15,1.32,1.49])ball(x+.12,y,z+.35,.032,'#b99d75');
 }
 if(['station','rail','hotel','security'].includes(style)){
  box(x,1.10,z+.29,.74,.67,.055,coat);box(x-.16,1.55,z+.34,.15,.20,.03,'#ebd7a3');
  box(x+.18,1.67,z+.34,.23,.10,.04,'#d9b762');box(x,1.42,z+.36,.095,.34,.04,'#933e3c');
  cyl(x,2.59,z,.37,.17,'#253947',16,.35);cyl(x,2.73,z,.34,.09,'#293d4b',16,.39);
  box(x,2.59,z+.34,.61,.09,.26,'#23333d');box(x,2.68,z+.361,.18,.09,.03,'#d5b56b');
 }else if(style==='detective'){
  const tweed='#897563';cyl(x,2.60,z,.40,.15,tweed,16,.38);roof(x,2.75,z,.65,.5,.19,tweed);
  box(x,2.59,z+.34,.56,.08,.29,'#776553');box(x,2.59,z-.34,.52,.08,.23,'#776553');
  for(let i=-2;i<=2;i++)box(x+i*.126,2.645,z+.38,.035,.1,.024,'#bba68e');
  box(x,1.75,z+.35,.24,.12,.03,'#ac5747');box(x+.11,1.43,z+.35,.12,.38,.03,'#ac5747');
 }else if(style==='guide'||style==='traveller'){
  cyl(x,2.62,z,.51,.075,'#d9b868',18,.50);cyl(x,2.69,z,.33,.23,'#e1c58a',16,.29);cyl(x,2.70,z,.342,.073,'#304f58',16,.34);
  if(style==='guide'){for(let y=1.1;y<1.86;y+=.2)box(x,y,z+.32,.68,.045,.03,'#ded9c8');}
  if(style==='traveller'){box(x+.24,1.15,z+.34,.29,.53,.13,'#b77949');box(x+.17,1.46,z+.43,.085,.38,.04,'#8b5639');}
 }else if(style==='barista'||style==='waiter'||style==='shop'){
  cyl(x,2.59,z,.36,.12,hair,16,.33);if(style==='barista'){cyl(x,2.68,z,.39,.13,'#8d4236',16,.35);box(x,2.63,z+.35,.62,.06,.22,'#7b3c32')}
  box(x,1.06,z+.35,.65,.68,.06,style==='shop'?'#b08553':'#eee4c7');
  box(x,1.54,z+.38,.17,.28,.03,'#2f5349');box(x,1.16,z+.39,.28,.18,.035,'#c7b78e');
 }else if(style==='festive'){
  cyl(x,2.59,z,.38,.12,'#e8d4a6',16);cyl(x,2.69,z,.35,.28,'#ab3642',14,.17);ball(x+.04,3.01,z,.11,'#f0e0bd');
  box(x,1.72,z+.37,.72,.12,.055,'#f1dbad');box(x,1.02,z+.34,.74,.15,.055,'#473635');
 }else{
  cyl(x,2.61,z,.35,.14,hair,16,.30);box(x-.14,2.54,z+.27,.33,.15,.105,hair);
  if(style==='museum'||style==='gallery'){box(x,1.45,z+.35,.17,.20,.04,'#e9d29a');box(x,1.65,z+.37,.035,.19,.025,'#8c7650')}
 }
 // Clear character props and role-specific visual hooks.
 if(style==='detective'){box(x+.63,1.17,z+.14,.085,.27,.08,'#594533');cyl(x+.63,1.38,z+.14,.17,.045,'#c9b67d',16)}
 if(style==='barista'||style==='waiter'){cyl(x+.6,1.07,z+.35,.13,.21,'#f4edcf',12,.15);cyl(x+.6,1.28,z+.35,.11,.013,'#86603e',12)}
 if(style==='teacher'||style==='museum'){box(x-.56,1.13,z+.32,.27,.42,.105,'#ded4b2');box(x-.56,1.16,z+.38,.21,.33,.03,'#9faeac')}
 if(style==='shop'||style==='festive')box(x+.68,1.08,z+.37,.35,.33,.3,'#d4b26e');
}

// Georgian facades, Cafe, guesthouse and shops
building(-13,-15,8.5,7,7.9,'#b47e63','#3b685f');
building(13,-15,8.5,7,7.9,'#c9b798','#7a473d');frontSign(13,2.46,-11.12,'THE LONDON HOTEL',.34);
building(-22,-13,7,7,7.6,'#b5a589','#8b403a');frontSign(-22,2.47,-9.13,'MARKET',.46);
building(22,-13,7,7,7.4,'#9eada4','#335f64');frontSign(22,2.47,-9.13,'PHARMACY',.39);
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
cyl(0,0,0,2.55,.24,'#c1baa6',22);cyl(0,.24,0,2.42,.37,'#b4b1a0',22);cyl(0,.61,0,2.12,.04,'#6ea6ad',20);cyl(0,.66,0,.68,1.3,'#b6b4a4',16,.3);cyl(0,1.78,0,1.08,.18,'#d1c9b7',20);cyl(0,1.97,0,.93,.045,'#79afbb',20);cyl(0,2.03,0,.18,.5,'#afd3d0',10);
obstacles.push([-2.5,2.5,-2.5,2.5]);for(let [x,z] of [[-7,-7],[7,-7],[-8,5],[8,5],[-14,-2],[14,-2],[-14,13],[14,13]])tree(x,z,.9);
for(let [x,z] of [[-5,-5],[5,-5],[-6,6],[6,6],[-11,12],[11,12]])lamp(x,z);bench(-5,4);bench(5,4);bench(-7,-4);bench(7,-4);
// Red telephone box
box(-6,0,9,1.28,2.82,1.28,'#b52c2d');box(-6,2.76,9,1.36,.36,1.36,'#d3453a');for(let y=.72;y<2.3;y+=.46){box(-6-.3,y,9.65,.46,.36,.03,'#7fadb0');box(-6+.3,y,9.65,.46,.36,.03,'#7fadb0')}obstacles.push([-6.8,-5.2,8.3,9.8]);
// double-decker London bus
box(-12,.47,16,5.9,2.95,2.15,'#bc3236');box(-12,1.79,16,6.04,.12,2.22,'#a42f30');for(let x=-14.35;x<-9.5;x+=.84){for(let y of [.98,2.22])box(x,y,17.1,.65,.78,.04,'#799ca1')}box(-8.97,.85,16, .06,.92,1.8,'#7c9c9b');for(let x of [-14,-10]){box(x,0,16,.85,.65,2.28,'#384441');box(x,.15,17.15,.44,.42,.14,'#949e97')}frontSign(-12,3.27,17.14,'24 · WESTMINSTER',.22);obstacles.push([-15.2,-8.8,14.5,17.4]);
// cafe terrace
for(let x of [-15.4,-10.8]){cyl(x,0,-8.7,.075,.97,'#364e49');cyl(x,.94,-8.7,.68,.11,'#bf9867',12);cyl(x,1.05,-8.7,.07,1.58,'#7a6044');cyl(x,2.63,-8.7,1.05,.4,'#d9ba85',10,.12);for(let d of [-1,1]){box(x+d*.98,.45,-8.7,.55,.12,.55,'#8c674b');box(x+d*.98,0,-8.7,.12,.46,.12,'#405045');}}
person(-11.6,-7.1,'#648574','#d9a878','barista');person(2,-8.5,'#475e82','#bc8c60','museum');person(10,11,'#a14a47','#e5b97d','traveller');person(-3,10,'#6a8990','#e6b991','local');person(9,-8,'#344b63','#b68156','hotel');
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
for(let x of [-15.4,-10.8]){
 for(let d of [-1,1]){cyl(x+d*.27,1.05,-8.58,.115,.018,'#ece4d1',12);cyl(x+d*.27,1.07,-8.58,.074,.13,'#f2e7cc',10,.088);cyl(x+d*.27,1.202,-8.58,.075,.006,'#87603d',10);box(x+d*.98,.6,-9,.50,.55,.13,'#8c6851');}
}
for(let i=0;i<9;i++){let x=-16.45+i*.83;face([[x,2.97,-11.02],[x+.83,2.97,-11.02],[x+.83,2.63,-9.28],[x,2.63,-9.28]],i%2?'#eddbba':'#637c5a');box(x+.41,2.45,-9.29,.81,.18,.06,i%2?'#eddbba':'#637c5a');}
box(-16,0,-8.02,.72,.065,.54,'#6a5845');box(-16,.06,-8.02,.65,1.02,.11,'#594836');plaque(-16,.27,-7.94,.53,.69,'#293e35','MENU',.13);
frontSign(-13,2.47,-10.74,'BLOOMSBURY CAFÉ',.35);
for(let [x,z] of [[-16.8,-9.8],[-9.2,-9.8],[9.5,-10.6],[16.5,-10.6]]){cyl(x,0,z,.34,.42,'#8f694e',12,.42);ball(x,.60,z,.38,'#6a8956');for(let j=0;j<3;j++)ball(x-.2+j*.2,.91,z,.09,'#cf957c');}
// street name, traffic bollards, bins, flower planters
box(5.2,0,-6.5,.11,2.85,.11,'#40514b');plaque(5.2,2.41,-6.5,1.8,.42,'#f0e6d2','GREAT RUSSELL ST',.14,'#334842');
for(let x=-17;x<=17;x+=5){for(let z of [13.8]){cyl(x,0,z,.11,.92,'#42564d',10,.09);ball(x,.96,z,.13,'#42564d');}}
for(let [x,z] of [[-8,11],[8,11],[-8,-5],[8,-5]]){cyl(x,0,z,.27,.79,'#3e574e',12);cyl(x,.79,z,.33,.12,'#34483d',12);box(x,.64,z+.27,.25,.10,.06,'#27382f');}
for(let [x,z] of [[-3.7,5],[3.7,5],[-3.7,-4],[3.7,-4]]){box(x,0,z,1.65,.48,.75,'#b0a58b');for(let j=0;j<5;j++){ball(x-.64+j*.32,.62,z,.24,'#637e4e');ball(x-.64+j*.32,.85,z,.09,j%2?'#ddb56e':'#bf7d83');}}
plaque(-6,2.51,9.69,1.1,.23,'#e4ccaf','TELEPHONE',.14,'#542b29');
for(let dx of [-.64,.64]){box(-6+dx,0,9,.08,2.78,1.31,'#8a252b');for(let k=0;k<3;k++)box(-6+dx,.75+k*.52,9,.04,.39,.87,'#8eaeaf');}
box(-6,0,9.71,1.12,.23,.10,'#8d2928');
// double decker tyres, headlamps, route board
for(let x of [-14,-10]){cyl(x,.19,16,.42,.43,'#292f31',12);box(x,.13,17.15,.34,.34,.07,'#858d8f');}
for(let z of [15.33,16.66]){box(-8.96,.86,z,.08,.28,.31,'#eac98d');box(-15.0,.78,z,.08,.28,.25,'#8e1b26');}
box(-12,1.92,17.12,5.6,.1,.04,'#f6e5ca');
// Soft contact shadows: flattened translucent geometry, so they follow the camera in 3D.
function shadow(x,z,rx,rz){for(let k=0;k<3;k++){let v=[],a=1-k*.23;for(let i=0;i<20;i++){let t=2*Math.PI*i/20;v.push([x+rx*a*Math.cos(t),.026+k*.0004,z+rz*a*Math.sin(t)])}face(v,'rgba(56,54,42,0.09)')}}
shadow(0,0,3.3,2.8);shadow(-6,9,1.05,.92);shadow(-12,16,3.3,1.4);
for(let [x,z] of [[-7,-7],[7,-7],[-8,5],[8,5],[-14,-2],[14,-2],[-14,13],[14,13]])shadow(x+.4,z-.2,1.6,1.35);
for(let [x,z] of [[-11.6,-7.1],[2,-8.5],[10,11],[-3,10],[9,-8]])shadow(x,z,.38,.27);
// phone box, café cup and museum object vocabulary
function spot(id,x,y,z,emoji,english,zh,isWord=false){points.push({id,x,y,z,emoji,english,zh,isWord})}
spot('museum',0,4.72,-10.8,'🏛️','Museum','博物馆');spot('cafe',-13,2.95,-7.1,'☕','Café','咖啡店');spot('hotel',13,3.15,-8.3,'🛎️','Hotel','酒店');spot('transport',14,4.9,8.5,'🚇','Tube','地铁问路');spot('airport',-19,4.7,5.8,'🛬','Airport','机场 & 入境');spot('shopping',-22,3,-8.5,'🛍️','Market','购物');spot('emergency',22,3,-8.5,'✚','Pharmacy','紧急求助');spot('fountain',0,2.85,0,'','fountain','喷泉',true);spot('phone',-6,3.45,9,'','phone box','电话亭',true);spot('bus',-12,3.86,16,'','double-decker bus','双层巴士',true);spot('bench',5,1.6,4,'','bench','长椅',true);spot('menu',-16,1.7,-8,'','menu','菜单',true);spot('street sign',5.2,3.2,-6.5,'','street sign','路牌',true);
// Seven distinct miniature destinations. Stylised educational reconstructions, not exact floor plans.
const district=(cx,ground='#d1c6ad')=>box(cx,-.14,0,48,.13,46,ground);
function wallArt(x,y,z,w,h,colors){box(x,y,z,w+.23,h+.23,.14,'#b2884a');box(x,y+.115,z+.09,w,h,.09,'#e3d6b5');for(let i=0;i<colors.length;i++){let yy=y+.17+(h-.12)*i/colors.length;box(x,yy,z+.15,w-.13,(h-.12)/colors.length,.02,colors[i])}ball(x-.23,y+h*.58,z+.19,.22,'#e6c77a')}
function roundel(x,y,z,t){box(x,y-.32,z,2.85,.56,.15,'#273b66');frontSign(x,y-.02,z+.11,t,.22);cyl(x,y+.25,z,.39,.08,'#bd3336',20)}
// Tube: ticket gate, tiled platform, route board, red and cream train.
district(100,'#a8a99f');box(100,0,-14,31,5.8,.45,'#e2dfd2');
for(let y=.5;y<5.5;y+=.55)box(100,y,-13.7,30,.025,.08,'#b7b7a9');
for(let x=85;x<=115;x+=2)box(x,0,-13.67,.025,5.5,.03,'#bfc0b4');
box(100,3.8,-13.6,30,.5,.1,'#95714d');frontSign(100,4.9,-13.45,'OXFORD CIRCUS · BAKERLOO LINE',.44,'#263b43');
box(100,0,-8,30,.13,3.5,'#898c87');box(100,.14,-6.3,30,.055,.25,'#e9bf35');box(100,-.01,-10,30,.08,.3,'#303b40');
for(let x=88;x<=112;x+=6){box(x,.25,-10.1,5.8,3.1,2.3,'#e8e4d7');box(x,.25,-8.9,5.8,.78,.1,'#b63837');for(let dx of [-1.9,0,1.9])box(x+dx,1.55,-8.85,1.42,1.25,.08,'#536c78')}
for(let x=96;x<=104;x+=2){box(x,0,5,1.1,1.35,1.35,'#7d9290');box(x,1.37,5,.8,.12,.65,'#273e45');box(x,1.49,5,.32,.04,.28,'#81ad74')}
plaque(100,2,-4.5,5.9,1.1,'#20374e','NORTHBOUND  ·  BAKER STREET',.26);
person(102,1,'#2f4d70','#e0b174','station');spot('transport',100,3,-4,'🚇','Bakerloo line','地铁任务');spot('tap',96,2,5,'','tap in','刷卡进站',true);spot('platform',109,3,-7,'','platform','站台',true);
// Baker Street: 221B facade, street, magnifying glass and traditional townhouse.
district(200,'#c7bba2');building(200,-9,10,6,8.3,'#a97a5c','#475f51');building(188,-9,9,6,7.5,'#b7a28a','#5f5146');building(212,-9,9,6,7.5,'#ac8c72','#6a4c3d');
box(200,0,-5.5,1.7,3.1,.21,'#263c37');for(let y=.25;y<2.5;y+=.6)box(200,y,-5.35,1.36,.44,.03,'#3f5143');box(200.46,1.35,-5.18,.13,.13,.13,'#ccad69');plaque(200,2.6,-5.32,1.25,.42,'#273a36','221B',.28);
plaque(200,3.65,-5.23,5.8,.63,'#e8e6d4','BAKER STREET',.29,'#203930');lamp(195,0);tree(207,1,.9);person(203,-2,'#384954','#e5bb83','detective');box(200,-.02,9,44,.05,5,'#798482');for(let x=182;x<220;x+=4)box(x,.01,9,2.1,.025,.1,'#eadcc0');
spot('directions',200,3.25,-4.8,'🔎','221B Baker Street','侦探问路');spot('door',200,1.5,-5,'','front door','正门',true);
// British Museum Great Court, concentric glass canopy, cases and porcelain.
district(300,'#e5e1d6');box(300,0,-12,25,6.6,.5,'#ddd7c9');for(let x=288;x<=312;x+=3)cyl(x,0,-10.9,.28,6.2,'#e6e1d3',12);
for(let x=286;x<=314;x+=2.2){for(let z=-11;z<=8;z+=3.5){let f=(xx,zz)=>8.7+1.7*Math.cos((xx-300)/15*Math.PI/2)*Math.cos((zz+2)/13*Math.PI/2);face([[x,f(x,z),z],[x+2.12,f(x+2.12,z),z],[x+1.1,f(x+1.1,z+3.5),z+3.5]],'rgba(195,221,224,.6)','#f9faf3')}}
cyl(300,0,-7,4.6,5.5,'#d1c8b6',32);cyl(300,5.5,-7,4.9,.38,'#e8e1d3',32);frontSign(300,4.5,-2.33,'GREAT COURT',.4,'#293d3d');
for(let i=0;i<3;i++){let x=290+10*i;box(x,0,2,3.6,1.1,2.1,'#cbc6b7');box(x,1.1,2,3.6,.10,2.1,'#303b41');if(i===0){box(x,1.2,2,.98,1.55,.39,'#3a4343',-.08);for(let j=0;j<6;j++)box(x,1.4+j*.19,2.23,.74,.02,.02,'#a3aca2');}else{for(let j=-1;j<=1;j++){cyl(x+j*.83,1.23,2,.27,.2,'#e9e3c8',16,.36);cyl(x+j*.83,1.43,2,.36,.46,'#d7e3df',16,.2);cyl(x+j*.83,1.88,2,.20,.22,'#4d7e9b',16,.29)}}}
plaque(290,1.5,4,3,.4,'#384844','ROSETTA STONE',.20);plaque(310,1.5,4,3,.4,'#384844','CHINESE CERAMICS',.18);
person(304,3,'#547c76','#b7855e','museum');spot('museum',300,4,-2.2,'🏛️','Great Court','大英博物馆');spot('stone',290,2.9,2,'','Rosetta Stone','罗塞塔石碑',true);spot('porcelain',310,3,2,'','porcelain','瓷器',true);
// National Gallery: salon with framed landscapes, skylight and velvet benches.
district(400,'#b8a083');box(400,0,-13,30,7.8,.4,'#733f52');box(385,0,-3,.4,7.8,20,'#6a394d');box(415,0,-3,.4,7.8,20,'#6a394d');box(400,0,-12.65,30,.5,.1,'#dac9af');box(400,7,-12.64,30,.45,.12,'#e3d2b5');
for(let i=0;i<5;i++)wallArt(390+i*5,2,-12.58,3.5,3.0,[['#6c98aa','#baccbd','#8b9979','#545f46'],['#44596d','#a7b999','#d7bf79','#5d5942']][i%2]);
for(let x=389;x<416;x+=7){box(x,.02,2,3,.68,1,'#9b6b4a');box(x,.69,2,3.1,.17,1.1,'#6f433e')}
person(403,-3,'#633d59','#e3be88','gallery');frontSign(400,6.05,-12.48,'THE NATIONAL GALLERY',.53,'#ecdbb8');spot('gallery',400,3.3,-7,'🖼️','National Gallery','国家美术馆');spot('painting',395,5.1,-11.9,'','painting','画作',true);
// York, Shambles-inspired timbering, wand shop, tavern & tables.
district(500,'#b8a084');for(let i=-2;i<=2;i++){let x=500+i*7;building(x,-8,6.6,6.5,7.6,'#dfc8a4',i===0?'#773e39':'#40574e','#e9d9bd','#57574f');for(let yy=3;yy<7;yy+=2){box(x,yy,-4.52,6.65,.16,.14,'#694735');for(let dx of [-2.7,-1.4,0,1.4,2.7])box(x+dx,yy,-4.42,.16,1.83,.11,'#614733');for(let d of [-1,1])face([[x+d*2.7,yy,-4.29],[x+d*.18,yy+1.9,-4.29],[x+d*.30,yy+1.9,-4.29],[x+d*2.84,yy,-4.29]],'#634737')}}
frontSign(500,2.43,-4.26,'THE SHAMBLES TAVERN',.26);frontSign(507,2.43,-4.26,'WAND & BOOKS',.33);plaque(493,3.02,-4.23,5.3,.4,'#f2e0b8','YORK',.28,'#423a31');
for(let x of [498,502]){cyl(x,0,0,.11,.87,'#73523c');cyl(x,.88,0,.74,.1,'#b5895b',12);cyl(x,.99,0,.26,.06,'#e8dec9');ball(x,1.12,0,.18,'#ac7544');bench(x,1.4)}
lamp(495,3);person(502,-1,'#386052','#ca976e','waiter');spot('restaurant',500,3.0,-3.8,'🍽️','York tavern','约克魔法小巷用餐');spot('wand',507,3.1,-3.8,'','wand','魔杖',true);
// Cambridge river, college silhouette and punt with pole.
district(600,'#88a36c');box(600,.01,-1,13,.025,37,'#558d8b');for(let z=-17;z<=17;z+=2.5)box(600+(z%3)*1.3,.045,z,3.8,.009,.075,'#96b4a0');
box(600,0,-15,23,1.2,3,'#b4a78b');for(let x of [592,608]){box(x,1.2,-15,6,7,4,'#bdac8a');roof(x,8.2,-15,6.3,4.4,2,'#6b6a57');for(let d of [-1,1]){box(x+d*1.3,3,-12.9,.75,2.15,.04,'#536a6b');cyl(x+d*2.5,8,-14.9,.2,1.9,'#a08e6a',8,.04)}}
for(let x of [589,611])for(let z of [-10,0,10])tree(x,z,1.1);
for(let pos of [[598,1],[603,-6]]){let [x,z]=pos;box(x,.08,z,2.0,.3,6.2,'#8a623b',.14);box(x,.38,z,1.72,.08,5.6,'#c1a279',.14);for(let zz of [-1.8,.25,2])box(x,.45,z+zz,1.66,.17,.38,'#a47a4a',.14);}
person(598,3,'#476a69','#d6a878','guide');box(599,.3,3,.07,4.7,.07,'#c9aa75');plaque(608,1.45,8,4.6,.8,'#38594d','CAMBRIDGE PUNTING',.23);
spot('punting',608,2.7,8,'🛶','River Cam','剑桥撑篙船');spot('punt',598,2.5,1,'','punt','撑篙船',true);spot('pole',599,4.1,3,'','pole','撑篙',true);
// National Rail concourse, train, platform signs
district(700,'#b1aaa0');box(700,0,-14,30,7,.6,'#b89c79');for(let x=685;x<=715;x+=5){cyl(x,0,-12,.35,7,'#6d7770',10);roof(x,7,-13,4.7,4,1.6,'#9eaea9')}
plaque(700,4.8,-13.55,12,1.2,'#233c4c','KING’S CROSS  ·  DEPARTURES',.42);box(700,2,-9,8.8,2.3,.18,'#263d48');frontSign(700,3.76,-8.87,'YORK     DIRECT',.31,'#f4c96c');frontSign(700,3.03,-8.87,'CAMBRIDGE     DIRECT',.28,'#f4c96c');frontSign(700,2.42,-8.87,'CHECK PLATFORM DISPLAY',.20);
for(let x=692;x<709;x+=5){box(x,.23,-12.1,4.8,3.7,2,'#717d90');box(x,.24,-11.04,4.8,.45,.07,'#d69852');for(let dx of [-1.5,0,1.5])box(x+dx,1.7,-10.97,1.05,1.25,.025,'#b9d0d4')}
person(697,2,'#394e73','#a26f50','rail');spot('rail',700,3,-8.7,'🚆','King’s Cross','火车去约克与剑桥');spot('timetable',705,4,-8.7,'','departure board','发车信息屏',true);


// Christmas research trail: miniature market, independent seasonal simulation.
district(800,'#c5c7bc');for(let i=-2;i<=2;i++){let x=800+i*7;building(x,-8,6.7,6.5,7.3,'#d5b693','#663e39','#f0ddbd','#53585a');for(let y=3.1;y<7;y+=2){box(x,y,-4.65,6.5,.14,.1,'#74513b');for(let dx of [-2.5,0,2.5])box(x+dx,y,-4.52,.15,1.9,.08,'#74513b')}for(let j=0;j<8;j++)ball(x-2.8+j*.8,2.75,-4.3,.075,'#ffd68d')}
for(let x of [791,809]){box(x,0,0,4,2.3,3.2,'#8e623e');roof(x,2.3,0,4.3,3.5,1.0,'#7c3239');box(x,.72,1.66,3.7,.13,.5,'#c9b585');for(let i=0;i<5;i++)ball(x-1.6+i*.8,2.45,1.7,.11,'#ffdf93');}
plaque(791,1.9,1.74,3.6,.35,'#314b3e','WANDS & GIFTS',.19);plaque(809,1.9,1.74,3.7,.35,'#314b3e','HOT CHOCOLATE',.19);
cyl(800,0,0,.51,.71,'#7a5540',10);for(let j=0;j<7;j++){let rr=2.3-j*.29;cyl(800,.72+j*.7,0,rr,.95,'#2c654a',16,.1);for(let a=0;a<7;a++){let t=a*2*Math.PI/7+j;ball(800+rr*.85*Math.cos(t),1+j*.7,rr*.85*Math.sin(t),.10,a%2?'#d9b84e':'#b54743')}}
ball(800,5.8,0,.27,'#e9b945');for(let i=0;i<4;i++){box(798+i*.8,.03,2.9,.65,.64,.62,i%2?'#7c3f42':'#b18c46');box(798+i*.8,.04,3.23,.11,.65,.03,'#f1d296');}
for(let x of [786,814])lamp(x,4);person(793,3,'#73434b','#e0a976','festive');person(808,4,'#345d4c','#be875a','shop');
frontSign(800,2.43,-4.28,'MAGICAL YORK · WINTER QUEST',.28);
spot('christmas',800,3.1,2.5,'🎄','Christmas Quest','圣诞魔法研学');spot('gift',791,3.6,1.8,'','gift wrapping','礼品包装',true);spot('chocolate',809,3.6,1.8,'','hot chocolate','热巧克力',true);spot('christmas',512,3.2,-3.8,'🎄','Christmas','圣诞彩蛋');

// Westminster, from the south bank: the textbook landmark comes alive.
// A stylised geographical study model, not a survey-accurate recreation.
district(900,'#a9afaa');
box(900,.01,-2,47,.055,13,'#628f99');for(let i=0;i<28;i++){let x=878+(i*7.31)%44,z=-8+(i*2.17)%12;box(x,.072,z,2.3+(i%4)*.6,.012,.055,'#a3c1bf')}
box(900,.02,9,47,.14,9,'#d1c9b5');box(900,.16,5.2,46.8,.68,.42,'#a6a29a');for(let x=878;x<=922;x+=2.5)box(x,.18,5.1,.2,.95,.5,'#a5a499');
// Parliamentary riverside Gothic facade
box(890,0,-13.5,18,6.8,5.5,'#bca276');box(890,6.8,-13.5,18.3,.22,5.7,'#d9c59b');
for(let xx=881.5;xx<900;xx+=1.22){for(let yy of [1.15,3.6,5.4]){box(xx,yy,-10.7,.56,1.32,.09,'#626e6a');box(xx,yy,-10.56,.065,1.36,.10,'#d9c39b');box(xx,yy+1.35,-10.52,.85,.13,.12,'#d3b98b')}box(xx,0,-10.48,.13,6.8,.2,'#c9b182')}
for(let xx of [882,888,894,899]){box(xx,0,-12.7,1.55,8.9,1.85,'#b99d74');for(let yy of [2,4.6,7])box(xx,yy,-11.72,1.72,.18,.14,'#d4b984');roof(xx,8.9,-12.7,1.95,2.05,1.2,'#72786c');cyl(xx,10,-12.7,.07,.9,'#a68c63',6,.02)}
// Elizabeth Tower: stepped tower, carved vertical details, recognisable clock face.
box(900,0,-13.6,4.1,12,4.1,'#bd9f6d');
for(let y of [1,3.8,6.7,9.5,11.8]){box(900,y,-13.6,4.3,.22,4.3,'#d3b580');for(let x of [898.4,899.5,900.5,901.6])box(x,y+.3,-11.49,.19,1.7,.09,'#5f665f')}
for(let x of [898.05,901.95])box(x,.1,-11.38,.32,11.7,.32,'#d1b784');
box(900,12,-13.6,4.7,3.4,4.7,'#d9c198');box(900,12.37,-11.18,3.5,2.5,.1,'#8e784e');box(900,12.62,-11.08,2.7,2.07,.08,'#e8e3cc');frontSign(900,13.68,-10.98,'◷',1.75,'#383d3e');
for(let x of [898,902]){box(x,12,-11.18,.23,3.2,.24,'#a89062');cyl(x,15.4,-11.4,.15,.85,'#b59968',8,.025)}
box(900,15.45,-13.6,4.9,.27,4.9,'#ae986b');roof(900,15.7,-13.6,4.6,4.6,3.35,'#55675f');cyl(900,19.0,-13.6,.2,1.1,'#b89c69',8,.04);
plaque(900,4,-10.5,4.6,.62,'#4a584f','ELIZABETH TOWER',.23);
// Westminster Bridge: stone piers, green arches, walkways, lamps and traffic.
for(let x of [905,910,915,920]){box(x,0,-2.75,.7,1.4,3.4,'#b0afa3');}
for(let xx=905;xx<=920;xx+=.55){let t=((xx-905)%5)/5;let a=Math.sin(t*Math.PI)*.8;box(xx,1.22-a,-2.7,.61,.6+a,2.3,'#668772')}
box(913,1.82,-2.7,22,.43,3.5,'#81928b');box(913,2.25,-.97,22,.42,.15,'#a9b9a6');box(913,2.25,-4.42,22,.42,.15,'#a9b9a6');for(let x=903;x<=923;x+=4)cyl(x,2.63,-.99,.06,1.3,'#384e45',8);
for(let x of [909,917]){box(x,2.25,-2.7,2.9,1.27,1.35,'#bb3339');for(let dx of [-.9,0,.9])box(x+dx,2.86,-1.99,.65,.48,.05,'#9ab3bd')}
// South-bank textbook stand, viewpoint and photo moment
box(900,.15,9.3,3.8,.86,1.7,'#756052');box(900,1.01,9.3,3.96,.12,1.8,'#b49b77');box(900,.99,9.3,1.18,.09,.85,'#e8e3ce',-.09);box(900,1.11,9.35,.6,.09,.69,'#8cafba',-.09);
person(896,8,'#587a8a','#dcae81','traveller');lamp(893,6.8);tree(910,11,1);tree(884,12,.95);
spot('landmarks',900,3.1,8.9,'📖','Textbook to the World','课本里的大本钟');spot('bigben',900,14.2,-10.6,'','Big Ben','大本钟',true);spot('bridge',916,3,-.9,'','Westminster Bridge','威斯敏斯特桥',true);spot('thames',905,1.35,3.8,'','River Thames','泰晤士河',true);


function npc(id,x,z,name,role,emoji='💬'){points.push({id,x,y:3.22,z,emoji,english:name,zh:role,isWord:false,npc:true})}
person(-18,8,'#364e70','#d8a975','security');npc('immigration',-18,8,'Border officer','入境官 · 对话','💬');
person(-21,8,'#768b74','#ba865e','station');npc('baggage',-21,8,'Airport staff','行李服务员 · 对话');
person(22,-7,'#607869','#e9b57a','museum');npc('emergency',22,-7,'Pharmacist','药店人员 · 对话');
npc('cafe',-11.6,-7.1,'Barista','咖啡师 · 对话','☕');
npc('hotel',9,-8,'Receptionist','酒店前台 · 对话');
npc('transport',102,1,'Tube staff','地铁站务员 · 对话','🚇');
npc('directions',203,-2,'The Detective','贝克街侦探 · 对话','🔎');
npc('museum',304,3,'Museum guide','博物馆向导 · 对话');
npc('gallery',403,-3,'Gallery guide','艺术馆向导 · 对话');
npc('restaurant',502,-1,'York waiter','约克服务员 · 对话');
npc('punting',598,3,'Punt guide','剑桥向导 · 对话','🛶');
npc('rail',697,2,'Rail staff','火车站务员 · 对话');
npc('christmas',793,3,'Gift seller','节日礼品商人 · 对话','🎄');
npc('landmarks',896,8,'Traveller','旅伴 · 对话','📷');

// Pocket-world depth: pavement blocks, kerbs, alley returns and handmade seasonal props.
function cobbles(cx,z0,z1,w=25,c=['#c8bca3','#c0b39c','#d9ccb3','#b8ae99']){for(let z=z0;z<z1;z+=.95){const iz=Math.round(z*10);for(let ix=-Math.floor(w/2);ix<Math.floor(w/2);ix++){let x=cx+ix+.43*(Math.round(z/.95)&1);if(Math.abs(x-cx)>w/2)continue;let t=Math.abs(ix*17+iz*31)%c.length;face([[x,.025,z],[x+.93,.025,z],[x+.93,.025,z+.87],[x,.025,z+.87]],c[t]);}}}
cobbles(200,-4,7,29);cobbles(500,-3,12,32);cobbles(800,-4,14,32,['#b6b0a2','#c3bba8','#ded8c2','#c2c3b9']);
for(let [cx,zz] of [[200,7],[500,10],[800,11]]){for(let x=cx-18;x<cx+18;x+=1.45)box(x,.03,zz,1.4,.12,.27,'#b4a99a');}
// 221B gets Victorian doorway detailing and brick depth on the foreground.
for(let x=196;x<=204;x+=.6)for(let y=3.1;y<7.5;y+=.37){box(x,y,-5.44,.55,.025,.025,'#96775e')}
for(let d of [-1,1]){cyl(200+d*.95,.10,-5.01,.11,2.75,'#bcb99e',10);box(200+d*.95,2.83,-5.01,.25,.14,.28,'#d5c6a9')}
roof(200,3.06,-5.17,2.5,.78,.43,'#526052');plaque(197,2.37,-5.37,1.5,.58,'#394d42','221B',.27);
for(let x of [196,204]){box(x,0,1,.6,.45,.7,'#815c45');ball(x,.85,1,.42,'#52755b');}
for(let x of [884,916]){lamp(x,5.8);tree(x,14,.72)}
// King's Cross fiction-inspired luggage trolley and brick arch photo stop.
box(710,0,-4.7,5.0,4.5,.55,'#aa6a4d');for(let yy=.35;yy<4.2;yy+=.3)box(710,yy,-4.39,5,.02,.02,'#d1ad89');
plaque(710,3.85,-4.34,3.2,.58,'#354b44','MAGIC PLATFORM',.24);
box(710,.04,-3.4,1.42,.15,.9,'#606b6e');for(let dx of [-.5,.5]){box(710+dx,0,-3.05,.3,.31,.34,'#344241');box(710+dx,0,-3.75,.3,.31,.34,'#344241')}
box(710,.21,-3.4,1.1,.6,.66,'#8f6548');box(710,.81,-3.4,.86,.49,.59,'#a77b53');box(710,1.3,-3.4,.55,.31,.45,'#5d584c');
spot('rail',710,3.2,-3.35,'✨','Magic platform','魔法行李打卡');
spot('luggage',710,1.8,-3,'','luggage trolley','行李推车',true);
// Festive York: warm windows, peaked chalets, garland, strings and light points.
const festiveLights=[];
for(let k=-2;k<=2;k++)for(let j=0;j<3;j++){let x=800+k*7+j*1.6-1.6;box(x,3.51,-4.44,.76,.92,.04,'#c6a56a')}
for(let j=0;j<=20;j++){let x=790+j;let y=5.3+.45*Math.cos((x-800)/10*Math.PI);ball(x,y,1.85,.075,j%3===0?'#b75b44':'#f4d18a');festiveLights.push([x,y,1.85])}
for(let j=0;j<7;j++){let x=797.1+j*.83;box(x,1.02,2.7,.38,.31,.31,j%2?'#b34144':'#bdaa68');}
for(let x of [786.3,813.8]){box(x,0,5,.9,.71,.9,'#a66e47');ball(x,1.12,5,.72,'#476b50');for(let j=0;j<4;j++){ball(x+.44*Math.cos(j*1.57),1.25,5+.44*Math.sin(j*1.57),.1,'#dfac51')}}
for(let x of [791,809]){for(let j=-1;j<=1;j++){box(x+j*.65,1.01,1.46,.39,.44,.33,j===0?'#b76646':'#99714e');box(x+j*.65,1.45,1.46,.43,.055,.35,'#ddc89e')}
box(x,2.29,1.7,3.9,.14,.18,'#efdcb1')}
for(let j=0;j<5;j++){let x=800+(j-2)*.6;ball(x,3.3+Math.cos(j)*.6,.15,.09,'#ffd583');}
spot('christmas',792,1.75,1.85,'','a magic wand','魔杖',true);spot('christmas',809,1.65,1.85,'','a cup of cocoa','一杯可可',true);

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
box(1000,9.55,-5,10.6,.75,1.9,'#7c9aa7');for(let x=995;x<=1005;x+=.8){box(x,10.31,-4.03,.055,.66,.06,'#b9cdca');ribbon([x,10.33,-4.0],[x+.75,10.88,-4.0],.06,'#adc4c5');ribbon([x,10.88,-4],[x+.75,10.33,-4],.06,'#adc4c5')}
box(1000,2.18,-5,46,.42,3,'#8398a1');box(1000,2.60,-3.46,45,.55,.10,'#a5b5b4');
for(let side of [-1,1]){let tower=1000+side*7;let prev=[tower,11.0,-3.34];for(let i=1;i<=20;i++){let t=i/20,x=tower+side*t*15,y=2.8+8.1*Math.pow(1-t,1.75),pt=[x,y,-3.34];ribbon(prev,pt,.15,'#a7becc');ribbon([x,y,-3.34],[x,2.7,-3.34],.055,'#b4c6d1');prev=pt}}
for(let x=978;x<1023;x+=3){box(x,1.96,-3.45,2.8,.14,.13,'#516d81')}
for(let xx of [980,986,1015,1021]){box(xx,0,-12,4,4.5+(xx%4)*.8,4,'#918b85');for(let y=1;y<4;y+=.9)box(xx,y,-9.97,3.7,.30,.03,'#6b858d')}
box(1008,.09,2.4,4.9,.38,1.5,'#e2d6b6',.08);box(1008,.48,2.45,3.4,.65,1.2,'#dbd9c8',.08);
person(997,10.8,'#3d6979','#c29670','traveller');npc('towerbridge',997,10.8,'River guide','泰晤士河向导');
spot('towerbridge',1000,7.0,-3,'🌉','Tower Bridge','伦敦塔桥');spot('tower-bridge',1000,10.9,-3.2,'','high-level walkway','高空步道',true);
spot('thames',1005,1.15,6,'','River Thames','泰晤士河',true);spot('camera',997,1.3,10.6,'','camera','拍照设备',true);
// Baker Street arrival: cream grid tiles, navy lettering, benches, yellow exit sign, detector silhouettes.
district(1100,'#78746a');box(1100,0,-11,32,6.4,.9,'#e6d9be');
for(let x=1084;x<1117;x+=.64){box(x,0,-10.51,.022,6.3,.025,'#71695d');}
for(let y=.32;y<6.3;y+=.64)box(1100,y,-10.50,32,.025,.025,'#71695d');
box(1100,5.6,-10.35,32,.72,.12,'#e7dfd2');frontSign(1094,5.93,-10.18,'BAKER STREET',.52,'#233657');plaque(1110,5.7,-10.17,4.0,.48,'#332e2c','WAY OUT  →',.3,'#edc24d');
// Educational original roundel geometry (plain station lettering).
for(let i=0;i<40;i++){let a=i*Math.PI*2/40,b=(i+1)*Math.PI*2/40,R=1.45,r=.95;face([[1100+R*Math.cos(a),3.4+R*Math.sin(a),-10.32],[1100+R*Math.cos(b),3.4+R*Math.sin(b),-10.32],[1100+r*Math.cos(b),3.4+r*Math.sin(b),-10.32],[1100+r*Math.cos(a),3.4+r*Math.sin(a),-10.32]],'#ae3437')}
plaque(1100,3.12,-10.22,4.5,.56,'#29385e','BAKER STREET',.31);
for(let x of [1094,1106]){for(let j=-1;j<=1;j++){box(x+j*.86,.43,-9.65,.80,.13,.74,'#454c4d');box(x+j*.86,.61,-9.98,.80,.62,.12,'#464b4e');box(x+j*.86,0,-9.65,.12,.42,.48,'#3a3d3a');}for(let d of [-1,1])box(x+d*1.35,.48,-9.65,.085,.69,.65,'#d5b341')}
for(let x of [1096,1104]){face([[x-1.55,1.45,-10.23],[x-1.07,3.45,-10.23],[x-.68,3.90,-10.23],[x+.55,3.94,-10.23],[x+.87,3.58,-10.23],[x+1.03,3.20,-10.23],[x+.75,3.0,-10.23],[x+.71,2.75,-10.23],[x+.25,2.65,-10.23],[x+1.17,1.45,-10.23]],'#8a8271');}
box(1100,.01,-5,32,.024,1.3,'#a7a399');box(1100,.05,-4.38,32,.025,.23,'#e9bf39');
person(1108,-6,'#344d68','#d5a575','station');npc('bakerplatform',1108,-6,'Station staff','出站问路');
spot('bakerplatform',1100,4.8,-10.0,'🚇','Baker Street','瓷砖站台');spot('exit',1110,5.95,-10.0,'','Way out','出口',true);
// Cambridge river bridge: Gothic covered stone arch spanning the river, brick college wing.
box(600,0,-12.8,12,.3,2.7,'#a7a18d');for(let i=0;i<25;i++){let a=Math.PI*i/25,b=Math.PI*(i+1)/25;let ox=600,oy=.12;for(let z of [-11.6,-14.1])face([[ox+7*Math.cos(a),oy+3.7*Math.sin(a),z],[ox+7*Math.cos(b),oy+3.7*Math.sin(b),z],[ox+6.3*Math.cos(b),oy+3.0*Math.sin(b),z],[ox+6.3*Math.cos(a),oy+3.0*Math.sin(a),z]],'#beb29a')}
for(let x=594;x<=606;x+=1.7){box(x,3.18,-13,1.62,2.35,2.7,'#b3a990');gothicWindow(x,3.53,-11.6,1.2,1.75,'#d3c1a1','#475c60');box(x,5.55,-11.7,.75,.42,.28,'#d4c19e')}
box(600,5.55,-13,13,.21,2.8,'#a99e87');for(let x of [593,597,603,607])cyl(x,5.7,-11.8,.18,.84,'#baa78b',8,.045)
box(588,0,-9,7.9,7.8,10,'#917d69');for(let z=-12;z<-5;z+=2.1)for(let yy of [2,4.6])box(592,yy,z,.05,1.53,1.04,'#536268');
for(let z of [-11,-8,-5]){box(588,7.8,z,1.2,2.3,1.25,'#795f51');box(588,10.08,z,1.4,.18,1.45,'#b09d80')}
spot('cambridgecollege',600,6.2,-11,'🏰','Bridge of Sighs','叹息桥与学院');spot('cambridgecollege',588,4.6,-4,'🍎','College walk','学院与苹果树');
// Trinity Great Gate / apple tree as separate walkable educational model.
district(1200,'#8c9e74');cobbles(1200,-5,13,20,['#c1b39a','#d1c4a9','#b6a88f']);
box(1200,0,-10.5,22,6.7,6,'#a17a59');for(let y of [2.4,4.7]){for(let x=1191;x<=1209;x+=2){gothicWindow(x,y,-7.45,.95,1.5,'#d0bfa0','#536268');}}
box(1200,0,-7.23,4.6,7.8,.63,'#c0ad8c');gothicWindow(1200,.5,-6.85,2.5,4.8,'#d9cdac','#344b48');
for(let x of [1197.7,1202.3]){box(x,0,-6.8,1.3,8.65,1.3,'#b8a184');box(x,8.65,-6.8,1.4,.37,1.4,'#baac92');for(let d of [-.4,.4])box(x+d,9.02,-6.8,.25,.45,.35,'#c4b79b')}
frontSign(1200,6.25,-6.82,'TRINITY COLLEGE',.27,'#303e3b');
tree(1207,2,1.24);for(let a=0;a<11;a++){let t=a*2.4;ball(1207+1.03*Math.cos(t),3.5+(a%3)*.45,2+Math.sin(t),.12,'#b54a3e')}
plaque(1207,1.12,3.2,3.3,.61,'#3b5e42','NEWTON’S APPLE TREE',.20);person(1205,4,'#80604b','#d7a879','teacher');npc('cambridgecollege',1205,4,'College guide','学院导览');
spot('cambridgecollege',1200,3.65,-6.6,'🎓','Great Gate','剑桥学院');spot('apple-tree',1207,3.1,2,'','apple tree','苹果树',true);
// York magic shop and immersive timber-lined interior
district(1300,'#c1aa85');cobbles(1300,-5,12,26,['#bdad90','#c6b59a','#b2a18a']);
box(1300,0,-10,24,6.5,.5,'#47352e');box(1288,0,-4,.5,6.5,13,'#5d4435');box(1312,0,-4,.5,6.5,13,'#5d4435');
for(let x of [1291,1296,1304,1309]){box(x,.8,-9.55,4.5,4.45,.42,'#755334');for(let y of [1.0,2.15,3.25,4.37]){box(x,y,-9.1,4.52,.12,.95,'#a37b49');for(let j=0;j<5;j++){let xx=x-1.65+j*.78;box(xx,y+.15,-8.72,.46,.48+(j%3)*.12,.34,['#594337','#4b6553','#8b4644','#c3a46d'][j%4]);box(xx,y+.46,-8.53,.23,.04,.03,'#d9b774')}}}
box(1300,0,-2,5.0,1.22,1.8,'#714c36');box(1300,1.23,-2,5.15,.16,1.9,'#a67b52');
for(let i=0;i<6;i++){let x=1297.9+i*.81;box(x,1.4,-1.9,.6,.12,.35,'#d1b483');box(x,1.55,-1.94,.07,.43,.07,'#5d3b2b')}
for(let x of [1294,1306]){cyl(x,1.15,-6.5,.38,.75,'#374e55',12,.23);cyl(x,1.90,-6.5,.24,.10,'#a47e4d',12,.30)}
for(let x of [1294,1300,1306]){box(x,4.5,-6.0,.35,.62,.36,'#d2ac66');roof(x,5.12,-6,.55,.55,.22,'#5b4435')}
frontSign(1300,5.79,-9.6,'THE SHOP THAT MUST NOT BE NAMED',.36,'#ecce8a');
for(let j=0;j<10;j++){let x=1291+j*2;ball(x,5.20,-9.05,.13,'#ffcd7b');festiveLights.push([x,5.20,-9.05]);}
for(let x of [1292.5,1307.5]){for(let j=0;j<6;j++){let a=j*Math.PI/3;ball(x+.38*Math.cos(a),3.85+.38*Math.sin(a),-8.98,.21,'#41664e');}ball(x,3.46,-8.89,.15,'#b63c43');}
person(1303,-1.0,'#7b5148','#d1a075','shop');npc('shopping',1303,-1,'Wand shopkeeper','选择与付款');
spot('shopping',1300,2.5,-0.8,'🪄','Choose your wand','魔杖商店');spot('notebook',1295,2.7,-8.3,'','spell notebook','魔法笔记本',true);
spot('scarf',1306,2.7,-8.3,'','scarf','围巾',true);
plaque(500,1.65,1.8,3.4,.8,'#775334','FISH & CHIPS  ·  PIE',.21);spot('shopping',507,3.7,-3.8,'🪄','Wand shop','进入魔杖店');
// London West End theatre: angled corner, dark curved marquee, rows of art-deco windows.
district(1400,'#8e918e');cobbles(1400,-6,8,27,['#b0a999','#b9b2a4','#a29d91']);
box(1400,0,-11,12.7,8.9,8,'#474b4c');box(1400,2.7,-6.92,12.7,1.08,.24,'#142e52');frontSign(1400,3.24,-6.73,'SONDHEIM THEATRE',.40,'#f1d9a2');
for(let x=1395;x<=1405;x+=1.55){for(let y of [5.9,7.35]){box(x,y,-6.91,1.35,1.16,.1,'#455b6d');box(x,y+.10,-6.78,1.14,.97,.04,'#73909c');box(x,y+.57,-6.72,1.13,.055,.04,'#bec2b6')}}
let marquee=[[-6.6,-7],[-4.3,-6.42],[0,-6.12],[4.3,-6.42],[6.6,-7]];
for(let i=0;i<marquee.length-1;i++){let [a,z]=marquee[i],[b,Z]=marquee[i+1];face([[1400+a,3.9,z],[1400+b,3.9,Z],[1400+b,5.78,Z],[1400+a,5.78,z]],'#23416a');face([[1400+a,3.86,z+.07],[1400+b,3.86,Z+.07],[1400+b,3.62,Z+.07],[1400+a,3.62,z+.07]],'#ab4749')}
frontSign(1400,4.97,-5.99,'Les Misérables',.64,'#f2e4c6');frontSign(1400,4.25,-5.98,'WEST END MUSICAL',.23,'#e2cfad');
for(let x=1394.1;x<=1406;x+=.52)ball(x,3.61,-6.21,.06,'#ffdda1');
for(let x of [1396.5,1400,1403.5]){box(x,.12,-6.91,2.2,2.5,.16,'#192b3b');box(x,.30,-6.76,1.9,2.06,.04,'#536675');box(x,1.3,-6.70,1.8,.075,.08,'#cfb16d')}
building(1388,-10,10,7.5,10.0,'#b5b2a2','#614a46','#ddceb5','#686964');building(1412,-10,10,7.6,10.8,'#996d5a','#405c57','#ccab89','#555b5c');
box(1406,0,-3.6,2.4,2.5,1.4,'#303d50');plaque(1406,2.12,-2.83,2.2,.43,'#263c5b','BOX OFFICE',.25);
person(1404,-1,'#374e64','#cca173','hotel');npc('theatre',1404,-1,'Theatre usher','剧院引导员');
spot('theatre',1400,4.15,-5.8,'🎭','Les Misérables','伦敦西区音乐剧');spot('boxoffice',1406,2.9,-2.7,'','box office','售票处',true);

// Photo-reference additions: York alley, Round Reading Room, and Speedy's-inspired cafe.
district(1500,'#a29a86');cobbles(1500,-14,18,8,['#9d9789','#b6ae9d','#b0aa9c','#837e75']);
for(const d of [-1,1]){
  const x=1500+d*5.5;box(x,0,-1,6.5,7.6,28,d===1?'#756455':'#9b896e');
  for(let y=.3;y<7.5;y+=.38){box(x-d*3.28,y,-1,.04,.025,28,'#c0ac93');for(let z=-14.4+(Math.round(y*100)%2)*.46;z<12.6;z+=.92)box(x-d*3.29,y,z,.037,.31,.025,'#bdad94')}
  // Overhanging upper timber-framed facade, casement windows and side beams.
  box(x-d*.5,3.4,-1,6.35,3.6,27.8,'#e2d5b8');for(let z=-14;z<=12;z+=1.65){box(x-d*3.72,3.4,z,.16,3.63,.15,'#4f4034');
    box(x-d*3.77,4.2,z+.7,.05,1.75,.85,'#354a48');box(x-d*3.80,4.25,z+.7,.05,1.64,.06,'#b2a28b');box(x-d*3.84,5.04,z+.7,.05,.055,.84,'#b2a28b')}
  for(let yy of [3.45,6.95])box(x-d*3.7,yy,-1,.15,.2,28,'#473e33');
  for(let z of [-10,-4,2,8]){box(x-d*3.55,0,z,.13,3.57,.14,'#433c33');}
  for(let z of [-9,-1,7]){box(x-d*2.94,0,z,1.05,2.45,1.82,'#46574c')}
}
// stone alley lantern, cathedral-like gateway and medieval street depth
box(1500,0,-15,6.4,7,1.4,'#a09279');gothicWindow(1500,.4,-14.2,3.25,5.4,'#c7b699','#566259');
for(let z of [-7,1,9]){for(let x of [1497.9,1502.1]){box(x,3.18,z,.29,.10,.11,'#48433b');box(x,2.8,z,.31,.38,.28,'#e7bc65');roof(x,3.18,z,.45,.45,.18,'#514639')}}
// Winter study edition: overhead warm fairy lights, wreaths and evergreen garlands.
for(let z of [-8,-1,6]){
 for(let j=0;j<17;j++){let x=1498.25+j*.22,y=4.55-.30*Math.sin(j/16*Math.PI);ball(x,y,z,.055,j%4===0?'#c34c48':'#ffdb91');festiveLights.push([x,y,z]);}
 for(const d of [-1,1]){let xx=1500+d*1.97;for(let j=0;j<8;j++){let a=j*Math.PI/4;ball(xx,2.3+.32*Math.sin(a),z+.32*Math.cos(a),.18,'#3f654c');}ball(xx-d*.09,2.0,z,.12,'#c34c48');}
}
plaque(1500,5.7,-13.99,4.9,.48,'#243e39','CHRISTMAS IN YORK',.25);
spot('christmas',1500,3.5,-7,'🎄','Christmas lantern trail','圣诞魔法彩蛋');
person(1501.0,-3.5,'#625345','#c1a075','shop');npc('yorkalley',1501.0,-3.5,'Street guide','魔法小巷问路');
spot('shopping',1498.4,-0+2.6,1,'🪄','Wand shop','进去购物');spot('restaurant',1501.7,2.25,-1.4,'🍽️','Tavern','去吃午餐');spot('yorkalley',1500,4.15,-11,'✨','Explore the Shambles','约克古巷');
// Circular Reading Room: azure radial dome cells, fine gold outlines, annular shelves.
district(1600,'#d3c5a7');const domeR=10.8, N=36;
for(let i=0;i<N;i++){let a=i*2*Math.PI/N,b=(i+1)*2*Math.PI/N;let pt=(ang,r,y)=>[1600+r*Math.cos(ang),y,r*Math.sin(ang)];
 for(let y of [0,3.0]){face([pt(a,10,y),pt(b,10,y),pt(b,10,y+2.9),pt(a,10,y+2.9)],'#554437');
  for(let sh=.5;sh<2.6;sh+=.5){face([pt(a,9.91,y+sh),pt(b,9.91,y+sh),pt(b,9.91,y+sh+.09),pt(a,9.91,y+sh+.09)],'#b48758');
   for(let j=0;j<5;j++){let q=a+(b-a)*j/5,rr=q+(b-a)/5*.82;face([pt(q,9.78,y+sh+.12),pt(rr,9.78,y+sh+.12),pt(rr,9.78,y+sh+.42),pt(q,9.78,y+sh+.42)],['#a18168','#75564a','#405b5d','#b3a080','#a48963'][(i+j)%5])}}}
 face([pt(a,10.08,5.9),pt(b,10.08,5.9),pt(b,10.08,9.2),pt(a,10.08,9.2)],'#e7dcc7');
 face([pt(a+.035,9.98,6.24),pt(b-.035,9.98,6.24),pt(b-.035,9.98,8.8),pt((a+b)/2,9.98,9.2),pt(a+.035,9.98,8.8)],'#9dbcc8');
 for(let k=0;k<7;k++){let p=k/7*Math.PI/2,q=(k+1)/7*Math.PI/2,r=domeR*Math.cos(p),R=domeR*Math.cos(q),y=9+6.8*Math.sin(p),Y=9+6.8*Math.sin(q);
 face([pt(a,r,y),pt(b,r,y),pt(b,R,Y),pt(a,R,Y)],i%2?'#819cac':'#98adba');
 face([pt(a,r-.019,y),pt(a+.019,r-.019,y),pt(a+.019,R-.019,Y),pt(a,R-.019,Y)],'#dfc89b');
 if(k===0||k===3)face([pt(a,r-.07,y+.04),pt(b,r-.07,y+.04),pt(b,r-.08,y+.11),pt(a,r-.08,y+.11)],'#d8bf86');}
}
cyl(1600,0,0,1.7,.8,'#8e6746',24);cyl(1600,.80,0,1.85,.16,'#b08b62',24);
for(let i=0;i<8;i++){let a=i*Math.PI/4,x=1600+5.35*Math.cos(a),z=5.35*Math.sin(a);box(x,0,z,2,.82,1.3,'#795b43',a);box(x,.82,z,2.11,.12,1.4,'#ad865d',a);box(x,.95,z,.9,.075,.65,'#d9c8a4',a);cyl(x+.45,.95,z,.055,.45,'#c6a46e',10);box(x+.45,1.4,z,.37,.14,.21,'#516e5b')}
person(1603,-1.6,'#547166','#b59069','museum');npc('readingroom',1603,-1.6,'Reading Room guide','阅览室向导');
spot('readingroom',1600,4,-3,'📚','Round Reading Room','圆形阅览室');spot('bookshelf',1593,2.1,-4,'','bookshelf','书架',true);spot('dome',1600,10,-4,'','dome','穹顶',true);
// Sherlock landmark, interpreted as a simple bronze sculpture (not a photograph/face).
box(196.8,0,3.5,1.92,.66,1.62,'#3b3d3a');box(196.8,.66,3.5,1.45,.21,1.25,'#565956');
for(let dx of [-.22,.22]){box(196.8+dx,.87,3.5,.27,1.2,.30,'#585b4e');box(196.8+dx,.87,3.66,.3,.17,.49,'#454a41')}
cyl(196.8,2.06,3.5,.28,.72,'#595f50',12,.42);cyl(196.8,2.05,3.5,.36,.72,'#4d574b',12,.46);
cyl(196.8,2.80,3.5,.12,.12,'#64675a',12);ball(196.8,3.08,3.5,.22,'#666b60');cyl(196.8,3.25,3.5,.245,.10,'#51584c',12,.21);
box(196.8,3.26,3.71,.44,.055,.16,'#54594e');for(let d of [-1,1])cyl(196.8+d*.35,2.12,3.5,.14,.57,'#4d594c',10,.13);box(196.57,2.59,3.76,.10,.49,.12,'#5f6559');
plaque(196.8,.14,4.35,1.7,.43,'#3d4944','THE GREAT DETECTIVE',.105);
spot('statue',196.8,3.75,3.5,'','detective statue','侦探雕像',true);
// Cafe micro-scene based on the maroon awning and black Georgian door, no copied graffiti.
district(1700,'#b5af9e');cobbles(1700,-5,13,26);building(1700,-9,10,7,9.4,'#9f998c','#39423b','#e0d1b8','#626661');building(1710,-9,8,7,8,'#a2866d','#6a4c45','#cfbd9e');
for(let x of [1696,1703]){box(x,0,-5.43,1.4,2.8,.16,'#303832');gothicWindow(x,2.42,-5.27,1.15,.83,'#aaa494','#617d84')}
face([[1695.1,3.55,-5.17],[1704.8,3.55,-5.17],[1704.8,2.89,-3.48],[1695.1,2.89,-3.48]],'#844f5c');
box(1700,2.56,-3.38,9.8,.35,.14,'#854b58');for(let i=0;i<15;i++)cyl(1695.3+i*.67,2.45,-3.38,.10,.14,'#b37d83',8,.13);
frontSign(1700,2.78,-3.28,'SPEEDY’S  ·  SANDWICH BAR & CAFÉ',.34,'#f0dfbb');
for(let x of [1696.7,1703.55]){box(x,0,-2.9,.62,.7,.65,'#94714f');ball(x,.95,-2.9,.39,'#67805b')}
box(1700,4.35,-5.21,9.6,.14,.58,'#bcb7a7');for(let x=1695.4;x<1704.8;x+=.31)cyl(x,4.50,-4.97,.036,.76,'#3b443e',8);
person(1702,0,'#496856','#d0a06d','barista');npc('speedys',1702,0,'Café staff','英伦咖啡师');
spot('speedys',1700,3.65,-3.0,'☕','Speedy’s Café','神探剧集咖啡店取景地');spot('menu',1697,1.75,-3.0,'','sandwich menu','三明治菜单',true);

// Gatwick-inspired international arrivals hall: passport control, carousel, customs and rail onward.
district(1800,'#c0c9c6');box(1800,0,-13,36,7.6,.45,'#b7cbd0');
for(let x=1783;x<=1817;x+=2.6){box(x,0,-12.70,2.45,5.5,.09,'#7195a2');box(x+.05,0,-12.57,.13,7.25,.18,'#d2dedc')}
for(let x of [1786,1793,1800,1807,1814]){cyl(x,0,-4,.28,7.5,'#a4adb0',16);box(x,7.4,-4,.64,.23,.7,'#d7dedb')}
for(let z=-13;z<=10;z+=3.4){box(1800,7.7,z,36,.22,.22,'#a5b9c0');box(1800,7.47,z,29,.11,.16,'#ecede3')}
plaque(1800,5.25,-11.8,14.7,1.25,'#293f58','LONDON GATWICK  ·  ARRIVALS',.53,'#f8e7b9');
for(let x of [1790,1794,1798]){
 box(x,0,-8,2.6,1.1,1.5,'#63717a');box(x,1.10,-8,2.75,.12,1.6,'#a3b7ba');
 box(x+.65,1.22,-7.65,.67,.57,.12,'#263e4e');
 plaque(x,3.25,-7.2,2.6,.51,'#30475b','PASSPORT CONTROL',.13);
 person(x,-9,'#304d69','#c29b70','security');
}
for(let x of [1787,1791,1795,1799]){for(let z of [-2,1,4])cyl(x,0,z,.07,1.03,'#667e84',10);for(let z of [-2,1])box(x,1.02,z+1.5,.08,.045,3,'#527e9a')}
box(1809,0,-1,9,.61,4.7,'#748185');box(1809,.62,-1,8.7,.09,4.45,'#41535b');box(1809,.73,-1,4.4,.13,2.0,'#b9c6c5');
for(let i=0;i<5;i++){let x=1805.6+i*1.68;box(x,.72,-2.65,.67,.69,.38,['#3c6973','#b45142','#96764e','#414e69','#527658'][i]);box(x,1.42,-2.65,.27,.08,.12,'#283c46')}
plaque(1809,3.3,-3.6,7,.55,'#30475b','BAGGAGE RECLAIM  ·  5',.28);
person(1804,1,'#406271','#cfa878','station');npc('baggage',1804,1,'Baggage staff','行李服务');
person(1794,2.1,'#415571','#cfa878','security');npc('immigration',1794,2.1,'Border officer','入境官');
plaque(1813,3.4,6.4,6,.7,'#2d513e','TRAINS  ·  SOUTH TERMINAL',.22);
plaque(1788,3.4,6.4,5.2,.7,'#224d54','CUSTOMS  ·  WAY OUT',.23);
spot('immigration',1794,4.3,-6.6,'🛂','Passport control','入境检查');spot('baggage',1809,4.2,-3.2,'🧳','Baggage reclaim','行李提取');
spot('airporttrain',1813,4.4,6.5,'🚆','Trains to London','机场铁路');spot('customs',1788,4.2,6.5,'','customs','海关',true);spot('carousel',1810,2.2,-2.1,'','baggage carousel','行李转盘',true);

obstacles.push([1297.2,1302.8,-3.1,-.9],[1393.5,1406.5,-15.1,-6.65],[1399,1403,-6.5,-5.8],[1694.7,1705.3,-13,-5.1],[1197.3,1202.7,-12,-6.1],[1493,1498.05,-14,13],[1501.95,1507,-14,13],[1804.3,1813.7,-3.5,1.5]);
const hotspotEls=points.map(p=>{let el=document.createElement('button');el.className='hotspot '+(p.isWord?'object':p.npc?'npc':'');el.innerHTML=p.isWord?'<span>'+p.english+'</span> 🔊':'<span style="font-size:18px">'+p.emoji+'</span><span>'+p.english+'<span class="mini">'+p.zh+'</span></span>';el.setAttribute('aria-label',p.english+' '+p.zh);el.onclick=()=>{if(!started)begin();if(p.isWord)window.openWord(p);else {if(!p.npc)window.goTo(p.id);window.openLesson(p.id);if(p.npc)window.enterNPC?.(p)}};lab.append(el);return el});
const groundFaces=faces.filter(f=>f.v.every(p=>p[1]<.03)).sort((a,b)=>a.v[0][1]-b.v[0][1]);const aboveFaces=faces.filter(f=>!f.v.every(p=>p[1]<.03));
function view(p){let dx=p[0]-cam.x,dy=p[1]-cam.y,dz=p[2]-cam.z, co=Math.cos(cam.yaw),si=Math.sin(cam.yaw),cp=Math.cos(cam.pitch),sp=Math.sin(cam.pitch),dep=si*dx-co*dz;return [co*dx+si*dz,cp*dy+sp*dep,cp*dep-sp*dy]}
function project(v){return [W/2+F*v[0]/v[2],H*.53-F*v[1]/v[2]]}
function clip(v){let out=[];for(let i=0;i<v.length;i++){let a=v[i],b=v[(i+1)%v.length],ia=a[2]>.22,ib=b[2]>.22;if(ia)out.push(a);if(ia!==ib){let k=(.22-a[2])/(b[2]-a[2]);out.push([lerp(a[0],b[0],k),lerp(a[1],b[1],k),.22])}}return out}
function polygon(v,c,stroke){if(v.length<3)return;let q=v.map(project);let xmin=Math.min(...q.map(p=>p[0])),xmax=Math.max(...q.map(p=>p[0])),ymin=Math.min(...q.map(p=>p[1])),ymax=Math.max(...q.map(p=>p[1]));if(xmax<0||xmin>W||ymax<0||ymin>H)return;ctx.beginPath();q.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.closePath();ctx.fillStyle=c;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=.6;ctx.stroke()}}
// GPU depth-buffered geometry renderer; retain CPU perspective fallback.
function createGPU(){
 const surface=document.createElement('canvas');surface.className='gpu-scene';surface.setAttribute('aria-hidden','true');canvas.before(surface);
 const gl=surface.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:false});
 if(!gl){surface.remove();return null}
 try{
 const shaders=[
 [gl.VERTEX_SHADER,`attribute vec3 pos; attribute vec4 colour; attribute vec3 normal;
 uniform vec3 eye; uniform vec4 direction; uniform vec2 focal;
 varying vec4 shade; varying float depth;
 void main(){
 vec3 p=pos-eye;float co=direction.x,si=direction.y,cp=direction.z,sp=direction.w;
 float a=co*p.x+si*p.z;float ds=si*p.x-co*p.z;
 float b=cp*p.y+sp*ds;float d=cp*ds-sp*p.y;
 gl_Position=vec4(a*focal.x,b*focal.y-.06*d,1.0044097*d-.440970,d);
 depth=d;float lit=.86+.17*abs(dot(normalize(normal),normalize(vec3(-.43,.87,.25))));
 shade=vec4(colour.rgb*lit,colour.a);
 }`],
 [gl.FRAGMENT_SHADER,`precision mediump float; varying vec4 shade;varying float depth;uniform vec3 mist;
 void main(){float f=clamp((depth-29.)/63.,0.,.8);gl_FragColor=vec4(mix(shade.rgb,mist,f),shade.a);}`]];
 const program=gl.createProgram();
 for(const [type,source] of shaders){let q=gl.createShader(type);gl.shaderSource(q,source);gl.compileShader(q);if(!gl.getShaderParameter(q,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(q));gl.attachShader(program,q)}
 gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));gl.useProgram(program);
 const loc=Object.fromEntries(['pos','colour','normal'].map(n=>[n,gl.getAttribLocation(program,n)]));
 const uni=Object.fromEntries(['eye','direction','focal','mist'].map(n=>[n,gl.getUniformLocation(program,n)]));
 function color(s){if(s[0]==='#'){let t=s.slice(1);if(t.length===3)t=t.split('').map(c=>c+c).join('');return [parseInt(t.slice(0,2),16)/255,parseInt(t.slice(2,4),16)/255,parseInt(t.slice(4,6),16)/255,1]}let m=s.match(/[\d.]+/g).map(Number);return [m[0]/255,m[1]/255,m[2]/255,m[3]??1]}
 let raw=new Map();
 for(let f of faces){let v=f.v;if(v.length<3)continue;let c=color(f.c),group=100*Math.round(v.reduce((sum,q)=>sum+q[0],0)/v.length/100);if(!raw.has(group))raw.set(group,[[],[]]);let target=raw.get(group)[c[3]<.99?1:0];let u=v[1].map((x,i)=>x-v[0][i]),w=v[2].map((x,i)=>x-v[0][i]),n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]];let m=Math.hypot(...n)||1;n=n.map(x=>x/m);
 for(let i=1;i<v.length-1;i++)for(let p of [v[0],v[i],v[i+1]])target.push(...p,...c,...n);}
 let mesh=new Map();for(const [group,lists] of raw){mesh.set(group,lists.map(a=>{let buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(a),gl.STATIC_DRAW);return {buffer,count:a.length/10}}))}
 function draw(m){if(!m?.count)return;gl.bindBuffer(gl.ARRAY_BUFFER,m.buffer);for(let [n,size,off] of [['pos',3,0],['colour',4,12],['normal',3,28]]){gl.enableVertexAttribArray(loc[n]);gl.vertexAttribPointer(loc[n],size,gl.FLOAT,false,40,off)}gl.drawArrays(gl.TRIANGLES,0,m.count)}
 surface.addEventListener('webglcontextlost',e=>{e.preventDefault();surface.remove();gpu=null;dirty=true});
 return {render(){if(surface.width!==canvas.width||surface.height!==canvas.height){surface.width=canvas.width;surface.height=canvas.height}gl.viewport(0,0,surface.width,surface.height);
 const festive=((cam.x>775&&cam.x<850)||(cam.x>1475&&cam.x<1525));const dusk=(cam.x>1275&&cam.x<1450)||cam.x>1475&&cam.x<1550;surface.style.background=dusk?'linear-gradient(#33485c,#a1afb4 70%,#b3aca1)':festive?'linear-gradient(#384963, #c4cdce 75%, #d3d0bf)':'linear-gradient(#80b4d2,#e8ece2 73%,#dad4bd)';
 gl.clearColor(0,0,0,0);gl.clearDepth(1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(program);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);
 gl.uniform3f(uni.eye,cam.x,cam.y,cam.z);gl.uniform4f(uni.direction,Math.cos(cam.yaw),Math.sin(cam.yaw),Math.cos(cam.pitch),Math.sin(cam.pitch));
 gl.uniform2f(uni.focal,2*F/W,2*F/H);gl.uniform3f(uni.mist,festive?.66:.79,festive?.71:.85,festive?.77:.86);
 const m=mesh.get(Math.round(cam.x/100)*100);gl.depthMask(true);gl.disable(gl.BLEND);draw(m?.[0]);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);draw(m?.[1]);gl.depthMask(true);}
 };
 }catch(e){surface.remove();console.warn('WebGL fallback',e.message);return null}
}
let gpu=createGPU();

function render(){ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);if(gpu){gpu.render();}else{let sky=ctx.createLinearGradient(0,0,0,H);const festive=((cam.x>775&&cam.x<850)||(cam.x>1475&&cam.x<1525));sky.addColorStop(0,festive?'#384c70':'#83aac1');sky.addColorStop(.66,festive?'#bcc4c7':'#e1e7df');sky.addColorStop(1,festive?'#c9c9c2':'#c7c6b7');ctx.fillStyle=sky;ctx.fillRect(0,0,W,H);
ctx.fillStyle='#fff9';for(let i=0;i<7;i++){let xx=((i*193+80-(cam.yaw*W*.24))%(W+280)+W+280)%(W+280)-140,yy=30+(i%3)*45;ctx.beginPath();ctx.ellipse(xx,yy,65,14,0,0,7);ctx.ellipse(xx+30,yy-8,42,19,0,0,7);ctx.fill()}
const near=f=>f.v.some(p=>Math.abs(p[0]-cam.x)<45);
const floor=groundFaces.filter(near);for(const f of floor)polygon(clip(f.v.map(view)),f.c,f.stroke);
const sorted=aboveFaces.filter(near).map(f=>{let v=f.v.map(view);return{...f,v,d:v.reduce((s,p)=>s+p[2],0)/v.length,max:Math.max(...v.map(p=>p[2]))}}).filter(f=>f.max>.22).sort((a,b)=>b.d-a.d);
for(let f of sorted)polygon(clip(f.v),f.c,f.stroke);}
for(let s of signs){let v=view(s.p);if(v[2]<1||v[2]>52)continue;let [x,y]=project(v);let fs=clamp(F*s.size/v[2],5,25);ctx.font='700 '+fs+'px Arial';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=s.color;ctx.fillText(s.text,x,y)}
if(((cam.x>775&&cam.x<850)||(cam.x>1475&&cam.x<1525))){for(let i=0;i<festiveLights.length;i++){let v=view(festiveLights[i]);if(v[2]<1)continue;let [x,y]=project(v);let r=Math.max(3,Math.min(13,F*.17/v[2]));let g=ctx.createRadialGradient(x,y,0,x,y,r*2.3);g.addColorStop(0,'rgba(255,216,131,.40)');g.addColorStop(1,'rgba(255,216,131,0)');ctx.fillStyle=g;ctx.fillRect(x-r*2.3,y-r*2.3,r*4.6,r*4.6)}ctx.fillStyle='rgba(252,249,236,.73)';for(let i=0;i<55;i++){let speed=.016+(i%4)*.006,xx=((i*137.3+Math.sin(last*.00045+i)*24)%W+W)%W,yy=(i*71.5+last*speed)%(H-100);ctx.beginPath();ctx.arc(xx,yy,1+(i%4)*.45,0,6.283);ctx.fill()}}
points.forEach((p,i)=>{let el=hotspotEls[i],v=view([p.x,p.y,p.z]);if(v[2]<1.5||v[2]>58){el.hidden=true;el.style.display='none';return;}let [x,y]=project(v);if(x<30||x>W-30||y<50||y>H-120||(!started)){el.style.display='none';return}el.hidden=false;el.style.display='flex';el.style.left=x+'px';el.style.top=y+'px';el.style.zIndex=p.isWord?1:p.npc?3:2;});document.querySelector('#compass').style.transform='rotate('+(-cam.yaw*180/Math.PI)+'deg)';}
function resize(){let b=canvas.getBoundingClientRect();W=b.width;H=b.height;dpr=Math.min(devicePixelRatio||1,1.75);canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr);F=Math.min(H*.89, W*.90);dirty=true}
new ResizeObserver(resize).observe(canvas);resize();
function canWalk(x,z){const c=Math.round(cam.x/100)*100; if(x<c-(c?21:27)||x>c+(c?21:27)||z<-11||z>21)return false;if(c===1500&&Math.abs(x-c)>1.75)return false;if(c===1600&&Math.hypot(x-c,z)>9.05)return false;if(c===1000&&z<10.8)return false;if(c===900&&z<5.7)return false;return !obstacles.some(a=>x>a[0]-.24&&x<a[1]+.24&&z>a[2]-.24&&z<a[3]+.24)}
function move(dt){if(dest){const d=dest;const p=1-Math.exp(-dt*5);cam.x=lerp(cam.x,d.x,p);cam.z=lerp(cam.z,d.z,p);cam.yaw+=Math.atan2(Math.sin(d.yaw-cam.yaw),Math.cos(d.yaw-cam.yaw))*p;cam.pitch=lerp(cam.pitch,.045,p);cam.y=lerp(cam.y,2.5,p);dirty=true;if(Math.hypot(cam.x-d.x,cam.z-d.z)<.12&&Math.abs(Math.sin(d.yaw-cam.yaw))<.03)dest=null;return}
let f=(moving.has('forward')||keys.has('w')||keys.has('arrowup')?1:0)-(moving.has('back')||keys.has('s')||keys.has('arrowdown')?1:0),r=(moving.has('right')||keys.has('d')||keys.has('arrowright')?1:0)-(moving.has('left')||keys.has('a')||keys.has('arrowleft')?1:0);if(!f&&!r)return;let dx=(Math.sin(cam.yaw)*f+Math.cos(cam.yaw)*r)*dt*5.1,dz=(-Math.cos(cam.yaw)*f+Math.sin(cam.yaw)*r)*dt*5.1;if(canWalk(cam.x+dx,cam.z))cam.x+=dx;if(canWalk(cam.x,cam.z+dz))cam.z+=dz;cam.y=2.5+Math.sin(last*.010)*.022;dirty=true}
let lastFestive=0;function animate(t){if(((cam.x>775&&cam.x<850)||(cam.x>1475&&cam.x<1525))&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches&&t-lastFestive>60){dirty=true;lastFestive=t}let dt=Math.min(.04,(t-last)/1000||0);last=t;move(dt);if(dirty){render();dirty=false}requestAnimationFrame(animate)}requestAnimationFrame(animate);
function begin(){started=true;document.querySelector('#intro').hidden=true;document.querySelector('#gesture').hidden=false;dirty=true;setTimeout(()=>document.querySelector('#gesture').hidden=true,5000)}
document.querySelector('#start').onclick=begin;
canvas.addEventListener('pointerdown',e=>{dest=null;drag={x:e.clientX,y:e.clientY};canvas.setPointerCapture(e.pointerId)});
canvas.addEventListener('pointermove',e=>{if(!drag)return;cam.yaw-=(e.clientX-drag.x)*.006;cam.pitch=clamp(cam.pitch+(e.clientY-drag.y)*.004,-.42,.5);drag={x:e.clientX,y:e.clientY};dirty=true});
canvas.addEventListener('pointerup',()=>drag=null);canvas.addEventListener('pointercancel',()=>drag=null);
window.addEventListener('keydown',e=>{if(['arrowup','arrowdown','arrowleft','arrowright','w','a','s','d'].includes(e.key.toLowerCase())&&!['INPUT','TEXTAREA'].includes(document.activeElement?.tagName)){if(!started)return;e.preventDefault();dest=null;keys.add(e.key.toLowerCase())}});window.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));window.addEventListener('blur',()=>{keys.clear();moving.clear()})
document.querySelectorAll('[data-move]').forEach(el=>{let k=el.dataset.move;el.addEventListener('pointerdown',e=>{e.preventDefault();if(!started)begin();dest=null;moving.add(k);el.classList.add('pressed');el.setPointerCapture(e.pointerId)});let stop=()=>{moving.delete(k);el.classList.remove('pressed')};el.addEventListener('pointerup',stop);el.addEventListener('pointercancel',stop);el.addEventListener('lostpointercapture',stop)})
const targets={airporttrain:[1811,15,0],yorkalley:[1500,12,0],readingroom:[1600,6,0],speedys:[1700,13,0],towerbridge:[1000,17,0],bakerplatform:[1100,8,0],cambridgecollege:[1200,13,0],shopping:[1300,11,0],theatre:[1400,13,0],landmarks:[900,18,0],christmas:[800,14,0],gallery:[400,10,0],rail:[700,10,0],punting:[608,16,0],museum:[300,13,0],cafe:[-13,0,0],hotel:[13,0,0],transport:[100,15,0],airport:[1794,12.5,0],emergency:[20,0,0],restaurant:[500,12,0],immigration:[1794,12.5,0],baggage:[1808,12.5,0],rental:[-13,20,0],hiking:[8,11,-.2],directions:[200,12,0],help:[20,0,0]};
window.goTo=(id)=>{if(!started)begin();const p=targets[id]||[0,18,0];if(Math.abs(cam.x-p[0])>50){cam.x=p[0];cam.z=p[1];cam.yaw=p[2];cam.pitch=.02;cam.y=2.5;dest=null;}else dest={x:p[0],z:p[1],yaw:p[2]};document.querySelector('#locName').textContent=window.lessons?.[id]?.en||'Bloomsbury Square';document.querySelector('#mapPanel').hidden=true;dirty=true};
document.querySelector('#reset').onclick=()=>{if(!started)begin();if(Math.abs(cam.x)>50){cam.x=0;cam.z=18;cam.yaw=0;cam.pitch=.035;dest=null;}else dest={x:0,z:18,yaw:0};document.querySelector('#locName').textContent='Bloomsbury Square';dirty=true};
document.querySelector('#map').onclick=()=>{let m=document.querySelector('#mapPanel');m.hidden=!m.hidden};document.querySelector('#closeMap').onclick=()=>document.querySelector('#mapPanel').hidden=true;
window.worldDebug={cam,faces,points,render,goTo:window.goTo,get renderer(){return gpu?'WebGL (depth-buffered)':'Canvas perspective fallback'}};
