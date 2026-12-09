// Episode 17: 5-line strategy = pilot's pre-flight checklist in a cockpit.
window.WIPEC=['#0C1116','#9BE15D'];window.CHIP='EP 17 · Pre-flight checklist';
const LM='#9BE15D',AMB='#FFB547',RD='#FF5A5A',CR='#F4F1E6';
function cockpit(t){const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#5FA8E8');g.addColorStop(.33,'#BFE3FF');c.fillStyle=g;c.fillRect(0,0,W,H);c.fillStyle='#fff';c.globalAlpha=.85;[[200,300,90],[300,280,70],[760,360,110],[880,340,80]].forEach(b=>{c.beginPath();c.arc(b[0]+((t*20)%60),b[1],b[2],0,7);c.fill()});c.globalAlpha=1;c.fillStyle='#14191F';c.beginPath();c.moveTo(0,0);c.lineTo(160,0);c.lineTo(60,640);c.lineTo(0,640);c.fill();c.beginPath();c.moveTo(W,0);c.lineTo(W-160,0);c.lineTo(W-60,640);c.lineTo(W,640);c.fill();c.fillStyle='#1B2229';c.fillRect(0,600,W,H-600);for(let i=0;i<5;i++){const x=150+i*195;c.fillStyle='#0A0D10';c.beginPath();c.arc(x,1520,70,0,7);c.fill();c.strokeStyle=i%2?LM:AMB;c.lineWidth=5;c.beginPath();c.arc(x,1520,58,Math.PI*.8,Math.PI*.8+((t+i)%3)/3*Math.PI*1.4);c.stroke()}}
const LINES=['Kaunsa pair? (sirf 1)','Trend kya hai?','Entry kyun?','Galat hua toh exit?','Kitna khone ko taiyaar?'];
function clip(t,done,cur){c.save();c.translate(540,1010);c.rotate(-.015);c.fillStyle='#6B4A2B';rr(-420,-400,840,800,26);c.fill();c.fillStyle=CR;rr(-390,-350,780,730,12);c.fill();c.fillStyle='#9AA3AD';rr(-110,-430,220,80,20);c.fill();c.fillStyle='#14191F';c.font='900 46px "DM Sans"';c.textAlign='center';c.fillText('PRE-TRADE CHECKLIST',0,-280);LINES.forEach((s,i)=>{const y=-180+i*120;c.fillStyle=i==cur?'rgba(155,225,93,.35)':'transparent';rr(-370,y-50,740,96,14);c.fill();c.strokeStyle='#14191F';c.lineWidth=5;c.strokeRect(-340,y-28,56,56);if(i<done)kTick(-312,y,24,'#1F8A3A',10);c.fillStyle='#14191F';c.font=(i==cur?'900 ':'700 ')+'42px "DM Sans"';c.textAlign='left';c.fillText(s,-260,y+15)});c.restore()}
function ck1(t,d){cockpit(t);kHead([['Trade se pehle','#0C1116',90],['5 line likho',RD,100]],t,300);clip(t,0,-1);kPill(540,1640,760,100,RD,'Nahi likh sakte? Trade mat lo','#fff',44,seg(t,d*.55,.35))}ck1.nochip=1;
function ckLine(i){return function(t,d){cockpit(t);kHead([['Line '+(i+1),RD,120]],t,330);clip(t,i+(t>d*.55?1:0),i)}}
const ck2=ckLine(0),ck3=ckLine(1),ck4=ckLine(2),ck5=ckLine(3),ck6=ckLine(4);
function ck7(t){cockpit(t);clip(t,5,-1);const k=seg(t,.2,.35);if(k>0){c.save();c.translate(780,700);c.rotate(-.2);c.scale(lerp(2,1,out(k)),lerp(2,1,out(k)));c.globalAlpha=cl(k*1.5);c.strokeStyle='#1F8A3A';c.lineWidth=14;c.beginPath();c.arc(0,0,150,0,7);c.stroke();c.fillStyle='#1F8A3A';c.font='900 44px "DM Sans"';c.textAlign='center';c.fillText('PEHLI',0,-20);c.fillText('STRATEGY',0,40);c.restore()}}
function ck8(t,d){cockpit(t);const n=Math.round(50*io(seg(t,.2,d*.45)));kCard(540,860,800,300,'#0A0D10',LM,[['DEMO TESTS',LM,48,-80],[n+'/50','#fff',130,30]],1);kCard(540,1240,880,220,CR,null,[['2 ball par chhakka','#14191F',56,-40],['≠ batsman','#C0392B',64,40]],seg(t,d*.55,.35),.02)}
function ck9(t){cockpit(t);clip(t,5,-1);if(t>.3&&t<.5){c.fillStyle='rgba(255,255,255,'+(1-(t-.3)/.2)+')';c.fillRect(0,0,W,H)}kPill(540,420,640,140,RD,'Screenshot lo!','#fff',70,seg(t,.4,.35))}
function ck10(t){kEnd(t)}ck10.nochip=1;
window.SEGS=[
 {x:'Trade lene se pehle,| ye paanch line likho.| Nahi likh sakte,| toh r:trade r:mat lo.',sh:[[0,ck1]]},
 {x:'Line one.| Kaunsa pair?| Sirf ek.',sh:[[0,ck2]]},
 {x:'Line two.| Trend kya hai?| Upar, neeche,| ya samajh nahi aa raha?',sh:[[0,ck3]]},
 {x:'Line three.| Entry kyun?| Mann kiya,| ye koi reason nahi hai.',sh:[[0,ck4]]},
 {x:'Line four.| Galat hua,| toh kahan niklunga?',sh:[[0,ck5]]},
 {x:'Line five.| Kitna khone ko| taiyaar hoon?',sh:[[0,ck6]]},
 {x:'Bas.| Yahi aapki pehli strategy hai.',sh:[[0,ck7]]},
 {x:'Ab ise demo par| pachaas baar test karo.| Kyunki do ball par chhakka maarne se,| koi batsman nahi ban jaata.',sh:[[0,ck8]]},
 {x:'Screenshot le lo.| Abhi.',sh:[[0,ck9],[1.05,ck10]]}];
