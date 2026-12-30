// Tiny Team AI SEASON 2 · Job 01: reply to a 2-star Google review. Real Gemini answer: episodes/tta21/result.json.
window.WIPEC=["#0B2E2B","#FFB020"];window.CHIP="S2 · JOB 01 · Review reply";window.TRANS=["circle","diag","flash","glitch"];window.TSEED=33;
const TH={bg:t=>{const g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,'#0B2E2B');g.addColorStop(1,'#041312');c.fillStyle=g;c.fillRect(0,0,W,H);for(let i=0;i<5;i++){const k=Math.sin(t*1.5+i)*.5+.5;c.fillStyle=i<2?`rgba(255,176,32,${.18+.1*k})`:'rgba(255,255,255,.07)';c.font='900 120px "DM Sans"';c.textAlign='center';c.fillText('★',160+i*190,250)}c.strokeStyle='rgba(255,255,255,.05)';c.lineWidth=2;for(let y=360;y<H;y+=90){c.beginPath();c.moveTo(60,y);c.lineTo(W-60,y);c.stroke()}},card:"#FFF7E6",cardInk:"#0B2E2B",ink:"#fff",acc:"#FFB020",font:"Anton"};
window.COVER={l:[["2 STAR", "#FFB020"], ["REVIEW?", "#fff"], ["AI SE REPLY", "#FFB020", 110]],tag:"S2 · JOB 01",bg:["#0B2E2B",'#000'],fn:()=>TH.bg(0)};
function u21_0(t,d){tHook(t,d,TH,["2 STAR", "REVIEW AAYA"],"Delivery late, doodh garam. Gusse mein reply karoge?")}
function u21_1(t,d){tPrompt(t,d,TH,"AI ko kaam (Gemini)",["Dukaan: Sharma General Store", "Review: 2 star, delivery late", "Reply: Hinglish, 30 shabd", "Koi jhootha vaada nahi"])}
function u21_2(t,d){tAnswer(t,d,TH,"Gemini ka reply","Namaste, asuvidha ke liye maafi chahte hain. Kripya shop par aakar doodh badal lijiye ya refund le lijiye. Aage se behtar service ki poori koshish karenge.",50)}
function u21_3(t,d){tVerdict(t,d,TH,true,"9/10","Maafi + solution, koi jhootha vaada nahi")}
function u21_4(t,d){tTwist(t,d,TH,"AAPKA FAISLA","Refund dena hai ya nahi, ye aap decide karo. AI nahi.","#FFB020")}
function u21_5(t,d){tTools(t,d,TH,["Google Business Profile", "Gemini", "ChatGPT"])}
function u21_6(t,d){kSend(t,d,TH,"Jise reviews ka reply bhaari lagta hai")}u21_6.nochip=1;
function u21_e(t){kEndTTA(t)}u21_e.nochip=1;
window.SEGS=[
 {x:"Do star review aaya.| Delivery late,| doodh garam.| Gusse mein reply karoge?",sh:[[0,u21_0]]},
 {x:"Gussa dikhaya,| toh baaki customer bhi bhaag jaate hain.| Toh ye kaam diya AI ko.",sh:[[0,u21_1]]},
 {x:"Gemini ka jawab dekho.",sh:[[0,u21_2]]},
 {x:"Maafi maangi,| solution diya,| aur koi jhootha vaada nahi.| Hired.| Das mein se nau.",sh:[[0,u21_3]]},
 {x:"Par refund dena hai ya nahi,| ye aap decide karo,| AI nahi.",sh:[[0,u21_4]]},
 {x:"Is kaam ke tools.| Google Business Profile,| Gemini,| aur ChatGPT.",sh:[[0,u21_5]]},
 {x:"Us dukaan wale dost ko bhejo,| jise reviews ka reply karna bhaari lagta hai.",sh:[[0,u21_6],[1.05,u21_e]]}];
