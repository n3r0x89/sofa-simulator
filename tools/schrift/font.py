from schrift import *
from siff import siff
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.ttLib import TTFont
from fontTools.feaLib.builder import addOpenTypeFeaturesFromString as fea
RUND_L='COQGcdeoqgaö0689ÖäÄ€@';RUND_R='BDOQbopeöDÖ0ß3589P)';SCH='AVWYvwyTXx7/'
def rand(ch,seite):
    if ch in SCH:return 6
    if ch in(RUND_L if seite=='l' else RUND_R):return 18
    if ch in'.,:;…!i':return 24
    return 27
def mach(name,stil,datei,alt):
    order=['.notdef','space','nbsp'];cm={32:'space',160:'nbsp',0x202F:'space'};gl={};hm={}
    p=TTGlyphPen(None);
    for r in([(60,0),(60,700),(440,700),(440,0)],[(130,70),(370,70),(370,630),(130,630)]):
        p.moveTo(r[0]);[p.lineTo(q) for q in r[1:]];p.closePath()
    gl['.notdef']=p.glyph();hm['.notdef']=(500,60);e=TTGlyphPen(None).glyph();gl['space']=e;gl['nbsp']=e;hm['space']=hm['nbsp']=(250,0)
    ab=[]
    for ch in G:
        roh=bau(ch);a=roh.bounds;lb,rb=rand(ch,'l'),rand(ch,'r');adv=round(a[2]-a[0]+lb+rb)
        for v in((0,1) if ch.isalnum() else(0,)):
            g=af.translate(siff(roh,ord(ch)*97+v*31+7,alt),lb-a[0],0).simplify(1.2)
            n='uni%04X'%ord(ch)+('.b' if v else '');p=TTGlyphPen(None)
            for q in(g.geoms if hasattr(g,'geoms') else[g]):
                for ringe,innen in[(q.exterior,0)]+[(k,1) for k in q.interiors]:
                    P=[(round(x),round(y)) for x,y in ringe.coords[:-1]];P=[m for m,b in zip(P,P[1:]+P[:1]) if m!=b]
                    if len(P)<3:continue
                    ar=sum(m[0]*b[1]-b[0]*m[1] for m,b in zip(P,P[1:]+P[:1]))
                    if(ar>0)!=bool(innen):P.reverse()
                    p.moveTo(P[0]);[p.lineTo(t) for t in P[1:]];p.closePath()
            o=p.glyph();gl[n]=o;order.append(n);hm[n]=(adv,round(g.bounds[0]))
            if v:ab.append(n)
            else:cm[ord(ch)]=n
    fb=FontBuilder(1000,isTTF=True);fb.setupGlyphOrder(order);fb.setupCharacterMap(cm);fb.setupGlyf(gl);fb.setupHorizontalMetrics(hm);fb.setupHorizontalHeader(ascent=930,descent=-230)
    fb.setupNameTable({'familyName':name,'styleName':stil,'uniqueFontIdentifier':f'WTGames89-{name}-{stil}-1.1','fullName':f'{name} {stil}'if stil!='Regular'else name,'psName':name.replace(' ','')+'-'+stil,'version':'Version 1.100','designer':'WT Games89','manufacturer':'WT Games89','copyright':'Copyright 2026 WT Games89'})
    fb.setupOS2(sTypoAscender=930,sTypoDescender=-230,sTypoLineGap=0,usWinAscent=950,usWinDescent=250,sxHeight=X,sCapHeight=C,usWeightClass=900,fsType=0);fb.setupPost()
    u=lambda s:'['+' '.join('uni%04X'%ord(c)+x for c in s for x in(('','.b') if c.isalnum() else('',)))+']'
    fea(fb.font,f"""@a=[{" ".join(x[:-2] for x in ab)}]; @b=[{" ".join(ab)}];
feature calt {{ sub @a @a' by @b; }} calt;
feature kern {{
 pos {u('AÄ')} {u('VWYT')} -58; pos {u('VWYT')} {u('AÄ')} -62; pos {u('LÄA')} {u('T')} -55; pos {u('L')} {u('VWY')} -60;
 pos {u('TVWY')} {u('aäoöecdgqsu')} -48; pos {u('FP')} {u('AÄaä')} -45; pos {u('TVWYFPvwyr')} {u('.,…')} -62; pos {u('OÖDQ')} {u('AÄVWYTX')} -20;
 pos {u('kKxX')} {u('oöecOCGÖ')} -26; pos {u('rf')} {u('aäoöecdgq')} -18; pos {u('ao')} {u('vwy')} -14; pos {u('AÄ')} {u('vwyCGOÖ')} -22;
}} kern;""")
    fb.save(datei+'.ttf');f=TTFont(datei+'.ttf');f.flavor='woff2';f.save(datei+'.woff2');f=TTFont(datei+'.ttf');f.flavor='woff';f.save(datei+'.woff')
if __name__=='__main__':
    mach('Assi Schild','Regular','AssiSchild',0);mach('Assi Schild Kaputt','Regular','AssiSchildKaputt',1);import os;print({f:os.path.getsize(f) for f in os.listdir('.') if f[:4]=='Assi'},len(G))
