# gen_mga.py: writes episodes/mga05..mga20 (Nifty Graph, series "Market Gira, Ab Kya?").
# Facts are past events only, with no stock tips; cases under investigation are written as SEBI's allegation plus the other side's denial.
import json, re
def js(s): return json.dumps(s, ensure_ascii=False)
def chunks(p): return re.sub(r'([.?!,]) ', r'\1| ', p)

# slots: Case 05 = 11 Dec 17:30, then two a day (9:00, 17:30)
SL = []
day, ev = 11, True
for i in range(16):
    SL.append(f'2026-12-{day:02d}T{"17:30" if ev else "09:00"}:00+05:30')
    if ev: day += 1
    ev = not ev

BG = {
'05': "c.fillStyle='#121212';c.fillRect(0,0,W,H);for(let i=0;i<8;i++)for(let j=0;j<8;j++){c.fillStyle=(i+j)%2?'rgba(240,217,181,.10)':'rgba(181,136,99,.10)';c.fillRect(i*135,560+j*135,135,135)}c.fillStyle='rgba(255,255,255,.12)';c.font='260px serif';c.textAlign='center';c.fillText('♚',800,1500+Math.sin(t)*10);c.fillText('♟',260,1700)",
'06': "c.fillStyle='#EDE6D6';c.fillRect(0,0,W,H);c.strokeStyle='rgba(60,40,20,.08)';c.lineWidth=2;for(let y=300;y<H;y+=64){c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke()}const f=cl(t/6);const q=c.createLinearGradient(0,H,0,H-900*f);q.addColorStop(0,'rgba(255,90,0,.55)');q.addColorStop(1,'rgba(255,90,0,0)');c.fillStyle=q;c.fillRect(0,H-900*f,W,900*f)",
'07': "c.fillStyle='#1A1410';c.fillRect(0,0,W,H);const r=rng(Math.floor(t*12));for(let i=0;i<60;i++){c.fillStyle=`rgba(255,255,255,${r()*.06})`;c.fillRect(0,r()*H,W,2)}c.fillStyle='rgba(255,230,180,.06)';c.font='900 300px Bitter';c.textAlign='center';c.fillText('1992',540,1700);c.fillStyle='rgba(255,60,60,.8)';c.font='800 30px \"DM Sans\"';c.textAlign='left';if(Math.floor(t*2)%2)c.fillText('● REC',60,140);c.fillStyle='rgba(255,255,255,.6)';c.fillText('PLAY ▶',880,140)",
'08': "c.fillStyle='#071426';c.fillRect(0,0,W,H);c.save();c.translate(540,1450);c.strokeStyle='rgba(80,160,255,.25)';c.lineWidth=3;for(let i=-3;i<=3;i++){c.beginPath();c.ellipse(0,0,420,420*Math.abs(Math.cos(i*.4+t*.5)),0,0,7);c.stroke()}for(let i=-3;i<=3;i++){c.beginPath();c.moveTo(-420,i*120);c.lineTo(420,i*120);c.stroke()}c.restore();for(let i=0;i<6;i++){const k=cl(t*1.5-i*.3);c.save();c.translate(200+i*140,1880);c.rotate(-k*1.3);c.fillStyle='rgba(255,70,70,.6)';c.fillRect(-18,-160,36,160);c.restore()}",
'09': "const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0F2A44');g.addColorStop(1,'#071522');c.fillStyle=g;c.fillRect(0,0,W,H);const pop=t>4;if(!pop){const s=1+t*.08;c.fillStyle='rgba(255,59,59,.5)';c.beginPath();c.ellipse(850,1500,120*s,150*s,0,0,7);c.fill();c.strokeStyle='rgba(255,255,255,.4)';c.beginPath();c.moveTo(850,1500+150*s);c.lineTo(850,1900);c.stroke()}else{const r=rng(9);for(let i=0;i<20;i++){c.fillStyle='rgba(255,59,59,.5)';c.fillRect(850+(r()-.5)*600,1500+(r()-.5)*500,20,8)}}",
'10': "c.fillStyle='#173B2E';c.fillRect(0,0,W,H);c.strokeStyle='#6B4B2A';c.lineWidth=30;c.strokeRect(15,15,W-30,H-30);const r=rng(10);c.fillStyle='rgba(255,255,255,.05)';for(let i=0;i<300;i++)c.fillRect(r()*W,r()*H,40*r(),3);c.fillStyle='rgba(255,255,255,.25)';c.font='italic 900 44px Bitter';c.textAlign='left';c.fillText('Education ≠ Advice',80,1800)",
'11': "const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#FF8FAB');g.addColorStop(1,'#3A0CA3');c.fillStyle=g;c.fillRect(0,0,W,H);c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=10;c.beginPath();for(let x=0;x<=W;x+=10){const y=1500+Math.sin(x*.012+t*2)*220;x?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();const cx=(t*200)%W,cy=1500+Math.sin(cx*.012+t*2)*220;c.fillStyle='#FFC21A';c.fillRect(cx-40,cy-50,80,40)",
'12': "c.fillStyle='#0B1D2A';c.fillRect(0,0,W,H);c.save();c.translate(540,1500);const a=Math.sin(t*1.5)*.12;c.fillStyle='rgba(255,255,255,.25)';c.fillRect(-10,-300,20,300);c.rotate(a);c.fillRect(-380,-310,760,14);c.beginPath();c.arc(-360,-200,90,0,Math.PI);c.fill();c.beginPath();c.arc(360,-200,90,0,Math.PI);c.fill();c.restore()",
'13': "c.fillStyle='#1C1C1C';c.fillRect(0,0,W,H);const k=io(cl(t/2));c.fillStyle='#8A8F98';c.fillRect(0,0,540*k,H);c.fillRect(W-540*k,0,540*k,H);c.strokeStyle='#555';c.lineWidth=6;c.beginPath();c.moveTo(540,0);c.lineTo(540,H*k);c.stroke();c.fillStyle='rgba(255,59,59,.7)';c.font='900 60px \"DM Sans\"';c.textAlign='center';c.fillText('▼ LOWER CIRCUIT',540,200)",
'14': "const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1B0B3B');g.addColorStop(1,'#000');c.fillStyle=g;c.fillRect(0,0,W,H);const r=rng(14);for(let i=0;i<14;i++){const x=r()*W,sp=40+r()*80,y=H-((t*sp+r()*H)%H),rad=30+r()*70;c.strokeStyle='rgba(180,220,255,.35)';c.lineWidth=3;c.beginPath();c.arc(x,y,rad,0,7);c.stroke();c.fillStyle='rgba(255,255,255,.15)';c.beginPath();c.arc(x-rad*.3,y-rad*.3,rad*.2,0,7);c.fill()}",
'15': "c.fillStyle='#2B2B2B';c.fillRect(0,0,W,H);for(let i=0;i<4;i++){c.fillStyle=`rgba(255,255,255,${.04+i*.02})`;rr(60+i*30,1450+i*40,600,90,10);c.fill();c.fillStyle='rgba(255,255,255,.3)';c.font='800 28px \"DM Sans\"';c.textAlign='left';c.fillText(['Layer: Profit +500%','Layer: Fake balance','Layer: Blur','Background'][i],90+i*30,1505+i*40)}",
'16': "c.fillStyle='#A7C957';c.fillRect(0,0,W,H);c.fillStyle='#6A994E';c.fillRect(0,1500,W,420);for(let i=0;i<9;i++){const x=((i*160+t*260)%(W+200))-100,y=1650+(i%3)*70;c.fillStyle='#F2F2F2';c.beginPath();c.ellipse(x,y,60,40,0,0,7);c.fill();c.fillStyle='#333';c.beginPath();c.arc(x+55,y-15,18,0,7);c.fill()}",
'17': "c.fillStyle='#E9ECEF';c.fillRect(0,0,W,H);for(let i=0;i<12;i++)for(let j=0;j<20;j++){c.strokeStyle='rgba(0,0,0,.05)';c.strokeRect(i*90,j*96,90,96)}const y=(t*500)%2200-200;c.save();c.translate(860,y);c.rotate(.5);c.fillStyle='#ADB5BD';c.beginPath();c.moveTo(0,0);c.lineTo(30,-260);c.lineTo(60,0);c.closePath();c.fill();c.fillStyle='#343A40';c.fillRect(5,0,50,130);c.restore()",
'18': "c.fillStyle='#0D0D0D';c.fillRect(0,0,W,H);const q=c.createRadialGradient(540,300,20,540,600,900);q.addColorStop(0,'rgba(255,255,200,.18)');q.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=q;c.fillRect(0,0,W,H);c.fillStyle='rgba(120,120,120,.2)';for(let i=0;i<7;i++){c.beginPath();c.arc(120+i*140,1800,60,Math.PI,0);c.fill();c.fillRect(60+i*140,1800,120,120)}c.save();c.translate(860,1450);c.rotate(Math.sin(t*4)*.4-.4);c.fillStyle='rgba(160,110,60,.6)';c.fillRect(-15,0,30,200);c.fillRect(-60,-40,120,60);c.restore()",
'19': "c.fillStyle='#062925';c.fillRect(0,0,W,H);c.strokeStyle='rgba(43,214,123,.4)';c.lineWidth=8;c.beginPath();for(let i=0;i<=40;i++){const x=80+i*23,y=1600-Math.sin(i*.9+t*4)*60*(1-i/50)-i*8;i?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();c.fillStyle='rgba(255,255,255,.2)';c.font='800 30px \"DM Sans\"';c.textAlign='left';['2020','2024','2025'].forEach((s,i)=>c.fillText(s,120+i*320,1840))",
'20': "c.fillStyle='#3E2C1C';c.fillRect(0,0,W,H);const r=rng(20);const P=[];for(let i=0;i<8;i++)P.push([120+r()*840,300+r()*1500]);c.strokeStyle='rgba(220,40,40,.7)';c.lineWidth=4;c.beginPath();P.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke();P.forEach((p,i)=>{c.save();c.translate(p[0],p[1]);c.rotate((r()-.5)*.3);c.fillStyle='rgba(245,235,215,.25)';c.fillRect(-70,-50,140,100);c.restore();c.fillStyle='#D62828';c.beginPath();c.arc(p[0],p[1]-50,10,0,7);c.fill()})",
}
TH = {
'05': ('#1F1F1F','#fff','#fff','#F0D9B5','Anton',['diag','fade','glitch']),
'06': ('#FFFDF7','#2B1D0E','#2B1D0E','#C1121F','Bitter',['flash','up','fade']),
'07': ('#2A211A','#FFE8C2','#FFE8C2','#FF9F1C','Bitter',['glitch','bars','fade']),
'08': ('#0E2442','#fff','#fff','#4CC9F0','Anton',['circle','left','diag']),
'09': ('#123456','#fff','#fff','#FF3B3B','Anton',['flash','glitch','up']),
'10': ('#1F4D3C','#F1FAEE','#F1FAEE','#FFD166','Bitter',['fade','left','bars']),
'11': ('#fff','#3A0CA3','#fff','#FFC21A','Anton',['diag','circle','up']),
'12': ('#132F44','#fff','#fff','#90E0EF','Anton',['left','fade','glitch']),
'13': ('#2B2B2B','#fff','#fff','#FF3B3B','Anton',['bars','flash','left']),
'14': ('#24104F','#fff','#fff','#B8E0FF','Anton',['circle','fade','diag']),
'15': ('#3A3A3A','#fff','#fff','#FF5DA2','Anton',['glitch','left','flash']),
'16': ('#fff','#1B4332','#1B4332','#BC4749','Bitter',['up','diag','bars']),
'17': ('#fff','#212529','#212529','#E63946','Bitter',['flash','bars','left']),
'18': ('#1A1A1A','#fff','#fff','#FFD60A','Anton',['fade','circle','glitch']),
'19': ('#0B3D36','#fff','#fff','#2BD67B','Anton',['up','circle','diag']),
'20': ('#F5EBD7','#3E2C1C','#fff','#FFB703','Bitter',['flash','glitch','circle','bars']),
}
C = {}
def case(n, chip, cover, title, paras, scenes, ab, nxt, caption):
    C[n] = dict(chip=chip, cover=cover, title=title, paras=paras, scenes=scenes, ab=ab, nxt=nxt, caption=caption)

DIS = 'Education only. Past market data. No stock tips or buy/sell calls. Not investment advice.'
TAG = '#stockmarketindia #sharemarket #niftygraph #marketgiraabkya'

case('05','CASE 05 · Doosri taraf kaun?',[['DOOSRI','#fff'],['TARAF','#fff'],['KAUN THA?','#F0D9B5',150]],
 'Aap Options Khel Rahe The. Doosri Taraf Kaun Tha? #shorts',
 ['Pichhle case ka sawaal tha, paisa gaya kahan? Aaj ka case iska ek jawab ho sakta hai.',
  'July, do hazaar pachchees. SEBI ne ek badi videshi trading company, Jane Street, par interim order diya.',
  'SEBI ka aarop. Expiry ke din, Bank Nifty ko apni marzi se upar neeche karna, aur options mein faayda uthana.',
  'SEBI ne chaar hazaar aath sau taintalees crore rupaye impound kiye. Company ne aaropon ko maana nahi.',
  'Sochiye. Jab aap chhote options khel rahe the, doosri taraf kaun baitha tha?',
  'Aap hote toh? A. Phir bhi expiry wale din khelte. B. Ab se door rehte.',
  'Comment karo. Agla case. Ek chitthi, jisne ek company ko ek din mein gira diya.'],
 [('big','JULY 2025 · SEBI INTERIM ORDER','₹4,843 CR','impound kiye',None),
  ('lines','SEBI KA AAROP',['Expiry ka din','Bank Nifty upar-neeche','Options mein faayda']),
  ('big','COMPANY KA JAWAB','DENIED','Jane Street ne aarop nahi maane','#fff'),
  ('big','PICHHLE CASE KA SAWAAL','₹ GAYA KAHAN?','doosri taraf kaun?',None)],
 ('Phir bhi expiry','KHELTE',"Ab se",'DOOR RAHO'),('AGLA CASE','Ek chitthi, ek din, company dhadaam'),
 'Pichhle case ka sawaal: 93% F&O traders ka paisa gaya kahan? 🤔\n\nJuly 2025: SEBI ne Jane Street par interim order diya. SEBI ka aarop: expiry ke din Bank Nifty ko upar-neeche karke options mein faayda. ₹4,843 crore impound. Company ne aarop nahi maane.\n\nAap hote toh?\nA: Phir bhi expiry wale din khelte\nB: Ab se door rehte\n\nComment karo 👇\n\nSEBI ka aarop hai, final faisla nahi. '+DIS+'\n\n#janestreet #banknifty #sebi '+TAG)

case('06','CASE 06 · Ek chitthi',[['EK CHITTHI','#C1121F'],['−78%','#2B1D0E',230],['EK DIN MEIN','#C1121F',120]],
 'Ek Chitthi Aur Share 78% Gira: Satyam Ki Kahani #shorts',
 ['Pichhle case ka jawab. Expiry wale options, sabse risky games mein se ek hain. Doosri taraf aksar badi machines hoti hain.',
  'Aaj ka case. Saat January, do hazaar nau. India ki ek badi IT company, Satyam.',
  'Shareholders ko lagta tha, sab badhiya chal raha hai. Phir chairman ki ek chitthi aayi.',
  'Chitthi mein maana gaya, saalon se accounts mein jhoothe profit dikhaye gaye the.',
  'Usi din share lagbhag atthattar percent gir gaya. Ek din mein.',
  'Aap Satyam ke shareholder hote? A. Sasta hai, aur khareedte. B. Turant nikal jaate.',
  'Comment karo. Agla case, India ka Big Bull.'],
 [('big','7 JANUARY 2009','SATYAM','India ki badi IT company',None),
  ('lines','EK CHITTHI',['Chairman ka confession','Saalon ke jhoothe profit','Accounts mein gadbad']),
  ('big','SHARE · EK DIN MEIN','−78%','lagbhag',None),
  ('big','PICHHLE CASE KA JAWAB','RISKY','expiry options, doosri taraf machines','#fff')],
 ('Sasta hai,','AUR KHAREEDO','Turant','NIKLO'),('AGLA CASE','India ka Big Bull'),
 'Pichhle case ka jawab: expiry wale options sabse risky, doosri taraf aksar badi machines.\n\nAaj ka case: 7 January 2009 ✉️ Satyam ke chairman ki chitthi: saalon se accounts mein jhoothe profit. Usi din share lagbhag 78% gira.\n\nAap shareholder hote?\nA: Sasta hai, aur khareedte\nB: Turant nikal jaate\n\nComment karo 👇\n\n'+DIS+'\n\n#satyam #scam '+TAG)

case('07','CASE 07 · Big Bull',[['1992','#FF9F1C',230],['BIG BULL','#FFE8C2']],
 '1992 Ka Big Bull: Jab Sab Ek Aadmi Ke Peeche Bhaage #shorts',
 ['Pichhle case ka jawab. Jo sasta hai soch kar Satyam mein ghuse, unhone dekha share aur neeche gaya. Girta share hamesha sasta nahi hota.',
  'Aaj ka case. Unees sau baanve. Ek naam, poore desh mein mashhoor. Harshad Mehta.',
  'Unke chune shares tezi se bhaagte. Log unhe Big Bull kehne lage.',
  'Phir khulasa hua. Bank system ke paise se market chalaya ja raha tha.',
  'Scam saamne aate hi, market bura gira. Hazaaron chhote investors fas gaye.',
  'Aap us time hote? A. Big Bull ke shares khareedte. B. Hype se door rehte.',
  'Comment karo. Agla case. Jab poori duniya ek saath giri.'],
 [('big','1992','BIG BULL','sabke munh par ek naam',None),
  ('lines','KHULASA',['Bank system ka paisa','Shares upar dhakele','Phir scam bahar']),
  ('big','SCAM KE BAAD','CRASH','hazaaron chhote investors fase',None),
  ('big','PICHHLE CASE KA JAWAB','SASTA ≠ ACHHA','girta share hamesha sasta nahi','#fff')],
 ('Big Bull ke','SHARES LO','Hype se','DOOR RAHO'),('AGLA CASE','Jab poori duniya ek saath giri'),
 'Pichhle case ka jawab: girta share hamesha sasta nahi hota.\n\nAaj ka case: 1992 📼 Harshad Mehta, Big Bull. Unke shares bhaagte, sab peeche. Phir khulasa: bank system ke paise se market chalaya ja raha tha. Scam ke baad market bura gira.\n\nAap hote toh?\nA: Big Bull ke shares khareedte\nB: Hype se door rehte\n\nComment karo 👇\n\n'+DIS+'\n\n#harshadmehta #scam1992 '+TAG)

case('08','CASE 08 · Duniya giri',[['DUNIYA','#4CC9F0'],['GIRI','#fff'],['INDIA BHI','#4CC9F0',140]],
 '7 April 2025: Duniya Giri, India Bhi. Aap Kya Karte? #shorts',
 ['Pichhle case ka jawab. Jab har koi ek hi aadmi ke peeche bhaagta hai, wahi sabse bada khatra hota hai.',
  'Aaj ka case. Saat April, do hazaar pachchees. Duniya bhar mein recession ka darr. Global markets gire.',
  'India mein bhi ek din mein, investors ke lagbhag solah lakh crore rupaye saaf.',
  'Phone par notification. Portfolio laal. Group mein panic.',
  'Aap hote toh? A. Har ghante portfolio check karte. B. App band karke so jaate.',
  'Comment karo. Agla case. Telegram ka jackpot.'],
 [('big','7 APRIL 2025','🌍 ↓','duniya bhar mein recession ka darr',None),
  ('big','INDIA · EK DIN MEIN','~₹16 LAKH CR','investors ka paisa saaf',None),
  ('lines','PHONE PAR',['🔴 Portfolio laal','🔔 Notification','😱 Group mein panic']),
  ('big','PICHHLE CASE KA JAWAB','HYPE = KHATRA','sab ek ke peeche','#fff')],
 ('Har ghante','CHECK KARO','App band,','SO JAAO'),('AGLA CASE','Telegram ka jackpot'),
 'Pichhle case ka jawab: jab sab ek ke peeche bhaagein, wahi sabse bada khatra.\n\nAaj ka case: 7 April 2025 🌍 Duniya bhar mein recession ka darr. India mein ek din mein lagbhag ₹16 lakh crore saaf.\n\nAap hote toh?\nA: Har ghante portfolio check karte\nB: App band karke so jaate\n\nComment karo 👇\n\n'+DIS+'\n\n#marketcrash #sensex '+TAG)

case('09','CASE 09 · Telegram jackpot',[['TELEGRAM','#fff'],['JACKPOT','#FF3B3B',200],['KISKA?','#fff',140]],
 'Telegram Ka "Kal Double" Message: Asli Khel Kya Hai? #shorts',
 ['Pichhle case ka jawab. Har ghante portfolio dekhne se market nahi badalta. Sirf aapka BP badhta hai.',
  'Aaj ka case. Ek pattern, jo baar baar hota hai. Telegram par message. Kal ye share double hoga. Sirf VIP members ke liye.',
  'Hazaaron log ek saath khareedte hain. Share upar jaata hai.',
  'Aur jinhone pehle se khareeda tha, wo chupchaap bech ke nikal jaate hain. Isse kehte hain pump and dump.',
  'Aap hote toh? A. Ek chhota sa try karte. B. Group hi chhod dete.',
  'Comment karo. Agla case. Jab education hi advice ban gayi.'],
 [('lines','VIP GROUP 🔥',['"Kal ye share DOUBLE"','"Sirf VIP ke liye"','"Jaldi karo!!!"']),
  ('big','HAZAARON LOG','↑ PUMP','sab ek saath khareedte hain',None),
  ('big','PEHLE WALE','↓ DUMP','chupchaap bech ke bahar','#fff'),
  ('big','PICHHLE CASE KA JAWAB','BP ↑','market nahi badalta','#fff')],
 ('Chhota sa','TRY KARO','Group hi','CHHODO'),('AGLA CASE','Jab education hi advice ban gayi'),
 'Pichhle case ka jawab: har ghante portfolio dekhne se market nahi, BP badhta hai 😅\n\nAaj ka case: Telegram par "kal ye share double hoga" 📲 Hazaaron log khareedte, share upar. Pehle wale chupchaap bech ke bahar. Isse kehte hain pump and dump.\n\nAap hote toh?\nA: Ek chhota sa try karte\nB: Group hi chhod dete\n\nComment karo 👇\n\n'+DIS+'\n\n#pumpanddump #telegram #scamalert '+TAG)

case('10','CASE 10 · Classroom ya desk?',[['CLASSROOM','#FFD166'],['YA','#F1FAEE'],['TRADING DESK?','#FFD166',140]],
 'Education Ke Naam Par Advice? ₹546 Crore Ka SEBI Order #shorts',
 ['Pichhle case ka jawab. Jackpot wale group mein, jackpot aksar group chalane wale ka hota hai.',
  'Aaj ka case. December, do hazaar pachchees. SEBI ne ek mashhoor trading academy par interim order diya.',
  'SEBI ka aarop. Education ke naam par, bina registration investment advice. Target, stop loss, sab WhatsApp groups aur live sessions mein.',
  'SEBI ne paanch sau chhiyaalis crore rupaye impound kiye. Academy ne kaha, hum advice nahi dete.',
  'Yaad rakho. Course join karne se pehle, SEBI ki website par registration check karna, do minute ka kaam hai.',
  'Aap hote toh? A. Pehle registration check karte. B. Reviews dekh kar join kar lete.',
  'Comment karo. Agla case. Budget wale din ka roller coaster.'],
 [('big','DEC 2025 · SEBI INTERIM ORDER','₹546 CR','impound kiye',None),
  ('lines','SEBI KA AAROP',['Target + stop loss','WhatsApp groups','Live sessions']),
  ('big','ACADEMY KA JAWAB','"NO ADVICE"','academy ne aarop nahi maane','#fff'),
  ('big','PICHHLE CASE KA JAWAB','JACKPOT = ADMIN','group chalane wale ka','#fff')],
 ('Pehle registration','CHECK','Reviews dekh kar','JOIN'),('AGLA CASE','Budget day ka roller coaster'),
 'Pichhle case ka jawab: jackpot group mein jackpot aksar admin ka hota hai.\n\nAaj ka case: Dec 2025 🏫 SEBI ne ek mashhoor trading academy par interim order diya, ₹546 crore impound. SEBI ka aarop: education ke naam par bina registration advice (target, stop loss, WhatsApp groups). Academy ne aarop nahi maane.\n\nAap hote toh?\nA: Pehle SEBI registration check karte\nB: Reviews dekh kar join kar lete\n\nComment karo 👇\n\nInterim order hai, final faisla nahi. '+DIS+'\n\n#sebi #finfluencer '+TAG)

case('11','CASE 11 · Budget day',[['BUDGET','#FFC21A'],['DAY','#fff'],['ROLLER COASTER','#FFC21A',120]],
 'Budget Day Par Har Line Pe Trade? Asli Kamai Kiski? #shorts',
 ['Pichhle case ka jawab. Course join karne se pehle, registration number check karna do minute ka kaam hai.',
  'Aaj ka case. Budget ka din. Finance Minister bolna shuru karti hain.',
  'Ek line par market upar. Agli line par neeche. Do ghante mein, kai baar palti.',
  'Kuch log har announcement par trade karte hain. Upar khareeda, neeche becha. Phir ulta.',
  'Shaam tak, market wahin ka wahin. Par unka paisa, charges aur loss mein gaya.',
  'Aap hote toh? A. Budget speech ke saath trade karte. B. Speech sunte, trade nahi karte.',
  'Comment karo. Agla case. Achhe result, phir bhi share dhadaam.'],
 [('big','BUDGET DAY','↑↓↑↓','ek line upar, agli line neeche',None),
  ('lines','HAR LINE PAR TRADE',['Upar: khareedo','Neeche: becho','Phir ulta...']),
  ('big','SHAAM TAK','SAME','market wahin, paisa charges mein','#fff'),
  ('big','PICHHLE CASE KA JAWAB','2 MINUTE','SEBI registration check','#fff')],
 ('Speech ke saath','TRADE','Sirf','SUNO'),('AGLA CASE','Achhe result, share dhadaam'),
 'Pichhle case ka jawab: course se pehle SEBI registration check, sirf 2 minute.\n\nAaj ka case: Budget day 🎢 Har line par market upar-neeche. Log har announcement par trade karte. Shaam tak market wahin, par paisa charges aur loss mein.\n\nAap hote toh?\nA: Speech ke saath trade karte\nB: Speech sunte, trade nahi karte\n\nComment karo 👇\n\n'+DIS+'\n\n#budget '+TAG)

case('12','CASE 12 · Result achha, share gira',[['PROFIT ↑','#2BD67B'],['SHARE ↓','#FF3B3B'],['KYUN?','#fff',150]],
 'Result Achha Aaya, Phir Bhi Share Gira. Kyun? #shorts',
 ['Pichhle case ka jawab. Budget wale din, sabse zyada kamaata hai broker. Har trade par charges.',
  'Aaj ka case. Ek company ke result aaye. Profit badha. Headline badhiya.',
  'Agli subah share khula, aur girta gaya.',
  'Kyun? Kyunki market ne usse bhi bada profit expect kiya tha. Share ka price, aaj ke number par nahi, kal ki umeed par chalta hai.',
  'Aap hote toh? A. Headline padh kar subah khareedte. B. Pehle dekhte, market kya expect kar raha tha.',
  'Comment karo. Agla case. Jab bechna chaho, par koi khareedne wala hi na ho.'],
 [('big','RESULT DAY','PROFIT ↑','headline badhiya','#2BD67B'),
  ('big','AGLI SUBAH','SHARE ↓','girta hi gaya','#FF3B3B'),
  ('lines','KYUN?',['Umeed: bahut zyada','Result: thoda kam','Price = kal ki umeed']),
  ('big','PICHHLE CASE KA JAWAB','BROKER','har trade par charges','#fff')],
 ('Headline padh kar','KHAREEDO','Pehle umeed','DEKHO'),('AGLA CASE','Bechna chaho, khareedne wala nahi'),
 'Pichhle case ka jawab: budget day par sabse zyada broker kamaata hai.\n\nAaj ka case: result achha, profit badha... phir bhi share gira ⚖️ Kyunki market ne usse bhi zyada umeed rakhi thi. Price kal ki umeed par chalta hai.\n\nAap hote toh?\nA: Headline padh kar khareedte\nB: Pehle dekhte market kya expect kar raha tha\n\nComment karo 👇\n\nExample for education. '+DIS+'\n\n#results '+TAG)

case('13','CASE 13 · Lower circuit',[['LOWER','#FF3B3B'],['CIRCUIT','#fff'],['PHAS GAYE?','#FF3B3B',140]],
 'Lower Circuit: Bechna Chaho Par Koi Khareedne Wala Nahi #shorts',
 ['Pichhle case ka jawab. Achhi news ka matlab share upar jaana nahi hota. Umeed se kam, toh gir bhi sakta hai.',
  'Aaj ka case. Ek share din mein lower circuit tak gir gaya.',
  'Aap bechna chahte ho. Sell button dabate ho. Order pending.',
  'Kyunki lower circuit par, bechne wale hazaaron hain, khareedne wala koi nahi. Agli subah phir gap down.',
  'Aap hote toh? A. Subah sabse pehle bechne ki koshish. B. Pehle samajhte, gira kyun.',
  'Comment karo. Agla case. India ka doosra bull.'],
 [('big','LOWER CIRCUIT','🔒','share din ki limit tak gira',None),
  ('lines','AAPKA ORDER',['SELL ✋','Status: PENDING','Pending... pending...']),
  ('big','BECHNE WALE vs KHAREEDNE WALE','1000 : 0','agli subah phir gap down','#fff'),
  ('big','PICHHLE CASE KA JAWAB','UMEED > RESULT','toh share gir sakta hai','#fff')],
 ('Subah sabse','PEHLE BECHO','Pehle samjho','KYUN GIRA'),('AGLA CASE','India ka doosra bull'),
 'Pichhle case ka jawab: umeed se kam result = share gir sakta hai.\n\nAaj ka case: lower circuit 🔒 Aap bechna chahte ho, order pending. Bechne wale hazaaron, khareedne wala koi nahi. Agli subah phir gap down.\n\nAap hote toh?\nA: Subah sabse pehle bechne ki koshish\nB: Pehle samajhte, gira kyun\n\nComment karo 👇\n\nExample for education. '+DIS+'\n\n#lowercircuit '+TAG)

case('14','CASE 14 · Doosra bull',[['K-10','#B8E0FF',230],['BUBBLE','#fff']],
 '2001 Ka K-10 Bubble: Jab Share Bina Wajah Bhaage #shorts',
 ['Pichhle case ka jawab. Panic mein bechna, aur samajh kar bechna, dono alag hain. Pehle wajah samjho.',
  'Aaj ka case. Do hazaar ek. Harshad Mehta ke baad, ek aur naam. Ketan Parekh.',
  'Kuch chune hue shares, bahut tezi se upar. Unhe log K ten stocks kehne lage.',
  'Phir khulasa hua. Prices ko jaan boojh kar upar dhakela ja raha tha. Bubble phoota. Wahi shares, bahut neeche aa gaye.',
  'Aap hote toh? A. Jo share bhaag raha hai, usme kood jaate. B. Pehle poochte, ye kyun bhaag raha hai.',
  'Comment karo. Agla case. Ek lakh se ek crore wala screenshot.'],
 [('big','2001','K-10','kuch chune hue shares, rocket',None),
  ('lines','KHULASA',['Price jaan boojh kar upar','Bubble phoota','Shares bahut neeche']),
  ('big','BUBBLE','POP 💥','wahi shares, bahut neeche','#fff'),
  ('big','PICHHLE CASE KA JAWAB','PANIC ≠ PLAN','pehle wajah samjho','#fff')],
 ('Bhaagte share mein','KOODO','Pehle poocho','KYUN?'),('AGLA CASE','₹1 lakh se ₹1 crore ka screenshot'),
 'Pichhle case ka jawab: panic mein bechna aur samajh kar bechna, alag hain.\n\nAaj ka case: 2001 🫧 Ketan Parekh aur K-10 stocks. Shares tezi se upar, phir khulasa: price jaan boojh kar upar dhakele gaye. Bubble phoota.\n\nAap hote toh?\nA: Jo share bhaag raha hai usme kood jaate\nB: Pehle poochte, ye kyun bhaag raha hai\n\nComment karo 👇\n\n'+DIS+'\n\n#ketanparekh #bubble '+TAG)

case('15','CASE 15 · Screenshot ka sach',[['₹1 LAKH','#fff'],['→ ₹1 CRORE?','#FF5DA2',170]],
 '₹1 Lakh Se ₹1 Crore Wala Screenshot: Sach Kya Hai? #shorts',
 ['Pichhle case ka jawab. Jab share bina wajah bhaagta hai, aksar koi use bhaga raha hota hai.',
  'Aaj ka case. Instagram par screenshot. Ek lakh se ek crore, sirf chhe mahine mein. Neeche link. Mera course join karo.',
  'Sawaal. Agar sach mein itna kamaate, toh course kyun bechte?',
  'Screenshot edit karna, do minute ka kaam hai. Loss wale screenshot, koi nahi dikhata.',
  'Aap hote toh? A. Link par click karte. B. Account report karte.',
  'Comment karo. Agla case. Wo din jab sabne ek saath becha.'],
 [('big','INSTAGRAM POST','₹1L → ₹1CR','"sirf 6 mahine mein!"',None),
  ('big','SAWAAL','COURSE KYUN?','itna kamaate toh course kyun bechte','#fff'),
  ('lines','SACH',['Edit: 2 minute','Loss screenshot: kabhi nahi','Link = bikri']),
  ('big','PICHHLE CASE KA JAWAB','KOI BHAGA RAHA','bina wajah share nahi bhaagta','#fff')],
 ('Link par','CLICK','Account','REPORT'),('AGLA CASE','Jab sabne ek saath becha'),
 'Pichhle case ka jawab: bina wajah bhaagta share, aksar koi bhaga raha hota hai.\n\nAaj ka case: "₹1 lakh se ₹1 crore, 6 mahine mein" 📸 Itna kamaate toh course kyun bechte? Screenshot edit karna 2 minute ka kaam. Loss wale koi nahi dikhata.\n\nAap hote toh?\nA: Link par click karte\nB: Account report karte\n\nComment karo 👇\n\n'+DIS+'\n\n#scamalert #finfluencer '+TAG)

case('16','CASE 16 · Bhed chaal',[['BHED','#BC4749'],['CHAAL','#1B4332'],['🐑🐑🐑','#1B4332',150]],
 'Sab Bech Rahe The, Aapne Bhi Becha? Bhed Chaal Ka Sach #shorts',
 ['Pichhle case ka jawab. Profit ka screenshot dikhane wale bahut hain. Poori trading history dikhane wale, bahut kam.',
  'Aaj ka case. Market do din se gir raha hai. News channel par laal rang.',
  'Office mein sab ek hi baat. Main toh nikal gaya. Tu bhi nikal ja. Aap bina soche, sabke saath bech dete ho.',
  'Aur jab sab bech chuke hote hain, tabhi aksar market palat jaata hai.',
  'Aap hote toh? A. Sabke saath nikal jaate. B. Apna plan follow karte.',
  'Comment karo. Agla case. Girte share ko pakadne ka khel.'],
 [('big','2 DIN SE','🔴🔴','news channel par laal rang',None),
  ('lines','OFFICE MEIN',['"Main toh nikal gaya"','"Tu bhi nikal ja"','Aapne bhi becha']),
  ('big','JAB SAB BECH CHUKE','↺','aksar tabhi market palat jaata hai','#1B4332'),
  ('big','PICHHLE CASE KA JAWAB','HISTORY DIKHAO','sirf profit nahi','#BC4749')],
 ('Sabke saath','NIKLO','Apna','PLAN'),('AGLA CASE','Girti chhuri pakadne ka khel'),
 'Pichhle case ka jawab: profit screenshot sab dikhate, poori history koi nahi.\n\nAaj ka case: bhed chaal 🐑 Market 2 din se gir raha, office mein sab "nikal ja". Aap bhi bech dete ho... aur aksar tabhi market palat jaata hai.\n\nAap hote toh?\nA: Sabke saath nikal jaate\nB: Apna plan follow karte\n\nComment karo 👇\n\n'+DIS+'\n\n#tradingpsychology '+TAG)

case('17','CASE 17 · Girti chhuri',[['GIRTI','#E63946'],['CHHURI','#212529'],['MAT PAKDO','#E63946',140]],
 '₹1000 Ka Share ₹100 Mein "Sasta"? Girti Chhuri Ka Sach #shorts',
 ['Pichhle case ka jawab. Bhed chaal mein sabse aage chalne wala, aksar sabse pehle girta hai.',
  'Aaj ka case. Ek share hazaar rupaye ka tha. Aaj sau ka hai. Sab bol rahe hain, kitna sasta!',
  'Aap khareedte ho. Kal pachaas. Phir aur khareedte ho, average karne ke liye. Kuch hafton baad, bees.',
  'Satyam yaad hai? Market mein kehte hain, girti chhuri mat pakdo. Haath kat jaata hai.',
  'Aap hote toh? A. Average karte rehte. B. Pehle dekhte, company mein problem kya hai.',
  'Comment karo. Agla case. IPO ka grey market.'],
 [('big','EXAMPLE SHARE','₹1000 → ₹100','"kitna sasta!"',None),
  ('lines','AVERAGE KA JAAL',['₹100: khareeda','₹50: aur khareeda','₹20: ...']),
  ('big','YAAD HAI?','SATYAM','girti chhuri, haath kat jaata hai','#212529'),
  ('big','PICHHLE CASE KA JAWAB','AAGE = KHATRA','bhed chaal mein sabse aage','#E63946')],
 ('Average','KARTE RAHO','Pehle problem','DEKHO'),('AGLA CASE','IPO ka grey market'),
 'Pichhle case ka jawab: bhed chaal mein sabse aage wala aksar sabse pehle girta hai.\n\nAaj ka case: ₹1000 ka share ₹100 mein, "kitna sasta!" 🔪 ₹50 par aur khareeda, ₹20... Satyam yaad hai? Girti chhuri mat pakdo.\n\nAap hote toh?\nA: Average karte rehte\nB: Pehle dekhte company mein problem kya hai\n\nComment karo 👇\n\nExample for education. '+DIS+'\n\n#averaging '+TAG)

case('18','CASE 18 · GMP ka khel',[['GMP','#FFD60A',260],['KA KHEL','#fff']],
 'IPO GMP Dekh Ke Apply Karte Ho? Paytm Ki Kahani Yaad Karo #shorts',
 ['Pichhle case ka jawab. Price ka girna aur value ka girna, alag cheez hai. Pehle wajah dhundho.',
  'Aaj ka case. Naya IPO aane wala hai. Har jagah ek hi number. GMP. Grey market premium.',
  'Matlab, listing se pehle log kitna extra dene ko taiyaar hain. Ye unofficial market hai.',
  'Paytm yaad hai? GMP ek sau tees rupaye premium se, bees rupaye discount tak aa gaya tha. Listing ke din, satais percent loss.',
  'Aap hote toh? A. Sirf GMP dekh kar apply karte. B. Pehle company padhte.',
  'Comment karo. Agla case. Crash ke baad kya hota hai.'],
 [('big','NAYA IPO','GMP','grey market premium',None),
  ('lines','GMP KA MATLAB',['Listing se pehle ka andaaza','Unofficial market','Guarantee NAHI']),
  ('big','PAYTM · 2021','+₹130 → −₹20','listing day: lagbhag −27%','#FF3B3B'),
  ('big','PICHHLE CASE KA JAWAB','PRICE ≠ VALUE','pehle wajah dhundho','#fff')],
 ('Sirf GMP dekh kar','APPLY','Pehle company','PADHO'),('AGLA CASE','Crash ke baad kya hota hai'),
 'Pichhle case ka jawab: price ka girna aur value ka girna alag hai.\n\nAaj ka case: IPO GMP 🔨 Listing se pehle ka unofficial andaaza, guarantee nahi. Paytm yaad hai? GMP +₹130 se −₹20 tak aaya, listing par lagbhag −27%.\n\nAap hote toh?\nA: Sirf GMP dekh kar apply karte\nB: Pehle company padhte\n\nComment karo 👇\n\n'+DIS+'\n\n#ipo #gmp '+TAG)

case('19','CASE 19 · Crash ke baad',[['CRASH','#FF3B3B'],['KE BAAD','#fff'],['KYA HUA?','#2BD67B',150]],
 'Har Crash Ke Baad Kya Hua? 2020 Aur 2024 Ka Sach #shorts',
 ['Pichhle case ka jawab. Jo IPO sabse zyada hype mein hota hai, wo hamesha sabse achha nahi hota.',
  'Aaj ka case, ek chhota sa experiment. Pichhle crashes yaad karo.',
  'March do hazaar bees. Terah percent ek din mein. Kuch mahino mein recovery shuru. June do hazaar chaubees. Tees lakh crore saaf. Paanch din mein wapas.',
  'Har baar recovery aayi, par kab aayegi, koi nahi jaanta tha. Aur ye guarantee nahi ki agli baar bhi aisa hi hoga.',
  'Aap hote toh? A. Agle crash mein ghabrate. B. Agle crash ke liye pehle se plan banate.',
  'Comment karo. Agla case, season finale. Bees case, ek sabak.'],
 [('big','EXPERIMENT','📉 → 📈 ?','pichhle crashes yaad karo','#fff'),
  ('lines','PICHHLE CRASH',['Mar 2020: −13% → mahino mein recovery','Jun 2024: ₹30L cr → 5 din','Har baar: kab? pata nahi']),
  ('big','SACH','NO GUARANTEE','agli baar alag ho sakta hai','#FF3B3B'),
  ('big','PICHHLE CASE KA JAWAB','HYPE ≠ BEST','sabse hype wala IPO','#fff')],
 ('Agle crash mein','GHABRAO','Pehle se','PLAN'),('SEASON FINALE','20 case, 1 sabak'),
 'Pichhle case ka jawab: sabse hype wala IPO hamesha sabse achha nahi hota.\n\nAaj ka case: crash ke baad kya hua? 📈\nMarch 2020: ek din mein 13% gira, kuch mahino mein recovery shuru\nJune 2024: ₹30 lakh crore saaf, 5 din mein wapas\nPar har baar kab, koi nahi jaanta tha. Aur agli baar ki guarantee nahi.\n\nAap hote toh?\nA: Agle crash mein ghabrate\nB: Pehle se plan banate\n\nComment karo 👇\n\nPast performance is no guarantee of future results. '+DIS+'\n\n#marketcrash #recovery '+TAG)

case('20','FINALE · 20 case, 1 sabak',[['SEASON','#D62828'],['FINALE','#F5EBD7'],['20 CASE · 1 SABAK','#D62828',110]],
 '20 Market Crash Aur Scam, Ek Sabak: Season Finale #shorts',
 ['Bees case. Crash, scam, IPO, Telegram, screenshot.',
  'Sabme ek cheez common thi. Jo log phase, wo ya toh darr mein bhaage, ya laalach mein kood gaye.',
  'Jo bache, unke paas pehle se ek plan tha. Emergency fund. Chhota risk. Aur dhairya.',
  'Market aapka dushman nahi hai. Aapki jaldbaazi hai.',
  'Aur yaad rakho. Ye education hai, advice nahi. Paisa lagane se pehle, SEBI registered advisor se baat karo.',
  'Season two mein kya chahiye? A. Duniya ke bade crash. B. India ke aur scam.',
  'Comment karo. Aur follow karo, Nifty Graph.'],
 [('lines','20 CASE',['Crash: 2020, 2024, 2025','Scam: 1992, 2001, 2009','Trap: Telegram, screenshot']),
  ('big','COMMON CHEEZ','DARR + LAALACH','jo phase, wo bhaage ya kood gaye','#D62828'),
  ('lines','JO BACHE',['Emergency fund','Chhota risk','Dhairya']),
  ('big','SABAK','JALDBAAZI','market dushman nahi, jaldbaazi hai','#fff')],
 ('Duniya ke','BADE CRASH','India ke','AUR SCAM'),('FOLLOW','Nifty Graph · Season 2 jaldi'),
 'Season finale 🎬 20 case: crash, scam, IPO, Telegram, screenshot.\n\nSabme common: jo phase, wo darr mein bhaage ya laalach mein kood gaye.\nJo bache, unke paas plan tha: emergency fund, chhota risk, dhairya.\n\nMarket aapka dushman nahi, jaldbaazi hai.\n\nSeason 2 mein kya chahiye?\nA: Duniya ke bade crash\nB: India ke aur scam\n\nComment karo 👇 Follow karo Nifty Graph!\n\n'+DIS+' Paisa lagane se pehle SEBI-registered adviser se baat karein.\n\n#seasonfinale '+TAG)

# scene order per case:
#   para0 = reveal of the previous case (scenes[3]); middle paras use scenes 0..2 (repeated as needed); then A/B, then teaser + end card
import sys, os; sys.path.insert(0, 'tools'); from short import MGA as SHORT
for idx, (n, e) in enumerate(sorted(C.items())):
    D = f'episodes/mga{n}'
    os.makedirs(D, exist_ok=True)
    if n in SHORT:  # 25-35 s version
        e = dict(e); e['paras'], so, e['nxt'] = SHORT[n]
    open(f'{D}/script.txt', 'w', encoding='utf-8').write('\n\n'.join(e['paras']) + '\n')
    card, cink, ink, acc, font, trans = TH[n]
    th = f"const TH={{bg:t=>{{{BG[n]}}},card:{js(card)},cardInk:{js(cink)},ink:{js(ink)},acc:{js(acc)},font:{js(font)}{',bsz:170' if font=='Bitter' else ''}}};"
    def sc(s):
        if s[0] == 'big': return f"mBig(t,d,TH,{js(s[1])},{js(s[2])},{js(s[3])},{js(s[4]) if s[4] else 'null'})"
        return f"mLines(t,d,TH,{js(s[1])},{js(s[2])})"
    P = len(e['paras'])
    mid = P - 3  # paras between reveal and A/B
    order = [sc(e['scenes'][3])] + [sc(e['scenes'][i % 3]) for i in range(mid)]
    if n == '20': order = [sc(e['scenes'][0]), sc(e['scenes'][1]), sc(e['scenes'][2]), sc(e['scenes'][3]), sc(e['scenes'][3])][:P-2]
    if n in SHORT: order = [sc(e['scenes'][i]) for i in so]
    ab = e['ab']
    order.append(f"TH.bg(t);kAB(t,d,{{q:'Aap hote toh?',a:[{js(ab[0])},{js(ab[1])}],b:[{js(ab[2])},{js(ab[3])}],ca:{js(acc)},cb:'#2BD67B'}})")
    order.append(f"mNext(t,d,TH,{js(e['nxt'][0])},{js(e['nxt'][1])})")
    lines = [f"// Nifty Graph {e['chip']}. Generated by tools/gen_mga.py",
             f"window.WIPEC=[{js(card)},{js(acc)}];window.CHIP={js(e['chip'])};window.TRANS={js(trans)};window.TSEED={idx+3};",
             th,
             f"window.COVER={{l:{js(e['cover'])},tag:{js(e['chip'].split(' · ')[0])},bg:[{js(card)},'#000'],fn:()=>TH.bg(1)}};"]
    for i, s in enumerate(order):
        lines.append(f"function v{n}_{i}(t,d){{{s}}}" + (f"v{n}_{i}.nochip=1;" if i == len(order) - 1 else ""))
    lines.append(f"function v{n}_e(t){{kEndMGA(t)}}v{n}_e.nochip=1;")
    segs = []
    for i, p in enumerate(e['paras']):
        sh = f"[[0,v{n}_{i}]" + (f",[1.05,v{n}_e]]" if i == P - 1 else "]")
        segs.append(f" {{x:{js(chunks(p))},sh:{sh}}}")
    lines.append("window.SEGS=[\n" + ",\n".join(segs) + "];")
    open(f'{D}/ep.js', 'w', encoding='utf-8').write('\n'.join(lines) + '\n')
    json.dump({'brand': 'mga', 'title': e['title'], 'caption': e['caption'], 'slot': (json.load(open(f'{D}/meta.json')).get('slot') if os.path.exists(f'{D}/meta.json') else SL[idx]), 'scheduled': False,
               'scheduled_on': ['instagram', 'facebook'], 'youtube_pending': True},
              open(f'{D}/meta.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('wrote', len(C))
