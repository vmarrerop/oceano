((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,F,B={aQv:function aQv(){},amh:function amh(){},ab9:function ab9(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},aXn:function aXn(){},aXm:function aXm(){},GO:function GO(d,e,f){var _=this
_.b=_.w=null
_.c=!1
_.yy$=d
_.da$=e
_.aR$=f
_.a=null},R_:function R_(d,e,f,g,h,i,j){var _=this
_.aw=d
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
_.dx=$},Sh:function Sh(d,e,f){this.f=d
this.d=e
this.a=f},nm:function nm(d,e,f){this.c=d
this.a=e
this.b=f},
c5u(d,e,f,g){var x=A.j9(e,y.E)
C.c.ez(e,0,new B.aXF())
C.c.ez(e,0,new B.aXG())
return new B.u2(x)},
c5t(d){var x,w,v,u,t,s,r,q=y.S,p=A.H(q,q)
for(q=d.length,x=0;x<d.length;d.length===q||(0,A.p)(d),++x){w=d[x]
v=C.h.b7(w.b,10)*10
u=p.h(0,v)
if(u==null)u=0
p.u(0,v,u+w.a)}q=p.$ti.j("bh<1>")
t=A.a4(new A.bh(p,q),q.j("T.E"))
C.c.iq(t)
q=A.a([],y.Y)
for(u=t.length,x=0;x<t.length;t.length===u||(0,A.p)(t),++x){s=t[x]
r=p.h(0,s)
r.toString
q.push(new A.akK(s,r))}return q},
bA2(d,e){var x=0,w=A.F(y.Z),v,u,t,s,r,q,p,o,n,m
var $async$bA2=A.G(function(f,g){if(f===1)return A.C(g,w)
for(;;)switch(x){case 0:o=C.h.q(3,1,6)
if(e<=0)A.Y(A.iJ(e,"aphiaId","Debe ser positivo"))
n=C.aM
m=C.ao
x=3
return A.t(A.eu(d,A.hh("https","api.obis.org","/v3/occurrence/grid/"+C.h.q(o,1,6),A.aQ(["taxonid",""+e],y.N,y.bJ)),C.bo,4194304,C.jq),$async$bA2)
case 3:u=n.dN(m.dz(g.a),null)
t=y.P
if(!t.b(u)||!y.j.b(u.h(0,"features")))throw A.u(D.acw)
s=A.a([],y.I)
for(r=J.a3(y.j.a(u.h(0,"features")));r.p();){q=r.gC()
if(!t.b(q))continue
p=B.caL(q)
if(p!=null)s.push(p)}t=Date.now()
v=B.c5u(e,s,new A.b0(t,0,!1).c6(),o)
x=1
break
case 1:return A.D(v,w)}})
return A.E($async$bA2,w)},
bA3(f1,f2){var x=0,w=A.F(y.b),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0
var $async$bA3=A.G(function(f4,f5){if(f4===1)return A.C(f5,w)
for(;;)switch(x){case 0:if(f2<=0)throw A.u(A.iJ(f2,"aphiaId","Debe ser positivo"))
c2=y.N
c3=A.aQ(["taxonid",""+f2],c2,c2)
c4=A.hh("https","api.obis.org","/v3/statistics",c3)
c5=A.hh("https","api.obis.org","/v3/statistics/years",c3)
c6=A.hh("https","api.obis.org","/v3/statistics/env",c3)
u=null
t=null
c2=y.bX
c7=y.K
x=3
return A.t(A.bF9(new A.aa(A.eu(f1,c4,C.bo,65536,C.d1).ce(new B.bA4(),c2),B.at2(f1,c5,262144),B.at2(f1,c6,262144)),c2,c7,c7),$async$bA3)
case 3:c8=f5
c9=c8.a
u=c8.b
t=c8.c
d0=C.aM.dN(C.ao.dz(c9),null)
c2=y.P
if(!c2.b(d0)||typeof d0.h(0,"records")!="number")throw A.u(D.ac2)
d1=C.b.dl(A.ca(d0.h(0,"records")))
c7=A.bvO(d0.h(0,"datasets"))
if(c7!=null)C.b.dl(c7)
d2=d0.h(0,"yearrange")
c7=y.j
d3=null
d4=!1
d5=null
d6=!1
if(c7.b(d2)){d7=J.aU(d2)
if(d7.gI(d2)===2){d8=d7.h(d2,0)
d4=typeof d8=="number"
if(d4){A.ca(d8)
d3=d7.h(d2,1)
d6=typeof d3=="number"
d5=d8}}}if(d6){d9=A.ca(d4?d3:J.bN(d2,1))
if(isFinite(d5)&&isFinite(d9)){J.aj(d5)
C.b.dl(d9)}}s=A.a([],y.c)
if(u!=null)try{r=C.aM.dN(C.ao.dz(u),null)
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
e1=e2}if(e1==null)e1=p.ae("year")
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
e1=e3}if(e1==null)e1=p.ae("records")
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
J.e9(s,new A.ald(J.aj(j),e0))}}J.aua(s,new B.bA5())}}catch(f3){}i=A.a([],y.v)
h=A.a([],y.F)
g=A.a([],y.A)
if(t!=null)try{f=C.aM.dN(C.ao.dz(t),null)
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
e0=e5}if(e0==null)e0=d.ae("from")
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
e0=e6}if(e0==null)e0=d.ae("records")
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
d7=isFinite(a4)&&isFinite(a5)&&a5>=0}}}}}if(d7)J.e9(i,new A.akQ(a4,J.aj(a5)))}if(c7.b(f.h(0,"sst")))for(c2=J.a3(c7.a(f.h(0,"sst"))),d6=y.f;c2.p();){a6=c2.gC()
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
e0=e7}if(e0==null)e0=a7.ae("sst")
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
e0=e8}if(e0==null)e0=a7.ae("records")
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
J.e9(h,new A.alc(J.aj(b3),d7))}}if(c7.b(f.h(0,"sss")))for(c2=J.a3(c7.a(f.h(0,"sss"))),c7=y.f;c2.p();){b4=c2.gC()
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
d7=e9}if(d7==null)d7=b5.ae("sss")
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
d7=f0}if(d7==null)d7=b5.ae("records")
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
J.e9(g,new A.alb(J.aj(c1),d6))}}}}catch(f3){}c2=s
c7=Date.now()
new A.b0(c7,0,!1).c6()
A.j9(c2,y.a9)
c2=A.j9(B.c5t(c2),y.aK)
c7=A.j9(i,y.ar)
A.j9(h,y.cR)
A.j9(g,y.al)
v=new B.u1(d1,c2,c7)
x=1
break
case 1:return A.D(v,w)}})
return A.E($async$bA3,w)},
at2(d,e,f){return B.cbK(d,e,f)},
cbK(d,e,f){var x=0,w=A.F(y.K),v,u=2,t=[],s,r,q,p,o
var $async$at2=A.G(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:u=4
s=null
x=7
return A.t(A.eu(d,e,C.bo,f,C.d1),$async$at2)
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
return A.E($async$at2,w)},
caL(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=d.h(0,"properties"),h=d.h(0,"geometry"),g=y.P
if(!g.b(i)||!g.b(h))return j
x=i.h(0,"n")
if(typeof x!="number"||!isFinite(x)||x<=0)return j
w=h.h(0,"coordinates")
if(J.k(h.h(0,"type"),"Polygon")&&y.j.b(w)&&J.hB(w))v=y.aL.a(J.mI(w))
else{g=!1
if(J.k(h.h(0,"type"),"Point"))if(y.j.b(w)){g=J.aU(w)
g=g.gI(w)>=2&&typeof g.h(w,0)=="number"&&typeof g.h(w,1)=="number"}if(g){g=J.aU(w)
u=A.ca(g.h(w,0))
t=A.ca(g.h(w,1))
if(!isFinite(u)||!isFinite(t)||t<-90||t>90)return j
s=u>=-180&&u<180?u:C.b.F(u+180,360)-180
return new B.wb(new A.Cu([s,t,t,s]),C.b.dl(x))}v=j}if(v==null||J.c2(v)<3)return j
for(g=J.a3(v),r=y.j,q=1/0,p=-1/0,o=1/0,n=-1/0;g.p();){m=g.gC()
if(r.b(m)){l=J.aU(m)
l=l.gI(m)<2||typeof l.h(m,0)!="number"||typeof l.h(m,1)!="number"}else l=!0
if(l)continue
l=J.aU(m)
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
if(!(k>=-180&&k<180))C.b.F(k+180,360)}return new B.wb(new A.Cu([n,p,q,o]),C.b.dl(x))},
wb:function wb(d,e){this.b=d
this.c=e},
u2:function u2(d){this.c=d},
aXF:function aXF(){},
aXG:function aXG(){},
u1:function u1(d,e,f){this.b=d
this.r=e
this.w=f},
bA4:function bA4(){},
bA5:function bA5(){},
ceY(d,e){var x,w={},v=new B.bC2(A.a([],y.k),e),u=w.a=0,t=new B.bC1(w,e,v,new B.bC0(v)),s=A.a([],y.T)
for(x=d.length;u<d.length;d.length===x||(0,A.p)(d),++u)s.push(t.$1(d[u]))
return s},
bVY(d){var x=d.x
return new A.cj(C.a4,C.a9,C.m,A.a([A.uZ(x*0.45),A.uZ(x*1.5)],y.O),null,null)},
bC2:function bC2(d,e){this.a=d
this.b=e},
bC0:function bC0(d){this.a=d},
bC1:function bC1(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
avs:function avs(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
b26:function b26(d){this.a=d},
b27:function b27(){},
b29:function b29(d){this.a=d},
b28:function b28(d){this.a=d},
abj:function abj(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aXI:function aXI(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
aXH:function aXH(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
aoP:function aoP(d,e){this.c=d
this.a=e},
bq6:function bq6(d,e){this.a=d
this.b=e},
bq5:function bq5(d,e,f){this.a=d
this.b=e
this.c=f},
ap7:function ap7(d,e,f){this.c=d
this.d=e
this.a=f},
brc:function brc(){},
c0M(d,e,f,g,h,i,j){var x=new B.ayg(A.a([],y.Q),A.a([],y.M))
x.axg(d,e,f,g,h,i,j,{})
return x},
c0N(d,e){A:{break A}return 78},
kr:function kr(){},
xi:function xi(d){this.a=d},
zL:function zL(d){this.a=d},
pv:function pv(d,e){this.a=d
this.b=e},
ayg:function ayg(d,e){var _=this
_.a=$
_.b=d
_.c=e
_.d=$},
ayh:function ayh(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
ayi:function ayi(d){this.a=d},
ayk:function ayk(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ayj:function ayj(d){this.a=d},
bQr(d){var x
A:{if(d instanceof B.xi){x=new A.au(d.a,y.h)
break A}if(d instanceof B.zL){x=new A.au(d.a.b,y.W)
break A}if(d instanceof B.pv){x=new A.au(d.a.a,y.W)
break A}x=null}return x},
Mk:function Mk(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
V7:function V7(d,e,f){var _=this
_.d=d
_.e=e
_.f=f
_.r=$
_.w=0
_.c=_.a=null},
b5x:function b5x(d){this.a=d},
b5F:function b5F(d){this.a=d},
b5D:function b5D(d){this.a=d},
b5E:function b5E(d){this.a=d},
b5C:function b5C(d){this.a=d},
b5A:function b5A(d){this.a=d},
b5B:function b5B(d,e,f){this.a=d
this.b=e
this.c=f},
b5z:function b5z(d,e){this.a=d
this.b=e},
b5y:function b5y(d,e){this.a=d
this.b=e},
ark:function ark(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
arp:function arp(d,e,f){this.c=d
this.d=e
this.a=f},
ai3:function ai3(d,e,f){this.c=d
this.d=e
this.a=f},
af5:function af5(d){this.a=d},
ad4:function ad4(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
b0I:function b0I(d,e){this.a=d
this.b=e},
b0H:function b0H(d,e,f){this.a=d
this.b=e
this.c=f},
b4c:function b4c(d){this.a=d
this.b=$},
b4d:function b4d(){},
b4g:function b4g(d){this.a=d},
b4h:function b4h(){},
b4f:function b4f(d){this.a=d},
b4e:function b4e(){},
b4b:function b4b(d){this.a=d},
aqZ:function aqZ(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.e=$
_.a=g},
VY:function VY(d,e,f){this.c=d
this.d=e
this.a=f},
baL:function baL(d,e,f){this.a=d
this.b=e
this.c=f},
a0q:function a0q(){},
a58:function a58(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aDi:function aDi(d){this.a=d},
aDh:function aDh(d,e){this.a=d
this.b=e},
aDe:function aDe(){},
aDf:function aDf(){},
aDg:function aDg(d,e){this.a=d
this.b=e},
aga:function aga(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
b9_:function b9_(d,e,f){this.a=d
this.b=e
this.c=f},
aqe:function aqe(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
btf:function btf(d){this.a=d},
OO:function OO(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
WL:function WL(d){this.d=d
this.c=this.a=null},
bfv:function bfv(d){this.a=d},
bfu:function bfu(d){this.a=d},
bft:function bft(d){this.a=d},
bfs:function bfs(d,e,f){this.a=d
this.b=e
this.c=f},
bfr:function bfr(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
btF:function btF(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
OR:function OR(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
WM:function WM(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=null
_.Q=_.z=$
_.c=_.a=null},
bfE:function bfE(d){this.a=d},
bfB:function bfB(d){this.a=d},
bfD:function bfD(d){this.a=d},
bfG:function bfG(d,e){this.a=d
this.b=e},
bfC:function bfC(d,e,f){this.a=d
this.b=e
this.c=f},
bfx:function bfx(d){this.a=d},
bfy:function bfy(d){this.a=d},
bfA:function bfA(d){this.a=d},
bfw:function bfw(d){this.a=d},
bfz:function bfz(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bfF:function bfF(d,e){this.a=d
this.b=e},
aiJ:function aiJ(d,e){this.c=d
this.a=e},
bgQ:function bgQ(d){this.a=d},
FB:function FB(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aik:function aik(){var _=this
_.c=_.a=_.f=_.e=_.d=null},
bgp:function bgp(d,e){this.a=d
this.b=e},
bgq:function bgq(d,e){this.a=d
this.b=e},
bgr:function bgr(d,e){this.a=d
this.b=e},
aF3:function aF3(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.d=$
_.e=null
_.f=0
_.y=_.x=_.w=_.r=$},
a7w:function a7w(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aMx:function aMx(d){this.a=d},
aMw:function aMw(d,e){this.a=d
this.b=e},
aMv:function aMv(d,e){this.a=d
this.b=e},
IA:function IA(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bgD:function bgD(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bgC:function bgC(d,e,f){this.a=d
this.b=e
this.c=f},
ahZ:function ahZ(d,e){this.c=d
this.a=e},
Q5:function Q5(d,e,f){this.c=d
this.d=e
this.a=f},
ak_:function ak_(){this.c=this.a=this.d=null},
bjL:function bjL(d,e){this.a=d
this.b=e},
bjK:function bjK(d,e){this.a=d
this.b=e},
bjJ:function bjJ(d){this.a=d},
bjI:function bjI(d){this.a=d},
ceM(d,e){var x,w,v,u=A.jy(d.x),t=A.a([],y.m)
for(x=J.a3(e),w=d.a;x.p();){v=x.gC()
if(v.a!==w)t.push(new A.j(v,Math.abs(A.jy(v.x)-u)))}x=y.c8
A.nS(t,new B.bBM(),x)
w=A.a([],y.cS)
for(t=A.d4(t,0,A.eY(4,"count",y.S),x),x=t.$ti,t=new A.b6(t,t.gI(0),x.j("b6<aA.E>")),x=x.j("aA.E");t.p();){v=t.d
w.push((v==null?x.a(v):v).a)}return w},
bP2(d,e,f,g,h,i,j,k,l,m,n,o){return new B.aaO(o,d,g,f,n,e,m,k,i,l,j,h,null)},
bBM:function bBM(){},
Wa:function Wa(d,e){this.c=d
this.a=e},
BQ:function BQ(d,e,f){this.c=d
this.d=e
this.a=f},
aaN:function aaN(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
aWJ:function aWJ(d,e,f){this.a=d
this.b=e
this.c=f},
aWI:function aWI(d,e,f){this.a=d
this.b=e
this.c=f},
aWH:function aWH(d,e){this.a=d
this.b=e},
aWG:function aWG(){},
aaP:function aaP(d,e,f){this.c=d
this.d=e
this.a=f},
aWN:function aWN(d,e){this.a=d
this.b=e},
aWM:function aWM(d,e){this.a=d
this.b=e},
aWL:function aWL(d,e){this.a=d
this.b=e},
aaQ:function aaQ(d,e,f){this.c=d
this.d=e
this.a=f},
aWO:function aWO(d){this.a=d},
aaO:function aaO(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
c7Y(d,e,f,g){var x
if(f===1)return g.$0()
$.o()
x=A.n()
x.r=A.rK(0,0,0,f).gl()
d.dC(new A.i(0,0,0+e.a,0+e.b),x)
g.$0()
d.a.restore()},
S7:function S7(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
ZK:function ZK(d,e,f,g,h,i,j){var _=this
_.d=d
_.e=0
_.f=$
_.r=e
_.w=f
_.x=g
_.y=null
_.z=h
_.cH$=i
_.aT$=j
_.c=_.a=null},
bpy:function bpy(d){this.a=d},
bps:function bps(d){this.a=d},
bpx:function bpx(d,e){this.a=d
this.b=e},
bpB:function bpB(){},
bpz:function bpz(d){this.a=d},
bpA:function bpA(d){this.a=d},
bpF:function bpF(d){this.a=d},
bpD:function bpD(d){this.a=d},
bpC:function bpC(d){this.a=d},
bpt:function bpt(d){this.a=d},
bpu:function bpu(d){this.a=d},
bpv:function bpv(d){this.a=d},
bpw:function bpw(d){this.a=d},
bpE:function bpE(d,e){this.a=d
this.b=e},
ZZ:function ZZ(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bqJ:function bqJ(d){this.a=d},
VL:function VL(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
agd:function agd(){var _=this
_.e=_.d=$
_.c=_.a=null},
bih:function bih(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
aon:function aon(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
bpq:function bpq(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
a1a:function a1a(){},
c9i(d){var x=D.vo.h(0,d.a)
if(x==null)x=432
return new A.z(x,512/A.bD8(d)-80)},
c6C(d){var x
switch(d.a){case 0:x="1 \u20ac"
break
case 1:x="18 cm"
break
case 2:x="1,75 m"
break
default:x=null}return x},
bQd(d){var x
switch(d.a){case 0:x=1.05
break
case 1:x=0.84
break
case 2:x=0.34
break
default:x=null}return x},
cf0(d){var x=C.c.hJ(d,new B.bC9())
return x<0?d.length-1:x},
aOo(d,e){var x,w,v,u,t,s=new B.a8c(d,e),r=C.b.aS(e),q=d.a,p=Math.min(r+1,q.length-1),o=e-r,n=d.a0V(r),m=Math.log(n/d.a0V(p))
s.c=n*Math.exp(-m*o)
x=Math.abs(m)<0.000001?o:(Math.exp(m*o)-1)/(Math.exp(m)-1)
w=d.e
v=w[r]
s.d=v+(w[p]-v)*x
u=A.r2(q[r].y)
t=A.r2(q[p].y)
s.e=A.r2(q[C.b.J(e)].y)
s.f=u==t?1:Math.abs(2*o-1)
return s},
bC9:function bC9(){},
aX7:function aX7(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.r=_.f=$},
aX8:function aX8(d){this.a=d},
a8c:function a8c(d,e){var _=this
_.a=d
_.b=e
_.f=_.e=_.d=_.c=$},
bqn(d,e,f,g,h){var x,w
d.bs()
x=d.e
w=x==null?null:x.gac()
if(w instanceof A.Q){x=w.gG()
w.lj(new A.i(0,0,0+x.a,0+x.b).bu(28))}},
Sp:function Sp(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r){var _=this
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
ZO:function ZO(d,e,f,g){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=!1
_.c=_.a=null},
bqp:function bqp(d){this.a=d},
bqo:function bqo(d){this.a=d},
bqm:function bqm(){},
bqh:function bqh(d,e,f){this.a=d
this.b=e
this.c=f},
bqi:function bqi(d,e){this.a=d
this.b=e},
bqj:function bqj(d){this.a=d},
bqk:function bqk(d,e){this.a=d
this.b=e},
bql:function bql(){},
ap_:function ap_(d,e,f){this.c=d
this.d=e
this.a=f},
bqL:function bqL(d,e){this.a=d
this.b=e},
ar2:function ar2(d,e){this.b=d
this.a=e},
ady:function ady(d,e,f){this.c=d
this.d=e
this.a=f},
b1W:function b1W(d){this.a=d},
ceu(d,e,f,g,h,i,j){return new B.OR(i,d,j,h,f,e,g,null)},
cfU(d,e,f,g,h,i,j,k,l,m,n,o,p,q){return new B.Sp(q,f,d,h,g,p,e,i,o,m,k,n,l,j,null)},
cfT(d,e,f,g,h,i,j,k,l,m,n){return B.bP2(d,120,e,f,g,h,i,j,k,l,m,n)}},D,G
J=c[1]
A=c[0]
C=c[2]
E=c[8]
F=c[13]
B=a.updateHolder(c[4],B)
D=c[12]
G=c[10]
B.aQv.prototype={
anV(d,e,f,g,a0,a1,a2,a3,a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=a3.a
h.toString
if(h<=0)return
$.o()
x=A.n()
h=new A.fC(a3.e,a3.b).az(f.gl())
h.toString
x.r=h.gl()
w=A.n()
h=new A.fC(a3.r,a3.c).az(f.gl())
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
q=this.Fm(g,a0,e,a1,a3)
v=q.b
p=a5.a
o=q.d
n=new A.i(q.a,v,p,o)
if(!n.gag(0))d.gbX().b9(n,r)
m=new A.i(p,v,q.c,o)
if(!m.gag(0))d.gbX().b9(m,t)
if(a2!=null){switch(h){case 0:l=a2.a<p
break
case 1:l=a2.a>p
break
default:l=i}k=l}else k=!1
if(k){j=A.n()
l=new A.fC(a3.f,a3.d).az(f.gl())
l.toString
j.r=l.gl()
switch(h){case 0:h=new A.i(a2.a,v,p,o)
break
case 1:h=new A.i(p,v,a2.a,o)
break
default:h=i}if(!h.gag(0))d.gbX().b9(h,j)}}}
B.amh.prototype={}
B.ab9.prototype={
aqb(d){var x=this.c
return d.xN(this.d,x,x)},
m(d){var x=this
return"SliverGridGeometry("+C.c.aC(A.a(["scrollOffset: "+A.y(x.a),"crossAxisOffset: "+A.y(x.b),"mainAxisExtent: "+A.y(x.c),"crossAxisExtent: "+A.y(x.d)],y.s),", ")+")"}}
B.aXn.prototype={}
B.aXm.prototype={}
B.GO.prototype={
m(d){return"crossAxisOffset="+A.y(this.w)+"; "+this.auq(0)}}
B.R_.prototype={
fa(d){if(!(d.b instanceof B.GO))d.b=new B.GO(!1,null,null)},
saqC(d){var x=this
if(x.aw===d)return
if(A.U(d)!==A.U(x.aw)||d.hf(x.aw))x.am()
x.aw=d},
xU(d){var x=d.b
x.toString
x=y.l.a(x).w
x.toString
return x},
bM(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8=y.q.a(A.O.prototype.ga9.call(a6)),a9=a6.y1
a9.R8=!1
x=a8.d
w=x+a8.z
v=w+a8.Q
u=a6.aw.Od(a8)
t=u.a0v(w)
s=isFinite(v)?u.a0t(v):a7
if(a6.aD$!=null){r=a6.aj1(t)
a6.us(r,s!=null?a6.aj2(s):0)}else a6.us(0,0)
q=u.Fj(t)
if(a6.aD$==null)if(!a6.W6(t,q.a)){p=u.WW(a9.gxT())
a6.dy=A.kc(a7,!1,a7,a7,p,0,0,0,p,a7)
a9.uB()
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
for(;k>=t;--k){i=u.Fj(k)
h=i.c
g=a6.am5(a8.xN(i.d,h,h))
f=g.b
f.toString
m.a(f)
e=i.a
f.a=e
f.w=i.b
if(j==null)j=g
n=Math.max(n,e+h)}if(j==null){h=a6.aD$
h.toString
h.hb(q.aqb(a8))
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
h=A.K(a6).j("aK.1")
f=s!=null
for(;;){if(!(!f||k<=s)){d=!1
break}i=u.Fj(k)
e=i.c
a0=a8.xN(i.d,e,e)
a1=j.b
a1.toString
g=h.a(a1).aR$
if(g!=null){a1=g.b
a1.toString
a1=l.a(a1).b
a1.toString
a1=a1!==k}else a1=!0
if(a1){g=a6.am3(a0,j)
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
a3=d?n:a9.Y0(a8,t,m,o,n)
a4=a6.ul(a8,Math.min(x,o),n)
a5=a6.xR(a8,o,n)
a6.dy=A.kc(a5,a3>a4||x>0||a8.f!==0,a7,a7,a3,0,a4,0,a3,a7)
if(a3===n)a9.R8=!0
a9.uB()}}
B.Sh.prototype={
aW(d){var x=new B.R_(this.f,y.aO.a(d),A.H(y.S,y.x),0,null,null,A.aD())
x.aV()
return x},
b6(d,e){e.saqC(this.f)},
Y_(d,e,f,g,h){var x
this.aur(d,e,f,g,h)
x=this.f.Od(d).WW(this.d.gyo())
return x}}
B.nm.prototype={
V(){return"SpeciesTrait."+this.b},
kl(d){var x
switch(this.a){case 0:x=d.z
break
case 1:x=C.wu.A(0,d.at)
break
case 2:x=d.y>4
break
default:x=null}return x}}
B.wb.prototype={}
B.u2.prototype={}
B.u1.prototype={}
B.avs.prototype={
aor(d,e){var x=this,w=x.e[d],v=w.a,u=w.b,t=x.d,s=(e+t)/x.b,r=x.c+t,q=v*s,p=u*r
return new A.i(q,p,q+((w.c-v)*s-t),p+((w.d-u)*r-t))},
Od(d){var x,w,v,u=A.a([],y.T)
for(x=this.e,w=d.w,v=0;v<x.length;++v)u.push(this.aor(v,w))
return new B.b26(u)},
hf(d){var x=this
return d.b!==x.b||d.c!==x.c||d.d!==x.d||!A.d8(d.a,x.a)}}
B.b26.prototype={
WW(d){var x=this.a
return A.d4(x,0,A.eY(d,"count",y.S),A.af(x).c).ez(0,0,new B.b27())},
Fj(d){var x=this.a[d],w=x.b,v=x.a
return new B.ab9(w,v,x.d-w,x.c-v)},
a0v(d){var x=this.a,w=C.c.hJ(x,new B.b29(d))
return w<0?x.length-1:w},
a0t(d){return Math.max(0,C.c.vh(this.a,new B.b28(d)))}}
B.abj.prototype={
n(d){var x,w,v,u,t,s,r,q,p=this,o=A.N(d,C.z,y.w).w,n=A.am(d,C.x)
n=n==null?null:n.gai()
n=(n==null?C.u:n).a1(10)
x=A.A(d)
w=p.f===C.X&&!p.d
v=p.c
u=w?v.b:v.Q
t=A.cb(C.b.J(v.x))+" m"
s=p.d
r=s?34:18
s=s?124:90
q=p.e?". M\xedralo por dentro, capa a capa":""
return A.bH(new B.aXI(p,o.ax,r,s*(n/10),t,x.ok,u,w),null,v.d+", a unos "+t+". "+u+q,44,p.r,!1,p.w,18,C.ad,null)}}
B.aoP.prototype={
n(d){return A.bl(new B.bq6(this,A.A(d).ok.x.dF(C.dJ,12.5,1.4)))}}
B.ap7.prototype={
n(d){var x=null,w=this.c?1:0,v=A.N(d,C.z,y.w).w.ax?C.t:C.cn
return A.hK(new B.brc(),new A.cB(this.d,x),C.h3,v,x,x,new A.aO(x,w,y.be),y.i)}}
B.kr.prototype={}
B.xi.prototype={}
B.zL.prototype={}
B.pv.prototype={}
B.ayg.prototype={
axg(a8,a9,b0,b1,b2,b3,b4,b5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=b0-b1-b3
if(a7>820)x=4
else x=a7>560?3:2
a6.a!==$&&A.aV()
a6.a=x
w=a7/x
v=D.avU[x-2]
u=A.bO(x,0,!1,y.i)
b5.a=24
t=new B.ayh(b5,a6,u,b4,a7,b1)
s=A.a([],y.H)
if(a8.length>24)for(r=J.a3(a9);r.p();){q=r.gC()
p=q.a
if(p>=C.c.ga6(a8).x&&p<=C.c.gX(a8).x&&!C.c.bf(C.uW,new B.ayi(q)))s.push(q)}o=new B.ayk(a6,s,t,b2)
for(s=a8.length,r=w-10,q=r-8,p=a6.b,n=a6.c,m=w-14,l=null,k=0,j=0;j<a8.length;a8.length===s||(0,A.p)(a8),++j,k=d){i=a8[j]
h=i.x
g=A.Ef(h)
if(g!==l){f=g.d
o.$1(f)
e=l==null?0:190
t.$4$above$below(new B.xi(g),f,e,128)
l=g
k=0}o.$1(h)
d=k+1
a0=v[C.h.F(k,x)]
a1=Math.max(76,Math.min(m,118+46*Math.log(i.y/0.3)/2.302585092994046))
f=C.ir.h(0,i.a)
a2=432/(512/(f==null?1.5:f)-80)
a3=Math.min(118,a1/a2)
f=a3+24
a4=new B.pv(i,new A.z(Math.min(a1,a3*a2)+24,f))
a5=b5.a=Math.max(b5.a,u[a0])
e=b1+w*a0
f=a5+(8+f+6+b4.$2(a4,q))
p.push(new A.Y_(new A.i(e,a5,e+r,f),a4))
n.push(new A.J_(h,b5.a+75))
u[a0]=f+4
b5.a=b5.a+208/x}x=Math.max(b5.a,C.c.bw(u,C.b5))+240
a6.d!==$&&A.aV()
a6.d=x
n.push(new A.J_(C.c.gX(a8).x,x))},
b5V(d){var x,w,v=this.c,u=C.c.hJ(v,new B.ayj(d))
if(u<0)return C.c.gX(v).a
if(u===0)return C.c.ga6(v).a
x=v[u-1]
w=v[u]
v=x.b
v=A.av(x.a,w.a,(d-v)/(w.b-v))
v.toString
return v}}
B.Mk.prototype={
Z(){return new B.V7(A.ls(0,!0,null,null),new A.bj(null,y.z),new A.aY(0,$.ah(),y.G))},
E9(d){return this.r.$1(d)},
rH(d){return this.w.$1(d)}}
B.V7.prototype={
aq(){var x=this
x.aw_()
x.d.a_(x.gaCK())
x.a4b()},
aQ(d){this.aZ(d)
if(d.f!=this.a.f)this.a4b()},
i(){this.d.i()
var x=this.f
x.T$=$.ah()
x.L$=0
this.avZ()},
cW(){},
gQC(){var x=$.a9.aw$.x.h(0,this.e).gac()
x.toString
y.cz.a(x)
return y.q.a(A.O.prototype.ga9.call(x)).e},
a5Q(){var x,w,v,u,t=this
if(t.c==null)return
x=C.c.gc0(t.d.f)
w=x.at
w.toString
v=x.ax
v.toString
u=t.r
u===$&&A.b()
t.f.sl(C.b.h2(u.b5V(w+v/2-t.gQC())))},
a4b(){if(this.a.f==null)return
$.a9.ok$.push(new B.b5x(this))},
a4a(d){var x,w,v=C.c.gc0(this.d.f),u=d.le(0,this.gQC()),t=v.ax
t.toString
x=t-this.w
t=v.at
t.toString
if(u.b>=t-1&&u.d<=t+x+1)return
t=u.gal()
w=v.Q
w.toString
v.eS(C.b.q(t.b-x/2,0,w))},
n(d){return A.bl(new B.b5F(this))},
aMO(d,e,f){var x=A.a7V()
return A.f3(new B.Sh(new B.b4b(e),new A.Ba(new B.b5B(this,d,f),d.b.length,!0,!0,!1,0,A.bCJ(),new B.b5C(d)),this.e),null,x)},
aMN(d,e,f){var x,w,v,u,t=null,s={}
s.a=null
s.a=d.a
x=d.b
w=B.bQr(x)
A:{if(x instanceof B.xi){v=new B.arp(x.a,f,t)
break A}if(x instanceof B.zL){v=new B.ai3(x.a,f,t)
break A}v={}
v.a=null
if(x instanceof B.pv){u=x.a
v.a=u
v=A.cX(!1,!1,new B.ad4(x,f,this.a.E9(u.a),new B.b5y(v,this),t),t,t,t,t,!1,t,new B.b5z(s,this),t,t,t,!0)
break A}v=t}return new A.f4(new A.ft(e),A.ak(t,t,t,new A.zC(e,v,t),!0,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,new A.qk(e,t),t,t,t,t,t,t),w)}}
B.ark.prototype={
apS(d){var x=null,w=this.b.e
w.toString
return A.aX(x,x,x,x,x,x,x,x,x,w.CU(C.b.q(this.d*0.044,30,52),1.05,-0.6,D.av2),d.c)},
an_(d){var x=null
return A.aX(x,x,x,x,x,x,x,x,x,this.b.y.KB(D.Ar,15,D.p8),d.e)},
and(d){var x=null,w=this.b,v=w.z.KB(C.bl,13.5,D.p8),u=A.cb(C.b.J(d.a))
return A.aX(A.a([A.aX(x,x,x,x,x,x,x,x,x,w.x.e7(C.l,13.5),u+" m \xb7 "+d.b+"."),A.aX(x,x,x,x,x,x,x,x,x,x," "+d.c)],y.R),x,x,x,x,x,x,x,x,v,x)},
anr(d,e){var x=null,w=this.b.f.r9(16,1.2,D.p8),v=d.d
return A.aX(x,x,x,x,x,x,x,x,x,w.bQ(A.mE(this.a,v,w,e)),v)},
ak6(d){var x=null,w=A.cb(C.b.J(d.x))
return A.aX(x,x,x,x,x,x,x,x,x,this.b.z.KB(D.Ar,13,D.p8),w+" m")},
b8L(d,e){var x,w,v,u=this
A:{if(d instanceof B.xi){x=d.a
w=u.a9o(u.apS(x),e,u.c.d0(0,1.5))+u.Hy(u.an_(x),e)
break A}if(d instanceof B.zL){w=9+u.Hy(u.and(d.a),e)
break A}if(d instanceof B.pv){v=d.a
w=u.Hy(u.anr(v,e),e)+u.Hy(u.ak6(v),e)
break A}w=null}return w},
a9o(d,e,f){var x,w=null,v=A.dt(w,w,w,w,d,C.ae,C.Y,w,f==null?this.c:f,C.an)
v.jg(e)
x=v.b.a.c.gb1()
v.i()
return Math.ceil(x)},
Hy(d,e){return this.a9o(d,e,null)}}
B.arp.prototype={
n(d){var x=null,w=this.d,v=this.c
return A.ak(x,x,x,A.S(A.a([A.ak(x,x,x,new A.jM(A.fw(w.apS(v),x,x,x,x,x,x,x,x),x),!1,x,x,x,!1,x,!1,x,x,!0,2,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x),A.fw(w.an_(v),x,x,x,x,x,x,x,x)],y.p),C.q,x,C.f,C.i,0,C.k),!1,x,x,x,!1,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x)}}
B.ai3.prototype={
n(d){var x=null
return A.br(new A.W(D.a9I,A.fw(this.d.and(this.c),x,x,x,x,x,x,x,x),x),x,x,D.b2N,C.M)}}
B.af5.prototype={
a0(d,e){var x,w,v,u,t
$.o()
x=A.n()
x.r=D.a3V.gl()
for(w=e.a,v=d.a,u=0;u<w;u+=6){t=x.Y()
v.drawRect(A.ba(new A.i(u,0,u+3,1)),t)
t.delete()}},
aY(d){return!1}}
B.ad4.prototype={
n(d){var x,w,v=this,u={}
u.a=u.b=null
x=v.c
w=u.b=x.a
u.a=x.b
return A.bH(new B.b0I(u,v),null,w.d+", a unos "+(A.cb(C.b.J(w.x))+" m"),44,v.e,!1,v.f,16,C.ad,null)}}
B.b4c.prototype={
gjC(){var x,w=this,v=w.b
if(v===$){x=C.c.ez(w.a.b,0,new B.b4d())
w.b!==$&&A.ag()
w.b=x
v=x}return v},
WW(d){return this.gjC()},
Fj(d){var x=this.a.b[d].a,w=x.b,v=x.a
return new B.ab9(w,v,x.d-w,x.c-v)},
a0v(d){var x=this.a.b,w=C.c.hJ(x,new B.b4g(d))
if(w<0)w=x.length
return Math.max(0,C.c.vh(A.d4(x,0,A.eY(w,"count",y.S),A.af(x).c).fK(0),new B.b4h()))},
a0t(d){var x=this.a.b,w=C.c.YP(x,new B.b4e(),C.c.vh(x,new B.b4f(d))+1)
return w<0?x.length-1:w}}
B.b4b.prototype={
Od(d){return this.a},
hf(d){return d.a!==this.a}}
B.aqZ.prototype={
gaCL(){var x,w,v,u,t,s,r,q=this,p=q.e
if(p===$){$.o()
x=A.n()
w=q.b
v=w.d
v===$&&A.b()
u=A.a([],y.O)
for(w=w.c,t=w.length,s=0;s<w.length;w.length===t||(0,A.p)(w),++s)u.push(A.uZ(w[s].a))
t=A.a([],y.n)
for(r=w.length,s=0;s<w.length;w.length===r||(0,A.p)(w),++s)t.push(w[s].b/v)
x.saf(A.bu(C.j,new A.c(0,v),u,t,C.m,null))
q.e!==$&&A.ag()
q.e=x
p=x}return p},
a0(d,e){var x,w=this.c.$0(),v=e.b
if(w>=v)return
d.a.translate(0,w)
x=this.d
d.b9(new A.i(-x,Math.max(0,-w-x),e.a+x,v-w),this.gaCL())},
aY(d){return d.b!==this.b}}
B.VY.prototype={
n(d){var x,w,v,u,t=null,s=A.A(d).ok,r=s.e
r.toString
x=this.d
w=r.dF(C.l,x?22:30,1.1)
v=s.z.dF(C.bl,13,1.35)
r=C.F.v(x?0.94:0.72)
u=A.aL(18)
return A.bL(new A.k6(new A.b4(new A.aq(r,t,A.cw(C.bk,1),u,t,t,C.w),C.V,new A.hg(this.c,new B.baL(this,w,v),t,t,y.aJ),t),t),!0,t)},
aLO(d,e,f,g,h){var x,w,v,u=null,t=A.am(d,C.x)
t=t==null?u:t.gai()
t=Math.max(1,(t==null?C.u:t).a1(10)/10)
x=A.a([A.w(A.cb(C.b.J(e))+" m",u,u,u,u,u,g,u,u,u,u)],y.p)
for(w=[f,A.bUX(e),A.bIZ(e)],v=0;v<3;++v)x.push(new A.bS(w[v],u,h,u,u,u,u,u,u,u,u,u,u))
return A.cg(u,A.S(x,C.q,u,C.f,C.i,0,C.k),C.v,u,u,u,u,u,u,D.a9X,u,u,186*t)}}
B.a0q.prototype={
aq(){this.aN()
$.cu.cq$.a.N(0,this.gd8())},
i(){$.cu.cq$.a.O(0,this.gd8())
this.aj()}}
B.a58.prototype={
n(d){var x=null
return A.ak(x,x,x,new A.b4(new A.aq(D.ZR,x,A.cw(C.bk,1),F.r8,D.asL,x,C.w),C.V,A.eE(C.aa,!0,x,A.f3(A.mO(F.r8,new A.oa(C.a_,new A.W(C.Bn,A.bl(new B.aDi(this)),x),x)),x,x),C.v,x,0,x,x,x,x,x,C.cy),x),!0,x,x,x,!1,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,"Familias y filtros",x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x)},
aFp(d,e){var x,w,v,u,t,s,r,q,p,o,n=null,m=A.H(y.N,y.U)
for(x=this.c,w=J.cS(x),v=w.gaa(x);v.p();){u=v.gC()
m.u(0,u.a,u)}t=A.aQ([C.ud,w.gI(x)],y.C,y.S)
for(x=w.gaa(x);x.p();)t.NN(A.bMk(x.gC()),new B.aDe(),new B.aDf())
x=A.am(d,C.x)
x=x==null?n:x.gai()
s=e>=280*((x==null?C.u:x).a1(10)/10)?2:1
x=A.a([],y.p)
for(w=this.d,v=e<440,u=(e-2*(s-1))/s,r=0;r<10;++r){q=C.DU[r]
p=m.h(0,q.f)
o=t.h(0,q)
if(o==null)o=0
x.push(new A.a8(u,n,new B.aga(q,p,o,q===w,v,new B.aDg(this,q),n),n))}return A.cf(C.L,x,C.aP,C.U,n,C.L,2,2)}}
B.aga.prototype={
n(d){var x,w,v,u,t,s=this,r=A.A(d).ok.x
r.toString
x=s.r
w=x?13:14
v=s.f
u=r.dF(v?C.H:C.n,w,1.2)
t=x?D.aV0:D.aV5
r=s.e
x=r===1?"especie":"especies"
return A.bH(new B.b9_(s,t,u),null,s.c.c+", "+r+" "+x,44,null,v,s.w,14,C.f6,null)}}
B.aqe.prototype={
n(d){var x=this
return A.bH(new B.btf(x),null,x.c.c,44,null,x.d,x.e,14,C.iV,null)}}
B.OO.prototype={
Z(){return new B.WL(new A.FO("Familias y filtros"))},
Ek(d){return this.f.$1(d)}}
B.WL.prototype={
bg(){var x,w=this
w.bU()
x=w.c
x.toString
if(!A.aZz(x).a&&w.d.gDS())$.a9.ok$.push(new B.bfv(w))},
wV(d){var x=this.d
if(d===x.gDS())return
this.R(d?x.gOI():x.gyH())},
aNk(){this.wV(!this.d.gDS())
this.a.r.bs()},
aNf(d){var x
this.wV(!1)
this.a.r.bs()
x=this.a
x.Ek(x.e.b48(d))},
aFY(d){var x=this.a,w=x.e,v=w.c
x.Ek(w.ajB(v.A(0,d)?v.cP(A.cE([d],y.cM)):v.rY(A.cE([d],y.a0))))},
aNi(d,e){if(!(e instanceof A.fS)||!e.b.k(0,C.cQ)||!this.d.gDS())return C.aC
this.wV(!1)
this.a.r.bs()
return C.b_},
n(d){var x=this,w=x.a.e,v=A.a([x.aNg()],y.p)
if(x.a.e.a!==C.lW)v.push(x.aFo())
return A.f3(new A.OP(w.a,v,null),null,null)},
aFo(){var x,w,v,u=this,t=null,s=u.c
s.toString
x=y.w
s=A.N(s,C.af,x).w
w=u.c
w.toString
v=A.nT(A.N(w,C.Z,x).w.a)
x=u.d
return A.cX(!1,!1,A.SQ(A.bNY(u.aFn(),x,new B.bfs(u,v,s.r.d)),!1,t,!0,x,t,t,new B.bft(u),t,t),t,t,t,t,!1,t,new B.bfu(u),t,u.gaNh(),t,!0)},
aFn(){var x,w,v,u,t,s,r=this,q=null,p=r.c
p.toString
p=A.A(p).ok.x
p.toString
x=r.d.gDS()
w=r.a.e.c
v=w.gI(w)
u=v===1?"1 filtro puesto":""+v+" filtros puestos"
w=r.a
t=w.e
s=v===0?"":". "+u
return new A.k6(A.ak(q,q,q,A.bH(new B.bfr(r,p,v,x),q,"Familia: "+t.b.c+s,44,w.r,!1,r.gaNj(),22,C.ad,q),!1,q,q,q,!1,x,!1,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),q)},
aNg(){var x,w,v,u,t=null,s=this.a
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
return A.ak(t,t,t,A.w(s,t,t,t,t,t,A.A(u).ok.z.e7(C.cb,14),t,t,t,t),!0,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,!0,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t)}}
B.btF.prototype={
ml(d){var x=d.d-this.d-8
return A.h1(null,Math.min(560,d.b-2*this.c)).b4z(Math.max(x-this.b.d-8,Math.min(180,x-8)))},
mm(d,e){var x=this.b,w=d.a,v=x.gal().a>w/2?x.c-e.a:x.a,u=this.c
return new A.c(C.b.q(v,u,w-u-e.a),Math.min(x.d+8,d.b-this.d-8-e.b))},
hf(d){return!d.b.k(0,this.b)||d.c!==this.c||d.d!==this.d}}
B.OR.prototype={
Z(){var x=null,w=y.z
return new B.WM(A.H(y.N,y.V),A.cZ(!0,"Familia",!0,!0,x,x,!1),A.ls(0,!0,x,x),new A.bj(x,w),new A.bj(x,w),C.fw)},
Ek(d){return this.f.$1(d)},
rH(d){return this.x.$1(d)}}
B.WM.prototype={
gaaz(){var x=this.Q
return x===$?this.Q=this.a.w:x},
SH(d){var x=this.d,w=x.h(0,d)
if(w==null){w=A.cZ(!0,"Especie: "+d,!0,!0,null,null,!1)
x.u(0,d,w)
x=w}else x=w
return x},
bg(){this.bU()
this.aax()},
aQ(d){var x,w,v=this
v.aZ(d)
x=v.a
if(d.w!=x.w)v.z=!0
else{w=d.e
x=x.e
if(w.a!==x.a||w.b!==x.b)v.Q=null}v.aax()},
i(){var x,w,v,u,t,s=this
s.f.i()
for(x=A.a([s.e],y.J),w=s.d,C.c.E(x,new A.ax(w,A.K(w).j("ax<2>"))),w=x.length,v=0;v<x.length;x.length===w||(0,A.p)(x),++v){u=x[v]
t=u.ax
if(t!=null)t.aG()
u.bx()}s.aj()},
aay(d){var x=this
x.z=!0
x.R(new B.bfE(x))
x.a.rH(d)},
aax(){var x,w=this,v=w.z
if(v===$?w.z=w.a.w!=null:v){x=w.c
x.toString
x=!A.aZz(x).a}else x=!0
if(x)return
w.z=!1
w.Q=w.a.w
$.a9.ok$.push(new B.bfB(w))},
aG9(){var x,w,v,u=this,t=u.a,s=t.w,r=t.e.a,q=C.c.hJ(u.x,new B.bfD(s))
if(s==null||q<0)return
if(r===C.lV)u.aNq(q)
u.SH(s).bs()
x=u.d.h(0,s).e
if(x!=null){t=r===C.lW
w=x}else{w=null
t=!1}if(t)for(v=0;v<2;++v)A.qF(w,0,D.auH[v],C.bb,C.t)},
aNq(d){var x,w,v,u,t,s,r=this,q=$.a9.aw$.x.h(0,r.w),p=q==null?null:q.gac()
if(!(p instanceof B.R_))return
x=y.q.a(A.O.prototype.ga9.call(p))
w=r.y.aor(d,x.w).le(0,x.e)
v=C.c.gc0(r.f.f)
q=v.at
q.toString
u=v.ax
u.toString
t=r.c
t.toString
s=u-A.N(t,C.af,y.w).w.r.d
if(w.b>=q&&w.d<=q+s)return
q=w.gal()
u=v.Q
u.toString
v.eS(C.b.q(q.b-s/2,0,u))},
aBp(){var x=this.a
x.Ek(x.e.ajB(C.Pr))
this.e.bs()},
n(d){var x,w,v,u,t,s,r,q=this,p=null,o={}
o.a=null
x=q.a
x.toString
w=o.a=x.e
v=C.k0.gcw()
v=A.a4(v,A.K(v).j("T.E"))
u=q.x=A.bVN(w,x.c,new A.cv(v,A.af(v).j("cv<1>")))
v=q.a
t=v.c
s=u.length
r=new B.OO(t,s,w,v.f,q.e,q.r)
v=w.a
A:{if(s===0){x=q.a79(r,C.fw)
break A}if(C.lV===v){x=q.a79(r,u)
break A}if(C.uE===v){x=new B.Mk(r,u,x.d,q.gaaz(),q.gSG(),q.gSI(),p)
break A}if(C.uF===v){x=new B.S7(r,u,q.gaaz(),q.gSG(),q.gSI(),p)
break A}if(C.lW===v){x=new B.a7w(r,u,q.gSG(),q.gSI(),p)
break A}x=p}x=A.a([new A.fT(x,new A.au(new A.j(v,w.b),y.aS))],y.p)
if(o.a.a!==C.uE)x.push(A.bc(0,F.ug,A.N(d,C.af,y.w).w.r.d,p,0,0,p,p))
return A.eE(C.aa,!0,p,new A.ON(v,new B.bfG(o,q),A.aC(C.E,x,C.p,C.aj,p),p),C.v,p,0,p,p,p,p,p,C.cy)},
a79(d,e){return A.bl(new B.bfC(this,d,e))},
azG(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k={}
k.a=k.b=null
x=l.a
x.toString
w=x.e
k.b=C.k0
k.a=x.r
v=e<600
x=l.c
x.toString
x=A.am(x,C.x)
x=x==null?null:x.gai()
u=(x==null?C.u:x).a1(10)/10
x=w.c
t=x.gag(x)?w.b.e:C.cO
x=A.af(d).j("ao<1>")
s=A.a4(new A.ao(d,new B.bfx(t),x),y.U)
C.c.E(s,new A.ao(d,new B.bfy(t),x))
l.x=s
x=l.c
x.toString
x=A.nT(A.N(x,C.Z,y.w).w.a)
r=v?135:172
q=C.b.dr(e-2*x+10,r*u+10)
r=A.a([],y._)
for(x=s.length,p=0;p<s.length;s.length===x||(0,A.p)(s),++p){o=s[p].a
if(C.c.A(t,o))o=new A.Y4(2,2)
else{o=C.ir.h(0,o)
n=new A.Y4(1,(o==null?1.5:o)>2.33?2:1)
o=n}r.push(o)}x=v?C.h.q(q,1,2):Math.max(1,q)
o=v?190:186
m=new B.avs(r,x,o+90*(u-1),10,B.ceY(r,x))
l.y=m
x=A.a7V()
return A.f3(new B.Sh(m,new A.Ba(new B.bfz(k,l,s,t),s.length,!0,!0,!1,0,A.bCJ(),new B.bfA(s)),l.w),null,x)},
b_f(d,e,f,g,h){var x=null,w=d.a
return new A.f4(new A.ft(e),A.ak(x,x,x,new A.zC(e,new B.abj(d,f,h,g,this.SH(w),new B.bfF(this,d),x),x),!0,x,x,x,!1,x,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new A.qk(e,x),x,x,x,x,x,x),new A.au(w,y.W))}}
B.aiJ.prototype={
n(d){var x=null,w=A.A(d).ok
return new A.W(D.aaE,A.S(A.a([A.w("Ninguna especie cumple todo eso.",x,x,x,x,x,w.e.bQ(24),C.ar,x,x,x),A.bH(new B.bgQ(w),x,"Quitar filtros",44,x,!1,this.c,16,C.ad,x)],y.p),C.r,x,C.f,C.i,14,C.k),x)}}
B.FB.prototype={
Z(){return new B.aik()}}
B.aik.prototype={
bg(){this.bU()
this.a6m()},
aQ(d){var x,w=this
w.aZ(d)
if(!A.d8(d.c,w.a.c)){x=w.d
if(x!=null)x.i()
w.e=w.d=null}w.a6m()},
i(){var x=this.f
if(x!=null)x.ao()
x=this.d
if(x!=null)x.i()
this.aj()},
a6m(){var x,w,v,u,t,s=this,r=s.a
r.toString
x=r.d
w=s.c
w.toString
v=C.b.J(r.e*Math.min(A.N(w,C.bH,y.w).w.b,2))
u=s.e
if(u!=null&&u.c===v&&u.b===x)return
t=new B.aF3(r.c,x,v)
s.e=t
r=s.f
if(r!=null)r.ao()
s.f=A.bB(C.t,new B.bgp(s,t))},
ab4(d){if(d.bfD())this.Ie(d)
else this.f=A.bB(C.t,new B.bgq(this,d))},
Ie(d){return this.aYg(d)},
aYg(d){var x=0,w=A.F(y.b9),v,u=this,t,s
var $async$Ie=A.G(function(e,f){if(e===1)return A.C(f,w)
for(;;)switch(x){case 0:t=d.c
x=3
return A.t(A.uU(d.gaoW(),t,t),$async$Ie)
case 3:s=f
if(u.c==null||d!==u.e){v=s.i()
x=1
break}u.R(new B.bgr(u,s))
case 1:return A.D(v,w)}})
return A.E($async$Ie,w)},
n(d){var x,w=null,v=this.a.e,u=this.d
A:{if(u!=null){x=A.bOt(C.Q,w,w,w,w,C.aT,C.yi,w,u,!1,!1,!1,w,C.jI,1,w)
break A}x=v*0.04999999999999999
x=new A.W(new A.M(x,x,x,x),D.a8h,w)
break A}return A.ak(w,w,w,A.jg(x,v),!1,w,w,w,!1,w,!1,w,w,w,w,w,w,w,!0,w,w,w,w,"Mapa aproximado de sus mares",w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w)}}
B.aF3.prototype={
gaoW(){var x,w=this.d
if(w===$){x=this.c
w=this.d=new Uint8Array(x*x*4)}return w},
bfD(){var x,w=this,v=new A.qO()
$.rr()
v.h4()
if(w.e==null)w.e=A.bUD(w.a)
for(x=w.c;w.f<x;){if(v.gex()>=6000)return!1
w.aSx(w.f++)}return!0},
gPW(){var x,w=this,v=w.r
if(v===$){x=A.bUC(w.a)
w.r!==$&&A.ag()
w.r=x
v=x}return v},
gaYu(){var x,w=this,v=w.w
if(v===$){x=Math.sin(w.gPW().a*3.141592653589793/180)
w.w!==$&&A.ag()
w.w=x
v=x}return v},
gaCc(){var x,w=this,v=w.x
if(v===$){x=Math.cos(w.gPW().a*3.141592653589793/180)
w.x!==$&&A.ag()
w.x=x
v=x}return v},
aSx(b9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7=this,b8=b7.e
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
if(g===0){b7.acC(j,0.16*h,0.48*h,h,h)
continue}for(f=0,e=0,d=0;d<4;++d){a0=l+((d&1)===0?-0.25:0.25)/t
a1=p+(d<2?-0.25:0.25)/t
a2=Math.sqrt(Math.max(0,1-a0*a0-a1*a1))
a3=b7.gaCc()
a4=b7.gaYu()
a5=0.5-Math.asin(Math.min(1,Math.max(-1,a1*a3+a2*a4)))/3.141592653589793
a4=Math.atan2(a0,a2*a3-a1*a4)
a6=b7.y
if(a6===$){a3=b7.gPW()
b7.y!==$&&A.ag()
a6=b7.y=a3.b/360+0.5}a7=C.b.F(a4/6.283185307179586+a6,1)
if(a5>0.9666666666666667||w[Math.min(C.b.aS(a5*u),r)*v+Math.min(C.b.aS(a7*v),q)]>=128)++f
else e+=b8[Math.min(C.b.aS(a5*360),359)*720+Math.min(C.b.aS(a7*720),719)]}a8=f/4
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
b7.acC(j,0.15*b2+0.015*b3+0.2*b4+0.08*b5+0.16*b6,0.14*b2+0.085*b3+0.72*b4+0.34*b5+0.48*b6,0.13*b2+0.21*b3+0.92*b4+0.8*b5+b6,g+b6)}},
acC(d,e,f,g,h){var x=this.gaoW(),w=C.b.J(Math.min(e,1)*255)
x.$flags&2&&A.V(x)
x[d]=w
x[d+1]=C.b.J(Math.min(f,1)*255)
x[d+2]=C.b.J(Math.min(g,1)*255)
x[d+3]=C.b.J(h*255)}}
B.a7w.prototype={
n(d){var x=null,w=A.N(d,C.af,y.w).w
return new A.ii(A.ds(A.S(A.a([this.c,A.bl(new B.aMx(this))],y.p),C.A,x,C.f,C.i,0,C.k),C.p,x,C.a0,x,new A.M(0,0,0,24+w.r.d),x,x,!1,C.a_),x)},
aAS(d,e){var x,w,v=null,u=A.nT(A.N(d,C.Z,y.w).w.a),t=e-2*u,s=A.am(d,C.x)
s=s==null?v:s.gai()
x=t+12
w=Math.max(1,C.b.dr(x,340*Math.max(1,(s==null?C.u:s).a1(10)/10)+12))
s=this.d.length
return new A.W(new A.M(u,0,u,0),new A.bf(C.T,v,v,new A.a8(x*Math.min(w,s)/w-12,v,new E.EE(s,340,12,new B.aMw(this,t),v),v),v),v)}}
B.IA.prototype={
n(d){var x=this,w=A.A(d).ok,v=x.e?18:22,u=x.c
return A.bH(new B.bgD(x,v,x.d-2*v-2,A.N(d,C.Z,y.w).w.a.b,w.e.bQ(28),w),null,"M\xedralo por dentro, capa a capa: "+u.d+". "+u.Q,44,x.f,!1,x.r,24,C.ad,null)}}
B.ahZ.prototype={
n(d){var x=null,w=this.c?C.l:C.H
return new A.b4(new A.aq(w,x,x,A.aL(24),x,x,C.w),C.V,new A.W(D.aar,A.ar(A.a([D.aTz,new A.ce(1,C.ak,A.w("M\xedralo por dentro, capa a capa",x,x,x,x,x,A.A(d).ok.x.y8(C.F,1.3),x,x,x,x),x)],y.p),C.r,C.f,C.I,9,x),x),x)}}
B.Q5.prototype={
Z(){return new B.ak_()}}
B.ak_.prototype={
acn(d){if(d===this.d)return
$.a9.ok$.push(new B.bjL(this,d))},
n(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.a
m.toString
x=m.c
w=m.d
v=A.bID(x)
m=A.a([v.b,v.a],y.O)
u=A.cw(C.a8,2)
t=w*0.76
s=y.p
t=A.a([A.cx(new A.GL(x,new A.z(t,t),n),n,n)],s)
if(x.ay.length!==0)t.push(o.aTZ(d))
m=A.a([A.cg(n,A.bLo(A.aC(C.E,t,C.p,C.aj,n)),C.v,n,new A.aq(n,n,n,n,n,new A.hc(C.xS,0.86,C.m,n,0,m,n,n),C.br),new A.aq(n,n,u,n,n,n,C.br),w,n,n,n,n,n,w)],s)
if(x.ch.length!==0&&o.d!==!1){u=o.d
r=A.A(d)
t=r.ok
q=t.at.aP(C.bl)
t=r.CQ(t.b4x(q))
s=A.a([new A.PO(o.a.c,n,n)],s)
p=o.a.c.dx
if(p!=null)s.push(A.w("Foto: "+p,n,n,n,n,n,q,C.ar,n,n,n))
m.push(A.acy(new A.u8(t,A.S(s,C.r,n,C.f,C.i,0,C.k),n),!0,!0,!0,u===!0))}return A.S(m,C.r,n,C.f,C.i,0,C.k)},
aTZ(d){var x=this,w=x.a
return A.bMT(w.c.ay,C.b.bR(w.d*1.5*A.N(d,C.bH,y.w).w.b),new B.bjI(x),C.eM,new B.bjJ(x),"Foto de "+x.a.c.d)}}
B.Wa.prototype={
n(d){var x=null
return A.ak(x,x,x,A.w(this.c,x,x,x,x,x,A.A(d).ok.x.aP(C.bl),x,x,x,x),!1,x,x,x,!1,x,!1,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x)}}
B.BQ.prototype={
n(d){var x=null
return new A.W(C.lA,A.w(this.c,x,x,x,x,x,this.d,x,x,x,x),x)}}
B.aaN.prototype={
n(d){var x,w=this,v=w.aY0(d),u=w.c.fy,t=w.d
if(u==null||t==null)return v
x=w.f
return A.bl(new B.aWJ(w,A.jg(new B.FB(u,t,x,null),x),v))},
aY0(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.A(d).ok.z
j.toString
x=l.c.fy!=null
w=A.a([],y.B)
v=l.w
if(v!=null){u=x
t=v}else{t=k
u=!1}if(u)w.push(A.mr("Verlo en el planeta",k,D.aIm,!0,k,t,k,!0))
s=l.x
u=s==null
if(!u){r=x
q=s}else{q=k
r=!1}if(r)w.push(A.mr("Bajar a verlo",k,D.aJ_,!1,k,q,k,!0))
r=A.a([x?"Los mares en color, de forma aproximada.":"No se sabe bien en qu\xe9 mares vive."],y.s)
p=l.e
if(p.length!==0)r.push(l.gaLP())
o=y.p
r=A.a([D.b32,C.b9,A.w(C.c.aC(r," "),k,k,k,k,k,j,k,k,k,k)],o)
n=l.r
m={}
m.a=null
if(n!=null){m.a=n
p=p.length!==0}else p=!1
if(p)r.push(A.bl(new B.aWI(m,l,j)))
if(w.length!==0)C.c.E(r,A.a([C.bh,A.cf(C.L,w,C.bp,C.U,k,C.L,9,9)],o))
if(x&&u)C.c.E(r,A.a([C.bh,A.w("Todav\xeda no hay un sitio preparado para bajar a verlo.",k,k,k,k,k,j.aP(C.bl),k,k,k,k)],o))
return A.S(r,C.q,k,C.f,C.i,0,C.k)},
gaLP(){var x,w=this.e,v=w.length,u=v===1?"un arrecife":""+v+" arrecifes"
if(this.r!=null)return"Est\xe1 en "+u+" del atlas:"
v=A.d4(w,0,A.eY(3,"count",y.S),A.af(w).c)
x=new A.as(v,new B.aWG(),v.$ti.j("as<aA.E,m>")).aC(0,", ")
w=w.length>3?"\u2026":"."
return"Est\xe1 en "+u+" del atlas: "+x+w}}
B.aaP.prototype={
n(d){return A.S(A.a([D.b33,new E.EE(this.c.length,116,10,new B.aWN(this,d),null)],y.p),C.A,null,C.f,C.i,8,C.k)},
aY_(d,e,f){return A.bH(new B.aWL(e,f),null,e.d,44,null,!1,new B.aWM(this,e),14,C.ad,null)}}
B.aaQ.prototype={
n(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.c,j=k.id,i=k.k1,h=y.p,g=A.a([],h)
if(m.d===C.X){x=""+k.c
w=y.L
x=A.a([m.IY(d,"Identificador en WoRMS:",A.a([new A.j(x,"https://www.marinespecies.org/aphia.php?p=taxdetails&id="+x)],w))],h)
if(j.length!==0){v=A.a([],w)
for(u=j.length,t=0;t<j.length;j.length===u||(0,A.p)(j),++t){s=j[t]
r=A.eA(s,0,l).go_()
v.push(new A.j(A.y9(r,"www.","",0),s))}x.push(m.IY(d,"Fuentes:",v))}if(i.length!==0)x.push(m.IY(d,"Sus mares:",A.a([new A.j(C.e.fj(A.eA(i,0,l).go_(),"www.",""),i)],w)))
g.push(A.cf(C.L,x,C.aP,C.U,l,C.L,0,14))}q=k.k2
p=k.k3
o=k.db
n=A.mH(d)
h=A.a([],h)
x=q.length!==0
if(x&&p.length===0)h.push(new B.BQ("Silueta: "+q,n,l))
else if(x)h.push(m.IY(d,"Silueta:",A.a([new A.j(q,p)],y.L)))
if(o!=null)h.push(new B.BQ(o,n,l))
g.push(A.cf(C.L,h,C.bp,C.U,l,C.L,0,14))
return A.S(g,C.q,l,C.f,C.i,0,C.k)},
IY(d,e,f){var x,w,v,u,t,s,r=A.a([new B.BQ(e,A.mH(d),null)],y.p)
for(x=f.length,w=e+" ",v=0;v<f.length;f.length===x||(0,A.p)(f),++v){u={}
t=f[v]
u.a=null
s=t.a
u.a=t.b
r.push(new A.Bu(s,w+s+". Abrir en otra pesta\xf1a",new B.aWO(u),!0,!1,A.A(d).ok.at.CT(C.bl,13.5,0.1),null))}return A.cf(C.L,r,C.bp,C.U,null,C.L,0,8)}}
B.aaO.prototype={
n(d){var x,w,v=this,u=null,t=v.c,s=y.p,r=A.a([new B.aaN(t,v.f,v.r,v.w,v.Q,v.as,v.at,u)],s),q=B.ceM(t,v.d),p=q.length
if(p!==0)C.c.E(r,A.a([C.iR,new B.aaP(q,v.x,u)],s))
r.push(C.cf)
r.push(new B.aaQ(t,v.e,u))
t=v.y
p=t==null
if(!p||v.z!=null){x=A.a([],s)
if(!p)x.push(A.mr("Anterior",u,C.vW,!1,u,t,u,!0))
w=v.z
if(w!=null)x.push(A.mr("Siguiente",D.Oe,u,!1,u,w,u,!0))
C.c.E(r,A.a([C.bh,A.cf(C.L,x,C.aP,C.U,u,C.L,9,9)],s))}return A.S(r,C.A,u,C.f,C.i,0,C.k)}}
B.S7.prototype={
Z(){var x=null
return new B.ZK(new A.aY(0,$.ah(),y.G),C.t,A.cZ(!0,"Tama\xf1o",!0,!0,x,x,!1),A.cZ(!0,"El desfile",!0,!0,x,x,!0),D.Pq,x,x)},
E9(d){return this.f.$1(d)},
rH(d){return this.r.$1(d)}}
B.ZK.prototype={
gJG(){var x,w=this,v=w.f
if(v===$){x=w.jB(w.gaYH())
w.f!==$&&A.ag()
w.f=x
v=x}return v},
aq(){var x,w=this
w.aN()
x=w.UC(w.a.e)
w.UD(x<0?B.cf0(w.a.d):x)},
aQ(d){var x,w,v=this
v.aZ(d)
x=d.d
if(!A.d8(x,v.a.d)){v.y=null
v.z=D.Pq
v.UD(v.aYz(x[C.b.J(v.e)]))}w=v.UC(v.a.e)
if(d.e!=v.a.e&&w>=0)v.UD(w)},
i(){var x,w=this
w.gJG().i()
x=w.d
x.T$=$.ah()
x.L$=0
w.w.i()
w.x.i()
w.awX()},
UC(d){return C.c.hJ(this.a.d,new B.bpy(d))},
aYz(d){var x,w,v,u,t,s,r,q=this.UC(d.a)
if(q>=0)return q
x=new B.bps(d)
for(w=A.bb(this.a.d,0,y.U),v=J.a3(w.a),w=w.b,u=new A.b5(v,w),t=0;u.p();){s=u.c
s=s>=0?new A.j(w+s,v.gC()):A.Y(A.ay())
r=s.a
if(x.$1(s.b)<x.$1(this.a.d[t]))t=r}return t},
UD(d){this.gJG().cf()
this.e=d
this.d.sl(d)},
xs(d){var x,w=this,v=w.a,u=v.E9(v.d[C.b.J(w.e)].a)
w.R(new B.bpx(w,d))
v=w.a
x=v.E9(v.d[C.b.J(w.e)].a)
if(u!==x&&u.gbE())x.bs()
v=w.x
if(!v.gbE())v.bs()
v=w.c
v.toString
if(A.N(v,C.z,y.w).w.ax)w.d.sl(w.e)
else{v=w.gJG()
if(v.a==null&&!J.k(w.d.a,w.e)){w.r=C.t
v.h4()}}},
aYI(d){var x,w,v,u,t=this,s=t.r
t.r=d
x=t.d
w=x.a
v=t.e
u=(v-w)*Math.pow(0.84,(d.a-s.a)/1e6*60)
x.sl(Math.abs(u)<0.004?v:v-u)
if(J.k(x.a,t.e))t.gJG().cf()
if(!A.nW(t.abc(),t.z))t.R(new B.bpB())},
abc(){var x,w=this,v=new B.bpz(w),u=w.e,t=w.d,s=Math.abs(u-t.a)>8
u=A.ey(v.$1(u),y.S)
for(t=J.a3(v.$1(t.a));t.p();){x=t.gC()
if(!s||w.z.A(0,x))u.N(0,x)}return u},
aYC(d,e){var x,w,v,u,t=this,s=e.b
A:{if(C.bv.k(0,s)){x=C.b.J(t.e)-1
break A}if(C.bw.k(0,s)){x=C.b.J(t.e)+1
break A}if(C.dP.k(0,s)){x=0
break A}if(C.dO.k(0,s)){x=t.a.d.length-1
break A}x=null
break A}w=$.er.c4$
w===$&&A.b()
v=!0
if(x!=null)if(!(e instanceof A.hY)){w=w.a
u=A.K(w).j("ax<2>")
if(!(new A.ax(w,u).A(0,C.e5)||new A.ax(w,u).A(0,C.et)))w=new A.ax(w,u).A(0,C.e4)||new A.ax(w,u).A(0,C.er)||new A.ax(w,u).A(0,C.e6)||new A.ax(w,u).A(0,C.eu)
else w=v}else w=v
else w=v
if(w)return C.aC
t.xs(x)
return C.b_},
J8(d,e,f,g,h){var x,w,v
d.bs()
x=d.e
w=x==null?null:x.gac()
if(!(w instanceof A.Q))return
x=w.gG()
v=this.c
v.toString
w.lj(new A.i(0,-8,0+(0+x.a),-8+(0+x.b+16+A.N(v,C.af,y.w).w.r.d)))},
aYE(d){var x=null
return this.J8(d,x,x,x,x)},
aYF(d,e){return this.J8(d,null,e,null,null)},
aYG(d,e,f,g){return this.J8(d,e,null,f,g)},
n(d){return A.bl(new B.bpF(this))},
aYJ(){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.z,i=A.a4(j,A.K(j).c)
C.c.iq(i)
j=l.y
x=j.b
w=l.d
v=l.c
v.toString
v=A.A(v).ok.x.bQ(13)
u=l.c
u.toString
u=A.am(u,C.x)
u=u==null?k:u.gai()
if(u==null)u=C.u
t=l.y
t.toString
s=A.a([],y.p)
for(r=i.length,q=y.o,p=0;p<i.length;i.length===r||(0,A.p)(i),++p){o=i[p]
n=l.a.d[o]
m=l.y.ga1x()[o]
s.push(new B.VL(n,l.y.ga1x()[o],o===C.b.J(l.e),new A.au(new A.j(n.a,m),q)))}return A.en(A.eJ(k,new A.ch(!0,A.cg(k,A.br(A.aDC(s,C.v,new B.bih(t,i,w,w)),new B.aon(j,w,v,u,w),k,k,C.M),C.bX,k,D.U8,k,x.b,k,k,k,k,k,k),k),C.ay,!0,k,k,k,k,new B.bpC(l),k,new B.bpD(l),k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),C.iU,k,k,k,k)},
aYA(){var x=this,w=null,v=x.a.d.length-1,u=x.e,t=A.aXj(w,C.jg,w,w,w,w,w,w,w,w,C.jg,w,w,w,C.H.v(0.5),D.aRo,C.i3,w,w,w,w,w,F.q8,C.H,w,D.aRq,w,$.bJL(),w,4,D.Vt,w,w,w,w,w),s=x.e
return A.ar(A.a([new B.ZZ("M\xe1s peque\xf1o",2,u===0,new B.bpt(x),w),A.b3(new A.a8(w,44,E.bGc(E.bPb(v,x.w,"Tama\xf1o",v,0,new B.bpu(x),new B.bpv(x),s),t),w),1),new B.ZZ("M\xe1s grande",0,s===v,new B.bpw(x),w)],y.p),C.r,C.f,C.i,12,w)},
aYK(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=p.c
n.toString
x=A.A(n).ok
w=p.a.d[C.b.J(p.e)]
n=w.y
v=A.r2(n)
u=p.w.gbE()
t=A.w(w.d,o,o,o,o,o,x.e.bQ(28),o,o,o,o)
n=A.bVL(n)
v=v==null?"No hay nada que puedas ver con lo que compararlo. ":""
s=y.p
r=A.ak(o,o,o,A.S(A.a([new A.jM(t,o),A.w(n+" "+v+w.Q+".",o,o,o,o,o,x.z.e7(C.bl,15),o,o,o,o)],s),C.q,o,C.f,C.i,0,C.k),!0,o,o,o,!1,o,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,!u,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
q=A.mr("Abrir su ficha",o,o,!0,p.a.E9(w.a),new B.bpE(p,w),o,!0)
n=d?C.U:C.a_
v=d?24:8
u=d?C.i:C.I
t=d?C.r:C.q
return A.bF1(A.a([new A.ce(d?1:0,C.aU,r,o),q],s),t,n,o,C.f,u,v,o,o,C.k)}}
B.ZZ.prototype={
n(d){return A.bH(new B.bqJ(this),null,this.c,44,null,!1,this.f,22,C.ad,null)}}
B.VL.prototype={
Z(){return new B.agd()}}
B.agd.prototype={
bg(){var x,w,v=this
v.bU()
x=v.c
x.toString
v.d=A.uP(x,null)
x=v.a.d
w=v.c
w.toString
v.e=C.b.bR(x*A.N(w,C.bH,y.w).w.b)},
i(){var x,w,v=this,u=v.a.c.cx
if(u.length!==0){x=v.e
x===$&&A.b()
x=C.h.q(x,1,512)
w=v.d
w===$&&A.b()
new A.Gp(new A.pz(u,null,null),x,null).Le(w)}v.aj()},
n(d){var x,w=this.a,v=w.d
w=A.bD8(w.c)
x=this.a
return new A.a8(v,v/w,new A.GK(x.c,x.d,x.e,null),null)}}
B.bih.prototype={
Fg(d,e){return C.hM},
jN(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=B.aOo(this.b,this.d.a)
for(x=A.bb(this.c,0,y.S),w=J.a3(x.a),x=x.b,v=new A.b5(w,x),u=f.b,t=f.a.a;v.p();){s=v.c
s=s>=0?new A.j(x+s,w.gC()):A.Y(A.ay())
r=s.a
q=s.b
if(f.Fy(q)){s=f.ui(q)
s=Math.max(Math.abs(s.c-s.a),Math.abs(s.d-s.b))<9}else s=!0
if(s)continue
p=t[q]
o=f.ui(q)
s=o.a
n=o.c-s
m=o.b
l=Math.max(Math.abs(n),Math.abs(o.d-m))
k=p.a
j=D.vo.h(0,k)
if(j==null)j=432
i=C.ir.h(0,k)
if(i==null)i=1.5
h=l/Math.max(Math.abs(j),Math.abs(512/i-80))
i=512*h
n=s+n/2-i/2
C.ir.h(0,k)
g=(n+i-n)/d.O6(r).a
s=new Float64Array(16)
l=new A.cy(s)
l.oy()
s[14]=0
s[13]=m-40*h
s[12]=n
l.mo(g,g,1,1)
d.ZW(r,0.42+0.58*Math.max(0,1-Math.abs(q-u)),l)}},
hf(d){return!1},
aY(d){return d.b!==this.b||!A.d8(d.c,this.c)}}
B.aon.prototype={
a0(a6,a7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.b,a0=B.aOo(d,e.c.a),a1=d.b,a2=a1.b-d.c,a3=a0.b,a4=C.b.J(a3),a5=A.a([],y.t)
for(d=d.a,x=0;x<d.length;++x)if(a0.Fy(x))a5.push(x)
for(w=a5.length,v=a2-12,u=a6.a,t=0;t<a5.length;a5.length===w||(0,A.p)(a5),++t){x=a5[t]
s=a0.ui(x)
if(Math.max(Math.abs(s.c-s.a),Math.abs(s.d-s.b))<9){r=a0.ui(x)
q=0.42+0.58*Math.max(0,1-Math.abs(x-a3))
s=r.a
p=r.c-s
s+=p/2
p=Math.max(1.3,Math.max(Math.abs(p),Math.abs(r.d-r.b))/2)
$.o()
o=new A.b7(C.K,C.O,C.R,C.S,C.N)
o.r=C.a8.v(q).gl()
n=o.Y()
u.drawCircle(s,v,p,n)
n.delete()
p=new A.b7(C.K,C.O,C.R,C.S,C.N)
p.b=C.D
p.r=C.a8.v(0.65*q).gl()
n=p.Y()
u.drawCircle(s,v,11,n)
n.delete()}}a3=a7.a
$.o()
w=A.n()
w.r=C.l5.gl()
a6.b9(new A.i(0,a2,0+a3,a2+1),w)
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
i=j*B.bQd(w)
h=k+i+34
w=a0.f
w===$&&A.b()
B.c7Y(a6,a7,w,new B.bpq(l,e,k,i,a2,a6,a7,j,m))}else h=0
w=d[a4].y
w=A.r2(w)==null?"menos de 0,1 mm":A.bIu(w)
e.aYp(a6,w,a1.a*0.6,m,C.l)
for(a1=a5.length,t=0;t<a5.length;a5.length===a1||(0,A.p)(a5),++t){x=a5[t]
r=a0.ui(x)
g=Math.max(r.a,h)
f=Math.min(r.c,a3)-g
if(x===a4||f<=78)continue
e.UA(a6,d[x].d,g+f/2,m,C.n.v(0.8),f*1.1)}},
UA(d,e,f,g,h,i){var x,w,v,u,t,s,r=null,q=A.dt(r,r,1,r,A.aX(r,r,r,r,r,r,r,r,r,this.d.aP(h),e),C.ae,C.Y,r,this.e,C.an)
q.cV()
x=q.b
w=x.c
v=x.a.c.gb1()
u=w/2+6
x=this.b
t=x.b
x=x.c
s=A.d3(new A.c(C.b.q(f,u,Math.max(u,t.a-u)),t.b-x+x/2),v,w)
if(w<=i&&!C.c.bf(g,s.bu(6).gpB())){q.a0(d,new A.c(s.a,s.b))
g.push(s)}q.i()},
aYp(d,e,f,g,h){return this.UA(d,e,f,g,h,1/0)},
aYo(d,e,f,g){return this.UA(d,e,f,g,C.n,1/0)},
aY(d){return d.b!==this.b||!d.d.k(0,this.d)||!d.e.k(0,this.e)}}
B.a1a.prototype={
i(){var x=this,w=x.aT$
if(w!=null)w.U(x.gdt())
x.aT$=null
x.aj()},
bI(){this.c8()
this.bW()
this.du()}}
B.aX7.prototype={
axH(d,e,f){var x,w,v,u,t,s,r,q,p,o,n
for(x=this.a,w=x.length,v=this.d,u=this.e,t=0,s=0;s<x.length;x.length===w||(0,A.p)(x),++s){r=x[s]
q=r.a
p=D.vo.h(0,q)
if(p==null)p=432
q=C.ir.h(0,q)
q=512/(q==null?1.5:q)-80
o=r.y
n=o/Math.max(Math.abs(p),Math.abs(q))
p*=n
v.push(new A.z(p,q*n))
u.push(t+p/2)
t+=p*1.18+o*0.06}},
a0V(d){var x,w,v=this,u=A.r2(v.a[d].y),t=u==null,s=t?null:u.c
if(s==null)s=0
t=t?null:B.bQd(u)
if(t==null)t=0
x=v.b
w=v.d[d]
return Math.min(x.a*0.52/(w.a+s*t),(x.b-v.c-40)/Math.max(w.b,s))},
ga1x(){var x,w=this,v=w.f
if(v===$){x=A.aJs(w.a.length,new B.aX8(w),!0,y.i)
w.f!==$&&A.ag()
w.f=x
v=x}return v},
gaZo(){var x,w,v,u=this,t=u.r
if(t===$){x=A.a([],y.u)
for(w=u.a,v=0;v<w.length;++v)x.push(B.aOo(u,v))
u.r!==$&&A.ag()
u.r=x
t=x}return t}}
B.a8c.prototype={
ui(d){var x,w,v,u,t,s=this.a,r=s.d[d],q=this.c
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
Fy(d){var x=this.ui(d),w=!1
if(x.c>=0)if(x.a<=this.a.b.a)w=d===C.b.J(this.b)||x.gmZ()>=1.5
return w},
gb2y(){var x,w,v,u=this,t=u.a.a.length,s=A.a([],y.t)
for(x=0;x<t;++x){if(u.Fy(x)){w=u.ui(x)
w=!(Math.max(Math.abs(w.c-w.a),Math.abs(w.d-w.b))<9)}else w=!1
if(w)s.push(x)}w=A.cH(s)
if(w==null)w=C.b.J(u.b)
v=C.b.J(u.b)
w=Math.max(0,Math.min(A.eB(w),v)-1)
s=A.ci(s)
return new A.j(w,Math.min(t-1,Math.max(A.eB(s==null?v:s),v)+1))}}
B.Sp.prototype={
Z(){var x=null
return new B.ZO(A.ls(0,!1,x,x),A.cZ(!0,"Cerrar la ficha",!0,!0,x,x,!1),A.cZ(!0,"Anterior",!0,!0,x,x,!1),A.cZ(!0,"Siguiente",!0,!0,x,x,!1))}}
B.ZO.prototype={
aq(){this.aN()
$.a9.ok$.push(new B.bqp(this))},
aQ(d){var x=this
x.aZ(d)
if(d.c.a===x.a.c.a)return
x.w=!0
if(!x.f.gbE()&&!x.r.gbE())x.e.bs()},
i(){var x=this
x.d.i()
x.e.i()
x.f.i()
x.r.i()
x.aj()},
aZ4(d,e){var x,w,v,u,t,s=e.b
A:{if(C.bv.k(0,s)){x=this.a.Q
break A}if(C.bw.k(0,s)){x=this.a.as
break A}x=null
break A}w=$.a9.aw$.d.c
v=w==null?null:w.e
w=$.er.c4$
w===$&&A.b()
u=!0
if(x!=null)if(e instanceof A.fS){w=w.a
t=A.K(w).j("ax<2>")
if(!(new A.ax(w,t).A(0,C.e5)||new A.ax(w,t).A(0,C.et)))if(!(new A.ax(w,t).A(0,C.e4)||new A.ax(w,t).A(0,C.er)))if(!(new A.ax(w,t).A(0,C.e6)||new A.ax(w,t).A(0,C.eu)))w=v!=null&&A.hw(v,C.U)!=null
else w=u
else w=u
else w=u}else w=u
else w=u
if(w)return C.aC
x.$0()
return C.b_},
n(d){var x=this,w=null,v=x.a.c,u=A.bID(v),t=A.wq(B.cg0())
return A.ak(w,w,w,A.eE(C.aa,!0,w,A.br(A.cX(!1,!1,A.f3(A.G5(C.kq,A.bl(new B.bqo(x)),x.d),w,t),w,w,w,w,!1,w,w,w,x.gaZ3(),w,!0),w,w,new B.ar2(u,w),C.M),C.v,C.F,0,w,w,w,w,w,C.cR),!1,w,w,w,!1,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,v.d,w,w,w,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w,w)},
aZ5(a1,a2){var x,w,v,u,t,s,r=this,q=null,p=y.w,o=A.N(a1,C.af,p).w.r,n=a2.a,m=Math.max(16,n*0.04),l=o.c,k=new A.M(m+o.a,0,m+l,0),j=n>=760,i=26+A.N(a1,C.af,p).w.r.b,h=Math.min(n-k.ge9(),1240),g=n*0.05,f=(h-g)*0.4,e=r.a.c,d=a2.b,a0=new B.Q5(e,j?Math.min(f,d*0.62):Math.min(h*0.66,d*0.34),q)
d=k.CR(24,i)
x=y.p
e=A.b3(A.aC(C.E,A.a([A.ds(A.cx(new A.a8(h,q,j?A.ar(A.a([new A.a8(f,q,new B.ap_(i,a0,q),q),A.b3(r.a76(a1,a2,!0),1)],x),C.q,C.f,C.i,g,q):A.S(A.a([a0,r.a76(a1,a2,!1)],x),C.A,q,C.f,C.i,14,C.k),q),q,q),C.p,r.d,C.a0,new A.au(e.a,y.W),d,q,q,!1,C.a_),D.aEg],x),C.p,C.aj,q),1)
d=k.CR(14+o.d,4)
w=A.am(a1,C.x)
w=w==null?q:w.gai()
n/=Math.max(1,(w==null?C.u:w).a1(10)/10)
v=n>=620||n<380
u=n>=380
n=A.a([],x)
t=r.a.Q
if(t!=null){w=v?C.vW:q
n.push(A.mr("Anterior",q,w,!1,r.f,t,q,u))}s=r.a.as
if(s!=null){w=v?D.Oe:q
n.push(A.mr("Siguiente",w,q,!1,r.r,s,q,u))}w=r.a
n.push(A.b3(new A.bf(C.al,q,1,new B.ady(w.x,w.y,q),q),1))
n=A.S(A.a([e,A.hT(new A.W(d,A.ar(n,C.r,C.f,C.i,9,q),q),C.rF,!0)],x),C.r,q,C.f,C.i,0,C.k)
p=A.nT(A.N(a1,C.Z,p).w.a)
return A.aC(C.E,A.a([n,A.bc(q,A.bH(new B.bqm(),q,"Cerrar",44,r.e,!1,r.a.y,22,C.ad,q),q,q,q,p+l,12+o.b,q)],x),C.p,C.aj,q)},
a76(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h={}
h.a=null
x=j.a
x.toString
h.a=x.c
w=A.A(d).ok
v=j.a
v.toString
u=v.c
t=A.A(d).ok.x.bQ(15)
s=j.w
r=t.aP(C.H)
v=v.f===C.X?A.aX(i,i,i,i,i,i,i,i,i,C.QR,u.b):A.aX(i,i,i,i,i,i,i,i,i,i,u.e)
q=y.R
s=A.ak(i,i,i,A.fw(A.aX(A.a([A.aX(A.a([D.aX6,v],q),i,i,i,i,i,i,i,i,D.aZk,i)],q),i,i,i,i,i,i,i,i,r,u.d),i,i,i,i,i,i,i,i),!0,i,i,i,!1,i,!1,i,i,i,i,i,i,i,i,i,i,i,i,i,i,s,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i)
r=A.ak(i,i,i,A.bl(new B.bqh(h,w,e)),!1,i,i,i,!1,i,!1,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i)
q=A.am(d,C.x)
v=q==null?i:q.gai()
q=y.p
v=A.a([s,C.bU,r,C.by,new A.bf(C.T,i,i,new A.bt(new A.a7(0,590*Math.max(1,(v==null?C.u:v).a1(10)/10),0,1/0),A.w(h.a.as,i,i,i,i,i,w.y.bQ(17),i,i,i,i),i),i),C.mQ,new A.S1(h.a,i)],q)
p=j.a.d
r={}
r.a=null
r.a=p
s=h.a
v.push(new A.qz("Registros reales \xb7 OBIS",A.S(A.a([new A.iw(new B.bqi(r,h),new B.bqj(j),"Mapa OBIS",i,y.d),new A.iw(new B.bqk(r,h),new B.bql(),"Estad\xedsticas OBIS",i,y.g)],q),C.r,i,C.f,C.i,0,C.k),new A.au(s.c,y.a)))
v.push(C.iQ)
h=h.a
s=j.a
r=s.e
q=s.r
o=s.w
n=f?172:120
m=s.z
l=s.at
k=s.ax
v.push(B.bP2(r,n,q,x.f,s.ay,i,k,i,l,m,o,h))
return A.S(v,C.A,i,C.f,C.i,0,C.k)}}
B.ap_.prototype={
n(d){var x=A.hw(d,null).d
x.toString
return A.hk(x,new B.bqL(this,x),new A.cB(this.d,null))}}
B.ar2.prototype={
a0(d,e){var x=e.a,w=e.b,v=d.a
v.clipRect(A.ba(new A.i(0,0,0+x,0+w)),$.dd()[1],!0)
v.translate(x*0.27,w*0.38)
d.hv(x*0.8,w*0.9)
$.o()
w=A.n()
x=this.b
w.saf(A.cC(C.j,1,A.a([x.b,x.a,C.F],y.O),C.hf,C.m,null,null,0))
d.lW(w)},
aY(d){return!d.b.k(0,this.b)}}
B.ady.prototype={
n(d){return A.bl(new B.b1W(this))}}
var z=a.updateTypes(["q(+at,item(i,kr))","~()","j8(cY,hp)","h(h,wb)","d(kr,d)","~(cY{alignment:d?,alignmentPolicy:qE?,curve:jw?,duration:aP?})","~(kr,d{above!d,below!d})","d(d,+at,item(i,kr))","~(ij)","~(nm)","cY(m)","~(dw)","IA(h,d)","~(aP)","an<u2>()","j3(u2)","an<u1>()","j3(u1)"])
B.aXF.prototype={
$2(d,e){return d+e.c},
$S:z+3}
B.aXG.prototype={
$2(d,e){return Math.max(d,e.c)},
$S:z+3}
B.bA4.prototype={
$1(d){return d.a},
$S:1189}
B.bA5.prototype={
$2(d,e){return C.h.ba(d.b,e.b)},
$S:1190}
B.bC2.prototype={
$1(d){var x,w,v
for(x=this.a,w=this.b,v=y.y;x.length<=d;)x.push(A.bO(w,!1,!1,v))
return x[d]},
$S:1191}
B.bC0.prototype={
$4(d,e,f,g){var x,w,v,u,t,s,r
for(x=e+g,w=this.a,v=d+f,u=e;u<x;++u){t=w.$1(u)
A.f5(d,v,J.c2(t),null,null)
s=A.af(t)
r=new A.ed(t,d,v,s.j("ed<1>"))
r.jt(t,d,v,s.c)
if(r.A(0,!0))return!1}return!0},
$S:1192}
B.bC1.prototype={
$1(d){var x,w,v,u,t,s,r=this,q=r.b,p=Math.min(d.b,q),o=d.a
for(x=r.c,w=r.a;!J.yg(x.$1(w.a),!1);)++w.a
v=w.a
for(w=r.d,q-=p,u=0;!w.$4(u,v,p,o);)if(u<q)++u
else{t=v+1
v=t
u=0}for(q=v+o,w=u+p,s=v;s<q;++s)J.c_b(x.$1(s),u,w,!0)
return new A.i(u,v,w,q)},
$S:1193}
B.b27.prototype={
$2(d,e){return Math.max(d,e.d)},
$S:1194}
B.b29.prototype={
$1(d){return d.d>this.a},
$S:155}
B.b28.prototype={
$1(d){return d.b<this.a},
$S:155}
B.aXI.prototype={
$2(d,e){var x=this,w=null,v=x.b?C.t:C.eS,u=x.a,t=B.bVY(u.c),s=A.cw(C.l.v(e?0.5:0.09),1)
return A.eg(A.bl(new B.aXH(u,x.c,e,x.d,x.e,x.f,x.r,x.w)),C.bX,w,w,C.P,new A.aq(w,w,w,C.nq,w,t,C.w),v,new A.aq(w,w,s,C.nq,w,w,C.w),w,w,w,w,w)},
$S:27}
B.aXH.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l=n.b,k=n.a,j=k.c,i=e.b,h=e.d
l=A.bc(m,new B.ap7(n.c,new A.q_(j,new A.z(i,Math.max(0,h-l-n.d)),0.06,m),m),m,m,m,m,l,m)
h=A.e4(0,D.a8g,m,0,0,h*0.4)
x=n.f
w=x.x
v=y.p
u=A.bc(m,A.ar(A.a([A.b3(k.e?new A.bf(C.T,m,m,new B.aoP(k.d,m),m):C.a5,1),A.w(n.e,m,m,m,m,m,w.e7(D.a0H,13),m,m,m,m)],v),C.r,C.f,C.i,8,m),m,m,12,12,9,m)
k=k.d
t=k?22:14
s=k?22:14
r=k?20:12
q=j.d
if(k){k=A.N(d,C.Z,y.w).w
w=A.w(q,m,m,m,m,m,w.e7(C.a8,15),m,m,m,m)
x=x.e
x.toString
k=A.S(A.a([w,new A.jM(A.w(j.Q,m,3,C.aV,m,m,x.r8(C.b.q(k.a.a*0.025,25,32),1.1,-0.3),m,m,m,m),m)],v),C.q,m,C.f,C.i,5,C.k)}else{p=A.A(d).ok
o=p.f.dw(17,1.15)
k=A.w(q,m,m,m,m,m,o.bQ(A.mE(d,q,o,i-28)),m,m,m,m)
j=p.z
j.toString
k=A.S(A.a([k,A.w(n.r,m,2,C.aV,m,m,j.b5i(C.bl,13,n.w?C.bZ:m,1.3),m,m,m,m)],v),C.q,m,C.f,C.i,3,C.k)}return A.aC(C.E,A.a([l,h,u,A.bc(r,k,m,m,t,s,m,m)],v),C.p,C.a1,m)},
$S:121}
B.bq6.prototype={
$2(d,e){var x=null,w=!this.a.c?x:A.cH(new A.ao(D.aq5,new B.bq5(d,this.b,e),y.bw)),v=w==null,u=v?6:9,t=A.aL(10),s=A.a([D.aTB],y.p)
if(!v)s.push(A.w(w,x,1,x,x,x,this.b,x,x,x,x))
return A.cg(x,A.ar(s,C.r,C.f,C.I,5,x),C.v,x,new A.aq(C.n,x,x,t,x,x,C.w),x,x,x,x,new A.M(6,2,u,2),x,x,x)},
$S:1195}
B.bq5.prototype={
$1(d){return C.b.bR(A.De(this.a,d,this.b,null,null,1/0,null).a)+35<=this.c.b},
$S:37}
B.brc.prototype={
$3(d,e,f){return A.fX(A.Tk(C.Q,f,1+0.07*e),new A.c(5*e,0))},
$S:419}
B.ayh.prototype={
$4$above$below(d,e,f,g){var x,w,v,u,t,s=this,r=s.a
r.a=Math.max(r.a+f,C.c.bw(s.c,C.b5)+20)
x=s.e
w=s.d.$2(d,x)
v=s.b
u=s.f
t=r.a
v.b.push(new A.Y_(new A.i(u,t,u+x,t+w),d))
v.c.push(new A.J_(e,r.a))
r.a=r.a+Math.max(g,w+30)},
$S:z+6}
B.ayi.prototype={
$1(d){return d.d===this.a.a},
$S:225}
B.ayk.prototype={
$1(d){var x,w,v,u=this,t=u.d,s=u.a.b,r=u.b,q=u.c
for(;;){if(!(r.length!==0&&C.c.ga6(r).a<=d))break
x=C.c.n7(r,0)
w=C.c.gX(s).b instanceof B.xi?0:180
v=t?96:66
q.$4$above$below(new B.zL(x),x.a,w,v)}},
$S:7}
B.ayj.prototype={
$1(d){return d.b>this.a},
$S:1197}
B.b5x.prototype={
$1(d){var x,w,v,u,t,s=this.a
if(s.c==null)return
x=s.r
x===$&&A.b()
x=x.b
w=x.length
v=0
for(;v<x.length;x.length===w||(0,A.p)(x),++v){u=x[v]
t=u.b
if(t instanceof B.pv&&t.a.a===s.a.f)s.a4a(u.a)}},
$S:2}
B.b5F.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=A.R(1/0,e.a,e.b),g=A.R(1/0,e.c,e.d),f=A.am(d,C.x)
f=f==null?i:f.gai()
x=Math.max(1,(f==null?C.u:f).a1(10)/10)
f=y.w
w=A.nT(A.N(d,C.Z,f).w.a)
v=h/x<600
u=A.N(d,C.af,f).w.r.d
t=this.a
t.w=u+(v?60*Math.min(x,1.5):0)
s=A.A(d)
r=A.am(d,C.x)
r=r==null?i:r.gai()
if(r==null)r=C.u
q=new B.ark(d,s.ok,r,A.N(d,C.Z,f).w.a.a)
r=t.a
s=r.d
r=r.e
p=v?w:w+186*x+10
o=t.r=B.c0M(s,r,h,w,h<600,p,q.gb1())
$.a9.ok$.push(new B.b5D(t))
n=new B.b4c(o)
p=t.d
f=A.br(i,i,i,new B.aqZ(o,new B.b5E(t),A.N(d,C.Z,f).w.a.gmZ(),p),C.M)
r=t.a.c
s=t.aMO(o,n,q)
m=o.d
m===$&&A.b()
l=n.gjC()
k=o.c
j=y.p
j=A.a([new A.cB(f,i),new A.ii(A.Eb(p,i,i,!1,A.a([new A.hJ(r,i),s,new A.hJ(new A.a8(i,u+Math.max(m-l,k[k.length-2].b+g/2-l),i,i),i)],j)),i)],j)
f=t.f
if(v)j.push(A.bc(u+10,new A.bf(C.al,i,i,new B.VY(f,!0,i),i),i,i,w,w,i,i))
else j.push(A.bc(i,new B.VY(f,!1,i),i,i,i,w,g-u-176*x,i))
return A.aC(C.E,j,C.p,C.aj,i)},
$S:121}
B.b5D.prototype={
$1(d){return this.a.a5Q()},
$S:2}
B.b5E.prototype={
$0(){var x=this.a,w=x.gQC()
x=x.d.gbd().at
x.toString
return w-x},
$S:40}
B.b5C.prototype={
$1(d){var x=C.c.hJ(this.a.b,new B.b5A(d))
return x<0?null:x},
$S:370}
B.b5A.prototype={
$1(d){return B.bQr(d.b).k(0,this.a)},
$S:z+0}
B.b5B.prototype={
$2(d,e){return this.a.aMN(this.b.b[e],e,this.c)},
$S:161}
B.b5z.prototype={
$1(d){if(d)this.b.a4a(this.a.a)},
$S:4}
B.b5y.prototype={
$0(){return this.b.a.rH(this.a.a)},
$S:0}
B.b0I.prototype={
$2(d,e){return new A.W(C.fq,A.bl(new B.b0H(this.a,this.b,e)),null)},
$S:63}
B.b0H.prototype={
$2(d,e){var x=null,w=this.c?1.08:1,v=A.N(d,C.z,y.w).w.ax?C.t:C.cn,u=this.a,t=u.b,s=this.b.d
return A.S(A.a([A.yo(C.Q,new A.q_(t,u.a,0.05,x),C.h3,v,w),C.b9,A.fw(s.anr(t,e.b),x,x,x,x,x,C.ar,x,x),A.fw(s.ak6(u.b),x,x,x,x,x,x,x,x)],y.p),C.r,x,C.f,C.i,0,C.k)},
$S:69}
B.b4d.prototype={
$2(d,e){return Math.max(d,e.a.d)},
$S:z+7}
B.b4g.prototype={
$1(d){return d.a.d>this.a},
$S:z+0}
B.b4h.prototype={
$1(d){return d.b instanceof B.pv},
$S:z+0}
B.b4f.prototype={
$1(d){return d.a.b<this.a},
$S:z+0}
B.b4e.prototype={
$1(d){return d.b instanceof B.pv},
$S:z+0}
B.baL.prototype={
$3(d,e,f){var x=null,w=A.Ef(e).c,v=this.a,u=this.b,t=this.c
return v.d?new A.jM(new A.W(C.ty,A.dE(C.Q,A.ar(A.a([A.w(A.cb(C.b.J(e))+" m",x,x,x,x,x,u,x,x,x,x),A.w(w,x,x,x,x,x,t,x,x,x,x)],y.p),C.fk,C.f,C.i,10,C.aE),C.aD),x),x):v.aLO(d,e,w,u,t)},
$S:285}
B.aDi.prototype={
$2(d,e){var x,w,v,u=this.a,t=u.aFp(d,e.b),s=y.p,r=A.a([],s)
for(x=u.e,w=0;w<3;++w){v=D.apL[w]
r.push(new B.aqe(v,x.A(0,v),new B.aDh(u,v),null))}return A.S(A.a([t,D.aCC,A.cf(C.L,r,C.aP,C.U,null,C.L,0,4)],s),C.A,null,C.f,C.I,0,C.k)},
$S:69}
B.aDh.prototype={
$0(){return this.a.r.$1(this.b)},
$S:0}
B.aDe.prototype={
$1(d){return d+1},
$S:44}
B.aDf.prototype={
$0(){return 1},
$S:51}
B.aDg.prototype={
$0(){return this.a.f.$1(this.b)},
$S:0}
B.b9_.prototype={
$2(d,e){var x,w,v,u,t,s=null,r=this.a,q=r.r,p=q?D.aaS:D.ab0,o=r.f
if(o)x=C.H.v(0.15)
else x=C.l.v(e?0.08:0)
w=A.aL(14)
q=q?8:12
v=A.a([],y.p)
u=r.d
t=this.b
if(u!=null)v.push(new A.q_(u,t,0,s))
else v.push(A.tW(s,s,t))
t=this.c
v.push(A.b3(A.w(r.c.c,s,s,s,s,s,t,s,s,s,s),1))
v.push(A.w(""+r.e,s,s,s,s,s,t.y7(o?C.H:C.ax,C.bm),s,s,s,s))
return A.cg(s,A.ar(v,C.r,C.f,C.i,q,s),C.v,D.TM,new A.aq(x,s,s,w,s,s,C.w),s,s,s,s,p,s,s,s)},
$S:62}
B.btf.prototype={
$2(d,e){var x=null,w=C.l.v(e?0.08:0),v=A.aL(14),u=this.a,t=u.d,s=t?C.H:x,r=A.aL(5),q=A.cw(t?C.H:C.ax,1.5)
t=t?D.adx:x
return A.cg(x,A.ar(A.a([A.cg(x,t,C.v,x,new A.aq(s,x,q,r,x,x,C.w),x,16,x,x,x,x,x,16),new A.ce(1,C.ak,A.w(u.c.c,x,x,x,x,x,A.A(d).ok.x.bQ(13.5),x,x,x,x),x)],y.p),C.r,C.f,C.I,10,x),C.v,C.db,new A.aq(w,x,x,v,x,x,C.w),x,x,x,x,C.i3,x,x,x)},
$S:62}
B.bfv.prototype={
$1(d){var x=this.a
if(x.c!=null)x.wV(!1)},
$S:2}
B.bfu.prototype={
$1(d){if(!d)this.a.wV(!1)},
$S:4}
B.bft.prototype={
$1(d){return this.a.wV(!1)},
$S:43}
B.bfs.prototype={
$2(d,e){var x,w,v,u=null,t=e.a
t=A.eS(e.b,new A.i(0,0,0+t.a,0+t.b))
x=this.a
w=x.a
v=w.c
w=w.e
return new A.j5(new B.btF(t,this.b,this.c,u),A.SQ(new B.a58(v,w.b,w.c,x.gaNe(),x.gaFX(),u),!1,u,!0,x.d,u,u,u,u,u),u)},
$S:1199}
B.bfr.prototype={
$2(d,e){var x,w=this,v=null,u=A.bQ(e?704643071:352321535),t=A.aL(22),s=A.cw(C.bk,1),r=w.b,q=A.a([new A.ce(1,C.ak,A.w(w.a.a.e.b.c,v,1,C.aV,v,v,r,v,v,v,v),v)],y.p),p=w.c
if(p>0){x=A.aL(10)
q.push(A.cg(v,A.w(""+p,v,v,v,v,v,r.Xi(C.F,12,C.cw,1.6666666666666667),C.ar,v,v,v),C.v,D.Tx,new A.aq(C.H,v,v,x,v,v,C.w),v,v,v,v,D.aaT,v,v,v))}r=w.d?0.5:0
q.push(A.bEf(D.adF,A.N(d,C.z,y.w).w.ax?C.t:C.aa,r))
return A.cg(v,A.ar(q,C.r,C.f,C.I,8,v),C.v,C.db,new A.aq(u,v,s,t,v,v,C.w),v,v,v,v,D.aaj,v,v,v)},
$S:62}
B.bfE.prototype={
$0(){return this.a.Q=null},
$S:0}
B.bfB.prototype={
$1(d){var x=this.a
if(x.c!=null)x.aG9()},
$S:2}
B.bfD.prototype={
$1(d){return d.a===this.a},
$S:49}
B.bfG.prototype={
$1(d){var x=this.b.a
x.toString
return x.Ek(this.a.a.ajx(d))},
$S:378}
B.bfC.prototype={
$2(d,e){var x,w=null,v=this.a,u=A.a([new A.hJ(this.b,w)],y.p),t=this.c
if(t.length===0)u.push(new A.hJ(new B.aiJ(v.gaBo(),w),w))
else{x=A.nT(A.N(d,C.Z,y.w).w.a)
u.push(new A.oS(new A.M(x,0,x,0),v.azG(t,e.b),w))}u.push(new A.hJ(new A.a8(w,24+A.N(d,C.af,y.w).w.r.d,w,w),w))
return new A.ii(A.Eb(v.f,w,w,!1,u),w)},
$S:351}
B.bfx.prototype={
$1(d){return d.a===A.cH(this.a)},
$S:49}
B.bfy.prototype={
$1(d){return d.a!==A.cH(this.a)},
$S:49}
B.bfA.prototype={
$1(d){var x=C.c.hJ(this.a,new B.bfw(d))
return x<0?null:x},
$S:370}
B.bfw.prototype={
$1(d){return new A.au(d.a,y.W).k(0,this.a)},
$S:49}
B.bfz.prototype={
$2(d,e){var x=this,w=x.c,v=w[e],u=C.c.A(x.d,v.a),t=x.a
w=t.b.ae(w[e].a)
return x.b.b_f(v,e,u,t.a,w)},
$S:161}
B.bfF.prototype={
$0(){return this.a.aay(this.b)},
$S:0}
B.bgQ.prototype={
$2(d,e){var x=null,w=this.a.x
w.toString
return A.cx(new A.W(C.eU,A.w("Quitar filtros",x,x,x,x,x,w.b5g(C.H,e?C.eF:x,C.H,15),x,x,x,x),x),1,1)},
$S:113}
B.bgp.prototype={
$0(){return this.a.ab4(this.b)},
$S:0}
B.bgq.prototype={
$0(){return this.a.ab4(this.b)},
$S:0}
B.bgr.prototype={
$0(){var x=this.a,w=x.d
if(w!=null)w.i()
x.d=this.b},
$S:0}
B.aMx.prototype={
$2(d,e){return this.a.aAS(d,e.b)},
$S:33}
B.aMw.prototype={
$2(d,e){var x=this.a,w=x.d[d]
return new B.IA(w,e,this.b<600,x.e.$1(w.a),new B.aMv(x,d),null)},
$S:z+12}
B.aMv.prototype={
$0(){var x=this.a
return x.f.$1(x.d[this.b])},
$S:0}
B.bgD.prototype={
$2(d,e){var x=this,w=null,v=x.b,u=x.a,t=u.e,s=t?10:14,r=u.c,q=B.bVY(r),p=A.aL(24),o=A.cw(C.l.v(e?0.5:0.09),1),n=x.c,m=x.d
t=t?C.b.q(m*0.22,120,190):C.b.q(m*0.32,180,280)
return A.cg(w,A.S(A.a([new A.q_(r,new A.z(n,t),0.04,w),C.bh,new A.jM(new A.eP(new B.bgC(u,x.e,n),w),w),C.bz,A.w(r.Q,w,w,w,w,w,x.f.z.e7(C.cb,15),w,w,w,w),C.Qp,C.cf,new B.ahZ(e,w)],y.p),C.q,w,C.f,C.i,0,C.k),C.v,w,new A.aq(w,w,o,p,w,q,C.w),w,w,w,w,new A.M(v,s,v,v),w,w,w)},
$S:62}
B.bgC.prototype={
$1(d){var x=null,w=this.a.c.d,v=this.b
return A.w(w,x,x,x,x,x,v.bQ(A.mE(d,w,v,this.c)),x,x,x,x)},
$S:1201}
B.bjL.prototype={
$1(d){var x=this.a
if(x.c!=null)x.R(new B.bjK(x,this.b))},
$S:2}
B.bjK.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.bjJ.prototype={
$4(d,e,f,g){var x=f==null
if(!x)this.a.acn(!0)
x=x?0:1
return A.h0(e,C.P,A.N(d,C.z,y.w).w.ax?C.t:C.cn,null,x)},
$S:342}
B.bjI.prototype={
$3(d,e,f){this.a.acn(!1)
return C.a5},
$S:68}
B.bBM.prototype={
$2(d,e){return C.b.ba(d.b,e.b)},
$S:1203}
B.aWJ.prototype={
$2(d,e){var x,w,v,u=A.am(d,C.x)
u=u==null?null:u.gai()
x=this.b
w=this.c
v=y.p
return e.b-this.a.f-18<200*Math.max(1,(u==null?C.u:u).a1(10)/10)?A.S(A.a([x,w],v),C.q,null,C.f,C.i,18,C.k):A.ar(A.a([x,A.b3(w,1)],v),C.r,C.f,C.i,18,null)},
$S:95}
B.aWI.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p=A.a([],y.p)
for(x=this.b.e,w=A.d4(x,0,A.eY(3,"count",y.S),A.af(x).c),v=w.$ti,w=new A.b6(w,w.gI(0),v.j("b6<aA.E>")),u=this.c,t=e.b,s=this.a,v=v.j("aA.E");w.p();){r=w.d
if(r==null)r=v.a(r)
q=r.b
p.push(new A.Bu(q,"Ver en el atlas: "+q,new B.aWH(s,r),!1,!1,u.bQ(A.mE(d,q,u,t)),null))}if(x.length>3)p.push(new B.BQ("\u2026",u,null))
return A.cf(C.L,p,C.bp,C.U,null,C.L,0,18)},
$S:146}
B.aWH.prototype={
$0(){return this.a.a.$1(this.b.a)},
$S:0}
B.aWG.prototype={
$1(d){return d.b},
$S:1204}
B.aWN.prototype={
$2(d,e){var x=this.a
return x.aY_(this.b,x.c[d],e)},
$S:322}
B.aWM.prototype={
$0(){return this.a.d.$1(this.b)},
$S:0}
B.aWL.prototype={
$2(d,e){var x=null,w=C.l.v(e?0.13:0.05),v=A.aL(14),u=this.a
return A.cg(x,A.S(A.a([new A.a8(x,54,A.cx(new A.GL(u,new A.z((this.b-20)*0.88,48),x),x,x),x),A.w(u.d,x,x,x,x,x,A.A(d).ok.x.dw(13,1.25),x,x,x,x)],y.p),C.A,x,C.f,C.i,6,C.k),C.v,x,new A.aq(w,x,x,v,x,x,C.w),x,x,x,x,D.a9N,x,x,x)},
$S:62}
B.aWO.prototype={
$0(){var x=A.eA(this.a.a,0,null)
if(x.ghw()==="https")b.G.window.open(x.m(0),"_blank","noopener,noreferrer")
return null},
$S:0}
B.bpy.prototype={
$1(d){return d.a===this.a},
$S:49}
B.bps.prototype={
$1(d){return Math.abs(Math.log(d.y/this.a.y))},
$S:133}
B.bpx.prototype={
$0(){var x=this.a
return x.e=C.b.q(this.b,0,x.a.d.length-1)},
$S:0}
B.bpB.prototype={
$0(){},
$S:0}
B.bpz.prototype={
$1(d){var x,w,v,u={}
u.a=null
x=this.a.y
x.toString
w=B.aOo(x,d).gb2y()
v=w.a
u.a=v
return A.a6E(w.b-v+1,new B.bpA(u),y.S)},
$S:1205}
B.bpA.prototype={
$1(d){return this.a.a+d},
$S:44}
B.bpF.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=y.w,m=A.nT(A.N(d,C.Z,n).w.a),l=e.b,k=e.d-A.N(d,C.af,n).w.r.d,j=A.am(d,C.x)
j=j==null?o:j.gai()
x=(j==null?C.u:j).a1(10)/10
w=l<600?C.b.q(k-185-180*x,180,420):C.b.q(k-120-110*x,230,560)
v=l-2*m
u=new A.z(v,w)
l=A.am(d,C.x)
l=l==null?o:l.gai()
t=15+19*((l==null?C.u:l).a1(10)/10)
l=this.a
j=l.y
if(J.k(j==null?o:j.b,u)){j=l.y
j=(j==null?o:j.c)!==t}else j=!0
if(j){j=l.a.d
s=new B.aX7(j,u,t,A.a([],y.e),A.a([],y.n))
s.axH(j,u,t)
l.y=s}l.z=l.abc()
n=A.N(d,C.af,n).w
j=l.a.c
s=A.wq(l.gaYD())
r=y.p
q=A.a([l.aYJ()],r)
if(l.a.d.length>1)C.c.E(q,A.a([C.bU,l.aYA()],r))
q.push(C.dT)
p=A.am(d,C.x)
p=p==null?o:p.gai()
q.push(l.aYK(v>=560*((p==null?C.u:p).a1(10)/10)))
return new A.ii(A.ds(A.S(A.a([j,A.f3(A.cX(!1,o,new A.W(new A.M(m,0,m,0),A.S(q,C.A,o,C.f,C.i,0,C.k),o),o,o,o,l.x,!1,o,o,o,l.gaYB(),o,o),o,s)],r),C.A,o,C.f,C.i,0,C.k),C.p,o,C.a0,o,new A.M(0,0,0,16+n.r.d),o,o,!1,C.a_),o)},
$S:351}
B.bpD.prototype={
$1(d){var x=this.a,w=x.e,v=d.e
v.toString
return x.xs(w-v/90)},
$S:8}
B.bpC.prototype={
$1(d){var x=this.a
return x.xs(C.b.h2(x.e))},
$S:23}
B.bpt.prototype={
$0(){var x=this.a
return x.xs(C.b.h2(x.e)-1)},
$S:0}
B.bpu.prototype={
$1(d){return this.a.xs(C.b.h2(d))},
$S:7}
B.bpv.prototype={
$1(d){var x=this.a.a.d[C.b.J(d)],w=x.y
w=A.r2(w)==null?"menos de 0,1 mm":A.bIu(w)
return x.d+", "+w},
$S:22}
B.bpw.prototype={
$0(){var x=this.a
return x.xs(C.b.h2(x.e)+1)},
$S:0}
B.bpE.prototype={
$0(){return this.a.a.rH(this.b)},
$S:0}
B.bqJ.prototype={
$2(d,e){var x=null,w=A.bQ(e&&!this.a.e?788529151:352321535),v=this.a
return A.jg(new A.b4(new A.aq(w,x,x,x,x,x,C.br),C.V,A.cx(new A.AR(v.d,new A.e5(C.dA,C.n.v(v.e?0.4:1),20,1.5,0,x),x),x,x),x),44)},
$S:60}
B.bpq.prototype={
$0(){var x,w,v=this,u=v.c,t=v.d,s=v.e,r=0+(u+t+26),q=new A.i(0,0,r,0+s),p=v.f
$.o()
p.dC(q,A.n())
x=A.n()
w=v.r
x.saf(D.DI.ew(new A.i(0,0,0+w.a,0+w.b)))
p.b9(q,x)
x=A.n()
x.a=C.fV
x.saf(A.bu(C.j,new A.c(r,0),D.amU,F.uX,C.m,null))
p.b9(q,x)
p.a.restore()
x=v.a
t=u+t/2
x.a.eW(p,new A.c(t,s),v.w)
v.b.aYo(p,B.c6C(x.a),t,v.x)},
$S:0}
B.bC9.prototype={
$1(d){return d.y>=1.7},
$S:49}
B.aX8.prototype={
$1(d){var x,w,v,u,t,s,r,q
for(x=this.a,w=x.gaZo(),v=w.length,u=0,t=0;t<w.length;w.length===v||(0,A.p)(w),++t){s=w[t]
if(s.Fy(d)){r=s.c
r===$&&A.b()
u=Math.max(u,r)}}q=x.a[d]
return C.h.q(C.b.bR(512*q.y/B.c9i(q).gmZ()*u/64)*64,64,512)},
$S:47}
B.bqp.prototype={
$1(d){var x=this.a
if(x.c!=null)x.e.bs()},
$S:2}
B.bqo.prototype={
$2(d,e){return this.a.aZ5(d,new A.z(A.R(1/0,e.a,e.b),A.R(1/0,e.c,e.d)))},
$S:33}
B.bqm.prototype={
$2(d,e){var x=null,w=e?D.XV:C.nP
return new A.b4(new A.aq(w,x,A.cw(C.l5,1),x,x,x,C.br),C.V,D.Wd,x)},
$S:67}
B.bqh.prototype={
$2(d,e){var x,w=null,v=this.b.e
v.toString
x=v.dw(C.b.q(this.c.a*0.038,30,50),1.1)
v=this.a.a.Q
return A.w(v,w,w,w,w,w,x.bQ(A.mE(d,v,x,e.b)),w,w,w,w)},
$S:82}
B.bqi.prototype={
$0(){return B.bA2(this.a.a,this.b.a.c)},
$S:z+14}
B.bqj.prototype={
$1(d){var x,w,v,u,t,s=null,r=A.a([],y.p),q=this.a.a.r
if(q!=null){x=d.c.length!==0
w=q}else{w=s
x=!1}if(x){x=A.a([],y.X)
for(v=d.c,u=v.length,t=0;t<u;++t)x.push(v[t].b)
r.push(new B.FB(x,w,168,s))}r.push(new A.dp("Celdas con registros",""+d.c.length,s))
r.push(D.b_Q)
return A.S(r,C.r,s,C.f,C.i,0,C.k)},
$S:z+15}
B.bqk.prototype={
$0(){return B.bA3(this.a.a,this.b.a.c)},
$S:z+16}
B.bql.prototype={
$1(d){var x,w,v,u,t=null,s=y.p,r=A.a([new A.dp("Registros hist\xf3ricos",""+d.b,t)],s),q=d.r,p=q.length
if(p!==0){x=A.a([],s)
for(w=0;w<p;++w){v=q[w]
u=v.a
x.push(new A.dp(""+u+"\u2013"+(u+9),""+v.b,t))}r.push(new A.qz("Por d\xe9cada",A.S(x,C.r,t,C.f,C.i,0,C.k),t))}q=d.w
p=q.length
if(p!==0){s=A.a([],s)
for(w=0;w<p;++w){v=q[w]
s.push(new A.dp("Intervalo desde "+A.y(v.a)+" m",""+v.b,t))}r.push(new A.qz("Por profundidad",A.S(s,C.r,t,C.f,C.i,0,C.k),t))}return A.S(r,C.r,t,C.f,C.i,0,C.k)},
$S:z+17}
B.bqL.prototype={
$2(d,e){var x=this.b.at
return A.fX(e,new A.c(0,x!=null?Math.max(0,x-this.a.c):0))},
$S:78}
B.b1W.prototype={
$2(d,e){var x,w=null,v=this.a,u=v.c,t=A.aX(w,w,w,w,w,w,w,w,w,A.bP1(d,!1),u),s=A.am(d,C.x)
s=s==null?w:s.gai()
x=A.dt(w,w,w,w,t,C.ae,C.Y,w,s==null?C.u:s,C.an)
x.cV()
t=x.b.c
x.i()
t=t<=e.b-36?w:"Volver"
return A.mr(u,w,w,!1,w,v.d,t,!0)},
$S:1206};(function aliases(){var x=B.a0q.prototype
x.aw_=x.aq
x.avZ=x.i
x=B.a1a.prototype
x.awX=x.i})();(function installTearOffs(){var x=a._static_2,w=a._instance_0u,v=a._instance_2u,u=a._instance_1u,t=a.installInstanceTearOff,s=a.installStaticTearOff
x(B,"cnh","c0N",4)
var r
w(r=B.V7.prototype,"ghq","cW",1)
w(r,"gaCK","a5Q",1)
v(B.ark.prototype,"gb1","b8L",4)
w(r=B.WL.prototype,"gaNj","aNk",1)
u(r,"gaNe","aNf",8)
u(r,"gaFX","aFY",9)
v(r,"gaNh","aNi",2)
u(r=B.WM.prototype,"gSG","SH",10)
u(r,"gSI","aay",11)
w(r,"gaBo","aBp",1)
u(r=B.ZK.prototype,"gaYH","aYI",13)
v(r,"gaYB","aYC",2)
t(r,"gaYD",0,1,null,["$5$alignment$alignmentPolicy$curve$duration","$1","$2$alignmentPolicy","$4$alignment$curve$duration"],["J8","aYE","aYF","aYG"],5,0,0)
s(B,"cg0",1,null,["$5$alignment$alignmentPolicy$curve$duration","$1","$2$alignmentPolicy","$4$alignment$curve$duration"],["bqn",function(d){var q=null
return B.bqn(d,q,q,q,q)},function(d,e){return B.bqn(d,null,e,null,null)},function(d,e,f,g){return B.bqn(d,e,null,f,g)}],5,0)
v(B.ZO.prototype,"gaZ3","aZ4",2)})();(function inheritance(){var x=a.mixin,w=a.mixinHard,v=a.inherit,u=a.inheritMany
v(B.amh,E.ab5)
v(B.aQv,B.amh)
u(A.a0,[B.ab9,B.aXn,B.aXm,B.wb,B.u2,B.u1,B.kr,B.ayg,B.ark,B.aF3,B.aX7,B.a8c])
v(B.GO,A.iV)
v(B.R_,A.qy)
v(B.Sh,A.qL)
v(B.nm,A.xr)
u(A.rJ,[B.aXF,B.aXG,B.bA5,B.b27,B.aXI,B.aXH,B.bq6,B.b5F,B.b5B,B.b0I,B.b0H,B.b4d,B.aDi,B.b9_,B.btf,B.bfs,B.bfr,B.bfC,B.bfz,B.bgQ,B.aMx,B.aMw,B.bgD,B.bBM,B.aWJ,B.aWI,B.aWN,B.aWL,B.bpF,B.bqJ,B.bqo,B.bqm,B.bqh,B.bqL,B.b1W])
u(A.l2,[B.bA4,B.bC2,B.bC0,B.bC1,B.b29,B.b28,B.bq5,B.brc,B.ayh,B.ayi,B.ayk,B.ayj,B.b5x,B.b5D,B.b5C,B.b5A,B.b5z,B.b4g,B.b4h,B.b4f,B.b4e,B.baL,B.aDe,B.bfv,B.bfu,B.bft,B.bfB,B.bfD,B.bfG,B.bfx,B.bfy,B.bfA,B.bfw,B.bgC,B.bjL,B.bjJ,B.bjI,B.aWG,B.bpy,B.bps,B.bpz,B.bpA,B.bpD,B.bpC,B.bpu,B.bpv,B.bC9,B.aX8,B.bqp,B.bqj,B.bql])
u(B.aXm,[B.avs,B.b4b])
u(B.aXn,[B.b26,B.b4c])
u(A.v,[B.abj,B.aoP,B.ap7,B.arp,B.ai3,B.ad4,B.VY,B.a58,B.aga,B.aqe,B.aiJ,B.a7w,B.IA,B.ahZ,B.Wa,B.BQ,B.aaN,B.aaP,B.aaQ,B.aaO,B.ZZ,B.ap_,B.ady])
u(B.kr,[B.xi,B.zL,B.pv])
u(A.X,[B.Mk,B.OO,B.OR,B.FB,B.Q5,B.S7,B.VL,B.Sp])
u(A.a1,[B.a0q,B.WL,B.WM,B.aik,B.ak_,B.a1a,B.agd,B.ZO])
v(B.V7,B.a0q)
u(A.rI,[B.b5E,B.b5y,B.aDh,B.aDf,B.aDg,B.bfE,B.bfF,B.bgp,B.bgq,B.bgr,B.aMv,B.bjK,B.aWH,B.aWM,B.aWO,B.bpx,B.bpB,B.bpt,B.bpw,B.bpE,B.bpq,B.bqi,B.bqk])
u(A.vp,[B.af5,B.aqZ,B.aon,B.ar2])
v(B.btF,A.aaU)
v(B.ZK,B.a1a)
v(B.bih,A.a5i)
x(B.amh,E.a2A)
w(B.a0q,A.ha)
w(B.a1a,A.dP)})()
A.a_B(b.typeUniverse,JSON.parse('{"GO":{"iV":[],"u0":[],"h2":["Q"],"oo":[],"ep":[]},"R_":{"qy":[],"d0":[],"aK":["Q","iV"],"O":[],"aG":[],"aK.1":"iV","aK.0":"Q"},"Sh":{"qL":[],"aH":[],"e":[]},"abj":{"v":[],"e":[]},"aoP":{"v":[],"e":[]},"ap7":{"v":[],"e":[]},"xi":{"kr":[]},"zL":{"kr":[]},"pv":{"kr":[]},"Mk":{"X":[],"e":[]},"V7":{"a1":["Mk"]},"arp":{"v":[],"e":[]},"ai3":{"v":[],"e":[]},"af5":{"a_":[]},"ad4":{"v":[],"e":[]},"aqZ":{"a_":[]},"VY":{"v":[],"e":[]},"a58":{"v":[],"e":[]},"aga":{"v":[],"e":[]},"aqe":{"v":[],"e":[]},"OO":{"X":[],"e":[]},"WL":{"a1":["OO"]},"OR":{"X":[],"e":[]},"WM":{"a1":["OR"]},"aiJ":{"v":[],"e":[]},"FB":{"X":[],"e":[]},"aik":{"a1":["FB"]},"IA":{"v":[],"e":[]},"a7w":{"v":[],"e":[]},"ahZ":{"v":[],"e":[]},"Q5":{"X":[],"e":[]},"ak_":{"a1":["Q5"]},"Wa":{"v":[],"e":[]},"BQ":{"v":[],"e":[]},"aaN":{"v":[],"e":[]},"aaP":{"v":[],"e":[]},"aaQ":{"v":[],"e":[]},"aaO":{"v":[],"e":[]},"S7":{"X":[],"e":[]},"VL":{"X":[],"e":[]},"ZK":{"a1":["S7"]},"ZZ":{"v":[],"e":[]},"agd":{"a1":["VL"]},"aon":{"a_":[]},"Sp":{"X":[],"e":[]},"ZO":{"a1":["Sp"]},"ap_":{"v":[],"e":[]},"ar2":{"a_":[]},"ady":{"v":[],"e":[]}}'))
var y=(function rtii(){var x=A.ac
return{V:x("cY"),O:x("r<f>"),J:x("r<cY>"),R:x("r<fR>"),H:x("r<qb>"),k:x("r<L<q>>"),I:x("r<wb>"),u:x("r<a8c>"),Q:x("r<+at,item(i,kr)>"),m:x("r<+(dw,d)>"),L:x("r<+(m,m)>"),M:x("r<+depth,y(d,d)>"),v:x("r<+fromM,records(d,h)>"),Y:x("r<+decade,records(h,h)>"),_:x("r<+h,w(h,h)>"),A:x("r<+records,sssPsu(h,d)>"),F:x("r<+records,sstC(h,d)>"),c:x("r<+records,year(h,h)>"),X:x("r<+east,north,south,west(d,d,d,d)>"),T:x("r<i>"),r:x("r<dr>"),B:x("r<wW>"),e:x("r<z>"),cS:x("r<dw>"),s:x("r<m>"),p:x("r<e>"),n:x("r<d>"),t:x("r<h>"),z:x("bj<a1<X>>"),j:x("L<@>"),P:x("bs<m,@>"),f:x("bs<@,@>"),w:x("kA"),E:x("wb"),g:x("iw<u1>"),d:x("iw<u2>"),c8:x("+(dw,d)"),ar:x("+fromM,records(d,h)"),aK:x("+decade,records(h,h)"),al:x("+records,sssPsu(h,d)"),cR:x("+records,sstC(h,d)"),a9:x("+records,year(h,h)"),x:x("Q"),cz:x("d0"),q:x("jP"),l:x("GO"),aO:x("Bb"),D:x("iV"),U:x("dw"),b:x("u1"),Z:x("u2"),a0:x("nm"),N:x("m"),be:x("aO<d>"),bX:x("fJ"),h:x("au<ks>"),aS:x("au<+(kx,ij)>"),o:x("au<+(m,d)>"),W:x("au<m>"),a:x("au<h>"),aJ:x("hg<d>"),G:x("aY<d>"),bw:x("ao<m>"),y:x("q"),i:x("d"),bJ:x("@"),S:x("h"),C:x("ij?"),aL:x("L<@>?"),cM:x("a0?"),K:x("fJ?"),b9:x("~")}})();(function constants(){var x=a.makeConstList
D.Tx=new A.a7(20,1/0,20,1/0)
D.TM=new A.a7(0,1/0,54,1/0)
D.a3b=new A.f(1,0.0392156862745098,0.37254901960784315,0.5254901960784314,C.d)
D.X6=new A.f(1,0.011764705882352941,0.12549019607843137,0.24705882352941178,C.d)
D.atT=x([D.a3b,C.rU,D.X6],y.O)
D.DI=new A.cj(C.a4,C.a9,C.m,D.atT,F.uX,null)
D.U8=new A.aq(null,null,null,C.kT,null,D.DI,C.w)
D.Vt=new B.aQv()
D.aTC=new A.e5(C.hy,C.l,20,1.5,0,null)
D.Wd=new A.hS(C.Q,1,1,D.aTC,null)
D.XV=new A.f(1,0.10588235294117647,0.1450980392156863,0.18823529411764706,C.d)
D.ZR=new A.f(0.9803921568627451,0.0392156862745098,0.06666666666666667,0.11764705882352941,C.d)
D.a0H=new A.f(0.788235294117647,1,1,1,C.d)
D.Ar=new A.f(1,0.8352941176470589,0.9019607843137255,0.9333333333333333,C.d)
D.a3V=new A.f(0.25882352941176473,1,1,1,C.d)
D.amm=new A.cj(C.a4,C.a9,C.m,G.Ey,C.EI,null)
D.TX=new A.aq(null,null,null,null,null,D.amm,C.w)
D.a8g=new A.b4(D.TX,C.V,null,null)
D.WD=new A.f(1,0.01568627450980392,0.08627450980392157,0.22745098039215686,C.d)
D.U7=new A.aq(D.WD,null,null,null,null,null,C.br)
D.a8h=new A.b4(D.U7,C.V,null,null)
D.a9I=new A.M(0,9,0,0)
D.a9N=new A.M(10,8,10,10)
D.a9X=new A.M(14,12,14,12)
D.aaj=new A.M(18,6,14,6)
D.aar=new A.M(20,13,20,13)
D.aaE=new A.M(24,60,24,60)
D.aaS=new A.M(4,6,8,6)
D.aaT=new A.M(5,0,5,0)
D.ab0=new A.M(8,6,12,6)
D.ac2=new A.bW("Estad\xedsticas OBIS no v\xe1lidas",null,null)
D.acw=new A.bW("Malla OBIS sin FeatureCollection v\xe1lida",null,null)
D.adx=new A.ex(C.oD,13,C.F,null,null,null)
D.adF=new A.ex(C.oE,20,C.n,null,null,null)
D.a6g=new A.f(0.8784313725490196,0,0,0,C.d)
D.amU=x([C.W,D.a6g,C.ab],y.O)
D.aVQ=new B.nm("Dan luz",0,"luz")
D.aVP=new B.nm("Amenazadas",1,"amenazada")
D.aVR=new B.nm("De m\xe1s de 4 metros",2,"grande")
D.apL=x([D.aVQ,D.aVP,D.aVR],A.ac("r<nm>"))
D.aq5=x(["M\xedralo por dentro, capa a capa","M\xedralo por dentro"],y.s)
D.a6B=new A.f(0.6666666666666666,0,0,0,C.d)
D.Uc=new A.eO(0,C.ba,D.a6B,G.JY,60)
D.asL=x([D.Uc],A.ac("r<eO>"))
D.auH=x([C.eA,C.f2],A.ac("r<qE>"))
D.aTq=new A.dr(G.A1,C.j,14)
D.av2=x([D.aTq],y.r)
D.amJ=x([0,1],y.t)
D.amL=x([0,2,1],y.t)
D.amM=x([0,2,1,3],y.t)
D.avU=x([D.amJ,D.amL,D.amM],A.ac("r<L<h>>"))
D.aTd=new A.dr(C.F,C.dQ,8)
D.p8=x([D.aTd],y.r)
D.azH={caballito:0,carabela:1,gallina:2,isopodo:3,lophelia:4,maerl:5,magnapinna:6,melena:7,noctiluca:8,pinguino:9,regadera:10,sargazo:11,sifonoforo:12,thalassia:13,umbellula:14,yeti:15}
D.vo=new A.bI(D.azH,[327,236,399,268,360,289,187,375,338,357,165,415,243,381,174,365],A.ac("bI<m,d>"))
D.aCC=new A.W(C.oe,C.jm,null)
D.ate=x([C.nL,C.rF],y.O)
D.amp=new A.cj(C.a4,C.a9,C.m,D.ate,null,null)
D.TS=new A.aq(null,null,null,null,null,D.amp,C.w)
D.a8i=new A.b4(D.TS,C.V,null,null)
D.adY=new A.mZ(!0,D.a8i,null)
D.aEg=new A.fF(0,null,0,0,null,24,D.adY,null)
D.Oe=new A.j(C.dA,0)
D.aIm=new A.j(C.mG,0)
D.aJ_=new A.j(C.dA,1)
D.aRo=new E.a9S(20)
D.aRq=new E.Rj(12,0,0)
D.Pq=new A.d9(C.bC,0,A.ac("d9<h>"))
D.aTz=new A.e5(C.q4,C.F,20,1.5,0,null)
D.aTB=new A.e5(C.q4,C.F,15,1.9,0,null)
D.aV0=new A.z(38,28)
D.aV5=new A.z(52,36)
D.aX6=new A.d1(" \xb7 ",null,null,C.am,null,null,null,null,null,null,null)
D.aZk=new A.P(!0,C.bl,null,null,null,null,null,C.bm,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.b_Q=new A.bS("Son lugares de observaci\xf3n, no una estimaci\xf3n de abundancia.",null,null,null,null,null,null,null,null,null,null,null,null)
D.b2N=new B.af5(null)
D.b32=new B.Wa("D\xf3nde vive",null)
D.b33=new B.Wa("Viven a una profundidad parecida",null)})()};
(a=>{a["1aeQEqb/YPUYaO3H9cdCTh7Retw="]=a.current})($__dart_deferred_initializers__);