((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,G,F,A={aau:function aau(d,e){this.d=d
this.a=e},alP:function alP(d,e,f,g){var _=this
_.yc$=d
_.pk$=e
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
_.dx=$},ar1:function ar1(){},ar2:function ar2(){},ar3:function ar3(){},
bwm(d,e){var x=0,w=B.D(y.y),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$bwm=B.E(function(f,g){if(f===1)return B.A(g,w)
for(;;)switch(x){case 0:l=C.e.bo(e)
k=new B.j(l.toLowerCase(),C.h.t(250,1,2000))
j=$.bOC.h(0,k)
if(j!=null){v=j
x=1
break}if(l.length===0)B.V(B.iC(e,"interval","No puede estar vac\xedo"))
i=C.aK
h=C.ak
x=3
return B.t(B.eh(d,B.hr("https","paleobiodb.org","/data1.2/occs/list.json",B.aS(["interval",l,"envtype","marine","show","paleoloc,phylo,coords,loc","vocab","pbdb","limit",""+C.h.t(250,1,2000)],y.N,y.cp)),C.bl,4194304,C.nN),$async$bwm)
case 3:u=i.dO(h.dv(g.a),null)
t=y.d1
if(!t.b(u)||!y.j.b(u.h(0,"records")))throw B.u(D.aaZ)
s=y.j.a(u.h(0,"records"))
r=B.a([],y.h0)
for(q=J.a1(s),p=0;q.p();){o=q.gC()
if(!t.b(o)){++p
continue}n=A.c74(o,l)
if(n==null){++p
continue}r.push(n)}t=Date.now()
t=new B.bk(t,0,!1).ce()
m=new A.tl(l,B.j4(r,y.e2),t)
$.bOC.u(0,k,m)
v=m
x=1
break
case 1:return B.B(v,w)}})
return B.C($async$bwm,w)},
c9G(d){var x,w,v,u,t,s,r,q,p,o,n,m=B.e9(d.c,!1),l=y.N,k=B.a([C.c.ey(D.anc,B.lH(),l).aD(0,",")],y.s)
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
k.push(C.c.ey([u.a,u.b,u.c,u.z,u.Q,u.as,u.at,u.ax,u.d,t,s,r,q.a,q.b,n,p,u.y,u.ay,m,"Paleobiology Database (PBDB), CC BY 4.0"],B.lH(),l).aD(0,","))}return C.c.aD(k,"\n")},
c74(d,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=d.h(0,"paleolat"),e=B.CD(f==null?d.h(0,"pla"):f)
f=d.h(0,"paleolng")
x=B.CD(f==null?d.h(0,"pln"):f)
if(e==null||x==null||e<-90||e>90||x<-180||x>360)return null
f=d.h(0,"accepted_name")
if(f==null)f=d.h(0,"tna")
if(f==null)f=d.h(0,"identified_name")
w=B.e8(f==null?d.h(0,"idn"):f)
if(w==null||C.e.bo(w).length===0)return null
f=d.h(0,"occurrence_no")
if(f==null)f=d.h(0,"oid")
v=C.e.bo(B.x(f==null?"":f))
f=d.h(0,"accepted_rank")
u=A.c7o(f==null?d.h(0,"rnk"):f)
f=d.h(0,"early_interval")
t=B.uG(f==null?d.h(0,"oei"):f)
if(t==null)t=a0
f=d.h(0,"max_ma")
s=B.bv7(B.CD(f==null?d.h(0,"eag"):f))
f=d.h(0,"min_ma")
r=B.bv7(B.CD(f==null?d.h(0,"lag"):f))
q=B.CD(d.h(0,"lat"))
p=B.CD(d.h(0,"lng"))
o=q!=null&&p!=null&&q>=-90&&q<=90&&p>=-180&&p<=360?new B.a6(q,A.bQg(p)):null
f=B.CI(w)
n=d.h(0,"late_interval")
B.uG(n==null?d.h(0,"oli"):n)
n=A.bQg(x)
m=d.h(0,"cc")
m=B.uG(m==null?d.h(0,"cc2"):m)
l=d.h(0,"phylum")
l=B.uG(l==null?d.h(0,"phl"):l)
k=d.h(0,"class")
k=B.uG(k==null?d.h(0,"cll"):k)
j=d.h(0,"order")
j=B.uG(j==null?d.h(0,"odl"):j)
i=d.h(0,"family")
i=B.uG(i==null?d.h(0,"fml"):i)
h=d.h(0,"genus")
h=B.uG(h==null?d.h(0,"gnl"):h)
g=d.h(0,"paleomodel")
return new A.N5(v,f,u,t,s,r,new B.a6(e,n),o,m,l,k,j,i,h,B.uG(g==null?d.h(0,"pm1"):g))},
c7o(d){var x,w
if(typeof d=="string"&&C.e.bo(d).length!==0)return C.e.bo(B.CI(d))
x=B.CC(d)
A:{if(3===x){w="species"
break A}if(5===x){w="genus"
break A}if(9===x){w="family"
break A}if(13===x){w="order"
break A}if(17===x){w="class"
break A}if(20===x){w="phylum"
break A}w=""
break A}return w},
bQg(d){return d>=-180&&d<180?d:C.b.F(d+180,360)-180},
N5:function N5(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r){var _=this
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
tl:function tl(d,e,f){this.a=d
this.b=e
this.c=f},
as_(d,e,f){var x,w,v
if(d.fx){x=A.JE(e)
w=new B.y(x.d-x.b,x.c-x.a)}else{x=A.JE(e)
w=new B.y(x.c-x.a,x.d-x.b)}v=w.b/w.a
return v>1?new B.y(f/v,f):new B.y(f,f*v)},
JE(d){var x,w,v=new B.i(0,0,0+d.a,0+d.b),u=$.bW0()
B.Ej(d)
x=u.a.get(d)
if(x==null){w=B.asd(d.gfK().gbq().a.getBounds()).ex(v)
A:{x=w.gag(0)
if(!x){x=w
break A}x=v
break A}u.u(0,d,x)
u=x}else u=x
return u},
c2V(d){var x
$.bD2=!1
if($.Tp.a===0)return
x=$.Tp.ga6(0)
$.Tp.O(0,x)
x.ayL()
if($.Tp.a!==0)A.bMD()},
bMD(){if($.bD2)return
$.bD2=!0
var x=$.a9
x.ok$.push(A.c89())
x.y7()},
c6U(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l=A.JE(e)
if(d.fx){x=A.JE(e)
x=new B.y(x.d-x.b,x.c-x.a)}else{x=A.JE(e)
x=new B.y(x.c-x.a,x.d-x.b)}w=x.a3(0,f)
v=C.b.bV(w.a)+4
u=C.b.bV(w.b)+4
t=new B.i(0,0,v,u)
$.n()
s=new B.ha()
r=B.jl(s,t)
x=new A.bui(r,f,d,l,e)
q=new A.buh(r,t,x)
x.$1(C.H)
x=B.m()
x.a=C.kK
p=d.db
x.sae(B.br(C.j,new B.c(0,u),B.a([p,p,d.dx],y.W),C.h6,C.m,null))
r.b5(t,x)
o=d.fr
if(o!=null){x=d.dy
if(x==null)x=D.a1l
A.c6X(r,new B.y(v,u),o,x)}x=C.l.B(0.42)
p=Math.max(2,u*0.035)
q.$3$blur$shift(x,Math.max(3,u*0.06),p)
q.$3$blur$shift(D.WB.B(0.55),u*0.16,-u*0.05)
q.$1(C.l.B(0.74))
n=s.hn()
m=n.pK(C.h.dn(v),C.h.dn(u))
n.i()
return m},
c6X(a1,a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=a2.a,e=a2.b,d=$.n(),a0=B.m()
a0.r=a4.gl()
a0.a=C.kK
switch(a3.a){case 0:x=f/15*0.42
for(w=a1.a,v=x*2.6,u=e*0.4,t=x*1.1,s=e*0.8,r=x*1.6,q=x*0.2,p=e*0.82,o=y.v,d=d.r,n=0;n<15;++n){m=f*(n+0.2)/15
l=B.a([],o)
k=new B.aa(d,C.n,null,null,l)
l.push(new B.ao(m,0))
l.push(new B.bV(m+r,u,m+q,p))
l.push(new B.a5(m+x,s))
l.push(new B.bV(m+v,u,m+t,0))
j=a0.Y()
l=k.gbq().a.snapshot()
w.drawPath((k.e=new B.c2(l)).a,j)
j.delete()}break
case 2:for(d=e*0.042,w=0+f,v=a1.a,n=0;n<3;++n){u=e*(0.08+n*0.1)
j=a0.Y()
v.drawRect(B.b2(new B.i(0,u,w,u+d)),j)
j.delete()}break
case 1:i={}
i.a=7
h=new A.buj(i)
for(d=e*0.62,w=a1.a,n=0;n<90;++n){g=e*(0.012+0.034*h.$0())
v=B.cY(new B.c(f*h.$0(),d*h.$0()),g*2,g*3)
j=a0.Y()
w.drawOval(B.b2(v),j)
j.delete()}break}},
pu:function pu(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
To:function To(){var _=this
_.d=null
_.e=0
_.c=_.a=null},
aZZ:function aZZ(d,e){this.a=d
this.b=e},
b__:function b__(d){this.a=d},
acI:function acI(d,e,f){this.b=d
this.c=e
this.a=f},
bui:function bui(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
buh:function buh(d,e,f){this.a=d
this.b=e
this.c=f},
buj:function buj(d){this.a=d},
Kh:function Kh(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
Tq:function Tq(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=null},
b_1:function b_1(d){this.a=d},
b_0:function b_0(d,e,f){this.a=d
this.b=e
this.c=f},
apY:function apY(d,e){this.b=d
this.a=e},
adx:function adx(d,e){this.c=d
this.a=e},
b2q:function b2q(){},
adG:function adG(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aj7:function aj7(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ae4:function ae4(d,e,f){this.c=d
this.d=e
this.a=f},
aoy:function aoy(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
W8:function W8(d,e){this.c=d
this.a=e},
afk:function afk(d,e,f){this.c=d
this.d=e
this.a=f},
b72:function b72(d){this.a=d},
uk:function uk(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
c3p(d,e,f,g){var x,w,v,u,t,s,r
for(x=y.o,w=0;;++w)for(v=0;v+f<=e;++v){u=B.aI(x)
for(t=0;t<f;++t)for(s=v+t,r=0;r<g;++r)u.N(0,new B.j(s,w+r))
if(u.bf(0,d.ghk(d)))continue
d.H(0,u)
return new B.j(v,w)}},
bQf(d,e,f,g){var x
if(f)x=d.a0R(32)
else x=d.Og(g?16:18,C.U)
return new B.j(x,d.O6(f?15:13,D.Yj,1.3))},
Ki:function Ki(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
Tr:function Tr(d){var _=this
_.d=d
_.e=!1
_.f=$
_.c=_.a=null},
b_6:function b_6(d){this.a=d},
b_4:function b_4(d,e){this.a=d
this.b=e},
b_5:function b_5(d){this.a=d},
aoa:function aoa(d,e,f){this.c=d
this.d=e
this.a=f},
bo7:function bo7(d,e){this.a=d
this.b=e},
bo8:function bo8(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Vq:function Vq(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
Vr:function Vr(){var _=this
_.d=null
_.w=_.r=_.f=_.e=$
_.c=_.a=null},
b9B:function b9B(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
b9y:function b9y(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b9A:function b9A(d,e,f){this.a=d
this.b=e
this.c=f},
b9z:function b9z(d,e){this.a=d
this.b=e},
b9w:function b9w(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
b9x:function b9x(){},
adi:function adi(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
b1I:function b1I(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
ahX:function ahX(d,e,f){this.c=d
this.d=e
this.a=f},
beT:function beT(){},
aqz:function aqz(){},
a2q:function a2q(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
avf:function avf(d,e){this.a=d
this.b=e},
avh:function avh(d,e){this.a=d
this.b=e},
avg:function avg(d,e){this.a=d
this.b=e},
adk:function adk(d){this.a=d},
a4b:function a4b(d,e){this.a=d
this.b=e},
pQ:function pQ(d,e){this.a=d
this.b=e},
zw:function zw(d,e){this.a=d
this.b=e},
t6:function t6(d,e){this.a=d
this.b=e},
yt:function yt(d,e){this.a=d
this.b=e},
Ab:function Ab(d,e){this.a=d
this.b=e},
oT:function oT(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h},
hz:function hz(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
MQ:function MQ(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aN4:function aN4(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
tQ:function tQ(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a4c:function a4c(d,e,f){this.a=d
this.b=e
this.c=f},
yN:function yN(d,e,f){this.a=d
this.b=e
this.c=f},
fK:function fK(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0,a1,a2,a3,a4,a5){var _=this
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
eV:function eV(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4){var _=this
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
a7c:function a7c(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=$},
Dp:function Dp(d,e){this.a=d
this.b=e},
a47:function a47(d,e,f){this.a=d
this.b=e
this.c=f},
a46:function a46(d,e){this.a=d
this.b=e
this.c=null},
aAI:function aAI(d){this.a=d},
aAJ:function aAJ(d,e){this.a=d
this.b=e},
ap3:function ap3(d){this.a=d},
Ee:function Ee(d,e,f){this.c=d
this.d=e
this.a=f},
afc:function afc(){this.d=!1
this.c=this.a=null},
b5H:function b5H(d){this.a=d},
b5G:function b5G(){},
bOt(d){var x,w,v,u,t,s,r=d.gMi()
if(r==null){x=d.c.x
x===$&&B.b()
return new B.pd(0,x)}w=r.a
v=r.grZ()
u=r.d
t=r.e
s=r.f
if(s>0)return new B.pd(v*(1-D.a6A.av(A.po(s,0.14,0.86))),A.JX(A.po(s,0.14,0.5)))
if(t>0||w.a==="hoy")return D.aJf
return new B.pd(-v*u*u*(1.4*u-0.4),1-A.JX(A.po(u,0.25,0.95)))},
Mq:function Mq(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
afb:function afb(d){this.d=d
this.c=this.a=null},
b5u:function b5u(d,e){this.a=d
this.b=e},
b5v:function b5v(d,e){this.a=d
this.b=e},
b5w:function b5w(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b5t:function b5t(d,e){this.a=d
this.b=e},
b5s:function b5s(d){this.a=d},
ag2:function ag2(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
b9e:function b9e(d,e,f){this.a=d
this.b=e
this.c=f},
b9d:function b9d(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b9f:function b9f(d){this.a=d},
Tn:function Tn(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aZY:function aZY(d){this.a=d},
bLB(d,e,f,g,h,i){return new A.RH(d,g,i,e,f,h,null)},
wR:function wR(d,e,f){this.c=d
this.d=e
this.a=f},
RH:function RH(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aVX:function aVX(d){this.a=d},
aVW:function aVW(d,e){this.a=d
this.b=e},
m9:function m9(d,e){this.c=d
this.a=e},
vl:function vl(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aAP:function aAP(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
vm:function vm(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
mQ:function mQ(d,e,f){this.c=d
this.a=e
this.b=f},
pP:function pP(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bxP(a3){var x=0,w=B.D(y.dJ),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$bxP=B.E(function(a4,a5){if(a4===1)return B.A(a5,w)
for(;;)switch(x){case 0:g=new A.bxQ(a3)
f=y.h
x=3
return B.t(B.bBy(new B.a8(g.$1("eras"),g.$1("siluetas"),g.$1("ciudades")),f,f,f),$async$bxP)
case 3:e=a5
d=e.a
a0=e.b
a1=e.c
a2=B.a([],y.dK)
for(u=A.arT(d),t=u.length,s=0;s<u.length;u.length===t||(0,B.p)(u),++s){r=u[s]
if(A.pa(r,"mapa")!=null)a2.push(A.c5G(r))}u=y.N
t=B.J(u,y.eq)
a0.toString
q=y.eO
p=q.a(a0).gf6()
p=p.ga9(p)
while(p.p()){o=p.gC()
n=o.a
m=o.b
t.u(0,B.bi(n),A.c6T(q.a(m).ly(0,u,f)))}f=B.J(u,y.bE)
a1.toString
p=q.a(a1).gf6()
p=p.ga9(p)
o=y.fp
while(p.p()){l=p.gC()
n=l.a
m=l.b
B.bi(n)
l=B.J(u,o)
for(k=q.a(m).gf6(),k=k.ga9(k);k.p();){j=k.gC()
i=j.a
h=j.b
B.bi(i)
j=A.bPj(h)
if(j!=null)l.u(0,i,j)}f.u(0,n,l)}v=new A.a47(a2,t,f)
x=1
break
case 1:return B.B(v,w)}})
return B.C($async$bxP,w)},
cF(d,e){var x,w,v=d.h(0,e)
A:{if(typeof v=="string"){x=v.length!==0
w=v}else{w=null
x=!1}if(x){x=w
break A}x=null
break A}return x},
pa(d,e){var x,w=d.h(0,e)
A:{if(typeof w=="number"){x=w
break A}x=null
break A}return x},
I1(d,e){var x,w=d.h(0,e)
A:{if(y.K.b(w)){x=w
break A}x=null
break A}return x},
VX(d,e){var x,w=d.h(0,e)
A:{if(y.j.b(w)){x=w
break A}x=C.dm
break A}return x},
bcC(d,e){var x,w,v=B.a([],y.n)
for(x=J.a1(A.VX(d,e));x.p();){w=x.gC()
if(typeof w=="number")v.push(w)}return v},
bDa(d,e){var x,w=A.bcC(d,e)
A:{if(w.length===2){x=new B.j(w[0],w[1])
break A}x=null
break A}return x},
arT(d){var x,w,v,u=B.a([],y.aX)
if(y.j.b(d))for(x=J.a1(d),w=y.K;x.p();){v=x.gC()
if(w.b(v))u.push(v)}return u},
c5G(h6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,g9,h0,h1,h2,h3=null,h4=B.J(y.N,y.e),h5=A.I1(h6,"fuentes")
h5=h5==null?h3:h5.gct()
h5=J.a1(h5==null?C.cF:h5)
while(h5.p()){x=h5.gC()
w=A.I1(h6,"fuentes")
w.toString
v=A.I1(w,x)
if(v!=null){u=A.cF(v,"url")
if(u==null)u=""
t=A.pa(v,"anio")
w=A.cF(v,"autores")
if(w==null)w=""
s=A.cF(v,"titulo")
if(s==null)s=""
r=A.cF(v,"donde")
if(r==null)r=""
if(C.e.cf(u,"http://web.archive.org/"))q=B.asE(u,"http:","https:",0)
else q=u
h4.u(0,x,new A.oT(w,s,r,q,t==null?h3:""+C.b.dn(t)))}}p=new A.bt0(h4)
o=new A.bt3(h6,p)
n=new A.bt2(h6,p)
m=new A.bt1(A.I1(h6,"planeta"),p)
h4=A.pa(h6,"mapa")
h4.toString
l=C.b.dn(h4)
k=A.VX(h6,"agua")
j=A.I1(h6,"portada")
i=A.bDa(h6,"cam")
if(i==null)i=C.pe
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
h=(h==null?"":h)==="hielo"?D.jf:D.aa_
g=B.Ec(D.asv,y.ea)
f=A.cF(h6,"letra")
g=g.h(0,f==null?"":f)
if(g==null)g=D.tF
f=A.pa(h6,"ma")
if(f==null)f=0
e=A.pa(h6,"dia")
if(e==null)e=24
d=A.cF(h6,"atras")
if(d==null)d=""
a0=A.bcC(h6,"tinte")
a0=a0.length===3?a0:D.Dh
a1=A.bcC(h6,"aire")
a1=a1.length===3?a1:D.amF
a2=A.Cw(A.cF(h6,"acento"))
if(a2==null)a2=C.K
a3=A.Cw(A.cF(h6,"panel"))
if(a3==null)a3=D.XR
a4=y.W
a5=B.a([],a4)
for(a6=B.b9(D.aon,0,y.G),a7=J.a1(a6.a),a6=a6.b,a8=new B.b1(a7,a6),a9=J.aT(k);a8.p();){b0=a8.c
b0=b0>=0?new B.j(a6+b0,a7.gC()):B.V(B.ay())
b1=b0.a
b2=b0.b
b0=b1<a9.gI(k)?A.Cw(a9.h(k,b1)):h3
a5.push(b0==null?b2:b0)}a6=j==null
a7=A.Cw(a6?h3:A.cF(j,"brillo"))
a4=B.a([],a4)
a6=a6?h3:new B.oz(J.rq(A.VX(j,"agua"),A.c9p(),y.eQ),y.aJ)
if(a6!=null)C.c.H(a4,a6)
A:{a6=a4.length
if(a6===3)break A
a4=h3
break A}a6=A.cF(h6,"nota_mapa")
a8=B.a([],y.cQ)
for(a9=J.a1(A.VX(h6,"rotulos")),b0=y.j,b3=y.bl;a9.p();){b4=a9.gC()
b5=h3
b6=!1
b7=h3
b8=h3
b9=h3
c0=!1
if(b0.b(b4)){c1=J.aT(b4)
if(c1.gI(b4)===4){c2=c1.h(b4,0)
if(typeof c2=="string"){B.bi(c2)
c3=c1.h(b4,1)
if(typeof c3=="number"){B.c8(c3)
c4=c1.h(b4,2)
b6=typeof c4=="number"
if(b6){B.c8(c4)
b5=c1.h(b4,3)
c0=typeof b5=="string"
b9=c4}b8=c3}b7=c2}}}if(c0){c5=B.bi(b6?b5:J.bL(b4,3))
c0=B.Ec(D.at4,b3).h(0,c5)
if(c0==null)c0=D.CI
a8.push(new A.a4c(b7,new B.a6(b8,b9),c0))}}a9=m.$1("temp_c")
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
for(d6=A.arT(h6.h(0,"yacimientos")),d7=d6.length,d8=0;d8<d6.length;d6.length===d7||(0,B.p)(d6),++d8){d9=d6[d8]
e0=A.cF(d9,"nombre")
if(e0==null)e0=""
e1=A.cF(d9,"pais")
if(e1==null)e1=""
e2=A.cF(d9,"texto")
if(e2==null)e2=""
e3=p.$1(d9)
e4=A.bPj(A.VX(d9,"antes"))
d5.push(new A.tQ(e0,e1,e2,e3,e4==null?h3:e4.a))}d6=B.a([],y.eD)
for(d7=A.arT(h6.h(0,"inmersion")),e0=d7.length,d8=0;d8<d7.length;d7.length===e0||(0,B.p)(d7),++d8){e5=d7[d8]
e1=A.cF(e5,"capa")
e1=A.bOG(e1==null?"":e1)
e2=A.cF(e5,"texto")
if(e2==null)e2=""
d6.push(new A.yN(e1,e2,p.$1(e5)))}d7=B.a([],y.b)
for(e0=A.arT(h6.h(0,"animales")),e1=e0.length,e2=y.E,e3=y.ei,d8=0;d8<e0.length;e0.length===e1||(0,B.p)(e0),++d8){e6=e0[d8]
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
g2=A.pa(e6,"largo_m")
g3=A.bDa(e6,"prof_m")
g4=A.bDa(e6,"vivio_ma")
g5=A.cF(e6,"cuando_nota")
g6=A.cF(e6,"vive")
g6=A.bOG(g6==null?"":g6)
g7=B.Ec(D.ao5,e3)
g8=A.cF(e6,"seguro")
g7=g7.h(0,g8==null?"":g8)
if(g7==null)g7=D.yo
g8=A.Cw(A.cF(e6,"c1"))
if(g8==null)g8=D.zL
g9=A.Cw(A.cF(e6,"c2"))
if(g9==null)g9=D.zM
h0=A.Cw(A.cF(e6,"c3"))
h1=B.Ec(D.ar0,e2)
h2=A.cF(e6,"dibujo")
d7.push(new A.fK(e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,g9,h0,h1.h(0,h2==null?"":h2),J.k(e6.h(0,"tumba"),!0),e4,e7))}return new A.eV(h4,h5,x,w,s,r,q,h,g,f,e,d,l,a0,a1,a2,a3,a5,a7,a4,a6,new B.a6(i.a,i.b),a8,new A.aN4(a9,b0,b3,c0,c1),c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7)},
c6T(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=A.pa(d,"w")
if(h==null)h=1
x=A.pa(d,"h")
if(x==null)x=1
w=A.bcC(d,"t")
w=w.length===6?w:D.aow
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
if(!v)B.V(B.aB("Pattern matching error"))
v=new Float64Array(B.dq(B.a([p,u,0,0,t,s,0,0,0,0,1,0,r,q,0,1],y.n)))
o=A.cF(d,"autor")
if(o==null)o=""
n=A.cF(d,"lic")
if(n==null)n=""
m=A.cF(d,"page")
w=B.x6(m==null?"":m)
A:{if(w!=null){m=w.DI("https")
l=w}else{l=i
m=!1}if(m){m=l
break A}m=i
break A}k=A.cF(d,"d")
if(k==null)k=""
j=A.cF(d,"r")
return new A.a7c(h,x,v,o,n,m,(j==null?"":j)==="evenodd",k)},
bPj(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=null
A:{x=y.j.b(d)
w=l
v=l
u=!1
t=l
s=!1
if(x){r=J.aT(d)
q=r.gI(d)
p=q===2
if(p){w=r.h(d,0)
u=typeof w=="number"
if(u){B.c8(w)
v=r.h(d,1)
s=typeof v=="number"
t=w}}}else{q=l
p=!1}if(s){s=new A.Dp(new B.a6(B.c8(u?v:J.bL(d,1)),t),l)
break A}o=l
n=!1
t=l
m=l
s=!1
if(x)if(q===3){if(p)r=w
else{w=J.bL(d,0)
r=w
p=!0}if(typeof r=="number"){t=B.c8(p?w:J.bL(d,0))
if(u)r=v
else{v=J.bL(d,1)
r=v
u=!0}n=typeof r=="number"
if(n){m=B.c8(u?v:J.bL(d,1))
o=J.bL(d,2)
s=typeof o=="number"}}}if(s){s=new A.Dp(new B.a6(m,t),B.c8(n?o:J.bL(d,2)))
break A}s=l
break A}return s},
bOG(d){var x,w=d.toLowerCase()
A:{if("superficie"===w){x=D.od
break A}if("aguas abiertas"===w){x=D.tQ
break A}if("fondo profundo"===w){x=D.tS
break A}x=D.tR
break A}return x},
Cw(d){var x,w,v
if(typeof d!="string"||!C.e.cf(d,"#"))return null
x=B.oH(C.e.bY(d,1),16)
w=d.length
A:{if(7===w&&x!=null){v=B.bQ((x|4278190080)>>>0)
break A}if(9===w&&x!=null){v=B.bQ(((x&255)<<24|C.h.fD(x,8))>>>0)
break A}v=null
break A}return v},
bxQ:function bxQ(d){this.a=d},
bt0:function bt0(d){this.a=d},
bt3:function bt3(d,e){this.a=d
this.b=e},
bt2:function bt2(d,e){this.a=d
this.b=e},
bt1:function bt1(d,e){this.a=d
this.b=e},
a49:function a49(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aAT:function aAT(d){this.a=d},
Ip:function Ip(d,e,f){this.c=d
this.d=e
this.a=f},
Kf:function Kf(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
atp:function atp(d){this.a=d},
atq:function atq(){},
QI:function QI(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aRR:function aRR(d){this.a=d},
a48:function a48(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aAQ:function aAQ(d){this.a=d},
aAR:function aAR(d){this.a=d},
aAS:function aAS(d,e){this.a=d
this.b=e},
aoZ:function aoZ(d,e,f,g,h,i,j,k,l,m){var _=this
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
bpF:function bpF(d){this.a=d},
BZ:function BZ(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
a9u:function a9u(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
DM:function DM(d,e){this.c=d
this.a=e},
po(d,e,f){return C.b.t((d-e)/(f-e),0,1)},
JX(d){return d*d*(3-2*d)},
rW:function rW(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.d=$},
z4:function z4(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Vf:function Vf(d,e){var _=this
_.r=_.f=_.e=_.d=$
_.cM$=d
_.aX$=e
_.c=_.a=null},
b80:function b80(d){this.a=d},
b8_:function b8_(d,e){this.a=d
this.b=e},
vG:function vG(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aFx:function aFx(d){this.a=d},
a0_:function a0_(){},
UQ(d,e){return A.c3i(d,e)},
c3i(d,e){var x=0,w=B.D(y.aM),v,u=2,t=[],s,r,q,p
var $async$UQ=B.E(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:q="shaders/"+e+".frag"
u=4
x=7
return B.t(A.asf(new A.b5z(d,q),y.fd),$async$UQ)
case 7:x=8
return B.t(B.Et(q),$async$UQ)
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
case 6:case 1:return B.B(v,w)
case 2:return B.A(t.at(-1),w)}})
return B.C($async$UQ,w)},
Ms:function Ms(d,e,f,g,h,i){var _=this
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
_.W$=i
_.ac$=_.af$=0},
aAU:function aAU(d){this.a=d},
Mr:function Mr(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r){var _=this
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
UP:function UP(d,e,f,g,h,i){var _=this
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
_.cM$=h
_.aX$=i
_.c=_.a=null},
b5C:function b5C(d,e,f){this.a=d
this.b=e
this.c=f},
b5z:function b5z(d,e){this.a=d
this.b=e},
b5x:function b5x(d,e){this.a=d
this.b=e},
b5D:function b5D(){},
b5y:function b5y(d){this.a=d},
b5A:function b5A(){},
b5B:function b5B(d){this.a=d},
b5F:function b5F(d,e){this.a=d
this.b=e},
b5E:function b5E(d){this.a=d},
a_Q:function a_Q(){},
a_R:function a_R(){},
asf(d,e){return A.cax(d,e,e)},
cax(d,e,f){var x=0,w=B.D(f),v,u=2,t=[],s,r,q
var $async$asf=B.E(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:u=4
x=7
return B.t(d.$0(),$async$asf)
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
case 6:case 1:return B.B(v,w)
case 2:return B.A(t.at(-1),w)}})
return B.C($async$asf,w)},
vn:function vn(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aAK:function aAK(d,e,f){var _=this
_.a=d
_.b=4
_.c=e
_.d=f
_.e=!1},
aAM:function aAM(){},
aAN:function aAN(){},
aAO:function aAO(){},
aAL:function aAL(d,e){this.a=d
this.b=e},
Mw:function Mw(d,e,f,g){var _=this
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
_.W$=g
_.ac$=_.af$=0},
a4a:function a4a(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
aAY:function aAY(d){this.a=d},
aAV:function aAV(d,e,f){this.a=d
this.b=e
this.c=f},
aAW:function aAW(d){this.a=d},
aAX:function aAX(d){this.a=d},
bDI(d,e,f){return B.nn(e?C.a8:C.aD,d,C.d3,!1,f,!0)},
bOU(d,e,f){return B.cb(new B.a3(C.jc,new A.mW(d,new A.aeB(f,null),null),null),!e,C.QT)},
Mv:function Mv(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aBf:function aBf(d){this.a=d},
aBe:function aBe(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
aBd:function aBd(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
aBi:function aBi(d,e){this.a=d
this.b=e},
aBg:function aBg(d,e){this.a=d
this.b=e},
aBh:function aBh(d){this.a=d},
a_t:function a_t(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s){var _=this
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
a_u:function a_u(){var _=this
_.d=null
_.f=_.e=$
_.c=_.a=null},
brG:function brG(d,e){this.a=d
this.b=e},
brH:function brH(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
brI:function brI(d){this.a=d},
aeB:function aeB(d,e){this.c=d
this.a=e},
arH:function arH(){},
bBj(d,e,f,g){var x,w
if(f<=0)return
if(f>=1)return g.$0()
x=e.by(14)
$.n()
w=B.m()
w.r=new B.f(f,0,0,0,C.d).gl()
d.dB(x,w)
g.$0()
d.a.restore()},
pR:function pR(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
pb:function pb(d,e,f){var _=this
_.a=d
_.b=null
_.c=e
_.d=f
_.r=_.f=_.e=0
_.z=_.y=_.x=_.w=!1},
Mt:function Mt(d,e,f,g){var _=this
_.a=d
_.b=e
_.d=_.c=null
_.e=f
_.f=1/0
_.L$=0
_.W$=g
_.ac$=_.af$=0},
aB2:function aB2(){},
aBb:function aBb(d){this.a=d},
aB8:function aB8(d){this.a=d},
aB6:function aB6(d,e){this.a=d
this.b=e},
aB3:function aB3(){},
aB4:function aB4(d){this.a=d},
aB9:function aB9(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aB7:function aB7(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aBa:function aBa(d){this.a=d},
aB5:function aB5(){},
aB1:function aB1(d,e){this.a=d
this.b=e},
aAZ:function aAZ(d,e,f){this.a=d
this.b=e
this.c=f},
aB_:function aB_(d,e,f){this.a=d
this.b=e
this.c=f},
aB0:function aB0(d,e,f){this.a=d
this.b=e
this.c=f},
a4d:function a4d(d,e){this.b=d
this.a=e},
a4e:function a4e(d,e){this.c=d
this.a=e},
aBk:function aBk(d){this.a=d},
aBj:function aBj(){},
bgu:function bgu(d,e,f){var _=this
_.d=d
_.e=e
_.a=f
_.b=null},
bwi(d){return A.c9N(d)},
c9N(d){var x=0,w=B.D(y.H),v,u,t,s
var $async$bwi=B.E(function(e,f){if(e===1)return B.A(f,w)
for(;;)switch(x){case 0:t=B.ah(d).j("an<1>")
s=B.a4(new B.an(d,new A.bwj(),t),t.j("T.E"))
t=s.length
if(t===0){x=1
break}for(u=0;u<s.length;s.length===t||(0,B.p)(s),++u)s[u].EM(1)
x=3
return B.t(B.asc(C.rT),$async$bwi)
case 3:case 1:return B.B(v,w)}})
return B.C($async$bwi,w)},
bwj:function bwj(){},
yS(d,e){var x=B.K(d).ok.a,w=x==null?null:x.d
x=w==null?null:C.e.cf(w,"Fraunces")
return new A.o8(e,x===!0)},
o9:function o9(d,e,f){this.c=d
this.a=e
this.b=f},
o8:function o8(d,e){this.a=d
this.b=e},
Ed:function Ed(d,e,f){this.f=d
this.b=e
this.a=f},
Mu:function Mu(d,e,f){this.a=d
this.b=e
this.c=f},
aBc:function aBc(d){this.a=d},
bIB(d,e){return new A.Ef("El mapa de esta era no ha llegado.",16,d,e,null)},
c_C(d,e){var x,w,v,u,t,s,r,q=d.a,p=0+q.a,o=0+q.b,n=d.b.aR(new B.i(0,0,p,o)),m=B.b8(q)===C.D
q=B.b8(q)
x=d.gh2()
w=d.gM0()
if(e===D.dQ){v=d.a0j(e).aR(new B.i(0,0,p,o))
q=m?d.gnl().b:v.d
return new B.i(v.a+16,v.b,v.c-16,q)}u=d.gm3()
t=u.a
s=u.b
if(m)return new B.i(n.a+64,x.d,n.c-64,w.b)
if(q===C.y){q=t.a
return new B.i(q-s+28,n.b,q+s-28,t.b+s)}r=s*1.4142135623730951
return B.cY(t,Math.min(r,Math.max(0,2*(d.lL(e).b-12-t.b))),r)},
Ef:function Ef(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
P0:function P0(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aLv:function aLv(d){this.a=d},
a4g(d,e,f){return new A.a4f(d,f,e,new B.ax(d,y.ha))},
a4f:function a4f(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
tc:function tc(d,e,f){this.c=d
this.d=e
this.a=f},
a33:function a33(d,e,f){this.c=d
this.d=e
this.a=f},
aaG:function aaG(d,e){this.c=d
this.a=e},
a4h:function a4h(d,e){this.c=d
this.a=e},
RB:function RB(d,e,f,g){var _=this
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
_.W$=g
_.ac$=_.af$=0},
aak:function aak(d,e){this.b=d
this.a=e},
c3x(d,e,f,g,h){var x=new A.xt(f,B.a([],y.f))
x.ax6(d,e,f,g,h)
return x},
c3y(d,e){var x,w,v,u=d.f
if(u>0){x=0.02+0.2*e
w=1-A.po(u,x,x+0.56)
return w*w*(2.1*w-1.1)}if(d.e>0)return 1
x=0.16*e
v=A.po(d.d,x,x+0.64)
return v*v*(1.9*v-0.9)},
yT:function yT(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
UR:function UR(d){var _=this
_.d=null
_.e=d
_.c=_.a=null},
b5J:function b5J(d,e){this.a=d
this.b=e},
b5I:function b5I(d){this.a=d},
xt:function xt(d,e){var _=this
_.a=d
_.e=_.d=_.c=_.b=$
_.f=e
_.r=null},
beJ:function beJ(d,e){this.a=d
this.b=e},
beK:function beK(d,e){this.a=d
this.b=e},
beH:function beH(){},
ahJ:function ahJ(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
a_S:function a_S(){},
dh(d,e,f){return C.b.t((d-e)/(f-e),0,1)},
iw(d){return d*d*(3-2*d)},
bEj(d){return d*d*d*(d*(d*6-15)+10)},
Cz(d,e,f,g,h){return A.iw(A.dh(d,e,f))*(1-A.iw(A.dh(d,g,h)))},
c_O(d){var x=y.cH,w=y.n
w=new A.aN5(B.a([],x),B.a([],x),B.a([],w),B.a([],w))
w.awO(d)
return w},
aN7(d,e){var x=d.b,w=e.c,v=d.c,u=e.b,t=e.a,s=d.a
return new B.nD(x*w-v*u,v*t-s*w,s*u-x*t)},
Po(d,e){return d.a*e.a+d.b*e.b+d.c*e.c},
a7F(d,e){return new B.nD(d.a*e,d.b*e,d.c*e)},
bKs(d,e,f){var x=Math.sqrt(A.Po(e,e)),w=A.a7F(e,1/x),v=x*f,u=Math.sin(v),t=Math.cos(v),s=A.aN7(w,d),r=A.Po(w,d)*(1-t)
return new B.nD(d.a*t+s.a*u+w.a*r,d.b*t+s.b*u+w.b*r,d.c*t+s.c*u+w.c*r)},
abt:function abt(d,e){this.a=d
this.b=e},
vo:function vo(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aYu:function aYu(d,e,f,g,h){var _=this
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
aYv:function aYv(d,e,f){this.a=d
this.b=e
this.c=f},
aYw:function aYw(){},
aN5:function aN5(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aN6:function aN6(d){this.a=d},
fy(d,e){var x,w,v,u,t,s,r,q,p
if(d==null)return"\u2013"
x=Math.abs(d)
w=B.x(x)
v=C.b.K(C.e.v(w,"e")?x*Math.pow(10,e):B.xS(w+"e"+e))
u=C.e.f9(""+v,e+1,"0")
t=u.length-e
s=C.e.aF(u,0,t)
r=C.e.er(C.e.bY(u,t),B.bS("0+$",!0,!1),"")
if(x>=1e4)s=B.bzE(s,B.bS("\\B(?=(\\d{3})+$)",!0,!1),new A.byi(),null)
q=d<0&&v>0?"\u2212":""
p=r.length===0?"":","+r
return q+s+p},
K0(d){return d<1?A.fy(d*1e6,0)+" a\xf1os":A.fy(d,1)+" millones de a\xf1os"},
a12(d){var x
A:{if(d==null){x="Sin medida fiable"
break A}if(d>=1){x=A.fy(d,d<20?1:0)+" m"
break A}if(d>=0.01){x=d<0.1?1:0
x=A.fy(d*100,x)+" cm"
break A}if(d>=0.001){x=A.fy(d*1000,1)+" mm"
break A}x=A.fy(d*1e6,0)+" \xb5m"
break A}return x},
caR(d,e){var x,w,v,u,t,s,r,q,p,o=d.ch
if(o==null)return""
x=o.a
w=o.b
v=new A.bxD()
if(w===0)u="Vive todav\xeda."
else if(x===w){t="Sus f\xf3siles tienen unos "+B.x(v.$1(x))+"."
u=t}else{t=x<1?"Hace entre "+B.x(v.$1(x))+" y "+B.x(v.$1(w))+".":"Hace entre "+A.fy(x,1)+" y "+A.fy(w,1)+" millones de a\xf1os."
u=t}t=B.a([u],y.s)
s=d.CW
if(s!=null)t.push(s)
r=C.c.aD(t," ")
t=e.y
q=t>x
if(q)p=t-x
else p=t<w?w-t:0
A:{if(p<0.5){t=r
break A}if(p<2){t=r+" Casi la misma fecha que este mapa."
break A}if(q){t=r+" Lleg\xf3 unos "+A.fy(p,0)+" millones de a\xf1os despu\xe9s de este mapa."
break A}t=r+" Desapareci\xf3 unos "+A.fy(p,0)+" millones de a\xf1os antes de este mapa."
break A}return t},
c8I(d,e,f){var x,w,v,u,t,s=f.a
if(s==="hoy")return"Aqu\xed est\xe1 hoy."
if(s==="ultima-glaciacion")return"En el mismo sitio, con otro clima."
if(e==null)return"Ese trozo de corteza no se puede situar en esta era."
x=e.a.a
w=Math.abs(x)
v=x>0?"norte":"sur"
if(w<12)u="junto al ecuador"
else u=w>66?"cerca del polo "+v:"a "+A.fy(w,0)+"\xb0 "+v
t=e.b
A:{s="en tierra firme"
if(t==null)break A
if(t<-20){s="bajo el mar"
break A}if(t>1200){s="en plena monta\xf1a"
break A}if(t<60){s="en la costa"
break A}break A}return d+" estaba "+u+" y "+s+"."},
c8F(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=B.J(y.N,y.gv)
for(x=J.a1(d),w=y.X;x.p();){v=x.gC()
u=v.b
if(u.length===0)u=v.d
t=C.e.bo(C.c.ga6(C.e.th(u,$.bV_())))
u=$.bV9().jv(t)
s=u==null?null:u.b[1]
r=!1
if(s!=null)if(s.length>1){u=$.bV5()
u=!u.b.test(t)
r=u}u=r?s:t
q=v.f
if(q==null)q=""
q=C.e.bo(u+" "+q)
u=j.h(0,q)
if(u==null){u=B.a([],w)
j.u(0,q,u)}J.e_(u,v)}x=B.a([],y.bv)
for(w=new B.de(j,j.$ti.j("de<1,2>")).ga9(0),v=y.e;w.p();){u=w.d
s=u.a
for(u=B.b9(u.b,0,v),q=J.a1(u.a),u=u.b,p=new B.b1(q,u),o=s+", ";p.p();){n=p.c
n=n>=0?new B.j(u+n,q.gC()):B.V(B.ay())
m=n.a
l=m===0
k=l?s:""+(m+1)
l=l?s:o+(m+1)
x.push(new B.akU(l,n.b,k))}}return x},
ccu(d){return A.fy(d,0)+" \xb0C"},
c8L(d){return A.fy(d,0)+" ppm"},
c8K(d,e){var x,w,v=d.fr,u=v.a,t=u==null?null:u.a
v=v.b
x=v==null?null:v.a
if(e){v=B.a([],y.s)
if(t!=null)v.push(A.fy(t,0)+" \xb0C de media global")
if(x!=null)v.push("CO\u2082: "+(A.fy(x,0)+" ppm"))
return C.c.aD(v,". ")}if(t==null)return""
w=C.b.K(t-15)
v=w<0?"fr\xedo":"c\xe1lido"
return"Unos "+Math.abs(w)+" \xb0C m\xe1s "+v+" que hoy"},
cbc(d){return A.fy(d,0)+" %"},
cc0(d){var x
if(d>0)x="+"
else x=d<0?"\u2212":""
return x+A.fy(Math.abs(d),0)+" m"},
bst(d,e,f,g,h){var x,w,v,u,t,s,r,q=e==null,p=q?null:e.a
if(q||p==null)return null
x=e.b
w=e.c
v=e.d
u=e.e
t=g.a
s=x!=null&&w!=null&&x!==w?"Entre "+B.x(h.$1(x))+" y "+B.x(h.$1(w))+". ":""
q=h.$1(p)
r=g.b-t
return new B.all([C.b.t((p-t)/r,0.01,1),C.e.bo(s+"Hoy, "+B.x(h.$1(f))+" (la raya blanca). "+v),u,d,(f-t)/r,q])},
byi:function byi(){},
bxD:function bxD(){},
bFG(d,e,f){var x,w,v=d.y,u=e.y,t=Math.min(v,u),s=Math.max(v,u),r=s<1||s<8*t,q=r?D.a6x:D.a6t,p=q.av(A.po(f,0,0.94))
q=p===0
if(q||p===1)return(q?d:e).y
if(r)return v+(u-v)*p
x=Math.max(t,0.001)
q=new A.bA0(x)
w=q.$1(v)
return x*(Math.exp(w+(q.$1(u)-w)*p)-1)},
c3Q(d,e,f,g,h){var x=new A.XT()
x.ax9(d,e,f,g,h)
return x},
bA0:function bA0(d){this.a=d},
Mx:function Mx(d,e,f){this.c=d
this.d=e
this.a=f},
US:function US(d,e){var _=this
_.d=$
_.f=_.e=null
_.cM$=d
_.aX$=e
_.c=_.a=null},
pi:function pi(d,e,f){this.c=d
this.a=e
this.b=f},
XT:function XT(){var _=this
_.x=_.w=_.r=_.f=_.e=_.d=_.c=_.b=_.a=$},
biz:function biz(d,e){this.a=d
this.b=e},
biA:function biA(d){this.a=d},
biB:function biB(d){this.a=d},
biy:function biy(){},
bix:function bix(){},
aqi:function aqi(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
bs3:function bs3(d){this.a=d},
bs1:function bs1(d){this.a=d},
bs4:function bs4(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bs2:function bs2(){},
bs0:function bs0(d){this.a=d},
a_T:function a_T(){},
a_U:function a_U(){},
MA:function MA(d,e,f,g,h,i,j){var _=this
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
_.W$=j
_.ac$=_.af$=0},
aBn:function aBn(d){this.a=d},
aBp:function aBp(){},
aBo:function aBo(d,e){this.a=d
this.b=e},
MB:function MB(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
UV:function UV(d,e,f,g){var _=this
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
b5O:function b5O(d){this.a=d},
b6q:function b6q(d){this.a=d},
b65:function b65(){},
b66:function b66(d,e,f){this.a=d
this.b=e
this.c=f},
b67:function b67(d){this.a=d},
b62:function b62(d){this.a=d},
b6m:function b6m(d){this.a=d},
b6n:function b6n(d){this.a=d},
b6l:function b6l(){},
b6k:function b6k(d){this.a=d},
b5S:function b5S(d,e){this.a=d
this.b=e},
b64:function b64(d){this.a=d},
b68:function b68(d){this.a=d},
b69:function b69(d,e){this.a=d
this.b=e},
b6j:function b6j(d){this.a=d},
b5P:function b5P(d){this.a=d},
b63:function b63(d){this.a=d},
b5V:function b5V(d){this.a=d},
b5U:function b5U(d){this.a=d},
b5W:function b5W(d){this.a=d},
b5T:function b5T(d){this.a=d},
b61:function b61(d,e){this.a=d
this.b=e},
b6p:function b6p(d,e){this.a=d
this.b=e},
b6o:function b6o(d,e,f){this.a=d
this.b=e
this.c=f},
b6a:function b6a(d){this.a=d},
b6e:function b6e(d){this.a=d},
b6b:function b6b(d,e,f){this.a=d
this.b=e
this.c=f},
b6c:function b6c(d){this.a=d},
b6d:function b6d(d,e,f){this.a=d
this.b=e
this.c=f},
b6g:function b6g(d){this.a=d},
b6h:function b6h(d){this.a=d},
b6i:function b6i(d){this.a=d},
b6f:function b6f(d,e){this.a=d
this.b=e},
b5Q:function b5Q(d){this.a=d},
b5R:function b5R(d){this.a=d},
b6_:function b6_(d,e){this.a=d
this.b=e},
b60:function b60(d,e,f){this.a=d
this.b=e
this.c=f},
b5Y:function b5Y(d,e,f){this.a=d
this.b=e
this.c=f},
b5X:function b5X(d,e,f){this.a=d
this.b=e
this.c=f},
b5Z:function b5Z(d){this.a=d},
c8v(d){var x
if(d.a==="hoy")x="Aqu\xed y ahora"
else{x=d.y
x=x<1?d.Q:A.fy(x,0)+" millones"}return x},
c3k(b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=b3?D.aOt:D.aOu,a4=b2.a,a5=b2.b,a6=a3.a,a7=a6[7],a8=Math.min(a4/a7.a,a5/a7.b),a9=C.b.t(a8,0.5,2)
a7=B.ap(b0,C.w)
x=a7==null?null:a7.gam()
if(x==null)x=C.u
a7=b0.ak(y.D)
w=(a7==null?C.d2:a7).w
v=new A.b7A(w,b0,b1,a3).$1(x.a4(C.b.t(a6[0]*a8,12,20)))
u=a4-1.5*a6[6]*a9
t=b3||C.c.bf(b1,new A.b7v(v,u))
s=t?4:a6[6]*a9
r=t?a4-2*s:u
a7=B.a([],y.gZ)
for(q=b1.length,p=0;p<b1.length;b1.length===q||(0,B.p)(b1),++p){o=b1[p]
n="Aqu\xed y ahora"
if(t){if(!(o.a==="hoy")){n=o.y
n=n<1?o.Q:A.fy(n,0)+" millones"}}else if(!(o.a==="hoy")){n=o.y
n="Hace "+(n<1?A.fy(n*1e6,0)+" a\xf1os":A.fy(n,1)+" millones de a\xf1os")}a7.push(A.JS(n,v,r,C.u,!1))}m=x.a4(C.b.t(a6[4]*a8,14,44))
q=y.d
n=B.J(q,y.cD)
for(l=b1.length,k=m*0.6,j=a4-2*s,i=j-1,p=0;p<b1.length;b1.length===l||(0,B.p)(b1),++p){o=b1[p]
h=o.c
g=new A.b7w(w,b0,o)
f=g.$1(m)
e=m*Math.min(1,i/A.bRn(B.cw(h," ","\xa0"),f))
n.u(0,o,A.JS(h,g.$1(e>=Math.max(12,k)?e:Math.min(m,e*1.7)),j,C.u,!1))}l=new A.b7B()
d=l.$1(new B.aw(n,n.$ti.j("aw<2>")))
a0=l.$1(a7)
a1=(a6[8]+2*a6[3]+a6[1])*a9+d+a0
a2=a5-a1>=40?a5:a1+Math.max(40,a4*0.62)
return new A.b7t(a3,a9,new B.y(a4,a2),Math.min(a2-a1,a4*0.78),t,n.yD(0,new A.b7x(),q,y.c4),new B.ar(a7,new A.b7y(),y.fR).bM(0,new A.b7z()),d,a0)},
MD:function MD(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
UX:function UX(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.f=null},
b6P:function b6P(d){this.a=d},
b6H:function b6H(d){this.a=d},
b6I:function b6I(d){this.a=d},
b6J:function b6J(d){this.a=d},
b6K:function b6K(d){this.a=d},
b6G:function b6G(d){this.a=d},
b6N:function b6N(d,e,f){this.a=d
this.b=e
this.c=f},
b6O:function b6O(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b6M:function b6M(d,e){this.a=d
this.b=e},
b6L:function b6L(d,e,f){this.a=d
this.b=e
this.c=f},
b7t:function b7t(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
b7A:function b7A(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b7v:function b7v(d,e){this.a=d
this.b=e},
b7w:function b7w(d,e,f){this.a=d
this.b=e
this.c=f},
b7B:function b7B(){},
b7C:function b7C(){},
b7x:function b7x(){},
b7y:function b7y(){},
b7z:function b7z(){},
Hw:function Hw(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
b1J:function b1J(d){this.a=d},
ady:function ady(d,e,f){this.c=d
this.d=e
this.a=f},
b2r:function b2r(d){this.a=d},
a_W:function a_W(){},
Eq:function Eq(d,e){this.c=d
this.a=e},
aCv:function aCv(){},
bBB(d,e,f,g){var x=new A.aDJ(B.a([],y.cs))
x.awD(d,e,f,g)
return x},
bJ0(d,e){var x,w,v
$.n()
x=new B.ha()
e.$1(B.jl(x,null))
w=x.hn()
v=w.pK(Math.max(1,C.b.bV(d.a)),Math.max(1,C.b.bV(d.b)))
w.i()
return v},
aDJ:function aDJ(d){this.a=d
this.c=this.b=$},
aDL:function aDL(d,e,f){this.a=d
this.b=e
this.c=f},
aDK:function aDK(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aDM:function aDM(d,e){this.a=d
this.b=e},
bZO(d,e){var x=new A.aGE(e),w=x.$1(d),v=B.wq(d),u=v instanceof B.O?w.ex(x.$1(v)):w
return u.c-u.a>0&&u.d-u.b>0?u:null},
O9:function O9(d,e,f,g){var _=this
_.w=d
_.x=e
_.z=_.y=!1
_.a=f
_.L$=0
_.W$=g
_.ac$=_.af$=0},
aGD:function aGD(d){this.a=d},
aGE:function aGE(d){this.a=d},
mW:function mW(d,e,f){this.e=d
this.c=e
this.a=f},
VY:function VY(d,e,f,g){var _=this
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
bJy(d){return new A.a60(d,0,!0,null,null,B.a([],y.fP),$.aj())},
a60:function a60(d,e,f,g,h,i,j){var _=this
_.as=d
_.ax=_.at=null
_.ay=!1
_.a=e
_.b=f
_.c=g
_.d=h
_.f=i
_.L$=0
_.W$=j
_.ac$=_.af$=0},
aGG:function aGG(d){this.a=d},
aGF:function aGF(d){this.a=d},
agM:function agM(d,e,f,g,h,i,j,k){var _=this
_.W=d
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
_.W$=k
_.ac$=_.af$=0},
bif:function bif(d){this.a=d
this.b=0},
big:function big(d,e){this.a=d
this.b=e},
a9A:function a9A(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aT0:function aT0(d){this.a=d},
apZ:function apZ(d,e,f){this.b=d
this.c=e
this.a=f},
anQ:function anQ(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=-1
_.f=g
_.a=h},
a9E:function a9E(d,e,f,g,h){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.a=h},
YU:function YU(d,e,f){var _=this
_.A=d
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
bm7:function bm7(d,e){this.a=d
this.b=e},
c3g(){var x,w,v=B.J(y.F,y.U)
for(x=y.z,w=0;w<4;++w)v.u(0,D.ul[w],new B.bg(null,x))
return new A.Uv(v)},
c4H(d,e){var x,w,v,u,t=d.p2,s=B.cT(new B.an(t,new A.bsa(e),B.ah(t).j("an<1>")))
t=B.a([],y.b)
for(x=d.p3,w=x.length,v=0;v<x.length;x.length===w||(0,B.p)(x),++v){u=x[v]
if(u.cx===e)t.push(u)}return s==null&&t.length===0?null:new A.bs7(e,s,t)},
a9F:function a9F(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
Uu:function Uu(d,e){this.c=d
this.a=e},
Uv:function Uv(d){var _=this
_.d=$
_.e=d
_.r=_.f=$
_.w=!1
_.c=_.a=null},
b47:function b47(d){this.a=d},
bs7:function bs7(d,e,f){this.a=d
this.b=e
this.c=f},
bsa:function bsa(d){this.a=d},
aqm:function aqm(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bs9:function bs9(d,e){this.a=d
this.b=e},
aqk:function aqk(d,e,f){this.c=d
this.d=e
this.a=f},
ao9:function ao9(d,e,f){this.c=d
this.d=e
this.a=f},
bo5:function bo5(d,e){this.a=d
this.b=e},
bo4:function bo4(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bo6:function bo6(d,e){this.a=d
this.b=e},
ag8:function ag8(d,e,f){this.e=d
this.c=e
this.a=f},
ag9:function ag9(d,e,f,g){var _=this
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
Hs:function Hs(d,e,f,g,h){var _=this
_.e=d
_.f=e
_.r=f
_.c=g
_.a=h},
acg:function acg(d,e,f,g,h,i){var _=this
_.J=d
_.ab=e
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
aZX:function aZX(d){this.a=d},
aaf:function aaf(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aVC:function aVC(){},
aVD:function aVD(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aVB:function aVB(d,e){this.a=d
this.b=e},
ams:function ams(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
bk8:function bk8(d,e){this.a=d
this.b=e},
bk6:function bk6(d){this.a=d},
a1Z:function a1Z(d,e,f){this.c=d
this.d=e
this.a=f},
aue:function aue(d,e,f,g,h,i,j,k,l,m){var _=this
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
adz:function adz(d,e){this.c=d
this.a=e},
wQ:function wQ(d,e){this.d=d
this.a=e},
anB:function anB(d){var _=this
_.d=d
_.r=_.f=_.e=!1
_.c=_.a=null},
bmK:function bmK(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bmL:function bmL(d){this.a=d},
bmM:function bmM(d){this.a=d},
bmN:function bmN(d,e){this.a=d
this.b=e},
bmP:function bmP(){},
bmO:function bmO(d,e,f){this.a=d
this.b=e
this.c=f},
iZ:function iZ(d,e){this.a=d
this.b=e},
a2m:function a2m(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
avb:function avb(){},
ava:function ava(d,e){this.a=d
this.b=e},
avc:function avc(d){this.a=d},
avd:function avd(d){this.a=d},
ave:function ave(d,e){this.a=d
this.b=e},
WX:function WX(d,e){this.c=d
this.a=e},
Cq:function Cq(d,e){this.c=d
this.a=e},
Uw:function Uw(d,e,f){this.c=d
this.d=e
this.a=f},
aeF:function aeF(){this.d=$
this.c=this.a=null},
b4a:function b4a(d){this.a=d},
b48:function b48(d){this.a=d},
b49:function b49(d){this.a=d},
TH:function TH(d,e){this.c=d
this.a=e},
acU:function acU(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
b0j:function b0j(d){this.a=d},
ai5:function ai5(d,e,f){this.c=d
this.d=e
this.a=f},
bfN:function bfN(d,e,f){this.a=d
this.b=e
this.c=f},
aaM:function aaM(d){var _=this
_.a=null
_.L$=0
_.W$=d
_.ac$=_.af$=0},
aaO:function aaO(d,e,f,g,h,i,j,k,l,m){var _=this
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
Xf:function Xf(d,e){this.c=d
this.a=e},
Xh:function Xh(d,e,f,g){var _=this
_.d=$
_.e=d
_.f=e
_.r=f
_.x=_.w=$
_.y=g
_.c=_.a=null},
bip:function bip(d){this.a=d},
bin:function bin(d){this.a=d},
bio:function bio(d,e){this.a=d
this.b=e},
aaN:function aaN(d,e){this.c=d
this.a=e},
aij:function aij(d,e){this.c=d
this.a=e},
bPK(d,e){var x,w=d.r
w.toString
x=d.y
if(x==null)x=0
return d.xS(w*e,x*e)},
bRn(d,e){var x,w=null,v=B.dp(w,w,w,w,B.aV(w,w,w,w,w,w,w,w,w,e,d),C.af,C.W,w,C.cf,C.ai)
v.cU()
x=v.b.a.c.go0()
v.i()
return x},
JS(d,e,f,g,h){var x,w,v,u,t,s,r,q,p=null,o=B.dp(p,p,p,p,B.aV(p,p,p,p,p,p,p,p,p,e,d),C.af,C.W,p,g,C.ai)
o.cU()
x=o.b.a.c.go0()
if(x>f){e=A.bPK(e,Math.max(0,f-1)/x)
o.siD(B.aV(p,p,p,p,p,p,p,p,p,e,d))}o.jA(f)
w=o.b
v=w.c
w=w.a.c.gb2()
u=new B.y(v,w)
t=o.kT().length
if(h&&t>1){s=o.b.a.c.go0()
for(r=f;r-s>2;){q=(s+r)/2
o.jA(q)
if(o.kT().length>t)s=q
else r=q}u=new B.y(r,w)}o.i()
return new B.akq(u,e)},
fH:function fH(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
a_g:function a_g(){this.c=this.a=null},
brm:function brm(d){this.a=d},
arF:function arF(){},
cj(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v){return B.JL(d,e,f,g,h,i,j,"Comfortaa",k,l,m,n,B.aS([C.o8,new B.cP("de814fc0e38c179e2a26f9ca1d578d6347e209436b02176713d7f94448d29ad4",109976),C.i2,new B.cP("dbc6e401cec88236b5a768669a49d3dacbb8ae3efa717c031b8bbbdf38da92fa",109976),C.o9,new B.cP("6f903ca8cb6ffdcd21ac7c7673eb4d3fde5b0208ac1cfc723bc27d5a7bcd9d08",110028),C.oa,new B.cP("b26509645900650134a239738515e76809818b4492b8c8b0130af443813b168e",110116),C.ob,new B.cP("1d5e9b0471c85f9a0cb2757591b404371bff9dc3141879ff12bdaaf755313db0",110148)],y.V,y.r),o,p,q,r,s,t,u,v)},
cl(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v){return B.JL(d,e,f,g,h,i,j,"Gloock",k,l,m,n,B.aS([C.i2,new B.cP("5366303cf8d29ddead0fd6181cb2942b243079ea53e009042f7cb716ed46d916",64052)],y.V,y.r),o,p,q,r,s,t,u,v)},
cm(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v){return B.JL(d,e,f,g,h,i,j,"JosefinSans",k,l,m,n,B.aS([C.BN,new B.cP("5fbff1db6f1d613c45ffec339d81381b0394d0c0e8b53302e59eb4143a0a05fd",57624),C.tP,new B.cP("e73af8fdac35f394aa4594a4cf7a7e22762ca7d43226acedf813c6ec2e6c159a",57796),C.o8,new B.cP("ed95acdb0e728ac8eecce072833e87d9764cf805c4a5de13bbea5992ded4f980",57820),C.i2,new B.cP("4f36ad3fad5a8bd34a1c7e47c266e1f0ce23df93131c02079ac7dad9abc8e7d6",57820),C.o9,new B.cP("dbf085d3ba22a3001db858d4f06c8ca6f75a7be5c47efbbca5b237e1d0e6f15b",57860),C.oa,new B.cP("0f2e625b905d42fd6e95e622810704c82a827f423674ffec5ec9c132a12caf88",57856),C.ob,new B.cP("22b2e1768321c2385a2ce2311b935ea4dbf754492de6754ff0dcbca41640dc16",57696),C.BO,new B.cP("a5e4dc04b6e8ff4acb725bd48ea0f455a4998d6f95886b2bfafe70a5e7d66a07",61840),C.BP,new B.cP("59621fc450f597bec66f779b65932956350a9e4c04e12d5b2a86fbc613d00c84",62116),C.BQ,new B.cP("55d3bdbf386a6a04ae930854b67b5fb8b10200f53266ef68c511051848d90bbc",62076),C.BR,new B.cP("617c71c81b2b863bf7b93079496e8b99a3da62f234c7d4aba6311c44aa9f3acc",62076),C.BS,new B.cP("574743f1af3a2b81c7ec0d56dcad0f0859b0d32b77fd0c75c043a55dc4f11e7a",62228),C.BT,new B.cP("b33c79da6fbc5a673bdb1324e35868d08cc3d46ba6a13d85d148329fae65b1cc",62240),C.BU,new B.cP("e46b28542f37acb2f4b4ace85a4ee12fb4ec4956712b83d9e3148be45c6ac06b",61988)],y.V,y.r),o,p,q,r,s,t,u,v)},
cn(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v){return B.JL(d,e,f,g,h,i,j,"LibreCaslonDisplay",k,l,m,n,B.aS([C.i2,new B.cP("b6d8af94b1b021b7e66456850a9cd86b6a4879bbab0001030f984a105a9069b3",63516)],y.V,y.r),o,p,q,r,s,t,u,v)},
cp(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v){return B.JL(d,e,f,g,h,i,j,"Marcellus",k,l,m,n,B.aS([C.i2,new B.cP("36c13b60ee87cb37ef9f50b17e4b088e0f71900a0eea8463e8473fadf8911c32",42872)],y.V,y.r),o,p,q,r,s,t,u,v)},
c9v(d,e,f,g,h,i,j,k,l){return new A.MB(d,e,g,l,f.c,h,k,j,f.b,f.a,i,null)}},D
J=c[1]
B=c[0]
C=c[2]
E=c[7]
G=c[11]
F=c[10]
A=a.updateHolder(c[3],A)
D=c[9]
A.aau.prototype={
aU(d){var x=new A.alP(null,!0,null,B.aD())
x.aT()
return x}}
A.alP.prototype={
bN(){var x,w=this
w.a_3()
x=w.G$
if(x!=null)x.cj(y.eZ.a(B.N.prototype.ga8.call(w)),!0)
x=w.G$
x=x==null?null:x.dy
w.dy=x==null?C.pU:x},
dt(d,e){},
a1(d,e){var x,w=this.G$
if(w==null)x=null
else{x=w.dy
x=x==null?null:x.w}if(x===!0){w.toString
d.dU(w,e)}},
uX(d,e,f){var x=this.G$
return x!=null&&x.dy.r>0&&x.Yl(d,e,f)}}
A.ar1.prototype={
aN(d){var x
this.dZ(d)
x=this.G$
if(x!=null)x.aN(d)},
aG(){this.dJ()
var x=this.G$
if(x!=null)x.aG()}}
A.ar2.prototype={
q_(){var x,w=this
if(w.pk$)return
w.pk$=!0
x=w.y
if(x!=null)x.r.push(w)
w.OU()}}
A.ar3.prototype={}
A.N5.prototype={}
A.tl.prototype={}
A.pu.prototype={
Z(){return new A.To()}}
A.To.prototype={
b0g(d){var x
this.e=d
x=this.d
if((x==null?null:x.b)===d||d<=0||!isFinite(d))return
$.Tp.N(0,this)
A.bMD()},
ayL(){var x,w=this,v=w.d
v=v==null?null:v.b
x=w.e
if(v===x)return
v=w.a
w.P(new A.aZZ(w,A.c6U(v.c,v.d,x)))},
aP(d){var x,w=this
w.aZ(d)
x=w.a
if(d.c===x.c&&d.d===x.d)return
x=w.d
if(x!=null)x.a.i()
w.d=null},
i(){$.Tp.O(0,this)
var x=this.d
if(x!=null)x.a.i()
this.aj()},
n(d){var x,w=this.a.e
A:{if(w!=null){x=this.a36(d,w)
break A}x=B.by(new A.b__(this))
break A}return x},
a36(d,e){var x,w,v,u=null,t=this.a
t.toString
x=t.d
if(e.gag(0))w=0
else{if(t.c.fx){t=A.JE(x)
v=new B.y(t.d-t.b,t.c-t.a)}else{t=A.JE(x)
v=new B.y(t.c-t.a,t.d-t.b)}w=Math.min(e.a*0.96/v.a,e.b*0.94/v.b)}this.b0g(w*Math.min(B.R(d,C.bE,y.l).w.b,3))
return B.bo(u,u,u,new A.acI(this.d,w,u),e)}}
A.acI.prototype={
a1(d,e){var x,w,v,u,t,s,r=this.b
if(r==null)return
x=r.a
w=r.b
v=x.c
u=x.d
t=this.c
t=B.cY(e.i1(C.j),u*t/w,v*t/w)
$.n()
s=B.m()
s.Q=C.aR
d.hm(x,new B.i(0,0,v,u),t,s)},
aY(d){return!J.k(d.b,this.b)||d.c!==this.c}}
A.Kh.prototype={
Z(){return new A.Tq(B.t0(!0,"Ficha del animal",!1,C.fA),B.d6(!0,"T\xedtulo",!0,!0,null,null,!0))},
vk(){return this.f.$0()}}
A.Tq.prototype={
ap(){this.aO()
$.a9.ok$.push(new A.b_1(this))},
i(){this.e.i()
this.d.i()
this.aj()},
aya(d,e){if(!e.b.k(0,C.cV))return C.aC
if(e instanceof B.h0)this.a.vk()
return C.b2},
n(d){var x,w,v=this,u=null,t={}
t.a=t.b=t.c=t.d=null
x=v.a
x.toString
w=x.c
t.d=w
t.c=x.d
t.b=x.e
t.a=x.f
return B.z0(!1,B.am(u,u,u,B.by(new A.b_0(t,v,d.ak(y.w).f)),!0,u,u,u,!1,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,"Ficha del animal: "+w.c,u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u,u),u,!0,u,v.d,u,v.gay9(),u)}}
A.apY.prototype={
a1(d,e){var x=e.a,w=e.b,v=d.a
v.clipRect(B.b2(new B.i(0,0,0+x,0+w)),$.d4()[1],!0)
v.translate(x*0.27,w*0.38)
d.hr(x*0.8,w*0.9)
w=D.O3.by(1)
$.n()
x=B.m()
x.sae(new B.hl(C.R,0.5,C.m,null,0,this.b,D.amR,null).eF(D.O3))
d.b5(w,x)},
aY(d){return d.b!==this.b}}
A.adx.prototype={
n(d){return B.ca(new A.b2q(),null,"Cerrar la ficha",44,null,!1,this.c,22,C.an,null)}}
A.adG.prototype={
n(d){var x,w,v,u=this,t=null,s=u.f,r=s.b,q=s.a,p=0+q.a,o=0+q.b,n=r.aR(new B.i(0,0,p,o)),m=(n.c-n.a)*0.04
n=u.c
x=u.e
w=new A.aj7(n,x,s,t)
o=r.aR(new B.i(0,0,p,o))
v=new A.aoy(n,u.d,x,o.c-o.a,u.r,t)
s=y.p
return B.b8(q)===C.D?B.S(B.a([w,v],s),C.F,t,C.f,C.i,m,C.k):B.au(B.a([B.bf(w,46),B.bf(v,54)],s),C.q,C.f,C.i,m,t)}}
A.aj7.prototype={
n(d){var x,w=null,v=this.c,u=this.d.b.h(0,v.z),t=this.e,s=t.a
t=t.b.aR(new B.i(0,0,0+s.a,0+s.b))
x=t.d-t.b
t=B.b8(s)===C.D?x*0.3:Math.min(x*0.46,400)
s=u==null
t=B.a([new B.ae(w,t,s?w:new A.pu(v,u,w,w),w),C.ca],y.p)
if(!s)t.push(new A.ae4(v,u,w))
return B.S(t,C.F,w,C.f,C.i,0,C.k)}}
A.ae4.prototype={
n(d){var x,w,v,u=null,t=d.ak(y.w).f.pY(13,D.rr),s=this.d,r=s.d,q=s.e,p=this.c,o=p.as,n=p.at,m=B.a([],y.s)
if(o!=null)m.push("Es de un pariente, "+o+".")
m.push(n==null?"El color no se conoce: es una propuesta.":n)
x=C.c.aD(m," ")
if(q.length===0)return B.z("Silueta: "+r+". "+x,u,u,u,u,u,t,C.ay,u,u,u)
w=B.bRh(q)
m=y.p
v=B.a([B.z("Silueta:",u,u,u,u,u,t,u,u,u,u)],m)
if(r.length!==0)v.push(A.bLB(r,",",D.rr,r,s.f,"Ver la original en PhyloPic"))
if(w!=null)v.push(A.bLB(q,",",D.rr,"Licencia "+q,w,"Ver la licencia"))
else v.push(B.z(q+",",u,u,u,u,u,t,u,u,u,u))
v.push(B.z("coloreada por nosotros.",u,u,u,u,u,t,u,u,u,u))
return E.LS(B.S(B.a([B.cK(C.mL,v,C.ce,u,C.S,0,4),B.z(x,u,u,u,u,u,t,u,u,u,u)],m),C.r,u,C.f,C.i,0,C.k),u,C.ay)}}
A.aoy.prototype={
n(d){var x,w,v=this,u=null,t=d.ak(y.w).f,s=v.c,r=s.c,q=s.b,p=s.Q,o=C.b.t(v.f*0.039,30,50),n=t.a.ay,m=t.ot(16,n,C.ba),l=y.R,k=B.a([],l)
if(!C.e.cf(q,r))k.push(B.aV(u,u,u,u,u,u,u,u,u,D.aW9,r+" \xb7 "))
k.push(B.aV(u,u,u,u,u,u,u,u,u,D.aV8,q))
x=v.d
k.push(B.aV(u,u,u,u,u,u,u,u,u,u," \xb7 "+s.d+" \xb7 "+x.b))
w=y.p
x=B.a([B.fF(B.aV(k,u,u,u,u,u,u,u,u,m,u),u,u,u,u,u,u),C.cY,B.cX(!1,u,B.am(u,u,u,new A.fH(s.e,t.zy(o,1.08).xQ(o*-0.012),!0,!1,u),!1,u,u,u,!1,u,!1,u,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u),u,u,u,v.r,!0,u,u,u,u,u,u),C.bH,new A.W8(B.z(s.f,u,u,u,u,u,t.zs(16),u,u,u,u),u),C.eu,new A.afk(s,x,u),C.eu,new A.a1Z(s,v.e,u)],w)
if(p!=null){m=B.b5(16)
k=t.zs(16)
x.push(new A.W8(new B.bm(new B.av(F.zy,u,u,m,u,u,C.z),C.a1,new B.a3(D.a8Q,new B.ae(1/0,u,B.fF(B.aV(B.a([B.aV(u,u,u,u,u,u,u,u,u,B.iq(u,u,n,u,u,u,u,u,u,u,u,u,u,u,C.cr,u,u,!0,u,u,u,u,u,u,u,u),"Ojo. "),B.aV(u,u,u,u,u,u,u,u,u,u,p)],l),u,u,u,u,u,u,u,u,k,u),u,u,u,u,u,u),u),u),u),u))}n=s.fy
if(n.length!==0)x.push(B.au(B.a([new B.bw(C.dz,new B.be(C.R,1,1,B.z("Fuentes:",u,u,u,u,u,t.pY(13,D.fO),u,u,u,u),u),u),B.bf(new A.wR(n,D.fO,u),1)],w),C.q,C.f,C.i,6,u))
return B.S(x,C.q,u,C.f,C.i,0,C.k)}}
A.W8.prototype={
n(d){var x=B.ap(d,C.w)
x=x==null?null:x.gam()
return new B.bw(new B.a7(0,(x==null?C.u:x).a4(605),0,1/0),this.c,null)}}
A.afk.prototype={
n(d){var x,w,v=null,u=this.c,t=u.r,s=u.ay,r=u.x,q=u.y,p=C.e.aF(t,0,1).toUpperCase()+C.e.bY(t,1),o=A.caR(u,this.d),n=A.a12(u.ax),m=s==null,l=m?p:A.fy(s.a,0)+"\u2013"+A.fy(s.b,0)+" m"
if(!m)m=C.e.bo(p+". "+r)
else m=r.length===0?"La profundidad exacta no se conoce.":r
x=q.length===0?"No consta en las fuentes consultadas.":q
switch(u.cy.a){case 0:w="Mucho: hay f\xf3siles completos o estudios que coinciden."
break
case 1:w="Bastante: parte sale de parientes o de f\xf3siles incompletos."
break
case 2:w="Poco: los expertos no se ponen de acuerdo."
break
default:w=v}w=B.a([new A.uk("Tama\xf1o",u.w,n,D.ej,v),new A.uk("D\xf3nde viv\xeda",m,l,D.ej,v),new A.uk("Qu\xe9 com\xeda",x,v,D.ej,v),new A.uk("Hasta qu\xe9 punto es seguro",w,v,D.ej,v)],y.fI)
if(o.length!==0)w.push(new A.uk("Cu\xe1ndo vivi\xf3",o,v,u.go,v))
return B.by(new A.b72(w))}}
A.uk.prototype={
n(d){var x,w=this,v=null,u=d.ak(y.w).f,t=y.p,s=B.a([B.z(w.c,v,v,v,v,v,u.ot(14,D.a49,C.ba),v,v,v,v)],t),r=w.e
if(r!=null)s.push(new A.fH(r,u.a0R(27),!1,!1,v))
x=w.d
if(x.length!==0)s.push(B.z(x,v,v,v,v,v,u.zs(15),v,v,v,v))
return B.S(B.a([new B.k0(B.S(s,C.q,v,C.f,C.i,0,C.k),v),new A.wR(w.f,D.fO,v)],t),C.q,v,C.f,C.i,0,C.k)}}
A.Ki.prototype={
Z(){return new A.Tr(B.kB(0,!0,null,null))}}
A.Tr.prototype={
ap(){var x,w,v=this
v.aO()
x=v.c
x.toString
x=B.A9(x)
if(x==null)x=null
else{w=v.c
w.toString
w=x.anQ(w,"eras: animales por tama\xf1o")
x=w}v.f=x===!0
v.d.a_(v.gayc())},
aP(d){this.aZ(d)
if(d.c===this.a.c)return
$.a9.ok$.push(new A.b_6(this))},
i(){this.d.i()
this.aj()},
ayd(){var x,w=this,v=C.c.gba(w.d.f).at
v.toString
x=v>16
if(x===w.e)return
w.e=x
w.a.r.$1(x)},
afG(){if(this.c!=null&&this.d.f.length!==0)this.d.eU(0)},
ayf(d){var x,w=this,v=w.f
v===$&&B.b()
if(d===v)return
v=w.c
v.toString
v=B.A9(v)
if(v!=null){x=w.c
x.toString
v.apc(x,d,"eras: animales por tama\xf1o")}w.P(new A.b_4(w,d))
w.afG()},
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
r=u.gVU()
q=r.d
h.e=q
x=u.a
p=x.a
o=Math.max(0,(p-r.ge9()-1600)/2)
n=u.gVU().a+o
m=u.gVU().c+o
l=w.w===D.jf?"este mar helado":"el "+w.c
x=u.b.aR(new B.i(0,0,0+p,0+x.b))
x=B.am(i,i,i,new A.fH("Qui\xe9n viv\xeda en "+l,s.EM(C.b.t((x.c-x.a)*0.044,32,54)),!0,!1,i),!1,i,i,i,!1,i,!1,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i)
p=j.f
p===$&&B.b()
k=y.p
p=B.cK(C.hz,B.a([x,new A.aoa(p,j.gaye(),i)],k),C.wK,i,C.S,10,24)
h=j.f?new B.hC(new A.aaf(w,v,u,t,i),i):new A.aau(new A.b_5(h),i)
return B.am(i,i,i,B.DQ(j.d,i,D.b2y,!1,B.a([new B.oS(new B.Q(n,r.b,m,16),new B.hC(p,i),i),new B.oS(new B.Q(n,0,m,q),h,i)],k)),!0,i,i,i,!1,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,"Animales de la era",i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i)}}
A.aoa.prototype={
n(d){var x,w,v,u,t,s,r=null,q=d.ak(y.w).f,p=B.R(d,C.B,y.l).w.ax?C.t:C.ab,o=B.b5(26),n=B.a([],y.p)
for(x=this.c,w=0;w<2;++w){v={}
u=D.aoT[w]
v.a=v.b=null
t=u.a
v.b=t
s=u.b
v.a=s
n.push(new B.tP(s,new A.bo7(v,this),new A.bo8(v,this,p,q),C.eW,t===x,r,r,22,44,r))}return B.am(r,r,r,new B.bm(new B.av(C.nq,r,r,o,r,r,C.z),C.a1,new B.a3(C.hZ,B.cK(C.S,n,C.aV,r,C.S,0,0),r),r),!0,r,r,r,!1,r,!0,r,r,r,r,r,r,r,r,r,r,r,r,"Ver por",r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)}}
A.Vq.prototype={
Z(){return new A.Vr()}}
A.Vr.prototype={
ga4_(){var x=this.e
x===$&&B.b()
return x},
d4(){return this.d=null},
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
x=B.ap(d,C.w)
u=x==null?null:x.gam()
if(u==null)u=C.u
x=d.ak(y.D)
if(x==null)x=C.d2
return B.by(new A.b9B(t,this,d.ak(y.w).f,u,x.w,v))},
ayb(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n=this,m={},l=n.a,k=l.c.p3,j=l.e
if(j)x=g>1.35?1:2
else x=Math.max(1,C.b.dD(d+e,186*Math.max(1,g)+e))
w=(j?11:14)+1
v=48*Math.max(1,g)
n.r=(d-e*(x-1))/x
m.a=0
u=B.aI(y.o)
l=B.a([],y.bB)
for(t=B.b9(k,0,y.T),s=J.a1(t.a),t=t.b,r=new B.b1(s,t);r.p();){q={}
p=r.c
p=p>=0?new B.j(t+p,s.gC()):B.V(B.ay())
q.a=q.b=null
q.b=p.a
q.a=p.b
l.push(new A.b9w(q,m,n,k,x,u,e,w,f,v,j).$0())}n.e=l
l=n.f=C.c.eG(n.ga4_(),0,new A.b9x())
t=j?172:196
n.w=Math.max(t,m.a)
if(j||l===0)return
o=Math.floor((n.a.f+e)/l-e)
if(o>=m.a)n.w=Math.min(n.w,o)}}
A.adi.prototype={
n(d){var x,w,v,u=this,t={},s=d.ak(y.w).f,r=u.c,q=r.cx.a,p=s.a.CW,o=p[q<2?0:1],n=p[q<1?1:2]
p=u.f
x=p?11:14
w=p?10:12
t.a=t.b=null
v=A.bQf(s,r,u.e,p)
t.b=v.a
t.a=v.b
return B.ca(new A.b1I(t,u,o,n,x,w),null,r.c+". "+(A.a12(r.ax)+". "+r.e),44,null,!1,u.w,18,C.an,null)}}
A.ahX.prototype={
n(d){var x=this.c&&!B.R(d,C.B,y.l).w.ax?1:0
return B.hZ(new A.beT(),this.d,C.fR,C.ch,null,null,new B.aM(null,x,y.t),y.i)}}
A.aqz.prototype={
ap(){this.aO()
$.ci.cz$.a.N(0,this.gdf())},
i(){$.ci.cz$.a.O(0,this.gdf())
this.aj()}}
A.a2q.prototype={
Aa(d){return this.aQc(d)},
aQc(a8){var x=0,w=B.D(y.H),v=this,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7
var $async$Aa=B.E(function(a9,b0){if(a9===1)return B.A(b0,w)
for(;;)switch(x){case 0:a6=a8.ak(y.w).f
a7=B.k1(a8,!1).d
a7===$&&B.b()
a7=a7.gah().c.gaa()
a7.toString
u=y.B
u.a(a7)
t=a8.gaa()
t.toString
u.a(t)
u=B.c1(t.b9(a7),C.j)
t=t.gD()
s=u.a
u=u.b
r=u+t.b
q=v.e
p=a7.gD().b-q.d-r-6-8
o=u-q.b-6-8
q=v.d
n=(q.length+1)*44+12
m=p<Math.min(n,300)&&o>p
l=Math.min(n,420)
k=m?o:p
j=Math.min(l,k)
i=m?u-6-j:r+6
a7=a7.gD()
t=Math.max(s+t.a-s,200)
u=v.c
r=u==null?"":u
l=a6.a
k=B.DF(l.ch.B(0.96),C.C)
h=B.b5(18)
g=B.a([],y.gx)
for(f=B.a([""],y.s),C.c.H(f,q),q=f.length,e=y.ab,d=a6.b,l=l.ay,a0=0;a0<f.length;f.length===q||(0,B.p)(f),++a0){a1=f[a0]
a2=a1.length===0
a3=a2?"Busca tu ciudad":a1
if(a1===u)a2=l
else a2=a2?D.fO:C.o
a4=new B.L(!0,a2,null,null,null,null,14,C.ba,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,C.dl,null,null)
g.push(new B.oF(a1,44,D.a90,new B.bW(a3,null,d?B.asu().$1$textStyle(a4):a4,null,null,null,null,null,null,null,null,null),null,e))}x=2
return B.t(B.bS3(C.cg,k,new B.a7(t,320,0,j),a8,12,r,g,C.t4,null,new B.qt(s,i,a7.a-s-1,0),null,null,null,"\xbfD\xf3nde estaba tu ciudad?",C.T,new B.eK(h,D.SC),C.ah,!1,y.N),$async$Aa)
case 2:a5=b0
if(a5!=null&&a8.e!=null){a7=a5.length===0?null:a5
v.f.$1(a7)}return B.B(null,w)}})
return B.C($async$Aa,w)},
n(d){var x=this,w=null,v=d.ak(y.w).f.a0t(14,C.ba),u=x.c,t=u==null,s=t?"Busca tu ciudad":"\xbfD\xf3nde estaba tu ciudad? "+u
if(x.r)return new A.QI(s,D.a9Z,!t,!1,new A.avf(x,d),w)
return B.ca(new A.avg(u,v),w,s,44,w,!1,new A.avh(x,d),22,C.an,w)}}
A.adk.prototype={
a1(d,e){var x=new B.aa($.n().r,C.n,null,null,B.a([],y.v)),w=e.a
x.q(new B.a5(w,0))
x.q(new B.a5(w/2,e.b))
x.q(new B.bC())
w=B.m()
w.r=C.l.gl()
return d.aB(x,w)},
aY(d){return!1}}
A.a4b.prototype={
S(){return"EraKind."+this.b}}
A.pQ.prototype={
S(){return"EraLetters."+this.b}}
A.zw.prototype={
S(){return"LabelKind."+this.b}}
A.t6.prototype={
S(){return"Habitat."+this.b}}
A.yt.prototype={
S(){return"Certainty."+this.b}}
A.Ab.prototype={
S(){return"Pattern."+this.b}}
A.oT.prototype={}
A.hz.prototype={}
A.MQ.prototype={}
A.aN4.prototype={}
A.tQ.prototype={}
A.a4c.prototype={}
A.yN.prototype={}
A.fK.prototype={
gI(d){return this.ax}}
A.eV.prototype={
ga0l(){var x=this.cx
return x==null?C.c.ga6(this.CW):x},
gyn(){if(this.a!=="hoy"){var x=this.as
x=x!==540&&x!==690}else x=!1
return x}}
A.a7c.prototype={
gfK(){var x,w=this,v=w.x
if(v===$){x=new A.bif(w.w).bch().av(w.c)
x.syj(w.r?C.p5:C.n)
w.x!==$&&B.ag()
w.x=x
v=x}return v}}
A.Dp.prototype={}
A.a47.prototype={
gaiE(){var x=B.a([],y.s),w=this.c.h(0,"hoy")
w=w==null?null:new B.bc(w,B.G(w).j("bc<1>"))
if(w!=null)C.c.H(x,w)
return x},
ahI(d){var x=this.a,w=C.c.d5(x,d)
return w<1?null:x[w-1]},
aiF(d,e){var x=e.a
x=x==="hoy"||x==="ultima-glaciacion"?"hoy":""+e.as
x=this.c.h(0,x)
return x==null?null:x.h(0,d)}}
A.a46.prototype={
aog(d,e){var x,w,v,u,t,s,r=this,q=r.c
if(q!=null)q.aA()
r.b.N(0,e.as)
q=d.a
x=C.c.d5(q,e)
w=B.a([],y.Y)
for(v=[x-1,x+1],u=0;u<2;++u){t=v[u]
if(t>=0&&t<q.length)w.push(q[t].as)}q=y.dD
s=B.a4(new B.an(w,new A.aAI(r),q),q.j("T.E"))
if(s.length===0)return
r.c=B.bD(D.a7E,new A.aAJ(r,s))},
a6d(d){var x,w,v,u
this.b.N(0,d)
for(x=["r","c","t"],w=""+d,v=this.a,u=0;u<3;++u)v.eh("assets/eras/"+x[u]+C.e.f9(w,3,"0")+".webp").S8()},
i(){var x=this.c
return x==null?null:x.aA()}}
A.ap3.prototype={
aoP(d,e){var x,w,v,u,t
if(d.gag(0))return null
x=this.a
w=x.zd(d)
v=w.a
u=w.b
t=new B.c((d.c-d.a)*(1+Math.abs(x.a))/2,(d.d-d.b)*(1+Math.abs(x.b))/2).gbB()/d.gcG()
x=B.n1(v,u,0)
x.ma(t,t,1,1)
x.ek(-v,-u,0,1)
return x},
k(d,e){if(e==null)return!1
return e instanceof A.ap3&&e.a.k(0,this.a)},
gM(d){var x=this.a
return B.af(x.gmw(),x.gme(),x.gmx(),C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a)}}
A.Ee.prototype={
Z(){return new A.afc()}}
A.afc.prototype={
n(d){var x=null,w=this.a
w.toString
return B.a5E(w.c,C.R,Math.max(1,C.b.bV(w.d*B.R(d,C.bE,y.l).w.b/120))*120,x,new A.b5G(),!0,C.aR,C.kN,new A.b5H(this),!0,x,x,x)}}
A.Mq.prototype={
Z(){return new A.afb(B.J(y.N,y.b8))}}
A.afb.prototype={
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
r.r=u.gaii()
t=u.a
r.f=B.b8(t)===C.D||B.b8(t)===C.y
r.e=u.gdX()
s=d.ak(y.w).f.a
this.d.u(0,s.a,new B.IF(v,w))
return new A.z4(s,x.e,new A.b5u(r,this),null)}}
A.ag2.prototype={
n(d){var x,w,v=this,u=null,t=d.ak(y.w).f,s=v.r,r=400*s,q=B.R(d,C.B,y.l).w.ax,p=v.e,o=p?C.q:C.dC,n=p?D.Bd:D.Ba,m=v.f,l=y.p,k=B.S(B.a([new A.vm(n,52,!1,m,u),new B.bm(new B.av(D.Aj,u,u,B.b5(16),u,u,C.z),C.a1,new B.a3(D.a8C,new A.fH(v.c.c,t.nf(C.b.t(15*s,15,18),C.l,1.25,C.ba),!1,!1,u),u),u)],l),o,u,C.f,C.N,10,C.k)
o=p?C.V:C.aq
n=m?1.05:1
x=q?C.t:C.ch
m=m?1:0.62
w=q?C.t:C.cp
n=B.eI(0,B.Fi(o,B.yd(C.R,B.hZ(new A.b9e(v,r/2+36*s,r),u,C.Q,w,u,u,new B.aM(u,m,y.t),y.i),C.fR,x,n),r,r,u,u),u,0,0,0)
o=p?C.V:C.aq
m=p?20*s:0
s=p?0:20*s
return B.aL(C.I,B.a([n,new A.Tn(v.d,r*0.4,new B.be(o,u,u,new B.a3(new B.Q(m,0,s,0),B.hy(B.by(new A.b9f(k)),1.3),u),u),u)],l),C.x,C.am,u)}}
A.Tn.prototype={
n(d){return new B.dj(new A.aZY(this),this.e,this.c.gW1(),null)}}
A.wR.prototype={
n(d){var x,w,v,u,t,s,r,q,p=this.c
if(J.lL(p))return C.a4
x=A.c8F(p)
p=B.a([],y.p)
for(w=B.b9(x,0,y.dd),v=J.a1(w.a),w=w.b,u=new B.b1(v,w),t=this.d;u.p();){s=u.c
s=s>=0?new B.j(w+s,v.gC()):B.V(B.ay())
r=s.b
q=r.b
s=s.a<x.length-1?",":""
p.push(new A.RH(r.c,r.a,q.c,s,t,B.x6(q.e),null))}return new B.a3(D.a8u,B.cK(C.S,p,C.aV,null,C.S,0,4),null)}}
A.RH.prototype={
n(d){var x=this
return B.ca(new A.aVW(x,d.ak(y.w).f),null,x.d,30,null,!1,new A.aVX(x),8,C.an,x.e)}}
A.m9.prototype={
n(d){var x=null,w=d.ak(y.w).f,v=this.c,u=v.b,t=v.c,s=v.d,r=t==null||t===0?"":", hace "+A.K0(t),q=s.length===0?11:6,p=w.pY(16,D.yN),o=B.a([],y.R)
if(u!=null)o.push(B.aV(x,x,x,x,x,x,x,x,x,w.ot(16,D.yN,C.cr),u+r+". "))
o.push(B.aV(x,x,x,x,x,x,x,x,x,x,v.a))
return new B.a3(new B.Q(0,0,0,q),B.S(B.a([B.fF(B.aV(o,x,x,x,x,x,x,x,x,p,x),x,x,x,x,x,x),new A.wR(s,D.fO,x)],y.p),C.q,x,C.f,C.N,0,C.k),x)}}
A.vl.prototype={
n(d){var x,w,v=this,u=null,t=d.ak(y.w).f,s=v.f,r=s===!0
if(r)x=C.o
else x=v.e?t.a.ay:u
w=x==null?C.o:C.dO
s=s==null?C.an:C.ki
return B.ca(new A.aAP(v,x,w,t),u,v.c,44,u,r,v.r,22,s,u)}}
A.vm.prototype={
n(d){var x=this,w=null,v=x.d,u=x.e,t=u?C.o:D.Aj,s=x.f,r=B.di(s?C.l:C.j4,1)
if(u)u=C.dO
else u=s?C.K:C.l
return B.k5(new B.bm(new B.av(t,w,r,w,w,w,C.bX),C.a1,B.cx(new A.pP(x.c,u,v*0.45,w),w,w),w),v)}}
A.mQ.prototype={
S(){return"EraIcon."+this.b}}
A.pP.prototype={
n(d){var x,w=this,v=w.c.c
A:{if(v!=null){x=new B.eC(v,w.d,w.e,1.5,0,null)
break A}x=B.k5(D.Vo,w.e)
break A}return x}}
A.a49.prototype={
n(d){var x=this.c?1:0,w=B.R(d,C.B,y.l).w.ax?C.t:C.be
return B.hZ(new A.aAT(this),this.e,C.fR,w,null,null,new B.aM(0,x,y.t),y.i)}}
A.Ip.prototype={
n(d){var x=B.b5(this.c)
return B.lR(x,B.l9(this.d,x))}}
A.Kf.prototype={
n(d){var x=this,w=null,v="Todas las eras",u=x.e,t={}
t.a=null
if(u!=null){t.a=u
return B.ca(new A.atp(t),w,v,44,x.d,!1,x.c,24,C.an,w)}return B.hy(new A.Ip(23,B.ca(new A.atq(),w,v,46,x.d,!1,x.c,23,C.an,w),w),1.3)}}
A.QI.prototype={
n(d){var x=this,w=x.f?C.ki:C.an
return B.ca(new A.aRR(x),null,x.c,44,null,x.e,x.r,22,w,null)}}
A.a48.prototype={
n(d){var x=this,w=null,v=x.c,u=v.a
if(B.b8(u)===C.D||B.b8(u)===C.y)v=x.aDn(d)
else{v=v.lL(x.d)
v=B.fC(new A.Ip(28,new B.a3(D.a9H,B.au(x.aZ9(5,23,13,21),C.F,C.f,C.i,0,w),w),w),w,v)}return B.hy(B.aL(C.I,B.a([v],y.p),C.p,C.aa,w),1.3)},
aDn(d){var x=null,w=this.d===D.cq?0:1,v=B.R(d,C.B,y.l).w.ax?C.t:C.lm
return B.hZ(new A.aAQ(this),x,C.bR,v,x,x,new B.aM(x,w,y.t),y.i)},
afs(d,e,f,g,h){var x,w,v,u,t,s=B.a([],y.p)
for(x=D.awv.gf6(),x=x.ga9(x),w=this.d;x.p();){v={}
u=x.gC()
v.a=null
t=v.a=u.a
s.push(new B.e1(1,C.aW,new A.aoZ(t.c,u.b,t===w,h,d,g,e,f,new A.aAS(v,this),null),null))}return s},
aZ9(d,e,f,g){return this.afs(d,e,f,0,g)}}
A.aoZ.prototype={
n(d){var x=this
return B.ca(new A.bpF(x),null,x.c,44,null,x.e,x.z,x.f,C.hx,null)}}
A.BZ.prototype={
n(d){var x,w=this,v=null,u=w.d,t=D.a2r.B(0.72*u),s=w.c,r=B.b5(s)
u=B.di(C.l8.B(0.2*u),1)
x=B.R(d,C.B,y.l).w.ax?C.t:C.d3
return new B.bm(new B.av(t,v,u,r,v,v,C.z),C.a1,B.fL(w.f,C.x,v,v,C.Q,new B.av(C.o.B(w.e),v,v,B.b5(s),v,v,C.z),x,v,v,v,v,v,v),v)}}
A.a9u.prototype={
n(d){var x,w,v,u=null,t=this.c,s=t.gj_()
t=t.a
t=B.b8(t)===C.D||B.b8(t)===C.y?12:22
x=this.e?1:0
w=B.R(d,C.B,y.l).w.ax?C.t:C.ab
v=this.d
return B.bn(u,B.cb(B.h9(new B.bm(new B.av(u,u,u,u,u,new B.cC(C.a8,C.a7,C.m,B.a([v.B(0.92),v.B(0)],y.W),D.atg,u),C.z),C.a1,u,u),C.Q,w,u,x),!0,u),s.d+t,u,0,0,0,u)}}
A.DM.prototype={
n(d){var x,w,v=null,u=this.c,t=u.a,s=B.b8(t)===C.D,r=u.gM0(),q=s?t.b-r.b+104:200
t=t.b
x=Math.min(q,t)
w=B.a([C.C.B(0)],y.W)
if(s)w.push(C.C.B(0.88))
w.push(C.C.B(s?1:0.72))
return B.cb(new B.be(C.a7,v,v,new B.ae(1/0,x,new B.bm(new B.av(v,v,v,v,v,new B.cC(C.a8,C.a7,C.m,w,s?B.a([0,168/q,(q-t+r.d)/q],y.n):v,v),C.z),C.a1,v,v),v),v),!0,v)}}
A.rW.prototype={
gMi(){var x=this.b.a
return x},
gW1(){var x,w=this,v=w.d
if(v===$){x=B.a([w.b,w.c],y.A)
w.d!==$&&B.ag()
v=w.d=new B.d_(x)}return v},
b4A(d){var x,w,v,u,t,s,r,q,p=this.gMi()
if(p==null){x=this.c.x
x===$&&B.b()
return new B.pd(0,x)}w=p.a
v=p.d
u=p.e
t=p.f
if(t>0){s=0.34+d*0.075
r=A.po(t,s,s+0.4)
x=A.JX(r)
return new B.pd(1-C.aT.av(r),x)}if(u>0||w.a==="hoy")return new B.pd(1,0)
s=d*0.05
q=A.po(v,s,s+0.55)
return new B.pd(q*q*0.6,1-A.JX(q))}}
A.z4.prototype={
Z(){return new A.Vf(null,null)},
i0(d,e){return this.e.$2(d,e)}}
A.Vf.prototype={
gQL(){var x,w=this,v=w.d
if(v===$){x=B.cu(C.qL,null,C.ab,null,1,w)
w.d!==$&&B.ag()
w.d=x
v=x}return v},
gHT(){var x=this.e
x===$&&B.b()
return new A.rW(x,this.a.d,this.gQL())},
gB4(){var x,w,v,u,t,s=this.a.d.a
A:{if(s==null){x=null
break A}w=s.a
v=s.b
u=s.e
t=s.f
x=u>0||t>0||w.a==="hoy"?v:w
break A}return x},
ap(){var x,w=this
w.aO()
x=w.gB4()
w.e=x==null?w.a.c:x
w.f=w.gB4()!=null
w.r=w.gHT()
w.a.d.a_(w.gQK())},
aP(d){var x,w,v=this
v.aZ(d)
x=d.d
if(v.a.d!==x){w=v.gQK()
x.T(w)
v.a.d.a_(w)
v.r=v.gHT()}if(v.gB4()==null){x=v.a.c
w=v.e
w===$&&B.b()
w=x.a===w.a
x=w}else x=!0
if(x)return
v.a.toString
x=v.c
x.toString
x=B.R(x,C.B,y.l).w
if(x.ax)return v.a9L()
$.c6.t7(new A.b80(v))},
a9L(){var x=this
x.e=x.a.c
x.r=x.gHT()
x.gQL().mM(0)},
aDo(){var x,w=this,v=w.gB4(),u=v==null
if(u){x=w.e
x===$&&B.b()
x=x.a!==w.a.c.a}else x=!1
if(x)return w.P(w.ga9K())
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
w.P(new A.b8_(w,v))},
i(){var x=this
x.a.d.T(x.gQK())
x.gQL().i()
x.avB()},
n(d){var x,w=this.a
w.toString
x=this.r
x===$&&B.b()
return w.i0(d,x)}}
A.vG.prototype={
n(d){return new B.dj(new A.aFx(this),this.e,this.c.gW1(),null)}}
A.a0_.prototype={
i(){var x=this,w=x.aX$
if(w!=null)w.T(x.gdM())
x.aX$=null
x.aj()},
bK(){this.cb()
this.c5()
this.dN()}}
A.Ms.prototype={
Dy(){var x=this.b,w=null
if(x==null)x=w
else{x=x.gds().ax
if(x==null)x=w
else{x.f=4
x=4}}return x},
GK(){var x,w,v=this,u=null
if($.c6.p3$!==C.hk){x=v.b
if(x==null)x=u
else{x=x.gds().ax
x=x==null?u:x.grT()}v.y.sl(x)}else{x=v.y.a
w=v.b
if(w==null)w=u
else{w=w.gds().ax
w=w==null?u:w.grT()}if(!J.k(x,w)){x=$.c6
x.ok$.push(new A.aAU(v))
x.y7()}}},
jC(d){var x=this,w=x.b
if((w==null?null:w.gds().ax)!=null)return x.a8A(d)
x.xg()
x.a=d
x.R()
w=x.b
if(w!=null){w.ax=!0
w.iL()}},
fv(d,e){var x=this,w=C.b.t(e,1,3.4),v=new B.e4(C.b.t(d.a,-85,85),C.b.F(d.b+180,360)-180,C.b.t(w,1,24))
w=x.b
if((w==null?null:w.gds().ax)!=null)return x.a8A(v)
w=x.b
w=w==null?null:w.gwe()
if(w!==!0)return x.jC(v)
x.xg()
x.c=new B.ajZ(x.a,v)
x.d=0
x.w=-3
w=x.b
if(w!=null){w.ax=!0
w.iL()}},
yk(d){return this.fv(d,1)},
a8A(d){var x=this.b.gds().ax
if(x.y!=null)this.as=d
else x.c=d},
apg(d){var x=this,w=x.b
return(w==null?null:w.gds().ax)==null?x.jC(x.a.NP(x.Js(d))):null},
xg(){var x=this
x.c=null
x.e=C.j
x.w=x.f=0},
Js(d){var x=this.a.c
return C.b.t(x*d,1,Math.max(3.4,x))/this.a.c},
i(){var x,w=this
w.Q=!0
x=w.y
x.W$=$.aj()
x.L$=0
w.z.i()
w.bv()},
aDH(d,e,f,g,h){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=k.c
if(y.au.b(j)){x=j.a
w=j.b
v=Math.min((k.d+=d)/1.5,1)
u=v*v*(3-2*v)
if(v===1)k.c=null
t=x.a
s=x.b
r=C.b.F(w.b-s+180,360)
q=x.c
k.a=new B.e4(C.b.t(t+(w.a-t)*u,-85,85),C.b.F(s+(r-180)*u+180,360)-180,C.b.t(q+(w.c-q)*u,1,24))
k.R()}else if(!k.e.k(0,C.j)){p=Math.exp(-3.7*d)
k.a=k.a.CT(k.e.a3(0,(1-p)/3.7),g)
k.R()
t=k.e.a3(0,p)
k.e=t
if(t.gbB()<5)k.e=C.j}t=k.f
if(t!==0){o=t*Math.exp(-11*d)
n=k.f
m=Math.abs(o)<0.002?n:n-o
k.f=n-m
t=Math.exp(m)
s=k.r
k.a=k.a.NQ(k.Js(t),s,e,g)
k.R()}if(k.x)return
t=k.w+=d
if(!h||k.c!=null||t<=2.5)return
l=k.a
t=Math.min(d,0.1)
k.a=new B.e4(C.b.t(l.a,-85,85),C.b.F(l.b-t*2.2*24/f+180,360)-180,C.b.t(l.c,1,24))
k.R()}}
A.Mr.prototype={
Z(){var x=null,w=B.a([],y.eu),v=$.aj()
return new A.UP(new A.Mt(w,new B.b_(D.uu,v,y.cj),C.u,v),B.d6(!0,"EraGlobe",!0,!0,x,x,!1),C.G,B.aI(y.q),x,x)}}
A.UP.prototype={
gds(){var x,w,v,u=this,t=u.d
if(t===$){x=u.a.c.a
w=u.gAr()
v=$.aj()
u.d!==$&&B.ag()
t=u.d=new A.Mw(x,w,D.k2,v)}return t},
gwr(){var x,w=this.e
if(w===$){x=y.q
w=this.e=new A.aAK(this.a.d,B.J(x,y.J),B.J(x,y.gl))}return w},
gwt(){var x=this.as
return x===$?this.as=this.a.w:x},
gAr(){var x,w=this.gwt()
A:{if(w!=null){x=w.a
x=new B.t5(x,x.k(0,C.ap)?0.42:0.47)
break A}x=new B.t5(this.a.r,0.455)
break A}return x},
gwe(){return this.a.Q&&!this.ay&&!this.ch},
ap(){var x,w,v,u=this
u.avq()
x=u.jr(u.gaDJ())
u.w!==$&&B.aR()
u.w=x
x=u.a
x.c.b=u
x.z.a_(u.gQN())
u.r.a_(u.gacD())
x=u.gds()
x.a_(u.gaDq())
w=u.a
x.y=w.x
x.f=w.as?1:0
v=u.gwt()
if(v!=null){x.r=v.b
x.x=x.w=0}u.f.iJ(u.a.y)
u.ws()},
ws(){var x=0,w=B.D(y.H),v,u=this,t,s,r,q,p,o,n
var $async$ws=B.E(function(d,e){if(d===1)return B.A(e,w)
for(;;)switch(x){case 0:u.ch=!1
t=u.a.f
s=u.abk(t,u.gaEy())
r=u.gwr().D6(t)
if(u.a.c.z.a==null)u.IK()
x=3
return B.t(A.UQ(u.a.d,"eras"),$async$ws)
case 3:q=e
x=4
return B.t(r,$async$ws)
case 4:p=e
if(u.c==null){x=1
break}o=u.gds()
if(o.c!=null&&o.as!=null){v=p!=null&&u.a.f.a===t.a?u.qm():u.C1()
x=1
break}if(q==null||p==null){u.C1()
v=s===u.cx?u.a6z():null
x=1
break}n=u.cy
if(n!=null)n.aA()
u.ch=!1
o.c=B.yv(q.a,q.b,q)
o.iJ(p)
o.R()
u.ax=!0
u.iL()
u.aDp()
if(u.a.f.a!==t.a)u.qm()
case 1:return B.B(v,w)}})
return B.C($async$ws,w)},
IK(){var x=0,w=B.D(y.H),v,u=this,t,s
var $async$IK=B.E(function(d,e){if(d===1)return B.A(e,w)
for(;;)switch(x){case 0:x=3
return B.t(A.UQ(u.a.d,"eras_sky"),$async$IK)
case 3:s=e
if(u.c==null){x=1
break}t=u.a.c.z
if(t.a==null)t.a=s==null?null:B.yv(s.a,s.b,s)
u.V_()
case 1:return B.B(v,w)}})
return B.C($async$IK,w)},
abk(d,e){var x=this,w=x.cy
if(w!=null)w.aA()
x.cy=B.bD(C.jb,new A.b5C(x,d,e))
return++x.cx},
a6z(){var x=this,w=x.cy
if(w!=null)w.aA()
x.ch=!0
x.iL()
x.a.ax.$0()},
aaB(){var x=this,w=x.cy
if(w!=null)w.aA()
w=x.gds()
w.ay=null
w=w.ax
if(w!=null)w.e=!0
x.ax=!0
x.iL()
x.CW=!0
w=x.a
w.ay.$1(w.f)},
a6e(d){var x=$.a9
x.ok$.push(new A.b5x(this,d))
x.y7()
return x},
aDp(){return this.a6e(3)},
qm(){var x=0,w=B.D(y.H),v,u=this,t,s,r,q,p,o,n
var $async$qm=B.E(function(d,e){if(d===1)return B.A(e,w)
for(;;)switch(x){case 0:n=u.gds()
if(!(n.c!=null&&n.as!=null)){v=u.ws()
x=1
break}t=u.a.f
s=u.abk(t,u.gaNN())
u.a5e()
x=3
return B.t(u.gwr().D6(t),$async$qm)
case 3:r=e
if(u.c==null){x=1
break}q=t.a
if(u.a.f.a!==q){v=u.C1()
x=1
break}if(r==null){v=s===u.cx?u.aaB():null
x=1
break}p=u.cy
if(p!=null)p.aA()
if(u.gwe()){u.a5e()
o=n.ax
if(o!=null)q=o.b.a===q
else q=!1
if(q){n.ay=r
o.d=!0}}else if(n.as!==r){n.a1d(r,u.a.Q)
u.a35()}u.C1()
if(!u.a.Q)n.R()
u.ax=!0
u.iL()
if(!u.CW){x=1
break}u.CW=!1
u.a.ay.$1(null)
case 1:return B.B(v,w)}})
return B.C($async$qm,w)},
a5e(){var x,w,v,u,t=this,s=t.a.f,r=t.gds(),q=r.ax
if(t.gwe())x=!(r.c!=null&&r.as!=null)
else x=!0
if(x)return
x=q==null
if(!x&&q.y==null){x=s.a
if(q.b.a!==x||q.e){r.ay=null
q.b=s
q.d=!1
q.e=x===q.a.a
r=s.dx
q.c=new B.e4(C.b.t(r.a,-85,85),C.b.F(r.b+180,360)-180,C.h.t(1,1,24))}}else if(x&&r.as.a.a!==s.a){w=t.a.c
x=r.as.a
v=w.a
u=w.as
if(u==null){u=w.c
u=u==null?null:u.b}if(u==null){u=s.dx
u=new B.e4(C.b.t(u.a,-85,85),C.b.F(u.b+180,360)-180,C.h.t(1,1,24))}r.lU()
r.ax=new A.aYu(x,s,u,v,D.aNg)
w.as=null
w.xg()
t.a35()}t.ax=!0
t.iL()},
a35(){var x=this
if(x.gwt()==null)return
x.as=null
x.z=x.gds().b
x.Q=0
x.at=2.2
if(!x.gwe())x.QM()},
C1(){var x=this.gwr(),w=this.gds(),v=B.aI(y.J),u=w.Q
if(u!=null)v.N(0,u)
u=w.as
if(u!=null)v.N(0,u)
w=w.ay
if(w!=null)v.N(0,w)
return x.be_(0,v,this.a.f)},
bj(){var x,w=this
w.c0()
x=w.c
x.toString
x=B.R(x,C.B,y.l).w.ax
w.ay=x
if(x)w.QM()
w.ax=!0
w.iL()},
aP(d){var x,w,v=this
v.aZ(d)
x=v.a
w=d.c
if(x.c!==w){v.a6f(w)
x=v.a
x.c.b=v}w=d.z
if(x.z!==w){x=v.gQN()
w.T(x)
v.a.z.a_(x)}x=v.a.y
if(x!==d.y)v.f.iJ(x)
if(v.a.f.a!==d.f.a)v.qm()
if(v.a.as&&!d.as)v.f.beg()
x=v.gds()
w=v.a
x.y=w.x
if(!w.r.k(0,d.r)){v.z=x.b
v.Q=0
if(x.w===1)v.at=0.9}if(v.ay||!w.Q)v.QM()
v.ax=!0
v.iL()},
i(){var x=this,w=x.cy
if(w!=null)w.aA()
x.a6f(x.a.c)
x.a.z.T(x.gQN())
w=x.w
w===$&&B.b()
w.i()
w=x.r
w.T(x.gacD())
w.i()
x.f.i()
x.gds().i()
x.gwr().i()
x.avp()},
d4(){this.f.d4()
this.ax=!0
this.iL()},
a6f(d){if(d.b!==this)return
d.b=null
d.x=!1
d.xg()
d.GK()},
QM(){var x,w,v,u=this,t=u.a,s=t.as?1:0,r=t.Q?u.gds().ax!=null:u.gds().ghF(),q=u.gwt()==null&&u.gds().w<1
if(u.Q===1&&!q&&u.gds().f===s&&!r)return
u.Q=1
t=u.gds()
t.b=u.gAr()
t.f=s
if(q)t.w=1
if(r){x=u.a.c
w=t.ax
v=w!=null
if(v){x.a=w.c
x.R()}t.lU()
t.a=x.a
if(v)u.a9Q()
x.GK()}u.V_()
t.R()},
afA(d){var x,w,v,u,t,s,r=this,q=r.a.c.z,p=r.gds(),o=p.ax
if(r.y.gag(0))return
x=q.w
if(x<1)q.w=Math.min(x+d/1.25,1)
x=o==null
w=!x
if(w){v=o.gkj()
v=v>(o.gb4()===D.a3?0.12:0.4)&&!r.fy}else v=!1
if(v){v=r.fy=!0
u=q.w=0
q.y=o.gb4()!==D.a3?o.b.w===D.jf:v
v=B.a([],y.n)
for(t=o.b.ax,s=t.length;u<t.length;t.length===s||(0,B.p)(t),++u)v.push(0.35+0.65*t[u])
q.x=v}if(!w||o.y==null)r.fy=!1
q.b=p.a
w=p.b
v=r.y
q.c=new B.uu(w.a.aR(new B.i(0,0,0+v.a,0+v.b)).gan(),p.pE(v))
q.d=p.c!=null&&p.as!=null&&p.f===0?0.97:0
q.e=p.ga1u()
q.f=p.d
p=x?null:o.Q
q.r=-(p==null?0:p)*3.141592653589793/180
q.R()},
V_(){return this.afA(0)},
iL(){var x,w,v,u,t=this
if(t.a.Q)if(!t.ch){x=!0
if(!t.ax){w=!0
if(!(t.Q<1)){v=t.gds()
u=v.f
if(u===(t.a.as?1:0))if(!(v.c!=null&&v.as!=null&&v.ghF()))if(!(t.gwt()==null&&v.w<1)){v=t.a
if(!(v.c.z.w<1))if(!(!v.as&&t.f.ghF())){w=t.a.c
w=w.c!=null||!w.e.k(0,C.j)||w.f!==0}}}if(!w){w=t.gds()
w=w.c!=null&&w.as!=null&&!t.ay}else w=x}else w=x
x=w}else x=!1
else x=!1
w=t.w
w===$&&B.b()
if(x===(w.a!=null))return
if(x){t.x=null
w.h4()}else w.cs()},
aDL(){this.ax=!0
this.iL()},
aDK(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=m.x
if(l==null)l=d
x=(d.a-l.a)/1e6
m.x=d
m.ax=!1
l=m.Q
if(l<1){m.Q=Math.min(l+x/m.at,1)
l=m.gds()
w=m.z
if(w===$)w=m.z=m.gAr()
l.b=B.bIY(w,m.gAr(),C.bR.av(m.Q))}v=m.a.as?1:0
l=m.gds()
u=l.f
l.f=u+C.b.t(v-u,-x/0.4,x/0.4)
if(m.gwt()==null&&l.w<1)l.w=Math.min(l.w+x/2.2,1)
t=m.a.c
if(l.ax==null&&!m.y.gag(0)){u=l.b
s=m.y
u=u.a.aR(new B.i(0,0,0+s.a,0+s.b)).gan()
s=l.pE(s)
r=l.c!=null&&l.as!=null&&!m.ay
q=l.as
q=q==null?null:q.a.z
t.aDH(x,u,q==null?24:q,s,r)}l.a=t.a
if(l.c!=null&&l.as!=null){if(!m.ay)l.d=l.d+Math.min(x,0.1)
u=l.ax
s=u==null
r=Math.min(x,0.1)
u=s?null:u.b.a
l.arv(r,u!==m.a.f.a)
if(!s){t.a=l.a
t.R()
if(l.ax==null)m.a9Q()
t.GK()}m.C1()
if(x<=0.034||l.d<3)m.db=Math.max(0,m.db-1)
else if(++m.db>40&&l.e>0.5){l.e=Math.max(l.e*0.75,0.5)
m.db=0}if(!m.a.as&&!m.y.gag(0)){u=l.a
s=l.b
r=m.y
s=s.a.aR(new B.i(0,0,0+r.a,0+r.b)).gan()
r=l.pE(r)
q=m.y
p=m.a
o=p.z.a
if(o==null)o=C.ib
p=p.f
n=l.as
n=n==null?null:n.a.a
if(n===p.a){p=l.ax
if(p!=null)p=p.y!=null&&p.gkj()>0.45
else p=!0}else p=!1
m.f.bbJ(x,u,s,o,r,p,q)}l.R()}m.afA(x)
m.iL()},
a9Q(){var x,w,v,u,t=this,s=t.a.c
s.w=-1.5
if(t.gds().as.a.a!==t.a.f.a&&!t.CW)t.qm()
else{x=s.as
if(x instanceof B.e4){w=x.a
v=x.b
u=x.c
s.as=null
s.fv(new B.a6(w,v),u)}}},
aUc(){return this.P(new A.b5D())},
aDr(){var x,w=this,v=w.gds().as
v=v==null?null:v.a.a
x=w.fx
if(v!=(x==null?null:x.a))w.P(new A.b5y(w))},
GJ(d){var x=this.a.c
if(d)x.xg()
if(x.x===d)return
x.x=d
x.w=0
this.P(new A.b5A())},
aDw(d){var x=this.dy
if(x.a===0)this.fr=!1
x.N(0,d.gbz())
this.GJ(!0)},
aDy(d){var x=this.dy
x.O(0,d.gbz())
if(x.a===0)this.GJ(!1)},
aDE(d){this.GJ(!0)
this.dx=1
if(d.c>1)this.fr=!0},
aDG(d){var x,w,v,u,t,s=this,r=s.gds()
if(r.ax!=null)return
if(d.w>1)s.fr=!0
x=Math.max(d.d,0.01)
w=s.a.c
v=w.a
r.a=v
w.a=v.CT(d.a,r.pE(s.y))
w.R()
v=s.dx
u=r.b
t=s.y
u=u.a.aR(new B.i(0,0,0+t.a,0+t.b)).gan()
t=r.pE(t)
w.a=w.a.NQ(w.Js(x/v),d.c,u,t)
w.R()
s.dx=x
s.ax=!0
s.iL()},
aDC(d){var x,w,v=this
if(d.c>0)return
if(v.dy.a===0)v.GJ(!1)
x=v.fr
v.fr=!1
w=d.a.a.e3(0,2)
if(x||!v.gwe()||v.gds().ax!=null)return
if(w.gbB()<5)return
v.a.c.e=w
v.ax=!0
v.iL()},
aDA(d){var x,w,v,u,t,s,r,q,p=this
A:{x=y.ej.b(d)
if(x){w=Math.exp(-d.gkt().b*0.0015)
break A}if(y.eH.b(d)){w=d.gdX()
break A}w=null
break A}if(w==null||p.gds().ax!=null)return
v=p.a.c
u=v.f
v.xg()
if(!p.gwe()||!x){x=d.gcA()
t=p.gds()
s=t.b
r=p.y
s=s.a.aR(new B.i(0,0,0+r.a,0+r.b)).gan()
r=t.pE(r)
v.a=v.a.NQ(v.Js(w),x,s,r)
v.R()}else{q=v.a.c
v.f=C.b.t(u+Math.log(w),-Math.log(q),Math.log(Math.max(3.4/q,1)))
v.r=d.gcA()}p.ax=!0
p.iL()},
aDu(d,e){var x,w,v,u,t,s=$.ee.c2$
s===$&&B.b()
x=!0
if(!(e instanceof B.hP)){s=s.a
w=B.G(s).j("aw<2>")
if(!(new B.aw(s,w).v(0,C.dW)||new B.aw(s,w).v(0,C.ek)))if(!(new B.aw(s,w).v(0,C.dY)||new B.aw(s,w).v(0,C.en)))s=new B.aw(s,w).v(0,C.dX)||new B.aw(s,w).v(0,C.em)||this.gds().ax!=null
else s=x
else s=x}else s=x
if(s)return C.aC
v=this.a.c
u=new A.b5B(v)
A:{t=e.b
if(C.bt.k(0,t)){u.$2(0,9)
break A}if(C.bs.k(0,t)){u.$2(0,-9)
break A}if(C.c3.k(0,t)){u.$2(9,0)
break A}if(C.c2.k(0,t)){u.$2(-9,0)
break A}if(C.oQ.k(0,t)||C.uJ.k(0,t)||C.oS.k(0,t)){v.apg(1.2)
break A}if(C.oR.k(0,t)||C.oT.k(0,t)){v.apg(0.8333333333333334)
break A}return C.aC}return C.b2},
n(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l=n.a
l.toString
x=l.f
w=l.as
v=l.y
u=A.yS(d,x)
t=n.fx
if(t==null)t=x
l=B.a([],y.s)
for(s=v.length,r=t.a===x.a,q=0;q<v.length;v.length===s||(0,B.p)(v),++q){p=v[q]
if(r)o=p.c!=null||p.d
else o=!1
if(o)l.push(p.a)}l=C.c.aD(l,", ")
return B.cb(new B.hc(w,new B.cB(w,B.am(m,m,m,B.cX(!1,m,B.by(new A.b5F(n,u)),m,m,m,n.r,!0,m,m,m,n.gaDt(),m,m),!0,m,m,m,!1,m,!0,m,m,m,m,m,m,m,m,m,m,m,m,"Globo: "+t.b+". Las flechas lo giran.",m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,l),m),m),w,m)},
aDs(d,e,f){var x,w,v=this,u=B.K(f).ok.z
u=u==null?null:u.d
x=B.ap(f,C.w)
x=x==null?null:x.gam()
if(x==null)x=C.u
w=v.f.b5p(e,u,x,C.b.t(d.a*0.38,120,320))
if(!d.k(0,v.y)){v.y=d
v.Q=1
v.gds().b=v.gAr()
v.V_()
u=v.gwr()
u.b=B.b8(d)===C.D||B.b8(d)===C.y?3:4}else if(!w)return
v.ax=!0
v.iL()},
aDI(d,e){var x,w=this,v=null,u=w.a.c.x?G.PY:C.kh,t=w.gaDx(),s=w.gds(),r=y.p
s=B.a([new B.cv(B.bo(v,v,v,new A.a4a(w.a.e,s,B.R(d,C.bE,y.l).w.b,s),C.G),v)],r)
if(!w.a.as){x=w.f
C.c.H(s,B.a([new B.cv(B.bo(v,v,v,new A.a4d(x,x),C.G),v),new A.a4e(x,v)],r))}if(w.r.giw()&&B.Oc(d))s.push(B.cb(new B.bm(new B.av(v,v,B.di(e.a.ay,2),v,v,v,C.z),C.a1,v,v),!0,v))
return B.eZ(B.iK(C.bq,B.fq(C.a2,B.aL(C.I,s,C.p,C.am,v),C.aB,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,v,w.gaDB(),w.gaDD(),w.gaDF(),v,v,v,v,v,v,v,new A.b5E(w),v,v,v),t,w.gaDv(),v,v,v,w.gaDz(),t),u,v,v,v,v)}}
A.a_Q.prototype={
i(){var x=this,w=x.aX$
if(w!=null)w.T(x.gdM())
x.aX$=null
x.aj()},
bK(){this.cb()
this.c5()
this.dN()}}
A.a_R.prototype={
ap(){this.aO()
$.ci.cz$.a.N(0,this.gdf())},
i(){$.ci.cz$.a.O(0,this.gdf())
this.avo()}}
A.vn.prototype={
i(){var x,w=this,v=B.a([w.b,w.c,w.d],y.L),u=w.e
if(u!=null)v.push(u)
u=v.length
x=0
for(;x<v.length;v.length===u||(0,B.p)(v),++x)v[x].i()}}
A.aAK.prototype={
D6(d){return this.b5Z(d)},
b5Z(d){var x=0,w=B.D(y.m),v,u=this,t,s,r,q,p
var $async$D6=B.E(function(e,f){if(e===1)return B.A(f,w)
for(;;)switch(x){case 0:r=u.c
q=d.as
p=r.O(0,q)
if(p!=null){r.u(0,q,p)
v=p
x=1
break}r=u.d
t=r.h(0,q)
if(t==null){t=u.wu(d)
r.u(0,q,t)}x=3
return B.t(t,$async$D6)
case 3:s=f
if(r.h(0,q)===t)u.akC(d)
v=s
x=1
break
case 1:return B.B(v,w)}})
return B.C($async$D6,w)},
akC(d){var x=this.d.O(0,d.as)
return x==null?null:B.aCW(x,y.m)},
wu(d){return this.aMY(d)},
aMY(a6){var x=0,w=B.D(y.m),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
var $async$wu=B.E(function(a7,a8){if(a7===1){t.push(a8)
x=u}for(;;)switch(x){case 0:h=a6.as
g=C.e.f9(""+h,3,"0")
f=y.eT
e=h===0?s.a90("luces").cK(new A.aAM(),new A.aAN(),f):B.dF(null,f)
d=null
u=4
r=B.a([],y.c7)
for(f=["r","c","t"],p=0;p<3;++p){q=f[p]
J.e_(r,s.a90(B.x(q)+B.x(g)))}x=7
return B.t(B.e2(r,new A.aAO(),!1,y.I),$async$wu)
case 7:d=a8
u=2
x=6
break
case 4:u=3
a0=t.pop()
x=8
return B.t(e,$async$wu)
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
r=J.aT(n)
f=r.gI(n)===3
m=null
l=null
if(f){k=r.h(n,0)
m=r.h(n,1)
l=r.h(n,2)}else k=null
if(!f)throw B.u(B.aB("Pattern matching error"))
a1=A
a2=a6
a3=k
a4=m
a5=l
x=9
return B.t(e,$async$wu)
case 9:j=new a1.vn(a2,a3,a4,a5,a8)
r=s.c
i=r.h(0,h)
if(s.e||i!=null){j.i()
v=i
x=1
break}r.u(0,h,j)
v=j
x=1
break
case 1:return B.B(v,w)
case 2:return B.A(t.at(-1),w)}})
return B.C($async$wu,w)},
a90(d){return A.asf(new A.aAL(this,d),y.I)},
be_(d,e,f){var x,w,v,u,t,s,r,q=this.c
if(q.a<=this.b)return
x=B.a4(new B.de(q,B.G(q).j("de<1,2>")),y.bz)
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
x.a7(0)}}
A.Mw.prototype={
ghF(){var x=this,w=!0
if(!(x.at<1||x.ax!=null))if(!x.ga78()){w=x.z
w=w!==(x.y?1:0)}return w},
ga78(){return this.x<1&&this.w>0},
ga2v(){var x=this.Q
if(x==null){x=this.as
x.toString}return x},
ga3l(){var x=this.ay
if(x==null){x=this.as
x.toString}return x},
pE(d){var x=this.b.jJ(d,this.a.c),w=this.ax
w=w==null?null:w.gdX()
return x*(w==null?1:w)},
ga1u(){var x,w,v,u,t=this
if(t.w>=1)return D.k2
x=A.aN7(t.r,D.k2)
w=Math.sqrt(A.Po(x,x))
v=Math.atan2(w,A.Po(t.r,D.k2))
if(w<0.001)return D.k2
u=C.bR.av(t.w)
return A.bKs(t.r,A.a7F(x,v/w),u)},
a1d(d,e){var x,w=this
w.ay=w.ax=null
x=w.as
if(d===x||x==null||!e){w.as=d
w.lU()}else{w.Q=x
w.as=d
w.at=0}},
iJ(d){return this.a1d(d,!1)},
lU(){var x,w=this
if(w.ax!=null){x=w.ay
w.as=x==null?w.as:x}w.Q=w.ay=w.ax=null
x=w.at=1
w.z=w.y?x:0},
arv(d,e){var x,w,v=this,u=v.z,t=v.y,s=t?1:0
u+=(s-u)*Math.min(1,d*6)
v.z=u
if(Math.abs(u-(t?1:0))<0.003)v.z=t?1:0
u=v.at
if(u<1){u=Math.min(u+d/0.35,1)
v.at=u
if(u===1){v.Q=null
v.x=1}}x=v.ax
if(x==null){if(v.ga78())v.x=Math.min(v.x+d/1.2,1)
return}if(e&&x.y!=null)x.f=Math.max(x.f,3)
u=x.y==null
w=x.d8(d)
v.a=x.x
t=x.y!=null
if(t&&u){v.Q=v.as
v.as=v.ay
v.ay=null}if(!w)return
if(t)v.x=1
v.Q=v.ay=v.ax=null},
i(){var x=this.c
if(x!=null)x.i()
this.bv()}}
A.a4a.prototype={
a1(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this
if(e.gag(0))return
x=k.c
if(x.c!=null&&x.as!=null)k.aDM(d,e)
if(x.c!=null&&x.as!=null&&x.ax==null&&k.b.length!==0){w=x.b.a.aR(new B.i(0,0,0+e.a,0+e.b)).gan()
v=x.pE(e)
$.n()
u=B.m()
u.r=C.hQ.gl()
for(t=k.b,s=t.length,r=w.a,q=w.b,p=d.a,o=0;o<t.length;t.length===s||(0,B.p)(t),++o){n=t[o]
m=x.a.fG(n)
if(m.c>0){l=u.Y()
p.drawCircle(r+m.a*v,q+-m.b*v,2.4,l)
l.delete()}}}x=x.f
if(x>0){$.n()
t=B.m()
t.r=B.rK(0,0,0,0.55*x).gl()
d.b5(new B.i(0,0,0+e.a,0+e.b),t)}},
aDM(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this.c,j=k.c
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
t=e.a3(0,s)
p=new B.i(0,0,0+t.a,0+t.b).by(u)
u=0+e.a
t=0+e.b
o=B.cI(k.b.a.aR(new B.i(0,0,u,t)).gan().a3(0,s),k.pE(e)*s*1.42).by(1).ex(p)
n=new B.i(Math.floor(o.a),Math.floor(o.b),Math.ceil(o.c),Math.ceil(o.d))
if(n.gag(0))return
this.aEE(j,e,s,w)
k=d.a
J.ai(k.save())
k.clipRect(B.b2(new B.i(0,0,u,t)),$.d4()[1],!0)
d.a4(1/x)
if(q)B.CQ(d,n,j)
else{m=x/s
l=B.aFh(B.qf(m,m,1).a,C.ef)
x=$.n()
u=B.m()
u.skf(r===0?l:x.Kb(B.q4(r,r,null),l))
d.dB(n,u)
B.CQ(d,n,j)
k.restore()}k.restore()},
aEE(d,e,f,g){var x,w,v,u,t,s=this.c,r=s.ga2v(),q=s.ga3l()
for(s=B.b9(this.ba1(e,f,g),0,y.i),x=J.a1(s.a),s=s.b,w=new B.b1(x,s),v=d.d;w.p();){u=w.c
u=u>=0?new B.j(s+u,x.gC()):B.V(B.ay())
t=v.toTypedArray()
t.$flags&2&&B.W(t)
t[u.a]=u.b}s=q.d
x=r.e
if(x==null)x=q.e
if(x==null)x=s
x=B.b9(B.a([r.b,r.c,r.d,q.b,q.c,s,x],y.L),0,y.I)
s=J.a1(x.a)
x=x.b
w=new B.b1(s,x)
while(w.p()){v=w.c
v=v>=0?new B.j(x+v,s.gC()):B.V(B.ay())
d.Fr(v.a,v.b,C.ef)}},
ba1(a6,a7,a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5={}
a5.a=a5.b=null
x=this.c
w=a5.b=x.a
v=x.b
a5.a=x.ax
u=x.ga1u()
t=x.ga2v()
s=x.ga3l()
r=v.a.aR(new B.i(0,0,0+a6.a,0+a6.b)).gan()
q=x.pE(a6)
p=w.a*3.141592653589793/180
o=w.b*3.141592653589793/180
n=new A.aAY(this)
m=new A.aAV(a5,s,t)
l=x.w
k=1-C.dP.av(l)
l=C.dP.av(Math.min(l*3.6,1))
j=new A.aAW(a5)
i=new A.aAX(this)
h=y.n
g=B.a([r.a*a7,r.b*a7,q*a7,q*a8,Math.sin(p),Math.cos(p),Math.sin(o),Math.cos(o)],h)
C.c.H(g,B.a([u.a,u.b,u.c],h))
for(f=0;f<3;++f){e=D.an7[f]
g.push(e+(D.ar1[f]-e)*k)}g.push(C.b.F(x.d,1000))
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
if(l==null)C.c.H(g,$.bSJ())
else{a0=l.gb4()===D.a3
a1=a0?0:Math.abs(l.Q)*3.141592653589793/180/55
a2=x.e<0.75?3:7
e=a0?2:1
if(a0)d=l.glz()
else{d=l.r
d=A.iw(A.dh(d,0,l.gb4()===D.a3?0.6:0.45))
a3=l.r
d=0.5*d*A.dh(a3,0,l.gb4()===D.a3?0.6:0.45)*(1-A.iw(A.dh(l.gkj(),0,0.62)))}e=B.a4(B.a([e,d],h),y.i)
d=l.grT().grZ()
C.c.H(e,B.a([d,A.iw(l.gb4()===D.a3?A.dh(l.glz(),0.1,0.95):A.dh(l.glz(),0.2,0.8))],h))
C.c.H(e,l.gb4o())
C.c.H(e,B.a([a1,C.b.t(Math.ceil(a1/0.012),1,a2)],h))
C.c.H(e,l.b.w===D.jf?D.asp:D.apw)
C.c.H(e,l.gb7W())
C.c.H(e,l.gb4()===D.a3?B.a([-0.3+1.75*A.iw(A.dh(l.glz(),0,0.8)),A.Cz(l.glz(),0.05,0.25,0.8,1)],h):D.al3)
a4=l.at
C.c.H(e,(a4===$?l.at=A.c_O(l.a.as*31+l.b.as):a4).b8J(l))
C.c.H(g,e)}return g},
aY(d){return d.b!==this.b||d.c!==this.c||d.d!==this.d}}
A.Mv.prototype={
n(d){var x=this.c
return new A.z4(x.d,x.b.y,this.gazj(),null)},
azk(a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=null,a4={}
a4.a=a4.b=a4.c=a4.d=null
x=a2.d
w=a4.d=x.gM0()
v=x.a
u=B.b8(v)===C.D||B.b8(v)===C.y
a4.c=u
t=B.b8(v)===C.D
a4.b=t
s=B.b8(v)===C.y
a4.a=s
r=x.gdX()
q=x.gj_()
p=x.gm3().a
v=w.c
o=w.a
n=v-o
m=w.d
l=Math.max(n,x.b8Q(m-44)-o)
k=u||a2.aSf(a5)>l
j=w.b
i=m-j
h=i*0.72
g=u?n:C.b.t(x.YO(m-h,10)-o,n,360)
m=u?14:C.b.t(16*r,15,18)
f=u?25:C.b.t(29*r,21,32)
if(s)e=15
else e=t?17:19
d=u?16:C.b.t(18*r,16,20)
a0=2*p.a-v
a4.e=a4.f=null
a1=a2.azN(a6,k)
a4.f=a1.b
a4.e=a1.a
v=new A.aBf(a4)
m=B.by(new A.aBe(a4,a2,a6,new B.al4([d,f,e,m]),h,g,k))
f=u?n:l
e=y.p
m=B.a([B.bf(new B.ae(g,a3,m,a3),1)],e)
if(!a4.c)m.push(v.$1(l))
o=B.a([B.bn(a3,B.S(m,C.q,a3,C.f,C.i,12,C.k),i,a3,o,a3,j,f)],e)
if(a4.a){a4=Math.max(0,q.c-a0)
v=v.$1(l)
o.push(B.bn(a3,B.S(B.a([v,A.bDI(a2.c.ga_J()?A.bOU(a2.f,!1,C.oE):C.a4,!1,a3)],e),C.q,a3,C.f,C.i,0,C.k),a3,a3,a0,a3,p.b-22,a4))}o.push(new A.Mx(a2.c.b,x,a3))
return B.aL(C.I,o,C.p,C.aa,a3)},
aSf(d){var x,w,v,u,t=d.ak(y.D)
if(t==null)t=C.d2
x=t.w.bl(d.ak(y.w).f.a0t(14,C.ba))
t=B.ap(d,C.w)
w=t==null?null:t.gam()
t=new A.aBi(x,w==null?C.u:w)
v=B.a(["Busca tu ciudad"],y.s)
C.c.H(v,this.c.a.gaiE())
u=new B.ar(v,t,y.dh).bM(0,C.bi)
return t.$1("Ver el calor")+u+136+8},
azN(d,e){var x,w,v=this,u=null,t="Ver el calor",s=new A.aBg(v,d)
if(!d.a.gyn())x=u
else{x=v.c
w=x.gbdL()
x=x.y
x=s.$2(2,e?new A.QI(t,D.Bc,x,!0,w,u):new A.vl(t,D.Bc,!1,x,w,u))}w=v.c
return new B.ajN(s.$2(3,new A.a2q(w.w,w.a.gaiE(),v.d.b,new A.aBh(v),e,u)),x)}}
A.a_t.prototype={
Z(){return new A.a_u()}}
A.a_u.prototype={
d4(){return this.d=null},
ahn(d){return d.O7(this.a.r.a[3],1.3,C.ba).f3(C.l,this.a.w)},
aND(d,e,f){var x,w,v,u,t,s,r,q,p=this,o={}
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
o.d=t.gyn()
s=p.c.ak(y.D)
r=new A.brH(o,p,new A.brG((s==null?C.d2:s).w,e),d,f)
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
p=w.ga_J()
o=v.a
n=b0.ak(y.w).f
m=B.ap(b0,C.w)
l=m==null?a8:m.gam()
if(l==null)l=C.u
k=A.c8K(o,x.e===C.X)
m=a7.a
j=s==null
i=new B.XQ([o,k,n.b,x.x,m.y,l,m.r,j])
if(!i.k(0,a7.d)){a7.d=i
a7.aND(n,l,k)}m=new A.brI(a9)
h=o.a==="hoy"?"Aqu\xed y ahora":"Hace "+A.K0(o.y)
h=m.$1(new A.fH(h,a7.ahn(n),!0,!1,a8))
g=r==null
if(!g)f=new A.mW(a9.b,r,D.QS)
else if(q!=null){e=A.c8I(q,a7.a.c.a.aiF(q,o),o)
d=a7.a
a0=d.at||C.e.cf(e,q)?e:q+": "+e[0].toLowerCase()+C.e.bY(e,1)
f=B.am(a8,a8,a8,m.$1(new A.fH(a0,n.zy(d.r.a[0],1.32).f3(C.l,a7.a.w),!0,!1,a8)),!0,a8,a8,a8,!1,a8,!1,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,D.b0i,a8,a8,!0,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8)}else{d=a7.e
d===$&&B.b()
f=m.$2$key(new A.fH(o.e,n.a0S(d,1.2,C.U).f3(C.l,a7.a.w),!0,!1,a8),D.b0B)}d=u?C.r:C.q
a0=j?6:0
a1=y.p
a2=B.a([],a1)
if(t!=null)a2.push(t)
a3=u?C.R:C.V
a2.push(B.bf(new B.be(a3,a8,a8,new A.vG(v,0,h,a8),a8),1))
if(!j)a2.push(s)
j=B.a([new B.a3(new B.Q(0,0,0,a0),B.au(a2,C.r,C.f,C.i,8,a8),a8),new A.vG(v,1,A.bDI(f,u,a8),a8)],a1)
a4=o.db
if(a4!=null){h=g
a5=a4}else{a5=a8
h=!1}if(h)j.push(new A.vG(v,2,new B.a3(C.jc,m.$1(new A.fH(a5,n.zt(14,1.35).f3(C.l,a7.a.w),!0,!1,a8)),a8),a8))
if(a7.a.ax&&p)a9=A.bOU(a9.b,a9.a,x.w)
else a9=k.length===0||!g||q!=null?C.a4:new B.a3(C.jc,m.$1(new A.fH(k,n.zt(14,1.35).f3(C.l,a7.a.w).aW(C.cm),!1,!1,a8)),new B.ax(k,y.O))
j.push(new A.vG(v,2,A.bDI(a9,u,new B.ax(o,y.dO)),a8))
a6=B.S(j,d,a8,C.f,C.N,0,C.k)
a9=u?C.ay:C.af
x=a7.f
x===$&&B.b()
return E.LS(new B.ae(x,a8,a6,a8),a8,a9)}}
A.aeB.prototype={
n(d){var x,w=null,v=d.ak(y.w).f.O6(13,C.l,1.3).ed(this.c),u=B.b5(4),t=y.p,s=B.a([],t)
for(x=0;x<3;++x)s.push(new B.ch(1,C.ao,new A.fH(D.alz[x],v,!1,!1,w),w))
return new B.cB(!0,new B.bw(C.xF,B.S(B.a([new B.ae(1/0,8,new B.bm(new B.av(w,w,w,u,w,D.akU,C.z),C.a1,w,w),w),B.au(s,C.r,C.hb,C.i,0,w)],t),C.r,w,C.f,C.N,4,C.k),w),w)}}
A.arH.prototype={
ap(){this.aO()
$.ci.cz$.a.N(0,this.gdf())},
i(){$.ci.cz$.a.O(0,this.gdf())
this.aj()}}
A.pR.prototype={}
A.pb.prototype={}
A.Mt.prototype={
ghF(){return C.c.bf(this.a,new A.aB2())},
b5p(d,e,f,g){var x=this
if(d.k(0,x.c)&&e==x.d&&f.k(0,x.e)&&g===x.f)return!1
x.c=d
x.d=e
x.e=f
x.f=g
x.d4()
return!0},
d4(){var x,w,v,u,t
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,B.p)(x),++v){u=x[v]
t=u.b
if(t!=null)t.i()
u.b=null}},
iJ(d){var x,w,v,u,t,s,r=this.a,q=B.a4(r,y.M)
C.c.a7(r)
for(x=d.length,w=0;w<d.length;d.length===x||(0,B.p)(d),++w){v=d[w]
u=C.c.hE(q,new A.aBb(v))
t=u<0?new A.pb(v,C.j,C.av):C.c.mZ(q,u)
t.a=v
t.z=!1
r.push(t)}for(x=q.length,w=0;w<q.length;q.length===x||(0,B.p)(q),++w){s=q[w]
if(s.f>0){s.z=!0
r.push(s)}else{t=s.b
if(t!=null)t.i()}}},
beg(){var x,w,v,u
for(x=this.a,w=x.length,v=0;v<w;++v){u=x[v]
u.f=u.r=0
u.w=u.x=!1}},
bbJ(a8,a9,b0,b1,b2,b3,b4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=this,a6=y.M,a7=B.J(a6,y.i)
for(x=a5.a,w=x.length,v=b0.a,u=b0.b,t=0;t<x.length;x.length===w||(0,B.p)(x),++t){s=x[t]
r=a9.fG(s.a.b)
q=r.c
a7.u(0,s,q)
s.c=new B.c(v+r.a*b2,u+-r.b*b2)
s.e=C.b.t((q-0.3)*5,0,1)}p=new A.aB8(b1)
o=new A.aB6(b3,a7)
w=B.ah(x).j("an<1>")
n=B.a4(new B.an(x,new A.aB3(),w),w.j("T.E"))
C.c.cl(n,new A.aB4(a7))
w=y.f3
m=B.J(a6,w)
for(a6=n.length,t=0;t<n.length;n.length===a6||(0,B.p)(n),++t){s=n[t]
l=B.cI(s.c,8)
v=o.$1(s)&&p.$2(l,C.ib)
s.w=v
if(v)m.u(0,s,l)}a6=y.x
k=B.a([],a6)
for(v=n.length,u=m.$ti,j=u.j("EX<1,2>"),t=0;t<n.length;n.length===v||(0,B.p)(n),++t){s=n[t]
i=B.a([],a6)
for(h=new B.EX(m,m.r,m.e,j);h.p();){g=h.d
f=g.a
e=g.b
if(f!==s)i.push(D.a8o.aR(e))}d=B.bBt(k,i,w)
i=a5.QO(s).b
a0=i.c
a1=Math.max(22,i.a.c.gb2())
i=new A.aB9(s,a0,s.c.b-a1/2,a1)
h=new A.aB7(i,b4,p,d)
if(s.r===0)s.y=!1
g=s.w&&h.$1(s.y)
s.x=g
if(s.w&&!g&&h.$1(!s.y)){s.y=!s.y
s.x=!0}i=i.$1(s.y)
s.d=i
if(s.x)k.push(i)}C.c.H(k,new B.aw(m,u.j("aw<2>")))
for(a6=x.length,w=b4.a-6,t=0;v=x.length,t<v;x.length===a6||(0,B.p)(x),++t){s=x[t]
if(s.a.c==null)continue
a2=a5.QO(s)
v=s.c
u=a2.b
j=u.c
a3=s.d=B.cY(new B.c(v.a,v.b-4),Math.max(22,u.a.c.gb2()),j)
v=o.$1(s)&&a3.a>=6&&a3.c<=w&&p.$2(a3,k)
s.x=s.w=v
if(v)k.push(a3)}a4=new A.aBa(a8/0.25)
for(t=0;t<x.length;x.length===v||(0,B.p)(x),++t){s=x[t]
s.f=a4.$2(s.f,s.w)
s.r=a4.$2(s.r,s.x)}C.c.dV(x,new A.aB5())
a6=B.a([],y.u)
for(w=x.length,t=0;t<x.length;x.length===w||(0,B.p)(x),++t){s=x[t]
if(s.w&&s.a.e!=null)a6.push(s.a)}x=a5.b
if(!B.d3(a6,x.a))x.sl(a6)
a5.R()},
QO(d){var x=d.b
return x==null?d.b=new A.aB1(this,d).$0():x},
aDO(d){var x,w,v,u,t,s,r,q,p
for(x=this.a,w=x.length,v=d.a,u=d.b,t=u.a,u=u.b,s=0;s<w;++s){r=x[s]
q=r.a
if(q.a===v){q=q.b
q=!(t===q.a&&u===q.b)}else q=!0
if(q)continue
p=B.cY(r.c,44,44)
return r.x?p.h9(r.d):p}return null},
aDN(d){var x,w,v,u,t,s,r=this
for(x=r.a,w=x.length,v=0;u=x.length,v<u;x.length===w||(0,B.p)(x),++v){t=x[v]
if(t.a.c==null||t.r===0)continue
A.bBj(d,t.d,t.r*t.e,new A.aAZ(r,d,t))}for(v=0;v<x.length;x.length===u||(0,B.p)(x),++v){t=x[v]
w=t.a
if(w.c!=null||t.f===0)continue
s=t.c
A.bBj(d,B.cI(s,w.d?28:9),t.f*t.e,new A.aB_(r,d,t))
w=t.r
if(w===0)continue
A.bBj(d,t.d,w*t.e,new A.aB0(r,d,t))}},
a6g(d,e){var x=this.QO(e),w=e.d
x.a1(d,new B.c(w.a,w.gan().b-x.b.a.c.gb2()/2))},
i(){this.d4()
var x=this.b
x.W$=$.aj()
x.L$=0
this.bv()}}
A.a4d.prototype={
a1(d,e){return this.b.aDN(d)},
aY(d){return d.b!==this.b}}
A.a4e.prototype={
n(d){return new B.h7(this.c.b,new A.aBk(this),null,null,y.cG)}}
A.bgu.prototype={
ZB(d){var x,w,v,u,t,s,r,q,p,o,n=this
for(x=J.a1(n.e),w=y.cq,v=n.d;x.p();){u=x.gC()
t=v.aDO(u)
if(t==null)t=C.av
s=t.a
r=t.c-s
q=t.b
p=t.d-q
o=n.b.h(0,u)
o.cj(new B.a7(r,r,p,p),!0)
if(o.fy==null)B.V(B.aB("RenderBox was not laid out: "+B.U(o).m(0)+"#"+B.bE(o)))
u=n.b.h(0,u).b
u.toString
w.a(u).a=new B.c(s,q)}},
hu(d){return d.d!==this.d||d.e!==this.e}}
A.o9.prototype={
S(){return"EraView."+this.b}}
A.o8.prototype={
Nl(d,e){var x,w,v=null,u=this.a.x
A:{if(D.Bg===u){x=D.aFw
break A}if(D.Bh===u){x=D.aJJ
break A}if(D.tF===u){x=D.aEf
break A}x=D.aD4
break A}w=B.iq(v,v,C.l,v,v,v,v,v,v,v,v,d,v,v,x.a,v,e,!0,v,x.b*d,v,v,v,v,v,v)
if(!this.b)return w
switch(u.a){case 0:x=B.byG().$1$textStyle(w)
break
case 1:x=A.cbn().$1$textStyle(w)
break
case 2:x=A.cbr().$1$textStyle(w)
break
case 3:x=A.cbo().$1$textStyle(w)
break
case 4:x=A.cbq().$1$textStyle(w)
break
case 5:x=A.cbp().$1$textStyle(w)
break
default:x=v}return x},
EM(d){return this.Nl(d,1)},
zz(d,e,f,g,h){var x=null,w=B.iq(x,x,e,x,x,x,x,x,x,x,C.dl,d,g?C.c_:x,x,h,x,f,!0,x,x,x,x,x,x,x,x)
return this.b?B.byG().$1$textStyle(w):w},
zy(d,e){return this.zz(d,C.o,e,!1,C.cS)},
a0R(d){return this.zz(d,C.o,1.15,!1,C.cS)},
Og(d,e){return this.zz(d,C.o,1.15,!1,e)},
a0S(d,e,f){return this.zz(d,C.o,e,!1,f)},
nf(d,e,f,g){var x=null,w=B.iq(x,x,e,x,x,x,x,x,x,x,C.dl,d,x,x,g,x,f,!0,x,x,x,x,x,x,x,x)
return this.b?B.asu().$1$textStyle(w):w},
ot(d,e,f){return this.nf(d,e,1.45,f)},
zs(d){return this.nf(d,C.o,1.45,C.U)},
pY(d,e){return this.nf(d,e,1.45,C.U)},
zt(d,e){return this.nf(d,C.o,e,C.U)},
O7(d,e,f){return this.nf(d,C.o,e,f)},
O6(d,e,f){return this.nf(d,e,f,C.U)},
a0t(d,e){return this.nf(d,C.o,1.45,e)},
k(d,e){if(e==null)return!1
return e instanceof A.o8&&e.a===this.a&&e.b===this.b},
gM(d){return B.af(this.a,this.b,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a)}}
A.Ed.prototype={
d1(d){return!d.f.k(0,this.f)}}
A.Mu.prototype={
gd0(){var x,w=B.b8(this.a)
A:{if(C.d9===w){x=28
break A}if(C.pE===w){x=20
break A}x=16
break A}return x},
gdX(){var x=this.a,w=this.b.aR(new B.i(0,0,0+x.a,0+x.b)),v=w.c-w.a,u=w.d-w.b
return B.b8(x)===C.D||B.b8(x)===C.y?C.b.t(Math.min(v/390,u/698),0.72,1.35):C.b.t(Math.min(v/1440,u/816),0.5,1.25)},
gj_(){var x=this,w=x.b,v=x.a,u=0+v.a,t=0+v.b,s=w.aR(new B.i(0,0,u,t)).a+x.gd0(),r=w.aR(new B.i(0,0,u,t)).b
t=w.aR(new B.i(0,0,u,t))
t=Math.max(0,t.c-t.a-2*x.gd0())
w=B.b8(v)===C.D||B.b8(v)===C.y?0:46
return new B.i(s,r,s+t,r+w)},
gai6(){return 72+140*this.c+24},
gh2(){var x,w,v,u,t,s,r,q=this,p=q.ga6h(),o=p.a,n=p.b,m=p.c,l=q.gm3(),k=l.a,j=l.b,i=q.a,h=B.b8(i)===C.D?k.b-j-n*0.8200000000000001:o
if(B.b8(i)===C.y)return new B.i(q.gj_().a,h,k.a-j-32,h+n)
x=Math.min(n,(k.b-j-h)/0.8200000000000001)
w=q.gaii().b
if(B.b8(i)===C.D||B.b8(i)===C.y||w.b>=h+x)v=m
else{u=q.b
t=0+i.a
s=0+i.b
r=u.aR(new B.i(0,0,t,s))
v=Math.min(m,r.c-r.a-2*(w.c-u.aR(new B.i(0,0,t,s)).a+8))}i=q.b.aR(new B.i(0,0,0+i.a,0+i.b)).gan().a-v/2
return new B.i(i,h,i+v,h+x)},
ga6h(){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.a
if(B.b8(m)===C.D||B.b8(m)===C.y){x=B.b8(m)===C.y?D.aEN:D.aD6
w=n.b
v=0+m.a
m=0+m.b
u=w.aR(new B.i(0,0,v,m))
t=n.gdX()
s=n.gdX()
m=w.aR(new B.i(0,0,v,m))
return new B.II(u.b+x.a*t,x.b*s,m.c-m.a-28)}r=150*n.gdX()
q=n.gj_().d+4
w=n.gj_()
p=w.c-w.a-2*n.gai6()
o=n.ga6i()
if(p<440||o.a.b-o.b>=q+r*0.8200000000000001){m=n.gj_()
return new B.II(q,r,m.c-m.a)}return new B.II(n.b.aR(new B.i(0,0,0+m.a,0+m.b)).b+10*n.gdX(),r,p)},
gm3(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=k.a,i=k.b.aR(new B.i(0,0,0+j.a,0+j.b)),h=i.c-i.a,g=i.gan().a
if(B.b8(j)===C.y){j=i.b+4
x=Math.max(0,k.lL(D.cq).b-8-j)/2
return new B.uu(new B.c(g,j+x),Math.min(x,h*0.145))}w=k.ga6h()
v=w.a+w.b*0.8200000000000001
if(B.b8(j)===C.D){u=k.gB2()-136*k.c+60-v
t=Math.min(h/2,Math.max(40,u/2))
return new B.uu(new B.c(g,v+t+Math.max(0,u-2*t)*0.4),t)}s=k.ga6i()
r=s.b
q=k.gSr()
p=new B.c(k.gj_().a+q.a+16,k.gB2()-q.b)
o=p.a2(0,new B.c(g,v))
n=o.a
m=o.b
t=m>0?Math.min(r,(n*n+m*m)/(2*m)):r
l=new B.c(g,Math.min(s.a.b,v+t))
return new B.uu(l,Math.min(t,p.a2(0,l).gbB()))},
ga6i(){var x=this.a,w=this.b.aR(new B.i(0,0,0+x.a,0+x.b)),v=w.b,u=w.d-v
return new B.uu(new B.c(w.gan().a,v+u*0.62),Math.min(u*0.462,(w.c-w.a)*0.3))},
gSr(){var x=this,w=C.b.t(280*x.gdX(),230,300),v=x.gdX(),u=x.a
u=x.b.aR(new B.i(0,0,0+u.a,0+u.b))
u=u.d-u.b<540?164:202
return new B.y(w,C.b.t(270*v,u,320)*x.c)},
a0j(d){var x,w,v,u,t,s,r,q,p,o,n=this
if(d===D.dQ){x=n.a
w=n.b
v=0+x.a
u=0+x.b
if(B.b8(x)===C.D)t=new B.i(w.aR(new B.i(0,0,v,u)).a,w.aR(new B.i(0,0,v,u)).b,w.aR(new B.i(0,0,v,u)).c,n.gnl().b+14)
else{s=n.gnl()
r=n.gj_()
q=w.aR(new B.i(0,0,v,u))
x=B.b8(x)===C.y?n.lL(D.dQ).b:w.aR(new B.i(0,0,v,u)).d
t=new B.i(s.c,r.d,q.c,x)}p=new B.uu(t.gan(),C.c.bM(B.a([n.gm3().b,Math.max(0,(t.c-t.a)/2-16),Math.max(0,(t.d-t.b)/2-8)],y.n),C.dh))}else p=n.gm3()
o=B.cI(p.a,p.b/0.91)
x=n.a
return new B.Q(o.a,o.b,x.a-o.c,x.b-o.d)},
lL(d){var x,w,v,u,t,s,r=this,q=r.a,p=r.b.aR(new B.i(0,0,0+q.a,0+q.b)),o=p.a,n=p.c,m=p.d,l=n-o,k=p.gan().a
if(B.b8(q)===C.D||B.b8(q)===C.y){x=d===D.cq
if(B.b8(q)===C.D){w=x?new B.a8(Math.min(l-2*r.gd0(),480),48,m-10):new B.a8(Math.min(l-16,500),64,m-6)
v=w.c
q=w.a/2
return new B.i(k-q,v-w.b,k+q,v)}u=n-r.gd0()
if(x)return new B.i(o+r.gd0(),m-62,u,m-14)
return new B.i(Math.max(r.gnl().c+10,u-440),m-66,u,m-10)}q=r.c
t=B.bEx(k,326,o+r.gd0(),n-r.gd0()-(122+182*q)-12)
q=14*q
s=m-20-58-q
return new B.i(t,s,t+326,s+(58+q))},
ga3s(){var x,w=this,v=w.b,u=w.a,t=0+u.a
u=0+u.b
x=v.aR(new B.i(0,0,t,u))
u=v.aR(new B.i(0,0,t,u))
return x.d-x.b<u.c-u.a&&w.lL(D.cq).a-24-w.gj_().a>=w.gSr().a},
gB2(){var x=this.lL(D.cq),w=x.b,v=x.d,u=this.a
if(B.b8(u)===C.D||B.b8(u)===C.y)u=w-12
else u=this.ga3s()?v:w-16
return u},
gM0(){var x,w,v,u,t,s,r,q=this,p=q.gm3(),o=p.a,n=q.a
if(B.b8(n)===C.D){x=q.b
w=0+n.a
n=0+n.b
v=o.b
return new B.i(x.aR(new B.i(0,0,w,n)).a+24,Math.max(v+p.b-60,v+30),x.aR(new B.i(0,0,w,n)).c-24,q.gB2())}if(B.b8(n)===C.y){u=q.gh2()
return new B.i(u.a,u.d+10,u.c,q.gB2())}t=q.gj_().a
s=q.gB2()
r=s-q.gSr().b
return new B.i(t,r,Math.min(t+360,q.YO(C.b.t(o.b,r,s),16)),s)},
YO(d,e){var x,w=this,v=w.gm3(),u=v.a,t=v.b,s=Math.abs(d-u.b),r=w.a
if(!(B.b8(r)===C.D||B.b8(r)===C.y)&&w.ga3s())r=w.lL(D.cq).a-24
else{x=w.b.aR(new B.i(0,0,0+r.a,0+r.b))
r=B.b8(r)===C.D?24:w.gd0()
r=x.c-r}x=s>=t?1/0:u.a-Math.sqrt(t*t-s*s)-e
return Math.min(r,x)},
b8Q(d){return this.YO(d,24)},
gaii(){var x,w,v,u,t,s,r,q,p,o=this,n=o.a,m=o.b.aR(new B.i(0,0,0+n.a,0+n.b)),l=m.a,k=m.b,j=m.c
if(B.b8(n)===C.D||B.b8(n)===C.y){x={}
x.a=null
w=o.gm3()
v=w.a
x.a=v
u=w.b
if(B.b8(n)===C.y){n=v.a
t=new B.j(n-u,n+u)}else t=new B.j(l+34,j-34)
n=new A.aBc(x)
x=n.$1(t.a)
return new B.IF(n.$1(t.b),x)}s=Math.max(120,200*o.gdX())
r=330*o.gdX()
q=Math.min(Math.min(k+(m.d-k)*0.42,o.gm3().a.b)+r/2,o.gM0().b)
p=Math.max(q-r,o.gj_().d+4)
return new B.IF(new B.i(j-s,p,j,q),new B.i(l,p,l+s,q))},
gnl(){var x,w=this,v=w.a,u=w.b.aR(new B.i(0,0,0+v.a,0+v.b)),t=u.a,s=u.b,r=u.c,q=u.d,p=r-t
if(B.b8(v)===C.y)return new B.i(t,s,Math.min(t+p*0.54,r-w.gd0()-188-8-10),q)
x=w.lL(D.dQ).b-8
return B.b8(v)===C.D?new B.i(t,s+(q-s)*0.36,r,x):new B.i(t,s,t+Math.min(560,p*0.48),x)},
ga1s(){var x,w=this.a
if(B.b8(w)===C.D||B.b8(w)===C.y)w=D.a8T
else{w=this.gd0()
x=this.gj_()
x=new B.Q(w,x.d-x.b+36,34,40)
w=x}return w},
gVU(){var x,w=this,v=w.b,u=w.gd0(),t=w.a
if(B.b8(t)===C.D||B.b8(t)===C.y)x=12
else{x=w.gj_()
x=x.d-x.b+22}return v.V(0,new B.Q(u,x,w.gd0(),v.aR(new B.i(0,0,0+t.a,0+t.b)).d-w.lL(D.jg).b+24))},
ghs(){var x,w,v=this,u=v.b,t=v.a
if(B.b8(t)===C.D)t=new B.Q(v.gd0(),14,v.gd0(),0)
else{x=u.aR(new B.i(0,0,0+t.a,0+t.b))
x=Math.min(520,(x.c-x.a)*0.44)
if(B.b8(t)===C.D||B.b8(t)===C.y)w=14
else{w=v.gj_()
w=w.d-w.b+22}x=new B.Q(x,w,B.b8(t)===C.D||B.b8(t)===C.y?v.gd0():60,0)
t=x}return u.V(0,t)},
gox(){var x,w=this.b,v=this.a,u=0+v.a
v=0+v.b
x=w.aR(new B.i(0,0,u,v))
v=w.aR(new B.i(0,0,u,v))
return w.V(0,new B.Q((x.c-x.a)*0.04,58,(v.c-v.a)*0.04,40))},
k(d,e){if(e==null)return!1
return e instanceof A.Mu&&e.a.k(0,this.a)&&e.b.k(0,this.b)&&e.c===this.c},
gM(d){return B.af(this.a,this.b,this.c,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a)}}
A.Ef.prototype={
n(d){var x,w=this,v=null,u=d.ak(y.w).f,t=w.e,s=t?C.r:C.q
t=t?C.ay:C.af
t=B.a([B.am(v,v,v,E.LS(new A.fH(w.c,u.pY(w.d,C.l).ed(D.DZ),!0,!1,v),v,t),!0,v,v,v,!1,v,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v)],y.p)
x=w.f
if(x!=null)t.push(new A.vl("Reintentar",v,!1,v,x,v))
return B.S(t,s,v,C.f,C.N,10,C.k)}}
A.P0.prototype={
n(d){return B.fC(new A.wQ(new A.aLv(this),null),null,A.c_C(this.c,this.d))}}
A.a4f.prototype={
n(d){var x=null,w=this.c
return new B.eW(new B.fs(w),B.fo(B.am(x,x,x,this.e,!0,x,x,x,!1,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,this.d,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new B.qi(w,x),x,x,x,x,x,x),x,x),x)}}
A.tc.prototype={
n(d){var x=this.c
return B.cb(new B.hc(x,new B.cB(x,this.d,null),null),x,null)}}
A.a33.prototype={
n(d){var x=this.c
return B.x0(new A.tc(x,this.d,null),!x)}}
A.aaG.prototype={
n(d){var x=null
return B.bn(x,B.am(x,x,x,x,!0,x,x,x,!1,x,!1,x,x,x,x,x,x,x,x,x,x,x,x,this.c,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x),1,x,0,x,0,1)}}
A.a4h.prototype={
n(d){var x=this.c.z
return new B.cv(B.bo(C.du,null,null,new A.aak(x,x),C.G),null)}}
A.RB.prototype={
i(){var x=this.a
if(x!=null)x.i()
this.bv()}}
A.aak.prototype={
a1(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null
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
if(n==null)n=e.i1(C.j)
m=s.a*3.141592653589793/180
l=s.b*3.141592653589793/180
k=1-p
j=Math.pow(k,1.7)
i=p<1?Math.pow(k,1.3)*Math.min(p*12,1):0
k=y.n
h=y.i
x=B.a4(B.a([x,w],k),h)
C.c.H(x,B.a([n.a,n.b],k))
w=o?g:r.b
x.push(w==null?e.gcG()*0.42:w)
x.push(o?0:u.d)
C.c.H(x,B.a([Math.sin(m),Math.cos(m),Math.sin(l),Math.cos(l)],k))
C.c.H(x,B.a([q.a,q.b,q.c],k))
x.push(C.b.F(u.f,1000))
x.push(u.r)
w=u.y?1:0
C.c.H(x,B.a([1+2.6*(1-j),i,w,0],k))
C.c.H(x,u.x)
h=B.b9(x,0,h)
x=J.a1(h.a)
h=h.b
u=new B.b1(x,h)
k=t.d
while(u.p()){w=u.c
w=w>=0?new B.j(h+w,x.gC()):B.V(B.ay())
o=k.toTypedArray()
o.$flags&2&&B.W(o)
o[w.a]=w.b}return B.CQ(d,v,t)}$.n()
x=B.m()
x.sae(B.cy(e.i1(C.j),e.gmS()*0.75,C.DP,C.E6,C.m,g,g,0))
d.b5(v,x)},
aY(d){return d.b!==this.b}}
A.yT.prototype={
Z(){return new A.UR(B.J(y.N,y.aF))}}
A.UR.prototype={
d4(){return this.QP()},
i(){this.QP()
this.avr()},
QP(){var x,w,v,u,t
for(x=this.e,w=new B.d7(x,x.r,x.e);w.p();){v=w.d
u=v.r
if(u!=null){t=u.b
t===$&&B.b()
t.i()
u=u.c
u===$&&B.b()
u.i()}v.r=null}x.a7(0)},
aaI(d){var x,w,v,u=this,t=u.e,s=d.a,r=t.h(0,s)
if(r==null){r=u.c.ak(y.w).f
x=u.c.ak(y.D)
if(x==null)x=C.d2
w=u.a.d
v=u.c
v.toString
r=A.c3x(d,x.w,Math.min(B.R(v,C.bE,y.l).w.b,3),w,new A.o8(d,r.b))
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
if(u==null)u=C.d2
t=new B.hE([x.b,v,u.w,B.R(d,C.bE,y.l).w.b])
if(!t.k(0,s.d)){s.d=t
s.QP()}return B.cb(new A.z4(w.d,w.b.y,new A.b5J(r,s),null),!0,null)}}
A.xt.prototype={
ax6(a8,a9,b0,b1,b2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=b1.gh2(),i=b1.gm3(),h=new A.beJ(a9,b2),g=new A.beK(a8,h),f=new A.beH(),e=g.$1(100),d=a8.c,a0=C.e.v(d,$.bUp()),a1=C.e.v(d,$.bUq())?0.95:0.76,a2=a0?0.24:0.02,a3=j.c,a4=j.d,a5=j.b,a6=a1+a2,a7=Math.min((a3-j.a)/(e.b.c/100),(a4-a5)/a6)
e.i()
x=h.$1(a7)
k.b!==$&&B.aR()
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
k.c!==$&&B.aR()
k.c=new B.c(a3,a5)
d=(d.length===0?C.dv:new B.hp(d)).a
a4=new B.B1(d,0,0)
a6=k.f
q=0
p=null
for(;a4.zW(1,a4.c);q=n){o=a4.d
if(o==null)o=a4.d=C.e.aF(d,a4.b,a4.c)
n=q+o.length
x=q<n
m=x?q:n
l=w.pS(new B.ip(q,n,C.E,!1,m,x?n:q))
if(C.e.bo(o).length===0||l.length===0)continue
if(p==null)p=C.c.ga6(l).a
a6.push(new B.ut(new B.c(a3+(C.c.ga6(l).a-p),a5+0),o))}d=f.$1(w)
a3=a7*0.72
k.d!==$&&B.aR()
k.d=d-a3/2
k.e!==$&&B.aR()
k.e=a3
w.i()},
i(){var x,w=this.r
if(w!=null){x=w.b
x===$&&B.b()
x.i()
w=w.c
w===$&&B.b()
w.i()}this.r=null}}
A.ahJ.prototype={
a1(b8,b9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7=this.b.gMi()
if(b7==null)return
x=b7.a
w=b7.b
v=b7.grZ()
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
p=r.r=A.bBB(q,D.aSZ,r.a,o)}n=this.d
m=n.a
l=n.b
k=Math.max(1,q.length-1)
for(o=B.b9(q,0,y.bV),j=J.a1(o.a),o=o.b,i=new B.b1(j,o),h=b8.a,g=p.a,f=m.a,e=m.b,d=l*0.84,a0=v<0;i.p();){a1=i.c
a1=a1>=0?new B.j(o+a1,j.gC()):B.V(B.ay())
a2=a1.a
a3=a1.b.a
a4=a2/k
a5=A.c3y(b7,a0?a4:1-a4)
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
b4=C.b.t(Math.atan2(a8,-a9),-0.75,0.75)
J.ai(h.save())
h.translate(f+a8/b0*b3,e+a9/b0*b3)
a9=Math.min(1,a6*1.5)
h.rotate(b4*(a9*a9*(3-2*a9))*180/3.141592653589793,0,0)
a9=1-0.34*a6
h.scale(a9,a9)
h.translate(-a7/2,-a1)
a1=Math.max(0.55,C.b.t((l-b0)/(b2-b0),0,1))
a1=C.b.t((a5-a1)/(1-a1),0,1)
b5=1-a1*a1*(3-2*a1)
a1=C.b.t((a5-0.12)/0.58,0,1)
b6=a1*a1*(3-2*a1)
p.MI(b8,a2,b5*(1-b6),b5*b6)
h.restore()}},
aY(d){return d.b!==this.b||!d.d.k(0,this.d)}}
A.a_S.prototype={
ap(){this.aO()
$.ci.cz$.a.N(0,this.gdf())},
i(){$.ci.cz$.a.O(0,this.gdf())
this.aj()}}
A.abt.prototype={
S(){return"TripKind."+this.b}}
A.vo.prototype={
grZ(){return this.b.y>=this.a.y?-1:1},
k(d,e){var x=this
if(e==null)return!1
return e instanceof A.vo&&e.a.a===x.a.a&&e.b.a===x.b.a&&e.c===x.c&&e.d===x.d&&e.e===x.e&&e.f===x.f},
gM(d){var x=this
return B.af(x.a.a,x.b.a,x.c,x.d,x.e,x.f,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a)}}
A.aYu.prototype={
gb4(){return this.a.a==="hoy"&&this.b.a==="ultima-glaciacion"?D.a3:D.fB},
glz(){var x=this.r,w=this.gb4()===D.a3?0.6:0.45,v=this.gb4()===D.a3?4.2:1.7
return A.dh(x-w,0,v)},
gkj(){var x=this,w=x.r,v=x.gb4()===D.a3?0.6:0.45,u=x.gb4()===D.a3?4.2:1.7,t=x.gb4()===D.a3?1:0.9
return A.dh(w-v-u,0,t)},
grT(){var x=this,w=x.b,v=x.gb4(),u=x.r
return new A.vo(x.a,w,v,A.dh(u,0,x.gb4()===D.a3?0.6:0.45),x.glz(),x.gkj())},
d8(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=d*n.f
if(n.e&&n.y==null){n.r=n.r-m*1.3
n.a7N(d,!0)
return n.r<=0}x=n.r+=m
if(n.y==null)w=x>=(n.gb4()===D.a3?0.6:0.45)
else w=!1
if(w)if(n.d){n.y=n.x
n.aT6()}else{w=n.w
n.w=w+(x-(n.gb4()===D.a3?0.6:0.45))
n.r=n.gb4()===D.a3?0.6:0.45}if(n.gb4()===D.a3)n.aDP(m,d)
else{x=n.y
if(x!=null){w=n.gb4()===D.a3?4.2:1.7
v=w+(n.gb4()===D.a3?1:0.9)
w=n.r
u=A.dh(w-(n.gb4()===D.a3?0.6:0.45),0,v)
t=130*-n.grT().grZ()*v
s=n.z-t/4
w=1-u
r=Math.pow(w,4)
q=x.b
p=A.bEj(u)
n.Q=(t*Math.pow(w,3)+s*20*u*Math.pow(w,3))/v*n.f
w=x.a
o=n.c
x=x.c
n.x=new B.e4(C.b.t(w+(o.a-w)*p,-85,85),C.b.F(q+t*((1-r)/4)+s*(u*u*(10+u*(-20+u*(15-4*u))))+180,360)-180,C.b.t(x+(o.c-x)*p,1,24))}else n.aGC(d)}x=n.r
w=n.gb4()===D.a3?0.6:0.45
r=n.gb4()===D.a3?4.2:1.7
q=n.gb4()===D.a3?1:0.9
return x>=w+r+q},
a7N(d,e){var x,w,v=this,u=v.r,t=A.dh(u,0,v.gb4()===D.a3?0.6:0.45)
u=130*t*t
x=e?u*-v.grT().grZ():u*(2.6*t-1.6)*-v.grT().grZ()
u=x*(e?1:Math.sqrt(v.f))
v.Q=u
w=v.x
v.x=new B.e4(C.b.t(w.a,-85,85),C.b.F(w.b+u*d+180,360)-180,C.b.t(w.c,1,24))},
aGC(d){return this.a7N(d,!1)},
aT6(){var x,w,v=this
if(v.gb4()===D.a3)return
x=C.b.F((C.b.F(v.c.b-v.x.b+180,360)-180)*-v.grT().grZ(),360)
w=x<300?x+360:x
v.z=w*-v.grT().grZ()},
aDP(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=m.x,k=m.r,j=m.w,i=m.gb4()===D.a3?0.6:0.45,h=m.gb4()===D.a3?4.2:1.7,g=A.dh(k-i,0,h)>0.8
h=m.r
i=m.gb4()===D.a3?0.6:0.45
i=A.iw(A.dh(h,1,i+(m.gb4()===D.a3?4.2:1.7)*0.8))
x=g?m.c:new B.e4(C.h.t(55,-85,85),C.b.F(-46+9*i+180,360)-180,C.b.t(1.3,1,24))
w=0.7+2.6*A.iw(A.dh(k+j,0,1))
k=new A.aYv(w,d,Math.exp(-w*d))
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
m.as=new B.XH(t,q,p.b)
n=g?1-A.iw(A.dh(m.gkj(),0.3,1)):1
k=C.b.t(j+u*n,-85,85)
i=C.b.F(i+r*n+180,360)-180
m.x=new B.e4(k,i,C.b.t(h+o*n,1,24))
m.Q=e>0?(C.b.F(i-l.b+180,360)-180)/e:0},
gdX(){var x,w,v,u=this
if(u.gb4()===D.a3)return 1+0.02*A.Cz(u.gkj(),0,0.4,0.4,1)
x=u.r
x=A.iw(A.dh(x,0,u.gb4()===D.a3?0.6:0.45))
w=u.r
w=A.Cz(A.dh(w,0,u.gb4()===D.a3?0.6:0.45),0,0.25,0.25,0.6)
if(u.gkj()===0)return 1-0.06*x+0.012*w
v=u.gkj()
return v<0.42?0.94+0.08*A.bEj(v/0.42):1+0.02*Math.cos((v-0.42)/0.58*3.141592653589793*1.5)*(1-A.dh(v,0.42,1))},
b5q(d){var x,w,v,u,t=this
if(t.y==null){x=Math.sin(t.w*5)
w=A.dh(t.w,0,0.3)
v=t.r
return 0.09*Math.pow(A.dh(v,0,t.gb4()===D.a3?0.6:0.45),3)+0.006*x*w}x=t.r
u=x-(t.gb4()===D.a3?0.6:0.45)-d*0.17
x=new A.aYw()
if(u<1.55)return x.$7(u,0,1.55,0.09,0.7,0.55,0.62)
if(u<2.18)return x.$7(u,1.55,2.18,0.7,1,0.62,0.3)
x=Math.min((u-2.18)/0.3,1)
return 1+0.01*Math.sin(x*3.141592653589793)*(1-x)},
gb4o(){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
if(l.gb4()===D.a3){x=A.iw(A.dh(l.r,0.1,1.3))
w=l.r
v=l.gb4()===D.a3?0.6:0.45
u=l.gb4()===D.a3?4.2:1.7
t=l.gb4()===D.a3?4.2:1.7
s=l.gb4()===D.a3?1:0.9
s=A.iw(A.dh(w-v,u*0.82,t+s*0.7))
t=l.r
w=A.iw(A.dh(t-(l.gb4()===D.a3?0.6:0.45),0.2,1.5))
v=l.r
u=l.gb4()===D.a3?0.6:0.45
t=l.gb4()===D.a3?4.2:1.7
r=l.gb4()===D.a3?4.2:1.7
q=l.gb4()===D.a3?1:0.9
return B.a([x*(1-s),0,w*(1-A.iw(A.dh(v-u,t*0.88,r+q))),0],y.n)}p=A.dh(l.w,0,0.4)*(0.5+0.5*Math.sin(l.w*4.2))
o=A.Cz(l.glz(),0,0.32,0.45,1)
x=A.bEj(A.dh(l.gkj(),0.12,0.66))
n=A.Cz(l.gkj(),0.3,0.56,0.56,1)
w=l.r
m=A.dh(w,0,l.gb4()===D.a3?0.6:0.45)-1
w=l.r
w=A.iw(A.dh(w,0,l.gb4()===D.a3?0.6:0.45))
v=l.r
v=A.dh(v,0,l.gb4()===D.a3?0.6:0.45)
u=l.r
return B.a([(0.013*(1+2.6*m*m*m+1.6*m*m)+0.004*p+0.022*o)*(1-x),1.95*w*v,(Math.pow(A.dh(u,0,l.gb4()===D.a3?0.6:0.45),1.5)+0.25*o+0.12*p)*(1-A.iw(A.dh(l.gkj(),0.45,1)))+0.45*n,A.Cz(l.glz(),0.06,0.16,0.62,1)*(1-l.gkj())],y.n)},
gb7W(){var x,w,v,u,t,s,r,q,p=this
if(p.gb4()===D.a3){x=p.glz()
w=A.dh(x,0.12,0.9)
return B.a([2,-0.3+0.92*(w+0.03*Math.sin(w*3.141592653589793*6)*(1-w)*A.dh(w,0,0.15))+0.75*A.iw(A.dh(x,0.84,1)),A.iw(A.dh(x,0.08,0.2))*(1-A.iw(A.dh(p.gkj(),0.1,0.9))),131-44.4*A.iw(A.dh(x,0,0.5))],y.n)}v=p.r
v=A.dh(v,0,p.gb4()===D.a3?0.6:0.45)
u=p.gb4()===D.a3?0.6:0.45
t=p.glz()
s=p.gb4()===D.a3?4.2:1.7
r=A.dh(v*u+t*s,0.05,0.75)
s=p.glz()
v=p.gb4()===D.a3?4.2:1.7
u=p.gkj()
t=p.gb4()===D.a3?1:0.9
q=A.dh(s*v+u*t,0.95,2.42)
return B.a([1.35-1.75*A.iw(r),-0.25+1.6*q*(0.45+0.55*q),Math.max(A.Cz(r,0,0.1,0.9,1),A.Cz(q,0,0.1,0.8,1)*1.1),0],y.n)}}
A.aN5.prototype={
awO(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=new B.f2()
g.f1(d)
x=new A.aN6(g)
w=g.aM()*3.141592653589793*2
for(v=h.a,u=h.b,t=h.c,s=h.d,r=0;r<24;++r){q=1-2*(r+0.5)/24
p=Math.sqrt(1-q*q)
o=r*2.399963+w
n=new B.nD(p*Math.sin(o)+0.24*x.$0(),q+0.24*x.$0(),p*Math.cos(o)+0.24*x.$0())
m=A.a7F(n,1/Math.sqrt(A.Po(n,n)))
l=A.aN7(D.aLZ,m)
k=g.amW()?1:-1
j=A.aN7(m,new B.nD(l.a*k+0.8*x.$0(),l.b*k+0.8*x.$0(),l.c*k+0.8*x.$0()))
i=0.55*x.$0()
v.push(m)
n=new B.nD(j.a+m.a*i,j.b+m.b*i,j.c+m.c*i)
u.push(A.a7F(A.a7F(n,1/Math.sqrt(A.Po(n,n))),0.42+0.3*g.aM()))
t.push(g.aM())
s.push(g.aM())}},
b8J(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i="ultima-glaciacion",h=y.n,g=B.a([],h),f=B.a([],h),e=a0.y,d=(e==null?a0.x:e).b*3.141592653589793/180
for(e=j.b,x=a0.a,w=x.a==="hoy",v=j.d,u=j.c,t=j.a,s=0;s<24;++s){r=a0.b5q(u[s])
q=A.bKs(t[s],e[s],r)
p=t[s]
p=Math.atan2(p.a,p.c)
o=a0.b
n=a0.r
C.b.t(n/((w&&o.a===i?D.a3:D.fB)===D.a3?0.6:0.45),0,1)
n=a0.r
m=(w&&a0.b.a===i?D.a3:D.fB)===D.a3?0.6:0.45
l=(w&&a0.b.a===i?D.a3:D.fB)===D.a3?4.2:1.7
C.b.t((n-m)/l,0,1)
l=a0.r
n=(w&&a0.b.a===i?D.a3:D.fB)===D.a3?0.6:0.45
m=(w&&a0.b.a===i?D.a3:D.fB)===D.a3?4.2:1.7
k=(w&&a0.b.a===i?D.a3:D.fB)===D.a3?1:0.9
C.b.t((l-n-m)/k,0,1)
o=o.y>=x.y?-1:1
o=C.b.F(((p-d)*-o+1.5707963267948966)/6.283185307179586,1)
p=v[s]
n=a0.r
m=(w&&a0.b.a===i?D.a3:D.fB)===D.a3?0.6:0.45
l=(w&&a0.b.a===i?D.a3:D.fB)===D.a3?4.2:1.7
C.c.H(g,B.a([q.a,q.b,q.c,C.b.t((C.b.t((n-m)/l,0,1)-0.16-0.36*(o*0.8+0.2*p))/0.15,-1,1)],h))
p=e[s]
C.c.H(f,B.a([p.a,p.b,p.c,r],h))}h=B.a4(g,y.i)
C.c.H(h,f)
return h}}
A.Mx.prototype={
Z(){return new A.US(null,null)}}
A.US.prototype={
gPv(){var x,w=this,v=w.d
if(v===$){x=B.cu(C.aj,null,C.lh,null,null,w)
w.d!==$&&B.ag()
w.d=x
v=x}return v},
ap(){var x=this
x.avt()
x.a.c.y.a_(x.gQR())
x.QS()},
aP(d){var x,w,v=this
v.aZ(d)
x=d.c
if(v.a.c===x)return
w=v.gQR()
x.y.T(w)
v.a.c.y.a_(w)
v.QS()},
QS(){var x,w,v,u=this.a.c.y.a
A:{x=u instanceof A.vo&&1===u.d&&0===u.e
break A}w=this.gPv()
v=w.r
if(x===(v!=null&&v.a!=null))return
if(x)w.ao9()
else w.sl(w.a)},
d4(){return this.QQ()},
QQ(){var x,w,v=this.e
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
aUb(d){var x,w,v,u=this,t=u.c.ak(y.w).f.b,s=u.c
s.toString
x=Math.min(B.R(s,C.bE,y.l).w.b,2)
s=d.b
w=new B.fV([d.a.a,s.a,u.a.d,t,x])
if(!w.k(0,u.f)){u.f=w
u.QQ()}v=u.e
if(v==null){v=u.c.ak(y.D)
if(v==null)v=C.d2
s=u.e=A.c3Q(d,v.w,x,u.a.d,new A.o8(s,t))}else s=v
return s},
i(){var x=this
x.a.c.y.T(x.gQR())
x.gPv().i()
x.QQ()
x.avu()},
n(d){var x=null,w=this.a.c,v=this.gPv()
return B.cb(new B.cv(B.bo(C.du,x,x,new A.aqi(w,v,this.gaUa(),new B.d_(B.a([w.y,v],y.A))),C.G),x),!0,x)}}
A.pi.prototype={
S(){return"_Word."+this.b}}
A.XT.prototype={
ax9(a5,a6,a7,a8,a9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=a8.gh2(),d=a8.gm3(),a0=a8.gdX(),a1=a8.a,a2=B.b8(a1)===C.D||B.b8(a1)===C.y,a3=new A.biz(a6,a9),a4=new A.biA(a3)
a1=y.n
x=B.a([],a1)
for(w=0;w<10;++w)x.push(a4.$2(""+w,100)/100)
v=C.c.bM(x,C.bi)
u=a4.$2(".",100)/100+0.02
t=new A.biB(a4)
x=a5.a.y
s=a5.b.y
r=Math.min(x,s)
q=Math.max(x,s)
p=new A.biy()
s=B.a([],a1)
if(r<1)s.push(p.$1(Math.min(q,0.999999)*1e6)*v+u+t.$1(D.qB))
if(q>=1)s.push(p.$1(q)*v+t.$1(D.qA))
o=C.c.bM(s,C.bi)
x=t.$1(D.mY)
s=e.c
n=d.a
m=s<=n.a?e.d:n.b-d.b
n=a2?104:190
l=e.b
x=C.c.bM(B.a([n*a0,(s-e.a)/(o+(x+0.26)),(m-l)/0.72],a1),C.dh)
f.a!==$&&B.aR()
f.a=x
f.b!==$&&B.aR()
f.b=v*x
f.c!==$&&B.aR()
f.c=u*x
s=e.gan()
n=(l+m)/2
f.d!==$&&B.aR()
f.d=new B.c(s.a,n)
k=a8.gj_()
j=k.d
i=l<j?k.b-8:j
s=Math.max(1,n-x*0.72/2-i)
f.e!==$&&B.aR()
f.e=s
s=y.f
n=B.a([],s)
for(w=0;w<10;++w)n.push(new B.ut(C.j,""+w))
n.push(new B.ut(C.j,"."))
n=A.bBB(n,D.aSY,a7,a3.$1(x))
f.w!==$&&B.aR()
f.w=n
s=B.a([],s)
for(h=0;h<4;++h)s.push(new B.ut(C.j,D.Ec[h].c))
s=A.bBB(s,D.aT4,a7,a3.$2(x*0.27,1.12))
f.x!==$&&B.aR()
f.x=s
g=new A.bix()
s=g.$2("0",a3.$1(x))
f.f!==$&&B.aR()
f.f=s
a1=B.a([],a1)
for(h=0;h<4;++h)a1.push(g.$2(D.Ec[h].c,a3.$2(x*0.27,1.12)))
f.r!==$&&B.aR()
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
A.aqi.prototype={
a1(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1=a0.b.y.a
if(a1==null)return
x=a1.a
w=a1.b
v=a1.c
u=a1.d
t=a1.e
s=a1.f
r=A.JX(A.po(u,0.7,1))
q=A.JX(A.po(s,0,0.22))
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
J.ai(o.save())
i=p.d
i===$&&B.b()
o.translate(i.a,i.b-q*j)
a2.a4(1+k*l+0.1*q+0.014*n)
o.translate(0,m*0.72/2)
h=A.bFG(x,w,t)
g=v===D.a3?4.2:1.7
f=t===0?0:Math.abs(A.bFG(x,w,t+0.004)-A.bFG(x,w,t-0.004))/(0.008*g)
e=r*(1-q)
d=h<=0?0:A.JX(A.po(Math.log(h)/2.302585092994046,-0.1,0.1))
if(d<1)a0.a6j(a2,p,Math.min(h*1e6,999999),f*1e6,-d,e*(1-d),l,0.1*n,!0)
if(d>0)a0.a6j(a2,p,Math.max(h,1),f,1-d,e*d,l,0.1*n,!1)
o.restore()},
a6j(c9,d0,d1,d2,d3,d4,d5,d6,d7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8={}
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
k=C.b.t((o-s-l)/(1-l),0,1)
j=s+k*k*(3-2*k)
m=m||s>0?1:Math.min(1,j)
t.push(new B.akA(q>0&&s===0,m,j))}i=d7?t[4].b:0
h=d7?0:A.po(r,1.6,1.95)
g=new A.bs3(c8)
f=d7?g.$1(D.qB):g.$1(D.qz)+(g.$1(D.qA)-g.$1(D.qz))*h
m=C.c.eG(t,0,new A.bs1(c8))
x=i*x
e=-(g.$1(D.mY)+v+(m+x)+v+f)/2
d=d3*(w*0.72)*0.8
a0=new A.bs4(c8,c9,d,d0,d5)
a1=new A.bs0(C.c.v9(t,new A.bs2()))
a0.$3(D.mY,e,d4)
e+=g.$1(D.mY)+v
for(q=t.length-1,m=u.a,k=c9.a,a2=1-d5,a3=i>0,a4=d4*i,a5=a4*a2,a4*=d5;q>=0;--q){a6=t[q]
j=a6.c
a7=a6.b
a8=a6.a
if(a7>0){a9=C.b.t((d2/Math.pow(10,q)-6)/20,0,1)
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
c7=C.b.t(c4+(c6-c5)/2-b9,0,c6)
J.ai(k.save())
b9=c8.b
k.translate(e+a7*b9-b9/2,d-w*0.72/2-(c4-c7/2))
k.scale(1,(c6-c7)/(w*0.72))
b9=m[c3]
c5=d0.f
c5===$&&B.b()
k.translate(-b9.b.a/2,w*0.72/2-c5)
c5=d4*c2
u.MI(c9,c3,c5*b3*a2,c5*Math.max(d5,b7))
k.restore()}e+=a7*c8.b}if(q===3&&a3){J.ai(k.save())
a9=d0.f
a9===$&&B.b()
k.translate(e,d-a9)
u.MI(c9,10,a5,a4)
k.restore()
e+=x}}e+=v
if(d7)return a0.$3(D.qB,e,d4)
a0.$3(D.qz,e,d4*(1-h))
a0.$3(D.qA,e,d4*h)},
aY(d){return d.b!==this.b||d.c!==this.c||!J.k(d.d,this.d)}}
A.a_T.prototype={
ap(){this.aO()
$.ci.cz$.a.N(0,this.gdf())},
i(){$.ci.cz$.a.O(0,this.gdf())
this.aj()}}
A.a_U.prototype={
i(){var x=this,w=x.aX$
if(w!=null)w.T(x.gdM())
x.aX$=null
x.avs()},
bK(){this.cb()
this.c5()
this.dN()}}
A.MA.prototype={
ga_J(){var x,w=this,v=!1
if(w.d.gyn()){x=w.e
A:{if(D.cq===x){v=w.y
break A}if(D.dQ===x){v=w.f===D.ea
break A}break A}}return v},
gYy(){if(this.r==null){var x=this.e
x=x===D.jg||x===D.jh}else x=!0
return x},
z5(d){var x=this
if(d===x.d)return x.Wu()
x.d=d
if(!d.gyn())x.y=!1
x.acX()
if(x.x){x.x=!1
x.a6T()}else x.b.yk(d.dx)
x.R()},
a6T(){$.c6.ok$.push(new A.aBn(this))
return null},
bbe(){if(this.x)return
this.x=!0
this.R()},
Wu(){if(!this.x)return
this.x=!1
this.R()},
f8(d){var x,w=this,v=w.e
if(d===v&&w.r==null)return
x=d===D.cq&&v!==d
w.e=d
w.acX()
w.R()
if(x)w.a6T()},
acX(){this.r=this.f=null
this.z=!1},
u9(){var x=this
if(x.r!=null){x.r=null
x.R()}else if(x.x)x.Wu()
else if(x.e!==D.cq)x.f8(D.cq)
else return!1
return!0},
bdM(){this.y=!this.y
this.R()},
sa0F(d){if(d===this.z)return
this.z=d
this.R()},
mY(d){var x,w,v,u=this
if(u.e!==D.dQ||d===u.f)return
x=u.f
u.f=d
if(d===D.eG){w=u.d.p1
v=B.cT(new B.oz(new B.ar(w,new A.aBp(),B.ah(w).j("ar<1,a6?>")),y.dH))
if(v!=null)u.b.fv(v,1.15)}else if(x===D.eG)u.b.yk(u.d.dx)
u.R()},
bel(d){var x=d.e
if(x!=null)this.b.fv(x,1.6)},
gaiG(){var x,w=this.w
A:{x=null
if(w!=null){x=this.a.aiF(w,this.d)
break A}break A}return x},
grz(){var x,w,v,u,t,s,r,q,p=this,o=null,n=p.e===D.dQ&&p.f===D.eG,m=new B.a8(p.d,n,p.w)
if(m.k(0,p.as))return p.at
p.as=m
x=B.a([],y.u)
for(w=p.d.dy,v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u){t=w[u]
x.push(new A.pR(t.a,t.b,t.c,!1,o))}if(n)for(w=p.d.p1,v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u){s=w[u]
r=s.e
if(r!=null)x.push(new A.pR(s.a,r,o,!1,new A.aBo(p,s)))}q=p.gaiG()
if(q!=null){w=p.w
w.toString
x.push(new A.pR(w,q.a,o,!0,o))}return p.at=x},
i(){this.Q=!0
var x=this.c
x.W$=$.aj()
x.L$=0
this.bv()}}
A.MB.prototype={
Z(){return new A.UV(new B.bg(null,y.z),D.DU,B.t0(!0,"P\xe1gina de las eras",!1,C.wC),B.d6(!0,"Todas las eras",!0,!0,null,null,!1))},
baF(){return this.z.$0()},
an4(d){return this.Q.$1(d)},
vk(){return this.as.$0()},
amn(d){return A.c9q().$1(d)}}
A.UV.prototype={
gnv(){var x,w,v,u,t=this,s=t.d
if(s===$){x=t.a.e
w=$.aj()
v=C.h.t(0,-85,85)
u=C.h.t(1,1,24)
t.d!==$&&B.ag()
s=t.d=new A.Ms(x,C.j,C.j,new B.b_(null,w,y.eJ),new A.RB(new B.e4(v,0,u),D.k2,D.Dh,w),w)}return s},
gqf(){var x=this.f
return x===$?this.f=new A.O9(new A.b5O(this),B.aI(y.B),C.ib,$.aj()):x},
gG2(){var x=this.r
return x===$?this.r=new A.a46(this.a.c,B.aI(y.q)):x},
ap(){var x=this
x.aO()
$.a9.aw$.d.a_(x.ga8R())
x.gnv().y.a_(x.ga7_())
x.Au()},
aP(d){var x,w=this
w.aZ(d)
if(w.a.r&&!d.r)$.a9.ok$.push(new A.b6q(w))
x=!1
if(!w.a.f.a.k(0,d.f.a))if(!w.z){x=w.w
x=x==null?null:x.d.a==="hoy"
x=x===!0}if(x)++w.ch},
i(){var x,w=this
$.a9.aw$.d.T(w.ga8R())
w.dx.i()
x=w.cy
if(x!=null)x.aA()
x=w.go
if(x!=null)x.aA()
x=w.k3
if(x!=null)x.aA()
w.id.i()
w.gG2().i()
x=w.w
if(x!=null)x.i()
x=w.gqf()
x.z=!0
x.bv()
x=w.gnv()
x.y.T(w.ga7_())
x.i()
w.aj()},
Au(){return this.aN2()},
aN2(){var x=0,w=B.D(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$Au=B.E(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:m={}
s.cy=B.bD(C.jb,s.gaGz())
m.a=m.b=m.c=null
u=4
k=m
x=7
return B.t(A.bxP(s.a.c),$async$Au)
case 7:r=k.c=e
m.b=C.c.XQ(r.a,new A.b65())
q=m.a=s.Uw(r)
u=2
x=6
break
case 4:u=3
l=t.pop()
m=s.a7M()
v=m
x=1
break
x=6
break
case 3:x=2
break
case 6:if(s.c==null||s.w!=null){x=1
break}o=s.cy
if(o!=null)o.aA()
o=s.c
o.toString
n=B.R(o,C.B,y.l).w.ax
s.a.an4(null)
if(q.a!=="ultima-glaciacion")s.gG2().a6d(q.as)
if(n){o=s.gnv()
q=q.dx
o.jC(new B.e4(C.b.t(q.a,-85,85),C.b.F(q.b+180,360)-180,C.h.t(1,1,24)))
s.cy=B.bD(C.nO,s.ga6n())}s.P(new A.b66(m,s,n))
q=s.a
q.toString
o=s.c
o.toString
q.amn(B.a([A.yS(o,m.a)],y.g)).cd(new A.b67(s),y.H)
case 1:return B.B(v,w)
case 2:return B.A(t.at(-1),w)}})
return B.C($async$Au,w)},
a7M(){var x,w=this
if(w.c==null||w.w!=null)return
x=w.cy
if(x!=null)x.aA()
w.a.an4(new A.b62(w))},
Uw(d){var x=new A.b6m(d),w=x.$1(this.a.x)
x=w==null?x.$1("ultima-glaciacion"):w
return x==null?C.c.LZ(d.a,new A.b6l()):x},
aef(){var x,w=this
if(w.x)x=w.y||w.w.d.a==="hoy"
else x=!1
if(x)w.a6o()},
a6o(){var x,w=this
if(w.c==null||w.z)return
x=w.cy
if(x!=null)x.aA()
w.P(new A.b6k(w))
w.a.baF()},
aDX(){var x,w=this
if(w.c==null)return
w.dx.bA()
x=w.w
if(x.d.a==="hoy")x.z5(w.Uw(x.a))
else w.QT()
w.af8()},
af8(){var x,w,v=this,u=v.w,t=u.d,s=u.e,r=u.x,q=u.r
if(!v.a.r||t.a==="hoy")return
x=s!==D.cq||r||q!=null
w=new B.Xn(t.a,x)
if(w.k(0,v.db))return
if(x&&!v.dx.gbG())v.dx.bA()
v.db=w
v.a.y.$1(w)},
aFu(){var x=this,w=x.gnv().y.a,v=w!=null
if(v?w.f>0:x.Q)x.QT()
if(v!==x.Q)x.P(new A.b5S(x,v))},
QT(){var x,w,v,u,t,s,r,q,p,o=this
if(o.as)return
o.P(new A.b64(o))
x=o.w
w=x.a
v=x.d
o.gG2().aog(w,v)
u=o.a
u.toString
t=B.a([],y.g)
for(s=w.a,r=s.length,q=0;q<s.length;s.length===r||(0,B.p)(s),++q){v=s[q]
p=o.c
p.toString
t.push(A.yS(p,v))}u.amn(t)},
ab6(d){var x,w=this
if(w.c==null)return
x=w.w
x.toString
if(d&&x.d.a==="hoy"){x.z5(w.Uw(x.a))
w.P(new A.b68(w))
w.cy=B.bD(C.nO,w.ga6n())
return}w.P(new A.b69(w,d))
w.aef()},
aTZ(){return this.P(new A.b6j(this))},
ayy(){this.P(new A.b5P(this))
var x=this.gnv().b
if(x!=null)x.qm()},
aE0(){var x,w=this
if(w.ay)return
w.ay=!0
x=w.cy
if(x!=null)x.aA()
w.a.vk()},
aSX(d){var x
if(d.a==="hoy")this.aE0()
else{x=this.cy
if(x!=null)x.aA()
this.w.z5(d)}},
aE4(d){return this.w.f8(d)},
aE9(d){var x=this.w
return x.f8(d===x.e?D.cq:d)},
aE2(d,e){var x=!1
if(e instanceof B.h0)if(e.b.k(0,C.cV)){x=this.w
x=x==null?null:x.u9()
x=x===!0}if(x)return C.b2
return d.giw()?this.a8V(d,e):C.aC},
a8V(d,e){if(!this.Q||!(e instanceof B.h0)||!$.bUb().v(0,e.b))return C.aC
this.gnv().Dy()
return C.b2},
aKJ(){return B.iy(new A.b63(this))},
aNF(d){var x
this.dy=$.a9.aw$.d.c
x=this.w
x.r=d
x.R()},
aE_(){var x,w,v=this,u=v.w,t=u.a,s=u.d,r=u.r,q=u.x,p=u.gYy()
v.af8()
if(v.as)v.gG2().aog(t,s)
if(p!==v.fx){v.fx=p
v.fy=!1
x=v.go
if(x!=null)x.aA()
v.go=!p?null:B.bD(C.fb,new A.b5V(v))}if(q!==v.k1){v.k1=q
v.k2=!1
x=v.k3
if(x!=null)x.aA()
x=!q
v.k3=x?null:B.bD(new B.aN(3e5),new A.b5W(v))
if(x)v.a6m(v.id)}x=v.ax
if(x!=null&&x!==s)v.ax=null
w=r!=null
if(w===v.fr)return
v.fr=w
if(w)return
v.a6m(v.dy)
v.dy=null},
a6m(d){$.a9.ok$.push(new A.b61(this,d))
return null},
n(d){var x=this,w=null,v=x.w
return B.z0(!1,B.fB(C.ab,!0,w,v==null?w:B.by(new A.b6p(x,v)),C.x,C.C,0,w,w,w,w,w,C.d5),w,!0,w,x.dx,w,x.gaE1(),w)},
aE5(d,e,f){var x,w=this,v=null,u=e.a,t=e.d,s=e.r,r=e.x,q=A.yS(d,t),p=B.a79(),o=w.k2,n=s==null,m=!n||r,l=B.aL(C.I,w.aE6(e,f),C.p,C.am,v),k=B.nn(C.aH,!r?C.a4:new A.MD(u.a,t,f,w.gTl(),e.gb2v(),v),C.d3,!0,v,!1)
if(n)n=C.a4
else{n=s.a
n=new A.Ed(A.yS(d,t),new A.Kh(s,t,u,new A.b6a(e),v),new B.ax(n,y.O))}n=B.nn(C.aH,n,C.dj,!0,v,!1)
if(w.as){x=t.a==="hoy"?"Aqu\xed y ahora":"Hace "+A.K0(t.y)
x=t.b+". "+x}else x=""
return new A.Ed(q,B.fo(B.aL(C.I,B.a([new B.mb(o,new A.a33(m,l,v),v),k,n,new A.aaG(x,v)],y.p),C.p,C.am,w.e),v,p),v)},
aE6(d,e){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l={}
l.a=l.b=null
l.b=d.a
l.a=d.d
x=d.e
w=d.gYy()
if(x===D.cq)v=n.as||n.Q
else v=!1
u=new A.b6e(v)
t=n.gnv()
s=B.a([new A.a4h(t,D.b0p),new B.fQ(u.$1(new A.b6b(n,d,e)),D.b0u)],y.p)
r=e.a
if(B.b8(r)!==C.D)s.push(new B.fQ(B.nn(C.aH,x===D.dQ?new A.aaN(e,m):C.a4,C.dj,!0,m,!1),D.b0k))
s.push(A.a4g(6,B.cX(!1,!1,n.aE7(d,e),m,m,m,m,!1,m,m,m,n.gaKU(),m,!0),m))
s.push(new B.fQ(u.$1(new A.b6c(e)),D.b0A))
if(n.Q&&!w)s.push(B.eZ(B.fq(C.a2,m,C.aB,!0,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,t.gYo(),m,m,m,m,m,m),C.eV,D.b0y,m,m,m))
t=x===D.dQ
if(t)s.push(n.a7U("hoja",e.gnl()))
s.push(n.a7U("vistas",e.lL(x)))
if(n.at)q=new A.Ef("No se ha podido dibujar el planeta. Los animales, el mar y la historia s\xed se pueden ver.",15,!0,n.gaTY(),m)
else q=!n.x&&n.z?D.aa3:m
if(q!=null){p=!w
o=q}else{o=m
p=!1}if(p)s.push(new A.P0(e,x,!1,o,D.QS))
if(t&&n.x&&!n.at&&n.ax!=null)s.push(new A.P0(e,x,!0,new A.mW(n.gqf(),A.bIB(!0,n.ga38()),m),D.b0w))
s.push(A.a4g(5,u.$1(new A.b6d(l,n,e)),m))
u=D.awu.h(0,x)
s.push(A.a4g(4,n.aDY(d,e),u))
l=x===D.jh?l.a.ch:C.C
s.push(new A.a9u(e,l,d.z&&w,C.QU))
if(!(B.b8(r)===C.D||B.b8(r)===C.y)){l=e.gj_()
s.push(B.fC(A.a4g(2,new B.be(C.aq,m,m,n.ab9(new A.mW(n.gqf(),new A.Kf(d.gani(),n.id,m,m),m),D.ayo),m),m),D.b0s,l))}l=B.b8(r)===C.D||B.b8(r)===C.y?n.id:m
s.push(A.a4g(3,n.ab9(new A.a48(e,x,n.gaE8(),d.gani(),l,m),F.Jt),"Qu\xe9 mirar"))
return s},
ab9(d,e){var x=this.as
return new A.tc(!x,new A.a49(x,e,d,null),null)},
a7U(d,e){return B.fC(B.cb(new A.mW(this.gqf(),C.du,null),!0,null),new B.ax(d,y.O),e)},
aE7(d,e){var x=this,w=d.d.a===x.CW?x.cx:D.DU,v=x.ch,u=x.gnv(),t=x.a.c,s=d.d,r=e.a0j(d.e),q=d.d.a==="hoy"?x.a.f:null,p=d.ga_J(),o=x.as?d.grz():D.uu,n=x.gqf(),m=!x.fy&&!x.k2
return new B.cv(new A.Mr(u,t,w,s,r,q,p,o,n,m,d.gYy(),new A.b6g(x),new A.b6h(x),new A.b6i(x),new B.ax(v,y.a)),null)},
aDY(d,e){var x,w,v,u,t,s=this,r=null,q=d.d,p=d.e,o=d.a
A:{x=D.cq===p
if(x)w=!(s.as||s.Q)
else w=!1
if(w){w=C.a4
break A}if(x){w=s.as
v=s.a.w
u=s.gqf()
t=s.x&&!s.at&&s.ax!=null?A.bIB(!1,s.ga38()):r
t=new A.tc(!w,new A.Mv(d,e,v,u,t,r),r)
w=t
break A}if(D.jg===p){w=new A.Ki(q,o,e,s.gaax(),new A.b5Q(d),r)
break A}if(D.jh===p){w=new A.a9F(q,s.aFC(q),o,e,s.gaax(),new A.b5R(d),r)
break A}if(D.dQ===p){w=new A.aaO(q,o.ahI(q),e,s.a.w,d.gN4(),d.gbek(),s.gaE3(),s.gTl(),d.c,r)
break A}w=r}return B.nn(C.aH,new B.fQ(w,new B.ax(new B.j(p,w instanceof B.ae),y.gN)),C.dj,!0,r,!1)},
aFC(d){var x,w,v=this.a.d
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
break A}return new B.oK("F\xf3siles marinos \xb7 PBDB",new B.j6(new A.b6_(v,w),new A.b60(this,w,d),"PBDB",null,y.hc),null)}}
A.MD.prototype={
Z(){return new A.UX(B.t0(!0,"Todas las eras",!1,C.fA),B.J(y.d,y.bo))}}
A.UX.prototype={
I6(d){var x=this.e,w=x.h(0,d)
if(w==null){w=B.d6(!0,"L\xe1mina de "+d.c,!0,!0,null,null,!1)
x.u(0,d,w)
x=w}else x=w
return x},
ap(){this.avx()
$.a9.ok$.push(new A.b6P(this))},
i(){var x,w,v,u=this
for(x=u.e,x=new B.d7(x,x.r,x.e);x.p();){w=x.d
v=w.ax
if(v!=null)v.aG()
w.bv()}x=u.f
if(x!=null)x.i()
u.d.i()
u.avw()},
d4(){},
gQ1(){var x=this.a.e,w=x.a,v=x.b.aR(new B.i(0,0,0+w.a,0+w.b))
return v.c-v.a>Math.max(v.d-v.b,560)?6:3},
aEb(d,e){var x,w,v=this,u=$.ee.c2$
u===$&&B.b()
u=u.a
x=B.G(u).j("aw<2>")
if(!(new B.aw(u,x).v(0,C.dX)||new B.aw(u,x).v(0,C.em)))u=new B.aw(u,x).v(0,C.dW)||new B.aw(u,x).v(0,C.ek)||new B.aw(u,x).v(0,C.dY)||new B.aw(u,x).v(0,C.en)
else u=!0
if(u)return C.aC
w=e.b
A:{if(C.cV.k(0,w)){u=v.a.r
break A}if(C.bs.k(0,w)){u=new A.b6H(v)
break A}if(C.bt.k(0,w)){u=new A.b6I(v)
break A}if(C.c3.k(0,w)){u=new A.b6J(v)
break A}if(C.c2.k(0,w)){u=new A.b6K(v)
break A}u=null
break A}if(u==null)return C.aC
if(!(e instanceof B.hP))u.$0()
return C.b2},
GL(d){var x,w,v,u,t,s=this.a
s.toString
x=s.c
w=C.c.hE(x,new A.b6G(this))
v=w<0?C.c.d5(x,s.d):w+d
if(v<0||v>=x.length)return
u=this.I6(x[v])
u.bA()
t=u.e
if(t!=null)B.qB(t,0.5,C.er,C.b9,C.t)},
n(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g="Todas las eras",f=i.a
f.toString
x=f.e
w=x.a
v=B.b8(w)===C.D
u=B.b8(w)===C.D||B.b8(w)===C.y
t=x.b
s=x.gd0()
r=x.gdX()
q=v?D.aDc:new B.j(s,20)
p=q.a
o=v?10:18*r
w=A.yS(d,f.d)
w=B.bf(B.am(h,h,h,new A.fH(g,w.zy(v?26:30,1.2),!1,!1,h),!1,h,h,h,!1,h,!1,h,h,!0,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h),1)
n=v?24:26
m=y.p
l=B.au(B.a([w,new A.ady(f.r,n,h)],m),C.r,C.f,C.i,0,h)
n=t.a+p
if(u)f=v?6:0
else f=x.gai6()
w=u?10:0
k=t.c+p
j=v?8:16*r
return B.z0(!1,B.am(h,h,h,B.hv(new A.Eq(B.S(B.a([new B.a3(new B.Q(n+f,t.b+w,k,0),l,h),B.bf(i.b0f(new B.Q(n-3,o-3,k-3,t.d+q.b-3),j-6),1)],m),C.F,h,C.f,C.i,0,C.k),h),D.zT,!0),!0,h,h,h,!1,h,!0,h,h,h,h,h,h,h,h,h,h,h,h,g,h,h,h,h,h,h,!0,h,h,h,h,h,h,h,h,h,h,h,h,h,!0,h,h,h,h,h,h,h,h,h),h,!0,h,i.d,h,i.gaEa(),h)},
b0f(d,e){return B.by(new A.b6N(this,d,e))}}
A.b7t.prototype={}
A.Hw.prototype={
n(a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0={}
a0.a=null
x=e.d
w=x.b
v=x.e
a0.a=v
u=B.R(a1,C.B,y.l).w.ax
t=x.a.a
s=B.b5(t[5])
r=x.d/0.84
q=v?4:t[6]*w
p=new A.b1J(a0)
o=e.c
n=o.cy
if(n==null)n=o.CW
m=B.a([o.ga0l().B(0.72),o.ga0l().B(0)],y.W)
l=e.e?B.di(C.l,2):d
k=a0.a
j=k?C.r:C.q
i=t[8]
h=e.f&&!u?1.08:1
g=u?C.t:C.ch
h=B.bf(new B.a3(new B.Q(0,i*w,0,0),B.Fi(C.R,B.yd(C.R,new A.Ee("assets/eras/g"+C.e.f9(""+o.as,3,"0")+".webp",r,d),C.fR,g,h),r,r,r,r),d),1)
g=t[3]*w
i=k?q:q/2
t=t[1]
k=k?C.r:C.q
f=x.f.h(0,o)
f.toString
f=p.$4(o.c,f,x.w,1)
if(a0.a)a0=A.c8v(o)
else a0=o.a==="hoy"?"Aqu\xed y ahora":"Hace "+A.K0(o.y)
o=y.p
return new B.a3(C.B2,new B.bm(new B.av(d,d,d,s,d,new B.cC(C.a8,C.a7,C.m,n,D.ao7,d),C.z),C.a1,new B.bm(new B.av(d,d,l,s,d,new B.hl(D.xm,1,C.m,d,0,m,D.arx,new A.ap3(D.xm)),C.z),C.a1,B.S(B.a([h,new B.a3(new B.Q(q,g,i,t*w),B.S(B.a([f,p.$4(a0,x.r,x.x,-1)],o),k,d,C.f,C.i,g,C.k),d)],o),j,d,C.f,C.i,0,C.k),d),d),d)}}
A.ady.prototype={
n(d){return B.ca(new A.b2r(this),null,"Cerrar",44,null,!1,this.c,24,C.an,null)}}
A.a_W.prototype={
ap(){this.aO()
$.ci.cz$.a.N(0,this.gdf())},
i(){$.ci.cz$.a.O(0,this.gdf())
this.aj()}}
A.Eq.prototype={
n(d){return B.fo(this.c,null,$.bSQ())}}
A.aDJ.prototype={
awD(a2,a3,a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null,a1=a5.r
a1.toString
x=Math.ceil(Math.max(0.45,3*Math.max(a3.a,a3.b))*a1*a4)
w=B.a([],y.eg)
for(v=a2.length,u=d.a,t=2*x,s=0,r=0,q=0,p=0,o=0;o<a2.length;a2.length===v||(0,B.p)(a2),++o,s=h){n=a2[o]
m=n.a
l=new B.e7(new B.cZ(n.b,a0,a0,C.ar,a0,a0,a0,a0,a0,a0,a5),C.af,C.W,new B.fU(1),a0,a0,a0,a0,C.ai,a0)
l.cU()
w.push(l)
n=C.b.F(m.a*a4,1)
k=C.b.F(m.b*a4,1)
j=C.b.bV(l.b.c*a4)+1+t
i=C.b.bV(l.b.a.c.gb2()*a4)+1+t
if(s>0&&s+j>2048){r+=q
s=0
q=0}h=s+j
n=-(x+n)/a4
k=-(x+k)/a4
g=l.b
u.push(new B.akP(new B.i(s,r,h,r+i),new B.y(g.c,g.a.c.gb2()),new B.i(n,k,n+j/a4,k+i/a4)))
q=Math.max(q,i)
p=Math.max(p,h)}f=new A.aDL(d,a4,w)
e=new B.y(p,r+q)
v=A.bJ0(e,f)
d.b!==$&&B.aR()
d.b=v
a1=A.bJ0(e.a3(0,0.25),new A.aDK(e,a3,a1,a4,f))
d.c!==$&&B.aR()
d.c=a1
for(a1=w.length,o=0;o<w.length;w.length===a1||(0,B.p)(w),++o)w[o].i()},
MI(d,e,f,g){var x,w,v,u,t,s,r,q={}
q.a=null
x=this.a[e]
w=x.a
q.a=x.c
q=new A.aDM(q,d)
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
A.O9.prototype={
Sp(){var x=this
if(x.y||x.z)return
x.y=!0
$.c6.ok$.push(new A.aGD(x))},
i(){this.z=!0
this.bv()}}
A.mW.prototype={
aU(d){var x=new A.VY(this.e,null,new B.bd(),B.aD())
x.aT()
x.sbc(null)
return x},
b6(d,e){var x=this.e
y.gP.a(e).sb1m(x)
return x}}
A.VY.prototype={
sb1m(d){var x=this,w=x.J
if(d===w)return
if(w.x.O(0,x))w.Sp()
x.J=d
x.aS()},
a1(d,e){var x
this.hv(d,e)
x=this.J
x.x.N(0,this)
x.Sp()},
aG(){var x=this.J
if(x.x.O(0,this))x.Sp()
this.lc()}}
A.a60.prototype={
amd(){var x,w,v=this,u=v.f
if(u.length===0||v.ay)return
if(v.at!=null){x=v.ax
w=C.c.gba(u).at
w.toString
w=x!==w
x=w}else x=!0
if(x)v.at=v.aM9(C.c.gba(u))
v.ay=v.at!=null
$.a9.ok$.push(new A.aGG(v))},
aM9(d){var x,w,v,u,t,s,r,q,p,o=d.at
o.toString
if(o<=0)return null
x=d.ax
x.toString
w=o+x/2
o=d.Q
o.toString
v=o+x
for(o=this.as,x=o.length,u=null,t=null,s=0,r=0;r<o.length;o.length===x||(0,B.p)(o),++r){q=o[r]
p=this.V3(q,d)
if(p==null)continue
if(p<w){if(p>=s){s=p
u=q}}else if(p<v){v=p
t=q}}return new B.aku(t,u,(w-s)/(v-s))},
V3(d,e){var x,w=$.a9.aw$.x.h(0,d),v=w==null?null:w.gaa()
if(v==null)return null
x=B.wq(v)
x.toString
w=e.at
w.toString
return w+v.b9(x).a0h().a[1]},
aUD(d,e,f){var x,w,v,u,t,s,r,q=this
if(!q.ay)return
q.ay=!1
x=q.at
w=x.b
v=x.a
u=x.c
t=w==null?0:q.V3(w,d)
if(v==null){s=d.ax
s.toString
r=f+s}else r=q.V3(v,d)
if(t==null||r==null)return
s=d.ax
s.toString
q.ax=d.at=C.b.t(t+(r-t)*u-s/2,e,f)
$.a9.ok$.push(new A.aGF(q))},
X0(d,e,f){var x=$.aj()
x=new A.agM(this,C.k5,d,e,!0,null,new B.b_(!1,x,y.d_),x)
x.P4(e,null,!0,f,d)
x.P5(e,null,0,!0,f,d)
return x}}
A.agM.prototype={
oY(d,e){this.W.aUD(this,d,e)
return this.a2g(d,e)}}
A.bif.prototype={
bch(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=$.n(),h=B.a([],y.v)
for(x=j.a,w=x.length,v=0,u=0,t=0,s=0,r="";j.abl();){q=j.b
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
q=p}else if(r.length===0||r==="Z"||r==="z")throw B.u(B.cN("N\xfamero sin orden",x,q))
m=r.charCodeAt(0)>=97
l=m?v:0
k=m?u:0
if("M"===r||"m"===r){v=l+j.nx()
u=k+j.nx()
h.push(new B.ao(v,u))
r=m?"l":"L"
s=u
t=v
continue}if("L"===r||"l"===r){v=l+j.nx()
u=k+j.nx()
h.push(new B.a5(v,u))
continue}if("C"===r||"c"===r){q=j.nx()
p=j.nx()
o=j.nx()
n=j.nx()
v=l+j.nx()
u=k+j.nx()
h.push(new B.cJ(l+q,k+p,l+o,k+n,v,u))
continue}if("Z"===r||"z"===r){h.push(new B.bC())
u=s
v=t
continue}throw B.u(B.cN("Orden desconocida: "+r,x,q-1))}return new B.aa(i.r,C.n,null,null,h)},
gli(){var x=this.b,w=this.a
return x<w.length?w.charCodeAt(x):0},
gayB(){return this.gli()>=48&&this.gli()<=57},
abl(){var x,w,v,u=this.a,t=u.length
for(;;){x=this.b
w=x<t
v=!0
if((w?u.charCodeAt(x):0)!==32)if((w?u.charCodeAt(x):0)!==44)if((w?u.charCodeAt(x):0)>=9)v=(w?u.charCodeAt(x):0)<=13
else v=!1
if(!v)break
this.b=x+1}return w},
nx(){var x,w,v,u,t,s,r,q,p,o=this,n={}
o.abl()
x=o.b
w=o.gli()
if(o.gli()===43||o.gli()===45)++o.b
n.a=n.b=0
v=new A.big(n,o)
u=o.a
t=u.length
for(;;){s=o.b
r=s<t
if((r?u.charCodeAt(s):0)>=48)s=(r?u.charCodeAt(s):0)<=57
else s=!1
if(!s)break
v.$0()}q=0
if(o.gli()===46){++o.b
for(;;){s=o.b
r=s<t
if((r?u.charCodeAt(s):0)>=48)s=(r?u.charCodeAt(s):0)<=57
else s=!1
if(!s)break
v.$0();++q}}if(n.a===0)throw B.u(B.cN("Falta un n\xfamero",u,x))
p=o.aEw()-q
if(p<0)n.b=n.b/Math.pow(10,-p)
if(p>0)n.b=n.b*Math.pow(10,p)
u=n.b
return w===45?-u:u},
aEw(){var x,w,v,u,t,s,r,q=this
if(q.gli()!==101&&q.gli()!==69)return 0;++q.b
x=q.gli()
if(q.gli()===43||q.gli()===45)++q.b
if(!q.gayB())throw B.u(B.cN("Exponente sin cifras",q.a,q.b))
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
A.a9A.prototype={
n(d){var x=null
return B.aL(C.I,B.a([new B.cv(B.bo(x,x,x,new A.apZ(this.c,this.e,x),C.G),x),new B.hg(new A.aT0(this),1.3,x)],y.p),C.p,C.am,x)}}
A.apZ.prototype={
a1(d,e){var x,w,v,u,t,s=this,r=null,q=s.b,p=q.length>=3,o=r,n=r
if(p){x=q[0]
o=q[1]
n=q[2]}else x=r
if(!p)throw B.u(B.aB("Pattern matching error"))
p=e.a
w=e.b
v=0+p
u=0+w
d.a.clipRect(B.b2(new B.i(0,0,v,u)),$.d4()[1],!0)
$.n()
t=B.m()
t.sae(B.br(C.j,new B.c(0,w),B.a([x,o,n,D.zi],y.W),D.uD,C.m,r))
d.b5(new B.i(0,0,v,u),t)
s.aW3(d,e)
s.aRK(d,p,s.c*1.3)},
aW3(d,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this.c*0.46,f=a0.b,e=f-g
for(x=B.b9(D.auC,0,y.ga),w=J.a1(x.a),x=x.b,v=new B.b1(w,x),u=d.a,t=a0.a+8,s=y.v;v.p();){r=v.c
r=r>=0?new B.j(x+r,w.gC()):B.V(B.ay())
q=r.a
p=r.b
o=p.a
n=p.c
r=$.n()
m=B.a([],s)
l=new B.aa(r.r,C.n,null,null,m)
m.push(new B.ao(0,f))
for(r=q*2,k=0;k<t;k+=8){j=k*n
j=new B.a5(k,e+g*(o+0.07*Math.sin(j+r)+0.035*Math.sin(j*3.1+q)))
m.push(j)
i=l.f
if(i!=null)j.az(i)
j=l.e
if(j!=null)j.a.delete()
l.e=null}r=new B.a5(t,f)
m.push(r)
m=l.f
if(m!=null)r.az(m)
r=l.e
if(r!=null)r.a.delete()
l.e=null
$.n()
r=new B.b3(C.H,C.M,C.O,C.P,C.L)
r.r=C.rg.B(p.b).gl()
h=r.Y()
r=l.e
u.drawPath((r==null?l.e=new B.c2(l.gbq().a.snapshot()):r).a,h)
h.delete()}},
aRK(a1,a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=Math.cos(0.19198621771937624),h=Math.sin(0.19198621771937624),g=B.a([],y.n),f=y.Y,e=B.a([],f),d=B.a([],f),a0=a2*i+a3*h
for(x=0;x<a0;x+=210)for(w=0;w<5;++w){v=D.Dn[w].a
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
j=B.jW(C.cL,f,v,m,null)
a1.fk(j,C.d1,B.m())
j.i()},
aY(d){return d.b!==this.b||d.c!==this.c}}
A.anQ.prototype={
a1(d,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=a0.a
if(e!==f.e){f.e=e
e=B.a([],y.Z)
for(x=0;x<2;++x)e.push(f.aW2(D.DL[x].c))
f.f=e}e=f.c.f
if(e.length!==0){e=C.c.gba(e).at
e.toString
w=e}else w=0
for(e=B.b9(D.DL,0,y.gY),v=J.a1(e.a),e=e.b,u=new B.b1(v,e),t=d.a,s=f.b;u.p();){r=u.c
r=r>=0?new B.j(e+r,v.gC()):B.V(B.ay())
q=r.a
p=r.b
o=p.c
n=p.b
m=s.gl()*p.a
for(r=o.a,l=o.b,x=0;x<3;++x){k=D.apz[x].a
j=k[0]
i=k[1]
h=k[2]
k=C.b.F(j.a+m*k[3],r)
g=C.b.F(j.b+m-w,l)
J.ai(t.save())
t.translate(k-r,w+g-l)
g=f.f[q]
$.n()
k=new B.b3(C.H,C.M,C.O,C.P,C.L)
k.r=C.l.B(n*h).gl()
k.d=C.a0
k.c=i*2
d.CV(D.aC_,g,k)
t.restore()}}},
aW2(d){var x,w,v,u,t,s,r=y.n,q=B.a([],r)
for(x=d.b,w=this.d+x*2,v=d.a,u=v*2,t=0;t<w;t+=x)for(s=0;s<this.e+u;s+=v)C.c.H(q,B.a([s,t],r))
return new Float32Array(B.dq(q))},
aY(d){return d.d!==this.d||d.c!==this.c||d.b!==this.b}}
A.a9E.prototype={
aU(d){var x=new A.YU(this,new B.bd(),B.aD())
x.aT()
return x},
b6(d,e){y.ec.a(e)
e.A=this
e.aS()
return e}}
A.YU.prototype={
gjf(){return!0},
cI(d){return new B.y(B.P(1/0,d.a,d.b),B.P(1/0,d.c,d.d))},
a1(b1,b2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8=this,a9="RenderBox was not laid out: ",b0=B.a([],y.x)
for(x=a8.A.r,w=x.length,v=0;v<x.length;x.length===w||(0,B.p)(x),++v){u=x[v]
t=$.a9.aw$.x.h(0,u)
s=t==null?null:t.gaa()
if(s instanceof B.O){t=B.c1(s.b9(a8),C.j)
r=s.fy
if(r==null)r=B.V(B.aB(a9+B.U(s).m(0)+"#"+B.bE(s)))
q=t.a
t=t.b
b0.push(new B.i(q,t,q+r.a,t+r.b))}}if(b0.length===0)return
p=a8.A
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
q=q.j("eD<1>")
j=y.G
i=1
h=0
for(;;){if(i>0){g=a8.fy
g=h<(g==null?B.V(B.aB(a9+B.U(a8).m(0)+"#"+B.bE(a8))):g).b}else g=!1
if(!g)break
g=a8.fy
f=C.b.t(h/(g==null?B.V(B.aB(a9+B.U(a8).m(0)+"#"+B.bE(a8))):g).b,0,1)
if(f<0.34)e=0
else e=f<0.72?1:2
g=new B.eD(o,0,3,q)
g.kz(o,0,3,k)
g=B.a4(g,j)
g.push(D.zi)
d=g[e]
a0=e+1
g=g[a0]
a1=D.uD[e]
a1=B.H(d,g,(f-a1)/(D.uD[a0]-a1))
a1.toString
a2=C.b.t(1-h/r,0,1)
a1=B.H(a1,C.l,C.c.ga6(D.Dn).a[2]*a2)
a1.toString
i=a8.b03(a1)
for(g=h!==0,d=t+h,a3=0;a3<=20;++a3){a0=a8.fy
a4=(a0==null?B.V(B.aB(a9+B.U(a8).m(0)+"#"+B.bE(a8))):a0).a*a3/20
a5=m.length
n.push(w+a4)
n.push(d)
m.push(o[2].B(i*a8.aW4(b0,a4,h)).U())
if(!g||a3===0)continue
a6=a5-20-1
a0=a5-1
C.c.H(l,B.a([a6-1,a6,a0,a6,a0,a5],x))}h+=36}b0=new Float32Array(B.dq(n))
x=new Int32Array(B.dq(m))
w=new Uint16Array(B.dq(l))
$.n()
a7=B.jW(C.cL,b0,x,w,null)
b1.gbZ().fk(a7,C.d1,B.m())
a7.i()},
aW4(d,e,f){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.A.f
for(x=d.length,w=1,v=0;v<d.length;d.length===x||(0,B.p)(d),++v){u=d[v]
t=n.fy
if(t==null)t=B.V(B.aB("RenderBox was not laid out: "+B.U(n).m(0)+"#"+B.bE(n)))
s=u.c
r=t.a-s<m?0:e-s
q=Math.max(u.b-f,f-u.d)
p=1-Math.pow(C.b.t(r/m,0,1),2)
o=1-Math.pow(C.b.t(q/m,0,1),2)
w*=1-p*p*(o*o)}return 1-w},
b03(d){var x,w,v,u,t,s=this.A.d[2],r=(C.o.r3()+0.05)/4.5,q=new A.bm7(d,s)
if(q.$1(0)<=r)return 0
for(x=0,w=1,v=0;v<8;++v){u=(x+w)/2
t=q.$1(u)>r?new B.j(u,w):new B.j(x,u)
x=t.a
w=t.b}return w*0.56}}
A.a9F.prototype={
n(d){return new A.Uu(this,new B.ax(this.c.a,y.O))}}
A.Uu.prototype={
Z(){return A.c3g()}}
A.Uv.prototype={
gaaq(){var x,w,v,u,t,s=this,r=s.d
if(r===$){x=B.J(y.aU,y.U)
for(w=y.z,v=0;v<4;++v)x.u(0,D.ul[v],new B.bg(null,w))
for(u=s.a.c.c.p3,t=u.length,v=0;v<u.length;u.length===t||(0,B.p)(u),++v)x.u(0,u[v],new B.bg(null,w))
s.d!==$&&B.ag()
s.d=x
r=x}return r},
ga64(){var x,w,v,u,t,s=this,r=s.f
if(r===$){x=B.J(y.T,y.U)
for(w=s.a.c.c.p3,v=w.length,u=y.z,t=0;t<w.length;w.length===v||(0,B.p)(w),++t)x.u(0,w[t],new B.bg(null,u))
s.f!==$&&B.ag()
s.f=x
r=x}return r},
gBM(){var x,w,v,u=this,t=u.r
if(t===$){x=u.gaaq()
x=B.a4(new B.aw(x,B.G(x).j("aw<2>")),y.U)
w=u.ga64()
C.c.H(x,new B.aw(w,B.G(w).j("aw<2>")))
v=A.bJy(x)
u.r!==$&&B.ag()
u.r=v
t=v}return t},
ap(){var x=this
x.aO()
x.gBM().a_(x.gaW5())
$.a9.ok$.push(new A.b47(x))},
aP(d){var x,w,v
this.aZ(d)
x=d.c.f
w=x.a
w=x.b.aR(new B.i(0,0,0+w.a,0+w.b))
x=this.a.c.f
v=x.a
v=x.b.aR(new B.i(0,0,0+v.a,0+v.b))
if(w.c-w.a!==v.c-v.a)this.gBM().amd()},
aW6(){var x,w=this,v=C.c.gba(w.gBM().f).at
v.toString
x=v>16
if(x===w.w)return
w.w=x
w.a.c.w.$1(x)},
i(){this.gBM().i()
this.aj()},
n(d){var x,w,v,u,t,s,r=this,q=null,p=r.a.c,o=p.c,n=p.f,m=d.ak(y.w).f.a.CW,l=n.a,k=l.b,j=C.c.gX(m),i=r.gBM(),h=B.eI(0,new A.a9A(m,i,k,q),q,0,0,0),g=B.b8(l)===C.D?200:400,f=r.e,e=B.a4(new B.aw(f,B.G(f).j("aw<2>")),y.U)
g=B.eI(0,new A.a9E(m,k,g,e,q),q,0,0,0)
e=n.ghs()
x=n.ghs()
l=B.b8(l)===C.D||B.b8(l)===C.y?78:104
w=y.p
l=B.a([new B.ae(q,e.b-Math.min(x.b,l),q,q)],w)
for(v=0;v<4;++v){u=D.ul[v]
t=A.c4H(o,u)
if(t!=null){e=r.gaaq()
x=e.h(0,u)
l.push(new A.aqm(t,r.a.c,e,r.ga64(),f,x))}}s=r.a.c.d
if(s!=null)l.push(B.cx(B.cs(q,s,C.x,q,D.T3,q,q,q,q,q,C.lq,q,q,q),q,q))
l.push(new B.ae(q,k*0.34,q,q))
return B.hv(new A.Eq(B.dn(new B.cv(B.aL(C.I,B.a([h,g,B.S(l,C.F,q,C.f,C.i,0,C.k)],w),C.p,C.aa,q),q),C.p,i,C.a2,q,q,C.yq,q,!1,C.Z),q),j,!0)}}
A.bs7.prototype={}
A.aqm.prototype={
n(c2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=this,b0=null,b1=a9.d,b2=b1.f,b3=b2.a,b4=B.b8(b3)===C.D,b5=b2.b,b6=b3.a,b7=b3.b,b8=0+b6,b9=0+b7,c0=b5.aR(new B.i(0,0,b8,b9)),c1=b2.ghs()
if(B.b8(b3)===C.D){x=b5.aR(new B.i(0,0,b8,b9))
w=b2.gd0()
b9=b5.aR(new B.i(0,0,b8,b9))
v=new B.Xs(x.a+w,Math.min(620,b9.c-b9.a-2*b2.gd0()))}else{x=b5.aR(new B.i(0,0,b8,b9))
w=b2.gd0()
b9=b5.aR(new B.i(0,0,b8,b9))
v=new B.Xs(x.a+w,Math.min(420,(b9.c-b9.a)*0.38))}b5=a9.c
u=b5.c
b8=B.ap(c2,C.w)
b8=b8==null?b0:b8.gam()
t=(b8==null?C.u:b8).a4(17)/17
s=b6-c1.ge9()
r=b4||s<=400?1:C.b.t(Math.max(2,C.b.b7(s,340)),1,Math.max(1,u.length))
q=s/r
p=b4?41:75
b6=B.a([],y.n)
for(o=0;o<r;++o)b6.push(C.h.F(o,2)*90)
b8=B.a([],y.e8)
for(b9=y.gf,o=0;o<r;++o)b8.push(B.a([],b9))
for(b9=B.b9(u,0,y.T),x=J.a1(b9.a),b9=b9.b,w=new B.b1(x,b9),n=43*t,m=128*t,b1=b1.e.b,l=q-26,k=c0.c-c0.a,j=(k-60)*0.88;w.p();){i=w.c
i=i>=0?new B.j(b9+i,x.gC()):B.V(B.ay())
h=i.a
g=i.b
i=b4?j:l
f=B.b8(b3)===C.D
e=b1.h(0,g.z)
e.toString
d=A.as_(g,e,1)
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
a3=C.c.d5(b6,C.c.bM(b6,C.dh))
b6[a3]=b6[a3]+(e+n+p)
a4=b8[a3]
a5=Math.min(q,Math.max(i,m))
a6=b4?C.h.F(h,2):C.b.F(h*0.618+0.2,1)
a4.push(new B.alf([g,new B.y(i,e),a6,h,a5]))}a3=new A.bs9(a9,p)
b1=b2.ghs()
b3=B.b8(b3)===C.D||B.b8(b3)===C.y?78:104
a7=Math.min(b1.b,b3)
b3=b5.b
b1=b3==null?b0:b3.c.length!==0
b3=a9.r.h(0,b5.a)
a8=new A.aqk(b5,C.b.t(k*0.046,32,56),b3)
b3=u.length===0
b5=b3?0.3:0.62
b6=c1.a
if(b4){b9=b3?90:20
if(b3)b1=0
else b1=b1===!0?13:26
b3=B.a([new B.be(C.aD,b0,b0,new B.ae(v.b,b0,a8,b0),b0)],y.p)
C.c.H(b3,new B.ar(b8,a3,y.dZ))
b1=new B.a3(new B.Q(b6,a7,c1.c,b9),B.S(b3,C.F,b0,C.f,C.i,b1,C.k),b0)}else{b1=B.a([B.cs(C.aD,new B.ae(v.b,b0,a8,b0),C.x,b0,b0,b0,b0,b0,b0,b0,new B.Q(v.a,a7,0,90),b0,b0,b6)],y.p)
for(b3=B.b9(b8,0,y.al),b6=J.a1(b3.a),b3=b3.b,b8=new B.b1(b6,b3),b9=a7-8;b8.p();){x=b8.c
x=x>=0?new B.j(b3+x,b6.gC()):B.V(B.ay())
w=C.h.F(x.a,2)
b1.push(B.cs(b0,a3.$1(x.b),C.x,b0,b0,b0,b0,b0,b0,b0,new B.Q(0,b9+w*90,0,20),b0,b0,q))}b1=B.au(b1,C.q,C.f,C.i,0,b0)}return new B.bw(new B.a7(0,1/0,b7*b5,1/0),b1,b0)}}
A.aqk.prototype={
n(d){var x,w,v,u,t=null,s=d.ak(y.w).f,r=this.c,q=D.awp.h(0,r.a)
q.toString
x=y.p
q=B.a([B.am(t,t,t,new A.fH(q,s.EM(this.d).f3(C.o,D.asm),!1,!0,t),!1,t,t,t,!1,t,!1,t,t,!0,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t)],x)
w=r.b
if(w instanceof A.yN){v=w.b
u=w.c
C.c.H(q,B.a([C.ca,B.z(v,t,t,t,t,t,s.zs(16),t,t,t,t),new A.wR(u,C.o,t)],x))}return E.LS(B.S(q,C.q,t,C.f,C.N,0,C.k),D.aY3,t)}}
A.ao9.prototype={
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
u=A.a12(w.ax)
t=B.ca(new A.bo4(r,u,v,x),s,w.c+", "+u,44,s,!1,new A.bo5(r,this),16,C.an,s)
if(B.R(d,C.B,y.l).w.ax)return t
return new B.hg(new A.bo6(r,t),1.3,s)}}
A.ag8.prototype={
aU(d){var x=new A.ag9(this.e,null,new B.bd(),B.aD())
x.aT()
x.sbc(null)
return x},
b6(d,e){var x=this.e
e.sb8Z(x)
return x}}
A.ag9.prototype={
sb8Z(d){if(d===this.J)return
this.J=d
this.aS()},
a1(d,e){var x,w,v,u,t=this
if(t.J){x=d.gbZ()
w=t.gD()
v=e.a
u=e.b
x.dB(new B.i(v,u,v+w.a,u+w.b).by(21),$.bUn())
t.hv(d,e)
d.gbZ().a.restore()}t.hv(d,e)}}
A.Hs.prototype={
aU(d){var x=new A.acg(this.e,this.f,this.r,null,new B.bd(),B.aD())
x.aT()
x.sbc(null)
return x},
b6(d,e){e.saqk(this.e)
e.ab=this.f
e.aK=this.r
return e}}
A.acg.prototype={
saqk(d){var x=this,w=x.J
if(d===w)return
if(x.y!=null)w.T(x.gdk())
x.J=d
if(x.y!=null)d.a_(x.gdk())
x.aS()},
gUI(){var x=C.b.F((this.J.gl()+this.aK)/this.ab,2),w=B.ez(D.azY,D.ayz,C.dP.av(x>1?2-x:x))
w.toString
return w},
aN(d){this.oC(d)
this.J.a_(this.gdk())},
aG(){this.J.T(this.gdk())
this.lc()},
a1(d,e){return this.hv(d,e.V(0,this.gUI()))},
dt(d,e){var x=this.gUI()
e.ek(x.a,x.b,0,1)},
de(d,e){return d.kL(new A.aZX(this),this.gUI(),e)}}
A.aaf.prototype={
n(d){var x,w,v,u,t,s,r=this,q=null,p=d.ak(y.w).f,o=B.b8(r.e.a)===C.D,n=B.a([],y.b)
for(x=r.c.p3,w=x.length,v=r.d.b,u=0;u<x.length;x.length===w||(0,B.p)(x),++u){t=x[u]
if(t.ax!=null&&v.h(0,t.z)!=null)n.push(t)}C.c.cl(n,new A.aVC())
w=B.a([],y.s)
for(v=x.length,u=0;u<x.length;x.length===v||(0,B.p)(x),++u){t=x[u]
if(t.ax==null)w.push(t.c)}if(o)s=0
else{x=B.ap(d,C.w)
x=x==null?q:x.gam()
s=170*C.b.t((x==null?C.u:x).a4(10),10,17)/10}x=B.b5(22)
v=o?D.a8I:D.a9j
return new B.bm(new B.av(q,q,q,x,q,new B.cC(C.a8,C.a7,C.m,p.a.CW,C.h6,q),C.z),C.a1,new B.a3(v,B.by(new A.aVD(r,o,s,n,w,p)),q),q)}}
A.ams.prototype={
n(d){var x,w,v,u,t=this,s=null,r=d.ak(y.w).f,q=t.w,p=q==null,o=t.c,n=o.ax,m=p?A.fy(n,2)+" m":A.a12(n)
n=o.c
x=y.p
w=B.S(B.a([new A.fH(n,r.Og(18,C.U).ed(D.DM),!1,!1,s),B.z(m,s,s,s,s,s,r.pY(13,D.XS).ed(D.DM),s,s,s,s)],x),C.q,s,C.f,C.N,0,C.k)
v=new A.pu(o,t.d,t.e,s)
o=t.f
u=new A.bk8(t,o===0?B.S(B.a([w,v],x),C.q,s,C.f,C.N,4,C.k):B.au(B.a([new B.ae(o,s,w,s),v],x),C.r,C.f,C.i,16,s))
A:{if(!p){q=B.ca(new A.bk6(u),s,n+", "+m,44,s,!1,q,8,C.an,s)
break A}q=u.$1(!1)
q=new B.k0(q,s)
break A}return q}}
A.a1Z.prototype={
n(d){var x,w,v,u,t,s,r=null,q=this.c,p=q.ax,o=this.d.b,n=o.h(0,q.z),m=o.h(0,"humano")
if(p==null||n==null||m==null)return C.a4
x=p<0.25
w=x?"junto a una moneda de 1 \u20ac":"junto a una persona"
o=d.ak(y.D)
if(o==null)o=C.d2
v=o.w.bl(d.ak(y.w).f.ot(13,D.Y5,C.ba))
u=A.as_(q,n,p)
t=x?D.aT_:A.as_(D.n1,m,1.75)
q=B.ap(d,C.w)
q=q==null?r:q.gam()
s=A.JS(w,v,1/0,q==null?C.u:q,!1).a.a
return B.am(r,r,r,new B.cB(!0,B.by(new A.aue(this,s<=170,u,t,w,v,x,m,n,s)),r),!0,r,r,r,!1,r,!1,r,r,r,r,r,r,r,!0,r,r,r,r,"Tama\xf1o comparado, "+w,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},
a2N(d){return new B.y(d.a/0.96,d.b/0.94)}}
A.adz.prototype={
n(d){var x=this.c
return B.k5(new B.bm(D.Tq,C.a1,B.cx(B.k5(D.a75,x*0.7),null,null),null),x)}}
A.wQ.prototype={
Z(){return new A.anB(new B.bg(null,y.z))},
i0(d,e){return this.d.$2(d,e)}}
A.anB.prototype={
aeo(d){var x,w=this,v=Math.max(d.gfz()-d.gkX(),0)>1,u=Math.max(d.gkW()-d.gfz(),0)>1,t=d.b
t.toString
x=t>1
if(v!==w.e||u!==w.f||x!==w.r)w.P(new A.bmK(w,v,u,x))
return!0},
n(d){var x,w=this
w.a.toString
x=new B.dU(new A.bmL(w),new B.dU(new A.bmM(w),B.AI(B.jI(d).WP(B.qb(C.uB,y.bN),!1),B.by(new A.bmN(w,!1))),null,y.bT),w.d,y.c)
if(!w.r)return x
return B.Gh(C.hE,x,new A.bmO(w,!1,new A.bmP()))}}
A.iZ.prototype={
S(){return"Chapter."+this.b}}
A.a2m.prototype={
n(d){var x,w,v,u,t,s,r=this,q=null,p=r.f,o=p.a,n=p.b.aR(new B.i(0,0,0+o.a,0+o.b)),m=n.c-n.a
p=C.b.t((n.d-n.b)*0.11,54,110)
x=r.c
A:{if(D.kS===x){w=d.ak(y.w).f
v=r.d
u=B.am(q,q,q,new A.fH(v.b,w.Nl(C.b.t(m*0.056,42,76),0.98),!1,!0,q),!1,q,q,q,!1,q,!1,q,q,!0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
t=B.z(v.d,q,q,q,q,q,w.ot(15,w.a.ay,C.ba),q,q,q,q)
v=B.a([u,C.cY,t,C.bg,new A.fH(v.e,w.zy(B.b8(o)===C.D?21:25,1.22),!1,!1,q),C.cZ,new A.m9(new A.hz(v.f,q,q,D.ej),q),new A.Uw(v.r,r.r===C.X,r.w)],y.p)
o=v
break A}if(D.r3===x){o=r.aYm(d)
break A}w=d.ak(y.w).f
n=r.aYl()
s=n.b
o=B.a([B.am(q,q,q,new A.fH(n.a,w.Nl(C.b.t(m*0.03,28,40),1.05),!1,!0,q),!1,q,q,q,!1,q,!1,q,q,!0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),C.bH],y.p)
if(s.length===0)o.push(D.axo)
else C.c.H(o,s)
break A}return new B.a3(new B.Q(0,0,0,p),B.S(o,C.q,q,C.f,C.i,0,C.k),q)},
aYl(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0=new A.avb(),a1=e.c
if(D.e9===a1){x=e.d
w=x.fr.e
v=w==null
u=v?d:w.a
x=B.a4(a0.$1(x.fx),y.k)
if(!v&&u!=null)x.push(new A.m9(new A.hz(w.d,"El d\xeda duraba "+A.fy(u,1)+" horas",d,w.e),d))
return new B.j("El mapa",x)}if(D.ea===a1){x=e.d
t=x.fr
s=t.b
v=B.a([],y._)
r=A.bst("Temperatura media",t.a,15,D.aIK,A.c9u())
if(r!=null)v.push(r)
r=s==null?d:s.c
r=A.bst("CO\u2082 en el aire",s,425,new B.j(0,Math.max(3000,(r==null?0:r)*1.05)),A.c9r())
if(r!=null)v.push(r)
r=A.bst("Ox\xedgeno en el aire",t.c,20.9,D.aCX,A.c9s())
if(r!=null)v.push(r)
v=B.a([new A.TH(v,d)],y.p)
C.c.H(v,a0.$1(x.go))
v.push(new A.m9(new A.hz(x.gyn()?"Los colores sobre el mar son la temperatura media del a\xf1o, la del aire en superficie, seg\xfan un modelo: Scotese y otros, 2021.":"Para esta \xe9poca no hay un mapa de la temperatura del aire, y por eso el globo no la pinta.",d,d,D.ej),d))
return new B.j("El aire y el calor",v)}if(D.f3===a1){x=B.a([],y.p)
v=e.d
t=v.k4
if(t instanceof A.hz)x.push(new A.m9(new A.hz(t.a,d,d,t.d),d))
q=A.bst("Nivel del mar",v.fr.d,0,D.aIE,A.c9t())
if(q!=null)x.push(new A.TH(B.a([q],y._),d))
return new B.j("El hielo y la altura del mar",x)}if(D.dB===a1){x=e.d
v=B.a4(a0.$1(x.fy),y.k)
p=x.ok
o=d
n=d
r=!1
if(p instanceof A.hz){m=p.b
o=p.a
n=p.d
x=D.aQi.v(0,x.a)}else{x=r
m=d}if(x){x=B.a([],y.p)
if(m!=null)x.push(new A.Cq(m,d))
x.push(new A.m9(new A.hz(o,d,d,n),d))
C.c.H(v,x)}return new B.j("El mar por dentro",v)}if(D.eF===a1){x=e.d
v=x.k1
r=v.length===0?"Lo verde":"Lo verde y la tierra firme"
x=B.a4(a0.$1(x.id),y.k)
if(v.length!==0){l=B.a([D.b33],y.p)
C.c.H(l,a0.$1(v))
C.c.H(x,l)}return new B.j(r,x)}if(D.f4===a1)return new B.j("Lo que lo cambi\xf3 todo",a0.$1(e.d.k2))
if(D.eG===a1){x=y.p
v=B.a([],x)
r=e.d
l=r.p1
if(l.length!==0)v.push(D.axp)
for(l=B.b9(l,0,y.bP),k=J.a1(l.a),l=l.b,j=new B.b1(k,l),i=e.x;j.p();){h={}
g=j.c
g=g>=0?new B.j(l+g,k.gC()):B.V(B.ay())
h.a=null
f=h.a=g.b
g=B.a([new A.Cq(f.a+", "+f.b,i[g.a]),new A.m9(new A.hz(f.c,d,d,f.d),d)],x)
if(f.e!=null)g.push(new A.WX(new A.vl("Ir all\xed",d,!1,d,new A.ava(h,e),d),d))
C.c.H(v,g)}v.push(D.b34)
C.c.H(v,a0.$1(r.k3))
return new B.j("C\xf3mo lo sabemos",v)}if(D.kS===a1||D.r3===a1)return D.aGW},
aYm(d){var x,w,v,u,t=this,s=null,r=y.p
r=B.a([new B.a3(D.AR,new A.WX(B.cK(C.S,B.a([new A.vl("Bajar a su mar",D.Be,!0,s,new A.avc(t),s),new A.vl("Ver sus "+t.d.p3.length+" animales",D.B9,!1,s,new A.avd(t),s)],r),C.aV,s,C.S,8,8),s),s)],r)
x=t.e
w={}
w.a=null
if(x!=null){w.a=x
v=x.a!=="hoy"
u=x}else{u=s
v=!1}if(v)r.push(new B.a3(D.a8m,new A.ai5(u,new A.ave(w,t),s),s))
return r}}
A.WX.prototype={
n(d){return E.LS(this.c,D.aXS,null)}}
A.Cq.prototype={
n(d){var x=null,w=d.ak(y.w).f
return B.am(x,x,x,new B.a3(D.a8c,B.z(this.c,x,x,x,x,x,w.ot(15,w.a.ay,C.ba),x,x,x,x),x),!1,x,x,x,!1,x,!1,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x)}}
A.Uw.prototype={
Z(){return new A.aeF()}}
A.aeF.prototype={
gUC(){var x=this.d
return x===$?this.d=this.a.d:x},
aP(d){var x
this.aZ(d)
x=this.a.d
if(d.d!==x)this.d=x},
n(d){var x=this,w=null,v=B.a([B.ca(new A.b49(d.ak(y.w).f),w,"Con m\xe1s detalle",44,w,x.gUC(),new A.b4a(x),8,C.ki,w)],y.p)
if(x.gUC())v.push(new A.m9(new A.hz(x.a.c,w,w,D.ej),w))
return B.S(v,C.q,w,C.f,C.i,0,C.k)}}
A.TH.prototype={
n(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=d.ak(y.w).f,h=y.p,g=B.a([],h)
for(x=this.c,w=x.length,v=i.b,u=i.a.ay,t=0;t<x.length;x.length===w||(0,B.p)(x),++t){s=x[t].a
r=s[3]
q=s[5]
p=s[0]
o=s[4]
n=s[1]
m=s[2]
l=new B.L(!0,C.o,j,j,j,j,14,C.ba,j,j,j,j,1.45,j,j,j,j,j,j,j,j,j,j,C.dl,j,j)
s=v?B.asu().$1$textStyle(l):l
l=new B.L(!0,C.o,j,j,j,j,21,C.cS,j,j,j,j,1,j,j,j,j,j,j,j,j,j,j,C.dl,j,j)
k=v?B.byG().$1$textStyle(l):l
k=B.au(B.a([new B.e1(1,C.aW,new B.bW(r,j,s,j,j,j,j,j,j,j,j,j),j),new B.bW(q,j,k,j,j,j,j,j,j,j,j,j)],h),C.q,C.f,C.i,10,j)
l=new B.L(!0,D.fO,j,j,j,j,13,C.U,j,j,j,j,1.45,j,j,j,j,j,j,j,j,j,j,C.dl,j,j)
s=v?B.asu().$1$textStyle(l):l
g.push(new B.a3(C.t_,B.S(B.a([k,C.e3,new B.fl(new A.acU(p,o,u,j),j,D.aTa,j,j),D.aTq,new B.bW(n,j,s,j,j,j,j,j,j,j,j,j),new A.wR(m,D.fO,j)],h),C.q,j,C.f,C.i,0,C.k),j))}return B.S(g,C.F,j,C.f,C.i,0,C.k)}}
A.acU.prototype={
a1(d,e){var x,w=new A.b0j(e),v=w.$1(1)
$.n()
x=B.m()
x.r=C.bQ.gl()
d.cm(v,x)
x=d.a
J.ai(x.save())
x.clipRRect(B.iz(w.$1(1)),$.pq(),!0)
w=w.$1(this.b)
v=B.m()
v.r=this.d.gl()
d.cm(w,v)
x.restore()
x=e.a*this.c
x=B.me(x,0,x+3,e.b,C.e0)
v=B.m()
v.r=C.l.gl()
d.cm(x,v)},
aY(d){return d.b!==this.b||d.c!==this.c||!d.d.k(0,this.d)}}
A.ai5.prototype={
n(d){var x=null,w=d.ak(y.w).f,v=this.c,u=v.w===D.jf?"Despu\xe9s lleg\xf3 el hielo":"Despu\xe9s"
return new B.ae(1/0,x,B.ca(new A.bfN(this,u,w),x,u+": "+v.b,44,x,!1,this.d,8,C.an,x),x)}}
A.aaM.prototype={}
A.aaO.prototype={
n(d){var x,w=B.a([],y.p),v=this.e
if(B.b8(v.a)===C.D){x=v.gnl()
w.push(B.eI(0,B.cb(B.hv(null,C.fP.B(0.95),!0),!0,null),D.b0x,0,0,x.d))}w.push(B.fC(new A.Xf(this,new B.ax(this.c.a,y.O)),D.b0q,v.gnl()))
return B.aL(C.I,w,C.p,C.aa,null)}}
A.Xf.prototype={
Z(){var x=y.z
return new A.Xh(new B.bg(null,x),new B.bg(null,x),new B.bg(null,x),D.kS)}}
A.Xh.prototype={
gJ2(){var x,w,v=this,u=v.d
if(u===$){x=v.gPK()
x=B.a4(new B.aw(x,B.G(x).j("aw<2>")),y.U)
x.push(v.r)
w=A.bJy(x)
v.d!==$&&B.ag()
v.d=w
u=w}return u},
gPK(){var x,w,v,u,t,s=this,r=s.w
if(r===$){x=B.J(y.f1,y.U)
w=s.a.c.c
v=B.a([D.kS],y.C)
if(w.w===D.jf)w=D.f3
else{w=D.awc.h(0,w.a)
if(w==null)w=D.e9}w=D.awR.h(0,w)
w.toString
C.c.H(v,w)
v.push(D.r3)
w=v.length
u=y.z
t=0
for(;t<v.length;v.length===w||(0,B.p)(v),++t)x.u(0,v[t],new B.bg(null,u))
s.w!==$&&B.ag()
s.w=x
r=x}return r},
gael(){var x,w,v,u,t,s=this,r=s.x
if(r===$){x=B.a([],y.fY)
for(w=s.a.c.c.p1,v=w.length,u=y.z,t=0;t<w.length;w.length===v||(0,B.p)(w),++t)x.push(new B.bg(null,u))
s.x!==$&&B.ag()
s.x=x
r=x}return r},
ap(){var x=this
x.aO()
x.gJ2().a_(x.gaYp())
x.a.c.z.a_(x.gUE())
$.a9.ok$.push(new A.bip(x))},
aP(d){var x,w,v,u,t,s=this
s.aZ(d)
x=d.c
w=x.e
v=w.a
v=w.b.aR(new B.i(0,0,0+v.a,0+v.b))
w=s.a.c
u=w.e
t=u.a
t=u.b.aR(new B.i(0,0,0+t.a,0+t.b))
if(v.c-v.a!==t.c-t.a||x.f!==w.f)s.gJ2().amd()
x=x.z
if(x===s.a.c.z)return
w=s.gUE()
x.T(w)
s.a.c.z.a_(w)},
i(){var x=this
x.a.c.z.T(x.gUE())
x.gJ2().i()
x.aj()},
aeK(){var x,w,v,u,t,s,r=this,q=$.a9.aw$.x.h(0,r.e),p=q==null?null:q.gaa()
if(!(p instanceof B.O)||p.fy==null)return
for(q=r.gPK(),q=new B.de(q,B.G(q).j("de<1,2>")).ga9(0),x=D.kS;q.p();x=v){w=q.d
v=w.a
u=w.b
w=$.a9.aw$.x.h(0,u)
t=w==null?null:w.gaa()
if(!(t instanceof B.O)||t.fy==null)return
w=B.c1(t.b9(p),C.j)
s=p.fy
if(s==null)s=B.V(B.aB("RenderBox was not laid out: "+B.U(p).m(0)+"#"+B.bE(p)))
if(w.b>=s.b/2)break}if(x===r.y)return
r.y=x
r.a.c.r.$1(x)},
aYq(){var x,w,v=this.a.c,u=v.z.a
if(u==null)return
x=C.c.d5(v.c.p1,u)
if(x<0)w=null
else{v=this.gael()[x]
w=$.a9.aw$.x.h(0,v)}if(w==null)return
v=this.c
v.toString
B.qB(w,0.4,C.er,C.aT,B.R(v,C.B,y.l).w.ax?C.t:C.rZ)},
n(a3){var x,w,v,u,t,s,r,q,p,o=this,n=null,m={},l=o.a.c,k=l.c,j=l.d,i=l.e,h=l.f,g=l.w,f=l.x,e=l.y,d=i.a,a0=B.b8(d),a1=i.gnl(),a2=a1.d-a1.b
a1=B.jI(a3).Kl(!1)
x=o.gJ2()
w=i.ga1s()
v=B.a([],y.p)
for(u=o.gPK(),u=new B.de(u,B.G(u).j("de<1,2>")).ga9(0),t=o.r;u.p();){s=u.d
r=s.a
q=s.b
v.push(new A.a2m(r,k,j,i,h,t,o.gael(),g,f,e,q))}a1=B.AI(a1,new A.Eq(B.dn(new B.cv(E.LS(new A.aij(v,n),D.aW7,n),n),C.p,x,C.a2,n,w,n,n,!1,C.Z),n))
a0=a0!==C.D?n:new B.cC(C.a8,C.a7,C.m,B.a([C.fP.B(0),C.fP.B(0.95)],y.W),B.a([0,26/a2],y.n),n)
m.a=m.b=m.c=null
p=B.b8(d)===C.D||B.b8(d)===C.y?D.aKb:D.aKr
m.c=p.a
m.b=p.b
m.a=p.c
return new B.bm(new B.av(n,n,n,n,n,a0,C.z),C.a1,B.Gh(C.hE,new B.dU(new A.bin(o),a1,o.f,y.c),new A.bio(m,a2)),o.e)}}
A.aaN.prototype={
n(d){var x,w,v,u=null,t=this.c,s=t.gnl().c-t.ga1s().c
t=t.gnl()
x=s+(t.c-t.a)*0.55
t=B.a([],y.n)
for(w=x-s,v=0;v<=12;++v)t.push((s+w*v/12)/x)
w=B.a([],y.W)
for(v=0;v<=12;++v)w.push(C.C.B(0.76*(1-C.rL.av(v/12))))
return B.cb(new B.be(C.V,u,u,new B.ae(x,1/0,new B.bm(new B.av(u,u,u,u,u,new B.cC(C.V,C.aq,C.m,w,t,u),C.z),C.a1,u,u),u),u),!0,u)}}
A.aij.prototype={
n(d){var x=null
return new B.be(C.a8,x,x,new B.bw(C.n6,B.S(this.c,C.F,x,C.f,C.i,0,C.k),x),x)}}
A.fH.prototype={
Z(){return new A.a_g()}}
A.a_g.prototype={
d4(){},
n(d){var x,w,v,u,t={}
t.a=t.b=null
x=this.a
x.toString
t.b=x.c
t.a=x.e
w=d.ak(y.D)
if(w==null)w=C.d2
v=t.c=w.w.bl(this.a.d)
w=B.ap(d,C.w)
u=w==null?null:w.gam()
if(u==null)u=C.u
t.d=u
if(x.f){x=v.r
x.toString
t.c=A.bPK(v,u.a4(x)/x)
t.d=C.u}return B.by(new A.brm(t))}}
A.arF.prototype={
ap(){this.aO()
$.ci.cz$.a.N(0,this.gdf())},
i(){$.ci.cz$.a.O(0,this.gdf())
this.aj()}}
var z=a.updateTypes(["~()","j3(cS,he)","q(pb)","L({background:hA?,backgroundColor:f?,color:f?,decoration:oX?,decorationColor:f?,decorationStyle:wY?,decorationThickness:d?,fontFeatures:M<q0>?,fontSize:d?,fontStyle:vx?,fontWeight:iH?,foreground:hA?,height:d?,letterSpacing:d?,locale:ow?,shadows:M<dt>?,textBaseline:np?,textStyle:L?,wordSpacing:d?})","q(eV)","o(d)","d(vn)","BZ(F,q)","~(aN)","d(pi)","~(o9)","~(wy)","MQ?(o)","~(q)","vm(F,q)","d(fK,d,q)","~(nb)","~(cc)","~(AF)","~(AG)","+animal,column,row,span,text(fK,h,h,h,d)()","~(ik)","h(h,+animal,column,row,span,text(fK,h,h,h,d))","e(F,rW)","wQ(F,a7)","~(h)","h(pb,pb)","zP(F,M<pR>,e?)","q(o8)","xt(eV)","aE(F,rW)","q(o,xt)","XT(vo)","iQ(F,rW)","~(pi,d,d)","~(iZ)","~(tQ)","a6?(tQ)","~(eV)","e(eV?,eV?,i{left!q})","M<oT>(bp<o,Z?>[o])","M<hz>(o)","eV?(o?)","yT()","DM()","tc()","~(eV?)","al<tl>()","j_(tl)","e(eV)","Hw(F,q)","c5<eV,L>(eV,+size,style(y,L))","q(yN)","e(M<+animal,art,at,turn,width(fK,y,d,h,d)>)","Hs(F,b_<d>)","h(fK,fK)","M<e>(M<hz>)","f?(Z?)","al<~>(T<o8>)","hz?(o)","~(fK)"])
A.aZZ.prototype={
$0(){var x=this.a,w=x.d
if(w!=null)w.a.i()
x.d=new B.ak3(this.b,x.e)},
$S:0}
A.b__.prototype={
$2(d,e){return this.a.a36(d,new B.y(B.P(1/0,e.a,e.b),B.P(1/0,e.c,e.d)))},
$S:37}
A.bui.prototype={
$1(d){var x,w,v=this,u=v.a,t=u.a
J.ai(t.save())
t.translate(2,2)
u.a4(v.b)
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
$S:1168}
A.buh.prototype={
$3$blur$shift(d,e,f){var x,w,v=this.a
$.n()
x=B.m()
x.a=C.kK
if(e===0)w=null
else{w=e/2
w=B.q4(w,w,C.cd)}x.skf(w)
v.dB(null,x)
x=v.a
x.translate(0,f)
w=B.m()
w.r=d.gl()
v.b5(this.b,w)
this.c.$1(C.qP)
x.restore()},
$1(d){return this.$3$blur$shift(d,0,0)},
$S:1169}
A.buj.prototype={
$0(){var x=this.a,w=C.h.F(x.a*16807,2147483647)
x.a=w
return w/2147483647},
$S:36}
A.b_1.prototype={
$1(d){var x=this.a
if(x.c!=null)x.e.bA()},
$S:2}
A.b_0.prototype={
$2(d,e){var x,w,v,u=null,t=B.P(1/0,e.a,e.b),s=B.P(1/0,e.c,e.d),r=B.R(d,C.ag,y.l).w.r,q=new A.Mu(new B.y(t,s),r,1)
s=this.c.a
t=B.a4(s.CW,y.G)
t.push(s.ch)
s=q.gox()
x=this.a
w=x.d
v=q.gox().CG(q.gox().d-10,10)
s=B.eI(0,new B.iG(B.dn(B.cx(new B.bw(D.T1,new A.adG(w,x.c,x.b,q,this.b.e,u),u),u,u),C.p,u,C.a2,new B.ax(w.a,y.O),v,u,u,!1,C.Z),u),u,0,0,s.b)
v=q.gox()
return B.bo(B.aL(C.I,B.a([s,B.bn(u,new A.adx(x.a,u),u,u,u,v.c,r.b+14,u)],y.p),C.p,C.am,u),u,u,new A.apY(t,u),C.G)},
$S:363}
A.b2q.prototype={
$2(d,e){var x=null,w=e?D.a4B:C.nu
return B.k5(new B.bm(new B.av(w,x,B.di(e?D.rE:C.j2,1),x,x,x,C.bX),C.a1,D.Vn,x),44)},
$S:63}
A.b72.prototype={
$2(d,e){var x,w,v,u,t,s,r=null,q=B.ap(d,C.w)
q=q==null?r:q.gam()
if(!((e.b-26)/2>=130*((q==null?C.u:q).a4(15)/15)))return B.S(this.a,C.F,r,C.f,C.i,16,C.k)
q=y.p
x=B.a([],q)
for(w=this.a,v=0;u=w.length,v<u;v+=2){t=w[v]
s=v+1
u=s<u?w[s]:C.a4
x.push(B.au(B.a([new B.e1(1,C.aW,t,r),new B.e1(1,C.aW,u,r)],q),C.q,C.f,C.i,26,r))}return B.S(x,C.r,r,C.f,C.i,16,C.k)},
$S:66}
A.b_6.prototype={
$1(d){return this.a.afG()},
$S:2}
A.b_4.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.b_5.prototype={
$2(d,e){var x=this.a
return new B.hC(new A.Vq(x.d,x.c,B.b8(x.b.a)===C.D,e.y-e.e-x.e,x.a,null),null)},
$S:1170}
A.bo7.prototype={
$0(){return this.b.d.$1(this.a.b)},
$S:0}
A.bo8.prototype={
$2(d,e){var x,w,v,u=this,t=null,s=u.a,r=u.b.c
if(s.b===r)x=1
else x=e?0.1:0
x=C.o.B(x)
w=B.b5(22)
v=s.a
s=s.b===r?C.dO:C.cm
return B.fL(new B.be(C.R,1,1,B.z(v,t,t,t,t,t,u.d.ot(14,s,C.ba),t,t,t,t),t),C.x,t,C.dz,C.Q,new B.av(x,t,t,w,t,t,C.z),u.c,t,t,t,C.hX,t,t)},
$S:60}
A.b9B.prototype={
$2(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.a,i=l.c,h=a1.b,g=l.d,f=l.e,e=new B.XP([j.e,i,h,j.b,j.c,g,f]),d=l.b
if(!e.k(0,d.d)){d.d=e
d.ayb(h,l.f,new A.b9y(j,i,f,g),g.a4(14)/14)}i=d.f
i===$&&B.b()
g=d.w
g===$&&B.b()
f=l.f
g=Math.max(0,i*(g+f)-f)
i=B.a([],y.p)
for(x=d.ga4_(),w=x.length,v=y.O,u=0;u<x.length;x.length===w||(0,B.p)(x),++u){t=x[u]
s=t.a
r=s[0]
q=s[1]
p=d.r
p===$&&B.b()
p+=f
o=s[2]
n=d.w+f
m=s[3]
i.push(new B.hj(q*p,o*n,k,k,Math.min(m*p-f,h),m*n-f,new A.adi(r,j.d.b.h(0,r.z),s[3]>1,j.c,s[4],new A.b9z(j,t),k),new B.ax(r.a,v)))}return new B.ae(k,g,B.aL(C.I,i,C.p,C.aa,k),k)},
$S:227}
A.b9y.prototype={
$3(d,e,f){var x=this,w=A.bQf(x.b,d,f,x.a.c),v=new A.b9A(x.c,e,x.d)
return v.$2(d.c,w.a)+3+v.$2(A.a12(d.ax)+". "+d.e,w.b)},
$S:z+15}
A.b9A.prototype={
$2(d,e){return A.JS(d,this.a.bl(e),this.b,this.c,!1).a.b},
$S:234}
A.b9z.prototype={
$0(){return this.a.a.$1(this.b.a[0])},
$S:0}
A.b9w.prototype={
$0(){var x,w,v,u,t,s,r,q=this,p=q.a,o=p.b
if(o!==0)o=o===5&&q.d.length>8
else o=!0
x=o?2:1
o=q.e
w=Math.min(x,o)
v=A.c3p(q.f,o,w,x)
o=q.c.r
o===$&&B.b()
u=q.r
t=x>1
s=q.x.$3(p.a,w*(o+u)-u-q.w*2,t)
o=t?26:8
t=q.z?10:12
r=q.b
r.a=Math.max(r.a,(q.y+s+o+t*2+2-u*(x-1))/x)
return new B.alg([p.a,v.a,v.b,x,s])},
$S:z+20}
A.b9x.prototype={
$2(d,e){var x=e.a
return Math.max(d,x[2]+x[3])},
$S:z+22}
A.b1I.prototype={
$2(d,e){var x,w,v,u=this,t=null,s=B.b5(18),r=B.di(e?D.rE:D.a3p,1),q=B.b5(18),p=u.c,o=B.a([p,u.d],y.W),n=y.p,m=B.a([],n),l=u.b,k=l.d
if(k!=null){x=u.e-3
w=u.f+1
v=l.e?26:8
m.push(B.bn(w+l.r+v,new A.ahX(e,new A.pu(l.c,k,t,t),t),t,t,x,x,w,t))}m.push(B.bn(0,B.hv(t,p,!0),1,t,0,0,t,t))
m.push(D.aCd)
p=u.e+1
l=l.c
x=u.a
m.push(B.bn(u.f+1,B.S(B.a([new A.fH(l.c,x.b,!1,!1,t),B.z(A.a12(l.ax)+". "+l.e,t,t,t,t,t,x.a,t,t,t,t)],n),C.q,t,C.f,C.N,3,C.k),t,t,p,p,t,t))
return new B.bm(new B.av(t,t,r,s,t,t,C.z),C.fS,B.lR(q,new B.bm(new B.av(t,t,t,t,t,new B.cC(C.a8,C.a7,C.m,o,t,t),C.z),C.a1,B.aL(C.I,m,C.p,C.aa,t),t)),t)},
$S:67}
A.beT.prototype={
$3(d,e,f){return B.jc(B.abr(C.R,f,1+0.06*e),new B.c(5*e,0))},
$S:411}
A.avf.prototype={
$0(){return this.a.Aa(this.b)},
$S:0}
A.avh.prototype={
$0(){return this.a.Aa(this.b)},
$S:0}
A.avg.prototype={
$2(d,e){var x=null,w=C.C.B(0.5),v=B.b5(22),u=B.di(e?C.l:D.zu,1),t=this.a,s=t==null,r=this.b,q=y.p,p=B.a([B.abP(new A.fH("Busca tu ciudad",r,!1,!1,x),!0,!0,!0,s)],q)
if(!s)p.push(new A.fH(t,r,!1,!1,x))
return new B.bm(new B.av(w,x,u,v,x,x,C.z),C.a1,new B.a3(D.a94,B.au(B.a([new B.ch(1,C.ao,B.aL(C.I,p,C.p,C.aa,x),x),D.a6N],q),C.r,C.f,C.N,20,x),x),x)},
$S:67}
A.aAI.prototype={
$1(d){return!this.a.b.v(0,d)},
$S:20}
A.aAJ.prototype={
$0(){return C.c.b1(this.b,this.a.gaDm())},
$S:0}
A.b5H.prototype={
$4(d,e,f,g){var x=this.a,w=C.h1.vV(x.d,f!=null)
x.d=w
x=w?1:0
return B.h9(e,C.Q,B.R(d,C.B,y.l).w.ax?C.t:C.cp,null,x)},
$S:414}
A.b5G.prototype={
$3(d,e,f){return C.a4},
$S:77}
A.b5u.prototype={
$2(d,e){var x,w=null,v=this.b.d.h(0,e.a.a),u=this.a,t=new A.b5v(u,e),s=B.a([],y.p),r=u.d
if(r==null)x=(v==null?w:v.b)!=null
else x=!0
if(x){x=v==null?w:v.b
s.push(t.$4$left(r,x,u.r.b,!0))}r=u.c
if(r==null)x=(v==null?w:v.a)!=null
else x=!0
if(x){x=v==null?w:v.a
s.push(t.$4$left(r,x,u.r.a,!1))}return B.aL(C.I,s,C.p,C.aa,w)},
$S:z+33}
A.b5v.prototype={
$4$left(d,e,f,g){var x,w,v,u=null,t=this.a,s=new A.b5w(t,e,this.b,g)
if(d==null)t=B.cb(new B.cB(!0,s.$1(!1),u),!0,u)
else{x=t.b
if(d.a==="hoy")w="Ir a hoy"
else{w=g?"Era anterior":"Era siguiente"
w=w+": "+d.c}v=t.f?22:24
v=new A.mW(x,B.ca(new A.b5s(s),u,w,44,u,!1,new A.b5t(t,d),v,C.an,u),u)
t=v}return B.fC(t,new B.ax(g,y.hf),f)},
$S:z+39}
A.b5w.prototype={
$1(d){var x,w,v=this,u=v.b
if(u==null)u=C.du
else{x=v.a
w=v.c
if(x.f)u=new A.Tn(w,40,new A.vm(v.d?D.Bd:D.Ba,44,!1,d,null),null)
else u=new A.ag2(u,w,v.d,d,x.e,null)}return u},
$S:154}
A.b5t.prototype={
$0(){return this.a.a.$1(this.b)},
$S:0}
A.b5s.prototype={
$2(d,e){return this.a.$1(e)},
$S:52}
A.b9e.prototype={
$3(d,e,f){var x=this.a
return new B.dj(new A.b9d(x,this.b,this.c,e),null,x.d.gW1(),null)},
$S:1171}
A.b9d.prototype={
$2(d,e){var x,w=this,v=w.a,u=A.bOt(v.d),t=w.b
if(v.e)t=-t
x=w.c
v=v.c
return B.jc(B.k5(B.jE(!1,new A.Ee("assets/eras/g"+C.e.f9(""+v.as,3,"0")+".webp",x,new B.ax(v.a,y.O)),u.b*w.d),x),new B.c(t+u.a*x*0.62,0))},
$S:84}
A.b9f.prototype={
$2(d,e){return B.fm(C.R,new B.bw(new B.a7(0,e.b,0,1/0),this.a,null),C.aS)},
$S:187}
A.aZY.prototype={
$2(d,e){var x=this.a,w=A.bOt(x.c)
return B.jE(!1,B.jc(e,new B.c(w.a*x.d,0)),w.b)},
$S:191}
A.aVX.prototype={
$0(){var x=this.a.w
if(x!=null)if(x.ghP()==="https")b.G.window.open(x.m(0),"_blank","noopener,noreferrer")},
$S:0}
A.aVW.prototype={
$2(d,e){var x=null,w=this.b,v=w.pY(13,e?C.l:this.a.r),u=this.a
w=B.a([B.aV(x,x,x,x,x,x,x,x,x,B.iq(x,x,x,x,C.ew,w.a.ay,x,x,x,x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x),u.c)],y.R)
u=u.f
if(u.length!==0)w.push(B.aV(x,x,x,x,x,x,x,x,x,x,u))
return new B.be(C.V,1,1,B.fF(B.aV(w,x,x,x,x,x,x,x,x,v,x),x,x,x,x,x,x),x)},
$S:102}
A.aAP.prototype={
$2(d,e){var x,w,v=this,u=null,t=v.b,s=t==null,r=s?C.C.B(0.5):t,q=B.b5(22)
if(e)t=C.l
else if(s)t=D.zu
t=B.di(t,1)
s=B.a([],y.p)
x=v.a
w=x.d
if(w!=null)s.push(new A.pP(w,v.c,18,u))
s.push(new B.ch(1,C.ao,new A.fH(x.c,v.d.ot(14,v.c,C.ba),!1,!1,u),u))
return new B.bm(new B.av(r,u,t,q,u,u,C.z),C.a1,new B.a3(D.a95,B.au(s,C.r,C.f,C.N,9,u),u),u)},
$S:67}
A.bxQ.prototype={
apw(d){var x=0,w=B.D(y.h),v,u=this,t
var $async$$1=B.E(function(e,f){if(e===1)return B.A(f,w)
for(;;)switch(x){case 0:t=C.aK
x=3
return B.t(u.a.fw("assets/eras/"+d+".json",!1),$async$$1)
case 3:v=t.dO(f,null)
x=1
break
case 1:return B.B(v,w)}})
return B.C($async$$1,w)},
$1(d){return this.apw(d)},
$S:1172}
A.bt0.prototype={
$2(d,e){var x,w,v,u=B.a([],y.X)
for(x=J.a1(A.VX(d,e)),w=this.a;x.p();){v=w.h(0,x.gC())
if(v!=null)u.push(v)}return u},
$1(d){return this.$2(d,"src")},
$S:z+40}
A.bt3.prototype={
$1(d){var x,w,v,u,t,s,r=B.a([],y.h9)
for(x=A.arT(this.a.h(0,d)),w=x.length,v=this.b,u=0;u<x.length;x.length===w||(0,B.p)(x),++u){t=x[u]
s=A.cF(t,"texto")
if(s==null)s=""
r.push(new A.hz(s,A.cF(t,"nombre"),A.pa(t,"ma"),v.$1(t)))}return r},
$S:z+41}
A.bt2.prototype={
$1(d){var x,w,v=A.I1(this.a,d)
A:{if(v!=null){x=A.cF(v,"texto")!=null
w=v}else{w=null
x=!1}if(x){x=A.cF(w,"texto")
if(x==null)x=""
x=new A.hz(x,A.cF(w,"titulo"),null,this.b.$1(w))
break A}x=null
break A}return x},
$S:z+59}
A.bt1.prototype={
$1(d){var x,w,v,u=this.a,t=u==null?null:A.I1(u,d)
A:{u=null
if(t!=null){u=A.pa(t,"valor")
x=A.pa(t,"min")
w=A.pa(t,"max")
v=A.cF(t,"nota")
if(v==null)v=""
v=new A.MQ(u,x,w,v,this.b.$1(t))
u=v
break A}break A}return u},
$S:z+12}
A.aAT.prototype={
$3(d,e,f){return new B.jv(new B.kW(C.b.t(e,0,1),y.P),B.jc(f,this.a.d.a3(0,1-e)),null)},
$S:248}
A.atp.prototype={
$2(d,e){var x=null,w=this.a.a,v=e?0.1:0
return new A.BZ(24,w,v,B.cx(new A.pP(D.Bf,e?C.l:C.o,20,x),x,x),x)},
$S:z+7}
A.atq.prototype={
$2(d,e){var x=null,w=e?C.K:C.o
return new B.a3(D.a8O,B.au(B.a([new A.pP(D.Bf,w,18,x),new B.ch(1,C.ao,B.fm(C.R,B.z("Todas las eras",x,1,x,x,x,d.ak(y.w).f.O7(14,1.2,C.ba),x,x,x,x),C.aS),x)],y.p),C.r,C.f,C.N,10,x),x)},
$S:65}
A.aRR.prototype={
$2(d,e){var x=this.a
return new A.vm(x.d,44,x.e,e,null)},
$S:z+14}
A.aAQ.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q,p,o,n=null,m=new A.aAR(e),l=this.a,k=l.c,j=k.lL(D.cq),i=k.lL(D.jg)
k=B.aOU(j,i,e)
k.toString
x=m.$2(0,4)
w=j.c-j.a
v=w<270
u=i.c-i.a<230
t=m.$2(w<200?4:8,4)
s=B.a([],y.p)
if(e>0)s.push(new B.jv(new B.kW(e,y.P),D.b2v,n))
w=m.$2(24,20)
r=m.$2(v?22:0,22)
q=m.$2(0,u?0:2)
p=v?0:14
o=1-e
w=B.a4(l.afs(q,r,m.$2(p,u?0:12.5),o,w),y.k)
w.push(new B.ae(Math.min(B.em(m.$2(48,52)),(k.c-k.a-2*x-3*t)/4),n,new A.Kf(l.f,l.r,o,n),n))
s.push(new B.lu(new B.a3(new B.Q(x,x,x,x),B.au(w,C.F,C.f,C.i,t,n),n),n))
return B.fC(B.aL(C.I,s,C.p,C.am,n),n,k)},
$S:1173}
A.aAR.prototype={
$2(d,e){return d+(e-d)*this.a},
$S:19}
A.aAS.prototype={
$0(){return this.b.e.$1(this.a.a)},
$S:0}
A.bpF.prototype={
$2(d,e){var x,w,v=null,u=this.a,t=u.e,s=t||e?C.l:C.o
if(t)t=0.16
else t=e?0.1:0
x=B.a([],y.p)
w=u.x
if(w>0)x.push(new A.pP(u.d,s,w,v))
w=u.y
if(w>0)x.push(new B.a3(C.hY,B.fm(C.R,B.z(u.c,v,1,v,v,v,d.ak(y.w).f.nf(w,s,1.2,C.ba),v,v,v,v),C.aS),v))
return new A.BZ(u.f,u.w,t,B.S(x,C.r,v,C.d4,C.i,u.r,C.k),v)},
$S:z+7}
A.b80.prototype={
$1(d){var x,w=this.a,v=!1
if(w.c!=null)if(w.gB4()==null){v=w.a.c
x=w.e
x===$&&B.b()
x=v.a!==x.a
v=x}if(v)w.P(w.ga9K())},
$S:2}
A.b8_.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.f=!v
if(v){w=x.e
w===$&&B.b()}x.e=w
x.r=x.gHT()},
$S:0}
A.aFx.prototype={
$2(d,e){var x=this.a,w=x.c.b4A(x.d),v=w.b
return B.cb(B.jE(!0,B.jc(e,new B.c(0,22*w.a)),v),v<0.5,null)},
$S:257}
A.aAU.prototype={
$1(d){var x=this.a
return x.Q?null:x.GK()},
$S:2}
A.b5C.prototype={
$0(){var x=this.a;++x.cx
x.gwr().akC(this.b)
this.c.$0()},
$S:0}
A.b5z.prototype={
$0(){return this.a.eh(this.b)},
$S:1174}
A.b5x.prototype={
$1(d){var x,w=this.a
if(w.c==null)return
x=this.b
if(x>1)w.a6e(x-1)
else w.a.at.$0()},
$S:2}
A.b5D.prototype={
$0(){},
$S:0}
A.b5y.prototype={
$0(){var x=this.a,w=x.gds().as
return x.fx=w==null?null:w.a},
$S:0}
A.b5A.prototype={
$0(){},
$S:0}
A.b5B.prototype={
$2(d,e){var x=this.a,w=x.a
x.jC(new B.e4(C.b.t(w.a+d,-85,85),C.b.F(w.b+e+180,360)-180,C.b.t(w.c,1,24)))},
$S:98}
A.b5F.prototype={
$2(d,e){var x=this.a,w=this.b
x.aDs(new B.y(B.P(1/0,e.a,e.b),B.P(1/0,e.c,e.d)),w,d)
return x.aDI(d,w)},
$S:37}
A.b5E.prototype={
$1(d){return this.a.r.bA()},
$S:51}
A.aAM.prototype={
$1(d){return d},
$S:1175}
A.aAN.prototype={
$1(d){return null},
$S:29}
A.aAO.prototype={
$1(d){return d.i()},
$S:1176}
A.aAL.prototype={
$0(){var x=0,w=B.D(y.I),v,u=this,t
var $async$$0=B.E(function(d,e){if(d===1)return B.A(e,w)
for(;;)switch(x){case 0:x=3
return B.t(u.a.a.eh("assets/eras/"+u.b+".webp"),$async$$0)
case 3:t=e
v=B.pk(J.i4(C.b4.gbQ(t),t.byteOffset,t.byteLength))
x=1
break
case 1:return B.B(v,w)}})
return B.C($async$$0,w)},
$S:208}
A.aAY.prototype={
$1(d){return d.a.gyn()?this.a.c.z:0},
$S:z+6}
A.aAV.prototype={
$1(d){var x,w,v
if(d.e==null)x=0
else if(d===this.b&&d!==this.c)x=1
else{x=this.a.a
if(x==null)x=null
else{w=x.gb4()
v=x.r
if(w===D.a3)x=A.dh(v,0,x.gb4()===D.a3?0.6:0.45)*0.35+x.glz()*4.5
else{w=A.dh(v,0,x.gb4()===D.a3?0.6:0.45)
x=w}x=1-A.dh(x,0.1,1)}if(x==null)x=1}return x},
$S:z+6}
A.aAW.prototype={
$2(d,e){var x=C.b.t((this.a.b.c-d)/(e-d),0,1)
return x*x*(3-2*x)},
$S:19}
A.aAX.prototype={
$1(d){return d.a.a==="hoy"?this.a.c.x:-1},
$S:z+6}
A.aBf.prototype={
$1(d){var x=B.a([],y.p),w=this.a,v=w.f
if(v!=null)x.push(v)
x.push(w.e)
return new B.bw(new B.a7(0,d,0,1/0),B.cK(C.S,x,C.aV,null,C.S,8,8),null)},
$S:190}
A.aBe.prototype={
$2(d,e){var x=this
return new A.wQ(new A.aBd(x.a,x.b,x.c,x.d,e,x.e,x.f,x.r),null)},
$S:z+24}
A.aBd.prototype={
$2(d,e){var x,w,v=this,u=null,t=v.a,s=t.c?C.a8:C.aH,r=v.b,q=t.b,p=q?D.DZ:C.oE,o=t.d,n=v.e.d
if(q){x=t.f
if(x==null)x=C.PJ}else x=u
w=q?t.e:u
return new B.be(s,u,u,new A.a_t(r.c,v.c,r.e,r.f,v.d,p,new B.y(o.c-o.a,n),new B.ak2(v.f-(o.d-o.b-n),v.r),q,x,w,!v.w,!t.a,r.r,e,u),u)},
$S:102}
A.aBi.prototype={
$1(d){return A.JS(d,this.a,1/0,this.b,!1).a.a},
$S:124}
A.aBg.prototype={
$2(d,e){return new A.vG(this.b,d,new A.mW(this.a.f,e,null),new B.ax(d,y.a))},
$S:1177}
A.aBh.prototype={
$1(d){var x,w=this.a.c
w.w=d
x=w.gaiG()
if(x!=null)w.b.fv(x.a,1.15)
w.R()
return d},
$S:213}
A.brG.prototype={
$3(d,e,f){return A.JS(d,this.a.bl(e),Math.max(1,f),this.b,!1).a.b},
$S:387}
A.brH.prototype={
$2(d,e){var x,w,v,u,t,s=this,r=s.c,q=s.a,p=q.c.a
p=p.a==="hoy"?"Aqu\xed y ahora":"Hace "+A.K0(p.y)
x=s.b
w=s.d
v=x.ahn(w)
u=r.$3(p,v,q.b==null?d:d-104)
p=B.a([],y.n)
v=s.e
if(v.length!==0)p.push(8+r.$3(v,w.zt(14,1.35).f3(C.l,x.a.w).aW(C.cm),d))
if(q.d&&q.a)p.push(20+r.$3("16 \xb0C",w.O6(13,C.l,1.3),d))
t=C.c.eG(p,0,C.bi)
p=q.b==null?u+6:Math.max(44,u)
v=r.$3(q.f,w.a0S(e,1.2,C.U).f3(C.l,x.a.w),d)
q=q.e
r=q==null?0:8+r.$3(q,w.zt(14,1.35).f3(C.l,x.a.w),d)
return p+v+r+t},
$S:19}
A.brI.prototype={
$2$key(d,e){var x=this.a,w=x.a
return B.cb(new A.mW(x.b,d,null),!w,e)},
$1(d){return this.$2$key(d,null)},
$S:1178}
A.aB2.prototype={
$1(d){var x=d.f
if(x===(d.w?1:0)){x=d.r
x=x!==(d.x?1:0)}else x=!0
return x},
$S:z+2}
A.aBb.prototype={
$1(d){var x=d.a,w=this.a
return x.a===w.a&&x.b.k(0,w.b)&&x.c==w.c&&x.d===w.d},
$S:z+2}
A.aB8.prototype={
$2(d,e){return!J.at2(e,d.gpB())&&!J.at2(this.a,new B.i(d.a-4,d.b-1,d.c+4,d.d+1).gpB())},
$S:1179}
A.aB6.prototype={
$1(d){var x=!1
if(this.a)if(!d.z){x=this.b.h(0,d)
x.toString
x=x>0.3}return x},
$S:z+2}
A.aB3.prototype={
$1(d){return d.a.c==null},
$S:z+2}
A.aB4.prototype={
$2(d,e){var x,w=e.a.d?1:0,v=w-(d.a.d?1:0)
if(v!==0)w=v
else{w=this.a
x=w.h(0,e)
x.toString
w=w.h(0,d)
w.toString
w=C.b.bb(x,w)}return w},
$S:z+26}
A.aB9.prototype={
$1(d){var x=this,w=x.a.c,v=d?-12-x.b:12
v=w.a+v
w=x.c
return new B.i(v,w,v+x.b,w+x.d)},
$S:1180}
A.aB7.prototype={
$1(d){var x=this,w=x.a.$1(d)
return w.a>=6&&w.c<=x.b.a-6&&x.c.$2(w,x.d)},
$S:1181}
A.aBa.prototype={
$2(d,e){var x=this.a
return e?Math.min(d+x,1):Math.max(d-x,0)},
$S:1182}
A.aB5.prototype={
$1(d){var x,w=d.z&&d.f===0
if(w){x=d.b
if(x!=null)x.i()}return w},
$S:z+2}
A.aB1.prototype={
$0(){var x,w,v,u,t=null,s=this.a,r=s.c,q=r.a.as===690||this.b.a.c===D.CJ,p=this.b,o=p.a.c
A:{if(D.CH===o){x=r.zz(17,D.a2t,1.233,!0,C.U)
break A}if(o==null){x=r.O7(14,1.3,C.ba)
break A}x=r.nf(13,C.l,1.366,C.ba)
break A}w=p.a
v=x.d
if(v==null)v=s.d
u=q?D.Y4:t
x=B.dp(t,t,t,t,B.aV(t,t,t,t,t,t,t,t,t,x.b3Z(u,v,q?D.alq:D.asD),w.a),C.af,C.W,t,s.e,C.pX)
x.jA(p.a.c==null?s.f:1/0)
return x},
$S:1183}
A.aAZ.prototype={
$0(){return this.a.a6g(this.b,this.c)},
$S:0}
A.aB_.prototype={
$0(){var x,w=this.b,v=this.c,u=v.c
v=v.a.d
x=v?C.l:this.a.c.a.ay
if(v){$.n()
v=B.m()
v.r=D.rE.gl()
v.z=C.Je
w.aq(u,11.5,v)}$.n()
v=B.m()
v.r=x.gl()
w.aq(u,8.5,v)
v=B.m()
v.r=C.C.gl()
w.aq(u,6.5,v)
v=B.m()
v.r=x.gl()
w.aq(u,4.5,v)
return null},
$S:0}
A.aB0.prototype={
$0(){return this.a.a6g(this.b,this.c)},
$S:0}
A.aBk.prototype={
$3(d,e,f){var x,w,v,u,t,s,r=null,q=this.a.c,p=B.a([],y.p)
for(x=J.a1(e),w=y.ez;x.p();){v=x.gC()
u=v.a
t=v.b
s=v.e
s.toString
p.push(new B.EO(v,new B.tP(u,s,new A.aBj(),C.an,!1,r,r,22,44,r),new B.ax(new B.j(u,t),w)))}return B.fB(C.ab,!0,r,new B.DP(new A.bgu(q,e,q),p,r),C.x,r,0,r,r,r,r,r,C.dq)},
$S:z+27}
A.aBj.prototype={
$2(d,e){return C.du},
$S:63}
A.bwj.prototype={
$1(d){return d.b},
$S:z+28}
A.aBc.prototype={
$1(d){return B.cY(new B.c(d,this.a.a.b),44,44)},
$S:1184}
A.aLv.prototype={
$2(d,e){var x=null,w=this.a,v=w.e?C.a7:C.R,u=B.ap(d,C.w)
u=u==null?x:u.gam()
return new B.be(v,x,x,new B.bw(new B.a7(0,(u==null?C.u:u).a4(340),0,1/0),w.f,x),x)},
$S:102}
A.b5J.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p=null,o={}
o.a=o.b=null
x=e.a
o.b=x
o.a=e.gMi()
if(x.a==="hoy")return C.a4
w=this.b
w.e.dV(0,new A.b5I(o))
v=w.aaI(o.b)
u=v.b
u===$&&B.b()
t=v.c
t===$&&B.b()
s=this.a
r=s.a
q=o.a==null?1:0
t=B.a([B.bn(p,new A.mW(r,B.jE(!0,new B.dB(e.c,!1,B.am(p,p,p,B.z(o.b.c,p,1,p,p,!1,u,p,p,p,C.u),!0,p,p,p,!1,p,!1,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),p),q),p),p,p,t.a,p,t.b,p)],y.p)
if(o.a!=null)t.push(B.eI(0,new B.cv(B.bo(p,p,p,new A.ahJ(e,w.gaO0(),s.b.gm3(),e.b),C.G),p),p,0,0,0))
return B.aL(C.I,t,C.p,C.aa,p)},
$S:z+30}
A.b5I.prototype={
$2(d,e){var x=this.a,w=x.b,v=x.a,u=v==null,t=u?null:v.a.a
v=u?null:v.b.a
v=C.c.v(B.a([w.a,t,v],y.d4),d)
if(!v||x.a==null)e.i()
return!v},
$S:z+31}
A.beJ.prototype={
$1(d){return this.a.bl(this.b.EM(d).b3r(C.as))},
$S:156}
A.beK.prototype={
$1(d){var x=null,w=B.dp(x,x,1,x,B.aV(x,x,x,x,x,x,x,x,x,this.b.$1(d),this.a.c),C.af,C.W,x,C.cf,C.ai)
w.cU()
return w},
$S:1185}
A.beH.prototype={
$1(d){return d.b.a.oo(C.a6)},
$S:1186}
A.aYv.prototype={
$2(d,e){var x=this.a,w=(e+x*d)*this.b,v=this.c
return new B.j((d+w)*v,(e-x*w)*v)},
$S:1187}
A.aYw.prototype={
$7(d,e,f,g,h,i,j){var x=f-e,w=A.dh(d,e,f),v=1-w
f=2*w
return g*v*v*(1+f)+h*w*w*(3-f)+i*x*w*v*v-j*x*w*w*v},
$S:1188}
A.aN6.prototype={
$0(){return this.a.aM()*2-1},
$S:36}
A.byi.prototype={
$1(d){return"."},
$S:95}
A.bxD.prototype={
$1(d){var x
if(d<0.1)x=A.fy(d*1e6,0)+" a\xf1os"
else x=d<1?A.fy(d*1000,0)+" mil a\xf1os":A.fy(d,1)+" millones de a\xf1os"
return x},
$S:21}
A.bA0.prototype={
$1(d){return Math.log(1+d/this.a)},
$S:1}
A.biz.prototype={
$2(d,e){return this.a.bl(this.b.Nl(d,e).b45(C.as,0,B.a([new B.dt(D.a0N,C.j,d*0.22)],y.S)))},
$1(d){return this.$2(d,1)},
$S:1189}
A.biA.prototype={
$2(d,e){var x,w=null,v=B.dp(w,w,w,w,B.aV(w,w,w,w,w,w,w,w,w,this.a.$1(e),d),C.af,C.W,w,C.cf,C.ai)
v.cU()
x=v.b.c
v.i()
return x},
$S:381}
A.biB.prototype={
$1(d){return this.a.$2(d.c,100)/100*0.27},
$S:z+9}
A.biy.prototype={
$1(d){return Math.max(1,(""+C.b.aQ(d)).length)},
$S:68}
A.bix.prototype={
$2(d,e){var x,w=null,v=B.dp(w,w,w,w,B.aV(w,w,w,w,w,w,w,w,w,e,d),C.af,C.W,w,C.cf,C.ai)
v.cU()
x=v.kT()
v.i()
return C.c.gX(x).gkN()},
$S:234}
A.bs3.prototype={
$1(d){return this.a.a.a[d.a].b.a},
$S:z+9}
A.bs1.prototype={
$2(d,e){return d+e.b*this.a.b},
$S:1190}
A.bs4.prototype={
$3(d,e,f){var x,w,v,u,t=this
if(f<=0)return
x=t.b
w=x.a
J.ai(w.save())
v=t.d.r
v===$&&B.b()
u=d.a
w.translate(e,t.c-v[u])
v=t.e
t.a.a.MI(x,u,f*(1-v),f*v)
w.restore()},
$S:z+34}
A.bs2.prototype={
$1(d){return!d.a},
$S:1191}
A.bs0.prototype={
$1(d){var x,w=this.a-d
A:{if(w<=0){x=0.15
break A}if(1===w){x=0.6
break A}x=1
break A}return x},
$S:45}
A.aBn.prototype={
$1(d){var x=this.a
if(!x.Q)x.b.yk(x.d.dx)},
$S:2}
A.aBp.prototype={
$1(d){return d.e},
$S:z+37}
A.aBo.prototype={
$0(){var x=this.a.c
x.a=this.b
x.R()
return null},
$S:0}
A.b5O.prototype={
$0(){var x=$.a9.aw$.x.h(0,this.a.e)
return x==null?null:x.gaa()},
$S:1192}
A.b6q.prototype={
$1(d){return this.a.aDX()},
$S:2}
A.b65.prototype={
$1(d){return d.a==="hoy"},
$S:z+4}
A.b66.prototype={
$0(){var x,w=this.b,v=this.a,u=v.c,t=w.gnv()
v=this.c?v.a:v.b
x=$.aj()
x=new A.MA(u,t,new A.aaM(x),v,D.cq,D.uu,x)
x.a_(w.gaDZ())
return w.w=x},
$S:0}
A.b67.prototype={
$1(d){var x=this.a
x.y=!0
x.aef()},
$S:11}
A.b62.prototype={
$0(){this.a.Au()
return null},
$S:0}
A.b6m.prototype={
$1(d){var x=this.a.a
return B.cT(new B.an(x,new A.b6n(d),B.ah(x).j("an<1>")))},
$S:z+42}
A.b6n.prototype={
$1(d){var x=d.a
return x===this.a&&x!=="hoy"},
$S:z+4}
A.b6l.prototype={
$1(d){return d.a!=="hoy"},
$S:z+4}
A.b6k.prototype={
$0(){return this.a.z=!0},
$S:0}
A.b5S.prototype={
$0(){return this.a.Q=this.b},
$S:0}
A.b64.prototype={
$0(){return this.a.as=!0},
$S:0}
A.b68.prototype={
$0(){return this.a.ch++},
$S:0}
A.b69.prototype={
$0(){var x=this.a
x.at=this.b
x.x=!0},
$S:0}
A.b6j.prototype={
$0(){var x=this.a
x.at=x.x=!1;++x.ch},
$S:0}
A.b5P.prototype={
$0(){return this.a.ax=null},
$S:0}
A.b63.prototype={
$0(){var x,w,v=this.a
if(v.c==null||v.ay||v.dx.gbG())return
x=$.a9.aw$.d.c
if(x==null||C.c.v(v.dx.gd9(),x)){w=v.db
w=w==null?null:w.b
w=w===!0}else w=!1
if(w)v.dx.bA()},
$S:0}
A.b5V.prototype={
$0(){var x=this.a
if(x.c!=null)x.P(new A.b5U(x))},
$S:0}
A.b5U.prototype={
$0(){return this.a.fy=!0},
$S:0}
A.b5W.prototype={
$0(){var x=this.a
if(x.c!=null)x.P(new A.b5T(x))},
$S:0}
A.b5T.prototype={
$0(){return this.a.k2=!0},
$S:0}
A.b61.prototype={
$1(d){var x,w=!1
if(this.a.c!=null){x=this.b
if(x!=null){w=x.e
w=w==null?null:w.e!=null
w=w===!0&&x.b&&C.c.cg(x.gd9(),B.fh())}}if(w)this.b.bA()},
$S:2}
A.b6p.prototype={
$2(d,e){var x,w=B.P(1/0,e.a,e.b),v=B.P(1/0,e.c,e.d),u=B.R(d,C.ag,y.l).w,t=B.ap(d,C.w)
t=t==null?null:t.gam()
x=this.b
return new B.dj(new A.b6o(this.a,x,new A.Mu(new B.y(w,v),u.r,C.b.t((t==null?C.u:t).a4(14)/14,1,1.3))),null,x,null)},
$S:162}
A.b6o.prototype={
$2(d,e){return this.a.aE5(d,this.b,this.c)},
$S:30}
A.b6a.prototype={
$0(){var x=this.a
x.r=null
x.R()
return null},
$S:0}
A.b6e.prototype={
$1(d){return B.nn(C.aH,this.a?d.$0():C.a4,C.dj,!0,null,!1)},
$S:1193}
A.b6b.prototype={
$0(){return new A.yT(this.b,this.c,this.a.gqf(),null)},
$S:z+43}
A.b6c.prototype={
$0(){return new A.DM(this.a,null)},
$S:z+44}
A.b6d.prototype={
$0(){var x=this.b,w=x.as,v=this.a,u=v.b.a
return new A.tc(!w,new A.Mq(B.NY(u,C.c.d5(u,v.a)+1),v.b.ahI(v.a),x.gnv().y,this.c,x.gqf(),x.gTl(),null),null)},
$S:z+45}
A.b6g.prototype={
$0(){return this.a.ab6(!1)},
$S:0}
A.b6h.prototype={
$0(){return this.a.ab6(!0)},
$S:0}
A.b6i.prototype={
$1(d){var x=this.a
x.P(new A.b6f(x,d))
x.QT()},
$S:z+46}
A.b6f.prototype={
$0(){return this.a.ax=this.b},
$S:0}
A.b5Q.prototype={
$1(d){this.a.sa0F(d)
return d},
$S:5}
A.b5R.prototype={
$1(d){this.a.sa0F(d)
return d},
$S:5}
A.b6_.prototype={
$0(){return A.bwm(this.a,this.b)},
$S:z+47}
A.b60.prototype={
$1(d){var x,w=null,v=d.b.length,u=y.p,t=B.a([new B.ey("Intervalo PBDB",this.b,w),new B.ey("Registros con paleoposici\xf3n",""+v,w),D.aZw],u)
if(v!==0){v=this.a
x=this.c
t.push(B.au(B.a([B.bf(B.fS(B.z(v.CW===x.a?"Ocultar f\xf3siles":"Ver en el globo",w,w,w,w,w,w,w,w,w,w),w,new A.b5Y(v,x,d),w),1),new B.ob(new A.b5Z(d),"Exportar f\xf3siles",w)],u),C.r,C.f,C.i,0,w))}return B.S(t,C.r,w,C.f,C.i,0,C.k)},
$S:z+48}
A.b5Y.prototype={
$0(){var x=this.a
x.P(new A.b5X(x,this.b,this.c))
x.w.f8(D.cq)},
$S:0}
A.b5X.prototype={
$0(){var x,w,v,u=this.a,t=this.b.a
u.CW=u.CW===t?null:t
t=B.a([],y.Q)
for(x=this.c.b,w=x.length,v=0;v<w;++v)t.push(x[v].w)
u.cx=t},
$S:0}
A.b5Z.prototype={
$0(){var x,w,v,u,t="[^a-z0-9]+",s=this.a,r=s.a,q=B.bS(t,!0,!1)
q=B.cw(r.toLowerCase(),q,"_")
x=B.bS("^_+|_+$",!0,!1)
B.cw(q,x,"")
q=s.c
x=B.e9(q,!0)
B.cw(x,"-","")
x=A.c9G(s)
w=B.e9(q,!1)
s=""+s.b.length
v=C.e.aF(w,0,10)
u=B.cw(v,"-","")
v=B.bS(t,!0,!1)
return new B.oa(x,new B.rF("Paleobiology Database (PBDB), CC BY 4.0 (https://paleobiodb.org). Ocurrencias f\xf3siles marinas del intervalo "+r+" ("+s+" registros con paleocoordenadas reconstruidas por modelo tect\xf3nico). Consultado v\xeda Nautila (https://nautila.app) el "+w+".",C.c.aD(B.a(["@misc{pbdb_"+B.cw(r.toLowerCase(),v,"_")+"_"+u+",","  author = {{Paleobiology Database}},","  title = {{Marine fossil occurrences for "+B.as6(r)+"}},","  howpublished = {Paleobiology Database API v1.2, CC BY 4.0},","  year = {"+B.ct(q.ce())+"},","  url = {https://paleobiodb.org},","  note = {"+s+" registros marinos con paleocoordenadas. Consultado v\xeda Nautila el "+w+".},","}"],y.s),"\n")))},
$S:81}
A.b6P.prototype={
$1(d){var x=this.a
if(x.c!=null)x.I6(x.a.d).bA()},
$S:2}
A.b6H.prototype={
$0(){return this.a.GL(-1)},
$S:0}
A.b6I.prototype={
$0(){return this.a.GL(1)},
$S:0}
A.b6J.prototype={
$0(){var x=this.a
return x.GL(-x.gQ1())},
$S:0}
A.b6K.prototype={
$0(){var x=this.a
return x.GL(x.gQ1())},
$S:0}
A.b6G.prototype={
$1(d){return this.a.I6(d).gbG()},
$S:z+4}
A.b6N.prototype={
$2(a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=null,a3={}
a3.a=a3.b=null
x=this.a
w=x.a
w.toString
v=w.c
u=w.d
a3.b=u
a3.a=w.f
t=x.gQ1()
s=C.b.bV(v.length/t)
r=this.b
q=a5.d
p=r.ajv(new B.y(B.P(1/0,a5.a,a5.b),B.P(1/0,a5.c,q)))
o=this.c
n=p.b
m=A.c3k(a4,v,new B.y((p.a-o*(t-1))/t-6,(n-o*(s-1))/s-6),B.b8(w.e.a)===C.D)
w=new B.Q(3,3,3,3)
l=m.c
k=w.ge9()
w=l.b+(w.gcL()+w.gcO())
j=w+o
i=j*s-o-n
n=x.f
q=n==null?x.f=B.kB(Math.max(0,Math.min(i,r.b+(C.h.dD(C.c.d5(v,u),t)+0.5)*j-q/2)),!0,a2,a2):n
h=new A.b6O(a3,x,new B.y(l.a+k,w),m)
x=i>0.5
w=x?a2:C.v1
n=y.p
l=B.a([],n)
for(k=B.ah(v),g=k.c,k=k.j("eD<1>"),f=0;f<v.length;f+=t){e=B.a([],n)
for(d=new B.eD(v,f,a2,k),d.kz(v,f,a2,g),d=d.iC(0,t),a0=d.$ti,d=new B.ba(d,d.gI(0),a0.j("ba<aC.E>")),a0=a0.j("aC.E");d.p();){a1=d.d
e.push(h.$1(a1==null?a0.a(a1):a1))}l.push(B.au(e,C.r,C.f,C.i,o,a2))}w=B.a([B.dn(B.S(l,C.r,a2,C.f,C.i,o,C.k),C.p,q,C.a2,a2,r,w,a2,!1,C.Z)],n)
if(x)w.push(B.bn(a2,D.acj,r.b,a2,0,0,0,a2))
return B.aL(C.I,w,C.p,C.aa,a2)},
$S:157}
A.b6O.prototype={
$1(d){var x=this,w=d.a,v=w==="hoy"?"Aqu\xed y ahora":"Hace "+A.K0(d.y),u=x.a,t=u.b,s=x.d
return B.tR(B.ca(new A.b6L(u,d,s),null,d.c+". "+v,44,x.b.I6(d),d===t,new A.b6M(u,d),s.a.a[5]+3,C.hx,null),new B.ax(w,y.O),x.c)},
$S:z+49}
A.b6M.prototype={
$0(){return this.a.a.$1(this.b)},
$S:0}
A.b6L.prototype={
$2(d,e){var x=this.b
return new A.Hw(x,this.c,x===this.a.b,e,null)},
$S:z+50}
A.b7A.prototype={
$1(d){var x=this
return x.a.bl(A.yS(x.b,C.c.ga6(x.c)).zt(d,x.d.a[2]))},
$S:156}
A.b7v.prototype={
$1(d){var x=d.a==="hoy"?"Aqu\xed y ahora":"Hace "+A.K0(d.y)
return A.bRn(B.cw(x," ","\xa0"),this.a)>this.b},
$S:z+4}
A.b7w.prototype={
$1(d){return this.a.bl(A.yS(this.b,this.c).EM(d).ed(D.aor))},
$S:156}
A.b7B.prototype={
$1(d){return J.rq(d,new A.b7C(),y.i).bM(0,C.bi)},
$S:1194}
A.b7C.prototype={
$1(d){return d.a.b},
$S:1195}
A.b7x.prototype={
$2(d,e){return new B.c5(d,e.b,y.fb)},
$S:z+51}
A.b7y.prototype={
$1(d){return d.b},
$S:1196}
A.b7z.prototype={
$2(d,e){var x,w=d.r
w.toString
x=e.r
x.toString
return w<=x?d:e},
$S:1197}
A.b1J.prototype={
$4(d,e,f,g){var x=null
return new B.ae(x,f,new B.be(new B.db(0,g),1,x,B.z(d,x,x,x,x,x,e,this.a.a?C.ay:C.af,x,x,C.u),x),x)},
$S:1198}
A.b2r.prototype={
$2(d,e){var x=null
return B.k5(new B.bm(new B.av(C.o.B(e?0.1:0),x,x,x,x,x,C.bX),C.a1,B.cx(new A.pP(D.Bb,C.o,this.a.d,x),x,x),x),48)},
$S:63}
A.aCv.prototype={
$5$alignment$alignmentPolicy$curve$duration(d,e,f,g,h){var x
d.bA()
x=d.e
if(x!=null)B.qB(x,0.5,C.er,C.b9,C.t)},
$1(d){var x=null
return this.$5$alignment$alignmentPolicy$curve$duration(d,x,x,x,x)},
$2$alignmentPolicy(d,e){return this.$5$alignment$alignmentPolicy$curve$duration(d,null,e,null,null)},
$4$alignment$curve$duration(d,e,f,g){return this.$5$alignment$alignmentPolicy$curve$duration(d,e,null,f,g)},
$S:223}
A.aDL.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o
for(x=B.b9(this.a.a,0,y.dc),w=J.a1(x.a),x=x.b,v=new B.b1(w,x),u=this.c,t=d.a,s=this.b;v.p();){r=v.c
r=r>=0?new B.j(x+r,w.gC()):B.V(B.ay())
q=r.b
p=q.a
o=q.c
J.ai(t.save())
t.translate(p.a-o.a*s,p.b-o.b*s)
t.scale(s,s)
u[r.a].a1(d,C.j)
t.restore()}},
$S:35}
A.aDK.prototype={
$1(d){var x,w,v,u,t,s=this
d.a4(0.25)
x=s.a
$.n()
w=B.m()
v=s.b
u=s.c
t=s.d
w.skf(B.q4(v.a*u*t,v.b*u*t,C.cd))
d.dB(new B.i(0,0,0+x.a,0+x.b),w)
s.e.$1(d)
d.a.restore()},
$S:35}
A.aDM.prototype={
$3(d,e,f){var x,w
if(f<0.004)return
x=this.a.a
$.n()
w=B.m()
w.r=B.rK(0,0,0,f).gl()
w.Q=C.ef
this.b.hm(d,e,x,w)},
$S:1199}
A.aGD.prototype={
$1(d){var x,w,v,u,t=this.a,s=t.y=!1,r=t.w.$0()
if(t.z||r==null||r.y==null)return
x=B.a([],y.x)
for(w=t.x,w=B.dg(w,w.r,B.G(w).c),v=w.$ti.c;w.p();){u=w.d
if(u==null)u=v.a(u)
if(u.y!=null?u.fy!=null:s){u=A.bZO(u,r)
if(u!=null)x.push(u)}}if(!B.d3(x,t.a))t.sl(x)},
$S:2}
A.aGE.prototype={
$1(d){var x=d.b9(this.a),w=d.gD()
return B.eH(x,new B.i(0,0,0+w.a,0+w.b))},
$S:1200}
A.aGG.prototype={
$1(d){return this.a.ay=!1},
$S:2}
A.aGF.prototype={
$1(d){var x=this.a
if(x.f.length!==0)x.R()},
$S:2}
A.big.prototype={
$0(){var x=this.a,w=this.b
x.b=x.b*10+(w.gli()-48);++x.a;++w.b},
$S:0}
A.aT0.prototype={
$2(d,e){var x=this.a,w=x.d
return B.bo(null,null,null,new A.anQ(e,w,x.e,D.arZ,new B.d_(B.a([e,w],y.A))),C.G)},
$S:48}
A.bm7.prototype={
$1(d){return B.H(this.a,this.b,d).r3()+0.05},
$S:1}
A.b47.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.w)x.a.c.w.$1(!1)},
$S:2}
A.bsa.prototype={
$1(d){return d.a===this.a},
$S:z+52}
A.bs9.prototype={
$1(d){var x,w,v,u,t,s,r,q=null,p=y.p,o=B.a([],p)
for(x=J.a1(d),w=this.a,v=w.e,u=w.d,w=w.f,t=this.b;x.p();){s=x.gC()
r=s.a
C.c.H(o,B.a([new B.be(new B.db(r[2]*2-1,0),q,q,new A.ao9(s,u,v.h(0,r[0])),q),new B.ae(q,t,q,w.h(0,r[0]))],p))}return B.S(o,C.F,q,C.f,C.i,0,C.k)},
$S:z+53}
A.bo5.prototype={
$0(){return this.b.d.r.$1(this.a.c)},
$S:0}
A.bo4.prototype={
$2(d,e){var x=this,w=null,v=x.a,u=x.c
return new B.ae(v.a,w,B.S(B.a([B.z(x.b,w,w,w,w,w,u.zs(13).ed(D.ao8),C.ay,w,w,w),B.z(v.c.c,w,w,w,w,w,u.Og(17,C.U).ed(D.DQ),C.ay,w,w,w),new A.ag8(e,new A.pu(v.c,x.d,v.b,w),w)],y.p),C.r,w,C.f,C.N,2,C.b0J),w)},
$S:63}
A.bo6.prototype={
$2(d,e){var x=this.a.d
return new A.Hs(e,7+C.h.F(x*37,5),x*1.7,new B.cv(this.b,null),null)},
$S:z+54}
A.aZX.prototype={
$2(d,e){return this.a.w7(d,e)},
$S:22}
A.aVC.prototype={
$2(d,e){var x,w=e.ax
w.toString
x=d.ax
x.toString
return C.b.bb(w,x)},
$S:z+55}
A.aVD.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.b,h=i?16:k.c+16,g=i?260:420
i=k.d
x=B.cT(i)
x=x==null?j:x.ax
if(x==null)x=0
w=(e.b-h)*0.97/Math.max(x,2)
for(h=i.length,x=k.a,v=x.d.b,u=0;u<i.length;i.length===h||(0,B.p)(i),++u){t=i[u]
s=v.h(0,t.z)
s.toString
r=t.ax
r.toString
w=Math.min(w,g/A.as_(t,s,r).b)}h=B.a([],y.p)
s=y.T
i=B.a4(i,s)
i.push(D.n1)
i=B.b9(i,0,s)
s=J.a1(i.a)
i=i.b
r=new B.b1(s,i)
q=k.c
while(r.p()){p={}
o=r.c
o=o>=0?new B.j(i+o,s.gC()):B.V(B.ay())
p.a=null
t=p.a=o.b
n=v.h(0,t.z)
if(n!=null){m=t.ax
m.toString
m=A.as_(t,n,m)
l=Math.max(m.a*w,6)
m=Math.max(m.b*w,6)
p=t===D.n1?j:new A.aVB(p,x)
h.push(new A.ams(t,n,new B.y(l,m),q,o.a===0,p,j))}}i=k.e
if(i.length!==0)h.push(B.cs(C.aD,new B.bw(C.n6,B.z("Sin medida fiable, no se pueden comparar: "+C.c.aD(i,", ")+".",j,j,j,j,j,k.f.pY(13,C.o.B(0.85)),j,j,j,j),j),C.x,j,j,j,j,j,j,j,D.AR,j,j,j))
return B.S(h,C.F,j,C.f,C.i,0,C.k)},
$S:66}
A.aVB.prototype={
$0(){return this.b.f.$1(this.a.a)},
$S:0}
A.bk8.prototype={
$1(d){var x=null,w=d?C.zH:x,v=this.a,u=v.r?x:D.xA
v=v.f===0?10:6
return new B.bm(new B.av(w,x,u,x,x,x,C.z),C.a1,new B.a3(new B.Q(0,v,0,v),this.b,x),x)},
$S:154}
A.bk6.prototype={
$2(d,e){return this.a.$1(e)},
$S:52}
A.aue.prototype={
$2(d,e){var x,w,v,u,t,s=this,r=null,q=e.b,p=s.b,o=p?190:20,n=s.c,m=n.a,l=s.d
n=n.b
x=Math.min((q-o)/(m+l.a),114/Math.max(n,l.b))
w=l.a3(0,x)
m=Math.max(m*x,2)
l=s.a
v=l.a2N(new B.y(m,Math.max(n*x,2)))
u=B.z(s.e,r,r,r,r,r,s.f,r,r,r,r)
o=w.a
n=y.p
l=B.a([B.bn(0,s.r?new A.adz(w.a,r):new A.pu(D.n1,s.w,l.a2N(w),r),r,r,0,r,r,r),B.bn(0,new A.pu(l.c,s.x,v,r),r,r,o+16-(v.a-m)/2,r,r,r)],n)
if(p)l.push(B.bn(4,u,r,r,Math.min(o+m+28,q-s.y),r,r,r))
t=new B.ae(q,120,B.aL(C.I,l,C.x,C.aa,r),r)
return p?t:B.S(B.a([t,u],n),C.q,r,C.f,C.N,6,C.k)},
$S:238}
A.bmK.prototype={
$0(){var x=this,w=x.a
w.e=x.b
w.f=x.c
w.r=x.d},
$S:0}
A.bmL.prototype={
$1(d){this.a.aeo(d.a)
return!0},
$S:103}
A.bmM.prototype={
$1(d){this.a.aeo(d.a)
return!0},
$S:125}
A.bmN.prototype={
$2(d,e){var x,w,v=null,u=this.a,t=u.a
t.toString
u=u.r
x=u?C.p:C.x
w=this.b?C.hG:new B.a7(0,1/0,e.d,1/0)
return B.dn(new B.bw(w,t.i0(d,u),v),x,v,C.bq,v,v,v,v,!1,C.Z)},
$S:147}
A.bmP.prototype={
$1(d){return d?C.ah:C.T},
$S:1201}
A.bmO.prototype={
$1(d){var x,w,v,u=this.b,t=Math.min(24/(u?d.c-d.a:d.d-d.b),0.5),s=u?C.V:C.a8
u=u?C.aq:C.a7
x=B.a([0,t,1-t,1],y.n)
w=this.c
v=this.a
return new B.cC(s,u,C.m,B.a([w.$1(v.e),C.T,C.T,w.$1(v.f)],y.W),x,null).eF(d)},
$S:168}
A.avb.prototype={
$1(d){var x,w,v=B.a([],y.p)
for(x=d.length,w=0;w<d.length;d.length===x||(0,B.p)(d),++w)v.push(new A.m9(d[w],null))
return v},
$S:z+56}
A.ava.prototype={
$0(){return this.b.y.$1(this.a.a)},
$S:0}
A.avc.prototype={
$0(){return this.a.z.$1(D.jh)},
$S:0}
A.avd.prototype={
$0(){return this.a.z.$1(D.jg)},
$S:0}
A.ave.prototype={
$0(){return this.b.Q.$1(this.a.a)},
$S:0}
A.b4a.prototype={
$0(){var x=this.a
return x.P(new A.b48(x))},
$S:0}
A.b48.prototype={
$0(){var x=this.a
return x.d=!x.gUC()},
$S:0}
A.b49.prototype={
$2(d,e){var x=null,w=this.a
return new B.be(C.V,1,1,B.z("Con m\xe1s detalle",x,x,x,x,x,w.ot(14,e?C.l:w.a.ay,C.ba),x,x,x,x),x)},
$S:102}
A.b0j.prototype={
$1(d){return B.me(0,4,this.a.a*d,12,C.dI)},
$S:1202}
A.bfN.prototype={
$2(d,e){var x=null,w=this.c,v=B.z(this.b,x,x,x,x,x,w.pY(15,D.fO),x,x,x,x)
w=w.zy(34,1.1)
return new B.bm(D.Te,C.a1,new B.a3(C.t1,B.S(B.a([v,new A.fH(this.a.c.b,w.b3J(e?C.ew:x,0.6),!1,!1,x)],y.p),C.q,x,C.f,C.i,0,C.k),x),x)},
$S:67}
A.bip.prototype={
$1(d){var x=this.a
if(x.c!=null)x.a.c.r.$1(x.y)},
$S:2}
A.bin.prototype={
$1(d){this.a.aeK()
return!1},
$S:103}
A.bio.prototype={
$1(d){var x=this.a,w=this.b
return new B.cC(C.a8,C.a7,C.m,B.a([C.ah,C.C,C.C,x.a>0?C.ah:C.C],y.W),B.a([x.c/w,x.b/w,1-x.a/w,1],y.n),null).eF(d)},
$S:168}
A.brm.prototype={
$2(d,e){var x=null,w=this.a,v=A.JS(w.b,w.c,e.b,w.d,w.a),u=w.a?v.a.a:x
return new B.ae(u,x,B.z(w.b,x,x,x,x,x,v.b,x,x,x,w.d),x)},
$S:227};(function aliases(){var x=A.a0_.prototype
x.avB=x.i
x=A.a_Q.prototype
x.avo=x.i
x=A.a_R.prototype
x.avq=x.ap
x.avp=x.i
x=A.a_S.prototype
x.avr=x.i
x=A.a_T.prototype
x.avt=x.ap
x.avs=x.i
x=A.a_U.prototype
x.avu=x.i
x=A.a_W.prototype
x.avx=x.ap
x.avw=x.i})();(function installTearOffs(){var x=a._static_1,w=a._instance_2u,v=a._instance_0u,u=a._instance_1u,t=a.installStaticTearOff
x(A,"c89","c2V",8)
w(A.Tq.prototype,"gay9","aya",1)
var s
v(s=A.Tr.prototype,"gayc","ayd",0)
u(s,"gaye","ayf",13)
v(A.Vr.prototype,"ghD","d4",0)
u(A.a46.prototype,"gaDm","a6d",25)
x(A,"c9p","Cw",57)
v(s=A.Vf.prototype,"ga9K","a9L",0)
v(s,"gQK","aDo",0)
v(s=A.Ms.prototype,"gYo","Dy",0)
v(s,"gbI","i",0)
v(s=A.UP.prototype,"gaEy","a6z",0)
v(s,"gaNN","aaB",0)
v(s,"ghD","d4",0)
v(s,"gQN","aDL",0)
u(s,"gaDJ","aDK",8)
v(s,"gacD","aUc",0)
v(s,"gaDq","aDr",0)
u(s,"gaDv","aDw",16)
u(s,"gaDx","aDy",17)
u(s,"gaDD","aDE",18)
u(s,"gaDF","aDG",19)
u(s,"gaDB","aDC",11)
u(s,"gaDz","aDA",21)
w(s,"gaDt","aDu",1)
v(A.Mw.prototype,"gbI","i",0)
w(A.Mv.prototype,"gazj","azk",23)
v(A.a_u.prototype,"ghD","d4",0)
v(A.Mt.prototype,"gbI","i",0)
x(A,"c9q","bwi",58)
v(A.RB.prototype,"gbI","i",0)
v(s=A.UR.prototype,"ghD","d4",0)
u(s,"gaO0","aaI",29)
x(A,"c9u","ccu",5)
x(A,"c9r","c8L",5)
x(A,"c9s","cbc",5)
x(A,"c9t","cc0",5)
v(s=A.US.prototype,"gQR","QS",0)
v(s,"ghD","d4",0)
u(s,"gaUa","aUb",32)
v(s=A.MA.prototype,"gani","bbe",0)
v(s,"gb2v","Wu",0)
v(s,"gbdL","bdM",0)
u(s,"gN4","mY",35)
u(s,"gbek","bel",36)
v(s,"gbI","i",0)
v(s=A.UV.prototype,"gaGz","a7M",0)
v(s,"ga6n","a6o",0)
v(s,"ga7_","aFu",0)
v(s,"gaTY","aTZ",0)
v(s,"ga38","ayy",0)
u(s,"gTl","aSX",38)
u(s,"gaE3","aE4",10)
u(s,"gaE8","aE9",10)
w(s,"gaE1","aE2",1)
w(s,"gaKU","a8V",1)
v(s,"ga8R","aKJ",0)
u(s,"gaax","aNF",60)
v(s,"gaDZ","aE_",0)
v(s=A.UX.prototype,"ghD","d4",0)
w(s,"gaEa","aEb",1)
v(A.O9.prototype,"gbI","i",0)
v(A.Uv.prototype,"gaW5","aW6",0)
v(s=A.Xh.prototype,"gaYp","aeK",0)
v(s,"gUE","aYq",0)
v(A.a_g.prototype,"ghD","d4",0)
t(A,"cbn",0,null,["$19$background$backgroundColor$color$decoration$decorationColor$decorationStyle$decorationThickness$fontFeatures$fontSize$fontStyle$fontWeight$foreground$height$letterSpacing$locale$shadows$textBaseline$textStyle$wordSpacing","$0","$1$color","$2$color$fontSize","$1$fontSize","$2$fontSize$fontStyle","$3$color$letterSpacing$shadows","$4$fontSize$height$letterSpacing$shadows","$2$color$shadows","$1$shadows","$2$decoration$decorationColor","$3$fontSize$height$letterSpacing","$2$color$height","$3$color$fontStyle$fontWeight","$2$fontSize$height","$2$color$fontSize","$1$fontWeight","$4$color$fontSize$height$shadows","$3$color$fontSize$letterSpacing","$3$color$fontSize$fontStyle","$1$height","$3$fontSize$height$shadows","$2$height$shadows","$3$color$fontSize$height","$5$color$fontSize$fontStyle$height$shadows","$4$color$fontSize$fontWeight$height","$2$fontSize$shadows","$3$fontSize$letterSpacing$shadows","$3$color$height$shadows","$5$color$fontSize$height$letterSpacing$shadows","$3$color$fontSize$shadows","$3$color$decoration$decorationColor","$2$color$height","$5$color$fontSize$fontWeight$height$letterSpacing","$2$fontSize$fontWeight","$1$letterSpacing","$2$fontSize$letterSpacing","$1$textStyle","$18$background$backgroundColor$color$decoration$decorationColor$decorationStyle$decorationThickness$fontFeatures$fontSize$fontStyle$fontWeight$foreground$height$letterSpacing$locale$shadows$textBaseline$wordSpacing","$2$decoration$decorationThickness","$4$color$fontSize$height$letterSpacing","$4$color$decoration$fontSize$shadows","$5$color$decoration$decorationColor$decorationThickness$fontSize","$2$color$fontWeight","$3$color$fontSize$letterSpacing","$3$fontSize$fontWeight$height","$2$color$fontWeight","$4$fontSize$fontWeight$height$letterSpacing","$4$color$decoration$decorationColor$fontSize","$4$color$fontSize$fontStyle$height","$3$fontSize$fontStyle$height","$3$color$fontSize$height","$4$color$fontSize$height$shadows","$3$color$height$letterSpacing","$3$color$fontWeight$letterSpacing","$1$fontStyle","$2$color$letterSpacing","$1$fontFeatures","$3$fontSize$fontWeight$letterSpacing","$4$color$fontSize$height$letterSpacing"],["cj",function(){var r=null
return A.cj(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.cj(r,r,d,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cj(r,r,d,r,r,r,r,r,e,r,r,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.cj(r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cj(r,r,r,r,r,r,r,r,d,e,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cj(r,r,d,r,r,r,r,r,r,r,r,r,r,e,r,f,r,r,r)},function(d,e,f,g){var r=null
return A.cj(r,r,r,r,r,r,r,r,d,r,r,r,e,f,r,g,r,r,r)},function(d,e){var r=null
return A.cj(r,r,d,r,r,r,r,r,r,r,r,r,r,r,r,e,r,r,r)},function(d){var r=null
return A.cj(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,r)},function(d,e){var r=null
return A.cj(r,r,r,d,e,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cj(r,r,r,r,r,r,r,r,d,r,r,r,e,f,r,r,r,r,r)},function(d,e){var r=null
return A.cj(r,r,d,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cj(r,r,d,r,r,r,r,r,r,e,f,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cj(r,r,r,r,r,r,r,r,d,r,r,r,e,r,r,r,r,r,r)},function(d,e){var r=null
return A.cj(r,r,d,r,r,r,r,r,e,r,r,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.cj(r,r,r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cj(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,g,r,r,r)},function(d,e,f){var r=null
return A.cj(r,r,d,r,r,r,r,r,e,r,r,r,r,f,r,r,r,r,r)},function(d,e,f){var r=null
return A.cj(r,r,d,r,r,r,r,r,e,f,r,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.cj(r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cj(r,r,r,r,r,r,r,r,d,r,r,r,e,r,r,f,r,r,r)},function(d,e){var r=null
return A.cj(r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,e,r,r,r)},function(d,e,f){var r=null
return A.cj(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,r,r,r,r)},function(d,e,f,g,h){var r=null
return A.cj(r,r,d,r,r,r,r,r,e,f,r,r,g,r,r,h,r,r,r)},function(d,e,f,g){var r=null
return A.cj(r,r,d,r,r,r,r,r,e,r,f,r,g,r,r,r,r,r,r)},function(d,e){var r=null
return A.cj(r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,e,r,r,r)},function(d,e,f){var r=null
return A.cj(r,r,r,r,r,r,r,r,d,r,r,r,r,e,r,f,r,r,r)},function(d,e,f){var r=null
return A.cj(r,r,d,r,r,r,r,r,r,r,r,r,e,r,r,f,r,r,r)},function(d,e,f,g,h){var r=null
return A.cj(r,r,d,r,r,r,r,r,e,r,r,r,f,g,r,h,r,r,r)},function(d,e,f){var r=null
return A.cj(r,r,d,r,r,r,r,r,e,r,r,r,r,r,r,f,r,r,r)},function(d,e,f){var r=null
return A.cj(r,r,d,e,f,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cj(r,r,d,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r,r)},function(d,e,f,g,h){var r=null
return A.cj(r,r,d,r,r,r,r,r,e,r,f,r,g,h,r,r,r,r,r)},function(d,e){var r=null
return A.cj(r,r,r,r,r,r,r,r,d,r,e,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.cj(r,r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,r,r,r)},function(d,e){var r=null
return A.cj(r,r,r,r,r,r,r,r,d,r,r,r,r,e,r,r,r,r,r)},function(d){var r=null
return A.cj(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,d,r)},function(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,a0,a1,a2){return A.cj(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,a0,a1,null,a2)},function(d,e){var r=null
return A.cj(r,r,r,d,r,r,e,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cj(r,r,d,r,r,r,r,r,e,r,r,r,f,g,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cj(r,r,d,e,r,r,r,r,f,r,r,r,r,r,r,g,r,r,r)},function(d,e,f,g,h){var r=null
return A.cj(r,r,d,e,f,r,g,r,h,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cj(r,r,d,r,r,r,r,r,r,r,e,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cj(r,r,d,r,r,r,r,r,e,r,r,r,r,f,r,r,r,r,r)},function(d,e,f){var r=null
return A.cj(r,r,r,r,r,r,r,r,d,r,e,r,f,r,r,r,r,r,r)},function(d,e){var r=null
return A.cj(r,r,d,r,r,r,r,r,r,r,e,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cj(r,r,r,r,r,r,r,r,d,r,e,r,f,g,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cj(r,r,d,e,f,r,r,r,g,r,r,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cj(r,r,d,r,r,r,r,r,e,f,r,r,g,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cj(r,r,r,r,r,r,r,r,d,e,r,r,f,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cj(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cj(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,g,r,r,r)},function(d,e,f){var r=null
return A.cj(r,r,d,r,r,r,r,r,r,r,r,r,e,f,r,r,r,r,r)},function(d,e,f){var r=null
return A.cj(r,r,d,r,r,r,r,r,r,r,e,r,r,f,r,r,r,r,r)},function(d){var r=null
return A.cj(r,r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cj(r,r,d,r,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r)},function(d){var r=null
return A.cj(r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cj(r,r,r,r,r,r,r,r,d,r,e,r,r,f,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cj(r,r,d,r,r,r,r,r,e,r,r,r,f,g,r,r,r,r,r)}],3,0)
t(A,"cbo",0,null,["$19$background$backgroundColor$color$decoration$decorationColor$decorationStyle$decorationThickness$fontFeatures$fontSize$fontStyle$fontWeight$foreground$height$letterSpacing$locale$shadows$textBaseline$textStyle$wordSpacing","$0","$1$color","$2$color$fontSize","$1$fontSize","$2$fontSize$fontStyle","$3$color$letterSpacing$shadows","$4$fontSize$height$letterSpacing$shadows","$2$color$shadows","$1$shadows","$2$decoration$decorationColor","$3$fontSize$height$letterSpacing","$2$color$height","$3$color$fontStyle$fontWeight","$2$fontSize$height","$2$color$fontSize","$1$fontWeight","$4$color$fontSize$height$shadows","$3$color$fontSize$letterSpacing","$3$color$fontSize$fontStyle","$1$height","$3$fontSize$height$shadows","$2$height$shadows","$3$color$fontSize$height","$5$color$fontSize$fontStyle$height$shadows","$4$color$fontSize$fontWeight$height","$2$fontSize$shadows","$3$fontSize$letterSpacing$shadows","$3$color$height$shadows","$5$color$fontSize$height$letterSpacing$shadows","$3$color$fontSize$shadows","$3$color$decoration$decorationColor","$2$color$height","$5$color$fontSize$fontWeight$height$letterSpacing","$2$fontSize$fontWeight","$1$letterSpacing","$2$fontSize$letterSpacing","$1$textStyle","$18$background$backgroundColor$color$decoration$decorationColor$decorationStyle$decorationThickness$fontFeatures$fontSize$fontStyle$fontWeight$foreground$height$letterSpacing$locale$shadows$textBaseline$wordSpacing","$2$decoration$decorationThickness","$4$color$fontSize$height$letterSpacing","$4$color$decoration$fontSize$shadows","$5$color$decoration$decorationColor$decorationThickness$fontSize","$2$color$fontWeight","$3$color$fontSize$letterSpacing","$3$fontSize$fontWeight$height","$2$color$fontWeight","$4$fontSize$fontWeight$height$letterSpacing","$4$color$decoration$decorationColor$fontSize","$4$color$fontSize$fontStyle$height","$3$fontSize$fontStyle$height","$3$color$fontSize$height","$4$color$fontSize$height$shadows","$3$color$height$letterSpacing","$3$color$fontWeight$letterSpacing","$1$fontStyle","$2$color$letterSpacing","$1$fontFeatures","$3$fontSize$fontWeight$letterSpacing","$4$color$fontSize$height$letterSpacing"],["cl",function(){var r=null
return A.cl(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.cl(r,r,d,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cl(r,r,d,r,r,r,r,r,e,r,r,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.cl(r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cl(r,r,r,r,r,r,r,r,d,e,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cl(r,r,d,r,r,r,r,r,r,r,r,r,r,e,r,f,r,r,r)},function(d,e,f,g){var r=null
return A.cl(r,r,r,r,r,r,r,r,d,r,r,r,e,f,r,g,r,r,r)},function(d,e){var r=null
return A.cl(r,r,d,r,r,r,r,r,r,r,r,r,r,r,r,e,r,r,r)},function(d){var r=null
return A.cl(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,r)},function(d,e){var r=null
return A.cl(r,r,r,d,e,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cl(r,r,r,r,r,r,r,r,d,r,r,r,e,f,r,r,r,r,r)},function(d,e){var r=null
return A.cl(r,r,d,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cl(r,r,d,r,r,r,r,r,r,e,f,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cl(r,r,r,r,r,r,r,r,d,r,r,r,e,r,r,r,r,r,r)},function(d,e){var r=null
return A.cl(r,r,d,r,r,r,r,r,e,r,r,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.cl(r,r,r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cl(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,g,r,r,r)},function(d,e,f){var r=null
return A.cl(r,r,d,r,r,r,r,r,e,r,r,r,r,f,r,r,r,r,r)},function(d,e,f){var r=null
return A.cl(r,r,d,r,r,r,r,r,e,f,r,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.cl(r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cl(r,r,r,r,r,r,r,r,d,r,r,r,e,r,r,f,r,r,r)},function(d,e){var r=null
return A.cl(r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,e,r,r,r)},function(d,e,f){var r=null
return A.cl(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,r,r,r,r)},function(d,e,f,g,h){var r=null
return A.cl(r,r,d,r,r,r,r,r,e,f,r,r,g,r,r,h,r,r,r)},function(d,e,f,g){var r=null
return A.cl(r,r,d,r,r,r,r,r,e,r,f,r,g,r,r,r,r,r,r)},function(d,e){var r=null
return A.cl(r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,e,r,r,r)},function(d,e,f){var r=null
return A.cl(r,r,r,r,r,r,r,r,d,r,r,r,r,e,r,f,r,r,r)},function(d,e,f){var r=null
return A.cl(r,r,d,r,r,r,r,r,r,r,r,r,e,r,r,f,r,r,r)},function(d,e,f,g,h){var r=null
return A.cl(r,r,d,r,r,r,r,r,e,r,r,r,f,g,r,h,r,r,r)},function(d,e,f){var r=null
return A.cl(r,r,d,r,r,r,r,r,e,r,r,r,r,r,r,f,r,r,r)},function(d,e,f){var r=null
return A.cl(r,r,d,e,f,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cl(r,r,d,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r,r)},function(d,e,f,g,h){var r=null
return A.cl(r,r,d,r,r,r,r,r,e,r,f,r,g,h,r,r,r,r,r)},function(d,e){var r=null
return A.cl(r,r,r,r,r,r,r,r,d,r,e,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.cl(r,r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,r,r,r)},function(d,e){var r=null
return A.cl(r,r,r,r,r,r,r,r,d,r,r,r,r,e,r,r,r,r,r)},function(d){var r=null
return A.cl(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,d,r)},function(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,a0,a1,a2){return A.cl(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,a0,a1,null,a2)},function(d,e){var r=null
return A.cl(r,r,r,d,r,r,e,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cl(r,r,d,r,r,r,r,r,e,r,r,r,f,g,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cl(r,r,d,e,r,r,r,r,f,r,r,r,r,r,r,g,r,r,r)},function(d,e,f,g,h){var r=null
return A.cl(r,r,d,e,f,r,g,r,h,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cl(r,r,d,r,r,r,r,r,r,r,e,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cl(r,r,d,r,r,r,r,r,e,r,r,r,r,f,r,r,r,r,r)},function(d,e,f){var r=null
return A.cl(r,r,r,r,r,r,r,r,d,r,e,r,f,r,r,r,r,r,r)},function(d,e){var r=null
return A.cl(r,r,d,r,r,r,r,r,r,r,e,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cl(r,r,r,r,r,r,r,r,d,r,e,r,f,g,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cl(r,r,d,e,f,r,r,r,g,r,r,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cl(r,r,d,r,r,r,r,r,e,f,r,r,g,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cl(r,r,r,r,r,r,r,r,d,e,r,r,f,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cl(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cl(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,g,r,r,r)},function(d,e,f){var r=null
return A.cl(r,r,d,r,r,r,r,r,r,r,r,r,e,f,r,r,r,r,r)},function(d,e,f){var r=null
return A.cl(r,r,d,r,r,r,r,r,r,r,e,r,r,f,r,r,r,r,r)},function(d){var r=null
return A.cl(r,r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cl(r,r,d,r,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r)},function(d){var r=null
return A.cl(r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cl(r,r,r,r,r,r,r,r,d,r,e,r,r,f,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cl(r,r,d,r,r,r,r,r,e,r,r,r,f,g,r,r,r,r,r)}],3,0)
t(A,"cbp",0,null,["$19$background$backgroundColor$color$decoration$decorationColor$decorationStyle$decorationThickness$fontFeatures$fontSize$fontStyle$fontWeight$foreground$height$letterSpacing$locale$shadows$textBaseline$textStyle$wordSpacing","$0","$1$color","$2$color$fontSize","$1$fontSize","$2$fontSize$fontStyle","$3$color$letterSpacing$shadows","$4$fontSize$height$letterSpacing$shadows","$2$color$shadows","$1$shadows","$2$decoration$decorationColor","$3$fontSize$height$letterSpacing","$2$color$height","$3$color$fontStyle$fontWeight","$2$fontSize$height","$2$color$fontSize","$1$fontWeight","$4$color$fontSize$height$shadows","$3$color$fontSize$letterSpacing","$3$color$fontSize$fontStyle","$1$height","$3$fontSize$height$shadows","$2$height$shadows","$3$color$fontSize$height","$5$color$fontSize$fontStyle$height$shadows","$4$color$fontSize$fontWeight$height","$2$fontSize$shadows","$3$fontSize$letterSpacing$shadows","$3$color$height$shadows","$5$color$fontSize$height$letterSpacing$shadows","$3$color$fontSize$shadows","$3$color$decoration$decorationColor","$2$color$height","$5$color$fontSize$fontWeight$height$letterSpacing","$2$fontSize$fontWeight","$1$letterSpacing","$2$fontSize$letterSpacing","$1$textStyle","$18$background$backgroundColor$color$decoration$decorationColor$decorationStyle$decorationThickness$fontFeatures$fontSize$fontStyle$fontWeight$foreground$height$letterSpacing$locale$shadows$textBaseline$wordSpacing","$2$decoration$decorationThickness","$4$color$fontSize$height$letterSpacing","$4$color$decoration$fontSize$shadows","$5$color$decoration$decorationColor$decorationThickness$fontSize","$2$color$fontWeight","$3$color$fontSize$letterSpacing","$3$fontSize$fontWeight$height","$2$color$fontWeight","$4$fontSize$fontWeight$height$letterSpacing","$4$color$decoration$decorationColor$fontSize","$4$color$fontSize$fontStyle$height","$3$fontSize$fontStyle$height","$3$color$fontSize$height","$4$color$fontSize$height$shadows","$3$color$height$letterSpacing","$3$color$fontWeight$letterSpacing","$1$fontStyle","$2$color$letterSpacing","$1$fontFeatures","$3$fontSize$fontWeight$letterSpacing","$4$color$fontSize$height$letterSpacing"],["cm",function(){var r=null
return A.cm(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.cm(r,r,d,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cm(r,r,d,r,r,r,r,r,e,r,r,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.cm(r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cm(r,r,r,r,r,r,r,r,d,e,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cm(r,r,d,r,r,r,r,r,r,r,r,r,r,e,r,f,r,r,r)},function(d,e,f,g){var r=null
return A.cm(r,r,r,r,r,r,r,r,d,r,r,r,e,f,r,g,r,r,r)},function(d,e){var r=null
return A.cm(r,r,d,r,r,r,r,r,r,r,r,r,r,r,r,e,r,r,r)},function(d){var r=null
return A.cm(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,r)},function(d,e){var r=null
return A.cm(r,r,r,d,e,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cm(r,r,r,r,r,r,r,r,d,r,r,r,e,f,r,r,r,r,r)},function(d,e){var r=null
return A.cm(r,r,d,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cm(r,r,d,r,r,r,r,r,r,e,f,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cm(r,r,r,r,r,r,r,r,d,r,r,r,e,r,r,r,r,r,r)},function(d,e){var r=null
return A.cm(r,r,d,r,r,r,r,r,e,r,r,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.cm(r,r,r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cm(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,g,r,r,r)},function(d,e,f){var r=null
return A.cm(r,r,d,r,r,r,r,r,e,r,r,r,r,f,r,r,r,r,r)},function(d,e,f){var r=null
return A.cm(r,r,d,r,r,r,r,r,e,f,r,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.cm(r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cm(r,r,r,r,r,r,r,r,d,r,r,r,e,r,r,f,r,r,r)},function(d,e){var r=null
return A.cm(r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,e,r,r,r)},function(d,e,f){var r=null
return A.cm(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,r,r,r,r)},function(d,e,f,g,h){var r=null
return A.cm(r,r,d,r,r,r,r,r,e,f,r,r,g,r,r,h,r,r,r)},function(d,e,f,g){var r=null
return A.cm(r,r,d,r,r,r,r,r,e,r,f,r,g,r,r,r,r,r,r)},function(d,e){var r=null
return A.cm(r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,e,r,r,r)},function(d,e,f){var r=null
return A.cm(r,r,r,r,r,r,r,r,d,r,r,r,r,e,r,f,r,r,r)},function(d,e,f){var r=null
return A.cm(r,r,d,r,r,r,r,r,r,r,r,r,e,r,r,f,r,r,r)},function(d,e,f,g,h){var r=null
return A.cm(r,r,d,r,r,r,r,r,e,r,r,r,f,g,r,h,r,r,r)},function(d,e,f){var r=null
return A.cm(r,r,d,r,r,r,r,r,e,r,r,r,r,r,r,f,r,r,r)},function(d,e,f){var r=null
return A.cm(r,r,d,e,f,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cm(r,r,d,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r,r)},function(d,e,f,g,h){var r=null
return A.cm(r,r,d,r,r,r,r,r,e,r,f,r,g,h,r,r,r,r,r)},function(d,e){var r=null
return A.cm(r,r,r,r,r,r,r,r,d,r,e,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.cm(r,r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,r,r,r)},function(d,e){var r=null
return A.cm(r,r,r,r,r,r,r,r,d,r,r,r,r,e,r,r,r,r,r)},function(d){var r=null
return A.cm(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,d,r)},function(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,a0,a1,a2){return A.cm(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,a0,a1,null,a2)},function(d,e){var r=null
return A.cm(r,r,r,d,r,r,e,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cm(r,r,d,r,r,r,r,r,e,r,r,r,f,g,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cm(r,r,d,e,r,r,r,r,f,r,r,r,r,r,r,g,r,r,r)},function(d,e,f,g,h){var r=null
return A.cm(r,r,d,e,f,r,g,r,h,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cm(r,r,d,r,r,r,r,r,r,r,e,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cm(r,r,d,r,r,r,r,r,e,r,r,r,r,f,r,r,r,r,r)},function(d,e,f){var r=null
return A.cm(r,r,r,r,r,r,r,r,d,r,e,r,f,r,r,r,r,r,r)},function(d,e){var r=null
return A.cm(r,r,d,r,r,r,r,r,r,r,e,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cm(r,r,r,r,r,r,r,r,d,r,e,r,f,g,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cm(r,r,d,e,f,r,r,r,g,r,r,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cm(r,r,d,r,r,r,r,r,e,f,r,r,g,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cm(r,r,r,r,r,r,r,r,d,e,r,r,f,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cm(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cm(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,g,r,r,r)},function(d,e,f){var r=null
return A.cm(r,r,d,r,r,r,r,r,r,r,r,r,e,f,r,r,r,r,r)},function(d,e,f){var r=null
return A.cm(r,r,d,r,r,r,r,r,r,r,e,r,r,f,r,r,r,r,r)},function(d){var r=null
return A.cm(r,r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cm(r,r,d,r,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r)},function(d){var r=null
return A.cm(r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cm(r,r,r,r,r,r,r,r,d,r,e,r,r,f,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cm(r,r,d,r,r,r,r,r,e,r,r,r,f,g,r,r,r,r,r)}],3,0)
t(A,"cbq",0,null,["$19$background$backgroundColor$color$decoration$decorationColor$decorationStyle$decorationThickness$fontFeatures$fontSize$fontStyle$fontWeight$foreground$height$letterSpacing$locale$shadows$textBaseline$textStyle$wordSpacing","$0","$1$color","$2$color$fontSize","$1$fontSize","$2$fontSize$fontStyle","$3$color$letterSpacing$shadows","$4$fontSize$height$letterSpacing$shadows","$2$color$shadows","$1$shadows","$2$decoration$decorationColor","$3$fontSize$height$letterSpacing","$2$color$height","$3$color$fontStyle$fontWeight","$2$fontSize$height","$2$color$fontSize","$1$fontWeight","$4$color$fontSize$height$shadows","$3$color$fontSize$letterSpacing","$3$color$fontSize$fontStyle","$1$height","$3$fontSize$height$shadows","$2$height$shadows","$3$color$fontSize$height","$5$color$fontSize$fontStyle$height$shadows","$4$color$fontSize$fontWeight$height","$2$fontSize$shadows","$3$fontSize$letterSpacing$shadows","$3$color$height$shadows","$5$color$fontSize$height$letterSpacing$shadows","$3$color$fontSize$shadows","$3$color$decoration$decorationColor","$2$color$height","$5$color$fontSize$fontWeight$height$letterSpacing","$2$fontSize$fontWeight","$1$letterSpacing","$2$fontSize$letterSpacing","$1$textStyle","$18$background$backgroundColor$color$decoration$decorationColor$decorationStyle$decorationThickness$fontFeatures$fontSize$fontStyle$fontWeight$foreground$height$letterSpacing$locale$shadows$textBaseline$wordSpacing","$2$decoration$decorationThickness","$4$color$fontSize$height$letterSpacing","$4$color$decoration$fontSize$shadows","$5$color$decoration$decorationColor$decorationThickness$fontSize","$2$color$fontWeight","$3$color$fontSize$letterSpacing","$3$fontSize$fontWeight$height","$2$color$fontWeight","$4$fontSize$fontWeight$height$letterSpacing","$4$color$decoration$decorationColor$fontSize","$4$color$fontSize$fontStyle$height","$3$fontSize$fontStyle$height","$3$color$fontSize$height","$4$color$fontSize$height$shadows","$3$color$height$letterSpacing","$3$color$fontWeight$letterSpacing","$1$fontStyle","$2$color$letterSpacing","$1$fontFeatures","$3$fontSize$fontWeight$letterSpacing","$4$color$fontSize$height$letterSpacing"],["cn",function(){var r=null
return A.cn(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.cn(r,r,d,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cn(r,r,d,r,r,r,r,r,e,r,r,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.cn(r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cn(r,r,r,r,r,r,r,r,d,e,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cn(r,r,d,r,r,r,r,r,r,r,r,r,r,e,r,f,r,r,r)},function(d,e,f,g){var r=null
return A.cn(r,r,r,r,r,r,r,r,d,r,r,r,e,f,r,g,r,r,r)},function(d,e){var r=null
return A.cn(r,r,d,r,r,r,r,r,r,r,r,r,r,r,r,e,r,r,r)},function(d){var r=null
return A.cn(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,r)},function(d,e){var r=null
return A.cn(r,r,r,d,e,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cn(r,r,r,r,r,r,r,r,d,r,r,r,e,f,r,r,r,r,r)},function(d,e){var r=null
return A.cn(r,r,d,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cn(r,r,d,r,r,r,r,r,r,e,f,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cn(r,r,r,r,r,r,r,r,d,r,r,r,e,r,r,r,r,r,r)},function(d,e){var r=null
return A.cn(r,r,d,r,r,r,r,r,e,r,r,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.cn(r,r,r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cn(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,g,r,r,r)},function(d,e,f){var r=null
return A.cn(r,r,d,r,r,r,r,r,e,r,r,r,r,f,r,r,r,r,r)},function(d,e,f){var r=null
return A.cn(r,r,d,r,r,r,r,r,e,f,r,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.cn(r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cn(r,r,r,r,r,r,r,r,d,r,r,r,e,r,r,f,r,r,r)},function(d,e){var r=null
return A.cn(r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,e,r,r,r)},function(d,e,f){var r=null
return A.cn(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,r,r,r,r)},function(d,e,f,g,h){var r=null
return A.cn(r,r,d,r,r,r,r,r,e,f,r,r,g,r,r,h,r,r,r)},function(d,e,f,g){var r=null
return A.cn(r,r,d,r,r,r,r,r,e,r,f,r,g,r,r,r,r,r,r)},function(d,e){var r=null
return A.cn(r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,e,r,r,r)},function(d,e,f){var r=null
return A.cn(r,r,r,r,r,r,r,r,d,r,r,r,r,e,r,f,r,r,r)},function(d,e,f){var r=null
return A.cn(r,r,d,r,r,r,r,r,r,r,r,r,e,r,r,f,r,r,r)},function(d,e,f,g,h){var r=null
return A.cn(r,r,d,r,r,r,r,r,e,r,r,r,f,g,r,h,r,r,r)},function(d,e,f){var r=null
return A.cn(r,r,d,r,r,r,r,r,e,r,r,r,r,r,r,f,r,r,r)},function(d,e,f){var r=null
return A.cn(r,r,d,e,f,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cn(r,r,d,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r,r)},function(d,e,f,g,h){var r=null
return A.cn(r,r,d,r,r,r,r,r,e,r,f,r,g,h,r,r,r,r,r)},function(d,e){var r=null
return A.cn(r,r,r,r,r,r,r,r,d,r,e,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.cn(r,r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,r,r,r)},function(d,e){var r=null
return A.cn(r,r,r,r,r,r,r,r,d,r,r,r,r,e,r,r,r,r,r)},function(d){var r=null
return A.cn(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,d,r)},function(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,a0,a1,a2){return A.cn(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,a0,a1,null,a2)},function(d,e){var r=null
return A.cn(r,r,r,d,r,r,e,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cn(r,r,d,r,r,r,r,r,e,r,r,r,f,g,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cn(r,r,d,e,r,r,r,r,f,r,r,r,r,r,r,g,r,r,r)},function(d,e,f,g,h){var r=null
return A.cn(r,r,d,e,f,r,g,r,h,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cn(r,r,d,r,r,r,r,r,r,r,e,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cn(r,r,d,r,r,r,r,r,e,r,r,r,r,f,r,r,r,r,r)},function(d,e,f){var r=null
return A.cn(r,r,r,r,r,r,r,r,d,r,e,r,f,r,r,r,r,r,r)},function(d,e){var r=null
return A.cn(r,r,d,r,r,r,r,r,r,r,e,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cn(r,r,r,r,r,r,r,r,d,r,e,r,f,g,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cn(r,r,d,e,f,r,r,r,g,r,r,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cn(r,r,d,r,r,r,r,r,e,f,r,r,g,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cn(r,r,r,r,r,r,r,r,d,e,r,r,f,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cn(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cn(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,g,r,r,r)},function(d,e,f){var r=null
return A.cn(r,r,d,r,r,r,r,r,r,r,r,r,e,f,r,r,r,r,r)},function(d,e,f){var r=null
return A.cn(r,r,d,r,r,r,r,r,r,r,e,r,r,f,r,r,r,r,r)},function(d){var r=null
return A.cn(r,r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cn(r,r,d,r,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r)},function(d){var r=null
return A.cn(r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cn(r,r,r,r,r,r,r,r,d,r,e,r,r,f,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cn(r,r,d,r,r,r,r,r,e,r,r,r,f,g,r,r,r,r,r)}],3,0)
t(A,"cbr",0,null,["$19$background$backgroundColor$color$decoration$decorationColor$decorationStyle$decorationThickness$fontFeatures$fontSize$fontStyle$fontWeight$foreground$height$letterSpacing$locale$shadows$textBaseline$textStyle$wordSpacing","$0","$1$color","$2$color$fontSize","$1$fontSize","$2$fontSize$fontStyle","$3$color$letterSpacing$shadows","$4$fontSize$height$letterSpacing$shadows","$2$color$shadows","$1$shadows","$2$decoration$decorationColor","$3$fontSize$height$letterSpacing","$2$color$height","$3$color$fontStyle$fontWeight","$2$fontSize$height","$2$color$fontSize","$1$fontWeight","$4$color$fontSize$height$shadows","$3$color$fontSize$letterSpacing","$3$color$fontSize$fontStyle","$1$height","$3$fontSize$height$shadows","$2$height$shadows","$3$color$fontSize$height","$5$color$fontSize$fontStyle$height$shadows","$4$color$fontSize$fontWeight$height","$2$fontSize$shadows","$3$fontSize$letterSpacing$shadows","$3$color$height$shadows","$5$color$fontSize$height$letterSpacing$shadows","$3$color$fontSize$shadows","$3$color$decoration$decorationColor","$2$color$height","$5$color$fontSize$fontWeight$height$letterSpacing","$2$fontSize$fontWeight","$1$letterSpacing","$2$fontSize$letterSpacing","$1$textStyle","$18$background$backgroundColor$color$decoration$decorationColor$decorationStyle$decorationThickness$fontFeatures$fontSize$fontStyle$fontWeight$foreground$height$letterSpacing$locale$shadows$textBaseline$wordSpacing","$2$decoration$decorationThickness","$4$color$fontSize$height$letterSpacing","$4$color$decoration$fontSize$shadows","$5$color$decoration$decorationColor$decorationThickness$fontSize","$2$color$fontWeight","$3$color$fontSize$letterSpacing","$3$fontSize$fontWeight$height","$2$color$fontWeight","$4$fontSize$fontWeight$height$letterSpacing","$4$color$decoration$decorationColor$fontSize","$4$color$fontSize$fontStyle$height","$3$fontSize$fontStyle$height","$3$color$fontSize$height","$4$color$fontSize$height$shadows","$3$color$height$letterSpacing","$3$color$fontWeight$letterSpacing","$1$fontStyle","$2$color$letterSpacing","$1$fontFeatures","$3$fontSize$fontWeight$letterSpacing","$4$color$fontSize$height$letterSpacing"],["cp",function(){var r=null
return A.cp(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.cp(r,r,d,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cp(r,r,d,r,r,r,r,r,e,r,r,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.cp(r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cp(r,r,r,r,r,r,r,r,d,e,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cp(r,r,d,r,r,r,r,r,r,r,r,r,r,e,r,f,r,r,r)},function(d,e,f,g){var r=null
return A.cp(r,r,r,r,r,r,r,r,d,r,r,r,e,f,r,g,r,r,r)},function(d,e){var r=null
return A.cp(r,r,d,r,r,r,r,r,r,r,r,r,r,r,r,e,r,r,r)},function(d){var r=null
return A.cp(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,r)},function(d,e){var r=null
return A.cp(r,r,r,d,e,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cp(r,r,r,r,r,r,r,r,d,r,r,r,e,f,r,r,r,r,r)},function(d,e){var r=null
return A.cp(r,r,d,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cp(r,r,d,r,r,r,r,r,r,e,f,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cp(r,r,r,r,r,r,r,r,d,r,r,r,e,r,r,r,r,r,r)},function(d,e){var r=null
return A.cp(r,r,d,r,r,r,r,r,e,r,r,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.cp(r,r,r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cp(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,g,r,r,r)},function(d,e,f){var r=null
return A.cp(r,r,d,r,r,r,r,r,e,r,r,r,r,f,r,r,r,r,r)},function(d,e,f){var r=null
return A.cp(r,r,d,r,r,r,r,r,e,f,r,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.cp(r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cp(r,r,r,r,r,r,r,r,d,r,r,r,e,r,r,f,r,r,r)},function(d,e){var r=null
return A.cp(r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,e,r,r,r)},function(d,e,f){var r=null
return A.cp(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,r,r,r,r)},function(d,e,f,g,h){var r=null
return A.cp(r,r,d,r,r,r,r,r,e,f,r,r,g,r,r,h,r,r,r)},function(d,e,f,g){var r=null
return A.cp(r,r,d,r,r,r,r,r,e,r,f,r,g,r,r,r,r,r,r)},function(d,e){var r=null
return A.cp(r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,e,r,r,r)},function(d,e,f){var r=null
return A.cp(r,r,r,r,r,r,r,r,d,r,r,r,r,e,r,f,r,r,r)},function(d,e,f){var r=null
return A.cp(r,r,d,r,r,r,r,r,r,r,r,r,e,r,r,f,r,r,r)},function(d,e,f,g,h){var r=null
return A.cp(r,r,d,r,r,r,r,r,e,r,r,r,f,g,r,h,r,r,r)},function(d,e,f){var r=null
return A.cp(r,r,d,r,r,r,r,r,e,r,r,r,r,r,r,f,r,r,r)},function(d,e,f){var r=null
return A.cp(r,r,d,e,f,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cp(r,r,d,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r,r)},function(d,e,f,g,h){var r=null
return A.cp(r,r,d,r,r,r,r,r,e,r,f,r,g,h,r,r,r,r,r)},function(d,e){var r=null
return A.cp(r,r,r,r,r,r,r,r,d,r,e,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.cp(r,r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,r,r,r)},function(d,e){var r=null
return A.cp(r,r,r,r,r,r,r,r,d,r,r,r,r,e,r,r,r,r,r)},function(d){var r=null
return A.cp(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,d,r)},function(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,a0,a1,a2){return A.cp(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,a0,a1,null,a2)},function(d,e){var r=null
return A.cp(r,r,r,d,r,r,e,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cp(r,r,d,r,r,r,r,r,e,r,r,r,f,g,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cp(r,r,d,e,r,r,r,r,f,r,r,r,r,r,r,g,r,r,r)},function(d,e,f,g,h){var r=null
return A.cp(r,r,d,e,f,r,g,r,h,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cp(r,r,d,r,r,r,r,r,r,r,e,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cp(r,r,d,r,r,r,r,r,e,r,r,r,r,f,r,r,r,r,r)},function(d,e,f){var r=null
return A.cp(r,r,r,r,r,r,r,r,d,r,e,r,f,r,r,r,r,r,r)},function(d,e){var r=null
return A.cp(r,r,d,r,r,r,r,r,r,r,e,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cp(r,r,r,r,r,r,r,r,d,r,e,r,f,g,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cp(r,r,d,e,f,r,r,r,g,r,r,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cp(r,r,d,r,r,r,r,r,e,f,r,r,g,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cp(r,r,r,r,r,r,r,r,d,e,r,r,f,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cp(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cp(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,g,r,r,r)},function(d,e,f){var r=null
return A.cp(r,r,d,r,r,r,r,r,r,r,r,r,e,f,r,r,r,r,r)},function(d,e,f){var r=null
return A.cp(r,r,d,r,r,r,r,r,r,r,e,r,r,f,r,r,r,r,r)},function(d){var r=null
return A.cp(r,r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cp(r,r,d,r,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r)},function(d){var r=null
return A.cp(r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cp(r,r,r,r,r,r,r,r,d,r,e,r,r,f,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cp(r,r,d,r,r,r,r,r,e,r,r,r,f,g,r,r,r,r,r)}],3,0)})();(function inheritance(){var x=a.mixinHard,w=a.mixin,v=a.inherit,u=a.inheritMany
v(A.aau,B.DJ)
v(A.ar1,B.cV)
v(A.ar2,A.ar1)
v(A.ar3,A.ar2)
v(A.alP,A.ar3)
u(B.Z,[A.N5,A.tl,A.oT,A.hz,A.MQ,A.aN4,A.tQ,A.a4c,A.yN,A.fK,A.eV,A.a7c,A.Dp,A.a47,A.a46,A.rW,A.vn,A.aAK,A.pR,A.pb,A.o8,A.Mu,A.xt,A.vo,A.aYu,A.aN5,A.XT,A.b7t,A.aDJ,A.bif,A.bs7])
u(B.X,[A.pu,A.Kh,A.Ki,A.Vq,A.Ee,A.Mq,A.z4,A.Mr,A.a_t,A.yT,A.Mx,A.MB,A.MD,A.Uu,A.wQ,A.Uw,A.Xf,A.fH])
u(B.a0,[A.To,A.Tq,A.Tr,A.aqz,A.afc,A.afb,A.a0_,A.a_Q,A.arH,A.a_S,A.a_T,A.UV,A.a_W,A.Uv,A.anB,A.aeF,A.Xh,A.arF])
u(B.rI,[A.aZZ,A.buj,A.b_4,A.bo7,A.b9z,A.b9w,A.avf,A.avh,A.aAJ,A.b5t,A.aVX,A.aAS,A.b8_,A.b5C,A.b5z,A.b5D,A.b5y,A.b5A,A.aAL,A.aB1,A.aAZ,A.aB_,A.aB0,A.aN6,A.aBo,A.b5O,A.b66,A.b62,A.b6k,A.b5S,A.b64,A.b68,A.b69,A.b6j,A.b5P,A.b63,A.b5V,A.b5U,A.b5W,A.b5T,A.b6a,A.b6b,A.b6c,A.b6d,A.b6g,A.b6h,A.b6f,A.b6_,A.b5Y,A.b5X,A.b5Z,A.b6H,A.b6I,A.b6J,A.b6K,A.b6M,A.big,A.bo5,A.aVB,A.bmK,A.ava,A.avc,A.avd,A.ave,A.b4a,A.b48])
u(B.rJ,[A.b__,A.b_0,A.b2q,A.b72,A.b_5,A.bo8,A.b9B,A.b9A,A.b9x,A.b1I,A.avg,A.b5u,A.b5s,A.b9d,A.b9f,A.aZY,A.aVW,A.aAP,A.atp,A.atq,A.aRR,A.aAR,A.bpF,A.aFx,A.b5B,A.b5F,A.aAW,A.aBe,A.aBd,A.aBg,A.brH,A.aB8,A.aB4,A.aBa,A.aBj,A.aLv,A.b5J,A.b5I,A.aYv,A.biA,A.bix,A.bs1,A.b6p,A.b6o,A.b6N,A.b6L,A.b7x,A.b7z,A.b2r,A.aT0,A.bo4,A.bo6,A.aZX,A.aVC,A.aVD,A.bk6,A.aue,A.bmN,A.b49,A.bfN,A.brm])
u(B.vg,[A.acI,A.apY,A.adk,A.a4a,A.a4d,A.aak,A.ahJ,A.aqi,A.apZ,A.anQ,A.acU])
u(B.l_,[A.bui,A.buh,A.b_1,A.b_6,A.b9y,A.beT,A.aAI,A.b5H,A.b5G,A.b5v,A.b5w,A.b9e,A.bxQ,A.bt0,A.bt3,A.bt2,A.bt1,A.aAT,A.aAQ,A.b80,A.aAU,A.b5x,A.b5E,A.aAM,A.aAN,A.aAO,A.aAY,A.aAV,A.aAX,A.aBf,A.aBi,A.aBh,A.brG,A.brI,A.aB2,A.aBb,A.aB6,A.aB3,A.aB9,A.aB7,A.aB5,A.aBk,A.bwj,A.aBc,A.beJ,A.beK,A.beH,A.aYw,A.byi,A.bxD,A.bA0,A.biz,A.biB,A.biy,A.bs3,A.bs4,A.bs2,A.bs0,A.aBn,A.aBp,A.b6q,A.b65,A.b67,A.b6m,A.b6n,A.b6l,A.b61,A.b6e,A.b6i,A.b5Q,A.b5R,A.b60,A.b6P,A.b6G,A.b6O,A.b7A,A.b7v,A.b7w,A.b7B,A.b7C,A.b7y,A.b1J,A.aCv,A.aDL,A.aDK,A.aDM,A.aGD,A.aGE,A.aGG,A.aGF,A.bm7,A.b47,A.bsa,A.bs9,A.bk8,A.bmL,A.bmM,A.bmP,A.bmO,A.avb,A.b0j,A.bip,A.bin,A.bio])
u(B.w,[A.adx,A.adG,A.aj7,A.ae4,A.aoy,A.W8,A.afk,A.uk,A.aoa,A.adi,A.ahX,A.a2q,A.ag2,A.Tn,A.wR,A.RH,A.m9,A.vl,A.vm,A.pP,A.a49,A.Ip,A.Kf,A.QI,A.a48,A.aoZ,A.BZ,A.a9u,A.DM,A.vG,A.Mv,A.aeB,A.a4e,A.Ef,A.P0,A.a4f,A.tc,A.a33,A.aaG,A.a4h,A.Hw,A.ady,A.Eq,A.a9A,A.a9F,A.aqm,A.aqk,A.ao9,A.aaf,A.ams,A.a1Z,A.adz,A.a2m,A.WX,A.Cq,A.TH,A.ai5,A.aaO,A.aaN,A.aij])
v(A.Vr,A.aqz)
u(B.xj,[A.a4b,A.pQ,A.zw,A.t6,A.yt,A.Ab,A.mQ,A.o9,A.abt,A.pi,A.iZ])
v(A.ap3,B.a5_)
v(A.Vf,A.a0_)
u(B.iY,[A.Ms,A.Mw,A.Mt,A.RB,A.MA,A.aaM])
v(A.a_R,A.a_Q)
v(A.UP,A.a_R)
v(A.a_u,A.arH)
v(A.bgu,B.a6O)
v(A.Ed,B.c0)
v(A.UR,A.a_S)
v(A.a_U,A.a_T)
v(A.US,A.a_U)
v(A.UX,A.a_W)
v(A.O9,B.b_)
u(B.bl,[A.mW,A.ag8,A.Hs])
u(B.Qm,[A.VY,A.ag9,A.acg])
v(A.a60,B.nh)
v(A.agM,B.wA)
v(A.a9E,B.ER)
v(A.YU,B.O)
v(A.a_g,A.arF)
x(A.ar1,B.b4)
x(A.ar2,B.Qi)
w(A.ar3,B.h4)
x(A.aqz,B.hi)
x(A.a0_,B.dW)
x(A.a_Q,B.dW)
x(A.a_R,B.hi)
x(A.arH,B.hi)
x(A.a_S,B.hi)
x(A.a_T,B.hi)
x(A.a_U,B.dW)
x(A.a_W,B.hi)
x(A.arF,B.hi)})()
B.ZW(b.typeUniverse,JSON.parse('{"aau":{"kU":["jJ"],"aE":[],"e":[],"kU.0":"jJ"},"alP":{"h4":["jJ","cV"],"cV":[],"b4":["cV"],"N":[],"aG":[],"h4.0":"jJ"},"pu":{"X":[],"e":[]},"To":{"a0":["pu"]},"acI":{"a_":[]},"Kh":{"X":[],"e":[]},"uk":{"w":[],"e":[]},"Tq":{"a0":["Kh"]},"apY":{"a_":[]},"adx":{"w":[],"e":[]},"adG":{"w":[],"e":[]},"aj7":{"w":[],"e":[]},"ae4":{"w":[],"e":[]},"aoy":{"w":[],"e":[]},"W8":{"w":[],"e":[]},"afk":{"w":[],"e":[]},"Ki":{"X":[],"e":[]},"Vq":{"X":[],"e":[]},"Tr":{"a0":["Ki"]},"aoa":{"w":[],"e":[]},"Vr":{"a0":["Vq"]},"adi":{"w":[],"e":[]},"ahX":{"w":[],"e":[]},"a2q":{"w":[],"e":[]},"adk":{"a_":[]},"Ee":{"X":[],"e":[]},"afc":{"a0":["Ee"]},"Mq":{"X":[],"e":[]},"afb":{"a0":["Mq"]},"ag2":{"w":[],"e":[]},"Tn":{"w":[],"e":[]},"vm":{"w":[],"e":[]},"wR":{"w":[],"e":[]},"RH":{"w":[],"e":[]},"m9":{"w":[],"e":[]},"vl":{"w":[],"e":[]},"pP":{"w":[],"e":[]},"BZ":{"w":[],"e":[]},"DM":{"w":[],"e":[]},"a49":{"w":[],"e":[]},"Ip":{"w":[],"e":[]},"Kf":{"w":[],"e":[]},"QI":{"w":[],"e":[]},"a48":{"w":[],"e":[]},"aoZ":{"w":[],"e":[]},"a9u":{"w":[],"e":[]},"z4":{"X":[],"e":[]},"Vf":{"a0":["z4"]},"vG":{"w":[],"e":[]},"Mr":{"X":[],"e":[]},"Ms":{"a_":[]},"UP":{"a0":["Mr"]},"Mw":{"a_":[]},"a4a":{"a_":[]},"a_t":{"X":[],"e":[]},"Mv":{"w":[],"e":[]},"a_u":{"a0":["a_t"]},"aeB":{"w":[],"e":[]},"Mt":{"a_":[]},"a4d":{"a_":[]},"a4e":{"w":[],"e":[]},"Ed":{"c0":[],"bK":[],"e":[]},"Ef":{"w":[],"e":[]},"P0":{"w":[],"e":[]},"tc":{"w":[],"e":[]},"a4f":{"w":[],"e":[]},"a33":{"w":[],"e":[]},"aaG":{"w":[],"e":[]},"a4h":{"w":[],"e":[]},"RB":{"a_":[]},"aak":{"a_":[]},"yT":{"X":[],"e":[]},"UR":{"a0":["yT"]},"ahJ":{"a_":[]},"Mx":{"X":[],"e":[]},"US":{"a0":["Mx"]},"aqi":{"a_":[]},"MA":{"a_":[]},"MB":{"X":[],"e":[]},"UV":{"a0":["MB"]},"MD":{"X":[],"e":[]},"Hw":{"w":[],"e":[]},"UX":{"a0":["MD"]},"ady":{"w":[],"e":[]},"Eq":{"w":[],"e":[]},"O9":{"b_":["M<i>"],"a_":[]},"mW":{"bl":[],"aE":[],"e":[]},"VY":{"O":[],"b4":["O"],"N":[],"aG":[]},"a60":{"nh":[],"a_":[]},"agM":{"ni":[],"jN":[],"a_":[]},"a9A":{"w":[],"e":[]},"apZ":{"a_":[]},"anQ":{"a_":[]},"a9E":{"aE":[],"e":[]},"YU":{"O":[],"N":[],"aG":[]},"Uu":{"X":[],"e":[]},"Hs":{"bl":[],"aE":[],"e":[]},"a9F":{"w":[],"e":[]},"Uv":{"a0":["Uu"]},"aqm":{"w":[],"e":[]},"aqk":{"w":[],"e":[]},"ao9":{"w":[],"e":[]},"ag8":{"bl":[],"aE":[],"e":[]},"ag9":{"O":[],"b4":["O"],"N":[],"aG":[]},"acg":{"O":[],"b4":["O"],"N":[],"aG":[]},"aaf":{"w":[],"e":[]},"ams":{"w":[],"e":[]},"a1Z":{"w":[],"e":[]},"adz":{"w":[],"e":[]},"wQ":{"X":[],"e":[]},"anB":{"a0":["wQ"]},"Uw":{"X":[],"e":[]},"a2m":{"w":[],"e":[]},"WX":{"w":[],"e":[]},"Cq":{"w":[],"e":[]},"aeF":{"a0":["Uw"]},"TH":{"w":[],"e":[]},"acU":{"a_":[]},"ai5":{"w":[],"e":[]},"Xf":{"X":[],"e":[]},"aaM":{"a_":[]},"aaO":{"w":[],"e":[]},"Xh":{"a0":["Xf"]},"aaN":{"w":[],"e":[]},"aij":{"w":[],"e":[]},"fH":{"X":[],"e":[]},"a_g":{"a0":["fH"]}}'))
var y=(function rtii(){var x=B.ac
return{P:x("kW<d>"),T:x("fK"),fd:x("fk"),ei:x("yt"),f1:x("iZ"),fp:x("Dp"),G:x("f"),D:x("pI"),d:x("eV"),dJ:x("a47"),w:x("Ed"),ea:x("pQ"),J:x("vn"),bo:x("cS"),e2:x("N5"),gl:x("al<vn?>"),U:x("la<a0<X>>"),r:x("cP"),V:x("fZ"),F:x("t6"),I:x("dQ"),b:x("r<fK>"),C:x("r<iZ>"),W:x("r<f>"),eD:x("r<yN>"),dK:x("r<eV>"),cQ:x("r<a4c>"),g:x("r<o8>"),u:x("r<pR>"),Z:x("r<lV>"),h0:x("r<N5>"),c7:x("r<al<dQ>>"),fY:x("r<la<a0<X>>>"),L:x("r<dQ>"),R:x("r<fP>"),Q:x("r<a6>"),e8:x("r<M<+animal,art,at,turn,width(fK,y,d,h,d)>>"),aX:x("r<bp<o,Z?>>"),h9:x("r<hz>"),v:x("r<df>"),gx:x("r<kv<o>>"),f:x("r<+at,text(c,o)>"),gZ:x("r<+size,style(y,L)>"),cs:x("r<+from,size,to(i,y,i)>"),bv:x("r<+label,source,text(o,oT,o)>"),gF:x("r<+blank,open,turn(q,d,d)>"),cH:x("r<+x,y,z(d,d,d)>"),gf:x("r<+animal,art,at,turn,width(fK,y,d,h,d)>"),bB:x("r<+animal,column,row,span,text(fK,h,h,h,d)>"),_:x("r<+fill,note,sources,title,today,value(d,o,M<oT>,o,d,o)>"),x:x("r<i>"),fP:x("r<ni>"),S:x("r<dt>"),cS:x("r<tQ>"),X:x("r<oT>"),s:x("r<o>"),eg:x("r<e7>"),p:x("r<e>"),fI:x("r<uk>"),eu:x("r<pb>"),n:x("r<d>"),Y:x("r<h>"),A:x("r<a_?>"),d4:x("r<o?>"),bl:x("zw"),z:x("bg<a0<X>>"),al:x("M<+animal,art,at,turn,width(fK,y,d,h,d)>"),gv:x("M<oT>"),j:x("M<@>"),fb:x("c5<eV,L>"),bz:x("c5<@,@>"),bE:x("bp<o,Dp>"),d1:x("bp<o,@>"),eO:x("bp<@,@>"),K:x("bp<o,Z?>"),dh:x("ar<o,d>"),dZ:x("ar<M<+animal,art,at,turn,width(fK,y,d,h,d)>,e>"),fR:x("ar<+size,style(y,L),L>"),y:x("tl"),l:x("kt"),cq:x("m6"),aJ:x("oz<f>"),dH:x("oz<a6>"),c:x("dU<wz>"),bT:x("dU<lp>"),aU:x("Z"),eq:x("a7c"),E:x("Ab"),bN:x("ij"),eH:x("we"),ej:x("tC"),ab:x("oF<o>"),hc:x("j6<tl>"),bV:x("+at,text(c,o)"),cD:x("+size,style(y,L)"),o:x("+(h,h)"),b8:x("+newer,older(eV?,eV?)"),au:x("+from,to(Z?,Z?)"),dc:x("+from,size,to(i,y,i)"),dd:x("+label,source,text(o,oT,o)"),ga:x("+(d,d,d)"),gY:x("+fall,light,tile(d,d,y)"),f3:x("i"),B:x("O"),bP:x("tQ"),eZ:x("jJ"),e:x("oT"),N:x("o"),c4:x("L"),t:x("aM<d>"),dO:x("ax<eV>"),gN:x("ax<+(o9,q)>"),ez:x("ax<+(o,a6)>"),O:x("ax<o>"),hf:x("ax<q>"),ha:x("ax<d>"),a:x("ax<h>"),cG:x("h7<M<pR>>"),cj:x("b_<M<pR>>"),d_:x("b_<q>"),eJ:x("b_<vo?>"),dD:x("an<h>"),k:x("e"),gP:x("VY"),M:x("pb"),aF:x("xt"),ec:x("YU"),i:x("d"),cp:x("@"),q:x("h"),eQ:x("f?"),m:x("vn?"),aM:x("a4L?"),eT:x("dQ?"),h:x("Z?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.xm=new B.db(0,-0.22)
D.od=new A.t6(0,"superficie")
D.yn=new A.yt(0,"alto")
D.a4n=new B.f(1,0.8745098039215686,0.9176470588235294,0.9411764705882353,C.d)
D.ej=x([],y.X)
D.n1=new A.fK("persona","","Una persona","","","","","","","","humano",null,null,null,1.75,null,null,null,D.od,D.yn,C.l,D.a4n,null,null,!1,D.ej,D.ej)
D.SC=new B.bb(C.z2,1,C.a5,-1)
D.Sz=new B.bb(C.Ak,1,C.a5,-1)
D.xA=new B.eo(D.Sz,C.J,C.J,C.J)
D.T1=new B.a7(0,1240,0,1/0)
D.T3=new B.a7(0,540,0,1/0)
D.Te=new B.av(null,null,D.xA,null,null,null,C.z)
D.Zh=new B.f(1,0.9137254901960784,0.8509803921568627,0.6274509803921569,C.d)
D.Tq=new B.av(D.Zh,null,null,null,null,null,C.bX)
D.Bb=new A.mQ(C.hr,4,"close")
D.a9X=new A.pP(D.Bb,C.l,20,null)
D.Vn=new B.iX(C.R,null,null,D.a9X,null)
D.rm=new B.f(1,0.10980392156862745,0.23137254901960785,0.611764705882353,C.d)
D.yR=new B.f(1,0.4588235294117647,0.3411764705882353,0.7019607843137254,C.d)
D.Af=new B.f(1,0.8588235294117647,0.4196078431372549,0.47058823529411764,C.d)
D.zN=new B.f(1,0.9607843137254902,0.5215686274509804,0.30980392156862746,C.d)
D.yQ=new B.f(1,1,0.7215686274509804,0.34901960784313724,C.d)
D.atk=x([D.rm,D.yR,D.Af,D.zN,D.yQ,D.rm],y.W)
D.abr=new B.Ni(-1.5707963267948966)
D.aTZ=new B.qN(C.R,0,6.283185307179586,C.m,D.atk,null,D.abr)
D.Tl=new B.av(null,null,null,null,null,D.aTZ,C.bX)
D.a74=new B.bm(D.Tl,C.a1,null,null)
D.aTm=new B.ae(16,16,D.a74,null)
D.Vo=new B.iX(C.R,null,null,D.aTm,null)
D.yo=new A.yt(2,"bajo")
D.kS=new A.iZ(0,"inicio")
D.e9=new A.iZ(1,"mapa")
D.ea=new A.iZ(2,"clima")
D.f3=new A.iZ(3,"hielo")
D.dB=new A.iZ(4,"mar")
D.eF=new A.iZ(5,"verde")
D.f4=new A.iZ(6,"eventos")
D.eG=new A.iZ(7,"ciencia")
D.r3=new A.iZ(8,"fin")
D.WB=new B.f(1,0,0.03137254901960784,0.0784313725490196,C.d)
D.yN=new B.f(1,0.8901960784313725,0.9294117647058824,0.9490196078431372,C.d)
D.XR=new B.f(1,0.0392156862745098,0.06666666666666667,0.11764705882352941,C.d)
D.XS=new B.f(1,0.8784313725490196,0.9254901960784314,0.9490196078431372,C.d)
D.Y4=new B.f(1,0.043137254901960784,0.13333333333333333,0.21176470588235294,C.d)
D.Y5=new B.f(1,0.8588235294117647,0.9098039215686274,0.9372549019607843,C.d)
D.Yj=new B.f(1,0.8274509803921568,0.8784313725490196,0.9098039215686274,C.d)
D.zi=new B.f(1,0.00784313725490196,0.01568627450980392,0.0392156862745098,C.d)
D.rr=new B.f(1,0.8156862745098039,0.8745098039215686,0.9098039215686274,C.d)
D.zu=new B.f(0.27058823529411763,1,1,1,C.d)
D.a0N=new B.f(0.5490196078431373,0,0,0,C.d)
D.a1l=new B.f(0.3333333333333333,0,0,0,C.d)
D.fO=new B.f(1,0.6627450980392157,0.7372549019607844,0.788235294117647,C.d)
D.zL=new B.f(1,0.12156862745098039,0.6235294117647059,0.7529411764705882,C.d)
D.zM=new B.f(1,0.0392156862745098,0.30980392156862746,0.49019607843137253,C.d)
D.a2r=new B.f(1,0.0392156862745098,0.08627450980392157,0.14901960784313725,C.d)
D.a2t=new B.f(1,0.8470588235294118,0.9411764705882353,0.9803921568627451,C.d)
D.zT=new B.f(1,0.01568627450980392,0.06666666666666667,0.11372549019607843,C.d)
D.a3p=new B.f(0.10980392156862745,1,1,1,C.d)
D.a49=new B.f(1,0.8117647058823529,0.8784313725490196,0.9176470588235294,C.d)
D.a4B=new B.f(0.9019607843137255,0.09411764705882353,0.1411764705882353,0.20392156862745098,C.d)
D.Aj=new B.f(0.6588235294117647,0.01568627450980392,0.06666666666666667,0.11372549019607843,C.d)
D.rE=new B.f(0.5647058823529412,1,1,1,C.d)
D.a6t=new B.eq(0.45,0,0.2,1)
D.a6x=new B.eq(0.42,0,0.42,1)
D.a6A=new B.eq(0.16,1.12,0.3,1)
D.b1a=new A.adk(null)
D.a6N=new B.fl(D.b1a,null,C.aSB,null,null)
D.a4t=new B.f(1,0.788235294117647,0.807843137254902,0.8235294117647058,C.d)
D.Td=new B.av(D.a4t,null,null,null,null,null,C.bX)
D.a75=new B.bm(D.Td,C.a1,null,null)
D.a7E=new B.aN(28e5)
D.a8c=new B.Q(0,10,0,4)
D.AR=new B.Q(0,14,0,0)
D.a8m=new B.Q(0,34,0,0)
D.a8o=new B.Q(0,3,0,3)
D.a8u=new B.Q(0,7,0,0)
D.a8C=new B.Q(12,5,12,5)
D.a8I=new B.Q(14,14,14,14)
D.a8O=new B.Q(16,0,20,0)
D.a8Q=new B.Q(16,12,16,12)
D.a8T=new B.Q(16,22,16,40)
D.a90=new B.Q(18,0,18,0)
D.a94=new B.Q(18,5,16,5)
D.a95=new B.Q(18,5,18,5)
D.a9j=new B.Q(22,18,22,10)
D.a9H=new B.Q(7,7,7,7)
D.a9W=new B.i9(C.fK,C.kJ,null,C.nh)
D.B9=new A.mQ(C.w_,0,"animals")
D.Ba=new A.mQ(C.et,5,"next")
D.aRG=new B.e6("M12 21c-4.5-5-6.5-8-6.5-11a6.5 6.5 0 0 1 13 0c0 3-2 6-6.5 11zM9.7 10a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0-4.6 0",C.c1,26,"city")
D.a9Z=new A.mQ(D.aRG,7,"city")
D.Bc=new A.mQ(null,8,"heat")
D.Bd=new A.mQ(C.w1,3,"back")
D.Be=new A.mQ(C.P9,1,"sea")
D.aRB=new B.e6("M4 4h6v7H4zM14 4h6v7h-6zM4 14h6v6H4zM14 14h6v6h-6z",C.c1,25,"all")
D.Bf=new A.mQ(D.aRB,6,"all")
D.aa_=new A.a4b(0,"era")
D.jf=new A.a4b(1,"hielo")
D.tF=new A.pQ(0,"hoy")
D.Bg=new A.pQ(1,"blanda")
D.Bh=new A.pQ(5,"fria")
D.aa3=new A.Ef("El planeta est\xe1 llegando\u2026",15,!0,null,null)
D.jg=new A.o9("Animales",1,"animales")
D.dQ=new A.o9("Historia",3,"historia")
D.jh=new A.o9("Mar",2,"mar")
D.cq=new A.o9("Planeta",0,"planeta")
D.aaZ=new B.bU("Respuesta PBDB de f\xf3siles sin lista records",null,null)
D.tQ=new A.t6(1,"abiertas")
D.tR=new A.t6(2,"somero")
D.tS=new A.t6(3,"hondo")
D.Ww=new B.f(0,0.01568627450980392,0.06666666666666667,0.11372549019607843,C.d)
D.apL=x([D.zT,D.Ww],y.W)
D.akT=new B.cC(C.a8,C.a7,C.m,D.apL,null,null)
D.Ta=new B.av(null,null,null,null,null,D.akT,C.z)
D.a70=new B.bm(D.Ta,C.a1,null,null)
D.acj=new B.mR(!0,D.a70,null)
D.CH=new A.zw(0,"mar")
D.CI=new A.zw(1,"tierra")
D.CJ=new A.zw(2,"blanco")
D.Wd=new B.f(1,0.25098039215686274,0.32941176470588235,0.7411764705882353,C.d)
D.WM=new B.f(1,0.6784313725490196,0.3607843137254902,0.611764705882353,C.d)
D.aun=x([D.rm,D.Wd,D.yR,D.WM,D.Af,D.zN,D.yQ],y.W)
D.ask=x([0,0.3,0.46,0.6,0.72,0.84,1],y.n)
D.akU=new B.cC(C.V,C.aq,C.m,D.aun,D.ask,null)
D.al3=x([0,0],y.n)
D.Dh=x([1,1,1],y.n)
D.aR6=new B.dt(C.l,C.j,1.7)
D.aR8=new B.dt(C.l,C.j,6.9)
D.alq=x([D.aR6,D.aR8],y.S)
D.alz=x(["\u22122 \xb0C","16 \xb0C","34 \xb0C"],y.s)
D.aO8=new B.hE([0,22,0.09,0.09])
D.aO6=new B.hE([22,40,0.09,0])
D.aOa=new B.hE([96,110,0,0.05])
D.aO3=new B.hE([110,124,0.05,0.05])
D.aO7=new B.hE([124,150,0.05,0])
D.Dn=x([D.aO8,D.aO6,D.aOa,D.aO3,D.aO7],B.ac("r<+(d,d,d,d)>"))
D.amF=x([0.26,0.6,1],y.n)
D.amR=x([0,0.45,0.8,1],y.n)
D.an7=x([0.24,0.312,0.48],y.n)
D.anc=x(["id_ocurrencia","taxon","rango","filo","clase","orden","familia","genero","intervalo","edad_max_ma","edad_min_ma","edad_media_ma","paleolat","paleolon","lat_actual","lon_actual","pais_actual","modelo_paleoloc","consultado_utc","fuente"],y.s)
D.Vq=new A.yt(1,"medio")
D.ao5=x([D.yn,D.Vq,D.yo],B.ac("r<yt>"))
D.ao7=x([0,0.27,1],y.n)
D.P6=new B.dt(C.C,C.j,2)
D.P7=new B.dt(C.C,C.j,12)
D.aRc=new B.dt(C.C,C.j,5)
D.ao8=x([D.P6,C.vZ,C.pC,D.P7,D.aRc],y.S)
D.a5t=new B.f(1,0.023529411764705882,0.12549019607843137,0.24705882352941178,C.d)
D.aon=x([D.zL,D.zM,D.a5t],y.W)
D.a1W=new B.f(0.5490196078431373,0.011764705882352941,0.0392156862745098,0.07058823529411765,C.d)
D.aRb=new B.dt(D.a1W,C.dZ,10)
D.aor=x([D.aRb],y.S)
D.aow=x([1,0,0,1,0,0],y.n)
D.aHZ=new B.j(!1,"Todos")
D.aG1=new B.j(!0,"Tama\xf1o")
D.aoT=x([D.aHZ,D.aG1],B.ac("r<+(q,o)>"))
D.aSI=new B.y(310,290)
D.aNP=new B.XD(12.608695652173912,0.5,D.aSI)
D.aSN=new B.y(470,430)
D.aLV=new B.XD(7.25,0.28,D.aSN)
D.DL=x([D.aNP,D.aLV],B.ac("r<+fall,light,tile(d,d,y)>"))
D.apw=x([1,0.4,0.1],y.n)
D.ayO=new B.c(40,60)
D.aO2=new B.hE([D.ayO,1.5,0.69,0.10344827586206896])
D.ayA=new B.c(170,210)
D.aO1=new B.hE([D.ayA,2.1,0.5,0.06896551724137931])
D.ayH=new B.c(260,110)
D.aO4=new B.hE([D.ayH,1.25,0.56,0.13793103448275862])
D.apz=x([D.aO2,D.aO1,D.aO4],B.ac("r<+(c,d,d,d)>"))
D.aRg=new B.dt(C.yF,C.j,8)
D.DM=x([D.aRg],y.S)
D.ul=x([D.od,D.tQ,D.tR,D.tS],B.ac("r<t6>"))
D.aAZ=new A.Ab(0,"rayas")
D.aB_=new A.Ab(1,"manchas")
D.aB0=new A.Ab(2,"lomo")
D.ar0=x([D.aAZ,D.aB_,D.aB0],B.ac("r<Ab>"))
D.ar1=x([0.81,0.86,0.98],y.n)
D.arx=x([0,0.58],y.n)
D.DQ=x([D.P6,C.vZ,C.pC,D.P7],y.S)
D.uu=x([],y.u)
D.arZ=x([],y.Z)
D.DU=x([],y.Q)
D.asm=x([C.P5],y.S)
D.asp=x([0.26,0.68,1],y.n)
D.aa0=new A.pQ(2,"piedra")
D.aa1=new A.pQ(3,"gigante")
D.aa2=new A.pQ(4,"cercana")
D.asv=x([D.tF,D.Bg,D.aa0,D.aa1,D.aa2,D.Bh],B.ac("r<pQ>"))
D.a61=new B.f(0.9333333333333333,0.011764705882352941,0.023529411764705882,0.050980392156862744,C.d)
D.aRn=new B.dt(D.a61,C.j,1.7)
D.aRe=new B.dt(C.C,C.j,7.8)
D.asD=x([D.aRn,D.aRe],y.S)
D.a0_=new B.f(0.6,0,0,0,C.d)
D.aR9=new B.dt(D.a0_,C.j,12)
D.DZ=x([D.aR9],y.S)
D.at4=x([D.CH,D.CI,D.CJ],B.ac("r<zw>"))
D.atg=x([0.55,1],y.n)
D.uD=x([0,0.34,0.72,1],y.n)
D.mY=new A.pi("Hace",0,"ago")
D.qB=new A.pi("a\xf1os",1,"years")
D.qz=new A.pi("mill\xf3n\nde a\xf1os",2,"million")
D.qA=new A.pi("millones\nde a\xf1os",3,"millions")
D.Ec=x([D.mY,D.qB,D.qz,D.qA],B.ac("r<pi>"))
D.aL6=new B.a8(0.42,0.5,0.0021)
D.aLP=new B.a8(0.6,0.72,0.0034)
D.aM5=new B.a8(0.78,0.9,0.005)
D.auC=x([D.aL6,D.aLP,D.aM5],B.ac("r<+(d,d,d)>"))
D.axI={ediacarico:0,cambrico:1,ordovicico:2,silurico:3,devonico:4,carbonifero:5,permico:6,triasico:7,jurasico:8,cretacico:9,eoceno:10,mioceno:11}
D.awc=new B.bH(D.axI,[D.dB,D.dB,D.dB,D.dB,D.eF,D.eF,D.f4,D.e9,D.e9,D.ea,D.ea,D.dB],B.ac("bH<o,iZ>"))
D.awp=new B.cG([D.od,"Superficie",D.tQ,"Aguas abiertas",D.tR,"Fondo somero",D.tS,"Fondo profundo"],B.ac("cG<t6,o>"))
D.awu=new B.cG([D.cq,"La era",D.jh,"Bajada al mar de la era",D.dQ,"Historia de la era"],B.ac("cG<o9,o>"))
D.a9Y=new A.mQ(C.w3,2,"story")
D.awv=new B.cG([D.jg,D.B9,D.jh,D.Be,D.dQ,D.a9Y],B.ac("cG<o9,mQ>"))
D.apS=x([D.f3,D.e9,D.ea,D.dB,D.eF,D.f4,D.eG],y.C)
D.ap3=x([D.eF,D.dB,D.e9,D.ea,D.f3,D.f4,D.eG],y.C)
D.apv=x([D.dB,D.e9,D.ea,D.f3,D.eF,D.f4,D.eG],y.C)
D.atE=x([D.e9,D.dB,D.ea,D.f3,D.eF,D.f4,D.eG],y.C)
D.amB=x([D.ea,D.e9,D.dB,D.f3,D.eF,D.f4,D.eG],y.C)
D.amP=x([D.e9,D.f4,D.dB,D.ea,D.f3,D.eF,D.eG],y.C)
D.awR=new B.cG([D.f3,D.apS,D.eF,D.ap3,D.dB,D.apv,D.e9,D.atE,D.ea,D.amB,D.f4,D.amP],B.ac("cG<iZ,M<iZ>>"))
D.axq=new A.hz("Sin datos para esta era.",null,null,D.ej)
D.axo=new A.m9(D.axq,null)
D.axr=new A.hz("Los puntos del globo son los yacimientos, puestos donde estaban entonces.",null,null,D.ej)
D.axp=new A.m9(D.axr,null)
D.ayo=new B.c(0,-16)
D.ayz=new B.c(16,-9)
D.azY=new B.c(-10,5)
D.aC_=new B.Pv(0,"points")
D.akV=new B.cC(C.a8,C.a7,C.m,F.E2,C.uy,null)
D.Tg=new B.av(null,null,null,null,null,D.akV,C.z)
D.a76=new B.bm(D.Tg,C.a1,null,null)
D.abg=new B.N6(1,0.55,C.R,D.a76,null)
D.RP=new B.be(C.a7,null,null,D.abg,null)
D.aCd=new B.hj(1,0,1,1,null,null,D.RP,null)
D.aCX=new B.j(0,36)
D.aD4=new B.j(C.U,-0.02)
D.aD6=new B.j(10,92)
D.aDc=new B.j(12,14)
D.aEf=new B.j(C.cS,-0.02)
D.aEN=new B.j(6,74)
D.aFw=new B.j(C.cS,-0.05)
D.aGW=new B.j("",C.h7)
D.aIE=new B.j(-150,280)
D.aIK=new B.j(-40,40)
D.aJf=new B.pd(0,0)
D.aJJ=new B.j(C.lw,-0.03)
D.aKb=new B.a8(0,18,0)
D.aKr=new B.a8(46,80,26)
D.aLZ=new B.nD(0,1,0)
D.aNg=new B.XH(0,0,0)
D.k2=new B.nD(-0.52,0.4,0.755)
D.aSA=new B.y(117,120)
D.aOt=new B.XR([12,6,1.1,2.5,17,16,4,D.aSA,5])
D.aSC=new B.y(213,247)
D.aOu=new B.XR([14,14,1.36,4,27,20,18,D.aSC,13])
D.O3=new B.i(-1,-1,1,1)
D.axV={ordovicico:0,silurico:1,devonico:2,permico:3,jurasico:4,cretacico:5}
D.aQi=new B.d5(D.axV,6,B.ac("d5<o>"))
D.aSY=new B.y(0.012,0.11)
D.aSZ=new B.y(0.055,0.055)
D.aT_=new B.y(0.02325,0.02325)
D.aT4=new B.y(0.06,0.06)
D.aTa=new B.y(1/0,16)
D.aTq=new B.ae(null,1,null,null)
D.Z2=new B.f(1,0.8627450980392157,0.9098039215686274,0.9333333333333333,C.d)
D.aV8=new B.L(!0,D.Z2,null,null,null,null,null,C.aP,C.c_,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aW7=new B.L(!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.DE,null,null,null)
D.aW9=new B.L(!0,C.l,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aXS=new B.L(!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.oE,null,null,null)
D.aY3=new B.L(!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,D.DQ,null,null,null)
D.aZw=new B.bW("Muestra del intervalo completo, no de un instante. PBDB \xb7 CC BY 4.0",null,null,null,null,null,null,null,null,null,null,null)
D.a3=new A.abt(0,"hielo")
D.fB=new A.abt(1,"placas")
D.QS=new B.ax("aviso",y.O)
D.b0i=new B.ax("ciudad",y.O)
D.b0k=new B.ax("sombra de la hoja",y.O)
D.b0p=new B.ax("fondo",y.O)
D.b0q=new B.ax("hoja",y.O)
D.b0s=new B.ax("l\xe1minas",y.O)
D.b0u=new B.ax("nombre",y.O)
D.b0w=new B.ax("sin mapa",y.O)
D.b0x=new B.ax("pie",y.O)
D.b0y=new B.ax("prisa",y.O)
D.b0A=new B.ax("sombra del pie",y.O)
D.b0B=new B.ax("titular",y.O)
D.b2v=new A.Ip(24,C.du,null)
D.b2y=new B.C_(2e4)
D.b33=new A.Cq("Fuera del agua",null)
D.b34=new A.Cq("Lo que no se sabe",null)})();(function staticFields(){$.bOC=B.J(B.ac("+(o,h)"),y.y)
$.Tp=B.aI(B.ac("To"))
$.bD2=!1})();(function lazyInitializers(){var x=a.lazyFinal
x($,"cj7","bW0",()=>B.bBl())
x($,"cdP","bSJ",()=>B.bM(211,0,!1,y.i))
x($,"cgD","bUq",()=>B.bS("^[\xc1\xc9\xcd\xd3\xda]",!0,!1))
x($,"cgC","bUp",()=>B.bS("[gjpqy]",!0,!1))
x($,"chA","bV_",()=>B.bS("[,;]| y | et al",!0,!1))
x($,"chN","bV9",()=>B.bS("^(.+?)\\s+(?:[A-Z][a-z]?\\.?-?){1,4}$",!0,!1))
x($,"chJ","bV5",()=>B.bS(" (of|de|the|for) ",!0,!1))
x($,"cgf","bUb",()=>B.cz([C.fj,C.h9,C.jJ],B.ac("v")))
x($,"cdY","bSQ",()=>B.wl(new A.aCv()))
x($,"cgz","bUn",()=>{var w=B.oB()
w.skf(B.q4(7,7,C.cd))
w.sk7(D.a9W)
return w})})()};
(a=>{a["KmpYEcdgMqT1Zs+yLa70ePW4o5g="]=a.current})($__dart_deferred_initializers__);