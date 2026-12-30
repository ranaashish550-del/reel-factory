// Tiny Team AI SEASON 2 · Job 03: festival offer poster text (Makar Sankranti). Real Gemini answer: episodes/tta23/result.json.
window.WIPEC=["#3B1A5A","#FFB703"];window.CHIP="S2 · JOB 03 · Offer poster";window.TRANS=["circle","flash","diag","glitch"];window.TSEED=14;
function u23_kite(x,y,s,col,t){c.save();c.translate(x,y+Math.sin(t*1.6+x)*18);c.rotate(Math.sin(t+x)*.15);c.scale(s,s);c.fillStyle=col;c.beginPath();c.moveTo(0,-80);c.lineTo(60,0);c.lineTo(0,80);c.lineTo(-60,0);c.closePath();c.fill();c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=4;c.beginPath();c.moveTo(0,-80);c.lineTo(0,80);c.moveTo(-60,0);c.lineTo(60,0);c.stroke();c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=3;c.beginPath();c.moveTo(0,80);c.quadraticCurveTo(40,180,-20,300);c.stroke();c.restore()}
const u23_TH={bg:t=>{const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#3B1A5A');g.addColorStop(1,'#12061F');c.fillStyle=g;c.fillRect(0,0,W,H);c.globalAlpha=.28;u23_kite(150,1500,1,'#FFB703',t);u23_kite(900,1420,.8,'#FF4D6D',t);u23_kite(560,1700,.7,'#4CC9F0',t);c.globalAlpha=1},card:"#FFF6E0",cardInk:"#3B1A5A",ink:"#fff",acc:"#FFB703",font:"Anton",big:140};
window.COVER={l:[["OFFER POSTER", "#FFB703"], ["AI SE?", "#fff", 190], ["DISCOUNT KHUD JODA?", "#FF4D6D", 90]],tag:"S2 · JOB 03",bg:["#3B1A5A",'#000'],fn:()=>u23_TH.bg(0)};
function u23_0(t,d){tHook(t,d,u23_TH,["OFFER POSTER", "AI SE?"],"Kya AI ne apni taraf se discount jod diya?");u23_kite(540,1180,1.3*out(seg(t,.3,.4)),'#FFB703',t)}
function u23_1(t,d){u23_TH.bg(t);c.save();c.textAlign='center';c.fillStyle='#FFB703';c.font='110px Anton';c.globalAlpha=out(seg(t,0,.3));c.fillText('ASLI OFFER',540,450);c.restore();[['10% OFF','#FFB703'],['Til laddoo + gajak','#fff'],['Rs 500 se upar','#fff'],['13-15 January','#FF4D6D']].forEach((p,i)=>{const k=out(seg(t,.25+i*d*.15,.3));kPill(540,600+i*160,760,120,p[1],p[0],'#1A0B2E',58,k)})}
function u23_2(t,d){tAnswer(t,d,u23_TH,"Gemini ka poster text","Makar Sankranti Special Meetha Offer!\nTil laddoo aur gajak par 10% discount.\nRs 500 se zyada ke orders par laagu.\nOffer valid sirf 13 se 15 January tak!",50)}
function u23_3(t,d){tVerdict(t,d,u23_TH,true,"9","Offer bilkul wahi, koi free gift nahi joda")}
function u23_4(t,d){tTwist(t,d,u23_TH,"NAAM KHUD JODO","Dukaan ka naam aur address poster pe nahi likha.","#FF4D6D")}
function u23_5(t,d){tTools(t,d,u23_TH,["Canva","Gemini","ChatGPT"])}
function u23_6(t,d){kSend(t,d,u23_TH,"Jo har tyohaar pe poster ke liye pareshan hota hai")}u23_6.nochip=1;
function u23_e(t){kEndTTA(t)}u23_e.nochip=1;
window.SEGS=[
 {x:"Makar Sankranti offer poster,| AI se likhwaya.| Kya usne apna discount jod diya?",sh:[[0,u23_0]]},
 {x:"Offer tha,| til laddoo aur gajak pe das percent off,| paanch sau se upar,| terah se pandrah January.",sh:[[0,u23_1]]},
 {x:"Gemini ka poster text dekho.| Chaar line.",sh:[[0,u23_2]]},
 {x:"Das percent,| paanch sau,| dates,| sab sahi.| Koi free gift nahi.| Hired.| Das mein se nau.",sh:[[0,u23_3]]},
 {x:"Par dukaan ka naam poster pe nahi likha.| Naam aur address aap khud jodo.",sh:[[0,u23_4]]},
 {x:"Is kaam ke tools.| Canva,| Gemini,| aur ChatGPT.",sh:[[0,u23_5]]},
 {x:"Us mithai wale dost ko bhejo,| jo har tyohaar pe poster se pareshan hota hai.",sh:[[0,u23_6],[1.05,u23_e]]}];
