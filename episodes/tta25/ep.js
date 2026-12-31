// Tiny Team AI SEASON 2 · Job 05: staff shift roster (Mon-Wed, 3 staff, 3 rules). Real Gemini answer: episodes/tta25/result.json. Checked: all rules kept, 2 shifts each.
window.WIPEC=["#0F4C5C","#FFB4A2"];window.CHIP="S2 · JOB 05 · Shift roster";window.TRANS=["up","diag","circle","glitch"];window.TSEED=33;
function u25_cup(x,y,s,t){c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=8;c.lineCap='round';for(let i=-1;i<=1;i++){c.beginPath();for(let j=0;j<6;j++)c.lineTo(i*34+Math.sin(t*3+j+i)*10,-90-j*22);c.stroke()}c.fillStyle='#FFB4A2';c.beginPath();c.moveTo(-80,-60);c.lineTo(80,-60);c.lineTo(60,70);c.lineTo(-60,70);c.closePath();c.fill();c.strokeStyle='#FFB4A2';c.lineWidth=16;c.beginPath();c.arc(90,0,34,-1.2,1.2);c.stroke();c.restore()}
const u25_TH={bg:t=>{const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#13606F');g.addColorStop(1,'#072A33');c.fillStyle=g;c.fillRect(0,0,W,H);c.fillStyle='rgba(255,255,255,.05)';for(let x=0;x<W;x+=120)for(let y=0;y<H;y+=120)if(((x+y)/120)%2==0)c.fillRect(x,y,120,120);c.globalAlpha=.25;u25_cup(160,1720,1,t);u25_cup(920,1690,.8,t+1);c.globalAlpha=1},card:"#FFF8F0",cardInk:"#0F4C5C",ink:"#fff",acc:"#FFB4A2",font:"Anton",big:140};
window.COVER={l:[["SHIFT ROSTER", "#FFB4A2", 180], ["AI SE?", "#fff", 220], ["3 RULE · EK BHI TOOTA?", "#FFD166", 90]],tag:"S2 · JOB 05",bg:["#13606F",'#000'],fn:()=>u25_TH.bg(0)};
const u25_NC={Ravi:'#FFD166',Pooja:'#FFB4A2',Imran:'#8EE3C8'};
function u25_0(t,d){tHook(t,d,u25_TH,["SHIFT ROSTER","AI SE?"],"3 rule diye. Kya ek bhi toota?");u25_cup(540,1180,1.2*out(seg(t,.3,.4)),t)}
function u25_1(t,d){u25_TH.bg(t);c.save();c.textAlign='center';c.fillStyle='#FFB4A2';c.font='110px Anton';c.globalAlpha=out(seg(t,0,.3));c.fillText('3 RULE',540,450);c.restore();[['1','Pooja: shaam ko nahi'],['2','Ek din, double shift nahi'],['3','Ravi: Tuesday chhutti']].forEach((r,i)=>{const k=out(seg(t,.2+i*d*.24,.3));if(k<=0)return;const y=540+i*230;c.save();c.globalAlpha=k;c.translate((1-k)*90,0);c.fillStyle='#FFF8F0';rr(110,y,860,190,30);c.fill();c.fillStyle='#FFB4A2';c.beginPath();c.arc(205,y+95,62,0,7);c.fill();c.fillStyle='#0F4C5C';c.font='90px Anton';c.textAlign='center';c.textBaseline='middle';c.fillText(r[0],205,y+100);c.textAlign='left';c.font='900 52px "DM Sans"';c.fillText(r[1],300,y+100,640);c.restore()})}
function u25_2(t,d){tAnswer(t,d,u25_TH,"Gemini ka roster","Monday - Morning: Pooja, Evening: Ravi\nTuesday - Morning: Pooja, Evening: Imran\nWednesday - Morning: Imran, Evening: Ravi",48)}
function u25_grid(t,d){const R=[['MON','Pooja','Ravi'],['TUE','Pooja','Imran'],['WED','Imran','Ravi']];c.fillStyle='#FFF8F0';rr(110,400,860,640,30);c.fill();c.fillStyle='#0F4C5C';c.font='900 40px "DM Sans"';c.textAlign='center';c.fillText('SUBAH',480,470);c.fillText('SHAAM',790,470);R.forEach((r,i)=>{const y=510+i*170,k=out(seg(t,.15+i*.15,.3));c.fillStyle='#0F4C5C';c.font='70px Anton';c.textAlign='center';c.fillText(r[0],220,y+100);[r[1],r[2]].forEach((n,j)=>{if(k<=0)return;c.save();c.globalAlpha=k;c.fillStyle=u25_NC[n];rr(350+j*310,y+20,260,120,60);c.fill();c.fillStyle='#0F4C5C';c.font='900 52px "DM Sans"';c.fillText(n,480+j*310,y+98);c.restore()})})}
function u25_2b(t,d){u25_2(t+30,d+30)}
function u25_3(t,d){u25_TH.bg(t);u25_grid(t,d);if(t>d*.35)kStamp('HIRED','#2BD67B',t-d*.35,540,1170,140,-.08);const k=out(seg(t,d*.6,.3));if(k>0)kPill(540,1310,640,84,'#FFD166','9 / 10 · sabko 2-2 shift','#0F4C5C',40,k)}
function u25_4(t,d){tTwist(t,d,u25_TH,"STAFF SE POOCHHO","AI staff ki asli majboori nahi jaanta. Roster lagane se pehle sabse ek baar poochh lo.","#FFB4A2")}
function u25_5(t,d){tTools(t,d,u25_TH,["Google Calendar","Gemini","Microsoft Copilot"])}
function u25_6(t,d){kSend(t,d,u25_TH,"Jiska har hafte roster pe jhagda hota hai")}u25_6.nochip=1;
function u25_e(t){kEndTTA(t)}u25_e.nochip=1;
window.SEGS=[
 {x:"Cafe ka shift roster,| AI se banwaya.| Teen rule diye.| Kya ek bhi toota?",sh:[[0,u25_0]]},
 {x:"Rule ek,| Pooja shaam ko nahi.| Do,| double shift nahi.| Teen,| Ravi Tuesday ko chhutti.",sh:[[0,u25_1]]},
 {x:"Gemini ka roster dekho.",sh:[[0,u25_2]]},
 {x:"Teeno rule sahi.| Aur sabko barabar,| do-do shift.| Hired.| Das mein se nau.",sh:[[0,u25_2b],[.3,u25_3]]},
 {x:"Par AI staff ki majboori nahi jaanta.| Lagane se pehle| sabse poochh lo.",sh:[[0,u25_4]]},
 {x:"Is kaam ke tools.| Google Calendar,| Gemini,| aur Microsoft Copilot.",sh:[[0,u25_5]]},
 {x:"Us cafe wale dost ko bhejo,| jiska har hafte roster pe jhagda hota hai.",sh:[[0,u25_6],[1.05,u25_e]]}];
