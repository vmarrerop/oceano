((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,F,E,B={aRG:function aRG(){},ani:function ani(){},abY:function abY(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},aYY:function aYY(){},aYX:function aYX(){},Hc:function Hc(d,e,f){var _=this
_.b=_.w=null
_.c=!1
_.yV$=d
_.d6$=e
_.aN$=f
_.a=null},Rv:function Rv(d,e,f,g,h,i,j){var _=this
_.aC=d
_.y1=e
_.y2=f
_.cW$=g
_.au$=h
_.d0$=i
_.b=_.dy=null
_.c=0
_.y=_.d=null
_.z=!0
_.Q=null
_.as=!1
_.at=null
_.ay=$
_.ch=j
_.CW=!1
_.cx=$
_.cy=!0
_.db=!1
_.dx=$},SO:function SO(d,e,f){this.f=d
this.d=e
this.a=f},ns:function ns(d,e,f){this.c=d
this.a=e
this.b=f},
c8b(d,e,f,g){var x=A.ja(e,y.E)
C.c.eJ(e,0,new B.aZf())
C.c.eJ(e,0,new B.aZg())
return new B.ug(x)},
c8a(d){var x,w,v,u,t,s,r,q=y.S,p=A.C(q,q)
for(q=d.length,x=0;x<d.length;d.length===q||(0,A.p)(d),++x){w=d[x]
v=C.h.b7(w.b,10)*10
u=p.h(0,v)
if(u==null)u=0
p.q(0,v,u+w.a)}q=p.$ti.j("bh<1>")
t=A.a4(new A.bh(p,q),q.j("T.E"))
C.c.iw(t)
q=A.a([],y.Y)
for(u=t.length,x=0;x<t.length;t.length===u||(0,A.p)(t),++x){s=t[x]
r=p.h(0,s)
r.toString
q.push(new A.alL(s,r))}return q},
bCa(d,e){var x=0,w=A.G(y.Z),v,u,t,s,r,q,p,o,n,m
var $async$bCa=A.H(function(f,g){if(f===1)return A.D(g,w)
for(;;)switch(x){case 0:o=C.h.t(3,1,6)
if(e<=0)A.V(A.iJ(e,"aphiaId","Debe ser positivo"))
n=C.aK
m=C.aq
x=3
return A.t(A.ez(d,A.hl("https","api.obis.org","/v3/occurrence/grid/"+C.h.t(o,1,6),A.aK(["taxonid",""+e],y.N,y.bJ)),C.bu,4194304,C.jD),$async$bCa)
case 3:u=n.dQ(m.dP(g.a),null)
t=y.P
if(!t.b(u)||!y.j.b(u.h(0,"features")))throw A.u(D.adh)
s=A.a([],y.I)
for(r=J.a3(y.j.a(u.h(0,"features")));r.p();){q=r.gC()
if(!t.b(q))continue
p=B.cdx(q)
if(p!=null)s.push(p)}t=Date.now()
v=B.c8b(e,s,new A.b0(t,0,!1).bY(),o)
x=1
break
case 1:return A.E(v,w)}})
return A.F($async$bCa,w)},
bCb(f1,f2){var x=0,w=A.G(y.b),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0
var $async$bCb=A.H(function(f4,f5){if(f4===1)return A.D(f5,w)
for(;;)switch(x){case 0:if(f2<=0)throw A.u(A.iJ(f2,"aphiaId","Debe ser positivo"))
c2=y.N
c3=A.aK(["taxonid",""+f2],c2,c2)
c4=A.hl("https","api.obis.org","/v3/statistics",c3)
c5=A.hl("https","api.obis.org","/v3/statistics/years",c3)
c6=A.hl("https","api.obis.org","/v3/statistics/env",c3)
u=null
t=null
c2=y.bX
c7=y.K
x=3
return A.t(A.bHm(new A.aa(A.ez(f1,c4,C.bu,65536,C.d2).ck(new B.bCc(),c2),B.au1(f1,c5,262144),B.au1(f1,c6,262144)),c2,c7,c7),$async$bCb)
case 3:c8=f5
c9=c8.a
u=c8.b
t=c8.c
d0=C.aK.dQ(C.aq.dP(c9),null)
c2=y.P
if(!c2.b(d0)||typeof d0.h(0,"records")!="number")throw A.u(D.acN)
d1=C.b.dF(A.c7(d0.h(0,"records")))
c7=A.bxT(d0.h(0,"datasets"))
if(c7!=null)C.b.dF(c7)
d2=d0.h(0,"yearrange")
c7=y.j
d3=null
d4=!1
d5=null
d6=!1
if(c7.b(d2)){d7=J.aU(d2)
if(d7.gI(d2)===2){d8=d7.h(d2,0)
d4=typeof d8=="number"
if(d4){A.c7(d8)
d3=d7.h(d2,1)
d6=typeof d3=="number"
d5=d8}}}if(d6){d9=A.c7(d4?d3:J.bP(d2,1))
if(isFinite(d5)&&isFinite(d9)){J.aj(d5)
C.b.dF(d9)}}s=A.a([],y.c)
if(u!=null)try{r=C.aK.dQ(C.aq.dP(u),null)
if(c7.b(r)){for(d6=J.a3(r),d7=y.f;d6.p();){q=d6.gC()
p=q
o=null
n=!1
m=null
l=!1
k=null
j=null
e0=!1
if(d7.b(p)){if(n)e1=o
else{n=!0
e2=p.h(0,"year")
o=e2
e1=e2}if(e1==null)e1=p.ab("year")
else e1=!0
if(e1){if(n)e1=o
else{n=!0
e2=p.h(0,"year")
o=e2
e1=e2}if(typeof e1=="number"){if(n)e1=o
else{n=!0
e2=p.h(0,"year")
o=e2
e1=e2}k=A.c7(e1)
if(l)e1=m
else{l=!0
e3=p.h(0,"records")
m=e3
e1=e3}if(e1==null)e1=p.ab("records")
else e1=!0
if(e1){if(l)e1=m
else{l=!0
e3=p.h(0,"records")
m=e3
e1=e3}if(typeof e1=="number"){if(l)e0=m
else{l=!0
e3=p.h(0,"records")
m=e3
e0=e3}j=A.c7(e0)
e0=isFinite(k)&&isFinite(j)&&j>=0}}}}}if(e0){e0=J.aj(k)
J.dR(s,new A.ame(J.aj(j),e0))}}J.av8(s,new B.bCd())}}catch(f3){}i=A.a([],y.v)
h=A.a([],y.F)
g=A.a([],y.A)
if(t!=null)try{f=C.aK.dQ(C.aq.dP(t),null)
if(c2.b(f)){if(c7.b(f.h(0,"depth")))for(c2=J.a3(c7.a(f.h(0,"depth"))),d6=y.f;c2.p();){e=c2.gC()
d=e
a0=null
a1=!1
a2=null
a3=!1
a4=null
a5=null
d7=!1
if(d6.b(d)){if(a1)e0=a0
else{a1=!0
e5=d.h(0,"from")
a0=e5
e0=e5}if(e0==null)e0=d.ab("from")
else e0=!0
if(e0){if(a1)e0=a0
else{a1=!0
e5=d.h(0,"from")
a0=e5
e0=e5}if(typeof e0=="number"){if(a1)e0=a0
else{a1=!0
e5=d.h(0,"from")
a0=e5
e0=e5}a4=A.c7(e0)
if(a3)e0=a2
else{a3=!0
e6=d.h(0,"records")
a2=e6
e0=e6}if(e0==null)e0=d.ab("records")
else e0=!0
if(e0){if(a3)e0=a2
else{a3=!0
e6=d.h(0,"records")
a2=e6
e0=e6}if(typeof e0=="number"){if(a3)d7=a2
else{a3=!0
e6=d.h(0,"records")
a2=e6
d7=e6}a5=A.c7(d7)
d7=isFinite(a4)&&isFinite(a5)&&a5>=0}}}}}if(d7)J.dR(i,new A.alR(a4,J.aj(a5)))}if(c7.b(f.h(0,"sst")))for(c2=J.a3(c7.a(f.h(0,"sst"))),d6=y.f;c2.p();){a6=c2.gC()
a7=a6
a8=null
a9=!1
b0=null
b1=!1
b2=null
b3=null
d7=!1
if(d6.b(a7)){if(a9)e0=a8
else{a9=!0
e7=a7.h(0,"sst")
a8=e7
e0=e7}if(e0==null)e0=a7.ab("sst")
else e0=!0
if(e0){if(a9)e0=a8
else{a9=!0
e7=a7.h(0,"sst")
a8=e7
e0=e7}if(typeof e0=="number"){if(a9)e0=a8
else{a9=!0
e7=a7.h(0,"sst")
a8=e7
e0=e7}b2=A.c7(e0)
if(b1)e0=b0
else{b1=!0
e8=a7.h(0,"records")
b0=e8
e0=e8}if(e0==null)e0=a7.ab("records")
else e0=!0
if(e0){if(b1)e0=b0
else{b1=!0
e8=a7.h(0,"records")
b0=e8
e0=e8}if(typeof e0=="number"){if(b1)d7=b0
else{b1=!0
e8=a7.h(0,"records")
b0=e8
d7=e8}b3=A.c7(d7)
d7=isFinite(b2)&&isFinite(b3)&&b3>=0}}}}}if(d7){d7=b2
J.dR(h,new A.amd(J.aj(b3),d7))}}if(c7.b(f.h(0,"sss")))for(c2=J.a3(c7.a(f.h(0,"sss"))),c7=y.f;c2.p();){b4=c2.gC()
b5=b4
b6=null
b7=!1
b8=null
b9=!1
c0=null
c1=null
d6=!1
if(c7.b(b5)){if(b7)d7=b6
else{b7=!0
e9=b5.h(0,"sss")
b6=e9
d7=e9}if(d7==null)d7=b5.ab("sss")
else d7=!0
if(d7){if(b7)d7=b6
else{b7=!0
e9=b5.h(0,"sss")
b6=e9
d7=e9}if(typeof d7=="number"){if(b7)d7=b6
else{b7=!0
e9=b5.h(0,"sss")
b6=e9
d7=e9}c0=A.c7(d7)
if(b9)d7=b8
else{b9=!0
f0=b5.h(0,"records")
b8=f0
d7=f0}if(d7==null)d7=b5.ab("records")
else d7=!0
if(d7){if(b9)d7=b8
else{b9=!0
f0=b5.h(0,"records")
b8=f0
d7=f0}if(typeof d7=="number"){if(b9)d6=b8
else{b9=!0
f0=b5.h(0,"records")
b8=f0
d6=f0}c1=A.c7(d6)
d6=isFinite(c0)&&isFinite(c1)&&c1>=0}}}}}if(d6){d6=c0
J.dR(g,new A.amc(J.aj(c1),d6))}}}}catch(f3){}c2=s
c7=Date.now()
new A.b0(c7,0,!1).bY()
A.ja(c2,y.a9)
c2=A.ja(B.c8a(c2),y.aK)
c7=A.ja(i,y.ar)
A.ja(h,y.cR)
A.ja(g,y.al)
v=new B.uf(d1,c2,c7)
x=1
break
case 1:return A.E(v,w)}})
return A.F($async$bCb,w)},
au1(d,e,f){return B.cex(d,e,f)},
cex(d,e,f){var x=0,w=A.G(y.K),v,u=2,t=[],s,r,q,p,o
var $async$au1=A.H(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:u=4
s=null
x=7
return A.t(A.ez(d,e,C.bu,f,C.d2),$async$au1)
case 7:r=h
s=r.a
q=s
v=q
x=1
break
u=2
x=6
break
case 4:u=3
o=t.pop()
v=null
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.E(v,w)
case 2:return A.D(t.at(-1),w)}})
return A.F($async$au1,w)},
cdx(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=d.h(0,"properties"),h=d.h(0,"geometry"),g=y.P
if(!g.b(i)||!g.b(h))return j
x=i.h(0,"n")
if(typeof x!="number"||!isFinite(x)||x<=0)return j
w=h.h(0,"coordinates")
if(J.k(h.h(0,"type"),"Polygon")&&y.j.b(w)&&J.ho(w))v=y.aL.a(J.mN(w))
else{g=!1
if(J.k(h.h(0,"type"),"Point"))if(y.j.b(w)){g=J.aU(w)
g=g.gI(w)>=2&&typeof g.h(w,0)=="number"&&typeof g.h(w,1)=="number"}if(g){g=J.aU(w)
u=A.c7(g.h(w,0))
t=A.c7(g.h(w,1))
if(!isFinite(u)||!isFinite(t)||t<-90||t>90)return j
s=u>=-180&&u<180?u:C.b.G(u+180,360)-180
return new B.ws(new A.CR([s,t,t,s]),C.b.dF(x))}v=j}if(v==null||J.c2(v)<3)return j
for(g=J.a3(v),r=y.j,q=1/0,p=-1/0,o=1/0,n=-1/0;g.p();){m=g.gC()
if(r.b(m)){l=J.aU(m)
l=l.gI(m)<2||typeof l.h(m,0)!="number"||typeof l.h(m,1)!="number"}else l=!0
if(l)continue
l=J.aU(m)
u=A.c7(l.h(m,0))
t=A.c7(l.h(m,1))
if(!isFinite(u)||!isFinite(t))continue
if(t<q)q=t
if(t>p)p=t
if(u<o)o=u
if(u>n)n=u}if(!isFinite(q)||!isFinite(o)||q<-90||p>90)return j
g=o+n
if(n-o>180)C.b.G((g+360)/2+180,360)
else{k=g/2
if(!(k>=-180&&k<180))C.b.G(k+180,360)}return new B.ws(new A.CR([n,p,q,o]),C.b.dF(x))},
ws:function ws(d,e){this.b=d
this.c=e},
ug:function ug(d){this.c=d},
aZf:function aZf(){},
aZg:function aZg(){},
uf:function uf(d,e,f){this.b=d
this.r=e
this.w=f},
bCc:function bCc(){},
bCd:function bCd(){},
chL(d,e){var x,w={},v=new B.bEb(A.a([],y.k),e),u=w.a=0,t=new B.bEa(w,e,v,new B.bE9(v)),s=A.a([],y.T)
for(x=d.length;u<d.length;d.length===x||(0,A.p)(d),++u)s.push(t.$1(d[u]))
return s},
bEb:function bEb(d,e){this.a=d
this.b=e},
bE9:function bE9(d){this.a=d},
bEa:function bEa(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
awq:function awq(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
b4b:function b4b(d){this.a=d},
b4c:function b4c(){},
b4e:function b4e(d){this.a=d},
b4d:function b4d(d){this.a=d},
ac8:function ac8(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aZi:function aZi(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
aZh:function aZh(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
apQ:function apQ(d,e){this.c=d
this.a=e},
bsn:function bsn(d,e){this.a=d
this.b=e},
bsm:function bsm(d,e,f){this.a=d
this.b=e
this.c=f},
aq8:function aq8(d,e,f){this.c=d
this.d=e
this.a=f},
btn:function btn(){},
c3n(d,e,f,g,h,i,j){var x=new B.azd(A.a([],y.Q),A.a([],y.M))
x.ayF(d,e,f,g,h,i,j,{})
return x},
c3o(d,e){A:{break A}return 78},
kx:function kx(){},
xE:function xE(d){this.a=d},
A8:function A8(d){this.a=d},
pE:function pE(d,e){this.a=d
this.b=e},
azd:function azd(d,e){var _=this
_.a=$
_.b=d
_.c=e
_.d=$},
aze:function aze(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
azf:function azf(d){this.a=d},
azh:function azh(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
azg:function azg(d){this.a=d},
bSW(d){var x
A:{if(d instanceof B.xE){x=new A.au(d.a,y.h)
break A}if(d instanceof B.A8){x=new A.au(d.a.b,y.W)
break A}if(d instanceof B.pE){x=new A.au(d.a.a,y.W)
break A}x=null}return x},
MJ:function MJ(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
VG:function VG(d,e,f){var _=this
_.d=d
_.e=e
_.f=f
_.r=$
_.w=0
_.c=_.a=null},
b7H:function b7H(d){this.a=d},
b7P:function b7P(d){this.a=d},
b7N:function b7N(d){this.a=d},
b7O:function b7O(d){this.a=d},
b7M:function b7M(d){this.a=d},
b7K:function b7K(d){this.a=d},
b7L:function b7L(d,e,f){this.a=d
this.b=e
this.c=f},
b7J:function b7J(d,e){this.a=d
this.b=e},
b7I:function b7I(d,e){this.a=d
this.b=e},
ash:function ash(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
asm:function asm(d,e,f){this.c=d
this.d=e
this.a=f},
aj4:function aj4(d,e,f){this.c=d
this.d=e
this.a=f},
afZ:function afZ(d){this.a=d},
adV:function adV(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
b2h:function b2h(d,e){this.a=d
this.b=e},
b2g:function b2g(d,e,f){this.a=d
this.b=e
this.c=f},
b6m:function b6m(d){this.a=d
this.b=$},
b6n:function b6n(){},
b6q:function b6q(d){this.a=d},
b6r:function b6r(){},
b6p:function b6p(d){this.a=d},
b6o:function b6o(){},
b6l:function b6l(d){this.a=d},
arY:function arY(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.e=$
_.a=g},
Wy:function Wy(d,e,f){this.c=d
this.d=e
this.a=f},
bd1:function bd1(d,e,f){this.a=d
this.b=e
this.c=f},
a14:function a14(){},
a5V:function a5V(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aEl:function aEl(d){this.a=d},
aEk:function aEk(d,e){this.a=d
this.b=e},
aEh:function aEh(){},
aEi:function aEi(){},
aEj:function aEj(d,e){this.a=d
this.b=e},
ah5:function ah5(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
bbd:function bbd(d,e,f){this.a=d
this.b=e
this.c=f},
are:function are(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bvo:function bvo(d){this.a=d},
Pf:function Pf(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
Xl:function Xl(d){this.d=d
this.c=this.a=null},
bhL:function bhL(d){this.a=d},
bhK:function bhK(d){this.a=d},
bhJ:function bhJ(d){this.a=d},
bhI:function bhI(d,e,f){this.a=d
this.b=e
this.c=f},
bhH:function bhH(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bvK:function bvK(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
Pi:function Pi(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
Xm:function Xm(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=null
_.Q=_.z=$
_.c=_.a=null},
bhU:function bhU(d){this.a=d},
bhR:function bhR(d){this.a=d},
bhT:function bhT(d){this.a=d},
bhW:function bhW(d,e){this.a=d
this.b=e},
bhS:function bhS(d,e,f){this.a=d
this.b=e
this.c=f},
bhN:function bhN(d){this.a=d},
bhO:function bhO(d){this.a=d},
bhQ:function bhQ(d){this.a=d},
bhM:function bhM(d){this.a=d},
bhP:function bhP(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bhV:function bhV(d,e){this.a=d
this.b=e},
ajK:function ajK(d,e){this.c=d
this.a=e},
bjc:function bjc(d){this.a=d},
FV:function FV(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ajl:function ajl(){var _=this
_.c=_.a=_.f=_.e=_.d=null},
biL:function biL(d,e){this.a=d
this.b=e},
biM:function biM(d,e){this.a=d
this.b=e},
biN:function biN(d,e){this.a=d
this.b=e},
aG7:function aG7(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.d=$
_.e=null
_.f=0
_.y=_.x=_.w=_.r=$},
a8h:function a8h(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aNB:function aNB(d){this.a=d},
aNA:function aNA(d,e){this.a=d
this.b=e},
aNz:function aNz(d,e){this.a=d
this.b=e},
J_:function J_(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
biZ:function biZ(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
biY:function biY(d,e,f){this.a=d
this.b=e
this.c=f},
aj_:function aj_(d,e){this.c=d
this.a=e},
QA:function QA(d,e,f){this.c=d
this.d=e
this.a=f},
al0:function al0(){this.c=this.a=this.d=null},
bm5:function bm5(d,e){this.a=d
this.b=e},
bm4:function bm4(d,e){this.a=d
this.b=e},
bm3:function bm3(d){this.a=d},
bm2:function bm2(d){this.a=d},
chy(d,e){var x,w,v,u=A.jC(d.x),t=A.a([],y.m)
for(x=J.a3(e),w=d.a;x.p();){v=x.gC()
if(v.a!==w)t.push(new A.j(v,Math.abs(A.jC(v.x)-u)))}x=y.c8
A.o0(t,new B.bDU(),x)
w=A.a([],y.cS)
for(t=A.da(t,0,A.fe(4,"count",y.S),x),x=t.$ti,t=new A.b9(t,t.gI(0),x.j("b9<aB.E>")),x=x.j("aB.E");t.p();){v=t.d
w.push((v==null?x.a(v):v).a)}return w},
bRs(d,e,f,g,h,i,j,k,l,m,n,o){return new B.abA(o,d,g,f,n,e,m,k,i,l,j,h,null)},
bDU:function bDU(){},
WL:function WL(d,e){this.c=d
this.a=e},
Cb:function Cb(d,e,f){this.c=d
this.d=e
this.a=f},
abz:function abz(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
aYj:function aYj(d,e,f){this.a=d
this.b=e
this.c=f},
aYi:function aYi(d,e,f){this.a=d
this.b=e
this.c=f},
aYh:function aYh(d,e){this.a=d
this.b=e},
aYg:function aYg(){},
abB:function abB(d,e,f){this.c=d
this.d=e
this.a=f},
aYn:function aYn(d,e){this.a=d
this.b=e},
aYm:function aYm(d,e){this.a=d
this.b=e},
aYl:function aYl(d,e){this.a=d
this.b=e},
abC:function abC(d,e,f){this.c=d
this.d=e
this.a=f},
aYo:function aYo(d){this.a=d},
abA:function abA(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.z=l
_.Q=m
_.as=n
_.at=o
_.a=p},
caG(d,e,f,g){var x
if(f===1)return g.$0()
$.n()
x=A.o()
x.r=A.rT(0,0,0,f).gl()
d.dz(new A.i(0,0,0+e.a,0+e.b),x)
g.$0()
d.a.restore()},
SF:function SF(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
a_m:function a_m(d,e,f,g,h,i,j){var _=this
_.d=d
_.e=0
_.f=$
_.r=e
_.w=f
_.x=g
_.y=null
_.z=h
_.cJ$=i
_.aS$=j
_.c=_.a=null},
brJ:function brJ(d){this.a=d},
brD:function brD(d){this.a=d},
brI:function brI(d,e){this.a=d
this.b=e},
brM:function brM(){},
brK:function brK(d){this.a=d},
brL:function brL(d){this.a=d},
brQ:function brQ(d){this.a=d},
brO:function brO(d){this.a=d},
brN:function brN(d){this.a=d},
brE:function brE(d){this.a=d},
brF:function brF(d){this.a=d},
brG:function brG(d){this.a=d},
brH:function brH(d){this.a=d},
brP:function brP(d,e){this.a=d
this.b=e},
a_C:function a_C(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bsU:function bsU(d){this.a=d},
Wk:function Wk(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ah8:function ah8(){var _=this
_.e=_.d=$
_.c=_.a=null},
bkC:function bkC(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
apo:function apo(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
brB:function brB(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
a1U:function a1U(){},
cc1(d){var x=D.vu.h(0,d.a)
if(x==null)x=432
return new A.y(x,512/A.bFh(d)-80)},
c9j(d){var x
switch(d.a){case 0:x="1 \u20ac"
break
case 1:x="18 cm"
break
case 2:x="1,75 m"
break
default:x=null}return x},
bSI(d){var x
switch(d.a){case 0:x=1.05
break
case 1:x=0.84
break
case 2:x=0.34
break
default:x=null}return x},
chP(d){var x=C.c.hP(d,new B.bEi())
return x<0?d.length-1:x},
aPz(d,e){var x,w,v,u,t,s=new B.a8Z(d,e),r=C.b.aT(e),q=d.a,p=Math.min(r+1,q.length-1),o=e-r,n=d.a1O(r),m=Math.log(n/d.a1O(p))
s.c=n*Math.exp(-m*o)
x=Math.abs(m)<0.000001?o:(Math.exp(m*o)-1)/(Math.exp(m)-1)
w=d.e
v=w[r]
s.d=v+(w[p]-v)*x
u=A.r9(q[r].y)
t=A.r9(q[p].y)
s.e=A.r9(q[C.b.J(e)].y)
s.f=u==t?1:Math.abs(2*o-1)
return s},
bEi:function bEi(){},
aYI:function aYI(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.r=_.f=$},
aYJ:function aYJ(d){this.a=d},
a8Z:function a8Z(d,e){var _=this
_.a=d
_.b=e
_.f=_.e=_.d=_.c=$},
bsE(d,e,f,g,h){var x,w
d.by()
x=d.e
w=x==null?null:x.gae()
if(w instanceof A.R){x=w.gD()
w.lt(new A.i(0,0,0+x.a,0+x.b).bw(28))}},
SW:function SW(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.z=l
_.Q=m
_.as=n
_.at=o
_.ax=p
_.ay=q
_.a=r},
a_r:function a_r(d,e,f,g){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=!1
_.c=_.a=null},
bsG:function bsG(d){this.a=d},
bsF:function bsF(d){this.a=d},
bsD:function bsD(){},
bsy:function bsy(d,e,f){this.a=d
this.b=e
this.c=f},
bsz:function bsz(d,e){this.a=d
this.b=e},
bsA:function bsA(d){this.a=d},
bsB:function bsB(d,e){this.a=d
this.b=e},
bsC:function bsC(){},
aq0:function aq0(d,e,f){this.c=d
this.d=e
this.a=f},
bsW:function bsW(d,e){this.a=d
this.b=e},
as1:function as1(d,e){this.b=d
this.a=e},
aeo:function aeo(d,e,f){this.c=d
this.d=e
this.a=f},
b40:function b40(d){this.a=d},
chh(d,e,f,g,h,i,j){return new B.Pi(i,d,j,h,f,e,g,null)},
ciH(d,e,f,g,h,i,j,k,l,m,n,o,p,q){return new B.SW(q,f,d,h,g,p,e,i,o,m,k,n,l,j,null)},
ciG(d,e,f,g,h,i,j,k,l,m,n){return B.bRs(d,120,e,f,g,h,i,j,k,l,m,n)}},D,G
J=c[1]
A=c[0]
C=c[2]
F=c[7]
E=c[12]
B=a.updateHolder(c[4],B)
D=c[11]
G=c[9]
B.aRG.prototype={
ap1(d,e,f,g,a0,a1,a2,a3,a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=a3.a
h.toString
if(h<=0)return
$.n()
x=A.o()
h=new A.eT(a3.e,a3.b).aq(f.gl())
h.toString
x.r=h.gl()
w=A.o()
h=new A.eT(a3.r,a3.c).aq(f.gl())
h.toString
w.r=h.gl()
h=a4.a
switch(h){case 1:v=new A.j(x,w)
break
case 0:v=new A.j(w,x)
break
default:v=i}u=v.a
t=i
s=v.b
t=s
r=u
q=this.G_(g,a0,e,a1,a3)
v=q.b
p=a5.a
o=q.d
n=new A.i(q.a,v,p,o)
if(!n.gai(0))d.gbQ().b8(n,r)
m=new A.i(p,v,q.c,o)
if(!m.gai(0))d.gbQ().b8(m,t)
if(a2!=null){switch(h){case 0:l=a2.a<p
break
case 1:l=a2.a>p
break
default:l=i}k=l}else k=!1
if(k){j=A.o()
l=new A.eT(a3.f,a3.d).aq(f.gl())
l.toString
j.r=l.gl()
switch(h){case 0:h=new A.i(a2.a,v,p,o)
break
case 1:h=new A.i(p,v,a2.a,o)
break
default:h=i}if(!h.gai(0))d.gbQ().b8(h,j)}}}
B.ani.prototype={}
B.abY.prototype={
aru(d){var x=this.c
return d.yb(this.d,x,x)},
m(d){var x=this
return"SliverGridGeometry("+C.c.aG(A.a(["scrollOffset: "+A.z(x.a),"crossAxisOffset: "+A.z(x.b),"mainAxisExtent: "+A.z(x.c),"crossAxisExtent: "+A.z(x.d)],y.s),", ")+")"}}
B.aYY.prototype={}
B.aYX.prototype={}
B.Hc.prototype={
m(d){return"crossAxisOffset="+A.z(this.w)+"; "+this.avK(0)}}
B.Rv.prototype={
f5(d){if(!(d.b instanceof B.Hc))d.b=new B.Hc(!1,null,null)},
sarV(d){var x=this
if(x.aC===d)return
if(A.U(d)!==A.U(x.aC)||d.hk(x.aC))x.ak()
x.aC=d},
yj(d){var x=d.b
x.toString
x=y.l.a(x).w
x.toString
return x},
bN(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8=y.q.a(A.N.prototype.ga9.call(a6)),a9=a6.y1
a9.R8=!1
x=a8.d
w=x+a8.z
v=w+a8.Q
u=a6.aC.OX(a8)
t=u.a1o(w)
s=isFinite(v)?u.a1m(v):a7
if(a6.au$!=null){r=a6.ak8(t)
a6.uP(r,s!=null?a6.ak9(s):0)}else a6.uP(0,0)
q=u.FW(t)
if(a6.au$==null)if(!a6.X1(t,q.a)){p=u.XS(a9.gyi())
a6.dy=A.kh(a7,!1,a7,a7,p,0,0,0,p,a7)
a9.uY()
return}o=q.a
n=o+q.c
m=a6.au$
m.toString
m=m.b
m.toString
l=y.D
m=l.a(m).b
m.toString
k=m-1
m=y.l
j=a7
for(;k>=t;--k){i=u.FW(k)
h=i.c
g=a6.ana(a8.yb(i.d,h,h))
f=g.b
f.toString
m.a(f)
e=i.a
f.a=e
f.w=i.b
if(j==null)j=g
n=Math.max(n,e+h)}if(j==null){h=a6.au$
h.toString
h.hf(q.aru(a8))
j=a6.au$
h=j.b
h.toString
m.a(h)
h.a=o
h.w=q.b}h=j.b
h.toString
h=l.a(h).b
h.toString
k=h+1
h=A.I(a6).j("aE.1")
f=s!=null
for(;;){if(!(!f||k<=s)){d=!1
break}i=u.FW(k)
e=i.c
a0=a8.yb(i.d,e,e)
a1=j.b
a1.toString
g=h.a(a1).aN$
if(g!=null){a1=g.b
a1.toString
a1=l.a(a1).b
a1.toString
a1=a1!==k}else a1=!0
if(a1){g=a6.an8(a0,j)
if(g==null){d=!0
break}}else g.hf(a0)
a1=g.b
a1.toString
m.a(a1)
a2=i.a
a1.a=a2
a1.w=i.b
n=Math.max(n,a2+e);++k
j=g}m=a6.d0$
m.toString
m=m.b
m.toString
m=l.a(m).b
m.toString
a3=d?n:a9.YV(a8,t,m,o,n)
a4=a6.uM(a8,Math.min(x,o),n)
a5=a6.yf(a8,o,n)
a6.dy=A.kh(a5,a3>a4||x>0||a8.f!==0,a7,a7,a3,0,a4,0,a3,a7)
if(a3===n)a9.R8=!0
a9.uY()}}
B.SO.prototype={
aW(d){var x=new B.Rv(this.f,y.aO.a(d),A.C(y.S,y.x),0,null,null,A.aC())
x.aU()
return x},
b4(d,e){e.sarV(this.f)},
YU(d,e,f,g,h){var x
this.avL(d,e,f,g,h)
x=this.f.OX(d).XS(this.d.gyL())
return x}}
B.ns.prototype={
W(){return"SpeciesTrait."+this.b},
kq(d){var x
switch(this.a){case 0:x=d.z
break
case 1:x=C.wB.v(0,d.at)
break
case 2:x=d.y>4
break
default:x=null}return x}}
B.ws.prototype={}
B.ug.prototype={}
B.uf.prototype={}
B.awq.prototype={
apB(d,e){var x=this,w=x.e[d],v=w.a,u=w.b,t=x.d,s=(e+t)/x.b,r=x.c+t,q=v*s,p=u*r
return new A.i(q,p,q+((w.c-v)*s-t),p+((w.d-u)*r-t))},
OX(d){var x,w,v,u=A.a([],y.T)
for(x=this.e,w=d.w,v=0;v<x.length;++v)u.push(this.apB(v,w))
return new B.b4b(u)},
hk(d){var x=this
return d.b!==x.b||d.c!==x.c||d.d!==x.d||!A.de(d.a,x.a)}}
B.b4b.prototype={
XS(d){var x=this.a
return A.da(x,0,A.fe(d,"count",y.S),A.ah(x).c).eJ(0,0,new B.b4c())},
FW(d){var x=this.a[d],w=x.b,v=x.a
return new B.abY(w,v,x.d-w,x.c-v)},
a1o(d){var x=this.a,w=C.c.hP(x,new B.b4e(d))
return w<0?x.length-1:w},
a1m(d){return Math.max(0,C.c.vD(this.a,new B.b4d(d)))}}
B.ac8.prototype={
n(d){var x,w,v,u,t,s,r,q,p=this,o=A.P(d,C.B,y.w).w,n=A.al(d,C.w)
n=n==null?null:n.gah()
n=(n==null?C.t:n).a0(10)
x=A.A(d)
w=p.f===C.W&&!p.d
v=p.c
u=w?v.b:v.Q
t=A.ce(C.b.J(v.x))+" m"
s=p.d
r=s?34:18
s=s?124:90
q=p.e?". M\xedralo por dentro, capa a capa":""
return A.bW(new B.aZi(p,o.ax,r,s*(n/10),t,x.ok,u,w),null,v.d+", a unos "+t+". "+u+q,44,p.r,!1,p.w,18,C.aj,null)}}
B.apQ.prototype={
n(d){return A.bo(new B.bsn(this,A.A(d).ok.x.e6(C.dJ,12.5,1.4)))}}
B.aq8.prototype={
n(d){var x=null,w=this.c?1:0,v=A.P(d,C.B,y.w).w.ax?C.u:C.cp
return A.hN(new B.btn(),new A.cB(this.d,x),C.h7,v,x,x,new A.aR(x,w,y.be),y.i)}}
B.kx.prototype={}
B.xE.prototype={}
B.A8.prototype={}
B.pE.prototype={}
B.azd.prototype={
ayF(a8,a9,b0,b1,b2,b3,b4,b5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=b0-b1-b3
if(a7>820)x=4
else x=a7>560?3:2
a6.a!==$&&A.aT()
a6.a=x
w=a7/x
v=D.ax0[x-2]
u=A.bR(x,0,!1,y.i)
b5.a=24
t=new B.aze(b5,a6,u,b4,a7,b1)
s=A.a([],y.H)
if(a8.length>24)for(r=J.a3(a9);r.p();){q=r.gC()
p=q.a
if(p>=C.c.ga8(a8).x&&p<=C.c.gX(a8).x&&!C.c.bg(C.v1,new B.azf(q)))s.push(q)}o=new B.azh(a6,s,t,b2)
for(s=a8.length,r=w-10,q=r-8,p=a6.b,n=a6.c,m=w-14,l=null,k=0,j=0;j<a8.length;a8.length===s||(0,A.p)(a8),++j,k=d){i=a8[j]
h=i.x
g=A.ED(h)
if(g!==l){f=g.d
o.$1(f)
e=l==null?0:190
t.$4$above$below(new B.xE(g),f,e,128)
l=g
k=0}o.$1(h)
d=k+1
a0=v[C.h.G(k,x)]
a1=Math.max(76,Math.min(m,118+46*Math.log(i.y/0.3)/2.302585092994046))
f=C.iC.h(0,i.a)
a2=432/(512/(f==null?1.5:f)-80)
a3=Math.min(118,a1/a2)
f=a3+24
a4=new B.pE(i,new A.y(Math.min(a1,a3*a2)+24,f))
a5=b5.a=Math.max(b5.a,u[a0])
e=b1+w*a0
f=a5+(8+f+6+b4.$2(a4,q))
p.push(new A.YB(new A.i(e,a5,e+r,f),a4))
n.push(new A.Jq(h,b5.a+75))
u[a0]=f+4
b5.a=b5.a+208/x}x=Math.max(b5.a,C.c.bx(u,C.ba))+240
a6.d!==$&&A.aT()
a6.d=x
n.push(new A.Jq(C.c.gX(a8).x,x))},
b7Q(d){var x,w,v=this.c,u=C.c.hP(v,new B.azg(d))
if(u<0)return C.c.gX(v).a
if(u===0)return C.c.ga8(v).a
x=v[u-1]
w=v[u]
v=x.b
v=A.av(x.a,w.a,(d-v)/(w.b-v))
v.toString
return v}}
B.MJ.prototype={
Y(){return new B.VG(A.kP(0,!0,null,null),new A.bk(null,y.z),new A.aZ(0,$.ag(),y.G))},
EL(d){return this.r.$1(d)},
t5(d){return this.w.$1(d)}}
B.VG.prototype={
ap(){var x=this
x.axj()
x.d.a_(x.gaEh())
x.a55()},
aR(d){this.aZ(d)
if(d.f!=this.a.f)this.a55()},
i(){this.d.i()
var x=this.f
x.T$=$.ag()
x.L$=0
this.axi()},
d1(){},
gRs(){var x=$.a9.aC$.x.h(0,this.e).gae()
x.toString
y.cz.a(x)
return y.q.a(A.N.prototype.ga9.call(x)).e},
a6L(){var x,w,v,u,t=this
if(t.c==null)return
x=C.c.gc6(t.d.f)
w=x.at
w.toString
v=x.ax
v.toString
u=t.r
u===$&&A.b()
t.f.sl(C.b.h6(u.b7Q(w+v/2-t.gRs())))},
a55(){if(this.a.f==null)return
$.a9.ok$.push(new B.b7H(this))},
a54(d){var x,w,v=C.c.gc6(this.d.f),u=d.lo(0,this.gRs()),t=v.ax
t.toString
x=t-this.w
t=v.at
t.toString
if(u.b>=t-1&&u.d<=t+x+1)return
t=u.gan()
w=v.Q
w.toString
v.eO(C.b.t(t.b-x/2,0,w))},
n(d){return A.bo(new B.b7P(this))},
aOz(d,e,f){var x=A.a8G()
return A.f7(new B.SO(new B.b6l(e),new A.Bw(new B.b7L(this,d,f),d.b.length,!0,!0,!1,0,A.bES(),new B.b7M(d)),this.e),null,x)},
aOy(d,e,f){var x,w,v,u,t=null,s={}
s.a=null
s.a=d.a
x=d.b
w=B.bSW(x)
A:{if(x instanceof B.xE){v=new B.asm(x.a,f,t)
break A}if(x instanceof B.A8){v=new B.aj4(x.a,f,t)
break A}v={}
v.a=null
if(x instanceof B.pE){u=x.a
v.a=u
v=A.d_(!1,!1,new B.adV(x,f,this.a.EL(u.a),new B.b7I(v,this),t),t,t,t,t,!1,t,new B.b7J(s,this),t,t,t,!0)
break A}v=t}return new A.f8(new A.fy(e),A.ak(t,t,t,new A.A_(e,v,t),!0,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,new A.qp(e,t),t,t,t,t,t,t),w)}}
B.ash.prototype={
ar6(d){var x=null,w=this.b.e
w.toString
return A.aY(x,x,x,x,x,x,x,x,x,w.Dq(C.b.t(this.d*0.044,30,52),1.05,-0.6,D.awa),d.c)},
ao4(d){var x=null
return A.aY(x,x,x,x,x,x,x,x,x,this.b.y.Lg(D.Aw,15,D.pj),d.e)},
aoj(d){var x=null,w=this.b,v=w.z.Lg(C.br,13.5,D.pj),u=A.ce(C.b.J(d.a))
return A.aY(A.a([A.aY(x,x,x,x,x,x,x,x,x,w.x.ej(C.l,13.5),u+" m \xb7 "+d.b+"."),A.aY(x,x,x,x,x,x,x,x,x,x," "+d.c)],y.R),x,x,x,x,x,x,x,x,v,x)},
aoy(d,e){var x=null,w=this.b.f.rw(16,1.2,D.pj),v=d.d
return A.aY(x,x,x,x,x,x,x,x,x,w.bW(A.mI(this.a,v,w,e)),v)},
alb(d){var x=null,w=A.ce(C.b.J(d.x))
return A.aY(x,x,x,x,x,x,x,x,x,this.b.z.Lg(D.Aw,13,D.pj),w+" m")},
baC(d,e){var x,w,v,u=this
A:{if(d instanceof B.xE){x=d.a
w=u.aao(u.ar6(x),e,u.c.dd(0,1.5))+u.Ic(u.ao4(x),e)
break A}if(d instanceof B.A8){w=9+u.Ic(u.aoj(d.a),e)
break A}if(d instanceof B.pE){v=d.a
w=u.Ic(u.aoy(v,e),e)+u.Ic(u.alb(v),e)
break A}w=null}return w},
aao(d,e,f){var x,w=null,v=A.dr(w,w,w,w,d,C.ae,C.Z,w,f==null?this.c:f,C.al)
v.jn(e)
x=v.b.a.c.gb2()
v.i()
return Math.ceil(x)},
Ic(d,e){return this.aao(d,e,null)}}
B.asm.prototype={
n(d){var x=null,w=this.d,v=this.c
return A.ak(x,x,x,A.S(A.a([A.ak(x,x,x,new A.jP(A.fC(w.ar6(v),x,x,x,x,x,x,x,x),x),!1,x,x,x,!1,x,!1,x,x,!0,2,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x),A.fC(w.ao4(v),x,x,x,x,x,x,x,x)],y.p),C.q,x,C.f,C.i,0,C.k),!1,x,x,x,!1,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x)}}
B.aj4.prototype={
n(d){var x=null
return A.bs(new A.Y(D.aak,A.fC(this.d.aoj(this.c),x,x,x,x,x,x,x,x),x),x,x,D.b5i,C.M)}}
B.afZ.prototype={
a1(d,e){var x,w,v,u,t
$.n()
x=A.o()
x.r=D.a4p.gl()
for(w=e.a,v=d.a,u=0;u<w;u+=6){t=x.Z()
v.drawRect(A.bb(new A.i(u,0,u+3,1)),t)
t.delete()}},
b_(d){return!1}}
B.adV.prototype={
n(d){var x,w,v=this,u={}
u.a=u.b=null
x=v.c
w=u.b=x.a
u.a=x.b
return A.bW(new B.b2h(u,v),null,w.d+", a unos "+(A.ce(C.b.J(w.x))+" m"),44,v.e,!1,v.f,16,C.aj,null)}}
B.b6m.prototype={
gjN(){var x,w=this,v=w.b
if(v===$){x=C.c.eJ(w.a.b,0,new B.b6n())
w.b!==$&&A.af()
w.b=x
v=x}return v},
XS(d){return this.gjN()},
FW(d){var x=this.a.b[d].a,w=x.b,v=x.a
return new B.abY(w,v,x.d-w,x.c-v)},
a1o(d){var x=this.a.b,w=C.c.hP(x,new B.b6q(d))
if(w<0)w=x.length
return Math.max(0,C.c.vD(A.da(x,0,A.fe(w,"count",y.S),A.ah(x).c).fR(0),new B.b6r()))},
a1m(d){var x=this.a.b,w=C.c.ZK(x,new B.b6o(),C.c.vD(x,new B.b6p(d))+1)
return w<0?x.length-1:w}}
B.b6l.prototype={
OX(d){return this.a},
hk(d){return d.a!==this.a}}
B.arY.prototype={
gaEi(){var x,w,v,u,t,s,r,q=this,p=q.e
if(p===$){$.n()
x=A.o()
w=q.b
v=w.d
v===$&&A.b()
u=A.a([],y.O)
for(w=w.c,t=w.length,s=0;s<w.length;w.length===t||(0,A.p)(w),++s)u.push(A.px(w[s].a))
t=A.a([],y.n)
for(r=w.length,s=0;s<w.length;w.length===r||(0,A.p)(w),++s)t.push(w[s].b/v)
x.saf(A.bw(C.j,new A.c(0,v),u,t,C.m,null))
q.e!==$&&A.af()
q.e=x
p=x}return p},
a1(d,e){var x,w=this.c.$0(),v=e.b
if(w>=v)return
d.a.translate(0,w)
x=this.d
d.b8(new A.i(-x,Math.max(0,-w-x),e.a+x,v-w),this.gaEi())},
b_(d){return d.b!==this.b}}
B.Wy.prototype={
n(d){var x,w,v,u,t=null,s=A.A(d).ok,r=s.e
r.toString
x=this.d
w=r.e6(C.l,x?22:30,1.1)
v=s.z.e6(C.br,13,1.35)
r=C.F.A(x?0.94:0.72)
u=A.aV(18)
return A.bO(new A.kb(new A.be(new A.at(r,t,A.cG(C.bV,1),u,t,t,C.x),C.X,new A.fM(this.c,new B.bd1(this,w,v),t,t,y.aJ),t),t),!0,t)},
aNw(d,e,f,g,h){var x,w,v,u=null,t=A.al(d,C.w)
t=t==null?u:t.gah()
t=Math.max(1,(t==null?C.t:t).a0(10)/10)
x=A.a([A.w(A.ce(C.b.J(e))+" m",u,u,u,u,u,g,u,u,u,u)],y.p)
for(w=[f,A.bXr(e),A.bLi(e)],v=0;v<3;++v)x.push(new A.bj(w[v],u,h,u,u,u,u,u,u,u,u,u,u))
return A.cn(u,A.S(x,C.q,u,C.f,C.i,0,C.k),C.v,u,u,u,u,u,u,D.aay,u,u,186*t)}}
B.a14.prototype={
ap(){this.aM()
$.cp.cv$.a.R(0,this.gdh())},
i(){$.cp.cv$.a.O(0,this.gdh())
this.al()}}
B.a5V.prototype={
n(d){var x=null
return A.ak(x,x,x,new A.be(new A.at(D.a_i,x,A.cG(C.bV,1),E.rn,D.atW,x,C.x),C.X,A.es(C.a4,!0,x,A.f7(A.mU(E.rn,new A.ol(C.a_,new A.Y(C.Bz,A.bo(new B.aEl(this)),x),x)),x,x),C.v,x,0,x,x,x,x,x,C.ct),x),!0,x,x,x,!1,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,"Familias y filtros",x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x)},
aH0(d,e){var x,w,v,u,t,s,r,q,p,o,n=null,m=A.C(y.N,y.U)
for(x=this.c,w=J.cP(x),v=w.gac(x);v.p();){u=v.gC()
m.q(0,u.a,u)}t=A.aK([C.uj,w.gI(x)],y.C,y.S)
for(x=w.gac(x);x.p();)t.Ow(A.bOE(x.gC()),new B.aEh(),new B.aEi())
x=A.al(d,C.w)
x=x==null?n:x.gah()
s=e>=280*((x==null?C.t:x).a0(10)/10)?2:1
x=A.a([],y.p)
for(w=this.d,v=e<440,u=(e-2*(s-1))/s,r=0;r<10;++r){q=C.E9[r]
p=m.h(0,q.f)
o=t.h(0,q)
if(o==null)o=0
x.push(new A.a8(u,n,new B.ah5(q,p,o,q===w,v,new B.aEj(this,q),n),n))}return A.cf(C.J,x,C.aI,C.T,n,C.J,2,2)}}
B.ah5.prototype={
n(d){var x,w,v,u,t,s=this,r=A.A(d).ok.x
r.toString
x=s.r
w=x?13:14
v=s.f
u=r.e6(v?C.H:C.n,w,1.2)
t=x?D.aWa:D.aWf
r=s.e
x=r===1?"especie":"especies"
return A.bW(new B.bbd(s,t,u),null,s.c.c+", "+r+" "+x,44,null,v,s.w,14,C.f5,null)}}
B.are.prototype={
n(d){var x=this
return A.bW(new B.bvo(x),null,x.c.c,44,null,x.d,x.e,14,C.kG,null)}}
B.Pf.prototype={
Y(){return new B.Xl(new A.G7("Familias y filtros"))},
EX(d){return this.f.$1(d)}}
B.Xl.prototype={
bj(){var x,w=this
w.c3()
x=w.c
x.toString
if(!A.b09(x).a&&w.d.gEu())$.a9.ok$.push(new B.bhL(w))},
xg(d){var x=this.d
if(d===x.gEu())return
this.P(d?x.gPq():x.gz2())},
aP7(){this.xg(!this.d.gEu())
this.a.r.by()},
aP2(d){var x
this.xg(!1)
this.a.r.by()
x=this.a
x.EX(x.e.b5Z(d))},
aHz(d){var x=this.a,w=x.e,v=w.c
x.EX(w.akH(v.v(0,d)?v.cS(A.cD([d],y.cM)):v.tq(A.cD([d],y.a0))))},
aP5(d,e){if(!(e instanceof A.fX)||!e.b.k(0,C.cS)||!this.d.gEu())return C.aH
this.xg(!1)
this.a.r.by()
return C.b3},
n(d){var x=this,w=x.a.e,v=A.a([x.aP3()],y.p)
if(x.a.e.a!==C.m7)v.push(x.aH_())
return A.f7(new A.Pg(w.a,v,null),null,null)},
aH_(){var x,w,v,u=this,t=null,s=u.c
s.toString
x=y.w
s=A.P(s,C.ag,x).w
w=u.c
w.toString
v=A.o1(A.P(w,C.a0,x).w.a)
x=u.d
return A.d_(!1,!1,A.Tm(A.bQn(u.aGZ(),x,new B.bhI(u,v,s.r.d)),!1,t,!0,x,t,t,new B.bhJ(u),t,t),t,t,t,t,!1,t,new B.bhK(u),t,u.gaP4(),t,!0)},
aGZ(){var x,w,v,u,t,s,r=this,q=null,p=r.c
p.toString
p=A.A(p).ok.x
p.toString
x=r.d.gEu()
w=r.a.e.c
v=w.gI(w)
u=v===1?"1 filtro puesto":""+v+" filtros puestos"
w=r.a
t=w.e
s=v===0?"":". "+u
return new A.kb(A.ak(q,q,q,A.bW(new B.bhH(r,p,v,x),q,"Familia: "+t.b.c+s,44,w.r,!1,r.gaP6(),22,C.aj,q),!1,q,q,q,!1,x,!1,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),q)},
aP3(){var x,w,v,u,t=null,s=this.a
s.toString
x=s.c
w=s.d
s=J.aU(x)
v=""+s.gI(x)+" especies de Nautila"
A:{if(0===w){s="Ninguna de las "+v
break A}s=s.gI(x)
if(w===s){s="Las "+v
break A}s=""+w+" de las "+v
break A}u=this.c
u.toString
return A.ak(t,t,t,A.w(s,t,t,t,t,t,A.A(u).ok.z.ej(C.cn,14),t,t,t,t),!0,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,!0,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t)}}
B.bvK.prototype={
mt(d){var x=d.d-this.d-8
return A.fG(null,Math.min(560,d.b-2*this.c)).b6r(Math.max(x-this.b.d-8,Math.min(180,x-8)))},
mv(d,e){var x=this.b,w=d.a,v=x.gan().a>w/2?x.c-e.a:x.a,u=this.c
return new A.c(C.b.t(v,u,w-u-e.a),Math.min(x.d+8,d.b-this.d-8-e.b))},
hk(d){return!d.b.k(0,this.b)||d.c!==this.c||d.d!==this.d}}
B.Pi.prototype={
Y(){var x=null,w=y.z
return new B.Xm(A.C(y.N,y.V),A.d1(!0,"Familia",!0,!0,x,x,!1),A.kP(0,!0,x,x),new A.bk(x,w),new A.bk(x,w),C.fy)},
EX(d){return this.f.$1(d)},
t5(d){return this.x.$1(d)}}
B.Xm.prototype={
gabz(){var x=this.Q
return x===$?this.Q=this.a.w:x},
Ty(d){var x=this.d,w=x.h(0,d)
if(w==null){w=A.d1(!0,"Especie: "+d,!0,!0,null,null,!1)
x.q(0,d,w)
x=w}else x=w
return x},
bj(){this.c3()
this.abx()},
aR(d){var x,w,v=this
v.aZ(d)
x=v.a
if(d.w!=x.w)v.z=!0
else{w=d.e
x=x.e
if(w.a!==x.a||w.b!==x.b)v.Q=null}v.abx()},
i(){var x,w,v,u,t,s=this
s.f.i()
for(x=A.a([s.e],y.J),w=s.d,C.c.E(x,new A.ax(w,A.I(w).j("ax<2>"))),w=x.length,v=0;v<x.length;x.length===w||(0,A.p)(x),++v){u=x[v]
t=u.ax
if(t!=null)t.aF()
u.bz()}s.al()},
aby(d){var x=this
x.z=!0
x.P(new B.bhU(x))
x.a.t5(d)},
abx(){var x,w=this,v=w.z
if(v===$?w.z=w.a.w!=null:v){x=w.c
x.toString
x=!A.b09(x).a}else x=!0
if(x)return
w.z=!1
w.Q=w.a.w
$.a9.ok$.push(new B.bhR(w))},
aHL(){var x,w,v,u=this,t=u.a,s=t.w,r=t.e.a,q=C.c.hP(u.x,new B.bhT(s))
if(s==null||q<0)return
if(r===C.m6)u.aPd(q)
u.Ty(s).by()
x=u.d.h(0,s).e
if(x!=null){t=r===C.m7
w=x}else{w=null
t=!1}if(t)for(v=0;v<2;++v)A.qK(w,0,D.avP[v],C.bh,C.u)},
aPd(d){var x,w,v,u,t,s,r=this,q=$.a9.aC$.x.h(0,r.w),p=q==null?null:q.gae()
if(!(p instanceof B.Rv))return
x=y.q.a(A.N.prototype.ga9.call(p))
w=r.y.apB(d,x.w).lo(0,x.e)
v=C.c.gc6(r.f.f)
q=v.at
q.toString
u=v.ax
u.toString
t=r.c
t.toString
s=u-A.P(t,C.ag,y.w).w.r.d
if(w.b>=q&&w.d<=q+s)return
q=w.gan()
u=v.Q
u.toString
v.eO(C.b.t(q.b-s/2,0,u))},
aD_(){var x=this.a
x.EX(x.e.akH(C.PU))
this.e.by()},
n(d){var x,w,v,u,t,s,r,q=this,p=null,o={}
o.a=null
x=q.a
x.toString
w=o.a=x.e
v=C.kb.gcE()
v=A.a4(v,A.I(v).j("T.E"))
u=q.x=A.bYj(w,x.c,new A.cx(v,A.ah(v).j("cx<1>")))
v=q.a
t=v.c
s=u.length
r=new B.Pf(t,s,w,v.f,q.e,q.r)
v=w.a
A:{if(s===0){x=q.a8a(r,C.fy)
break A}if(C.m6===v){x=q.a8a(r,u)
break A}if(C.uK===v){x=new B.MJ(r,u,x.d,q.gabz(),q.gTx(),q.gTz(),p)
break A}if(C.uL===v){x=new B.SF(r,u,q.gabz(),q.gTx(),q.gTz(),p)
break A}if(C.m7===v){x=new B.a8h(r,u,q.gTx(),q.gTz(),p)
break A}x=p}x=A.a([new A.fJ(x,new A.au(new A.j(v,w.b),y.aS))],y.p)
if(o.a.a!==C.uK)x.push(A.bg(0,E.um,A.P(d,C.ag,y.w).w.r.d,p,0,0,p,p))
return A.es(C.a4,!0,p,new A.Pe(v,new B.bhW(o,q),A.aF(C.E,x,C.p,C.am,p),p),C.v,p,0,p,p,p,p,p,C.ct)},
a8a(d,e){return A.bo(new B.bhS(this,d,e))},
aB4(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k={}
k.a=k.b=null
x=l.a
x.toString
w=x.e
k.b=C.kb
k.a=x.r
v=e<600
x=l.c
x.toString
x=A.al(x,C.w)
x=x==null?null:x.gah()
u=(x==null?C.t:x).a0(10)/10
x=w.c
t=x.gai(x)?w.b.e:C.cQ
x=A.ah(d).j("ao<1>")
s=A.a4(new A.ao(d,new B.bhN(t),x),y.U)
C.c.E(s,new A.ao(d,new B.bhO(t),x))
l.x=s
x=l.c
x.toString
x=A.o1(A.P(x,C.a0,y.w).w.a)
r=v?135:172
q=C.b.dM(e-2*x+10,r*u+10)
r=A.a([],y._)
for(x=s.length,p=0;p<s.length;s.length===x||(0,A.p)(s),++p){o=s[p].a
if(C.c.v(t,o))o=new A.YG(2,2)
else{o=C.iC.h(0,o)
n=new A.YG(1,(o==null?1.5:o)>2.33?2:1)
o=n}r.push(o)}x=v?C.h.t(q,1,2):Math.max(1,q)
o=v?190:186
m=new B.awq(r,x,o+90*(u-1),10,B.chL(r,x))
l.y=m
x=A.a8G()
return A.f7(new B.SO(m,new A.Bw(new B.bhP(k,l,s,t),s.length,!0,!0,!1,0,A.bES(),new B.bhQ(s)),l.w),null,x)},
b13(d,e,f,g,h){var x=null,w=d.a
return new A.f8(new A.fy(e),A.ak(x,x,x,new A.A_(e,new B.ac8(d,f,h,g,this.Ty(w),new B.bhV(this,d),x),x),!0,x,x,x,!1,x,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new A.qp(e,x),x,x,x,x,x,x),new A.au(w,y.W))}}
B.ajK.prototype={
n(d){var x=null,w=A.A(d).ok
return new A.Y(D.abk,A.S(A.a([A.w("Ninguna especie cumple todo eso.",x,x,x,x,x,w.e.bW(24),C.aA,x,x,x),A.bW(new B.bjc(w),x,"Quitar filtros",44,x,!1,this.c,16,C.aj,x)],y.p),C.r,x,C.f,C.i,14,C.k),x)}}
B.FV.prototype={
Y(){return new B.ajl()}}
B.ajl.prototype={
bj(){this.c3()
this.a7n()},
aR(d){var x,w=this
w.aZ(d)
if(!A.de(d.c,w.a.c)){x=w.d
if(x!=null)x.i()
w.e=w.d=null}w.a7n()},
i(){var x=this.f
if(x!=null)x.az()
x=this.d
if(x!=null)x.i()
this.al()},
a7n(){var x,w,v,u,t,s=this,r=s.a
r.toString
x=r.d
w=s.c
w.toString
v=C.b.J(r.e*Math.min(A.P(w,C.bL,y.w).w.b,2))
u=s.e
if(u!=null&&u.c===v&&u.b===x)return
t=new B.aG7(r.c,x,v)
s.e=t
r=s.f
if(r!=null)r.az()
s.f=A.bG(C.u,new B.biL(s,t))},
ac7(d){if(d.bhA())this.IS(d)
else this.f=A.bG(C.u,new B.biM(this,d))},
IS(d){return this.b_7(d)},
b_7(d){var x=0,w=A.G(y.b9),v,u=this,t,s
var $async$IS=A.H(function(e,f){if(e===1)return A.D(f,w)
for(;;)switch(x){case 0:t=d.c
x=3
return A.t(A.v8(d.gaq9(),t,t),$async$IS)
case 3:s=f
if(u.c==null||d!==u.e){v=s.i()
x=1
break}u.P(new B.biN(u,s))
case 1:return A.E(v,w)}})
return A.F($async$IS,w)},
n(d){var x,w=null,v=this.a.e,u=this.d
A:{if(u!=null){x=A.bQT(C.P,w,w,w,w,C.aT,C.yp,w,u,!1,!1,!1,w,C.jV,1,w)
break A}x=v*0.04999999999999999
x=new A.Y(new A.O(x,x,x,x),D.a8T,w)
break A}return A.ak(w,w,w,A.jT(x,v),!1,w,w,w,!1,w,!1,w,w,w,w,w,w,w,!0,w,w,w,w,"Mapa aproximado de sus mares",w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w)}}
B.aG7.prototype={
gaq9(){var x,w=this.d
if(w===$){x=this.c
w=this.d=new Uint8Array(x*x*4)}return w},
bhA(){var x,w=this,v=new A.qV()
$.rB()
v.h8()
if(w.e==null)w.e=A.bX6(w.a)
for(x=w.c;w.f<x;){if(v.geG()>=6000)return!1
w.aUo(w.f++)}return!0},
gQJ(){var x,w=this,v=w.r
if(v===$){x=A.bX5(w.a)
w.r!==$&&A.af()
w.r=x
v=x}return v},
gb_l(){var x,w=this,v=w.w
if(v===$){x=Math.sin(w.gQJ().a*3.141592653589793/180)
w.w!==$&&A.af()
w.w=x
v=x}return v},
gaDJ(){var x,w=this,v=w.x
if(v===$){x=Math.cos(w.gQJ().a*3.141592653589793/180)
w.x!==$&&A.af()
w.x=x
v=x}return v},
aUo(b9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7=this,b8=b7.e
b8.toString
x=b7.b
w=x.b
v=x.c
u=x.d
x=b7.c
t=x*0.45
s=x/2
for(r=u-1,q=v-1,p=(s-b9-0.5)/t,o=p*p,n=b9*x,m=0;m<x;++m){l=(m+0.5-s)/t
k=Math.sqrt(l*l+o)
j=(n+m)*4
i=Math.max(0,(k-1)/0.11111111111111116)
h=i<1?0.6*Math.exp(-1.2*i)*(1-i):0
g=Math.min(1,Math.max(0,(1-k)*t+0.5))
if(g===0){b7.adI(j,0.16*h,0.48*h,h,h)
continue}for(f=0,e=0,d=0;d<4;++d){a0=l+((d&1)===0?-0.25:0.25)/t
a1=p+(d<2?-0.25:0.25)/t
a2=Math.sqrt(Math.max(0,1-a0*a0-a1*a1))
a3=b7.gaDJ()
a4=b7.gb_l()
a5=0.5-Math.asin(Math.min(1,Math.max(-1,a1*a3+a2*a4)))/3.141592653589793
a4=Math.atan2(a0,a2*a3-a1*a4)
a6=b7.y
if(a6===$){a3=b7.gQJ()
b7.y!==$&&A.af()
a6=b7.y=a3.b/360+0.5}a7=C.b.G(a4/6.283185307179586+a6,1)
if(a5>0.9666666666666667||w[Math.min(C.b.aT(a5*u),r)*v+Math.min(C.b.aT(a7*v),q)]>=128)++f
else e+=b8[Math.min(C.b.aT(a5*360),359)*720+Math.min(C.b.aT(a7*720),719)]}a8=f/4
a9=e/1020
b0=Math.sqrt(Math.max(0,1-k*k))
b1=0.22+0.9*Math.max(0,0.836*b0+0.378*p-0.398*l)
a3=g*b1
b2=a3*a8
b3=a3*(1-a8-a9)
b4=g*(0.4+0.6*b1)*a9
a3=1-b0
b5=g*a3*a3*a3
b6=(1-g)*h
b7.adI(j,0.15*b2+0.015*b3+0.2*b4+0.08*b5+0.16*b6,0.14*b2+0.085*b3+0.72*b4+0.34*b5+0.48*b6,0.13*b2+0.21*b3+0.92*b4+0.8*b5+b6,g+b6)}},
adI(d,e,f,g,h){var x=this.gaq9(),w=C.b.J(Math.min(e,1)*255)
x.$flags&2&&A.X(x)
x[d]=w
x[d+1]=C.b.J(Math.min(f,1)*255)
x[d+2]=C.b.J(Math.min(g,1)*255)
x[d+3]=C.b.J(h*255)}}
B.a8h.prototype={
n(d){var x=null,w=A.P(d,C.ag,y.w).w
return new A.iN(A.dw(A.S(A.a([this.c,A.bo(new B.aNB(this))],y.p),C.y,x,C.f,C.i,0,C.k),C.p,x,C.a1,x,new A.O(0,0,0,24+w.r.d),x,x,!1,C.a_),x)},
aCn(d,e){var x,w,v=null,u=A.o1(A.P(d,C.a0,y.w).w.a),t=e-2*u,s=A.al(d,C.w)
s=s==null?v:s.gah()
x=t+12
w=Math.max(1,C.b.dM(x,340*Math.max(1,(s==null?C.t:s).a0(10)/10)+12))
s=this.d.length
return new A.Y(new A.O(u,0,u,0),new A.b8(C.U,v,v,new A.a8(x*Math.min(w,s)/w-12,v,new F.F1(s,340,12,new B.aNA(this,t),v),v),v),v)}}
B.J_.prototype={
n(d){var x=this,w=A.A(d).ok,v=x.e?18:22,u=x.c
return A.bW(new B.biZ(x,v,x.d-2*v-2,A.P(d,C.a0,y.w).w.a.b,w.e.bW(28),w),null,"M\xedralo por dentro, capa a capa: "+u.d+". "+u.Q,44,x.f,!1,x.r,24,C.aj,null)}}
B.aj_.prototype={
n(d){var x=null,w=this.c?C.l:C.H
return new A.be(new A.at(w,x,x,A.aV(24),x,x,C.x),C.X,new A.Y(D.ab5,A.ar(A.a([D.aUI,new A.ch(1,C.ap,A.w("M\xedralo por dentro, capa a capa",x,x,x,x,x,A.A(d).ok.x.yu(C.F,1.3),x,x,x,x),x)],y.p),C.r,C.f,C.I,9,x),x),x)}}
B.QA.prototype={
Y(){return new B.al0()}}
B.al0.prototype={
adt(d){if(d===this.d)return
$.a9.ok$.push(new B.bm5(this,d))},
n(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.a
m.toString
x=m.c
w=m.d
v=A.bKX(x)
m=A.a([v.b,v.a],y.O)
u=A.cG(C.ac,2)
t=w*0.76
s=y.p
t=A.a([A.cy(new A.H8(x,new A.y(t,t),n),n,n)],s)
if(x.ay.length!==0)t.push(o.aVQ(d))
m=A.a([A.cn(n,A.bNH(A.aF(C.E,t,C.p,C.am,n)),C.v,n,new A.at(n,n,n,n,n,new A.hg(C.y0,0.86,C.m,n,0,m,n,n),C.bx),new A.at(n,n,u,n,n,n,C.bx),w,n,n,n,n,n,w)],s)
if(x.ch.length!==0&&o.d!==!1){u=o.d
r=A.A(d)
t=r.ok
q=t.at.aP(C.br)
t=r.Dm(t.b6p(q))
s=A.a([new A.Qi(o.a.c,n,n)],s)
p=o.a.c.dx
if(p!=null)s.push(A.w("Foto: "+p,n,n,n,n,n,q,C.aA,n,n,n))
m.push(A.adn(new A.nA(t,A.S(s,C.r,n,C.f,C.i,0,C.k),n),!0,!0,!0,u===!0))}return A.S(m,C.r,n,C.f,C.i,0,C.k)},
aVQ(d){var x=this,w=x.a
return A.bPd(w.c.ay,C.b.bZ(w.d*1.5*A.P(d,C.bL,y.w).w.b),new B.bm2(x),C.eQ,new B.bm3(x),"Foto de "+x.a.c.d)}}
B.WL.prototype={
n(d){var x=null
return A.ak(x,x,x,A.w(this.c,x,x,x,x,x,A.A(d).ok.x.aP(C.br),x,x,x,x),!1,x,x,x,!1,x,!1,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x)}}
B.Cb.prototype={
n(d){var x=null
return new A.Y(C.lL,A.w(this.c,x,x,x,x,x,this.d,x,x,x,x),x)}}
B.abz.prototype={
n(d){var x,w=this,v=w.aZS(d),u=w.c.fy,t=w.d
if(u==null||t==null)return v
x=w.f
return A.bo(new B.aYj(w,A.jT(new B.FV(u,t,x,null),x),v))},
aZS(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.A(d).ok.z
j.toString
x=l.c.fy!=null
w=A.a([],y.B)
v=l.w
if(v!=null){u=x
t=v}else{t=k
u=!1}if(u)w.push(A.mw("Verlo en el planeta",k,D.aJu,!0,k,t,k,!0))
s=l.x
u=s==null
if(!u){r=x
q=s}else{q=k
r=!1}if(r)w.push(A.mw("Bajar a verlo",k,D.aK7,!1,k,q,k,!0))
r=A.a([x?"Los mares en color, de forma aproximada.":"No se sabe bien en qu\xe9 mares vive."],y.s)
p=l.e
if(p.length!==0)r.push(l.gaNx())
o=y.p
r=A.a([D.b5A,C.bj,A.w(C.c.aG(r," "),k,k,k,k,k,j,k,k,k,k)],o)
n=l.r
m={}
m.a=null
if(n!=null){m.a=n
p=p.length!==0}else p=!1
if(p)r.push(A.bo(new B.aYi(m,l,j)))
if(w.length!==0)C.c.E(r,A.a([C.b8,A.cf(C.J,w,C.bQ,C.T,k,C.J,9,9)],o))
if(x&&u)C.c.E(r,A.a([C.b8,A.w("Todav\xeda no hay un sitio preparado para bajar a verlo.",k,k,k,k,k,j.aP(C.br),k,k,k,k)],o))
return A.S(r,C.q,k,C.f,C.i,0,C.k)},
gaNx(){var x,w=this.e,v=w.length,u=v===1?"un arrecife":""+v+" arrecifes"
if(this.r!=null)return"Est\xe1 en "+u+" del atlas:"
v=A.da(w,0,A.fe(3,"count",y.S),A.ah(w).c)
x=new A.aq(v,new B.aYg(),v.$ti.j("aq<aB.E,m>")).aG(0,", ")
w=w.length>3?"\u2026":"."
return"Est\xe1 en "+u+" del atlas: "+x+w}}
B.abB.prototype={
n(d){return A.S(A.a([D.b5B,new F.F1(this.c.length,116,10,new B.aYn(this,d),null)],y.p),C.y,null,C.f,C.i,8,C.k)},
aZR(d,e,f){return A.bW(new B.aYl(e,f),null,e.d,44,null,!1,new B.aYm(this,e),14,C.aj,null)}}
B.abC.prototype={
n(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.c,j=k.id,i=k.k1,h=y.p,g=A.a([],h)
if(m.d===C.W){x=""+k.c
w=y.L
x=A.a([m.Jz(d,"Identificador en WoRMS:",A.a([new A.j(x,"https://www.marinespecies.org/aphia.php?p=taxdetails&id="+x)],w))],h)
if(j.length!==0){v=A.a([],w)
for(u=j.length,t=0;t<j.length;j.length===u||(0,A.p)(j),++t){s=j[t]
r=A.eG(s,0,l).god()
v.push(new A.j(A.yt(r,"www.","",0),s))}x.push(m.Jz(d,"Fuentes:",v))}if(i.length!==0)x.push(m.Jz(d,"Sus mares:",A.a([new A.j(C.e.fp(A.eG(i,0,l).god(),"www.",""),i)],w)))
g.push(A.cf(C.J,x,C.aI,C.T,l,C.J,0,14))}q=k.k2
p=k.k3
o=k.db
n=A.mM(d)
h=A.a([],h)
x=q.length!==0
if(x&&p.length===0)h.push(new B.Cb("Silueta: "+q,n,l))
else if(x)h.push(m.Jz(d,"Silueta:",A.a([new A.j(q,p)],y.L)))
if(o!=null)h.push(new B.Cb(o,n,l))
g.push(A.cf(C.J,h,C.bQ,C.T,l,C.J,0,14))
return A.S(g,C.q,l,C.f,C.i,0,C.k)},
Jz(d,e,f){var x,w,v,u,t,s,r=A.a([new B.Cb(e,A.mM(d),null)],y.p)
for(x=f.length,w=e+" ",v=0;v<f.length;f.length===x||(0,A.p)(f),++v){u={}
t=f[v]
u.a=null
s=t.a
u.a=t.b
r.push(new A.BQ(s,w+s+". Abrir en otra pesta\xf1a",new B.aYo(u),!0,!1,A.A(d).ok.at.Dp(C.br,13.5,0.1),null))}return A.cf(C.J,r,C.bQ,C.T,null,C.J,0,8)}}
B.abA.prototype={
n(d){var x,w,v=this,u=null,t=v.c,s=y.p,r=A.a([new B.abz(t,v.f,v.r,v.w,v.Q,v.as,v.at,u)],s),q=B.chy(t,v.d),p=q.length
if(p!==0)C.c.E(r,A.a([C.j0,new B.abB(q,v.x,u)],s))
r.push(C.cH)
r.push(new B.abC(t,v.e,u))
t=v.y
p=t==null
if(!p||v.z!=null){x=A.a([],s)
if(!p)x.push(A.mw("Anterior",u,C.w2,!1,u,t,u,!0))
w=v.z
if(w!=null)x.push(A.mw("Siguiente",D.OE,u,!1,u,w,u,!0))
C.c.E(r,A.a([C.b8,A.cf(C.J,x,C.aI,C.T,u,C.J,9,9)],s))}return A.S(r,C.y,u,C.f,C.i,0,C.k)}}
B.SF.prototype={
Y(){var x=null
return new B.a_m(new A.aZ(0,$.ag(),y.G),C.u,A.d1(!0,"Tama\xf1o",!0,!0,x,x,!1),A.d1(!0,"El desfile",!0,!0,x,x,!0),D.PT,x,x)},
EL(d){return this.f.$1(d)},
t5(d){return this.r.$1(d)}}
B.a_m.prototype={
gKi(){var x,w=this,v=w.f
if(v===$){x=w.jM(w.gb_y())
w.f!==$&&A.af()
w.f=x
v=x}return v},
ap(){var x,w=this
w.aM()
x=w.Vw(w.a.e)
w.Vx(x<0?B.chP(w.a.d):x)},
aR(d){var x,w,v=this
v.aZ(d)
x=d.d
if(!A.de(x,v.a.d)){v.y=null
v.z=D.PT
v.Vx(v.b_q(x[C.b.J(v.e)]))}w=v.Vw(v.a.e)
if(d.e!=v.a.e&&w>=0)v.Vx(w)},
i(){var x,w=this
w.gKi().i()
x=w.d
x.T$=$.ag()
x.L$=0
w.w.i()
w.x.i()
w.aym()},
Vw(d){return C.c.hP(this.a.d,new B.brJ(d))},
b_q(d){var x,w,v,u,t,s,r,q=this.Vw(d.a)
if(q>=0)return q
x=new B.brD(d)
for(w=A.bd(this.a.d,0,y.U),v=J.a3(w.a),w=w.b,u=new A.b4(v,w),t=0;u.p();){s=u.c
s=s>=0?new A.j(w+s,v.gC()):A.V(A.ay())
r=s.a
if(x.$1(s.b)<x.$1(this.a.d[t]))t=r}return t},
Vx(d){this.gKi().ce()
this.e=d
this.d.sl(d)},
xP(d){var x,w=this,v=w.a,u=v.EL(v.d[C.b.J(w.e)].a)
w.P(new B.brI(w,d))
v=w.a
x=v.EL(v.d[C.b.J(w.e)].a)
if(u!==x&&u.gbL())x.by()
v=w.x
if(!v.gbL())v.by()
v=w.c
v.toString
if(A.P(v,C.B,y.w).w.ax)w.d.sl(w.e)
else{v=w.gKi()
if(v.a==null&&!J.k(w.d.a,w.e)){w.r=C.u
v.h8()}}},
b_z(d){var x,w,v,u,t=this,s=t.r
t.r=d
x=t.d
w=x.a
v=t.e
u=(v-w)*Math.pow(0.84,(d.a-s.a)/1e6*60)
x.sl(Math.abs(u)<0.004?v:v-u)
if(J.k(x.a,t.e))t.gKi().ce()
if(!A.o4(t.acf(),t.z))t.P(new B.brM())},
acf(){var x,w=this,v=new B.brK(w),u=w.e,t=w.d,s=Math.abs(u-t.a)>8
u=A.eD(v.$1(u),y.S)
for(t=J.a3(v.$1(t.a));t.p();){x=t.gC()
if(!s||w.z.v(0,x))u.R(0,x)}return u},
b_t(d,e){var x,w,v,u,t=this,s=e.b
A:{if(C.bA.k(0,s)){x=C.b.J(t.e)-1
break A}if(C.bB.k(0,s)){x=C.b.J(t.e)+1
break A}if(C.dS.k(0,s)){x=0
break A}if(C.dR.k(0,s)){x=t.a.d.length-1
break A}x=null
break A}w=$.ev.bX$
w===$&&A.b()
v=!0
if(x!=null)if(!(e instanceof A.hZ)){w=w.a
u=A.I(w).j("ax<2>")
if(!(new A.ax(w,u).v(0,C.ea)||new A.ax(w,u).v(0,C.ez)))w=new A.ax(w,u).v(0,C.e9)||new A.ax(w,u).v(0,C.ex)||new A.ax(w,u).v(0,C.eb)||new A.ax(w,u).v(0,C.eA)
else w=v}else w=v
else w=v
if(w)return C.aH
t.xP(x)
return C.b3},
JK(d,e,f,g,h){var x,w,v
d.by()
x=d.e
w=x==null?null:x.gae()
if(!(w instanceof A.R))return
x=w.gD()
v=this.c
v.toString
w.lt(new A.i(0,-8,0+(0+x.a),-8+(0+x.b+16+A.P(v,C.ag,y.w).w.r.d)))},
b_v(d){var x=null
return this.JK(d,x,x,x,x)},
b_w(d,e){return this.JK(d,null,e,null,null)},
b_x(d,e,f,g){return this.JK(d,e,null,f,g)},
n(d){return A.bo(new B.brQ(this))},
b_A(){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.z,i=A.a4(j,A.I(j).c)
C.c.iw(i)
j=l.y
x=j.b
w=l.d
v=l.c
v.toString
v=A.A(v).ok.x.bW(13)
u=l.c
u.toString
u=A.al(u,C.w)
u=u==null?k:u.gah()
if(u==null)u=C.t
t=l.y
t.toString
s=A.a([],y.p)
for(r=i.length,q=y.o,p=0;p<i.length;i.length===r||(0,A.p)(i),++p){o=i[p]
n=l.a.d[o]
m=l.y.ga2r()[o]
s.push(new B.Wk(n,l.y.ga2r()[o],o===C.b.J(l.e),new A.au(new A.j(n.a,m),q)))}return A.eN(A.eM(k,new A.ck(!0,A.cn(k,A.bs(A.aEG(s,C.v,new B.bkC(t,i,w,w)),new B.apo(j,w,v,u,w),k,k,C.M),C.bZ,k,D.UA,k,x.b,k,k,k,k,k,k),k),C.av,!0,k,k,k,k,new B.brN(l),k,new B.brO(l),k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),C.j2,k,k,k,k)},
b_r(){var x=this,w=null,v=x.a.d.length-1,u=x.e,t=A.aYU(w,C.ju,w,w,w,w,w,w,w,w,C.ju,w,w,w,C.H.A(0.5),D.aSv,C.ie,w,w,w,w,w,C.qi,C.H,w,D.aSx,w,$.bM4(),w,4,D.VW,w,w,w,w,w),s=x.e
return A.ar(A.a([new B.a_C("M\xe1s peque\xf1o",2,u===0,new B.brE(x),w),A.b1(new A.a8(w,44,F.bIv(A.abS(v,x.w,"Tama\xf1o",v,0,new B.brF(x),new B.brG(x),s),t),w),1),new B.a_C("M\xe1s grande",0,s===v,new B.brH(x),w)],y.p),C.r,C.f,C.i,12,w)},
b_B(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=p.c
n.toString
x=A.A(n).ok
w=p.a.d[C.b.J(p.e)]
n=w.y
v=A.r9(n)
u=p.w.gbL()
t=A.w(w.d,o,o,o,o,o,x.e.bW(28),o,o,o,o)
n=A.bYh(n)
v=v==null?"No hay nada que puedas ver con lo que compararlo. ":""
s=y.p
r=A.ak(o,o,o,A.S(A.a([new A.jP(t,o),A.w(n+" "+v+w.Q+".",o,o,o,o,o,x.z.ej(C.br,15),o,o,o,o)],s),C.q,o,C.f,C.i,0,C.k),!0,o,o,o,!1,o,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,!u,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
q=A.mw("Abrir su ficha",o,o,!0,p.a.EL(w.a),new B.brP(p,w),o,!0)
n=d?C.T:C.a_
v=d?24:8
u=d?C.i:C.I
t=d?C.r:C.q
return A.bHe(A.a([new A.ch(d?1:0,C.aY,r,o),q],s),t,n,o,C.f,u,v,o,o,C.k)}}
B.a_C.prototype={
n(d){return A.bW(new B.bsU(this),null,this.c,44,null,!1,this.f,22,C.aj,null)}}
B.Wk.prototype={
Y(){return new B.ah8()}}
B.ah8.prototype={
bj(){var x,w,v=this
v.c3()
x=v.c
x.toString
v.d=A.v3(x,null)
x=v.a.d
w=v.c
w.toString
v.e=C.b.bZ(x*A.P(w,C.bL,y.w).w.b)},
i(){var x,w,v=this,u=v.a.c.cx
if(u.length!==0){x=v.e
x===$&&A.b()
x=C.h.t(x,1,512)
w=v.d
w===$&&A.b()
new A.GK(new A.pH(u,null,null),x,null).LX(w)}v.al()},
n(d){var x,w=this.a,v=w.d
w=A.bFh(w.c)
x=this.a
return new A.a8(v,v/w,new A.H7(x.c,x.d,x.e,null),null)}}
B.bkC.prototype={
FT(d,e){return C.fZ},
jW(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=B.aPz(this.b,this.d.a)
for(x=A.bd(this.c,0,y.S),w=J.a3(x.a),x=x.b,v=new A.b4(w,x),u=f.b,t=f.a.a;v.p();){s=v.c
s=s>=0?new A.j(x+s,w.gC()):A.V(A.ay())
r=s.a
q=s.b
if(f.Gb(q)){s=f.uJ(q)
s=Math.max(Math.abs(s.c-s.a),Math.abs(s.d-s.b))<9}else s=!0
if(s)continue
p=t[q]
o=f.uJ(q)
s=o.a
n=o.c-s
m=o.b
l=Math.max(Math.abs(n),Math.abs(o.d-m))
k=p.a
j=D.vu.h(0,k)
if(j==null)j=432
i=C.iC.h(0,k)
if(i==null)i=1.5
h=l/Math.max(Math.abs(j),Math.abs(512/i-80))
i=512*h
n=s+n/2-i/2
C.iC.h(0,k)
g=(n+i-n)/d.OR(r).a
s=new Float64Array(16)
l=new A.cz(s)
l.oM()
s[14]=0
s[13]=m-40*h
s[12]=n
l.mx(g,g,1,1)
d.a_Q(r,0.42+0.58*Math.max(0,1-Math.abs(q-u)),l)}},
hk(d){return!1},
b_(d){return d.b!==this.b||!A.de(d.c,this.c)}}
B.apo.prototype={
a1(a6,a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.b,a0=B.aPz(d,e.c.a),a1=d.b,a2=a1.b-d.c,a3=a0.b,a4=C.b.J(a3),a5=A.a([],y.t)
for(d=d.a,x=0;x<d.length;++x)if(a0.Gb(x))a5.push(x)
for(w=a5.length,v=a2-12,u=a6.a,t=0;t<a5.length;a5.length===w||(0,A.p)(a5),++t){x=a5[t]
s=a0.uJ(x)
if(Math.max(Math.abs(s.c-s.a),Math.abs(s.d-s.b))<9){r=a0.uJ(x)
q=0.42+0.58*Math.max(0,1-Math.abs(x-a3))
s=r.a
p=r.c-s
s+=p/2
p=Math.max(1.3,Math.max(Math.abs(p),Math.abs(r.d-r.b))/2)
$.n()
o=new A.b5(C.L,C.O,C.R,C.S,C.N)
o.r=C.ac.A(q).gl()
n=o.Z()
u.drawCircle(s,v,p,n)
n.delete()
p=new A.b5(C.L,C.O,C.R,C.S,C.N)
p.b=C.C
p.r=C.ac.A(0.65*q).gl()
n=p.Z()
u.drawCircle(s,v,11,n)
n.delete()}}a3=a7.a
$.n()
w=A.o()
w.r=C.lh.gl()
a6.b8(new A.i(0,a2,0+a3,a2+1),w)
m=A.a([],y.T)
w=a0.e
w===$&&A.b()
l={}
l.a=null
if(w!=null){l.a=w
k=Math.max(18,a3*0.035)
v=w.c
u=a0.c
u===$&&A.b()
j=v*u
i=j*B.bSI(w)
h=k+i+34
w=a0.f
w===$&&A.b()
B.caG(a6,a7,w,new B.brB(l,e,k,i,a2,a6,a7,j,m))}else h=0
w=d[a4].y
w=A.r9(w)==null?"menos de 0,1 mm":A.bKO(w)
e.b_g(a6,w,a1.a*0.6,m,C.l)
for(a1=a5.length,t=0;t<a5.length;a5.length===a1||(0,A.p)(a5),++t){x=a5[t]
r=a0.uJ(x)
g=Math.max(r.a,h)
f=Math.min(r.c,a3)-g
if(x===a4||f<=78)continue
e.Vu(a6,d[x].d,g+f/2,m,C.n.A(0.8),f*1.1)}},
Vu(d,e,f,g,h,i){var x,w,v,u,t,s,r=null,q=A.dr(r,r,1,r,A.aY(r,r,r,r,r,r,r,r,r,this.d.aP(h),e),C.ae,C.Z,r,this.e,C.al)
q.cY()
x=q.b
w=x.c
v=x.a.c.gb2()
u=w/2+6
x=this.b
t=x.b
x=x.c
s=A.d5(new A.c(C.b.t(f,u,Math.max(u,t.a-u)),t.b-x+x/2),v,w)
if(w<=i&&!C.c.bg(g,s.bw(6).gpV())){q.a1(d,new A.c(s.a,s.b))
g.push(s)}q.i()},
b_g(d,e,f,g,h){return this.Vu(d,e,f,g,h,1/0)},
b_f(d,e,f,g){return this.Vu(d,e,f,g,C.n,1/0)},
b_(d){return d.b!==this.b||!d.d.k(0,this.d)||!d.e.k(0,this.e)}}
B.a1U.prototype={
i(){var x=this,w=x.aS$
if(w!=null)w.U(x.gdB())
x.aS$=null
x.al()},
bC(){this.c2()
this.bV()
this.dC()}}
B.aYI.prototype={
az5(d,e,f){var x,w,v,u,t,s,r,q,p,o,n
for(x=this.a,w=x.length,v=this.d,u=this.e,t=0,s=0;s<x.length;x.length===w||(0,A.p)(x),++s){r=x[s]
q=r.a
p=D.vu.h(0,q)
if(p==null)p=432
q=C.iC.h(0,q)
q=512/(q==null?1.5:q)-80
o=r.y
n=o/Math.max(Math.abs(p),Math.abs(q))
p*=n
v.push(new A.y(p,q*n))
u.push(t+p/2)
t+=p*1.18+o*0.06}},
a1O(d){var x,w,v=this,u=A.r9(v.a[d].y),t=u==null,s=t?null:u.c
if(s==null)s=0
t=t?null:B.bSI(u)
if(t==null)t=0
x=v.b
w=v.d[d]
return Math.min(x.a*0.52/(w.a+s*t),(x.b-v.c-40)/Math.max(w.b,s))},
ga2r(){var x,w=this,v=w.f
if(v===$){x=A.aKw(w.a.length,new B.aYJ(w),!0,y.i)
w.f!==$&&A.af()
w.f=x
v=x}return v},
gb0c(){var x,w,v,u=this,t=u.r
if(t===$){x=A.a([],y.u)
for(w=u.a,v=0;v<w.length;++v)x.push(B.aPz(u,v))
u.r!==$&&A.af()
u.r=x
t=x}return t}}
B.a8Z.prototype={
uJ(d){var x,w,v,u,t,s=this.a,r=s.d[d],q=this.c
q===$&&A.b()
x=r.a4(0,q)
w=x.a
v=x.b
r=s.b
u=s.e[d]
t=this.d
t===$&&A.b()
q=r.a*0.6+(u-t)*q-w/2
s=r.b-s.c-v
return new A.i(q,s,q+w,s+v)},
Gb(d){var x=this.uJ(d),w=!1
if(x.c>=0)if(x.a<=this.a.b.a)w=d===C.b.J(this.b)||x.gne()>=1.5
return w},
gb4n(){var x,w,v,u=this,t=u.a.a.length,s=A.a([],y.t)
for(x=0;x<t;++x){if(u.Gb(x)){w=u.uJ(x)
w=!(Math.max(Math.abs(w.c-w.a),Math.abs(w.d-w.b))<9)}else w=!1
if(w)s.push(x)}w=A.cH(s)
if(w==null)w=C.b.J(u.b)
v=C.b.J(u.b)
w=Math.max(0,Math.min(A.eH(w),v)-1)
s=A.cl(s)
return new A.j(w,Math.min(t-1,Math.max(A.eH(s==null?v:s),v)+1))}}
B.SW.prototype={
Y(){var x=null
return new B.a_r(A.kP(0,!1,x,x),A.d1(!0,"Cerrar la ficha",!0,!0,x,x,!1),A.d1(!0,"Anterior",!0,!0,x,x,!1),A.d1(!0,"Siguiente",!0,!0,x,x,!1))}}
B.a_r.prototype={
ap(){this.aM()
$.a9.ok$.push(new B.bsG(this))},
aR(d){var x=this
x.aZ(d)
if(d.c.a===x.a.c.a)return
x.w=!0
if(!x.f.gbL()&&!x.r.gbL())x.e.by()},
i(){var x=this
x.d.i()
x.e.i()
x.f.i()
x.r.i()
x.al()},
b_S(d,e){var x,w,v,u,t,s=e.b
A:{if(C.bA.k(0,s)){x=this.a.Q
break A}if(C.bB.k(0,s)){x=this.a.as
break A}x=null
break A}w=$.a9.aC$.d.c
v=w==null?null:w.e
w=$.ev.bX$
w===$&&A.b()
u=!0
if(x!=null)if(e instanceof A.fX){w=w.a
t=A.I(w).j("ax<2>")
if(!(new A.ax(w,t).v(0,C.ea)||new A.ax(w,t).v(0,C.ez)))if(!(new A.ax(w,t).v(0,C.e9)||new A.ax(w,t).v(0,C.ex)))if(!(new A.ax(w,t).v(0,C.eb)||new A.ax(w,t).v(0,C.eA)))w=v!=null&&A.hA(v,C.T)!=null
else w=u
else w=u
else w=u}else w=u
else w=u
if(w)return C.aH
x.$0()
return C.b3},
n(d){var x=this,w=null,v=x.a.c,u=A.bKX(v),t=A.wK(B.ciP())
return A.ak(w,w,w,A.es(C.a4,!0,w,A.bs(A.d_(!1,!1,A.f7(A.Gp(C.kC,A.bo(new B.bsF(x)),x.d),w,t),w,w,w,w,!1,w,w,w,x.gb_R(),w,!0),w,w,new B.as1(u,w),C.M),C.v,C.F,0,w,w,w,w,w,C.cs),!1,w,w,w,!1,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,v.d,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w,w)},
b_T(a1,a2){var x,w,v,u,t,s,r=this,q=null,p=y.w,o=A.P(a1,C.ag,p).w.r,n=a2.a,m=Math.max(16,n*0.04),l=o.c,k=new A.O(m+o.a,0,m+l,0),j=n>=760,i=26+A.P(a1,C.ag,p).w.r.b,h=Math.min(n-k.gd7(),1240),g=n*0.05,f=(h-g)*0.4,e=r.a.c,d=a2.b,a0=new B.QA(e,j?Math.min(f,d*0.62):Math.min(h*0.66,d*0.34),q)
d=k.Dn(24,i)
x=y.p
e=A.b1(A.aF(C.E,A.a([A.dw(A.cy(new A.a8(h,q,j?A.ar(A.a([new A.a8(f,q,new B.aq0(i,a0,q),q),A.b1(r.a87(a1,a2,!0),1)],x),C.q,C.f,C.i,g,q):A.S(A.a([a0,r.a87(a1,a2,!1)],x),C.y,q,C.f,C.i,14,C.k),q),q,q),C.p,r.d,C.a1,new A.au(e.a,y.W),d,q,q,!1,C.a_),D.aFk],x),C.p,C.am,q),1)
d=k.Dn(14+o.d,4)
w=A.al(a1,C.w)
w=w==null?q:w.gah()
n/=Math.max(1,(w==null?C.t:w).a0(10)/10)
v=n>=620||n<380
u=n>=380
n=A.a([],x)
t=r.a.Q
if(t!=null){w=v?C.w2:q
n.push(A.mw("Anterior",q,w,!1,r.f,t,q,u))}s=r.a.as
if(s!=null){w=v?D.OE:q
n.push(A.mw("Siguiente",w,q,!1,r.r,s,q,u))}w=r.a
n.push(A.b1(new A.b8(C.ao,q,1,new B.aeo(w.x,w.y,q),q),1))
n=A.S(A.a([e,A.hV(new A.Y(d,A.ar(n,C.r,C.f,C.i,9,q),q),C.rP,!0)],x),C.r,q,C.f,C.i,0,C.k)
p=A.o1(A.P(a1,C.a0,p).w.a)
return A.aF(C.E,A.a([n,A.bg(q,A.bW(new B.bsD(),q,"Cerrar",44,r.e,!1,r.a.y,22,C.aj,q),q,q,q,p+l,12+o.b,q)],x),C.p,C.am,q)},
a87(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h={}
h.a=null
x=j.a
x.toString
h.a=x.c
w=A.A(d).ok
v=j.a
v.toString
u=v.c
t=A.A(d).ok.x.bW(15)
s=j.w
r=t.aP(C.H)
v=v.f===C.W?A.aY(i,i,i,i,i,i,i,i,i,C.Rk,u.b):A.aY(i,i,i,i,i,i,i,i,i,i,u.e)
q=y.R
s=A.ak(i,i,i,A.fC(A.aY(A.a([A.aY(A.a([D.aYt,v],q),i,i,i,i,i,i,i,i,D.b08,i)],q),i,i,i,i,i,i,i,i,r,u.d),i,i,i,i,i,i,i,i),!0,i,i,i,!1,i,!1,i,i,i,i,i,i,i,i,i,i,i,i,i,i,s,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i)
r=A.ak(i,i,i,A.bo(new B.bsy(h,w,e)),!1,i,i,i,!1,i,!1,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i)
q=A.al(d,C.w)
v=q==null?i:q.gah()
q=y.p
v=A.a([s,C.cj,r,C.bI,new A.b8(C.U,i,i,new A.bu(new A.a6(0,590*Math.max(1,(v==null?C.t:v).a0(10)/10),0,1/0),A.w(h.a.as,i,i,i,i,i,w.y.bW(17),i,i,i,i),i),i),C.kF,new A.Sz(h.a,i)],q)
p=j.a.d
r={}
r.a=null
r.a=p
s=h.a
v.push(new A.oW("Registros reales \xb7 OBIS",A.S(A.a([new A.iw(new B.bsz(r,h),new B.bsA(j),"Mapa OBIS",i,y.d),new A.iw(new B.bsB(r,h),new B.bsC(),"Estad\xedsticas OBIS",i,y.g)],q),C.r,i,C.f,C.i,0,C.k),new A.au(s.c,y.a)))
v.push(C.kE)
h=h.a
s=j.a
r=s.e
q=s.r
o=s.w
n=f?172:120
m=s.z
l=s.at
k=s.ax
v.push(B.bRs(r,n,q,x.f,s.ay,i,k,i,l,m,o,h))
return A.S(v,C.y,i,C.f,C.i,0,C.k)}}
B.aq0.prototype={
n(d){var x=A.hA(d,null).d
x.toString
return A.fS(x,new B.bsW(this,x),new A.cB(this.d,null))}}
B.as1.prototype={
a1(d,e){var x=e.a,w=e.b,v=d.a
v.clipRect(A.bb(new A.i(0,0,0+x,0+w)),$.dj()[1],!0)
v.translate(x*0.27,w*0.38)
d.hA(x*0.8,w*0.9)
$.n()
w=A.o()
x=this.b
w.saf(A.cC(C.j,1,A.a([x.b,x.a,C.F],y.O),C.hn,C.m,null,null,0))
d.m5(w)},
b_(d){return!d.b.k(0,this.b)}}
B.aeo.prototype={
n(d){return A.bo(new B.b40(this))}}
var z=a.updateTypes(["q(+at,item(i,kx))","~()","j9(d0,ht)","h(h,ws)","d(kx,d)","~(d0{alignment:d?,alignmentPolicy:qJ?,curve:jA?,duration:aQ?})","~(kx,d{above!d,below!d})","d(d,+at,item(i,kx))","~(ik)","~(ns)","d0(m)","~(dA)","J_(h,d)","~(aQ)","an<ug>()","ii(ug)","an<uf>()","ii(uf)"])
B.aZf.prototype={
$2(d,e){return d+e.c},
$S:z+3}
B.aZg.prototype={
$2(d,e){return Math.max(d,e.c)},
$S:z+3}
B.bCc.prototype={
$1(d){return d.a},
$S:1217}
B.bCd.prototype={
$2(d,e){return C.h.bc(d.b,e.b)},
$S:1218}
B.bEb.prototype={
$1(d){var x,w,v
for(x=this.a,w=this.b,v=y.y;x.length<=d;)x.push(A.bR(w,!1,!1,v))
return x[d]},
$S:1219}
B.bE9.prototype={
$4(d,e,f,g){var x,w,v,u,t,s,r
for(x=e+g,w=this.a,v=d+f,u=e;u<x;++u){t=w.$1(u)
A.f9(d,v,J.c2(t),null,null)
s=A.ah(t)
r=new A.ei(t,d,v,s.j("ei<1>"))
r.jE(t,d,v,s.c)
if(r.v(0,!0))return!1}return!0},
$S:1220}
B.bEa.prototype={
$1(d){var x,w,v,u,t,s,r=this,q=r.b,p=Math.min(d.b,q),o=d.a
for(x=r.c,w=r.a;!J.yA(x.$1(w.a),!1);)++w.a
v=w.a
for(w=r.d,q-=p,u=0;!w.$4(u,v,p,o);)if(u<q)++u
else{t=v+1
v=t
u=0}for(q=v+o,w=u+p,s=v;s<q;++s)J.c1K(x.$1(s),u,w,!0)
return new A.i(u,v,w,q)},
$S:1221}
B.b4c.prototype={
$2(d,e){return Math.max(d,e.d)},
$S:1222}
B.b4e.prototype={
$1(d){return d.d>this.a},
$S:136}
B.b4d.prototype={
$1(d){return d.b<this.a},
$S:136}
B.aZi.prototype={
$2(d,e){var x=this,w=null,v=x.b?C.u:C.fp,u=x.a,t=A.bYv(u.c),s=A.cG(C.l.A(e?0.5:0.09),1)
return A.eW(A.bo(new B.aZh(u,x.c,e,x.d,x.e,x.f,x.r,x.w)),C.bZ,w,w,C.Q,new A.at(w,w,w,C.nx,w,t,C.x),v,new A.at(w,w,s,C.nx,w,w,C.x),w,w,w,w,w)},
$S:44}
B.aZh.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l=n.b,k=n.a,j=k.c,i=e.b,h=e.d
l=A.bg(m,new B.aq8(n.c,new A.om(j,new A.y(i,Math.max(0,h-l-n.d)),0.06,m),m),m,m,m,m,l,m)
h=A.e8(0,D.a8S,m,0,0,h*0.4)
x=n.f
w=x.x
v=y.p
u=A.bg(m,A.ar(A.a([A.b1(k.e?new A.b8(C.U,m,m,new B.apQ(k.d,m),m):C.a9,1),A.w(n.e,m,m,m,m,m,w.ej(D.a19,13),m,m,m,m)],v),C.r,C.f,C.i,8,m),m,m,12,12,9,m)
k=k.d
t=k?22:14
s=k?22:14
r=k?20:12
q=j.d
if(k){k=A.P(d,C.a0,y.w).w
w=A.w(q,m,m,m,m,m,w.ej(C.ac,15),m,m,m,m)
x=x.e
x.toString
k=A.S(A.a([w,new A.jP(A.w(j.Q,m,3,C.b9,m,m,x.rv(C.b.t(k.a.a*0.025,25,32),1.1,-0.3),m,m,m,m),m)],v),C.q,m,C.f,C.i,5,C.k)}else{p=A.A(d).ok
o=p.f.e5(17,1.15)
k=A.w(q,m,m,m,m,m,o.bW(A.mI(d,q,o,i-28)),m,m,m,m)
j=p.z
j.toString
k=A.S(A.a([k,A.w(n.r,m,2,C.b9,m,m,j.b79(C.br,13,n.w?C.c5:m,1.3),m,m,m,m)],v),C.q,m,C.f,C.i,3,C.k)}return A.aF(C.E,A.a([l,h,u,A.bg(r,k,m,m,t,s,m,m)],v),C.p,C.a6,m)},
$S:126}
B.bsn.prototype={
$2(d,e){var x=null,w=!this.a.c?x:A.cH(new A.ao(D.arh,new B.bsm(d,this.b,e),y.bw)),v=w==null,u=v?6:9,t=A.aV(10),s=A.a([D.aUK],y.p)
if(!v)s.push(A.w(w,x,1,x,x,x,this.b,x,x,x,x))
return A.cn(x,A.ar(s,C.r,C.f,C.I,5,x),C.v,x,new A.at(C.n,x,x,t,x,x,C.x),x,x,x,x,new A.O(6,2,u,2),x,x,x)},
$S:1223}
B.bsm.prototype={
$1(d){return C.b.bZ(A.DB(this.a,d,this.b,null,null,1/0,null).a)+35<=this.c.b},
$S:32}
B.btn.prototype={
$3(d,e,f){return A.h2(A.TS(C.P,f,1+0.07*e),new A.c(5*e,0))},
$S:434}
B.aze.prototype={
$4$above$below(d,e,f,g){var x,w,v,u,t,s=this,r=s.a
r.a=Math.max(r.a+f,C.c.bx(s.c,C.ba)+20)
x=s.e
w=s.d.$2(d,x)
v=s.b
u=s.f
t=r.a
v.b.push(new A.YB(new A.i(u,t,u+x,t+w),d))
v.c.push(new A.Jq(e,r.a))
r.a=r.a+Math.max(g,w+30)},
$S:z+6}
B.azf.prototype={
$1(d){return d.d===this.a.a},
$S:243}
B.azh.prototype={
$1(d){var x,w,v,u=this,t=u.d,s=u.a.b,r=u.b,q=u.c
for(;;){if(!(r.length!==0&&C.c.ga8(r).a<=d))break
x=C.c.nm(r,0)
w=C.c.gX(s).b instanceof B.xE?0:180
v=t?96:66
q.$4$above$below(new B.A8(x),x.a,w,v)}},
$S:7}
B.azg.prototype={
$1(d){return d.b>this.a},
$S:1225}
B.b7H.prototype={
$1(d){var x,w,v,u,t,s=this.a
if(s.c==null)return
x=s.r
x===$&&A.b()
x=x.b
w=x.length
v=0
for(;v<x.length;x.length===w||(0,A.p)(x),++v){u=x[v]
t=u.b
if(t instanceof B.pE&&t.a.a===s.a.f)s.a54(u.a)}},
$S:2}
B.b7P.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=A.Q(1/0,e.a,e.b),g=A.Q(1/0,e.c,e.d),f=A.al(d,C.w)
f=f==null?i:f.gah()
x=Math.max(1,(f==null?C.t:f).a0(10)/10)
f=y.w
w=A.o1(A.P(d,C.a0,f).w.a)
v=h/x<600
u=A.P(d,C.ag,f).w.r.d
t=this.a
t.w=u+(v?60*Math.min(x,1.5):0)
s=A.A(d)
r=A.al(d,C.w)
r=r==null?i:r.gah()
if(r==null)r=C.t
q=new B.ash(d,s.ok,r,A.P(d,C.a0,f).w.a.a)
r=t.a
s=r.d
r=r.e
p=v?w:w+186*x+10
o=t.r=B.c3n(s,r,h,w,h<600,p,q.gb2())
$.a9.ok$.push(new B.b7N(t))
n=new B.b6m(o)
p=t.d
f=A.bs(i,i,i,new B.arY(o,new B.b7O(t),A.P(d,C.a0,f).w.a.gne(),p),C.M)
r=t.a.c
s=t.aOz(o,n,q)
m=o.d
m===$&&A.b()
l=n.gjN()
k=o.c
j=y.p
j=A.a([new A.cB(f,i),new A.iN(A.EA(p,i,i,!1,A.a([new A.hM(r,i),s,new A.hM(new A.a8(i,u+Math.max(m-l,k[k.length-2].b+g/2-l),i,i),i)],j)),i)],j)
f=t.f
if(v)j.push(A.bg(u+10,new A.b8(C.ao,i,i,new B.Wy(f,!0,i),i),i,i,w,w,i,i))
else j.push(A.bg(i,new B.Wy(f,!1,i),i,i,i,w,g-u-176*x,i))
return A.aF(C.E,j,C.p,C.am,i)},
$S:126}
B.b7N.prototype={
$1(d){return this.a.a6L()},
$S:2}
B.b7O.prototype={
$0(){var x=this.a,w=x.gRs()
x=x.d.gbf().at
x.toString
return w-x},
$S:40}
B.b7M.prototype={
$1(d){var x=C.c.hP(this.a.b,new B.b7K(d))
return x<0?null:x},
$S:435}
B.b7K.prototype={
$1(d){return B.bSW(d.b).k(0,this.a)},
$S:z+0}
B.b7L.prototype={
$2(d,e){return this.a.aOy(this.b.b[e],e,this.c)},
$S:164}
B.b7J.prototype={
$1(d){if(d)this.b.a54(this.a.a)},
$S:4}
B.b7I.prototype={
$0(){return this.b.a.t5(this.a.a)},
$S:0}
B.b2h.prototype={
$2(d,e){return new A.Y(C.h9,A.bo(new B.b2g(this.a,this.b,e)),null)},
$S:67}
B.b2g.prototype={
$2(d,e){var x=null,w=this.c?1.08:1,v=A.P(d,C.B,y.w).w.ax?C.u:C.cp,u=this.a,t=u.b,s=this.b.d
return A.S(A.a([A.yI(C.P,new A.om(t,u.a,0.05,x),C.h7,v,w),C.bj,A.fC(s.aoy(t,e.b),x,x,x,x,x,C.aA,x,x),A.fC(s.alb(u.b),x,x,x,x,x,x,x,x)],y.p),C.r,x,C.f,C.i,0,C.k)},
$S:68}
B.b6n.prototype={
$2(d,e){return Math.max(d,e.a.d)},
$S:z+7}
B.b6q.prototype={
$1(d){return d.a.d>this.a},
$S:z+0}
B.b6r.prototype={
$1(d){return d.b instanceof B.pE},
$S:z+0}
B.b6p.prototype={
$1(d){return d.a.b<this.a},
$S:z+0}
B.b6o.prototype={
$1(d){return d.b instanceof B.pE},
$S:z+0}
B.bd1.prototype={
$3(d,e,f){var x=null,w=A.ED(e).c,v=this.a,u=this.b,t=this.c
return v.d?new A.jP(new A.Y(C.tF,A.dG(C.P,A.ar(A.a([A.w(A.ce(C.b.J(e))+" m",x,x,x,x,x,u,x,x,x,x),A.w(w,x,x,x,x,x,t,x,x,x,x)],y.p),C.h6,C.f,C.i,10,C.ad),C.aJ),x),x):v.aNw(d,e,w,u,t)},
$S:413}
B.aEl.prototype={
$2(d,e){var x,w,v,u=this.a,t=u.aH0(d,e.b),s=y.p,r=A.a([],s)
for(x=u.e,w=0;w<3;++w){v=D.aqY[w]
r.push(new B.are(v,x.v(0,v),new B.aEk(u,v),null))}return A.S(A.a([t,D.aDJ,A.cf(C.J,r,C.aI,C.T,null,C.J,0,4)],s),C.y,null,C.f,C.I,0,C.k)},
$S:68}
B.aEk.prototype={
$0(){return this.a.r.$1(this.b)},
$S:0}
B.aEh.prototype={
$1(d){return d+1},
$S:45}
B.aEi.prototype={
$0(){return 1},
$S:54}
B.aEj.prototype={
$0(){return this.a.f.$1(this.b)},
$S:0}
B.bbd.prototype={
$2(d,e){var x,w,v,u,t,s=null,r=this.a,q=r.r,p=q?D.abB:D.abJ,o=r.f
if(o)x=C.H.A(0.15)
else x=C.l.A(e?0.08:0)
w=A.aV(14)
q=q?8:12
v=A.a([],y.p)
u=r.d
t=this.b
if(u!=null)v.push(new A.om(u,t,0,s))
else v.push(A.ua(s,s,t))
t=this.c
v.push(A.b1(A.w(r.c.c,s,s,s,s,s,t,s,s,s,s),1))
v.push(A.w(""+r.e,s,s,s,s,s,t.yt(o?C.H:C.aC,C.aU),s,s,s,s))
return A.cn(s,A.ar(v,C.r,C.f,C.i,q,s),C.v,D.Ud,new A.at(x,s,s,w,s,s,C.x),s,s,s,s,p,s,s,s)},
$S:64}
B.bvo.prototype={
$2(d,e){var x=null,w=C.l.A(e?0.08:0),v=A.aV(14),u=this.a,t=u.d,s=t?C.H:x,r=A.aV(5),q=A.cG(t?C.H:C.aC,1.5)
t=t?D.aep:x
return A.cn(x,A.ar(A.a([A.cn(x,t,C.v,x,new A.at(s,x,q,r,x,x,C.x),x,16,x,x,x,x,x,16),new A.ch(1,C.ap,A.w(u.c.c,x,x,x,x,x,A.A(d).ok.x.bW(13.5),x,x,x,x),x)],y.p),C.r,C.f,C.I,10,x),C.v,C.dZ,new A.at(w,x,x,v,x,x,C.x),x,x,x,x,C.ie,x,x,x)},
$S:64}
B.bhL.prototype={
$1(d){var x=this.a
if(x.c!=null)x.xg(!1)},
$S:2}
B.bhK.prototype={
$1(d){if(!d)this.a.xg(!1)},
$S:4}
B.bhJ.prototype={
$1(d){return this.a.xg(!1)},
$S:42}
B.bhI.prototype={
$2(d,e){var x,w,v,u=null,t=e.a
t=A.f_(e.b,new A.i(0,0,0+t.a,0+t.b))
x=this.a
w=x.a
v=w.c
w=w.e
return new A.j5(new B.bvK(t,this.b,this.c,u),A.Tm(new B.a5V(v,w.b,w.c,x.gaP1(),x.gaHy(),u),!1,u,!0,x.d,u,u,u,u,u),u)},
$S:1227}
B.bhH.prototype={
$2(d,e){var x,w=this,v=null,u=A.bT(e?704643071:352321535),t=A.aV(22),s=A.cG(C.bV,1),r=w.b,q=A.a([new A.ch(1,C.ap,A.w(w.a.a.e.b.c,v,1,C.b9,v,v,r,v,v,v,v),v)],y.p),p=w.c
if(p>0){x=A.aV(10)
q.push(A.cn(v,A.w(""+p,v,v,v,v,v,r.Yf(C.F,12,C.c6,1.6666666666666667),C.aA,v,v,v),C.v,D.U_,new A.at(C.H,v,v,x,v,v,C.x),v,v,v,v,D.abC,v,v,v))}r=w.d?0.5:0
q.push(A.bGt(D.aez,A.P(d,C.B,y.w).w.ax?C.u:C.a4,r))
return A.cn(v,A.ar(q,C.r,C.f,C.I,8,v),C.v,C.dZ,new A.at(u,v,s,t,v,v,C.x),v,v,v,v,D.aaX,v,v,v)},
$S:64}
B.bhU.prototype={
$0(){return this.a.Q=null},
$S:0}
B.bhR.prototype={
$1(d){var x=this.a
if(x.c!=null)x.aHL()},
$S:2}
B.bhT.prototype={
$1(d){return d.a===this.a},
$S:49}
B.bhW.prototype={
$1(d){var x=this.b.a
x.toString
return x.EX(this.a.a.akD(d))},
$S:268}
B.bhS.prototype={
$2(d,e){var x,w=null,v=this.a,u=A.a([new A.hM(this.b,w)],y.p),t=this.c
if(t.length===0)u.push(new A.hM(new B.ajK(v.gaCZ(),w),w))
else{x=A.o1(A.P(d,C.a0,y.w).w.a)
u.push(new A.p2(new A.O(x,0,x,0),v.aB4(t,e.b),w))}u.push(new A.hM(new A.a8(w,24+A.P(d,C.ag,y.w).w.r.d,w,w),w))
return new A.iN(A.EA(v.f,w,w,!1,u),w)},
$S:436}
B.bhN.prototype={
$1(d){return d.a===A.cH(this.a)},
$S:49}
B.bhO.prototype={
$1(d){return d.a!==A.cH(this.a)},
$S:49}
B.bhQ.prototype={
$1(d){var x=C.c.hP(this.a,new B.bhM(d))
return x<0?null:x},
$S:435}
B.bhM.prototype={
$1(d){return new A.au(d.a,y.W).k(0,this.a)},
$S:49}
B.bhP.prototype={
$2(d,e){var x=this,w=x.c,v=w[e],u=C.c.v(x.d,v.a),t=x.a
w=t.b.ab(w[e].a)
return x.b.b13(v,e,u,t.a,w)},
$S:164}
B.bhV.prototype={
$0(){return this.a.aby(this.b)},
$S:0}
B.bjc.prototype={
$2(d,e){var x=null,w=this.a.x
w.toString
return A.cy(new A.Y(C.eV,A.w("Quitar filtros",x,x,x,x,x,w.b77(C.H,e?C.eK:x,C.H,15),x,x,x,x),x),1,1)},
$S:128}
B.biL.prototype={
$0(){return this.a.ac7(this.b)},
$S:0}
B.biM.prototype={
$0(){return this.a.ac7(this.b)},
$S:0}
B.biN.prototype={
$0(){var x=this.a,w=x.d
if(w!=null)w.i()
x.d=this.b},
$S:0}
B.aNB.prototype={
$2(d,e){return this.a.aCn(d,e.b)},
$S:34}
B.aNA.prototype={
$2(d,e){var x=this.a,w=x.d[d]
return new B.J_(w,e,this.b<600,x.e.$1(w.a),new B.aNz(x,d),null)},
$S:z+12}
B.aNz.prototype={
$0(){var x=this.a
return x.f.$1(x.d[this.b])},
$S:0}
B.biZ.prototype={
$2(d,e){var x=this,w=null,v=x.b,u=x.a,t=u.e,s=t?10:14,r=u.c,q=A.bYv(r),p=A.aV(24),o=A.cG(C.l.A(e?0.5:0.09),1),n=x.c,m=x.d
t=t?C.b.t(m*0.22,120,190):C.b.t(m*0.32,180,280)
return A.cn(w,A.S(A.a([new A.om(r,new A.y(n,t),0.04,w),C.b8,new A.jP(new A.eA(new B.biY(u,x.e,n),w),w),C.bJ,A.w(r.Q,w,w,w,w,w,x.f.z.ej(C.cn,15),w,w,w,w),C.QS,C.cH,new B.aj_(e,w)],y.p),C.q,w,C.f,C.i,0,C.k),C.v,w,new A.at(w,w,o,p,w,q,C.x),w,w,w,w,new A.O(v,s,v,v),w,w,w)},
$S:64}
B.biY.prototype={
$1(d){var x=null,w=this.a.c.d,v=this.b
return A.w(w,x,x,x,x,x,v.bW(A.mI(d,w,v,this.c)),x,x,x,x)},
$S:1229}
B.bm5.prototype={
$1(d){var x=this.a
if(x.c!=null)x.P(new B.bm4(x,this.b))},
$S:2}
B.bm4.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.bm3.prototype={
$4(d,e,f,g){var x=f==null
if(!x)this.a.adt(!0)
x=x?0:1
return A.h6(e,C.Q,A.P(d,C.B,y.w).w.ax?C.u:C.cp,null,x)},
$S:437}
B.bm2.prototype={
$3(d,e,f){this.a.adt(!1)
return C.a9},
$S:71}
B.bDU.prototype={
$2(d,e){return C.b.bc(d.b,e.b)},
$S:1231}
B.aYj.prototype={
$2(d,e){var x,w,v,u=A.al(d,C.w)
u=u==null?null:u.gah()
x=this.b
w=this.c
v=y.p
return e.b-this.a.f-18<200*Math.max(1,(u==null?C.t:u).a0(10)/10)?A.S(A.a([x,w],v),C.q,null,C.f,C.i,18,C.k):A.ar(A.a([x,A.b1(w,1)],v),C.r,C.f,C.i,18,null)},
$S:111}
B.aYi.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p=A.a([],y.p)
for(x=this.b.e,w=A.da(x,0,A.fe(3,"count",y.S),A.ah(x).c),v=w.$ti,w=new A.b9(w,w.gI(0),v.j("b9<aB.E>")),u=this.c,t=e.b,s=this.a,v=v.j("aB.E");w.p();){r=w.d
if(r==null)r=v.a(r)
q=r.b
p.push(new A.BQ(q,"Ver en el atlas: "+q,new B.aYh(s,r),!1,!1,u.bW(A.mI(d,q,u,t)),null))}if(x.length>3)p.push(new B.Cb("\u2026",u,null))
return A.cf(C.J,p,C.bQ,C.T,null,C.J,0,18)},
$S:132}
B.aYh.prototype={
$0(){return this.a.a.$1(this.b.a)},
$S:0}
B.aYg.prototype={
$1(d){return d.b},
$S:1232}
B.aYn.prototype={
$2(d,e){var x=this.a
return x.aZR(this.b,x.c[d],e)},
$S:426}
B.aYm.prototype={
$0(){return this.a.d.$1(this.b)},
$S:0}
B.aYl.prototype={
$2(d,e){var x=null,w=C.l.A(e?0.13:0.05),v=A.aV(14),u=this.a
return A.cn(x,A.S(A.a([new A.a8(x,54,A.cy(new A.H8(u,new A.y((this.b-20)*0.88,48),x),x,x),x),A.w(u.d,x,x,x,x,x,A.A(d).ok.x.e5(13,1.25),x,x,x,x)],y.p),C.y,x,C.f,C.i,6,C.k),C.v,x,new A.at(w,x,x,v,x,x,C.x),x,x,x,x,D.aao,x,x,x)},
$S:64}
B.aYo.prototype={
$0(){var x=A.eG(this.a.a,0,null)
if(x.ghB()==="https")b.G.window.open(x.m(0),"_blank","noopener,noreferrer")
return null},
$S:0}
B.brJ.prototype={
$1(d){return d.a===this.a},
$S:49}
B.brD.prototype={
$1(d){return Math.abs(Math.log(d.y/this.a.y))},
$S:137}
B.brI.prototype={
$0(){var x=this.a
return x.e=C.b.t(this.b,0,x.a.d.length-1)},
$S:0}
B.brM.prototype={
$0(){},
$S:0}
B.brK.prototype={
$1(d){var x,w,v,u={}
u.a=null
x=this.a.y
x.toString
w=B.aPz(x,d).gb4n()
v=w.a
u.a=v
return A.a7p(w.b-v+1,new B.brL(u),y.S)},
$S:1233}
B.brL.prototype={
$1(d){return this.a.a+d},
$S:45}
B.brQ.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=y.w,m=A.o1(A.P(d,C.a0,n).w.a),l=e.b,k=e.d-A.P(d,C.ag,n).w.r.d,j=A.al(d,C.w)
j=j==null?o:j.gah()
x=(j==null?C.t:j).a0(10)/10
w=l<600?C.b.t(k-185-180*x,180,420):C.b.t(k-120-110*x,230,560)
v=l-2*m
u=new A.y(v,w)
l=A.al(d,C.w)
l=l==null?o:l.gah()
t=15+19*((l==null?C.t:l).a0(10)/10)
l=this.a
j=l.y
if(J.k(j==null?o:j.b,u)){j=l.y
j=(j==null?o:j.c)!==t}else j=!0
if(j){j=l.a.d
s=new B.aYI(j,u,t,A.a([],y.e),A.a([],y.n))
s.az5(j,u,t)
l.y=s}l.z=l.acf()
n=A.P(d,C.ag,n).w
j=l.a.c
s=A.wK(l.gb_u())
r=y.p
q=A.a([l.b_A()],r)
if(l.a.d.length>1)C.c.E(q,A.a([C.cj,l.b_r()],r))
q.push(C.ef)
p=A.al(d,C.w)
p=p==null?o:p.gah()
q.push(l.b_B(v>=560*((p==null?C.t:p).a0(10)/10)))
return new A.iN(A.dw(A.S(A.a([j,A.f7(A.d_(!1,o,new A.Y(new A.O(m,0,m,0),A.S(q,C.y,o,C.f,C.i,0,C.k),o),o,o,o,l.x,!1,o,o,o,l.gb_s(),o,o),o,s)],r),C.y,o,C.f,C.i,0,C.k),C.p,o,C.a1,o,new A.O(0,0,0,16+n.r.d),o,o,!1,C.a_),o)},
$S:436}
B.brO.prototype={
$1(d){var x=this.a,w=x.e,v=d.e
v.toString
return x.xP(w-v/90)},
$S:8}
B.brN.prototype={
$1(d){var x=this.a
return x.xP(C.b.h6(x.e))},
$S:23}
B.brE.prototype={
$0(){var x=this.a
return x.xP(C.b.h6(x.e)-1)},
$S:0}
B.brF.prototype={
$1(d){return this.a.xP(C.b.h6(d))},
$S:7}
B.brG.prototype={
$1(d){var x=this.a.a.d[C.b.J(d)],w=x.y
w=A.r9(w)==null?"menos de 0,1 mm":A.bKO(w)
return x.d+", "+w},
$S:22}
B.brH.prototype={
$0(){var x=this.a
return x.xP(C.b.h6(x.e)+1)},
$S:0}
B.brP.prototype={
$0(){return this.a.a.t5(this.b)},
$S:0}
B.bsU.prototype={
$2(d,e){var x=null,w=A.bT(e&&!this.a.e?788529151:352321535),v=this.a
return A.jT(new A.be(new A.at(w,x,x,x,x,x,C.bx),C.X,A.cy(new A.wW(v.d,new A.eh(C.dW,C.n.A(v.e?0.4:1),20,1.5,0,x),x),x,x),x),44)},
$S:58}
B.brB.prototype={
$0(){var x,w,v=this,u=v.c,t=v.d,s=v.e,r=0+(u+t+26),q=new A.i(0,0,r,0+s),p=v.f
$.n()
p.dz(q,A.o())
x=A.o()
w=v.r
x.saf(D.DY.eF(new A.i(0,0,0+w.a,0+w.b)))
p.b8(q,x)
x=A.o()
x.a=C.fY
x.saf(A.bw(C.j,new A.c(r,0),D.ao3,E.v2,C.m,null))
p.b8(q,x)
p.a.restore()
x=v.a
t=u+t/2
x.a.f1(p,new A.c(t,s),v.w)
v.b.b_f(p,B.c9j(x.a),t,v.x)},
$S:0}
B.bEi.prototype={
$1(d){return d.y>=1.7},
$S:49}
B.aYJ.prototype={
$1(d){var x,w,v,u,t,s,r,q
for(x=this.a,w=x.gb0c(),v=w.length,u=0,t=0;t<w.length;w.length===v||(0,A.p)(w),++t){s=w[t]
if(s.Gb(d)){r=s.c
r===$&&A.b()
u=Math.max(u,r)}}q=x.a[d]
return C.h.t(C.b.bZ(512*q.y/B.cc1(q).gne()*u/64)*64,64,512)},
$S:51}
B.bsG.prototype={
$1(d){var x=this.a
if(x.c!=null)x.e.by()},
$S:2}
B.bsF.prototype={
$2(d,e){return this.a.b_T(d,new A.y(A.Q(1/0,e.a,e.b),A.Q(1/0,e.c,e.d)))},
$S:34}
B.bsD.prototype={
$2(d,e){var x=null,w=e?D.Yn:C.o_
return new A.be(new A.at(w,x,A.cG(C.lh,1),x,x,x,C.bx),C.X,D.WG,x)},
$S:69}
B.bsy.prototype={
$2(d,e){var x,w=null,v=this.b.e
v.toString
x=v.e5(C.b.t(this.c.a*0.038,30,50),1.1)
v=this.a.a.Q
return A.w(v,w,w,w,w,w,x.bW(A.mI(d,v,x,e.b)),w,w,w,w)},
$S:81}
B.bsz.prototype={
$0(){return B.bCa(this.a.a,this.b.a.c)},
$S:z+14}
B.bsA.prototype={
$1(d){var x,w,v,u,t,s=null,r=A.a([],y.p),q=this.a.a.r
if(q!=null){x=d.c.length!==0
w=q}else{w=s
x=!1}if(x){x=A.a([],y.X)
for(v=d.c,u=v.length,t=0;t<u;++t)x.push(v[t].b)
r.push(new B.FV(x,w,168,s))}r.push(new A.cR("Celdas con registros",""+d.c.length,s))
r.push(D.b22)
return A.S(r,C.r,s,C.f,C.i,0,C.k)},
$S:z+15}
B.bsB.prototype={
$0(){return B.bCb(this.a.a,this.b.a.c)},
$S:z+16}
B.bsC.prototype={
$1(d){var x,w,v,u,t=null,s=y.p,r=A.a([new A.cR("Registros hist\xf3ricos",""+d.b,t)],s),q=d.r,p=q.length
if(p!==0){x=A.a([],s)
for(w=0;w<p;++w){v=q[w]
u=v.a
x.push(new A.cR(""+u+"\u2013"+(u+9),""+v.b,t))}r.push(new A.oW("Por d\xe9cada",A.S(x,C.r,t,C.f,C.i,0,C.k),t))}q=d.w
p=q.length
if(p!==0){s=A.a([],s)
for(w=0;w<p;++w){v=q[w]
s.push(new A.cR("Intervalo desde "+A.z(v.a)+" m",""+v.b,t))}r.push(new A.oW("Por profundidad",A.S(s,C.r,t,C.f,C.i,0,C.k),t))}return A.S(r,C.r,t,C.f,C.i,0,C.k)},
$S:z+17}
B.bsW.prototype={
$2(d,e){var x=this.b.at
return A.h2(e,new A.c(0,x!=null?Math.max(0,x-this.a.c):0))},
$S:77}
B.b40.prototype={
$2(d,e){var x,w=null,v=this.a,u=v.c,t=A.aY(w,w,w,w,w,w,w,w,w,A.bRr(d,!1),u),s=A.al(d,C.w)
s=s==null?w:s.gah()
x=A.dr(w,w,w,w,t,C.ae,C.Z,w,s==null?C.t:s,C.al)
x.cY()
t=x.b.c
x.i()
t=t<=e.b-36?w:"Volver"
return A.mw(u,w,w,!1,w,v.d,t,!0)},
$S:1234};(function aliases(){var x=B.a14.prototype
x.axj=x.ap
x.axi=x.i
x=B.a1U.prototype
x.aym=x.i})();(function installTearOffs(){var x=a._static_2,w=a._instance_0u,v=a._instance_2u,u=a._instance_1u,t=a.installInstanceTearOff,s=a.installStaticTearOff
x(B,"cq4","c3o",4)
var r
w(r=B.VG.prototype,"ghw","d1",1)
w(r,"gaEh","a6L",1)
v(B.ash.prototype,"gb2","baC",4)
w(r=B.Xl.prototype,"gaP6","aP7",1)
u(r,"gaP1","aP2",8)
u(r,"gaHy","aHz",9)
v(r,"gaP4","aP5",2)
u(r=B.Xm.prototype,"gTx","Ty",10)
u(r,"gTz","aby",11)
w(r,"gaCZ","aD_",1)
u(r=B.a_m.prototype,"gb_y","b_z",13)
v(r,"gb_s","b_t",2)
t(r,"gb_u",0,1,null,["$5$alignment$alignmentPolicy$curve$duration","$1","$2$alignmentPolicy","$4$alignment$curve$duration"],["JK","b_v","b_w","b_x"],5,0,0)
s(B,"ciP",1,null,["$5$alignment$alignmentPolicy$curve$duration","$1","$2$alignmentPolicy","$4$alignment$curve$duration"],["bsE",function(d){var q=null
return B.bsE(d,q,q,q,q)},function(d,e){return B.bsE(d,null,e,null,null)},function(d,e,f,g){return B.bsE(d,e,null,f,g)}],5,0)
v(B.a_r.prototype,"gb_R","b_S",2)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inherit,u=a.inheritMany
v(B.ani,A.abV)
v(B.aRG,B.ani)
u(A.a1,[B.abY,B.aYY,B.aYX,B.ws,B.ug,B.uf,B.kx,B.azd,B.ash,B.aG7,B.aYI,B.a8Z])
v(B.Hc,A.iV)
v(B.Rv,A.qE)
v(B.SO,A.qS)
v(B.ns,A.Is)
u(A.rS,[B.aZf,B.aZg,B.bCd,B.b4c,B.aZi,B.aZh,B.bsn,B.b7P,B.b7L,B.b2h,B.b2g,B.b6n,B.aEl,B.bbd,B.bvo,B.bhI,B.bhH,B.bhS,B.bhP,B.bjc,B.aNB,B.aNA,B.biZ,B.bDU,B.aYj,B.aYi,B.aYn,B.aYl,B.brQ,B.bsU,B.bsF,B.bsD,B.bsy,B.bsW,B.b40])
u(A.mV,[B.bCc,B.bEb,B.bE9,B.bEa,B.b4e,B.b4d,B.bsm,B.btn,B.aze,B.azf,B.azh,B.azg,B.b7H,B.b7N,B.b7M,B.b7K,B.b7J,B.b6q,B.b6r,B.b6p,B.b6o,B.bd1,B.aEh,B.bhL,B.bhK,B.bhJ,B.bhR,B.bhT,B.bhW,B.bhN,B.bhO,B.bhQ,B.bhM,B.biY,B.bm5,B.bm3,B.bm2,B.aYg,B.brJ,B.brD,B.brK,B.brL,B.brO,B.brN,B.brF,B.brG,B.bEi,B.aYJ,B.bsG,B.bsA,B.bsC])
u(B.aYX,[B.awq,B.b6l])
u(B.aYY,[B.b4b,B.b6m])
u(A.v,[B.ac8,B.apQ,B.aq8,B.asm,B.aj4,B.adV,B.Wy,B.a5V,B.ah5,B.are,B.ajK,B.a8h,B.J_,B.aj_,B.WL,B.Cb,B.abz,B.abB,B.abC,B.abA,B.a_C,B.aq0,B.aeo])
u(B.kx,[B.xE,B.A8,B.pE])
u(A.W,[B.MJ,B.Pf,B.Pi,B.FV,B.QA,B.SF,B.Wk,B.SW])
u(A.a0,[B.a14,B.Xl,B.Xm,B.ajl,B.al0,B.a1U,B.ah8,B.a_r])
v(B.VG,B.a14)
u(A.vv,[B.b7O,B.b7I,B.aEk,B.aEi,B.aEj,B.bhU,B.bhV,B.biL,B.biM,B.biN,B.aNz,B.bm4,B.aYh,B.aYm,B.aYo,B.brI,B.brM,B.brE,B.brH,B.brP,B.brB,B.bsz,B.bsB])
u(A.zc,[B.afZ,B.arY,B.apo,B.as1])
v(B.bvK,A.abG)
v(B.a_m,B.a1U)
v(B.bkC,A.a65)
x(B.ani,A.a3j)
w(B.a14,A.he)
w(B.a1U,A.dO)})()
A.a0e(b.typeUniverse,JSON.parse('{"Hc":{"iV":[],"ue":[],"fT":["R"],"oA":[],"ef":[]},"Rv":{"qE":[],"d3":[],"aE":["R","iV"],"N":[],"aH":[],"aE.1":"iV","aE.0":"R"},"SO":{"qS":[],"aI":[],"e":[]},"ac8":{"v":[],"e":[]},"apQ":{"v":[],"e":[]},"aq8":{"v":[],"e":[]},"xE":{"kx":[]},"A8":{"kx":[]},"pE":{"kx":[]},"MJ":{"W":[],"e":[]},"VG":{"a0":["MJ"]},"asm":{"v":[],"e":[]},"aj4":{"v":[],"e":[]},"afZ":{"Z":[]},"adV":{"v":[],"e":[]},"arY":{"Z":[]},"Wy":{"v":[],"e":[]},"a5V":{"v":[],"e":[]},"ah5":{"v":[],"e":[]},"are":{"v":[],"e":[]},"Pf":{"W":[],"e":[]},"Xl":{"a0":["Pf"]},"Pi":{"W":[],"e":[]},"Xm":{"a0":["Pi"]},"ajK":{"v":[],"e":[]},"FV":{"W":[],"e":[]},"ajl":{"a0":["FV"]},"J_":{"v":[],"e":[]},"a8h":{"v":[],"e":[]},"aj_":{"v":[],"e":[]},"QA":{"W":[],"e":[]},"al0":{"a0":["QA"]},"WL":{"v":[],"e":[]},"Cb":{"v":[],"e":[]},"abz":{"v":[],"e":[]},"abB":{"v":[],"e":[]},"abC":{"v":[],"e":[]},"abA":{"v":[],"e":[]},"SF":{"W":[],"e":[]},"Wk":{"W":[],"e":[]},"a_m":{"a0":["SF"]},"a_C":{"v":[],"e":[]},"ah8":{"a0":["Wk"]},"apo":{"Z":[]},"SW":{"W":[],"e":[]},"a_r":{"a0":["SW"]},"aq0":{"v":[],"e":[]},"as1":{"Z":[]},"aeo":{"v":[],"e":[]}}'))
var y=(function rtii(){var x=A.ab
return{V:x("d0"),O:x("r<f>"),J:x("r<d0>"),R:x("r<fW>"),H:x("r<qg>"),k:x("r<M<q>>"),I:x("r<ws>"),u:x("r<a8Z>"),Q:x("r<+at,item(i,kx)>"),m:x("r<+(dA,d)>"),L:x("r<+(m,m)>"),M:x("r<+depth,y(d,d)>"),v:x("r<+fromM,records(d,h)>"),Y:x("r<+decade,records(h,h)>"),_:x("r<+h,w(h,h)>"),A:x("r<+records,sssPsu(h,d)>"),F:x("r<+records,sstC(h,d)>"),c:x("r<+records,year(h,h)>"),X:x("r<+east,north,south,west(d,d,d,d)>"),T:x("r<i>"),r:x("r<dv>"),B:x("r<xg>"),e:x("r<y>"),cS:x("r<dA>"),s:x("r<m>"),p:x("r<e>"),n:x("r<d>"),t:x("r<h>"),z:x("bk<a0<W>>"),j:x("M<@>"),P:x("bv<m,@>"),f:x("bv<@,@>"),w:x("ka"),E:x("ws"),g:x("iw<uf>"),d:x("iw<ug>"),c8:x("+(dA,d)"),ar:x("+fromM,records(d,h)"),aK:x("+decade,records(h,h)"),al:x("+records,sssPsu(h,d)"),cR:x("+records,sstC(h,d)"),a9:x("+records,year(h,h)"),x:x("R"),cz:x("d3"),q:x("jU"),l:x("Hc"),aO:x("Bx"),D:x("iV"),U:x("dA"),b:x("uf"),Z:x("ug"),a0:x("ns"),N:x("m"),be:x("aR<d>"),bX:x("fL"),h:x("au<ky>"),aS:x("au<+(kE,ik)>"),o:x("au<+(m,d)>"),W:x("au<m>"),a:x("au<h>"),aJ:x("fM<d>"),G:x("aZ<d>"),bw:x("ao<m>"),y:x("q"),i:x("d"),bJ:x("@"),S:x("h"),C:x("ik?"),aL:x("M<@>?"),cM:x("a1?"),K:x("fL?"),b9:x("~")}})();(function constants(){var x=a.makeConstList
D.U_=new A.a6(20,1/0,20,1/0)
D.Ud=new A.a6(0,1/0,54,1/0)
D.a3G=new A.f(1,0.0392156862745098,0.37254901960784315,0.5254901960784314,C.d)
D.Xz=new A.f(1,0.011764705882352941,0.12549019607843137,0.24705882352941178,C.d)
D.av1=x([D.a3G,C.t4,D.Xz],y.O)
D.DY=new A.ci(C.a8,C.ab,C.m,D.av1,E.v2,null)
D.UA=new A.at(null,null,null,C.l3,null,D.DY,C.x)
D.VW=new B.aRG()
D.aUL=new A.eh(C.hG,C.l,20,1.5,0,null)
D.WG=new A.hU(C.P,1,1,D.aUL,null)
D.Yn=new A.f(1,0.10588235294117647,0.1450980392156863,0.18823529411764706,C.d)
D.a_i=new A.f(0.9803921568627451,0.0392156862745098,0.06666666666666667,0.11764705882352941,C.d)
D.a19=new A.f(0.788235294117647,1,1,1,C.d)
D.Aw=new A.f(1,0.8352941176470589,0.9019607843137255,0.9333333333333333,C.d)
D.a4p=new A.f(0.25882352941176473,1,1,1,C.d)
D.anv=new A.ci(C.a8,C.ab,C.m,G.ES,C.F1,null)
D.Uo=new A.at(null,null,null,null,null,D.anv,C.x)
D.a8S=new A.be(D.Uo,C.X,null,null)
D.X5=new A.f(1,0.01568627450980392,0.08627450980392157,0.22745098039215686,C.d)
D.Uz=new A.at(D.X5,null,null,null,null,null,C.bx)
D.a8T=new A.be(D.Uz,C.X,null,null)
D.aak=new A.O(0,9,0,0)
D.aao=new A.O(10,8,10,10)
D.aay=new A.O(14,12,14,12)
D.aaX=new A.O(18,6,14,6)
D.ab5=new A.O(20,13,20,13)
D.abk=new A.O(24,60,24,60)
D.abB=new A.O(4,6,8,6)
D.abC=new A.O(5,0,5,0)
D.abJ=new A.O(8,6,12,6)
D.acN=new A.bQ("Estad\xedsticas OBIS no v\xe1lidas",null,null)
D.adh=new A.bQ("Malla OBIS sin FeatureCollection v\xe1lida",null,null)
D.ae8=new A.bE(63030,"MaterialIcons",!1)
D.aep=new A.dg(D.ae8,13,C.F,null,null,null)
D.aez=new A.dg(C.oP,20,C.n,null,null,null)
D.a6O=new A.f(0.8784313725490196,0,0,0,C.d)
D.ao3=x([C.V,D.a6O,C.a3],y.O)
D.aX9=new B.ns("Dan luz",0,"luz")
D.aX8=new B.ns("Amenazadas",1,"amenazada")
D.aXa=new B.ns("De m\xe1s de 4 metros",2,"grande")
D.aqY=x([D.aX9,D.aX8,D.aXa],A.ab("r<ns>"))
D.arh=x(["M\xedralo por dentro, capa a capa","M\xedralo por dentro"],y.s)
D.a78=new A.f(0.6666666666666666,0,0,0,C.d)
D.UE=new A.eX(0,C.bg,D.a78,G.Kj,60)
D.atW=x([D.UE],A.ab("r<eX>"))
D.avP=x([C.eG,C.f1],A.ab("r<qJ>"))
D.aUz=new A.dv(G.A7,C.j,14)
D.awa=x([D.aUz],y.r)
D.anT=x([0,1],y.t)
D.anV=x([0,2,1],y.t)
D.anW=x([0,2,1,3],y.t)
D.ax0=x([D.anT,D.anV,D.anW],A.ab("r<M<h>>"))
D.aUm=new A.dv(C.F,C.dT,8)
D.pj=x([D.aUm],y.r)
D.aAN={caballito:0,carabela:1,gallina:2,isopodo:3,lophelia:4,maerl:5,magnapinna:6,melena:7,noctiluca:8,pinguino:9,regadera:10,sargazo:11,sifonoforo:12,thalassia:13,umbellula:14,yeti:15}
D.vu=new A.bI(D.aAN,[327,236,399,268,360,289,187,375,338,357,165,415,243,381,174,365],A.ab("bI<m,d>"))
D.aDJ=new A.Y(C.lN,C.jA,null)
D.aup=x([C.nX,C.rP],y.O)
D.anz=new A.ci(C.a8,C.ab,C.m,D.aup,null,null)
D.Uj=new A.at(null,null,null,null,null,D.anz,C.x)
D.a8U=new A.be(D.Uj,C.X,null,null)
D.af0=new A.n3(!0,D.a8U,null)
D.aFk=new A.fK(0,null,0,0,null,24,D.af0,null)
D.OE=new A.j(C.dW,0)
D.aJu=new A.j(C.mR,0)
D.aK7=new A.j(C.dW,1)
D.aSv=new A.aaF(20)
D.aSx=new A.RQ(12,0,0)
D.PT=new A.df(C.bC,0,A.ab("df<h>"))
D.aUI=new A.eh(C.qe,C.F,20,1.5,0,null)
D.aUK=new A.eh(C.qe,C.F,15,1.9,0,null)
D.aWa=new A.y(38,28)
D.aWf=new A.y(52,36)
D.aYt=new A.d4(" \xb7 ",null,null,C.ar,null,null,null,null,null,null,null)
D.b08=new A.L(!0,C.br,null,null,null,null,null,C.aU,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.b22=new A.bj("Son lugares de observaci\xf3n, no una estimaci\xf3n de abundancia.",null,null,null,null,null,null,null,null,null,null,null,null)
D.b5i=new B.afZ(null)
D.b5A=new B.WL("D\xf3nde vive",null)
D.b5B=new B.WL("Viven a una profundidad parecida",null)})()};
(a=>{a["JORfb2aq5kvaLKLqNbqiXP7LSBQ="]=a.current})($__dart_deferred_initializers__);