((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,F,E,A={ac_:function ac_(d,e){this.d=d
this.a=e},anK:function anK(d,e,f,g){var _=this
_.yS$=d
_.pE$=e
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
_.dx=$},at2:function at2(){},at3:function at3(){},at4:function at4(){},
bC_(d,e){var x=0,w=B.G(y.y),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$bC_=B.H(function(f,g){if(f===1)return B.D(g,w)
for(;;)switch(x){case 0:l=C.e.bl(e)
k=new B.j(l.toLowerCase(),C.h.t(250,1,2000))
j=$.bUL.h(0,k)
if(j!=null){v=j
x=1
break}if(l.length===0)B.V(B.iJ(e,"interval","No puede estar vac\xedo"))
i=C.aK
h=C.aq
x=3
return B.t(B.ez(d,B.hl("https","paleobiodb.org","/data1.2/occs/list.json",B.aK(["interval",l,"envtype","marine","show","paleoloc,phylo,coords,loc","vocab","pbdb","limit",""+C.h.t(250,1,2000)],y.N,y.cp)),C.bu,4194304,C.oo),$async$bC_)
case 3:u=i.dQ(h.dP(g.a),null)
t=y.d1
if(!t.b(u)||!y.j.b(u.h(0,"records")))throw B.u(D.ad_)
s=y.j.a(u.h(0,"records"))
r=B.a([],y.h0)
for(q=J.a3(s),p=0;q.p();){o=q.gC()
if(!t.b(o)){++p
continue}n=A.cdA(o,l)
if(n==null){++p
continue}r.push(n)}t=Date.now()
t=new B.b0(t,0,!1).bY()
m=new A.tz(l,B.ja(r,y.e2),t)
$.bUL.q(0,k,m)
v=m
x=1
break
case 1:return B.E(v,w)}})
return B.F($async$bC_,w)},
cgd(d){var x,w,v,u,t,s,r,q,p,o,n,m=B.dd(d.c,!1),l=y.N,k=B.a([C.c.en(D.aq0,B.kp(),l).aG(0,",")],y.s)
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
k.push(C.c.en([u.a,u.b,u.c,u.z,u.Q,u.as,u.at,u.ax,u.d,t,s,r,q.a,q.b,n,p,u.y,u.ay,m,"Paleobiology Database (PBDB), CC BY 4.0"],B.kp(),l).aG(0,","))}return C.c.aG(k,"\n")},
cdA(d,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=d.h(0,"paleolat"),e=B.Di(f==null?d.h(0,"pla"):f)
f=d.h(0,"paleolng")
x=B.Di(f==null?d.h(0,"pln"):f)
if(e==null||x==null||e<-90||e>90||x<-180||x>360)return null
f=d.h(0,"accepted_name")
if(f==null)f=d.h(0,"tna")
if(f==null)f=d.h(0,"identified_name")
w=B.el(f==null?d.h(0,"idn"):f)
if(w==null||C.e.bl(w).length===0)return null
f=d.h(0,"occurrence_no")
if(f==null)f=d.h(0,"oid")
v=C.e.bl(B.z(f==null?"":f))
f=d.h(0,"accepted_rank")
u=A.cdV(f==null?d.h(0,"rnk"):f)
f=d.h(0,"early_interval")
t=B.v1(f==null?d.h(0,"oei"):f)
if(t==null)t=a0
f=d.h(0,"max_ma")
s=B.bAJ(B.Di(f==null?d.h(0,"eag"):f))
f=d.h(0,"min_ma")
r=B.bAJ(B.Di(f==null?d.h(0,"lag"):f))
q=B.Di(d.h(0,"lat"))
p=B.Di(d.h(0,"lng"))
o=q!=null&&p!=null&&q>=-90&&q<=90&&p>=-180&&p<=360?new B.a2(q,A.bWp(p)):null
f=B.Do(w)
n=d.h(0,"late_interval")
B.v1(n==null?d.h(0,"oli"):n)
n=A.bWp(x)
m=d.h(0,"cc")
m=B.v1(m==null?d.h(0,"cc2"):m)
l=d.h(0,"phylum")
l=B.v1(l==null?d.h(0,"phl"):l)
k=d.h(0,"class")
k=B.v1(k==null?d.h(0,"cll"):k)
j=d.h(0,"order")
j=B.v1(j==null?d.h(0,"odl"):j)
i=d.h(0,"family")
i=B.v1(i==null?d.h(0,"fml"):i)
h=d.h(0,"genus")
h=B.v1(h==null?d.h(0,"gnl"):h)
g=d.h(0,"paleomodel")
return new A.NU(v,f,u,t,s,r,new B.a2(e,n),o,m,l,k,j,i,h,B.v1(g==null?d.h(0,"pm1"):g))},
cdV(d){var x,w
if(typeof d=="string"&&C.e.bl(d).length!==0)return C.e.bl(B.Do(d))
x=B.Dh(d)
A:{if(3===x){w="species"
break A}if(5===x){w="genus"
break A}if(9===x){w="family"
break A}if(13===x){w="order"
break A}if(17===x){w="class"
break A}if(20===x){w="phylum"
break A}w=""
break A}return w},
bWp(d){return d>=-180&&d<180?d:C.b.G(d+180,360)-180},
NU:function NU(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r){var _=this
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
tz:function tz(d,e,f){this.a=d
this.b=e
this.c=f},
au2(d,e,f){var x,w,v
if(d.fx){x=A.Kt(e)
w=new B.y(x.d-x.b,x.c-x.a)}else{x=A.Kt(e)
w=new B.y(x.c-x.a,x.d-x.b)}v=w.b/w.a
return v>1?new B.y(f/v,f):new B.y(f,f*v)},
Kt(d){var x,w,v=new B.i(0,0,0+d.a,0+d.b),u=$.c1j()
B.F2(d)
x=u.a.get(d)
if(x==null){w=B.aug(d.gfO().gbv().a.getBounds()).eA(v)
A:{x=w.gai(0)
if(!x){x=w
break A}x=v
break A}u.q(0,d,x)
u=x}else u=x
return u},
c9l(d){var x
$.bIV=!1
if($.UD.a===0)return
x=$.UD.ga8(0)
$.UD.O(0,x)
x.aAW()
if($.UD.a!==0)A.bSM()},
bSM(){if($.bIV)return
$.bIV=!0
var x=$.a9
x.ok$.push(A.ceH())
x.yK()},
cdp(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l=A.Kt(e)
if(d.fx){x=A.Kt(e)
x=new B.y(x.d-x.b,x.c-x.a)}else{x=A.Kt(e)
x=new B.y(x.c-x.a,x.d-x.b)}w=x.a4(0,f)
v=C.b.bZ(w.a)+4
u=C.b.bZ(w.b)+4
t=new B.i(0,0,v,u)
$.n()
s=new B.hq()
r=B.jx(s,t)
x=new A.bzP(r,f,d,l,e)
q=new A.bzO(r,t,x)
x.$1(C.L)
x=B.o()
x.a=C.jm
p=d.db
x.saf(B.bw(C.j,new B.c(0,u),B.a([p,p,d.dx],y.W),C.hp,C.m,null))
r.b8(t,x)
o=d.fr
if(o!=null){x=d.dy
if(x==null)x=D.a3_
A.cds(r,new B.y(v,u),o,x)}x=C.l.A(0.42)
p=Math.max(2,u*0.035)
q.$3$blur$shift(x,Math.max(3,u*0.06),p)
q.$3$blur$shift(D.XV.A(0.55),u*0.16,-u*0.05)
q.$1(C.l.A(0.74))
n=s.hv()
m=n.q5(C.h.dF(v),C.h.dF(u))
n.i()
return m},
cds(a1,a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=a2.a,e=a2.b,d=$.n(),a0=B.o()
a0.r=a4.gl()
a0.a=C.jm
switch(a3.a){case 0:x=f/15*0.42
for(w=a1.a,v=x*2.6,u=e*0.4,t=x*1.1,s=e*0.8,r=x*1.6,q=x*0.2,p=e*0.82,o=y.v,d=d.r,n=0;n<15;++n){m=f*(n+0.2)/15
l=B.a([],o)
k=new B.ac(d,C.o,null,null,l)
l.push(new B.ap(m,0))
l.push(new B.bZ(m+r,u,m+q,p))
l.push(new B.a7(m+x,s))
l.push(new B.bZ(m+v,u,m+t,0))
j=a0.Z()
l=k.gbv().a.snapshot()
w.drawPath((k.e=new B.c5(l)).a,j)
j.delete()}break
case 2:for(d=e*0.042,w=0+f,v=a1.a,n=0;n<3;++n){u=e*(0.08+n*0.1)
j=a0.Z()
v.drawRect(B.bb(new B.i(0,u,w,u+d)),j)
j.delete()}break
case 1:i={}
i.a=7
h=new A.bzQ(i)
for(d=e*0.62,w=a1.a,n=0;n<90;++n){g=e*(0.012+0.034*h.$0())
v=B.d5(new B.c(f*h.$0(),d*h.$0()),g*2,g*3)
j=a0.Z()
w.drawOval(B.bb(v),j)
j.delete()}break}},
pD:function pD(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
UC:function UC(){var _=this
_.d=null
_.e=0
_.c=_.a=null},
b2c:function b2c(d,e){this.a=d
this.b=e},
b2d:function b2d(d){this.a=d},
aeh:function aeh(d,e,f){this.b=d
this.c=e
this.a=f},
bzP:function bzP(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bzO:function bzO(d,e,f){this.a=d
this.b=e
this.c=f},
bzQ:function bzQ(d){this.a=d},
L6:function L6(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
UE:function UE(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=null},
b2f:function b2f(d){this.a=d},
b2e:function b2e(d,e,f){this.a=d
this.b=e
this.c=f},
as_:function as_(d,e){this.b=d
this.a=e},
af9:function af9(d,e){this.c=d
this.a=e},
b6e:function b6e(){},
afi:function afi(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
al_:function al_(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
afH:function afH(d,e,f){this.c=d
this.d=e
this.a=f},
aqy:function aqy(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
Xn:function Xn(d,e){this.c=d
this.a=e},
ah_:function ah_(d,e,f){this.c=d
this.d=e
this.a=f},
bb_:function bb_(d){this.a=d},
uG:function uG(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
c9R(d,e,f,g){var x,w,v,u,t,s,r
for(x=y.o,w=0;;++w)for(v=0;v+f<=e;++v){u=B.aL(x)
for(t=0;t<f;++t)for(s=v+t,r=0;r<g;++r)u.R(0,new B.j(s,w+r))
if(u.bg(0,d.ghr(d)))continue
d.E(0,u)
return new B.j(v,w)}},
bWo(d,e,f,g){var x
if(f)x=d.a29(32)
else x=d.Pd(g?16:18,C.Y)
return new B.j(x,d.P4(f?15:13,D.ZJ,1.3))},
L7:function L7(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
UF:function UF(d){var _=this
_.d=d
_.e=!1
_.f=$
_.c=_.a=null},
b2k:function b2k(d){this.a=d},
b2i:function b2i(d,e){this.a=d
this.b=e},
b2j:function b2j(d){this.a=d},
aqa:function aqa(d,e,f){this.c=d
this.d=e
this.a=f},
btr:function btr(d,e){this.a=d
this.b=e},
bts:function bts(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
WG:function WG(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
WH:function WH(){var _=this
_.d=null
_.w=_.r=_.f=_.e=$
_.c=_.a=null},
bdN:function bdN(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bdK:function bdK(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bdM:function bdM(d,e,f){this.a=d
this.b=e
this.c=f},
bdL:function bdL(d,e){this.a=d
this.b=e},
bdI:function bdI(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
bdJ:function bdJ(){},
aeS:function aeS(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
b5r:function b5r(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
ajM:function ajM(d,e,f){this.c=d
this.d=e
this.a=f},
bje:function bje(){},
asA:function asA(){},
a3O:function a3O(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
axs:function axs(d,e){this.a=d
this.b=e},
axu:function axu(d,e){this.a=d
this.b=e},
axt:function axt(d,e){this.a=d
this.b=e},
aeU:function aeU(d){this.a=d},
a5D:function a5D(d,e){this.a=d
this.b=e},
q_:function q_(d,e){this.a=d
this.b=e},
A6:function A6(d,e){this.a=d
this.b=e},
ti:function ti(d,e){this.a=d
this.b=e},
z_:function z_(d,e){this.a=d
this.b=e},
AL:function AL(d,e){this.a=d
this.b=e},
p3:function p3(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h},
hI:function hI(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ND:function ND(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aPZ:function aPZ(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
u9:function u9(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a5E:function a5E(d,e,f){this.a=d
this.b=e
this.c=f},
zm:function zm(d,e,f){this.a=d
this.b=e
this.c=f},
fR:function fR(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0,a1,a2,a3,a4,a5){var _=this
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
f6:function f6(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4){var _=this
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
a8J:function a8J(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=$},
Ea:function Ea(d,e){this.a=d
this.b=e},
a5z:function a5z(d,e,f){this.a=d
this.b=e
this.c=f},
a5y:function a5y(d,e){this.a=d
this.b=e
this.c=null},
aD2:function aD2(d){this.a=d},
aD3:function aD3(d,e){this.a=d
this.b=e},
ar3:function ar3(d){this.a=d},
EX:function EX(d,e,f){this.c=d
this.d=e
this.a=f},
agS:function agS(){this.d=!1
this.c=this.a=null},
b9E:function b9E(d){this.a=d},
b9D:function b9D(){},
bUC(d){var x,w,v,u,t,s,r=d.gNe()
if(r==null){x=d.c.x
x===$&&B.b()
return new B.pl(0,x)}w=r.a
v=r.gtv()
u=r.d
t=r.e
s=r.f
if(s>0)return new B.pl(v*(1-D.a8r.aq(A.pw(s,0.14,0.86))),A.KN(A.pw(s,0.14,0.5)))
if(t>0||w.a==="hoy")return D.aMn
return new B.pl(-v*u*u*(1.4*u-0.4),1-A.KN(A.pw(u,0.25,0.95)))},
Nf:function Nf(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
agR:function agR(d){this.d=d
this.c=this.a=null},
b9r:function b9r(d,e){this.a=d
this.b=e},
b9s:function b9s(d,e){this.a=d
this.b=e},
b9t:function b9t(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b9q:function b9q(d,e){this.a=d
this.b=e},
b9p:function b9p(d){this.a=d},
ahL:function ahL(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bdq:function bdq(d,e,f){this.a=d
this.b=e
this.c=f},
bdp:function bdp(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bdr:function bdr(d){this.a=d},
UB:function UB(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
b2b:function b2b(d){this.a=d},
bRF(d,e,f,g,h,i){return new A.SS(d,g,i,e,f,h,null)},
xk:function xk(d,e,f){this.c=d
this.d=e
this.a=f},
SS:function SS(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aZ6:function aZ6(d){this.a=d},
aZ5:function aZ5(d,e){this.a=d
this.b=e},
mi:function mi(d,e){this.c=d
this.a=e},
vJ:function vJ(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aD9:function aD9(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
vK:function vK(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
n1:function n1(d,e,f){this.c=d
this.a=e
this.b=f},
pZ:function pZ(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bDs(a3){var x=0,w=B.G(y.dJ),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$bDs=B.H(function(a4,a5){if(a4===1)return B.D(a5,w)
for(;;)switch(x){case 0:g=new A.bDt(a3)
f=y.Q
x=3
return B.t(B.bHm(new B.aa(g.$1("eras"),g.$1("siluetas"),g.$1("ciudades")),f,f,f),$async$bDs)
case 3:e=a5
d=e.a
a0=e.b
a1=e.c
a2=B.a([],y.dK)
for(u=A.atV(d),t=u.length,s=0;s<u.length;u.length===t||(0,B.p)(u),++s){r=u[s]
if(A.pi(r,"mapa")!=null)a2.push(A.ccb(r))}u=y.N
t=B.C(u,y.eq)
a0.toString
q=y.eO
p=q.a(a0).geH()
p=p.gac(p)
while(p.p()){o=p.gC()
n=o.a
m=o.b
t.q(0,B.bl(n),A.cdo(q.a(m).lS(0,u,f)))}f=B.C(u,y.bE)
a1.toString
p=q.a(a1).geH()
p=p.gac(p)
o=y.fp
while(p.p()){l=p.gC()
n=l.a
m=l.b
B.bl(n)
l=B.C(u,o)
for(k=q.a(m).geH(),k=k.gac(k);k.p();){j=k.gC()
i=j.a
h=j.b
B.bl(i)
j=A.bVr(h)
if(j!=null)l.q(0,i,j)}f.q(0,n,l)}v=new A.a5z(a2,t,f)
x=1
break
case 1:return B.E(v,w)}})
return B.F($async$bDs,w)},
cJ(d,e){var x,w,v=d.h(0,e)
A:{if(typeof v=="string"){x=v.length!==0
w=v}else{w=null
x=!1}if(x){x=w
break A}x=null
break A}return x},
pi(d,e){var x,w=d.h(0,e)
A:{if(typeof w=="number"){x=w
break A}x=null
break A}return x},
IN(d,e){var x,w=d.h(0,e)
A:{if(y.K.b(w)){x=w
break A}x=null
break A}return x},
Xb(d,e){var x,w=d.h(0,e)
A:{if(y.j.b(w)){x=w
break A}x=C.dv
break A}return x},
bgQ(d,e){var x,w,v=B.a([],y.n)
for(x=J.a3(A.Xb(d,e));x.p();){w=x.gC()
if(typeof w=="number")v.push(w)}return v},
bJ2(d,e){var x,w=A.bgQ(d,e)
A:{if(w.length===2){x=new B.j(w[0],w[1])
break A}x=null
break A}return x},
atV(d){var x,w,v,u=B.a([],y.aX)
if(y.j.b(d))for(x=J.a3(d),w=y.K;x.p();){v=x.gC()
if(w.b(v))u.push(v)}return u},
ccb(h6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,g9,h0,h1,h2,h3=null,h4=B.C(y.N,y.P),h5=A.IN(h6,"fuentes")
h5=h5==null?h3:h5.gcE()
h5=J.a3(h5==null?C.cQ:h5)
while(h5.p()){x=h5.gC()
w=A.IN(h6,"fuentes")
w.toString
v=A.IN(w,x)
if(v!=null){u=A.cJ(v,"url")
if(u==null)u=""
t=A.pi(v,"anio")
w=A.cJ(v,"autores")
if(w==null)w=""
s=A.cJ(v,"titulo")
if(s==null)s=""
r=A.cJ(v,"donde")
if(r==null)r=""
if(C.e.cl(u,"http://web.archive.org/"))q=B.yt(u,"http:","https:",0)
else q=u
h4.q(0,x,new A.p3(w,s,r,q,t==null?h3:""+C.b.dF(t)))}}p=new A.byx(h4)
o=new A.byA(h6,p)
n=new A.byz(h6,p)
m=new A.byy(A.IN(h6,"planeta"),p)
h4=A.pi(h6,"mapa")
h4.toString
l=C.b.dF(h4)
k=A.Xb(h6,"agua")
j=A.IN(h6,"portada")
i=A.bJ2(h6,"cam")
if(i==null)i=C.pN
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
h=(h==null?"":h)==="hielo"?D.jH:D.ac_
g=B.zq(D.avl,y.ea)
f=A.cJ(h6,"letra")
g=g.h(0,f==null?"":f)
if(g==null)g=D.ue
f=A.pi(h6,"ma")
if(f==null)f=0
e=A.pi(h6,"dia")
if(e==null)e=24
d=A.cJ(h6,"atras")
if(d==null)d=""
a0=A.bgQ(h6,"tinte")
a0=a0.length===3?a0:D.E2
a1=A.bgQ(h6,"aire")
a1=a1.length===3?a1:D.apt
a2=A.Db(A.cJ(h6,"acento"))
if(a2==null)a2=C.H
a3=A.Db(A.cJ(h6,"panel"))
if(a3==null)a3=D.Zg
a4=y.W
a5=B.a([],a4)
for(a6=B.bd(D.are,0,y.G),a7=J.a3(a6.a),a6=a6.b,a8=new B.b4(a7,a6),a9=J.aU(k);a8.p();){b0=a8.c
b0=b0>=0?new B.j(a6+b0,a7.gC()):B.V(B.ay())
b1=b0.a
b2=b0.b
b0=b1<a9.gI(k)?A.Db(a9.h(k,b1)):h3
a5.push(b0==null?b2:b0)}a6=j==null
a7=A.Db(a6?h3:A.cJ(j,"brillo"))
a4=B.a([],a4)
a6=a6?h3:new B.oL(J.rD(A.Xb(j,"agua"),A.cfX(),y.eQ),y.aJ)
if(a6!=null)C.c.E(a4,a6)
A:{a6=a4.length
if(a6===3)break A
a4=h3
break A}a6=A.cJ(h6,"nota_mapa")
a8=B.a([],y.cQ)
for(a9=J.a3(A.Xb(h6,"rotulos")),b0=y.j,b3=y.bl;a9.p();){b4=a9.gC()
b5=h3
b6=!1
b7=h3
b8=h3
b9=h3
c0=!1
if(b0.b(b4)){c1=J.aU(b4)
if(c1.gI(b4)===4){c2=c1.h(b4,0)
if(typeof c2=="string"){B.bl(c2)
c3=c1.h(b4,1)
if(typeof c3=="number"){B.c7(c3)
c4=c1.h(b4,2)
b6=typeof c4=="number"
if(b6){B.c7(c4)
b5=c1.h(b4,3)
c0=typeof b5=="string"
b9=c4}b8=c3}b7=c2}}}if(c0){c5=B.bl(b6?b5:J.bP(b4,3))
c0=B.zq(D.avV,b3).h(0,c5)
if(c0==null)c0=D.Du
a8.push(new A.a5E(b7,new B.a2(b8,b9),c0))}}a9=m.$1("temp_c")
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
for(d6=A.atV(h6.h(0,"yacimientos")),d7=d6.length,d8=0;d8<d6.length;d6.length===d7||(0,B.p)(d6),++d8){d9=d6[d8]
e0=A.cJ(d9,"nombre")
if(e0==null)e0=""
e1=A.cJ(d9,"pais")
if(e1==null)e1=""
e2=A.cJ(d9,"texto")
if(e2==null)e2=""
e3=p.$1(d9)
e4=A.bVr(A.Xb(d9,"antes"))
d5.push(new A.u9(e0,e1,e2,e3,e4==null?h3:e4.a))}d6=B.a([],y.eD)
for(d7=A.atV(h6.h(0,"inmersion")),e0=d7.length,d8=0;d8<d7.length;d7.length===e0||(0,B.p)(d7),++d8){e5=d7[d8]
e1=A.cJ(e5,"capa")
e1=A.bUP(e1==null?"":e1)
e2=A.cJ(e5,"texto")
if(e2==null)e2=""
d6.push(new A.zm(e1,e2,p.$1(e5)))}d7=B.a([],y.b)
for(e0=A.atV(h6.h(0,"animales")),e1=e0.length,e2=y.E,e3=y.ei,d8=0;d8<e0.length;e0.length===e1||(0,B.p)(e0),++d8){e6=e0[d8]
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
g2=A.pi(e6,"largo_m")
g3=A.bJ2(e6,"prof_m")
g4=A.bJ2(e6,"vivio_ma")
g5=A.cJ(e6,"cuando_nota")
g6=A.cJ(e6,"vive")
g6=A.bUP(g6==null?"":g6)
g7=B.zq(D.aqX,e3)
g8=A.cJ(e6,"seguro")
g7=g7.h(0,g8==null?"":g8)
if(g7==null)g7=D.z1
g8=A.Db(A.cJ(e6,"c1"))
if(g8==null)g8=D.Al
g9=A.Db(A.cJ(e6,"c2"))
if(g9==null)g9=D.Am
h0=A.Db(A.cJ(e6,"c3"))
h1=B.zq(D.atU,e2)
h2=A.cJ(e6,"dibujo")
d7.push(new A.fR(e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,g9,h0,h1.h(0,h2==null?"":h2),J.k(e6.h(0,"tumba"),!0),e4,e7))}return new A.f6(h4,h5,x,w,s,r,q,h,g,f,e,d,l,a0,a1,a2,a3,a5,a7,a4,a6,new B.a2(i.a,i.b),a8,new A.aPZ(a9,b0,b3,c0,c1),c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7)},
cdo(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=A.pi(d,"w")
if(h==null)h=1
x=A.pi(d,"h")
if(x==null)x=1
w=A.bgQ(d,"t")
w=w.length===6?w:D.aro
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
if(!v)B.V(B.aG("Pattern matching error"))
v=new Float64Array(B.dx(B.a([p,u,0,0,t,s,0,0,0,0,1,0,r,q,0,1],y.n)))
o=A.cJ(d,"autor")
if(o==null)o=""
n=A.cJ(d,"lic")
if(n==null)n=""
m=A.cJ(d,"page")
w=B.xA(m==null?"":m)
A:{if(w!=null){m=w.Et("https")
l=w}else{l=i
m=!1}if(m){m=l
break A}m=i
break A}k=A.cJ(d,"d")
if(k==null)k=""
j=A.cJ(d,"r")
return new A.a8J(h,x,v,o,n,m,(j==null?"":j)==="evenodd",k)},
bVr(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=null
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
if(u){B.c7(w)
v=r.h(d,1)
s=typeof v=="number"
t=w}}}else{q=l
p=!1}if(s){s=new A.Ea(new B.a2(B.c7(u?v:J.bP(d,1)),t),l)
break A}o=l
n=!1
t=l
m=l
s=!1
if(x)if(q===3){if(p)r=w
else{w=J.bP(d,0)
r=w
p=!0}if(typeof r=="number"){t=B.c7(p?w:J.bP(d,0))
if(u)r=v
else{v=J.bP(d,1)
r=v
u=!0}n=typeof r=="number"
if(n){m=B.c7(u?v:J.bP(d,1))
o=J.bP(d,2)
s=typeof o=="number"}}}if(s){s=new A.Ea(new B.a2(m,t),B.c7(n?o:J.bP(d,2)))
break A}s=l
break A}return s},
bUP(d){var x,w=d.toLowerCase()
A:{if("superficie"===w){x=D.oN
break A}if("aguas abiertas"===w){x=D.up
break A}if("fondo profundo"===w){x=D.ur
break A}x=D.uq
break A}return x},
Db(d){var x,w,v
if(typeof d!="string"||!C.e.cl(d,"#"))return null
x=B.nk(C.e.c1(d,1),16)
w=d.length
A:{if(7===w&&x!=null){v=B.bT((x|4278190080)>>>0)
break A}if(9===w&&x!=null){v=B.bT(((x&255)<<24|C.h.fG(x,8))>>>0)
break A}v=null
break A}return v},
bDt:function bDt(d){this.a=d},
byx:function byx(d){this.a=d},
byA:function byA(d,e){this.a=d
this.b=e},
byz:function byz(d,e){this.a=d
this.b=e},
byy:function byy(d,e){this.a=d
this.b=e},
a5B:function a5B(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aDd:function aDd(d){this.a=d},
Jb:function Jb(d,e,f){this.c=d
this.d=e
this.a=f},
L4:function L4(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
avs:function avs(d){this.a=d},
avt:function avt(){},
RP:function RP(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aUC:function aUC(d){this.a=d},
a5A:function a5A(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aDa:function aDa(d){this.a=d},
aDb:function aDb(d){this.a=d},
aDc:function aDc(d,e){this.a=d
this.b=e},
aqZ:function aqZ(d,e,f,g,h,i,j,k,l,m){var _=this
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
buZ:function buZ(d){this.a=d},
CD:function CD(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
ab1:function ab1(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Ew:function Ew(d,e){this.c=d
this.a=e},
pw(d,e,f){return C.b.t((d-e)/(f-e),0,1)},
KN(d){return d*d*(3-2*d)},
t7:function t7(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.d=$},
zF:function zF(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Wv:function Wv(d,e){var _=this
_.r=_.f=_.e=_.d=$
_.cJ$=d
_.aS$=e
_.c=_.a=null},
bc4:function bc4(d){this.a=d},
bc3:function bc3(d,e){this.a=d
this.b=e},
w2:function w2(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aHZ:function aHZ(d){this.a=d},
a1j:function a1j(){},
W4(d,e){return A.c9K(d,e)},
c9K(d,e){var x=0,w=B.G(y.aM),v,u=2,t=[],s,r,q,p
var $async$W4=B.H(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:q="shaders/"+e+".frag"
u=4
x=7
return B.t(A.aui(new A.b9w(d,q),y.fd),$async$W4)
case 7:x=8
return B.t(B.Fb(q),$async$W4)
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
case 6:case 1:return B.E(v,w)
case 2:return B.D(t.at(-1),w)}})
return B.F($async$W4,w)},
Nh:function Nh(d,e,f,g,h,i){var _=this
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
_.aa$=_.a6$=0},
aDe:function aDe(d){this.a=d},
Ng:function Ng(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r){var _=this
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
W3:function W3(d,e,f,g,h,i){var _=this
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
_.cJ$=h
_.aS$=i
_.c=_.a=null},
b9z:function b9z(d,e,f){this.a=d
this.b=e
this.c=f},
b9w:function b9w(d,e){this.a=d
this.b=e},
b9u:function b9u(d,e){this.a=d
this.b=e},
b9A:function b9A(){},
b9v:function b9v(d){this.a=d},
b9x:function b9x(){},
b9y:function b9y(d){this.a=d},
b9C:function b9C(d,e){this.a=d
this.b=e},
b9B:function b9B(d){this.a=d},
a19:function a19(){},
a1a:function a1a(){},
aui(d,e){return A.ch3(d,e,e)},
ch3(d,e,f){var x=0,w=B.G(f),v,u=2,t=[],s,r,q
var $async$aui=B.H(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:u=4
x=7
return B.t(d.$0(),$async$aui)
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
case 6:case 1:return B.E(v,w)
case 2:return B.D(t.at(-1),w)}})
return B.F($async$aui,w)},
vL:function vL(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aD4:function aD4(d,e,f){var _=this
_.a=d
_.b=4
_.c=e
_.d=f
_.e=!1},
aD6:function aD6(){},
aD7:function aD7(){},
aD8:function aD8(){},
aD5:function aD5(d,e){this.a=d
this.b=e},
Nk:function Nk(d,e,f,g){var _=this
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
_.aa$=_.a6$=0},
a5C:function a5C(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
aDi:function aDi(d){this.a=d},
aDf:function aDf(d,e,f){this.a=d
this.b=e
this.c=f},
aDg:function aDg(d){this.a=d},
aDh:function aDh(d){this.a=d},
bJC(d,e,f){return new B.jj(C.df,C.j,!1,e?C.a8:C.aF,!0,d,f)},
bV1(d,e,f){return B.bO(new B.Y(C.jG,new A.n7(d,new A.agd(f,null),null),null),!e,C.RV)},
Nj:function Nj(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aDA:function aDA(d){this.a=d},
aDz:function aDz(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
aDy:function aDy(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
aDD:function aDD(d,e){this.a=d
this.b=e},
aDB:function aDB(d,e){this.a=d
this.b=e},
aDC:function aDC(d){this.a=d},
a0L:function a0L(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s){var _=this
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
a0M:function a0M(){var _=this
_.d=null
_.f=_.e=$
_.c=_.a=null},
bx6:function bx6(d,e){this.a=d
this.b=e},
bx7:function bx7(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bx8:function bx8(d){this.a=d},
agd:function agd(d,e){this.c=d
this.a=e},
atJ:function atJ(){},
bH8(d,e,f,g){var x,w
if(f<=0)return
if(f>=1)return g.$0()
x=e.bw(14)
$.n()
w=B.o()
w.r=new B.f(f,0,0,0,C.d).gl()
d.dz(x,w)
g.$0()
d.a.restore()},
q0:function q0(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
pj:function pj(d,e,f){var _=this
_.a=d
_.b=null
_.c=e
_.d=f
_.r=_.f=_.e=0
_.z=_.y=_.x=_.w=!1},
Ni:function Ni(d,e,f,g){var _=this
_.a=d
_.b=e
_.d=_.c=null
_.e=f
_.f=1/0
_.L$=0
_.T$=g
_.aa$=_.a6$=0},
aDn:function aDn(){},
aDw:function aDw(d){this.a=d},
aDt:function aDt(d){this.a=d},
aDr:function aDr(d,e){this.a=d
this.b=e},
aDo:function aDo(){},
aDp:function aDp(d){this.a=d},
aDu:function aDu(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aDs:function aDs(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aDv:function aDv(d){this.a=d},
aDq:function aDq(){},
aDm:function aDm(d,e){this.a=d
this.b=e},
aDj:function aDj(d,e,f){this.a=d
this.b=e
this.c=f},
aDk:function aDk(d,e,f){this.a=d
this.b=e
this.c=f},
aDl:function aDl(d,e,f){this.a=d
this.b=e
this.c=f},
a5F:function a5F(d,e){this.b=d
this.a=e},
a5G:function a5G(d,e){this.c=d
this.a=e},
aDF:function aDF(d){this.a=d},
aDE:function aDE(){},
bkS:function bkS(d,e,f){var _=this
_.d=d
_.e=e
_.a=f
_.b=null},
bBW(d){return A.cgk(d)},
cgk(d){var x=0,w=B.G(y.H),v,u,t,s
var $async$bBW=B.H(function(e,f){if(e===1)return B.D(f,w)
for(;;)switch(x){case 0:t=B.ah(d).j("ao<1>")
s=B.a4(new B.ao(d,new A.bBX(),t),t.j("T.E"))
t=s.length
if(t===0){x=1
break}for(u=0;u<s.length;s.length===t||(0,B.p)(s),++u)s[u].FB(1)
x=3
return B.t(B.aue(C.tp),$async$bBW)
case 3:case 1:return B.E(v,w)}})
return B.F($async$bBW,w)},
bBX:function bBX(){},
zr(d,e){var x=B.A(d).ok.a,w=x==null?null:x.d
x=w==null?null:C.e.cl(w,"Fraunces")
return new A.oj(e,x===!0)},
ok:function ok(d,e,f){this.c=d
this.a=e
this.b=f},
oj:function oj(d,e){this.a=d
this.b=e},
EW:function EW(d,e,f){this.f=d
this.b=e
this.a=f},
EY:function EY(d,e,f){this.a=d
this.b=e
this.c=f},
aDx:function aDx(d){this.a=d},
bOA(d,e){return new A.EZ("El mapa de esta era no ha llegado.",16,d,e,null)},
c60(d,e){var x,w,v,u,t,s,r,q=d.a,p=0+q.a,o=0+q.b,n=d.b.aQ(new B.i(0,0,p,o)),m=B.b3(q)===C.D
q=B.b3(q)
x=d.gfQ()
w=d.gEy()
if(e===D.e3){v=d.a1B(e).aQ(new B.i(0,0,p,o))
q=m?d.gnE().b:v.d
return new B.i(v.a+16,v.b,v.c-16,q)}u=d.gmk()
t=u.a
s=u.b
if(m)return new B.i(n.a+64,x.d,n.c-64,w.b)
if(q===C.A){q=t.a
return new B.i(q-s+28,n.b,q+s-28,t.b+s)}r=s*1.4142135623730951
return B.d5(t,Math.min(r,Math.max(0,2*(d.l7(e).b-12-t.b))),r)},
EZ:function EZ(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
PY:function PY(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aOn:function aOn(d){this.a=d},
a5I(d,e,f){return new A.a5H(d,f,e,new B.au(d,y.ha))},
a5H:function a5H(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
tp:function tp(d,e,f){this.c=d
this.d=e
this.a=f},
a4v:function a4v(d,e,f){this.c=d
this.d=e
this.a=f},
acb:function acb(d,e){this.c=d
this.a=e},
a5J:function a5J(d,e){this.c=d
this.a=e},
SK:function SK(d,e,f,g){var _=this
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
_.aa$=_.a6$=0},
abQ:function abQ(d,e){this.b=d
this.a=e},
ca_(d,e,f,g,h){var x=new A.xW(f,B.a([],y.f))
x.azd(d,e,f,g,h)
return x},
ca0(d,e){var x,w,v,u=d.f
if(u>0){x=0.02+0.2*e
w=1-A.pw(u,x,x+0.56)
return w*w*(2.1*w-1.1)}if(d.e>0)return 1
x=0.16*e
v=A.pw(d.d,x,x+0.64)
return v*v*(1.9*v-0.9)},
zs:function zs(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
W5:function W5(d){var _=this
_.d=null
_.e=d
_.c=_.a=null},
b9G:function b9G(d,e){this.a=d
this.b=e},
b9F:function b9F(d){this.a=d},
xW:function xW(d,e){var _=this
_.a=d
_.e=_.d=_.c=_.b=$
_.f=e
_.r=null},
bj3:function bj3(d,e){this.a=d
this.b=e},
bj4:function bj4(d,e){this.a=d
this.b=e},
bj1:function bj1(){},
ajx:function ajx(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
a1b:function a1b(){},
dp(d,e,f){return C.b.t((d-e)/(f-e),0,1)},
iE(d){return d*d*(3-2*d)},
bKg(d){return d*d*d*(d*(d*6-15)+10)},
Dd(d,e,f,g,h){return A.iE(A.dp(d,e,f))*(1-A.iE(A.dp(d,g,h)))},
c6c(d){var x=y.cH,w=y.n
w=new A.aQ_(B.a([],x),B.a([],x),B.a([],w),B.a([],w))
w.ayW(d)
return w},
aQ1(d,e){var x=d.b,w=e.c,v=d.c,u=e.b,t=e.a,s=d.a
return new B.nN(x*w-v*u,v*t-s*w,s*u-x*t)},
Qn(d,e){return d.a*e.a+d.b*e.b+d.c*e.c},
a9b(d,e){return new B.nN(d.a*e,d.b*e,d.c*e)},
bQx(d,e,f){var x=Math.sqrt(A.Qn(e,e)),w=A.a9b(e,1/x),v=x*f,u=Math.sin(v),t=Math.cos(v),s=A.aQ1(w,d),r=A.Qn(w,d)*(1-t)
return new B.nN(d.a*t+s.a*u+w.a*r,d.b*t+s.b*u+w.b*r,d.c*t+s.c*u+w.c*r)},
ad1:function ad1(d,e){this.a=d
this.b=e},
vM:function vM(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
b0E:function b0E(d,e,f,g,h){var _=this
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
b0F:function b0F(d,e,f){this.a=d
this.b=e
this.c=f},
b0G:function b0G(){},
aQ_:function aQ_(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aQ0:function aQ0(d){this.a=d},
fF(d,e){var x,w,v,u,t,s,r,q,p
if(d==null)return"\u2013"
x=Math.abs(d)
w=B.z(x)
v=C.b.J(C.e.v(w,"e")?x*Math.pow(10,e):B.v6(w+"e"+e))
u=C.e.ff(""+v,e+1,"0")
t=u.length-e
s=C.e.aI(u,0,t)
r=C.e.fp(C.e.c1(u,t),B.c_("0+$",!0,!1),"")
if(x>=1e4)s=B.bFs(s,B.c_("\\B(?=(\\d{3})+$)",!0,!1),new A.bDX(),null)
q=d<0&&v>0?"\u2212":""
p=r.length===0?"":","+r
return q+s+p},
KR(d){return d<1?A.fF(d*1e6,0)+" a\xf1os":A.fF(d,1)+" millones de a\xf1os"},
a2n(d){var x
A:{if(d==null){x="Sin medida fiable"
break A}if(d>=1){x=A.fF(d,d<20?1:0)+" m"
break A}if(d>=0.01){x=d<0.1?1:0
x=A.fF(d*100,x)+" cm"
break A}if(d>=0.001){x=A.fF(d*1000,1)+" mm"
break A}x=A.fF(d*1e6,0)+" \xb5m"
break A}return x},
chm(d,e){var x,w,v,u,t,s,r,q,p,o=d.ch
if(o==null)return""
x=o.a
w=o.b
v=new A.bDg()
if(w===0)u="Vive todav\xeda."
else if(x===w){t="Sus f\xf3siles tienen unos "+B.z(v.$1(x))+"."
u=t}else{t=x<1?"Hace entre "+B.z(v.$1(x))+" y "+B.z(v.$1(w))+".":"Hace entre "+A.fF(x,1)+" y "+A.fF(w,1)+" millones de a\xf1os."
u=t}t=B.a([u],y.s)
s=d.CW
if(s!=null)t.push(s)
r=C.c.aG(t," ")
t=e.y
q=t>x
if(q)p=t-x
else p=t<w?w-t:0
A:{if(p<0.5){t=r
break A}if(p<2){t=r+" Casi la misma fecha que este mapa."
break A}if(q){t=r+" Lleg\xf3 unos "+A.fF(p,0)+" millones de a\xf1os despu\xe9s de este mapa."
break A}t=r+" Desapareci\xf3 unos "+A.fF(p,0)+" millones de a\xf1os antes de este mapa."
break A}return t},
cff(d,e,f){var x,w,v,u,t,s=f.a
if(s==="hoy")return"Aqu\xed est\xe1 hoy."
if(s==="ultima-glaciacion")return"En el mismo sitio, con otro clima."
if(e==null)return"Ese trozo de corteza no se puede situar en esta era."
x=e.a.a
w=Math.abs(x)
v=x>0?"norte":"sur"
if(w<12)u="junto al ecuador"
else u=w>66?"cerca del polo "+v:"a "+A.fF(w,0)+"\xb0 "+v
t=e.b
A:{s="en tierra firme"
if(t==null)break A
if(t<-20){s="bajo el mar"
break A}if(t>1200){s="en plena monta\xf1a"
break A}if(t<60){s="en la costa"
break A}break A}return d+" estaba "+u+" y "+s+"."},
cfc(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=B.C(y.N,y.gv)
for(x=J.a3(d),w=y.X;x.p();){v=x.gC()
u=v.b
if(u.length===0)u=v.d
t=C.e.bl(C.c.ga8(C.e.tK(u,$.c0i())))
u=$.c0s().jj(t)
s=u==null?null:u.b[1]
r=!1
if(s!=null)if(s.length>1){u=$.c0o()
u=!u.b.test(t)
r=u}u=r?s:t
q=v.f
if(q==null)q=""
q=C.e.bl(u+" "+q)
u=j.h(0,q)
if(u==null){u=B.a([],w)
j.q(0,q,u)}J.dR(u,v)}x=B.a([],y.bv)
for(w=new B.cY(j,j.$ti.j("cY<1,2>")).gac(0),v=y.P;w.p();){u=w.d
s=u.a
for(u=B.bd(u.b,0,v),q=J.a3(u.a),u=u.b,p=new B.b4(q,u),o=s+", ";p.p();){n=p.c
n=n>=0?new B.j(u+n,q.gC()):B.V(B.ay())
m=n.a
l=m===0
k=l?s:""+(m+1)
l=l?s:o+(m+1)
x.push(new B.amM(l,n.b,k))}}return x},
cj1(d){return A.fF(d,0)+" \xb0C"},
cfi(d){return A.fF(d,0)+" ppm"},
cfh(d,e){var x,w,v=d.fr,u=v.a,t=u==null?null:u.a
v=v.b
x=v==null?null:v.a
if(e){v=B.a([],y.s)
if(t!=null)v.push(A.fF(t,0)+" \xb0C de media global")
if(x!=null)v.push("CO\u2082: "+(A.fF(x,0)+" ppm"))
return C.c.aG(v,". ")}if(t==null)return""
w=C.b.J(t-15)
v=w<0?"fr\xedo":"c\xe1lido"
return"Unos "+Math.abs(w)+" \xb0C m\xe1s "+v+" que hoy"},
chK(d){return A.fF(d,0)+" %"},
ciz(d){var x
if(d>0)x="+"
else x=d<0?"\u2212":""
return x+A.fF(Math.abs(d),0)+" m"},
by_(d,e,f,g,h){var x,w,v,u,t,s,r,q=e==null,p=q?null:e.a
if(q||p==null)return null
x=e.b
w=e.c
v=e.d
u=e.e
t=g.a
s=x!=null&&w!=null&&x!==w?"Entre "+B.z(h.$1(x))+" y "+B.z(h.$1(w))+". ":""
q=h.$1(p)
r=g.b-t
return new B.ane([C.b.t((p-t)/r,0.01,1),C.e.bl(s+"Hoy, "+B.z(h.$1(f))+" (la raya blanca). "+v),u,d,(f-t)/r,q])},
bDX:function bDX(){},
bDg:function bDg(){},
bLD(d,e,f){var x,w,v=d.y,u=e.y,t=Math.min(v,u),s=Math.max(v,u),r=s<1||s<8*t,q=r?D.a8o:D.a8k,p=q.aq(A.pw(f,0,0.94))
q=p===0
if(q||p===1)return(q?d:e).y
if(r)return v+(u-v)*p
x=Math.max(t,0.001)
q=new A.bFR(x)
w=q.$1(v)
return x*(Math.exp(w+(q.$1(u)-w)*p)-1)},
cai(d,e,f,g,h){var x=new A.Z9()
x.azg(d,e,f,g,h)
return x},
bFR:function bFR(d){this.a=d},
Nl:function Nl(d,e,f){this.c=d
this.d=e
this.a=f},
W6:function W6(d,e){var _=this
_.d=$
_.f=_.e=null
_.cJ$=d
_.aS$=e
_.c=_.a=null},
pq:function pq(d,e,f){this.c=d
this.a=e
this.b=f},
Z9:function Z9(){var _=this
_.x=_.w=_.r=_.f=_.e=_.d=_.c=_.b=_.a=$},
bnq:function bnq(d,e){this.a=d
this.b=e},
bnr:function bnr(d){this.a=d},
bns:function bns(d){this.a=d},
bnp:function bnp(){},
bno:function bno(){},
ask:function ask(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
bxA:function bxA(d){this.a=d},
bxy:function bxy(d){this.a=d},
bxB:function bxB(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bxz:function bxz(){},
bxx:function bxx(d){this.a=d},
a1c:function a1c(){},
a1d:function a1d(){},
No:function No(d,e,f,g,h,i,j){var _=this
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
_.aa$=_.a6$=0},
aDI:function aDI(d){this.a=d},
aDK:function aDK(){},
aDJ:function aDJ(d,e){this.a=d
this.b=e},
Np:function Np(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
W9:function W9(d,e,f,g){var _=this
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
b9L:function b9L(d){this.a=d},
ban:function ban(d){this.a=d},
ba2:function ba2(){},
ba3:function ba3(d,e,f){this.a=d
this.b=e
this.c=f},
ba4:function ba4(d){this.a=d},
ba_:function ba_(d){this.a=d},
baj:function baj(d){this.a=d},
bak:function bak(d){this.a=d},
bai:function bai(){},
bah:function bah(d){this.a=d},
b9P:function b9P(d,e){this.a=d
this.b=e},
ba1:function ba1(d){this.a=d},
ba5:function ba5(d){this.a=d},
ba6:function ba6(d,e){this.a=d
this.b=e},
bag:function bag(d){this.a=d},
b9M:function b9M(d){this.a=d},
ba0:function ba0(d){this.a=d},
b9S:function b9S(d){this.a=d},
b9R:function b9R(d){this.a=d},
b9T:function b9T(d){this.a=d},
b9Q:function b9Q(d){this.a=d},
b9Z:function b9Z(d,e){this.a=d
this.b=e},
bam:function bam(d,e){this.a=d
this.b=e},
bal:function bal(d,e,f){this.a=d
this.b=e
this.c=f},
ba7:function ba7(d){this.a=d},
bab:function bab(d){this.a=d},
ba8:function ba8(d,e,f){this.a=d
this.b=e
this.c=f},
ba9:function ba9(d){this.a=d},
baa:function baa(d,e,f){this.a=d
this.b=e
this.c=f},
bad:function bad(d){this.a=d},
bae:function bae(d){this.a=d},
baf:function baf(d){this.a=d},
bac:function bac(d,e){this.a=d
this.b=e},
b9N:function b9N(d){this.a=d},
b9O:function b9O(d){this.a=d},
b9X:function b9X(d,e){this.a=d
this.b=e},
b9Y:function b9Y(d,e,f){this.a=d
this.b=e
this.c=f},
b9V:function b9V(d,e,f){this.a=d
this.b=e
this.c=f},
b9U:function b9U(d,e,f){this.a=d
this.b=e
this.c=f},
b9W:function b9W(d){this.a=d},
cf2(d){var x
if(d.a==="hoy")x="Aqu\xed y ahora"
else{x=d.y
x=x<1?d.Q:A.fF(x,0)+" millones"}return x},
c9M(b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=b3?D.aRG:D.aRH,a4=b2.a,a5=b2.b,a6=a3.a,a7=a6[7],a8=Math.min(a4/a7.a,a5/a7.b),a9=C.b.t(a8,0.5,2)
a7=B.al(b0,C.w)
x=a7==null?null:a7.gah()
if(x==null)x=C.t
a7=b0.ag(y.D)
w=(a7==null?C.de:a7).w
v=new A.bbE(w,b0,b1,a3).$1(x.a0(C.b.t(a6[0]*a8,12,20)))
u=a4-1.5*a6[6]*a9
t=b3||C.c.bg(b1,new A.bbz(v,u))
s=t?4:a6[6]*a9
r=t?a4-2*s:u
a7=B.a([],y.gZ)
for(q=b1.length,p=0;p<b1.length;b1.length===q||(0,B.p)(b1),++p){o=b1[p]
n="Aqu\xed y ahora"
if(t){if(!(o.a==="hoy")){n=o.y
n=n<1?o.Q:A.fF(n,0)+" millones"}}else if(!(o.a==="hoy")){n=o.y
n="Hace "+(n<1?A.fF(n*1e6,0)+" a\xf1os":A.fF(n,1)+" millones de a\xf1os")}a7.push(A.KK(n,v,r,C.t,!1))}m=x.a0(C.b.t(a6[4]*a8,14,44))
q=y.d
n=B.C(q,y.cD)
for(l=b1.length,k=m*0.6,j=a4-2*s,i=j-1,p=0;p<b1.length;b1.length===l||(0,B.p)(b1),++p){o=b1[p]
h=o.c
g=new A.bbA(w,b0,o)
f=g.$1(m)
e=m*Math.min(1,i/A.bXw(B.cb(h," ","\xa0"),f))
n.q(0,o,A.KK(h,g.$1(e>=Math.max(12,k)?e:Math.min(m,e*1.7)),j,C.t,!1))}l=new A.bbF()
d=l.$1(new B.ax(n,n.$ti.j("ax<2>")))
a0=l.$1(a7)
a1=(a6[8]+2*a6[3]+a6[1])*a9+d+a0
a2=a5-a1>=40?a5:a1+Math.max(40,a4*0.62)
return new A.bbx(a3,a9,new B.y(a4,a2),Math.min(a2-a1,a4*0.78),t,n.zi(0,new A.bbB(),q,y.c4),new B.aq(a7,new A.bbC(),y.fR).bx(0,new A.bbD()),d,a0)},
Nr:function Nr(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
Wb:function Wb(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.f=null},
baM:function baM(d){this.a=d},
baE:function baE(d){this.a=d},
baF:function baF(d){this.a=d},
baG:function baG(d){this.a=d},
baH:function baH(d){this.a=d},
baD:function baD(d){this.a=d},
baK:function baK(d,e,f){this.a=d
this.b=e
this.c=f},
baL:function baL(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
baJ:function baJ(d,e){this.a=d
this.b=e},
baI:function baI(d,e,f){this.a=d
this.b=e
this.c=f},
bbx:function bbx(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
bbE:function bbE(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bbz:function bbz(d,e){this.a=d
this.b=e},
bbA:function bbA(d,e,f){this.a=d
this.b=e
this.c=f},
bbF:function bbF(){},
bbG:function bbG(){},
bbB:function bbB(){},
bbC:function bbC(){},
bbD:function bbD(){},
If:function If(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
b5s:function b5s(d){this.a=d},
afa:function afa(d,e,f){this.c=d
this.d=e
this.a=f},
b6f:function b6f(d){this.a=d},
a1f:function a1f(){},
F8:function F8(d,e){this.c=d
this.a=e},
aEV:function aEV(){},
bHp(d,e,f,g){var x=new A.aGa(B.a([],y.cs))
x.ayL(d,e,f,g)
return x},
bP0(d,e){var x,w,v
$.n()
x=new B.hq()
e.$1(B.jx(x,null))
w=x.hv()
v=w.q5(Math.max(1,C.b.bZ(d.a)),Math.max(1,C.b.bZ(d.b)))
w.i()
return v},
aGa:function aGa(d){this.a=d
this.c=this.b=$},
aGc:function aGc(d,e,f){this.a=d
this.b=e
this.c=f},
aGb:function aGb(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aGd:function aGd(d,e){this.a=d
this.b=e},
c5d(d,e){var x=new A.aJb(e),w=x.$1(d),v=B.wP(d),u=v instanceof B.R?w.eA(x.$1(v)):w
return u.c-u.a>0&&u.d-u.b>0?u:null},
P_:function P_(d,e,f,g){var _=this
_.w=d
_.x=e
_.z=_.y=!1
_.a=f
_.L$=0
_.T$=g
_.aa$=_.a6$=0},
aJa:function aJa(d){this.a=d},
aJb:function aJb(d){this.a=d},
n7:function n7(d,e,f){this.e=d
this.c=e
this.a=f},
Xc:function Xc(d,e,f,g){var _=this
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
bPA(d){return new A.a7t(d,0,!0,null,null,B.a([],y.fP),$.ag())},
a7t:function a7t(d,e,f,g,h,i,j){var _=this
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
_.aa$=_.a6$=0},
aJd:function aJd(d){this.a=d},
aJc:function aJc(d){this.a=d},
aiw:function aiw(d,e,f,g,h,i,j,k){var _=this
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
_.aa$=_.a6$=0},
bn6:function bn6(d){this.a=d
this.b=0},
bn7:function bn7(d,e){this.a=d
this.b=e},
ab7:function ab7(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aW9:function aW9(d){this.a=d},
as0:function as0(d,e,f){this.b=d
this.c=e
this.a=f},
apO:function apO(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=-1
_.f=g
_.a=h},
aba:function aba(d,e,f,g,h){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.a=h},
a_c:function a_c(d,e,f){var _=this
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
bre:function bre(d,e){this.a=d
this.b=e},
c9I(){var x,w,v=B.C(y.F,y.U)
for(x=y.z,w=0;w<4;++w)v.q(0,D.uY[w],new B.bk(null,x))
return new A.VI(v)},
cbc(d,e){var x,w,v,u,t=d.p2,s=B.cH(new B.ao(t,new A.bxH(e),B.ah(t).j("ao<1>")))
t=B.a([],y.b)
for(x=d.p3,w=x.length,v=0;v<x.length;x.length===w||(0,B.p)(x),++v){u=x[v]
if(u.cx===e)t.push(u)}return s==null&&t.length===0?null:new A.bxE(e,s,t)},
abb:function abb(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
VH:function VH(d,e){this.c=d
this.a=e},
VI:function VI(d){var _=this
_.d=$
_.e=d
_.r=_.f=$
_.w=!1
_.c=_.a=null},
b7S:function b7S(d){this.a=d},
bxE:function bxE(d,e,f){this.a=d
this.b=e
this.c=f},
bxH:function bxH(d){this.a=d},
asn:function asn(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bxG:function bxG(d,e){this.a=d
this.b=e},
asl:function asl(d,e,f){this.c=d
this.d=e
this.a=f},
aq9:function aq9(d,e,f){this.c=d
this.d=e
this.a=f},
btp:function btp(d,e){this.a=d
this.b=e},
bto:function bto(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
btq:function btq(d,e){this.a=d
this.b=e},
ahR:function ahR(d,e,f){this.e=d
this.c=e
this.a=f},
ahS:function ahS(d,e,f,g){var _=this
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
Ib:function Ib(d,e,f,g,h){var _=this
_.e=d
_.f=e
_.r=f
_.c=g
_.a=h},
adQ:function adQ(d,e,f,g,h,i){var _=this
_.K=d
_.ad=e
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
b2a:function b2a(d){this.a=d},
abL:function abL(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aYM:function aYM(){},
aYN:function aYN(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aYL:function aYL(d,e){this.a=d
this.b=e},
aoo:function aoo(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
bp4:function bp4(d,e){this.a=d
this.b=e},
bp2:function bp2(d){this.a=d},
a3l:function a3l(d,e,f){this.c=d
this.d=e
this.a=f},
awr:function awr(d,e,f,g,h,i,j,k,l,m){var _=this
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
afb:function afb(d,e){this.c=d
this.a=e},
xj:function xj(d,e){this.d=d
this.a=e},
apz:function apz(d){var _=this
_.d=d
_.r=_.f=_.e=!1
_.c=_.a=null},
brV:function brV(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
brW:function brW(d){this.a=d},
brX:function brX(d){this.a=d},
brY:function brY(d,e){this.a=d
this.b=e},
bs_:function bs_(){},
brZ:function brZ(d,e,f){this.a=d
this.b=e
this.c=f},
j3:function j3(d,e){this.a=d
this.b=e},
a3J:function a3J(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
axo:function axo(){},
axn:function axn(d,e){this.a=d
this.b=e},
axp:function axp(d){this.a=d},
axq:function axq(d){this.a=d},
axr:function axr(d,e){this.a=d
this.b=e},
Ya:function Ya(d,e){this.c=d
this.a=e},
D6:function D6(d,e){this.c=d
this.a=e},
VJ:function VJ(d,e,f){this.c=d
this.d=e
this.a=f},
agh:function agh(){this.d=$
this.c=this.a=null},
b7V:function b7V(d){this.a=d},
b7T:function b7T(d){this.a=d},
b7U:function b7U(d){this.a=d},
UV:function UV(d,e){this.c=d
this.a=e},
aet:function aet(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
b42:function b42(d){this.a=d},
ajW:function ajW(d,e,f){this.c=d
this.d=e
this.a=f},
bka:function bka(d,e,f){this.a=d
this.b=e
this.c=f},
ack:function ack(d){var _=this
_.a=null
_.L$=0
_.T$=d
_.aa$=_.a6$=0},
acm:function acm(d,e,f,g,h,i,j,k,l,m){var _=this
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
Yw:function Yw(d,e){this.c=d
this.a=e},
Yy:function Yy(d,e,f,g){var _=this
_.d=$
_.e=d
_.f=e
_.r=f
_.x=_.w=$
_.y=g
_.c=_.a=null},
bng:function bng(d){this.a=d},
bne:function bne(d){this.a=d},
bnf:function bnf(d,e){this.a=d
this.b=e},
acl:function acl(d,e){this.c=d
this.a=e},
aka:function aka(d,e){this.c=d
this.a=e},
bVS(d,e){var x,w=d.r
w.toString
x=d.y
if(x==null)x=0
return d.yv(w*e,x*e)},
bXw(d,e){var x,w=null,v=B.dr(w,w,w,w,B.aY(w,w,w,w,w,w,w,w,w,e,d),C.ae,C.Z,w,C.cf,C.al)
v.cY()
x=v.b.a.c.gnf()
v.i()
return x},
KK(d,e,f,g,h){var x,w,v,u,t,s,r,q,p=null,o=B.dr(p,p,p,p,B.aY(p,p,p,p,p,p,p,p,p,e,d),C.ae,C.Z,p,g,C.al)
o.cY()
x=o.b.a.c.gnf()
if(x>f){e=A.bVS(e,Math.max(0,f-1)/x)
o.shV(B.aY(p,p,p,p,p,p,p,p,p,e,d))}o.jn(f)
w=o.b
v=w.c
w=w.a.c.gb2()
u=new B.y(v,w)
t=o.l6().length
if(h&&t>1){s=o.b.a.c.gnf()
for(r=f;r-s>2;){q=(s+r)/2
o.jn(q)
if(o.l6().length>t)s=q
else r=q}u=new B.y(r,w)}o.i()
return new B.amj(u,e)},
fN:function fN(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
a0y:function a0y(){this.c=this.a=null},
bwN:function bwN(d){this.a=d},
atH:function atH(){},
cq(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v){return B.KD(d,e,f,g,h,i,j,"Comfortaa",k,l,m,n,B.aK([C.oI,new B.cW("de814fc0e38c179e2a26f9ca1d578d6347e209436b02176713d7f94448d29ad4",109976),C.ik,new B.cW("dbc6e401cec88236b5a768669a49d3dacbb8ae3efa717c031b8bbbdf38da92fa",109976),C.oJ,new B.cW("6f903ca8cb6ffdcd21ac7c7673eb4d3fde5b0208ac1cfc723bc27d5a7bcd9d08",110028),C.oK,new B.cW("b26509645900650134a239738515e76809818b4492b8c8b0130af443813b168e",110116),C.oL,new B.cW("1d5e9b0471c85f9a0cb2757591b404371bff9dc3141879ff12bdaaf755313db0",110148)],y.V,y.r),o,p,q,r,s,t,u,v)},
cs(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v){return B.KD(d,e,f,g,h,i,j,"Gloock",k,l,m,n,B.aK([C.ik,new B.cW("5366303cf8d29ddead0fd6181cb2942b243079ea53e009042f7cb716ed46d916",64052)],y.V,y.r),o,p,q,r,s,t,u,v)},
ct(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v){return B.KD(d,e,f,g,h,i,j,"JosefinSans",k,l,m,n,B.aK([C.Ct,new B.cW("5fbff1db6f1d613c45ffec339d81381b0394d0c0e8b53302e59eb4143a0a05fd",57624),C.uo,new B.cW("e73af8fdac35f394aa4594a4cf7a7e22762ca7d43226acedf813c6ec2e6c159a",57796),C.oI,new B.cW("ed95acdb0e728ac8eecce072833e87d9764cf805c4a5de13bbea5992ded4f980",57820),C.ik,new B.cW("4f36ad3fad5a8bd34a1c7e47c266e1f0ce23df93131c02079ac7dad9abc8e7d6",57820),C.oJ,new B.cW("dbf085d3ba22a3001db858d4f06c8ca6f75a7be5c47efbbca5b237e1d0e6f15b",57860),C.oK,new B.cW("0f2e625b905d42fd6e95e622810704c82a827f423674ffec5ec9c132a12caf88",57856),C.oL,new B.cW("22b2e1768321c2385a2ce2311b935ea4dbf754492de6754ff0dcbca41640dc16",57696),C.Cu,new B.cW("a5e4dc04b6e8ff4acb725bd48ea0f455a4998d6f95886b2bfafe70a5e7d66a07",61840),C.Cv,new B.cW("59621fc450f597bec66f779b65932956350a9e4c04e12d5b2a86fbc613d00c84",62116),C.Cw,new B.cW("55d3bdbf386a6a04ae930854b67b5fb8b10200f53266ef68c511051848d90bbc",62076),C.Cx,new B.cW("617c71c81b2b863bf7b93079496e8b99a3da62f234c7d4aba6311c44aa9f3acc",62076),C.Cy,new B.cW("574743f1af3a2b81c7ec0d56dcad0f0859b0d32b77fd0c75c043a55dc4f11e7a",62228),C.Cz,new B.cW("b33c79da6fbc5a673bdb1324e35868d08cc3d46ba6a13d85d148329fae65b1cc",62240),C.CA,new B.cW("e46b28542f37acb2f4b4ace85a4ee12fb4ec4956712b83d9e3148be45c6ac06b",61988)],y.V,y.r),o,p,q,r,s,t,u,v)},
cu(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v){return B.KD(d,e,f,g,h,i,j,"LibreCaslonDisplay",k,l,m,n,B.aK([C.ik,new B.cW("b6d8af94b1b021b7e66456850a9cd86b6a4879bbab0001030f984a105a9069b3",63516)],y.V,y.r),o,p,q,r,s,t,u,v)},
cw(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v){return B.KD(d,e,f,g,h,i,j,"Marcellus",k,l,m,n,B.aK([C.ik,new B.cW("36c13b60ee87cb37ef9f50b17e4b088e0f71900a0eea8463e8473fadf8911c32",42872)],y.V,y.r),o,p,q,r,s,t,u,v)},
cg2(d,e,f){var x=new A.EY(d,e,C.b.t(f.a0(14)/14,1,1.3)).gmk()
return new B.j(x.a,x.b)},
cg3(d,e,f,g,h,i,j,k){return new A.Np(d,e,g,k,f.c,C.c2,j,i,f.b,f.a,h,null)}},D
J=c[1]
B=c[0]
C=c[2]
F=c[10]
E=c[9]
A=a.updateHolder(c[3],A)
D=c[8]
A.ac_.prototype={
aW(d){var x=new A.anK(null,!0,null,B.aC())
x.aU()
return x}}
A.anK.prototype={
bN(){var x,w=this
w.a0o()
x=w.H$
if(x!=null)x.cq(y.eZ.a(B.N.prototype.ga9.call(w)),!0)
x=w.H$
x=x==null?null:x.dy
w.dy=x==null?C.qu:x},
dO(d,e){},
a1(d,e){var x,w=this.H$
if(w==null)x=null
else{x=w.dy
x=x==null?null:x.w}if(x===!0){w.toString
d.dq(w,e)}},
vo(d,e,f){var x=this.H$
return x!=null&&x.dy.r>0&&x.ZD(d,e,f)}}
A.at2.prototype={
aL(d){var x
this.e1(d)
x=this.H$
if(x!=null)x.aL(d)},
aF(){this.dU()
var x=this.H$
if(x!=null)x.aF()}}
A.at3.prototype={
ql(){var x,w=this
if(w.pE$)return
w.pE$=!0
x=w.y
if(x!=null)x.r.push(w)
w.PT()}}
A.at4.prototype={}
A.NU.prototype={}
A.tz.prototype={}
A.pD.prototype={
Y(){return new A.UC()}}
A.UC.prototype={
b35(d){var x
this.e=d
x=this.d
if((x==null?null:x.b)===d||d<=0||!isFinite(d))return
$.UD.R(0,this)
A.bSM()},
aAW(){var x,w=this,v=w.d
v=v==null?null:v.b
x=w.e
if(v===x)return
v=w.a
w.P(new A.b2c(w,A.cdp(v.c,v.d,x)))},
aR(d){var x,w=this
w.aZ(d)
x=w.a
if(d.c===x.c&&d.d===x.d)return
x=w.d
if(x!=null)x.a.i()
w.d=null},
i(){$.UD.O(0,this)
var x=this.d
if(x!=null)x.a.i()
this.al()},
n(d){var x,w=this.a.e
A:{if(w!=null){x=this.a4t(d,w)
break A}x=B.bo(new A.b2d(this))
break A}return x},
a4t(d,e){var x,w,v,u=null,t=this.a
t.toString
x=t.d
if(e.gai(0))w=0
else{if(t.c.fx){t=A.Kt(x)
v=new B.y(t.d-t.b,t.c-t.a)}else{t=A.Kt(x)
v=new B.y(t.c-t.a,t.d-t.b)}w=Math.min(e.a*0.96/v.a,e.b*0.94/v.b)}this.b35(w*Math.min(B.P(d,C.bL,y.l).w.b,3))
return B.bs(u,u,u,new A.aeh(this.d,w,u),e)}}
A.aeh.prototype={
a1(d,e){var x,w,v,u,t,s,r=this.b
if(r==null)return
x=r.a
w=r.b
v=x.c
u=x.d
t=this.c
t=B.d5(e.hp(C.j),u*t/w,v*t/w)
$.n()
s=B.o()
s.Q=C.aT
d.ht(x,new B.i(0,0,v,u),t,s)},
b_(d){return!J.k(d.b,this.b)||d.c!==this.c}}
A.L6.prototype={
Y(){return new A.UE(B.tc(!0,"Ficha del animal",!1,C.f6),B.d1(!0,"T\xedtulo",!0,!0,null,null,!0))},
vO(){return this.f.$0()}}
A.UE.prototype={
ap(){this.aM()
$.a9.ok$.push(new A.b2f(this))},
i(){this.e.i()
this.d.i()
this.al()},
aAi(d,e){if(!e.b.k(0,C.cS))return C.aH
if(e instanceof B.fX)this.a.vO()
return C.b3},
n(d){var x,w,v=this,u=null,t={}
t.a=t.b=t.c=t.d=null
x=v.a
x.toString
w=x.c
t.d=w
t.c=x.d
t.b=x.e
t.a=x.f
return B.zB(!1,B.ak(u,u,u,B.bo(new A.b2e(t,v,d.ag(y.w).f)),!0,u,u,u,!1,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,"Ficha del animal: "+w.c,u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u,u),u,!0,u,v.d,u,v.gaAh(),u)}}
A.as_.prototype={
a1(d,e){var x=e.a,w=e.b,v=d.a
v.clipRect(B.bb(new B.i(0,0,0+x,0+w)),$.dj()[1],!0)
v.translate(x*0.27,w*0.38)
d.hA(x*0.8,w*0.9)
w=D.OY.bw(1)
$.n()
x=B.o()
x.saf(new B.hg(C.P,0.5,C.m,null,0,this.b,D.apE,null).eF(D.OY))
d.b8(w,x)},
b_(d){return d.b!==this.b}}
A.af9.prototype={
n(d){return B.bW(new A.b6e(),null,"Cerrar la ficha",44,null,!1,this.c,22,C.aj,null)}}
A.afi.prototype={
n(d){var x,w,v,u=this,t=null,s=u.f,r=s.b,q=s.a,p=0+q.a,o=0+q.b,n=r.aQ(new B.i(0,0,p,o)),m=(n.c-n.a)*0.04
n=u.c
x=u.e
w=new A.al_(n,x,s,t)
o=r.aQ(new B.i(0,0,p,o))
v=new A.aqy(n,u.d,x,o.c-o.a,u.r,t)
s=y.p
return B.b3(q)===C.D?B.S(B.a([w,v],s),C.y,t,C.f,C.i,m,C.k):B.ar(B.a([B.b1(w,46),B.b1(v,54)],s),C.q,C.f,C.i,m,t)}}
A.al_.prototype={
n(d){var x,w=null,v=this.c,u=this.d.b.h(0,v.z),t=this.e,s=t.a
t=t.b.aQ(new B.i(0,0,0+s.a,0+s.b))
x=t.d-t.b
t=B.b3(s)===C.D?x*0.3:Math.min(x*0.46,400)
s=u==null
t=B.a([new B.a8(w,t,s?w:new A.pD(v,u,w,w),w),C.cj],y.p)
if(!s)t.push(new A.afH(v,u,w))
return B.S(t,C.y,w,C.f,C.i,0,C.k)}}
A.afH.prototype={
n(d){var x,w,v,u=null,t=d.ag(y.w).f.qj(13,D.rY),s=this.d,r=s.d,q=s.e,p=this.c,o=p.as,n=p.at,m=B.a([],y.s)
if(o!=null)m.push("Es de un pariente, "+o+".")
m.push(n==null?"El color no se conoce: es una propuesta.":n)
x=C.c.aG(m," ")
if(q.length===0)return B.w("Silueta: "+r+". "+x,u,u,u,u,u,t,C.aA,u,u,u)
w=B.bXq(q)
m=y.p
v=B.a([B.w("Silueta:",u,u,u,u,u,t,u,u,u,u)],m)
if(r.length!==0)v.push(A.bRF(r,",",D.rY,r,s.f,"Ver la original en PhyloPic"))
if(w!=null)v.push(A.bRF(q,",",D.rY,"Licencia "+q,w,"Ver la licencia"))
else v.push(B.w(q+",",u,u,u,u,u,t,u,u,u,u))
v.push(B.w("coloreada por nosotros.",u,u,u,u,u,t,u,u,u,u))
return B.MH(B.S(B.a([B.cf(C.n8,v,C.bQ,C.T,u,C.J,0,4),B.w(x,u,u,u,u,u,t,u,u,u,u)],m),C.r,u,C.f,C.i,0,C.k),u,C.aA)}}
A.aqy.prototype={
n(d){var x,w,v=this,u=null,t=d.ag(y.w).f,s=v.c,r=s.c,q=s.b,p=s.Q,o=C.b.t(v.f*0.039,30,50),n=t.a.ay,m=t.oJ(16,n,C.bi),l=y.R,k=B.a([],l)
if(!C.e.cl(q,r))k.push(B.aY(u,u,u,u,u,u,u,u,u,D.aZD,r+" \xb7 "))
k.push(B.aY(u,u,u,u,u,u,u,u,u,D.aYC,q))
x=v.d
k.push(B.aY(u,u,u,u,u,u,u,u,u,u," \xb7 "+s.d+" \xb7 "+x.b))
w=y.p
x=B.a([B.fC(B.aY(k,u,u,u,u,u,u,u,u,m,u),u,u,u,u,u,u,u,u),C.cG,B.d_(!1,u,B.ak(u,u,u,new A.fN(s.e,t.Ac(o,1.08).ys(o*-0.012),!0,!1,u),!1,u,u,u,!1,u,!1,u,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u),u,u,u,v.r,!0,u,u,u,u,u,u),C.bI,new A.Xn(B.w(s.f,u,u,u,u,u,t.A6(16),u,u,u,u),u),C.dX,new A.ah_(s,x,u),C.dX,new A.a3l(s,v.e,u)],w)
if(p!=null){m=B.aV(16)
k=t.A6(16)
x.push(new A.Xn(new B.be(new B.at(E.A7,u,u,m,u,u,C.x),C.X,new B.Y(D.aaK,new B.a8(1/0,u,B.fC(B.aY(B.a([B.aY(u,u,u,u,u,u,u,u,u,B.i6(u,u,n,u,u,u,u,u,u,u,u,u,u,u,C.c6,u,u,!0,u,u,u,u,u,u,u,u),"Ojo. "),B.aY(u,u,u,u,u,u,u,u,u,u,p)],l),u,u,u,u,u,u,u,u,k,u),u,u,u,u,u,u,u,u),u),u),u),u))}n=s.fy
if(n.length!==0)x.push(B.ar(B.a([new B.bu(C.dZ,new B.b8(C.P,1,1,B.w("Fuentes:",u,u,u,u,u,t.qj(13,D.h5),u,u,u,u),u),u),B.b1(new A.xk(n,D.h5,u),1)],w),C.q,C.f,C.i,6,u))
return B.S(x,C.q,u,C.f,C.i,0,C.k)}}
A.Xn.prototype={
n(d){var x=B.al(d,C.w)
x=x==null?null:x.gah()
return new B.bu(new B.a6(0,(x==null?C.t:x).a0(605),0,1/0),this.c,null)}}
A.ah_.prototype={
n(d){var x,w,v=null,u=this.c,t=u.r,s=u.ay,r=u.x,q=u.y,p=C.e.aI(t,0,1).toUpperCase()+C.e.c1(t,1),o=A.chm(u,this.d),n=A.a2n(u.ax),m=s==null,l=m?p:A.fF(s.a,0)+"\u2013"+A.fF(s.b,0)+" m"
if(!m)m=C.e.bl(p+". "+r)
else m=r.length===0?"La profundidad exacta no se conoce.":r
x=q.length===0?"No consta en las fuentes consultadas.":q
switch(u.cy.a){case 0:w="Mucho: hay f\xf3siles completos o estudios que coinciden."
break
case 1:w="Bastante: parte sale de parientes o de f\xf3siles incompletos."
break
case 2:w="Poco: los expertos no se ponen de acuerdo."
break
default:w=v}w=B.a([new A.uG("Tama\xf1o",u.w,n,D.ew,v),new A.uG("D\xf3nde viv\xeda",m,l,D.ew,v),new A.uG("Qu\xe9 com\xeda",x,v,D.ew,v),new A.uG("Hasta qu\xe9 punto es seguro",w,v,D.ew,v)],y.fI)
if(o.length!==0)w.push(new A.uG("Cu\xe1ndo vivi\xf3",o,v,u.go,v))
return B.bo(new A.bb_(w))}}
A.uG.prototype={
n(d){var x,w=this,v=null,u=d.ag(y.w).f,t=y.p,s=B.a([B.w(w.c,v,v,v,v,v,u.oJ(14,D.a5T,C.bi),v,v,v,v)],t),r=w.e
if(r!=null)s.push(new A.fN(r,u.a29(27),!1,!1,v))
x=w.d
if(x.length!==0)s.push(B.w(x,v,v,v,v,v,u.A6(15),v,v,v,v))
return B.S(B.a([new B.kb(B.S(s,C.q,v,C.f,C.i,0,C.k),v),new A.xk(w.f,D.h5,v)],t),C.q,v,C.f,C.i,0,C.k)}}
A.L7.prototype={
Y(){return new A.UF(B.kP(0,!0,null,null))}}
A.UF.prototype={
ap(){var x,w,v=this
v.aM()
x=v.c
x.toString
x=B.AI(x)
if(x==null)x=null
else{w=v.c
w.toString
w=x.apx(w,"eras: animales por tama\xf1o")
x=w}v.f=x===!0
v.d.a_(v.gaAk())},
aR(d){this.aZ(d)
if(d.c===this.a.c)return
$.a9.ok$.push(new A.b2k(this))},
i(){this.d.i()
this.al()},
aAl(){var x,w=this,v=w.d.gbf().at
v.toString
x=v>16
if(x===w.e)return
w.e=x
w.a.r.$1(x)},
ahg(){if(this.c!=null&&this.d.f.length!==0)this.d.eO(0)},
aAn(d){var x,w=this,v=w.f
v===$&&B.b()
if(d===v)return
v=w.c
v.toString
v=B.AI(v)
if(v!=null){x=w.c
x.toString
v.ar3(x,d,"eras: animales por tama\xf1o")}w.P(new A.b2i(w,d))
w.ahg()},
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
s=d.ag(y.w).f
h.e=null
r=u.gX9()
q=r.d
h.e=q
x=u.a
p=x.a
o=Math.max(0,(p-r.gd7()-1600)/2)
n=u.gX9().a+o
m=u.gX9().c+o
l=w.w===D.jH?"este mar helado":"el "+w.c
x=u.b.aQ(new B.i(0,0,0+p,0+x.b))
x=B.ak(i,i,i,new A.fN("Qui\xe9n viv\xeda en "+l,s.FB(C.b.t((x.c-x.a)*0.044,32,54)),!0,!1,i),!1,i,i,i,!1,i,!1,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i)
p=j.f
p===$&&B.b()
k=y.p
p=B.cf(C.fa,B.a([x,new A.aqa(p,j.gaAm(),i)],k),C.xp,C.T,i,C.J,10,24)
h=j.f?new B.hM(new A.abL(w,v,u,t,i),i):new A.ac_(new A.b2j(h),i)
return B.ak(i,i,i,B.EA(j.d,i,D.b6x,!1,B.a([new B.p2(new B.O(n,r.b,m,16),new B.hM(p,i),i),new B.p2(new B.O(n,0,m,q),h,i)],k)),!0,i,i,i,!1,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,"Animales de la era",i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i)}}
A.aqa.prototype={
n(d){var x,w,v,u,t,s,r=null,q=d.ag(y.w).f,p=B.P(d,C.B,y.l).w.ax?C.u:C.a4,o=B.aV(26),n=B.a([],y.p)
for(x=this.c,w=0;w<2;++w){v={}
u=D.arL[w]
v.a=v.b=null
t=u.a
v.b=t
s=u.b
v.a=s
n.push(new B.u8(s,new A.btr(v,this),new A.bts(v,this,p,q),C.f5,t===x,r,r,22,44,r))}return B.ak(r,r,r,new B.be(new B.at(C.i5,r,r,o,r,r,C.x),C.X,new B.Y(C.h9,B.cf(C.J,n,C.aI,C.T,r,C.J,0,0),r),r),!0,r,r,r,!1,r,!0,r,r,r,r,r,r,r,r,r,r,r,r,"Ver por",r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)}}
A.WG.prototype={
Y(){return new A.WH()}}
A.WH.prototype={
ga5q(){var x=this.e
x===$&&B.b()
return x},
d1(){return this.d=null},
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
x=B.al(d,C.w)
u=x==null?null:x.gah()
if(u==null)u=C.t
x=d.ag(y.D)
if(x==null)x=C.de
return B.bo(new A.bdN(t,this,d.ag(y.w).f,u,x.w,v))},
aAj(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n=this,m={},l=n.a,k=l.c.p3,j=l.e
if(j)x=g>1.35?1:2
else x=Math.max(1,C.b.dM(d+e,186*Math.max(1,g)+e))
w=(j?11:14)+1
v=48*Math.max(1,g)
n.r=(d-e*(x-1))/x
m.a=0
u=B.aL(y.o)
l=B.a([],y.bB)
for(t=B.bd(k,0,y.T),s=J.a3(t.a),t=t.b,r=new B.b4(s,t);r.p();){q={}
p=r.c
p=p>=0?new B.j(t+p,s.gC()):B.V(B.ay())
q.a=q.b=null
q.b=p.a
q.a=p.b
l.push(new A.bdI(q,m,n,k,x,u,e,w,f,v,j).$0())}n.e=l
l=n.f=C.c.eJ(n.ga5q(),0,new A.bdJ())
t=j?172:196
n.w=Math.max(t,m.a)
if(j||l===0)return
o=Math.floor((n.a.f+e)/l-e)
if(o>=m.a)n.w=Math.min(n.w,o)}}
A.aeS.prototype={
n(d){var x,w,v,u=this,t={},s=d.ag(y.w).f,r=u.c,q=r.cx.a,p=s.a.CW,o=p[q<2?0:1],n=p[q<1?1:2]
p=u.f
x=p?11:14
w=p?10:12
t.a=t.b=null
v=A.bWo(s,r,u.e,p)
t.b=v.a
t.a=v.b
return B.bW(new A.b5r(t,u,o,n,x,w),null,r.c+". "+(A.a2n(r.ax)+". "+r.e),44,null,!1,u.w,18,C.aj,null)}}
A.ajM.prototype={
n(d){var x=this.c&&!B.P(d,C.B,y.l).w.ax?1:0
return B.hN(new A.bje(),this.d,C.h7,C.cp,null,null,new B.aR(null,x,y.t),y.i)}}
A.asA.prototype={
ap(){this.aM()
$.cp.cv$.a.R(0,this.gdh())},
i(){$.cp.cv$.a.O(0,this.gdh())
this.al()}}
A.a3O.prototype={
AN(d){return this.aSO(d)},
aSO(a8){var x=0,w=B.G(y.H),v=this,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7
var $async$AN=B.H(function(a9,b0){if(a9===1)return B.D(b0,w)
for(;;)switch(x){case 0:a6=a8.ag(y.w).f
a7=B.fx(a8,!1).d
a7===$&&B.b()
a7=a7.gam().c.gae()
a7.toString
u=y.B
u.a(a7)
t=a8.gae()
t.toString
u.a(t)
u=B.c4(t.b9(a7),C.j)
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
k=B.Ep(l.ch.A(0.96),C.F)
h=B.aV(18)
g=B.a([],y.gx)
for(f=B.a([""],y.s),C.c.E(f,q),q=f.length,e=y.ab,d=a6.b,l=l.ay,a0=0;a0<f.length;f.length===q||(0,B.p)(f),++a0){a1=f[a0]
a2=a1.length===0
a3=a2?"Busca tu ciudad":a1
if(a1===u)a2=l
else a2=a2?D.h5:C.n
a4=new B.L(!0,a2,null,null,null,null,14,C.bi,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,C.du,null,null)
g.push(new B.AW(a1,44,D.aaS,new B.bj(a3,null,d?B.aux().$1$textStyle(a4):a4,null,null,null,null,null,null,null,null,null,null),null,e))}x=2
return B.t(B.bYf(C.bZ,k,new B.a6(t,320,0,j),a8,12,r,g,C.or,null,new B.qC(s,i,a7.a-s-1,0),null,null,null,"\xbfD\xf3nde estaba tu ciudad?",C.V,new B.eQ(h,D.TL),C.a3,!1,y.N),$async$AN)
case 2:a5=b0
if(a5!=null&&a8.e!=null){a7=a5.length===0?null:a5
v.f.$1(a7)}return B.E(null,w)}})
return B.F($async$AN,w)},
n(d){var x=this,w=null,v=d.ag(y.w).f.a1L(14,C.bi),u=x.c,t=u==null,s=t?"Busca tu ciudad":"\xbfD\xf3nde estaba tu ciudad? "+u
if(x.r)return new A.RP(s,D.abY,!t,!1,new A.axs(x,d),w)
return B.bW(new A.axt(u,v),w,s,44,w,!1,new A.axu(x,d),22,C.aj,w)}}
A.aeU.prototype={
a1(d,e){var x=new B.ac($.n().r,C.o,null,null,B.a([],y.v)),w=e.a
x.u(new B.a7(w,0))
x.u(new B.a7(w/2,e.b))
x.u(new B.bD())
w=B.o()
w.r=C.l.gl()
return d.aA(x,w)},
b_(d){return!1}}
A.a5D.prototype={
W(){return"EraKind."+this.b}}
A.q_.prototype={
W(){return"EraLetters."+this.b}}
A.A6.prototype={
W(){return"LabelKind."+this.b}}
A.ti.prototype={
W(){return"Habitat."+this.b}}
A.z_.prototype={
W(){return"Certainty."+this.b}}
A.AL.prototype={
W(){return"Pattern."+this.b}}
A.p3.prototype={}
A.hI.prototype={}
A.ND.prototype={}
A.aPZ.prototype={}
A.u9.prototype={}
A.a5E.prototype={}
A.zm.prototype={}
A.fR.prototype={
gI(d){return this.ax}}
A.f6.prototype={
ga1D(){var x=this.cx
return x==null?C.c.ga8(this.CW):x},
gz0(){if(this.a!=="hoy"){var x=this.as
x=x!==540&&x!==690}else x=!1
return x}}
A.a8J.prototype={
gfO(){var x,w=this,v=w.x
if(v===$){x=new A.bn6(w.w).bff().aq(w.c)
x.syY(w.r?C.pE:C.o)
w.x!==$&&B.af()
w.x=x
v=x}return v}}
A.Ea.prototype={}
A.a5z.prototype={
gakh(){var x=B.a([],y.s),w=this.c.h(0,"hoy")
w=w==null?null:new B.bh(w,B.I(w).j("bh<1>"))
if(w!=null)C.c.E(x,w)
return x},
ajm(d){var x=this.a,w=C.c.d2(x,d)
return w<1?null:x[w-1]},
aki(d,e){var x=e.a
x=x==="hoy"||x==="ultima-glaciacion"?"hoy":""+e.as
x=this.c.h(0,x)
return x==null?null:x.h(0,d)}}
A.a5y.prototype={
aq0(d,e){var x,w,v,u,t,s,r=this,q=r.c
if(q!=null)q.az()
r.b.R(0,e.as)
q=d.a
x=C.c.d2(q,e)
w=B.a([],y.Y)
for(v=[x-1,x+1],u=0;u<2;++u){t=v[u]
if(t>=0&&t<q.length)w.push(q[t].as)}q=y.dD
s=B.a4(new B.ao(w,new A.aD2(r),q),q.j("T.E"))
if(s.length===0)return
r.c=B.bG(D.a9t,new A.aD3(r,s))},
a7N(d){var x,w,v,u
this.b.R(0,d)
for(x=["r","c","t"],w=""+d,v=this.a,u=0;u<3;++u)v.eq("assets/eras/"+x[u]+C.e.ff(w,3,"0")+".webp").T7()},
i(){var x=this.c
return x==null?null:x.az()}}
A.ar3.prototype={
aqB(d,e){var x,w,v,u,t
if(d.gai(0))return null
x=this.a
w=x.zS(d)
v=w.a
u=w.b
t=new B.c((d.c-d.a)*(1+Math.abs(x.a))/2,(d.d-d.b)*(1+Math.abs(x.b))/2).gbG()/d.gcG()
x=B.mc(v,u,0)
x.mx(t,t,1,1)
x.eu(-v,-u,0,1)
return x},
k(d,e){if(e==null)return!1
return e instanceof A.ar3&&e.a.k(0,this.a)},
gN(d){var x=this.a
return B.ai(x.gmT(),x.gmB(),x.gmU(),C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a)}}
A.EX.prototype={
Y(){return new A.agS()}}
A.agS.prototype={
n(d){var x=null,w=this.a
w.toString
return B.Fk(w.c,C.P,Math.max(1,C.b.bZ(w.d*B.P(d,C.bL,y.l).w.b/120))*120,x,new A.b9D(),!0,C.aT,C.l8,new A.b9E(this),!0,x,x,x)}}
A.Nf.prototype={
Y(){return new A.agR(B.C(y.N,y.b8))}}
A.agR.prototype={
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
r.r=u.gXn()
t=u.a
r.f=B.b3(t)===C.D||B.b3(t)===C.A
r.e=u.gd3()
s=d.ag(y.w).f.a
this.d.q(0,s.a,new B.CM(v,w))
return new A.zF(s,x.e,new A.b9r(r,this),null)}}
A.ahL.prototype={
n(d){var x,w,v=this,u=null,t=d.ag(y.w).f,s=v.r,r=400*s,q=B.P(d,C.B,y.l).w.ax,p=v.e,o=p?C.q:C.dK,n=p?D.BU:D.BQ,m=v.f,l=y.p,k=B.S(B.a([new A.vK(n,52,!1,m,u),new B.be(new B.at(D.AW,u,u,B.aV(16),u,u,C.x),C.X,new B.Y(D.aau,new A.fN(v.c.c,t.oK(C.b.t(15*s,15,18),C.l,1.25,C.bi),!1,!1,u),u),u)],l),o,u,C.f,C.I,10,C.k)
o=p?C.U:C.ao
n=m?1.05:1
x=q?C.u:C.cp
m=m?1:0.62
w=q?C.u:C.co
n=B.e8(0,B.G4(o,B.yI(C.P,B.hN(new A.bdq(v,r/2+36*s,r),u,C.Q,w,u,u,new B.aR(u,m,y.t),y.i),C.h7,x,n),r,r,u,u),u,0,0,0)
o=p?C.U:C.ao
m=p?20*s:0
s=p?0:20*s
return B.aF(C.E,B.a([n,new A.UB(v.d,r*0.4,new B.b8(o,u,u,new B.Y(new B.O(m,0,s,0),B.fY(B.bo(new A.bdr(k)),1.3),u),u),u)],l),C.v,C.am,u)}}
A.UB.prototype={
n(d){return new B.d8(new A.b2b(this),this.e,this.c.gXi(),null)}}
A.xk.prototype={
n(d){var x,w,v,u,t,s,r,q,p=this.c
if(J.lU(p))return C.a9
x=A.cfc(p)
p=B.a([],y.p)
for(w=B.bd(x,0,y.dd),v=J.a3(w.a),w=w.b,u=new B.b4(v,w),t=this.d;u.p();){s=u.c
s=s>=0?new B.j(w+s,v.gC()):B.V(B.ay())
r=s.b
q=r.b
s=s.a<x.length-1?",":""
p.push(new A.SS(r.c,r.a,q.c,s,t,B.xA(q.e),null))}return new B.Y(D.aaj,B.cf(C.J,p,C.aI,C.T,null,C.J,0,4),null)}}
A.SS.prototype={
n(d){var x=this
return B.bW(new A.aZ5(x,d.ag(y.w).f),null,x.d,30,null,!1,new A.aZ6(x),8,C.aj,x.e)}}
A.mi.prototype={
n(d){var x=null,w=d.ag(y.w).f,v=this.c,u=v.b,t=v.c,s=v.d,r=t==null||t===0?"":", hace "+A.KR(t),q=s.length===0?11:6,p=w.qj(16,D.zn),o=B.a([],y.R)
if(u!=null)o.push(B.aY(x,x,x,x,x,x,x,x,x,w.oJ(16,D.zn,C.c6),u+r+". "))
o.push(B.aY(x,x,x,x,x,x,x,x,x,x,v.a))
return new B.Y(new B.O(0,0,0,q),B.S(B.a([B.fC(B.aY(o,x,x,x,x,x,x,x,x,p,x),x,x,x,x,x,x,x,x),new A.xk(s,D.h5,x)],y.p),C.q,x,C.f,C.I,0,C.k),x)}}
A.vJ.prototype={
n(d){var x,w,v=this,u=null,t=d.ag(y.w).f,s=v.f,r=s===!0
if(r)x=C.n
else x=v.e?t.a.ay:u
w=x==null?C.n:C.dJ
s=s==null?C.aj:C.kG
return B.bW(new A.aD9(v,x,w,t),u,v.c,44,u,r,v.r,22,s,u)}}
A.vK.prototype={
n(d){var x=this,w=null,v=x.d,u=x.e,t=u?C.n:D.AW,s=x.f,r=B.cG(s?C.l:C.jw,1)
if(u)u=C.dJ
else u=s?C.H:C.l
return B.jT(new B.be(new B.at(t,w,r,w,w,w,C.bx),C.X,B.cy(new A.pZ(x.c,u,v*0.45,w),w,w),w),v)}}
A.n1.prototype={
W(){return"EraIcon."+this.b}}
A.pZ.prototype={
n(d){var x,w=this,v=w.c.c
A:{if(v!=null){x=new B.eh(v,w.d,w.e,1.5,0,null)
break A}x=B.jT(D.WF,w.e)
break A}return x}}
A.a5B.prototype={
n(d){var x=this.c?1:0,w=B.P(d,C.B,y.l).w.ax?C.u:C.b4
return B.hN(new A.aDd(this),this.e,C.h7,w,null,null,new B.aR(0,x,y.t),y.i)}}
A.Jb.prototype={
n(d){var x=B.aV(this.c)
return B.mU(x,B.lm(this.d,x))}}
A.L4.prototype={
n(d){var x=this,w=null,v="Todas las eras",u=x.e,t={}
t.a=null
if(u!=null){t.a=u
return B.bW(new A.avs(t),w,v,44,x.d,!1,x.c,24,C.aj,w)}return B.fY(new A.Jb(23,B.bW(new A.avt(),w,v,46,x.d,!1,x.c,23,C.aj,w),w),1.3)}}
A.RP.prototype={
n(d){var x=this,w=x.f?C.kG:C.aj
return B.bW(new A.aUC(x),null,x.c,44,null,x.e,x.r,22,w,null)}}
A.a5A.prototype={
n(d){var x=this,w=null,v=x.c,u=v.a
if(B.b3(u)===C.D||B.b3(u)===C.A)v=x.aFL(d)
else{v=v.l7(x.d)
v=B.fo(new A.Jb(28,new B.Y(D.abE,B.ar(x.ah6(5,23,13,21),C.y,C.f,C.i,0,w),w),w),w,v)}return B.fY(B.aF(C.E,B.a([v],y.p),C.p,C.a6,w),1.3)},
aFL(d){var x=null,w=this.d===D.cq?0:1,v=B.P(d,C.B,y.l).w.ax?C.u:C.jF
return B.hN(new A.aDa(this),x,C.c_,v,x,x,new B.aR(x,w,y.t),y.i)},
ah6(d,e,f,g){var x,w,v,u,t,s=B.a([],y.p)
for(x=D.azp.geH(),x=x.gac(x),w=this.d;x.p();){v={}
u=x.gC()
v.a=null
t=v.a=u.a
s.push(new B.e6(1,C.aY,new A.aqZ(t.c,u.b,t===w,g,d,0,e,f,new A.aDc(v,this),null),null))}return s}}
A.aqZ.prototype={
n(d){var x=this
return B.bW(new A.buZ(x),null,x.c,44,null,x.e,x.z,x.f,C.fN,null)}}
A.CD.prototype={
n(d){var x,w=this,v=null,u=w.d,t=D.a47.A(0.72*u),s=w.c,r=B.aV(s)
u=B.cG(C.lw.A(0.2*u),1)
x=B.P(d,C.B,y.l).w.ax?C.u:C.df
return new B.be(new B.at(t,v,u,r,v,v,C.x),C.X,B.eW(w.f,C.v,v,v,C.Q,new B.at(C.n.A(w.e),v,v,B.aV(s),v,v,C.x),x,v,v,v,v,v,v),v)}}
A.ab1.prototype={
n(d){var x,w,v,u=null,t=this.c,s=t.ghK()
t=t.a
t=B.b3(t)===C.D||B.b3(t)===C.A?12:22
x=this.e?1:0
w=B.P(d,C.B,y.l).w.ax?C.u:C.a4
v=this.d
return B.bg(u,B.bO(B.h6(new B.be(new B.at(u,u,u,u,u,new B.ci(C.a8,C.ab,C.m,B.a([v.A(0.92),v.A(0)],y.W),D.aw7,u),C.x),C.X,u,u),C.Q,w,u,x),!0,u),s.d+t,u,0,0,0,u)}}
A.Ew.prototype={
n(d){var x,w,v=null,u=this.c,t=u.a,s=B.b3(t)===C.D,r=u.gEy(),q=s?t.b-r.b+104:200
t=t.b
x=Math.min(q,t)
w=B.a([C.F.A(0)],y.W)
if(s)w.push(C.F.A(0.88))
w.push(C.F.A(s?1:0.72))
return B.bO(new B.b8(C.ab,v,v,new B.a8(1/0,x,new B.be(new B.at(v,v,v,v,v,new B.ci(C.a8,C.ab,C.m,w,s?B.a([0,168/q,(q-t+r.d)/q],y.n):v,v),C.x),C.X,v,v),v),v),!0,v)}}
A.t7.prototype={
gNe(){var x=this.b.a
return x},
gXi(){var x,w=this,v=w.d
if(v===$){x=B.a([w.b,w.c],y.A)
w.d!==$&&B.af()
v=w.d=new B.cO(x)}return v},
b7y(d){var x,w,v,u,t,s,r,q,p=this.gNe()
if(p==null){x=this.c.x
x===$&&B.b()
return new B.pl(0,x)}w=p.a
v=p.d
u=p.e
t=p.f
if(t>0){s=0.34+d*0.075
r=A.pw(t,s,s+0.4)
x=A.KN(r)
return new B.pl(1-C.aL.aq(r),x)}if(u>0||w.a==="hoy")return new B.pl(1,0)
s=d*0.05
q=A.pw(v,s,s+0.55)
return new B.pl(q*q*0.6,1-A.KN(q))}}
A.zF.prototype={
Y(){return new A.Wv(null,null)},
ie(d,e){return this.e.$2(d,e)}}
A.Wv.prototype={
gRO(){var x,w=this,v=w.d
if(v===$){x=B.cg(C.rh,null,C.a4,null,1,w)
w.d!==$&&B.af()
w.d=x
v=x}return v},
gIL(){var x=this.e
x===$&&B.b()
return new A.t7(x,this.a.d,this.gRO())},
gBJ(){var x,w,v,u,t,s=this.a.d.a
A:{if(s==null){x=null
break A}w=s.a
v=s.b
u=s.e
t=s.f
x=u>0||t>0||w.a==="hoy"?v:w
break A}return x},
ap(){var x,w=this
w.aM()
x=w.gBJ()
w.e=x==null?w.a.c:x
w.f=w.gBJ()!=null
w.r=w.gIL()
w.a.d.a_(w.gRN())},
aR(d){var x,w,v=this
v.aZ(d)
x=d.d
if(v.a.d!==x){w=v.gRN()
x.U(w)
v.a.d.a_(w)
v.r=v.gIL()}if(v.gBJ()==null){x=v.a.c
w=v.e
w===$&&B.b()
w=x.a===w.a
x=w}else x=!0
if(x)return
v.a.toString
x=v.c
x.toString
x=B.P(x,C.B,y.l).w
if(x.ax)return v.abc()
$.c9.tB(new A.bc4(v))},
abc(){var x=this
x.e=x.a.c
x.r=x.gIL()
x.gRO().mc(0)},
aFM(){var x,w=this,v=w.gBJ(),u=v==null
if(u){x=w.e
x===$&&B.b()
x=x.a!==w.a.c.a}else x=!1
if(x)return w.P(w.gabb())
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
w.P(new A.bc3(w,v))},
i(){var x=this
x.a.d.U(x.gRN())
x.gRO().i()
x.axB()},
n(d){var x,w=this.a
w.toString
x=this.r
x===$&&B.b()
return w.ie(d,x)}}
A.w2.prototype={
n(d){return new B.d8(new A.aHZ(this),this.e,this.c.gXi(),null)}}
A.a1j.prototype={
i(){var x=this,w=x.aS$
if(w!=null)w.U(x.gdB())
x.aS$=null
x.al()},
bC(){this.c2()
this.bV()
this.dC()}}
A.Nh.prototype={
Eh(){var x=this.b,w=null
if(x==null)x=w
else{x=x.gdN().ax
if(x==null)x=w
else{x.f=4
x=4}}return x},
HE(){var x,w,v=this,u=null
if($.c9.p3$!==C.hz){x=v.b
if(x==null)x=u
else{x=x.gdN().ax
x=x==null?u:x.gtp()}v.y.sl(x)}else{x=v.y.a
w=v.b
if(w==null)w=u
else{w=w.gdN().ax
w=w==null?u:w.gtp()}if(!J.k(x,w)){x=$.c9
x.ok$.push(new A.aDe(v))
x.yK()}}},
jq(d){var x=this,w=x.b
if((w==null?null:w.gdN().ax)!=null)return x.aac(d)
x.xR()
x.a=d
x.S()
w=x.b
if(w!=null){w.ax=!0
w.j_()}},
fn(d,e){var x=this,w=C.b.t(e,1,3.4),v=new B.e7(C.b.t(d.a,-85,85),C.b.G(d.b+180,360)-180,C.b.t(w,1,24))
w=x.b
if((w==null?null:w.gdN().ax)!=null)return x.aac(v)
w=x.b
w=w==null?null:w.gwH()
if(w!==!0)return x.jq(v)
x.xR()
x.c=new B.alS(x.a,v)
x.d=0
x.w=-3
w=x.b
if(w!=null){w.ax=!0
w.j_()}},
yZ(d){return this.fn(d,1)},
aac(d){var x=this.b.gdN().ax
if(x.y!=null)this.as=d
else x.c=d},
ar7(d){var x=this,w=x.b
return(w==null?null:w.gdN().ax)==null?x.jq(x.a.OM(x.Kl(d))):null},
xR(){var x=this
x.c=null
x.e=C.j
x.w=x.f=0},
Kl(d){var x=this.a.c
return C.b.t(x*d,1,Math.max(3.4,x))/this.a.c},
i(){var x,w=this
w.Q=!0
x=w.y
x.T$=$.ag()
x.L$=0
w.z.i()
w.bz()},
aG4(d,e,f,g,h){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=k.c
if(y.au.b(j)){x=j.a
w=j.b
v=Math.min((k.d+=d)/1.5,1)
u=v*v*(3-2*v)
if(v===1)k.c=null
t=x.a
s=x.b
r=C.b.G(w.b-s+180,360)
q=x.c
k.a=new B.e7(C.b.t(t+(w.a-t)*u,-85,85),C.b.G(s+(r-180)*u+180,360)-180,C.b.t(q+(w.c-q)*u,1,24))
k.S()}else if(!k.e.k(0,C.j)){p=Math.exp(-3.7*d)
k.a=k.a.DH(k.e.a4(0,(1-p)/3.7),g)
k.S()
t=k.e.a4(0,p)
k.e=t
if(t.gbG()<5)k.e=C.j}t=k.f
if(t!==0){o=t*Math.exp(-11*d)
n=k.f
m=Math.abs(o)<0.002?n:n-o
k.f=n-m
t=Math.exp(m)
s=k.r
k.a=k.a.ON(k.Kl(t),s,e,g)
k.S()}if(k.x)return
t=k.w+=d
if(!h||k.c!=null||t<=2.5)return
l=k.a
t=Math.min(d,0.1)
k.a=new B.e7(C.b.t(l.a,-85,85),C.b.G(l.b-t*2.2*24/f+180,360)-180,C.b.t(l.c,1,24))
k.S()}}
A.Ng.prototype={
Y(){var x=null,w=B.a([],y.eu),v=$.ag()
return new A.W3(new A.Ni(w,new B.aZ(D.v8,v,y.cj),C.t,v),B.d1(!0,"EraGlobe",!0,!0,x,x,!1),C.M,B.aL(y.q),x,x)}}
A.W3.prototype={
gdN(){var x,w,v,u=this,t=u.d
if(t===$){x=u.a.c.a
w=u.gB2()
v=$.ag()
u.d!==$&&B.af()
t=u.d=new A.Nk(x,w,D.ks,v)}return t},
gwX(){var x,w=this.e
if(w===$){x=y.q
w=this.e=new A.aD4(this.a.d,B.C(x,y.J),B.C(x,y.gl))}return w},
gwZ(){var x=this.as
return x===$?this.as=this.a.w:x},
gB2(){var x,w=this.gwZ()
A:{if(w!=null){x=w.a
x=new B.th(x,x.k(0,C.an)?0.42:0.47)
break A}x=new B.th(this.a.r,0.455)
break A}return x},
gwH(){return this.a.Q&&!this.ay&&!this.ch},
ap(){var x,w,v,u=this
u.axq()
x=u.jM(u.gaG6())
u.w!==$&&B.aT()
u.w=x
x=u.a
x.c.b=u
x.z.a_(u.gRQ())
u.r.a_(u.gae7())
x=u.gdN()
x.a_(u.gaFO())
w=u.a
x.y=w.x
x.f=w.as?1:0
v=u.gwZ()
if(v!=null){x.r=v.b
x.x=x.w=0}u.f.iX(u.a.y)
u.wY()},
wY(){var x=0,w=B.G(y.H),v,u=this,t,s,r,q,p,o,n
var $async$wY=B.H(function(d,e){if(d===1)return B.D(e,w)
for(;;)switch(x){case 0:u.ch=!1
t=u.a.f
s=u.acP(t,u.gaGY())
r=u.gwX().DS(t)
if(u.a.c.z.a==null)u.JD()
x=3
return B.t(A.W4(u.a.d,"eras"),$async$wY)
case 3:q=e
x=4
return B.t(r,$async$wY)
case 4:p=e
if(u.c==null){x=1
break}o=u.gdN()
if(o.c!=null&&o.as!=null){v=p!=null&&u.a.f.a===t.a?u.qK():u.CF()
x=1
break}if(q==null||p==null){u.CF()
v=s===u.cx?u.a89():null
x=1
break}n=u.cy
if(n!=null)n.az()
u.ch=!1
o.c=B.z1(q.a,q.b,q)
o.iX(p)
o.S()
u.ax=!0
u.j_()
u.aFN()
if(u.a.f.a!==t.a)u.qK()
case 1:return B.E(v,w)}})
return B.F($async$wY,w)},
JD(){var x=0,w=B.G(y.H),v,u=this,t,s
var $async$JD=B.H(function(d,e){if(d===1)return B.D(e,w)
for(;;)switch(x){case 0:x=3
return B.t(A.W4(u.a.d,"eras_sky"),$async$JD)
case 3:s=e
if(u.c==null){x=1
break}t=u.a.c.z
if(t.a==null)t.a=s==null?null:B.z1(s.a,s.b,s)
u.Wb()
case 1:return B.E(v,w)}})
return B.F($async$JD,w)},
acP(d,e){var x=this,w=x.cy
if(w!=null)w.az()
x.cy=B.bG(C.jD,new A.b9z(x,d,e))
return++x.cx},
a89(){var x=this,w=x.cy
if(w!=null)w.az()
x.ch=!0
x.j_()
x.a.ax.$0()},
ac8(){var x=this,w=x.cy
if(w!=null)w.az()
w=x.gdN()
w.ay=null
w=w.ax
if(w!=null)w.e=!0
x.ax=!0
x.j_()
x.CW=!0
w=x.a
w.ay.$1(w.f)},
a7O(d){var x=$.a9
x.ok$.push(new A.b9u(this,d))
x.yK()
return x},
aFN(){return this.a7O(3)},
qK(){var x=0,w=B.G(y.H),v,u=this,t,s,r,q,p,o,n
var $async$qK=B.H(function(d,e){if(d===1)return B.D(e,w)
for(;;)switch(x){case 0:n=u.gdN()
if(!(n.c!=null&&n.as!=null)){v=u.wY()
x=1
break}t=u.a.f
s=u.acP(t,u.gaQh())
u.a6K()
x=3
return B.t(u.gwX().DS(t),$async$qK)
case 3:r=e
if(u.c==null){x=1
break}q=t.a
if(u.a.f.a!==q){v=u.CF()
x=1
break}if(r==null){v=s===u.cx?u.ac8():null
x=1
break}p=u.cy
if(p!=null)p.az()
if(u.gwH()){u.a6K()
o=n.ax
if(o!=null)q=o.b.a===q
else q=!1
if(q){n.ay=r
o.d=!0}}else if(n.as!==r){n.a2w(r,u.a.Q)
u.a7P()}u.CF()
if(!u.a.Q)n.S()
u.ax=!0
u.j_()
if(!u.CW){x=1
break}u.CW=!1
u.a.ay.$1(null)
case 1:return B.E(v,w)}})
return B.F($async$qK,w)},
a6K(){var x,w,v,u,t=this,s=t.a.f,r=t.gdN(),q=r.ax
if(t.gwH())x=!(r.c!=null&&r.as!=null)
else x=!0
if(x)return
x=q==null
if(!x&&q.y==null){x=s.a
if(q.b.a!==x||q.e){r.ay=null
q.b=s
q.d=!1
q.e=x===q.a.a
r=s.dx
q.c=new B.e7(C.b.t(r.a,-85,85),C.b.G(r.b+180,360)-180,C.h.t(1,1,24))}}else if(x&&r.as.a.a!==s.a){w=t.a.c
x=r.as.a
v=w.a
u=w.as
if(u==null){u=w.c
u=u==null?null:u.b}if(u==null){u=s.dx
u=new B.e7(C.b.t(u.a,-85,85),C.b.G(u.b+180,360)-180,C.h.t(1,1,24))}r.mb()
r.ax=new A.b0E(x,s,u,v,D.aQt)
w.as=null
w.xR()
t.a7P()}t.ax=!0
t.j_()},
a7P(){var x=this
if(x.gwZ()==null)return
x.as=null
x.z=x.gdN().b
x.Q=0
x.at=2.2
if(!x.gwH())x.RP()},
CF(){var x=this.gwX(),w=this.gdN(),v=B.aL(y.J),u=w.Q
if(u!=null)v.R(0,u)
u=w.as
if(u!=null)v.R(0,u)
w=w.ay
if(w!=null)v.R(0,w)
return x.bh5(0,v,this.a.f)},
bj(){var x,w=this
w.c3()
x=w.c
x.toString
x=B.P(x,C.B,y.l).w.ax
w.ay=x
if(x)w.RP()
w.ax=!0
w.j_()},
aR(d){var x,w,v=this
v.aZ(d)
x=v.a
w=d.c
if(x.c!==w){v.a7Q(w)
x=v.a
x.c.b=v}w=d.z
if(x.z!==w){x=v.gRQ()
w.U(x)
v.a.z.a_(x)}x=v.a.y
if(x!==d.y)v.f.iX(x)
if(v.a.f.a!==d.f.a)v.qK()
if(v.a.as&&!d.as)v.f.bhm()
x=v.gdN()
w=v.a
x.y=w.x
if(!w.r.k(0,d.r)){v.z=x.b
v.Q=0
if(x.w===1)v.at=0.9}if(v.ay||!w.Q)v.RP()
v.ax=!0
v.j_()},
i(){var x=this,w=x.cy
if(w!=null)w.az()
x.a7Q(x.a.c)
x.a.z.U(x.gRQ())
w=x.w
w===$&&B.b()
w.i()
w=x.r
w.U(x.gae7())
w.i()
x.f.i()
x.gdN().i()
x.gwX().i()
x.axp()},
d1(){this.f.d1()
this.ax=!0
this.j_()},
a7Q(d){if(d.b!==this)return
d.b=null
d.x=!1
d.xR()
d.HE()},
RP(){var x,w,v,u=this,t=u.a,s=t.as?1:0,r=t.Q?u.gdN().ax!=null:u.gdN().ghQ(),q=u.gwZ()==null&&u.gdN().w<1
if(u.Q===1&&!q&&u.gdN().f===s&&!r)return
u.Q=1
t=u.gdN()
t.b=u.gB2()
t.f=s
if(q)t.w=1
if(r){x=u.a.c
w=t.ax
v=w!=null
if(v){x.a=w.c
x.S()}t.mb()
t.a=x.a
if(v)u.abi()
x.HE()}u.Wb()
t.S()},
aha(d){var x,w,v,u,t,s,r=this,q=r.a.c.z,p=r.gdN(),o=p.ax
if(r.y.gai(0))return
x=q.w
if(x<1)q.w=Math.min(x+d/1.25,1)
x=o==null
w=!x
if(w){v=o.gky()
v=v>(o.gb5()===D.aa?0.12:0.4)&&!r.fy}else v=!1
if(v){v=r.fy=!0
u=q.w=0
q.y=o.gb5()!==D.aa?o.b.w===D.jH:v
v=B.a([],y.n)
for(t=o.b.ax,s=t.length;u<t.length;t.length===s||(0,B.p)(t),++u)v.push(0.35+0.65*t[u])
q.x=v}if(!w||o.y==null)r.fy=!1
q.b=p.a
w=p.b
v=r.y
q.c=new B.y_(w.a.aQ(new B.i(0,0,0+v.a,0+v.b)).gan(),p.pZ(v))
q.d=p.c!=null&&p.as!=null&&p.f===0?0.97:0
q.e=p.ga2P()
q.f=p.d
p=x?null:o.Q
q.r=-(p==null?0:p)*3.141592653589793/180
q.S()},
Wb(){return this.aha(0)},
j_(){var x,w,v,u,t=this
if(t.a.Q)if(!t.ch){x=!0
if(!t.ax){w=!0
if(!(t.Q<1)){v=t.gdN()
u=v.f
if(u===(t.a.as?1:0))if(!(v.c!=null&&v.as!=null&&v.ghQ()))if(!(t.gwZ()==null&&v.w<1)){v=t.a
if(!(v.c.z.w<1))if(!(!v.as&&t.f.ghQ())){w=t.a.c
w=w.c!=null||!w.e.k(0,C.j)||w.f!==0}}}if(!w){w=t.gdN()
w=w.c!=null&&w.as!=null&&!t.ay}else w=x}else w=x
x=w}else x=!1
else x=!1
w=t.w
w===$&&B.b()
if(x===(w.a!=null))return
if(x){t.x=null
w.h8()}else w.ce()},
aG8(){this.ax=!0
this.j_()},
aG7(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=m.x
if(l==null)l=d
x=(d.a-l.a)/1e6
m.x=d
m.ax=!1
l=m.Q
if(l<1){m.Q=Math.min(l+x/m.at,1)
l=m.gdN()
w=m.z
if(w===$)w=m.z=m.gB2()
l.b=B.bOY(w,m.gB2(),C.c_.aq(m.Q))}v=m.a.as?1:0
l=m.gdN()
u=l.f
l.f=u+C.b.t(v-u,-x/0.4,x/0.4)
if(m.gwZ()==null&&l.w<1)l.w=Math.min(l.w+x/2.2,1)
t=m.a.c
if(l.ax==null&&!m.y.gai(0)){u=l.b
s=m.y
u=u.a.aQ(new B.i(0,0,0+s.a,0+s.b)).gan()
s=l.pZ(s)
r=l.c!=null&&l.as!=null&&!m.ay
q=l.as
q=q==null?null:q.a.z
t.aG4(x,u,q==null?24:q,s,r)}l.a=t.a
if(l.c!=null&&l.as!=null){if(!m.ay)l.d=l.d+Math.min(x,0.1)
u=l.ax
s=u==null
r=Math.min(x,0.1)
u=s?null:u.b.a
l.atq(r,u!==m.a.f.a)
if(!s){t.a=l.a
t.S()
if(l.ax==null)m.abi()
t.HE()}m.CF()
if(x<=0.034||l.d<3)m.db=Math.max(0,m.db-1)
else if(++m.db>40&&l.e>0.5){l.e=Math.max(l.e*0.75,0.5)
m.db=0}if(!m.a.as&&!m.y.gai(0)){u=l.a
s=l.b
r=m.y
s=s.a.aQ(new B.i(0,0,0+r.a,0+r.b)).gan()
r=l.pZ(r)
q=m.y
p=m.a
o=p.z.a
if(o==null)o=C.iu
p=p.f
n=l.as
n=n==null?null:n.a.a
if(n===p.a){p=l.ax
if(p!=null)p=p.y!=null&&p.gky()>0.45
else p=!0}else p=!1
m.f.beJ(x,u,s,o,r,p,q)}l.S()}m.aha(x)
m.j_()},
abi(){var x,w,v,u,t=this,s=t.a.c
s.w=-1.5
if(t.gdN().as.a.a!==t.a.f.a&&!t.CW)t.qK()
else{x=s.as
if(x instanceof B.e7){w=x.a
v=x.b
u=x.c
s.as=null
s.fn(new B.a2(w,v),u)}}},
aWY(){return this.P(new A.b9A())},
aFP(){var x,w=this,v=w.gdN().as
v=v==null?null:v.a.a
x=w.fx
if(v!=(x==null?null:x.a))w.P(new A.b9v(w))},
HD(d){var x=this.a.c
if(d)x.xR()
if(x.x===d)return
x.x=d
x.w=0
this.P(new A.b9x())},
aFU(d){var x=this.dy
if(x.a===0)this.fr=!1
x.R(0,d.gbF())
this.HD(!0)},
aFW(d){var x=this.dy
x.O(0,d.gbF())
if(x.a===0)this.HD(!1)},
aG1(d){this.HD(!0)
this.dx=1
if(d.c>1)this.fr=!0},
aG3(d){var x,w,v,u,t,s=this,r=s.gdN()
if(r.ax!=null)return
if(d.w>1)s.fr=!0
x=Math.max(d.d,0.01)
w=s.a.c
v=w.a
r.a=v
w.a=v.DH(d.a,r.pZ(s.y))
w.S()
v=s.dx
u=r.b
t=s.y
u=u.a.aQ(new B.i(0,0,0+t.a,0+t.b)).gan()
t=r.pZ(t)
w.a=w.a.ON(w.Kl(x/v),d.c,u,t)
w.S()
s.dx=x
s.ax=!0
s.j_()},
aG_(d){var x,w,v=this
if(d.c>0)return
if(v.dy.a===0)v.HD(!1)
x=v.fr
v.fr=!1
w=d.a.a.eg(0,2)
if(x||!v.gwH()||v.gdN().ax!=null)return
if(w.gbG()<5)return
v.a.c.e=w
v.ax=!0
v.j_()},
aFY(d){var x,w,v,u,t,s,r,q,p=this
A:{x=y.ej.b(d)
if(x){w=Math.exp(-d.gjy().b*0.0015)
break A}if(y.bG.b(d)){w=d.gd3()
break A}w=null
break A}if(w==null||p.gdN().ax!=null)return
v=p.a.c
u=v.f
v.xR()
if(!p.gwH()||!x){x=d.gcs()
t=p.gdN()
s=t.b
r=p.y
s=s.a.aQ(new B.i(0,0,0+r.a,0+r.b)).gan()
r=t.pZ(r)
v.a=v.a.ON(v.Kl(w),x,s,r)
v.S()}else{q=v.a.c
v.f=C.b.t(u+Math.log(w),-Math.log(q),Math.log(Math.max(3.4/q,1)))
v.r=d.gcs()}p.ax=!0
p.j_()},
aFS(d,e){var x,w,v,u,t,s=$.ev.bX$
s===$&&B.b()
x=!0
if(!(e instanceof B.hZ)){s=s.a
w=B.I(s).j("ax<2>")
if(!(new B.ax(s,w).v(0,C.e9)||new B.ax(s,w).v(0,C.ex)))if(!(new B.ax(s,w).v(0,C.eb)||new B.ax(s,w).v(0,C.eA)))s=new B.ax(s,w).v(0,C.ea)||new B.ax(s,w).v(0,C.ez)||this.gdN().ax!=null
else s=x
else s=x}else s=x
if(s)return C.aH
v=this.a.c
u=new A.b9y(v)
A:{t=e.b
if(C.bB.k(0,t)){u.$2(0,9)
break A}if(C.bA.k(0,t)){u.$2(0,-9)
break A}if(C.c8.k(0,t)){u.$2(9,0)
break A}if(C.c7.k(0,t)){u.$2(-9,0)
break A}if(C.po.k(0,t)||C.vn.k(0,t)||C.pq.k(0,t)){v.ar7(1.2)
break A}if(C.pp.k(0,t)||C.pr.k(0,t)){v.ar7(0.8333333333333334)
break A}return C.aH}return C.b3},
n(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l=n.a
l.toString
x=l.f
w=l.as
v=l.y
u=A.zr(d,x)
t=n.fx
if(t==null)t=x
l=B.a([],y.s)
for(s=v.length,r=t.a===x.a,q=0;q<v.length;v.length===s||(0,B.p)(v),++q){p=v[q]
if(r)o=p.c!=null||p.d
else o=!1
if(o)l.push(p.a)}l=C.c.aG(l,", ")
return B.bO(new B.h8(w,new B.ck(w,B.ak(m,m,m,B.d_(!1,m,B.bo(new A.b9C(n,u)),m,m,m,n.r,!0,m,m,m,n.gaFR(),m,m),!0,m,m,m,!1,m,!0,m,m,m,m,m,m,m,m,m,m,m,m,"Globo: "+t.b+". Las flechas lo giran.",m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,l),m),m),w,m)},
aFQ(d,e,f){var x,w,v=this,u=B.A(f).ok.z
u=u==null?null:u.d
x=B.al(f,C.w)
x=x==null?null:x.gah()
if(x==null)x=C.t
w=v.f.b8l(e,u,x,C.b.t(d.a*0.38,120,320))
if(!d.k(0,v.y)){v.y=d
v.Q=1
v.gdN().b=v.gB2()
v.Wb()
u=v.gwX()
u.b=B.b3(d)===C.D||B.b3(d)===C.A?3:4}else if(!w)return
v.ax=!0
v.j_()},
aG5(d,e){var x,w=this,v=null,u=w.a.c.x?F.QY:C.j2,t=w.gaFV(),s=w.gdN(),r=y.p
s=B.a([new B.cB(B.bs(v,v,v,new A.a5C(w.a.e,s,B.P(d,C.bL,y.l).w.b,s),C.M),v)],r)
if(!w.a.as){x=w.f
C.c.E(s,B.a([new B.cB(B.bs(v,v,v,new A.a5F(x,x),C.M),v),new A.a5G(x,v)],r))}if(w.r.giJ()&&B.Fw(d))s.push(B.bO(new B.be(new B.at(v,v,B.cG(e.a.ay,2),v,v,v,C.x),C.X,v,v),!0,v))
return B.eN(B.io(C.bs,B.eM(C.a1,B.aF(C.E,s,C.p,C.am,v),C.av,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,v,w.gaFZ(),w.gaG0(),w.gaG2(),v,v,v,v,v,v,v,new A.b9B(w),v,v,v),t,w.gaFT(),v,v,v,w.gaFX(),t),u,v,v,v,v)}}
A.a19.prototype={
i(){var x=this,w=x.aS$
if(w!=null)w.U(x.gdB())
x.aS$=null
x.al()},
bC(){this.c2()
this.bV()
this.dC()}}
A.a1a.prototype={
ap(){this.aM()
$.cp.cv$.a.R(0,this.gdh())},
i(){$.cp.cv$.a.O(0,this.gdh())
this.axo()}}
A.vL.prototype={
i(){var x,w=this,v=B.a([w.b,w.c,w.d],y.L),u=w.e
if(u!=null)v.push(u)
u=v.length
x=0
for(;x<v.length;v.length===u||(0,B.p)(v),++x)v[x].i()}}
A.aD4.prototype={
DS(d){return this.b8V(d)},
b8V(d){var x=0,w=B.G(y.m),v,u=this,t,s,r,q,p
var $async$DS=B.H(function(e,f){if(e===1)return B.D(f,w)
for(;;)switch(x){case 0:r=u.c
q=d.as
p=r.O(0,q)
if(p!=null){r.q(0,q,p)
v=p
x=1
break}r=u.d
t=r.h(0,q)
if(t==null){t=u.x_(d)
r.q(0,q,t)}x=3
return B.t(t,$async$DS)
case 3:s=f
if(r.h(0,q)===t)u.amg(d)
v=s
x=1
break
case 1:return B.E(v,w)}})
return B.F($async$DS,w)},
amg(d){var x=this.d.O(0,d.as)
return x==null?null:B.aFn(x,y.m)},
x_(d){return this.aPr(d)},
aPr(a6){var x=0,w=B.G(y.m),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
var $async$x_=B.H(function(a7,a8){if(a7===1){t.push(a8)
x=u}for(;;)switch(x){case 0:h=a6.as
g=C.e.ff(""+h,3,"0")
f=y.eT
e=h===0?s.aaw("luces").cP(new A.aD6(),new A.aD7(),f):B.dM(null,f)
d=null
u=4
r=B.a([],y.c7)
for(f=["r","c","t"],p=0;p<3;++p){q=f[p]
J.dR(r,s.aaw(B.z(q)+B.z(g)))}x=7
return B.t(B.ed(r,new A.aD8(),!1,y.I),$async$x_)
case 7:d=a8
u=2
x=6
break
case 4:u=3
a0=t.pop()
x=8
return B.t(e,$async$x_)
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
if(!f)throw B.u(B.aG("Pattern matching error"))
a1=A
a2=a6
a3=k
a4=m
a5=l
x=9
return B.t(e,$async$x_)
case 9:j=new a1.vL(a2,a3,a4,a5,a8)
r=s.c
i=r.h(0,h)
if(s.e||i!=null){j.i()
v=i
x=1
break}r.q(0,h,j)
v=j
x=1
break
case 1:return B.E(v,w)
case 2:return B.D(t.at(-1),w)}})
return B.F($async$x_,w)},
aaw(d){return A.aui(new A.aD5(this,d),y.I)},
bh5(d,e,f){var x,w,v,u,t,s,r,q=this.c
if(q.a<=this.b)return
x=B.a4(new B.cY(q,B.I(q).j("cY<1,2>")),y.bz)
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
for(x=this.c,w=new B.dh(x,x.r,x.e);w.p();)w.d.i()
x.a7(0)}}
A.Nk.prototype={
ghQ(){var x=this,w=!0
if(!(x.at<1||x.ax!=null))if(!x.ga8I()){w=x.z
w=w!==(x.y?1:0)}return w},
ga8I(){return this.x<1&&this.w>0},
ga3U(){var x=this.Q
if(x==null){x=this.as
x.toString}return x},
ga4I(){var x=this.ay
if(x==null){x=this.as
x.toString}return x},
pZ(d){var x=this.b.jX(d,this.a.c),w=this.ax
w=w==null?null:w.gd3()
return x*(w==null?1:w)},
ga2P(){var x,w,v,u,t=this
if(t.w>=1)return D.ks
x=A.aQ1(t.r,D.ks)
w=Math.sqrt(A.Qn(x,x))
v=Math.atan2(w,A.Qn(t.r,D.ks))
if(w<0.001)return D.ks
u=C.c_.aq(t.w)
return A.bQx(t.r,A.a9b(x,v/w),u)},
a2w(d,e){var x,w=this
w.ay=w.ax=null
x=w.as
if(d===x||x==null||!e){w.as=d
w.mb()}else{w.Q=x
w.as=d
w.at=0}},
iX(d){return this.a2w(d,!1)},
mb(){var x,w=this
if(w.ax!=null){x=w.ay
w.as=x==null?w.as:x}w.Q=w.ay=w.ax=null
x=w.at=1
w.z=w.y?x:0},
atq(d,e){var x,w,v=this,u=v.z,t=v.y,s=t?1:0
u+=(s-u)*Math.min(1,d*6)
v.z=u
if(Math.abs(u-(t?1:0))<0.003)v.z=t?1:0
u=v.at
if(u<1){u=Math.min(u+d/0.35,1)
v.at=u
if(u===1){v.Q=null
v.x=1}}x=v.ax
if(x==null){if(v.ga8I())v.x=Math.min(v.x+d/1.2,1)
return}if(e&&x.y!=null)x.f=Math.max(x.f,3)
u=x.y==null
w=x.dg(d)
v.a=x.x
t=x.y!=null
if(t&&u){v.Q=v.as
v.as=v.ay
v.ay=null}if(!w)return
if(t)v.x=1
v.Q=v.ay=v.ax=null},
i(){var x=this.c
if(x!=null)x.i()
this.bz()}}
A.a5C.prototype={
a1(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this
if(e.gai(0))return
x=k.c
if(x.c!=null&&x.as!=null)k.aG9(d,e)
if(x.c!=null&&x.as!=null&&x.ax==null&&k.b.length!==0){w=x.b.a.aQ(new B.i(0,0,0+e.a,0+e.b)).gan()
v=x.pZ(e)
$.n()
u=B.o()
u.r=C.i7.gl()
for(t=k.b,s=t.length,r=w.a,q=w.b,p=d.a,o=0;o<t.length;t.length===s||(0,B.p)(t),++o){n=t[o]
m=x.a.fJ(n)
if(m.c>0){l=u.Z()
p.drawCircle(r+m.a*v,q+-m.b*v,2.4,l)
l.delete()}}}x=x.f
if(x>0){$.n()
t=B.o()
t.r=B.rT(0,0,0,0.55*x).gl()
d.b8(new B.i(0,0,0+e.a,0+e.b),t)}},
aG9(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this.c,j=k.c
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
p=new B.i(0,0,0+t.a,0+t.b).bw(u)
u=0+e.a
t=0+e.b
o=B.cN(k.b.a.aQ(new B.i(0,0,u,t)).gan().a4(0,s),k.pZ(e)*s*1.42).bw(1).eA(p)
n=new B.i(Math.floor(o.a),Math.floor(o.b),Math.ceil(o.c),Math.ceil(o.d))
if(n.gai(0))return
this.aH3(j,e,s,w)
k=d.a
J.aj(k.save())
k.clipRect(B.bb(new B.i(0,0,u,t)),$.dj()[1],!0)
d.a0(1/x)
if(q)B.Dy(d,n,j)
else{m=x/s
l=B.aHJ(B.ql(m,m,1).a,C.eu)
x=$.n()
u=B.o()
u.sks(r===0?l:x.L4(B.qb(r,r,null),l))
d.dz(n,u)
B.Dy(d,n,j)
k.restore()}k.restore()},
aH3(d,e,f,g){var x,w,v,u,t,s=this.c,r=s.ga3U(),q=s.ga4I()
for(s=B.bd(this.bd_(e,f,g),0,y.i),x=J.a3(s.a),s=s.b,w=new B.b4(x,s),v=d.d;w.p();){u=w.c
u=u>=0?new B.j(s+u,x.gC()):B.V(B.ay())
t=v.toTypedArray()
t.$flags&2&&B.X(t)
t[u.a]=u.b}s=q.d
x=r.e
if(x==null)x=q.e
if(x==null)x=s
x=B.bd(B.a([r.b,r.c,r.d,q.b,q.c,s,x],y.L),0,y.I)
s=J.a3(x.a)
x=x.b
w=new B.b4(s,x)
while(w.p()){v=w.c
v=v>=0?new B.j(x+v,s.gC()):B.V(B.ay())
d.Gh(v.a,v.b,C.eu)}},
bd_(a6,a7,a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5={}
a5.a=a5.b=null
x=this.c
w=a5.b=x.a
v=x.b
a5.a=x.ax
u=x.ga2P()
t=x.ga3U()
s=x.ga4I()
r=v.a.aQ(new B.i(0,0,0+a6.a,0+a6.b)).gan()
q=x.pZ(a6)
p=w.a*3.141592653589793/180
o=w.b*3.141592653589793/180
n=new A.aDi(this)
m=new A.aDf(a5,s,t)
l=x.w
k=1-C.e2.aq(l)
l=C.e2.aq(Math.min(l*3.6,1))
j=new A.aDg(a5)
i=new A.aDh(this)
h=y.n
g=B.a([r.a*a7,r.b*a7,q*a7,q*a8,Math.sin(p),Math.cos(p),Math.sin(o),Math.cos(o)],h)
C.c.E(g,B.a([u.a,u.b,u.c],h))
for(f=0;f<3;++f){e=D.apW[f]
g.push(e+(D.atV[f]-e)*k)}g.push(C.b.G(x.d,1000))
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
if(l==null)C.c.E(g,$.bZ_())
else{a0=l.gb5()===D.aa
a1=a0?0:Math.abs(l.Q)*3.141592653589793/180/55
a2=x.e<0.75?3:7
e=a0?2:1
if(a0)d=l.glU()
else{d=l.r
d=A.iE(A.dp(d,0,l.gb5()===D.aa?0.6:0.45))
a3=l.r
d=0.5*d*A.dp(a3,0,l.gb5()===D.aa?0.6:0.45)*(1-A.iE(A.dp(l.gky(),0,0.62)))}e=B.a4(B.a([e,d],h),y.i)
d=l.gtp().gtv()
C.c.E(e,B.a([d,A.iE(l.gb5()===D.aa?A.dp(l.glU(),0.1,0.95):A.dp(l.glU(),0.2,0.8))],h))
C.c.E(e,l.gb7l())
C.c.E(e,B.a([a1,C.b.t(Math.ceil(a1/0.012),1,a2)],h))
C.c.E(e,l.b.w===D.jH?D.avf:D.aso)
C.c.E(e,l.gbaQ())
C.c.E(e,l.gb5()===D.aa?B.a([-0.3+1.75*A.iE(A.dp(l.glU(),0,0.8)),A.Dd(l.glU(),0.05,0.25,0.8,1)],h):D.anS)
a4=l.at
C.c.E(e,(a4===$?l.at=A.c6c(l.a.as*31+l.b.as):a4).bbC(l))
C.c.E(g,e)}return g},
b_(d){return d.b!==this.b||d.c!==this.c||d.d!==this.d}}
A.Nj.prototype={
n(d){var x=this.c
return new A.zF(x.d,x.b.y,this.gaGa(),null)},
aGb(a9,b0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8={}
a8.a=a8.b=a8.c=a8.d=null
x=a6.d
w=a8.d=x.gEy()
v=x.a
u=B.b3(v)===C.D||B.b3(v)===C.A
a8.c=u
t=a8.b=B.b3(v)===C.D
s=B.b3(v)===C.A
a8.a=s
r=x.gd3()
q=x.ghK()
p=x.gmk().a
v=w.c
o=w.a
n=v-o
m=w.d
l=Math.max(n,x.bbK(m-44)-o)
k=t&&m-w.b>=168&&x.c===1&&n>=330
if(!k)j=u||a6.aUQ(a9)>l
else j=!1
i=w.b
h=m-i
g=h*0.72
f=u?n:C.b.t(x.a_5(m-g,10)-o,n,360)
m=u?14:C.b.t(16*r,15,18)
e=u?23:C.b.t(29*r,21,32)
if(s)d=15
else d=t?17:19
a0=u?16:C.b.t(18*r,16,20)
a1=2*p.a-v
a8.e=a8.f=null
a2=a6.aC5(b0,j)
a8.f=a2.b
a8.e=a2.a
v=new A.aDA(a8)
m=B.bo(new A.aDz(a8,a6,b0,new B.amX([a0,e,d,m]),g,f,k,j))
e=u?n:l
d=t?D.aar:C.an
a0=k?6:12
a3=y.p
m=B.a([B.b1(new B.a8(f,a7,m,a7),1)],a3)
if(k){a4=B.a([],a3)
a5=a8.f
if(a5!=null)a4.push(a5)
a4.push(a8.e)
m.push(B.cy(B.dG(C.P,B.ar(a4,C.r,C.f,C.I,10,a7),C.aJ),a7,a7))}if(!a8.c)m.push(v.$1(l))
o=B.a([B.bg(a7,new B.Y(d,B.S(m,C.q,a7,C.f,C.i,a0,C.k),a7),h,a7,o,a7,i,e)],a3)
if(a8.a){a8=Math.max(0,q.c-a1)
v=v.$1(l)
o.push(B.bg(a7,B.S(B.a([v,A.bJC(a6.c.ga10()?A.bV1(a6.f,!1,C.pa):C.a9,!1,a7)],a3),C.q,a7,C.f,C.i,0,C.k),a7,a7,a1,a7,p.b-22,a8))}o.push(new A.Nl(a6.c.b,x,a7))
return B.aF(C.E,o,C.p,C.a6,a7)},
aUQ(d){var x,w,v,u,t=d.ag(y.D)
if(t==null)t=C.de
x=t.w.bn(d.ag(y.w).f.a1L(14,C.bi))
t=B.al(d,C.w)
w=t==null?null:t.gah()
t=new A.aDD(x,w==null?C.t:w)
v=B.a(["Busca tu ciudad"],y.s)
C.c.E(v,this.c.a.gakh())
u=new B.aq(v,t,y.dh).bx(0,C.ba)
return t.$1("Ver el calor")+u+136+8},
aC5(d,e){var x,w,v=this,u=null,t="Ver el calor",s=new A.aDB(v,d)
if(!d.a.gz0())x=u
else{x=v.c
w=x.gbgR()
x=x.y
x=s.$2(2,e?new A.RP(t,D.BT,x,!0,w,u):new A.vJ(t,D.BT,!1,x,w,u))}w=v.c
return new B.alG(s.$2(3,new A.a3O(w.w,w.a.gakh(),v.d.b,new A.aDC(v),e,u)),x)}}
A.a0L.prototype={
Y(){return new A.a0M()}}
A.a0M.prototype={
d1(){return this.d=null},
aj3(d){return d.P5(this.a.r.a[3],1.3,C.bi).fa(C.l,this.a.w)},
aGc(d,e,f){var x,w,v,u,t,s,r,q,p=this,o={}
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
o.d=t.gz0()
s=p.c.ag(y.D)
r=new A.bx7(o,p,new A.bx6((s==null?C.de:s).w,e),d,f)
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
p=w.ga10()
o=v.a
n=b0.ag(y.w).f
m=B.al(b0,C.w)
l=m==null?a8:m.gah()
if(l==null)l=C.t
k=A.cfh(o,x.e===C.W)
m=a7.a
j=s==null
i=new B.Z6([o,k,n.b,x.x,m.y,l,m.r,j])
if(!i.k(0,a7.d)){a7.d=i
a7.aGc(n,l,k)}m=new A.bx8(a9)
h=o.a==="hoy"?"Aqu\xed y ahora":"Hace "+A.KR(o.y)
h=m.$1(new A.fN(h,a7.aj3(n),!0,!1,a8))
g=r==null
if(!g)f=new A.n7(a9.b,r,D.RU)
else if(q!=null){e=A.cff(q,a7.a.c.a.aki(q,o),o)
d=a7.a
a0=d.at||C.e.cl(e,q)?e:q+": "+e[0].toLowerCase()+C.e.c1(e,1)
f=B.ak(a8,a8,a8,m.$1(new A.fN(a0,n.Ac(d.r.a[0],1.32).fa(C.l,a7.a.w),!0,!1,a8)),!0,a8,a8,a8,!1,a8,!1,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,D.b4g,a8,a8,!0,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8)}else{d=a7.e
d===$&&B.b()
f=m.$2$key(new A.fN(o.e,n.a2a(d,1.2,C.Y).fa(C.l,a7.a.w),!0,!1,a8),D.b4A)}d=u?C.r:C.q
a0=j?6:0
a1=y.p
a2=B.a([],a1)
if(t!=null)a2.push(t)
a3=u?C.P:C.U
a2.push(B.b1(new B.b8(a3,a8,a8,new A.w2(v,0,h,a8),a8),1))
if(!j)a2.push(s)
j=B.a([new B.Y(new B.O(0,0,0,a0),B.ar(a2,C.r,C.f,C.i,8,a8),a8),new A.w2(v,1,A.bJC(f,u,a8),a8)],a1)
a4=o.db
if(a4!=null){h=g
a5=a4}else{a5=a8
h=!1}if(h)j.push(new A.w2(v,2,new B.Y(C.jG,m.$1(new A.fN(a5,n.A7(14,1.35).fa(C.l,a7.a.w),!0,!1,a8)),a8),a8))
if(a7.a.ax&&p)a9=A.bV1(a9.b,a9.a,x.w)
else a9=k.length===0||!g||q!=null?C.a9:new B.Y(C.jG,m.$1(new A.fN(k,n.A7(14,1.35).fa(C.l,a7.a.w).aP(C.cn),!1,!1,a8)),new B.au(k,y.O))
j.push(new A.w2(v,2,A.bJC(a9,u,new B.au(o,y.dO)),a8))
a6=B.S(j,d,a8,C.f,C.I,0,C.k)
a9=u?C.aA:C.ae
x=a7.f
x===$&&B.b()
return B.MH(new B.a8(x,a8,a6,a8),a8,a9)}}
A.agd.prototype={
n(d){var x,w=null,v=d.ag(y.w).f.P4(13,C.l,1.3).ep(this.c),u=B.aV(4),t=y.p,s=B.a([],t)
for(x=0;x<3;++x)s.push(new B.ch(1,C.ap,new A.fN(D.aoo[x],v,!1,!1,w),w))
return new B.ck(!0,new B.bu(C.yi,B.S(B.a([new B.a8(1/0,8,new B.be(new B.at(w,w,w,u,w,D.anE,C.x),C.X,w,w),w),B.ar(s,C.r,C.iB,C.i,0,w)],t),C.r,w,C.f,C.I,4,C.k),w),w)}}
A.atJ.prototype={
ap(){this.aM()
$.cp.cv$.a.R(0,this.gdh())},
i(){$.cp.cv$.a.O(0,this.gdh())
this.al()}}
A.q0.prototype={}
A.pj.prototype={}
A.Ni.prototype={
ghQ(){return C.c.bg(this.a,new A.aDn())},
b8l(d,e,f,g){var x=this
if(d.k(0,x.c)&&e==x.d&&f.k(0,x.e)&&g===x.f)return!1
x.c=d
x.d=e
x.e=f
x.f=g
x.d1()
return!0},
d1(){var x,w,v,u,t
for(x=this.a,w=x.length,v=0;v<x.length;x.length===w||(0,B.p)(x),++v){u=x[v]
t=u.b
if(t!=null)t.i()
u.b=null}},
iX(d){var x,w,v,u,t,s,r=this.a,q=B.a4(r,y.M)
C.c.a7(r)
for(x=d.length,w=0;w<d.length;d.length===x||(0,B.p)(d),++w){v=d[w]
u=C.c.hP(q,new A.aDw(v))
t=u<0?new A.pj(v,C.j,C.at):C.c.nm(q,u)
t.a=v
t.z=!1
r.push(t)}for(x=q.length,w=0;w<q.length;q.length===x||(0,B.p)(q),++w){s=q[w]
if(s.f>0){s.z=!0
r.push(s)}else{t=s.b
if(t!=null)t.i()}}},
bhm(){var x,w,v,u
for(x=this.a,w=x.length,v=0;v<w;++v){u=x[v]
u.f=u.r=0
u.w=u.x=!1}},
beJ(a8,a9,b0,b1,b2,b3,b4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=this,a6=y.M,a7=B.C(a6,y.i)
for(x=a5.a,w=x.length,v=b0.a,u=b0.b,t=0;t<x.length;x.length===w||(0,B.p)(x),++t){s=x[t]
r=a9.fJ(s.a.b)
q=r.c
a7.q(0,s,q)
s.c=new B.c(v+r.a*b2,u+-r.b*b2)
s.e=C.b.t((q-0.3)*5,0,1)}p=new A.aDt(b1)
o=new A.aDr(b3,a7)
w=B.ah(x).j("ao<1>")
n=B.a4(new B.ao(x,new A.aDo(),w),w.j("T.E"))
C.c.cn(n,new A.aDp(a7))
w=y.f3
m=B.C(a6,w)
for(a6=n.length,t=0;t<n.length;n.length===a6||(0,B.p)(n),++t){s=n[t]
l=B.cN(s.c,8)
v=o.$1(s)&&p.$2(l,C.iu)
s.w=v
if(v)m.q(0,s,l)}a6=y.x
k=B.a([],a6)
for(v=n.length,u=m.$ti,j=u.j("wj<1,2>"),t=0;t<n.length;n.length===v||(0,B.p)(n),++t){s=n[t]
i=B.a([],a6)
for(h=new B.wj(m,m.r,m.e,j);h.p();){g=h.d
f=g.a
e=g.b
if(f!==s)i.push(D.aac.aQ(e))}d=B.bHi(k,i,w)
i=a5.RR(s).b
a0=i.c
a1=Math.max(22,i.a.c.gb2())
i=new A.aDu(s,a0,s.c.b-a1/2,a1)
h=new A.aDs(i,b4,p,d)
if(s.r===0)s.y=!1
g=s.w&&h.$1(s.y)
s.x=g
if(s.w&&!g&&h.$1(!s.y)){s.y=!s.y
s.x=!0}i=i.$1(s.y)
s.d=i
if(s.x)k.push(i)}C.c.E(k,new B.ax(m,u.j("ax<2>")))
for(a6=x.length,w=b4.a-6,t=0;v=x.length,t<v;x.length===a6||(0,B.p)(x),++t){s=x[t]
if(s.a.c==null)continue
a2=a5.RR(s)
v=s.c
u=a2.b
j=u.c
a3=s.d=B.d5(new B.c(v.a,v.b-4),Math.max(22,u.a.c.gb2()),j)
v=o.$1(s)&&a3.a>=6&&a3.c<=w&&p.$2(a3,k)
s.x=s.w=v
if(v)k.push(a3)}a4=new A.aDv(a8/0.25)
for(t=0;t<x.length;x.length===v||(0,B.p)(x),++t){s=x[t]
s.f=a4.$2(s.f,s.w)
s.r=a4.$2(s.r,s.x)}C.c.e_(x,new A.aDq())
a6=B.a([],y.u)
for(w=x.length,t=0;t<x.length;x.length===w||(0,B.p)(x),++t){s=x[t]
if(s.w&&s.a.e!=null)a6.push(s.a)}x=a5.b
if(!B.de(a6,x.a))x.sl(a6)
a5.S()},
RR(d){var x=d.b
return x==null?d.b=new A.aDm(this,d).$0():x},
aGe(d){var x,w,v,u,t,s,r,q,p
for(x=this.a,w=x.length,v=d.a,u=d.b,t=u.a,u=u.b,s=0;s<w;++s){r=x[s]
q=r.a
if(q.a===v){q=q.b
q=!(t===q.a&&u===q.b)}else q=!0
if(q)continue
p=B.d5(r.c,44,44)
return r.x?p.hc(r.d):p}return null},
aGd(d){var x,w,v,u,t,s,r=this
for(x=r.a,w=x.length,v=0;u=x.length,v<u;x.length===w||(0,B.p)(x),++v){t=x[v]
if(t.a.c==null||t.r===0)continue
A.bH8(d,t.d,t.r*t.e,new A.aDj(r,d,t))}for(v=0;v<x.length;x.length===u||(0,B.p)(x),++v){t=x[v]
w=t.a
if(w.c!=null||t.f===0)continue
s=t.c
A.bH8(d,B.cN(s,w.d?28:9),t.f*t.e,new A.aDk(r,d,t))
w=t.r
if(w===0)continue
A.bH8(d,t.d,w*t.e,new A.aDl(r,d,t))}},
a7R(d,e){var x,w,v,u=this.RR(e),t=e.a.c
if(t!=null){x=this.c.a.as===690||t===D.uI
t=e.d.gan()
w=u.b
v=w.c
v=B.eU(B.d5(t,w.a.c.gb2()+3,v+12),C.hx)
$.n()
w=B.o()
w.r=(x?D.a77:D.XM).gl()
d.co(v,w)}t=e.d
u.a1(d,new B.c(t.a,t.gan().b-u.b.a.c.gb2()/2))},
i(){this.d1()
var x=this.b
x.T$=$.ag()
x.L$=0
this.bz()}}
A.a5F.prototype={
a1(d,e){return this.b.aGd(d)},
b_(d){return d.b!==this.b}}
A.a5G.prototype={
n(d){return new B.fM(this.c.b,new A.aDF(this),null,null,y.cG)}}
A.bkS.prototype={
a_V(d){var x,w,v,u,t,s,r,q,p,o,n=this
for(x=J.a3(n.e),w=y.cq,v=n.d;x.p();){u=x.gC()
t=v.aGe(u)
if(t==null)t=C.at
s=t.a
r=t.c-s
q=t.b
p=t.d-q
o=n.b.h(0,u)
o.cq(new B.a6(r,r,p,p),!0)
if(o.fy==null)B.V(B.aG("RenderBox was not laid out: "+B.U(o).m(0)+"#"+B.bH(o)))
u=n.b.h(0,u).b
u.toString
w.a(u).a=new B.c(s,q)}},
hk(d){return d.d!==this.d||d.e!==this.e}}
A.ok.prototype={
W(){return"EraView."+this.b}}
A.oj.prototype={
Og(d,e){var x,w,v=null,u=this.a.x
A:{if(D.BW===u){x=D.aIE
break A}if(D.BX===u){x=D.aMR
break A}if(D.ue===u){x=D.aHo
break A}x=D.aGk
break A}w=B.i6(v,v,C.l,v,v,v,v,v,v,v,v,d,v,v,x.a,v,e,!0,v,x.b*d,v,v,v,v,v,v)
if(!this.b)return w
switch(u.a){case 0:x=B.bEn().$1$textStyle(w)
break
case 1:x=A.chW().$1$textStyle(w)
break
case 2:x=A.ci_().$1$textStyle(w)
break
case 3:x=A.chX().$1$textStyle(w)
break
case 4:x=A.chZ().$1$textStyle(w)
break
case 5:x=A.chY().$1$textStyle(w)
break
default:x=v}return x},
FB(d){return this.Og(d,1)},
ws(d,e,f,g,h){var x=null,w=B.i6(x,x,e,x,x,x,x,x,x,x,C.du,d,g?C.c5:x,x,h,x,f,!0,x,x,x,x,x,x,x,x)
return this.b?B.bEn().$1$textStyle(w):w},
Ac(d,e){return this.ws(d,C.n,e,!1,C.d3)},
a29(d){return this.ws(d,C.n,1.15,!1,C.d3)},
Pd(d,e){return this.ws(d,C.n,1.15,!1,e)},
a2a(d,e,f){return this.ws(d,C.n,e,!1,f)},
asw(d,e,f,g){return this.ws(d,e,f,!1,g)},
oK(d,e,f,g){var x=null,w=B.i6(x,x,e,x,x,x,x,x,x,x,C.du,d,x,x,g,x,f,!0,x,x,x,x,x,x,x,x)
return this.b?B.aux().$1$textStyle(w):w},
oJ(d,e,f){return this.oK(d,e,1.45,f)},
A6(d){return this.oK(d,C.n,1.45,C.Y)},
qj(d,e){return this.oK(d,e,1.45,C.Y)},
A7(d,e){return this.oK(d,C.n,e,C.Y)},
P5(d,e,f){return this.oK(d,C.n,e,f)},
P4(d,e,f){return this.oK(d,e,f,C.Y)},
a1L(d,e){return this.oK(d,C.n,1.45,e)},
k(d,e){if(e==null)return!1
return e instanceof A.oj&&e.a===this.a&&e.b===this.b},
gN(d){return B.ai(this.a,this.b,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a)}}
A.EW.prototype={
cZ(d){return!d.f.k(0,this.f)}}
A.EY.prototype={
gd8(){var x,w=B.b3(this.a)
A:{if(C.dV===w){x=28
break A}if(C.qc===w){x=20
break A}x=16
break A}return x},
gd3(){var x=this.a,w=this.b.aQ(new B.i(0,0,0+x.a,0+x.b)),v=w.c-w.a,u=w.d-w.b
return B.b3(x)===C.D||B.b3(x)===C.A?C.b.t(Math.min(v/390,u/698),0.72,1.35):C.b.t(Math.min(v/1440,u/816),0.5,1.25)},
ghK(){var x=this,w=x.b,v=x.a,u=0+v.a,t=0+v.b,s=w.aQ(new B.i(0,0,u,t)).a+x.gd8(),r=w.aQ(new B.i(0,0,u,t)).b
t=w.aQ(new B.i(0,0,u,t))
t=Math.max(0,t.c-t.a-2*x.gd8())
w=B.b3(v)===C.D||B.b3(v)===C.A?0:46
return new B.i(s,r,s+t,r+w)},
gajL(){return 72+140*this.c+24},
gfQ(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=k.a
if(B.b3(j)===C.D){x=k.gXn()
w=k.b
v=0+j.a
j=0+j.b
u=w.aQ(new B.i(0,0,v,j))
t=x.b
s=t.b
return new B.i(t.c+10,s-Math.min(C.b.t(u.c-u.a-420,0,180)/10,C.b.t(s-w.aQ(new B.i(0,0,v,j)).b-4,0,18)),x.a.a-10,t.d)}r=k.ga7S()
q=r.a
p=r.b
o=r.c
n=k.gmk()
if(B.b3(j)===C.A)return new B.i(k.ghK().a,q,n.a.a-n.b-32,q+p)
m=k.gXn().b
if(B.b3(j)===C.D||B.b3(j)===C.A||m.b>=q+p)l=o
else{w=k.b
v=0+j.a
u=0+j.b
t=w.aQ(new B.i(0,0,v,u))
l=Math.min(o,t.c-t.a-2*(m.c-w.aQ(new B.i(0,0,v,u)).a+8))}j=k.b.aQ(new B.i(0,0,0+j.a,0+j.b)).gan().a-l/2
return new B.i(j,q,j+l,q+p)},
ga7S(){var x,w,v,u,t,s,r,q,p,o=this,n=o.a
if(B.b3(n)===C.D||B.b3(n)===C.A){x=B.b3(n)===C.A?D.aHW:D.aGm
w=o.b
v=0+n.a
n=0+n.b
u=w.aQ(new B.i(0,0,v,n))
t=o.gd3()
s=o.gd3()
n=w.aQ(new B.i(0,0,v,n))
return new B.Ju(u.b+x.a*t,x.b*s,n.c-n.a-28)}w=o.b
v=0+n.a
n=0+n.b
u=w.aQ(new B.i(0,0,v,n))
if(u.c-u.a>=1120){u=w.aQ(new B.i(0,0,v,n))
r=u.d-u.b>=660}else r=!1
u=w.aQ(new B.i(0,0,v,n))
t=r?0.123:0.104
q=C.b.t((u.d-u.b)*t,44,136)
t=o.ghK()
u=o.ghK()
p=u.c-u.a-2*o.gajL()
if(p<380){n=o.ghK()
return new B.Ju(t.d+4,q,n.c-n.a)}n=w.aQ(new B.i(0,0,v,n))
w=r?-14:10
return new B.Ju(n.b+w*o.gd3(),q,p)},
gmk(){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.a,j=l.b.aQ(new B.i(0,0,0+k.a,0+k.b)),i=j.c-j.a,h=j.gan().a
if(B.b3(k)===C.A){k=j.b+4
x=Math.max(0,l.l7(D.cq).b-8-k)/2
return new B.y_(new B.c(h,k+x),Math.min(x,i*0.145))}w=l.ga7S()
v=w.a+w.b+24*l.gd3()
if(B.b3(k)===C.D){u=l.gfQ().d+18
k=(l.gEy().b-14-u)/2
return new B.y_(new B.c(h,u+k),Math.min(i*0.46,Math.max(40,k)))}t=Math.min((l.l7(D.cq).b-24*l.gd3()-v)/2,i*0.3)
s=l.gTr()
r=new B.c(l.ghK().a+s.a+16,l.gBH()-s.b)
q=r.a3(0,new B.c(h,v))
p=q.a
o=q.b
n=o>0?Math.min(t,(p*p+o*o)/(2*o)):t
m=new B.c(h,v+n)
return new B.y_(m,Math.min(n,r.a3(0,m).gbG()))},
gTr(){var x=this,w=C.b.t(280*x.gd3(),230,300),v=x.gd3(),u=x.a
u=x.b.aQ(new B.i(0,0,0+u.a,0+u.b))
u=u.d-u.b<540?164:202
return new B.y(w,C.b.t(270*v,u,320)*x.c)},
a1B(d){var x,w,v,u,t,s,r,q,p,o,n=this
if(d===D.e3){x=n.a
w=n.b
v=0+x.a
u=0+x.b
if(B.b3(x)===C.D)t=new B.i(w.aQ(new B.i(0,0,v,u)).a,w.aQ(new B.i(0,0,v,u)).b,w.aQ(new B.i(0,0,v,u)).c,n.gnE().b+14)
else{s=n.gnE()
r=n.ghK()
q=w.aQ(new B.i(0,0,v,u))
x=B.b3(x)===C.A?n.l7(D.e3).b:w.aQ(new B.i(0,0,v,u)).d
t=new B.i(s.c,r.d,q.c,x)}p=new B.y_(t.gan(),C.c.bx(B.a([n.gmk().b,Math.max(0,(t.c-t.a)/2-16),Math.max(0,(t.d-t.b)/2-8)],y.n),C.d_))}else p=n.gmk()
o=B.cN(p.a,p.b/0.91)
x=n.a
return new B.O(o.a,o.b,x.a-o.c,x.b-o.d)},
l7(d){var x,w,v,u,t,s,r=this,q=r.a,p=r.b.aQ(new B.i(0,0,0+q.a,0+q.b)),o=p.a,n=p.c,m=p.d,l=n-o,k=p.gan().a
if(B.b3(q)===C.D||B.b3(q)===C.A){x=d===D.cq
if(B.b3(q)===C.D){w=x?new B.aa(Math.min(l-2*r.gd8(),480),68,m-10):new B.aa(Math.min(l-16,500),64,m-6)
v=w.c
q=w.a/2
return new B.i(k-q,v-w.b,k+q,v)}u=n-r.gd8()
if(x)return new B.i(o+r.gd8(),m-62,u,m-14)
return new B.i(Math.max(r.gnE().c+10,u-440),m-66,u,m-10)}q=r.c
t=B.bKu(k,326,o+r.gd8(),n-r.gd8()-(122+182*q)-12)
q=14*q
s=m-20-58-q
return new B.i(t,s,t+326,s+(58+q))},
ga4Q(){var x,w=this,v=w.b,u=w.a,t=0+u.a
u=0+u.b
x=v.aQ(new B.i(0,0,t,u))
u=v.aQ(new B.i(0,0,t,u))
return x.d-x.b<u.c-u.a&&w.l7(D.cq).a-24-w.ghK().a>=w.gTr().a},
gBH(){var x=this.l7(D.cq),w=x.b,v=x.d,u=this.a
if(B.b3(u)===C.D||B.b3(u)===C.A)u=w-12
else u=this.ga4Q()?v:w-16
return u},
gEy(){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.a
if(B.b3(m)===C.D){x=n.b
w=0+m.a
m=0+m.b
v=x.aQ(new B.i(0,0,w,m))
u=n.gBH()
t=x.aQ(new B.i(0,0,w,m))
return new B.i(v.a+24,u-C.b.t((t.d-t.b)*0.22,152,192)*n.c,x.aQ(new B.i(0,0,w,m)).c-24,n.gBH())}if(B.b3(m)===C.A){s=n.gfQ()
return new B.i(s.a,s.d+10,s.c,n.gBH())}r=n.gmk()
q=n.ghK().a
p=n.gBH()
o=p-n.gTr().b
return new B.i(q,o,Math.min(q+360,n.a_5(C.b.t(r.a.b,o,p),16)),p)},
a_5(d,e){var x,w=this,v=w.gmk(),u=v.a,t=v.b,s=Math.abs(d-u.b),r=w.a
if(!(B.b3(r)===C.D||B.b3(r)===C.A)&&w.ga4Q())r=w.l7(D.cq).a-24
else{x=w.b.aQ(new B.i(0,0,0+r.a,0+r.b))
r=B.b3(r)===C.D?24:w.gd8()
r=x.c-r}x=s>=t?1/0:u.a-Math.sqrt(t*t-s*s)-e
return Math.min(r,x)},
bbK(d){return this.a_5(d,24)},
gXn(){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=m.a,k=m.b.aQ(new B.i(0,0,0+l.a,0+l.b)),j=k.a,i=k.b,h=k.c,g=k.d-i
if(B.b3(l)===C.D){x=i+C.b.t(g*0.028,8,24)
l=m.ghK().a
w=x+44
v=m.ghK().c-44
return new B.CM(new B.i(v,x,v+44,w),new B.i(l,x,l+44,w))}if(B.b3(l)===C.D||B.b3(l)===C.A){w={}
w.a=null
u=m.gmk()
t=u.a
w.a=t
s=u.b
if(B.b3(l)===C.A){l=t.a
r=new B.j(l-s,l+s)}else r=new B.j(j+34,h-34)
l=new A.aDx(w)
w=l.$1(r.a)
return new B.CM(l.$1(r.b),w)}q=Math.max(120,200*m.gd3())
p=330*m.gd3()
o=Math.min(Math.min(i+g*0.42,m.gmk().a.b)+p/2,m.gEy().b)
n=Math.max(o-p,m.ghK().d+4)
return new B.CM(new B.i(h-q,n,h,o),new B.i(j,n,j+q,o))},
gnE(){var x,w=this,v=w.a,u=w.b.aQ(new B.i(0,0,0+v.a,0+v.b)),t=u.a,s=u.b,r=u.c,q=u.d,p=r-t
if(B.b3(v)===C.A)return new B.i(t,s,Math.min(t+p*0.54,r-w.gd8()-188-8-10),q)
x=w.l7(D.e3).b-8
return B.b3(v)===C.D?new B.i(t,s+(q-s)*0.36,r,x):new B.i(t,s,t+Math.min(560,p*0.48),x)},
ga2N(){var x,w=this.a
if(B.b3(w)===C.D||B.b3(w)===C.A)w=D.aaM
else{w=this.gd8()
x=this.ghK()
x=new B.O(w,x.d-x.b+36,34,40)
w=x}return w},
gX9(){var x,w=this,v=w.b,u=w.gd8(),t=w.a
if(B.b3(t)===C.D||B.b3(t)===C.A)x=12
else{x=w.ghK()
x=x.d-x.b+22}return v.V(0,new B.O(u,x,w.gd8(),v.aQ(new B.i(0,0,0+t.a,0+t.b)).d-w.l7(D.jI).b+24))},
ghC(){var x,w,v=this,u=v.b,t=v.a
if(B.b3(t)===C.D)t=new B.O(v.gd8(),14,v.gd8(),0)
else{x=u.aQ(new B.i(0,0,0+t.a,0+t.b))
x=Math.min(520,(x.c-x.a)*0.44)
if(B.b3(t)===C.D||B.b3(t)===C.A)w=14
else{w=v.ghK()
w=w.d-w.b+22}x=new B.O(x,w,B.b3(t)===C.D||B.b3(t)===C.A?v.gd8():60,0)
t=x}return u.V(0,t)},
goO(){var x,w=this.b,v=this.a,u=0+v.a
v=0+v.b
x=w.aQ(new B.i(0,0,u,v))
v=w.aQ(new B.i(0,0,u,v))
return w.V(0,new B.O((x.c-x.a)*0.04,58,(v.c-v.a)*0.04,40))},
k(d,e){if(e==null)return!1
return e instanceof A.EY&&e.a.k(0,this.a)&&e.b.k(0,this.b)&&e.c===this.c},
gN(d){return B.ai(this.a,this.b,this.c,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a)}}
A.EZ.prototype={
n(d){var x,w=this,v=null,u=d.ag(y.w).f,t=w.e,s=t?C.r:C.q
t=t?C.aA:C.ae
t=B.a([B.ak(v,v,v,B.MH(new A.fN(w.c,u.qj(w.d,C.l).ep(D.EO),!0,!1,v),v,t),!0,v,v,v,!1,v,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v)],y.p)
x=w.f
if(x!=null)t.push(new A.vJ("Reintentar",v,!1,v,x,v))
return B.S(t,s,v,C.f,C.I,10,C.k)}}
A.PY.prototype={
n(d){return B.fo(new A.xj(new A.aOn(this),null),null,A.c60(this.c,this.d))}}
A.a5H.prototype={
n(d){var x=null,w=this.c
return new B.f8(new B.fy(w),B.f7(B.ak(x,x,x,this.e,!0,x,x,x,!1,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,this.d,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new B.qp(w,x),x,x,x,x,x,x),x,x),x)}}
A.tp.prototype={
n(d){var x=this.c
return B.bO(new B.h8(x,new B.ck(x,this.d,null),null),x,null)}}
A.a4v.prototype={
n(d){var x=this.c
return B.xt(new A.tp(x,this.d,null),!x)}}
A.acb.prototype={
n(d){var x=null
return B.bg(x,B.ak(x,x,x,x,!0,x,x,x,!1,x,!1,x,x,x,x,x,x,x,x,x,x,x,x,this.c,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x),1,x,0,x,0,1)}}
A.a5J.prototype={
n(d){var x=this.c.z
return new B.cB(B.bs(C.dC,null,null,new A.abQ(x,x),C.M),null)}}
A.SK.prototype={
i(){var x=this.a
if(x!=null)x.i()
this.bz()}}
A.abQ.prototype={
a1(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null
if(e.gai(0))return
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
if(n==null)n=e.hp(C.j)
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
x.push(w==null?e.gcG()*0.42:w)
x.push(o?0:u.d)
C.c.E(x,B.a([Math.sin(m),Math.cos(m),Math.sin(l),Math.cos(l)],k))
C.c.E(x,B.a([q.a,q.b,q.c],k))
x.push(C.b.G(u.f,1000))
x.push(u.r)
w=u.y?1:0
C.c.E(x,B.a([1+2.6*(1-j),i,w,0],k))
C.c.E(x,u.x)
h=B.bd(x,0,h)
x=J.a3(h.a)
h=h.b
u=new B.b4(x,h)
k=t.d
while(u.p()){w=u.c
w=w>=0?new B.j(h+w,x.gC()):B.V(B.ay())
o=k.toTypedArray()
o.$flags&2&&B.X(o)
o[w.a]=w.b}return B.Dy(d,v,t)}$.n()
x=B.o()
x.saf(B.cC(e.hp(C.j),e.gne()*0.75,C.EB,C.EW,C.m,g,g,0))
d.b8(v,x)},
b_(d){return d.b!==this.b}}
A.zs.prototype={
Y(){return new A.W5(B.C(y.N,y.aF))}}
A.W5.prototype={
d1(){return this.RS()},
i(){this.RS()
this.axr()},
RS(){var x,w,v,u,t
for(x=this.e,w=new B.dh(x,x.r,x.e);w.p();){v=w.d
u=v.r
if(u!=null){t=u.b
t===$&&B.b()
t.i()
u=u.c
u===$&&B.b()
u.i()}v.r=null}x.a7(0)},
acd(d){var x,w,v,u=this,t=u.e,s=d.a,r=t.h(0,s)
if(r==null){r=u.c.ag(y.w).f
x=u.c.ag(y.D)
if(x==null)x=C.de
w=u.a.d
v=u.c
v.toString
r=A.ca_(d,x.w,Math.min(B.P(v,C.bL,y.l).w.b,3),w,new A.oj(d,r.b))
t.q(0,s,r)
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
x=d.ag(y.w).f
u=d.ag(y.D)
if(u==null)u=C.de
t=new B.hO([x.b,v,u.w,B.P(d,C.bL,y.l).w.b])
if(!t.k(0,s.d)){s.d=t
s.RS()}return B.bO(new A.zF(w.d,w.b.y,new A.b9G(r,s),null),!0,null)}}
A.xW.prototype={
azd(a2,a3,a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n=this,m=a5.gfQ(),l=new A.bj3(a3,a6),k=new A.bj4(a2,l),j=new A.bj1(),i=k.$1(100),h=a2.c,g=C.e.v(h,$.c_G()),f=C.e.v(h,$.c_H())?0.95:0.76,e=g?0.24:0.02,d=m.b,a0=f+e,a1=Math.min((m.c-m.a)/(i.b.c/100),(m.d-d)/a0)
i.i()
x=l.$1(a1)
n.b!==$&&B.aT()
n.b=x
w=k.$1(a1)
x=m.gan()
v=m.gan().a-w.b.c/2
a0=Math.max(d+a1*f,x.b+a1*a0/2-a1*e)-j.$1(w)
n.c!==$&&B.aT()
n.c=new B.c(v,a0)
h=(h.length===0?C.dD:new B.hC(h)).a
d=new B.BB(h,0,0)
x=n.f
u=0
t=null
for(;d.AA(1,d.c);u=r){s=d.d
if(s==null)s=d.d=C.e.aI(h,d.b,d.c)
r=u+s.length
q=u<r
p=q?u:r
o=w.qd(new B.jk(u,r,C.G,!1,p,q?r:u))
if(C.e.bl(s).length===0||o.length===0)continue
if(t==null)t=C.c.ga8(o).a
x.push(new B.uP(new B.c(v+(C.c.ga8(o).a-t),a0+0),s))}h=j.$1(w)
d=a1*0.72
n.d!==$&&B.aT()
n.d=h-d/2
n.e!==$&&B.aT()
n.e=d
w.i()},
i(){var x,w=this.r
if(w!=null){x=w.b
x===$&&B.b()
x.i()
w=w.c
w===$&&B.b()
w.i()}this.r=null}}
A.ajx.prototype={
a1(b8,b9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7=this.b.gNe()
if(b7==null)return
x=b7.a
w=b7.b
v=b7.gtv()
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
p=r.r=A.bHp(q,D.aWr,r.a,o)}n=this.d
m=n.a
l=n.b
k=Math.max(1,q.length-1)
for(o=B.bd(q,0,y.bV),j=J.a3(o.a),o=o.b,i=new B.b4(j,o),h=b8.a,g=p.a,f=m.a,e=m.b,d=l*0.84,a0=v<0;i.p();){a1=i.c
a1=a1>=0?new B.j(o+a1,j.gC()):B.V(B.ay())
a2=a1.a
a3=a1.b.a
a4=a2/k
a5=A.ca0(b7,a0?a4:1-a4)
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
J.aj(h.save())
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
p.NB(b8,a2,b5*(1-b6),b5*b6)
h.restore()}},
b_(d){return d.b!==this.b||!d.d.k(0,this.d)}}
A.a1b.prototype={
ap(){this.aM()
$.cp.cv$.a.R(0,this.gdh())},
i(){$.cp.cv$.a.O(0,this.gdh())
this.al()}}
A.ad1.prototype={
W(){return"TripKind."+this.b}}
A.vM.prototype={
gtv(){return this.b.y>=this.a.y?-1:1},
k(d,e){var x=this
if(e==null)return!1
return e instanceof A.vM&&e.a.a===x.a.a&&e.b.a===x.b.a&&e.c===x.c&&e.d===x.d&&e.e===x.e&&e.f===x.f},
gN(d){var x=this
return B.ai(x.a.a,x.b.a,x.c,x.d,x.e,x.f,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a)}}
A.b0E.prototype={
gb5(){return this.a.a==="hoy"&&this.b.a==="ultima-glaciacion"?D.aa:D.fT},
glU(){var x=this.r,w=this.gb5()===D.aa?0.6:0.45,v=this.gb5()===D.aa?4.2:1.7
return A.dp(x-w,0,v)},
gky(){var x=this,w=x.r,v=x.gb5()===D.aa?0.6:0.45,u=x.gb5()===D.aa?4.2:1.7,t=x.gb5()===D.aa?1:0.9
return A.dp(w-v-u,0,t)},
gtp(){var x=this,w=x.b,v=x.gb5(),u=x.r
return new A.vM(x.a,w,v,A.dp(u,0,x.gb5()===D.aa?0.6:0.45),x.glU(),x.gky())},
dg(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=d*n.f
if(n.e&&n.y==null){n.r=n.r-m*1.3
n.a9n(d,!0)
return n.r<=0}x=n.r+=m
if(n.y==null)w=x>=(n.gb5()===D.aa?0.6:0.45)
else w=!1
if(w)if(n.d){n.y=n.x
n.aVG()}else{w=n.w
n.w=w+(x-(n.gb5()===D.aa?0.6:0.45))
n.r=n.gb5()===D.aa?0.6:0.45}if(n.gb5()===D.aa)n.aGf(m,d)
else{x=n.y
if(x!=null){w=n.gb5()===D.aa?4.2:1.7
v=w+(n.gb5()===D.aa?1:0.9)
w=n.r
u=A.dp(w-(n.gb5()===D.aa?0.6:0.45),0,v)
t=130*-n.gtp().gtv()*v
s=n.z-t/4
w=1-u
r=Math.pow(w,4)
q=x.b
p=A.bKg(u)
n.Q=(t*Math.pow(w,3)+s*20*u*Math.pow(w,3))/v*n.f
w=x.a
o=n.c
x=x.c
n.x=new B.e7(C.b.t(w+(o.a-w)*p,-85,85),C.b.G(q+t*((1-r)/4)+s*(u*u*(10+u*(-20+u*(15-4*u))))+180,360)-180,C.b.t(x+(o.c-x)*p,1,24))}else n.aJ1(d)}x=n.r
w=n.gb5()===D.aa?0.6:0.45
r=n.gb5()===D.aa?4.2:1.7
q=n.gb5()===D.aa?1:0.9
return x>=w+r+q},
a9n(d,e){var x,w,v=this,u=v.r,t=A.dp(u,0,v.gb5()===D.aa?0.6:0.45)
u=130*t*t
x=e?u*-v.gtp().gtv():u*(2.6*t-1.6)*-v.gtp().gtv()
u=x*(e?1:Math.sqrt(v.f))
v.Q=u
w=v.x
v.x=new B.e7(C.b.t(w.a,-85,85),C.b.G(w.b+u*d+180,360)-180,C.b.t(w.c,1,24))},
aJ1(d){return this.a9n(d,!1)},
aVG(){var x,w,v=this
if(v.gb5()===D.aa)return
x=C.b.G((C.b.G(v.c.b-v.x.b+180,360)-180)*-v.gtp().gtv(),360)
w=x<300?x+360:x
v.z=w*-v.gtp().gtv()},
aGf(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=m.x,k=m.r,j=m.w,i=m.gb5()===D.aa?0.6:0.45,h=m.gb5()===D.aa?4.2:1.7,g=A.dp(k-i,0,h)>0.8
h=m.r
i=m.gb5()===D.aa?0.6:0.45
i=A.iE(A.dp(h,1,i+(m.gb5()===D.aa?4.2:1.7)*0.8))
x=g?m.c:new B.e7(C.h.t(55,-85,85),C.b.G(-46+9*i+180,360)-180,C.b.t(1.3,1,24))
w=0.7+2.6*A.iE(A.dp(k+j,0,1))
k=new A.b0F(w,d,Math.exp(-w*d))
j=x.a
v=k.$2(m.x.a-j,m.as.a)
u=v.a
t=v.b
i=x.b
s=k.$2(C.b.G(m.x.b-i+180,360)-180,m.as.b)
r=s.a
q=s.b
h=x.c
p=k.$2(m.x.c-h,m.as.c)
o=p.a
m.as=new B.YY(t,q,p.b)
n=g?1-A.iE(A.dp(m.gky(),0.3,1)):1
k=C.b.t(j+u*n,-85,85)
i=C.b.G(i+r*n+180,360)-180
m.x=new B.e7(k,i,C.b.t(h+o*n,1,24))
m.Q=e>0?(C.b.G(i-l.b+180,360)-180)/e:0},
gd3(){var x,w,v,u=this
if(u.gb5()===D.aa)return 1+0.02*A.Dd(u.gky(),0,0.4,0.4,1)
x=u.r
x=A.iE(A.dp(x,0,u.gb5()===D.aa?0.6:0.45))
w=u.r
w=A.Dd(A.dp(w,0,u.gb5()===D.aa?0.6:0.45),0,0.25,0.25,0.6)
if(u.gky()===0)return 1-0.06*x+0.012*w
v=u.gky()
return v<0.42?0.94+0.08*A.bKg(v/0.42):1+0.02*Math.cos((v-0.42)/0.58*3.141592653589793*1.5)*(1-A.dp(v,0.42,1))},
b8m(d){var x,w,v,u,t=this
if(t.y==null){x=Math.sin(t.w*5)
w=A.dp(t.w,0,0.3)
v=t.r
return 0.09*Math.pow(A.dp(v,0,t.gb5()===D.aa?0.6:0.45),3)+0.006*x*w}x=t.r
u=x-(t.gb5()===D.aa?0.6:0.45)-d*0.17
x=new A.b0G()
if(u<1.55)return x.$7(u,0,1.55,0.09,0.7,0.55,0.62)
if(u<2.18)return x.$7(u,1.55,2.18,0.7,1,0.62,0.3)
x=Math.min((u-2.18)/0.3,1)
return 1+0.01*Math.sin(x*3.141592653589793)*(1-x)},
gb7l(){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
if(l.gb5()===D.aa){x=A.iE(A.dp(l.r,0.1,1.3))
w=l.r
v=l.gb5()===D.aa?0.6:0.45
u=l.gb5()===D.aa?4.2:1.7
t=l.gb5()===D.aa?4.2:1.7
s=l.gb5()===D.aa?1:0.9
s=A.iE(A.dp(w-v,u*0.82,t+s*0.7))
t=l.r
w=A.iE(A.dp(t-(l.gb5()===D.aa?0.6:0.45),0.2,1.5))
v=l.r
u=l.gb5()===D.aa?0.6:0.45
t=l.gb5()===D.aa?4.2:1.7
r=l.gb5()===D.aa?4.2:1.7
q=l.gb5()===D.aa?1:0.9
return B.a([x*(1-s),0,w*(1-A.iE(A.dp(v-u,t*0.88,r+q))),0],y.n)}p=A.dp(l.w,0,0.4)*(0.5+0.5*Math.sin(l.w*4.2))
o=A.Dd(l.glU(),0,0.32,0.45,1)
x=A.bKg(A.dp(l.gky(),0.12,0.66))
n=A.Dd(l.gky(),0.3,0.56,0.56,1)
w=l.r
m=A.dp(w,0,l.gb5()===D.aa?0.6:0.45)-1
w=l.r
w=A.iE(A.dp(w,0,l.gb5()===D.aa?0.6:0.45))
v=l.r
v=A.dp(v,0,l.gb5()===D.aa?0.6:0.45)
u=l.r
return B.a([(0.013*(1+2.6*m*m*m+1.6*m*m)+0.004*p+0.022*o)*(1-x),1.95*w*v,(Math.pow(A.dp(u,0,l.gb5()===D.aa?0.6:0.45),1.5)+0.25*o+0.12*p)*(1-A.iE(A.dp(l.gky(),0.45,1)))+0.45*n,A.Dd(l.glU(),0.06,0.16,0.62,1)*(1-l.gky())],y.n)},
gbaQ(){var x,w,v,u,t,s,r,q,p=this
if(p.gb5()===D.aa){x=p.glU()
w=A.dp(x,0.12,0.9)
return B.a([2,-0.3+0.92*(w+0.03*Math.sin(w*3.141592653589793*6)*(1-w)*A.dp(w,0,0.15))+0.75*A.iE(A.dp(x,0.84,1)),A.iE(A.dp(x,0.08,0.2))*(1-A.iE(A.dp(p.gky(),0.1,0.9))),131-44.4*A.iE(A.dp(x,0,0.5))],y.n)}v=p.r
v=A.dp(v,0,p.gb5()===D.aa?0.6:0.45)
u=p.gb5()===D.aa?0.6:0.45
t=p.glU()
s=p.gb5()===D.aa?4.2:1.7
r=A.dp(v*u+t*s,0.05,0.75)
s=p.glU()
v=p.gb5()===D.aa?4.2:1.7
u=p.gky()
t=p.gb5()===D.aa?1:0.9
q=A.dp(s*v+u*t,0.95,2.42)
return B.a([1.35-1.75*A.iE(r),-0.25+1.6*q*(0.45+0.55*q),Math.max(A.Dd(r,0,0.1,0.9,1),A.Dd(q,0,0.1,0.8,1)*1.1),0],y.n)}}
A.aQ_.prototype={
ayW(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=new B.fd()
g.f6(d)
x=new A.aQ0(g)
w=g.aO()*3.141592653589793*2
for(v=h.a,u=h.b,t=h.c,s=h.d,r=0;r<24;++r){q=1-2*(r+0.5)/24
p=Math.sqrt(1-q*q)
o=r*2.399963+w
n=new B.nN(p*Math.sin(o)+0.24*x.$0(),q+0.24*x.$0(),p*Math.cos(o)+0.24*x.$0())
m=A.a9b(n,1/Math.sqrt(A.Qn(n,n)))
l=A.aQ1(D.aPb,m)
k=g.aoB()?1:-1
j=A.aQ1(m,new B.nN(l.a*k+0.8*x.$0(),l.b*k+0.8*x.$0(),l.c*k+0.8*x.$0()))
i=0.55*x.$0()
v.push(m)
n=new B.nN(j.a+m.a*i,j.b+m.b*i,j.c+m.c*i)
u.push(A.a9b(A.a9b(n,1/Math.sqrt(A.Qn(n,n))),0.42+0.3*g.aO()))
t.push(g.aO())
s.push(g.aO())}},
bbC(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i="ultima-glaciacion",h=y.n,g=B.a([],h),f=B.a([],h),e=a0.y,d=(e==null?a0.x:e).b*3.141592653589793/180
for(e=j.b,x=a0.a,w=x.a==="hoy",v=j.d,u=j.c,t=j.a,s=0;s<24;++s){r=a0.b8m(u[s])
q=A.bQx(t[s],e[s],r)
p=t[s]
p=Math.atan2(p.a,p.c)
o=a0.b
n=a0.r
C.b.t(n/((w&&o.a===i?D.aa:D.fT)===D.aa?0.6:0.45),0,1)
n=a0.r
m=(w&&a0.b.a===i?D.aa:D.fT)===D.aa?0.6:0.45
l=(w&&a0.b.a===i?D.aa:D.fT)===D.aa?4.2:1.7
C.b.t((n-m)/l,0,1)
l=a0.r
n=(w&&a0.b.a===i?D.aa:D.fT)===D.aa?0.6:0.45
m=(w&&a0.b.a===i?D.aa:D.fT)===D.aa?4.2:1.7
k=(w&&a0.b.a===i?D.aa:D.fT)===D.aa?1:0.9
C.b.t((l-n-m)/k,0,1)
o=o.y>=x.y?-1:1
o=C.b.G(((p-d)*-o+1.5707963267948966)/6.283185307179586,1)
p=v[s]
n=a0.r
m=(w&&a0.b.a===i?D.aa:D.fT)===D.aa?0.6:0.45
l=(w&&a0.b.a===i?D.aa:D.fT)===D.aa?4.2:1.7
C.c.E(g,B.a([q.a,q.b,q.c,C.b.t((C.b.t((n-m)/l,0,1)-0.16-0.36*(o*0.8+0.2*p))/0.15,-1,1)],h))
p=e[s]
C.c.E(f,B.a([p.a,p.b,p.c,r],h))}h=B.a4(g,y.i)
C.c.E(h,f)
return h}}
A.Nl.prototype={
Y(){return new A.W6(null,null)}}
A.W6.prototype={
gQw(){var x,w=this,v=w.d
if(v===$){x=B.cg(C.ak,null,C.lG,null,null,w)
w.d!==$&&B.af()
w.d=x
v=x}return v},
ap(){var x=this
x.axt()
x.a.c.y.a_(x.gRU())
x.RV()},
aR(d){var x,w,v=this
v.aZ(d)
x=d.c
if(v.a.c===x)return
w=v.gRU()
x.y.U(w)
v.a.c.y.a_(w)
v.RV()},
RV(){var x,w,v,u=this.a.c.y.a
A:{x=u instanceof A.vM&&1===u.d&&0===u.e
break A}w=this.gQw()
v=w.r
if(x===(v!=null&&v.a!=null))return
if(x)w.apT()
else w.sl(w.a)},
d1(){return this.RT()},
RT(){var x,w,v=this.e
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
aWX(d){var x,w,v,u=this,t=u.c.ag(y.w).f.b,s=u.c
s.toString
x=Math.min(B.P(s,C.bL,y.l).w.b,2)
s=d.b
w=new B.h4([d.a.a,s.a,u.a.d,t,x])
if(!w.k(0,u.f)){u.f=w
u.RT()}v=u.e
if(v==null){v=u.c.ag(y.D)
if(v==null)v=C.de
s=u.e=A.cai(d,v.w,x,u.a.d,new A.oj(s,t))}else s=v
return s},
i(){var x=this
x.a.c.y.U(x.gRU())
x.gQw().i()
x.RT()
x.axu()},
n(d){var x=null,w=this.a.c,v=this.gQw()
return B.bO(new B.cB(B.bs(C.dC,x,x,new A.ask(w,v,this.gaWW(),new B.cO(B.a([w.y,v],y.A))),C.M),x),!0,x)}}
A.pq.prototype={
W(){return"_Word."+this.b}}
A.Z9.prototype={
azg(a7,a8,a9,b0,b1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=b0.gfQ(),a1=b0.gmk(),a2=b0.gd3(),a3=b0.a,a4=B.b3(a3)===C.D||B.b3(a3)===C.A,a5=new A.bnq(a8,b1),a6=new A.bnr(a5)
a3=y.n
x=B.a([],a3)
for(w=0;w<10;++w)x.push(a6.$2(""+w,100)/100)
v=C.c.bx(x,C.ba)
u=a6.$2(".",100)/100+0.02
t=new A.bns(a6)
x=a7.a.y
s=a7.b.y
r=Math.min(x,s)
q=Math.max(x,s)
p=new A.bnp()
s=B.a([],a3)
if(r<1)s.push(p.$1(Math.min(q,0.999999)*1e6)*v+u+t.$1(D.ra))
if(q>=1)s.push(p.$1(q)*v+t.$1(D.r9))
o=C.c.bx(s,C.ba)
x=t.$1(D.nm)
s=a0.c
n=a1.a
m=s<=n.a?a0.d:n.b-a1.b
n=a0.b
l=b0.ghK()
k=a4?0:16
j=Math.max(n,l.b+k)
x=C.c.bx(B.a([(a4?104:190)*a2,(s-a0.a)/(o+(x+0.26)),(m-j)/0.72],a3),C.d_)
d.a!==$&&B.aT()
d.a=x
d.b!==$&&B.aT()
d.b=v*x
d.c!==$&&B.aT()
d.c=u*x
s=a0.gan()
l=(j+m)/2
d.d!==$&&B.aT()
d.d=new B.c(s.a,l)
i=b0.ghK()
h=i.d
g=n<h?i.b-8:h
s=Math.max(1,l-x*0.72/2-g)
d.e!==$&&B.aT()
d.e=s
s=y.f
n=B.a([],s)
for(w=0;w<10;++w)n.push(new B.uP(C.j,""+w))
n.push(new B.uP(C.j,"."))
n=A.bHp(n,D.aWp,a9,a5.$1(x))
d.w!==$&&B.aT()
d.w=n
s=B.a([],s)
for(f=0;f<4;++f)s.push(new B.uP(C.j,D.F2[f].c))
s=A.bHp(s,D.aWw,a9,a5.$2(x*0.27,1.12))
d.x!==$&&B.aT()
d.x=s
e=new A.bno()
s=e.$2("0",a5.$1(x))
d.f!==$&&B.aT()
d.f=s
a3=B.a([],a3)
for(f=0;f<4;++f)a3.push(e.$2(D.F2[f].c,a5.$2(x*0.27,1.12)))
d.r!==$&&B.aT()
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
A.ask.prototype={
a1(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1=a0.b.y.a
if(a1==null)return
x=a1.a
w=a1.b
v=a1.c
u=a1.d
t=a1.e
s=a1.f
r=A.KN(A.pw(u,0.7,1))
q=A.KN(A.pw(s,0,0.22))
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
a2.a0(1+k*l+0.1*q+0.014*n)
o.translate(0,m*0.72/2)
h=A.bLD(x,w,t)
g=v===D.aa?4.2:1.7
f=t===0?0:Math.abs(A.bLD(x,w,t+0.004)-A.bLD(x,w,t-0.004))/(0.008*g)
e=r*(1-q)
d=h<=0?0:A.KN(A.pw(Math.log(h)/2.302585092994046,-0.1,0.1))
if(d<1)a0.a7T(a2,p,Math.min(h*1e6,999999),f*1e6,-d,e*(1-d),l,0.1*n,!0)
if(d>0)a0.a7T(a2,p,Math.max(h,1),f,1-d,e*d,l,0.1*n,!1)
o.restore()},
a7T(c9,d0,d1,d2,d3,d4,d5,d6,d7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8={}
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
s=C.b.h6(d1)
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
t.push(new B.ams(q>0&&s===0,m,j))}i=d7?t[4].b:0
h=d7?0:A.pw(r,1.6,1.95)
g=new A.bxA(c8)
f=d7?g.$1(D.ra):g.$1(D.r8)+(g.$1(D.r9)-g.$1(D.r8))*h
m=C.c.eJ(t,0,new A.bxy(c8))
x=i*x
e=-(g.$1(D.nm)+v+(m+x)+v+f)/2
d=d3*(w*0.72)*0.8
a0=new A.bxB(c8,c9,d,d0,d5)
a1=new A.bxx(C.c.vD(t,new A.bxz()))
a0.$3(D.nm,e,d4)
e+=g.$1(D.nm)+v
for(q=t.length-1,m=u.a,k=c9.a,a2=1-d5,a3=i>0,a4=d4*i,a5=a4*a2,a4*=d5;q>=0;--q){a6=t[q]
j=a6.c
a7=a6.b
a8=a6.a
if(a7>0){a9=C.b.t((d2/Math.pow(10,q)-6)/20,0,1)
b0=a9*a9*(3-2*a9)
b1=b0*a1.$1(q)
b2=a8?a7*a7*(3-2*a7):1
a9=a8?0:(C.b.h6(j)-j)*b0
b3=q===0?d6:0
b4=j+a9+b3
b5=C.b.aT(b4)
b6=b4-b5
for(a9=[new B.j(b5,b6),new B.j(b5+1,b6-1)],b3=1-0.6*b1,b7=0.85*b1,b8=0;b8<2;++b8){b9=a9[b8]
c0=b9.a
c1=b9.b
c2=b2*(1-Math.pow(Math.abs(c1),3))
if(!(c2<=0))b9=a8&&c0===0
else b9=!0
if(b9)continue
c3=C.h.G(c0,10)
b9=c1*1.25
c4=Math.sin(b9)*(w*0.72)*0.86
c5=w*0.72
c6=Math.cos(b9)*c5
b9=d0.e
b9===$&&B.b()
c7=C.b.t(c4+(c6-c5)/2-b9,0,c6)
J.aj(k.save())
b9=c8.b
k.translate(e+a7*b9-b9/2,d-w*0.72/2-(c4-c7/2))
k.scale(1,(c6-c7)/(w*0.72))
b9=m[c3]
c5=d0.f
c5===$&&B.b()
k.translate(-b9.b.a/2,w*0.72/2-c5)
c5=d4*c2
u.NB(c9,c3,c5*b3*a2,c5*Math.max(d5,b7))
k.restore()}e+=a7*c8.b}if(q===3&&a3){J.aj(k.save())
a9=d0.f
a9===$&&B.b()
k.translate(e,d-a9)
u.NB(c9,10,a5,a4)
k.restore()
e+=x}}e+=v
if(d7)return a0.$3(D.ra,e,d4)
a0.$3(D.r8,e,d4*(1-h))
a0.$3(D.r9,e,d4*h)},
b_(d){return d.b!==this.b||d.c!==this.c||!J.k(d.d,this.d)}}
A.a1c.prototype={
ap(){this.aM()
$.cp.cv$.a.R(0,this.gdh())},
i(){$.cp.cv$.a.O(0,this.gdh())
this.al()}}
A.a1d.prototype={
i(){var x=this,w=x.aS$
if(w!=null)w.U(x.gdB())
x.aS$=null
x.axs()},
bC(){this.c2()
this.bV()
this.dC()}}
A.No.prototype={
ga10(){var x,w=this,v=!1
if(w.d.gz0()){x=w.e
A:{if(D.cq===x){v=w.y
break A}if(D.e3===x){v=w.f===D.em
break A}break A}}return v},
gZQ(){if(this.r==null){var x=this.e
x=x===D.jI||x===D.jJ}else x=!0
return x},
zL(d){var x=this
if(d===x.d)return x.XM()
x.d=d
if(!d.gz0())x.y=!1
x.aer()
if(x.x){x.x=!1
x.a8u()}else x.b.yZ(d.dx)
x.S()},
a8u(){$.c9.ok$.push(new A.aDI(this))
return null},
beb(){if(this.x)return
this.x=!0
this.S()},
XM(){if(!this.x)return
this.x=!1
this.S()},
f0(d){var x,w=this,v=w.e
if(d===v&&w.r==null)return
x=d===D.cq&&v!==d
w.e=d
w.aer()
w.S()
if(x)w.a8u()},
aer(){this.r=this.f=null
this.z=!1},
uI(){var x=this
if(x.r!=null){x.r=null
x.S()}else if(x.x)x.XM()
else if(x.e!==D.cq)x.f0(D.cq)
else return!1
return!0},
bgS(){this.y=!this.y
this.S()},
sa1X(d){if(d===this.z)return
this.z=d
this.S()},
nl(d){var x,w,v,u=this
if(u.e!==D.e3||d===u.f)return
x=u.f
u.f=d
if(d===D.eS){w=u.d.p1
v=B.cH(new B.oL(new B.aq(w,new A.aDK(),B.ah(w).j("aq<1,a2?>")),y.dH))
if(v!=null)u.b.fn(v,1.15)}else if(x===D.eS)u.b.yZ(u.d.dx)
u.S()},
bhr(d){var x=d.e
if(x!=null)this.b.fn(x,1.6)},
gakj(){var x,w=this.w
A:{x=null
if(w!=null){x=this.a.aki(w,this.d)
break A}break A}return x},
gt1(){var x,w,v,u,t,s,r,q,p=this,o=null,n=p.e===D.e3&&p.f===D.eS,m=new B.aa(p.d,n,p.w)
if(m.k(0,p.as))return p.at
p.as=m
x=B.a([],y.u)
for(w=p.d.dy,v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u){t=w[u]
x.push(new A.q0(t.a,t.b,t.c,!1,o))}if(n)for(w=p.d.p1,v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u){s=w[u]
r=s.e
if(r!=null)x.push(new A.q0(s.a,r,o,!1,new A.aDJ(p,s)))}q=p.gakj()
if(q!=null){w=p.w
w.toString
x.push(new A.q0(w,q.a,o,!0,o))}return p.at=x},
i(){this.Q=!0
var x=this.c
x.T$=$.ag()
x.L$=0
this.bz()}}
A.Np.prototype={
Y(){return new A.W9(new B.bk(null,y.z),C.v7,B.tc(!0,"P\xe1gina de las eras",!1,C.qz),B.d1(!0,"Todas las eras",!0,!0,null,null,!1))},
bdD(){return this.z.$0()},
aoJ(d){return this.Q.$1(d)},
vO(){return this.as.$0()},
ao1(d){return A.cfY().$1(d)}}
A.W9.prototype={
gnN(){var x,w,v,u,t=this,s=t.d
if(s===$){x=t.a.e
w=$.ag()
v=C.h.t(0,-85,85)
u=C.h.t(1,1,24)
t.d!==$&&B.af()
s=t.d=new A.Nh(x,C.j,C.j,new B.aZ(null,w,y.eJ),new A.SK(new B.e7(v,0,u),D.ks,D.E2,w),w)}return s},
gqB(){var x=this.f
return x===$?this.f=new A.P_(new A.b9L(this),B.aL(y.B),C.iu,$.ag()):x},
gGX(){var x=this.r
return x===$?this.r=new A.a5y(this.a.c,B.aL(y.q)):x},
ap(){var x=this
x.aM()
$.a9.aC$.d.a_(x.gaaq())
x.gnN().y.a_(x.ga8A())
x.B4()},
aR(d){var x,w=this
w.aZ(d)
if(w.a.r&&!d.r)$.a9.ok$.push(new A.ban(w))
x=!1
if(!w.a.f.a.k(0,d.f.a))if(!w.z){x=w.w
x=x==null?null:x.d.a==="hoy"
x=x===!0}if(x)++w.ch},
i(){var x,w=this
$.a9.aC$.d.U(w.gaaq())
w.dx.i()
x=w.cy
if(x!=null)x.az()
x=w.go
if(x!=null)x.az()
x=w.k3
if(x!=null)x.az()
w.id.i()
w.gGX().i()
x=w.w
if(x!=null)x.i()
x=w.gqB()
x.z=!0
x.bz()
x=w.gnN()
x.y.U(w.ga8A())
x.i()
w.al()},
B4(){return this.aPw()},
aPw(){var x=0,w=B.G(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$B4=B.H(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:m={}
s.cy=B.bG(C.jD,s.gaIZ())
m.a=m.b=m.c=null
u=4
k=m
x=7
return B.t(A.bDs(s.a.c),$async$B4)
case 7:r=k.c=e
m.b=C.c.Z7(r.a,new A.ba2())
q=m.a=s.VG(r)
u=2
x=6
break
case 4:u=3
l=t.pop()
m=s.a9m()
v=m
x=1
break
x=6
break
case 3:x=2
break
case 6:if(s.c==null||s.w!=null){x=1
break}o=s.cy
if(o!=null)o.az()
o=s.c
o.toString
n=B.P(o,C.B,y.l).w.ax
s.a.aoJ(null)
if(q.a!=="ultima-glaciacion")s.gGX().a7N(q.as)
if(n){o=s.gnN()
q=q.dx
o.jq(new B.e7(C.b.t(q.a,-85,85),C.b.G(q.b+180,360)-180,C.h.t(1,1,24)))
s.cy=B.bG(C.lJ,s.ga7Y())}s.P(new A.ba3(m,s,n))
q=s.a
q.toString
o=s.c
o.toString
q.ao1(B.a([A.zr(o,m.a)],y.g)).ck(new A.ba4(s),y.H)
case 1:return B.E(v,w)
case 2:return B.D(t.at(-1),w)}})
return B.F($async$B4,w)},
a9m(){var x,w=this
if(w.c==null||w.w!=null)return
x=w.cy
if(x!=null)x.az()
w.a.aoJ(new A.ba_(w))},
VG(d){var x=new A.baj(d),w=x.$1(this.a.x)
x=w==null?x.$1("ultima-glaciacion"):w
return x==null?C.c.MU(d.a,new A.bai()):x},
afS(){var x,w=this
if(w.x)x=w.y||w.w.d.a==="hoy"
else x=!1
if(x)w.a7Z()},
a7Z(){var x,w=this
if(w.c==null||w.z)return
x=w.cy
if(x!=null)x.az()
w.P(new A.bah(w))
w.a.bdD()},
aGp(){var x,w=this
if(w.c==null)return
w.dx.by()
x=w.w
if(x.d.a==="hoy")x.zL(w.VG(x.a))
else w.RW()
w.agM()},
agM(){var x,w,v=this,u=v.w,t=u.d,s=u.e,r=u.x,q=u.r
if(!v.a.r||t.a==="hoy")return
x=s!==D.cq||r||q!=null
w=new B.YE(t.a,x)
if(w.k(0,v.db))return
if(x&&!v.dx.gbL())v.dx.by()
v.db=w
v.a.y.$1(w)},
aHU(){var x=this,w=x.gnN().y.a,v=w!=null
if(v?w.f>0:x.Q)x.RW()
if(v!==x.Q)x.P(new A.b9P(x,v))},
RW(){var x,w,v,u,t,s,r,q,p,o=this
if(o.as)return
o.P(new A.ba1(o))
x=o.w
w=x.a
v=x.d
o.gGX().aq0(w,v)
u=o.a
u.toString
t=B.a([],y.g)
for(s=w.a,r=s.length,q=0;q<s.length;s.length===r||(0,B.p)(s),++q){v=s[q]
p=o.c
p.toString
t.push(A.zr(p,v))}u.ao1(t)},
acC(d){var x,w=this
if(w.c==null)return
x=w.w
x.toString
if(d&&x.d.a==="hoy"){x.zL(w.VG(x.a))
w.P(new A.ba5(w))
w.cy=B.bG(C.lJ,w.ga7Y())
return}w.P(new A.ba6(w,d))
w.afS()},
aWK(){return this.P(new A.bag(this))},
aAJ(){this.P(new A.b9M(this))
var x=this.gnN().b
if(x!=null)x.qK()},
aGt(){var x,w=this
if(w.ay)return
w.ay=!0
x=w.cy
if(x!=null)x.az()
w.a.vO()},
aVx(d){var x
if(d.a==="hoy")this.aGt()
else{x=this.cy
if(x!=null)x.az()
this.w.zL(d)}},
aGx(d){return this.w.f0(d)},
aGC(d){var x=this.w
return x.f0(d===x.e?D.cq:d)},
aGv(d,e){var x=!1
if(e instanceof B.fX)if(e.b.k(0,C.cS)){x=this.w
x=x==null?null:x.uI()
x=x===!0}if(x)return C.b3
return d.giJ()?this.aau(d,e):C.aH},
aau(d,e){if(!this.Q||!(e instanceof B.fX)||!$.c_s().v(0,e.b))return C.aH
this.gnN().Eh()
return C.b3},
aN8(){return B.ic(new A.ba0(this))},
aQ9(d){var x
this.dy=$.a9.aC$.d.c
x=this.w
x.r=d
x.S()},
aGs(){var x,w,v=this,u=v.w,t=u.a,s=u.d,r=u.r,q=u.x,p=u.gZQ()
v.agM()
if(v.as)v.gGX().aq0(t,s)
if(p!==v.fx){v.fx=p
v.fy=!1
x=v.go
if(x!=null)x.az()
v.go=!p?null:B.bG(C.fq,new A.b9S(v))}if(q!==v.k1){v.k1=q
v.k2=!1
x=v.k3
if(x!=null)x.az()
x=!q
v.k3=x?null:B.bG(new B.aQ(3e5),new A.b9T(v))
if(x)v.a7X(v.id)}x=v.ax
if(x!=null&&x!==s)v.ax=null
w=r!=null
if(w===v.fr)return
v.fr=w
if(w)return
v.a7X(v.dy)
v.dy=null},
a7X(d){$.a9.ok$.push(new A.b9Z(this,d))
return null},
n(d){var x=this,w=null,v=x.w
return B.zB(!1,B.es(C.a4,!0,w,v==null?w:B.bo(new A.bam(x,v)),C.v,C.F,0,w,w,w,w,w,C.cs),w,!0,w,x.dx,w,x.gaGu(),w)},
aGy(d,e,f){var x,w=this,v=null,u=e.a,t=e.d,s=e.r,r=e.x,q=A.zr(d,t),p=B.a8G(),o=w.k2,n=s==null,m=!n||r,l=B.aF(C.E,w.aGz(e,f),C.p,C.am,v),k=!r?C.a9:new A.Nr(u.a,t,f,w.gUn(),e.gb5u(),v)
if(n)n=C.a9
else{n=s.a
n=new A.EW(A.zr(d,t),new A.L6(s,t,u,new A.ba7(e),v),new B.au(n,y.O))}if(w.as){x=t.a==="hoy"?"Aqu\xed y ahora":"Hace "+A.KR(t.y)
x=t.b+". "+x}else x=""
return new A.EW(q,B.f7(B.aF(C.E,B.a([new B.mk(o,new A.a4v(m,l,v),v),new B.jj(C.df,C.j,!0,C.aN,!1,k,v),new B.jj(C.ds,C.j,!0,C.aN,!1,n,v),new A.acb(x,v)],y.p),C.p,C.am,w.e),v,p),v)},
aGz(d,e){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l={}
l.a=l.b=null
l.b=d.a
l.a=d.d
x=d.e
w=d.gZQ()
if(x===D.cq)v=n.as||n.Q
else v=!1
u=new A.bab(v)
t=n.gnN()
s=B.a([new A.a5J(t,D.b4n),new B.fJ(u.$1(new A.ba8(n,d,e)),D.b4s)],y.p)
r=e.a
if(B.b3(r)!==C.D)s.push(new B.fJ(new B.jj(C.ds,C.j,!0,C.aN,!1,x===D.e3?new A.acl(e,m):C.a9,m),D.b4i))
s.push(A.a5I(6,B.d_(!1,!1,n.aGA(d,e),m,m,m,m,!1,m,m,m,n.gaNm(),m,!0),m))
s.push(new B.fJ(u.$1(new A.ba9(e)),D.b4z))
if(n.Q&&!w)s.push(B.eN(B.eM(C.a1,m,C.av,!0,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,t.gZG(),m,m,m,m,m,m),C.f4,D.b4w,m,m,m))
t=x===D.e3
if(t)s.push(n.a9v("hoja",e.gnE()))
s.push(n.a9v("vistas",e.l7(x)))
if(n.at)q=new A.EZ("No se ha podido dibujar el planeta. Los animales, el mar y la historia s\xed se pueden ver.",15,!0,n.gaWJ(),m)
else q=!n.x&&n.z?D.ac3:m
if(q!=null){p=!w
o=q}else{o=m
p=!1}if(p)s.push(new A.PY(e,x,!1,o,D.RU))
if(t&&n.x&&!n.at&&n.ax!=null)s.push(new A.PY(e,x,!0,new A.n7(n.gqB(),A.bOA(!0,n.ga4v()),m),D.b4u))
s.push(A.a5I(5,u.$1(new A.baa(l,n,e)),m))
u=D.azo.h(0,x)
s.push(A.a5I(4,n.aGq(d,e),u))
l=x===D.jJ?l.a.ch:C.F
s.push(new A.ab1(e,l,d.z&&w,C.RW))
if(!(B.b3(r)===C.D||B.b3(r)===C.A)){l=e.ghK()
s.push(B.fo(A.a5I(2,new B.b8(C.ao,m,m,n.acD(new A.n7(n.gqB(),new A.L4(d.gaoY(),n.id,m,m),m),D.aBm),m),m),D.b4q,l))}l=B.b3(r)===C.D||B.b3(r)===C.A?n.id:m
s.push(A.a5I(3,n.acD(new A.a5A(e,x,n.gaGB(),d.gaoY(),l,m),E.Kj),"Qu\xe9 mirar"))
return s},
acD(d,e){var x=this.as
return new A.tp(!x,new A.a5B(x,e,d,null),null)},
a9v(d,e){return B.fo(B.bO(new A.n7(this.gqB(),C.dC,null),!0,null),new B.au(d,y.O),e)},
aGA(d,e){var x=this,w=d.d.a===x.CW?x.cx:C.v7,v=x.ch,u=x.gnN(),t=x.a.c,s=d.d,r=e.a1B(d.e),q=d.d.a==="hoy"?x.a.f:null,p=d.ga10(),o=x.as?d.gt1():D.v8,n=x.gqB(),m=!x.fy&&!x.k2
return new B.cB(new A.Ng(u,t,w,s,r,q,p,o,n,m,d.gZQ(),new A.bad(x),new A.bae(x),new A.baf(x),new B.au(v,y.a)),null)},
aGq(d,e){var x,w,v,u,t,s=this,r=null,q=d.d,p=d.e,o=d.a
A:{x=D.cq===p
if(x)w=!(s.as||s.Q)
else w=!1
if(w){w=C.a9
break A}if(x){w=s.as
v=s.a.w
u=s.gqB()
t=s.x&&!s.at&&s.ax!=null?A.bOA(!1,s.ga4v()):r
t=new A.tp(!w,new A.Nj(d,e,v,u,t,r),r)
w=t
break A}if(D.jI===p){w=new A.L7(q,o,e,s.gac4(),new A.b9N(d),r)
break A}if(D.jJ===p){w=new A.abb(q,s.aI2(q),o,e,s.gac4(),new A.b9O(d),r)
break A}if(D.e3===p){w=new A.acm(q,o.ajm(q),e,s.a.w,d.gNY(),d.gbhq(),s.gaGw(),s.gUn(),d.c,r)
break A}w=r}return new B.jj(C.ds,C.j,!0,C.aN,!1,new B.fJ(w,new B.au(new B.j(p,w instanceof B.a8),y.gN)),r)},
aI2(d){var x,w,v=this.a.d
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
break A}return new B.oW("F\xf3siles marinos \xb7 PBDB",new B.iw(new A.b9X(v,w),new A.b9Y(this,w,d),"PBDB",null,y.hc),null)}}
A.Nr.prototype={
Y(){return new A.Wb(B.tc(!0,"Todas las eras",!1,C.f6),B.C(y.d,y.bo))}}
A.Wb.prototype={
IY(d){var x=this.e,w=x.h(0,d)
if(w==null){w=B.d1(!0,"L\xe1mina de "+d.c,!0,!0,null,null,!1)
x.q(0,d,w)
x=w}else x=w
return x},
ap(){this.axx()
$.a9.ok$.push(new A.baM(this))},
i(){var x,w,v,u=this
for(x=u.e,x=new B.dh(x,x.r,x.e);x.p();){w=x.d
v=w.ax
if(v!=null)v.aF()
w.bz()}x=u.f
if(x!=null)x.i()
u.d.i()
u.axw()},
d1(){},
gR0(){var x=this.a.e,w=x.a,v=x.b.aQ(new B.i(0,0,0+w.a,0+w.b))
return v.c-v.a>Math.max(v.d-v.b,560)?6:3},
aGE(d,e){var x,w,v=this,u=$.ev.bX$
u===$&&B.b()
u=u.a
x=B.I(u).j("ax<2>")
if(!(new B.ax(u,x).v(0,C.ea)||new B.ax(u,x).v(0,C.ez)))u=new B.ax(u,x).v(0,C.e9)||new B.ax(u,x).v(0,C.ex)||new B.ax(u,x).v(0,C.eb)||new B.ax(u,x).v(0,C.eA)
else u=!0
if(u)return C.aH
w=e.b
A:{if(C.cS.k(0,w)){u=v.a.r
break A}if(C.bA.k(0,w)){u=new A.baE(v)
break A}if(C.bB.k(0,w)){u=new A.baF(v)
break A}if(C.c8.k(0,w)){u=new A.baG(v)
break A}if(C.c7.k(0,w)){u=new A.baH(v)
break A}u=null
break A}if(u==null)return C.aH
if(!(e instanceof B.hZ))u.$0()
return C.b3},
HF(d){var x,w,v,u,t,s=this.a
s.toString
x=s.c
w=C.c.hP(x,new A.baD(this))
v=w<0?C.c.d2(x,s.d):w+d
if(v<0||v>=x.length)return
u=this.IY(x[v])
u.by()
t=u.e
if(t!=null)B.qK(t,0.5,C.eF,C.bh,C.u)},
n(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g="Todas las eras",f=i.a
f.toString
x=f.e
w=x.a
v=B.b3(w)===C.D
u=B.b3(w)===C.D||B.b3(w)===C.A
t=x.b
s=x.gd8()
r=x.gd3()
q=v?D.aGq:new B.j(s,20)
p=q.a
o=v?10:18*r
w=A.zr(d,f.d)
w=B.b1(B.ak(h,h,h,new A.fN(g,w.Ac(v?26:30,1.2),!1,!1,h),!1,h,h,h,!1,h,!1,h,h,!0,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h),1)
n=v?24:26
m=y.p
l=B.ar(B.a([w,new A.afa(f.r,n,h)],m),C.r,C.f,C.i,0,h)
n=t.a+p
if(u)f=v?6:0
else f=x.gajL()
w=u?10:0
k=t.c+p
j=v?8:16*r
return B.zB(!1,B.ak(h,h,h,B.hV(new A.F8(B.S(B.a([new B.Y(new B.O(n+f,t.b+w,k,0),l,h),B.b1(i.b34(new B.O(n-3,o-3,k-3,t.d+q.b-3),j-6),1)],m),C.y,h,C.f,C.i,0,C.k),h),D.Au,!0),!0,h,h,h,!1,h,!0,h,h,h,h,h,h,h,h,h,h,h,h,g,h,h,h,h,h,h,!0,h,h,h,h,h,h,h,h,h,h,h,h,h,!0,h,h,h,h,h,h,h,h,h),h,!0,h,i.d,h,i.gaGD(),h)},
b34(d,e){return B.bo(new A.baK(this,d,e))}}
A.bbx.prototype={}
A.If.prototype={
n(a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0={}
a0.a=null
x=e.d
w=x.b
v=x.e
a0.a=v
u=B.P(a1,C.B,y.l).w.ax
t=x.a.a
s=B.aV(t[5])
r=x.d/0.84
q=v?4:t[6]*w
p=new A.b5s(a0)
o=e.c
n=o.cy
if(n==null)n=o.CW
m=B.a([o.ga1D().A(0.72),o.ga1D().A(0)],y.W)
l=e.e?B.cG(C.l,2):d
k=a0.a
j=k?C.r:C.q
i=t[8]
h=e.f&&!u?1.08:1
g=u?C.u:C.cp
h=B.b1(new B.Y(new B.O(0,i*w,0,0),B.G4(C.P,B.yI(C.P,new A.EX("assets/eras/g"+C.e.ff(""+o.as,3,"0")+".webp",r,d),C.h7,g,h),r,r,r,r),d),1)
g=t[3]*w
i=k?q:q/2
t=t[1]
k=k?C.r:C.q
f=x.f.h(0,o)
f.toString
f=p.$4(o.c,f,x.w,1)
if(a0.a)a0=A.cf2(o)
else a0=o.a==="hoy"?"Aqu\xed y ahora":"Hace "+A.KR(o.y)
o=y.p
return new B.Y(C.BI,new B.be(new B.at(d,d,d,s,d,new B.ci(C.a8,C.ab,C.m,n,D.aqZ,d),C.x),C.X,new B.be(new B.at(d,d,l,s,d,new B.hg(D.y1,1,C.m,d,0,m,D.auq,new A.ar3(D.y1)),C.x),C.X,B.S(B.a([h,new B.Y(new B.O(q,g,i,t*w),B.S(B.a([f,p.$4(a0,x.r,x.x,-1)],o),k,d,C.f,C.i,g,C.k),d)],o),j,d,C.f,C.i,0,C.k),d),d),d)}}
A.afa.prototype={
n(d){return B.bW(new A.b6f(this),null,"Cerrar",44,null,!1,this.c,24,C.aj,null)}}
A.a1f.prototype={
ap(){this.aM()
$.cp.cv$.a.R(0,this.gdh())},
i(){$.cp.cv$.a.O(0,this.gdh())
this.al()}}
A.F8.prototype={
n(d){return B.f7(this.c,null,$.bZ6())}}
A.aGa.prototype={
ayL(a2,a3,a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null,a1=a5.r
a1.toString
x=Math.ceil(Math.max(0.45,3*Math.max(a3.a,a3.b))*a1*a4)
w=B.a([],y.eg)
for(v=a2.length,u=d.a,t=2*x,s=0,r=0,q=0,p=0,o=0;o<a2.length;a2.length===v||(0,B.p)(a2),++o,s=h){n=a2[o]
m=n.a
l=new B.e9(new B.d4(n.b,a0,a0,C.ar,a0,a0,a0,a0,a0,a0,a5),C.ae,C.Z,new B.fO(1),a0,a0,a0,a0,C.al,a0)
l.cY()
w.push(l)
n=C.b.G(m.a*a4,1)
k=C.b.G(m.b*a4,1)
j=C.b.bZ(l.b.c*a4)+1+t
i=C.b.bZ(l.b.a.c.gb2()*a4)+1+t
if(s>0&&s+j>2048){r+=q
s=0
q=0}h=s+j
n=-(x+n)/a4
k=-(x+k)/a4
g=l.b
u.push(new B.amH(new B.i(s,r,h,r+i),new B.y(g.c,g.a.c.gb2()),new B.i(n,k,n+j/a4,k+i/a4)))
q=Math.max(q,i)
p=Math.max(p,h)}f=new A.aGc(d,a4,w)
e=new B.y(p,r+q)
v=A.bP0(e,f)
d.b!==$&&B.aT()
d.b=v
a1=A.bP0(e.a4(0,0.25),new A.aGb(e,a3,a1,a4,f))
d.c!==$&&B.aT()
d.c=a1
for(a1=w.length,o=0;o<w.length;w.length===a1||(0,B.p)(w),++o)w[o].i()},
NB(d,e,f,g){var x,w,v,u,t,s,r,q={}
q.a=null
x=this.a[e]
w=x.a
q.a=x.c
q=new A.aGd(q,d)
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
A.P_.prototype={
Tp(){var x=this
if(x.y||x.z)return
x.y=!0
$.c9.ok$.push(new A.aJa(x))},
i(){this.z=!0
this.bz()}}
A.n7.prototype={
aW(d){var x=new A.Xc(this.e,null,new B.bi(),B.aC())
x.aU()
x.sbe(null)
return x},
b4(d,e){var x=this.e
y.gP.a(e).sb4l(x)
return x}}
A.Xc.prototype={
sb4l(d){var x=this,w=x.K
if(d===w)return
if(w.x.O(0,x))w.Tp()
x.K=d
x.aV()},
a1(d,e){var x
this.hE(d,e)
x=this.K
x.x.R(0,this)
x.Tp()},
aF(){var x=this.K
if(x.x.O(0,this))x.Tp()
this.lw()}}
A.a7t.prototype={
anR(){var x,w,v=this,u=v.f
if(u.length===0||v.ay)return
if(v.at!=null){x=v.ax
w=C.c.gc6(u).at
w.toString
w=x!==w
x=w}else x=!0
if(x)v.at=v.aOA(C.c.gc6(u))
v.ay=v.at!=null
$.a9.ok$.push(new A.aJd(v))},
aOA(d){var x,w,v,u,t,s,r,q,p,o=d.at
o.toString
if(o<=0)return null
x=d.ax
x.toString
w=o+x/2
o=d.Q
o.toString
v=o+x
for(o=this.as,x=o.length,u=null,t=null,s=0,r=0;r<o.length;o.length===x||(0,B.p)(o),++r){q=o[r]
p=this.Wh(q,d)
if(p==null)continue
if(p<w){if(p>=s){s=p
u=q}}else if(p<v){v=p
t=q}}return new B.amm(t,u,(w-s)/(v-s))},
Wh(d,e){var x,w=$.a9.aC$.x.h(0,d),v=w==null?null:w.gae()
if(v==null)return null
x=B.wP(v)
x.toString
w=e.at
w.toString
return w+v.b9(x).a1z().a[1]},
aXq(d,e,f){var x,w,v,u,t,s,r,q=this
if(!q.ay)return
q.ay=!1
x=q.at
w=x.b
v=x.a
u=x.c
t=w==null?0:q.Wh(w,d)
if(v==null){s=d.ax
s.toString
r=f+s}else r=q.Wh(v,d)
if(t==null||r==null)return
s=d.ax
s.toString
q.ax=d.at=C.b.t(t+(r-t)*u-s/2,e,f)
$.a9.ok$.push(new A.aJc(q))},
Lo(d,e,f){var x=$.ag()
x=new A.aiw(this,C.iS,d,e,!0,null,new B.aZ(!1,x,y.d_),x)
x.GP(e,null,!0,f,d)
x.GQ(e,null,0,!0,f,d)
return x}}
A.aiw.prototype={
pl(d,e){this.T.aXq(this,d,e)
return this.a3E(d,e)}}
A.bn6.prototype={
bff(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=$.n(),h=B.a([],y.v)
for(x=j.a,w=x.length,v=0,u=0,t=0,s=0,r="";j.acQ();){q=j.b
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
q=p}else if(r.length===0||r==="Z"||r==="z")throw B.u(B.cV("N\xfamero sin orden",x,q))
m=r.charCodeAt(0)>=97
l=m?v:0
k=m?u:0
if("M"===r||"m"===r){v=l+j.nP()
u=k+j.nP()
h.push(new B.ap(v,u))
r=m?"l":"L"
s=u
t=v
continue}if("L"===r||"l"===r){v=l+j.nP()
u=k+j.nP()
h.push(new B.a7(v,u))
continue}if("C"===r||"c"===r){q=j.nP()
p=j.nP()
o=j.nP()
n=j.nP()
v=l+j.nP()
u=k+j.nP()
h.push(new B.cQ(l+q,k+p,l+o,k+n,v,u))
continue}if("Z"===r||"z"===r){h.push(new B.bD())
u=s
v=t
continue}throw B.u(B.cV("Orden desconocida: "+r,x,q-1))}return new B.ac(i.r,C.o,null,null,h)},
glB(){var x=this.b,w=this.a
return x<w.length?w.charCodeAt(x):0},
gaAM(){return this.glB()>=48&&this.glB()<=57},
acQ(){var x,w,v,u=this.a,t=u.length
for(;;){x=this.b
w=x<t
v=!0
if((w?u.charCodeAt(x):0)!==32)if((w?u.charCodeAt(x):0)!==44)if((w?u.charCodeAt(x):0)>=9)v=(w?u.charCodeAt(x):0)<=13
else v=!1
if(!v)break
this.b=x+1}return w},
nP(){var x,w,v,u,t,s,r,q,p,o=this,n={}
o.acQ()
x=o.b
w=o.glB()
if(o.glB()===43||o.glB()===45)++o.b
n.a=n.b=0
v=new A.bn7(n,o)
u=o.a
t=u.length
for(;;){s=o.b
r=s<t
if((r?u.charCodeAt(s):0)>=48)s=(r?u.charCodeAt(s):0)<=57
else s=!1
if(!s)break
v.$0()}q=0
if(o.glB()===46){++o.b
for(;;){s=o.b
r=s<t
if((r?u.charCodeAt(s):0)>=48)s=(r?u.charCodeAt(s):0)<=57
else s=!1
if(!s)break
v.$0();++q}}if(n.a===0)throw B.u(B.cV("Falta un n\xfamero",u,x))
p=o.aGW()-q
if(p<0)n.b=n.b/Math.pow(10,-p)
if(p>0)n.b=n.b*Math.pow(10,p)
u=n.b
return w===45?-u:u},
aGW(){var x,w,v,u,t,s,r,q=this
if(q.glB()!==101&&q.glB()!==69)return 0;++q.b
x=q.glB()
if(q.glB()===43||q.glB()===45)++q.b
if(!q.gaAM())throw B.u(B.cV("Exponente sin cifras",q.a,q.b))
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
A.ab7.prototype={
n(d){var x=null
return B.aF(C.E,B.a([new B.cB(B.bs(x,x,x,new A.as0(this.c,this.e,x),C.M),x),new B.hv(new A.aW9(this),1.3,x)],y.p),C.p,C.am,x)}}
A.as0.prototype={
a1(d,e){var x,w,v,u,t,s=this,r=null,q=s.b,p=q.length>=3,o=r,n=r
if(p){x=q[0]
o=q[1]
n=q[2]}else x=r
if(!p)throw B.u(B.aG("Pattern matching error"))
p=e.a
w=e.b
v=0+p
u=0+w
d.a.clipRect(B.bb(new B.i(0,0,v,u)),$.dj()[1],!0)
$.n()
t=B.o()
t.saf(B.bw(C.j,new B.c(0,w),B.a([x,o,n,D.zS],y.W),D.vh,C.m,r))
d.b8(new B.i(0,0,v,u),t)
s.aYT(d,e)
s.aUk(d,p,s.c*1.3)},
aYT(d,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this.c*0.46,f=a0.b,e=f-g
for(x=B.bd(D.axw,0,y.ga),w=J.a3(x.a),x=x.b,v=new B.b4(w,x),u=d.a,t=a0.a+8,s=y.v;v.p();){r=v.c
r=r>=0?new B.j(x+r,w.gC()):B.V(B.ay())
q=r.a
p=r.b
o=p.a
n=p.c
r=$.n()
m=B.a([],s)
l=new B.ac(r.r,C.o,null,null,m)
m.push(new B.ap(0,f))
for(r=q*2,k=0;k<t;k+=8){j=k*n
j=new B.a7(k,e+g*(o+0.07*Math.sin(j+r)+0.035*Math.sin(j*3.1+q)))
m.push(j)
i=l.f
if(i!=null)j.aw(i)
j=l.e
if(j!=null)j.a.delete()
l.e=null}r=new B.a7(t,f)
m.push(r)
m=l.f
if(m!=null)r.aw(m)
r=l.e
if(r!=null)r.a.delete()
l.e=null
$.n()
r=new B.b5(C.L,C.O,C.R,C.S,C.N)
r.r=C.rM.A(p.b).gl()
h=r.Z()
r=l.e
u.drawPath((r==null?l.e=new B.c5(l.gbv().a.snapshot()):r).a,h)
h.delete()}},
aUk(a1,a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=Math.cos(0.19198621771937624),h=Math.sin(0.19198621771937624),g=B.a([],y.n),f=y.Y,e=B.a([],f),d=B.a([],f),a0=a2*i+a3*h
for(x=0;x<a0;x+=210)for(w=0;w<5;++w){v=D.E8[w].a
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
C.c.E(d,B.a([n,v,m,v,m,n+3],f))}}f=new Float32Array(B.dx(g))
v=new Int32Array(B.dx(e))
m=new Uint16Array(B.dx(d))
$.n()
j=B.jz(C.cW,f,v,m,null)
a1.fc(j,C.cZ,B.o())
j.i()},
b_(d){return d.b!==this.b||d.c!==this.c}}
A.apO.prototype={
a1(d,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=a0.a
if(e!==f.e){f.e=e
e=B.a([],y.Z)
for(x=0;x<2;++x)e.push(f.aYS(D.Ew[x].c))
f.f=e}e=f.c
if(e.f.length!==0){e=e.gbf().at
e.toString
w=e}else w=0
for(e=B.bd(D.Ew,0,y.gY),v=J.a3(e.a),e=e.b,u=new B.b4(v,e),t=d.a,s=f.b;u.p();){r=u.c
r=r>=0?new B.j(e+r,v.gC()):B.V(B.ay())
q=r.a
p=r.b
o=p.c
n=p.b
m=s.gl()*p.a
for(r=o.a,l=o.b,x=0;x<3;++x){k=D.asr[x].a
j=k[0]
i=k[1]
h=k[2]
k=C.b.G(j.a+m*k[3],r)
g=C.b.G(j.b+m-w,l)
J.aj(t.save())
t.translate(k-r,w+g-l)
g=f.f[q]
$.n()
k=new B.b5(C.L,C.O,C.R,C.S,C.N)
k.r=C.l.A(n*h).gl()
k.d=C.a7
k.c=i*2
d.DJ(D.aF7,g,k)
t.restore()}}},
aYS(d){var x,w,v,u,t,s,r=y.n,q=B.a([],r)
for(x=d.b,w=this.d+x*2,v=d.a,u=v*2,t=0;t<w;t+=x)for(s=0;s<this.e+u;s+=v)C.c.E(q,B.a([s,t],r))
return new Float32Array(B.dx(q))},
b_(d){return d.d!==this.d||d.c!==this.c||d.b!==this.b}}
A.aba.prototype={
aW(d){var x=new A.a_c(this,new B.bi(),B.aC())
x.aU()
return x},
b4(d,e){y.ec.a(e)
e.B=this
e.aV()
return e}}
A.a_c.prototype={
gjA(){return!0},
cL(d){return new B.y(B.Q(1/0,d.a,d.b),B.Q(1/0,d.c,d.d))},
a1(b1,b2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8=this,a9="RenderBox was not laid out: ",b0=B.a([],y.x)
for(x=a8.B.r,w=x.length,v=0;v<x.length;x.length===w||(0,B.p)(x),++v){u=x[v]
t=$.a9.aC$.x.h(0,u)
s=t==null?null:t.gae()
if(s instanceof B.R){t=B.c4(s.b9(a8),C.j)
r=s.fy
if(r==null)r=B.V(B.aG(a9+B.U(s).m(0)+"#"+B.bH(s)))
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
q=q.j("ei<1>")
j=y.G
i=1
h=0
for(;;){if(i>0){g=a8.fy
g=h<(g==null?B.V(B.aG(a9+B.U(a8).m(0)+"#"+B.bH(a8))):g).b}else g=!1
if(!g)break
g=a8.fy
f=C.b.t(h/(g==null?B.V(B.aG(a9+B.U(a8).m(0)+"#"+B.bH(a8))):g).b,0,1)
if(f<0.34)e=0
else e=f<0.72?1:2
g=new B.ei(o,0,3,q)
g.jE(o,0,3,k)
g=B.a4(g,j)
g.push(D.zS)
d=g[e]
a0=e+1
g=g[a0]
a1=D.vh[e]
a1=B.K(d,g,(f-a1)/(D.vh[a0]-a1))
a1.toString
a2=C.b.t(1-h/r,0,1)
a1=B.K(a1,C.l,C.c.ga8(D.E8).a[2]*a2)
a1.toString
i=a8.b2S(a1)
for(g=h!==0,d=t+h,a3=0;a3<=20;++a3){a0=a8.fy
a4=(a0==null?B.V(B.aG(a9+B.U(a8).m(0)+"#"+B.bH(a8))):a0).a*a3/20
a5=m.length
n.push(w+a4)
n.push(d)
m.push(o[2].A(i*a8.aYU(b0,a4,h)).M())
if(!g||a3===0)continue
a6=a5-20-1
a0=a5-1
C.c.E(l,B.a([a6-1,a6,a0,a6,a0,a5],x))}h+=36}b0=new Float32Array(B.dx(n))
x=new Int32Array(B.dx(m))
w=new Uint16Array(B.dx(l))
$.n()
a7=B.jz(C.cW,b0,x,w,null)
b1.gbQ().fc(a7,C.cZ,B.o())
a7.i()},
aYU(d,e,f){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.B.f
for(x=d.length,w=1,v=0;v<d.length;d.length===x||(0,B.p)(d),++v){u=d[v]
t=n.fy
if(t==null)t=B.V(B.aG("RenderBox was not laid out: "+B.U(n).m(0)+"#"+B.bH(n)))
s=u.c
r=t.a-s<m?0:e-s
q=Math.max(u.b-f,f-u.d)
p=1-Math.pow(C.b.t(r/m,0,1),2)
o=1-Math.pow(C.b.t(q/m,0,1),2)
w*=1-p*p*(o*o)}return 1-w},
b2S(d){var x,w,v,u,t,s=this.B.d[2],r=(C.n.rt()+0.05)/4.5,q=new A.bre(d,s)
if(q.$1(0)<=r)return 0
for(x=0,w=1,v=0;v<8;++v){u=(x+w)/2
t=q.$1(u)>r?new B.j(u,w):new B.j(x,u)
x=t.a
w=t.b}return w*0.56}}
A.abb.prototype={
n(d){return new A.VH(this,new B.au(this.c.a,y.O))}}
A.VH.prototype={
Y(){return A.c9I()}}
A.VI.prototype={
gabY(){var x,w,v,u,t,s=this,r=s.d
if(r===$){x=B.C(y.aU,y.U)
for(w=y.z,v=0;v<4;++v)x.q(0,D.uY[v],new B.bk(null,w))
for(u=s.a.c.c.p3,t=u.length,v=0;v<u.length;u.length===t||(0,B.p)(u),++v)x.q(0,u[v],new B.bk(null,w))
s.d!==$&&B.af()
s.d=x
r=x}return r},
ga7E(){var x,w,v,u,t,s=this,r=s.f
if(r===$){x=B.C(y.T,y.U)
for(w=s.a.c.c.p3,v=w.length,u=y.z,t=0;t<w.length;w.length===v||(0,B.p)(w),++t)x.q(0,w[t],new B.bk(null,u))
s.f!==$&&B.af()
s.f=x
r=x}return r},
gCs(){var x,w,v,u=this,t=u.r
if(t===$){x=u.gabY()
x=B.a4(new B.ax(x,B.I(x).j("ax<2>")),y.U)
w=u.ga7E()
C.c.E(x,new B.ax(w,B.I(w).j("ax<2>")))
v=A.bPA(x)
u.r!==$&&B.af()
u.r=v
t=v}return t},
ap(){var x=this
x.aM()
x.gCs().a_(x.gaYV())
$.a9.ok$.push(new A.b7S(x))},
aR(d){var x,w,v
this.aZ(d)
x=d.c.f
w=x.a
w=x.b.aQ(new B.i(0,0,0+w.a,0+w.b))
x=this.a.c.f
v=x.a
v=x.b.aQ(new B.i(0,0,0+v.a,0+v.b))
if(w.c-w.a!==v.c-v.a)this.gCs().anR()},
aYW(){var x,w=this,v=w.gCs().gbf().at
v.toString
x=v>16
if(x===w.w)return
w.w=x
w.a.c.w.$1(x)},
i(){this.gCs().i()
this.al()},
n(d){var x,w,v,u,t,s,r=this,q=null,p=r.a.c,o=p.c,n=p.f,m=d.ag(y.w).f.a.CW,l=n.a,k=l.b,j=C.c.gX(m),i=r.gCs(),h=B.e8(0,new A.ab7(m,i,k,q),q,0,0,0),g=B.b3(l)===C.D?200:400,f=r.e,e=B.a4(new B.ax(f,B.I(f).j("ax<2>")),y.U)
g=B.e8(0,new A.aba(m,k,g,e,q),q,0,0,0)
e=n.ghC()
x=n.ghC()
l=B.b3(l)===C.D||B.b3(l)===C.A?78:104
w=y.p
l=B.a([new B.a8(q,e.b-Math.min(x.b,l),q,q)],w)
for(v=0;v<4;++v){u=D.uY[v]
t=A.cbc(o,u)
if(t!=null){e=r.gabY()
x=e.h(0,u)
l.push(new A.asn(t,r.a.c,e,r.ga7E(),f,x))}}s=r.a.c.d
if(s!=null)l.push(B.cy(B.cn(q,s,C.v,D.Ue,q,q,q,q,q,C.lP,q,q,q),q,q))
l.push(new B.a8(q,k*0.34,q,q))
return B.hV(new A.F8(B.dw(new B.cB(B.aF(C.E,B.a([h,g,B.S(l,C.y,q,C.f,C.i,0,C.k)],w),C.p,C.a6,q),q),C.p,i,C.a1,q,q,C.rE,q,!1,C.a_),q),j,!0)}}
A.bxE.prototype={}
A.asn.prototype={
n(c2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=this,b0=null,b1=a9.d,b2=b1.f,b3=b2.a,b4=B.b3(b3)===C.D,b5=b2.b,b6=b3.a,b7=b3.b,b8=0+b6,b9=0+b7,c0=b5.aQ(new B.i(0,0,b8,b9)),c1=b2.ghC()
if(B.b3(b3)===C.D){x=b5.aQ(new B.i(0,0,b8,b9))
w=b2.gd8()
b9=b5.aQ(new B.i(0,0,b8,b9))
v=new B.YJ(x.a+w,Math.min(620,b9.c-b9.a-2*b2.gd8()))}else{x=b5.aQ(new B.i(0,0,b8,b9))
w=b2.gd8()
b9=b5.aQ(new B.i(0,0,b8,b9))
v=new B.YJ(x.a+w,Math.min(420,(b9.c-b9.a)*0.38))}b5=a9.c
u=b5.c
b8=B.al(c2,C.w)
b8=b8==null?b0:b8.gah()
t=(b8==null?C.t:b8).a0(17)/17
s=b6-c1.gd7()
r=b4||s<=400?1:C.b.t(Math.max(2,C.b.b7(s,340)),1,Math.max(1,u.length))
q=s/r
p=b4?41:75
b6=B.a([],y.n)
for(o=0;o<r;++o)b6.push(C.h.G(o,2)*90)
b8=B.a([],y.e8)
for(b9=y.gf,o=0;o<r;++o)b8.push(B.a([],b9))
for(b9=B.bd(u,0,y.T),x=J.a3(b9.a),b9=b9.b,w=new B.b4(x,b9),n=43*t,m=128*t,b1=b1.e.b,l=q-26,k=c0.c-c0.a,j=(k-60)*0.88;w.p();){i=w.c
i=i>=0?new B.j(b9+i,x.gC()):B.V(B.ay())
h=i.a
g=i.b
i=b4?j:l
f=B.b3(b3)===C.D
e=b1.h(0,g.z)
e.toString
d=A.au2(g,e,1)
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
a3=C.c.d2(b6,C.c.bx(b6,C.d_))
b6[a3]=b6[a3]+(e+n+p)
a4=b8[a3]
a5=Math.min(q,Math.max(i,m))
a6=b4?C.h.G(h,2):C.b.G(h*0.618+0.2,1)
a4.push(new B.an7([g,new B.y(i,e),a6,h,a5]))}a3=new A.bxG(a9,p)
b1=b2.ghC()
b3=B.b3(b3)===C.D||B.b3(b3)===C.A?78:104
a7=Math.min(b1.b,b3)
b3=b5.b
b1=b3==null?b0:b3.c.length!==0
b3=a9.r.h(0,b5.a)
a8=new A.asl(b5,C.b.t(k*0.046,32,56),b3)
b3=u.length===0
b5=b3?0.3:0.62
b6=c1.a
if(b4){b9=b3?90:20
if(b3)b1=0
else b1=b1===!0?13:26
b3=B.a([new B.b8(C.aF,b0,b0,new B.a8(v.b,b0,a8,b0),b0)],y.p)
C.c.E(b3,new B.aq(b8,a3,y.dZ))
b1=new B.Y(new B.O(b6,a7,c1.c,b9),B.S(b3,C.y,b0,C.f,C.i,b1,C.k),b0)}else{b1=B.a([B.cn(C.aF,new B.a8(v.b,b0,a8,b0),C.v,b0,b0,b0,b0,b0,b0,new B.O(v.a,a7,0,90),b0,b0,b6)],y.p)
for(b3=B.bd(b8,0,y.al),b6=J.a3(b3.a),b3=b3.b,b8=new B.b4(b6,b3),b9=a7-8;b8.p();){x=b8.c
x=x>=0?new B.j(b3+x,b6.gC()):B.V(B.ay())
w=C.h.G(x.a,2)
b1.push(B.cn(b0,a3.$1(x.b),C.v,b0,b0,b0,b0,b0,b0,new B.O(0,b9+w*90,0,20),b0,b0,q))}b1=B.ar(b1,C.q,C.f,C.i,0,b0)}return new B.bu(new B.a6(0,1/0,b7*b5,1/0),b1,b0)}}
A.asl.prototype={
n(d){var x,w,v,u,t=null,s=d.ag(y.w).f,r=this.c,q=D.azj.h(0,r.a)
q.toString
x=y.p
q=B.a([B.ak(t,t,t,new A.fN(q,s.FB(this.d).fa(C.n,D.avc),!1,!0,t),!1,t,t,t,!1,t,!1,t,t,!0,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t)],x)
w=r.b
if(w instanceof A.zm){v=w.b
u=w.c
C.c.E(q,B.a([C.cj,B.w(v,t,t,t,t,t,s.A6(16),t,t,t,t),new A.xk(u,C.n,t)],x))}return B.MH(B.S(q,C.q,t,C.f,C.I,0,C.k),D.b0A,t)}}
A.aq9.prototype={
n(d){var x,w,v,u,t,s=null,r={}
r.a=r.b=r.c=r.d=null
x=this.c.a
r.d=x[3]
w=r.c=x[0]
r.b=x[1]
r.a=x[4]
v=d.ag(y.w).f
x=this.d.e.b.h(0,w.z)
x.toString
u=A.a2n(w.ax)
t=B.bW(new A.bto(r,u,v,x),s,w.c+", "+u,44,s,!1,new A.btp(r,this),16,C.aj,s)
if(B.P(d,C.B,y.l).w.ax)return t
return new B.hv(new A.btq(r,t),1.3,s)}}
A.ahR.prototype={
aW(d){var x=new A.ahS(this.e,null,new B.bi(),B.aC())
x.aU()
x.sbe(null)
return x},
b4(d,e){var x=this.e
e.sbbT(x)
return x}}
A.ahS.prototype={
sbbT(d){if(d===this.K)return
this.K=d
this.aV()},
a1(d,e){var x,w,v,u,t=this
if(t.K){x=d.gbQ()
w=t.gD()
v=e.a
u=e.b
x.dz(new B.i(v,u,v+w.a,u+w.b).bw(21),$.c_E())
t.hE(d,e)
d.gbQ().a.restore()}t.hE(d,e)}}
A.Ib.prototype={
aW(d){var x=new A.adQ(this.e,this.f,this.r,null,new B.bi(),B.aC())
x.aU()
x.sbe(null)
return x},
b4(d,e){e.sash(this.e)
e.ad=this.f
e.aK=this.r
return e}}
A.adQ.prototype={
sash(d){var x=this,w=x.K
if(d===w)return
if(x.y!=null)w.U(x.gdl())
x.K=d
if(x.y!=null)d.a_(x.gdl())
x.aV()},
gVV(){var x=C.b.G((this.K.gl()+this.aK)/this.ad,2),w=B.eE(D.aCY,D.aBx,C.e2.aq(x>1?2-x:x))
w.toString
return w},
aL(d){this.oU(d)
this.K.a_(this.gdl())},
aF(){this.K.U(this.gdl())
this.lw()},
a1(d,e){return this.hE(d,e.V(0,this.gVV()))},
dO(d,e){var x=this.gVV()
e.eu(x.a,x.b,0,1)},
dn(d,e){return d.l_(new A.b2a(this),this.gVV(),e)}}
A.abL.prototype={
n(d){var x,w,v,u,t,s,r=this,q=null,p=d.ag(y.w).f,o=B.b3(r.e.a)===C.D,n=B.a([],y.b)
for(x=r.c.p3,w=x.length,v=r.d.b,u=0;u<x.length;x.length===w||(0,B.p)(x),++u){t=x[u]
if(t.ax!=null&&v.h(0,t.z)!=null)n.push(t)}C.c.cn(n,new A.aYM())
w=B.a([],y.s)
for(v=x.length,u=0;u<x.length;x.length===v||(0,B.p)(x),++u){t=x[u]
if(t.ax==null)w.push(t.c)}if(o)s=0
else{x=B.al(d,C.w)
x=x==null?q:x.gah()
s=170*C.b.t((x==null?C.t:x).a0(10),10,17)/10}x=B.aV(22)
v=o?D.aaA:D.abd
return new B.be(new B.at(q,q,q,x,q,new B.ci(C.a8,C.ab,C.m,p.a.CW,C.hp,q),C.x),C.X,new B.Y(v,B.bo(new A.aYN(r,o,s,n,w,p)),q),q)}}
A.aoo.prototype={
n(d){var x,w,v,u,t=this,s=null,r=d.ag(y.w).f,q=t.w,p=q==null,o=t.c,n=o.ax,m=p?A.fF(n,2)+" m":A.a2n(n)
n=o.c
x=y.p
w=B.S(B.a([new A.fN(n,r.Pd(18,C.Y).ep(D.Ex),!1,!1,s),B.w(m,s,s,s,s,s,r.qj(13,D.Zh).ep(D.Ex),s,s,s,s)],x),C.q,s,C.f,C.I,0,C.k)
v=new A.pD(o,t.d,t.e,s)
o=t.f
u=new A.bp4(t,o===0?B.S(B.a([w,v],x),C.q,s,C.f,C.I,4,C.k):B.ar(B.a([new B.a8(o,s,w,s),v],x),C.r,C.f,C.i,16,s))
A:{if(!p){q=B.bW(new A.bp2(u),s,n+", "+m,44,s,!1,q,8,C.aj,s)
break A}q=u.$1(!1)
q=new B.kb(q,s)
break A}return q}}
A.a3l.prototype={
n(d){var x,w,v,u,t,s,r=null,q=this.c,p=q.ax,o=this.d.b,n=o.h(0,q.z),m=o.h(0,"humano")
if(p==null||n==null||m==null)return C.a9
x=p<0.25
w=x?"junto a una moneda de 1 \u20ac":"junto a una persona"
o=d.ag(y.D)
if(o==null)o=C.de
v=o.w.bn(d.ag(y.w).f.oJ(13,D.Zv,C.bi))
u=A.au2(q,n,p)
t=x?D.aWs:A.au2(D.nv,m,1.75)
q=B.al(d,C.w)
q=q==null?r:q.gah()
s=A.KK(w,v,1/0,q==null?C.t:q,!1).a.a
return B.ak(r,r,r,new B.ck(!0,B.bo(new A.awr(this,s<=170,u,t,w,v,x,m,n,s)),r),!0,r,r,r,!1,r,!1,r,r,r,r,r,r,r,!0,r,r,r,r,"Tama\xf1o comparado, "+w,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},
a4b(d){return new B.y(d.a/0.96,d.b/0.94)}}
A.afb.prototype={
n(d){var x=this.c
return B.jT(new B.be(D.UC,C.X,B.cy(B.jT(D.a8W,x*0.7),null,null),null),x)}}
A.xj.prototype={
Y(){return new A.apz(new B.bk(null,y.z))},
ie(d,e){return this.d.$2(d,e)}}
A.apz.prototype={
ag0(d){var x,w=this,v=Math.max(d.gfB()-d.gle(),0)>1,u=Math.max(d.gld()-d.gfB(),0)>1,t=d.b
t.toString
x=t>1
if(v!==w.e||u!==w.f||x!==w.r)w.P(new A.brV(w,v,u,x))
return!0},
n(d){var x,w=this
w.a.toString
x=new B.ee(new A.brW(w),new B.ee(new A.brX(w),B.x_(B.je(d).Y9(B.oF(C.vf,y.bN),!1),B.bo(new A.brY(w,!1))),null,y.bT),w.d,y.c)
if(!w.r)return x
return B.Bu(C.fY,x,new A.brZ(w,!1,new A.bs_()))}}
A.j3.prototype={
W(){return"Chapter."+this.b}}
A.a3J.prototype={
n(d){var x,w,v,u,t,s,r=this,q=null,p=r.f,o=p.a,n=p.b.aQ(new B.i(0,0,0+o.a,0+o.b)),m=n.c-n.a
p=C.b.t((n.d-n.b)*0.11,54,110)
x=r.c
A:{if(D.le===x){w=d.ag(y.w).f
v=r.d
u=B.ak(q,q,q,new A.fN(v.b,w.Og(C.b.t(m*0.056,42,76),0.98),!1,!0,q),!1,q,q,q,!1,q,!1,q,q,!0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
t=B.w(v.d,q,q,q,q,q,w.oJ(15,w.a.ay,C.bi),q,q,q,q)
v=B.a([u,C.cG,t,C.b8,new A.fN(v.e,w.Ac(B.b3(o)===C.D?21:25,1.22),!1,!1,q),C.cH,new A.mi(new A.hI(v.f,q,q,D.ew),q),new A.VJ(v.r,r.r===C.W,r.w)],y.p)
o=v
break A}if(D.rC===x){o=r.b0g(d)
break A}w=d.ag(y.w).f
n=r.b0f()
s=n.b
o=B.a([B.ak(q,q,q,new A.fN(n.a,w.Og(C.b.t(m*0.03,28,40),1.05),!1,!0,q),!1,q,q,q,!1,q,!1,q,q,!0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),C.bI],y.p)
if(s.length===0)o.push(D.aAm)
else C.c.E(o,s)
break A}return new B.Y(new B.O(0,0,0,p),B.S(o,C.q,q,C.f,C.i,0,C.k),q)},
b0f(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0=new A.axo(),a1=e.c
if(D.el===a1){x=e.d
w=x.fr.e
v=w==null
u=v?d:w.a
x=B.a4(a0.$1(x.fx),y.k)
if(!v&&u!=null)x.push(new A.mi(new A.hI(w.d,"El d\xeda duraba "+A.fF(u,1)+" horas",d,w.e),d))
return new B.j("El mapa",x)}if(D.em===a1){x=e.d
t=x.fr
s=t.b
v=B.a([],y._)
r=A.by_("Temperatura media",t.a,15,D.aLS,A.cg1())
if(r!=null)v.push(r)
r=s==null?d:s.c
r=A.by_("CO\u2082 en el aire",s,425,new B.j(0,Math.max(3000,(r==null?0:r)*1.05)),A.cfZ())
if(r!=null)v.push(r)
r=A.by_("Ox\xedgeno en el aire",t.c,20.9,D.aGc,A.cg_())
if(r!=null)v.push(r)
v=B.a([new A.UV(v,d)],y.p)
C.c.E(v,a0.$1(x.go))
v.push(new A.mi(new A.hI(x.gz0()?"Los colores sobre el mar son la temperatura media del a\xf1o, la del aire en superficie, seg\xfan un modelo: Scotese y otros, 2021.":"Para esta \xe9poca no hay un mapa de la temperatura del aire, y por eso el globo no la pinta.",d,d,D.ew),d))
return new B.j("El aire y el calor",v)}if(D.fg===a1){x=B.a([],y.p)
v=e.d
t=v.k4
if(t instanceof A.hI)x.push(new A.mi(new A.hI(t.a,d,d,t.d),d))
q=A.by_("Nivel del mar",v.fr.d,0,D.aLM,A.cg0())
if(q!=null)x.push(new A.UV(B.a([q],y._),d))
return new B.j("El hielo y la altura del mar",x)}if(D.dI===a1){x=e.d
v=B.a4(a0.$1(x.fy),y.k)
p=x.ok
o=d
n=d
r=!1
if(p instanceof A.hI){m=p.b
o=p.a
n=p.d
x=D.aTx.v(0,x.a)}else{x=r
m=d}if(x){x=B.a([],y.p)
if(m!=null)x.push(new A.D6(m,d))
x.push(new A.mi(new A.hI(o,d,d,n),d))
C.c.E(v,x)}return new B.j("El mar por dentro",v)}if(D.eR===a1){x=e.d
v=x.k1
r=v.length===0?"Lo verde":"Lo verde y la tierra firme"
x=B.a4(a0.$1(x.id),y.k)
if(v.length!==0){l=B.a([D.b71],y.p)
C.c.E(l,a0.$1(v))
C.c.E(x,l)}return new B.j(r,x)}if(D.fh===a1)return new B.j("Lo que lo cambi\xf3 todo",a0.$1(e.d.k2))
if(D.eS===a1){x=y.p
v=B.a([],x)
r=e.d
l=r.p1
if(l.length!==0)v.push(D.aAn)
for(l=B.bd(l,0,y.bP),k=J.a3(l.a),l=l.b,j=new B.b4(k,l),i=e.x;j.p();){h={}
g=j.c
g=g>=0?new B.j(l+g,k.gC()):B.V(B.ay())
h.a=null
f=h.a=g.b
g=B.a([new A.D6(f.a+", "+f.b,i[g.a]),new A.mi(new A.hI(f.c,d,d,f.d),d)],x)
if(f.e!=null)g.push(new A.Ya(new A.vJ("Ir all\xed",d,!1,d,new A.axn(h,e),d),d))
C.c.E(v,g)}v.push(D.b72)
C.c.E(v,a0.$1(r.k3))
return new B.j("C\xf3mo lo sabemos",v)}if(D.le===a1||D.rC===a1)return D.aK3},
b0g(d){var x,w,v,u,t=this,s=null,r=y.p
r=B.a([new B.Y(D.Bv,new A.Ya(B.cf(C.J,B.a([new A.vJ("Bajar a su mar",D.BV,!0,s,new A.axp(t),s),new A.vJ("Ver sus "+t.d.p3.length+" animales",D.BP,!1,s,new A.axq(t),s)],r),C.aI,C.T,s,C.J,8,8),s),s)],r)
x=t.e
w={}
w.a=null
if(x!=null){w.a=x
v=x.a!=="hoy"
u=x}else{u=s
v=!1}if(v)r.push(new B.Y(D.aaa,new A.ajW(u,new A.axr(w,t),s),s))
return r}}
A.Ya.prototype={
n(d){return B.MH(this.c,D.b0o,null)}}
A.D6.prototype={
n(d){var x=null,w=d.ag(y.w).f
return B.ak(x,x,x,new B.Y(D.aa0,B.w(this.c,x,x,x,x,x,w.oJ(15,w.a.ay,C.bi),x,x,x,x),x),!1,x,x,x,!1,x,!1,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x)}}
A.VJ.prototype={
Y(){return new A.agh()}}
A.agh.prototype={
gVN(){var x=this.d
return x===$?this.d=this.a.d:x},
aR(d){var x
this.aZ(d)
x=this.a.d
if(d.d!==x)this.d=x},
n(d){var x=this,w=null,v=B.a([B.bW(new A.b7U(d.ag(y.w).f),w,"Con m\xe1s detalle",44,w,x.gVN(),new A.b7V(x),8,C.kG,w)],y.p)
if(x.gVN())v.push(new A.mi(new A.hI(x.a.c,w,w,D.ew),w))
return B.S(v,C.q,w,C.f,C.i,0,C.k)}}
A.UV.prototype={
n(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=d.ag(y.w).f,h=y.p,g=B.a([],h)
for(x=this.c,w=x.length,v=i.b,u=i.a.ay,t=0;t<x.length;x.length===w||(0,B.p)(x),++t){s=x[t].a
r=s[3]
q=s[5]
p=s[0]
o=s[4]
n=s[1]
m=s[2]
l=new B.L(!0,C.n,j,j,j,j,14,C.bi,j,j,j,j,1.45,j,j,j,j,j,j,j,j,j,j,C.du,j,j)
s=v?B.aux().$1$textStyle(l):l
l=new B.L(!0,C.n,j,j,j,j,21,C.d3,j,j,j,j,1,j,j,j,j,j,j,j,j,j,j,C.du,j,j)
k=v?B.bEn().$1$textStyle(l):l
k=B.ar(B.a([new B.e6(1,C.aY,new B.bj(r,j,s,j,j,j,j,j,j,j,j,j,j),j),new B.bj(q,j,k,j,j,j,j,j,j,j,j,j,j)],h),C.q,C.f,C.i,10,j)
l=new B.L(!0,D.h5,j,j,j,j,13,C.Y,j,j,j,j,1.45,j,j,j,j,j,j,j,j,j,j,C.du,j,j)
s=v?B.aux().$1$textStyle(l):l
g.push(new B.Y(C.tw,B.S(B.a([k,C.ef,new B.fu(new A.aet(p,o,u,j),j,D.aWC,j,j),D.aWS,new B.bj(n,j,s,j,j,j,j,j,j,j,j,j,j),new A.xk(m,D.h5,j)],h),C.q,j,C.f,C.i,0,C.k),j))}return B.S(g,C.y,j,C.f,C.i,0,C.k)}}
A.aet.prototype={
a1(d,e){var x,w=new A.b42(e),v=w.$1(1)
$.n()
x=B.o()
x.r=C.bV.gl()
d.co(v,x)
x=d.a
J.aj(x.save())
x.clipRRect(B.iG(w.$1(1)),$.pz(),!0)
w=w.$1(this.b)
v=B.o()
v.r=this.d.gl()
d.co(w,v)
x.restore()
x=e.a*this.c
x=B.mn(x,0,x+3,e.b,C.ed)
v=B.o()
v.r=C.l.gl()
d.co(x,v)},
b_(d){return d.b!==this.b||d.c!==this.c||!d.d.k(0,this.d)}}
A.ajW.prototype={
n(d){var x=null,w=d.ag(y.w).f,v=this.c,u=v.w===D.jH?"Despu\xe9s lleg\xf3 el hielo":"Despu\xe9s"
return new B.a8(1/0,x,B.bW(new A.bka(this,u,w),x,u+": "+v.b,44,x,!1,this.d,8,C.aj,x),x)}}
A.ack.prototype={}
A.acm.prototype={
n(d){var x,w=B.a([],y.p),v=this.e
if(B.b3(v.a)===C.D){x=v.gnE()
w.push(B.e8(0,B.bO(B.hV(null,C.fl.A(0.95),!0),!0,null),D.b4v,0,0,x.d))}w.push(B.fo(new A.Yw(this,new B.au(this.c.a,y.O)),D.b4o,v.gnE()))
return B.aF(C.E,w,C.p,C.a6,null)}}
A.Yw.prototype={
Y(){var x=y.z
return new A.Yy(new B.bk(null,x),new B.bk(null,x),new B.bk(null,x),D.le)}}
A.Yy.prototype={
gJV(){var x,w,v=this,u=v.d
if(u===$){x=v.gQL()
x=B.a4(new B.ax(x,B.I(x).j("ax<2>")),y.U)
x.push(v.r)
w=A.bPA(x)
v.d!==$&&B.af()
v.d=w
u=w}return u},
gQL(){var x,w,v,u,t,s=this,r=s.w
if(r===$){x=B.C(y.f1,y.U)
w=s.a.c.c
v=B.a([D.le],y.C)
if(w.w===D.jH)w=D.fg
else{w=D.az6.h(0,w.a)
if(w==null)w=D.el}w=D.azL.h(0,w)
w.toString
C.c.E(v,w)
v.push(D.rC)
w=v.length
u=y.z
t=0
for(;t<v.length;v.length===w||(0,B.p)(v),++t)x.q(0,v[t],new B.bk(null,u))
s.w!==$&&B.af()
s.w=x
r=x}return r},
gafY(){var x,w,v,u,t,s=this,r=s.x
if(r===$){x=B.a([],y.fY)
for(w=s.a.c.c.p1,v=w.length,u=y.z,t=0;t<w.length;w.length===v||(0,B.p)(w),++t)x.push(new B.bk(null,u))
s.x!==$&&B.af()
s.x=x
r=x}return r},
ap(){var x=this
x.aM()
x.gJV().a_(x.gb0j())
x.a.c.z.a_(x.gVP())
$.a9.ok$.push(new A.bng(x))},
aR(d){var x,w,v,u,t,s=this
s.aZ(d)
x=d.c
w=x.e
v=w.a
v=w.b.aQ(new B.i(0,0,0+v.a,0+v.b))
w=s.a.c
u=w.e
t=u.a
t=u.b.aQ(new B.i(0,0,0+t.a,0+t.b))
if(v.c-v.a!==t.c-t.a||x.f!==w.f)s.gJV().anR()
x=x.z
if(x===s.a.c.z)return
w=s.gVP()
x.U(w)
s.a.c.z.a_(w)},
i(){var x=this
x.a.c.z.U(x.gVP())
x.gJV().i()
x.al()},
ago(){var x,w,v,u,t,s,r=this,q=$.a9.aC$.x.h(0,r.e),p=q==null?null:q.gae()
if(!(p instanceof B.R)||p.fy==null)return
for(q=r.gQL(),q=new B.cY(q,B.I(q).j("cY<1,2>")).gac(0),x=D.le;q.p();x=v){w=q.d
v=w.a
u=w.b
w=$.a9.aC$.x.h(0,u)
t=w==null?null:w.gae()
if(!(t instanceof B.R)||t.fy==null)return
w=B.c4(t.b9(p),C.j)
s=p.fy
if(s==null)s=B.V(B.aG("RenderBox was not laid out: "+B.U(p).m(0)+"#"+B.bH(p)))
if(w.b>=s.b/2)break}if(x===r.y)return
r.y=x
r.a.c.r.$1(x)},
b0k(){var x,w,v=this.a.c,u=v.z.a
if(u==null)return
x=C.c.d2(v.c.p1,u)
if(x<0)w=null
else{v=this.gafY()[x]
w=$.a9.aC$.x.h(0,v)}if(w==null)return
v=this.c
v.toString
B.qK(w,0.4,C.eF,C.aL,B.P(v,C.B,y.l).w.ax?C.u:C.tv)},
n(a3){var x,w,v,u,t,s,r,q,p,o=this,n=null,m={},l=o.a.c,k=l.c,j=l.d,i=l.e,h=l.f,g=l.w,f=l.x,e=l.y,d=i.a,a0=B.b3(d),a1=i.gnE(),a2=a1.d-a1.b
a1=B.je(a3).Ld(!1)
x=o.gJV()
w=i.ga2N()
v=B.a([],y.p)
for(u=o.gQL(),u=new B.cY(u,B.I(u).j("cY<1,2>")).gac(0),t=o.r;u.p();){s=u.d
r=s.a
q=s.b
v.push(new A.a3J(r,k,j,i,h,t,o.gafY(),g,f,e,q))}a1=B.x_(a1,new A.F8(B.dw(new B.cB(B.MH(new A.aka(v,n),D.aZB,n),n),C.p,x,C.a1,n,w,n,n,!1,C.a_),n))
a0=a0!==C.D?n:new B.ci(C.a8,C.ab,C.m,B.a([C.fl.A(0),C.fl.A(0.95)],y.W),B.a([0,26/a2],y.n),n)
m.a=m.b=m.c=null
p=B.b3(d)===C.D||B.b3(d)===C.A?D.aNj:D.aNA
m.c=p.a
m.b=p.b
m.a=p.c
return new B.be(new B.at(n,n,n,n,n,a0,C.x),C.X,B.Bu(C.fY,new B.ee(new A.bne(o),a1,o.f,y.c),new A.bnf(m,a2)),o.e)}}
A.acl.prototype={
n(d){var x,w,v,u=null,t=this.c,s=t.gnE().c-t.ga2N().c
t=t.gnE()
x=s+(t.c-t.a)*0.55
t=B.a([],y.n)
for(w=x-s,v=0;v<=12;++v)t.push((s+w*v/12)/x)
w=B.a([],y.W)
for(v=0;v<=12;++v)w.push(C.F.A(0.76*(1-C.th.aq(v/12))))
return B.bO(new B.b8(C.U,u,u,new B.a8(x,1/0,new B.be(new B.at(u,u,u,u,u,new B.ci(C.U,C.ao,C.m,w,t,u),C.x),C.X,u,u),u),u),!0,u)}}
A.aka.prototype={
n(d){var x=null
return new B.b8(C.a8,x,x,new B.bu(C.nz,B.S(this.c,C.y,x,C.f,C.i,0,C.k),x),x)}}
A.fN.prototype={
Y(){return new A.a0y()}}
A.a0y.prototype={
d1(){},
n(d){var x,w,v,u,t={}
t.a=t.b=null
x=this.a
x.toString
t.b=x.c
t.a=x.e
w=d.ag(y.D)
if(w==null)w=C.de
v=t.c=w.w.bn(this.a.d)
w=B.al(d,C.w)
u=w==null?null:w.gah()
if(u==null)u=C.t
t.d=u
if(x.f){x=v.r
x.toString
t.c=A.bVS(v,u.a0(x)/x)
t.d=C.t}return B.bo(new A.bwN(t))}}
A.atH.prototype={
ap(){this.aM()
$.cp.cv$.a.R(0,this.gdh())},
i(){$.cp.cv$.a.O(0,this.gdh())
this.al()}}
var z=a.updateTypes(["~()","j9(d0,ht)","q(pj)","L({background:hJ?,backgroundColor:f?,color:f?,decoration:p7?,decorationColor:f?,decorationStyle:xp?,decorationThickness:d?,fontFeatures:M<q7>?,fontSize:d?,fontStyle:vV?,fontWeight:iO?,foreground:hJ?,height:d?,letterSpacing:d?,locale:oH?,shadows:M<dv>?,textBaseline:nx?,textStyle:L?,wordSpacing:d?})","q(f6)","m(d)","d(vL)","CD(B,q)","~(aQ)","d(pq)","~(ok)","~(wZ)","ND?(m)","~(q)","vK(B,q)","d(fR,d,q)","~(oS)","~(cm)","~(Bg)","~(Bh)","+animal,column,row,span,text(fR,h,h,h,d)()","~(it)","h(h,+animal,column,row,span,text(fR,h,h,h,d))","e(B,t7)","xj(B,a6)","~(h)","h(pj,pj)","tB(B,M<q0>,e?)","q(oj)","xW(f6)","aI(B,t7)","q(m,xW)","Z9(vM)","i5(B,t7)","~(pq,d,d)","~(j3)","~(u9)","a2?(u9)","~(f6)","e(f6?,f6?,i{left!q})","M<p3>(bv<m,a1?>[m])","M<hI>(m)","f6?(m?)","zs()","Ew()","tp()","~(f6?)","an<tz>()","ii(tz)","e(f6)","If(B,q)","c3<f6,L>(f6,+size,style(y,L))","q(zm)","e(M<+animal,art,at,turn,width(fR,y,d,h,d)>)","Ib(B,aZ<d>)","h(fR,fR)","M<e>(M<hI>)","f?(a1?)","an<~>(T<oj>)","hI?(m)","~(fR)"])
A.b2c.prototype={
$0(){var x=this.a,w=x.d
if(w!=null)w.a.i()
x.d=new B.alX(this.b,x.e)},
$S:0}
A.b2d.prototype={
$2(d,e){return this.a.a4t(d,new B.y(B.Q(1/0,e.a,e.b),B.Q(1/0,e.c,e.d)))},
$S:34}
A.bzP.prototype={
$1(d){var x,w,v=this,u=v.a,t=u.a
J.aj(t.save())
t.translate(2,2)
u.a0(v.b)
if(v.c.fx){x=v.d
t.translate(0,x.c-x.a)
u.h5(-1.5707963267948966)}x=v.d
t.translate(-x.a,-x.b)
x=v.e.gfO()
$.n()
w=B.o()
w.a=d
u.aA(x,w)
t.restore()},
$S:1235}
A.bzO.prototype={
$3$blur$shift(d,e,f){var x,w,v=this.a
$.n()
x=B.o()
x.a=C.jm
if(e===0)w=null
else{w=e/2
w=B.qb(w,w,C.ck)}x.sks(w)
v.dz(null,x)
x=v.a
x.translate(0,f)
w=B.o()
w.r=d.gl()
v.b8(this.b,w)
this.c.$1(C.rl)
x.restore()},
$1(d){return this.$3$blur$shift(d,0,0)},
$S:1236}
A.bzQ.prototype={
$0(){var x=this.a,w=C.h.G(x.a*16807,2147483647)
x.a=w
return w/2147483647},
$S:40}
A.b2f.prototype={
$1(d){var x=this.a
if(x.c!=null)x.e.by()},
$S:2}
A.b2e.prototype={
$2(d,e){var x,w,v,u=null,t=B.Q(1/0,e.a,e.b),s=B.Q(1/0,e.c,e.d),r=B.P(d,C.ag,y.l).w.r,q=new A.EY(new B.y(t,s),r,1)
s=this.c.a
t=B.a4(s.CW,y.G)
t.push(s.ch)
s=q.goO()
x=this.a
w=x.d
v=q.goO().Dn(q.goO().d-10,10)
s=B.e8(0,new B.iN(B.dw(B.cy(new B.bu(D.Uc,new A.afi(w,x.c,x.b,q,this.b.e,u),u),u,u),C.p,u,C.a1,new B.au(w.a,y.O),v,u,u,!1,C.a_),u),u,0,0,s.b)
v=q.goO()
return B.bs(B.aF(C.E,B.a([s,B.bg(u,new A.af9(x.a,u),u,u,u,v.c,r.b+14,u)],y.p),C.p,C.am,u),u,u,new A.as_(t,u),C.M)},
$S:379}
A.b6e.prototype={
$2(d,e){var x=null,w=e?D.a6k:C.o_
return B.jT(new B.be(new B.at(w,x,B.cG(e?D.ta:C.ju,1),x,x,x,C.bx),C.X,D.WD,x),44)},
$S:58}
A.bb_.prototype={
$2(d,e){var x,w,v,u,t,s,r=null,q=B.al(d,C.w)
q=q==null?r:q.gah()
if(!((e.b-26)/2>=130*((q==null?C.t:q).a0(15)/15)))return B.S(this.a,C.y,r,C.f,C.i,16,C.k)
q=y.p
x=B.a([],q)
for(w=this.a,v=0;u=w.length,v<u;v+=2){t=w[v]
s=v+1
u=s<u?w[s]:C.a9
x.push(B.ar(B.a([new B.e6(1,C.aY,t,r),new B.e6(1,C.aY,u,r)],q),C.q,C.f,C.i,26,r))}return B.S(x,C.r,r,C.f,C.i,16,C.k)},
$S:68}
A.b2k.prototype={
$1(d){return this.a.ahg()},
$S:2}
A.b2i.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.b2j.prototype={
$2(d,e){var x=this.a
return new B.hM(new A.WG(x.d,x.c,B.b3(x.b.a)===C.D,e.y-e.e-x.e,x.a,null),null)},
$S:1237}
A.btr.prototype={
$0(){return this.b.d.$1(this.a.b)},
$S:0}
A.bts.prototype={
$2(d,e){var x,w,v,u=this,t=null,s=u.a,r=u.b.c
if(s.b===r)x=1
else x=e?0.1:0
x=C.n.A(x)
w=B.aV(22)
v=s.a
s=s.b===r?C.dJ:C.cn
return B.eW(new B.b8(C.P,1,1,B.w(v,t,t,t,t,t,u.d.oJ(14,s,C.bi),t,t,t,t),t),C.v,t,C.dZ,C.Q,new B.at(x,t,t,w,t,t,C.x),u.c,t,t,t,C.eV,t,t)},
$S:44}
A.bdN.prototype={
$2(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.a,i=l.c,h=a1.b,g=l.d,f=l.e,e=new B.Z5([j.e,i,h,j.b,j.c,g,f]),d=l.b
if(!e.k(0,d.d)){d.d=e
d.aAj(h,l.f,new A.bdK(j,i,f,g),g.a0(14)/14)}i=d.f
i===$&&B.b()
g=d.w
g===$&&B.b()
f=l.f
g=Math.max(0,i*(g+f)-f)
i=B.a([],y.p)
for(x=d.ga5q(),w=x.length,v=y.O,u=0;u<x.length;x.length===w||(0,B.p)(x),++u){t=x[u]
s=t.a
r=s[0]
q=s[1]
p=d.r
p===$&&B.b()
p+=f
o=s[2]
n=d.w+f
m=s[3]
i.push(new B.fK(q*p,o*n,k,k,Math.min(m*p-f,h),m*n-f,new A.aeS(r,j.d.b.h(0,r.z),s[3]>1,j.c,s[4],new A.bdL(j,t),k),new B.au(r.a,v)))}return new B.a8(k,g,B.aF(C.E,i,C.p,C.a6,k),k)},
$S:230}
A.bdK.prototype={
$3(d,e,f){var x=this,w=A.bWo(x.b,d,f,x.a.c),v=new A.bdM(x.c,e,x.d)
return v.$2(d.c,w.a)+3+v.$2(A.a2n(d.ax)+". "+d.e,w.b)},
$S:z+15}
A.bdM.prototype={
$2(d,e){return A.KK(d,this.a.bn(e),this.b,this.c,!1).a.b},
$S:205}
A.bdL.prototype={
$0(){return this.a.a.$1(this.b.a[0])},
$S:0}
A.bdI.prototype={
$0(){var x,w,v,u,t,s,r,q=this,p=q.a,o=p.b
if(o!==0)o=o===5&&q.d.length>8
else o=!0
x=o?2:1
o=q.e
w=Math.min(x,o)
v=A.c9R(q.f,o,w,x)
o=q.c.r
o===$&&B.b()
u=q.r
t=x>1
s=q.x.$3(p.a,w*(o+u)-u-q.w*2,t)
o=t?26:8
t=q.z?10:12
r=q.b
r.a=Math.max(r.a,(q.y+s+o+t*2+2-u*(x-1))/x)
return new B.an8([p.a,v.a,v.b,x,s])},
$S:z+20}
A.bdJ.prototype={
$2(d,e){var x=e.a
return Math.max(d,x[2]+x[3])},
$S:z+22}
A.b5r.prototype={
$2(d,e){var x,w,v,u=this,t=null,s=B.aV(18),r=B.cG(e?D.ta:D.a56,1),q=B.aV(18),p=u.c,o=B.a([p,u.d],y.W),n=y.p,m=B.a([],n),l=u.b,k=l.d
if(k!=null){x=u.e-3
w=u.f+1
v=l.e?26:8
m.push(B.bg(w+l.r+v,new A.ajM(e,new A.pD(l.c,k,t,t),t),t,t,x,x,w,t))}m.push(B.bg(0,B.hV(t,p,!0),1,t,0,0,t,t))
m.push(D.aFl)
p=u.e+1
l=l.c
x=u.a
m.push(B.bg(u.f+1,B.S(B.a([new A.fN(l.c,x.b,!1,!1,t),B.w(A.a2n(l.ax)+". "+l.e,t,t,t,t,t,x.a,t,t,t,t)],n),C.q,t,C.f,C.I,3,C.k),t,t,p,p,t,t))
return new B.be(new B.at(t,t,r,s,t,t,C.x),C.h8,B.mU(q,new B.be(new B.at(t,t,t,t,t,new B.ci(C.a8,C.ab,C.m,o,t,t),C.x),C.X,B.aF(C.E,m,C.p,C.a6,t),t)),t)},
$S:69}
A.bje.prototype={
$3(d,e,f){return B.h2(B.TS(C.P,f,1+0.06*e),new B.c(5*e,0))},
$S:434}
A.axs.prototype={
$0(){return this.a.AN(this.b)},
$S:0}
A.axu.prototype={
$0(){return this.a.AN(this.b)},
$S:0}
A.axt.prototype={
$2(d,e){var x=null,w=C.F.A(0.5),v=B.aV(22),u=B.cG(e?C.l:D.A3,1),t=this.a,s=t==null,r=this.b,q=y.p,p=B.a([B.adn(new A.fN("Busca tu ciudad",r,!1,!1,x),!0,!0,!0,s)],q)
if(!s)p.push(new A.fN(t,r,!1,!1,x))
return new B.be(new B.at(w,x,u,v,x,x,C.x),C.X,new B.Y(D.aaV,B.ar(B.a([new B.ch(1,C.ap,B.aF(C.E,p,C.p,C.a6,x),x),D.a8E],q),C.r,C.f,C.I,20,x),x),x)},
$S:69}
A.aD2.prototype={
$1(d){return!this.a.b.v(0,d)},
$S:21}
A.aD3.prototype={
$0(){return C.c.b3(this.b,this.a.gaFK())},
$S:0}
A.b9E.prototype={
$4(d,e,f,g){var x=this.a,w=C.hj.wp(x.d,f!=null)
x.d=w
x=w?1:0
return B.h6(e,C.Q,B.P(d,C.B,y.l).w.ax?C.u:C.co,null,x)},
$S:437}
A.b9D.prototype={
$3(d,e,f){return C.a9},
$S:71}
A.b9r.prototype={
$2(d,e){var x,w=null,v=this.b.d.h(0,e.a.a),u=this.a,t=new A.b9s(u,e),s=B.a([],y.p),r=u.d
if(r==null)x=(v==null?w:v.b)!=null
else x=!0
if(x){x=v==null?w:v.b
s.push(t.$4$left(r,x,u.r.b,!0))}r=u.c
if(r==null)x=(v==null?w:v.a)!=null
else x=!0
if(x){x=v==null?w:v.a
s.push(t.$4$left(r,x,u.r.a,!1))}return B.aF(C.E,s,C.p,C.a6,w)},
$S:z+33}
A.b9s.prototype={
$4$left(d,e,f,g){var x,w,v,u=null,t=this.a,s=new A.b9t(t,e,this.b,g)
if(d==null)t=B.bO(new B.ck(!0,s.$1(!1),u),!0,u)
else{x=t.b
if(d.a==="hoy")w="Ir a hoy"
else{w=g?"Era anterior":"Era siguiente"
w=w+": "+d.c}v=t.f?22:24
v=new A.n7(x,B.bW(new A.b9p(s),u,w,44,u,!1,new A.b9q(t,d),v,C.aj,u),u)
t=v}return B.fo(t,new B.au(g,y.hf),f)},
$S:z+39}
A.b9t.prototype={
$1(d){var x,w,v=this,u=v.b
if(u==null)u=C.dC
else{x=v.a
w=v.c
if(x.f)u=new A.UB(w,40,new A.vK(v.d?D.BU:D.BQ,44,!1,d,null),null)
else u=new A.ahL(u,w,v.d,d,x.e,null)}return u},
$S:170}
A.b9q.prototype={
$0(){return this.a.a.$1(this.b)},
$S:0}
A.b9p.prototype={
$2(d,e){return this.a.$1(e)},
$S:53}
A.bdq.prototype={
$3(d,e,f){var x=this.a
return new B.d8(new A.bdp(x,this.b,this.c,e),null,x.d.gXi(),null)},
$S:1238}
A.bdp.prototype={
$2(d,e){var x,w=this,v=w.a,u=A.bUC(v.d),t=w.b
if(v.e)t=-t
x=w.c
v=v.c
return B.h2(B.jT(B.jd(!1,new A.EX("assets/eras/g"+C.e.ff(""+v.as,3,"0")+".webp",x,new B.au(v.a,y.O)),u.b*w.d),x),new B.c(t+u.a*x*0.62,0))},
$S:77}
A.bdr.prototype={
$2(d,e){return B.dG(C.P,new B.bu(new B.a6(0,e.b,0,1/0),this.a,null),C.aJ)},
$S:92}
A.b2b.prototype={
$2(d,e){var x=this.a,w=A.bUC(x.c)
return B.jd(!1,B.h2(e,new B.c(w.a*x.d,0)),w.b)},
$S:240}
A.aZ6.prototype={
$0(){var x=this.a.w
if(x!=null)if(x.ghB()==="https")b.G.window.open(x.m(0),"_blank","noopener,noreferrer")},
$S:0}
A.aZ5.prototype={
$2(d,e){var x=null,w=this.b,v=w.qj(13,e?C.l:this.a.r),u=this.a
w=B.a([B.aY(x,x,x,x,x,x,x,x,x,B.i6(x,x,x,x,C.eK,w.a.ay,x,x,x,x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x),u.c)],y.R)
u=u.f
if(u.length!==0)w.push(B.aY(x,x,x,x,x,x,x,x,x,x,u))
return new B.b8(C.U,1,1,B.fC(B.aY(w,x,x,x,x,x,x,x,x,v,x),x,x,x,x,x,x,x,x),x)},
$S:101}
A.aD9.prototype={
$2(d,e){var x,w,v=this,u=null,t=v.b,s=t==null,r=s?C.F.A(0.5):t,q=B.aV(22)
if(e)t=C.l
else if(s)t=D.A3
t=B.cG(t,1)
s=B.a([],y.p)
x=v.a
w=x.d
if(w!=null)s.push(new A.pZ(w,v.c,18,u))
s.push(new B.ch(1,C.ap,new A.fN(x.c,v.d.oJ(14,v.c,C.bi),!1,!1,u),u))
return new B.be(new B.at(r,u,t,q,u,u,C.x),C.X,new B.Y(D.aaW,B.ar(s,C.r,C.f,C.I,9,u),u),u)},
$S:69}
A.bDt.prototype={
arp(d){var x=0,w=B.G(y.Q),v,u=this,t
var $async$$1=B.H(function(e,f){if(e===1)return B.D(f,w)
for(;;)switch(x){case 0:t=C.aK
x=3
return B.t(u.a.fz("assets/eras/"+d+".json",!1),$async$$1)
case 3:v=t.dQ(f,null)
x=1
break
case 1:return B.E(v,w)}})
return B.F($async$$1,w)},
$1(d){return this.arp(d)},
$S:1239}
A.byx.prototype={
$2(d,e){var x,w,v,u=B.a([],y.X)
for(x=J.a3(A.Xb(d,e)),w=this.a;x.p();){v=w.h(0,x.gC())
if(v!=null)u.push(v)}return u},
$1(d){return this.$2(d,"src")},
$S:z+40}
A.byA.prototype={
$1(d){var x,w,v,u,t,s,r=B.a([],y.h9)
for(x=A.atV(this.a.h(0,d)),w=x.length,v=this.b,u=0;u<x.length;x.length===w||(0,B.p)(x),++u){t=x[u]
s=A.cJ(t,"texto")
if(s==null)s=""
r.push(new A.hI(s,A.cJ(t,"nombre"),A.pi(t,"ma"),v.$1(t)))}return r},
$S:z+41}
A.byz.prototype={
$1(d){var x,w,v=A.IN(this.a,d)
A:{if(v!=null){x=A.cJ(v,"texto")!=null
w=v}else{w=null
x=!1}if(x){x=A.cJ(w,"texto")
if(x==null)x=""
x=new A.hI(x,A.cJ(w,"titulo"),null,this.b.$1(w))
break A}x=null
break A}return x},
$S:z+59}
A.byy.prototype={
$1(d){var x,w,v,u=this.a,t=u==null?null:A.IN(u,d)
A:{u=null
if(t!=null){u=A.pi(t,"valor")
x=A.pi(t,"min")
w=A.pi(t,"max")
v=A.cJ(t,"nota")
if(v==null)v=""
v=new A.ND(u,x,w,v,this.b.$1(t))
u=v
break A}break A}return u},
$S:z+12}
A.aDd.prototype={
$3(d,e,f){return new B.jF(new B.kr(C.b.t(e,0,1),y.h),B.h2(f,this.a.d.a4(0,1-e)),null)},
$S:257}
A.avs.prototype={
$2(d,e){var x=null,w=this.a.a,v=e?0.1:0
return new A.CD(24,w,v,B.cy(new A.pZ(D.BR,e?C.l:C.H,20,x),x,x),x)},
$S:z+7}
A.avt.prototype={
$2(d,e){var x=null,w=e?C.H:C.n
return new B.Y(D.aaI,B.ar(B.a([new A.pZ(D.BR,w,18,x),new B.ch(1,C.ap,B.dG(C.P,B.w("Todas las eras",x,1,x,x,x,d.ag(y.w).f.P5(14,1.2,C.bi),x,x,x,x),C.aJ),x)],y.p),C.r,C.f,C.I,10,x),x)},
$S:67}
A.aUC.prototype={
$2(d,e){var x=this.a
return new A.vK(x.d,44,x.e,e,null)},
$S:z+14}
A.aDa.prototype={
$3(d,e,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l=null,k=new A.aDb(e),j=this.a,i=j.c,h=i.l7(D.cq),g=i.l7(D.jI),f=B.aRF(h,g,e)
f.toString
i=i.a
x=k.$2(B.b3(i)===C.D?5:0,4)
w=h.c-h.a
v=g.c-g.a<230
u=k.$2(w<200?4:8,4)
t=k.$2(30,24)
s=1-e
r=B.a([C.H.A(0.12*s),C.a3,D.YI],y.W)
q=B.aV(k.$2(30,24))
p=B.cG(C.l.A(0.14*s),1)
o=k.$2(24,20)
n=k.$2(B.b3(i)===C.D?24:20,22)
m=B.b3(i)===C.D?4:1
m=k.$2(m,v?0:2)
w=w<270?0:13
w=B.a4(j.ah6(m,n,k.$2(w,v?0:12.5),o),y.k)
w.push(new B.a8(Math.min(B.eH(k.$2(B.b3(i)===C.D?58:48,52)),(f.c-f.a-2*x-3*u)/4),l,new A.L4(j.f,j.r,0.6*s,l),l))
return B.fo(B.aF(C.E,B.a([new A.Jb(t,new B.be(new B.at(l,l,p,q,l,new B.ci(C.aF,C.dd,C.m,r,l,l),C.x),C.X,l,l),l),new B.kX(new B.Y(new B.O(x,x,x,x),B.ar(w,C.y,C.f,C.i,u,l),l),l)],y.p),C.p,C.am,l),l,f)},
$S:1240}
A.aDb.prototype={
$2(d,e){return d+(e-d)*this.a},
$S:18}
A.aDc.prototype={
$0(){return this.b.e.$1(this.a.a)},
$S:0}
A.buZ.prototype={
$2(d,e){var x,w,v=null,u=this.a,t=u.e,s=!t,r=!s||e?C.l:C.n
if(t)t=0.16
else t=e?0.1:0
x=B.a([],y.p)
w=u.x
if(w>0){s=!s||e?C.l:C.H
x.push(new A.pZ(u.d,s,w,v))}s=u.y
if(s>0)x.push(new B.Y(C.eW,B.dG(C.P,B.w(u.c,v,1,v,v,v,d.ag(y.w).f.oK(s,r,1.2,C.bi),v,v,v,v),C.aJ),v))
return new A.CD(u.f,u.w,t,B.S(x,C.r,v,C.cr,C.i,u.r,C.k),v)},
$S:z+7}
A.bc4.prototype={
$1(d){var x,w=this.a,v=!1
if(w.c!=null)if(w.gBJ()==null){v=w.a.c
x=w.e
x===$&&B.b()
x=v.a!==x.a
v=x}if(v)w.P(w.gabb())},
$S:2}
A.bc3.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.f=!v
if(v){w=x.e
w===$&&B.b()}x.e=w
x.r=x.gIL()},
$S:0}
A.aHZ.prototype={
$2(d,e){var x=this.a,w=x.c.b7y(x.d),v=w.b
return B.bO(B.jd(!0,B.h2(e,new B.c(0,22*w.a)),v),v<0.5,null)},
$S:282}
A.aDe.prototype={
$1(d){var x=this.a
return x.Q?null:x.HE()},
$S:2}
A.b9z.prototype={
$0(){var x=this.a;++x.cx
x.gwX().amg(this.b)
this.c.$0()},
$S:0}
A.b9w.prototype={
$0(){return this.a.eq(this.b)},
$S:1241}
A.b9u.prototype={
$1(d){var x,w=this.a
if(w.c==null)return
x=this.b
if(x>1)w.a7O(x-1)
else w.a.at.$0()},
$S:2}
A.b9A.prototype={
$0(){},
$S:0}
A.b9v.prototype={
$0(){var x=this.a,w=x.gdN().as
return x.fx=w==null?null:w.a},
$S:0}
A.b9x.prototype={
$0(){},
$S:0}
A.b9y.prototype={
$2(d,e){var x=this.a,w=x.a
x.jq(new B.e7(C.b.t(w.a+d,-85,85),C.b.G(w.b+e+180,360)-180,C.b.t(w.c,1,24)))},
$S:98}
A.b9C.prototype={
$2(d,e){var x=this.a,w=this.b
x.aFQ(new B.y(B.Q(1/0,e.a,e.b),B.Q(1/0,e.c,e.d)),w,d)
return x.aG5(d,w)},
$S:34}
A.b9B.prototype={
$1(d){return this.a.r.by()},
$S:52}
A.aD6.prototype={
$1(d){return d},
$S:1242}
A.aD7.prototype={
$1(d){return null},
$S:31}
A.aD8.prototype={
$1(d){return d.i()},
$S:1243}
A.aD5.prototype={
$0(){var x=0,w=B.G(y.I),v,u=this,t
var $async$$0=B.H(function(d,e){if(d===1)return B.D(e,w)
for(;;)switch(x){case 0:x=3
return B.t(u.a.a.eq("assets/eras/"+u.b+".webp"),$async$$0)
case 3:t=e
v=B.pr(J.ie(C.b7.gbT(t),t.byteOffset,t.byteLength))
x=1
break
case 1:return B.E(v,w)}})
return B.F($async$$0,w)},
$S:232}
A.aDi.prototype={
$1(d){return d.a.gz0()?this.a.c.z:0},
$S:z+6}
A.aDf.prototype={
$1(d){var x,w,v
if(d.e==null)x=0
else if(d===this.b&&d!==this.c)x=1
else{x=this.a.a
if(x==null)x=null
else{w=x.gb5()
v=x.r
if(w===D.aa)x=A.dp(v,0,x.gb5()===D.aa?0.6:0.45)*0.35+x.glU()*4.5
else{w=A.dp(v,0,x.gb5()===D.aa?0.6:0.45)
x=w}x=1-A.dp(x,0.1,1)}if(x==null)x=1}return x},
$S:z+6}
A.aDg.prototype={
$2(d,e){var x=C.b.t((this.a.b.c-d)/(e-d),0,1)
return x*x*(3-2*x)},
$S:18}
A.aDh.prototype={
$1(d){return d.a.a==="hoy"?this.a.c.x:-1},
$S:z+6}
A.aDA.prototype={
$1(d){var x=B.a([],y.p),w=this.a,v=w.f
if(v!=null)x.push(v)
x.push(w.e)
return new B.bu(new B.a6(0,d,0,1/0),B.cf(C.J,x,C.aI,C.T,null,C.J,8,8),null)},
$S:236}
A.aDz.prototype={
$2(d,e){var x=this
return new A.xj(new A.aDy(x.a,x.b,x.c,x.d,e,x.e,x.f,x.r,x.w),null)},
$S:z+24}
A.aDy.prototype={
$2(d,e){var x,w,v=this,u=null,t=v.a,s=t.c?C.a8:C.aN,r=v.b,q=t.b,p=q?D.EO:C.pa,o=t.d,n=v.e.d
if(q&&!v.w){x=t.f
if(x==null)x=C.QG}else x=u
w=q&&!v.w?t.e:u
return new B.b8(s,u,u,new A.a0L(r.c,v.c,r.e,r.f,v.d,p,new B.y(o.c-o.a,n),new B.alW(v.f-(o.d-o.b-n),v.r),q,x,w,!v.x,!t.a,r.r,e,u),u)},
$S:101}
A.aDD.prototype={
$1(d){return A.KK(d,this.a,1/0,this.b,!1).a.a},
$S:172}
A.aDB.prototype={
$2(d,e){return new A.w2(this.b,d,new A.n7(this.a.f,e,null),new B.au(d,y.a))},
$S:1244}
A.aDC.prototype={
$1(d){var x,w=this.a.c
w.w=d
x=w.gakj()
if(x!=null)w.b.fn(x.a,1.15)
w.S()
return d},
$S:203}
A.bx6.prototype={
$3(d,e,f){return A.KK(d,this.a.bn(e),Math.max(1,f),this.b,!1).a.b},
$S:403}
A.bx7.prototype={
$2(d,e){var x,w,v,u,t,s=this,r=s.c,q=s.a,p=q.c.a
p=p.a==="hoy"?"Aqu\xed y ahora":"Hace "+A.KR(p.y)
x=s.b
w=s.d
v=x.aj3(w)
u=r.$3(p,v,q.b==null?d:d-104)
p=B.a([],y.n)
v=s.e
if(v.length!==0)p.push(8+r.$3(v,w.A7(14,1.35).fa(C.l,x.a.w).aP(C.cn),d))
if(q.d&&q.a)p.push(20+r.$3("16 \xb0C",w.P4(13,C.l,1.3),d))
t=C.c.eJ(p,0,C.ba)
p=q.b==null?u+6:Math.max(44,u)
v=r.$3(q.f,w.a2a(e,1.2,C.Y).fa(C.l,x.a.w),d)
q=q.e
r=q==null?0:8+r.$3(q,w.A7(14,1.35).fa(C.l,x.a.w),d)
return p+v+r+t},
$S:18}
A.bx8.prototype={
$2$key(d,e){var x=this.a,w=x.a
return B.bO(new A.n7(x.b,d,null),!w,e)},
$1(d){return this.$2$key(d,null)},
$S:1245}
A.aDn.prototype={
$1(d){var x=d.f
if(x===(d.w?1:0)){x=d.r
x=x!==(d.x?1:0)}else x=!0
return x},
$S:z+2}
A.aDw.prototype={
$1(d){var x=d.a,w=this.a
return x.a===w.a&&x.b.k(0,w.b)&&x.c==w.c&&x.d===w.d},
$S:z+2}
A.aDt.prototype={
$2(d,e){return!J.av5(e,d.gpV())&&!J.av5(this.a,new B.i(d.a-4,d.b-1,d.c+4,d.d+1).gpV())},
$S:1246}
A.aDr.prototype={
$1(d){var x=!1
if(this.a)if(!d.z){x=this.b.h(0,d)
x.toString
x=x>0.3}return x},
$S:z+2}
A.aDo.prototype={
$1(d){return d.a.c==null},
$S:z+2}
A.aDp.prototype={
$2(d,e){var x,w=e.a.d?1:0,v=w-(d.a.d?1:0)
if(v!==0)w=v
else{w=this.a
x=w.h(0,e)
x.toString
w=w.h(0,d)
w.toString
w=C.b.bc(x,w)}return w},
$S:z+26}
A.aDu.prototype={
$1(d){var x=this,w=x.a.c,v=d?-12-x.b:12
v=w.a+v
w=x.c
return new B.i(v,w,v+x.b,w+x.d)},
$S:1247}
A.aDs.prototype={
$1(d){var x=this,w=x.a.$1(d)
return w.a>=6&&w.c<=x.b.a-6&&x.c.$2(w,x.d)},
$S:1248}
A.aDv.prototype={
$2(d,e){var x=this.a
return e?Math.min(d+x,1):Math.max(d-x,0)},
$S:1249}
A.aDq.prototype={
$1(d){var x,w=d.z&&d.f===0
if(w){x=d.b
if(x!=null)x.i()}return w},
$S:z+2}
A.aDm.prototype={
$0(){var x,w,v,u,t=null,s=this.a,r=s.c,q=r.a.as===690||this.b.a.c===D.uI,p=this.b,o=p.a.c
A:{if(D.Dt===o){x=r.ws(17,D.a49,1.233,!0,C.Y)
break A}if(o==null){x=r.P5(14,1.3,C.bi)
break A}x=r.asw(14,C.l,1.366,C.Y)
break A}w=p.a
v=x.d
if(v==null)v=s.d
u=q?D.Zu:t
x=B.dr(t,t,t,t,B.aY(t,t,t,t,t,t,t,t,t,x.b6W(u,v,q?D.aof:D.avt),w.a),C.ae,C.Z,t,s.e,C.n5)
x.jn(p.a.c==null?s.f:1/0)
return x},
$S:1250}
A.aDj.prototype={
$0(){return this.a.a7R(this.b,this.c)},
$S:0}
A.aDk.prototype={
$0(){var x,w=this.b,v=this.c,u=v.c
v=v.a.d
x=v?C.l:this.a.c.a.ay
if(v){$.n()
v=B.o()
v.r=D.ta.gl()
v.z=C.K4
w.av(u,11.5,v)}$.n()
v=B.o()
v.r=x.gl()
w.av(u,8.5,v)
v=B.o()
v.r=C.F.gl()
w.av(u,6.5,v)
v=B.o()
v.r=x.gl()
w.av(u,4.5,v)
return null},
$S:0}
A.aDl.prototype={
$0(){return this.a.a7R(this.b,this.c)},
$S:0}
A.aDF.prototype={
$3(d,e,f){var x,w,v,u,t,s,r=null,q=this.a.c,p=B.a([],y.p)
for(x=J.a3(e),w=y.ez;x.p();){v=x.gC()
u=v.a
t=v.b
s=v.e
s.toString
p.push(new B.FC(v,new B.u8(u,s,new A.aDE(),C.aj,!1,r,r,22,44,r),new B.au(new B.j(u,t),w)))}return B.es(C.a4,!0,r,new B.Ez(new A.bkS(q,e,q),p,r),C.v,r,0,r,r,r,r,r,C.ct)},
$S:z+27}
A.aDE.prototype={
$2(d,e){return C.dC},
$S:58}
A.bBX.prototype={
$1(d){return d.b},
$S:z+28}
A.aDx.prototype={
$1(d){return B.d5(new B.c(d,this.a.a.b),44,44)},
$S:1251}
A.aOn.prototype={
$2(d,e){var x=null,w=this.a,v=w.e?C.ab:C.P,u=B.al(d,C.w)
u=u==null?x:u.gah()
return new B.b8(v,x,x,new B.bu(new B.a6(0,(u==null?C.t:u).a0(340),0,1/0),w.f,x),x)},
$S:101}
A.b9G.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p=null,o={}
o.a=o.b=null
x=e.a
o.b=x
o.a=e.gNe()
if(x.a==="hoy")return C.a9
w=this.b
w.e.e_(0,new A.b9F(o))
v=w.acd(o.b)
u=v.b
u===$&&B.b()
t=v.c
t===$&&B.b()
s=this.a
r=s.a
q=o.a==null?1:0
t=B.a([B.bg(p,new A.n7(r,B.jd(!0,new B.d7(e.c,!1,B.ak(p,p,p,B.w(o.b.c,p,1,p,p,!1,u,p,p,p,C.t),!0,p,p,p,!1,p,!1,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),p),q),p),p,p,t.a,p,t.b,p)],y.p)
if(o.a!=null)t.push(B.e8(0,new B.cB(B.bs(p,p,p,new A.ajx(e,w.gaQx(),s.b.gmk(),e.b),C.M),p),p,0,0,0))
return B.aF(C.E,t,C.p,C.a6,p)},
$S:z+30}
A.b9F.prototype={
$2(d,e){var x=this.a,w=x.b,v=x.a,u=v==null,t=u?null:v.a.a
v=u?null:v.b.a
v=C.c.v(B.a([w.a,t,v],y.d4),d)
if(!v||x.a==null)e.i()
return!v},
$S:z+31}
A.bj3.prototype={
$1(d){return this.a.bn(this.b.FB(d).b6q(C.aw))},
$S:141}
A.bj4.prototype={
$1(d){var x=null,w=B.dr(x,x,1,x,B.aY(x,x,x,x,x,x,x,x,x,this.b.$1(d),this.a.c),C.ae,C.Z,x,C.cf,C.al)
w.cY()
return w},
$S:1252}
A.bj1.prototype={
$1(d){return d.b.a.oF(C.ad)},
$S:1253}
A.b0F.prototype={
$2(d,e){var x=this.a,w=(e+x*d)*this.b,v=this.c
return new B.j((d+w)*v,(e-x*w)*v)},
$S:1254}
A.b0G.prototype={
$7(d,e,f,g,h,i,j){var x=f-e,w=A.dp(d,e,f),v=1-w
f=2*w
return g*v*v*(1+f)+h*w*w*(3-f)+i*x*w*v*v-j*x*w*w*v},
$S:1255}
A.aQ0.prototype={
$0(){return this.a.aO()*2-1},
$S:40}
A.bDX.prototype={
$1(d){return"."},
$S:114}
A.bDg.prototype={
$1(d){var x
if(d<0.1)x=A.fF(d*1e6,0)+" a\xf1os"
else x=d<1?A.fF(d*1000,0)+" mil a\xf1os":A.fF(d,1)+" millones de a\xf1os"
return x},
$S:22}
A.bFR.prototype={
$1(d){return Math.log(1+d/this.a)},
$S:1}
A.bnq.prototype={
$2(d,e){return this.a.bn(this.b.Og(d,e).b72(C.aw,0,B.a([new B.dv(D.a2o,C.j,d*0.22)],y.S)))},
$1(d){return this.$2(d,1)},
$S:1256}
A.bnr.prototype={
$2(d,e){var x,w=null,v=B.dr(w,w,w,w,B.aY(w,w,w,w,w,w,w,w,w,this.a.$1(e),d),C.ae,C.Z,w,C.cf,C.al)
v.cY()
x=v.b.c
v.i()
return x},
$S:250}
A.bns.prototype={
$1(d){return this.a.$2(d.c,100)/100*0.27},
$S:z+9}
A.bnp.prototype={
$1(d){return Math.max(1,(""+C.b.aT(d)).length)},
$S:74}
A.bno.prototype={
$2(d,e){var x,w=null,v=B.dr(w,w,w,w,B.aY(w,w,w,w,w,w,w,w,w,e,d),C.ae,C.Z,w,C.cf,C.al)
v.cY()
x=v.l6()
v.i()
return C.c.gX(x).gl1()},
$S:205}
A.bxA.prototype={
$1(d){return this.a.a.a[d.a].b.a},
$S:z+9}
A.bxy.prototype={
$2(d,e){return d+e.b*this.a.b},
$S:1257}
A.bxB.prototype={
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
t.a.a.NB(x,u,f*(1-v),f*v)
w.restore()},
$S:z+34}
A.bxz.prototype={
$1(d){return!d.a},
$S:1258}
A.bxx.prototype={
$1(d){var x,w=this.a-d
A:{if(w<=0){x=0.15
break A}if(1===w){x=0.6
break A}x=1
break A}return x},
$S:51}
A.aDI.prototype={
$1(d){var x=this.a
if(!x.Q)x.b.yZ(x.d.dx)},
$S:2}
A.aDK.prototype={
$1(d){return d.e},
$S:z+37}
A.aDJ.prototype={
$0(){var x=this.a.c
x.a=this.b
x.S()
return null},
$S:0}
A.b9L.prototype={
$0(){var x=$.a9.aC$.x.h(0,this.a.e)
return x==null?null:x.gae()},
$S:1259}
A.ban.prototype={
$1(d){return this.a.aGp()},
$S:2}
A.ba2.prototype={
$1(d){return d.a==="hoy"},
$S:z+4}
A.ba3.prototype={
$0(){var x,w=this.b,v=this.a,u=v.c,t=w.gnN()
v=this.c?v.a:v.b
x=$.ag()
x=new A.No(u,t,new A.ack(x),v,D.cq,D.v8,x)
x.a_(w.gaGr())
return w.w=x},
$S:0}
A.ba4.prototype={
$1(d){var x=this.a
x.y=!0
x.afS()},
$S:11}
A.ba_.prototype={
$0(){this.a.B4()
return null},
$S:0}
A.baj.prototype={
$1(d){var x=this.a.a
return B.cH(new B.ao(x,new A.bak(d),B.ah(x).j("ao<1>")))},
$S:z+42}
A.bak.prototype={
$1(d){var x=d.a
return x===this.a&&x!=="hoy"},
$S:z+4}
A.bai.prototype={
$1(d){return d.a!=="hoy"},
$S:z+4}
A.bah.prototype={
$0(){return this.a.z=!0},
$S:0}
A.b9P.prototype={
$0(){return this.a.Q=this.b},
$S:0}
A.ba1.prototype={
$0(){return this.a.as=!0},
$S:0}
A.ba5.prototype={
$0(){return this.a.ch++},
$S:0}
A.ba6.prototype={
$0(){var x=this.a
x.at=this.b
x.x=!0},
$S:0}
A.bag.prototype={
$0(){var x=this.a
x.at=x.x=!1;++x.ch},
$S:0}
A.b9M.prototype={
$0(){return this.a.ax=null},
$S:0}
A.ba0.prototype={
$0(){var x,w,v=this.a
if(v.c==null||v.ay||v.dx.gbL())return
x=$.a9.aC$.d.c
if(x==null||C.c.v(v.dx.gdi(),x)){w=v.db
w=w==null?null:w.b
w=w===!0}else w=!1
if(w)v.dx.by()},
$S:0}
A.b9S.prototype={
$0(){var x=this.a
if(x.c!=null)x.P(new A.b9R(x))},
$S:0}
A.b9R.prototype={
$0(){return this.a.fy=!0},
$S:0}
A.b9T.prototype={
$0(){var x=this.a
if(x.c!=null)x.P(new A.b9Q(x))},
$S:0}
A.b9Q.prototype={
$0(){return this.a.k2=!0},
$S:0}
A.b9Z.prototype={
$1(d){var x,w=!1
if(this.a.c!=null){x=this.b
if(x!=null){w=x.e
w=w==null?null:w.e!=null
w=w===!0&&x.b&&C.c.cm(x.gdi(),B.fr())}}if(w)this.b.by()},
$S:2}
A.bam.prototype={
$2(d,e){var x,w=B.Q(1/0,e.a,e.b),v=B.Q(1/0,e.c,e.d),u=B.P(d,C.ag,y.l).w,t=B.al(d,C.w)
t=t==null?null:t.gah()
x=this.b
return new B.d8(new A.bal(this.a,x,new A.EY(new B.y(w,v),u.r,C.b.t((t==null?C.t:t).a0(14)/14,1,1.3))),null,x,null)},
$S:157}
A.bal.prototype={
$2(d,e){return this.a.aGy(d,this.b,this.c)},
$S:33}
A.ba7.prototype={
$0(){var x=this.a
x.r=null
x.S()
return null},
$S:0}
A.bab.prototype={
$1(d){return new B.jj(C.ds,C.j,!0,C.aN,!1,this.a?d.$0():C.a9,null)},
$S:1260}
A.ba8.prototype={
$0(){return new A.zs(this.b,this.c,this.a.gqB(),null)},
$S:z+43}
A.ba9.prototype={
$0(){return new A.Ew(this.a,null)},
$S:z+44}
A.baa.prototype={
$0(){var x=this.b,w=x.as,v=this.a,u=v.b.a
return new A.tp(!w,new A.Nf(B.OO(u,C.c.d2(u,v.a)+1),v.b.ajm(v.a),x.gnN().y,this.c,x.gqB(),x.gUn(),null),null)},
$S:z+45}
A.bad.prototype={
$0(){return this.a.acC(!1)},
$S:0}
A.bae.prototype={
$0(){return this.a.acC(!0)},
$S:0}
A.baf.prototype={
$1(d){var x=this.a
x.P(new A.bac(x,d))
x.RW()},
$S:z+46}
A.bac.prototype={
$0(){return this.a.ax=this.b},
$S:0}
A.b9N.prototype={
$1(d){this.a.sa1X(d)
return d},
$S:4}
A.b9O.prototype={
$1(d){this.a.sa1X(d)
return d},
$S:4}
A.b9X.prototype={
$0(){return A.bC_(this.a,this.b)},
$S:z+47}
A.b9Y.prototype={
$1(d){var x,w=null,v=d.b.length,u=y.p,t=B.a([new B.cR("Intervalo PBDB",this.b,w),new B.cR("Registros con paleoposici\xf3n",""+v,w),D.b2_],u)
if(v!==0){v=this.a
x=this.c
t.push(B.ar(B.a([B.b1(B.ex(B.w(v.CW===x.a?"Ocultar f\xf3siles":"Ver en el globo",w,w,w,w,w,w,w,w,w,w),new A.b9V(v,x,d),w),1),new B.lg(!1,new A.b9W(d),"Exportar f\xf3siles",w)],u),C.r,C.f,C.i,0,w))}return B.S(t,C.r,w,C.f,C.i,0,C.k)},
$S:z+48}
A.b9V.prototype={
$0(){var x=this.a
x.P(new A.b9U(x,this.b,this.c))
x.w.f0(D.cq)},
$S:0}
A.b9U.prototype={
$0(){var x,w,v,u=this.a,t=this.b.a
u.CW=u.CW===t?null:t
t=B.a([],y.eH)
for(x=this.c.b,w=x.length,v=0;v<w;++v)t.push(x[v].w)
u.cx=t},
$S:0}
A.b9W.prototype={
$0(){var x,w,v,u,t,s,r,q="[^a-z0-9]+",p=this.a,o=p.a,n=B.c_(q,!0,!1)
n=B.cb(o.toLowerCase(),n,"_")
x=B.c_("^_+|_+$",!0,!1)
w=B.cb(n,x,"")
n=p.c
x=B.dd(n,!0)
v=B.cb(x,"-","")
x=w.length===0?"pbdb":w
u=A.cgd(p)
t=B.dd(n,!1)
p=""+p.b.length
s=C.e.aI(t,0,10)
r=B.cb(s,"-","")
s=B.c_(q,!0,!1)
return new B.m2("nautila_fosiles_"+x+"_"+v+".csv",u,new B.oc("Paleobiology Database (PBDB), CC BY 4.0 (https://paleobiodb.org). Ocurrencias f\xf3siles marinas del intervalo "+o+" ("+p+" registros con paleocoordenadas reconstruidas por modelo tect\xf3nico). Consultado v\xeda Nautila (https://nautila.app) el "+t+".",C.c.aG(B.a(["@misc{pbdb_"+B.cb(o.toLowerCase(),s,"_")+"_"+r+",","  author = {{Paleobiology Database}},","  title = {{Marine fossil occurrences for "+B.a2l(o)+"}},","  howpublished = {Paleobiology Database API v1.2, CC BY 4.0},","  year = {"+B.cj(n.bY())+"},","  url = {https://paleobiodb.org},","  note = {"+p+" registros marinos con paleocoordenadas. Consultado v\xeda Nautila el "+t+".},","}"],y.s),"\n")))},
$S:60}
A.baM.prototype={
$1(d){var x=this.a
if(x.c!=null)x.IY(x.a.d).by()},
$S:2}
A.baE.prototype={
$0(){return this.a.HF(-1)},
$S:0}
A.baF.prototype={
$0(){return this.a.HF(1)},
$S:0}
A.baG.prototype={
$0(){var x=this.a
return x.HF(-x.gR0())},
$S:0}
A.baH.prototype={
$0(){var x=this.a
return x.HF(x.gR0())},
$S:0}
A.baD.prototype={
$1(d){return this.a.IY(d).gbL()},
$S:z+4}
A.baK.prototype={
$2(a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=null,a4={}
a4.a=a4.b=null
x=this.a
w=x.a
w.toString
v=w.c
u=w.d
a4.b=u
a4.a=w.f
t=x.gR0()
s=C.b.bZ(v.length/t)
r=this.b
q=a6.d
p=r.Ys(new B.y(B.Q(1/0,a6.a,a6.b),B.Q(1/0,a6.c,q)))
o=this.c
n=p.b
m=A.c9M(a5,v,new B.y((p.a-o*(t-1))/t-6,(n-o*(s-1))/s-6),B.b3(w.e.a)===C.D)
l=new B.O(3,3,3,3).an3(m.c)
k=l.b+o
j=k*s-o-n
w=x.f
if(w==null)w=x.f=B.kP(Math.max(0,Math.min(j,r.b+(C.h.dM(C.c.d2(v,u),t)+0.5)*k-q/2)),!0,a3,a3)
i=new A.baL(a4,x,l,m)
x=j>0.5
q=x?a3:C.vG
n=y.p
h=B.a([],n)
for(g=B.ah(v),f=g.c,g=g.j("ei<1>"),e=0;e<v.length;e+=t){d=B.a([],n)
for(a0=new B.ei(v,e,a3,g),a0.jE(v,e,a3,f),a0=a0.hU(0,t),a1=a0.$ti,a0=new B.b9(a0,a0.gI(0),a1.j("b9<aB.E>")),a1=a1.j("aB.E");a0.p();){a2=a0.d
d.push(i.$1(a2==null?a1.a(a2):a2))}h.push(B.ar(d,C.r,C.f,C.i,o,a3))}w=B.a([B.dw(B.S(h,C.r,a3,C.f,C.i,o,C.k),C.p,w,C.a1,a3,r,q,a3,!1,C.a_)],n)
if(x)w.push(B.bg(a3,D.af_,r.b,a3,0,0,0,a3))
return B.aF(C.E,w,C.p,C.a6,a3)},
$S:126}
A.baL.prototype={
$1(d){var x=this,w=d.a,v=w==="hoy"?"Aqu\xed y ahora":"Hace "+A.KR(d.y),u=x.a,t=u.b,s=x.d
return B.ua(B.bW(new A.baI(u,d,s),null,d.c+". "+v,44,x.b.IY(d),d===t,new A.baJ(u,d),s.a.a[5]+3,C.fN,null),new B.au(w,y.O),x.c)},
$S:z+49}
A.baJ.prototype={
$0(){return this.a.a.$1(this.b)},
$S:0}
A.baI.prototype={
$2(d,e){var x=this.b
return new A.If(x,this.c,x===this.a.b,e,null)},
$S:z+50}
A.bbE.prototype={
$1(d){var x=this
return x.a.bn(A.zr(x.b,C.c.ga8(x.c)).A7(d,x.d.a[2]))},
$S:141}
A.bbz.prototype={
$1(d){var x=d.a==="hoy"?"Aqu\xed y ahora":"Hace "+A.KR(d.y)
return A.bXw(B.cb(x," ","\xa0"),this.a)>this.b},
$S:z+4}
A.bbA.prototype={
$1(d){return this.a.bn(A.zr(this.b,this.c).FB(d).ep(D.ari))},
$S:141}
A.bbF.prototype={
$1(d){return J.rD(d,new A.bbG(),y.i).bx(0,C.ba)},
$S:1261}
A.bbG.prototype={
$1(d){return d.a.b},
$S:1262}
A.bbB.prototype={
$2(d,e){return new B.c3(d,e.b,y.e)},
$S:z+51}
A.bbC.prototype={
$1(d){return d.b},
$S:1263}
A.bbD.prototype={
$2(d,e){var x,w=d.r
w.toString
x=e.r
x.toString
return w<=x?d:e},
$S:1264}
A.b5s.prototype={
$4(d,e,f,g){var x=null
return new B.a8(x,f,new B.b8(new B.cK(0,g),1,x,B.w(d,x,x,x,x,x,e,this.a.a?C.aA:C.ae,x,x,C.t),x),x)},
$S:1265}
A.b6f.prototype={
$2(d,e){var x=null
return B.jT(new B.be(new B.at(C.n.A(e?0.1:0),x,x,x,x,x,C.bx),C.X,B.cy(new A.pZ(D.BS,C.n,this.a.d,x),x,x),x),48)},
$S:58}
A.aEV.prototype={
$5$alignment$alignmentPolicy$curve$duration(d,e,f,g,h){var x
d.by()
x=d.e
if(x!=null)B.qK(x,0.5,C.eF,C.bh,C.u)},
$1(d){var x=null
return this.$5$alignment$alignmentPolicy$curve$duration(d,x,x,x,x)},
$2$alignmentPolicy(d,e){return this.$5$alignment$alignmentPolicy$curve$duration(d,null,e,null,null)},
$4$alignment$curve$duration(d,e,f,g){return this.$5$alignment$alignmentPolicy$curve$duration(d,e,null,f,g)},
$S:193}
A.aGc.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o
for(x=B.bd(this.a.a,0,y.dc),w=J.a3(x.a),x=x.b,v=new B.b4(w,x),u=this.c,t=d.a,s=this.b;v.p();){r=v.c
r=r>=0?new B.j(x+r,w.gC()):B.V(B.ay())
q=r.b
p=q.a
o=q.c
J.aj(t.save())
t.translate(p.a-o.a*s,p.b-o.b*s)
t.scale(s,s)
u[r.a].a1(d,C.j)
t.restore()}},
$S:39}
A.aGb.prototype={
$1(d){var x,w,v,u,t,s=this
d.a0(0.25)
x=s.a
$.n()
w=B.o()
v=s.b
u=s.c
t=s.d
w.sks(B.qb(v.a*u*t,v.b*u*t,C.ck))
d.dz(new B.i(0,0,0+x.a,0+x.b),w)
s.e.$1(d)
d.a.restore()},
$S:39}
A.aGd.prototype={
$3(d,e,f){var x,w
if(f<0.004)return
x=this.a.a
$.n()
w=B.o()
w.r=B.rT(0,0,0,f).gl()
w.Q=C.eu
this.b.ht(d,e,x,w)},
$S:1266}
A.aJa.prototype={
$1(d){var x,w,v,u,t=this.a,s=t.y=!1,r=t.w.$0()
if(t.z||r==null||r.y==null)return
x=B.a([],y.x)
for(w=t.x,w=B.di(w,w.r,B.I(w).c),v=w.$ti.c;w.p();){u=w.d
if(u==null)u=v.a(u)
if(u.y!=null?u.fy!=null:s){u=A.c5d(u,r)
if(u!=null)x.push(u)}}if(!B.de(x,t.a))t.sl(x)},
$S:2}
A.aJb.prototype={
$1(d){var x=d.b9(this.a),w=d.gD()
return B.f_(x,new B.i(0,0,0+w.a,0+w.b))},
$S:1267}
A.aJd.prototype={
$1(d){return this.a.ay=!1},
$S:2}
A.aJc.prototype={
$1(d){var x=this.a
if(x.f.length!==0)x.S()},
$S:2}
A.bn7.prototype={
$0(){var x=this.a,w=this.b
x.b=x.b*10+(w.glB()-48);++x.a;++w.b},
$S:0}
A.aW9.prototype={
$2(d,e){var x=this.a,w=x.d
return B.bs(null,null,null,new A.apO(e,w,x.e,D.auQ,new B.cO(B.a([e,w],y.A))),C.M)},
$S:50}
A.bre.prototype={
$1(d){return B.K(this.a,this.b,d).rt()+0.05},
$S:1}
A.b7S.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.w)x.a.c.w.$1(!1)},
$S:2}
A.bxH.prototype={
$1(d){return d.a===this.a},
$S:z+52}
A.bxG.prototype={
$1(d){var x,w,v,u,t,s,r,q=null,p=y.p,o=B.a([],p)
for(x=J.a3(d),w=this.a,v=w.e,u=w.d,w=w.f,t=this.b;x.p();){s=x.gC()
r=s.a
C.c.E(o,B.a([new B.b8(new B.cK(r[2]*2-1,0),q,q,new A.aq9(s,u,v.h(0,r[0])),q),new B.a8(q,t,q,w.h(0,r[0]))],p))}return B.S(o,C.y,q,C.f,C.i,0,C.k)},
$S:z+53}
A.btp.prototype={
$0(){return this.b.d.r.$1(this.a.c)},
$S:0}
A.bto.prototype={
$2(d,e){var x=this,w=null,v=x.a,u=x.c
return new B.a8(v.a,w,B.S(B.a([B.w(x.b,w,w,w,w,w,u.A6(13).ep(D.ar_),C.aA,w,w,w),B.w(v.c.c,w,w,w,w,w,u.Pd(17,C.Y).ep(D.EC),C.aA,w,w,w),new A.ahR(e,new A.pD(v.c,x.d,v.b,w),w)],y.p),C.r,w,C.f,C.I,2,C.b4I),w)},
$S:58}
A.btq.prototype={
$2(d,e){var x=this.a.d
return new A.Ib(e,7+C.h.G(x*37,5),x*1.7,new B.cB(this.b,null),null)},
$S:z+54}
A.b2a.prototype={
$2(d,e){return this.a.wA(d,e)},
$S:19}
A.aYM.prototype={
$2(d,e){var x,w=e.ax
w.toString
x=d.ax
x.toString
return C.b.bc(w,x)},
$S:z+55}
A.aYN.prototype={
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
w=Math.min(w,g/A.au2(t,s,r).b)}h=B.a([],y.p)
s=y.T
i=B.a4(i,s)
i.push(D.nv)
i=B.bd(i,0,s)
s=J.a3(i.a)
i=i.b
r=new B.b4(s,i)
q=k.c
while(r.p()){p={}
o=r.c
o=o>=0?new B.j(i+o,s.gC()):B.V(B.ay())
p.a=null
t=p.a=o.b
n=v.h(0,t.z)
if(n!=null){m=t.ax
m.toString
m=A.au2(t,n,m)
l=Math.max(m.a*w,6)
m=Math.max(m.b*w,6)
p=t===D.nv?j:new A.aYL(p,x)
h.push(new A.aoo(t,n,new B.y(l,m),q,o.a===0,p,j))}}i=k.e
if(i.length!==0)h.push(B.cn(C.aF,new B.bu(C.nz,B.w("Sin medida fiable, no se pueden comparar: "+C.c.aG(i,", ")+".",j,j,j,j,j,k.f.qj(13,C.n.A(0.85)),j,j,j,j),j),C.v,j,j,j,j,j,j,D.Bv,j,j,j))
return B.S(h,C.y,j,C.f,C.i,0,C.k)},
$S:68}
A.aYL.prototype={
$0(){return this.b.f.$1(this.a.a)},
$S:0}
A.bp4.prototype={
$1(d){var x=null,w=d?C.Ag:x,v=this.a,u=v.r?x:D.yd
v=v.f===0?10:6
return new B.be(new B.at(w,x,u,x,x,x,C.x),C.X,new B.Y(new B.O(0,v,0,v),this.b,x),x)},
$S:170}
A.bp2.prototype={
$2(d,e){return this.a.$1(e)},
$S:53}
A.awr.prototype={
$2(d,e){var x,w,v,u,t,s=this,r=null,q=e.b,p=s.b,o=p?190:20,n=s.c,m=n.a,l=s.d
n=n.b
x=Math.min((q-o)/(m+l.a),114/Math.max(n,l.b))
w=l.a4(0,x)
m=Math.max(m*x,2)
l=s.a
v=l.a4b(new B.y(m,Math.max(n*x,2)))
u=B.w(s.e,r,r,r,r,r,s.f,r,r,r,r)
o=w.a
n=y.p
l=B.a([B.bg(0,s.r?new A.afb(w.a,r):new A.pD(D.nv,s.w,l.a4b(w),r),r,r,0,r,r,r),B.bg(0,new A.pD(l.c,s.x,v,r),r,r,o+16-(v.a-m)/2,r,r,r)],n)
if(p)l.push(B.bg(4,u,r,r,Math.min(o+m+28,q-s.y),r,r,r))
t=new B.a8(q,120,B.aF(C.E,l,C.v,C.a6,r),r)
return p?t:B.S(B.a([t,u],n),C.q,r,C.f,C.I,6,C.k)},
$S:224}
A.brV.prototype={
$0(){var x=this,w=x.a
w.e=x.b
w.f=x.c
w.r=x.d},
$S:0}
A.brW.prototype={
$1(d){this.a.ag0(d.a)
return!0},
$S:96}
A.brX.prototype={
$1(d){this.a.ag0(d.a)
return!0},
$S:154}
A.brY.prototype={
$2(d,e){var x,w,v=null,u=this.a,t=u.a
t.toString
u=u.r
x=u?C.p:C.v
w=this.b?C.fZ:new B.a6(0,1/0,e.d,1/0)
return B.dw(new B.bu(w,t.ie(d,u),v),x,v,C.bs,v,v,v,v,!1,C.a_)},
$S:163}
A.bs_.prototype={
$1(d){return d?C.a3:C.V},
$S:1268}
A.brZ.prototype={
$1(d){var x,w,v,u=this.b,t=Math.min(24/(u?d.c-d.a:d.d-d.b),0.5),s=u?C.U:C.a8
u=u?C.ao:C.ab
x=B.a([0,t,1-t,1],y.n)
w=this.c
v=this.a
return new B.ci(s,u,C.m,B.a([w.$1(v.e),C.V,C.V,w.$1(v.f)],y.W),x,null).eF(d)},
$S:166}
A.axo.prototype={
$1(d){var x,w,v=B.a([],y.p)
for(x=d.length,w=0;w<d.length;d.length===x||(0,B.p)(d),++w)v.push(new A.mi(d[w],null))
return v},
$S:z+56}
A.axn.prototype={
$0(){return this.b.y.$1(this.a.a)},
$S:0}
A.axp.prototype={
$0(){return this.a.z.$1(D.jJ)},
$S:0}
A.axq.prototype={
$0(){return this.a.z.$1(D.jI)},
$S:0}
A.axr.prototype={
$0(){return this.b.Q.$1(this.a.a)},
$S:0}
A.b7V.prototype={
$0(){var x=this.a
return x.P(new A.b7T(x))},
$S:0}
A.b7T.prototype={
$0(){var x=this.a
return x.d=!x.gVN()},
$S:0}
A.b7U.prototype={
$2(d,e){var x=null,w=this.a
return new B.b8(C.U,1,1,B.w("Con m\xe1s detalle",x,x,x,x,x,w.oJ(14,e?C.l:w.a.ay,C.bi),x,x,x,x),x)},
$S:101}
A.b42.prototype={
$1(d){return B.mn(0,4,this.a.a*d,12,C.dU)},
$S:1269}
A.bka.prototype={
$2(d,e){var x=null,w=this.c,v=B.w(this.b,x,x,x,x,x,w.qj(15,D.h5),x,x,x,x)
w=w.Ac(34,1.1)
return new B.be(D.Uq,C.X,new B.Y(C.tB,B.S(B.a([v,new A.fN(this.a.c.b,w.b6H(e?C.eK:x,0.6),!1,!1,x)],y.p),C.q,x,C.f,C.i,0,C.k),x),x)},
$S:69}
A.bng.prototype={
$1(d){var x=this.a
if(x.c!=null)x.a.c.r.$1(x.y)},
$S:2}
A.bne.prototype={
$1(d){this.a.ago()
return!1},
$S:96}
A.bnf.prototype={
$1(d){var x=this.a,w=this.b
return new B.ci(C.a8,C.ab,C.m,B.a([C.a3,C.F,C.F,x.a>0?C.a3:C.F],y.W),B.a([x.c/w,x.b/w,1-x.a/w,1],y.n),null).eF(d)},
$S:166}
A.bwN.prototype={
$2(d,e){var x=null,w=this.a,v=A.KK(w.b,w.c,e.b,w.d,w.a),u=w.a?v.a.a:x
return new B.a8(u,x,B.w(w.b,x,x,x,x,x,v.b,x,x,x,w.d),x)},
$S:230};(function aliases(){var x=A.a1j.prototype
x.axB=x.i
x=A.a19.prototype
x.axo=x.i
x=A.a1a.prototype
x.axq=x.ap
x.axp=x.i
x=A.a1b.prototype
x.axr=x.i
x=A.a1c.prototype
x.axt=x.ap
x.axs=x.i
x=A.a1d.prototype
x.axu=x.i
x=A.a1f.prototype
x.axx=x.ap
x.axw=x.i})();(function installTearOffs(){var x=a._static_1,w=a._instance_2u,v=a._instance_0u,u=a._instance_1u,t=a.installStaticTearOff
x(A,"ceH","c9l",8)
w(A.UE.prototype,"gaAh","aAi",1)
var s
v(s=A.UF.prototype,"gaAk","aAl",0)
u(s,"gaAm","aAn",13)
v(A.WH.prototype,"ghw","d1",0)
u(A.a5y.prototype,"gaFK","a7N",25)
x(A,"cfX","Db",57)
v(s=A.Wv.prototype,"gabb","abc",0)
v(s,"gRN","aFM",0)
v(s=A.Nh.prototype,"gZG","Eh",0)
v(s,"gbE","i",0)
v(s=A.W3.prototype,"gaGY","a89",0)
v(s,"gaQh","ac8",0)
v(s,"ghw","d1",0)
v(s,"gRQ","aG8",0)
u(s,"gaG6","aG7",8)
v(s,"gae7","aWY",0)
v(s,"gaFO","aFP",0)
u(s,"gaFT","aFU",16)
u(s,"gaFV","aFW",17)
u(s,"gaG0","aG1",18)
u(s,"gaG2","aG3",19)
u(s,"gaFZ","aG_",11)
u(s,"gaFX","aFY",21)
w(s,"gaFR","aFS",1)
v(A.Nk.prototype,"gbE","i",0)
w(A.Nj.prototype,"gaGa","aGb",23)
v(A.a0M.prototype,"ghw","d1",0)
v(A.Ni.prototype,"gbE","i",0)
x(A,"cfY","bBW",58)
v(A.SK.prototype,"gbE","i",0)
v(s=A.W5.prototype,"ghw","d1",0)
u(s,"gaQx","acd",29)
x(A,"cg1","cj1",5)
x(A,"cfZ","cfi",5)
x(A,"cg_","chK",5)
x(A,"cg0","ciz",5)
v(s=A.W6.prototype,"gRU","RV",0)
v(s,"ghw","d1",0)
u(s,"gaWW","aWX",32)
v(s=A.No.prototype,"gaoY","beb",0)
v(s,"gb5u","XM",0)
v(s,"gbgR","bgS",0)
u(s,"gNY","nl",35)
u(s,"gbhq","bhr",36)
v(s,"gbE","i",0)
v(s=A.W9.prototype,"gaIZ","a9m",0)
v(s,"ga7Y","a7Z",0)
v(s,"ga8A","aHU",0)
v(s,"gaWJ","aWK",0)
v(s,"ga4v","aAJ",0)
u(s,"gUn","aVx",38)
u(s,"gaGw","aGx",10)
u(s,"gaGB","aGC",10)
w(s,"gaGu","aGv",1)
w(s,"gaNm","aau",1)
v(s,"gaaq","aN8",0)
u(s,"gac4","aQ9",60)
v(s,"gaGr","aGs",0)
v(s=A.Wb.prototype,"ghw","d1",0)
w(s,"gaGD","aGE",1)
v(A.P_.prototype,"gbE","i",0)
v(A.VI.prototype,"gaYV","aYW",0)
v(s=A.Yy.prototype,"gb0j","ago",0)
v(s,"gVP","b0k",0)
v(A.a0y.prototype,"ghw","d1",0)
t(A,"chW",0,null,["$19$background$backgroundColor$color$decoration$decorationColor$decorationStyle$decorationThickness$fontFeatures$fontSize$fontStyle$fontWeight$foreground$height$letterSpacing$locale$shadows$textBaseline$textStyle$wordSpacing","$0","$2$fontSize$height","$1$fontWeight","$1$height","$1$color","$2$color$fontSize","$2$color$fontSize","$2$fontSize$fontWeight","$3$color$fontSize$height","$4$color$fontSize$height$shadows","$4$color$fontSize$height$letterSpacing","$3$color$height$letterSpacing","$2$fontSize$letterSpacing","$1$shadows","$3$color$fontSize$letterSpacing","$3$color$fontWeight$letterSpacing","$1$fontSize","$1$fontStyle","$3$color$fontSize$height","$2$color$shadows","$2$color$fontWeight","$2$color$fontWeight","$2$color$letterSpacing","$3$fontSize$fontWeight$height","$2$color$height","$1$letterSpacing","$1$fontFeatures","$2$fontSize$fontStyle","$3$color$letterSpacing$shadows","$4$fontSize$height$letterSpacing$shadows","$2$decoration$decorationColor","$3$fontSize$height$letterSpacing","$3$color$fontStyle$fontWeight","$4$color$fontSize$height$shadows","$3$color$fontSize$fontStyle","$3$fontSize$height$shadows","$2$height$shadows","$5$color$fontSize$fontStyle$height$shadows","$4$color$fontSize$fontWeight$height","$2$fontSize$shadows","$3$fontSize$letterSpacing$shadows","$3$color$height$shadows","$5$color$fontSize$height$letterSpacing$shadows","$3$color$fontSize$shadows","$3$color$decoration$decorationColor","$2$color$height","$5$color$fontSize$fontWeight$height$letterSpacing","$1$textStyle","$18$background$backgroundColor$color$decoration$decorationColor$decorationStyle$decorationThickness$fontFeatures$fontSize$fontStyle$fontWeight$foreground$height$letterSpacing$locale$shadows$textBaseline$wordSpacing","$2$decoration$decorationThickness","$4$color$decoration$fontSize$shadows","$5$color$decoration$decorationColor$decorationThickness$fontSize","$3$color$fontSize$letterSpacing","$2$color$letterSpacing","$3$color$fontSize$letterSpacing","$4$fontSize$fontWeight$height$letterSpacing","$4$color$decoration$decorationColor$fontSize","$4$color$fontSize$fontStyle$height","$3$fontSize$fontStyle$height","$3$fontSize$fontWeight$letterSpacing","$4$color$fontSize$height$letterSpacing"],["cq",function(){var r=null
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
return A.cq(r,r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cq(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,r,r,r,r)},function(d,e){var r=null
return A.cq(r,r,d,r,r,r,r,r,r,r,r,r,r,r,r,e,r,r,r)},function(d,e){var r=null
return A.cq(r,r,d,r,r,r,r,r,r,r,e,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cq(r,r,d,r,r,r,r,r,r,r,e,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cq(r,r,d,r,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r)},function(d,e,f){var r=null
return A.cq(r,r,r,r,r,r,r,r,d,r,e,r,f,r,r,r,r,r,r)},function(d,e){var r=null
return A.cq(r,r,d,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r,r)},function(d){var r=null
return A.cq(r,r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,r,r,r)},function(d){var r=null
return A.cq(r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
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
return A.cq(r,r,d,r,r,r,r,r,e,r,r,r,f,g,r,r,r,r,r)}],3,0)
t(A,"chX",0,null,["$19$background$backgroundColor$color$decoration$decorationColor$decorationStyle$decorationThickness$fontFeatures$fontSize$fontStyle$fontWeight$foreground$height$letterSpacing$locale$shadows$textBaseline$textStyle$wordSpacing","$0","$2$fontSize$height","$1$fontWeight","$1$height","$1$color","$2$color$fontSize","$2$color$fontSize","$2$fontSize$fontWeight","$3$color$fontSize$height","$4$color$fontSize$height$shadows","$4$color$fontSize$height$letterSpacing","$3$color$height$letterSpacing","$2$fontSize$letterSpacing","$1$shadows","$3$color$fontSize$letterSpacing","$3$color$fontWeight$letterSpacing","$1$fontSize","$1$fontStyle","$3$color$fontSize$height","$2$color$shadows","$2$color$fontWeight","$2$color$fontWeight","$2$color$letterSpacing","$3$fontSize$fontWeight$height","$2$color$height","$1$letterSpacing","$1$fontFeatures","$2$fontSize$fontStyle","$3$color$letterSpacing$shadows","$4$fontSize$height$letterSpacing$shadows","$2$decoration$decorationColor","$3$fontSize$height$letterSpacing","$3$color$fontStyle$fontWeight","$4$color$fontSize$height$shadows","$3$color$fontSize$fontStyle","$3$fontSize$height$shadows","$2$height$shadows","$5$color$fontSize$fontStyle$height$shadows","$4$color$fontSize$fontWeight$height","$2$fontSize$shadows","$3$fontSize$letterSpacing$shadows","$3$color$height$shadows","$5$color$fontSize$height$letterSpacing$shadows","$3$color$fontSize$shadows","$3$color$decoration$decorationColor","$2$color$height","$5$color$fontSize$fontWeight$height$letterSpacing","$1$textStyle","$18$background$backgroundColor$color$decoration$decorationColor$decorationStyle$decorationThickness$fontFeatures$fontSize$fontStyle$fontWeight$foreground$height$letterSpacing$locale$shadows$textBaseline$wordSpacing","$2$decoration$decorationThickness","$4$color$decoration$fontSize$shadows","$5$color$decoration$decorationColor$decorationThickness$fontSize","$3$color$fontSize$letterSpacing","$2$color$letterSpacing","$3$color$fontSize$letterSpacing","$4$fontSize$fontWeight$height$letterSpacing","$4$color$decoration$decorationColor$fontSize","$4$color$fontSize$fontStyle$height","$3$fontSize$fontStyle$height","$3$fontSize$fontWeight$letterSpacing","$4$color$fontSize$height$letterSpacing"],["cs",function(){var r=null
return A.cs(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cs(r,r,r,r,r,r,r,r,d,r,r,r,e,r,r,r,r,r,r)},function(d){var r=null
return A.cs(r,r,r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.cs(r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,r,r,r,r)},function(d){var r=null
return A.cs(r,r,d,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cs(r,r,d,r,r,r,r,r,e,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cs(r,r,d,r,r,r,r,r,e,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cs(r,r,r,r,r,r,r,r,d,r,e,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cs(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cs(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,g,r,r,r)},function(d,e,f,g){var r=null
return A.cs(r,r,d,r,r,r,r,r,e,r,r,r,f,g,r,r,r,r,r)},function(d,e,f){var r=null
return A.cs(r,r,d,r,r,r,r,r,r,r,r,r,e,f,r,r,r,r,r)},function(d,e){var r=null
return A.cs(r,r,r,r,r,r,r,r,d,r,r,r,r,e,r,r,r,r,r)},function(d){var r=null
return A.cs(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,r)},function(d,e,f){var r=null
return A.cs(r,r,d,r,r,r,r,r,e,r,r,r,r,f,r,r,r,r,r)},function(d,e,f){var r=null
return A.cs(r,r,d,r,r,r,r,r,r,r,e,r,r,f,r,r,r,r,r)},function(d){var r=null
return A.cs(r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.cs(r,r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cs(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,r,r,r,r)},function(d,e){var r=null
return A.cs(r,r,d,r,r,r,r,r,r,r,r,r,r,r,r,e,r,r,r)},function(d,e){var r=null
return A.cs(r,r,d,r,r,r,r,r,r,r,e,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cs(r,r,d,r,r,r,r,r,r,r,e,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cs(r,r,d,r,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r)},function(d,e,f){var r=null
return A.cs(r,r,r,r,r,r,r,r,d,r,e,r,f,r,r,r,r,r,r)},function(d,e){var r=null
return A.cs(r,r,d,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r,r)},function(d){var r=null
return A.cs(r,r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,r,r,r)},function(d){var r=null
return A.cs(r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cs(r,r,r,r,r,r,r,r,d,e,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cs(r,r,d,r,r,r,r,r,r,r,r,r,r,e,r,f,r,r,r)},function(d,e,f,g){var r=null
return A.cs(r,r,r,r,r,r,r,r,d,r,r,r,e,f,r,g,r,r,r)},function(d,e){var r=null
return A.cs(r,r,r,d,e,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cs(r,r,r,r,r,r,r,r,d,r,r,r,e,f,r,r,r,r,r)},function(d,e,f){var r=null
return A.cs(r,r,d,r,r,r,r,r,r,e,f,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cs(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,g,r,r,r)},function(d,e,f){var r=null
return A.cs(r,r,d,r,r,r,r,r,e,f,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cs(r,r,r,r,r,r,r,r,d,r,r,r,e,r,r,f,r,r,r)},function(d,e){var r=null
return A.cs(r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,e,r,r,r)},function(d,e,f,g,h){var r=null
return A.cs(r,r,d,r,r,r,r,r,e,f,r,r,g,r,r,h,r,r,r)},function(d,e,f,g){var r=null
return A.cs(r,r,d,r,r,r,r,r,e,r,f,r,g,r,r,r,r,r,r)},function(d,e){var r=null
return A.cs(r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,e,r,r,r)},function(d,e,f){var r=null
return A.cs(r,r,r,r,r,r,r,r,d,r,r,r,r,e,r,f,r,r,r)},function(d,e,f){var r=null
return A.cs(r,r,d,r,r,r,r,r,r,r,r,r,e,r,r,f,r,r,r)},function(d,e,f,g,h){var r=null
return A.cs(r,r,d,r,r,r,r,r,e,r,r,r,f,g,r,h,r,r,r)},function(d,e,f){var r=null
return A.cs(r,r,d,r,r,r,r,r,e,r,r,r,r,r,r,f,r,r,r)},function(d,e,f){var r=null
return A.cs(r,r,d,e,f,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cs(r,r,d,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r,r)},function(d,e,f,g,h){var r=null
return A.cs(r,r,d,r,r,r,r,r,e,r,f,r,g,h,r,r,r,r,r)},function(d){var r=null
return A.cs(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,d,r)},function(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,a0,a1,a2){return A.cs(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,a0,a1,null,a2)},function(d,e){var r=null
return A.cs(r,r,r,d,r,r,e,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cs(r,r,d,e,r,r,r,r,f,r,r,r,r,r,r,g,r,r,r)},function(d,e,f,g,h){var r=null
return A.cs(r,r,d,e,f,r,g,r,h,r,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cs(r,r,d,r,r,r,r,r,e,r,r,r,r,f,r,r,r,r,r)},function(d,e){var r=null
return A.cs(r,r,d,r,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r)},function(d,e,f){var r=null
return A.cs(r,r,d,r,r,r,r,r,e,r,r,r,r,f,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cs(r,r,r,r,r,r,r,r,d,r,e,r,f,g,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cs(r,r,d,e,f,r,r,r,g,r,r,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cs(r,r,d,r,r,r,r,r,e,f,r,r,g,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cs(r,r,r,r,r,r,r,r,d,e,r,r,f,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cs(r,r,r,r,r,r,r,r,d,r,e,r,r,f,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cs(r,r,d,r,r,r,r,r,e,r,r,r,f,g,r,r,r,r,r)}],3,0)
t(A,"chY",0,null,["$19$background$backgroundColor$color$decoration$decorationColor$decorationStyle$decorationThickness$fontFeatures$fontSize$fontStyle$fontWeight$foreground$height$letterSpacing$locale$shadows$textBaseline$textStyle$wordSpacing","$0","$2$fontSize$height","$1$fontWeight","$1$height","$1$color","$2$color$fontSize","$2$color$fontSize","$2$fontSize$fontWeight","$3$color$fontSize$height","$4$color$fontSize$height$shadows","$4$color$fontSize$height$letterSpacing","$3$color$height$letterSpacing","$2$fontSize$letterSpacing","$1$shadows","$3$color$fontSize$letterSpacing","$3$color$fontWeight$letterSpacing","$1$fontSize","$1$fontStyle","$3$color$fontSize$height","$2$color$shadows","$2$color$fontWeight","$2$color$fontWeight","$2$color$letterSpacing","$3$fontSize$fontWeight$height","$2$color$height","$1$letterSpacing","$1$fontFeatures","$2$fontSize$fontStyle","$3$color$letterSpacing$shadows","$4$fontSize$height$letterSpacing$shadows","$2$decoration$decorationColor","$3$fontSize$height$letterSpacing","$3$color$fontStyle$fontWeight","$4$color$fontSize$height$shadows","$3$color$fontSize$fontStyle","$3$fontSize$height$shadows","$2$height$shadows","$5$color$fontSize$fontStyle$height$shadows","$4$color$fontSize$fontWeight$height","$2$fontSize$shadows","$3$fontSize$letterSpacing$shadows","$3$color$height$shadows","$5$color$fontSize$height$letterSpacing$shadows","$3$color$fontSize$shadows","$3$color$decoration$decorationColor","$2$color$height","$5$color$fontSize$fontWeight$height$letterSpacing","$1$textStyle","$18$background$backgroundColor$color$decoration$decorationColor$decorationStyle$decorationThickness$fontFeatures$fontSize$fontStyle$fontWeight$foreground$height$letterSpacing$locale$shadows$textBaseline$wordSpacing","$2$decoration$decorationThickness","$4$color$decoration$fontSize$shadows","$5$color$decoration$decorationColor$decorationThickness$fontSize","$3$color$fontSize$letterSpacing","$2$color$letterSpacing","$3$color$fontSize$letterSpacing","$4$fontSize$fontWeight$height$letterSpacing","$4$color$decoration$decorationColor$fontSize","$4$color$fontSize$fontStyle$height","$3$fontSize$fontStyle$height","$3$fontSize$fontWeight$letterSpacing","$4$color$fontSize$height$letterSpacing"],["ct",function(){var r=null
return A.ct(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.ct(r,r,r,r,r,r,r,r,d,r,r,r,e,r,r,r,r,r,r)},function(d){var r=null
return A.ct(r,r,r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.ct(r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,r,r,r,r)},function(d){var r=null
return A.ct(r,r,d,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.ct(r,r,d,r,r,r,r,r,e,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.ct(r,r,d,r,r,r,r,r,e,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.ct(r,r,r,r,r,r,r,r,d,r,e,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.ct(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.ct(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,g,r,r,r)},function(d,e,f,g){var r=null
return A.ct(r,r,d,r,r,r,r,r,e,r,r,r,f,g,r,r,r,r,r)},function(d,e,f){var r=null
return A.ct(r,r,d,r,r,r,r,r,r,r,r,r,e,f,r,r,r,r,r)},function(d,e){var r=null
return A.ct(r,r,r,r,r,r,r,r,d,r,r,r,r,e,r,r,r,r,r)},function(d){var r=null
return A.ct(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,r)},function(d,e,f){var r=null
return A.ct(r,r,d,r,r,r,r,r,e,r,r,r,r,f,r,r,r,r,r)},function(d,e,f){var r=null
return A.ct(r,r,d,r,r,r,r,r,r,r,e,r,r,f,r,r,r,r,r)},function(d){var r=null
return A.ct(r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.ct(r,r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.ct(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,r,r,r,r)},function(d,e){var r=null
return A.ct(r,r,d,r,r,r,r,r,r,r,r,r,r,r,r,e,r,r,r)},function(d,e){var r=null
return A.ct(r,r,d,r,r,r,r,r,r,r,e,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.ct(r,r,d,r,r,r,r,r,r,r,e,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.ct(r,r,d,r,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r)},function(d,e,f){var r=null
return A.ct(r,r,r,r,r,r,r,r,d,r,e,r,f,r,r,r,r,r,r)},function(d,e){var r=null
return A.ct(r,r,d,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r,r)},function(d){var r=null
return A.ct(r,r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,r,r,r)},function(d){var r=null
return A.ct(r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.ct(r,r,r,r,r,r,r,r,d,e,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.ct(r,r,d,r,r,r,r,r,r,r,r,r,r,e,r,f,r,r,r)},function(d,e,f,g){var r=null
return A.ct(r,r,r,r,r,r,r,r,d,r,r,r,e,f,r,g,r,r,r)},function(d,e){var r=null
return A.ct(r,r,r,d,e,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.ct(r,r,r,r,r,r,r,r,d,r,r,r,e,f,r,r,r,r,r)},function(d,e,f){var r=null
return A.ct(r,r,d,r,r,r,r,r,r,e,f,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.ct(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,g,r,r,r)},function(d,e,f){var r=null
return A.ct(r,r,d,r,r,r,r,r,e,f,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.ct(r,r,r,r,r,r,r,r,d,r,r,r,e,r,r,f,r,r,r)},function(d,e){var r=null
return A.ct(r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,e,r,r,r)},function(d,e,f,g,h){var r=null
return A.ct(r,r,d,r,r,r,r,r,e,f,r,r,g,r,r,h,r,r,r)},function(d,e,f,g){var r=null
return A.ct(r,r,d,r,r,r,r,r,e,r,f,r,g,r,r,r,r,r,r)},function(d,e){var r=null
return A.ct(r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,e,r,r,r)},function(d,e,f){var r=null
return A.ct(r,r,r,r,r,r,r,r,d,r,r,r,r,e,r,f,r,r,r)},function(d,e,f){var r=null
return A.ct(r,r,d,r,r,r,r,r,r,r,r,r,e,r,r,f,r,r,r)},function(d,e,f,g,h){var r=null
return A.ct(r,r,d,r,r,r,r,r,e,r,r,r,f,g,r,h,r,r,r)},function(d,e,f){var r=null
return A.ct(r,r,d,r,r,r,r,r,e,r,r,r,r,r,r,f,r,r,r)},function(d,e,f){var r=null
return A.ct(r,r,d,e,f,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.ct(r,r,d,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r,r)},function(d,e,f,g,h){var r=null
return A.ct(r,r,d,r,r,r,r,r,e,r,f,r,g,h,r,r,r,r,r)},function(d){var r=null
return A.ct(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,d,r)},function(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,a0,a1,a2){return A.ct(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,a0,a1,null,a2)},function(d,e){var r=null
return A.ct(r,r,r,d,r,r,e,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.ct(r,r,d,e,r,r,r,r,f,r,r,r,r,r,r,g,r,r,r)},function(d,e,f,g,h){var r=null
return A.ct(r,r,d,e,f,r,g,r,h,r,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.ct(r,r,d,r,r,r,r,r,e,r,r,r,r,f,r,r,r,r,r)},function(d,e){var r=null
return A.ct(r,r,d,r,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r)},function(d,e,f){var r=null
return A.ct(r,r,d,r,r,r,r,r,e,r,r,r,r,f,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.ct(r,r,r,r,r,r,r,r,d,r,e,r,f,g,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.ct(r,r,d,e,f,r,r,r,g,r,r,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.ct(r,r,d,r,r,r,r,r,e,f,r,r,g,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.ct(r,r,r,r,r,r,r,r,d,e,r,r,f,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.ct(r,r,r,r,r,r,r,r,d,r,e,r,r,f,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.ct(r,r,d,r,r,r,r,r,e,r,r,r,f,g,r,r,r,r,r)}],3,0)
t(A,"chZ",0,null,["$19$background$backgroundColor$color$decoration$decorationColor$decorationStyle$decorationThickness$fontFeatures$fontSize$fontStyle$fontWeight$foreground$height$letterSpacing$locale$shadows$textBaseline$textStyle$wordSpacing","$0","$2$fontSize$height","$1$fontWeight","$1$height","$1$color","$2$color$fontSize","$2$color$fontSize","$2$fontSize$fontWeight","$3$color$fontSize$height","$4$color$fontSize$height$shadows","$4$color$fontSize$height$letterSpacing","$3$color$height$letterSpacing","$2$fontSize$letterSpacing","$1$shadows","$3$color$fontSize$letterSpacing","$3$color$fontWeight$letterSpacing","$1$fontSize","$1$fontStyle","$3$color$fontSize$height","$2$color$shadows","$2$color$fontWeight","$2$color$fontWeight","$2$color$letterSpacing","$3$fontSize$fontWeight$height","$2$color$height","$1$letterSpacing","$1$fontFeatures","$2$fontSize$fontStyle","$3$color$letterSpacing$shadows","$4$fontSize$height$letterSpacing$shadows","$2$decoration$decorationColor","$3$fontSize$height$letterSpacing","$3$color$fontStyle$fontWeight","$4$color$fontSize$height$shadows","$3$color$fontSize$fontStyle","$3$fontSize$height$shadows","$2$height$shadows","$5$color$fontSize$fontStyle$height$shadows","$4$color$fontSize$fontWeight$height","$2$fontSize$shadows","$3$fontSize$letterSpacing$shadows","$3$color$height$shadows","$5$color$fontSize$height$letterSpacing$shadows","$3$color$fontSize$shadows","$3$color$decoration$decorationColor","$2$color$height","$5$color$fontSize$fontWeight$height$letterSpacing","$1$textStyle","$18$background$backgroundColor$color$decoration$decorationColor$decorationStyle$decorationThickness$fontFeatures$fontSize$fontStyle$fontWeight$foreground$height$letterSpacing$locale$shadows$textBaseline$wordSpacing","$2$decoration$decorationThickness","$4$color$decoration$fontSize$shadows","$5$color$decoration$decorationColor$decorationThickness$fontSize","$3$color$fontSize$letterSpacing","$2$color$letterSpacing","$3$color$fontSize$letterSpacing","$4$fontSize$fontWeight$height$letterSpacing","$4$color$decoration$decorationColor$fontSize","$4$color$fontSize$fontStyle$height","$3$fontSize$fontStyle$height","$3$fontSize$fontWeight$letterSpacing","$4$color$fontSize$height$letterSpacing"],["cu",function(){var r=null
return A.cu(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cu(r,r,r,r,r,r,r,r,d,r,r,r,e,r,r,r,r,r,r)},function(d){var r=null
return A.cu(r,r,r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.cu(r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,r,r,r,r)},function(d){var r=null
return A.cu(r,r,d,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cu(r,r,d,r,r,r,r,r,e,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cu(r,r,d,r,r,r,r,r,e,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cu(r,r,r,r,r,r,r,r,d,r,e,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cu(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cu(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,g,r,r,r)},function(d,e,f,g){var r=null
return A.cu(r,r,d,r,r,r,r,r,e,r,r,r,f,g,r,r,r,r,r)},function(d,e,f){var r=null
return A.cu(r,r,d,r,r,r,r,r,r,r,r,r,e,f,r,r,r,r,r)},function(d,e){var r=null
return A.cu(r,r,r,r,r,r,r,r,d,r,r,r,r,e,r,r,r,r,r)},function(d){var r=null
return A.cu(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,r)},function(d,e,f){var r=null
return A.cu(r,r,d,r,r,r,r,r,e,r,r,r,r,f,r,r,r,r,r)},function(d,e,f){var r=null
return A.cu(r,r,d,r,r,r,r,r,r,r,e,r,r,f,r,r,r,r,r)},function(d){var r=null
return A.cu(r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.cu(r,r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cu(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,r,r,r,r)},function(d,e){var r=null
return A.cu(r,r,d,r,r,r,r,r,r,r,r,r,r,r,r,e,r,r,r)},function(d,e){var r=null
return A.cu(r,r,d,r,r,r,r,r,r,r,e,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cu(r,r,d,r,r,r,r,r,r,r,e,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cu(r,r,d,r,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r)},function(d,e,f){var r=null
return A.cu(r,r,r,r,r,r,r,r,d,r,e,r,f,r,r,r,r,r,r)},function(d,e){var r=null
return A.cu(r,r,d,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r,r)},function(d){var r=null
return A.cu(r,r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,r,r,r)},function(d){var r=null
return A.cu(r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cu(r,r,r,r,r,r,r,r,d,e,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cu(r,r,d,r,r,r,r,r,r,r,r,r,r,e,r,f,r,r,r)},function(d,e,f,g){var r=null
return A.cu(r,r,r,r,r,r,r,r,d,r,r,r,e,f,r,g,r,r,r)},function(d,e){var r=null
return A.cu(r,r,r,d,e,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cu(r,r,r,r,r,r,r,r,d,r,r,r,e,f,r,r,r,r,r)},function(d,e,f){var r=null
return A.cu(r,r,d,r,r,r,r,r,r,e,f,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cu(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,g,r,r,r)},function(d,e,f){var r=null
return A.cu(r,r,d,r,r,r,r,r,e,f,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cu(r,r,r,r,r,r,r,r,d,r,r,r,e,r,r,f,r,r,r)},function(d,e){var r=null
return A.cu(r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,e,r,r,r)},function(d,e,f,g,h){var r=null
return A.cu(r,r,d,r,r,r,r,r,e,f,r,r,g,r,r,h,r,r,r)},function(d,e,f,g){var r=null
return A.cu(r,r,d,r,r,r,r,r,e,r,f,r,g,r,r,r,r,r,r)},function(d,e){var r=null
return A.cu(r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,e,r,r,r)},function(d,e,f){var r=null
return A.cu(r,r,r,r,r,r,r,r,d,r,r,r,r,e,r,f,r,r,r)},function(d,e,f){var r=null
return A.cu(r,r,d,r,r,r,r,r,r,r,r,r,e,r,r,f,r,r,r)},function(d,e,f,g,h){var r=null
return A.cu(r,r,d,r,r,r,r,r,e,r,r,r,f,g,r,h,r,r,r)},function(d,e,f){var r=null
return A.cu(r,r,d,r,r,r,r,r,e,r,r,r,r,r,r,f,r,r,r)},function(d,e,f){var r=null
return A.cu(r,r,d,e,f,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cu(r,r,d,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r,r)},function(d,e,f,g,h){var r=null
return A.cu(r,r,d,r,r,r,r,r,e,r,f,r,g,h,r,r,r,r,r)},function(d){var r=null
return A.cu(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,d,r)},function(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,a0,a1,a2){return A.cu(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,a0,a1,null,a2)},function(d,e){var r=null
return A.cu(r,r,r,d,r,r,e,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cu(r,r,d,e,r,r,r,r,f,r,r,r,r,r,r,g,r,r,r)},function(d,e,f,g,h){var r=null
return A.cu(r,r,d,e,f,r,g,r,h,r,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cu(r,r,d,r,r,r,r,r,e,r,r,r,r,f,r,r,r,r,r)},function(d,e){var r=null
return A.cu(r,r,d,r,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r)},function(d,e,f){var r=null
return A.cu(r,r,d,r,r,r,r,r,e,r,r,r,r,f,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cu(r,r,r,r,r,r,r,r,d,r,e,r,f,g,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cu(r,r,d,e,f,r,r,r,g,r,r,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cu(r,r,d,r,r,r,r,r,e,f,r,r,g,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cu(r,r,r,r,r,r,r,r,d,e,r,r,f,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cu(r,r,r,r,r,r,r,r,d,r,e,r,r,f,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cu(r,r,d,r,r,r,r,r,e,r,r,r,f,g,r,r,r,r,r)}],3,0)
t(A,"ci_",0,null,["$19$background$backgroundColor$color$decoration$decorationColor$decorationStyle$decorationThickness$fontFeatures$fontSize$fontStyle$fontWeight$foreground$height$letterSpacing$locale$shadows$textBaseline$textStyle$wordSpacing","$0","$2$fontSize$height","$1$fontWeight","$1$height","$1$color","$2$color$fontSize","$2$color$fontSize","$2$fontSize$fontWeight","$3$color$fontSize$height","$4$color$fontSize$height$shadows","$4$color$fontSize$height$letterSpacing","$3$color$height$letterSpacing","$2$fontSize$letterSpacing","$1$shadows","$3$color$fontSize$letterSpacing","$3$color$fontWeight$letterSpacing","$1$fontSize","$1$fontStyle","$3$color$fontSize$height","$2$color$shadows","$2$color$fontWeight","$2$color$fontWeight","$2$color$letterSpacing","$3$fontSize$fontWeight$height","$2$color$height","$1$letterSpacing","$1$fontFeatures","$2$fontSize$fontStyle","$3$color$letterSpacing$shadows","$4$fontSize$height$letterSpacing$shadows","$2$decoration$decorationColor","$3$fontSize$height$letterSpacing","$3$color$fontStyle$fontWeight","$4$color$fontSize$height$shadows","$3$color$fontSize$fontStyle","$3$fontSize$height$shadows","$2$height$shadows","$5$color$fontSize$fontStyle$height$shadows","$4$color$fontSize$fontWeight$height","$2$fontSize$shadows","$3$fontSize$letterSpacing$shadows","$3$color$height$shadows","$5$color$fontSize$height$letterSpacing$shadows","$3$color$fontSize$shadows","$3$color$decoration$decorationColor","$2$color$height","$5$color$fontSize$fontWeight$height$letterSpacing","$1$textStyle","$18$background$backgroundColor$color$decoration$decorationColor$decorationStyle$decorationThickness$fontFeatures$fontSize$fontStyle$fontWeight$foreground$height$letterSpacing$locale$shadows$textBaseline$wordSpacing","$2$decoration$decorationThickness","$4$color$decoration$fontSize$shadows","$5$color$decoration$decorationColor$decorationThickness$fontSize","$3$color$fontSize$letterSpacing","$2$color$letterSpacing","$3$color$fontSize$letterSpacing","$4$fontSize$fontWeight$height$letterSpacing","$4$color$decoration$decorationColor$fontSize","$4$color$fontSize$fontStyle$height","$3$fontSize$fontStyle$height","$3$fontSize$fontWeight$letterSpacing","$4$color$fontSize$height$letterSpacing"],["cw",function(){var r=null
return A.cw(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cw(r,r,r,r,r,r,r,r,d,r,r,r,e,r,r,r,r,r,r)},function(d){var r=null
return A.cw(r,r,r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.cw(r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,r,r,r,r)},function(d){var r=null
return A.cw(r,r,d,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cw(r,r,d,r,r,r,r,r,e,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cw(r,r,d,r,r,r,r,r,e,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cw(r,r,r,r,r,r,r,r,d,r,e,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cw(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cw(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,g,r,r,r)},function(d,e,f,g){var r=null
return A.cw(r,r,d,r,r,r,r,r,e,r,r,r,f,g,r,r,r,r,r)},function(d,e,f){var r=null
return A.cw(r,r,d,r,r,r,r,r,r,r,r,r,e,f,r,r,r,r,r)},function(d,e){var r=null
return A.cw(r,r,r,r,r,r,r,r,d,r,r,r,r,e,r,r,r,r,r)},function(d){var r=null
return A.cw(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,r)},function(d,e,f){var r=null
return A.cw(r,r,d,r,r,r,r,r,e,r,r,r,r,f,r,r,r,r,r)},function(d,e,f){var r=null
return A.cw(r,r,d,r,r,r,r,r,r,r,e,r,r,f,r,r,r,r,r)},function(d){var r=null
return A.cw(r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.cw(r,r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cw(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,r,r,r,r)},function(d,e){var r=null
return A.cw(r,r,d,r,r,r,r,r,r,r,r,r,r,r,r,e,r,r,r)},function(d,e){var r=null
return A.cw(r,r,d,r,r,r,r,r,r,r,e,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cw(r,r,d,r,r,r,r,r,r,r,e,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cw(r,r,d,r,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r)},function(d,e,f){var r=null
return A.cw(r,r,r,r,r,r,r,r,d,r,e,r,f,r,r,r,r,r,r)},function(d,e){var r=null
return A.cw(r,r,d,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r,r)},function(d){var r=null
return A.cw(r,r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,r,r,r)},function(d){var r=null
return A.cw(r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cw(r,r,r,r,r,r,r,r,d,e,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cw(r,r,d,r,r,r,r,r,r,r,r,r,r,e,r,f,r,r,r)},function(d,e,f,g){var r=null
return A.cw(r,r,r,r,r,r,r,r,d,r,r,r,e,f,r,g,r,r,r)},function(d,e){var r=null
return A.cw(r,r,r,d,e,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cw(r,r,r,r,r,r,r,r,d,r,r,r,e,f,r,r,r,r,r)},function(d,e,f){var r=null
return A.cw(r,r,d,r,r,r,r,r,r,e,f,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cw(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,g,r,r,r)},function(d,e,f){var r=null
return A.cw(r,r,d,r,r,r,r,r,e,f,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cw(r,r,r,r,r,r,r,r,d,r,r,r,e,r,r,f,r,r,r)},function(d,e){var r=null
return A.cw(r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,e,r,r,r)},function(d,e,f,g,h){var r=null
return A.cw(r,r,d,r,r,r,r,r,e,f,r,r,g,r,r,h,r,r,r)},function(d,e,f,g){var r=null
return A.cw(r,r,d,r,r,r,r,r,e,r,f,r,g,r,r,r,r,r,r)},function(d,e){var r=null
return A.cw(r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,e,r,r,r)},function(d,e,f){var r=null
return A.cw(r,r,r,r,r,r,r,r,d,r,r,r,r,e,r,f,r,r,r)},function(d,e,f){var r=null
return A.cw(r,r,d,r,r,r,r,r,r,r,r,r,e,r,r,f,r,r,r)},function(d,e,f,g,h){var r=null
return A.cw(r,r,d,r,r,r,r,r,e,r,r,r,f,g,r,h,r,r,r)},function(d,e,f){var r=null
return A.cw(r,r,d,r,r,r,r,r,e,r,r,r,r,r,r,f,r,r,r)},function(d,e,f){var r=null
return A.cw(r,r,d,e,f,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cw(r,r,d,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r,r)},function(d,e,f,g,h){var r=null
return A.cw(r,r,d,r,r,r,r,r,e,r,f,r,g,h,r,r,r,r,r)},function(d){var r=null
return A.cw(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,d,r)},function(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,a0,a1,a2){return A.cw(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,a0,a1,null,a2)},function(d,e){var r=null
return A.cw(r,r,r,d,r,r,e,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cw(r,r,d,e,r,r,r,r,f,r,r,r,r,r,r,g,r,r,r)},function(d,e,f,g,h){var r=null
return A.cw(r,r,d,e,f,r,g,r,h,r,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cw(r,r,d,r,r,r,r,r,e,r,r,r,r,f,r,r,r,r,r)},function(d,e){var r=null
return A.cw(r,r,d,r,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r)},function(d,e,f){var r=null
return A.cw(r,r,d,r,r,r,r,r,e,r,r,r,r,f,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cw(r,r,r,r,r,r,r,r,d,r,e,r,f,g,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cw(r,r,d,e,f,r,r,r,g,r,r,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cw(r,r,d,r,r,r,r,r,e,f,r,r,g,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cw(r,r,r,r,r,r,r,r,d,e,r,r,f,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cw(r,r,r,r,r,r,r,r,d,r,e,r,r,f,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cw(r,r,d,r,r,r,r,r,e,r,r,r,f,g,r,r,r,r,r)}],3,0)})();(function inheritance(){var x=a.mixinHard,w=a.mixin,v=a.inherit,u=a.inheritMany
v(A.ac_,B.Et)
v(A.at2,B.d3)
v(A.at3,A.at2)
v(A.at4,A.at3)
v(A.anK,A.at4)
u(B.a1,[A.NU,A.tz,A.p3,A.hI,A.ND,A.aPZ,A.u9,A.a5E,A.zm,A.fR,A.f6,A.a8J,A.Ea,A.a5z,A.a5y,A.t7,A.vL,A.aD4,A.q0,A.pj,A.oj,A.EY,A.xW,A.vM,A.b0E,A.aQ_,A.Z9,A.bbx,A.aGa,A.bn6,A.bxE])
u(B.W,[A.pD,A.L6,A.L7,A.WG,A.EX,A.Nf,A.zF,A.Ng,A.a0L,A.zs,A.Nl,A.Np,A.Nr,A.VH,A.xj,A.VJ,A.Yw,A.fN])
u(B.a0,[A.UC,A.UE,A.UF,A.asA,A.agS,A.agR,A.a1j,A.a19,A.atJ,A.a1b,A.a1c,A.W9,A.a1f,A.VI,A.apz,A.agh,A.Yy,A.atH])
u(B.vv,[A.b2c,A.bzQ,A.b2i,A.btr,A.bdL,A.bdI,A.axs,A.axu,A.aD3,A.b9q,A.aZ6,A.aDc,A.bc3,A.b9z,A.b9w,A.b9A,A.b9v,A.b9x,A.aD5,A.aDm,A.aDj,A.aDk,A.aDl,A.aQ0,A.aDJ,A.b9L,A.ba3,A.ba_,A.bah,A.b9P,A.ba1,A.ba5,A.ba6,A.bag,A.b9M,A.ba0,A.b9S,A.b9R,A.b9T,A.b9Q,A.ba7,A.ba8,A.ba9,A.baa,A.bad,A.bae,A.bac,A.b9X,A.b9V,A.b9U,A.b9W,A.baE,A.baF,A.baG,A.baH,A.baJ,A.bn7,A.btp,A.aYL,A.brV,A.axn,A.axp,A.axq,A.axr,A.b7V,A.b7T])
u(B.rS,[A.b2d,A.b2e,A.b6e,A.bb_,A.b2j,A.bts,A.bdN,A.bdM,A.bdJ,A.b5r,A.axt,A.b9r,A.b9p,A.bdp,A.bdr,A.b2b,A.aZ5,A.aD9,A.avs,A.avt,A.aUC,A.aDb,A.buZ,A.aHZ,A.b9y,A.b9C,A.aDg,A.aDz,A.aDy,A.aDB,A.bx7,A.aDt,A.aDp,A.aDv,A.aDE,A.aOn,A.b9G,A.b9F,A.b0F,A.bnr,A.bno,A.bxy,A.bam,A.bal,A.baK,A.baI,A.bbB,A.bbD,A.b6f,A.aW9,A.bto,A.btq,A.b2a,A.aYM,A.aYN,A.bp2,A.awr,A.brY,A.b7U,A.bka,A.bwN])
u(B.zc,[A.aeh,A.as_,A.aeU,A.a5C,A.a5F,A.abQ,A.ajx,A.ask,A.as0,A.apO,A.aet])
u(B.mV,[A.bzP,A.bzO,A.b2f,A.b2k,A.bdK,A.bje,A.aD2,A.b9E,A.b9D,A.b9s,A.b9t,A.bdq,A.bDt,A.byx,A.byA,A.byz,A.byy,A.aDd,A.aDa,A.bc4,A.aDe,A.b9u,A.b9B,A.aD6,A.aD7,A.aD8,A.aDi,A.aDf,A.aDh,A.aDA,A.aDD,A.aDC,A.bx6,A.bx8,A.aDn,A.aDw,A.aDr,A.aDo,A.aDu,A.aDs,A.aDq,A.aDF,A.bBX,A.aDx,A.bj3,A.bj4,A.bj1,A.b0G,A.bDX,A.bDg,A.bFR,A.bnq,A.bns,A.bnp,A.bxA,A.bxB,A.bxz,A.bxx,A.aDI,A.aDK,A.ban,A.ba2,A.ba4,A.baj,A.bak,A.bai,A.b9Z,A.bab,A.baf,A.b9N,A.b9O,A.b9Y,A.baM,A.baD,A.baL,A.bbE,A.bbz,A.bbA,A.bbF,A.bbG,A.bbC,A.b5s,A.aEV,A.aGc,A.aGb,A.aGd,A.aJa,A.aJb,A.aJd,A.aJc,A.bre,A.b7S,A.bxH,A.bxG,A.bp4,A.brW,A.brX,A.bs_,A.brZ,A.axo,A.b42,A.bng,A.bne,A.bnf])
u(B.v,[A.af9,A.afi,A.al_,A.afH,A.aqy,A.Xn,A.ah_,A.uG,A.aqa,A.aeS,A.ajM,A.a3O,A.ahL,A.UB,A.xk,A.SS,A.mi,A.vJ,A.vK,A.pZ,A.a5B,A.Jb,A.L4,A.RP,A.a5A,A.aqZ,A.CD,A.ab1,A.Ew,A.w2,A.Nj,A.agd,A.a5G,A.EZ,A.PY,A.a5H,A.tp,A.a4v,A.acb,A.a5J,A.If,A.afa,A.F8,A.ab7,A.abb,A.asn,A.asl,A.aq9,A.abL,A.aoo,A.a3l,A.afb,A.a3J,A.Ya,A.D6,A.UV,A.ajW,A.acm,A.acl,A.aka])
v(A.WH,A.asA)
u(B.Is,[A.a5D,A.q_,A.A6,A.ti,A.z_,A.AL,A.n1,A.ok,A.ad1,A.pq,A.j3])
v(A.ar3,B.a6t)
v(A.Wv,A.a1j)
u(B.jw,[A.Nh,A.Nk,A.Ni,A.SK,A.No,A.ack])
v(A.a1a,A.a19)
v(A.W3,A.a1a)
v(A.a0M,A.atJ)
v(A.bkS,B.a8j)
v(A.EW,B.bU)
v(A.W5,A.a1b)
v(A.a1d,A.a1c)
v(A.W6,A.a1d)
v(A.Wb,A.a1f)
v(A.P_,B.aZ)
u(B.br,[A.n7,A.ahR,A.Ib])
u(B.Rr,[A.Xc,A.ahS,A.adQ])
v(A.a7t,B.mq)
v(A.aiw,B.x1)
v(A.aba,B.Pb)
v(A.a_c,B.R)
v(A.a0y,A.atH)
x(A.at2,B.b6)
x(A.at3,B.Rn)
w(A.at4,B.hi)
x(A.asA,B.he)
x(A.a1j,B.dO)
x(A.a19,B.dO)
x(A.a1a,B.he)
x(A.atJ,B.he)
x(A.a1b,B.he)
x(A.a1c,B.he)
x(A.a1d,B.dO)
x(A.a1f,B.he)
x(A.atH,B.he)})()
B.a0e(b.typeUniverse,JSON.parse('{"ac_":{"l8":["jU"],"aI":[],"e":[],"l8.0":"jU"},"anK":{"hi":["jU","d3"],"d3":[],"b6":["d3"],"N":[],"aH":[],"hi.0":"jU"},"pD":{"W":[],"e":[]},"UC":{"a0":["pD"]},"aeh":{"Z":[]},"L6":{"W":[],"e":[]},"uG":{"v":[],"e":[]},"UE":{"a0":["L6"]},"as_":{"Z":[]},"af9":{"v":[],"e":[]},"afi":{"v":[],"e":[]},"al_":{"v":[],"e":[]},"afH":{"v":[],"e":[]},"aqy":{"v":[],"e":[]},"Xn":{"v":[],"e":[]},"ah_":{"v":[],"e":[]},"L7":{"W":[],"e":[]},"WG":{"W":[],"e":[]},"UF":{"a0":["L7"]},"aqa":{"v":[],"e":[]},"WH":{"a0":["WG"]},"aeS":{"v":[],"e":[]},"ajM":{"v":[],"e":[]},"a3O":{"v":[],"e":[]},"aeU":{"Z":[]},"EX":{"W":[],"e":[]},"agS":{"a0":["EX"]},"Nf":{"W":[],"e":[]},"agR":{"a0":["Nf"]},"ahL":{"v":[],"e":[]},"UB":{"v":[],"e":[]},"vK":{"v":[],"e":[]},"xk":{"v":[],"e":[]},"SS":{"v":[],"e":[]},"mi":{"v":[],"e":[]},"vJ":{"v":[],"e":[]},"pZ":{"v":[],"e":[]},"CD":{"v":[],"e":[]},"Ew":{"v":[],"e":[]},"a5B":{"v":[],"e":[]},"Jb":{"v":[],"e":[]},"L4":{"v":[],"e":[]},"RP":{"v":[],"e":[]},"a5A":{"v":[],"e":[]},"aqZ":{"v":[],"e":[]},"ab1":{"v":[],"e":[]},"zF":{"W":[],"e":[]},"Wv":{"a0":["zF"]},"w2":{"v":[],"e":[]},"Ng":{"W":[],"e":[]},"Nh":{"Z":[]},"W3":{"a0":["Ng"]},"Nk":{"Z":[]},"a5C":{"Z":[]},"a0L":{"W":[],"e":[]},"Nj":{"v":[],"e":[]},"a0M":{"a0":["a0L"]},"agd":{"v":[],"e":[]},"Ni":{"Z":[]},"a5F":{"Z":[]},"a5G":{"v":[],"e":[]},"EW":{"bU":[],"bF":[],"e":[]},"EZ":{"v":[],"e":[]},"PY":{"v":[],"e":[]},"tp":{"v":[],"e":[]},"a5H":{"v":[],"e":[]},"a4v":{"v":[],"e":[]},"acb":{"v":[],"e":[]},"a5J":{"v":[],"e":[]},"SK":{"Z":[]},"abQ":{"Z":[]},"zs":{"W":[],"e":[]},"W5":{"a0":["zs"]},"ajx":{"Z":[]},"Nl":{"W":[],"e":[]},"W6":{"a0":["Nl"]},"ask":{"Z":[]},"No":{"Z":[]},"Np":{"W":[],"e":[]},"W9":{"a0":["Np"]},"Nr":{"W":[],"e":[]},"If":{"v":[],"e":[]},"Wb":{"a0":["Nr"]},"afa":{"v":[],"e":[]},"F8":{"v":[],"e":[]},"P_":{"aZ":["M<i>"],"Z":[]},"n7":{"br":[],"aI":[],"e":[]},"Xc":{"R":[],"b6":["R"],"N":[],"aH":[]},"a7t":{"mq":[],"Z":[]},"aiw":{"mr":[],"jm":[],"Z":[]},"ab7":{"v":[],"e":[]},"as0":{"Z":[]},"apO":{"Z":[]},"aba":{"aI":[],"e":[]},"a_c":{"R":[],"N":[],"aH":[]},"VH":{"W":[],"e":[]},"Ib":{"br":[],"aI":[],"e":[]},"abb":{"v":[],"e":[]},"VI":{"a0":["VH"]},"asn":{"v":[],"e":[]},"asl":{"v":[],"e":[]},"aq9":{"v":[],"e":[]},"ahR":{"br":[],"aI":[],"e":[]},"ahS":{"R":[],"b6":["R"],"N":[],"aH":[]},"adQ":{"R":[],"b6":["R"],"N":[],"aH":[]},"abL":{"v":[],"e":[]},"aoo":{"v":[],"e":[]},"a3l":{"v":[],"e":[]},"afb":{"v":[],"e":[]},"xj":{"W":[],"e":[]},"apz":{"a0":["xj"]},"VJ":{"W":[],"e":[]},"a3J":{"v":[],"e":[]},"Ya":{"v":[],"e":[]},"D6":{"v":[],"e":[]},"agh":{"a0":["VJ"]},"UV":{"v":[],"e":[]},"aet":{"Z":[]},"ajW":{"v":[],"e":[]},"Yw":{"W":[],"e":[]},"ack":{"Z":[]},"acm":{"v":[],"e":[]},"Yy":{"a0":["Yw"]},"acl":{"v":[],"e":[]},"aka":{"v":[],"e":[]},"fN":{"W":[],"e":[]},"a0y":{"a0":["fN"]}}'))
var y=(function rtii(){var x=B.ab
return{h:x("kr<d>"),T:x("fR"),fd:x("ft"),ei:x("z_"),f1:x("j3"),fp:x("Ea"),G:x("f"),D:x("rZ"),d:x("f6"),dJ:x("a5z"),w:x("EW"),ea:x("q_"),J:x("vL"),bo:x("d0"),e2:x("NU"),gl:x("an<vL?>"),U:x("ln<a0<W>>"),r:x("cW"),V:x("ha"),F:x("ti"),I:x("dZ"),b:x("r<fR>"),C:x("r<j3>"),W:x("r<f>"),eD:x("r<zm>"),dK:x("r<f6>"),cQ:x("r<a5E>"),g:x("r<oj>"),u:x("r<q0>"),Z:x("r<m3>"),h0:x("r<NU>"),c7:x("r<an<dZ>>"),fY:x("r<ln<a0<W>>>"),L:x("r<dZ>"),R:x("r<fW>"),eH:x("r<a2>"),e8:x("r<M<+animal,art,at,turn,width(fR,y,d,h,d)>>"),aX:x("r<bv<m,a1?>>"),h9:x("r<hI>"),v:x("r<du>"),gx:x("r<tV<m>>"),f:x("r<+at,text(c,m)>"),gZ:x("r<+size,style(y,L)>"),cs:x("r<+from,size,to(i,y,i)>"),bv:x("r<+label,source,text(m,p3,m)>"),gF:x("r<+blank,open,turn(q,d,d)>"),cH:x("r<+x,y,z(d,d,d)>"),gf:x("r<+animal,art,at,turn,width(fR,y,d,h,d)>"),bB:x("r<+animal,column,row,span,text(fR,h,h,h,d)>"),_:x("r<+fill,note,sources,title,today,value(d,m,M<p3>,m,d,m)>"),x:x("r<i>"),fP:x("r<mr>"),S:x("r<dv>"),cS:x("r<u9>"),X:x("r<p3>"),s:x("r<m>"),eg:x("r<e9>"),p:x("r<e>"),fI:x("r<uG>"),eu:x("r<pj>"),n:x("r<d>"),Y:x("r<h>"),A:x("r<Z?>"),d4:x("r<m?>"),bl:x("A6"),z:x("bk<a0<W>>"),al:x("M<+animal,art,at,turn,width(fR,y,d,h,d)>"),gv:x("M<p3>"),j:x("M<@>"),e:x("c3<f6,L>"),bz:x("c3<@,@>"),bE:x("bv<m,Ea>"),d1:x("bv<m,@>"),eO:x("bv<@,@>"),K:x("bv<m,a1?>"),dh:x("aq<m,d>"),dZ:x("aq<M<+animal,art,at,turn,width(fR,y,d,h,d)>,e>"),fR:x("aq<+size,style(y,L),L>"),y:x("tz"),l:x("ka"),cq:x("mf"),aJ:x("oL<f>"),dH:x("oL<a2>"),c:x("ee<x0>"),bT:x("ee<ms>"),aU:x("a1"),eq:x("a8J"),E:x("AL"),bN:x("is"),bG:x("wC"),ej:x("tT"),ab:x("AW<m>"),hc:x("iw<tz>"),bV:x("+at,text(c,m)"),cD:x("+size,style(y,L)"),o:x("+(h,h)"),b8:x("+newer,older(f6?,f6?)"),au:x("+from,to(a1?,a1?)"),dc:x("+from,size,to(i,y,i)"),dd:x("+label,source,text(m,p3,m)"),ga:x("+(d,d,d)"),gY:x("+fall,light,tile(d,d,y)"),f3:x("i"),B:x("R"),bP:x("u9"),eZ:x("jU"),P:x("p3"),N:x("m"),c4:x("L"),t:x("aR<d>"),dO:x("au<f6>"),gN:x("au<+(ok,q)>"),ez:x("au<+(m,a2)>"),O:x("au<m>"),hf:x("au<q>"),ha:x("au<d>"),a:x("au<h>"),cG:x("fM<M<q0>>"),cj:x("aZ<M<q0>>"),d_:x("aZ<q>"),eJ:x("aZ<vM?>"),dD:x("ao<h>"),k:x("e"),gP:x("Xc"),M:x("pj"),aF:x("xW"),ec:x("a_c"),i:x("d"),cp:x("@"),q:x("h"),eQ:x("f?"),m:x("vL?"),aM:x("a6e?"),eT:x("dZ?"),Q:x("a1?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.y1=new B.cK(0,-0.22)
D.oN=new A.ti(0,"superficie")
D.z0=new A.z_(0,"alto")
D.a66=new B.f(1,0.8745098039215686,0.9176470588235294,0.9411764705882353,C.d)
D.ew=x([],y.X)
D.nv=new A.fR("persona","","Una persona","","","","","","","","humano",null,null,null,1.75,null,null,null,D.oN,D.z0,C.l,D.a66,null,null,!1,D.ew,D.ew)
D.TL=new B.bc(C.nS,1,C.a2,-1)
D.TI=new B.bc(C.AX,1,C.a2,-1)
D.yd=new B.eb(D.TI,C.K,C.K,C.K)
D.Uc=new B.a6(0,1240,0,1/0)
D.Ue=new B.a6(0,540,0,1/0)
D.Uq=new B.at(null,null,D.yd,null,null,null,C.x)
D.a_K=new B.f(1,0.9137254901960784,0.8509803921568627,0.6274509803921569,C.d)
D.UC=new B.at(D.a_K,null,null,null,null,null,C.bx)
D.BS=new A.n1(C.hG,4,"close")
D.abX=new A.pZ(D.BS,C.l,20,null)
D.WD=new B.hU(C.P,null,null,D.abX,null)
D.rS=new B.f(1,0.10980392156862745,0.23137254901960785,0.611764705882353,C.d)
D.zr=new B.f(1,0.4588235294117647,0.3411764705882353,0.7019607843137254,C.d)
D.AR=new B.f(1,0.8588235294117647,0.4196078431372549,0.47058823529411764,C.d)
D.An=new B.f(1,0.9607843137254902,0.5215686274509804,0.30980392156862746,C.d)
D.zq=new B.f(1,1,0.7215686274509804,0.34901960784313724,C.d)
D.awb=x([D.rS,D.zr,D.AR,D.An,D.zq,D.rS],y.W)
D.adt=new B.O6(-1.5707963267948966)
D.aXs=new B.qX(C.P,0,6.283185307179586,C.m,D.awb,null,D.adt)
D.Uy=new B.at(null,null,null,null,null,D.aXs,C.bx)
D.a8V=new B.be(D.Uy,C.X,null,null)
D.aWM=new B.a8(16,16,D.a8V,null)
D.WF=new B.hU(C.P,null,null,D.aWM,null)
D.z1=new A.z_(2,"bajo")
D.le=new A.j3(0,"inicio")
D.el=new A.j3(1,"mapa")
D.em=new A.j3(2,"clima")
D.fg=new A.j3(3,"hielo")
D.dI=new A.j3(4,"mar")
D.eR=new A.j3(5,"verde")
D.fh=new A.j3(6,"eventos")
D.eS=new A.j3(7,"ciencia")
D.rC=new A.j3(8,"fin")
D.XM=new B.f(0.7490196078431373,0.023529411764705882,0.09803921568627451,0.17647058823529413,C.d)
D.XV=new B.f(1,0,0.03137254901960784,0.0784313725490196,C.d)
D.zn=new B.f(1,0.8901960784313725,0.9294117647058824,0.9490196078431372,C.d)
D.YI=new B.f(0.26666666666666666,0.07450980392156863,0.10196078431372549,0.17254901960784313,C.d)
D.Zg=new B.f(1,0.0392156862745098,0.06666666666666667,0.11764705882352941,C.d)
D.Zh=new B.f(1,0.8784313725490196,0.9254901960784314,0.9490196078431372,C.d)
D.Zu=new B.f(1,0.043137254901960784,0.13333333333333333,0.21176470588235294,C.d)
D.Zv=new B.f(1,0.8588235294117647,0.9098039215686274,0.9372549019607843,C.d)
D.ZJ=new B.f(1,0.8274509803921568,0.8784313725490196,0.9098039215686274,C.d)
D.zS=new B.f(1,0.00784313725490196,0.01568627450980392,0.0392156862745098,C.d)
D.rY=new B.f(1,0.8156862745098039,0.8745098039215686,0.9098039215686274,C.d)
D.A3=new B.f(0.27058823529411763,1,1,1,C.d)
D.a2o=new B.f(0.5490196078431373,0,0,0,C.d)
D.a3_=new B.f(0.3333333333333333,0,0,0,C.d)
D.h5=new B.f(1,0.6627450980392157,0.7372549019607844,0.788235294117647,C.d)
D.Al=new B.f(1,0.12156862745098039,0.6235294117647059,0.7529411764705882,C.d)
D.Am=new B.f(1,0.0392156862745098,0.30980392156862746,0.49019607843137253,C.d)
D.a47=new B.f(1,0.0392156862745098,0.08627450980392157,0.14901960784313725,C.d)
D.a49=new B.f(1,0.8470588235294118,0.9411764705882353,0.9803921568627451,C.d)
D.Au=new B.f(1,0.01568627450980392,0.06666666666666667,0.11372549019607843,C.d)
D.a56=new B.f(0.10980392156862745,1,1,1,C.d)
D.a5T=new B.f(1,0.8117647058823529,0.8784313725490196,0.9176470588235294,C.d)
D.a6k=new B.f(0.9019607843137255,0.09411764705882353,0.1411764705882353,0.20392156862745098,C.d)
D.a77=new B.f(0.8549019607843137,0.9411764705882353,0.9803921568627451,1,C.d)
D.AW=new B.f(0.6588235294117647,0.01568627450980392,0.06666666666666667,0.11372549019607843,C.d)
D.ta=new B.f(0.5647058823529412,1,1,1,C.d)
D.a8k=new B.eK(0.45,0,0.2,1)
D.a8o=new B.eK(0.42,0,0.42,1)
D.a8r=new B.eK(0.16,1.12,0.3,1)
D.b57=new A.aeU(null)
D.a8E=new B.fu(D.b57,null,C.aW_,null,null)
D.a6c=new B.f(1,0.788235294117647,0.807843137254902,0.8235294117647058,C.d)
D.Up=new B.at(D.a6c,null,null,null,null,null,C.bx)
D.a8W=new B.be(D.Up,C.X,null,null)
D.a9t=new B.aQ(28e5)
D.aa0=new B.O(0,10,0,4)
D.Bv=new B.O(0,14,0,0)
D.aaa=new B.O(0,34,0,0)
D.aac=new B.O(0,3,0,3)
D.aaj=new B.O(0,7,0,0)
D.aar=new B.O(12,10,12,10)
D.aau=new B.O(12,5,12,5)
D.aaA=new B.O(14,14,14,14)
D.aaI=new B.O(16,0,20,0)
D.aaK=new B.O(16,12,16,12)
D.aaM=new B.O(16,22,16,40)
D.aaS=new B.O(18,0,18,0)
D.aaV=new B.O(18,5,16,5)
D.aaW=new B.O(18,5,18,5)
D.abd=new B.O(22,18,22,10)
D.abE=new B.O(7,7,7,7)
D.abW=new B.ij(C.h1,C.l2,null,C.nO)
D.aUT=new B.dJ("M12 21c-4.5-5-6.5-8-6.5-11a6.5 6.5 0 0 1 13 0c0 3-2 6-6.5 11zM9.7 10a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0-4.6 0",C.bz,31,"city")
D.abY=new A.n1(D.aUT,7,"city")
D.BP=new A.n1(C.wD,0,"animals")
D.BQ=new A.n1(C.dW,5,"next")
D.aUY=new B.dJ("M4 4h6v7H4zM14 4h6v7h-6zM4 14h6v6H4zM14 14h6v6h-6z",C.bz,30,"all")
D.BR=new A.n1(D.aUY,6,"all")
D.BT=new A.n1(null,8,"heat")
D.BU=new A.n1(C.mS,3,"back")
D.BV=new A.n1(C.Q6,1,"sea")
D.ac_=new A.a5D(0,"era")
D.jH=new A.a5D(1,"hielo")
D.ue=new A.q_(0,"hoy")
D.BW=new A.q_(1,"blanda")
D.BX=new A.q_(5,"fria")
D.ac3=new A.EZ("El planeta est\xe1 llegando\u2026",15,!0,null,null)
D.jI=new A.ok("Animales",1,"animales")
D.e3=new A.ok("Historia",3,"historia")
D.jJ=new A.ok("Mar",2,"mar")
D.cq=new A.ok("Planeta",0,"planeta")
D.ad_=new B.bQ("Respuesta PBDB de f\xf3siles sin lista records",null,null)
D.up=new A.ti(1,"abiertas")
D.uq=new A.ti(2,"somero")
D.ur=new A.ti(3,"hondo")
D.XQ=new B.f(0,0.01568627450980392,0.06666666666666667,0.11372549019607843,C.d)
D.asD=x([D.Au,D.XQ],y.W)
D.anD=new B.ci(C.a8,C.ab,C.m,D.asD,null,null)
D.Un=new B.at(null,null,null,null,null,D.anD,C.x)
D.a8Q=new B.be(D.Un,C.X,null,null)
D.af_=new B.n3(!0,D.a8Q,null)
D.Dt=new A.A6(0,"mar")
D.Du=new A.A6(1,"tierra")
D.uI=new A.A6(2,"blanco")
D.Xv=new B.f(1,0.25098039215686274,0.32941176470588235,0.7411764705882353,C.d)
D.Y6=new B.f(1,0.6784313725490196,0.3607843137254902,0.611764705882353,C.d)
D.axg=x([D.rS,D.Xv,D.zr,D.Y6,D.AR,D.An,D.zq],y.W)
D.ava=x([0,0.3,0.46,0.6,0.72,0.84,1],y.n)
D.anE=new B.ci(C.U,C.ao,C.m,D.axg,D.ava,null)
D.anS=x([0,0],y.n)
D.E2=x([1,1,1],y.n)
D.aUl=new B.dv(C.l,C.j,1.7)
D.aUn=new B.dv(C.l,C.j,6.9)
D.aof=x([D.aUl,D.aUn],y.S)
D.aoo=x(["\u22122 \xb0C","16 \xb0C","34 \xb0C"],y.s)
D.aRl=new B.hO([0,22,0.09,0.09])
D.aRj=new B.hO([22,40,0.09,0])
D.aRn=new B.hO([96,110,0,0.05])
D.aRg=new B.hO([110,124,0.05,0.05])
D.aRk=new B.hO([124,150,0.05,0])
D.E8=x([D.aRl,D.aRj,D.aRn,D.aRg,D.aRk],B.ab("r<+(d,d,d,d)>"))
D.apt=x([0.26,0.6,1],y.n)
D.apE=x([0,0.45,0.8,1],y.n)
D.apW=x([0.24,0.312,0.48],y.n)
D.aq0=x(["id_ocurrencia","taxon","rango","filo","clase","orden","familia","genero","intervalo","edad_max_ma","edad_min_ma","edad_media_ma","paleolat","paleolon","lat_actual","lon_actual","pais_actual","modelo_paleoloc","consultado_utc","fuente"],y.s)
D.WH=new A.z_(1,"medio")
D.aqX=x([D.z0,D.WH,D.z1],B.ab("r<z_>"))
D.aqZ=x([0,0.27,1],y.n)
D.Q2=new B.dv(C.F,C.j,2)
D.Q3=new B.dv(C.F,C.j,12)
D.aUr=new B.dv(C.F,C.j,5)
D.ar_=x([D.Q2,C.wC,C.qa,D.Q3,D.aUr],y.S)
D.a7k=new B.f(1,0.023529411764705882,0.12549019607843137,0.24705882352941178,C.d)
D.are=x([D.Al,D.Am,D.a7k],y.W)
D.a3B=new B.f(0.5490196078431373,0.011764705882352941,0.0392156862745098,0.07058823529411765,C.d)
D.aUq=new B.dv(D.a3B,C.dT,10)
D.ari=x([D.aUq],y.S)
D.aro=x([1,0,0,1,0,0],y.n)
D.aL6=new B.j(!1,"Todos")
D.aJ9=new B.j(!0,"Tama\xf1o")
D.arL=x([D.aL6,D.aJ9],B.ab("r<+(q,m)>"))
D.aW7=new B.y(310,290)
D.aR1=new B.YU(12.608695652173912,0.5,D.aW7)
D.aWc=new B.y(470,430)
D.aP7=new B.YU(7.25,0.28,D.aWc)
D.Ew=x([D.aR1,D.aP7],B.ab("r<+fall,light,tile(d,d,y)>"))
D.aso=x([1,0.4,0.1],y.n)
D.aBM=new B.c(40,60)
D.aRf=new B.hO([D.aBM,1.5,0.69,0.10344827586206896])
D.aBy=new B.c(170,210)
D.aRe=new B.hO([D.aBy,2.1,0.5,0.06896551724137931])
D.aBF=new B.c(260,110)
D.aRh=new B.hO([D.aBF,1.25,0.56,0.13793103448275862])
D.asr=x([D.aRf,D.aRe,D.aRh],B.ab("r<+(c,d,d,d)>"))
D.aUw=new B.dv(C.zg,C.j,8)
D.Ex=x([D.aUw],y.S)
D.uY=x([D.oN,D.up,D.uq,D.ur],B.ab("r<ti>"))
D.aE6=new A.AL(0,"rayas")
D.aE7=new A.AL(1,"manchas")
D.aE8=new A.AL(2,"lomo")
D.atU=x([D.aE6,D.aE7,D.aE8],B.ab("r<AL>"))
D.atV=x([0.81,0.86,0.98],y.n)
D.auq=x([0,0.58],y.n)
D.EC=x([D.Q2,C.wC,C.qa,D.Q3],y.S)
D.v8=x([],y.u)
D.auQ=x([],y.Z)
D.avc=x([C.Q1],y.S)
D.avf=x([0.26,0.68,1],y.n)
D.ac0=new A.q_(2,"piedra")
D.ac1=new A.q_(3,"gigante")
D.ac2=new A.q_(4,"cercana")
D.avl=x([D.ue,D.BW,D.ac0,D.ac1,D.ac2,D.BX],B.ab("r<q_>"))
D.a7T=new B.f(0.9333333333333333,0.011764705882352941,0.023529411764705882,0.050980392156862744,C.d)
D.aUD=new B.dv(D.a7T,C.j,1.7)
D.aUt=new B.dv(C.F,C.j,7.8)
D.avt=x([D.aUD,D.aUt],y.S)
D.a1A=new B.f(0.6,0,0,0,C.d)
D.aUo=new B.dv(D.a1A,C.j,12)
D.EO=x([D.aUo],y.S)
D.avV=x([D.Dt,D.Du,D.uI],B.ab("r<A6>"))
D.aw7=x([0.55,1],y.n)
D.vh=x([0,0.34,0.72,1],y.n)
D.nm=new A.pq("Hace",0,"ago")
D.ra=new A.pq("a\xf1os",1,"years")
D.r8=new A.pq("mill\xf3n\nde a\xf1os",2,"million")
D.r9=new A.pq("millones\nde a\xf1os",3,"millions")
D.F2=x([D.nm,D.ra,D.r8,D.r9],B.ab("r<pq>"))
D.aOi=new B.aa(0.42,0.5,0.0021)
D.aP1=new B.aa(0.6,0.72,0.0034)
D.aPi=new B.aa(0.78,0.9,0.005)
D.axw=x([D.aOi,D.aP1,D.aPi],B.ab("r<+(d,d,d)>"))
D.aAG={ediacarico:0,cambrico:1,ordovicico:2,silurico:3,devonico:4,carbonifero:5,permico:6,triasico:7,jurasico:8,cretacico:9,eoceno:10,mioceno:11}
D.az6=new B.bI(D.aAG,[D.dI,D.dI,D.dI,D.dI,D.eR,D.eR,D.fh,D.el,D.el,D.em,D.em,D.dI],B.ab("bI<m,j3>"))
D.azj=new B.cS([D.oN,"Superficie",D.up,"Aguas abiertas",D.uq,"Fondo somero",D.ur,"Fondo profundo"],B.ab("cS<ti,m>"))
D.azo=new B.cS([D.cq,"La era",D.jJ,"Bajada al mar de la era",D.e3,"Historia de la era"],B.ab("cS<ok,m>"))
D.abZ=new A.n1(C.wH,2,"story")
D.azp=new B.cS([D.jI,D.BP,D.jJ,D.BV,D.e3,D.abZ],B.ab("cS<ok,n1>"))
D.asL=x([D.fg,D.el,D.em,D.dI,D.eR,D.fh,D.eS],y.C)
D.arW=x([D.eR,D.dI,D.el,D.em,D.fg,D.fh,D.eS],y.C)
D.asn=x([D.dI,D.el,D.em,D.fg,D.eR,D.fh,D.eS],y.C)
D.awv=x([D.el,D.dI,D.em,D.fg,D.eR,D.fh,D.eS],y.C)
D.app=x([D.em,D.el,D.dI,D.fg,D.eR,D.fh,D.eS],y.C)
D.apD=x([D.el,D.fh,D.dI,D.em,D.fg,D.eR,D.eS],y.C)
D.azL=new B.cS([D.fg,D.asL,D.eR,D.arW,D.dI,D.asn,D.el,D.awv,D.em,D.app,D.fh,D.apD],B.ab("cS<j3,M<j3>>"))
D.aAo=new A.hI("Sin datos para esta era.",null,null,D.ew)
D.aAm=new A.mi(D.aAo,null)
D.aAp=new A.hI("Los puntos del globo son los yacimientos, puestos donde estaban entonces.",null,null,D.ew)
D.aAn=new A.mi(D.aAp,null)
D.aBm=new B.c(0,-16)
D.aBx=new B.c(16,-9)
D.aCY=new B.c(-10,5)
D.aF7=new B.Qu(0,"points")
D.anG=new B.ci(C.a8,C.ab,C.m,E.ES,C.vc,null)
D.Us=new B.at(null,null,null,null,null,D.anG,C.x)
D.a8X=new B.be(D.Us,C.X,null,null)
D.adi=new B.NV(1,0.55,C.P,D.a8X,null)
D.SU=new B.b8(C.ab,null,null,D.adi,null)
D.aFl=new B.fK(1,0,1,1,null,null,D.SU,null)
D.aGc=new B.j(0,36)
D.aGk=new B.j(C.Y,-0.02)
D.aGm=new B.j(10,92)
D.aGq=new B.j(12,14)
D.aHo=new B.j(C.d3,-0.02)
D.aHW=new B.j(6,74)
D.aIE=new B.j(C.d3,-0.05)
D.aK3=new B.j("",C.iv)
D.aLM=new B.j(-150,280)
D.aLS=new B.j(-40,40)
D.aMn=new B.pl(0,0)
D.aMR=new B.j(C.lV,-0.03)
D.aNj=new B.aa(0,18,0)
D.aNA=new B.aa(46,80,26)
D.aPb=new B.nN(0,1,0)
D.aQt=new B.YY(0,0,0)
D.ks=new B.nN(-0.52,0.4,0.755)
D.aVZ=new B.y(117,120)
D.aRG=new B.Z7([12,6,1.1,2.5,17,16,4,D.aVZ,5])
D.aW1=new B.y(213,247)
D.aRH=new B.Z7([14,14,1.36,4,27,20,18,D.aW1,13])
D.OY=new B.i(-1,-1,1,1)
D.aAT={ordovicico:0,silurico:1,devonico:2,permico:3,jurasico:4,cretacico:5}
D.aTx=new B.df(D.aAT,6,B.ab("df<m>"))
D.aWp=new B.y(0.012,0.11)
D.aWr=new B.y(0.055,0.055)
D.aWs=new B.y(0.02325,0.02325)
D.aWw=new B.y(0.06,0.06)
D.aWC=new B.y(1/0,16)
D.aWS=new B.a8(null,1,null,null)
D.a_v=new B.f(1,0.8627450980392157,0.9098039215686274,0.9333333333333333,C.d)
D.aYC=new B.L(!0,D.a_v,null,null,null,null,null,C.aU,C.c5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aZB=new B.L(!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.Eo,null,null,null)
D.aZD=new B.L(!0,C.l,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.b0o=new B.L(!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.pa,null,null,null)
D.b0A=new B.L(!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,D.EC,null,null,null)
D.b2_=new B.bj("Muestra del intervalo completo, no de un instante. PBDB \xb7 CC BY 4.0",null,null,null,null,null,null,null,null,null,null,null,null)
D.aa=new A.ad1(0,"hielo")
D.fT=new A.ad1(1,"placas")
D.RU=new B.au("aviso",y.O)
D.b4g=new B.au("ciudad",y.O)
D.b4i=new B.au("sombra de la hoja",y.O)
D.b4n=new B.au("fondo",y.O)
D.b4o=new B.au("hoja",y.O)
D.b4q=new B.au("l\xe1minas",y.O)
D.b4s=new B.au("nombre",y.O)
D.b4u=new B.au("sin mapa",y.O)
D.b4v=new B.au("pie",y.O)
D.b4w=new B.au("prisa",y.O)
D.b4z=new B.au("sombra del pie",y.O)
D.b4A=new B.au("titular",y.O)
D.b6x=new B.CE(2e4)
D.b71=new A.D6("Fuera del agua",null)
D.b72=new A.D6("Lo que no se sabe",null)})();(function staticFields(){$.bUL=B.C(B.ab("+(m,h)"),y.y)
$.UD=B.aL(B.ab("UC"))
$.bIV=!1})();(function lazyInitializers(){var x=a.lazyFinal
x($,"cpI","c1j",()=>B.bHa())
x($,"ckn","bZ_",()=>B.bR(211,0,!1,y.i))
x($,"cnb","c_H",()=>B.c_("^[\xc1\xc9\xcd\xd3\xda]",!0,!1))
x($,"cna","c_G",()=>B.c_("[gjpqy]",!0,!1))
x($,"coa","c0i",()=>B.c_("[,;]| y | et al",!0,!1))
x($,"con","c0s",()=>B.c_("^(.+?)\\s+(?:[A-Z][a-z]?\\.?-?){1,4}$",!0,!1))
x($,"coj","c0o",()=>B.c_(" (of|de|the|for) ",!0,!1))
x($,"cmO","c_s",()=>B.cD([C.fz,C.hq,C.k9],B.ab("x")))
x($,"ckw","bZ6",()=>B.wK(new A.aEV()))
x($,"cn7","c_E",()=>{var w=B.oP()
w.sks(B.qb(7,7,C.ck))
w.skl(D.abW)
return w})})()};
(a=>{a["58ORg941C4eJX6IyRgmZwkcEePo="]=a.current})($__dart_deferred_initializers__);