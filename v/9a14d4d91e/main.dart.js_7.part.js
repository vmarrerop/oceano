((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,F,B={aQ5:function aQ5(){},amc:function amc(){},a95:function a95(d,e,f,g,h){var _=this
_.cw=null
_.e8=$
_.J=d
_.aa=null
_.aK=e
_.cn=null
_.G$=f
_.dy=g
_.b=_.fy=null
_.c=0
_.y=_.d=null
_.z=!0
_.Q=null
_.as=!1
_.at=null
_.ay=$
_.ch=h
_.CW=!1
_.cx=$
_.cy=!0
_.db=!1
_.dx=$},ab5:function ab5(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},aX4:function aX4(){},aX3:function aX3(){},GJ:function GJ(d,e,f){var _=this
_.b=_.w=null
_.c=!1
_.yw$=d
_.da$=e
_.aP$=f
_.a=null},QV:function QV(d,e,f,g,h,i,j){var _=this
_.aA=d
_.y1=e
_.y2=f
_.eg$=g
_.aD$=h
_.dc$=i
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
_.dx=$},a3m:function a3m(d,e){this.c=d
this.a=e},Se:function Se(d,e,f){this.f=d
this.d=e
this.a=f},nk:function nk(d,e,f){this.c=d
this.a=e
this.b=f},
c42(d,e,f,g){var x=A.j8(e,y.E)
C.c.eH(e,0,new B.aXm())
C.c.eH(e,0,new B.aXn())
return new B.u2(x)},
c41(d){var x,w,v,u,t,s,r,q=y.S,p=A.I(q,q)
for(q=d.length,x=0;x<d.length;d.length===q||(0,A.p)(d),++x){w=d[x]
v=C.h.b6(w.b,10)*10
u=p.h(0,v)
if(u==null)u=0
p.u(0,v,u+w.a)}q=p.$ti.j("bf<1>")
t=A.a5(new A.bf(p,q),q.j("T.E"))
C.c.jo(t)
q=A.a([],y.Y)
for(u=t.length,x=0;x<t.length;t.length===u||(0,A.p)(t),++x){s=t[x]
r=p.h(0,s)
r.toString
q.push(new A.akE(s,r))}return q},
byy(d,e){var x=0,w=A.F(y.Z),v,u,t,s,r,q,p,o,n,m
var $async$byy=A.G(function(f,g){if(f===1)return A.C(g,w)
for(;;)switch(x){case 0:o=C.h.q(3,1,6)
if(e<=0)A.X(A.iH(e,"aphiaId","Debe ser positivo"))
n=C.aN
m=C.an
x=3
return A.t(A.ep(d,A.hg("https","api.obis.org","/v3/occurrence/grid/"+C.h.q(o,1,6),A.aS(["taxonid",""+e],y.N,y.bJ)),C.bo,4194304,C.jh),$async$byy)
case 3:u=n.dP(m.dA(g.a),null)
t=y.P
if(!t.b(u)||!y.j.b(u.h(0,"features")))throw A.u(D.abB)
s=A.a([],y.I)
for(r=J.a2(y.j.a(u.h(0,"features")));r.p();){q=r.gC()
if(!t.b(q))continue
p=B.c9o(q)
if(p!=null)s.push(p)}t=Date.now()
v=B.c42(e,s,new A.bn(t,0,!1).ci(),o)
x=1
break
case 1:return A.D(v,w)}})
return A.E($async$byy,w)},
byz(f1,f2){var x=0,w=A.F(y.b),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0
var $async$byz=A.G(function(f4,f5){if(f4===1)return A.C(f5,w)
for(;;)switch(x){case 0:if(f2<=0)throw A.u(A.iH(f2,"aphiaId","Debe ser positivo"))
c2=y.N
c3=A.aS(["taxonid",""+f2],c2,c2)
c4=A.hg("https","api.obis.org","/v3/statistics",c3)
c5=A.hg("https","api.obis.org","/v3/statistics/years",c3)
c6=A.hg("https","api.obis.org","/v3/statistics/env",c3)
u=null
t=null
c2=y.bX
c7=y.K
x=3
return A.t(A.bDC(new A.aa(A.ep(f1,c4,C.bo,65536,C.cY).cg(new B.byA(),c2),B.asR(f1,c5,262144),B.asR(f1,c6,262144)),c2,c7,c7),$async$byz)
case 3:c8=f5
c9=c8.a
u=c8.b
t=c8.c
d0=C.aN.dP(C.an.dA(c9),null)
c2=y.P
if(!c2.b(d0)||typeof d0.h(0,"records")!="number")throw A.u(D.ab7)
d1=C.b.dn(A.ca(d0.h(0,"records")))
c7=A.buj(d0.h(0,"datasets"))
if(c7!=null)C.b.dn(c7)
d2=d0.h(0,"yearrange")
c7=y.j
d3=null
d4=!1
d5=null
d6=!1
if(c7.b(d2)){d7=J.aV(d2)
if(d7.gI(d2)===2){d8=d7.h(d2,0)
d4=typeof d8=="number"
if(d4){A.ca(d8)
d3=d7.h(d2,1)
d6=typeof d3=="number"
d5=d8}}}if(d6){d9=A.ca(d4?d3:J.bN(d2,1))
if(isFinite(d5)&&isFinite(d9)){J.aj(d5)
C.b.dn(d9)}}s=A.a([],y.c)
if(u!=null)try{r=C.aN.dP(C.an.dA(u),null)
if(c7.b(r)){for(d6=J.a2(r),d7=y.f;d6.p();){q=d6.gC()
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
e1=e2}if(e1==null)e1=p.ad("year")
else e1=!0
if(e1){if(n)e1=o
else{n=!0
e2=p.h(0,"year")
o=e2
e1=e2}if(typeof e1=="number"){if(n)e1=o
else{n=!0
e2=p.h(0,"year")
o=e2
e1=e2}k=A.ca(e1)
if(l)e1=m
else{l=!0
e3=p.h(0,"records")
m=e3
e1=e3}if(e1==null)e1=p.ad("records")
else e1=!0
if(e1){if(l)e1=m
else{l=!0
e3=p.h(0,"records")
m=e3
e1=e3}if(typeof e1=="number"){if(l)e0=m
else{l=!0
e3=p.h(0,"records")
m=e3
e0=e3}j=A.ca(e0)
e0=isFinite(k)&&isFinite(j)&&j>=0}}}}}if(e0){e0=J.aj(k)
J.e2(s,new A.al7(J.aj(j),e0))}}J.atZ(s,new B.byB())}}catch(f3){}i=A.a([],y.A)
h=A.a([],y.F)
g=A.a([],y.B)
if(t!=null)try{f=C.aN.dP(C.an.dA(t),null)
if(c2.b(f)){if(c7.b(f.h(0,"depth")))for(c2=J.a2(c7.a(f.h(0,"depth"))),d6=y.f;c2.p();){e=c2.gC()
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
e0=e5}if(e0==null)e0=d.ad("from")
else e0=!0
if(e0){if(a1)e0=a0
else{a1=!0
e5=d.h(0,"from")
a0=e5
e0=e5}if(typeof e0=="number"){if(a1)e0=a0
else{a1=!0
e5=d.h(0,"from")
a0=e5
e0=e5}a4=A.ca(e0)
if(a3)e0=a2
else{a3=!0
e6=d.h(0,"records")
a2=e6
e0=e6}if(e0==null)e0=d.ad("records")
else e0=!0
if(e0){if(a3)e0=a2
else{a3=!0
e6=d.h(0,"records")
a2=e6
e0=e6}if(typeof e0=="number"){if(a3)d7=a2
else{a3=!0
e6=d.h(0,"records")
a2=e6
d7=e6}a5=A.ca(d7)
d7=isFinite(a4)&&isFinite(a5)&&a5>=0}}}}}if(d7)J.e2(i,new A.akK(a4,J.aj(a5)))}if(c7.b(f.h(0,"sst")))for(c2=J.a2(c7.a(f.h(0,"sst"))),d6=y.f;c2.p();){a6=c2.gC()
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
e0=e7}if(e0==null)e0=a7.ad("sst")
else e0=!0
if(e0){if(a9)e0=a8
else{a9=!0
e7=a7.h(0,"sst")
a8=e7
e0=e7}if(typeof e0=="number"){if(a9)e0=a8
else{a9=!0
e7=a7.h(0,"sst")
a8=e7
e0=e7}b2=A.ca(e0)
if(b1)e0=b0
else{b1=!0
e8=a7.h(0,"records")
b0=e8
e0=e8}if(e0==null)e0=a7.ad("records")
else e0=!0
if(e0){if(b1)e0=b0
else{b1=!0
e8=a7.h(0,"records")
b0=e8
e0=e8}if(typeof e0=="number"){if(b1)d7=b0
else{b1=!0
e8=a7.h(0,"records")
b0=e8
d7=e8}b3=A.ca(d7)
d7=isFinite(b2)&&isFinite(b3)&&b3>=0}}}}}if(d7){d7=b2
J.e2(h,new A.al6(J.aj(b3),d7))}}if(c7.b(f.h(0,"sss")))for(c2=J.a2(c7.a(f.h(0,"sss"))),c7=y.f;c2.p();){b4=c2.gC()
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
d7=e9}if(d7==null)d7=b5.ad("sss")
else d7=!0
if(d7){if(b7)d7=b6
else{b7=!0
e9=b5.h(0,"sss")
b6=e9
d7=e9}if(typeof d7=="number"){if(b7)d7=b6
else{b7=!0
e9=b5.h(0,"sss")
b6=e9
d7=e9}c0=A.ca(d7)
if(b9)d7=b8
else{b9=!0
f0=b5.h(0,"records")
b8=f0
d7=f0}if(d7==null)d7=b5.ad("records")
else d7=!0
if(d7){if(b9)d7=b8
else{b9=!0
f0=b5.h(0,"records")
b8=f0
d7=f0}if(typeof d7=="number"){if(b9)d6=b8
else{b9=!0
f0=b5.h(0,"records")
b8=f0
d6=f0}c1=A.ca(d6)
d6=isFinite(c0)&&isFinite(c1)&&c1>=0}}}}}if(d6){d6=c0
J.e2(g,new A.al5(J.aj(c1),d6))}}}}catch(f3){}c2=s
c7=Date.now()
new A.bn(c7,0,!1).ci()
A.j8(c2,y.a9)
c2=A.j8(B.c41(c2),y.aK)
c7=A.j8(i,y.ar)
A.j8(h,y.cR)
A.j8(g,y.al)
v=new B.u1(d1,c2,c7)
x=1
break
case 1:return A.D(v,w)}})
return A.E($async$byz,w)},
asR(d,e,f){return B.cao(d,e,f)},
cao(d,e,f){var x=0,w=A.F(y.K),v,u=2,t=[],s,r,q,p,o
var $async$asR=A.G(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:u=4
s=null
x=7
return A.t(A.ep(d,e,C.bo,f,C.cY),$async$asR)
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
case 6:case 1:return A.D(v,w)
case 2:return A.C(t.at(-1),w)}})
return A.E($async$asR,w)},
c9o(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=d.h(0,"properties"),h=d.h(0,"geometry"),g=y.P
if(!g.b(i)||!g.b(h))return j
x=i.h(0,"n")
if(typeof x!="number"||!isFinite(x)||x<=0)return j
w=h.h(0,"coordinates")
if(J.k(h.h(0,"type"),"Polygon")&&y.j.b(w)&&J.hO(w))v=y.aL.a(J.mH(w))
else{g=!1
if(J.k(h.h(0,"type"),"Point"))if(y.j.b(w)){g=J.aV(w)
g=g.gI(w)>=2&&typeof g.h(w,0)=="number"&&typeof g.h(w,1)=="number"}if(g){g=J.aV(w)
u=A.ca(g.h(w,0))
t=A.ca(g.h(w,1))
if(!isFinite(u)||!isFinite(t)||t<-90||t>90)return j
s=u>=-180&&u<180?u:C.b.F(u+180,360)-180
return new B.w8(new A.Ch([s,t,t,s]),C.b.dn(x))}v=j}if(v==null||J.c1(v)<3)return j
for(g=J.a2(v),r=y.j,q=1/0,p=-1/0,o=1/0,n=-1/0;g.p();){m=g.gC()
if(r.b(m)){l=J.aV(m)
l=l.gI(m)<2||typeof l.h(m,0)!="number"||typeof l.h(m,1)!="number"}else l=!0
if(l)continue
l=J.aV(m)
u=A.ca(l.h(m,0))
t=A.ca(l.h(m,1))
if(!isFinite(u)||!isFinite(t))continue
if(t<q)q=t
if(t>p)p=t
if(u<o)o=u
if(u>n)n=u}if(!isFinite(q)||!isFinite(o)||q<-90||p>90)return j
g=o+n
if(n-o>180)C.b.F((g+360)/2+180,360)
else{k=g/2
if(!(k>=-180&&k<180))C.b.F(k+180,360)}return new B.w8(new A.Ch([n,p,q,o]),C.b.dn(x))},
w8:function w8(d,e){this.b=d
this.c=e},
u2:function u2(d){this.c=d},
aXm:function aXm(){},
aXn:function aXn(){},
u1:function u1(d,e,f){this.b=d
this.r=e
this.w=f},
byA:function byA(){},
byB:function byB(){},
cdF(d,e){var x,w={},v=new B.bAy(A.a([],y.k),e),u=w.a=0,t=new B.bAx(w,e,v,new B.bAw(v)),s=A.a([],y.T)
for(x=d.length;u<d.length;d.length===x||(0,A.p)(d),++u)s.push(t.$1(d[u]))
return s},
bUx(d){var x=d.x
return new A.cB(C.a6,C.ac,C.o,A.a([A.uX(x*0.45),A.uX(x*1.5)],y.O),null,null)},
bAy:function bAy(d,e){this.a=d
this.b=e},
bAw:function bAw(d){this.a=d},
bAx:function bAx(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
av6:function av6(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
b1J:function b1J(d){this.a=d},
b1K:function b1K(){},
b1M:function b1M(d){this.a=d},
b1L:function b1L(d){this.a=d},
abg:function abg(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aXp:function aXp(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
aXo:function aXo(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
aoJ:function aoJ(d,e){this.c=d
this.a=e},
bp1:function bp1(d,e){this.a=d
this.b=e},
bp0:function bp0(d,e,f){this.a=d
this.b=e
this.c=f},
ap0:function ap0(d,e,f){this.c=d
this.d=e
this.a=f},
bpW:function bpW(){},
c_j(d,e,f,g,h,i,j){var x=new B.axQ(A.a([],y.Q),A.a([],y.M))
x.axq(d,e,f,g,h,i,j,{})
return x},
c_k(d,e){A:{break A}return 78},
ko:function ko(){},
xf:function xf(d){this.a=d},
zE:function zE(d){this.a=d},
pB:function pB(d,e){this.a=d
this.b=e},
axQ:function axQ(d,e){var _=this
_.a=$
_.b=d
_.c=e
_.d=$},
axR:function axR(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
axS:function axS(d){this.a=d},
axU:function axU(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
axT:function axT(d){this.a=d},
bOW(d){var x
A:{if(d instanceof B.xf){x=new A.aw(d.a,y.h)
break A}if(d instanceof B.zE){x=new A.aw(d.a.b,y.W)
break A}if(d instanceof B.pB){x=new A.aw(d.a.a,y.W)
break A}x=null}return x},
Mc:function Mc(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
V2:function V2(d,e,f){var _=this
_.d=d
_.e=e
_.f=f
_.r=$
_.w=0
_.c=_.a=null},
b5c:function b5c(d){this.a=d},
b5k:function b5k(d){this.a=d},
b5i:function b5i(d){this.a=d},
b5j:function b5j(d){this.a=d},
b5h:function b5h(d){this.a=d},
b5f:function b5f(d){this.a=d},
b5g:function b5g(d,e,f){this.a=d
this.b=e
this.c=f},
b5e:function b5e(d,e){this.a=d
this.b=e},
b5d:function b5d(d,e){this.a=d
this.b=e},
ar9:function ar9(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
are:function are(d,e,f){this.c=d
this.d=e
this.a=f},
ai0:function ai0(d,e,f){this.c=d
this.d=e
this.a=f},
af0:function af0(d){this.a=d},
acZ:function acZ(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
b0k:function b0k(d,e){this.a=d
this.b=e},
b0j:function b0j(d,e,f){this.a=d
this.b=e
this.c=f},
b3P:function b3P(d){this.a=d
this.b=$},
b3Q:function b3Q(){},
b3T:function b3T(d){this.a=d},
b3U:function b3U(){},
b3S:function b3S(d){this.a=d},
b3R:function b3R(){},
b3O:function b3O(d){this.a=d},
aqP:function aqP(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.e=$
_.a=g},
VT:function VT(d,e,f){this.c=d
this.d=e
this.a=f},
bah:function bah(d,e,f){this.a=d
this.b=e
this.c=f},
a0p:function a0p(){},
a57:function a57(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aCU:function aCU(d){this.a=d},
aCT:function aCT(d,e){this.a=d
this.b=e},
aCQ:function aCQ(){},
aCR:function aCR(){},
aCS:function aCS(d,e){this.a=d
this.b=e},
ag6:function ag6(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
b8B:function b8B(d,e,f){this.a=d
this.b=e
this.c=f},
aq6:function aq6(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
brX:function brX(d){this.a=d},
OK:function OK(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
WG:function WG(d){this.d=d
this.c=this.a=null},
bf0:function bf0(d){this.a=d},
bf_:function bf_(d){this.a=d},
beZ:function beZ(d){this.a=d},
beY:function beY(d,e,f){this.a=d
this.b=e
this.c=f},
beX:function beX(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bsd:function bsd(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
ON:function ON(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
WH:function WH(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=null
_.Q=_.z=$
_.c=_.a=null},
bf9:function bf9(d){this.a=d},
bf6:function bf6(d){this.a=d},
bf8:function bf8(d){this.a=d},
bfb:function bfb(d,e){this.a=d
this.b=e},
bf7:function bf7(d,e,f){this.a=d
this.b=e
this.c=f},
bf2:function bf2(d){this.a=d},
bf3:function bf3(d){this.a=d},
bf5:function bf5(d){this.a=d},
bf1:function bf1(d){this.a=d},
bf4:function bf4(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bfa:function bfa(d,e){this.a=d
this.b=e},
aiF:function aiF(d,e){this.c=d
this.a=e},
bgo:function bgo(d){this.a=d},
Fs:function Fs(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aih:function aih(){var _=this
_.c=_.a=_.f=_.e=_.d=null},
bfY:function bfY(d,e){this.a=d
this.b=e},
bfZ:function bfZ(d,e){this.a=d
this.b=e},
bg_:function bg_(d,e){this.a=d
this.b=e},
aEA:function aEA(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.d=$
_.e=null
_.f=0
_.y=_.x=_.w=_.r=$},
a7s:function a7s(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aLX:function aLX(d){this.a=d},
aLW:function aLW(d,e){this.a=d
this.b=e},
aLV:function aLV(d,e){this.a=d
this.b=e},
Iy:function Iy(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bgb:function bgb(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bga:function bga(d,e,f){this.a=d
this.b=e
this.c=f},
ahX:function ahX(d,e){this.c=d
this.a=e},
Q1:function Q1(d,e,f){this.c=d
this.d=e
this.a=f},
ajU:function ajU(){this.c=this.a=this.d=null},
bjg:function bjg(d,e){this.a=d
this.b=e},
bjf:function bjf(d,e){this.a=d
this.b=e},
bje:function bje(d){this.a=d},
bjd:function bjd(d){this.a=d},
cdt(d,e){var x,w,v,u=A.jx(d.x),t=A.a([],y.m)
for(x=J.a2(e),w=d.a;x.p();){v=x.gC()
if(v.a!==w)t.push(new A.j(v,Math.abs(A.jx(v.x)-u)))}x=y.c8
A.nS(t,new B.bAh(),x)
w=A.a([],y.cS)
for(t=A.d0(t,0,A.eR(4,"count",y.S),x),x=t.$ti,t=new A.b0(t,t.gI(0),x.j("b0<aA.E>")),x=x.j("aA.E");t.p();){v=t.d
w.push((v==null?x.a(v):v).a)}return w},
bNw(d,e,f,g,h,i,j,k,l,m,n,o){return new B.aaJ(o,d,g,f,n,e,m,k,i,l,j,h,null)},
bAh:function bAh(){},
W5:function W5(d,e){this.c=d
this.a=e},
BF:function BF(d,e,f){this.c=d
this.d=e
this.a=f},
aaI:function aaI(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
aWq:function aWq(d,e,f){this.a=d
this.b=e
this.c=f},
aWp:function aWp(d,e,f){this.a=d
this.b=e
this.c=f},
aWo:function aWo(d,e){this.a=d
this.b=e},
aWn:function aWn(){},
aaK:function aaK(d,e,f){this.c=d
this.d=e
this.a=f},
aWu:function aWu(d,e){this.a=d
this.b=e},
aWt:function aWt(d,e){this.a=d
this.b=e},
aWs:function aWs(d,e){this.a=d
this.b=e},
aaL:function aaL(d,e,f){this.c=d
this.d=e
this.a=f},
aWv:function aWv(d){this.a=d},
aaJ:function aaJ(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
c6x(d,e,f,g){var x
if(f===1)return g.$0()
$.n()
x=A.m()
x.r=A.rP(0,0,0,f).gl()
d.dF(new A.i(0,0,0+e.a,0+e.b),x)
g.$0()
d.a.restore()},
S4:function S4(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
ZG:function ZG(d,e,f,g,h,i,j){var _=this
_.d=d
_.e=0
_.f=$
_.r=e
_.w=f
_.x=g
_.y=null
_.z=h
_.cH$=i
_.aS$=j
_.c=_.a=null},
bon:function bon(d){this.a=d},
boh:function boh(d){this.a=d},
bom:function bom(d,e){this.a=d
this.b=e},
boq:function boq(){},
boo:function boo(d){this.a=d},
bop:function bop(d){this.a=d},
bou:function bou(d){this.a=d},
bos:function bos(d){this.a=d},
bor:function bor(d){this.a=d},
boi:function boi(d){this.a=d},
boj:function boj(d){this.a=d},
bok:function bok(d){this.a=d},
bol:function bol(d){this.a=d},
bot:function bot(d,e){this.a=d
this.b=e},
ZW:function ZW(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bps:function bps(d){this.a=d},
VF:function VF(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ag9:function ag9(){var _=this
_.e=_.d=$
_.c=_.a=null},
bhO:function bhO(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
aog:function aog(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
bof:function bof(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
a1b:function a1b(){},
c7T(d){var x=D.v3.h(0,d.a)
if(x==null)x=432
return new A.y(x,512/A.bBA(d)-80)},
c5b(d){var x
switch(d.a){case 0:x="1 \u20ac"
break
case 1:x="18 cm"
break
case 2:x="1,75 m"
break
default:x=null}return x},
bOI(d){var x
switch(d.a){case 0:x=1.05
break
case 1:x=0.84
break
case 2:x=0.34
break
default:x=null}return x},
cdI(d){var x=C.c.hI(d,new B.bAF())
return x<0?d.length-1:x},
aNO(d,e){var x,w,v,u,t,s=new B.a88(d,e),r=C.b.aQ(e),q=d.a,p=Math.min(r+1,q.length-1),o=e-r,n=d.a13(r),m=Math.log(n/d.a13(p))
s.c=n*Math.exp(-m*o)
x=Math.abs(m)<0.000001?o:(Math.exp(m*o)-1)/(Math.exp(m)-1)
w=d.e
v=w[r]
s.d=v+(w[p]-v)*x
u=A.r6(q[r].y)
t=A.r6(q[p].y)
s.e=A.r6(q[C.b.K(e)].y)
s.f=u==t?1:Math.abs(2*o-1)
return s},
bAF:function bAF(){},
aWP:function aWP(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.r=_.f=$},
aWQ:function aWQ(d){this.a=d},
a88:function a88(d,e){var _=this
_.a=d
_.b=e
_.f=_.e=_.d=_.c=$},
bpi(d,e,f,g,h){var x,w
d.bs()
x=d.e
w=x==null?null:x.gac()
if(w instanceof A.R){x=w.gE()
w.lh(new A.i(0,0,0+x.a,0+x.b).bv(28))}},
Sl:function Sl(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r){var _=this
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
ZL:function ZL(d,e,f,g){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=!1
_.c=_.a=null},
bpk:function bpk(d){this.a=d},
bpj:function bpj(d){this.a=d},
bph:function bph(){},
bpc:function bpc(d,e,f){this.a=d
this.b=e
this.c=f},
bpd:function bpd(d,e){this.a=d
this.b=e},
bpe:function bpe(d){this.a=d},
bpf:function bpf(d,e){this.a=d
this.b=e},
bpg:function bpg(){},
aoT:function aoT(d,e,f){this.c=d
this.d=e
this.a=f},
bpu:function bpu(d,e){this.a=d
this.b=e},
aqT:function aqT(d,e){this.b=d
this.a=e},
ads:function ads(d,e,f){this.c=d
this.d=e
this.a=f},
b1y:function b1y(d){this.a=d},
cdb(d,e,f,g,h,i,j){return new B.ON(i,d,j,h,f,e,g,null)},
ceC(d,e,f,g,h,i,j,k,l,m,n,o,p,q){return new B.Sl(q,f,d,h,g,p,e,i,o,m,k,n,l,j,null)},
ceB(d,e,f,g,h,i,j,k,l,m,n){return B.bNw(d,120,e,f,g,h,i,j,k,l,m,n)}},D,G
J=c[1]
A=c[0]
C=c[2]
E=c[8]
F=c[13]
B=a.updateHolder(c[4],B)
D=c[12]
G=c[10]
B.aQ5.prototype={
ao5(d,e,f,g,a0,a1,a2,a3,a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=a3.a
h.toString
if(h<=0)return
$.n()
x=A.m()
h=new A.fB(a3.e,a3.b).ao(f.gl())
h.toString
x.r=h.gl()
w=A.m()
h=new A.fB(a3.r,a3.c).ao(f.gl())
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
q=this.Fu(g,a0,e,a1,a3)
v=q.b
p=a5.a
o=q.d
n=new A.i(q.a,v,p,o)
if(!n.gag(0))d.gbY().b7(n,r)
m=new A.i(p,v,q.c,o)
if(!m.gag(0))d.gbY().b7(m,t)
if(a2!=null){switch(h){case 0:l=a2.a<p
break
case 1:l=a2.a>p
break
default:l=i}k=l}else k=!1
if(k){j=A.m()
l=new A.fB(a3.f,a3.d).ao(f.gl())
l.toString
j.r=l.gl()
switch(h){case 0:h=new A.i(a2.a,v,p,o)
break
case 1:h=new A.i(p,v,a2.a,o)
break
default:h=i}if(!h.gag(0))d.gbY().b7(h,j)}}}
B.amc.prototype={}
B.a95.prototype={
gwB(){var x=this.gE()
return new A.i(0,0,0+x.a,0+x.b)},
cX(d,e){var x,w
this.ly()
x=this.aa
w=x.gan()
if(new A.c((e.a-w.a)/(x.c-x.a),(e.b-w.b)/(x.d-x.b)).gmT()>0.25)return!1
return this.lk(d,e)},
a0(d,e){var x,w,v,u=this,t=null,s=u.G$
if(s!=null)if(u.aK!==C.y){u.ly()
s=u.cx
s===$&&A.b()
x=u.aa
if(!x.k(0,u.cw)){u.cw=x
w=new A.ab($.n().r,C.n,t,t,A.a([],y.v))
v=u.cw
v.toString
w.t(new A.ee(v))
u.e8=w}w=u.e8
w===$&&A.b()
v=u.ch
v.sb3(d.Nh(s,e,x,w,A.i0.prototype.gfb.call(u),u.aK,y.d0.a(v.a)))}else{d.dV(s,e)
u.ch.sb3(t)}else u.ch.sb3(t)}}
B.ab5.prototype={
aql(d){var x=this.c
return d.xN(this.d,x,x)},
m(d){var x=this
return"SliverGridGeometry("+C.c.aC(A.a(["scrollOffset: "+A.x(x.a),"crossAxisOffset: "+A.x(x.b),"mainAxisExtent: "+A.x(x.c),"crossAxisExtent: "+A.x(x.d)],y.s),", ")+")"}}
B.aX4.prototype={}
B.aX3.prototype={}
B.GJ.prototype={
m(d){return"crossAxisOffset="+A.x(this.w)+"; "+this.auz(0)}}
B.QV.prototype={
fd(d){if(!(d.b instanceof B.GJ))d.b=new B.GJ(!1,null,null)},
saqM(d){var x=this
if(x.aA===d)return
if(A.U(d)!==A.U(x.aA)||d.hg(x.aA))x.al()
x.aA=d},
xU(d){var x=d.b
x.toString
x=y.l.a(x).w
x.toString
return x},
bL(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8=y.q.a(A.O.prototype.ga8.call(a6)),a9=a6.y1
a9.R8=!1
x=a8.d
w=x+a8.z
v=w+a8.Q
u=a6.aA.Oi(a8)
t=u.a0E(w)
s=isFinite(v)?u.a0C(v):a7
if(a6.aD$!=null){r=a6.aji(t)
a6.ux(r,s!=null?a6.ajj(s):0)}else a6.ux(0,0)
q=u.Fq(t)
if(a6.aD$==null)if(!a6.Wh(t,q.a)){p=u.X5(a9.gxT())
a6.dy=A.kc(a7,!1,a7,a7,p,0,0,0,p,a7)
a9.uH()
return}o=q.a
n=o+q.c
m=a6.aD$
m.toString
m=m.b
m.toString
l=y.D
m=l.a(m).b
m.toString
k=m-1
m=y.l
j=a7
for(;k>=t;--k){i=u.Fq(k)
h=i.c
g=a6.amj(a8.xN(i.d,h,h))
f=g.b
f.toString
m.a(f)
e=i.a
f.a=e
f.w=i.b
if(j==null)j=g
n=Math.max(n,e+h)}if(j==null){h=a6.aD$
h.toString
h.hb(q.aql(a8))
j=a6.aD$
h=j.b
h.toString
m.a(h)
h.a=o
h.w=q.b}h=j.b
h.toString
h=l.a(h).b
h.toString
k=h+1
h=A.K(a6).j("aI.1")
f=s!=null
for(;;){if(!(!f||k<=s)){d=!1
break}i=u.Fq(k)
e=i.c
a0=a8.xN(i.d,e,e)
a1=j.b
a1.toString
g=h.a(a1).aP$
if(g!=null){a1=g.b
a1.toString
a1=l.a(a1).b
a1.toString
a1=a1!==k}else a1=!0
if(a1){g=a6.amh(a0,j)
if(g==null){d=!0
break}}else g.hb(a0)
a1=g.b
a1.toString
m.a(a1)
a2=i.a
a1.a=a2
a1.w=i.b
n=Math.max(n,a2+e);++k
j=g}m=a6.dc$
m.toString
m=m.b
m.toString
m=l.a(m).b
m.toString
a3=d?n:a9.Ya(a8,t,m,o,n)
a4=a6.ur(a8,Math.min(x,o),n)
a5=a6.xR(a8,o,n)
a6.dy=A.kc(a5,a3>a4||x>0||a8.f!==0,a7,a7,a3,0,a4,0,a3,a7)
if(a3===n)a9.R8=!0
a9.uH()}}
B.a3m.prototype={
aW(d){var x=new B.a95(null,C.cb,null,new A.bg(),A.aB())
x.aU()
x.sbb(null)
return x},
b5(d,e){e.sr8(null)
e.spd(C.cb)},
yb(d){d.sr8(null)}}
B.Se.prototype={
aW(d){var x=new B.QV(this.f,y.aO.a(d),A.I(y.S,y.x),0,null,null,A.aB())
x.aU()
return x},
b5(d,e){e.saqM(this.f)},
Y9(d,e,f,g,h){var x
this.auA(d,e,f,g,h)
x=this.f.Oi(d).X5(this.d.gym())
return x}}
B.nk.prototype={
V(){return"SpeciesTrait."+this.b},
kj(d){var x
switch(this.a){case 0:x=d.z
break
case 1:x=C.wa.v(0,d.at)
break
case 2:x=d.y>4
break
default:x=null}return x}}
B.w8.prototype={}
B.u2.prototype={}
B.u1.prototype={}
B.av6.prototype={
aoD(d,e){var x=this,w=x.e[d],v=w.a,u=w.b,t=x.d,s=(e+t)/x.b,r=x.c+t,q=v*s,p=u*r
return new A.i(q,p,q+((w.c-v)*s-t),p+((w.d-u)*r-t))},
Oi(d){var x,w,v,u=A.a([],y.T)
for(x=this.e,w=d.w,v=0;v<x.length;++v)u.push(this.aoD(v,w))
return new B.b1J(u)},
hg(d){var x=this
return d.b!==x.b||d.c!==x.c||d.d!==x.d||!A.d5(d.a,x.a)}}
B.b1J.prototype={
X5(d){var x=this.a
return A.d0(x,0,A.eR(d,"count",y.S),A.ah(x).c).eH(0,0,new B.b1K())},
Fq(d){var x=this.a[d],w=x.b,v=x.a
return new B.ab5(w,v,x.d-w,x.c-v)},
a0E(d){var x=this.a,w=C.c.hI(x,new B.b1M(d))
return w<0?x.length-1:w},
a0C(d){return Math.max(0,C.c.vk(this.a,new B.b1L(d)))}}
B.abg.prototype={
n(d){var x,w,v,u,t,s,r,q,p=this,o=A.N(d,C.z,y.w).w,n=A.an(d,C.x)
n=n==null?null:n.gak()
n=(n==null?C.u:n).a3(10)
x=A.B(d)
w=p.f===C.Z&&!p.d
v=p.c
u=w?v.b:v.Q
t=A.c5(C.b.K(v.x))+" m"
s=p.d
r=s?34:18
s=s?124:90
q=p.e?". M\xedralo por dentro, capa a capa":""
return A.bT(new B.aXp(p,o.ax,r,s*(n/10),t,x.ok,u,w),null,v.d+", a unos "+t+". "+u+q,44,p.r,!1,p.w,18,C.aj,null)}}
B.aoJ.prototype={
n(d){return A.bp(new B.bp1(this,A.B(d).ok.x.dO(C.dF,12.5,1.4)))}}
B.ap0.prototype={
n(d){var x=null,w=this.c?1:0,v=A.N(d,C.z,y.w).w.ax?C.t:C.cm
return A.hH(new B.bpW(),new A.cw(this.d,x),C.fW,v,x,x,new A.aN(x,w,y.be),y.i)}}
B.ko.prototype={}
B.xf.prototype={}
B.zE.prototype={}
B.pB.prototype={}
B.axQ.prototype={
axq(a8,a9,b0,b1,b2,b3,b4,b5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=b0-b1-b3
if(a7>820)x=4
else x=a7>560?3:2
a6.a!==$&&A.aU()
a6.a=x
w=a7/x
v=D.aut[x-2]
u=A.bO(x,0,!1,y.i)
b5.a=24
t=new B.axR(b5,a6,u,b4,a7,b1)
s=A.a([],y.H)
if(a8.length>24)for(r=J.a2(a9);r.p();){q=r.gC()
p=q.a
if(p>=C.c.ga6(a8).x&&p<=C.c.gX(a8).x&&!C.c.bg(C.uC,new B.axS(q)))s.push(q)}o=new B.axU(a6,s,t,b2)
for(s=a8.length,r=w-10,q=r-8,p=a6.b,n=a6.c,m=w-14,l=null,k=0,j=0;j<a8.length;a8.length===s||(0,A.p)(a8),++j,k=d){i=a8[j]
h=i.x
g=A.E6(h)
if(g!==l){f=g.d
o.$1(f)
e=l==null?0:190
t.$4$above$below(new B.xf(g),f,e,128)
l=g
k=0}o.$1(h)
d=k+1
a0=v[C.h.F(k,x)]
a1=Math.max(76,Math.min(m,118+46*Math.log(i.y/0.3)/2.302585092994046))
f=C.ij.h(0,i.a)
a2=432/(512/(f==null?1.5:f)-80)
a3=Math.min(118,a1/a2)
f=a3+24
a4=new B.pB(i,new A.y(Math.min(a1,a3*a2)+24,f))
a5=b5.a=Math.max(b5.a,u[a0])
e=b1+w*a0
f=a5+(8+f+6+b4.$2(a4,q))
p.push(new A.XW(new A.i(e,a5,e+r,f),a4))
n.push(new A.IX(h,b5.a+75))
u[a0]=f+4
b5.a=b5.a+208/x}x=Math.max(b5.a,C.c.bM(u,C.bk))+240
a6.d!==$&&A.aU()
a6.d=x
n.push(new A.IX(C.c.gX(a8).x,x))},
b6l(d){var x,w,v=this.c,u=C.c.hI(v,new B.axT(d))
if(u<0)return C.c.gX(v).a
if(u===0)return C.c.ga6(v).a
x=v[u-1]
w=v[u]
v=x.b
v=A.av(x.a,w.a,(d-v)/(w.b-v))
v.toString
return v}}
B.Mc.prototype={
Z(){return new B.V2(A.lr(0,!0,null,null),new A.bi(null,y.z),new A.aZ(0,$.ai(),y.G))},
Eh(d){return this.r.$1(d)},
rL(d){return this.w.$1(d)}}
B.V2.prototype={
am(){var x=this
x.aw8()
x.d.a_(x.gaCT())
x.a4h()},
aO(d){this.aY(d)
if(d.f!=this.a.f)this.a4h()},
i(){this.d.i()
var x=this.f
x.S$=$.ai()
x.L$=0
this.aw7()},
cW(){},
gQJ(){var x=$.a8.aA$.x.h(0,this.e).gac()
x.toString
y.cz.a(x)
return y.q.a(A.O.prototype.ga8.call(x)).e},
a5X(){var x,w,v,u,t=this
if(t.c==null)return
x=C.c.gc0(t.d.f)
w=x.at
w.toString
v=x.ax
v.toString
u=t.r
u===$&&A.b()
t.f.sl(C.b.h1(u.b6l(w+v/2-t.gQJ())))},
a4h(){if(this.a.f==null)return
$.a8.ok$.push(new B.b5c(this))},
a4g(d){var x,w,v=C.c.gc0(this.d.f),u=d.ld(0,this.gQJ()),t=v.ax
t.toString
x=t-this.w
t=v.at
t.toString
if(u.b>=t-1&&u.d<=t+x+1)return
t=u.gan()
w=v.Q
w.toString
v.eV(C.b.q(t.b-x/2,0,w))},
n(d){return A.bp(new B.b5k(this))},
aN9(d,e,f){var x=A.a7R()
return A.ff(new B.Se(new B.b3O(e),new A.B1(new B.b5g(this,d,f),d.b.length,!0,!0,!1,0,A.bBe(),new B.b5h(d)),this.e),null,x)},
aN8(d,e,f){var x,w,v,u,t=null,s={}
s.a=null
s.a=d.a
x=d.b
w=B.bOW(x)
A:{if(x instanceof B.xf){v=new B.are(x.a,f,t)
break A}if(x instanceof B.zE){v=new B.ai0(x.a,f,t)
break A}v={}
v.a=null
if(x instanceof B.pB){u=x.a
v.a=u
v=A.cX(!1,!1,new B.acZ(x,f,this.a.Eh(u.a),new B.b5d(v,this),t),t,t,t,t,!1,t,new B.b5e(s,this),t,t,t,!0)
break A}v=t}return new A.eX(new A.fv(e),A.al(t,t,t,new A.zw(e,v,t),!0,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,new A.qn(e,t),t,t,t,t,t,t),w)}}
B.ar9.prototype={
aq0(d){var x=null,w=this.b.e
w.toString
return A.aT(x,x,x,x,x,x,x,x,x,w.D0(C.b.q(this.d*0.044,30,52),1.05,-0.6,D.atE),d.c)},
anc(d){var x=null
return A.aT(x,x,x,x,x,x,x,x,x,this.b.y.KJ(D.A9,15,D.oQ),d.e)},
anq(d){var x=null,w=this.b,v=w.z.KJ(C.bl,13.5,D.oQ),u=A.c5(C.b.K(d.a))
return A.aT(A.a([A.aT(x,x,x,x,x,x,x,x,x,w.x.ef(C.l,13.5),u+" m \xb7 "+d.b+"."),A.aT(x,x,x,x,x,x,x,x,x,x," "+d.c)],y.R),x,x,x,x,x,x,x,x,v,x)},
anE(d,e){var x=null,w=this.b.f.re(16,1.2,D.oQ),v=d.d
return A.aT(x,x,x,x,x,x,x,x,x,w.bS(A.mE(this.a,v,w,e)),v)},
akj(d){var x=null,w=A.c5(C.b.K(d.x))
return A.aT(x,x,x,x,x,x,x,x,x,this.b.z.KJ(D.A9,13,D.oQ),w+" m")},
b9b(d,e){var x,w,v,u=this
A:{if(d instanceof B.xf){x=d.a
w=u.a9z(u.aq0(x),e,u.c.d3(0,1.5))+u.HF(u.anc(x),e)
break A}if(d instanceof B.zE){w=9+u.HF(u.anq(d.a),e)
break A}if(d instanceof B.pB){v=d.a
w=u.HF(u.anE(v,e),e)+u.HF(u.akj(v),e)
break A}w=null}return w},
a9z(d,e,f){var x,w=null,v=A.dk(w,w,w,w,d,C.ae,C.X,w,f==null?this.c:f,C.ak)
v.jf(e)
x=v.b.a.c.gb2()
v.i()
return Math.ceil(x)},
HF(d,e){return this.a9z(d,e,null)}}
B.are.prototype={
n(d){var x=null,w=this.d,v=this.c
return A.al(x,x,x,A.S(A.a([A.al(x,x,x,new A.jL(A.fl(w.aq0(v),x,x,x,x,x,x,x,x),x),!1,x,x,x,!1,x,!1,x,x,!0,2,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x),A.fl(w.anc(v),x,x,x,x,x,x,x,x)],y.p),C.p,x,C.f,C.i,0,C.k),!1,x,x,x,!1,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x)}}
B.ai0.prototype={
n(d){var x=null
return A.bo(new A.Y(D.a8O,A.fl(this.d.anq(this.c),x,x,x,x,x,x,x,x),x),x,x,D.b1R,C.K)}}
B.af0.prototype={
a0(d,e){var x,w,v,u,t
$.n()
x=A.m()
x.r=D.a30.gl()
for(w=e.a,v=d.a,u=0;u<w;u+=6){t=x.Y()
v.drawRect(A.b6(new A.i(u,0,u+3,1)),t)
t.delete()}},
aZ(d){return!1}}
B.acZ.prototype={
n(d){var x,w,v=this,u={}
u.a=u.b=null
x=v.c
w=u.b=x.a
u.a=x.b
return A.bT(new B.b0k(u,v),null,w.d+", a unos "+(A.c5(C.b.K(w.x))+" m"),44,v.e,!1,v.f,16,C.aj,null)}}
B.b3P.prototype={
gjB(){var x,w=this,v=w.b
if(v===$){x=C.c.eH(w.a.b,0,new B.b3Q())
w.b!==$&&A.af()
w.b=x
v=x}return v},
X5(d){return this.gjB()},
Fq(d){var x=this.a.b[d].a,w=x.b,v=x.a
return new B.ab5(w,v,x.d-w,x.c-v)},
a0E(d){var x=this.a.b,w=C.c.hI(x,new B.b3T(d))
if(w<0)w=x.length
return Math.max(0,C.c.vk(A.d0(x,0,A.eR(w,"count",y.S),A.ah(x).c).fN(0),new B.b3U()))},
a0C(d){var x=this.a.b,w=C.c.YZ(x,new B.b3R(),C.c.vk(x,new B.b3S(d))+1)
return w<0?x.length-1:w}}
B.b3O.prototype={
Oi(d){return this.a},
hg(d){return d.a!==this.a}}
B.aqP.prototype={
gaCU(){var x,w,v,u,t,s,r,q=this,p=q.e
if(p===$){$.n()
x=A.m()
w=q.b
v=w.d
v===$&&A.b()
u=A.a([],y.O)
for(w=w.c,t=w.length,s=0;s<w.length;w.length===t||(0,A.p)(w),++s)u.push(A.uX(w[s].a))
t=A.a([],y.n)
for(r=w.length,s=0;s<w.length;w.length===r||(0,A.p)(w),++s)t.push(w[s].b/v)
x.saf(A.bs(C.j,new A.c(0,v),u,t,C.o,null))
q.e!==$&&A.af()
q.e=x
p=x}return p},
a0(d,e){var x,w=this.c.$0(),v=e.b
if(w>=v)return
d.a.translate(0,w)
x=this.d
d.b7(new A.i(-x,Math.max(0,-w-x),e.a+x,v-w),this.gaCU())},
aZ(d){return d.b!==this.b}}
B.VT.prototype={
n(d){var x,w,v,u,t=null,s=A.B(d).ok,r=s.e
r.toString
x=this.d
w=r.dO(C.l,x?22:30,1.1)
v=s.z.dO(C.bl,13,1.35)
r=C.E.A(x?0.94:0.72)
u=A.b4(18)
return A.bM(new A.jI(new A.bd(new A.as(r,t,A.cW(C.c0,1),u,t,t,C.A),C.Y,new A.fH(this.c,new B.bah(this,w,v),t,t,y.aJ),t),t),!0,t)},
aM6(d,e,f,g,h){var x,w,v,u=null,t=A.an(d,C.x)
t=t==null?u:t.gak()
t=Math.max(1,(t==null?C.u:t).a3(10)/10)
x=A.a([A.A(A.c5(C.b.K(e))+" m",u,u,u,u,u,g,u,u,u,u)],y.p)
for(w=[f,A.bTv(e),A.bHr(e)],v=0;v<3;++v)x.push(new A.cc(w[v],u,h,u,u,u,u,u,u,u,u,u,u))
return A.cA(u,A.S(x,C.p,u,C.f,C.i,0,C.k),C.y,u,u,u,u,u,u,D.a90,u,u,186*t)}}
B.a0p.prototype={
am(){this.aM()
$.ch.cs$.a.N(0,this.gd8())},
i(){$.ch.cs$.a.O(0,this.gd8())
this.aj()}}
B.a57.prototype={
n(d){var x=null
return A.al(x,x,x,new A.bd(new A.as(D.Z8,x,A.cW(C.c0,1),F.qX,D.arn,x,C.A),C.Y,A.f_(C.ab,!0,x,A.ff(A.lU(F.qX,new A.oc(C.a_,new A.Y(C.B9,A.bp(new B.aCU(this)),x),x)),x,x),C.y,x,0,x,x,x,x,x,C.cM),x),!0,x,x,x,!1,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,"Familias y filtros",x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x)},
aFC(d,e){var x,w,v,u,t,s,r,q,p,o,n=null,m=A.I(y.N,y.U)
for(x=this.c,w=J.cN(x),v=w.gab(x);v.p();){u=v.gC()
m.u(0,u.a,u)}t=A.aS([C.tX,w.gI(x)],y.C,y.S)
for(x=w.gab(x);x.p();)t.NT(A.bKL(x.gC()),new B.aCQ(),new B.aCR())
x=A.an(d,C.x)
x=x==null?n:x.gak()
s=e>=280*((x==null?C.u:x).a3(10)/10)?2:1
x=A.a([],y.p)
for(w=this.d,v=e<440,u=(e-2*(s-1))/s,r=0;r<10;++r){q=C.Dz[r]
p=m.h(0,q.f)
o=t.h(0,q)
if(o==null)o=0
x.push(new A.a9(u,n,new B.ag6(q,p,o,q===w,v,new B.aCS(this,q),n),n))}return A.cK(C.S,x,C.aV,C.V,n,C.S,2,2)}}
B.ag6.prototype={
n(d){var x,w,v,u,t,s=this,r=A.B(d).ok.x
r.toString
x=s.r
w=x?13:14
v=s.f
u=r.dO(v?C.H:C.m,w,1.2)
t=x?D.aTi:D.aTn
r=s.e
x=r===1?"especie":"especies"
return A.bT(new B.b8B(s,t,u),null,s.c.c+", "+r+" "+x,44,null,v,s.w,14,C.eY,null)}}
B.aq6.prototype={
n(d){var x=this
return A.bT(new B.brX(x),null,x.c.c,44,null,x.d,x.e,14,C.kj,null)}}
B.OK.prototype={
Z(){return new B.WG(new A.FE("Familias y filtros"))},
Es(d){return this.f.$1(d)}}
B.WG.prototype={
bh(){var x,w=this
w.bX()
x=w.c
x.toString
if(!A.aZf(x).a&&w.d.gE_())$.a8.ok$.push(new B.bf0(w))},
wX(d){var x=this.d
if(d===x.gE_())return
this.P(d?x.gON():x.gDJ())},
aNG(){this.wX(!this.d.gE_())
this.a.r.bs()},
aNB(d){var x
this.wX(!1)
this.a.r.bs()
x=this.a
x.Es(x.e.b4v(d))},
aGa(d){var x=this.a,w=x.e,v=w.c
x.Es(w.ajQ(v.v(0,d)?v.cQ(A.cC([d],y.cM)):v.t3(A.cC([d],y.a0))))},
aNE(d,e){if(!(e instanceof A.fQ)||!e.b.k(0,C.cK)||!this.d.gE_())return C.aD
this.wX(!1)
this.a.r.bs()
return C.b0},
n(d){var x=this,w=x.a.e,v=A.a([x.aNC()],y.p)
if(x.a.e.a!==C.lM)v.push(x.aFB())
return A.ff(new A.OL(w.a,v,null),null,null)},
aFB(){var x,w,v,u=this,t=null,s=u.c
s.toString
x=y.w
s=A.N(s,C.af,x).w
w=u.c
w.toString
v=A.nT(A.N(w,C.a0,x).w.a)
x=u.d
return A.cX(!1,!1,A.SL(A.bMn(u.aFA(),x,new B.beY(u,v,s.r.d)),!1,t,!0,x,t,t,new B.beZ(u),t,t),t,t,t,t,!1,t,new B.bf_(u),t,u.gaND(),t,!0)},
aFA(){var x,w,v,u,t,s,r=this,q=null,p=r.c
p.toString
p=A.B(p).ok.x
p.toString
x=r.d.gE_()
w=r.a.e.c
v=w.gI(w)
u=v===1?"1 filtro puesto":""+v+" filtros puestos"
w=r.a
t=w.e
s=v===0?"":". "+u
return new A.jI(A.al(q,q,q,A.bT(new B.beX(r,p,v,x),q,"Familia: "+t.b.c+s,44,w.r,!1,r.gaNF(),22,C.aj,q),!1,q,q,q,!1,x,!1,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),q)},
aNC(){var x,w,v,u,t=null,s=this.a
s.toString
x=s.c
w=s.d
s=J.aV(x)
v=""+s.gI(x)+" especies de Nautila"
A:{if(0===w){s="Ninguna de las "+v
break A}s=s.gI(x)
if(w===s){s="Las "+v
break A}s=""+w+" de las "+v
break A}u=this.c
u.toString
return A.al(t,t,t,A.A(s,t,t,t,t,t,A.B(u).ok.z.ef(C.ck,14),t,t,t,t),!0,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,!0,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t)}}
B.bsd.prototype={
mk(d){var x=d.d-this.d-8
return A.h0(null,Math.min(560,d.b-2*this.c)).b4Y(Math.max(x-this.b.d-8,Math.min(180,x-8)))},
ml(d,e){var x=this.b,w=d.a,v=x.gan().a>w/2?x.c-e.a:x.a,u=this.c
return new A.c(C.b.q(v,u,w-u-e.a),Math.min(x.d+8,d.b-this.d-8-e.b))},
hg(d){return!d.b.k(0,this.b)||d.c!==this.c||d.d!==this.d}}
B.ON.prototype={
Z(){var x=null,w=y.z
return new B.WH(A.I(y.N,y.V),A.d_(!0,"Familia",!0,!0,x,x,!1),A.lr(0,!0,x,x),new A.bi(x,w),new A.bi(x,w),C.hc)},
Es(d){return this.f.$1(d)},
rL(d){return this.x.$1(d)}}
B.WH.prototype={
gaaL(){var x=this.Q
return x===$?this.Q=this.a.w:x},
SQ(d){var x=this.d,w=x.h(0,d)
if(w==null){w=A.d_(!0,"Especie: "+d,!0,!0,null,null,!1)
x.u(0,d,w)
x=w}else x=w
return x},
bh(){this.bX()
this.aaJ()},
aO(d){var x,w,v=this
v.aY(d)
x=v.a
if(d.w!=x.w)v.z=!0
else{w=d.e
x=x.e
if(w.a!==x.a||w.b!==x.b)v.Q=null}v.aaJ()},
i(){var x,w,v,u,t,s=this
s.f.i()
for(x=A.a([s.e],y.J),w=s.d,C.c.H(x,new A.ax(w,A.K(w).j("ax<2>"))),w=x.length,v=0;v<x.length;x.length===w||(0,A.p)(x),++v){u=x[v]
t=u.ax
if(t!=null)t.aH()
u.bt()}s.aj()},
aaK(d){var x=this
x.z=!0
x.P(new B.bf9(x))
x.a.rL(d)},
aaJ(){var x,w=this,v=w.z
if(v===$?w.z=w.a.w!=null:v){x=w.c
x.toString
x=!A.aZf(x).a}else x=!0
if(x)return
w.z=!1
w.Q=w.a.w
$.a8.ok$.push(new B.bf6(w))},
aGm(){var x,w,v,u=this,t=u.a,s=t.w,r=t.e.a,q=C.c.hI(u.x,new B.bf8(s))
if(s==null||q<0)return
if(r===C.lL)u.aNM(q)
u.SQ(s).bs()
x=u.d.h(0,s).e
if(x!=null){t=r===C.lM
w=x}else{w=null
t=!1}if(t)for(v=0;v<2;++v)A.qG(w,0,D.atj[v],C.ba,C.t)},
aNM(d){var x,w,v,u,t,s,r=this,q=$.a8.aA$.x.h(0,r.w),p=q==null?null:q.gac()
if(!(p instanceof B.QV))return
x=y.q.a(A.O.prototype.ga8.call(p))
w=r.y.aoD(d,x.w).ld(0,x.e)
v=C.c.gc0(r.f.f)
q=v.at
q.toString
u=v.ax
u.toString
t=r.c
t.toString
s=u-A.N(t,C.af,y.w).w.r.d
if(w.b>=q&&w.d<=q+s)return
q=w.gan()
u=v.Q
u.toString
v.eV(C.b.q(q.b-s/2,0,u))},
aBy(){var x=this.a
x.Es(x.e.ajQ(C.P5))
this.e.bs()},
n(d){var x,w,v,u,t,s,r,q=this,p=null,o={}
o.a=null
x=q.a
x.toString
w=o.a=x.e
v=C.jR.gcz()
v=A.a5(v,A.K(v).j("T.E"))
u=q.x=A.bUn(w,x.c,new A.cp(v,A.ah(v).j("cp<1>")))
v=q.a
t=v.c
s=u.length
r=new B.OK(t,s,w,v.f,q.e,q.r)
v=w.a
A:{if(s===0){x=q.a7l(r,C.hc)
break A}if(C.lL===v){x=q.a7l(r,u)
break A}if(C.ul===v){x=new B.Mc(r,u,x.d,q.gaaL(),q.gSP(),q.gSR(),p)
break A}if(C.um===v){x=new B.S4(r,u,q.gaaL(),q.gSP(),q.gSR(),p)
break A}if(C.lM===v){x=new B.a7s(r,u,q.gSP(),q.gSR(),p)
break A}x=p}x=A.a([new A.fD(x,new A.aw(new A.j(v,w.b),y.aS))],y.p)
if(o.a.a!==C.ul)x.push(A.bh(0,F.u_,A.N(d,C.af,y.w).w.r.d,p,0,0,p,p))
return A.f_(C.ab,!0,p,new A.OJ(v,new B.bfb(o,q),A.aD(C.G,x,C.q,C.am,p),p),C.y,p,0,p,p,p,p,p,C.cM)},
a7l(d,e){return A.bp(new B.bf7(this,d,e))},
azP(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k={}
k.a=k.b=null
x=l.a
x.toString
w=x.e
k.b=C.jR
k.a=x.r
v=e<600
x=l.c
x.toString
x=A.an(x,C.x)
x=x==null?null:x.gak()
u=(x==null?C.u:x).a3(10)/10
x=w.c
t=x.gag(x)?w.b.e:C.cI
x=A.ah(d).j("ao<1>")
s=A.a5(new A.ao(d,new B.bf2(t),x),y.U)
C.c.H(s,new A.ao(d,new B.bf3(t),x))
l.x=s
x=l.c
x.toString
x=A.nT(A.N(x,C.a0,y.w).w.a)
r=v?135:172
q=C.b.dt(e-2*x+10,r*u+10)
r=A.a([],y._)
for(x=s.length,p=0;p<s.length;s.length===x||(0,A.p)(s),++p){o=s[p].a
if(C.c.v(t,o))o=new A.Y0(2,2)
else{o=C.ij.h(0,o)
n=new A.Y0(1,(o==null?1.5:o)>2.33?2:1)
o=n}r.push(o)}x=v?C.h.q(q,1,2):Math.max(1,q)
o=v?190:186
m=new B.av6(r,x,o+90*(u-1),10,B.cdF(r,x))
l.y=m
x=A.a7R()
return A.ff(new B.Se(m,new A.B1(new B.bf4(k,l,s,t),s.length,!0,!0,!1,0,A.bBe(),new B.bf5(s)),l.w),null,x)},
b_C(d,e,f,g,h){var x=null,w=d.a
return new A.eX(new A.fv(e),A.al(x,x,x,new A.zw(e,new B.abg(d,f,h,g,this.SQ(w),new B.bfa(this,d),x),x),!0,x,x,x,!1,x,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new A.qn(e,x),x,x,x,x,x,x),new A.aw(w,y.W))}}
B.aiF.prototype={
n(d){var x=null,w=A.B(d).ok
return new A.Y(D.a9I,A.S(A.a([A.A("Ninguna especie cumple todo eso.",x,x,x,x,x,w.e.bS(24),C.az,x,x,x),A.bT(new B.bgo(w),x,"Quitar filtros",44,x,!1,this.c,16,C.aj,x)],y.p),C.r,x,C.f,C.i,14,C.k),x)}}
B.Fs.prototype={
Z(){return new B.aih()}}
B.aih.prototype={
bh(){this.bX()
this.a6x()},
aO(d){var x,w=this
w.aY(d)
if(!A.d5(d.c,w.a.c)){x=w.d
if(x!=null)x.i()
w.e=w.d=null}w.a6x()},
i(){var x=this.f
if(x!=null)x.ap()
x=this.d
if(x!=null)x.i()
this.aj()},
a6x(){var x,w,v,u,t,s=this,r=s.a
r.toString
x=r.d
w=s.c
w.toString
v=C.b.K(r.e*Math.min(A.N(w,C.bD,y.w).w.b,2))
u=s.e
if(u!=null&&u.c===v&&u.b===x)return
t=new B.aEA(r.c,x,v)
s.e=t
r=s.f
if(r!=null)r.ap()
s.f=A.bC(C.t,new B.bfY(s,t))},
abg(d){if(d.bfZ())this.Il(d)
else this.f=A.bC(C.t,new B.bfZ(this,d))},
Il(d){return this.aYD(d)},
aYD(d){var x=0,w=A.F(y.b9),v,u=this,t,s
var $async$Il=A.G(function(e,f){if(e===1)return A.C(f,w)
for(;;)switch(x){case 0:t=d.c
x=3
return A.t(A.uS(d.gap7(),t,t),$async$Il)
case 3:s=f
if(u.c==null||d!==u.e){v=s.i()
x=1
break}u.P(new B.bg_(u,s))
case 1:return A.D(v,w)}})
return A.E($async$Il,w)},
n(d){var x,w=null,v=this.a.e,u=this.d
A:{if(u!=null){x=A.bMV(C.Q,w,w,w,w,C.aS,C.y1,w,u,!1,!1,!1,w,C.jz,1,w)
break A}x=v*0.04999999999999999
x=new A.Y(new A.P(x,x,x,x),D.a7o,w)
break A}return A.al(w,w,w,A.jP(x,v),!1,w,w,w,!1,w,!1,w,w,w,w,w,w,w,!0,w,w,w,w,"Mapa aproximado de sus mares",w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w)}}
B.aEA.prototype={
gap7(){var x,w=this.d
if(w===$){x=this.c
w=this.d=new Uint8Array(x*x*4)}return w},
bfZ(){var x,w=this,v=new A.qR()
$.ru()
v.h4()
if(w.e==null)w.e=A.bTb(w.a)
for(x=w.c;w.f<x;){if(v.gew()>=6000)return!1
w.aSV(w.f++)}return!0},
gQ1(){var x,w=this,v=w.r
if(v===$){x=A.bTa(w.a)
w.r!==$&&A.af()
w.r=x
v=x}return v},
gaYR(){var x,w=this,v=w.w
if(v===$){x=Math.sin(w.gQ1().a*3.141592653589793/180)
w.w!==$&&A.af()
w.w=x
v=x}return v},
gaCj(){var x,w=this,v=w.x
if(v===$){x=Math.cos(w.gQ1().a*3.141592653589793/180)
w.x!==$&&A.af()
w.x=x
v=x}return v},
aSV(b9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7=this,b8=b7.e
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
if(g===0){b7.acQ(j,0.16*h,0.48*h,h,h)
continue}for(f=0,e=0,d=0;d<4;++d){a0=l+((d&1)===0?-0.25:0.25)/t
a1=p+(d<2?-0.25:0.25)/t
a2=Math.sqrt(Math.max(0,1-a0*a0-a1*a1))
a3=b7.gaCj()
a4=b7.gaYR()
a5=0.5-Math.asin(Math.min(1,Math.max(-1,a1*a3+a2*a4)))/3.141592653589793
a4=Math.atan2(a0,a2*a3-a1*a4)
a6=b7.y
if(a6===$){a3=b7.gQ1()
b7.y!==$&&A.af()
a6=b7.y=a3.b/360+0.5}a7=C.b.F(a4/6.283185307179586+a6,1)
if(a5>0.9666666666666667||w[Math.min(C.b.aQ(a5*u),r)*v+Math.min(C.b.aQ(a7*v),q)]>=128)++f
else e+=b8[Math.min(C.b.aQ(a5*360),359)*720+Math.min(C.b.aQ(a7*720),719)]}a8=f/4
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
b7.acQ(j,0.15*b2+0.015*b3+0.2*b4+0.08*b5+0.16*b6,0.14*b2+0.085*b3+0.72*b4+0.34*b5+0.48*b6,0.13*b2+0.21*b3+0.92*b4+0.8*b5+b6,g+b6)}},
acQ(d,e,f,g,h){var x=this.gap7(),w=C.b.K(Math.min(e,1)*255)
x.$flags&2&&A.V(x)
x[d]=w
x[d+1]=C.b.K(Math.min(f,1)*255)
x[d+2]=C.b.K(Math.min(g,1)*255)
x[d+3]=C.b.K(h*255)}}
B.a7s.prototype={
n(d){var x=null,w=A.N(d,C.af,y.w).w
return new A.iL(A.dt(A.S(A.a([this.c,A.bp(new B.aLX(this))],y.p),C.C,x,C.f,C.i,0,C.k),C.q,x,C.a4,x,new A.P(0,0,0,24+w.r.d),x,x,!1,C.a_),x)},
aB1(d,e){var x,w,v=null,u=A.nT(A.N(d,C.a0,y.w).w.a),t=e-2*u,s=A.an(d,C.x)
s=s==null?v:s.gak()
x=t+12
w=Math.max(1,C.b.dt(x,340*Math.max(1,(s==null?C.u:s).a3(10)/10)+12))
s=this.d.length
return new A.Y(new A.P(u,0,u,0),new A.ba(C.T,v,v,new A.a9(x*Math.min(w,s)/w-12,v,new E.Ev(s,340,12,new B.aLW(this,t),v),v),v),v)}}
B.Iy.prototype={
n(d){var x=this,w=A.B(d).ok,v=x.e?18:22,u=x.c
return A.bT(new B.bgb(x,v,x.d-2*v-2,A.N(d,C.a0,y.w).w.a.b,w.e.bS(28),w),null,"M\xedralo por dentro, capa a capa: "+u.d+". "+u.Q,44,x.f,!1,x.r,24,C.aj,null)}}
B.ahX.prototype={
n(d){var x=null,w=this.c?C.l:C.H
return new A.bd(new A.as(w,x,x,A.b4(24),x,x,C.A),C.Y,new A.Y(D.a9v,A.au(A.a([D.aRS,new A.cs(1,C.aq,A.A("M\xedralo por dentro, capa a capa",x,x,x,x,x,A.B(d).ok.x.y5(C.E,1.3),x,x,x,x),x)],y.p),C.r,C.f,C.J,9,x),x),x)}}
B.Q1.prototype={
Z(){return new B.ajU()}}
B.ajU.prototype={
acA(d){if(d===this.d)return
$.a8.ok$.push(new B.bjg(this,d))},
n(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.a
m.toString
x=m.c
w=m.d
v=A.bH6(x)
m=A.a([v.b,v.a],y.O)
u=A.cW(C.aa,2)
t=w*0.76
s=y.p
t=A.a([A.cx(new A.GG(x,new A.y(t,t),n),n,n)],s)
if(x.ay.length!==0)t.push(o.aUm(d))
m=A.a([A.cA(n,new B.a3m(A.aD(C.G,t,C.q,C.am,n),n),C.y,n,new A.as(n,n,n,n,n,new A.hs(C.xB,0.86,C.o,n,0,m,n,n),C.bF),new A.as(n,n,u,n,n,n,C.bF),w,n,n,n,n,n,w)],s)
if(x.ch.length!==0&&o.d!==!1){u=o.d
r=A.B(d)
t=r.ok
q=t.at.aV(C.bl)
t=r.CX(t.b4W(q))
s=A.a([new A.PL(o.a.c,n,n)],s)
p=o.a.c.dx
if(p!=null)s.push(A.A("Foto: "+p,n,n,n,n,n,q,C.az,n,n,n))
m.push(A.acs(new A.p3(t,A.S(s,C.r,n,C.f,C.i,0,C.k),n),!0,!0,!0,u===!0))}return A.S(m,C.r,n,C.f,C.i,0,C.k)},
aUm(d){var x=this,w=x.a
return A.bLi(w.c.ay,C.b.bR(w.d*1.5*A.N(d,C.bD,y.w).w.b),new B.bjd(x),C.eK,new B.bje(x),"Foto de "+x.a.c.d)}}
B.W5.prototype={
n(d){var x=null
return A.al(x,x,x,A.A(this.c,x,x,x,x,x,A.B(d).ok.x.aV(C.bl),x,x,x,x),!1,x,x,x,!1,x,!1,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x)}}
B.BF.prototype={
n(d){var x=null
return new A.Y(C.ls,A.A(this.c,x,x,x,x,x,this.d,x,x,x,x),x)}}
B.aaI.prototype={
n(d){var x,w=this,v=w.aYn(d),u=w.c.fy,t=w.d
if(u==null||t==null)return v
x=w.f
return A.bp(new B.aWq(w,A.jP(new B.Fs(u,t,x,null),x),v))},
aYn(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.B(d).ok.z
j.toString
x=l.c.fy!=null
w=A.a([],y.e)
v=l.w
if(v!=null){u=x
t=v}else{t=k
u=!1}if(u)w.push(A.ms("Verlo en el planeta",k,D.aGN,!0,k,t,k,!0))
s=l.x
u=s==null
if(!u){r=x
q=s}else{q=k
r=!1}if(r)w.push(A.ms("Bajar a verlo",k,D.aHq,!1,k,q,k,!0))
r=A.a([x?"Los mares en color, de forma aproximada.":"No se sabe bien en qu\xe9 mares vive."],y.s)
p=l.e
if(p.length!==0)r.push(l.gaM7())
o=y.p
r=A.a([D.b28,C.bi,A.A(C.c.aC(r," "),k,k,k,k,k,j,k,k,k,k)],o)
n=l.r
m={}
m.a=null
if(n!=null){m.a=n
p=p.length!==0}else p=!1
if(p)r.push(A.bp(new B.aWp(m,l,j)))
if(w.length!==0)C.c.H(r,A.a([C.bh,A.cK(C.S,w,C.bZ,C.V,k,C.S,9,9)],o))
if(x&&u)C.c.H(r,A.a([C.bh,A.A("Todav\xeda no hay un sitio preparado para bajar a verlo.",k,k,k,k,k,j.aV(C.bl),k,k,k,k)],o))
return A.S(r,C.p,k,C.f,C.i,0,C.k)},
gaM7(){var x,w=this.e,v=w.length,u=v===1?"un arrecife":""+v+" arrecifes"
if(this.r!=null)return"Est\xe1 en "+u+" del atlas:"
v=A.d0(w,0,A.eR(3,"count",y.S),A.ah(w).c)
x=new A.ar(v,new B.aWn(),v.$ti.j("ar<aA.E,o>")).aC(0,", ")
w=w.length>3?"\u2026":"."
return"Est\xe1 en "+u+" del atlas: "+x+w}}
B.aaK.prototype={
n(d){return A.S(A.a([D.b29,new E.Ev(this.c.length,116,10,new B.aWu(this,d),null)],y.p),C.C,null,C.f,C.i,8,C.k)},
aYm(d,e,f){return A.bT(new B.aWs(e,f),null,e.d,44,null,!1,new B.aWt(this,e),14,C.aj,null)}}
B.aaL.prototype={
n(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.c,j=k.id,i=k.k1,h=y.p,g=A.a([],h)
if(m.d===C.Z){x=""+k.c
w=y.L
x=A.a([m.J5(d,"Identificador en WoRMS:",A.a([new A.j(x,"https://www.marinespecies.org/aphia.php?p=taxdetails&id="+x)],w))],h)
if(j.length!==0){v=A.a([],w)
for(u=j.length,t=0;t<j.length;j.length===u||(0,A.p)(j),++t){s=j[t]
r=A.es(s,0,l).go0()
v.push(new A.j(A.y4(r,"www.","",0),s))}x.push(m.J5(d,"Fuentes:",v))}if(i.length!==0)x.push(m.J5(d,"Sus mares:",A.a([new A.j(C.e.eu(A.es(i,0,l).go0(),"www.",""),i)],w)))
g.push(A.cK(C.S,x,C.aV,C.V,l,C.S,0,14))}q=k.k2
p=k.k3
o=k.db
n=A.mG(d)
h=A.a([],h)
x=q.length!==0
if(x&&p.length===0)h.push(new B.BF("Silueta: "+q,n,l))
else if(x)h.push(m.J5(d,"Silueta:",A.a([new A.j(q,p)],y.L)))
if(o!=null)h.push(new B.BF(o,n,l))
g.push(A.cK(C.S,h,C.bZ,C.V,l,C.S,0,14))
return A.S(g,C.p,l,C.f,C.i,0,C.k)},
J5(d,e,f){var x,w,v,u,t,s,r=A.a([new B.BF(e,A.mG(d),null)],y.p)
for(x=f.length,w=e+" ",v=0;v<f.length;f.length===x||(0,A.p)(f),++v){u={}
t=f[v]
u.a=null
s=t.a
u.a=t.b
r.push(new A.Bk(s,w+s+". Abrir en otra pesta\xf1a",new B.aWv(u),!0,!1,A.B(d).ok.at.D_(C.bl,13.5,0.1),null))}return A.cK(C.S,r,C.bZ,C.V,null,C.S,0,8)}}
B.aaJ.prototype={
n(d){var x,w,v=this,u=null,t=v.c,s=y.p,r=A.a([new B.aaI(t,v.f,v.r,v.w,v.Q,v.as,v.at,u)],s),q=B.cdt(t,v.d),p=q.length
if(p!==0)C.c.H(r,A.a([C.iJ,new B.aaK(q,v.x,u)],s))
r.push(C.d4)
r.push(new B.aaL(t,v.e,u))
t=v.y
p=t==null
if(!p||v.z!=null){x=A.a([],s)
if(!p)x.push(A.ms("Anterior",u,C.vB,!1,u,t,u,!0))
w=v.z
if(w!=null)x.push(A.ms("Siguiente",D.NS,u,!1,u,w,u,!0))
C.c.H(r,A.a([C.bh,A.cK(C.S,x,C.aV,C.V,u,C.S,9,9)],s))}return A.S(r,C.C,u,C.f,C.i,0,C.k)}}
B.S4.prototype={
Z(){var x=null
return new B.ZG(new A.aZ(0,$.ai(),y.G),C.t,A.d_(!0,"Tama\xf1o",!0,!0,x,x,!1),A.d_(!0,"El desfile",!0,!0,x,x,!0),D.P4,x,x)},
Eh(d){return this.f.$1(d)},
rL(d){return this.r.$1(d)}}
B.ZG.prototype={
gJP(){var x,w=this,v=w.f
if(v===$){x=w.jA(w.gaZ3())
w.f!==$&&A.af()
w.f=x
v=x}return v},
am(){var x,w=this
w.aM()
x=w.UK(w.a.e)
w.UL(x<0?B.cdI(w.a.d):x)},
aO(d){var x,w,v=this
v.aY(d)
x=d.d
if(!A.d5(x,v.a.d)){v.y=null
v.z=D.P4
v.UL(v.aYW(x[C.b.K(v.e)]))}w=v.UK(v.a.e)
if(d.e!=v.a.e&&w>=0)v.UL(w)},
i(){var x,w=this
w.gJP().i()
x=w.d
x.S$=$.ai()
x.L$=0
w.w.i()
w.x.i()
w.ax7()},
UK(d){return C.c.hI(this.a.d,new B.bon(d))},
aYW(d){var x,w,v,u,t,s,r,q=this.UK(d.a)
if(q>=0)return q
x=new B.boh(d)
for(w=A.bb(this.a.d,0,y.U),v=J.a2(w.a),w=w.b,u=new A.b2(v,w),t=0;u.p();){s=u.c
s=s>=0?new A.j(w+s,v.gC()):A.X(A.ay())
r=s.a
if(x.$1(s.b)<x.$1(this.a.d[t]))t=r}return t},
UL(d){this.gJP().cd()
this.e=d
this.d.sl(d)},
xt(d){var x,w=this,v=w.a,u=v.Eh(v.d[C.b.K(w.e)].a)
w.P(new B.bom(w,d))
v=w.a
x=v.Eh(v.d[C.b.K(w.e)].a)
if(u!==x&&u.gbG())x.bs()
v=w.x
if(!v.gbG())v.bs()
v=w.c
v.toString
if(A.N(v,C.z,y.w).w.ax)w.d.sl(w.e)
else{v=w.gJP()
if(v.a==null&&!J.k(w.d.a,w.e)){w.r=C.t
v.h4()}}},
aZ4(d){var x,w,v,u,t=this,s=t.r
t.r=d
x=t.d
w=x.a
v=t.e
u=(v-w)*Math.pow(0.84,(d.a-s.a)/1e6*60)
x.sl(Math.abs(u)<0.004?v:v-u)
if(J.k(x.a,t.e))t.gJP().cd()
if(!A.nW(t.abo(),t.z))t.P(new B.boq())},
abo(){var x,w=this,v=new B.boo(w),u=w.e,t=w.d,s=Math.abs(u-t.a)>8
u=A.ew(v.$1(u),y.S)
for(t=J.a2(v.$1(t.a));t.p();){x=t.gC()
if(!s||w.z.v(0,x))u.N(0,x)}return u},
aYZ(d,e){var x,w,v,u,t=this,s=e.b
A:{if(C.bs.k(0,s)){x=C.b.K(t.e)-1
break A}if(C.bt.k(0,s)){x=C.b.K(t.e)+1
break A}if(C.dL.k(0,s)){x=0
break A}if(C.dK.k(0,s)){x=t.a.d.length-1
break A}x=null
break A}w=$.em.c5$
w===$&&A.b()
v=!0
if(x!=null)if(!(e instanceof A.hV)){w=w.a
u=A.K(w).j("ax<2>")
if(!(new A.ax(w,u).v(0,C.e3)||new A.ax(w,u).v(0,C.es)))w=new A.ax(w,u).v(0,C.e2)||new A.ax(w,u).v(0,C.eq)||new A.ax(w,u).v(0,C.e4)||new A.ax(w,u).v(0,C.et)
else w=v}else w=v
else w=v
if(w)return C.aD
t.xt(x)
return C.b0},
Jh(d,e,f,g,h){var x,w,v
d.bs()
x=d.e
w=x==null?null:x.gac()
if(!(w instanceof A.R))return
x=w.gE()
v=this.c
v.toString
w.lh(new A.i(0,-8,0+(0+x.a),-8+(0+x.b+16+A.N(v,C.af,y.w).w.r.d)))},
aZ0(d){var x=null
return this.Jh(d,x,x,x,x)},
aZ1(d,e){return this.Jh(d,null,e,null,null)},
aZ2(d,e,f,g){return this.Jh(d,e,null,f,g)},
n(d){return A.bp(new B.bou(this))},
aZ5(){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.z,i=A.a5(j,A.K(j).c)
C.c.jo(i)
j=l.y
x=j.b
w=l.d
v=l.c
v.toString
v=A.B(v).ok.x.bS(13)
u=l.c
u.toString
u=A.an(u,C.x)
u=u==null?k:u.gak()
if(u==null)u=C.u
t=l.y
t.toString
s=A.a([],y.p)
for(r=i.length,q=y.o,p=0;p<i.length;i.length===r||(0,A.p)(i),++p){o=i[p]
n=l.a.d[o]
m=l.y.ga1G()[o]
s.push(new B.VF(n,l.y.ga1G()[o],o===C.b.K(l.e),new A.aw(new A.j(n.a,m),q)))}return A.f0(A.eY(k,new A.cd(!0,A.cA(k,A.bo(A.aDb(s,C.y,new B.bhO(t,i,w,w)),new B.aog(j,w,v,u,w),k,k,C.K),C.cb,k,D.TA,k,x.b,k,k,k,k,k,k),k),C.aA,!0,k,k,k,k,new B.bor(l),k,new B.bos(l),k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),C.iM,k,k,k,k)},
aYX(){var x=this,w=null,v=x.a.d.length-1,u=x.e,t=A.aX0(w,C.j8,w,w,w,w,w,w,w,w,C.j8,w,w,w,C.H.A(0.5),D.aPI,C.hX,w,w,w,w,w,F.pP,C.H,w,D.aPK,w,$.bId(),w,4,D.UV,w,w,w,w,w),s=x.e
return A.au(A.a([new B.ZW("M\xe1s peque\xf1o",2,u===0,new B.boi(x),w),A.be(new A.a9(w,44,E.bEG(E.bNF(v,x.w,"Tama\xf1o",v,0,new B.boj(x),new B.bok(x),s),t),w),1),new B.ZW("M\xe1s grande",0,s===v,new B.bol(x),w)],y.p),C.r,C.f,C.i,12,w)},
aZ6(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=p.c
n.toString
x=A.B(n).ok
w=p.a.d[C.b.K(p.e)]
n=w.y
v=A.r6(n)
u=p.w.gbG()
t=A.A(w.d,o,o,o,o,o,x.e.bS(28),o,o,o,o)
n=A.bUl(n)
v=v==null?"No hay nada que puedas ver con lo que compararlo. ":""
s=y.p
r=A.al(o,o,o,A.S(A.a([new A.jL(t,o),A.A(n+" "+v+w.Q+".",o,o,o,o,o,x.z.ef(C.bl,15),o,o,o,o)],s),C.p,o,C.f,C.i,0,C.k),!0,o,o,o,!1,o,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,!u,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
q=A.ms("Abrir su ficha",o,o,!0,p.a.Eh(w.a),new B.bot(p,w),o,!0)
n=d?C.V:C.a_
v=d?24:8
u=d?C.i:C.J
t=d?C.r:C.p
return A.bDt(A.a([new A.cs(d?1:0,C.bc,r,o),q],s),t,n,o,C.f,u,v,o,o,C.k)}}
B.ZW.prototype={
n(d){return A.bT(new B.bps(this),null,this.c,44,null,!1,this.f,22,C.aj,null)}}
B.VF.prototype={
Z(){return new B.ag9()}}
B.ag9.prototype={
bh(){var x,w,v=this
v.bX()
x=v.c
x.toString
v.d=A.uO(x,null)
x=v.a.d
w=v.c
w.toString
v.e=C.b.bR(x*A.N(w,C.bD,y.w).w.b)},
i(){var x,w,v=this,u=v.a.c.cx
if(u.length!==0){x=v.e
x===$&&A.b()
x=C.h.q(x,1,512)
w=v.d
w===$&&A.b()
new A.Gh(new A.pE(u,null,null),x,null).Ln(w)}v.aj()},
n(d){var x,w=this.a,v=w.d
w=A.bBA(w.c)
x=this.a
return new A.a9(v,v/w,new A.GF(x.c,x.d,x.e,null),null)}}
B.bhO.prototype={
Fn(d,e){return C.hH},
jM(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=B.aNO(this.b,this.d.a)
for(x=A.bb(this.c,0,y.S),w=J.a2(x.a),x=x.b,v=new A.b2(w,x),u=f.b,t=f.a.a;v.p();){s=v.c
s=s>=0?new A.j(x+s,w.gC()):A.X(A.ay())
r=s.a
q=s.b
if(f.FG(q)){s=f.uo(q)
s=Math.max(Math.abs(s.c-s.a),Math.abs(s.d-s.b))<9}else s=!0
if(s)continue
p=t[q]
o=f.uo(q)
s=o.a
n=o.c-s
m=o.b
l=Math.max(Math.abs(n),Math.abs(o.d-m))
k=p.a
j=D.v3.h(0,k)
if(j==null)j=432
i=C.ij.h(0,k)
if(i==null)i=1.5
h=l/Math.max(Math.abs(j),Math.abs(512/i-80))
i=512*h
n=s+n/2-i/2
C.ij.h(0,k)
g=(n+i-n)/d.Oc(r).a
s=new Float64Array(16)
l=new A.cq(s)
l.ox()
s[14]=0
s[13]=m-40*h
s[12]=n
l.mm(g,g,1,1)
d.a_4(r,0.42+0.58*Math.max(0,1-Math.abs(q-u)),l)}},
hg(d){return!1},
aZ(d){return d.b!==this.b||!A.d5(d.c,this.c)}}
B.aog.prototype={
a0(a6,a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.b,a0=B.aNO(d,e.c.a),a1=d.b,a2=a1.b-d.c,a3=a0.b,a4=C.b.K(a3),a5=A.a([],y.t)
for(d=d.a,x=0;x<d.length;++x)if(a0.FG(x))a5.push(x)
for(w=a5.length,v=a2-12,u=a6.a,t=0;t<a5.length;a5.length===w||(0,A.p)(a5),++t){x=a5[t]
s=a0.uo(x)
if(Math.max(Math.abs(s.c-s.a),Math.abs(s.d-s.b))<9){r=a0.uo(x)
q=0.42+0.58*Math.max(0,1-Math.abs(x-a3))
s=r.a
p=r.c-s
s+=p/2
p=Math.max(1.3,Math.max(Math.abs(p),Math.abs(r.d-r.b))/2)
$.n()
o=new A.b5(C.L,C.N,C.P,C.R,C.M)
o.r=C.aa.A(q).gl()
n=o.Y()
u.drawCircle(s,v,p,n)
n.delete()
p=new A.b5(C.L,C.N,C.P,C.R,C.M)
p.b=C.B
p.r=C.aa.A(0.65*q).gl()
n=p.Y()
u.drawCircle(s,v,11,n)
n.delete()}}a3=a7.a
$.n()
w=A.m()
w.r=C.kY.gl()
a6.b7(new A.i(0,a2,0+a3,a2+1),w)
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
i=j*B.bOI(w)
h=k+i+34
w=a0.f
w===$&&A.b()
B.c6x(a6,a7,w,new B.bof(l,e,k,i,a2,a6,a7,j,m))}else h=0
w=d[a4].y
w=A.r6(w)==null?"menos de 0,1 mm":A.bGY(w)
e.aYM(a6,w,a1.a*0.6,m,C.l)
for(a1=a5.length,t=0;t<a5.length;a5.length===a1||(0,A.p)(a5),++t){x=a5[t]
r=a0.uo(x)
g=Math.max(r.a,h)
f=Math.min(r.c,a3)-g
if(x===a4||f<=78)continue
e.UI(a6,d[x].d,g+f/2,m,C.m.A(0.8),f*1.1)}},
UI(d,e,f,g,h,i){var x,w,v,u,t,s,r=null,q=A.dk(r,r,1,r,A.aT(r,r,r,r,r,r,r,r,r,this.d.aV(h),e),C.ae,C.X,r,this.e,C.ak)
q.cU()
x=q.b
w=x.c
v=x.a.c.gb2()
u=w/2+6
x=this.b
t=x.b
x=x.c
s=A.d3(new A.c(C.b.q(f,u,Math.max(u,t.a-u)),t.b-x+x/2),v,w)
if(w<=i&&!C.c.bg(g,s.bv(6).gpE())){q.a0(d,new A.c(s.a,s.b))
g.push(s)}q.i()},
aYM(d,e,f,g,h){return this.UI(d,e,f,g,h,1/0)},
aYL(d,e,f,g){return this.UI(d,e,f,g,C.m,1/0)},
aZ(d){return d.b!==this.b||!d.d.k(0,this.d)||!d.e.k(0,this.e)}}
B.a1b.prototype={
i(){var x=this,w=x.aS$
if(w!=null)w.T(x.gdv())
x.aS$=null
x.aj()},
bE(){this.c1()
this.bV()
this.dw()}}
B.aWP.prototype={
axR(d,e,f){var x,w,v,u,t,s,r,q,p,o,n
for(x=this.a,w=x.length,v=this.d,u=this.e,t=0,s=0;s<x.length;x.length===w||(0,A.p)(x),++s){r=x[s]
q=r.a
p=D.v3.h(0,q)
if(p==null)p=432
q=C.ij.h(0,q)
q=512/(q==null?1.5:q)-80
o=r.y
n=o/Math.max(Math.abs(p),Math.abs(q))
p*=n
v.push(new A.y(p,q*n))
u.push(t+p/2)
t+=p*1.18+o*0.06}},
a13(d){var x,w,v=this,u=A.r6(v.a[d].y),t=u==null,s=t?null:u.c
if(s==null)s=0
t=t?null:B.bOI(u)
if(t==null)t=0
x=v.b
w=v.d[d]
return Math.min(x.a*0.52/(w.a+s*t),(x.b-v.c-40)/Math.max(w.b,s))},
ga1G(){var x,w=this,v=w.f
if(v===$){x=A.aIS(w.a.length,new B.aWQ(w),!0,y.i)
w.f!==$&&A.af()
w.f=x
v=x}return v},
gaZN(){var x,w,v,u=this,t=u.r
if(t===$){x=A.a([],y.u)
for(w=u.a,v=0;v<w.length;++v)x.push(B.aNO(u,v))
u.r!==$&&A.af()
u.r=x
t=x}return t}}
B.a88.prototype={
uo(d){var x,w,v,u,t,s=this.a,r=s.d[d],q=this.c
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
FG(d){var x=this.uo(d),w=!1
if(x.c>=0)if(x.a<=this.a.b.a)w=d===C.b.K(this.b)||x.gn0()>=1.5
return w},
gb2U(){var x,w,v,u=this,t=u.a.a.length,s=A.a([],y.t)
for(x=0;x<t;++x){if(u.FG(x)){w=u.uo(x)
w=!(Math.max(Math.abs(w.c-w.a),Math.abs(w.d-w.b))<9)}else w=!1
if(w)s.push(x)}w=A.cM(s)
if(w==null)w=C.b.K(u.b)
v=C.b.K(u.b)
w=Math.max(0,Math.min(A.et(w),v)-1)
s=A.ce(s)
return new A.j(w,Math.min(t-1,Math.max(A.et(s==null?v:s),v)+1))}}
B.Sl.prototype={
Z(){var x=null
return new B.ZL(A.lr(0,!1,x,x),A.d_(!0,"Cerrar la ficha",!0,!0,x,x,!1),A.d_(!0,"Anterior",!0,!0,x,x,!1),A.d_(!0,"Siguiente",!0,!0,x,x,!1))}}
B.ZL.prototype={
am(){this.aM()
$.a8.ok$.push(new B.bpk(this))},
aO(d){var x=this
x.aY(d)
if(d.c.a===x.a.c.a)return
x.w=!0
if(!x.f.gbG()&&!x.r.gbG())x.e.bs()},
i(){var x=this
x.d.i()
x.e.i()
x.f.i()
x.r.i()
x.aj()},
aZs(d,e){var x,w,v,u,t,s=e.b
A:{if(C.bs.k(0,s)){x=this.a.Q
break A}if(C.bt.k(0,s)){x=this.a.as
break A}x=null
break A}w=$.a8.aA$.d.c
v=w==null?null:w.e
w=$.em.c5$
w===$&&A.b()
u=!0
if(x!=null)if(e instanceof A.fQ){w=w.a
t=A.K(w).j("ax<2>")
if(!(new A.ax(w,t).v(0,C.e3)||new A.ax(w,t).v(0,C.es)))if(!(new A.ax(w,t).v(0,C.e2)||new A.ax(w,t).v(0,C.eq)))if(!(new A.ax(w,t).v(0,C.e4)||new A.ax(w,t).v(0,C.et)))w=v!=null&&A.hu(v,C.V)!=null
else w=u
else w=u
else w=u}else w=u
else w=u
if(w)return C.aD
x.$0()
return C.b0},
n(d){var x=this,w=null,v=x.a.c,u=A.bH6(v),t=A.wo(B.ceJ())
return A.al(w,w,w,A.f_(C.ab,!0,w,A.bo(A.cX(!1,!1,A.ff(A.FX(C.kh,A.bp(new B.bpj(x)),x.d),w,t),w,w,w,w,!1,w,w,w,x.gaZr(),w,!0),w,w,new B.aqT(u,w),C.K),C.y,C.E,0,w,w,w,w,w,C.da),!1,w,w,w,!1,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,v.d,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w,w)},
aZt(a1,a2){var x,w,v,u,t,s,r=this,q=null,p=y.w,o=A.N(a1,C.af,p).w.r,n=a2.a,m=Math.max(16,n*0.04),l=o.c,k=new A.P(m+o.a,0,m+l,0),j=n>=760,i=26+A.N(a1,C.af,p).w.r.b,h=Math.min(n-k.gea(),1240),g=n*0.05,f=(h-g)*0.4,e=r.a.c,d=a2.b,a0=new B.Q1(e,j?Math.min(f,d*0.62):Math.min(h*0.66,d*0.34),q)
d=k.CY(24,i)
x=y.p
e=A.be(A.aD(C.G,A.a([A.dt(A.cx(new A.a9(h,q,j?A.au(A.a([new A.a9(f,q,new B.aoT(i,a0,q),q),A.be(r.a7i(a1,a2,!0),1)],x),C.p,C.f,C.i,g,q):A.S(A.a([a0,r.a7i(a1,a2,!1)],x),C.C,q,C.f,C.i,14,C.k),q),q,q),C.q,r.d,C.a4,new A.aw(e.a,y.W),d,q,q,!1,C.a_),D.aCC],x),C.q,C.am,q),1)
d=k.CY(14+o.d,4)
w=A.an(a1,C.x)
w=w==null?q:w.gak()
n/=Math.max(1,(w==null?C.u:w).a3(10)/10)
v=n>=620||n<380
u=n>=380
n=A.a([],x)
t=r.a.Q
if(t!=null){w=v?C.vB:q
n.push(A.ms("Anterior",q,w,!1,r.f,t,q,u))}s=r.a.as
if(s!=null){w=v?D.NS:q
n.push(A.ms("Siguiente",w,q,!1,r.r,s,q,u))}w=r.a
n.push(A.be(new A.ba(C.ap,q,1,new B.ads(w.x,w.y,q),q),1))
n=A.S(A.a([e,A.hR(new A.Y(d,A.au(n,C.r,C.f,C.i,9,q),q),C.rr,!0)],x),C.r,q,C.f,C.i,0,C.k)
p=A.nT(A.N(a1,C.a0,p).w.a)
return A.aD(C.G,A.a([n,A.bh(q,A.bT(new B.bph(),q,"Cerrar",44,r.e,!1,r.a.y,22,C.aj,q),q,q,q,p+l,12+o.b,q)],x),C.q,C.am,q)},
a7i(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h={}
h.a=null
x=j.a
x.toString
h.a=x.c
w=A.B(d).ok
v=j.a
v.toString
u=v.c
t=A.B(d).ok.x.bS(15)
s=j.w
r=t.aV(C.H)
v=v.f===C.Z?A.aT(i,i,i,i,i,i,i,i,i,C.Qu,u.b):A.aT(i,i,i,i,i,i,i,i,i,i,u.e)
q=y.R
s=A.al(i,i,i,A.fl(A.aT(A.a([A.aT(A.a([D.aVv,v],q),i,i,i,i,i,i,i,i,D.aY8,i)],q),i,i,i,i,i,i,i,i,r,u.d),i,i,i,i,i,i,i,i),!0,i,i,i,!1,i,!1,i,i,i,i,i,i,i,i,i,i,i,i,i,i,s,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i)
r=A.al(i,i,i,A.bp(new B.bpc(h,w,e)),!1,i,i,i,!1,i,!1,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i)
q=A.an(d,C.x)
v=q==null?i:q.gak()
q=y.p
v=A.a([s,C.cf,r,C.bI,new A.ba(C.T,i,i,new A.bv(new A.a7(0,590*Math.max(1,(v==null?C.u:v).a3(10)/10),0,1/0),A.A(h.a.as,i,i,i,i,i,w.y.bS(17),i,i,i,i),i),i),C.mK,new A.RZ(h.a,i)],q)
p=j.a.d
r={}
r.a=null
r.a=p
s=h.a
v.push(new A.oO("Registros reales \xb7 OBIS",A.S(A.a([new A.jb(new B.bpd(r,h),new B.bpe(j),"Mapa OBIS",i,y.d),new A.jb(new B.bpf(r,h),new B.bpg(),"Estad\xedsticas OBIS",i,y.g)],q),C.r,i,C.f,C.i,0,C.k),new A.aw(s.c,y.a)))
v.push(C.mJ)
h=h.a
s=j.a
r=s.e
q=s.r
o=s.w
n=f?172:120
m=s.z
l=s.at
k=s.ax
v.push(B.bNw(r,n,q,x.f,s.ay,i,k,i,l,m,o,h))
return A.S(v,C.C,i,C.f,C.i,0,C.k)}}
B.aoT.prototype={
n(d){var x=A.hu(d,null).d
x.toString
return A.fY(x,new B.bpu(this,x),new A.cw(this.d,null))}}
B.aqT.prototype={
a0(d,e){var x=e.a,w=e.b,v=d.a
v.clipRect(A.b6(new A.i(0,0,0+x,0+w)),$.da()[1],!0)
v.translate(x*0.27,w*0.38)
d.hv(x*0.8,w*0.9)
$.n()
w=A.m()
x=this.b
w.saf(A.cy(C.j,1,A.a([x.b,x.a,C.E],y.O),C.h9,C.o,null,null,0))
d.lV(w)},
aZ(d){return!d.b.k(0,this.b)}}
B.ads.prototype={
n(d){return A.bp(new B.b1y(this))}}
var z=a.updateTypes(["q(+at,item(i,ko))","~()","j7(cV,hm)","h(h,w8)","d(ko,d)","~(cV{alignment:d?,alignmentPolicy:qF?,curve:jv?,duration:aP?})","~(ko,d{above!d,below!d})","d(d,+at,item(i,ko))","~(ih)","~(nk)","cV(o)","~(du)","Iy(h,d)","~(aP)","am<u2>()","j1(u2)","am<u1>()","j1(u1)"])
B.aXm.prototype={
$2(d,e){return d+e.c},
$S:z+3}
B.aXn.prototype={
$2(d,e){return Math.max(d,e.c)},
$S:z+3}
B.byA.prototype={
$1(d){return d.a},
$S:1169}
B.byB.prototype={
$2(d,e){return C.h.ba(d.b,e.b)},
$S:1170}
B.bAy.prototype={
$1(d){var x,w,v
for(x=this.a,w=this.b,v=y.y;x.length<=d;)x.push(A.bO(w,!1,!1,v))
return x[d]},
$S:1171}
B.bAw.prototype={
$4(d,e,f,g){var x,w,v,u,t,s,r
for(x=e+g,w=this.a,v=d+f,u=e;u<x;++u){t=w.$1(u)
A.f1(d,v,J.c1(t),null,null)
s=A.ah(t)
r=new A.ea(t,d,v,s.j("ea<1>"))
r.js(t,d,v,s.c)
if(r.v(0,!0))return!1}return!0},
$S:1172}
B.bAx.prototype={
$1(d){var x,w,v,u,t,s,r=this,q=r.b,p=Math.min(d.b,q),o=d.a
for(x=r.c,w=r.a;!J.ya(x.$1(w.a),!1);)++w.a
v=w.a
for(w=r.d,q-=p,u=0;!w.$4(u,v,p,o);)if(u<q)++u
else{t=v+1
v=t
u=0}for(q=v+o,w=u+p,s=v;s<q;++s)J.bYK(x.$1(s),u,w,!0)
return new A.i(u,v,w,q)},
$S:1173}
B.b1K.prototype={
$2(d,e){return Math.max(d,e.d)},
$S:1174}
B.b1M.prototype={
$1(d){return d.d>this.a},
$S:129}
B.b1L.prototype={
$1(d){return d.b<this.a},
$S:129}
B.aXp.prototype={
$2(d,e){var x=this,w=null,v=x.b?C.t:C.fd,u=x.a,t=B.bUx(u.c),s=A.cW(C.l.A(e?0.5:0.09),1)
return A.f8(A.bp(new B.aXo(u,x.c,e,x.d,x.e,x.f,x.r,x.w)),C.cb,w,w,C.O,new A.as(w,w,w,C.nb,w,t,C.A),v,new A.as(w,w,s,C.nb,w,w,C.A),w,w,w,w,w)},
$S:49}
B.aXo.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l=n.b,k=n.a,j=k.c,i=e.b,h=e.d
l=A.bh(m,new B.ap0(n.c,new A.q2(j,new A.y(i,Math.max(0,h-l-n.d)),0.06,m),m),m,m,m,m,l,m)
h=A.e8(0,D.a7n,m,0,0,h*0.4)
x=n.f
w=x.x
v=y.p
u=A.bh(m,A.au(A.a([A.be(k.e?new A.ba(C.T,m,m,new B.aoJ(k.d,m),m):C.a5,1),A.A(n.e,m,m,m,m,m,w.ef(D.a_T,13),m,m,m,m)],v),C.r,C.f,C.i,8,m),m,m,12,12,9,m)
k=k.d
t=k?22:14
s=k?22:14
r=k?20:12
q=j.d
if(k){k=A.N(d,C.a0,y.w).w
w=A.A(q,m,m,m,m,m,w.ef(C.aa,15),m,m,m,m)
x=x.e
x.toString
k=A.S(A.a([w,new A.jL(A.A(j.Q,m,3,C.b4,m,m,x.rd(C.b.q(k.a.a*0.025,25,32),1.1,-0.3),m,m,m,m),m)],v),C.p,m,C.f,C.i,5,C.k)}else{p=A.B(d).ok
o=p.f.dJ(17,1.15)
k=A.A(q,m,m,m,m,m,o.bS(A.mE(d,q,o,i-28)),m,m,m,m)
j=p.z
j.toString
k=A.S(A.a([k,A.A(n.r,m,2,C.b4,m,m,j.b5H(C.bl,13,n.w?C.c2:m,1.3),m,m,m,m)],v),C.p,m,C.f,C.i,3,C.k)}return A.aD(C.G,A.a([l,h,u,A.bh(r,k,m,m,t,s,m,m)],v),C.q,C.a3,m)},
$S:122}
B.bp1.prototype={
$2(d,e){var x=null,w=!this.a.c?x:A.cM(new A.ao(D.aoL,new B.bp0(d,this.b,e),y.bw)),v=w==null,u=v?6:9,t=A.b4(10),s=A.a([D.aRU],y.p)
if(!v)s.push(A.A(w,x,1,x,x,x,this.b,x,x,x,x))
return A.cA(x,A.au(s,C.r,C.f,C.J,5,x),C.y,x,new A.as(C.m,x,x,t,x,x,C.A),x,x,x,x,new A.P(6,2,u,2),x,x,x)},
$S:1175}
B.bp0.prototype={
$1(d){return C.b.bR(A.D1(this.a,d,this.b,null,null,1/0,null).a)+35<=this.c.b},
$S:34}
B.bpW.prototype={
$3(d,e,f){return A.fT(A.Tf(C.Q,f,1+0.07*e),new A.c(5*e,0))},
$S:419}
B.axR.prototype={
$4$above$below(d,e,f,g){var x,w,v,u,t,s=this,r=s.a
r.a=Math.max(r.a+f,C.c.bM(s.c,C.bk)+20)
x=s.e
w=s.d.$2(d,x)
v=s.b
u=s.f
t=r.a
v.b.push(new A.XW(new A.i(u,t,u+x,t+w),d))
v.c.push(new A.IX(e,r.a))
r.a=r.a+Math.max(g,w+30)},
$S:z+6}
B.axS.prototype={
$1(d){return d.d===this.a.a},
$S:205}
B.axU.prototype={
$1(d){var x,w,v,u=this,t=u.d,s=u.a.b,r=u.b,q=u.c
for(;;){if(!(r.length!==0&&C.c.ga6(r).a<=d))break
x=C.c.n9(r,0)
w=C.c.gX(s).b instanceof B.xf?0:180
v=t?96:66
q.$4$above$below(new B.zE(x),x.a,w,v)}},
$S:7}
B.axT.prototype={
$1(d){return d.b>this.a},
$S:1177}
B.b5c.prototype={
$1(d){var x,w,v,u,t,s=this.a
if(s.c==null)return
x=s.r
x===$&&A.b()
x=x.b
w=x.length
v=0
for(;v<x.length;x.length===w||(0,A.p)(x),++v){u=x[v]
t=u.b
if(t instanceof B.pB&&t.a.a===s.a.f)s.a4g(u.a)}},
$S:2}
B.b5k.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=A.Q(1/0,e.a,e.b),g=A.Q(1/0,e.c,e.d),f=A.an(d,C.x)
f=f==null?i:f.gak()
x=Math.max(1,(f==null?C.u:f).a3(10)/10)
f=y.w
w=A.nT(A.N(d,C.a0,f).w.a)
v=h/x<600
u=A.N(d,C.af,f).w.r.d
t=this.a
t.w=u+(v?60*Math.min(x,1.5):0)
s=A.B(d)
r=A.an(d,C.x)
r=r==null?i:r.gak()
if(r==null)r=C.u
q=new B.ar9(d,s.ok,r,A.N(d,C.a0,f).w.a.a)
r=t.a
s=r.d
r=r.e
p=v?w:w+186*x+10
o=t.r=B.c_j(s,r,h,w,h<600,p,q.gb2())
$.a8.ok$.push(new B.b5i(t))
n=new B.b3P(o)
p=t.d
f=A.bo(i,i,i,new B.aqP(o,new B.b5j(t),A.N(d,C.a0,f).w.a.gn0(),p),C.K)
r=t.a.c
s=t.aN9(o,n,q)
m=o.d
m===$&&A.b()
l=n.gjB()
k=o.c
j=y.p
j=A.a([new A.cw(f,i),new A.iL(A.E0(p,i,i,!1,A.a([new A.hG(r,i),s,new A.hG(new A.a9(i,u+Math.max(m-l,k[k.length-2].b+g/2-l),i,i),i)],j)),i)],j)
f=t.f
if(v)j.push(A.bh(u+10,new A.ba(C.ap,i,i,new B.VT(f,!0,i),i),i,i,w,w,i,i))
else j.push(A.bh(i,new B.VT(f,!1,i),i,i,i,w,g-u-176*x,i))
return A.aD(C.G,j,C.q,C.am,i)},
$S:122}
B.b5i.prototype={
$1(d){return this.a.a5X()},
$S:2}
B.b5j.prototype={
$0(){var x=this.a,w=x.gQJ()
x=x.d.gbc().at
x.toString
return w-x},
$S:36}
B.b5h.prototype={
$1(d){var x=C.c.hI(this.a.b,new B.b5f(d))
return x<0?null:x},
$S:420}
B.b5f.prototype={
$1(d){return B.bOW(d.b).k(0,this.a)},
$S:z+0}
B.b5g.prototype={
$2(d,e){return this.a.aN8(this.b.b[e],e,this.c)},
$S:156}
B.b5e.prototype={
$1(d){if(d)this.b.a4g(this.a.a)},
$S:4}
B.b5d.prototype={
$0(){return this.b.a.rL(this.a.a)},
$S:0}
B.b0k.prototype={
$2(d,e){return new A.Y(C.fY,A.bp(new B.b0j(this.a,this.b,e)),null)},
$S:65}
B.b0j.prototype={
$2(d,e){var x=null,w=this.c?1.08:1,v=A.N(d,C.z,y.w).w.ax?C.t:C.cm,u=this.a,t=u.b,s=this.b.d
return A.S(A.a([A.yj(C.Q,new A.q2(t,u.a,0.05,x),C.fW,v,w),C.bi,A.fl(s.anE(t,e.b),x,x,x,x,x,C.az,x,x),A.fl(s.akj(u.b),x,x,x,x,x,x,x,x)],y.p),C.r,x,C.f,C.i,0,C.k)},
$S:67}
B.b3Q.prototype={
$2(d,e){return Math.max(d,e.a.d)},
$S:z+7}
B.b3T.prototype={
$1(d){return d.a.d>this.a},
$S:z+0}
B.b3U.prototype={
$1(d){return d.b instanceof B.pB},
$S:z+0}
B.b3S.prototype={
$1(d){return d.a.b<this.a},
$S:z+0}
B.b3R.prototype={
$1(d){return d.b instanceof B.pB},
$S:z+0}
B.bah.prototype={
$3(d,e,f){var x=null,w=A.E6(e).c,v=this.a,u=this.b,t=this.c
return v.d?new A.jL(new A.Y(C.ti,A.dL(C.Q,A.au(A.a([A.A(A.c5(C.b.K(e))+" m",x,x,x,x,x,u,x,x,x,x),A.A(w,x,x,x,x,x,t,x,x,x,x)],y.p),C.fV,C.f,C.i,10,C.a9),C.aF),x),x):v.aM6(d,e,w,u,t)},
$S:397}
B.aCU.prototype={
$2(d,e){var x,w,v,u=this.a,t=u.aFC(d,e.b),s=y.p,r=A.a([],s)
for(x=u.e,w=0;w<3;++w){v=D.aor[w]
r.push(new B.aq6(v,x.v(0,v),new B.aCT(u,v),null))}return A.S(A.a([t,D.aB8,A.cK(C.S,r,C.aV,C.V,null,C.S,0,4)],s),C.C,null,C.f,C.J,0,C.k)},
$S:67}
B.aCT.prototype={
$0(){return this.a.r.$1(this.b)},
$S:0}
B.aCQ.prototype={
$1(d){return d+1},
$S:43}
B.aCR.prototype={
$0(){return 1},
$S:51}
B.aCS.prototype={
$0(){return this.a.f.$1(this.b)},
$S:0}
B.b8B.prototype={
$2(d,e){var x,w,v,u,t,s=null,r=this.a,q=r.r,p=q?D.a9X:D.aa4,o=r.f
if(o)x=C.H.A(0.15)
else x=C.l.A(e?0.08:0)
w=A.b4(14)
q=q?8:12
v=A.a([],y.p)
u=r.d
t=this.b
if(u!=null)v.push(new A.q2(u,t,0,s))
else v.push(A.tX(s,s,t))
t=this.c
v.push(A.be(A.A(r.c.c,s,s,s,s,s,t,s,s,s,s),1))
v.push(A.A(""+r.e,s,s,s,s,s,t.y4(o?C.H:C.at,C.aT),s,s,s,s))
return A.cA(s,A.au(v,C.r,C.f,C.i,q,s),C.y,D.Tf,new A.as(x,s,s,w,s,s,C.A),s,s,s,s,p,s,s,s)},
$S:63}
B.brX.prototype={
$2(d,e){var x=null,w=C.l.A(e?0.08:0),v=A.b4(14),u=this.a,t=u.d,s=t?C.H:x,r=A.b4(5),q=A.cW(t?C.H:C.at,1.5)
t=t?D.acj:x
return A.cA(x,A.au(A.a([A.cA(x,t,C.y,x,new A.as(s,x,q,r,x,x,C.A),x,16,x,x,x,x,x,16),new A.cs(1,C.aq,A.A(u.c.c,x,x,x,x,x,A.B(d).ok.x.bS(13.5),x,x,x,x),x)],y.p),C.r,C.f,C.J,10,x),C.y,C.dR,new A.as(w,x,x,v,x,x,C.A),x,x,x,x,C.hX,x,x,x)},
$S:63}
B.bf0.prototype={
$1(d){var x=this.a
if(x.c!=null)x.wX(!1)},
$S:2}
B.bf_.prototype={
$1(d){if(!d)this.a.wX(!1)},
$S:4}
B.beZ.prototype={
$1(d){return this.a.wX(!1)},
$S:41}
B.beY.prototype={
$2(d,e){var x,w,v,u=null,t=e.a
t=A.eM(e.b,new A.i(0,0,0+t.a,0+t.b))
x=this.a
w=x.a
v=w.c
w=w.e
return new A.j3(new B.bsd(t,this.b,this.c,u),A.SL(new B.a57(v,w.b,w.c,x.gaNA(),x.gaG9(),u),!1,u,!0,x.d,u,u,u,u,u),u)},
$S:1179}
B.beX.prototype={
$2(d,e){var x,w=this,v=null,u=A.bQ(e?704643071:352321535),t=A.b4(22),s=A.cW(C.c0,1),r=w.b,q=A.a([new A.cs(1,C.aq,A.A(w.a.a.e.b.c,v,1,C.b4,v,v,r,v,v,v,v),v)],y.p),p=w.c
if(p>0){x=A.b4(10)
q.push(A.cA(v,A.A(""+p,v,v,v,v,v,r.Xt(C.E,12,C.cn,1.6666666666666667),C.az,v,v,v),C.y,D.T2,new A.as(C.H,v,v,x,v,v,C.A),v,v,v,v,D.a9Y,v,v,v))}r=w.d?0.5:0
q.push(A.bCG(D.acm,A.N(d,C.z,y.w).w.ax?C.t:C.ab,r))
return A.cA(v,A.au(q,C.r,C.f,C.J,8,v),C.y,C.dR,new A.as(u,v,s,t,v,v,C.A),v,v,v,v,D.a9o,v,v,v)},
$S:63}
B.bf9.prototype={
$0(){return this.a.Q=null},
$S:0}
B.bf6.prototype={
$1(d){var x=this.a
if(x.c!=null)x.aGm()},
$S:2}
B.bf8.prototype={
$1(d){return d.a===this.a},
$S:50}
B.bfb.prototype={
$1(d){var x=this.b.a
x.toString
return x.Es(this.a.a.ajM(d))},
$S:258}
B.bf7.prototype={
$2(d,e){var x,w=null,v=this.a,u=A.a([new A.hG(this.b,w)],y.p),t=this.c
if(t.length===0)u.push(new A.hG(new B.aiF(v.gaBx(),w),w))
else{x=A.nT(A.N(d,C.a0,y.w).w.a)
u.push(new A.oW(new A.P(x,0,x,0),v.azP(t,e.b),w))}u.push(new A.hG(new A.a9(w,24+A.N(d,C.af,y.w).w.r.d,w,w),w))
return new A.iL(A.E0(v.f,w,w,!1,u),w)},
$S:421}
B.bf2.prototype={
$1(d){return d.a===A.cM(this.a)},
$S:50}
B.bf3.prototype={
$1(d){return d.a!==A.cM(this.a)},
$S:50}
B.bf5.prototype={
$1(d){var x=C.c.hI(this.a,new B.bf1(d))
return x<0?null:x},
$S:420}
B.bf1.prototype={
$1(d){return new A.aw(d.a,y.W).k(0,this.a)},
$S:50}
B.bf4.prototype={
$2(d,e){var x=this,w=x.c,v=w[e],u=C.c.v(x.d,v.a),t=x.a
w=t.b.ad(w[e].a)
return x.b.b_C(v,e,u,t.a,w)},
$S:156}
B.bfa.prototype={
$0(){return this.a.aaK(this.b)},
$S:0}
B.bgo.prototype={
$2(d,e){var x=null,w=this.a.x
w.toString
return A.cx(new A.Y(C.fg,A.A("Quitar filtros",x,x,x,x,x,w.b5F(C.H,e?C.eD:x,C.H,15),x,x,x,x),x),1,1)},
$S:125}
B.bfY.prototype={
$0(){return this.a.abg(this.b)},
$S:0}
B.bfZ.prototype={
$0(){return this.a.abg(this.b)},
$S:0}
B.bg_.prototype={
$0(){var x=this.a,w=x.d
if(w!=null)w.i()
x.d=this.b},
$S:0}
B.aLX.prototype={
$2(d,e){return this.a.aB1(d,e.b)},
$S:37}
B.aLW.prototype={
$2(d,e){var x=this.a,w=x.d[d]
return new B.Iy(w,e,this.b<600,x.e.$1(w.a),new B.aLV(x,d),null)},
$S:z+12}
B.aLV.prototype={
$0(){var x=this.a
return x.f.$1(x.d[this.b])},
$S:0}
B.bgb.prototype={
$2(d,e){var x=this,w=null,v=x.b,u=x.a,t=u.e,s=t?10:14,r=u.c,q=B.bUx(r),p=A.b4(24),o=A.cW(C.l.A(e?0.5:0.09),1),n=x.c,m=x.d
t=t?C.b.q(m*0.22,120,190):C.b.q(m*0.32,180,280)
return A.cA(w,A.S(A.a([new A.q2(r,new A.y(n,t),0.04,w),C.bh,new A.jL(new A.eJ(new B.bga(u,x.e,n),w),w),C.bY,A.A(r.Q,w,w,w,w,w,x.f.z.ef(C.ck,15),w,w,w,w),C.Q2,C.d4,new B.ahX(e,w)],y.p),C.p,w,C.f,C.i,0,C.k),C.y,w,new A.as(w,w,o,p,w,q,C.A),w,w,w,w,new A.P(v,s,v,v),w,w,w)},
$S:63}
B.bga.prototype={
$1(d){var x=null,w=this.a.c.d,v=this.b
return A.A(w,x,x,x,x,x,v.bS(A.mE(d,w,v,this.c)),x,x,x,x)},
$S:1181}
B.bjg.prototype={
$1(d){var x=this.a
if(x.c!=null)x.P(new B.bjf(x,this.b))},
$S:2}
B.bjf.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.bje.prototype={
$4(d,e,f,g){var x=f==null
if(!x)this.a.acA(!0)
x=x?0:1
return A.fZ(e,C.O,A.N(d,C.z,y.w).w.ax?C.t:C.cm,null,x)},
$S:422}
B.bjd.prototype={
$3(d,e,f){this.a.acA(!1)
return C.a5},
$S:71}
B.bAh.prototype={
$2(d,e){return C.b.ba(d.b,e.b)},
$S:1183}
B.aWq.prototype={
$2(d,e){var x,w,v,u=A.an(d,C.x)
u=u==null?null:u.gak()
x=this.b
w=this.c
v=y.p
return e.b-this.a.f-18<200*Math.max(1,(u==null?C.u:u).a3(10)/10)?A.S(A.a([x,w],v),C.p,null,C.f,C.i,18,C.k):A.au(A.a([x,A.be(w,1)],v),C.r,C.f,C.i,18,null)},
$S:109}
B.aWp.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p=A.a([],y.p)
for(x=this.b.e,w=A.d0(x,0,A.eR(3,"count",y.S),A.ah(x).c),v=w.$ti,w=new A.b0(w,w.gI(0),v.j("b0<aA.E>")),u=this.c,t=e.b,s=this.a,v=v.j("aA.E");w.p();){r=w.d
if(r==null)r=v.a(r)
q=r.b
p.push(new A.Bk(q,"Ver en el atlas: "+q,new B.aWo(s,r),!1,!1,u.bS(A.mE(d,q,u,t)),null))}if(x.length>3)p.push(new B.BF("\u2026",u,null))
return A.cK(C.S,p,C.bZ,C.V,null,C.S,0,18)},
$S:410}
B.aWo.prototype={
$0(){return this.a.a.$1(this.b.a)},
$S:0}
B.aWn.prototype={
$1(d){return d.b},
$S:1184}
B.aWu.prototype={
$2(d,e){var x=this.a
return x.aYm(this.b,x.c[d],e)},
$S:409}
B.aWt.prototype={
$0(){return this.a.d.$1(this.b)},
$S:0}
B.aWs.prototype={
$2(d,e){var x=null,w=C.l.A(e?0.13:0.05),v=A.b4(14),u=this.a
return A.cA(x,A.S(A.a([new A.a9(x,54,A.cx(new A.GG(u,new A.y((this.b-20)*0.88,48),x),x,x),x),A.A(u.d,x,x,x,x,x,A.B(d).ok.x.dJ(13,1.25),x,x,x,x)],y.p),C.C,x,C.f,C.i,6,C.k),C.y,x,new A.as(w,x,x,v,x,x,C.A),x,x,x,x,D.a8T,x,x,x)},
$S:63}
B.aWv.prototype={
$0(){var x=A.es(this.a.a,0,null)
if(x.ghV()==="https")b.G.window.open(x.m(0),"_blank","noopener,noreferrer")
return null},
$S:0}
B.bon.prototype={
$1(d){return d.a===this.a},
$S:50}
B.boh.prototype={
$1(d){return Math.abs(Math.log(d.y/this.a.y))},
$S:162}
B.bom.prototype={
$0(){var x=this.a
return x.e=C.b.q(this.b,0,x.a.d.length-1)},
$S:0}
B.boq.prototype={
$0(){},
$S:0}
B.boo.prototype={
$1(d){var x,w,v,u={}
u.a=null
x=this.a.y
x.toString
w=B.aNO(x,d).gb2U()
v=w.a
u.a=v
return A.bDN(w.b-v+1,new B.bop(u),y.S)},
$S:1185}
B.bop.prototype={
$1(d){return this.a.a+d},
$S:43}
B.bou.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=y.w,m=A.nT(A.N(d,C.a0,n).w.a),l=e.b,k=e.d-A.N(d,C.af,n).w.r.d,j=A.an(d,C.x)
j=j==null?o:j.gak()
x=(j==null?C.u:j).a3(10)/10
w=l<600?C.b.q(k-185-180*x,180,420):C.b.q(k-120-110*x,230,560)
v=l-2*m
u=new A.y(v,w)
l=A.an(d,C.x)
l=l==null?o:l.gak()
t=15+19*((l==null?C.u:l).a3(10)/10)
l=this.a
j=l.y
if(J.k(j==null?o:j.b,u)){j=l.y
j=(j==null?o:j.c)!==t}else j=!0
if(j){j=l.a.d
s=new B.aWP(j,u,t,A.a([],y.cY),A.a([],y.n))
s.axR(j,u,t)
l.y=s}l.z=l.abo()
n=A.N(d,C.af,n).w
j=l.a.c
s=A.wo(l.gaZ_())
r=y.p
q=A.a([l.aZ5()],r)
if(l.a.d.length>1)C.c.H(q,A.a([C.cf,l.aYX()],r))
q.push(C.e9)
p=A.an(d,C.x)
p=p==null?o:p.gak()
q.push(l.aZ6(v>=560*((p==null?C.u:p).a3(10)/10)))
return new A.iL(A.dt(A.S(A.a([j,A.ff(A.cX(!1,o,new A.Y(new A.P(m,0,m,0),A.S(q,C.C,o,C.f,C.i,0,C.k),o),o,o,o,l.x,!1,o,o,o,l.gaYY(),o,o),o,s)],r),C.C,o,C.f,C.i,0,C.k),C.q,o,C.a4,o,new A.P(0,0,0,16+n.r.d),o,o,!1,C.a_),o)},
$S:421}
B.bos.prototype={
$1(d){var x=this.a,w=x.e,v=d.e
v.toString
return x.xt(w-v/90)},
$S:9}
B.bor.prototype={
$1(d){var x=this.a
return x.xt(C.b.h1(x.e))},
$S:22}
B.boi.prototype={
$0(){var x=this.a
return x.xt(C.b.h1(x.e)-1)},
$S:0}
B.boj.prototype={
$1(d){return this.a.xt(C.b.h1(d))},
$S:7}
B.bok.prototype={
$1(d){var x=this.a.a.d[C.b.K(d)],w=x.y
w=A.r6(w)==null?"menos de 0,1 mm":A.bGY(w)
return x.d+", "+w},
$S:23}
B.bol.prototype={
$0(){var x=this.a
return x.xt(C.b.h1(x.e)+1)},
$S:0}
B.bot.prototype={
$0(){return this.a.a.rL(this.b)},
$S:0}
B.bps.prototype={
$2(d,e){var x=null,w=A.bQ(e&&!this.a.e?788529151:352321535),v=this.a
return A.jP(new A.bd(new A.as(w,x,x,x,x,x,C.bF),C.Y,A.cx(new A.Gj(v.d,new A.e9(C.dP,C.m.A(v.e?0.4:1),20,1.5,0,x),x),x,x),x),44)},
$S:57}
B.bof.prototype={
$0(){var x,w,v=this,u=v.c,t=v.d,s=v.e,r=0+(u+t+26),q=new A.i(0,0,r,0+s),p=v.f
$.n()
p.dF(q,A.m())
x=A.m()
w=v.r
x.saf(D.Dn.eG(new A.i(0,0,0+w.a,0+w.b)))
p.b7(q,x)
x=A.m()
x.a=C.hG
x.saf(A.bs(C.j,new A.c(r,0),D.alz,F.uD,C.o,null))
p.b7(q,x)
p.a.restore()
x=v.a
t=u+t/2
x.a.eY(p,new A.c(t,s),v.w)
v.b.aYL(p,B.c5b(x.a),t,v.x)},
$S:0}
B.bAF.prototype={
$1(d){return d.y>=1.7},
$S:50}
B.aWQ.prototype={
$1(d){var x,w,v,u,t,s,r,q
for(x=this.a,w=x.gaZN(),v=w.length,u=0,t=0;t<w.length;w.length===v||(0,A.p)(w),++t){s=w[t]
if(s.FG(d)){r=s.c
r===$&&A.b()
u=Math.max(u,r)}}q=x.a[d]
return C.h.q(C.b.bR(512*q.y/B.c7T(q).gn0()*u/64)*64,64,512)},
$S:48}
B.bpk.prototype={
$1(d){var x=this.a
if(x.c!=null)x.e.bs()},
$S:2}
B.bpj.prototype={
$2(d,e){return this.a.aZt(d,new A.y(A.Q(1/0,e.a,e.b),A.Q(1/0,e.c,e.d)))},
$S:37}
B.bph.prototype={
$2(d,e){var x=null,w=e?D.Xj:C.nA
return new A.bd(new A.as(w,x,A.cW(C.kY,1),x,x,x,C.bF),C.Y,D.VG,x)},
$S:72}
B.bpc.prototype={
$2(d,e){var x,w=null,v=this.b.e
v.toString
x=v.dJ(C.b.q(this.c.a*0.038,30,50),1.1)
v=this.a.a.Q
return A.A(v,w,w,w,w,w,x.bS(A.mE(d,v,x,e.b)),w,w,w,w)},
$S:76}
B.bpd.prototype={
$0(){return B.byy(this.a.a,this.b.a.c)},
$S:z+14}
B.bpe.prototype={
$1(d){var x,w,v,u,t,s=null,r=A.a([],y.p),q=this.a.a.r
if(q!=null){x=d.c.length!==0
w=q}else{w=s
x=!1}if(x){x=A.a([],y.X)
for(v=d.c,u=v.length,t=0;t<u;++t)x.push(v[t].b)
r.push(new B.Fs(x,w,168,s))}r.push(new A.eC("Celdas con registros",""+d.c.length,s))
r.push(D.aZY)
return A.S(r,C.r,s,C.f,C.i,0,C.k)},
$S:z+15}
B.bpf.prototype={
$0(){return B.byz(this.a.a,this.b.a.c)},
$S:z+16}
B.bpg.prototype={
$1(d){var x,w,v,u,t=null,s=y.p,r=A.a([new A.eC("Registros hist\xf3ricos",""+d.b,t)],s),q=d.r,p=q.length
if(p!==0){x=A.a([],s)
for(w=0;w<p;++w){v=q[w]
u=v.a
x.push(new A.eC(""+u+"\u2013"+(u+9),""+v.b,t))}r.push(new A.oO("Por d\xe9cada",A.S(x,C.r,t,C.f,C.i,0,C.k),t))}q=d.w
p=q.length
if(p!==0){s=A.a([],s)
for(w=0;w<p;++w){v=q[w]
s.push(new A.eC("Intervalo desde "+A.x(v.a)+" m",""+v.b,t))}r.push(new A.oO("Por profundidad",A.S(s,C.r,t,C.f,C.i,0,C.k),t))}return A.S(r,C.r,t,C.f,C.i,0,C.k)},
$S:z+17}
B.bpu.prototype={
$2(d,e){var x=this.b.at
return A.fT(e,new A.c(0,x!=null?Math.max(0,x-this.a.c):0))},
$S:74}
B.b1y.prototype={
$2(d,e){var x,w=null,v=this.a,u=v.c,t=A.aT(w,w,w,w,w,w,w,w,w,A.bNv(d,!1),u),s=A.an(d,C.x)
s=s==null?w:s.gak()
x=A.dk(w,w,w,w,t,C.ae,C.X,w,s==null?C.u:s,C.ak)
x.cU()
t=x.b.c
x.i()
t=t<=e.b-36?w:"Volver"
return A.ms(u,w,w,!1,w,v.d,t,!0)},
$S:1186};(function aliases(){var x=B.a0p.prototype
x.aw8=x.am
x.aw7=x.i
x=B.a1b.prototype
x.ax7=x.i})();(function installTearOffs(){var x=a._static_2,w=a._instance_0u,v=a._instance_2u,u=a._instance_1u,t=a.installInstanceTearOff,s=a.installStaticTearOff
x(B,"clZ","c_k",4)
var r
w(r=B.V2.prototype,"ghr","cW",1)
w(r,"gaCT","a5X",1)
v(B.ar9.prototype,"gb2","b9b",4)
w(r=B.WG.prototype,"gaNF","aNG",1)
u(r,"gaNA","aNB",8)
u(r,"gaG9","aGa",9)
v(r,"gaND","aNE",2)
u(r=B.WH.prototype,"gSP","SQ",10)
u(r,"gSR","aaK",11)
w(r,"gaBx","aBy",1)
u(r=B.ZG.prototype,"gaZ3","aZ4",13)
v(r,"gaYY","aYZ",2)
t(r,"gaZ_",0,1,null,["$5$alignment$alignmentPolicy$curve$duration","$1","$2$alignmentPolicy","$4$alignment$curve$duration"],["Jh","aZ0","aZ1","aZ2"],5,0,0)
s(B,"ceJ",1,null,["$5$alignment$alignmentPolicy$curve$duration","$1","$2$alignmentPolicy","$4$alignment$curve$duration"],["bpi",function(d){var q=null
return B.bpi(d,q,q,q,q)},function(d,e){return B.bpi(d,null,e,null,null)},function(d,e,f,g){return B.bpi(d,e,null,f,g)}],5,0)
v(B.ZL.prototype,"gaZr","aZs",2)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inherit,u=a.inheritMany
v(B.amc,E.ab1)
v(B.aQ5,B.amc)
v(B.a95,A.Cl)
u(A.a0,[B.ab5,B.aX4,B.aX3,B.w8,B.u2,B.u1,B.ko,B.axQ,B.ar9,B.aEA,B.aWP,B.a88])
v(B.GJ,A.iU)
v(B.QV,A.qA)
v(B.a3m,A.bk)
v(B.Se,A.qN)
v(B.nk,A.xo)
u(A.rO,[B.aXm,B.aXn,B.byB,B.b1K,B.aXp,B.aXo,B.bp1,B.b5k,B.b5g,B.b0k,B.b0j,B.b3Q,B.aCU,B.b8B,B.brX,B.beY,B.beX,B.bf7,B.bf4,B.bgo,B.aLX,B.aLW,B.bgb,B.bAh,B.aWq,B.aWp,B.aWu,B.aWs,B.bou,B.bps,B.bpj,B.bph,B.bpc,B.bpu,B.b1y])
u(A.l1,[B.byA,B.bAy,B.bAw,B.bAx,B.b1M,B.b1L,B.bp0,B.bpW,B.axR,B.axS,B.axU,B.axT,B.b5c,B.b5i,B.b5h,B.b5f,B.b5e,B.b3T,B.b3U,B.b3S,B.b3R,B.bah,B.aCQ,B.bf0,B.bf_,B.beZ,B.bf6,B.bf8,B.bfb,B.bf2,B.bf3,B.bf5,B.bf1,B.bga,B.bjg,B.bje,B.bjd,B.aWn,B.bon,B.boh,B.boo,B.bop,B.bos,B.bor,B.boj,B.bok,B.bAF,B.aWQ,B.bpk,B.bpe,B.bpg])
u(B.aX3,[B.av6,B.b3O])
u(B.aX4,[B.b1J,B.b3P])
u(A.v,[B.abg,B.aoJ,B.ap0,B.are,B.ai0,B.acZ,B.VT,B.a57,B.ag6,B.aq6,B.aiF,B.a7s,B.Iy,B.ahX,B.W5,B.BF,B.aaI,B.aaK,B.aaL,B.aaJ,B.ZW,B.aoT,B.ads])
u(B.ko,[B.xf,B.zE,B.pB])
u(A.W,[B.Mc,B.OK,B.ON,B.Fs,B.Q1,B.S4,B.VF,B.Sl])
u(A.a1,[B.a0p,B.WG,B.WH,B.aih,B.ajU,B.a1b,B.ag9,B.ZL])
v(B.V2,B.a0p)
u(A.rN,[B.b5j,B.b5d,B.aCT,B.aCR,B.aCS,B.bf9,B.bfa,B.bfY,B.bfZ,B.bg_,B.aLV,B.bjf,B.aWo,B.aWt,B.aWv,B.bom,B.boq,B.boi,B.bol,B.bot,B.bof,B.bpd,B.bpf])
u(A.vk,[B.af0,B.aqP,B.aog,B.aqT])
v(B.bsd,A.aaP)
v(B.ZG,B.a1b)
v(B.bhO,A.a5h)
x(B.amc,E.a2C)
w(B.a0p,A.h9)
w(B.a1b,A.dN)})()
A.a_y(b.typeUniverse,JSON.parse('{"a95":{"R":[],"b3":["R"],"O":[],"aF":[]},"GJ":{"iU":[],"u0":[],"h1":["R"],"or":[],"el":[]},"QV":{"qA":[],"cY":[],"aI":["R","iU"],"O":[],"aF":[],"aI.1":"iU","aI.0":"R"},"a3m":{"bk":[],"aE":[],"e":[]},"Se":{"qN":[],"aE":[],"e":[]},"abg":{"v":[],"e":[]},"aoJ":{"v":[],"e":[]},"ap0":{"v":[],"e":[]},"xf":{"ko":[]},"zE":{"ko":[]},"pB":{"ko":[]},"Mc":{"W":[],"e":[]},"V2":{"a1":["Mc"]},"are":{"v":[],"e":[]},"ai0":{"v":[],"e":[]},"af0":{"a_":[]},"acZ":{"v":[],"e":[]},"aqP":{"a_":[]},"VT":{"v":[],"e":[]},"a57":{"v":[],"e":[]},"ag6":{"v":[],"e":[]},"aq6":{"v":[],"e":[]},"OK":{"W":[],"e":[]},"WG":{"a1":["OK"]},"ON":{"W":[],"e":[]},"WH":{"a1":["ON"]},"aiF":{"v":[],"e":[]},"Fs":{"W":[],"e":[]},"aih":{"a1":["Fs"]},"Iy":{"v":[],"e":[]},"a7s":{"v":[],"e":[]},"ahX":{"v":[],"e":[]},"Q1":{"W":[],"e":[]},"ajU":{"a1":["Q1"]},"W5":{"v":[],"e":[]},"BF":{"v":[],"e":[]},"aaI":{"v":[],"e":[]},"aaK":{"v":[],"e":[]},"aaL":{"v":[],"e":[]},"aaJ":{"v":[],"e":[]},"S4":{"W":[],"e":[]},"VF":{"W":[],"e":[]},"ZG":{"a1":["S4"]},"ZW":{"v":[],"e":[]},"ag9":{"a1":["VF"]},"aog":{"a_":[]},"Sl":{"W":[],"e":[]},"ZL":{"a1":["Sl"]},"aoT":{"v":[],"e":[]},"aqT":{"a_":[]},"ads":{"v":[],"e":[]}}'))
var y=(function rtii(){var x=A.ad
return{V:x("cV"),O:x("r<f>"),J:x("r<cV>"),R:x("r<fP>"),H:x("r<qf>"),k:x("r<M<q>>"),I:x("r<w8>"),u:x("r<a88>"),v:x("r<df>"),Q:x("r<+at,item(i,ko)>"),m:x("r<+(du,d)>"),L:x("r<+(o,o)>"),M:x("r<+depth,y(d,d)>"),A:x("r<+fromM,records(d,h)>"),Y:x("r<+decade,records(h,h)>"),_:x("r<+h,w(h,h)>"),B:x("r<+records,sssPsu(h,d)>"),F:x("r<+records,sstC(h,d)>"),c:x("r<+records,year(h,h)>"),X:x("r<+east,north,south,west(d,d,d,d)>"),T:x("r<i>"),r:x("r<ds>"),e:x("r<wT>"),cY:x("r<y>"),cS:x("r<du>"),s:x("r<o>"),p:x("r<e>"),n:x("r<d>"),t:x("r<h>"),z:x("bi<a1<W>>"),j:x("M<@>"),P:x("bq<o,@>"),f:x("bq<@,@>"),w:x("ky"),E:x("w8"),g:x("jb<u1>"),d:x("jb<u2>"),c8:x("+(du,d)"),ar:x("+fromM,records(d,h)"),aK:x("+decade,records(h,h)"),al:x("+records,sssPsu(h,d)"),cR:x("+records,sstC(h,d)"),a9:x("+records,year(h,h)"),x:x("R"),cz:x("cY"),q:x("jQ"),l:x("GJ"),aO:x("B2"),D:x("iU"),U:x("du"),b:x("u1"),Z:x("u2"),a0:x("nk"),N:x("o"),be:x("aN<d>"),bX:x("fG"),h:x("aw<kp>"),aS:x("aw<+(kv,ih)>"),o:x("aw<+(o,d)>"),W:x("aw<o>"),a:x("aw<h>"),aJ:x("fH<d>"),G:x("aZ<d>"),bw:x("ao<o>"),y:x("q"),i:x("d"),bJ:x("@"),S:x("h"),d0:x("DK?"),C:x("ih?"),aL:x("M<@>?"),cM:x("a0?"),K:x("fG?"),b9:x("~")}})();(function constants(){var x=a.makeConstList
D.T2=new A.a7(20,1/0,20,1/0)
D.Tf=new A.a7(0,1/0,54,1/0)
D.a2j=new A.f(1,0.0392156862745098,0.37254901960784315,0.5254901960784314,C.d)
D.Wy=new A.f(1,0.011764705882352941,0.12549019607843137,0.24705882352941178,C.d)
D.asv=x([D.a2j,C.rF,D.Wy],y.O)
D.Dn=new A.cB(C.a6,C.ac,C.o,D.asv,F.uD,null)
D.TA=new A.as(null,null,null,C.kL,null,D.Dn,C.A)
D.UV=new B.aQ5()
D.aRV=new A.e9(C.ht,C.l,20,1.5,0,null)
D.VG=new A.hA(C.Q,1,1,D.aRV,null)
D.Xj=new A.f(1,0.10588235294117647,0.1450980392156863,0.18823529411764706,C.d)
D.Z8=new A.f(0.9803921568627451,0.0392156862745098,0.06666666666666667,0.11764705882352941,C.d)
D.a_T=new A.f(0.788235294117647,1,1,1,C.d)
D.A9=new A.f(1,0.8352941176470589,0.9019607843137255,0.9333333333333333,C.d)
D.a30=new A.f(0.25882352941176473,1,1,1,C.d)
D.al5=new A.cB(C.a6,C.ac,C.o,G.Ed,C.Em,null)
D.Tp=new A.as(null,null,null,null,null,D.al5,C.A)
D.a7n=new A.bd(D.Tp,C.Y,null,null)
D.W4=new A.f(1,0.01568627450980392,0.08627450980392157,0.22745098039215686,C.d)
D.Tz=new A.as(D.W4,null,null,null,null,null,C.bF)
D.a7o=new A.bd(D.Tz,C.Y,null,null)
D.a8O=new A.P(0,9,0,0)
D.a8T=new A.P(10,8,10,10)
D.a90=new A.P(14,12,14,12)
D.a9o=new A.P(18,6,14,6)
D.a9v=new A.P(20,13,20,13)
D.a9I=new A.P(24,60,24,60)
D.a9X=new A.P(4,6,8,6)
D.a9Y=new A.P(5,0,5,0)
D.aa4=new A.P(8,6,12,6)
D.ab7=new A.bW("Estad\xedsticas OBIS no v\xe1lidas",null,null)
D.abB=new A.bW("Malla OBIS sin FeatureCollection v\xe1lida",null,null)
D.ac7=new A.dn(63030,"MaterialIcons",!1)
D.acj=new A.fO(D.ac7,13,C.E,null,null,null)
D.acm=new A.fO(C.ol,20,C.m,null,null,null)
D.a5m=new A.f(0.8784313725490196,0,0,0,C.d)
D.alz=x([C.U,D.a5m,C.ah],y.O)
D.aUe=new B.nk("Dan luz",0,"luz")
D.aUd=new B.nk("Amenazadas",1,"amenazada")
D.aUf=new B.nk("De m\xe1s de 4 metros",2,"grande")
D.aor=x([D.aUe,D.aUd,D.aUf],A.ad("r<nk>"))
D.aoL=x(["M\xedralo por dentro, capa a capa","M\xedralo por dentro"],y.s)
D.a5E=new A.f(0.6666666666666666,0,0,0,C.d)
D.TE=new A.eI(0,C.b9,D.a5E,G.JC,60)
D.arn=x([D.TE],A.ad("r<eI>"))
D.atj=x([C.ez,C.eV],A.ad("r<qF>"))
D.aRJ=new A.ds(G.zN,C.j,14)
D.atE=x([D.aRJ],y.r)
D.alo=x([0,1],y.t)
D.alq=x([0,2,1],y.t)
D.alr=x([0,2,1,3],y.t)
D.aut=x([D.alo,D.alq,D.alr],A.ad("r<M<h>>"))
D.aRx=new A.ds(C.E,C.dM,8)
D.oQ=x([D.aRx],y.r)
D.ayc={caballito:0,carabela:1,gallina:2,isopodo:3,lophelia:4,maerl:5,magnapinna:6,melena:7,noctiluca:8,pinguino:9,regadera:10,sargazo:11,sifonoforo:12,thalassia:13,umbellula:14,yeti:15}
D.v3=new A.bH(D.ayc,[327,236,399,268,360,289,187,375,338,357,165,415,243,381,174,365],A.ad("bH<o,d>"))
D.a7N=new A.Ea(1,null,null,C.c0,null)
D.aB8=new A.Y(C.tg,D.a7N,null)
D.arR=x([C.nx,C.rr],y.O)
D.al8=new A.cB(C.a6,C.ac,C.o,D.arR,null,null)
D.Tk=new A.as(null,null,null,null,null,D.al8,C.A)
D.a7p=new A.bd(D.Tk,C.Y,null,null)
D.acC=new A.mX(!0,D.a7p,null)
D.aCC=new A.fS(0,null,0,0,null,24,D.acC,null)
D.NS=new A.j(C.dP,0)
D.aGN=new A.j(C.mz,0)
D.aHq=new A.j(C.dP,1)
D.aPI=new E.a9O(20)
D.aPK=new E.Re(12,0,0)
D.P4=new A.d6(C.by,0,A.ad("d6<h>"))
D.aRS=new A.e9(C.pL,C.E,20,1.5,0,null)
D.aRU=new A.e9(C.pL,C.E,15,1.9,0,null)
D.aTi=new A.y(38,28)
D.aTn=new A.y(52,36)
D.aVv=new A.d1(" \xb7 ",null,null,C.as,null,null,null,null,null,null,null)
D.aY8=new A.L(!0,C.bl,null,null,null,null,null,C.aT,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aZY=new A.cc("Son lugares de observaci\xf3n, no una estimaci\xf3n de abundancia.",null,null,null,null,null,null,null,null,null,null,null,null)
D.b1R=new B.af0(null)
D.b28=new B.W5("D\xf3nde vive",null)
D.b29=new B.W5("Viven a una profundidad parecida",null)})()};
(a=>{a["xkpibtG0WduIAG27HsPs114M4ps="]=a.current})($__dart_deferred_initializers__);