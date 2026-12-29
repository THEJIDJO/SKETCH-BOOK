const $=s=>document.querySelector(s),T=THREE,PI=Math.PI,uid=()=>Math.random().toString(36).slice(2,10),LAST=4;
let ph=Array.from({length:10},()=>[]),imgs={},els={},spread=-1,closed=1,turn=null,cover=0,decor=0,db;
const coverColors=['#141416','#7d1f1c','#1e2d52','#2f4534'];
const paperColors=['#f6d9d5','#dbe7f3','#e3eed6','#f9ebc4','#e8ddf2','#d5ede9','#fbdfc4','#e6e4df','#f4d6e4','#d9e0f5'];
const inks=['#b8362b','#24467f','#3f6b46','#b9861e','#7a3f7d','#1f7a80','#c0622a','#444','#a9486a','#4b5aa8'];

const R=new T.WebGLRenderer({antialias:true});R.setPixelRatio(Math.min(devicePixelRatio,2));R.outputEncoding=T.sRGBEncoding;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.setClearColor(0xffffff);document.body.prepend(R.domElement);
const scene=new T.Scene(),cam=new T.PerspectiveCamera(35,1,1,100),book=new T.Group(),left=new T.Group();scene.add(book);book.add(left);left.position.z=.27;const right=new T.Group();book.add(right);right.position.z=.27;
scene.add(new T.AmbientLight(0xffffff,.68));const sun=new T.DirectionalLight(0xfff5e8,.48);sun.position.set(-3,4,9);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0004;sun.shadow.normalBias=.03;sun.shadow.radius=5;
Object.assign(sun.shadow.camera,{left:-7,right:7,top:7,bottom:-7});scene.add(sun);
const floor=new T.Mesh(new T.PlaneGeometry(80,80),new T.ShadowMaterial({opacity:.16}));floor.position.z=-.12;floor.receiveShadow=true;floor.material.side=T.DoubleSide;book.add(floor);

const canvas=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f&&f(c.getContext('2d'));return c};
const tex=c=>{const t=new T.CanvasTexture(c);t.anisotropy=8;t.encoding=T.sRGBEncoding;return t};
const mat=o=>{const m=new T.MeshStandardMaterial(Object.assign({roughness:.75},o));if(o.color!==undefined)m.color.convertSRGBToLinear();return m};
const steel=mat({color:0xbfc2c6,metalness:.6,roughness:.3}),gold=mat({color:0xd4ac55,metalness:.55,roughness:.3});
function add(g,m,x,y,z,p=book){const o=new T.Mesh(g,m);o.position.set(x,y,z-(p===left||p===right?.27:0));o.castShadow=o.receiveShadow=true;p.add(o);return o}
const box=(w,h,d,m,x,y,z,p)=>add(new T.BoxGeometry(w,h,d),m,x,y,z,p);
const flat=(w,h,cw,ch,f,x,y,z,p)=>add(new T.PlaneGeometry(w,h),mat({map:tex(canvas(cw,ch,f)),transparent:true,alphaTest:.2}),x,y,z,p);
function rounded(w,h,d,m,x,y,z,p){const s=new T.Shape(),a=w/2,b=h/2,r=.12;s.moveTo(-a+r,-b);s.lineTo(a-r,-b);s.quadraticCurveTo(a,-b,a,-b+r);s.lineTo(a,b-r);s.quadraticCurveTo(a,b,a-r,b);s.lineTo(-a+r,b);s.quadraticCurveTo(-a,b,-a,b-r);s.lineTo(-a,-b+r);s.quadraticCurveTo(-a,-b,-a+r,-b);
 const g=new T.ExtrudeGeometry(s,{depth:d,bevelSize:.02,bevelThickness:.02,bevelSegments:3});g.translate(0,0,-d/2);return add(g,m,x,y,z,p)}
const leather=mat({color:coverColors[0],roughness:.55}),paper=mat({color:0xeee8da}),pageTex=[0,1].map(()=>tex(canvas(600,800))),pageMesh=[];
for(const s of[-1,1]){const p=s<0?left:right;rounded(3.22,4.22,.08,leather,s*1.63,0,.16,p);box(2.99,3.99,.05,paper,s*1.6,0,.215,p);
 pageMesh.push(add(new T.PlaneGeometry(3,4),mat({map:pageTex[s<0?0:1],roughness:.95}),s*1.6,0,.252,p))}
box(.16,4.18,.08,leather,0,0,.19);
for(const y of[1.25,.45,-.45,-1.25])add(new T.TorusGeometry(.16,.028,12,30,PI),steel,0,y,.26).rotation.x=PI/2;

function drawArt(g){
 g.fillStyle=coverColors[cover];g.fillRect(0,0,644,844);g.strokeStyle='#d4ac5566';g.lineWidth=2;
 for(let r=0;r<38;r++)for(let c=0;c<10;c++){const x=c*72+(r%2)*36,y=r*24;if(y<500&&decor<2)continue;for(let k=34;k>6;k-=9){g.fillStyle=coverColors[cover];g.beginPath();g.arc(x,y,k,PI,0);g.fill();g.stroke()}}
 g.strokeStyle='#e9e2d0';g.lineWidth=5;g.beginPath();g.moveTo(58,0);g.lineTo(58,844);for(const y of[105,315,530,740]){g.moveTo(0,y);g.lineTo(58,y)}g.stroke();
 g.fillStyle='#f1eadb';g.fillRect(450,70,100,330);
 g.strokeStyle='#d4ac55';g.lineWidth=3;g.strokeRect(460,80,80,310);
 if(decor===1){g.strokeStyle='#ddd';g.lineWidth=5;g.beginPath();g.moveTo(100,250);g.quadraticCurveTo(320,360,620,620);g.stroke();g.lineWidth=10;g.beginPath();g.arc(100,250,16,0,7);g.stroke();
  g.fillStyle='#8a5fc0';g.beginPath();g.ellipse(100,305,24,34,0,0,7);g.fill();g.fillStyle='#8bd13f';g.fillRect(120,275,20,60);
  g.fillStyle='#f2b6c6';for(const[x,y]of[[300,150],[360,210],[260,620],[500,520],[180,720]])for(let a=0;a<5;a++){g.beginPath();g.ellipse(x+Math.cos(a*1.257)*14,y+Math.sin(a*1.257)*14,14,8,a*1.257,0,7);g.fill()}}
 if(decor===2){g.strokeStyle='#d4ac55';g.lineCap='round';for(let i=0;i<10;i++){g.lineWidth=14-i;g.beginPath();g.arc(300,330,115+i%3*3,.5+i*.06,6-i*.1);g.stroke()}}
}
const art=flat(3.22,4.22,644,844,drawArt,-1.63,0,.092,left);art.rotation.y=PI;art.material.roughness=.6;
function drawBack(g){g.fillStyle=coverColors[cover];g.fillRect(0,0,644,844);g.strokeStyle='#d4ac5566';g.lineWidth=2;for(let r=0;r<38;r++)for(let c=0;c<10;c++)for(let k=34;k>6;k-=9){g.fillStyle=coverColors[cover];g.beginPath();g.arc(c*72+(r%2)*36,r*24,k,PI,0);g.fill();g.stroke()}g.strokeStyle='#e9e2d0';g.lineWidth=5;g.beginPath();g.moveTo(586,0);g.lineTo(586,844);for(const y of[105,315,530,740]){g.moveTo(644,y);g.lineTo(586,y)}g.stroke()}
const backArt=flat(3.22,4.22,644,844,drawBack,1.63,0,.092,right);backArt.rotation.y=PI;
const extras=new T.Group();right.add(extras);extras.position.z=-.27;
for(const x of[.9,2.3]){box(.8,.3,.05,steel,x,1.96,.38,extras);add(new T.TorusGeometry(.11,.045,10,24),steel,x,2.2,.38,extras)}
['#8bd13f','#f2a6c4','#9fd0f5','#e3342f','#b59af0'].forEach((c,i)=>box(.3,.5,.02,mat({color:c}),3.28,1.4-i*.58,.13,extras));
const swatch=new T.Group();right.add(swatch);swatch.position.z=-.27;
flat(.9,1,96,112,g=>{for(let y=0;y<14;y++)for(let x=0;x<12;x++){g.fillStyle=(x+y)%2?'#d5472f':'#34398f';g.fillRect(x*8,y*8,8,8)}},2.6,-2,.1,swatch).rotation.z=-.08;
flat(.6,.9,120,180,g=>{g.fillStyle='#f4f1e8';g.fillRect(0,0,120,180);g.fillStyle='#111';for(let x=10;x<110;x+=7)g.fillRect(x,130,2+x%4,36)},1.85,-2.1,.11,swatch);

const cross=it=>[Math.max(32,Math.min(568,it.x+it.w)),Math.max(32,Math.min(768,it.y))];
function prune(){const used=new Set(ph.flat().map(i=>i.k));for(const k in imgs)if(!used.has(k)){delete imgs[k];delete els[k]}}
function paint(c,i){
 const g=c.getContext('2d'),x=i%2?556:0;g.fillStyle=paperColors[i];g.fillRect(0,0,600,800);
 for(let n=0;n<3000;n++){g.fillStyle=n%2?'#00000009':'#ffffff40';g.fillRect(n*97.13%600,n*n*.731%800,2,2)}
 g.fillStyle=inks[i];g.fillRect(x,0,44,800);g.strokeStyle='#fff9';g.lineWidth=3;
 for(let y=0;y<830;y+=30){g.beginPath();if(i%3===0)g.arc(x+22,y,18,PI,0);else if(i%3===1){g.moveTo(x,y);g.lineTo(x+44,y+24)}else g.arc(x+22,y,8,0,7);g.stroke()}
 g.fillStyle=inks[i];g.font='italic 30px Georgia';g.textAlign='center';g.fillText(i+1,300,772);
 // мелочи на странице: скотч, скрепка, марка или диск
 const cx=i%2?90:510;g.save();
 if(i%3===0){g.translate(cx,80);g.rotate(i%2?-.4:.4);g.fillStyle='#cbb98a99';g.fillRect(-65,-16,130,32)}
 else if(i%3===1){g.strokeStyle='#8a8f96';g.lineWidth=5;g.lineJoin='round';g.beginPath();g.roundRect?g.roundRect(cx-14,20,28,92,14):g.rect(cx-14,20,28,92);g.moveTo(cx-6,45);g.lineTo(cx-6,96);g.stroke()}
 else{g.fillStyle='#fff';g.fillRect(cx-40,40,80,96);g.fillStyle=inks[(i+3)%10];g.fillRect(cx-32,48,64,80);g.fillStyle='#fff';g.beginPath();g.arc(cx,88,18,0,7);g.fill()}
 g.restore();
 for(const it of ph[i]){const m=els[it.k];if(!m)continue;const h=it.h=it.w*m.height/m.width;g.save();g.shadowColor='#0004';g.shadowBlur=14;g.shadowOffsetY=7;g.fillStyle='#fff';g.fillRect(it.x,it.y,it.w,h);g.shadowColor='#0000';g.drawImage(m,it.x+10,it.y+10,it.w-20,h-20);g.fillStyle='#d8cfb5bb';g.fillRect(it.x+it.w*.35,it.y-13,it.w*.3,28);if(editing){const[a,b]=cross(it);g.fillStyle='#111';g.beginPath();g.arc(a,b,32,0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=6;g.beginPath();g.moveTo(a-12,b-12);g.lineTo(a+12,b+12);g.moveTo(a+12,b-12);g.lineTo(a-12,b+12);g.stroke()}g.restore()}
}
const show=(side,i)=>{paint(pageTex[side].image,i);pageTex[side].needsUpdate=true};
const draw=()=>{const s=Math.min(Math.max(spread,0),LAST);show(0,s*2);show(1,s*2+1);$('#info').textContent=editing?'× удаляет фото · касание меняет размер':spread<0?'нажмите на обложку':spread>LAST?'конец':`${spread+1} из ${LAST+1} · смахните лист`};

function setLook(){leather.color.set(coverColors[cover]).convertSRGBToLinear();drawArt(art.material.map.image.getContext('2d'));art.material.map.needsUpdate=true;drawBack(backArt.material.map.image.getContext('2d'));backArt.material.map.needsUpdate=true;extras.visible=decor===0;swatch.visible=decor<2;save()}
function save(){try{db.transaction('s','readwrite').objectStore('s').put({ph,imgs,cover,decor},'v2')}catch(e){}}

function sheet(a,b){const g=new T.PlaneGeometry(3,4,24,1),bt=tex(b);bt.wrapS=T.RepeatWrapping;bt.repeat.x=-1;
 return{g,meshes:[[tex(a),T.FrontSide],[bt,T.BackSide]].map(([map,side])=>{const o=new T.Mesh(g,mat({map,side}));o.frustumCulled=false;book.add(o);return o})}}
function bend(s,p){const a=s.g.attributes.position,t=p*PI;let x=.1*Math.cos(t),z=.268;
 for(let i=0;i<=24;i++){if(i){const q=t-.7*Math.sin(t)*i/24;x+=Math.cos(q)*.125;z+=Math.sin(q)*.125}a.setXYZ(i,x,2,z);a.setXYZ(i+25,x,-2,z)}a.needsUpdate=true;s.g.computeVertexNormals()}
function go(d){
 if(turn||!db&&db!==null)return;
 if(spread<0||spread>LAST){if((spread<0?closed:back)<.9)return;if(spread<0?d<0:d>0)return;spread=spread<0?0:LAST;draw();return}
 const to=spread+d;if(to<0||to>LAST){spread=to<0?-1:LAST+1;$('#info').textContent=to<0?'закрыт':'конец';return}
 const mk=i=>{const c=canvas(600,800);paint(c,i);return c},f=d>0;
 const s=sheet(mk(f?spread*2+1:to*2+1),mk(f?to*2:spread*2));
 show(f?1:0,f?to*2+1:to*2);turn={s,to,d,t:0};bend(s,f?0:1)
}

const turner=new T.Group();scene.add(turner);turner.add(book);let back=0;
function resize(){R.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}addEventListener('resize',resize);
function loop(){requestAnimationFrame(loop);
 closed+=((spread<0?1:0)-closed)*.1;back+=((spread>LAST?1:0)-back)*.1;right.rotation.y=-PI*back;left.rotation.y=closed*PI;
 book.position.x=1.65*(back-closed);book.rotation.set(-.12-.14*(1-closed),-.22*closed,0);
 const k=Math.tan(cam.fov*PI/360),W=7.2-(closed+back)*2.9;cam.position.z=Math.max(3.4/k,W/2/(k*cam.aspect));
 if(turn){turn.t=Math.min(1,turn.t+.028);const e=turn.t*turn.t*(3-2*turn.t);bend(turn.s,turn.d>0?e:1-e);
  if(turn.t===1){spread=turn.to;turn.s.meshes.forEach(m=>{book.remove(m);m.material.map.dispose();m.material.dispose()});turn.s.g.dispose();turn=null;draw()}}
 R.render(scene,cam)}

const load=k=>new Promise(ok=>{const m=new Image();m.onload=()=>{els[k]=m;ok()};m.onerror=ok;m.src=imgs[k]});
let editing=false,sure=0;
$('#clear').onclick=()=>{const b=$('#clear');if(turn)return;if(spread<0||spread>LAST){$('#info').textContent='сначала откройте разворот';return}
 const reset=()=>{clearTimeout(sure);sure=0;b.textContent='Очистить'};
 if(!sure){b.textContent='Точно очистить?';sure=setTimeout(reset,3000);return}
 reset();ph[spread*2]=[];ph[spread*2+1]=[];prune();draw();save()};
$('#edit').onclick=()=>{editing=!editing;for(const id of['add','clear','color','decor'])$('#'+id).hidden=!editing;$('#edit').textContent=editing?'✓ Готово':'✎ Редактировать';draw()};
$('#color').onclick=()=>{cover=(cover+1)%coverColors.length;setLook()};
$('#decor').onclick=()=>{decor=(decor+1)%3;setLook()};
$('#add').onclick=()=>{if(!turn)$('#file').click()};
$('#file').onchange=async e=>{spread=Math.min(Math.max(spread,0),LAST);
 for(const f of e.target.files){const url=URL.createObjectURL(f),m=new Image();m.src=url;try{await m.decode()}catch(x){$('#info').textContent='это фото не открылось';continue}
  const s=Math.min(1,1200/Math.max(m.width,m.height)),k=uid();imgs[k]=canvas(m.width*s,m.height*s,g=>g.drawImage(m,0,0,m.width*s,m.height*s)).toDataURL('image/jpeg',.85);URL.revokeObjectURL(url);await load(k);
  const i=spread*2+(ph[spread*2].length>ph[spread*2+1].length?1:0),w=Math.min(380,520*m.width/m.height),n=ph[i].length%4;ph[i].push({k,w,x:(600-w)/2+n*25,y:160+n*50})}
 e.target.value='';draw();save()};

const ray=new T.Raycaster(),cast=(e,l)=>{ray.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2},cam);return ray.intersectObjects(l,true)[0]};
R.domElement.addEventListener('pointerdown',e=>{if(turn)return;
 const sx=e.clientX,sy=e.clientY;let drag,side,list,moved=false;
 const hit=spread>=0&&spread<=LAST&&cast(e,pageMesh);
 if(hit){side=pageMesh.indexOf(hit.object);list=ph[spread*2+side];const x=hit.uv.x*600,y=(1-hit.uv.y)*800;
  if(editing){const d=[...list].reverse().find(i=>{const[a,b]=cross(i);return Math.hypot(x-a,y-b)<55});if(d){list.splice(list.indexOf(d),1);prune();draw();save();return}}
  const it=[...list].reverse().find(i=>x>=i.x&&x<=i.x+i.w&&y>=i.y&&y<=i.y+i.h);if(it&&editing)drag={it,dx:x-it.x,dy:y-it.y}}
 const move=ev=>{if(Math.hypot(ev.clientX-sx,ev.clientY-sy)>6)moved=true;if(!drag||!moved)return;const h=cast(ev,[pageMesh[side]]);if(!h)return;
  drag.it.x=h.uv.x*600-drag.dx;drag.it.y=(1-h.uv.y)*800-drag.dy;show(side,spread*2+side)};
 const up=ev=>{removeEventListener('pointermove',move);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);
  if(drag){const it=drag.it;if(!moved)it.w=it.w>440?220:it.w+100;else if(it.y+it.h/2>800)list.splice(list.indexOf(it),1);else{it.x=Math.max(30-it.w,Math.min(570,it.x));it.y=Math.max(-40,it.y)}draw();save();return}
  const dx=ev.clientX-sx;if(Math.abs(dx)>50)go(dx<0?1:-1);else if(!moved&&hit&&!editing)go(side?1:-1);else if(!moved&&(spread<0||spread>LAST)&&cast(ev,[...pageMesh,art,backArt]))go(spread<0?1:-1)};
 addEventListener('pointermove',move);addEventListener('pointerup',up);addEventListener('pointercancel',up)});
addEventListener('keydown',e=>{if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1)});

(async()=>{resize();draw();setLook();loop();
 try{const req=r=>new Promise((o,n)=>{r.onsuccess=()=>o(r.result);r.onerror=()=>n(r.error)});
  const o=indexedDB.open('sketchbook',1);o.onupgradeneeded=()=>o.result.createObjectStore('s');const d=await req(o),store=()=>d.transaction('s').objectStore('s');
  let v=await req(store().get('v2'));
  if(!v){const old=await req(store().get('book'));if(old){old.pages.slice(0,10).forEach((p,i)=>p.items.forEach(it=>{if(it.type==='img'&&!it.raw){ph[i].push({k:it.img,w:it.w,x:it.x,y:it.y});imgs[it.img]=old.imgs[it.img]}}))}}
  else({ph,imgs,cover,decor}=v);
  await Promise.all(Object.keys(imgs).map(load));db=d}catch(e){db=null}
 draw();setLook()})();
