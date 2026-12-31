import numpy as np,subprocess
R=44100;D=19.2;N=int(R*D);m=np.zeros(N);rng=np.random.default_rng(2);Q='/home/claude/sofa-simulator/v2/sounds/'
def add(t,x,g=1):
    i=int(t*R);x=x[:max(0,N-i)];m[i:i+len(x)]+=x*g
def smp(t,n,g=.8,mx=9):
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',Q+n+'.mp3','-ac','1','-ar',str(R),'-f','f32le','-'],capture_output=True).stdout,np.float32)[:int(mx*R)].copy();x/=max(1e-3,abs(x).max());k=min(len(x),2000);x[-k:]*=np.linspace(1,0,k);add(t,x,g)
def tone(f,d,h=(1,.4,.2),a=.008):
    t=np.arange(int(d*R))/R;return sum(c*np.sin(2*np.pi*f*(i+1)*t) for i,c in enumerate(h))*np.exp(-4*t/d)*np.minimum(1,t/a)
f=lambda n:440*2**((n-69)/12)
# Eigene kleine Kneipen-Polka: Tuba auf 1, Akkord auf 2
beat=60/138;ch=[(43,[62,67,71]),(43,[62,67,71]),(48,[64,67,72]),(48,[64,67,72]),(50,[66,69,72]),(50,[66,69,72]),(43,[62,67,71]),(50,[66,69,72])]
mel=[79,79,83,86,83,79,None,74,76,76,79,84,79,76,None,None,78,81,84,81,78,74,None,78,79,83,79,74,79,None,79,None]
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
Q='/home/claude/assi-block/ton/'
smp(.02,'klopf1',.9,1.5);smp(.7,'pech',.6,1.3);smp(2.0,'karte1',.7);smp(2.5,'flucht',.55,1.2);smp(3.85,'tusch',.75,2)
rassel(5.85,6.4);smp(6.35,'wuerfel1',.9,1.2);smp(7.45,'stempel',.95,1.2);smp(9.35,'muenzen',.9,1.3);smp(9.4,'kasse',.6,1.3);smp(10.75,'lachen1',.75,1.6)
smp(12.3,'klopf1',.8,1);smp(12.45,'klatsch',.7,1);smp(13.95,'handy',.6,1.3);smp(15.5,'jubel',.5,3);smp(15.9,'prost1',.9,1.5);smp(18.0,'ruelps1',.7,1.2)
m=np.tanh(m*1.25);m/=abs(m).max()/.89;m[-6000:]*=np.linspace(1,0,6000)
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(R),'-ac','1','-i','-','-af','loudnorm=I=-15:TP=-1.5','-ar','44100','ton.wav'],input=m.astype(np.float32).tobytes(),check=True)
