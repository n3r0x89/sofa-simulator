#!/usr/bin/env python3
"""Macht aus vorhandenen Bildern kleine Icons im Aufkleber-Look (dunkle Kontur) -> story/sprites/em_<name>.webp"""
import os
from PIL import Image, ImageFilter
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
V=f'{R}/v2/sprites/'
Q=dict(waschbaer='wbf_0',baum='xtree_1',tv='tv_crt',handy='st_handy',kippen='cigpack',brief='st_brief',katze='pet_cat_0',hamster='pet_hamc_0',vogel='pet_birdc_0',gold='med_g',silber='med_s',bronze='med_b',dose='med_t',kuehl='fridge',katalog='catalog',korb='basket_3',zocken='controller',taube='pigeon',kacke='poop_m',sekt='sekt_full',geld='money_pile',poster='poster_1',buch='stash_book',los='lotto_0',schoko='choco',chips='chips',fernbed='remote',kissen='massage',kuckuck='st_kuckuck',pokal='pokal',kakerlake='roach',ziel='dart_0',anlage='stereo_0',kobold='kobold_0',paket='parcel_0',rudi='beer_0',pizza='pizza_0',astro='tv_astro',kasse='st_jc',puke='puke',heft='mag',lampe='lava',**{f'z{i}':f'zod_{i}' for i in range(12)})
def icon(src,out,kopf=0,n=128):
    q=Image.open(src).convert('RGBA');q=q.crop(q.getbbox())
    if kopf:q=q.crop((0,0,q.width,int(q.height*kopf)));q=q.crop(q.getbbox())
    q.thumbnail((n-14,n-14),Image.LANCZOS);b=Image.new('RGBA',(n,n));b.paste(q,((n-q.width)//2,(n-q.height)//2),q)
    a=b.split()[3].point(lambda v:255 if v>110 else 0).filter(ImageFilter.MaxFilter(7)).filter(ImageFilter.GaussianBlur(.8))
    k=Image.new('RGBA',(n,n),(26,12,8,255));k.putalpha(a);k.alpha_composite(b);k.save(out,quality=88)
if __name__=='__main__':
    for k,s in Q.items():
        src=V+s+'.webp'
        if not os.path.exists(src):print('fehlt',s);continue
        icon(src,f'{R}/story/sprites/em_{k}.webp',{'waschbaer':.6,'kobold':.5,'paket':.5,'rudi':.45,'pizza':.5}.get(k,0))
    for k,n in (('mann','guenther'),('frau','chantale')):icon(f'{R}/block/img/{n}.webp',f'{R}/story/sprites/em_{k}.webp')
