function chip(t,col='#14142E'){c.globalAlpha=out(t/.3);c.font='800 30px "DM Sans"';const w=c.measureText(window.CHIP).width+56;c.fillStyle=col;rr(80,236,w,64,32);c.fill();c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.fillText(window.CHIP,80+w/2,269);c.globalAlpha=1;c.textBaseline='alphabetic'}
// SEGS:[{x:text, sh:[[frac,fn],...], p:pauseAfter}], TIMES:[[start,end],...] or null
let TT=window.TIMES,cur=.1;if(!TT){TT=SEGS.map(q=>{const n=q.x.replace(/[gr]:|\|/g,'').length,d=n/21*(q.k||1)+(q.x.match(/,/g)||[]).length*.15,r=[cur,cur+d];cur+=d+(q.p||.45);return r})}
const VEND=TT.at(-1)[1],T=Math.round((VEND+3)*30)/30,S=[],CH=[],q30=x=>Math.round(x*30)/30;
{const cuts=[];SEGS.forEach((g,i)=>{const[a,b]=TT[i],st=i?TT[i][0]-(window.FLASH?.06:.18):0;g.sh.forEach(([f,fn])=>cuts.push([q30(f?a+(b-a)*f:st),fn]))});
cuts.forEach((k,i)=>S.push({f:k[1],s:k[0],d:(cuts[i+1]?cuts[i+1][0]:T)-k[0]}))}
SEGS.forEach((g,gi)=>{const[a,b]=TT[gi],W2=[];g.x.split('|').forEach((p,i)=>p.trim().split(' ').forEach(w=>{const m=w.match(/^([gr]):(.*)/);W2.push({w:m?m[2]:w,c:m?(m[1]=='g'?G:R):WH,g:i})}));
 const L=o=>o.w.length+1+(/[,.?!]$/.test(o.w)?2.2:0),tot=W2.reduce((s,o)=>s+L(o),0);let acc=0;W2.forEach(o=>{o.t=a+(b-a)*acc/tot-.04;acc+=L(o)});
 const gs=[];W2.forEach(o=>(gs[o.g]=gs[o.g]||[]).push(o));gs.forEach((h,i)=>CH.push({s:h[0].t,ws:h,e:i<gs.length-1?gs[i+1][0].t:b+.4}))});
CH.forEach((h,i)=>{if(CH[i+1])h.e=Math.min(h.e,CH[i+1].s)});
function subs(T0){const h=CH.find(h=>T0>=h.s&&T0<h.e);if(!h)return;c.font='800 54px "DM Sans"';const sp=14;let L=[[]],lw=0;h.ws.forEach(o=>{o.n=c.measureText(o.w).width;if(lw+o.n>760&&L.at(-1).length){L.push([]);lw=0}L.at(-1).push(o);lw+=o.n+sp});const act=h.ws.filter(o=>T0>=o.t).at(-1);L.forEach((l,i)=>{const tw=l.reduce((a,o)=>a+o.n,0)+sp*(l.length-1);let x=520-tw/2,y=1450+i*88;c.fillStyle='rgba(13,13,30,.92)';rr(x-28,y-60,tw+56,84,18);c.fill();c.textAlign='left';c.textBaseline='alphabetic';c.font='800 54px "DM Sans"';l.forEach(o=>{c.fillStyle=o===act?'#FFC24A':T0>=o.t?'#fff':'rgba(255,255,255,.45)';c.fillText(o.w,x,y);x+=o.n+sp})})}
window.SHOTS=S.map(s=>({n:s.f.name,s:s.s,d:s.d}));window.TOTAL=T;window.VE=VEND;
window.draw=function(T0){if(window.COVER&&T0<.45){c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.filter='none';kCover(window.COVER);return}let i=S.findIndex(s=>T0<s.s+s.d-1e-6);if(i<0)i=S.length-1;const s=S[i],t=T0-s.s;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.filter='none';c.fillStyle='#04060D';c.fillRect(0,0,W,H);c.save();s.f(t,s.d);c.restore();if(i&&i<S.length-1&&!s.f.nochip)chip(t);subs(T0);if(window.FLASH){if(i&&t<.14){c.fillStyle=`rgba(255,255,255,${.85*(1-t/.14)})`;c.fillRect(0,0,W,H)}}else if(i&&t<.34)trans(i,t/.34);const q=Math.round(T0*30);c.save();c.fillStyle=c.createPattern(gr,'repeat');c.translate(-(q*97%256),-(q*53%256));c.fillRect(0,0,W+256,H+256);c.restore()};

// Transitions: a different look on each cut; an episode can pick its own mix with window.TRANS=[...]
function trans(i,u){const k=io(u),col=(window.WIPEC||['#14142E','#FFB627'])[i%2],L=window.TRANS||['left','circle','diag','bars','up','fade','glitch','flash'],ty=L[(i*3+(window.TSEED||0))%L.length];c.save();c.fillStyle=col;
 if(ty=='up')c.fillRect(0,-H*k,W,H);
 else if(ty=='left')c.fillRect(-W*k,0,W,H);
 else if(ty=='circle'){c.beginPath();c.rect(0,0,W,H);c.arc(540,960,1150*k,0,7,true);c.fill('evenodd')}
 else if(ty=='diag'){const x=-700+2500*k;c.beginPath();c.moveTo(x,0);c.lineTo(x+1400,0);c.lineTo(x+700,H);c.lineTo(x-700,H);c.closePath();c.fill()}
 else if(ty=='bars'){for(let j=0;j<8;j++){const kk=io(cl(u*1.6-j*.08));c.fillRect(j%2?W*kk:-W*kk,j*H/8,W,H/8+1)}}
 else if(ty=='fade'){c.fillStyle='#000';c.globalAlpha=1-k;c.fillRect(0,0,W,H)}
 else if(ty=='flash'){c.fillStyle='#fff';c.globalAlpha=.8*(1-k);c.fillRect(0,0,W,H)}
 else if(ty=='glitch'){const r=rng(i*7+Math.floor(u*10));for(let j=0;j<10;j++){const y=r()*H,h=20+r()*90,dx=(r()-.5)*160*(1-k);c.drawImage(c.canvas,0,y,W,h,dx,y,W,h)}c.globalAlpha=.25*(1-k);c.fillStyle=col;c.fillRect(0,0,W,H)}
 c.restore()}
