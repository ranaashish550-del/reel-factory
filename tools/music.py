import numpy as np, json
from scipy.signal import butter,sosfilt,fftconvolve
from scipy.io import wavfile
import sys;EP=sys.argv[1];_j=json.load(open(EP+'/shots.json'));sr=48000;shots=_j['shots'];T=_j['T'];N=int(T*sr);rs=np.random.default_rng(1)
L=np.zeros(N+sr*4);Rr=np.zeros(N+sr*4)
def put(x,t,g=1,pan=0):
    i=int(t*sr)
    if i<0:x=x[-i:];i=0
    x=x[:len(L)-i];L[i:i+len(x)]+=x*g*min(1,1-pan);Rr[i:i+len(x)]+=x*g*min(1,1+pan)
def tt(d):return np.arange(int(d*sr))/sr
def filt(x,f,k):return sosfilt(butter(2,f,k,fs=sr,output='sos'),x)
hz=lambda m:440*2**((m-69)/12)
def whoosh(d=.55):
    t=tt(d);n=rs.normal(size=len(t));e=np.exp(-((t-d*.62)/(d*.17))**2);a=filt(n,[300,1500],'bandpass');b=filt(n,[1500,6000],'bandpass');k=t/d;return (a*(1-k)+b*k)*e
def boom():
    t=tt(1.6);return np.sin(2*np.pi*(42*t+60*(1-np.exp(-t*14))/14))*np.exp(-t*3)+filt(rs.normal(size=len(t)),1800,'lowpass')*np.exp(-t*22)*.4
def kick():
    t=tt(.35);return np.sin(2*np.pi*(48*t+90*(1-np.exp(-t*35))/35))*np.exp(-t*11)
def hat():
    t=tt(.07);return filt(rs.normal(size=len(t)),7000,'highpass')*np.exp(-t*70)
def pluck(m,d=1.4):
    t=tt(d);f=hz(m);return sum(np.sin(2*np.pi*f*h*t)*np.exp(-t*(3+h*1.6))/h**1.5 for h in range(1,6))*np.minimum(1,t/.004)
def pad(ms,d):
    t=tt(d+1);x=0
    for m in ms:
        for dt in(-.06,.05):x=x+sum(np.sin(2*np.pi*hz(m+dt)*h*t+h)/h**1.4 for h in range(1,7))
    e=np.minimum(1,t/.8)*np.minimum(1,(d+1-t)/1);return filt(x,900,'lowpass')*e
beat=60/96;bar=beat*4
prog=[[38,50,57,60,65],[34,46,53,57,62],[41,53,57,60,65],[36,48,55,60,64]]
b=0;t=0
while t<T:
    ch=prog[b%4];end=t>=T-11
    put(pad(ch[1:],bar),t,.035);put(np.sin(2*np.pi*hz(ch[0])*tt(bar))*np.minimum(1,tt(bar)/.05)*np.minimum(1,(bar-tt(bar))/.1),t,.10)
    if t>=2.4:
        for k in range(8):
            put(pluck([ch[2],ch[3],ch[4],ch[3]][k%4]+12),t+k*beat/2,.05 if not end else .075,(-.4,.4)[k%2])
    if t>=5 :
        for k in range(4):
            if k in(0,2) or end:put(kick(),t+k*beat,.34)
        for k in range(8):put(hat(),t+k*beat/2,.05 if k%2 else .025,.2)
    t+=bar;b+=1
for i,s in enumerate(shots):
    if i:put(whoosh(),s['s']-.34,.22,(-.3,.3)[i%2])
    if i in(0,1) or s['n'] in _j.get('booms',[]) or i%4==2 or i==len(shots)-1:put(boom(),s['s']+.05,.5)
t=tt(2.2);n=rs.normal(size=len(t));put(filt(n,[500,5000],'bandpass')*(t/2.2)**3,max(0,T-13.2),.13)
ir=rs.normal(size=int(1.5*sr))*np.exp(-tt(1.5)*4.5);ir/=np.sqrt((ir**2).sum())
out=[]
for x in(L,Rr):
    w=filt(x,200,'highpass');out.append((x+.22*fftconvolve(w,ir)[:len(x)])[:N])
o=np.stack(out,1);f=np.ones(N);k=int(1.5*sr);f[-k:]=np.linspace(1,0,k);o*=f[:,None];o=np.tanh(o*1.3);o/=abs(o).max()/.9
wavfile.write(EP+'/raw.wav',sr,(o*32767).astype(np.int16))
