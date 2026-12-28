"""Runtergekommen: angeschlagene Ecken, Risse, verrutschte Bruchstücke, abgeplatzter Lack. Nichts läuft runter."""
import math,random
from shapely.geometry import Polygon,MultiPolygon,Point,LineString
from shapely.ops import unary_union,split
from shapely import affinity as af
def teile(g):return [q for q in(g.geoms if hasattr(g,'geoms') else [g]) if q.geom_type=='Polygon']
def scherbe(rnd,x,y,r,k=None,st=1,w=0):
    """kantiges Stück"""
    k=k or rnd.randint(5,8);A=sorted((i+rnd.uniform(-.33,.33))*6.283/k for i in range(k))
    return af.rotate(Polygon([(x+math.cos(a)*r*st*rnd.uniform(.55,1.2),y+math.sin(a)*r*rnd.uniform(.55,1.2)) for a in A]).buffer(0),w,origin=(x,y))
def zacken(rnd,p,q,amp,n):
    P=[]
    for i in range(n+1):
        t=i/n;o=0 if i in(0,n) else rnd.uniform(-amp,amp);dx,dy=q[0]-p[0],q[1]-p[1];m=math.hypot(dx,dy) or 1
        P.append((p[0]+dx*t-dy/m*o,p[1]+dy*t+dx/m*o))
    return P
def ecken(g):
    R=[]
    for q in teile(g):
        c=list(q.exterior.simplify(9).coords)[:-1];n=len(c)
        for i in range(n):
            a,b,d=c[i-1],c[i],c[(i+1)%n];u=math.atan2(a[1]-b[1],a[0]-b[0]);v=math.atan2(d[1]-b[1],d[0]-b[0]);w=abs((u-v+math.pi)%(2*math.pi)-math.pi)
            if w<2.35 and g.contains(Point(b[0]+(math.cos(u)+math.cos(v))*9,b[1]+(math.sin(u)+math.sin(v))*9)):R.append(b)
    return R
def siff(g,saat,stufe):
    rnd=random.Random(saat);a,b,c,d=g.bounds;gross=(c-a)*(d-b)>90000;F=[];rand=g.boundary;flaeche=g.area
    def kante(n,r0,r1):
        for _ in range(n):
            p=rand.interpolate(rnd.random()*rand.length);F.append(scherbe(rnd,p.x,p.y,rnd.uniform(r0,r1),st=rnd.uniform(.8,1.6),w=rnd.uniform(0,180)))
    E=ecken(g);rnd.shuffle(E)
    if not stufe:
        if gross:
            for x,y in E[:rnd.choice([1,1,2])]:F.append(scherbe(rnd,x,y,rnd.uniform(17,27)))
            kante(rnd.randint(2,3),8,15)
        else:kante(1,7,11)
        e=g.difference(unary_union(F)).buffer(0);return MultiPolygon([q for q in teile(e) if q.area>900])
    if not gross:
        kante(3,7,14);e=g.difference(unary_union(F)).buffer(0);return MultiPolygon([q for q in teile(e) if q.area>300])
    # 1. Bruch quer durch, ein Stück ist verrutscht
    if rnd.random()<.75:
        y=b+(d-b)*rnd.choice([rnd.uniform(.2,.4),rnd.uniform(.6,.8)]);s=rnd.uniform(-90,90)
        L=LineString(zacken(rnd,(a-40,y-s),(c+40,y+s),15,11));lin=L.buffer(2.6,cap_style=2,join_style=2)
        S=[];h=rnd.choice([-1,1]);dx,dy,w=rnd.uniform(5,12)*h,rnd.uniform(-5,1),rnd.uniform(.5,1.6)*h
        oben=Polygon(list(L.coords)+[(c+40,d+200),(a-40,d+200)]).buffer(0)
        o=g.intersection(oben).difference(lin);u=g.difference(oben).difference(lin)
        m=((a+c)/2,y);g=unary_union([af.translate(af.rotate(o,w,origin=m),dx,dy+3),u]).buffer(0) if y>(b+d)/2 else unary_union([o,af.translate(af.rotate(u,w,origin=m),dx,0)]).buffer(0)
        rand=g.boundary
    # 2. Ecken abgestoßen, Kanten angeschlagen
    for x,y in ecken(g)[:0]+E[:rnd.choice([2,2,3])]:F.append(scherbe(rnd,x,y,rnd.uniform(24,42)))
    kante(max(4,int(rand.length/420)),9,22)
    # 3. Risse von der Kante nach innen, laufen dünn aus
    for _ in range(rnd.randint(2,3)):
        p=rand.interpolate(rnd.random()*rand.length);w=rnd.uniform(0,6.283);l=rnd.uniform(80,170);Z=zacken(rnd,(p.x-math.cos(w)*15,p.y-math.sin(w)*15),(p.x+math.cos(w)*l,p.y+math.sin(w)*l),13,6)
        for i in range(6):F.append(LineString(Z[i:i+2]).buffer(4.2*(1-i/7.5)))
    # 4. Lack abgeplatzt: Nest aus kantigen Flocken
    for _ in range(rnd.choice([1,1,2])):
        for v in range(12):
            x,y=rnd.uniform(a,c),rnd.uniform(b,d)
            if g.buffer(-22).contains(Point(x,y)):break
        w=rnd.uniform(0,180);F.append(scherbe(rnd,x,y,rnd.uniform(17,27),st=1.7,w=w))
        for v in range(7):F.append(scherbe(rnd,x+rnd.gauss(0,44),y+rnd.gauss(0,30),rnd.uniform(4,11),st=1.5,w=w))
    # 5. abgewetzt: feine Kratzer in eine Richtung und Körnung
    w=rnd.uniform(15,50)
    for _ in range(int(flaeche/30000)):
        x,y=rnd.uniform(a,c),rnd.uniform(b,d);l=rnd.uniform(25,75);F.append(af.rotate(LineString([(x-l,y),(x+l,y)]).buffer(1.9,1),w+rnd.uniform(-7,7)))
    for _ in range(int(flaeche/9000)):F.append(scherbe(rnd,rnd.uniform(a,c),rnd.uniform(b,d),rnd.uniform(3,6.5),5))
    e=g.difference(unary_union(F)).buffer(0);return MultiPolygon([q for q in teile(e) if q.area>380])
