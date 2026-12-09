// Episode 20: 30-day zero-rupee challenge — retro pixel video game, final boss "Aap khud". (v2)
window.WIPEC=['#120A2E','#FF2BD6'];window.CHIP='EP 20 · 30 din challenge';
const MG='#FF2BD6',CY='#2BF0FF',YL='#FFE62B',GN='#3CFF6B',RD='#FF3B3B';
function rgBg(t){c.fillStyle='#0A0620';c.fillRect(0,0,W,H);c.strokeStyle='rgba(255,43,214,.35)';c.lineWidth=3;const hz=1150;for(let i=-10;i<=10;i++){c.beginPath();c.moveTo(540,hz);c.lineTo(540+i*180,H);c.stroke()}for(let k=0;k<12;k++){const p=((k/12)+t*.3)%1,y=hz+p*p*(H-hz);c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke()}const g=c.createLinearGradient(0,600,0,hz);g.addColorStop(0,'rgba(255,43,214,0)');g.addColorStop(1,'rgba(255,43,214,.25)');c.fillStyle=g;c.fillRect(0,600,W,hz-600);c.fillStyle='rgba(0,0,0,.18)';for(let y=0;y<H;y+=6)c.fillRect(0,y,W,2)}
function px(s,x,y,sz,col,k=1,al='center'){if(k<=0)return;c.save();c.globalAlpha=cl(k);c.font=`${sz}px "Archivo Black"`;c.textAlign=al;c.textBaseline='middle';c.fillStyle='#000';c.fillText(s,x+6,y+6);c.fillStyle=col;c.shadowColor=col;c.shadowBlur=20;c.fillText(s,x,y);c.restore()}
function sprite(x,y,s,col,t){const M=['..XX..','.XXXX.','XXXXXX','X.XX.X','XXXXXX','.X..X.'];c.fillStyle=col;M.forEach((r,j)=>[...r].forEach((ch,i)=>{if(ch=='X')c.fillRect(x+(i-3)*s,y+(j-3)*s+Math.sin(t*6)*s*.3,s,s)}))}
function hud(t,lvl){c.fillStyle='rgba(0,0,0,.6)';c.fillRect(0,300,W,90);px('LEVEL '+lvl+'/4',60,345,40,CY,1,'left');px('Rs 0',1020,345,40,GN,1,'right')}
function rg1(t,d){rgBg(t);px('30 DIN',540,520,130,YL,seg(t,.05,.3));px('0 RUPAYA',540,700,110,GN,seg(t,.35,.3));px('1 CHALLENGE',540,880,96,MG,seg(t,.65,.3));if(Math.floor(t*2.5)%2&&t>d*.6)px('PRESS START',540,1120,56,'#fff')}rg1.nochip=1;
function lvl(n,title,sub,col,body){return function(t,d){rgBg(t);hud(t,n);px('HAFTA '+n,540,520,90,col,seg(t,.05,.3));px(title,540,700,74,'#fff',seg(t,.3,.3));if(sub)px(sub,540,820,50,YL,seg(t,d*.5,.3));body&&body(t,d)}}
const rg2=lvl(1,'SIRF 1 PAIR','baaki sab bhool jao',CY,(t,d)=>{sprite(540,1020,22,CY,t)});
const rg3=lvl(2,'STRATEGY LIKHO','sirf 5 line',MG,(t,d)=>{for(let i=0;i<5;i++){const k=seg(t,.5+i*.15,.2);if(k>0){c.fillStyle=MG;c.globalAlpha=cl(k);c.fillRect(300,960+i*60,480*(.6+.4*((i*37)%10)/10),24);c.globalAlpha=1}}});
const rg4=lvl(3,'ROZ 1 DEMO TRADE','stop loss ke saath',GN,(t,d)=>{for(let i=0;i<7;i++){const k=seg(t,.4+i*d*.08,.2);if(k>0){c.fillStyle=GN;c.globalAlpha=cl(k);c.fillRect(170+i*110,1000,80,80);c.globalAlpha=1}}});
function rg5(t,d){rgBg(t);hud(t,4);px('FINAL BOSS',540,500,96,RD,seg(t,.05,.3));const k=seg(t,.3,.4);if(k>0){c.save();c.globalAlpha=cl(k);sprite(540,830,40,RD,t);c.restore()}px('AAP KHUD',540,1060,80,'#fff',seg(t,.5,.3));const n=Math.round(3*io(seg(t,d*.5,d*.35)));px('RULES TODE: '+n,540,1240,54,YL,seg(t,d*.45,.3))}
function rg6(t){rgBg(t);px('RULES NAHI TODE?',540,640,70,'#fff',seg(t,.05,.3));px('DISCIPLINE +1',540,860,100,GN,seg(t,.35,.3))}
function rg7(t,d){rgBg(t);px('TOD DIYE?',540,560,80,'#fff',seg(t,.05,.3));px('KOI BAAT NAHI',540,700,70,YL,seg(t,.3,.3));px('ASLI PAISA: SAFE',540,900,64,GN,seg(t,d*.4,.3));px('SABAK +1',540,1060,96,CY,seg(t,d*.6,.3))}
function rg8(t,d){rgBg(t);px('NO GUARANTEED',540,560,74,RD,seg(t,.05,.3));px('INCOME',540,660,74,RD,seg(t,.15,.3));px('PEHLE LEARNING',540,880,74,CY,seg(t,d*.45,.3));px('PHIR EARNING',540,1000,74,GN,seg(t,d*.6,.3))}
function rg9(t,d){rgBg(t);px('COMMENT:',540,620,70,'#fff',seg(t,.05,.3));px('"DAY ONE"',540,780,120,YL,seg(t,.3,.3));px('dost ko tag karo',540,980,54,MG,seg(t,d*.5,.3))}
function rg10(t){kEnd(t)}rg10.nochip=1;
window.SEGS=[
 {x:'Tees din.| Zero rupaya.| Ek challenge.',sh:[[0,rg1]]},
 {x:'Hafta one.| Sirf ek currency pair.| Baaki sab bhool jao.',sh:[[0,rg2]]},
 {x:'Hafta two.| Ek strategy likho.| Sirf paanch line mein.',sh:[[0,rg3]]},
 {x:'Hafta three.| Demo par roz ek trade.| Stop loss ke saath.',sh:[[0,rg4]]},
 {x:'Hafta four.| Apni copy kholo.| Profit mat dekho.| Dekho, kitni baar| apna hi rule toda.',sh:[[0,rg5]]},
 {x:'Rules nahi tode?| Toh aap g:discipline seekh rahe ho.',sh:[[0,rg6]]},
 {x:'Tod diye?| Koi baat nahi.| Asli paisa nahi dooba.| Sirf sabak mila.',sh:[[0,rg7]]},
 {x:'Yaad rakhna,| koi strategy r:guaranteed r:income nahi deti.| Pehle learning,| phir earning.',sh:[[0,rg8]]},
 {x:'Comment mein likho,| Day One.| Aur us dost ko tag karo,| jo aapke saath karega.',sh:[[0,rg9],[1.05,rg10]]}];
