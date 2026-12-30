// Nifty Graph SEASON 2 · Case 01: 1929, the Great Crash. Facts: Dow peak Sep 1929 (381) to Jul 1932 (41), ~-89%; back to the 1929 peak only in Nov 1954.
window.WIPEC=["#0E1A2B","#E9C46A"];window.CHIP="S2 · CASE 01 · 1929";window.TRANS=["bars","flash","circle","glitch"];window.TSEED=21;
const TH={bg:t=>{const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0E1A2B');g.addColorStop(1,'#02060C');c.fillStyle=g;c.fillRect(0,0,W,H);c.strokeStyle='rgba(233,196,106,.10)';c.lineWidth=2;c.beginPath();for(let y=260;y<H;y+=120){c.moveTo(0,y);c.lineTo(W,y)}c.stroke();const P=[[60,520],[200,470],[330,430],[460,380],[560,360],[640,900],[760,1250],[880,1500],[1020,1580]];c.strokeStyle='rgba(214,40,40,.55)';c.lineWidth=8;c.beginPath();P.forEach((p,i)=>{const k=cl(t*1.2-i*.08);const y=p[1]+Math.sin(t+i)*4;i?c.lineTo(p[0],y):c.moveTo(p[0],y)});c.stroke();c.fillStyle='rgba(233,196,106,.06)';c.font='900 300px "Bitter"';c.textAlign='center';c.fillText('1929',540,1850)},card:"#F4E9D0",cardInk:"#0E1A2B",ink:"#fff",acc:"#E9C46A",font:"Bitter",bsz:170};
window.COVER={l:[["1929", "#E9C46A", 230], ["−89%", "#D62828", 210], ["DUNIYA KE BADE CRASH", "#F4E9D0", 80]],tag:"S2 · CASE 01",bg:["#0E1A2B",'#000'],fn:()=>TH.bg(1)};
function w21_0(t,d){mBig(t,d,TH,"SEASON 2 · CASE 01","1929","Duniya ke bade crash: America","#E9C46A")}
function w21_1(t,d){mLines(t,d,TH,"BUBBLE",["Udhaar se shares", "\"Market sirf upar jaata hai\"", "Har koi expert"])}
function w21_2(t,d){mBig(t,d,TH,"1929 → 1932","−89%","Dow Jones: peak se bottom tak","#D62828")}
function w21_3(t,d){mBig(t,d,TH,"WAPAS PEAK PAR","25 SAAL","1954 mein jaakar","#E9C46A")}
function w21_4(t,d){mBig(t,d,TH,"SABAK","UDHAAR = KHATRA","education hai, advice nahi","#fff")}
function w21_5(t,d){TH.bg(t);kAB(t,d,{q:'Aap hote toh?',a:["Sab","BECH DETE"],b:["Plan ke saath","RUKTE"],ca:"#D62828",cb:'#2BD67B'})}
function w21_e(t){kEndMGA(t)}w21_e.nochip=1;
window.SEGS=[
 {x:"Season two.| Duniya ke bade crash.| Case one.| Saal unnees sau untees,| America.",sh:[[0,w21_0]]},
 {x:"Log udhaar lekar share khareed rahe the.| Sabko laga,| market sirf upar jaata hai.",sh:[[0,w21_1]]},
 {x:"Phir October mein crash.| Teen saal mein Dow Jones| lagbhag nawasi percent gir gaya.",sh:[[0,w21_2]]},
 {x:"Aur wapas usi level par aane mein lage,| pachees saal.",sh:[[0,w21_3]]},
 {x:"Sabak.| Udhaar ke paise se market mein kabhi mat khelo.| Ye education hai,| advice nahi.",sh:[[0,w21_4]]},
 {x:"Aap hote toh?| A.| Sab bech dete.| B.| Plan ke saath rukte.| Comment karo,| aur us dost ko bhejo| jo loan lekar trading karta hai.",sh:[[0,w21_5],[1.05,w21_e]]}];
