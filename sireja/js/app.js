const API='https://script.google.com/macros/s/AKfycbzjIJnQu2iKE_0xm60cd-ixU_3wko-IffsTu_VomFPWba5Tw6C46_s1FbZG7Butej3o/exec',$=id=>document.getElementById(id);
const rg=(p,a,b)=>Array.from({length:b-a+1},(_,i)=>p+(a+i));
const FL={
1:[{n:'PST',c:0xf6dfb8,x:5,y:5,w:7,h:7,d:['pelayanan','pengaduan']},
   {n:'IPDS',c:0xcfe3f5,x:12,y:5,w:9,h:7,d:rg('ipds-',1,5)},
   {n:'Pengolahan',c:0xd8efd0,x:21,y:5,w:15,h:7,d:rg('pengolahan-',1,9)},
   {n:'Lobi',c:0xf1ece0,x:5,y:12,w:31,h:12,d:[]}],
2:[{n:'Tata Usaha',c:0xf5d0d8,x:5,y:5,w:10,h:19,d:rg('tu-',1,7)},
   {n:'Teknis',c:0xe6dcf5,x:15,y:5,w:21,h:19,d:['teknis-1','teknis-3','teknis-4','teknis-5','teknis-6','teknis-8'].concat(rg('teknis-',9,24))}]};
const D=[],STAIR={x:33,y:21};
[1,2].forEach(f=>FL[f].forEach(r=>{const cols=Math.floor((r.w-1)/2);r.d.forEach((l,i)=>D.push({l:l,f:f,x:r.x+1.5+(i%cols)*2,y:r.y+1.8+Math.floor(i/cols)*2.2,o:'',cfg:null}))}));
const iso=(x,y)=>({x:(x-y)*32,y:(x+y)*16});
const ST={tk:'',name:'',my:null,f:1,x:20,y:27,tg:null,sit:false,busy:false,moving:false,cfg:{skin:0xf1c27d,hair:0x2b1d14,shirt:0x2f80ed,style:0}};
function okPos(x,y,sit){
 const yard=ST.f===1&&y>=24&&y<=29.5&&x>=2&&x<=38,inB=x>=5.4&&x<=35.6&&y>=5.4&&y<24;
 if(!(yard||(inB&&(y<23.6||(ST.f===1&&x>19&&x<21)))))return false;
 if(!sit)for(const d of D)if(d.f===ST.f&&Math.abs(x-d.x)<.8&&Math.abs(y-d.y)<.6)return false;return true}
function poly(g,c,pts,h){g.fillStyle(c,1);g.fillPoints(pts.map(p=>{const q=iso(p[0],p[1]);return{x:q.x,y:q.y-(h||0)}}),true)}
function box(g,x,y,w,d,h,top,l,r){const L=[x-w/2,y+d/2],F=[x+w/2,y+d/2],R=[x+w/2,y-d/2],B=[x-w/2,y-d/2];
 const s=(P,Q,c)=>{const p=iso(P[0],P[1]),q=iso(Q[0],Q[1]);g.fillStyle(c,1);g.fillPoints([p,q,{x:q.x,y:q.y-h},{x:p.x,y:p.y-h}],true)};
 s(L,F,l);s(F,R,r);poly(g,top,[B,R,F,L],h)}
function drawAv(g,c,t,pose){g.clear();const sit=pose==='sit',w=pose==='walk',sw=w?Math.sin(t/100)*4:0,k=t%10000;
 if(!sit){g.fillStyle(0x334155,1);g.fillRect(-5,-10,4,10+sw/2);g.fillRect(1,-10,4,10-sw/2)}
 g.fillStyle(c.shirt,1);g.fillRoundedRect(-7,-25,14,16,3);
 let ar=[[-9,-12+sw],[9,-12-sw]];
 if(sit){const ty=Math.sin(t/70)*2;ar=[[-6,-13+ty],[6,-13-ty]];
  if(k>=4000&&k<6000)ar[1]=[5,-28];else if(k>=8000)ar=[[-11,-42],[11,-42]]}
 g.lineStyle(4,c.shirt,1);ar.forEach((a,i)=>g.lineBetween(i?7:-7,-22,a[0],a[1]));
 g.fillStyle(c.skin,1);ar.forEach(a=>g.fillCircle(a[0],a[1],2.5));
 if(sit&&k>=4000&&k<6000){g.fillStyle(0xffffff,1);g.fillRect(6,-31,5,6)}
 g.fillStyle(c.skin,1);g.fillCircle(0,-31,7.5);
 g.fillStyle(c.hair,1);g.slice(0,-31,8.2,Math.PI,2*Math.PI,false);g.fillPath();
 if(c.style===1){g.fillRect(-8.2,-31,3,13);g.fillRect(5.2,-31,3,13)}
 if(c.style===2)g.fillRect(-9,-33,18,3);
 g.fillStyle(0x111111,1);g.fillCircle(-2.6,-30,1);g.fillCircle(2.6,-30,1)}
function hash(s){let h=0;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return h}
const SK=[0xf1c27d,0xe0ac69,0xc68642,0x8d5524,0xffdbac],HR=[0x2b1d14,0x6b3e1d,0xc9a227,0x111111,0xb83232],SH=[0x2f80ed,0x27ae60,0xe67e22,0x9b59b6,0xe74c3c,0x34495e];
function guest(n){const h=hash(n);return{skin:SK[h%5],hair:HR[(h>>3)%5],shirt:SH[(h>>6)%6],style:(h>>9)%3}}
function toast(m){const e=$('toast');e.textContent=m;e.style.display='block';clearTimeout(toast.t);toast.t=setTimeout(()=>e.style.display='none',3500)}
async function call(a,d){const r=await fetch(API,{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify(Object.assign({a:a,token:ST.tk},d||{}))});return r.json()}
let S=null;
class Main extends Phaser.Scene{
create(){S=this;const d=ST.my&&D.find(q=>q.l===ST.my);if(d){ST.f=d.f;ST.x=d.x;ST.y=d.y-.75;ST.sit=true}
 S.cur=S.input.keyboard.createCursorKeys();S.wasd=S.input.keyboard.addKeys('W,A,S,D');
 S.input.on('pointerdown',p=>{if(ST.sit)return;ST.tg={x:(p.worldX/32+p.worldY/16)/2,y:(p.worldY/16-p.worldX/32)/2}});
 S.scale.on('resize',()=>S.setZoom());S.lastD=0;S.build()}
setZoom(){S.cameras.main.setZoom(innerWidth<700?.85:1.1)}
build(){S.children.removeAll(true);const f=ST.f,g=S.add.graphics().setDepth(0);
 if(f===1){poly(g,0x9ccc7a,[[0,23],[40,23],[40,31],[0,31]]);poly(g,0xd9d2c3,[[18,24],[22,24],[22,31],[18,31]])}
 poly(g,0xece7dc,[[5,5],[36,5],[36,24],[5,24]]);
 FL[f].forEach(r=>{poly(g,r.c,[[r.x,r.y],[r.x+r.w,r.y],[r.x+r.w,r.y+r.h],[r.x,r.y+r.h]]);
  const p=iso(r.x+r.w/2,r.y+.5);S.add.text(p.x,p.y,r.n.toUpperCase(),{fontSize:'12px',color:'#475569',fontStyle:'bold'}).setOrigin(.5).setAlpha(.7).setDepth(1)});
 const wall=(a,b,h,c,gr)=>{const p=iso(a[0],a[1]),q=iso(b[0],b[1]);gr.fillStyle(c,1);gr.fillPoints([p,q,{x:q.x,y:q.y-h},{x:p.x,y:p.y-h}],true)};
 wall([5,5],[36,5],74,0xcbd5e1,g);wall([5,5],[5,24],74,0xb4c0cf,g);
 const fw=S.add.graphics().setDepth(24.1);if(f===1){wall([5,24],[19,24],18,0xa9b6c6,fw);wall([21,24],[36,24],18,0xa9b6c6,fw)}else wall([5,24],[36,24],18,0xa9b6c6,fw);
 const sg=S.add.graphics().setDepth(STAIR.x+STAIR.y);for(let i=0;i<4;i++)box(sg,STAIR.x,STAIR.y-1.2+i*.5,1.6,.5,16-i*4,0xc9a27a,0x8a6a4f,0x6f543f);
 const sp=iso(STAIR.x,STAIR.y-1.6);S.add.text(sp.x,sp.y-34,'TANGGA',{fontSize:'10px',color:'#475569'}).setOrigin(.5).setDepth(1000);
 S.cd=D.filter(d=>d.f===f);
 S.cd.forEach(d=>{d.g=S.add.graphics().setDepth(d.x+d.y);d.av=S.add.graphics().setDepth(d.x+d.y-.4);const p=iso(d.x,d.y-.75);d.av.setPosition(p.x,p.y+6);
  d.t=S.add.text(p.x,p.y-58,'',{fontSize:'10px',color:'#fff',backgroundColor:'#0009',padding:{x:3,y:1}}).setOrigin(.5).setDepth(1000)});
 S.me=S.add.graphics();S.cameras.main.startFollow(S.me,true,.1,.1);S.setZoom();S.cameras.main.fadeIn(250);S.refresh();$('fl').textContent='Lantai '+f}
refresh(){if(!S.cd)return;S.cd.forEach(d=>{const mine=ST.my===d.l,tk=!!d.o;d.g.clear();
  box(d.g,d.x,d.y,1.2,.8,14,mine?0x2f80ed:tk?0x8d99a6:0xc58b4c,mine?0x1d5fb8:0x6b7280,mine?0x174a91:0x4b5563);
  box(d.g,d.x,d.y-.2,.5,.1,26,0x1f2937,0x111827,0x0b1220);
  d.t.setText(tk?d.o:'').setVisible(tk&&!mine);d.av.setVisible(tk&&!mine)})}
sitAt(l){const d=D.find(q=>q.l===l);if(!d)return;if(d.f!==ST.f){ST.f=d.f;S.build()}ST.sit=false;ST.tg=null;ST.busy=true;
 S.tweens.add({targets:ST,x:d.x,y:d.y-.75,duration:700,onComplete:()=>{ST.busy=false;ST.sit=true}})}
go(){const f=ST.f===1?2:1;ST.f=f;ST.x=STAIR.x-3;ST.y=STAIR.y-.5;ST.tg=null;ST.sit=false;S.build()}
update(time,dt){let vx=0,vy=0,c=S.cur,w=S.wasd;
 if(c.up.isDown||w.W.isDown){vx--;vy--}if(c.down.isDown||w.S.isDown){vx++;vy++}
 if(c.left.isDown||w.A.isDown){vx--;vy++}if(c.right.isDown||w.D.isDown){vx++;vy--}
 if(ST.sit&&(vx||vy)){ST.sit=false;ST.y-=.5}
 if(!ST.sit){if(!(vx||vy)&&ST.tg){const dx=ST.tg.x-ST.x,dy=ST.tg.y-ST.y,m=Math.hypot(dx,dy);if(m<.12)ST.tg=null;else{vx=dx/m;vy=dy/m}}else if(vx||vy)ST.tg=null;
  const m=Math.hypot(vx,vy);ST.moving=false;
  if(m>0&&!ST.busy){const sp=3.6*dt/1000/m,nx=ST.x+vx*sp,ny=ST.y+vy*sp;let mv=false;
   if(okPos(nx,ST.y,false)){ST.x=nx;mv=true}if(okPos(ST.x,ny,false)){ST.y=ny;mv=true}ST.moving=mv;if(!mv)ST.tg=null}}
 const p=iso(ST.x,ST.y);S.me.setPosition(p.x,p.y).setDepth(ST.x+ST.y+.2);
 drawAv(S.me,ST.cfg,time,ST.sit?'sit':ST.moving?'walk':'idle');
 if(time-S.lastD>150){S.lastD=time;S.cd.forEach(d=>{if(d.o&&ST.my!==d.l)drawAv(d.av,d.cfg||guest(d.o),time+hash(d.l)%7000,'sit')})}
 hud()}}
let near=null,nearSt=false;
function hud(){const a=$('act'),it=$('it');near=null;let b=1.8;
 nearSt=Math.hypot(ST.x-STAIR.x,ST.y-STAIR.y)<2.2&&!ST.sit;
 if(!nearSt&&ST.y<23.8)S.cd.forEach(d=>{const m=Math.hypot(ST.x-d.x,ST.y-d.y);if(m<b){b=m;near=d}});
 let txt='',btn='';
 if(nearSt)btn=ST.f===1?'Naik ke lantai 2':'Turun ke lantai 1';
 else if(!near)txt=ST.f===1&&ST.y>=24?'Masuk ke gedung lewat pintu di tengah':'Dekati meja untuk memilih';
 else if(near.l===ST.my)txt='Ini meja Anda ('+near.l+')';
 else if(near.o)txt='Meja '+near.l+': '+near.o;
 else if(ST.my)txt='Anda sudah memiliki meja ('+ST.my+')';
 else btn='Reservasi '+near.l;
 it.textContent=txt;it.style.display=txt?'inline-block':'none';a.style.display=btn?'block':'none';if(btn)a.textContent=btn}
$('act').onclick=()=>{if(nearSt)S.go();else if(near)doRes(near.l)};
function locate(){return new Promise((ok,no)=>{if(!navigator.geolocation)return no('Browser tidak mendukung lokasi.');
 navigator.geolocation.getCurrentPosition(p=>ok(p.coords),()=>no('Lokasi tidak bisa dibaca. Aktifkan izin lokasi.'),{enableHighAccuracy:true,timeout:12000})})}
async function doRes(l){$('act').disabled=true;
 try{const c=await locate(),r=await call('reserve',{desk:l,lat:c.latitude,lng:c.longitude});
  if(r.desks)applyData(r);
  if(r.ok){S.sitAt(l);toast('Reservasi berhasil! Selamat bekerja.')}else toast(r.msg||'Reservasi gagal')}
 catch(e){toast(typeof e==='string'?e:'Gagal terhubung ke server')}$('act').disabled=false}
$('bc').onclick=async()=>{try{const r=await call('cancel');if(r.ok){applyData(r);ST.sit=false;ST.y-=.5;toast('Reservasi dibatalkan')}else toast(r.msg)}catch(e){toast('Gagal terhubung ke server')}};
function applyData(r){if(!r||!r.desks)return;D.forEach(d=>{const x=r.desks[d.l];d.o=x?x.n:'';d.cfg=x&&x.a||null});
 const m=D.find(d=>d.o&&d.o===ST.name);ST.my=m?m.l:null;if(!ST.my)ST.sit=false;
 $('bc').style.display=ST.my?'':'none';if(S)S.refresh();qlRender()}
async function poll(){if(document.hidden||!S)return;try{applyData(await(await fetch(API)).json())}catch(e){}}
function qlRender(){const q=$('ql');q.textContent='';D.forEach(d=>{const b=document.createElement('button');b.textContent='L'+d.f+' · '+d.l+(d.o?' · '+d.o:' · kosong');b.disabled=!!d.o||!!ST.my;b.onclick=()=>{$('mq').style.display='none';doRes(d.l)};q.appendChild(b)})}
$('bq').onclick=()=>{qlRender();$('mq').style.display='flex'};$('qx').onclick=()=>$('mq').style.display='none';
const OPT={skin:SK,hair:HR,shirt:SH};
function kb(){const e=$('kb');e.textContent='';[['skin','Kulit'],['hair','Rambut'],['shirt','Baju']].forEach(([k,n])=>{const h=document.createElement('div');h.textContent=n;e.appendChild(h);const r=document.createElement('div');r.className='row';
  OPT[k].forEach(c=>{const b=document.createElement('button');b.className='sw';b.style.background='#'+c.toString(16).padStart(6,'0');b.onclick=()=>{ST.cfg[k]=c;saveAv()};r.appendChild(b)});e.appendChild(r)});
 const h=document.createElement('div');h.textContent='Gaya rambut';e.appendChild(h);const r=document.createElement('div');r.className='row';
 ['Pendek','Panjang','Topi'].forEach((n,i)=>{const b=document.createElement('button');b.textContent=n;b.onclick=()=>{ST.cfg.style=i;saveAv()};r.appendChild(b)});e.appendChild(r)}
let svT;function saveAv(){clearTimeout(svT);svT=setTimeout(()=>call('avatar',{avatar:ST.cfg}).catch(()=>{}),700)}
$('bk').onclick=()=>{kb();$('mk').style.display='flex'};$('kx').onclick=()=>$('mk').style.display='none';
async function login(){try{const r=await call('login');if(!r.ok){toast(r.msg||'Login gagal');return false}
  ST.name=r.nama;if(r.avatar)ST.cfg=r.avatar;localStorage.setItem('sireja_tk',ST.tk);return true}catch(e){toast('Gagal terhubung ke server');return false}}
async function start(){$('ml').style.display='none';$('nm').textContent=ST.name;
 try{const r=await(await fetch(API)).json();D.forEach(d=>{const x=r.desks[d.l];d.o=x?x.n:'';d.cfg=x&&x.a||null})}catch(e){}
 const m=D.find(d=>d.o&&d.o===ST.name);ST.my=m?m.l:null;$('bc').style.display=ST.my?'':'none';
 new Phaser.Game({type:Phaser.AUTO,parent:'g',backgroundColor:'#cfe8f7',scale:{mode:Phaser.Scale.RESIZE,width:innerWidth,height:innerHeight},scene:Main});
 setInterval(poll,30000);document.addEventListener('visibilitychange',poll)}
$('go').onclick=async()=>{ST.tk=$('tk').value.trim();if(!ST.tk)return;$('go').disabled=true;if(await login())start();$('go').disabled=false};
(async()=>{ST.tk=localStorage.getItem('sireja_tk')||'';if(ST.tk&&await login())start()})();
