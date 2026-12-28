import math,random,sys
from shapely.geometry import Polygon,box,Point,MultiPolygon
from shapely.ops import unary_union
from shapely import affinity as af
C,X,AS,DE=700,530,745,-185
# ---- Feder: senkrecht dicker als waagrecht, an offenen Enden leicht ausgestellt ----
def bez(p,n=22):
    if len(p)==3:f=lambda t:[(1-t)**2*p[0][k]+2*t*(1-t)*p[1][k]+t*t*p[2][k] for k in(0,1)]
    else:f=lambda t:[(1-t)**3*p[0][k]+3*t*(1-t)**2*p[1][k]+3*t*t*(1-t)*p[2][k]+t**3*p[3][k] for k in(0,1)]
    return[f(i/n) for i in range(n+1)]
def ell(cx,cy,rx,ry,a0,a1,q=2.35,n=64):
    r=[]
    for i in range(n+1):
        a=math.radians(a0+(a1-a0)*i/n);c,s=math.cos(a),math.sin(a);r.append((cx+rx*math.copysign(abs(c)**(2/q),c),cy+ry*math.copysign(abs(s)**(2/q),s)))
    return r
def S(P,V=158,H=124,fl=(1,1),f=.13,zu=False):
    """Strich entlang der Punkte. fl: Ende ausstellen (Anfang, Schluss)"""
    Q=[P[0]]
    for a,b in zip(P,P[1:]):
        d=math.dist(a,b);k=max(1,int(d/14))
        Q+=[(a[0]+(b[0]-a[0])*i/k,a[1]+(b[1]-a[1])*i/k) for i in range(1,k+1)]
    P=[Q[0]]+[b for a,b in zip(Q,Q[1:]) if math.dist(a,b)>.5];L=[0]
    for a,b in zip(P,P[1:]):L.append(L[-1]+math.dist(a,b))
    T=L[-1];R=[]
    for i,p in enumerate(P):
        a=P[i-1] if i else(P[-2] if zu else P[0]);b=P[i+1] if i<len(P)-1 else(P[1] if zu else P[-1]);dx,dy=b[0]-a[0],b[1]-a[1];m=math.hypot(dx,dy) or 1;dx/=m;dy/=m
        w=math.sqrt((V*dy)**2+(H*dx)**2)
        e=0
        if fl[0]:e=max(e,1-L[i]/120)
        if fl[1]:e=max(e,1-(T-L[i])/120)
        w*=1+f*max(0,e)**1.6;R.append(((p[0]-dy*w/2,p[1]+dx*w/2),(p[0]+dy*w/2,p[1]-dx*w/2)))
    return unary_union([Polygon([a[0],b[0],b[1],a[1]]).convex_hull for a,b in zip(R,R[1:])])
def U(*g):return unary_union(g)
def clip(g,y0,y1):return g.intersection(box(-900,y0,3000,y1))
def korken(cx,cy,r,z=13):
    p=[]
    for i in range(z*8):
        a=2*math.pi*i/(z*8);p.append((cx+math.cos(a)*r*(1+.085*math.cos(z*a)),cy+math.sin(a)*r*(1+.085*math.cos(z*a))))
    return Polygon(p)
l=lambda *p,**k:S(list(p),**k)
v,h=79,62
G={}
def bogen(cx,cy,rx,ry,a0,a1,**k):return S(ell(cx,cy,rx,ry,a0,a1),**k)
def ring(cx,cy,rx,ry,**k):return S(ell(cx,cy,rx,ry,0,360,n=96),fl=(0,0),zu=True,**k)
def stamm(x,y0=0,y1=C,**k):return l((x,y0),(x,y1),**k)
# ---- Großbuchstaben ----
G['A']=clip(U(l((82,-30),(268,730),fl=(1,0)),l((528,-30),(342,730),fl=(1,0)),l((170,205),(440,205),fl=(0,0),H=112)),0,C)
def B_():
    o=S([(60,C-h),(250,C-h)]+ell(250,520,152,C-h-520+0,90,-90)[1:]+[(60,520-(C-h-520))],fl=(0,0),H=118)
    u=S([(60,372),(270,372)]+ell(270,(372+h)/2,165,(372-h)/2,90,-90)[1:]+[(60,h)],fl=(0,0),H=118)
    return U(stamm(v),o,u)
G['B']=B_()
G['C']=bogen(330,350,250,298,48,312,fl=(1,1))
G['D']=U(stamm(v),S([(60,C-h),(230,C-h)]+ell(230,350,265,C-h-350,90,-90)[1:]+[(60,h)],fl=(0,0)))
G['E']=U(stamm(v),l((60,C-h),(440,C-h),fl=(0,1)),l((60,356),(400,356),fl=(0,1),H=112),l((60,h),(450,h),fl=(0,1)))
G['F']=U(stamm(v),l((60,C-h),(440,C-h),fl=(0,1)),l((60,340),(395,340),fl=(0,1),H=116))
G['G']=U(bogen(330,350,250,298,50,300,fl=(1,0)),l((510,60),(510,340),fl=(0,0),V=150),l((345,325),(585,325),fl=(1,0),H=112),S(ell(330,350,250,298,295,318),fl=(0,0)))
G['H']=U(stamm(v),stamm(485),l((v,350),(485,350),fl=(0,0)))
G['I']=stamm(v+5,V=168)
G['J']=U(S([(330,C),(330,240)]+ell(200,215,130,155,0,-165)[1:],fl=(1,1)))
G['K']=clip(U(stamm(v),box(130,300,270,420),l((140,300),(500,730),fl=(0,1),V=175,H=150),l((235,440),(520,-30),fl=(0,1),V=178,H=150)),0,C)
G['L']=U(stamm(v),l((60,h),(430,h),fl=(0,1)))
G['M']=clip(U(stamm(v),stamm(650),clip(U(l((90,740),(420,60),fl=(0,0),V=172,H=130),l((639,740),(309,60),fl=(0,0),V=172,H=130)),165,C)),0,C)
G['N']=clip(U(stamm(v),stamm(505),l((85,740),(500,-40),fl=(0,0),V=178,H=130)),0,C)
G['O']=ring(335,350,256,298)
G['P']=U(stamm(v),S([(60,C-h),(255,C-h)]+ell(255,455,165,C-h-455,90,-90)[1:]+[(60,272)],fl=(0,0)))
G['Q']=U(ring(335,350,256,298),l((360,200),(560,-55),fl=(0,1),V=150,H=140))
G['R']=U(G['P'],clip(l((250,300),(455,-30),fl=(0,1),V=176,H=150),0,C))
def Ss(w,y,t,Vv,Hh):
    r=(t-2*(Hh/2))/4;cx=w/2;rx=w/2-Vv/2;o=t-Hh/2-r;u=Hh/2+r
    a=ell(cx,o,rx,r,38,180,2.2,40);b=[(cx-rx,o)]
    P=a+bez([(cx-rx,o),(cx-rx,o-r*1.15),(cx+rx,u+r*1.15),(cx+rx,u)],36)[1:]+ell(cx,u,rx,r,0,-142,2.2,40)[1:]
    return S(P,V=Vv,H=Hh)
G['S']=Ss(490,0,C,152,122)
G['T']=U(stamm(250),l((10,C-h),(490,C-h)))
G['U']=S([(v,C),(v,260)]+ell(282,262,203,200,180,360)[1:]+[(485,C)])
G['V']=clip(U(l((80,730),(282,-60),fl=(1,0)),l((530,730),(328,-60),fl=(1,0))),0,C)
G['W']=clip(U(l((80,730),(235,-60),fl=(1,0),V=150),l((430,690),(270,-60),fl=(0,0),V=140),l((430,690),(590,-60),fl=(0,0),V=140),l((780,730),(625,-60),fl=(1,0),V=150)),0,C)
G['X']=clip(U(l((85,-30),(475,730),V=178,H=140),l((475,-30),(85,730),V=178,H=140)),0,C)
G['Y']=clip(U(l((75,730),(275,320),fl=(1,0),V=172,H=140),l((475,730),(275,320),fl=(1,0),V=172,H=140),stamm(275,0,360,fl=(1,0))),0,C)
G['Z']=U(l((30,C-h),(465,C-h),fl=(1,0)),l((25,h),(480,h),fl=(0,1)),clip(l((60,-20),(430,720),fl=(0,0),V=190,H=150),h,C-h))
# ---- Kleinbuchstaben ----
w,k=73,54;x0=X-k
rund=lambda cx=235,rx=165:S(ell(cx,X/2,rx,X/2-k+4,0,360,n=90),V=146,H=110,fl=(0,0),zu=True)
def st(x,y0=0,y1=X,**q):q.setdefault('V',148);return l((x,y0),(x,y1),**q)
G['a']=U(rund(),st(402))
G['b']=U(st(w,0,AS),rund(240))
G['c']=S(ell(240,X/2,168,X/2-k+4,46,314),V=146,H=110)
G['d']=U(rund(),st(402,0,AS))
G['e']=U(S(ell(243,X/2,170,X/2-k+4,2,318),V=142,H=104,fl=(0,1)),l((90,248),(480,248),fl=(0,0),H=88)).difference(box(260,150,700,204))
G['f']=U(S([(152,0),(152,560)]+ell(272,575,120,AS-k-575,180,68)[1:],V=148,H=112),l((10,X-46),(330,X-46),H=96))
G['g']=U(rund(),S([(402,X),(402,-20)]+ell(245,-25,157,-DE-25-k+8,0,-140)[1:],V=148,H=108))
bogenn=lambda x1,x2:S([(x1,250)]+ell((x1+x2)/2,300,(x2-x1)/2,x0-300,180,0)[1:]+[(x2,0)],V=146,H=112,fl=(0,1))
G['h']=U(st(w,0,AS),bogenn(w,405))
G['i']=U(st(w+4),korken(w+4,690,70))
G['j']=U(S([(150,X),(150,-10)]+ell(40,-20,110,-DE-20-k+4,0,-95)[1:],V=148,H=108),korken(150,690,70))
G['k']=clip(U(st(w,0,AS),box(120,215,225,315),l((130,215),(395,560),fl=(0,1),V=165,H=138),l((205,320),(425,-30),fl=(0,1),V=168,H=140)),0,AS)
G['l']=st(w+4,0,AS,V=152)
G['m']=U(st(w),bogenn(w,350),bogenn(350,627))
G['n']=U(st(w),bogenn(w,405))
G['o']=S(ell(245,X/2,172,X/2-k+4,0,360,n=90),V=146,H=110,fl=(0,0),zu=True)
G['p']=U(st(w,DE),rund(240))
G['q']=U(rund(),st(402,DE))
G['r']=U(st(w),S([(w,260)]+ell(222,300,149,x0-300,180,62)[1:],V=146,H=122,fl=(0,1)))
G['s']=Ss(395,0,X,136,98)
G['t']=U(S([(150,X+130),(150,190)]+ell(265,170,115,170-k,180,285)[1:],V=148,H=110),l((10,X-46),(335,X-46),H=98))
G['u']=U(S([(w,X),(w,225)]+ell(239,230,166,230-k,180,360)[1:],V=146,H=112,fl=(1,0)),st(405))
G['v']=clip(U(l((72,560),(222,-60),fl=(1,0),V=150,H=120),l((418,560),(268,-60),fl=(1,0),V=150,H=120)),0,X)
G['w']=clip(U(l((70,560),(192,-60),fl=(1,0),V=138,H=120),l((352,520),(224,-60),fl=(0,0),V=128),l((352,520),(480,-60),fl=(0,0),V=128),l((634,560),(512,-60),fl=(1,0),V=138,H=120)),0,X)
G['x']=clip(U(l((78,-30),(388,560),V=165,H=134),l((388,-30),(78,560),V=165,H=134)),0,X)
G['y']=clip(U(l((72,560),(250,20),fl=(1,0),V=152,H=124),l((420,560),(190,-215),fl=(1,1),V=152,H=124)),DE,X)
G['z']=U(l((25,x0),(385,x0),fl=(1,0),H=108),l((20,k),(400,k),fl=(0,1),H=108),clip(l((55,-15),(352,X+15),fl=(0,0),V=176,H=140),k,x0))
G['ß']=S([(w,0),(w,560)]+ell(230,560,157,AS-k-560,180,-30)[1:]+bez([(366,492),(300,420),(250,400),(330,330)],12)[1:]+bez([(330,330),(470,250),(450,45),(285,54)],20)[1:]+[(225,60)],V=140,H=106)
# ---- Ziffern ----
G['0']=ring(270,350,192,298,V=152)
G['1']=U(stamm(230),clip(l((20,470),(270,690),fl=(1,0),V=130,H=140),0,C)).intersection(box(-50,0,309,C))
G['2']=U(S(ell(250,480,170,C-h-480,165,-8)+bez([(418,455),(400,350),(200,200),(95,70)],26)[1:],fl=(1,0),V=156,H=124),l((30,h),(470,h),fl=(0,1)))
G['3']=U(S(ell(235,508,168,C-h-508,150,-90),fl=(1,0),V=150,H=114),S(ell(235,(372+h)/2+2,185,(372-h)/2+2,90,-152),fl=(0,1),V=154,H=116),l((165,374),(260,374),fl=(1,0),H=112))
G['4']=clip(U(l((375,-10),(375,720)),l((330,730),(70,215),fl=(0,0),V=160,H=140),l((20,205),(520,205),fl=(0,1))),0,C)
G['5']=U(l((100,C-h),(440,C-h),fl=(0,1)),l((122,C),(108,330),fl=(0,0),V=140),S([(95,395)]+ell(240,232,185,170,118,-150)[1:],fl=(0,1),V=156,H=120))
G['6']=U(S(ell(272,232,184,170,0,360,n=80),V=152,H=116,fl=(0,0),zu=True),S(bez([(400,650),(200,640),(88,440),(88,232)],30),V=152,H=124,fl=(1,0)))
G['7']=clip(U(l((20,C-h),(480,C-h),fl=(1,0)),l((430,700),(170,-30),fl=(0,1),V=170,H=140)),0,C)
G['8']=U(S(ell(258,515,155,C-h-515,0,360,n=80),V=146,H=108,fl=(0,0),zu=True),S(ell(258,212,183,212-58,0,360,n=80),V=152,H=112,fl=(0,0),zu=True))
G['9']=af.rotate(G['6'],180,origin=(270,350))
# ---- Zeichen ----
pk=lambda x,y,r=70:korken(x,y,r)
G['.']=pk(90,84);G[':']=U(pk(90,84),pk(90,430));G['…']=U(*[pk(90+i*225,84) for i in range(3)])
komma=lambda x,y:U(pk(x,y),S(bez([(x+38,y),(x+40,y-90),(x-5,y-150),(x-55,y-185)],14),V=84,H=70,fl=(0,0)))
G[',']=komma(90,84);G[';']=U(komma(90,84),pk(90,430))
G['!']=U(pk(95,84),S([(95,265),(95,C)],V=150,fl=(0,1),f=.32))
G['?']=U(pk(215,84),S(ell(222,520,160,C-h-520,165,-40)+bez([(345,455),(290,370),(215,370),(215,262)],20)[1:],V=150,H=122,fl=(1,1)))
G['¡']=af.rotate(G['!'],180,origin=(95,300));G['-']=l((20,285),(290,285),H=126);G['‑']=G['-'];G['–']=l((20,285),(470,285),H=116);G['—']=l((20,285),(760,285),H=112);G['−']=l((40,330),(450,330),H=116)
G['+']=U(l((40,330),(450,330),H=116),l((245,125),(245,535),V=122));G['×']=af.rotate(af.scale(G['+'],.88,.88),45);G['=']=U(l((40,430),(450,430),H=100),l((40,225),(450,225),H=100));G['·']=pk(90,300,70);G['•']=pk(110,320,110)
G['/']=l((40,-60),(330,760),V=130);G['\\']=l((330,-60),(40,760),V=130);G['|']=l((60,-120),(60,780),V=100);G['_']=l((0,-110),(480,-110),H=80)
G['(']=S(bez([(250,790),(20,520),(20,130),(250,-140)],40),V=122,H=110,f=.05);G[')']=af.scale(G['('],-1,1,origin=(135,0))
G['[']=U(l((60,-140),(60,790),V=112),l((20,735),(230,735),H=100,fl=(0,1)),l((20,-85),(230,-85),H=100,fl=(0,1)));G[']']=af.scale(G['['],-1,1,origin=(120,0))
q1=lambda x,y:affk(x,y,0);
def affk(x,y,d):
    g=U(korken(x,y,64),S(bez([(x+26,y),(x+30,y-70),(x-4,y-115),(x-45,y-140)],12),V=66,H=56,fl=(0,0)));return af.rotate(g,180,origin=(x,y)) if d else g
G['’']=affk(80,640,0);G["'"]=S([(65,470),(65,C)],V=112,fl=(0,1),f=.25);G['‘']=affk(80,560,1);G['‚']=affk(80,66,0);G['„']=U(affk(80,66,0),affk(250,66,0));G['“']=U(affk(80,560,1),affk(250,560,1));G['”']=U(affk(80,640,0),affk(250,640,0));G['"']=U(S([(65,470),(65,C)],V=108,fl=(0,1),f=.25),S([(230,470),(230,C)],V=108,fl=(0,1),f=.25))
def spitz(x,d):return U(l((x+d*70,470),(x-d*50,300),V=110,H=100,fl=(1,0)),l((x+d*70,130),(x-d*50,300),V=110,H=100,fl=(1,0)))
G['‹']=spitz(110,1);G['›']=spitz(110,-1);G['«']=U(spitz(110,1),spitz(300,1));G['»']=U(spitz(110,-1),spitz(300,-1));G['<']=af.scale(spitz(110,1),1.5,1.1);G['>']=af.scale(spitz(110,-1),1.5,1.1)
G['€']=U(S(ell(350,350,238,298,50,310),V=152,H=120),l((10,430),(430,430),H=84),l((10,275),(400,275),H=84))
G['$']=U(Ss(480,0,C,146,112),l((240,-85),(240,785),V=84,fl=(0,0)).difference(box(-10,120,500,580)))
G['%']=U(S(ell(160,530,105,125,0,360),V=100,H=84,fl=(0,0),zu=True),S(ell(560,170,105,125,0,360),V=100,H=84,fl=(0,0),zu=True),l((190,-20),(530,720),V=112))
G['&']=clip(U(S(ell(260,540,120,C-54-540,-60,240),V=128,H=108,fl=(0,0)),S(bez([(205,440),(300,300),(420,140),(560,-40)],30),V=165,H=140,fl=(0,1)),S(bez([(318,440),(60,330),(30,200),(95,120)],24)+bez([(95,120),(180,10),(430,20),(500,340)],36)[1:],V=140,H=112,fl=(0,1))),0,C)
G['#']=U(l((150,20),(220,680),V=100),l((360,20),(430,680),V=100),l((20,470),(570,470),H=92),l((10,235),(550,235),H=92))
G['*']=U(*[af.rotate(l((150,470),(150,720),V=84,f=.25),a,origin=(150,570)) for a in(0,72,144,216,288)]);G['°']=S(ell(130,590,82,82,0,360),V=74,H=68,fl=(0,0),zu=True)
G['@']=U(S(ell(400,280,335,330,-60,260),V=96,H=84,fl=(1,1)),af.translate(af.scale(G['a'],.62,.62,origin=(0,0)),250,115))
for z,b in(('Ä','A'),('Ö','O'),('Ü','U')):
    m=(G[b].bounds[0]+G[b].bounds[2])/2;G[z]=U(G[b],korken(m-122,842,60),korken(m+122,842,60))
for z,b in(('ä','a'),('ö','o'),('ü','u')):
    m=(G[b].bounds[0]+G[b].bounds[2])/2;G[z]=U(G[b],korken(m-116,682,57),korken(m+116,682,57))
G['ẞ']=U(stamm(v),S([(v,430)]+ell(265,455,186,C-h-455,180,40)[1:]+bez([(420,590),(330,500),(270,430),(330,400)],12)[1:]+bez([(330,400),(540,340),(520,50),(290,62)],22)[1:]+[(250,62)],fl=(0,1),V=150,H=118))
for z,b,d in(('é','e',1),('è','e',0),('á','a',1),('É','E',1)):
    m=(G[b].bounds[0]+G[b].bounds[2])/2;y=G[b].bounds[3]+55;G[z]=U(G[b],l((m-20,y),(m+80,y+130),V=110,H=100) if d else l((m+20,y),(m-80,y+130),V=110,H=100))
# ---- Feinschliff: weiche Ecken, kleine Schieflage von Hand ----
DICK=21
ZART=set("@#%*°&$€()[]/|_-–—−+=×‹›«»<>'\"„“”‚‘’")
def glatt(ch,g):
    """fetter machen, wieder auf Schilderhöhe bringen, Ecken abrunden"""
    d=9 if ch in ZART else DICK;g=g.buffer(d,16);k=C/(C+2*d);g=af.scale(g,.985,k,origin=(0,0));g=af.translate(g,0,d*k)
    r=13;return g.buffer(-r,16).buffer(2*r,16).buffer(-r,16)
import shapely
def wackel(ch,g):
    """Jeder Buchstabe steht ein bisschen anders: gekippt, oben breiter oder schmaler, mal höher, mal tiefer"""
    rnd=random.Random(ord(ch.lower())*13+5+(ch.isupper()));z=ch in'0123456789'
    if not(ch.isalnum()):return g
    cx=(g.bounds[0]+g.bounds[2])/2;t=rnd.uniform(.02,.085)*(1 if rnd.random()<.72 else -1);h=g.bounds[3]
    g=shapely.transform(g,lambda P:__import__('numpy').column_stack([cx+(P[:,0]-cx)*(1+t*(P[:,1]/h-.4)),P[:,1]]))
    a=.45 if z else 1;g=af.skew(g,rnd.uniform(-2.6,2.6)*a,0,origin=(cx,0));g=af.rotate(g,rnd.uniform(-1.9,1.9)*a,origin=(cx,h/2));return af.translate(g,0,rnd.uniform(-9,9)*a)
def kaputt(ch,g):
    """Abgeplatzte Stellen und Risse wie bei altem Schilderlack"""
    rnd=random.Random(ord(ch)*31+11);a,b,c,d=g.bounds;F=[];rand=g.boundary;n=max(2,int(rand.length/620))
    for i in range(n):
        p=rand.interpolate(rnd.random()*rand.length);r=rnd.uniform(13,30);k=rnd.randint(6,9);F.append(Polygon([(p.x+math.cos(t*2*math.pi/k+rnd.uniform(-.25,.25))*r*rnd.uniform(.55,1.3),p.y+math.sin(t*2*math.pi/k)*r*rnd.uniform(.5,1.2)) for t in range(k)]).buffer(0))
    for i in range(max(1,int(g.area/52000))):
        x,y=rnd.uniform(a,c),rnd.uniform(b,d);w=rnd.uniform(-.5,.5)+rnd.choice([0,1.2]);P=[(x,y)];L=rnd.uniform(70,170)
        for t in range(5):w+=rnd.uniform(-.55,.55);P.append((P[-1][0]+math.cos(w)*L/5,P[-1][1]+math.sin(w)*L/5))
        from shapely.geometry import LineString
        F.append(LineString(P).buffer(rnd.uniform(2.6,4.6)))
    for i in range(int(g.area/13000)):
        F.append(Point(rnd.uniform(a,c),rnd.uniform(b,d)).buffer(rnd.uniform(3,7),4))
    e=g.difference(unary_union(F)).buffer(0);t=list(e.geoms) if e.geom_type=='MultiPolygon' else[e];return MultiPolygon([q for q in t if q.area>900])
def bau(ch):
    g=glatt(ch,G[ch]).buffer(0);return wackel(ch,g)
