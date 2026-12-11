// Market Gira, Ab Kya? Case 01: "Sabse kaala Monday" (23 March 2020). Style: red-alert trading terminal at night.
window.WIPEC=['#05080F','#FF3B3B'];window.CHIP='CASE 01 · Sabse kaala Monday';
const zR='#FF3B3B',zY='#FFC21A',zG='#2BD67B',zM='#9FB0D6';
function zBg(t,flash=0,alarm=0){const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#05080F');g.addColorStop(.6,'#0B0F1E');g.addColorStop(1,'#16070A');c.fillStyle=g;c.fillRect(0,0,W,H);
 c.save();c.strokeStyle='rgba(255,59,59,.07)';c.lineWidth=2;const o=(t*40)%80;c.beginPath();for(let x=-80;x<W+80;x+=80){c.moveTo(x+o,0);c.lineTo(x+o,H)}for(let y=0;y<H;y+=80){c.moveTo(0,y);c.lineTo(W,y)}c.stroke();c.restore();
 const a=alarm?(.18+.14*Math.sin(t*9)):.12,q=c.createRadialGradient(540,1700,40,540,1700,1100);q.addColorStop(0,`rgba(255,40,40,${a})`);q.addColorStop(1,'rgba(255,40,40,0)');c.fillStyle=q;c.fillRect(0,0,W,H);
 if(flash>0){c.fillStyle=`rgba(255,255,255,${flash})`;c.fillRect(0,0,W,H)}}
function zTick(t,msg){c.save();c.fillStyle=zR;c.fillRect(0,1760,W,74);c.fillStyle='#fff';c.font='900 40px "DM Sans"';c.textBaseline='middle';const s=(msg+'   •   ').repeat(4),w=c.measureText(msg+'   •   ').width;c.fillText(s,-((t*220)%w),1798);c.fillStyle='#000';c.fillRect(0,1760,190,74);c.fillStyle=zY;c.font='900 38px "DM Sans"';c.fillText('ALERT',38,1798);c.restore()}
function zBig(s,x,y,sz,col,k=1,glow=1){if(k<=0)return;c.save();c.globalAlpha=cl(k);c.font=`${sz}px Anton`;c.textAlign='center';c.textBaseline='alphabetic';if(glow){c.shadowColor=col;c.shadowBlur=40}c.fillStyle=col;c.fillText(s,x,y,980);c.restore()}
const zShk=t=>t<.5?Math.sin(t*80)*16*(1-t/.5):0;
// 1. date, clock, red portfolio
function z1(t,d){zBg(t);const k=out(seg(t,.05,.4));c.save();c.globalAlpha=k;c.fillStyle='#fff';rr(330,330,420,250,30);c.fill();c.fillStyle=zR;rr(330,330,420,80,[30,30,0,0]);c.fill();c.fillStyle='#fff';c.font='900 46px "DM Sans"';c.textAlign='center';c.fillText('MARCH 2020',540,386);c.fillStyle='#111';c.font='150px Anton';c.fillText('23',540,555);c.restore();
 const bl=Math.floor(t*2)%2;zBig(bl?'09:15':'09 15',540,780,150,zY,out(seg(t,.4,.3)));c.font='800 34px "DM Sans"';c.fillStyle=zM;c.textAlign='center';c.globalAlpha=out(seg(t,.5,.3));c.fillText('MONDAY · MARKET OPEN',540,840);c.globalAlpha=1;
 const pk=out(seg(t,d*.45,.4));if(pk>0){c.save();c.globalAlpha=pk;c.translate(0,(1-pk)*80);c.fillStyle='#0E1426';rr(250,900,580,500,40);c.fill();c.strokeStyle='#2A3352';c.lineWidth=6;rr(250,900,580,500,40);c.stroke();c.fillStyle='#fff';c.font='900 34px "DM Sans"';c.textAlign='left';c.fillText('MY PORTFOLIO',300,965);
  for(let i=0;i<5;i++){const y=1010+i*74,kk=seg(t,d*.5+i*.12,.25);c.fillStyle='#1A2240';rr(300,y,480,56,14);c.fill();c.fillStyle=zR;rr(300,y,480*.25+300*kk,56,14);c.fill();c.fillStyle='#fff';c.font='900 30px "DM Sans"';c.fillText('▼',318,y+39)}c.restore()}}
// 2. ten percent in under an hour, trading halted
function z2(t,d){zBg(t,0,t>d*.55);c.save();c.translate(zShk(t-d*.55),0);const x0=140,x1=940,y0=520,y1=1180;c.strokeStyle='rgba(255,255,255,.12)';c.lineWidth=2;c.font='800 30px "DM Sans"';c.fillStyle=zM;c.textAlign='right';[0,-5,-10].forEach((v,i)=>{const y=y0+(y1-y0)*i/2;c.beginPath();c.moveTo(x0,y);c.lineTo(x1,y);c.stroke();c.fillText(v+'%',x0-14,y+10)});c.textAlign='left';c.fillText('9:15',x0,y1+50);c.textAlign='right';c.fillText('9:58',x1,y1+50);
 const k=io(seg(t,.1,d*.5)),r=rng(4),N=60;c.beginPath();let px=x0,py=y0;for(let i=0;i<=N*k;i++){const f=i/N,v=f*1.0+(r()-.5)*.05;px=x0+(x1-x0)*f;py=y0+(y1-y0)*cl(v,0,1);i?c.lineTo(px,py):c.moveTo(px,py)}c.strokeStyle=zR;c.lineWidth=10;c.shadowColor=zR;c.shadowBlur=30;c.lineJoin='round';c.stroke();c.shadowBlur=0;c.fillStyle='#fff';c.beginPath();c.arc(px,py,14,0,7);c.fill();
 zBig('SENSEX −10%',540,450,96,zR,out(seg(t,d*.4,.3)));c.restore();
 if(t>d*.55){kStamp('TRADING HALTED',zY,t-d*.55,540,880,150,-.1);zBig('45 MIN BREAK',540,1360,120,'#fff',out(seg(t,d*.62,.3)),0)}
 zTick(t,'SENSEX HITS 10% LOWER CIRCUIT · TRADING HALTED FOR 45 MINUTES')}
// 3. close: -13.15%, biggest one-day fall
function z3(t,d){zBg(t,t<.12?.45*(1-t/.12):0,1);c.save();c.globalAlpha=.55;candles(60,820,960,520,series(23,22,-1.15),cl(t/(d*.8)),14);c.restore();const v=(13.15*io(seg(t,.1,d*.5))).toFixed(2);c.save();c.translate(zShk(t),0);zBig('−'+v+'%',540,620,230,zR);c.restore();c.font='900 40px "DM Sans"';c.fillStyle='#fff';c.textAlign='center';c.globalAlpha=out(seg(t,.3,.3));c.fillText('SENSEX · 23 MARCH 2020 · CLOSE',540,700);c.globalAlpha=1;
 kPill(540,400,700,96,zY,'BIGGEST 1-DAY FALL EVER','#111',44,seg(t,d*.45,.3));zTick(t,'SENSEX CRASHES 3,934 POINTS · BIGGEST SINGLE-DAY FALL')}
// 4. about 14 lakh crore of investor wealth gone
function z4(t,d){zBg(t);const r=rng(9);for(let i=0;i<46;i++){const sx=140+r()*800,sy=760+r()*420,del=r()*.8,vx=(r()-.5)*500,vy=-200-r()*700,tt=cl((t-.4-del)/2.2),rot=r()*6;if(tt<=0||tt>=1){if(tt<=0){c.save();c.translate(sx,sy);c.rotate(rot*.2);c.fillStyle='#3E8E5B';rr(-55,-28,110,56,6);c.fill();c.fillStyle='#BFE8C8';c.font='900 30px "DM Sans"';c.textAlign='center';c.textBaseline='middle';c.fillText('₹',0,2);c.restore()}continue}
  c.save();c.globalAlpha=1-tt;c.translate(sx+vx*tt,sy+vy*tt);c.rotate(rot*tt*3);c.fillStyle='#3E8E5B';rr(-55,-28,110,56,6);c.fill();c.fillStyle='#BFE8C8';c.font='900 30px "DM Sans"';c.textAlign='center';c.textBaseline='middle';c.fillText('₹',0,2);c.restore()}
 zBig('₹14 LAKH CRORE',540,560,150,zY,out(seg(t,.1,.35)));c.font='900 44px "DM Sans"';c.fillStyle='#fff';c.textAlign='center';c.globalAlpha=out(seg(t,.35,.3));c.fillText('investors ki wealth · ek din mein',540,640);c.globalAlpha=1;kPill(540,1300,360,90,zR,'GAYAB','#fff',54,seg(t,d*.55,.3))}
// 5. TV says: lockdown is coming
function z5(t,d){zBg(t);c.save();c.translate(0,Math.sin(t*2)*4);c.fillStyle='#111522';rr(110,420,860,620,40);c.fill();c.fillStyle='#000';rr(150,460,780,540,20);c.fill();c.save();rr(150,460,780,540,20);c.clip();const r=rng(Math.floor(t*14));for(let i=0;i<900;i++){c.fillStyle=`rgba(255,255,255,${r()*.13})`;c.fillRect(150+r()*780,460+r()*540,4,4)}
 c.fillStyle=zR;c.fillRect(150,800,780,90);c.fillStyle='#fff';c.font='900 52px "DM Sans"';c.textAlign='left';c.textBaseline='middle';c.fillText('BREAKING',180,846);c.fillStyle='#fff';c.fillRect(150,890,780,110);c.fillStyle='#111';c.font='900 58px "DM Sans"';c.fillText(t>d*.45?'AUR BURA HOGA?':'LOCKDOWN AA RAHA HAI',180,946,720);
 c.font='120px Anton';c.textAlign='center';c.fillStyle=zR;c.globalAlpha=.5+.5*Math.sin(t*6);c.fillText('LIVE',540,680);c.restore();c.fillStyle='#111522';c.fillRect(470,1040,140,80);rr(360,1110,360,30,15);c.fill();c.restore()}
// 6. friend in the group chat: sell everything
function z6(t,d){zBg(t);c.fillStyle='#0F1A1A';rr(170,330,740,1060,50);c.fill();c.fillStyle='#16302B';rr(170,330,740,130,[50,50,0,0]);c.fill();c.fillStyle='#fff';c.font='900 40px "DM Sans"';c.textAlign='left';c.fillText('Trading Dost (group)',290,410);c.fillStyle='#2BD67B';c.beginPath();c.arc(230,396,32,0,7);c.fill();
 const msgs=[['Rahul','Market dekha??',.15],['Rahul','Sab bech de bhai!!',d*.3],['Rahul','Aur neeche jaayega',d*.6]];let y=520;msgs.forEach(m=>{const k=out(seg(t,m[2],.3));if(k<=0)return;c.save();c.globalAlpha=k;c.translate((1-k)*-60,0);c.font='900 50px "DM Sans"';const w=Math.min(640,c.measureText(m[1]).width+70);c.fillStyle='#22313A';rr(210,y,w,150,30);c.fill();c.fillStyle=zG;c.font='800 30px "DM Sans"';c.fillText(m[0],240,y+48);c.fillStyle='#fff';c.font='900 50px "DM Sans"';c.fillText(m[1],240,y+112);c.restore();y+=190});
 if(t>d*.8){for(let i=0;i<3;i++){c.fillStyle=`rgba(255,255,255,${.4+.6*(Math.floor(t*5+i)%3==0)})`;c.beginPath();c.arc(260+i*40,1110,12,0,7);c.fill()}c.fillStyle=zM;c.font='800 30px "DM Sans"';c.fillText('Rahul is typing',360,1120)}}
// 7. A or B
function z7(t,d){zBg(t);kAB(t,d,{q:'Aap hote toh?',a:['Sab bech kar','NIKLO'],b:['Kuch nahi,','BAS DEKHO'],ca:zR,cb:zG})}
// 8. comment + tomorrow
function z8(t,d){zBg(t);zBig('A ya B?',540,620,240,zY,out(seg(t,.05,.35)));kPill(540,760,640,110,'#fff','COMMENT KARO','#111',58,seg(t,.3,.3));const k=out(seg(t,d*.4,.4));if(k>0){c.save();c.globalAlpha=k;c.fillStyle='#0E1426';rr(160,900,760,300,36);c.fill();c.strokeStyle=zR;c.lineWidth=6;rr(160,900,760,300,36);c.stroke();c.fillStyle=zM;c.font='900 40px "DM Sans"';c.textAlign='center';c.fillText('KAL KA EPISODE',540,980);c.fillStyle='#fff';c.font='900 64px "DM Sans"';c.fillText('Aage kya hua?',540,1080);kMgaMark(540,1150,.0,0);c.restore()}}z8.nochip=1;
function z9(t){kEndMGA(t)}z9.nochip=1;
window.COVER={l:[["SENSEX", "#fff"], ["-13%", "#FF3B3B", 230], ["EK DIN MEIN", "#FFC21A"]],tag:'CASE 01',bg:['#05080F','#000'],fn:()=>{zBg(0,0,1)}};
window.SEGS=[
 {x:'Teis March,| do hazaar bees.| Subah nau baj kar pandrah minute.| Aapka poora portfolio r:laal hai.',sh:[[0,z1]]},
 {x:'Ek ghante ke andar,| market r:das r:percent gira.| Trading paintaalees minute ke liye| r:rok di gayi.',sh:[[0,z2]]},
 {x:'Din khatam hote hote,| Sensex r:terah r:percent neeche.| India ke itihaas ka| sabse bada single day crash.',sh:[[0,z3]]},
 {x:'Ek hi din mein,| investors ke lagbhag| r:chaudah r:lakh r:crore rupaye| gayab.',sh:[[0,z4]]},
 {x:'TV par ek hi baat.| Lockdown aa raha hai.| Aur bura hoga.',sh:[[0,z5]]},
 {x:'Group mein dost bol raha hai,| sab bech de bhai.| Aur neeche jaayega.',sh:[[0,z6]]},
 {x:'Aap hote toh kya karte?| A. Sab bech kar nikal jaate.| B. Kuch nahi karte,| bas dekhte.',sh:[[0,z7]]},
 {x:'Comment mein g:A ya g:B likho.| Kal bataunga,| aage kya hua.',sh:[[0,z8],[1.05,z9]]}];
// rebrand end card: Nifty Graph
