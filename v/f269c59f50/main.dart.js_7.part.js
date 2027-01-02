((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,F,B={aRH:function aRH(){},an5:function an5(){},abN:function abN(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},aYz:function aYz(){},aYy:function aYy(){},H4:function H4(d,e,f){var _=this
_.b=_.w=null
_.c=!1
_.yJ$=d
_.dc$=e
_.aS$=f
_.a=null},Rm:function Rm(d,e,f,g,h,i,j){var _=this
_.aA=d
_.y1=e
_.y2=f
_.eg$=g
_.aD$=h
_.dd$=i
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
_.dx=$},SF:function SF(d,e,f){this.f=d
this.d=e
this.a=f},nq:function nq(d,e,f){this.c=d
this.a=e
this.b=f},
c7K(d,e,f,g){var x=A.jb(e,y.E)
C.c.eA(e,0,new B.aYR())
C.c.eA(e,0,new B.aYS())
return new B.uc(x)},
c7J(d){var x,w,v,u,t,s,r,q=y.S,p=A.J(q,q)
for(q=d.length,x=0;x<d.length;d.length===q||(0,A.p)(d),++x){w=d[x]
v=C.h.b6(w.b,10)*10
u=p.h(0,v)
if(u==null)u=0
p.v(0,v,u+w.a)}q=p.$ti.j("bh<1>")
t=A.a3(new A.bh(p,q),q.j("U.E"))
C.c.iv(t)
q=A.a([],y.Y)
for(u=t.length,x=0;x<t.length;t.length===u||(0,A.p)(t),++x){s=t[x]
r=p.h(0,s)
r.toString
q.push(new A.aly(s,r))}return q},
bCc(d,e){var x=0,w=A.G(y.Z),v,u,t,s,r,q,p,o,n,m
var $async$bCc=A.H(function(f,g){if(f===1)return A.D(g,w)
for(;;)switch(x){case 0:o=C.h.q(3,1,6)
if(e<=0)A.Y(A.iK(e,"aphiaId","Debe ser positivo"))
n=C.aP
m=C.ao
x=3
return A.t(A.ex(d,A.hm("https","api.obis.org","/v3/occurrence/grid/"+C.h.q(o,1,6),A.aR(["taxonid",""+e],y.N,y.bJ)),C.bs,4194304,C.jy),$async$bCc)
case 3:u=n.dO(m.dB(g.a),null)
t=y.P
if(!t.b(u)||!y.j.b(u.h(0,"features")))throw A.v(D.adZ)
s=A.a([],y.I)
for(r=J.a4(y.j.a(u.h(0,"features")));r.p();){q=r.gC()
if(!t.b(q))continue
p=B.cd0(q)
if(p!=null)s.push(p)}t=Date.now()
v=B.c7K(e,s,new A.b4(t,0,!1).ca(),o)
x=1
break
case 1:return A.E(v,w)}})
return A.F($async$bCc,w)},
bCd(f1,f2){var x=0,w=A.G(y.b),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0
var $async$bCd=A.H(function(f4,f5){if(f4===1)return A.D(f5,w)
for(;;)switch(x){case 0:if(f2<=0)throw A.v(A.iK(f2,"aphiaId","Debe ser positivo"))
c2=y.N
c3=A.aR(["taxonid",""+f2],c2,c2)
c4=A.hm("https","api.obis.org","/v3/statistics",c3)
c5=A.hm("https","api.obis.org","/v3/statistics/years",c3)
c6=A.hm("https","api.obis.org","/v3/statistics/env",c3)
u=null
t=null
c2=y.bX
c7=y.K
x=3
return A.t(A.bHr(new A.aa(A.ex(f1,c4,C.bs,65536,C.d4).ci(new B.bCe(),c2),B.au_(f1,c5,262144),B.au_(f1,c6,262144)),c2,c7,c7),$async$bCd)
case 3:c8=f5
c9=c8.a
u=c8.b
t=c8.c
d0=C.aP.dO(C.ao.dB(c9),null)
c2=y.P
if(!c2.b(d0)||typeof d0.h(0,"records")!="number")throw A.v(D.adv)
d1=C.b.dt(A.ck(d0.h(0,"records")))
c7=A.bxW(d0.h(0,"datasets"))
if(c7!=null)C.b.dt(c7)
d2=d0.h(0,"yearrange")
c7=y.j
d3=null
d4=!1
d5=null
d6=!1
if(c7.b(d2)){d7=J.aV(d2)
if(d7.gI(d2)===2){d8=d7.h(d2,0)
d4=typeof d8=="number"
if(d4){A.ck(d8)
d3=d7.h(d2,1)
d6=typeof d3=="number"
d5=d8}}}if(d6){d9=A.ck(d4?d3:J.bQ(d2,1))
if(isFinite(d5)&&isFinite(d9)){J.al(d5)
C.b.dt(d9)}}s=A.a([],y.c)
if(u!=null)try{r=C.aP.dO(C.ao.dB(u),null)
if(c7.b(r)){for(d6=J.a4(r),d7=y.f;d6.p();){q=d6.gC()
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
e1=e2}if(e1==null)e1=p.af("year")
else e1=!0
if(e1){if(n)e1=o
else{n=!0
e2=p.h(0,"year")
o=e2
e1=e2}if(typeof e1=="number"){if(n)e1=o
else{n=!0
e2=p.h(0,"year")
o=e2
e1=e2}k=A.ck(e1)
if(l)e1=m
else{l=!0
e3=p.h(0,"records")
m=e3
e1=e3}if(e1==null)e1=p.af("records")
else e1=!0
if(e1){if(l)e1=m
else{l=!0
e3=p.h(0,"records")
m=e3
e1=e3}if(typeof e1=="number"){if(l)e0=m
else{l=!0
e3=p.h(0,"records")
m=e3
e0=e3}j=A.ck(e0)
e0=isFinite(k)&&isFinite(j)&&j>=0}}}}}if(e0){e0=J.al(k)
J.ed(s,new A.am1(J.al(j),e0))}}J.avb(s,new B.bCf())}}catch(f3){}i=A.a([],y.v)
h=A.a([],y.F)
g=A.a([],y.A)
if(t!=null)try{f=C.aP.dO(C.ao.dB(t),null)
if(c2.b(f)){if(c7.b(f.h(0,"depth")))for(c2=J.a4(c7.a(f.h(0,"depth"))),d6=y.f;c2.p();){e=c2.gC()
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
e0=e5}if(e0==null)e0=d.af("from")
else e0=!0
if(e0){if(a1)e0=a0
else{a1=!0
e5=d.h(0,"from")
a0=e5
e0=e5}if(typeof e0=="number"){if(a1)e0=a0
else{a1=!0
e5=d.h(0,"from")
a0=e5
e0=e5}a4=A.ck(e0)
if(a3)e0=a2
else{a3=!0
e6=d.h(0,"records")
a2=e6
e0=e6}if(e0==null)e0=d.af("records")
else e0=!0
if(e0){if(a3)e0=a2
else{a3=!0
e6=d.h(0,"records")
a2=e6
e0=e6}if(typeof e0=="number"){if(a3)d7=a2
else{a3=!0
e6=d.h(0,"records")
a2=e6
d7=e6}a5=A.ck(d7)
d7=isFinite(a4)&&isFinite(a5)&&a5>=0}}}}}if(d7)J.ed(i,new A.alE(a4,J.al(a5)))}if(c7.b(f.h(0,"sst")))for(c2=J.a4(c7.a(f.h(0,"sst"))),d6=y.f;c2.p();){a6=c2.gC()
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
e0=e7}if(e0==null)e0=a7.af("sst")
else e0=!0
if(e0){if(a9)e0=a8
else{a9=!0
e7=a7.h(0,"sst")
a8=e7
e0=e7}if(typeof e0=="number"){if(a9)e0=a8
else{a9=!0
e7=a7.h(0,"sst")
a8=e7
e0=e7}b2=A.ck(e0)
if(b1)e0=b0
else{b1=!0
e8=a7.h(0,"records")
b0=e8
e0=e8}if(e0==null)e0=a7.af("records")
else e0=!0
if(e0){if(b1)e0=b0
else{b1=!0
e8=a7.h(0,"records")
b0=e8
e0=e8}if(typeof e0=="number"){if(b1)d7=b0
else{b1=!0
e8=a7.h(0,"records")
b0=e8
d7=e8}b3=A.ck(d7)
d7=isFinite(b2)&&isFinite(b3)&&b3>=0}}}}}if(d7){d7=b2
J.ed(h,new A.am0(J.al(b3),d7))}}if(c7.b(f.h(0,"sss")))for(c2=J.a4(c7.a(f.h(0,"sss"))),c7=y.f;c2.p();){b4=c2.gC()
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
d7=e9}if(d7==null)d7=b5.af("sss")
else d7=!0
if(d7){if(b7)d7=b6
else{b7=!0
e9=b5.h(0,"sss")
b6=e9
d7=e9}if(typeof d7=="number"){if(b7)d7=b6
else{b7=!0
e9=b5.h(0,"sss")
b6=e9
d7=e9}c0=A.ck(d7)
if(b9)d7=b8
else{b9=!0
f0=b5.h(0,"records")
b8=f0
d7=f0}if(d7==null)d7=b5.af("records")
else d7=!0
if(d7){if(b9)d7=b8
else{b9=!0
f0=b5.h(0,"records")
b8=f0
d7=f0}if(typeof d7=="number"){if(b9)d6=b8
else{b9=!0
f0=b5.h(0,"records")
b8=f0
d6=f0}c1=A.ck(d6)
d6=isFinite(c0)&&isFinite(c1)&&c1>=0}}}}}if(d6){d6=c0
J.ed(g,new A.am_(J.al(c1),d6))}}}}catch(f3){}c2=s
c7=Date.now()
new A.b4(c7,0,!1).ca()
A.jb(c2,y.a9)
c2=A.jb(B.c7J(c2),y.aK)
c7=A.jb(i,y.ar)
A.jb(h,y.cR)
A.jb(g,y.al)
v=new B.ub(d1,c2,c7)
x=1
break
case 1:return A.E(v,w)}})
return A.F($async$bCd,w)},
au_(d,e,f){return B.ce_(d,e,f)},
ce_(d,e,f){var x=0,w=A.G(y.K),v,u=2,t=[],s,r,q,p,o
var $async$au_=A.H(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:u=4
s=null
x=7
return A.t(A.ex(d,e,C.bs,f,C.d4),$async$au_)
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
return A.F($async$au_,w)},
cd0(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=d.h(0,"properties"),h=d.h(0,"geometry"),g=y.P
if(!g.b(i)||!g.b(h))return j
x=i.h(0,"n")
if(typeof x!="number"||!isFinite(x)||x<=0)return j
w=h.h(0,"coordinates")
if(J.k(h.h(0,"type"),"Polygon")&&y.j.b(w)&&J.ho(w))v=y.aL.a(J.mN(w))
else{g=!1
if(J.k(h.h(0,"type"),"Point"))if(y.j.b(w)){g=J.aV(w)
g=g.gI(w)>=2&&typeof g.h(w,0)=="number"&&typeof g.h(w,1)=="number"}if(g){g=J.aV(w)
u=A.ck(g.h(w,0))
t=A.ck(g.h(w,1))
if(!isFinite(u)||!isFinite(t)||t<-90||t>90)return j
s=u>=-180&&u<180?u:C.b.F(u+180,360)-180
return new B.wr(new A.CK([s,t,t,s]),C.b.dt(x))}v=j}if(v==null||J.c3(v)<3)return j
for(g=J.a4(v),r=y.j,q=1/0,p=-1/0,o=1/0,n=-1/0;g.p();){m=g.gC()
if(r.b(m)){l=J.aV(m)
l=l.gI(m)<2||typeof l.h(m,0)!="number"||typeof l.h(m,1)!="number"}else l=!0
if(l)continue
l=J.aV(m)
u=A.ck(l.h(m,0))
t=A.ck(l.h(m,1))
if(!isFinite(u)||!isFinite(t))continue
if(t<q)q=t
if(t>p)p=t
if(u<o)o=u
if(u>n)n=u}if(!isFinite(q)||!isFinite(o)||q<-90||p>90)return j
g=o+n
if(n-o>180)C.b.F((g+360)/2+180,360)
else{k=g/2
if(!(k>=-180&&k<180))C.b.F(k+180,360)}return new B.wr(new A.CK([n,p,q,o]),C.b.dt(x))},
wr:function wr(d,e){this.b=d
this.c=e},
uc:function uc(d){this.c=d},
aYR:function aYR(){},
aYS:function aYS(){},
ub:function ub(d,e,f){this.b=d
this.r=e
this.w=f},
bCe:function bCe(){},
bCf:function bCf(){},
che(d,e){var x,w={},v=new B.bEb(A.a([],y.k),e),u=w.a=0,t=new B.bEa(w,e,v,new B.bE9(v)),s=A.a([],y.T)
for(x=d.length;u<d.length;d.length===x||(0,A.p)(d),++u)s.push(t.$1(d[u]))
return s},
bYe(d){var x=d.x
return new A.co(C.a6,C.ab,C.n,A.a([A.va(x*0.45),A.va(x*1.5)],y.O),null,null)},
bEb:function bEb(d,e){this.a=d
this.b=e},
bE9:function bE9(d){this.a=d},
bEa:function bEa(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
awt:function awt(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
b3n:function b3n(d){this.a=d},
b3o:function b3o(){},
b3q:function b3q(d){this.a=d},
b3p:function b3p(d){this.a=d},
abX:function abX(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aYU:function aYU(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
aYT:function aYT(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
apG:function apG(d,e){this.c=d
this.a=e},
bs9:function bs9(d,e){this.a=d
this.b=e},
bs8:function bs8(d,e,f){this.a=d
this.b=e
this.c=f},
apZ:function apZ(d,e,f){this.c=d
this.d=e
this.a=f},
btf:function btf(){},
c31(d,e,f,g,h,i,j){var x=new B.azh(A.a([],y.Q),A.a([],y.M))
x.axE(d,e,f,g,h,i,j,{})
return x},
c32(d,e){A:{break A}return 78},
ku:function ku(){},
xz:function xz(d){this.a=d},
A0:function A0(d){this.a=d},
pD:function pD(d,e){this.a=d
this.b=e},
azh:function azh(d,e){var _=this
_.a=$
_.b=d
_.c=e
_.d=$},
azi:function azi(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
azj:function azj(d){this.a=d},
azl:function azl(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
azk:function azk(d){this.a=d},
bSI(d){var x
A:{if(d instanceof B.xz){x=new A.au(d.a,y.h)
break A}if(d instanceof B.A0){x=new A.au(d.a.b,y.W)
break A}if(d instanceof B.pD){x=new A.au(d.a.a,y.W)
break A}x=null}return x},
MC:function MC(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
VA:function VA(d,e,f){var _=this
_.d=d
_.e=e
_.f=f
_.r=$
_.w=0
_.c=_.a=null},
b6R:function b6R(d){this.a=d},
b6Z:function b6Z(d){this.a=d},
b6X:function b6X(d){this.a=d},
b6Y:function b6Y(d){this.a=d},
b6W:function b6W(d){this.a=d},
b6U:function b6U(d){this.a=d},
b6V:function b6V(d,e,f){this.a=d
this.b=e
this.c=f},
b6T:function b6T(d,e){this.a=d
this.b=e},
b6S:function b6S(d,e){this.a=d
this.b=e},
asg:function asg(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
asl:function asl(d,e,f){this.c=d
this.d=e
this.a=f},
aiP:function aiP(d,e,f){this.c=d
this.d=e
this.a=f},
afO:function afO(d){this.a=d},
adK:function adK(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
b1X:function b1X(d,e){this.a=d
this.b=e},
b1W:function b1W(d,e,f){this.a=d
this.b=e
this.c=f},
b5w:function b5w(d){this.a=d
this.b=$},
b5x:function b5x(){},
b5A:function b5A(d){this.a=d},
b5B:function b5B(){},
b5z:function b5z(d){this.a=d},
b5y:function b5y(){},
b5v:function b5v(d){this.a=d},
arT:function arT(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.e=$
_.a=g},
Wq:function Wq(d,e,f){this.c=d
this.d=e
this.a=f},
bc3:function bc3(d,e,f){this.a=d
this.b=e
this.c=f},
a0Y:function a0Y(){},
a5N:function a5N(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aEq:function aEq(d){this.a=d},
aEp:function aEp(d,e){this.a=d
this.b=e},
aEm:function aEm(){},
aEn:function aEn(){},
aEo:function aEo(d,e){this.a=d
this.b=e},
agT:function agT(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
bar:function bar(d,e,f){this.a=d
this.b=e
this.c=f},
ar4:function ar4(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bvi:function bvi(d){this.a=d},
P9:function P9(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
Xg:function Xg(d){this.d=d
this.c=this.a=null},
bh2:function bh2(d){this.a=d},
bh1:function bh1(d){this.a=d},
bh0:function bh0(d){this.a=d},
bh_:function bh_(d,e,f){this.a=d
this.b=e
this.c=f},
bgZ:function bgZ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bvI:function bvI(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
Pc:function Pc(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
Xh:function Xh(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=null
_.Q=_.z=$
_.c=_.a=null},
bhb:function bhb(d){this.a=d},
bh8:function bh8(d){this.a=d},
bha:function bha(d){this.a=d},
bhd:function bhd(d,e){this.a=d
this.b=e},
bh9:function bh9(d,e,f){this.a=d
this.b=e
this.c=f},
bh4:function bh4(d){this.a=d},
bh5:function bh5(d){this.a=d},
bh7:function bh7(d){this.a=d},
bh3:function bh3(d){this.a=d},
bh6:function bh6(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bhc:function bhc(d,e){this.a=d
this.b=e},
aju:function aju(d,e){this.c=d
this.a=e},
bio:function bio(d){this.a=d},
FT:function FT(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aj5:function aj5(){var _=this
_.c=_.a=_.f=_.e=_.d=null},
bhY:function bhY(d,e){this.a=d
this.b=e},
bhZ:function bhZ(d,e){this.a=d
this.b=e},
bi_:function bi_(d,e){this.a=d
this.b=e},
aGb:function aGb(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.d=$
_.e=null
_.f=0
_.y=_.x=_.w=_.r=$},
a89:function a89(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aNF:function aNF(d){this.a=d},
aNE:function aNE(d,e){this.a=d
this.b=e},
aND:function aND(d,e){this.a=d
this.b=e},
IS:function IS(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bib:function bib(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bia:function bia(d,e,f){this.a=d
this.b=e
this.c=f},
aiK:function aiK(d,e){this.c=d
this.a=e},
Qs:function Qs(d,e,f){this.c=d
this.d=e
this.a=f},
akM:function akM(){this.c=this.a=this.d=null},
blC:function blC(d,e){this.a=d
this.b=e},
blB:function blB(d,e){this.a=d
this.b=e},
blA:function blA(d){this.a=d},
blz:function blz(d){this.a=d},
ch2(d,e){var x,w,v,u=A.jz(d.x),t=A.a([],y.m)
for(x=J.a4(e),w=d.a;x.p();){v=x.gC()
if(v.a!==w)t.push(new A.j(v,Math.abs(A.jz(v.x)-u)))}x=y.c8
A.nW(t,new B.bDV(),x)
w=A.a([],y.cS)
for(t=A.d3(t,0,A.eQ(4,"count",y.S),x),x=t.$ti,t=new A.b9(t,t.gI(0),x.j("b9<aB.E>")),x=x.j("aB.E");t.p();){v=t.d
w.push((v==null?x.a(v):v).a)}return w},
bRj(d,e,f,g,h,i,j,k,l,m,n,o){return new B.abs(o,d,g,f,n,e,m,k,i,l,j,h,null)},
bDV:function bDV(){},
WG:function WG(d,e){this.c=d
this.a=e},
C4:function C4(d,e,f){this.c=d
this.d=e
this.a=f},
abr:function abr(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
aXV:function aXV(d,e,f){this.a=d
this.b=e
this.c=f},
aXU:function aXU(d,e,f){this.a=d
this.b=e
this.c=f},
aXT:function aXT(d,e){this.a=d
this.b=e},
aXS:function aXS(){},
abt:function abt(d,e,f){this.c=d
this.d=e
this.a=f},
aXZ:function aXZ(d,e){this.a=d
this.b=e},
aXY:function aXY(d,e){this.a=d
this.b=e},
aXX:function aXX(d,e){this.a=d
this.b=e},
abu:function abu(d,e,f){this.c=d
this.d=e
this.a=f},
aY_:function aY_(d){this.a=d},
abs:function abs(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
cac(d,e,f,g){var x
if(f===1)return g.$0()
$.o()
x=A.n()
x.r=A.rS(0,0,0,f).gl()
d.dG(new A.i(0,0,0+e.a,0+e.b),x)
g.$0()
d.a.restore()},
Su:function Su(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
a_f:function a_f(d,e,f,g,h,i,j){var _=this
_.d=d
_.e=0
_.f=$
_.r=e
_.w=f
_.x=g
_.y=null
_.z=h
_.cA$=i
_.aP$=j
_.c=_.a=null},
brB:function brB(d){this.a=d},
brv:function brv(d){this.a=d},
brA:function brA(d,e){this.a=d
this.b=e},
brE:function brE(){},
brC:function brC(d){this.a=d},
brD:function brD(d){this.a=d},
brI:function brI(d){this.a=d},
brG:function brG(d){this.a=d},
brF:function brF(d){this.a=d},
brw:function brw(d){this.a=d},
brx:function brx(d){this.a=d},
bry:function bry(d){this.a=d},
brz:function brz(d){this.a=d},
brH:function brH(d,e){this.a=d
this.b=e},
a_u:function a_u(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bsM:function bsM(d){this.a=d},
Wd:function Wd(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
agW:function agW(){var _=this
_.e=_.d=$
_.c=_.a=null},
bk8:function bk8(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
apd:function apd(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
brr:function brr(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
a1K:function a1K(){},
cby(d){var x=D.vI.h(0,d.a)
if(x==null)x=432
return new A.B(x,512/A.bFq(d)-80)},
c8S(d){var x
switch(d.a){case 0:x="1 \u20ac"
break
case 1:x="18 cm"
break
case 2:x="1,75 m"
break
default:x=null}return x},
bSu(d){var x
switch(d.a){case 0:x=1.05
break
case 1:x=0.84
break
case 2:x=0.34
break
default:x=null}return x},
chh(d){var x=C.c.hK(d,new B.bEi())
return x<0?d.length-1:x},
aPw(d,e){var x,w,v,u,t,s=new B.a8R(d,e),r=C.b.aT(e),q=d.a,p=Math.min(r+1,q.length-1),o=e-r,n=d.a1d(r),m=Math.log(n/d.a1d(p))
s.c=n*Math.exp(-m*o)
x=Math.abs(m)<0.000001?o:(Math.exp(m*o)-1)/(Math.exp(m)-1)
w=d.e
v=w[r]
s.d=v+(w[p]-v)*x
u=A.rc(q[r].y)
t=A.rc(q[p].y)
s.e=A.rc(q[C.b.J(e)].y)
s.f=u==t?1:Math.abs(2*o-1)
return s},
bEi:function bEi(){},
aYj:function aYj(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.r=_.f=$},
aYk:function aYk(d){this.a=d},
a8R:function a8R(d,e){var _=this
_.a=d
_.b=e
_.f=_.e=_.d=_.c=$},
bsq(d,e,f,g,h){var x,w
d.bo()
x=d.e
w=x==null?null:x.gad()
if(w instanceof A.Q){x=w.gG()
w.lo(new A.i(0,0,0+x.a,0+x.b).bv(28))}},
SN:function SN(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r){var _=this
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
a_j:function a_j(d,e,f,g){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=!1
_.c=_.a=null},
bss:function bss(d){this.a=d},
bsr:function bsr(d){this.a=d},
bsp:function bsp(){},
bsk:function bsk(d,e,f){this.a=d
this.b=e
this.c=f},
bsl:function bsl(d,e){this.a=d
this.b=e},
bsm:function bsm(d){this.a=d},
bsn:function bsn(d,e){this.a=d
this.b=e},
bso:function bso(){},
apR:function apR(d,e,f){this.c=d
this.d=e
this.a=f},
bsO:function bsO(d,e){this.a=d
this.b=e},
arX:function arX(d,e){this.b=d
this.a=e},
aed:function aed(d,e,f){this.c=d
this.d=e
this.a=f},
b3a:function b3a(d){this.a=d},
cgL(d,e,f,g,h,i,j){return new B.Pc(i,d,j,h,f,e,g,null)},
cic(d,e,f,g,h,i,j,k,l,m,n,o,p,q){return new B.SN(q,f,d,h,g,p,e,i,o,m,k,n,l,j,null)},
cib(d,e,f,g,h,i,j,k,l,m,n){return B.bRj(d,120,e,f,g,h,i,j,k,l,m,n)}},D,G
J=c[1]
A=c[0]
C=c[2]
E=c[8]
F=c[13]
B=a.updateHolder(c[4],B)
D=c[12]
G=c[10]
B.aRH.prototype={
aog(d,e,f,g,a0,a1,a2,a3,a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=a3.a
h.toString
if(h<=0)return
$.o()
x=A.n()
h=new A.fJ(a3.e,a3.b).ar(f.gl())
h.toString
x.r=h.gl()
w=A.n()
h=new A.fJ(a3.r,a3.c).ar(f.gl())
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
q=this.FG(g,a0,e,a1,a3)
v=q.b
p=a5.a
o=q.d
n=new A.i(q.a,v,p,o)
if(!n.gag(0))d.gc1().ba(n,r)
m=new A.i(p,v,q.c,o)
if(!m.gag(0))d.gc1().ba(m,t)
if(a2!=null){switch(h){case 0:l=a2.a<p
break
case 1:l=a2.a>p
break
default:l=i}k=l}else k=!1
if(k){j=A.n()
l=new A.fJ(a3.f,a3.d).ar(f.gl())
l.toString
j.r=l.gl()
switch(h){case 0:h=new A.i(a2.a,v,p,o)
break
case 1:h=new A.i(p,v,a2.a,o)
break
default:h=i}if(!h.gag(0))d.gc1().ba(h,j)}}}
B.an5.prototype={}
B.abN.prototype={
aqv(d){var x=this.c
return d.xZ(this.d,x,x)},
m(d){var x=this
return"SliverGridGeometry("+C.c.aC(A.a(["scrollOffset: "+A.y(x.a),"crossAxisOffset: "+A.y(x.b),"mainAxisExtent: "+A.y(x.c),"crossAxisExtent: "+A.y(x.d)],y.s),", ")+")"}}
B.aYz.prototype={}
B.aYy.prototype={}
B.H4.prototype={
m(d){return"crossAxisOffset="+A.y(this.w)+"; "+this.auK(0)}}
B.Rm.prototype={
fd(d){if(!(d.b instanceof B.H4))d.b=new B.H4(!1,null,null)},
saqW(d){var x=this
if(x.aA===d)return
if(A.W(d)!==A.W(x.aA)||d.hf(x.aA))x.am()
x.aA=d},
y7(d){var x=d.b
x.toString
x=y.l.a(x).w
x.toString
return x},
bM(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8=y.q.a(A.P.prototype.ga9.call(a6)),a9=a6.y1
a9.R8=!1
x=a8.d
w=x+a8.z
v=w+a8.Q
u=a6.aA.Or(a8)
t=u.a0P(w)
s=isFinite(v)?u.a0N(v):a7
if(a6.aD$!=null){r=a6.ajp(t)
a6.uB(r,s!=null?a6.ajq(s):0)}else a6.uB(0,0)
q=u.FD(t)
if(a6.aD$==null)if(!a6.Wo(t,q.a)){p=u.Xc(a9.gy6())
a6.dy=A.kf(a7,!1,a7,a7,p,0,0,0,p,a7)
a9.uK()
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
for(;k>=t;--k){i=u.FD(k)
h=i.c
g=a6.ams(a8.xZ(i.d,h,h))
f=g.b
f.toString
m.a(f)
e=i.a
f.a=e
f.w=i.b
if(j==null)j=g
n=Math.max(n,e+h)}if(j==null){h=a6.aD$
h.toString
h.hb(q.aqv(a8))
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
h=A.K(a6).j("aM.1")
f=s!=null
for(;;){if(!(!f||k<=s)){d=!1
break}i=u.FD(k)
e=i.c
a0=a8.xZ(i.d,e,e)
a1=j.b
a1.toString
g=h.a(a1).aS$
if(g!=null){a1=g.b
a1.toString
a1=l.a(a1).b
a1.toString
a1=a1!==k}else a1=!0
if(a1){g=a6.amq(a0,j)
if(g==null){d=!0
break}}else g.hb(a0)
a1=g.b
a1.toString
m.a(a1)
a2=i.a
a1.a=a2
a1.w=i.b
n=Math.max(n,a2+e);++k
j=g}m=a6.dd$
m.toString
m=m.b
m.toString
m=l.a(m).b
m.toString
a3=d?n:a9.Yi(a8,t,m,o,n)
a4=a6.uv(a8,Math.min(x,o),n)
a5=a6.y4(a8,o,n)
a6.dy=A.kf(a5,a3>a4||x>0||a8.f!==0,a7,a7,a3,0,a4,0,a3,a7)
if(a3===n)a9.R8=!0
a9.uK()}}
B.SF.prototype={
aY(d){var x=new B.Rm(this.f,y.aO.a(d),A.J(y.S,y.x),0,null,null,A.aE())
x.aX()
return x},
b8(d,e){e.saqW(this.f)},
Yh(d,e,f,g,h){var x
this.auL(d,e,f,g,h)
x=this.f.Or(d).Xc(this.d.gyz())
return x}}
B.nq.prototype={
V(){return"SpeciesTrait."+this.b},
kq(d){var x
switch(this.a){case 0:x=d.z
break
case 1:x=C.wO.A(0,d.at)
break
case 2:x=d.y>4
break
default:x=null}return x}}
B.wr.prototype={}
B.uc.prototype={}
B.ub.prototype={}
B.awt.prototype={
aoN(d,e){var x=this,w=x.e[d],v=w.a,u=w.b,t=x.d,s=(e+t)/x.b,r=x.c+t,q=v*s,p=u*r
return new A.i(q,p,q+((w.c-v)*s-t),p+((w.d-u)*r-t))},
Or(d){var x,w,v,u=A.a([],y.T)
for(x=this.e,w=d.w,v=0;v<x.length;++v)u.push(this.aoN(v,w))
return new B.b3n(u)},
hf(d){var x=this
return d.b!==x.b||d.c!==x.c||d.d!==x.d||!A.da(d.a,x.a)}}
B.b3n.prototype={
Xc(d){var x=this.a
return A.d3(x,0,A.eQ(d,"count",y.S),A.af(x).c).eA(0,0,new B.b3o())},
FD(d){var x=this.a[d],w=x.b,v=x.a
return new B.abN(w,v,x.d-w,x.c-v)},
a0P(d){var x=this.a,w=C.c.hK(x,new B.b3q(d))
return w<0?x.length-1:w},
a0N(d){return Math.max(0,C.c.vq(this.a,new B.b3p(d)))}}
B.abX.prototype={
n(d){var x,w,v,u,t,s,r,q,p=this,o=A.L(d,C.w,y.w).w,n=A.ao(d,C.C)
n=n==null?null:n.gaj()
n=(n==null?C.x:n).a3(10)
x=A.z(d)
w=p.f===C.Y&&!p.d
v=p.c
u=w?v.b:v.Q
t=A.ca(C.b.J(v.x))+" m"
s=p.d
r=s?34:18
s=s?124:90
q=p.e?". M\xedralo por dentro, capa a capa":""
return A.bo(new B.aYU(p,o.ax,r,s*(n/10),t,x.ok,u,w),null,v.d+", a unos "+t+". "+u+q,44,p.r,!1,p.w,18,C.a5,null)}}
B.apG.prototype={
n(d){return A.bk(new B.bs9(this,A.z(d).ok.x.cC(C.dL,12.5,1.4)))}}
B.apZ.prototype={
n(d){var x=null,w=this.c?1:0,v=A.L(d,C.w,y.w).w.ax?C.t:C.cz
return A.hN(new B.btf(),new A.cA(this.d,x),C.fo,v,x,x,new A.aQ(x,w,y.be),y.i)}}
B.ku.prototype={}
B.xz.prototype={}
B.A0.prototype={}
B.pD.prototype={}
B.azh.prototype={
axE(a8,a9,b0,b1,b2,b3,b4,b5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=b0-b1-b3
if(a7>820)x=4
else x=a7>560?3:2
a6.a!==$&&A.aW()
a6.a=x
w=a7/x
v=D.axB[x-2]
u=A.bR(x,0,!1,y.i)
b5.a=24
t=new B.azi(b5,a6,u,b4,a7,b1)
s=A.a([],y.H)
if(a8.length>24)for(r=J.a4(a9);r.p();){q=r.gC()
p=q.a
if(p>=C.c.ga6(a8).x&&p<=C.c.gX(a8).x&&!C.c.bg(C.vf,new B.azj(q)))s.push(q)}o=new B.azl(a6,s,t,b2)
for(s=a8.length,r=w-10,q=r-8,p=a6.b,n=a6.c,m=w-14,l=null,k=0,j=0;j<a8.length;a8.length===s||(0,A.p)(a8),++j,k=d){i=a8[j]
h=i.x
g=A.Ev(h)
if(g!==l){f=g.d
o.$1(f)
e=l==null?0:190
t.$4$above$below(new B.xz(g),f,e,128)
l=g
k=0}o.$1(h)
d=k+1
a0=v[C.h.F(k,x)]
a1=Math.max(76,Math.min(m,118+46*Math.log(i.y/0.3)/2.302585092994046))
f=C.ix.h(0,i.a)
a2=432/(512/(f==null?1.5:f)-80)
a3=Math.min(118,a1/a2)
f=a3+24
a4=new B.pD(i,new A.B(Math.min(a1,a3*a2)+24,f))
a5=b5.a=Math.max(b5.a,u[a0])
e=b1+w*a0
f=a5+(8+f+6+b4.$2(a4,q))
p.push(new A.Yv(new A.i(e,a5,e+r,f),a4))
n.push(new A.Jh(h,b5.a+75))
u[a0]=f+4
b5.a=b5.a+208/x}x=Math.max(b5.a,C.c.bG(u,C.be))+240
a6.d!==$&&A.aW()
a6.d=x
n.push(new A.Jh(C.c.gX(a8).x,x))},
b6H(d){var x,w,v=this.c,u=C.c.hK(v,new B.azk(d))
if(u<0)return C.c.gX(v).a
if(u===0)return C.c.ga6(v).a
x=v[u-1]
w=v[u]
v=x.b
v=A.av(x.a,w.a,(d-v)/(w.b-v))
v.toString
return v}}
B.MC.prototype={
Z(){return new B.VA(A.lw(0,!0,null,null),new A.bj(null,y.z),new A.b_(0,$.aj(),y.G))},
Er(d){return this.r.$1(d)},
rQ(d){return this.w.$1(d)}}
B.VA.prototype={
aq(){var x=this
x.awj()
x.d.a_(x.gaD7())
x.a4v()},
aO(d){this.aV(d)
if(d.f!=this.a.f)this.a4v()},
i(){this.d.i()
var x=this.f
x.T$=$.aj()
x.L$=0
this.awi()},
cW(){},
gQO(){var x=$.a9.aA$.x.h(0,this.e).gad()
x.toString
y.cz.a(x)
return y.q.a(A.P.prototype.ga9.call(x)).e},
a69(){var x,w,v,u,t=this
if(t.c==null)return
x=C.c.gc0(t.d.f)
w=x.at
w.toString
v=x.ax
v.toString
u=t.r
u===$&&A.b()
t.f.sl(C.b.h4(u.b6H(w+v/2-t.gQO())))},
a4v(){if(this.a.f==null)return
$.a9.ok$.push(new B.b6R(this))},
a4u(d){var x,w,v=C.c.gc0(this.d.f),u=d.lk(0,this.gQO()),t=v.ax
t.toString
x=t-this.w
t=v.at
t.toString
if(u.b>=t-1&&u.d<=t+x+1)return
t=u.gak()
w=v.Q
w.toString
v.eI(C.b.q(t.b-x/2,0,w))},
n(d){return A.bk(new B.b6Z(this))},
aNi(d,e,f){var x=A.a8z()
return A.f4(new B.SF(new B.b5v(e),new A.Bq(new B.b6V(this,d,f),d.b.length,!0,!0,!1,0,A.bF_(),new B.b6W(d)),this.e),null,x)},
aNh(d,e,f){var x,w,v,u,t=null,s={}
s.a=null
s.a=d.a
x=d.b
w=B.bSI(x)
A:{if(x instanceof B.xz){v=new B.asl(x.a,f,t)
break A}if(x instanceof B.A0){v=new B.aiP(x.a,f,t)
break A}v={}
v.a=null
if(x instanceof B.pD){u=x.a
v.a=u
v=A.cS(!1,!1,new B.adK(x,f,this.a.Er(u.a),new B.b6S(v,this),t),t,t,t,t,!1,t,new B.b6T(s,this),t,t,t,!0)
break A}v=t}return new A.f5(new A.fy(e),A.am(t,t,t,new A.zS(e,v,t),!0,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,new A.qv(e,t),t,t,t,t,t,t),w)}}
B.asg.prototype={
aqb(d){var x=null,w=this.b.e
w.toString
return A.aZ(x,x,x,x,x,x,x,x,x,w.D7(C.b.q(this.d*0.044,30,52),1.05,-0.6,D.awG),d.c)},
anl(d){var x=null
return A.aZ(x,x,x,x,x,x,x,x,x,this.b.y.KW(D.AL,15,D.po),d.e)},
anz(d){var x=null,w=this.b,v=w.z.KW(C.bq,13.5,D.po),u=A.ca(C.b.J(d.a))
return A.aZ(A.a([A.aZ(x,x,x,x,x,x,x,x,x,w.x.dh(C.l,13.5),u+" m \xb7 "+d.b+"."),A.aZ(x,x,x,x,x,x,x,x,x,x," "+d.c)],y.R),x,x,x,x,x,x,x,x,v,x)},
anM(d,e){var x=null,w=this.b.f.rj(16,1.2,D.po),v=d.d
return A.aZ(x,x,x,x,x,x,x,x,x,w.bT(A.mJ(this.a,v,w,e)),v)},
akt(d){var x=null,w=A.ca(C.b.J(d.x))
return A.aZ(x,x,x,x,x,x,x,x,x,this.b.z.KW(D.AL,13,D.po),w+" m")},
b9x(d,e){var x,w,v,u=this
A:{if(d instanceof B.xz){x=d.a
w=u.a9I(u.aqb(x),e,u.c.d1(0,1.5))+u.HP(u.anl(x),e)
break A}if(d instanceof B.A0){w=9+u.HP(u.anz(d.a),e)
break A}if(d instanceof B.pD){v=d.a
w=u.HP(u.anM(v,e),e)+u.HP(u.akt(v),e)
break A}w=null}return w},
a9I(d,e,f){var x,w=null,v=A.dy(w,w,w,w,d,C.ai,C.a0,w,f==null?this.c:f,C.aq)
v.jm(e)
x=v.b.a.c.gb1()
v.i()
return Math.ceil(x)},
HP(d,e){return this.a9I(d,e,null)}}
B.asl.prototype={
n(d){var x=null,w=this.d,v=this.c
return A.am(x,x,x,A.O(A.a([A.am(x,x,x,new A.jN(A.fD(w.aqb(v),x,x,x,x,x,x,x,x),x),!1,x,x,x,!1,x,!1,x,x,!0,2,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x),A.fD(w.anl(v),x,x,x,x,x,x,x,x)],y.p),C.r,x,C.e,C.i,0,C.j),!1,x,x,x,!1,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x)}}
B.aiP.prototype={
n(d){var x=null
return A.bm(new A.S(D.aaw,A.fD(this.d.anz(this.c),x,x,x,x,x,x,x,x),x),x,x,D.b4G,C.Q)}}
B.afO.prototype={
a0(d,e){var x,w,v,u,t
$.o()
x=A.n()
x.r=D.a4K.gl()
for(w=e.a,v=d.a,u=0;u<w;u+=6){t=x.Y()
v.drawRect(A.bb(new A.i(u,0,u+3,1)),t)
t.delete()}},
aW(d){return!1}}
B.adK.prototype={
n(d){var x,w,v=this,u={}
u.a=u.b=null
x=v.c
w=u.b=x.a
u.a=x.b
return A.bo(new B.b1X(u,v),null,w.d+", a unos "+(A.ca(C.b.J(w.x))+" m"),44,v.e,!1,v.f,16,C.a5,null)}}
B.b5w.prototype={
gjE(){var x,w=this,v=w.b
if(v===$){x=C.c.eA(w.a.b,0,new B.b5x())
w.b!==$&&A.ai()
w.b=x
v=x}return v},
Xc(d){return this.gjE()},
FD(d){var x=this.a.b[d].a,w=x.b,v=x.a
return new B.abN(w,v,x.d-w,x.c-v)},
a0P(d){var x=this.a.b,w=C.c.hK(x,new B.b5A(d))
if(w<0)w=x.length
return Math.max(0,C.c.vq(A.d3(x,0,A.eQ(w,"count",y.S),A.af(x).c).fz(0),new B.b5B()))},
a0N(d){var x=this.a.b,w=C.c.Z6(x,new B.b5y(),C.c.vq(x,new B.b5z(d))+1)
return w<0?x.length-1:w}}
B.b5v.prototype={
Or(d){return this.a},
hf(d){return d.a!==this.a}}
B.arT.prototype={
gaD8(){var x,w,v,u,t,s,r,q=this,p=q.e
if(p===$){$.o()
x=A.n()
w=q.b
v=w.d
v===$&&A.b()
u=A.a([],y.O)
for(w=w.c,t=w.length,s=0;s<w.length;w.length===t||(0,A.p)(w),++s)u.push(A.va(w[s].a))
t=A.a([],y.n)
for(r=w.length,s=0;s<w.length;w.length===r||(0,A.p)(w),++s)t.push(w[s].b/v)
x.sae(A.bv(C.k,new A.c(0,v),u,t,C.n,null))
q.e!==$&&A.ai()
q.e=x
p=x}return p},
a0(d,e){var x,w=this.c.$0(),v=e.b
if(w>=v)return
d.a.translate(0,w)
x=this.d
d.ba(new A.i(-x,Math.max(0,-w-x),e.a+x,v-w),this.gaD8())},
aW(d){return d.b!==this.b}}
B.Wq.prototype={
n(d){var x,w,v,u,t=null,s=A.z(d).ok,r=s.e
r.toString
x=this.d
w=r.cC(C.l,x?22:30,1.1)
v=s.z.cC(C.bq,13,1.35)
r=C.F.u(x?0.94:0.72)
u=A.aC(18)
return A.bE(new A.k9(new A.b2(new A.ag(r,t,A.cz(C.bv,1),u,t,t,C.v),C.W,new A.hl(this.c,new B.bc3(this,w,v),t,t,y.aJ),t),t),!0,t)},
aMi(d,e,f,g,h){var x,w,v,u=null,t=A.ao(d,C.C)
t=t==null?u:t.gaj()
t=Math.max(1,(t==null?C.x:t).a3(10)/10)
x=A.a([A.u(A.ca(C.b.J(e))+" m",u,u,u,u,u,g,u,u,u,u)],y.p)
for(w=[f,A.bXe(e),A.bLe(e)],v=0;v<3;++v)x.push(new A.bL(w[v],u,h,u,u,u,u,u,u,u,u,u,u))
return A.bN(u,A.O(x,C.r,u,C.e,C.i,0,C.j),C.u,u,u,u,u,u,u,u,D.aaP,u,u,186*t)}}
B.a0Y.prototype={
aq(){this.aM()
$.cw.cs$.a.P(0,this.gd9())},
i(){$.cw.cs$.a.N(0,this.gd9())
this.ah()}}
B.a5N.prototype={
n(d){var x=null
return A.am(x,x,x,new A.b2(new A.ag(D.a_A,x,A.cz(C.bv,1),F.rn,D.aun,x,C.v),C.W,A.eH(C.a9,!0,x,A.f4(A.ks(F.rn,new A.oe(C.a2,new A.S(C.BN,A.bk(new B.aEq(this)),x),x)),x,x),C.u,x,0,x,x,x,x,x,C.cB),x),!0,x,x,x,!1,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,"Familias y filtros",x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x)},
aFT(d,e){var x,w,v,u,t,s,r,q,p,o,n=null,m=A.J(y.N,y.U)
for(x=this.c,w=J.cU(x),v=w.gaa(x);v.p();){u=v.gC()
m.v(0,u.a,u)}t=A.aR([C.us,w.gI(x)],y.C,y.S)
for(x=w.gaa(x);x.p();)t.O0(A.bOB(x.gC()),new B.aEm(),new B.aEn())
x=A.ao(d,C.C)
x=x==null?n:x.gaj()
s=e>=280*((x==null?C.x:x).a3(10)/10)?2:1
x=A.a([],y.p)
for(w=this.d,v=e<440,u=(e-2*(s-1))/s,r=0;r<10;++r){q=C.Ep[r]
p=m.h(0,q.f)
o=t.h(0,q)
if(o==null)o=0
x.push(new A.a7(u,n,new B.agT(q,p,o,q===w,v,new B.aEo(this,q),n),n))}return A.c8(C.K,x,C.aL,C.V,n,C.K,2,2)}}
B.agT.prototype={
n(d){var x,w,v,u,t,s=this,r=A.z(d).ok.x
r.toString
x=s.r
w=x?13:14
v=s.f
u=r.cC(v?C.H:C.m,w,1.2)
t=x?D.aWR:D.aWW
r=s.e
x=r===1?"especie":"especies"
return A.bo(new B.bar(s,t,u),null,s.c.c+", "+r+" "+x,44,null,v,s.w,14,C.f9,null)}}
B.ar4.prototype={
n(d){var x=this
return A.bo(new B.bvi(x),null,x.c.c,44,null,x.d,x.e,14,C.j1,null)}}
B.P9.prototype={
Z(){return new B.Xg(new A.G4("Familias y filtros"))},
EC(d){return this.f.$1(d)}}
B.Xg.prototype={
bf(){var x,w=this
w.bP()
x=w.c
x.toString
if(!A.b_L(x).a&&w.d.gE7())$.a9.ok$.push(new B.bh2(w))},
xa(d){var x=this.d
if(d===x.gE7())return
this.O(d?x.gOW():x.gyS())},
aNT(){this.xa(!this.d.gE7())
this.a.r.bo()},
aNO(d){var x
this.xa(!1)
this.a.r.bo()
x=this.a
x.EC(x.e.b4R(d))},
aGr(d){var x=this.a,w=x.e,v=w.c
x.EC(w.ak_(v.A(0,d)?v.cM(A.cF([d],y.cM)):v.t5(A.cF([d],y.a0))))},
aNR(d,e){if(!(e instanceof A.h0)||!e.b.k(0,C.cT)||!this.d.gE7())return C.aE
this.xa(!1)
this.a.r.bo()
return C.b5},
n(d){var x=this,w=x.a.e,v=A.a([x.aNP()],y.p)
if(x.a.e.a!==C.m6)v.push(x.aFS())
return A.f4(new A.Pa(w.a,v,null),null,null)},
aFS(){var x,w,v,u=this,t=null,s=u.c
s.toString
x=y.w
s=A.L(s,C.af,x).w
w=u.c
w.toString
v=A.nX(A.L(w,C.a1,x).w.a)
x=u.d
return A.cS(!1,!1,A.Td(A.bQe(u.aFR(),x,new B.bh_(u,v,s.r.d)),!1,t,!0,x,t,t,new B.bh0(u),t,t),t,t,t,t,!1,t,new B.bh1(u),t,u.gaNQ(),t,!0)},
aFR(){var x,w,v,u,t,s,r=this,q=null,p=r.c
p.toString
p=A.z(p).ok.x
p.toString
x=r.d.gE7()
w=r.a.e.c
v=w.gI(w)
u=v===1?"1 filtro puesto":""+v+" filtros puestos"
w=r.a
t=w.e
s=v===0?"":". "+u
return new A.k9(A.am(q,q,q,A.bo(new B.bgZ(r,p,v,x),q,"Familia: "+t.b.c+s,44,w.r,!1,r.gaNS(),22,C.a5,q),!1,q,q,q,!1,x,!1,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),q)},
aNP(){var x,w,v,u,t=null,s=this.a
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
return A.am(t,t,t,A.u(s,t,t,t,t,t,A.z(u).ok.z.dh(C.b0,14),t,t,t,t),!0,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,!0,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t)}}
B.bvI.prototype={
ms(d){var x=d.d-this.d-8
return A.h6(null,Math.min(560,d.b-2*this.c)).b5h(Math.max(x-this.b.d-8,Math.min(180,x-8)))},
mt(d,e){var x=this.b,w=d.a,v=x.gak().a>w/2?x.c-e.a:x.a,u=this.c
return new A.c(C.b.q(v,u,w-u-e.a),Math.min(x.d+8,d.b-this.d-8-e.b))},
hf(d){return!d.b.k(0,this.b)||d.c!==this.c||d.d!==this.d}}
B.Pc.prototype={
Z(){var x=null,w=y.z
return new B.Xh(A.J(y.N,y.V),A.d_(!0,"Familia",!0,!0,x,x,!1),A.lw(0,!0,x,x),new A.bj(x,w),new A.bj(x,w),C.fD)},
EC(d){return this.f.$1(d)},
rQ(d){return this.x.$1(d)}}
B.Xh.prototype={
gaaW(){var x=this.Q
return x===$?this.Q=this.a.w:x},
SV(d){var x=this.d,w=x.h(0,d)
if(w==null){w=A.d_(!0,"Especie: "+d,!0,!0,null,null,!1)
x.v(0,d,w)
x=w}else x=w
return x},
bf(){this.bP()
this.aaU()},
aO(d){var x,w,v=this
v.aV(d)
x=v.a
if(d.w!=x.w)v.z=!0
else{w=d.e
x=x.e
if(w.a!==x.a||w.b!==x.b)v.Q=null}v.aaU()},
i(){var x,w,v,u,t,s=this
s.f.i()
for(x=A.a([s.e],y.J),w=s.d,C.c.E(x,new A.ay(w,A.K(w).j("ay<2>"))),w=x.length,v=0;v<x.length;x.length===w||(0,A.p)(x),++v){u=x[v]
t=u.ax
if(t!=null)t.aG()
u.bx()}s.ah()},
aaV(d){var x=this
x.z=!0
x.O(new B.bhb(x))
x.a.rQ(d)},
aaU(){var x,w=this,v=w.z
if(v===$?w.z=w.a.w!=null:v){x=w.c
x.toString
x=!A.b_L(x).a}else x=!0
if(x)return
w.z=!1
w.Q=w.a.w
$.a9.ok$.push(new B.bh8(w))},
aGF(){var x,w,v,u=this,t=u.a,s=t.w,r=t.e.a,q=C.c.hK(u.x,new B.bha(s))
if(s==null||q<0)return
if(r===C.m5)u.aNZ(q)
u.SV(s).bo()
x=u.d.h(0,s).e
if(x!=null){t=r===C.m6
w=x}else{w=null
t=!1}if(t)for(v=0;v<2;++v)A.qP(w,0,D.awi[v],C.bk,C.t)},
aNZ(d){var x,w,v,u,t,s,r=this,q=$.a9.aA$.x.h(0,r.w),p=q==null?null:q.gad()
if(!(p instanceof B.Rm))return
x=y.q.a(A.P.prototype.ga9.call(p))
w=r.y.aoN(d,x.w).lk(0,x.e)
v=C.c.gc0(r.f.f)
q=v.at
q.toString
u=v.ax
u.toString
t=r.c
t.toString
s=u-A.L(t,C.af,y.w).w.r.d
if(w.b>=q&&w.d<=q+s)return
q=w.gak()
u=v.Q
u.toString
v.eI(C.b.q(q.b-s/2,0,u))},
aBN(){var x=this.a
x.EC(x.e.ak_(C.Q_))
this.e.bo()},
n(d){var x,w,v,u,t,s,r,q=this,p=null,o={}
o.a=null
x=q.a
x.toString
w=o.a=x.e
v=C.k9.gcB()
v=A.a3(v,A.K(v).j("U.E"))
u=q.x=A.bY3(w,x.c,new A.cq(v,A.af(v).j("cq<1>")))
v=q.a
t=v.c
s=u.length
r=new B.P9(t,s,w,v.f,q.e,q.r)
v=w.a
A:{if(s===0){x=q.a7u(r,C.fD)
break A}if(C.m5===v){x=q.a7u(r,u)
break A}if(C.uY===v){x=new B.MC(r,u,x.d,q.gaaW(),q.gSU(),q.gSW(),p)
break A}if(C.uZ===v){x=new B.Su(r,u,q.gaaW(),q.gSU(),q.gSW(),p)
break A}if(C.m6===v){x=new B.a89(r,u,q.gSU(),q.gSW(),p)
break A}x=p}x=A.a([new A.fM(x,new A.au(new A.j(v,w.b),y.aS))],y.p)
if(o.a.a!==C.uY)x.push(A.aY(0,F.uv,A.L(d,C.af,y.w).w.r.d,p,0,0,p,p))
return A.eH(C.a9,!0,p,new A.P8(v,new B.bhd(o,q),A.aA(C.G,x,C.q,C.aj,p),p),C.u,p,0,p,p,p,p,p,C.cB)},
a7u(d,e){return A.bk(new B.bh9(this,d,e))},
aA3(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k={}
k.a=k.b=null
x=l.a
x.toString
w=x.e
k.b=C.k9
k.a=x.r
v=e<600
x=l.c
x.toString
x=A.ao(x,C.C)
x=x==null?null:x.gaj()
u=(x==null?C.x:x).a3(10)/10
x=w.c
t=x.gag(x)?w.b.e:C.cR
x=A.af(d).j("ap<1>")
s=A.a3(new A.ap(d,new B.bh4(t),x),y.U)
C.c.E(s,new A.ap(d,new B.bh5(t),x))
l.x=s
x=l.c
x.toString
x=A.nX(A.L(x,C.a1,y.w).w.a)
r=v?135:172
q=C.b.dH(e-2*x+10,r*u+10)
r=A.a([],y._)
for(x=s.length,p=0;p<s.length;s.length===x||(0,A.p)(s),++p){o=s[p].a
if(C.c.A(t,o))o=new A.YA(2,2)
else{o=C.ix.h(0,o)
n=new A.YA(1,(o==null?1.5:o)>2.33?2:1)
o=n}r.push(o)}x=v?C.h.q(q,1,2):Math.max(1,q)
o=v?190:186
m=new B.awt(r,x,o+90*(u-1),10,B.che(r,x))
l.y=m
x=A.a8z()
return A.f4(new B.SF(m,new A.Bq(new B.bh6(k,l,s,t),s.length,!0,!0,!1,0,A.bF_(),new B.bh7(s)),l.w),null,x)},
b_Y(d,e,f,g,h){var x=null,w=d.a
return new A.f5(new A.fy(e),A.am(x,x,x,new A.zS(e,new B.abX(d,f,h,g,this.SV(w),new B.bhc(this,d),x),x),!0,x,x,x,!1,x,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new A.qv(e,x),x,x,x,x,x,x),new A.au(w,y.W))}}
B.aju.prototype={
n(d){var x=null,w=A.z(d).ok
return new A.S(D.abz,A.O(A.a([A.u("Ninguna especie cumple todo eso.",x,x,x,x,x,w.e.bT(24),C.ap,x,x,x),A.bo(new B.bio(w),x,"Quitar filtros",44,x,!1,this.c,16,C.a5,x)],y.p),C.p,x,C.e,C.i,14,C.j),x)}}
B.FT.prototype={
Z(){return new B.aj5()}}
B.aj5.prototype={
bf(){this.bP()
this.a6H()},
aO(d){var x,w=this
w.aV(d)
if(!A.da(d.c,w.a.c)){x=w.d
if(x!=null)x.i()
w.e=w.d=null}w.a6H()},
i(){var x=this.f
if(x!=null)x.ap()
x=this.d
if(x!=null)x.i()
this.ah()},
a6H(){var x,w,v,u,t,s=this,r=s.a
r.toString
x=r.d
w=s.c
w.toString
v=C.b.J(r.e*Math.min(A.L(w,C.bL,y.w).w.b,2))
u=s.e
if(u!=null&&u.c===v&&u.b===x)return
t=new B.aGb(r.c,x,v)
s.e=t
r=s.f
if(r!=null)r.ap()
s.f=A.bA(C.t,new B.bhY(s,t))},
abr(d){if(d.bgs())this.It(d)
else this.f=A.bA(C.t,new B.bhZ(this,d))},
It(d){return this.aYU(d)},
aYU(d){var x=0,w=A.G(y.b9),v,u=this,t,s
var $async$It=A.H(function(e,f){if(e===1)return A.D(f,w)
for(;;)switch(x){case 0:t=d.c
x=3
return A.t(A.v5(d.gaph(),t,t),$async$It)
case 3:s=f
if(u.c==null||d!==u.e){v=s.i()
x=1
break}u.O(new B.bi_(u,s))
case 1:return A.E(v,w)}})
return A.F($async$It,w)},
n(d){var x,w=null,v=this.a.e,u=this.d
A:{if(u!=null){x=A.bQK(C.M,w,w,w,w,C.aX,C.yB,w,u,!1,!1,!1,w,C.jR,1,w)
break A}x=v*0.04999999999999999
x=new A.S(new A.N(x,x,x,x),D.a97,w)
break A}return A.am(w,w,w,A.hB(x,v),!1,w,w,w,!1,w,!1,w,w,w,w,w,w,w,!0,w,w,w,w,"Mapa aproximado de sus mares",w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w)}}
B.aGb.prototype={
gaph(){var x,w=this.d
if(w===$){x=this.c
w=this.d=new Uint8Array(x*x*4)}return w},
bgs(){var x,w=this,v=new A.qY()
$.rz()
v.fO()
if(w.e==null)w.e=A.bWW(w.a)
for(x=w.c;w.f<x;){if(v.gey()>=6000)return!1
w.aT8(w.f++)}return!0},
gQ8(){var x,w=this,v=w.r
if(v===$){x=A.bWV(w.a)
w.r!==$&&A.ai()
w.r=x
v=x}return v},
gaZ7(){var x,w=this,v=w.w
if(v===$){x=Math.sin(w.gQ8().a*3.141592653589793/180)
w.w!==$&&A.ai()
w.w=x
v=x}return v},
gaCA(){var x,w=this,v=w.x
if(v===$){x=Math.cos(w.gQ8().a*3.141592653589793/180)
w.x!==$&&A.ai()
w.x=x
v=x}return v},
aT8(b9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7=this,b8=b7.e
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
if(g===0){b7.ad3(j,0.16*h,0.48*h,h,h)
continue}for(f=0,e=0,d=0;d<4;++d){a0=l+((d&1)===0?-0.25:0.25)/t
a1=p+(d<2?-0.25:0.25)/t
a2=Math.sqrt(Math.max(0,1-a0*a0-a1*a1))
a3=b7.gaCA()
a4=b7.gaZ7()
a5=0.5-Math.asin(Math.min(1,Math.max(-1,a1*a3+a2*a4)))/3.141592653589793
a4=Math.atan2(a0,a2*a3-a1*a4)
a6=b7.y
if(a6===$){a3=b7.gQ8()
b7.y!==$&&A.ai()
a6=b7.y=a3.b/360+0.5}a7=C.b.F(a4/6.283185307179586+a6,1)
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
b7.ad3(j,0.15*b2+0.015*b3+0.2*b4+0.08*b5+0.16*b6,0.14*b2+0.085*b3+0.72*b4+0.34*b5+0.48*b6,0.13*b2+0.21*b3+0.92*b4+0.8*b5+b6,g+b6)}},
ad3(d,e,f,g,h){var x=this.gaph(),w=C.b.J(Math.min(e,1)*255)
x.$flags&2&&A.X(x)
x[d]=w
x[d+1]=C.b.J(Math.min(f,1)*255)
x[d+2]=C.b.J(Math.min(g,1)*255)
x[d+3]=C.b.J(h*255)}}
B.a89.prototype={
n(d){var x=null,w=A.L(d,C.af,y.w).w
return new A.ik(A.d7(A.O(A.a([this.c,A.bk(new B.aNF(this))],y.p),C.y,x,C.e,C.i,0,C.j),C.q,x,C.a_,x,new A.N(0,0,0,24+w.r.d),x,x,!1,C.a2),x)},
aBf(d,e){var x,w,v=null,u=A.nX(A.L(d,C.a1,y.w).w.a),t=e-2*u,s=A.ao(d,C.C)
s=s==null?v:s.gaj()
x=t+12
w=Math.max(1,C.b.dH(x,340*Math.max(1,(s==null?C.x:s).a3(10)/10)+12))
s=this.d.length
return new A.S(new A.N(u,0,u,0),new A.bd(C.U,v,v,new A.a7(x*Math.min(w,s)/w-12,v,new E.ET(s,340,12,new B.aNE(this,t),v),v),v),v)}}
B.IS.prototype={
n(d){var x=this,w=A.z(d).ok,v=x.e?18:22,u=x.c
return A.bo(new B.bib(x,v,x.d-2*v-2,A.L(d,C.a1,y.w).w.a.b,w.e.bT(28),w),null,"M\xedralo por dentro, capa a capa: "+u.d+". "+u.Q,44,x.f,!1,x.r,24,C.a5,null)}}
B.aiK.prototype={
n(d){var x=null,w=this.c?C.l:C.H
return new A.b2(new A.ag(w,x,x,A.aC(24),x,x,C.v),C.W,new A.S(D.abl,A.ah(A.a([D.aVs,new A.c4(1,C.ah,A.u("M\xedralo por dentro, capa a capa",x,x,x,x,x,A.z(d).ok.x.rh(C.F,1.3),x,x,x,x),x)],y.p),C.p,C.e,C.A,9,x),x),x)}}
B.Qs.prototype={
Z(){return new B.akM()}}
B.akM.prototype={
acQ(d){if(d===this.d)return
$.a9.ok$.push(new B.blC(this,d))},
n(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.a
m.toString
x=m.c
w=m.d
v=A.bKS(x)
m=A.a([v.b,v.a],y.O)
u=A.cz(C.R,2)
t=w*0.76
s=y.p
t=A.a([A.cm(new A.H1(x,new A.B(t,t),n),n,n)],s)
if(x.ay.length!==0)t.push(o.aUB(d))
m=A.a([A.bN(n,A.bNF(A.aA(C.G,t,C.q,C.aj,n)),C.u,n,n,new A.ag(n,n,n,n,n,new A.fp(C.ya,0.86,C.n,n,0,m,n,n),C.aS),new A.ag(n,n,u,n,n,n,C.aS),w,n,n,n,n,n,w)],s)
if(x.ch.length!==0&&o.d!==!1){u=o.d
r=A.z(d)
t=r.ok
q=t.at.aR(C.bq)
t=r.D3(t.b5f(q))
s=A.a([new A.Qa(o.a.c,n,n)],s)
p=o.a.c.dx
if(p!=null)s.push(A.u("Foto: "+p,n,n,n,n,n,q,C.ap,n,n,n))
m.push(A.add(new A.ui(t,A.O(s,C.p,n,C.e,C.i,0,C.j),n),!0,!0,!0,u===!0))}return A.O(m,C.p,n,C.e,C.i,0,C.j)},
aUB(d){var x=this,w=x.a
return A.bP9(w.c.ay,C.b.bZ(w.d*1.5*A.L(d,C.bL,y.w).w.b),new B.blz(x),C.eX,new B.blA(x),"Foto de "+x.a.c.d)}}
B.WG.prototype={
n(d){var x=null
return A.am(x,x,x,A.u(this.c,x,x,x,x,x,A.z(d).ok.x.aR(C.bq),x,x,x,x),!1,x,x,x,!1,x,!1,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x)}}
B.C4.prototype={
n(d){var x=null
return new A.S(C.lJ,A.u(this.c,x,x,x,x,x,this.d,x,x,x,x),x)}}
B.abr.prototype={
n(d){var x,w=this,v=w.aYC(d),u=w.c.fy,t=w.d
if(u==null||t==null)return v
x=w.f
return A.bk(new B.aXV(w,A.hB(new B.FT(u,t,x,null),x),v))},
aYC(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.z(d).ok.z
j.toString
x=l.c.fy!=null
w=A.a([],y.B)
v=l.w
if(v!=null){u=x
t=v}else{t=k
u=!1}if(u)w.push(A.mw("Verlo en el planeta",k,D.aKd,!0,k,t,k,!0))
s=l.x
u=s==null
if(!u){r=x
q=s}else{q=k
r=!1}if(r)w.push(A.mw("Bajar a verlo",k,D.aKR,!1,k,q,k,!0))
r=A.a([x?"Los mares en color, de forma aproximada.":"No se sabe bien en qu\xe9 mares vive."],y.s)
p=l.e
if(p.length!==0)r.push(l.gaMj())
o=y.p
r=A.a([D.b4W,C.bd,A.u(C.c.aC(r," "),k,k,k,k,k,j,k,k,k,k)],o)
n=l.r
m={}
m.a=null
if(n!=null){m.a=n
p=p.length!==0}else p=!1
if(p)r.push(A.bk(new B.aXU(m,l,j)))
if(w.length!==0)C.c.E(r,A.a([C.bf,A.c8(C.K,w,C.b9,C.V,k,C.K,9,9)],o))
if(x&&u)C.c.E(r,A.a([C.bf,A.u("Todav\xeda no hay un sitio preparado para bajar a verlo.",k,k,k,k,k,j.aR(C.bq),k,k,k,k)],o))
return A.O(r,C.r,k,C.e,C.i,0,C.j)},
gaMj(){var x,w=this.e,v=w.length,u=v===1?"un arrecife":""+v+" arrecifes"
if(this.r!=null)return"Est\xe1 en "+u+" del atlas:"
v=A.d3(w,0,A.eQ(3,"count",y.S),A.af(w).c)
x=new A.as(v,new B.aXS(),v.$ti.j("as<aB.E,m>")).aC(0,", ")
w=w.length>3?"\u2026":"."
return"Est\xe1 en "+u+" del atlas: "+x+w}}
B.abt.prototype={
n(d){return A.O(A.a([D.b4X,new E.ET(this.c.length,116,10,new B.aXZ(this,d),null)],y.p),C.y,null,C.e,C.i,8,C.j)},
aYB(d,e,f){return A.bo(new B.aXX(e,f),null,e.d,44,null,!1,new B.aXY(this,e),14,C.a5,null)}}
B.abu.prototype={
n(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.c,j=k.id,i=k.k1,h=y.p,g=A.a([],h)
if(m.d===C.Y){x=""+k.c
w=y.L
x=A.a([m.Jg(d,"Identificador en WoRMS:",A.a([new A.j(x,"https://www.marinespecies.org/aphia.php?p=taxdetails&id="+x)],w))],h)
if(j.length!==0){v=A.a([],w)
for(u=j.length,t=0;t<j.length;j.length===u||(0,A.p)(j),++t){s=j[t]
r=A.eD(s,0,l).go4()
v.push(new A.j(A.yq(r,"www.","",0),s))}x.push(m.Jg(d,"Fuentes:",v))}if(i.length!==0)x.push(m.Jg(d,"Sus mares:",A.a([new A.j(C.f.fn(A.eD(i,0,l).go4(),"www.",""),i)],w)))
g.push(A.c8(C.K,x,C.aL,C.V,l,C.K,0,14))}q=k.k2
p=k.k3
o=k.db
n=A.mM(d)
h=A.a([],h)
x=q.length!==0
if(x&&p.length===0)h.push(new B.C4("Silueta: "+q,n,l))
else if(x)h.push(m.Jg(d,"Silueta:",A.a([new A.j(q,p)],y.L)))
if(o!=null)h.push(new B.C4(o,n,l))
g.push(A.c8(C.K,h,C.b9,C.V,l,C.K,0,14))
return A.O(g,C.r,l,C.e,C.i,0,C.j)},
Jg(d,e,f){var x,w,v,u,t,s,r=A.a([new B.C4(e,A.mM(d),null)],y.p)
for(x=f.length,w=e+" ",v=0;v<f.length;f.length===x||(0,A.p)(f),++v){u={}
t=f[v]
u.a=null
s=t.a
u.a=t.b
r.push(new A.BK(s,w+s+". Abrir en otra pesta\xf1a",new B.aY_(u),!0,!1,A.z(d).ok.at.ia(C.bq,13.5,0.1),null))}return A.c8(C.K,r,C.b9,C.V,null,C.K,0,8)}}
B.abs.prototype={
n(d){var x,w,v=this,u=null,t=v.c,s=y.p,r=A.a([new B.abr(t,v.f,v.r,v.w,v.Q,v.as,v.at,u)],s),q=B.ch2(t,v.d),p=q.length
if(p!==0)C.c.E(r,A.a([C.iY,new B.abt(q,v.x,u)],s))
r.push(C.cj)
r.push(new B.abu(t,v.e,u))
t=v.y
p=t==null
if(!p||v.z!=null){x=A.a([],s)
if(!p)x.push(A.mw("Anterior",u,C.we,!1,u,t,u,!0))
w=v.z
if(w!=null)x.push(A.mw("Siguiente",D.OM,u,!1,u,w,u,!0))
C.c.E(r,A.a([C.bf,A.c8(C.K,x,C.aL,C.V,u,C.K,9,9)],s))}return A.O(r,C.y,u,C.e,C.i,0,C.j)}}
B.Su.prototype={
Z(){var x=null
return new B.a_f(new A.b_(0,$.aj(),y.G),C.t,A.d_(!0,"Tama\xf1o",!0,!0,x,x,!1),A.d_(!0,"El desfile",!0,!0,x,x,!0),D.PZ,x,x)},
Er(d){return this.f.$1(d)},
rQ(d){return this.r.$1(d)}}
B.a_f.prototype={
gK1(){var x,w=this,v=w.f
if(v===$){x=w.jg(w.gaZk())
w.f!==$&&A.ai()
w.f=x
v=x}return v},
aq(){var x,w=this
w.aM()
x=w.UU(w.a.e)
w.UV(x<0?B.chh(w.a.d):x)},
aO(d){var x,w,v=this
v.aV(d)
x=d.d
if(!A.da(x,v.a.d)){v.y=null
v.z=D.PZ
v.UV(v.aZc(x[C.b.J(v.e)]))}w=v.UU(v.a.e)
if(d.e!=v.a.e&&w>=0)v.UV(w)},
i(){var x,w=this
w.gK1().i()
x=w.d
x.T$=$.aj()
x.L$=0
w.w.i()
w.x.i()
w.axi()},
UU(d){return C.c.hK(this.a.d,new B.brB(d))},
aZc(d){var x,w,v,u,t,s,r,q=this.UU(d.a)
if(q>=0)return q
x=new B.brv(d)
for(w=A.bc(this.a.d,0,y.U),v=J.a4(w.a),w=w.b,u=new A.b7(v,w),t=0;u.p();){s=u.c
s=s>=0?new A.j(w+s,v.gC()):A.Y(A.az())
r=s.a
if(x.$1(s.b)<x.$1(this.a.d[t]))t=r}return t},
UV(d){this.gK1().bO()
this.e=d
this.d.sl(d)},
xE(d){var x,w=this,v=w.a,u=v.Er(v.d[C.b.J(w.e)].a)
w.O(new B.brA(w,d))
v=w.a
x=v.Er(v.d[C.b.J(w.e)].a)
if(u!==x&&u.gbC())x.bo()
v=w.x
if(!v.gbC())v.bo()
v=w.c
v.toString
if(A.L(v,C.w,y.w).w.ax)w.d.sl(w.e)
else{v=w.gK1()
if(v.a==null&&!J.k(w.d.a,w.e)){w.r=C.t
v.fO()}}},
aZl(d){var x,w,v,u,t=this,s=t.r
t.r=d
x=t.d
w=x.a
v=t.e
u=(v-w)*Math.pow(0.84,(d.a-s.a)/1e6*60)
x.sl(Math.abs(u)<0.004?v:v-u)
if(J.k(x.a,t.e))t.gK1().bO()
if(!A.o_(t.abB(),t.z))t.O(new B.brE())},
abB(){var x,w=this,v=new B.brC(w),u=w.e,t=w.d,s=Math.abs(u-t.a)>8
u=A.eB(v.$1(u),y.S)
for(t=J.a4(v.$1(t.a));t.p();){x=t.gC()
if(!s||w.z.A(0,x))u.P(0,x)}return u},
aZf(d,e){var x,w,v,u,t=this,s=e.b
A:{if(C.by.k(0,s)){x=C.b.J(t.e)-1
break A}if(C.bz.k(0,s)){x=C.b.J(t.e)+1
break A}if(C.dR.k(0,s)){x=0
break A}if(C.dQ.k(0,s)){x=t.a.d.length-1
break A}x=null
break A}w=$.eu.c8$
w===$&&A.b()
v=!0
if(x!=null)if(!(e instanceof A.i_)){w=w.a
u=A.K(w).j("ay<2>")
if(!(new A.ay(w,u).A(0,C.e6)||new A.ay(w,u).A(0,C.eE)))w=new A.ay(w,u).A(0,C.e5)||new A.ay(w,u).A(0,C.eC)||new A.ay(w,u).A(0,C.e7)||new A.ay(w,u).A(0,C.eF)
else w=v}else w=v
else w=v
if(w)return C.aE
t.xE(x)
return C.b5},
Js(d,e,f,g,h){var x,w,v
d.bo()
x=d.e
w=x==null?null:x.gad()
if(!(w instanceof A.Q))return
x=w.gG()
v=this.c
v.toString
w.lo(new A.i(0,-8,0+(0+x.a),-8+(0+x.b+16+A.L(v,C.af,y.w).w.r.d)))},
aZh(d){var x=null
return this.Js(d,x,x,x,x)},
aZi(d,e){return this.Js(d,null,e,null,null)},
aZj(d,e,f,g){return this.Js(d,e,null,f,g)},
n(d){return A.bk(new B.brI(this))},
aZm(){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.z,i=A.a3(j,A.K(j).c)
C.c.iv(i)
j=l.y
x=j.b
w=l.d
v=l.c
v.toString
v=A.z(v).ok.x.bT(13)
u=l.c
u.toString
u=A.ao(u,C.C)
u=u==null?k:u.gaj()
if(u==null)u=C.x
t=l.y
t.toString
s=A.a([],y.p)
for(r=i.length,q=y.o,p=0;p<i.length;i.length===r||(0,A.p)(i),++p){o=i[p]
n=l.a.d[o]
m=l.y.ga1Q()[o]
s.push(new B.Wd(n,l.y.ga1Q()[o],o===C.b.J(l.e),new A.au(new A.j(n.a,m),q)))}return A.eg(A.eG(k,new A.cn(!0,A.bN(k,A.bm(A.aEK(s,C.u,new B.bk8(t,i,w,w)),new B.apd(j,w,v,u,w),k,k,C.Q),C.c2,k,k,D.UM,k,x.b,k,k,k,k,k,k),k),C.aw,!0,k,k,k,k,new B.brF(l),k,new B.brG(l),k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),C.j0,k,k,k,k)},
aZd(){var x=this,w=null,v=x.a.d.length-1,u=x.e,t=A.aYv(w,C.jo,w,w,w,w,w,w,w,w,C.jo,w,w,w,C.H.u(0.5),D.aTh,C.h9,w,w,w,w,w,F.qn,C.H,w,D.aTj,w,$.bM2(),w,4,D.W8,w,w,w,w,w),s=x.e
return A.ah(A.a([new B.a_u("M\xe1s peque\xf1o",2,u===0,new B.brw(x),w),A.aN(new A.a7(w,44,E.bIu(E.bRt(v,x.w,"Tama\xf1o",v,0,new B.brx(x),new B.bry(x),s),t),w),1),new B.a_u("M\xe1s grande",0,s===v,new B.brz(x),w)],y.p),C.p,C.e,C.i,12,w)},
aZn(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=p.c
n.toString
x=A.z(n).ok
w=p.a.d[C.b.J(p.e)]
n=w.y
v=A.rc(n)
u=p.w.gbC()
t=A.u(w.d,o,o,o,o,o,x.e.bT(28),o,o,o,o)
n=A.bY1(n)
v=v==null?"No hay nada que puedas ver con lo que compararlo. ":""
s=y.p
r=A.am(o,o,o,A.O(A.a([new A.jN(t,o),A.u(n+" "+v+w.Q+".",o,o,o,o,o,x.z.dh(C.bq,15),o,o,o,o)],s),C.r,o,C.e,C.i,0,C.j),!0,o,o,o,!1,o,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,!u,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
q=A.mw("Abrir su ficha",o,o,!0,p.a.Er(w.a),new B.brH(p,w),o,!0)
n=d?C.V:C.a2
v=d?24:8
u=d?C.i:C.A
t=d?C.p:C.r
return A.bHj(A.a([new A.c4(d?1:0,C.aY,r,o),q],s),t,n,o,C.e,u,v,o,o,C.j)}}
B.a_u.prototype={
n(d){return A.bo(new B.bsM(this),null,this.c,44,null,!1,this.f,22,C.a5,null)}}
B.Wd.prototype={
Z(){return new B.agW()}}
B.agW.prototype={
bf(){var x,w,v=this
v.bP()
x=v.c
x.toString
v.d=A.v_(x,null)
x=v.a.d
w=v.c
w.toString
v.e=C.b.bZ(x*A.L(w,C.bL,y.w).w.b)},
i(){var x,w,v=this,u=v.a.c.cx
if(u.length!==0){x=v.e
x===$&&A.b()
x=C.h.q(x,1,512)
w=v.d
w===$&&A.b()
new A.GG(new A.pH(u,null,null),x,null).Ly(w)}v.ah()},
n(d){var x,w=this.a,v=w.d
w=A.bFq(w.c)
x=this.a
return new A.a7(v,v/w,new A.H0(x.c,x.d,x.e,null),null)}}
B.bk8.prototype={
FA(d,e){return C.hQ},
jP(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=B.aPw(this.b,this.d.a)
for(x=A.bc(this.c,0,y.S),w=J.a4(x.a),x=x.b,v=new A.b7(w,x),u=f.b,t=f.a.a;v.p();){s=v.c
s=s>=0?new A.j(x+s,w.gC()):A.Y(A.az())
r=s.a
q=s.b
if(f.FT(q)){s=f.us(q)
s=Math.max(Math.abs(s.c-s.a),Math.abs(s.d-s.b))<9}else s=!0
if(s)continue
p=t[q]
o=f.us(q)
s=o.a
n=o.c-s
m=o.b
l=Math.max(Math.abs(n),Math.abs(o.d-m))
k=p.a
j=D.vI.h(0,k)
if(j==null)j=432
i=C.ix.h(0,k)
if(i==null)i=1.5
h=l/Math.max(Math.abs(j),Math.abs(512/i-80))
i=512*h
n=s+n/2-i/2
C.ix.h(0,k)
g=(n+i-n)/d.Ok(r).a
s=new Float64Array(16)
l=new A.cx(s)
l.oE()
s[14]=0
s[13]=m-40*h
s[12]=n
l.nl(g,g,1,1)
d.a_d(r,0.42+0.58*Math.max(0,1-Math.abs(q-u)),l)}},
hf(d){return!1},
aW(d){return d.b!==this.b||!A.da(d.c,this.c)}}
B.apd.prototype={
a0(a6,a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.b,a0=B.aPw(d,e.c.a),a1=d.b,a2=a1.b-d.c,a3=a0.b,a4=C.b.J(a3),a5=A.a([],y.t)
for(d=d.a,x=0;x<d.length;++x)if(a0.FT(x))a5.push(x)
for(w=a5.length,v=a2-12,u=a6.a,t=0;t<a5.length;a5.length===w||(0,A.p)(a5),++t){x=a5[t]
s=a0.us(x)
if(Math.max(Math.abs(s.c-s.a),Math.abs(s.d-s.b))<9){r=a0.us(x)
q=0.42+0.58*Math.max(0,1-Math.abs(x-a3))
s=r.a
p=r.c-s
s+=p/2
p=Math.max(1.3,Math.max(Math.abs(p),Math.abs(r.d-r.b))/2)
$.o()
o=new A.b1(C.L,C.O,C.S,C.T,C.N)
o.r=C.R.u(q).gl()
n=o.Y()
u.drawCircle(s,v,p,n)
n.delete()
p=new A.b1(C.L,C.O,C.S,C.T,C.N)
p.b=C.D
p.r=C.R.u(0.65*q).gl()
n=p.Y()
u.drawCircle(s,v,11,n)
n.delete()}}a3=a7.a
$.o()
w=A.n()
w.r=C.lf.gl()
a6.ba(new A.i(0,a2,0+a3,a2+1),w)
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
i=j*B.bSu(w)
h=k+i+34
w=a0.f
w===$&&A.b()
B.cac(a6,a7,w,new B.brr(l,e,k,i,a2,a6,a7,j,m))}else h=0
w=d[a4].y
w=A.rc(w)==null?"menos de 0,1 mm":A.bKJ(w)
e.aZ2(a6,w,a1.a*0.6,m,C.l)
for(a1=a5.length,t=0;t<a5.length;a5.length===a1||(0,A.p)(a5),++t){x=a5[t]
r=a0.us(x)
g=Math.max(r.a,h)
f=Math.min(r.c,a3)-g
if(x===a4||f<=78)continue
e.US(a6,d[x].d,g+f/2,m,C.m.u(0.8),f*1.1)}},
US(d,e,f,g,h,i){var x,w,v,u,t,s,r=null,q=A.dy(r,r,1,r,A.aZ(r,r,r,r,r,r,r,r,r,this.d.aR(h),e),C.ai,C.a0,r,this.e,C.aq)
q.cY()
x=q.b
w=x.c
v=x.a.c.gb1()
u=w/2+6
x=this.b
t=x.b
x=x.c
s=A.d6(new A.c(C.b.q(f,u,Math.max(u,t.a-u)),t.b-x+x/2),v,w)
if(w<=i&&!C.c.bg(g,s.bv(6).gpG())){q.a0(d,new A.c(s.a,s.b))
g.push(s)}q.i()},
aZ2(d,e,f,g,h){return this.US(d,e,f,g,h,1/0)},
aZ1(d,e,f,g){return this.US(d,e,f,g,C.m,1/0)},
aW(d){return d.b!==this.b||!d.d.k(0,this.d)||!d.e.k(0,this.e)}}
B.a1K.prototype={
i(){var x=this,w=x.aP$
if(w!=null)w.U(x.gdf())
x.aP$=null
x.ah()},
bt(){this.bV()
this.bR()
this.dg()}}
B.aYj.prototype={
ay4(d,e,f){var x,w,v,u,t,s,r,q,p,o,n
for(x=this.a,w=x.length,v=this.d,u=this.e,t=0,s=0;s<x.length;x.length===w||(0,A.p)(x),++s){r=x[s]
q=r.a
p=D.vI.h(0,q)
if(p==null)p=432
q=C.ix.h(0,q)
q=512/(q==null?1.5:q)-80
o=r.y
n=o/Math.max(Math.abs(p),Math.abs(q))
p*=n
v.push(new A.B(p,q*n))
u.push(t+p/2)
t+=p*1.18+o*0.06}},
a1d(d){var x,w,v=this,u=A.rc(v.a[d].y),t=u==null,s=t?null:u.c
if(s==null)s=0
t=t?null:B.bSu(u)
if(t==null)t=0
x=v.b
w=v.d[d]
return Math.min(x.a*0.52/(w.a+s*t),(x.b-v.c-40)/Math.max(w.b,s))},
ga1Q(){var x,w=this,v=w.f
if(v===$){x=A.aKB(w.a.length,new B.aYk(w),!0,y.i)
w.f!==$&&A.ai()
w.f=x
v=x}return v},
gb_4(){var x,w,v,u=this,t=u.r
if(t===$){x=A.a([],y.u)
for(w=u.a,v=0;v<w.length;++v)x.push(B.aPw(u,v))
u.r!==$&&A.ai()
u.r=x
t=x}return t}}
B.a8R.prototype={
us(d){var x,w,v,u,t,s=this.a,r=s.d[d],q=this.c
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
FT(d){var x=this.us(d),w=!1
if(x.c>=0)if(x.a<=this.a.b.a)w=d===C.b.J(this.b)||x.gmZ()>=1.5
return w},
gb3h(){var x,w,v,u=this,t=u.a.a.length,s=A.a([],y.t)
for(x=0;x<t;++x){if(u.FT(x)){w=u.us(x)
w=!(Math.max(Math.abs(w.c-w.a),Math.abs(w.d-w.b))<9)}else w=!1
if(w)s.push(x)}w=A.cD(s)
if(w==null)w=C.b.J(u.b)
v=C.b.J(u.b)
w=Math.max(0,Math.min(A.eE(w),v)-1)
s=A.cs(s)
return new A.j(w,Math.min(t-1,Math.max(A.eE(s==null?v:s),v)+1))}}
B.SN.prototype={
Z(){var x=null
return new B.a_j(A.lw(0,!1,x,x),A.d_(!0,"Cerrar la ficha",!0,!0,x,x,!1),A.d_(!0,"Anterior",!0,!0,x,x,!1),A.d_(!0,"Siguiente",!0,!0,x,x,!1))}}
B.a_j.prototype={
aq(){this.aM()
$.a9.ok$.push(new B.bss(this))},
aO(d){var x=this
x.aV(d)
if(d.c.a===x.a.c.a)return
x.w=!0
if(!x.f.gbC()&&!x.r.gbC())x.e.bo()},
i(){var x=this
x.d.i()
x.e.i()
x.f.i()
x.r.i()
x.ah()},
aZJ(d,e){var x,w,v,u,t,s=e.b
A:{if(C.by.k(0,s)){x=this.a.Q
break A}if(C.bz.k(0,s)){x=this.a.as
break A}x=null
break A}w=$.a9.aA$.d.c
v=w==null?null:w.e
w=$.eu.c8$
w===$&&A.b()
u=!0
if(x!=null)if(e instanceof A.h0){w=w.a
t=A.K(w).j("ay<2>")
if(!(new A.ay(w,t).A(0,C.e6)||new A.ay(w,t).A(0,C.eE)))if(!(new A.ay(w,t).A(0,C.e5)||new A.ay(w,t).A(0,C.eC)))if(!(new A.ay(w,t).A(0,C.e7)||new A.ay(w,t).A(0,C.eF)))w=v!=null&&A.hz(v,C.V)!=null
else w=u
else w=u
else w=u}else w=u
else w=u
if(w)return C.aE
x.$0()
return C.b5},
n(d){var x=this,w=null,v=x.a.c,u=A.bKS(v),t=A.wG(B.cij())
return A.am(w,w,w,A.eH(C.a9,!0,w,A.bm(A.cS(!1,!1,A.f4(A.Gm(C.kz,A.bk(new B.bsr(x)),x.d),w,t),w,w,w,w,!1,w,w,w,x.gaZI(),w,!0),w,w,new B.arX(u,w),C.Q),C.u,C.F,0,w,w,w,w,w,C.cU),!1,w,w,w,!1,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,v.d,w,w,w,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w,w)},
aZK(a1,a2){var x,w,v,u,t,s,r=this,q=null,p=y.w,o=A.L(a1,C.af,p).w.r,n=a2.a,m=Math.max(16,n*0.04),l=o.c,k=new A.N(m+o.a,0,m+l,0),j=n>=760,i=26+A.L(a1,C.af,p).w.r.b,h=Math.min(n-k.geh(),1240),g=n*0.05,f=(h-g)*0.4,e=r.a.c,d=a2.b,a0=new B.Qs(e,j?Math.min(f,d*0.62):Math.min(h*0.66,d*0.34),q)
d=k.D4(24,i)
x=y.p
e=A.aN(A.aA(C.G,A.a([A.d7(A.cm(new A.a7(h,q,j?A.ah(A.a([new A.a7(f,q,new B.apR(i,a0,q),q),A.aN(r.a7r(a1,a2,!0),1)],x),C.r,C.e,C.i,g,q):A.O(A.a([a0,r.a7r(a1,a2,!1)],x),C.y,q,C.e,C.i,14,C.j),q),q,q),C.q,r.d,C.a_,new A.au(e.a,y.W),d,q,q,!1,C.a2),D.aG8],x),C.q,C.aj,q),1)
d=k.D4(14+o.d,4)
w=A.ao(a1,C.C)
w=w==null?q:w.gaj()
n/=Math.max(1,(w==null?C.x:w).a3(10)/10)
v=n>=620||n<380
u=n>=380
n=A.a([],x)
t=r.a.Q
if(t!=null){w=v?C.we:q
n.push(A.mw("Anterior",q,w,!1,r.f,t,q,u))}s=r.a.as
if(s!=null){w=v?D.OM:q
n.push(A.mw("Siguiente",w,q,!1,r.r,s,q,u))}w=r.a
n.push(A.aN(new A.bd(C.ak,q,1,new B.aed(w.x,w.y,q),q),1))
n=A.O(A.a([e,A.hH(new A.S(d,A.ah(n,C.p,C.e,C.i,9,q),q),C.rV,!0)],x),C.p,q,C.e,C.i,0,C.j)
p=A.nX(A.L(a1,C.a1,p).w.a)
return A.aA(C.G,A.a([n,A.aY(q,A.bo(new B.bsp(),q,"Cerrar",44,r.e,!1,r.a.y,22,C.a5,q),q,q,q,p+l,12+o.b,q)],x),C.q,C.aj,q)},
a7r(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h={}
h.a=null
x=j.a
x.toString
h.a=x.c
w=A.z(d).ok
v=j.a
v.toString
u=v.c
t=A.z(d).ok.x.bT(15)
s=j.w
r=t.aR(C.H)
v=v.f===C.Y?A.aZ(i,i,i,i,i,i,i,i,i,C.Rp,u.b):A.aZ(i,i,i,i,i,i,i,i,i,i,u.e)
q=y.R
s=A.am(i,i,i,A.fD(A.aZ(A.a([A.aZ(A.a([D.aYY,v],q),i,i,i,i,i,i,i,i,D.b0b,i)],q),i,i,i,i,i,i,i,i,r,u.d),i,i,i,i,i,i,i,i),!0,i,i,i,!1,i,!1,i,i,i,i,i,i,i,i,i,i,i,i,i,i,s,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i)
r=A.am(i,i,i,A.bk(new B.bsk(h,w,e)),!1,i,i,i,!1,i,!1,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i)
q=A.ao(d,C.C)
v=q==null?i:q.gaj()
q=y.p
v=A.a([s,C.bR,r,C.bB,new A.bd(C.U,i,i,new A.bn(new A.a6(0,590*Math.max(1,(v==null?C.x:v).a3(10)/10),0,1/0),A.u(h.a.as,i,i,i,i,i,w.y.bT(17),i,i,i,i),i),i),C.n1,new A.So(h.a,i)],q)
p=j.a.d
r={}
r.a=null
r.a=p
s=h.a
v.push(new A.qJ("Registros reales \xb7 OBIS",A.O(A.a([new A.ix(new B.bsl(r,h),new B.bsm(j),"Mapa OBIS",i,y.d),new A.ix(new B.bsn(r,h),new B.bso(),"Estad\xedsticas OBIS",i,y.g)],q),C.p,i,C.e,C.i,0,C.j),new A.au(s.c,y.a)))
v.push(C.iX)
h=h.a
s=j.a
r=s.e
q=s.r
o=s.w
n=f?172:120
m=s.z
l=s.at
k=s.ax
v.push(B.bRj(r,n,q,x.f,s.ay,i,k,i,l,m,o,h))
return A.O(v,C.y,i,C.e,C.i,0,C.j)}}
B.apR.prototype={
n(d){var x=A.hz(d,null).d
x.toString
return A.fX(x,new B.bsO(this,x),new A.cA(this.d,null))}}
B.arX.prototype={
a0(d,e){var x=e.a,w=e.b,v=d.a
v.clipRect(A.bb(new A.i(0,0,0+x,0+w)),$.df()[1],!0)
v.translate(x*0.27,w*0.38)
d.hw(x*0.8,w*0.9)
$.o()
w=A.n()
x=this.b
w.sae(A.cE(C.k,1,A.a([x.b,x.a,C.F],y.O),C.hk,C.n,null,null,0))
d.m1(w)},
aW(d){return!d.b.k(0,this.b)}}
B.aed.prototype={
n(d){return A.bk(new B.b3a(this))}}
var z=a.updateTypes(["q(+at,item(i,ku))","~()","ja(cT,hs)","h(h,wr)","d(ku,d)","~(cT{alignment:d?,alignmentPolicy:qO?,curve:jx?,duration:aJ?})","~(ku,d{above!d,below!d})","d(d,+at,item(i,ku))","~(il)","~(nq)","cT(m)","~(dx)","IS(h,d)","~(aJ)","aq<uc>()","j5(uc)","aq<ub>()","j5(ub)"])
B.aYR.prototype={
$2(d,e){return d+e.c},
$S:z+3}
B.aYS.prototype={
$2(d,e){return Math.max(d,e.c)},
$S:z+3}
B.bCe.prototype={
$1(d){return d.a},
$S:1207}
B.bCf.prototype={
$2(d,e){return C.h.b7(d.b,e.b)},
$S:1208}
B.bEb.prototype={
$1(d){var x,w,v
for(x=this.a,w=this.b,v=y.y;x.length<=d;)x.push(A.bR(w,!1,!1,v))
return x[d]},
$S:1209}
B.bE9.prototype={
$4(d,e,f,g){var x,w,v,u,t,s,r
for(x=e+g,w=this.a,v=d+f,u=e;u<x;++u){t=w.$1(u)
A.f7(d,v,J.c3(t),null,null)
s=A.af(t)
r=new A.eC(t,d,v,s.j("eC<1>"))
r.k9(t,d,v,s.c)
if(r.A(0,!0))return!1}return!0},
$S:1210}
B.bEa.prototype={
$1(d){var x,w,v,u,t,s,r=this,q=r.b,p=Math.min(d.b,q),o=d.a
for(x=r.c,w=r.a;!J.yx(x.$1(w.a),!1);)++w.a
v=w.a
for(w=r.d,q-=p,u=0;!w.$4(u,v,p,o);)if(u<q)++u
else{t=v+1
v=t
u=0}for(q=v+o,w=u+p,s=v;s<q;++s)J.c1r(x.$1(s),u,w,!0)
return new A.i(u,v,w,q)},
$S:1211}
B.b3o.prototype={
$2(d,e){return Math.max(d,e.d)},
$S:1212}
B.b3q.prototype={
$1(d){return d.d>this.a},
$S:167}
B.b3p.prototype={
$1(d){return d.b<this.a},
$S:167}
B.aYU.prototype={
$2(d,e){var x=this,w=null,v=x.b?C.t:C.et,u=x.a,t=B.bYe(u.c),s=A.cz(C.l.u(e?0.5:0.09),1)
return A.cV(A.bk(new B.aYT(u,x.c,e,x.d,x.e,x.f,x.r,x.w)),C.c2,w,w,C.I,new A.ag(w,w,w,C.nB,w,t,C.v),v,new A.ag(w,w,s,C.nB,w,w,C.v),w,w,w,w,w)},
$S:10}
B.aYT.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l=n.b,k=n.a,j=k.c,i=e.b,h=e.d
l=A.aY(m,new B.apZ(n.c,new A.q8(j,new A.B(i,Math.max(0,h-l-n.d)),0.06,m),m),m,m,m,m,l,m)
h=A.e1(0,D.a96,m,0,0,h*0.4)
x=n.f
w=x.x
v=y.p
u=A.aY(m,A.ah(A.a([A.aN(k.e?new A.bd(C.U,m,m,new B.apG(k.d,m),m):C.a4,1),A.u(n.e,m,m,m,m,m,w.dh(D.a1s,13),m,m,m,m)],v),C.p,C.e,C.i,8,m),m,m,12,12,9,m)
k=k.d
t=k?22:14
s=k?22:14
r=k?20:12
q=j.d
if(k){k=A.L(d,C.a1,y.w).w
w=A.u(q,m,m,m,m,m,w.dh(C.R,15),m,m,m,m)
x=x.e
x.toString
k=A.O(A.a([w,new A.jN(A.u(j.Q,m,3,C.aA,m,m,x.ri(C.b.q(k.a.a*0.025,25,32),1.1,-0.3),m,m,m,m),m)],v),C.r,m,C.e,C.i,5,C.j)}else{p=A.z(d).ok
o=p.f.di(17,1.15)
k=A.u(q,m,m,m,m,m,o.bT(A.mJ(d,q,o,i-28)),m,m,m,m)
j=p.z
j.toString
k=A.O(A.a([k,A.u(n.r,m,2,C.aA,m,m,j.b62(C.bq,13,n.w?C.c3:m,1.3),m,m,m,m)],v),C.r,m,C.e,C.i,3,C.j)}return A.aA(C.G,A.a([l,h,u,A.aY(r,k,m,m,t,s,m,m)],v),C.q,C.Z,m)},
$S:163}
B.bs9.prototype={
$2(d,e){var x=null,w=!this.a.c?x:A.cD(new A.ap(D.arF,new B.bs8(d,this.b,e),y.bw)),v=w==null,u=v?6:9,t=A.aC(10),s=A.a([D.aVu],y.p)
if(!v)s.push(A.u(w,x,1,x,x,x,this.b,x,x,x,x))
return A.bN(x,A.ah(s,C.p,C.e,C.A,5,x),C.u,x,x,new A.ag(C.m,x,x,t,x,x,C.v),x,x,x,x,new A.N(6,2,u,2),x,x,x)},
$S:1213}
B.bs8.prototype={
$1(d){return C.b.bZ(A.Dv(this.a,d,this.b,null,null,1/0,null).a)+35<=this.c.b},
$S:40}
B.btf.prototype={
$3(d,e,f){return A.fQ(A.TK(C.M,f,1+0.07*e),new A.c(5*e,0))},
$S:419}
B.azi.prototype={
$4$above$below(d,e,f,g){var x,w,v,u,t,s=this,r=s.a
r.a=Math.max(r.a+f,C.c.bG(s.c,C.be)+20)
x=s.e
w=s.d.$2(d,x)
v=s.b
u=s.f
t=r.a
v.b.push(new A.Yv(new A.i(u,t,u+x,t+w),d))
v.c.push(new A.Jh(e,r.a))
r.a=r.a+Math.max(g,w+30)},
$S:z+6}
B.azj.prototype={
$1(d){return d.d===this.a.a},
$S:228}
B.azl.prototype={
$1(d){var x,w,v,u=this,t=u.d,s=u.a.b,r=u.b,q=u.c
for(;;){if(!(r.length!==0&&C.c.ga6(r).a<=d))break
x=C.c.n5(r,0)
w=C.c.gX(s).b instanceof B.xz?0:180
v=t?96:66
q.$4$above$below(new B.A0(x),x.a,w,v)}},
$S:7}
B.azk.prototype={
$1(d){return d.b>this.a},
$S:1215}
B.b6R.prototype={
$1(d){var x,w,v,u,t,s=this.a
if(s.c==null)return
x=s.r
x===$&&A.b()
x=x.b
w=x.length
v=0
for(;v<x.length;x.length===w||(0,A.p)(x),++v){u=x[v]
t=u.b
if(t instanceof B.pD&&t.a.a===s.a.f)s.a4u(u.a)}},
$S:2}
B.b6Z.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=A.R(1/0,e.a,e.b),g=A.R(1/0,e.c,e.d),f=A.ao(d,C.C)
f=f==null?i:f.gaj()
x=Math.max(1,(f==null?C.x:f).a3(10)/10)
f=y.w
w=A.nX(A.L(d,C.a1,f).w.a)
v=h/x<600
u=A.L(d,C.af,f).w.r.d
t=this.a
t.w=u+(v?60*Math.min(x,1.5):0)
s=A.z(d)
r=A.ao(d,C.C)
r=r==null?i:r.gaj()
if(r==null)r=C.x
q=new B.asg(d,s.ok,r,A.L(d,C.a1,f).w.a.a)
r=t.a
s=r.d
r=r.e
p=v?w:w+186*x+10
o=t.r=B.c31(s,r,h,w,h<600,p,q.gb1())
$.a9.ok$.push(new B.b6X(t))
n=new B.b5w(o)
p=t.d
f=A.bm(i,i,i,new B.arT(o,new B.b6Y(t),A.L(d,C.a1,f).w.a.gmZ(),p),C.Q)
r=t.a.c
s=t.aNi(o,n,q)
m=o.d
m===$&&A.b()
l=n.gjE()
k=o.c
j=y.p
j=A.a([new A.cA(f,i),new A.ik(A.Er(p,i,i,!1,A.a([new A.hM(r,i),s,new A.hM(new A.a7(i,u+Math.max(m-l,k[k.length-2].b+g/2-l),i,i),i)],j)),i)],j)
f=t.f
if(v)j.push(A.aY(u+10,new A.bd(C.ak,i,i,new B.Wq(f,!0,i),i),i,i,w,w,i,i))
else j.push(A.aY(i,new B.Wq(f,!1,i),i,i,i,w,g-u-176*x,i))
return A.aA(C.G,j,C.q,C.aj,i)},
$S:163}
B.b6X.prototype={
$1(d){return this.a.a69()},
$S:2}
B.b6Y.prototype={
$0(){var x=this.a,w=x.gQO()
x=x.d.gbb().at
x.toString
return w-x},
$S:37}
B.b6W.prototype={
$1(d){var x=C.c.hK(this.a.b,new B.b6U(d))
return x<0?null:x},
$S:409}
B.b6U.prototype={
$1(d){return B.bSI(d.b).k(0,this.a)},
$S:z+0}
B.b6V.prototype={
$2(d,e){return this.a.aNh(this.b.b[e],e,this.c)},
$S:150}
B.b6T.prototype={
$1(d){if(d)this.b.a4u(this.a.a)},
$S:4}
B.b6S.prototype={
$0(){return this.b.a.rQ(this.a.a)},
$S:0}
B.b1X.prototype={
$2(d,e){return new A.S(C.fv,A.bk(new B.b1W(this.a,this.b,e)),null)},
$S:51}
B.b1W.prototype={
$2(d,e){var x=null,w=this.c?1.08:1,v=A.L(d,C.w,y.w).w.ax?C.t:C.cz,u=this.a,t=u.b,s=this.b.d
return A.O(A.a([A.ve(C.M,new A.q8(t,u.a,0.05,x),C.fo,v,w),C.bd,A.fD(s.anM(t,e.b),x,x,x,x,x,C.ap,x,x),A.fD(s.akt(u.b),x,x,x,x,x,x,x,x)],y.p),C.p,x,C.e,C.i,0,C.j)},
$S:66}
B.b5x.prototype={
$2(d,e){return Math.max(d,e.a.d)},
$S:z+7}
B.b5A.prototype={
$1(d){return d.a.d>this.a},
$S:z+0}
B.b5B.prototype={
$1(d){return d.b instanceof B.pD},
$S:z+0}
B.b5z.prototype={
$1(d){return d.a.b<this.a},
$S:z+0}
B.b5y.prototype={
$1(d){return d.b instanceof B.pD},
$S:z+0}
B.bc3.prototype={
$3(d,e,f){var x=null,w=A.Ev(e).c,v=this.a,u=this.b,t=this.c
return v.d?new A.jN(new A.S(C.tO,A.dJ(C.M,A.ah(A.a([A.u(A.ca(C.b.J(e))+" m",x,x,x,x,x,u,x,x,x,x),A.u(w,x,x,x,x,x,t,x,x,x,x)],y.p),C.fn,C.e,C.i,10,C.aG),C.aF),x),x):v.aMi(d,e,w,u,t)},
$S:285}
B.aEq.prototype={
$2(d,e){var x,w,v,u=this.a,t=u.aFT(d,e.b),s=y.p,r=A.a([],s)
for(x=u.e,w=0;w<3;++w){v=D.arm[w]
r.push(new B.ar4(v,x.A(0,v),new B.aEp(u,v),null))}return A.O(A.a([t,D.aEt,A.c8(C.K,r,C.aL,C.V,null,C.K,0,4)],s),C.y,null,C.e,C.A,0,C.j)},
$S:66}
B.aEp.prototype={
$0(){return this.a.r.$1(this.b)},
$S:0}
B.aEm.prototype={
$1(d){return d+1},
$S:45}
B.aEn.prototype={
$0(){return 1},
$S:55}
B.aEo.prototype={
$0(){return this.a.f.$1(this.b)},
$S:0}
B.bar.prototype={
$2(d,e){var x,w,v,u,t,s=null,r=this.a,q=r.r,p=q?D.abO:D.abZ,o=r.f
if(o)x=C.H.u(0.15)
else x=C.l.u(e?0.08:0)
w=A.aC(14)
q=q?8:12
v=A.a([],y.p)
u=r.d
t=this.b
if(u!=null)v.push(new A.q8(u,t,0,s))
else v.push(A.xe(s,t))
t=this.c
v.push(A.aN(A.u(r.c.c,s,s,s,s,s,t,s,s,s,s),1))
v.push(A.u(""+r.e,s,s,s,s,s,t.rg(o?C.H:C.as,C.bm),s,s,s,s))
return A.bN(s,A.ah(v,C.p,C.e,C.i,q,s),C.u,s,D.Un,new A.ag(x,s,s,w,s,s,C.v),s,s,s,s,p,s,s,s)},
$S:65}
B.bvi.prototype={
$2(d,e){var x=null,w=C.l.u(e?0.08:0),v=A.aC(14),u=this.a,t=u.d,s=t?C.H:x,r=A.aC(5),q=A.cz(t?C.H:C.as,1.5)
t=t?D.af_:x
return A.bN(x,A.ah(A.a([A.bN(x,t,C.u,x,x,new A.ag(s,x,q,r,x,x,C.v),x,16,x,x,x,x,x,16),new A.c4(1,C.ah,A.u(u.c.c,x,x,x,x,x,A.z(d).ok.x.bT(13.5),x,x,x,x),x)],y.p),C.p,C.e,C.A,10,x),C.u,x,C.cN,new A.ag(w,x,x,v,x,x,C.v),x,x,x,x,C.h9,x,x,x)},
$S:65}
B.bh2.prototype={
$1(d){var x=this.a
if(x.c!=null)x.xa(!1)},
$S:2}
B.bh1.prototype={
$1(d){if(!d)this.a.xa(!1)},
$S:4}
B.bh0.prototype={
$1(d){return this.a.xa(!1)},
$S:42}
B.bh_.prototype={
$2(d,e){var x,w,v,u=null,t=e.a
t=A.eU(e.b,new A.i(0,0,0+t.a,0+t.b))
x=this.a
w=x.a
v=w.c
w=w.e
return new A.j7(new B.bvI(t,this.b,this.c,u),A.Td(new B.a5N(v,w.b,w.c,x.gaNN(),x.gaGq(),u),!1,u,!0,x.d,u,u,u,u,u),u)},
$S:1217}
B.bgZ.prototype={
$2(d,e){var x,w=this,v=null,u=A.bT(e?704643071:352321535),t=A.aC(22),s=A.cz(C.bv,1),r=w.b,q=A.a([new A.c4(1,C.ah,A.u(w.a.a.e.b.c,v,1,C.aA,v,v,r,v,v,v,v),v)],y.p),p=w.c
if(p>0){x=A.aC(10)
q.push(A.bN(v,A.u(""+p,v,v,v,v,v,r.XA(C.F,12,C.cq,1.6666666666666667),C.ap,v,v,v),C.u,v,D.U7,new A.ag(C.H,v,v,x,v,v,C.v),v,v,v,v,D.abP,v,v,v))}r=w.d?0.5:0
q.push(A.bGw(D.af9,A.L(d,C.w,y.w).w.ax?C.t:C.a9,r))
return A.bN(v,A.ah(q,C.p,C.e,C.A,8,v),C.u,v,C.cN,new A.ag(u,v,s,t,v,v,C.v),v,v,v,v,D.abd,v,v,v)},
$S:65}
B.bhb.prototype={
$0(){return this.a.Q=null},
$S:0}
B.bh8.prototype={
$1(d){var x=this.a
if(x.c!=null)x.aGF()},
$S:2}
B.bha.prototype={
$1(d){return d.a===this.a},
$S:49}
B.bhd.prototype={
$1(d){var x=this.b.a
x.toString
return x.EC(this.a.a.ajW(d))},
$S:380}
B.bh9.prototype={
$2(d,e){var x,w=null,v=this.a,u=A.a([new A.hM(this.b,w)],y.p),t=this.c
if(t.length===0)u.push(new A.hM(new B.aju(v.gaBM(),w),w))
else{x=A.nX(A.L(d,C.a1,y.w).w.a)
u.push(new A.oY(new A.N(x,0,x,0),v.aA3(t,e.b),w))}u.push(new A.hM(new A.a7(w,24+A.L(d,C.af,y.w).w.r.d,w,w),w))
return new A.ik(A.Er(v.f,w,w,!1,u),w)},
$S:351}
B.bh4.prototype={
$1(d){return d.a===A.cD(this.a)},
$S:49}
B.bh5.prototype={
$1(d){return d.a!==A.cD(this.a)},
$S:49}
B.bh7.prototype={
$1(d){var x=C.c.hK(this.a,new B.bh3(d))
return x<0?null:x},
$S:409}
B.bh3.prototype={
$1(d){return new A.au(d.a,y.W).k(0,this.a)},
$S:49}
B.bh6.prototype={
$2(d,e){var x=this,w=x.c,v=w[e],u=C.c.A(x.d,v.a),t=x.a
w=t.b.af(w[e].a)
return x.b.b_Y(v,e,u,t.a,w)},
$S:150}
B.bhc.prototype={
$0(){return this.a.aaV(this.b)},
$S:0}
B.bio.prototype={
$2(d,e){var x=null,w=this.a.x
w.toString
return A.cm(new A.S(C.ex,A.u("Quitar filtros",x,x,x,x,x,w.b5Z(C.H,e?C.eP:x,C.H,15),x,x,x,x),x),1,1)},
$S:127}
B.bhY.prototype={
$0(){return this.a.abr(this.b)},
$S:0}
B.bhZ.prototype={
$0(){return this.a.abr(this.b)},
$S:0}
B.bi_.prototype={
$0(){var x=this.a,w=x.d
if(w!=null)w.i()
x.d=this.b},
$S:0}
B.aNF.prototype={
$2(d,e){return this.a.aBf(d,e.b)},
$S:31}
B.aNE.prototype={
$2(d,e){var x=this.a,w=x.d[d]
return new B.IS(w,e,this.b<600,x.e.$1(w.a),new B.aND(x,d),null)},
$S:z+12}
B.aND.prototype={
$0(){var x=this.a
return x.f.$1(x.d[this.b])},
$S:0}
B.bib.prototype={
$2(d,e){var x=this,w=null,v=x.b,u=x.a,t=u.e,s=t?10:14,r=u.c,q=B.bYe(r),p=A.aC(24),o=A.cz(C.l.u(e?0.5:0.09),1),n=x.c,m=x.d
t=t?C.b.q(m*0.22,120,190):C.b.q(m*0.32,180,280)
return A.bN(w,A.O(A.a([new A.q8(r,new A.B(n,t),0.04,w),C.bf,new A.jN(new A.ey(new B.bia(u,x.e,n),w),w),C.bC,A.u(r.Q,w,w,w,w,w,x.f.z.dh(C.b0,15),w,w,w,w),C.QY,C.cj,new B.aiK(e,w)],y.p),C.r,w,C.e,C.i,0,C.j),C.u,w,w,new A.ag(w,w,o,p,w,q,C.v),w,w,w,w,new A.N(v,s,v,v),w,w,w)},
$S:65}
B.bia.prototype={
$1(d){var x=null,w=this.a.c.d,v=this.b
return A.u(w,x,x,x,x,x,v.bT(A.mJ(d,w,v,this.c)),x,x,x,x)},
$S:1219}
B.blC.prototype={
$1(d){var x=this.a
if(x.c!=null)x.O(new B.blB(x,this.b))},
$S:2}
B.blB.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.blA.prototype={
$4(d,e,f,g){var x=f==null
if(!x)this.a.acQ(!0)
x=x?0:1
return A.fI(e,C.I,A.L(d,C.w,y.w).w.ax?C.t:C.cz,null,x)},
$S:342}
B.blz.prototype={
$3(d,e,f){this.a.acQ(!1)
return C.a4},
$S:75}
B.bDV.prototype={
$2(d,e){return C.b.b7(d.b,e.b)},
$S:1221}
B.aXV.prototype={
$2(d,e){var x,w,v,u=A.ao(d,C.C)
u=u==null?null:u.gaj()
x=this.b
w=this.c
v=y.p
return e.b-this.a.f-18<200*Math.max(1,(u==null?C.x:u).a3(10)/10)?A.O(A.a([x,w],v),C.r,null,C.e,C.i,18,C.j):A.ah(A.a([x,A.aN(w,1)],v),C.p,C.e,C.i,18,null)},
$S:93}
B.aXU.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p=A.a([],y.p)
for(x=this.b.e,w=A.d3(x,0,A.eQ(3,"count",y.S),A.af(x).c),v=w.$ti,w=new A.b9(w,w.gI(0),v.j("b9<aB.E>")),u=this.c,t=e.b,s=this.a,v=v.j("aB.E");w.p();){r=w.d
if(r==null)r=v.a(r)
q=r.b
p.push(new A.BK(q,"Ver en el atlas: "+q,new B.aXT(s,r),!1,!1,u.bT(A.mJ(d,q,u,t)),null))}if(x.length>3)p.push(new B.C4("\u2026",u,null))
return A.c8(C.K,p,C.b9,C.V,null,C.K,0,18)},
$S:134}
B.aXT.prototype={
$0(){return this.a.a.$1(this.b.a)},
$S:0}
B.aXS.prototype={
$1(d){return d.b},
$S:1222}
B.aXZ.prototype={
$2(d,e){var x=this.a
return x.aYB(this.b,x.c[d],e)},
$S:323}
B.aXY.prototype={
$0(){return this.a.d.$1(this.b)},
$S:0}
B.aXX.prototype={
$2(d,e){var x=null,w=C.l.u(e?0.13:0.05),v=A.aC(14),u=this.a
return A.bN(x,A.O(A.a([new A.a7(x,54,A.cm(new A.H1(u,new A.B((this.b-20)*0.88,48),x),x,x),x),A.u(u.d,x,x,x,x,x,A.z(d).ok.x.di(13,1.25),x,x,x,x)],y.p),C.y,x,C.e,C.i,6,C.j),C.u,x,x,new A.ag(w,x,x,v,x,x,C.v),x,x,x,x,D.aaD,x,x,x)},
$S:65}
B.aY_.prototype={
$0(){var x=A.eD(this.a.a,0,null)
if(x.ghx()==="https")b.G.window.open(x.m(0),"_blank","noopener,noreferrer")
return null},
$S:0}
B.brB.prototype={
$1(d){return d.a===this.a},
$S:49}
B.brv.prototype={
$1(d){return Math.abs(Math.log(d.y/this.a.y))},
$S:133}
B.brA.prototype={
$0(){var x=this.a
return x.e=C.b.q(this.b,0,x.a.d.length-1)},
$S:0}
B.brE.prototype={
$0(){},
$S:0}
B.brC.prototype={
$1(d){var x,w,v,u={}
u.a=null
x=this.a.y
x.toString
w=B.aPw(x,d).gb3h()
v=w.a
u.a=v
return A.a7g(w.b-v+1,new B.brD(u),y.S)},
$S:1223}
B.brD.prototype={
$1(d){return this.a.a+d},
$S:45}
B.brI.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=y.w,m=A.nX(A.L(d,C.a1,n).w.a),l=e.b,k=e.d-A.L(d,C.af,n).w.r.d,j=A.ao(d,C.C)
j=j==null?o:j.gaj()
x=(j==null?C.x:j).a3(10)/10
w=l<600?C.b.q(k-185-180*x,180,420):C.b.q(k-120-110*x,230,560)
v=l-2*m
u=new A.B(v,w)
l=A.ao(d,C.C)
l=l==null?o:l.gaj()
t=15+19*((l==null?C.x:l).a3(10)/10)
l=this.a
j=l.y
if(J.k(j==null?o:j.b,u)){j=l.y
j=(j==null?o:j.c)!==t}else j=!0
if(j){j=l.a.d
s=new B.aYj(j,u,t,A.a([],y.e),A.a([],y.n))
s.ay4(j,u,t)
l.y=s}l.z=l.abB()
n=A.L(d,C.af,n).w
j=l.a.c
s=A.wG(l.gaZg())
r=y.p
q=A.a([l.aZm()],r)
if(l.a.d.length>1)C.c.E(q,A.a([C.bR,l.aZd()],r))
q.push(C.dU)
p=A.ao(d,C.C)
p=p==null?o:p.gaj()
q.push(l.aZn(v>=560*((p==null?C.x:p).a3(10)/10)))
return new A.ik(A.d7(A.O(A.a([j,A.f4(A.cS(!1,o,new A.S(new A.N(m,0,m,0),A.O(q,C.y,o,C.e,C.i,0,C.j),o),o,o,o,l.x,!1,o,o,o,l.gaZe(),o,o),o,s)],r),C.y,o,C.e,C.i,0,C.j),C.q,o,C.a_,o,new A.N(0,0,0,16+n.r.d),o,o,!1,C.a2),o)},
$S:351}
B.brG.prototype={
$1(d){var x=this.a,w=x.e,v=d.e
v.toString
return x.xE(w-v/90)},
$S:8}
B.brF.prototype={
$1(d){var x=this.a
return x.xE(C.b.h4(x.e))},
$S:24}
B.brw.prototype={
$0(){var x=this.a
return x.xE(C.b.h4(x.e)-1)},
$S:0}
B.brx.prototype={
$1(d){return this.a.xE(C.b.h4(d))},
$S:7}
B.bry.prototype={
$1(d){var x=this.a.a.d[C.b.J(d)],w=x.y
w=A.rc(w)==null?"menos de 0,1 mm":A.bKJ(w)
return x.d+", "+w},
$S:23}
B.brz.prototype={
$0(){var x=this.a
return x.xE(C.b.h4(x.e)+1)},
$S:0}
B.brH.prototype={
$0(){return this.a.a.rQ(this.b)},
$S:0}
B.bsM.prototype={
$2(d,e){var x=null,w=A.bT(e&&!this.a.e?788529151:352321535),v=this.a
return A.hB(new A.b2(new A.ag(w,x,x,x,x,x,C.aS),C.W,A.cm(new A.B7(v.d,new A.dQ(C.cX,C.m.u(v.e?0.4:1),20,1.5,0,x),x),x,x),x),44)},
$S:54}
B.brr.prototype={
$0(){var x,w,v=this,u=v.c,t=v.d,s=v.e,r=0+(u+t+26),q=new A.i(0,0,r,0+s),p=v.f
$.o()
p.dG(q,A.n())
x=A.n()
w=v.r
x.sae(D.Ed.e9(new A.i(0,0,0+w.a,0+w.b)))
p.ba(q,x)
x=A.n()
x.a=C.eW
x.sae(A.bv(C.k,new A.c(r,0),D.aos,F.vg,C.n,null))
p.ba(q,x)
p.a.restore()
x=v.a
t=u+t/2
x.a.eZ(p,new A.c(t,s),v.w)
v.b.aZ1(p,B.c8S(x.a),t,v.x)},
$S:0}
B.bEi.prototype={
$1(d){return d.y>=1.7},
$S:49}
B.aYk.prototype={
$1(d){var x,w,v,u,t,s,r,q
for(x=this.a,w=x.gb_4(),v=w.length,u=0,t=0;t<w.length;w.length===v||(0,A.p)(w),++t){s=w[t]
if(s.FT(d)){r=s.c
r===$&&A.b()
u=Math.max(u,r)}}q=x.a[d]
return C.h.q(C.b.bZ(512*q.y/B.cby(q).gmZ()*u/64)*64,64,512)},
$S:47}
B.bss.prototype={
$1(d){var x=this.a
if(x.c!=null)x.e.bo()},
$S:2}
B.bsr.prototype={
$2(d,e){return this.a.aZK(d,new A.B(A.R(1/0,e.a,e.b),A.R(1/0,e.c,e.d)))},
$S:31}
B.bsp.prototype={
$2(d,e){var x=null,w=e?D.YD:C.o0
return new A.b2(new A.ag(w,x,A.cz(C.lf,1),x,x,x,C.aS),C.W,D.WV,x)},
$S:76}
B.bsk.prototype={
$2(d,e){var x,w=null,v=this.b.e
v.toString
x=v.di(C.b.q(this.c.a*0.038,30,50),1.1)
v=this.a.a.Q
return A.u(v,w,w,w,w,w,x.bT(A.mJ(d,v,x,e.b)),w,w,w,w)},
$S:78}
B.bsl.prototype={
$0(){return B.bCc(this.a.a,this.b.a.c)},
$S:z+14}
B.bsm.prototype={
$1(d){var x,w,v,u,t,s=null,r=A.a([],y.p),q=this.a.a.r
if(q!=null){x=d.c.length!==0
w=q}else{w=s
x=!1}if(x){x=A.a([],y.X)
for(v=d.c,u=v.length,t=0;t<u;++t)x.push(v[t].b)
r.push(new B.FT(x,w,168,s))}r.push(new A.dr("Celdas con registros",""+d.c.length,s))
r.push(D.b1H)
return A.O(r,C.p,s,C.e,C.i,0,C.j)},
$S:z+15}
B.bsn.prototype={
$0(){return B.bCd(this.a.a,this.b.a.c)},
$S:z+16}
B.bso.prototype={
$1(d){var x,w,v,u,t=null,s=y.p,r=A.a([new A.dr("Registros hist\xf3ricos",""+d.b,t)],s),q=d.r,p=q.length
if(p!==0){x=A.a([],s)
for(w=0;w<p;++w){v=q[w]
u=v.a
x.push(new A.dr(""+u+"\u2013"+(u+9),""+v.b,t))}r.push(new A.qJ("Por d\xe9cada",A.O(x,C.p,t,C.e,C.i,0,C.j),t))}q=d.w
p=q.length
if(p!==0){s=A.a([],s)
for(w=0;w<p;++w){v=q[w]
s.push(new A.dr("Intervalo desde "+A.y(v.a)+" m",""+v.b,t))}r.push(new A.qJ("Por profundidad",A.O(s,C.p,t,C.e,C.i,0,C.j),t))}return A.O(r,C.p,t,C.e,C.i,0,C.j)},
$S:z+17}
B.bsO.prototype={
$2(d,e){var x=this.b.at
return A.fQ(e,new A.c(0,x!=null?Math.max(0,x-this.a.c):0))},
$S:79}
B.b3a.prototype={
$2(d,e){var x,w=null,v=this.a,u=v.c,t=A.aZ(w,w,w,w,w,w,w,w,w,A.bRi(d,!1),u),s=A.ao(d,C.C)
s=s==null?w:s.gaj()
x=A.dy(w,w,w,w,t,C.ai,C.a0,w,s==null?C.x:s,C.aq)
x.cY()
t=x.b.c
x.i()
t=t<=e.b-36?w:"Volver"
return A.mw(u,w,w,!1,w,v.d,t,!0)},
$S:1224};(function aliases(){var x=B.a0Y.prototype
x.awj=x.aq
x.awi=x.i
x=B.a1K.prototype
x.axi=x.i})();(function installTearOffs(){var x=a._static_2,w=a._instance_0u,v=a._instance_2u,u=a._instance_1u,t=a.installInstanceTearOff,s=a.installStaticTearOff
x(B,"cpA","c32",4)
var r
w(r=B.VA.prototype,"ghr","cW",1)
w(r,"gaD7","a69",1)
v(B.asg.prototype,"gb1","b9x",4)
w(r=B.Xg.prototype,"gaNS","aNT",1)
u(r,"gaNN","aNO",8)
u(r,"gaGq","aGr",9)
v(r,"gaNQ","aNR",2)
u(r=B.Xh.prototype,"gSU","SV",10)
u(r,"gSW","aaV",11)
w(r,"gaBM","aBN",1)
u(r=B.a_f.prototype,"gaZk","aZl",13)
v(r,"gaZe","aZf",2)
t(r,"gaZg",0,1,null,["$5$alignment$alignmentPolicy$curve$duration","$1","$2$alignmentPolicy","$4$alignment$curve$duration"],["Js","aZh","aZi","aZj"],5,0,0)
s(B,"cij",1,null,["$5$alignment$alignmentPolicy$curve$duration","$1","$2$alignmentPolicy","$4$alignment$curve$duration"],["bsq",function(d){var q=null
return B.bsq(d,q,q,q,q)},function(d,e){return B.bsq(d,null,e,null,null)},function(d,e,f,g){return B.bsq(d,e,null,f,g)}],5,0)
v(B.a_j.prototype,"gaZI","aZJ",2)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inherit,u=a.inheritMany
v(B.an5,E.abJ)
v(B.aRH,B.an5)
u(A.a2,[B.abN,B.aYz,B.aYy,B.wr,B.uc,B.ub,B.ku,B.azh,B.asg,B.aGb,B.aYj,B.a8R])
v(B.H4,A.iY)
v(B.Rm,A.qI)
v(B.SF,A.qV)
v(B.nq,A.xI)
u(A.rR,[B.aYR,B.aYS,B.bCf,B.b3o,B.aYU,B.aYT,B.bs9,B.b6Z,B.b6V,B.b1X,B.b1W,B.b5x,B.aEq,B.bar,B.bvi,B.bh_,B.bgZ,B.bh9,B.bh6,B.bio,B.aNF,B.aNE,B.bib,B.bDV,B.aXV,B.aXU,B.aXZ,B.aXX,B.brI,B.bsM,B.bsr,B.bsp,B.bsk,B.bsO,B.b3a])
u(A.l7,[B.bCe,B.bEb,B.bE9,B.bEa,B.b3q,B.b3p,B.bs8,B.btf,B.azi,B.azj,B.azl,B.azk,B.b6R,B.b6X,B.b6W,B.b6U,B.b6T,B.b5A,B.b5B,B.b5z,B.b5y,B.bc3,B.aEm,B.bh2,B.bh1,B.bh0,B.bh8,B.bha,B.bhd,B.bh4,B.bh5,B.bh7,B.bh3,B.bia,B.blC,B.blA,B.blz,B.aXS,B.brB,B.brv,B.brC,B.brD,B.brG,B.brF,B.brx,B.bry,B.bEi,B.aYk,B.bss,B.bsm,B.bso])
u(B.aYy,[B.awt,B.b5v])
u(B.aYz,[B.b3n,B.b5w])
u(A.w,[B.abX,B.apG,B.apZ,B.asl,B.aiP,B.adK,B.Wq,B.a5N,B.agT,B.ar4,B.aju,B.a89,B.IS,B.aiK,B.WG,B.C4,B.abr,B.abt,B.abu,B.abs,B.a_u,B.apR,B.aed])
u(B.ku,[B.xz,B.A0,B.pD])
u(A.V,[B.MC,B.P9,B.Pc,B.FT,B.Qs,B.Su,B.Wd,B.SN])
u(A.a_,[B.a0Y,B.Xg,B.Xh,B.aj5,B.akM,B.a1K,B.agW,B.a_j])
v(B.VA,B.a0Y)
u(A.rQ,[B.b6Y,B.b6S,B.aEp,B.aEn,B.aEo,B.bhb,B.bhc,B.bhY,B.bhZ,B.bi_,B.aND,B.blB,B.aXT,B.aXY,B.aY_,B.brA,B.brE,B.brw,B.brz,B.brH,B.brr,B.bsl,B.bsn])
u(A.vC,[B.afO,B.arT,B.apd,B.arX])
v(B.bvI,A.aby)
v(B.a_f,B.a1K)
v(B.bk8,A.a5X)
x(B.an5,E.a3b)
w(B.a0Y,A.hg)
w(B.a1K,A.dE)})()
A.a08(b.typeUniverse,JSON.parse('{"H4":{"iY":[],"ua":[],"h7":["Q"],"ou":[],"es":[]},"Rm":{"qI":[],"d2":[],"aM":["Q","iY"],"P":[],"aI":[],"aM.1":"iY","aM.0":"Q"},"SF":{"qV":[],"aH":[],"e":[]},"abX":{"w":[],"e":[]},"apG":{"w":[],"e":[]},"apZ":{"w":[],"e":[]},"xz":{"ku":[]},"A0":{"ku":[]},"pD":{"ku":[]},"MC":{"V":[],"e":[]},"VA":{"a_":["MC"]},"asl":{"w":[],"e":[]},"aiP":{"w":[],"e":[]},"afO":{"Z":[]},"adK":{"w":[],"e":[]},"arT":{"Z":[]},"Wq":{"w":[],"e":[]},"a5N":{"w":[],"e":[]},"agT":{"w":[],"e":[]},"ar4":{"w":[],"e":[]},"P9":{"V":[],"e":[]},"Xg":{"a_":["P9"]},"Pc":{"V":[],"e":[]},"Xh":{"a_":["Pc"]},"aju":{"w":[],"e":[]},"FT":{"V":[],"e":[]},"aj5":{"a_":["FT"]},"IS":{"w":[],"e":[]},"a89":{"w":[],"e":[]},"aiK":{"w":[],"e":[]},"Qs":{"V":[],"e":[]},"akM":{"a_":["Qs"]},"WG":{"w":[],"e":[]},"C4":{"w":[],"e":[]},"abr":{"w":[],"e":[]},"abt":{"w":[],"e":[]},"abu":{"w":[],"e":[]},"abs":{"w":[],"e":[]},"Su":{"V":[],"e":[]},"Wd":{"V":[],"e":[]},"a_f":{"a_":["Su"]},"a_u":{"w":[],"e":[]},"agW":{"a_":["Wd"]},"apd":{"Z":[]},"SN":{"V":[],"e":[]},"a_j":{"a_":["SN"]},"apR":{"w":[],"e":[]},"arX":{"Z":[]},"aed":{"w":[],"e":[]}}'))
var y=(function rtii(){var x=A.ab
return{V:x("cT"),O:x("r<f>"),J:x("r<cT>"),R:x("r<h_>"),H:x("r<qm>"),k:x("r<M<q>>"),I:x("r<wr>"),u:x("r<a8R>"),Q:x("r<+at,item(i,ku)>"),m:x("r<+(dx,d)>"),L:x("r<+(m,m)>"),M:x("r<+depth,y(d,d)>"),v:x("r<+fromM,records(d,h)>"),Y:x("r<+decade,records(h,h)>"),_:x("r<+h,w(h,h)>"),A:x("r<+records,sssPsu(h,d)>"),F:x("r<+records,sstC(h,d)>"),c:x("r<+records,year(h,h)>"),X:x("r<+east,north,south,west(d,d,d,d)>"),T:x("r<i>"),r:x("r<dw>"),B:x("r<xb>"),e:x("r<B>"),cS:x("r<dx>"),s:x("r<m>"),p:x("r<e>"),n:x("r<d>"),t:x("r<h>"),z:x("bj<a_<V>>"),j:x("M<@>"),P:x("bu<m,@>"),f:x("bu<@,@>"),w:x("kE"),E:x("wr"),g:x("ix<ub>"),d:x("ix<uc>"),c8:x("+(dx,d)"),ar:x("+fromM,records(d,h)"),aK:x("+decade,records(h,h)"),al:x("+records,sssPsu(h,d)"),cR:x("+records,sstC(h,d)"),a9:x("+records,year(h,h)"),x:x("Q"),cz:x("d2"),q:x("jQ"),l:x("H4"),aO:x("Br"),D:x("iY"),U:x("dx"),b:x("ub"),Z:x("uc"),a0:x("nq"),N:x("m"),be:x("aQ<d>"),bX:x("fR"),h:x("au<kv>"),aS:x("au<+(kB,il)>"),o:x("au<+(m,d)>"),W:x("au<m>"),a:x("au<h>"),aJ:x("hl<d>"),G:x("b_<d>"),bw:x("ap<m>"),y:x("q"),i:x("d"),bJ:x("@"),S:x("h"),C:x("il?"),aL:x("M<@>?"),cM:x("a2?"),K:x("fR?"),b9:x("~")}})();(function constants(){var x=a.makeConstList
D.U7=new A.a6(20,1/0,20,1/0)
D.Un=new A.a6(0,1/0,54,1/0)
D.a3Y=new A.f(1,0.0392156862745098,0.37254901960784315,0.5254901960784314,C.d)
D.XO=new A.f(1,0.011764705882352941,0.12549019607843137,0.24705882352941178,C.d)
D.avu=x([D.a3Y,C.t9,D.XO],y.O)
D.Ed=new A.co(C.a6,C.ab,C.n,D.avu,F.vg,null)
D.UM=new A.ag(null,null,null,C.l2,null,D.Ed,C.v)
D.W8=new B.aRH()
D.aVv=new A.dQ(C.hC,C.l,20,1.5,0,null)
D.WV=new A.hV(C.M,1,1,D.aVv,null)
D.YD=new A.f(1,0.10588235294117647,0.1450980392156863,0.18823529411764706,C.d)
D.a_A=new A.f(0.9803921568627451,0.0392156862745098,0.06666666666666667,0.11764705882352941,C.d)
D.a1s=new A.f(0.788235294117647,1,1,1,C.d)
D.AL=new A.f(1,0.8352941176470589,0.9019607843137255,0.9333333333333333,C.d)
D.a4K=new A.f(0.25882352941176473,1,1,1,C.d)
D.anV=new A.co(C.a6,C.ab,C.n,G.F4,C.Fe,null)
D.UA=new A.ag(null,null,null,null,null,D.anV,C.v)
D.a96=new A.b2(D.UA,C.W,null,null)
D.Xk=new A.f(1,0.01568627450980392,0.08627450980392157,0.22745098039215686,C.d)
D.UL=new A.ag(D.Xk,null,null,null,null,null,C.aS)
D.a97=new A.b2(D.UL,C.W,null,null)
D.aaw=new A.N(0,9,0,0)
D.aaD=new A.N(10,8,10,10)
D.aaP=new A.N(14,12,14,12)
D.abd=new A.N(18,6,14,6)
D.abl=new A.N(20,13,20,13)
D.abz=new A.N(24,60,24,60)
D.abO=new A.N(4,6,8,6)
D.abP=new A.N(5,0,5,0)
D.abZ=new A.N(8,6,12,6)
D.adv=new A.bY("Estad\xedsticas OBIS no v\xe1lidas",null,null)
D.adZ=new A.bY("Malla OBIS sin FeatureCollection v\xe1lida",null,null)
D.af_=new A.dU(C.lY,13,C.F,null,null,null)
D.af9=new A.dU(C.oR,20,C.m,null,null,null)
D.a78=new A.f(0.8784313725490196,0,0,0,C.d)
D.aos=x([C.X,D.a78,C.ac],y.O)
D.aXH=new B.nq("Dan luz",0,"luz")
D.aXG=new B.nq("Amenazadas",1,"amenazada")
D.aXI=new B.nq("De m\xe1s de 4 metros",2,"grande")
D.arm=x([D.aXH,D.aXG,D.aXI],A.ab("r<nq>"))
D.arF=x(["M\xedralo por dentro, capa a capa","M\xedralo por dentro"],y.s)
D.a7s=new A.f(0.6666666666666666,0,0,0,C.d)
D.UQ=new A.dB(0,C.aJ,D.a7s,G.Kv,60)
D.aun=x([D.UQ],A.ab("r<dB>"))
D.awi=x([C.ed,C.f6],A.ab("r<qO>"))
D.aVi=new A.dw(G.Ak,C.k,14)
D.awG=x([D.aVi],y.r)
D.aoh=x([0,1],y.t)
D.aoj=x([0,2,1],y.t)
D.aok=x([0,2,1,3],y.t)
D.axB=x([D.aoh,D.aoj,D.aok],A.ab("r<M<h>>"))
D.aV6=new A.dw(C.F,C.e8,8)
D.po=x([D.aV6],y.r)
D.aBq={caballito:0,carabela:1,gallina:2,isopodo:3,lophelia:4,maerl:5,magnapinna:6,melena:7,noctiluca:8,pinguino:9,regadera:10,sargazo:11,sifonoforo:12,thalassia:13,umbellula:14,yeti:15}
D.vI=new A.bJ(D.aBq,[327,236,399,268,360,289,187,375,338,357,165,415,243,381,174,365],A.ab("bJ<m,d>"))
D.aEt=new A.S(C.os,C.ju,null)
D.auR=x([C.nX,C.rV],y.O)
D.anZ=new A.co(C.a6,C.ab,C.n,D.auR,null,null)
D.Uv=new A.ag(null,null,null,null,null,D.anZ,C.v)
D.a98=new A.b2(D.Uv,C.W,null,null)
D.aft=new A.on(!0,D.a98,null)
D.aG8=new A.fz(0,null,0,0,null,24,D.aft,null)
D.OM=new A.j(C.cX,0)
D.aKd=new A.j(C.mS,0)
D.aKR=new A.j(C.cX,1)
D.aTh=new E.aax(20)
D.aTj=new E.RG(12,0,0)
D.PZ=new A.db(C.bG,0,A.ab("db<h>"))
D.aVs=new A.dQ(C.qj,C.F,20,1.5,0,null)
D.aVu=new A.dQ(C.qj,C.F,15,1.9,0,null)
D.aWR=new A.B(38,28)
D.aWW=new A.B(52,36)
D.aYY=new A.d4(" \xb7 ",null,null,C.am,null,null,null,null,null,null,null)
D.b0b=new A.T(!0,C.bq,null,null,null,null,null,C.bm,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.b1H=new A.bL("Son lugares de observaci\xf3n, no una estimaci\xf3n de abundancia.",null,null,null,null,null,null,null,null,null,null,null,null)
D.b4G=new B.afO(null)
D.b4W=new B.WG("D\xf3nde vive",null)
D.b4X=new B.WG("Viven a una profundidad parecida",null)})()};
(a=>{a["/0RGBNN6ybmaAPeyLHM1qvFgCTA="]=a.current})($__dart_deferred_initializers__);