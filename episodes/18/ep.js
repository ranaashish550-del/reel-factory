// Episode 18: don't trade today — five traffic lights on an empty night road turn red one by one.
window.WIPEC=['#05070D','#FF3B30'];window.CHIP='EP 18 · Aaj trade mat lo';
const RD='#FF3B30',GN='#2EE66B',YL='#FFC83D';
const REASONS=['NEEND POORI NAHI','ABHI LOSS HUA','ABHI BADA PROFIT','BADI NEWS AAJ','BORE HO RAHE HO'];
function road(t){const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#02030A');g.addColorStop(.55,'#0B1026');c.fillStyle=g;c.fillRect(0,0,W,H);c.fillStyle='#13151C';c.beginPath();c.moveTo(440,1000);c.lineTo(640,1000);c.lineTo(1080,H);c.lineTo(0,H);c.fill();c.fillStyle=YL;for(let i=0;i<8;i++){const p=((i/8)+t*.25)%1,y=1000+p*p*920,w=6+p*30,h=20+p*120;c.globalAlpha=.85;c.fillRect(540-w/2,y,w,h)}c.globalAlpha=1;const r=rng(18);for(let i=0;i<40;i++){c.fillStyle='rgba(255,255,255,'+(.2+r()*.5)+')';c.fillRect(r()*W,r()*900,2,2)}}
function light(x,y,red,s=1,k=1){if(k<=0)return;c.save();c.translate(x,y);c.scale(s*out(k),s*out(k));c.fillStyle='#2A2D35';c.fillRect(-8,90,16,260);c.fillStyle='#14161C';rr(-55,-150,110,250,24);c.fill();[[-95,RD,red],[0,YL,0],[0,GN,!red]].forEach((l,i)=>{const yy=-95+i*70;c.fillStyle=l[2]?l[1]:'#2E3038';if(l[2]){c.shadowColor=l[1];c.shadowBlur=50}c.beginPath();c.arc(0,yy,26,0,7);c.fill();c.shadowBlur=0});c.restore()}
function row(t,nRed,hi){const xs=[140,340,540,740,940];xs.forEach((x,i)=>light(x,700,i<nRed,.8,1));if(hi>=0){c.save();c.globalAlpha=1;c.restore()}}
function tl1(t,d){road(t);row(t,0,-1);kHead([['Aaj trade mat lo','#fff',100],['agar ek bhi sach hai',RD,80]],t,280);c.font='800 44px "DM Sans"';c.fillStyle='#C9CBD6';c.textAlign='center';c.globalAlpha=out(seg(t,d*.5,.3));c.fillText('5 red lights',540,1150);c.globalAlpha=1}tl1.nochip=1;
function tlN(i){return function(t,d){road(t);const turned=t>.25;row(t,i+(turned?1:0),i);kHead([['Number '+(i+1),RD,110]],t,310);kCard(540,1180,860,200,'rgba(20,6,6,.9)',RD,[[REASONS[i],'#fff',62,6]],seg(t,.35,.35));if(i==2){c.font='800 46px "DM Sans"';c.fillStyle=YL;c.textAlign='center';c.globalAlpha=out(seg(t,d*.5,.3));c.fillText('haan, ye bhi khatarnak',540,1360);c.globalAlpha=1}if(i==4){c.font='800 46px "DM Sans"';c.fillStyle=YL;c.textAlign='center';c.globalAlpha=out(seg(t,d*.5,.3));c.fillText('movie sasti padegi',540,1360);c.globalAlpha=1}}}
const tl2=tlN(0),tl3=tlN(1),tl4=tlN(2),tl5=tlN(3),tl6=tlN(4);
function tl7(t){road(t);row(t,5,-1);kHead([['Sabse mushkil trade:','#fff',96],['jo aap nahi lete',YL,100]],t,900)}
function tl8(t){road(t);light(540,700,1,1.3,1);kStamp('NO TRADE = TRADE',RD,t,540,1200,110,-.06)}
function tl9(t){road(t);row(t,5,-1);kHead([['Aaj kaunsa','#fff',100],['number sach hai?',RD,100]],t,950);kPill(540,1300,560,120,YL,'Comment karo','#1A1200',58,seg(t,.4,.4))}
function tl10(t){kEnd(t)}tl10.nochip=1;
window.SEGS=[
 {x:'r:Aaj r:trade r:mat lo.| Agar in paanch mein se,| ek bhi sach hai.',sh:[[0,tl1]]},
 {x:'Number one.| Kal raat neend poori nahi hui.',sh:[[0,tl2]]},
 {x:'Number two.| Abhi-abhi loss hua hai.',sh:[[0,tl3]]},
 {x:'Number three.| Abhi-abhi bada profit hua hai.| Haan, ye bhi khatarnak hai.',sh:[[0,tl4]]},
 {x:'Number four.| Aaj badi news aane wali hai.',sh:[[0,tl5]]},
 {x:'Number five.| Aap bore ho rahe ho.| Toh movie dekh lo,| sasti padegi.',sh:[[0,tl6]]},
 {x:'Sabse mushkil trade wo hai,| jo aap nahi lete.',sh:[[0,tl7]]},
 {x:'g:No g:trade bhi,| ek trade hai.',sh:[[0,tl8]]},
 {x:'Comment karo,| aaj kaunsa number sach hai?| Aur kal subah,| trading se pehle ye dobara dekhna.',sh:[[0,tl9],[1.05,tl10]]}];
