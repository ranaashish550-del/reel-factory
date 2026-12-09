// Market Gira, Ab Kya? Case 04: SEBI F&O study (FY22-FY24). Style: crowd of 100 people icons, stadium big-screen.
window.WIPEC=['#0A0E1C','#FF3B3B'];window.CHIP='CASE 04 · 100 mein se 93';
const pR='#FF3B3B',pY='#FFC21A',pG='#2BD67B',pM='#93A0C4';
function pBg(t){const g=c.createRadialGradient(540,700,60,540,900,1300);g.addColorStop(0,'#1A2140');g.addColorStop(1,'#04060D');c.fillStyle=g;c.fillRect(0,0,W,H);const r=rng(3);for(let i=0;i<60;i++){const a=.15+.15*Math.sin(t*2+i);c.fillStyle=`rgba(255,255,255,${a})`;c.beginPath();c.arc(r()*W,r()*560,2+r()*2,0,7);c.fill()}}
function pBig(s,x,y,sz,col,k=1,glow=1){if(k<=0)return;c.save();c.globalAlpha=cl(k);c.font=`${sz}px Anton`;c.textAlign='center';if(glow){c.shadowColor=col;c.shadowBlur=34}c.fillStyle=col;c.fillText(s,x,y,980);c.restore()}
function pMan(x,y,s,col,k=1){if(k<=0)return;c.save();c.globalAlpha*=cl(k);c.translate(x,y);c.scale(s,s);c.fillStyle=col;c.beginPath();c.arc(0,-18,13,0,7);c.fill();c.beginPath();c.moveTo(-20,22);c.quadraticCurveTo(-20,-4,0,-3);c.quadraticCurveTo(20,-4,20,22);c.closePath();c.fill();c.restore()}
// grid of 100: red count filled by k (0..93), the rest green
function pGrid(t,nRed,y0=580,cellCol){for(let i=0;i<100;i++){const cx=170+(i%10)*82,cy=y0+Math.floor(i/10)*82,red=i<nRed;pMan(cx,cy,1.25,red?pR:(cellCol||pG),1)}}
// 1. yesterday's answer: back in 5 days, people left outside
function p1(t,d){pBg(t);pBig('KAL KA JAWAB',540,400,96,pY,out(seg(t,0,.3)));const days=['DIN 1','DIN 2','DIN 3','DIN 4','DIN 5'];days.forEach((s,i)=>{const k=out(seg(t,.3+i*.35,.3));const h=120+i*90;c.save();c.globalAlpha=k;c.fillStyle=pG;rr(150+i*160,1080-h*k,120,h*k,14);c.fill();c.fillStyle=pM;c.font='900 30px "DM Sans"';c.textAlign='center';c.fillText(s,210+i*160,1130);c.restore()});kPill(540,620,620,100,pG,'₹30 LAKH CRORE WAPAS','#06200F',46,seg(t,d*.45,.3));for(let i=0;i<5;i++)pMan(220+i*150,1210,1.8,'#556088',seg(t,d*.65+i*.05,.3));c.fillStyle=pM;c.font='800 32px "DM Sans"';c.textAlign='center';c.globalAlpha=out(seg(t,d*.7,.3));c.fillText('jo nikle, wo baahar',540,1300);c.globalAlpha=1}
// 2. scariest case: SEBI study
function p2(t,d){pBg(t);const k=out(seg(t,.05,.4));c.save();c.globalAlpha=k;c.translate(540,840);c.rotate(-.04);c.fillStyle='#F2EEE4';rr(-300,-380,600,760,18);c.fill();c.fillStyle='#1F2A4A';c.fillRect(-300,-380,600,110);c.fillStyle='#fff';c.font='900 52px "DM Sans"';c.textAlign='center';c.fillText('SEBI STUDY',0,-305);c.fillStyle='#333';c.font='800 32px "DM Sans"';c.fillText('Equity F&O traders',0,-200);c.fillText('FY22 · FY23 · FY24',0,-150);for(let i=0;i<6;i++){c.fillStyle='#CFC8B8';c.fillRect(-230,-80+i*60,460*(.6+.4*((i*37)%10)/10),18)}c.restore();kStamp('SABSE DARAWNA',pR,t-d*.45,540,1300,110,-.1)}
// 3. 93 of every 100 lost money
function p3(t,d){pBg(t);const n=Math.round(93*io(seg(t,.2,d*.65)));pGrid(t,n);pBig(n+' / 100',540,470,140,pR,1)}
// 4. total loss and average loss
function p4(t,d){pBg(t);c.save();c.globalAlpha=.12;pGrid(t,93);c.restore();c.fillStyle='rgba(4,6,13,.85)';rr(70,560,940,270,30);c.fill();const v=(1.8*io(seg(t,.1,d*.4))).toFixed(1);pBig('₹'+v+' LAKH CRORE+',540,700,110,pR);c.fillStyle='#fff';c.font='900 42px "DM Sans"';c.textAlign='center';c.globalAlpha=out(seg(t,.3,.3));c.fillText('TOTAL NUKSAAN',540,780);c.globalAlpha=1;const k=out(seg(t,d*.5,.35));if(k>0){c.save();c.globalAlpha=k;c.fillStyle='#0B1020';rr(190,900,700,290,36);c.fill();c.strokeStyle=pY;c.lineWidth=6;rr(190,900,700,290,36);c.stroke();pMan(310,1060,3,pY);c.fillStyle=pM;c.font='900 36px "DM Sans"';c.textAlign='left';c.fillText('EK AADMI KA AVERAGE',400,1000);c.font='110px Anton';c.fillStyle=pY;c.fillText('~₹2 LAKH',400,1130);c.restore()}}
// 5. 75%+ kept trading after losses: loop arrow
function p5(t,d){pBg(t);const k=io(seg(t,.1,d*.6));c.save();c.translate(540,850);c.rotate(t*1.2);c.strokeStyle=pR;c.lineWidth=26;c.lineCap='round';c.beginPath();c.arc(0,0,280,0,Math.PI*1.7*k);c.stroke();if(k>.05){const a=Math.PI*1.7*k;c.fillStyle=pR;c.save();c.rotate(a);c.beginPath();c.moveTo(280-50,0);c.lineTo(280+50,0);c.lineTo(280,60);c.closePath();c.fill();c.restore()}c.restore();pBig('75%+',540,900,150,'#fff',out(seg(t,.2,.3)),0);c.fillStyle=pM;c.font='900 40px "DM Sans"';c.textAlign='center';c.globalAlpha=out(seg(t,.4,.3));c.fillText('LOSS KE BAAD BHI',540,500);c.fillStyle='#fff';c.fillText('trading karte rahe',540,1250);c.globalAlpha=1}
function p6(t,d){pBg(t);kAB(t,d,{q:'Aap hote toh?',a:['Main un','7 MEIN HOTA'],b:['Ye game','KHELTA HI NAHI'],ca:pY,cb:pG})}
function p7(t,d){pBg(t);pBig('A ya B?',540,620,240,pY,out(seg(t,.05,.35)));kPill(540,760,640,110,'#fff','COMMENT KARO','#111',58,seg(t,.3,.3));const k=out(seg(t,d*.4,.4));if(k>0){c.save();c.globalAlpha=k;c.fillStyle='#0B1020';rr(160,900,760,300,36);c.fill();c.strokeStyle=pR;c.lineWidth=6;rr(160,900,760,300,36);c.stroke();c.fillStyle=pM;c.font='900 40px "DM Sans"';c.textAlign='center';c.fillText('KAL KA CASE',540,980);c.fillStyle='#fff';c.font='900 58px "DM Sans"';c.fillText('Ye paisa gaya kahan?',540,1080);c.restore()}}p7.nochip=1;
function p8(t){kEndMGA(t)}p8.nochip=1;
const THX={bg:t=>{pBg(t)},card:'#0A0E1C',cardInk:'#fff',ink:'#fff',acc:pY,font:'Anton'};
function zNext(t,d){mNext(t,d,THX,'BHEJO →',"Jo F&O mein paisa laga raha hai")}zNext.nochip=1;
window.COVER={l:[["100 MEIN SE", "#fff"], ["93", "#FF3B3B", 300], ["HAARE", "#fff"]],tag:'CASE 04',bg:['#0A0E1C','#000'],fn:()=>{pBg(1)}};
window.SEGS=[
 {x:'Sau mein se r:teraanve.| F and O traders,| teen saal mein paisa haare.',sh:[[0,p3]]},
 {x:'SEBI ki study.| Total nuksaan,| r:ek r:lakh r:assi r:hazaar r:crore se zyada.| Average,| lagbhag do lakh rupaye.',sh:[[0,p4]]},
 {x:'Aur lagaataar loss ke baad bhi,| pachattar percent se zyada log| trading karte rahe.',sh:[[0,p5]]},
 {x:'Aap hote toh?| A. Main un saat mein hota.| B. Main ye game hi nahi khelta.',sh:[[0,p6]]},
 {x:'Comment karo.| Aur us dost ko bhejo,| jo F and O mein paisa laga raha hai.',sh:[[0,zNext],[1.05,p8]]}];
// short 25-35 s version, Dec 2026
