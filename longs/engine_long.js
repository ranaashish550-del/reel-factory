// engine_long.js: 1920x1080 explainer engine for long YouTube videos.
// Inputs (set before this file): window.EP (episode json), window.PARAS (script paragraphs), window.TIMES ([[s,e],...] per paragraph).
// Each paragraph = one scene. Scene types: cover, chapter, big, list, vs, chart, steps, quote, warn, cta.
const W=1920,H=1080,c=document.getElementById('c').getContext('2d');
const B=EP.brand, A=B.acc, A2=B.acc2||'#FFFFFF', BAD='#FF4D5E', OK='#2BD67B', TX='#F5F7FB', MU='rgba(245,247,251,.62)';
const HF='Anton', BF='"DM Sans"';
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)), out=x=>1-Math.pow(1-cl(x),3), io=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};
const seg=(t,a,b)=>cl((t-a)/(b-a));
// ---- timing
const TM=(window.TIMES&&TIMES.length)?TIMES:PARAS.map((p,i)=>[i*8,i*8+7.5]);
const SC=EP.scenes.map((s,i)=>({...s,i,s:i?TM[i][0]-.15:0,e:i<TM.length-1?TM[i+1][0]-.15:TM[TM.length-1][1]+2.2}));
const TOTAL=SC[SC.length-1].e;
const CH=SC.filter(s=>s.t=='chapter');
window.SHOTS=SC.map(s=>({n:s.t+s.i,s:s.s,d:s.e-s.s}));window.VE=TOTAL;
// ---- primitives
function rr(x,y,w,h,r){c.beginPath();c.roundRect(x,y,w,h,r)}
function txt(s,x,y,sz,col,{f=BF,w=800,al='center',a=1,glow=0,maxW=0}={}){c.save();c.globalAlpha*=a;c.font=`${f==HF?'':w+' '}${sz}px ${f}`;c.textAlign=al;c.textBaseline='middle';
 if(maxW){const m=c.measureText(s).width;if(m>maxW){c.font=`${f==HF?'':w+' '}${sz*maxW/m}px ${f}`}}
 if(glow){c.shadowColor=col;c.shadowBlur=glow}c.fillStyle=col;c.fillText(s,x,y);c.restore()}
function wrap(s,maxW,sz,f=BF,w=700){c.font=`${f==HF?'':w+' '}${sz}px ${f}`;const L=[];let cur='';for(const wd of s.split(' ')){const tr=cur?cur+' '+wd:wd;if(c.measureText(tr).width>maxW&&cur){L.push(cur);cur=wd}else cur=tr}if(cur)L.push(cur);return L}
function pill(s,x,y,bg,fg,sz=30){c.save();c.font=`800 ${sz}px ${BF}`;const w=c.measureText(s).width+sz*1.4;rr(x-w/2,y-sz*.85,w,sz*1.7,sz*.85);c.fillStyle=bg;c.fill();c.restore();txt(s,x,y+1,sz,fg)}
function bg(T,k=0){const g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,B.bg1);g.addColorStop(1,B.bg2);c.fillStyle=g;c.fillRect(0,0,W,H);
 c.save();c.globalAlpha=.06;c.strokeStyle=TX;c.lineWidth=1.5;const o=(T*18)%90;c.beginPath();for(let x=-90;x<W+90;x+=90){c.moveTo(x+o,0);c.lineTo(x+o,H)}for(let y=-90;y<H+90;y+=90){c.moveTo(0,y+o*.5);c.lineTo(W,y+o*.5)}c.stroke();c.restore();
 const bx=W*.5+Math.sin(T*.13)*520,by=H*.45+Math.cos(T*.11)*220,q=c.createRadialGradient(bx,by,20,bx,by,820);q.addColorStop(0,B.glow||'rgba(255,255,255,.10)');q.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=q;c.fillRect(0,0,W,H);
 const v=c.createRadialGradient(W/2,H/2,H*.35,W/2,H/2,H*1.05);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.55)');c.fillStyle=v;c.fillRect(0,0,W,H)}
function icon(kind,x,y,s){c.save();c.lineWidth=s*.16;c.lineCap='round';c.lineJoin='round';
 if(kind=='ok'){c.fillStyle=OK;c.beginPath();c.arc(x,y,s/2,0,7);c.fill();c.strokeStyle='#08140D';c.beginPath();c.moveTo(x-s*.22,y);c.lineTo(x-s*.05,y+s*.17);c.lineTo(x+s*.24,y-s*.16);c.stroke()}
 else if(kind=='no'){c.fillStyle=BAD;c.beginPath();c.arc(x,y,s/2,0,7);c.fill();c.strokeStyle='#fff';c.beginPath();c.moveTo(x-s*.17,y-s*.17);c.lineTo(x+s*.17,y+s*.17);c.moveTo(x+s*.17,y-s*.17);c.lineTo(x-s*.17,y+s*.17);c.stroke()}
 else {c.fillStyle=A;c.beginPath();c.arc(x,y,s*.26,0,7);c.fill()}c.restore()}
// ---- scene renderers: (s, lt local time, k entrance 0..1, p progress 0..1 through scene)
const R={
cover(s,lt,k){const L=EP.title.lines,hs=L.map(l=>(l[2]||170)*1.06),tot=hs.reduce((a,b)=>a+b,0);
 // falling chart behind the title (reads as "crash" in a thumbnail)
 c.save();c.globalAlpha=.35;c.strokeStyle=A;c.lineWidth=14;c.lineJoin='round';c.shadowColor=A;c.shadowBlur=30;c.beginPath();
 const P=EP.title.line||[[0,.25],[.18,.2],[.3,.32],[.42,.28],[.55,.5],[.66,.45],[.8,.78],[1,.9]];P.forEach((q,i)=>{const x=60+q[0]*(W-120),y=140+q[1]*(H-280);i?c.lineTo(x,y):c.moveTo(x,y)});c.stroke();c.restore();
 let y=H/2-tot/2+40;pill(EP.title.tag,W/2,y-70,A,B.bg2,36);
 L.forEach((l,i)=>{const sz=l[2]||170,kk=out(seg(lt,i*.08,.45+i*.08));y+=hs[i];txt(l[0],W/2,y-hs[i]/2+(1-kk)*40,sz,l[1]||TX,{f:HF,a:lt<.01?1:kk,glow:26,maxW:1760})});
 pill(B.name.toUpperCase(),W/2,H-80,'rgba(255,255,255,.12)',TX,30)},
chapter(s,lt,k){const kk=out(seg(lt,0,.6));const num=String(CH.indexOf(s)+1).padStart(2,'0');
 c.save();c.globalAlpha=.12*kk;txt(num,W/2,H/2-30,620,A,{f:HF});c.restore();
 txt('CHAPTER '+num,W/2,H/2-150+(1-kk)*30,40,A,{w:800,a:kk});txt(s.title,W/2,H/2+10+(1-kk)*40,130,TX,{f:HF,a:kk,maxW:1650});
 c.fillStyle=A;c.fillRect(W/2-180*kk,H/2+120,360*kk,8)},
big(s,lt,k){const kk=out(seg(lt,.05,.7));let v=s.v;const m=/^([^\d]*)([\d,.]+)(.*)$/.exec(v);
 if(m&&s.count!==false){const tgt=parseFloat(m[2].replace(/,/g,'')),dec=(m[2].split('.')[1]||'').length,cur=tgt*io(seg(lt,.1,1.4));let ss=cur.toFixed(dec);if(m[2].includes(','))ss=Number(ss).toLocaleString('en-IN',{minimumFractionDigits:dec,maximumFractionDigits:dec});v=m[1]+ss+m[3]}
 if(s.above)txt(s.above,W/2,H/2-210,52,MU,{w:800,a:kk});txt(v,W/2,H/2-20+(1-kk)*30,s.sz||260,s.col||A,{f:HF,a:kk,glow:40,maxW:1750});
 if(s.below)txt(s.below,W/2,H/2+180,60,TX,{w:800,a:out(seg(lt,.5,1.1)),maxW:1700})},
list(s,lt,k,p){const n=s.items.length,kk=out(seg(lt,0,.5));txt(s.title,W/2,170,80,TX,{f:HF,a:kk,maxW:1700});
 const top=310,gap=Math.min(120,560/n);s.items.forEach((it,i)=>{const at=.08+i*(.75/n),q=out(seg(p,at,at+.06));if(q<=0)return;const y=top+i*gap;
 c.save();c.globalAlpha=q;c.translate((1-q)*-60,0);rr(260,y-gap*.4,1400,gap*.8,22);c.fillStyle='rgba(255,255,255,.07)';c.fill();icon(it[1]||'dot',320,y,54);txt(it[0],380,y,Math.min(52,gap*.42),TX,{al:'left',w:700,maxW:1240});c.restore()})},
vs(s,lt,k,p){const kk=out(seg(lt,0,.6));[[s.a,BAD,-1],[s.b,OK,1]].forEach(([side,col,d],j)=>{const x=W/2+d*440,q=out(seg(lt,.1+j*.25,.7+j*.25));
 c.save();c.globalAlpha=q;rr(x-380,200+(1-q)*40,760,680,36);c.fillStyle='rgba(255,255,255,.07)';c.fill();c.lineWidth=5;c.strokeStyle=col;c.stroke();
 txt(side[0],x,290+(1-q)*40,76,col,{f:HF,maxW:680});side.slice(1).forEach((l,i)=>{const lines=wrap(l,620,44);lines.forEach((ln,u)=>txt(ln,x,400+i*130+u*52+(1-q)*40,44,TX,{w:700}))});c.restore()});
 c.save();c.globalAlpha=kk;c.beginPath();c.arc(W/2,540,70,0,7);c.fillStyle=A;c.fill();c.restore();txt('VS',W/2,544,64,B.bg2,{f:HF,a:kk})},
chart(s,lt,k,p){const P=s.pts,mn=Math.min(...P.map(q=>q[1])),mx=Math.max(...P.map(q=>q[1])),x0=260,x1=1660,y0=820,y1=260;
 const X=i=>x0+(x1-x0)*i/(P.length-1),Y=v=>y0-(y0-y1)*(v-mn)/(mx-mn||1),kk=out(seg(lt,0,.5));
 txt(s.title,W/2,150,72,TX,{f:HF,a:kk,maxW:1700});c.save();c.globalAlpha=kk*.25;c.strokeStyle=TX;c.lineWidth=2;for(let g=0;g<5;g++){const y=y1+(y0-y1)*g/4;c.beginPath();c.moveTo(x0,y);c.lineTo(x1,y);c.stroke()}c.restore();
 const dr=io(seg(p,.05,.75))*(P.length-1);c.save();c.lineWidth=10;c.lineJoin='round';c.strokeStyle=s.col||A;c.shadowColor=s.col||A;c.shadowBlur=20;c.beginPath();
 for(let i=0;i<=Math.floor(dr);i++){i?c.lineTo(X(i),Y(P[i][1])):c.moveTo(X(i),Y(P[i][1]))}const f=dr%1,j=Math.floor(dr);if(j<P.length-1&&f>0)c.lineTo(X(j)+(X(j+1)-X(j))*f,Y(P[j][1])+(Y(P[j+1][1])-Y(P[j][1]))*f);c.stroke();c.restore();
 P.forEach((q,i)=>{if(i>dr+.01)return;c.fillStyle=TX;c.beginPath();c.arc(X(i),Y(q[1]),12,0,7);c.fill();txt(q[0],X(i),y0+55,32,MU,{w:700});if(q[2])txt(q[2],X(i),Y(q[1])-50,40,q[3]||A2,{w:800})})},
steps(s,lt,k,p){const n=s.items.length,kk=out(seg(lt,0,.5));txt(s.title,W/2,180,80,TX,{f:HF,a:kk,maxW:1700});const x0=300,x1=1620;
 c.save();c.globalAlpha=kk*.4;c.strokeStyle=TX;c.lineWidth=6;c.beginPath();c.moveTo(x0,520);c.lineTo(x0+(x1-x0)*io(seg(p,.02,.85)),520);c.stroke();c.restore();
 s.items.forEach((it,i)=>{const x=n>1?x0+(x1-x0)*i/(n-1):W/2,at=.06+i*(.78/n),q=out(seg(p,at,at+.07));if(q<=0)return;c.save();c.globalAlpha=q;
 c.beginPath();c.arc(x,520,58*q,0,7);c.fillStyle=A;c.fill();txt(String(i+1),x,524,64,B.bg2,{f:HF});wrap(it,300,40).forEach((ln,u)=>txt(ln,x,640+u*50,40,TX,{w:700}));c.restore()})},
quote(s,lt,k){const kk=out(seg(lt,0,.7));txt('“',W/2,280,260,A,{f:'Gelasio',w:700,a:kk*.9});const L=wrap(s.q,1500,82,HF);L.forEach((ln,i)=>txt(ln,W/2,H/2-((L.length-1)*50)+i*100+(1-kk)*30,82,TX,{f:HF,a:kk}));
 if(s.by)txt('— '+s.by,W/2,H/2+(L.length)*55+90,42,MU,{w:700,a:out(seg(lt,.5,1.2))})},
warn(s,lt,k){const kk=out(seg(lt,0,.6));c.save();c.globalAlpha=kk;rr(260,240,1400,560,40);c.fillStyle='rgba(255,77,94,.12)';c.fill();c.lineWidth=6;c.strokeStyle=BAD;c.stroke();c.restore();
 c.save();c.globalAlpha=kk;c.fillStyle=BAD;c.beginPath();c.moveTo(W/2,300);c.lineTo(W/2+70,420);c.lineTo(W/2-70,420);c.closePath();c.fill();c.restore();txt('!',W/2,385,80,'#fff',{f:HF,a:kk});
 txt(s.title,W/2,500,80,BAD,{f:HF,a:kk,maxW:1300});wrap(s.text,1200,46).forEach((ln,i)=>txt(ln,W/2,600+i*58,46,TX,{w:700,a:out(seg(lt,.3,.9))}))},
cta(s,lt,k){const kk=out(seg(lt,0,.6)),pulse=1+.04*Math.sin(lt*6);txt(s.title||'Aapko kaisa laga?',W/2,250,90,TX,{f:HF,a:kk});
 c.save();c.globalAlpha=kk;c.translate(W/2,450);c.scale(pulse,pulse);rr(-260,-70,520,140,70);c.fillStyle='#FF0033';c.fill();c.restore();txt('SUBSCRIBE',W/2,454,64,'#fff',{f:HF,a:kk});
 if(s.next)txt(s.next,W/2,630,52,A,{w:800,a:out(seg(lt,.4,1)),maxW:1600});wrap(EP.disclaimer,1500,30).forEach((ln,i)=>txt(ln,W/2,800+i*40,30,MU,{w:600,a:out(seg(lt,.6,1.2))}))}
};
// ---- captions from the script paragraph, timed by length
function chunks(p){const sent=p.match(/[^.?!]+[.?!]*/g)||[p],out=[];for(const se of sent){const w=se.trim().split(/\s+/).filter(Boolean);if(!w.length)continue;const n=Math.ceil(w.length/7),per=Math.ceil(w.length/n);for(let i=0;i<w.length;i+=per)out.push(w.slice(i,i+per).join(' '))}return out}
const CHK=PARAS.map(chunks);
function caption(i,T){const p=PARAS[i];if(!p)return;const[s0,e0]=TM[i];if(T<s0||T>e0+.3)return;const ch=CHK[i];
 const tot=ch.reduce((a,x)=>a+x.length+6,0);let acc=0,cur2=ch[ch.length-1];const f=cl((T-s0)/(e0-s0||1))*tot;for(const x of ch){acc+=x.length+6;if(f<=acc){cur2=x;break}}
 c.save();c.font=`700 44px ${BF}`;const w=Math.min(1700,c.measureText(cur2).width+60);rr(W/2-w/2,H-150,w,74,18);c.fillStyle='rgba(0,0,0,.62)';c.fill();c.restore();txt(cur2,W/2,H-112,44,'#fff',{w:700,maxW:1640})}
function chrome(T,sc){if(sc.t=='cover')return;pill(B.name.toUpperCase(),190,62,'rgba(255,255,255,.10)',TX,24);const chs=CH.filter(x=>x.s<=T).pop();if(chs)txt(chs.title,W-80,62,30,MU,{al:'right',w:700,maxW:900});
 c.fillStyle='rgba(255,255,255,.12)';c.fillRect(0,H-8,W,8);c.fillStyle=A;c.fillRect(0,H-8,W*T/TOTAL,8);CH.forEach(x=>{c.fillStyle=TX;c.fillRect(W*x.s/TOTAL-2,H-14,4,14)})}
window.draw=function(T){const sc=SC.find(x=>T<x.e)||SC[SC.length-1],lt=T-sc.s,p=cl(lt/(sc.e-sc.s));c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;bg(T);
 const k=sc.i?out(seg(lt,0,.35)):1;c.save();c.globalAlpha=sc.i?cl(lt/.3):1;const z=1+.025*p;c.translate(W/2,H/2);c.scale(z,z);c.translate(-W/2,-H/2);R[sc.t](sc,lt,k,p);c.restore();
 if(sc.i)caption(sc.i,T);chrome(T,sc);
 const tout=sc.e-T;if(tout<.18&&sc.i<SC.length-1){c.fillStyle=B.bg2;c.globalAlpha=1-tout/.18;c.fillRect(0,0,W,H);c.globalAlpha=1}};
window.TOTAL=TOTAL;
