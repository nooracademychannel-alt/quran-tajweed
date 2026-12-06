/* Noor Academy – level certificates and final certificate (drawn as shareable images) */
(function(){
const CT={
en:{myC:"My certificates",myCS:"Pass a level test with {0}% or more to earn its certificate. Memorise a whole sūrah to earn a ḥifẓ certificate.",lvC:"Level {0} certificate",passedTxt:"has passed Level {0} of Tajweed",score:"Score",avg:"Average",note:"Noor Academy Channel · online course",view:"View certificate",share:"Share",saveImg:"Save image",close:"Close",finalC:"Final certificate",finalLock:"Pass all {0} levels to earn the final certificate.",nameAsk:"Write your name as it should appear on the certificate",earned:"{0} of {1} earned",shareTxt:"I passed Level {0} of Tajweed with Noor Academy!",shareFin:"I completed all the Tajweed levels with Noor Academy!",lockedC:"Locked",saveN:"Save",hC:"Ḥifẓ certificate",hTxt:"has memorised Sūrat {0} ({1} āyāt)",hSub:"Ḥifẓ certificate · {0}",shareH:"I memorised Sūrat {0} with Noor Academy!",hiT:"Ḥifẓ certificates",hiNone:"Mark every āyah of a sūrah as memorised to earn its certificate."},
ar:{myC:"شهاداتي",myCS:"اجتز اختبار المستوى بنسبة {0}% أو أكثر لتحصل على شهادته، واحفظ سورة كاملة لتحصل على شهادة حفظها.",lvC:"شهادة المستوى {0}",passedTxt:"قد اجتاز المستوى {0} من مستويات التجويد",score:"الدرجة",avg:"المعدّل",note:"قناة أكاديمية نور · دورة عن بُعد",view:"عرض الشهادة",share:"مشاركة",saveImg:"حفظ الصورة",close:"إغلاق",finalC:"الشهادة النهائية",finalLock:"اجتز جميع المستويات الـ{0} لتحصل على الشهادة النهائية.",nameAsk:"اكتب اسمك كما تريده أن يظهر على الشهادة",earned:"{0} من {1}",shareTxt:"اجتزتُ المستوى {0} من التجويد مع أكاديمية نور!",shareFin:"أتممتُ جميع مستويات التجويد مع أكاديمية نور!",lockedC:"مقفلة",saveN:"حفظ",hC:"شهادة حفظ",hTxt:"قد أتمّ حفظ سورة {0} ({1} آية)",hSub:"شهادة حفظ · {0}",shareH:"أتممتُ حفظ سورة {0} مع أكاديمية نور!",hiT:"شهادات الحفظ",hiNone:"علّم كل آيات السورة بأنك حفظتها لتحصل على شهادتها."},
so:{myC:"Shahaadooyinkayga",myCS:"Ku gudub imtixaanka heerka {0}% ama ka badan si aad u hesho shahaadadiisa. Xifdi suurad dhan si aad u hesho shahaadada xifdiga.",lvC:"Shahaadada Heerka {0}",passedTxt:"uu ku gudbay Heerka {0} ee Tajwiidka",score:"Dhibcaha",avg:"Celceliska",note:"Noor Academy Channel · koorso online ah",view:"Eeg shahaadada",share:"La wadaag",saveImg:"Kaydi sawirka",close:"Xir",finalC:"Shahaadada kama dambaysta ah",finalLock:"Ku gudub dhammaan {0}-ka heer si aad u hesho shahaadada kama dambaysta ah.",nameAsk:"Qor magacaaga sida aad rabto inuu ugu muuqdo shahaadada",earned:"{0} ka mid ah {1}",shareTxt:"Waxaan ku gudbay Heerka {0} ee Tajwiidka anigoo la jira Noor Academy!",shareFin:"Waxaan dhammaystay dhammaan heerarka Tajwiidka anigoo la jira Noor Academy!",lockedC:"Xiran",saveN:"Kaydi",hC:"Shahaadada xifdiga",hTxt:"uu xifdiyay Suuratul {0} ({1} aayadood)",hSub:"Shahaadada xifdiga · {0}",shareH:"Waxaan xifdiyay Suuratul {0} anigoo la jira Noor Academy!",hiT:"Shahaadooyinka xifdiga",hiNone:"Calaamadee aayad kasta oo suurad ah inaad xifdisay si aad u hesho shahaadadeeda."},
fr:{myC:"Mes certificats",myCS:"Réussissez le test d'un niveau avec {0}% ou plus pour obtenir son certificat. Mémorisez une sourate entière pour obtenir un certificat de ḥifẓ.",lvC:"Certificat du niveau {0}",passedTxt:"a réussi le niveau {0} du Tajwid",score:"Score",avg:"Moyenne",note:"Noor Academy Channel · cours en ligne",view:"Voir le certificat",share:"Partager",saveImg:"Enregistrer l'image",close:"Fermer",finalC:"Certificat final",finalLock:"Réussissez les {0} niveaux pour obtenir le certificat final.",nameAsk:"Écrivez votre nom tel qu'il doit apparaître sur le certificat",earned:"{0} sur {1}",shareTxt:"J'ai réussi le niveau {0} du Tajwid avec Noor Academy !",shareFin:"J'ai terminé tous les niveaux du Tajwid avec Noor Academy !",lockedC:"Verrouillé",saveN:"Enregistrer",hC:"Certificat de ḥifẓ",hTxt:"a mémorisé la sourate {0} ({1} versets)",hSub:"Certificat de ḥifẓ · {0}",shareH:"J'ai mémorisé la sourate {0} avec Noor Academy !",hiT:"Certificats de ḥifẓ",hiNone:"Marquez chaque verset d'une sourate comme mémorisé pour obtenir son certificat."}};
const ORD=['الأول','الثاني','الثالث','الرابع','الخامس','السادس','السابع','الثامن','التاسع','العاشر','الحادي عشر','الثاني عشر'];
const GOLD='#f2c94c',NAVY='#14213d',SITE='https://nooracademychannel-alt.github.io/quran-tajweed/';
const NA=()=>window.NA;
const lite=(h,p=.3)=>{if(h[0]!=='#')return h;const n=parseInt(h.slice(1),16),m=v=>Math.round(v+(255-v)*p);return `rgb(${m(n>>16)},${m(n>>8&255)},${m(n&255)})`};
const s=(k,...a)=>String((CT[NA().S.lang]||CT.en)[k]??CT.en[k]).replace(/\{(\d)\}/g,(_,i)=>a[i]);
const isAr=x=>/[؀-ۿ]/.test(x);
const FA='"Amiri","Noto Naskh Arabic",serif',FL='"Readex Pro","Noto Sans",system-ui,sans-serif';

/* ---------- styles ---------- */
const st=document.createElement('style');st.textContent=`
.cgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px}
.ctile{position:relative;display:grid;gap:4px;align-content:start;text-align:center;justify-items:center;padding:16px 10px 14px;border-radius:18px;border:2px solid color-mix(in srgb,var(--c) 70%,#fff);background:radial-gradient(circle at 50% 0,color-mix(in srgb,var(--c) 75%,#fff 8%),color-mix(in srgb,var(--c) 55%,#0c1428));color:#fff;font:inherit;cursor:pointer;box-shadow:0 4px 0 color-mix(in srgb,var(--c) 60%,#000);transition:transform .12s}
.ctile:hover{transform:translateY(-2px)}
.ctile .rib{font-size:30px;line-height:1}
.ctile .n{font-size:13px;opacity:.9;font-weight:600}
.ctile .a{font-family:var(--far);font-weight:700;color:${GOLD};font-size:19px;line-height:1.5}
.ctile .sc{font-weight:700;font-size:15px;background:rgba(0,0,0,.25);border-radius:999px;padding:2px 12px}
.ctile.off{filter:saturate(.35) brightness(.75);opacity:.7;cursor:default;box-shadow:none}
.ctile.off:hover{transform:none}
.ctile.fin{grid-column:1/-1;--c:#14213d;border:3px solid ${GOLD};background:radial-gradient(circle at 50% 0,#2a3f6e,#101a31);padding:20px}
.ctile.fin .a{font-size:26px}
.cmod{position:fixed;inset:0;z-index:60;background:rgba(5,10,22,.86);display:grid;place-items:center;padding:16px;overflow:auto}
.cbox{display:grid;gap:12px;justify-items:center;width:min(560px,100%)}
.cbox img{width:100%;max-height:72vh;object-fit:contain;border-radius:14px;box-shadow:0 10px 40px rgba(0,0,0,.5);background:#0f1a33}
.cbox .wait{color:#fff;padding:60px 0}
.cbtns{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}
.cname{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;width:100%;color:#fff;text-align:center}
.cname label{flex-basis:100%;font-size:14px;opacity:.9}
.cname input{flex:1;min-width:0;max-width:320px;padding:10px 14px;border-radius:12px;border:2px solid ${GOLD};background:#0f1a33;color:#fff;font:inherit;font-size:17px}
`;document.head.appendChild(st);

/* ---------- drawing helpers ---------- */
let logoImg=null;
function getLogo(){if(logoImg)return logoImg;const el=document.querySelector('.brand .logo img');logoImg=new Promise(r=>{const im=new Image();im.onload=()=>r(im);im.onerror=()=>r(null);im.src=el?el.src:'logo.png'});return logoImg}
async function fontsReady(){try{await Promise.all(['700 40px Amiri','400 40px Amiri','700 40px "Readex Pro"','500 40px "Readex Pro"','400 40px "Readex Pro"'].map(f=>document.fonts.load(f)));await document.fonts.ready}catch(e){}}
function rr(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()}
function star(x,cx,cy,r,fill){x.save();x.translate(cx,cy);x.fillStyle=fill;for(const ang of [0,Math.PI/4]){x.save();x.rotate(ang);x.fillRect(-r*.7,-r*.7,r*1.4,r*1.4);x.restore()}x.fillStyle=NAVY;x.beginPath();x.arc(0,0,r*.35,0,7);x.fill();x.restore()}
function txt(x,t,X,Y,{size=32,w=400,font,color='#fff',max=900,align='center'}={}){const ar=isAr(t);let sz=ar&&!font?Math.round(size*1.2):size;font=font||(ar?FA:FL);x.direction=ar?'rtl':'ltr';x.textAlign=align;x.fillStyle=color;
  do{x.font=`${w} ${sz}px ${font}`;if(x.measureText(t).width<=max)break;sz-=2}while(sz>12);x.fillText(t,X,Y);return sz}
function wrap(x,t,X,Y,lh,o){const ar=isAr(t),font=o.font||(ar?FA:FL);x.font=`${o.w||400} ${o.size}px ${font}`;const words=t.split(' ');let line='',lines=[];
  for(const wd of words){const tst=line?line+' '+wd:wd;if(x.measureText(tst).width>o.max&&line){lines.push(line);line=wd}else line=tst}if(line)lines.push(line);
  lines.forEach((l,k)=>txt(x,l,X,Y+k*lh,o));return lines.length}
function frame(x,W,H,c){const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,'#0f1a33');g.addColorStop(1,'#1f3263');x.fillStyle=g;x.fillRect(0,0,W,H);
  /* faint star pattern */
  x.save();x.globalAlpha=.05;for(let yy=40;yy<H;yy+=120)for(let xx=(yy/120%2)*60+40;xx<W;xx+=120)star(x,xx,yy,22,'#fff');x.restore();
  /* glow behind logo */
  const rg=x.createRadialGradient(W/2,190,20,W/2,190,420);rg.addColorStop(0,'rgba(242,201,76,.22)');rg.addColorStop(1,'rgba(242,201,76,0)');x.fillStyle=rg;x.fillRect(0,0,W,700);
  x.lineWidth=16;x.strokeStyle=lite(c,.22);rr(x,26,26,W-52,H-52,34);x.stroke();
  x.lineWidth=2.5;x.strokeStyle=GOLD;rr(x,54,54,W-108,H-108,22);x.stroke();
  [[54,54],[W-54,54],[54,H-54],[W-54,H-54]].forEach(([a,b])=>star(x,a,b,16,GOLD))}
async function head(x,W){const im=await getLogo();const cx=W/2,cy=185,r=105;
  x.save();x.shadowColor='rgba(0,0,0,.45)';x.shadowBlur=30;x.fillStyle='#fff';x.beginPath();x.arc(cx,cy,r,0,7);x.fill();x.restore();
  if(im){x.save();x.beginPath();x.arc(cx,cy,r-4,0,7);x.clip();x.drawImage(im,cx-r+4,cy-r+4,(r-4)*2,(r-4)*2);x.restore()}
  x.lineWidth=6;x.strokeStyle=GOLD;x.beginPath();x.arc(cx,cy,r+3,0,7);x.stroke();
  try{x.letterSpacing='6px'}catch(e){}txt(x,'NOOR ACADEMY CHANNEL',cx,345,{size:26,w:600,color:GOLD});try{x.letterSpacing='0px'}catch(e){}}
function nameLine(x,W,y){const N=NA(),nm=N.S.name||N.t('student');txt(x,nm,W/2,y,{size:isAr(nm)?84:74,w:700,color:GOLD,max:W-240});
  x.strokeStyle=GOLD;x.lineWidth=2;x.beginPath();x.moveTo(W/2-200,y+34);x.lineTo(W/2+200,y+34);x.stroke();star(x,W/2,y+34,9,GOLD)}
function dateStr(ms){const N=NA();try{return new Date(ms).toLocaleDateString(N.LOC[N.S.lang],{year:'numeric',month:'long',day:'numeric'})}catch(e){return new Date(ms).toDateString()}}
const quizOf=i=>NA().S.quiz[i]||{};
const dateOf=i=>quizOf(i).at||NA().S.done||NA().S.updated||Date.now();

async function drawLevel(i){const N=NA(),L=N.lv(i),c=N.COL[i],W=1080,H=1350,cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d');
  frame(x,W,H,c);await head(x,W);const ar=N.S.lang==='ar';
  txt(x,'شهادة اجتياز المستوى '+ORD[i],W/2,428,{size:62,w:700,color:GOLD,max:W-200});
  if(!ar)txt(x,s('lvC',i+1),W/2,480,{size:30,w:500,color:'rgba(255,255,255,.85)'});
  txt(x,N.t('certA'),W/2,560,{size:30,color:'#fff'});
  nameLine(x,W,650);
  txt(x,s('passedTxt',i+1),W/2,750,{size:30,color:'#fff',max:W-200});
  /* topic box in the level colour */
  x.save();x.globalAlpha=.55;x.fillStyle=c;rr(x,150,785,W-300,ar?120:160,24);x.fill();x.restore();
  x.lineWidth=3;x.strokeStyle=c;rr(x,150,785,W-300,ar?120:160,24);x.stroke();
  x.lineWidth=1.5;x.strokeStyle='rgba(242,201,76,.7)';rr(x,160,795,W-320,ar?100:140,18);x.stroke();
  txt(x,L.ar,W/2,862,{size:58,w:700,color:GOLD,max:W-360});
  if(!ar)txt(x,L.en,W/2,915,{size:30,w:500,color:'#fff',max:W-360});
  /* score seal */
  const sy=ar?1030:1060,sc=quizOf(i).best||N.PASS;
  x.fillStyle=c;x.beginPath();x.arc(W/2,sy,72,0,7);x.fill();x.lineWidth=5;x.strokeStyle=GOLD;x.stroke();
  x.lineWidth=1.5;x.beginPath();x.arc(W/2,sy,60,0,7);x.stroke();
  txt(x,sc+'%',W/2,sy+15,{size:44,w:700,font:FL});
  txt(x,s('score'),W/2,sy+108,{size:24,w:500,color:'rgba(255,255,255,.8)'});
  /* 11 level dots */
  const n=N.N,gap=46,x0=W/2-(n-1)*gap/2,dy=H-150;
  for(let k=0;k<n;k++){x.beginPath();x.arc(x0+k*gap,dy,13,0,7);if(N.passed(k)){x.fillStyle=lite(N.COL[k],.15);x.fill();x.lineWidth=2.5;x.strokeStyle=k===i?GOLD:'rgba(255,255,255,.7)';x.stroke()}else{x.lineWidth=2;x.strokeStyle='rgba(255,255,255,.3)';x.stroke()}}
  txt(x,dateStr(dateOf(i))+'  ·  '+s('note'),W/2,H-95,{size:23,color:'rgba(255,255,255,.75)',max:W-160});
  return cv}

async function drawFinal(){const N=NA(),W=1080,H=1960,cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d');
  frame(x,W,H,GOLD);await head(x,W);const ar=N.S.lang==='ar';
  txt(x,'شهادة إتمام مستويات التجويد',W/2,432,{size:66,w:700,color:GOLD,max:W-180});
  if(!ar)txt(x,N.t('certH')+' · Tajweed',W/2,486,{size:30,w:500,color:'rgba(255,255,255,.85)'});
  txt(x,N.t('certA'),W/2,566,{size:30});
  nameLine(x,W,656);
  const nl=wrap(x,N.t('certB',N.N),W/2,758,44,{size:28,max:W-240});
  /* table of the 11 levels */
  let y=758+nl*44+30,sum=0;const rowH=62,tx=150,tw=W-300;
  x.save();x.fillStyle='rgba(8,14,30,.55)';rr(x,tx,y,tw,rowH*N.N+20,22);x.fill();x.lineWidth=2;x.strokeStyle='rgba(242,201,76,.6)';x.stroke();x.restore();
  y+=10;
  for(let k=0;k<N.N;k++){const L=N.lv(k),sc=quizOf(k).best||0,cy=y+k*rowH+rowH/2;sum+=sc;
    if(k)(x.strokeStyle='rgba(255,255,255,.08)',x.lineWidth=1,x.beginPath(),x.moveTo(tx+20,cy-rowH/2),x.lineTo(tx+tw-20,cy-rowH/2),x.stroke());
    x.fillStyle=N.COL[k];x.beginPath();x.arc(tx+46,cy,21,0,7);x.fill();x.lineWidth=2;x.strokeStyle=GOLD;x.stroke();
    txt(x,String(k+1),tx+46,cy+8,{size:22,w:700,font:FL});
    txt(x,L.ar,tx+tw-140,cy+12,{size:34,w:700,color:GOLD,max:tw-230,align:'right'});
    x.direction='ltr';txt(x,sc+'%',tx+tw-62,cy+9,{size:26,w:700,font:FL})}
  y+=rowH*N.N+10;
  const avg=Math.round(sum/N.N);
  txt(x,s("avg")+": "+avg+"%",W/2,y+80,{size:38,w:700,color:GOLD});
  txt(x,dateStr(N.S.done||Date.now())+'  ·  '+s('note'),W/2,H-95,{size:23,color:'rgba(255,255,255,.75)',max:W-160});
  return cv}

async function drawHifz(n){const N=NA(),m=N.SM(n),c='#0f766e',W=1080,H=1350,cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d');
  frame(x,W,H,c);await head(x,W);const ar=N.S.lang==='ar';
  txt(x,'شهادة حفظ',W/2,428,{size:62,w:700,color:GOLD,max:W-200});
  if(!ar)txt(x,s('hSub',m[2]),W/2,480,{size:30,w:500,color:'rgba(255,255,255,.85)'});
  txt(x,N.t('certA'),W/2,560,{size:30,color:'#fff'});
  nameLine(x,W,650);
  txt(x,s('hTxt',ar?m[1]:m[2],m[4]),W/2,750,{size:30,color:'#fff',max:W-200});
  x.save();x.globalAlpha=.55;x.fillStyle=c;rr(x,150,790,W-300,190,24);x.fill();x.restore();
  x.lineWidth=3;x.strokeStyle=c;rr(x,150,790,W-300,190,24);x.stroke();
  x.lineWidth=1.5;x.strokeStyle='rgba(242,201,76,.7)';rr(x,160,800,W-320,170,18);x.stroke();
  txt(x,'سورة '+m[1],W/2,895,{size:76,w:700,color:GOLD,max:W-360});
  if(!ar)txt(x,m[2]+' · '+m[3],W/2,950,{size:28,w:500,color:'#fff',max:W-360});
  const sy=1080;x.fillStyle=c;x.beginPath();x.arc(W/2,sy,72,0,7);x.fill();x.lineWidth=5;x.strokeStyle=GOLD;x.stroke();
  x.lineWidth=1.5;x.beginPath();x.arc(W/2,sy,60,0,7);x.stroke();
  txt(x,String(m[4]),W/2,sy+8,{size:44,w:700,font:FL});txt(x,ar?'آية':'āyāt',W/2,sy+40,{size:20,w:500,font:ar?FA:FL});
  txt(x,dateStr((N.S.hat&&N.S.hat[n])||Date.now())+'  ·  '+s('note'),W/2,H-95,{size:23,color:'rgba(255,255,255,.75)',max:W-160});
  return cv}

/* ---------- modal ---------- */
let cur=null;
async function build(k){await fontsReady();return k==='final'?drawFinal():typeof k==='string'?drawHifz(+k.slice(1)):drawLevel(k)}
async function open(k){const N=NA();if(typeof k==='string'&&k[0]==='h'?!N.hDone(+k.slice(1)):k==='final'?!N.passed(N.N-1)||[...Array(N.N)].some((_,j)=>!N.passed(j)):!N.passed(k))return;
  close();const m=document.createElement('div');m.className='cmod';m.setAttribute('role','dialog');m.dir=N.S.lang==='ar'?'rtl':'ltr';
  m.innerHTML=`<div class="cbox"><div class="wait">…</div>${N.S.name?'':`<form class="cname" id="cnameF"><label for="cnm">${s('nameAsk')}</label><input id="cnm" maxlength="40" autocomplete="name"><button class="btn" style="--c:#b8860b">${s('saveN')}</button></form>`}
  <div class="cbtns"><button class="btn" style="--c:#16a34a" data-cact="share">${s('share')}</button><button class="btn" style="--c:#1f3a68" data-cact="save">${s('saveImg')}</button><button class="btn soft" data-cact="close">${s('close')}</button></div></div>`;
  document.body.appendChild(m);cur={k,m};await paint()}
async function paint(){if(!cur)return;const cv=await build(cur.k);cur.cv=cv;const box=cur.m.querySelector('.cbox'),old=box.querySelector('img,.wait'),im=new Image();
  im.alt=cur.k==='final'?s('finalC'):typeof cur.k==='string'?s('hC'):s('lvC',cur.k+1);im.src=cv.toDataURL('image/png');old.replaceWith(im)}
function close(){if(cur){cur.m.remove();cur=null}}
function fname(){return cur.k==='final'?'noor-academy-tajweed-final-certificate.png':typeof cur.k==='string'?`noor-academy-hifz-surah-${cur.k.slice(1)}.png`:`noor-academy-tajweed-level-${cur.k+1}.png`}
function blob(){return new Promise(r=>cur.cv.toBlob(r,'image/png'))}
async function save(){const b=await blob(),u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=fname();document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000)}
async function share(){const msg=(cur.k==='final'?s('shareFin'):typeof cur.k==='string'?s('shareH',NA().SM(+cur.k.slice(1))[2]):s('shareTxt',cur.k+1))+' '+SITE;
  try{const f=new File([await blob()],fname(),{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],text:msg});return}}catch(e){if(e&&e.name==='AbortError')return}
  window.open('https://wa.me/?text='+encodeURIComponent(msg),'_blank');save()}
document.addEventListener('click',e=>{const c=e.target.closest('[data-cert]');if(c&&!c.disabled){e.preventDefault();open(c.dataset.cert==='final'||c.dataset.cert[0]==='h'?c.dataset.cert:+c.dataset.cert);return}
  const b=e.target.closest('[data-cact]');if(b){const a=b.dataset.cact;if(a==='close')close();else if(a==='save')save();else if(a==='share')share();return}
  if(cur&&e.target===cur.m)close()});
document.addEventListener('submit',e=>{if(e.target.id!=='cnameF')return;e.preventDefault();e.stopPropagation();const v=document.getElementById('cnm').value.trim();if(!v)return;NA().setName(v);e.target.remove();
  const box=cur.m.querySelector('.cbox');box.querySelector('img,.wait').replaceWith(Object.assign(document.createElement('div'),{className:'wait',textContent:'…'}));paint();NA().render()},true);
document.addEventListener('keydown',e=>{if(cur&&e.key==='Escape')close()});

/* ---------- progress-page section ---------- */
function section(){const N=NA(),np=[...Array(N.N)].filter((_,i)=>N.passed(i)).length,all=np===N.N;
  const tiles=[...Array(N.N)].map((_,i)=>{const L=N.lv(i),p=N.passed(i);return `<button class="ctile${p?'':' off'}" style="--c:${N.COL[i]}" ${p?`data-cert="${i}"`:'disabled'} aria-label="${N.esc(s('lvC',i+1))}"><span class="rib">${p?'🎓':'🔒'}</span><span class="n">${N.esc(s('lvC',i+1))}</span><span class="a">${L.ar}</span><span class="sc">${p?(quizOf(i).best||N.PASS)+'%':s('lockedC')}</span></button>`}).join('');
  const fin=`<button class="ctile fin${all?'':' off'}" ${all?'data-cert="final"':'disabled'}><span class="rib">${all?'🏆':'🔒'}</span><span class="n" style="font-size:16px">${s('finalC')}</span><span class="a">شهادة إتمام مستويات التجويد</span><span class="sc">${all?s('view'):s('finalLock',N.N)}</span></button>`;
  const hs=Object.keys(N.S.hifz||{}).map(Number).filter(n=>N.hDone(n)).sort((a,b)=>a-b);
  const htiles=hs.map(n=>{const m=N.SM(n);return `<button class="ctile" style="--c:#0f766e" data-cert="h${n}"><span class="rib">📜</span><span class="n">${N.esc(m[2])}</span><span class="a">سورة ${m[1]}</span><span class="sc">${m[4]} ${N.S.lang==='ar'?'آية':'āyāt'}</span></button>`}).join('');
  return `<div class="card" style="display:grid;gap:14px"><div><h3>${s('myC')}</h3><p class="muted sm" style="margin:4px 0 0">${s('earned',np,N.N)} · ${s('myCS',N.PASS)}</p></div><div class="cgrid">${fin}${tiles}</div><h3 style="margin-top:6px">${s('hiT')}</h3>${hs.length?`<div class="cgrid">${htiles}</div>`:`<p class="muted sm" style="margin:0">${s('hiNone')}</p>`}</div>`}

window.CERT={s,open,section,close};
})();
