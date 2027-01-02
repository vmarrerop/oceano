((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,G,F,A={ab7:function ab7(d,e){this.d=d
this.a=e},amD:function amD(d,e,f,g){var _=this
_.yt$=d
_.po$=e
_.G$=f
_.b=_.dy=null
_.c=0
_.y=_.d=null
_.z=!0
_.Q=null
_.as=!1
_.at=null
_.ay=$
_.ch=g
_.CW=!1
_.cx=$
_.cy=!0
_.db=!1
_.dx=$},arT:function arT(){},arU:function arU(){},arV:function arV(){},
byn(d,e){var x=0,w=B.F(y.y),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$byn=B.G(function(f,g){if(f===1)return B.C(g,w)
for(;;)switch(x){case 0:l=C.e.bo(e)
k=new B.j(l.toLowerCase(),C.h.q(250,1,2000))
j=$.bQM.h(0,k)
if(j!=null){v=j
x=1
break}if(l.length===0)B.X(B.iH(e,"interval","No puede estar vac\xedo"))
i=C.aN
h=C.an
x=3
return B.t(B.ep(d,B.hg("https","paleobiodb.org","/data1.2/occs/list.json",B.aS(["interval",l,"envtype","marine","show","paleoloc,phylo,coords,loc","vocab","pbdb","limit",""+C.h.q(250,1,2000)],y.N,y.cp)),C.bo,4194304,C.nT),$async$byn)
case 3:u=i.dP(h.dA(g.a),null)
t=y.d1
if(!t.b(u)||!y.j.b(u.h(0,"records")))throw B.u(D.abk)
s=y.j.a(u.h(0,"records"))
r=B.a([],y.h0)
for(q=J.a2(s),p=0;q.p();){o=q.gC()
if(!t.b(o)){++p
continue}n=A.c9r(o,l)
if(n==null){++p
continue}r.push(n)}t=Date.now()
t=new B.bn(t,0,!1).ci()
m=new A.tq(l,B.j8(r,y.e2),t)
$.bQM.u(0,k,m)
v=m
x=1
break
case 1:return B.D(v,w)}})
return B.E($async$byn,w)},
cc5(d){var x,w,v,u,t,s,r,q,p,o,n,m=B.ed(d.c,!1),l=y.N,k=B.a([C.c.ey(D.anx,B.lK(),l).aC(0,",")],y.s)
for(x=d.b,w=x.length,v=0;v<w;++v){u=x[v]
t=u.f
s=u.r
r=t==null
if(!r&&s!=null)r=(t+s)/2
else r=r?s:t
q=u.w
p=u.x
o=p==null
n=o?null:p.a
p=o?null:p.b
k.push(C.c.ey([u.a,u.b,u.c,u.z,u.Q,u.as,u.at,u.ax,u.d,t,s,r,q.a,q.b,n,p,u.y,u.ay,m,"Paleobiology Database (PBDB), CC BY 4.0"],B.lK(),l).aC(0,","))}return C.c.aC(k,"\n")},
c9r(d,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=d.h(0,"paleolat"),e=B.CK(f==null?d.h(0,"pla"):f)
f=d.h(0,"paleolng")
x=B.CK(f==null?d.h(0,"pln"):f)
if(e==null||x==null||e<-90||e>90||x<-180||x>360)return null
f=d.h(0,"accepted_name")
if(f==null)f=d.h(0,"tna")
if(f==null)f=d.h(0,"identified_name")
w=B.ec(f==null?d.h(0,"idn"):f)
if(w==null||C.e.bo(w).length===0)return null
f=d.h(0,"occurrence_no")
if(f==null)f=d.h(0,"oid")
v=C.e.bo(B.x(f==null?"":f))
f=d.h(0,"accepted_rank")
u=A.c9M(f==null?d.h(0,"rnk"):f)
f=d.h(0,"early_interval")
t=B.uL(f==null?d.h(0,"oei"):f)
if(t==null)t=a0
f=d.h(0,"max_ma")
s=B.bx8(B.CK(f==null?d.h(0,"eag"):f))
f=d.h(0,"min_ma")
r=B.bx8(B.CK(f==null?d.h(0,"lag"):f))
q=B.CK(d.h(0,"lat"))
p=B.CK(d.h(0,"lng"))
o=q!=null&&p!=null&&q>=-90&&q<=90&&p>=-180&&p<=360?new B.a6(q,A.bSs(p)):null
f=B.CP(w)
n=d.h(0,"late_interval")
B.uL(n==null?d.h(0,"oli"):n)
n=A.bSs(x)
m=d.h(0,"cc")
m=B.uL(m==null?d.h(0,"cc2"):m)
l=d.h(0,"phylum")
l=B.uL(l==null?d.h(0,"phl"):l)
k=d.h(0,"class")
k=B.uL(k==null?d.h(0,"cll"):k)
j=d.h(0,"order")
j=B.uL(j==null?d.h(0,"odl"):j)
i=d.h(0,"family")
i=B.uL(i==null?d.h(0,"fml"):i)
h=d.h(0,"genus")
h=B.uL(h==null?d.h(0,"gnl"):h)
g=d.h(0,"paleomodel")
return new A.Np(v,f,u,t,s,r,new B.a6(e,n),o,m,l,k,j,i,h,B.uL(g==null?d.h(0,"pm1"):g))},
c9M(d){var x,w
if(typeof d=="string"&&C.e.bo(d).length!==0)return C.e.bo(B.CP(d))
x=B.CJ(d)
A:{if(3===x){w="species"
break A}if(5===x){w="genus"
break A}if(9===x){w="family"
break A}if(13===x){w="order"
break A}if(17===x){w="class"
break A}if(20===x){w="phylum"
break A}w=""
break A}return w},
bSs(d){return d>=-180&&d<180?d:C.b.F(d+180,360)-180},
Np:function Np(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.f=h
_.r=i
_.w=j
_.x=k
_.y=l
_.z=m
_.Q=n
_.as=o
_.at=p
_.ax=q
_.ay=r},
tq:function tq(d,e,f){this.a=d
this.b=e
this.c=f},
asS(d,e,f){var x,w,v
if(d.fx){x=A.JY(e)
w=new B.y(x.d-x.b,x.c-x.a)}else{x=A.JY(e)
w=new B.y(x.c-x.a,x.d-x.b)}v=w.b/w.a
return v>1?new B.y(f/v,f):new B.y(f,f*v)},
JY(d){var x,w,v=new B.i(0,0,0+d.a,0+d.b),u=$.bYj()
B.Ew(d)
x=u.a.get(d)
if(x==null){w=B.at5(d.gfK().gbq().a.getBounds()).eq(v)
A:{x=w.gag(0)
if(!x){x=w
break A}x=v
break A}u.u(0,d,x)
u=x}else u=x
return u},
c5d(d){var x
$.bF4=!1
if($.U0.a===0)return
x=$.U0.ga6(0)
$.U0.O(0,x)
x.azG()
if($.U0.a!==0)A.bOM()},
bOM(){if($.bF4)return
$.bF4=!0
var x=$.a8
x.ok$.push(A.cay())
x.yl()},
c9g(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l=A.JY(e)
if(d.fx){x=A.JY(e)
x=new B.y(x.d-x.b,x.c-x.a)}else{x=A.JY(e)
x=new B.y(x.c-x.a,x.d-x.b)}w=x.a4(0,f)
v=C.b.bR(w.a)+4
u=C.b.bR(w.b)+4
t=new B.i(0,0,v,u)
$.n()
s=new B.hi()
r=B.js(s,t)
x=new A.bwf(r,f,d,l,e)
q=new A.bwe(r,t,x)
x.$1(C.L)
x=B.m()
x.a=C.kK
p=d.db
x.saf(B.bs(C.j,new B.c(0,u),B.a([p,p,d.dx],y.W),C.hb,C.o,null))
r.b7(t,x)
o=d.fr
if(o!=null){x=d.dy
if(x==null)x=D.a1E
A.c9j(r,new B.y(v,u),o,x)}x=C.l.A(0.42)
p=Math.max(2,u*0.035)
q.$3$blur$shift(x,Math.max(3,u*0.06),p)
q.$3$blur$shift(D.WS.A(0.55),u*0.16,-u*0.05)
q.$1(C.l.A(0.74))
n=s.hq()
m=n.pN(C.h.dn(v),C.h.dn(u))
n.i()
return m},
c9j(a1,a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=a2.a,e=a2.b,d=$.n(),a0=B.m()
a0.r=a4.gl()
a0.a=C.kK
switch(a3.a){case 0:x=f/15*0.42
for(w=a1.a,v=x*2.6,u=e*0.4,t=x*1.1,s=e*0.8,r=x*1.6,q=x*0.2,p=e*0.82,o=y.v,d=d.r,n=0;n<15;++n){m=f*(n+0.2)/15
l=B.a([],o)
k=new B.ab(d,C.n,null,null,l)
l.push(new B.ap(m,0))
l.push(new B.bX(m+r,u,m+q,p))
l.push(new B.a4(m+x,s))
l.push(new B.bX(m+v,u,m+t,0))
j=a0.Y()
l=k.gbq().a.snapshot()
w.drawPath((k.e=new B.c3(l)).a,j)
j.delete()}break
case 2:for(d=e*0.042,w=0+f,v=a1.a,n=0;n<3;++n){u=e*(0.08+n*0.1)
j=a0.Y()
v.drawRect(B.b6(new B.i(0,u,w,u+d)),j)
j.delete()}break
case 1:i={}
i.a=7
h=new A.bwg(i)
for(d=e*0.62,w=a1.a,n=0;n<90;++n){g=e*(0.012+0.034*h.$0())
v=B.d3(new B.c(f*h.$0(),d*h.$0()),g*2,g*3)
j=a0.Y()
w.drawOval(B.b6(v),j)
j.delete()}break}},
pA:function pA(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
U_:function U_(){var _=this
_.d=null
_.e=0
_.c=_.a=null},
b0f:function b0f(d,e){this.a=d
this.b=e},
b0g:function b0g(d){this.a=d},
adl:function adl(d,e,f){this.b=d
this.c=e
this.a=f},
bwf:function bwf(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bwe:function bwe(d,e,f){this.a=d
this.b=e
this.c=f},
bwg:function bwg(d){this.a=d},
KA:function KA(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
U1:function U1(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=null},
b0i:function b0i(d){this.a=d},
b0h:function b0h(d,e,f){this.a=d
this.b=e
this.c=f},
aqR:function aqR(d,e){this.b=d
this.a=e},
aea:function aea(d,e){this.c=d
this.a=e},
b3H:function b3H(){},
aek:function aek(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
ajT:function ajT(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aeJ:function aeJ(d,e,f){this.c=d
this.d=e
this.a=f},
apq:function apq(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
WI:function WI(d,e){this.c=d
this.a=e},
ag_:function ag_(d,e,f){this.c=d
this.d=e
this.a=f},
b8n:function b8n(d){this.a=d},
up:function up(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
c5I(d,e,f,g){var x,w,v,u,t,s,r
for(x=y.o,w=0;;++w)for(v=0;v+f<=e;++v){u=B.aJ(x)
for(t=0;t<f;++t)for(s=v+t,r=0;r<g;++r)u.N(0,new B.j(s,w+r))
if(u.bg(0,d.ghm(d)))continue
d.H(0,u)
return new B.j(v,w)}},
bSr(d,e,f,g){var x
if(f)x=d.a1o(32)
else x=d.Oz(g?16:18,C.W)
return new B.j(x,d.Op(f?15:13,D.YC,1.3))},
KB:function KB(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
U2:function U2(d){var _=this
_.d=d
_.e=!1
_.f=$
_.c=_.a=null},
b0n:function b0n(d){this.a=d},
b0l:function b0l(d,e){this.a=d
this.b=e},
b0m:function b0m(d){this.a=d},
ap2:function ap2(d,e,f){this.c=d
this.d=e
this.a=f},
bq_:function bq_(d,e){this.a=d
this.b=e},
bq0:function bq0(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
W0:function W0(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
W1:function W1(){var _=this
_.d=null
_.w=_.r=_.f=_.e=$
_.c=_.a=null},
bb2:function bb2(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bb_:function bb_(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bb1:function bb1(d,e,f){this.a=d
this.b=e
this.c=f},
bb0:function bb0(d,e){this.a=d
this.b=e},
baY:function baY(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n},
baZ:function baZ(){},
adW:function adW(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
b2Z:function b2Z(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aiH:function aiH(d,e,f){this.c=d
this.d=e
this.a=f},
bgq:function bgq(){},
ars:function ars(){},
a34:function a34(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aw8:function aw8(d,e){this.a=d
this.b=e},
awa:function awa(d,e){this.a=d
this.b=e},
aw9:function aw9(d,e){this.a=d
this.b=e},
adY:function adY(d){this.a=d},
a4Q:function a4Q(d,e){this.a=d
this.b=e},
pX:function pX(d,e){this.a=d
this.b=e},
zC:function zC(d,e){this.a=d
this.b=e},
ta:function ta(d,e){this.a=d
this.b=e},
yA:function yA(d,e){this.a=d
this.b=e},
Ah:function Ah(d,e){this.a=d
this.b=e},
oX:function oX(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h},
hD:function hD(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
N8:function N8(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aOd:function aOd(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
tW:function tW(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a4R:function a4R(d,e,f){this.a=d
this.b=e
this.c=f},
yU:function yU(d,e,f){this.a=d
this.b=e
this.c=f},
fL:function fL(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0,a1,a2,a3,a4,a5){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n
_.Q=o
_.as=p
_.at=q
_.ax=r
_.ay=s
_.ch=t
_.CW=u
_.cx=v
_.cy=w
_.db=x
_.dx=a0
_.dy=a1
_.fr=a2
_.fx=a3
_.fy=a4
_.go=a5},
eW:function eW(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n
_.Q=o
_.as=p
_.at=q
_.ax=r
_.ay=s
_.ch=t
_.CW=u
_.cx=v
_.cy=w
_.db=x
_.dx=a0
_.dy=a1
_.fr=a2
_.fx=a3
_.fy=a4
_.go=a5
_.id=a6
_.k1=a7
_.k2=a8
_.k3=a9
_.k4=b0
_.ok=b1
_.p1=b2
_.p2=b3
_.p3=b4},
a7U:function a7U(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=$},
DA:function DA(d,e){this.a=d
this.b=e},
a4M:function a4M(d,e,f){this.a=d
this.b=e
this.c=f},
a4L:function a4L(d,e){this.a=d
this.b=e
this.c=null},
aBC:function aBC(d){this.a=d},
aBD:function aBD(d,e){this.a=d
this.b=e},
apW:function apW(d){this.a=d},
Eq:function Eq(d,e,f){this.c=d
this.d=e
this.a=f},
afS:function afS(){this.d=!1
this.c=this.a=null},
b71:function b71(d){this.a=d},
b70:function b70(){},
bQD(d){var x,w,v,u,t,s,r=d.gMD()
if(r==null){x=d.c.x
x===$&&B.b()
return new B.pi(0,x)}w=r.a
v=r.gt8()
u=r.d
t=r.e
s=r.f
if(s>0)return new B.pi(v*(1-D.a6V.ao(A.pu(s,0.14,0.86))),A.Kf(A.pu(s,0.14,0.5)))
if(t>0||w.a==="hoy")return D.aJG
return new B.pi(-v*u*u*(1.4*u-0.4),1-A.Kf(A.pu(u,0.25,0.95)))},
MK:function MK(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
afR:function afR(d){this.d=d
this.c=this.a=null},
b6P:function b6P(d,e){this.a=d
this.b=e},
b6Q:function b6Q(d,e){this.a=d
this.b=e},
b6R:function b6R(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b6O:function b6O(d,e){this.a=d
this.b=e},
b6N:function b6N(d){this.a=d},
agJ:function agJ(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
baG:function baG(d,e,f){this.a=d
this.b=e
this.c=f},
baF:function baF(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
baH:function baH(d){this.a=d},
TZ:function TZ(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
b0e:function b0e(d){this.a=d},
bNJ(d,e,f,g,h,i){return new A.Sh(d,g,i,e,f,h,null)},
wX:function wX(d,e,f){this.c=d
this.d=e
this.a=f},
Sh:function Sh(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aXd:function aXd(d){this.a=d},
aXc:function aXc(d,e){this.a=d
this.b=e},
md:function md(d,e){this.c=d
this.a=e},
vp:function vp(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aBJ:function aBJ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
vq:function vq(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
mV:function mV(d,e,f){this.c=d
this.a=e
this.b=f},
pW:function pW(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bzQ(a3){var x=0,w=B.F(y.dJ),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$bzQ=B.G(function(a4,a5){if(a4===1)return B.C(a5,w)
for(;;)switch(x){case 0:g=new A.bzR(a3)
f=y.h
x=3
return B.t(B.bDC(new B.aa(g.$1("eras"),g.$1("siluetas"),g.$1("ciudades")),f,f,f),$async$bzQ)
case 3:e=a5
d=e.a
a0=e.b
a1=e.c
a2=B.a([],y.dK)
for(u=A.asL(d),t=u.length,s=0;s<u.length;u.length===t||(0,B.p)(u),++s){r=u[s]
if(A.pe(r,"mapa")!=null)a2.push(A.c82(r))}u=y.N
t=B.I(u,y.eq)
a0.toString
q=y.eO
p=q.a(a0).gf7()
p=p.gab(p)
while(p.p()){o=p.gC()
n=o.a
m=o.b
t.u(0,B.bl(n),A.c9f(q.a(m).lH(0,u,f)))}f=B.I(u,y.bE)
a1.toString
p=q.a(a1).gf7()
p=p.gab(p)
o=y.fp
while(p.p()){l=p.gC()
n=l.a
m=l.b
B.bl(n)
l=B.I(u,o)
for(k=q.a(m).gf7(),k=k.gab(k);k.p();){j=k.gC()
i=j.a
h=j.b
B.bl(i)
j=A.bRu(h)
if(j!=null)l.u(0,i,j)}f.u(0,n,l)}v=new A.a4M(a2,t,f)
x=1
break
case 1:return B.D(v,w)}})
return B.E($async$bzQ,w)},
cF(d,e){var x,w,v=d.h(0,e)
A:{if(typeof v=="string"){x=v.length!==0
w=v}else{w=null
x=!1}if(x){x=w
break A}x=null
break A}return x},
pe(d,e){var x,w=d.h(0,e)
A:{if(typeof w=="number"){x=w
break A}x=null
break A}return x},
Il(d,e){var x,w=d.h(0,e)
A:{if(y.K.b(w)){x=w
break A}x=null
break A}return x},
Ww(d,e){var x,w=d.h(0,e)
A:{if(y.j.b(w)){x=w
break A}x=C.dq
break A}return x},
be5(d,e){var x,w,v=B.a([],y.n)
for(x=J.a2(A.Ww(d,e));x.p();){w=x.gC()
if(typeof w=="number")v.push(w)}return v},
bFc(d,e){var x,w=A.be5(d,e)
A:{if(w.length===2){x=new B.j(w[0],w[1])
break A}x=null
break A}return x},
asL(d){var x,w,v,u=B.a([],y.aX)
if(y.j.b(d))for(x=J.a2(d),w=y.K;x.p();){v=x.gC()
if(w.b(v))u.push(v)}return u},
c82(h6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,g9,h0,h1,h2,h3=null,h4=B.I(y.N,y.e),h5=A.Il(h6,"fuentes")
h5=h5==null?h3:h5.gcz()
h5=J.a2(h5==null?C.cI:h5)
while(h5.p()){x=h5.gC()
w=A.Il(h6,"fuentes")
w.toString
v=A.Il(w,x)
if(v!=null){u=A.cF(v,"url")
if(u==null)u=""
t=A.pe(v,"anio")
w=A.cF(v,"autores")
if(w==null)w=""
s=A.cF(v,"titulo")
if(s==null)s=""
r=A.cF(v,"donde")
if(r==null)r=""
if(C.e.cj(u,"http://web.archive.org/"))q=B.y4(u,"http:","https:",0)
else q=u
h4.u(0,x,new A.oX(w,s,r,q,t==null?h3:""+C.b.dn(t)))}}p=new A.buY(h4)
o=new A.bv0(h6,p)
n=new A.bv_(h6,p)
m=new A.buZ(A.Il(h6,"planeta"),p)
h4=A.pe(h6,"mapa")
h4.toString
l=C.b.dn(h4)
k=A.Ww(h6,"agua")
j=A.Il(h6,"portada")
i=A.bFc(h6,"cam")
if(i==null)i=C.pj
h4=A.cF(h6,"id")
if(h4==null)h4=""
h5=A.cF(h6,"nombre")
if(h5==null)h5=""
x=A.cF(h6,"corto")
if(x==null)x=""
w=A.cF(h6,"rango")
if(w==null)w=""
s=A.cF(h6,"titular")
if(s==null)s=""
r=A.cF(h6,"resumen")
if(r==null)r=""
q=A.cF(h6,"cientifico")
if(q==null)q=""
h=A.cF(h6,"tipo")
h=(h==null?"":h)==="hielo"?D.jl:D.aal
g=B.Eo(D.asQ,y.ea)
f=A.cF(h6,"letra")
g=g.h(0,f==null?"":f)
if(g==null)g=D.tS
f=A.pe(h6,"ma")
if(f==null)f=0
e=A.pe(h6,"dia")
if(e==null)e=24
d=A.cF(h6,"atras")
if(d==null)d=""
a0=A.be5(h6,"tinte")
a0=a0.length===3?a0:D.Ds
a1=A.be5(h6,"aire")
a1=a1.length===3?a1:D.an_
a2=A.CD(A.cF(h6,"acento"))
if(a2==null)a2=C.H
a3=A.CD(A.cF(h6,"panel"))
if(a3==null)a3=D.Y9
a4=y.W
a5=B.a([],a4)
for(a6=B.bb(D.aoI,0,y.G),a7=J.a2(a6.a),a6=a6.b,a8=new B.b2(a7,a6),a9=J.aV(k);a8.p();){b0=a8.c
b0=b0>=0?new B.j(a6+b0,a7.gC()):B.X(B.ay())
b1=b0.a
b2=b0.b
b0=b1<a9.gI(k)?A.CD(a9.h(k,b1)):h3
a5.push(b0==null?b2:b0)}a6=j==null
a7=A.CD(a6?h3:A.cF(j,"brillo"))
a4=B.a([],a4)
a6=a6?h3:new B.oC(J.rw(A.Ww(j,"agua"),A.cbO(),y.eQ),y.aJ)
if(a6!=null)C.c.H(a4,a6)
A:{a6=a4.length
if(a6===3)break A
a4=h3
break A}a6=A.cF(h6,"nota_mapa")
a8=B.a([],y.cQ)
for(a9=J.a2(A.Ww(h6,"rotulos")),b0=y.j,b3=y.bl;a9.p();){b4=a9.gC()
b5=h3
b6=!1
b7=h3
b8=h3
b9=h3
c0=!1
if(b0.b(b4)){c1=J.aV(b4)
if(c1.gI(b4)===4){c2=c1.h(b4,0)
if(typeof c2=="string"){B.bl(c2)
c3=c1.h(b4,1)
if(typeof c3=="number"){B.ca(c3)
c4=c1.h(b4,2)
b6=typeof c4=="number"
if(b6){B.ca(c4)
b5=c1.h(b4,3)
c0=typeof b5=="string"
b9=c4}b8=c3}b7=c2}}}if(c0){c5=B.bl(b6?b5:J.bN(b4,3))
c0=B.Eo(D.atp,b3).h(0,c5)
if(c0==null)c0=D.CT
a8.push(new A.a4R(b7,new B.a6(b8,b9),c0))}}a9=m.$1("temp_c")
b0=m.$1("co2_ppm")
b3=m.$1("o2_pct")
c0=m.$1("nivel_mar_m")
c1=m.$1("dia_h")
c6=o.$1("geografia")
c7=o.$1("oceano")
c8=o.$1("clima")
c9=o.$1("flora")
d0=o.$1("tierra")
d1=o.$1("eventos")
d2=o.$1("no_sabemos")
d3=n.$1("hielo")
d4=n.$1("arrecife")
d5=B.a([],y.cS)
for(d6=A.asL(h6.h(0,"yacimientos")),d7=d6.length,d8=0;d8<d6.length;d6.length===d7||(0,B.p)(d6),++d8){d9=d6[d8]
e0=A.cF(d9,"nombre")
if(e0==null)e0=""
e1=A.cF(d9,"pais")
if(e1==null)e1=""
e2=A.cF(d9,"texto")
if(e2==null)e2=""
e3=p.$1(d9)
e4=A.bRu(A.Ww(d9,"antes"))
d5.push(new A.tW(e0,e1,e2,e3,e4==null?h3:e4.a))}d6=B.a([],y.eD)
for(d7=A.asL(h6.h(0,"inmersion")),e0=d7.length,d8=0;d8<d7.length;d7.length===e0||(0,B.p)(d7),++d8){e5=d7[d8]
e1=A.cF(e5,"capa")
e1=A.bQQ(e1==null?"":e1)
e2=A.cF(e5,"texto")
if(e2==null)e2=""
d6.push(new A.yU(e1,e2,p.$1(e5)))}d7=B.a([],y.b)
for(e0=A.asL(h6.h(0,"animales")),e1=e0.length,e2=y.E,e3=y.ei,d8=0;d8<e0.length;e0.length===e1||(0,B.p)(e0),++d8){e6=e0[d8]
e4=p.$1(e6)
e7=p.$2(e6,"vivio_src")
e8=A.cF(e6,"id")
if(e8==null)e8=""
e9=A.cF(e6,"sci")
if(e9==null)e9=""
f0=A.cF(e6,"es")
if(f0==null)f0=""
f1=A.cF(e6,"grupo")
if(f1==null)f1=""
f2=A.cF(e6,"gancho")
if(f2==null)f2=""
f3=A.cF(e6,"dato")
if(f3==null)f3=""
f4=A.cF(e6,"vive")
if(f4==null)f4=""
f5=A.cF(e6,"largo_nota")
if(f5==null)f5=""
f6=A.cF(e6,"prof_nota")
if(f6==null)f6=""
f7=A.cF(e6,"come")
if(f7==null)f7=""
f8=A.cF(e6,"sil")
if(f8==null)f8=""
f9=A.cF(e6,"mito")
g0=A.cF(e6,"pariente")
g1=A.cF(e6,"color")
g2=A.pe(e6,"largo_m")
g3=A.bFc(e6,"prof_m")
g4=A.bFc(e6,"vivio_ma")
g5=A.cF(e6,"cuando_nota")
g6=A.cF(e6,"vive")
g6=A.bQQ(g6==null?"":g6)
g7=B.Eo(D.aoq,e3)
g8=A.cF(e6,"seguro")
g7=g7.h(0,g8==null?"":g8)
if(g7==null)g7=D.yG
g8=A.CD(A.cF(e6,"c1"))
if(g8==null)g8=D.zZ
g9=A.CD(A.cF(e6,"c2"))
if(g9==null)g9=D.A_
h0=A.CD(A.cF(e6,"c3"))
h1=B.Eo(D.arl,e2)
h2=A.cF(e6,"dibujo")
d7.push(new A.fL(e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,g9,h0,h1.h(0,h2==null?"":h2),J.k(e6.h(0,"tumba"),!0),e4,e7))}return new A.eW(h4,h5,x,w,s,r,q,h,g,f,e,d,l,a0,a1,a2,a3,a5,a7,a4,a6,new B.a6(i.a,i.b),a8,new A.aOd(a9,b0,b3,c0,c1),c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7)},
c9f(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=A.pe(d,"w")
if(h==null)h=1
x=A.pe(d,"h")
if(x==null)x=1
w=A.be5(d,"t")
w=w.length===6?w:D.aoR
v=w.length===6
u=i
t=i
s=i
r=i
q=i
if(v){p=w[0]
u=w[1]
t=w[2]
s=w[3]
r=w[4]
q=w[5]}else p=i
if(!v)B.X(B.aG("Pattern matching error"))
v=new Float64Array(B.dq(B.a([p,u,0,0,t,s,0,0,0,0,1,0,r,q,0,1],y.n)))
o=A.cF(d,"autor")
if(o==null)o=""
n=A.cF(d,"lic")
if(n==null)n=""
m=A.cF(d,"page")
w=B.xa(m==null?"":m)
A:{if(w!=null){m=w.DZ("https")
l=w}else{l=i
m=!1}if(m){m=l
break A}m=i
break A}k=A.cF(d,"d")
if(k==null)k=""
j=A.cF(d,"r")
return new A.a7U(h,x,v,o,n,m,(j==null?"":j)==="evenodd",k)},
bRu(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=null
A:{x=y.j.b(d)
w=l
v=l
u=!1
t=l
s=!1
if(x){r=J.aV(d)
q=r.gI(d)
p=q===2
if(p){w=r.h(d,0)
u=typeof w=="number"
if(u){B.ca(w)
v=r.h(d,1)
s=typeof v=="number"
t=w}}}else{q=l
p=!1}if(s){s=new A.DA(new B.a6(B.ca(u?v:J.bN(d,1)),t),l)
break A}o=l
n=!1
t=l
m=l
s=!1
if(x)if(q===3){if(p)r=w
else{w=J.bN(d,0)
r=w
p=!0}if(typeof r=="number"){t=B.ca(p?w:J.bN(d,0))
if(u)r=v
else{v=J.bN(d,1)
r=v
u=!0}n=typeof r=="number"
if(n){m=B.ca(u?v:J.bN(d,1))
o=J.bN(d,2)
s=typeof o=="number"}}}if(s){s=new A.DA(new B.a6(m,t),B.ca(n?o:J.bN(d,2)))
break A}s=l
break A}return s},
bQQ(d){var x,w=d.toLowerCase()
A:{if("superficie"===w){x=D.oi
break A}if("aguas abiertas"===w){x=D.u2
break A}if("fondo profundo"===w){x=D.u4
break A}x=D.u3
break A}return x},
CD(d){var x,w,v
if(typeof d!="string"||!C.e.cj(d,"#"))return null
x=B.oL(C.e.bU(d,1),16)
w=d.length
A:{if(7===w&&x!=null){v=B.bQ((x|4278190080)>>>0)
break A}if(9===w&&x!=null){v=B.bQ(((x&255)<<24|C.h.fC(x,8))>>>0)
break A}v=null
break A}return v},
bzR:function bzR(d){this.a=d},
buY:function buY(d){this.a=d},
bv0:function bv0(d,e){this.a=d
this.b=e},
bv_:function bv_(d,e){this.a=d
this.b=e},
buZ:function buZ(d,e){this.a=d
this.b=e},
a4O:function a4O(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aBN:function aBN(d){this.a=d},
IJ:function IJ(d,e,f){this.c=d
this.d=e
this.a=f},
Ky:function Ky(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aui:function aui(d){this.a=d},
auj:function auj(){},
Rd:function Rd(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aT2:function aT2(d){this.a=d},
a4N:function a4N(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aBK:function aBK(d){this.a=d},
aBL:function aBL(d){this.a=d},
aBM:function aBM(d,e){this.a=d
this.b=e},
apR:function apR(d,e,f,g,h,i,j,k,l,m){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.z=l
_.a=m},
brx:function brx(d){this.a=d},
C4:function C4(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aa9:function aa9(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
DX:function DX(d,e){this.c=d
this.a=e},
pu(d,e,f){return C.b.q((d-e)/(f-e),0,1)},
Kf(d){return d*d*(3-2*d)},
t_:function t_(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.d=$},
zb:function zb(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
VQ:function VQ(d,e){var _=this
_.r=_.f=_.e=_.d=$
_.cH$=d
_.aS$=e
_.c=_.a=null},
b9m:function b9m(d){this.a=d},
b9l:function b9l(d,e){this.a=d
this.b=e},
vJ:function vJ(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aGr:function aGr(d){this.a=d},
a0E:function a0E(){},
Vq(d,e){return A.c5B(d,e)},
c5B(d,e){var x=0,w=B.F(y.aM),v,u=2,t=[],s,r,q,p
var $async$Vq=B.G(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:q="shaders/"+e+".frag"
u=4
x=7
return B.t(A.at7(new A.b6U(d,q),y.fd),$async$Vq)
case 7:x=8
return B.t(B.EG(q),$async$Vq)
case 8:s=g
v=s
x=1
break
u=2
x=6
break
case 4:u=3
p=t.pop()
v=null
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.D(v,w)
case 2:return B.C(t.at(-1),w)}})
return B.E($async$Vq,w)},
MM:function MM(d,e,f,g,h,i){var _=this
_.a=d
_.c=_.b=null
_.d=0
_.e=e
_.f=0
_.r=f
_.w=0
_.x=!1
_.y=g
_.z=h
_.Q=!1
_.as=null
_.L$=0
_.S$=i
_.a9$=_.ae$=0},
aBO:function aBO(d){this.a=d},
ML:function ML(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r){var _=this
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
Vp:function Vp(d,e,f,g,h,i){var _=this
_.e=_.d=$
_.f=d
_.r=e
_.w=$
_.x=null
_.y=f
_.z=$
_.Q=1
_.as=$
_.at=0.9
_.CW=_.ch=_.ay=_.ax=!1
_.cx=0
_.cy=null
_.db=0
_.dx=1
_.dy=g
_.fr=!1
_.fx=null
_.fy=!1
_.cH$=h
_.aS$=i
_.c=_.a=null},
b6X:function b6X(d,e,f){this.a=d
this.b=e
this.c=f},
b6U:function b6U(d,e){this.a=d
this.b=e},
b6S:function b6S(d,e){this.a=d
this.b=e},
b6Y:function b6Y(){},
b6T:function b6T(d){this.a=d},
b6V:function b6V(){},
b6W:function b6W(d){this.a=d},
b7_:function b7_(d,e){this.a=d
this.b=e},
b6Z:function b6Z(d){this.a=d},
a0u:function a0u(){},
a0v:function a0v(){},
at7(d,e){return A.ccX(d,e,e)},
ccX(d,e,f){var x=0,w=B.F(f),v,u=2,t=[],s,r,q
var $async$at7=B.G(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:u=4
x=7
return B.t(d.$0(),$async$at7)
case 7:s=h
v=s
x=1
break
u=2
x=6
break
case 4:u=3
q=t.pop()
s=d.$0()
v=s
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.D(v,w)
case 2:return B.C(t.at(-1),w)}})
return B.E($async$at7,w)},
vr:function vr(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aBE:function aBE(d,e,f){var _=this
_.a=d
_.b=4
_.c=e
_.d=f
_.e=!1},
aBG:function aBG(){},
aBH:function aBH(){},
aBI:function aBI(){},
aBF:function aBF(d,e){this.a=d
this.b=e},
MP:function MP(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=null
_.d=0
_.e=1
_.f=0
_.r=f
_.x=_.w=1
_.y=!1
_.z=0
_.as=_.Q=null
_.at=1
_.ay=_.ax=null
_.L$=0
_.S$=g
_.a9$=_.ae$=0},
a4P:function a4P(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
aBS:function aBS(d){this.a=d},
aBP:function aBP(d,e,f){this.a=d
this.b=e
this.c=f},
aBQ:function aBQ(d){this.a=d},
aBR:function aBR(d){this.a=d},
bFL(d,e,f){return new B.jh(C.d8,C.j,!1,e?C.a6:C.aE,!0,d,f)},
bR3(d,e,f){return B.bM(new B.Y(C.jj,new A.n0(d,new A.aff(f,null),null),null),!e,C.R2)},
MO:function MO(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aC9:function aC9(d){this.a=d},
aC8:function aC8(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
aC7:function aC7(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
aCc:function aCc(d,e){this.a=d
this.b=e},
aCa:function aCa(d,e){this.a=d
this.b=e},
aCb:function aCb(d){this.a=d},
a05:function a05(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s){var _=this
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
_.ch=r
_.a=s},
a06:function a06(){var _=this
_.d=null
_.f=_.e=$
_.c=_.a=null},
btz:function btz(d,e){this.a=d
this.b=e},
btA:function btA(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
btB:function btB(d){this.a=d},
aff:function aff(d,e){this.c=d
this.a=e},
asz:function asz(){},
bDn(d,e,f,g){var x,w
if(f<=0)return
if(f>=1)return g.$0()
x=e.bv(14)
$.n()
w=B.m()
w.r=new B.f(f,0,0,0,C.d).gl()
d.dF(x,w)
g.$0()
d.a.restore()},
pY:function pY(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
pf:function pf(d,e,f){var _=this
_.a=d
_.b=null
_.c=e
_.d=f
_.r=_.f=_.e=0
_.z=_.y=_.x=_.w=!1},
MN:function MN(d,e,f,g){var _=this
_.a=d
_.b=e
_.d=_.c=null
_.e=f
_.f=1/0
_.L$=0
_.S$=g
_.a9$=_.ae$=0},
aBX:function aBX(){},
aC5:function aC5(d){this.a=d},
aC2:function aC2(d){this.a=d},
aC0:function aC0(d,e){this.a=d
this.b=e},
aBY:function aBY(){},
aBZ:function aBZ(d){this.a=d},
aC3:function aC3(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aC1:function aC1(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aC4:function aC4(d){this.a=d},
aC_:function aC_(){},
aBW:function aBW(d,e){this.a=d
this.b=e},
aBT:function aBT(d,e,f){this.a=d
this.b=e
this.c=f},
aBU:function aBU(d,e,f){this.a=d
this.b=e
this.c=f},
aBV:function aBV(d,e,f){this.a=d
this.b=e
this.c=f},
a4S:function a4S(d,e){this.b=d
this.a=e},
a4T:function a4T(d,e){this.c=d
this.a=e},
aCe:function aCe(d){this.a=d},
aCd:function aCd(){},
bi2:function bi2(d,e,f){var _=this
_.d=d
_.e=e
_.a=f
_.b=null},
byj(d){return A.ccc(d)},
ccc(d){var x=0,w=B.F(y.H),v,u,t,s
var $async$byj=B.G(function(e,f){if(e===1)return B.C(f,w)
for(;;)switch(x){case 0:t=B.ah(d).j("ao<1>")
s=B.a5(new B.ao(d,new A.byk(),t),t.j("T.E"))
t=s.length
if(t===0){x=1
break}for(u=0;u<s.length;s.length===t||(0,B.p)(s),++u)s[u].F5(1)
x=3
return B.t(B.at4(C.t0),$async$byj)
case 3:case 1:return B.D(v,w)}})
return B.E($async$byj,w)},
byk:function byk(){},
yY(d,e){var x=B.B(d).ok.a,w=x==null?null:x.d
x=w==null?null:C.e.cj(w,"Fraunces")
return new A.o8(e,x===!0)},
o9:function o9(d,e,f){this.c=d
this.a=e
this.b=f},
o8:function o8(d,e){this.a=d
this.b=e},
Ep:function Ep(d,e,f){this.f=d
this.b=e
this.a=f},
Er:function Er(d,e,f){this.a=d
this.b=e
this.c=f},
aC6:function aC6(d){this.a=d},
bKH(d,e){return new A.Es("El mapa de esta era no ha llegado.",16,d,e,null)},
c1V(d,e){var x,w,v,u,t,s,r,q=d.a,p=0+q.a,o=0+q.b,n=d.b.aR(new B.i(0,0,p,o)),m=B.b7(q)===C.D
q=B.b7(q)
x=d.gh2()
w=d.gMl()
if(e===D.dV){v=d.a0R(e).aR(new B.i(0,0,p,o))
q=m?d.gnt().b:v.d
return new B.i(v.a+16,v.b,v.c-16,q)}u=d.gl9()
t=u.a
s=u.b
if(m)return new B.i(n.a+64,x.d,n.c-64,w.b)
if(q===C.w){q=t.a
return new B.i(q-s+28,n.b,q+s-28,t.b+s)}r=s*1.4142135623730951
return B.d3(t,Math.min(r,Math.max(0,2*(d.lT(e).b-12-t.b))),r)},
Es:function Es(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
Pr:function Pr(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aMF:function aMF(d){this.a=d},
a4V(d,e,f){return new A.a4U(d,f,e,new B.aw(d,y.ha))},
a4U:function a4U(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
th:function th(d,e,f){this.c=d
this.d=e
this.a=f},
a3I:function a3I(d,e,f){this.c=d
this.d=e
this.a=f},
abj:function abj(d,e){this.c=d
this.a=e},
a4W:function a4W(d,e){this.c=d
this.a=e},
S9:function S9(d,e,f,g){var _=this
_.a=null
_.b=d
_.c=null
_.d=0
_.e=e
_.r=_.f=0
_.w=1
_.x=f
_.y=!1
_.L$=0
_.S$=g
_.a9$=_.ae$=0},
aaZ:function aaZ(d,e){this.b=d
this.a=e},
c5R(d,e,f,g,h){var x=new A.xy(f,B.a([],y.f))
x.axZ(d,e,f,g,h)
return x},
c5S(d,e){var x,w,v,u=d.f
if(u>0){x=0.02+0.2*e
w=1-A.pu(u,x,x+0.56)
return w*w*(2.1*w-1.1)}if(d.e>0)return 1
x=0.16*e
v=A.pu(d.d,x,x+0.64)
return v*v*(1.9*v-0.9)},
yZ:function yZ(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Vr:function Vr(d){var _=this
_.d=null
_.e=d
_.c=_.a=null},
b73:function b73(d,e){this.a=d
this.b=e},
b72:function b72(d){this.a=d},
xy:function xy(d,e){var _=this
_.a=d
_.e=_.d=_.c=_.b=$
_.f=e
_.r=null},
bgg:function bgg(d,e){this.a=d
this.b=e},
bgh:function bgh(d,e){this.a=d
this.b=e},
bge:function bge(){},
ait:function ait(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
a0w:function a0w(){},
di(d,e,f){return C.b.q((d-e)/(f-e),0,1)},
iB(d){return d*d*(3-2*d)},
bGo(d){return d*d*d*(d*(d*6-15)+10)},
CG(d,e,f,g,h){return A.iB(A.di(d,e,f))*(1-A.iB(A.di(d,g,h)))},
c25(d){var x=y.cH,w=y.n
w=new A.aOe(B.a([],x),B.a([],x),B.a([],w),B.a([],w))
w.axH(d)
return w},
aOg(d,e){var x=d.b,w=e.c,v=d.c,u=e.b,t=e.a,s=d.a
return new B.nE(x*w-v*u,v*t-s*w,s*u-x*t)},
PQ(d,e){return d.a*e.a+d.b*e.b+d.c*e.c},
a8l(d,e){return new B.nE(d.a*e,d.b*e,d.c*e)},
bMz(d,e,f){var x=Math.sqrt(A.PQ(e,e)),w=A.a8l(e,1/x),v=x*f,u=Math.sin(v),t=Math.cos(v),s=A.aOg(w,d),r=A.PQ(w,d)*(1-t)
return new B.nE(d.a*t+s.a*u+w.a*r,d.b*t+s.b*u+w.b*r,d.c*t+s.c*u+w.c*r)},
ac6:function ac6(d,e){this.a=d
this.b=e},
vs:function vs(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aZK:function aZK(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=!1
_.f=1
_.w=_.r=0
_.x=g
_.y=null
_.Q=_.z=0
_.as=h
_.at=$},
aZL:function aZL(d,e,f){this.a=d
this.b=e
this.c=f},
aZM:function aZM(){},
aOe:function aOe(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aOf:function aOf(d){this.a=d},
fA(d,e){var x,w,v,u,t,s,r,q,p
if(d==null)return"\u2013"
x=Math.abs(d)
w=B.x(x)
v=C.b.K(C.e.v(w,"e")?x*Math.pow(10,e):B.uR(w+"e"+e))
u=C.e.fa(""+v,e+1,"0")
t=u.length-e
s=C.e.aE(u,0,t)
r=C.e.eu(C.e.bU(u,t),B.bK("0+$",!0,!1),"")
if(x>=1e4)s=B.bBH(s,B.bK("\\B(?=(\\d{3})+$)",!0,!1),new A.bAk(),null)
q=d<0&&v>0?"\u2212":""
p=r.length===0?"":","+r
return q+s+p},
Kj(d){return d<1?A.fA(d*1e6,0)+" a\xf1os":A.fA(d,1)+" millones de a\xf1os"},
a1I(d){var x
A:{if(d==null){x="Sin medida fiable"
break A}if(d>=1){x=A.fA(d,d<20?1:0)+" m"
break A}if(d>=0.01){x=d<0.1?1:0
x=A.fA(d*100,x)+" cm"
break A}if(d>=0.001){x=A.fA(d*1000,1)+" mm"
break A}x=A.fA(d*1e6,0)+" \xb5m"
break A}return x},
cdg(d,e){var x,w,v,u,t,s,r,q,p,o=d.ch
if(o==null)return""
x=o.a
w=o.b
v=new A.bzE()
if(w===0)u="Vive todav\xeda."
else if(x===w){t="Sus f\xf3siles tienen unos "+B.x(v.$1(x))+"."
u=t}else{t=x<1?"Hace entre "+B.x(v.$1(x))+" y "+B.x(v.$1(w))+".":"Hace entre "+A.fA(x,1)+" y "+A.fA(w,1)+" millones de a\xf1os."
u=t}t=B.a([u],y.s)
s=d.CW
if(s!=null)t.push(s)
r=C.c.aC(t," ")
t=e.y
q=t>x
if(q)p=t-x
else p=t<w?w-t:0
A:{if(p<0.5){t=r
break A}if(p<2){t=r+" Casi la misma fecha que este mapa."
break A}if(q){t=r+" Lleg\xf3 unos "+A.fA(p,0)+" millones de a\xf1os despu\xe9s de este mapa."
break A}t=r+" Desapareci\xf3 unos "+A.fA(p,0)+" millones de a\xf1os antes de este mapa."
break A}return t},
cb6(d,e,f){var x,w,v,u,t,s=f.a
if(s==="hoy")return"Aqu\xed est\xe1 hoy."
if(s==="ultima-glaciacion")return"En el mismo sitio, con otro clima."
if(e==null)return"Ese trozo de corteza no se puede situar en esta era."
x=e.a.a
w=Math.abs(x)
v=x>0?"norte":"sur"
if(w<12)u="junto al ecuador"
else u=w>66?"cerca del polo "+v:"a "+A.fA(w,0)+"\xb0 "+v
t=e.b
A:{s="en tierra firme"
if(t==null)break A
if(t<-20){s="bajo el mar"
break A}if(t>1200){s="en plena monta\xf1a"
break A}if(t<60){s="en la costa"
break A}break A}return d+" estaba "+u+" y "+s+"."},
cb3(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=B.I(y.N,y.gv)
for(x=J.a2(d),w=y.X;x.p();){v=x.gC()
u=v.b
if(u.length===0)u=v.d
t=C.e.bo(C.c.ga6(C.e.tr(u,$.bXi())))
u=$.bXs().jc(t)
s=u==null?null:u.b[1]
r=!1
if(s!=null)if(s.length>1){u=$.bXo()
u=!u.b.test(t)
r=u}u=r?s:t
q=v.f
if(q==null)q=""
q=C.e.bo(u+" "+q)
u=j.h(0,q)
if(u==null){u=B.a([],w)
j.u(0,q,u)}J.e2(u,v)}x=B.a([],y.bv)
for(w=new B.dd(j,j.$ti.j("dd<1,2>")).gab(0),v=y.e;w.p();){u=w.d
s=u.a
for(u=B.bb(u.b,0,v),q=J.a2(u.a),u=u.b,p=new B.b2(q,u),o=s+", ";p.p();){n=p.c
n=n>=0?new B.j(u+n,q.gC()):B.X(B.ay())
m=n.a
l=m===0
k=l?s:""+(m+1)
l=l?s:o+(m+1)
x.push(new B.alG(l,n.b,k))}}return x},
ceW(d){return A.fA(d,0)+" \xb0C"},
cb9(d){return A.fA(d,0)+" ppm"},
cb8(d,e){var x,w,v=d.fr,u=v.a,t=u==null?null:u.a
v=v.b
x=v==null?null:v.a
if(e){v=B.a([],y.s)
if(t!=null)v.push(A.fA(t,0)+" \xb0C de media global")
if(x!=null)v.push("CO\u2082: "+(A.fA(x,0)+" ppm"))
return C.c.aC(v,". ")}if(t==null)return""
w=C.b.K(t-15)
v=w<0?"fr\xedo":"c\xe1lido"
return"Unos "+Math.abs(w)+" \xb0C m\xe1s "+v+" que hoy"},
cdE(d){return A.fA(d,0)+" %"},
ceu(d){var x
if(d>0)x="+"
else x=d<0?"\u2212":""
return x+A.fA(Math.abs(d),0)+" m"},
buq(d,e,f,g,h){var x,w,v,u,t,s,r,q=e==null,p=q?null:e.a
if(q||p==null)return null
x=e.b
w=e.c
v=e.d
u=e.e
t=g.a
s=x!=null&&w!=null&&x!==w?"Entre "+B.x(h.$1(x))+" y "+B.x(h.$1(w))+". ":""
q=h.$1(p)
r=g.b-t
return new B.am8([C.b.q((p-t)/r,0.01,1),C.e.bo(s+"Hoy, "+B.x(h.$1(f))+" (la raya blanca). "+v),u,d,(f-t)/r,q])},
bAk:function bAk(){},
bzE:function bzE(){},
bHM(d,e,f){var x,w,v=d.y,u=e.y,t=Math.min(v,u),s=Math.max(v,u),r=s<1||s<8*t,q=r?D.a6S:D.a6O,p=q.ao(A.pu(f,0,0.94))
q=p===0
if(q||p===1)return(q?d:e).y
if(r)return v+(u-v)*p
x=Math.max(t,0.001)
q=new A.bC4(x)
w=q.$1(v)
return x*(Math.exp(w+(q.$1(u)-w)*p)-1)},
c69(d,e,f,g,h){var x=new A.Yu()
x.ay1(d,e,f,g,h)
return x},
bC4:function bC4(d){this.a=d},
MQ:function MQ(d,e,f){this.c=d
this.d=e
this.a=f},
Vs:function Vs(d,e){var _=this
_.d=$
_.f=_.e=null
_.cH$=d
_.aS$=e
_.c=_.a=null},
po:function po(d,e,f){this.c=d
this.a=e
this.b=f},
Yu:function Yu(){var _=this
_.x=_.w=_.r=_.f=_.e=_.d=_.c=_.b=_.a=$},
bkq:function bkq(d,e){this.a=d
this.b=e},
bkr:function bkr(d){this.a=d},
bks:function bks(d){this.a=d},
bkp:function bkp(){},
bko:function bko(){},
arc:function arc(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
bu0:function bu0(d){this.a=d},
btZ:function btZ(d){this.a=d},
bu1:function bu1(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bu_:function bu_(){},
btY:function btY(d){this.a=d},
a0x:function a0x(){},
a0y:function a0y(){},
MT:function MT(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.w=_.r=_.f=null
_.Q=_.z=_.y=_.x=!1
_.as=null
_.at=i
_.L$=0
_.S$=j
_.a9$=_.ae$=0},
aCh:function aCh(d){this.a=d},
aCj:function aCj(){},
aCi:function aCi(d,e){this.a=d
this.b=e},
MU:function MU(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
_.a=o},
Vv:function Vv(d,e,f,g){var _=this
_.d=$
_.e=d
_.r=_.f=$
_.w=null
_.at=_.as=_.Q=_.z=_.y=_.x=!1
_.ax=null
_.ay=!1
_.ch=0
_.CW=null
_.cx=e
_.db=_.cy=null
_.dx=f
_.dy=null
_.fy=_.fx=_.fr=!1
_.go=null
_.id=g
_.k2=_.k1=!1
_.c=_.a=_.k3=null},
b78:function b78(d){this.a=d},
b7L:function b7L(d){this.a=d},
b7q:function b7q(){},
b7r:function b7r(d,e,f){this.a=d
this.b=e
this.c=f},
b7s:function b7s(d){this.a=d},
b7n:function b7n(d){this.a=d},
b7H:function b7H(d){this.a=d},
b7I:function b7I(d){this.a=d},
b7G:function b7G(){},
b7F:function b7F(d){this.a=d},
b7c:function b7c(d,e){this.a=d
this.b=e},
b7p:function b7p(d){this.a=d},
b7t:function b7t(d){this.a=d},
b7u:function b7u(d,e){this.a=d
this.b=e},
b7E:function b7E(d){this.a=d},
b79:function b79(d){this.a=d},
b7o:function b7o(d){this.a=d},
b7f:function b7f(d){this.a=d},
b7e:function b7e(d){this.a=d},
b7g:function b7g(d){this.a=d},
b7d:function b7d(d){this.a=d},
b7m:function b7m(d,e){this.a=d
this.b=e},
b7K:function b7K(d,e){this.a=d
this.b=e},
b7J:function b7J(d,e,f){this.a=d
this.b=e
this.c=f},
b7v:function b7v(d){this.a=d},
b7z:function b7z(d){this.a=d},
b7w:function b7w(d,e,f){this.a=d
this.b=e
this.c=f},
b7x:function b7x(d){this.a=d},
b7y:function b7y(d,e,f){this.a=d
this.b=e
this.c=f},
b7B:function b7B(d){this.a=d},
b7C:function b7C(d){this.a=d},
b7D:function b7D(d){this.a=d},
b7A:function b7A(d,e){this.a=d
this.b=e},
b7a:function b7a(d){this.a=d},
b7b:function b7b(d){this.a=d},
b7k:function b7k(d,e){this.a=d
this.b=e},
b7l:function b7l(d,e,f){this.a=d
this.b=e
this.c=f},
b7i:function b7i(d,e,f){this.a=d
this.b=e
this.c=f},
b7h:function b7h(d,e,f){this.a=d
this.b=e
this.c=f},
b7j:function b7j(d){this.a=d},
caU(d){var x
if(d.a==="hoy")x="Aqu\xed y ahora"
else{x=d.y
x=x<1?d.Q:A.fA(x,0)+" millones"}return x},
c5D(b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=b3?D.aOU:D.aOV,a4=b2.a,a5=b2.b,a6=a3.a,a7=a6[7],a8=Math.min(a4/a7.a,a5/a7.b),a9=C.b.q(a8,0.5,2)
a7=B.an(b0,C.x)
x=a7==null?null:a7.gak()
if(x==null)x=C.u
a7=b0.ai(y.D)
w=(a7==null?C.d7:a7).w
v=new A.b8W(w,b0,b1,a3).$1(x.a3(C.b.q(a6[0]*a8,12,20)))
u=a4-1.5*a6[6]*a9
t=b3||C.c.bg(b1,new A.b8R(v,u))
s=t?4:a6[6]*a9
r=t?a4-2*s:u
a7=B.a([],y.gZ)
for(q=b1.length,p=0;p<b1.length;b1.length===q||(0,B.p)(b1),++p){o=b1[p]
n="Aqu\xed y ahora"
if(t){if(!(o.a==="hoy")){n=o.y
n=n<1?o.Q:A.fA(n,0)+" millones"}}else if(!(o.a==="hoy")){n=o.y
n="Hace "+(n<1?A.fA(n*1e6,0)+" a\xf1os":A.fA(n,1)+" millones de a\xf1os")}a7.push(A.Kc(n,v,r,C.u,!1))}m=x.a3(C.b.q(a6[4]*a8,14,44))
q=y.d
n=B.I(q,y.cD)
for(l=b1.length,k=m*0.6,j=a4-2*s,i=j-1,p=0;p<b1.length;b1.length===l||(0,B.p)(b1),++p){o=b1[p]
h=o.c
g=new A.b8S(w,b0,o)
f=g.$1(m)
e=m*Math.min(1,i/A.bTA(B.c6(h," ","\xa0"),f))
n.u(0,o,A.Kc(h,g.$1(e>=Math.max(12,k)?e:Math.min(m,e*1.7)),j,C.u,!1))}l=new A.b8X()
d=l.$1(new B.ax(n,n.$ti.j("ax<2>")))
a0=l.$1(a7)
a1=(a6[8]+2*a6[3]+a6[1])*a9+d+a0
a2=a5-a1>=40?a5:a1+Math.max(40,a4*0.62)
return new A.b8P(a3,a9,new B.y(a4,a2),Math.min(a2-a1,a4*0.78),t,n.yT(0,new A.b8T(),q,y.c4),new B.ar(a7,new A.b8U(),y.fR).bM(0,new A.b8V()),d,a0)},
MW:function MW(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
Vx:function Vx(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.f=null},
b89:function b89(d){this.a=d},
b81:function b81(d){this.a=d},
b82:function b82(d){this.a=d},
b83:function b83(d){this.a=d},
b84:function b84(d){this.a=d},
b80:function b80(d){this.a=d},
b87:function b87(d,e,f){this.a=d
this.b=e
this.c=f},
b88:function b88(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b86:function b86(d,e){this.a=d
this.b=e},
b85:function b85(d,e,f){this.a=d
this.b=e
this.c=f},
b8P:function b8P(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
b8W:function b8W(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b8R:function b8R(d,e){this.a=d
this.b=e},
b8S:function b8S(d,e,f){this.a=d
this.b=e
this.c=f},
b8X:function b8X(){},
b8Y:function b8Y(){},
b8T:function b8T(){},
b8U:function b8U(){},
b8V:function b8V(){},
HP:function HP(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
b3_:function b3_(d){this.a=d},
aeb:function aeb(d,e,f){this.c=d
this.d=e
this.a=f},
b3I:function b3I(d){this.a=d},
a0A:function a0A(){},
ED:function ED(d,e){this.c=d
this.a=e},
aDq:function aDq(){},
bDF(d,e,f,g){var x=new A.aED(B.a([],y.cs))
x.axw(d,e,f,g)
return x},
bL6(d,e){var x,w,v
$.n()
x=new B.hi()
e.$1(B.js(x,null))
w=x.hq()
v=w.pN(Math.max(1,C.b.bR(d.a)),Math.max(1,C.b.bR(d.b)))
w.i()
return v},
aED:function aED(d){this.a=d
this.c=this.b=$},
aEF:function aEF(d,e,f){this.a=d
this.b=e
this.c=f},
aEE:function aEE(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aEG:function aEG(d,e){this.a=d
this.b=e},
c16(d,e){var x=new A.aHy(e),w=x.$1(d),v=B.wt(d),u=v instanceof B.R?w.eq(x.$1(v)):w
return u.c-u.a>0&&u.d-u.b>0?u:null},
Ov:function Ov(d,e,f,g){var _=this
_.w=d
_.x=e
_.z=_.y=!1
_.a=f
_.L$=0
_.S$=g
_.a9$=_.ae$=0},
aHx:function aHx(d){this.a=d},
aHy:function aHy(d){this.a=d},
n0:function n0(d,e,f){this.e=d
this.c=e
this.a=f},
Wx:function Wx(d,e,f,g){var _=this
_.J=d
_.G$=e
_.dy=f
_.b=_.fy=null
_.c=0
_.y=_.d=null
_.z=!0
_.Q=null
_.as=!1
_.at=null
_.ay=$
_.ch=g
_.CW=!1
_.cx=$
_.cy=!0
_.db=!1
_.dx=$},
bLE(d){return new A.a6D(d,0,!0,null,null,B.a([],y.fP),$.ai())},
a6D:function a6D(d,e,f,g,h,i,j){var _=this
_.as=d
_.ax=_.at=null
_.ay=!1
_.a=e
_.b=f
_.c=g
_.d=h
_.f=i
_.L$=0
_.S$=j
_.a9$=_.ae$=0},
aHA:function aHA(d){this.a=d},
aHz:function aHz(d){this.a=d},
aht:function aht(d,e,f,g,h,i,j,k){var _=this
_.S=d
_.k3=0
_.k4=e
_.ok=null
_.r=f
_.w=g
_.x=h
_.y=i
_.Q=_.z=null
_.as=0
_.ax=_.at=null
_.ay=!1
_.ch=!0
_.CW=!1
_.cx=null
_.cy=!1
_.dx=_.db=null
_.dy=j
_.fr=null
_.L$=0
_.S$=k
_.a9$=_.ae$=0},
bk6:function bk6(d){this.a=d
this.b=0},
bk7:function bk7(d,e){this.a=d
this.b=e},
aaf:function aaf(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aUg:function aUg(d){this.a=d},
aqS:function aqS(d,e,f){this.b=d
this.c=e
this.a=f},
aoH:function aoH(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=-1
_.f=g
_.a=h},
aaj:function aaj(d,e,f,g,h){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.a=h},
Zw:function Zw(d,e,f){var _=this
_.B=d
_.dy=e
_.b=_.fy=null
_.c=0
_.y=_.d=null
_.z=!0
_.Q=null
_.as=!1
_.at=null
_.ay=$
_.ch=f
_.CW=!1
_.cx=$
_.cy=!0
_.db=!1
_.dx=$},
bnT:function bnT(d,e){this.a=d
this.b=e},
c5z(){var x,w,v=B.I(y.F,y.U)
for(x=y.z,w=0;w<4;++w)v.u(0,D.uy[w],new B.bi(null,x))
return new A.V4(v)},
c73(d,e){var x,w,v,u,t=d.p2,s=B.cM(new B.ao(t,new A.bu7(e),B.ah(t).j("ao<1>")))
t=B.a([],y.b)
for(x=d.p3,w=x.length,v=0;v<x.length;x.length===w||(0,B.p)(x),++v){u=x[v]
if(u.cx===e)t.push(u)}return s==null&&t.length===0?null:new A.bu4(e,s,t)},
aak:function aak(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
V3:function V3(d,e){this.c=d
this.a=e},
V4:function V4(d){var _=this
_.d=$
_.e=d
_.r=_.f=$
_.w=!1
_.c=_.a=null},
b5n:function b5n(d){this.a=d},
bu4:function bu4(d,e,f){this.a=d
this.b=e
this.c=f},
bu7:function bu7(d){this.a=d},
arf:function arf(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bu6:function bu6(d,e){this.a=d
this.b=e},
ard:function ard(d,e,f){this.c=d
this.d=e
this.a=f},
ap1:function ap1(d,e,f){this.c=d
this.d=e
this.a=f},
bpY:function bpY(d,e){this.a=d
this.b=e},
bpX:function bpX(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bpZ:function bpZ(d,e){this.a=d
this.b=e},
agP:function agP(d,e,f){this.e=d
this.c=e
this.a=f},
agQ:function agQ(d,e,f,g){var _=this
_.J=d
_.G$=e
_.dy=f
_.b=_.fy=null
_.c=0
_.y=_.d=null
_.z=!0
_.Q=null
_.as=!1
_.at=null
_.ay=$
_.ch=g
_.CW=!1
_.cx=$
_.cy=!0
_.db=!1
_.dx=$},
HL:function HL(d,e,f,g,h){var _=this
_.e=d
_.f=e
_.r=f
_.c=g
_.a=h},
acU:function acU(d,e,f,g,h,i){var _=this
_.J=d
_.aa=e
_.aK=f
_.G$=g
_.dy=h
_.b=_.fy=null
_.c=0
_.y=_.d=null
_.z=!0
_.Q=null
_.as=!1
_.at=null
_.ay=$
_.ch=i
_.CW=!1
_.cx=$
_.cy=!0
_.db=!1
_.dx=$},
b0d:function b0d(d){this.a=d},
aaU:function aaU(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aWT:function aWT(){},
aWU:function aWU(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aWS:function aWS(d,e){this.a=d
this.b=e},
anh:function anh(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
blY:function blY(d,e){this.a=d
this.b=e},
blW:function blW(d){this.a=d},
a2E:function a2E(d,e,f){this.c=d
this.d=e
this.a=f},
av7:function av7(d,e,f,g,h,i,j,k,l,m){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m},
aec:function aec(d,e){this.c=d
this.a=e},
wW:function wW(d,e){this.d=d
this.a=e},
aos:function aos(d){var _=this
_.d=d
_.r=_.f=_.e=!1
_.c=_.a=null},
boz:function boz(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
boA:function boA(d){this.a=d},
boB:function boB(d){this.a=d},
boC:function boC(d,e){this.a=d
this.b=e},
boE:function boE(){},
boD:function boD(d,e,f){this.a=d
this.b=e
this.c=f},
j0:function j0(d,e){this.a=d
this.b=e},
a30:function a30(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
_.a=n},
aw4:function aw4(){},
aw3:function aw3(d,e){this.a=d
this.b=e},
aw5:function aw5(d){this.a=d},
aw6:function aw6(d){this.a=d},
aw7:function aw7(d,e){this.a=d
this.b=e},
Xx:function Xx(d,e){this.c=d
this.a=e},
Cx:function Cx(d,e){this.c=d
this.a=e},
V5:function V5(d,e,f){this.c=d
this.d=e
this.a=f},
afj:function afj(){this.d=$
this.c=this.a=null},
b5q:function b5q(d){this.a=d},
b5o:function b5o(d){this.a=d},
b5p:function b5p(d){this.a=d},
Uh:function Uh(d,e){this.c=d
this.a=e},
adx:function adx(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
b1A:function b1A(d){this.a=d},
aiQ:function aiQ(d,e,f){this.c=d
this.d=e
this.a=f},
bhl:function bhl(d,e,f){this.a=d
this.b=e
this.c=f},
abq:function abq(d){var _=this
_.a=null
_.L$=0
_.S$=d
_.a9$=_.ae$=0},
abs:function abs(d,e,f,g,h,i,j,k,l,m){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.z=l
_.a=m},
XR:function XR(d,e){this.c=d
this.a=e},
XT:function XT(d,e,f,g){var _=this
_.d=$
_.e=d
_.f=e
_.r=f
_.x=_.w=$
_.y=g
_.c=_.a=null},
bkg:function bkg(d){this.a=d},
bke:function bke(d){this.a=d},
bkf:function bkf(d,e){this.a=d
this.b=e},
abr:function abr(d,e){this.c=d
this.a=e},
aj3:function aj3(d,e){this.c=d
this.a=e},
bRV(d,e){var x,w=d.r
w.toString
x=d.y
if(x==null)x=0
return d.y6(w*e,x*e)},
bTA(d,e){var x,w=null,v=B.dk(w,w,w,w,B.aT(w,w,w,w,w,w,w,w,w,e,d),C.ae,C.X,w,C.ca,C.ak)
v.cU()
x=v.b.a.c.gn1()
v.i()
return x},
Kc(d,e,f,g,h){var x,w,v,u,t,s,r,q,p=null,o=B.dk(p,p,p,p,B.aT(p,p,p,p,p,p,p,p,p,e,d),C.ae,C.X,p,g,C.ak)
o.cU()
x=o.b.a.c.gn1()
if(x>f){e=A.bRV(e,Math.max(0,f-1)/x)
o.sii(B.aT(p,p,p,p,p,p,p,p,p,e,d))}o.jf(f)
w=o.b
v=w.c
w=w.a.c.gb2()
u=new B.y(v,w)
t=o.kY().length
if(h&&t>1){s=o.b.a.c.gn1()
for(r=f;r-s>2;){q=(s+r)/2
o.jf(q)
if(o.kY().length>t)s=q
else r=q}u=new B.y(r,w)}o.i()
return new B.alc(u,e)},
fI:function fI(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
a_T:function a_T(){this.c=this.a=null},
btf:function btf(d){this.a=d},
asx:function asx(){},
ci(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v){return B.K5(d,e,f,g,h,i,j,"Comfortaa",k,l,m,n,B.aS([C.od,new B.cQ("de814fc0e38c179e2a26f9ca1d578d6347e209436b02176713d7f94448d29ad4",109976),C.i1,new B.cQ("dbc6e401cec88236b5a768669a49d3dacbb8ae3efa717c031b8bbbdf38da92fa",109976),C.oe,new B.cQ("6f903ca8cb6ffdcd21ac7c7673eb4d3fde5b0208ac1cfc723bc27d5a7bcd9d08",110028),C.of,new B.cQ("b26509645900650134a239738515e76809818b4492b8c8b0130af443813b168e",110116),C.og,new B.cQ("1d5e9b0471c85f9a0cb2757591b404371bff9dc3141879ff12bdaaf755313db0",110148)],y.V,y.r),o,p,q,r,s,t,u,v)},
ck(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v){return B.K5(d,e,f,g,h,i,j,"Gloock",k,l,m,n,B.aS([C.i1,new B.cQ("5366303cf8d29ddead0fd6181cb2942b243079ea53e009042f7cb716ed46d916",64052)],y.V,y.r),o,p,q,r,s,t,u,v)},
cl(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v){return B.K5(d,e,f,g,h,i,j,"JosefinSans",k,l,m,n,B.aS([C.C0,new B.cQ("5fbff1db6f1d613c45ffec339d81381b0394d0c0e8b53302e59eb4143a0a05fd",57624),C.u1,new B.cQ("e73af8fdac35f394aa4594a4cf7a7e22762ca7d43226acedf813c6ec2e6c159a",57796),C.od,new B.cQ("ed95acdb0e728ac8eecce072833e87d9764cf805c4a5de13bbea5992ded4f980",57820),C.i1,new B.cQ("4f36ad3fad5a8bd34a1c7e47c266e1f0ce23df93131c02079ac7dad9abc8e7d6",57820),C.oe,new B.cQ("dbf085d3ba22a3001db858d4f06c8ca6f75a7be5c47efbbca5b237e1d0e6f15b",57860),C.of,new B.cQ("0f2e625b905d42fd6e95e622810704c82a827f423674ffec5ec9c132a12caf88",57856),C.og,new B.cQ("22b2e1768321c2385a2ce2311b935ea4dbf754492de6754ff0dcbca41640dc16",57696),C.C1,new B.cQ("a5e4dc04b6e8ff4acb725bd48ea0f455a4998d6f95886b2bfafe70a5e7d66a07",61840),C.C2,new B.cQ("59621fc450f597bec66f779b65932956350a9e4c04e12d5b2a86fbc613d00c84",62116),C.C3,new B.cQ("55d3bdbf386a6a04ae930854b67b5fb8b10200f53266ef68c511051848d90bbc",62076),C.C4,new B.cQ("617c71c81b2b863bf7b93079496e8b99a3da62f234c7d4aba6311c44aa9f3acc",62076),C.C5,new B.cQ("574743f1af3a2b81c7ec0d56dcad0f0859b0d32b77fd0c75c043a55dc4f11e7a",62228),C.C6,new B.cQ("b33c79da6fbc5a673bdb1324e35868d08cc3d46ba6a13d85d148329fae65b1cc",62240),C.C7,new B.cQ("e46b28542f37acb2f4b4ace85a4ee12fb4ec4956712b83d9e3148be45c6ac06b",61988)],y.V,y.r),o,p,q,r,s,t,u,v)},
cm(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v){return B.K5(d,e,f,g,h,i,j,"LibreCaslonDisplay",k,l,m,n,B.aS([C.i1,new B.cQ("b6d8af94b1b021b7e66456850a9cd86b6a4879bbab0001030f984a105a9069b3",63516)],y.V,y.r),o,p,q,r,s,t,u,v)},
co(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v){return B.K5(d,e,f,g,h,i,j,"Marcellus",k,l,m,n,B.aS([C.i1,new B.cQ("36c13b60ee87cb37ef9f50b17e4b088e0f71900a0eea8463e8473fadf8911c32",42872)],y.V,y.r),o,p,q,r,s,t,u,v)},
cbU(d,e,f){var x=new A.Er(d,e,C.b.q(f.a3(14)/14,1,1.3)).gl9()
return new B.j(x.a,x.b)},
cbV(d,e,f,g,h,i,j,k,l){return new A.MU(d,e,g,l,f.c,h,k,j,f.b,f.a,i,null)}},D
J=c[1]
B=c[0]
C=c[2]
E=c[7]
G=c[11]
F=c[10]
A=a.updateHolder(c[3],A)
D=c[9]
A.ab7.prototype={
aW(d){var x=new A.amD(null,!0,null,B.aB())
x.aU()
return x}}
A.amD.prototype={
bL(){var x,w=this
w.a_C()
x=w.G$
if(x!=null)x.co(y.eZ.a(B.O.prototype.ga8.call(w)),!0)
x=w.G$
x=x==null?null:x.dy
w.dy=x==null?C.q1:x},
dz(d,e){},
a0(d,e){var x,w=this.G$
if(w==null)x=null
else{x=w.dy
x=x==null?null:x.w}if(x===!0){w.toString
d.dV(w,e)}},
v6(d,e,f){var x=this.G$
return x!=null&&x.dy.r>0&&x.YS(d,e,f)}}
A.arT.prototype={
aN(d){var x
this.e6(d)
x=this.G$
if(x!=null)x.aN(d)},
aH(){this.dZ()
var x=this.G$
if(x!=null)x.aH()}}
A.arU.prototype={
q2(){var x,w=this
if(w.po$)return
w.po$=!0
x=w.y
if(x!=null)x.r.push(w)
w.Pd()}}
A.arV.prototype={}
A.Np.prototype={}
A.tq.prototype={}
A.pA.prototype={
Z(){return new A.U_()}}
A.U_.prototype={
b1F(d){var x
this.e=d
x=this.d
if((x==null?null:x.b)===d||d<=0||!isFinite(d))return
$.U0.N(0,this)
A.bOM()},
azG(){var x,w=this,v=w.d
v=v==null?null:v.b
x=w.e
if(v===x)return
v=w.a
w.P(new A.b0f(w,A.c9g(v.c,v.d,x)))},
aO(d){var x,w=this
w.aY(d)
x=w.a
if(d.c===x.c&&d.d===x.d)return
x=w.d
if(x!=null)x.a.i()
w.d=null},
i(){$.U0.O(0,this)
var x=this.d
if(x!=null)x.a.i()
this.aj()},
n(d){var x,w=this.a.e
A:{if(w!=null){x=this.a3F(d,w)
break A}x=B.bp(new A.b0g(this))
break A}return x},
a3F(d,e){var x,w,v,u=null,t=this.a
t.toString
x=t.d
if(e.gag(0))w=0
else{if(t.c.fx){t=A.JY(x)
v=new B.y(t.d-t.b,t.c-t.a)}else{t=A.JY(x)
v=new B.y(t.c-t.a,t.d-t.b)}w=Math.min(e.a*0.96/v.a,e.b*0.94/v.b)}this.b1F(w*Math.min(B.N(d,C.bD,y.l).w.b,3))
return B.bo(u,u,u,new A.adl(this.d,w,u),e)}}
A.adl.prototype={
a0(d,e){var x,w,v,u,t,s,r=this.b
if(r==null)return
x=r.a
w=r.b
v=x.c
u=x.d
t=this.c
t=B.d3(e.hE(C.j),u*t/w,v*t/w)
$.n()
s=B.m()
s.Q=C.aS
d.ho(x,new B.i(0,0,v,u),t,s)},
aZ(d){return!J.k(d.b,this.b)||d.c!==this.c}}
A.KA.prototype={
Z(){return new A.U1(B.t4(!0,"Ficha del animal",!1,C.fG),B.d_(!0,"T\xedtulo",!0,!0,null,null,!0))},
vv(){return this.f.$0()}}
A.U1.prototype={
am(){this.aM()
$.a8.ok$.push(new A.b0i(this))},
i(){this.e.i()
this.d.i()
this.aj()},
az2(d,e){if(!e.b.k(0,C.cK))return C.aD
if(e instanceof B.fQ)this.a.vv()
return C.b0},
n(d){var x,w,v=this,u=null,t={}
t.a=t.b=t.c=t.d=null
x=v.a
x.toString
w=x.c
t.d=w
t.c=x.d
t.b=x.e
t.a=x.f
return B.z7(!1,B.al(u,u,u,B.bp(new A.b0h(t,v,d.ai(y.w).f)),!0,u,u,u,!1,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,"Ficha del animal: "+w.c,u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u,u),u,!0,u,v.d,u,v.gaz1(),u)}}
A.aqR.prototype={
a0(d,e){var x=e.a,w=e.b,v=d.a
v.clipRect(B.b6(new B.i(0,0,0+x,0+w)),$.da()[1],!0)
v.translate(x*0.27,w*0.38)
d.hv(x*0.8,w*0.9)
w=D.Ob.bv(1)
$.n()
x=B.m()
x.saf(new B.hs(C.Q,0.5,C.o,null,0,this.b,D.anb,null).eG(D.Ob))
d.b7(w,x)},
aZ(d){return d.b!==this.b}}
A.aea.prototype={
n(d){return B.bT(new A.b3H(),null,"Cerrar la ficha",44,null,!1,this.c,22,C.aj,null)}}
A.aek.prototype={
n(d){var x,w,v,u=this,t=null,s=u.f,r=s.b,q=s.a,p=0+q.a,o=0+q.b,n=r.aR(new B.i(0,0,p,o)),m=(n.c-n.a)*0.04
n=u.c
x=u.e
w=new A.ajT(n,x,s,t)
o=r.aR(new B.i(0,0,p,o))
v=new A.apq(n,u.d,x,o.c-o.a,u.r,t)
s=y.p
return B.b7(q)===C.D?B.S(B.a([w,v],s),C.C,t,C.f,C.i,m,C.k):B.au(B.a([B.be(w,46),B.be(v,54)],s),C.p,C.f,C.i,m,t)}}
A.ajT.prototype={
n(d){var x,w=null,v=this.c,u=this.d.b.h(0,v.z),t=this.e,s=t.a
t=t.b.aR(new B.i(0,0,0+s.a,0+s.b))
x=t.d-t.b
t=B.b7(s)===C.D?x*0.3:Math.min(x*0.46,400)
s=u==null
t=B.a([new B.a9(w,t,s?w:new A.pA(v,u,w,w),w),C.cf],y.p)
if(!s)t.push(new A.aeJ(v,u,w))
return B.S(t,C.C,w,C.f,C.i,0,C.k)}}
A.aeJ.prototype={
n(d){var x,w,v,u=null,t=d.ai(y.w).f.q0(13,D.rz),s=this.d,r=s.d,q=s.e,p=this.c,o=p.as,n=p.at,m=B.a([],y.s)
if(o!=null)m.push("Es de un pariente, "+o+".")
m.push(n==null?"El color no se conoce: es una propuesta.":n)
x=C.c.aC(m," ")
if(q.length===0)return B.A("Silueta: "+r+". "+x,u,u,u,u,u,t,C.az,u,u,u)
w=B.bTu(q)
m=y.p
v=B.a([B.A("Silueta:",u,u,u,u,u,t,u,u,u,u)],m)
if(r.length!==0)v.push(A.bNJ(r,",",D.rz,r,s.f,"Ver la original en PhyloPic"))
if(w!=null)v.push(A.bNJ(q,",",D.rz,"Licencia "+q,w,"Ver la licencia"))
else v.push(B.A(q+",",u,u,u,u,u,t,u,u,u,u))
v.push(B.A("coloreada por nosotros.",u,u,u,u,u,t,u,u,u,u))
return E.Ma(B.S(B.a([B.cK(C.mT,v,C.bZ,C.V,u,C.S,0,4),B.A(x,u,u,u,u,u,t,u,u,u,u)],m),C.r,u,C.f,C.i,0,C.k),u,C.az)}}
A.apq.prototype={
n(d){var x,w,v=this,u=null,t=d.ai(y.w).f,s=v.c,r=s.c,q=s.b,p=s.Q,o=C.b.q(v.f*0.039,30,50),n=t.a.ay,m=t.ov(16,n,C.bd),l=y.R,k=B.a([],l)
if(!C.e.cj(q,r))k.push(B.aT(u,u,u,u,u,u,u,u,u,D.aWF,r+" \xb7 "))
k.push(B.aT(u,u,u,u,u,u,u,u,u,D.aVE,q))
x=v.d
k.push(B.aT(u,u,u,u,u,u,u,u,u,u," \xb7 "+s.d+" \xb7 "+x.b))
w=y.p
x=B.a([B.fl(B.aT(k,u,u,u,u,u,u,u,u,m,u),u,u,u,u,u,u,u,u),C.cQ,B.cX(!1,u,B.al(u,u,u,new A.fI(s.e,t.zN(o,1.08).y3(o*-0.012),!0,!1,u),!1,u,u,u,!1,u,!1,u,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u),u,u,u,v.r,!0,u,u,u,u,u,u),C.bI,new A.WI(B.A(s.f,u,u,u,u,u,t.zH(16),u,u,u,u),u),C.eB,new A.ag_(s,x,u),C.eB,new A.a2E(s,v.e,u)],w)
if(p!=null){m=B.b4(16)
k=t.zH(16)
x.push(new A.WI(new B.bd(new B.as(F.zN,u,u,m,u,u,C.A),C.Y,new B.Y(D.a9a,new B.a9(1/0,u,B.fl(B.aT(B.a([B.aT(u,u,u,u,u,u,u,u,u,B.iw(u,u,n,u,u,u,u,u,u,u,u,u,u,u,C.cn,u,u,!0,u,u,u,u,u,u,u,u),"Ojo. "),B.aT(u,u,u,u,u,u,u,u,u,u,p)],l),u,u,u,u,u,u,u,u,k,u),u,u,u,u,u,u,u,u),u),u),u),u))}n=s.fy
if(n.length!==0)x.push(B.au(B.a([new B.bv(C.dR,new B.ba(C.Q,1,1,B.A("Fuentes:",u,u,u,u,u,t.q0(13,D.fU),u,u,u,u),u),u),B.be(new A.wX(n,D.fU,u),1)],w),C.p,C.f,C.i,6,u))
return B.S(x,C.p,u,C.f,C.i,0,C.k)}}
A.WI.prototype={
n(d){var x=B.an(d,C.x)
x=x==null?null:x.gak()
return new B.bv(new B.a7(0,(x==null?C.u:x).a3(605),0,1/0),this.c,null)}}
A.ag_.prototype={
n(d){var x,w,v=null,u=this.c,t=u.r,s=u.ay,r=u.x,q=u.y,p=C.e.aE(t,0,1).toUpperCase()+C.e.bU(t,1),o=A.cdg(u,this.d),n=A.a1I(u.ax),m=s==null,l=m?p:A.fA(s.a,0)+"\u2013"+A.fA(s.b,0)+" m"
if(!m)m=C.e.bo(p+". "+r)
else m=r.length===0?"La profundidad exacta no se conoce.":r
x=q.length===0?"No consta en las fuentes consultadas.":q
switch(u.cy.a){case 0:w="Mucho: hay f\xf3siles completos o estudios que coinciden."
break
case 1:w="Bastante: parte sale de parientes o de f\xf3siles incompletos."
break
case 2:w="Poco: los expertos no se ponen de acuerdo."
break
default:w=v}w=B.a([new A.up("Tama\xf1o",u.w,n,D.ep,v),new A.up("D\xf3nde viv\xeda",m,l,D.ep,v),new A.up("Qu\xe9 com\xeda",x,v,D.ep,v),new A.up("Hasta qu\xe9 punto es seguro",w,v,D.ep,v)],y.fI)
if(o.length!==0)w.push(new A.up("Cu\xe1ndo vivi\xf3",o,v,u.go,v))
return B.bp(new A.b8n(w))}}
A.up.prototype={
n(d){var x,w=this,v=null,u=d.ai(y.w).f,t=y.p,s=B.a([B.A(w.c,v,v,v,v,v,u.ov(14,D.a4s,C.bd),v,v,v,v)],t),r=w.e
if(r!=null)s.push(new A.fI(r,u.a1o(27),!1,!1,v))
x=w.d
if(x.length!==0)s.push(B.A(x,v,v,v,v,v,u.zH(15),v,v,v,v))
return B.S(B.a([new B.jI(B.S(s,C.p,v,C.f,C.i,0,C.k),v),new A.wX(w.f,D.fU,v)],t),C.p,v,C.f,C.i,0,C.k)}}
A.KB.prototype={
Z(){return new A.U2(B.lr(0,!0,null,null))}}
A.U2.prototype={
am(){var x,w,v=this
v.aM()
x=v.c
x.toString
x=B.Af(x)
if(x==null)x=null
else{w=v.c
w.toString
w=x.aoz(w,"eras: animales por tama\xf1o")
x=w}v.f=x===!0
v.d.a_(v.gaz4())},
aO(d){this.aY(d)
if(d.c===this.a.c)return
$.a8.ok$.push(new A.b0n(this))},
i(){this.d.i()
this.aj()},
az5(){var x,w=this,v=w.d.gbc().at
v.toString
x=v>16
if(x===w.e)return
w.e=x
w.a.r.$1(x)},
agq(){if(this.c!=null&&this.d.f.length!==0)this.d.eV(0)},
az7(d){var x,w=this,v=w.f
v===$&&B.b()
if(d===v)return
v=w.c
v.toString
v=B.Af(v)
if(v!=null){x=w.c
x.toString
v.apY(x,d,"eras: animales por tama\xf1o")}w.P(new A.b0l(w,d))
w.agq()},
n(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h={}
h.a=h.b=h.c=h.d=null
x=j.a
x.toString
w=h.d=x.c
v=x.d
h.c=v
u=h.b=x.e
t=x.f
h.a=t
s=d.ai(y.w).f
h.e=null
r=u.gWo()
q=r.d
h.e=q
x=u.a
p=x.a
o=Math.max(0,(p-r.gea()-1600)/2)
n=u.gWo().a+o
m=u.gWo().c+o
l=w.w===D.jl?"este mar helado":"el "+w.c
x=u.b.aR(new B.i(0,0,0+p,0+x.b))
x=B.al(i,i,i,new A.fI("Qui\xe9n viv\xeda en "+l,s.F5(C.b.q((x.c-x.a)*0.044,32,54)),!0,!1,i),!1,i,i,i,!1,i,!1,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i)
p=j.f
p===$&&B.b()
k=y.p
p=B.cK(C.hB,B.a([x,new A.ap2(p,j.gaz6(),i)],k),C.x_,C.V,i,C.S,10,24)
h=j.f?new B.hG(new A.aaU(w,v,u,t,i),i):new A.ab7(new A.b0m(h),i)
return B.al(i,i,i,B.E0(j.d,i,D.b35,!1,B.a([new B.oW(new B.P(n,r.b,m,16),new B.hG(p,i),i),new B.oW(new B.P(n,0,m,q),h,i)],k)),!0,i,i,i,!1,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,"Animales de la era",i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i)}}
A.ap2.prototype={
n(d){var x,w,v,u,t,s,r=null,q=d.ai(y.w).f,p=B.N(d,C.z,y.l).w.ax?C.t:C.ab,o=B.b4(26),n=B.a([],y.p)
for(x=this.c,w=0;w<2;++w){v={}
u=D.apd[w]
v.a=v.b=null
t=u.a
v.b=t
s=u.b
v.a=s
n.push(new B.tV(s,new A.bq_(v,this),new A.bq0(v,this,p,q),C.eY,t===x,r,r,22,44,r))}return B.al(r,r,r,new B.bd(new B.as(C.nw,r,r,o,r,r,C.A),C.Y,new B.Y(C.fY,B.cK(C.S,n,C.aV,C.V,r,C.S,0,0),r),r),!0,r,r,r,!1,r,!0,r,r,r,r,r,r,r,r,r,r,r,r,"Ver por",r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)}}
A.W0.prototype={
Z(){return new A.W1()}}
A.W1.prototype={
ga4B(){var x=this.e
x===$&&B.b()
return x},
cW(){return this.d=null},
n(d){var x,w,v,u,t={}
t.a=t.b=t.c=t.d=t.e=null
x=this.a
x.toString
t.e=x.c
t.d=x.d
w=x.e
t.c=w
t.b=x.f
t.a=x.r
v=w?8:10
x=B.an(d,C.x)
u=x==null?null:x.gak()
if(u==null)u=C.u
x=d.ai(y.D)
if(x==null)x=C.d7
return B.bp(new A.bb2(t,this,d.ai(y.w).f,u,x.w,v))},
az3(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n=this,m={},l=n.a,k=l.c.p3,j=l.e
if(j)x=g>1.35?1:2
else x=Math.max(1,C.b.dt(d+e,186*Math.max(1,g)+e))
w=(j?11:14)+1
v=48*Math.max(1,g)
n.r=(d-e*(x-1))/x
m.a=0
u=B.aJ(y.o)
l=B.a([],y.bB)
for(t=B.bb(k,0,y.T),s=J.a2(t.a),t=t.b,r=new B.b2(s,t);r.p();){q={}
p=r.c
p=p>=0?new B.j(t+p,s.gC()):B.X(B.ay())
q.a=q.b=null
q.b=p.a
q.a=p.b
l.push(new A.baY(q,m,n,k,x,u,e,w,f,v,j).$0())}n.e=l
l=n.f=C.c.eH(n.ga4B(),0,new A.baZ())
t=j?172:196
n.w=Math.max(t,m.a)
if(j||l===0)return
o=Math.floor((n.a.f+e)/l-e)
if(o>=m.a)n.w=Math.min(n.w,o)}}
A.adW.prototype={
n(d){var x,w,v,u=this,t={},s=d.ai(y.w).f,r=u.c,q=r.cx.a,p=s.a.CW,o=p[q<2?0:1],n=p[q<1?1:2]
p=u.f
x=p?11:14
w=p?10:12
t.a=t.b=null
v=A.bSr(s,r,u.e,p)
t.b=v.a
t.a=v.b
return B.bT(new A.b2Z(t,u,o,n,x,w),null,r.c+". "+(A.a1I(r.ax)+". "+r.e),44,null,!1,u.w,18,C.aj,null)}}
A.aiH.prototype={
n(d){var x=this.c&&!B.N(d,C.z,y.l).w.ax?1:0
return B.hH(new A.bgq(),this.d,C.fW,C.cm,null,null,new B.aN(null,x,y.t),y.i)}}
A.ars.prototype={
am(){this.aM()
$.ch.cs$.a.N(0,this.gd8())},
i(){$.ch.cs$.a.O(0,this.gd8())
this.aj()}}
A.a34.prototype={
An(d){return this.aRj(d)},
aRj(a8){var x=0,w=B.F(y.H),v=this,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7
var $async$An=B.G(function(a9,b0){if(a9===1)return B.C(b0,w)
for(;;)switch(x){case 0:a6=a8.ai(y.w).f
a7=B.iP(a8,!1).d
a7===$&&B.b()
a7=a7.gah().c.gac()
a7.toString
u=y.B
u.a(a7)
t=a8.gac()
t.toString
u.a(t)
u=B.c2(t.b9(a7),C.j)
t=t.gE()
s=u.a
u=u.b
r=u+t.b
q=v.e
p=a7.gE().b-q.d-r-6-8
o=u-q.b-6-8
q=v.d
n=(q.length+1)*44+12
m=p<Math.min(n,300)&&o>p
l=Math.min(n,420)
k=m?o:p
j=Math.min(l,k)
i=m?u-6-j:r+6
a7=a7.gE()
t=Math.max(s+t.a-s,200)
u=v.c
r=u==null?"":u
l=a6.a
k=B.DQ(l.ch.A(0.96),C.E)
h=B.b4(18)
g=B.a([],y.gx)
for(f=B.a([""],y.s),C.c.H(f,q),q=f.length,e=y.ab,d=a6.b,l=l.ay,a0=0;a0<f.length;f.length===q||(0,B.p)(f),++a0){a1=f[a0]
a2=a1.length===0
a3=a2?"Busca tu ciudad":a1
if(a1===u)a2=l
else a2=a2?D.fU:C.m
a4=new B.L(!0,a2,null,null,null,null,14,C.bd,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,C.dp,null,null)
g.push(new B.As(a1,44,D.a9j,new B.cc(a3,null,d?B.atm().$1$textStyle(a4):a4,null,null,null,null,null,null,null,null,null,null),null,e))}x=2
return B.t(B.bUj(C.cb,k,new B.a7(t,320,0,j),a8,12,r,g,C.nX,null,new B.qy(s,i,a7.a-s-1,0),null,null,null,"\xbfD\xf3nde estaba tu ciudad?",C.U,new B.fk(h,D.SP),C.ah,!1,y.N),$async$An)
case 2:a5=b0
if(a5!=null&&a8.e!=null){a7=a5.length===0?null:a5
v.f.$1(a7)}return B.D(null,w)}})
return B.E($async$An,w)},
n(d){var x=this,w=null,v=d.ai(y.w).f.a10(14,C.bd),u=x.c,t=u==null,s=t?"Busca tu ciudad":"\xbfD\xf3nde estaba tu ciudad? "+u
if(x.r)return new A.Rd(s,D.aaj,!t,!1,new A.aw8(x,d),w)
return B.bT(new A.aw9(u,v),w,s,44,w,!1,new A.awa(x,d),22,C.aj,w)}}
A.adY.prototype={
a0(d,e){var x=new B.ab($.n().r,C.n,null,null,B.a([],y.v)),w=e.a
x.t(new B.a4(w,0))
x.t(new B.a4(w/2,e.b))
x.t(new B.bE())
w=B.m()
w.r=C.l.gl()
return d.aB(x,w)},
aZ(d){return!1}}
A.a4Q.prototype={
V(){return"EraKind."+this.b}}
A.pX.prototype={
V(){return"EraLetters."+this.b}}
A.zC.prototype={
V(){return"LabelKind."+this.b}}
A.ta.prototype={
V(){return"Habitat."+this.b}}
A.yA.prototype={
V(){return"Certainty."+this.b}}
A.Ah.prototype={
V(){return"Pattern."+this.b}}
A.oX.prototype={}
A.hD.prototype={}
A.N8.prototype={}
A.aOd.prototype={}
A.tW.prototype={}
A.a4R.prototype={}
A.yU.prototype={}
A.fL.prototype={
gI(d){return this.ax}}
A.eW.prototype={
ga0T(){var x=this.cx
return x==null?C.c.ga6(this.CW):x},
gyD(){if(this.a!=="hoy"){var x=this.as
x=x!==540&&x!==690}else x=!1
return x}}
A.a7U.prototype={
gfK(){var x,w=this,v=w.x
if(v===$){x=new A.bk6(w.w).bdK().ao(w.c)
x.syz(w.r?C.pa:C.n)
w.x!==$&&B.af()
w.x=x
v=x}return v}}
A.DA.prototype={}
A.a4M.prototype={
gajq(){var x=B.a([],y.s),w=this.c.h(0,"hoy")
w=w==null?null:new B.bf(w,B.K(w).j("bf<1>"))
if(w!=null)C.c.H(x,w)
return x},
aiv(d){var x=this.a,w=C.c.d5(x,d)
return w<1?null:x[w-1]},
ajr(d,e){var x=e.a
x=x==="hoy"||x==="ultima-glaciacion"?"hoy":""+e.as
x=this.c.h(0,x)
return x==null?null:x.h(0,d)}}
A.a4L.prototype={
ap_(d,e){var x,w,v,u,t,s,r=this,q=r.c
if(q!=null)q.ap()
r.b.N(0,e.as)
q=d.a
x=C.c.d5(q,e)
w=B.a([],y.Y)
for(v=[x-1,x+1],u=0;u<2;++u){t=v[u]
if(t>=0&&t<q.length)w.push(q[t].as)}q=y.dD
s=B.a5(new B.ao(w,new A.aBC(r),q),q.j("T.E"))
if(s.length===0)return
r.c=B.bC(D.a7X,new A.aBD(r,s))},
a6X(d){var x,w,v,u
this.b.N(0,d)
for(x=["r","c","t"],w=""+d,v=this.a,u=0;u<3;++u)v.eh("assets/eras/"+x[u]+C.e.fa(w,3,"0")+".webp").Sp()},
i(){var x=this.c
return x==null?null:x.ap()}}
A.apW.prototype={
apy(d,e){var x,w,v,u,t
if(d.gag(0))return null
x=this.a
w=x.zs(d)
v=w.a
u=w.b
t=new B.c((d.c-d.a)*(1+Math.abs(x.a))/2,(d.d-d.b)*(1+Math.abs(x.b))/2).gbB()/d.gcC()
x=B.m7(v,u,0)
x.mm(t,t,1,1)
x.ek(-v,-u,0,1)
return x},
k(d,e){if(e==null)return!1
return e instanceof A.apW&&e.a.k(0,this.a)},
gM(d){var x=this.a
return B.ag(x.gmJ(),x.gmq(),x.gmK(),C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a)}}
A.Eq.prototype={
Z(){return new A.afS()}}
A.afS.prototype={
n(d){var x=null,w=this.a
w.toString
return B.NT(w.c,C.Q,Math.max(1,C.b.bR(w.d*B.N(d,C.bD,y.l).w.b/120))*120,x,new A.b70(),!0,C.aS,C.kQ,new A.b71(this),!0,x,x,x)}}
A.MK.prototype={
Z(){return new A.afR(B.I(y.N,y.b8))}}
A.afR.prototype={
n(d){var x,w,v,u,t,s,r={}
r.a=r.b=r.c=r.d=null
x=this.a
x.toString
w=x.c
r.d=w
v=x.d
r.c=v
u=x.f
r.b=x.r
r.a=x.w
r.e=r.f=r.r=null
r.r=u.gaj5()
t=u.a
r.f=B.b7(t)===C.D||B.b7(t)===C.w
r.e=u.gd1()
s=d.ai(y.w).f.a
this.d.u(0,s.a,new B.IZ(v,w))
return new A.zb(s,x.e,new A.b6P(r,this),null)}}
A.agJ.prototype={
n(d){var x,w,v=this,u=null,t=d.ai(y.w).f,s=v.r,r=400*s,q=B.N(d,C.z,y.l).w.ax,p=v.e,o=p?C.p:C.dG,n=p?D.Bs:D.Bo,m=v.f,l=y.p,k=B.S(B.a([new A.vq(n,52,!1,m,u),new B.bd(new B.as(D.Ax,u,u,B.b4(16),u,u,C.A),C.Y,new B.Y(D.a8W,new A.fI(v.c.c,t.nn(C.b.q(15*s,15,18),C.l,1.25,C.bd),!1,!1,u),u),u)],l),o,u,C.f,C.J,10,C.k)
o=p?C.T:C.ap
n=m?1.05:1
x=q?C.t:C.cm
m=m?1:0.62
w=q?C.t:C.cl
n=B.e8(0,B.FB(o,B.yj(C.Q,B.hH(new A.baG(v,r/2+36*s,r),u,C.O,w,u,u,new B.aN(u,m,y.t),y.i),C.fW,x,n),r,r,u,u),u,0,0,0)
o=p?C.T:C.ap
m=p?20*s:0
s=p?0:20*s
return B.aD(C.G,B.a([n,new A.TZ(v.d,r*0.4,new B.ba(o,u,u,new B.Y(new B.P(m,0,s,0),B.ha(B.bp(new A.baH(k)),1.3),u),u),u)],l),C.y,C.am,u)}}
A.TZ.prototype={
n(d){return new B.de(new A.b0e(this),this.e,this.c.gWx(),null)}}
A.wX.prototype={
n(d){var x,w,v,u,t,s,r,q,p=this.c
if(J.lO(p))return C.a5
x=A.cb3(p)
p=B.a([],y.p)
for(w=B.bb(x,0,y.dd),v=J.a2(w.a),w=w.b,u=new B.b2(v,w),t=this.d;u.p();){s=u.c
s=s>=0?new B.j(w+s,v.gC()):B.X(B.ay())
r=s.b
q=r.b
s=s.a<x.length-1?",":""
p.push(new A.Sh(r.c,r.a,q.c,s,t,B.xa(q.e),null))}return new B.Y(D.a8N,B.cK(C.S,p,C.aV,C.V,null,C.S,0,4),null)}}
A.Sh.prototype={
n(d){var x=this
return B.bT(new A.aXc(x,d.ai(y.w).f),null,x.d,30,null,!1,new A.aXd(x),8,C.aj,x.e)}}
A.md.prototype={
n(d){var x=null,w=d.ai(y.w).f,v=this.c,u=v.b,t=v.c,s=v.d,r=t==null||t===0?"":", hace "+A.Kj(t),q=s.length===0?11:6,p=w.q0(16,D.z2),o=B.a([],y.R)
if(u!=null)o.push(B.aT(x,x,x,x,x,x,x,x,x,w.ov(16,D.z2,C.cn),u+r+". "))
o.push(B.aT(x,x,x,x,x,x,x,x,x,x,v.a))
return new B.Y(new B.P(0,0,0,q),B.S(B.a([B.fl(B.aT(o,x,x,x,x,x,x,x,x,p,x),x,x,x,x,x,x,x,x),new A.wX(s,D.fU,x)],y.p),C.p,x,C.f,C.J,0,C.k),x)}}
A.vp.prototype={
n(d){var x,w,v=this,u=null,t=d.ai(y.w).f,s=v.f,r=s===!0
if(r)x=C.m
else x=v.e?t.a.ay:u
w=x==null?C.m:C.dF
s=s==null?C.aj:C.kj
return B.bT(new A.aBJ(v,x,w,t),u,v.c,44,u,r,v.r,22,s,u)}}
A.vq.prototype={
n(d){var x=this,w=null,v=x.d,u=x.e,t=u?C.m:D.Ax,s=x.f,r=B.cW(s?C.l:C.ja,1)
if(u)u=C.dF
else u=s?C.H:C.l
return B.jP(new B.bd(new B.as(t,w,r,w,w,w,C.bF),C.Y,B.cx(new A.pW(x.c,u,v*0.45,w),w,w),w),v)}}
A.mV.prototype={
V(){return"EraIcon."+this.b}}
A.pW.prototype={
n(d){var x,w=this,v=w.c.c
A:{if(v!=null){x=new B.e9(v,w.d,w.e,1.5,0,null)
break A}x=B.jP(D.VF,w.e)
break A}return x}}
A.a4O.prototype={
n(d){var x=this.c?1:0,w=B.N(d,C.z,y.l).w.ax?C.t:C.bb
return B.hH(new A.aBN(this),this.e,C.fW,w,null,null,new B.aN(0,x,y.t),y.i)}}
A.IJ.prototype={
n(d){var x=B.b4(this.c)
return B.lU(x,B.lb(this.d,x))}}
A.Ky.prototype={
n(d){var x=this,w=null,v="Todas las eras",u=x.e,t={}
t.a=null
if(u!=null){t.a=u
return B.bT(new A.aui(t),w,v,44,x.d,!1,x.c,24,C.aj,w)}return B.ha(new A.IJ(23,B.bT(new A.auj(),w,v,46,x.d,!1,x.c,23,C.aj,w),w),1.3)}}
A.Rd.prototype={
n(d){var x=this,w=x.f?C.kj:C.aj
return B.bT(new A.aT2(x),null,x.c,44,null,x.e,x.r,22,w,null)}}
A.a4N.prototype={
n(d){var x=this,w=null,v=x.c,u=v.a
if(B.b7(u)===C.D||B.b7(u)===C.w)v=x.aEm(d)
else{v=v.lT(x.d)
v=B.fj(new A.IJ(28,new B.Y(D.aa_,B.au(x.b_D(5,23,13,21),C.C,C.f,C.i,0,w),w),w),w,v)}return B.ha(B.aD(C.G,B.a([v],y.p),C.q,C.a3,w),1.3)},
aEm(d){var x=null,w=this.d===D.cu?0:1,v=B.N(d,C.z,y.l).w.ax?C.t:C.ji
return B.hH(new A.aBK(this),x,C.bU,v,x,x,new B.aN(x,w,y.t),y.i)},
agg(d,e,f,g,h){var x,w,v,u,t,s=B.a([],y.p)
for(x=D.awT.gf7(),x=x.gab(x),w=this.d;x.p();){v={}
u=x.gC()
v.a=null
t=v.a=u.a
s.push(new B.eD(1,C.bc,new A.apR(t.c,u.b,t===w,h,d,g,e,f,new A.aBM(v,this),null),null))}return s},
b_D(d,e,f,g){return this.agg(d,e,f,0,g)}}
A.apR.prototype={
n(d){var x=this
return B.bT(new A.brx(x),null,x.c,44,null,x.e,x.z,x.f,C.fA,null)}}
A.C4.prototype={
n(d){var x,w=this,v=null,u=w.d,t=D.a2J.A(0.72*u),s=w.c,r=B.b4(s)
u=B.cW(C.lc.A(0.2*u),1)
x=B.N(d,C.z,y.l).w.ax?C.t:C.d8
return new B.bd(new B.as(t,v,u,r,v,v,C.A),C.Y,B.f8(w.f,C.y,v,v,C.O,new B.as(C.m.A(w.e),v,v,B.b4(s),v,v,C.A),x,v,v,v,v,v,v),v)}}
A.aa9.prototype={
n(d){var x,w,v,u=null,t=this.c,s=t.gj8()
t=t.a
t=B.b7(t)===C.D||B.b7(t)===C.w?12:22
x=this.e?1:0
w=B.N(d,C.z,y.l).w.ax?C.t:C.ab
v=this.d
return B.bh(u,B.bM(B.fZ(new B.bd(new B.as(u,u,u,u,u,new B.cB(C.a6,C.ac,C.o,B.a([v.A(0.92),v.A(0)],y.W),D.atB,u),C.A),C.Y,u,u),C.O,w,u,x),!0,u),s.d+t,u,0,0,0,u)}}
A.DX.prototype={
n(d){var x,w,v=null,u=this.c,t=u.a,s=B.b7(t)===C.D,r=u.gMl(),q=s?t.b-r.b+104:200
t=t.b
x=Math.min(q,t)
w=B.a([C.E.A(0)],y.W)
if(s)w.push(C.E.A(0.88))
w.push(C.E.A(s?1:0.72))
return B.bM(new B.ba(C.ac,v,v,new B.a9(1/0,x,new B.bd(new B.as(v,v,v,v,v,new B.cB(C.a6,C.ac,C.o,w,s?B.a([0,168/q,(q-t+r.d)/q],y.n):v,v),C.A),C.Y,v,v),v),v),!0,v)}}
A.t_.prototype={
gMD(){var x=this.b.a
return x},
gWx(){var x,w=this,v=w.d
if(v===$){x=B.a([w.b,w.c],y.A)
w.d!==$&&B.af()
v=w.d=new B.cT(x)}return v},
b64(d){var x,w,v,u,t,s,r,q,p=this.gMD()
if(p==null){x=this.c.x
x===$&&B.b()
return new B.pi(0,x)}w=p.a
v=p.d
u=p.e
t=p.f
if(t>0){s=0.34+d*0.075
r=A.pu(t,s,s+0.4)
x=A.Kf(r)
return new B.pi(1-C.aK.ao(r),x)}if(u>0||w.a==="hoy")return new B.pi(1,0)
s=d*0.05
q=A.pu(v,s,s+0.55)
return new B.pi(q*q*0.6,1-A.Kf(q))}}
A.zb.prototype={
Z(){return new A.VQ(null,null)},
i5(d,e){return this.e.$2(d,e)}}
A.VQ.prototype={
gR2(){var x,w=this,v=w.d
if(v===$){x=B.cu(C.qS,null,C.ab,null,1,w)
w.d!==$&&B.af()
w.d=x
v=x}return v},
gId(){var x=this.e
x===$&&B.b()
return new A.t_(x,this.a.d,this.gR2())},
gBh(){var x,w,v,u,t,s=this.a.d.a
A:{if(s==null){x=null
break A}w=s.a
v=s.b
u=s.e
t=s.f
x=u>0||t>0||w.a==="hoy"?v:w
break A}return x},
am(){var x,w=this
w.aM()
x=w.gBh()
w.e=x==null?w.a.c:x
w.f=w.gBh()!=null
w.r=w.gId()
w.a.d.a_(w.gR1())},
aO(d){var x,w,v=this
v.aY(d)
x=d.d
if(v.a.d!==x){w=v.gR1()
x.T(w)
v.a.d.a_(w)
v.r=v.gId()}if(v.gBh()==null){x=v.a.c
w=v.e
w===$&&B.b()
w=x.a===w.a
x=w}else x=!0
if(x)return
v.a.toString
x=v.c
x.toString
x=B.N(x,C.z,y.l).w
if(x.ax)return v.aao()
$.c7.th(new A.b9m(v))},
aao(){var x=this
x.e=x.a.c
x.r=x.gId()
x.gR2().m3(0)},
aEn(){var x,w=this,v=w.gBh(),u=v==null
if(u){x=w.e
x===$&&B.b()
x=x.a!==w.a.c.a}else x=!1
if(x)return w.P(w.gaan())
x=w.f
x===$&&B.b()
u=!u
if(x===u)if(u){u=v.a
x=w.e
x===$&&B.b()
x=u===x.a
u=x}else u=!0
else u=!1
if(u)return
w.P(new A.b9l(w,v))},
i(){var x=this
x.a.d.T(x.gR1())
x.gR2().i()
x.awq()},
n(d){var x,w=this.a
w.toString
x=this.r
x===$&&B.b()
return w.i5(d,x)}}
A.vJ.prototype={
n(d){return new B.de(new A.aGr(this),this.e,this.c.gWx(),null)}}
A.a0E.prototype={
i(){var x=this,w=x.aS$
if(w!=null)w.T(x.gdv())
x.aS$=null
x.aj()},
bE(){this.c1()
this.bV()
this.dw()}}
A.MM.prototype={
DO(){var x=this.b,w=null
if(x==null)x=w
else{x=x.gdu().ax
if(x==null)x=w
else{x.f=4
x=4}}return x},
H5(){var x,w,v=this,u=null
if($.c7.p3$!==C.hl){x=v.b
if(x==null)x=u
else{x=x.gdu().ax
x=x==null?u:x.gt2()}v.y.sl(x)}else{x=v.y.a
w=v.b
if(w==null)w=u
else{w=w.gdu().ax
w=w==null?u:w.gt2()}if(!J.k(x,w)){x=$.c7
x.ok$.push(new A.aBO(v))
x.yl()}}},
ji(d){var x=this,w=x.b
if((w==null?null:w.gdu().ax)!=null)return x.a9o(d)
x.xv()
x.a=d
x.R()
w=x.b
if(w!=null){w.ax=!0
w.iU()}},
fu(d,e){var x=this,w=C.b.q(e,1,3.4),v=new B.dX(C.b.q(d.a,-85,85),C.b.F(d.b+180,360)-180,C.b.q(w,1,24))
w=x.b
if((w==null?null:w.gdu().ax)!=null)return x.a9o(v)
w=x.b
w=w==null?null:w.gwn()
if(w!==!0)return x.ji(v)
x.xv()
x.c=new B.akL(x.a,v)
x.d=0
x.w=-3
w=x.b
if(w!=null){w.ax=!0
w.iU()}},
yA(d){return this.fu(d,1)},
a9o(d){var x=this.b.gdu().ax
if(x.y!=null)this.as=d
else x.c=d},
aq1(d){var x=this,w=x.b
return(w==null?null:w.gdu().ax)==null?x.ji(x.a.O7(x.JS(d))):null},
xv(){var x=this
x.c=null
x.e=C.j
x.w=x.f=0},
JS(d){var x=this.a.c
return C.b.q(x*d,1,Math.max(3.4,x))/this.a.c},
i(){var x,w=this
w.Q=!0
x=w.y
x.S$=$.ai()
x.L$=0
w.z.i()
w.bt()},
aEG(d,e,f,g,h){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=k.c
if(y.au.b(j)){x=j.a
w=j.b
v=Math.min((k.d+=d)/1.5,1)
u=v*v*(3-2*v)
if(v===1)k.c=null
t=x.a
s=x.b
r=C.b.F(w.b-s+180,360)
q=x.c
k.a=new B.dX(C.b.q(t+(w.a-t)*u,-85,85),C.b.F(s+(r-180)*u+180,360)-180,C.b.q(q+(w.c-q)*u,1,24))
k.R()}else if(!k.e.k(0,C.j)){p=Math.exp(-3.7*d)
k.a=k.a.Dc(k.e.a4(0,(1-p)/3.7),g)
k.R()
t=k.e.a4(0,p)
k.e=t
if(t.gbB()<5)k.e=C.j}t=k.f
if(t!==0){o=t*Math.exp(-11*d)
n=k.f
m=Math.abs(o)<0.002?n:n-o
k.f=n-m
t=Math.exp(m)
s=k.r
k.a=k.a.O8(k.JS(t),s,e,g)
k.R()}if(k.x)return
t=k.w+=d
if(!h||k.c!=null||t<=2.5)return
l=k.a
t=Math.min(d,0.1)
k.a=new B.dX(C.b.q(l.a,-85,85),C.b.F(l.b-t*2.2*24/f+180,360)-180,C.b.q(l.c,1,24))
k.R()}}
A.ML.prototype={
Z(){var x=null,w=B.a([],y.eu),v=$.ai()
return new A.Vp(new A.MN(w,new B.aZ(D.uI,v,y.cj),C.u,v),B.d_(!0,"EraGlobe",!0,!0,x,x,!1),C.K,B.aJ(y.q),x,x)}}
A.Vp.prototype={
gdu(){var x,w,v,u=this,t=u.d
if(t===$){x=u.a.c.a
w=u.gAC()
v=$.ai()
u.d!==$&&B.af()
t=u.d=new A.MP(x,w,D.k8,v)}return t},
gwF(){var x,w=this.e
if(w===$){x=y.q
w=this.e=new A.aBE(this.a.d,B.I(x,y.J),B.I(x,y.gl))}return w},
gwH(){var x=this.as
return x===$?this.as=this.a.w:x},
gAC(){var x,w=this.gwH()
A:{if(w!=null){x=w.a
x=new B.t9(x,x.k(0,C.ar)?0.42:0.47)
break A}x=new B.t9(this.a.r,0.455)
break A}return x},
gwn(){return this.a.Q&&!this.ay&&!this.ch},
am(){var x,w,v,u=this
u.awf()
x=u.jA(u.gaEI())
u.w!==$&&B.aU()
u.w=x
x=u.a
x.c.b=u
x.z.a_(u.gR4())
u.r.a_(u.gadh())
x=u.gdu()
x.a_(u.gaEp())
w=u.a
x.y=w.x
x.f=w.as?1:0
v=u.gwH()
if(v!=null){x.r=v.b
x.x=x.w=0}u.f.iS(u.a.y)
u.wG()},
wG(){var x=0,w=B.F(y.H),v,u=this,t,s,r,q,p,o,n
var $async$wG=B.G(function(d,e){if(d===1)return B.C(e,w)
for(;;)switch(x){case 0:u.ch=!1
t=u.a.f
s=u.abY(t,u.gaFz())
r=u.gwF().Dn(t)
if(u.a.c.z.a==null)u.Ja()
x=3
return B.t(A.Vq(u.a.d,"eras"),$async$wG)
case 3:q=e
x=4
return B.t(r,$async$wG)
case 4:p=e
if(u.c==null){x=1
break}o=u.gdu()
if(o.c!=null&&o.as!=null){v=p!=null&&u.a.f.a===t.a?u.qr():u.Ce()
x=1
break}if(q==null||p==null){u.Ce()
v=s===u.cx?u.a7k():null
x=1
break}n=u.cy
if(n!=null)n.ap()
u.ch=!1
o.c=B.yC(q.a,q.b,q)
o.iS(p)
o.R()
u.ax=!0
u.iU()
u.aEo()
if(u.a.f.a!==t.a)u.qr()
case 1:return B.D(v,w)}})
return B.E($async$wG,w)},
Ja(){var x=0,w=B.F(y.H),v,u=this,t,s
var $async$Ja=B.G(function(d,e){if(d===1)return B.C(e,w)
for(;;)switch(x){case 0:x=3
return B.t(A.Vq(u.a.d,"eras_sky"),$async$Ja)
case 3:s=e
if(u.c==null){x=1
break}t=u.a.c.z
if(t.a==null)t.a=s==null?null:B.yC(s.a,s.b,s)
u.Vq()
case 1:return B.D(v,w)}})
return B.E($async$Ja,w)},
abY(d,e){var x=this,w=x.cy
if(w!=null)w.ap()
x.cy=B.bC(C.jh,new A.b6X(x,d,e))
return++x.cx},
a7k(){var x=this,w=x.cy
if(w!=null)w.ap()
x.ch=!0
x.iU()
x.a.ax.$0()},
abh(){var x=this,w=x.cy
if(w!=null)w.ap()
w=x.gdu()
w.ay=null
w=w.ax
if(w!=null)w.e=!0
x.ax=!0
x.iU()
x.CW=!0
w=x.a
w.ay.$1(w.f)},
a6Y(d){var x=$.a8
x.ok$.push(new A.b6S(this,d))
x.yl()
return x},
aEo(){return this.a6Y(3)},
qr(){var x=0,w=B.F(y.H),v,u=this,t,s,r,q,p,o,n
var $async$qr=B.G(function(d,e){if(d===1)return B.C(e,w)
for(;;)switch(x){case 0:n=u.gdu()
if(!(n.c!=null&&n.as!=null)){v=u.wG()
x=1
break}t=u.a.f
s=u.abY(t,u.gaOQ())
u.a5W()
x=3
return B.t(u.gwF().Dn(t),$async$qr)
case 3:r=e
if(u.c==null){x=1
break}q=t.a
if(u.a.f.a!==q){v=u.Ce()
x=1
break}if(r==null){v=s===u.cx?u.abh():null
x=1
break}p=u.cy
if(p!=null)p.ap()
if(u.gwn()){u.a5W()
o=n.ax
if(o!=null)q=o.b.a===q
else q=!1
if(q){n.ay=r
o.d=!0}}else if(n.as!==r){n.a1L(r,u.a.Q)
u.a6Z()}u.Ce()
if(!u.a.Q)n.R()
u.ax=!0
u.iU()
if(!u.CW){x=1
break}u.CW=!1
u.a.ay.$1(null)
case 1:return B.D(v,w)}})
return B.E($async$qr,w)},
a5W(){var x,w,v,u,t=this,s=t.a.f,r=t.gdu(),q=r.ax
if(t.gwn())x=!(r.c!=null&&r.as!=null)
else x=!0
if(x)return
x=q==null
if(!x&&q.y==null){x=s.a
if(q.b.a!==x||q.e){r.ay=null
q.b=s
q.d=!1
q.e=x===q.a.a
r=s.dx
q.c=new B.dX(C.b.q(r.a,-85,85),C.b.F(r.b+180,360)-180,C.h.q(1,1,24))}}else if(x&&r.as.a.a!==s.a){w=t.a.c
x=r.as.a
v=w.a
u=w.as
if(u==null){u=w.c
u=u==null?null:u.b}if(u==null){u=s.dx
u=new B.dX(C.b.q(u.a,-85,85),C.b.F(u.b+180,360)-180,C.h.q(1,1,24))}r.m2()
r.ax=new A.aZK(x,s,u,v,D.aNH)
w.as=null
w.xv()
t.a6Z()}t.ax=!0
t.iU()},
a6Z(){var x=this
if(x.gwH()==null)return
x.as=null
x.z=x.gdu().b
x.Q=0
x.at=2.2
if(!x.gwn())x.R3()},
Ce(){var x=this.gwF(),w=this.gdu(),v=B.aJ(y.J),u=w.Q
if(u!=null)v.N(0,u)
u=w.as
if(u!=null)v.N(0,u)
w=w.ay
if(w!=null)v.N(0,w)
return x.bft(0,v,this.a.f)},
bh(){var x,w=this
w.bX()
x=w.c
x.toString
x=B.N(x,C.z,y.l).w.ax
w.ay=x
if(x)w.R3()
w.ax=!0
w.iU()},
aO(d){var x,w,v=this
v.aY(d)
x=v.a
w=d.c
if(x.c!==w){v.a7_(w)
x=v.a
x.c.b=v}w=d.z
if(x.z!==w){x=v.gR4()
w.T(x)
v.a.z.a_(x)}x=v.a.y
if(x!==d.y)v.f.iS(x)
if(v.a.f.a!==d.f.a)v.qr()
if(v.a.as&&!d.as)v.f.bfK()
x=v.gdu()
w=v.a
x.y=w.x
if(!w.r.k(0,d.r)){v.z=x.b
v.Q=0
if(x.w===1)v.at=0.9}if(v.ay||!w.Q)v.R3()
v.ax=!0
v.iU()},
i(){var x=this,w=x.cy
if(w!=null)w.ap()
x.a7_(x.a.c)
x.a.z.T(x.gR4())
w=x.w
w===$&&B.b()
w.i()
w=x.r
w.T(x.gadh())
w.i()
x.f.i()
x.gdu().i()
x.gwF().i()
x.awe()},
cW(){this.f.cW()
this.ax=!0
this.iU()},
a7_(d){if(d.b!==this)return
d.b=null
d.x=!1
d.xv()
d.H5()},
R3(){var x,w,v,u=this,t=u.a,s=t.as?1:0,r=t.Q?u.gdu().ax!=null:u.gdu().ghJ(),q=u.gwH()==null&&u.gdu().w<1
if(u.Q===1&&!q&&u.gdu().f===s&&!r)return
u.Q=1
t=u.gdu()
t.b=u.gAC()
t.f=s
if(q)t.w=1
if(r){x=u.a.c
w=t.ax
v=w!=null
if(v){x.a=w.c
x.R()}t.m2()
t.a=x.a
if(v)u.aau()
x.H5()}u.Vq()
t.R()},
agk(d){var x,w,v,u,t,s,r=this,q=r.a.c.z,p=r.gdu(),o=p.ax
if(r.y.gag(0))return
x=q.w
if(x<1)q.w=Math.min(x+d/1.25,1)
x=o==null
w=!x
if(w){v=o.gkr()
v=v>(o.gb4()===D.a8?0.12:0.4)&&!r.fy}else v=!1
if(v){v=r.fy=!0
u=q.w=0
q.y=o.gb4()!==D.a8?o.b.w===D.jl:v
v=B.a([],y.n)
for(t=o.b.ax,s=t.length;u<t.length;t.length===s||(0,B.p)(t),++u)v.push(0.35+0.65*t[u])
q.x=v}if(!w||o.y==null)r.fy=!1
q.b=p.a
w=p.b
v=r.y
q.c=new B.uz(w.a.aR(new B.i(0,0,0+v.a,0+v.b)).gan(),p.pH(v))
q.d=p.c!=null&&p.as!=null&&p.f===0?0.97:0
q.e=p.ga21()
q.f=p.d
p=x?null:o.Q
q.r=-(p==null?0:p)*3.141592653589793/180
q.R()},
Vq(){return this.agk(0)},
iU(){var x,w,v,u,t=this
if(t.a.Q)if(!t.ch){x=!0
if(!t.ax){w=!0
if(!(t.Q<1)){v=t.gdu()
u=v.f
if(u===(t.a.as?1:0))if(!(v.c!=null&&v.as!=null&&v.ghJ()))if(!(t.gwH()==null&&v.w<1)){v=t.a
if(!(v.c.z.w<1))if(!(!v.as&&t.f.ghJ())){w=t.a.c
w=w.c!=null||!w.e.k(0,C.j)||w.f!==0}}}if(!w){w=t.gdu()
w=w.c!=null&&w.as!=null&&!t.ay}else w=x}else w=x
x=w}else x=!1
else x=!1
w=t.w
w===$&&B.b()
if(x===(w.a!=null))return
if(x){t.x=null
w.h4()}else w.cd()},
aEK(){this.ax=!0
this.iU()},
aEJ(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=m.x
if(l==null)l=d
x=(d.a-l.a)/1e6
m.x=d
m.ax=!1
l=m.Q
if(l<1){m.Q=Math.min(l+x/m.at,1)
l=m.gdu()
w=m.z
if(w===$)w=m.z=m.gAC()
l.b=B.bL3(w,m.gAC(),C.bU.ao(m.Q))}v=m.a.as?1:0
l=m.gdu()
u=l.f
l.f=u+C.b.q(v-u,-x/0.4,x/0.4)
if(m.gwH()==null&&l.w<1)l.w=Math.min(l.w+x/2.2,1)
t=m.a.c
if(l.ax==null&&!m.y.gag(0)){u=l.b
s=m.y
u=u.a.aR(new B.i(0,0,0+s.a,0+s.b)).gan()
s=l.pH(s)
r=l.c!=null&&l.as!=null&&!m.ay
q=l.as
q=q==null?null:q.a.z
t.aEG(x,u,q==null?24:q,s,r)}l.a=t.a
if(l.c!=null&&l.as!=null){if(!m.ay)l.d=l.d+Math.min(x,0.1)
u=l.ax
s=u==null
r=Math.min(x,0.1)
u=s?null:u.b.a
l.asg(r,u!==m.a.f.a)
if(!s){t.a=l.a
t.R()
if(l.ax==null)m.aau()
t.H5()}m.Ce()
if(x<=0.034||l.d<3)m.db=Math.max(0,m.db-1)
else if(++m.db>40&&l.e>0.5){l.e=Math.max(l.e*0.75,0.5)
m.db=0}if(!m.a.as&&!m.y.gag(0)){u=l.a
s=l.b
r=m.y
s=s.a.aR(new B.i(0,0,0+r.a,0+r.b)).gan()
r=l.pH(r)
q=m.y
p=m.a
o=p.z.a
if(o==null)o=C.ia
p=p.f
n=l.as
n=n==null?null:n.a.a
if(n===p.a){p=l.ax
if(p!=null)p=p.y!=null&&p.gkr()>0.45
else p=!0}else p=!1
m.f.bdb(x,u,s,o,r,p,q)}l.R()}m.agk(x)
m.iU()},
aau(){var x,w,v,u,t=this,s=t.a.c
s.w=-1.5
if(t.gdu().as.a.a!==t.a.f.a&&!t.CW)t.qr()
else{x=s.as
if(x instanceof B.dX){w=x.a
v=x.b
u=x.c
s.as=null
s.fu(new B.a6(w,v),u)}}},
aVt(){return this.P(new A.b6Y())},
aEq(){var x,w=this,v=w.gdu().as
v=v==null?null:v.a.a
x=w.fx
if(v!=(x==null?null:x.a))w.P(new A.b6T(w))},
H4(d){var x=this.a.c
if(d)x.xv()
if(x.x===d)return
x.x=d
x.w=0
this.P(new A.b6V())},
aEv(d){var x=this.dy
if(x.a===0)this.fr=!1
x.N(0,d.gbA())
this.H4(!0)},
aEx(d){var x=this.dy
x.O(0,d.gbA())
if(x.a===0)this.H4(!1)},
aED(d){this.H4(!0)
this.dx=1
if(d.c>1)this.fr=!0},
aEF(d){var x,w,v,u,t,s=this,r=s.gdu()
if(r.ax!=null)return
if(d.w>1)s.fr=!0
x=Math.max(d.d,0.01)
w=s.a.c
v=w.a
r.a=v
w.a=v.Dc(d.a,r.pH(s.y))
w.R()
v=s.dx
u=r.b
t=s.y
u=u.a.aR(new B.i(0,0,0+t.a,0+t.b)).gan()
t=r.pH(t)
w.a=w.a.O8(w.JS(x/v),d.c,u,t)
w.R()
s.dx=x
s.ax=!0
s.iU()},
aEB(d){var x,w,v=this
if(d.c>0)return
if(v.dy.a===0)v.H4(!1)
x=v.fr
v.fr=!1
w=d.a.a.e2(0,2)
if(x||!v.gwn()||v.gdu().ax!=null)return
if(w.gbB()<5)return
v.a.c.e=w
v.ax=!0
v.iU()},
aEz(d){var x,w,v,u,t,s,r,q,p=this
A:{x=y.ej.b(d)
if(x){w=Math.exp(-d.gjm().b*0.0015)
break A}if(y.eH.b(d)){w=d.gd1()
break A}w=null
break A}if(w==null||p.gdu().ax!=null)return
v=p.a.c
u=v.f
v.xv()
if(!p.gwn()||!x){x=d.gcA()
t=p.gdu()
s=t.b
r=p.y
s=s.a.aR(new B.i(0,0,0+r.a,0+r.b)).gan()
r=t.pH(r)
v.a=v.a.O8(v.JS(w),x,s,r)
v.R()}else{q=v.a.c
v.f=C.b.q(u+Math.log(w),-Math.log(q),Math.log(Math.max(3.4/q,1)))
v.r=d.gcA()}p.ax=!0
p.iU()},
aEt(d,e){var x,w,v,u,t,s=$.em.c5$
s===$&&B.b()
x=!0
if(!(e instanceof B.hV)){s=s.a
w=B.K(s).j("ax<2>")
if(!(new B.ax(s,w).v(0,C.e2)||new B.ax(s,w).v(0,C.eq)))if(!(new B.ax(s,w).v(0,C.e4)||new B.ax(s,w).v(0,C.et)))s=new B.ax(s,w).v(0,C.e3)||new B.ax(s,w).v(0,C.es)||this.gdu().ax!=null
else s=x
else s=x}else s=x
if(s)return C.aD
v=this.a.c
u=new A.b6W(v)
A:{t=e.b
if(C.bt.k(0,t)){u.$2(0,9)
break A}if(C.bs.k(0,t)){u.$2(0,-9)
break A}if(C.c5.k(0,t)){u.$2(9,0)
break A}if(C.c4.k(0,t)){u.$2(-9,0)
break A}if(C.oV.k(0,t)||C.uX.k(0,t)||C.oX.k(0,t)){v.aq1(1.2)
break A}if(C.oW.k(0,t)||C.oY.k(0,t)){v.aq1(0.8333333333333334)
break A}return C.aD}return C.b0},
n(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l=n.a
l.toString
x=l.f
w=l.as
v=l.y
u=A.yY(d,x)
t=n.fx
if(t==null)t=x
l=B.a([],y.s)
for(s=v.length,r=t.a===x.a,q=0;q<v.length;v.length===s||(0,B.p)(v),++q){p=v[q]
if(r)o=p.c!=null||p.d
else o=!1
if(o)l.push(p.a)}l=C.c.aC(l,", ")
return B.bM(new B.h4(w,new B.cd(w,B.al(m,m,m,B.cX(!1,m,B.bp(new A.b7_(n,u)),m,m,m,n.r,!0,m,m,m,n.gaEs(),m,m),!0,m,m,m,!1,m,!0,m,m,m,m,m,m,m,m,m,m,m,m,"Globo: "+t.b+". Las flechas lo giran.",m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,l),m),m),w,m)},
aEr(d,e,f){var x,w,v=this,u=B.B(f).ok.z
u=u==null?null:u.d
x=B.an(f,C.x)
x=x==null?null:x.gak()
if(x==null)x=C.u
w=v.f.b6T(e,u,x,C.b.q(d.a*0.38,120,320))
if(!d.k(0,v.y)){v.y=d
v.Q=1
v.gdu().b=v.gAC()
v.Vq()
u=v.gwF()
u.b=B.b7(d)===C.D||B.b7(d)===C.w?3:4}else if(!w)return
v.ax=!0
v.iU()},
aEH(d,e){var x,w=this,v=null,u=w.a.c.x?G.Q8:C.iM,t=w.gaEw(),s=w.gdu(),r=y.p
s=B.a([new B.cw(B.bo(v,v,v,new A.a4P(w.a.e,s,B.N(d,C.bD,y.l).w.b,s),C.K),v)],r)
if(!w.a.as){x=w.f
C.c.H(s,B.a([new B.cw(B.bo(v,v,v,new A.a4S(x,x),C.K),v),new A.a4T(x,v)],r))}if(w.r.giD()&&B.EZ(d))s.push(B.bM(new B.bd(new B.as(v,v,B.cW(e.a.ay,2),v,v,v,C.A),C.Y,v,v),!0,v))
return B.f0(B.ik(C.bm,B.eY(C.a4,B.aD(C.G,s,C.q,C.am,v),C.aA,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,v,w.gaEA(),w.gaEC(),w.gaEE(),v,v,v,v,v,v,v,new A.b6Z(w),v,v,v),t,w.gaEu(),v,v,v,w.gaEy(),t),u,v,v,v,v)}}
A.a0u.prototype={
i(){var x=this,w=x.aS$
if(w!=null)w.T(x.gdv())
x.aS$=null
x.aj()},
bE(){this.c1()
this.bV()
this.dw()}}
A.a0v.prototype={
am(){this.aM()
$.ch.cs$.a.N(0,this.gd8())},
i(){$.ch.cs$.a.O(0,this.gd8())
this.awd()}}
A.vr.prototype={
i(){var x,w=this,v=B.a([w.b,w.c,w.d],y.L),u=w.e
if(u!=null)v.push(u)
u=v.length
x=0
for(;x<v.length;v.length===u||(0,B.p)(v),++x)v[x].i()}}
A.aBE.prototype={
Dn(d){return this.b7s(d)},
b7s(d){var x=0,w=B.F(y.m),v,u=this,t,s,r,q,p
var $async$Dn=B.G(function(e,f){if(e===1)return B.C(f,w)
for(;;)switch(x){case 0:r=u.c
q=d.as
p=r.O(0,q)
if(p!=null){r.u(0,q,p)
v=p
x=1
break}r=u.d
t=r.h(0,q)
if(t==null){t=u.wI(d)
r.u(0,q,t)}x=3
return B.t(t,$async$Dn)
case 3:s=f
if(r.h(0,q)===t)u.alp(d)
v=s
x=1
break
case 1:return B.D(v,w)}})
return B.E($async$Dn,w)},
alp(d){var x=this.d.O(0,d.as)
return x==null?null:B.aDQ(x,y.m)},
wI(d){return this.aO_(d)},
aO_(a6){var x=0,w=B.F(y.m),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
var $async$wI=B.G(function(a7,a8){if(a7===1){t.push(a8)
x=u}for(;;)switch(x){case 0:h=a6.as
g=C.e.fa(""+h,3,"0")
f=y.eT
e=h===0?s.a9H("luces").cK(new A.aBG(),new A.aBH(),f):B.dE(null,f)
d=null
u=4
r=B.a([],y.c7)
for(f=["r","c","t"],p=0;p<3;++p){q=f[p]
J.e2(r,s.a9H(B.x(q)+B.x(g)))}x=7
return B.t(B.e5(r,new A.aBI(),!1,y.I),$async$wI)
case 7:d=a8
u=2
x=6
break
case 4:u=3
a0=t.pop()
x=8
return B.t(e,$async$wI)
case 8:r=a8
if(r!=null)r.i()
v=s.c.h(0,h)
x=1
break
x=6
break
case 3:x=2
break
case 6:n=d
r=J.aV(n)
f=r.gI(n)===3
m=null
l=null
if(f){k=r.h(n,0)
m=r.h(n,1)
l=r.h(n,2)}else k=null
if(!f)throw B.u(B.aG("Pattern matching error"))
a1=A
a2=a6
a3=k
a4=m
a5=l
x=9
return B.t(e,$async$wI)
case 9:j=new a1.vr(a2,a3,a4,a5,a8)
r=s.c
i=r.h(0,h)
if(s.e||i!=null){j.i()
v=i
x=1
break}r.u(0,h,j)
v=j
x=1
break
case 1:return B.D(v,w)
case 2:return B.C(t.at(-1),w)}})
return B.E($async$wI,w)},
a9H(d){return A.at7(new A.aBF(this,d),y.I)},
bft(d,e,f){var x,w,v,u,t,s,r,q=this.c
if(q.a<=this.b)return
x=B.a5(new B.dd(q,B.K(q).j("dd<1,2>")),y.bz)
w=x.length
v=f.as
u=0
for(;u<x.length;x.length===w||(0,B.p)(x),++u){t=x[u]
s=t.a
r=t.b
if(q.a<=this.b)return
if(!e.v(0,r))t=J.k(s,v)
else t=!0
if(t)continue
q.O(0,s)
r.i()}},
i(){var x,w
this.e=!0
for(x=this.c,w=new B.d7(x,x.r,x.e);w.p();)w.d.i()
x.a5(0)}}
A.MP.prototype={
ghJ(){var x=this,w=!0
if(!(x.at<1||x.ax!=null))if(!x.ga7U()){w=x.z
w=w!==(x.y?1:0)}return w},
ga7U(){return this.x<1&&this.w>0},
ga35(){var x=this.Q
if(x==null){x=this.as
x.toString}return x},
ga3U(){var x=this.ay
if(x==null){x=this.as
x.toString}return x},
pH(d){var x=this.b.jO(d,this.a.c),w=this.ax
w=w==null?null:w.gd1()
return x*(w==null?1:w)},
ga21(){var x,w,v,u,t=this
if(t.w>=1)return D.k8
x=A.aOg(t.r,D.k8)
w=Math.sqrt(A.PQ(x,x))
v=Math.atan2(w,A.PQ(t.r,D.k8))
if(w<0.001)return D.k8
u=C.bU.ao(t.w)
return A.bMz(t.r,A.a8l(x,v/w),u)},
a1L(d,e){var x,w=this
w.ay=w.ax=null
x=w.as
if(d===x||x==null||!e){w.as=d
w.m2()}else{w.Q=x
w.as=d
w.at=0}},
iS(d){return this.a1L(d,!1)},
m2(){var x,w=this
if(w.ax!=null){x=w.ay
w.as=x==null?w.as:x}w.Q=w.ay=w.ax=null
x=w.at=1
w.z=w.y?x:0},
asg(d,e){var x,w,v=this,u=v.z,t=v.y,s=t?1:0
u+=(s-u)*Math.min(1,d*6)
v.z=u
if(Math.abs(u-(t?1:0))<0.003)v.z=t?1:0
u=v.at
if(u<1){u=Math.min(u+d/0.35,1)
v.at=u
if(u===1){v.Q=null
v.x=1}}x=v.ax
if(x==null){if(v.ga7U())v.x=Math.min(v.x+d/1.2,1)
return}if(e&&x.y!=null)x.f=Math.max(x.f,3)
u=x.y==null
w=x.d7(d)
v.a=x.x
t=x.y!=null
if(t&&u){v.Q=v.as
v.as=v.ay
v.ay=null}if(!w)return
if(t)v.x=1
v.Q=v.ay=v.ax=null},
i(){var x=this.c
if(x!=null)x.i()
this.bt()}}
A.a4P.prototype={
a0(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this
if(e.gag(0))return
x=k.c
if(x.c!=null&&x.as!=null)k.aEL(d,e)
if(x.c!=null&&x.as!=null&&x.ax==null&&k.b.length!==0){w=x.b.a.aR(new B.i(0,0,0+e.a,0+e.b)).gan()
v=x.pH(e)
$.n()
u=B.m()
u.r=C.hR.gl()
for(t=k.b,s=t.length,r=w.a,q=w.b,p=d.a,o=0;o<t.length;t.length===s||(0,B.p)(t),++o){n=t[o]
m=x.a.fF(n)
if(m.c>0){l=u.Y()
p.drawCircle(r+m.a*v,q+-m.b*v,2.4,l)
l.delete()}}}x=x.f
if(x>0){$.n()
t=B.m()
t.r=B.rP(0,0,0,0.55*x).gl()
d.b7(new B.i(0,0,0+e.a,0+e.b),t)}},
aEL(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this.c,j=k.c
j.toString
x=this.d
w=Math.min(x,2)
v=22*k.f
u=k.e
t=v>0?Math.max(5/v,0.2):1/0
s=Math.min(w*u,t)
r=v*s
q=s===x
u=q?0:3*r+2
t=e.a4(0,s)
p=new B.i(0,0,0+t.a,0+t.b).bv(u)
u=0+e.a
t=0+e.b
o=B.cJ(k.b.a.aR(new B.i(0,0,u,t)).gan().a4(0,s),k.pH(e)*s*1.42).bv(1).eq(p)
n=new B.i(Math.floor(o.a),Math.floor(o.b),Math.ceil(o.c),Math.ceil(o.d))
if(n.gag(0))return
this.aFF(j,e,s,w)
k=d.a
J.aj(k.save())
k.clipRect(B.b6(new B.i(0,0,u,t)),$.da()[1],!0)
d.a3(1/x)
if(q)B.CZ(d,n,j)
else{m=x/s
l=B.aGb(B.qk(m,m,1).a,C.en)
x=$.n()
u=B.m()
u.skm(r===0?l:x.Kx(B.q9(r,r,null),l))
d.dF(n,u)
B.CZ(d,n,j)
k.restore()}k.restore()},
aFF(d,e,f,g){var x,w,v,u,t,s=this.c,r=s.ga35(),q=s.ga3U()
for(s=B.bb(this.bbx(e,f,g),0,y.i),x=J.a2(s.a),s=s.b,w=new B.b2(x,s),v=d.d;w.p();){u=w.c
u=u>=0?new B.j(s+u,x.gC()):B.X(B.ay())
t=v.toTypedArray()
t.$flags&2&&B.V(t)
t[u.a]=u.b}s=q.d
x=r.e
if(x==null)x=q.e
if(x==null)x=s
x=B.bb(B.a([r.b,r.c,r.d,q.b,q.c,s,x],y.L),0,y.I)
s=J.a2(x.a)
x=x.b
w=new B.b2(s,x)
while(w.p()){v=w.c
v=v>=0?new B.j(x+v,s.gC()):B.X(B.ay())
d.FL(v.a,v.b,C.en)}},
bbx(a6,a7,a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5={}
a5.a=a5.b=null
x=this.c
w=a5.b=x.a
v=x.b
a5.a=x.ax
u=x.ga21()
t=x.ga35()
s=x.ga3U()
r=v.a.aR(new B.i(0,0,0+a6.a,0+a6.b)).gan()
q=x.pH(a6)
p=w.a*3.141592653589793/180
o=w.b*3.141592653589793/180
n=new A.aBS(this)
m=new A.aBP(a5,s,t)
l=x.w
k=1-C.dU.ao(l)
l=C.dU.ao(Math.min(l*3.6,1))
j=new A.aBQ(a5)
i=new A.aBR(this)
h=y.n
g=B.a([r.a*a7,r.b*a7,q*a7,q*a8,Math.sin(p),Math.cos(p),Math.sin(o),Math.cos(o)],h)
C.c.H(g,B.a([u.a,u.b,u.c],h))
for(f=0;f<3;++f){e=D.ans[f]
g.push(e+(D.arm[f]-e)*k)}g.push(C.b.F(x.d,1000))
g.push(x.at)
C.c.H(g,B.a([n.$1(t),n.$1(s)],h))
C.c.H(g,B.a([m.$1(t),m.$1(s)],h))
e=t.a
C.c.H(g,e.at)
d=s.a
C.c.H(g,d.at)
C.c.H(g,e.ax)
C.c.H(g,d.ax)
C.c.H(g,B.a([1-l,j.$2(1.7,2.8),j.$2(3.5,7)],h))
C.c.H(g,B.a([i.$1(t),i.$1(s)],h))
l=a5.a
if(l==null)C.c.H(g,$.bV0())
else{a0=l.gb4()===D.a8
a1=a0?0:Math.abs(l.Q)*3.141592653589793/180/55
a2=x.e<0.75?3:7
e=a0?2:1
if(a0)d=l.glI()
else{d=l.r
d=A.iB(A.di(d,0,l.gb4()===D.a8?0.6:0.45))
a3=l.r
d=0.5*d*A.di(a3,0,l.gb4()===D.a8?0.6:0.45)*(1-A.iB(A.di(l.gkr(),0,0.62)))}e=B.a5(B.a([e,d],h),y.i)
d=l.gt2().gt8()
C.c.H(e,B.a([d,A.iB(l.gb4()===D.a8?A.di(l.glI(),0.1,0.95):A.di(l.glI(),0.2,0.8))],h))
C.c.H(e,l.gb5T())
C.c.H(e,B.a([a1,C.b.q(Math.ceil(a1/0.012),1,a2)],h))
C.c.H(e,l.b.w===D.jl?D.asK:D.apR)
C.c.H(e,l.gb9p())
C.c.H(e,l.gb4()===D.a8?B.a([-0.3+1.75*A.iB(A.di(l.glI(),0,0.8)),A.CG(l.glI(),0.05,0.25,0.8,1)],h):D.aln)
a4=l.at
C.c.H(e,(a4===$?l.at=A.c25(l.a.as*31+l.b.as):a4).bac(l))
C.c.H(g,e)}return g},
aZ(d){return d.b!==this.b||d.c!==this.c||d.d!==this.d}}
A.MO.prototype={
n(d){var x=this.c
return new A.zb(x.d,x.b.y,this.gaEM(),null)},
aEN(a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=null,a4={}
a4.a=a4.b=a4.c=a4.d=null
x=a2.d
w=a4.d=x.gMl()
v=x.a
u=B.b7(v)===C.D||B.b7(v)===C.w
a4.c=u
t=B.b7(v)===C.D
a4.b=t
s=B.b7(v)===C.w
a4.a=s
r=x.gd1()
q=x.gj8()
p=x.gl9().a
v=w.c
o=w.a
n=v-o
m=w.d
l=Math.max(n,x.bak(m-44)-o)
k=u||a2.aTm(a5)>l
j=w.b
i=m-j
h=i*0.72
g=u?n:C.b.q(x.Zk(m-h,10)-o,n,360)
m=u?14:C.b.q(16*r,15,18)
f=u?25:C.b.q(29*r,21,32)
if(s)e=15
else e=t?17:19
d=u?16:C.b.q(18*r,16,20)
a0=2*p.a-v
a4.e=a4.f=null
a1=a2.aAK(a6,k)
a4.f=a1.b
a4.e=a1.a
v=new A.aC9(a4)
m=B.bp(new A.aC8(a4,a2,a6,new B.alR([d,f,e,m]),h,g,k))
f=u?n:l
e=y.p
m=B.a([B.be(new B.a9(g,a3,m,a3),1)],e)
if(!a4.c)m.push(v.$1(l))
o=B.a([B.bh(a3,B.S(m,C.p,a3,C.f,C.i,12,C.k),i,a3,o,a3,j,f)],e)
if(a4.a){a4=Math.max(0,q.c-a0)
v=v.$1(l)
o.push(B.bh(a3,B.S(B.a([v,A.bFL(a2.c.ga0g()?A.bR3(a2.f,!1,C.oH):C.a5,!1,a3)],e),C.p,a3,C.f,C.i,0,C.k),a3,a3,a0,a3,p.b-22,a4))}o.push(new A.MQ(a2.c.b,x,a3))
return B.aD(C.G,o,C.q,C.a3,a3)},
aTm(d){var x,w,v,u,t=d.ai(y.D)
if(t==null)t=C.d7
x=t.w.bm(d.ai(y.w).f.a10(14,C.bd))
t=B.an(d,C.x)
w=t==null?null:t.gak()
t=new A.aCc(x,w==null?C.u:w)
v=B.a(["Busca tu ciudad"],y.s)
C.c.H(v,this.c.a.gajq())
u=new B.ar(v,t,y.dh).bM(0,C.bk)
return t.$1("Ver el calor")+u+136+8},
aAK(d,e){var x,w,v=this,u=null,t="Ver el calor",s=new A.aCa(v,d)
if(!d.a.gyD())x=u
else{x=v.c
w=x.gbfe()
x=x.y
x=s.$2(2,e?new A.Rd(t,D.Br,x,!0,w,u):new A.vp(t,D.Br,!1,x,w,u))}w=v.c
return new B.akz(s.$2(3,new A.a34(w.w,w.a.gajq(),v.d.b,new A.aCb(v),e,u)),x)}}
A.a05.prototype={
Z(){return new A.a06()}}
A.a06.prototype={
cW(){return this.d=null},
ai9(d){return d.Oq(this.a.r.a[3],1.3,C.bd).f4(C.l,this.a.w)},
aEO(d,e,f){var x,w,v,u,t,s,r,q,p=this,o={}
o.a=o.b=o.c=null
x=p.a
x.toString
w=x.d
o.c=w
v=x.x
u=x.y
o.b=x.as
o.a=x.ax
o.d=o.e=o.f=null
t=w.a
o.f=t.e
o.e=t.db
o.d=t.gyD()
s=p.c.ai(y.D)
r=new A.btA(o,p,new A.btz((s==null?C.d7:s).w,e),d,f)
x=x.r.a
s=x[1]
p.e=s
q=u.b
p.f=r.$2(q,s)<=u.a?q:v.a
s=v.b
for(;;){q=p.e
if(!(q>x[2]&&r.$2(p.f,q)>s))break;--p.e}},
n(b0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7=this,a8=null,a9={}
a9.a=a9.b=null
x=a7.a
x.toString
w=x.c
v=x.d
a9.b=x.f
u=x.z
t=x.Q
s=x.as
r=x.ay
a9.a=x.ch
q=w.w
p=w.ga0g()
o=v.a
n=b0.ai(y.w).f
m=B.an(b0,C.x)
l=m==null?a8:m.gak()
if(l==null)l=C.u
k=A.cb8(o,x.e===C.Z)
m=a7.a
j=s==null
i=new B.Yr([o,k,n.b,x.x,m.y,l,m.r,j])
if(!i.k(0,a7.d)){a7.d=i
a7.aEO(n,l,k)}m=new A.btB(a9)
h=o.a==="hoy"?"Aqu\xed y ahora":"Hace "+A.Kj(o.y)
h=m.$1(new A.fI(h,a7.ai9(n),!0,!1,a8))
g=r==null
if(!g)f=new A.n0(a9.b,r,D.R1)
else if(q!=null){e=A.cb6(q,a7.a.c.a.ajr(q,o),o)
d=a7.a
a0=d.at||C.e.cj(e,q)?e:q+": "+e[0].toLowerCase()+C.e.bU(e,1)
f=B.al(a8,a8,a8,m.$1(new A.fI(a0,n.zN(d.r.a[0],1.32).f4(C.l,a7.a.w),!0,!1,a8)),!0,a8,a8,a8,!1,a8,!1,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,D.b0Q,a8,a8,!0,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8)}else{d=a7.e
d===$&&B.b()
f=m.$2$key(new A.fI(o.e,n.a1p(d,1.2,C.W).f4(C.l,a7.a.w),!0,!1,a8),D.b19)}d=u?C.r:C.p
a0=j?6:0
a1=y.p
a2=B.a([],a1)
if(t!=null)a2.push(t)
a3=u?C.Q:C.T
a2.push(B.be(new B.ba(a3,a8,a8,new A.vJ(v,0,h,a8),a8),1))
if(!j)a2.push(s)
j=B.a([new B.Y(new B.P(0,0,0,a0),B.au(a2,C.r,C.f,C.i,8,a8),a8),new A.vJ(v,1,A.bFL(f,u,a8),a8)],a1)
a4=o.db
if(a4!=null){h=g
a5=a4}else{a5=a8
h=!1}if(h)j.push(new A.vJ(v,2,new B.Y(C.jj,m.$1(new A.fI(a5,n.zI(14,1.35).f4(C.l,a7.a.w),!0,!1,a8)),a8),a8))
if(a7.a.ax&&p)a9=A.bR3(a9.b,a9.a,x.w)
else a9=k.length===0||!g||q!=null?C.a5:new B.Y(C.jj,m.$1(new A.fI(k,n.zI(14,1.35).f4(C.l,a7.a.w).aV(C.ck),!1,!1,a8)),new B.aw(k,y.O))
j.push(new A.vJ(v,2,A.bFL(a9,u,new B.aw(o,y.dO)),a8))
a6=B.S(j,d,a8,C.f,C.J,0,C.k)
a9=u?C.az:C.ae
x=a7.f
x===$&&B.b()
return E.Ma(new B.a9(x,a8,a6,a8),a8,a9)}}
A.aff.prototype={
n(d){var x,w=null,v=d.ai(y.w).f.Op(13,C.l,1.3).ee(this.c),u=B.b4(4),t=y.p,s=B.a([],t)
for(x=0;x<3;++x)s.push(new B.cs(1,C.aq,new A.fI(D.alU[x],v,!1,!1,w),w))
return new B.cd(!0,new B.bv(C.xV,B.S(B.a([new B.a9(1/0,8,new B.bd(new B.as(w,w,w,u,w,D.ald,C.A),C.Y,w,w),w),B.au(s,C.r,C.m3,C.i,0,w)],t),C.r,w,C.f,C.J,4,C.k),w),w)}}
A.asz.prototype={
am(){this.aM()
$.ch.cs$.a.N(0,this.gd8())},
i(){$.ch.cs$.a.O(0,this.gd8())
this.aj()}}
A.pY.prototype={}
A.pf.prototype={}
A.MN.prototype={
ghJ(){return C.c.bg(this.a,new A.aBX())},
b6T(d,e,f,g){var x=this
if(d.k(0,x.c)&&e==x.d&&f.k(0,x.e)&&g===x.f)return!1
x.c=d
x.d=e
x.e=f
x.f=g
x.cW()
return!0},
cW(){var x,w,v,u,t
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,B.p)(x),++v){u=x[v]
t=u.b
if(t!=null)t.i()
u.b=null}},
iS(d){var x,w,v,u,t,s,r=this.a,q=B.a5(r,y.M)
C.c.a5(r)
for(x=d.length,w=0;w<d.length;d.length===x||(0,B.p)(d),++w){v=d[w]
u=C.c.hI(q,new A.aC5(v))
t=u<0?new A.pf(v,C.j,C.aw):C.c.n9(q,u)
t.a=v
t.z=!1
r.push(t)}for(x=q.length,w=0;w<q.length;q.length===x||(0,B.p)(q),++w){s=q[w]
if(s.f>0){s.z=!0
r.push(s)}else{t=s.b
if(t!=null)t.i()}}},
bfK(){var x,w,v,u
for(x=this.a,w=x.length,v=0;v<w;++v){u=x[v]
u.f=u.r=0
u.w=u.x=!1}},
bdb(a8,a9,b0,b1,b2,b3,b4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=this,a6=y.M,a7=B.I(a6,y.i)
for(x=a5.a,w=x.length,v=b0.a,u=b0.b,t=0;t<x.length;x.length===w||(0,B.p)(x),++t){s=x[t]
r=a9.fF(s.a.b)
q=r.c
a7.u(0,s,q)
s.c=new B.c(v+r.a*b2,u+-r.b*b2)
s.e=C.b.q((q-0.3)*5,0,1)}p=new A.aC2(b1)
o=new A.aC0(b3,a7)
w=B.ah(x).j("ao<1>")
n=B.a5(new B.ao(x,new A.aBY(),w),w.j("T.E"))
C.c.cl(n,new A.aBZ(a7))
w=y.f3
m=B.I(a6,w)
for(a6=n.length,t=0;t<n.length;n.length===a6||(0,B.p)(n),++t){s=n[t]
l=B.cJ(s.c,8)
v=o.$1(s)&&p.$2(l,C.ia)
s.w=v
if(v)m.u(0,s,l)}a6=y.x
k=B.a([],a6)
for(v=n.length,u=m.$ti,j=u.j("Fd<1,2>"),t=0;t<n.length;n.length===v||(0,B.p)(n),++t){s=n[t]
i=B.a([],a6)
for(h=new B.Fd(m,m.r,m.e,j);h.p();){g=h.d
f=g.a
e=g.b
if(f!==s)i.push(D.a8G.aR(e))}d=B.bDx(k,i,w)
i=a5.R5(s).b
a0=i.c
a1=Math.max(22,i.a.c.gb2())
i=new A.aC3(s,a0,s.c.b-a1/2,a1)
h=new A.aC1(i,b4,p,d)
if(s.r===0)s.y=!1
g=s.w&&h.$1(s.y)
s.x=g
if(s.w&&!g&&h.$1(!s.y)){s.y=!s.y
s.x=!0}i=i.$1(s.y)
s.d=i
if(s.x)k.push(i)}C.c.H(k,new B.ax(m,u.j("ax<2>")))
for(a6=x.length,w=b4.a-6,t=0;v=x.length,t<v;x.length===a6||(0,B.p)(x),++t){s=x[t]
if(s.a.c==null)continue
a2=a5.R5(s)
v=s.c
u=a2.b
j=u.c
a3=s.d=B.d3(new B.c(v.a,v.b-4),Math.max(22,u.a.c.gb2()),j)
v=o.$1(s)&&a3.a>=6&&a3.c<=w&&p.$2(a3,k)
s.x=s.w=v
if(v)k.push(a3)}a4=new A.aC4(a8/0.25)
for(t=0;t<x.length;x.length===v||(0,B.p)(x),++t){s=x[t]
s.f=a4.$2(s.f,s.w)
s.r=a4.$2(s.r,s.x)}C.c.dW(x,new A.aC_())
a6=B.a([],y.u)
for(w=x.length,t=0;t<x.length;x.length===w||(0,B.p)(x),++t){s=x[t]
if(s.w&&s.a.e!=null)a6.push(s.a)}x=a5.b
if(!B.d5(a6,x.a))x.sl(a6)
a5.R()},
R5(d){var x=d.b
return x==null?d.b=new A.aBW(this,d).$0():x},
aEQ(d){var x,w,v,u,t,s,r,q,p
for(x=this.a,w=x.length,v=d.a,u=d.b,t=u.a,u=u.b,s=0;s<w;++s){r=x[s]
q=r.a
if(q.a===v){q=q.b
q=!(t===q.a&&u===q.b)}else q=!0
if(q)continue
p=B.d3(r.c,44,44)
return r.x?p.h8(r.d):p}return null},
aEP(d){var x,w,v,u,t,s,r=this
for(x=r.a,w=x.length,v=0;u=x.length,v<u;x.length===w||(0,B.p)(x),++v){t=x[v]
if(t.a.c==null||t.r===0)continue
A.bDn(d,t.d,t.r*t.e,new A.aBT(r,d,t))}for(v=0;v<x.length;x.length===u||(0,B.p)(x),++v){t=x[v]
w=t.a
if(w.c!=null||t.f===0)continue
s=t.c
A.bDn(d,B.cJ(s,w.d?28:9),t.f*t.e,new A.aBU(r,d,t))
w=t.r
if(w===0)continue
A.bDn(d,t.d,w*t.e,new A.aBV(r,d,t))}},
a70(d,e){var x=this.R5(e),w=e.d
x.a0(d,new B.c(w.a,w.gan().b-x.b.a.c.gb2()/2))},
i(){this.cW()
var x=this.b
x.S$=$.ai()
x.L$=0
this.bt()}}
A.a4S.prototype={
a0(d,e){return this.b.aEP(d)},
aZ(d){return d.b!==this.b}}
A.a4T.prototype={
n(d){return new B.fH(this.c.b,new A.aCe(this),null,null,y.cG)}}
A.bi2.prototype={
a_9(d){var x,w,v,u,t,s,r,q,p,o,n=this
for(x=J.a2(n.e),w=y.cq,v=n.d;x.p();){u=x.gC()
t=v.aEQ(u)
if(t==null)t=C.aw
s=t.a
r=t.c-s
q=t.b
p=t.d-q
o=n.b.h(0,u)
o.co(new B.a7(r,r,p,p),!0)
if(o.fy==null)B.X(B.aG("RenderBox was not laid out: "+B.U(o).m(0)+"#"+B.bV(o)))
u=n.b.h(0,u).b
u.toString
w.a(u).a=new B.c(s,q)}},
hg(d){return d.d!==this.d||d.e!==this.e}}
A.o9.prototype={
V(){return"EraView."+this.b}}
A.o8.prototype={
NE(d,e){var x,w,v=null,u=this.a.x
A:{if(D.Bu===u){x=D.aFX
break A}if(D.Bv===u){x=D.aK9
break A}if(D.tS===u){x=D.aEG
break A}x=D.aDv
break A}w=B.iw(v,v,C.l,v,v,v,v,v,v,v,v,d,v,v,x.a,v,e,!0,v,x.b*d,v,v,v,v,v,v)
if(!this.b)return w
switch(u.a){case 0:x=B.bAK().$1$textStyle(w)
break
case 1:x=A.cdP().$1$textStyle(w)
break
case 2:x=A.cdT().$1$textStyle(w)
break
case 3:x=A.cdQ().$1$textStyle(w)
break
case 4:x=A.cdS().$1$textStyle(w)
break
case 5:x=A.cdR().$1$textStyle(w)
break
default:x=v}return x},
F5(d){return this.NE(d,1)},
zO(d,e,f,g,h){var x=null,w=B.iw(x,x,e,x,x,x,x,x,x,x,C.dp,d,g?C.c2:x,x,h,x,f,!0,x,x,x,x,x,x,x,x)
return this.b?B.bAK().$1$textStyle(w):w},
zN(d,e){return this.zO(d,C.m,e,!1,C.cZ)},
a1o(d){return this.zO(d,C.m,1.15,!1,C.cZ)},
Oz(d,e){return this.zO(d,C.m,1.15,!1,e)},
a1p(d,e,f){return this.zO(d,C.m,e,!1,f)},
nn(d,e,f,g){var x=null,w=B.iw(x,x,e,x,x,x,x,x,x,x,C.dp,d,x,x,g,x,f,!0,x,x,x,x,x,x,x,x)
return this.b?B.atm().$1$textStyle(w):w},
ov(d,e,f){return this.nn(d,e,1.45,f)},
zH(d){return this.nn(d,C.m,1.45,C.W)},
q0(d,e){return this.nn(d,e,1.45,C.W)},
zI(d,e){return this.nn(d,C.m,e,C.W)},
Oq(d,e,f){return this.nn(d,C.m,e,f)},
Op(d,e,f){return this.nn(d,e,f,C.W)},
a10(d,e){return this.nn(d,C.m,1.45,e)},
k(d,e){if(e==null)return!1
return e instanceof A.o8&&e.a===this.a&&e.b===this.b},
gM(d){return B.ag(this.a,this.b,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a)}}
A.Ep.prototype={
cY(d){return!d.f.k(0,this.f)}}
A.Er.prototype={
gd0(){var x,w=B.b7(this.a)
A:{if(C.dO===w){x=28
break A}if(C.pJ===w){x=20
break A}x=16
break A}return x},
gd1(){var x=this.a,w=this.b.aR(new B.i(0,0,0+x.a,0+x.b)),v=w.c-w.a,u=w.d-w.b
return B.b7(x)===C.D||B.b7(x)===C.w?C.b.q(Math.min(v/390,u/698),0.72,1.35):C.b.q(Math.min(v/1440,u/816),0.5,1.25)},
gj8(){var x=this,w=x.b,v=x.a,u=0+v.a,t=0+v.b,s=w.aR(new B.i(0,0,u,t)).a+x.gd0(),r=w.aR(new B.i(0,0,u,t)).b
t=w.aR(new B.i(0,0,u,t))
t=Math.max(0,t.c-t.a-2*x.gd0())
w=B.b7(v)===C.D||B.b7(v)===C.w?0:46
return new B.i(s,r,s+t,r+w)},
gaiU(){return 72+140*this.c+24},
gh2(){var x,w,v,u,t,s,r,q=this,p=q.ga71(),o=p.a,n=p.b,m=p.c,l=q.gl9(),k=l.a,j=l.b,i=q.a,h=B.b7(i)===C.D?k.b-j-n*0.8200000000000001:o
if(B.b7(i)===C.w)return new B.i(q.gj8().a,h,k.a-j-32,h+n)
x=Math.min(n,(k.b-j-h)/0.8200000000000001)
w=q.gaj5().b
if(B.b7(i)===C.D||B.b7(i)===C.w||w.b>=h+x)v=m
else{u=q.b
t=0+i.a
s=0+i.b
r=u.aR(new B.i(0,0,t,s))
v=Math.min(m,r.c-r.a-2*(w.c-u.aR(new B.i(0,0,t,s)).a+8))}i=q.b.aR(new B.i(0,0,0+i.a,0+i.b)).gan().a-v/2
return new B.i(i,h,i+v,h+x)},
ga71(){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.a
if(B.b7(m)===C.D||B.b7(m)===C.w){x=B.b7(m)===C.w?D.aFd:D.aDx
w=n.b
v=0+m.a
m=0+m.b
u=w.aR(new B.i(0,0,v,m))
t=n.gd1()
s=n.gd1()
m=w.aR(new B.i(0,0,v,m))
return new B.J1(u.b+x.a*t,x.b*s,m.c-m.a-28)}r=150*n.gd1()
q=n.gj8().d+4
w=n.gj8()
p=w.c-w.a-2*n.gaiU()
o=n.ga72()
if(p<440||o.a.b-o.b>=q+r*0.8200000000000001){m=n.gj8()
return new B.J1(q,r,m.c-m.a)}return new B.J1(n.b.aR(new B.i(0,0,0+m.a,0+m.b)).b+10*n.gd1(),r,p)},
gl9(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=k.a,i=k.b.aR(new B.i(0,0,0+j.a,0+j.b)),h=i.c-i.a,g=i.gan().a
if(B.b7(j)===C.w){j=i.b+4
x=Math.max(0,k.lT(D.cu).b-8-j)/2
return new B.uz(new B.c(g,j+x),Math.min(x,h*0.145))}w=k.ga71()
v=w.a+w.b*0.8200000000000001
if(B.b7(j)===C.D){u=k.gBf()-136*k.c+60-v
t=Math.min(h/2,Math.max(40,u/2))
return new B.uz(new B.c(g,v+t+Math.max(0,u-2*t)*0.4),t)}s=k.ga72()
r=s.b
q=k.gSJ()
p=new B.c(k.gj8().a+q.a+16,k.gBf()-q.b)
o=p.a1(0,new B.c(g,v))
n=o.a
m=o.b
t=m>0?Math.min(r,(n*n+m*m)/(2*m)):r
l=new B.c(g,Math.min(s.a.b,v+t))
return new B.uz(l,Math.min(t,p.a1(0,l).gbB()))},
ga72(){var x=this.a,w=this.b.aR(new B.i(0,0,0+x.a,0+x.b)),v=w.b,u=w.d-v
return new B.uz(new B.c(w.gan().a,v+u*0.62),Math.min(u*0.462,(w.c-w.a)*0.3))},
gSJ(){var x=this,w=C.b.q(280*x.gd1(),230,300),v=x.gd1(),u=x.a
u=x.b.aR(new B.i(0,0,0+u.a,0+u.b))
u=u.d-u.b<540?164:202
return new B.y(w,C.b.q(270*v,u,320)*x.c)},
a0R(d){var x,w,v,u,t,s,r,q,p,o,n=this
if(d===D.dV){x=n.a
w=n.b
v=0+x.a
u=0+x.b
if(B.b7(x)===C.D)t=new B.i(w.aR(new B.i(0,0,v,u)).a,w.aR(new B.i(0,0,v,u)).b,w.aR(new B.i(0,0,v,u)).c,n.gnt().b+14)
else{s=n.gnt()
r=n.gj8()
q=w.aR(new B.i(0,0,v,u))
x=B.b7(x)===C.w?n.lT(D.dV).b:w.aR(new B.i(0,0,v,u)).d
t=new B.i(s.c,r.d,q.c,x)}p=new B.uz(t.gan(),C.c.bM(B.a([n.gl9().b,Math.max(0,(t.c-t.a)/2-16),Math.max(0,(t.d-t.b)/2-8)],y.n),C.dk))}else p=n.gl9()
o=B.cJ(p.a,p.b/0.91)
x=n.a
return new B.P(o.a,o.b,x.a-o.c,x.b-o.d)},
lT(d){var x,w,v,u,t,s,r=this,q=r.a,p=r.b.aR(new B.i(0,0,0+q.a,0+q.b)),o=p.a,n=p.c,m=p.d,l=n-o,k=p.gan().a
if(B.b7(q)===C.D||B.b7(q)===C.w){x=d===D.cu
if(B.b7(q)===C.D){w=x?new B.aa(Math.min(l-2*r.gd0(),480),48,m-10):new B.aa(Math.min(l-16,500),64,m-6)
v=w.c
q=w.a/2
return new B.i(k-q,v-w.b,k+q,v)}u=n-r.gd0()
if(x)return new B.i(o+r.gd0(),m-62,u,m-14)
return new B.i(Math.max(r.gnt().c+10,u-440),m-66,u,m-10)}q=r.c
t=B.bGC(k,326,o+r.gd0(),n-r.gd0()-(122+182*q)-12)
q=14*q
s=m-20-58-q
return new B.i(t,s,t+326,s+(58+q))},
ga41(){var x,w=this,v=w.b,u=w.a,t=0+u.a
u=0+u.b
x=v.aR(new B.i(0,0,t,u))
u=v.aR(new B.i(0,0,t,u))
return x.d-x.b<u.c-u.a&&w.lT(D.cu).a-24-w.gj8().a>=w.gSJ().a},
gBf(){var x=this.lT(D.cu),w=x.b,v=x.d,u=this.a
if(B.b7(u)===C.D||B.b7(u)===C.w)u=w-12
else u=this.ga41()?v:w-16
return u},
gMl(){var x,w,v,u,t,s,r,q=this,p=q.gl9(),o=p.a,n=q.a
if(B.b7(n)===C.D){x=q.b
w=0+n.a
n=0+n.b
v=o.b
return new B.i(x.aR(new B.i(0,0,w,n)).a+24,Math.max(v+p.b-60,v+30),x.aR(new B.i(0,0,w,n)).c-24,q.gBf())}if(B.b7(n)===C.w){u=q.gh2()
return new B.i(u.a,u.d+10,u.c,q.gBf())}t=q.gj8().a
s=q.gBf()
r=s-q.gSJ().b
return new B.i(t,r,Math.min(t+360,q.Zk(C.b.q(o.b,r,s),16)),s)},
Zk(d,e){var x,w=this,v=w.gl9(),u=v.a,t=v.b,s=Math.abs(d-u.b),r=w.a
if(!(B.b7(r)===C.D||B.b7(r)===C.w)&&w.ga41())r=w.lT(D.cu).a-24
else{x=w.b.aR(new B.i(0,0,0+r.a,0+r.b))
r=B.b7(r)===C.D?24:w.gd0()
r=x.c-r}x=s>=t?1/0:u.a-Math.sqrt(t*t-s*s)-e
return Math.min(r,x)},
bak(d){return this.Zk(d,24)},
gaj5(){var x,w,v,u,t,s,r,q,p,o=this,n=o.a,m=o.b.aR(new B.i(0,0,0+n.a,0+n.b)),l=m.a,k=m.b,j=m.c
if(B.b7(n)===C.D||B.b7(n)===C.w){x={}
x.a=null
w=o.gl9()
v=w.a
x.a=v
u=w.b
if(B.b7(n)===C.w){n=v.a
t=new B.j(n-u,n+u)}else t=new B.j(l+34,j-34)
n=new A.aC6(x)
x=n.$1(t.a)
return new B.IZ(n.$1(t.b),x)}s=Math.max(120,200*o.gd1())
r=330*o.gd1()
q=Math.min(Math.min(k+(m.d-k)*0.42,o.gl9().a.b)+r/2,o.gMl().b)
p=Math.max(q-r,o.gj8().d+4)
return new B.IZ(new B.i(j-s,p,j,q),new B.i(l,p,l+s,q))},
gnt(){var x,w=this,v=w.a,u=w.b.aR(new B.i(0,0,0+v.a,0+v.b)),t=u.a,s=u.b,r=u.c,q=u.d,p=r-t
if(B.b7(v)===C.w)return new B.i(t,s,Math.min(t+p*0.54,r-w.gd0()-188-8-10),q)
x=w.lT(D.dV).b-8
return B.b7(v)===C.D?new B.i(t,s+(q-s)*0.36,r,x):new B.i(t,s,t+Math.min(560,p*0.48),x)},
ga2_(){var x,w=this.a
if(B.b7(w)===C.D||B.b7(w)===C.w)w=D.a9d
else{w=this.gd0()
x=this.gj8()
x=new B.P(w,x.d-x.b+36,34,40)
w=x}return w},
gWo(){var x,w=this,v=w.b,u=w.gd0(),t=w.a
if(B.b7(t)===C.D||B.b7(t)===C.w)x=12
else{x=w.gj8()
x=x.d-x.b+22}return v.W(0,new B.P(u,x,w.gd0(),v.aR(new B.i(0,0,0+t.a,0+t.b)).d-w.lT(D.jm).b+24))},
ghw(){var x,w,v=this,u=v.b,t=v.a
if(B.b7(t)===C.D)t=new B.P(v.gd0(),14,v.gd0(),0)
else{x=u.aR(new B.i(0,0,0+t.a,0+t.b))
x=Math.min(520,(x.c-x.a)*0.44)
if(B.b7(t)===C.D||B.b7(t)===C.w)w=14
else{w=v.gj8()
w=w.d-w.b+22}x=new B.P(x,w,B.b7(t)===C.D||B.b7(t)===C.w?v.gd0():60,0)
t=x}return u.W(0,t)},
goz(){var x,w=this.b,v=this.a,u=0+v.a
v=0+v.b
x=w.aR(new B.i(0,0,u,v))
v=w.aR(new B.i(0,0,u,v))
return w.W(0,new B.P((x.c-x.a)*0.04,58,(v.c-v.a)*0.04,40))},
k(d,e){if(e==null)return!1
return e instanceof A.Er&&e.a.k(0,this.a)&&e.b.k(0,this.b)&&e.c===this.c},
gM(d){return B.ag(this.a,this.b,this.c,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a)}}
A.Es.prototype={
n(d){var x,w=this,v=null,u=d.ai(y.w).f,t=w.e,s=t?C.r:C.p
t=t?C.az:C.ae
t=B.a([B.al(v,v,v,E.Ma(new A.fI(w.c,u.q0(w.d,C.l).ee(D.E9),!0,!1,v),v,t),!0,v,v,v,!1,v,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v)],y.p)
x=w.f
if(x!=null)t.push(new A.vp("Reintentar",v,!1,v,x,v))
return B.S(t,s,v,C.f,C.J,10,C.k)}}
A.Pr.prototype={
n(d){return B.fj(new A.wW(new A.aMF(this),null),null,A.c1V(this.c,this.d))}}
A.a4U.prototype={
n(d){var x=null,w=this.c
return new B.eX(new B.fv(w),B.ff(B.al(x,x,x,this.e,!0,x,x,x,!1,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,this.d,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new B.qn(w,x),x,x,x,x,x,x),x,x),x)}}
A.th.prototype={
n(d){var x=this.c
return B.bM(new B.h4(x,new B.cd(x,this.d,null),null),x,null)}}
A.a3I.prototype={
n(d){var x=this.c
return B.x4(new A.th(x,this.d,null),!x)}}
A.abj.prototype={
n(d){var x=null
return B.bh(x,B.al(x,x,x,x,!0,x,x,x,!1,x,!1,x,x,x,x,x,x,x,x,x,x,x,x,this.c,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x),1,x,0,x,0,1)}}
A.a4W.prototype={
n(d){var x=this.c.z
return new B.cw(B.bo(C.dd,null,null,new A.aaZ(x,x),C.K),null)}}
A.S9.prototype={
i(){var x=this.a
if(x!=null)x.i()
this.bt()}}
A.aaZ.prototype={
a0(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null
if(e.gag(0))return
x=e.a
w=e.b
v=new B.i(0,0,0+x,0+w)
u=this.b
t=u.a
if(t!=null){s=u.b
r=u.c
q=u.e
p=u.w
o=r==null
n=o?g:r.a
if(n==null)n=e.hE(C.j)
m=s.a*3.141592653589793/180
l=s.b*3.141592653589793/180
k=1-p
j=Math.pow(k,1.7)
i=p<1?Math.pow(k,1.3)*Math.min(p*12,1):0
k=y.n
h=y.i
x=B.a5(B.a([x,w],k),h)
C.c.H(x,B.a([n.a,n.b],k))
w=o?g:r.b
x.push(w==null?e.gcC()*0.42:w)
x.push(o?0:u.d)
C.c.H(x,B.a([Math.sin(m),Math.cos(m),Math.sin(l),Math.cos(l)],k))
C.c.H(x,B.a([q.a,q.b,q.c],k))
x.push(C.b.F(u.f,1000))
x.push(u.r)
w=u.y?1:0
C.c.H(x,B.a([1+2.6*(1-j),i,w,0],k))
C.c.H(x,u.x)
h=B.bb(x,0,h)
x=J.a2(h.a)
h=h.b
u=new B.b2(x,h)
k=t.d
while(u.p()){w=u.c
w=w>=0?new B.j(h+w,x.gC()):B.X(B.ay())
o=k.toTypedArray()
o.$flags&2&&B.V(o)
o[w.a]=w.b}return B.CZ(d,v,t)}$.n()
x=B.m()
x.saf(B.cy(e.hE(C.j),e.gn0()*0.75,C.E_,C.Eh,C.o,g,g,0))
d.b7(v,x)},
aZ(d){return d.b!==this.b}}
A.yZ.prototype={
Z(){return new A.Vr(B.I(y.N,y.aF))}}
A.Vr.prototype={
cW(){return this.R6()},
i(){this.R6()
this.awg()},
R6(){var x,w,v,u,t
for(x=this.e,w=new B.d7(x,x.r,x.e);w.p();){v=w.d
u=v.r
if(u!=null){t=u.b
t===$&&B.b()
t.i()
u=u.c
u===$&&B.b()
u.i()}v.r=null}x.a5(0)},
abm(d){var x,w,v,u=this,t=u.e,s=d.a,r=t.h(0,s)
if(r==null){r=u.c.ai(y.w).f
x=u.c.ai(y.D)
if(x==null)x=C.d7
w=u.a.d
v=u.c
v.toString
r=A.c5R(d,x.w,Math.min(B.N(v,C.bD,y.l).w.b,3),w,new A.o8(d,r.b))
t.u(0,s,r)
t=r}else t=r
return t},
n(d){var x,w,v,u,t,s=this,r={}
r.a=r.b=null
x=s.a
x.toString
w=x.c
v=x.d
r.b=v
r.a=x.e
x=d.ai(y.w).f
u=d.ai(y.D)
if(u==null)u=C.d7
t=new B.hJ([x.b,v,u.w,B.N(d,C.bD,y.l).w.b])
if(!t.k(0,s.d)){s.d=t
s.R6()}return B.bM(new A.zb(w.d,w.b.y,new A.b73(r,s),null),!0,null)}}
A.xy.prototype={
axZ(a8,a9,b0,b1,b2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=b1.gh2(),i=b1.gl9(),h=new A.bgg(a9,b2),g=new A.bgh(a8,h),f=new A.bge(),e=g.$1(100),d=a8.c,a0=C.e.v(d,$.bWH()),a1=C.e.v(d,$.bWI())?0.95:0.76,a2=a0?0.24:0.02,a3=j.c,a4=j.d,a5=j.b,a6=a1+a2,a7=Math.min((a3-j.a)/(e.b.c/100),(a4-a5)/a6)
e.i()
x=h.$1(a7)
k.b!==$&&B.aU()
k.b=x
w=g.$1(a7)
v=i.a
u=i.b
t=a3>v.a
s=t?Math.min(a4,v.b-u+0.18*a7*0.72):j.gan().b+a7*a6/2
if(!t)r=s-a7*a2
else r=a0?v.b-u-a7*0.11:s-a7*a2
a3=j.gan().a-w.b.c/2
a5=Math.max(a5+a7*a1,r)-f.$1(w)
k.c!==$&&B.aU()
k.c=new B.c(a3,a5)
d=(d.length===0?C.dx:new B.hw(d)).a
a4=new B.B6(d,0,0)
a6=k.f
q=0
p=null
for(;a4.Aa(1,a4.c);q=n){o=a4.d
if(o==null)o=a4.d=C.e.aE(d,a4.b,a4.c)
n=q+o.length
x=q<n
m=x?q:n
l=w.pV(new B.iv(q,n,C.F,!1,m,x?n:q))
if(C.e.bo(o).length===0||l.length===0)continue
if(p==null)p=C.c.ga6(l).a
a6.push(new B.uy(new B.c(a3+(C.c.ga6(l).a-p),a5+0),o))}d=f.$1(w)
a3=a7*0.72
k.d!==$&&B.aU()
k.d=d-a3/2
k.e!==$&&B.aU()
k.e=a3
w.i()},
i(){var x,w=this.r
if(w!=null){x=w.b
x===$&&B.b()
x.i()
w=w.c
w===$&&B.b()
w.i()}this.r=null}}
A.ait.prototype={
a0(b8,b9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7=this.b.gMD()
if(b7==null)return
x=b7.a
w=b7.b
v=b7.gt8()
u=b7.e
t=b7.f
if(u>0&&t===0)return
s=t>0?w:x
if(s.a==="hoy")return
r=this.c.$1(s)
q=r.f
p=r.r
if(p==null){o=r.b
o===$&&B.b()
p=r.r=A.bDF(q,D.aTw,r.a,o)}n=this.d
m=n.a
l=n.b
k=Math.max(1,q.length-1)
for(o=B.bb(q,0,y.bV),j=J.a2(o.a),o=o.b,i=new B.b2(j,o),h=b8.a,g=p.a,f=m.a,e=m.b,d=l*0.84,a0=v<0;i.p();){a1=i.c
a1=a1>=0?new B.j(o+a1,j.gC()):B.X(B.ay())
a2=a1.a
a3=a1.b.a
a4=a2/k
a5=A.c5S(b7,a0?a4:1-a4)
a6=Math.max(0,a5)
a7=g[a2].b.a
a1=r.d
a1===$&&B.b()
a8=a3.a+a7/2-f
a9=a3.b+a1-e
b0=Math.sqrt(a8*a8+a9*a9)
b1=r.e
b1===$&&B.b()
b2=d-b1*0.4
b3=b0+(Math.min(b0,b2)-b0)*a5
b4=C.b.q(Math.atan2(a8,-a9),-0.75,0.75)
J.aj(h.save())
h.translate(f+a8/b0*b3,e+a9/b0*b3)
a9=Math.min(1,a6*1.5)
h.rotate(b4*(a9*a9*(3-2*a9))*180/3.141592653589793,0,0)
a9=1-0.34*a6
h.scale(a9,a9)
h.translate(-a7/2,-a1)
a1=Math.max(0.55,C.b.q((l-b0)/(b2-b0),0,1))
a1=C.b.q((a5-a1)/(1-a1),0,1)
b5=1-a1*a1*(3-2*a1)
a1=C.b.q((a5-0.12)/0.58,0,1)
b6=a1*a1*(3-2*a1)
p.N0(b8,a2,b5*(1-b6),b5*b6)
h.restore()}},
aZ(d){return d.b!==this.b||!d.d.k(0,this.d)}}
A.a0w.prototype={
am(){this.aM()
$.ch.cs$.a.N(0,this.gd8())},
i(){$.ch.cs$.a.O(0,this.gd8())
this.aj()}}
A.ac6.prototype={
V(){return"TripKind."+this.b}}
A.vs.prototype={
gt8(){return this.b.y>=this.a.y?-1:1},
k(d,e){var x=this
if(e==null)return!1
return e instanceof A.vs&&e.a.a===x.a.a&&e.b.a===x.b.a&&e.c===x.c&&e.d===x.d&&e.e===x.e&&e.f===x.f},
gM(d){var x=this
return B.ag(x.a.a,x.b.a,x.c,x.d,x.e,x.f,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a)}}
A.aZK.prototype={
gb4(){return this.a.a==="hoy"&&this.b.a==="ultima-glaciacion"?D.a8:D.fH},
glI(){var x=this.r,w=this.gb4()===D.a8?0.6:0.45,v=this.gb4()===D.a8?4.2:1.7
return A.di(x-w,0,v)},
gkr(){var x=this,w=x.r,v=x.gb4()===D.a8?0.6:0.45,u=x.gb4()===D.a8?4.2:1.7,t=x.gb4()===D.a8?1:0.9
return A.di(w-v-u,0,t)},
gt2(){var x=this,w=x.b,v=x.gb4(),u=x.r
return new A.vs(x.a,w,v,A.di(u,0,x.gb4()===D.a8?0.6:0.45),x.glI(),x.gkr())},
d7(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=d*n.f
if(n.e&&n.y==null){n.r=n.r-m*1.3
n.a8z(d,!0)
return n.r<=0}x=n.r+=m
if(n.y==null)w=x>=(n.gb4()===D.a8?0.6:0.45)
else w=!1
if(w)if(n.d){n.y=n.x
n.aUc()}else{w=n.w
n.w=w+(x-(n.gb4()===D.a8?0.6:0.45))
n.r=n.gb4()===D.a8?0.6:0.45}if(n.gb4()===D.a8)n.aER(m,d)
else{x=n.y
if(x!=null){w=n.gb4()===D.a8?4.2:1.7
v=w+(n.gb4()===D.a8?1:0.9)
w=n.r
u=A.di(w-(n.gb4()===D.a8?0.6:0.45),0,v)
t=130*-n.gt2().gt8()*v
s=n.z-t/4
w=1-u
r=Math.pow(w,4)
q=x.b
p=A.bGo(u)
n.Q=(t*Math.pow(w,3)+s*20*u*Math.pow(w,3))/v*n.f
w=x.a
o=n.c
x=x.c
n.x=new B.dX(C.b.q(w+(o.a-w)*p,-85,85),C.b.F(q+t*((1-r)/4)+s*(u*u*(10+u*(-20+u*(15-4*u))))+180,360)-180,C.b.q(x+(o.c-x)*p,1,24))}else n.aHC(d)}x=n.r
w=n.gb4()===D.a8?0.6:0.45
r=n.gb4()===D.a8?4.2:1.7
q=n.gb4()===D.a8?1:0.9
return x>=w+r+q},
a8z(d,e){var x,w,v=this,u=v.r,t=A.di(u,0,v.gb4()===D.a8?0.6:0.45)
u=130*t*t
x=e?u*-v.gt2().gt8():u*(2.6*t-1.6)*-v.gt2().gt8()
u=x*(e?1:Math.sqrt(v.f))
v.Q=u
w=v.x
v.x=new B.dX(C.b.q(w.a,-85,85),C.b.F(w.b+u*d+180,360)-180,C.b.q(w.c,1,24))},
aHC(d){return this.a8z(d,!1)},
aUc(){var x,w,v=this
if(v.gb4()===D.a8)return
x=C.b.F((C.b.F(v.c.b-v.x.b+180,360)-180)*-v.gt2().gt8(),360)
w=x<300?x+360:x
v.z=w*-v.gt2().gt8()},
aER(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=m.x,k=m.r,j=m.w,i=m.gb4()===D.a8?0.6:0.45,h=m.gb4()===D.a8?4.2:1.7,g=A.di(k-i,0,h)>0.8
h=m.r
i=m.gb4()===D.a8?0.6:0.45
i=A.iB(A.di(h,1,i+(m.gb4()===D.a8?4.2:1.7)*0.8))
x=g?m.c:new B.dX(C.h.q(55,-85,85),C.b.F(-46+9*i+180,360)-180,C.b.q(1.3,1,24))
w=0.7+2.6*A.iB(A.di(k+j,0,1))
k=new A.aZL(w,d,Math.exp(-w*d))
j=x.a
v=k.$2(m.x.a-j,m.as.a)
u=v.a
t=v.b
i=x.b
s=k.$2(C.b.F(m.x.b-i+180,360)-180,m.as.b)
r=s.a
q=s.b
h=x.c
p=k.$2(m.x.c-h,m.as.c)
o=p.a
m.as=new B.Yi(t,q,p.b)
n=g?1-A.iB(A.di(m.gkr(),0.3,1)):1
k=C.b.q(j+u*n,-85,85)
i=C.b.F(i+r*n+180,360)-180
m.x=new B.dX(k,i,C.b.q(h+o*n,1,24))
m.Q=e>0?(C.b.F(i-l.b+180,360)-180)/e:0},
gd1(){var x,w,v,u=this
if(u.gb4()===D.a8)return 1+0.02*A.CG(u.gkr(),0,0.4,0.4,1)
x=u.r
x=A.iB(A.di(x,0,u.gb4()===D.a8?0.6:0.45))
w=u.r
w=A.CG(A.di(w,0,u.gb4()===D.a8?0.6:0.45),0,0.25,0.25,0.6)
if(u.gkr()===0)return 1-0.06*x+0.012*w
v=u.gkr()
return v<0.42?0.94+0.08*A.bGo(v/0.42):1+0.02*Math.cos((v-0.42)/0.58*3.141592653589793*1.5)*(1-A.di(v,0.42,1))},
b6U(d){var x,w,v,u,t=this
if(t.y==null){x=Math.sin(t.w*5)
w=A.di(t.w,0,0.3)
v=t.r
return 0.09*Math.pow(A.di(v,0,t.gb4()===D.a8?0.6:0.45),3)+0.006*x*w}x=t.r
u=x-(t.gb4()===D.a8?0.6:0.45)-d*0.17
x=new A.aZM()
if(u<1.55)return x.$7(u,0,1.55,0.09,0.7,0.55,0.62)
if(u<2.18)return x.$7(u,1.55,2.18,0.7,1,0.62,0.3)
x=Math.min((u-2.18)/0.3,1)
return 1+0.01*Math.sin(x*3.141592653589793)*(1-x)},
gb5T(){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
if(l.gb4()===D.a8){x=A.iB(A.di(l.r,0.1,1.3))
w=l.r
v=l.gb4()===D.a8?0.6:0.45
u=l.gb4()===D.a8?4.2:1.7
t=l.gb4()===D.a8?4.2:1.7
s=l.gb4()===D.a8?1:0.9
s=A.iB(A.di(w-v,u*0.82,t+s*0.7))
t=l.r
w=A.iB(A.di(t-(l.gb4()===D.a8?0.6:0.45),0.2,1.5))
v=l.r
u=l.gb4()===D.a8?0.6:0.45
t=l.gb4()===D.a8?4.2:1.7
r=l.gb4()===D.a8?4.2:1.7
q=l.gb4()===D.a8?1:0.9
return B.a([x*(1-s),0,w*(1-A.iB(A.di(v-u,t*0.88,r+q))),0],y.n)}p=A.di(l.w,0,0.4)*(0.5+0.5*Math.sin(l.w*4.2))
o=A.CG(l.glI(),0,0.32,0.45,1)
x=A.bGo(A.di(l.gkr(),0.12,0.66))
n=A.CG(l.gkr(),0.3,0.56,0.56,1)
w=l.r
m=A.di(w,0,l.gb4()===D.a8?0.6:0.45)-1
w=l.r
w=A.iB(A.di(w,0,l.gb4()===D.a8?0.6:0.45))
v=l.r
v=A.di(v,0,l.gb4()===D.a8?0.6:0.45)
u=l.r
return B.a([(0.013*(1+2.6*m*m*m+1.6*m*m)+0.004*p+0.022*o)*(1-x),1.95*w*v,(Math.pow(A.di(u,0,l.gb4()===D.a8?0.6:0.45),1.5)+0.25*o+0.12*p)*(1-A.iB(A.di(l.gkr(),0.45,1)))+0.45*n,A.CG(l.glI(),0.06,0.16,0.62,1)*(1-l.gkr())],y.n)},
gb9p(){var x,w,v,u,t,s,r,q,p=this
if(p.gb4()===D.a8){x=p.glI()
w=A.di(x,0.12,0.9)
return B.a([2,-0.3+0.92*(w+0.03*Math.sin(w*3.141592653589793*6)*(1-w)*A.di(w,0,0.15))+0.75*A.iB(A.di(x,0.84,1)),A.iB(A.di(x,0.08,0.2))*(1-A.iB(A.di(p.gkr(),0.1,0.9))),131-44.4*A.iB(A.di(x,0,0.5))],y.n)}v=p.r
v=A.di(v,0,p.gb4()===D.a8?0.6:0.45)
u=p.gb4()===D.a8?0.6:0.45
t=p.glI()
s=p.gb4()===D.a8?4.2:1.7
r=A.di(v*u+t*s,0.05,0.75)
s=p.glI()
v=p.gb4()===D.a8?4.2:1.7
u=p.gkr()
t=p.gb4()===D.a8?1:0.9
q=A.di(s*v+u*t,0.95,2.42)
return B.a([1.35-1.75*A.iB(r),-0.25+1.6*q*(0.45+0.55*q),Math.max(A.CG(r,0,0.1,0.9,1),A.CG(q,0,0.1,0.8,1)*1.1),0],y.n)}}
A.aOe.prototype={
axH(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=new B.f5()
g.f0(d)
x=new A.aOf(g)
w=g.aL()*3.141592653589793*2
for(v=h.a,u=h.b,t=h.c,s=h.d,r=0;r<24;++r){q=1-2*(r+0.5)/24
p=Math.sqrt(1-q*q)
o=r*2.399963+w
n=new B.nE(p*Math.sin(o)+0.24*x.$0(),q+0.24*x.$0(),p*Math.cos(o)+0.24*x.$0())
m=A.a8l(n,1/Math.sqrt(A.PQ(n,n)))
l=A.aOg(D.aMp,m)
k=g.anH()?1:-1
j=A.aOg(m,new B.nE(l.a*k+0.8*x.$0(),l.b*k+0.8*x.$0(),l.c*k+0.8*x.$0()))
i=0.55*x.$0()
v.push(m)
n=new B.nE(j.a+m.a*i,j.b+m.b*i,j.c+m.c*i)
u.push(A.a8l(A.a8l(n,1/Math.sqrt(A.PQ(n,n))),0.42+0.3*g.aL()))
t.push(g.aL())
s.push(g.aL())}},
bac(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i="ultima-glaciacion",h=y.n,g=B.a([],h),f=B.a([],h),e=a0.y,d=(e==null?a0.x:e).b*3.141592653589793/180
for(e=j.b,x=a0.a,w=x.a==="hoy",v=j.d,u=j.c,t=j.a,s=0;s<24;++s){r=a0.b6U(u[s])
q=A.bMz(t[s],e[s],r)
p=t[s]
p=Math.atan2(p.a,p.c)
o=a0.b
n=a0.r
C.b.q(n/((w&&o.a===i?D.a8:D.fH)===D.a8?0.6:0.45),0,1)
n=a0.r
m=(w&&a0.b.a===i?D.a8:D.fH)===D.a8?0.6:0.45
l=(w&&a0.b.a===i?D.a8:D.fH)===D.a8?4.2:1.7
C.b.q((n-m)/l,0,1)
l=a0.r
n=(w&&a0.b.a===i?D.a8:D.fH)===D.a8?0.6:0.45
m=(w&&a0.b.a===i?D.a8:D.fH)===D.a8?4.2:1.7
k=(w&&a0.b.a===i?D.a8:D.fH)===D.a8?1:0.9
C.b.q((l-n-m)/k,0,1)
o=o.y>=x.y?-1:1
o=C.b.F(((p-d)*-o+1.5707963267948966)/6.283185307179586,1)
p=v[s]
n=a0.r
m=(w&&a0.b.a===i?D.a8:D.fH)===D.a8?0.6:0.45
l=(w&&a0.b.a===i?D.a8:D.fH)===D.a8?4.2:1.7
C.c.H(g,B.a([q.a,q.b,q.c,C.b.q((C.b.q((n-m)/l,0,1)-0.16-0.36*(o*0.8+0.2*p))/0.15,-1,1)],h))
p=e[s]
C.c.H(f,B.a([p.a,p.b,p.c,r],h))}h=B.a5(g,y.i)
C.c.H(h,f)
return h}}
A.MQ.prototype={
Z(){return new A.Vs(null,null)}}
A.Vs.prototype={
gPP(){var x,w=this,v=w.d
if(v===$){x=B.cu(C.al,null,C.ll,null,null,w)
w.d!==$&&B.af()
w.d=x
v=x}return v},
am(){var x=this
x.awi()
x.a.c.y.a_(x.gR9())
x.Ra()},
aO(d){var x,w,v=this
v.aY(d)
x=d.c
if(v.a.c===x)return
w=v.gR9()
x.y.T(w)
v.a.c.y.a_(w)
v.Ra()},
Ra(){var x,w,v,u=this.a.c.y.a
A:{x=u instanceof A.vs&&1===u.d&&0===u.e
break A}w=this.gPP()
v=w.r
if(x===(v!=null&&v.a!=null))return
if(x)w.aoT()
else w.sl(w.a)},
cW(){return this.R7()},
R7(){var x,w,v=this.e
if(v!=null){x=v.w
x===$&&B.b()
w=x.b
w===$&&B.b()
w.i()
x=x.c
x===$&&B.b()
x.i()
v=v.x
v===$&&B.b()
x=v.b
x===$&&B.b()
x.i()
v=v.c
v===$&&B.b()
v.i()}this.e=null},
aVs(d){var x,w,v,u=this,t=u.c.ai(y.w).f.b,s=u.c
s.toString
x=Math.min(B.N(s,C.bD,y.l).w.b,2)
s=d.b
w=new B.fW([d.a.a,s.a,u.a.d,t,x])
if(!w.k(0,u.f)){u.f=w
u.R7()}v=u.e
if(v==null){v=u.c.ai(y.D)
if(v==null)v=C.d7
s=u.e=A.c69(d,v.w,x,u.a.d,new A.o8(s,t))}else s=v
return s},
i(){var x=this
x.a.c.y.T(x.gR9())
x.gPP().i()
x.R7()
x.awj()},
n(d){var x=null,w=this.a.c,v=this.gPP()
return B.bM(new B.cw(B.bo(C.dd,x,x,new A.arc(w,v,this.gaVr(),new B.cT(B.a([w.y,v],y.A))),C.K),x),!0,x)}}
A.po.prototype={
V(){return"_Word."+this.b}}
A.Yu.prototype={
ay1(a5,a6,a7,a8,a9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=a8.gh2(),d=a8.gl9(),a0=a8.gd1(),a1=a8.a,a2=B.b7(a1)===C.D||B.b7(a1)===C.w,a3=new A.bkq(a6,a9),a4=new A.bkr(a3)
a1=y.n
x=B.a([],a1)
for(w=0;w<10;++w)x.push(a4.$2(""+w,100)/100)
v=C.c.bM(x,C.bk)
u=a4.$2(".",100)/100+0.02
t=new A.bks(a4)
x=a5.a.y
s=a5.b.y
r=Math.min(x,s)
q=Math.max(x,s)
p=new A.bkp()
s=B.a([],a1)
if(r<1)s.push(p.$1(Math.min(q,0.999999)*1e6)*v+u+t.$1(D.qH))
if(q>=1)s.push(p.$1(q)*v+t.$1(D.qG))
o=C.c.bM(s,C.bk)
x=t.$1(D.n5)
s=e.c
n=d.a
m=s<=n.a?e.d:n.b-d.b
n=a2?104:190
l=e.b
x=C.c.bM(B.a([n*a0,(s-e.a)/(o+(x+0.26)),(m-l)/0.72],a1),C.dk)
f.a!==$&&B.aU()
f.a=x
f.b!==$&&B.aU()
f.b=v*x
f.c!==$&&B.aU()
f.c=u*x
s=e.gan()
n=(l+m)/2
f.d!==$&&B.aU()
f.d=new B.c(s.a,n)
k=a8.gj8()
j=k.d
i=l<j?k.b-8:j
s=Math.max(1,n-x*0.72/2-i)
f.e!==$&&B.aU()
f.e=s
s=y.f
n=B.a([],s)
for(w=0;w<10;++w)n.push(new B.uy(C.j,""+w))
n.push(new B.uy(C.j,"."))
n=A.bDF(n,D.aTv,a7,a3.$1(x))
f.w!==$&&B.aU()
f.w=n
s=B.a([],s)
for(h=0;h<4;++h)s.push(new B.uy(C.j,D.En[h].c))
s=A.bDF(s,D.aTC,a7,a3.$2(x*0.27,1.12))
f.x!==$&&B.aU()
f.x=s
g=new A.bko()
s=g.$2("0",a3.$1(x))
f.f!==$&&B.aU()
f.f=s
a1=B.a([],a1)
for(h=0;h<4;++h)a1.push(g.$2(D.En[h].c,a3.$2(x*0.27,1.12)))
f.r!==$&&B.aU()
f.r=a1},
i(){var x,w=this.w
w===$&&B.b()
x=w.b
x===$&&B.b()
x.i()
w=w.c
w===$&&B.b()
w.i()
w=this.x
w===$&&B.b()
x=w.b
x===$&&B.b()
x.i()
w=w.c
w===$&&B.b()
w.i()}}
A.arc.prototype={
a0(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1=a0.b.y.a
if(a1==null)return
x=a1.a
w=a1.b
v=a1.c
u=a1.d
t=a1.e
s=a1.f
r=A.Kf(A.pu(u,0.7,1))
q=A.Kf(A.pu(s,0,0.22))
if(r===0||q===1)return
p=a0.d.$1(a1)
o=a0.c.x
o===$&&B.b()
n=Math.sin(o*2*3.141592653589793)
o=p.e
o===$&&B.b()
m=p.a
m===$&&B.b()
l=m*0.72
k=Math.min(0.32,2*o/l)
j=Math.min(l*0.35,o-l*0.05)
l=1-r
o=a2.a
J.aj(o.save())
i=p.d
i===$&&B.b()
o.translate(i.a,i.b-q*j)
a2.a3(1+k*l+0.1*q+0.014*n)
o.translate(0,m*0.72/2)
h=A.bHM(x,w,t)
g=v===D.a8?4.2:1.7
f=t===0?0:Math.abs(A.bHM(x,w,t+0.004)-A.bHM(x,w,t-0.004))/(0.008*g)
e=r*(1-q)
d=h<=0?0:A.Kf(A.pu(Math.log(h)/2.302585092994046,-0.1,0.1))
if(d<1)a0.a73(a2,p,Math.min(h*1e6,999999),f*1e6,-d,e*(1-d),l,0.1*n,!0)
if(d>0)a0.a73(a2,p,Math.max(h,1),f,1-d,e*d,l,0.1*n,!1)
o.restore()},
a73(c9,d0,d1,d2,d3,d4,d5,d6,d7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8={}
c8.a=c8.b=null
x=d0.b
x===$&&B.b()
c8.b=x
x=d0.c
x===$&&B.b()
w=d0.a
w===$&&B.b()
v=w*0.13
u=d0.w
u===$&&B.b()
t=d0.x
t===$&&B.b()
c8.a=t
s=C.b.h1(d1)
r=Math.abs(d1-s)<0.000001*Math.max(1,s)?s:d1
t=B.a([],y.gF)
for(q=0;q<6;++q){p=Math.pow(10,q)
o=r/p
s=Math.floor(o)
n=1-Math.min(1,1/p+Math.min(0.3,d2/p*0.06))
m=q===0
l=m?0.35:n
k=C.b.q((o-s-l)/(1-l),0,1)
j=s+k*k*(3-2*k)
m=m||s>0?1:Math.min(1,j)
t.push(new B.alm(q>0&&s===0,m,j))}i=d7?t[4].b:0
h=d7?0:A.pu(r,1.6,1.95)
g=new A.bu0(c8)
f=d7?g.$1(D.qH):g.$1(D.qF)+(g.$1(D.qG)-g.$1(D.qF))*h
m=C.c.eH(t,0,new A.btZ(c8))
x=i*x
e=-(g.$1(D.n5)+v+(m+x)+v+f)/2
d=d3*(w*0.72)*0.8
a0=new A.bu1(c8,c9,d,d0,d5)
a1=new A.btY(C.c.vk(t,new A.bu_()))
a0.$3(D.n5,e,d4)
e+=g.$1(D.n5)+v
for(q=t.length-1,m=u.a,k=c9.a,a2=1-d5,a3=i>0,a4=d4*i,a5=a4*a2,a4*=d5;q>=0;--q){a6=t[q]
j=a6.c
a7=a6.b
a8=a6.a
if(a7>0){a9=C.b.q((d2/Math.pow(10,q)-6)/20,0,1)
b0=a9*a9*(3-2*a9)
b1=b0*a1.$1(q)
b2=a8?a7*a7*(3-2*a7):1
a9=a8?0:(C.b.h1(j)-j)*b0
b3=q===0?d6:0
b4=j+a9+b3
b5=C.b.aQ(b4)
b6=b4-b5
for(a9=[new B.j(b5,b6),new B.j(b5+1,b6-1)],b3=1-0.6*b1,b7=0.85*b1,b8=0;b8<2;++b8){b9=a9[b8]
c0=b9.a
c1=b9.b
c2=b2*(1-Math.pow(Math.abs(c1),3))
if(!(c2<=0))b9=a8&&c0===0
else b9=!0
if(b9)continue
c3=C.h.F(c0,10)
b9=c1*1.25
c4=Math.sin(b9)*(w*0.72)*0.86
c5=w*0.72
c6=Math.cos(b9)*c5
b9=d0.e
b9===$&&B.b()
c7=C.b.q(c4+(c6-c5)/2-b9,0,c6)
J.aj(k.save())
b9=c8.b
k.translate(e+a7*b9-b9/2,d-w*0.72/2-(c4-c7/2))
k.scale(1,(c6-c7)/(w*0.72))
b9=m[c3]
c5=d0.f
c5===$&&B.b()
k.translate(-b9.b.a/2,w*0.72/2-c5)
c5=d4*c2
u.N0(c9,c3,c5*b3*a2,c5*Math.max(d5,b7))
k.restore()}e+=a7*c8.b}if(q===3&&a3){J.aj(k.save())
a9=d0.f
a9===$&&B.b()
k.translate(e,d-a9)
u.N0(c9,10,a5,a4)
k.restore()
e+=x}}e+=v
if(d7)return a0.$3(D.qH,e,d4)
a0.$3(D.qF,e,d4*(1-h))
a0.$3(D.qG,e,d4*h)},
aZ(d){return d.b!==this.b||d.c!==this.c||!J.k(d.d,this.d)}}
A.a0x.prototype={
am(){this.aM()
$.ch.cs$.a.N(0,this.gd8())},
i(){$.ch.cs$.a.O(0,this.gd8())
this.aj()}}
A.a0y.prototype={
i(){var x=this,w=x.aS$
if(w!=null)w.T(x.gdv())
x.aS$=null
x.awh()},
bE(){this.c1()
this.bV()
this.dw()}}
A.MT.prototype={
ga0g(){var x,w=this,v=!1
if(w.d.gyD()){x=w.e
A:{if(D.cu===x){v=w.y
break A}if(D.dV===x){v=w.f===D.eg
break A}break A}}return v},
gZ4(){if(this.r==null){var x=this.e
x=x===D.jm||x===D.jn}else x=!0
return x},
zl(d){var x=this
if(d===x.d)return x.X0()
x.d=d
if(!d.gyD())x.y=!1
x.adB()
if(x.x){x.x=!1
x.a7F()}else x.b.yA(d.dx)
x.R()},
a7F(){$.c7.ok$.push(new A.aCh(this))
return null},
bcK(){if(this.x)return
this.x=!0
this.R()},
X0(){if(!this.x)return
this.x=!1
this.R()},
f9(d){var x,w=this,v=w.e
if(d===v&&w.r==null)return
x=d===D.cu&&v!==d
w.e=d
w.adB()
w.R()
if(x)w.a7F()},
adB(){this.r=this.f=null
this.z=!1},
un(){var x=this
if(x.r!=null){x.r=null
x.R()}else if(x.x)x.X0()
else if(x.e!==D.cu)x.f9(D.cu)
else return!1
return!0},
bff(){this.y=!this.y
this.R()},
sa1c(d){if(d===this.z)return
this.z=d
this.R()},
n8(d){var x,w,v,u=this
if(u.e!==D.dV||d===u.f)return
x=u.f
u.f=d
if(d===D.eM){w=u.d.p1
v=B.cM(new B.oC(new B.ar(w,new A.aCj(),B.ah(w).j("ar<1,a6?>")),y.dH))
if(v!=null)u.b.fu(v,1.15)}else if(x===D.eM)u.b.yA(u.d.dx)
u.R()},
bfP(d){var x=d.e
if(x!=null)this.b.fu(x,1.6)},
gajs(){var x,w=this.w
A:{x=null
if(w!=null){x=this.a.ajr(w,this.d)
break A}break A}return x},
grH(){var x,w,v,u,t,s,r,q,p=this,o=null,n=p.e===D.dV&&p.f===D.eM,m=new B.aa(p.d,n,p.w)
if(m.k(0,p.as))return p.at
p.as=m
x=B.a([],y.u)
for(w=p.d.dy,v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u){t=w[u]
x.push(new A.pY(t.a,t.b,t.c,!1,o))}if(n)for(w=p.d.p1,v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u){s=w[u]
r=s.e
if(r!=null)x.push(new A.pY(s.a,r,o,!1,new A.aCi(p,s)))}q=p.gajs()
if(q!=null){w=p.w
w.toString
x.push(new A.pY(w,q.a,o,!0,o))}return p.at=x},
i(){this.Q=!0
var x=this.c
x.S$=$.ai()
x.L$=0
this.bt()}}
A.MU.prototype={
Z(){return new A.Vv(new B.bi(null,y.z),D.E4,B.t4(!0,"P\xe1gina de las eras",!1,C.wQ),B.d_(!0,"Todas las eras",!0,!0,null,null,!1))},
bcb(){return this.z.$0()},
anP(d){return this.Q.$1(d)},
vv(){return this.as.$0()},
an9(d){return A.cbP().$1(d)}}
A.Vv.prototype={
gnC(){var x,w,v,u,t=this,s=t.d
if(s===$){x=t.a.e
w=$.ai()
v=C.h.q(0,-85,85)
u=C.h.q(1,1,24)
t.d!==$&&B.af()
s=t.d=new A.MM(x,C.j,C.j,new B.aZ(null,w,y.eJ),new A.S9(new B.dX(v,0,u),D.k8,D.Ds,w),w)}return s},
gqj(){var x=this.f
return x===$?this.f=new A.Ov(new A.b78(this),B.aJ(y.B),C.ia,$.ai()):x},
gGp(){var x=this.r
return x===$?this.r=new A.a4L(this.a.c,B.aJ(y.q)):x},
am(){var x=this
x.aM()
$.a8.aA$.d.a_(x.ga9B())
x.gnC().y.a_(x.ga7L())
x.AE()},
aO(d){var x,w=this
w.aY(d)
if(w.a.r&&!d.r)$.a8.ok$.push(new A.b7L(w))
x=!1
if(!w.a.f.a.k(0,d.f.a))if(!w.z){x=w.w
x=x==null?null:x.d.a==="hoy"
x=x===!0}if(x)++w.ch},
i(){var x,w=this
$.a8.aA$.d.T(w.ga9B())
w.dx.i()
x=w.cy
if(x!=null)x.ap()
x=w.go
if(x!=null)x.ap()
x=w.k3
if(x!=null)x.ap()
w.id.i()
w.gGp().i()
x=w.w
if(x!=null)x.i()
x=w.gqj()
x.z=!0
x.bt()
x=w.gnC()
x.y.T(w.ga7L())
x.i()
w.aj()},
AE(){return this.aO4()},
aO4(){var x=0,w=B.F(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$AE=B.G(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:m={}
s.cy=B.bC(C.jh,s.gaHz())
m.a=m.b=m.c=null
u=4
k=m
x=7
return B.t(A.bzQ(s.a.c),$async$AE)
case 7:r=k.c=e
m.b=C.c.Ym(r.a,new A.b7q())
q=m.a=s.UU(r)
u=2
x=6
break
case 4:u=3
l=t.pop()
m=s.a8y()
v=m
x=1
break
x=6
break
case 3:x=2
break
case 6:if(s.c==null||s.w!=null){x=1
break}o=s.cy
if(o!=null)o.ap()
o=s.c
o.toString
n=B.N(o,C.z,y.l).w.ax
s.a.anP(null)
if(q.a!=="ultima-glaciacion")s.gGp().a6X(q.as)
if(n){o=s.gnC()
q=q.dx
o.ji(new B.dX(C.b.q(q.a,-85,85),C.b.F(q.b+180,360)-180,C.h.q(1,1,24)))
s.cy=B.bC(C.nU,s.ga78())}s.P(new A.b7r(m,s,n))
q=s.a
q.toString
o=s.c
o.toString
q.an9(B.a([A.yY(o,m.a)],y.g)).cg(new A.b7s(s),y.H)
case 1:return B.D(v,w)
case 2:return B.C(t.at(-1),w)}})
return B.E($async$AE,w)},
a8y(){var x,w=this
if(w.c==null||w.w!=null)return
x=w.cy
if(x!=null)x.ap()
w.a.anP(new A.b7n(w))},
UU(d){var x=new A.b7H(d),w=x.$1(this.a.x)
x=w==null?x.$1("ultima-glaciacion"):w
return x==null?C.c.Mj(d.a,new A.b7G()):x},
af1(){var x,w=this
if(w.x)x=w.y||w.w.d.a==="hoy"
else x=!1
if(x)w.a79()},
a79(){var x,w=this
if(w.c==null||w.z)return
x=w.cy
if(x!=null)x.ap()
w.P(new A.b7F(w))
w.a.bcb()},
aF0(){var x,w=this
if(w.c==null)return
w.dx.bs()
x=w.w
if(x.d.a==="hoy")x.zl(w.UU(x.a))
else w.Rb()
w.afW()},
afW(){var x,w,v=this,u=v.w,t=u.d,s=u.e,r=u.x,q=u.r
if(!v.a.r||t.a==="hoy")return
x=s!==D.cu||r||q!=null
w=new B.XZ(t.a,x)
if(w.k(0,v.db))return
if(x&&!v.dx.gbG())v.dx.bs()
v.db=w
v.a.y.$1(w)},
aGv(){var x=this,w=x.gnC().y.a,v=w!=null
if(v?w.f>0:x.Q)x.Rb()
if(v!==x.Q)x.P(new A.b7c(x,v))},
Rb(){var x,w,v,u,t,s,r,q,p,o=this
if(o.as)return
o.P(new A.b7p(o))
x=o.w
w=x.a
v=x.d
o.gGp().ap_(w,v)
u=o.a
u.toString
t=B.a([],y.g)
for(s=w.a,r=s.length,q=0;q<s.length;s.length===r||(0,B.p)(s),++q){v=s[q]
p=o.c
p.toString
t.push(A.yY(p,v))}u.an9(t)},
abM(d){var x,w=this
if(w.c==null)return
x=w.w
x.toString
if(d&&x.d.a==="hoy"){x.zl(w.UU(x.a))
w.P(new A.b7t(w))
w.cy=B.bC(C.nU,w.ga78())
return}w.P(new A.b7u(w,d))
w.af1()},
aVf(){return this.P(new A.b7E(this))},
azt(){this.P(new A.b79(this))
var x=this.gnC().b
if(x!=null)x.qr()},
aF4(){var x,w=this
if(w.ay)return
w.ay=!0
x=w.cy
if(x!=null)x.ap()
w.a.vv()},
aU3(d){var x
if(d.a==="hoy")this.aF4()
else{x=this.cy
if(x!=null)x.ap()
this.w.zl(d)}},
aF8(d){return this.w.f9(d)},
aFd(d){var x=this.w
return x.f9(d===x.e?D.cu:d)},
aF6(d,e){var x=!1
if(e instanceof B.fQ)if(e.b.k(0,C.cK)){x=this.w
x=x==null?null:x.un()
x=x===!0}if(x)return C.b0
return d.giD()?this.a9F(d,e):C.aD},
a9F(d,e){if(!this.Q||!(e instanceof B.fQ)||!$.bWt().v(0,e.b))return C.aD
this.gnC().DO()
return C.b0},
aLJ(){return B.iD(new A.b7o(this))},
aOI(d){var x
this.dy=$.a8.aA$.d.c
x=this.w
x.r=d
x.R()},
aF3(){var x,w,v=this,u=v.w,t=u.a,s=u.d,r=u.r,q=u.x,p=u.gZ4()
v.afW()
if(v.as)v.gGp().ap_(t,s)
if(p!==v.fx){v.fx=p
v.fy=!1
x=v.go
if(x!=null)x.ap()
v.go=!p?null:B.bC(C.fe,new A.b7f(v))}if(q!==v.k1){v.k1=q
v.k2=!1
x=v.k3
if(x!=null)x.ap()
x=!q
v.k3=x?null:B.bC(new B.aP(3e5),new A.b7g(v))
if(x)v.a77(v.id)}x=v.ax
if(x!=null&&x!==s)v.ax=null
w=r!=null
if(w===v.fr)return
v.fr=w
if(w)return
v.a77(v.dy)
v.dy=null},
a77(d){$.a8.ok$.push(new A.b7m(this,d))
return null},
n(d){var x=this,w=null,v=x.w
return B.z7(!1,B.f_(C.ab,!0,w,v==null?w:B.bp(new A.b7K(x,v)),C.y,C.E,0,w,w,w,w,w,C.da),w,!0,w,x.dx,w,x.gaF5(),w)},
aF9(d,e,f){var x,w=this,v=null,u=e.a,t=e.d,s=e.r,r=e.x,q=A.yY(d,t),p=B.a7R(),o=w.k2,n=s==null,m=!n||r,l=B.aD(C.G,w.aFa(e,f),C.q,C.am,v),k=!r?C.a5:new A.MW(u.a,t,f,w.gTD(),e.gb40(),v)
if(n)n=C.a5
else{n=s.a
n=new A.Ep(A.yY(d,t),new A.KA(s,t,u,new A.b7v(e),v),new B.aw(n,y.O))}if(w.as){x=t.a==="hoy"?"Aqu\xed y ahora":"Hace "+A.Kj(t.y)
x=t.b+". "+x}else x=""
return new A.Ep(q,B.ff(B.aD(C.G,B.a([new B.mf(o,new A.a3I(m,l,v),v),new B.jh(C.d8,C.j,!0,C.aJ,!1,k,v),new B.jh(C.dm,C.j,!0,C.aJ,!1,n,v),new A.abj(x,v)],y.p),C.q,C.am,w.e),v,p),v)},
aFa(d,e){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l={}
l.a=l.b=null
l.b=d.a
l.a=d.d
x=d.e
w=d.gZ4()
if(x===D.cu)v=n.as||n.Q
else v=!1
u=new A.b7z(v)
t=n.gnC()
s=B.a([new A.a4W(t,D.b0X),new B.fD(u.$1(new A.b7w(n,d,e)),D.b11)],y.p)
r=e.a
if(B.b7(r)!==C.D)s.push(new B.fD(new B.jh(C.dm,C.j,!0,C.aJ,!1,x===D.dV?new A.abr(e,m):C.a5,m),D.b0S))
s.push(A.a4V(6,B.cX(!1,!1,n.aFb(d,e),m,m,m,m,!1,m,m,m,n.gaLX(),m,!0),m))
s.push(new B.fD(u.$1(new A.b7x(e)),D.b18))
if(n.Q&&!w)s.push(B.f0(B.eY(C.a4,m,C.aA,!0,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,t.gYV(),m,m,m,m,m,m),C.eX,D.b15,m,m,m))
t=x===D.dV
if(t)s.push(n.a8H("hoja",e.gnt()))
s.push(n.a8H("vistas",e.lT(x)))
if(n.at)q=new A.Es("No se ha podido dibujar el planeta. Los animales, el mar y la historia s\xed se pueden ver.",15,!0,n.gaVe(),m)
else q=!n.x&&n.z?D.aap:m
if(q!=null){p=!w
o=q}else{o=m
p=!1}if(p)s.push(new A.Pr(e,x,!1,o,D.R1))
if(t&&n.x&&!n.at&&n.ax!=null)s.push(new A.Pr(e,x,!0,new A.n0(n.gqj(),A.bKH(!0,n.ga3H()),m),D.b13))
s.push(A.a4V(5,u.$1(new A.b7y(l,n,e)),m))
u=D.awS.h(0,x)
s.push(A.a4V(4,n.aF1(d,e),u))
l=x===D.jn?l.a.ch:C.E
s.push(new A.aa9(e,l,d.z&&w,C.R3))
if(!(B.b7(r)===C.D||B.b7(r)===C.w)){l=e.gj8()
s.push(B.fj(A.a4V(2,new B.ba(C.ap,m,m,n.abN(new A.n0(n.gqj(),new A.Ky(d.gao1(),n.id,m,m),m),D.ayM),m),m),D.b1_,l))}l=B.b7(r)===C.D||B.b7(r)===C.w?n.id:m
s.push(A.a4V(3,n.abN(new A.a4N(e,x,n.gaFc(),d.gao1(),l,m),F.JC),"Qu\xe9 mirar"))
return s},
abN(d,e){var x=this.as
return new A.th(!x,new A.a4O(x,e,d,null),null)},
a8H(d,e){return B.fj(B.bM(new A.n0(this.gqj(),C.dd,null),!0,null),new B.aw(d,y.O),e)},
aFb(d,e){var x=this,w=d.d.a===x.CW?x.cx:D.E4,v=x.ch,u=x.gnC(),t=x.a.c,s=d.d,r=e.a0R(d.e),q=d.d.a==="hoy"?x.a.f:null,p=d.ga0g(),o=x.as?d.grH():D.uI,n=x.gqj(),m=!x.fy&&!x.k2
return new B.cw(new A.ML(u,t,w,s,r,q,p,o,n,m,d.gZ4(),new A.b7B(x),new A.b7C(x),new A.b7D(x),new B.aw(v,y.a)),null)},
aF1(d,e){var x,w,v,u,t,s=this,r=null,q=d.d,p=d.e,o=d.a
A:{x=D.cu===p
if(x)w=!(s.as||s.Q)
else w=!1
if(w){w=C.a5
break A}if(x){w=s.as
v=s.a.w
u=s.gqj()
t=s.x&&!s.at&&s.ax!=null?A.bKH(!1,s.ga3H()):r
t=new A.th(!w,new A.MO(d,e,v,u,t,r),r)
w=t
break A}if(D.jm===p){w=new A.KB(q,o,e,s.gabd(),new A.b7a(d),r)
break A}if(D.jn===p){w=new A.aak(q,s.aGD(q),o,e,s.gabd(),new A.b7b(d),r)
break A}if(D.dV===p){w=new A.abs(q,o.aiv(q),e,s.a.w,d.gNl(),d.gbfO(),s.gaF7(),s.gTD(),d.c,r)
break A}w=r}return new B.jh(C.dm,C.j,!0,C.aJ,!1,new B.fD(w,new B.aw(new B.j(p,w instanceof B.a9),y.gN)),r)},
aGD(d){var x,w,v=this.a.d
if(d.a==="hoy"||d.y>539)return null
x=d.y
A:{if(x>485){w="Cambrian"
break A}if(x>444){w="Ordovician"
break A}if(x>419){w="Silurian"
break A}if(x>359){w="Devonian"
break A}if(x>299){w="Carboniferous"
break A}if(x>252){w="Permian"
break A}if(x>201){w="Triassic"
break A}if(x>145){w="Jurassic"
break A}if(x>66){w="Cretaceous"
break A}if(x>56){w="Paleocene"
break A}if(x>34){w="Eocene"
break A}if(x>23){w="Oligocene"
break A}if(x>5.33){w="Miocene"
break A}if(x>2.58){w="Pliocene"
break A}w="Pleistocene"
break A}return new B.oO("F\xf3siles marinos \xb7 PBDB",new B.jb(new A.b7k(v,w),new A.b7l(this,w,d),"PBDB",null,y.hc),null)}}
A.MW.prototype={
Z(){return new A.Vx(B.t4(!0,"Todas las eras",!1,C.fG),B.I(y.d,y.bo))}}
A.Vx.prototype={
Is(d){var x=this.e,w=x.h(0,d)
if(w==null){w=B.d_(!0,"L\xe1mina de "+d.c,!0,!0,null,null,!1)
x.u(0,d,w)
x=w}else x=w
return x},
am(){this.awm()
$.a8.ok$.push(new A.b89(this))},
i(){var x,w,v,u=this
for(x=u.e,x=new B.d7(x,x.r,x.e);x.p();){w=x.d
v=w.ax
if(v!=null)v.aH()
w.bt()}x=u.f
if(x!=null)x.i()
u.d.i()
u.awl()},
cW(){},
gQj(){var x=this.a.e,w=x.a,v=x.b.aR(new B.i(0,0,0+w.a,0+w.b))
return v.c-v.a>Math.max(v.d-v.b,560)?6:3},
aFf(d,e){var x,w,v=this,u=$.em.c5$
u===$&&B.b()
u=u.a
x=B.K(u).j("ax<2>")
if(!(new B.ax(u,x).v(0,C.e3)||new B.ax(u,x).v(0,C.es)))u=new B.ax(u,x).v(0,C.e2)||new B.ax(u,x).v(0,C.eq)||new B.ax(u,x).v(0,C.e4)||new B.ax(u,x).v(0,C.et)
else u=!0
if(u)return C.aD
w=e.b
A:{if(C.cK.k(0,w)){u=v.a.r
break A}if(C.bs.k(0,w)){u=new A.b81(v)
break A}if(C.bt.k(0,w)){u=new A.b82(v)
break A}if(C.c5.k(0,w)){u=new A.b83(v)
break A}if(C.c4.k(0,w)){u=new A.b84(v)
break A}u=null
break A}if(u==null)return C.aD
if(!(e instanceof B.hV))u.$0()
return C.b0},
H6(d){var x,w,v,u,t,s=this.a
s.toString
x=s.c
w=C.c.hI(x,new A.b80(this))
v=w<0?C.c.d5(x,s.d):w+d
if(v<0||v>=x.length)return
u=this.Is(x[v])
u.bs()
t=u.e
if(t!=null)B.qG(t,0.5,C.ey,C.ba,C.t)},
n(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g="Todas las eras",f=i.a
f.toString
x=f.e
w=x.a
v=B.b7(w)===C.D
u=B.b7(w)===C.D||B.b7(w)===C.w
t=x.b
s=x.gd0()
r=x.gd1()
q=v?D.aDD:new B.j(s,20)
p=q.a
o=v?10:18*r
w=A.yY(d,f.d)
w=B.be(B.al(h,h,h,new A.fI(g,w.zN(v?26:30,1.2),!1,!1,h),!1,h,h,h,!1,h,!1,h,h,!0,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h),1)
n=v?24:26
m=y.p
l=B.au(B.a([w,new A.aeb(f.r,n,h)],m),C.r,C.f,C.i,0,h)
n=t.a+p
if(u)f=v?6:0
else f=x.gaiU()
w=u?10:0
k=t.c+p
j=v?8:16*r
return B.z7(!1,B.al(h,h,h,B.hR(new A.ED(B.S(B.a([new B.Y(new B.P(n+f,t.b+w,k,0),l,h),B.be(i.b1E(new B.P(n-3,o-3,k-3,t.d+q.b-3),j-6),1)],m),C.C,h,C.f,C.i,0,C.k),h),D.A7,!0),!0,h,h,h,!1,h,!0,h,h,h,h,h,h,h,h,h,h,h,h,g,h,h,h,h,h,h,!0,h,h,h,h,h,h,h,h,h,h,h,h,h,!0,h,h,h,h,h,h,h,h,h),h,!0,h,i.d,h,i.gaFe(),h)},
b1E(d,e){return B.bp(new A.b87(this,d,e))}}
A.b8P.prototype={}
A.HP.prototype={
n(a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0={}
a0.a=null
x=e.d
w=x.b
v=x.e
a0.a=v
u=B.N(a1,C.z,y.l).w.ax
t=x.a.a
s=B.b4(t[5])
r=x.d/0.84
q=v?4:t[6]*w
p=new A.b3_(a0)
o=e.c
n=o.cy
if(n==null)n=o.CW
m=B.a([o.ga0T().A(0.72),o.ga0T().A(0)],y.W)
l=e.e?B.cW(C.l,2):d
k=a0.a
j=k?C.r:C.p
i=t[8]
h=e.f&&!u?1.08:1
g=u?C.t:C.cm
h=B.be(new B.Y(new B.P(0,i*w,0,0),B.FB(C.Q,B.yj(C.Q,new A.Eq("assets/eras/g"+C.e.fa(""+o.as,3,"0")+".webp",r,d),C.fW,g,h),r,r,r,r),d),1)
g=t[3]*w
i=k?q:q/2
t=t[1]
k=k?C.r:C.p
f=x.f.h(0,o)
f.toString
f=p.$4(o.c,f,x.w,1)
if(a0.a)a0=A.caU(o)
else a0=o.a==="hoy"?"Aqu\xed y ahora":"Hace "+A.Kj(o.y)
o=y.p
return new B.Y(C.Bg,new B.bd(new B.as(d,d,d,s,d,new B.cB(C.a6,C.ac,C.o,n,D.aos,d),C.A),C.Y,new B.bd(new B.as(d,d,l,s,d,new B.hs(D.xC,1,C.o,d,0,m,D.arS,new A.apW(D.xC)),C.A),C.Y,B.S(B.a([h,new B.Y(new B.P(q,g,i,t*w),B.S(B.a([f,p.$4(a0,x.r,x.x,-1)],o),k,d,C.f,C.i,g,C.k),d)],o),j,d,C.f,C.i,0,C.k),d),d),d)}}
A.aeb.prototype={
n(d){return B.bT(new A.b3I(this),null,"Cerrar",44,null,!1,this.c,24,C.aj,null)}}
A.a0A.prototype={
am(){this.aM()
$.ch.cs$.a.N(0,this.gd8())},
i(){$.ch.cs$.a.O(0,this.gd8())
this.aj()}}
A.ED.prototype={
n(d){return B.ff(this.c,null,$.bV7())}}
A.aED.prototype={
axw(a2,a3,a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null,a1=a5.r
a1.toString
x=Math.ceil(Math.max(0.45,3*Math.max(a3.a,a3.b))*a1*a4)
w=B.a([],y.eg)
for(v=a2.length,u=d.a,t=2*x,s=0,r=0,q=0,p=0,o=0;o<a2.length;a2.length===v||(0,B.p)(a2),++o,s=h){n=a2[o]
m=n.a
l=new B.eb(new B.d1(n.b,a0,a0,C.as,a0,a0,a0,a0,a0,a0,a5),C.ae,C.X,new B.fV(1),a0,a0,a0,a0,C.ak,a0)
l.cU()
w.push(l)
n=C.b.F(m.a*a4,1)
k=C.b.F(m.b*a4,1)
j=C.b.bR(l.b.c*a4)+1+t
i=C.b.bR(l.b.a.c.gb2()*a4)+1+t
if(s>0&&s+j>2048){r+=q
s=0
q=0}h=s+j
n=-(x+n)/a4
k=-(x+k)/a4
g=l.b
u.push(new B.alB(new B.i(s,r,h,r+i),new B.y(g.c,g.a.c.gb2()),new B.i(n,k,n+j/a4,k+i/a4)))
q=Math.max(q,i)
p=Math.max(p,h)}f=new A.aEF(d,a4,w)
e=new B.y(p,r+q)
v=A.bL6(e,f)
d.b!==$&&B.aU()
d.b=v
a1=A.bL6(e.a4(0,0.25),new A.aEE(e,a3,a1,a4,f))
d.c!==$&&B.aU()
d.c=a1
for(a1=w.length,o=0;o<w.length;w.length===a1||(0,B.p)(w),++o)w[o].i()},
N0(d,e,f,g){var x,w,v,u,t,s,r,q={}
q.a=null
x=this.a[e]
w=x.a
q.a=x.c
q=new A.aEG(q,d)
v=this.b
v===$&&B.b()
q.$3(v,w,f)
v=this.c
v===$&&B.b()
u=w.a
t=u*0.25
s=w.b
r=s*0.25
q.$3(v,new B.i(t,r,t+(w.c-u)*0.25,r+(w.d-s)*0.25),g)},
i(){var x=this.b
x===$&&B.b()
x.i()
x=this.c
x===$&&B.b()
x.i()}}
A.Ov.prototype={
SH(){var x=this
if(x.y||x.z)return
x.y=!0
$.c7.ok$.push(new A.aHx(x))},
i(){this.z=!0
this.bt()}}
A.n0.prototype={
aW(d){var x=new A.Wx(this.e,null,new B.bg(),B.aB())
x.aU()
x.sbb(null)
return x},
b5(d,e){var x=this.e
y.gP.a(e).sb2S(x)
return x}}
A.Wx.prototype={
sb2S(d){var x=this,w=x.J
if(d===w)return
if(w.x.O(0,x))w.SH()
x.J=d
x.aT()},
a0(d,e){var x
this.hy(d,e)
x=this.J
x.x.N(0,this)
x.SH()},
aH(){var x=this.J
if(x.x.O(0,this))x.SH()
this.ll()}}
A.a6D.prototype={
an_(){var x,w,v=this,u=v.f
if(u.length===0||v.ay)return
if(v.at!=null){x=v.ax
w=C.c.gc0(u).at
w.toString
w=x!==w
x=w}else x=!0
if(x)v.at=v.aNa(C.c.gc0(u))
v.ay=v.at!=null
$.a8.ok$.push(new A.aHA(v))},
aNa(d){var x,w,v,u,t,s,r,q,p,o=d.at
o.toString
if(o<=0)return null
x=d.ax
x.toString
w=o+x/2
o=d.Q
o.toString
v=o+x
for(o=this.as,x=o.length,u=null,t=null,s=0,r=0;r<o.length;o.length===x||(0,B.p)(o),++r){q=o[r]
p=this.Vw(q,d)
if(p==null)continue
if(p<w){if(p>=s){s=p
u=q}}else if(p<v){v=p
t=q}}return new B.alg(t,u,(w-s)/(v-s))},
Vw(d,e){var x,w=$.a8.aA$.x.h(0,d),v=w==null?null:w.gac()
if(v==null)return null
x=B.wt(v)
x.toString
w=e.at
w.toString
return w+v.b9(x).a0P().a[1]},
aVW(d,e,f){var x,w,v,u,t,s,r,q=this
if(!q.ay)return
q.ay=!1
x=q.at
w=x.b
v=x.a
u=x.c
t=w==null?0:q.Vw(w,d)
if(v==null){s=d.ax
s.toString
r=f+s}else r=q.Vw(v,d)
if(t==null||r==null)return
s=d.ax
s.toString
q.ax=d.at=C.b.q(t+(r-t)*u-s/2,e,f)
$.a8.ok$.push(new A.aHz(q))},
KS(d,e,f){var x=$.ai()
x=new A.aht(this,C.iA,d,e,!0,null,new B.aZ(!1,x,y.d_),x)
x.Gh(e,null,!0,f,d)
x.Gi(e,null,0,!0,f,d)
return x}}
A.aht.prototype={
p5(d,e){this.S.aVW(this,d,e)
return this.a2O(d,e)}}
A.bk6.prototype={
bdK(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=$.n(),h=B.a([],y.v)
for(x=j.a,w=x.length,v=0,u=0,t=0,s=0,r="";j.abZ();){q=j.b
p=q<w
if((p?x.charCodeAt(q):0)>=48)o=(p?x.charCodeAt(q):0)<=57
else o=!1
n=!0
if(!o){if((p?x.charCodeAt(q):0)!==43)o=(p?x.charCodeAt(q):0)===45
else o=!0
if(!o){o=(p?x.charCodeAt(q):0)===46
p=o}else p=n}else p=n
if(!p){p=j.b=q+1
r=x[q]
q=p}else if(r.length===0||r==="Z"||r==="z")throw B.u(B.cP("N\xfamero sin orden",x,q))
m=r.charCodeAt(0)>=97
l=m?v:0
k=m?u:0
if("M"===r||"m"===r){v=l+j.nE()
u=k+j.nE()
h.push(new B.ap(v,u))
r=m?"l":"L"
s=u
t=v
continue}if("L"===r||"l"===r){v=l+j.nE()
u=k+j.nE()
h.push(new B.a4(v,u))
continue}if("C"===r||"c"===r){q=j.nE()
p=j.nE()
o=j.nE()
n=j.nE()
v=l+j.nE()
u=k+j.nE()
h.push(new B.cL(l+q,k+p,l+o,k+n,v,u))
continue}if("Z"===r||"z"===r){h.push(new B.bE())
u=s
v=t
continue}throw B.u(B.cP("Orden desconocida: "+r,x,q-1))}return new B.ab(i.r,C.n,null,null,h)},
glq(){var x=this.b,w=this.a
return x<w.length?w.charCodeAt(x):0},
gazw(){return this.glq()>=48&&this.glq()<=57},
abZ(){var x,w,v,u=this.a,t=u.length
for(;;){x=this.b
w=x<t
v=!0
if((w?u.charCodeAt(x):0)!==32)if((w?u.charCodeAt(x):0)!==44)if((w?u.charCodeAt(x):0)>=9)v=(w?u.charCodeAt(x):0)<=13
else v=!1
if(!v)break
this.b=x+1}return w},
nE(){var x,w,v,u,t,s,r,q,p,o=this,n={}
o.abZ()
x=o.b
w=o.glq()
if(o.glq()===43||o.glq()===45)++o.b
n.a=n.b=0
v=new A.bk7(n,o)
u=o.a
t=u.length
for(;;){s=o.b
r=s<t
if((r?u.charCodeAt(s):0)>=48)s=(r?u.charCodeAt(s):0)<=57
else s=!1
if(!s)break
v.$0()}q=0
if(o.glq()===46){++o.b
for(;;){s=o.b
r=s<t
if((r?u.charCodeAt(s):0)>=48)s=(r?u.charCodeAt(s):0)<=57
else s=!1
if(!s)break
v.$0();++q}}if(n.a===0)throw B.u(B.cP("Falta un n\xfamero",u,x))
p=o.aFx()-q
if(p<0)n.b=n.b/Math.pow(10,-p)
if(p>0)n.b=n.b*Math.pow(10,p)
u=n.b
return w===45?-u:u},
aFx(){var x,w,v,u,t,s,r,q=this
if(q.glq()!==101&&q.glq()!==69)return 0;++q.b
x=q.glq()
if(q.glq()===43||q.glq()===45)++q.b
if(!q.gazw())throw B.u(B.cP("Exponente sin cifras",q.a,q.b))
w=q.a
v=w.length
u=0
for(;;){t=q.b
s=t<v
if((s?w.charCodeAt(t):0)>=48)r=(s?w.charCodeAt(t):0)<=57
else r=!1
if(!r)break
s=s?w.charCodeAt(t):0
u=u*10+(s-48)
q.b=t+1}return x===45?-u:u}}
A.aaf.prototype={
n(d){var x=null
return B.aD(C.G,B.a([new B.cw(B.bo(x,x,x,new A.aqS(this.c,this.e,x),C.K),x),new B.hp(new A.aUg(this),1.3,x)],y.p),C.q,C.am,x)}}
A.aqS.prototype={
a0(d,e){var x,w,v,u,t,s=this,r=null,q=s.b,p=q.length>=3,o=r,n=r
if(p){x=q[0]
o=q[1]
n=q[2]}else x=r
if(!p)throw B.u(B.aG("Pattern matching error"))
p=e.a
w=e.b
v=0+p
u=0+w
d.a.clipRect(B.b6(new B.i(0,0,v,u)),$.da()[1],!0)
$.n()
t=B.m()
t.saf(B.bs(C.j,new B.c(0,w),B.a([x,o,n,D.zx],y.W),D.uR,C.o,r))
d.b7(new B.i(0,0,v,u),t)
s.aXm(d,e)
s.aSR(d,p,s.c*1.3)},
aXm(d,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this.c*0.46,f=a0.b,e=f-g
for(x=B.bb(D.auY,0,y.ga),w=J.a2(x.a),x=x.b,v=new B.b2(w,x),u=d.a,t=a0.a+8,s=y.v;v.p();){r=v.c
r=r>=0?new B.j(x+r,w.gC()):B.X(B.ay())
q=r.a
p=r.b
o=p.a
n=p.c
r=$.n()
m=B.a([],s)
l=new B.ab(r.r,C.n,null,null,m)
m.push(new B.ap(0,f))
for(r=q*2,k=0;k<t;k+=8){j=k*n
j=new B.a4(k,e+g*(o+0.07*Math.sin(j+r)+0.035*Math.sin(j*3.1+q)))
m.push(j)
i=l.f
if(i!=null)j.av(i)
j=l.e
if(j!=null)j.a.delete()
l.e=null}r=new B.a4(t,f)
m.push(r)
m=l.f
if(m!=null)r.av(m)
r=l.e
if(r!=null)r.a.delete()
l.e=null
$.n()
r=new B.b5(C.L,C.N,C.P,C.R,C.M)
r.r=C.ro.A(p.b).gl()
h=r.Y()
r=l.e
u.drawPath((r==null?l.e=new B.c3(l.gbq().a.snapshot()):r).a,h)
h.delete()}},
aSR(a1,a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=Math.cos(0.19198621771937624),h=Math.sin(0.19198621771937624),g=B.a([],y.n),f=y.Y,e=B.a([],f),d=B.a([],f),a0=a2*i+a3*h
for(x=0;x<a0;x+=210)for(w=0;w<5;++w){v=D.Dy[w].a
u=v[0]
t=v[1]
s=v[2]
r=v[3]
for(q=0;q<=6;++q){p=a3*q/6
o=1-q/6
n=e.length
for(v=[new B.j(u,s),new B.j(t,r)],m=p*h,l=0;l<2;++l){k=v[l]
g.push((x+k.a-m)/i)
g.push(p)
e.push((C.b.K(k.b*o*255)<<24|16777215)>>>0)}if(q===6)continue
v=n+1
m=n+2
C.c.H(d,B.a([n,v,m,v,m,n+3],f))}}f=new Float32Array(B.dq(g))
v=new Int32Array(B.dq(e))
m=new Uint16Array(B.dq(d))
$.n()
j=B.ju(C.cR,f,v,m,null)
a1.f6(j,C.cV,B.m())
j.i()},
aZ(d){return d.b!==this.b||d.c!==this.c}}
A.aoH.prototype={
a0(d,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=a0.a
if(e!==f.e){f.e=e
e=B.a([],y.Z)
for(x=0;x<2;++x)e.push(f.aXl(D.DV[x].c))
f.f=e}e=f.c
if(e.f.length!==0){e=e.gbc().at
e.toString
w=e}else w=0
for(e=B.bb(D.DV,0,y.gY),v=J.a2(e.a),e=e.b,u=new B.b2(v,e),t=d.a,s=f.b;u.p();){r=u.c
r=r>=0?new B.j(e+r,v.gC()):B.X(B.ay())
q=r.a
p=r.b
o=p.c
n=p.b
m=s.gl()*p.a
for(r=o.a,l=o.b,x=0;x<3;++x){k=D.apU[x].a
j=k[0]
i=k[1]
h=k[2]
k=C.b.F(j.a+m*k[3],r)
g=C.b.F(j.b+m-w,l)
J.aj(t.save())
t.translate(k-r,w+g-l)
g=f.f[q]
$.n()
k=new B.b5(C.L,C.N,C.P,C.R,C.M)
k.r=C.l.A(n*h).gl()
k.d=C.a2
k.c=i*2
d.De(D.aCq,g,k)
t.restore()}}},
aXl(d){var x,w,v,u,t,s,r=y.n,q=B.a([],r)
for(x=d.b,w=this.d+x*2,v=d.a,u=v*2,t=0;t<w;t+=x)for(s=0;s<this.e+u;s+=v)C.c.H(q,B.a([s,t],r))
return new Float32Array(B.dq(q))},
aZ(d){return d.d!==this.d||d.c!==this.c||d.b!==this.b}}
A.aaj.prototype={
aW(d){var x=new A.Zw(this,new B.bg(),B.aB())
x.aU()
return x},
b5(d,e){y.ec.a(e)
e.B=this
e.aT()
return e}}
A.Zw.prototype={
gjn(){return!0},
cM(d){return new B.y(B.Q(1/0,d.a,d.b),B.Q(1/0,d.c,d.d))},
a0(b1,b2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8=this,a9="RenderBox was not laid out: ",b0=B.a([],y.x)
for(x=a8.B.r,w=x.length,v=0;v<x.length;x.length===w||(0,B.p)(x),++v){u=x[v]
t=$.a8.aA$.x.h(0,u)
s=t==null?null:t.gac()
if(s instanceof B.R){t=B.c2(s.b9(a8),C.j)
r=s.fy
if(r==null)r=B.X(B.aG(a9+B.U(s).m(0)+"#"+B.bV(s)))
q=t.a
t=t.b
b0.push(new B.i(q,t,q+r.a,t+r.b))}}if(b0.length===0)return
p=a8.B
o=p.d
n=B.a([],y.n)
x=y.Y
m=B.a([],x)
l=B.a([],x)
w=b2.a
t=b2.b
r=p.e*1.3
q=B.ah(o)
k=q.c
q=q.j("ea<1>")
j=y.G
i=1
h=0
for(;;){if(i>0){g=a8.fy
g=h<(g==null?B.X(B.aG(a9+B.U(a8).m(0)+"#"+B.bV(a8))):g).b}else g=!1
if(!g)break
g=a8.fy
f=C.b.q(h/(g==null?B.X(B.aG(a9+B.U(a8).m(0)+"#"+B.bV(a8))):g).b,0,1)
if(f<0.34)e=0
else e=f<0.72?1:2
g=new B.ea(o,0,3,q)
g.js(o,0,3,k)
g=B.a5(g,j)
g.push(D.zx)
d=g[e]
a0=e+1
g=g[a0]
a1=D.uR[e]
a1=B.H(d,g,(f-a1)/(D.uR[a0]-a1))
a1.toString
a2=C.b.q(1-h/r,0,1)
a1=B.H(a1,C.l,C.c.ga6(D.Dy).a[2]*a2)
a1.toString
i=a8.b1r(a1)
for(g=h!==0,d=t+h,a3=0;a3<=20;++a3){a0=a8.fy
a4=(a0==null?B.X(B.aG(a9+B.U(a8).m(0)+"#"+B.bV(a8))):a0).a*a3/20
a5=m.length
n.push(w+a4)
n.push(d)
m.push(o[2].A(i*a8.aXn(b0,a4,h)).U())
if(!g||a3===0)continue
a6=a5-20-1
a0=a5-1
C.c.H(l,B.a([a6-1,a6,a0,a6,a0,a5],x))}h+=36}b0=new Float32Array(B.dq(n))
x=new Int32Array(B.dq(m))
w=new Uint16Array(B.dq(l))
$.n()
a7=B.ju(C.cR,b0,x,w,null)
b1.gbY().f6(a7,C.cV,B.m())
a7.i()},
aXn(d,e,f){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.B.f
for(x=d.length,w=1,v=0;v<d.length;d.length===x||(0,B.p)(d),++v){u=d[v]
t=n.fy
if(t==null)t=B.X(B.aG("RenderBox was not laid out: "+B.U(n).m(0)+"#"+B.bV(n)))
s=u.c
r=t.a-s<m?0:e-s
q=Math.max(u.b-f,f-u.d)
p=1-Math.pow(C.b.q(r/m,0,1),2)
o=1-Math.pow(C.b.q(q/m,0,1),2)
w*=1-p*p*(o*o)}return 1-w},
b1r(d){var x,w,v,u,t,s=this.B.d[2],r=(C.m.r9()+0.05)/4.5,q=new A.bnT(d,s)
if(q.$1(0)<=r)return 0
for(x=0,w=1,v=0;v<8;++v){u=(x+w)/2
t=q.$1(u)>r?new B.j(u,w):new B.j(x,u)
x=t.a
w=t.b}return w*0.56}}
A.aak.prototype={
n(d){return new A.V3(this,new B.aw(this.c.a,y.O))}}
A.V3.prototype={
Z(){return A.c5z()}}
A.V4.prototype={
gab6(){var x,w,v,u,t,s=this,r=s.d
if(r===$){x=B.I(y.aU,y.U)
for(w=y.z,v=0;v<4;++v)x.u(0,D.uy[v],new B.bi(null,w))
for(u=s.a.c.c.p3,t=u.length,v=0;v<u.length;u.length===t||(0,B.p)(u),++v)x.u(0,u[v],new B.bi(null,w))
s.d!==$&&B.af()
s.d=x
r=x}return r},
ga6O(){var x,w,v,u,t,s=this,r=s.f
if(r===$){x=B.I(y.T,y.U)
for(w=s.a.c.c.p3,v=w.length,u=y.z,t=0;t<w.length;w.length===v||(0,B.p)(w),++t)x.u(0,w[t],new B.bi(null,u))
s.f!==$&&B.af()
s.f=x
r=x}return r},
gC0(){var x,w,v,u=this,t=u.r
if(t===$){x=u.gab6()
x=B.a5(new B.ax(x,B.K(x).j("ax<2>")),y.U)
w=u.ga6O()
C.c.H(x,new B.ax(w,B.K(w).j("ax<2>")))
v=A.bLE(x)
u.r!==$&&B.af()
u.r=v
t=v}return t},
am(){var x=this
x.aM()
x.gC0().a_(x.gaXo())
$.a8.ok$.push(new A.b5n(x))},
aO(d){var x,w,v
this.aY(d)
x=d.c.f
w=x.a
w=x.b.aR(new B.i(0,0,0+w.a,0+w.b))
x=this.a.c.f
v=x.a
v=x.b.aR(new B.i(0,0,0+v.a,0+v.b))
if(w.c-w.a!==v.c-v.a)this.gC0().an_()},
aXp(){var x,w=this,v=w.gC0().gbc().at
v.toString
x=v>16
if(x===w.w)return
w.w=x
w.a.c.w.$1(x)},
i(){this.gC0().i()
this.aj()},
n(d){var x,w,v,u,t,s,r=this,q=null,p=r.a.c,o=p.c,n=p.f,m=d.ai(y.w).f.a.CW,l=n.a,k=l.b,j=C.c.gX(m),i=r.gC0(),h=B.e8(0,new A.aaf(m,i,k,q),q,0,0,0),g=B.b7(l)===C.D?200:400,f=r.e,e=B.a5(new B.ax(f,B.K(f).j("ax<2>")),y.U)
g=B.e8(0,new A.aaj(m,k,g,e,q),q,0,0,0)
e=n.ghw()
x=n.ghw()
l=B.b7(l)===C.D||B.b7(l)===C.w?78:104
w=y.p
l=B.a([new B.a9(q,e.b-Math.min(x.b,l),q,q)],w)
for(v=0;v<4;++v){u=D.uy[v]
t=A.c73(o,u)
if(t!=null){e=r.gab6()
x=e.h(0,u)
l.push(new A.arf(t,r.a.c,e,r.ga6O(),f,x))}}s=r.a.c.d
if(s!=null)l.push(B.cx(B.cA(q,s,C.y,D.Tg,q,q,q,q,q,C.lu,q,q,q),q,q))
l.push(new B.a9(q,k*0.34,q,q))
return B.hR(new A.ED(B.dt(new B.cw(B.aD(C.G,B.a([h,g,B.S(l,C.C,q,C.f,C.i,0,C.k)],w),C.q,C.a3,q),q),C.q,i,C.a4,q,q,C.rg,q,!1,C.a_),q),j,!0)}}
A.bu4.prototype={}
A.arf.prototype={
n(c2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=this,b0=null,b1=a9.d,b2=b1.f,b3=b2.a,b4=B.b7(b3)===C.D,b5=b2.b,b6=b3.a,b7=b3.b,b8=0+b6,b9=0+b7,c0=b5.aR(new B.i(0,0,b8,b9)),c1=b2.ghw()
if(B.b7(b3)===C.D){x=b5.aR(new B.i(0,0,b8,b9))
w=b2.gd0()
b9=b5.aR(new B.i(0,0,b8,b9))
v=new B.Y3(x.a+w,Math.min(620,b9.c-b9.a-2*b2.gd0()))}else{x=b5.aR(new B.i(0,0,b8,b9))
w=b2.gd0()
b9=b5.aR(new B.i(0,0,b8,b9))
v=new B.Y3(x.a+w,Math.min(420,(b9.c-b9.a)*0.38))}b5=a9.c
u=b5.c
b8=B.an(c2,C.x)
b8=b8==null?b0:b8.gak()
t=(b8==null?C.u:b8).a3(17)/17
s=b6-c1.gea()
r=b4||s<=400?1:C.b.q(Math.max(2,C.b.b6(s,340)),1,Math.max(1,u.length))
q=s/r
p=b4?41:75
b6=B.a([],y.n)
for(o=0;o<r;++o)b6.push(C.h.F(o,2)*90)
b8=B.a([],y.e8)
for(b9=y.gf,o=0;o<r;++o)b8.push(B.a([],b9))
for(b9=B.bb(u,0,y.T),x=J.a2(b9.a),b9=b9.b,w=new B.b2(x,b9),n=43*t,m=128*t,b1=b1.e.b,l=q-26,k=c0.c-c0.a,j=(k-60)*0.88;w.p();){i=w.c
i=i>=0?new B.j(b9+i,x.gC()):B.X(B.ay())
h=i.a
g=i.b
i=b4?j:l
f=B.b7(b3)===C.D
e=b1.h(0,g.z)
e.toString
d=A.asS(g,e,1)
e=g.ax
if(e==null)e=0.1
a0=Math.max(e,0.02)
e=f?120:165
a1=Math.max(96,Math.min(e+105*Math.log(a0/0.05)/2.302585092994046,i))
i=f?190:270
e=a1*(d.b/d.a)
a2=Math.min(1,i/e)
i=a1*a2
e*=a2
a3=C.c.d5(b6,C.c.bM(b6,C.dk))
b6[a3]=b6[a3]+(e+n+p)
a4=b8[a3]
a5=Math.min(q,Math.max(i,m))
a6=b4?C.h.F(h,2):C.b.F(h*0.618+0.2,1)
a4.push(new B.am1([g,new B.y(i,e),a6,h,a5]))}a3=new A.bu6(a9,p)
b1=b2.ghw()
b3=B.b7(b3)===C.D||B.b7(b3)===C.w?78:104
a7=Math.min(b1.b,b3)
b3=b5.b
b1=b3==null?b0:b3.c.length!==0
b3=a9.r.h(0,b5.a)
a8=new A.ard(b5,C.b.q(k*0.046,32,56),b3)
b3=u.length===0
b5=b3?0.3:0.62
b6=c1.a
if(b4){b9=b3?90:20
if(b3)b1=0
else b1=b1===!0?13:26
b3=B.a([new B.ba(C.aE,b0,b0,new B.a9(v.b,b0,a8,b0),b0)],y.p)
C.c.H(b3,new B.ar(b8,a3,y.dZ))
b1=new B.Y(new B.P(b6,a7,c1.c,b9),B.S(b3,C.C,b0,C.f,C.i,b1,C.k),b0)}else{b1=B.a([B.cA(C.aE,new B.a9(v.b,b0,a8,b0),C.y,b0,b0,b0,b0,b0,b0,new B.P(v.a,a7,0,90),b0,b0,b6)],y.p)
for(b3=B.bb(b8,0,y.al),b6=J.a2(b3.a),b3=b3.b,b8=new B.b2(b6,b3),b9=a7-8;b8.p();){x=b8.c
x=x>=0?new B.j(b3+x,b6.gC()):B.X(B.ay())
w=C.h.F(x.a,2)
b1.push(B.cA(b0,a3.$1(x.b),C.y,b0,b0,b0,b0,b0,b0,new B.P(0,b9+w*90,0,20),b0,b0,q))}b1=B.au(b1,C.p,C.f,C.i,0,b0)}return new B.bv(new B.a7(0,1/0,b7*b5,1/0),b1,b0)}}
A.ard.prototype={
n(d){var x,w,v,u,t=null,s=d.ai(y.w).f,r=this.c,q=D.awN.h(0,r.a)
q.toString
x=y.p
q=B.a([B.al(t,t,t,new A.fI(q,s.F5(this.d).f4(C.m,D.asH),!1,!0,t),!1,t,t,t,!1,t,!1,t,t,!0,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t)],x)
w=r.b
if(w instanceof A.yU){v=w.b
u=w.c
C.c.H(q,B.a([C.cf,B.A(v,t,t,t,t,t,s.zH(16),t,t,t,t),new A.wX(u,C.m,t)],x))}return E.Ma(B.S(q,C.p,t,C.f,C.J,0,C.k),D.aYz,t)}}
A.ap1.prototype={
n(d){var x,w,v,u,t,s=null,r={}
r.a=r.b=r.c=r.d=null
x=this.c.a
r.d=x[3]
w=r.c=x[0]
r.b=x[1]
r.a=x[4]
v=d.ai(y.w).f
x=this.d.e.b.h(0,w.z)
x.toString
u=A.a1I(w.ax)
t=B.bT(new A.bpX(r,u,v,x),s,w.c+", "+u,44,s,!1,new A.bpY(r,this),16,C.aj,s)
if(B.N(d,C.z,y.l).w.ax)return t
return new B.hp(new A.bpZ(r,t),1.3,s)}}
A.agP.prototype={
aW(d){var x=new A.agQ(this.e,null,new B.bg(),B.aB())
x.aU()
x.sbb(null)
return x},
b5(d,e){var x=this.e
e.sbat(x)
return x}}
A.agQ.prototype={
sbat(d){if(d===this.J)return
this.J=d
this.aT()},
a0(d,e){var x,w,v,u,t=this
if(t.J){x=d.gbY()
w=t.gE()
v=e.a
u=e.b
x.dF(new B.i(v,u,v+w.a,u+w.b).bv(21),$.bWF())
t.hy(d,e)
d.gbY().a.restore()}t.hy(d,e)}}
A.HL.prototype={
aW(d){var x=new A.acU(this.e,this.f,this.r,null,new B.bg(),B.aB())
x.aU()
x.sbb(null)
return x},
b5(d,e){e.sar5(this.e)
e.aa=this.f
e.aK=this.r
return e}}
A.acU.prototype={
sar5(d){var x=this,w=x.J
if(d===w)return
if(x.y!=null)w.T(x.gdl())
x.J=d
if(x.y!=null)d.a_(x.gdl())
x.aT()},
gV8(){var x=C.b.F((this.J.gl()+this.aK)/this.aa,2),w=B.eE(D.aAn,D.ayX,C.dU.ao(x>1?2-x:x))
w.toString
return w},
aN(d){this.oE(d)
this.J.a_(this.gdl())},
aH(){this.J.T(this.gdl())
this.ll()},
a0(d,e){return this.hy(d,e.W(0,this.gV8()))},
dz(d,e){var x=this.gV8()
e.ek(x.a,x.b,0,1)},
dk(d,e){return d.kQ(new A.b0d(this),this.gV8(),e)}}
A.aaU.prototype={
n(d){var x,w,v,u,t,s,r=this,q=null,p=d.ai(y.w).f,o=B.b7(r.e.a)===C.D,n=B.a([],y.b)
for(x=r.c.p3,w=x.length,v=r.d.b,u=0;u<x.length;x.length===w||(0,B.p)(x),++u){t=x[u]
if(t.ax!=null&&v.h(0,t.z)!=null)n.push(t)}C.c.cl(n,new A.aWT())
w=B.a([],y.s)
for(v=x.length,u=0;u<x.length;x.length===v||(0,B.p)(x),++u){t=x[u]
if(t.ax==null)w.push(t.c)}if(o)s=0
else{x=B.an(d,C.x)
x=x==null?q:x.gak()
s=170*C.b.q((x==null?C.u:x).a3(10),10,17)/10}x=B.b4(22)
v=o?D.a92:D.a9C
return new B.bd(new B.as(q,q,q,x,q,new B.cB(C.a6,C.ac,C.o,p.a.CW,C.hb,q),C.A),C.Y,new B.Y(v,B.bp(new A.aWU(r,o,s,n,w,p)),q),q)}}
A.anh.prototype={
n(d){var x,w,v,u,t=this,s=null,r=d.ai(y.w).f,q=t.w,p=q==null,o=t.c,n=o.ax,m=p?A.fA(n,2)+" m":A.a1I(n)
n=o.c
x=y.p
w=B.S(B.a([new A.fI(n,r.Oz(18,C.W).ee(D.DW),!1,!1,s),B.A(m,s,s,s,s,s,r.q0(13,D.Ya).ee(D.DW),s,s,s,s)],x),C.p,s,C.f,C.J,0,C.k)
v=new A.pA(o,t.d,t.e,s)
o=t.f
u=new A.blY(t,o===0?B.S(B.a([w,v],x),C.p,s,C.f,C.J,4,C.k):B.au(B.a([new B.a9(o,s,w,s),v],x),C.r,C.f,C.i,16,s))
A:{if(!p){q=B.bT(new A.blW(u),s,n+", "+m,44,s,!1,q,8,C.aj,s)
break A}q=u.$1(!1)
q=new B.jI(q,s)
break A}return q}}
A.a2E.prototype={
n(d){var x,w,v,u,t,s,r=null,q=this.c,p=q.ax,o=this.d.b,n=o.h(0,q.z),m=o.h(0,"humano")
if(p==null||n==null||m==null)return C.a5
x=p<0.25
w=x?"junto a una moneda de 1 \u20ac":"junto a una persona"
o=d.ai(y.D)
if(o==null)o=C.d7
v=o.w.bm(d.ai(y.w).f.ov(13,D.Yo,C.bd))
u=A.asS(q,n,p)
t=x?D.aTx:A.asS(D.n9,m,1.75)
q=B.an(d,C.x)
q=q==null?r:q.gak()
s=A.Kc(w,v,1/0,q==null?C.u:q,!1).a.a
return B.al(r,r,r,new B.cd(!0,B.bp(new A.av7(this,s<=170,u,t,w,v,x,m,n,s)),r),!0,r,r,r,!1,r,!1,r,r,r,r,r,r,r,!0,r,r,r,r,"Tama\xf1o comparado, "+w,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},
a3n(d){return new B.y(d.a/0.96,d.b/0.94)}}
A.aec.prototype={
n(d){var x=this.c
return B.jP(new B.bd(D.TC,C.Y,B.cx(B.jP(D.a7r,x*0.7),null,null),null),x)}}
A.wW.prototype={
Z(){return new A.aos(new B.bi(null,y.z))},
i5(d,e){return this.d.$2(d,e)}}
A.aos.prototype={
afa(d){var x,w=this,v=Math.max(d.gfw()-d.gl3(),0)>1,u=Math.max(d.gl2()-d.gfw(),0)>1,t=d.b
t.toString
x=t>1
if(v!==w.e||u!==w.f||x!==w.r)w.P(new A.boz(w,v,u,x))
return!0},
n(d){var x,w=this
w.a.toString
x=new B.e7(new A.boA(w),new B.e7(new A.boB(w),B.wD(B.jc(d).Xn(B.ow(C.uP,y.bN),!1),B.bp(new A.boC(w,!1))),null,y.bT),w.d,y.c)
if(!w.r)return x
return B.GB(C.hG,x,new A.boD(w,!1,new A.boE()))}}
A.j0.prototype={
V(){return"Chapter."+this.b}}
A.a30.prototype={
n(d){var x,w,v,u,t,s,r=this,q=null,p=r.f,o=p.a,n=p.b.aR(new B.i(0,0,0+o.a,0+o.b)),m=n.c-n.a
p=C.b.q((n.d-n.b)*0.11,54,110)
x=r.c
A:{if(D.kV===x){w=d.ai(y.w).f
v=r.d
u=B.al(q,q,q,new A.fI(v.b,w.NE(C.b.q(m*0.056,42,76),0.98),!1,!0,q),!1,q,q,q,!1,q,!1,q,q,!0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
t=B.A(v.d,q,q,q,q,q,w.ov(15,w.a.ay,C.bd),q,q,q,q)
v=B.a([u,C.cQ,t,C.bh,new A.fI(v.e,w.zN(B.b7(o)===C.D?21:25,1.22),!1,!1,q),C.d4,new A.md(new A.hD(v.f,q,q,D.ep),q),new A.V5(v.r,r.r===C.Z,r.w)],y.p)
o=v
break A}if(D.ra===x){o=r.aZR(d)
break A}w=d.ai(y.w).f
n=r.aZQ()
s=n.b
o=B.a([B.al(q,q,q,new A.fI(n.a,w.NE(C.b.q(m*0.03,28,40),1.05),!1,!0,q),!1,q,q,q,!1,q,!1,q,q,!0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),C.bI],y.p)
if(s.length===0)o.push(D.axM)
else C.c.H(o,s)
break A}return new B.Y(new B.P(0,0,0,p),B.S(o,C.p,q,C.f,C.i,0,C.k),q)},
aZQ(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0=new A.aw4(),a1=e.c
if(D.ef===a1){x=e.d
w=x.fr.e
v=w==null
u=v?d:w.a
x=B.a5(a0.$1(x.fx),y.k)
if(!v&&u!=null)x.push(new A.md(new A.hD(w.d,"El d\xeda duraba "+A.fA(u,1)+" horas",d,w.e),d))
return new B.j("El mapa",x)}if(D.eg===a1){x=e.d
t=x.fr
s=t.b
v=B.a([],y._)
r=A.buq("Temperatura media",t.a,15,D.aJa,A.cbT())
if(r!=null)v.push(r)
r=s==null?d:s.c
r=A.buq("CO\u2082 en el aire",s,425,new B.j(0,Math.max(3000,(r==null?0:r)*1.05)),A.cbQ())
if(r!=null)v.push(r)
r=A.buq("Ox\xedgeno en el aire",t.c,20.9,D.aDn,A.cbR())
if(r!=null)v.push(r)
v=B.a([new A.Uh(v,d)],y.p)
C.c.H(v,a0.$1(x.go))
v.push(new A.md(new A.hD(x.gyD()?"Los colores sobre el mar son la temperatura media del a\xf1o, la del aire en superficie, seg\xfan un modelo: Scotese y otros, 2021.":"Para esta \xe9poca no hay un mapa de la temperatura del aire, y por eso el globo no la pinta.",d,d,D.ep),d))
return new B.j("El aire y el calor",v)}if(D.f4===a1){x=B.a([],y.p)
v=e.d
t=v.k4
if(t instanceof A.hD)x.push(new A.md(new A.hD(t.a,d,d,t.d),d))
q=A.buq("Nivel del mar",v.fr.d,0,D.aJ4,A.cbS())
if(q!=null)x.push(new A.Uh(B.a([q],y._),d))
return new B.j("El hielo y la altura del mar",x)}if(D.dE===a1){x=e.d
v=B.a5(a0.$1(x.fy),y.k)
p=x.ok
o=d
n=d
r=!1
if(p instanceof A.hD){m=p.b
o=p.a
n=p.d
x=D.aQJ.v(0,x.a)}else{x=r
m=d}if(x){x=B.a([],y.p)
if(m!=null)x.push(new A.Cx(m,d))
x.push(new A.md(new A.hD(o,d,d,n),d))
C.c.H(v,x)}return new B.j("El mar por dentro",v)}if(D.eL===a1){x=e.d
v=x.k1
r=v.length===0?"Lo verde":"Lo verde y la tierra firme"
x=B.a5(a0.$1(x.id),y.k)
if(v.length!==0){l=B.a([D.b3A],y.p)
C.c.H(l,a0.$1(v))
C.c.H(x,l)}return new B.j(r,x)}if(D.f5===a1)return new B.j("Lo que lo cambi\xf3 todo",a0.$1(e.d.k2))
if(D.eM===a1){x=y.p
v=B.a([],x)
r=e.d
l=r.p1
if(l.length!==0)v.push(D.axN)
for(l=B.bb(l,0,y.bP),k=J.a2(l.a),l=l.b,j=new B.b2(k,l),i=e.x;j.p();){h={}
g=j.c
g=g>=0?new B.j(l+g,k.gC()):B.X(B.ay())
h.a=null
f=h.a=g.b
g=B.a([new A.Cx(f.a+", "+f.b,i[g.a]),new A.md(new A.hD(f.c,d,d,f.d),d)],x)
if(f.e!=null)g.push(new A.Xx(new A.vp("Ir all\xed",d,!1,d,new A.aw3(h,e),d),d))
C.c.H(v,g)}v.push(D.b3B)
C.c.H(v,a0.$1(r.k3))
return new B.j("C\xf3mo lo sabemos",v)}if(D.kV===a1||D.ra===a1)return D.aHm},
aZR(d){var x,w,v,u,t=this,s=null,r=y.p
r=B.a([new B.Y(D.B6,new A.Xx(B.cK(C.S,B.a([new A.vp("Bajar a su mar",D.Bt,!0,s,new A.aw5(t),s),new A.vp("Ver sus "+t.d.p3.length+" animales",D.Bn,!1,s,new A.aw6(t),s)],r),C.aV,C.V,s,C.S,8,8),s),s)],r)
x=t.e
w={}
w.a=null
if(x!=null){w.a=x
v=x.a!=="hoy"
u=x}else{u=s
v=!1}if(v)r.push(new B.Y(D.a8E,new A.aiQ(u,new A.aw7(w,t),s),s))
return r}}
A.Xx.prototype={
n(d){return E.Ma(this.c,D.aYn,null)}}
A.Cx.prototype={
n(d){var x=null,w=d.ai(y.w).f
return B.al(x,x,x,new B.Y(D.a8t,B.A(this.c,x,x,x,x,x,w.ov(15,w.a.ay,C.bd),x,x,x,x),x),!1,x,x,x,!1,x,!1,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x)}}
A.V5.prototype={
Z(){return new A.afj()}}
A.afj.prototype={
gV0(){var x=this.d
return x===$?this.d=this.a.d:x},
aO(d){var x
this.aY(d)
x=this.a.d
if(d.d!==x)this.d=x},
n(d){var x=this,w=null,v=B.a([B.bT(new A.b5p(d.ai(y.w).f),w,"Con m\xe1s detalle",44,w,x.gV0(),new A.b5q(x),8,C.kj,w)],y.p)
if(x.gV0())v.push(new A.md(new A.hD(x.a.c,w,w,D.ep),w))
return B.S(v,C.p,w,C.f,C.i,0,C.k)}}
A.Uh.prototype={
n(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=d.ai(y.w).f,h=y.p,g=B.a([],h)
for(x=this.c,w=x.length,v=i.b,u=i.a.ay,t=0;t<x.length;x.length===w||(0,B.p)(x),++t){s=x[t].a
r=s[3]
q=s[5]
p=s[0]
o=s[4]
n=s[1]
m=s[2]
l=new B.L(!0,C.m,j,j,j,j,14,C.bd,j,j,j,j,1.45,j,j,j,j,j,j,j,j,j,j,C.dp,j,j)
s=v?B.atm().$1$textStyle(l):l
l=new B.L(!0,C.m,j,j,j,j,21,C.cZ,j,j,j,j,1,j,j,j,j,j,j,j,j,j,j,C.dp,j,j)
k=v?B.bAK().$1$textStyle(l):l
k=B.au(B.a([new B.eD(1,C.bc,new B.cc(r,j,s,j,j,j,j,j,j,j,j,j,j),j),new B.cc(q,j,k,j,j,j,j,j,j,j,j,j,j)],h),C.p,C.f,C.i,10,j)
l=new B.L(!0,D.fU,j,j,j,j,13,C.W,j,j,j,j,1.45,j,j,j,j,j,j,j,j,j,j,C.dp,j,j)
s=v?B.atm().$1$textStyle(l):l
g.push(new B.Y(C.t8,B.S(B.a([k,C.e9,new B.ft(new A.adx(p,o,u,j),j,D.aTI,j,j),D.aTY,new B.cc(n,j,s,j,j,j,j,j,j,j,j,j,j),new A.wX(m,D.fU,j)],h),C.p,j,C.f,C.i,0,C.k),j))}return B.S(g,C.C,j,C.f,C.i,0,C.k)}}
A.adx.prototype={
a0(d,e){var x,w=new A.b1A(e),v=w.$1(1)
$.n()
x=B.m()
x.r=C.c0.gl()
d.cm(v,x)
x=d.a
J.aj(x.save())
x.clipRRect(B.iE(w.$1(1)),$.pw(),!0)
w=w.$1(this.b)
v=B.m()
v.r=this.d.gl()
d.cm(w,v)
x.restore()
x=e.a*this.c
x=B.mj(x,0,x+3,e.b,C.e6)
v=B.m()
v.r=C.l.gl()
d.cm(x,v)},
aZ(d){return d.b!==this.b||d.c!==this.c||!d.d.k(0,this.d)}}
A.aiQ.prototype={
n(d){var x=null,w=d.ai(y.w).f,v=this.c,u=v.w===D.jl?"Despu\xe9s lleg\xf3 el hielo":"Despu\xe9s"
return new B.a9(1/0,x,B.bT(new A.bhl(this,u,w),x,u+": "+v.b,44,x,!1,this.d,8,C.aj,x),x)}}
A.abq.prototype={}
A.abs.prototype={
n(d){var x,w=B.a([],y.p),v=this.e
if(B.b7(v.a)===C.D){x=v.gnt()
w.push(B.e8(0,B.bM(B.hR(null,C.f9.A(0.95),!0),!0,null),D.b14,0,0,x.d))}w.push(B.fj(new A.XR(this,new B.aw(this.c.a,y.O)),D.b0Y,v.gnt()))
return B.aD(C.G,w,C.q,C.a3,null)}}
A.XR.prototype={
Z(){var x=y.z
return new A.XT(new B.bi(null,x),new B.bi(null,x),new B.bi(null,x),D.kV)}}
A.XT.prototype={
gJs(){var x,w,v=this,u=v.d
if(u===$){x=v.gQ3()
x=B.a5(new B.ax(x,B.K(x).j("ax<2>")),y.U)
x.push(v.r)
w=A.bLE(x)
v.d!==$&&B.af()
v.d=w
u=w}return u},
gQ3(){var x,w,v,u,t,s=this,r=s.w
if(r===$){x=B.I(y.f1,y.U)
w=s.a.c.c
v=B.a([D.kV],y.C)
if(w.w===D.jl)w=D.f4
else{w=D.awA.h(0,w.a)
if(w==null)w=D.ef}w=D.axe.h(0,w)
w.toString
C.c.H(v,w)
v.push(D.ra)
w=v.length
u=y.z
t=0
for(;t<v.length;v.length===w||(0,B.p)(v),++t)x.u(0,v[t],new B.bi(null,u))
s.w!==$&&B.af()
s.w=x
r=x}return r},
gaf7(){var x,w,v,u,t,s=this,r=s.x
if(r===$){x=B.a([],y.fY)
for(w=s.a.c.c.p1,v=w.length,u=y.z,t=0;t<w.length;w.length===v||(0,B.p)(w),++t)x.push(new B.bi(null,u))
s.x!==$&&B.af()
s.x=x
r=x}return r},
am(){var x=this
x.aM()
x.gJs().a_(x.gaZU())
x.a.c.z.a_(x.gV2())
$.a8.ok$.push(new A.bkg(x))},
aO(d){var x,w,v,u,t,s=this
s.aY(d)
x=d.c
w=x.e
v=w.a
v=w.b.aR(new B.i(0,0,0+v.a,0+v.b))
w=s.a.c
u=w.e
t=u.a
t=u.b.aR(new B.i(0,0,0+t.a,0+t.b))
if(v.c-v.a!==t.c-t.a||x.f!==w.f)s.gJs().an_()
x=x.z
if(x===s.a.c.z)return
w=s.gV2()
x.T(w)
s.a.c.z.a_(w)},
i(){var x=this
x.a.c.z.T(x.gV2())
x.gJs().i()
x.aj()},
afx(){var x,w,v,u,t,s,r=this,q=$.a8.aA$.x.h(0,r.e),p=q==null?null:q.gac()
if(!(p instanceof B.R)||p.fy==null)return
for(q=r.gQ3(),q=new B.dd(q,B.K(q).j("dd<1,2>")).gab(0),x=D.kV;q.p();x=v){w=q.d
v=w.a
u=w.b
w=$.a8.aA$.x.h(0,u)
t=w==null?null:w.gac()
if(!(t instanceof B.R)||t.fy==null)return
w=B.c2(t.b9(p),C.j)
s=p.fy
if(s==null)s=B.X(B.aG("RenderBox was not laid out: "+B.U(p).m(0)+"#"+B.bV(p)))
if(w.b>=s.b/2)break}if(x===r.y)return
r.y=x
r.a.c.r.$1(x)},
aZV(){var x,w,v=this.a.c,u=v.z.a
if(u==null)return
x=C.c.d5(v.c.p1,u)
if(x<0)w=null
else{v=this.gaf7()[x]
w=$.a8.aA$.x.h(0,v)}if(w==null)return
v=this.c
v.toString
B.qG(w,0.4,C.ey,C.aK,B.N(v,C.z,y.l).w.ax?C.t:C.t7)},
n(a3){var x,w,v,u,t,s,r,q,p,o=this,n=null,m={},l=o.a.c,k=l.c,j=l.d,i=l.e,h=l.f,g=l.w,f=l.x,e=l.y,d=i.a,a0=B.b7(d),a1=i.gnt(),a2=a1.d-a1.b
a1=B.jc(a3).KG(!1)
x=o.gJs()
w=i.ga2_()
v=B.a([],y.p)
for(u=o.gQ3(),u=new B.dd(u,B.K(u).j("dd<1,2>")).gab(0),t=o.r;u.p();){s=u.d
r=s.a
q=s.b
v.push(new A.a30(r,k,j,i,h,t,o.gaf7(),g,f,e,q))}a1=B.wD(a1,new A.ED(B.dt(new B.cw(E.Ma(new A.aj3(v,n),D.aWD,n),n),C.q,x,C.a4,n,w,n,n,!1,C.a_),n))
a0=a0!==C.D?n:new B.cB(C.a6,C.ac,C.o,B.a([C.f9.A(0),C.f9.A(0.95)],y.W),B.a([0,26/a2],y.n),n)
m.a=m.b=m.c=null
p=B.b7(d)===C.D||B.b7(d)===C.w?D.aKC:D.aKS
m.c=p.a
m.b=p.b
m.a=p.c
return new B.bd(new B.as(n,n,n,n,n,a0,C.A),C.Y,B.GB(C.hG,new B.e7(new A.bke(o),a1,o.f,y.c),new A.bkf(m,a2)),o.e)}}
A.abr.prototype={
n(d){var x,w,v,u=null,t=this.c,s=t.gnt().c-t.ga2_().c
t=t.gnt()
x=s+(t.c-t.a)*0.55
t=B.a([],y.n)
for(w=x-s,v=0;v<=12;++v)t.push((s+w*v/12)/x)
w=B.a([],y.W)
for(v=0;v<=12;++v)w.push(C.E.A(0.76*(1-C.rT.ao(v/12))))
return B.bM(new B.ba(C.T,u,u,new B.a9(x,1/0,new B.bd(new B.as(u,u,u,u,u,new B.cB(C.T,C.ap,C.o,w,t,u),C.A),C.Y,u,u),u),u),!0,u)}}
A.aj3.prototype={
n(d){var x=null
return new B.ba(C.a6,x,x,new B.bv(C.nd,B.S(this.c,C.C,x,C.f,C.i,0,C.k),x),x)}}
A.fI.prototype={
Z(){return new A.a_T()}}
A.a_T.prototype={
cW(){},
n(d){var x,w,v,u,t={}
t.a=t.b=null
x=this.a
x.toString
t.b=x.c
t.a=x.e
w=d.ai(y.D)
if(w==null)w=C.d7
v=t.c=w.w.bm(this.a.d)
w=B.an(d,C.x)
u=w==null?null:w.gak()
if(u==null)u=C.u
t.d=u
if(x.f){x=v.r
x.toString
t.c=A.bRV(v,u.a3(x)/x)
t.d=C.u}return B.bp(new A.btf(t))}}
A.asx.prototype={
am(){this.aM()
$.ch.cs$.a.N(0,this.gd8())},
i(){$.ch.cs$.a.O(0,this.gd8())
this.aj()}}
var z=a.updateTypes(["~()","j7(cV,hm)","q(pf)","L({background:hE?,backgroundColor:f?,color:f?,decoration:p0?,decorationColor:f?,decorationStyle:x1?,decorationThickness:d?,fontFeatures:M<q5>?,fontSize:d?,fontStyle:vB?,fontWeight:iM?,foreground:hE?,height:d?,letterSpacing:d?,locale:oy?,shadows:M<ds>?,textBaseline:np?,textStyle:L?,wordSpacing:d?})","q(eW)","o(d)","d(vr)","C4(z,q)","~(aP)","d(po)","~(o9)","~(wC)","N8?(o)","~(q)","vq(z,q)","d(fL,d,q)","~(ne)","~(cf)","~(AM)","~(AN)","+animal,column,row,span,text(fL,h,h,h,d)()","~(ir)","h(h,+animal,column,row,span,text(fL,h,h,h,d))","e(z,t_)","wW(z,a7)","~(h)","h(pf,pf)","zU(z,M<pY>,e?)","q(o8)","xy(eW)","aE(z,t_)","q(o,xy)","Yu(vs)","i3(z,t_)","~(po,d,d)","~(j0)","~(tW)","a6?(tW)","~(eW)","e(eW?,eW?,i{left!q})","M<oX>(bq<o,a0?>[o])","M<hD>(o)","eW?(o?)","yZ()","DX()","th()","~(eW?)","am<tq>()","j1(tq)","e(eW)","HP(z,q)","c8<eW,L>(eW,+size,style(y,L))","q(yU)","e(M<+animal,art,at,turn,width(fL,y,d,h,d)>)","HL(z,aZ<d>)","h(fL,fL)","M<e>(M<hD>)","f?(a0?)","am<~>(T<o8>)","hD?(o)","~(fL)"])
A.b0f.prototype={
$0(){var x=this.a,w=x.d
if(w!=null)w.a.i()
x.d=new B.akQ(this.b,x.e)},
$S:0}
A.b0g.prototype={
$2(d,e){return this.a.a3F(d,new B.y(B.Q(1/0,e.a,e.b),B.Q(1/0,e.c,e.d)))},
$S:37}
A.bwf.prototype={
$1(d){var x,w,v=this,u=v.a,t=u.a
J.aj(t.save())
t.translate(2,2)
u.a3(v.b)
if(v.c.fx){x=v.d
t.translate(0,x.c-x.a)
u.h0(-1.5707963267948966)}x=v.d
t.translate(-x.a,-x.b)
x=v.e.gfK()
$.n()
w=B.m()
w.a=d
u.aB(x,w)
t.restore()},
$S:1187}
A.bwe.prototype={
$3$blur$shift(d,e,f){var x,w,v=this.a
$.n()
x=B.m()
x.a=C.kK
if(e===0)w=null
else{w=e/2
w=B.q9(w,w,C.ci)}x.skm(w)
v.dF(null,x)
x=v.a
x.translate(0,f)
w=B.m()
w.r=d.gl()
v.b7(this.b,w)
this.c.$1(C.qW)
x.restore()},
$1(d){return this.$3$blur$shift(d,0,0)},
$S:1188}
A.bwg.prototype={
$0(){var x=this.a,w=C.h.F(x.a*16807,2147483647)
x.a=w
return w/2147483647},
$S:36}
A.b0i.prototype={
$1(d){var x=this.a
if(x.c!=null)x.e.bs()},
$S:2}
A.b0h.prototype={
$2(d,e){var x,w,v,u=null,t=B.Q(1/0,e.a,e.b),s=B.Q(1/0,e.c,e.d),r=B.N(d,C.af,y.l).w.r,q=new A.Er(new B.y(t,s),r,1)
s=this.c.a
t=B.a5(s.CW,y.G)
t.push(s.ch)
s=q.goz()
x=this.a
w=x.d
v=q.goz().CY(q.goz().d-10,10)
s=B.e8(0,new B.iL(B.dt(B.cx(new B.bv(D.Te,new A.aek(w,x.c,x.b,q,this.b.e,u),u),u,u),C.q,u,C.a4,new B.aw(w.a,y.O),v,u,u,!1,C.a_),u),u,0,0,s.b)
v=q.goz()
return B.bo(B.aD(C.G,B.a([s,B.bh(u,new A.aea(x.a,u),u,u,u,v.c,r.b+14,u)],y.p),C.q,C.am,u),u,u,new A.aqR(t,u),C.K)},
$S:362}
A.b3H.prototype={
$2(d,e){var x=null,w=e?D.a4U:C.nA
return B.jP(new B.bd(new B.as(w,x,B.cW(e?D.rM:C.j8,1),x,x,x,C.bF),C.Y,D.VC,x),44)},
$S:57}
A.b8n.prototype={
$2(d,e){var x,w,v,u,t,s,r=null,q=B.an(d,C.x)
q=q==null?r:q.gak()
if(!((e.b-26)/2>=130*((q==null?C.u:q).a3(15)/15)))return B.S(this.a,C.C,r,C.f,C.i,16,C.k)
q=y.p
x=B.a([],q)
for(w=this.a,v=0;u=w.length,v<u;v+=2){t=w[v]
s=v+1
u=s<u?w[s]:C.a5
x.push(B.au(B.a([new B.eD(1,C.bc,t,r),new B.eD(1,C.bc,u,r)],q),C.p,C.f,C.i,26,r))}return B.S(x,C.r,r,C.f,C.i,16,C.k)},
$S:67}
A.b0n.prototype={
$1(d){return this.a.agq()},
$S:2}
A.b0l.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.b0m.prototype={
$2(d,e){var x=this.a
return new B.hG(new A.W0(x.d,x.c,B.b7(x.b.a)===C.D,e.y-e.e-x.e,x.a,null),null)},
$S:1189}
A.bq_.prototype={
$0(){return this.b.d.$1(this.a.b)},
$S:0}
A.bq0.prototype={
$2(d,e){var x,w,v,u=this,t=null,s=u.a,r=u.b.c
if(s.b===r)x=1
else x=e?0.1:0
x=C.m.A(x)
w=B.b4(22)
v=s.a
s=s.b===r?C.dF:C.ck
return B.f8(new B.ba(C.Q,1,1,B.A(v,t,t,t,t,t,u.d.ov(14,s,C.bd),t,t,t,t),t),C.y,t,C.dR,C.O,new B.as(x,t,t,w,t,t,C.A),u.c,t,t,t,C.fg,t,t)},
$S:49}
A.bb2.prototype={
$2(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.a,i=l.c,h=a1.b,g=l.d,f=l.e,e=new B.Yq([j.e,i,h,j.b,j.c,g,f]),d=l.b
if(!e.k(0,d.d)){d.d=e
d.az3(h,l.f,new A.bb_(j,i,f,g),g.a3(14)/14)}i=d.f
i===$&&B.b()
g=d.w
g===$&&B.b()
f=l.f
g=Math.max(0,i*(g+f)-f)
i=B.a([],y.p)
for(x=d.ga4B(),w=x.length,v=y.O,u=0;u<x.length;x.length===w||(0,B.p)(x),++u){t=x[u]
s=t.a
r=s[0]
q=s[1]
p=d.r
p===$&&B.b()
p+=f
o=s[2]
n=d.w+f
m=s[3]
i.push(new B.fS(q*p,o*n,k,k,Math.min(m*p-f,h),m*n-f,new A.adW(r,j.d.b.h(0,r.z),s[3]>1,j.c,s[4],new A.bb0(j,t),k),new B.aw(r.a,v)))}return new B.a9(k,g,B.aD(C.G,i,C.q,C.a3,k),k)},
$S:178}
A.bb_.prototype={
$3(d,e,f){var x=this,w=A.bSr(x.b,d,f,x.a.c),v=new A.bb1(x.c,e,x.d)
return v.$2(d.c,w.a)+3+v.$2(A.a1I(d.ax)+". "+d.e,w.b)},
$S:z+15}
A.bb1.prototype={
$2(d,e){return A.Kc(d,this.a.bm(e),this.b,this.c,!1).a.b},
$S:188}
A.bb0.prototype={
$0(){return this.a.a.$1(this.b.a[0])},
$S:0}
A.baY.prototype={
$0(){var x,w,v,u,t,s,r,q=this,p=q.a,o=p.b
if(o!==0)o=o===5&&q.d.length>8
else o=!0
x=o?2:1
o=q.e
w=Math.min(x,o)
v=A.c5I(q.f,o,w,x)
o=q.c.r
o===$&&B.b()
u=q.r
t=x>1
s=q.x.$3(p.a,w*(o+u)-u-q.w*2,t)
o=t?26:8
t=q.z?10:12
r=q.b
r.a=Math.max(r.a,(q.y+s+o+t*2+2-u*(x-1))/x)
return new B.am2([p.a,v.a,v.b,x,s])},
$S:z+20}
A.baZ.prototype={
$2(d,e){var x=e.a
return Math.max(d,x[2]+x[3])},
$S:z+22}
A.b2Z.prototype={
$2(d,e){var x,w,v,u=this,t=null,s=B.b4(18),r=B.cW(e?D.rM:D.a3H,1),q=B.b4(18),p=u.c,o=B.a([p,u.d],y.W),n=y.p,m=B.a([],n),l=u.b,k=l.d
if(k!=null){x=u.e-3
w=u.f+1
v=l.e?26:8
m.push(B.bh(w+l.r+v,new A.aiH(e,new A.pA(l.c,k,t,t),t),t,t,x,x,w,t))}m.push(B.bh(0,B.hR(t,p,!0),1,t,0,0,t,t))
m.push(D.aCD)
p=u.e+1
l=l.c
x=u.a
m.push(B.bh(u.f+1,B.S(B.a([new A.fI(l.c,x.b,!1,!1,t),B.A(A.a1I(l.ax)+". "+l.e,t,t,t,t,t,x.a,t,t,t,t)],n),C.p,t,C.f,C.J,3,C.k),t,t,p,p,t,t))
return new B.bd(new B.as(t,t,r,s,t,t,C.A),C.fX,B.lU(q,new B.bd(new B.as(t,t,t,t,t,new B.cB(C.a6,C.ac,C.o,o,t,t),C.A),C.Y,B.aD(C.G,m,C.q,C.a3,t),t)),t)},
$S:72}
A.bgq.prototype={
$3(d,e,f){return B.fT(B.Tf(C.Q,f,1+0.06*e),new B.c(5*e,0))},
$S:419}
A.aw8.prototype={
$0(){return this.a.An(this.b)},
$S:0}
A.awa.prototype={
$0(){return this.a.An(this.b)},
$S:0}
A.aw9.prototype={
$2(d,e){var x=null,w=C.E.A(0.5),v=B.b4(22),u=B.cW(e?C.l:D.zJ,1),t=this.a,s=t==null,r=this.b,q=y.p,p=B.a([B.acs(new A.fI("Busca tu ciudad",r,!1,!1,x),!0,!0,!0,s)],q)
if(!s)p.push(new A.fI(t,r,!1,!1,x))
return new B.bd(new B.as(w,x,u,v,x,x,C.A),C.Y,new B.Y(D.a9m,B.au(B.a([new B.cs(1,C.aq,B.aD(C.G,p,C.q,C.a3,x),x),D.a77],q),C.r,C.f,C.J,20,x),x),x)},
$S:72}
A.aBC.prototype={
$1(d){return!this.a.b.v(0,d)},
$S:19}
A.aBD.prototype={
$0(){return C.c.b1(this.b,this.a.gaEl())},
$S:0}
A.b71.prototype={
$4(d,e,f,g){var x=this.a,w=C.h6.w5(x.d,f!=null)
x.d=w
x=w?1:0
return B.fZ(e,C.O,B.N(d,C.z,y.l).w.ax?C.t:C.cl,null,x)},
$S:422}
A.b70.prototype={
$3(d,e,f){return C.a5},
$S:71}
A.b6P.prototype={
$2(d,e){var x,w=null,v=this.b.d.h(0,e.a.a),u=this.a,t=new A.b6Q(u,e),s=B.a([],y.p),r=u.d
if(r==null)x=(v==null?w:v.b)!=null
else x=!0
if(x){x=v==null?w:v.b
s.push(t.$4$left(r,x,u.r.b,!0))}r=u.c
if(r==null)x=(v==null?w:v.a)!=null
else x=!0
if(x){x=v==null?w:v.a
s.push(t.$4$left(r,x,u.r.a,!1))}return B.aD(C.G,s,C.q,C.a3,w)},
$S:z+33}
A.b6Q.prototype={
$4$left(d,e,f,g){var x,w,v,u=null,t=this.a,s=new A.b6R(t,e,this.b,g)
if(d==null)t=B.bM(new B.cd(!0,s.$1(!1),u),!0,u)
else{x=t.b
if(d.a==="hoy")w="Ir a hoy"
else{w=g?"Era anterior":"Era siguiente"
w=w+": "+d.c}v=t.f?22:24
v=new A.n0(x,B.bT(new A.b6N(s),u,w,44,u,!1,new A.b6O(t,d),v,C.aj,u),u)
t=v}return B.fj(t,new B.aw(g,y.hf),f)},
$S:z+39}
A.b6R.prototype={
$1(d){var x,w,v=this,u=v.b
if(u==null)u=C.dd
else{x=v.a
w=v.c
if(x.f)u=new A.TZ(w,40,new A.vq(v.d?D.Bs:D.Bo,44,!1,d,null),null)
else u=new A.agJ(u,w,v.d,d,x.e,null)}return u},
$S:150}
A.b6O.prototype={
$0(){return this.a.a.$1(this.b)},
$S:0}
A.b6N.prototype={
$2(d,e){return this.a.$1(e)},
$S:54}
A.baG.prototype={
$3(d,e,f){var x=this.a
return new B.de(new A.baF(x,this.b,this.c,e),null,x.d.gWx(),null)},
$S:1190}
A.baF.prototype={
$2(d,e){var x,w=this,v=w.a,u=A.bQD(v.d),t=w.b
if(v.e)t=-t
x=w.c
v=v.c
return B.fT(B.jP(B.ja(!1,new A.Eq("assets/eras/g"+C.e.fa(""+v.as,3,"0")+".webp",x,new B.aw(v.a,y.O)),u.b*w.d),x),new B.c(t+u.a*x*0.62,0))},
$S:74}
A.baH.prototype={
$2(d,e){return B.dL(C.Q,new B.bv(new B.a7(0,e.b,0,1/0),this.a,null),C.aF)},
$S:104}
A.b0e.prototype={
$2(d,e){var x=this.a,w=A.bQD(x.c)
return B.ja(!1,B.fT(e,new B.c(w.a*x.d,0)),w.b)},
$S:203}
A.aXd.prototype={
$0(){var x=this.a.w
if(x!=null)if(x.ghV()==="https")b.G.window.open(x.m(0),"_blank","noopener,noreferrer")},
$S:0}
A.aXc.prototype={
$2(d,e){var x=null,w=this.b,v=w.q0(13,e?C.l:this.a.r),u=this.a
w=B.a([B.aT(x,x,x,x,x,x,x,x,x,B.iw(x,x,x,x,C.eD,w.a.ay,x,x,x,x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x),u.c)],y.R)
u=u.f
if(u.length!==0)w.push(B.aT(x,x,x,x,x,x,x,x,x,x,u))
return new B.ba(C.T,1,1,B.fl(B.aT(w,x,x,x,x,x,x,x,x,v,x),x,x,x,x,x,x,x,x),x)},
$S:96}
A.aBJ.prototype={
$2(d,e){var x,w,v=this,u=null,t=v.b,s=t==null,r=s?C.E.A(0.5):t,q=B.b4(22)
if(e)t=C.l
else if(s)t=D.zJ
t=B.cW(t,1)
s=B.a([],y.p)
x=v.a
w=x.d
if(w!=null)s.push(new A.pW(w,v.c,18,u))
s.push(new B.cs(1,C.aq,new A.fI(x.c,v.d.ov(14,v.c,C.bd),!1,!1,u),u))
return new B.bd(new B.as(r,u,t,q,u,u,C.A),C.Y,new B.Y(D.a9n,B.au(s,C.r,C.f,C.J,9,u),u),u)},
$S:72}
A.bzR.prototype={
aqh(d){var x=0,w=B.F(y.h),v,u=this,t
var $async$$1=B.G(function(e,f){if(e===1)return B.C(f,w)
for(;;)switch(x){case 0:t=C.aN
x=3
return B.t(u.a.fv("assets/eras/"+d+".json",!1),$async$$1)
case 3:v=t.dP(f,null)
x=1
break
case 1:return B.D(v,w)}})
return B.E($async$$1,w)},
$1(d){return this.aqh(d)},
$S:1191}
A.buY.prototype={
$2(d,e){var x,w,v,u=B.a([],y.X)
for(x=J.a2(A.Ww(d,e)),w=this.a;x.p();){v=w.h(0,x.gC())
if(v!=null)u.push(v)}return u},
$1(d){return this.$2(d,"src")},
$S:z+40}
A.bv0.prototype={
$1(d){var x,w,v,u,t,s,r=B.a([],y.h9)
for(x=A.asL(this.a.h(0,d)),w=x.length,v=this.b,u=0;u<x.length;x.length===w||(0,B.p)(x),++u){t=x[u]
s=A.cF(t,"texto")
if(s==null)s=""
r.push(new A.hD(s,A.cF(t,"nombre"),A.pe(t,"ma"),v.$1(t)))}return r},
$S:z+41}
A.bv_.prototype={
$1(d){var x,w,v=A.Il(this.a,d)
A:{if(v!=null){x=A.cF(v,"texto")!=null
w=v}else{w=null
x=!1}if(x){x=A.cF(w,"texto")
if(x==null)x=""
x=new A.hD(x,A.cF(w,"titulo"),null,this.b.$1(w))
break A}x=null
break A}return x},
$S:z+59}
A.buZ.prototype={
$1(d){var x,w,v,u=this.a,t=u==null?null:A.Il(u,d)
A:{u=null
if(t!=null){u=A.pe(t,"valor")
x=A.pe(t,"min")
w=A.pe(t,"max")
v=A.cF(t,"nota")
if(v==null)v=""
v=new A.N8(u,x,w,v,this.b.$1(t))
u=v
break A}break A}return u},
$S:z+12}
A.aBN.prototype={
$3(d,e,f){return new B.j5(new B.k2(C.b.q(e,0,1),y.P),B.fT(f,this.a.d.a4(0,1-e)),null)},
$S:247}
A.aui.prototype={
$2(d,e){var x=null,w=this.a.a,v=e?0.1:0
return new A.C4(24,w,v,B.cx(new A.pW(D.Bp,e?C.l:C.m,20,x),x,x),x)},
$S:z+7}
A.auj.prototype={
$2(d,e){var x=null,w=e?C.H:C.m
return new B.Y(D.a98,B.au(B.a([new A.pW(D.Bp,w,18,x),new B.cs(1,C.aq,B.dL(C.Q,B.A("Todas las eras",x,1,x,x,x,d.ai(y.w).f.Oq(14,1.2,C.bd),x,x,x,x),C.aF),x)],y.p),C.r,C.f,C.J,10,x),x)},
$S:65}
A.aT2.prototype={
$2(d,e){var x=this.a
return new A.vq(x.d,44,x.e,e,null)},
$S:z+14}
A.aBK.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q,p,o,n=null,m=new A.aBL(e),l=this.a,k=l.c,j=k.lT(D.cu),i=k.lT(D.jm)
k=B.aQ4(j,i,e)
k.toString
x=m.$2(0,4)
w=j.c-j.a
v=w<270
u=i.c-i.a<230
t=m.$2(w<200?4:8,4)
s=B.a([],y.p)
if(e>0)s.push(new B.j5(new B.k2(e,y.P),D.b32,n))
w=m.$2(24,20)
r=m.$2(v?22:0,22)
q=m.$2(0,u?0:2)
p=v?0:14
o=1-e
w=B.a5(l.agg(q,r,m.$2(p,u?0:12.5),o,w),y.k)
w.push(new B.a9(Math.min(B.et(m.$2(48,52)),(k.c-k.a-2*x-3*t)/4),n,new A.Ky(l.f,l.r,o,n),n))
s.push(new B.kL(new B.Y(new B.P(x,x,x,x),B.au(w,C.C,C.f,C.i,t,n),n),n))
return B.fj(B.aD(C.G,s,C.q,C.am,n),n,k)},
$S:1192}
A.aBL.prototype={
$2(d,e){return d+(e-d)*this.a},
$S:18}
A.aBM.prototype={
$0(){return this.b.e.$1(this.a.a)},
$S:0}
A.brx.prototype={
$2(d,e){var x,w,v=null,u=this.a,t=u.e,s=t||e?C.l:C.m
if(t)t=0.16
else t=e?0.1:0
x=B.a([],y.p)
w=u.x
if(w>0)x.push(new A.pW(u.d,s,w,v))
w=u.y
if(w>0)x.push(new B.Y(C.hY,B.dL(C.Q,B.A(u.c,v,1,v,v,v,d.ai(y.w).f.nn(w,s,1.2,C.bd),v,v,v,v),C.aF),v))
return new A.C4(u.f,u.w,t,B.S(x,C.r,v,C.cL,C.i,u.r,C.k),v)},
$S:z+7}
A.b9m.prototype={
$1(d){var x,w=this.a,v=!1
if(w.c!=null)if(w.gBh()==null){v=w.a.c
x=w.e
x===$&&B.b()
x=v.a!==x.a
v=x}if(v)w.P(w.gaan())},
$S:2}
A.b9l.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.f=!v
if(v){w=x.e
w===$&&B.b()}x.e=w
x.r=x.gId()},
$S:0}
A.aGr.prototype={
$2(d,e){var x=this.a,w=x.c.b64(x.d),v=w.b
return B.bM(B.ja(!0,B.fT(e,new B.c(0,22*w.a)),v),v<0.5,null)},
$S:292}
A.aBO.prototype={
$1(d){var x=this.a
return x.Q?null:x.H5()},
$S:2}
A.b6X.prototype={
$0(){var x=this.a;++x.cx
x.gwF().alp(this.b)
this.c.$0()},
$S:0}
A.b6U.prototype={
$0(){return this.a.eh(this.b)},
$S:1193}
A.b6S.prototype={
$1(d){var x,w=this.a
if(w.c==null)return
x=this.b
if(x>1)w.a6Y(x-1)
else w.a.at.$0()},
$S:2}
A.b6Y.prototype={
$0(){},
$S:0}
A.b6T.prototype={
$0(){var x=this.a,w=x.gdu().as
return x.fx=w==null?null:w.a},
$S:0}
A.b6V.prototype={
$0(){},
$S:0}
A.b6W.prototype={
$2(d,e){var x=this.a,w=x.a
x.ji(new B.dX(C.b.q(w.a+d,-85,85),C.b.F(w.b+e+180,360)-180,C.b.q(w.c,1,24)))},
$S:101}
A.b7_.prototype={
$2(d,e){var x=this.a,w=this.b
x.aEr(new B.y(B.Q(1/0,e.a,e.b),B.Q(1/0,e.c,e.d)),w,d)
return x.aEH(d,w)},
$S:37}
A.b6Z.prototype={
$1(d){return this.a.r.bs()},
$S:53}
A.aBG.prototype={
$1(d){return d},
$S:1194}
A.aBH.prototype={
$1(d){return null},
$S:30}
A.aBI.prototype={
$1(d){return d.i()},
$S:1195}
A.aBF.prototype={
$0(){var x=0,w=B.F(y.I),v,u=this,t
var $async$$0=B.G(function(d,e){if(d===1)return B.C(e,w)
for(;;)switch(x){case 0:x=3
return B.t(u.a.a.eh("assets/eras/"+u.b+".webp"),$async$$0)
case 3:t=e
v=B.pq(J.ic(C.b3.gbQ(t),t.byteOffset,t.byteLength))
x=1
break
case 1:return B.D(v,w)}})
return B.E($async$$0,w)},
$S:236}
A.aBS.prototype={
$1(d){return d.a.gyD()?this.a.c.z:0},
$S:z+6}
A.aBP.prototype={
$1(d){var x,w,v
if(d.e==null)x=0
else if(d===this.b&&d!==this.c)x=1
else{x=this.a.a
if(x==null)x=null
else{w=x.gb4()
v=x.r
if(w===D.a8)x=A.di(v,0,x.gb4()===D.a8?0.6:0.45)*0.35+x.glI()*4.5
else{w=A.di(v,0,x.gb4()===D.a8?0.6:0.45)
x=w}x=1-A.di(x,0.1,1)}if(x==null)x=1}return x},
$S:z+6}
A.aBQ.prototype={
$2(d,e){var x=C.b.q((this.a.b.c-d)/(e-d),0,1)
return x*x*(3-2*x)},
$S:18}
A.aBR.prototype={
$1(d){return d.a.a==="hoy"?this.a.c.x:-1},
$S:z+6}
A.aC9.prototype={
$1(d){var x=B.a([],y.p),w=this.a,v=w.f
if(v!=null)x.push(v)
x.push(w.e)
return new B.bv(new B.a7(0,d,0,1/0),B.cK(C.S,x,C.aV,C.V,null,C.S,8,8),null)},
$S:171}
A.aC8.prototype={
$2(d,e){var x=this
return new A.wW(new A.aC7(x.a,x.b,x.c,x.d,e,x.e,x.f,x.r),null)},
$S:z+24}
A.aC7.prototype={
$2(d,e){var x,w,v=this,u=null,t=v.a,s=t.c?C.a6:C.aJ,r=v.b,q=t.b,p=q?D.E9:C.oH,o=t.d,n=v.e.d
if(q){x=t.f
if(x==null)x=C.PS}else x=u
w=q?t.e:u
return new B.ba(s,u,u,new A.a05(r.c,v.c,r.e,r.f,v.d,p,new B.y(o.c-o.a,n),new B.akP(v.f-(o.d-o.b-n),v.r),q,x,w,!v.w,!t.a,r.r,e,u),u)},
$S:96}
A.aCc.prototype={
$1(d){return A.Kc(d,this.a,1/0,this.b,!1).a.a},
$S:154}
A.aCa.prototype={
$2(d,e){return new A.vJ(this.b,d,new A.n0(this.a.f,e,null),new B.aw(d,y.a))},
$S:1196}
A.aCb.prototype={
$1(d){var x,w=this.a.c
w.w=d
x=w.gajs()
if(x!=null)w.b.fu(x.a,1.15)
w.R()
return d},
$S:232}
A.btz.prototype={
$3(d,e,f){return A.Kc(d,this.a.bm(e),Math.max(1,f),this.b,!1).a.b},
$S:387}
A.btA.prototype={
$2(d,e){var x,w,v,u,t,s=this,r=s.c,q=s.a,p=q.c.a
p=p.a==="hoy"?"Aqu\xed y ahora":"Hace "+A.Kj(p.y)
x=s.b
w=s.d
v=x.ai9(w)
u=r.$3(p,v,q.b==null?d:d-104)
p=B.a([],y.n)
v=s.e
if(v.length!==0)p.push(8+r.$3(v,w.zI(14,1.35).f4(C.l,x.a.w).aV(C.ck),d))
if(q.d&&q.a)p.push(20+r.$3("16 \xb0C",w.Op(13,C.l,1.3),d))
t=C.c.eH(p,0,C.bk)
p=q.b==null?u+6:Math.max(44,u)
v=r.$3(q.f,w.a1p(e,1.2,C.W).f4(C.l,x.a.w),d)
q=q.e
r=q==null?0:8+r.$3(q,w.zI(14,1.35).f4(C.l,x.a.w),d)
return p+v+r+t},
$S:18}
A.btB.prototype={
$2$key(d,e){var x=this.a,w=x.a
return B.bM(new A.n0(x.b,d,null),!w,e)},
$1(d){return this.$2$key(d,null)},
$S:1197}
A.aBX.prototype={
$1(d){var x=d.f
if(x===(d.w?1:0)){x=d.r
x=x!==(d.x?1:0)}else x=!0
return x},
$S:z+2}
A.aC5.prototype={
$1(d){var x=d.a,w=this.a
return x.a===w.a&&x.b.k(0,w.b)&&x.c==w.c&&x.d===w.d},
$S:z+2}
A.aC2.prototype={
$2(d,e){return!J.atW(e,d.gpE())&&!J.atW(this.a,new B.i(d.a-4,d.b-1,d.c+4,d.d+1).gpE())},
$S:1198}
A.aC0.prototype={
$1(d){var x=!1
if(this.a)if(!d.z){x=this.b.h(0,d)
x.toString
x=x>0.3}return x},
$S:z+2}
A.aBY.prototype={
$1(d){return d.a.c==null},
$S:z+2}
A.aBZ.prototype={
$2(d,e){var x,w=e.a.d?1:0,v=w-(d.a.d?1:0)
if(v!==0)w=v
else{w=this.a
x=w.h(0,e)
x.toString
w=w.h(0,d)
w.toString
w=C.b.ba(x,w)}return w},
$S:z+26}
A.aC3.prototype={
$1(d){var x=this,w=x.a.c,v=d?-12-x.b:12
v=w.a+v
w=x.c
return new B.i(v,w,v+x.b,w+x.d)},
$S:1199}
A.aC1.prototype={
$1(d){var x=this,w=x.a.$1(d)
return w.a>=6&&w.c<=x.b.a-6&&x.c.$2(w,x.d)},
$S:1200}
A.aC4.prototype={
$2(d,e){var x=this.a
return e?Math.min(d+x,1):Math.max(d-x,0)},
$S:1201}
A.aC_.prototype={
$1(d){var x,w=d.z&&d.f===0
if(w){x=d.b
if(x!=null)x.i()}return w},
$S:z+2}
A.aBW.prototype={
$0(){var x,w,v,u,t=null,s=this.a,r=s.c,q=r.a.as===690||this.b.a.c===D.CU,p=this.b,o=p.a.c
A:{if(D.CS===o){x=r.zO(17,D.a2L,1.233,!0,C.W)
break A}if(o==null){x=r.Oq(14,1.3,C.bd)
break A}x=r.nn(13,C.l,1.366,C.bd)
break A}w=p.a
v=x.d
if(v==null)v=s.d
u=q?D.Yn:t
x=B.dk(t,t,t,t,B.aT(t,t,t,t,t,t,t,t,t,x.b5t(u,v,q?D.alL:D.asY),w.a),C.ae,C.X,t,s.e,C.mQ)
x.jf(p.a.c==null?s.f:1/0)
return x},
$S:1202}
A.aBT.prototype={
$0(){return this.a.a70(this.b,this.c)},
$S:0}
A.aBU.prototype={
$0(){var x,w=this.b,v=this.c,u=v.c
v=v.a.d
x=v?C.l:this.a.c.a.ay
if(v){$.n()
v=B.m()
v.r=D.rM.gl()
v.z=C.Jn
w.aq(u,11.5,v)}$.n()
v=B.m()
v.r=x.gl()
w.aq(u,8.5,v)
v=B.m()
v.r=C.E.gl()
w.aq(u,6.5,v)
v=B.m()
v.r=x.gl()
w.aq(u,4.5,v)
return null},
$S:0}
A.aBV.prototype={
$0(){return this.a.a70(this.b,this.c)},
$S:0}
A.aCe.prototype={
$3(d,e,f){var x,w,v,u,t,s,r=null,q=this.a.c,p=B.a([],y.p)
for(x=J.a2(e),w=y.ez;x.p();){v=x.gC()
u=v.a
t=v.b
s=v.e
s.toString
p.push(new B.F5(v,new B.tV(u,s,new A.aCd(),C.aj,!1,r,r,22,44,r),new B.aw(new B.j(u,t),w)))}return B.f_(C.ab,!0,r,new B.E_(new A.bi2(q,e,q),p,r),C.y,r,0,r,r,r,r,r,C.cM)},
$S:z+27}
A.aCd.prototype={
$2(d,e){return C.dd},
$S:57}
A.byk.prototype={
$1(d){return d.b},
$S:z+28}
A.aC6.prototype={
$1(d){return B.d3(new B.c(d,this.a.a.b),44,44)},
$S:1203}
A.aMF.prototype={
$2(d,e){var x=null,w=this.a,v=w.e?C.ac:C.Q,u=B.an(d,C.x)
u=u==null?x:u.gak()
return new B.ba(v,x,x,new B.bv(new B.a7(0,(u==null?C.u:u).a3(340),0,1/0),w.f,x),x)},
$S:96}
A.b73.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p=null,o={}
o.a=o.b=null
x=e.a
o.b=x
o.a=e.gMD()
if(x.a==="hoy")return C.a5
w=this.b
w.e.dW(0,new A.b72(o))
v=w.abm(o.b)
u=v.b
u===$&&B.b()
t=v.c
t===$&&B.b()
s=this.a
r=s.a
q=o.a==null?1:0
t=B.a([B.bh(p,new A.n0(r,B.ja(!0,new B.dj(e.c,!1,B.al(p,p,p,B.A(o.b.c,p,1,p,p,!1,u,p,p,p,C.u),!0,p,p,p,!1,p,!1,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),p),q),p),p,p,t.a,p,t.b,p)],y.p)
if(o.a!=null)t.push(B.e8(0,new B.cw(B.bo(p,p,p,new A.ait(e,w.gaP5(),s.b.gl9(),e.b),C.K),p),p,0,0,0))
return B.aD(C.G,t,C.q,C.a3,p)},
$S:z+30}
A.b72.prototype={
$2(d,e){var x=this.a,w=x.b,v=x.a,u=v==null,t=u?null:v.a.a
v=u?null:v.b.a
v=C.c.v(B.a([w.a,t,v],y.d4),d)
if(!v||x.a==null)e.i()
return!v},
$S:z+31}
A.bgg.prototype={
$1(d){return this.a.bm(this.b.F5(d).b4X(C.au))},
$S:127}
A.bgh.prototype={
$1(d){var x=null,w=B.dk(x,x,1,x,B.aT(x,x,x,x,x,x,x,x,x,this.b.$1(d),this.a.c),C.ae,C.X,x,C.ca,C.ak)
w.cU()
return w},
$S:1204}
A.bge.prototype={
$1(d){return d.b.a.or(C.a9)},
$S:1205}
A.aZL.prototype={
$2(d,e){var x=this.a,w=(e+x*d)*this.b,v=this.c
return new B.j((d+w)*v,(e-x*w)*v)},
$S:1206}
A.aZM.prototype={
$7(d,e,f,g,h,i,j){var x=f-e,w=A.di(d,e,f),v=1-w
f=2*w
return g*v*v*(1+f)+h*w*w*(3-f)+i*x*w*v*v-j*x*w*w*v},
$S:1207}
A.aOf.prototype={
$0(){return this.a.aL()*2-1},
$S:36}
A.bAk.prototype={
$1(d){return"."},
$S:99}
A.bzE.prototype={
$1(d){var x
if(d<0.1)x=A.fA(d*1e6,0)+" a\xf1os"
else x=d<1?A.fA(d*1000,0)+" mil a\xf1os":A.fA(d,1)+" millones de a\xf1os"
return x},
$S:23}
A.bC4.prototype={
$1(d){return Math.log(1+d/this.a)},
$S:1}
A.bkq.prototype={
$2(d,e){return this.a.bm(this.b.NE(d,e).b5A(C.au,0,B.a([new B.ds(D.a15,C.j,d*0.22)],y.S)))},
$1(d){return this.$2(d,1)},
$S:1208}
A.bkr.prototype={
$2(d,e){var x,w=null,v=B.dk(w,w,w,w,B.aT(w,w,w,w,w,w,w,w,w,this.a.$1(e),d),C.ae,C.X,w,C.ca,C.ak)
v.cU()
x=v.b.c
v.i()
return x},
$S:237}
A.bks.prototype={
$1(d){return this.a.$2(d.c,100)/100*0.27},
$S:z+9}
A.bkp.prototype={
$1(d){return Math.max(1,(""+C.b.aQ(d)).length)},
$S:64}
A.bko.prototype={
$2(d,e){var x,w=null,v=B.dk(w,w,w,w,B.aT(w,w,w,w,w,w,w,w,w,e,d),C.ae,C.X,w,C.ca,C.ak)
v.cU()
x=v.kY()
v.i()
return C.c.gX(x).gkS()},
$S:188}
A.bu0.prototype={
$1(d){return this.a.a.a[d.a].b.a},
$S:z+9}
A.btZ.prototype={
$2(d,e){return d+e.b*this.a.b},
$S:1209}
A.bu1.prototype={
$3(d,e,f){var x,w,v,u,t=this
if(f<=0)return
x=t.b
w=x.a
J.aj(w.save())
v=t.d.r
v===$&&B.b()
u=d.a
w.translate(e,t.c-v[u])
v=t.e
t.a.a.N0(x,u,f*(1-v),f*v)
w.restore()},
$S:z+34}
A.bu_.prototype={
$1(d){return!d.a},
$S:1210}
A.btY.prototype={
$1(d){var x,w=this.a-d
A:{if(w<=0){x=0.15
break A}if(1===w){x=0.6
break A}x=1
break A}return x},
$S:48}
A.aCh.prototype={
$1(d){var x=this.a
if(!x.Q)x.b.yA(x.d.dx)},
$S:2}
A.aCj.prototype={
$1(d){return d.e},
$S:z+37}
A.aCi.prototype={
$0(){var x=this.a.c
x.a=this.b
x.R()
return null},
$S:0}
A.b78.prototype={
$0(){var x=$.a8.aA$.x.h(0,this.a.e)
return x==null?null:x.gac()},
$S:1211}
A.b7L.prototype={
$1(d){return this.a.aF0()},
$S:2}
A.b7q.prototype={
$1(d){return d.a==="hoy"},
$S:z+4}
A.b7r.prototype={
$0(){var x,w=this.b,v=this.a,u=v.c,t=w.gnC()
v=this.c?v.a:v.b
x=$.ai()
x=new A.MT(u,t,new A.abq(x),v,D.cu,D.uI,x)
x.a_(w.gaF2())
return w.w=x},
$S:0}
A.b7s.prototype={
$1(d){var x=this.a
x.y=!0
x.af1()},
$S:11}
A.b7n.prototype={
$0(){this.a.AE()
return null},
$S:0}
A.b7H.prototype={
$1(d){var x=this.a.a
return B.cM(new B.ao(x,new A.b7I(d),B.ah(x).j("ao<1>")))},
$S:z+42}
A.b7I.prototype={
$1(d){var x=d.a
return x===this.a&&x!=="hoy"},
$S:z+4}
A.b7G.prototype={
$1(d){return d.a!=="hoy"},
$S:z+4}
A.b7F.prototype={
$0(){return this.a.z=!0},
$S:0}
A.b7c.prototype={
$0(){return this.a.Q=this.b},
$S:0}
A.b7p.prototype={
$0(){return this.a.as=!0},
$S:0}
A.b7t.prototype={
$0(){return this.a.ch++},
$S:0}
A.b7u.prototype={
$0(){var x=this.a
x.at=this.b
x.x=!0},
$S:0}
A.b7E.prototype={
$0(){var x=this.a
x.at=x.x=!1;++x.ch},
$S:0}
A.b79.prototype={
$0(){return this.a.ax=null},
$S:0}
A.b7o.prototype={
$0(){var x,w,v=this.a
if(v.c==null||v.ay||v.dx.gbG())return
x=$.a8.aA$.d.c
if(x==null||C.c.v(v.dx.gd9(),x)){w=v.db
w=w==null?null:w.b
w=w===!0}else w=!1
if(w)v.dx.bs()},
$S:0}
A.b7f.prototype={
$0(){var x=this.a
if(x.c!=null)x.P(new A.b7e(x))},
$S:0}
A.b7e.prototype={
$0(){return this.a.fy=!0},
$S:0}
A.b7g.prototype={
$0(){var x=this.a
if(x.c!=null)x.P(new A.b7d(x))},
$S:0}
A.b7d.prototype={
$0(){return this.a.k2=!0},
$S:0}
A.b7m.prototype={
$1(d){var x,w=!1
if(this.a.c!=null){x=this.b
if(x!=null){w=x.e
w=w==null?null:w.e!=null
w=w===!0&&x.b&&C.c.ce(x.gd9(),B.fp())}}if(w)this.b.bs()},
$S:2}
A.b7K.prototype={
$2(d,e){var x,w=B.Q(1/0,e.a,e.b),v=B.Q(1/0,e.c,e.d),u=B.N(d,C.af,y.l).w,t=B.an(d,C.x)
t=t==null?null:t.gak()
x=this.b
return new B.de(new A.b7J(this.a,x,new A.Er(new B.y(w,v),u.r,C.b.q((t==null?C.u:t).a3(14)/14,1,1.3))),null,x,null)},
$S:149}
A.b7J.prototype={
$2(d,e){return this.a.aF9(d,this.b,this.c)},
$S:31}
A.b7v.prototype={
$0(){var x=this.a
x.r=null
x.R()
return null},
$S:0}
A.b7z.prototype={
$1(d){return new B.jh(C.dm,C.j,!0,C.aJ,!1,this.a?d.$0():C.a5,null)},
$S:1212}
A.b7w.prototype={
$0(){return new A.yZ(this.b,this.c,this.a.gqj(),null)},
$S:z+43}
A.b7x.prototype={
$0(){return new A.DX(this.a,null)},
$S:z+44}
A.b7y.prototype={
$0(){var x=this.b,w=x.as,v=this.a,u=v.b.a
return new A.th(!w,new A.MK(B.Oj(u,C.c.d5(u,v.a)+1),v.b.aiv(v.a),x.gnC().y,this.c,x.gqj(),x.gTD(),null),null)},
$S:z+45}
A.b7B.prototype={
$0(){return this.a.abM(!1)},
$S:0}
A.b7C.prototype={
$0(){return this.a.abM(!0)},
$S:0}
A.b7D.prototype={
$1(d){var x=this.a
x.P(new A.b7A(x,d))
x.Rb()},
$S:z+46}
A.b7A.prototype={
$0(){return this.a.ax=this.b},
$S:0}
A.b7a.prototype={
$1(d){this.a.sa1c(d)
return d},
$S:4}
A.b7b.prototype={
$1(d){this.a.sa1c(d)
return d},
$S:4}
A.b7k.prototype={
$0(){return A.byn(this.a,this.b)},
$S:z+47}
A.b7l.prototype={
$1(d){var x,w=null,v=d.b.length,u=y.p,t=B.a([new B.eC("Intervalo PBDB",this.b,w),new B.eC("Registros con paleoposici\xf3n",""+v,w),D.aZX],u)
if(v!==0){v=this.a
x=this.c
t.push(B.au(B.a([B.be(B.hx(B.A(v.CW===x.a?"Ocultar f\xf3siles":"Ver en el globo",w,w,w,w,w,w,w,w,w,w),new A.b7i(v,x,d),w),1),new B.ob(new A.b7j(d),"Exportar f\xf3siles",w)],u),C.r,C.f,C.i,0,w))}return B.S(t,C.r,w,C.f,C.i,0,C.k)},
$S:z+48}
A.b7i.prototype={
$0(){var x=this.a
x.P(new A.b7h(x,this.b,this.c))
x.w.f9(D.cu)},
$S:0}
A.b7h.prototype={
$0(){var x,w,v,u=this.a,t=this.b.a
u.CW=u.CW===t?null:t
t=B.a([],y.Q)
for(x=this.c.b,w=x.length,v=0;v<w;++v)t.push(x[v].w)
u.cx=t},
$S:0}
A.b7j.prototype={
$0(){var x,w,v,u,t="[^a-z0-9]+",s=this.a,r=s.a,q=B.bK(t,!0,!1)
q=B.c6(r.toLowerCase(),q,"_")
x=B.bK("^_+|_+$",!0,!1)
B.c6(q,x,"")
q=s.c
x=B.ed(q,!0)
B.c6(x,"-","")
x=A.cc5(s)
w=B.ed(q,!1)
s=""+s.b.length
v=C.e.aE(w,0,10)
u=B.c6(v,"-","")
v=B.bK(t,!0,!1)
return new B.oa(x,new B.rK("Paleobiology Database (PBDB), CC BY 4.0 (https://paleobiodb.org). Ocurrencias f\xf3siles marinas del intervalo "+r+" ("+s+" registros con paleocoordenadas reconstruidas por modelo tect\xf3nico). Consultado v\xeda Nautila (https://nautila.app) el "+w+".",C.c.aC(B.a(["@misc{pbdb_"+B.c6(r.toLowerCase(),v,"_")+"_"+u+",","  author = {{Paleobiology Database}},","  title = {{Marine fossil occurrences for "+B.asZ(r)+"}},","  howpublished = {Paleobiology Database API v1.2, CC BY 4.0},","  year = {"+B.cv(q.ci())+"},","  url = {https://paleobiodb.org},","  note = {"+s+" registros marinos con paleocoordenadas. Consultado v\xeda Nautila el "+w+".},","}"],y.s),"\n")))},
$S:82}
A.b89.prototype={
$1(d){var x=this.a
if(x.c!=null)x.Is(x.a.d).bs()},
$S:2}
A.b81.prototype={
$0(){return this.a.H6(-1)},
$S:0}
A.b82.prototype={
$0(){return this.a.H6(1)},
$S:0}
A.b83.prototype={
$0(){var x=this.a
return x.H6(-x.gQj())},
$S:0}
A.b84.prototype={
$0(){var x=this.a
return x.H6(x.gQj())},
$S:0}
A.b80.prototype={
$1(d){return this.a.Is(d).gbG()},
$S:z+4}
A.b87.prototype={
$2(a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=null,a3={}
a3.a=a3.b=null
x=this.a
w=x.a
w.toString
v=w.c
u=w.d
a3.b=u
a3.a=w.f
t=x.gQj()
s=C.b.bR(v.length/t)
r=this.b
q=a5.d
p=r.akh(new B.y(B.Q(1/0,a5.a,a5.b),B.Q(1/0,a5.c,q)))
o=this.c
n=p.b
m=A.c5D(a4,v,new B.y((p.a-o*(t-1))/t-6,(n-o*(s-1))/s-6),B.b7(w.e.a)===C.D)
w=new B.P(3,3,3,3)
l=m.c
k=w.gea()
w=l.b+(w.gcL()+w.gcO())
j=w+o
i=j*s-o-n
n=x.f
q=n==null?x.f=B.lr(Math.max(0,Math.min(i,r.b+(C.h.dt(C.c.d5(v,u),t)+0.5)*j-q/2)),!0,a2,a2):n
h=new A.b88(a3,x,new B.y(l.a+k,w),m)
x=i>0.5
w=x?a2:C.vf
n=y.p
l=B.a([],n)
for(k=B.ah(v),g=k.c,k=k.j("ea<1>"),f=0;f<v.length;f+=t){e=B.a([],n)
for(d=new B.ea(v,f,a2,k),d.js(v,f,a2,g),d=d.hN(0,t),a0=d.$ti,d=new B.b0(d,d.gI(0),a0.j("b0<aA.E>")),a0=a0.j("aA.E");d.p();){a1=d.d
e.push(h.$1(a1==null?a0.a(a1):a1))}l.push(B.au(e,C.r,C.f,C.i,o,a2))}w=B.a([B.dt(B.S(l,C.r,a2,C.f,C.i,o,C.k),C.q,q,C.a4,a2,r,w,a2,!1,C.a_)],n)
if(x)w.push(B.bh(a2,D.acB,r.b,a2,0,0,0,a2))
return B.aD(C.G,w,C.q,C.a3,a2)},
$S:122}
A.b88.prototype={
$1(d){var x=this,w=d.a,v=w==="hoy"?"Aqu\xed y ahora":"Hace "+A.Kj(d.y),u=x.a,t=u.b,s=x.d
return B.tX(B.bT(new A.b85(u,d,s),null,d.c+". "+v,44,x.b.Is(d),d===t,new A.b86(u,d),s.a.a[5]+3,C.fA,null),new B.aw(w,y.O),x.c)},
$S:z+49}
A.b86.prototype={
$0(){return this.a.a.$1(this.b)},
$S:0}
A.b85.prototype={
$2(d,e){var x=this.b
return new A.HP(x,this.c,x===this.a.b,e,null)},
$S:z+50}
A.b8W.prototype={
$1(d){var x=this
return x.a.bm(A.yY(x.b,C.c.ga6(x.c)).zI(d,x.d.a[2]))},
$S:127}
A.b8R.prototype={
$1(d){var x=d.a==="hoy"?"Aqu\xed y ahora":"Hace "+A.Kj(d.y)
return A.bTA(B.c6(x," ","\xa0"),this.a)>this.b},
$S:z+4}
A.b8S.prototype={
$1(d){return this.a.bm(A.yY(this.b,this.c).F5(d).ee(D.aoM))},
$S:127}
A.b8X.prototype={
$1(d){return J.rw(d,new A.b8Y(),y.i).bM(0,C.bk)},
$S:1213}
A.b8Y.prototype={
$1(d){return d.a.b},
$S:1214}
A.b8T.prototype={
$2(d,e){return new B.c8(d,e.b,y.fb)},
$S:z+51}
A.b8U.prototype={
$1(d){return d.b},
$S:1215}
A.b8V.prototype={
$2(d,e){var x,w=d.r
w.toString
x=e.r
x.toString
return w<=x?d:e},
$S:1216}
A.b3_.prototype={
$4(d,e,f,g){var x=null
return new B.a9(x,f,new B.ba(new B.cU(0,g),1,x,B.A(d,x,x,x,x,x,e,this.a.a?C.az:C.ae,x,x,C.u),x),x)},
$S:1217}
A.b3I.prototype={
$2(d,e){var x=null
return B.jP(new B.bd(new B.as(C.m.A(e?0.1:0),x,x,x,x,x,C.bF),C.Y,B.cx(new A.pW(D.Bq,C.m,this.a.d,x),x,x),x),48)},
$S:57}
A.aDq.prototype={
$5$alignment$alignmentPolicy$curve$duration(d,e,f,g,h){var x
d.bs()
x=d.e
if(x!=null)B.qG(x,0.5,C.ey,C.ba,C.t)},
$1(d){var x=null
return this.$5$alignment$alignmentPolicy$curve$duration(d,x,x,x,x)},
$2$alignmentPolicy(d,e){return this.$5$alignment$alignmentPolicy$curve$duration(d,null,e,null,null)},
$4$alignment$curve$duration(d,e,f,g){return this.$5$alignment$alignmentPolicy$curve$duration(d,e,null,f,g)},
$S:214}
A.aEF.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o
for(x=B.bb(this.a.a,0,y.dc),w=J.a2(x.a),x=x.b,v=new B.b2(w,x),u=this.c,t=d.a,s=this.b;v.p();){r=v.c
r=r>=0?new B.j(x+r,w.gC()):B.X(B.ay())
q=r.b
p=q.a
o=q.c
J.aj(t.save())
t.translate(p.a-o.a*s,p.b-o.b*s)
t.scale(s,s)
u[r.a].a0(d,C.j)
t.restore()}},
$S:40}
A.aEE.prototype={
$1(d){var x,w,v,u,t,s=this
d.a3(0.25)
x=s.a
$.n()
w=B.m()
v=s.b
u=s.c
t=s.d
w.skm(B.q9(v.a*u*t,v.b*u*t,C.ci))
d.dF(new B.i(0,0,0+x.a,0+x.b),w)
s.e.$1(d)
d.a.restore()},
$S:40}
A.aEG.prototype={
$3(d,e,f){var x,w
if(f<0.004)return
x=this.a.a
$.n()
w=B.m()
w.r=B.rP(0,0,0,f).gl()
w.Q=C.en
this.b.ho(d,e,x,w)},
$S:1218}
A.aHx.prototype={
$1(d){var x,w,v,u,t=this.a,s=t.y=!1,r=t.w.$0()
if(t.z||r==null||r.y==null)return
x=B.a([],y.x)
for(w=t.x,w=B.dg(w,w.r,B.K(w).c),v=w.$ti.c;w.p();){u=w.d
if(u==null)u=v.a(u)
if(u.y!=null?u.fy!=null:s){u=A.c16(u,r)
if(u!=null)x.push(u)}}if(!B.d5(x,t.a))t.sl(x)},
$S:2}
A.aHy.prototype={
$1(d){var x=d.b9(this.a),w=d.gE()
return B.eM(x,new B.i(0,0,0+w.a,0+w.b))},
$S:1219}
A.aHA.prototype={
$1(d){return this.a.ay=!1},
$S:2}
A.aHz.prototype={
$1(d){var x=this.a
if(x.f.length!==0)x.R()},
$S:2}
A.bk7.prototype={
$0(){var x=this.a,w=this.b
x.b=x.b*10+(w.glq()-48);++x.a;++w.b},
$S:0}
A.aUg.prototype={
$2(d,e){var x=this.a,w=x.d
return B.bo(null,null,null,new A.aoH(e,w,x.e,D.asi,new B.cT(B.a([e,w],y.A))),C.K)},
$S:46}
A.bnT.prototype={
$1(d){return B.H(this.a,this.b,d).r9()+0.05},
$S:1}
A.b5n.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.w)x.a.c.w.$1(!1)},
$S:2}
A.bu7.prototype={
$1(d){return d.a===this.a},
$S:z+52}
A.bu6.prototype={
$1(d){var x,w,v,u,t,s,r,q=null,p=y.p,o=B.a([],p)
for(x=J.a2(d),w=this.a,v=w.e,u=w.d,w=w.f,t=this.b;x.p();){s=x.gC()
r=s.a
C.c.H(o,B.a([new B.ba(new B.cU(r[2]*2-1,0),q,q,new A.ap1(s,u,v.h(0,r[0])),q),new B.a9(q,t,q,w.h(0,r[0]))],p))}return B.S(o,C.C,q,C.f,C.i,0,C.k)},
$S:z+53}
A.bpY.prototype={
$0(){return this.b.d.r.$1(this.a.c)},
$S:0}
A.bpX.prototype={
$2(d,e){var x=this,w=null,v=x.a,u=x.c
return new B.a9(v.a,w,B.S(B.a([B.A(x.b,w,w,w,w,w,u.zH(13).ee(D.aot),C.az,w,w,w),B.A(v.c.c,w,w,w,w,w,u.Oz(17,C.W).ee(D.E0),C.az,w,w,w),new A.agP(e,new A.pA(v.c,x.d,v.b,w),w)],y.p),C.r,w,C.f,C.J,2,C.b1h),w)},
$S:57}
A.bpZ.prototype={
$2(d,e){var x=this.a.d
return new A.HL(e,7+C.h.F(x*37,5),x*1.7,new B.cw(this.b,null),null)},
$S:z+54}
A.b0d.prototype={
$2(d,e){return this.a.wg(d,e)},
$S:21}
A.aWT.prototype={
$2(d,e){var x,w=e.ax
w.toString
x=d.ax
x.toString
return C.b.ba(w,x)},
$S:z+55}
A.aWU.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.b,h=i?16:k.c+16,g=i?260:420
i=k.d
x=B.cM(i)
x=x==null?j:x.ax
if(x==null)x=0
w=(e.b-h)*0.97/Math.max(x,2)
for(h=i.length,x=k.a,v=x.d.b,u=0;u<i.length;i.length===h||(0,B.p)(i),++u){t=i[u]
s=v.h(0,t.z)
s.toString
r=t.ax
r.toString
w=Math.min(w,g/A.asS(t,s,r).b)}h=B.a([],y.p)
s=y.T
i=B.a5(i,s)
i.push(D.n9)
i=B.bb(i,0,s)
s=J.a2(i.a)
i=i.b
r=new B.b2(s,i)
q=k.c
while(r.p()){p={}
o=r.c
o=o>=0?new B.j(i+o,s.gC()):B.X(B.ay())
p.a=null
t=p.a=o.b
n=v.h(0,t.z)
if(n!=null){m=t.ax
m.toString
m=A.asS(t,n,m)
l=Math.max(m.a*w,6)
m=Math.max(m.b*w,6)
p=t===D.n9?j:new A.aWS(p,x)
h.push(new A.anh(t,n,new B.y(l,m),q,o.a===0,p,j))}}i=k.e
if(i.length!==0)h.push(B.cA(C.aE,new B.bv(C.nd,B.A("Sin medida fiable, no se pueden comparar: "+C.c.aC(i,", ")+".",j,j,j,j,j,k.f.q0(13,C.m.A(0.85)),j,j,j,j),j),C.y,j,j,j,j,j,j,D.B6,j,j,j))
return B.S(h,C.C,j,C.f,C.i,0,C.k)},
$S:67}
A.aWS.prototype={
$0(){return this.b.f.$1(this.a.a)},
$S:0}
A.blY.prototype={
$1(d){var x=null,w=d?C.zV:x,v=this.a,u=v.r?x:D.xQ
v=v.f===0?10:6
return new B.bd(new B.as(w,x,u,x,x,x,C.A),C.Y,new B.Y(new B.P(0,v,0,v),this.b,x),x)},
$S:150}
A.blW.prototype={
$2(d,e){return this.a.$1(e)},
$S:54}
A.av7.prototype={
$2(d,e){var x,w,v,u,t,s=this,r=null,q=e.b,p=s.b,o=p?190:20,n=s.c,m=n.a,l=s.d
n=n.b
x=Math.min((q-o)/(m+l.a),114/Math.max(n,l.b))
w=l.a4(0,x)
m=Math.max(m*x,2)
l=s.a
v=l.a3n(new B.y(m,Math.max(n*x,2)))
u=B.A(s.e,r,r,r,r,r,s.f,r,r,r,r)
o=w.a
n=y.p
l=B.a([B.bh(0,s.r?new A.aec(w.a,r):new A.pA(D.n9,s.w,l.a3n(w),r),r,r,0,r,r,r),B.bh(0,new A.pA(l.c,s.x,v,r),r,r,o+16-(v.a-m)/2,r,r,r)],n)
if(p)l.push(B.bh(4,u,r,r,Math.min(o+m+28,q-s.y),r,r,r))
t=new B.a9(q,120,B.aD(C.G,l,C.y,C.a3,r),r)
return p?t:B.S(B.a([t,u],n),C.p,r,C.f,C.J,6,C.k)},
$S:221}
A.boz.prototype={
$0(){var x=this,w=x.a
w.e=x.b
w.f=x.c
w.r=x.d},
$S:0}
A.boA.prototype={
$1(d){this.a.afa(d.a)
return!0},
$S:92}
A.boB.prototype={
$1(d){this.a.afa(d.a)
return!0},
$S:140}
A.boC.prototype={
$2(d,e){var x,w,v=null,u=this.a,t=u.a
t.toString
u=u.r
x=u?C.q:C.y
w=this.b?C.hH:new B.a7(0,1/0,e.d,1/0)
return B.dt(new B.bv(w,t.i5(d,u),v),x,v,C.bm,v,v,v,v,!1,C.a_)},
$S:168}
A.boE.prototype={
$1(d){return d?C.ah:C.U},
$S:1220}
A.boD.prototype={
$1(d){var x,w,v,u=this.b,t=Math.min(24/(u?d.c-d.a:d.d-d.b),0.5),s=u?C.T:C.a6
u=u?C.ap:C.ac
x=B.a([0,t,1-t,1],y.n)
w=this.c
v=this.a
return new B.cB(s,u,C.o,B.a([w.$1(v.e),C.U,C.U,w.$1(v.f)],y.W),x,null).eG(d)},
$S:176}
A.aw4.prototype={
$1(d){var x,w,v=B.a([],y.p)
for(x=d.length,w=0;w<d.length;d.length===x||(0,B.p)(d),++w)v.push(new A.md(d[w],null))
return v},
$S:z+56}
A.aw3.prototype={
$0(){return this.b.y.$1(this.a.a)},
$S:0}
A.aw5.prototype={
$0(){return this.a.z.$1(D.jn)},
$S:0}
A.aw6.prototype={
$0(){return this.a.z.$1(D.jm)},
$S:0}
A.aw7.prototype={
$0(){return this.b.Q.$1(this.a.a)},
$S:0}
A.b5q.prototype={
$0(){var x=this.a
return x.P(new A.b5o(x))},
$S:0}
A.b5o.prototype={
$0(){var x=this.a
return x.d=!x.gV0()},
$S:0}
A.b5p.prototype={
$2(d,e){var x=null,w=this.a
return new B.ba(C.T,1,1,B.A("Con m\xe1s detalle",x,x,x,x,x,w.ov(14,e?C.l:w.a.ay,C.bd),x,x,x,x),x)},
$S:96}
A.b1A.prototype={
$1(d){return B.mj(0,4,this.a.a*d,12,C.dN)},
$S:1221}
A.bhl.prototype={
$2(d,e){var x=null,w=this.c,v=B.A(this.b,x,x,x,x,x,w.q0(15,D.fU),x,x,x,x)
w=w.zN(34,1.1)
return new B.bd(D.Tr,C.Y,new B.Y(C.td,B.S(B.a([v,new A.fI(this.a.c.b,w.b5d(e?C.eD:x,0.6),!1,!1,x)],y.p),C.p,x,C.f,C.i,0,C.k),x),x)},
$S:72}
A.bkg.prototype={
$1(d){var x=this.a
if(x.c!=null)x.a.c.r.$1(x.y)},
$S:2}
A.bke.prototype={
$1(d){this.a.afx()
return!1},
$S:92}
A.bkf.prototype={
$1(d){var x=this.a,w=this.b
return new B.cB(C.a6,C.ac,C.o,B.a([C.ah,C.E,C.E,x.a>0?C.ah:C.E],y.W),B.a([x.c/w,x.b/w,1-x.a/w,1],y.n),null).eG(d)},
$S:176}
A.btf.prototype={
$2(d,e){var x=null,w=this.a,v=A.Kc(w.b,w.c,e.b,w.d,w.a),u=w.a?v.a.a:x
return new B.a9(u,x,B.A(w.b,x,x,x,x,x,v.b,x,x,x,w.d),x)},
$S:178};(function aliases(){var x=A.a0E.prototype
x.awq=x.i
x=A.a0u.prototype
x.awd=x.i
x=A.a0v.prototype
x.awf=x.am
x.awe=x.i
x=A.a0w.prototype
x.awg=x.i
x=A.a0x.prototype
x.awi=x.am
x.awh=x.i
x=A.a0y.prototype
x.awj=x.i
x=A.a0A.prototype
x.awm=x.am
x.awl=x.i})();(function installTearOffs(){var x=a._static_1,w=a._instance_2u,v=a._instance_0u,u=a._instance_1u,t=a.installStaticTearOff
x(A,"cay","c5d",8)
w(A.U1.prototype,"gaz1","az2",1)
var s
v(s=A.U2.prototype,"gaz4","az5",0)
u(s,"gaz6","az7",13)
v(A.W1.prototype,"ghr","cW",0)
u(A.a4L.prototype,"gaEl","a6X",25)
x(A,"cbO","CD",57)
v(s=A.VQ.prototype,"gaan","aao",0)
v(s,"gR1","aEn",0)
v(s=A.MM.prototype,"gYV","DO",0)
v(s,"gbH","i",0)
v(s=A.Vp.prototype,"gaFz","a7k",0)
v(s,"gaOQ","abh",0)
v(s,"ghr","cW",0)
v(s,"gR4","aEK",0)
u(s,"gaEI","aEJ",8)
v(s,"gadh","aVt",0)
v(s,"gaEp","aEq",0)
u(s,"gaEu","aEv",16)
u(s,"gaEw","aEx",17)
u(s,"gaEC","aED",18)
u(s,"gaEE","aEF",19)
u(s,"gaEA","aEB",11)
u(s,"gaEy","aEz",21)
w(s,"gaEs","aEt",1)
v(A.MP.prototype,"gbH","i",0)
w(A.MO.prototype,"gaEM","aEN",23)
v(A.a06.prototype,"ghr","cW",0)
v(A.MN.prototype,"gbH","i",0)
x(A,"cbP","byj",58)
v(A.S9.prototype,"gbH","i",0)
v(s=A.Vr.prototype,"ghr","cW",0)
u(s,"gaP5","abm",29)
x(A,"cbT","ceW",5)
x(A,"cbQ","cb9",5)
x(A,"cbR","cdE",5)
x(A,"cbS","ceu",5)
v(s=A.Vs.prototype,"gR9","Ra",0)
v(s,"ghr","cW",0)
u(s,"gaVr","aVs",32)
v(s=A.MT.prototype,"gao1","bcK",0)
v(s,"gb40","X0",0)
v(s,"gbfe","bff",0)
u(s,"gNl","n8",35)
u(s,"gbfO","bfP",36)
v(s,"gbH","i",0)
v(s=A.Vv.prototype,"gaHz","a8y",0)
v(s,"ga78","a79",0)
v(s,"ga7L","aGv",0)
v(s,"gaVe","aVf",0)
v(s,"ga3H","azt",0)
u(s,"gTD","aU3",38)
u(s,"gaF7","aF8",10)
u(s,"gaFc","aFd",10)
w(s,"gaF5","aF6",1)
w(s,"gaLX","a9F",1)
v(s,"ga9B","aLJ",0)
u(s,"gabd","aOI",60)
v(s,"gaF2","aF3",0)
v(s=A.Vx.prototype,"ghr","cW",0)
w(s,"gaFe","aFf",1)
v(A.Ov.prototype,"gbH","i",0)
v(A.V4.prototype,"gaXo","aXp",0)
v(s=A.XT.prototype,"gaZU","afx",0)
v(s,"gV2","aZV",0)
v(A.a_T.prototype,"ghr","cW",0)
t(A,"cdP",0,null,["$19$background$backgroundColor$color$decoration$decorationColor$decorationStyle$decorationThickness$fontFeatures$fontSize$fontStyle$fontWeight$foreground$height$letterSpacing$locale$shadows$textBaseline$textStyle$wordSpacing","$0","$2$fontSize$height","$1$fontWeight","$1$height","$1$color","$2$color$fontSize","$2$color$fontSize","$2$fontSize$fontWeight","$3$color$fontSize$height","$4$color$fontSize$height$shadows","$4$color$fontSize$height$letterSpacing","$3$color$height$letterSpacing","$2$fontSize$letterSpacing","$1$shadows","$3$color$fontSize$letterSpacing","$3$color$fontWeight$letterSpacing","$1$fontSize","$1$fontStyle","$3$color$fontSize$height","$2$color$fontWeight","$2$color$letterSpacing","$3$fontSize$fontWeight$height","$2$color$height","$1$letterSpacing","$1$fontFeatures","$2$color$shadows","$2$color$fontWeight","$2$fontSize$fontStyle","$3$color$letterSpacing$shadows","$4$fontSize$height$letterSpacing$shadows","$2$decoration$decorationColor","$3$fontSize$height$letterSpacing","$3$color$fontStyle$fontWeight","$4$color$fontSize$height$shadows","$3$color$fontSize$fontStyle","$3$fontSize$height$shadows","$2$height$shadows","$5$color$fontSize$fontStyle$height$shadows","$4$color$fontSize$fontWeight$height","$2$fontSize$shadows","$3$fontSize$letterSpacing$shadows","$3$color$height$shadows","$5$color$fontSize$height$letterSpacing$shadows","$3$color$fontSize$shadows","$3$color$decoration$decorationColor","$2$color$height","$5$color$fontSize$fontWeight$height$letterSpacing","$1$textStyle","$18$background$backgroundColor$color$decoration$decorationColor$decorationStyle$decorationThickness$fontFeatures$fontSize$fontStyle$fontWeight$foreground$height$letterSpacing$locale$shadows$textBaseline$wordSpacing","$2$decoration$decorationThickness","$4$color$decoration$fontSize$shadows","$5$color$decoration$decorationColor$decorationThickness$fontSize","$3$color$fontSize$letterSpacing","$2$color$letterSpacing","$3$color$fontSize$letterSpacing","$4$fontSize$fontWeight$height$letterSpacing","$4$color$decoration$decorationColor$fontSize","$4$color$fontSize$fontStyle$height","$3$fontSize$fontStyle$height","$3$fontSize$fontWeight$letterSpacing","$4$color$fontSize$height$letterSpacing"],["ci",function(){var r=null
return A.ci(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.ci(r,r,r,r,r,r,r,r,d,r,r,r,e,r,r,r,r,r,r)},function(d){var r=null
return A.ci(r,r,r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.ci(r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,r,r,r,r)},function(d){var r=null
return A.ci(r,r,d,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.ci(r,r,d,r,r,r,r,r,e,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.ci(r,r,d,r,r,r,r,r,e,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.ci(r,r,r,r,r,r,r,r,d,r,e,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.ci(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.ci(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,g,r,r,r)},function(d,e,f,g){var r=null
return A.ci(r,r,d,r,r,r,r,r,e,r,r,r,f,g,r,r,r,r,r)},function(d,e,f){var r=null
return A.ci(r,r,d,r,r,r,r,r,r,r,r,r,e,f,r,r,r,r,r)},function(d,e){var r=null
return A.ci(r,r,r,r,r,r,r,r,d,r,r,r,r,e,r,r,r,r,r)},function(d){var r=null
return A.ci(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,r)},function(d,e,f){var r=null
return A.ci(r,r,d,r,r,r,r,r,e,r,r,r,r,f,r,r,r,r,r)},function(d,e,f){var r=null
return A.ci(r,r,d,r,r,r,r,r,r,r,e,r,r,f,r,r,r,r,r)},function(d){var r=null
return A.ci(r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.ci(r,r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.ci(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,r,r,r,r)},function(d,e){var r=null
return A.ci(r,r,d,r,r,r,r,r,r,r,e,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.ci(r,r,d,r,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r)},function(d,e,f){var r=null
return A.ci(r,r,r,r,r,r,r,r,d,r,e,r,f,r,r,r,r,r,r)},function(d,e){var r=null
return A.ci(r,r,d,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r,r)},function(d){var r=null
return A.ci(r,r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,r,r,r)},function(d){var r=null
return A.ci(r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.ci(r,r,d,r,r,r,r,r,r,r,r,r,r,r,r,e,r,r,r)},function(d,e){var r=null
return A.ci(r,r,d,r,r,r,r,r,r,r,e,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.ci(r,r,r,r,r,r,r,r,d,e,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.ci(r,r,d,r,r,r,r,r,r,r,r,r,r,e,r,f,r,r,r)},function(d,e,f,g){var r=null
return A.ci(r,r,r,r,r,r,r,r,d,r,r,r,e,f,r,g,r,r,r)},function(d,e){var r=null
return A.ci(r,r,r,d,e,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.ci(r,r,r,r,r,r,r,r,d,r,r,r,e,f,r,r,r,r,r)},function(d,e,f){var r=null
return A.ci(r,r,d,r,r,r,r,r,r,e,f,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.ci(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,g,r,r,r)},function(d,e,f){var r=null
return A.ci(r,r,d,r,r,r,r,r,e,f,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.ci(r,r,r,r,r,r,r,r,d,r,r,r,e,r,r,f,r,r,r)},function(d,e){var r=null
return A.ci(r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,e,r,r,r)},function(d,e,f,g,h){var r=null
return A.ci(r,r,d,r,r,r,r,r,e,f,r,r,g,r,r,h,r,r,r)},function(d,e,f,g){var r=null
return A.ci(r,r,d,r,r,r,r,r,e,r,f,r,g,r,r,r,r,r,r)},function(d,e){var r=null
return A.ci(r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,e,r,r,r)},function(d,e,f){var r=null
return A.ci(r,r,r,r,r,r,r,r,d,r,r,r,r,e,r,f,r,r,r)},function(d,e,f){var r=null
return A.ci(r,r,d,r,r,r,r,r,r,r,r,r,e,r,r,f,r,r,r)},function(d,e,f,g,h){var r=null
return A.ci(r,r,d,r,r,r,r,r,e,r,r,r,f,g,r,h,r,r,r)},function(d,e,f){var r=null
return A.ci(r,r,d,r,r,r,r,r,e,r,r,r,r,r,r,f,r,r,r)},function(d,e,f){var r=null
return A.ci(r,r,d,e,f,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.ci(r,r,d,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r,r)},function(d,e,f,g,h){var r=null
return A.ci(r,r,d,r,r,r,r,r,e,r,f,r,g,h,r,r,r,r,r)},function(d){var r=null
return A.ci(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,d,r)},function(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,a0,a1,a2){return A.ci(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,a0,a1,null,a2)},function(d,e){var r=null
return A.ci(r,r,r,d,r,r,e,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.ci(r,r,d,e,r,r,r,r,f,r,r,r,r,r,r,g,r,r,r)},function(d,e,f,g,h){var r=null
return A.ci(r,r,d,e,f,r,g,r,h,r,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.ci(r,r,d,r,r,r,r,r,e,r,r,r,r,f,r,r,r,r,r)},function(d,e){var r=null
return A.ci(r,r,d,r,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r)},function(d,e,f){var r=null
return A.ci(r,r,d,r,r,r,r,r,e,r,r,r,r,f,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.ci(r,r,r,r,r,r,r,r,d,r,e,r,f,g,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.ci(r,r,d,e,f,r,r,r,g,r,r,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.ci(r,r,d,r,r,r,r,r,e,f,r,r,g,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.ci(r,r,r,r,r,r,r,r,d,e,r,r,f,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.ci(r,r,r,r,r,r,r,r,d,r,e,r,r,f,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.ci(r,r,d,r,r,r,r,r,e,r,r,r,f,g,r,r,r,r,r)}],3,0)
t(A,"cdQ",0,null,["$19$background$backgroundColor$color$decoration$decorationColor$decorationStyle$decorationThickness$fontFeatures$fontSize$fontStyle$fontWeight$foreground$height$letterSpacing$locale$shadows$textBaseline$textStyle$wordSpacing","$0","$2$fontSize$height","$1$fontWeight","$1$height","$1$color","$2$color$fontSize","$2$color$fontSize","$2$fontSize$fontWeight","$3$color$fontSize$height","$4$color$fontSize$height$shadows","$4$color$fontSize$height$letterSpacing","$3$color$height$letterSpacing","$2$fontSize$letterSpacing","$1$shadows","$3$color$fontSize$letterSpacing","$3$color$fontWeight$letterSpacing","$1$fontSize","$1$fontStyle","$3$color$fontSize$height","$2$color$fontWeight","$2$color$letterSpacing","$3$fontSize$fontWeight$height","$2$color$height","$1$letterSpacing","$1$fontFeatures","$2$color$shadows","$2$color$fontWeight","$2$fontSize$fontStyle","$3$color$letterSpacing$shadows","$4$fontSize$height$letterSpacing$shadows","$2$decoration$decorationColor","$3$fontSize$height$letterSpacing","$3$color$fontStyle$fontWeight","$4$color$fontSize$height$shadows","$3$color$fontSize$fontStyle","$3$fontSize$height$shadows","$2$height$shadows","$5$color$fontSize$fontStyle$height$shadows","$4$color$fontSize$fontWeight$height","$2$fontSize$shadows","$3$fontSize$letterSpacing$shadows","$3$color$height$shadows","$5$color$fontSize$height$letterSpacing$shadows","$3$color$fontSize$shadows","$3$color$decoration$decorationColor","$2$color$height","$5$color$fontSize$fontWeight$height$letterSpacing","$1$textStyle","$18$background$backgroundColor$color$decoration$decorationColor$decorationStyle$decorationThickness$fontFeatures$fontSize$fontStyle$fontWeight$foreground$height$letterSpacing$locale$shadows$textBaseline$wordSpacing","$2$decoration$decorationThickness","$4$color$decoration$fontSize$shadows","$5$color$decoration$decorationColor$decorationThickness$fontSize","$3$color$fontSize$letterSpacing","$2$color$letterSpacing","$3$color$fontSize$letterSpacing","$4$fontSize$fontWeight$height$letterSpacing","$4$color$decoration$decorationColor$fontSize","$4$color$fontSize$fontStyle$height","$3$fontSize$fontStyle$height","$3$fontSize$fontWeight$letterSpacing","$4$color$fontSize$height$letterSpacing"],["ck",function(){var r=null
return A.ck(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.ck(r,r,r,r,r,r,r,r,d,r,r,r,e,r,r,r,r,r,r)},function(d){var r=null
return A.ck(r,r,r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.ck(r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,r,r,r,r)},function(d){var r=null
return A.ck(r,r,d,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.ck(r,r,d,r,r,r,r,r,e,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.ck(r,r,d,r,r,r,r,r,e,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.ck(r,r,r,r,r,r,r,r,d,r,e,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.ck(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.ck(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,g,r,r,r)},function(d,e,f,g){var r=null
return A.ck(r,r,d,r,r,r,r,r,e,r,r,r,f,g,r,r,r,r,r)},function(d,e,f){var r=null
return A.ck(r,r,d,r,r,r,r,r,r,r,r,r,e,f,r,r,r,r,r)},function(d,e){var r=null
return A.ck(r,r,r,r,r,r,r,r,d,r,r,r,r,e,r,r,r,r,r)},function(d){var r=null
return A.ck(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,r)},function(d,e,f){var r=null
return A.ck(r,r,d,r,r,r,r,r,e,r,r,r,r,f,r,r,r,r,r)},function(d,e,f){var r=null
return A.ck(r,r,d,r,r,r,r,r,r,r,e,r,r,f,r,r,r,r,r)},function(d){var r=null
return A.ck(r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.ck(r,r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.ck(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,r,r,r,r)},function(d,e){var r=null
return A.ck(r,r,d,r,r,r,r,r,r,r,e,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.ck(r,r,d,r,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r)},function(d,e,f){var r=null
return A.ck(r,r,r,r,r,r,r,r,d,r,e,r,f,r,r,r,r,r,r)},function(d,e){var r=null
return A.ck(r,r,d,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r,r)},function(d){var r=null
return A.ck(r,r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,r,r,r)},function(d){var r=null
return A.ck(r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.ck(r,r,d,r,r,r,r,r,r,r,r,r,r,r,r,e,r,r,r)},function(d,e){var r=null
return A.ck(r,r,d,r,r,r,r,r,r,r,e,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.ck(r,r,r,r,r,r,r,r,d,e,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.ck(r,r,d,r,r,r,r,r,r,r,r,r,r,e,r,f,r,r,r)},function(d,e,f,g){var r=null
return A.ck(r,r,r,r,r,r,r,r,d,r,r,r,e,f,r,g,r,r,r)},function(d,e){var r=null
return A.ck(r,r,r,d,e,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.ck(r,r,r,r,r,r,r,r,d,r,r,r,e,f,r,r,r,r,r)},function(d,e,f){var r=null
return A.ck(r,r,d,r,r,r,r,r,r,e,f,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.ck(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,g,r,r,r)},function(d,e,f){var r=null
return A.ck(r,r,d,r,r,r,r,r,e,f,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.ck(r,r,r,r,r,r,r,r,d,r,r,r,e,r,r,f,r,r,r)},function(d,e){var r=null
return A.ck(r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,e,r,r,r)},function(d,e,f,g,h){var r=null
return A.ck(r,r,d,r,r,r,r,r,e,f,r,r,g,r,r,h,r,r,r)},function(d,e,f,g){var r=null
return A.ck(r,r,d,r,r,r,r,r,e,r,f,r,g,r,r,r,r,r,r)},function(d,e){var r=null
return A.ck(r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,e,r,r,r)},function(d,e,f){var r=null
return A.ck(r,r,r,r,r,r,r,r,d,r,r,r,r,e,r,f,r,r,r)},function(d,e,f){var r=null
return A.ck(r,r,d,r,r,r,r,r,r,r,r,r,e,r,r,f,r,r,r)},function(d,e,f,g,h){var r=null
return A.ck(r,r,d,r,r,r,r,r,e,r,r,r,f,g,r,h,r,r,r)},function(d,e,f){var r=null
return A.ck(r,r,d,r,r,r,r,r,e,r,r,r,r,r,r,f,r,r,r)},function(d,e,f){var r=null
return A.ck(r,r,d,e,f,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.ck(r,r,d,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r,r)},function(d,e,f,g,h){var r=null
return A.ck(r,r,d,r,r,r,r,r,e,r,f,r,g,h,r,r,r,r,r)},function(d){var r=null
return A.ck(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,d,r)},function(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,a0,a1,a2){return A.ck(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,a0,a1,null,a2)},function(d,e){var r=null
return A.ck(r,r,r,d,r,r,e,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.ck(r,r,d,e,r,r,r,r,f,r,r,r,r,r,r,g,r,r,r)},function(d,e,f,g,h){var r=null
return A.ck(r,r,d,e,f,r,g,r,h,r,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.ck(r,r,d,r,r,r,r,r,e,r,r,r,r,f,r,r,r,r,r)},function(d,e){var r=null
return A.ck(r,r,d,r,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r)},function(d,e,f){var r=null
return A.ck(r,r,d,r,r,r,r,r,e,r,r,r,r,f,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.ck(r,r,r,r,r,r,r,r,d,r,e,r,f,g,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.ck(r,r,d,e,f,r,r,r,g,r,r,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.ck(r,r,d,r,r,r,r,r,e,f,r,r,g,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.ck(r,r,r,r,r,r,r,r,d,e,r,r,f,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.ck(r,r,r,r,r,r,r,r,d,r,e,r,r,f,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.ck(r,r,d,r,r,r,r,r,e,r,r,r,f,g,r,r,r,r,r)}],3,0)
t(A,"cdR",0,null,["$19$background$backgroundColor$color$decoration$decorationColor$decorationStyle$decorationThickness$fontFeatures$fontSize$fontStyle$fontWeight$foreground$height$letterSpacing$locale$shadows$textBaseline$textStyle$wordSpacing","$0","$2$fontSize$height","$1$fontWeight","$1$height","$1$color","$2$color$fontSize","$2$color$fontSize","$2$fontSize$fontWeight","$3$color$fontSize$height","$4$color$fontSize$height$shadows","$4$color$fontSize$height$letterSpacing","$3$color$height$letterSpacing","$2$fontSize$letterSpacing","$1$shadows","$3$color$fontSize$letterSpacing","$3$color$fontWeight$letterSpacing","$1$fontSize","$1$fontStyle","$3$color$fontSize$height","$2$color$fontWeight","$2$color$letterSpacing","$3$fontSize$fontWeight$height","$2$color$height","$1$letterSpacing","$1$fontFeatures","$2$color$shadows","$2$color$fontWeight","$2$fontSize$fontStyle","$3$color$letterSpacing$shadows","$4$fontSize$height$letterSpacing$shadows","$2$decoration$decorationColor","$3$fontSize$height$letterSpacing","$3$color$fontStyle$fontWeight","$4$color$fontSize$height$shadows","$3$color$fontSize$fontStyle","$3$fontSize$height$shadows","$2$height$shadows","$5$color$fontSize$fontStyle$height$shadows","$4$color$fontSize$fontWeight$height","$2$fontSize$shadows","$3$fontSize$letterSpacing$shadows","$3$color$height$shadows","$5$color$fontSize$height$letterSpacing$shadows","$3$color$fontSize$shadows","$3$color$decoration$decorationColor","$2$color$height","$5$color$fontSize$fontWeight$height$letterSpacing","$1$textStyle","$18$background$backgroundColor$color$decoration$decorationColor$decorationStyle$decorationThickness$fontFeatures$fontSize$fontStyle$fontWeight$foreground$height$letterSpacing$locale$shadows$textBaseline$wordSpacing","$2$decoration$decorationThickness","$4$color$decoration$fontSize$shadows","$5$color$decoration$decorationColor$decorationThickness$fontSize","$3$color$fontSize$letterSpacing","$2$color$letterSpacing","$3$color$fontSize$letterSpacing","$4$fontSize$fontWeight$height$letterSpacing","$4$color$decoration$decorationColor$fontSize","$4$color$fontSize$fontStyle$height","$3$fontSize$fontStyle$height","$3$fontSize$fontWeight$letterSpacing","$4$color$fontSize$height$letterSpacing"],["cl",function(){var r=null
return A.cl(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cl(r,r,r,r,r,r,r,r,d,r,r,r,e,r,r,r,r,r,r)},function(d){var r=null
return A.cl(r,r,r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.cl(r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,r,r,r,r)},function(d){var r=null
return A.cl(r,r,d,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cl(r,r,d,r,r,r,r,r,e,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cl(r,r,d,r,r,r,r,r,e,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cl(r,r,r,r,r,r,r,r,d,r,e,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cl(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cl(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,g,r,r,r)},function(d,e,f,g){var r=null
return A.cl(r,r,d,r,r,r,r,r,e,r,r,r,f,g,r,r,r,r,r)},function(d,e,f){var r=null
return A.cl(r,r,d,r,r,r,r,r,r,r,r,r,e,f,r,r,r,r,r)},function(d,e){var r=null
return A.cl(r,r,r,r,r,r,r,r,d,r,r,r,r,e,r,r,r,r,r)},function(d){var r=null
return A.cl(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,r)},function(d,e,f){var r=null
return A.cl(r,r,d,r,r,r,r,r,e,r,r,r,r,f,r,r,r,r,r)},function(d,e,f){var r=null
return A.cl(r,r,d,r,r,r,r,r,r,r,e,r,r,f,r,r,r,r,r)},function(d){var r=null
return A.cl(r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.cl(r,r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cl(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,r,r,r,r)},function(d,e){var r=null
return A.cl(r,r,d,r,r,r,r,r,r,r,e,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cl(r,r,d,r,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r)},function(d,e,f){var r=null
return A.cl(r,r,r,r,r,r,r,r,d,r,e,r,f,r,r,r,r,r,r)},function(d,e){var r=null
return A.cl(r,r,d,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r,r)},function(d){var r=null
return A.cl(r,r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,r,r,r)},function(d){var r=null
return A.cl(r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cl(r,r,d,r,r,r,r,r,r,r,r,r,r,r,r,e,r,r,r)},function(d,e){var r=null
return A.cl(r,r,d,r,r,r,r,r,r,r,e,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cl(r,r,r,r,r,r,r,r,d,e,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cl(r,r,d,r,r,r,r,r,r,r,r,r,r,e,r,f,r,r,r)},function(d,e,f,g){var r=null
return A.cl(r,r,r,r,r,r,r,r,d,r,r,r,e,f,r,g,r,r,r)},function(d,e){var r=null
return A.cl(r,r,r,d,e,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cl(r,r,r,r,r,r,r,r,d,r,r,r,e,f,r,r,r,r,r)},function(d,e,f){var r=null
return A.cl(r,r,d,r,r,r,r,r,r,e,f,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cl(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,g,r,r,r)},function(d,e,f){var r=null
return A.cl(r,r,d,r,r,r,r,r,e,f,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cl(r,r,r,r,r,r,r,r,d,r,r,r,e,r,r,f,r,r,r)},function(d,e){var r=null
return A.cl(r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,e,r,r,r)},function(d,e,f,g,h){var r=null
return A.cl(r,r,d,r,r,r,r,r,e,f,r,r,g,r,r,h,r,r,r)},function(d,e,f,g){var r=null
return A.cl(r,r,d,r,r,r,r,r,e,r,f,r,g,r,r,r,r,r,r)},function(d,e){var r=null
return A.cl(r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,e,r,r,r)},function(d,e,f){var r=null
return A.cl(r,r,r,r,r,r,r,r,d,r,r,r,r,e,r,f,r,r,r)},function(d,e,f){var r=null
return A.cl(r,r,d,r,r,r,r,r,r,r,r,r,e,r,r,f,r,r,r)},function(d,e,f,g,h){var r=null
return A.cl(r,r,d,r,r,r,r,r,e,r,r,r,f,g,r,h,r,r,r)},function(d,e,f){var r=null
return A.cl(r,r,d,r,r,r,r,r,e,r,r,r,r,r,r,f,r,r,r)},function(d,e,f){var r=null
return A.cl(r,r,d,e,f,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cl(r,r,d,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r,r)},function(d,e,f,g,h){var r=null
return A.cl(r,r,d,r,r,r,r,r,e,r,f,r,g,h,r,r,r,r,r)},function(d){var r=null
return A.cl(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,d,r)},function(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,a0,a1,a2){return A.cl(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,a0,a1,null,a2)},function(d,e){var r=null
return A.cl(r,r,r,d,r,r,e,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cl(r,r,d,e,r,r,r,r,f,r,r,r,r,r,r,g,r,r,r)},function(d,e,f,g,h){var r=null
return A.cl(r,r,d,e,f,r,g,r,h,r,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cl(r,r,d,r,r,r,r,r,e,r,r,r,r,f,r,r,r,r,r)},function(d,e){var r=null
return A.cl(r,r,d,r,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r)},function(d,e,f){var r=null
return A.cl(r,r,d,r,r,r,r,r,e,r,r,r,r,f,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cl(r,r,r,r,r,r,r,r,d,r,e,r,f,g,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cl(r,r,d,e,f,r,r,r,g,r,r,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cl(r,r,d,r,r,r,r,r,e,f,r,r,g,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cl(r,r,r,r,r,r,r,r,d,e,r,r,f,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cl(r,r,r,r,r,r,r,r,d,r,e,r,r,f,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cl(r,r,d,r,r,r,r,r,e,r,r,r,f,g,r,r,r,r,r)}],3,0)
t(A,"cdS",0,null,["$19$background$backgroundColor$color$decoration$decorationColor$decorationStyle$decorationThickness$fontFeatures$fontSize$fontStyle$fontWeight$foreground$height$letterSpacing$locale$shadows$textBaseline$textStyle$wordSpacing","$0","$2$fontSize$height","$1$fontWeight","$1$height","$1$color","$2$color$fontSize","$2$color$fontSize","$2$fontSize$fontWeight","$3$color$fontSize$height","$4$color$fontSize$height$shadows","$4$color$fontSize$height$letterSpacing","$3$color$height$letterSpacing","$2$fontSize$letterSpacing","$1$shadows","$3$color$fontSize$letterSpacing","$3$color$fontWeight$letterSpacing","$1$fontSize","$1$fontStyle","$3$color$fontSize$height","$2$color$fontWeight","$2$color$letterSpacing","$3$fontSize$fontWeight$height","$2$color$height","$1$letterSpacing","$1$fontFeatures","$2$color$shadows","$2$color$fontWeight","$2$fontSize$fontStyle","$3$color$letterSpacing$shadows","$4$fontSize$height$letterSpacing$shadows","$2$decoration$decorationColor","$3$fontSize$height$letterSpacing","$3$color$fontStyle$fontWeight","$4$color$fontSize$height$shadows","$3$color$fontSize$fontStyle","$3$fontSize$height$shadows","$2$height$shadows","$5$color$fontSize$fontStyle$height$shadows","$4$color$fontSize$fontWeight$height","$2$fontSize$shadows","$3$fontSize$letterSpacing$shadows","$3$color$height$shadows","$5$color$fontSize$height$letterSpacing$shadows","$3$color$fontSize$shadows","$3$color$decoration$decorationColor","$2$color$height","$5$color$fontSize$fontWeight$height$letterSpacing","$1$textStyle","$18$background$backgroundColor$color$decoration$decorationColor$decorationStyle$decorationThickness$fontFeatures$fontSize$fontStyle$fontWeight$foreground$height$letterSpacing$locale$shadows$textBaseline$wordSpacing","$2$decoration$decorationThickness","$4$color$decoration$fontSize$shadows","$5$color$decoration$decorationColor$decorationThickness$fontSize","$3$color$fontSize$letterSpacing","$2$color$letterSpacing","$3$color$fontSize$letterSpacing","$4$fontSize$fontWeight$height$letterSpacing","$4$color$decoration$decorationColor$fontSize","$4$color$fontSize$fontStyle$height","$3$fontSize$fontStyle$height","$3$fontSize$fontWeight$letterSpacing","$4$color$fontSize$height$letterSpacing"],["cm",function(){var r=null
return A.cm(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cm(r,r,r,r,r,r,r,r,d,r,r,r,e,r,r,r,r,r,r)},function(d){var r=null
return A.cm(r,r,r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.cm(r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,r,r,r,r)},function(d){var r=null
return A.cm(r,r,d,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cm(r,r,d,r,r,r,r,r,e,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cm(r,r,d,r,r,r,r,r,e,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cm(r,r,r,r,r,r,r,r,d,r,e,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cm(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cm(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,g,r,r,r)},function(d,e,f,g){var r=null
return A.cm(r,r,d,r,r,r,r,r,e,r,r,r,f,g,r,r,r,r,r)},function(d,e,f){var r=null
return A.cm(r,r,d,r,r,r,r,r,r,r,r,r,e,f,r,r,r,r,r)},function(d,e){var r=null
return A.cm(r,r,r,r,r,r,r,r,d,r,r,r,r,e,r,r,r,r,r)},function(d){var r=null
return A.cm(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,r)},function(d,e,f){var r=null
return A.cm(r,r,d,r,r,r,r,r,e,r,r,r,r,f,r,r,r,r,r)},function(d,e,f){var r=null
return A.cm(r,r,d,r,r,r,r,r,r,r,e,r,r,f,r,r,r,r,r)},function(d){var r=null
return A.cm(r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.cm(r,r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cm(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,r,r,r,r)},function(d,e){var r=null
return A.cm(r,r,d,r,r,r,r,r,r,r,e,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cm(r,r,d,r,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r)},function(d,e,f){var r=null
return A.cm(r,r,r,r,r,r,r,r,d,r,e,r,f,r,r,r,r,r,r)},function(d,e){var r=null
return A.cm(r,r,d,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r,r)},function(d){var r=null
return A.cm(r,r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,r,r,r)},function(d){var r=null
return A.cm(r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cm(r,r,d,r,r,r,r,r,r,r,r,r,r,r,r,e,r,r,r)},function(d,e){var r=null
return A.cm(r,r,d,r,r,r,r,r,r,r,e,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cm(r,r,r,r,r,r,r,r,d,e,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cm(r,r,d,r,r,r,r,r,r,r,r,r,r,e,r,f,r,r,r)},function(d,e,f,g){var r=null
return A.cm(r,r,r,r,r,r,r,r,d,r,r,r,e,f,r,g,r,r,r)},function(d,e){var r=null
return A.cm(r,r,r,d,e,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cm(r,r,r,r,r,r,r,r,d,r,r,r,e,f,r,r,r,r,r)},function(d,e,f){var r=null
return A.cm(r,r,d,r,r,r,r,r,r,e,f,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cm(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,g,r,r,r)},function(d,e,f){var r=null
return A.cm(r,r,d,r,r,r,r,r,e,f,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cm(r,r,r,r,r,r,r,r,d,r,r,r,e,r,r,f,r,r,r)},function(d,e){var r=null
return A.cm(r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,e,r,r,r)},function(d,e,f,g,h){var r=null
return A.cm(r,r,d,r,r,r,r,r,e,f,r,r,g,r,r,h,r,r,r)},function(d,e,f,g){var r=null
return A.cm(r,r,d,r,r,r,r,r,e,r,f,r,g,r,r,r,r,r,r)},function(d,e){var r=null
return A.cm(r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,e,r,r,r)},function(d,e,f){var r=null
return A.cm(r,r,r,r,r,r,r,r,d,r,r,r,r,e,r,f,r,r,r)},function(d,e,f){var r=null
return A.cm(r,r,d,r,r,r,r,r,r,r,r,r,e,r,r,f,r,r,r)},function(d,e,f,g,h){var r=null
return A.cm(r,r,d,r,r,r,r,r,e,r,r,r,f,g,r,h,r,r,r)},function(d,e,f){var r=null
return A.cm(r,r,d,r,r,r,r,r,e,r,r,r,r,r,r,f,r,r,r)},function(d,e,f){var r=null
return A.cm(r,r,d,e,f,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cm(r,r,d,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r,r)},function(d,e,f,g,h){var r=null
return A.cm(r,r,d,r,r,r,r,r,e,r,f,r,g,h,r,r,r,r,r)},function(d){var r=null
return A.cm(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,d,r)},function(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,a0,a1,a2){return A.cm(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,a0,a1,null,a2)},function(d,e){var r=null
return A.cm(r,r,r,d,r,r,e,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cm(r,r,d,e,r,r,r,r,f,r,r,r,r,r,r,g,r,r,r)},function(d,e,f,g,h){var r=null
return A.cm(r,r,d,e,f,r,g,r,h,r,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cm(r,r,d,r,r,r,r,r,e,r,r,r,r,f,r,r,r,r,r)},function(d,e){var r=null
return A.cm(r,r,d,r,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r)},function(d,e,f){var r=null
return A.cm(r,r,d,r,r,r,r,r,e,r,r,r,r,f,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cm(r,r,r,r,r,r,r,r,d,r,e,r,f,g,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cm(r,r,d,e,f,r,r,r,g,r,r,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cm(r,r,d,r,r,r,r,r,e,f,r,r,g,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cm(r,r,r,r,r,r,r,r,d,e,r,r,f,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cm(r,r,r,r,r,r,r,r,d,r,e,r,r,f,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cm(r,r,d,r,r,r,r,r,e,r,r,r,f,g,r,r,r,r,r)}],3,0)
t(A,"cdT",0,null,["$19$background$backgroundColor$color$decoration$decorationColor$decorationStyle$decorationThickness$fontFeatures$fontSize$fontStyle$fontWeight$foreground$height$letterSpacing$locale$shadows$textBaseline$textStyle$wordSpacing","$0","$2$fontSize$height","$1$fontWeight","$1$height","$1$color","$2$color$fontSize","$2$color$fontSize","$2$fontSize$fontWeight","$3$color$fontSize$height","$4$color$fontSize$height$shadows","$4$color$fontSize$height$letterSpacing","$3$color$height$letterSpacing","$2$fontSize$letterSpacing","$1$shadows","$3$color$fontSize$letterSpacing","$3$color$fontWeight$letterSpacing","$1$fontSize","$1$fontStyle","$3$color$fontSize$height","$2$color$fontWeight","$2$color$letterSpacing","$3$fontSize$fontWeight$height","$2$color$height","$1$letterSpacing","$1$fontFeatures","$2$color$shadows","$2$color$fontWeight","$2$fontSize$fontStyle","$3$color$letterSpacing$shadows","$4$fontSize$height$letterSpacing$shadows","$2$decoration$decorationColor","$3$fontSize$height$letterSpacing","$3$color$fontStyle$fontWeight","$4$color$fontSize$height$shadows","$3$color$fontSize$fontStyle","$3$fontSize$height$shadows","$2$height$shadows","$5$color$fontSize$fontStyle$height$shadows","$4$color$fontSize$fontWeight$height","$2$fontSize$shadows","$3$fontSize$letterSpacing$shadows","$3$color$height$shadows","$5$color$fontSize$height$letterSpacing$shadows","$3$color$fontSize$shadows","$3$color$decoration$decorationColor","$2$color$height","$5$color$fontSize$fontWeight$height$letterSpacing","$1$textStyle","$18$background$backgroundColor$color$decoration$decorationColor$decorationStyle$decorationThickness$fontFeatures$fontSize$fontStyle$fontWeight$foreground$height$letterSpacing$locale$shadows$textBaseline$wordSpacing","$2$decoration$decorationThickness","$4$color$decoration$fontSize$shadows","$5$color$decoration$decorationColor$decorationThickness$fontSize","$3$color$fontSize$letterSpacing","$2$color$letterSpacing","$3$color$fontSize$letterSpacing","$4$fontSize$fontWeight$height$letterSpacing","$4$color$decoration$decorationColor$fontSize","$4$color$fontSize$fontStyle$height","$3$fontSize$fontStyle$height","$3$fontSize$fontWeight$letterSpacing","$4$color$fontSize$height$letterSpacing"],["co",function(){var r=null
return A.co(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.co(r,r,r,r,r,r,r,r,d,r,r,r,e,r,r,r,r,r,r)},function(d){var r=null
return A.co(r,r,r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.co(r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,r,r,r,r)},function(d){var r=null
return A.co(r,r,d,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.co(r,r,d,r,r,r,r,r,e,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.co(r,r,d,r,r,r,r,r,e,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.co(r,r,r,r,r,r,r,r,d,r,e,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.co(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.co(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,g,r,r,r)},function(d,e,f,g){var r=null
return A.co(r,r,d,r,r,r,r,r,e,r,r,r,f,g,r,r,r,r,r)},function(d,e,f){var r=null
return A.co(r,r,d,r,r,r,r,r,r,r,r,r,e,f,r,r,r,r,r)},function(d,e){var r=null
return A.co(r,r,r,r,r,r,r,r,d,r,r,r,r,e,r,r,r,r,r)},function(d){var r=null
return A.co(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,r)},function(d,e,f){var r=null
return A.co(r,r,d,r,r,r,r,r,e,r,r,r,r,f,r,r,r,r,r)},function(d,e,f){var r=null
return A.co(r,r,d,r,r,r,r,r,r,r,e,r,r,f,r,r,r,r,r)},function(d){var r=null
return A.co(r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.co(r,r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.co(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,r,r,r,r)},function(d,e){var r=null
return A.co(r,r,d,r,r,r,r,r,r,r,e,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.co(r,r,d,r,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r)},function(d,e,f){var r=null
return A.co(r,r,r,r,r,r,r,r,d,r,e,r,f,r,r,r,r,r,r)},function(d,e){var r=null
return A.co(r,r,d,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r,r)},function(d){var r=null
return A.co(r,r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,r,r,r)},function(d){var r=null
return A.co(r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.co(r,r,d,r,r,r,r,r,r,r,r,r,r,r,r,e,r,r,r)},function(d,e){var r=null
return A.co(r,r,d,r,r,r,r,r,r,r,e,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.co(r,r,r,r,r,r,r,r,d,e,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.co(r,r,d,r,r,r,r,r,r,r,r,r,r,e,r,f,r,r,r)},function(d,e,f,g){var r=null
return A.co(r,r,r,r,r,r,r,r,d,r,r,r,e,f,r,g,r,r,r)},function(d,e){var r=null
return A.co(r,r,r,d,e,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.co(r,r,r,r,r,r,r,r,d,r,r,r,e,f,r,r,r,r,r)},function(d,e,f){var r=null
return A.co(r,r,d,r,r,r,r,r,r,e,f,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.co(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,g,r,r,r)},function(d,e,f){var r=null
return A.co(r,r,d,r,r,r,r,r,e,f,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.co(r,r,r,r,r,r,r,r,d,r,r,r,e,r,r,f,r,r,r)},function(d,e){var r=null
return A.co(r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,e,r,r,r)},function(d,e,f,g,h){var r=null
return A.co(r,r,d,r,r,r,r,r,e,f,r,r,g,r,r,h,r,r,r)},function(d,e,f,g){var r=null
return A.co(r,r,d,r,r,r,r,r,e,r,f,r,g,r,r,r,r,r,r)},function(d,e){var r=null
return A.co(r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,e,r,r,r)},function(d,e,f){var r=null
return A.co(r,r,r,r,r,r,r,r,d,r,r,r,r,e,r,f,r,r,r)},function(d,e,f){var r=null
return A.co(r,r,d,r,r,r,r,r,r,r,r,r,e,r,r,f,r,r,r)},function(d,e,f,g,h){var r=null
return A.co(r,r,d,r,r,r,r,r,e,r,r,r,f,g,r,h,r,r,r)},function(d,e,f){var r=null
return A.co(r,r,d,r,r,r,r,r,e,r,r,r,r,r,r,f,r,r,r)},function(d,e,f){var r=null
return A.co(r,r,d,e,f,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.co(r,r,d,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r,r)},function(d,e,f,g,h){var r=null
return A.co(r,r,d,r,r,r,r,r,e,r,f,r,g,h,r,r,r,r,r)},function(d){var r=null
return A.co(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,d,r)},function(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,a0,a1,a2){return A.co(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,a0,a1,null,a2)},function(d,e){var r=null
return A.co(r,r,r,d,r,r,e,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.co(r,r,d,e,r,r,r,r,f,r,r,r,r,r,r,g,r,r,r)},function(d,e,f,g,h){var r=null
return A.co(r,r,d,e,f,r,g,r,h,r,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.co(r,r,d,r,r,r,r,r,e,r,r,r,r,f,r,r,r,r,r)},function(d,e){var r=null
return A.co(r,r,d,r,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r)},function(d,e,f){var r=null
return A.co(r,r,d,r,r,r,r,r,e,r,r,r,r,f,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.co(r,r,r,r,r,r,r,r,d,r,e,r,f,g,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.co(r,r,d,e,f,r,r,r,g,r,r,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.co(r,r,d,r,r,r,r,r,e,f,r,r,g,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.co(r,r,r,r,r,r,r,r,d,e,r,r,f,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.co(r,r,r,r,r,r,r,r,d,r,e,r,r,f,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.co(r,r,d,r,r,r,r,r,e,r,r,r,f,g,r,r,r,r,r)}],3,0)})();(function inheritance(){var x=a.mixinHard,w=a.mixin,v=a.inherit,u=a.inheritMany
v(A.ab7,B.DU)
v(A.arT,B.cY)
v(A.arU,A.arT)
v(A.arV,A.arU)
v(A.amD,A.arV)
u(B.a0,[A.Np,A.tq,A.oX,A.hD,A.N8,A.aOd,A.tW,A.a4R,A.yU,A.fL,A.eW,A.a7U,A.DA,A.a4M,A.a4L,A.t_,A.vr,A.aBE,A.pY,A.pf,A.o8,A.Er,A.xy,A.vs,A.aZK,A.aOe,A.Yu,A.b8P,A.aED,A.bk6,A.bu4])
u(B.W,[A.pA,A.KA,A.KB,A.W0,A.Eq,A.MK,A.zb,A.ML,A.a05,A.yZ,A.MQ,A.MU,A.MW,A.V3,A.wW,A.V5,A.XR,A.fI])
u(B.a1,[A.U_,A.U1,A.U2,A.ars,A.afS,A.afR,A.a0E,A.a0u,A.asz,A.a0w,A.a0x,A.Vv,A.a0A,A.V4,A.aos,A.afj,A.XT,A.asx])
u(B.rN,[A.b0f,A.bwg,A.b0l,A.bq_,A.bb0,A.baY,A.aw8,A.awa,A.aBD,A.b6O,A.aXd,A.aBM,A.b9l,A.b6X,A.b6U,A.b6Y,A.b6T,A.b6V,A.aBF,A.aBW,A.aBT,A.aBU,A.aBV,A.aOf,A.aCi,A.b78,A.b7r,A.b7n,A.b7F,A.b7c,A.b7p,A.b7t,A.b7u,A.b7E,A.b79,A.b7o,A.b7f,A.b7e,A.b7g,A.b7d,A.b7v,A.b7w,A.b7x,A.b7y,A.b7B,A.b7C,A.b7A,A.b7k,A.b7i,A.b7h,A.b7j,A.b81,A.b82,A.b83,A.b84,A.b86,A.bk7,A.bpY,A.aWS,A.boz,A.aw3,A.aw5,A.aw6,A.aw7,A.b5q,A.b5o])
u(B.rO,[A.b0g,A.b0h,A.b3H,A.b8n,A.b0m,A.bq0,A.bb2,A.bb1,A.baZ,A.b2Z,A.aw9,A.b6P,A.b6N,A.baF,A.baH,A.b0e,A.aXc,A.aBJ,A.aui,A.auj,A.aT2,A.aBL,A.brx,A.aGr,A.b6W,A.b7_,A.aBQ,A.aC8,A.aC7,A.aCa,A.btA,A.aC2,A.aBZ,A.aC4,A.aCd,A.aMF,A.b73,A.b72,A.aZL,A.bkr,A.bko,A.btZ,A.b7K,A.b7J,A.b87,A.b85,A.b8T,A.b8V,A.b3I,A.aUg,A.bpX,A.bpZ,A.b0d,A.aWT,A.aWU,A.blW,A.av7,A.boC,A.b5p,A.bhl,A.btf])
u(B.vk,[A.adl,A.aqR,A.adY,A.a4P,A.a4S,A.aaZ,A.ait,A.arc,A.aqS,A.aoH,A.adx])
u(B.l1,[A.bwf,A.bwe,A.b0i,A.b0n,A.bb_,A.bgq,A.aBC,A.b71,A.b70,A.b6Q,A.b6R,A.baG,A.bzR,A.buY,A.bv0,A.bv_,A.buZ,A.aBN,A.aBK,A.b9m,A.aBO,A.b6S,A.b6Z,A.aBG,A.aBH,A.aBI,A.aBS,A.aBP,A.aBR,A.aC9,A.aCc,A.aCb,A.btz,A.btB,A.aBX,A.aC5,A.aC0,A.aBY,A.aC3,A.aC1,A.aC_,A.aCe,A.byk,A.aC6,A.bgg,A.bgh,A.bge,A.aZM,A.bAk,A.bzE,A.bC4,A.bkq,A.bks,A.bkp,A.bu0,A.bu1,A.bu_,A.btY,A.aCh,A.aCj,A.b7L,A.b7q,A.b7s,A.b7H,A.b7I,A.b7G,A.b7m,A.b7z,A.b7D,A.b7a,A.b7b,A.b7l,A.b89,A.b80,A.b88,A.b8W,A.b8R,A.b8S,A.b8X,A.b8Y,A.b8U,A.b3_,A.aDq,A.aEF,A.aEE,A.aEG,A.aHx,A.aHy,A.aHA,A.aHz,A.bnT,A.b5n,A.bu7,A.bu6,A.blY,A.boA,A.boB,A.boE,A.boD,A.aw4,A.b1A,A.bkg,A.bke,A.bkf])
u(B.v,[A.aea,A.aek,A.ajT,A.aeJ,A.apq,A.WI,A.ag_,A.up,A.ap2,A.adW,A.aiH,A.a34,A.agJ,A.TZ,A.wX,A.Sh,A.md,A.vp,A.vq,A.pW,A.a4O,A.IJ,A.Ky,A.Rd,A.a4N,A.apR,A.C4,A.aa9,A.DX,A.vJ,A.MO,A.aff,A.a4T,A.Es,A.Pr,A.a4U,A.th,A.a3I,A.abj,A.a4W,A.HP,A.aeb,A.ED,A.aaf,A.aak,A.arf,A.ard,A.ap1,A.aaU,A.anh,A.a2E,A.aec,A.a30,A.Xx,A.Cx,A.Uh,A.aiQ,A.abs,A.abr,A.aj3])
v(A.W1,A.ars)
u(B.xo,[A.a4Q,A.pX,A.zC,A.ta,A.yA,A.Ah,A.mV,A.o9,A.ac6,A.po,A.j0])
v(A.apW,B.a5E)
v(A.VQ,A.a0E)
u(B.j_,[A.MM,A.MP,A.MN,A.S9,A.MT,A.abq])
v(A.a0v,A.a0u)
v(A.Vp,A.a0v)
v(A.a06,A.asz)
v(A.bi2,B.a7u)
v(A.Ep,B.c_)
v(A.Vr,A.a0w)
v(A.a0y,A.a0x)
v(A.Vs,A.a0y)
v(A.Vx,A.a0A)
v(A.Ov,B.aZ)
u(B.bk,[A.n0,A.agP,A.HL])
u(B.QR,[A.Wx,A.agQ,A.acU])
v(A.a6D,B.ml)
v(A.aht,B.wF)
v(A.aaj,B.F8)
v(A.Zw,B.R)
v(A.a_T,A.asx)
x(A.arT,B.b3)
x(A.arU,B.QN)
w(A.arV,B.hd)
x(A.ars,B.h9)
x(A.a0E,B.dN)
x(A.a0u,B.dN)
x(A.a0v,B.h9)
x(A.asz,B.h9)
x(A.a0w,B.h9)
x(A.a0x,B.h9)
x(A.a0y,B.dN)
x(A.a0A,B.h9)
x(A.asx,B.h9)})()
B.a_y(b.typeUniverse,JSON.parse('{"ab7":{"kX":["jQ"],"aE":[],"e":[],"kX.0":"jQ"},"amD":{"hd":["jQ","cY"],"cY":[],"b3":["cY"],"O":[],"aF":[],"hd.0":"jQ"},"pA":{"W":[],"e":[]},"U_":{"a1":["pA"]},"adl":{"a_":[]},"KA":{"W":[],"e":[]},"up":{"v":[],"e":[]},"U1":{"a1":["KA"]},"aqR":{"a_":[]},"aea":{"v":[],"e":[]},"aek":{"v":[],"e":[]},"ajT":{"v":[],"e":[]},"aeJ":{"v":[],"e":[]},"apq":{"v":[],"e":[]},"WI":{"v":[],"e":[]},"ag_":{"v":[],"e":[]},"KB":{"W":[],"e":[]},"W0":{"W":[],"e":[]},"U2":{"a1":["KB"]},"ap2":{"v":[],"e":[]},"W1":{"a1":["W0"]},"adW":{"v":[],"e":[]},"aiH":{"v":[],"e":[]},"a34":{"v":[],"e":[]},"adY":{"a_":[]},"Eq":{"W":[],"e":[]},"afS":{"a1":["Eq"]},"MK":{"W":[],"e":[]},"afR":{"a1":["MK"]},"agJ":{"v":[],"e":[]},"TZ":{"v":[],"e":[]},"vq":{"v":[],"e":[]},"wX":{"v":[],"e":[]},"Sh":{"v":[],"e":[]},"md":{"v":[],"e":[]},"vp":{"v":[],"e":[]},"pW":{"v":[],"e":[]},"C4":{"v":[],"e":[]},"DX":{"v":[],"e":[]},"a4O":{"v":[],"e":[]},"IJ":{"v":[],"e":[]},"Ky":{"v":[],"e":[]},"Rd":{"v":[],"e":[]},"a4N":{"v":[],"e":[]},"apR":{"v":[],"e":[]},"aa9":{"v":[],"e":[]},"zb":{"W":[],"e":[]},"VQ":{"a1":["zb"]},"vJ":{"v":[],"e":[]},"ML":{"W":[],"e":[]},"MM":{"a_":[]},"Vp":{"a1":["ML"]},"MP":{"a_":[]},"a4P":{"a_":[]},"a05":{"W":[],"e":[]},"MO":{"v":[],"e":[]},"a06":{"a1":["a05"]},"aff":{"v":[],"e":[]},"MN":{"a_":[]},"a4S":{"a_":[]},"a4T":{"v":[],"e":[]},"Ep":{"c_":[],"bJ":[],"e":[]},"Es":{"v":[],"e":[]},"Pr":{"v":[],"e":[]},"th":{"v":[],"e":[]},"a4U":{"v":[],"e":[]},"a3I":{"v":[],"e":[]},"abj":{"v":[],"e":[]},"a4W":{"v":[],"e":[]},"S9":{"a_":[]},"aaZ":{"a_":[]},"yZ":{"W":[],"e":[]},"Vr":{"a1":["yZ"]},"ait":{"a_":[]},"MQ":{"W":[],"e":[]},"Vs":{"a1":["MQ"]},"arc":{"a_":[]},"MT":{"a_":[]},"MU":{"W":[],"e":[]},"Vv":{"a1":["MU"]},"MW":{"W":[],"e":[]},"HP":{"v":[],"e":[]},"Vx":{"a1":["MW"]},"aeb":{"v":[],"e":[]},"ED":{"v":[],"e":[]},"Ov":{"aZ":["M<i>"],"a_":[]},"n0":{"bk":[],"aE":[],"e":[]},"Wx":{"R":[],"b3":["R"],"O":[],"aF":[]},"a6D":{"ml":[],"a_":[]},"aht":{"mm":[],"jj":[],"a_":[]},"aaf":{"v":[],"e":[]},"aqS":{"a_":[]},"aoH":{"a_":[]},"aaj":{"aE":[],"e":[]},"Zw":{"R":[],"O":[],"aF":[]},"V3":{"W":[],"e":[]},"HL":{"bk":[],"aE":[],"e":[]},"aak":{"v":[],"e":[]},"V4":{"a1":["V3"]},"arf":{"v":[],"e":[]},"ard":{"v":[],"e":[]},"ap1":{"v":[],"e":[]},"agP":{"bk":[],"aE":[],"e":[]},"agQ":{"R":[],"b3":["R"],"O":[],"aF":[]},"acU":{"R":[],"b3":["R"],"O":[],"aF":[]},"aaU":{"v":[],"e":[]},"anh":{"v":[],"e":[]},"a2E":{"v":[],"e":[]},"aec":{"v":[],"e":[]},"wW":{"W":[],"e":[]},"aos":{"a1":["wW"]},"V5":{"W":[],"e":[]},"a30":{"v":[],"e":[]},"Xx":{"v":[],"e":[]},"Cx":{"v":[],"e":[]},"afj":{"a1":["V5"]},"Uh":{"v":[],"e":[]},"adx":{"a_":[]},"aiQ":{"v":[],"e":[]},"XR":{"W":[],"e":[]},"abq":{"a_":[]},"abs":{"v":[],"e":[]},"XT":{"a1":["XR"]},"abr":{"v":[],"e":[]},"aj3":{"v":[],"e":[]},"fI":{"W":[],"e":[]},"a_T":{"a1":["fI"]}}'))
var y=(function rtii(){var x=B.ad
return{P:x("k2<d>"),T:x("fL"),fd:x("fs"),ei:x("yA"),f1:x("j0"),fp:x("DA"),G:x("f"),D:x("pP"),d:x("eW"),dJ:x("a4M"),w:x("Ep"),ea:x("pX"),J:x("vr"),bo:x("cV"),e2:x("Np"),gl:x("am<vr?>"),U:x("lc<a1<W>>"),r:x("cQ"),V:x("h6"),F:x("ta"),I:x("dS"),b:x("r<fL>"),C:x("r<j0>"),W:x("r<f>"),eD:x("r<yU>"),dK:x("r<eW>"),cQ:x("r<a4R>"),g:x("r<o8>"),u:x("r<pY>"),Z:x("r<lY>"),h0:x("r<Np>"),c7:x("r<am<dS>>"),fY:x("r<lc<a1<W>>>"),L:x("r<dS>"),R:x("r<fP>"),Q:x("r<a6>"),e8:x("r<M<+animal,art,at,turn,width(fL,y,d,h,d)>>"),aX:x("r<bq<o,a0?>>"),h9:x("r<hD>"),v:x("r<df>"),gx:x("r<tJ<o>>"),f:x("r<+at,text(c,o)>"),gZ:x("r<+size,style(y,L)>"),cs:x("r<+from,size,to(i,y,i)>"),bv:x("r<+label,source,text(o,oX,o)>"),gF:x("r<+blank,open,turn(q,d,d)>"),cH:x("r<+x,y,z(d,d,d)>"),gf:x("r<+animal,art,at,turn,width(fL,y,d,h,d)>"),bB:x("r<+animal,column,row,span,text(fL,h,h,h,d)>"),_:x("r<+fill,note,sources,title,today,value(d,o,M<oX>,o,d,o)>"),x:x("r<i>"),fP:x("r<mm>"),S:x("r<ds>"),cS:x("r<tW>"),X:x("r<oX>"),s:x("r<o>"),eg:x("r<eb>"),p:x("r<e>"),fI:x("r<up>"),eu:x("r<pf>"),n:x("r<d>"),Y:x("r<h>"),A:x("r<a_?>"),d4:x("r<o?>"),bl:x("zC"),z:x("bi<a1<W>>"),al:x("M<+animal,art,at,turn,width(fL,y,d,h,d)>"),gv:x("M<oX>"),j:x("M<@>"),fb:x("c8<eW,L>"),bz:x("c8<@,@>"),bE:x("bq<o,DA>"),d1:x("bq<o,@>"),eO:x("bq<@,@>"),K:x("bq<o,a0?>"),dh:x("ar<o,d>"),dZ:x("ar<M<+animal,art,at,turn,width(fL,y,d,h,d)>,e>"),fR:x("ar<+size,style(y,L),L>"),y:x("tq"),l:x("ky"),cq:x("ma"),aJ:x("oC<f>"),dH:x("oC<a6>"),c:x("e7<wE>"),bT:x("e7<mn>"),aU:x("a0"),eq:x("a7U"),E:x("Ah"),bN:x("iq"),eH:x("wh"),ej:x("tH"),ab:x("As<o>"),hc:x("jb<tq>"),bV:x("+at,text(c,o)"),cD:x("+size,style(y,L)"),o:x("+(h,h)"),b8:x("+newer,older(eW?,eW?)"),au:x("+from,to(a0?,a0?)"),dc:x("+from,size,to(i,y,i)"),dd:x("+label,source,text(o,oX,o)"),ga:x("+(d,d,d)"),gY:x("+fall,light,tile(d,d,y)"),f3:x("i"),B:x("R"),bP:x("tW"),eZ:x("jQ"),e:x("oX"),N:x("o"),c4:x("L"),t:x("aN<d>"),dO:x("aw<eW>"),gN:x("aw<+(o9,q)>"),ez:x("aw<+(o,a6)>"),O:x("aw<o>"),hf:x("aw<q>"),ha:x("aw<d>"),a:x("aw<h>"),cG:x("fH<M<pY>>"),cj:x("aZ<M<pY>>"),d_:x("aZ<q>"),eJ:x("aZ<vs?>"),dD:x("ao<h>"),k:x("e"),gP:x("Wx"),M:x("pf"),aF:x("xy"),ec:x("Zw"),i:x("d"),cp:x("@"),q:x("h"),eQ:x("f?"),m:x("vr?"),aM:x("a5p?"),eT:x("dS?"),h:x("a0?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.xC=new B.cU(0,-0.22)
D.oi=new A.ta(0,"superficie")
D.yF=new A.yA(0,"alto")
D.a4G=new B.f(1,0.8745098039215686,0.9176470588235294,0.9411764705882353,C.d)
D.ep=x([],y.X)
D.n9=new A.fL("persona","","Una persona","","","","","","","","humano",null,null,null,1.75,null,null,null,D.oi,D.yF,C.l,D.a4G,null,null,!1,D.ep,D.ep)
D.SP=new B.bc(C.nr,1,C.a7,-1)
D.SM=new B.bc(C.Ay,1,C.a7,-1)
D.xQ=new B.e3(D.SM,C.I,C.I,C.I)
D.Te=new B.a7(0,1240,0,1/0)
D.Tg=new B.a7(0,540,0,1/0)
D.Tr=new B.as(null,null,D.xQ,null,null,null,C.A)
D.ZA=new B.f(1,0.9137254901960784,0.8509803921568627,0.6274509803921569,C.d)
D.TC=new B.as(D.ZA,null,null,null,null,null,C.bF)
D.Bq=new A.mV(C.ht,4,"close")
D.aai=new A.pW(D.Bq,C.l,20,null)
D.VC=new B.hA(C.Q,null,null,D.aai,null)
D.ru=new B.f(1,0.10980392156862745,0.23137254901960785,0.611764705882353,C.d)
D.z6=new B.f(1,0.4588235294117647,0.3411764705882353,0.7019607843137254,C.d)
D.At=new B.f(1,0.8588235294117647,0.4196078431372549,0.47058823529411764,C.d)
D.A0=new B.f(1,0.9607843137254902,0.5215686274509804,0.30980392156862746,C.d)
D.z5=new B.f(1,1,0.7215686274509804,0.34901960784313724,C.d)
D.atF=x([D.ru,D.z6,D.At,D.A0,D.z5,D.ru],y.W)
D.abN=new B.NC(-1.5707963267948966)
D.aUu=new B.qT(C.Q,0,6.283185307179586,C.o,D.atF,null,D.abN)
D.Ty=new B.as(null,null,null,null,null,D.aUu,C.bF)
D.a7q=new B.bd(D.Ty,C.Y,null,null)
D.aTS=new B.a9(16,16,D.a7q,null)
D.VF=new B.hA(C.Q,null,null,D.aTS,null)
D.yG=new A.yA(2,"bajo")
D.kV=new A.j0(0,"inicio")
D.ef=new A.j0(1,"mapa")
D.eg=new A.j0(2,"clima")
D.f4=new A.j0(3,"hielo")
D.dE=new A.j0(4,"mar")
D.eL=new A.j0(5,"verde")
D.f5=new A.j0(6,"eventos")
D.eM=new A.j0(7,"ciencia")
D.ra=new A.j0(8,"fin")
D.WS=new B.f(1,0,0.03137254901960784,0.0784313725490196,C.d)
D.z2=new B.f(1,0.8901960784313725,0.9294117647058824,0.9490196078431372,C.d)
D.Y9=new B.f(1,0.0392156862745098,0.06666666666666667,0.11764705882352941,C.d)
D.Ya=new B.f(1,0.8784313725490196,0.9254901960784314,0.9490196078431372,C.d)
D.Yn=new B.f(1,0.043137254901960784,0.13333333333333333,0.21176470588235294,C.d)
D.Yo=new B.f(1,0.8588235294117647,0.9098039215686274,0.9372549019607843,C.d)
D.YC=new B.f(1,0.8274509803921568,0.8784313725490196,0.9098039215686274,C.d)
D.zx=new B.f(1,0.00784313725490196,0.01568627450980392,0.0392156862745098,C.d)
D.rz=new B.f(1,0.8156862745098039,0.8745098039215686,0.9098039215686274,C.d)
D.zJ=new B.f(0.27058823529411763,1,1,1,C.d)
D.a15=new B.f(0.5490196078431373,0,0,0,C.d)
D.a1E=new B.f(0.3333333333333333,0,0,0,C.d)
D.fU=new B.f(1,0.6627450980392157,0.7372549019607844,0.788235294117647,C.d)
D.zZ=new B.f(1,0.12156862745098039,0.6235294117647059,0.7529411764705882,C.d)
D.A_=new B.f(1,0.0392156862745098,0.30980392156862746,0.49019607843137253,C.d)
D.a2J=new B.f(1,0.0392156862745098,0.08627450980392157,0.14901960784313725,C.d)
D.a2L=new B.f(1,0.8470588235294118,0.9411764705882353,0.9803921568627451,C.d)
D.A7=new B.f(1,0.01568627450980392,0.06666666666666667,0.11372549019607843,C.d)
D.a3H=new B.f(0.10980392156862745,1,1,1,C.d)
D.a4s=new B.f(1,0.8117647058823529,0.8784313725490196,0.9176470588235294,C.d)
D.a4U=new B.f(0.9019607843137255,0.09411764705882353,0.1411764705882353,0.20392156862745098,C.d)
D.Ax=new B.f(0.6588235294117647,0.01568627450980392,0.06666666666666667,0.11372549019607843,C.d)
D.rM=new B.f(0.5647058823529412,1,1,1,C.d)
D.a6O=new B.ev(0.45,0,0.2,1)
D.a6S=new B.ev(0.42,0,0.42,1)
D.a6V=new B.ev(0.16,1.12,0.3,1)
D.b1H=new A.adY(null)
D.a77=new B.ft(D.b1H,null,C.aT7,null,null)
D.a4M=new B.f(1,0.788235294117647,0.807843137254902,0.8235294117647058,C.d)
D.Tq=new B.as(D.a4M,null,null,null,null,null,C.bF)
D.a7r=new B.bd(D.Tq,C.Y,null,null)
D.a7X=new B.aP(28e5)
D.a8t=new B.P(0,10,0,4)
D.B6=new B.P(0,14,0,0)
D.a8E=new B.P(0,34,0,0)
D.a8G=new B.P(0,3,0,3)
D.a8N=new B.P(0,7,0,0)
D.a8W=new B.P(12,5,12,5)
D.a92=new B.P(14,14,14,14)
D.a98=new B.P(16,0,20,0)
D.a9a=new B.P(16,12,16,12)
D.a9d=new B.P(16,22,16,40)
D.a9j=new B.P(18,0,18,0)
D.a9m=new B.P(18,5,16,5)
D.a9n=new B.P(18,5,18,5)
D.a9C=new B.P(22,18,22,10)
D.aa_=new B.P(7,7,7,7)
D.aah=new B.ig(C.fQ,C.kJ,null,C.nn)
D.aS2=new B.dB("M12 21c-4.5-5-6.5-8-6.5-11a6.5 6.5 0 0 1 13 0c0 3-2 6-6.5 11zM9.7 10a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0-4.6 0",C.br,31,"city")
D.aaj=new A.mV(D.aS2,7,"city")
D.Bn=new A.mV(C.wd,0,"animals")
D.Bo=new A.mV(C.dP,5,"next")
D.aS7=new B.dB("M4 4h6v7H4zM14 4h6v7h-6zM4 14h6v6H4zM14 14h6v6h-6z",C.br,30,"all")
D.Bp=new A.mV(D.aS7,6,"all")
D.Br=new A.mV(null,8,"heat")
D.Bs=new A.mV(C.mA,3,"back")
D.Bt=new A.mV(C.Ph,1,"sea")
D.aal=new A.a4Q(0,"era")
D.jl=new A.a4Q(1,"hielo")
D.tS=new A.pX(0,"hoy")
D.Bu=new A.pX(1,"blanda")
D.Bv=new A.pX(5,"fria")
D.aap=new A.Es("El planeta est\xe1 llegando\u2026",15,!0,null,null)
D.jm=new A.o9("Animales",1,"animales")
D.dV=new A.o9("Historia",3,"historia")
D.jn=new A.o9("Mar",2,"mar")
D.cu=new A.o9("Planeta",0,"planeta")
D.abk=new B.bW("Respuesta PBDB de f\xf3siles sin lista records",null,null)
D.u2=new A.ta(1,"abiertas")
D.u3=new A.ta(2,"somero")
D.u4=new A.ta(3,"hondo")
D.WN=new B.f(0,0.01568627450980392,0.06666666666666667,0.11372549019607843,C.d)
D.aq5=x([D.A7,D.WN],y.W)
D.alc=new B.cB(C.a6,C.ac,C.o,D.aq5,null,null)
D.To=new B.as(null,null,null,null,null,D.alc,C.A)
D.a7m=new B.bd(D.To,C.Y,null,null)
D.acB=new B.mX(!0,D.a7m,null)
D.CS=new A.zC(0,"mar")
D.CT=new A.zC(1,"tierra")
D.CU=new A.zC(2,"blanco")
D.Wu=new B.f(1,0.25098039215686274,0.32941176470588235,0.7411764705882353,C.d)
D.X2=new B.f(1,0.6784313725490196,0.3607843137254902,0.611764705882353,C.d)
D.auJ=x([D.ru,D.Wu,D.z6,D.X2,D.At,D.A0,D.z5],y.W)
D.asF=x([0,0.3,0.46,0.6,0.72,0.84,1],y.n)
D.ald=new B.cB(C.T,C.ap,C.o,D.auJ,D.asF,null)
D.aln=x([0,0],y.n)
D.Ds=x([1,1,1],y.n)
D.aRw=new B.ds(C.l,C.j,1.7)
D.aRy=new B.ds(C.l,C.j,6.9)
D.alL=x([D.aRw,D.aRy],y.S)
D.alU=x(["\u22122 \xb0C","16 \xb0C","34 \xb0C"],y.s)
D.aOz=new B.hJ([0,22,0.09,0.09])
D.aOx=new B.hJ([22,40,0.09,0])
D.aOB=new B.hJ([96,110,0,0.05])
D.aOu=new B.hJ([110,124,0.05,0.05])
D.aOy=new B.hJ([124,150,0.05,0])
D.Dy=x([D.aOz,D.aOx,D.aOB,D.aOu,D.aOy],B.ad("r<+(d,d,d,d)>"))
D.an_=x([0.26,0.6,1],y.n)
D.anb=x([0,0.45,0.8,1],y.n)
D.ans=x([0.24,0.312,0.48],y.n)
D.anx=x(["id_ocurrencia","taxon","rango","filo","clase","orden","familia","genero","intervalo","edad_max_ma","edad_min_ma","edad_media_ma","paleolat","paleolon","lat_actual","lon_actual","pais_actual","modelo_paleoloc","consultado_utc","fuente"],y.s)
D.VH=new A.yA(1,"medio")
D.aoq=x([D.yF,D.VH,D.yG],B.ad("r<yA>"))
D.aos=x([0,0.27,1],y.n)
D.Pd=new B.ds(C.E,C.j,2)
D.Pe=new B.ds(C.E,C.j,12)
D.aRC=new B.ds(C.E,C.j,5)
D.aot=x([D.Pd,C.wc,C.pH,D.Pe,D.aRC],y.S)
D.a5O=new B.f(1,0.023529411764705882,0.12549019607843137,0.24705882352941178,C.d)
D.aoI=x([D.zZ,D.A_,D.a5O],y.W)
D.a2e=new B.f(0.5490196078431373,0.011764705882352941,0.0392156862745098,0.07058823529411765,C.d)
D.aRB=new B.ds(D.a2e,C.dM,10)
D.aoM=x([D.aRB],y.S)
D.aoR=x([1,0,0,1,0,0],y.n)
D.aIp=new B.j(!1,"Todos")
D.aGs=new B.j(!0,"Tama\xf1o")
D.apd=x([D.aIp,D.aGs],B.ad("r<+(q,o)>"))
D.aTf=new B.y(310,290)
D.aOf=new B.Ye(12.608695652173912,0.5,D.aTf)
D.aTk=new B.y(470,430)
D.aMl=new B.Ye(7.25,0.28,D.aTk)
D.DV=x([D.aOf,D.aMl],B.ad("r<+fall,light,tile(d,d,y)>"))
D.apR=x([1,0.4,0.1],y.n)
D.azb=new B.c(40,60)
D.aOt=new B.hJ([D.azb,1.5,0.69,0.10344827586206896])
D.ayY=new B.c(170,210)
D.aOs=new B.hJ([D.ayY,2.1,0.5,0.06896551724137931])
D.az4=new B.c(260,110)
D.aOv=new B.hJ([D.az4,1.25,0.56,0.13793103448275862])
D.apU=x([D.aOt,D.aOs,D.aOv],B.ad("r<+(c,d,d,d)>"))
D.aRG=new B.ds(C.yW,C.j,8)
D.DW=x([D.aRG],y.S)
D.uy=x([D.oi,D.u2,D.u3,D.u4],B.ad("r<ta>"))
D.aBp=new A.Ah(0,"rayas")
D.aBq=new A.Ah(1,"manchas")
D.aBr=new A.Ah(2,"lomo")
D.arl=x([D.aBp,D.aBq,D.aBr],B.ad("r<Ah>"))
D.arm=x([0.81,0.86,0.98],y.n)
D.arS=x([0,0.58],y.n)
D.E0=x([D.Pd,C.wc,C.pH,D.Pe],y.S)
D.uI=x([],y.u)
D.asi=x([],y.Z)
D.E4=x([],y.Q)
D.asH=x([C.Pc],y.S)
D.asK=x([0.26,0.68,1],y.n)
D.aam=new A.pX(2,"piedra")
D.aan=new A.pX(3,"gigante")
D.aao=new A.pX(4,"cercana")
D.asQ=x([D.tS,D.Bu,D.aam,D.aan,D.aao,D.Bv],B.ad("r<pX>"))
D.a6m=new B.f(0.9333333333333333,0.011764705882352941,0.023529411764705882,0.050980392156862744,C.d)
D.aRN=new B.ds(D.a6m,C.j,1.7)
D.aRE=new B.ds(C.E,C.j,7.8)
D.asY=x([D.aRN,D.aRE],y.S)
D.a0i=new B.f(0.6,0,0,0,C.d)
D.aRz=new B.ds(D.a0i,C.j,12)
D.E9=x([D.aRz],y.S)
D.atp=x([D.CS,D.CT,D.CU],B.ad("r<zC>"))
D.atB=x([0.55,1],y.n)
D.uR=x([0,0.34,0.72,1],y.n)
D.n5=new A.po("Hace",0,"ago")
D.qH=new A.po("a\xf1os",1,"years")
D.qF=new A.po("mill\xf3n\nde a\xf1os",2,"million")
D.qG=new A.po("millones\nde a\xf1os",3,"millions")
D.En=x([D.n5,D.qH,D.qF,D.qG],B.ad("r<po>"))
D.aLx=new B.aa(0.42,0.5,0.0021)
D.aMf=new B.aa(0.6,0.72,0.0034)
D.aMw=new B.aa(0.78,0.9,0.005)
D.auY=x([D.aLx,D.aMf,D.aMw],B.ad("r<+(d,d,d)>"))
D.ay5={ediacarico:0,cambrico:1,ordovicico:2,silurico:3,devonico:4,carbonifero:5,permico:6,triasico:7,jurasico:8,cretacico:9,eoceno:10,mioceno:11}
D.awA=new B.bH(D.ay5,[D.dE,D.dE,D.dE,D.dE,D.eL,D.eL,D.f5,D.ef,D.ef,D.eg,D.eg,D.dE],B.ad("bH<o,j0>"))
D.awN=new B.cG([D.oi,"Superficie",D.u2,"Aguas abiertas",D.u3,"Fondo somero",D.u4,"Fondo profundo"],B.ad("cG<ta,o>"))
D.awS=new B.cG([D.cu,"La era",D.jn,"Bajada al mar de la era",D.dV,"Historia de la era"],B.ad("cG<o9,o>"))
D.aak=new A.mV(C.wh,2,"story")
D.awT=new B.cG([D.jm,D.Bn,D.jn,D.Bt,D.dV,D.aak],B.ad("cG<o9,mV>"))
D.aqc=x([D.f4,D.ef,D.eg,D.dE,D.eL,D.f5,D.eM],y.C)
D.apo=x([D.eL,D.dE,D.ef,D.eg,D.f4,D.f5,D.eM],y.C)
D.apQ=x([D.dE,D.ef,D.eg,D.f4,D.eL,D.f5,D.eM],y.C)
D.atZ=x([D.ef,D.dE,D.eg,D.f4,D.eL,D.f5,D.eM],y.C)
D.amW=x([D.eg,D.ef,D.dE,D.f4,D.eL,D.f5,D.eM],y.C)
D.an9=x([D.ef,D.f5,D.dE,D.eg,D.f4,D.eL,D.eM],y.C)
D.axe=new B.cG([D.f4,D.aqc,D.eL,D.apo,D.dE,D.apQ,D.ef,D.atZ,D.eg,D.amW,D.f5,D.an9],B.ad("cG<j0,M<j0>>"))
D.axO=new A.hD("Sin datos para esta era.",null,null,D.ep)
D.axM=new A.md(D.axO,null)
D.axP=new A.hD("Los puntos del globo son los yacimientos, puestos donde estaban entonces.",null,null,D.ep)
D.axN=new A.md(D.axP,null)
D.ayM=new B.c(0,-16)
D.ayX=new B.c(16,-9)
D.aAn=new B.c(-10,5)
D.aCq=new B.PX(0,"points")
D.ale=new B.cB(C.a6,C.ac,C.o,F.Ed,C.uM,null)
D.Tt=new B.as(null,null,null,null,null,D.ale,C.A)
D.a7s=new B.bd(D.Tt,C.Y,null,null)
D.abC=new B.Nq(1,0.55,C.Q,D.a7s,null)
D.S1=new B.ba(C.ac,null,null,D.abC,null)
D.aCD=new B.fS(1,0,1,1,null,null,D.S1,null)
D.aDn=new B.j(0,36)
D.aDv=new B.j(C.W,-0.02)
D.aDx=new B.j(10,92)
D.aDD=new B.j(12,14)
D.aEG=new B.j(C.cZ,-0.02)
D.aFd=new B.j(6,74)
D.aFX=new B.j(C.cZ,-0.05)
D.aHm=new B.j("",C.ib)
D.aJ4=new B.j(-150,280)
D.aJa=new B.j(-40,40)
D.aJG=new B.pi(0,0)
D.aK9=new B.j(C.lA,-0.03)
D.aKC=new B.aa(0,18,0)
D.aKS=new B.aa(46,80,26)
D.aMp=new B.nE(0,1,0)
D.aNH=new B.Yi(0,0,0)
D.k8=new B.nE(-0.52,0.4,0.755)
D.aT6=new B.y(117,120)
D.aOU=new B.Ys([12,6,1.1,2.5,17,16,4,D.aT6,5])
D.aT9=new B.y(213,247)
D.aOV=new B.Ys([14,14,1.36,4,27,20,18,D.aT9,13])
D.Ob=new B.i(-1,-1,1,1)
D.ayi={ordovicico:0,silurico:1,devonico:2,permico:3,jurasico:4,cretacico:5}
D.aQJ=new B.d6(D.ayi,6,B.ad("d6<o>"))
D.aTv=new B.y(0.012,0.11)
D.aTw=new B.y(0.055,0.055)
D.aTx=new B.y(0.02325,0.02325)
D.aTC=new B.y(0.06,0.06)
D.aTI=new B.y(1/0,16)
D.aTY=new B.a9(null,1,null,null)
D.Zl=new B.f(1,0.8627450980392157,0.9098039215686274,0.9333333333333333,C.d)
D.aVE=new B.L(!0,D.Zl,null,null,null,null,null,C.aT,C.c2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aWD=new B.L(!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.DN,null,null,null)
D.aWF=new B.L(!0,C.l,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aYn=new B.L(!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.oH,null,null,null)
D.aYz=new B.L(!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,D.E0,null,null,null)
D.aZX=new B.cc("Muestra del intervalo completo, no de un instante. PBDB \xb7 CC BY 4.0",null,null,null,null,null,null,null,null,null,null,null,null)
D.a8=new A.ac6(0,"hielo")
D.fH=new A.ac6(1,"placas")
D.R1=new B.aw("aviso",y.O)
D.b0Q=new B.aw("ciudad",y.O)
D.b0S=new B.aw("sombra de la hoja",y.O)
D.b0X=new B.aw("fondo",y.O)
D.b0Y=new B.aw("hoja",y.O)
D.b1_=new B.aw("l\xe1minas",y.O)
D.b11=new B.aw("nombre",y.O)
D.b13=new B.aw("sin mapa",y.O)
D.b14=new B.aw("pie",y.O)
D.b15=new B.aw("prisa",y.O)
D.b18=new B.aw("sombra del pie",y.O)
D.b19=new B.aw("titular",y.O)
D.b32=new A.IJ(24,C.dd,null)
D.b35=new B.C5(2e4)
D.b3A=new A.Cx("Fuera del agua",null)
D.b3B=new A.Cx("Lo que no se sabe",null)})();(function staticFields(){$.bQM=B.I(B.ad("+(o,h)"),y.y)
$.U0=B.aJ(B.ad("U_"))
$.bF4=!1})();(function lazyInitializers(){var x=a.lazyFinal
x($,"clC","bYj",()=>B.bDp())
x($,"cgi","bV0",()=>B.bO(211,0,!1,y.i))
x($,"cj6","bWI",()=>B.bK("^[\xc1\xc9\xcd\xd3\xda]",!0,!1))
x($,"cj5","bWH",()=>B.bK("[gjpqy]",!0,!1))
x($,"ck4","bXi",()=>B.bK("[,;]| y | et al",!0,!1))
x($,"ckh","bXs",()=>B.bK("^(.+?)\\s+(?:[A-Z][a-z]?\\.?-?){1,4}$",!0,!1))
x($,"ckd","bXo",()=>B.bK(" (of|de|the|for) ",!0,!1))
x($,"ciJ","bWt",()=>B.cC([C.fn,C.hd,C.jP],B.ad("w")))
x($,"cgr","bV7",()=>B.wo(new A.aDq()))
x($,"cj2","bWF",()=>{var w=B.oG()
w.skm(B.q9(7,7,C.ci))
w.skd(D.aah)
return w})})()};
(a=>{a["2yYQxrwThhGFAheO/+idmdLLyi4="]=a.current})($__dart_deferred_initializers__);