import numpy as np,subprocess
R=44100;D=18.4;N=int(R*D);m=np.zeros(N);rng=np.random.default_rng(2);Q='/home/claude/sofa-simulator/v2/sounds/'
def add(t,x,g=1):
    i=int(t*R);x=x[:max(0,N-i)];m[i:i+len(x)]+=x*g
def smp(t,n,g=.8,mx=9):
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',Q+n+'.mp3','-ac','1','-ar',str(R),'-f','f32le','-'],capture_output=True).stdout,np.float32)[:int(mx*R)].copy();x/=max(1e-3,abs(x).max());k=min(len(x),2000);x[-k:]*=np.linspace(1,0,k);add(t,x,g)
def tone(f,d,h=(1,.4,.2),a=.008):
    t=np.arange(int(d*R))/R;return sum(c*np.sin(2*np.pi*f*(i+1)*t) for i,c in enumerate(h))*np.exp(-4*t/d)*np.minimum(1,t/a)
f=lambda n:440*2**((n-69)/12)
# Eigene kleine Kneipen-Polka: Tuba auf 1, Akkord auf 2
beat=60/132;ch=[(43,[62,67,71]),(43,[62,67,71]),(48,[64,67,72]),(48,[64,67,72]),(50,[66,69,72]),(50,[66,69,72]),(43,[62,67,71]),(50,[66,69,72])]
mel=[74,79,78,79,83,79,74,None,76,79,81,79,76,72,None,None,74,78,81,78,84,81,78,None,79,83,86,83,79,None,79,None]
t=0;i=0
while t<D-1.2:
    b,c=ch[(i//2)%8]
    if i%2==0:add(t,tone(f(b if i%4==0 else b-5),.34,(1,.6,.35,.2)),.20)
    else:
        for n in c:add(t,tone(f(n),.16,(1,.5,.4,.25)),.045)
        x=rng.normal(size=int(.05*R))*np.exp(-np.arange(int(.05*R))/500);add(t,x,.05)
    n=mel[i%32]
    if n:add(t,tone(f(n),.3,(1,.55,.4,.3,.15)),.07)
    t+=beat/2*1.0 if False else beat;i+=1
for n in (55,62,67,71,79):add(D-1.3,tone(f(n),1.2),.12)
def rassel(a,b):
    t=a
    while t<b:
        x=rng.normal(size=1400)*np.exp(-np.arange(1400)/220)+np.sin(2*np.pi*rng.uniform(900,1900)*np.arange(1400)/R)*np.exp(-np.arange(1400)/260);add(t,x,.22);t+=rng.uniform(.035,.07)
    for d in(0,.05,.09):add(b+d,tone(rng.uniform(180,260),.09,(1,.7,.5)),.35)
smp(0,'pub1',.16,18);smp(.05,'clink1',.7);smp(2.1,'plop1',.8);smp(2.85,'gulp1',.8);smp(3.25,'burp2',.75,1)
rassel(3.8,4.45);rassel(5.2,5.65);rassel(6.3,6.85);smp(6.95,'lvl1',.6)
for k in range(6):add(7.9+.4*k,tone(330*1.16**k,.22,(1,.5,.33,.25)),.3)
smp(10.3,'smash1',.6);smp(10.45,'cash1',.8);smp(11.2,'groan1',.6,1)
smp(12,'cash2',.7);smp(13.7,'knock1',.9);smp(14.2,'slap1',.7);smp(15.2,'clink2',.9);smp(16.6,'burp1',.6,1.2)
m=np.tanh(m*1.25);m/=abs(m).max()/.89;m[-6000:]*=np.linspace(1,0,6000)
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(R),'-ac','1','-i','-','-af','loudnorm=I=-15:TP=-1.5','-ar','44100','ton.wav'],input=m.astype(np.float32).tobytes(),check=True)
