// ====== PENGATURAN GAMPANG ======
const NAMA_1 = 'NOCTYRA', NAMA_2 = 'FM';
const ROLE_1 = 'WEB', ROLE_2 = 'DEVELOPER', ROLE_TEXT = 'Web Developer';
const USERNAME = 'NOCTYRA.FM';
const PHOTO_DEPAN = 'https://i.imgur.com/s0fiiMc.png';       // link foto depan, contoh: 'https://i.imgur.com/AbCdEf1.png'
const PHOTO_BELAKANG = 'https://i.imgur.com/MN4a3Uz.png';    // link foto belakang (kosongkan kalau mau desain hati)
const STRAP = '#0b0f0e', CARD_A = '#1d2f2b', CARD_B = '#060f0d', METAL = 0xcfd8dc;
// ================================

(function(){ // tampilkan error di layar kalau ada masalah
  function show(m){ let b=document.getElementById('dbg'); if(!b){ b=document.createElement('div'); b.id='dbg';
    b.style.cssText='position:fixed;left:8px;right:8px;top:60px;z-index:9;padding:10px;border-radius:10px;background:#fff;color:#c00;font:12px monospace;word-break:break-word'; document.body.appendChild(b);} b.textContent+=m+' | '; }
  addEventListener('error',e=>show('Error: '+e.message+' (baris '+e.lineno+')'));
  if(typeof THREE==='undefined') show('THREE.js tidak termuat (cek internet)');
})();

document.querySelector('.solid').textContent = NAMA_1;
document.querySelector('.outline').textContent = NAMA_2;
document.querySelector('.role b').textContent = ROLE_TEXT;
document.querySelector('.logo').textContent = (NAMA_1+' '+NAMA_2).toLowerCase();

function imgurFix(u){ u=u.trim(); const m=/^https?:\/\/(?:www\.)?imgur\.com\/(?!a\/|gallery\/)(\w+)$/.exec(u); return m ? 'https://i.imgur.com/'+m[1]+'.jpg' : u; }
function loadImg(u,cb){ if(!u) return; const im=new Image(); im.crossOrigin='anonymous'; im.onload=()=>cb(im);
  im.onerror=()=>dispatchEvent(new ErrorEvent('error',{message:'Foto gagal dimuat, cek link: '+u})); im.src=imgurFix(u); }
const FONT = '"Segoe UI",Roboto,"Helvetica Neue",sans-serif';
function fit(g,txt,pre,size,maxW){ g.font=`${pre} ${size}px ${FONT}`; while(g.measureText(txt).width>maxW && size>14){ size-=2; g.font=`${pre} ${size}px ${FONT}`; } }
function rr(g,x,y,w,h,r){ g.beginPath(); g.moveTo(x+r,y); g.arcTo(x+w,y,x+w,y+h,r); g.arcTo(x+w,y+h,x,y+h,r); g.arcTo(x,y+h,x,y,r); g.arcTo(x,y,x+w,y,r); g.closePath(); }

// ---- renderer, kamera, cahaya ----
const canvas = document.getElementById('c'), hint = document.getElementById('hint');
const renderer = new THREE.WebGLRenderer({canvas, antialias:true, alpha:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
renderer.outputEncoding = THREE.sRGBEncoding;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(40,1,.1,100);
camera.position.set(0,0,10);
const HALF_H = 10*Math.tan(20*Math.PI/180);   // setengah tinggi layar di bidang z=0
let AX = 0, CS = 1;
const AY = HALF_H + .5;                        // titik gantung, sedikit di atas layar

(function(){
  const c=document.createElement('canvas'); c.width=512; c.height=256; const g=c.getContext('2d');
  const gr=g.createLinearGradient(0,0,0,256); gr.addColorStop(0,'#fff'); gr.addColorStop(.5,'#cfe9e4'); gr.addColorStop(1,'#5f9c92');
  g.fillStyle=gr; g.fillRect(0,0,512,256); g.fillStyle='#fff'; g.fillRect(60,40,90,50); g.fillRect(330,30,120,40); g.fillRect(220,120,60,30);
  const tex=new THREE.CanvasTexture(c); tex.mapping=THREE.EquirectangularReflectionMapping; tex.encoding=THREE.sRGBEncoding;
  scene.environment = new THREE.PMREMGenerator(renderer).fromEquirectangular(tex).texture;
})();
scene.add(new THREE.AmbientLight(0xffffff,.55));
const key = new THREE.DirectionalLight(0xffffff,1.1); key.position.set(3,5,8); scene.add(key);

function resize(){
  const w=innerWidth,h=innerHeight; renderer.setSize(w,h,false);
  camera.aspect=w/h; camera.updateProjectionMatrix();
  const hw=HALF_H*camera.aspect; AX = camera.aspect>1.2 ? hw*.5 : hw*.26; CS = camera.aspect>1.2 ? .85 : .64;
}
addEventListener('resize',resize); resize();

// ---- lanyard (pita bertulisan) ----
const sc=document.createElement('canvas'); sc.width=128; sc.height=512; const sg=sc.getContext('2d');
sg.fillStyle=STRAP; sg.fillRect(0,0,128,512);
sg.fillStyle='#ffffff1f'; sg.fillRect(8,0,4,512); sg.fillRect(116,0,4,512);
sg.fillStyle='#fff'; sg.textAlign='center'; sg.textBaseline='middle';
const strapTxt = (NAMA_1+' '+NAMA_2).toUpperCase()+'  ■'; fit(sg,strapTxt,'800',30,226);
for(const y of [128,384]){ sg.save(); sg.translate(64,y); sg.rotate(-Math.PI/2); sg.fillText(strapTxt,0,0); sg.restore(); }
const strapTex = new THREE.CanvasTexture(sc);
strapTex.wrapT = THREE.RepeatWrapping; strapTex.encoding = THREE.sRGBEncoding;

const S=44, HW=.12, rg=new THREE.BufferGeometry();
const pos=new Float32Array((S+1)*6), uvs=new Float32Array((S+1)*4), nor=new Float32Array((S+1)*6), idxs=[];
for(let j=0;j<=S;j++){ nor[j*6+2]=1; nor[j*6+5]=1; if(j<S){ const a=2*j; idxs.push(a,a+1,a+2,a+1,a+3,a+2); } }
rg.setAttribute('position',new THREE.BufferAttribute(pos,3));
rg.setAttribute('uv',new THREE.BufferAttribute(uvs,2));
rg.setAttribute('normal',new THREE.BufferAttribute(nor,3));
rg.setIndex(idxs);
const ribbon = new THREE.Mesh(rg,new THREE.MeshStandardMaterial({map:strapTex,roughness:.6,side:THREE.DoubleSide}));
ribbon.frustumCulled=false; scene.add(ribbon);

// ---- klip logam ----
const metal = new THREE.MeshStandardMaterial({color:METAL,metalness:.9,roughness:.22});
const clip = new THREE.Group();
const cb = new THREE.Mesh(new THREE.BoxGeometry(.46,.3,.1),metal); cb.position.y=.06; clip.add(cb);
scene.add(clip);

// ---- kartu ----
const CW=1.7, CH=2.5, TOP=-.05, CARD_L=2.3;
function cardShape(){
  const s=new THREE.Shape(), x=-CW/2, y=TOP-CH, w=CW, h=CH, r=.17;
  s.moveTo(x+r,y); s.lineTo(x+w-r,y); s.quadraticCurveTo(x+w,y,x+w,y+r); s.lineTo(x+w,y+h-r); s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);
  s.lineTo(x+r,y+h); s.quadraticCurveTo(x,y+h,x,y+h-r); s.lineTo(x,y+r); s.quadraticCurveTo(x,y,x+r,y);
  const hole=new THREE.Path(), hx=-.24, hy=TOP-.34;
  hole.moveTo(hx,hy); hole.lineTo(hx+.48,hy); hole.lineTo(hx+.48,hy+.12); hole.lineTo(hx,hy+.12); hole.lineTo(hx,hy);
  s.holes.push(hole); return s;
}
function remapUV(geo){ const p=geo.attributes.position, uv=geo.attributes.uv;
  for(let i=0;i<p.count;i++) uv.setXY(i,(p.getX(i)+CW/2)/CW,(p.getY(i)-(TOP-CH))/CH); }

const FW=512, FH=768, fc=document.createElement('canvas'); fc.width=FW; fc.height=FH; const fg=fc.getContext('2d');
function drawFront(img){
  const g=fg;
  const bg=g.createLinearGradient(0,0,FW,FH); bg.addColorStop(0,CARD_A); bg.addColorStop(1,CARD_B);
  g.fillStyle=bg; g.fillRect(0,0,FW,FH);
  const gl=g.createRadialGradient(380,160,10,380,160,300); gl.addColorStop(0,'#2ee6b645'); gl.addColorStop(1,'#2ee6b600');
  g.fillStyle=gl; g.fillRect(0,0,FW,FH);
  g.strokeStyle='#2ee6b6aa'; g.lineWidth=3; rr(g,20,20,FW-40,FH-40,34); g.stroke();
  g.save(); rr(g,20,20,FW-40,FH-40,34); g.clip();
  g.textAlign='left'; g.fillStyle='#ffffff1c';                      // tulisan besar di belakang foto
  fit(g,ROLE_1,'italic 900',120,430); g.fillText(ROLE_1,40,560);
  fit(g,ROLE_2,'italic 900',120,430); g.fillText(ROLE_2,40,665);
  if(img){ const bx=20, by=250, bw=FW-40, bh=FH-by-20, r=Math.max(bw/img.width,bh/img.height), w=img.width*r, h=img.height*r;
    const oc=document.createElement('canvas'); oc.width=bw; oc.height=bh; const og=oc.getContext('2d');
    og.drawImage(img,(bw-w)/2,(bh-h)*.1,w,h);
    og.globalCompositeOperation='destination-in';                       // sisi atas foto dipudarkan
    const fd=og.createLinearGradient(0,0,0,bh); fd.addColorStop(0,'#0000'); fd.addColorStop(.4,'#000'); fd.addColorStop(1,'#000');
    og.fillStyle=fd; og.fillRect(0,0,bw,bh);
    og.globalCompositeOperation='source-over';                          // bawah digelapkan supaya tulisan terbaca
    const bd=og.createLinearGradient(0,bh*.72,0,bh); bd.addColorStop(0,'#0000'); bd.addColorStop(1,'#030d0bcc');
    og.fillStyle=bd; og.fillRect(0,bh*.72,bw,bh*.28);
    g.drawImage(oc,bx,by); }
  else { g.fillStyle='#33433f'; g.beginPath(); g.arc(256,500,62,0,7); g.fill();
    g.beginPath(); g.ellipse(256,700,140,120,0,0,7); g.fill(); }
  g.restore();
  g.textAlign='left'; g.fillStyle='#2ee6b6'; g.font=`600 20px ui-monospace,monospace`; g.fillText('</> ID CARD',44,128);
  g.fillStyle='#fff'; fit(g,NAMA_1,'italic 900',92,370); g.fillText(NAMA_1,44,225);
  g.lineWidth=3; g.strokeStyle='#2ee6b6'; fit(g,NAMA_2,'italic 900',92,370); g.strokeText(NAMA_2,44,310);
  ['★','◆','▲','✦'].forEach((s,i)=>{ const y=250+i*62; g.fillStyle='#ffffff22'; g.beginPath(); g.arc(452,y,22,0,7); g.fill();
    g.fillStyle='#2ee6b6'; g.font=`24px ${FONT}`; g.textAlign='center'; g.fillText(s,452,y+8); });
  g.textAlign='center'; g.fillStyle='#ffffff1f'; rr(g,96,716,320,38,19); g.fill();
  g.fillStyle='#2ee6b6'; g.font=`600 16px ${FONT}`; g.fillText('portofolio | @'+USERNAME,256,741);
}
drawFront(null);
const texF = new THREE.CanvasTexture(fc); texF.encoding=THREE.sRGBEncoding; texF.anisotropy=4;
loadImg(PHOTO_DEPAN,im=>{ drawFront(im); texF.needsUpdate=true; });

const bc=document.createElement('canvas'); bc.width=FW; bc.height=FH; const bk=bc.getContext('2d');
function drawBack(img){
  const g=bk, bgr=g.createLinearGradient(0,0,FW,FH); bgr.addColorStop(0,CARD_B); bgr.addColorStop(1,CARD_A);
  g.fillStyle=bgr; g.fillRect(0,0,FW,FH);
  if(img){ const r=Math.max(FW/img.width,FH/img.height), w=img.width*r, h=img.height*r; g.drawImage(img,(FW-w)/2,(FH-h)*.3,w,h); }
  else { g.textAlign='center'; g.fillStyle='#2ee6b6'; g.font=`150px ${FONT}`; g.fillText('</>',256,400);
    g.fillStyle='#8fb8ae'; fit(g,'thank you for visiting','700',30,400); g.fillText('thank you for visiting',256,560); }
  g.strokeStyle='#2ee6b6aa'; g.lineWidth=3; rr(g,20,20,FW-40,FH-40,34); g.stroke();
}
drawBack(null);
const texB = new THREE.CanvasTexture(bc); texB.encoding=THREE.sRGBEncoding;
loadImg(PHOTO_BELAKANG,im=>{ drawBack(im); texB.needsUpdate=true; });

const card = new THREE.Group(), spinG = new THREE.Group(); card.add(spinG); scene.add(card);
const shape = cardShape();
const body = new THREE.Mesh(new THREE.ExtrudeGeometry(shape,{depth:.08,bevelEnabled:true,bevelThickness:.03,bevelSize:.025,bevelSegments:3,curveSegments:16}),
  new THREE.MeshPhysicalMaterial({color:0x22332f,roughness:.3,clearcoat:1}));
body.geometry.translate(0,0,-.04);
const gF = new THREE.ShapeGeometry(shape,20); remapUV(gF);
const pf = new THREE.Mesh(gF,new THREE.MeshPhysicalMaterial({map:texF,roughness:.3,clearcoat:1,clearcoatRoughness:.1})); pf.position.z=.074;
const gB = new THREE.ShapeGeometry(shape,20); remapUV(gB);
const pb = new THREE.Mesh(gB,new THREE.MeshPhysicalMaterial({map:texB,roughness:.3,clearcoat:1})); pb.position.z=-.074; pb.rotation.y=Math.PI;
const ring = new THREE.Mesh(new THREE.TorusGeometry(.19,.035,10,24),metal); ring.position.y=-.27; ring.rotation.y=1.1;
spinG.add(body,pf,pb,ring);

// ---- fisika tali (verlet) ----
const RN=6, SEG=.62;
const P=[], MASS=[0,1,1,1,1,1,1,.35];     // titik 0..RN = tali, RN+1 = dasar kartu
for(let i=0;i<=RN;i++) P.push({x:AX,y:AY-i*SEG,px:AX,py:AY-i*SEG});
P.push({x:AX,y:AY-RN*SEG-CARD_L*CS,px:AX-.15,py:AY-RN*SEG-CARD_L*CS});
const BI=RN+1;
let spin=0, spinV=0, drag=null, stiff=1, flip=0, flipT=0, down=null;

function step(dt){
  P[0].x=P[0].px=AX; P[0].y=P[0].py=AY;
  stiff += ((drag?.55:1)-stiff)*.12; if(stiff>.995) stiff=1;
  for(let i=1;i<=BI;i++){ const p=P[i], vx=(p.x-p.px)*.995, vy=(p.y-p.py)*.995;
    p.px=p.x; p.py=p.y; p.x+=vx; p.y+=vy-30*dt*dt; }
  for(let k=0;k<18;k++){
    for(let i=0;i<BI;i++){
      const a=P[i], b=P[i+1], wa=MASS[i], wb=MASS[i+1], ws=wa+wb;
      const len = i===RN ? CARD_L*CS : SEG, kk = i===RN ? 1 : stiff;
      const dx=b.x-a.x, dy=b.y-a.y, d=Math.hypot(dx,dy)||1e-4, f=(d-len)/d*kk;
      a.x+=dx*f*wa/ws; a.y+=dy*f*wa/ws; b.x-=dx*f*wb/ws; b.y-=dy*f*wb/ws;
    }
    if(drag){ P[drag.i].x=drag.x; P[drag.i].y=drag.y; }
  }
  const vxl=P[BI].x-P[BI].px;
  spinV += vxl*1.2; spinV*=.97; spinV-=spin*.025; spin+=spinV;
}

function updRibbon(){
  const cv=new THREE.CatmullRomCurve3(P.slice(0,RN+1).map(p=>new THREE.Vector3(p.x,p.y,0)));
  const pts=cv.getSpacedPoints(S); let len=0;
  for(let j=0;j<=S;j++){
    const a=pts[Math.max(0,j-1)], b=pts[Math.min(S,j+1)], p=pts[j];
    if(j) len+=p.distanceTo(pts[j-1]);
    let tx=b.x-a.x, ty=b.y-a.y; const d=Math.hypot(tx,ty)||1; tx/=d; ty/=d;
    const nx=-ty*HW*CS, ny=tx*HW*CS, v=-len/1.4;
    pos.set([p.x+nx,p.y+ny,0,p.x-nx,p.y-ny,0],j*6);
    uvs.set([1,v,0,v],j*4);
  }
  rg.attributes.position.needsUpdate=true; rg.attributes.uv.needsUpdate=true;
}

function draw(){
  const A=P[RN], B=P[BI], Q=P[RN-1];
  clip.position.set(A.x,A.y,0); clip.scale.setScalar(CS); card.scale.setScalar(CS); clip.rotation.z=Math.atan2(A.x-Q.x,-(A.y-Q.y));
  card.position.set(A.x,A.y,0); card.rotation.z=Math.atan2(B.x-A.x,-(B.y-A.y));
  flip+=(flipT-flip)*.14;
  spinG.rotation.y=flip+Math.max(-1,Math.min(1,spin));
  updRibbon();
}

// ---- tarik kartu ----
const ray=new THREE.Raycaster(), plane=new THREE.Plane(new THREE.Vector3(0,0,1),0), v3=new THREE.Vector3();
function world(e){
  const r=canvas.getBoundingClientRect();
  ray.setFromCamera(new THREE.Vector2(((e.clientX-r.left)/r.width)*2-1,-((e.clientY-r.top)/r.height)*2+1),camera);
  ray.ray.intersectPlane(plane,v3); return v3;
}
let off={x:0,y:0};
canvas.addEventListener('pointerdown',e=>{
  e.preventDefault(); try{ canvas.setPointerCapture(e.pointerId); }catch(_){}
  const w=world(e);
  if(!ray.intersectObject(card,true).length) return;
  const A=P[RN], B=P[BI], ax=B.x-A.x, ay=B.y-A.y;
  const t=((w.x-A.x)*ax+(w.y-A.y)*ay)/(ax*ax+ay*ay);
  const i = t>.35 ? BI : RN;
  off={x:P[i].x-w.x,y:P[i].y-w.y}; drag={i,x:P[i].x,y:P[i].y};
  hint.classList.add('hide'); down={x:e.clientX,y:e.clientY,t:performance.now()};
});
canvas.addEventListener('pointermove',e=>{
  if(!drag) return; e.preventDefault();
  const w=world(e); let x=w.x+off.x, y=w.y+off.y;
  const dx=x-AX, dy=y-AY, d=Math.hypot(dx,dy), R=(drag.i===BI ? RN*SEG+CARD_L*CS : RN*SEG)*1.2;
  if(d>R){ x=AX+dx/d*R; y=AY+dy/d*R; }
  drag.x=x; drag.y=y;
});
const release=e=>{
  if(down && e.type==='pointerup' && Math.hypot(e.clientX-down.x,e.clientY-down.y)<10 && performance.now()-down.t<500) flipT = flipT ? 0 : Math.PI;   // tap = balik kartu
  down=null; drag=null;
};
canvas.addEventListener('pointerup',release);
canvas.addEventListener('pointercancel',release);

let acc=0, prev=performance.now();
(function loop(now){
  acc+=Math.min(.05,(now-prev)/1000); prev=now;
  while(acc>=1/60){ step(1/60); acc-=1/60; }
  draw(); renderer.render(scene,camera); requestAnimationFrame(loop);
})(prev);
