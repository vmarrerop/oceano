((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,F,B={aOV:function aOV(){},alp:function alp(){},a8p:function a8p(d,e,f,g,h){var _=this
_.cw=null
_.eg=$
_.J=d
_.ab=null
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
_.dx=$},aas:function aas(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},aVO:function aVO(){},aVN:function aVN(){},Gp:function Gp(d,e,f){var _=this
_.b=_.w=null
_.c=!1
_.yd$=d
_.d_$=e
_.aL$=f
_.a=null},Qq:function Qq(d,e,f,g,h,i,j){var _=this
_.aw=d
_.y1=e
_.y2=f
_.cS$=g
_.ao$=h
_.cW$=i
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
_.dx=$},a2I:function a2I(d,e){this.c=d
this.a=e},RE:function RE(d,e,f){this.f=d
this.d=e
this.a=f},aaB:function aaB(d){this.a=d},nj:function nj(d,e,f){this.c=d
this.a=e
this.b=f},
c1K(d,e,f,g){var x=A.j4(e,y.E)
C.c.eG(e,0,new B.aW5())
C.c.eG(e,0,new B.aW6())
return new B.tY(x)},
c1J(d){var x,w,v,u,t,s,r,q=y.S,p=A.J(q,q)
for(q=d.length,x=0;x<d.length;d.length===q||(0,A.p)(d),++x){w=d[x]
v=C.h.b7(w.b,10)*10
u=p.h(0,v)
if(u==null)u=0
p.u(0,v,u+w.a)}q=p.$ti.j("bc<1>")
t=A.a4(new A.bc(p,q),q.j("T.E"))
C.c.jg(t)
q=A.a([],y.Y)
for(u=t.length,x=0;x<t.length;t.length===u||(0,A.p)(t),++x){s=t[x]
r=p.h(0,s)
r.toString
q.push(new A.ajS(s,r))}return q},
bwx(d,e){var x=0,w=A.D(y.Z),v,u,t,s,r,q,p,o,n,m
var $async$bwx=A.E(function(f,g){if(f===1)return A.A(g,w)
for(;;)switch(x){case 0:o=C.h.t(3,1,6)
if(e<=0)A.V(A.iC(e,"aphiaId","Debe ser positivo"))
n=C.aK
m=C.ak
x=3
return A.t(A.eh(d,A.hr("https","api.obis.org","/v3/occurrence/grid/"+C.h.t(o,1,6),A.aS(["taxonid",""+e],y.N,y.bJ)),C.bl,4194304,C.jb),$async$bwx)
case 3:u=n.dO(m.dv(g.a),null)
t=y.P
if(!t.b(u)||!y.j.b(u.h(0,"features")))throw A.u(D.abf)
s=A.a([],y.I)
for(r=J.a1(y.j.a(u.h(0,"features")));r.p();){q=r.gC()
if(!t.b(q))continue
p=B.c71(q)
if(p!=null)s.push(p)}t=Date.now()
v=B.c1K(e,s,new A.bk(t,0,!1).ce(),o)
x=1
break
case 1:return A.B(v,w)}})
return A.C($async$bwx,w)},
bwy(f1,f2){var x=0,w=A.D(y.b),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0
var $async$bwy=A.E(function(f4,f5){if(f4===1)return A.A(f5,w)
for(;;)switch(x){case 0:if(f2<=0)throw A.u(A.iC(f2,"aphiaId","Debe ser positivo"))
c2=y.N
c3=A.aS(["taxonid",""+f2],c2,c2)
c4=A.hr("https","api.obis.org","/v3/statistics",c3)
c5=A.hr("https","api.obis.org","/v3/statistics/years",c3)
c6=A.hr("https","api.obis.org","/v3/statistics/env",c3)
u=null
t=null
c2=y.bX
c7=y.K
x=3
return A.t(A.bBy(new A.a8(A.eh(f1,c4,C.bl,65536,C.cR).cd(new B.bwz(),c2),B.arZ(f1,c5,262144),B.arZ(f1,c6,262144)),c2,c7,c7),$async$bwy)
case 3:c8=f5
c9=c8.a
u=c8.b
t=c8.c
d0=C.aK.dO(C.ak.dv(c9),null)
c2=y.P
if(!c2.b(d0)||typeof d0.h(0,"records")!="number")throw A.u(D.aaM)
d1=C.b.dn(A.c8(d0.h(0,"records")))
c7=A.bsm(d0.h(0,"datasets"))
if(c7!=null)C.b.dn(c7)
d2=d0.h(0,"yearrange")
c7=y.j
d3=null
d4=!1
d5=null
d6=!1
if(c7.b(d2)){d7=J.aT(d2)
if(d7.gI(d2)===2){d8=d7.h(d2,0)
d4=typeof d8=="number"
if(d4){A.c8(d8)
d3=d7.h(d2,1)
d6=typeof d3=="number"
d5=d8}}}if(d6){d9=A.c8(d4?d3:J.bL(d2,1))
if(isFinite(d5)&&isFinite(d9)){J.ai(d5)
C.b.dn(d9)}}s=A.a([],y.c)
if(u!=null)try{r=C.aK.dO(C.ak.dv(u),null)
if(c7.b(r)){for(d6=J.a1(r),d7=y.f;d6.p();){q=d6.gC()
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
e1=e2}k=A.c8(e1)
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
e0=e3}j=A.c8(e0)
e0=isFinite(k)&&isFinite(j)&&j>=0}}}}}if(e0){e0=J.ai(k)
J.e_(s,new A.akl(J.ai(j),e0))}}J.at5(s,new B.bwA())}}catch(f3){}i=A.a([],y.A)
h=A.a([],y.F)
g=A.a([],y.B)
if(t!=null)try{f=C.aK.dO(C.ak.dv(t),null)
if(c2.b(f)){if(c7.b(f.h(0,"depth")))for(c2=J.a1(c7.a(f.h(0,"depth"))),d6=y.f;c2.p();){e=c2.gC()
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
e0=e5}a4=A.c8(e0)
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
d7=e6}a5=A.c8(d7)
d7=isFinite(a4)&&isFinite(a5)&&a5>=0}}}}}if(d7)J.e_(i,new A.ajY(a4,J.ai(a5)))}if(c7.b(f.h(0,"sst")))for(c2=J.a1(c7.a(f.h(0,"sst"))),d6=y.f;c2.p();){a6=c2.gC()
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
e0=e7}b2=A.c8(e0)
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
d7=e8}b3=A.c8(d7)
d7=isFinite(b2)&&isFinite(b3)&&b3>=0}}}}}if(d7){d7=b2
J.e_(h,new A.akk(J.ai(b3),d7))}}if(c7.b(f.h(0,"sss")))for(c2=J.a1(c7.a(f.h(0,"sss"))),c7=y.f;c2.p();){b4=c2.gC()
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
d7=e9}c0=A.c8(d7)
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
d6=f0}c1=A.c8(d6)
d6=isFinite(c0)&&isFinite(c1)&&c1>=0}}}}}if(d6){d6=c0
J.e_(g,new A.akj(J.ai(c1),d6))}}}}catch(f3){}c2=s
c7=Date.now()
new A.bk(c7,0,!1).ce()
A.j4(c2,y.a9)
c2=A.j4(B.c1J(c2),y.aK)
c7=A.j4(i,y.ar)
A.j4(h,y.cR)
A.j4(g,y.al)
v=new B.tX(d1,c2,c7)
x=1
break
case 1:return A.B(v,w)}})
return A.C($async$bwy,w)},
arZ(d,e,f){return B.c8_(d,e,f)},
c8_(d,e,f){var x=0,w=A.D(y.K),v,u=2,t=[],s,r,q,p,o
var $async$arZ=A.E(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:u=4
s=null
x=7
return A.t(A.eh(d,e,C.bl,f,C.cR),$async$arZ)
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
case 6:case 1:return A.B(v,w)
case 2:return A.A(t.at(-1),w)}})
return A.C($async$arZ,w)},
c71(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=d.h(0,"properties"),h=d.h(0,"geometry"),g=y.P
if(!g.b(i)||!g.b(h))return j
x=i.h(0,"n")
if(typeof x!="number"||!isFinite(x)||x<=0)return j
w=h.h(0,"coordinates")
if(J.k(h.h(0,"type"),"Polygon")&&y.j.b(w)&&J.hJ(w))v=y.aL.a(J.mE(w))
else{g=!1
if(J.k(h.h(0,"type"),"Point"))if(y.j.b(w)){g=J.aT(w)
g=g.gI(w)>=2&&typeof g.h(w,0)=="number"&&typeof g.h(w,1)=="number"}if(g){g=J.aT(w)
u=A.c8(g.h(w,0))
t=A.c8(g.h(w,1))
if(!isFinite(u)||!isFinite(t)||t<-90||t>90)return j
s=u>=-180&&u<180?u:C.b.F(u+180,360)-180
return new B.w5(new A.Cb([s,t,t,s]),C.b.dn(x))}v=j}if(v==null||J.c_(v)<3)return j
for(g=J.a1(v),r=y.j,q=1/0,p=-1/0,o=1/0,n=-1/0;g.p();){m=g.gC()
if(r.b(m)){l=J.aT(m)
l=l.gI(m)<2||typeof l.h(m,0)!="number"||typeof l.h(m,1)!="number"}else l=!0
if(l)continue
l=J.aT(m)
u=A.c8(l.h(m,0))
t=A.c8(l.h(m,1))
if(!isFinite(u)||!isFinite(t))continue
if(t<q)q=t
if(t>p)p=t
if(u<o)o=u
if(u>n)n=u}if(!isFinite(q)||!isFinite(o)||q<-90||p>90)return j
g=o+n
if(n-o>180)C.b.F((g+360)/2+180,360)
else{k=g/2
if(!(k>=-180&&k<180))C.b.F(k+180,360)}return new B.w5(new A.Cb([n,p,q,o]),C.b.dn(x))},
w5:function w5(d,e){this.b=d
this.c=e},
tY:function tY(d){this.c=d},
aW5:function aW5(){},
aW6:function aW6(){},
tX:function tX(d,e,f){this.b=d
this.r=e
this.w=f},
bwz:function bwz(){},
bwA:function bwA(){},
cbd(d,e){var x,w={},v=new B.byu(A.a([],y.k),e),u=w.a=0,t=new B.byt(w,e,v,new B.bys(v)),s=A.a([],y.T)
for(x=d.length;u<d.length;d.length===x||(0,A.p)(d),++u)s.push(t.$1(d[u]))
return s},
bSf(d){var x=d.x
return new A.cC(C.a8,C.a7,C.m,A.a([A.uR(x*0.45),A.uR(x*1.5)],y.O),null,null)},
byu:function byu(d,e){this.a=d
this.b=e},
bys:function bys(d){this.a=d},
byt:function byt(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aud:function aud(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
b0s:function b0s(d){this.a=d},
b0t:function b0t(){},
b0v:function b0v(d){this.a=d},
b0u:function b0u(d){this.a=d},
aaD:function aaD(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aW8:function aW8(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
aW7:function aW7(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
anS:function anS(d,e){this.c=d
this.a=e},
bnc:function bnc(d,e){this.a=d
this.b=e},
bnb:function bnb(d,e,f){this.a=d
this.b=e
this.c=f},
ao8:function ao8(d,e,f){this.c=d
this.d=e
this.a=f},
bo3:function bo3(){},
bY0(d,e,f,g,h,i,j){var x=new B.awW(A.a([],y.Q),A.a([],y.M))
x.awx(d,e,f,g,h,i,j,{})
return x},
bY1(d,e){A:{break A}return 78},
kj:function kj(){},
xa:function xa(d){this.a=d},
zy:function zy(d){this.a=d},
pv:function pv(d,e){this.a=d
this.b=e},
awW:function awW(d,e){var _=this
_.a=$
_.b=d
_.c=e
_.d=$},
awX:function awX(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
awY:function awY(d){this.a=d},
ax_:function ax_(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
awZ:function awZ(d){this.a=d},
bMN(d){var x
A:{if(d instanceof B.xa){x=new A.ax(d.a,y.h)
break A}if(d instanceof B.zy){x=new A.ax(d.a.b,y.W)
break A}if(d instanceof B.pv){x=new A.ax(d.a.a,y.W)
break A}x=null}return x},
LU:function LU(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
Ut:function Ut(d,e,f){var _=this
_.d=d
_.e=e
_.f=f
_.r=$
_.w=0
_.c=_.a=null},
b3X:function b3X(d){this.a=d},
b44:function b44(d){this.a=d},
b42:function b42(d){this.a=d},
b43:function b43(d){this.a=d},
b41:function b41(d){this.a=d},
b4_:function b4_(d){this.a=d},
b40:function b40(d,e,f){this.a=d
this.b=e
this.c=f},
b3Z:function b3Z(d,e){this.a=d
this.b=e},
b3Y:function b3Y(d,e){this.a=d
this.b=e},
aqg:function aqg(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aql:function aql(d,e,f){this.c=d
this.d=e
this.a=f},
ahi:function ahi(d,e,f){this.c=d
this.d=e
this.a=f},
aem:function aem(d){this.a=d},
acl:function acl(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
b_3:function b_3(d,e){this.a=d
this.b=e},
b_2:function b_2(d,e,f){this.a=d
this.b=e
this.c=f},
b2z:function b2z(d){this.a=d
this.b=$},
b2A:function b2A(){},
b2D:function b2D(d){this.a=d},
b2E:function b2E(){},
b2C:function b2C(d){this.a=d},
b2B:function b2B(){},
b2y:function b2y(d){this.a=d},
apX:function apX(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.e=$
_.a=g},
Vi:function Vi(d,e,f){this.c=d
this.d=e
this.a=f},
b8Q:function b8Q(d,e,f){this.a=d
this.b=e
this.c=f},
a_L:function a_L(){},
a4t:function a4t(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aBZ:function aBZ(d){this.a=d},
aBY:function aBY(d,e){this.a=d
this.b=e},
aBV:function aBV(){},
aBW:function aBW(){},
aBX:function aBX(d,e){this.a=d
this.b=e},
afr:function afr(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
b7f:function b7f(d,e,f){this.a=d
this.b=e
this.c=f},
ape:function ape(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bq4:function bq4(d){this.a=d},
Oo:function Oo(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
W6:function W6(d){this.d=d
this.c=this.a=null},
bdt:function bdt(d){this.a=d},
bds:function bds(d){this.a=d},
bdr:function bdr(d){this.a=d},
bdq:function bdq(d,e,f){this.a=d
this.b=e
this.c=f},
bdp:function bdp(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bql:function bql(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
Or:function Or(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
W7:function W7(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=null
_.Q=_.z=$
_.c=_.a=null},
bdC:function bdC(d){this.a=d},
bdz:function bdz(d){this.a=d},
bdB:function bdB(d){this.a=d},
bdE:function bdE(d,e){this.a=d
this.b=e},
bdA:function bdA(d,e,f){this.a=d
this.b=e
this.c=f},
bdv:function bdv(d){this.a=d},
bdw:function bdw(d){this.a=d},
bdy:function bdy(d){this.a=d},
bdu:function bdu(d){this.a=d},
bdx:function bdx(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bdD:function bdD(d,e){this.a=d
this.b=e},
ahV:function ahV(d,e){this.c=d
this.a=e},
beR:function beR(d){this.a=d},
F8:function F8(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ahx:function ahx(){var _=this
_.c=_.a=_.f=_.e=_.d=null},
beq:function beq(d,e){this.a=d
this.b=e},
ber:function ber(d,e){this.a=d
this.b=e},
bes:function bes(d,e){this.a=d
this.b=e},
aDG:function aDG(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.d=$
_.e=null
_.f=0
_.y=_.x=_.w=_.r=$},
a6M:function a6M(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aKN:function aKN(d){this.a=d},
aKM:function aKM(d,e){this.a=d
this.b=e},
aKL:function aKL(d,e){this.a=d
this.b=e},
Ie:function Ie(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
beE:function beE(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
beD:function beD(d,e,f){this.a=d
this.b=e
this.c=f},
ahe:function ahe(d,e){this.c=d
this.a=e},
PA:function PA(d,e,f){this.c=d
this.d=e
this.a=f},
aj9:function aj9(){this.c=this.a=this.d=null},
bhI:function bhI(d,e){this.a=d
this.b=e},
bhH:function bhH(d,e){this.a=d
this.b=e},
bhG:function bhG(d){this.a=d},
bhF:function bhF(d){this.a=d},
cb2(d,e){var x,w,v,u=A.jr(d.x),t=A.a([],y.m)
for(x=J.a1(e),w=d.a;x.p();){v=x.gC()
if(v.a!==w)t.push(new A.j(v,Math.abs(A.jr(v.x)-u)))}x=y.c8
A.nR(t,new B.byf(),x)
w=A.a([],y.cS)
for(t=A.d2(t,0,A.eP(4,"count",y.S),x),x=t.$ti,t=new A.ba(t,t.gI(0),x.j("ba<aC.E>")),x=x.j("aC.E");t.p();){v=t.d
w.push((v==null?x.a(v):v).a)}return w},
bLp(d,e,f,g,h,i,j,k,l,m,n,o){return new B.aa3(o,d,g,f,n,e,m,k,i,l,j,h,null)},
byf:function byf(){},
Vv:function Vv(d,e){this.c=d
this.a=e},
Bz:function Bz(d,e,f){this.c=d
this.d=e
this.a=f},
aa2:function aa2(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
aVa:function aVa(d,e,f){this.a=d
this.b=e
this.c=f},
aV9:function aV9(d,e,f){this.a=d
this.b=e
this.c=f},
aV8:function aV8(d,e){this.a=d
this.b=e},
aV7:function aV7(){},
aa4:function aa4(d,e,f){this.c=d
this.d=e
this.a=f},
aVe:function aVe(d,e){this.a=d
this.b=e},
aVd:function aVd(d,e){this.a=d
this.b=e},
aVc:function aVc(d,e){this.a=d
this.b=e},
aa5:function aa5(d,e,f){this.c=d
this.d=e
this.a=f},
aVf:function aVf(d){this.a=d},
aa3:function aa3(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
c4a(d,e,f,g){var x
if(f===1)return g.$0()
$.n()
x=A.m()
x.r=A.rK(0,0,0,f).gl()
d.dB(new A.i(0,0,0+e.a,0+e.b),x)
g.$0()
d.a.restore()},
Rx:function Rx(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
Z3:function Z3(d,e,f,g,h,i,j){var _=this
_.d=d
_.e=0
_.f=$
_.r=e
_.w=f
_.x=g
_.y=null
_.z=h
_.cM$=i
_.aX$=j
_.c=_.a=null},
bmy:function bmy(d){this.a=d},
bms:function bms(d){this.a=d},
bmx:function bmx(d,e){this.a=d
this.b=e},
bmB:function bmB(){},
bmz:function bmz(d){this.a=d},
bmA:function bmA(d){this.a=d},
bmF:function bmF(d){this.a=d},
bmD:function bmD(d){this.a=d},
bmC:function bmC(d){this.a=d},
bmt:function bmt(d){this.a=d},
bmu:function bmu(d){this.a=d},
bmv:function bmv(d){this.a=d},
bmw:function bmw(d){this.a=d},
bmE:function bmE(d,e){this.a=d
this.b=e},
Zj:function Zj(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bnB:function bnB(d){this.a=d},
V4:function V4(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
afu:function afu(){var _=this
_.e=_.d=$
_.c=_.a=null},
bgf:function bgf(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
anp:function anp(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
bmq:function bmq(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
a0v:function a0v(){},
c5w(d){var x=D.uQ.h(0,d.a)
if(x==null)x=432
return new A.y(x,512/A.bzw(d)-80)},
c2T(d){var x
switch(d.a){case 0:x="1 \u20ac"
break
case 1:x="18 cm"
break
case 2:x="1,75 m"
break
default:x=null}return x},
bMz(d){var x
switch(d.a){case 0:x=1.05
break
case 1:x=0.84
break
case 2:x=0.34
break
default:x=null}return x},
cbg(d){var x=C.c.hE(d,new B.byB())
return x<0?d.length-1:x},
aMF(d,e){var x,w,v,u,t,s=new B.a7s(d,e),r=C.b.aQ(e),q=d.a,p=Math.min(r+1,q.length-1),o=e-r,n=d.a0w(r),m=Math.log(n/d.a0w(p))
s.c=n*Math.exp(-m*o)
x=Math.abs(m)<0.000001?o:(Math.exp(m*o)-1)/(Math.exp(m)-1)
w=d.e
v=w[r]
s.d=v+(w[p]-v)*x
u=A.r_(q[r].y)
t=A.r_(q[p].y)
s.e=A.r_(q[C.b.K(e)].y)
s.f=u==t?1:Math.abs(2*o-1)
return s},
byB:function byB(){},
aVy:function aVy(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.r=_.f=$},
aVz:function aVz(d){this.a=d},
a7s:function a7s(d,e){var _=this
_.a=d
_.b=e
_.f=_.e=_.d=_.c=$},
bnr(d,e,f,g,h){var x,w
d.bA()
x=d.e
w=x==null?null:x.gaa()
if(w instanceof A.O){x=w.gD()
w.l9(new A.i(0,0,0+x.a,0+x.b).by(28))}},
RL:function RL(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r){var _=this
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
Z8:function Z8(d,e,f,g){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=!1
_.c=_.a=null},
bnt:function bnt(d){this.a=d},
bns:function bns(d){this.a=d},
bnq:function bnq(){},
bnl:function bnl(d,e,f){this.a=d
this.b=e
this.c=f},
bnm:function bnm(d,e){this.a=d
this.b=e},
bnn:function bnn(d){this.a=d},
bno:function bno(d,e){this.a=d
this.b=e},
bnp:function bnp(){},
ao_:function ao_(d,e,f){this.c=d
this.d=e
this.a=f},
bnC:function bnC(d,e){this.a=d
this.b=e},
aq_:function aq_(d,e){this.b=d
this.a=e},
acP:function acP(d,e,f){this.c=d
this.d=e
this.a=f},
b0h:function b0h(d){this.a=d},
caM(d,e,f,g,h,i,j){return new B.Or(i,d,j,h,f,e,g,null)},
cc8(d,e,f,g,h,i,j,k,l,m,n,o,p,q){return new B.RL(q,f,d,h,g,p,e,i,o,m,k,n,l,j,null)},
cc7(d,e,f,g,h,i,j,k,l,m,n){return B.bLp(d,120,e,f,g,h,i,j,k,l,m,n)}},D,G
J=c[1]
A=c[0]
C=c[2]
E=c[8]
F=c[13]
B=a.updateHolder(c[4],B)
D=c[12]
G=c[10]
B.aOV.prototype={
anm(d,e,f,g,a0,a1,a2,a3,a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=a3.a
h.toString
if(h<=0)return
$.n()
x=A.m()
h=new A.fz(a3.e,a3.b).av(f.gl())
h.toString
x.r=h.gl()
w=A.m()
h=new A.fz(a3.r,a3.c).av(f.gl())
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
q=this.Fa(g,a0,e,a1,a3)
v=q.b
p=a5.a
o=q.d
n=new A.i(q.a,v,p,o)
if(!n.gag(0))d.gbZ().b5(n,r)
m=new A.i(p,v,q.c,o)
if(!m.gag(0))d.gbZ().b5(m,t)
if(a2!=null){switch(h){case 0:l=a2.a<p
break
case 1:l=a2.a>p
break
default:l=i}k=l}else k=!1
if(k){j=A.m()
l=new A.fz(a3.f,a3.d).av(f.gl())
l.toString
j.r=l.gl()
switch(h){case 0:h=new A.i(a2.a,v,p,o)
break
case 1:h=new A.i(p,v,a2.a,o)
break
default:h=i}if(!h.gag(0))d.gbZ().b5(h,j)}}}
B.alp.prototype={}
B.a8p.prototype={
gwo(){var x=this.gD()
return new A.i(0,0,0+x.a,0+x.b)},
cX(d,e){var x,w
this.lp()
x=this.ab
w=x.gan()
if(new A.c((e.a-w.a)/(x.c-x.a),(e.b-w.b)/(x.d-x.b)).gmG()>0.25)return!1
return this.lb(d,e)},
a1(d,e){var x,w,v,u=this,t=null,s=u.G$
if(s!=null)if(u.aK!==C.x){u.lp()
s=u.cx
s===$&&A.b()
x=u.ab
if(!x.k(0,u.cw)){u.cw=x
w=new A.aa($.n().r,C.n,t,t,A.a([],y.v))
v=u.cw
v.toString
w.q(new A.ea(v))
u.eg=w}w=u.eg
w===$&&A.b()
v=u.ch
v.sb3(d.N0(s,e,x,w,A.hV.prototype.gfa.call(u),u.aK,y.d0.a(v.a)))}else{d.dU(s,e)
u.ch.sb3(t)}else u.ch.sb3(t)}}
B.aas.prototype={
apA(d){var x=this.c
return d.xB(this.d,x,x)},
m(d){var x=this
return"SliverGridGeometry("+C.c.aD(A.a(["scrollOffset: "+A.x(x.a),"crossAxisOffset: "+A.x(x.b),"mainAxisExtent: "+A.x(x.c),"crossAxisExtent: "+A.x(x.d)],y.s),", ")+")"}}
B.aVO.prototype={}
B.aVN.prototype={}
B.Gp.prototype={
m(d){return"crossAxisOffset="+A.x(this.w)+"; "+this.atL(0)}}
B.Qq.prototype={
f0(d){if(!(d.b instanceof B.Gp))d.b=new B.Gp(!1,null,null)},
saq0(d){var x=this
if(x.aw===d)return
if(A.U(d)!==A.U(x.aw)||d.hu(x.aw))x.ai()
x.aw=d},
xI(d){var x=d.b
x.toString
x=y.l.a(x).w
x.toString
return x},
bN(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8=y.q.a(A.N.prototype.ga8.call(a6)),a9=a6.y1
a9.R8=!1
x=a8.d
w=x+a8.z
v=w+a8.Q
u=a6.aw.O_(a8)
t=u.a06(w)
s=isFinite(v)?u.a04(v):a7
if(a6.ao$!=null){r=a6.aiw(t)
a6.uk(r,s!=null?a6.aix(s):0)}else a6.uk(0,0)
q=u.F6(t)
if(a6.ao$==null)if(!a6.VN(t,q.a)){p=u.Wz(a9.gxH())
a6.dy=A.k6(a7,!1,a7,a7,p,0,0,0,p,a7)
a9.uv()
return}o=q.a
n=o+q.c
m=a6.ao$
m.toString
m=m.b
m.toString
l=y.D
m=l.a(m).b
m.toString
k=m-1
m=y.l
j=a7
for(;k>=t;--k){i=u.F6(k)
h=i.c
g=a6.alx(a8.xB(i.d,h,h))
f=g.b
f.toString
m.a(f)
e=i.a
f.a=e
f.w=i.b
if(j==null)j=g
n=Math.max(n,e+h)}if(j==null){h=a6.ao$
h.toString
h.hc(q.apA(a8))
j=a6.ao$
h=j.b
h.toString
m.a(h)
h.a=o
h.w=q.b}h=j.b
h.toString
h=l.a(h).b
h.toString
k=h+1
h=A.G(a6).j("aA.1")
f=s!=null
for(;;){if(!(!f||k<=s)){d=!1
break}i=u.F6(k)
e=i.c
a0=a8.xB(i.d,e,e)
a1=j.b
a1.toString
g=h.a(a1).aL$
if(g!=null){a1=g.b
a1.toString
a1=l.a(a1).b
a1.toString
a1=a1!==k}else a1=!0
if(a1){g=a6.alv(a0,j)
if(g==null){d=!0
break}}else g.hc(a0)
a1=g.b
a1.toString
m.a(a1)
a2=i.a
a1.a=a2
a1.w=i.b
n=Math.max(n,a2+e);++k
j=g}m=a6.cW$
m.toString
m=m.b
m.toString
m=l.a(m).b
m.toString
a3=d?n:a9.XE(a8,t,m,o,n)
a4=a6.uf(a8,Math.min(x,o),n)
a5=a6.xF(a8,o,n)
a6.dy=A.k6(a5,a3>a4||x>0||a8.f!==0,a7,a7,a3,0,a4,0,a3,a7)
if(a3===n)a9.R8=!0
a9.uv()}}
B.a2I.prototype={
aU(d){var x=new B.a8p(null,C.cg,null,new A.bd(),A.aD())
x.aT()
x.sbc(null)
return x},
b6(d,e){e.sr2(null)
e.sp9(C.cg)},
xY(d){d.sr2(null)}}
B.RE.prototype={
aU(d){var x=new B.Qq(this.f,y.aO.a(d),A.J(y.S,y.x),0,null,null,A.aD())
x.aT()
return x},
b6(d,e){e.saq0(this.f)},
XD(d,e,f,g,h){var x
this.atM(d,e,f,g,h)
x=this.f.O_(d).Wz(this.d.gy8())
return x}}
B.aaB.prototype={
n(d){return A.bf(C.a4,1)}}
B.nj.prototype={
S(){return"SpeciesTrait."+this.b},
kc(d){var x
switch(this.a){case 0:x=d.z
break
case 1:x=C.vX.v(0,d.at)
break
case 2:x=d.y>4
break
default:x=null}return x}}
B.w5.prototype={}
B.tY.prototype={}
B.tX.prototype={}
B.aud.prototype={
anU(d,e){var x=this,w=x.e[d],v=w.a,u=w.b,t=x.d,s=(e+t)/x.b,r=x.c+t,q=v*s,p=u*r
return new A.i(q,p,q+((w.c-v)*s-t),p+((w.d-u)*r-t))},
O_(d){var x,w,v,u=A.a([],y.T)
for(x=this.e,w=d.w,v=0;v<x.length;++v)u.push(this.anU(v,w))
return new B.b0s(u)},
hu(d){var x=this
return d.b!==x.b||d.c!==x.c||d.d!==x.d||!A.d3(d.a,x.a)}}
B.b0s.prototype={
Wz(d){var x=this.a
return A.d2(x,0,A.eP(d,"count",y.S),A.ah(x).c).eG(0,0,new B.b0t())},
F6(d){var x=this.a[d],w=x.b,v=x.a
return new B.aas(w,v,x.d-w,x.c-v)},
a06(d){var x=this.a,w=C.c.hE(x,new B.b0v(d))
return w<0?x.length-1:w},
a04(d){return Math.max(0,C.c.v9(this.a,new B.b0u(d)))}}
B.aaD.prototype={
n(d){var x,w,v,u,t,s,r,q,p=this,o=A.R(d,C.B,y.w).w,n=A.ap(d,C.w)
n=n==null?null:n.gam()
n=(n==null?C.u:n).a4(10)
x=A.K(d)
w=p.f===C.X&&!p.d
v=p.c
u=w?v.b:v.Q
t=A.c4(C.b.K(v.x))+" m"
s=p.d
r=s?34:18
s=s?124:90
q=p.e?". M\xedralo por dentro, capa a capa":""
return A.ca(new B.aW8(p,o.ax,r,s*(n/10),t,x.ok,u,w),null,v.d+", a unos "+t+". "+u+q,44,p.r,!1,p.w,18,C.an,null)}}
B.anS.prototype={
n(d){return A.by(new B.bnc(this,A.K(d).ok.x.f4(C.dO,12.5,1.4)))}}
B.ao8.prototype={
n(d){var x=null,w=this.c?1:0,v=A.R(d,C.B,y.w).w.ax?C.t:C.ch
return A.hZ(new B.bo3(),new A.cv(this.d,x),C.fR,v,x,x,new A.aM(x,w,y.be),y.i)}}
B.kj.prototype={}
B.xa.prototype={}
B.zy.prototype={}
B.pv.prototype={}
B.awW.prototype={
awx(a8,a9,b0,b1,b2,b3,b4,b5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=b0-b1-b3
if(a7>820)x=4
else x=a7>560?3:2
a6.a!==$&&A.aR()
a6.a=x
w=a7/x
v=D.au7[x-2]
u=A.bM(x,0,!1,y.i)
b5.a=24
t=new B.awX(b5,a6,u,b4,a7,b1)
s=A.a([],y.H)
if(a8.length>24)for(r=J.a1(a9);r.p();){q=r.gC()
p=q.a
if(p>=C.c.ga6(a8).x&&p<=C.c.gX(a8).x&&!C.c.bf(C.uo,new B.awY(q)))s.push(q)}o=new B.ax_(a6,s,t,b2)
for(s=a8.length,r=w-10,q=r-8,p=a6.b,n=a6.c,m=w-14,l=null,k=0,j=0;j<a8.length;a8.length===s||(0,A.p)(a8),++j,k=d){i=a8[j]
h=i.x
g=A.DW(h)
if(g!==l){f=g.d
o.$1(f)
e=l==null?0:190
t.$4$above$below(new B.xa(g),f,e,128)
l=g
k=0}o.$1(h)
d=k+1
a0=v[C.h.F(k,x)]
a1=Math.max(76,Math.min(m,118+46*Math.log(i.y/0.3)/2.302585092994046))
f=C.ii.h(0,i.a)
a2=432/(512/(f==null?1.5:f)-80)
a3=Math.min(118,a1/a2)
f=a3+24
a4=new B.pv(i,new A.y(Math.min(a1,a3*a2)+24,f))
a5=b5.a=Math.max(b5.a,u[a0])
e=b1+w*a0
f=a5+(8+f+6+b4.$2(a4,q))
p.push(new A.Xk(new A.i(e,a5,e+r,f),a4))
n.push(new A.ID(h,b5.a+75))
u[a0]=f+4
b5.a=b5.a+208/x}x=Math.max(b5.a,C.c.bM(u,C.bi))+240
a6.d!==$&&A.aR()
a6.d=x
n.push(new A.ID(C.c.gX(a8).x,x))},
b4R(d){var x,w,v=this.c,u=C.c.hE(v,new B.awZ(d))
if(u<0)return C.c.gX(v).a
if(u===0)return C.c.ga6(v).a
x=v[u-1]
w=v[u]
v=x.b
v=A.at(x.a,w.a,(d-v)/(w.b-v))
v.toString
return v}}
B.LU.prototype={
Z(){return new B.Ut(A.kB(0,!0,null,null),new A.bg(null,y.z),new A.b_(0,$.aj(),y.G))},
E0(d){return this.r.$1(d)},
rD(d){return this.w.$1(d)}}
B.Ut.prototype={
ap(){var x=this
x.avj()
x.d.a_(x.gaBY())
x.a3I()},
aP(d){this.aZ(d)
if(d.f!=this.a.f)this.a3I()},
i(){this.d.i()
var x=this.f
x.W$=$.aj()
x.L$=0
this.avi()},
d4(){},
gQs(){var x=$.a9.aw$.x.h(0,this.e).gaa()
x.toString
y.cz.a(x)
return y.q.a(A.N.prototype.ga8.call(x)).e},
a5f(){var x,w,v,u,t=this
if(t.c==null)return
x=C.c.gba(t.d.f)
w=x.at
w.toString
v=x.ax
v.toString
u=t.r
u===$&&A.b()
t.f.sl(C.b.h1(u.b4R(w+v/2-t.gQs())))},
a3I(){if(this.a.f==null)return
$.a9.ok$.push(new B.b3X(this))},
a3H(d){var x,w,v=C.c.gba(this.d.f),u=d.l5(0,this.gQs()),t=v.ax
t.toString
x=t-this.w
t=v.at
t.toString
if(u.b>=t-1&&u.d<=t+x+1)return
t=u.gan()
w=v.Q
w.toString
v.eU(C.b.t(t.b-x/2,0,w))},
n(d){return A.by(new B.b44(this))},
aM8(d,e,f){var x=A.a79()
return A.fo(new B.RE(new B.b2y(e),new A.AX(new B.b40(this,d,f),d.b.length,!0,!0,!1,0,A.bza(),new B.b41(d)),this.e),null,x)},
aM7(d,e,f){var x,w,v,u,t=null,s={}
s.a=null
s.a=d.a
x=d.b
w=B.bMN(x)
A:{if(x instanceof B.xa){v=new B.aql(x.a,f,t)
break A}if(x instanceof B.zy){v=new B.ahi(x.a,f,t)
break A}v={}
v.a=null
if(x instanceof B.pv){u=x.a
v.a=u
v=A.cX(!1,!1,new B.acl(x,f,this.a.E0(u.a),new B.b3Y(v,this),t),t,t,t,t,!1,t,new B.b3Z(s,this),t,t,t,!0)
break A}v=t}return new A.eW(new A.fs(e),A.am(t,t,t,new A.zp(e,v,t),!0,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,new A.qi(e,t),t,t,t,t,t,t),w)}}
B.aqg.prototype={
apf(d){var x=null,w=this.b.e
w.toString
return A.aV(x,x,x,x,x,x,x,x,x,w.CI(C.b.t(this.d*0.044,30,52),1.05,-0.6,D.atj),d.c)},
amq(d){var x=null
return A.aV(x,x,x,x,x,x,x,x,x,this.b.y.Kp(D.zV,15,D.oL),d.e)},
amE(d){var x=null,w=this.b,v=w.z.Kp(C.bj,13.5,D.oL),u=A.c4(C.b.K(d.a))
return A.aV(A.a([A.aV(x,x,x,x,x,x,x,x,x,w.x.ee(C.l,13.5),u+" m \xb7 "+d.b+"."),A.aV(x,x,x,x,x,x,x,x,x,x," "+d.c)],y.R),x,x,x,x,x,x,x,x,v,x)},
amT(d,e){var x=null,w=this.b.f.uq(16,1.2,D.oL),v=d.d
return A.aV(x,x,x,x,x,x,x,x,x,w.bW(A.mB(this.a,v,w,e)),v)},
ajx(d){var x=null,w=A.c4(C.b.K(d.x))
return A.aV(x,x,x,x,x,x,x,x,x,this.b.z.Kp(D.zV,13,D.oL),w+" m")},
b7I(d,e){var x,w,v,u=this
A:{if(d instanceof B.xa){x=d.a
w=u.a8P(u.apf(x),e,u.c.da(0,1.5))+u.Hm(u.amq(x),e)
break A}if(d instanceof B.zy){w=9+u.Hm(u.amE(d.a),e)
break A}if(d instanceof B.pv){v=d.a
w=u.Hm(u.amT(v,e),e)+u.Hm(u.ajx(v),e)
break A}w=null}return w},
a8P(d,e,f){var x,w=null,v=A.dp(w,w,w,w,d,C.af,C.W,w,f==null?this.c:f,C.ai)
v.jA(e)
x=v.b.a.c.gb2()
v.i()
return Math.ceil(x)},
Hm(d,e){return this.a8P(d,e,null)}}
B.aql.prototype={
n(d){var x=null,w=this.d,v=this.c
return A.am(x,x,x,A.S(A.a([A.am(x,x,x,new A.jF(A.fF(w.apf(v),x,x,x,x,x,x),x),!1,x,x,x,!1,x,!1,x,x,!0,2,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x),A.fF(w.amq(v),x,x,x,x,x,x)],y.p),C.q,x,C.f,C.i,0,C.k),!1,x,x,x,!1,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x)}}
B.ahi.prototype={
n(d){var x=null
return A.bo(new A.a3(D.a8v,A.fF(this.d.amE(this.c),x,x,x,x,x,x),x),x,x,D.b1k,C.G)}}
B.aem.prototype={
a1(d,e){var x,w,v,u,t
$.n()
x=A.m()
x.r=D.a2K.gl()
for(w=e.a,v=d.a,u=0;u<w;u+=6){t=x.Y()
v.drawRect(A.b2(new A.i(u,0,u+3,1)),t)
t.delete()}},
aY(d){return!1}}
B.acl.prototype={
n(d){var x,w,v=this,u={}
u.a=u.b=null
x=v.c
w=u.b=x.a
u.a=x.b
return A.ca(new B.b_3(u,v),null,w.d+", a unos "+(A.c4(C.b.K(w.x))+" m"),44,v.e,!1,v.f,16,C.an,null)}}
B.b2z.prototype={
gjs(){var x,w=this,v=w.b
if(v===$){x=C.c.eG(w.a.b,0,new B.b2A())
w.b!==$&&A.ag()
w.b=x
v=x}return v},
Wz(d){return this.gjs()},
F6(d){var x=this.a.b[d].a,w=x.b,v=x.a
return new B.aas(w,v,x.d-w,x.c-v)},
a06(d){var x=this.a.b,w=C.c.hE(x,new B.b2D(d))
if(w<0)w=x.length
return Math.max(0,C.c.v9(A.d2(x,0,A.eP(w,"count",y.S),A.ah(x).c).fN(0),new B.b2E()))},
a04(d){var x=this.a.b,w=C.c.Ys(x,new B.b2B(),C.c.v9(x,new B.b2C(d))+1)
return w<0?x.length-1:w}}
B.b2y.prototype={
O_(d){return this.a},
hu(d){return d.a!==this.a}}
B.apX.prototype={
gaBZ(){var x,w,v,u,t,s,r,q=this,p=q.e
if(p===$){$.n()
x=A.m()
w=q.b
v=w.d
v===$&&A.b()
u=A.a([],y.O)
for(w=w.c,t=w.length,s=0;s<w.length;w.length===t||(0,A.p)(w),++s)u.push(A.uR(w[s].a))
t=A.a([],y.n)
for(r=w.length,s=0;s<w.length;w.length===r||(0,A.p)(w),++s)t.push(w[s].b/v)
x.sae(A.br(C.j,new A.c(0,v),u,t,C.m,null))
q.e!==$&&A.ag()
q.e=x
p=x}return p},
a1(d,e){var x,w=this.c.$0(),v=e.b
if(w>=v)return
d.a.translate(0,w)
x=this.d
d.b5(new A.i(-x,Math.max(0,-w-x),e.a+x,v-w),this.gaBZ())},
aY(d){return d.b!==this.b}}
B.Vi.prototype={
n(d){var x,w,v,u,t=null,s=A.K(d).ok,r=s.e
r.toString
x=this.d
w=r.f4(C.l,x?22:30,1.1)
v=s.z.f4(C.bj,13,1.35)
r=C.C.B(x?0.94:0.72)
u=A.b5(18)
return A.cb(new A.k0(new A.bm(new A.av(r,t,A.di(C.bQ,1),u,t,t,C.z),C.a1,new A.h7(this.c,new B.b8Q(this,w,v),t,t,y.aJ),t),t),!0,t)},
aL8(d,e,f,g,h){var x,w,v,u=null,t=A.ap(d,C.w)
t=t==null?u:t.gam()
t=Math.max(1,(t==null?C.u:t).a4(10)/10)
x=A.a([A.z(A.c4(C.b.K(e))+" m",u,u,u,u,u,g,u,u,u,u)],y.p)
for(w=[f,A.bRi(e),A.bFl(e)],v=0;v<3;++v)x.push(new A.bW(w[v],u,h,u,u,u,u,u,u,u,u,u))
return A.cs(u,A.S(x,C.q,u,C.f,C.i,0,C.k),C.x,u,u,u,u,u,u,u,D.a8G,u,u,186*t)}}
B.a_L.prototype={
ap(){this.aO()
$.ci.cz$.a.N(0,this.gdf())},
i(){$.ci.cz$.a.O(0,this.gdf())
this.aj()}}
B.a4t.prototype={
n(d){var x=null
return A.am(x,x,x,new A.bm(new A.av(D.YQ,x,A.di(C.bQ,1),F.qQ,D.ar2,x,C.z),C.a1,A.fB(C.ab,!0,x,A.fo(A.lR(F.qQ,new A.pW(C.Z,new A.a3(C.AU,A.by(new B.aBZ(this)),x),x)),x,x),C.x,x,0,x,x,x,x,x,C.dq),x),!0,x,x,x,!1,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,"Familias y filtros",x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x)},
aEB(d,e){var x,w,v,u,t,s,r,q,p,o,n=null,m=A.J(y.N,y.U)
for(x=this.c,w=J.cL(x),v=w.ga9(x);v.p();){u=v.gC()
m.u(0,u.a,u)}t=A.aS([C.tK,w.gI(x)],y.C,y.S)
for(x=w.ga9(x);x.p();)t.NA(A.bIF(x.gC()),new B.aBV(),new B.aBW())
x=A.ap(d,C.w)
x=x==null?n:x.gam()
s=e>=280*((x==null?C.u:x).a4(10)/10)?2:1
x=A.a([],y.p)
for(w=this.d,v=e<440,u=(e-2*(s-1))/s,r=0;r<10;++r){q=C.Do[r]
p=m.h(0,q.f)
o=t.h(0,q)
if(o==null)o=0
x.push(new A.ae(u,n,new B.afr(q,p,o,q===w,v,new B.aBX(this,q),n),n))}return A.cK(C.S,x,C.aV,n,C.S,2,2)}}
B.afr.prototype={
n(d){var x,w,v,u,t,s=this,r=A.K(d).ok.x
r.toString
x=s.r
w=x?13:14
v=s.f
u=r.f4(v?C.K:C.o,w,1.2)
t=x?D.aSL:D.aSQ
r=s.e
x=r===1?"especie":"especies"
return A.ca(new B.b7f(s,t,u),null,s.c.c+", "+r+" "+x,44,null,v,s.w,14,C.eW,null)}}
B.ape.prototype={
n(d){var x=this
return A.ca(new B.bq4(x),null,x.c.c,44,null,x.d,x.e,14,C.ki,null)}}
B.Oo.prototype={
Z(){return new B.W6(new A.Fl("Familias y filtros"))},
Ea(d){return this.f.$1(d)}}
B.W6.prototype={
bj(){var x,w=this
w.c0()
x=w.c
x.toString
if(!A.aY_(x).a&&w.d.gDJ())$.a9.ok$.push(new B.bdt(w))},
wK(d){var x=this.d
if(d===x.gDJ())return
this.P(d?x.gOu():x.gDt())},
aTr(){this.wK(!this.d.gDJ())
this.a.r.bA()},
aMC(d){var x
this.wK(!1)
this.a.r.bA()
x=this.a
x.Ea(x.e.b3_(d))},
aF9(d){var x=this.a,w=x.e,v=w.c
x.Ea(w.aj4(v.v(0,d)?v.cP(A.cz([d],y.cM)):v.rU(A.cz([d],y.a0))))},
aMF(d,e){if(!(e instanceof A.h0)||!e.b.k(0,C.cV)||!this.d.gDJ())return C.aC
this.wK(!1)
this.a.r.bA()
return C.b2},
n(d){var x=this,w=x.a.e,v=A.a([x.aMD()],y.p)
if(x.a.e.a!==C.lI)v.push(x.aEA())
return A.fo(new A.Op(w.a,v,null),null,null)},
aEA(){var x,w,v,u=this,t=null,s=u.c
s.toString
x=y.w
s=A.R(s,C.ag,x).w
w=u.c
w.toString
v=A.nS(A.R(w,C.Y,x).w.a)
x=u.d
return A.cX(!1,!1,A.Sb(A.bKg(u.aEz(),x,new B.bdq(u,v,s.r.d)),!1,t,!0,x,t,t,new B.bdr(u),t,t),t,t,t,t,!1,t,new B.bds(u),t,u.gaME(),t,!0)},
aEz(){var x,w,v,u,t,s,r=this,q=null,p=r.c
p.toString
p=A.K(p).ok.x
p.toString
x=r.d.gDJ()
w=r.a.e.c
v=w.gI(w)
u=v===1?"1 filtro puesto":""+v+" filtros puestos"
w=r.a
t=w.e
s=v===0?"":". "+u
return new A.k0(A.am(q,q,q,A.ca(new B.bdp(r,p,v,x),q,"Familia: "+t.b.c+s,44,w.r,!1,r.gaTq(),22,C.an,q),!1,q,q,q,!1,x,!1,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),q)},
aMD(){var x,w,v,u,t=null,s=this.a
s.toString
x=s.c
w=s.d
s=J.aT(x)
v=""+s.gI(x)+" especies de Nautila"
A:{if(0===w){s="Ninguna de las "+v
break A}s=s.gI(x)
if(w===s){s="Las "+v
break A}s=""+w+" de las "+v
break A}u=this.c
u.toString
return A.am(t,t,t,A.z(s,t,t,t,t,t,A.K(u).ok.z.ee(C.cm,14),t,t,t,t),!0,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,!0,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t)}}
B.bql.prototype={
na(d){var x=d.d-this.d-8
return A.fX(null,Math.min(560,d.b-2*this.c)).b3s(Math.max(x-this.b.d-8,Math.min(180,x-8)))},
nd(d,e){var x=this.b,w=d.a,v=x.gan().a>w/2?x.c-e.a:x.a,u=this.c
return new A.c(C.b.t(v,u,w-u-e.a),Math.min(x.d+8,d.b-this.d-8-e.b))},
hu(d){return!d.b.k(0,this.b)||d.c!==this.c||d.d!==this.d}}
B.Or.prototype={
Z(){var x=null,w=y.z
return new B.W7(A.J(y.N,y.V),A.d6(!0,"Familia",!0,!0,x,x,!1),A.kB(0,!0,x,x),new A.bg(x,w),new A.bg(x,w),C.h8)},
Ea(d){return this.f.$1(d)},
rD(d){return this.x.$1(d)}}
B.W7.prototype={
gaa5(){var x=this.Q
return x===$?this.Q=this.a.w:x},
Sx(d){var x=this.d,w=x.h(0,d)
if(w==null){w=A.d6(!0,"Especie: "+d,!0,!0,null,null,!1)
x.u(0,d,w)
x=w}else x=w
return x},
bj(){this.c0()
this.aa3()},
aP(d){var x,w,v=this
v.aZ(d)
x=v.a
if(d.w!=x.w)v.z=!0
else{w=d.e
x=x.e
if(w.a!==x.a||w.b!==x.b)v.Q=null}v.aa3()},
i(){var x,w,v,u,t,s=this
s.f.i()
for(x=A.a([s.e],y.J),w=s.d,C.c.H(x,new A.aw(w,A.G(w).j("aw<2>"))),w=x.length,v=0;v<x.length;x.length===w||(0,A.p)(x),++v){u=x[v]
t=u.ax
if(t!=null)t.aG()
u.bv()}s.aj()},
aa4(d){var x=this
x.z=!0
x.P(new B.bdC(x))
x.a.rD(d)},
aa3(){var x,w=this,v=w.z
if(v===$?w.z=w.a.w!=null:v){x=w.c
x.toString
x=!A.aY_(x).a}else x=!0
if(x)return
w.z=!1
w.Q=w.a.w
$.a9.ok$.push(new B.bdz(w))},
aFk(){var x,w,v,u=this,t=u.a,s=t.w,r=t.e.a,q=C.c.hE(u.x,new B.bdB(s))
if(s==null||q<0)return
if(r===C.lH)u.aMK(q)
u.Sx(s).bA()
x=u.d.h(0,s).e
if(x!=null){t=r===C.lI
w=x}else{w=null
t=!1}if(t)for(v=0;v<2;++v)A.qB(w,0,D.asZ[v],C.b9,C.t)},
aMK(d){var x,w,v,u,t,s,r=this,q=$.a9.aw$.x.h(0,r.w),p=q==null?null:q.gaa()
if(!(p instanceof B.Qq))return
x=y.q.a(A.N.prototype.ga8.call(p))
w=r.y.anU(d,x.w).l5(0,x.e)
v=C.c.gba(r.f.f)
q=v.at
q.toString
u=v.ax
u.toString
t=r.c
t.toString
s=u-A.R(t,C.ag,y.w).w.r.d
if(w.b>=q&&w.d<=q+s)return
q=w.gan()
u=v.Q
u.toString
v.eU(C.b.t(q.b-s/2,0,u))},
aAG(){var x=this.a
x.Ea(x.e.aj4(C.OZ))
this.e.bA()},
n(d){var x,w,v,u,t,s,r,q=this,p=null,o={}
o.a=null
x=q.a
x.toString
w=o.a=x.e
v=C.jL.gct()
v=A.a4(v,A.G(v).j("T.E"))
u=q.x=A.bS6(w,x.c,new A.cq(v,A.ah(v).j("cq<1>")))
v=q.a
t=v.c
s=u.length
r=new B.Oo(t,s,w,v.f,q.e,q.r)
v=w.a
A:{if(s===0){x=q.a6A(r,C.h8)
break A}if(C.lH===v){x=q.a6A(r,u)
break A}if(C.u9===v){x=new B.LU(r,u,x.d,q.gaa5(),q.gSw(),q.gSy(),p)
break A}if(C.ua===v){x=new B.Rx(r,u,q.gaa5(),q.gSw(),q.gSy(),p)
break A}if(C.lI===v){x=new B.a6M(r,u,q.gSw(),q.gSy(),p)
break A}x=p}x=A.a([new A.fQ(x,new A.ax(new A.j(v,w.b),y.aS))],y.p)
if(o.a.a!==C.u9)x.push(A.bn(0,F.tN,A.R(d,C.ag,y.w).w.r.d,p,0,0,p,p))
return A.fB(C.ab,!0,p,new A.On(v,new B.bdE(o,q),A.aL(C.I,x,C.p,C.am,p),p),C.x,p,0,p,p,p,p,p,C.dq)},
a6A(d,e){return A.by(new B.bdA(this,d,e))},
ayS(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k={}
k.a=k.b=null
x=l.a
x.toString
w=x.e
k.b=C.jL
k.a=x.r
v=e<600
x=l.c
x.toString
x=A.ap(x,C.w)
x=x==null?null:x.gam()
u=(x==null?C.u:x).a4(10)/10
x=w.c
t=x.gag(x)?w.b.e:C.cF
x=A.ah(d).j("an<1>")
s=A.a4(new A.an(d,new B.bdv(t),x),y.U)
C.c.H(s,new A.an(d,new B.bdw(t),x))
l.x=s
x=l.c
x.toString
x=A.nS(A.R(x,C.Y,y.w).w.a)
r=v?135:172
q=C.b.dD(e-2*x+10,r*u+10)
r=A.a([],y._)
for(x=s.length,p=0;p<s.length;s.length===x||(0,A.p)(s),++p){o=s[p].a
if(C.c.v(t,o))o=new A.Xp(2,2)
else{o=C.ii.h(0,o)
n=new A.Xp(1,(o==null?1.5:o)>2.33?2:1)
o=n}r.push(o)}x=v?C.h.t(q,1,2):Math.max(1,q)
o=v?190:186
m=new B.aud(r,x,o+90*(u-1),10,B.cbd(r,x))
l.y=m
x=A.a79()
return A.fo(new B.RE(m,new A.AX(new B.bdx(k,l,s,t),s.length,!0,!0,!1,0,A.bza(),new B.bdy(s)),l.w),null,x)},
aZ8(d,e,f,g,h){var x=null,w=d.a
return new A.eW(new A.fs(e),A.am(x,x,x,new A.zp(e,new B.aaD(d,f,h,g,this.Sx(w),new B.bdD(this,d),x),x),!0,x,x,x,!1,x,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new A.qi(e,x),x,x,x,x,x,x),new A.ax(w,y.W))}}
B.ahV.prototype={
n(d){var x=null,w=A.K(d).ok
return new A.a3(D.a9r,A.S(A.a([A.z("Ninguna especie cumple todo eso.",x,x,x,x,x,w.e.bW(24),C.ay,x,x,x),A.ca(new B.beR(w),x,"Quitar filtros",44,x,!1,this.c,16,C.an,x)],y.p),C.r,x,C.f,C.i,14,C.k),x)}}
B.F8.prototype={
Z(){return new B.ahx()}}
B.ahx.prototype={
bj(){this.c0()
this.a5O()},
aP(d){var x,w=this
w.aZ(d)
if(!A.d3(d.c,w.a.c)){x=w.d
if(x!=null)x.i()
w.e=w.d=null}w.a5O()},
i(){var x=this.f
if(x!=null)x.aA()
x=this.d
if(x!=null)x.i()
this.aj()},
a5O(){var x,w,v,u,t,s=this,r=s.a
r.toString
x=r.d
w=s.c
w.toString
v=C.b.K(r.e*Math.min(A.R(w,C.bE,y.w).w.b,2))
u=s.e
if(u!=null&&u.c===v&&u.b===x)return
t=new B.aDG(r.c,x,v)
s.e=t
r=s.f
if(r!=null)r.aA()
s.f=A.bD(C.t,new B.beq(s,t))},
aaA(d){if(d.bew())this.I0(d)
else this.f=A.bD(C.t,new B.ber(this,d))},
I0(d){return this.aXf(d)},
aXf(d){var x=0,w=A.D(y.b9),v,u=this,t,s
var $async$I0=A.E(function(e,f){if(e===1)return A.A(f,w)
for(;;)switch(x){case 0:t=d.c
x=3
return A.t(A.uM(d.gaoo(),t,t),$async$I0)
case 3:s=f
if(u.c==null||d!==u.e){v=s.i()
x=1
break}u.P(new B.bes(u,s))
case 1:return A.B(v,w)}})
return A.C($async$I0,w)},
n(d){var x,w=null,v=this.a.e,u=this.d
A:{if(u!=null){x=A.bKO(C.R,w,w,w,w,C.aR,C.xL,w,u,!1,!1,!1,w,C.jt,1,w)
break A}x=v*0.04999999999999999
x=new A.a3(new A.Q(x,x,x,x),D.a72,w)
break A}return A.am(w,w,w,A.k5(x,v),!1,w,w,w,!1,w,!1,w,w,w,w,w,w,w,!0,w,w,w,w,"Mapa aproximado de sus mares",w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w)}}
B.aDG.prototype={
gaoo(){var x,w=this.d
if(w===$){x=this.c
w=this.d=new Uint8Array(x*x*4)}return w},
bew(){var x,w=this,v=new A.qL()
$.ro()
v.h4()
if(w.e==null)w.e=A.bR_(w.a)
for(x=w.c;w.f<x;){if(v.geu()>=6000)return!1
w.aRO(w.f++)}return!0},
gPI(){var x,w=this,v=w.r
if(v===$){x=A.bQZ(w.a)
w.r!==$&&A.ag()
w.r=x
v=x}return v},
gaXr(){var x,w=this,v=w.w
if(v===$){x=Math.sin(w.gPI().a*3.141592653589793/180)
w.w!==$&&A.ag()
w.w=x
v=x}return v},
gaBq(){var x,w=this,v=w.x
if(v===$){x=Math.cos(w.gPI().a*3.141592653589793/180)
w.x!==$&&A.ag()
w.x=x
v=x}return v},
aRO(b9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7=this,b8=b7.e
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
if(g===0){b7.acc(j,0.16*h,0.48*h,h,h)
continue}for(f=0,e=0,d=0;d<4;++d){a0=l+((d&1)===0?-0.25:0.25)/t
a1=p+(d<2?-0.25:0.25)/t
a2=Math.sqrt(Math.max(0,1-a0*a0-a1*a1))
a3=b7.gaBq()
a4=b7.gaXr()
a5=0.5-Math.asin(Math.min(1,Math.max(-1,a1*a3+a2*a4)))/3.141592653589793
a4=Math.atan2(a0,a2*a3-a1*a4)
a6=b7.y
if(a6===$){a3=b7.gPI()
b7.y!==$&&A.ag()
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
b7.acc(j,0.15*b2+0.015*b3+0.2*b4+0.08*b5+0.16*b6,0.14*b2+0.085*b3+0.72*b4+0.34*b5+0.48*b6,0.13*b2+0.21*b3+0.92*b4+0.8*b5+b6,g+b6)}},
acc(d,e,f,g,h){var x=this.gaoo(),w=C.b.K(Math.min(e,1)*255)
x.$flags&2&&A.W(x)
x[d]=w
x[d+1]=C.b.K(Math.min(f,1)*255)
x[d+2]=C.b.K(Math.min(g,1)*255)
x[d+3]=C.b.K(h*255)}}
B.a6M.prototype={
n(d){var x=null,w=A.R(d,C.ag,y.w).w
return new A.iG(A.dn(A.S(A.a([this.c,A.by(new B.aKN(this))],y.p),C.F,x,C.f,C.i,0,C.k),C.p,x,C.a2,x,new A.Q(0,0,0,24+w.r.d),x,x,!1,C.Z),x)},
aA4(d,e){var x,w,v=null,u=A.nS(A.R(d,C.Y,y.w).w.a),t=e-2*u,s=A.ap(d,C.w)
s=s==null?v:s.gam()
x=t+12
w=Math.max(1,C.b.dD(x,340*Math.max(1,(s==null?C.u:s).a4(10)/10)+12))
s=this.d.length
return new A.a3(new A.Q(u,0,u,0),new A.be(C.V,v,v,new A.ae(x*Math.min(w,s)/w-12,v,new E.Ei(s,340,12,new B.aKM(this,t),v),v),v),v)}}
B.Ie.prototype={
n(d){var x=this,w=A.K(d).ok,v=x.e?18:22,u=x.c
return A.ca(new B.beE(x,v,x.d-2*v-2,A.R(d,C.Y,y.w).w.a.b,w.e.bW(28),w),null,"M\xedralo por dentro, capa a capa: "+u.d+". "+u.Q,44,x.f,!1,x.r,24,C.an,null)}}
B.ahe.prototype={
n(d){var x=null,w=this.c?C.l:C.K
return new A.bm(new A.av(w,x,x,A.b5(24),x,x,C.z),C.a1,new A.a3(D.a9c,A.au(A.a([D.aRr,new A.ch(1,C.ao,A.z("M\xedralo por dentro, capa a capa",x,x,x,x,x,A.K(d).ok.x.uo(C.C,1.3),x,x,x,x),x)],y.p),C.r,C.f,C.N,9,x),x),x)}}
B.PA.prototype={
Z(){return new B.aj9()}}
B.aj9.prototype={
abZ(d){if(d===this.d)return
$.a9.ok$.push(new B.bhI(this,d))},
n(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.a
m.toString
x=m.c
w=m.d
v=A.bF1(x)
m=A.a([v.b,v.a],y.O)
u=A.di(C.a9,2)
t=w*0.76
s=y.p
t=A.a([A.cx(new A.Gm(x,new A.y(t,t),n),n,n)],s)
if(x.ay.length!==0)t.push(o.aTh(d))
m=A.a([A.cs(n,new B.a2I(A.aL(C.I,t,C.p,C.am,n),n),C.x,n,n,new A.av(n,n,n,n,n,new A.hl(C.xl,0.86,C.m,n,0,m,n,n),C.bX),new A.av(n,n,u,n,n,n,C.bX),w,n,n,n,n,n,w)],s)
if(x.ch.length!==0&&o.d!==!1){u=o.d
r=A.K(d)
t=r.ok
q=t.at.aW(C.bj)
t=r.CF(t.b3q(q))
s=A.a([new A.Pj(o.a.c,n,n)],s)
p=o.a.c.dx
if(p!=null)s.push(A.z("Foto: "+p,n,n,n,n,n,q,C.ay,n,n,n))
m.push(A.abP(new A.p_(t,A.S(s,C.r,n,C.f,C.i,0,C.k),n),!0,!0,!0,u===!0))}return A.S(m,C.r,n,C.f,C.i,0,C.k)},
aTh(d){var x=this,w=x.a
return A.bJc(w.c.ay,C.b.bV(w.d*1.5*A.R(d,C.bE,y.w).w.b),new B.bhF(x),C.f_,new B.bhG(x),"Foto de "+x.a.c.d)}}
B.Vv.prototype={
n(d){var x=null
return A.am(x,x,x,A.z(this.c,x,x,x,x,x,A.K(d).ok.x.aW(C.bj),x,x,x,x),!1,x,x,x,!1,x,!1,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x)}}
B.Bz.prototype={
n(d){var x=null
return new A.a3(C.nP,A.z(this.c,x,x,x,x,x,this.d,x,x,x,x),x)}}
B.aa2.prototype={
n(d){var x,w=this,v=w.aX0(d),u=w.c.fy,t=w.d
if(u==null||t==null)return v
x=w.f
return A.by(new B.aVa(w,A.k5(new B.F8(u,t,x,null),x),v))},
aX0(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.K(d).ok.z
j.toString
x=l.c.fy!=null
w=A.a([],y.e)
v=l.w
if(v!=null){u=x
t=v}else{t=k
u=!1}if(u)w.push(A.mm("Verlo en el planeta",k,D.aGm,!0,k,t,k,!0))
s=l.x
u=s==null
if(!u){r=x
q=s}else{q=k
r=!1}if(r)w.push(A.mm("Bajar a verlo",k,D.aH_,!1,k,q,k,!0))
r=A.a([x?"Los mares en color, de forma aproximada.":"No se sabe bien en qu\xe9 mares vive."],y.s)
p=l.e
if(p.length!==0)r.push(l.gaL9())
o=y.p
r=A.a([D.b1C,C.bm,A.z(C.c.aD(r," "),k,k,k,k,k,j,k,k,k,k)],o)
n=l.r
m={}
m.a=null
if(n!=null){m.a=n
p=p.length!==0}else p=!1
if(p)r.push(A.by(new B.aV9(m,l,j)))
if(w.length!==0)C.c.H(r,A.a([C.bg,A.cK(C.S,w,C.ce,k,C.S,9,9)],o))
if(x&&u)C.c.H(r,A.a([C.bg,A.z("Todav\xeda no hay un sitio preparado para bajar a verlo.",k,k,k,k,k,j.aW(C.bj),k,k,k,k)],o))
return A.S(r,C.q,k,C.f,C.i,0,C.k)},
gaL9(){var x,w=this.e,v=w.length,u=v===1?"un arrecife":""+v+" arrecifes"
if(this.r!=null)return"Est\xe1 en "+u+" del atlas:"
v=A.d2(w,0,A.eP(3,"count",y.S),A.ah(w).c)
x=new A.ar(v,new B.aV7(),v.$ti.j("ar<aC.E,o>")).aD(0,", ")
w=w.length>3?"\u2026":"."
return"Est\xe1 en "+u+" del atlas: "+x+w}}
B.aa4.prototype={
n(d){return A.S(A.a([D.b1D,new E.Ei(this.c.length,116,10,new B.aVe(this,d),null)],y.p),C.F,null,C.f,C.i,8,C.k)},
aA2(d,e,f){return A.ca(new B.aVc(e,f),null,e.d,44,null,!1,new B.aVd(this,e),14,C.an,null)}}
B.aa5.prototype={
n(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.c,j=k.id,i=k.k1,h=y.p,g=A.a([],h)
if(m.d===C.X){x=""+k.c
w=y.L
x=A.a([m.IG(d,"Identificador en WoRMS:",A.a([new A.j(x,"https://www.marinespecies.org/aphia.php?p=taxdetails&id="+x)],w))],h)
if(j.length!==0){v=A.a([],w)
for(u=j.length,t=0;t<j.length;j.length===u||(0,A.p)(j),++t){s=j[t]
r=A.el(s,0,l).gnW()
v.push(new A.j(A.asE(r,"www.","",0),s))}x.push(m.IG(d,"Fuentes:",v))}if(i.length!==0)x.push(m.IG(d,"Sus mares:",A.a([new A.j(C.e.er(A.el(i,0,l).gnW(),"www.",""),i)],w)))
g.push(A.cK(C.S,x,C.aV,l,C.S,0,14))}q=k.k2
p=k.k3
o=k.db
n=A.mD(d)
h=A.a([],h)
x=q.length!==0
if(x&&p.length===0)h.push(new B.Bz("Silueta: "+q,n,l))
else if(x)h.push(m.IG(d,"Silueta:",A.a([new A.j(q,p)],y.L)))
if(o!=null)h.push(new B.Bz(o,n,l))
g.push(A.cK(C.S,h,C.ce,l,C.S,0,14))
return A.S(g,C.q,l,C.f,C.i,0,C.k)},
IG(d,e,f){var x,w,v,u,t,s,r=A.a([new B.Bz(e,A.mD(d),null)],y.p)
for(x=f.length,w=e+" ",v=0;v<f.length;f.length===x||(0,A.p)(f),++v){u={}
t=f[v]
u.a=null
s=t.a
u.a=t.b
r.push(new A.Bf(s,w+s+". Abrir en otra pesta\xf1a",new B.aVf(u),!0,!1,A.K(d).ok.at.Ko(C.bj,13.5,0.1),null))}return A.cK(C.S,r,C.ce,null,C.S,0,8)}}
B.aa3.prototype={
n(d){var x,w,v=this,u=null,t=v.c,s=y.p,r=A.a([new B.aa2(t,v.f,v.r,v.w,v.Q,v.as,v.at,u)],s),q=B.cb2(t,v.d),p=q.length
if(p!==0)C.c.H(r,A.a([C.iH,new B.aa4(q,v.x,u)],s))
r.push(C.cZ)
r.push(new B.aa5(t,v.e,u))
t=v.y
p=t==null
if(!p||v.z!=null){x=A.a([],s)
if(!p)x.push(A.mm("Anterior",u,C.vn,!1,u,t,u,!0))
w=v.z
if(w!=null)x.push(A.mm("Siguiente",D.NK,u,!1,u,w,u,!0))
C.c.H(r,A.a([C.bg,A.cK(C.S,x,C.aV,u,C.S,9,9)],s))}return A.S(r,C.F,u,C.f,C.i,0,C.k)}}
B.Rx.prototype={
Z(){var x=null
return new B.Z3(new A.b_(0,$.aj(),y.G),C.t,A.d6(!0,"Tama\xf1o",!0,!0,x,x,!1),A.d6(!0,"El desfile",!0,!0,x,x,!0),D.OY,x,x)},
E0(d){return this.f.$1(d)},
rD(d){return this.r.$1(d)}}
B.Z3.prototype={
gJq(){var x,w=this,v=w.f
if(v===$){x=w.jr(w.gaXB())
w.f!==$&&A.ag()
w.f=x
v=x}return v},
ap(){var x,w=this
w.aO()
x=w.Um(w.a.e)
w.Un(x<0?B.cbg(w.a.d):x)},
aP(d){var x,w,v=this
v.aZ(d)
x=d.d
if(!A.d3(x,v.a.d)){v.y=null
v.z=D.OY
v.Un(v.aXv(x[C.b.K(v.e)]))}w=v.Um(v.a.e)
if(d.e!=v.a.e&&w>=0)v.Un(w)},
i(){var x,w=this
w.gJq().i()
x=w.d
x.W$=$.aj()
x.L$=0
w.w.i()
w.x.i()
w.awg()},
Um(d){return C.c.hE(this.a.d,new B.bmy(d))},
aXv(d){var x,w,v,u,t,s,r,q=this.Um(d.a)
if(q>=0)return q
x=new B.bms(d)
for(w=A.b9(this.a.d,0,y.U),v=J.a1(w.a),w=w.b,u=new A.b1(v,w),t=0;u.p();){s=u.c
s=s>=0?new A.j(w+s,v.gC()):A.V(A.ay())
r=s.a
if(x.$1(s.b)<x.$1(this.a.d[t]))t=r}return t},
Un(d){this.gJq().cs()
this.e=d
this.d.sl(d)},
xe(d){var x,w=this,v=w.a,u=v.E0(v.d[C.b.K(w.e)].a)
w.P(new B.bmx(w,d))
v=w.a
x=v.E0(v.d[C.b.K(w.e)].a)
if(u!==x&&u.gbG())x.bA()
v=w.x
if(!v.gbG())v.bA()
v=w.c
v.toString
if(A.R(v,C.B,y.w).w.ax)w.d.sl(w.e)
else{v=w.gJq()
if(v.a==null&&!J.k(w.d.a,w.e)){w.r=C.t
v.h4()}}},
aXC(d){var x,w,v,u,t=this,s=t.r
t.r=d
x=t.d
w=x.a
v=t.e
u=(v-w)*Math.pow(0.84,(d.a-s.a)/1e6*60)
x.sl(Math.abs(u)<0.004?v:v-u)
if(J.k(x.a,t.e))t.gJq().cs()
if(!A.nV(t.aaN(),t.z))t.P(new B.bmB())},
aaN(){var x,w=this,v=new B.bmz(w),u=w.e,t=w.d,s=Math.abs(u-t.a)>8
u=A.et(v.$1(u),y.S)
for(t=J.a1(v.$1(t.a));t.p();){x=t.gC()
if(!s||w.z.v(0,x))u.N(0,x)}return u},
aMb(d,e){var x,w,v,u,t=this,s=e.b
A:{if(C.bs.k(0,s)){x=C.b.K(t.e)-1
break A}if(C.bt.k(0,s)){x=C.b.K(t.e)+1
break A}if(C.dH.k(0,s)){x=0
break A}if(C.dG.k(0,s)){x=t.a.d.length-1
break A}x=null
break A}w=$.ee.c2$
w===$&&A.b()
v=!0
if(x!=null)if(!(e instanceof A.hP)){w=w.a
u=A.G(w).j("aw<2>")
if(!(new A.aw(w,u).v(0,C.dX)||new A.aw(w,u).v(0,C.em)))w=new A.aw(w,u).v(0,C.dW)||new A.aw(w,u).v(0,C.ek)||new A.aw(w,u).v(0,C.dY)||new A.aw(w,u).v(0,C.en)
else w=v}else w=v
else w=v
if(w)return C.aC
t.xe(x)
return C.b2},
IR(d,e,f,g,h){var x,w,v
d.bA()
x=d.e
w=x==null?null:x.gaa()
if(!(w instanceof A.O))return
x=w.gD()
v=this.c
v.toString
w.l9(new A.i(0,-8,0+(0+x.a),-8+(0+x.b+16+A.R(v,C.ag,y.w).w.r.d)))},
aXy(d){var x=null
return this.IR(d,x,x,x,x)},
aXz(d,e){return this.IR(d,null,e,null,null)},
aXA(d,e,f,g){return this.IR(d,e,null,f,g)},
n(d){return A.by(new B.bmF(this))},
aXD(){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.z,i=A.a4(j,A.G(j).c)
C.c.jg(i)
j=l.y
x=j.b
w=l.d
v=l.c
v.toString
v=A.K(v).ok.x.bW(13)
u=l.c
u.toString
u=A.ap(u,C.w)
u=u==null?k:u.gam()
if(u==null)u=C.u
t=l.y
t.toString
s=A.a([],y.p)
for(r=i.length,q=y.o,p=0;p<i.length;i.length===r||(0,A.p)(i),++p){o=i[p]
n=l.a.d[o]
m=l.y.ga18()[o]
s.push(new B.V4(n,l.y.ga18()[o],o===C.b.K(l.e),new A.ax(new A.j(n.a,m),q)))}return A.eZ(A.fq(k,new A.cB(!0,A.cs(k,A.bo(A.aCg(s,C.x,new B.bgf(t,i,w,w)),new B.anp(j,w,v,u,w),k,k,C.G),C.cg,k,k,D.To,k,x.b,k,k,k,k,k,k),k),C.aB,!0,k,k,k,k,new B.bmC(l),k,new B.bmD(l),k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),C.kh,k,k,k,k)},
aXw(){var x=this,w=null,v=x.a.d.length-1,u=x.e,t=A.aVK(w,C.j2,w,w,w,w,w,w,w,w,C.j2,w,w,w,C.K.B(0.5),D.aPh,C.jd,w,w,w,w,w,F.pK,C.K,w,D.aPj,w,$.bG7(),w,4,D.UI,w,w,w,w,w),s=x.e
return A.au(A.a([new B.Zj("M\xe1s peque\xf1o",2,u===0,new B.bmt(x),w),A.bf(new A.ae(w,44,E.bCE(E.bLx(v,x.w,"Tama\xf1o",v,0,new B.bmu(x),new B.bmv(x),s),t),w),1),new B.Zj("M\xe1s grande",0,s===v,new B.bmw(x),w)],y.p),C.r,C.f,C.i,12,w)},
aXE(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=p.c
n.toString
x=A.K(n).ok
w=p.a.d[C.b.K(p.e)]
n=w.y
v=A.r_(n)
u=p.w.gbG()
t=A.z(w.d,o,o,o,o,o,x.e.bW(28),o,o,o,o)
n=A.bS5(n)
v=v==null?"No hay nada que puedas ver con lo que compararlo. ":""
s=y.p
r=A.am(o,o,o,A.S(A.a([new A.jF(t,o),A.z(n+" "+v+w.Q+".",o,o,o,o,o,x.z.ee(C.bj,15),o,o,o,o)],s),C.q,o,C.f,C.i,0,C.k),!0,o,o,o,!1,o,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,!u,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
q=A.mm("Abrir su ficha",o,o,!0,p.a.E0(w.a),new B.bmE(p,w),o,!0)
n=d?C.aO:C.Z
v=d?24:8
u=d?C.i:C.N
t=d?C.r:C.q
return A.bBp(A.a([new A.ch(d?1:0,C.aW,r,o),q],s),t,n,o,C.f,u,v,o,o,C.k)}}
B.Zj.prototype={
n(d){return A.ca(new B.bnB(this),null,this.c,44,null,!1,this.f,22,C.an,null)}}
B.V4.prototype={
Z(){return new B.afu()}}
B.afu.prototype={
bj(){var x,w,v=this
v.c0()
x=v.c
x.toString
v.d=A.uJ(x,null)
x=v.a.d
w=v.c
w.toString
v.e=C.b.bV(x*A.R(w,C.bE,y.w).w.b)},
i(){var x,w,v=this,u=v.a.c.cx
if(u.length!==0){x=v.e
x===$&&A.b()
x=C.h.t(x,1,512)
w=v.d
w===$&&A.b()
new A.FZ(new A.rt(u,null,null),x,null).L1(w)}v.aj()},
n(d){var x,w=this.a,v=w.d
w=A.bzw(w.c)
x=this.a
return new A.ae(v,v/w,new A.Gl(x.c,x.d,x.e,null),null)}}
B.bgf.prototype={
F3(d,e){return C.hG},
jH(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=B.aMF(this.b,this.d.a)
for(x=A.b9(this.c,0,y.S),w=J.a1(x.a),x=x.b,v=new A.b1(w,x),u=f.b,t=f.a.a;v.p();){s=v.c
s=s>=0?new A.j(x+s,w.gC()):A.V(A.ay())
r=s.a
q=s.b
if(f.Fm(q)){s=f.ud(q)
s=Math.max(Math.abs(s.c-s.a),Math.abs(s.d-s.b))<9}else s=!0
if(s)continue
p=t[q]
o=f.ud(q)
s=o.a
n=o.c-s
m=o.b
l=Math.max(Math.abs(n),Math.abs(o.d-m))
k=p.a
j=D.uQ.h(0,k)
if(j==null)j=432
i=C.ii.h(0,k)
if(i==null)i=1.5
h=l/Math.max(Math.abs(j),Math.abs(512/i-80))
i=512*h
n=s+n/2-i/2
C.ii.h(0,k)
g=(n+i-n)/d.NU(r).a
s=new Float64Array(16)
l=new A.cf(s)
l.ov()
s[14]=0
s[13]=m-40*h
s[12]=n
l.ma(g,g,1,1)
d.Zw(r,0.42+0.58*Math.max(0,1-Math.abs(q-u)),l)}},
hu(d){return!1},
aY(d){return d.b!==this.b||!A.d3(d.c,this.c)}}
B.anp.prototype={
a1(a6,a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.b,a0=B.aMF(d,e.c.a),a1=d.b,a2=a1.b-d.c,a3=a0.b,a4=C.b.K(a3),a5=A.a([],y.t)
for(d=d.a,x=0;x<d.length;++x)if(a0.Fm(x))a5.push(x)
for(w=a5.length,v=a2-12,u=a6.a,t=0;t<a5.length;a5.length===w||(0,A.p)(a5),++t){x=a5[t]
s=a0.ud(x)
if(Math.max(Math.abs(s.c-s.a),Math.abs(s.d-s.b))<9){r=a0.ud(x)
q=0.42+0.58*Math.max(0,1-Math.abs(x-a3))
s=r.a
p=r.c-s
s+=p/2
p=Math.max(1.3,Math.max(Math.abs(p),Math.abs(r.d-r.b))/2)
$.n()
o=new A.b3(C.H,C.M,C.O,C.P,C.L)
o.r=C.a9.B(q).gl()
n=o.Y()
u.drawCircle(s,v,p,n)
n.delete()
p=new A.b3(C.H,C.M,C.O,C.P,C.L)
p.b=C.A
p.r=C.a9.B(0.65*q).gl()
n=p.Y()
u.drawCircle(s,v,11,n)
n.delete()}}a3=a7.a
$.n()
w=A.m()
w.r=C.kV.gl()
a6.b5(new A.i(0,a2,0+a3,a2+1),w)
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
i=j*B.bMz(w)
h=k+i+34
w=a0.f
w===$&&A.b()
B.c4a(a6,a7,w,new B.bmq(l,e,k,i,a2,a6,a7,j,m))}else h=0
w=d[a4].y
w=A.r_(w)==null?"menos de 0,1 mm":A.bET(w)
e.aXo(a6,w,a1.a*0.6,m,C.l)
for(a1=a5.length,t=0;t<a5.length;a5.length===a1||(0,A.p)(a5),++t){x=a5[t]
r=a0.ud(x)
g=Math.max(r.a,h)
f=Math.min(r.c,a3)-g
if(x===a4||f<=78)continue
e.Uk(a6,d[x].d,g+f/2,m,C.o.B(0.8),f*1.1)}},
Uk(d,e,f,g,h,i){var x,w,v,u,t,s,r=null,q=A.dp(r,r,1,r,A.aV(r,r,r,r,r,r,r,r,r,this.d.aW(h),e),C.af,C.W,r,this.e,C.ai)
q.cU()
x=q.b
w=x.c
v=x.a.c.gb2()
u=w/2+6
x=this.b
t=x.b
x=x.c
s=A.cY(new A.c(C.b.t(f,u,Math.max(u,t.a-u)),t.b-x+x/2),v,w)
if(w<=i&&!C.c.bf(g,s.by(6).gpB())){q.a1(d,new A.c(s.a,s.b))
g.push(s)}q.i()},
aXo(d,e,f,g,h){return this.Uk(d,e,f,g,h,1/0)},
aXn(d,e,f,g){return this.Uk(d,e,f,g,C.o,1/0)},
aY(d){return d.b!==this.b||!d.d.k(0,this.d)||!d.e.k(0,this.e)}}
B.a0v.prototype={
i(){var x=this,w=x.aX$
if(w!=null)w.T(x.gdM())
x.aX$=null
x.aj()},
bK(){this.cb()
this.c5()
this.dN()}}
B.aVy.prototype={
awZ(d,e,f){var x,w,v,u,t,s,r,q,p,o,n
for(x=this.a,w=x.length,v=this.d,u=this.e,t=0,s=0;s<x.length;x.length===w||(0,A.p)(x),++s){r=x[s]
q=r.a
p=D.uQ.h(0,q)
if(p==null)p=432
q=C.ii.h(0,q)
q=512/(q==null?1.5:q)-80
o=r.y
n=o/Math.max(Math.abs(p),Math.abs(q))
p*=n
v.push(new A.y(p,q*n))
u.push(t+p/2)
t+=p*1.18+o*0.06}},
a0w(d){var x,w,v=this,u=A.r_(v.a[d].y),t=u==null,s=t?null:u.c
if(s==null)s=0
t=t?null:B.bMz(u)
if(t==null)t=0
x=v.b
w=v.d[d]
return Math.min(x.a*0.52/(w.a+s*t),(x.b-v.c-40)/Math.max(w.b,s))},
ga18(){var x,w=this,v=w.f
if(v===$){x=A.aHX(w.a.length,new B.aVz(w),!0,y.i)
w.f!==$&&A.ag()
w.f=x
v=x}return v},
gaYi(){var x,w,v,u=this,t=u.r
if(t===$){x=A.a([],y.u)
for(w=u.a,v=0;v<w.length;++v)x.push(B.aMF(u,v))
u.r!==$&&A.ag()
u.r=x
t=x}return t}}
B.a7s.prototype={
ud(d){var x,w,v,u,t,s=this.a,r=s.d[d],q=this.c
q===$&&A.b()
x=r.a3(0,q)
w=x.a
v=x.b
r=s.b
u=s.e[d]
t=this.d
t===$&&A.b()
q=r.a*0.6+(u-t)*q-w/2
s=r.b-s.c-v
return new A.i(q,s,q+w,s+v)},
Fm(d){var x=this.ud(d),w=!1
if(x.c>=0)if(x.a<=this.a.b.a)w=d===C.b.K(this.b)||x.gmS()>=1.5
return w},
gb1o(){var x,w,v,u=this,t=u.a.a.length,s=A.a([],y.t)
for(x=0;x<t;++x){if(u.Fm(x)){w=u.ud(x)
w=!(Math.max(Math.abs(w.c-w.a),Math.abs(w.d-w.b))<9)}else w=!1
if(w)s.push(x)}w=A.cT(s)
if(w==null)w=C.b.K(u.b)
v=C.b.K(u.b)
w=Math.max(0,Math.min(A.em(w),v)-1)
s=A.cd(s)
return new A.j(w,Math.min(t-1,Math.max(A.em(s==null?v:s),v)+1))}}
B.RL.prototype={
Z(){var x=null
return new B.Z8(A.kB(0,!1,x,x),A.d6(!0,"Cerrar la ficha",!0,!0,x,x,!1),A.d6(!0,"Anterior",!0,!0,x,x,!1),A.d6(!0,"Siguiente",!0,!0,x,x,!1))}}
B.Z8.prototype={
ap(){this.aO()
$.a9.ok$.push(new B.bnt(this))},
aP(d){var x=this
x.aZ(d)
if(d.c.a===x.a.c.a)return
x.w=!0
if(!x.f.gbG()&&!x.r.gbG())x.e.bA()},
i(){var x=this
x.d.i()
x.e.i()
x.f.i()
x.r.i()
x.aj()},
aXZ(d,e){var x,w,v,u,t,s=e.b
A:{if(C.bs.k(0,s)){x=this.a.Q
break A}if(C.bt.k(0,s)){x=this.a.as
break A}x=null
break A}w=$.a9.aw$.d.c
v=w==null?null:w.e
w=$.ee.c2$
w===$&&A.b()
u=!0
if(x!=null)if(e instanceof A.h0){w=w.a
t=A.G(w).j("aw<2>")
if(!(new A.aw(w,t).v(0,C.dX)||new A.aw(w,t).v(0,C.em)))if(!(new A.aw(w,t).v(0,C.dW)||new A.aw(w,t).v(0,C.ek)))if(!(new A.aw(w,t).v(0,C.dY)||new A.aw(w,t).v(0,C.en)))w=v!=null&&A.hn(v,C.aO)!=null
else w=u
else w=u
else w=u}else w=u
else w=u
if(w)return C.aC
x.$0()
return C.b2},
n(d){var x=this,w=null,v=x.a.c,u=A.bF1(v),t=A.wl(B.ccg())
return A.am(w,w,w,A.fB(C.ab,!0,w,A.bo(A.cX(!1,!1,A.fo(A.FF(A.by(new B.bns(x)),x.d),w,t),w,w,w,w,!1,w,w,w,x.gaXY(),w,!0),w,w,new B.aq_(u,w),C.G),C.x,C.C,0,w,w,w,w,w,C.d5),!1,w,w,w,!1,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,v.d,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w,w)},
aY_(a1,a2){var x,w,v,u,t,s,r=this,q=null,p=y.w,o=A.R(a1,C.ag,p).w.r,n=a2.a,m=Math.max(16,n*0.04),l=o.c,k=new A.Q(m+o.a,0,m+l,0),j=n>=760,i=26+A.R(a1,C.ag,p).w.r.b,h=Math.min(n-k.ge9(),1240),g=n*0.05,f=(h-g)*0.4,e=r.a.c,d=a2.b,a0=new B.PA(e,j?Math.min(f,d*0.62):Math.min(h*0.66,d*0.34),q)
d=k.CG(24,i)
x=y.p
e=A.bf(A.aL(C.I,A.a([A.dn(A.cx(new A.ae(h,q,j?A.au(A.a([new A.ae(f,q,new B.ao_(i,a0,q),q),A.bf(r.a6x(a1,a2,!0),1)],x),C.q,C.f,C.i,g,q):A.S(A.a([a0,r.a6x(a1,a2,!1)],x),C.F,q,C.f,C.i,14,C.k),q),q,q),C.p,r.d,C.a2,new A.ax(e.a,y.W),d,q,q,!1,C.Z),D.aCc],x),C.p,C.am,q),1)
d=k.CG(14+o.d,4)
w=A.ap(a1,C.w)
w=w==null?q:w.gam()
n/=Math.max(1,(w==null?C.u:w).a4(10)/10)
v=n>=620||n<380
u=n>=380
n=A.a([],x)
t=r.a.Q
if(t!=null){w=v?C.vn:q
n.push(A.mm("Anterior",q,w,!1,r.f,t,q,u))}s=r.a.as
if(s!=null){w=v?D.NK:q
n.push(A.mm("Siguiente",w,q,!1,r.r,s,q,u))}w=r.a
n.push(A.bf(new A.be(C.aq,q,1,new B.acP(w.x,w.y,q),q),1))
n=A.S(A.a([e,A.hv(new A.a3(d,A.au(n,C.r,C.f,C.i,9,q),q),C.rj,!0)],x),C.r,q,C.f,C.i,0,C.k)
p=A.nS(A.R(a1,C.Y,p).w.a)
return A.aL(C.I,A.a([n,A.bn(q,A.ca(new B.bnq(),q,"Cerrar",44,r.e,!1,r.a.y,22,C.an,q),q,q,q,p+l,12+o.b,q)],x),C.p,C.am,q)},
a6x(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h={}
h.a=null
x=j.a
x.toString
h.a=x.c
w=A.K(d).ok
v=j.a
v.toString
u=v.c
t=A.K(d).ok.x.bW(15)
s=j.w
r=t.aW(C.K)
v=v.f===C.X?A.aV(i,i,i,i,i,i,i,i,i,C.Qj,u.b):A.aV(i,i,i,i,i,i,i,i,i,i,u.e)
q=y.R
s=A.am(i,i,i,A.fF(A.aV(A.a([A.aV(A.a([D.aV_,v],q),i,i,i,i,i,i,i,i,D.aXD,i)],q),i,i,i,i,i,i,i,i,r,u.d),i,i,i,i,i,i),!0,i,i,i,!1,i,!1,i,i,i,i,i,i,i,i,i,i,i,i,i,i,s,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i)
r=A.am(i,i,i,A.by(new B.bnl(h,w,e)),!1,i,i,i,!1,i,!1,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i)
q=A.ap(d,C.w)
v=q==null?i:q.gam()
q=y.p
v=A.a([s,C.ca,r,C.bH,new A.be(C.V,i,i,new A.bw(new A.a7(0,590*Math.max(1,(v==null?C.u:v).a4(10)/10),0,1/0),A.z(h.a.as,i,i,i,i,i,w.y.bW(17),i,i,i,i),i),i),C.mC,new A.Rr(h.a,i)],q)
p=j.a.d
r={}
r.a=null
r.a=p
s=h.a
v.push(new A.oK("Registros reales \xb7 OBIS",A.S(A.a([new A.j6(new B.bnm(r,h),new B.bnn(j),"Mapa OBIS",i,y.d),new A.j6(new B.bno(r,h),new B.bnp(),"Estad\xedsticas OBIS",i,y.g)],q),C.r,i,C.f,C.i,0,C.k),new A.ax(s.c,y.a)))
v.push(C.mB)
h=h.a
s=j.a
r=s.e
q=s.r
o=s.w
n=f?172:120
m=s.z
l=s.at
k=s.ax
v.push(B.bLp(r,n,q,x.f,s.ay,i,k,i,l,m,o,h))
return A.S(v,C.F,i,C.f,C.i,0,C.k)}}
B.ao_.prototype={
n(d){var x=A.hn(d,null).d
x.toString
return A.i5(x,new B.bnC(this,x),new A.cv(this.d,null))}}
B.aq_.prototype={
a1(d,e){var x=e.a,w=e.b,v=d.a
v.clipRect(A.b2(new A.i(0,0,0+x,0+w)),$.d4()[1],!0)
v.translate(x*0.27,w*0.38)
d.hr(x*0.8,w*0.9)
$.n()
w=A.m()
x=this.b
w.sae(A.cy(C.j,1,A.a([x.b,x.a,C.C],y.O),C.h4,C.m,null,null,0))
d.lN(w)},
aY(d){return!d.b.k(0,this.b)}}
B.acP.prototype={
n(d){return A.by(new B.b0h(this))}}
var z=a.updateTypes(["q(+at,item(i,kj))","~()","j3(cS,he)","h(h,w5)","d(kj,d)","~(cS{alignment:d?,alignmentPolicy:qA?,curve:jn?,duration:aN?})","~(kj,d{above!d,below!d})","d(d,+at,item(i,kj))","~(ia)","~(nj)","cS(o)","~(du)","Ie(h,d)","~(aN)","al<tY>()","j_(tY)","al<tX>()","j_(tX)"])
B.aW5.prototype={
$2(d,e){return d+e.c},
$S:z+3}
B.aW6.prototype={
$2(d,e){return Math.max(d,e.c)},
$S:z+3}
B.bwz.prototype={
$1(d){return d.a},
$S:1149}
B.bwA.prototype={
$2(d,e){return C.h.bb(d.b,e.b)},
$S:1150}
B.byu.prototype={
$1(d){var x,w,v
for(x=this.a,w=this.b,v=y.y;x.length<=d;)x.push(A.bM(w,!1,!1,v))
return x[d]},
$S:1151}
B.bys.prototype={
$4(d,e,f,g){var x,w,v,u,t,s,r
for(x=e+g,w=this.a,v=d+f,u=e;u<x;++u){t=w.$1(u)
A.f_(d,v,J.c_(t),null,null)
s=A.ah(t)
r=new A.eD(t,d,v,s.j("eD<1>"))
r.kz(t,d,v,s.c)
if(r.v(0,!0))return!1}return!0},
$S:1152}
B.byt.prototype={
$1(d){var x,w,v,u,t,s,r=this,q=r.b,p=Math.min(d.b,q),o=d.a
for(x=r.c,w=r.a;!J.y4(x.$1(w.a),!1);)++w.a
v=w.a
for(w=r.d,q-=p,u=0;!w.$4(u,v,p,o);)if(u<q)++u
else{t=v+1
v=t
u=0}for(q=v+o,w=u+p,s=v;s<q;++s)J.bWr(x.$1(s),u,w,!0)
return new A.i(u,v,w,q)},
$S:1153}
B.b0t.prototype={
$2(d,e){return Math.max(d,e.d)},
$S:1154}
B.b0v.prototype={
$1(d){return d.d>this.a},
$S:142}
B.b0u.prototype={
$1(d){return d.b<this.a},
$S:142}
B.aW8.prototype={
$2(d,e){var x=this,w=null,v=x.b?C.t:C.hW,u=x.a,t=B.bSf(u.c),s=A.di(C.l.B(e?0.5:0.09),1)
return A.fL(A.by(new B.aW7(u,x.c,e,x.d,x.e,x.f,x.r,x.w)),C.cg,w,w,C.Q,new A.av(w,w,w,C.n4,w,t,C.z),v,new A.av(w,w,s,C.n4,w,w,C.z),w,w,w,w,w)},
$S:60}
B.aW7.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l=n.b,k=n.a,j=k.c,i=e.b,h=e.d
l=A.bn(m,new B.ao8(n.c,new A.pY(j,new A.y(i,Math.max(0,h-l-n.d)),0.06,m),m),m,m,m,m,l,m)
h=A.eI(0,D.a71,m,0,0,h*0.4)
x=n.f
w=x.x
v=y.p
u=A.bn(m,A.au(A.a([A.bf(k.e?new A.be(C.V,m,m,new B.anS(k.d,m),m):C.a4,1),A.z(n.e,m,m,m,m,m,w.ee(D.a_A,13),m,m,m,m)],v),C.r,C.f,C.i,8,m),m,m,12,12,9,m)
k=k.d
t=k?22:14
s=k?22:14
r=k?20:12
q=j.d
if(k){k=A.R(d,C.Y,y.w).w
w=A.z(q,m,m,m,m,m,w.ee(C.a9,15),m,m,m,m)
x=x.e
x.toString
k=A.S(A.a([w,new A.jF(A.z(j.Q,m,3,C.b8,m,m,x.r6(C.b.t(k.a.a*0.025,25,32),1.1,-0.3),m,m,m,m),m)],v),C.q,m,C.f,C.i,5,C.k)}else{p=A.K(d).ok
o=p.f.ef(17,1.15)
k=A.z(q,m,m,m,m,m,o.bW(A.mB(d,q,o,i-28)),m,m,m,m)
j=p.z
j.toString
k=A.S(A.a([k,A.z(n.r,m,2,C.b8,m,m,j.b4c(C.bj,13,n.w?C.c_:m,1.3),m,m,m,m)],v),C.q,m,C.f,C.i,3,C.k)}return A.aL(C.I,A.a([l,h,u,A.bn(r,k,m,m,t,s,m,m)],v),C.p,C.aa,m)},
$S:157}
B.bnc.prototype={
$2(d,e){var x=null,w=!this.a.c?x:A.cT(new A.an(D.aoq,new B.bnb(d,this.b,e),y.bw)),v=w==null,u=v?6:9,t=A.b5(10),s=A.a([D.aRu],y.p)
if(!v)s.push(A.z(w,x,1,x,x,x,this.b,x,x,x,x))
return A.cs(x,A.au(s,C.r,C.f,C.N,5,x),C.x,x,x,new A.av(C.o,x,x,t,x,x,C.z),x,x,x,x,new A.Q(6,2,u,2),x,x,x)},
$S:1155}
B.bnb.prototype={
$1(d){return C.b.bV(A.CT(this.a,d,this.b,null,null,1/0,null).a)+35<=this.c.b},
$S:40}
B.bo3.prototype={
$3(d,e,f){return A.jc(A.abr(C.R,f,1+0.07*e),new A.c(5*e,0))},
$S:411}
B.awX.prototype={
$4$above$below(d,e,f,g){var x,w,v,u,t,s=this,r=s.a
r.a=Math.max(r.a+f,C.c.bM(s.c,C.bi)+20)
x=s.e
w=s.d.$2(d,x)
v=s.b
u=s.f
t=r.a
v.b.push(new A.Xk(new A.i(u,t,u+x,t+w),d))
v.c.push(new A.ID(e,r.a))
r.a=r.a+Math.max(g,w+30)},
$S:z+6}
B.awY.prototype={
$1(d){return d.d===this.a.a},
$S:173}
B.ax_.prototype={
$1(d){var x,w,v,u=this,t=u.d,s=u.a.b,r=u.b,q=u.c
for(;;){if(!(r.length!==0&&C.c.ga6(r).a<=d))break
x=C.c.mZ(r,0)
w=C.c.gX(s).b instanceof B.xa?0:180
v=t?96:66
q.$4$above$below(new B.zy(x),x.a,w,v)}},
$S:7}
B.awZ.prototype={
$1(d){return d.b>this.a},
$S:1157}
B.b3X.prototype={
$1(d){var x,w,v,u,t,s=this.a
if(s.c==null)return
x=s.r
x===$&&A.b()
x=x.b
w=x.length
v=0
for(;v<x.length;x.length===w||(0,A.p)(x),++v){u=x[v]
t=u.b
if(t instanceof B.pv&&t.a.a===s.a.f)s.a3H(u.a)}},
$S:2}
B.b44.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=A.P(1/0,e.a,e.b),g=A.P(1/0,e.c,e.d),f=A.ap(d,C.w)
f=f==null?i:f.gam()
x=Math.max(1,(f==null?C.u:f).a4(10)/10)
f=y.w
w=A.nS(A.R(d,C.Y,f).w.a)
v=h/x<600
u=A.R(d,C.ag,f).w.r.d
t=this.a
t.w=u+(v?60*Math.min(x,1.5):0)
s=A.K(d)
r=A.ap(d,C.w)
r=r==null?i:r.gam()
if(r==null)r=C.u
q=new B.aqg(d,s.ok,r,A.R(d,C.Y,f).w.a.a)
r=t.a
s=r.d
r=r.e
p=v?w:w+186*x+10
o=t.r=B.bY0(s,r,h,w,h<600,p,q.gb2())
$.a9.ok$.push(new B.b42(t))
n=new B.b2z(o)
p=t.d
f=A.bo(i,i,i,new B.apX(o,new B.b43(t),A.R(d,C.Y,f).w.a.gmS(),p),C.G)
r=t.a.c
s=t.aM8(o,n,q)
m=o.d
m===$&&A.b()
l=n.gjs()
k=o.c
j=y.p
j=A.a([new A.cv(f,i),new A.iG(A.DQ(p,i,i,!1,A.a([new A.hC(r,i),s,new A.hC(new A.ae(i,u+Math.max(m-l,k[k.length-2].b+g/2-l),i,i),i)],j)),i)],j)
f=t.f
if(v)j.push(A.bn(u+10,new A.be(C.aq,i,i,new B.Vi(f,!0,i),i),i,i,w,w,i,i))
else j.push(A.bn(i,new B.Vi(f,!1,i),i,i,i,w,g-u-176*x,i))
return A.aL(C.I,j,C.p,C.am,i)},
$S:157}
B.b42.prototype={
$1(d){return this.a.a5f()},
$S:2}
B.b43.prototype={
$0(){var x=this.a,w=x.gQs()
x=C.c.gba(x.d.f).at
x.toString
return w-x},
$S:36}
B.b41.prototype={
$1(d){var x=C.c.hE(this.a.b,new B.b4_(d))
return x<0?null:x},
$S:412}
B.b4_.prototype={
$1(d){return B.bMN(d.b).k(0,this.a)},
$S:z+0}
B.b40.prototype={
$2(d,e){return this.a.aM7(this.b.b[e],e,this.c)},
$S:127}
B.b3Z.prototype={
$1(d){if(d)this.b.a3H(this.a.a)},
$S:5}
B.b3Y.prototype={
$0(){return this.b.a.rD(this.a.a)},
$S:0}
B.b_3.prototype={
$2(d,e){return new A.a3(C.hZ,A.by(new B.b_2(this.a,this.b,e)),null)},
$S:65}
B.b_2.prototype={
$2(d,e){var x=null,w=this.c?1.08:1,v=A.R(d,C.B,y.w).w.ax?C.t:C.ch,u=this.a,t=u.b,s=this.b.d
return A.S(A.a([A.yd(C.R,new A.pY(t,u.a,0.05,x),C.fR,v,w),C.bm,A.fF(s.amT(t,e.b),x,x,x,x,C.ay,x),A.fF(s.ajx(u.b),x,x,x,x,x,x)],y.p),C.r,x,C.f,C.i,0,C.k)},
$S:66}
B.b2A.prototype={
$2(d,e){return Math.max(d,e.a.d)},
$S:z+7}
B.b2D.prototype={
$1(d){return d.a.d>this.a},
$S:z+0}
B.b2E.prototype={
$1(d){return d.b instanceof B.pv},
$S:z+0}
B.b2C.prototype={
$1(d){return d.a.b<this.a},
$S:z+0}
B.b2B.prototype={
$1(d){return d.b instanceof B.pv},
$S:z+0}
B.b8Q.prototype={
$3(d,e,f){var x=null,w=A.DW(e).c,v=this.a,u=this.b,t=this.c
return v.d?new A.jF(new A.a3(C.t5,A.fm(C.R,A.au(A.a([A.z(A.c4(C.b.K(e))+" m",x,x,x,x,x,u,x,x,x,x),A.z(w,x,x,x,x,x,t,x,x,x,x)],y.p),C.fQ,C.f,C.i,10,C.a6),C.aS),x),x):v.aL8(d,e,w,u,t)},
$S:1159}
B.aBZ.prototype={
$2(d,e){var x,w,v,u=this.a,t=u.aEB(d,e.b),s=y.p,r=A.a([],s)
for(x=u.e,w=0;w<3;++w){v=D.ao6[w]
r.push(new B.ape(v,x.v(0,v),new B.aBY(u,v),null))}return A.S(A.a([t,D.aAI,A.cK(C.S,r,C.aV,null,C.S,0,4)],s),C.F,null,C.f,C.N,0,C.k)},
$S:66}
B.aBY.prototype={
$0(){return this.a.r.$1(this.b)},
$S:0}
B.aBV.prototype={
$1(d){return d+1},
$S:44}
B.aBW.prototype={
$0(){return 1},
$S:50}
B.aBX.prototype={
$0(){return this.a.f.$1(this.b)},
$S:0}
B.b7f.prototype={
$2(d,e){var x,w,v,u,t,s=null,r=this.a,q=r.r,p=q?D.a9E:D.a9M,o=r.f
if(o)x=C.K.B(0.15)
else x=C.l.B(e?0.08:0)
w=A.b5(14)
q=q?8:12
v=A.a([],y.p)
u=r.d
t=this.b
if(u!=null)v.push(new A.pY(u,t,0,s))
else v.push(A.tR(s,s,t))
t=this.c
v.push(A.bf(A.z(r.c.c,s,s,s,s,s,t,s,s,s,s),1))
v.push(A.z(""+r.e,s,s,s,s,s,t.xR(o?C.K:C.ax,C.aP),s,s,s,s))
return A.cs(s,A.au(v,C.r,C.f,C.i,q,s),C.x,s,D.T2,new A.av(x,s,s,w,s,s,C.z),s,s,s,s,p,s,s,s)},
$S:58}
B.bq4.prototype={
$2(d,e){var x=null,w=C.l.B(e?0.08:0),v=A.b5(14),u=this.a,t=u.d,s=t?C.K:x,r=A.b5(5),q=A.di(t?C.K:C.ax,1.5)
t=t?D.ac0:x
return A.cs(x,A.au(A.a([A.cs(x,t,C.x,x,x,new A.av(s,x,q,r,x,x,C.z),x,16,x,x,x,x,x,16),new A.ch(1,C.ao,A.z(u.c.c,x,x,x,x,x,A.K(d).ok.x.bW(13.5),x,x,x,x),x)],y.p),C.r,C.f,C.N,10,x),C.x,x,C.dz,new A.av(w,x,x,v,x,x,C.z),x,x,x,x,C.jd,x,x,x)},
$S:58}
B.bdt.prototype={
$1(d){var x=this.a
if(x.c!=null)x.wK(!1)},
$S:2}
B.bds.prototype={
$1(d){if(!d)this.a.wK(!1)},
$S:5}
B.bdr.prototype={
$1(d){return this.a.wK(!1)},
$S:42}
B.bdq.prototype={
$2(d,e){var x,w,v,u=null,t=e.a
t=A.eH(e.b,new A.i(0,0,0+t.a,0+t.b))
x=this.a
w=x.a
v=w.c
w=w.e
return new A.jp(new B.bql(t,this.b,this.c,u),A.Sb(new B.a4t(v,w.b,w.c,x.gaMB(),x.gaF8(),u),!1,u,!0,x.d,u,u,u,u,u),u)},
$S:1160}
B.bdp.prototype={
$2(d,e){var x,w=this,v=null,u=A.bQ(e?704643071:352321535),t=A.b5(22),s=A.di(C.bQ,1),r=w.b,q=A.a([new A.ch(1,C.ao,A.z(w.a.a.e.b.c,v,1,C.b8,v,v,r,v,v,v,v),v)],y.p),p=w.c
if(p>0){x=A.b5(10)
q.push(A.cs(v,A.z(""+p,v,v,v,v,v,r.WV(C.C,12,C.cr,1.6666666666666667),C.ay,v,v,v),C.x,v,D.SQ,new A.av(C.K,v,v,x,v,v,C.z),v,v,v,v,D.a9F,v,v,v))}r=w.d?0.5:0
q.push(A.bAC(D.ac4,A.R(d,C.B,y.w).w.ax?C.t:C.ab,r))
return A.cs(v,A.au(q,C.r,C.f,C.N,8,v),C.x,v,C.dz,new A.av(u,v,s,t,v,v,C.z),v,v,v,v,D.a96,v,v,v)},
$S:58}
B.bdC.prototype={
$0(){return this.a.Q=null},
$S:0}
B.bdz.prototype={
$1(d){var x=this.a
if(x.c!=null)x.aFk()},
$S:2}
B.bdB.prototype={
$1(d){return d.a===this.a},
$S:49}
B.bdE.prototype={
$1(d){var x=this.b.a
x.toString
return x.Ea(this.a.a.aj_(d))},
$S:259}
B.bdA.prototype={
$2(d,e){var x,w=null,v=this.a,u=A.a([new A.hC(this.b,w)],y.p),t=this.c
if(t.length===0)u.push(new A.hC(new B.ahV(v.gaAF(),w),w))
else{x=A.nS(A.R(d,C.Y,y.w).w.a)
u.push(new A.oS(new A.Q(x,0,x,0),v.ayS(t,e.b),w))}u.push(new A.hC(new A.ae(w,24+A.R(d,C.ag,y.w).w.r.d,w,w),w))
return new A.iG(A.DQ(v.f,w,w,!1,u),w)},
$S:413}
B.bdv.prototype={
$1(d){return d.a===A.cT(this.a)},
$S:49}
B.bdw.prototype={
$1(d){return d.a!==A.cT(this.a)},
$S:49}
B.bdy.prototype={
$1(d){var x=C.c.hE(this.a,new B.bdu(d))
return x<0?null:x},
$S:412}
B.bdu.prototype={
$1(d){return new A.ax(d.a,y.W).k(0,this.a)},
$S:49}
B.bdx.prototype={
$2(d,e){var x=this,w=x.c,v=w[e],u=C.c.v(x.d,v.a),t=x.a
w=t.b.ad(w[e].a)
return x.b.aZ8(v,e,u,t.a,w)},
$S:127}
B.bdD.prototype={
$0(){return this.a.aa4(this.b)},
$S:0}
B.beR.prototype={
$2(d,e){var x=null,w=this.a.x
w.toString
return A.cx(new A.a3(C.hX,A.z("Quitar filtros",x,x,x,x,x,w.b4a(C.K,e?C.ew:x,C.K,15),x,x,x,x),x),1,1)},
$S:150}
B.beq.prototype={
$0(){return this.a.aaA(this.b)},
$S:0}
B.ber.prototype={
$0(){return this.a.aaA(this.b)},
$S:0}
B.bes.prototype={
$0(){var x=this.a,w=x.d
if(w!=null)w.i()
x.d=this.b},
$S:0}
B.aKN.prototype={
$2(d,e){return this.a.aA4(d,e.b)},
$S:37}
B.aKM.prototype={
$2(d,e){var x=this.a,w=x.d[d]
return new B.Ie(w,e,this.b<600,x.e.$1(w.a),new B.aKL(x,d),null)},
$S:z+12}
B.aKL.prototype={
$0(){var x=this.a
return x.f.$1(x.d[this.b])},
$S:0}
B.beE.prototype={
$2(d,e){var x=this,w=null,v=x.b,u=x.a,t=u.e,s=t?10:14,r=u.c,q=B.bSf(r),p=A.b5(24),o=A.di(C.l.B(e?0.5:0.09),1),n=x.c,m=x.d
t=t?C.b.t(m*0.22,120,190):C.b.t(m*0.32,180,280)
return A.cs(w,A.S(A.a([new A.pY(r,new A.y(n,t),0.04,w),C.bg,new A.jF(new A.eT(new B.beD(u,x.e,n),w),w),C.c5,A.z(r.Q,w,w,w,w,w,x.f.z.ee(C.cm,15),w,w,w,w),D.aTH,C.cZ,new B.ahe(e,w)],y.p),C.q,w,C.f,C.i,0,C.k),C.x,w,w,new A.av(w,w,o,p,w,q,C.z),w,w,w,w,new A.Q(v,s,v,v),w,w,w)},
$S:58}
B.beD.prototype={
$1(d){var x=null,w=this.a.c.d,v=this.b
return A.z(w,x,x,x,x,x,v.bW(A.mB(d,w,v,this.c)),x,x,x,x)},
$S:1162}
B.bhI.prototype={
$1(d){var x=this.a
if(x.c!=null)x.P(new B.bhH(x,this.b))},
$S:2}
B.bhH.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.bhG.prototype={
$4(d,e,f,g){var x=f==null
if(!x)this.a.abZ(!0)
x=x?0:1
return A.h9(e,C.Q,A.R(d,C.B,y.w).w.ax?C.t:C.ch,null,x)},
$S:414}
B.bhF.prototype={
$3(d,e,f){this.a.abZ(!1)
return C.a4},
$S:77}
B.byf.prototype={
$2(d,e){return C.b.bb(d.b,e.b)},
$S:1164}
B.aVa.prototype={
$2(d,e){var x,w,v,u=A.ap(d,C.w)
u=u==null?null:u.gam()
x=this.b
w=this.c
v=y.p
return e.b-this.a.f-18<200*Math.max(1,(u==null?C.u:u).a4(10)/10)?A.S(A.a([x,w],v),C.q,null,C.f,C.i,18,C.k):A.au(A.a([x,A.bf(w,1)],v),C.r,C.f,C.i,18,null)},
$S:114}
B.aV9.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p=A.a([],y.p)
for(x=this.b.e,w=A.d2(x,0,A.eP(3,"count",y.S),A.ah(x).c),v=w.$ti,w=new A.ba(w,w.gI(0),v.j("ba<aC.E>")),u=this.c,t=e.b,s=this.a,v=v.j("aC.E");w.p();){r=w.d
if(r==null)r=v.a(r)
q=r.b
p.push(new A.Bf(q,"Ver en el atlas: "+q,new B.aV8(s,r),!1,!1,u.bW(A.mB(d,q,u,t)),null))}if(x.length>3)p.push(new B.Bz("\u2026",u,null))
return A.cK(C.S,p,C.ce,null,C.S,0,18)},
$S:402}
B.aV8.prototype={
$0(){return this.a.a.$1(this.b.a)},
$S:0}
B.aV7.prototype={
$1(d){return d.b},
$S:1165}
B.aVe.prototype={
$2(d,e){var x=this.a
return x.aA2(this.b,x.c[d],e)},
$S:401}
B.aVd.prototype={
$0(){return this.a.d.$1(this.b)},
$S:0}
B.aVc.prototype={
$2(d,e){var x=null,w=C.l.B(e?0.13:0.05),v=A.b5(14),u=this.a
return A.cs(x,A.S(A.a([new A.ae(x,54,A.cx(new A.Gm(u,new A.y((this.b-20)*0.88,48),x),x,x),x),A.z(u.d,x,x,x,x,x,A.K(d).ok.x.ef(13,1.25),x,x,x,x)],y.p),C.F,x,C.f,C.i,6,C.k),C.x,x,x,new A.av(w,x,x,v,x,x,C.z),x,x,x,x,D.a8z,x,x,x)},
$S:58}
B.aVf.prototype={
$0(){var x=A.el(this.a.a,0,null)
if(x.ghP()==="https")b.G.window.open(x.m(0),"_blank","noopener,noreferrer")
return null},
$S:0}
B.bmy.prototype={
$1(d){return d.a===this.a},
$S:49}
B.bms.prototype={
$1(d){return Math.abs(Math.log(d.y/this.a.y))},
$S:161}
B.bmx.prototype={
$0(){var x=this.a
return x.e=C.b.t(this.b,0,x.a.d.length-1)},
$S:0}
B.bmB.prototype={
$0(){},
$S:0}
B.bmz.prototype={
$1(d){var x,w,v,u={}
u.a=null
x=this.a.y
x.toString
w=B.aMF(x,d).gb1o()
v=w.a
u.a=v
return A.bBJ(w.b-v+1,new B.bmA(u),y.S)},
$S:1166}
B.bmA.prototype={
$1(d){return this.a.a+d},
$S:44}
B.bmF.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=y.w,m=A.nS(A.R(d,C.Y,n).w.a),l=e.b,k=e.d-A.R(d,C.ag,n).w.r.d,j=A.ap(d,C.w)
j=j==null?o:j.gam()
x=(j==null?C.u:j).a4(10)/10
w=l<600?C.b.t(k-185-180*x,180,420):C.b.t(k-120-110*x,230,560)
v=l-2*m
u=new A.y(v,w)
l=A.ap(d,C.w)
l=l==null?o:l.gam()
t=15+19*((l==null?C.u:l).a4(10)/10)
l=this.a
j=l.y
if(J.k(j==null?o:j.b,u)){j=l.y
j=(j==null?o:j.c)!==t}else j=!0
if(j){j=l.a.d
s=new B.aVy(j,u,t,A.a([],y.cY),A.a([],y.n))
s.awZ(j,u,t)
l.y=s}l.z=l.aaN()
n=A.R(d,C.ag,n).w
j=l.a.c
s=A.wl(l.gaXx())
r=y.p
q=A.a([l.aXD()],r)
if(l.a.d.length>1)C.c.H(q,A.a([C.ca,l.aXw()],r))
q.push(C.e3)
p=A.ap(d,C.w)
p=p==null?o:p.gam()
q.push(l.aXE(v>=560*((p==null?C.u:p).a4(10)/10)))
return new A.iG(A.dn(A.S(A.a([j,A.fo(A.cX(!1,o,new A.a3(new A.Q(m,0,m,0),A.S(q,C.F,o,C.f,C.i,0,C.k),o),o,o,o,l.x,!1,o,o,o,l.gaMa(),o,o),o,s)],r),C.F,o,C.f,C.i,0,C.k),C.p,o,C.a2,o,new A.Q(0,0,0,16+n.r.d),o,o,!1,C.Z),o)},
$S:413}
B.bmD.prototype={
$1(d){var x=this.a,w=x.e,v=d.e
v.toString
return x.xe(w-v/90)},
$S:9}
B.bmC.prototype={
$1(d){var x=this.a
return x.xe(C.b.h1(x.e))},
$S:23}
B.bmt.prototype={
$0(){var x=this.a
return x.xe(C.b.h1(x.e)-1)},
$S:0}
B.bmu.prototype={
$1(d){return this.a.xe(C.b.h1(d))},
$S:7}
B.bmv.prototype={
$1(d){var x=this.a.a.d[C.b.K(d)],w=x.y
w=A.r_(w)==null?"menos de 0,1 mm":A.bET(w)
return x.d+", "+w},
$S:21}
B.bmw.prototype={
$0(){var x=this.a
return x.xe(C.b.h1(x.e)+1)},
$S:0}
B.bmE.prototype={
$0(){return this.a.a.rD(this.b)},
$S:0}
B.bnB.prototype={
$2(d,e){var x=null,w=A.bQ(e&&!this.a.e?788529151:352321535),v=this.a
return A.k5(new A.bm(new A.av(w,x,x,x,x,x,C.bX),C.a1,A.cx(new A.G0(v.d,new A.eC(C.et,C.o.B(v.e?0.4:1),20,1.5,0,x),x),x,x),x),44)},
$S:63}
B.bmq.prototype={
$0(){var x,w,v=this,u=v.c,t=v.d,s=v.e,r=0+(u+t+26),q=new A.i(0,0,r,0+s),p=v.f
$.n()
p.dB(q,A.m())
x=A.m()
w=v.r
x.sae(D.Db.eF(new A.i(0,0,0+w.a,0+w.b)))
p.b5(q,x)
x=A.m()
x.a=C.hE
x.sae(A.br(C.j,new A.c(r,0),D.ale,F.up,C.m,null))
p.b5(q,x)
p.a.restore()
x=v.a
t=u+t/2
x.a.eX(p,new A.c(t,s),v.w)
v.b.aXn(p,B.c2T(x.a),t,v.x)},
$S:0}
B.byB.prototype={
$1(d){return d.y>=1.7},
$S:49}
B.aVz.prototype={
$1(d){var x,w,v,u,t,s,r,q
for(x=this.a,w=x.gaYi(),v=w.length,u=0,t=0;t<w.length;w.length===v||(0,A.p)(w),++t){s=w[t]
if(s.Fm(d)){r=s.c
r===$&&A.b()
u=Math.max(u,r)}}q=x.a[d]
return C.h.t(C.b.bV(512*q.y/B.c5w(q).gmS()*u/64)*64,64,512)},
$S:45}
B.bnt.prototype={
$1(d){var x=this.a
if(x.c!=null)x.e.bA()},
$S:2}
B.bns.prototype={
$2(d,e){return this.a.aY_(d,new A.y(A.P(1/0,e.a,e.b),A.P(1/0,e.c,e.d)))},
$S:37}
B.bnq.prototype={
$2(d,e){var x=null,w=e?D.X1:C.nu
return new A.bm(new A.av(w,x,A.di(C.kV,1),x,x,x,C.bX),C.a1,D.Vp,x)},
$S:67}
B.bnl.prototype={
$2(d,e){var x,w=null,v=this.b.e
v.toString
x=v.ef(C.b.t(this.c.a*0.038,30,50),1.1)
v=this.a.a.Q
return A.z(v,w,w,w,w,w,x.bW(A.mB(d,v,x,e.b)),w,w,w,w)},
$S:82}
B.bnm.prototype={
$0(){return B.bwx(this.a.a,this.b.a.c)},
$S:z+14}
B.bnn.prototype={
$1(d){var x,w,v,u,t,s=null,r=A.a([],y.p),q=this.a.a.r
if(q!=null){x=d.c.length!==0
w=q}else{w=s
x=!1}if(x){x=A.a([],y.X)
for(v=d.c,u=v.length,t=0;t<u;++t)x.push(v[t].b)
r.push(new B.F8(x,w,168,s))}r.push(new A.ey("Celdas con registros",""+d.c.length,s))
r.push(D.aZE)
return A.S(r,C.r,s,C.f,C.i,0,C.k)},
$S:z+15}
B.bno.prototype={
$0(){return B.bwy(this.a.a,this.b.a.c)},
$S:z+16}
B.bnp.prototype={
$1(d){var x,w,v,u,t=null,s=y.p,r=A.a([new A.ey("Registros hist\xf3ricos",""+d.b,t)],s),q=d.r,p=q.length
if(p!==0){x=A.a([],s)
for(w=0;w<p;++w){v=q[w]
u=v.a
x.push(new A.ey(""+u+"\u2013"+(u+9),""+v.b,t))}r.push(new A.oK("Por d\xe9cada",A.S(x,C.r,t,C.f,C.i,0,C.k),t))}q=d.w
p=q.length
if(p!==0){s=A.a([],s)
for(w=0;w<p;++w){v=q[w]
s.push(new A.ey("Intervalo desde "+A.x(v.a)+" m",""+v.b,t))}r.push(new A.oK("Por profundidad",A.S(s,C.r,t,C.f,C.i,0,C.k),t))}return A.S(r,C.r,t,C.f,C.i,0,C.k)},
$S:z+17}
B.bnC.prototype={
$2(d,e){var x=this.b.at
return A.jc(e,new A.c(0,x!=null?Math.max(0,x-this.a.c):0))},
$S:84}
B.b0h.prototype={
$2(d,e){var x,w=null,v=this.a,u=v.c,t=A.aV(w,w,w,w,w,w,w,w,w,A.bLo(d,!1),u),s=A.ap(d,C.w)
s=s==null?w:s.gam()
x=A.dp(w,w,w,w,t,C.af,C.W,w,s==null?C.u:s,C.ai)
x.cU()
t=x.b.c
x.i()
t=t<=e.b-36?w:"Volver"
return A.mm(u,w,w,!1,w,v.d,t,!0)},
$S:1167};(function aliases(){var x=B.a_L.prototype
x.avj=x.ap
x.avi=x.i
x=B.a0v.prototype
x.awg=x.i})();(function installTearOffs(){var x=a._static_2,w=a._instance_0u,v=a._instance_2u,u=a._instance_1u,t=a.installInstanceTearOff,s=a.installStaticTearOff
x(B,"cju","bY1",4)
var r
w(r=B.Ut.prototype,"ghD","d4",1)
w(r,"gaBY","a5f",1)
v(B.aqg.prototype,"gb2","b7I",4)
w(r=B.W6.prototype,"gaTq","aTr",1)
u(r,"gaMB","aMC",8)
u(r,"gaF8","aF9",9)
v(r,"gaME","aMF",2)
u(r=B.W7.prototype,"gSw","Sx",10)
u(r,"gSy","aa4",11)
w(r,"gaAF","aAG",1)
u(r=B.Z3.prototype,"gaXB","aXC",13)
v(r,"gaMa","aMb",2)
t(r,"gaXx",0,1,null,["$5$alignment$alignmentPolicy$curve$duration","$1","$2$alignmentPolicy","$4$alignment$curve$duration"],["IR","aXy","aXz","aXA"],5,0,0)
s(B,"ccg",1,null,["$5$alignment$alignmentPolicy$curve$duration","$1","$2$alignmentPolicy","$4$alignment$curve$duration"],["bnr",function(d){var q=null
return B.bnr(d,q,q,q,q)},function(d,e){return B.bnr(d,null,e,null,null)},function(d,e,f,g){return B.bnr(d,e,null,f,g)}],5,0)
v(B.Z8.prototype,"gaXY","aXZ",2)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inherit,u=a.inheritMany
v(B.alp,E.aao)
v(B.aOV,B.alp)
v(B.a8p,A.Cf)
u(A.Z,[B.aas,B.aVO,B.aVN,B.w5,B.tY,B.tX,B.kj,B.awW,B.aqg,B.aDG,B.aVy,B.a7s])
v(B.Gp,A.iP)
v(B.Qq,A.qv)
v(B.a2I,A.bl)
v(B.RE,A.qH)
u(A.w,[B.aaB,B.aaD,B.anS,B.ao8,B.aql,B.ahi,B.acl,B.Vi,B.a4t,B.afr,B.ape,B.ahV,B.a6M,B.Ie,B.ahe,B.Vv,B.Bz,B.aa2,B.aa4,B.aa5,B.aa3,B.Zj,B.ao_,B.acP])
v(B.nj,A.xj)
u(A.rJ,[B.aW5,B.aW6,B.bwA,B.b0t,B.aW8,B.aW7,B.bnc,B.b44,B.b40,B.b_3,B.b_2,B.b2A,B.aBZ,B.b7f,B.bq4,B.bdq,B.bdp,B.bdA,B.bdx,B.beR,B.aKN,B.aKM,B.beE,B.byf,B.aVa,B.aV9,B.aVe,B.aVc,B.bmF,B.bnB,B.bns,B.bnq,B.bnl,B.bnC,B.b0h])
u(A.l_,[B.bwz,B.byu,B.bys,B.byt,B.b0v,B.b0u,B.bnb,B.bo3,B.awX,B.awY,B.ax_,B.awZ,B.b3X,B.b42,B.b41,B.b4_,B.b3Z,B.b2D,B.b2E,B.b2C,B.b2B,B.b8Q,B.aBV,B.bdt,B.bds,B.bdr,B.bdz,B.bdB,B.bdE,B.bdv,B.bdw,B.bdy,B.bdu,B.beD,B.bhI,B.bhG,B.bhF,B.aV7,B.bmy,B.bms,B.bmz,B.bmA,B.bmD,B.bmC,B.bmu,B.bmv,B.byB,B.aVz,B.bnt,B.bnn,B.bnp])
u(B.aVN,[B.aud,B.b2y])
u(B.aVO,[B.b0s,B.b2z])
u(B.kj,[B.xa,B.zy,B.pv])
u(A.X,[B.LU,B.Oo,B.Or,B.F8,B.PA,B.Rx,B.V4,B.RL])
u(A.a0,[B.a_L,B.W6,B.W7,B.ahx,B.aj9,B.a0v,B.afu,B.Z8])
v(B.Ut,B.a_L)
u(A.rI,[B.b43,B.b3Y,B.aBY,B.aBW,B.aBX,B.bdC,B.bdD,B.beq,B.ber,B.bes,B.aKL,B.bhH,B.aV8,B.aVd,B.aVf,B.bmx,B.bmB,B.bmt,B.bmw,B.bmE,B.bmq,B.bnm,B.bno])
u(A.vg,[B.aem,B.apX,B.anp,B.aq_])
v(B.bql,A.aa9)
v(B.Z3,B.a0v)
v(B.bgf,A.a4D)
x(B.alp,E.a1X)
w(B.a_L,A.hi)
w(B.a0v,A.dW)})()
A.ZW(b.typeUniverse,JSON.parse('{"a8p":{"O":[],"b4":["O"],"N":[],"aG":[]},"Gp":{"iP":[],"tW":[],"fM":["O"],"oq":[],"e5":[]},"Qq":{"qv":[],"cV":[],"aA":["O","iP"],"N":[],"aG":[],"aA.1":"iP","aA.0":"O"},"a2I":{"bl":[],"aE":[],"e":[]},"RE":{"qH":[],"aE":[],"e":[]},"aaB":{"w":[],"e":[]},"aaD":{"w":[],"e":[]},"anS":{"w":[],"e":[]},"ao8":{"w":[],"e":[]},"xa":{"kj":[]},"zy":{"kj":[]},"pv":{"kj":[]},"LU":{"X":[],"e":[]},"Ut":{"a0":["LU"]},"aql":{"w":[],"e":[]},"ahi":{"w":[],"e":[]},"aem":{"a_":[]},"acl":{"w":[],"e":[]},"apX":{"a_":[]},"Vi":{"w":[],"e":[]},"a4t":{"w":[],"e":[]},"afr":{"w":[],"e":[]},"ape":{"w":[],"e":[]},"Oo":{"X":[],"e":[]},"W6":{"a0":["Oo"]},"Or":{"X":[],"e":[]},"W7":{"a0":["Or"]},"ahV":{"w":[],"e":[]},"F8":{"X":[],"e":[]},"ahx":{"a0":["F8"]},"Ie":{"w":[],"e":[]},"a6M":{"w":[],"e":[]},"ahe":{"w":[],"e":[]},"PA":{"X":[],"e":[]},"aj9":{"a0":["PA"]},"Vv":{"w":[],"e":[]},"Bz":{"w":[],"e":[]},"aa2":{"w":[],"e":[]},"aa4":{"w":[],"e":[]},"aa5":{"w":[],"e":[]},"aa3":{"w":[],"e":[]},"Rx":{"X":[],"e":[]},"V4":{"X":[],"e":[]},"Z3":{"a0":["Rx"]},"Zj":{"w":[],"e":[]},"afu":{"a0":["V4"]},"anp":{"a_":[]},"RL":{"X":[],"e":[]},"Z8":{"a0":["RL"]},"ao_":{"w":[],"e":[]},"aq_":{"a_":[]},"acP":{"w":[],"e":[]}}'))
var y=(function rtii(){var x=A.ac
return{V:x("cS"),O:x("r<f>"),J:x("r<cS>"),R:x("r<fP>"),H:x("r<qa>"),k:x("r<M<q>>"),I:x("r<w5>"),u:x("r<a7s>"),v:x("r<df>"),Q:x("r<+at,item(i,kj)>"),m:x("r<+(du,d)>"),L:x("r<+(o,o)>"),M:x("r<+depth,y(d,d)>"),A:x("r<+fromM,records(d,h)>"),Y:x("r<+decade,records(h,h)>"),_:x("r<+h,w(h,h)>"),B:x("r<+records,sssPsu(h,d)>"),F:x("r<+records,sstC(h,d)>"),c:x("r<+records,year(h,h)>"),X:x("r<+east,north,south,west(d,d,d,d)>"),T:x("r<i>"),r:x("r<dt>"),e:x("r<wO>"),cY:x("r<y>"),cS:x("r<du>"),s:x("r<o>"),p:x("r<e>"),n:x("r<d>"),t:x("r<h>"),z:x("bg<a0<X>>"),j:x("M<@>"),P:x("bp<o,@>"),f:x("bp<@,@>"),w:x("kt"),E:x("w5"),g:x("j6<tX>"),d:x("j6<tY>"),c8:x("+(du,d)"),ar:x("+fromM,records(d,h)"),aK:x("+decade,records(h,h)"),al:x("+records,sssPsu(h,d)"),cR:x("+records,sstC(h,d)"),a9:x("+records,year(h,h)"),x:x("O"),cz:x("cV"),q:x("jJ"),l:x("Gp"),aO:x("AY"),D:x("iP"),U:x("du"),b:x("tX"),Z:x("tY"),a0:x("nj"),N:x("o"),be:x("aM<d>"),bX:x("fG"),h:x("ax<kk>"),aS:x("ax<+(kq,ia)>"),o:x("ax<+(o,d)>"),W:x("ax<o>"),a:x("ax<h>"),aJ:x("h7<d>"),G:x("b_<d>"),bw:x("an<o>"),y:x("q"),i:x("d"),bJ:x("@"),S:x("h"),d0:x("Dz?"),C:x("ia?"),aL:x("M<@>?"),cM:x("Z?"),K:x("fG?"),b9:x("~")}})();(function constants(){var x=a.makeConstList
D.SQ=new A.a7(20,1/0,20,1/0)
D.T2=new A.a7(0,1/0,54,1/0)
D.a20=new A.f(1,0.0392156862745098,0.37254901960784315,0.5254901960784314,C.d)
D.Wh=new A.f(1,0.011764705882352941,0.12549019607843137,0.24705882352941178,C.d)
D.asa=x([D.a20,C.rx,D.Wh],y.O)
D.Db=new A.cC(C.a8,C.a7,C.m,D.asa,F.up,null)
D.To=new A.av(null,null,null,C.n3,null,D.Db,C.z)
D.UI=new B.aOV()
D.aRv=new A.eC(C.hr,C.l,20,1.5,0,null)
D.Vp=new A.iX(C.R,1,1,D.aRv,null)
D.X1=new A.f(1,0.10588235294117647,0.1450980392156863,0.18823529411764706,C.d)
D.YQ=new A.f(0.9803921568627451,0.0392156862745098,0.06666666666666667,0.11764705882352941,C.d)
D.a_A=new A.f(0.788235294117647,1,1,1,C.d)
D.zV=new A.f(1,0.8352941176470589,0.9019607843137255,0.9333333333333333,C.d)
D.a2K=new A.f(0.25882352941176473,1,1,1,C.d)
D.akM=new A.cC(C.a8,C.a7,C.m,G.E2,C.Eb,null)
D.Tb=new A.av(null,null,null,null,null,D.akM,C.z)
D.a71=new A.bm(D.Tb,C.a1,null,null)
D.VO=new A.f(1,0.01568627450980392,0.08627450980392157,0.22745098039215686,C.d)
D.Tn=new A.av(D.VO,null,null,null,null,null,C.bX)
D.a72=new A.bm(D.Tn,C.a1,null,null)
D.a8v=new A.Q(0,9,0,0)
D.a8z=new A.Q(10,8,10,10)
D.a8G=new A.Q(14,12,14,12)
D.a96=new A.Q(18,6,14,6)
D.a9c=new A.Q(20,13,20,13)
D.a9r=new A.Q(24,60,24,60)
D.a9E=new A.Q(4,6,8,6)
D.a9F=new A.Q(5,0,5,0)
D.a9M=new A.Q(8,6,12,6)
D.aaM=new A.bU("Estad\xedsticas OBIS no v\xe1lidas",null,null)
D.abf=new A.bU("Malla OBIS sin FeatureCollection v\xe1lida",null,null)
D.ac0=new A.fr(C.C_,13,C.C,null,null,null)
D.ac4=new A.fr(C.og,20,C.o,null,null,null)
D.a53=new A.f(0.8784313725490196,0,0,0,C.d)
D.ale=x([C.T,D.a53,C.ah],y.O)
D.aTJ=new B.nj("Dan luz",0,"luz")
D.aTI=new B.nj("Amenazadas",1,"amenazada")
D.aTK=new B.nj("De m\xe1s de 4 metros",2,"grande")
D.ao6=x([D.aTJ,D.aTI,D.aTK],A.ac("r<nj>"))
D.aoq=x(["M\xedralo por dentro, capa a capa","M\xedralo por dentro"],y.s)
D.a5k=new A.f(0.6666666666666666,0,0,0,C.d)
D.Ts=new A.f7(0,C.bh,D.a5k,G.Jt,60)
D.ar2=x([D.Ts],A.ac("r<f7>"))
D.asZ=x([C.eS,C.eT],A.ac("r<qA>"))
D.aRj=new A.dt(G.zy,C.j,14)
D.atj=x([D.aRj],y.r)
D.al4=x([0,1],y.t)
D.al6=x([0,2,1],y.t)
D.al7=x([0,2,1,3],y.t)
D.au7=x([D.al4,D.al6,D.al7],A.ac("r<M<h>>"))
D.aR7=new A.dt(C.C,C.dZ,8)
D.oL=x([D.aR7],y.r)
D.axP={caballito:0,carabela:1,gallina:2,isopodo:3,lophelia:4,maerl:5,magnapinna:6,melena:7,noctiluca:8,pinguino:9,regadera:10,sargazo:11,sifonoforo:12,thalassia:13,umbellula:14,yeti:15}
D.uQ=new A.bH(D.axP,[327,236,399,268,360,289,187,375,338,357,165,415,243,381,174,365],A.ac("bH<o,d>"))
D.a7s=new A.yO(1,null,null,C.bQ,null)
D.aAI=new A.a3(C.nS,D.a7s,null)
D.arw=x([C.nr,C.rj],y.O)
D.akP=new A.cC(C.a8,C.a7,C.m,D.arw,null,null)
D.T7=new A.av(null,null,null,null,null,D.akP,C.z)
D.a73=new A.bm(D.T7,C.a1,null,null)
D.ack=new A.mR(!0,D.a73,null)
D.aCc=new A.hj(0,null,0,0,null,24,D.ack,null)
D.NK=new A.j(C.et,0)
D.aGm=new A.j(C.mt,0)
D.aH_=new A.j(C.et,1)
D.aPh=new E.a97(20)
D.aPj=new E.QJ(12,0,0)
D.OY=new A.d5(C.bB,0,A.ac("d5<h>"))
D.aRr=new A.eC(C.pG,C.C,20,1.5,0,null)
D.aRu=new A.eC(C.pG,C.C,15,1.9,0,null)
D.aSL=new A.y(38,28)
D.aSQ=new A.y(52,36)
D.aTH=new B.aaB(null)
D.aV_=new A.cZ(" \xb7 ",null,null,C.ar,null,null,null,null,null,null,null)
D.aXD=new A.L(!0,C.bj,null,null,null,null,null,C.aP,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aZE=new A.bW("Son lugares de observaci\xf3n, no una estimaci\xf3n de abundancia.",null,null,null,null,null,null,null,null,null,null,null)
D.b1k=new B.aem(null)
D.b1C=new B.Vv("D\xf3nde vive",null)
D.b1D=new B.Vv("Viven a una profundidad parecida",null)})()};
(a=>{a["er4MfSb0eI90TCEi73a3y9cW9sg="]=a.current})($__dart_deferred_initializers__);