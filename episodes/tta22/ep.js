// Tiny Team AI SEASON 2 · Job 02: WhatsApp Business catalog descriptions. Real Gemini answer: episodes/tta22/result.json.
window.WIPEC=["#0D2B1D","#25D366"];window.CHIP="S2 · JOB 02 · Catalog";window.TRANS=["diag","circle","glitch","flash"];window.TSEED=42;
const u22_TH={bg:t=>{c.fillStyle='#0D2B1D';c.fillRect(0,0,W,H);c.fillStyle='rgba(37,211,102,.07)';for(let i=0;i<6;i++){const x=90+(i%3)*330,y=1480+Math.floor(i/3)*230+Math.sin(t*2+i)*8;rr(x,y,240,190,24);c.fill()}c.strokeStyle='rgba(255,255,255,.05)';c.lineWidth=2;for(let x=-H;x<W;x+=80){c.beginPath();c.moveTo(x+(t*20)%80,0);c.lineTo(x+H+(t*20)%80,H);c.stroke()}},card:"#F0FFF5",cardInk:"#0D2B1D",ink:"#fff",acc:"#25D366",font:"Anton",big:140};
window.COVER={l:[["WHATSAPP", "#25D366"], ["CATALOG", "#fff"], ["AI SE LIKHWAYA", "#FFD23F", 110]],tag:"S2 · JOB 02",bg:["#0D2B1D",'#000'],fn:()=>u22_TH.bg(0)};
function u22_items(t){[['#2E86DE','Rs 799'],['#D62828','Rs 2,499'],['#FF7EB6','Rs 1,199']].forEach((p,i)=>{const k=out(seg(t,.3+i*.2,.3));if(k<=0)return;c.save();c.globalAlpha=k;const x=110+i*300;c.fillStyle='#F0FFF5';rr(x,1040,260,330,26);c.fill();c.fillStyle=p[0];c.beginPath();c.moveTo(x+70,1090);c.lineTo(x+190,1090);c.lineTo(x+220,1270);c.lineTo(x+40,1270);c.closePath();c.fill();c.fillStyle='#FFD23F';c.fillRect(x+40,1250,180,14);c.fillStyle='#0D2B1D';c.font='900 40px "DM Sans"';c.textAlign='center';c.fillText(p[1],x+130,1330);c.restore()})}
function u22_0(t,d){tHook(t,d,u22_TH,["3 KAPDE", "3 DESCRIPTION"],"WhatsApp catalog AI se likhwaya. Kaisa aaya?");u22_items(t)}
function u22_1(t,d){tPrompt(t,d,u22_TH,"AI ko kaam (Gemini)",["Dukaan: Meera Saree Centre","3 product, 15 shabd max","Daam bilkul wahi","Koi jhootha daava nahi"])}
function u22_2(t,d){tAnswer(t,d,u22_TH,"Gemini ka catalog text","Blue Cotton Saree - Daily wear ke liye soft aur comfortable blue cotton saree - Rs 799\nRed Silk Saree - Sundar golden border wali red silk saree, festivals aur functions ke liye - Rs 2,499\nKids Pink Lehenga - 4-6 saal ki bacchi ke liye pyara pink lehenga, party wear - Rs 1,199",40)}
function u22_3(t,d){tVerdict(t,d,u22_TH,true,"8","Teeno daam sahi, chhota aur saaf")}
function u22_4(t,d){tTwist(t,d,u22_TH,"KHUD CHECK KARO","AI ne likha \"soft aur comfortable\". Usne saree dekhi hi nahi!","#FFD23F")}
function u22_5(t,d){tTools(t,d,u22_TH,["WhatsApp Business","Gemini","ChatGPT"])}
function u22_6(t,d){kSend(t,d,u22_TH,"Jiska WhatsApp catalog abhi khaali hai")}u22_6.nochip=1;
function u22_e(t){kEndTTA(t)}u22_e.nochip=1;
window.SEGS=[
 {x:"Teen kapde,| teen description,| WhatsApp catalog ke liye.| AI se likhwaya,| toh kaisa aaya?",sh:[[0,u22_0]]},
 {x:"Kaam diya Gemini ko.| Pandrah shabd,| daam bilkul wahi,| aur koi jhootha daava nahi.",sh:[[0,u22_1]]},
 {x:"Gemini ka jawab dekho.| Teen line,| teen product.",sh:[[0,u22_2]]},
 {x:"Teeno daam bilkul sahi,| chhota aur saaf.| Hired.| Das mein se aath.",sh:[[0,u22_3]]},
 {x:"Par AI ne likha,| saree soft aur comfortable hai.| Usne saree dekhi hi nahi.| Ye khud check karo.",sh:[[0,u22_4]]},
 {x:"Is kaam ke tools.| WhatsApp Business,| Gemini,| aur ChatGPT.",sh:[[0,u22_5]]},
 {x:"Us dukaan wale dost ko bhejo,| jiska WhatsApp catalog khaali hai.",sh:[[0,u22_6],[1.05,u22_e]]}];
