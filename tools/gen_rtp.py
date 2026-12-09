# gen_rtp.py: writes episodes/04..08 (Rupee to Pip) as short 25-35 s reels.
# The original 04-08 were made before this repo; these are new versions with a cover, a hook first and a share line.
# Education only. India facts: RBI allows residents to trade USD/EUR/GBP/JPY-INR and EUR-USD, GBP-USD, USD-JPY
# only on recognised exchanges (RBI A.P. DIR circulars; NSE). Margin to foreign brokers is not allowed under LRS.
import json, re, os
def js(s): return json.dumps(s, ensure_ascii=False)
def plain(x): return re.sub(r'\b[rg]:', '', x).replace('|', '')
def slot(k): i = k - 3; return f"2026-12-{10 + i // 2:02d}T{'08:30' if i % 2 == 0 else '19:30'}:00+05:30"
DIS = 'For education only. Not financial advice. Trading is risky; use only RBI-authorised platforms.'

BG = {
'04': "c.fillStyle='#0B1E3F';c.fillRect(0,0,W,H);c.strokeStyle='rgba(120,180,255,.10)';c.lineWidth=2;for(let i=-6;i<=6;i++){c.beginPath();c.ellipse(540,1500,520,520*Math.abs(Math.cos(i*.26+t*.4)),0,0,7);c.stroke()}c.beginPath();c.arc(540,1500,520,0,7);c.stroke();['₹','$','€','£','¥'].forEach((s,i)=>{c.fillStyle='rgba(255,210,63,.10)';c.font='900 120px \"DM Sans\"';c.textAlign='center';c.fillText(s,150+i*195,300+Math.sin(t*1.5+i)*14)})",
'05': "const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1D2671');g.addColorStop(1,'#C33764');c.fillStyle=g;c.fillRect(0,0,W,H);c.save();c.translate(540,1560);c.strokeStyle='rgba(255,255,255,.18)';c.lineWidth=12;c.beginPath();c.arc(0,0,330,0,7);c.stroke();for(let i=0;i<12;i++){c.save();c.rotate(i*Math.PI/6);c.fillStyle='rgba(255,255,255,.25)';c.fillRect(-5,-320,10,40);c.restore()}c.rotate(t*.8);c.fillStyle='rgba(255,214,102,.6)';c.fillRect(-6,-280,12,280);c.restore()",
'06': "c.fillStyle='#160B22';c.fillRect(0,0,W,H);for(let i=0;i<22;i++){const y=(i*110+t*420)%(H+200)-100;c.fillStyle=`rgba(255,79,154,${.05+.05*(i%3)})`;c.fillRect(0,y,W,6+i%3*4)}c.save();c.translate(540,1620);c.strokeStyle='rgba(255,255,255,.2)';c.lineWidth=16;c.beginPath();c.arc(0,0,300,Math.PI,0);c.stroke();c.rotate(-Math.PI/2+Math.sin(t*3)*1.2);c.fillStyle='#FF4F9A';c.fillRect(-8,-270,16,270);c.restore()",
'07': "c.fillStyle='#1A0505';c.fillRect(0,0,W,H);const f=.5+.5*Math.sin(t*6);c.fillStyle=`rgba(255,40,40,${.10+.10*f})`;c.fillRect(0,0,W,180);c.fillRect(0,H-180,W,180);c.fillStyle='rgba(255,255,255,.05)';for(let i=0;i<7;i++){c.save();c.translate(160+i*130,1500+(i%2)*80);c.rotate(.15*(i%2?1:-1));rr(-50,-90,100,180,16);c.fill();c.restore()}",
'08': "c.fillStyle='#F2F5F9';c.fillRect(0,0,W,H);c.fillStyle='rgba(20,40,80,.92)';c.fillRect(0,0,W,H);for(let i=0;i<6;i++){c.strokeStyle='rgba(124,242,200,.14)';c.lineWidth=3;rr(90+i*20,1380+i*30,900-i*40,120,24);c.stroke()}c.fillStyle='rgba(124,242,200,.35)';c.font='900 34px \"DM Sans\"';c.textAlign='left';c.fillText('Sponsored · Forex App',120,1450)",
}
TH = {  # card, cardInk, ink, acc, font, transitions
'04': ('#13305F', '#fff', '#fff', '#FFD23F', 'Anton', ['circle', 'left', 'fade']),
'05': ('#fff', '#1D2671', '#fff', '#FFD166', 'Anton', ['up', 'diag', 'bars']),
'06': ('#2A1340', '#fff', '#fff', '#FF4F9A', 'Anton', ['glitch', 'flash', 'left']),
'07': ('#2B0B0B', '#fff', '#fff', '#FF3B3B', 'Anton', ['flash', 'bars', 'glitch']),
'08': ('#fff', '#142850', '#fff', '#7CF2C8', 'Anton', ['fade', 'circle', 'up']),
}
E = {
'04': dict(chip='EP 4 · India ke 7 pairs', cover=[['YE PAIRS', '#fff'], ['INDIA MEIN', '#FFD23F'], ['ALLOWED?', '#fff', 200]],
 title='Forex Ke Kaunse Pairs India Mein Allowed Hain? | Ep 4 #shorts',
 segs=[('Forex ad mein dikhne wale| aadhe pairs,| r:India mein allowed hi nahi.', "mBig(t,d,TH,'RBI KA RULE','7 PAIRS','sirf recognised exchange par',null)"),
       ('Rupee wale chaar.| U-S-D I-N-R,| E-U-R I-N-R,| G-B-P I-N-R,| aur J-P-Y I-N-R.', "mLines(t,d,TH,'RUPEE PAIRS',['USD / INR','EUR / INR','GBP / INR','JPY / INR'])"),
       ('Aur teen cross pairs.| E-U-R U-S-D,| G-B-P U-S-D,| U-S-D J-P-Y.| Sirf recognised exchange par.', "mLines(t,d,TH,'CROSS PAIRS',['EUR / USD','GBP / USD','USD / JPY'])"),
       ('Inke alawa,| ya foreign app par margin bhejna,| r:RBI rules ke khilaaf hai.', "tTwist(t,d,TH,'ALLOWED NAHI','Baaki pairs, ya foreign app par margin bhejna: RBI rules ke khilaaf.')"),
       ('Ye list save karo.| Aur us dost ko bhejo,| jo forex app download kar raha hai.', "kSend(t,d,TH,'Jo forex app download kar raha hai')")],
 caption='Forex ad mein dikhne wale aadhe pairs India mein allowed hi nahi 🚫\n\nRBI ke hisaab se, recognised exchange (NSE/BSE) par:\n🇮🇳 USD/INR · EUR/INR · GBP/INR · JPY/INR\n🌍 EUR/USD · GBP/USD · USD/JPY\n\nInke alawa, ya foreign app par margin bhejna: RBI rules ke khilaaf.\n\nSave karo 📌 aur us dost ko bhejo jo forex app download kar raha hai 👇\n\nSimplified education only, not legal or financial advice. Check rbi.org.in. Trading is risky; use only RBI-authorised platforms.\n\n#forexindia #currencypairs #forexeducation #rbi #rupeetopip'),
'05': dict(chip='EP 5 · Sahi time', cover=[['FOREX KA', '#fff'], ['SAHI TIME', '#FFD166', 220], ['KAB?', '#fff']],
 title='India Se Forex Ka Best Time Kab Hai? | Ep 5 #shorts',
 segs=[('Forex chaubees ghante chalta hai.| Par har ghanta| ek jaisa nahi.', "mBig(t,d,TH,'FOREX','24 GHANTE','par har ghanta ek jaisa nahi',null)"),
       ('Asian session,| subah saade paanch se| dopahar dhaai baje tak.| London,| dopahar dedh se| raat saade das.', "mLines(t,d,TH,'IST · WINTER',['Asian: 5:30 AM – 2:30 PM','London: 1:30 PM – 10:30 PM'])"),
       ('New York,| shaam saade chhe se| raat saade teen.| Shaam ko London aur New York,| dono saath.', "mLines(t,d,TH,'IST · WINTER',['New York: 6:30 PM – 3:30 AM','Overlap: 6:30 – 10:30 PM'])"),
       ('Par busy market ka matlab| r:guaranteed r:profit nahi.| Movement zyada,| toh risk bhi zyada.', "tTwist(t,d,TH,'RISK BHI ZYADA','Busy market = zyada movement. Guaranteed profit nahi.')"),
       ('Save karo.| Aur us dost ko bhejo,| jo raat ko trading karta hai.', "kSend(t,d,TH,'Jo raat ko trading karta hai')")],
 caption='Forex 24 ghante chalta hai, par har ghanta ek jaisa nahi ⏰\n\n🌅 Asian: 5:30 AM – 2:30 PM\n☀️ London: 1:30 PM – 10:30 PM\n🌙 New York: 6:30 PM – 3:30 AM\n(Approximate IST, winter timings)\n\nBusy market ka matlab guaranteed profit nahi. Movement zyada = risk zyada.\n\nSave karo 📌 aur us dost ko bhejo jo raat ko trading karta hai 👇\n\n' + DIS + '\n\n#forexeducation #forexindia #tradingsessions #learnforex #rupeetopip'),
'06': dict(chip='EP 6 · Leverage ka sach', cover=[['₹1,000 SE', '#fff'], ['₹1 LAKH', '#FF4F9A', 230], ['KA TRADE?', '#fff']],
 title='₹1,000 Se ₹1 Lakh Ka Trade? Leverage Ka Sach | Ep 6 #shorts',
 segs=[('Ek hazaar se| ek lakh ka trade?| Sunne mein mast lagta hai.', "mBig(t,d,TH,'LEVERAGE 1:100','₹1,000 → ₹1 LAKH','sunne mein mast lagta hai',null)"),
       ('Price g:ek g:percent upar gaya,| toh aapka paisa| double.', "mBig(t,d,TH,'PRICE 1% UPAR','+100%','aapke ₹1,000 par','#2BD67B')"),
       ('Aur r:ek r:percent neeche gaya,| toh poore ek hazaar| saaf.', "mBig(t,d,TH,'PRICE 1% NEECHE','−100%','poora paisa saaf','#FF4B4B')"),
       ('Leverage aapko ameer nahi banata.| Bas speed badhata hai.| Dono taraf.', "tTwist(t,d,TH,'SIRF SPEED','Leverage ameer nahi banata. Bas speed badhata hai, dono taraf.')"),
       ('Ye us dost ko bhejo,| jo full leverage leta hai.', "kSend(t,d,TH,'Jo full leverage leta hai')")],
 caption='₹1,000 se ₹1 lakh ka trade? Sunne mein mast lagta hai 🚀\n\nLeverage 1:100 ka sach:\n📈 1% upar = paisa double\n📉 1% neeche = sab saaf\n\nLeverage aapko ameer nahi banata. Sirf speed badhata hai, dono taraf.\n\nYe us dost ko bhejo jo full leverage leta hai 👇\n\nIllustration only. ' + DIS + '\n\n#leverage #forexeducation #forexindia #riskmanagement #rupeetopip'),
'07': dict(chip='EP 7 · Scam alert', cover=[['YE MESSAGE', '#fff'], ['AAYA?', '#FF3B3B', 240], ['AAP TARGET HO', '#fff', 120]],
 title='Ye Message Aaya? Aap Agla Target Ho! Forex Scam | Ep 7 #shorts',
 segs=[('Ye message aaya hai?| Toh aap| r:agla r:target ho.', "mBig(t,d,TH,'FOREX SCAM','AGLA TARGET?','ye message aaya hai?',null)"),
       ('Pehle profit ke screenshot.| Phir Telegram group.| Phir chhota deposit,| aur thoda paisa wapas.', "mLines(t,d,TH,'SCAM KE STEPS',['1. Profit screenshot','2. Telegram group','3. Chhota deposit, thoda wapas'])"),
       ('Phir bada deposit.| App mein nakli profit.| Withdrawal par tax, fees,| aur r:block.', "mLines(t,d,TH,'PHIR...',['4. Bada deposit','5. App mein nakli profit','6. Withdrawal par fees... BLOCK'])"),
       ('Fas gaye ho?| Turant ek nau teen zero par call karo,| ya cybercrime dot gov dot in par report karo.', "tTwist(t,d,TH,'1930','Turant 1930 par call karo, ya cybercrime.gov.in par report karo.','#2BD67B')"),
       ('Ye reel family group mein bhejo.| Kisi ki mehnat ki kamai| bach sakti hai.', "kSend(t,d,TH,'Family group mein, abhi')")],
 caption='Ye message aaya hai? Toh aap agla target ho 🚨\n\nForex scam ke steps:\n1️⃣ Profit ka screenshot\n2️⃣ Telegram group\n3️⃣ Chhota deposit, thoda paisa wapas\n4️⃣ Bada deposit, app mein fake profit\n5️⃣ Withdrawal par tax, fees... aur block\n\nFas gaye ho? Turant 1930 par call karo ya cybercrime.gov.in par report karo.\n\nYe reel apne family group mein bhejo. Kisi ki mehnat ki kamai bach sakti hai 🙏\n\nFor education only. Not financial advice.\n\n#scamalert #cyberfraud #forexscam #forexindia #rupeetopip'),
'08': dict(chip='EP 8 · App se pehle', cover=[['FOREX APP', '#fff'], ['KA AD?', '#7CF2C8', 220], ['RUKO!', '#FF5A5A', 200]],
 title='Forex App India Mein Allowed Hai? Ye 3 Sawaal Poocho | Ep 8 #shorts',
 segs=[('Instagram par forex app ka ad dekha?| Paisa daalne se pehle,| teen sawaal.', "mBig(t,d,TH,'PAISA DAALNE SE PEHLE','3 SAWAAL','forex app ka ad dekha?',null)"),
       ('Ek.| Kya platform RBI se authorised hai,| ya recognised exchange par?', "mLines(t,d,TH,'SAWAAL 1',['RBI authorised?','Ya NSE / BSE par?'])"),
       ('Do.| Margin ka paisa foreign broker ko jaa raha hai?| LRS mein ye allowed nahi.| Teen.| RBI ki alert list check karo.', "mLines(t,d,TH,'SAWAAL 2 + 3',['Foreign broker ko margin?','LRS mein allowed nahi','RBI Alert List check'])"),
       ('Aur yaad rakho.| Alert list mein naam nahi,| iska matlab r:safe nahi.', "tTwist(t,d,TH,'SAFE NAHI','Alert List mein naam nahi = safe nahi. Pehle authorisation check karo.')"),
       ('Ye us dost ko bhejo,| jo naya trading app| try kar raha hai.', "kSend(t,d,TH,'Jo naya trading app try kar raha hai')")],
 caption='Instagram par Forex app ka ad dekha? Paisa daalne se pehle ye 3 sawaal poocho 🚨\n\n1️⃣ Kya platform RBI se authorised hai, ya NSE/BSE jaisa recognised exchange?\n2️⃣ Kya margin ke liye paisa foreign broker ko bhejna pad raha hai? LRS mein ye allowed nahi hai.\n3️⃣ Kya naam RBI ki Alert List mein hai? Yaad rakho: list mein naam nahi hai, iska matlab safe nahi.\n\nUs dost ko bhejo jo naya trading app try kar raha hai 👇\n\nSimplified education only, not legal or financial advice. Check rbi.org.in. Trading is risky; use only RBI-authorised platforms.\n\n#forexindia #rbi #forexeducation #scamalert #rupeetopip'),
}
for idx, (n, e) in enumerate(sorted(E.items())):
    D = f'episodes/{n}'; os.makedirs(D, exist_ok=True)
    card, cink, ink, acc, font, trans = TH[n]
    lines = [f"// Rupee to Pip {e['chip']}. Short 25-35 s version. Generated by tools/gen_rtp.py",
             f"window.WIPEC=[{js(card)},{js(acc)}];window.CHIP={js(e['chip'])};window.TRANS={js(trans)};window.TSEED={idx + 5};",
             f"const TH={{bg:t=>{{{BG[n]}}},card:{js(card)},cardInk:{js(cink)},ink:{js(ink)},acc:{js(acc)},font:{js(font)}}};",
             f"window.COVER={{l:{js(e['cover'])},tag:{js(e['chip'].split(' · ')[0])},bg:[{js(card)},'#000'],fn:()=>TH.bg(1)}};"]
    P = len(e['segs'])
    for i, (_, s) in enumerate(e['segs']):
        lines.append(f"function r{n}_{i}(t,d){{{s}}}" + (f"r{n}_{i}.nochip=1;" if i == P - 1 else ""))
    lines.append(f"function r{n}_e(t){{kEnd(t)}}r{n}_e.nochip=1;")
    segs = [f" {{x:{js(x)},sh:[[0,r{n}_{i}]" + (f",[1.05,r{n}_e]]" if i == P - 1 else "]") + "}" for i, (x, _) in enumerate(e['segs'])]
    lines.append("window.SEGS=[\n" + ",\n".join(segs) + "];")
    open(f'{D}/ep.js', 'w', encoding='utf-8').write('\n'.join(lines) + '\n')
    open(f'{D}/script.txt', 'w', encoding='utf-8').write('\n\n'.join(plain(x) for x, _ in e['segs']) + '\n')
    json.dump({'brand': 'rtp', 'title': e['title'], 'caption': e['caption'], 'slot': slot(int(n)), 'scheduled': False},
              open(f'{D}/meta.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print(n, sum(len(plain(x).split()) for x, _ in e['segs']), 'words', slot(int(n)))
