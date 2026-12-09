// Episode 9: "10 mein se 6 haare, phir bhi profit" — night cricket stadium, LED scoreboards.
window.WIPEC=['#04121F','#FFB21E'];window.CHIP='EP 9 · Haar kar bhi profit';
const AMB='#FFB21E',LG='#3DFF8A',LR='#FF4B4B';
const ledM={},ledS={};
function ledMask(s,rows){const key=s+'|'+rows;if(ledM[key])return ledM[key];const o=document.createElement('canvas'),x=o.getContext('2d');x.font=`900 ${rows}px "DM Sans"`;const w=Math.ceil(x.measureText(s).width)+2,h=Math.ceil(rows*1.2);o.width=w;o.height=h;x.font=`900 ${rows}px "DM Sans"`;x.fillStyle='#fff';x.textBaseline='top';x.fillText(s,1,Math.round(rows*.06));const d=x.getImageData(0,0,w,h).data,pts=[];for(let j=0;j<h;j++)for(let i=0;i<w;i++)if(d[(j*w+i)*4+3]>120)pts.push([i,j]);return ledM[key]={pts,w,h}}
function ledImg(s,rows,dot,col){const key=[s,rows,dot,col].join('|');if(ledS[key])return ledS[key];const m=ledMask(s,rows),pad=Math.ceil(dot*3),o=document.createElement('canvas'),x=o.getContext('2d');o.width=m.w*dot+pad*2;o.height=m.h*dot+pad*2;x.fillStyle=col;x.shadowColor=col;x.shadowBlur=dot*1.5;for(const[i,j]of m.pts){x.beginPath();x.arc(pad+i*dot+dot/2,pad+j*dot+dot/2,dot*.4,0,7);x.fill()}return ledS[key]={o,pad,w:m.w*dot,h:m.h*dot}}
// draws LED text centred (or aligned) on cx,cy; shrinks the dot size to fit maxw
function led(s,cx,cy,dot,col,k=1,maxw=820,rows=14,al='center'){const m=ledMask(s,rows);dot=Math.max(2,Math.min(dot,Math.floor(maxw/m.w)));const L=ledImg(s,rows,dot,col),x0=al=='center'?cx-L.w/2:al=='right'?cx-L.w:cx;if(k<=0)return;c.save();c.globalAlpha=cl(k);c.drawImage(L.o,x0-L.pad,cy-L.h/2-L.pad);c.restore()}
const dotPat=(()=>{const o=document.createElement('canvas');o.width=o.height=16;const x=o.getContext('2d');x.fillStyle='#0B0B0C';x.fillRect(0,0,16,16);x.fillStyle='#1D1A15';x.beginPath();x.arc(8,8,4.6,0,7);x.fill();return o})();
function stad(t,flash=0){const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#020814');g.addColorStop(.52,'#0A1E35');g.addColorStop(.6,'#0E2419');g.addColorStop(1,'#061309');c.fillStyle=g;c.fillRect(0,0,W,H);
 const r=rng(5);for(let i=0;i<700;i++){const x=r()*W,y=1090+r()*150,b=.3+.25*Math.sin(t*4+i*1.7);c.fillStyle=`hsla(${Math.floor(r()*360)},45%,${35+r()*30}%,${b})`;c.fillRect(x,y,5,8)}
 for(let i=0;i<9;i++){const y1=1250+Math.pow(i/9,1.5)*670,y2=1250+Math.pow((i+1)/9,1.5)*670;c.fillStyle=i%2?'#1B5A2C':'#216A35';c.fillRect(0,y1,W,y2-y1+1)}
 c.fillStyle='rgba(255,255,255,.55)';c.fillRect(0,1250,W,4);
 for(const sx of[70,1010]){const q=c.createRadialGradient(sx,80,10,sx,80,760);q.addColorStop(0,'rgba(255,250,225,.6)');q.addColorStop(.14,'rgba(255,240,200,.16)');q.addColorStop(1,'rgba(255,240,200,0)');c.fillStyle=q;c.fillRect(0,0,W,H);c.fillStyle='#FFFBEA';for(let a=0;a<3;a++)for(let b=0;b<4;b++){c.beginPath();c.arc(sx-36+b*24,58+a*22,8,0,7);c.fill()}}
 if(flash>0){c.fillStyle=`rgba(255,255,255,${flash})`;c.fillRect(0,0,W,H)}}
function board(x,y,w,h,k=1,legs=1){if(k<=0)return;c.save();c.globalAlpha=cl(k);if(legs){c.fillStyle='#151A22';c.fillRect(x+w*.18,y+h,22,1252-y-h);c.fillRect(x+w*.82-22,y+h,22,1252-y-h)}c.shadowColor='rgba(0,0,0,.7)';c.shadowBlur=50;c.fillStyle='#2B313B';rr(x-16,y-16,w+32,h+32,22);c.fill();c.shadowColor='transparent';c.fillStyle=c.createPattern(dotPat,'repeat');rr(x,y,w,h,10);c.fill();c.restore()}
function tball(x,y,r,win,k,label){if(k<=0)return;const s=out(k);c.save();c.translate(x,y);c.scale(s,s);const g=c.createRadialGradient(-r*.35,-r*.35,r*.1,0,0,r);g.addColorStop(0,win?'#9CFFC4':'#FF8A7A');g.addColorStop(1,win?'#0E8F46':'#9E1414');c.fillStyle=g;c.shadowColor=win?LG:LR;c.shadowBlur=26;c.beginPath();c.arc(0,0,r,0,7);c.fill();c.shadowBlur=0;c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=4;c.setLineDash([7,7]);c.beginPath();c.arc(-r*1.55,0,r*1.35,-.62,.62);c.stroke();c.beginPath();c.arc(r*1.55,0,r*1.35,Math.PI-.62,Math.PI+.62);c.stroke();c.setLineDash([]);if(label){c.font=`900 ${r*.62}px "DM Sans"`;c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.fillText(label,0,2)}c.restore()}
function sparks(t,x,y,col,seed){const r=rng(seed);for(let i=0;i<46;i++){const a=r()*6.28,v=180+r()*320,tt=cl(t),px=x+Math.cos(a)*v*out(tt),py=y+Math.sin(a)*v*out(tt)+tt*tt*220;c.globalAlpha=cl(1-tt);c.fillStyle=r()<.5?col:'#FFF4C2';c.beginPath();c.arc(px,py,5,0,7);c.fill()}c.globalAlpha=1}
const cnt=(t,a,d,v)=>Math.round(v*io(seg(t,a,d)));
const sg=v=>(v>0?'+':v<0?'−':'')+Math.abs(v);
// 1. hook: lost 6 of 10, still in profit
function s1(t,d){stad(t,t<.12?.5*(1-t/.12):0);board(70,330,940,780);led('TRADER A',540,430,7,AMB,out(seg(t,.1,.3)));led('LOST 6/10',540,640,12,LR,out(seg(t,.3,.3)));const k=seg(t,d*.5,.3);led('PROFIT '+sg(cnt(t,d*.5,.8,200)),540,900,12,LG,out(k));if(t>d*.5&&t<d*.5+1)sparks((t-d*.5)/1,540,900,LG,3)}s1.nochip=1;
// 2. the rule
function s2(t,d){stad(t);const a=out(seg(t,.05,.45)),b=out(seg(t,d*.45,.45));c.save();c.translate((1-a)*-600,0);board(70,420,440,560,1,1);led('HAARO',290,540,8,AMB,1,380);led('−100',290,770,14,LR,1,380);c.restore();c.save();c.translate((1-b)*600,0);board(570,420,440,560,b>0?1:0,1);led('JEETO',790,540,8,AMB,1,380);led('+200',790,770,14,LG,1,380);c.restore()}
// 3-4. the tally of ten trades
const SLOT=i=>[180+(i%5)*180,560+Math.floor(i/5)*190];
function tally(t,d,ph){stad(t);board(70,330,940,860);led('TRADER A · 10 TRADES',540,420,6,AMB);for(let i=0;i<10;i++){const[x,y]=SLOT(i);c.strokeStyle='rgba(255,255,255,.12)';c.lineWidth=3;c.beginPath();c.arc(x,y,64,0,7);c.stroke();let k=0;if(i<6)k=ph?1:seg(t,.25+i*(d*.62/6),.28);else if(ph)k=seg(t,.25+(i-6)*(d*.62/4),.28);if(k>0)tball(x,y,64,i>=6,k,i<6?'−100':'+200')}const nl=ph?6:Math.min(6,Math.floor((t-.25)/(d*.62/6))+1),nw=ph?Math.min(4,Math.max(0,Math.floor((t-.25)/(d*.62/4))+1)):0;led('LOSS '+sg(-100*Math.max(0,nl)),540,960,9,LR,1);if(ph)led('WIN '+sg(200*nw),540,1090,9,LG,out(seg(t,.2,.3)))}
function s3(t,d){tally(t,d,0)}function s4(t,d){tally(t,d,1)}
// 5. total
function s5(t,d){stad(t,t<.15?.6*(1-t/.15):0);board(70,330,940,780);led('TOTAL',540,450,9,AMB);led(sg(cnt(t,.1,.7,200)),540,780,26,LG,1,760);[[220,170,.15],[860,210,.45],[540,120,.8]].forEach((p,i)=>{if(t>p[2])sparks((t-p[2])/1.2,p[0],p[1],[LG,AMB,'#7FD8FF'][i],i+11)})}
// 6. risk : reward
function s6(t,d){stad(t);board(70,330,940,860);led('RISK : REWARD',540,420,7,AMB);const a=out(seg(t,.2,.5)),b=out(seg(t,d*.45,.7));c.save();c.shadowColor=LR;c.shadowBlur=30;c.fillStyle=LR;rr(250,1020-170*a,190,170*a,14);c.fill();c.shadowColor=LG;c.fillStyle=LG;rr(640,1020-340*b,190,340*b,14);c.fill();c.restore();led('1',345,1080,9,LR,a,200);led('2',735,1080,9,LG,b,200);led(':',540,1080,9,'#FFFFFF',b,100);if(b>0)led('1 : 2',540,560,11,'#FFFFFF',b)}
// 7-8. trader B
const SLOTB=i=>[160+(i%5)*190,560+Math.floor(i/5)*190];
function tB(t,d,ph){stad(t);board(70,330,940,860);led('TRADER B · 10 TRADES',540,420,6,'#7FD8FF');const sp=d*.66/10;for(let i=0;i<10;i++){const[x,y]=SLOTB(i),win=i<7;const k=ph?1:seg(t,.2+i*sp,.25);tball(x,y,win?54:72,win,k,win?'+50':'−200')}if(!ph){const n=Math.max(0,Math.min(10,Math.floor((t-.2)/sp)+1));led('WIN '+sg(50*Math.min(7,n)),540,960,9,LG);led('LOSS '+sg(-200*Math.max(0,n-7)),540,1090,9,LR,n>7?1:.25)}else{const sh=t<1.2?Math.sin(t*60)*10*(1-t/1.2):0;c.save();c.translate(sh,0);c.fillStyle='rgba(4,8,14,.82)';rr(110,840,860,320,16);c.fill();led('7 JEETA',540,900,7,'#7FD8FF');led(sg(-cnt(t,.15,.8,250)),540,1060,14,LR);c.restore()}}
function s7(t,d){tB(t,d,0)}function s8(t,d){tB(t,d,1)}
// 9. third-umpire disclaimer screen
function s9(t,d){stad(t);board(70,400,940,700);const bl=Math.floor(t*2.2)%2;led('THIRD UMPIRE',540,500,6,'#7FD8FF');led('SIRF EXAMPLE',540,680,11,AMB,out(seg(t,.15,.3)));led('NO GUARANTEE',540,850,9,LR,out(seg(t,d*.35,.3))*(t>d*.35+.6||bl?1:.35));led('+ CHARGES',540,1000,8,'#FFFFFF',out(seg(t,d*.62,.3)))}
// 10. final comparison
function s10(t,d){stad(t);const a=out(seg(t,.05,.4)),b=out(seg(t,.35,.4));board(70,360,440,560,a);board(570,360,440,560,b);led('6 HAARE',290,470,6,AMB,a,380);led('+200',290,700,13,LG,a,380);led('7 JEETE',790,470,6,'#7FD8FF',b,380);led('−250',790,700,13,LR,b,380);const k=out(seg(t,d*.4,.5));c.save();c.globalAlpha=k;c.fillStyle='rgba(4,8,14,.9)';rr(90,980,900,190,24);c.fill();c.font='900 64px "DM Sans"';c.textAlign='center';c.fillStyle='#fff';c.fillText('Kitna jeete',300,1098);c.fillStyle=AMB;c.fillText('>',540,1098);c.fillStyle='#9AA6BF';c.fillText('Kitni baar',780,1098);c.restore()}
function s11(t){const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#24245A');g.addColorStop(1,'#0D0D24');c.fillStyle=g;c.fillRect(0,0,W,H);coin('logo',0,2.75,0,1.0,2.6*(1-out(t/.8))+Math.sin(t)*.18);r3([0,2.4,11],[0,1.75,0],'#3F3F8A',{floor:0});c.save();c.textAlign='center';c.shadowColor='rgba(0,0,0,.6)';c.shadowBlur=24;c.font='900 130px Bitter';c.fillStyle=AMB;c.fillText('Follow',540,1000);c.fillStyle='#F7EBD0';c.font='900 120px Bitter';c.fillText('Rupee to Pip',540,1130);c.restore();c.font='600 30px "DM Sans"';c.fillStyle='#C9C7E8';c.textAlign='center';c.fillText('Example only, not financial advice. No guaranteed returns.',540,1600);c.fillText('Trading is risky. Use only RBI-authorised platforms.',540,1644)}s11.nochip=1;
window.SEGS=[
 {x:'Das mein se| chhe trade haar gaye.| Phir bhi paisa| g:plus mein.| Kaise?',sh:[[0,s1]]},
 {x:'Rule simple hai.| Haaro, toh r:sau.| Jeeto, toh g:do g:sau.',sh:[[0,s2]]},
 {x:'Chhe trade haare.| r:Chhe r:sau gaye.',sh:[[0,s3]]},
 {x:'Chaar trade jeete.| g:Aath g:sau aaye.',sh:[[0,s4]]},
 {x:'Total?| g:Plus g:do g:sau!',sh:[[0,s5]]},
 {x:'Isse kehte hain| risk to reward.| One is to two.',sh:[[0,s6]]},
 {x:'Ab doosra trader dekho.| Saat baar jeeta,| har baar g:pachaas kamaye.| Teen baar haara,| har baar r:do r:sau gaye.',sh:[[0,s7]]},
 {x:'Jeeta saat baar.| Phir bhi,| r:minus r:do r:sau r:pachaas!',sh:[[0,s8]]},
 {x:'Ye sirf example hai,| guarantee nahi.| Charges alag lagte hain.',sh:[[0,s9]]},
 {x:'Par ek baat yaad rakhna.| Kitni baar jeete,| usse zyada zaroori hai,| kitna jeete aur kitna haare.',sh:[[0,s10],[1.05,s11]]}];
