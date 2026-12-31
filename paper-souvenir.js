/* Earth Online · original paper-cut postcard workshop
 * No external assets, data, network, storage, or device permissions.
 * Rendering works equally in an embedded preview and the original postcard canvas.
 */
(function(root){
 'use strict';
 const PALETTES = Object.freeze({
  thames:{name:'泰晤士蓝',paper:'#fff6de',sky:'#e7e4c9',sky2:'#bad1cc',cloud:'#f3edcf',distant:'#7f9d88',dark:'#254f48',mid:'#64958e',light:'#c7c4a0',stone:'#eac996',shade:'#a6875b',water:'#327b8d',water2:'#6aa6a7',bank:'#526c55',accent:'#b84c38',gold:'#d6aa60',ink:'#274943'},
  copper:{name:'橘金日落',paper:'#fff0d7',sky:'#efd1ac',sky2:'#d79276',cloud:'#f7e8ce',distant:'#bd8469',dark:'#614e55',mid:'#b57c62',light:'#edb37a',stone:'#e9ae70',shade:'#ac7255',water:'#6b7782',water2:'#b39283',bank:'#737064',accent:'#a8463b',gold:'#f0cb6e',ink:'#65493f'},
  woodland:{name:'英伦绿',paper:'#f6eedb',sky:'#dce4c8',sky2:'#a3b9a1',cloud:'#f0eaca',distant:'#77927b',dark:'#315848',mid:'#64836b',light:'#b3bd91',stone:'#e4c7a3',shade:'#987b57',water:'#729d92',water2:'#a3c1ad',bank:'#748354',accent:'#b9673f',gold:'#dbc37b',ink:'#324d3b'}
 });
 const MOTIFS={fox:'Rowan 小狐狸',compass:'探索罗盘',leaf:'英伦叶片'};
 const SHAPES={round:'圆形剪影',scallop:'花边剪影',ticket:'纪念票根'};
 const POSITIONS={left:'摆在左侧',center:'摆在中间',right:'摆在右侧'};
 const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
 function normalize(input={}){return {palette:own(PALETTES,input.palette)?input.palette:'thames',motif:own(MOTIFS,input.motif)?input.motif:'fox',shape:own(SHAPES,input.shape)?input.shape:'round',position:own(POSITIONS,input.position)?input.position:'right'};}
 const names={landmarks:'BIG BEN',towerbridge:'TOWER BRIDGE'};
 function poly(g,points,fill,stroke=null,width=1){
  if(!points.length)return;
  g.beginPath();points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();
  if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineJoin='round';g.lineWidth=width;g.stroke()}
 }
 function rect(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
 function circle(g,x,y,r,c,stroke=null,lw=1){g.beginPath();g.arc(x,y,r,0,Math.PI*2);if(c){g.fillStyle=c;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=lw;g.stroke()}}
 function line(g,a,b,c,d,color,width=1){g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.strokeStyle=color;g.lineWidth=width;g.lineCap='round';g.stroke()}
 function sheet(g,shape,colour,p,depth=4){
  g.save();g.shadowColor='rgba(45,41,28,.24)';g.shadowOffsetX=depth*.7;g.shadowOffsetY=depth;g.shadowBlur=depth*.65;
  shape(colour);g.restore();
  // A tiny light edge reads like the cut face of thick cream cardstock.
  g.save();g.translate(-.5,-.8);shape(null,p.paper,1.35);g.restore();
 }
 function paperTexture(g,w,h,seed=37,ratio=1){
  // A fixed integer PRNG—not changing at each export or depending on user information.
  const r=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
  g.save();g.globalAlpha=.065*ratio;g.fillStyle='#775e3e';
  for(let i=0;i<650;i++){const x=r()*w,y=r()*h;g.fillRect(x,y,.6+r()*1.8,.25+r()*.55)}
  g.globalAlpha=.11*ratio;g.fillStyle='#fff9e7';
  for(let i=0;i<260;i++){const x=r()*w,y=r()*h;g.fillRect(x,y,.8+r()*2,.45+r()*.55)}g.restore();
 }
 function cloud(g,x,y,s,p){
  g.save();g.translate(x,y);g.scale(s,s);sheet(g,(fill,stroke,lw)=>poly(g,[[-58,9],[-58,1],[-42,-10],[-25,-9],[-15,-26],[6,-34],[26,-18],[45,-17],[57,-5],[64,9]],fill,stroke,lw),p.cloud,p,3);g.restore()
 }
 function farRoofs(g,p){let pts=[[0,283]];for(let i=0;i<22;i++){let x=i*50,h=12+((i*37)%58);pts.push([x,283-h],[x+18,283-h-14],[x+34,283-h],[x+49,283-h]);}pts.push([1100,346],[0,346]);sheet(g,(fill,stroke,lw)=>poly(g,pts,fill,stroke,lw),p.distant,p,6);}
 function lancer(g,x,y,w,h,p){poly(g,[[x,y+h],[x,y+w*.36],[x+w/2,y],[x+w,y+w*.36],[x+w,y+h]],p.dark,null);line(g,x+w/2,y+3,x+w/2,y+h-2,p.light,1)}
 function clock(g,x,y,r,p){
  circle(g,x,y,r+3,p.shade,p.paper,1.6);circle(g,x,y,r,p.paper,p.gold,2);
  for(let i=0;i<12;i++){let a=i*Math.PI/6-Math.PI/2;line(g,x+Math.cos(a)*(r-5),y+Math.sin(a)*(r-5),x+Math.cos(a)*(r-2),y+Math.sin(a)*(r-2),p.dark,1.5)}
  line(g,x,y,x-7,y-9,p.dark,2.5);line(g,x,y,x+11,y-12,p.dark,2.2);circle(g,x,y,2.3,p.dark)
 }
 function palace(g,x,base,W,H,p){
  const y=base-H,pts=[[x,base],[x,y+9]];
  for(let i=0;i<7;i++){const q=x+i*W/6;pts.push([q,y+8],[q+2,y-4],[q+6,y+8]);}pts.push([x+W,y+9],[x+W,base]);
  sheet(g,(f,s,lw)=>poly(g,pts,f,s,lw),p.stone,p,5);
  rect(g,x+3,y+18,W-6,5,p.shade);rect(g,x+3,y+H*.54,W-6,4,p.gold);
  for(let k=0;k<2;k++)for(let a=x+11;a<x+W-9;a+=13){lancer(g,a,y+24+k*H*.40,8,H*.27,p)}
  for(let a=x+33;a<x+W-9;a+=45)rect(g,a,y+19,2,H-19,p.shade)
 }
 function bigBen(g,p){
  g.save();g.translate(82,0);palace(g,64,341,185,117,p);palace(g,240,341,165,144,p);palace(g,405,341,153,107,p);
  const X=590,Y=75,base=342,W=84;
  let tower=[[X,base],[X,Y+65],[X-7,Y+65],[X-7,Y+57],[X+W+7,Y+57],[X+W+7,Y+65],[X+W,Y+65],[X+W,base]];
  sheet(g,(f,s,lw)=>poly(g,tower,f,s,lw),p.stone,p,7);
  poly(g,[[X-9,Y+57],[X+W/2,Y-12],[X+W+9,Y+57]],p.dark,p.paper,1.5);
  poly(g,[[X+W/2,Y-12],[X+W+9,Y+57],[X+W/2,Y+57]],p.mid);
  line(g,X+W/2,Y-12,X+W/2,Y-32,p.gold,2.8);
  for(const y of [Y+65,Y+136,Y+185,base-12]){rect(g,X-4,y,W+8,5,p.shade);rect(g,X-3,y-2,W+6,2,p.gold)}
  for(let z=0;z<4;z++){rect(g,X+7+z*21,Y+143,4,base-Y-158,p.shade);lancer(g,X+8+z*21,Y+154,10,39,p);lancer(g,X+8+z*21,Y+203,10,38,p)}
  rect(g,X+6,Y+69,W-12,59,p.shade);clock(g,X+W/2,Y+96,25,p);
  for(let d of [0,W]){poly(g,[[X+d-6,Y+56],[X+d,Y+37],[X+d+6,Y+56]],p.gold,p.paper,.8);rect(g,X+d-3,Y+56,6,11,p.dark)}
  // Westminster bridge is a layered cut-out, not a precise architectural survey.
  const bx=692;rect(g,bx,294,235,12,p.stone);rect(g,bx,306,235,4,p.shade);
  for(let i=0;i<4;i++){let x=bx+i*61;g.beginPath();g.arc(x+30,338,30,Math.PI,2*Math.PI);g.strokeStyle=p.stone;g.lineWidth=10;g.stroke()}
  for(let i=0;i<7;i++)line(g,bx+i*36,294,bx+i*36,281,p.dark,2);
  g.restore()
 }
 function bridgeTower(g,x,p){
  const w=104,base=340,y=125;
  const tower=[[x,base],[x,y+42],[x-9,y+42],[x-9,y+31],[x+w+9,y+31],[x+w+9,y+42],[x+w,y+42],[x+w,base]];
  sheet(g,(f,s,lw)=>poly(g,tower,f,s,lw),p.stone,p,6);
  poly(g,[[x-8,y+31],[x+w/2,y-29],[x+w+8,y+31]],p.dark,p.paper,1.5);poly(g,[[x+w/2,y-29],[x+w+8,y+31],[x+w/2,y+31]],p.mid);line(g,x+w/2,y-29,x+w/2,y-40,p.gold,3);
  for(let yy of [base-12,base-75,base-143,y+43]){rect(g,x-5,yy,w+10,5,p.shade);rect(g,x-4,yy-2,w+8,2,p.gold)}
  for(let k=0;k<3;k++)for(let j=0;j<3;j++)lancer(g,x+11+j*31,y+55+k*55,18,42,p);
  for(let d of [4,w-4]){rect(g,x+d-6,y+5,12,29,p.shade);poly(g,[[x+d-7,y+5],[x+d,y-12],[x+d+7,y+5]],p.dark,p.paper,1)}
 }
 function towerBridge(g,p){
  // Deck, machinery silhouette and elevated walkway remain recognisable.
  g.save();g.translate(0,4);
  sheet(g,(f,s,lw)=>poly(g,[[54,316],[944,316],[958,324],[943,337],[54,337],[43,327]],f,s,lw),p.dark,p,4);
  rect(g,56,321,888,5,p.gold);
  sheet(g,(f,s,lw)=>poly(g,[[300,215],[700,215],[700,236],[300,236]],f,s,lw),p.stone,p,3);
  for(let x=306;x<699;x+=18)rect(g,x,219,11,11,p.dark);
  for(const [start,end,isLeft] of [[55,256,true],[360,640,false],[744,943,false]]){
   const from=isLeft?[start,312]:[start,165],to=isLeft?[end,165]:[end,312];if(start===360){from[1]=165;to[1]=165}
   g.beginPath();g.moveTo(from[0],from[1]);g.quadraticCurveTo((start+end)/2,344,to[0],to[1]);g.lineWidth=6;g.strokeStyle=p.mid;g.stroke();
   for(let xx=start+15;xx<end-9;xx+=26){let t=(xx-start)/(end-start),yy=(1-t)*(1-t)*from[1]+2*t*(1-t)*344+t*t*to[1];line(g,xx,Math.min(yy+2,314),xx,314,p.mid,1.5)}
  }
  bridgeTower(g,254,p);bridgeTower(g,642,p);g.restore();
 }

 // Original cut-card vista: interlocking layers of sea, chalk and downland.
 // The path is drawn inland; it is an illustrative landscape, never a route map.
 function sevenSisters(g,p){
  const sea=[[0,236],[1000,236],[1000,560],[0,560]];
  sheet(g,(f,s,lw)=>poly(g,sea,f,s,lw),p.water,p,5);
  for(let i=0;i<17;i++){let x=20+(i*149)%938,y=268+(i%5)*22;line(g,x,y,x+18+(i%4)*14,y,p.light,1.7)}
  // Distant headland, then an increasingly large succession of chalk faces.
  const top=[[0,240],[56,192],[111,174],[158,184],[207,208],[257,156],[304,139],[354,159],[393,194],[442,132],[493,120],[540,151],[578,192],[635,143],[691,139],[742,177],[786,210],[838,178],[897,197],[944,240],[1000,220]];
  const feet=top.map(([x,y],i)=>[x,332+(i%6)*4+Math.floor(x/90)]);
  const cliff=top.concat(feet.slice().reverse());
  sheet(g,(f,s,lw)=>poly(g,cliff,f,s,lw),'#eee8d8',p,6);
  for(let i=0;i<top.length-1;i++){
   const [x,y]=top[i],[X,Y]=top[i+1],base=feet[i][1],BASE=feet[i+1][1];
   if(i%3===1)poly(g,[[x,y],[X,Y],[X-7,BASE],[x-3,base]],'#d0cabc',null);
   line(g,x+3,y+8,x+1,base-6,'#b9b9ac',1.8);
   if(i%2===0)line(g,x+6,base-27,X-9,BASE-19,'#c6c1b2',1.4)
  }
  // The uneven green cover sits on top of the chalk face instead of recolouring it.
  sheet(g,(f,s,lw)=>poly(g,top.map(([x,y])=>[x,y-12]).concat(top.slice().reverse()),f,s,lw),p.bank,p,3);
  const foam=[[0,341],[135,345],[261,338],[416,359],[590,351],[751,370],[1000,346],[1000,360],[751,380],[590,360],[416,368],[261,347],[135,354],[0,350]];
  poly(g,foam,p.paper,null);
  sheet(g,(f,s,lw)=>poly(g,[[0,361],[139,348],[271,379],[433,367],[600,390],[774,376],[1000,386],[1000,560],[0,560]],f,s,lw),p.water2,p,5);
  for(let i=0;i<24;i++){let x=(i*83)%980,y=372+(i%4)*20;line(g,x,y,x+13+(i%3)*11,y,p.paper,1.3)}
  // Foreground inlet/grass cutout has its own physical edge and a quiet inland trail.
  sheet(g,(f,s,lw)=>poly(g,[[0,383],[70,360],[156,349],[236,368],[323,382],[420,436],[506,467],[623,497],[759,512],[859,526],[1000,517],[1000,560],[0,560]],f,s,lw),p.bank,p,6);
  sheet(g,(f,s,lw)=>poly(g,[[0,438],[102,420],[182,422],[262,451],[336,471],[451,493],[557,521],[669,531],[782,546],[1000,552],[1000,560],[0,560]],f,s,lw),p.dark,p,3);
  poly(g,[[15,484],[76,466],[143,459],[190,454],[240,467],[277,474],[308,480],[314,489],[271,486],[232,477],[187,467],[145,477],[81,483],[18,502]],p.stone,p.paper,1.8);
  for(let i=0;i<14;i++){let x=20+(i*73)%378,y=535+(i%3)*7;line(g,x,y,x-5,y-15,p.mid,2);line(g,x,y,x+8,y-18,p.mid,2);if(i%4===0)circle(g,x+7,y-19,2.5,p.gold)}
  for(const [x,y,z] of [[538,73,1],[615,89,.72],[700,58,.56]]){g.beginPath();g.moveTo(x-14*z,y);g.quadraticCurveTo(x-6*z,y-9*z,x,y);g.quadraticCurveTo(x+6*z,y-9*z,x+14*z,y);g.strokeStyle=p.dark;g.lineWidth=2.4*z;g.stroke()}
 }

 function shapePath(g,kind,x,y,r){
  g.beginPath();if(kind==='round')g.arc(x,y,r,0,Math.PI*2);
  else if(kind==='ticket'){
   g.moveTo(x-r,y-r*.72);g.lineTo(x+r,y-r*.72);g.lineTo(x+r,y-r*.22);g.lineTo(x+r-9,y-r*.10);g.lineTo(x+r-9,y+r*.10);g.lineTo(x+r,y+r*.22);g.lineTo(x+r,y+r*.72);g.lineTo(x-r,y+r*.72);g.lineTo(x-r,y+r*.22);g.lineTo(x-r+9,y+r*.10);g.lineTo(x-r+9,y-r*.1);g.lineTo(x-r,y-r*.22);g.closePath();
  }else{
   for(let i=0;i<48;i++){let a=i*Math.PI/24,rr=r*(i%4===0?1:.93);let xx=x+Math.cos(a)*rr,yy=y+Math.sin(a)*rr;i?g.lineTo(xx,yy):g.moveTo(xx,yy)}g.closePath();
  }
 }
 function smallMotif(g,motif,x,y,scale,p){
  g.save();g.translate(x,y);g.scale(scale,scale);g.lineJoin='round';
  if(motif==='fox'){
   poly(g,[[-35,-8],[-31,-38],[-11,-22],[10,-25],[30,-41],[36,-9],[25,19],[0,36],[-25,19]],p.accent,p.paper,1.6);
   poly(g,[[-31,-30],[-16,-18],[-28,-14]],p.dark);poly(g,[[29,-31],[17,-18],[28,-14]],p.dark);
   poly(g,[[-29,1],[-2,14],[0,35],[-21,20]],p.paper);poly(g,[[29,1],[2,14],[0,35],[21,20]],p.paper);
   circle(g,-13,-2,3,p.dark);circle(g,13,-2,3,p.dark);poly(g,[[-4,15],[4,15],[0,20]],p.dark);
  }else if(motif==='compass'){
   circle(g,0,0,32,p.paper,p.ink,1.5);circle(g,0,0,28,p.mid);
   for(let i=0;i<8;i++){g.save();g.rotate(i*Math.PI/4);poly(g,[[0,-30],[-6,0],[0,7],[6,0]],i%2?p.light:p.gold,p.dark,.7);g.restore()}
   circle(g,0,0,5,p.accent,p.paper,1.2);
   g.textAlign='center';g.fillStyle=p.ink;g.font='bold 9px Georgia';g.fillText('N',0,-34);
  }else{
   poly(g,[[0,36],[-6,14],[-30,3],[-35,-18],[-18,-8],[-3,-7],[-11,-31],[2,-40],[16,-25],[13,-10],[31,-22],[36,-4],[23,12],[5,19]],p.mid,p.paper,1.5);
   line(g,0,39,0,-31,p.dark,2);for(const [a,b] of [[-23,-13],[16,-24],[25,-9],[-18,0]])line(g,a,b,0,b+9,p.dark,1.5);
   circle(g,-9,17,4,p.gold,p.paper,1);circle(g,9,14,4,p.accent,p.paper,1)
  }g.restore()
 }
 function drawSeal(g,x,y,r,options,withText=false){
  const o=normalize(options),p=PALETTES[o.palette];
  g.save();
  g.shadowColor='rgba(35,35,25,.32)';g.shadowBlur=5;g.shadowOffsetX=3;g.shadowOffsetY=5;
  shapePath(g,o.shape,x,y,r);g.fillStyle=p.paper;g.fill();g.restore();
  g.save();shapePath(g,o.shape,x,y,r);g.strokeStyle=p.shade;g.lineWidth=1.2;g.stroke();
  shapePath(g,o.shape,x,y,r*.87);g.fillStyle=p.light;g.fill();g.strokeStyle=p.dark;g.lineWidth=1.8;g.stroke();
  shapePath(g,o.shape,x,y,r*.78);g.setLineDash([2,4]);g.lineWidth=.9;g.strokeStyle=p.ink;g.stroke();g.setLineDash([]);
  smallMotif(g,o.motif,x,y-(withText?r*.08:0),r/58,p);
  if(withText){g.font='bold '+Math.max(9,r*.145)+'px Georgia';g.fillStyle=p.ink;g.textAlign='center';g.fillText('TRAVEL KEEPSAKE',x,y+r*.57,r*1.47);}g.restore();
 }
 function cutRiver(g,p){
  const waves=[[[0,339],[135,329],[286,343],[404,325],[544,342],[676,326],[805,339],[1000,326],[1000,560],[0,560]],
   [[0,389],[157,375],[293,394],[406,378],[540,396],[679,382],[850,398],[1000,377],[1000,560],[0,560]],
   [[0,449],[160,430],[286,443],[405,433],[597,450],[720,435],[851,451],[1000,437],[1000,560],[0,560]]];
  sheet(g,(f,s,lw)=>poly(g,waves[0],f,s,lw),p.water,p,5);
  sheet(g,(f,s,lw)=>poly(g,waves[1],f,s,lw),p.water2,p,4);
  sheet(g,(f,s,lw)=>poly(g,waves[2],f,s,lw),p.bank,p,6);
  for(let i=0;i<16;i++){let x=16+((i*137)%943),y=352+(i%3)*17;line(g,x,y,x+22+(i%4)*12,y,p.light,1.2)}
 }
 function frontLeaves(g,p){
  for(const [x,s,flip] of [[16,1,1],[80,.7,1],[962,.8,-1],[989,1.1,-1]]){
   g.save();g.translate(x,560);g.scale(flip*s,s);
   poly(g,[[-8,5],[-4,-60],[-35,-81],[-8,-74],[-14,-109],[5,-83],[22,-102],[18,-76],[44,-82],[28,-48],[6,-36],[9,5]],p.dark,p.light,1.1);
   line(g,2,2,5,-74,p.light,1.3);line(g,5,-47,25,-65,p.light,1.1);g.restore()
  }
 }
 function drawFront(g,w,h,id,options){
  if(!(w>0&&h>0))throw new Error('Invalid paper art dimensions');
  const o=normalize(options),p=PALETTES[o.palette];
  g.save();g.beginPath();g.rect(0,0,w,h);g.clip();
  g.scale(w/1000,h/560);rect(g,0,0,1000,560,p.paper);
  // Large pieces sit in physical layers rather than relying on raster photos.
  sheet(g,(f,s,lw)=>poly(g,[[0,0],[1000,0],[1000,360],[0,360]],f,s,lw),p.sky,p,3);
  sheet(g,(f,s,lw)=>poly(g,[[0,218],[184,173],[345,198],[510,145],[689,193],[850,137],[1000,166],[1000,360],[0,360]],f,s,lw),p.sky2,p,3);
  circle(g,826,84,53,p.gold,p.paper,2);cloud(g,162,92,1.1,p);cloud(g,392,56,.62,p);cloud(g,965,151,.72,p);
  if(id==='hiking'){sevenSisters(g,p)}else{farRoofs(g,p);if(id==='towerbridge')towerBridge(g,p);else bigBen(g,p);cutRiver(g,p);frontLeaves(g,p)}paperTexture(g,1000,560,id==='hiking'?53:id==='towerbridge'?29:37);
  const x={left:168,center:500,right:832}[o.position];
  // Motif is movable, always kept on the lower paper foreground so it never masks the landmark.
  drawSeal(g,x,491,59,o,true);
  g.fillStyle=p.paper;g.textAlign=o.position==='left'?'right':'left';g.font='15px Georgia';g.fillText('PAPER JOURNAL',o.position==='left'?945:48,530,150);
  g.restore()
 }
 function drawBackStamp(g,options){
  // Replace ONLY the original decorative sticker zone; do not draw a real postage indicium.
  const o=normalize(options),p=PALETTES[o.palette];
  g.save();rect(g,1207,68,218,218,p.paper);
  g.strokeStyle=p.shade;g.lineWidth=3;g.setLineDash([4,5]);g.strokeRect(1218,79,196,196);g.setLineDash([]);
  g.textAlign='center';g.fillStyle=p.ink;g.font='bold 15px Georgia';g.fillText('EARTH ONLINE',1316,105,175);
  drawSeal(g,1316,181,60,o,false);
  g.fillStyle=p.dark;g.font='bold 13px sans-serif';g.fillText('LEARNING KEEPSAKE',1316,261,176);g.restore()
 }
 function selectBlock(key,label,options){
  return '<label class="paper-souvenir-label"><span>'+label+'</span><select data-paper-choice="'+key+'">'+Object.entries(options).map(([value,name])=>'<option value="'+value+'">'+name+'</option>').join('')+'</select></label>';
 }
 function markup(){
  let options={};for(let [k,v] of Object.entries(PALETTES))options[k]=v.name;
  return '<fieldset class="paper-souvenir-options" data-paper-options hidden><legend>纸艺工坊 · Make it yours</legend><p>选纸色、剪影和图案，再摆放到前景。它们会印到正反两面。</p><div class="paper-souvenir-grid">'+selectBlock('palette','1 · 纸色',options)+selectBlock('shape','2 · 剪影形状',SHAPES)+selectBlock('motif','3 · 原创图案',MOTIFS)+selectBlock('position','4 · 图案位置',POSITIONS)+'</div><div class="paper-souvenir-stage"><canvas data-paper-preview width="750" height="420" role="img" aria-label="你的剪纸风景和纪念图案预览"></canvas><button type="button" class="paper-place" data-paper-place="left" aria-label="把纪念图案摆在左侧" aria-pressed="false"><span aria-hidden="true">＋</span></button><button type="button" class="paper-place" data-paper-place="center" aria-label="把纪念图案摆在中间" aria-pressed="false"><span aria-hidden="true">＋</span></button><button type="button" class="paper-place" data-paper-place="right" aria-label="把纪念图案摆在右侧" aria-pressed="false"><span aria-hidden="true">＋</span></button></div><p class="paper-placement-hint" role="status">直接点画面下方的圆圈，移动纪念图案。</p><p class="paper-souvenir-hint">这是数字研学纪念图案，不是正式盖章、邮票或寄送。纸艺模式不加入头像或昵称。</p></fieldset>';
 }
 function read(rootNode){
  let value={};for(const k of ['palette','motif','shape','position'])value[k]=rootNode.querySelector('[data-paper-choice="'+k+'"]')?.value;
  return normalize(value)
 }
 function mount(rootNode,id,invalidate){
  const panel=rootNode.querySelector('[data-paper-options]'),preview=panel?.querySelector('[data-paper-preview]');
  if(!panel||!preview)return;
  const identity=rootNode.querySelector('#postcardIdentity');
  const update=()=>{
   const active=rootNode.querySelector('[name=pcStyle]:checked')?.value==='paper';panel.hidden=!active;
   if(identity){if(active)identity.checked=false;identity.disabled=active;identity.closest('.postcard-identity')?.classList.toggle('paper-hidden-identity',active)}
   if(active){const o=read(rootNode);drawFront(preview.getContext('2d'),preview.width,preview.height,id,o);
    panel.querySelectorAll('[data-paper-place]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.paperPlace===o.position)));
    panel.querySelector('.paper-placement-hint').textContent='图案'+POSITIONS[o.position]+'。点画面下方的圆圈可移动。';
   }
  };
  rootNode.querySelectorAll('[name=pcStyle]').forEach(control=>control.addEventListener('change',update));
  panel.querySelectorAll('[data-paper-choice]').forEach(control=>control.addEventListener('change',()=>{update();invalidate?.()}));
  const position=panel.querySelector('[data-paper-choice="position"]');
  panel.querySelectorAll('[data-paper-place]').forEach(button=>button.addEventListener('click',()=>{
   const next=button.dataset.paperPlace;if(!position||!own(POSITIONS,next)||position.value===next)return;
   position.value=next;position.dispatchEvent(new Event('change',{bubbles:true}));
  }));
  // Existing radio changes already invalidate the existing preview through bindPostcard.
  update();
 }
 const api=Object.freeze({markup,read,mount,drawFront,drawBackStamp,normalize,drawSeal,PALETTES,MOTIFS,SHAPES,POSITIONS});
 root.EarthPaperSouvenir=api;
 if(typeof module==='object'&&module.exports)module.exports=api;
})(typeof window==='object'?window:globalThis);
