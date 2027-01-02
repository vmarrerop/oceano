((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,G,F,A={abb:function abb(d,e){this.d=d
this.a=e},amI:function amI(d,e,f,g){var _=this
_.yv$=d
_.pm$=e
_.H$=f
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
_.dx=$},as3:function as3(){},as4:function as4(){},as5:function as5(){},
bzS(d,e){var x=0,w=B.F(y.y),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$bzS=B.G(function(f,g){if(f===1)return B.C(g,w)
for(;;)switch(x){case 0:l=C.e.bi(e)
k=new B.j(l.toLowerCase(),C.h.q(250,1,2000))
j=$.bSg.h(0,k)
if(j!=null){v=j
x=1
break}if(l.length===0)B.Y(B.iJ(e,"interval","No puede estar vac\xedo"))
i=C.aM
h=C.ao
x=3
return B.t(B.eu(d,B.hh("https","paleobiodb.org","/data1.2/occs/list.json",B.aQ(["interval",l,"envtype","marine","show","paleoloc,phylo,coords,loc","vocab","pbdb","limit",""+C.h.q(250,1,2000)],y.N,y.cp)),C.bo,4194304,C.ob),$async$bzS)
case 3:u=i.dN(h.dz(g.a),null)
t=y.d1
if(!t.b(u)||!y.j.b(u.h(0,"records")))throw B.u(D.acf)
s=y.j.a(u.h(0,"records"))
r=B.a([],y.h0)
for(q=J.a3(s),p=0;q.p();){o=q.gC()
if(!t.b(o)){++p
continue}n=A.caO(o,l)
if(n==null){++p
continue}r.push(n)}t=Date.now()
t=new B.b0(t,0,!1).c6()
m=new A.tn(l,B.j9(r,y.e2),t)
$.bSg.u(0,k,m)
v=m
x=1
break
case 1:return B.D(v,w)}})
return B.E($async$bzS,w)},
cdp(d){var x,w,v,u,t,s,r,q,p,o,n,m=B.dm(d.c,!1),l=y.N,k=B.a([C.c.eb(D.aoQ,B.kj(),l).aC(0,",")],y.s)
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
k.push(C.c.eb([u.a,u.b,u.c,u.z,u.Q,u.as,u.at,u.ax,u.d,t,s,r,q.a,q.b,n,p,u.y,u.ay,m,"Paleobiology Database (PBDB), CC BY 4.0"],B.kj(),l).aC(0,","))}return C.c.aC(k,"\n")},
caO(d,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=d.h(0,"paleolat"),e=B.CX(f==null?d.h(0,"pla"):f)
f=d.h(0,"paleolng")
x=B.CX(f==null?d.h(0,"pln"):f)
if(e==null||x==null||e<-90||e>90||x<-180||x>360)return null
f=d.h(0,"accepted_name")
if(f==null)f=d.h(0,"tna")
if(f==null)f=d.h(0,"identified_name")
w=B.ee(f==null?d.h(0,"idn"):f)
if(w==null||C.e.bi(w).length===0)return null
f=d.h(0,"occurrence_no")
if(f==null)f=d.h(0,"oid")
v=C.e.bi(B.y(f==null?"":f))
f=d.h(0,"accepted_rank")
u=A.cb8(f==null?d.h(0,"rnk"):f)
f=d.h(0,"early_interval")
t=B.uN(f==null?d.h(0,"oei"):f)
if(t==null)t=a0
f=d.h(0,"max_ma")
s=B.byD(B.CX(f==null?d.h(0,"eag"):f))
f=d.h(0,"min_ma")
r=B.byD(B.CX(f==null?d.h(0,"lag"):f))
q=B.CX(d.h(0,"lat"))
p=B.CX(d.h(0,"lng"))
o=q!=null&&p!=null&&q>=-90&&q<=90&&p>=-180&&p<=360?new B.a2(q,A.bTV(p)):null
f=B.D1(w)
n=d.h(0,"late_interval")
B.uN(n==null?d.h(0,"oli"):n)
n=A.bTV(x)
m=d.h(0,"cc")
m=B.uN(m==null?d.h(0,"cc2"):m)
l=d.h(0,"phylum")
l=B.uN(l==null?d.h(0,"phl"):l)
k=d.h(0,"class")
k=B.uN(k==null?d.h(0,"cll"):k)
j=d.h(0,"order")
j=B.uN(j==null?d.h(0,"odl"):j)
i=d.h(0,"family")
i=B.uN(i==null?d.h(0,"fml"):i)
h=d.h(0,"genus")
h=B.uN(h==null?d.h(0,"gnl"):h)
g=d.h(0,"paleomodel")
return new A.Nu(v,f,u,t,s,r,new B.a2(e,n),o,m,l,k,j,i,h,B.uN(g==null?d.h(0,"pm1"):g))},
cb8(d){var x,w
if(typeof d=="string"&&C.e.bi(d).length!==0)return C.e.bi(B.D1(d))
x=B.CW(d)
A:{if(3===x){w="species"
break A}if(5===x){w="genus"
break A}if(9===x){w="family"
break A}if(13===x){w="order"
break A}if(17===x){w="class"
break A}if(20===x){w="phylum"
break A}w=""
break A}return w},
bTV(d){return d>=-180&&d<180?d:C.b.F(d+180,360)-180},
Nu:function Nu(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r){var _=this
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
tn:function tn(d,e,f){this.a=d
this.b=e
this.c=f},
at3(d,e,f){var x,w,v
if(d.fx){x=A.K2(e)
w=new B.z(x.d-x.b,x.c-x.a)}else{x=A.K2(e)
w=new B.z(x.c-x.a,x.d-x.b)}v=w.b/w.a
return v>1?new B.z(f/v,f):new B.z(f,f*v)},
K2(d){var x,w,v=new B.i(0,0,0+d.a,0+d.b),u=$.bZL()
B.EF(d)
x=u.a.get(d)
if(x==null){w=B.ath(d.gfG().gbp().a.getBounds()).eq(v)
A:{x=w.gag(0)
if(!x){x=w
break A}x=v
break A}u.u(0,d,x)
u=x}else u=x
return u},
c6E(d){var x
$.bGB=!1
if($.U5.a===0)return
x=$.U5.ga6(0)
$.U5.O(0,x)
x.azx()
if($.U5.a!==0)A.bQh()},
bQh(){if($.bGB)return
$.bGB=!0
var x=$.a9
x.ok$.push(A.cbU())
x.yn()},
caD(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l=A.K2(e)
if(d.fx){x=A.K2(e)
x=new B.z(x.d-x.b,x.c-x.a)}else{x=A.K2(e)
x=new B.z(x.c-x.a,x.d-x.b)}w=x.a4(0,f)
v=C.b.bR(w.a)+4
u=C.b.bR(w.b)+4
t=new B.i(0,0,v,u)
$.o()
s=new B.hl()
r=B.jt(s,t)
x=new A.bxJ(r,f,d,l,e)
q=new A.bxI(r,t,x)
x.$1(C.K)
x=B.n()
x.a=C.kS
p=d.db
x.saf(B.bu(C.j,new B.c(0,u),B.a([p,p,d.dx],y.W),C.hh,C.m,null))
r.b9(t,x)
o=d.fr
if(o!=null){x=d.dy
if(x==null)x=D.a2w
A.caG(r,new B.z(v,u),o,x)}x=C.l.v(0.42)
p=Math.max(2,u*0.035)
q.$3$blur$shift(x,Math.max(3,u*0.06),p)
q.$3$blur$shift(D.Xs.v(0.55),u*0.16,-u*0.05)
q.$1(C.l.v(0.74))
n=s.hp()
m=n.pK(C.h.dl(v),C.h.dl(u))
n.i()
return m},
caG(a1,a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=a2.a,e=a2.b,d=$.o(),a0=B.n()
a0.r=a4.gl()
a0.a=C.kS
switch(a3.a){case 0:x=f/15*0.42
for(w=a1.a,v=x*2.6,u=e*0.4,t=x*1.1,s=e*0.8,r=x*1.6,q=x*0.2,p=e*0.82,o=y.v,d=d.r,n=0;n<15;++n){m=f*(n+0.2)/15
l=B.a([],o)
k=new B.ab(d,C.o,null,null,l)
l.push(new B.ap(m,0))
l.push(new B.bY(m+r,u,m+q,p))
l.push(new B.a6(m+x,s))
l.push(new B.bY(m+v,u,m+t,0))
j=a0.Y()
l=k.gbp().a.snapshot()
w.drawPath((k.e=new B.c6(l)).a,j)
j.delete()}break
case 2:for(d=e*0.042,w=0+f,v=a1.a,n=0;n<3;++n){u=e*(0.08+n*0.1)
j=a0.Y()
v.drawRect(B.ba(new B.i(0,u,w,u+d)),j)
j.delete()}break
case 1:i={}
i.a=7
h=new A.bxK(i)
for(d=e*0.62,w=a1.a,n=0;n<90;++n){g=e*(0.012+0.034*h.$0())
v=B.d3(new B.c(f*h.$0(),d*h.$0()),g*2,g*3)
j=a0.Y()
w.drawOval(B.ba(v),j)
j.delete()}break}},
pu:function pu(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
U4:function U4(){var _=this
_.d=null
_.e=0
_.c=_.a=null},
b0D:function b0D(d,e){this.a=d
this.b=e},
b0E:function b0E(d){this.a=d},
adr:function adr(d,e,f){this.b=d
this.c=e
this.a=f},
bxJ:function bxJ(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bxI:function bxI(d,e,f){this.a=d
this.b=e
this.c=f},
bxK:function bxK(d){this.a=d},
KH:function KH(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
U6:function U6(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=null},
b0G:function b0G(d){this.a=d},
b0F:function b0F(d,e,f){this.a=d
this.b=e
this.c=f},
ar0:function ar0(d,e){this.b=d
this.a=e},
aeg:function aeg(d,e){this.c=d
this.a=e},
b44:function b44(){},
aep:function aep(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
ajZ:function ajZ(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aeO:function aeO(d,e,f){this.c=d
this.d=e
this.a=f},
apy:function apy(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
WN:function WN(d,e){this.c=d
this.a=e},
ag4:function ag4(d,e,f){this.c=d
this.d=e
this.a=f},
b8M:function b8M(d){this.a=d},
ur:function ur(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
c78(d,e,f,g){var x,w,v,u,t,s,r
for(x=y.o,w=0;;++w)for(v=0;v+f<=e;++v){u=B.aJ(x)
for(t=0;t<f;++t)for(s=v+t,r=0;r<g;++r)u.N(0,new B.j(s,w+r))
if(u.bf(0,d.ghl(d)))continue
d.E(0,u)
return new B.j(v,w)}},
bTU(d,e,f,g){var x
if(f)x=d.a1f(32)
else x=d.Ou(g?16:18,C.ai)
return new B.j(x,d.Ok(f?15:13,D.Zh,1.3))},
KI:function KI(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
U7:function U7(d){var _=this
_.d=d
_.e=!1
_.f=$
_.c=_.a=null},
b0L:function b0L(d){this.a=d},
b0J:function b0J(d,e){this.a=d
this.b=e},
b0K:function b0K(d){this.a=d},
ap9:function ap9(d,e,f){this.c=d
this.d=e
this.a=f},
brg:function brg(d,e){this.a=d
this.b=e},
brh:function brh(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
W5:function W5(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
W6:function W6(){var _=this
_.d=null
_.w=_.r=_.f=_.e=$
_.c=_.a=null},
bbx:function bbx(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bbu:function bbu(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bbw:function bbw(d,e,f){this.a=d
this.b=e
this.c=f},
bbv:function bbv(d,e){this.a=d
this.b=e},
bbs:function bbs(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
bbt:function bbt(){},
ae1:function ae1(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
b3m:function b3m(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aiL:function aiL(d,e,f){this.c=d
this.d=e
this.a=f},
bgS:function bgS(){},
arD:function arD(){},
a33:function a33(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
awu:function awu(d,e){this.a=d
this.b=e},
aww:function aww(d,e){this.a=d
this.b=e},
awv:function awv(d,e){this.a=d
this.b=e},
ae3:function ae3(d){this.a=d},
a4R:function a4R(d,e){this.a=d
this.b=e},
pU:function pU(d,e){this.a=d
this.b=e},
zJ:function zJ(d,e){this.a=d
this.b=e},
t6:function t6(d,e){this.a=d
this.b=e},
yH:function yH(d,e){this.a=d
this.b=e},
Ao:function Ao(d,e){this.a=d
this.b=e},
oT:function oT(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h},
hG:function hG(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Nd:function Nd(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aOO:function aOO(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
tV:function tV(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a4S:function a4S(d,e,f){this.a=d
this.b=e
this.c=f},
z_:function z_(d,e,f){this.a=d
this.b=e
this.c=f},
fO:function fO(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0,a1,a2,a3,a4,a5){var _=this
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
f2:function f2(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4){var _=this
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
a7Y:function a7Y(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=$},
DM:function DM(d,e){this.a=d
this.b=e},
a4N:function a4N(d,e,f){this.a=d
this.b=e
this.c=f},
a4M:function a4M(d,e){this.a=d
this.b=e
this.c=null},
aC2:function aC2(d){this.a=d},
aC3:function aC3(d,e){this.a=d
this.b=e},
aq3:function aq3(d){this.a=d},
Ez:function Ez(d,e,f){this.c=d
this.d=e
this.a=f},
afX:function afX(){this.d=!1
this.c=this.a=null},
b7m:function b7m(d){this.a=d},
b7l:function b7l(){},
bS7(d){var x,w,v,u,t,s,r=d.gMt()
if(r==null){x=d.c.x
x===$&&B.b()
return new B.pc(0,x)}w=r.a
v=r.gt1()
u=r.d
t=r.e
s=r.f
if(s>0)return new B.pc(v*(1-D.a7Q.az(A.po(s,0.14,0.86))),A.Km(A.po(s,0.14,0.5)))
if(t>0||w.a==="hoy")return D.aLf
return new B.pc(-v*u*u*(1.4*u-0.4),1-A.Km(A.po(u,0.25,0.95)))},
MQ:function MQ(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
afW:function afW(d){this.d=d
this.c=this.a=null},
b79:function b79(d,e){this.a=d
this.b=e},
b7a:function b7a(d,e){this.a=d
this.b=e},
b7b:function b7b(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b78:function b78(d,e){this.a=d
this.b=e},
b77:function b77(d){this.a=d},
agO:function agO(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bba:function bba(d,e,f){this.a=d
this.b=e
this.c=f},
bb9:function bb9(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bbb:function bbb(d){this.a=d},
U3:function U3(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
b0C:function b0C(d){this.a=d},
bPf(d,e,f,g,h,i){return new A.Sk(d,g,i,e,f,h,null)},
x_:function x_(d,e,f){this.c=d
this.d=e
this.a=f},
Sk:function Sk(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aXw:function aXw(d){this.a=d},
aXv:function aXv(d,e){this.a=d
this.b=e},
md:function md(d,e){this.c=d
this.a=e},
vt:function vt(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aC9:function aC9(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
vu:function vu(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
mV:function mV(d,e,f){this.c=d
this.a=e
this.b=f},
pT:function pT(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bBk(a3){var x=0,w=B.F(y.dJ),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$bBk=B.G(function(a4,a5){if(a4===1)return B.C(a5,w)
for(;;)switch(x){case 0:g=new A.bBl(a3)
f=y.Q
x=3
return B.t(B.bF9(new B.aa(g.$1("eras"),g.$1("siluetas"),g.$1("ciudades")),f,f,f),$async$bBk)
case 3:e=a5
d=e.a
a0=e.b
a1=e.c
a2=B.a([],y.dK)
for(u=A.asW(d),t=u.length,s=0;s<u.length;u.length===t||(0,B.p)(u),++s){r=u[s]
if(A.p8(r,"mapa")!=null)a2.push(A.c9s(r))}u=y.N
t=B.H(u,y.eq)
a0.toString
q=y.eO
p=q.a(a0).geN()
p=p.gaa(p)
while(p.p()){o=p.gC()
n=o.a
m=o.b
t.u(0,B.bm(n),A.caC(q.a(m).lI(0,u,f)))}f=B.H(u,y.bE)
a1.toString
p=q.a(a1).geN()
p=p.gaa(p)
o=y.fp
while(p.p()){l=p.gC()
n=l.a
m=l.b
B.bm(n)
l=B.H(u,o)
for(k=q.a(m).geN(),k=k.gaa(k);k.p();){j=k.gC()
i=j.a
h=j.b
B.bm(i)
j=A.bSX(h)
if(j!=null)l.u(0,i,j)}f.u(0,n,l)}v=new A.a4N(a2,t,f)
x=1
break
case 1:return B.D(v,w)}})
return B.E($async$bBk,w)},
cJ(d,e){var x,w,v=d.h(0,e)
A:{if(typeof v=="string"){x=v.length!==0
w=v}else{w=null
x=!1}if(x){x=w
break A}x=null
break A}return x},
p8(d,e){var x,w=d.h(0,e)
A:{if(typeof w=="number"){x=w
break A}x=null
break A}return x},
In(d,e){var x,w=d.h(0,e)
A:{if(y.K.b(w)){x=w
break A}x=null
break A}return x},
WB(d,e){var x,w=d.h(0,e)
A:{if(y.j.b(w)){x=w
break A}x=C.du
break A}return x},
beA(d,e){var x,w,v=B.a([],y.n)
for(x=J.a3(A.WB(d,e));x.p();){w=x.gC()
if(typeof w=="number")v.push(w)}return v},
bGJ(d,e){var x,w=A.beA(d,e)
A:{if(w.length===2){x=new B.j(w[0],w[1])
break A}x=null
break A}return x},
asW(d){var x,w,v,u=B.a([],y.aX)
if(y.j.b(d))for(x=J.a3(d),w=y.K;x.p();){v=x.gC()
if(w.b(v))u.push(v)}return u},
c9s(h6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,g9,h0,h1,h2,h3=null,h4=B.H(y.N,y.P),h5=A.In(h6,"fuentes")
h5=h5==null?h3:h5.gcw()
h5=J.a3(h5==null?C.cO:h5)
while(h5.p()){x=h5.gC()
w=A.In(h6,"fuentes")
w.toString
v=A.In(w,x)
if(v!=null){u=A.cJ(v,"url")
if(u==null)u=""
t=A.p8(v,"anio")
w=A.cJ(v,"autores")
if(w==null)w=""
s=A.cJ(v,"titulo")
if(s==null)s=""
r=A.cJ(v,"donde")
if(r==null)r=""
if(C.e.cc(u,"http://web.archive.org/"))q=B.y9(u,"http:","https:",0)
else q=u
h4.u(0,x,new A.oT(w,s,r,q,t==null?h3:""+C.b.dl(t)))}}p=new A.bws(h4)
o=new A.bwv(h6,p)
n=new A.bwu(h6,p)
m=new A.bwt(A.In(h6,"planeta"),p)
h4=A.p8(h6,"mapa")
h4.toString
l=C.b.dl(h4)
k=A.WB(h6,"agua")
j=A.In(h6,"portada")
i=A.bGJ(h6,"cam")
if(i==null)i=C.pC
h4=A.cJ(h6,"id")
if(h4==null)h4=""
h5=A.cJ(h6,"nombre")
if(h5==null)h5=""
x=A.cJ(h6,"corto")
if(x==null)x=""
w=A.cJ(h6,"rango")
if(w==null)w=""
s=A.cJ(h6,"titular")
if(s==null)s=""
r=A.cJ(h6,"resumen")
if(r==null)r=""
q=A.cJ(h6,"cientifico")
if(q==null)q=""
h=A.cJ(h6,"tipo")
h=(h==null?"":h)==="hielo"?D.jv:D.abh
g=B.Ex(D.auc,y.ea)
f=A.cJ(h6,"letra")
g=g.h(0,f==null?"":f)
if(g==null)g=D.u8
f=A.p8(h6,"ma")
if(f==null)f=0
e=A.p8(h6,"dia")
if(e==null)e=24
d=A.cJ(h6,"atras")
if(d==null)d=""
a0=A.beA(h6,"tinte")
a0=a0.length===3?a0:D.DN
a1=A.beA(h6,"aire")
a1=a1.length===3?a1:D.aoj
a2=A.CQ(A.cJ(h6,"acento"))
if(a2==null)a2=C.H
a3=A.CQ(A.cJ(h6,"panel"))
if(a3==null)a3=D.YO
a4=y.W
a5=B.a([],a4)
for(a6=B.bb(D.aq2,0,y.G),a7=J.a3(a6.a),a6=a6.b,a8=new B.b5(a7,a6),a9=J.aU(k);a8.p();){b0=a8.c
b0=b0>=0?new B.j(a6+b0,a7.gC()):B.Y(B.ay())
b1=b0.a
b2=b0.b
b0=b1<a9.gI(k)?A.CQ(a9.h(k,b1)):h3
a5.push(b0==null?b2:b0)}a6=j==null
a7=A.CQ(a6?h3:A.cJ(j,"brillo"))
a4=B.a([],a4)
a6=a6?h3:new B.oz(J.rt(A.WB(j,"agua"),A.cd8(),y.eQ),y.aJ)
if(a6!=null)C.c.E(a4,a6)
A:{a6=a4.length
if(a6===3)break A
a4=h3
break A}a6=A.cJ(h6,"nota_mapa")
a8=B.a([],y.cQ)
for(a9=J.a3(A.WB(h6,"rotulos")),b0=y.j,b3=y.bl;a9.p();){b4=a9.gC()
b5=h3
b6=!1
b7=h3
b8=h3
b9=h3
c0=!1
if(b0.b(b4)){c1=J.aU(b4)
if(c1.gI(b4)===4){c2=c1.h(b4,0)
if(typeof c2=="string"){B.bm(c2)
c3=c1.h(b4,1)
if(typeof c3=="number"){B.ca(c3)
c4=c1.h(b4,2)
b6=typeof c4=="number"
if(b6){B.ca(c4)
b5=c1.h(b4,3)
c0=typeof b5=="string"
b9=c4}b8=c3}b7=c2}}}if(c0){c5=B.bm(b6?b5:J.bN(b4,3))
c0=B.Ex(D.auN,b3).h(0,c5)
if(c0==null)c0=D.De
a8.push(new A.a4S(b7,new B.a2(b8,b9),c0))}}a9=m.$1("temp_c")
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
for(d6=A.asW(h6.h(0,"yacimientos")),d7=d6.length,d8=0;d8<d6.length;d6.length===d7||(0,B.p)(d6),++d8){d9=d6[d8]
e0=A.cJ(d9,"nombre")
if(e0==null)e0=""
e1=A.cJ(d9,"pais")
if(e1==null)e1=""
e2=A.cJ(d9,"texto")
if(e2==null)e2=""
e3=p.$1(d9)
e4=A.bSX(A.WB(d9,"antes"))
d5.push(new A.tV(e0,e1,e2,e3,e4==null?h3:e4.a))}d6=B.a([],y.eD)
for(d7=A.asW(h6.h(0,"inmersion")),e0=d7.length,d8=0;d8<d7.length;d7.length===e0||(0,B.p)(d7),++d8){e5=d7[d8]
e1=A.cJ(e5,"capa")
e1=A.bSk(e1==null?"":e1)
e2=A.cJ(e5,"texto")
if(e2==null)e2=""
d6.push(new A.z_(e1,e2,p.$1(e5)))}d7=B.a([],y.b)
for(e0=A.asW(h6.h(0,"animales")),e1=e0.length,e2=y.E,e3=y.ei,d8=0;d8<e0.length;e0.length===e1||(0,B.p)(e0),++d8){e6=e0[d8]
e4=p.$1(e6)
e7=p.$2(e6,"vivio_src")
e8=A.cJ(e6,"id")
if(e8==null)e8=""
e9=A.cJ(e6,"sci")
if(e9==null)e9=""
f0=A.cJ(e6,"es")
if(f0==null)f0=""
f1=A.cJ(e6,"grupo")
if(f1==null)f1=""
f2=A.cJ(e6,"gancho")
if(f2==null)f2=""
f3=A.cJ(e6,"dato")
if(f3==null)f3=""
f4=A.cJ(e6,"vive")
if(f4==null)f4=""
f5=A.cJ(e6,"largo_nota")
if(f5==null)f5=""
f6=A.cJ(e6,"prof_nota")
if(f6==null)f6=""
f7=A.cJ(e6,"come")
if(f7==null)f7=""
f8=A.cJ(e6,"sil")
if(f8==null)f8=""
f9=A.cJ(e6,"mito")
g0=A.cJ(e6,"pariente")
g1=A.cJ(e6,"color")
g2=A.p8(e6,"largo_m")
g3=A.bGJ(e6,"prof_m")
g4=A.bGJ(e6,"vivio_ma")
g5=A.cJ(e6,"cuando_nota")
g6=A.cJ(e6,"vive")
g6=A.bSk(g6==null?"":g6)
g7=B.Ex(D.apK,e3)
g8=A.cJ(e6,"seguro")
g7=g7.h(0,g8==null?"":g8)
if(g7==null)g7=D.yV
g8=A.CQ(A.cJ(e6,"c1"))
if(g8==null)g8=D.Ag
g9=A.CQ(A.cJ(e6,"c2"))
if(g9==null)g9=D.Ah
h0=A.CQ(A.cJ(e6,"c3"))
h1=B.Ex(D.asJ,e2)
h2=A.cJ(e6,"dibujo")
d7.push(new A.fO(e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,g9,h0,h1.h(0,h2==null?"":h2),J.k(e6.h(0,"tumba"),!0),e4,e7))}return new A.f2(h4,h5,x,w,s,r,q,h,g,f,e,d,l,a0,a1,a2,a3,a5,a7,a4,a6,new B.a2(i.a,i.b),a8,new A.aOO(a9,b0,b3,c0,c1),c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7)},
caC(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=A.p8(d,"w")
if(h==null)h=1
x=A.p8(d,"h")
if(x==null)x=1
w=A.beA(d,"t")
w=w.length===6?w:D.aqc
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
if(!v)B.Y(B.aI("Pattern matching error"))
v=new Float64Array(B.du(B.a([p,u,0,0,t,s,0,0,0,0,1,0,r,q,0,1],y.n)))
o=A.cJ(d,"autor")
if(o==null)o=""
n=A.cJ(d,"lic")
if(n==null)n=""
m=A.cJ(d,"page")
w=B.xe(m==null?"":m)
A:{if(w!=null){m=w.DR("https")
l=w}else{l=i
m=!1}if(m){m=l
break A}m=i
break A}k=A.cJ(d,"d")
if(k==null)k=""
j=A.cJ(d,"r")
return new A.a7Y(h,x,v,o,n,m,(j==null?"":j)==="evenodd",k)},
bSX(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=null
A:{x=y.j.b(d)
w=l
v=l
u=!1
t=l
s=!1
if(x){r=J.aU(d)
q=r.gI(d)
p=q===2
if(p){w=r.h(d,0)
u=typeof w=="number"
if(u){B.ca(w)
v=r.h(d,1)
s=typeof v=="number"
t=w}}}else{q=l
p=!1}if(s){s=new A.DM(new B.a2(B.ca(u?v:J.bN(d,1)),t),l)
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
s=typeof o=="number"}}}if(s){s=new A.DM(new B.a2(m,t),B.ca(n?o:J.bN(d,2)))
break A}s=l
break A}return s},
bSk(d){var x,w=d.toLowerCase()
A:{if("superficie"===w){x=D.oB
break A}if("aguas abiertas"===w){x=D.uj
break A}if("fondo profundo"===w){x=D.ul
break A}x=D.uk
break A}return x},
CQ(d){var x,w,v
if(typeof d!="string"||!C.e.cc(d,"#"))return null
x=B.ng(C.e.bT(d,1),16)
w=d.length
A:{if(7===w&&x!=null){v=B.bQ((x|4278190080)>>>0)
break A}if(9===w&&x!=null){v=B.bQ(((x&255)<<24|C.h.fA(x,8))>>>0)
break A}v=null
break A}return v},
bBl:function bBl(d){this.a=d},
bws:function bws(d){this.a=d},
bwv:function bwv(d,e){this.a=d
this.b=e},
bwu:function bwu(d,e){this.a=d
this.b=e},
bwt:function bwt(d,e){this.a=d
this.b=e},
a4P:function a4P(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aCd:function aCd(d){this.a=d},
IL:function IL(d,e,f){this.c=d
this.d=e
this.a=f},
KF:function KF(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
auu:function auu(d){this.a=d},
auv:function auv(){},
Ri:function Ri(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aTr:function aTr(d){this.a=d},
a4O:function a4O(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aCa:function aCa(d){this.a=d},
aCb:function aCb(d){this.a=d},
aCc:function aCc(d,e){this.a=d
this.b=e},
apZ:function apZ(d,e,f,g,h,i,j,k,l,m){var _=this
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
bsQ:function bsQ(d){this.a=d},
Cf:function Cf(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aaf:function aaf(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
E7:function E7(d,e){this.c=d
this.a=e},
po(d,e,f){return C.b.q((d-e)/(f-e),0,1)},
Km(d){return d*d*(3-2*d)},
rW:function rW(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.d=$},
zh:function zh(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
VV:function VV(d,e){var _=this
_.r=_.f=_.e=_.d=$
_.cH$=d
_.aT$=e
_.c=_.a=null},
b9L:function b9L(d){this.a=d},
b9K:function b9K(d,e){this.a=d
this.b=e},
vN:function vN(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aGU:function aGU(d){this.a=d},
a0D:function a0D(){},
Vu(d,e){return A.c71(d,e)},
c71(d,e){var x=0,w=B.F(y.aM),v,u=2,t=[],s,r,q,p
var $async$Vu=B.G(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:q="shaders/"+e+".frag"
u=4
x=7
return B.t(A.atj(new A.b7e(d,q),y.fd),$async$Vu)
case 7:x=8
return B.t(B.EO(q),$async$Vu)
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
return B.E($async$Vu,w)},
MS:function MS(d,e,f,g,h,i){var _=this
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
_.T$=i
_.a8$=_.ad$=0},
aCe:function aCe(d){this.a=d},
MR:function MR(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r){var _=this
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
Vt:function Vt(d,e,f,g,h,i){var _=this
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
_.aT$=i
_.c=_.a=null},
b7h:function b7h(d,e,f){this.a=d
this.b=e
this.c=f},
b7e:function b7e(d,e){this.a=d
this.b=e},
b7c:function b7c(d,e){this.a=d
this.b=e},
b7i:function b7i(){},
b7d:function b7d(d){this.a=d},
b7f:function b7f(){},
b7g:function b7g(d){this.a=d},
b7k:function b7k(d,e){this.a=d
this.b=e},
b7j:function b7j(d){this.a=d},
a0t:function a0t(){},
a0u:function a0u(){},
atj(d,e){return A.cef(d,e,e)},
cef(d,e,f){var x=0,w=B.F(f),v,u=2,t=[],s,r,q
var $async$atj=B.G(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:u=4
x=7
return B.t(d.$0(),$async$atj)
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
return B.E($async$atj,w)},
vv:function vv(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aC4:function aC4(d,e,f){var _=this
_.a=d
_.b=4
_.c=e
_.d=f
_.e=!1},
aC6:function aC6(){},
aC7:function aC7(){},
aC8:function aC8(){},
aC5:function aC5(d,e){this.a=d
this.b=e},
MV:function MV(d,e,f,g){var _=this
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
_.T$=g
_.a8$=_.ad$=0},
a4Q:function a4Q(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
aCi:function aCi(d){this.a=d},
aCf:function aCf(d,e,f){this.a=d
this.b=e
this.c=f},
aCg:function aCg(d){this.a=d},
aCh:function aCh(d){this.a=d},
bHh(d,e,f){return new B.ji(C.dq,C.j,!1,e?C.a4:C.aB,!0,d,f)},
bSx(d,e,f){return B.bL(new B.W(C.jt,new A.n2(d,new A.afk(f,null),null),null),!e,C.Ro)},
MU:function MU(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aCA:function aCA(d){this.a=d},
aCz:function aCz(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
aCy:function aCy(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
aCD:function aCD(d,e){this.a=d
this.b=e},
aCB:function aCB(d,e){this.a=d
this.b=e},
aCC:function aCC(d){this.a=d},
a06:function a06(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s){var _=this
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
a07:function a07(){var _=this
_.d=null
_.f=_.e=$
_.c=_.a=null},
bv1:function bv1(d,e){this.a=d
this.b=e},
bv2:function bv2(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bv3:function bv3(d){this.a=d},
afk:function afk(d,e){this.c=d
this.a=e},
asK:function asK(){},
bEW(d,e,f,g){var x,w
if(f<=0)return
if(f>=1)return g.$0()
x=e.bu(14)
$.o()
w=B.n()
w.r=new B.f(f,0,0,0,C.d).gl()
d.dC(x,w)
g.$0()
d.a.restore()},
pV:function pV(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
p9:function p9(d,e,f){var _=this
_.a=d
_.b=null
_.c=e
_.d=f
_.r=_.f=_.e=0
_.z=_.y=_.x=_.w=!1},
MT:function MT(d,e,f,g){var _=this
_.a=d
_.b=e
_.d=_.c=null
_.e=f
_.f=1/0
_.L$=0
_.T$=g
_.a8$=_.ad$=0},
aCn:function aCn(){},
aCw:function aCw(d){this.a=d},
aCt:function aCt(d){this.a=d},
aCr:function aCr(d,e){this.a=d
this.b=e},
aCo:function aCo(){},
aCp:function aCp(d){this.a=d},
aCu:function aCu(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aCs:function aCs(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aCv:function aCv(d){this.a=d},
aCq:function aCq(){},
aCm:function aCm(d,e){this.a=d
this.b=e},
aCj:function aCj(d,e,f){this.a=d
this.b=e
this.c=f},
aCk:function aCk(d,e,f){this.a=d
this.b=e
this.c=f},
aCl:function aCl(d,e,f){this.a=d
this.b=e
this.c=f},
a4T:function a4T(d,e){this.b=d
this.a=e},
a4U:function a4U(d,e){this.c=d
this.a=e},
aCF:function aCF(d){this.a=d},
aCE:function aCE(){},
bix:function bix(d,e,f){var _=this
_.d=d
_.e=e
_.a=f
_.b=null},
bzO(d){return A.cdw(d)},
cdw(d){var x=0,w=B.F(y.H),v,u,t,s
var $async$bzO=B.G(function(e,f){if(e===1)return B.C(f,w)
for(;;)switch(x){case 0:t=B.af(d).j("ao<1>")
s=B.a4(new B.ao(d,new A.bzP(),t),t.j("T.E"))
t=s.length
if(t===0){x=1
break}for(u=0;u<s.length;s.length===t||(0,B.p)(s),++u)s[u].EY(1)
x=3
return B.t(B.atf(C.te),$async$bzO)
case 3:case 1:return B.D(v,w)}})
return B.E($async$bzO,w)},
bzP:function bzP(){},
z3(d,e){var x=B.A(d).ok.a,w=x==null?null:x.d
x=w==null?null:C.e.cc(w,"Fraunces")
return new A.o8(e,x===!0)},
o9:function o9(d,e,f){this.c=d
this.a=e
this.b=f},
o8:function o8(d,e){this.a=d
this.b=e},
Ey:function Ey(d,e,f){this.f=d
this.b=e
this.a=f},
EA:function EA(d,e,f){this.a=d
this.b=e
this.c=f},
aCx:function aCx(d){this.a=d},
bMg(d,e){return new A.EB("El mapa de esta era no ha llegado.",16,d,e,null)},
c3m(d,e){var x,w,v,u,t,s,r,q=d.a,p=0+q.a,o=0+q.b,n=d.b.aO(new B.i(0,0,p,o)),m=B.b2(q)===C.C
q=B.b2(q)
x=d.gfJ()
w=d.gDX()
if(e===D.dY){v=d.a0I(e).aO(new B.i(0,0,p,o))
q=m?d.gnq().b:v.d
return new B.i(v.a+16,v.b,v.c-16,q)}u=d.gmd()
t=u.a
s=u.b
if(m)return new B.i(n.a+64,x.d,n.c-64,w.b)
if(q===C.B){q=t.a
return new B.i(q-s+28,n.b,q+s-28,t.b+s)}r=s*1.4142135623730951
return B.d3(t,Math.min(r,Math.max(0,2*(d.kZ(e).b-12-t.b))),r)},
EB:function EB(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
Pu:function Pu(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aNf:function aNf(d){this.a=d},
a4W(d,e,f){return new A.a4V(d,f,e,new B.au(d,y.ha))},
a4V:function a4V(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
td:function td(d,e,f){this.c=d
this.d=e
this.a=f},
a3J:function a3J(d,e,f){this.c=d
this.d=e
this.a=f},
abm:function abm(d,e){this.c=d
this.a=e},
a4X:function a4X(d,e){this.c=d
this.a=e},
Sc:function Sc(d,e,f,g){var _=this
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
_.T$=g
_.a8$=_.ad$=0},
ab2:function ab2(d,e){this.b=d
this.a=e},
c7h(d,e,f,g,h){var x=new A.xC(f,B.a([],y.f))
x.axP(d,e,f,g,h)
return x},
c7i(d,e){var x,w,v,u=d.f
if(u>0){x=0.02+0.2*e
w=1-A.po(u,x,x+0.56)
return w*w*(2.1*w-1.1)}if(d.e>0)return 1
x=0.16*e
v=A.po(d.d,x,x+0.64)
return v*v*(1.9*v-0.9)},
z4:function z4(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Vv:function Vv(d){var _=this
_.d=null
_.e=d
_.c=_.a=null},
b7o:function b7o(d,e){this.a=d
this.b=e},
b7n:function b7n(d){this.a=d},
xC:function xC(d,e){var _=this
_.a=d
_.e=_.d=_.c=_.b=$
_.f=e
_.r=null},
bgI:function bgI(d,e){this.a=d
this.b=e},
bgJ:function bgJ(d,e){this.a=d
this.b=e},
bgG:function bgG(){},
aiw:function aiw(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
a0v:function a0v(){},
dg(d,e,f){return C.b.q((d-e)/(f-e),0,1)},
iD(d){return d*d*(3-2*d)},
bHW(d){return d*d*d*(d*(d*6-15)+10)},
CS(d,e,f,g,h){return A.iD(A.dg(d,e,f))*(1-A.iD(A.dg(d,g,h)))},
c3x(d){var x=y.cH,w=y.n
w=new A.aOP(B.a([],x),B.a([],x),B.a([],w),B.a([],w))
w.axx(d)
return w},
aOR(d,e){var x=d.b,w=e.c,v=d.c,u=e.b,t=e.a,s=d.a
return new B.nF(x*w-v*u,v*t-s*w,s*u-x*t)},
PT(d,e){return d.a*e.a+d.b*e.b+d.c*e.c},
a8p(d,e){return new B.nF(d.a*e,d.b*e,d.c*e)},
bO8(d,e,f){var x=Math.sqrt(A.PT(e,e)),w=A.a8p(e,1/x),v=x*f,u=Math.sin(v),t=Math.cos(v),s=A.aOR(w,d),r=A.PT(w,d)*(1-t)
return new B.nF(d.a*t+s.a*u+w.a*r,d.b*t+s.b*u+w.b*r,d.c*t+s.c*u+w.c*r)},
acc:function acc(d,e){this.a=d
this.b=e},
vw:function vw(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
b_3:function b_3(d,e,f,g,h){var _=this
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
b_4:function b_4(d,e,f){this.a=d
this.b=e
this.c=f},
b_5:function b_5(){},
aOP:function aOP(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aOQ:function aOQ(d){this.a=d},
fB(d,e){var x,w,v,u,t,s,r,q,p
if(d==null)return"\u2013"
x=Math.abs(d)
w=B.y(x)
v=C.b.J(C.e.A(w,"e")?x*Math.pow(10,e):B.uS(w+"e"+e))
u=C.e.f7(""+v,e+1,"0")
t=u.length-e
s=C.e.aF(u,0,t)
r=C.e.fj(C.e.bT(u,t),B.bZ("0+$",!0,!1),"")
if(x>=1e4)s=B.bDf(s,B.bZ("\\B(?=(\\d{3})+$)",!0,!1),new A.bBP(),null)
q=d<0&&v>0?"\u2212":""
p=r.length===0?"":","+r
return q+s+p},
Kq(d){return d<1?A.fB(d*1e6,0)+" a\xf1os":A.fB(d,1)+" millones de a\xf1os"},
a1F(d){var x
A:{if(d==null){x="Sin medida fiable"
break A}if(d>=1){x=A.fB(d,d<20?1:0)+" m"
break A}if(d>=0.01){x=d<0.1?1:0
x=A.fB(d*100,x)+" cm"
break A}if(d>=0.001){x=A.fB(d*1000,1)+" mm"
break A}x=A.fB(d*1e6,0)+" \xb5m"
break A}return x},
cez(d,e){var x,w,v,u,t,s,r,q,p,o=d.ch
if(o==null)return""
x=o.a
w=o.b
v=new A.bB8()
if(w===0)u="Vive todav\xeda."
else if(x===w){t="Sus f\xf3siles tienen unos "+B.y(v.$1(x))+"."
u=t}else{t=x<1?"Hace entre "+B.y(v.$1(x))+" y "+B.y(v.$1(w))+".":"Hace entre "+A.fB(x,1)+" y "+A.fB(w,1)+" millones de a\xf1os."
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
break A}if(q){t=r+" Lleg\xf3 unos "+A.fB(p,0)+" millones de a\xf1os despu\xe9s de este mapa."
break A}t=r+" Desapareci\xf3 unos "+A.fB(p,0)+" millones de a\xf1os antes de este mapa."
break A}return t},
ccs(d,e,f){var x,w,v,u,t,s=f.a
if(s==="hoy")return"Aqu\xed est\xe1 hoy."
if(s==="ultima-glaciacion")return"En el mismo sitio, con otro clima."
if(e==null)return"Ese trozo de corteza no se puede situar en esta era."
x=e.a.a
w=Math.abs(x)
v=x>0?"norte":"sur"
if(w<12)u="junto al ecuador"
else u=w>66?"cerca del polo "+v:"a "+A.fB(w,0)+"\xb0 "+v
t=e.b
A:{s="en tierra firme"
if(t==null)break A
if(t<-20){s="bajo el mar"
break A}if(t>1200){s="en plena monta\xf1a"
break A}if(t<60){s="en la costa"
break A}break A}return d+" estaba "+u+" y "+s+"."},
ccp(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=B.H(y.N,y.gv)
for(x=J.a3(d),w=y.X;x.p();){v=x.gC()
u=v.b
if(u.length===0)u=v.d
t=C.e.bi(C.c.ga6(C.e.ti(u,$.bYK())))
u=$.bYU().jd(t)
s=u==null?null:u.b[1]
r=!1
if(s!=null)if(s.length>1){u=$.bYQ()
u=!u.b.test(t)
r=u}u=r?s:t
q=v.f
if(q==null)q=""
q=C.e.bi(u+" "+q)
u=j.h(0,q)
if(u==null){u=B.a([],w)
j.u(0,q,u)}J.e9(u,v)}x=B.a([],y.bv)
for(w=new B.d_(j,j.$ti.j("d_<1,2>")).gaa(0),v=y.P;w.p();){u=w.d
s=u.a
for(u=B.bb(u.b,0,v),q=J.a3(u.a),u=u.b,p=new B.b5(q,u),o=s+", ";p.p();){n=p.c
n=n>=0?new B.j(u+n,q.gC()):B.Y(B.ay())
m=n.a
l=m===0
k=l?s:""+(m+1)
l=l?s:o+(m+1)
x.push(new B.alL(l,n.b,k))}}return x},
cge(d){return A.fB(d,0)+" \xb0C"},
ccv(d){return A.fB(d,0)+" ppm"},
ccu(d,e){var x,w,v=d.fr,u=v.a,t=u==null?null:u.a
v=v.b
x=v==null?null:v.a
if(e){v=B.a([],y.s)
if(t!=null)v.push(A.fB(t,0)+" \xb0C de media global")
if(x!=null)v.push("CO\u2082: "+(A.fB(x,0)+" ppm"))
return C.c.aC(v,". ")}if(t==null)return""
w=C.b.J(t-15)
v=w<0?"fr\xedo":"c\xe1lido"
return"Unos "+Math.abs(w)+" \xb0C m\xe1s "+v+" que hoy"},
ceX(d){return A.fB(d,0)+" %"},
cfM(d){var x
if(d>0)x="+"
else x=d<0?"\u2212":""
return x+A.fB(Math.abs(d),0)+" m"},
bvV(d,e,f,g,h){var x,w,v,u,t,s,r,q=e==null,p=q?null:e.a
if(q||p==null)return null
x=e.b
w=e.c
v=e.d
u=e.e
t=g.a
s=x!=null&&w!=null&&x!==w?"Entre "+B.y(h.$1(x))+" y "+B.y(h.$1(w))+". ":""
q=h.$1(p)
r=g.b-t
return new B.amd([C.b.q((p-t)/r,0.01,1),C.e.bi(s+"Hoy, "+B.y(h.$1(f))+" (la raya blanca). "+v),u,d,(f-t)/r,q])},
bBP:function bBP(){},
bB8:function bB8(){},
bJj(d,e,f){var x,w,v=d.y,u=e.y,t=Math.min(v,u),s=Math.max(v,u),r=s<1||s<8*t,q=r?D.a7O:D.a7M,p=q.az(A.po(f,0,0.94))
q=p===0
if(q||p===1)return(q?d:e).y
if(r)return v+(u-v)*p
x=Math.max(t,0.001)
q=new A.bDE(x)
w=q.$1(v)
return x*(Math.exp(w+(q.$1(u)-w)*p)-1)},
c7A(d,e,f,g,h){var x=new A.Yy()
x.axS(d,e,f,g,h)
return x},
bDE:function bDE(d){this.a=d},
MW:function MW(d,e,f){this.c=d
this.d=e
this.a=f},
Vw:function Vw(d,e){var _=this
_.d=$
_.f=_.e=null
_.cH$=d
_.aT$=e
_.c=_.a=null},
ph:function ph(d,e,f){this.c=d
this.a=e
this.b=f},
Yy:function Yy(){var _=this
_.x=_.w=_.r=_.f=_.e=_.d=_.c=_.b=_.a=$},
bkZ:function bkZ(d,e){this.a=d
this.b=e},
bl_:function bl_(d){this.a=d},
bl0:function bl0(d){this.a=d},
bkY:function bkY(){},
bkX:function bkX(){},
arn:function arn(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
bvv:function bvv(d){this.a=d},
bvt:function bvt(d){this.a=d},
bvw:function bvw(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bvu:function bvu(){},
bvs:function bvs(d){this.a=d},
a0w:function a0w(){},
a0x:function a0x(){},
MZ:function MZ(d,e,f,g,h,i,j){var _=this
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
_.T$=j
_.a8$=_.ad$=0},
aCI:function aCI(d){this.a=d},
aCK:function aCK(){},
aCJ:function aCJ(d,e){this.a=d
this.b=e},
N_:function N_(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
Vz:function Vz(d,e,f,g){var _=this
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
b7t:function b7t(d){this.a=d},
b85:function b85(d){this.a=d},
b7L:function b7L(){},
b7M:function b7M(d,e,f){this.a=d
this.b=e
this.c=f},
b7N:function b7N(d){this.a=d},
b7I:function b7I(d){this.a=d},
b81:function b81(d){this.a=d},
b82:function b82(d){this.a=d},
b80:function b80(){},
b8_:function b8_(d){this.a=d},
b7x:function b7x(d,e){this.a=d
this.b=e},
b7K:function b7K(d){this.a=d},
b7O:function b7O(d){this.a=d},
b7P:function b7P(d,e){this.a=d
this.b=e},
b7Z:function b7Z(d){this.a=d},
b7u:function b7u(d){this.a=d},
b7J:function b7J(d){this.a=d},
b7A:function b7A(d){this.a=d},
b7z:function b7z(d){this.a=d},
b7B:function b7B(d){this.a=d},
b7y:function b7y(d){this.a=d},
b7H:function b7H(d,e){this.a=d
this.b=e},
b84:function b84(d,e){this.a=d
this.b=e},
b83:function b83(d,e,f){this.a=d
this.b=e
this.c=f},
b7Q:function b7Q(d){this.a=d},
b7U:function b7U(d){this.a=d},
b7R:function b7R(d,e,f){this.a=d
this.b=e
this.c=f},
b7S:function b7S(d){this.a=d},
b7T:function b7T(d,e,f){this.a=d
this.b=e
this.c=f},
b7W:function b7W(d){this.a=d},
b7X:function b7X(d){this.a=d},
b7Y:function b7Y(d){this.a=d},
b7V:function b7V(d,e){this.a=d
this.b=e},
b7v:function b7v(d){this.a=d},
b7w:function b7w(d){this.a=d},
b7F:function b7F(d,e){this.a=d
this.b=e},
b7G:function b7G(d,e,f){this.a=d
this.b=e
this.c=f},
b7D:function b7D(d,e,f){this.a=d
this.b=e
this.c=f},
b7C:function b7C(d,e,f){this.a=d
this.b=e
this.c=f},
b7E:function b7E(d){this.a=d},
ccf(d){var x
if(d.a==="hoy")x="Aqu\xed y ahora"
else{x=d.y
x=x<1?d.Q:A.fB(x,0)+" millones"}return x},
c73(b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=b3?D.aQz:D.aQA,a4=b2.a,a5=b2.b,a6=a3.a,a7=a6[7],a8=Math.min(a4/a7.a,a5/a7.b),a9=C.b.q(a8,0.5,2)
a7=B.am(b0,C.x)
x=a7==null?null:a7.gai()
if(x==null)x=C.u
a7=b0.ak(y.D)
w=(a7==null?C.dc:a7).w
v=new A.b9k(w,b0,b1,a3).$1(x.a1(C.b.q(a6[0]*a8,12,20)))
u=a4-1.5*a6[6]*a9
t=b3||C.c.bf(b1,new A.b9f(v,u))
s=t?4:a6[6]*a9
r=t?a4-2*s:u
a7=B.a([],y.gZ)
for(q=b1.length,p=0;p<b1.length;b1.length===q||(0,B.p)(b1),++p){o=b1[p]
n="Aqu\xed y ahora"
if(t){if(!(o.a==="hoy")){n=o.y
n=n<1?o.Q:A.fB(n,0)+" millones"}}else if(!(o.a==="hoy")){n=o.y
n="Hace "+(n<1?A.fB(n*1e6,0)+" a\xf1os":A.fB(n,1)+" millones de a\xf1os")}a7.push(A.Kj(n,v,r,C.u,!1))}m=x.a1(C.b.q(a6[4]*a8,14,44))
q=y.d
n=B.H(q,y.cD)
for(l=b1.length,k=m*0.6,j=a4-2*s,i=j-1,p=0;p<b1.length;b1.length===l||(0,B.p)(b1),++p){o=b1[p]
h=o.c
g=new A.b9g(w,b0,o)
f=g.$1(m)
e=m*Math.min(1,i/A.bV1(B.cc(h," ","\xa0"),f))
n.u(0,o,A.Kj(h,g.$1(e>=Math.max(12,k)?e:Math.min(m,e*1.7)),j,C.u,!1))}l=new A.b9l()
d=l.$1(new B.ax(n,n.$ti.j("ax<2>")))
a0=l.$1(a7)
a1=(a6[8]+2*a6[3]+a6[1])*a9+d+a0
a2=a5-a1>=40?a5:a1+Math.max(40,a4*0.62)
return new A.b9d(a3,a9,new B.z(a4,a2),Math.min(a2-a1,a4*0.78),t,n.yT(0,new A.b9h(),q,y.c4),new B.as(a7,new A.b9i(),y.fR).bw(0,new A.b9j()),d,a0)},
N1:function N1(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
VB:function VB(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.f=null},
b8u:function b8u(d){this.a=d},
b8m:function b8m(d){this.a=d},
b8n:function b8n(d){this.a=d},
b8o:function b8o(d){this.a=d},
b8p:function b8p(d){this.a=d},
b8l:function b8l(d){this.a=d},
b8s:function b8s(d,e,f){this.a=d
this.b=e
this.c=f},
b8t:function b8t(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b8r:function b8r(d,e){this.a=d
this.b=e},
b8q:function b8q(d,e,f){this.a=d
this.b=e
this.c=f},
b9d:function b9d(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
b9k:function b9k(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b9f:function b9f(d,e){this.a=d
this.b=e},
b9g:function b9g(d,e,f){this.a=d
this.b=e
this.c=f},
b9l:function b9l(){},
b9m:function b9m(){},
b9h:function b9h(){},
b9i:function b9i(){},
b9j:function b9j(){},
HR:function HR(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
b3n:function b3n(d){this.a=d},
aeh:function aeh(d,e,f){this.c=d
this.d=e
this.a=f},
b45:function b45(d){this.a=d},
a0z:function a0z(){},
EL:function EL(d,e){this.c=d
this.a=e},
aDR:function aDR(){},
bFc(d,e,f,g){var x=new A.aF6(B.a([],y.cs))
x.axm(d,e,f,g)
return x},
bMH(d,e){var x,w,v
$.o()
x=new B.hl()
e.$1(B.jt(x,null))
w=x.hp()
v=w.pK(Math.max(1,C.b.bR(d.a)),Math.max(1,C.b.bR(d.b)))
w.i()
return v},
aF6:function aF6(d){this.a=d
this.c=this.b=$},
aF8:function aF8(d,e,f){this.a=d
this.b=e
this.c=f},
aF7:function aF7(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aF9:function aF9(d,e){this.a=d
this.b=e},
c2y(d,e){var x=new A.aI7(e),w=x.$1(d),v=B.wv(d),u=v instanceof B.Q?w.eq(x.$1(v)):w
return u.c-u.a>0&&u.d-u.b>0?u:null},
Oz:function Oz(d,e,f,g){var _=this
_.w=d
_.x=e
_.z=_.y=!1
_.a=f
_.L$=0
_.T$=g
_.a8$=_.ad$=0},
aI6:function aI6(d){this.a=d},
aI7:function aI7(d){this.a=d},
n2:function n2(d,e,f){this.e=d
this.c=e
this.a=f},
WC:function WC(d,e,f,g){var _=this
_.K=d
_.H$=e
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
bNe(d){return new A.a6I(d,0,!0,null,null,B.a([],y.fP),$.ah())},
a6I:function a6I(d,e,f,g,h,i,j){var _=this
_.as=d
_.ax=_.at=null
_.ay=!1
_.a=e
_.b=f
_.c=g
_.d=h
_.f=i
_.L$=0
_.T$=j
_.a8$=_.ad$=0},
aI9:function aI9(d){this.a=d},
aI8:function aI8(d){this.a=d},
ahx:function ahx(d,e,f,g,h,i,j,k){var _=this
_.T=d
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
_.T$=k
_.a8$=_.ad$=0},
bkF:function bkF(d){this.a=d
this.b=0},
bkG:function bkG(d,e){this.a=d
this.b=e},
aal:function aal(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aUz:function aUz(d){this.a=d},
ar1:function ar1(d,e,f){this.b=d
this.c=e
this.a=f},
aoN:function aoN(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=-1
_.f=g
_.a=h},
aao:function aao(d,e,f,g,h){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.a=h},
ZA:function ZA(d,e,f){var _=this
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
bp3:function bp3(d,e){this.a=d
this.b=e},
c7_(){var x,w,v=B.H(y.F,y.U)
for(x=y.z,w=0;w<4;++w)v.u(0,D.uS[w],new B.bj(null,x))
return new A.V9(v)},
c8u(d,e){var x,w,v,u,t=d.p2,s=B.cH(new B.ao(t,new A.bvC(e),B.af(t).j("ao<1>")))
t=B.a([],y.b)
for(x=d.p3,w=x.length,v=0;v<x.length;x.length===w||(0,B.p)(x),++v){u=x[v]
if(u.cx===e)t.push(u)}return s==null&&t.length===0?null:new A.bvz(e,s,t)},
aap:function aap(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
V8:function V8(d,e){this.c=d
this.a=e},
V9:function V9(d){var _=this
_.d=$
_.e=d
_.r=_.f=$
_.w=!1
_.c=_.a=null},
b5I:function b5I(d){this.a=d},
bvz:function bvz(d,e,f){this.a=d
this.b=e
this.c=f},
bvC:function bvC(d){this.a=d},
arq:function arq(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bvB:function bvB(d,e){this.a=d
this.b=e},
aro:function aro(d,e,f){this.c=d
this.d=e
this.a=f},
ap8:function ap8(d,e,f){this.c=d
this.d=e
this.a=f},
bre:function bre(d,e){this.a=d
this.b=e},
brd:function brd(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
brf:function brf(d,e){this.a=d
this.b=e},
agU:function agU(d,e,f){this.e=d
this.c=e
this.a=f},
agV:function agV(d,e,f,g){var _=this
_.K=d
_.H$=e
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
HN:function HN(d,e,f,g,h){var _=this
_.e=d
_.f=e
_.r=f
_.c=g
_.a=h},
ad_:function ad_(d,e,f,g,h,i){var _=this
_.K=d
_.ab=e
_.aK=f
_.H$=g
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
b0B:function b0B(d){this.a=d},
aaY:function aaY(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aXb:function aXb(){},
aXc:function aXc(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aXa:function aXa(d,e){this.a=d
this.b=e},
anm:function anm(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
bmw:function bmw(d,e){this.a=d
this.b=e},
bmu:function bmu(d){this.a=d},
a2C:function a2C(d,e,f){this.c=d
this.d=e
this.a=f},
avt:function avt(d,e,f,g,h,i,j,k,l,m){var _=this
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
aei:function aei(d,e){this.c=d
this.a=e},
wZ:function wZ(d,e){this.d=d
this.a=e},
aoy:function aoy(d){var _=this
_.d=d
_.r=_.f=_.e=!1
_.c=_.a=null},
bpK:function bpK(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bpL:function bpL(d){this.a=d},
bpM:function bpM(d){this.a=d},
bpN:function bpN(d,e){this.a=d
this.b=e},
bpP:function bpP(){},
bpO:function bpO(d,e,f){this.a=d
this.b=e
this.c=f},
j2:function j2(d,e){this.a=d
this.b=e},
a3_:function a3_(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
awq:function awq(){},
awp:function awp(d,e){this.a=d
this.b=e},
awr:function awr(d){this.a=d},
aws:function aws(d){this.a=d},
awt:function awt(d,e){this.a=d
this.b=e},
XA:function XA(d,e){this.c=d
this.a=e},
CK:function CK(d,e){this.c=d
this.a=e},
Va:function Va(d,e,f){this.c=d
this.d=e
this.a=f},
afo:function afo(){this.d=$
this.c=this.a=null},
b5L:function b5L(d){this.a=d},
b5J:function b5J(d){this.a=d},
b5K:function b5K(d){this.a=d},
Um:function Um(d,e){this.c=d
this.a=e},
adD:function adD(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
b1Y:function b1Y(d){this.a=d},
aiW:function aiW(d,e,f){this.c=d
this.d=e
this.a=f},
bhQ:function bhQ(d,e,f){this.a=d
this.b=e
this.c=f},
abu:function abu(d){var _=this
_.a=null
_.L$=0
_.T$=d
_.a8$=_.ad$=0},
abw:function abw(d,e,f,g,h,i,j,k,l,m){var _=this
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
XV:function XV(d,e){this.c=d
this.a=e},
XX:function XX(d,e,f,g){var _=this
_.d=$
_.e=d
_.f=e
_.r=f
_.x=_.w=$
_.y=g
_.c=_.a=null},
bkP:function bkP(d){this.a=d},
bkN:function bkN(d){this.a=d},
bkO:function bkO(d,e){this.a=d
this.b=e},
abv:function abv(d,e){this.c=d
this.a=e},
aj9:function aj9(d,e){this.c=d
this.a=e},
bTn(d,e){var x,w=d.r
w.toString
x=d.y
if(x==null)x=0
return d.y9(w*e,x*e)},
bV1(d,e){var x,w=null,v=B.dt(w,w,w,w,B.aX(w,w,w,w,w,w,w,w,w,e,d),C.ae,C.Y,w,C.ck,C.an)
v.cV()
x=v.b.a.c.gn_()
v.i()
return x},
Kj(d,e,f,g,h){var x,w,v,u,t,s,r,q,p=null,o=B.dt(p,p,p,p,B.aX(p,p,p,p,p,p,p,p,p,e,d),C.ae,C.Y,p,g,C.an)
o.cV()
x=o.b.a.c.gn_()
if(x>f){e=A.bTn(e,Math.max(0,f-1)/x)
o.sik(B.aX(p,p,p,p,p,p,p,p,p,e,d))}o.jg(f)
w=o.b
v=w.c
w=w.a.c.gb1()
u=new B.z(v,w)
t=o.kY().length
if(h&&t>1){s=o.b.a.c.gn_()
for(r=f;r-s>2;){q=(s+r)/2
o.jg(q)
if(o.kY().length>t)s=q
else r=q}u=new B.z(r,w)}o.i()
return new B.ali(u,e)},
fK:function fK(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
a_V:function a_V(){this.c=this.a=null},
buI:function buI(d){this.a=d},
asI:function asI(){},
ck(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v){return B.Kc(d,e,f,g,h,i,j,"Comfortaa",k,l,m,n,B.aQ([C.ow,new B.cV("de814fc0e38c179e2a26f9ca1d578d6347e209436b02176713d7f94448d29ad4",109976),C.i8,new B.cV("dbc6e401cec88236b5a768669a49d3dacbb8ae3efa717c031b8bbbdf38da92fa",109976),C.ox,new B.cV("6f903ca8cb6ffdcd21ac7c7673eb4d3fde5b0208ac1cfc723bc27d5a7bcd9d08",110028),C.oy,new B.cV("b26509645900650134a239738515e76809818b4492b8c8b0130af443813b168e",110116),C.oz,new B.cV("1d5e9b0471c85f9a0cb2757591b404371bff9dc3141879ff12bdaaf755313db0",110148)],y.V,y.r),o,p,q,r,s,t,u,v)},
cm(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v){return B.Kc(d,e,f,g,h,i,j,"Gloock",k,l,m,n,B.aQ([C.i8,new B.cV("5366303cf8d29ddead0fd6181cb2942b243079ea53e009042f7cb716ed46d916",64052)],y.V,y.r),o,p,q,r,s,t,u,v)},
cn(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v){return B.Kc(d,e,f,g,h,i,j,"JosefinSans",k,l,m,n,B.aQ([C.Ck,new B.cV("5fbff1db6f1d613c45ffec339d81381b0394d0c0e8b53302e59eb4143a0a05fd",57624),C.ui,new B.cV("e73af8fdac35f394aa4594a4cf7a7e22762ca7d43226acedf813c6ec2e6c159a",57796),C.ow,new B.cV("ed95acdb0e728ac8eecce072833e87d9764cf805c4a5de13bbea5992ded4f980",57820),C.i8,new B.cV("4f36ad3fad5a8bd34a1c7e47c266e1f0ce23df93131c02079ac7dad9abc8e7d6",57820),C.ox,new B.cV("dbf085d3ba22a3001db858d4f06c8ca6f75a7be5c47efbbca5b237e1d0e6f15b",57860),C.oy,new B.cV("0f2e625b905d42fd6e95e622810704c82a827f423674ffec5ec9c132a12caf88",57856),C.oz,new B.cV("22b2e1768321c2385a2ce2311b935ea4dbf754492de6754ff0dcbca41640dc16",57696),C.Cl,new B.cV("a5e4dc04b6e8ff4acb725bd48ea0f455a4998d6f95886b2bfafe70a5e7d66a07",61840),C.Cm,new B.cV("59621fc450f597bec66f779b65932956350a9e4c04e12d5b2a86fbc613d00c84",62116),C.Cn,new B.cV("55d3bdbf386a6a04ae930854b67b5fb8b10200f53266ef68c511051848d90bbc",62076),C.Co,new B.cV("617c71c81b2b863bf7b93079496e8b99a3da62f234c7d4aba6311c44aa9f3acc",62076),C.Cp,new B.cV("574743f1af3a2b81c7ec0d56dcad0f0859b0d32b77fd0c75c043a55dc4f11e7a",62228),C.Cq,new B.cV("b33c79da6fbc5a673bdb1324e35868d08cc3d46ba6a13d85d148329fae65b1cc",62240),C.Cr,new B.cV("e46b28542f37acb2f4b4ace85a4ee12fb4ec4956712b83d9e3148be45c6ac06b",61988)],y.V,y.r),o,p,q,r,s,t,u,v)},
co(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v){return B.Kc(d,e,f,g,h,i,j,"LibreCaslonDisplay",k,l,m,n,B.aQ([C.i8,new B.cV("b6d8af94b1b021b7e66456850a9cd86b6a4879bbab0001030f984a105a9069b3",63516)],y.V,y.r),o,p,q,r,s,t,u,v)},
cq(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v){return B.Kc(d,e,f,g,h,i,j,"Marcellus",k,l,m,n,B.aQ([C.i8,new B.cV("36c13b60ee87cb37ef9f50b17e4b088e0f71900a0eea8463e8473fadf8911c32",42872)],y.V,y.r),o,p,q,r,s,t,u,v)},
cde(d,e,f){var x=new A.EA(d,e,C.b.q(f.a1(14)/14,1,1.3)).gmd()
return new B.j(x.a,x.b)},
cdf(d,e,f,g,h,i,j,k){return new A.N_(d,e,g,k,f.c,C.c1,j,i,f.b,f.a,h,null)}},D
J=c[1]
B=c[0]
C=c[2]
E=c[7]
G=c[11]
F=c[10]
A=a.updateHolder(c[3],A)
D=c[9]
A.abb.prototype={
aW(d){var x=new A.amI(null,!0,null,B.aD())
x.aV()
return x}}
A.amI.prototype={
bM(){var x,w=this
w.a_u()
x=w.H$
if(x!=null)x.cm(y.eZ.a(B.O.prototype.ga9.call(w)),!0)
x=w.H$
x=x==null?null:x.dy
w.dy=x==null?C.qj:x},
dv(d,e){},
a0(d,e){var x,w=this.H$
if(w==null)x=null
else{x=w.dy
x=x==null?null:x.w}if(x===!0){w.toString
d.dT(w,e)}},
v1(d,e,f){var x=this.H$
return x!=null&&x.dy.r>0&&x.YI(d,e,f)}}
A.as3.prototype={
aM(d){var x
this.e5(d)
x=this.H$
if(x!=null)x.aM(d)},
aG(){this.dW()
var x=this.H$
if(x!=null)x.aG()}}
A.as4.prototype={
q_(){var x,w=this
if(w.pm$)return
w.pm$=!0
x=w.y
if(x!=null)x.r.push(w)
w.P7()}}
A.as5.prototype={}
A.Nu.prototype={}
A.tn.prototype={}
A.pu.prototype={
Z(){return new A.U4()}}
A.U4.prototype={
b1j(d){var x
this.e=d
x=this.d
if((x==null?null:x.b)===d||d<=0||!isFinite(d))return
$.U5.N(0,this)
A.bQh()},
azx(){var x,w=this,v=w.d
v=v==null?null:v.b
x=w.e
if(v===x)return
v=w.a
w.R(new A.b0D(w,A.caD(v.c,v.d,x)))},
aQ(d){var x,w=this
w.aZ(d)
x=w.a
if(d.c===x.c&&d.d===x.d)return
x=w.d
if(x!=null)x.a.i()
w.d=null},
i(){$.U5.O(0,this)
var x=this.d
if(x!=null)x.a.i()
this.aj()},
n(d){var x,w=this.a.e
A:{if(w!=null){x=this.a3z(d,w)
break A}x=B.bl(new A.b0E(this))
break A}return x},
a3z(d,e){var x,w,v,u=null,t=this.a
t.toString
x=t.d
if(e.gag(0))w=0
else{if(t.c.fx){t=A.K2(x)
v=new B.z(t.d-t.b,t.c-t.a)}else{t=A.K2(x)
v=new B.z(t.c-t.a,t.d-t.b)}w=Math.min(e.a*0.96/v.a,e.b*0.94/v.b)}this.b1j(w*Math.min(B.N(d,C.bH,y.l).w.b,3))
return B.br(u,u,u,new A.adr(this.d,w,u),e)}}
A.adr.prototype={
a0(d,e){var x,w,v,u,t,s,r=this.b
if(r==null)return
x=r.a
w=r.b
v=x.c
u=x.d
t=this.c
t=B.d3(e.i7(C.j),u*t/w,v*t/w)
$.o()
s=B.n()
s.Q=C.aT
d.hn(x,new B.i(0,0,v,u),t,s)},
aY(d){return!J.k(d.b,this.b)||d.c!==this.c}}
A.KH.prototype={
Z(){return new A.U6(B.t0(!0,"Ficha del animal",!1,C.fP),B.cZ(!0,"T\xedtulo",!0,!0,null,null,!0))},
vs(){return this.f.$0()}}
A.U6.prototype={
aq(){this.aN()
$.a9.ok$.push(new A.b0G(this))},
i(){this.e.i()
this.d.i()
this.aj()},
ayU(d,e){if(!e.b.k(0,C.cQ))return C.aC
if(e instanceof B.fS)this.a.vs()
return C.b_},
n(d){var x,w,v=this,u=null,t={}
t.a=t.b=t.c=t.d=null
x=v.a
x.toString
w=x.c
t.d=w
t.c=x.d
t.b=x.e
t.a=x.f
return B.zd(!1,B.ak(u,u,u,B.bl(new A.b0F(t,v,d.ak(y.w).f)),!0,u,u,u,!1,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,"Ficha del animal: "+w.c,u,u,u,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u,u),u,!0,u,v.d,u,v.gayT(),u)}}
A.ar0.prototype={
a0(d,e){var x=e.a,w=e.b,v=d.a
v.clipRect(B.ba(new B.i(0,0,0+x,0+w)),$.dd()[1],!0)
v.translate(x*0.27,w*0.38)
d.hv(x*0.8,w*0.9)
w=D.Oy.bu(1)
$.o()
x=B.n()
x.saf(new B.hc(C.Q,0.5,C.m,null,0,this.b,D.aou,null).ew(D.Oy))
d.b9(w,x)},
aY(d){return d.b!==this.b}}
A.aeg.prototype={
n(d){return B.bH(new A.b44(),null,"Cerrar la ficha",44,null,!1,this.c,22,C.ad,null)}}
A.aep.prototype={
n(d){var x,w,v,u=this,t=null,s=u.f,r=s.b,q=s.a,p=0+q.a,o=0+q.b,n=r.aO(new B.i(0,0,p,o)),m=(n.c-n.a)*0.04
n=u.c
x=u.e
w=new A.ajZ(n,x,s,t)
o=r.aO(new B.i(0,0,p,o))
v=new A.apy(n,u.d,x,o.c-o.a,u.r,t)
s=y.p
return B.b2(q)===C.C?B.S(B.a([w,v],s),C.A,t,C.f,C.i,m,C.k):B.ar(B.a([B.b3(w,46),B.b3(v,54)],s),C.q,C.f,C.i,m,t)}}
A.ajZ.prototype={
n(d){var x,w=null,v=this.c,u=this.d.b.h(0,v.z),t=this.e,s=t.a
t=t.b.aO(new B.i(0,0,0+s.a,0+s.b))
x=t.d-t.b
t=B.b2(s)===C.C?x*0.3:Math.min(x*0.46,400)
s=u==null
t=B.a([new B.a8(w,t,s?w:new A.pu(v,u,w,w),w),C.bU],y.p)
if(!s)t.push(new A.aeO(v,u,w))
return B.S(t,C.A,w,C.f,C.i,0,C.k)}}
A.aeO.prototype={
n(d){var x,w,v,u=null,t=d.ak(y.w).f.pY(13,D.rO),s=this.d,r=s.d,q=s.e,p=this.c,o=p.as,n=p.at,m=B.a([],y.s)
if(o!=null)m.push("Es de un pariente, "+o+".")
m.push(n==null?"El color no se conoce: es una propuesta.":n)
x=C.c.aC(m," ")
if(q.length===0)return B.w("Silueta: "+r+". "+x,u,u,u,u,u,t,C.ar,u,u,u)
w=B.bUW(q)
m=y.p
v=B.a([B.w("Silueta:",u,u,u,u,u,t,u,u,u,u)],m)
if(r.length!==0)v.push(A.bPf(r,",",D.rO,r,s.f,"Ver la original en PhyloPic"))
if(w!=null)v.push(A.bPf(q,",",D.rO,"Licencia "+q,w,"Ver la licencia"))
else v.push(B.w(q+",",u,u,u,u,u,t,u,u,u,u))
v.push(B.w("coloreada por nosotros.",u,u,u,u,u,t,u,u,u,u))
return E.Mi(B.S(B.a([B.cf(C.n0,v,C.bp,C.U,u,C.L,0,4),B.w(x,u,u,u,u,u,t,u,u,u,u)],m),C.r,u,C.f,C.i,0,C.k),u,C.ar)}}
A.apy.prototype={
n(d){var x,w,v=this,u=null,t=d.ak(y.w).f,s=v.c,r=s.c,q=s.b,p=s.Q,o=C.b.q(v.f*0.039,30,50),n=t.a.ay,m=t.ov(16,n,C.bg),l=y.R,k=B.a([],l)
if(!C.e.cc(q,r))k.push(B.aX(u,u,u,u,u,u,u,u,u,D.aY4,r+" \xb7 "))
k.push(B.aX(u,u,u,u,u,u,u,u,u,D.aXe,q))
x=v.d
k.push(B.aX(u,u,u,u,u,u,u,u,u,u," \xb7 "+s.d+" \xb7 "+x.b))
w=y.p
x=B.a([B.fw(B.aX(k,u,u,u,u,u,u,u,u,m,u),u,u,u,u,u,u,u,u),C.cE,B.cX(!1,u,B.ak(u,u,u,new A.fK(s.e,t.zO(o,1.08).y6(o*-0.012),!0,!1,u),!1,u,u,u,!1,u,!1,u,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u),u,u,u,v.r,!0,u,u,u,u,u,u),C.by,new A.WN(B.w(s.f,u,u,u,u,u,t.zI(16),u,u,u,u),u),C.eD,new A.ag4(s,x,u),C.eD,new A.a2C(s,v.e,u)],w)
if(p!=null){m=B.aL(16)
k=t.zI(16)
x.push(new A.WN(new B.b4(new B.aq(F.A1,u,u,m,u,u,C.w),C.V,new B.W(D.aa5,new B.a8(1/0,u,B.fw(B.aX(B.a([B.aX(u,u,u,u,u,u,u,u,u,B.i6(u,u,n,u,u,u,u,u,u,u,u,u,u,u,C.cw,u,u,!0,u,u,u,u,u,u,u,u),"Ojo. "),B.aX(u,u,u,u,u,u,u,u,u,u,p)],l),u,u,u,u,u,u,u,u,k,u),u,u,u,u,u,u,u,u),u),u),u),u))}n=s.fy
if(n.length!==0)x.push(B.ar(B.a([new B.bt(C.db,new B.bf(C.Q,1,1,B.w("Fuentes:",u,u,u,u,u,t.pY(13,D.h2),u,u,u,u),u),u),B.b3(new A.x_(n,D.h2,u),1)],w),C.q,C.f,C.i,6,u))
return B.S(x,C.q,u,C.f,C.i,0,C.k)}}
A.WN.prototype={
n(d){var x=B.am(d,C.x)
x=x==null?null:x.gai()
return new B.bt(new B.a7(0,(x==null?C.u:x).a1(605),0,1/0),this.c,null)}}
A.ag4.prototype={
n(d){var x,w,v=null,u=this.c,t=u.r,s=u.ay,r=u.x,q=u.y,p=C.e.aF(t,0,1).toUpperCase()+C.e.bT(t,1),o=A.cez(u,this.d),n=A.a1F(u.ax),m=s==null,l=m?p:A.fB(s.a,0)+"\u2013"+A.fB(s.b,0)+" m"
if(!m)m=C.e.bi(p+". "+r)
else m=r.length===0?"La profundidad exacta no se conoce.":r
x=q.length===0?"No consta en las fuentes consultadas.":q
switch(u.cy.a){case 0:w="Mucho: hay f\xf3siles completos o estudios que coinciden."
break
case 1:w="Bastante: parte sale de parientes o de f\xf3siles incompletos."
break
case 2:w="Poco: los expertos no se ponen de acuerdo."
break
default:w=v}w=B.a([new A.ur("Tama\xf1o",u.w,n,D.eq,v),new A.ur("D\xf3nde viv\xeda",m,l,D.eq,v),new A.ur("Qu\xe9 com\xeda",x,v,D.eq,v),new A.ur("Hasta qu\xe9 punto es seguro",w,v,D.eq,v)],y.fI)
if(o.length!==0)w.push(new A.ur("Cu\xe1ndo vivi\xf3",o,v,u.go,v))
return B.bl(new A.b8M(w))}}
A.ur.prototype={
n(d){var x,w=this,v=null,u=d.ak(y.w).f,t=y.p,s=B.a([B.w(w.c,v,v,v,v,v,u.ov(14,D.a5l,C.bg),v,v,v,v)],t),r=w.e
if(r!=null)s.push(new A.fK(r,u.a1f(27),!1,!1,v))
x=w.d
if(x.length!==0)s.push(B.w(x,v,v,v,v,v,u.zI(15),v,v,v,v))
return B.S(B.a([new B.k6(B.S(s,C.q,v,C.f,C.i,0,C.k),v),new A.x_(w.f,D.h2,v)],t),C.q,v,C.f,C.i,0,C.k)}}
A.KI.prototype={
Z(){return new A.U7(B.ls(0,!0,null,null))}}
A.U7.prototype={
aq(){var x,w,v=this
v.aN()
x=v.c
x.toString
x=B.Al(x)
if(x==null)x=null
else{w=v.c
w.toString
w=x.aon(w,"eras: animales por tama\xf1o")
x=w}v.f=x===!0
v.d.a_(v.gayW())},
aQ(d){this.aZ(d)
if(d.c===this.a.c)return
$.a9.ok$.push(new A.b0L(this))},
i(){this.d.i()
this.aj()},
ayX(){var x,w=this,v=w.d.gbd().at
v.toString
x=v>16
if(x===w.e)return
w.e=x
w.a.r.$1(x)},
agb(){if(this.c!=null&&this.d.f.length!==0)this.d.eS(0)},
ayZ(d){var x,w=this,v=w.f
v===$&&B.b()
if(d===v)return
v=w.c
v.toString
v=B.Al(v)
if(v!=null){x=w.c
x.toString
v.apP(x,d,"eras: animales por tama\xf1o")}w.R(new A.b0J(w,d))
w.agb()},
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
s=d.ak(y.w).f
h.e=null
r=u.gWe()
q=r.d
h.e=q
x=u.a
p=x.a
o=Math.max(0,(p-r.ge9()-1600)/2)
n=u.gWe().a+o
m=u.gWe().c+o
l=w.w===D.jv?"este mar helado":"el "+w.c
x=u.b.aO(new B.i(0,0,0+p,0+x.b))
x=B.ak(i,i,i,new A.fK("Qui\xe9n viv\xeda en "+l,s.EY(C.b.q((x.c-x.a)*0.044,32,54)),!0,!1,i),!1,i,i,i,!1,i,!1,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i)
p=j.f
p===$&&B.b()
k=y.p
p=B.cf(C.dU,B.a([x,new A.ap9(p,j.gayY(),i)],k),C.xj,C.U,i,C.L,10,24)
h=j.f?new B.hJ(new A.aaY(w,v,u,t,i),i):new A.abb(new A.b0K(h),i)
return B.ak(i,i,i,B.Eb(j.d,i,D.b4_,!1,B.a([new B.oS(new B.M(n,r.b,m,16),new B.hJ(p,i),i),new B.oS(new B.M(n,0,m,q),h,i)],k)),!0,i,i,i,!1,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,"Animales de la era",i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i)}}
A.ap9.prototype={
n(d){var x,w,v,u,t,s,r=null,q=d.ak(y.w).f,p=B.N(d,C.z,y.l).w.ax?C.t:C.aa,o=B.aL(26),n=B.a([],y.p)
for(x=this.c,w=0;w<2;++w){v={}
u=D.aqy[w]
v.a=v.b=null
t=u.a
v.b=t
s=u.b
v.a=s
n.push(new B.oR(s,new A.brg(v,this),new A.brh(v,this,p,q),C.f6,t===x,r,r,22,44,r))}return B.ak(r,r,r,new B.b4(new B.aq(C.eQ,r,r,o,r,r,C.w),C.V,new B.W(C.fq,B.cf(C.L,n,C.aP,C.U,r,C.L,0,0),r),r),!0,r,r,r,!1,r,!0,r,r,r,r,r,r,r,r,r,r,r,r,"Ver por",r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)}}
A.W5.prototype={
Z(){return new A.W6()}}
A.W6.prototype={
ga4v(){var x=this.e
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
x=B.am(d,C.x)
u=x==null?null:x.gai()
if(u==null)u=C.u
x=d.ak(y.D)
if(x==null)x=C.dc
return B.bl(new A.bbx(t,this,d.ak(y.w).f,u,x.w,v))},
ayV(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n=this,m={},l=n.a,k=l.c.p3,j=l.e
if(j)x=g>1.35?1:2
else x=Math.max(1,C.b.dr(d+e,186*Math.max(1,g)+e))
w=(j?11:14)+1
v=48*Math.max(1,g)
n.r=(d-e*(x-1))/x
m.a=0
u=B.aJ(y.o)
l=B.a([],y.bB)
for(t=B.bb(k,0,y.T),s=J.a3(t.a),t=t.b,r=new B.b5(s,t);r.p();){q={}
p=r.c
p=p>=0?new B.j(t+p,s.gC()):B.Y(B.ay())
q.a=q.b=null
q.b=p.a
q.a=p.b
l.push(new A.bbs(q,m,n,k,x,u,e,w,f,v,j).$0())}n.e=l
l=n.f=C.c.ez(n.ga4v(),0,new A.bbt())
t=j?172:196
n.w=Math.max(t,m.a)
if(j||l===0)return
o=Math.floor((n.a.f+e)/l-e)
if(o>=m.a)n.w=Math.min(n.w,o)}}
A.ae1.prototype={
n(d){var x,w,v,u=this,t={},s=d.ak(y.w).f,r=u.c,q=r.cx.a,p=s.a.CW,o=p[q<2?0:1],n=p[q<1?1:2]
p=u.f
x=p?11:14
w=p?10:12
t.a=t.b=null
v=A.bTU(s,r,u.e,p)
t.b=v.a
t.a=v.b
return B.bH(new A.b3m(t,u,o,n,x,w),null,r.c+". "+(A.a1F(r.ax)+". "+r.e),44,null,!1,u.w,18,C.ad,null)}}
A.aiL.prototype={
n(d){var x=this.c&&!B.N(d,C.z,y.l).w.ax?1:0
return B.hK(new A.bgS(),this.d,C.h3,C.cn,null,null,new B.aO(null,x,y.t),y.i)}}
A.arD.prototype={
aq(){this.aN()
$.cu.cq$.a.N(0,this.gd8())},
i(){$.cu.cq$.a.O(0,this.gd8())
this.aj()}}
A.a33.prototype={
Am(d){return this.aQX(d)},
aQX(a8){var x=0,w=B.F(y.H),v=this,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7
var $async$Am=B.G(function(a9,b0){if(a9===1)return B.C(b0,w)
for(;;)switch(x){case 0:a6=a8.ak(y.w).f
a7=B.iP(a8,!1).d
a7===$&&B.b()
a7=a7.gah().c.gac()
a7.toString
u=y.B
u.a(a7)
t=a8.gac()
t.toString
u.a(t)
u=B.c5(t.b8(a7),C.j)
t=t.gG()
s=u.a
u=u.b
r=u+t.b
q=v.e
p=a7.gG().b-q.d-r-6-8
o=u-q.b-6-8
q=v.d
n=(q.length+1)*44+12
m=p<Math.min(n,300)&&o>p
l=Math.min(n,420)
k=m?o:p
j=Math.min(l,k)
i=m?u-6-j:r+6
a7=a7.gG()
t=Math.max(s+t.a-s,200)
u=v.c
r=u==null?"":u
l=a6.a
k=B.E0(l.ch.v(0.96),C.F)
h=B.aL(18)
g=B.a([],y.gx)
for(f=B.a([""],y.s),C.c.E(f,q),q=f.length,e=y.ab,d=a6.b,l=l.ay,a0=0;a0<f.length;f.length===q||(0,B.p)(f),++a0){a1=f[a0]
a2=a1.length===0
a3=a2?"Busca tu ciudad":a1
if(a1===u)a2=l
else a2=a2?D.h2:C.n
a4=new B.P(!0,a2,null,null,null,null,14,C.bg,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,C.dt,null,null)
g.push(new B.Az(a1,44,D.aad,new B.bS(a3,null,d?B.aty().$1$textStyle(a4):a4,null,null,null,null,null,null,null,null,null,null),null,e))}x=2
return B.t(B.bVJ(C.bX,k,new B.a7(t,320,0,j),a8,12,r,g,C.od,null,new B.qw(s,i,a7.a-s-1,0),null,null,null,"\xbfD\xf3nde estaba tu ciudad?",C.W,new B.eU(h,D.Tj),C.ab,!1,y.N),$async$Am)
case 2:a5=b0
if(a5!=null&&a8.e!=null){a7=a5.length===0?null:a5
v.f.$1(a7)}return B.D(null,w)}})
return B.E($async$Am,w)},
n(d){var x=this,w=null,v=d.ak(y.w).f.a0S(14,C.bg),u=x.c,t=u==null,s=t?"Busca tu ciudad":"\xbfD\xf3nde estaba tu ciudad? "+u
if(x.r)return new A.Ri(s,D.abf,!t,!1,new A.awu(x,d),w)
return B.bH(new A.awv(u,v),w,s,44,w,!1,new A.aww(x,d),22,C.ad,w)}}
A.ae3.prototype={
a0(d,e){var x=new B.ab($.o().r,C.o,null,null,B.a([],y.v)),w=e.a
x.t(new B.a6(w,0))
x.t(new B.a6(w/2,e.b))
x.t(new B.bE())
w=B.n()
w.r=C.l.gl()
return d.av(x,w)},
aY(d){return!1}}
A.a4R.prototype={
V(){return"EraKind."+this.b}}
A.pU.prototype={
V(){return"EraLetters."+this.b}}
A.zJ.prototype={
V(){return"LabelKind."+this.b}}
A.t6.prototype={
V(){return"Habitat."+this.b}}
A.yH.prototype={
V(){return"Certainty."+this.b}}
A.Ao.prototype={
V(){return"Pattern."+this.b}}
A.oT.prototype={}
A.hG.prototype={}
A.Nd.prototype={}
A.aOO.prototype={}
A.tV.prototype={}
A.a4S.prototype={}
A.z_.prototype={}
A.fO.prototype={
gI(d){return this.ax}}
A.f2.prototype={
ga0K(){var x=this.cx
return x==null?C.c.ga6(this.CW):x},
gyF(){if(this.a!=="hoy"){var x=this.as
x=x!==540&&x!==690}else x=!1
return x}}
A.a7Y.prototype={
gfG(){var x,w=this,v=w.x
if(v===$){x=new A.bkF(w.w).bdm().az(w.c)
x.syB(w.r?C.pt:C.o)
w.x!==$&&B.ag()
w.x=x
v=x}return v}}
A.DM.prototype={}
A.a4N.prototype={
gaja(){var x=B.a([],y.s),w=this.c.h(0,"hoy")
w=w==null?null:new B.bh(w,B.K(w).j("bh<1>"))
if(w!=null)C.c.E(x,w)
return x},
aie(d){var x=this.a,w=C.c.d5(x,d)
return w<1?null:x[w-1]},
ajb(d,e){var x=e.a
x=x==="hoy"||x==="ultima-glaciacion"?"hoy":""+e.as
x=this.c.h(0,x)
return x==null?null:x.h(0,d)}}
A.a4M.prototype={
aoN(d,e){var x,w,v,u,t,s,r=this,q=r.c
if(q!=null)q.ao()
r.b.N(0,e.as)
q=d.a
x=C.c.d5(q,e)
w=B.a([],y.Y)
for(v=[x-1,x+1],u=0;u<2;++u){t=v[u]
if(t>=0&&t<q.length)w.push(q[t].as)}q=y.dD
s=B.a4(new B.ao(w,new A.aC2(r),q),q.j("T.E"))
if(s.length===0)return
r.c=B.bB(D.a8Q,new A.aC3(r,s))},
a6M(d){var x,w,v,u
this.b.N(0,d)
for(x=["r","c","t"],w=""+d,v=this.a,u=0;u<3;++u)v.eh("assets/eras/"+x[u]+C.e.f7(w,3,"0")+".webp").Sg()},
i(){var x=this.c
return x==null?null:x.ao()}}
A.aq3.prototype={
apn(d,e){var x,w,v,u,t
if(d.gag(0))return null
x=this.a
w=x.zt(d)
v=w.a
u=w.b
t=new B.c((d.c-d.a)*(1+Math.abs(x.a))/2,(d.d-d.b)*(1+Math.abs(x.b))/2).gbK()/d.gcB()
x=B.m7(v,u,0)
x.mo(t,t,1,1)
x.ek(-v,-u,0,1)
return x},
k(d,e){if(e==null)return!1
return e instanceof A.aq3&&e.a.k(0,this.a)},
gM(d){var x=this.a
return B.ai(x.gmJ(),x.gms(),x.gmK(),C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a)}}
A.Ez.prototype={
Z(){return new A.afX()}}
A.afX.prototype={
n(d){var x=null,w=this.a
w.toString
return B.EX(w.c,C.Q,Math.max(1,C.b.bR(w.d*B.N(d,C.bH,y.l).w.b/120))*120,x,new A.b7l(),!0,C.aT,C.kY,new A.b7m(this),!0,x,x,x)}}
A.MQ.prototype={
Z(){return new A.afW(B.H(y.N,y.b8))}}
A.afW.prototype={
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
r.r=u.gWs()
t=u.a
r.f=B.b2(t)===C.C||B.b2(t)===C.B
r.e=u.gcZ()
s=d.ak(y.w).f.a
this.d.u(0,s.a,new B.Cp(v,w))
return new A.zh(s,x.e,new A.b79(r,this),null)}}
A.agO.prototype={
n(d){var x,w,v=this,u=null,t=d.ak(y.w).f,s=v.r,r=400*s,q=B.N(d,C.z,y.l).w.ax,p=v.e,o=p?C.q:C.dn,n=p?D.BL:D.BH,m=v.f,l=y.p,k=B.S(B.a([new A.vu(n,52,!1,m,u),new B.b4(new B.aq(D.AR,u,u,B.aL(16),u,u,C.w),C.V,new B.W(D.a9S,new A.fK(v.c.c,t.ow(C.b.q(15*s,15,18),C.l,1.25,C.bg),!1,!1,u),u),u)],l),o,u,C.f,C.I,10,C.k)
o=p?C.T:C.al
n=m?1.05:1
x=q?C.t:C.cn
m=m?1:0.62
w=q?C.t:C.cm
n=B.e4(0,B.FL(o,B.yo(C.Q,B.hK(new A.bba(v,r/2+36*s,r),u,C.P,w,u,u,new B.aO(u,m,y.t),y.i),C.h3,x,n),r,r,u,u),u,0,0,0)
o=p?C.T:C.al
m=p?20*s:0
s=p?0:20*s
return B.aC(C.E,B.a([n,new A.U3(v.d,r*0.4,new B.bf(o,u,u,new B.W(new B.M(m,0,s,0),B.fU(B.bl(new A.bbb(k)),1.3),u),u),u)],l),C.v,C.aj,u)}}
A.U3.prototype={
n(d){return new B.d6(new A.b0C(this),this.e,this.c.gWn(),null)}}
A.x_.prototype={
n(d){var x,w,v,u,t,s,r,q,p=this.c
if(J.lP(p))return C.a5
x=A.ccp(p)
p=B.a([],y.p)
for(w=B.bb(x,0,y.dd),v=J.a3(w.a),w=w.b,u=new B.b5(v,w),t=this.d;u.p();){s=u.c
s=s>=0?new B.j(w+s,v.gC()):B.Y(B.ay())
r=s.b
q=r.b
s=s.a<x.length-1?",":""
p.push(new A.Sk(r.c,r.a,q.c,s,t,B.xe(q.e),null))}return new B.W(D.a9H,B.cf(C.L,p,C.aP,C.U,null,C.L,0,4),null)}}
A.Sk.prototype={
n(d){var x=this
return B.bH(new A.aXv(x,d.ak(y.w).f),null,x.d,30,null,!1,new A.aXw(x),8,C.ad,x.e)}}
A.md.prototype={
n(d){var x=null,w=d.ak(y.w).f,v=this.c,u=v.b,t=v.c,s=v.d,r=t==null||t===0?"":", hace "+A.Kq(t),q=s.length===0?11:6,p=w.pY(16,D.zh),o=B.a([],y.R)
if(u!=null)o.push(B.aX(x,x,x,x,x,x,x,x,x,w.ov(16,D.zh,C.cw),u+r+". "))
o.push(B.aX(x,x,x,x,x,x,x,x,x,x,v.a))
return new B.W(new B.M(0,0,0,q),B.S(B.a([B.fw(B.aX(o,x,x,x,x,x,x,x,x,p,x),x,x,x,x,x,x,x,x),new A.x_(s,D.h2,x)],y.p),C.q,x,C.f,C.I,0,C.k),x)}}
A.vt.prototype={
n(d){var x,w,v=this,u=null,t=d.ak(y.w).f,s=v.f,r=s===!0
if(r)x=C.n
else x=v.e?t.a.ay:u
w=x==null?C.n:C.dJ
s=s==null?C.ad:C.iV
return B.bH(new A.aC9(v,x,w,t),u,v.c,44,u,r,v.r,22,s,u)}}
A.vu.prototype={
n(d){var x=this,w=null,v=x.d,u=x.e,t=u?C.n:D.AR,s=x.f,r=B.cw(s?C.l:C.ji,1)
if(u)u=C.dJ
else u=s?C.H:C.l
return B.jg(new B.b4(new B.aq(t,w,r,w,w,w,C.br),C.V,B.cx(new A.pT(x.c,u,v*0.45,w),w,w),w),v)}}
A.mV.prototype={
V(){return"EraIcon."+this.b}}
A.pT.prototype={
n(d){var x,w=this,v=w.c.c
A:{if(v!=null){x=new B.e5(v,w.d,w.e,1.5,0,null)
break A}x=B.jg(D.Wc,w.e)
break A}return x}}
A.a4P.prototype={
n(d){var x=this.c?1:0,w=B.N(d,C.z,y.l).w.ax?C.t:C.b0
return B.hK(new A.aCd(this),this.e,C.h3,w,null,null,new B.aO(0,x,y.t),y.i)}}
A.IL.prototype={
n(d){var x=B.aL(this.c)
return B.mO(x,B.ld(this.d,x))}}
A.KF.prototype={
n(d){var x=this,w=null,v="Todas las eras",u=x.e,t={}
t.a=null
if(u!=null){t.a=u
return B.bH(new A.auu(t),w,v,44,x.d,!1,x.c,24,C.ad,w)}return B.fU(new A.IL(23,B.bH(new A.auv(),w,v,46,x.d,!1,x.c,23,C.ad,w),w),1.3)}}
A.Ri.prototype={
n(d){var x=this,w=x.f?C.iV:C.ad
return B.bH(new A.aTr(x),null,x.c,44,null,x.e,x.r,22,w,null)}}
A.a4O.prototype={
n(d){var x=this,w=null,v=x.c,u=v.a
if(B.b2(u)===C.C||B.b2(u)===C.B)v=x.aE9(d)
else{v=v.kZ(x.d)
v=B.fl(new A.IL(28,new B.W(D.aaW,B.ar(x.ag1(5,23,13,21),C.A,C.f,C.i,0,w),w),w),w,v)}return B.fU(B.aC(C.E,B.a([v],y.p),C.p,C.a1,w),1.3)},
aE9(d){var x=null,w=this.d===D.co?0:1,v=B.N(d,C.z,y.l).w.ax?C.t:C.js
return B.hK(new A.aCa(this),x,C.bY,v,x,x,new B.aO(x,w,y.t),y.i)},
ag1(d,e,f,g){var x,w,v,u,t,s=B.a([],y.p)
for(x=D.ayk.geN(),x=x.gaa(x),w=this.d;x.p();){v={}
u=x.gC()
v.a=null
t=v.a=u.a
s.push(new B.dN(1,C.aU,new A.apZ(t.c,u.b,t===w,g,d,0,e,f,new A.aCc(v,this),null),null))}return s}}
A.apZ.prototype={
n(d){var x=this
return B.bH(new A.bsQ(x),null,x.c,44,null,x.e,x.z,x.f,C.f5,null)}}
A.Cf.prototype={
n(d){var x,w=this,v=null,u=w.d,t=D.a3D.v(0.72*u),s=w.c,r=B.aL(s)
u=B.cw(C.lk.v(0.2*u),1)
x=B.N(d,C.z,y.l).w.ax?C.t:C.dq
return new B.b4(new B.aq(t,v,u,r,v,v,C.w),C.V,B.eg(w.f,C.v,v,v,C.P,new B.aq(C.n.v(w.e),v,v,B.aL(s),v,v,C.w),x,v,v,v,v,v,v),v)}}
A.aaf.prototype={
n(d){var x,w,v,u=null,t=this.c,s=t.ghE()
t=t.a
t=B.b2(t)===C.C||B.b2(t)===C.B?12:22
x=this.e?1:0
w=B.N(d,C.z,y.l).w.ax?C.t:C.aa
v=this.d
return B.bc(u,B.bL(B.h0(new B.b4(new B.aq(u,u,u,u,u,new B.cj(C.a4,C.a9,C.m,B.a([v.v(0.92),v.v(0)],y.W),D.av_,u),C.w),C.V,u,u),C.P,w,u,x),!0,u),s.d+t,u,0,0,0,u)}}
A.E7.prototype={
n(d){var x,w,v=null,u=this.c,t=u.a,s=B.b2(t)===C.C,r=u.gDX(),q=s?t.b-r.b+104:200
t=t.b
x=Math.min(q,t)
w=B.a([C.F.v(0)],y.W)
if(s)w.push(C.F.v(0.88))
w.push(C.F.v(s?1:0.72))
return B.bL(new B.bf(C.a9,v,v,new B.a8(1/0,x,new B.b4(new B.aq(v,v,v,v,v,new B.cj(C.a4,C.a9,C.m,w,s?B.a([0,168/q,(q-t+r.d)/q],y.n):v,v),C.w),C.V,v,v),v),v),!0,v)}}
A.rW.prototype={
gMt(){var x=this.b.a
return x},
gWn(){var x,w=this,v=w.d
if(v===$){x=B.a([w.b,w.c],y.A)
w.d!==$&&B.ag()
v=w.d=new B.cR(x)}return v},
b5E(d){var x,w,v,u,t,s,r,q,p=this.gMt()
if(p==null){x=this.c.x
x===$&&B.b()
return new B.pc(0,x)}w=p.a
v=p.d
u=p.e
t=p.f
if(t>0){s=0.34+d*0.075
r=A.po(t,s,s+0.4)
x=A.Km(r)
return new B.pc(1-C.aG.az(r),x)}if(u>0||w.a==="hoy")return new B.pc(1,0)
s=d*0.05
q=A.po(v,s,s+0.55)
return new B.pc(q*q*0.6,1-A.Km(q))}}
A.zh.prototype={
Z(){return new A.VV(null,null)},
i6(d,e){return this.e.$2(d,e)}}
A.VV.prototype={
gQV(){var x,w=this,v=w.d
if(v===$){x=B.cG(C.r3,null,C.aa,null,1,w)
w.d!==$&&B.ag()
w.d=x
v=x}return v},
gI6(){var x=this.e
x===$&&B.b()
return new A.rW(x,this.a.d,this.gQV())},
gBf(){var x,w,v,u,t,s=this.a.d.a
A:{if(s==null){x=null
break A}w=s.a
v=s.b
u=s.e
t=s.f
x=u>0||t>0||w.a==="hoy"?v:w
break A}return x},
aq(){var x,w=this
w.aN()
x=w.gBf()
w.e=x==null?w.a.c:x
w.f=w.gBf()!=null
w.r=w.gI6()
w.a.d.a_(w.gQU())},
aQ(d){var x,w,v=this
v.aZ(d)
x=d.d
if(v.a.d!==x){w=v.gQU()
x.U(w)
v.a.d.a_(w)
v.r=v.gI6()}if(v.gBf()==null){x=v.a.c
w=v.e
w===$&&B.b()
w=x.a===w.a
x=w}else x=!0
if(x)return
v.a.toString
x=v.c
x.toString
x=B.N(x,C.z,y.l).w
if(x.ax)return v.aac()
$.c8.t9(new A.b9L(v))},
aac(){var x=this
x.e=x.a.c
x.r=x.gI6()
x.gQV().m4(0)},
aEa(){var x,w=this,v=w.gBf(),u=v==null
if(u){x=w.e
x===$&&B.b()
x=x.a!==w.a.c.a}else x=!1
if(x)return w.R(w.gaab())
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
w.R(new A.b9K(w,v))},
i(){var x=this
x.a.d.U(x.gQU())
x.gQV().i()
x.awf()},
n(d){var x,w=this.a
w.toString
x=this.r
x===$&&B.b()
return w.i6(d,x)}}
A.vN.prototype={
n(d){return new B.d6(new A.aGU(this),this.e,this.c.gWn(),null)}}
A.a0D.prototype={
i(){var x=this,w=x.aT$
if(w!=null)w.U(x.gdt())
x.aT$=null
x.aj()},
bI(){this.c8()
this.bW()
this.du()}}
A.MS.prototype={
DH(){var x=this.b,w=null
if(x==null)x=w
else{x=x.gds().ax
if(x==null)x=w
else{x.f=4
x=4}}return x},
H_(){var x,w,v=this,u=null
if($.c8.p3$!==C.hr){x=v.b
if(x==null)x=u
else{x=x.gds().ax
x=x==null?u:x.grX()}v.y.sl(x)}else{x=v.y.a
w=v.b
if(w==null)w=u
else{w=w.gds().ax
w=w==null?u:w.grX()}if(!J.k(x,w)){x=$.c8
x.ok$.push(new A.aCe(v))
x.yn()}}},
jj(d){var x=this,w=x.b
if((w==null?null:w.gds().ax)!=null)return x.a9c(d)
x.xu()
x.a=d
x.S()
w=x.b
if(w!=null){w.ax=!0
w.iX()}},
fq(d,e){var x=this,w=C.b.q(e,1,3.4),v=new B.e3(C.b.q(d.a,-85,85),C.b.F(d.b+180,360)-180,C.b.q(w,1,24))
w=x.b
if((w==null?null:w.gds().ax)!=null)return x.a9c(v)
w=x.b
w=w==null?null:w.gwn()
if(w!==!0)return x.jj(v)
x.xu()
x.c=new B.akR(x.a,v)
x.d=0
x.w=-3
w=x.b
if(w!=null){w.ax=!0
w.iX()}},
yC(d){return this.fq(d,1)},
a9c(d){var x=this.b.gds().ax
if(x.y!=null)this.as=d
else x.c=d},
apT(d){var x=this,w=x.b
return(w==null?null:w.gds().ax)==null?x.jj(x.a.O1(x.JJ(d))):null},
xu(){var x=this
x.c=null
x.e=C.j
x.w=x.f=0},
JJ(d){var x=this.a.c
return C.b.q(x*d,1,Math.max(3.4,x))/this.a.c},
i(){var x,w=this
w.Q=!0
x=w.y
x.T$=$.ah()
x.L$=0
w.z.i()
w.bx()},
aEt(d,e,f,g,h){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=k.c
if(y.au.b(j)){x=j.a
w=j.b
v=Math.min((k.d+=d)/1.5,1)
u=v*v*(3-2*v)
if(v===1)k.c=null
t=x.a
s=x.b
r=C.b.F(w.b-s+180,360)
q=x.c
k.a=new B.e3(C.b.q(t+(w.a-t)*u,-85,85),C.b.F(s+(r-180)*u+180,360)-180,C.b.q(q+(w.c-q)*u,1,24))
k.S()}else if(!k.e.k(0,C.j)){p=Math.exp(-3.7*d)
k.a=k.a.D7(k.e.a4(0,(1-p)/3.7),g)
k.S()
t=k.e.a4(0,p)
k.e=t
if(t.gbK()<5)k.e=C.j}t=k.f
if(t!==0){o=t*Math.exp(-11*d)
n=k.f
m=Math.abs(o)<0.002?n:n-o
k.f=n-m
t=Math.exp(m)
s=k.r
k.a=k.a.O2(k.JJ(t),s,e,g)
k.S()}if(k.x)return
t=k.w+=d
if(!h||k.c!=null||t<=2.5)return
l=k.a
t=Math.min(d,0.1)
k.a=new B.e3(C.b.q(l.a,-85,85),C.b.F(l.b-t*2.2*24/f+180,360)-180,C.b.q(l.c,1,24))
k.S()}}
A.MR.prototype={
Z(){var x=null,w=B.a([],y.eu),v=$.ah()
return new A.Vt(new A.MT(w,new B.aY(D.v2,v,y.cj),C.u,v),B.cZ(!0,"EraGlobe",!0,!0,x,x,!1),C.M,B.aJ(y.q),x,x)}}
A.Vt.prototype={
gds(){var x,w,v,u=this,t=u.d
if(t===$){x=u.a.c.a
w=u.gAC()
v=$.ah()
u.d!==$&&B.ag()
t=u.d=new A.MV(x,w,D.ki,v)}return t},
gwD(){var x,w=this.e
if(w===$){x=y.q
w=this.e=new A.aC4(this.a.d,B.H(x,y.J),B.H(x,y.gl))}return w},
gwF(){var x=this.as
return x===$?this.as=this.a.w:x},
gAC(){var x,w=this.gwF()
A:{if(w!=null){x=w.a
x=new B.t5(x,x.k(0,C.aq)?0.42:0.47)
break A}x=new B.t5(this.a.r,0.455)
break A}return x},
gwn(){return this.a.Q&&!this.ay&&!this.ch},
aq(){var x,w,v,u=this
u.aw4()
x=u.jB(u.gaEv())
u.w!==$&&B.aV()
u.w=x
x=u.a
x.c.b=u
x.z.a_(u.gQX())
u.r.a_(u.gad1())
x=u.gds()
x.a_(u.gaEc())
w=u.a
x.y=w.x
x.f=w.as?1:0
v=u.gwF()
if(v!=null){x.r=v.b
x.x=x.w=0}u.f.iV(u.a.y)
u.wE()},
wE(){var x=0,w=B.F(y.H),v,u=this,t,s,r,q,p,o,n
var $async$wE=B.G(function(d,e){if(d===1)return B.C(e,w)
for(;;)switch(x){case 0:u.ch=!1
t=u.a.f
s=u.abM(t,u.gaFm())
r=u.gwD().Di(t)
if(u.a.c.z.a==null)u.J1()
x=3
return B.t(A.Vu(u.a.d,"eras"),$async$wE)
case 3:q=e
x=4
return B.t(r,$async$wE)
case 4:p=e
if(u.c==null){x=1
break}o=u.gds()
if(o.c!=null&&o.as!=null){v=p!=null&&u.a.f.a===t.a?u.qn():u.Cc()
x=1
break}if(q==null||p==null){u.Cc()
v=s===u.cx?u.a78():null
x=1
break}n=u.cy
if(n!=null)n.ao()
u.ch=!1
o.c=B.yJ(q.a,q.b,q)
o.iV(p)
o.S()
u.ax=!0
u.iX()
u.aEb()
if(u.a.f.a!==t.a)u.qn()
case 1:return B.D(v,w)}})
return B.E($async$wE,w)},
J1(){var x=0,w=B.F(y.H),v,u=this,t,s
var $async$J1=B.G(function(d,e){if(d===1)return B.C(e,w)
for(;;)switch(x){case 0:x=3
return B.t(A.Vu(u.a.d,"eras_sky"),$async$J1)
case 3:s=e
if(u.c==null){x=1
break}t=u.a.c.z
if(t.a==null)t.a=s==null?null:B.yJ(s.a,s.b,s)
u.Vi()
case 1:return B.D(v,w)}})
return B.E($async$J1,w)},
abM(d,e){var x=this,w=x.cy
if(w!=null)w.ao()
x.cy=B.bB(C.jq,new A.b7h(x,d,e))
return++x.cx},
a78(){var x=this,w=x.cy
if(w!=null)w.ao()
x.ch=!0
x.iX()
x.a.ax.$0()},
ab5(){var x=this,w=x.cy
if(w!=null)w.ao()
w=x.gds()
w.ay=null
w=w.ax
if(w!=null)w.e=!0
x.ax=!0
x.iX()
x.CW=!0
w=x.a
w.ay.$1(w.f)},
a6N(d){var x=$.a9
x.ok$.push(new A.b7c(this,d))
x.yn()
return x},
aEb(){return this.a6N(3)},
qn(){var x=0,w=B.F(y.H),v,u=this,t,s,r,q,p,o,n
var $async$qn=B.G(function(d,e){if(d===1)return B.C(e,w)
for(;;)switch(x){case 0:n=u.gds()
if(!(n.c!=null&&n.as!=null)){v=u.wE()
x=1
break}t=u.a.f
s=u.abM(t,u.gaOu())
u.a5P()
x=3
return B.t(u.gwD().Di(t),$async$qn)
case 3:r=e
if(u.c==null){x=1
break}q=t.a
if(u.a.f.a!==q){v=u.Cc()
x=1
break}if(r==null){v=s===u.cx?u.ab5():null
x=1
break}p=u.cy
if(p!=null)p.ao()
if(u.gwn()){u.a5P()
o=n.ax
if(o!=null)q=o.b.a===q
else q=!1
if(q){n.ay=r
o.d=!0}}else if(n.as!==r){n.a1C(r,u.a.Q)
u.a6O()}u.Cc()
if(!u.a.Q)n.S()
u.ax=!0
u.iX()
if(!u.CW){x=1
break}u.CW=!1
u.a.ay.$1(null)
case 1:return B.D(v,w)}})
return B.E($async$qn,w)},
a5P(){var x,w,v,u,t=this,s=t.a.f,r=t.gds(),q=r.ax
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
q.c=new B.e3(C.b.q(r.a,-85,85),C.b.F(r.b+180,360)-180,C.h.q(1,1,24))}}else if(x&&r.as.a.a!==s.a){w=t.a.c
x=r.as.a
v=w.a
u=w.as
if(u==null){u=w.c
u=u==null?null:u.b}if(u==null){u=s.dx
u=new B.e3(C.b.q(u.a,-85,85),C.b.F(u.b+180,360)-180,C.h.q(1,1,24))}r.m3()
r.ax=new A.b_3(x,s,u,v,D.aPh)
w.as=null
w.xu()
t.a6O()}t.ax=!0
t.iX()},
a6O(){var x=this
if(x.gwF()==null)return
x.as=null
x.z=x.gds().b
x.Q=0
x.at=2.2
if(!x.gwn())x.QW()},
Cc(){var x=this.gwD(),w=this.gds(),v=B.aJ(y.J),u=w.Q
if(u!=null)v.N(0,u)
u=w.as
if(u!=null)v.N(0,u)
w=w.ay
if(w!=null)v.N(0,w)
return x.bf7(0,v,this.a.f)},
bg(){var x,w=this
w.bU()
x=w.c
x.toString
x=B.N(x,C.z,y.l).w.ax
w.ay=x
if(x)w.QW()
w.ax=!0
w.iX()},
aQ(d){var x,w,v=this
v.aZ(d)
x=v.a
w=d.c
if(x.c!==w){v.a6P(w)
x=v.a
x.c.b=v}w=d.z
if(x.z!==w){x=v.gQX()
w.U(x)
v.a.z.a_(x)}x=v.a.y
if(x!==d.y)v.f.iV(x)
if(v.a.f.a!==d.f.a)v.qn()
if(v.a.as&&!d.as)v.f.bfo()
x=v.gds()
w=v.a
x.y=w.x
if(!w.r.k(0,d.r)){v.z=x.b
v.Q=0
if(x.w===1)v.at=0.9}if(v.ay||!w.Q)v.QW()
v.ax=!0
v.iX()},
i(){var x=this,w=x.cy
if(w!=null)w.ao()
x.a6P(x.a.c)
x.a.z.U(x.gQX())
w=x.w
w===$&&B.b()
w.i()
w=x.r
w.U(x.gad1())
w.i()
x.f.i()
x.gds().i()
x.gwD().i()
x.aw3()},
cW(){this.f.cW()
this.ax=!0
this.iX()},
a6P(d){if(d.b!==this)return
d.b=null
d.x=!1
d.xu()
d.H_()},
QW(){var x,w,v,u=this,t=u.a,s=t.as?1:0,r=t.Q?u.gds().ax!=null:u.gds().ghK(),q=u.gwF()==null&&u.gds().w<1
if(u.Q===1&&!q&&u.gds().f===s&&!r)return
u.Q=1
t=u.gds()
t.b=u.gAC()
t.f=s
if(q)t.w=1
if(r){x=u.a.c
w=t.ax
v=w!=null
if(v){x.a=w.c
x.S()}t.m3()
t.a=x.a
if(v)u.aai()
x.H_()}u.Vi()
t.S()},
ag5(d){var x,w,v,u,t,s,r=this,q=r.a.c.z,p=r.gds(),o=p.ax
if(r.y.gag(0))return
x=q.w
if(x<1)q.w=Math.min(x+d/1.25,1)
x=o==null
w=!x
if(w){v=o.gkt()
v=v>(o.gb4()===D.a7?0.12:0.4)&&!r.fy}else v=!1
if(v){v=r.fy=!0
u=q.w=0
q.y=o.gb4()!==D.a7?o.b.w===D.jv:v
v=B.a([],y.n)
for(t=o.b.ax,s=t.length;u<t.length;t.length===s||(0,B.p)(t),++u)v.push(0.35+0.65*t[u])
q.x=v}if(!w||o.y==null)r.fy=!1
q.b=p.a
w=p.b
v=r.y
q.c=new B.xG(w.a.aO(new B.i(0,0,0+v.a,0+v.b)).gal(),p.pE(v))
q.d=p.c!=null&&p.as!=null&&p.f===0?0.97:0
q.e=p.ga1W()
q.f=p.d
p=x?null:o.Q
q.r=-(p==null?0:p)*3.141592653589793/180
q.S()},
Vi(){return this.ag5(0)},
iX(){var x,w,v,u,t=this
if(t.a.Q)if(!t.ch){x=!0
if(!t.ax){w=!0
if(!(t.Q<1)){v=t.gds()
u=v.f
if(u===(t.a.as?1:0))if(!(v.c!=null&&v.as!=null&&v.ghK()))if(!(t.gwF()==null&&v.w<1)){v=t.a
if(!(v.c.z.w<1))if(!(!v.as&&t.f.ghK())){w=t.a.c
w=w.c!=null||!w.e.k(0,C.j)||w.f!==0}}}if(!w){w=t.gds()
w=w.c!=null&&w.as!=null&&!t.ay}else w=x}else w=x
x=w}else x=!1
else x=!1
w=t.w
w===$&&B.b()
if(x===(w.a!=null))return
if(x){t.x=null
w.h4()}else w.cf()},
aEx(){this.ax=!0
this.iX()},
aEw(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=m.x
if(l==null)l=d
x=(d.a-l.a)/1e6
m.x=d
m.ax=!1
l=m.Q
if(l<1){m.Q=Math.min(l+x/m.at,1)
l=m.gds()
w=m.z
if(w===$)w=m.z=m.gAC()
l.b=B.bME(w,m.gAC(),C.bY.az(m.Q))}v=m.a.as?1:0
l=m.gds()
u=l.f
l.f=u+C.b.q(v-u,-x/0.4,x/0.4)
if(m.gwF()==null&&l.w<1)l.w=Math.min(l.w+x/2.2,1)
t=m.a.c
if(l.ax==null&&!m.y.gag(0)){u=l.b
s=m.y
u=u.a.aO(new B.i(0,0,0+s.a,0+s.b)).gal()
s=l.pE(s)
r=l.c!=null&&l.as!=null&&!m.ay
q=l.as
q=q==null?null:q.a.z
t.aEt(x,u,q==null?24:q,s,r)}l.a=t.a
if(l.c!=null&&l.as!=null){if(!m.ay)l.d=l.d+Math.min(x,0.1)
u=l.ax
s=u==null
r=Math.min(x,0.1)
u=s?null:u.b.a
l.as7(r,u!==m.a.f.a)
if(!s){t.a=l.a
t.S()
if(l.ax==null)m.aai()
t.H_()}m.Cc()
if(x<=0.034||l.d<3)m.db=Math.max(0,m.db-1)
else if(++m.db>40&&l.e>0.5){l.e=Math.max(l.e*0.75,0.5)
m.db=0}if(!m.a.as&&!m.y.gag(0)){u=l.a
s=l.b
r=m.y
s=s.a.aO(new B.i(0,0,0+r.a,0+r.b)).gal()
r=l.pE(r)
q=m.y
p=m.a
o=p.z.a
if(o==null)o=C.ij
p=p.f
n=l.as
n=n==null?null:n.a.a
if(n===p.a){p=l.ax
if(p!=null)p=p.y!=null&&p.gkt()>0.45
else p=!0}else p=!1
m.f.bcO(x,u,s,o,r,p,q)}l.S()}m.ag5(x)
m.iX()},
aai(){var x,w,v,u,t=this,s=t.a.c
s.w=-1.5
if(t.gds().as.a.a!==t.a.f.a&&!t.CW)t.qn()
else{x=s.as
if(x instanceof B.e3){w=x.a
v=x.b
u=x.c
s.as=null
s.fq(new B.a2(w,v),u)}}},
aV6(){return this.R(new A.b7i())},
aEd(){var x,w=this,v=w.gds().as
v=v==null?null:v.a.a
x=w.fx
if(v!=(x==null?null:x.a))w.R(new A.b7d(w))},
GZ(d){var x=this.a.c
if(d)x.xu()
if(x.x===d)return
x.x=d
x.w=0
this.R(new A.b7f())},
aEi(d){var x=this.dy
if(x.a===0)this.fr=!1
x.N(0,d.gbC())
this.GZ(!0)},
aEk(d){var x=this.dy
x.O(0,d.gbC())
if(x.a===0)this.GZ(!1)},
aEq(d){this.GZ(!0)
this.dx=1
if(d.c>1)this.fr=!0},
aEs(d){var x,w,v,u,t,s=this,r=s.gds()
if(r.ax!=null)return
if(d.w>1)s.fr=!0
x=Math.max(d.d,0.01)
w=s.a.c
v=w.a
r.a=v
w.a=v.D7(d.a,r.pE(s.y))
w.S()
v=s.dx
u=r.b
t=s.y
u=u.a.aO(new B.i(0,0,0+t.a,0+t.b)).gal()
t=r.pE(t)
w.a=w.a.O2(w.JJ(x/v),d.c,u,t)
w.S()
s.dx=x
s.ax=!0
s.iX()},
aEo(d){var x,w,v=this
if(d.c>0)return
if(v.dy.a===0)v.GZ(!1)
x=v.fr
v.fr=!1
w=d.a.a.e1(0,2)
if(x||!v.gwn()||v.gds().ax!=null)return
if(w.gbK()<5)return
v.a.c.e=w
v.ax=!0
v.iX()},
aEm(d){var x,w,v,u,t,s,r,q,p=this
A:{x=y.ej.b(d)
if(x){w=Math.exp(-d.gjn().b*0.0015)
break A}if(y.bG.b(d)){w=d.gcZ()
break A}w=null
break A}if(w==null||p.gds().ax!=null)return
v=p.a.c
u=v.f
v.xu()
if(!p.gwn()||!x){x=d.gci()
t=p.gds()
s=t.b
r=p.y
s=s.a.aO(new B.i(0,0,0+r.a,0+r.b)).gal()
r=t.pE(r)
v.a=v.a.O2(v.JJ(w),x,s,r)
v.S()}else{q=v.a.c
v.f=C.b.q(u+Math.log(w),-Math.log(q),Math.log(Math.max(3.4/q,1)))
v.r=d.gci()}p.ax=!0
p.iX()},
aEg(d,e){var x,w,v,u,t,s=$.er.c4$
s===$&&B.b()
x=!0
if(!(e instanceof B.hY)){s=s.a
w=B.K(s).j("ax<2>")
if(!(new B.ax(s,w).A(0,C.e4)||new B.ax(s,w).A(0,C.er)))if(!(new B.ax(s,w).A(0,C.e6)||new B.ax(s,w).A(0,C.eu)))s=new B.ax(s,w).A(0,C.e5)||new B.ax(s,w).A(0,C.et)||this.gds().ax!=null
else s=x
else s=x}else s=x
if(s)return C.aC
v=this.a.c
u=new A.b7g(v)
A:{t=e.b
if(C.bw.k(0,t)){u.$2(0,9)
break A}if(C.bv.k(0,t)){u.$2(0,-9)
break A}if(C.c5.k(0,t)){u.$2(9,0)
break A}if(C.c4.k(0,t)){u.$2(-9,0)
break A}if(C.pd.k(0,t)||C.vh.k(0,t)||C.pf.k(0,t)){v.apT(1.2)
break A}if(C.pe.k(0,t)||C.pg.k(0,t)){v.apT(0.8333333333333334)
break A}return C.aC}return C.b_},
n(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l=n.a
l.toString
x=l.f
w=l.as
v=l.y
u=A.z3(d,x)
t=n.fx
if(t==null)t=x
l=B.a([],y.s)
for(s=v.length,r=t.a===x.a,q=0;q<v.length;v.length===s||(0,B.p)(v),++q){p=v[q]
if(r)o=p.c!=null||p.d
else o=!1
if(o)l.push(p.a)}l=C.c.aC(l,", ")
return B.bL(new B.h5(w,new B.ch(w,B.ak(m,m,m,B.cX(!1,m,B.bl(new A.b7k(n,u)),m,m,m,n.r,!0,m,m,m,n.gaEf(),m,m),!0,m,m,m,!1,m,!0,m,m,m,m,m,m,m,m,m,m,m,m,"Globo: "+t.b+". Las flechas lo giran.",m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,l),m),m),w,m)},
aEe(d,e,f){var x,w,v=this,u=B.A(f).ok.z
u=u==null?null:u.d
x=B.am(f,C.x)
x=x==null?null:x.gai()
if(x==null)x=C.u
w=v.f.b6s(e,u,x,C.b.q(d.a*0.38,120,320))
if(!d.k(0,v.y)){v.y=d
v.Q=1
v.gds().b=v.gAC()
v.Vi()
u=v.gwD()
u.b=B.b2(d)===C.C||B.b2(d)===C.B?3:4}else if(!w)return
v.ax=!0
v.iX()},
aEu(d,e){var x,w=this,v=null,u=w.a.c.x?G.Qv:C.iU,t=w.gaEj(),s=w.gds(),r=y.p
s=B.a([new B.cB(B.br(v,v,v,new A.a4Q(w.a.e,s,B.N(d,C.bH,y.l).w.b,s),C.M),v)],r)
if(!w.a.as){x=w.f
C.c.E(s,B.a([new B.cB(B.br(v,v,v,new A.a4T(x,x),C.M),v),new A.a4U(x,v)],r))}if(w.r.giG()&&B.F7(d))s.push(B.bL(new B.b4(new B.aq(v,v,B.cw(e.a.ay,2),v,v,v,C.w),C.V,v,v),!0,v))
return B.en(B.im(C.bs,B.eJ(C.a0,B.aC(C.E,s,C.p,C.aj,v),C.ay,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,v,w.gaEn(),w.gaEp(),w.gaEr(),v,v,v,v,v,v,v,new A.b7j(w),v,v),t,w.gaEh(),v,v,v,w.gaEl(),t),u,v,v,v,v)}}
A.a0t.prototype={
i(){var x=this,w=x.aT$
if(w!=null)w.U(x.gdt())
x.aT$=null
x.aj()},
bI(){this.c8()
this.bW()
this.du()}}
A.a0u.prototype={
aq(){this.aN()
$.cu.cq$.a.N(0,this.gd8())},
i(){$.cu.cq$.a.O(0,this.gd8())
this.aw2()}}
A.vv.prototype={
i(){var x,w=this,v=B.a([w.b,w.c,w.d],y.L),u=w.e
if(u!=null)v.push(u)
u=v.length
x=0
for(;x<v.length;v.length===u||(0,B.p)(v),++x)v[x].i()}}
A.aC4.prototype={
Di(d){return this.b72(d)},
b72(d){var x=0,w=B.F(y.m),v,u=this,t,s,r,q,p
var $async$Di=B.G(function(e,f){if(e===1)return B.C(f,w)
for(;;)switch(x){case 0:r=u.c
q=d.as
p=r.O(0,q)
if(p!=null){r.u(0,q,p)
v=p
x=1
break}r=u.d
t=r.h(0,q)
if(t==null){t=u.wG(d)
r.u(0,q,t)}x=3
return B.t(t,$async$Di)
case 3:s=f
if(r.h(0,q)===t)u.ala(d)
v=s
x=1
break
case 1:return B.D(v,w)}})
return B.E($async$Di,w)},
ala(d){var x=this.d.O(0,d.as)
return x==null?null:B.aEj(x,y.m)},
wG(d){return this.aNE(d)},
aNE(a6){var x=0,w=B.F(y.m),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
var $async$wG=B.G(function(a7,a8){if(a7===1){t.push(a8)
x=u}for(;;)switch(x){case 0:h=a6.as
g=C.e.f7(""+h,3,"0")
f=y.eT
e=h===0?s.a9w("luces").cL(new A.aC6(),new A.aC7(),f):B.dJ(null,f)
d=null
u=4
r=B.a([],y.c7)
for(f=["r","c","t"],p=0;p<3;++p){q=f[p]
J.e9(r,s.a9w(B.y(q)+B.y(g)))}x=7
return B.t(B.eb(r,new A.aC8(),!1,y.I),$async$wG)
case 7:d=a8
u=2
x=6
break
case 4:u=3
a0=t.pop()
x=8
return B.t(e,$async$wG)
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
r=J.aU(n)
f=r.gI(n)===3
m=null
l=null
if(f){k=r.h(n,0)
m=r.h(n,1)
l=r.h(n,2)}else k=null
if(!f)throw B.u(B.aI("Pattern matching error"))
a1=A
a2=a6
a3=k
a4=m
a5=l
x=9
return B.t(e,$async$wG)
case 9:j=new a1.vv(a2,a3,a4,a5,a8)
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
return B.E($async$wG,w)},
a9w(d){return A.atj(new A.aC5(this,d),y.I)},
bf7(d,e,f){var x,w,v,u,t,s,r,q=this.c
if(q.a<=this.b)return
x=B.a4(new B.d_(q,B.K(q).j("d_<1,2>")),y.bz)
w=x.length
v=f.as
u=0
for(;u<x.length;x.length===w||(0,B.p)(x),++u){t=x[u]
s=t.a
r=t.b
if(q.a<=this.b)return
if(!e.A(0,r))t=J.k(s,v)
else t=!0
if(t)continue
q.O(0,s)
r.i()}},
i(){var x,w
this.e=!0
for(x=this.c,w=new B.da(x,x.r,x.e);w.p();)w.d.i()
x.a5(0)}}
A.MV.prototype={
ghK(){var x=this,w=!0
if(!(x.at<1||x.ax!=null))if(!x.ga7I()){w=x.z
w=w!==(x.y?1:0)}return w},
ga7I(){return this.x<1&&this.w>0},
ga3_(){var x=this.Q
if(x==null){x=this.as
x.toString}return x},
ga3O(){var x=this.ay
if(x==null){x=this.as
x.toString}return x},
pE(d){var x=this.b.jP(d,this.a.c),w=this.ax
w=w==null?null:w.gcZ()
return x*(w==null?1:w)},
ga1W(){var x,w,v,u,t=this
if(t.w>=1)return D.ki
x=A.aOR(t.r,D.ki)
w=Math.sqrt(A.PT(x,x))
v=Math.atan2(w,A.PT(t.r,D.ki))
if(w<0.001)return D.ki
u=C.bY.az(t.w)
return A.bO8(t.r,A.a8p(x,v/w),u)},
a1C(d,e){var x,w=this
w.ay=w.ax=null
x=w.as
if(d===x||x==null||!e){w.as=d
w.m3()}else{w.Q=x
w.as=d
w.at=0}},
iV(d){return this.a1C(d,!1)},
m3(){var x,w=this
if(w.ax!=null){x=w.ay
w.as=x==null?w.as:x}w.Q=w.ay=w.ax=null
x=w.at=1
w.z=w.y?x:0},
as7(d,e){var x,w,v=this,u=v.z,t=v.y,s=t?1:0
u+=(s-u)*Math.min(1,d*6)
v.z=u
if(Math.abs(u-(t?1:0))<0.003)v.z=t?1:0
u=v.at
if(u<1){u=Math.min(u+d/0.35,1)
v.at=u
if(u===1){v.Q=null
v.x=1}}x=v.ax
if(x==null){if(v.ga7I())v.x=Math.min(v.x+d/1.2,1)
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
this.bx()}}
A.a4Q.prototype={
a0(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this
if(e.gag(0))return
x=k.c
if(x.c!=null&&x.as!=null)k.aEy(d,e)
if(x.c!=null&&x.as!=null&&x.ax==null&&k.b.length!==0){w=x.b.a.aO(new B.i(0,0,0+e.a,0+e.b)).gal()
v=x.pE(e)
$.o()
u=B.n()
u.r=C.hY.gl()
for(t=k.b,s=t.length,r=w.a,q=w.b,p=d.a,o=0;o<t.length;t.length===s||(0,B.p)(t),++o){n=t[o]
m=x.a.fC(n)
if(m.c>0){l=u.Y()
p.drawCircle(r+m.a*v,q+-m.b*v,2.4,l)
l.delete()}}}x=x.f
if(x>0){$.o()
t=B.n()
t.r=B.rK(0,0,0,0.55*x).gl()
d.b9(new B.i(0,0,0+e.a,0+e.b),t)}},
aEy(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this.c,j=k.c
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
p=new B.i(0,0,0+t.a,0+t.b).bu(u)
u=0+e.a
t=0+e.b
o=B.cP(k.b.a.aO(new B.i(0,0,u,t)).gal().a4(0,s),k.pE(e)*s*1.42).bu(1).eq(p)
n=new B.i(Math.floor(o.a),Math.floor(o.b),Math.ceil(o.c),Math.ceil(o.d))
if(n.gag(0))return
this.aFs(j,e,s,w)
k=d.a
J.aj(k.save())
k.clipRect(B.ba(new B.i(0,0,u,t)),$.dd()[1],!0)
d.a1(1/x)
if(q)B.Db(d,n,j)
else{m=x/s
l=B.aGE(B.qg(m,m,1).a,C.eo)
x=$.o()
u=B.n()
u.sko(r===0?l:x.Kn(B.q6(r,r,null),l))
d.dC(n,u)
B.Db(d,n,j)
k.restore()}k.restore()},
aFs(d,e,f,g){var x,w,v,u,t,s=this.c,r=s.ga3_(),q=s.ga3O()
for(s=B.bb(this.bb7(e,f,g),0,y.i),x=J.a3(s.a),s=s.b,w=new B.b5(x,s),v=d.d;w.p();){u=w.c
u=u>=0?new B.j(s+u,x.gC()):B.Y(B.ay())
t=v.toTypedArray()
t.$flags&2&&B.V(t)
t[u.a]=u.b}s=q.d
x=r.e
if(x==null)x=q.e
if(x==null)x=s
x=B.bb(B.a([r.b,r.c,r.d,q.b,q.c,s,x],y.L),0,y.I)
s=J.a3(x.a)
x=x.b
w=new B.b5(s,x)
while(w.p()){v=w.c
v=v>=0?new B.j(x+v,s.gC()):B.Y(B.ay())
d.FD(v.a,v.b,C.eo)}},
bb7(a6,a7,a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5={}
a5.a=a5.b=null
x=this.c
w=a5.b=x.a
v=x.b
a5.a=x.ax
u=x.ga1W()
t=x.ga3_()
s=x.ga3O()
r=v.a.aO(new B.i(0,0,0+a6.a,0+a6.b)).gal()
q=x.pE(a6)
p=w.a*3.141592653589793/180
o=w.b*3.141592653589793/180
n=new A.aCi(this)
m=new A.aCf(a5,s,t)
l=x.w
k=1-C.dX.az(l)
l=C.dX.az(Math.min(l*3.6,1))
j=new A.aCg(a5)
i=new A.aCh(this)
h=y.n
g=B.a([r.a*a7,r.b*a7,q*a7,q*a8,Math.sin(p),Math.cos(p),Math.sin(o),Math.cos(o)],h)
C.c.E(g,B.a([u.a,u.b,u.c],h))
for(f=0;f<3;++f){e=D.aoL[f]
g.push(e+(D.asK[f]-e)*k)}g.push(C.b.F(x.d,1000))
g.push(x.at)
C.c.E(g,B.a([n.$1(t),n.$1(s)],h))
C.c.E(g,B.a([m.$1(t),m.$1(s)],h))
e=t.a
C.c.E(g,e.at)
d=s.a
C.c.E(g,d.at)
C.c.E(g,e.ax)
C.c.E(g,d.ax)
C.c.E(g,B.a([1-l,j.$2(1.7,2.8),j.$2(3.5,7)],h))
C.c.E(g,B.a([i.$1(t),i.$1(s)],h))
l=a5.a
if(l==null)C.c.E(g,$.bWs())
else{a0=l.gb4()===D.a7
a1=a0?0:Math.abs(l.Q)*3.141592653589793/180/55
a2=x.e<0.75?3:7
e=a0?2:1
if(a0)d=l.glJ()
else{d=l.r
d=A.iD(A.dg(d,0,l.gb4()===D.a7?0.6:0.45))
a3=l.r
d=0.5*d*A.dg(a3,0,l.gb4()===D.a7?0.6:0.45)*(1-A.iD(A.dg(l.gkt(),0,0.62)))}e=B.a4(B.a([e,d],h),y.i)
d=l.grX().gt1()
C.c.E(e,B.a([d,A.iD(l.gb4()===D.a7?A.dg(l.glJ(),0.1,0.95):A.dg(l.glJ(),0.2,0.8))],h))
C.c.E(e,l.gb5u())
C.c.E(e,B.a([a1,C.b.q(Math.ceil(a1/0.012),1,a2)],h))
C.c.E(e,l.b.w===D.jv?D.au6:D.arc)
C.c.E(e,l.gb8Y())
C.c.E(e,l.gb4()===D.a7?B.a([-0.3+1.75*A.iD(A.dg(l.glJ(),0,0.8)),A.CS(l.glJ(),0.05,0.25,0.8,1)],h):D.amI)
a4=l.at
C.c.E(e,(a4===$?l.at=A.c3x(l.a.as*31+l.b.as):a4).b9K(l))
C.c.E(g,e)}return g},
aY(d){return d.b!==this.b||d.c!==this.c||d.d!==this.d}}
A.MU.prototype={
n(d){var x=this.c
return new A.zh(x.d,x.b.y,this.gaEz(),null)},
aEA(a9,b0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8={}
a8.a=a8.b=a8.c=a8.d=null
x=a6.d
w=a8.d=x.gDX()
v=x.a
u=B.b2(v)===C.C||B.b2(v)===C.B
a8.c=u
t=a8.b=B.b2(v)===C.C
s=B.b2(v)===C.B
a8.a=s
r=x.gcZ()
q=x.ghE()
p=x.gmd().a
v=w.c
o=w.a
n=v-o
m=w.d
l=Math.max(n,x.b9S(m-44)-o)
k=t&&m-w.b>=168&&x.c===1&&n>=330
if(!k)j=u||a6.aSZ(a9)>l
else j=!1
i=w.b
h=m-i
g=h*0.72
f=u?n:C.b.q(x.Za(m-g,10)-o,n,360)
m=u?14:C.b.q(16*r,15,18)
e=u?23:C.b.q(29*r,21,32)
if(s)d=15
else d=t?17:19
a0=u?16:C.b.q(18*r,16,20)
a1=2*p.a-v
a8.e=a8.f=null
a2=a6.aAA(b0,j)
a8.f=a2.b
a8.e=a2.a
v=new A.aCA(a8)
m=B.bl(new A.aCz(a8,a6,b0,new B.alW([a0,e,d,m]),g,f,k,j))
e=u?n:l
d=t?D.a9R:C.aq
a0=k?6:12
a3=y.p
m=B.a([B.b3(new B.a8(f,a7,m,a7),1)],a3)
if(k){a4=B.a([],a3)
a5=a8.f
if(a5!=null)a4.push(a5)
a4.push(a8.e)
m.push(B.cx(B.dE(C.Q,B.ar(a4,C.r,C.f,C.I,10,a7),C.aD),a7,a7))}if(!a8.c)m.push(v.$1(l))
o=B.a([B.bc(a7,new B.W(d,B.S(m,C.q,a7,C.f,C.i,a0,C.k),a7),h,a7,o,a7,i,e)],a3)
if(a8.a){a8=Math.max(0,q.c-a1)
v=v.$1(l)
o.push(B.bc(a7,B.S(B.a([v,A.bHh(a6.c.ga07()?A.bSx(a6.f,!1,C.p_):C.a5,!1,a7)],a3),C.q,a7,C.f,C.i,0,C.k),a7,a7,a1,a7,p.b-22,a8))}o.push(new A.MW(a6.c.b,x,a7))
return B.aC(C.E,o,C.p,C.a1,a7)},
aSZ(d){var x,w,v,u,t=d.ak(y.D)
if(t==null)t=C.dc
x=t.w.bl(d.ak(y.w).f.a0S(14,C.bg))
t=B.am(d,C.x)
w=t==null?null:t.gai()
t=new A.aCD(x,w==null?C.u:w)
v=B.a(["Busca tu ciudad"],y.s)
C.c.E(v,this.c.a.gaja())
u=new B.as(v,t,y.dh).bw(0,C.b5)
return t.$1("Ver el calor")+u+136+8},
aAA(d,e){var x,w,v=this,u=null,t="Ver el calor",s=new A.aCB(v,d)
if(!d.a.gyF())x=u
else{x=v.c
w=x.gbeT()
x=x.y
x=s.$2(2,e?new A.Ri(t,D.BK,x,!0,w,u):new A.vt(t,D.BK,!1,x,w,u))}w=v.c
return new B.akF(s.$2(3,new A.a33(w.w,w.a.gaja(),v.d.b,new A.aCC(v),e,u)),x)}}
A.a06.prototype={
Z(){return new A.a07()}}
A.a07.prototype={
cW(){return this.d=null},
ahU(d){return d.Ol(this.a.r.a[3],1.3,C.bg).f3(C.l,this.a.w)},
aEB(d,e,f){var x,w,v,u,t,s,r,q,p=this,o={}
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
o.d=t.gyF()
s=p.c.ak(y.D)
r=new A.bv2(o,p,new A.bv1((s==null?C.dc:s).w,e),d,f)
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
p=w.ga07()
o=v.a
n=b0.ak(y.w).f
m=B.am(b0,C.x)
l=m==null?a8:m.gai()
if(l==null)l=C.u
k=A.ccu(o,x.e===C.X)
m=a7.a
j=s==null
i=new B.Yv([o,k,n.b,x.x,m.y,l,m.r,j])
if(!i.k(0,a7.d)){a7.d=i
a7.aEB(n,l,k)}m=new A.bv3(a9)
h=o.a==="hoy"?"Aqu\xed y ahora":"Hace "+A.Kq(o.y)
h=m.$1(new A.fK(h,a7.ahU(n),!0,!1,a8))
g=r==null
if(!g)f=new A.n2(a9.b,r,D.Rn)
else if(q!=null){e=A.ccs(q,a7.a.c.a.ajb(q,o),o)
d=a7.a
a0=d.at||C.e.cc(e,q)?e:q+": "+e[0].toLowerCase()+C.e.bT(e,1)
f=B.ak(a8,a8,a8,m.$1(new A.fK(a0,n.zO(d.r.a[0],1.32).f3(C.l,a7.a.w),!0,!1,a8)),!0,a8,a8,a8,!1,a8,!1,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,D.b1L,a8,a8,!0,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8)}else{d=a7.e
d===$&&B.b()
f=m.$2$key(new A.fK(o.e,n.a1g(d,1.2,C.ai).f3(C.l,a7.a.w),!0,!1,a8),D.b24)}d=u?C.r:C.q
a0=j?6:0
a1=y.p
a2=B.a([],a1)
if(t!=null)a2.push(t)
a3=u?C.Q:C.T
a2.push(B.b3(new B.bf(a3,a8,a8,new A.vN(v,0,h,a8),a8),1))
if(!j)a2.push(s)
j=B.a([new B.W(new B.M(0,0,0,a0),B.ar(a2,C.r,C.f,C.i,8,a8),a8),new A.vN(v,1,A.bHh(f,u,a8),a8)],a1)
a4=o.db
if(a4!=null){h=g
a5=a4}else{a5=a8
h=!1}if(h)j.push(new A.vN(v,2,new B.W(C.jt,m.$1(new A.fK(a5,n.zJ(14,1.35).f3(C.l,a7.a.w),!0,!1,a8)),a8),a8))
if(a7.a.ax&&p)a9=A.bSx(a9.b,a9.a,x.w)
else a9=k.length===0||!g||q!=null?C.a5:new B.W(C.jt,m.$1(new A.fK(k,n.zJ(14,1.35).f3(C.l,a7.a.w).aP(C.cb),!1,!1,a8)),new B.au(k,y.O))
j.push(new A.vN(v,2,A.bHh(a9,u,new B.au(o,y.dO)),a8))
a6=B.S(j,d,a8,C.f,C.I,0,C.k)
a9=u?C.ar:C.ae
x=a7.f
x===$&&B.b()
return E.Mi(new B.a8(x,a8,a6,a8),a8,a9)}}
A.afk.prototype={
n(d){var x,w=null,v=d.ak(y.w).f.Ok(13,C.l,1.3).ed(this.c),u=B.aL(4),t=y.p,s=B.a([],t)
for(x=0;x<3;++x)s.push(new B.ce(1,C.ak,new A.fK(D.ane[x],v,!1,!1,w),w))
return new B.ch(!0,new B.bt(C.yb,B.S(B.a([new B.a8(1/0,8,new B.b4(new B.aq(w,w,w,u,w,D.amu,C.w),C.V,w,w),w),B.ar(s,C.r,C.jZ,C.i,0,w)],t),C.r,w,C.f,C.I,4,C.k),w),w)}}
A.asK.prototype={
aq(){this.aN()
$.cu.cq$.a.N(0,this.gd8())},
i(){$.cu.cq$.a.O(0,this.gd8())
this.aj()}}
A.pV.prototype={}
A.p9.prototype={}
A.MT.prototype={
ghK(){return C.c.bf(this.a,new A.aCn())},
b6s(d,e,f,g){var x=this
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
iV(d){var x,w,v,u,t,s,r=this.a,q=B.a4(r,y.M)
C.c.a5(r)
for(x=d.length,w=0;w<d.length;d.length===x||(0,B.p)(d),++w){v=d[w]
u=C.c.hJ(q,new A.aCw(v))
t=u<0?new A.p9(v,C.j,C.av):C.c.n7(q,u)
t.a=v
t.z=!1
r.push(t)}for(x=q.length,w=0;w<q.length;q.length===x||(0,B.p)(q),++w){s=q[w]
if(s.f>0){s.z=!0
r.push(s)}else{t=s.b
if(t!=null)t.i()}}},
bfo(){var x,w,v,u
for(x=this.a,w=x.length,v=0;v<w;++v){u=x[v]
u.f=u.r=0
u.w=u.x=!1}},
bcO(a8,a9,b0,b1,b2,b3,b4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=this,a6=y.M,a7=B.H(a6,y.i)
for(x=a5.a,w=x.length,v=b0.a,u=b0.b,t=0;t<x.length;x.length===w||(0,B.p)(x),++t){s=x[t]
r=a9.fC(s.a.b)
q=r.c
a7.u(0,s,q)
s.c=new B.c(v+r.a*b2,u+-r.b*b2)
s.e=C.b.q((q-0.3)*5,0,1)}p=new A.aCt(b1)
o=new A.aCr(b3,a7)
w=B.af(x).j("ao<1>")
n=B.a4(new B.ao(x,new A.aCo(),w),w.j("T.E"))
C.c.cj(n,new A.aCp(a7))
w=y.f3
m=B.H(a6,w)
for(a6=n.length,t=0;t<n.length;n.length===a6||(0,B.p)(n),++t){s=n[t]
l=B.cP(s.c,8)
v=o.$1(s)&&p.$2(l,C.ij)
s.w=v
if(v)m.u(0,s,l)}a6=y.x
k=B.a([],a6)
for(v=n.length,u=m.$ti,j=u.j("Fm<1,2>"),t=0;t<n.length;n.length===v||(0,B.p)(n),++t){s=n[t]
i=B.a([],a6)
for(h=new B.Fm(m,m.r,m.e,j);h.p();){g=h.d
f=g.a
e=g.b
if(f!==s)i.push(D.a9A.aO(e))}d=B.bF5(k,i,w)
i=a5.QY(s).b
a0=i.c
a1=Math.max(22,i.a.c.gb1())
i=new A.aCu(s,a0,s.c.b-a1/2,a1)
h=new A.aCs(i,b4,p,d)
if(s.r===0)s.y=!1
g=s.w&&h.$1(s.y)
s.x=g
if(s.w&&!g&&h.$1(!s.y)){s.y=!s.y
s.x=!0}i=i.$1(s.y)
s.d=i
if(s.x)k.push(i)}C.c.E(k,new B.ax(m,u.j("ax<2>")))
for(a6=x.length,w=b4.a-6,t=0;v=x.length,t<v;x.length===a6||(0,B.p)(x),++t){s=x[t]
if(s.a.c==null)continue
a2=a5.QY(s)
v=s.c
u=a2.b
j=u.c
a3=s.d=B.d3(new B.c(v.a,v.b-4),Math.max(22,u.a.c.gb1()),j)
v=o.$1(s)&&a3.a>=6&&a3.c<=w&&p.$2(a3,k)
s.x=s.w=v
if(v)k.push(a3)}a4=new A.aCv(a8/0.25)
for(t=0;t<x.length;x.length===v||(0,B.p)(x),++t){s=x[t]
s.f=a4.$2(s.f,s.w)
s.r=a4.$2(s.r,s.x)}C.c.dU(x,new A.aCq())
a6=B.a([],y.u)
for(w=x.length,t=0;t<x.length;x.length===w||(0,B.p)(x),++t){s=x[t]
if(s.w&&s.a.e!=null)a6.push(s.a)}x=a5.b
if(!B.d8(a6,x.a))x.sl(a6)
a5.S()},
QY(d){var x=d.b
return x==null?d.b=new A.aCm(this,d).$0():x},
aED(d){var x,w,v,u,t,s,r,q,p
for(x=this.a,w=x.length,v=d.a,u=d.b,t=u.a,u=u.b,s=0;s<w;++s){r=x[s]
q=r.a
if(q.a===v){q=q.b
q=!(t===q.a&&u===q.b)}else q=!0
if(q)continue
p=B.d3(r.c,44,44)
return r.x?p.h8(r.d):p}return null},
aEC(d){var x,w,v,u,t,s,r=this
for(x=r.a,w=x.length,v=0;u=x.length,v<u;x.length===w||(0,B.p)(x),++v){t=x[v]
if(t.a.c==null||t.r===0)continue
A.bEW(d,t.d,t.r*t.e,new A.aCj(r,d,t))}for(v=0;v<x.length;x.length===u||(0,B.p)(x),++v){t=x[v]
w=t.a
if(w.c!=null||t.f===0)continue
s=t.c
A.bEW(d,B.cP(s,w.d?28:9),t.f*t.e,new A.aCk(r,d,t))
w=t.r
if(w===0)continue
A.bEW(d,t.d,w*t.e,new A.aCl(r,d,t))}},
a6Q(d,e){var x,w,v,u=this.QY(e),t=e.a.c
if(t!=null){x=this.c.a.as===690||t===D.uC
t=e.d.gal()
w=u.b
v=w.c
v=B.eK(B.d3(t,w.a.c.gb1()+3,v+12),C.hp)
$.o()
w=B.n()
w.r=(x?D.a6A:D.Xj).gl()
d.ck(v,w)}t=e.d
u.a0(d,new B.c(t.a,t.gal().b-u.b.a.c.gb1()/2))},
i(){this.cW()
var x=this.b
x.T$=$.ah()
x.L$=0
this.bx()}}
A.a4T.prototype={
a0(d,e){return this.b.aEC(d)},
aY(d){return d.b!==this.b}}
A.a4U.prototype={
n(d){return new B.hg(this.c.b,new A.aCF(this),null,null,y.cG)}}
A.bix.prototype={
a_0(d){var x,w,v,u,t,s,r,q,p,o,n=this
for(x=J.a3(n.e),w=y.cq,v=n.d;x.p();){u=x.gC()
t=v.aED(u)
if(t==null)t=C.av
s=t.a
r=t.c-s
q=t.b
p=t.d-q
o=n.b.h(0,u)
o.cm(new B.a7(r,r,p,p),!0)
if(o.fy==null)B.Y(B.aI("RenderBox was not laid out: "+B.U(o).m(0)+"#"+B.bV(o)))
u=n.b.h(0,u).b
u.toString
w.a(u).a=new B.c(s,q)}},
hf(d){return d.d!==this.d||d.e!==this.e}}
A.o9.prototype={
V(){return"EraView."+this.b}}
A.o8.prototype={
Nw(d,e){var x,w,v=null,u=this.a.x
A:{if(D.BN===u){x=D.aHv
break A}if(D.BO===u){x=D.aLK
break A}if(D.u8===u){x=D.aGe
break A}x=D.aFa
break A}w=B.i6(v,v,C.l,v,v,v,v,v,v,v,v,d,v,v,x.a,v,e,!0,v,x.b*d,v,v,v,v,v,v)
if(!this.b)return w
switch(u.a){case 0:x=B.bCe().$1$textStyle(w)
break
case 1:x=A.cf7().$1$textStyle(w)
break
case 2:x=A.cfb().$1$textStyle(w)
break
case 3:x=A.cf8().$1$textStyle(w)
break
case 4:x=A.cfa().$1$textStyle(w)
break
case 5:x=A.cf9().$1$textStyle(w)
break
default:x=v}return x},
EY(d){return this.Nw(d,1)},
w7(d,e,f,g,h){var x=null,w=B.i6(x,x,e,x,x,x,x,x,x,x,C.dt,d,g?C.bZ:x,x,h,x,f,!0,x,x,x,x,x,x,x,x)
return this.b?B.bCe().$1$textStyle(w):w},
zO(d,e){return this.w7(d,C.n,e,!1,C.d2)},
a1f(d){return this.w7(d,C.n,1.15,!1,C.d2)},
Ou(d,e){return this.w7(d,C.n,1.15,!1,e)},
a1g(d,e,f){return this.w7(d,C.n,e,!1,f)},
ard(d,e,f,g){return this.w7(d,e,f,!1,g)},
ow(d,e,f,g){var x=null,w=B.i6(x,x,e,x,x,x,x,x,x,x,C.dt,d,x,x,g,x,f,!0,x,x,x,x,x,x,x,x)
return this.b?B.aty().$1$textStyle(w):w},
ov(d,e,f){return this.ow(d,e,1.45,f)},
zI(d){return this.ow(d,C.n,1.45,C.ai)},
pY(d,e){return this.ow(d,e,1.45,C.ai)},
zJ(d,e){return this.ow(d,C.n,e,C.ai)},
Ol(d,e,f){return this.ow(d,C.n,e,f)},
Ok(d,e,f){return this.ow(d,e,f,C.ai)},
a0S(d,e){return this.ow(d,C.n,1.45,e)},
k(d,e){if(e==null)return!1
return e instanceof A.o8&&e.a===this.a&&e.b===this.b},
gM(d){return B.ai(this.a,this.b,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a)}}
A.Ey.prototype={
cY(d){return!d.f.k(0,this.f)}}
A.EA.prototype={
gd2(){var x,w=B.b2(this.a)
A:{if(C.dS===w){x=28
break A}if(C.q2===w){x=20
break A}x=16
break A}return x},
gcZ(){var x=this.a,w=this.b.aO(new B.i(0,0,0+x.a,0+x.b)),v=w.c-w.a,u=w.d-w.b
return B.b2(x)===C.C||B.b2(x)===C.B?C.b.q(Math.min(v/390,u/698),0.72,1.35):C.b.q(Math.min(v/1440,u/816),0.5,1.25)},
ghE(){var x=this,w=x.b,v=x.a,u=0+v.a,t=0+v.b,s=w.aO(new B.i(0,0,u,t)).a+x.gd2(),r=w.aO(new B.i(0,0,u,t)).b
t=w.aO(new B.i(0,0,u,t))
t=Math.max(0,t.c-t.a-2*x.gd2())
w=B.b2(v)===C.C||B.b2(v)===C.B?0:46
return new B.i(s,r,s+t,r+w)},
gaiE(){return 72+140*this.c+24},
gfJ(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=k.a
if(B.b2(j)===C.C){x=k.gWs()
w=k.b
v=0+j.a
j=0+j.b
u=w.aO(new B.i(0,0,v,j))
t=x.b
s=t.b
return new B.i(t.c+10,s-Math.min(C.b.q(u.c-u.a-420,0,180)/10,C.b.q(s-w.aO(new B.i(0,0,v,j)).b-4,0,18)),x.a.a-10,t.d)}r=k.ga6R()
q=r.a
p=r.b
o=r.c
n=k.gmd()
if(B.b2(j)===C.B)return new B.i(k.ghE().a,q,n.a.a-n.b-32,q+p)
m=k.gWs().b
if(B.b2(j)===C.C||B.b2(j)===C.B||m.b>=q+p)l=o
else{w=k.b
v=0+j.a
u=0+j.b
t=w.aO(new B.i(0,0,v,u))
l=Math.min(o,t.c-t.a-2*(m.c-w.aO(new B.i(0,0,v,u)).a+8))}j=k.b.aO(new B.i(0,0,0+j.a,0+j.b)).gal().a-l/2
return new B.i(j,q,j+l,q+p)},
ga6R(){var x,w,v,u,t,s,r,q,p,o=this,n=o.a
if(B.b2(n)===C.C||B.b2(n)===C.B){x=B.b2(n)===C.B?D.aGM:D.aFc
w=o.b
v=0+n.a
n=0+n.b
u=w.aO(new B.i(0,0,v,n))
t=o.gcZ()
s=o.gcZ()
n=w.aO(new B.i(0,0,v,n))
return new B.J3(u.b+x.a*t,x.b*s,n.c-n.a-28)}w=o.b
v=0+n.a
n=0+n.b
u=w.aO(new B.i(0,0,v,n))
if(u.c-u.a>=1120){u=w.aO(new B.i(0,0,v,n))
r=u.d-u.b>=660}else r=!1
u=w.aO(new B.i(0,0,v,n))
t=r?0.123:0.104
q=C.b.q((u.d-u.b)*t,44,136)
t=o.ghE()
u=o.ghE()
p=u.c-u.a-2*o.gaiE()
if(p<380){n=o.ghE()
return new B.J3(t.d+4,q,n.c-n.a)}n=w.aO(new B.i(0,0,v,n))
w=r?-14:10
return new B.J3(n.b+w*o.gcZ(),q,p)},
gmd(){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.a,j=l.b.aO(new B.i(0,0,0+k.a,0+k.b)),i=j.c-j.a,h=j.gal().a
if(B.b2(k)===C.B){k=j.b+4
x=Math.max(0,l.kZ(D.co).b-8-k)/2
return new B.xG(new B.c(h,k+x),Math.min(x,i*0.145))}w=l.ga6R()
v=w.a+w.b+24*l.gcZ()
if(B.b2(k)===C.C){u=l.gfJ().d+18
k=(l.gDX().b-14-u)/2
return new B.xG(new B.c(h,u+k),Math.min(i*0.46,Math.max(40,k)))}t=Math.min((l.kZ(D.co).b-24*l.gcZ()-v)/2,i*0.3)
s=l.gSA()
r=new B.c(l.ghE().a+s.a+16,l.gBd()-s.b)
q=r.a3(0,new B.c(h,v))
p=q.a
o=q.b
n=o>0?Math.min(t,(p*p+o*o)/(2*o)):t
m=new B.c(h,v+n)
return new B.xG(m,Math.min(n,r.a3(0,m).gbK()))},
gSA(){var x=this,w=C.b.q(280*x.gcZ(),230,300),v=x.gcZ(),u=x.a
u=x.b.aO(new B.i(0,0,0+u.a,0+u.b))
u=u.d-u.b<540?164:202
return new B.z(w,C.b.q(270*v,u,320)*x.c)},
a0I(d){var x,w,v,u,t,s,r,q,p,o,n=this
if(d===D.dY){x=n.a
w=n.b
v=0+x.a
u=0+x.b
if(B.b2(x)===C.C)t=new B.i(w.aO(new B.i(0,0,v,u)).a,w.aO(new B.i(0,0,v,u)).b,w.aO(new B.i(0,0,v,u)).c,n.gnq().b+14)
else{s=n.gnq()
r=n.ghE()
q=w.aO(new B.i(0,0,v,u))
x=B.b2(x)===C.B?n.kZ(D.dY).b:w.aO(new B.i(0,0,v,u)).d
t=new B.i(s.c,r.d,q.c,x)}p=new B.xG(t.gal(),C.c.bw(B.a([n.gmd().b,Math.max(0,(t.c-t.a)/2-16),Math.max(0,(t.d-t.b)/2-8)],y.n),C.cZ))}else p=n.gmd()
o=B.cP(p.a,p.b/0.91)
x=n.a
return new B.M(o.a,o.b,x.a-o.c,x.b-o.d)},
kZ(d){var x,w,v,u,t,s,r=this,q=r.a,p=r.b.aO(new B.i(0,0,0+q.a,0+q.b)),o=p.a,n=p.c,m=p.d,l=n-o,k=p.gal().a
if(B.b2(q)===C.C||B.b2(q)===C.B){x=d===D.co
if(B.b2(q)===C.C){w=x?new B.aa(Math.min(l-2*r.gd2(),480),68,m-10):new B.aa(Math.min(l-16,500),64,m-6)
v=w.c
q=w.a/2
return new B.i(k-q,v-w.b,k+q,v)}u=n-r.gd2()
if(x)return new B.i(o+r.gd2(),m-62,u,m-14)
return new B.i(Math.max(r.gnq().c+10,u-440),m-66,u,m-10)}q=r.c
t=B.bI9(k,326,o+r.gd2(),n-r.gd2()-(122+182*q)-12)
q=14*q
s=m-20-58-q
return new B.i(t,s,t+326,s+(58+q))},
ga3W(){var x,w=this,v=w.b,u=w.a,t=0+u.a
u=0+u.b
x=v.aO(new B.i(0,0,t,u))
u=v.aO(new B.i(0,0,t,u))
return x.d-x.b<u.c-u.a&&w.kZ(D.co).a-24-w.ghE().a>=w.gSA().a},
gBd(){var x=this.kZ(D.co),w=x.b,v=x.d,u=this.a
if(B.b2(u)===C.C||B.b2(u)===C.B)u=w-12
else u=this.ga3W()?v:w-16
return u},
gDX(){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.a
if(B.b2(m)===C.C){x=n.b
w=0+m.a
m=0+m.b
v=x.aO(new B.i(0,0,w,m))
u=n.gBd()
t=x.aO(new B.i(0,0,w,m))
return new B.i(v.a+24,u-C.b.q((t.d-t.b)*0.22,152,192)*n.c,x.aO(new B.i(0,0,w,m)).c-24,n.gBd())}if(B.b2(m)===C.B){s=n.gfJ()
return new B.i(s.a,s.d+10,s.c,n.gBd())}r=n.gmd()
q=n.ghE().a
p=n.gBd()
o=p-n.gSA().b
return new B.i(q,o,Math.min(q+360,n.Za(C.b.q(r.a.b,o,p),16)),p)},
Za(d,e){var x,w=this,v=w.gmd(),u=v.a,t=v.b,s=Math.abs(d-u.b),r=w.a
if(!(B.b2(r)===C.C||B.b2(r)===C.B)&&w.ga3W())r=w.kZ(D.co).a-24
else{x=w.b.aO(new B.i(0,0,0+r.a,0+r.b))
r=B.b2(r)===C.C?24:w.gd2()
r=x.c-r}x=s>=t?1/0:u.a-Math.sqrt(t*t-s*s)-e
return Math.min(r,x)},
b9S(d){return this.Za(d,24)},
gWs(){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=m.a,k=m.b.aO(new B.i(0,0,0+l.a,0+l.b)),j=k.a,i=k.b,h=k.c,g=k.d-i
if(B.b2(l)===C.C){x=i+C.b.q(g*0.028,8,24)
l=m.ghE().a
w=x+44
v=m.ghE().c-44
return new B.Cp(new B.i(v,x,v+44,w),new B.i(l,x,l+44,w))}if(B.b2(l)===C.C||B.b2(l)===C.B){w={}
w.a=null
u=m.gmd()
t=u.a
w.a=t
s=u.b
if(B.b2(l)===C.B){l=t.a
r=new B.j(l-s,l+s)}else r=new B.j(j+34,h-34)
l=new A.aCx(w)
w=l.$1(r.a)
return new B.Cp(l.$1(r.b),w)}q=Math.max(120,200*m.gcZ())
p=330*m.gcZ()
o=Math.min(Math.min(i+g*0.42,m.gmd().a.b)+p/2,m.gDX().b)
n=Math.max(o-p,m.ghE().d+4)
return new B.Cp(new B.i(h-q,n,h,o),new B.i(j,n,j+q,o))},
gnq(){var x,w=this,v=w.a,u=w.b.aO(new B.i(0,0,0+v.a,0+v.b)),t=u.a,s=u.b,r=u.c,q=u.d,p=r-t
if(B.b2(v)===C.B)return new B.i(t,s,Math.min(t+p*0.54,r-w.gd2()-188-8-10),q)
x=w.kZ(D.dY).b-8
return B.b2(v)===C.C?new B.i(t,s+(q-s)*0.36,r,x):new B.i(t,s,t+Math.min(560,p*0.48),x)},
ga1U(){var x,w=this.a
if(B.b2(w)===C.C||B.b2(w)===C.B)w=D.aa7
else{w=this.gd2()
x=this.ghE()
x=new B.M(w,x.d-x.b+36,34,40)
w=x}return w},
gWe(){var x,w=this,v=w.b,u=w.gd2(),t=w.a
if(B.b2(t)===C.C||B.b2(t)===C.B)x=12
else{x=w.ghE()
x=x.d-x.b+22}return v.W(0,new B.M(u,x,w.gd2(),v.aO(new B.i(0,0,0+t.a,0+t.b)).d-w.kZ(D.jw).b+24))},
ghx(){var x,w,v=this,u=v.b,t=v.a
if(B.b2(t)===C.C)t=new B.M(v.gd2(),14,v.gd2(),0)
else{x=u.aO(new B.i(0,0,0+t.a,0+t.b))
x=Math.min(520,(x.c-x.a)*0.44)
if(B.b2(t)===C.C||B.b2(t)===C.B)w=14
else{w=v.ghE()
w=w.d-w.b+22}x=new B.M(x,w,B.b2(t)===C.C||B.b2(t)===C.B?v.gd2():60,0)
t=x}return u.W(0,t)},
goA(){var x,w=this.b,v=this.a,u=0+v.a
v=0+v.b
x=w.aO(new B.i(0,0,u,v))
v=w.aO(new B.i(0,0,u,v))
return w.W(0,new B.M((x.c-x.a)*0.04,58,(v.c-v.a)*0.04,40))},
k(d,e){if(e==null)return!1
return e instanceof A.EA&&e.a.k(0,this.a)&&e.b.k(0,this.b)&&e.c===this.c},
gM(d){return B.ai(this.a,this.b,this.c,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a)}}
A.EB.prototype={
n(d){var x,w=this,v=null,u=d.ak(y.w).f,t=w.e,s=t?C.r:C.q
t=t?C.ar:C.ae
t=B.a([B.ak(v,v,v,E.Mi(new A.fK(w.c,u.pY(w.d,C.l).ed(D.Eu),!0,!1,v),v,t),!0,v,v,v,!1,v,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v)],y.p)
x=w.f
if(x!=null)t.push(new A.vt("Reintentar",v,!1,v,x,v))
return B.S(t,s,v,C.f,C.I,10,C.k)}}
A.Pu.prototype={
n(d){return B.fl(new A.wZ(new A.aNf(this),null),null,A.c3m(this.c,this.d))}}
A.a4V.prototype={
n(d){var x=null,w=this.c
return new B.f4(new B.ft(w),B.f3(B.ak(x,x,x,this.e,!0,x,x,x,!1,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,this.d,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new B.qk(w,x),x,x,x,x,x,x),x,x),x)}}
A.td.prototype={
n(d){var x=this.c
return B.bL(new B.h5(x,new B.ch(x,this.d,null),null),x,null)}}
A.a3J.prototype={
n(d){var x=this.c
return B.x7(new A.td(x,this.d,null),!x)}}
A.abm.prototype={
n(d){var x=null
return B.bc(x,B.ak(x,x,x,x,!0,x,x,x,!1,x,!1,x,x,x,x,x,x,x,x,x,x,x,x,this.c,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x),1,x,0,x,0,1)}}
A.a4X.prototype={
n(d){var x=this.c.z
return new B.cB(B.br(C.dB,null,null,new A.ab2(x,x),C.M),null)}}
A.Sc.prototype={
i(){var x=this.a
if(x!=null)x.i()
this.bx()}}
A.ab2.prototype={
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
if(n==null)n=e.i7(C.j)
m=s.a*3.141592653589793/180
l=s.b*3.141592653589793/180
k=1-p
j=Math.pow(k,1.7)
i=p<1?Math.pow(k,1.3)*Math.min(p*12,1):0
k=y.n
h=y.i
x=B.a4(B.a([x,w],k),h)
C.c.E(x,B.a([n.a,n.b],k))
w=o?g:r.b
x.push(w==null?e.gcB()*0.42:w)
x.push(o?0:u.d)
C.c.E(x,B.a([Math.sin(m),Math.cos(m),Math.sin(l),Math.cos(l)],k))
C.c.E(x,B.a([q.a,q.b,q.c],k))
x.push(C.b.F(u.f,1000))
x.push(u.r)
w=u.y?1:0
C.c.E(x,B.a([1+2.6*(1-j),i,w,0],k))
C.c.E(x,u.x)
h=B.bb(x,0,h)
x=J.a3(h.a)
h=h.b
u=new B.b5(x,h)
k=t.d
while(u.p()){w=u.c
w=w>=0?new B.j(h+w,x.gC()):B.Y(B.ay())
o=k.toTypedArray()
o.$flags&2&&B.V(o)
o[w.a]=w.b}return B.Db(d,v,t)}$.o()
x=B.n()
x.saf(B.cC(e.i7(C.j),e.gmZ()*0.75,C.Ek,C.EC,C.m,g,g,0))
d.b9(v,x)},
aY(d){return d.b!==this.b}}
A.z4.prototype={
Z(){return new A.Vv(B.H(y.N,y.aF))}}
A.Vv.prototype={
cW(){return this.QZ()},
i(){this.QZ()
this.aw5()},
QZ(){var x,w,v,u,t
for(x=this.e,w=new B.da(x,x.r,x.e);w.p();){v=w.d
u=v.r
if(u!=null){t=u.b
t===$&&B.b()
t.i()
u=u.c
u===$&&B.b()
u.i()}v.r=null}x.a5(0)},
aba(d){var x,w,v,u=this,t=u.e,s=d.a,r=t.h(0,s)
if(r==null){r=u.c.ak(y.w).f
x=u.c.ak(y.D)
if(x==null)x=C.dc
w=u.a.d
v=u.c
v.toString
r=A.c7h(d,x.w,Math.min(B.N(v,C.bH,y.l).w.b,3),w,new A.o8(d,r.b))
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
x=d.ak(y.w).f
u=d.ak(y.D)
if(u==null)u=C.dc
t=new B.fz([x.b,v,u.w,B.N(d,C.bH,y.l).w.b])
if(!t.k(0,s.d)){s.d=t
s.QZ()}return B.bL(new A.zh(w.d,w.b.y,new A.b7o(r,s),null),!0,null)}}
A.xC.prototype={
axP(a2,a3,a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n=this,m=a5.gfJ(),l=new A.bgI(a3,a6),k=new A.bgJ(a2,l),j=new A.bgG(),i=k.$1(100),h=a2.c,g=C.e.A(h,$.bY8()),f=C.e.A(h,$.bY9())?0.95:0.76,e=g?0.24:0.02,d=m.b,a0=f+e,a1=Math.min((m.c-m.a)/(i.b.c/100),(m.d-d)/a0)
i.i()
x=l.$1(a1)
n.b!==$&&B.aV()
n.b=x
w=k.$1(a1)
x=m.gal()
v=m.gal().a-w.b.c/2
a0=Math.max(d+a1*f,x.b+a1*a0/2-a1*e)-j.$1(w)
n.c!==$&&B.aV()
n.c=new B.c(v,a0)
h=(h.length===0?C.dC:new B.hy(h)).a
d=new B.Bg(h,0,0)
x=n.f
u=0
t=null
for(;d.A9(1,d.c);u=r){s=d.d
if(s==null)s=d.d=C.e.aF(h,d.b,d.c)
r=u+s.length
q=u<r
p=q?u:r
o=w.pS(new B.iy(u,r,C.G,!1,p,q?r:u))
if(C.e.bi(s).length===0||o.length===0)continue
if(t==null)t=C.c.ga6(o).a
x.push(new B.uA(new B.c(v+(C.c.ga6(o).a-t),a0+0),s))}h=j.$1(w)
d=a1*0.72
n.d!==$&&B.aV()
n.d=h-d/2
n.e!==$&&B.aV()
n.e=d
w.i()},
i(){var x,w=this.r
if(w!=null){x=w.b
x===$&&B.b()
x.i()
w=w.c
w===$&&B.b()
w.i()}this.r=null}}
A.aiw.prototype={
a0(b8,b9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7=this.b.gMt()
if(b7==null)return
x=b7.a
w=b7.b
v=b7.gt1()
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
p=r.r=A.bFc(q,D.aVe,r.a,o)}n=this.d
m=n.a
l=n.b
k=Math.max(1,q.length-1)
for(o=B.bb(q,0,y.bV),j=J.a3(o.a),o=o.b,i=new B.b5(j,o),h=b8.a,g=p.a,f=m.a,e=m.b,d=l*0.84,a0=v<0;i.p();){a1=i.c
a1=a1>=0?new B.j(o+a1,j.gC()):B.Y(B.ay())
a2=a1.a
a3=a1.b.a
a4=a2/k
a5=A.c7i(b7,a0?a4:1-a4)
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
p.MR(b8,a2,b5*(1-b6),b5*b6)
h.restore()}},
aY(d){return d.b!==this.b||!d.d.k(0,this.d)}}
A.a0v.prototype={
aq(){this.aN()
$.cu.cq$.a.N(0,this.gd8())},
i(){$.cu.cq$.a.O(0,this.gd8())
this.aj()}}
A.acc.prototype={
V(){return"TripKind."+this.b}}
A.vw.prototype={
gt1(){return this.b.y>=this.a.y?-1:1},
k(d,e){var x=this
if(e==null)return!1
return e instanceof A.vw&&e.a.a===x.a.a&&e.b.a===x.b.a&&e.c===x.c&&e.d===x.d&&e.e===x.e&&e.f===x.f},
gM(d){var x=this
return B.ai(x.a.a,x.b.a,x.c,x.d,x.e,x.f,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a)}}
A.b_3.prototype={
gb4(){return this.a.a==="hoy"&&this.b.a==="ultima-glaciacion"?D.a7:D.fQ},
glJ(){var x=this.r,w=this.gb4()===D.a7?0.6:0.45,v=this.gb4()===D.a7?4.2:1.7
return A.dg(x-w,0,v)},
gkt(){var x=this,w=x.r,v=x.gb4()===D.a7?0.6:0.45,u=x.gb4()===D.a7?4.2:1.7,t=x.gb4()===D.a7?1:0.9
return A.dg(w-v-u,0,t)},
grX(){var x=this,w=x.b,v=x.gb4(),u=x.r
return new A.vw(x.a,w,v,A.dg(u,0,x.gb4()===D.a7?0.6:0.45),x.glJ(),x.gkt())},
d7(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=d*n.f
if(n.e&&n.y==null){n.r=n.r-m*1.3
n.a8n(d,!0)
return n.r<=0}x=n.r+=m
if(n.y==null)w=x>=(n.gb4()===D.a7?0.6:0.45)
else w=!1
if(w)if(n.d){n.y=n.x
n.aTP()}else{w=n.w
n.w=w+(x-(n.gb4()===D.a7?0.6:0.45))
n.r=n.gb4()===D.a7?0.6:0.45}if(n.gb4()===D.a7)n.aEE(m,d)
else{x=n.y
if(x!=null){w=n.gb4()===D.a7?4.2:1.7
v=w+(n.gb4()===D.a7?1:0.9)
w=n.r
u=A.dg(w-(n.gb4()===D.a7?0.6:0.45),0,v)
t=130*-n.grX().gt1()*v
s=n.z-t/4
w=1-u
r=Math.pow(w,4)
q=x.b
p=A.bHW(u)
n.Q=(t*Math.pow(w,3)+s*20*u*Math.pow(w,3))/v*n.f
w=x.a
o=n.c
x=x.c
n.x=new B.e3(C.b.q(w+(o.a-w)*p,-85,85),C.b.F(q+t*((1-r)/4)+s*(u*u*(10+u*(-20+u*(15-4*u))))+180,360)-180,C.b.q(x+(o.c-x)*p,1,24))}else n.aHp(d)}x=n.r
w=n.gb4()===D.a7?0.6:0.45
r=n.gb4()===D.a7?4.2:1.7
q=n.gb4()===D.a7?1:0.9
return x>=w+r+q},
a8n(d,e){var x,w,v=this,u=v.r,t=A.dg(u,0,v.gb4()===D.a7?0.6:0.45)
u=130*t*t
x=e?u*-v.grX().gt1():u*(2.6*t-1.6)*-v.grX().gt1()
u=x*(e?1:Math.sqrt(v.f))
v.Q=u
w=v.x
v.x=new B.e3(C.b.q(w.a,-85,85),C.b.F(w.b+u*d+180,360)-180,C.b.q(w.c,1,24))},
aHp(d){return this.a8n(d,!1)},
aTP(){var x,w,v=this
if(v.gb4()===D.a7)return
x=C.b.F((C.b.F(v.c.b-v.x.b+180,360)-180)*-v.grX().gt1(),360)
w=x<300?x+360:x
v.z=w*-v.grX().gt1()},
aEE(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=m.x,k=m.r,j=m.w,i=m.gb4()===D.a7?0.6:0.45,h=m.gb4()===D.a7?4.2:1.7,g=A.dg(k-i,0,h)>0.8
h=m.r
i=m.gb4()===D.a7?0.6:0.45
i=A.iD(A.dg(h,1,i+(m.gb4()===D.a7?4.2:1.7)*0.8))
x=g?m.c:new B.e3(C.h.q(55,-85,85),C.b.F(-46+9*i+180,360)-180,C.b.q(1.3,1,24))
w=0.7+2.6*A.iD(A.dg(k+j,0,1))
k=new A.b_4(w,d,Math.exp(-w*d))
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
m.as=new B.Ym(t,q,p.b)
n=g?1-A.iD(A.dg(m.gkt(),0.3,1)):1
k=C.b.q(j+u*n,-85,85)
i=C.b.F(i+r*n+180,360)-180
m.x=new B.e3(k,i,C.b.q(h+o*n,1,24))
m.Q=e>0?(C.b.F(i-l.b+180,360)-180)/e:0},
gcZ(){var x,w,v,u=this
if(u.gb4()===D.a7)return 1+0.02*A.CS(u.gkt(),0,0.4,0.4,1)
x=u.r
x=A.iD(A.dg(x,0,u.gb4()===D.a7?0.6:0.45))
w=u.r
w=A.CS(A.dg(w,0,u.gb4()===D.a7?0.6:0.45),0,0.25,0.25,0.6)
if(u.gkt()===0)return 1-0.06*x+0.012*w
v=u.gkt()
return v<0.42?0.94+0.08*A.bHW(v/0.42):1+0.02*Math.cos((v-0.42)/0.58*3.141592653589793*1.5)*(1-A.dg(v,0.42,1))},
b6t(d){var x,w,v,u,t=this
if(t.y==null){x=Math.sin(t.w*5)
w=A.dg(t.w,0,0.3)
v=t.r
return 0.09*Math.pow(A.dg(v,0,t.gb4()===D.a7?0.6:0.45),3)+0.006*x*w}x=t.r
u=x-(t.gb4()===D.a7?0.6:0.45)-d*0.17
x=new A.b_5()
if(u<1.55)return x.$7(u,0,1.55,0.09,0.7,0.55,0.62)
if(u<2.18)return x.$7(u,1.55,2.18,0.7,1,0.62,0.3)
x=Math.min((u-2.18)/0.3,1)
return 1+0.01*Math.sin(x*3.141592653589793)*(1-x)},
gb5u(){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
if(l.gb4()===D.a7){x=A.iD(A.dg(l.r,0.1,1.3))
w=l.r
v=l.gb4()===D.a7?0.6:0.45
u=l.gb4()===D.a7?4.2:1.7
t=l.gb4()===D.a7?4.2:1.7
s=l.gb4()===D.a7?1:0.9
s=A.iD(A.dg(w-v,u*0.82,t+s*0.7))
t=l.r
w=A.iD(A.dg(t-(l.gb4()===D.a7?0.6:0.45),0.2,1.5))
v=l.r
u=l.gb4()===D.a7?0.6:0.45
t=l.gb4()===D.a7?4.2:1.7
r=l.gb4()===D.a7?4.2:1.7
q=l.gb4()===D.a7?1:0.9
return B.a([x*(1-s),0,w*(1-A.iD(A.dg(v-u,t*0.88,r+q))),0],y.n)}p=A.dg(l.w,0,0.4)*(0.5+0.5*Math.sin(l.w*4.2))
o=A.CS(l.glJ(),0,0.32,0.45,1)
x=A.bHW(A.dg(l.gkt(),0.12,0.66))
n=A.CS(l.gkt(),0.3,0.56,0.56,1)
w=l.r
m=A.dg(w,0,l.gb4()===D.a7?0.6:0.45)-1
w=l.r
w=A.iD(A.dg(w,0,l.gb4()===D.a7?0.6:0.45))
v=l.r
v=A.dg(v,0,l.gb4()===D.a7?0.6:0.45)
u=l.r
return B.a([(0.013*(1+2.6*m*m*m+1.6*m*m)+0.004*p+0.022*o)*(1-x),1.95*w*v,(Math.pow(A.dg(u,0,l.gb4()===D.a7?0.6:0.45),1.5)+0.25*o+0.12*p)*(1-A.iD(A.dg(l.gkt(),0.45,1)))+0.45*n,A.CS(l.glJ(),0.06,0.16,0.62,1)*(1-l.gkt())],y.n)},
gb8Y(){var x,w,v,u,t,s,r,q,p=this
if(p.gb4()===D.a7){x=p.glJ()
w=A.dg(x,0.12,0.9)
return B.a([2,-0.3+0.92*(w+0.03*Math.sin(w*3.141592653589793*6)*(1-w)*A.dg(w,0,0.15))+0.75*A.iD(A.dg(x,0.84,1)),A.iD(A.dg(x,0.08,0.2))*(1-A.iD(A.dg(p.gkt(),0.1,0.9))),131-44.4*A.iD(A.dg(x,0,0.5))],y.n)}v=p.r
v=A.dg(v,0,p.gb4()===D.a7?0.6:0.45)
u=p.gb4()===D.a7?0.6:0.45
t=p.glJ()
s=p.gb4()===D.a7?4.2:1.7
r=A.dg(v*u+t*s,0.05,0.75)
s=p.glJ()
v=p.gb4()===D.a7?4.2:1.7
u=p.gkt()
t=p.gb4()===D.a7?1:0.9
q=A.dg(s*v+u*t,0.95,2.42)
return B.a([1.35-1.75*A.iD(r),-0.25+1.6*q*(0.45+0.55*q),Math.max(A.CS(r,0,0.1,0.9,1),A.CS(q,0,0.1,0.8,1)*1.1),0],y.n)}}
A.aOP.prototype={
axx(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=new B.f9()
g.f0(d)
x=new A.aOQ(g)
w=g.aL()*3.141592653589793*2
for(v=h.a,u=h.b,t=h.c,s=h.d,r=0;r<24;++r){q=1-2*(r+0.5)/24
p=Math.sqrt(1-q*q)
o=r*2.399963+w
n=new B.nF(p*Math.sin(o)+0.24*x.$0(),q+0.24*x.$0(),p*Math.cos(o)+0.24*x.$0())
m=A.a8p(n,1/Math.sqrt(A.PT(n,n)))
l=A.aOR(D.aO_,m)
k=g.anu()?1:-1
j=A.aOR(m,new B.nF(l.a*k+0.8*x.$0(),l.b*k+0.8*x.$0(),l.c*k+0.8*x.$0()))
i=0.55*x.$0()
v.push(m)
n=new B.nF(j.a+m.a*i,j.b+m.b*i,j.c+m.c*i)
u.push(A.a8p(A.a8p(n,1/Math.sqrt(A.PT(n,n))),0.42+0.3*g.aL()))
t.push(g.aL())
s.push(g.aL())}},
b9K(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i="ultima-glaciacion",h=y.n,g=B.a([],h),f=B.a([],h),e=a0.y,d=(e==null?a0.x:e).b*3.141592653589793/180
for(e=j.b,x=a0.a,w=x.a==="hoy",v=j.d,u=j.c,t=j.a,s=0;s<24;++s){r=a0.b6t(u[s])
q=A.bO8(t[s],e[s],r)
p=t[s]
p=Math.atan2(p.a,p.c)
o=a0.b
n=a0.r
C.b.q(n/((w&&o.a===i?D.a7:D.fQ)===D.a7?0.6:0.45),0,1)
n=a0.r
m=(w&&a0.b.a===i?D.a7:D.fQ)===D.a7?0.6:0.45
l=(w&&a0.b.a===i?D.a7:D.fQ)===D.a7?4.2:1.7
C.b.q((n-m)/l,0,1)
l=a0.r
n=(w&&a0.b.a===i?D.a7:D.fQ)===D.a7?0.6:0.45
m=(w&&a0.b.a===i?D.a7:D.fQ)===D.a7?4.2:1.7
k=(w&&a0.b.a===i?D.a7:D.fQ)===D.a7?1:0.9
C.b.q((l-n-m)/k,0,1)
o=o.y>=x.y?-1:1
o=C.b.F(((p-d)*-o+1.5707963267948966)/6.283185307179586,1)
p=v[s]
n=a0.r
m=(w&&a0.b.a===i?D.a7:D.fQ)===D.a7?0.6:0.45
l=(w&&a0.b.a===i?D.a7:D.fQ)===D.a7?4.2:1.7
C.c.E(g,B.a([q.a,q.b,q.c,C.b.q((C.b.q((n-m)/l,0,1)-0.16-0.36*(o*0.8+0.2*p))/0.15,-1,1)],h))
p=e[s]
C.c.E(f,B.a([p.a,p.b,p.c,r],h))}h=B.a4(g,y.i)
C.c.E(h,f)
return h}}
A.MW.prototype={
Z(){return new A.Vw(null,null)}}
A.Vw.prototype={
gPJ(){var x,w=this,v=w.d
if(v===$){x=B.cG(C.as,null,C.lu,null,null,w)
w.d!==$&&B.ag()
w.d=x
v=x}return v},
aq(){var x=this
x.aw7()
x.a.c.y.a_(x.gR0())
x.R1()},
aQ(d){var x,w,v=this
v.aZ(d)
x=d.c
if(v.a.c===x)return
w=v.gR0()
x.y.U(w)
v.a.c.y.a_(w)
v.R1()},
R1(){var x,w,v,u=this.a.c.y.a
A:{x=u instanceof A.vw&&1===u.d&&0===u.e
break A}w=this.gPJ()
v=w.r
if(x===(v!=null&&v.a!=null))return
if(x)w.bdX()
else w.sl(w.a)},
cW(){return this.R_()},
R_(){var x,w,v=this.e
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
aV5(d){var x,w,v,u=this,t=u.c.ak(y.w).f.b,s=u.c
s.toString
x=Math.min(B.N(s,C.bH,y.l).w.b,2)
s=d.b
w=new B.fZ([d.a.a,s.a,u.a.d,t,x])
if(!w.k(0,u.f)){u.f=w
u.R_()}v=u.e
if(v==null){v=u.c.ak(y.D)
if(v==null)v=C.dc
s=u.e=A.c7A(d,v.w,x,u.a.d,new A.o8(s,t))}else s=v
return s},
i(){var x=this
x.a.c.y.U(x.gR0())
x.gPJ().i()
x.R_()
x.aw8()},
n(d){var x=null,w=this.a.c,v=this.gPJ()
return B.bL(new B.cB(B.br(C.dB,x,x,new A.arn(w,v,this.gaV4(),new B.cR(B.a([w.y,v],y.A))),C.M),x),!0,x)}}
A.ph.prototype={
V(){return"_Word."+this.b}}
A.Yy.prototype={
axS(a7,a8,a9,b0,b1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=b0.gfJ(),a1=b0.gmd(),a2=b0.gcZ(),a3=b0.a,a4=B.b2(a3)===C.C||B.b2(a3)===C.B,a5=new A.bkZ(a8,b1),a6=new A.bl_(a5)
a3=y.n
x=B.a([],a3)
for(w=0;w<10;++w)x.push(a6.$2(""+w,100)/100)
v=C.c.bw(x,C.b5)
u=a6.$2(".",100)/100+0.02
t=new A.bl0(a6)
x=a7.a.y
s=a7.b.y
r=Math.min(x,s)
q=Math.max(x,s)
p=new A.bkY()
s=B.a([],a3)
if(r<1)s.push(p.$1(Math.min(q,0.999999)*1e6)*v+u+t.$1(D.qX))
if(q>=1)s.push(p.$1(q)*v+t.$1(D.qW))
o=C.c.bw(s,C.b5)
x=t.$1(D.nf)
s=a0.c
n=a1.a
m=s<=n.a?a0.d:n.b-a1.b
n=a0.b
l=b0.ghE()
k=a4?0:16
j=Math.max(n,l.b+k)
x=C.c.bw(B.a([(a4?104:190)*a2,(s-a0.a)/(o+(x+0.26)),(m-j)/0.72],a3),C.cZ)
d.a!==$&&B.aV()
d.a=x
d.b!==$&&B.aV()
d.b=v*x
d.c!==$&&B.aV()
d.c=u*x
s=a0.gal()
l=(j+m)/2
d.d!==$&&B.aV()
d.d=new B.c(s.a,l)
i=b0.ghE()
h=i.d
g=n<h?i.b-8:h
s=Math.max(1,l-x*0.72/2-g)
d.e!==$&&B.aV()
d.e=s
s=y.f
n=B.a([],s)
for(w=0;w<10;++w)n.push(new B.uA(C.j,""+w))
n.push(new B.uA(C.j,"."))
n=A.bFc(n,D.aVd,a9,a5.$1(x))
d.w!==$&&B.aV()
d.w=n
s=B.a([],s)
for(f=0;f<4;++f)s.push(new B.uA(C.j,D.EJ[f].c))
s=A.bFc(s,D.aVk,a9,a5.$2(x*0.27,1.12))
d.x!==$&&B.aV()
d.x=s
e=new A.bkX()
s=e.$2("0",a5.$1(x))
d.f!==$&&B.aV()
d.f=s
a3=B.a([],a3)
for(f=0;f<4;++f)a3.push(e.$2(D.EJ[f].c,a5.$2(x*0.27,1.12)))
d.r!==$&&B.aV()
d.r=a3},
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
A.arn.prototype={
a0(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1=a0.b.y.a
if(a1==null)return
x=a1.a
w=a1.b
v=a1.c
u=a1.d
t=a1.e
s=a1.f
r=A.Km(A.po(u,0.7,1))
q=A.Km(A.po(s,0,0.22))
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
a2.a1(1+k*l+0.1*q+0.014*n)
o.translate(0,m*0.72/2)
h=A.bJj(x,w,t)
g=v===D.a7?4.2:1.7
f=t===0?0:Math.abs(A.bJj(x,w,t+0.004)-A.bJj(x,w,t-0.004))/(0.008*g)
e=r*(1-q)
d=h<=0?0:A.Km(A.po(Math.log(h)/2.302585092994046,-0.1,0.1))
if(d<1)a0.a6S(a2,p,Math.min(h*1e6,999999),f*1e6,-d,e*(1-d),l,0.1*n,!0)
if(d>0)a0.a6S(a2,p,Math.max(h,1),f,1-d,e*d,l,0.1*n,!1)
o.restore()},
a6S(c9,d0,d1,d2,d3,d4,d5,d6,d7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8={}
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
s=C.b.h2(d1)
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
t.push(new B.alr(q>0&&s===0,m,j))}i=d7?t[4].b:0
h=d7?0:A.po(r,1.6,1.95)
g=new A.bvv(c8)
f=d7?g.$1(D.qX):g.$1(D.qV)+(g.$1(D.qW)-g.$1(D.qV))*h
m=C.c.ez(t,0,new A.bvt(c8))
x=i*x
e=-(g.$1(D.nf)+v+(m+x)+v+f)/2
d=d3*(w*0.72)*0.8
a0=new A.bvw(c8,c9,d,d0,d5)
a1=new A.bvs(C.c.vh(t,new A.bvu()))
a0.$3(D.nf,e,d4)
e+=g.$1(D.nf)+v
for(q=t.length-1,m=u.a,k=c9.a,a2=1-d5,a3=i>0,a4=d4*i,a5=a4*a2,a4*=d5;q>=0;--q){a6=t[q]
j=a6.c
a7=a6.b
a8=a6.a
if(a7>0){a9=C.b.q((d2/Math.pow(10,q)-6)/20,0,1)
b0=a9*a9*(3-2*a9)
b1=b0*a1.$1(q)
b2=a8?a7*a7*(3-2*a7):1
a9=a8?0:(C.b.h2(j)-j)*b0
b3=q===0?d6:0
b4=j+a9+b3
b5=C.b.aS(b4)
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
u.MR(c9,c3,c5*b3*a2,c5*Math.max(d5,b7))
k.restore()}e+=a7*c8.b}if(q===3&&a3){J.aj(k.save())
a9=d0.f
a9===$&&B.b()
k.translate(e,d-a9)
u.MR(c9,10,a5,a4)
k.restore()
e+=x}}e+=v
if(d7)return a0.$3(D.qX,e,d4)
a0.$3(D.qV,e,d4*(1-h))
a0.$3(D.qW,e,d4*h)},
aY(d){return d.b!==this.b||d.c!==this.c||!J.k(d.d,this.d)}}
A.a0w.prototype={
aq(){this.aN()
$.cu.cq$.a.N(0,this.gd8())},
i(){$.cu.cq$.a.O(0,this.gd8())
this.aj()}}
A.a0x.prototype={
i(){var x=this,w=x.aT$
if(w!=null)w.U(x.gdt())
x.aT$=null
x.aw6()},
bI(){this.c8()
this.bW()
this.du()}}
A.MZ.prototype={
ga07(){var x,w=this,v=!1
if(w.d.gyF()){x=w.e
A:{if(D.co===x){v=w.y
break A}if(D.dY===x){v=w.f===D.ei
break A}break A}}return v},
gYV(){if(this.r==null){var x=this.e
x=x===D.jw||x===D.jx}else x=!0
return x},
zm(d){var x=this
if(d===x.d)return x.WR()
x.d=d
if(!d.gyF())x.y=!1
x.adm()
if(x.x){x.x=!1
x.a7t()}else x.b.yC(d.dx)
x.S()},
a7t(){$.c8.ok$.push(new A.aCI(this))
return null},
bcj(){if(this.x)return
this.x=!0
this.S()},
WR(){if(!this.x)return
this.x=!1
this.S()},
eV(d){var x,w=this,v=w.e
if(d===v&&w.r==null)return
x=d===D.co&&v!==d
w.e=d
w.adm()
w.S()
if(x)w.a7t()},
adm(){this.r=this.f=null
this.z=!1},
uh(){var x=this
if(x.r!=null){x.r=null
x.S()}else if(x.x)x.WR()
else if(x.e!==D.co)x.eV(D.co)
else return!1
return!0},
beU(){this.y=!this.y
this.S()},
sa13(d){if(d===this.z)return
this.z=d
this.S()},
n6(d){var x,w,v,u=this
if(u.e!==D.dY||d===u.f)return
x=u.f
u.f=d
if(d===D.eO){w=u.d.p1
v=B.cH(new B.oz(new B.as(w,new A.aCK(),B.af(w).j("as<1,a2?>")),y.dH))
if(v!=null)u.b.fq(v,1.15)}else if(x===D.eO)u.b.yC(u.d.dx)
u.S()},
bft(d){var x=d.e
if(x!=null)this.b.fq(x,1.6)},
gajc(){var x,w=this.w
A:{x=null
if(w!=null){x=this.a.ajb(w,this.d)
break A}break A}return x},
grD(){var x,w,v,u,t,s,r,q,p=this,o=null,n=p.e===D.dY&&p.f===D.eO,m=new B.aa(p.d,n,p.w)
if(m.k(0,p.as))return p.at
p.as=m
x=B.a([],y.u)
for(w=p.d.dy,v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u){t=w[u]
x.push(new A.pV(t.a,t.b,t.c,!1,o))}if(n)for(w=p.d.p1,v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u){s=w[u]
r=s.e
if(r!=null)x.push(new A.pV(s.a,r,o,!1,new A.aCJ(p,s)))}q=p.gajc()
if(q!=null){w=p.w
w.toString
x.push(new A.pV(w,q.a,o,!0,o))}return p.at=x},
i(){this.Q=!0
var x=this.c
x.T$=$.ah()
x.L$=0
this.bx()}}
A.N_.prototype={
Z(){return new A.Vz(new B.bj(null,y.z),C.v1,B.t0(!0,"P\xe1gina de las eras",!1,C.xa),B.cZ(!0,"Todas las eras",!0,!0,null,null,!1))},
bbL(){return this.z.$0()},
anC(d){return this.Q.$1(d)},
vs(){return this.as.$0()},
amX(d){return A.cd9().$1(d)}}
A.Vz.prototype={
gnA(){var x,w,v,u,t=this,s=t.d
if(s===$){x=t.a.e
w=$.ah()
v=C.h.q(0,-85,85)
u=C.h.q(1,1,24)
t.d!==$&&B.ag()
s=t.d=new A.MS(x,C.j,C.j,new B.aY(null,w,y.eJ),new A.Sc(new B.e3(v,0,u),D.ki,D.DN,w),w)}return s},
gqf(){var x=this.f
return x===$?this.f=new A.Oz(new A.b7t(this),B.aJ(y.B),C.ij,$.ah()):x},
gGg(){var x=this.r
return x===$?this.r=new A.a4M(this.a.c,B.aJ(y.q)):x},
aq(){var x=this
x.aN()
$.a9.aw$.d.a_(x.ga9q())
x.gnA().y.a_(x.ga7z())
x.AE()},
aQ(d){var x,w=this
w.aZ(d)
if(w.a.r&&!d.r)$.a9.ok$.push(new A.b85(w))
x=!1
if(!w.a.f.a.k(0,d.f.a))if(!w.z){x=w.w
x=x==null?null:x.d.a==="hoy"
x=x===!0}if(x)++w.ch},
i(){var x,w=this
$.a9.aw$.d.U(w.ga9q())
w.dx.i()
x=w.cy
if(x!=null)x.ao()
x=w.go
if(x!=null)x.ao()
x=w.k3
if(x!=null)x.ao()
w.id.i()
w.gGg().i()
x=w.w
if(x!=null)x.i()
x=w.gqf()
x.z=!0
x.bx()
x=w.gnA()
x.y.U(w.ga7z())
x.i()
w.aj()},
AE(){return this.aNJ()},
aNJ(){var x=0,w=B.F(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$AE=B.G(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:m={}
s.cy=B.bB(C.jq,s.gaHm())
m.a=m.b=m.c=null
u=4
k=m
x=7
return B.t(A.bBk(s.a.c),$async$AE)
case 7:r=k.c=e
m.b=C.c.Yc(r.a,new A.b7L())
q=m.a=s.UM(r)
u=2
x=6
break
case 4:u=3
l=t.pop()
m=s.a8m()
v=m
x=1
break
x=6
break
case 3:x=2
break
case 6:if(s.c==null||s.w!=null){x=1
break}o=s.cy
if(o!=null)o.ao()
o=s.c
o.toString
n=B.N(o,C.z,y.l).w.ax
s.a.anC(null)
if(q.a!=="ultima-glaciacion")s.gGg().a6M(q.as)
if(n){o=s.gnA()
q=q.dx
o.jj(new B.e3(C.b.q(q.a,-85,85),C.b.F(q.b+180,360)-180,C.h.q(1,1,24)))
s.cy=B.bB(C.tk,s.ga6X())}s.R(new A.b7M(m,s,n))
q=s.a
q.toString
o=s.c
o.toString
q.amX(B.a([A.z3(o,m.a)],y.g)).ce(new A.b7N(s),y.H)
case 1:return B.D(v,w)
case 2:return B.C(t.at(-1),w)}})
return B.E($async$AE,w)},
a8m(){var x,w=this
if(w.c==null||w.w!=null)return
x=w.cy
if(x!=null)x.ao()
w.a.anC(new A.b7I(w))},
UM(d){var x=new A.b81(d),w=x.$1(this.a.x)
x=w==null?x.$1("ultima-glaciacion"):w
return x==null?C.c.Ma(d.a,new A.b80()):x},
aeM(){var x,w=this
if(w.x)x=w.y||w.w.d.a==="hoy"
else x=!1
if(x)w.a6Y()},
a6Y(){var x,w=this
if(w.c==null||w.z)return
x=w.cy
if(x!=null)x.ao()
w.R(new A.b8_(w))
w.a.bbL()},
aEO(){var x,w=this
if(w.c==null)return
w.dx.bs()
x=w.w
if(x.d.a==="hoy")x.zm(w.UM(x.a))
else w.R2()
w.afH()},
afH(){var x,w,v=this,u=v.w,t=u.d,s=u.e,r=u.x,q=u.r
if(!v.a.r||t.a==="hoy")return
x=s!==D.co||r||q!=null
w=new B.Y2(t.a,x)
if(w.k(0,v.db))return
if(x&&!v.dx.gbE())v.dx.bs()
v.db=w
v.a.y.$1(w)},
aGi(){var x=this,w=x.gnA().y.a,v=w!=null
if(v?w.f>0:x.Q)x.R2()
if(v!==x.Q)x.R(new A.b7x(x,v))},
R2(){var x,w,v,u,t,s,r,q,p,o=this
if(o.as)return
o.R(new A.b7K(o))
x=o.w
w=x.a
v=x.d
o.gGg().aoN(w,v)
u=o.a
u.toString
t=B.a([],y.g)
for(s=w.a,r=s.length,q=0;q<s.length;s.length===r||(0,B.p)(s),++q){v=s[q]
p=o.c
p.toString
t.push(A.z3(p,v))}u.amX(t)},
abz(d){var x,w=this
if(w.c==null)return
x=w.w
x.toString
if(d&&x.d.a==="hoy"){x.zm(w.UM(x.a))
w.R(new A.b7O(w))
w.cy=B.bB(C.tk,w.ga6X())
return}w.R(new A.b7P(w,d))
w.aeM()},
aUT(){return this.R(new A.b7Z(this))},
azk(){this.R(new A.b7u(this))
var x=this.gnA().b
if(x!=null)x.qn()},
aES(){var x,w=this
if(w.ay)return
w.ay=!0
x=w.cy
if(x!=null)x.ao()
w.a.vs()},
aTG(d){var x
if(d.a==="hoy")this.aES()
else{x=this.cy
if(x!=null)x.ao()
this.w.zm(d)}},
aEW(d){return this.w.eV(d)},
aF0(d){var x=this.w
return x.eV(d===x.e?D.co:d)},
aEU(d,e){var x=!1
if(e instanceof B.fS)if(e.b.k(0,C.cQ)){x=this.w
x=x==null?null:x.uh()
x=x===!0}if(x)return C.b_
return d.giG()?this.a9u(d,e):C.aC},
a9u(d,e){if(!this.Q||!(e instanceof B.fS)||!$.bXV().A(0,e.b))return C.aC
this.gnA().DH()
return C.b_},
aLq(){return B.iF(new A.b7J(this))},
aOm(d){var x
this.dy=$.a9.aw$.d.c
x=this.w
x.r=d
x.S()},
aER(){var x,w,v=this,u=v.w,t=u.a,s=u.d,r=u.r,q=u.x,p=u.gYV()
v.afH()
if(v.as)v.gGg().aoN(t,s)
if(p!==v.fx){v.fx=p
v.fy=!1
x=v.go
if(x!=null)x.ao()
v.go=!p?null:B.bB(C.fo,new A.b7A(v))}if(q!==v.k1){v.k1=q
v.k2=!1
x=v.k3
if(x!=null)x.ao()
x=!q
v.k3=x?null:B.bB(new B.aP(3e5),new A.b7B(v))
if(x)v.a6W(v.id)}x=v.ax
if(x!=null&&x!==s)v.ax=null
w=r!=null
if(w===v.fr)return
v.fr=w
if(w)return
v.a6W(v.dy)
v.dy=null},
a6W(d){$.a9.ok$.push(new A.b7H(this,d))
return null},
n(d){var x=this,w=null,v=x.w
return B.zd(!1,B.eE(C.aa,!0,w,v==null?w:B.bl(new A.b84(x,v)),C.v,C.F,0,w,w,w,w,w,C.cR),w,!0,w,x.dx,w,x.gaET(),w)},
aEX(d,e,f){var x,w=this,v=null,u=e.a,t=e.d,s=e.r,r=e.x,q=A.z3(d,t),p=B.a7V(),o=w.k2,n=s==null,m=!n||r,l=B.aC(C.E,w.aEY(e,f),C.p,C.aj,v),k=!r?C.a5:new A.N1(u.a,t,f,w.gTv(),e.gb3E(),v)
if(n)n=C.a5
else{n=s.a
n=new A.Ey(A.z3(d,t),new A.KH(s,t,u,new A.b7Q(e),v),new B.au(n,y.O))}if(w.as){x=t.a==="hoy"?"Aqu\xed y ahora":"Hace "+A.Kq(t.y)
x=t.b+". "+x}else x=""
return new A.Ey(q,B.f3(B.aC(C.E,B.a([new B.mf(o,new A.a3J(m,l,v),v),new B.ji(C.dq,C.j,!0,C.aL,!1,k,v),new B.ji(C.dr,C.j,!0,C.aL,!1,n,v),new A.abm(x,v)],y.p),C.p,C.aj,w.e),v,p),v)},
aEY(d,e){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l={}
l.a=l.b=null
l.b=d.a
l.a=d.d
x=d.e
w=d.gYV()
if(x===D.co)v=n.as||n.Q
else v=!1
u=new A.b7U(v)
t=n.gnA()
s=B.a([new A.a4X(t,D.b1S),new B.fT(u.$1(new A.b7R(n,d,e)),D.b1X)],y.p)
r=e.a
if(B.b2(r)!==C.C)s.push(new B.fT(new B.ji(C.dr,C.j,!0,C.aL,!1,x===D.dY?new A.abv(e,m):C.a5,m),D.b1N))
s.push(A.a4W(6,B.cX(!1,!1,n.aEZ(d,e),m,m,m,m,!1,m,m,m,n.gaLE(),m,!0),m))
s.push(new B.fT(u.$1(new A.b7S(e)),D.b23))
if(n.Q&&!w)s.push(B.en(B.eJ(C.a0,m,C.ay,!0,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,t.gYL(),m,m,m,m,m),C.f4,D.b20,m,m,m))
t=x===D.dY
if(t)s.push(n.a8v("hoja",e.gnq()))
s.push(n.a8v("vistas",e.kZ(x)))
if(n.at)q=new A.EB("No se ha podido dibujar el planeta. Los animales, el mar y la historia s\xed se pueden ver.",15,!0,n.gaUS(),m)
else q=!n.x&&n.z?D.abl:m
if(q!=null){p=!w
o=q}else{o=m
p=!1}if(p)s.push(new A.Pu(e,x,!1,o,D.Rn))
if(t&&n.x&&!n.at&&n.ax!=null)s.push(new A.Pu(e,x,!0,new A.n2(n.gqf(),A.bMg(!0,n.ga3B()),m),D.b1Z))
s.push(A.a4W(5,u.$1(new A.b7T(l,n,e)),m))
u=D.ayj.h(0,x)
s.push(A.a4W(4,n.aEP(d,e),u))
l=x===D.jx?l.a.ch:C.F
s.push(new A.aaf(e,l,d.z&&w,C.Rp))
if(!(B.b2(r)===C.C||B.b2(r)===C.B)){l=e.ghE()
s.push(B.fl(A.a4W(2,new B.bf(C.al,m,m,n.abA(new A.n2(n.gqf(),new A.KF(d.ganR(),n.id,m,m),m),D.aAg),m),m),D.b1V,l))}l=B.b2(r)===C.C||B.b2(r)===C.B?n.id:m
s.push(A.a4W(3,n.abA(new A.a4O(e,x,n.gaF_(),d.ganR(),l,m),F.JY),"Qu\xe9 mirar"))
return s},
abA(d,e){var x=this.as
return new A.td(!x,new A.a4P(x,e,d,null),null)},
a8v(d,e){return B.fl(B.bL(new A.n2(this.gqf(),C.dB,null),!0,null),new B.au(d,y.O),e)},
aEZ(d,e){var x=this,w=d.d.a===x.CW?x.cx:C.v1,v=x.ch,u=x.gnA(),t=x.a.c,s=d.d,r=e.a0I(d.e),q=d.d.a==="hoy"?x.a.f:null,p=d.ga07(),o=x.as?d.grD():D.v2,n=x.gqf(),m=!x.fy&&!x.k2
return new B.cB(new A.MR(u,t,w,s,r,q,p,o,n,m,d.gYV(),new A.b7W(x),new A.b7X(x),new A.b7Y(x),new B.au(v,y.a)),null)},
aEP(d,e){var x,w,v,u,t,s=this,r=null,q=d.d,p=d.e,o=d.a
A:{x=D.co===p
if(x)w=!(s.as||s.Q)
else w=!1
if(w){w=C.a5
break A}if(x){w=s.as
v=s.a.w
u=s.gqf()
t=s.x&&!s.at&&s.ax!=null?A.bMg(!1,s.ga3B()):r
t=new A.td(!w,new A.MU(d,e,v,u,t,r),r)
w=t
break A}if(D.jw===p){w=new A.KI(q,o,e,s.gab1(),new A.b7v(d),r)
break A}if(D.jx===p){w=new A.aap(q,s.aGq(q),o,e,s.gab1(),new A.b7w(d),r)
break A}if(D.dY===p){w=new A.abw(q,o.aie(q),e,s.a.w,d.gNe(),d.gbfs(),s.gaEV(),s.gTv(),d.c,r)
break A}w=r}return new B.ji(C.dr,C.j,!0,C.aL,!1,new B.fT(w,new B.au(new B.j(p,w instanceof B.a8),y.gN)),r)},
aGq(d){var x,w,v=this.a.d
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
break A}return new B.qz("F\xf3siles marinos \xb7 PBDB",new B.iw(new A.b7F(v,w),new A.b7G(this,w,d),"PBDB",null,y.hc),null)}}
A.N1.prototype={
Z(){return new A.VB(B.t0(!0,"Todas las eras",!1,C.fP),B.H(y.d,y.bo))}}
A.VB.prototype={
Ik(d){var x=this.e,w=x.h(0,d)
if(w==null){w=B.cZ(!0,"L\xe1mina de "+d.c,!0,!0,null,null,!1)
x.u(0,d,w)
x=w}else x=w
return x},
aq(){this.awb()
$.a9.ok$.push(new A.b8u(this))},
i(){var x,w,v,u=this
for(x=u.e,x=new B.da(x,x.r,x.e);x.p();){w=x.d
v=w.ax
if(v!=null)v.aG()
w.bx()}x=u.f
if(x!=null)x.i()
u.d.i()
u.awa()},
cW(){},
gQd(){var x=this.a.e,w=x.a,v=x.b.aO(new B.i(0,0,0+w.a,0+w.b))
return v.c-v.a>Math.max(v.d-v.b,560)?6:3},
aF2(d,e){var x,w,v=this,u=$.er.c4$
u===$&&B.b()
u=u.a
x=B.K(u).j("ax<2>")
if(!(new B.ax(u,x).A(0,C.e5)||new B.ax(u,x).A(0,C.et)))u=new B.ax(u,x).A(0,C.e4)||new B.ax(u,x).A(0,C.er)||new B.ax(u,x).A(0,C.e6)||new B.ax(u,x).A(0,C.eu)
else u=!0
if(u)return C.aC
w=e.b
A:{if(C.cQ.k(0,w)){u=v.a.r
break A}if(C.bv.k(0,w)){u=new A.b8m(v)
break A}if(C.bw.k(0,w)){u=new A.b8n(v)
break A}if(C.c5.k(0,w)){u=new A.b8o(v)
break A}if(C.c4.k(0,w)){u=new A.b8p(v)
break A}u=null
break A}if(u==null)return C.aC
if(!(e instanceof B.hY))u.$0()
return C.b_},
H0(d){var x,w,v,u,t,s=this.a
s.toString
x=s.c
w=C.c.hJ(x,new A.b8l(this))
v=w<0?C.c.d5(x,s.d):w+d
if(v<0||v>=x.length)return
u=this.Ik(x[v])
u.bs()
t=u.e
if(t!=null)B.qF(t,0.5,C.ez,C.bb,C.t)},
n(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g="Todas las eras",f=i.a
f.toString
x=f.e
w=x.a
v=B.b2(w)===C.C
u=B.b2(w)===C.C||B.b2(w)===C.B
t=x.b
s=x.gd2()
r=x.gcZ()
q=v?D.aFg:new B.j(s,20)
p=q.a
o=v?10:18*r
w=A.z3(d,f.d)
w=B.b3(B.ak(h,h,h,new A.fK(g,w.zO(v?26:30,1.2),!1,!1,h),!1,h,h,h,!1,h,!1,h,h,!0,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h),1)
n=v?24:26
m=y.p
l=B.ar(B.a([w,new A.aeh(f.r,n,h)],m),C.r,C.f,C.i,0,h)
n=t.a+p
if(u)f=v?6:0
else f=x.gaiE()
w=u?10:0
k=t.c+p
j=v?8:16*r
return B.zd(!1,B.ak(h,h,h,B.hT(new A.EL(B.S(B.a([new B.W(new B.M(n+f,t.b+w,k,0),l,h),B.b3(i.b1i(new B.M(n-3,o-3,k-3,t.d+q.b-3),j-6),1)],m),C.A,h,C.f,C.i,0,C.k),h),D.Ap,!0),!0,h,h,h,!1,h,!0,h,h,h,h,h,h,h,h,h,h,h,h,g,h,h,h,h,!0,h,h,h,h,h,h,h,h,h,h,h,h,h,!0,h,h,h,h,h,h,h,h,h),h,!0,h,i.d,h,i.gaF1(),h)},
b1i(d,e){return B.bl(new A.b8s(this,d,e))}}
A.b9d.prototype={}
A.HR.prototype={
n(a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0={}
a0.a=null
x=e.d
w=x.b
v=x.e
a0.a=v
u=B.N(a1,C.z,y.l).w.ax
t=x.a.a
s=B.aL(t[5])
r=x.d/0.84
q=v?4:t[6]*w
p=new A.b3n(a0)
o=e.c
n=o.cy
if(n==null)n=o.CW
m=B.a([o.ga0K().v(0.72),o.ga0K().v(0)],y.W)
l=e.e?B.cw(C.l,2):d
k=a0.a
j=k?C.r:C.q
i=t[8]
h=e.f&&!u?1.08:1
g=u?C.t:C.cn
h=B.b3(new B.W(new B.M(0,i*w,0,0),B.FL(C.Q,B.yo(C.Q,new A.Ez("assets/eras/g"+C.e.f7(""+o.as,3,"0")+".webp",r,d),C.h3,g,h),r,r,r,r),d),1)
g=t[3]*w
i=k?q:q/2
t=t[1]
k=k?C.r:C.q
f=x.f.h(0,o)
f.toString
f=p.$4(o.c,f,x.w,1)
if(a0.a)a0=A.ccf(o)
else a0=o.a==="hoy"?"Aqu\xed y ahora":"Hace "+A.Kq(o.y)
o=y.p
return new B.W(C.Bz,new B.b4(new B.aq(d,d,d,s,d,new B.cj(C.a4,C.a9,C.m,n,D.apM,d),C.w),C.V,new B.b4(new B.aq(d,d,l,s,d,new B.hc(D.xT,1,C.m,d,0,m,D.atf,new A.aq3(D.xT)),C.w),C.V,B.S(B.a([h,new B.W(new B.M(q,g,i,t*w),B.S(B.a([f,p.$4(a0,x.r,x.x,-1)],o),k,d,C.f,C.i,g,C.k),d)],o),j,d,C.f,C.i,0,C.k),d),d),d)}}
A.aeh.prototype={
n(d){return B.bH(new A.b45(this),null,"Cerrar",44,null,!1,this.c,24,C.ad,null)}}
A.a0z.prototype={
aq(){this.aN()
$.cu.cq$.a.N(0,this.gd8())},
i(){$.cu.cq$.a.O(0,this.gd8())
this.aj()}}
A.EL.prototype={
n(d){return B.f3(this.c,null,$.bWz())}}
A.aF6.prototype={
axm(a2,a3,a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null,a1=a5.r
a1.toString
x=Math.ceil(Math.max(0.45,3*Math.max(a3.a,a3.b))*a1*a4)
w=B.a([],y.eg)
for(v=a2.length,u=d.a,t=2*x,s=0,r=0,q=0,p=0,o=0;o<a2.length;a2.length===v||(0,B.p)(a2),++o,s=h){n=a2[o]
m=n.a
l=new B.e7(new B.d1(n.b,a0,a0,C.am,a0,a0,a0,a0,a0,a0,a5),C.ae,C.Y,new B.fL(1),a0,a0,a0,a0,C.an,a0)
l.cV()
w.push(l)
n=C.b.F(m.a*a4,1)
k=C.b.F(m.b*a4,1)
j=C.b.bR(l.b.c*a4)+1+t
i=C.b.bR(l.b.a.c.gb1()*a4)+1+t
if(s>0&&s+j>2048){r+=q
s=0
q=0}h=s+j
n=-(x+n)/a4
k=-(x+k)/a4
g=l.b
u.push(new B.alG(new B.i(s,r,h,r+i),new B.z(g.c,g.a.c.gb1()),new B.i(n,k,n+j/a4,k+i/a4)))
q=Math.max(q,i)
p=Math.max(p,h)}f=new A.aF8(d,a4,w)
e=new B.z(p,r+q)
v=A.bMH(e,f)
d.b!==$&&B.aV()
d.b=v
a1=A.bMH(e.a4(0,0.25),new A.aF7(e,a3,a1,a4,f))
d.c!==$&&B.aV()
d.c=a1
for(a1=w.length,o=0;o<w.length;w.length===a1||(0,B.p)(w),++o)w[o].i()},
MR(d,e,f,g){var x,w,v,u,t,s,r,q={}
q.a=null
x=this.a[e]
w=x.a
q.a=x.c
q=new A.aF9(q,d)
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
A.Oz.prototype={
Sy(){var x=this
if(x.y||x.z)return
x.y=!0
$.c8.ok$.push(new A.aI6(x))},
i(){this.z=!0
this.bx()}}
A.n2.prototype={
aW(d){var x=new A.WC(this.e,null,new B.bi(),B.aD())
x.aV()
x.sbc(null)
return x},
b6(d,e){var x=this.e
y.gP.a(e).sb2w(x)
return x}}
A.WC.prototype={
sb2w(d){var x=this,w=x.K
if(d===w)return
if(w.x.O(0,x))w.Sy()
x.K=d
x.aU()},
a0(d,e){var x
this.hz(d,e)
x=this.K
x.x.N(0,this)
x.Sy()},
aG(){var x=this.K
if(x.x.O(0,this))x.Sy()
this.lm()}}
A.a6I.prototype={
amM(){var x,w,v=this,u=v.f
if(u.length===0||v.ay)return
if(v.at!=null){x=v.ax
w=C.c.gc0(u).at
w.toString
w=x!==w
x=w}else x=!0
if(x)v.at=v.aMP(C.c.gc0(u))
v.ay=v.at!=null
$.a9.ok$.push(new A.aI9(v))},
aMP(d){var x,w,v,u,t,s,r,q,p,o=d.at
o.toString
if(o<=0)return null
x=d.ax
x.toString
w=o+x/2
o=d.Q
o.toString
v=o+x
for(o=this.as,x=o.length,u=null,t=null,s=0,r=0;r<o.length;o.length===x||(0,B.p)(o),++r){q=o[r]
p=this.Vo(q,d)
if(p==null)continue
if(p<w){if(p>=s){s=p
u=q}}else if(p<v){v=p
t=q}}return new B.all(t,u,(w-s)/(v-s))},
Vo(d,e){var x,w=$.a9.aw$.x.h(0,d),v=w==null?null:w.gac()
if(v==null)return null
x=B.wv(v)
x.toString
w=e.at
w.toString
return w+v.b8(x).a0G().a[1]},
aVz(d,e,f){var x,w,v,u,t,s,r,q=this
if(!q.ay)return
q.ay=!1
x=q.at
w=x.b
v=x.a
u=x.c
t=w==null?0:q.Vo(w,d)
if(v==null){s=d.ax
s.toString
r=f+s}else r=q.Vo(v,d)
if(t==null||r==null)return
s=d.ax
s.toString
q.ax=d.at=C.b.q(t+(r-t)*u-s/2,e,f)
$.a9.ok$.push(new A.aI8(q))},
KK(d,e,f){var x=$.ah()
x=new A.ahx(this,C.iG,d,e,!0,null,new B.aY(!1,x,y.d_),x)
x.G8(e,null,!0,f,d)
x.G9(e,null,0,!0,f,d)
return x}}
A.ahx.prototype={
p_(d,e){this.T.aVz(this,d,e)
return this.a2I(d,e)}}
A.bkF.prototype={
bdm(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=$.o(),h=B.a([],y.v)
for(x=j.a,w=x.length,v=0,u=0,t=0,s=0,r="";j.abN();){q=j.b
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
q=p}else if(r.length===0||r==="Z"||r==="z")throw B.u(B.cU("N\xfamero sin orden",x,q))
m=r.charCodeAt(0)>=97
l=m?v:0
k=m?u:0
if("M"===r||"m"===r){v=l+j.nC()
u=k+j.nC()
h.push(new B.ap(v,u))
r=m?"l":"L"
s=u
t=v
continue}if("L"===r||"l"===r){v=l+j.nC()
u=k+j.nC()
h.push(new B.a6(v,u))
continue}if("C"===r||"c"===r){q=j.nC()
p=j.nC()
o=j.nC()
n=j.nC()
v=l+j.nC()
u=k+j.nC()
h.push(new B.cQ(l+q,k+p,l+o,k+n,v,u))
continue}if("Z"===r||"z"===r){h.push(new B.bE())
u=s
v=t
continue}throw B.u(B.cU("Orden desconocida: "+r,x,q-1))}return new B.ab(i.r,C.o,null,null,h)},
glq(){var x=this.b,w=this.a
return x<w.length?w.charCodeAt(x):0},
gazn(){return this.glq()>=48&&this.glq()<=57},
abN(){var x,w,v,u=this.a,t=u.length
for(;;){x=this.b
w=x<t
v=!0
if((w?u.charCodeAt(x):0)!==32)if((w?u.charCodeAt(x):0)!==44)if((w?u.charCodeAt(x):0)>=9)v=(w?u.charCodeAt(x):0)<=13
else v=!1
if(!v)break
this.b=x+1}return w},
nC(){var x,w,v,u,t,s,r,q,p,o=this,n={}
o.abN()
x=o.b
w=o.glq()
if(o.glq()===43||o.glq()===45)++o.b
n.a=n.b=0
v=new A.bkG(n,o)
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
v.$0();++q}}if(n.a===0)throw B.u(B.cU("Falta un n\xfamero",u,x))
p=o.aFk()-q
if(p<0)n.b=n.b/Math.pow(10,-p)
if(p>0)n.b=n.b*Math.pow(10,p)
u=n.b
return w===45?-u:u},
aFk(){var x,w,v,u,t,s,r,q=this
if(q.glq()!==101&&q.glq()!==69)return 0;++q.b
x=q.glq()
if(q.glq()===43||q.glq()===45)++q.b
if(!q.gazn())throw B.u(B.cU("Exponente sin cifras",q.a,q.b))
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
A.aal.prototype={
n(d){var x=null
return B.aC(C.E,B.a([new B.cB(B.br(x,x,x,new A.ar1(this.c,this.e,x),C.M),x),new B.hs(new A.aUz(this),1.3,x)],y.p),C.p,C.aj,x)}}
A.ar1.prototype={
a0(d,e){var x,w,v,u,t,s=this,r=null,q=s.b,p=q.length>=3,o=r,n=r
if(p){x=q[0]
o=q[1]
n=q[2]}else x=r
if(!p)throw B.u(B.aI("Pattern matching error"))
p=e.a
w=e.b
v=0+p
u=0+w
d.a.clipRect(B.ba(new B.i(0,0,v,u)),$.dd()[1],!0)
$.o()
t=B.n()
t.saf(B.bu(C.j,new B.c(0,w),B.a([x,o,n,D.zM],y.W),D.vb,C.m,r))
d.b9(new B.i(0,0,v,u),t)
s.aX_(d,e)
s.aSt(d,p,s.c*1.3)},
aX_(d,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this.c*0.46,f=a0.b,e=f-g
for(x=B.bb(D.awp,0,y.ga),w=J.a3(x.a),x=x.b,v=new B.b5(w,x),u=d.a,t=a0.a+8,s=y.v;v.p();){r=v.c
r=r>=0?new B.j(x+r,w.gC()):B.Y(B.ay())
q=r.a
p=r.b
o=p.a
n=p.c
r=$.o()
m=B.a([],s)
l=new B.ab(r.r,C.o,null,null,m)
m.push(new B.ap(0,f))
for(r=q*2,k=0;k<t;k+=8){j=k*n
j=new B.a6(k,e+g*(o+0.07*Math.sin(j+r)+0.035*Math.sin(j*3.1+q)))
m.push(j)
i=l.f
if(i!=null)j.ar(i)
j=l.e
if(j!=null)j.a.delete()
l.e=null}r=new B.a6(t,f)
m.push(r)
m=l.f
if(m!=null)r.ar(m)
r=l.e
if(r!=null)r.a.delete()
l.e=null
$.o()
r=new B.b7(C.K,C.O,C.R,C.S,C.N)
r.r=C.rC.v(p.b).gl()
h=r.Y()
r=l.e
u.drawPath((r==null?l.e=new B.c6(l.gbp().a.snapshot()):r).a,h)
h.delete()}},
aSt(a1,a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=Math.cos(0.19198621771937624),h=Math.sin(0.19198621771937624),g=B.a([],y.n),f=y.Y,e=B.a([],f),d=B.a([],f),a0=a2*i+a3*h
for(x=0;x<a0;x+=210)for(w=0;w<5;++w){v=D.DT[w].a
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
e.push((C.b.J(k.b*o*255)<<24|16777215)>>>0)}if(q===6)continue
v=n+1
m=n+2
C.c.E(d,B.a([n,v,m,v,m,n+3],f))}}f=new Float32Array(B.du(g))
v=new Int32Array(B.du(e))
m=new Uint16Array(B.du(d))
$.o()
j=B.jv(C.cV,f,v,m,null)
a1.f5(j,C.cY,B.n())
j.i()},
aY(d){return d.b!==this.b||d.c!==this.c}}
A.aoN.prototype={
a0(d,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=a0.a
if(e!==f.e){f.e=e
e=B.a([],y.Z)
for(x=0;x<2;++x)e.push(f.aWZ(D.Ef[x].c))
f.f=e}e=f.c
if(e.f.length!==0){e=e.gbd().at
e.toString
w=e}else w=0
for(e=B.bb(D.Ef,0,y.gY),v=J.a3(e.a),e=e.b,u=new B.b5(v,e),t=d.a,s=f.b;u.p();){r=u.c
r=r>=0?new B.j(e+r,v.gC()):B.Y(B.ay())
q=r.a
p=r.b
o=p.c
n=p.b
m=s.gl()*p.a
for(r=o.a,l=o.b,x=0;x<3;++x){k=D.arf[x].a
j=k[0]
i=k[1]
h=k[2]
k=C.b.F(j.a+m*k[3],r)
g=C.b.F(j.b+m-w,l)
J.aj(t.save())
t.translate(k-r,w+g-l)
g=f.f[q]
$.o()
k=new B.b7(C.K,C.O,C.R,C.S,C.N)
k.r=C.l.v(n*h).gl()
k.d=C.a2
k.c=i*2
d.D9(D.aE3,g,k)
t.restore()}}},
aWZ(d){var x,w,v,u,t,s,r=y.n,q=B.a([],r)
for(x=d.b,w=this.d+x*2,v=d.a,u=v*2,t=0;t<w;t+=x)for(s=0;s<this.e+u;s+=v)C.c.E(q,B.a([s,t],r))
return new Float32Array(B.du(q))},
aY(d){return d.d!==this.d||d.c!==this.c||d.b!==this.b}}
A.aao.prototype={
aW(d){var x=new A.ZA(this,new B.bi(),B.aD())
x.aV()
return x},
b6(d,e){y.ec.a(e)
e.B=this
e.aU()
return e}}
A.ZA.prototype={
gjo(){return!0},
cO(d){return new B.z(B.R(1/0,d.a,d.b),B.R(1/0,d.c,d.d))},
a0(b1,b2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8=this,a9="RenderBox was not laid out: ",b0=B.a([],y.x)
for(x=a8.B.r,w=x.length,v=0;v<x.length;x.length===w||(0,B.p)(x),++v){u=x[v]
t=$.a9.aw$.x.h(0,u)
s=t==null?null:t.gac()
if(s instanceof B.Q){t=B.c5(s.b8(a8),C.j)
r=s.fy
if(r==null)r=B.Y(B.aI(a9+B.U(s).m(0)+"#"+B.bV(s)))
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
q=B.af(o)
k=q.c
q=q.j("ed<1>")
j=y.G
i=1
h=0
for(;;){if(i>0){g=a8.fy
g=h<(g==null?B.Y(B.aI(a9+B.U(a8).m(0)+"#"+B.bV(a8))):g).b}else g=!1
if(!g)break
g=a8.fy
f=C.b.q(h/(g==null?B.Y(B.aI(a9+B.U(a8).m(0)+"#"+B.bV(a8))):g).b,0,1)
if(f<0.34)e=0
else e=f<0.72?1:2
g=new B.ed(o,0,3,q)
g.jt(o,0,3,k)
g=B.a4(g,j)
g.push(D.zM)
d=g[e]
a0=e+1
g=g[a0]
a1=D.vb[e]
a1=B.J(d,g,(f-a1)/(D.vb[a0]-a1))
a1.toString
a2=C.b.q(1-h/r,0,1)
a1=B.J(a1,C.l,C.c.ga6(D.DT).a[2]*a2)
a1.toString
i=a8.b15(a1)
for(g=h!==0,d=t+h,a3=0;a3<=20;++a3){a0=a8.fy
a4=(a0==null?B.Y(B.aI(a9+B.U(a8).m(0)+"#"+B.bV(a8))):a0).a*a3/20
a5=m.length
n.push(w+a4)
n.push(d)
m.push(o[2].v(i*a8.aX0(b0,a4,h)).P())
if(!g||a3===0)continue
a6=a5-20-1
a0=a5-1
C.c.E(l,B.a([a6-1,a6,a0,a6,a0,a5],x))}h+=36}b0=new Float32Array(B.du(n))
x=new Int32Array(B.du(m))
w=new Uint16Array(B.du(l))
$.o()
a7=B.jv(C.cV,b0,x,w,null)
b1.gbX().f5(a7,C.cY,B.n())
a7.i()},
aX0(d,e,f){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.B.f
for(x=d.length,w=1,v=0;v<d.length;d.length===x||(0,B.p)(d),++v){u=d[v]
t=n.fy
if(t==null)t=B.Y(B.aI("RenderBox was not laid out: "+B.U(n).m(0)+"#"+B.bV(n)))
s=u.c
r=t.a-s<m?0:e-s
q=Math.max(u.b-f,f-u.d)
p=1-Math.pow(C.b.q(r/m,0,1),2)
o=1-Math.pow(C.b.q(q/m,0,1),2)
w*=1-p*p*(o*o)}return 1-w},
b15(d){var x,w,v,u,t,s=this.B.d[2],r=(C.n.r5()+0.05)/4.5,q=new A.bp3(d,s)
if(q.$1(0)<=r)return 0
for(x=0,w=1,v=0;v<8;++v){u=(x+w)/2
t=q.$1(u)>r?new B.j(u,w):new B.j(x,u)
x=t.a
w=t.b}return w*0.56}}
A.aap.prototype={
n(d){return new A.V8(this,new B.au(this.c.a,y.O))}}
A.V8.prototype={
Z(){return A.c7_()}}
A.V9.prototype={
gaaV(){var x,w,v,u,t,s=this,r=s.d
if(r===$){x=B.H(y.aU,y.U)
for(w=y.z,v=0;v<4;++v)x.u(0,D.uS[v],new B.bj(null,w))
for(u=s.a.c.c.p3,t=u.length,v=0;v<u.length;u.length===t||(0,B.p)(u),++v)x.u(0,u[v],new B.bj(null,w))
s.d!==$&&B.ag()
s.d=x
r=x}return r},
ga6D(){var x,w,v,u,t,s=this,r=s.f
if(r===$){x=B.H(y.T,y.U)
for(w=s.a.c.c.p3,v=w.length,u=y.z,t=0;t<w.length;w.length===v||(0,B.p)(w),++t)x.u(0,w[t],new B.bj(null,u))
s.f!==$&&B.ag()
s.f=x
r=x}return r},
gBZ(){var x,w,v,u=this,t=u.r
if(t===$){x=u.gaaV()
x=B.a4(new B.ax(x,B.K(x).j("ax<2>")),y.U)
w=u.ga6D()
C.c.E(x,new B.ax(w,B.K(w).j("ax<2>")))
v=A.bNe(x)
u.r!==$&&B.ag()
u.r=v
t=v}return t},
aq(){var x=this
x.aN()
x.gBZ().a_(x.gaX1())
$.a9.ok$.push(new A.b5I(x))},
aQ(d){var x,w,v
this.aZ(d)
x=d.c.f
w=x.a
w=x.b.aO(new B.i(0,0,0+w.a,0+w.b))
x=this.a.c.f
v=x.a
v=x.b.aO(new B.i(0,0,0+v.a,0+v.b))
if(w.c-w.a!==v.c-v.a)this.gBZ().amM()},
aX2(){var x,w=this,v=w.gBZ().gbd().at
v.toString
x=v>16
if(x===w.w)return
w.w=x
w.a.c.w.$1(x)},
i(){this.gBZ().i()
this.aj()},
n(d){var x,w,v,u,t,s,r=this,q=null,p=r.a.c,o=p.c,n=p.f,m=d.ak(y.w).f.a.CW,l=n.a,k=l.b,j=C.c.gX(m),i=r.gBZ(),h=B.e4(0,new A.aal(m,i,k,q),q,0,0,0),g=B.b2(l)===C.C?200:400,f=r.e,e=B.a4(new B.ax(f,B.K(f).j("ax<2>")),y.U)
g=B.e4(0,new A.aao(m,k,g,e,q),q,0,0,0)
e=n.ghx()
x=n.ghx()
l=B.b2(l)===C.C||B.b2(l)===C.B?78:104
w=y.p
l=B.a([new B.a8(q,e.b-Math.min(x.b,l),q,q)],w)
for(v=0;v<4;++v){u=D.uS[v]
t=A.c8u(o,u)
if(t!=null){e=r.gaaV()
x=e.h(0,u)
l.push(new A.arq(t,r.a.c,e,r.ga6D(),f,x))}}s=r.a.c.d
if(s!=null)l.push(B.cx(B.cg(q,s,C.v,D.TN,q,q,q,q,q,C.lD,q,q,q),q,q))
l.push(new B.a8(q,k*0.34,q,q))
return B.hT(new A.EL(B.ds(new B.cB(B.aC(C.E,B.a([h,g,B.S(l,C.A,q,C.f,C.i,0,C.k)],w),C.p,C.a1,q),q),C.p,i,C.a0,q,q,C.ru,q,!1,C.a_),q),j,!0)}}
A.bvz.prototype={}
A.arq.prototype={
n(c2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=this,b0=null,b1=a9.d,b2=b1.f,b3=b2.a,b4=B.b2(b3)===C.C,b5=b2.b,b6=b3.a,b7=b3.b,b8=0+b6,b9=0+b7,c0=b5.aO(new B.i(0,0,b8,b9)),c1=b2.ghx()
if(B.b2(b3)===C.C){x=b5.aO(new B.i(0,0,b8,b9))
w=b2.gd2()
b9=b5.aO(new B.i(0,0,b8,b9))
v=new B.Y7(x.a+w,Math.min(620,b9.c-b9.a-2*b2.gd2()))}else{x=b5.aO(new B.i(0,0,b8,b9))
w=b2.gd2()
b9=b5.aO(new B.i(0,0,b8,b9))
v=new B.Y7(x.a+w,Math.min(420,(b9.c-b9.a)*0.38))}b5=a9.c
u=b5.c
b8=B.am(c2,C.x)
b8=b8==null?b0:b8.gai()
t=(b8==null?C.u:b8).a1(17)/17
s=b6-c1.ge9()
r=b4||s<=400?1:C.b.q(Math.max(2,C.b.b7(s,340)),1,Math.max(1,u.length))
q=s/r
p=b4?41:75
b6=B.a([],y.n)
for(o=0;o<r;++o)b6.push(C.h.F(o,2)*90)
b8=B.a([],y.e8)
for(b9=y.gf,o=0;o<r;++o)b8.push(B.a([],b9))
for(b9=B.bb(u,0,y.T),x=J.a3(b9.a),b9=b9.b,w=new B.b5(x,b9),n=43*t,m=128*t,b1=b1.e.b,l=q-26,k=c0.c-c0.a,j=(k-60)*0.88;w.p();){i=w.c
i=i>=0?new B.j(b9+i,x.gC()):B.Y(B.ay())
h=i.a
g=i.b
i=b4?j:l
f=B.b2(b3)===C.C
e=b1.h(0,g.z)
e.toString
d=A.at3(g,e,1)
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
a3=C.c.d5(b6,C.c.bw(b6,C.cZ))
b6[a3]=b6[a3]+(e+n+p)
a4=b8[a3]
a5=Math.min(q,Math.max(i,m))
a6=b4?C.h.F(h,2):C.b.F(h*0.618+0.2,1)
a4.push(new B.am6([g,new B.z(i,e),a6,h,a5]))}a3=new A.bvB(a9,p)
b1=b2.ghx()
b3=B.b2(b3)===C.C||B.b2(b3)===C.B?78:104
a7=Math.min(b1.b,b3)
b3=b5.b
b1=b3==null?b0:b3.c.length!==0
b3=a9.r.h(0,b5.a)
a8=new A.aro(b5,C.b.q(k*0.046,32,56),b3)
b3=u.length===0
b5=b3?0.3:0.62
b6=c1.a
if(b4){b9=b3?90:20
if(b3)b1=0
else b1=b1===!0?13:26
b3=B.a([new B.bf(C.aB,b0,b0,new B.a8(v.b,b0,a8,b0),b0)],y.p)
C.c.E(b3,new B.as(b8,a3,y.dZ))
b1=new B.W(new B.M(b6,a7,c1.c,b9),B.S(b3,C.A,b0,C.f,C.i,b1,C.k),b0)}else{b1=B.a([B.cg(C.aB,new B.a8(v.b,b0,a8,b0),C.v,b0,b0,b0,b0,b0,b0,new B.M(v.a,a7,0,90),b0,b0,b6)],y.p)
for(b3=B.bb(b8,0,y.al),b6=J.a3(b3.a),b3=b3.b,b8=new B.b5(b6,b3),b9=a7-8;b8.p();){x=b8.c
x=x>=0?new B.j(b3+x,b6.gC()):B.Y(B.ay())
w=C.h.F(x.a,2)
b1.push(B.cg(b0,a3.$1(x.b),C.v,b0,b0,b0,b0,b0,b0,new B.M(0,b9+w*90,0,20),b0,b0,q))}b1=B.ar(b1,C.q,C.f,C.i,0,b0)}return new B.bt(new B.a7(0,1/0,b7*b5,1/0),b1,b0)}}
A.aro.prototype={
n(d){var x,w,v,u,t=null,s=d.ak(y.w).f,r=this.c,q=D.aye.h(0,r.a)
q.toString
x=y.p
q=B.a([B.ak(t,t,t,new A.fK(q,s.EY(this.d).f3(C.n,D.au3),!1,!0,t),!1,t,t,t,!1,t,!1,t,t,!0,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t)],x)
w=r.b
if(w instanceof A.z_){v=w.b
u=w.c
C.c.E(q,B.a([C.bU,B.w(v,t,t,t,t,t,s.zI(16),t,t,t,t),new A.x_(u,C.n,t)],x))}return E.Mi(B.S(q,C.q,t,C.f,C.I,0,C.k),D.aZH,t)}}
A.ap8.prototype={
n(d){var x,w,v,u,t,s=null,r={}
r.a=r.b=r.c=r.d=null
x=this.c.a
r.d=x[3]
w=r.c=x[0]
r.b=x[1]
r.a=x[4]
v=d.ak(y.w).f
x=this.d.e.b.h(0,w.z)
x.toString
u=A.a1F(w.ax)
t=B.bH(new A.brd(r,u,v,x),s,w.c+", "+u,44,s,!1,new A.bre(r,this),16,C.ad,s)
if(B.N(d,C.z,y.l).w.ax)return t
return new B.hs(new A.brf(r,t),1.3,s)}}
A.agU.prototype={
aW(d){var x=new A.agV(this.e,null,new B.bi(),B.aD())
x.aV()
x.sbc(null)
return x},
b6(d,e){var x=this.e
e.sba0(x)
return x}}
A.agV.prototype={
sba0(d){if(d===this.K)return
this.K=d
this.aU()},
a0(d,e){var x,w,v,u,t=this
if(t.K){x=d.gbX()
w=t.gG()
v=e.a
u=e.b
x.dC(new B.i(v,u,v+w.a,u+w.b).bu(21),$.bY6())
t.hz(d,e)
d.gbX().a.restore()}t.hz(d,e)}}
A.HN.prototype={
aW(d){var x=new A.ad_(this.e,this.f,this.r,null,new B.bi(),B.aD())
x.aV()
x.sbc(null)
return x},
b6(d,e){e.saqY(this.e)
e.ab=this.f
e.aK=this.r
return e}}
A.ad_.prototype={
saqY(d){var x=this,w=x.K
if(d===w)return
if(x.y!=null)w.U(x.gdk())
x.K=d
if(x.y!=null)d.a_(x.gdk())
x.aU()},
gV0(){var x=C.b.F((this.K.gl()+this.aK)/this.ab,2),w=B.eT(D.aBS,D.aAr,C.dX.az(x>1?2-x:x))
w.toString
return w},
aM(d){this.oE(d)
this.K.a_(this.gdk())},
aG(){this.K.U(this.gdk())
this.lm()},
a0(d,e){return this.hz(d,e.W(0,this.gV0()))},
dv(d,e){var x=this.gV0()
e.ek(x.a,x.b,0,1)},
di(d,e){return d.kQ(new A.b0B(this),this.gV0(),e)}}
A.aaY.prototype={
n(d){var x,w,v,u,t,s,r=this,q=null,p=d.ak(y.w).f,o=B.b2(r.e.a)===C.C,n=B.a([],y.b)
for(x=r.c.p3,w=x.length,v=r.d.b,u=0;u<x.length;x.length===w||(0,B.p)(x),++u){t=x[u]
if(t.ax!=null&&v.h(0,t.z)!=null)n.push(t)}C.c.cj(n,new A.aXb())
w=B.a([],y.s)
for(v=x.length,u=0;u<x.length;x.length===v||(0,B.p)(x),++u){t=x[u]
if(t.ax==null)w.push(t.c)}if(o)s=0
else{x=B.am(d,C.x)
x=x==null?q:x.gai()
s=170*C.b.q((x==null?C.u:x).a1(10),10,17)/10}x=B.aL(22)
v=o?C.Bq:D.aay
return new B.b4(new B.aq(q,q,q,x,q,new B.cj(C.a4,C.a9,C.m,p.a.CW,C.hh,q),C.w),C.V,new B.W(v,B.bl(new A.aXc(r,o,s,n,w,p)),q),q)}}
A.anm.prototype={
n(d){var x,w,v,u,t=this,s=null,r=d.ak(y.w).f,q=t.w,p=q==null,o=t.c,n=o.ax,m=p?A.fB(n,2)+" m":A.a1F(n)
n=o.c
x=y.p
w=B.S(B.a([new A.fK(n,r.Ou(18,C.ai).ed(D.Eg),!1,!1,s),B.w(m,s,s,s,s,s,r.pY(13,D.YP).ed(D.Eg),s,s,s,s)],x),C.q,s,C.f,C.I,0,C.k)
v=new A.pu(o,t.d,t.e,s)
o=t.f
u=new A.bmw(t,o===0?B.S(B.a([w,v],x),C.q,s,C.f,C.I,4,C.k):B.ar(B.a([new B.a8(o,s,w,s),v],x),C.r,C.f,C.i,16,s))
A:{if(!p){q=B.bH(new A.bmu(u),s,n+", "+m,44,s,!1,q,8,C.ad,s)
break A}q=u.$1(!1)
q=new B.k6(q,s)
break A}return q}}
A.a2C.prototype={
n(d){var x,w,v,u,t,s,r=null,q=this.c,p=q.ax,o=this.d.b,n=o.h(0,q.z),m=o.h(0,"humano")
if(p==null||n==null||m==null)return C.a5
x=p<0.25
w=x?"junto a una moneda de 1 \u20ac":"junto a una persona"
o=d.ak(y.D)
if(o==null)o=C.dc
v=o.w.bl(d.ak(y.w).f.ov(13,D.Z2,C.bg))
u=A.at3(q,n,p)
t=x?D.aVf:A.at3(D.no,m,1.75)
q=B.am(d,C.x)
q=q==null?r:q.gai()
s=A.Kj(w,v,1/0,q==null?C.u:q,!1).a.a
return B.ak(r,r,r,new B.ch(!0,B.bl(new A.avt(this,s<=170,u,t,w,v,x,m,n,s)),r),!0,r,r,r,!1,r,!1,r,r,r,r,r,r,r,!0,r,r,r,r,"Tama\xf1o comparado, "+w,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},
a3h(d){return new B.z(d.a/0.96,d.b/0.94)}}
A.aei.prototype={
n(d){var x=this.c
return B.jg(new B.b4(D.Ua,C.V,B.cx(B.jg(D.a8k,x*0.7),null,null),null),x)}}
A.wZ.prototype={
Z(){return new A.aoy(new B.bj(null,y.z))},
i6(d,e){return this.d.$2(d,e)}}
A.aoy.prototype={
aeV(d){var x,w=this,v=Math.max(d.gft()-d.gl5(),0)>1,u=Math.max(d.gl4()-d.gft(),0)>1,t=d.b
t.toString
x=t>1
if(v!==w.e||u!==w.f||x!==w.r)w.R(new A.bpK(w,v,u,x))
return!0},
n(d){var x,w=this
w.a.toString
x=new B.ec(new A.bpL(w),new B.ec(new A.bpM(w),B.wF(B.jc(d).Xc(B.ot(C.v9,y.bN),!1),B.bl(new A.bpN(w,!1))),null,y.bT),w.d,y.c)
if(!w.r)return x
return B.B7(C.fV,x,new A.bpO(w,!1,new A.bpP()))}}
A.j2.prototype={
V(){return"Chapter."+this.b}}
A.a3_.prototype={
n(d){var x,w,v,u,t,s,r=this,q=null,p=r.f,o=p.a,n=p.b.aO(new B.i(0,0,0+o.a,0+o.b)),m=n.c-n.a
p=C.b.q((n.d-n.b)*0.11,54,110)
x=r.c
A:{if(D.l2===x){w=d.ak(y.w).f
v=r.d
u=B.ak(q,q,q,new A.fK(v.b,w.Nw(C.b.q(m*0.056,42,76),0.98),!1,!0,q),!1,q,q,q,!1,q,!1,q,q,!0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
t=B.w(v.d,q,q,q,q,q,w.ov(15,w.a.ay,C.bg),q,q,q,q)
v=B.a([u,C.cE,t,C.bh,new A.fK(v.e,w.zO(B.b2(o)===C.C?21:25,1.22),!1,!1,q),C.cf,new A.md(new A.hG(v.f,q,q,D.eq),q),new A.Va(v.r,r.r===C.X,r.w)],y.p)
o=v
break A}if(D.ro===x){o=r.aZs(d)
break A}w=d.ak(y.w).f
n=r.aZr()
s=n.b
o=B.a([B.ak(q,q,q,new A.fK(n.a,w.Nw(C.b.q(m*0.03,28,40),1.05),!1,!0,q),!1,q,q,q,!1,q,!1,q,q,!0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),C.by],y.p)
if(s.length===0)o.push(D.azg)
else C.c.E(o,s)
break A}return new B.W(new B.M(0,0,0,p),B.S(o,C.q,q,C.f,C.i,0,C.k),q)},
aZr(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0=new A.awq(),a1=e.c
if(D.eh===a1){x=e.d
w=x.fr.e
v=w==null
u=v?d:w.a
x=B.a4(a0.$1(x.fx),y.k)
if(!v&&u!=null)x.push(new A.md(new A.hG(w.d,"El d\xeda duraba "+A.fB(u,1)+" horas",d,w.e),d))
return new B.j("El mapa",x)}if(D.ei===a1){x=e.d
t=x.fr
s=t.b
v=B.a([],y._)
r=A.bvV("Temperatura media",t.a,15,D.aKK,A.cdd())
if(r!=null)v.push(r)
r=s==null?d:s.c
r=A.bvV("CO\u2082 en el aire",s,425,new B.j(0,Math.max(3000,(r==null?0:r)*1.05)),A.cda())
if(r!=null)v.push(r)
r=A.bvV("Ox\xedgeno en el aire",t.c,20.9,D.aF2,A.cdb())
if(r!=null)v.push(r)
v=B.a([new A.Um(v,d)],y.p)
C.c.E(v,a0.$1(x.go))
v.push(new A.md(new A.hG(x.gyF()?"Los colores sobre el mar son la temperatura media del a\xf1o, la del aire en superficie, seg\xfan un modelo: Scotese y otros, 2021.":"Para esta \xe9poca no hay un mapa de la temperatura del aire, y por eso el globo no la pinta.",d,d,D.eq),d))
return new B.j("El aire y el calor",v)}if(D.fe===a1){x=B.a([],y.p)
v=e.d
t=v.k4
if(t instanceof A.hG)x.push(new A.md(new A.hG(t.a,d,d,t.d),d))
q=A.bvV("Nivel del mar",v.fr.d,0,D.aKE,A.cdc())
if(q!=null)x.push(new A.Um(B.a([q],y._),d))
return new B.j("El hielo y la altura del mar",x)}if(D.dI===a1){x=e.d
v=B.a4(a0.$1(x.fy),y.k)
p=x.ok
o=d
n=d
r=!1
if(p instanceof A.hG){m=p.b
o=p.a
n=p.d
x=D.aSo.A(0,x.a)}else{x=r
m=d}if(x){x=B.a([],y.p)
if(m!=null)x.push(new A.CK(m,d))
x.push(new A.md(new A.hG(o,d,d,n),d))
C.c.E(v,x)}return new B.j("El mar por dentro",v)}if(D.eN===a1){x=e.d
v=x.k1
r=v.length===0?"Lo verde":"Lo verde y la tierra firme"
x=B.a4(a0.$1(x.id),y.k)
if(v.length!==0){l=B.a([D.b4w],y.p)
C.c.E(l,a0.$1(v))
C.c.E(x,l)}return new B.j(r,x)}if(D.ff===a1)return new B.j("Lo que lo cambi\xf3 todo",a0.$1(e.d.k2))
if(D.eO===a1){x=y.p
v=B.a([],x)
r=e.d
l=r.p1
if(l.length!==0)v.push(D.azh)
for(l=B.bb(l,0,y.bP),k=J.a3(l.a),l=l.b,j=new B.b5(k,l),i=e.x;j.p();){h={}
g=j.c
g=g>=0?new B.j(l+g,k.gC()):B.Y(B.ay())
h.a=null
f=h.a=g.b
g=B.a([new A.CK(f.a+", "+f.b,i[g.a]),new A.md(new A.hG(f.c,d,d,f.d),d)],x)
if(f.e!=null)g.push(new A.XA(new A.vt("Ir all\xed",d,!1,d,new A.awp(h,e),d),d))
C.c.E(v,g)}v.push(D.b4x)
C.c.E(v,a0.$1(r.k3))
return new B.j("C\xf3mo lo sabemos",v)}if(D.l2===a1||D.ro===a1)return D.aIW},
aZs(d){var x,w,v,u,t=this,s=null,r=y.p
r=B.a([new B.W(D.Bk,new A.XA(B.cf(C.L,B.a([new A.vt("Bajar a su mar",D.BM,!0,s,new A.awr(t),s),new A.vt("Ver sus "+t.d.p3.length+" animales",D.BG,!1,s,new A.aws(t),s)],r),C.aP,C.U,s,C.L,8,8),s),s)],r)
x=t.e
w={}
w.a=null
if(x!=null){w.a=x
v=x.a!=="hoy"
u=x}else{u=s
v=!1}if(v)r.push(new B.W(D.a9y,new A.aiW(u,new A.awt(w,t),s),s))
return r}}
A.XA.prototype={
n(d){return E.Mi(this.c,D.aZx,null)}}
A.CK.prototype={
n(d){var x=null,w=d.ak(y.w).f
return B.ak(x,x,x,new B.W(D.a9n,B.w(this.c,x,x,x,x,x,w.ov(15,w.a.ay,C.bg),x,x,x,x),x),!1,x,x,x,!1,x,!1,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x)}}
A.Va.prototype={
Z(){return new A.afo()}}
A.afo.prototype={
gUT(){var x=this.d
return x===$?this.d=this.a.d:x},
aQ(d){var x
this.aZ(d)
x=this.a.d
if(d.d!==x)this.d=x},
n(d){var x=this,w=null,v=B.a([B.bH(new A.b5K(d.ak(y.w).f),w,"Con m\xe1s detalle",44,w,x.gUT(),new A.b5L(x),8,C.iV,w)],y.p)
if(x.gUT())v.push(new A.md(new A.hG(x.a.c,w,w,D.eq),w))
return B.S(v,C.q,w,C.f,C.i,0,C.k)}}
A.Um.prototype={
n(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=d.ak(y.w).f,h=y.p,g=B.a([],h)
for(x=this.c,w=x.length,v=i.b,u=i.a.ay,t=0;t<x.length;x.length===w||(0,B.p)(x),++t){s=x[t].a
r=s[3]
q=s[5]
p=s[0]
o=s[4]
n=s[1]
m=s[2]
l=new B.P(!0,C.n,j,j,j,j,14,C.bg,j,j,j,j,1.45,j,j,j,j,j,j,j,j,j,j,C.dt,j,j)
s=v?B.aty().$1$textStyle(l):l
l=new B.P(!0,C.n,j,j,j,j,21,C.d2,j,j,j,j,1,j,j,j,j,j,j,j,j,j,j,C.dt,j,j)
k=v?B.bCe().$1$textStyle(l):l
k=B.ar(B.a([new B.dN(1,C.aU,new B.bS(r,j,s,j,j,j,j,j,j,j,j,j,j),j),new B.bS(q,j,k,j,j,j,j,j,j,j,j,j,j)],h),C.q,C.f,C.i,10,j)
l=new B.P(!0,D.h2,j,j,j,j,13,C.ai,j,j,j,j,1.45,j,j,j,j,j,j,j,j,j,j,C.dt,j,j)
s=v?B.aty().$1$textStyle(l):l
g.push(new B.W(C.tm,B.S(B.a([k,C.dT,new B.fr(new A.adD(p,o,u,j),j,D.aVp,j,j),D.aVE,new B.bS(n,j,s,j,j,j,j,j,j,j,j,j,j),new A.x_(m,D.h2,j)],h),C.q,j,C.f,C.i,0,C.k),j))}return B.S(g,C.A,j,C.f,C.i,0,C.k)}}
A.adD.prototype={
a0(d,e){var x,w=new A.b1Y(e),v=w.$1(1)
$.o()
x=B.n()
x.r=C.bk.gl()
d.ck(v,x)
x=d.a
J.aj(x.save())
x.clipRRect(B.iG(w.$1(1)),$.pq(),!0)
w=w.$1(this.b)
v=B.n()
v.r=this.d.gl()
d.ck(w,v)
x.restore()
x=e.a*this.c
x=B.mj(x,0,x+3,e.b,C.e8)
v=B.n()
v.r=C.l.gl()
d.ck(x,v)},
aY(d){return d.b!==this.b||d.c!==this.c||!d.d.k(0,this.d)}}
A.aiW.prototype={
n(d){var x=null,w=d.ak(y.w).f,v=this.c,u=v.w===D.jv?"Despu\xe9s lleg\xf3 el hielo":"Despu\xe9s"
return new B.a8(1/0,x,B.bH(new A.bhQ(this,u,w),x,u+": "+v.b,44,x,!1,this.d,8,C.ad,x),x)}}
A.abu.prototype={}
A.abw.prototype={
n(d){var x,w=B.a([],y.p),v=this.e
if(B.b2(v.a)===C.C){x=v.gnq()
w.push(B.e4(0,B.bL(B.hT(null,C.fj.v(0.95),!0),!0,null),D.b2_,0,0,x.d))}w.push(B.fl(new A.XV(this,new B.au(this.c.a,y.O)),D.b1T,v.gnq()))
return B.aC(C.E,w,C.p,C.a1,null)}}
A.XV.prototype={
Z(){var x=y.z
return new A.XX(new B.bj(null,x),new B.bj(null,x),new B.bj(null,x),D.l2)}}
A.XX.prototype={
gJj(){var x,w,v=this,u=v.d
if(u===$){x=v.gPY()
x=B.a4(new B.ax(x,B.K(x).j("ax<2>")),y.U)
x.push(v.r)
w=A.bNe(x)
v.d!==$&&B.ag()
v.d=w
u=w}return u},
gPY(){var x,w,v,u,t,s=this,r=s.w
if(r===$){x=B.H(y.f1,y.U)
w=s.a.c.c
v=B.a([D.l2],y.C)
if(w.w===D.jv)w=D.fe
else{w=D.ay1.h(0,w.a)
if(w==null)w=D.eh}w=D.ayF.h(0,w)
w.toString
C.c.E(v,w)
v.push(D.ro)
w=v.length
u=y.z
t=0
for(;t<v.length;v.length===w||(0,B.p)(v),++t)x.u(0,v[t],new B.bj(null,u))
s.w!==$&&B.ag()
s.w=x
r=x}return r},
gaeS(){var x,w,v,u,t,s=this,r=s.x
if(r===$){x=B.a([],y.fY)
for(w=s.a.c.c.p1,v=w.length,u=y.z,t=0;t<w.length;w.length===v||(0,B.p)(w),++t)x.push(new B.bj(null,u))
s.x!==$&&B.ag()
s.x=x
r=x}return r},
aq(){var x=this
x.aN()
x.gJj().a_(x.gaZv())
x.a.c.z.a_(x.gUV())
$.a9.ok$.push(new A.bkP(x))},
aQ(d){var x,w,v,u,t,s=this
s.aZ(d)
x=d.c
w=x.e
v=w.a
v=w.b.aO(new B.i(0,0,0+v.a,0+v.b))
w=s.a.c
u=w.e
t=u.a
t=u.b.aO(new B.i(0,0,0+t.a,0+t.b))
if(v.c-v.a!==t.c-t.a||x.f!==w.f)s.gJj().amM()
x=x.z
if(x===s.a.c.z)return
w=s.gUV()
x.U(w)
s.a.c.z.a_(w)},
i(){var x=this
x.a.c.z.U(x.gUV())
x.gJj().i()
x.aj()},
afi(){var x,w,v,u,t,s,r=this,q=$.a9.aw$.x.h(0,r.e),p=q==null?null:q.gac()
if(!(p instanceof B.Q)||p.fy==null)return
for(q=r.gPY(),q=new B.d_(q,B.K(q).j("d_<1,2>")).gaa(0),x=D.l2;q.p();x=v){w=q.d
v=w.a
u=w.b
w=$.a9.aw$.x.h(0,u)
t=w==null?null:w.gac()
if(!(t instanceof B.Q)||t.fy==null)return
w=B.c5(t.b8(p),C.j)
s=p.fy
if(s==null)s=B.Y(B.aI("RenderBox was not laid out: "+B.U(p).m(0)+"#"+B.bV(p)))
if(w.b>=s.b/2)break}if(x===r.y)return
r.y=x
r.a.c.r.$1(x)},
aZw(){var x,w,v=this.a.c,u=v.z.a
if(u==null)return
x=C.c.d5(v.c.p1,u)
if(x<0)w=null
else{v=this.gaeS()[x]
w=$.a9.aw$.x.h(0,v)}if(w==null)return
v=this.c
v.toString
B.qF(w,0.4,C.ez,C.aG,B.N(v,C.z,y.l).w.ax?C.t:C.tl)},
n(a3){var x,w,v,u,t,s,r,q,p,o=this,n=null,m={},l=o.a.c,k=l.c,j=l.d,i=l.e,h=l.f,g=l.w,f=l.x,e=l.y,d=i.a,a0=B.b2(d),a1=i.gnq(),a2=a1.d-a1.b
a1=B.jc(a3).Kw(!1)
x=o.gJj()
w=i.ga1U()
v=B.a([],y.p)
for(u=o.gPY(),u=new B.d_(u,B.K(u).j("d_<1,2>")).gaa(0),t=o.r;u.p();){s=u.d
r=s.a
q=s.b
v.push(new A.a3_(r,k,j,i,h,t,o.gaeS(),g,f,e,q))}a1=B.wF(a1,new A.EL(B.ds(new B.cB(E.Mi(new A.aj9(v,n),D.aY2,n),n),C.p,x,C.a0,n,w,n,n,!1,C.a_),n))
a0=a0!==C.C?n:new B.cj(C.a4,C.a9,C.m,B.a([C.fj.v(0),C.fj.v(0.95)],y.W),B.a([0,26/a2],y.n),n)
m.a=m.b=m.c=null
p=B.b2(d)===C.C||B.b2(d)===C.B?D.aMc:D.aMs
m.c=p.a
m.b=p.b
m.a=p.c
return new B.b4(new B.aq(n,n,n,n,n,a0,C.w),C.V,B.B7(C.fV,new B.ec(new A.bkN(o),a1,o.f,y.c),new A.bkO(m,a2)),o.e)}}
A.abv.prototype={
n(d){var x,w,v,u=null,t=this.c,s=t.gnq().c-t.ga1U().c
t=t.gnq()
x=s+(t.c-t.a)*0.55
t=B.a([],y.n)
for(w=x-s,v=0;v<=12;++v)t.push((s+w*v/12)/x)
w=B.a([],y.W)
for(v=0;v<=12;++v)w.push(C.F.v(0.76*(1-C.t7.az(v/12))))
return B.bL(new B.bf(C.T,u,u,new B.a8(x,1/0,new B.b4(new B.aq(u,u,u,u,u,new B.cj(C.T,C.al,C.m,w,t,u),C.w),C.V,u,u),u),u),!0,u)}}
A.aj9.prototype={
n(d){var x=null
return new B.bf(C.a4,x,x,new B.bt(C.ns,B.S(this.c,C.A,x,C.f,C.i,0,C.k),x),x)}}
A.fK.prototype={
Z(){return new A.a_V()}}
A.a_V.prototype={
cW(){},
n(d){var x,w,v,u,t={}
t.a=t.b=null
x=this.a
x.toString
t.b=x.c
t.a=x.e
w=d.ak(y.D)
if(w==null)w=C.dc
v=t.c=w.w.bl(this.a.d)
w=B.am(d,C.x)
u=w==null?null:w.gai()
if(u==null)u=C.u
t.d=u
if(x.f){x=v.r
x.toString
t.c=A.bTn(v,u.a1(x)/x)
t.d=C.u}return B.bl(new A.buI(t))}}
A.asI.prototype={
aq(){this.aN()
$.cu.cq$.a.N(0,this.gd8())},
i(){$.cu.cq$.a.O(0,this.gd8())
this.aj()}}
var z=a.updateTypes(["~()","j8(cY,hp)","q(p9)","P({background:hH?,backgroundColor:f?,color:f?,decoration:oX?,decorationColor:f?,decorationStyle:x4?,decorationThickness:d?,fontFeatures:L<q2>?,fontSize:d?,fontStyle:vF?,fontWeight:iM?,foreground:hH?,height:d?,letterSpacing:d?,locale:ov?,shadows:L<dr>?,textBaseline:nr?,textStyle:P?,wordSpacing:d?})","q(f2)","m(d)","d(vv)","Cf(B,q)","~(aP)","d(ph)","~(o9)","~(wE)","Nd?(m)","~(q)","vu(B,q)","d(fO,d,q)","~(nf)","~(cr)","~(AU)","~(AV)","+animal,column,row,span,text(fO,h,h,h,d)()","~(it)","h(h,+animal,column,row,span,text(fO,h,h,h,d))","e(B,rW)","wZ(B,a7)","~(h)","h(p9,p9)","A0(B,L<pV>,e?)","q(o8)","xC(f2)","aH(B,rW)","q(m,xC)","Yy(vw)","i5(B,rW)","~(ph,d,d)","~(j2)","~(tV)","a2?(tV)","~(f2)","e(f2?,f2?,i{left!q})","L<oT>(bs<m,a0?>[m])","L<hG>(m)","f2?(m?)","z4()","E7()","td()","~(f2?)","an<tn>()","j3(tn)","e(f2)","HR(B,q)","c4<f2,P>(f2,+size,style(z,P))","q(z_)","e(L<+animal,art,at,turn,width(fO,z,d,h,d)>)","HN(B,aY<d>)","h(fO,fO)","L<e>(L<hG>)","f?(a0?)","an<~>(T<o8>)","hG?(m)","~(fO)"])
A.b0D.prototype={
$0(){var x=this.a,w=x.d
if(w!=null)w.a.i()
x.d=new B.akW(this.b,x.e)},
$S:0}
A.b0E.prototype={
$2(d,e){return this.a.a3z(d,new B.z(B.R(1/0,e.a,e.b),B.R(1/0,e.c,e.d)))},
$S:33}
A.bxJ.prototype={
$1(d){var x,w,v=this,u=v.a,t=u.a
J.aj(t.save())
t.translate(2,2)
u.a1(v.b)
if(v.c.fx){x=v.d
t.translate(0,x.c-x.a)
u.h1(-1.5707963267948966)}x=v.d
t.translate(-x.a,-x.b)
x=v.e.gfG()
$.o()
w=B.n()
w.a=d
u.av(x,w)
t.restore()},
$S:1207}
A.bxI.prototype={
$3$blur$shift(d,e,f){var x,w,v=this.a
$.o()
x=B.n()
x.a=C.kS
if(e===0)w=null
else{w=e/2
w=B.q6(w,w,C.ci)}x.sko(w)
v.dC(null,x)
x=v.a
x.translate(0,f)
w=B.n()
w.r=d.gl()
v.b9(this.b,w)
this.c.$1(C.r7)
x.restore()},
$1(d){return this.$3$blur$shift(d,0,0)},
$S:1208}
A.bxK.prototype={
$0(){var x=this.a,w=C.h.F(x.a*16807,2147483647)
x.a=w
return w/2147483647},
$S:40}
A.b0G.prototype={
$1(d){var x=this.a
if(x.c!=null)x.e.bs()},
$S:2}
A.b0F.prototype={
$2(d,e){var x,w,v,u=null,t=B.R(1/0,e.a,e.b),s=B.R(1/0,e.c,e.d),r=B.N(d,C.af,y.l).w.r,q=new A.EA(new B.z(t,s),r,1)
s=this.c.a
t=B.a4(s.CW,y.G)
t.push(s.ch)
s=q.goA()
x=this.a
w=x.d
v=q.goA().CR(q.goA().d-10,10)
s=B.e4(0,new B.ii(B.ds(B.cx(new B.bt(D.TL,new A.aep(w,x.c,x.b,q,this.b.e,u),u),u,u),C.p,u,C.a0,new B.au(w.a,y.O),v,u,u,!1,C.a_),u),u,0,0,s.b)
v=q.goA()
return B.br(B.aC(C.E,B.a([s,B.bc(u,new A.aeg(x.a,u),u,u,u,v.c,r.b+14,u)],y.p),C.p,C.aj,u),u,u,new A.ar0(t,u),C.M)},
$S:257}
A.b44.prototype={
$2(d,e){var x=null,w=e?D.a5O:C.nP
return B.jg(new B.b4(new B.aq(w,x,B.cw(e?D.t0:C.jg,1),x,x,x,C.br),C.V,D.Wa,x),44)},
$S:60}
A.b8M.prototype={
$2(d,e){var x,w,v,u,t,s,r=null,q=B.am(d,C.x)
q=q==null?r:q.gai()
if(!((e.b-26)/2>=130*((q==null?C.u:q).a1(15)/15)))return B.S(this.a,C.A,r,C.f,C.i,16,C.k)
q=y.p
x=B.a([],q)
for(w=this.a,v=0;u=w.length,v<u;v+=2){t=w[v]
s=v+1
u=s<u?w[s]:C.a5
x.push(B.ar(B.a([new B.dN(1,C.aU,t,r),new B.dN(1,C.aU,u,r)],q),C.q,C.f,C.i,26,r))}return B.S(x,C.r,r,C.f,C.i,16,C.k)},
$S:69}
A.b0L.prototype={
$1(d){return this.a.agb()},
$S:2}
A.b0J.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.b0K.prototype={
$2(d,e){var x=this.a
return new B.hJ(new A.W5(x.d,x.c,B.b2(x.b.a)===C.C,e.y-e.e-x.e,x.a,null),null)},
$S:1209}
A.brg.prototype={
$0(){return this.b.d.$1(this.a.b)},
$S:0}
A.brh.prototype={
$2(d,e){var x,w,v,u=this,t=null,s=u.a,r=u.b.c
if(s.b===r)x=1
else x=e?0.1:0
x=C.n.v(x)
w=B.aL(22)
v=s.a
s=s.b===r?C.dJ:C.cb
return B.eg(new B.bf(C.Q,1,1,B.w(v,t,t,t,t,t,u.d.ov(14,s,C.bg),t,t,t,t),t),C.v,t,C.db,C.P,new B.aq(x,t,t,w,t,t,C.w),u.c,t,t,t,C.eU,t,t)},
$S:27}
A.bbx.prototype={
$2(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.a,i=l.c,h=a1.b,g=l.d,f=l.e,e=new B.Yu([j.e,i,h,j.b,j.c,g,f]),d=l.b
if(!e.k(0,d.d)){d.d=e
d.ayV(h,l.f,new A.bbu(j,i,f,g),g.a1(14)/14)}i=d.f
i===$&&B.b()
g=d.w
g===$&&B.b()
f=l.f
g=Math.max(0,i*(g+f)-f)
i=B.a([],y.p)
for(x=d.ga4v(),w=x.length,v=y.O,u=0;u<x.length;x.length===w||(0,B.p)(x),++u){t=x[u]
s=t.a
r=s[0]
q=s[1]
p=d.r
p===$&&B.b()
p+=f
o=s[2]
n=d.w+f
m=s[3]
i.push(new B.fF(q*p,o*n,k,k,Math.min(m*p-f,h),m*n-f,new A.ae1(r,j.d.b.h(0,r.z),s[3]>1,j.c,s[4],new A.bbv(j,t),k),new B.au(r.a,v)))}return new B.a8(k,g,B.aC(C.E,i,C.p,C.a1,k),k)},
$S:198}
A.bbu.prototype={
$3(d,e,f){var x=this,w=A.bTU(x.b,d,f,x.a.c),v=new A.bbw(x.c,e,x.d)
return v.$2(d.c,w.a)+3+v.$2(A.a1F(d.ax)+". "+d.e,w.b)},
$S:z+15}
A.bbw.prototype={
$2(d,e){return A.Kj(d,this.a.bl(e),this.b,this.c,!1).a.b},
$S:220}
A.bbv.prototype={
$0(){return this.a.a.$1(this.b.a[0])},
$S:0}
A.bbs.prototype={
$0(){var x,w,v,u,t,s,r,q=this,p=q.a,o=p.b
if(o!==0)o=o===5&&q.d.length>8
else o=!0
x=o?2:1
o=q.e
w=Math.min(x,o)
v=A.c78(q.f,o,w,x)
o=q.c.r
o===$&&B.b()
u=q.r
t=x>1
s=q.x.$3(p.a,w*(o+u)-u-q.w*2,t)
o=t?26:8
t=q.z?10:12
r=q.b
r.a=Math.max(r.a,(q.y+s+o+t*2+2-u*(x-1))/x)
return new B.am7([p.a,v.a,v.b,x,s])},
$S:z+20}
A.bbt.prototype={
$2(d,e){var x=e.a
return Math.max(d,x[2]+x[3])},
$S:z+22}
A.b3m.prototype={
$2(d,e){var x,w,v,u=this,t=null,s=B.aL(18),r=B.cw(e?D.t0:D.a4B,1),q=B.aL(18),p=u.c,o=B.a([p,u.d],y.W),n=y.p,m=B.a([],n),l=u.b,k=l.d
if(k!=null){x=u.e-3
w=u.f+1
v=l.e?26:8
m.push(B.bc(w+l.r+v,new A.aiL(e,new A.pu(l.c,k,t,t),t),t,t,x,x,w,t))}m.push(B.bc(0,B.hT(t,p,!0),1,t,0,0,t,t))
m.push(D.aEh)
p=u.e+1
l=l.c
x=u.a
m.push(B.bc(u.f+1,B.S(B.a([new A.fK(l.c,x.b,!1,!1,t),B.w(A.a1F(l.ax)+". "+l.e,t,t,t,t,t,x.a,t,t,t,t)],n),C.q,t,C.f,C.I,3,C.k),t,t,p,p,t,t))
return new B.b4(new B.aq(t,t,r,s,t,t,C.w),C.h4,B.mO(q,new B.b4(new B.aq(t,t,t,t,t,new B.cj(C.a4,C.a9,C.m,o,t,t),C.w),C.V,B.aC(C.E,m,C.p,C.a1,t),t)),t)},
$S:67}
A.bgS.prototype={
$3(d,e,f){return B.fX(B.Tk(C.Q,f,1+0.06*e),new B.c(5*e,0))},
$S:419}
A.awu.prototype={
$0(){return this.a.Am(this.b)},
$S:0}
A.aww.prototype={
$0(){return this.a.Am(this.b)},
$S:0}
A.awv.prototype={
$2(d,e){var x=null,w=C.F.v(0.5),v=B.aL(22),u=B.cw(e?C.l:D.zY,1),t=this.a,s=t==null,r=this.b,q=y.p,p=B.a([B.acy(new A.fK("Busca tu ciudad",r,!1,!1,x),!0,!0,!0,s)],q)
if(!s)p.push(new A.fK(t,r,!1,!1,x))
return new B.b4(new B.aq(w,x,u,v,x,x,C.w),C.V,new B.W(D.aah,B.ar(B.a([new B.ce(1,C.ak,B.aC(C.E,p,C.p,C.a1,x),x),D.a82],q),C.r,C.f,C.I,20,x),x),x)},
$S:67}
A.aC2.prototype={
$1(d){return!this.a.b.A(0,d)},
$S:17}
A.aC3.prototype={
$0(){return C.c.b2(this.b,this.a.gaE8())},
$S:0}
A.b7m.prototype={
$4(d,e,f,g){var x=this.a,w=C.hc.w4(x.d,f!=null)
x.d=w
x=w?1:0
return B.h0(e,C.P,B.N(d,C.z,y.l).w.ax?C.t:C.cm,null,x)},
$S:342}
A.b7l.prototype={
$3(d,e,f){return C.a5},
$S:68}
A.b79.prototype={
$2(d,e){var x,w=null,v=this.b.d.h(0,e.a.a),u=this.a,t=new A.b7a(u,e),s=B.a([],y.p),r=u.d
if(r==null)x=(v==null?w:v.b)!=null
else x=!0
if(x){x=v==null?w:v.b
s.push(t.$4$left(r,x,u.r.b,!0))}r=u.c
if(r==null)x=(v==null?w:v.a)!=null
else x=!0
if(x){x=v==null?w:v.a
s.push(t.$4$left(r,x,u.r.a,!1))}return B.aC(C.E,s,C.p,C.a1,w)},
$S:z+33}
A.b7a.prototype={
$4$left(d,e,f,g){var x,w,v,u=null,t=this.a,s=new A.b7b(t,e,this.b,g)
if(d==null)t=B.bL(new B.ch(!0,s.$1(!1),u),!0,u)
else{x=t.b
if(d.a==="hoy")w="Ir a hoy"
else{w=g?"Era anterior":"Era siguiente"
w=w+": "+d.c}v=t.f?22:24
v=new A.n2(x,B.bH(new A.b77(s),u,w,44,u,!1,new A.b78(t,d),v,C.ad,u),u)
t=v}return B.fl(t,new B.au(g,y.hf),f)},
$S:z+39}
A.b7b.prototype={
$1(d){var x,w,v=this,u=v.b
if(u==null)u=C.dB
else{x=v.a
w=v.c
if(x.f)u=new A.U3(w,40,new A.vu(v.d?D.BL:D.BH,44,!1,d,null),null)
else u=new A.agO(u,w,v.d,d,x.e,null)}return u},
$S:160}
A.b78.prototype={
$0(){return this.a.a.$1(this.b)},
$S:0}
A.b77.prototype={
$2(d,e){return this.a.$1(e)},
$S:53}
A.bba.prototype={
$3(d,e,f){var x=this.a
return new B.d6(new A.bb9(x,this.b,this.c,e),null,x.d.gWn(),null)},
$S:1210}
A.bb9.prototype={
$2(d,e){var x,w=this,v=w.a,u=A.bS7(v.d),t=w.b
if(v.e)t=-t
x=w.c
v=v.c
return B.fX(B.jg(B.jb(!1,new A.Ez("assets/eras/g"+C.e.f7(""+v.as,3,"0")+".webp",x,new B.au(v.a,y.O)),u.b*w.d),x),new B.c(t+u.a*x*0.62,0))},
$S:78}
A.bbb.prototype={
$2(d,e){return B.dE(C.Q,new B.bt(new B.a7(0,e.b,0,1/0),this.a,null),C.aD)},
$S:100}
A.b0C.prototype={
$2(d,e){var x=this.a,w=A.bS7(x.c)
return B.jb(!1,B.fX(e,new B.c(w.a*x.d,0)),w.b)},
$S:224}
A.aXw.prototype={
$0(){var x=this.a.w
if(x!=null)if(x.ghw()==="https")b.G.window.open(x.m(0),"_blank","noopener,noreferrer")},
$S:0}
A.aXv.prototype={
$2(d,e){var x=null,w=this.b,v=w.pY(13,e?C.l:this.a.r),u=this.a
w=B.a([B.aX(x,x,x,x,x,x,x,x,x,B.i6(x,x,x,x,C.eF,w.a.ay,x,x,x,x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x),u.c)],y.R)
u=u.f
if(u.length!==0)w.push(B.aX(x,x,x,x,x,x,x,x,x,x,u))
return new B.bf(C.T,1,1,B.fw(B.aX(w,x,x,x,x,x,x,x,x,v,x),x,x,x,x,x,x,x,x),x)},
$S:101}
A.aC9.prototype={
$2(d,e){var x,w,v=this,u=null,t=v.b,s=t==null,r=s?C.F.v(0.5):t,q=B.aL(22)
if(e)t=C.l
else if(s)t=D.zY
t=B.cw(t,1)
s=B.a([],y.p)
x=v.a
w=x.d
if(w!=null)s.push(new A.pT(w,v.c,18,u))
s.push(new B.ce(1,C.ak,new A.fK(x.c,v.d.ov(14,v.c,C.bg),!1,!1,u),u))
return new B.b4(new B.aq(r,u,t,q,u,u,C.w),C.V,new B.W(D.aai,B.ar(s,C.r,C.f,C.I,9,u),u),u)},
$S:67}
A.bBl.prototype={
aq7(d){var x=0,w=B.F(y.Q),v,u=this,t
var $async$$1=B.G(function(e,f){if(e===1)return B.C(f,w)
for(;;)switch(x){case 0:t=C.aM
x=3
return B.t(u.a.fs("assets/eras/"+d+".json",!1),$async$$1)
case 3:v=t.dN(f,null)
x=1
break
case 1:return B.D(v,w)}})
return B.E($async$$1,w)},
$1(d){return this.aq7(d)},
$S:1211}
A.bws.prototype={
$2(d,e){var x,w,v,u=B.a([],y.X)
for(x=J.a3(A.WB(d,e)),w=this.a;x.p();){v=w.h(0,x.gC())
if(v!=null)u.push(v)}return u},
$1(d){return this.$2(d,"src")},
$S:z+40}
A.bwv.prototype={
$1(d){var x,w,v,u,t,s,r=B.a([],y.h9)
for(x=A.asW(this.a.h(0,d)),w=x.length,v=this.b,u=0;u<x.length;x.length===w||(0,B.p)(x),++u){t=x[u]
s=A.cJ(t,"texto")
if(s==null)s=""
r.push(new A.hG(s,A.cJ(t,"nombre"),A.p8(t,"ma"),v.$1(t)))}return r},
$S:z+41}
A.bwu.prototype={
$1(d){var x,w,v=A.In(this.a,d)
A:{if(v!=null){x=A.cJ(v,"texto")!=null
w=v}else{w=null
x=!1}if(x){x=A.cJ(w,"texto")
if(x==null)x=""
x=new A.hG(x,A.cJ(w,"titulo"),null,this.b.$1(w))
break A}x=null
break A}return x},
$S:z+59}
A.bwt.prototype={
$1(d){var x,w,v,u=this.a,t=u==null?null:A.In(u,d)
A:{u=null
if(t!=null){u=A.p8(t,"valor")
x=A.p8(t,"min")
w=A.p8(t,"max")
v=A.cJ(t,"nota")
if(v==null)v=""
v=new A.Nd(u,x,w,v,this.b.$1(t))
u=v
break A}break A}return u},
$S:z+12}
A.aCd.prototype={
$3(d,e,f){return new B.jC(new B.km(C.b.q(e,0,1),y.h),B.fX(f,this.a.d.a4(0,1-e)),null)},
$S:391}
A.auu.prototype={
$2(d,e){var x=null,w=this.a.a,v=e?0.1:0
return new A.Cf(24,w,v,B.cx(new A.pT(D.BI,e?C.l:C.H,20,x),x,x),x)},
$S:z+7}
A.auv.prototype={
$2(d,e){var x=null,w=e?C.H:C.n
return new B.W(D.aa3,B.ar(B.a([new A.pT(D.BI,w,18,x),new B.ce(1,C.ak,B.dE(C.Q,B.w("Todas las eras",x,1,x,x,x,d.ak(y.w).f.Ol(14,1.2,C.bg),x,x,x,x),C.aD),x)],y.p),C.r,C.f,C.I,10,x),x)},
$S:63}
A.aTr.prototype={
$2(d,e){var x=this.a
return new A.vu(x.d,44,x.e,e,null)},
$S:z+14}
A.aCa.prototype={
$3(d,e,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l=null,k=new A.aCb(e),j=this.a,i=j.c,h=i.kZ(D.co),g=i.kZ(D.jw),f=B.aQu(h,g,e)
f.toString
i=i.a
x=k.$2(B.b2(i)===C.C?5:0,4)
w=h.c-h.a
v=g.c-g.a<230
u=k.$2(w<200?4:8,4)
t=k.$2(30,24)
s=1-e
r=B.a([C.H.v(0.12*s),C.ab,D.Yf],y.W)
q=B.aL(k.$2(30,24))
p=B.cw(C.l.v(0.14*s),1)
o=k.$2(24,20)
n=k.$2(B.b2(i)===C.C?24:20,22)
m=B.b2(i)===C.C?4:1
m=k.$2(m,v?0:2)
w=w<270?0:13
w=B.a4(j.ag1(m,n,k.$2(w,v?0:12.5),o),y.k)
w.push(new B.a8(Math.min(B.eB(k.$2(B.b2(i)===C.C?58:48,52)),(f.c-f.a-2*x-3*u)/4),l,new A.KF(j.f,j.r,0.6*s,l),l))
return B.fl(B.aC(C.E,B.a([new A.IL(t,new B.b4(new B.aq(l,l,p,q,l,new B.cj(C.aB,C.da,C.m,r,l,l),C.w),C.V,l,l),l),new B.kM(new B.W(new B.M(x,x,x,x),B.ar(w,C.A,C.f,C.i,u,l),l),l)],y.p),C.p,C.aj,l),l,f)},
$S:1212}
A.aCb.prototype={
$2(d,e){return d+(e-d)*this.a},
$S:20}
A.aCc.prototype={
$0(){return this.b.e.$1(this.a.a)},
$S:0}
A.bsQ.prototype={
$2(d,e){var x,w,v=null,u=this.a,t=u.e,s=!t,r=!s||e?C.l:C.n
if(t)t=0.16
else t=e?0.1:0
x=B.a([],y.p)
w=u.x
if(w>0){s=!s||e?C.l:C.H
x.push(new A.pT(u.d,s,w,v))}s=u.y
if(s>0)x.push(new B.W(C.i4,B.dE(C.Q,B.w(u.c,v,1,v,v,v,d.ak(y.w).f.ow(s,r,1.2,C.bg),v,v,v,v),C.aD),v))
return new A.Cf(u.f,u.w,t,B.S(x,C.r,v,C.cp,C.i,u.r,C.k),v)},
$S:z+7}
A.b9L.prototype={
$1(d){var x,w=this.a,v=!1
if(w.c!=null)if(w.gBf()==null){v=w.a.c
x=w.e
x===$&&B.b()
x=v.a!==x.a
v=x}if(v)w.R(w.gaab())},
$S:2}
A.b9K.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.f=!v
if(v){w=x.e
w===$&&B.b()}x.e=w
x.r=x.gI6()},
$S:0}
A.aGU.prototype={
$2(d,e){var x=this.a,w=x.c.b5E(x.d),v=w.b
return B.bL(B.jb(!0,B.fX(e,new B.c(0,22*w.a)),v),v<0.5,null)},
$S:422}
A.aCe.prototype={
$1(d){var x=this.a
return x.Q?null:x.H_()},
$S:2}
A.b7h.prototype={
$0(){var x=this.a;++x.cx
x.gwD().ala(this.b)
this.c.$0()},
$S:0}
A.b7e.prototype={
$0(){return this.a.eh(this.b)},
$S:1213}
A.b7c.prototype={
$1(d){var x,w=this.a
if(w.c==null)return
x=this.b
if(x>1)w.a6N(x-1)
else w.a.at.$0()},
$S:2}
A.b7i.prototype={
$0(){},
$S:0}
A.b7d.prototype={
$0(){var x=this.a,w=x.gds().as
return x.fx=w==null?null:w.a},
$S:0}
A.b7f.prototype={
$0(){},
$S:0}
A.b7g.prototype={
$2(d,e){var x=this.a,w=x.a
x.jj(new B.e3(C.b.q(w.a+d,-85,85),C.b.F(w.b+e+180,360)-180,C.b.q(w.c,1,24)))},
$S:85}
A.b7k.prototype={
$2(d,e){var x=this.a,w=this.b
x.aEe(new B.z(B.R(1/0,e.a,e.b),B.R(1/0,e.c,e.d)),w,d)
return x.aEu(d,w)},
$S:33}
A.b7j.prototype={
$1(d){return this.a.r.bs()},
$S:54}
A.aC6.prototype={
$1(d){return d},
$S:1214}
A.aC7.prototype={
$1(d){return null},
$S:31}
A.aC8.prototype={
$1(d){return d.i()},
$S:1215}
A.aC5.prototype={
$0(){var x=0,w=B.F(y.I),v,u=this,t
var $async$$0=B.G(function(d,e){if(d===1)return B.C(e,w)
for(;;)switch(x){case 0:x=3
return B.t(u.a.a.eh("assets/eras/"+u.b+".webp"),$async$$0)
case 3:t=e
v=B.pj(J.id(C.b3.gbP(t),t.byteOffset,t.byteLength))
x=1
break
case 1:return B.D(v,w)}})
return B.E($async$$0,w)},
$S:240}
A.aCi.prototype={
$1(d){return d.a.gyF()?this.a.c.z:0},
$S:z+6}
A.aCf.prototype={
$1(d){var x,w,v
if(d.e==null)x=0
else if(d===this.b&&d!==this.c)x=1
else{x=this.a.a
if(x==null)x=null
else{w=x.gb4()
v=x.r
if(w===D.a7)x=A.dg(v,0,x.gb4()===D.a7?0.6:0.45)*0.35+x.glJ()*4.5
else{w=A.dg(v,0,x.gb4()===D.a7?0.6:0.45)
x=w}x=1-A.dg(x,0.1,1)}if(x==null)x=1}return x},
$S:z+6}
A.aCg.prototype={
$2(d,e){var x=C.b.q((this.a.b.c-d)/(e-d),0,1)
return x*x*(3-2*x)},
$S:20}
A.aCh.prototype={
$1(d){return d.a.a==="hoy"?this.a.c.x:-1},
$S:z+6}
A.aCA.prototype={
$1(d){var x=B.a([],y.p),w=this.a,v=w.f
if(v!=null)x.push(v)
x.push(w.e)
return new B.bt(new B.a7(0,d,0,1/0),B.cf(C.L,x,C.aP,C.U,null,C.L,8,8),null)},
$S:144}
A.aCz.prototype={
$2(d,e){var x=this
return new A.wZ(new A.aCy(x.a,x.b,x.c,x.d,e,x.e,x.f,x.r,x.w),null)},
$S:z+24}
A.aCy.prototype={
$2(d,e){var x,w,v=this,u=null,t=v.a,s=t.c?C.a4:C.aL,r=v.b,q=t.b,p=q?D.Eu:C.p_,o=t.d,n=v.e.d
if(q&&!v.w){x=t.f
if(x==null)x=C.Qe}else x=u
w=q&&!v.w?t.e:u
return new B.bf(s,u,u,new A.a06(r.c,v.c,r.e,r.f,v.d,p,new B.z(o.c-o.a,n),new B.akV(v.f-(o.d-o.b-n),v.r),q,x,w,!v.x,!t.a,r.r,e,u),u)},
$S:101}
A.aCD.prototype={
$1(d){return A.Kj(d,this.a,1/0,this.b,!1).a.a},
$S:154}
A.aCB.prototype={
$2(d,e){return new A.vN(this.b,d,new A.n2(this.a.f,e,null),new B.au(d,y.a))},
$S:1216}
A.aCC.prototype={
$1(d){var x,w=this.a.c
w.w=d
x=w.gajc()
if(x!=null)w.b.fq(x.a,1.15)
w.S()
return d},
$S:194}
A.bv1.prototype={
$3(d,e,f){return A.Kj(d,this.a.bl(e),Math.max(1,f),this.b,!1).a.b},
$S:318}
A.bv2.prototype={
$2(d,e){var x,w,v,u,t,s=this,r=s.c,q=s.a,p=q.c.a
p=p.a==="hoy"?"Aqu\xed y ahora":"Hace "+A.Kq(p.y)
x=s.b
w=s.d
v=x.ahU(w)
u=r.$3(p,v,q.b==null?d:d-104)
p=B.a([],y.n)
v=s.e
if(v.length!==0)p.push(8+r.$3(v,w.zJ(14,1.35).f3(C.l,x.a.w).aP(C.cb),d))
if(q.d&&q.a)p.push(20+r.$3("16 \xb0C",w.Ok(13,C.l,1.3),d))
t=C.c.ez(p,0,C.b5)
p=q.b==null?u+6:Math.max(44,u)
v=r.$3(q.f,w.a1g(e,1.2,C.ai).f3(C.l,x.a.w),d)
q=q.e
r=q==null?0:8+r.$3(q,w.zJ(14,1.35).f3(C.l,x.a.w),d)
return p+v+r+t},
$S:20}
A.bv3.prototype={
$2$key(d,e){var x=this.a,w=x.a
return B.bL(new A.n2(x.b,d,null),!w,e)},
$1(d){return this.$2$key(d,null)},
$S:1217}
A.aCn.prototype={
$1(d){var x=d.f
if(x===(d.w?1:0)){x=d.r
x=x!==(d.x?1:0)}else x=!0
return x},
$S:z+2}
A.aCw.prototype={
$1(d){var x=d.a,w=this.a
return x.a===w.a&&x.b.k(0,w.b)&&x.c==w.c&&x.d===w.d},
$S:z+2}
A.aCt.prototype={
$2(d,e){return!J.au7(e,d.gpB())&&!J.au7(this.a,new B.i(d.a-4,d.b-1,d.c+4,d.d+1).gpB())},
$S:1218}
A.aCr.prototype={
$1(d){var x=!1
if(this.a)if(!d.z){x=this.b.h(0,d)
x.toString
x=x>0.3}return x},
$S:z+2}
A.aCo.prototype={
$1(d){return d.a.c==null},
$S:z+2}
A.aCp.prototype={
$2(d,e){var x,w=e.a.d?1:0,v=w-(d.a.d?1:0)
if(v!==0)w=v
else{w=this.a
x=w.h(0,e)
x.toString
w=w.h(0,d)
w.toString
w=C.b.ba(x,w)}return w},
$S:z+26}
A.aCu.prototype={
$1(d){var x=this,w=x.a.c,v=d?-12-x.b:12
v=w.a+v
w=x.c
return new B.i(v,w,v+x.b,w+x.d)},
$S:1219}
A.aCs.prototype={
$1(d){var x=this,w=x.a.$1(d)
return w.a>=6&&w.c<=x.b.a-6&&x.c.$2(w,x.d)},
$S:1220}
A.aCv.prototype={
$2(d,e){var x=this.a
return e?Math.min(d+x,1):Math.max(d-x,0)},
$S:1221}
A.aCq.prototype={
$1(d){var x,w=d.z&&d.f===0
if(w){x=d.b
if(x!=null)x.i()}return w},
$S:z+2}
A.aCm.prototype={
$0(){var x,w,v,u,t=null,s=this.a,r=s.c,q=r.a.as===690||this.b.a.c===D.uC,p=this.b,o=p.a.c
A:{if(D.Dd===o){x=r.w7(17,D.a3F,1.233,!0,C.ai)
break A}if(o==null){x=r.Ol(14,1.3,C.bg)
break A}x=r.ard(14,C.l,1.366,C.ai)
break A}w=p.a
v=x.d
if(v==null)v=s.d
u=q?D.Z1:t
x=B.dt(t,t,t,t,B.aX(t,t,t,t,t,t,t,t,t,x.b54(u,v,q?D.an5:D.aul),w.a),C.ae,C.Y,t,s.e,C.mY)
x.jg(p.a.c==null?s.f:1/0)
return x},
$S:1222}
A.aCj.prototype={
$0(){return this.a.a6Q(this.b,this.c)},
$S:0}
A.aCk.prototype={
$0(){var x,w=this.b,v=this.c,u=v.c
v=v.a.d
x=v?C.l:this.a.c.a.ay
if(v){$.o()
v=B.n()
v.r=D.t0.gl()
v.z=C.JJ
w.ap(u,11.5,v)}$.o()
v=B.n()
v.r=x.gl()
w.ap(u,8.5,v)
v=B.n()
v.r=C.F.gl()
w.ap(u,6.5,v)
v=B.n()
v.r=x.gl()
w.ap(u,4.5,v)
return null},
$S:0}
A.aCl.prototype={
$0(){return this.a.a6Q(this.b,this.c)},
$S:0}
A.aCF.prototype={
$3(d,e,f){var x,w,v,u,t,s,r=null,q=this.a.c,p=B.a([],y.p)
for(x=J.a3(e),w=y.ez;x.p();){v=x.gC()
u=v.a
t=v.b
s=v.e
s.toString
p.push(new B.Fe(v,new B.oR(u,s,new A.aCE(),C.ad,!1,r,r,22,44,r),new B.au(new B.j(u,t),w)))}return B.eE(C.aa,!0,r,new B.Ea(new A.bix(q,e,q),p,r),C.v,r,0,r,r,r,r,r,C.cy)},
$S:z+27}
A.aCE.prototype={
$2(d,e){return C.dB},
$S:60}
A.bzP.prototype={
$1(d){return d.b},
$S:z+28}
A.aCx.prototype={
$1(d){return B.d3(new B.c(d,this.a.a.b),44,44)},
$S:1223}
A.aNf.prototype={
$2(d,e){var x=null,w=this.a,v=w.e?C.a9:C.Q,u=B.am(d,C.x)
u=u==null?x:u.gai()
return new B.bf(v,x,x,new B.bt(new B.a7(0,(u==null?C.u:u).a1(340),0,1/0),w.f,x),x)},
$S:101}
A.b7o.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p=null,o={}
o.a=o.b=null
x=e.a
o.b=x
o.a=e.gMt()
if(x.a==="hoy")return C.a5
w=this.b
w.e.dU(0,new A.b7n(o))
v=w.aba(o.b)
u=v.b
u===$&&B.b()
t=v.c
t===$&&B.b()
s=this.a
r=s.a
q=o.a==null?1:0
t=B.a([B.bc(p,new A.n2(r,B.jb(!0,new B.di(e.c,!1,B.ak(p,p,p,B.w(o.b.c,p,1,p,p,!1,u,p,p,p,C.u),!0,p,p,p,!1,p,!1,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),p),q),p),p,p,t.a,p,t.b,p)],y.p)
if(o.a!=null)t.push(B.e4(0,new B.cB(B.br(p,p,p,new A.aiw(e,w.gaOJ(),s.b.gmd(),e.b),C.M),p),p,0,0,0))
return B.aC(C.E,t,C.p,C.a1,p)},
$S:z+30}
A.b7n.prototype={
$2(d,e){var x=this.a,w=x.b,v=x.a,u=v==null,t=u?null:v.a.a
v=u?null:v.b.a
v=C.c.A(B.a([w.a,t,v],y.d4),d)
if(!v||x.a==null)e.i()
return!v},
$S:z+31}
A.bgI.prototype={
$1(d){return this.a.bl(this.b.EY(d).b4y(C.at))},
$S:130}
A.bgJ.prototype={
$1(d){var x=null,w=B.dt(x,x,1,x,B.aX(x,x,x,x,x,x,x,x,x,this.b.$1(d),this.a.c),C.ae,C.Y,x,C.ck,C.an)
w.cV()
return w},
$S:1224}
A.bgG.prototype={
$1(d){return d.b.a.or(C.aE)},
$S:1225}
A.b_4.prototype={
$2(d,e){var x=this.a,w=(e+x*d)*this.b,v=this.c
return new B.j((d+w)*v,(e-x*w)*v)},
$S:1226}
A.b_5.prototype={
$7(d,e,f,g,h,i,j){var x=f-e,w=A.dg(d,e,f),v=1-w
f=2*w
return g*v*v*(1+f)+h*w*w*(3-f)+i*x*w*v*v-j*x*w*w*v},
$S:1227}
A.aOQ.prototype={
$0(){return this.a.aL()*2-1},
$S:40}
A.bBP.prototype={
$1(d){return"."},
$S:128}
A.bB8.prototype={
$1(d){var x
if(d<0.1)x=A.fB(d*1e6,0)+" a\xf1os"
else x=d<1?A.fB(d*1000,0)+" mil a\xf1os":A.fB(d,1)+" millones de a\xf1os"
return x},
$S:22}
A.bDE.prototype={
$1(d){return Math.log(1+d/this.a)},
$S:1}
A.bkZ.prototype={
$2(d,e){return this.a.bl(this.b.Nw(d,e).b5b(C.at,0,B.a([new B.dr(D.a1W,C.j,d*0.22)],y.S)))},
$1(d){return this.$2(d,1)},
$S:1228}
A.bl_.prototype={
$2(d,e){var x,w=null,v=B.dt(w,w,w,w,B.aX(w,w,w,w,w,w,w,w,w,this.a.$1(e),d),C.ae,C.Y,w,C.ck,C.an)
v.cV()
x=v.b.c
v.i()
return x},
$S:208}
A.bl0.prototype={
$1(d){return this.a.$2(d.c,100)/100*0.27},
$S:z+9}
A.bkY.prototype={
$1(d){return Math.max(1,(""+C.b.aS(d)).length)},
$S:74}
A.bkX.prototype={
$2(d,e){var x,w=null,v=B.dt(w,w,w,w,B.aX(w,w,w,w,w,w,w,w,w,e,d),C.ae,C.Y,w,C.ck,C.an)
v.cV()
x=v.kY()
v.i()
return C.c.gX(x).gkS()},
$S:220}
A.bvv.prototype={
$1(d){return this.a.a.a[d.a].b.a},
$S:z+9}
A.bvt.prototype={
$2(d,e){return d+e.b*this.a.b},
$S:1229}
A.bvw.prototype={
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
t.a.a.MR(x,u,f*(1-v),f*v)
w.restore()},
$S:z+34}
A.bvu.prototype={
$1(d){return!d.a},
$S:1230}
A.bvs.prototype={
$1(d){var x,w=this.a-d
A:{if(w<=0){x=0.15
break A}if(1===w){x=0.6
break A}x=1
break A}return x},
$S:47}
A.aCI.prototype={
$1(d){var x=this.a
if(!x.Q)x.b.yC(x.d.dx)},
$S:2}
A.aCK.prototype={
$1(d){return d.e},
$S:z+37}
A.aCJ.prototype={
$0(){var x=this.a.c
x.a=this.b
x.S()
return null},
$S:0}
A.b7t.prototype={
$0(){var x=$.a9.aw$.x.h(0,this.a.e)
return x==null?null:x.gac()},
$S:1231}
A.b85.prototype={
$1(d){return this.a.aEO()},
$S:2}
A.b7L.prototype={
$1(d){return d.a==="hoy"},
$S:z+4}
A.b7M.prototype={
$0(){var x,w=this.b,v=this.a,u=v.c,t=w.gnA()
v=this.c?v.a:v.b
x=$.ah()
x=new A.MZ(u,t,new A.abu(x),v,D.co,D.v2,x)
x.a_(w.gaEQ())
return w.w=x},
$S:0}
A.b7N.prototype={
$1(d){var x=this.a
x.y=!0
x.aeM()},
$S:11}
A.b7I.prototype={
$0(){this.a.AE()
return null},
$S:0}
A.b81.prototype={
$1(d){var x=this.a.a
return B.cH(new B.ao(x,new A.b82(d),B.af(x).j("ao<1>")))},
$S:z+42}
A.b82.prototype={
$1(d){var x=d.a
return x===this.a&&x!=="hoy"},
$S:z+4}
A.b80.prototype={
$1(d){return d.a!=="hoy"},
$S:z+4}
A.b8_.prototype={
$0(){return this.a.z=!0},
$S:0}
A.b7x.prototype={
$0(){return this.a.Q=this.b},
$S:0}
A.b7K.prototype={
$0(){return this.a.as=!0},
$S:0}
A.b7O.prototype={
$0(){return this.a.ch++},
$S:0}
A.b7P.prototype={
$0(){var x=this.a
x.at=this.b
x.x=!0},
$S:0}
A.b7Z.prototype={
$0(){var x=this.a
x.at=x.x=!1;++x.ch},
$S:0}
A.b7u.prototype={
$0(){return this.a.ax=null},
$S:0}
A.b7J.prototype={
$0(){var x,w,v=this.a
if(v.c==null||v.ay||v.dx.gbE())return
x=$.a9.aw$.d.c
if(x==null||C.c.A(v.dx.gd9(),x)){w=v.db
w=w==null?null:w.b
w=w===!0}else w=!1
if(w)v.dx.bs()},
$S:0}
A.b7A.prototype={
$0(){var x=this.a
if(x.c!=null)x.R(new A.b7z(x))},
$S:0}
A.b7z.prototype={
$0(){return this.a.fy=!0},
$S:0}
A.b7B.prototype={
$0(){var x=this.a
if(x.c!=null)x.R(new A.b7y(x))},
$S:0}
A.b7y.prototype={
$0(){return this.a.k2=!0},
$S:0}
A.b7H.prototype={
$1(d){var x,w=!1
if(this.a.c!=null){x=this.b
if(x!=null){w=x.e
w=w==null?null:w.e!=null
w=w===!0&&x.b&&C.c.cd(x.gd9(),B.fo())}}if(w)this.b.bs()},
$S:2}
A.b84.prototype={
$2(d,e){var x,w=B.R(1/0,e.a,e.b),v=B.R(1/0,e.c,e.d),u=B.N(d,C.af,y.l).w,t=B.am(d,C.x)
t=t==null?null:t.gai()
x=this.b
return new B.d6(new A.b83(this.a,x,new A.EA(new B.z(w,v),u.r,C.b.q((t==null?C.u:t).a1(14)/14,1,1.3))),null,x,null)},
$S:163}
A.b83.prototype={
$2(d,e){return this.a.aEX(d,this.b,this.c)},
$S:32}
A.b7Q.prototype={
$0(){var x=this.a
x.r=null
x.S()
return null},
$S:0}
A.b7U.prototype={
$1(d){return new B.ji(C.dr,C.j,!0,C.aL,!1,this.a?d.$0():C.a5,null)},
$S:1232}
A.b7R.prototype={
$0(){return new A.z4(this.b,this.c,this.a.gqf(),null)},
$S:z+43}
A.b7S.prototype={
$0(){return new A.E7(this.a,null)},
$S:z+44}
A.b7T.prototype={
$0(){var x=this.b,w=x.as,v=this.a,u=v.b.a
return new A.td(!w,new A.MQ(B.On(u,C.c.d5(u,v.a)+1),v.b.aie(v.a),x.gnA().y,this.c,x.gqf(),x.gTv(),null),null)},
$S:z+45}
A.b7W.prototype={
$0(){return this.a.abz(!1)},
$S:0}
A.b7X.prototype={
$0(){return this.a.abz(!0)},
$S:0}
A.b7Y.prototype={
$1(d){var x=this.a
x.R(new A.b7V(x,d))
x.R2()},
$S:z+46}
A.b7V.prototype={
$0(){return this.a.ax=this.b},
$S:0}
A.b7v.prototype={
$1(d){this.a.sa13(d)
return d},
$S:4}
A.b7w.prototype={
$1(d){this.a.sa13(d)
return d},
$S:4}
A.b7F.prototype={
$0(){return A.bzS(this.a,this.b)},
$S:z+47}
A.b7G.prototype={
$1(d){var x,w=null,v=d.b.length,u=y.p,t=B.a([new B.dp("Intervalo PBDB",this.b,w),new B.dp("Registros con paleoposici\xf3n",""+v,w),D.b_P],u)
if(v!==0){v=this.a
x=this.c
t.push(B.ar(B.a([B.b3(B.fI(B.w(v.CW===x.a?"Ocultar f\xf3siles":"Ver en el globo",w,w,w,w,w,w,w,w,w,w),new A.b7D(v,x,d),w),1),new B.l7(!1,new A.b7E(d),"Exportar f\xf3siles",w)],u),C.r,C.f,C.i,0,w))}return B.S(t,C.r,w,C.f,C.i,0,C.k)},
$S:z+48}
A.b7D.prototype={
$0(){var x=this.a
x.R(new A.b7C(x,this.b,this.c))
x.w.eV(D.co)},
$S:0}
A.b7C.prototype={
$0(){var x,w,v,u=this.a,t=this.b.a
u.CW=u.CW===t?null:t
t=B.a([],y.eH)
for(x=this.c.b,w=x.length,v=0;v<w;++v)t.push(x[v].w)
u.cx=t},
$S:0}
A.b7E.prototype={
$0(){var x,w,v,u,t="[^a-z0-9]+",s=this.a,r=s.a,q=B.bZ(t,!0,!1)
q=B.cc(r.toLowerCase(),q,"_")
x=B.bZ("^_+|_+$",!0,!1)
B.cc(q,x,"")
q=s.c
x=B.dm(q,!0)
B.cc(x,"-","")
x=A.cdp(s)
w=B.dm(q,!1)
s=""+s.b.length
v=C.e.aF(w,0,10)
u=B.cc(v,"-","")
v=B.bZ(t,!0,!1)
return new B.mW(x,new B.pF("Paleobiology Database (PBDB), CC BY 4.0 (https://paleobiodb.org). Ocurrencias f\xf3siles marinas del intervalo "+r+" ("+s+" registros con paleocoordenadas reconstruidas por modelo tect\xf3nico). Consultado v\xeda Nautila (https://nautila.app) el "+w+".",C.c.aC(B.a(["@misc{pbdb_"+B.cc(r.toLowerCase(),v,"_")+"_"+u+",","  author = {{Paleobiology Database}},","  title = {{Marine fossil occurrences for "+B.a1D(r)+"}},","  howpublished = {Paleobiology Database API v1.2, CC BY 4.0},","  year = {"+B.cs(q.c6())+"},","  url = {https://paleobiodb.org},","  note = {"+s+" registros marinos con paleocoordenadas. Consultado v\xeda Nautila el "+w+".},","}"],y.s),"\n")))},
$S:64}
A.b8u.prototype={
$1(d){var x=this.a
if(x.c!=null)x.Ik(x.a.d).bs()},
$S:2}
A.b8m.prototype={
$0(){return this.a.H0(-1)},
$S:0}
A.b8n.prototype={
$0(){return this.a.H0(1)},
$S:0}
A.b8o.prototype={
$0(){var x=this.a
return x.H0(-x.gQd())},
$S:0}
A.b8p.prototype={
$0(){var x=this.a
return x.H0(x.gQd())},
$S:0}
A.b8l.prototype={
$1(d){return this.a.Ik(d).gbE()},
$S:z+4}
A.b8s.prototype={
$2(a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=null,a3={}
a3.a=a3.b=null
x=this.a
w=x.a
w.toString
v=w.c
u=w.d
a3.b=u
a3.a=w.f
t=x.gQd()
s=C.b.bR(v.length/t)
r=this.b
q=a5.d
p=r.ak4(new B.z(B.R(1/0,a5.a,a5.b),B.R(1/0,a5.c,q)))
o=this.c
n=p.b
m=A.c73(a4,v,new B.z((p.a-o*(t-1))/t-6,(n-o*(s-1))/s-6),B.b2(w.e.a)===C.C)
w=new B.M(3,3,3,3)
l=m.c
k=w.ge9()
w=l.b+(w.gcN()+w.gcR())
j=w+o
i=j*s-o-n
n=x.f
q=n==null?x.f=B.ls(Math.max(0,Math.min(i,r.b+(C.h.dr(C.c.d5(v,u),t)+0.5)*j-q/2)),!0,a2,a2):n
h=new A.b8t(a3,x,new B.z(l.a+k,w),m)
x=i>0.5
w=x?a2:C.vA
n=y.p
l=B.a([],n)
for(k=B.af(v),g=k.c,k=k.j("ed<1>"),f=0;f<v.length;f+=t){e=B.a([],n)
for(d=new B.ed(v,f,a2,k),d.jt(v,f,a2,g),d=d.hO(0,t),a0=d.$ti,d=new B.b6(d,d.gI(0),a0.j("b6<aA.E>")),a0=a0.j("aA.E");d.p();){a1=d.d
e.push(h.$1(a1==null?a0.a(a1):a1))}l.push(B.ar(e,C.r,C.f,C.i,o,a2))}w=B.a([B.ds(B.S(l,C.r,a2,C.f,C.i,o,C.k),C.p,q,C.a0,a2,r,w,a2,!1,C.a_)],n)
if(x)w.push(B.bc(a2,D.adX,r.b,a2,0,0,0,a2))
return B.aC(C.E,w,C.p,C.a1,a2)},
$S:121}
A.b8t.prototype={
$1(d){var x=this,w=d.a,v=w==="hoy"?"Aqu\xed y ahora":"Hace "+A.Kq(d.y),u=x.a,t=u.b,s=x.d
return B.tW(B.bH(new A.b8q(u,d,s),null,d.c+". "+v,44,x.b.Ik(d),d===t,new A.b8r(u,d),s.a.a[5]+3,C.f5,null),new B.au(w,y.O),x.c)},
$S:z+49}
A.b8r.prototype={
$0(){return this.a.a.$1(this.b)},
$S:0}
A.b8q.prototype={
$2(d,e){var x=this.b
return new A.HR(x,this.c,x===this.a.b,e,null)},
$S:z+50}
A.b9k.prototype={
$1(d){var x=this
return x.a.bl(A.z3(x.b,C.c.ga6(x.c)).zJ(d,x.d.a[2]))},
$S:130}
A.b9f.prototype={
$1(d){var x=d.a==="hoy"?"Aqu\xed y ahora":"Hace "+A.Kq(d.y)
return A.bV1(B.cc(x," ","\xa0"),this.a)>this.b},
$S:z+4}
A.b9g.prototype={
$1(d){return this.a.bl(A.z3(this.b,this.c).EY(d).ed(D.aq6))},
$S:130}
A.b9l.prototype={
$1(d){return J.rt(d,new A.b9m(),y.i).bw(0,C.b5)},
$S:1233}
A.b9m.prototype={
$1(d){return d.a.b},
$S:1234}
A.b9h.prototype={
$2(d,e){return new B.c4(d,e.b,y.e)},
$S:z+51}
A.b9i.prototype={
$1(d){return d.b},
$S:1235}
A.b9j.prototype={
$2(d,e){var x,w=d.r
w.toString
x=e.r
x.toString
return w<=x?d:e},
$S:1236}
A.b3n.prototype={
$4(d,e,f,g){var x=null
return new B.a8(x,f,new B.bf(new B.cK(0,g),1,x,B.w(d,x,x,x,x,x,e,this.a.a?C.ar:C.ae,x,x,C.u),x),x)},
$S:1237}
A.b45.prototype={
$2(d,e){var x=null
return B.jg(new B.b4(new B.aq(C.n.v(e?0.1:0),x,x,x,x,x,C.br),C.V,B.cx(new A.pT(D.BJ,C.n,this.a.d,x),x,x),x),48)},
$S:60}
A.aDR.prototype={
$5$alignment$alignmentPolicy$curve$duration(d,e,f,g,h){var x
d.bs()
x=d.e
if(x!=null)B.qF(x,0.5,C.ez,C.bb,C.t)},
$1(d){var x=null
return this.$5$alignment$alignmentPolicy$curve$duration(d,x,x,x,x)},
$2$alignmentPolicy(d,e){return this.$5$alignment$alignmentPolicy$curve$duration(d,null,e,null,null)},
$4$alignment$curve$duration(d,e,f,g){return this.$5$alignment$alignmentPolicy$curve$duration(d,e,null,f,g)},
$S:200}
A.aF8.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o
for(x=B.bb(this.a.a,0,y.dc),w=J.a3(x.a),x=x.b,v=new B.b5(w,x),u=this.c,t=d.a,s=this.b;v.p();){r=v.c
r=r>=0?new B.j(x+r,w.gC()):B.Y(B.ay())
q=r.b
p=q.a
o=q.c
J.aj(t.save())
t.translate(p.a-o.a*s,p.b-o.b*s)
t.scale(s,s)
u[r.a].a0(d,C.j)
t.restore()}},
$S:38}
A.aF7.prototype={
$1(d){var x,w,v,u,t,s=this
d.a1(0.25)
x=s.a
$.o()
w=B.n()
v=s.b
u=s.c
t=s.d
w.sko(B.q6(v.a*u*t,v.b*u*t,C.ci))
d.dC(new B.i(0,0,0+x.a,0+x.b),w)
s.e.$1(d)
d.a.restore()},
$S:38}
A.aF9.prototype={
$3(d,e,f){var x,w
if(f<0.004)return
x=this.a.a
$.o()
w=B.n()
w.r=B.rK(0,0,0,f).gl()
w.Q=C.eo
this.b.hn(d,e,x,w)},
$S:1238}
A.aI6.prototype={
$1(d){var x,w,v,u,t=this.a,s=t.y=!1,r=t.w.$0()
if(t.z||r==null||r.y==null)return
x=B.a([],y.x)
for(w=t.x,w=B.dl(w,w.r,B.K(w).c),v=w.$ti.c;w.p();){u=w.d
if(u==null)u=v.a(u)
if(u.y!=null?u.fy!=null:s){u=A.c2y(u,r)
if(u!=null)x.push(u)}}if(!B.d8(x,t.a))t.sl(x)},
$S:2}
A.aI7.prototype={
$1(d){var x=d.b8(this.a),w=d.gG()
return B.eS(x,new B.i(0,0,0+w.a,0+w.b))},
$S:1239}
A.aI9.prototype={
$1(d){return this.a.ay=!1},
$S:2}
A.aI8.prototype={
$1(d){var x=this.a
if(x.f.length!==0)x.S()},
$S:2}
A.bkG.prototype={
$0(){var x=this.a,w=this.b
x.b=x.b*10+(w.glq()-48);++x.a;++w.b},
$S:0}
A.aUz.prototype={
$2(d,e){var x=this.a,w=x.d
return B.br(null,null,null,new A.aoN(e,w,x.e,D.atH,new B.cR(B.a([e,w],y.A))),C.M)},
$S:50}
A.bp3.prototype={
$1(d){return B.J(this.a,this.b,d).r5()+0.05},
$S:1}
A.b5I.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.w)x.a.c.w.$1(!1)},
$S:2}
A.bvC.prototype={
$1(d){return d.a===this.a},
$S:z+52}
A.bvB.prototype={
$1(d){var x,w,v,u,t,s,r,q=null,p=y.p,o=B.a([],p)
for(x=J.a3(d),w=this.a,v=w.e,u=w.d,w=w.f,t=this.b;x.p();){s=x.gC()
r=s.a
C.c.E(o,B.a([new B.bf(new B.cK(r[2]*2-1,0),q,q,new A.ap8(s,u,v.h(0,r[0])),q),new B.a8(q,t,q,w.h(0,r[0]))],p))}return B.S(o,C.A,q,C.f,C.i,0,C.k)},
$S:z+53}
A.bre.prototype={
$0(){return this.b.d.r.$1(this.a.c)},
$S:0}
A.brd.prototype={
$2(d,e){var x=this,w=null,v=x.a,u=x.c
return new B.a8(v.a,w,B.S(B.a([B.w(x.b,w,w,w,w,w,u.zI(13).ed(D.apN),C.ar,w,w,w),B.w(v.c.c,w,w,w,w,w,u.Ou(17,C.ai).ed(D.El),C.ar,w,w,w),new A.agU(e,new A.pu(v.c,x.d,v.b,w),w)],y.p),C.r,w,C.f,C.I,2,C.b2c),w)},
$S:60}
A.brf.prototype={
$2(d,e){var x=this.a.d
return new A.HN(e,7+C.h.F(x*37,5),x*1.7,new B.cB(this.b,null),null)},
$S:z+54}
A.b0B.prototype={
$2(d,e){return this.a.wg(d,e)},
$S:21}
A.aXb.prototype={
$2(d,e){var x,w=e.ax
w.toString
x=d.ax
x.toString
return C.b.ba(w,x)},
$S:z+55}
A.aXc.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.b,h=i?16:k.c+16,g=i?260:420
i=k.d
x=B.cH(i)
x=x==null?j:x.ax
if(x==null)x=0
w=(e.b-h)*0.97/Math.max(x,2)
for(h=i.length,x=k.a,v=x.d.b,u=0;u<i.length;i.length===h||(0,B.p)(i),++u){t=i[u]
s=v.h(0,t.z)
s.toString
r=t.ax
r.toString
w=Math.min(w,g/A.at3(t,s,r).b)}h=B.a([],y.p)
s=y.T
i=B.a4(i,s)
i.push(D.no)
i=B.bb(i,0,s)
s=J.a3(i.a)
i=i.b
r=new B.b5(s,i)
q=k.c
while(r.p()){p={}
o=r.c
o=o>=0?new B.j(i+o,s.gC()):B.Y(B.ay())
p.a=null
t=p.a=o.b
n=v.h(0,t.z)
if(n!=null){m=t.ax
m.toString
m=A.at3(t,n,m)
l=Math.max(m.a*w,6)
m=Math.max(m.b*w,6)
p=t===D.no?j:new A.aXa(p,x)
h.push(new A.anm(t,n,new B.z(l,m),q,o.a===0,p,j))}}i=k.e
if(i.length!==0)h.push(B.cg(C.aB,new B.bt(C.ns,B.w("Sin medida fiable, no se pueden comparar: "+C.c.aC(i,", ")+".",j,j,j,j,j,k.f.pY(13,C.n.v(0.85)),j,j,j,j),j),C.v,j,j,j,j,j,j,D.Bk,j,j,j))
return B.S(h,C.A,j,C.f,C.i,0,C.k)},
$S:69}
A.aXa.prototype={
$0(){return this.b.f.$1(this.a.a)},
$S:0}
A.bmw.prototype={
$1(d){var x=null,w=d?C.Aa:x,v=this.a,u=v.r?x:D.y6
v=v.f===0?10:6
return new B.b4(new B.aq(w,x,u,x,x,x,C.w),C.V,new B.W(new B.M(0,v,0,v),this.b,x),x)},
$S:160}
A.bmu.prototype={
$2(d,e){return this.a.$1(e)},
$S:53}
A.avt.prototype={
$2(d,e){var x,w,v,u,t,s=this,r=null,q=e.b,p=s.b,o=p?190:20,n=s.c,m=n.a,l=s.d
n=n.b
x=Math.min((q-o)/(m+l.a),114/Math.max(n,l.b))
w=l.a4(0,x)
m=Math.max(m*x,2)
l=s.a
v=l.a3h(new B.z(m,Math.max(n*x,2)))
u=B.w(s.e,r,r,r,r,r,s.f,r,r,r,r)
o=w.a
n=y.p
l=B.a([B.bc(0,s.r?new A.aei(w.a,r):new A.pu(D.no,s.w,l.a3h(w),r),r,r,0,r,r,r),B.bc(0,new A.pu(l.c,s.x,v,r),r,r,o+16-(v.a-m)/2,r,r,r)],n)
if(p)l.push(B.bc(4,u,r,r,Math.min(o+m+28,q-s.y),r,r,r))
t=new B.a8(q,120,B.aC(C.E,l,C.v,C.a1,r),r)
return p?t:B.S(B.a([t,u],n),C.q,r,C.f,C.I,6,C.k)},
$S:233}
A.bpK.prototype={
$0(){var x=this,w=x.a
w.e=x.b
w.f=x.c
w.r=x.d},
$S:0}
A.bpL.prototype={
$1(d){this.a.aeV(d.a)
return!0},
$S:99}
A.bpM.prototype={
$1(d){this.a.aeV(d.a)
return!0},
$S:152}
A.bpN.prototype={
$2(d,e){var x,w,v=null,u=this.a,t=u.a
t.toString
u=u.r
x=u?C.p:C.v
w=this.b?C.hM:new B.a7(0,1/0,e.d,1/0)
return B.ds(new B.bt(w,t.i6(d,u),v),x,v,C.bs,v,v,v,v,!1,C.a_)},
$S:151}
A.bpP.prototype={
$1(d){return d?C.ab:C.W},
$S:1240}
A.bpO.prototype={
$1(d){var x,w,v,u=this.b,t=Math.min(24/(u?d.c-d.a:d.d-d.b),0.5),s=u?C.T:C.a4
u=u?C.al:C.a9
x=B.a([0,t,1-t,1],y.n)
w=this.c
v=this.a
return new B.cj(s,u,C.m,B.a([w.$1(v.e),C.W,C.W,w.$1(v.f)],y.W),x,null).ew(d)},
$S:169}
A.awq.prototype={
$1(d){var x,w,v=B.a([],y.p)
for(x=d.length,w=0;w<d.length;d.length===x||(0,B.p)(d),++w)v.push(new A.md(d[w],null))
return v},
$S:z+56}
A.awp.prototype={
$0(){return this.b.y.$1(this.a.a)},
$S:0}
A.awr.prototype={
$0(){return this.a.z.$1(D.jx)},
$S:0}
A.aws.prototype={
$0(){return this.a.z.$1(D.jw)},
$S:0}
A.awt.prototype={
$0(){return this.b.Q.$1(this.a.a)},
$S:0}
A.b5L.prototype={
$0(){var x=this.a
return x.R(new A.b5J(x))},
$S:0}
A.b5J.prototype={
$0(){var x=this.a
return x.d=!x.gUT()},
$S:0}
A.b5K.prototype={
$2(d,e){var x=null,w=this.a
return new B.bf(C.T,1,1,B.w("Con m\xe1s detalle",x,x,x,x,x,w.ov(14,e?C.l:w.a.ay,C.bg),x,x,x,x),x)},
$S:101}
A.b1Y.prototype={
$1(d){return B.mj(0,4,this.a.a*d,12,C.dR)},
$S:1241}
A.bhQ.prototype={
$2(d,e){var x=null,w=this.c,v=B.w(this.b,x,x,x,x,x,w.pY(15,D.h2),x,x,x,x)
w=w.zO(34,1.1)
return new B.b4(D.TZ,C.V,new B.W(C.ts,B.S(B.a([v,new A.fK(this.a.c.b,w.b4P(e?C.eF:x,0.6),!1,!1,x)],y.p),C.q,x,C.f,C.i,0,C.k),x),x)},
$S:67}
A.bkP.prototype={
$1(d){var x=this.a
if(x.c!=null)x.a.c.r.$1(x.y)},
$S:2}
A.bkN.prototype={
$1(d){this.a.afi()
return!1},
$S:99}
A.bkO.prototype={
$1(d){var x=this.a,w=this.b
return new B.cj(C.a4,C.a9,C.m,B.a([C.ab,C.F,C.F,x.a>0?C.ab:C.F],y.W),B.a([x.c/w,x.b/w,1-x.a/w,1],y.n),null).ew(d)},
$S:169}
A.buI.prototype={
$2(d,e){var x=null,w=this.a,v=A.Kj(w.b,w.c,e.b,w.d,w.a),u=w.a?v.a.a:x
return new B.a8(u,x,B.w(w.b,x,x,x,x,x,v.b,x,x,x,w.d),x)},
$S:198};(function aliases(){var x=A.a0D.prototype
x.awf=x.i
x=A.a0t.prototype
x.aw2=x.i
x=A.a0u.prototype
x.aw4=x.aq
x.aw3=x.i
x=A.a0v.prototype
x.aw5=x.i
x=A.a0w.prototype
x.aw7=x.aq
x.aw6=x.i
x=A.a0x.prototype
x.aw8=x.i
x=A.a0z.prototype
x.awb=x.aq
x.awa=x.i})();(function installTearOffs(){var x=a._static_1,w=a._instance_2u,v=a._instance_0u,u=a._instance_1u,t=a.installStaticTearOff
x(A,"cbU","c6E",8)
w(A.U6.prototype,"gayT","ayU",1)
var s
v(s=A.U7.prototype,"gayW","ayX",0)
u(s,"gayY","ayZ",13)
v(A.W6.prototype,"ghq","cW",0)
u(A.a4M.prototype,"gaE8","a6M",25)
x(A,"cd8","CQ",57)
v(s=A.VV.prototype,"gaab","aac",0)
v(s,"gQU","aEa",0)
v(s=A.MS.prototype,"gYL","DH",0)
v(s,"gbJ","i",0)
v(s=A.Vt.prototype,"gaFm","a78",0)
v(s,"gaOu","ab5",0)
v(s,"ghq","cW",0)
v(s,"gQX","aEx",0)
u(s,"gaEv","aEw",8)
v(s,"gad1","aV6",0)
v(s,"gaEc","aEd",0)
u(s,"gaEh","aEi",16)
u(s,"gaEj","aEk",17)
u(s,"gaEp","aEq",18)
u(s,"gaEr","aEs",19)
u(s,"gaEn","aEo",11)
u(s,"gaEl","aEm",21)
w(s,"gaEf","aEg",1)
v(A.MV.prototype,"gbJ","i",0)
w(A.MU.prototype,"gaEz","aEA",23)
v(A.a07.prototype,"ghq","cW",0)
v(A.MT.prototype,"gbJ","i",0)
x(A,"cd9","bzO",58)
v(A.Sc.prototype,"gbJ","i",0)
v(s=A.Vv.prototype,"ghq","cW",0)
u(s,"gaOJ","aba",29)
x(A,"cdd","cge",5)
x(A,"cda","ccv",5)
x(A,"cdb","ceX",5)
x(A,"cdc","cfM",5)
v(s=A.Vw.prototype,"gR0","R1",0)
v(s,"ghq","cW",0)
u(s,"gaV4","aV5",32)
v(s=A.MZ.prototype,"ganR","bcj",0)
v(s,"gb3E","WR",0)
v(s,"gbeT","beU",0)
u(s,"gNe","n6",35)
u(s,"gbfs","bft",36)
v(s,"gbJ","i",0)
v(s=A.Vz.prototype,"gaHm","a8m",0)
v(s,"ga6X","a6Y",0)
v(s,"ga7z","aGi",0)
v(s,"gaUS","aUT",0)
v(s,"ga3B","azk",0)
u(s,"gTv","aTG",38)
u(s,"gaEV","aEW",10)
u(s,"gaF_","aF0",10)
w(s,"gaET","aEU",1)
w(s,"gaLE","a9u",1)
v(s,"ga9q","aLq",0)
u(s,"gab1","aOm",60)
v(s,"gaEQ","aER",0)
v(s=A.VB.prototype,"ghq","cW",0)
w(s,"gaF1","aF2",1)
v(A.Oz.prototype,"gbJ","i",0)
v(A.V9.prototype,"gaX1","aX2",0)
v(s=A.XX.prototype,"gaZv","afi",0)
v(s,"gUV","aZw",0)
v(A.a_V.prototype,"ghq","cW",0)
t(A,"cf7",0,null,["$19$background$backgroundColor$color$decoration$decorationColor$decorationStyle$decorationThickness$fontFeatures$fontSize$fontStyle$fontWeight$foreground$height$letterSpacing$locale$shadows$textBaseline$textStyle$wordSpacing","$0","$2$fontSize$height","$1$fontWeight","$1$height","$1$color","$2$color$fontSize","$2$color$fontSize","$2$fontSize$fontWeight","$3$color$fontSize$height","$4$color$fontSize$height$shadows","$4$color$fontSize$height$letterSpacing","$3$color$height$letterSpacing","$2$fontSize$letterSpacing","$1$shadows","$3$color$fontSize$letterSpacing","$3$color$fontWeight$letterSpacing","$1$fontSize","$1$fontFeatures","$2$color$fontFeatures","$1$fontStyle","$3$color$fontSize$height","$2$color$shadows","$2$color$fontWeight","$2$color$fontWeight","$2$color$letterSpacing","$3$fontSize$fontWeight$height","$2$color$height","$1$letterSpacing","$2$fontSize$fontStyle","$3$color$letterSpacing$shadows","$4$fontSize$height$letterSpacing$shadows","$2$decoration$decorationColor","$3$fontSize$height$letterSpacing","$3$color$fontStyle$fontWeight","$4$color$fontSize$height$shadows","$3$color$fontSize$fontStyle","$3$fontSize$height$shadows","$2$height$shadows","$5$color$fontSize$fontStyle$height$shadows","$4$color$fontSize$fontWeight$height","$2$fontSize$shadows","$3$fontSize$letterSpacing$shadows","$3$color$height$shadows","$5$color$fontSize$height$letterSpacing$shadows","$3$color$fontSize$shadows","$3$color$decoration$decorationColor","$2$color$height","$5$color$fontSize$fontWeight$height$letterSpacing","$1$textStyle","$18$background$backgroundColor$color$decoration$decorationColor$decorationStyle$decorationThickness$fontFeatures$fontSize$fontStyle$fontWeight$foreground$height$letterSpacing$locale$shadows$textBaseline$wordSpacing","$2$decoration$decorationThickness","$4$color$decoration$fontSize$shadows","$5$color$decoration$decorationColor$decorationThickness$fontSize","$3$color$fontSize$letterSpacing","$2$color$letterSpacing","$3$color$fontSize$letterSpacing","$4$fontSize$fontWeight$height$letterSpacing","$4$color$decoration$decorationColor$fontSize","$4$color$fontSize$fontStyle$height","$3$fontSize$fontStyle$height","$3$fontSize$fontWeight$letterSpacing","$4$color$fontSize$height$letterSpacing"],["ck",function(){var r=null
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
return A.ck(r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.ck(r,r,d,r,r,r,r,e,r,r,r,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.ck(r,r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.ck(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,r,r,r,r)},function(d,e){var r=null
return A.ck(r,r,d,r,r,r,r,r,r,r,r,r,r,r,r,e,r,r,r)},function(d,e){var r=null
return A.ck(r,r,d,r,r,r,r,r,r,r,e,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.ck(r,r,d,r,r,r,r,r,r,r,e,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.ck(r,r,d,r,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r)},function(d,e,f){var r=null
return A.ck(r,r,r,r,r,r,r,r,d,r,e,r,f,r,r,r,r,r,r)},function(d,e){var r=null
return A.ck(r,r,d,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r,r)},function(d){var r=null
return A.ck(r,r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,r,r,r)},function(d,e){var r=null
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
t(A,"cf8",0,null,["$19$background$backgroundColor$color$decoration$decorationColor$decorationStyle$decorationThickness$fontFeatures$fontSize$fontStyle$fontWeight$foreground$height$letterSpacing$locale$shadows$textBaseline$textStyle$wordSpacing","$0","$2$fontSize$height","$1$fontWeight","$1$height","$1$color","$2$color$fontSize","$2$color$fontSize","$2$fontSize$fontWeight","$3$color$fontSize$height","$4$color$fontSize$height$shadows","$4$color$fontSize$height$letterSpacing","$3$color$height$letterSpacing","$2$fontSize$letterSpacing","$1$shadows","$3$color$fontSize$letterSpacing","$3$color$fontWeight$letterSpacing","$1$fontSize","$1$fontFeatures","$2$color$fontFeatures","$1$fontStyle","$3$color$fontSize$height","$2$color$shadows","$2$color$fontWeight","$2$color$fontWeight","$2$color$letterSpacing","$3$fontSize$fontWeight$height","$2$color$height","$1$letterSpacing","$2$fontSize$fontStyle","$3$color$letterSpacing$shadows","$4$fontSize$height$letterSpacing$shadows","$2$decoration$decorationColor","$3$fontSize$height$letterSpacing","$3$color$fontStyle$fontWeight","$4$color$fontSize$height$shadows","$3$color$fontSize$fontStyle","$3$fontSize$height$shadows","$2$height$shadows","$5$color$fontSize$fontStyle$height$shadows","$4$color$fontSize$fontWeight$height","$2$fontSize$shadows","$3$fontSize$letterSpacing$shadows","$3$color$height$shadows","$5$color$fontSize$height$letterSpacing$shadows","$3$color$fontSize$shadows","$3$color$decoration$decorationColor","$2$color$height","$5$color$fontSize$fontWeight$height$letterSpacing","$1$textStyle","$18$background$backgroundColor$color$decoration$decorationColor$decorationStyle$decorationThickness$fontFeatures$fontSize$fontStyle$fontWeight$foreground$height$letterSpacing$locale$shadows$textBaseline$wordSpacing","$2$decoration$decorationThickness","$4$color$decoration$fontSize$shadows","$5$color$decoration$decorationColor$decorationThickness$fontSize","$3$color$fontSize$letterSpacing","$2$color$letterSpacing","$3$color$fontSize$letterSpacing","$4$fontSize$fontWeight$height$letterSpacing","$4$color$decoration$decorationColor$fontSize","$4$color$fontSize$fontStyle$height","$3$fontSize$fontStyle$height","$3$fontSize$fontWeight$letterSpacing","$4$color$fontSize$height$letterSpacing"],["cm",function(){var r=null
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
return A.cm(r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cm(r,r,d,r,r,r,r,e,r,r,r,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.cm(r,r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cm(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,r,r,r,r)},function(d,e){var r=null
return A.cm(r,r,d,r,r,r,r,r,r,r,r,r,r,r,r,e,r,r,r)},function(d,e){var r=null
return A.cm(r,r,d,r,r,r,r,r,r,r,e,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cm(r,r,d,r,r,r,r,r,r,r,e,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cm(r,r,d,r,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r)},function(d,e,f){var r=null
return A.cm(r,r,r,r,r,r,r,r,d,r,e,r,f,r,r,r,r,r,r)},function(d,e){var r=null
return A.cm(r,r,d,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r,r)},function(d){var r=null
return A.cm(r,r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,r,r,r)},function(d,e){var r=null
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
t(A,"cf9",0,null,["$19$background$backgroundColor$color$decoration$decorationColor$decorationStyle$decorationThickness$fontFeatures$fontSize$fontStyle$fontWeight$foreground$height$letterSpacing$locale$shadows$textBaseline$textStyle$wordSpacing","$0","$2$fontSize$height","$1$fontWeight","$1$height","$1$color","$2$color$fontSize","$2$color$fontSize","$2$fontSize$fontWeight","$3$color$fontSize$height","$4$color$fontSize$height$shadows","$4$color$fontSize$height$letterSpacing","$3$color$height$letterSpacing","$2$fontSize$letterSpacing","$1$shadows","$3$color$fontSize$letterSpacing","$3$color$fontWeight$letterSpacing","$1$fontSize","$1$fontFeatures","$2$color$fontFeatures","$1$fontStyle","$3$color$fontSize$height","$2$color$shadows","$2$color$fontWeight","$2$color$fontWeight","$2$color$letterSpacing","$3$fontSize$fontWeight$height","$2$color$height","$1$letterSpacing","$2$fontSize$fontStyle","$3$color$letterSpacing$shadows","$4$fontSize$height$letterSpacing$shadows","$2$decoration$decorationColor","$3$fontSize$height$letterSpacing","$3$color$fontStyle$fontWeight","$4$color$fontSize$height$shadows","$3$color$fontSize$fontStyle","$3$fontSize$height$shadows","$2$height$shadows","$5$color$fontSize$fontStyle$height$shadows","$4$color$fontSize$fontWeight$height","$2$fontSize$shadows","$3$fontSize$letterSpacing$shadows","$3$color$height$shadows","$5$color$fontSize$height$letterSpacing$shadows","$3$color$fontSize$shadows","$3$color$decoration$decorationColor","$2$color$height","$5$color$fontSize$fontWeight$height$letterSpacing","$1$textStyle","$18$background$backgroundColor$color$decoration$decorationColor$decorationStyle$decorationThickness$fontFeatures$fontSize$fontStyle$fontWeight$foreground$height$letterSpacing$locale$shadows$textBaseline$wordSpacing","$2$decoration$decorationThickness","$4$color$decoration$fontSize$shadows","$5$color$decoration$decorationColor$decorationThickness$fontSize","$3$color$fontSize$letterSpacing","$2$color$letterSpacing","$3$color$fontSize$letterSpacing","$4$fontSize$fontWeight$height$letterSpacing","$4$color$decoration$decorationColor$fontSize","$4$color$fontSize$fontStyle$height","$3$fontSize$fontStyle$height","$3$fontSize$fontWeight$letterSpacing","$4$color$fontSize$height$letterSpacing"],["cn",function(){var r=null
return A.cn(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cn(r,r,r,r,r,r,r,r,d,r,r,r,e,r,r,r,r,r,r)},function(d){var r=null
return A.cn(r,r,r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.cn(r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,r,r,r,r)},function(d){var r=null
return A.cn(r,r,d,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cn(r,r,d,r,r,r,r,r,e,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cn(r,r,d,r,r,r,r,r,e,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cn(r,r,r,r,r,r,r,r,d,r,e,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cn(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cn(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,g,r,r,r)},function(d,e,f,g){var r=null
return A.cn(r,r,d,r,r,r,r,r,e,r,r,r,f,g,r,r,r,r,r)},function(d,e,f){var r=null
return A.cn(r,r,d,r,r,r,r,r,r,r,r,r,e,f,r,r,r,r,r)},function(d,e){var r=null
return A.cn(r,r,r,r,r,r,r,r,d,r,r,r,r,e,r,r,r,r,r)},function(d){var r=null
return A.cn(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,r)},function(d,e,f){var r=null
return A.cn(r,r,d,r,r,r,r,r,e,r,r,r,r,f,r,r,r,r,r)},function(d,e,f){var r=null
return A.cn(r,r,d,r,r,r,r,r,r,r,e,r,r,f,r,r,r,r,r)},function(d){var r=null
return A.cn(r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.cn(r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cn(r,r,d,r,r,r,r,e,r,r,r,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.cn(r,r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cn(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,r,r,r,r)},function(d,e){var r=null
return A.cn(r,r,d,r,r,r,r,r,r,r,r,r,r,r,r,e,r,r,r)},function(d,e){var r=null
return A.cn(r,r,d,r,r,r,r,r,r,r,e,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cn(r,r,d,r,r,r,r,r,r,r,e,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cn(r,r,d,r,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r)},function(d,e,f){var r=null
return A.cn(r,r,r,r,r,r,r,r,d,r,e,r,f,r,r,r,r,r,r)},function(d,e){var r=null
return A.cn(r,r,d,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r,r)},function(d){var r=null
return A.cn(r,r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,r,r,r)},function(d,e){var r=null
return A.cn(r,r,r,r,r,r,r,r,d,e,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cn(r,r,d,r,r,r,r,r,r,r,r,r,r,e,r,f,r,r,r)},function(d,e,f,g){var r=null
return A.cn(r,r,r,r,r,r,r,r,d,r,r,r,e,f,r,g,r,r,r)},function(d,e){var r=null
return A.cn(r,r,r,d,e,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cn(r,r,r,r,r,r,r,r,d,r,r,r,e,f,r,r,r,r,r)},function(d,e,f){var r=null
return A.cn(r,r,d,r,r,r,r,r,r,e,f,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cn(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,g,r,r,r)},function(d,e,f){var r=null
return A.cn(r,r,d,r,r,r,r,r,e,f,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cn(r,r,r,r,r,r,r,r,d,r,r,r,e,r,r,f,r,r,r)},function(d,e){var r=null
return A.cn(r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,e,r,r,r)},function(d,e,f,g,h){var r=null
return A.cn(r,r,d,r,r,r,r,r,e,f,r,r,g,r,r,h,r,r,r)},function(d,e,f,g){var r=null
return A.cn(r,r,d,r,r,r,r,r,e,r,f,r,g,r,r,r,r,r,r)},function(d,e){var r=null
return A.cn(r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,e,r,r,r)},function(d,e,f){var r=null
return A.cn(r,r,r,r,r,r,r,r,d,r,r,r,r,e,r,f,r,r,r)},function(d,e,f){var r=null
return A.cn(r,r,d,r,r,r,r,r,r,r,r,r,e,r,r,f,r,r,r)},function(d,e,f,g,h){var r=null
return A.cn(r,r,d,r,r,r,r,r,e,r,r,r,f,g,r,h,r,r,r)},function(d,e,f){var r=null
return A.cn(r,r,d,r,r,r,r,r,e,r,r,r,r,r,r,f,r,r,r)},function(d,e,f){var r=null
return A.cn(r,r,d,e,f,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cn(r,r,d,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r,r)},function(d,e,f,g,h){var r=null
return A.cn(r,r,d,r,r,r,r,r,e,r,f,r,g,h,r,r,r,r,r)},function(d){var r=null
return A.cn(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,d,r)},function(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,a0,a1,a2){return A.cn(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,a0,a1,null,a2)},function(d,e){var r=null
return A.cn(r,r,r,d,r,r,e,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cn(r,r,d,e,r,r,r,r,f,r,r,r,r,r,r,g,r,r,r)},function(d,e,f,g,h){var r=null
return A.cn(r,r,d,e,f,r,g,r,h,r,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cn(r,r,d,r,r,r,r,r,e,r,r,r,r,f,r,r,r,r,r)},function(d,e){var r=null
return A.cn(r,r,d,r,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r)},function(d,e,f){var r=null
return A.cn(r,r,d,r,r,r,r,r,e,r,r,r,r,f,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cn(r,r,r,r,r,r,r,r,d,r,e,r,f,g,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cn(r,r,d,e,f,r,r,r,g,r,r,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cn(r,r,d,r,r,r,r,r,e,f,r,r,g,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cn(r,r,r,r,r,r,r,r,d,e,r,r,f,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cn(r,r,r,r,r,r,r,r,d,r,e,r,r,f,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cn(r,r,d,r,r,r,r,r,e,r,r,r,f,g,r,r,r,r,r)}],3,0)
t(A,"cfa",0,null,["$19$background$backgroundColor$color$decoration$decorationColor$decorationStyle$decorationThickness$fontFeatures$fontSize$fontStyle$fontWeight$foreground$height$letterSpacing$locale$shadows$textBaseline$textStyle$wordSpacing","$0","$2$fontSize$height","$1$fontWeight","$1$height","$1$color","$2$color$fontSize","$2$color$fontSize","$2$fontSize$fontWeight","$3$color$fontSize$height","$4$color$fontSize$height$shadows","$4$color$fontSize$height$letterSpacing","$3$color$height$letterSpacing","$2$fontSize$letterSpacing","$1$shadows","$3$color$fontSize$letterSpacing","$3$color$fontWeight$letterSpacing","$1$fontSize","$1$fontFeatures","$2$color$fontFeatures","$1$fontStyle","$3$color$fontSize$height","$2$color$shadows","$2$color$fontWeight","$2$color$fontWeight","$2$color$letterSpacing","$3$fontSize$fontWeight$height","$2$color$height","$1$letterSpacing","$2$fontSize$fontStyle","$3$color$letterSpacing$shadows","$4$fontSize$height$letterSpacing$shadows","$2$decoration$decorationColor","$3$fontSize$height$letterSpacing","$3$color$fontStyle$fontWeight","$4$color$fontSize$height$shadows","$3$color$fontSize$fontStyle","$3$fontSize$height$shadows","$2$height$shadows","$5$color$fontSize$fontStyle$height$shadows","$4$color$fontSize$fontWeight$height","$2$fontSize$shadows","$3$fontSize$letterSpacing$shadows","$3$color$height$shadows","$5$color$fontSize$height$letterSpacing$shadows","$3$color$fontSize$shadows","$3$color$decoration$decorationColor","$2$color$height","$5$color$fontSize$fontWeight$height$letterSpacing","$1$textStyle","$18$background$backgroundColor$color$decoration$decorationColor$decorationStyle$decorationThickness$fontFeatures$fontSize$fontStyle$fontWeight$foreground$height$letterSpacing$locale$shadows$textBaseline$wordSpacing","$2$decoration$decorationThickness","$4$color$decoration$fontSize$shadows","$5$color$decoration$decorationColor$decorationThickness$fontSize","$3$color$fontSize$letterSpacing","$2$color$letterSpacing","$3$color$fontSize$letterSpacing","$4$fontSize$fontWeight$height$letterSpacing","$4$color$decoration$decorationColor$fontSize","$4$color$fontSize$fontStyle$height","$3$fontSize$fontStyle$height","$3$fontSize$fontWeight$letterSpacing","$4$color$fontSize$height$letterSpacing"],["co",function(){var r=null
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
return A.co(r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.co(r,r,d,r,r,r,r,e,r,r,r,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.co(r,r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.co(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,r,r,r,r)},function(d,e){var r=null
return A.co(r,r,d,r,r,r,r,r,r,r,r,r,r,r,r,e,r,r,r)},function(d,e){var r=null
return A.co(r,r,d,r,r,r,r,r,r,r,e,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.co(r,r,d,r,r,r,r,r,r,r,e,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.co(r,r,d,r,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r)},function(d,e,f){var r=null
return A.co(r,r,r,r,r,r,r,r,d,r,e,r,f,r,r,r,r,r,r)},function(d,e){var r=null
return A.co(r,r,d,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r,r)},function(d){var r=null
return A.co(r,r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,r,r,r)},function(d,e){var r=null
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
return A.co(r,r,d,r,r,r,r,r,e,r,r,r,f,g,r,r,r,r,r)}],3,0)
t(A,"cfb",0,null,["$19$background$backgroundColor$color$decoration$decorationColor$decorationStyle$decorationThickness$fontFeatures$fontSize$fontStyle$fontWeight$foreground$height$letterSpacing$locale$shadows$textBaseline$textStyle$wordSpacing","$0","$2$fontSize$height","$1$fontWeight","$1$height","$1$color","$2$color$fontSize","$2$color$fontSize","$2$fontSize$fontWeight","$3$color$fontSize$height","$4$color$fontSize$height$shadows","$4$color$fontSize$height$letterSpacing","$3$color$height$letterSpacing","$2$fontSize$letterSpacing","$1$shadows","$3$color$fontSize$letterSpacing","$3$color$fontWeight$letterSpacing","$1$fontSize","$1$fontFeatures","$2$color$fontFeatures","$1$fontStyle","$3$color$fontSize$height","$2$color$shadows","$2$color$fontWeight","$2$color$fontWeight","$2$color$letterSpacing","$3$fontSize$fontWeight$height","$2$color$height","$1$letterSpacing","$2$fontSize$fontStyle","$3$color$letterSpacing$shadows","$4$fontSize$height$letterSpacing$shadows","$2$decoration$decorationColor","$3$fontSize$height$letterSpacing","$3$color$fontStyle$fontWeight","$4$color$fontSize$height$shadows","$3$color$fontSize$fontStyle","$3$fontSize$height$shadows","$2$height$shadows","$5$color$fontSize$fontStyle$height$shadows","$4$color$fontSize$fontWeight$height","$2$fontSize$shadows","$3$fontSize$letterSpacing$shadows","$3$color$height$shadows","$5$color$fontSize$height$letterSpacing$shadows","$3$color$fontSize$shadows","$3$color$decoration$decorationColor","$2$color$height","$5$color$fontSize$fontWeight$height$letterSpacing","$1$textStyle","$18$background$backgroundColor$color$decoration$decorationColor$decorationStyle$decorationThickness$fontFeatures$fontSize$fontStyle$fontWeight$foreground$height$letterSpacing$locale$shadows$textBaseline$wordSpacing","$2$decoration$decorationThickness","$4$color$decoration$fontSize$shadows","$5$color$decoration$decorationColor$decorationThickness$fontSize","$3$color$fontSize$letterSpacing","$2$color$letterSpacing","$3$color$fontSize$letterSpacing","$4$fontSize$fontWeight$height$letterSpacing","$4$color$decoration$decorationColor$fontSize","$4$color$fontSize$fontStyle$height","$3$fontSize$fontStyle$height","$3$fontSize$fontWeight$letterSpacing","$4$color$fontSize$height$letterSpacing"],["cq",function(){var r=null
return A.cq(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cq(r,r,r,r,r,r,r,r,d,r,r,r,e,r,r,r,r,r,r)},function(d){var r=null
return A.cq(r,r,r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.cq(r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,r,r,r,r)},function(d){var r=null
return A.cq(r,r,d,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cq(r,r,d,r,r,r,r,r,e,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cq(r,r,d,r,r,r,r,r,e,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cq(r,r,r,r,r,r,r,r,d,r,e,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cq(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cq(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,g,r,r,r)},function(d,e,f,g){var r=null
return A.cq(r,r,d,r,r,r,r,r,e,r,r,r,f,g,r,r,r,r,r)},function(d,e,f){var r=null
return A.cq(r,r,d,r,r,r,r,r,r,r,r,r,e,f,r,r,r,r,r)},function(d,e){var r=null
return A.cq(r,r,r,r,r,r,r,r,d,r,r,r,r,e,r,r,r,r,r)},function(d){var r=null
return A.cq(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,r)},function(d,e,f){var r=null
return A.cq(r,r,d,r,r,r,r,r,e,r,r,r,r,f,r,r,r,r,r)},function(d,e,f){var r=null
return A.cq(r,r,d,r,r,r,r,r,r,r,e,r,r,f,r,r,r,r,r)},function(d){var r=null
return A.cq(r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.cq(r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cq(r,r,d,r,r,r,r,e,r,r,r,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.cq(r,r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cq(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,r,r,r,r)},function(d,e){var r=null
return A.cq(r,r,d,r,r,r,r,r,r,r,r,r,r,r,r,e,r,r,r)},function(d,e){var r=null
return A.cq(r,r,d,r,r,r,r,r,r,r,e,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cq(r,r,d,r,r,r,r,r,r,r,e,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cq(r,r,d,r,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r)},function(d,e,f){var r=null
return A.cq(r,r,r,r,r,r,r,r,d,r,e,r,f,r,r,r,r,r,r)},function(d,e){var r=null
return A.cq(r,r,d,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r,r)},function(d){var r=null
return A.cq(r,r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,r,r,r)},function(d,e){var r=null
return A.cq(r,r,r,r,r,r,r,r,d,e,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cq(r,r,d,r,r,r,r,r,r,r,r,r,r,e,r,f,r,r,r)},function(d,e,f,g){var r=null
return A.cq(r,r,r,r,r,r,r,r,d,r,r,r,e,f,r,g,r,r,r)},function(d,e){var r=null
return A.cq(r,r,r,d,e,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cq(r,r,r,r,r,r,r,r,d,r,r,r,e,f,r,r,r,r,r)},function(d,e,f){var r=null
return A.cq(r,r,d,r,r,r,r,r,r,e,f,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cq(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,g,r,r,r)},function(d,e,f){var r=null
return A.cq(r,r,d,r,r,r,r,r,e,f,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cq(r,r,r,r,r,r,r,r,d,r,r,r,e,r,r,f,r,r,r)},function(d,e){var r=null
return A.cq(r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,e,r,r,r)},function(d,e,f,g,h){var r=null
return A.cq(r,r,d,r,r,r,r,r,e,f,r,r,g,r,r,h,r,r,r)},function(d,e,f,g){var r=null
return A.cq(r,r,d,r,r,r,r,r,e,r,f,r,g,r,r,r,r,r,r)},function(d,e){var r=null
return A.cq(r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,e,r,r,r)},function(d,e,f){var r=null
return A.cq(r,r,r,r,r,r,r,r,d,r,r,r,r,e,r,f,r,r,r)},function(d,e,f){var r=null
return A.cq(r,r,d,r,r,r,r,r,r,r,r,r,e,r,r,f,r,r,r)},function(d,e,f,g,h){var r=null
return A.cq(r,r,d,r,r,r,r,r,e,r,r,r,f,g,r,h,r,r,r)},function(d,e,f){var r=null
return A.cq(r,r,d,r,r,r,r,r,e,r,r,r,r,r,r,f,r,r,r)},function(d,e,f){var r=null
return A.cq(r,r,d,e,f,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cq(r,r,d,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r,r)},function(d,e,f,g,h){var r=null
return A.cq(r,r,d,r,r,r,r,r,e,r,f,r,g,h,r,r,r,r,r)},function(d){var r=null
return A.cq(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,d,r)},function(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,a0,a1,a2){return A.cq(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,a0,a1,null,a2)},function(d,e){var r=null
return A.cq(r,r,r,d,r,r,e,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cq(r,r,d,e,r,r,r,r,f,r,r,r,r,r,r,g,r,r,r)},function(d,e,f,g,h){var r=null
return A.cq(r,r,d,e,f,r,g,r,h,r,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cq(r,r,d,r,r,r,r,r,e,r,r,r,r,f,r,r,r,r,r)},function(d,e){var r=null
return A.cq(r,r,d,r,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r)},function(d,e,f){var r=null
return A.cq(r,r,d,r,r,r,r,r,e,r,r,r,r,f,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cq(r,r,r,r,r,r,r,r,d,r,e,r,f,g,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cq(r,r,d,e,f,r,r,r,g,r,r,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cq(r,r,d,r,r,r,r,r,e,f,r,r,g,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cq(r,r,r,r,r,r,r,r,d,e,r,r,f,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cq(r,r,r,r,r,r,r,r,d,r,e,r,r,f,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cq(r,r,d,r,r,r,r,r,e,r,r,r,f,g,r,r,r,r,r)}],3,0)})();(function inheritance(){var x=a.mixinHard,w=a.mixin,v=a.inherit,u=a.inheritMany
v(A.abb,B.E4)
v(A.as3,B.d0)
v(A.as4,A.as3)
v(A.as5,A.as4)
v(A.amI,A.as5)
u(B.a0,[A.Nu,A.tn,A.oT,A.hG,A.Nd,A.aOO,A.tV,A.a4S,A.z_,A.fO,A.f2,A.a7Y,A.DM,A.a4N,A.a4M,A.rW,A.vv,A.aC4,A.pV,A.p9,A.o8,A.EA,A.xC,A.vw,A.b_3,A.aOP,A.Yy,A.b9d,A.aF6,A.bkF,A.bvz])
u(B.X,[A.pu,A.KH,A.KI,A.W5,A.Ez,A.MQ,A.zh,A.MR,A.a06,A.z4,A.MW,A.N_,A.N1,A.V8,A.wZ,A.Va,A.XV,A.fK])
u(B.a1,[A.U4,A.U6,A.U7,A.arD,A.afX,A.afW,A.a0D,A.a0t,A.asK,A.a0v,A.a0w,A.Vz,A.a0z,A.V9,A.aoy,A.afo,A.XX,A.asI])
u(B.rI,[A.b0D,A.bxK,A.b0J,A.brg,A.bbv,A.bbs,A.awu,A.aww,A.aC3,A.b78,A.aXw,A.aCc,A.b9K,A.b7h,A.b7e,A.b7i,A.b7d,A.b7f,A.aC5,A.aCm,A.aCj,A.aCk,A.aCl,A.aOQ,A.aCJ,A.b7t,A.b7M,A.b7I,A.b8_,A.b7x,A.b7K,A.b7O,A.b7P,A.b7Z,A.b7u,A.b7J,A.b7A,A.b7z,A.b7B,A.b7y,A.b7Q,A.b7R,A.b7S,A.b7T,A.b7W,A.b7X,A.b7V,A.b7F,A.b7D,A.b7C,A.b7E,A.b8m,A.b8n,A.b8o,A.b8p,A.b8r,A.bkG,A.bre,A.aXa,A.bpK,A.awp,A.awr,A.aws,A.awt,A.b5L,A.b5J])
u(B.rJ,[A.b0E,A.b0F,A.b44,A.b8M,A.b0K,A.brh,A.bbx,A.bbw,A.bbt,A.b3m,A.awv,A.b79,A.b77,A.bb9,A.bbb,A.b0C,A.aXv,A.aC9,A.auu,A.auv,A.aTr,A.aCb,A.bsQ,A.aGU,A.b7g,A.b7k,A.aCg,A.aCz,A.aCy,A.aCB,A.bv2,A.aCt,A.aCp,A.aCv,A.aCE,A.aNf,A.b7o,A.b7n,A.b_4,A.bl_,A.bkX,A.bvt,A.b84,A.b83,A.b8s,A.b8q,A.b9h,A.b9j,A.b45,A.aUz,A.brd,A.brf,A.b0B,A.aXb,A.aXc,A.bmu,A.avt,A.bpN,A.b5K,A.bhQ,A.buI])
u(B.vp,[A.adr,A.ar0,A.ae3,A.a4Q,A.a4T,A.ab2,A.aiw,A.arn,A.ar1,A.aoN,A.adD])
u(B.l2,[A.bxJ,A.bxI,A.b0G,A.b0L,A.bbu,A.bgS,A.aC2,A.b7m,A.b7l,A.b7a,A.b7b,A.bba,A.bBl,A.bws,A.bwv,A.bwu,A.bwt,A.aCd,A.aCa,A.b9L,A.aCe,A.b7c,A.b7j,A.aC6,A.aC7,A.aC8,A.aCi,A.aCf,A.aCh,A.aCA,A.aCD,A.aCC,A.bv1,A.bv3,A.aCn,A.aCw,A.aCr,A.aCo,A.aCu,A.aCs,A.aCq,A.aCF,A.bzP,A.aCx,A.bgI,A.bgJ,A.bgG,A.b_5,A.bBP,A.bB8,A.bDE,A.bkZ,A.bl0,A.bkY,A.bvv,A.bvw,A.bvu,A.bvs,A.aCI,A.aCK,A.b85,A.b7L,A.b7N,A.b81,A.b82,A.b80,A.b7H,A.b7U,A.b7Y,A.b7v,A.b7w,A.b7G,A.b8u,A.b8l,A.b8t,A.b9k,A.b9f,A.b9g,A.b9l,A.b9m,A.b9i,A.b3n,A.aDR,A.aF8,A.aF7,A.aF9,A.aI6,A.aI7,A.aI9,A.aI8,A.bp3,A.b5I,A.bvC,A.bvB,A.bmw,A.bpL,A.bpM,A.bpP,A.bpO,A.awq,A.b1Y,A.bkP,A.bkN,A.bkO])
u(B.v,[A.aeg,A.aep,A.ajZ,A.aeO,A.apy,A.WN,A.ag4,A.ur,A.ap9,A.ae1,A.aiL,A.a33,A.agO,A.U3,A.x_,A.Sk,A.md,A.vt,A.vu,A.pT,A.a4P,A.IL,A.KF,A.Ri,A.a4O,A.apZ,A.Cf,A.aaf,A.E7,A.vN,A.MU,A.afk,A.a4U,A.EB,A.Pu,A.a4V,A.td,A.a3J,A.abm,A.a4X,A.HR,A.aeh,A.EL,A.aal,A.aap,A.arq,A.aro,A.ap8,A.aaY,A.anm,A.a2C,A.aei,A.a3_,A.XA,A.CK,A.Um,A.aiW,A.abw,A.abv,A.aj9])
v(A.W6,A.arD)
u(B.xr,[A.a4R,A.pU,A.zJ,A.t6,A.yH,A.Ao,A.mV,A.o9,A.acc,A.ph,A.j2])
v(A.aq3,B.a5G)
v(A.VV,A.a0D)
u(B.j1,[A.MS,A.MV,A.MT,A.Sc,A.MZ,A.abu])
v(A.a0u,A.a0t)
v(A.Vt,A.a0u)
v(A.a07,A.asK)
v(A.bix,B.a7y)
v(A.Ey,B.c3)
v(A.Vv,A.a0v)
v(A.a0x,A.a0w)
v(A.Vw,A.a0x)
v(A.VB,A.a0z)
v(A.Oz,B.aY)
u(B.bp,[A.n2,A.agU,A.HN])
u(B.QW,[A.WC,A.agV,A.ad_])
v(A.a6I,B.ml)
v(A.ahx,B.wH)
v(A.aao,B.Fh)
v(A.ZA,B.Q)
v(A.a_V,A.asI)
x(A.as3,B.b9)
x(A.as4,B.QS)
w(A.as5,B.he)
x(A.arD,B.ha)
x(A.a0D,B.dP)
x(A.a0t,B.dP)
x(A.a0u,B.ha)
x(A.asK,B.ha)
x(A.a0v,B.ha)
x(A.a0w,B.ha)
x(A.a0x,B.dP)
x(A.a0z,B.ha)
x(A.asI,B.ha)})()
B.a_B(b.typeUniverse,JSON.parse('{"abb":{"kY":["jP"],"aH":[],"e":[],"kY.0":"jP"},"amI":{"he":["jP","d0"],"d0":[],"b9":["d0"],"O":[],"aG":[],"he.0":"jP"},"pu":{"X":[],"e":[]},"U4":{"a1":["pu"]},"adr":{"a_":[]},"KH":{"X":[],"e":[]},"ur":{"v":[],"e":[]},"U6":{"a1":["KH"]},"ar0":{"a_":[]},"aeg":{"v":[],"e":[]},"aep":{"v":[],"e":[]},"ajZ":{"v":[],"e":[]},"aeO":{"v":[],"e":[]},"apy":{"v":[],"e":[]},"WN":{"v":[],"e":[]},"ag4":{"v":[],"e":[]},"KI":{"X":[],"e":[]},"W5":{"X":[],"e":[]},"U7":{"a1":["KI"]},"ap9":{"v":[],"e":[]},"W6":{"a1":["W5"]},"ae1":{"v":[],"e":[]},"aiL":{"v":[],"e":[]},"a33":{"v":[],"e":[]},"ae3":{"a_":[]},"Ez":{"X":[],"e":[]},"afX":{"a1":["Ez"]},"MQ":{"X":[],"e":[]},"afW":{"a1":["MQ"]},"agO":{"v":[],"e":[]},"U3":{"v":[],"e":[]},"vu":{"v":[],"e":[]},"x_":{"v":[],"e":[]},"Sk":{"v":[],"e":[]},"md":{"v":[],"e":[]},"vt":{"v":[],"e":[]},"pT":{"v":[],"e":[]},"Cf":{"v":[],"e":[]},"E7":{"v":[],"e":[]},"a4P":{"v":[],"e":[]},"IL":{"v":[],"e":[]},"KF":{"v":[],"e":[]},"Ri":{"v":[],"e":[]},"a4O":{"v":[],"e":[]},"apZ":{"v":[],"e":[]},"aaf":{"v":[],"e":[]},"zh":{"X":[],"e":[]},"VV":{"a1":["zh"]},"vN":{"v":[],"e":[]},"MR":{"X":[],"e":[]},"MS":{"a_":[]},"Vt":{"a1":["MR"]},"MV":{"a_":[]},"a4Q":{"a_":[]},"a06":{"X":[],"e":[]},"MU":{"v":[],"e":[]},"a07":{"a1":["a06"]},"afk":{"v":[],"e":[]},"MT":{"a_":[]},"a4T":{"a_":[]},"a4U":{"v":[],"e":[]},"Ey":{"c3":[],"bM":[],"e":[]},"EB":{"v":[],"e":[]},"Pu":{"v":[],"e":[]},"td":{"v":[],"e":[]},"a4V":{"v":[],"e":[]},"a3J":{"v":[],"e":[]},"abm":{"v":[],"e":[]},"a4X":{"v":[],"e":[]},"Sc":{"a_":[]},"ab2":{"a_":[]},"z4":{"X":[],"e":[]},"Vv":{"a1":["z4"]},"aiw":{"a_":[]},"MW":{"X":[],"e":[]},"Vw":{"a1":["MW"]},"arn":{"a_":[]},"MZ":{"a_":[]},"N_":{"X":[],"e":[]},"Vz":{"a1":["N_"]},"N1":{"X":[],"e":[]},"HR":{"v":[],"e":[]},"VB":{"a1":["N1"]},"aeh":{"v":[],"e":[]},"EL":{"v":[],"e":[]},"Oz":{"aY":["L<i>"],"a_":[]},"n2":{"bp":[],"aH":[],"e":[]},"WC":{"Q":[],"b9":["Q"],"O":[],"aG":[]},"a6I":{"ml":[],"a_":[]},"ahx":{"mm":[],"jl":[],"a_":[]},"aal":{"v":[],"e":[]},"ar1":{"a_":[]},"aoN":{"a_":[]},"aao":{"aH":[],"e":[]},"ZA":{"Q":[],"O":[],"aG":[]},"V8":{"X":[],"e":[]},"HN":{"bp":[],"aH":[],"e":[]},"aap":{"v":[],"e":[]},"V9":{"a1":["V8"]},"arq":{"v":[],"e":[]},"aro":{"v":[],"e":[]},"ap8":{"v":[],"e":[]},"agU":{"bp":[],"aH":[],"e":[]},"agV":{"Q":[],"b9":["Q"],"O":[],"aG":[]},"ad_":{"Q":[],"b9":["Q"],"O":[],"aG":[]},"aaY":{"v":[],"e":[]},"anm":{"v":[],"e":[]},"a2C":{"v":[],"e":[]},"aei":{"v":[],"e":[]},"wZ":{"X":[],"e":[]},"aoy":{"a1":["wZ"]},"Va":{"X":[],"e":[]},"a3_":{"v":[],"e":[]},"XA":{"v":[],"e":[]},"CK":{"v":[],"e":[]},"afo":{"a1":["Va"]},"Um":{"v":[],"e":[]},"adD":{"a_":[]},"aiW":{"v":[],"e":[]},"XV":{"X":[],"e":[]},"abu":{"a_":[]},"abw":{"v":[],"e":[]},"XX":{"a1":["XV"]},"abv":{"v":[],"e":[]},"aj9":{"v":[],"e":[]},"fK":{"X":[],"e":[]},"a_V":{"a1":["fK"]}}'))
var y=(function rtii(){var x=B.ac
return{h:x("km<d>"),T:x("fO"),fd:x("fq"),ei:x("yH"),f1:x("j2"),fp:x("DM"),G:x("f"),D:x("pL"),d:x("f2"),dJ:x("a4N"),w:x("Ey"),ea:x("pU"),J:x("vv"),bo:x("cY"),e2:x("Nu"),gl:x("an<vv?>"),U:x("le<a1<X>>"),r:x("cV"),V:x("h7"),F:x("t6"),I:x("dV"),b:x("r<fO>"),C:x("r<j2>"),W:x("r<f>"),eD:x("r<z_>"),dK:x("r<f2>"),cQ:x("r<a4S>"),g:x("r<o8>"),u:x("r<pV>"),Z:x("r<lY>"),h0:x("r<Nu>"),c7:x("r<an<dV>>"),fY:x("r<le<a1<X>>>"),L:x("r<dV>"),R:x("r<fR>"),eH:x("r<a2>"),e8:x("r<L<+animal,art,at,turn,width(fO,z,d,h,d)>>"),aX:x("r<bs<m,a0?>>"),h9:x("r<hG>"),v:x("r<dj>"),gx:x("r<tH<m>>"),f:x("r<+at,text(c,m)>"),gZ:x("r<+size,style(z,P)>"),cs:x("r<+from,size,to(i,z,i)>"),bv:x("r<+label,source,text(m,oT,m)>"),gF:x("r<+blank,open,turn(q,d,d)>"),cH:x("r<+x,y,z(d,d,d)>"),gf:x("r<+animal,art,at,turn,width(fO,z,d,h,d)>"),bB:x("r<+animal,column,row,span,text(fO,h,h,h,d)>"),_:x("r<+fill,note,sources,title,today,value(d,m,L<oT>,m,d,m)>"),x:x("r<i>"),fP:x("r<mm>"),S:x("r<dr>"),cS:x("r<tV>"),X:x("r<oT>"),s:x("r<m>"),eg:x("r<e7>"),p:x("r<e>"),fI:x("r<ur>"),eu:x("r<p9>"),n:x("r<d>"),Y:x("r<h>"),A:x("r<a_?>"),d4:x("r<m?>"),bl:x("zJ"),z:x("bj<a1<X>>"),al:x("L<+animal,art,at,turn,width(fO,z,d,h,d)>"),gv:x("L<oT>"),j:x("L<@>"),e:x("c4<f2,P>"),bz:x("c4<@,@>"),bE:x("bs<m,DM>"),d1:x("bs<m,@>"),eO:x("bs<@,@>"),K:x("bs<m,a0?>"),dh:x("as<m,d>"),dZ:x("as<L<+animal,art,at,turn,width(fO,z,d,h,d)>,e>"),fR:x("as<+size,style(z,P),P>"),y:x("tn"),l:x("kA"),cq:x("ma"),aJ:x("oz<f>"),dH:x("oz<a2>"),c:x("ec<wG>"),bT:x("ec<mn>"),aU:x("a0"),eq:x("a7Y"),E:x("Ao"),bN:x("is"),bG:x("wj"),ej:x("tF"),ab:x("Az<m>"),hc:x("iw<tn>"),bV:x("+at,text(c,m)"),cD:x("+size,style(z,P)"),o:x("+(h,h)"),b8:x("+newer,older(f2?,f2?)"),au:x("+from,to(a0?,a0?)"),dc:x("+from,size,to(i,z,i)"),dd:x("+label,source,text(m,oT,m)"),ga:x("+(d,d,d)"),gY:x("+fall,light,tile(d,d,z)"),f3:x("i"),B:x("Q"),bP:x("tV"),eZ:x("jP"),P:x("oT"),N:x("m"),c4:x("P"),t:x("aO<d>"),dO:x("au<f2>"),gN:x("au<+(o9,q)>"),ez:x("au<+(m,a2)>"),O:x("au<m>"),hf:x("au<q>"),ha:x("au<d>"),a:x("au<h>"),cG:x("hg<L<pV>>"),cj:x("aY<L<pV>>"),d_:x("aY<q>"),eJ:x("aY<vw?>"),dD:x("ao<h>"),k:x("e"),gP:x("WC"),M:x("p9"),aF:x("xC"),ec:x("ZA"),i:x("d"),cp:x("@"),q:x("h"),eQ:x("f?"),m:x("vv?"),aM:x("a5r?"),eT:x("dV?"),Q:x("a0?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.xT=new B.cK(0,-0.22)
D.oB=new A.t6(0,"superficie")
D.yU=new A.yH(0,"alto")
D.a5A=new B.f(1,0.8745098039215686,0.9176470588235294,0.9411764705882353,C.d)
D.eq=x([],y.X)
D.no=new A.fO("persona","","Una persona","","","","","","","","humano",null,null,null,1.75,null,null,null,D.oB,D.yU,C.l,D.a5A,null,null,!1,D.eq,D.eq)
D.Tj=new B.bg(C.nG,1,C.a6,-1)
D.Tg=new B.bg(C.AS,1,C.a6,-1)
D.y6=new B.e2(D.Tg,C.J,C.J,C.J)
D.TL=new B.a7(0,1240,0,1/0)
D.TN=new B.a7(0,540,0,1/0)
D.TZ=new B.aq(null,null,D.y6,null,null,null,C.w)
D.a_j=new B.f(1,0.9137254901960784,0.8509803921568627,0.6274509803921569,C.d)
D.Ua=new B.aq(D.a_j,null,null,null,null,null,C.br)
D.BJ=new A.mV(C.hy,4,"close")
D.abe=new A.pT(D.BJ,C.l,20,null)
D.Wa=new B.hS(C.Q,null,null,D.abe,null)
D.rI=new B.f(1,0.10980392156862745,0.23137254901960785,0.611764705882353,C.d)
D.zl=new B.f(1,0.4588235294117647,0.3411764705882353,0.7019607843137254,C.d)
D.AM=new B.f(1,0.8588235294117647,0.4196078431372549,0.47058823529411764,C.d)
D.Ai=new B.f(1,0.9607843137254902,0.5215686274509804,0.30980392156862746,C.d)
D.zk=new B.f(1,1,0.7215686274509804,0.34901960784313724,C.d)
D.av3=x([D.rI,D.zl,D.AM,D.Ai,D.zk,D.rI],y.W)
D.acI=new B.NH(-1.5707963267948966)
D.aW5=new B.qQ(C.Q,0,6.283185307179586,C.m,D.av3,null,D.acI)
D.U6=new B.aq(null,null,null,null,null,D.aW5,C.br)
D.a8j=new B.b4(D.U6,C.V,null,null)
D.aVz=new B.a8(16,16,D.a8j,null)
D.Wc=new B.hS(C.Q,null,null,D.aVz,null)
D.yV=new A.yH(2,"bajo")
D.l2=new A.j2(0,"inicio")
D.eh=new A.j2(1,"mapa")
D.ei=new A.j2(2,"clima")
D.fe=new A.j2(3,"hielo")
D.dI=new A.j2(4,"mar")
D.eN=new A.j2(5,"verde")
D.ff=new A.j2(6,"eventos")
D.eO=new A.j2(7,"ciencia")
D.ro=new A.j2(8,"fin")
D.Xj=new B.f(0.7490196078431373,0.023529411764705882,0.09803921568627451,0.17647058823529413,C.d)
D.Xs=new B.f(1,0,0.03137254901960784,0.0784313725490196,C.d)
D.zh=new B.f(1,0.8901960784313725,0.9294117647058824,0.9490196078431372,C.d)
D.Yf=new B.f(0.26666666666666666,0.07450980392156863,0.10196078431372549,0.17254901960784313,C.d)
D.YO=new B.f(1,0.0392156862745098,0.06666666666666667,0.11764705882352941,C.d)
D.YP=new B.f(1,0.8784313725490196,0.9254901960784314,0.9490196078431372,C.d)
D.Z1=new B.f(1,0.043137254901960784,0.13333333333333333,0.21176470588235294,C.d)
D.Z2=new B.f(1,0.8588235294117647,0.9098039215686274,0.9372549019607843,C.d)
D.Zh=new B.f(1,0.8274509803921568,0.8784313725490196,0.9098039215686274,C.d)
D.zM=new B.f(1,0.00784313725490196,0.01568627450980392,0.0392156862745098,C.d)
D.rO=new B.f(1,0.8156862745098039,0.8745098039215686,0.9098039215686274,C.d)
D.zY=new B.f(0.27058823529411763,1,1,1,C.d)
D.a1W=new B.f(0.5490196078431373,0,0,0,C.d)
D.a2w=new B.f(0.3333333333333333,0,0,0,C.d)
D.h2=new B.f(1,0.6627450980392157,0.7372549019607844,0.788235294117647,C.d)
D.Ag=new B.f(1,0.12156862745098039,0.6235294117647059,0.7529411764705882,C.d)
D.Ah=new B.f(1,0.0392156862745098,0.30980392156862746,0.49019607843137253,C.d)
D.a3D=new B.f(1,0.0392156862745098,0.08627450980392157,0.14901960784313725,C.d)
D.a3F=new B.f(1,0.8470588235294118,0.9411764705882353,0.9803921568627451,C.d)
D.Ap=new B.f(1,0.01568627450980392,0.06666666666666667,0.11372549019607843,C.d)
D.a4B=new B.f(0.10980392156862745,1,1,1,C.d)
D.a5l=new B.f(1,0.8117647058823529,0.8784313725490196,0.9176470588235294,C.d)
D.a5O=new B.f(0.9019607843137255,0.09411764705882353,0.1411764705882353,0.20392156862745098,C.d)
D.a6A=new B.f(0.8549019607843137,0.9411764705882353,0.9803921568627451,1,C.d)
D.AR=new B.f(0.6588235294117647,0.01568627450980392,0.06666666666666667,0.11372549019607843,C.d)
D.t0=new B.f(0.5647058823529412,1,1,1,C.d)
D.a7M=new B.fD(0.45,0,0.2,1)
D.a7O=new B.fD(0.42,0,0.42,1)
D.a7Q=new B.fD(0.16,1.12,0.3,1)
D.b2C=new A.ae3(null)
D.a82=new B.fr(D.b2C,null,C.aUQ,null,null)
D.a5G=new B.f(1,0.788235294117647,0.807843137254902,0.8235294117647058,C.d)
D.TY=new B.aq(D.a5G,null,null,null,null,null,C.br)
D.a8k=new B.b4(D.TY,C.V,null,null)
D.a8Q=new B.aP(28e5)
D.a9n=new B.M(0,10,0,4)
D.Bk=new B.M(0,14,0,0)
D.a9y=new B.M(0,34,0,0)
D.a9A=new B.M(0,3,0,3)
D.a9H=new B.M(0,7,0,0)
D.a9R=new B.M(12,10,12,10)
D.a9S=new B.M(12,5,12,5)
D.aa3=new B.M(16,0,20,0)
D.aa5=new B.M(16,12,16,12)
D.aa7=new B.M(16,22,16,40)
D.aad=new B.M(18,0,18,0)
D.aah=new B.M(18,5,16,5)
D.aai=new B.M(18,5,18,5)
D.aay=new B.M(22,18,22,10)
D.aaW=new B.M(7,7,7,7)
D.abd=new B.ih(C.fZ,C.kR,null,C.nC)
D.aTL=new B.dF("M12 21c-4.5-5-6.5-8-6.5-11a6.5 6.5 0 0 1 13 0c0 3-2 6-6.5 11zM9.7 10a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0-4.6 0",C.bu,31,"city")
D.abf=new A.mV(D.aTL,7,"city")
D.BG=new A.mV(C.ww,0,"animals")
D.BH=new A.mV(C.dA,5,"next")
D.aTQ=new B.dF("M4 4h6v7H4zM14 4h6v7h-6zM4 14h6v6H4zM14 14h6v6h-6z",C.bu,30,"all")
D.BI=new A.mV(D.aTQ,6,"all")
D.BK=new A.mV(null,8,"heat")
D.BL=new A.mV(C.mH,3,"back")
D.BM=new A.mV(C.PE,1,"sea")
D.abh=new A.a4R(0,"era")
D.jv=new A.a4R(1,"hielo")
D.u8=new A.pU(0,"hoy")
D.BN=new A.pU(1,"blanda")
D.BO=new A.pU(5,"fria")
D.abl=new A.EB("El planeta est\xe1 llegando\u2026",15,!0,null,null)
D.jw=new A.o9("Animales",1,"animales")
D.dY=new A.o9("Historia",3,"historia")
D.jx=new A.o9("Mar",2,"mar")
D.co=new A.o9("Planeta",0,"planeta")
D.acf=new B.bW("Respuesta PBDB de f\xf3siles sin lista records",null,null)
D.uj=new A.t6(1,"abiertas")
D.uk=new A.t6(2,"somero")
D.ul=new A.t6(3,"hondo")
D.Xn=new B.f(0,0.01568627450980392,0.06666666666666667,0.11372549019607843,C.d)
D.arr=x([D.Ap,D.Xn],y.W)
D.amt=new B.cj(C.a4,C.a9,C.m,D.arr,null,null)
D.TW=new B.aq(null,null,null,null,null,D.amt,C.w)
D.a8e=new B.b4(D.TW,C.V,null,null)
D.adX=new B.mZ(!0,D.a8e,null)
D.Dd=new A.zJ(0,"mar")
D.De=new A.zJ(1,"tierra")
D.uC=new A.zJ(2,"blanco")
D.X2=new B.f(1,0.25098039215686274,0.32941176470588235,0.7411764705882353,C.d)
D.XE=new B.f(1,0.6784313725490196,0.3607843137254902,0.611764705882353,C.d)
D.aw9=x([D.rI,D.X2,D.zl,D.XE,D.AM,D.Ai,D.zk],y.W)
D.au1=x([0,0.3,0.46,0.6,0.72,0.84,1],y.n)
D.amu=new B.cj(C.T,C.al,C.m,D.aw9,D.au1,null)
D.amI=x([0,0],y.n)
D.DN=x([1,1,1],y.n)
D.aTc=new B.dr(C.l,C.j,1.7)
D.aTe=new B.dr(C.l,C.j,6.9)
D.an5=x([D.aTc,D.aTe],y.S)
D.ane=x(["\u22122 \xb0C","16 \xb0C","34 \xb0C"],y.s)
D.aQd=new B.fz([0,22,0.09,0.09])
D.aQb=new B.fz([22,40,0.09,0])
D.aQf=new B.fz([96,110,0,0.05])
D.aQ4=new B.fz([110,124,0.05,0.05])
D.aQc=new B.fz([124,150,0.05,0])
D.DT=x([D.aQd,D.aQb,D.aQf,D.aQ4,D.aQc],B.ac("r<+(d,d,d,d)>"))
D.aoj=x([0.26,0.6,1],y.n)
D.aou=x([0,0.45,0.8,1],y.n)
D.aoL=x([0.24,0.312,0.48],y.n)
D.aoQ=x(["id_ocurrencia","taxon","rango","filo","clase","orden","familia","genero","intervalo","edad_max_ma","edad_min_ma","edad_media_ma","paleolat","paleolon","lat_actual","lon_actual","pais_actual","modelo_paleoloc","consultado_utc","fuente"],y.s)
D.We=new A.yH(1,"medio")
D.apK=x([D.yU,D.We,D.yV],B.ac("r<yH>"))
D.apM=x([0,0.27,1],y.n)
D.PA=new B.dr(C.F,C.j,2)
D.PB=new B.dr(C.F,C.j,12)
D.aTi=new B.dr(C.F,C.j,5)
D.apN=x([D.PA,C.wv,C.q0,D.PB,D.aTi],y.S)
D.a6O=new B.f(1,0.023529411764705882,0.12549019607843137,0.24705882352941178,C.d)
D.aq2=x([D.Ag,D.Ah,D.a6O],y.W)
D.a36=new B.f(0.5490196078431373,0.011764705882352941,0.0392156862745098,0.07058823529411765,C.d)
D.aTh=new B.dr(D.a36,C.dQ,10)
D.aq6=x([D.aTh],y.S)
D.aqc=x([1,0,0,1,0,0],y.n)
D.aJZ=new B.j(!1,"Todos")
D.aI1=new B.j(!0,"Tama\xf1o")
D.aqy=x([D.aJZ,D.aI1],B.ac("r<+(q,m)>"))
D.aUY=new B.z(310,290)
D.aPQ=new B.Yi(12.608695652173912,0.5,D.aUY)
D.aV2=new B.z(470,430)
D.aNW=new B.Yi(7.25,0.28,D.aV2)
D.Ef=x([D.aPQ,D.aNW],B.ac("r<+fall,light,tile(d,d,z)>"))
D.arc=x([1,0.4,0.1],y.n)
D.aAG=new B.c(40,60)
D.aQ3=new B.fz([D.aAG,1.5,0.69,0.10344827586206896])
D.aAs=new B.c(170,210)
D.aQ2=new B.fz([D.aAs,2.1,0.5,0.06896551724137931])
D.aAz=new B.c(260,110)
D.aQ9=new B.fz([D.aAz,1.25,0.56,0.13793103448275862])
D.arf=x([D.aQ3,D.aQ2,D.aQ9],B.ac("r<+(c,d,d,d)>"))
D.aTn=new B.dr(C.za,C.j,8)
D.Eg=x([D.aTn],y.S)
D.uS=x([D.oB,D.uj,D.uk,D.ul],B.ac("r<t6>"))
D.aD2=new A.Ao(0,"rayas")
D.aD3=new A.Ao(1,"manchas")
D.aD4=new A.Ao(2,"lomo")
D.asJ=x([D.aD2,D.aD3,D.aD4],B.ac("r<Ao>"))
D.asK=x([0.81,0.86,0.98],y.n)
D.atf=x([0,0.58],y.n)
D.El=x([D.PA,C.wv,C.q0,D.PB],y.S)
D.v2=x([],y.u)
D.atH=x([],y.Z)
D.au3=x([C.Pz],y.S)
D.au6=x([0.26,0.68,1],y.n)
D.abi=new A.pU(2,"piedra")
D.abj=new A.pU(3,"gigante")
D.abk=new A.pU(4,"cercana")
D.auc=x([D.u8,D.BN,D.abi,D.abj,D.abk,D.BO],B.ac("r<pU>"))
D.a7n=new B.f(0.9333333333333333,0.011764705882352941,0.023529411764705882,0.050980392156862744,C.d)
D.aTu=new B.dr(D.a7n,C.j,1.7)
D.aTk=new B.dr(C.F,C.j,7.8)
D.aul=x([D.aTu,D.aTk],y.S)
D.a17=new B.f(0.6,0,0,0,C.d)
D.aTf=new B.dr(D.a17,C.j,12)
D.Eu=x([D.aTf],y.S)
D.auN=x([D.Dd,D.De,D.uC],B.ac("r<zJ>"))
D.av_=x([0.55,1],y.n)
D.vb=x([0,0.34,0.72,1],y.n)
D.nf=new A.ph("Hace",0,"ago")
D.qX=new A.ph("a\xf1os",1,"years")
D.qV=new A.ph("mill\xf3n\nde a\xf1os",2,"million")
D.qW=new A.ph("millones\nde a\xf1os",3,"millions")
D.EJ=x([D.nf,D.qX,D.qV,D.qW],B.ac("r<ph>"))
D.aN7=new B.aa(0.42,0.5,0.0021)
D.aNQ=new B.aa(0.6,0.72,0.0034)
D.aO6=new B.aa(0.78,0.9,0.005)
D.awp=x([D.aN7,D.aNQ,D.aO6],B.ac("r<+(d,d,d)>"))
D.azA={ediacarico:0,cambrico:1,ordovicico:2,silurico:3,devonico:4,carbonifero:5,permico:6,triasico:7,jurasico:8,cretacico:9,eoceno:10,mioceno:11}
D.ay1=new B.bI(D.azA,[D.dI,D.dI,D.dI,D.dI,D.eN,D.eN,D.ff,D.eh,D.eh,D.ei,D.ei,D.dI],B.ac("bI<m,j2>"))
D.aye=new B.cL([D.oB,"Superficie",D.uj,"Aguas abiertas",D.uk,"Fondo somero",D.ul,"Fondo profundo"],B.ac("cL<t6,m>"))
D.ayj=new B.cL([D.co,"La era",D.jx,"Bajada al mar de la era",D.dY,"Historia de la era"],B.ac("cL<o9,m>"))
D.abg=new A.mV(C.wA,2,"story")
D.ayk=new B.cL([D.jw,D.BG,D.jx,D.BM,D.dY,D.abg],B.ac("cL<o9,mV>"))
D.arz=x([D.fe,D.eh,D.ei,D.dI,D.eN,D.ff,D.eO],y.C)
D.aqJ=x([D.eN,D.dI,D.eh,D.ei,D.fe,D.ff,D.eO],y.C)
D.arb=x([D.dI,D.eh,D.ei,D.fe,D.eN,D.ff,D.eO],y.C)
D.avn=x([D.eh,D.dI,D.ei,D.fe,D.eN,D.ff,D.eO],y.C)
D.aof=x([D.ei,D.eh,D.dI,D.fe,D.eN,D.ff,D.eO],y.C)
D.aot=x([D.eh,D.ff,D.dI,D.ei,D.fe,D.eN,D.eO],y.C)
D.ayF=new B.cL([D.fe,D.arz,D.eN,D.aqJ,D.dI,D.arb,D.eh,D.avn,D.ei,D.aof,D.ff,D.aot],B.ac("cL<j2,L<j2>>"))
D.azi=new A.hG("Sin datos para esta era.",null,null,D.eq)
D.azg=new A.md(D.azi,null)
D.azj=new A.hG("Los puntos del globo son los yacimientos, puestos donde estaban entonces.",null,null,D.eq)
D.azh=new A.md(D.azj,null)
D.aAg=new B.c(0,-16)
D.aAr=new B.c(16,-9)
D.aBS=new B.c(-10,5)
D.aE3=new B.Q_(0,"points")
D.amx=new B.cj(C.a4,C.a9,C.m,F.Ey,C.v6,null)
D.U0=new B.aq(null,null,null,null,null,D.amx,C.w)
D.a8l=new B.b4(D.U0,C.V,null,null)
D.acx=new B.Nv(1,0.55,C.Q,D.a8l,null)
D.Ss=new B.bf(C.a9,null,null,D.acx,null)
D.aEh=new B.fF(1,0,1,1,null,null,D.Ss,null)
D.aF2=new B.j(0,36)
D.aFa=new B.j(C.ai,-0.02)
D.aFc=new B.j(10,92)
D.aFg=new B.j(12,14)
D.aGe=new B.j(C.d2,-0.02)
D.aGM=new B.j(6,74)
D.aHv=new B.j(C.d2,-0.05)
D.aIW=new B.j("",C.ik)
D.aKE=new B.j(-150,280)
D.aKK=new B.j(-40,40)
D.aLf=new B.pc(0,0)
D.aLK=new B.j(C.lJ,-0.03)
D.aMc=new B.aa(0,18,0)
D.aMs=new B.aa(46,80,26)
D.aO_=new B.nF(0,1,0)
D.aPh=new B.Ym(0,0,0)
D.ki=new B.nF(-0.52,0.4,0.755)
D.aUP=new B.z(117,120)
D.aQz=new B.Yw([12,6,1.1,2.5,17,16,4,D.aUP,5])
D.aUS=new B.z(213,247)
D.aQA=new B.Yw([14,14,1.36,4,27,20,18,D.aUS,13])
D.Oy=new B.i(-1,-1,1,1)
D.azN={ordovicico:0,silurico:1,devonico:2,permico:3,jurasico:4,cretacico:5}
D.aSo=new B.d9(D.azN,6,B.ac("d9<m>"))
D.aVd=new B.z(0.012,0.11)
D.aVe=new B.z(0.055,0.055)
D.aVf=new B.z(0.02325,0.02325)
D.aVk=new B.z(0.06,0.06)
D.aVp=new B.z(1/0,16)
D.aVE=new B.a8(null,1,null,null)
D.a_3=new B.f(1,0.8627450980392157,0.9098039215686274,0.9333333333333333,C.d)
D.aXe=new B.P(!0,D.a_3,null,null,null,null,null,C.bm,C.bZ,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aY2=new B.P(!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.E7,null,null,null)
D.aY4=new B.P(!0,C.l,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aZx=new B.P(!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.p_,null,null,null)
D.aZH=new B.P(!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,D.El,null,null,null)
D.b_P=new B.bS("Muestra del intervalo completo, no de un instante. PBDB \xb7 CC BY 4.0",null,null,null,null,null,null,null,null,null,null,null,null)
D.a7=new A.acc(0,"hielo")
D.fQ=new A.acc(1,"placas")
D.Rn=new B.au("aviso",y.O)
D.b1L=new B.au("ciudad",y.O)
D.b1N=new B.au("sombra de la hoja",y.O)
D.b1S=new B.au("fondo",y.O)
D.b1T=new B.au("hoja",y.O)
D.b1V=new B.au("l\xe1minas",y.O)
D.b1X=new B.au("nombre",y.O)
D.b1Z=new B.au("sin mapa",y.O)
D.b2_=new B.au("pie",y.O)
D.b20=new B.au("prisa",y.O)
D.b23=new B.au("sombra del pie",y.O)
D.b24=new B.au("titular",y.O)
D.b4_=new B.Cg(2e4)
D.b4w=new A.CK("Fuera del agua",null)
D.b4x=new A.CK("Lo que no se sabe",null)})();(function staticFields(){$.bSg=B.H(B.ac("+(m,h)"),y.y)
$.U5=B.aJ(B.ac("U4"))
$.bGB=!1})();(function lazyInitializers(){var x=a.lazyFinal
x($,"cmV","bZL",()=>B.bEY())
x($,"chA","bWs",()=>B.bO(211,0,!1,y.i))
x($,"ckp","bY9",()=>B.bZ("^[\xc1\xc9\xcd\xd3\xda]",!0,!1))
x($,"cko","bY8",()=>B.bZ("[gjpqy]",!0,!1))
x($,"cln","bYK",()=>B.bZ("[,;]| y | et al",!0,!1))
x($,"clA","bYU",()=>B.bZ("^(.+?)\\s+(?:[A-Z][a-z]?\\.?-?){1,4}$",!0,!1))
x($,"clw","bYQ",()=>B.bZ(" (of|de|the|for) ",!0,!1))
x($,"ck1","bXV",()=>B.cE([C.fx,C.hi,C.jX],B.ac("x")))
x($,"chJ","bWz",()=>B.wq(new A.aDR()))
x($,"ckl","bY6",()=>{var w=B.oD()
w.sko(B.q6(7,7,C.ci))
w.skf(D.abd)
return w})})()};
(a=>{a["GwRsKDDCj4k0as9n6Cqxvmd9SPo="]=a.current})($__dart_deferred_initializers__);