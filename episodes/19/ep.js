// Episode 19: trading journal — hand-drawn notebook that animates itself, red pen marks.
window.WIPEC=['#FBF6E9','#D7263D'];window.CHIP='EP 19 · 20 rupaye ka sabak';
const INK='#1D3557',RP='#D7263D',PEN='#2A4D8F',HL='rgba(255,221,87,.6)';
function nbPage(){c.fillStyle='#FBF6E9';c.fillRect(0,0,W,H);c.strokeStyle='rgba(80,140,200,.35)';c.lineWidth=2;for(let y=260;y<H;y+=70){c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke()}c.strokeStyle='rgba(215,38,61,.5)';c.lineWidth=3;c.beginPath();c.moveTo(120,0);c.lineTo(120,H);c.stroke();c.fillStyle='#E9E1CC';for(let y=120;y<H;y+=160){c.beginPath();c.arc(50,y,18,0,7);c.fill()}}
function hand(s,x,y,sz,col=INK,k=1,al='left'){if(k<=0)return;c.save();c.font=`italic 700 ${sz}px Gelasio`;c.fillStyle=col;c.textAlign=al;c.textBaseline='alphabetic';const w=c.measureText(s).width,x0=al=='center'?x-w/2:x;c.beginPath();c.rect(x0-10,y-sz*1.2,(w+20)*cl(k),sz*1.6);c.clip();c.fillText(s,x,y);c.restore()}
function circ(x,y,rx,ry,k,col=RP){if(k<=0)return;c.save();c.strokeStyle=col;c.lineWidth=8;c.lineCap='round';c.beginPath();c.ellipse(x,y,rx,ry,-.05,-.3,-.3+6.6*cl(k));c.stroke();c.restore()}
function nb1(t,d){nbPage();hand('Rs 20 ki cheez',540,520,100,INK,seg(t,.1,.5),'center');hand('vs',540,700,70,RP,seg(t,.6,.2),'center');hand('hazaaron ka course',540,880,84,INK,seg(t,.8,.5),'center');if(t>d*.6){c.save();c.strokeStyle=RP;c.lineWidth=10;c.beginPath();c.moveTo(150,860);c.lineTo(lerp(150,930,io(seg(t,d*.6,.4))),850);c.stroke();c.restore()}}nb1.nochip=1;
function nb2(t){nbPage();const k=out(seg(t,.05,.4));c.save();c.translate(540,880);c.rotate(-.06);c.scale(k,k);c.fillStyle='#2A4D8F';rr(-260,-340,520,680,24);c.fill();c.fillStyle='#FBF6E9';rr(-180,-200,360,120,14);c.fill();c.fillStyle=INK;c.font='italic 700 70px Gelasio';c.textAlign='center';c.fillText('Ek copy',0,-118);c.restore()}
function nb3(t,d){nbPage();hand('Har trade ke baad:',160,360,70,INK,seg(t,.05,.4));['Kya liya?','Kyun liya?','Kya hua?','Kaisa feel hua?'].forEach((s,i)=>{hand((i+1)+'. '+s,180,560+i*170,78,i==3?RP:PEN,seg(t,.3+i*d*.2,.5))})}
function nb4(t){nbPage();['1. Kya liya?','2. Kyun liya?','3. Kya hua?'].forEach((s,i)=>hand(s,180,560+i*170,78,PEN,1));c.fillStyle=HL;c.fillRect(160,980,760,110);hand('4. Kaisa feel hua?',180,1070,78,RP,1);circ(540,1040,420,110,seg(t,.2,.6));hand('sabse important!',540,1260,64,RP,seg(t,.7,.4),'center')}
function nb5(t,d){nbPage();const flip=seg(t,0,.5);if(flip<1){c.save();c.fillStyle='#EDE5D0';c.beginPath();c.moveTo(1080,0);c.lineTo(1080-1080*out(flip),0);c.lineTo(1080-900*out(flip),H);c.lineTo(1080,H);c.fill();c.restore()}hand('30 trade baad...',160,360,70,INK,seg(t,.3,.4));hand('Loss #3  — 11:40 PM',180,560,64,PEN,seg(t,.5,.3));hand('Loss #7  — 11:15 PM',180,700,64,PEN,seg(t,.7,.3));hand('Loss #12 — gussa',180,840,64,PEN,seg(t,.9,.3));circ(700,540,190,60,seg(t,d*.5,.4));circ(700,680,190,60,seg(t,d*.55,.4));circ(560,820,140,60,seg(t,d*.6,.4))}
function nb6(t,d){nbPage();hand('Nayi strategy? Nahi.',540,420,76,INK,seg(t,.05,.4),'center');hand('Bas ek rule:',540,560,70,INK,seg(t,.4,.3),'center');const k=seg(t,d*.4,.4);if(k>0){c.save();c.globalAlpha=out(k);c.strokeStyle=RP;c.lineWidth=10;rr(140,700,800,330,30);c.stroke();c.restore();hand('Raat 11 ke baad,',540,840,80,RP,seg(t,d*.45,.4),'center');hand('phone band.',540,960,90,RP,seg(t,d*.6,.4),'center')}}
function nb7(t,d){nbPage();hand('Jo likhta hai,',540,620,90,PEN,seg(t,.1,.4),'center');hand('wo seekhta hai.',540,760,90,PEN,seg(t,.5,.4),'center');hand('Jo nahi likhta,',540,1000,80,RP,seg(t,d*.5,.4),'center');hand('wahi galti dobara.',540,1130,80,RP,seg(t,d*.65,.4),'center')}
function nb8(t){nbPage();hand('Aaj se shuru?',540,700,96,INK,seg(t,.1,.4),'center');hand('Comment: "copy"',540,900,90,RP,seg(t,.5,.4),'center');circ(540,870,380,100,seg(t,.9,.4))}
function nb9(t){kEnd(t)}nb9.nochip=1;
window.SEGS=[
 {x:'Bees rupaye ki ye cheez,| hazaaron ke course se| zyada sikha sakti hai.',sh:[[0,nb1]]},
 {x:'g:Ek g:copy.',sh:[[0,nb2]]},
 {x:'Har trade ke baad,| chaar cheez likho.| Kya liya?| Kyun liya?| Kya hua?| Aur kaisa feel ho raha tha?',sh:[[0,nb3]]},
 {x:'Aakhri wali| r:sabse r:important hai.',sh:[[0,nb4]]},
 {x:'Tees trade baad, panne palto.| Shayad dikhe,| ki aadhe loss| raat gyaarah baje ke baad hue.| Ya har bada loss,| gusse mein hua.',sh:[[0,nb5]]},
 {x:'Ab aapko nayi strategy nahi chahiye.| Bas ek rule chahiye.| Raat gyaarah ke baad,| r:phone r:band.',sh:[[0,nb6]]},
 {x:'Jo likhta hai, wo seekhta hai.| Jo nahi likhta,| wo wahi galti dobara kharidta hai.',sh:[[0,nb7]]},
 {x:'Comment mein copy likho,| agar aaj se shuru kar rahe ho.',sh:[[0,nb8],[1.05,nb9]]}];
