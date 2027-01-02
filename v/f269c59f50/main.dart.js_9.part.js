((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,G,F,A={abP:function abP(d,e){this.d=d
this.a=e},anw:function anw(d,e,f,g){var _=this
_.yG$=d
_.pr$=e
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
_.dx=$},at_:function at_(){},at0:function at0(){},at1:function at1(){},
bC1(d,e){var x=0,w=B.G(y.y),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$bC1=B.H(function(f,g){if(f===1)return B.D(g,w)
for(;;)switch(x){case 0:l=C.f.bh(e)
k=new B.j(l.toLowerCase(),C.h.q(250,1,2000))
j=$.bUy.h(0,k)
if(j!=null){v=j
x=1
break}if(l.length===0)B.Y(B.iK(e,"interval","No puede estar vac\xedo"))
i=C.aP
h=C.ao
x=3
return B.t(B.ex(d,B.hm("https","paleobiodb.org","/data1.2/occs/list.json",B.aR(["interval",l,"envtype","marine","show","paleoloc,phylo,coords,loc","vocab","pbdb","limit",""+C.h.q(250,1,2000)],y.N,y.cp)),C.bs,4194304,C.om),$async$bC1)
case 3:u=i.dO(h.dB(g.a),null)
t=y.d1
if(!t.b(u)||!y.j.b(u.h(0,"records")))throw B.v(D.adI)
s=y.j.a(u.h(0,"records"))
r=B.a([],y.h0)
for(q=J.a4(s),p=0;q.p();){o=q.gC()
if(!t.b(o)){++p
continue}n=A.cd3(o,l)
if(n==null){++p
continue}r.push(n)}t=Date.now()
t=new B.b4(t,0,!1).ca()
m=new A.tw(l,B.jb(r,y.e2),t)
$.bUy.v(0,k,m)
v=m
x=1
break
case 1:return B.E(v,w)}})
return B.F($async$bC1,w)},
cfE(d){var x,w,v,u,t,s,r,q,p,o,n,m=B.dp(d.c,!1),l=y.N,k=B.a([C.c.ed(D.aqq,B.km(),l).aC(0,",")],y.s)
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
k.push(C.c.ed([u.a,u.b,u.c,u.z,u.Q,u.as,u.at,u.ax,u.d,t,s,r,q.a,q.b,n,p,u.y,u.ay,m,"Paleobiology Database (PBDB), CC BY 4.0"],B.km(),l).aC(0,","))}return C.c.aC(k,"\n")},
cd3(d,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=d.h(0,"paleolat"),e=B.Dd(f==null?d.h(0,"pla"):f)
f=d.h(0,"paleolng")
x=B.Dd(f==null?d.h(0,"pln"):f)
if(e==null||x==null||e<-90||e>90||x<-180||x>360)return null
f=d.h(0,"accepted_name")
if(f==null)f=d.h(0,"tna")
if(f==null)f=d.h(0,"identified_name")
w=B.ej(f==null?d.h(0,"idn"):f)
if(w==null||C.f.bh(w).length===0)return null
f=d.h(0,"occurrence_no")
if(f==null)f=d.h(0,"oid")
v=C.f.bh(B.y(f==null?"":f))
f=d.h(0,"accepted_rank")
u=A.cdo(f==null?d.h(0,"rnk"):f)
f=d.h(0,"early_interval")
t=B.uY(f==null?d.h(0,"oei"):f)
if(t==null)t=a0
f=d.h(0,"max_ma")
s=B.bAN(B.Dd(f==null?d.h(0,"eag"):f))
f=d.h(0,"min_ma")
r=B.bAN(B.Dd(f==null?d.h(0,"lag"):f))
q=B.Dd(d.h(0,"lat"))
p=B.Dd(d.h(0,"lng"))
o=q!=null&&p!=null&&q>=-90&&q<=90&&p>=-180&&p<=360?new B.a1(q,A.bWc(p)):null
f=B.Di(w)
n=d.h(0,"late_interval")
B.uY(n==null?d.h(0,"oli"):n)
n=A.bWc(x)
m=d.h(0,"cc")
m=B.uY(m==null?d.h(0,"cc2"):m)
l=d.h(0,"phylum")
l=B.uY(l==null?d.h(0,"phl"):l)
k=d.h(0,"class")
k=B.uY(k==null?d.h(0,"cll"):k)
j=d.h(0,"order")
j=B.uY(j==null?d.h(0,"odl"):j)
i=d.h(0,"family")
i=B.uY(i==null?d.h(0,"fml"):i)
h=d.h(0,"genus")
h=B.uY(h==null?d.h(0,"gnl"):h)
g=d.h(0,"paleomodel")
return new A.NQ(v,f,u,t,s,r,new B.a1(e,n),o,m,l,k,j,i,h,B.uY(g==null?d.h(0,"pm1"):g))},
cdo(d){var x,w
if(typeof d=="string"&&C.f.bh(d).length!==0)return C.f.bh(B.Di(d))
x=B.Dc(d)
A:{if(3===x){w="species"
break A}if(5===x){w="genus"
break A}if(9===x){w="family"
break A}if(13===x){w="order"
break A}if(17===x){w="class"
break A}if(20===x){w="phylum"
break A}w=""
break A}return w},
bWc(d){return d>=-180&&d<180?d:C.b.F(d+180,360)-180},
NQ:function NQ(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r){var _=this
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
tw:function tw(d,e,f){this.a=d
this.b=e
this.c=f},
au0(d,e,f){var x,w,v
if(d.fx){x=A.Kl(e)
w=new B.B(x.d-x.b,x.c-x.a)}else{x=A.Kl(e)
w=new B.B(x.c-x.a,x.d-x.b)}v=w.b/w.a
return v>1?new B.B(f/v,f):new B.B(f,f*v)},
Kl(d){var x,w,v=new B.i(0,0,0+d.a,0+d.b),u=$.c10()
B.EU(d)
x=u.a.get(d)
if(x==null){w=B.aug(d.gfH().gbr().a.getBounds()).er(v)
A:{x=w.gag(0)
if(!x){x=w
break A}x=v
break A}u.v(0,d,x)
u=x}else u=x
return u},
c8U(d){var x
$.bIT=!1
if($.Ux.a===0)return
x=$.Ux.ga6(0)
$.Ux.N(0,x)
x.azV()
if($.Ux.a!==0)A.bSy()},
bSy(){if($.bIT)return
$.bIT=!0
var x=$.a9
x.ok$.push(A.ce9())
x.yy()},
ccT(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l=A.Kl(e)
if(d.fx){x=A.Kl(e)
x=new B.B(x.d-x.b,x.c-x.a)}else{x=A.Kl(e)
x=new B.B(x.c-x.a,x.d-x.b)}w=x.a4(0,f)
v=C.b.bZ(w.a)+4
u=C.b.bZ(w.b)+4
t=new B.i(0,0,v,u)
$.o()
s=new B.hp()
r=B.ju(s,t)
x=new A.bzS(r,f,d,l,e)
q=new A.bzR(r,t,x)
x.$1(C.L)
x=B.n()
x.a=C.l1
p=d.db
x.sae(B.bv(C.k,new B.c(0,u),B.a([p,p,d.dx],y.W),C.fC,C.n,null))
r.ba(t,x)
o=d.fr
if(o!=null){x=d.dy
if(x==null)x=D.a3i
A.ccW(r,new B.B(v,u),o,x)}x=C.l.u(0.42)
p=Math.max(2,u*0.035)
q.$3$blur$shift(x,Math.max(3,u*0.06),p)
q.$3$blur$shift(D.Ya.u(0.55),u*0.16,-u*0.05)
q.$1(C.l.u(0.74))
n=s.hq()
m=n.pQ(C.h.dt(v),C.h.dt(u))
n.i()
return m},
ccW(a1,a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=a2.a,e=a2.b,d=$.o(),a0=B.n()
a0.r=a4.gl()
a0.a=C.l1
switch(a3.a){case 0:x=f/15*0.42
for(w=a1.a,v=x*2.6,u=e*0.4,t=x*1.1,s=e*0.8,r=x*1.6,q=x*0.2,p=e*0.82,o=y.v,d=d.r,n=0;n<15;++n){m=f*(n+0.2)/15
l=B.a([],o)
k=new B.ac(d,C.o,null,null,l)
l.push(new B.ar(m,0))
l.push(new B.bZ(m+r,u,m+q,p))
l.push(new B.a8(m+x,s))
l.push(new B.bZ(m+v,u,m+t,0))
j=a0.Y()
l=k.gbr().a.snapshot()
w.drawPath((k.e=new B.c7(l)).a,j)
j.delete()}break
case 2:for(d=e*0.042,w=0+f,v=a1.a,n=0;n<3;++n){u=e*(0.08+n*0.1)
j=a0.Y()
v.drawRect(B.bb(new B.i(0,u,w,u+d)),j)
j.delete()}break
case 1:i={}
i.a=7
h=new A.bzT(i)
for(d=e*0.62,w=a1.a,n=0;n<90;++n){g=e*(0.012+0.034*h.$0())
v=B.d6(new B.c(f*h.$0(),d*h.$0()),g*2,g*3)
j=a0.Y()
w.drawOval(B.bb(v),j)
j.delete()}break}},
pC:function pC(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Uw:function Uw(){var _=this
_.d=null
_.e=0
_.c=_.a=null},
b1S:function b1S(d,e){this.a=d
this.b=e},
b1T:function b1T(d){this.a=d},
ae6:function ae6(d,e,f){this.b=d
this.c=e
this.a=f},
bzS:function bzS(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bzR:function bzR(d,e,f){this.a=d
this.b=e
this.c=f},
bzT:function bzT(d){this.a=d},
KZ:function KZ(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
Uy:function Uy(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=null},
b1V:function b1V(d){this.a=d},
b1U:function b1U(d,e,f){this.a=d
this.b=e
this.c=f},
arV:function arV(d,e){this.b=d
this.a=e},
aeY:function aeY(d,e){this.c=d
this.a=e},
b5n:function b5n(){},
af7:function af7(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
akL:function akL(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
afw:function afw(d,e,f){this.c=d
this.d=e
this.a=f},
aqp:function aqp(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
Xi:function Xi(d,e){this.c=d
this.a=e},
agN:function agN(d,e,f){this.c=d
this.d=e
this.a=f},
bad:function bad(d){this.a=d},
uC:function uC(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
c9n(d,e,f,g){var x,w,v,u,t,s,r
for(x=y.o,w=0;;++w)for(v=0;v+f<=e;++v){u=B.aL(x)
for(t=0;t<f;++t)for(s=v+t,r=0;r<g;++r)u.P(0,new B.j(s,w+r))
if(u.bg(0,d.ghm(d)))continue
d.E(0,u)
return new B.j(v,w)}},
bWb(d,e,f,g){var x
if(f)x=d.a1y(32)
else x=d.OI(g?16:18,C.al)
return new B.j(x,d.Oy(f?15:13,D.a__,1.3))},
L_:function L_(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
Uz:function Uz(d){var _=this
_.d=d
_.e=!1
_.f=$
_.c=_.a=null},
b2_:function b2_(d){this.a=d},
b1Y:function b1Y(d,e){this.a=d
this.b=e},
b1Z:function b1Z(d){this.a=d},
aq0:function aq0(d,e,f){this.c=d
this.d=e
this.a=f},
btj:function btj(d,e){this.a=d
this.b=e},
btk:function btk(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
WB:function WB(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
WC:function WC(){var _=this
_.d=null
_.w=_.r=_.f=_.e=$
_.c=_.a=null},
bcY:function bcY(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bcV:function bcV(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bcX:function bcX(d,e,f){this.a=d
this.b=e
this.c=f},
bcW:function bcW(d,e){this.a=d
this.b=e},
bcT:function bcT(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
bcU:function bcU(){},
aeI:function aeI(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
b4D:function b4D(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
ajw:function ajw(d,e,f){this.c=d
this.d=e
this.a=f},
biq:function biq(){},
asz:function asz(){},
a3F:function a3F(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
axv:function axv(d,e){this.a=d
this.b=e},
axx:function axx(d,e){this.a=d
this.b=e},
axw:function axw(d,e){this.a=d
this.b=e},
aeK:function aeK(d){this.a=d},
a5s:function a5s(d,e){this.a=d
this.b=e},
q2:function q2(d,e){this.a=d
this.b=e},
zZ:function zZ(d,e){this.a=d
this.b=e},
tg:function tg(d,e){this.a=d
this.b=e},
yX:function yX(d,e){this.a=d
this.b=e},
AF:function AF(d,e){this.a=d
this.b=e},
oZ:function oZ(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h},
hJ:function hJ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Ny:function Ny(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aPW:function aPW(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
u5:function u5(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a5t:function a5t(d,e,f){this.a=d
this.b=e
this.c=f},
ze:function ze(d,e,f){this.a=d
this.b=e
this.c=f},
fW:function fW(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0,a1,a2,a3,a4,a5){var _=this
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
eS:function eS(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3){var _=this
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
_.db=w
_.dx=x
_.dy=a0
_.fr=a1
_.fx=a2
_.fy=a3
_.go=a4
_.id=a5
_.k1=a6
_.k2=a7
_.k3=a8
_.k4=a9
_.ok=b0
_.p1=b1
_.p2=b2
_.p3=b3},
a8C:function a8C(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=$},
E1:function E1(d,e){this.a=d
this.b=e},
a5o:function a5o(d,e,f){this.a=d
this.b=e
this.c=f},
a5n:function a5n(d,e){this.a=d
this.b=e
this.c=null},
aD3:function aD3(d){this.a=d},
aD4:function aD4(d,e){this.a=d
this.b=e},
vH:function vH(d,e,f){this.c=d
this.d=e
this.a=f},
agF:function agF(){this.d=!1
this.c=this.a=null},
b8G:function b8G(d){this.a=d},
b8F:function b8F(){},
bUp(d){var x,w,v,u,t,s,r=d.gML()
if(r==null){x=d.c.x
x===$&&B.b()
return new B.pj(0,x)}w=r.a
v=r.gt9()
u=r.d
t=r.e
s=r.f
if(s>0)return new B.pj(v*(1-D.a8H.ar(A.pv(s,0.14,0.86))),A.KE(A.pv(s,0.14,0.5)))
if(t>0||w.a==="hoy")return D.aN6
return new B.pj(-v*u*u*(1.4*u-0.4),1-A.KE(A.pv(u,0.25,0.95)))},
N7:function N7(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
agE:function agE(d){this.d=d
this.c=this.a=null},
b8t:function b8t(d,e){this.a=d
this.b=e},
b8u:function b8u(d,e){this.a=d
this.b=e},
b8v:function b8v(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b8s:function b8s(d,e){this.a=d
this.b=e},
b8r:function b8r(d){this.a=d},
ahw:function ahw(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bcB:function bcB(d,e,f){this.a=d
this.b=e
this.c=f},
bcA:function bcA(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bcC:function bcC(d){this.a=d},
Uu:function Uu(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
b1R:function b1R(d){this.a=d},
bRx(d,e,f,g,h,i){return new A.SI(d,g,i,e,f,h,null)},
xg:function xg(d,e,f){this.c=d
this.d=e
this.a=f},
SI:function SI(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aYI:function aYI(d){this.a=d},
aYH:function aYH(d,e){this.a=d
this.b=e},
mh:function mh(d,e){this.c=d
this.a=e},
vF:function vF(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aDa:function aDa(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
vG:function vG(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
mY:function mY(d,e,f){this.c=d
this.a=e
this.b=f},
q1:function q1(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bDt(a3){var x=0,w=B.G(y.dJ),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$bDt=B.H(function(a4,a5){if(a4===1)return B.D(a5,w)
for(;;)switch(x){case 0:g=new A.bDu(a3)
f=y.cK
x=3
return B.t(B.bHr(new B.aa(g.$1("eras"),g.$1("siluetas"),g.$1("ciudades")),f,f,f),$async$bDt)
case 3:e=a5
d=e.a
a0=e.b
a1=e.c
a2=B.a([],y.dK)
for(u=A.atT(d),t=u.length,s=0;s<u.length;u.length===t||(0,B.p)(u),++s){r=u[s]
if(A.pf(r,"mapa")!=null)a2.push(A.cbI(r))}u=y.N
t=B.J(u,y.eq)
a0.toString
q=y.eO
p=q.a(a0).geS()
p=p.gaa(p)
while(p.p()){o=p.gC()
n=o.a
m=o.b
t.v(0,B.bp(n),A.ccS(q.a(m).lO(0,u,f)))}f=B.J(u,y.bE)
a1.toString
p=q.a(a1).geS()
p=p.gaa(p)
o=y.fp
while(p.p()){l=p.gC()
n=l.a
m=l.b
B.bp(n)
l=B.J(u,o)
for(k=q.a(m).geS(),k=k.gaa(k);k.p();){j=k.gC()
i=j.a
h=j.b
B.bp(i)
j=A.bVf(h)
if(j!=null)l.v(0,i,j)}f.v(0,n,l)}v=new A.a5o(a2,t,f)
x=1
break
case 1:return B.E(v,w)}})
return B.F($async$bDt,w)},
cK(d,e){var x,w,v=d.h(0,e)
A:{if(typeof v=="string"){x=v.length!==0
w=v}else{w=null
x=!1}if(x){x=w
break A}x=null
break A}return x},
pf(d,e){var x,w=d.h(0,e)
A:{if(typeof w=="number"){x=w
break A}x=null
break A}return x},
IF(d,e){var x,w=d.h(0,e)
A:{if(y.K.b(w)){x=w
break A}x=null
break A}return x},
X6(d,e){var x,w=d.h(0,e)
A:{if(y.j.b(w)){x=w
break A}x=C.dy
break A}return x},
bg6(d,e){var x,w,v=B.a([],y.n)
for(x=J.a4(A.X6(d,e));x.p();){w=x.gC()
if(typeof w=="number")v.push(w)}return v},
bJ0(d,e){var x,w=A.bg6(d,e)
A:{if(w.length===2){x=new B.j(w[0],w[1])
break A}x=null
break A}return x},
atT(d){var x,w,v,u=B.a([],y.aX)
if(y.j.b(d))for(x=J.a4(d),w=y.K;x.p();){v=x.gC()
if(w.b(v))u.push(v)}return u},
cbI(h5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,g9,h0,h1,h2=null,h3=B.J(y.N,y.Q),h4=A.IF(h5,"fuentes")
h4=h4==null?h2:h4.gcB()
h4=J.a4(h4==null?C.cR:h4)
while(h4.p()){x=h4.gC()
w=A.IF(h5,"fuentes")
w.toString
v=A.IF(w,x)
if(v!=null){u=A.cK(v,"url")
if(u==null)u=""
t=A.pf(v,"anio")
w=A.cK(v,"autores")
if(w==null)w=""
s=A.cK(v,"titulo")
if(s==null)s=""
r=A.cK(v,"donde")
if(r==null)r=""
if(C.f.cf(u,"http://web.archive.org/"))q=B.yq(u,"http:","https:",0)
else q=u
h3.v(0,x,new A.oZ(w,s,r,q,t==null?h2:""+C.b.dt(t)))}}p=new A.byB(h3)
o=new A.byE(h5,p)
n=new A.byD(h5,p)
m=new A.byC(A.IF(h5,"planeta"),p)
h3=A.pf(h5,"mapa")
h3.toString
l=C.b.dt(h3)
k=A.X6(h5,"agua")
j=A.IF(h5,"portada")
i=A.bJ0(h5,"cam")
if(i==null)i=C.pS
h3=A.cK(h5,"id")
if(h3==null)h3=""
h4=A.cK(h5,"nombre")
if(h4==null)h4=""
x=A.cK(h5,"corto")
if(x==null)x=""
w=A.cK(h5,"rango")
if(w==null)w=""
s=A.cK(h5,"titular")
if(s==null)s=""
r=A.cK(h5,"resumen")
if(r==null)r=""
q=A.cK(h5,"cientifico")
if(q==null)q=""
h=A.cK(h5,"tipo")
h=(h==null?"":h)==="hielo"?D.fw:D.acg
g=B.EN(D.avO,y.ea)
f=A.cK(h5,"letra")
g=g.h(0,f==null?"":f)
if(g==null)g=D.un
f=A.pf(h5,"ma")
if(f==null)f=0
e=A.pf(h5,"dia")
if(e==null)e=24
d=A.cK(h5,"atras")
if(d==null)d=""
a0=A.bg6(h5,"tinte")
a0=a0.length===3?a0:D.Ei
a1=A.bg6(h5,"aire")
a1=a1.length===3?a1:D.apT
a2=A.D6(A.cK(h5,"acento"))
if(a2==null)a2=C.H
a3=A.D6(A.cK(h5,"panel"))
if(a3==null)a3=D.Zw
a4=y.W
a5=B.a([],a4)
for(a6=B.bc(D.arC,0,y.G),a7=J.a4(a6.a),a6=a6.b,a8=new B.b7(a7,a6),a9=J.aV(k);a8.p();){b0=a8.c
b0=b0>=0?new B.j(a6+b0,a7.gC()):B.Y(B.az())
b1=b0.a
b2=b0.b
b0=b1<a9.gI(k)?A.D6(a9.h(k,b1)):h2
a5.push(b0==null?b2:b0)}a6=j==null
a7=A.D6(a6?h2:A.cK(j,"brillo"))
a4=B.a([],a4)
a6=a6?h2:new B.oF(J.vb(A.X6(j,"agua"),A.cfn(),y.eQ),y.aJ)
if(a6!=null)C.c.E(a4,a6)
A:{break A}a4=A.cK(h5,"nota_mapa")
a6=B.a([],y.cQ)
for(a8=J.a4(A.X6(h5,"rotulos")),a9=y.j,b0=y.bl;a8.p();){b3=a8.gC()
b4=h2
b5=!1
b6=h2
b7=h2
b8=h2
b9=!1
if(a9.b(b3)){c0=J.aV(b3)
if(c0.gI(b3)===4){c1=c0.h(b3,0)
if(typeof c1=="string"){B.bp(c1)
c2=c0.h(b3,1)
if(typeof c2=="number"){B.ck(c2)
c3=c0.h(b3,2)
b5=typeof c3=="number"
if(b5){B.ck(c3)
b4=c0.h(b3,3)
b9=typeof b4=="string"
b8=c3}b7=c2}b6=c1}}}if(b9){c4=B.bp(b5?b4:J.bQ(b3,3))
b9=B.EN(D.awq,b0).h(0,c4)
if(b9==null)b9=D.DM
a6.push(new A.a5t(b6,new B.a1(b7,b8),b9))}}a8=m.$1("temp_c")
a9=m.$1("co2_ppm")
b0=m.$1("o2_pct")
b9=m.$1("nivel_mar_m")
c0=m.$1("dia_h")
c5=o.$1("geografia")
c6=o.$1("oceano")
c7=o.$1("clima")
c8=o.$1("flora")
c9=o.$1("tierra")
d0=o.$1("eventos")
d1=o.$1("no_sabemos")
d2=n.$1("hielo")
d3=n.$1("arrecife")
d4=B.a([],y.cS)
for(d5=A.atT(h5.h(0,"yacimientos")),d6=d5.length,d7=0;d7<d5.length;d5.length===d6||(0,B.p)(d5),++d7){d8=d5[d7]
d9=A.cK(d8,"nombre")
if(d9==null)d9=""
e0=A.cK(d8,"pais")
if(e0==null)e0=""
e1=A.cK(d8,"texto")
if(e1==null)e1=""
e2=p.$1(d8)
e3=A.bVf(A.X6(d8,"antes"))
d4.push(new A.u5(d9,e0,e1,e2,e3==null?h2:e3.a))}d5=B.a([],y.eD)
for(d6=A.atT(h5.h(0,"inmersion")),d9=d6.length,d7=0;d7<d6.length;d6.length===d9||(0,B.p)(d6),++d7){e4=d6[d7]
e0=A.cK(e4,"capa")
e0=A.bUC(e0==null?"":e0)
e1=A.cK(e4,"texto")
if(e1==null)e1=""
d5.push(new A.ze(e0,e1,p.$1(e4)))}d6=B.a([],y.b)
for(d9=A.atT(h5.h(0,"animales")),e0=d9.length,e1=y.eh,e2=y.ei,d7=0;d7<d9.length;d9.length===e0||(0,B.p)(d9),++d7){e5=d9[d7]
e3=p.$1(e5)
e6=p.$2(e5,"vivio_src")
e7=A.cK(e5,"id")
if(e7==null)e7=""
e8=A.cK(e5,"sci")
if(e8==null)e8=""
e9=A.cK(e5,"es")
if(e9==null)e9=""
f0=A.cK(e5,"grupo")
if(f0==null)f0=""
f1=A.cK(e5,"gancho")
if(f1==null)f1=""
f2=A.cK(e5,"dato")
if(f2==null)f2=""
f3=A.cK(e5,"vive")
if(f3==null)f3=""
f4=A.cK(e5,"largo_nota")
if(f4==null)f4=""
f5=A.cK(e5,"prof_nota")
if(f5==null)f5=""
f6=A.cK(e5,"come")
if(f6==null)f6=""
f7=A.cK(e5,"sil")
if(f7==null)f7=""
f8=A.cK(e5,"mito")
f9=A.cK(e5,"pariente")
g0=A.cK(e5,"color")
g1=A.pf(e5,"largo_m")
g2=A.bJ0(e5,"prof_m")
g3=A.bJ0(e5,"vivio_ma")
g4=A.cK(e5,"cuando_nota")
g5=A.cK(e5,"vive")
g5=A.bUC(g5==null?"":g5)
g6=B.EN(D.arl,e2)
g7=A.cK(e5,"seguro")
g6=g6.h(0,g7==null?"":g7)
if(g6==null)g6=D.zd
g7=A.D6(A.cK(e5,"c1"))
if(g7==null)g7=D.AB
g8=A.D6(A.cK(e5,"c2"))
if(g8==null)g8=D.AC
g9=A.D6(A.cK(e5,"c3"))
h0=B.EN(D.aul,e1)
h1=A.cK(e5,"dibujo")
d6.push(new A.fW(e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,g9,h0.h(0,h1==null?"":h1),J.k(e5.h(0,"tumba"),!0),e3,e6))}return new A.eS(h3,h4,x,w,s,r,q,h,g,f,e,d,l,a0,a1,a2,a3,a5,a7,a4,new B.a1(i.a,i.b),a6,new A.aPW(a8,a9,b0,b9,c0),c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6)},
ccS(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=A.pf(d,"w")
if(h==null)h=1
x=A.pf(d,"h")
if(x==null)x=1
w=A.bg6(d,"t")
w=w.length===6?w:D.arL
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
if(!v)B.Y(B.aK("Pattern matching error"))
v=new Float64Array(B.dt(B.a([p,u,0,0,t,s,0,0,0,0,1,0,r,q,0,1],y.n)))
o=A.cK(d,"autor")
if(o==null)o=""
n=A.cK(d,"lic")
if(n==null)n=""
m=A.cK(d,"page")
w=B.xv(m==null?"":m)
A:{if(w!=null){m=w.E6("https")
l=w}else{l=i
m=!1}if(m){m=l
break A}m=i
break A}k=A.cK(d,"d")
if(k==null)k=""
j=A.cK(d,"r")
return new A.a8C(h,x,v,o,n,m,(j==null?"":j)==="evenodd",k)},
bVf(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=null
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
if(u){B.ck(w)
v=r.h(d,1)
s=typeof v=="number"
t=w}}}else{q=l
p=!1}if(s){s=new A.E1(new B.a1(B.ck(u?v:J.bQ(d,1)),t),l)
break A}o=l
n=!1
t=l
m=l
s=!1
if(x)if(q===3){if(p)r=w
else{w=J.bQ(d,0)
r=w
p=!0}if(typeof r=="number"){t=B.ck(p?w:J.bQ(d,0))
if(u)r=v
else{v=J.bQ(d,1)
r=v
u=!0}n=typeof r=="number"
if(n){m=B.ck(u?v:J.bQ(d,1))
o=J.bQ(d,2)
s=typeof o=="number"}}}if(s){s=new A.E1(new B.a1(m,t),B.ck(n?o:J.bQ(d,2)))
break A}s=l
break A}return s},
bUC(d){var x,w=d.toLowerCase()
A:{if("superficie"===w){x=D.oQ
break A}if("aguas abiertas"===w){x=D.uB
break A}if("fondo profundo"===w){x=D.uD
break A}x=D.uC
break A}return x},
D6(d){var x,w,v
if(typeof d!="string"||!C.f.cf(d,"#"))return null
x=B.nk(C.f.bX(d,1),16)
w=d.length
A:{if(7===w&&x!=null){v=B.bT((x|4278190080)>>>0)
break A}if(9===w&&x!=null){v=B.bT(((x&255)<<24|C.h.fC(x,8))>>>0)
break A}v=null
break A}return v},
bDu:function bDu(d){this.a=d},
byB:function byB(d){this.a=d},
byE:function byE(d,e){this.a=d
this.b=e},
byD:function byD(d,e){this.a=d
this.b=e},
byC:function byC(d,e){this.a=d
this.b=e},
a5q:function a5q(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aDe:function aDe(d){this.a=d},
J2:function J2(d,e,f){this.c=d
this.d=e
this.a=f},
KX:function KX(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
avv:function avv(d){this.a=d},
avw:function avw(){},
RF:function RF(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aUD:function aUD(d){this.a=d},
a5p:function a5p(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aDb:function aDb(d){this.a=d},
aDc:function aDc(d){this.a=d},
aDd:function aDd(d,e){this.a=d
this.b=e},
aqQ:function aqQ(d,e,f,g,h,i,j,k,l,m){var _=this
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
buT:function buT(d){this.a=d},
Cv:function Cv(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aaU:function aaU(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
En:function En(d,e){this.c=d
this.a=e},
pv(d,e,f){return C.b.q((d-e)/(f-e),0,1)},
KE(d){return d*d*(3-2*d)},
t4:function t4(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.d=$},
zv:function zv(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
Wn:function Wn(d,e){var _=this
_.r=_.f=_.e=_.d=$
_.cA$=d
_.aP$=e
_.c=_.a=null},
bb3:function bb3(d){this.a=d},
bb2:function bb2(d,e){this.a=d
this.b=e},
w2:function w2(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aI2:function aI2(d){this.a=d},
a1a:function a1a(){},
VX(d,e){return A.c9h(d,e)},
c9h(d,e){var x=0,w=B.G(y.F),v,u=2,t=[],s,r,q,p
var $async$VX=B.H(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:q="shaders/"+e+".frag"
u=4
x=7
return B.t(A.aui(new A.b8y(d,q),y.fd),$async$VX)
case 7:x=8
return B.t(B.zA(q),$async$VX)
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
return B.F($async$VX,w)},
N9:function N9(d,e,f,g,h,i){var _=this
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
_.a8$=_.ab$=0},
aDf:function aDf(d){this.a=d},
N8:function N8(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r){var _=this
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
VW:function VW(d,e,f,g,h,i){var _=this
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
_.cA$=h
_.aP$=i
_.c=_.a=null},
b8B:function b8B(d,e,f){this.a=d
this.b=e
this.c=f},
b8y:function b8y(d,e){this.a=d
this.b=e},
b8w:function b8w(d,e){this.a=d
this.b=e},
b8C:function b8C(){},
b8x:function b8x(d){this.a=d},
b8z:function b8z(){},
b8A:function b8A(d){this.a=d},
b8E:function b8E(d,e){this.a=d
this.b=e},
b8D:function b8D(d){this.a=d},
a10:function a10(){},
a11:function a11(){},
aui(d,e){return A.cgw(d,e,e)},
cgw(d,e,f){var x=0,w=B.G(f),v,u=2,t=[],s,r,q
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
vJ:function vJ(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aD5:function aD5(d,e,f){var _=this
_.a=d
_.b=4
_.c=e
_.d=f
_.e=!1},
aD7:function aD7(){},
aD8:function aD8(){},
aD9:function aD9(){},
aD6:function aD6(d,e){this.a=d
this.b=e},
Nc:function Nc(d,e,f,g){var _=this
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
_.a8$=_.ab$=0},
a5r:function a5r(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
aDj:function aDj(d){this.a=d},
aDg:function aDg(d,e,f){this.a=d
this.b=e
this.c=f},
aDh:function aDh(d){this.a=d},
aDi:function aDi(d){this.a=d},
bJy(d,e,f){return new B.jj(C.du,C.k,!1,e?C.a6:C.aD,!0,d,f)},
bUP(d,e,f){return B.bE(new B.S(C.jD,new A.n5(d,new A.ag2(f,null),null),null),!e,C.RX)},
Nb:function Nb(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aDB:function aDB(d){this.a=d},
aDA:function aDA(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
aDz:function aDz(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
aDE:function aDE(d,e){this.a=d
this.b=e},
aDC:function aDC(d,e){this.a=d
this.b=e},
aDD:function aDD(d){this.a=d},
a0E:function a0E(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s){var _=this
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
a0F:function a0F(){var _=this
_.d=null
_.f=_.e=$
_.c=_.a=null},
bx9:function bx9(d,e){this.a=d
this.b=e},
bxa:function bxa(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bxb:function bxb(d){this.a=d},
ag2:function ag2(d,e){this.c=d
this.a=e},
atG:function atG(){},
bHd(d,e,f,g){var x,w
if(f<=0)return
if(f>=1)return g.$0()
x=e.bv(14)
$.o()
w=B.n()
w.r=new B.f(f,0,0,0,C.d).gl()
d.dG(x,w)
g.$0()
d.a.restore()},
q3:function q3(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
pg:function pg(d,e,f){var _=this
_.a=d
_.b=null
_.c=e
_.d=f
_.r=_.f=_.e=0
_.z=_.y=_.x=_.w=!1},
Na:function Na(d,e,f,g){var _=this
_.a=d
_.b=e
_.d=_.c=null
_.e=f
_.f=1/0
_.L$=0
_.T$=g
_.a8$=_.ab$=0},
aDo:function aDo(){},
aDx:function aDx(d){this.a=d},
aDu:function aDu(d){this.a=d},
aDs:function aDs(d,e){this.a=d
this.b=e},
aDp:function aDp(){},
aDq:function aDq(d){this.a=d},
aDv:function aDv(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aDt:function aDt(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aDw:function aDw(d){this.a=d},
aDr:function aDr(){},
aDn:function aDn(d,e){this.a=d
this.b=e},
aDk:function aDk(d,e,f){this.a=d
this.b=e
this.c=f},
aDl:function aDl(d,e,f){this.a=d
this.b=e
this.c=f},
aDm:function aDm(d,e,f){this.a=d
this.b=e
this.c=f},
a5u:function a5u(d,e){this.b=d
this.a=e},
a5v:function a5v(d,e){this.c=d
this.a=e},
aDG:function aDG(d){this.a=d},
aDF:function aDF(){},
bko:function bko(d,e,f){var _=this
_.d=d
_.e=e
_.a=f
_.b=null},
bBY(d){return A.cfL(d)},
cfL(d){var x=0,w=B.G(y.H),v,u,t,s
var $async$bBY=B.H(function(e,f){if(e===1)return B.D(f,w)
for(;;)switch(x){case 0:t=B.af(d).j("ap<1>")
s=B.a3(new B.ap(d,new A.bBZ(),t),t.j("U.E"))
t=s.length
if(t===0){x=1
break}for(u=0;u<s.length;s.length===t||(0,B.p)(s),++u)s[u].w2(1)
x=3
return B.t(B.aue(C.tv),$async$bBY)
case 3:case 1:return B.E(v,w)}})
return B.F($async$bBY,w)},
bBZ:function bBZ(){},
vI(d,e){var x=B.z(d).ok.a,w=x==null?null:x.d
x=w==null?null:C.f.cf(w,"Fraunces")
return new A.oc(e,x===!0)},
od:function od(d,e,f){this.c=d
this.a=e
this.b=f},
oc:function oc(d,e){this.a=d
this.b=e},
EO:function EO(d,e,f){this.f=d
this.b=e
this.a=f},
EP:function EP(d,e,f){this.a=d
this.b=e
this.c=f},
aDy:function aDy(d){this.a=d},
bOx(d,e){return new A.EQ("El mapa de esta era no ha llegado.",16,d,e,null)},
c5C(d,e){var x,w,v,u,t,s,r,q=d.a,p=0+q.a,o=0+q.b,n=d.b.aQ(new B.i(0,0,p,o)),m=B.b6(q)===C.E
q=B.b6(q)
x=d.gfK()
w=d.gEd()
if(e===D.dY){v=d.a11(e).aQ(new B.i(0,0,p,o))
q=m?d.gnq().b:v.d
return new B.i(v.a+16,v.b,v.c-16,q)}u=d.gmj()
t=u.a
s=u.b
if(m)return new B.i(n.a+64,x.d,n.c-64,w.b)
if(q===C.z){q=t.a
return new B.i(q-s+28,n.b,q+s-28,t.b+s)}r=s*1.4142135623730951
return B.d6(t,Math.min(r,Math.max(0,2*(d.l4(e).b-12-t.b))),r)},
EQ:function EQ(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
PQ:function PQ(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aOn:function aOn(d){this.a=d},
a5x(d,e,f){return new A.a5w(d,f,e,new B.au(d,y.ha))},
a5w:function a5w(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
tn:function tn(d,e,f){this.c=d
this.d=e
this.a=f},
a4k:function a4k(d,e,f){this.c=d
this.d=e
this.a=f},
ac_:function ac_(d,e){this.c=d
this.a=e},
bRs(){return new A.SA(new B.dT(C.h.q(0,-85,85),0,C.h.q(1,1,24)),D.ks,D.Ei,$.aj())},
a5y:function a5y(d,e){this.c=d
this.a=e},
SA:function SA(d,e,f,g){var _=this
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
_.a8$=_.ab$=0},
Sz:function Sz(d,e){this.b=d
this.a=e},
c9w(d,e,f,g,h){var x=new A.xT(f,B.a([],y.f))
x.ayc(d,e,f,g,h)
return x},
c9x(d,e){var x,w,v,u=d.f
if(u>0){x=0.02+0.2*e
w=1-A.pv(u,x,x+0.56)
return w*w*(2.1*w-1.1)}if(d.e>0)return 1
x=0.16*e
v=A.pv(d.d,x,x+0.64)
return v*v*(1.9*v-0.9)},
zi:function zi(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
VY:function VY(d){var _=this
_.d=null
_.e=d
_.c=_.a=null},
b8I:function b8I(d,e){this.a=d
this.b=e},
b8H:function b8H(d){this.a=d},
xT:function xT(d,e){var _=this
_.a=d
_.e=_.d=_.c=_.b=$
_.f=e
_.r=null},
big:function big(d,e){this.a=d
this.b=e},
bih:function bih(d,e){this.a=d
this.b=e},
bie:function bie(){},
ajh:function ajh(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
a12:function a12(){},
dj(d,e,f){return C.b.q((d-e)/(f-e),0,1)},
iE(d){return d*d*(3-2*d)},
bKb(d){return d*d*d*(d*(d*6-15)+10)},
D8(d,e,f,g,h){return A.iE(A.dj(d,e,f))*(1-A.iE(A.dj(d,g,h)))},
c5N(d){var x=y.cH,w=y.n
w=new A.aPX(B.a([],x),B.a([],x),B.a([],w),B.a([],w))
w.axV(d)
return w},
aPZ(d,e){var x=d.b,w=e.c,v=d.c,u=e.b,t=e.a,s=d.a
return new B.mE(x*w-v*u,v*t-s*w,s*u-x*t)},
Qf(d,e){return d.a*e.a+d.b*e.b+d.c*e.c},
a94(d,e){return new B.mE(d.a*e,d.b*e,d.c*e)},
bQp(d,e,f){var x=Math.sqrt(A.Qf(e,e)),w=A.a94(e,1/x),v=x*f,u=Math.sin(v),t=Math.cos(v),s=A.aPZ(w,d),r=A.Qf(w,d)*(1-t)
return new B.mE(d.a*t+s.a*u+w.a*r,d.b*t+s.b*u+w.b*r,d.c*t+s.c*u+w.c*r)},
acS:function acS(d,e){this.a=d
this.b=e},
vK:function vK(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
b0i:function b0i(d,e,f,g,h){var _=this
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
b0j:function b0j(d,e,f){this.a=d
this.b=e
this.c=f},
b0k:function b0k(){},
aPX:function aPX(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aPY:function aPY(d){this.a=d},
f1(d,e){var x,w,v,u,t,s,r,q,p
if(d==null)return"\u2013"
x=Math.abs(d)
w=B.y(x)
v=C.b.J(C.f.A(w,"e")?x*Math.pow(10,e):B.v2(w+"e"+e))
u=C.f.ej(""+v,e+1,"0")
t=u.length-e
s=C.f.aF(u,0,t)
r=C.f.fn(C.f.bX(u,t),B.c_("0+$",!0,!1),"")
if(x>=1e4)s=B.bFx(s,B.c_("\\B(?=(\\d{3})+$)",!0,!1),new A.bDY(),null)
q=d<0&&v>0?"\u2212":""
p=r.length===0?"":","+r
return q+s+p},
KI(d){return d<1?A.f1(d*1e6,0)+" a\xf1os":A.f1(d,1)+" millones de a\xf1os"},
a2g(d){var x
A:{if(d==null){x="Sin medida fiable"
break A}if(d>=1){x=A.f1(d,d<20?1:0)+" m"
break A}if(d>=0.01){x=d<0.1?1:0
x=A.f1(d*100,x)+" cm"
break A}if(d>=0.001){x=A.f1(d*1000,1)+" mm"
break A}x=A.f1(d*1e6,0)+" \xb5m"
break A}return x},
cgQ(d,e){var x,w,v,u,t,s,r,q,p,o=d.ch
if(o==null)return""
x=o.a
w=o.b
v=new A.bDh()
if(w===0)u="Vive todav\xeda."
else if(x===w){t="Sus f\xf3siles tienen unos "+B.y(v.$1(x))+"."
u=t}else{t=x<1?"Hace entre "+B.y(v.$1(x))+" y "+B.y(v.$1(w))+".":"Hace entre "+A.f1(x,1)+" y "+A.f1(w,1)+" millones de a\xf1os."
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
break A}if(q){t=r+" Lleg\xf3 unos "+A.f1(p,0)+" millones de a\xf1os despu\xe9s de este mapa."
break A}t=r+" Desapareci\xf3 unos "+A.f1(p,0)+" millones de a\xf1os antes de este mapa."
break A}return t},
ceH(d,e,f){var x,w,v,u,t,s=f.a
if(s==="hoy")return"Aqu\xed est\xe1 hoy."
if(s==="ultima-glaciacion")return"En el mismo sitio, con otro clima."
if(e==null)return"Ese trozo de corteza no se puede situar en esta era."
x=e.a.a
w=Math.abs(x)
v=x>0?"norte":"sur"
if(w<12)u="junto al ecuador"
else u=w>66?"cerca del polo "+v:"a "+A.f1(w,0)+"\xb0 "+v
t=e.b
A:{s="en tierra firme"
if(t==null)break A
if(t<-20){s="bajo el mar"
break A}if(t>1200){s="en plena monta\xf1a"
break A}if(t<60){s="en la costa"
break A}break A}return d+" estaba "+u+" y "+s+"."},
ceE(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=B.J(y.N,y.gv)
for(x=J.a4(d),w=y.Y;x.p();){v=x.gC()
u=v.b
if(u.length===0)u=v.d
t=C.f.bh(C.c.ga6(C.f.tr(u,$.c0_())))
u=$.c09().jj(t)
s=u==null?null:u.b[1]
r=!1
if(s!=null)if(s.length>1){u=$.c05()
u=!u.b.test(t)
r=u}u=r?s:t
q=v.f
if(q==null)q=""
q=C.f.bh(u+" "+q)
u=j.h(0,q)
if(u==null){u=B.a([],w)
j.v(0,q,u)}J.ed(u,v)}x=B.a([],y.bv)
for(w=new B.d0(j,j.$ti.j("d0<1,2>")).gaa(0),v=y.Q;w.p();){u=w.d
s=u.a
for(u=B.bc(u.b,0,v),q=J.a4(u.a),u=u.b,p=new B.b7(q,u),o=s+", ";p.p();){n=p.c
n=n>=0?new B.j(u+n,q.gC()):B.Y(B.az())
m=n.a
l=m===0
k=l?s:""+(m+1)
l=l?s:o+(m+1)
x.push(new B.amz(l,n.b,k))}}return x},
cix(d){return A.f1(d,0)+" \xb0C"},
ceK(d){return A.f1(d,0)+" ppm"},
ceJ(d,e){var x,w,v=d.fr,u=v.a,t=u==null?null:u.a
v=v.b
x=v==null?null:v.a
if(e){v=B.a([],y.s)
if(t!=null)v.push(A.f1(t,0)+" \xb0C de media global")
if(x!=null)v.push("CO\u2082: "+(A.f1(x,0)+" ppm"))
return C.c.aC(v,". ")}if(t==null)return""
w=C.b.J(t-15)
v=w<0?"fr\xedo":"c\xe1lido"
return"Unos "+Math.abs(w)+" \xb0C m\xe1s "+v+" que hoy"},
chd(d){return A.f1(d,0)+" %"},
ci4(d){var x
if(d>0)x="+"
else x=d<0?"\u2212":""
return x+A.f1(Math.abs(d),0)+" m"},
by2(d,e,f,g,h){var x,w,v,u,t,s,r,q=e==null,p=q?null:e.a
if(q||p==null)return null
x=e.b
w=e.c
v=e.d
u=e.e
t=g.a
s=x!=null&&w!=null&&x!==w?"Entre "+B.y(h.$1(x))+" y "+B.y(h.$1(w))+". ":""
q=h.$1(p)
r=g.b-t
return new B.an1([C.b.q((p-t)/r,0.01,1),C.f.bh(s+"Hoy, "+B.y(h.$1(f))+" (la raya blanca). "+v),u,d,(f-t)/r,q])},
bDY:function bDY(){},
bDh:function bDh(){},
bLB(d,e,f){var x,w,v=d.y,u=e.y,t=Math.min(v,u),s=Math.max(v,u),r=s<1||s<8*t,q=r?D.a8F:D.a8D,p=q.ar(A.pv(f,0,0.94))
q=p===0
if(q||p===1)return(q?d:e).y
if(r)return v+(u-v)*p
x=Math.max(t,0.001)
q=new A.bFW(x)
w=q.$1(v)
return x*(Math.exp(w+(q.$1(u)-w)*p)-1)},
c9P(d,e,f,g,h){var x=new A.Z3()
x.ayf(d,e,f,g,h)
return x},
bFW:function bFW(d){this.a=d},
Nd:function Nd(d,e,f){this.c=d
this.d=e
this.a=f},
VZ:function VZ(d,e){var _=this
_.d=$
_.f=_.e=null
_.cA$=d
_.aP$=e
_.c=_.a=null},
po:function po(d,e,f){this.c=d
this.a=e
this.b=f},
Z3:function Z3(){var _=this
_.x=_.w=_.r=_.f=_.e=_.d=_.c=_.b=_.a=$},
bmW:function bmW(d,e){this.a=d
this.b=e},
bmX:function bmX(d){this.a=d},
bmY:function bmY(d){this.a=d},
bmV:function bmV(){},
bmU:function bmU(){},
asj:function asj(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
bxD:function bxD(d){this.a=d},
bxB:function bxB(d){this.a=d},
bxE:function bxE(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bxC:function bxC(){},
bxA:function bxA(d){this.a=d},
a13:function a13(){},
a14:function a14(){},
Ng:function Ng(d,e,f,g,h,i,j){var _=this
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
_.a8$=_.ab$=0},
aDJ:function aDJ(d){this.a=d},
aDL:function aDL(){},
aDK:function aDK(d,e){this.a=d
this.b=e},
Nh:function Nh(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
W1:function W1(d,e,f,g){var _=this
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
b8N:function b8N(d){this.a=d},
b9p:function b9p(d){this.a=d},
b94:function b94(){},
b95:function b95(d,e,f){this.a=d
this.b=e
this.c=f},
b96:function b96(d){this.a=d},
b91:function b91(d){this.a=d},
b9l:function b9l(d){this.a=d},
b9m:function b9m(d){this.a=d},
b9k:function b9k(){},
b9j:function b9j(d){this.a=d},
b8R:function b8R(d,e){this.a=d
this.b=e},
b93:function b93(d){this.a=d},
b97:function b97(d){this.a=d},
b98:function b98(d,e){this.a=d
this.b=e},
b9i:function b9i(d){this.a=d},
b8O:function b8O(d){this.a=d},
b92:function b92(d){this.a=d},
b8U:function b8U(d){this.a=d},
b8T:function b8T(d){this.a=d},
b8V:function b8V(d){this.a=d},
b8S:function b8S(d){this.a=d},
b90:function b90(d,e){this.a=d
this.b=e},
b9o:function b9o(d,e){this.a=d
this.b=e},
b9n:function b9n(d,e,f){this.a=d
this.b=e
this.c=f},
b99:function b99(d){this.a=d},
b9d:function b9d(d){this.a=d},
b9a:function b9a(d,e,f){this.a=d
this.b=e
this.c=f},
b9b:function b9b(d){this.a=d},
b9c:function b9c(d,e,f){this.a=d
this.b=e
this.c=f},
b9f:function b9f(d){this.a=d},
b9g:function b9g(d){this.a=d},
b9h:function b9h(d){this.a=d},
b9e:function b9e(d,e){this.a=d
this.b=e},
b8P:function b8P(d){this.a=d},
b8Q:function b8Q(d){this.a=d},
b8Z:function b8Z(d,e){this.a=d
this.b=e},
b9_:function b9_(d,e,f){this.a=d
this.b=e
this.c=f},
b8X:function b8X(d,e,f){this.a=d
this.b=e
this.c=f},
b8W:function b8W(d,e,f){this.a=d
this.b=e
this.c=f},
b8Y:function b8Y(d){this.a=d},
bWn(d){var x
if(d.a==="hoy")x="Aqu\xed y ahora"
else{x=d.y
x=x<1?d.Q:A.f1(x,0)+" millones"}return x},
te(d){var x=d.y
if(x>=540)return D.CF
if(x>=252)return D.CI
if(x>=66)return D.CH
return D.CG},
bWH(d,e){var x,w,v=d.y,u=e.y,t=Math.max(v,u),s=Math.min(v,u)
for(x=0;x<5;++x){w=D.asw[x]
v=w.a
if(v<t&&v>s)return w}return null},
bUY(d){var x,w,v,u,t=null,s=d.fr,r=B.a([],y.eZ),q=s.a,p=q==null?t:q.a
if(p!=null)r.push(new B.j("Temperatura",A.f1(p,1)+" \xb0C"))
q=s.b
x=q==null?t:q.a
if(x!=null)r.push(new B.j("CO\u2082",A.f1(x,0)+" ppm"))
q=s.d
w=q==null?t:q.a
if(w!=null){v=w>0?"+":""
r.push(new B.j("Nivel del mar",w===0?"Referencia":v+A.f1(w,0)+" m"))}if(r.length<3){q=s.c
u=q==null?t:q.a
if(u!=null)r.push(new B.j("Ox\xedgeno",A.f1(u,1)+" %"))}return r},
aru(d){return A.can(d)},
can(d){var x=0,w=B.G(y.F),v,u=2,t=[],s,r,q
var $async$aru=B.H(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return B.t(d.ec("shaders/eras_sky.frag"),$async$aru)
case 7:x=8
return B.t(B.zA("shaders/eras_sky.frag"),$async$aru)
case 8:s=f
v=s
x=1
break
u=2
x=6
break
case 4:u=3
q=t.pop()
v=null
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.E(v,w)
case 2:return B.D(t.at(-1),w)}})
return B.F($async$aru,w)},
qd:function qd(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h
_.b=i},
vQ:function vQ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bo1:function bo1(){},
Nj:function Nj(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
W3:function W3(d,e,f,g){var _=this
_.d=!0
_.e=$
_.f=d
_.r=e
_.w=f
_.x=g
_.c=_.a=null},
b9O:function b9O(d){this.a=d},
b9W:function b9W(d){this.a=d},
b9H:function b9H(d,e){this.a=d
this.b=e},
b9J:function b9J(d){this.a=d},
b9K:function b9K(){},
b9F:function b9F(d){this.a=d},
b9G:function b9G(d){this.a=d},
b9M:function b9M(d){this.a=d},
b9N:function b9N(d){this.a=d},
b9L:function b9L(d){this.a=d},
b9V:function b9V(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b9I:function b9I(d,e,f){this.a=d
this.b=e
this.c=f},
b9P:function b9P(d){this.a=d},
b9Q:function b9Q(d){this.a=d},
b9R:function b9R(d,e){this.a=d
this.b=e},
b9U:function b9U(){},
b9S:function b9S(d,e,f){this.a=d
this.b=e
this.c=f},
b9T:function b9T(d,e,f){this.a=d
this.b=e
this.c=f},
akQ:function akQ(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
blS:function blS(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
blQ:function blQ(){},
blR:function blR(d,e,f){this.a=d
this.b=e
this.c=f},
Cp:function Cp(d,e,f){this.c=d
this.d=e
this.a=f},
ahO:function ahO(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
beh:function beh(d){this.a=d},
beg:function beg(d){this.a=d},
bef:function bef(){},
bed:function bed(d,e){this.a=d
this.b=e},
bee:function bee(d,e){this.a=d
this.b=e},
VU:function VU(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
ahN:function ahN(d,e,f){this.c=d
this.d=e
this.a=f},
ao4:function ao4(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
bo0:function bo0(d){this.a=d},
bo_:function bo_(d){this.a=d},
bnZ:function bnZ(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aeO:function aeO(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
b4L:function b4L(d,e){this.a=d
this.b=e},
b4M:function b4M(d,e){this.a=d
this.b=e},
V5:function V5(d,e,f){this.c=d
this.d=e
this.a=f},
I8:function I8(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
b4N:function b4N(d){this.a=d},
Uv:function Uv(d,e,f){this.c=d
this.d=e
this.a=f},
arI:function arI(d,e){this.c=d
this.a=e},
arK:function arK(d,e){this.c=d
this.a=e},
arJ:function arJ(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
bwc:function bwc(d){this.a=d},
bwb:function bwb(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aeZ:function aeZ(d,e,f){this.c=d
this.d=e
this.a=f},
b5o:function b5o(d){this.a=d},
D2:function D2(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
a03:function a03(d,e){this.c=d
this.a=e},
a04:function a04(d,e,f){var _=this
_.d=d
_.e=$
_.f=!1
_.r=0
_.cA$=e
_.aP$=f
_.c=_.a=null},
a16:function a16(){},
a1R:function a1R(){},
F2:function F2(d,e){this.c=d
this.a=e},
aEZ:function aEZ(){},
bHu(d,e,f,g){var x=new A.aGe(B.a([],y.cs))
x.axK(d,e,f,g)
return x},
bOY(d,e){var x,w,v
$.o()
x=new B.hp()
e.$1(B.ju(x,null))
w=x.hq()
v=w.pQ(Math.max(1,C.b.bZ(d.a)),Math.max(1,C.b.bZ(d.b)))
w.i()
return v},
aGe:function aGe(d){this.a=d
this.c=this.b=$},
aGg:function aGg(d,e,f){this.a=d
this.b=e
this.c=f},
aGf:function aGf(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aGh:function aGh(d,e){this.a=d
this.b=e},
c4O(d,e){var x=new A.aJh(e),w=x.$1(d),v=B.wL(d),u=v instanceof B.Q?w.er(x.$1(v)):w
return u.c-u.a>0&&u.d-u.b>0?u:null},
OV:function OV(d,e,f,g){var _=this
_.w=d
_.x=e
_.z=_.y=!1
_.a=f
_.L$=0
_.T$=g
_.a8$=_.ab$=0},
aJg:function aJg(d){this.a=d},
aJh:function aJh(d){this.a=d},
n5:function n5(d,e,f){this.e=d
this.c=e
this.a=f},
X7:function X7(d,e,f,g){var _=this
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
bPv(d){return new A.a7k(d,0,!0,null,null,B.a([],y.fP),$.aj())},
a7k:function a7k(d,e,f,g,h,i,j){var _=this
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
_.a8$=_.ab$=0},
aJj:function aJj(d){this.a=d},
aJi:function aJi(d){this.a=d},
aii:function aii(d,e,f,g,h,i,j,k){var _=this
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
_.a8$=_.ab$=0},
bmC:function bmC(d){this.a=d
this.b=0},
bmD:function bmD(d,e){this.a=d
this.b=e},
ab_:function ab_(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aVL:function aVL(d){this.a=d},
arW:function arW(d,e,f){this.b=d
this.c=e
this.a=f},
apE:function apE(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=-1
_.f=g
_.a=h},
ab2:function ab2(d,e,f,g,h){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.a=h},
a_5:function a_5(d,e,f){var _=this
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
br4:function br4(d,e){this.a=d
this.b=e},
c9f(){var x,w,v=B.J(y.bq,y.U)
for(x=y.z,w=0;w<4;++w)v.v(0,D.vc[w],new B.bj(null,x))
return new A.VC(v)},
caK(d,e){var x,w,v,u,t=d.p2,s=B.cD(new B.ap(t,new A.bxK(e),B.af(t).j("ap<1>")))
t=B.a([],y.b)
for(x=d.p3,w=x.length,v=0;v<x.length;x.length===w||(0,B.p)(x),++v){u=x[v]
if(u.cx===e)t.push(u)}return s==null&&t.length===0?null:new A.bxH(e,s,t)},
ab3:function ab3(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
VB:function VB(d,e){this.c=d
this.a=e},
VC:function VC(d){var _=this
_.d=$
_.e=d
_.r=_.f=$
_.w=!1
_.c=_.a=null},
b71:function b71(d){this.a=d},
bxH:function bxH(d,e,f){this.a=d
this.b=e
this.c=f},
bxK:function bxK(d){this.a=d},
asm:function asm(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bxJ:function bxJ(d,e){this.a=d
this.b=e},
ask:function ask(d,e,f){this.c=d
this.d=e
this.a=f},
aq_:function aq_(d,e,f){this.c=d
this.d=e
this.a=f},
bth:function bth(d,e){this.a=d
this.b=e},
btg:function btg(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bti:function bti(d,e){this.a=d
this.b=e},
ahD:function ahD(d,e,f){this.e=d
this.c=e
this.a=f},
ahE:function ahE(d,e,f,g){var _=this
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
I3:function I3(d,e,f,g,h){var _=this
_.e=d
_.f=e
_.r=f
_.c=g
_.a=h},
adF:function adF(d,e,f,g,h,i){var _=this
_.K=d
_.ac=e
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
b1Q:function b1Q(d){this.a=d},
abC:function abC(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aYn:function aYn(){},
aYo:function aYo(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aYm:function aYm(d,e){this.a=d
this.b=e},
aoc:function aoc(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
box:function box(d,e){this.a=d
this.b=e},
bov:function bov(d){this.a=d},
a3d:function a3d(d,e,f){this.c=d
this.d=e
this.a=f},
awu:function awu(d,e,f,g,h,i,j,k,l,m){var _=this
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
af_:function af_(d,e){this.c=d
this.a=e},
xf:function xf(d,e){this.d=d
this.a=e},
app:function app(d){var _=this
_.d=d
_.r=_.f=_.e=!1
_.c=_.a=null},
brN:function brN(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
brO:function brO(d){this.a=d},
brP:function brP(d){this.a=d},
brQ:function brQ(d,e){this.a=d
this.b=e},
brS:function brS(){},
brR:function brR(d,e,f){this.a=d
this.b=e
this.c=f},
j4:function j4(d,e){this.a=d
this.b=e},
a3B:function a3B(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
axr:function axr(){},
axq:function axq(d,e){this.a=d
this.b=e},
axs:function axs(d){this.a=d},
axt:function axt(d){this.a=d},
axu:function axu(d,e){this.a=d
this.b=e},
Y5:function Y5(d,e){this.c=d
this.a=e},
D_:function D_(d,e){this.c=d
this.a=e},
VD:function VD(d,e,f){this.c=d
this.d=e
this.a=f},
ag6:function ag6(){this.d=$
this.c=this.a=null},
b74:function b74(d){this.a=d},
b72:function b72(d){this.a=d},
b73:function b73(d){this.a=d},
UO:function UO(d,e){this.c=d
this.a=e},
aei:function aei(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
b3c:function b3c(d){this.a=d},
ajH:function ajH(d,e,f){this.c=d
this.d=e
this.a=f},
bjG:function bjG(d,e,f){this.a=d
this.b=e
this.c=f},
ac7:function ac7(d){var _=this
_.a=null
_.L$=0
_.T$=d
_.a8$=_.ab$=0},
ac9:function ac9(d,e,f,g,h,i,j,k,l,m){var _=this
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
Yq:function Yq(d,e){this.c=d
this.a=e},
Ys:function Ys(d,e,f,g){var _=this
_.d=$
_.e=d
_.f=e
_.r=f
_.x=_.w=$
_.y=g
_.c=_.a=null},
bmM:function bmM(d){this.a=d},
bmK:function bmK(d){this.a=d},
bmL:function bmL(d,e){this.a=d
this.b=e},
ac8:function ac8(d,e){this.c=d
this.a=e},
ajW:function ajW(d,e){this.c=d
this.a=e},
bVG(d,e){var x,w=d.r
w.toString
x=d.y
if(x==null)x=0
return d.yj(w*e,x*e)},
aup(d,e,f,g,h){var x,w,v,u,t,s,r,q,p=null,o=B.dy(p,p,p,p,B.aZ(p,p,p,p,p,p,p,p,p,e,d),C.ai,C.a0,p,g,C.aq)
o.cY()
x=o.b.a.c.go9()
if(x>f){e=A.bVG(e,Math.max(0,f-1)/x)
o.sio(B.aZ(p,p,p,p,p,p,p,p,p,e,d))}o.jm(f)
w=o.b
v=w.c
w=w.a.c.gb1()
u=new B.B(v,w)
t=o.l3().length
if(h&&t>1){s=o.b.a.c.go9()
for(r=f;r-s>2;){q=(s+r)/2
o.jm(q)
if(o.l3().length>t)s=q
else r=q}u=new B.B(r,w)}o.i()
return new B.am6(u,e)},
fS:function fS(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
a0s:function a0s(){this.c=this.a=null},
bwQ:function bwQ(d){this.a=d},
atE:function atE(){},
cc(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v){return B.Kv(d,e,f,g,h,i,j,"Comfortaa",k,l,m,n,B.aR([C.oL,new B.cY("de814fc0e38c179e2a26f9ca1d578d6347e209436b02176713d7f94448d29ad4",109976),C.id,new B.cY("dbc6e401cec88236b5a768669a49d3dacbb8ae3efa717c031b8bbbdf38da92fa",109976),C.oM,new B.cY("6f903ca8cb6ffdcd21ac7c7673eb4d3fde5b0208ac1cfc723bc27d5a7bcd9d08",110028),C.oN,new B.cY("b26509645900650134a239738515e76809818b4492b8c8b0130af443813b168e",110116),C.oO,new B.cY("1d5e9b0471c85f9a0cb2757591b404371bff9dc3141879ff12bdaaf755313db0",110148)],y.X,y.r),o,p,q,r,s,t,u,v)},
ce(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v){return B.Kv(d,e,f,g,h,i,j,"Gloock",k,l,m,n,B.aR([C.id,new B.cY("5366303cf8d29ddead0fd6181cb2942b243079ea53e009042f7cb716ed46d916",64052)],y.X,y.r),o,p,q,r,s,t,u,v)},
cf(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v){return B.Kv(d,e,f,g,h,i,j,"JosefinSans",k,l,m,n,B.aR([C.CO,new B.cY("5fbff1db6f1d613c45ffec339d81381b0394d0c0e8b53302e59eb4143a0a05fd",57624),C.uA,new B.cY("e73af8fdac35f394aa4594a4cf7a7e22762ca7d43226acedf813c6ec2e6c159a",57796),C.oL,new B.cY("ed95acdb0e728ac8eecce072833e87d9764cf805c4a5de13bbea5992ded4f980",57820),C.id,new B.cY("4f36ad3fad5a8bd34a1c7e47c266e1f0ce23df93131c02079ac7dad9abc8e7d6",57820),C.oM,new B.cY("dbf085d3ba22a3001db858d4f06c8ca6f75a7be5c47efbbca5b237e1d0e6f15b",57860),C.oN,new B.cY("0f2e625b905d42fd6e95e622810704c82a827f423674ffec5ec9c132a12caf88",57856),C.oO,new B.cY("22b2e1768321c2385a2ce2311b935ea4dbf754492de6754ff0dcbca41640dc16",57696),C.CP,new B.cY("a5e4dc04b6e8ff4acb725bd48ea0f455a4998d6f95886b2bfafe70a5e7d66a07",61840),C.CQ,new B.cY("59621fc450f597bec66f779b65932956350a9e4c04e12d5b2a86fbc613d00c84",62116),C.CR,new B.cY("55d3bdbf386a6a04ae930854b67b5fb8b10200f53266ef68c511051848d90bbc",62076),C.CS,new B.cY("617c71c81b2b863bf7b93079496e8b99a3da62f234c7d4aba6311c44aa9f3acc",62076),C.CT,new B.cY("574743f1af3a2b81c7ec0d56dcad0f0859b0d32b77fd0c75c043a55dc4f11e7a",62228),C.CU,new B.cY("b33c79da6fbc5a673bdb1324e35868d08cc3d46ba6a13d85d148329fae65b1cc",62240),C.CV,new B.cY("e46b28542f37acb2f4b4ace85a4ee12fb4ec4956712b83d9e3148be45c6ac06b",61988)],y.X,y.r),o,p,q,r,s,t,u,v)},
cg(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v){return B.Kv(d,e,f,g,h,i,j,"LibreCaslonDisplay",k,l,m,n,B.aR([C.id,new B.cY("b6d8af94b1b021b7e66456850a9cd86b6a4879bbab0001030f984a105a9069b3",63516)],y.X,y.r),o,p,q,r,s,t,u,v)},
ci(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v){return B.Kv(d,e,f,g,h,i,j,"Marcellus",k,l,m,n,B.aR([C.id,new B.cY("36c13b60ee87cb37ef9f50b17e4b088e0f71900a0eea8463e8473fadf8911c32",42872)],y.X,y.r),o,p,q,r,s,t,u,v)},
cft(d,e,f){var x=new A.EP(d,e,C.b.q(f.a3(14)/14,1,1.3)).gmj()
return new B.j(x.a,x.b)},
cfu(d,e,f,g,h,i,j,k){return new A.Nh(d,e,g,k,f.c,C.bO,j,i,f.b,f.a,h,null)}},D
J=c[1]
B=c[0]
C=c[2]
E=c[7]
G=c[11]
F=c[10]
A=a.updateHolder(c[3],A)
D=c[9]
A.abP.prototype={
aY(d){var x=new A.anw(null,!0,null,B.aE())
x.aX()
return x}}
A.anw.prototype={
bM(){var x,w=this
w.a_N()
x=w.H$
if(x!=null)x.cn(y.d6.a(B.P.prototype.ga9.call(w)),!0)
x=w.H$
x=x==null?null:x.dy
w.dy=x==null?C.qy:x},
dA(d,e){},
a0(d,e){var x,w=this.H$
if(w==null)x=null
else{x=w.dy
x=x==null?null:x.w}if(x===!0){w.toString
d.dU(w,e)}},
va(d,e,f){var x=this.H$
return x!=null&&x.dy.r>0&&x.Z_(d,e,f)}}
A.at_.prototype={
aN(d){var x
this.e7(d)
x=this.H$
if(x!=null)x.aN(d)},
aG(){this.dX()
var x=this.H$
if(x!=null)x.aG()}}
A.at0.prototype={
q4(){var x,w=this
if(w.pr$)return
w.pr$=!0
x=w.y
if(x!=null)x.r.push(w)
w.Pk()}}
A.at1.prototype={}
A.NQ.prototype={}
A.tw.prototype={}
A.pC.prototype={
Z(){return new A.Uw()}}
A.Uw.prototype={
b22(d){var x
this.e=d
x=this.d
if((x==null?null:x.b)===d||d<=0||!isFinite(d))return
$.Ux.P(0,this)
A.bSy()},
azV(){var x,w=this,v=w.d
v=v==null?null:v.b
x=w.e
if(v===x)return
v=w.a
w.O(new A.b1S(w,A.ccT(v.c,v.d,x)))},
aO(d){var x,w=this
w.aV(d)
x=w.a
if(d.c===x.c&&d.d===x.d)return
x=w.d
if(x!=null)x.a.i()
w.d=null},
i(){$.Ux.N(0,this)
var x=this.d
if(x!=null)x.a.i()
this.ah()},
n(d){var x,w=this.a.e
A:{if(w!=null){x=this.a3S(d,w)
break A}x=B.bk(new A.b1T(this))
break A}return x},
a3S(d,e){var x,w,v,u=null,t=this.a
t.toString
x=t.d
if(e.gag(0))w=0
else{if(t.c.fx){t=A.Kl(x)
v=new B.B(t.d-t.b,t.c-t.a)}else{t=A.Kl(x)
v=new B.B(t.c-t.a,t.d-t.b)}w=Math.min(e.a*0.96/v.a,e.b*0.94/v.b)}this.b22(w*Math.min(B.L(d,C.bL,y.l).w.b,3))
return B.bm(u,u,u,new A.ae6(this.d,w,u),e)}}
A.ae6.prototype={
a0(d,e){var x,w,v,u,t,s,r=this.b
if(r==null)return
x=r.a
w=r.b
v=x.c
u=x.d
t=this.c
t=B.d6(e.i8(C.k),u*t/w,v*t/w)
$.o()
s=B.n()
s.Q=C.aX
d.ho(x,new B.i(0,0,v,u),t,s)},
aW(d){return!J.k(d.b,this.b)||d.c!==this.c}}
A.KZ.prototype={
Z(){return new A.Uy(B.t9(!0,"Ficha del animal",!1,C.fV),B.d_(!0,"T\xedtulo",!0,!0,null,null,!0))},
vB(){return this.f.$0()}}
A.Uy.prototype={
aq(){this.aM()
$.a9.ok$.push(new A.b1V(this))},
i(){this.e.i()
this.d.i()
this.ah()},
azh(d,e){if(!e.b.k(0,C.cT))return C.aE
if(e instanceof B.h0)this.a.vB()
return C.b5},
n(d){var x,w,v=this,u=null,t={}
t.a=t.b=t.c=t.d=null
x=v.a
x.toString
w=x.c
t.d=w
t.c=x.d
t.b=x.e
t.a=x.f
return B.zr(!1,B.am(u,u,u,B.bk(new A.b1U(t,v,d.al(y.w).f)),!0,u,u,u,!1,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,"Ficha del animal: "+w.c,u,u,u,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,!0,u,u,u,u,u,u,u,u,u),u,!0,u,v.d,u,v.gazg(),u)}}
A.arV.prototype={
a0(d,e){var x=e.a,w=e.b,v=d.a
v.clipRect(B.bb(new B.i(0,0,0+x,0+w)),$.df()[1],!0)
v.translate(x*0.27,w*0.38)
d.hw(x*0.8,w*0.9)
w=D.P5.bv(1)
$.o()
x=B.n()
x.sae(new B.fp(C.M,0.5,C.n,null,0,this.b,D.aq3,null).e9(D.P5))
d.ba(w,x)},
aW(d){return d.b!==this.b}}
A.aeY.prototype={
n(d){return B.bo(new A.b5n(),null,"Cerrar la ficha",44,null,!1,this.c,22,C.a5,null)}}
A.af7.prototype={
n(d){var x,w,v,u=this,t=null,s=u.f,r=s.b,q=s.a,p=0+q.a,o=0+q.b,n=r.aQ(new B.i(0,0,p,o)),m=(n.c-n.a)*0.04
n=u.c
x=u.e
w=new A.akL(n,x,s,t)
o=r.aQ(new B.i(0,0,p,o))
v=new A.aqp(n,u.d,x,o.c-o.a,u.r,t)
s=y.p
return B.b6(q)===C.E?B.O(B.a([w,v],s),C.y,t,C.e,C.i,m,C.j):B.ah(B.a([B.aN(w,46),B.aN(v,54)],s),C.r,C.e,C.i,m,t)}}
A.akL.prototype={
n(d){var x,w=null,v=this.c,u=this.d.b.h(0,v.z),t=this.e,s=t.a
t=t.b.aQ(new B.i(0,0,0+s.a,0+s.b))
x=t.d-t.b
t=B.b6(s)===C.E?x*0.3:Math.min(x*0.46,400)
s=u==null
t=B.a([new B.a7(w,t,s?w:new A.pC(v,u,w,w),w),C.bR],y.p)
if(!s)t.push(new A.afw(v,u,w))
return B.O(t,C.y,w,C.e,C.i,0,C.j)}}
A.afw.prototype={
n(d){var x,w,v,u=null,t=d.al(y.w).f.q2(13,D.t3),s=this.d,r=s.d,q=s.e,p=this.c,o=p.as,n=p.at,m=B.a([],y.s)
if(o!=null)m.push("Es de un pariente, "+o+".")
m.push(n==null?"El color no se conoce: es una propuesta.":n)
x=C.c.aC(m," ")
if(q.length===0)return B.u("Silueta: "+r+". "+x,u,u,u,u,u,t,C.ap,u,u,u)
w=B.bXd(q)
m=y.p
v=B.a([B.u("Silueta:",u,u,u,u,u,t,u,u,u,u)],m)
if(r.length!==0)v.push(A.bRx(r,",",D.t3,r,s.f,"Ver la original en PhyloPic"))
if(w!=null)v.push(A.bRx(q,",",D.t3,"Licencia "+q,w,"Ver la licencia"))
else v.push(B.u(q+",",u,u,u,u,u,t,u,u,u,u))
v.push(B.u("coloreada por nosotros.",u,u,u,u,u,t,u,u,u,u))
return E.MA(B.O(B.a([B.c8(C.nd,v,C.b9,C.V,u,C.K,0,4),B.u(x,u,u,u,u,u,t,u,u,u,u)],m),C.p,u,C.e,C.i,0,C.j),u,C.ap)}}
A.aqp.prototype={
n(d){var x,w,v=this,u=null,t=d.al(y.w).f,s=v.c,r=s.c,q=s.b,p=s.Q,o=C.b.q(v.f*0.039,30,50),n=t.a.ay,m=t.oB(16,n,C.bn),l=y.R,k=B.a([],l)
if(!C.f.cf(q,r))k.push(B.aZ(u,u,u,u,u,u,u,u,u,D.aZW,r+" \xb7 "))
k.push(B.aZ(u,u,u,u,u,u,u,u,u,D.aZ5,q))
x=v.d
k.push(B.aZ(u,u,u,u,u,u,u,u,u,u," \xb7 "+s.d+" \xb7 "+x.b))
w=y.p
x=B.a([B.fD(B.aZ(k,u,u,u,u,u,u,u,u,m,u),u,u,u,u,u,u,u,u),C.cH,B.cS(!1,u,B.am(u,u,u,new A.fS(s.e,t.zX(o,1.08).yi(o*-0.012),!0,!1,u),!1,u,u,u,!1,u,!1,u,u,!0,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u),u,u,u,v.r,!0,u,u,u,u,u,u),C.bB,new A.Xi(B.u(s.f,u,u,u,u,u,t.zS(16),u,u,u,u),u),C.eN,new A.agN(s,x,u),C.eN,new A.a3d(s,v.e,u)],w)
if(p!=null){m=B.aC(16)
k=t.zS(16)
x.push(new A.Xi(new B.b2(new B.ag(F.Ak,u,u,m,u,u,C.v),C.W,new B.S(D.ab_,new B.a7(1/0,u,B.fD(B.aZ(B.a([B.aZ(u,u,u,u,u,u,u,u,u,B.i8(u,u,n,u,u,u,u,u,u,u,u,u,u,u,C.cq,u,u,!0,u,u,u,u,u,u,u,u),"Ojo. "),B.aZ(u,u,u,u,u,u,u,u,u,u,p)],l),u,u,u,u,u,u,u,u,k,u),u,u,u,u,u,u,u,u),u),u),u),u))}n=s.fy
if(n.length!==0)x.push(B.ah(B.a([new B.bn(C.cN,new B.bd(C.M,1,1,B.u("Fuentes:",u,u,u,u,u,t.q2(13,D.h7),u,u,u,u),u),u),B.aN(new A.xg(n,D.h7,u),1)],w),C.r,C.e,C.i,6,u))
return B.O(x,C.r,u,C.e,C.i,0,C.j)}}
A.Xi.prototype={
n(d){var x=B.ao(d,C.C)
x=x==null?null:x.gaj()
return new B.bn(new B.a6(0,(x==null?C.x:x).a3(605),0,1/0),this.c,null)}}
A.agN.prototype={
n(d){var x,w,v=null,u=this.c,t=u.r,s=u.ay,r=u.x,q=u.y,p=C.f.aF(t,0,1).toUpperCase()+C.f.bX(t,1),o=A.cgQ(u,this.d),n=A.a2g(u.ax),m=s==null,l=m?p:A.f1(s.a,0)+"\u2013"+A.f1(s.b,0)+" m"
if(!m)m=C.f.bh(p+". "+r)
else m=r.length===0?"La profundidad exacta no se conoce.":r
x=q.length===0?"No consta en las fuentes consultadas.":q
switch(u.cy.a){case 0:w="Mucho: hay f\xf3siles completos o estudios que coinciden."
break
case 1:w="Bastante: parte sale de parientes o de f\xf3siles incompletos."
break
case 2:w="Poco: los expertos no se ponen de acuerdo."
break
default:w=v}w=B.a([new A.uC("Tama\xf1o",u.w,n,D.eB,v),new A.uC("D\xf3nde viv\xeda",m,l,D.eB,v),new A.uC("Qu\xe9 com\xeda",x,v,D.eB,v),new A.uC("Hasta qu\xe9 punto es seguro",w,v,D.eB,v)],y.fI)
if(o.length!==0)w.push(new A.uC("Cu\xe1ndo vivi\xf3",o,v,u.go,v))
return B.bk(new A.bad(w))}}
A.uC.prototype={
n(d){var x,w=this,v=null,u=d.al(y.w).f,t=y.p,s=B.a([B.u(w.c,v,v,v,v,v,u.oB(14,D.a6c,C.bn),v,v,v,v)],t),r=w.e
if(r!=null)s.push(new A.fS(r,u.a1y(27),!1,!1,v))
x=w.d
if(x.length!==0)s.push(B.u(x,v,v,v,v,v,u.zS(15),v,v,v,v))
return B.O(B.a([new B.k9(B.O(s,C.r,v,C.e,C.i,0,C.j),v),new A.xg(w.f,D.h7,v)],t),C.r,v,C.e,C.i,0,C.j)}}
A.L_.prototype={
Z(){return new A.Uz(B.lw(0,!0,null,null))}}
A.Uz.prototype={
aq(){var x,w,v=this
v.aM()
x=v.c
x.toString
x=B.AC(x)
if(x==null)x=null
else{w=v.c
w.toString
w=x.aoJ(w,"eras: animales por tama\xf1o")
x=w}v.f=x===!0
v.d.a_(v.gazj())},
aO(d){this.aV(d)
if(d.c===this.a.c)return
$.a9.ok$.push(new A.b2_(this))},
i(){this.d.i()
this.ah()},
azk(){var x,w=this,v=w.d.gbb().at
v.toString
x=v>16
if(x===w.e)return
w.e=x
w.a.r.$1(x)},
agA(){if(this.c!=null&&this.d.f.length!==0)this.d.eI(0)},
azm(d){var x,w=this,v=w.f
v===$&&B.b()
if(d===v)return
v=w.c
v.toString
v=B.AC(v)
if(v!=null){x=w.c
x.toString
v.aq8(x,d,"eras: animales por tama\xf1o")}w.O(new A.b1Y(w,d))
w.agA()},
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
s=d.al(y.w).f
h.e=null
r=u.gWw()
q=r.d
h.e=q
x=u.a
p=x.a
o=Math.max(0,(p-r.geh()-1600)/2)
n=u.gWw().a+o
m=u.gWw().c+o
l=w.w===D.fw?"este mar helado":"el "+w.c
x=u.b.aQ(new B.i(0,0,0+p,0+x.b))
x=B.am(i,i,i,new A.fS("Qui\xe9n viv\xeda en "+l,s.w2(C.b.q((x.c-x.a)*0.044,32,54)),!0,!1,i),!1,i,i,i,!1,i,!1,i,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i)
p=j.f
p===$&&B.b()
k=y.p
p=B.c8(C.dH,B.a([x,new A.aq0(p,j.gazl(),i)],k),C.xC,C.V,i,C.K,10,24)
h=j.f?new B.hM(new A.abC(w,v,u,t,i),i):new A.abP(new A.b1Z(h),i)
return B.am(i,i,i,B.Er(j.d,i,D.b5T,!1,B.a([new B.oY(new B.N(n,r.b,m,16),new B.hM(p,i),i),new B.oY(new B.N(n,0,m,q),h,i)],k)),!0,i,i,i,!1,i,!0,i,i,i,i,i,i,i,i,i,i,i,i,"Animales de la era",i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i)}}
A.aq0.prototype={
n(d){var x,w,v,u,t,s,r=null,q=d.al(y.w).f,p=B.L(d,C.w,y.l).w.ax?C.t:C.a9,o=B.aC(26),n=B.a([],y.p)
for(x=this.c,w=0;w<2;++w){v={}
u=D.as8[w]
v.a=v.b=null
t=u.a
v.b=t
s=u.b
v.a=s
n.push(new B.np(s,new A.btj(v,this),new A.btk(v,this,p,q),C.f9,t===x,r,r,22,44,r))}return B.am(r,r,r,new B.b2(new B.ag(C.f0,r,r,o,r,r,C.v),C.W,new B.S(C.fv,B.c8(C.K,n,C.aL,C.V,r,C.K,0,0),r),r),!0,r,r,r,!1,r,!0,r,r,r,r,r,r,r,r,r,r,r,r,"Ver por",r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)}}
A.WB.prototype={
Z(){return new A.WC()}}
A.WC.prototype={
ga4O(){var x=this.e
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
x=B.ao(d,C.C)
u=x==null?null:x.gaj()
if(u==null)u=C.x
x=d.al(y.D)
if(x==null)x=C.dt
return B.bk(new A.bcY(t,this,d.al(y.w).f,u,x.w,v))},
azi(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n=this,m={},l=n.a,k=l.c.p3,j=l.e
if(j)x=g>1.35?1:2
else x=Math.max(1,C.b.dH(d+e,186*Math.max(1,g)+e))
w=(j?11:14)+1
v=48*Math.max(1,g)
n.r=(d-e*(x-1))/x
m.a=0
u=B.aL(y.o)
l=B.a([],y.bB)
for(t=B.bc(k,0,y.T),s=J.a4(t.a),t=t.b,r=new B.b7(s,t);r.p();){q={}
p=r.c
p=p>=0?new B.j(t+p,s.gC()):B.Y(B.az())
q.a=q.b=null
q.b=p.a
q.a=p.b
l.push(new A.bcT(q,m,n,k,x,u,e,w,f,v,j).$0())}n.e=l
l=n.f=C.c.eA(n.ga4O(),0,new A.bcU())
t=j?172:196
n.w=Math.max(t,m.a)
if(j||l===0)return
o=Math.floor((n.a.f+e)/l-e)
if(o>=m.a)n.w=Math.min(n.w,o)}}
A.aeI.prototype={
n(d){var x,w,v,u=this,t={},s=d.al(y.w).f,r=u.c,q=r.cx.a,p=s.a.CW,o=p[q<2?0:1],n=p[q<1?1:2]
p=u.f
x=p?11:14
w=p?10:12
t.a=t.b=null
v=A.bWb(s,r,u.e,p)
t.b=v.a
t.a=v.b
return B.bo(new A.b4D(t,u,o,n,x,w),null,r.c+". "+(A.a2g(r.ax)+". "+r.e),44,null,!1,u.w,18,C.a5,null)}}
A.ajw.prototype={
n(d){var x=this.c&&!B.L(d,C.w,y.l).w.ax?1:0
return B.hN(new A.biq(),this.d,C.fo,C.cz,null,null,new B.aQ(null,x,y.t),y.i)}}
A.asz.prototype={
aq(){this.aM()
$.cw.cs$.a.P(0,this.gd9())},
i(){$.cw.cs$.a.N(0,this.gd9())
this.ah()}}
A.a3F.prototype={
Ax(d){return this.aRw(d)},
aRw(a8){var x=0,w=B.G(y.H),v=this,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7
var $async$Ax=B.H(function(a9,b0){if(a9===1)return B.D(b0,w)
for(;;)switch(x){case 0:a6=a8.al(y.w).f
a7=B.iR(a8,!1).d
a7===$&&B.b()
a7=a7.gai().c.gad()
a7.toString
u=y.E
u.a(a7)
t=a8.gad()
t.toString
u.a(t)
u=B.c6(t.b9(a7),C.k)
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
k=B.Eg(l.ch.u(0.96),C.F)
h=B.aC(18)
g=B.a([],y.gx)
for(f=B.a([""],y.s),C.c.E(f,q),q=f.length,e=y.fR,d=a6.b,l=l.ay,a0=0;a0<f.length;f.length===q||(0,B.p)(f),++a0){a1=f[a0]
a2=a1.length===0
a3=a2?"Busca tu ciudad":a1
if(a1===u)a2=l
else a2=a2?D.h7:C.m
a4=new B.T(!0,a2,null,null,null,null,14,C.bn,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,C.dx,null,null)
g.push(new B.AQ(a1,44,D.ab7,new B.bL(a3,null,d?B.auy().$1$textStyle(a4):a4,null,null,null,null,null,null,null,null,null,null),null,e))}x=2
return B.t(B.bY_(C.c2,k,new B.a6(t,320,0,j),a8,12,r,g,C.or,null,new B.qG(s,i,a7.a-s-1,0),null,null,null,"\xbfD\xf3nde estaba tu ciudad?",C.X,new B.eW(h,D.TU),C.ac,!1,y.N),$async$Ax)
case 2:a5=b0
if(a5!=null&&a8.e!=null){a7=a5.length===0?null:a5
v.f.$1(a7)}return B.E(null,w)}})
return B.F($async$Ax,w)},
n(d){var x=this,w=null,v=d.al(y.w).f.a1a(14,C.bn),u=x.c,t=u==null,s=t?"Busca tu ciudad":"\xbfD\xf3nde estaba tu ciudad? "+u
if(x.r)return new A.RF(s,D.ace,!t,!1,new A.axv(x,d),w)
return B.bo(new A.axw(u,v),w,s,44,w,!1,new A.axx(x,d),22,C.a5,w)}}
A.aeK.prototype={
a0(d,e){var x=new B.ac($.o().r,C.o,null,null,B.a([],y.v)),w=e.a
x.t(new B.a8(w,0))
x.t(new B.a8(w/2,e.b))
x.t(new B.bG())
w=B.n()
w.r=C.l.gl()
return d.az(x,w)},
aW(d){return!1}}
A.a5s.prototype={
V(){return"EraKind."+this.b}}
A.q2.prototype={
V(){return"EraLetters."+this.b}}
A.zZ.prototype={
V(){return"LabelKind."+this.b}}
A.tg.prototype={
V(){return"Habitat."+this.b}}
A.yX.prototype={
V(){return"Certainty."+this.b}}
A.AF.prototype={
V(){return"Pattern."+this.b}}
A.oZ.prototype={}
A.hJ.prototype={}
A.Ny.prototype={}
A.aPW.prototype={}
A.u5.prototype={}
A.a5t.prototype={}
A.ze.prototype={}
A.fW.prototype={
gI(d){return this.ax}}
A.eS.prototype={
gnj(){var x=this.cx
return x==null?C.c.ga6(this.CW):x},
gyQ(){if(this.a!=="hoy"){var x=this.as
x=x!==540&&x!==690}else x=!1
return x}}
A.a8C.prototype={
gfH(){var x,w=this,v=w.x
if(v===$){x=new A.bmC(w.w).bec().ar(w.c)
x.syM(w.r?C.pJ:C.o)
w.x!==$&&B.ai()
w.x=x
v=x}return v}}
A.E1.prototype={}
A.a5o.prototype={
gajz(){var x=B.a([],y.s),w=this.c.h(0,"hoy")
w=w==null?null:new B.bh(w,B.K(w).j("bh<1>"))
if(w!=null)C.c.E(x,w)
return x},
aiD(d){var x=this.a,w=C.c.d3(x,d)
return w<1?null:x[w-1]},
ajA(d,e){var x=e.a
x=x==="hoy"||x==="ultima-glaciacion"?"hoy":""+e.as
x=this.c.h(0,x)
return x==null?null:x.h(0,d)}}
A.a5n.prototype={
ap8(d,e){var x,w,v,u,t,s,r=this,q=r.c
if(q!=null)q.ap()
r.b.P(0,e.as)
q=d.a
x=C.c.d3(q,e)
w=B.a([],y.Z)
for(v=[x-1,x+1],u=0;u<2;++u){t=v[u]
if(t>=0&&t<q.length)w.push(q[t].as)}q=y.dD
s=B.a3(new B.ap(w,new A.aD3(r),q),q.j("U.E"))
if(s.length===0)return
r.c=B.bA(D.a9G,new A.aD4(r,s))},
a75(d){var x,w,v,u
this.b.P(0,d)
for(x=["r","c","t"],w=""+d,v=this.a,u=0;u<3;++u)v.ec("assets/eras/"+x[u]+C.f.ej(w,3,"0")+".webp").St()},
i(){var x=this.c
return x==null?null:x.ap()}}
A.vH.prototype={
Z(){return new A.agF()}}
A.agF.prototype={
n(d){var x=null,w=this.a
w.toString
return B.Fe(w.c,C.M,Math.max(1,C.b.bZ(w.d*B.L(d,C.bL,y.l).w.b/120))*120,x,new A.b8F(),!0,C.aX,C.l7,new A.b8G(this),!0,x,x,x)}}
A.N7.prototype={
Z(){return new A.agE(B.J(y.N,y.b8))}}
A.agE.prototype={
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
r.r=u.gWK()
t=u.a
r.f=B.b6(t)===C.E||B.b6(t)===C.z
r.e=u.gd4()
s=d.al(y.w).f.a
this.d.v(0,s.a,new B.CF(v,w))
return new A.zv(s,x.e,new A.b8t(r,this),null)}}
A.ahw.prototype={
n(d){var x,w,v=this,u=null,t=d.al(y.w).f,s=v.r,r=400*s,q=B.L(d,C.w,y.l).w.ax,p=v.e,o=p?C.r:C.dr,n=p?D.C8:D.C4,m=v.f,l=y.p,k=B.O(B.a([new A.vG(n,52,!1,m,u),new B.b2(new B.ag(D.Ba,u,u,B.aC(16),u,u,C.v),C.W,new B.S(D.aaK,new A.fS(v.c.c,t.oC(C.b.q(15*s,15,18),C.l,1.25,C.bn),!1,!1,u),u),u)],l),o,u,C.e,C.A,10,C.j)
o=p?C.U:C.ak
n=m?1.05:1
x=q?C.t:C.cz
m=m?1:0.62
w=q?C.t:C.co
n=B.e1(0,B.Q1(o,B.ve(C.M,B.hN(new A.bcB(v,r/2+36*s,r),u,C.I,w,u,u,new B.aQ(u,m,y.t),y.i),C.fo,x,n),r,r,u),u,0,0,0)
o=p?C.U:C.ak
m=p?20*s:0
s=p?0:20*s
return B.aA(C.G,B.a([n,new A.Uu(v.d,r*0.4,new B.bd(o,u,u,new B.S(new B.N(m,0,s,0),B.f6(B.bk(new A.bcC(k)),1.3),u),u),u)],l),C.u,C.aj,u)}}
A.Uu.prototype={
n(d){return new B.d1(new A.b1R(this),this.e,this.c.gWF(),null)}}
A.xg.prototype={
n(d){var x,w,v,u,t,s,r,q,p=this.c
if(J.lT(p))return C.a4
x=A.ceE(p)
p=B.a([],y.p)
for(w=B.bc(x,0,y.dd),v=J.a4(w.a),w=w.b,u=new B.b7(v,w),t=this.d;u.p();){s=u.c
s=s>=0?new B.j(w+s,v.gC()):B.Y(B.az())
r=s.b
q=r.b
s=s.a<x.length-1?",":""
p.push(new A.SI(r.c,r.a,q.c,s,t,B.xv(q.e),null))}return new B.S(D.aav,B.c8(C.K,p,C.aL,C.V,null,C.K,0,4),null)}}
A.SI.prototype={
n(d){var x=this
return B.bo(new A.aYH(x,d.al(y.w).f),null,x.d,30,null,!1,new A.aYI(x),8,C.a5,x.e)}}
A.mh.prototype={
n(d){var x=null,w=d.al(y.w).f,v=this.c,u=v.b,t=v.c,s=v.d,r=t==null||t===0?"":", hace "+A.KI(t),q=s.length===0?11:6,p=w.q2(16,D.zA),o=B.a([],y.R)
if(u!=null)o.push(B.aZ(x,x,x,x,x,x,x,x,x,w.oB(16,D.zA,C.cq),u+r+". "))
o.push(B.aZ(x,x,x,x,x,x,x,x,x,x,v.a))
return new B.S(new B.N(0,0,0,q),B.O(B.a([B.fD(B.aZ(o,x,x,x,x,x,x,x,x,p,x),x,x,x,x,x,x,x,x),new A.xg(s,D.h7,x)],y.p),C.r,x,C.e,C.A,0,C.j),x)}}
A.vF.prototype={
n(d){var x,w,v=this,u=null,t=d.al(y.w).f,s=v.f,r=s===!0
if(r)x=C.m
else x=v.e?t.a.ay:u
w=x==null?C.m:C.dL
s=s==null?C.a5:C.j1
return B.bo(new A.aDa(v,x,w,t),u,v.c,44,u,r,v.r,22,s,u)}}
A.vG.prototype={
n(d){var x=this,w=null,v=x.d,u=x.e,t=u?C.m:D.Ba,s=x.f,r=B.cz(s?C.l:C.jq,1)
if(u)u=C.dL
else u=s?C.H:C.l
return B.hB(new B.b2(new B.ag(t,w,r,w,w,w,C.aS),C.W,B.cm(new A.q1(x.c,u,v*0.45,w),w,w),w),v)}}
A.mY.prototype={
V(){return"EraIcon."+this.b}}
A.q1.prototype={
n(d){var x,w=this,v=w.c.c
A:{if(v!=null){x=new B.dQ(v,w.d,w.e,1.5,0,null)
break A}x=B.hB(D.WU,w.e)
break A}return x}}
A.a5q.prototype={
n(d){var x=this.c?1:0,w=B.L(d,C.w,y.l).w.ax?C.t:C.b4
return B.hN(new A.aDe(this),this.e,C.fo,w,null,null,new B.aQ(0,x,y.t),y.i)}}
A.J2.prototype={
n(d){var x=B.aC(this.c)
return B.ks(x,B.li(this.d,x,!0))}}
A.KX.prototype={
n(d){var x=this,w=null,v="Todas las eras",u=x.e,t={}
t.a=null
if(u!=null){t.a=u
return B.bo(new A.avv(t),w,v,44,x.d,!1,x.c,24,C.a5,w)}return B.f6(new A.J2(23,B.bo(new A.avw(),w,v,46,x.d,!1,x.c,23,C.a5,w),w),1.3)}}
A.RF.prototype={
n(d){var x=this,w=x.f?C.j1:C.a5
return B.bo(new A.aUD(x),null,x.c,44,null,x.e,x.r,22,w,null)}}
A.a5p.prototype={
n(d){var x=this,w=null,v=x.c,u=v.a
if(B.b6(u)===C.E||B.b6(u)===C.z)v=x.aEA(d)
else{v=v.l4(x.d)
v=B.fo(new A.J2(28,new B.S(D.abS,B.ah(x.agq(5,23,13,21),C.y,C.e,C.i,0,w),w),w),w,v)}return B.f6(B.aA(C.G,B.a([v],y.p),C.q,C.Z,w),1.3)},
aEA(d){var x=null,w=this.d===D.cp?0:1,v=B.L(d,C.w,y.l).w.ax?C.t:C.jB
return B.hN(new A.aDb(this),x,C.bY,v,x,x,new B.aQ(x,w,y.t),y.i)},
agq(d,e,f,g){var x,w,v,u,t,s=B.a([],y.p)
for(x=D.aA1.geS(),x=x.gaa(x),w=this.d;x.p();){v={}
u=x.gC()
v.a=null
t=v.a=u.a
s.push(new B.dO(1,C.aY,new A.aqQ(t.c,u.b,t===w,g,d,0,e,f,new A.aDd(v,this),null),null))}return s}}
A.aqQ.prototype={
n(d){var x=this
return B.bo(new A.buT(x),null,x.c,44,null,x.e,x.z,x.f,C.eh,null)}}
A.Cv.prototype={
n(d){var x,w=this,v=null,u=w.d,t=D.a4s.u(0.72*u),s=w.c,r=B.aC(s)
u=B.cz(C.lu.u(0.2*u),1)
x=B.L(d,C.w,y.l).w.ax?C.t:C.du
return new B.b2(new B.ag(t,v,u,r,v,v,C.v),C.W,B.cV(w.f,C.u,v,v,C.I,new B.ag(C.m.u(w.e),v,v,B.aC(s),v,v,C.v),x,v,v,v,v,v,v),v)}}
A.aaU.prototype={
n(d){var x,w,v,u=null,t=this.c,s=t.ghF()
t=t.a
t=B.b6(t)===C.E||B.b6(t)===C.z?12:22
x=this.e?1:0
w=B.L(d,C.w,y.l).w.ax?C.t:C.a9
v=this.d
return B.aY(u,B.bE(B.fI(new B.b2(new B.ag(u,u,u,u,u,new B.co(C.a6,C.ab,C.n,B.a([v.u(0.92),v.u(0)],y.W),D.awD,u),C.v),C.W,u,u),C.I,w,u,x),!0,u),s.d+t,u,0,0,0,u)}}
A.En.prototype={
n(d){var x,w,v=null,u=this.c,t=u.a,s=B.b6(t)===C.E,r=u.gEd(),q=s?t.b-r.b+104:200
t=t.b
x=Math.min(q,t)
w=B.a([C.F.u(0)],y.W)
if(s)w.push(C.F.u(0.88))
w.push(C.F.u(s?1:0.72))
return B.bE(new B.bd(C.ab,v,v,new B.a7(1/0,x,new B.b2(new B.ag(v,v,v,v,v,new B.co(C.a6,C.ab,C.n,w,s?B.a([0,168/q,(q-t+r.d)/q],y.n):v,v),C.v),C.W,v,v),v),v),!0,v)}}
A.t4.prototype={
gML(){var x=this.b.a
return x},
gWF(){var x,w=this,v=w.d
if(v===$){x=B.a([w.b,w.c],y.A)
w.d!==$&&B.ai()
v=w.d=new B.cQ(x)}return v},
b6q(d){var x,w,v,u,t,s,r,q,p=this.gML()
if(p==null){x=this.c.x
x===$&&B.b()
return new B.pj(0,x)}w=p.a
v=p.d
u=p.e
t=p.f
if(t>0){s=0.34+d*0.075
r=A.pv(t,s,s+0.4)
x=A.KE(r)
return new B.pj(1-C.au.ar(r),x)}if(u>0||w.a==="hoy")return new B.pj(1,0)
s=d*0.05
q=A.pv(v,s,s+0.55)
return new B.pj(q*q*0.6,1-A.KE(q))}}
A.zv.prototype={
Z(){return new A.Wn(null,null)},
i7(d,e){return this.e.$2(d,e)}}
A.Wn.prototype={
gR6(){var x,w=this,v=w.d
if(v===$){x=B.cC(C.ri,null,C.a9,null,1,w)
w.d!==$&&B.ai()
w.d=x
v=x}return v},
gIl(){var x=this.e
x===$&&B.b()
return new A.t4(x,this.a.d,this.gR6())},
gBp(){var x,w,v,u,t,s=this.a.d.a
A:{if(s==null){x=null
break A}w=s.a
v=s.b
u=s.e
t=s.f
x=u>0||t>0||w.a==="hoy"?v:w
break A}return x},
aq(){var x,w=this
w.aM()
x=w.gBp()
w.e=x==null?w.a.c:x
w.f=w.gBp()!=null
w.r=w.gIl()
w.a.d.a_(w.gR5())},
aO(d){var x,w,v=this
v.aV(d)
x=d.d
if(v.a.d!==x){w=v.gR5()
x.U(w)
v.a.d.a_(w)
v.r=v.gIl()}if(v.gBp()==null){x=v.a.c
w=v.e
w===$&&B.b()
w=x.a===w.a
x=w}else x=!0
if(x)return
v.a.toString
x=v.c
x.toString
x=B.L(x,C.w,y.l).w
if(x.ax)return v.aay()
$.cb.th(new A.bb3(v))},
aay(){var x=this
x.e=x.a.c
x.r=x.gIl()
x.gR6().ma(0)},
aEB(){var x,w=this,v=w.gBp(),u=v==null
if(u){x=w.e
x===$&&B.b()
x=x.a!==w.a.c.a}else x=!1
if(x)return w.O(w.gaax())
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
w.O(new A.bb2(w,v))},
i(){var x=this
x.a.d.U(x.gR5())
x.gR6().i()
x.awz()},
n(d){var x,w=this.a
w.toString
x=this.r
x===$&&B.b()
return w.i7(d,x)}}
A.w2.prototype={
n(d){return new B.d1(new A.aI2(this),this.e,this.c.gWF(),null)}}
A.a1a.prototype={
i(){var x=this,w=x.aP$
if(w!=null)w.U(x.gdf())
x.aP$=null
x.ah()},
bt(){this.bV()
this.bR()
this.dg()}}
A.N9.prototype={
DW(){var x=this.b,w=null
if(x==null)x=w
else{x=x.gdz().ax
if(x==null)x=w
else{x.f=4
x=4}}return x},
Hj(){var x,w,v=this,u=null
if($.cb.p3$!==C.hv){x=v.b
if(x==null)x=u
else{x=x.gdz().ax
x=x==null?u:x.gt4()}v.y.sl(x)}else{x=v.y.a
w=v.b
if(w==null)w=u
else{w=w.gdz().ax
w=w==null?u:w.gt4()}if(!J.k(x,w)){x=$.cb
x.ok$.push(new A.aDf(v))
x.yy()}}},
jp(d){var x=this,w=x.b
if((w==null?null:w.gdz().ax)!=null)return x.a9w(d)
x.xG()
x.a=d
x.S()
w=x.b
if(w!=null){w.ax=!0
w.j1()}},
eH(d,e){var x=this,w=C.b.q(e,1,3.4),v=new B.dT(C.b.q(d.a,-85,85),C.b.F(d.b+180,360)-180,C.b.q(w,1,24))
w=x.b
if((w==null?null:w.gdz().ax)!=null)return x.a9w(v)
w=x.b
w=w==null?null:w.gwy()
if(w!==!0)return x.jp(v)
x.xG()
x.c=new B.alF(x.a,v)
x.d=0
x.w=-3
w=x.b
if(w!=null){w.ax=!0
w.j1()}},
yN(d){return this.eH(d,1)},
a9w(d){var x=this.b.gdz().ax
if(x.y!=null)this.as=d
else x.c=d},
aqc(d){var x=this,w=x.b
return(w==null?null:w.gdz().ax)==null?x.jp(x.a.Of(x.K4(d))):null},
xG(){var x=this
x.c=null
x.e=C.k
x.w=x.f=0},
K4(d){var x=this.a.c
return C.b.q(x*d,1,Math.max(3.4,x))/this.a.c},
i(){var x,w=this
w.Q=!0
x=w.y
x.T$=$.aj()
x.L$=0
w.z.i()
w.bx()},
aEU(d,e,f,g,h){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=k.c
if(y.au.b(j)){x=j.a
w=j.b
v=Math.min((k.d+=d)/1.5,1)
u=v*v*(3-2*v)
if(v===1)k.c=null
t=x.a
s=x.b
r=C.b.F(w.b-s+180,360)
q=x.c
k.a=new B.dT(C.b.q(t+(w.a-t)*u,-85,85),C.b.F(s+(r-180)*u+180,360)-180,C.b.q(q+(w.c-q)*u,1,24))
k.S()}else if(!k.e.k(0,C.k)){p=Math.exp(-3.7*d)
k.a=k.a.Dk(k.e.a4(0,(1-p)/3.7),g)
k.S()
t=k.e.a4(0,p)
k.e=t
if(t.gbK()<5)k.e=C.k}t=k.f
if(t!==0){o=t*Math.exp(-11*d)
n=k.f
m=Math.abs(o)<0.002?n:n-o
k.f=n-m
t=Math.exp(m)
s=k.r
k.a=k.a.Og(k.K4(t),s,e,g)
k.S()}if(k.x)return
t=k.w+=d
if(!h||k.c!=null||t<=2.5)return
l=k.a
t=Math.min(d,0.1)
k.a=new B.dT(C.b.q(l.a,-85,85),C.b.F(l.b-t*2.2*24/f+180,360)-180,C.b.q(l.c,1,24))
k.S()}}
A.N8.prototype={
Z(){var x=null,w=B.a([],y.eu),v=$.aj()
return new A.VW(new A.Na(w,new B.b_(D.vm,v,y.cj),C.x,v),B.d_(!0,"EraGlobe",!0,!0,x,x,!1),C.Q,B.aL(y.q),x,x)}}
A.VW.prototype={
gdz(){var x,w,v,u=this,t=u.d
if(t===$){x=u.a.c.a
w=u.gAN()
v=$.aj()
u.d!==$&&B.ai()
t=u.d=new A.Nc(x,w,D.ks,v)}return t},
gwN(){var x,w=this.e
if(w===$){x=y.q
w=this.e=new A.aD5(this.a.d,B.J(x,y.J),B.J(x,y.gl))}return w},
gwP(){var x=this.as
return x===$?this.as=this.a.w:x},
gAN(){var x,w=this.gwP()
A:{if(w!=null){x=w.a
x=new B.tf(x,x.k(0,C.at)?0.42:0.47)
break A}x=new B.tf(this.a.r,0.455)
break A}return x},
gwy(){return this.a.Q&&!this.ay&&!this.ch},
aq(){var x,w,v,u=this
u.awo()
x=u.jg(u.gaEW())
u.w!==$&&B.aW()
u.w=x
x=u.a
x.c.b=u
x.z.a_(u.gR9())
u.r.a_(u.gadu())
x=u.gdz()
x.a_(u.gaED())
w=u.a
x.y=w.x
x.f=w.as?1:0
v=u.gwP()
if(v!=null){x.r=v.b
x.x=x.w=0}u.f.j_(u.a.y)
u.wO()},
wO(){var x=0,w=B.G(y.H),v,u=this,t,s,r,q,p,o,n
var $async$wO=B.H(function(d,e){if(d===1)return B.D(e,w)
for(;;)switch(x){case 0:u.ch=!1
t=u.a.f
s=u.acd(t,u.gaFQ())
r=u.gwN().Dw(t)
if(u.a.c.z.a==null)u.Jk()
x=3
return B.t(A.VX(u.a.d,"eras"),$async$wO)
case 3:q=e
x=4
return B.t(r,$async$wO)
case 4:p=e
if(u.c==null){x=1
break}o=u.gdz()
if(o.c!=null&&o.as!=null){v=p!=null&&u.a.f.a===t.a?u.qs():u.Co()
x=1
break}if(q==null||p==null){u.Co()
v=s===u.cx?u.a7t():null
x=1
break}n=u.cy
if(n!=null)n.ap()
u.ch=!1
o.c=B.vq(q.a,q.b,q)
o.j_(p)
o.S()
u.ax=!0
u.j1()
u.aEC()
if(u.a.f.a!==t.a)u.qs()
case 1:return B.E(v,w)}})
return B.F($async$wO,w)},
Jk(){var x=0,w=B.G(y.H),v,u=this,t,s
var $async$Jk=B.H(function(d,e){if(d===1)return B.D(e,w)
for(;;)switch(x){case 0:x=3
return B.t(A.VX(u.a.d,"eras_sky"),$async$Jk)
case 3:s=e
if(u.c==null){x=1
break}t=u.a.c.z
if(t.a==null)t.a=s==null?null:B.vq(s.a,s.b,s)
u.VA()
case 1:return B.E(v,w)}})
return B.F($async$Jk,w)},
acd(d,e){var x=this,w=x.cy
if(w!=null)w.ap()
x.cy=B.bA(C.jy,new A.b8B(x,d,e))
return++x.cx},
a7t(){var x=this,w=x.cy
if(w!=null)w.ap()
x.ch=!0
x.j1()
x.a.ax.$0()},
abs(){var x=this,w=x.cy
if(w!=null)w.ap()
w=x.gdz()
w.ay=null
w=w.ax
if(w!=null)w.e=!0
x.ax=!0
x.j1()
x.CW=!0
w=x.a
w.ay.$1(w.f)},
a76(d){var x=$.a9
x.ok$.push(new A.b8w(this,d))
x.yy()
return x},
aEC(){return this.a76(3)},
qs(){var x=0,w=B.G(y.H),v,u=this,t,s,r,q,p,o,n
var $async$qs=B.H(function(d,e){if(d===1)return B.D(e,w)
for(;;)switch(x){case 0:n=u.gdz()
if(!(n.c!=null&&n.as!=null)){v=u.wO()
x=1
break}t=u.a.f
s=u.acd(t,u.gaP3())
u.a68()
x=3
return B.t(u.gwN().Dw(t),$async$qs)
case 3:r=e
if(u.c==null){x=1
break}q=t.a
if(u.a.f.a!==q){v=u.Co()
x=1
break}if(r==null){v=s===u.cx?u.abs():null
x=1
break}p=u.cy
if(p!=null)p.ap()
if(u.gwy()){u.a68()
o=n.ax
if(o!=null)q=o.b.a===q
else q=!1
if(q){n.ay=r
o.d=!0}}else if(n.as!==r){n.a1V(r,u.a.Q)
u.a77()}u.Co()
if(!u.a.Q)n.S()
u.ax=!0
u.j1()
if(!u.CW){x=1
break}u.CW=!1
u.a.ay.$1(null)
case 1:return B.E(v,w)}})
return B.F($async$qs,w)},
a68(){var x,w,v,u,t=this,s=t.a.f,r=t.gdz(),q=r.ax
if(t.gwy())x=!(r.c!=null&&r.as!=null)
else x=!0
if(x)return
x=q==null
if(!x&&q.y==null){x=s.a
if(q.b.a!==x||q.e){r.ay=null
q.b=s
q.d=!1
q.e=x===q.a.a
r=s.dx
q.c=new B.dT(C.b.q(r.a,-85,85),C.b.F(r.b+180,360)-180,C.h.q(1,1,24))}}else if(x&&r.as.a.a!==s.a){w=t.a.c
x=r.as.a
v=w.a
u=w.as
if(u==null){u=w.c
u=u==null?null:u.b}if(u==null){u=s.dx
u=new B.dT(C.b.q(u.a,-85,85),C.b.F(u.b+180,360)-180,C.h.q(1,1,24))}r.m9()
r.ax=new A.b0i(x,s,u,v,D.aR9)
w.as=null
w.xG()
t.a77()}t.ax=!0
t.j1()},
a77(){var x=this
if(x.gwP()==null)return
x.as=null
x.z=x.gdz().b
x.Q=0
x.at=2.2
if(!x.gwy())x.R7()},
Co(){var x=this.gwN(),w=this.gdz(),v=B.aL(y.J),u=w.Q
if(u!=null)v.P(0,u)
u=w.as
if(u!=null)v.P(0,u)
w=w.ay
if(w!=null)v.P(0,w)
return x.bfX(0,v,this.a.f)},
bf(){var x,w=this
w.bP()
x=w.c
x.toString
x=B.L(x,C.w,y.l).w.ax
w.ay=x
if(x)w.R7()
w.ax=!0
w.j1()},
aO(d){var x,w,v=this
v.aV(d)
x=v.a
w=d.c
if(x.c!==w){v.a78(w)
x=v.a
x.c.b=v}w=d.z
if(x.z!==w){x=v.gR9()
w.U(x)
v.a.z.a_(x)}x=v.a.y
if(x!==d.y)v.f.j_(x)
if(v.a.f.a!==d.f.a)v.qs()
if(v.a.as&&!d.as)v.f.bgd()
x=v.gdz()
w=v.a
x.y=w.x
if(!w.r.k(0,d.r)){v.z=x.b
v.Q=0
if(x.w===1)v.at=0.9}if(v.ay||!w.Q)v.R7()
v.ax=!0
v.j1()},
i(){var x=this,w=x.cy
if(w!=null)w.ap()
x.a78(x.a.c)
x.a.z.U(x.gR9())
w=x.w
w===$&&B.b()
w.i()
w=x.r
w.U(x.gadu())
w.i()
x.f.i()
x.gdz().i()
x.gwN().i()
x.awn()},
cW(){this.f.cW()
this.ax=!0
this.j1()},
a78(d){if(d.b!==this)return
d.b=null
d.x=!1
d.xG()
d.Hj()},
R7(){var x,w,v,u=this,t=u.a,s=t.as?1:0,r=t.Q?u.gdz().ax!=null:u.gdz().ghL(),q=u.gwP()==null&&u.gdz().w<1
if(u.Q===1&&!q&&u.gdz().f===s&&!r)return
u.Q=1
t=u.gdz()
t.b=u.gAN()
t.f=s
if(q)t.w=1
if(r){x=u.a.c
w=t.ax
v=w!=null
if(v){x.a=w.c
x.S()}t.m9()
t.a=x.a
if(v)u.aaF()
x.Hj()}u.VA()
t.S()},
agu(d){var x,w,v,u,t,s,r=this,q=r.a.c.z,p=r.gdz(),o=p.ax
if(r.y.gag(0))return
x=q.w
if(x<1)q.w=Math.min(x+d/1.25,1)
x=o==null
w=!x
if(w){v=o.gky()
v=v>(o.gb5()===D.aa?0.12:0.4)&&!r.fy}else v=!1
if(v){v=r.fy=!0
u=q.w=0
q.y=o.gb5()!==D.aa?o.b.w===D.fw:v
v=B.a([],y.n)
for(t=o.b.ax,s=t.length;u<t.length;t.length===s||(0,B.p)(t),++u)v.push(0.35+0.65*t[u])
q.x=v}if(!w||o.y==null)r.fy=!1
q.b=p.a
w=p.b
v=r.y
q.c=new B.xX(w.a.aQ(new B.i(0,0,0+v.a,0+v.b)).gak(),p.pJ(v))
q.d=p.c!=null&&p.as!=null&&p.f===0?0.97:0
q.e=p.ga2e()
q.f=p.d
p=x?null:o.Q
q.r=-(p==null?0:p)*3.141592653589793/180
q.S()},
VA(){return this.agu(0)},
j1(){var x,w,v,u,t=this
if(t.a.Q)if(!t.ch){x=!0
if(!t.ax){w=!0
if(!(t.Q<1)){v=t.gdz()
u=v.f
if(u===(t.a.as?1:0))if(!(v.c!=null&&v.as!=null&&v.ghL()))if(!(t.gwP()==null&&v.w<1)){v=t.a
if(!(v.c.z.w<1))if(!(!v.as&&t.f.ghL())){w=t.a.c
w=w.c!=null||!w.e.k(0,C.k)||w.f!==0}}}if(!w){w=t.gdz()
w=w.c!=null&&w.as!=null&&!t.ay}else w=x}else w=x
x=w}else x=!1
else x=!1
w=t.w
w===$&&B.b()
if(x===(w.a!=null))return
if(x){t.x=null
w.fO()}else w.bO()},
aEY(){this.ax=!0
this.j1()},
aEX(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=m.x
if(l==null)l=d
x=(d.a-l.a)/1e6
m.x=d
m.ax=!1
l=m.Q
if(l<1){m.Q=Math.min(l+x/m.at,1)
l=m.gdz()
w=m.z
if(w===$)w=m.z=m.gAN()
l.b=B.bOV(w,m.gAN(),C.bY.ar(m.Q))}v=m.a.as?1:0
l=m.gdz()
u=l.f
l.f=u+C.b.q(v-u,-x/0.4,x/0.4)
if(m.gwP()==null&&l.w<1)l.w=Math.min(l.w+x/2.2,1)
t=m.a.c
if(l.ax==null&&!m.y.gag(0)){u=l.b
s=m.y
u=u.a.aQ(new B.i(0,0,0+s.a,0+s.b)).gak()
s=l.pJ(s)
r=l.c!=null&&l.as!=null&&!m.ay
q=l.as
q=q==null?null:q.a.z
t.aEU(x,u,q==null?24:q,s,r)}l.a=t.a
if(l.c!=null&&l.as!=null){if(!m.ay)l.d=l.d+Math.min(x,0.1)
u=l.ax
s=u==null
r=Math.min(x,0.1)
u=s?null:u.b.a
l.asr(r,u!==m.a.f.a)
if(!s){t.a=l.a
t.S()
if(l.ax==null)m.aaF()
t.Hj()}m.Co()
if(x<=0.034||l.d<3)m.db=Math.max(0,m.db-1)
else if(++m.db>40&&l.e>0.5){l.e=Math.max(l.e*0.75,0.5)
m.db=0}if(!m.a.as&&!m.y.gag(0)){u=l.a
s=l.b
r=m.y
s=s.a.aQ(new B.i(0,0,0+r.a,0+r.b)).gak()
r=l.pJ(r)
q=m.y
p=m.a
o=p.z.a
if(o==null)o=C.iq
p=p.f
n=l.as
n=n==null?null:n.a.a
if(n===p.a){p=l.ax
if(p!=null)p=p.y!=null&&p.gky()>0.45
else p=!0}else p=!1
m.f.bdD(x,u,s,o,r,p,q)}l.S()}m.agu(x)
m.j1()},
aaF(){var x,w,v,u,t=this,s=t.a.c
s.w=-1.5
if(t.gdz().as.a.a!==t.a.f.a&&!t.CW)t.qs()
else{x=s.as
if(x instanceof B.dT){w=x.a
v=x.b
u=x.c
s.as=null
s.eH(new B.a1(w,v),u)}}},
aVH(){return this.O(new A.b8C())},
aEE(){var x,w=this,v=w.gdz().as
v=v==null?null:v.a.a
x=w.fx
if(v!=(x==null?null:x.a))w.O(new A.b8x(w))},
Hi(d){var x=this.a.c
if(d)x.xG()
if(x.x===d)return
x.x=d
x.w=0
this.O(new A.b8z())},
aEJ(d){var x=this.dy
if(x.a===0)this.fr=!1
x.P(0,d.gbD())
this.Hi(!0)},
aEL(d){var x=this.dy
x.N(0,d.gbD())
if(x.a===0)this.Hi(!1)},
aER(d){this.Hi(!0)
this.dx=1
if(d.c>1)this.fr=!0},
aET(d){var x,w,v,u,t,s=this,r=s.gdz()
if(r.ax!=null)return
if(d.w>1)s.fr=!0
x=Math.max(d.d,0.01)
w=s.a.c
v=w.a
r.a=v
w.a=v.Dk(d.a,r.pJ(s.y))
w.S()
v=s.dx
u=r.b
t=s.y
u=u.a.aQ(new B.i(0,0,0+t.a,0+t.b)).gak()
t=r.pJ(t)
w.a=w.a.Og(w.K4(x/v),d.c,u,t)
w.S()
s.dx=x
s.ax=!0
s.j1()},
aEP(d){var x,w,v=this
if(d.c>0)return
if(v.dy.a===0)v.Hi(!1)
x=v.fr
v.fr=!1
w=d.a.a.e3(0,2)
if(x||!v.gwy()||v.gdz().ax!=null)return
if(w.gbK()<5)return
v.a.c.e=w
v.ax=!0
v.j1()},
aEN(d){var x,w,v,u,t,s,r,q,p=this
A:{x=y.P.b(d)
if(x){w=Math.exp(-d.ghW().b*0.0015)
break A}if(y.bG.b(d)){w=d.gd4()
break A}w=null
break A}if(w==null||p.gdz().ax!=null)return
v=p.a.c
u=v.f
v.xG()
if(!p.gwy()||!x){x=d.gck()
t=p.gdz()
s=t.b
r=p.y
s=s.a.aQ(new B.i(0,0,0+r.a,0+r.b)).gak()
r=t.pJ(r)
v.a=v.a.Og(v.K4(w),x,s,r)
v.S()}else{q=v.a.c
v.f=C.b.q(u+Math.log(w),-Math.log(q),Math.log(Math.max(3.4/q,1)))
v.r=d.gck()}p.ax=!0
p.j1()},
aEH(d,e){var x,w,v,u,t,s=$.eu.c8$
s===$&&B.b()
x=!0
if(!(e instanceof B.i_)){s=s.a
w=B.K(s).j("ay<2>")
if(!(new B.ay(s,w).A(0,C.e5)||new B.ay(s,w).A(0,C.eC)))if(!(new B.ay(s,w).A(0,C.e7)||new B.ay(s,w).A(0,C.eF)))s=new B.ay(s,w).A(0,C.e6)||new B.ay(s,w).A(0,C.eE)||this.gdz().ax!=null
else s=x
else s=x}else s=x
if(s)return C.aE
v=this.a.c
u=new A.b8A(v)
A:{t=e.b
if(C.bz.k(0,t)){u.$2(0,9)
break A}if(C.by.k(0,t)){u.$2(0,-9)
break A}if(C.c9.k(0,t)){u.$2(9,0)
break A}if(C.c8.k(0,t)){u.$2(-9,0)
break A}if(C.pt.k(0,t)||C.vB.k(0,t)||C.pv.k(0,t)){v.aqc(1.2)
break A}if(C.pu.k(0,t)||C.pw.k(0,t)){v.aqc(0.8333333333333334)
break A}return C.aE}return C.b5},
n(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l=n.a
l.toString
x=l.f
w=l.as
v=l.y
u=A.vI(d,x)
t=n.fx
if(t==null)t=x
l=B.a([],y.s)
for(s=v.length,r=t.a===x.a,q=0;q<v.length;v.length===s||(0,B.p)(v),++q){p=v[q]
if(r)o=p.c!=null||p.d
else o=!1
if(o)l.push(p.a)}l=C.c.aC(l,", ")
return B.bE(new B.hb(w,new B.cn(w,B.am(m,m,m,B.cS(!1,m,B.bk(new A.b8E(n,u)),m,m,m,n.r,!0,m,m,m,n.gaEG(),m,m),!0,m,m,m,!1,m,!0,m,m,m,m,m,m,m,m,m,m,m,m,"Globo: "+t.b+". Las flechas lo giran.",m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,l),m),m),w,m)},
aEF(d,e,f){var x,w,v=this,u=B.z(f).ok.z
u=u==null?null:u.d
x=B.ao(f,C.C)
x=x==null?null:x.gaj()
if(x==null)x=C.x
w=v.f.b7e(e,u,x,C.b.q(d.a*0.38,120,320))
if(!d.k(0,v.y)){v.y=d
v.Q=1
v.gdz().b=v.gAN()
v.VA()
u=v.gwN()
u.b=B.b6(d)===C.E||B.b6(d)===C.z?3:4}else if(!w)return
v.ax=!0
v.j1()},
aEV(d,e){var x,w=this,v=null,u=w.a.c.x?G.R3:C.j0,t=w.gaEK(),s=w.gdz(),r=y.p
s=B.a([new B.cA(B.bm(v,v,v,new A.a5r(w.a.e,s,B.L(d,C.bL,y.l).w.b,s),C.Q),v)],r)
if(!w.a.as){x=w.f
C.c.E(s,B.a([new B.cA(B.bm(v,v,v,new A.a5u(x,x),C.Q),v),new A.a5v(x,v)],r))}if(w.r.giM()&&B.Fp(d))s.push(B.bE(new B.b2(new B.ag(v,v,B.cz(e.a.ay,2),v,v,v,C.v),C.W,v,v),!0,v))
return B.eg(B.i2(C.br,B.eG(C.a_,B.aA(C.G,s,C.q,C.aj,v),C.aw,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,v,w.gaEO(),w.gaEQ(),w.gaES(),v,v,v,v,v,v,v,new A.b8D(w),v,v),t,w.gaEI(),v,v,v,w.gaEM(),t),u,v,v,v,v)}}
A.a10.prototype={
i(){var x=this,w=x.aP$
if(w!=null)w.U(x.gdf())
x.aP$=null
x.ah()},
bt(){this.bV()
this.bR()
this.dg()}}
A.a11.prototype={
aq(){this.aM()
$.cw.cs$.a.P(0,this.gd9())},
i(){$.cw.cs$.a.N(0,this.gd9())
this.awm()}}
A.vJ.prototype={
i(){var x,w=this,v=B.a([w.b,w.c,w.d],y.M),u=w.e
if(u!=null)v.push(u)
u=v.length
x=0
for(;x<v.length;v.length===u||(0,B.p)(v),++x)v[x].i()}}
A.aD5.prototype={
Dw(d){return this.b7P(d)},
b7P(d){var x=0,w=B.G(y.m),v,u=this,t,s,r,q,p
var $async$Dw=B.H(function(e,f){if(e===1)return B.D(f,w)
for(;;)switch(x){case 0:r=u.c
q=d.as
p=r.N(0,q)
if(p!=null){r.v(0,q,p)
v=p
x=1
break}r=u.d
t=r.h(0,q)
if(t==null){t=u.wQ(d)
r.v(0,q,t)}x=3
return B.t(t,$async$Dw)
case 3:s=f
if(r.h(0,q)===t)u.alz(d)
v=s
x=1
break
case 1:return B.E(v,w)}})
return B.F($async$Dw,w)},
alz(d){var x=this.d.N(0,d.as)
return x==null?null:B.aFr(x,y.m)},
wQ(d){return this.aOc(d)},
aOc(a6){var x=0,w=B.G(y.m),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
var $async$wQ=B.H(function(a7,a8){if(a7===1){t.push(a8)
x=u}for(;;)switch(x){case 0:h=a6.as
g=C.f.ej(""+h,3,"0")
f=y.eT
e=h===0?s.a9R("luces").cO(new A.aD7(),new A.aD8(),f):B.dK(null,f)
d=null
u=4
r=B.a([],y.c7)
for(f=["r","c","t"],p=0;p<3;++p){q=f[p]
J.ed(r,s.a9R(B.y(q)+B.y(g)))}x=7
return B.t(B.ef(r,new A.aD9(),!1,y.I),$async$wQ)
case 7:d=a8
u=2
x=6
break
case 4:u=3
a0=t.pop()
x=8
return B.t(e,$async$wQ)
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
if(!f)throw B.v(B.aK("Pattern matching error"))
a1=A
a2=a6
a3=k
a4=m
a5=l
x=9
return B.t(e,$async$wQ)
case 9:j=new a1.vJ(a2,a3,a4,a5,a8)
r=s.c
i=r.h(0,h)
if(s.e||i!=null){j.i()
v=i
x=1
break}r.v(0,h,j)
v=j
x=1
break
case 1:return B.E(v,w)
case 2:return B.D(t.at(-1),w)}})
return B.F($async$wQ,w)},
a9R(d){return A.aui(new A.aD6(this,d),y.I)},
bfX(d,e,f){var x,w,v,u,t,s,r,q=this.c
if(q.a<=this.b)return
x=B.a3(new B.d0(q,B.K(q).j("d0<1,2>")),y.bz)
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
q.N(0,s)
r.i()}},
i(){var x,w
this.e=!0
for(x=this.c,w=new B.dc(x,x.r,x.e);w.p();)w.d.i()
x.a5(0)}}
A.Nc.prototype={
ghL(){var x=this,w=!0
if(!(x.at<1||x.ax!=null))if(!x.ga83()){w=x.z
w=w!==(x.y?1:0)}return w},
ga83(){return this.x<1&&this.w>0},
ga3i(){var x=this.Q
if(x==null){x=this.as
x.toString}return x},
ga47(){var x=this.ay
if(x==null){x=this.as
x.toString}return x},
pJ(d){var x=this.b.jR(d,this.a.c),w=this.ax
w=w==null?null:w.gd4()
return x*(w==null?1:w)},
ga2e(){var x,w,v,u,t=this
if(t.w>=1)return D.ks
x=A.aPZ(t.r,D.ks)
w=Math.sqrt(A.Qf(x,x))
v=Math.atan2(w,A.Qf(t.r,D.ks))
if(w<0.001)return D.ks
u=C.bY.ar(t.w)
return A.bQp(t.r,A.a94(x,v/w),u)},
a1V(d,e){var x,w=this
w.ay=w.ax=null
x=w.as
if(d===x||x==null||!e){w.as=d
w.m9()}else{w.Q=x
w.as=d
w.at=0}},
j_(d){return this.a1V(d,!1)},
m9(){var x,w=this
if(w.ax!=null){x=w.ay
w.as=x==null?w.as:x}w.Q=w.ay=w.ax=null
x=w.at=1
w.z=w.y?x:0},
asr(d,e){var x,w,v=this,u=v.z,t=v.y,s=t?1:0
u+=(s-u)*Math.min(1,d*6)
v.z=u
if(Math.abs(u-(t?1:0))<0.003)v.z=t?1:0
u=v.at
if(u<1){u=Math.min(u+d/0.35,1)
v.at=u
if(u===1){v.Q=null
v.x=1}}x=v.ax
if(x==null){if(v.ga83())v.x=Math.min(v.x+d/1.2,1)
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
this.bx()}}
A.a5r.prototype={
a0(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this
if(e.gag(0))return
x=k.c
if(x.c!=null&&x.as!=null)k.aEZ(d,e)
if(x.c!=null&&x.as!=null&&x.ax==null&&k.b.length!==0){w=x.b.a.aQ(new B.i(0,0,0+e.a,0+e.b)).gak()
v=x.pJ(e)
$.o()
u=B.n()
u.r=C.i1.gl()
for(t=k.b,s=t.length,r=w.a,q=w.b,p=d.a,o=0;o<t.length;t.length===s||(0,B.p)(t),++o){n=t[o]
m=x.a.fl(n)
if(m.c>0){l=u.Y()
p.drawCircle(r+m.a*v,q+-m.b*v,2.4,l)
l.delete()}}}x=x.f
if(x>0){$.o()
t=B.n()
t.r=B.rS(0,0,0,0.55*x).gl()
d.ba(new B.i(0,0,0+e.a,0+e.b),t)}},
aEZ(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this.c,j=k.c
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
o=B.cJ(k.b.a.aQ(new B.i(0,0,u,t)).gak().a4(0,s),k.pJ(e)*s*1.42).bv(1).er(p)
n=new B.i(Math.floor(o.a),Math.floor(o.b),Math.ceil(o.c),Math.ceil(o.d))
if(n.gag(0))return
this.aFW(j,e,s,w)
k=d.a
J.al(k.save())
k.clipRect(B.bb(new B.i(0,0,u,t)),$.df()[1],!0)
d.a3(1/x)
if(q)B.Ds(d,n,j)
else{m=x/s
l=B.aHN(B.qr(m,m,1).a,C.ey)
x=$.o()
u=B.n()
u.skt(r===0?l:x.KJ(B.op(r,r,null),l))
d.dG(n,u)
B.Ds(d,n,j)
k.restore()}k.restore()},
aFW(d,e,f,g){var x,w,v,u,t,s=this.c,r=s.ga3i(),q=s.ga47()
for(s=B.bc(this.bbW(e,f,g),0,y.i),x=J.a4(s.a),s=s.b,w=new B.b7(x,s),v=d.d;w.p();){u=w.c
u=u>=0?new B.j(s+u,x.gC()):B.Y(B.az())
t=v.toTypedArray()
t.$flags&2&&B.X(t)
t[u.a]=u.b}s=q.d
x=r.e
if(x==null)x=q.e
if(x==null)x=s
x=B.bc(B.a([r.b,r.c,r.d,q.b,q.c,s,x],y.M),0,y.I)
s=J.a4(x.a)
x=x.b
w=new B.b7(s,x)
while(w.p()){v=w.c
v=v>=0?new B.j(x+v,s.gC()):B.Y(B.az())
d.FY(v.a,v.b,C.ey)}},
bbW(a6,a7,a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5={}
a5.a=a5.b=null
x=this.c
w=a5.b=x.a
v=x.b
a5.a=x.ax
u=x.ga2e()
t=x.ga3i()
s=x.ga47()
r=v.a.aQ(new B.i(0,0,0+a6.a,0+a6.b)).gak()
q=x.pJ(a6)
p=w.a*3.141592653589793/180
o=w.b*3.141592653589793/180
n=new A.aDj(this)
m=new A.aDg(a5,s,t)
l=x.w
k=1-C.dX.ar(l)
l=C.dX.ar(Math.min(l*3.6,1))
j=new A.aDh(a5)
i=new A.aDi(this)
h=y.n
g=B.a([r.a*a7,r.b*a7,q*a7,q*a8,Math.sin(p),Math.cos(p),Math.sin(o),Math.cos(o)],h)
C.c.E(g,B.a([u.a,u.b,u.c],h))
for(f=0;f<3;++f){e=D.aql[f]
g.push(e+(D.aum[f]-e)*k)}g.push(C.b.F(x.d,1000))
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
if(l==null)C.c.E(g,$.bYI())
else{a0=l.gb5()===D.aa
a1=a0?0:Math.abs(l.Q)*3.141592653589793/180/55
a2=x.e<0.75?3:7
e=a0?2:1
if(a0)d=l.glP()
else{d=l.r
d=A.iE(A.dj(d,0,l.gb5()===D.aa?0.6:0.45))
a3=l.r
d=0.5*d*A.dj(a3,0,l.gb5()===D.aa?0.6:0.45)*(1-A.iE(A.dj(l.gky(),0,0.62)))}e=B.a3(B.a([e,d],h),y.i)
d=l.gt4().gt9()
C.c.E(e,B.a([d,A.iE(l.gb5()===D.aa?A.dj(l.glP(),0.1,0.95):A.dj(l.glP(),0.2,0.8))],h))
C.c.E(e,l.gb6g())
C.c.E(e,B.a([a1,C.b.q(Math.ceil(a1/0.012),1,a2)],h))
C.c.E(e,l.b.w===D.fw?D.avI:D.asP)
C.c.E(e,l.gb9K())
C.c.E(e,l.gb5()===D.aa?B.a([-0.3+1.75*A.iE(A.dj(l.glP(),0,0.8)),A.D8(l.glP(),0.05,0.25,0.8,1)],h):D.aog)
a4=l.at
C.c.E(e,(a4===$?l.at=A.c5N(l.a.as*31+l.b.as):a4).baw(l))
C.c.E(g,e)}return g},
aW(d){return d.b!==this.b||d.c!==this.c||d.d!==this.d}}
A.Nb.prototype={
n(d){var x=this.c
return new A.zv(x.d,x.b.y,this.gaF_(),null)},
aF0(a9,b0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8={}
a8.a=a8.b=a8.c=a8.d=null
x=a6.d
w=a8.d=x.gEd()
v=x.a
u=B.b6(v)===C.E||B.b6(v)===C.z
a8.c=u
t=a8.b=B.b6(v)===C.E
s=B.b6(v)===C.z
a8.a=s
r=x.gd4()
q=x.ghF()
p=x.gmj().a
v=w.c
o=w.a
n=v-o
m=w.d
l=Math.max(n,x.baE(m-44)-o)
k=t&&m-w.b>=168&&x.c===1&&n>=330
if(!k)j=u||a6.aTA(a9)>l
else j=!1
i=w.b
h=m-i
g=h*0.72
f=u?n:C.b.q(x.Zt(m-g,10)-o,n,360)
m=u?14:C.b.q(16*r,15,18)
e=u?23:C.b.q(29*r,21,32)
if(s)d=15
else d=t?17:19
a0=u?16:C.b.q(18*r,16,20)
a1=2*p.a-v
a8.e=a8.f=null
a2=a6.aAY(b0,j)
a8.f=a2.b
a8.e=a2.a
v=new A.aDB(a8)
m=B.bk(new A.aDA(a8,a6,b0,new B.amK([a0,e,d,m]),g,f,k,j))
e=u?n:l
d=t?C.tK:C.at
a0=k?6:12
a3=y.p
m=B.a([B.aN(new B.a7(f,a7,m,a7),1)],a3)
if(k){a4=B.a([],a3)
a5=a8.f
if(a5!=null)a4.push(a5)
a4.push(a8.e)
m.push(B.cm(B.dJ(C.M,B.ah(a4,C.p,C.e,C.A,10,a7),C.aF),a7,a7))}if(!a8.c)m.push(v.$1(l))
o=B.a([B.aY(a7,new B.S(d,B.O(m,C.r,a7,C.e,C.i,a0,C.j),a7),h,a7,o,a7,i,e)],a3)
if(a8.a){a8=Math.max(0,q.c-a1)
v=v.$1(l)
o.push(B.aY(a7,B.O(B.a([v,A.bJy(a6.c.ga0r()?A.bUP(a6.f,!1,C.pf):C.a4,!1,a7)],a3),C.r,a7,C.e,C.i,0,C.j),a7,a7,a1,a7,p.b-22,a8))}o.push(new A.Nd(a6.c.b,x,a7))
return B.aA(C.G,o,C.q,C.Z,a7)},
aTA(d){var x,w,v,u,t=d.al(y.D)
if(t==null)t=C.dt
x=t.w.bn(d.al(y.w).f.a1a(14,C.bn))
t=B.ao(d,C.C)
w=t==null?null:t.gaj()
t=new A.aDE(x,w==null?C.x:w)
v=B.a(["Busca tu ciudad"],y.s)
C.c.E(v,this.c.a.gajz())
u=new B.as(v,t,y.dh).bG(0,C.be)
return t.$1("Ver el calor")+u+136+8},
aAY(d,e){var x,w,v=this,u=null,t="Ver el calor",s=new A.aDC(v,d)
if(!d.a.gyQ())x=u
else{x=v.c
w=x.gbfI()
x=x.y
x=s.$2(2,e?new A.RF(t,D.C7,x,!0,w,u):new A.vF(t,D.C7,!1,x,w,u))}w=v.c
return new B.alt(s.$2(3,new A.a3F(w.w,w.a.gajz(),v.d.b,new A.aDD(v),e,u)),x)}}
A.a0E.prototype={
Z(){return new A.a0F()}}
A.a0F.prototype={
cW(){return this.d=null},
aih(d){return d.Oz(this.a.r.a[3],1.3,C.bn).f7(C.l,this.a.w)},
aF1(d,e,f){var x,w,v,u,t,s,r,q,p=this,o={}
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
o.d=t.gyQ()
s=p.c.al(y.D)
r=new A.bxa(o,p,new A.bx9((s==null?C.dt:s).w,e),d,f)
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
p=w.ga0r()
o=v.a
n=b0.al(y.w).f
m=B.ao(b0,C.C)
l=m==null?a8:m.gaj()
if(l==null)l=C.x
k=A.ceJ(o,x.e===C.Y)
m=a7.a
j=s==null
i=new B.Z1([o,k,n.b,x.x,m.y,l,m.r,j])
if(!i.k(0,a7.d)){a7.d=i
a7.aF1(n,l,k)}m=new A.bxb(a9)
h=o.a==="hoy"?"Aqu\xed y ahora":"Hace "+A.KI(o.y)
h=m.$1(new A.fS(h,a7.aih(n),!0,!1,a8))
g=r==null
if(!g)f=new A.n5(a9.b,r,D.RW)
else if(q!=null){e=A.ceH(q,a7.a.c.a.ajA(q,o),o)
d=a7.a
a0=d.at||C.f.cf(e,q)?e:q+": "+e[0].toLowerCase()+C.f.bX(e,1)
f=B.am(a8,a8,a8,m.$1(new A.fS(a0,n.zX(d.r.a[0],1.32).f7(C.l,a7.a.w),!0,!1,a8)),!0,a8,a8,a8,!1,a8,!1,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,D.b3C,a8,a8,!0,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8)}else{d=a7.e
d===$&&B.b()
f=m.$2$key(new A.fS(o.e,n.a1z(d,1.2,C.al).f7(C.l,a7.a.w),!0,!1,a8),D.b3Y)}d=u?C.p:C.r
a0=j?6:0
a1=y.p
a2=B.a([],a1)
if(t!=null)a2.push(t)
a3=u?C.M:C.U
a2.push(B.aN(new B.bd(a3,a8,a8,new A.w2(v,0,h,a8),a8),1))
if(!j)a2.push(s)
j=B.a([new B.S(new B.N(0,0,0,a0),B.ah(a2,C.p,C.e,C.i,8,a8),a8),new A.w2(v,1,A.bJy(f,u,a8),a8)],a1)
a4=o.db
if(a4!=null){h=g
a5=a4}else{a5=a8
h=!1}if(h)j.push(new A.w2(v,2,new B.S(C.jD,m.$1(new A.fS(a5,n.FM(14,1.35).f7(C.l,a7.a.w),!0,!1,a8)),a8),a8))
if(a7.a.ax&&p)a9=A.bUP(a9.b,a9.a,x.w)
else a9=k.length===0||!g||q!=null?C.a4:new B.S(C.jD,m.$1(new A.fS(k,n.FM(14,1.35).f7(C.l,a7.a.w).aR(C.b0),!1,!1,a8)),new B.au(k,y.O))
j.push(new A.w2(v,2,A.bJy(a9,u,new B.au(o,y.dO)),a8))
a6=B.O(j,d,a8,C.e,C.A,0,C.j)
a9=u?C.ap:C.ai
x=a7.f
x===$&&B.b()
return E.MA(new B.a7(x,a8,a6,a8),a8,a9)}}
A.ag2.prototype={
n(d){var x,w=null,v=d.al(y.w).f.Oy(13,C.l,1.3).en(this.c),u=B.aC(4),t=y.p,s=B.a([],t)
for(x=0;x<3;++x)s.push(new B.c4(1,C.ah,new A.fS(D.aoO[x],v,!1,!1,w),w))
return new B.cn(!0,new B.bn(C.yt,B.O(B.a([new B.a7(1/0,8,new B.b2(new B.ag(w,w,w,u,w,D.ao2,C.v),C.W,w,w),w),B.ah(s,C.p,C.k7,C.i,0,w)],t),C.p,w,C.e,C.A,4,C.j),w),w)}}
A.atG.prototype={
aq(){this.aM()
$.cw.cs$.a.P(0,this.gd9())},
i(){$.cw.cs$.a.N(0,this.gd9())
this.ah()}}
A.q3.prototype={}
A.pg.prototype={}
A.Na.prototype={
ghL(){return C.c.bg(this.a,new A.aDo())},
b7e(d,e,f,g){var x=this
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
j_(d){var x,w,v,u,t,s,r=this.a,q=B.a3(r,y.h)
C.c.a5(r)
for(x=d.length,w=0;w<d.length;d.length===x||(0,B.p)(d),++w){v=d[w]
u=C.c.hK(q,new A.aDx(v))
t=u<0?new A.pg(v,C.k,C.ay):C.c.n5(q,u)
t.a=v
t.z=!1
r.push(t)}for(x=q.length,w=0;w<q.length;q.length===x||(0,B.p)(q),++w){s=q[w]
if(s.f>0){s.z=!0
r.push(s)}else{t=s.b
if(t!=null)t.i()}}},
bgd(){var x,w,v,u
for(x=this.a,w=x.length,v=0;v<w;++v){u=x[v]
u.f=u.r=0
u.w=u.x=!1}},
bdD(a8,a9,b0,b1,b2,b3,b4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=this,a6=y.h,a7=B.J(a6,y.i)
for(x=a5.a,w=x.length,v=b0.a,u=b0.b,t=0;t<x.length;x.length===w||(0,B.p)(x),++t){s=x[t]
r=a9.fl(s.a.b)
q=r.c
a7.v(0,s,q)
s.c=new B.c(v+r.a*b2,u+-r.b*b2)
s.e=C.b.q((q-0.3)*5,0,1)}p=new A.aDu(b1)
o=new A.aDs(b3,a7)
w=B.af(x).j("ap<1>")
n=B.a3(new B.ap(x,new A.aDp(),w),w.j("U.E"))
C.c.cc(n,new A.aDq(a7))
w=y.f3
m=B.J(a6,w)
for(a6=n.length,t=0;t<n.length;n.length===a6||(0,B.p)(n),++t){s=n[t]
l=B.cJ(s.c,8)
v=o.$1(s)&&p.$2(l,C.iq)
s.w=v
if(v)m.v(0,s,l)}a6=y.x
k=B.a([],a6)
for(v=n.length,u=m.$ti,j=u.j("FE<1,2>"),t=0;t<n.length;n.length===v||(0,B.p)(n),++t){s=n[t]
i=B.a([],a6)
for(h=new B.FE(m,m.r,m.e,j);h.p();){g=h.d
f=g.a
e=g.b
if(f!==s)i.push(D.aao.aQ(e))}d=B.bHn(k,i,w)
i=a5.Ra(s).b
a0=i.c
a1=Math.max(22,i.a.c.gb1())
i=new A.aDv(s,a0,s.c.b-a1/2,a1)
h=new A.aDt(i,b4,p,d)
if(s.r===0)s.y=!1
g=s.w&&h.$1(s.y)
s.x=g
if(s.w&&!g&&h.$1(!s.y)){s.y=!s.y
s.x=!0}i=i.$1(s.y)
s.d=i
if(s.x)k.push(i)}C.c.E(k,new B.ay(m,u.j("ay<2>")))
for(a6=x.length,w=b4.a-6,t=0;v=x.length,t<v;x.length===a6||(0,B.p)(x),++t){s=x[t]
if(s.a.c==null)continue
a2=a5.Ra(s)
v=s.c
u=a2.b
j=u.c
a3=s.d=B.d6(new B.c(v.a,v.b-4),Math.max(22,u.a.c.gb1()),j)
v=o.$1(s)&&a3.a>=6&&a3.c<=w&&p.$2(a3,k)
s.x=s.w=v
if(v)k.push(a3)}a4=new A.aDw(a8/0.25)
for(t=0;t<x.length;x.length===v||(0,B.p)(x),++t){s=x[t]
s.f=a4.$2(s.f,s.w)
s.r=a4.$2(s.r,s.x)}C.c.dV(x,new A.aDr())
a6=B.a([],y.u)
for(w=x.length,t=0;t<x.length;x.length===w||(0,B.p)(x),++t){s=x[t]
if(s.w&&s.a.e!=null)a6.push(s.a)}x=a5.b
if(!B.da(a6,x.a))x.sl(a6)
a5.S()},
Ra(d){var x=d.b
return x==null?d.b=new A.aDn(this,d).$0():x},
aF3(d){var x,w,v,u,t,s,r,q,p
for(x=this.a,w=x.length,v=d.a,u=d.b,t=u.a,u=u.b,s=0;s<w;++s){r=x[s]
q=r.a
if(q.a===v){q=q.b
q=!(t===q.a&&u===q.b)}else q=!0
if(q)continue
p=B.d6(r.c,44,44)
return r.x?p.h8(r.d):p}return null},
aF2(d){var x,w,v,u,t,s,r=this
for(x=r.a,w=x.length,v=0;u=x.length,v<u;x.length===w||(0,B.p)(x),++v){t=x[v]
if(t.a.c==null||t.r===0)continue
A.bHd(d,t.d,t.r*t.e,new A.aDk(r,d,t))}for(v=0;v<x.length;x.length===u||(0,B.p)(x),++v){t=x[v]
w=t.a
if(w.c!=null||t.f===0)continue
s=t.c
A.bHd(d,B.cJ(s,w.d?28:9),t.f*t.e,new A.aDl(r,d,t))
w=t.r
if(w===0)continue
A.bHd(d,t.d,w*t.e,new A.aDm(r,d,t))}},
a79(d,e){var x,w,v,u=this.Ra(e),t=e.a.c
if(t!=null){x=this.c.a.as===690||t===D.uU
t=e.d.gak()
w=u.b
v=w.c
v=B.eM(B.d6(t,w.a.c.gb1()+3,v+12),C.ht)
$.o()
w=B.n()
w.r=(x?D.a7r:D.Y2).gl()
d.cl(v,w)}t=e.d
u.a0(d,new B.c(t.a,t.gak().b-u.b.a.c.gb1()/2))},
i(){this.cW()
var x=this.b
x.T$=$.aj()
x.L$=0
this.bx()}}
A.a5u.prototype={
a0(d,e){return this.b.aF2(d)},
aW(d){return d.b!==this.b}}
A.a5v.prototype={
n(d){return new B.hl(this.c.b,new A.aDG(this),null,null,y.cG)}}
A.bko.prototype={
a_i(d){var x,w,v,u,t,s,r,q,p,o,n=this
for(x=J.a4(n.e),w=y.cq,v=n.d;x.p();){u=x.gC()
t=v.aF3(u)
if(t==null)t=C.ay
s=t.a
r=t.c-s
q=t.b
p=t.d-q
o=n.b.h(0,u)
o.cn(new B.a6(r,r,p,p),!0)
if(o.fy==null)B.Y(B.aK("RenderBox was not laid out: "+B.W(o).m(0)+"#"+B.bX(o)))
u=n.b.h(0,u).b
u.toString
w.a(u).a=new B.c(s,q)}},
hf(d){return d.d!==this.d||d.e!==this.e}}
A.od.prototype={
V(){return"EraView."+this.b}}
A.oc.prototype={
NL(d,e){var x,w,v=null,u=this.a.x
A:{if(D.Ca===u){x=D.aJm
break A}if(D.Cb===u){x=D.aNB
break A}if(D.un===u){x=D.aI5
break A}x=D.aH2
break A}w=B.i8(v,v,C.l,v,v,v,v,v,v,v,v,d,v,v,x.a,v,e,!0,v,x.b*d,v,v,v,v,v,v)
if(!this.b)return w
switch(u.a){case 0:x=B.bEn().$1$textStyle(w)
break
case 1:x=A.cho().$1$textStyle(w)
break
case 2:x=A.chs().$1$textStyle(w)
break
case 3:x=A.chp().$1$textStyle(w)
break
case 4:x=A.chr().$1$textStyle(w)
break
case 5:x=A.chq().$1$textStyle(w)
break
default:x=v}return x},
w2(d){return this.NL(d,1)},
wi(d,e,f,g,h){var x=null,w=B.i8(x,x,e,x,x,x,x,x,x,x,C.dx,d,g?C.c3:x,x,h,x,f,!0,x,x,x,x,x,x,x,x)
return this.b?B.bEn().$1$textStyle(w):w},
zX(d,e){return this.wi(d,C.m,e,!1,C.d5)},
a1y(d){return this.wi(d,C.m,1.15,!1,C.d5)},
OI(d,e){return this.wi(d,C.m,1.15,!1,e)},
a1z(d,e,f){return this.wi(d,C.m,e,!1,f)},
arx(d,e,f,g){return this.wi(d,e,f,!1,g)},
oC(d,e,f,g){var x=null,w=B.i8(x,x,e,x,x,x,x,x,x,x,C.dx,d,x,x,g,x,f,!0,x,x,x,x,x,x,x,x)
return this.b?B.auy().$1$textStyle(w):w},
oB(d,e,f){return this.oC(d,e,1.45,f)},
zS(d){return this.oC(d,C.m,1.45,C.al)},
q2(d,e){return this.oC(d,e,1.45,C.al)},
Oz(d,e,f){return this.oC(d,C.m,e,f)},
Oy(d,e,f){return this.oC(d,e,f,C.al)},
FM(d,e){return this.oC(d,C.m,e,C.al)},
a1a(d,e){return this.oC(d,C.m,1.45,e)},
k(d,e){if(e==null)return!1
return e instanceof A.oc&&e.a===this.a&&e.b===this.b},
gM(d){return B.ak(this.a,this.b,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a)}}
A.EO.prototype={
d_(d){return!d.f.k(0,this.f)}}
A.EP.prototype={
gcZ(){var x,w=B.b6(this.a)
A:{if(C.dT===w){x=28
break A}if(C.qh===w){x=20
break A}x=16
break A}return x},
gd4(){var x=this.a,w=this.b.aQ(new B.i(0,0,0+x.a,0+x.b)),v=w.c-w.a,u=w.d-w.b
return B.b6(x)===C.E||B.b6(x)===C.z?C.b.q(Math.min(v/390,u/698),0.72,1.35):C.b.q(Math.min(v/1440,u/816),0.5,1.25)},
ghF(){var x=this,w=x.b,v=x.a,u=0+v.a,t=0+v.b,s=w.aQ(new B.i(0,0,u,t)).a+x.gcZ(),r=w.aQ(new B.i(0,0,u,t)).b
t=w.aQ(new B.i(0,0,u,t))
t=Math.max(0,t.c-t.a-2*x.gcZ())
w=B.b6(v)===C.E||B.b6(v)===C.z?0:46
return new B.i(s,r,s+t,r+w)},
gaj1(){return 72+140*this.c+24},
gfK(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=k.a
if(B.b6(j)===C.E){x=k.gWK()
w=k.b
v=0+j.a
j=0+j.b
u=w.aQ(new B.i(0,0,v,j))
t=x.b
s=t.b
return new B.i(t.c+10,s-Math.min(C.b.q(u.c-u.a-420,0,180)/10,C.b.q(s-w.aQ(new B.i(0,0,v,j)).b-4,0,18)),x.a.a-10,t.d)}r=k.ga7a()
q=r.a
p=r.b
o=r.c
n=k.gmj()
if(B.b6(j)===C.z)return new B.i(k.ghF().a,q,n.a.a-n.b-32,q+p)
m=k.gWK().b
if(B.b6(j)===C.E||B.b6(j)===C.z||m.b>=q+p)l=o
else{w=k.b
v=0+j.a
u=0+j.b
t=w.aQ(new B.i(0,0,v,u))
l=Math.min(o,t.c-t.a-2*(m.c-w.aQ(new B.i(0,0,v,u)).a+8))}j=k.b.aQ(new B.i(0,0,0+j.a,0+j.b)).gak().a-l/2
return new B.i(j,q,j+l,q+p)},
ga7a(){var x,w,v,u,t,s,r,q,p,o=this,n=o.a
if(B.b6(n)===C.E||B.b6(n)===C.z){x=B.b6(n)===C.z?D.aID:D.aH4
w=o.b
v=0+n.a
n=0+n.b
u=w.aQ(new B.i(0,0,v,n))
t=o.gd4()
s=o.gd4()
n=w.aQ(new B.i(0,0,v,n))
return new B.Jl(u.b+x.a*t,x.b*s,n.c-n.a-28)}w=o.b
v=0+n.a
n=0+n.b
u=w.aQ(new B.i(0,0,v,n))
if(u.c-u.a>=1120){u=w.aQ(new B.i(0,0,v,n))
r=u.d-u.b>=660}else r=!1
u=w.aQ(new B.i(0,0,v,n))
t=r?0.123:0.104
q=C.b.q((u.d-u.b)*t,44,136)
t=o.ghF()
u=o.ghF()
p=u.c-u.a-2*o.gaj1()
if(p<380){n=o.ghF()
return new B.Jl(t.d+4,q,n.c-n.a)}n=w.aQ(new B.i(0,0,v,n))
w=r?-14:10
return new B.Jl(n.b+w*o.gd4(),q,p)},
gmj(){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.a,j=l.b.aQ(new B.i(0,0,0+k.a,0+k.b)),i=j.c-j.a,h=j.gak().a
if(B.b6(k)===C.z){k=j.b+4
x=Math.max(0,l.l4(D.cp).b-8-k)/2
return new B.xX(new B.c(h,k+x),Math.min(x,i*0.145))}w=l.ga7a()
v=w.a+w.b+24*l.gd4()
if(B.b6(k)===C.E){u=l.gfK().d+18
k=(l.gEd().b-14-u)/2
return new B.xX(new B.c(h,u+k),Math.min(i*0.46,Math.max(40,k)))}t=Math.min((l.l4(D.cp).b-24*l.gd4()-v)/2,i*0.3)
s=l.gSO()
r=new B.c(l.ghF().a+s.a+16,l.gBn()-s.b)
q=r.a2(0,new B.c(h,v))
p=q.a
o=q.b
n=o>0?Math.min(t,(p*p+o*o)/(2*o)):t
m=new B.c(h,v+n)
return new B.xX(m,Math.min(n,r.a2(0,m).gbK()))},
gSO(){var x=this,w=C.b.q(280*x.gd4(),230,300),v=x.gd4(),u=x.a
u=x.b.aQ(new B.i(0,0,0+u.a,0+u.b))
u=u.d-u.b<540?164:202
return new B.B(w,C.b.q(270*v,u,320)*x.c)},
a11(d){var x,w,v,u,t,s,r,q,p,o,n=this
if(d===D.dY){x=n.a
w=n.b
v=0+x.a
u=0+x.b
if(B.b6(x)===C.E)t=new B.i(w.aQ(new B.i(0,0,v,u)).a,w.aQ(new B.i(0,0,v,u)).b,w.aQ(new B.i(0,0,v,u)).c,n.gnq().b+14)
else{s=n.gnq()
r=n.ghF()
q=w.aQ(new B.i(0,0,v,u))
x=B.b6(x)===C.z?n.l4(D.dY).b:w.aQ(new B.i(0,0,v,u)).d
t=new B.i(s.c,r.d,q.c,x)}p=new B.xX(t.gak(),C.c.bG(B.a([n.gmj().b,Math.max(0,(t.c-t.a)/2-16),Math.max(0,(t.d-t.b)/2-8)],y.n),C.d1))}else p=n.gmj()
o=B.cJ(p.a,p.b/0.91)
x=n.a
return new B.N(o.a,o.b,x.a-o.c,x.b-o.d)},
l4(d){var x,w,v,u,t,s,r=this,q=r.a,p=r.b.aQ(new B.i(0,0,0+q.a,0+q.b)),o=p.a,n=p.c,m=p.d,l=n-o,k=p.gak().a
if(B.b6(q)===C.E||B.b6(q)===C.z){x=d===D.cp
if(B.b6(q)===C.E){w=x?new B.aa(Math.min(l-2*r.gcZ(),480),68,m-10):new B.aa(Math.min(l-16,500),64,m-6)
v=w.c
q=w.a/2
return new B.i(k-q,v-w.b,k+q,v)}u=n-r.gcZ()
if(x)return new B.i(o+r.gcZ(),m-62,u,m-14)
return new B.i(Math.max(r.gnq().c+10,u-440),m-66,u,m-10)}q=r.c
t=B.bKp(k,326,o+r.gcZ(),n-r.gcZ()-(122+182*q)-12)
q=14*q
s=m-20-58-q
return new B.i(t,s,t+326,s+(58+q))},
ga4f(){var x,w=this,v=w.b,u=w.a,t=0+u.a
u=0+u.b
x=v.aQ(new B.i(0,0,t,u))
u=v.aQ(new B.i(0,0,t,u))
return x.d-x.b<u.c-u.a&&w.l4(D.cp).a-24-w.ghF().a>=w.gSO().a},
gBn(){var x=this.l4(D.cp),w=x.b,v=x.d,u=this.a
if(B.b6(u)===C.E||B.b6(u)===C.z)u=w-12
else u=this.ga4f()?v:w-16
return u},
gEd(){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.a
if(B.b6(m)===C.E){x=n.b
w=0+m.a
m=0+m.b
v=x.aQ(new B.i(0,0,w,m))
u=n.gBn()
t=x.aQ(new B.i(0,0,w,m))
return new B.i(v.a+24,u-C.b.q((t.d-t.b)*0.22,152,192)*n.c,x.aQ(new B.i(0,0,w,m)).c-24,n.gBn())}if(B.b6(m)===C.z){s=n.gfK()
return new B.i(s.a,s.d+10,s.c,n.gBn())}r=n.gmj()
q=n.ghF().a
p=n.gBn()
o=p-n.gSO().b
return new B.i(q,o,Math.min(q+360,n.Zt(C.b.q(r.a.b,o,p),16)),p)},
Zt(d,e){var x,w=this,v=w.gmj(),u=v.a,t=v.b,s=Math.abs(d-u.b),r=w.a
if(!(B.b6(r)===C.E||B.b6(r)===C.z)&&w.ga4f())r=w.l4(D.cp).a-24
else{x=w.b.aQ(new B.i(0,0,0+r.a,0+r.b))
r=B.b6(r)===C.E?24:w.gcZ()
r=x.c-r}x=s>=t?1/0:u.a-Math.sqrt(t*t-s*s)-e
return Math.min(r,x)},
baE(d){return this.Zt(d,24)},
gWK(){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=m.a,k=m.b.aQ(new B.i(0,0,0+l.a,0+l.b)),j=k.a,i=k.b,h=k.c,g=k.d-i
if(B.b6(l)===C.E){x=i+C.b.q(g*0.028,8,24)
l=m.ghF().a
w=x+44
v=m.ghF().c-44
return new B.CF(new B.i(v,x,v+44,w),new B.i(l,x,l+44,w))}if(B.b6(l)===C.E||B.b6(l)===C.z){w={}
w.a=null
u=m.gmj()
t=u.a
w.a=t
s=u.b
if(B.b6(l)===C.z){l=t.a
r=new B.j(l-s,l+s)}else r=new B.j(j+34,h-34)
l=new A.aDy(w)
w=l.$1(r.a)
return new B.CF(l.$1(r.b),w)}q=Math.max(120,200*m.gd4())
p=330*m.gd4()
o=Math.min(Math.min(i+g*0.42,m.gmj().a.b)+p/2,m.gEd().b)
n=Math.max(o-p,m.ghF().d+4)
return new B.CF(new B.i(h-q,n,h,o),new B.i(j,n,j+q,o))},
gnq(){var x,w=this,v=w.a,u=w.b.aQ(new B.i(0,0,0+v.a,0+v.b)),t=u.a,s=u.b,r=u.c,q=u.d,p=r-t
if(B.b6(v)===C.z)return new B.i(t,s,Math.min(t+p*0.54,r-w.gcZ()-188-8-10),q)
x=w.l4(D.dY).b-8
return B.b6(v)===C.E?new B.i(t,s+(q-s)*0.36,r,x):new B.i(t,s,t+Math.min(560,p*0.48),x)},
ga2c(){var x,w=this.a
if(B.b6(w)===C.E||B.b6(w)===C.z)w=D.ab1
else{w=this.gcZ()
x=this.ghF()
x=new B.N(w,x.d-x.b+36,34,40)
w=x}return w},
gWw(){var x,w=this,v=w.b,u=w.gcZ(),t=w.a
if(B.b6(t)===C.E||B.b6(t)===C.z)x=12
else{x=w.ghF()
x=x.d-x.b+22}return v.W(0,new B.N(u,x,w.gcZ(),v.aQ(new B.i(0,0,0+t.a,0+t.b)).d-w.l4(D.jF).b+24))},
ghy(){var x,w,v=this,u=v.b,t=v.a
if(B.b6(t)===C.E)t=new B.N(v.gcZ(),14,v.gcZ(),0)
else{x=u.aQ(new B.i(0,0,0+t.a,0+t.b))
x=Math.min(520,(x.c-x.a)*0.44)
if(B.b6(t)===C.E||B.b6(t)===C.z)w=14
else{w=v.ghF()
w=w.d-w.b+22}x=new B.N(x,w,B.b6(t)===C.E||B.b6(t)===C.z?v.gcZ():60,0)
t=x}return u.W(0,t)},
goG(){var x,w=this.b,v=this.a,u=0+v.a
v=0+v.b
x=w.aQ(new B.i(0,0,u,v))
v=w.aQ(new B.i(0,0,u,v))
return w.W(0,new B.N((x.c-x.a)*0.04,58,(v.c-v.a)*0.04,40))},
k(d,e){if(e==null)return!1
return e instanceof A.EP&&e.a.k(0,this.a)&&e.b.k(0,this.b)&&e.c===this.c},
gM(d){return B.ak(this.a,this.b,this.c,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a)}}
A.EQ.prototype={
n(d){var x,w=this,v=null,u=d.al(y.w).f,t=w.e,s=t?C.p:C.r
t=t?C.ap:C.ai
t=B.a([B.am(v,v,v,E.MA(new A.fS(w.c,u.q2(w.d,C.l).en(D.F0),!0,!1,v),v,t),!0,v,v,v,!1,v,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v)],y.p)
x=w.f
if(x!=null)t.push(new A.vF("Reintentar",v,!1,v,x,v))
return B.O(t,s,v,C.e,C.A,10,C.j)}}
A.PQ.prototype={
n(d){return B.fo(new A.xf(new A.aOn(this),null),null,A.c5C(this.c,this.d))}}
A.a5w.prototype={
n(d){var x=null,w=this.c
return new B.f5(new B.fy(w),B.f4(B.am(x,x,x,this.e,!0,x,x,x,!1,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,this.d,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,new B.qv(w,x),x,x,x,x,x,x),x,x),x)}}
A.tn.prototype={
n(d){var x=this.c
return B.bE(new B.hb(x,new B.cn(x,this.d,null),null),x,null)}}
A.a4k.prototype={
n(d){var x=this.c
return B.xo(new A.tn(x,this.d,null),!x)}}
A.ac_.prototype={
n(d){var x=null
return B.aY(x,B.am(x,x,x,x,!0,x,x,x,!1,x,!1,x,x,x,x,x,x,x,x,x,x,x,x,this.c,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x),1,x,0,x,0,1)}}
A.a5y.prototype={
n(d){var x=this.c.z
return new B.cA(B.bm(C.dj,null,null,new A.Sz(x,x),C.Q),null)}}
A.SA.prototype={
i(){var x=this.a
if(x!=null)x.i()
this.bx()}}
A.Sz.prototype={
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
if(n==null)n=e.i8(C.k)
m=s.a*3.141592653589793/180
l=s.b*3.141592653589793/180
k=1-p
j=Math.pow(k,1.7)
i=p<1?Math.pow(k,1.3)*Math.min(p*12,1):0
k=y.n
h=y.i
x=B.a3(B.a([x,w],k),h)
C.c.E(x,B.a([n.a,n.b],k))
w=o?g:r.b
x.push(w==null?e.gcI()*0.42:w)
x.push(o?0:u.d)
C.c.E(x,B.a([Math.sin(m),Math.cos(m),Math.sin(l),Math.cos(l)],k))
C.c.E(x,B.a([q.a,q.b,q.c],k))
x.push(C.b.F(u.f,1000))
x.push(u.r)
w=u.y?1:0
C.c.E(x,B.a([1+2.6*(1-j),i,w,0],k))
C.c.E(x,u.x)
h=B.bc(x,0,h)
x=J.a4(h.a)
h=h.b
u=new B.b7(x,h)
k=t.d
while(u.p()){w=u.c
w=w>=0?new B.j(h+w,x.gC()):B.Y(B.az())
o=k.toTypedArray()
o.$flags&2&&B.X(o)
o[w.a]=w.b}return B.Ds(d,v,t)}$.o()
x=B.n()
x.sae(B.cE(e.i8(C.k),e.gmZ()*0.75,C.ER,C.F8,C.n,g,g,0))
d.ba(v,x)},
aW(d){return d.b!==this.b}}
A.zi.prototype={
Z(){return new A.VY(B.J(y.N,y.aF))}}
A.VY.prototype={
cW(){return this.Rb()},
i(){this.Rb()
this.awp()},
Rb(){var x,w,v,u,t
for(x=this.e,w=new B.dc(x,x.r,x.e);w.p();){v=w.d
u=v.r
if(u!=null){t=u.b
t===$&&B.b()
t.i()
u=u.c
u===$&&B.b()
u.i()}v.r=null}x.a5(0)},
aby(d){var x,w,v,u=this,t=u.e,s=d.a,r=t.h(0,s)
if(r==null){r=u.c.al(y.w).f
x=u.c.al(y.D)
if(x==null)x=C.dt
w=u.a.d
v=u.c
v.toString
r=A.c9w(d,x.w,Math.min(B.L(v,C.bL,y.l).w.b,3),w,new A.oc(d,r.b))
t.v(0,s,r)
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
x=d.al(y.w).f
u=d.al(y.D)
if(u==null)u=C.dt
t=new B.fF([x.b,v,u.w,B.L(d,C.bL,y.l).w.b])
if(!t.k(0,s.d)){s.d=t
s.Rb()}return B.bE(new A.zv(w.d,w.b.y,new A.b8I(r,s),null),!0,null)}}
A.xT.prototype={
ayc(a2,a3,a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n=this,m=a5.gfK(),l=new A.big(a3,a6),k=new A.bih(a2,l),j=new A.bie(),i=k.$1(100),h=a2.c,g=C.f.A(h,$.c_o()),f=C.f.A(h,$.c_p())?0.95:0.76,e=g?0.24:0.02,d=m.b,a0=f+e,a1=Math.min((m.c-m.a)/(i.b.c/100),(m.d-d)/a0)
i.i()
x=l.$1(a1)
n.b!==$&&B.aW()
n.b=x
w=k.$1(a1)
x=m.gak()
v=m.gak().a-w.b.c/2
a0=Math.max(d+a1*f,x.b+a1*a0/2-a1*e)-j.$1(w)
n.c!==$&&B.aW()
n.c=new B.c(v,a0)
h=(h.length===0?C.dD:new B.hC(h)).a
d=new B.Bw(h,0,0)
x=n.f
u=0
t=null
for(;d.Ak(1,d.c);u=r){s=d.d
if(s==null)s=d.d=C.f.aF(h,d.b,d.c)
r=u+s.length
q=u<r
p=q?u:r
o=w.pX(new B.iz(u,r,C.J,!1,p,q?r:u))
if(C.f.bh(s).length===0||o.length===0)continue
if(t==null)t=C.c.ga6(o).a
x.push(new B.uL(new B.c(v+(C.c.ga6(o).a-t),a0+0),s))}h=j.$1(w)
d=a1*0.72
n.d!==$&&B.aW()
n.d=h-d/2
n.e!==$&&B.aW()
n.e=d
w.i()},
i(){var x,w=this.r
if(w!=null){x=w.b
x===$&&B.b()
x.i()
w=w.c
w===$&&B.b()
w.i()}this.r=null}}
A.ajh.prototype={
a0(b8,b9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7=this.b.gML()
if(b7==null)return
x=b7.a
w=b7.b
v=b7.gt9()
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
p=r.r=A.bHu(q,D.aX4,r.a,o)}n=this.d
m=n.a
l=n.b
k=Math.max(1,q.length-1)
for(o=B.bc(q,0,y.bV),j=J.a4(o.a),o=o.b,i=new B.b7(j,o),h=b8.a,g=p.a,f=m.a,e=m.b,d=l*0.84,a0=v<0;i.p();){a1=i.c
a1=a1>=0?new B.j(o+a1,j.gC()):B.Y(B.az())
a2=a1.a
a3=a1.b.a
a4=a2/k
a5=A.c9x(b7,a0?a4:1-a4)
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
J.al(h.save())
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
p.N8(b8,a2,b5*(1-b6),b5*b6)
h.restore()}},
aW(d){return d.b!==this.b||!d.d.k(0,this.d)}}
A.a12.prototype={
aq(){this.aM()
$.cw.cs$.a.P(0,this.gd9())},
i(){$.cw.cs$.a.N(0,this.gd9())
this.ah()}}
A.acS.prototype={
V(){return"TripKind."+this.b}}
A.vK.prototype={
gt9(){return this.b.y>=this.a.y?-1:1},
k(d,e){var x=this
if(e==null)return!1
return e instanceof A.vK&&e.a.a===x.a.a&&e.b.a===x.b.a&&e.c===x.c&&e.d===x.d&&e.e===x.e&&e.f===x.f},
gM(d){var x=this
return B.ak(x.a.a,x.b.a,x.c,x.d,x.e,x.f,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a)}}
A.b0i.prototype={
gb5(){return this.a.a==="hoy"&&this.b.a==="ultima-glaciacion"?D.aa:D.fW},
glP(){var x=this.r,w=this.gb5()===D.aa?0.6:0.45,v=this.gb5()===D.aa?4.2:1.7
return A.dj(x-w,0,v)},
gky(){var x=this,w=x.r,v=x.gb5()===D.aa?0.6:0.45,u=x.gb5()===D.aa?4.2:1.7,t=x.gb5()===D.aa?1:0.9
return A.dj(w-v-u,0,t)},
gt4(){var x=this,w=x.b,v=x.gb5(),u=x.r
return new A.vK(x.a,w,v,A.dj(u,0,x.gb5()===D.aa?0.6:0.45),x.glP(),x.gky())},
d8(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=d*n.f
if(n.e&&n.y==null){n.r=n.r-m*1.3
n.a8J(d,!0)
return n.r<=0}x=n.r+=m
if(n.y==null)w=x>=(n.gb5()===D.aa?0.6:0.45)
else w=!1
if(w)if(n.d){n.y=n.x
n.aUr()}else{w=n.w
n.w=w+(x-(n.gb5()===D.aa?0.6:0.45))
n.r=n.gb5()===D.aa?0.6:0.45}if(n.gb5()===D.aa)n.aF4(m,d)
else{x=n.y
if(x!=null){w=n.gb5()===D.aa?4.2:1.7
v=w+(n.gb5()===D.aa?1:0.9)
w=n.r
u=A.dj(w-(n.gb5()===D.aa?0.6:0.45),0,v)
t=130*-n.gt4().gt9()*v
s=n.z-t/4
w=1-u
r=Math.pow(w,4)
q=x.b
p=A.bKb(u)
n.Q=(t*Math.pow(w,3)+s*20*u*Math.pow(w,3))/v*n.f
w=x.a
o=n.c
x=x.c
n.x=new B.dT(C.b.q(w+(o.a-w)*p,-85,85),C.b.F(q+t*((1-r)/4)+s*(u*u*(10+u*(-20+u*(15-4*u))))+180,360)-180,C.b.q(x+(o.c-x)*p,1,24))}else n.aHW(d)}x=n.r
w=n.gb5()===D.aa?0.6:0.45
r=n.gb5()===D.aa?4.2:1.7
q=n.gb5()===D.aa?1:0.9
return x>=w+r+q},
a8J(d,e){var x,w,v=this,u=v.r,t=A.dj(u,0,v.gb5()===D.aa?0.6:0.45)
u=130*t*t
x=e?u*-v.gt4().gt9():u*(2.6*t-1.6)*-v.gt4().gt9()
u=x*(e?1:Math.sqrt(v.f))
v.Q=u
w=v.x
v.x=new B.dT(C.b.q(w.a,-85,85),C.b.F(w.b+u*d+180,360)-180,C.b.q(w.c,1,24))},
aHW(d){return this.a8J(d,!1)},
aUr(){var x,w,v=this
if(v.gb5()===D.aa)return
x=C.b.F((C.b.F(v.c.b-v.x.b+180,360)-180)*-v.gt4().gt9(),360)
w=x<300?x+360:x
v.z=w*-v.gt4().gt9()},
aF4(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=m.x,k=m.r,j=m.w,i=m.gb5()===D.aa?0.6:0.45,h=m.gb5()===D.aa?4.2:1.7,g=A.dj(k-i,0,h)>0.8
h=m.r
i=m.gb5()===D.aa?0.6:0.45
i=A.iE(A.dj(h,1,i+(m.gb5()===D.aa?4.2:1.7)*0.8))
x=g?m.c:new B.dT(C.h.q(55,-85,85),C.b.F(-46+9*i+180,360)-180,C.b.q(1.3,1,24))
w=0.7+2.6*A.iE(A.dj(k+j,0,1))
k=new A.b0j(w,d,Math.exp(-w*d))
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
m.as=new B.YS(t,q,p.b)
n=g?1-A.iE(A.dj(m.gky(),0.3,1)):1
k=C.b.q(j+u*n,-85,85)
i=C.b.F(i+r*n+180,360)-180
m.x=new B.dT(k,i,C.b.q(h+o*n,1,24))
m.Q=e>0?(C.b.F(i-l.b+180,360)-180)/e:0},
gd4(){var x,w,v,u=this
if(u.gb5()===D.aa)return 1+0.02*A.D8(u.gky(),0,0.4,0.4,1)
x=u.r
x=A.iE(A.dj(x,0,u.gb5()===D.aa?0.6:0.45))
w=u.r
w=A.D8(A.dj(w,0,u.gb5()===D.aa?0.6:0.45),0,0.25,0.25,0.6)
if(u.gky()===0)return 1-0.06*x+0.012*w
v=u.gky()
return v<0.42?0.94+0.08*A.bKb(v/0.42):1+0.02*Math.cos((v-0.42)/0.58*3.141592653589793*1.5)*(1-A.dj(v,0.42,1))},
b7f(d){var x,w,v,u,t=this
if(t.y==null){x=Math.sin(t.w*5)
w=A.dj(t.w,0,0.3)
v=t.r
return 0.09*Math.pow(A.dj(v,0,t.gb5()===D.aa?0.6:0.45),3)+0.006*x*w}x=t.r
u=x-(t.gb5()===D.aa?0.6:0.45)-d*0.17
x=new A.b0k()
if(u<1.55)return x.$7(u,0,1.55,0.09,0.7,0.55,0.62)
if(u<2.18)return x.$7(u,1.55,2.18,0.7,1,0.62,0.3)
x=Math.min((u-2.18)/0.3,1)
return 1+0.01*Math.sin(x*3.141592653589793)*(1-x)},
gb6g(){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
if(l.gb5()===D.aa){x=A.iE(A.dj(l.r,0.1,1.3))
w=l.r
v=l.gb5()===D.aa?0.6:0.45
u=l.gb5()===D.aa?4.2:1.7
t=l.gb5()===D.aa?4.2:1.7
s=l.gb5()===D.aa?1:0.9
s=A.iE(A.dj(w-v,u*0.82,t+s*0.7))
t=l.r
w=A.iE(A.dj(t-(l.gb5()===D.aa?0.6:0.45),0.2,1.5))
v=l.r
u=l.gb5()===D.aa?0.6:0.45
t=l.gb5()===D.aa?4.2:1.7
r=l.gb5()===D.aa?4.2:1.7
q=l.gb5()===D.aa?1:0.9
return B.a([x*(1-s),0,w*(1-A.iE(A.dj(v-u,t*0.88,r+q))),0],y.n)}p=A.dj(l.w,0,0.4)*(0.5+0.5*Math.sin(l.w*4.2))
o=A.D8(l.glP(),0,0.32,0.45,1)
x=A.bKb(A.dj(l.gky(),0.12,0.66))
n=A.D8(l.gky(),0.3,0.56,0.56,1)
w=l.r
m=A.dj(w,0,l.gb5()===D.aa?0.6:0.45)-1
w=l.r
w=A.iE(A.dj(w,0,l.gb5()===D.aa?0.6:0.45))
v=l.r
v=A.dj(v,0,l.gb5()===D.aa?0.6:0.45)
u=l.r
return B.a([(0.013*(1+2.6*m*m*m+1.6*m*m)+0.004*p+0.022*o)*(1-x),1.95*w*v,(Math.pow(A.dj(u,0,l.gb5()===D.aa?0.6:0.45),1.5)+0.25*o+0.12*p)*(1-A.iE(A.dj(l.gky(),0.45,1)))+0.45*n,A.D8(l.glP(),0.06,0.16,0.62,1)*(1-l.gky())],y.n)},
gb9K(){var x,w,v,u,t,s,r,q,p=this
if(p.gb5()===D.aa){x=p.glP()
w=A.dj(x,0.12,0.9)
return B.a([2,-0.3+0.92*(w+0.03*Math.sin(w*3.141592653589793*6)*(1-w)*A.dj(w,0,0.15))+0.75*A.iE(A.dj(x,0.84,1)),A.iE(A.dj(x,0.08,0.2))*(1-A.iE(A.dj(p.gky(),0.1,0.9))),131-44.4*A.iE(A.dj(x,0,0.5))],y.n)}v=p.r
v=A.dj(v,0,p.gb5()===D.aa?0.6:0.45)
u=p.gb5()===D.aa?0.6:0.45
t=p.glP()
s=p.gb5()===D.aa?4.2:1.7
r=A.dj(v*u+t*s,0.05,0.75)
s=p.glP()
v=p.gb5()===D.aa?4.2:1.7
u=p.gky()
t=p.gb5()===D.aa?1:0.9
q=A.dj(s*v+u*t,0.95,2.42)
return B.a([1.35-1.75*A.iE(r),-0.25+1.6*q*(0.45+0.55*q),Math.max(A.D8(r,0,0.1,0.9,1),A.D8(q,0,0.1,0.8,1)*1.1),0],y.n)}}
A.aPX.prototype={
axV(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=new B.fb()
g.f3(d)
x=new A.aPY(g)
w=g.aL()*3.141592653589793*2
for(v=h.a,u=h.b,t=h.c,s=h.d,r=0;r<24;++r){q=1-2*(r+0.5)/24
p=Math.sqrt(1-q*q)
o=r*2.399963+w
n=new B.mE(p*Math.sin(o)+0.24*x.$0(),q+0.24*x.$0(),p*Math.cos(o)+0.24*x.$0())
m=A.a94(n,1/Math.sqrt(A.Qf(n,n)))
l=A.aPZ(D.aPS,m)
k=g.anP()?1:-1
j=A.aPZ(m,new B.mE(l.a*k+0.8*x.$0(),l.b*k+0.8*x.$0(),l.c*k+0.8*x.$0()))
i=0.55*x.$0()
v.push(m)
n=new B.mE(j.a+m.a*i,j.b+m.b*i,j.c+m.c*i)
u.push(A.a94(A.a94(n,1/Math.sqrt(A.Qf(n,n))),0.42+0.3*g.aL()))
t.push(g.aL())
s.push(g.aL())}},
baw(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i="ultima-glaciacion",h=y.n,g=B.a([],h),f=B.a([],h),e=a0.y,d=(e==null?a0.x:e).b*3.141592653589793/180
for(e=j.b,x=a0.a,w=x.a==="hoy",v=j.d,u=j.c,t=j.a,s=0;s<24;++s){r=a0.b7f(u[s])
q=A.bQp(t[s],e[s],r)
p=t[s]
p=Math.atan2(p.a,p.c)
o=a0.b
n=a0.r
C.b.q(n/((w&&o.a===i?D.aa:D.fW)===D.aa?0.6:0.45),0,1)
n=a0.r
m=(w&&a0.b.a===i?D.aa:D.fW)===D.aa?0.6:0.45
l=(w&&a0.b.a===i?D.aa:D.fW)===D.aa?4.2:1.7
C.b.q((n-m)/l,0,1)
l=a0.r
n=(w&&a0.b.a===i?D.aa:D.fW)===D.aa?0.6:0.45
m=(w&&a0.b.a===i?D.aa:D.fW)===D.aa?4.2:1.7
k=(w&&a0.b.a===i?D.aa:D.fW)===D.aa?1:0.9
C.b.q((l-n-m)/k,0,1)
o=o.y>=x.y?-1:1
o=C.b.F(((p-d)*-o+1.5707963267948966)/6.283185307179586,1)
p=v[s]
n=a0.r
m=(w&&a0.b.a===i?D.aa:D.fW)===D.aa?0.6:0.45
l=(w&&a0.b.a===i?D.aa:D.fW)===D.aa?4.2:1.7
C.c.E(g,B.a([q.a,q.b,q.c,C.b.q((C.b.q((n-m)/l,0,1)-0.16-0.36*(o*0.8+0.2*p))/0.15,-1,1)],h))
p=e[s]
C.c.E(f,B.a([p.a,p.b,p.c,r],h))}h=B.a3(g,y.i)
C.c.E(h,f)
return h}}
A.Nd.prototype={
Z(){return new A.VZ(null,null)}}
A.VZ.prototype={
gPW(){var x,w=this,v=w.d
if(v===$){x=B.cC(C.an,null,C.lF,null,null,w)
w.d!==$&&B.ai()
w.d=x
v=x}return v},
aq(){var x=this
x.awr()
x.a.c.y.a_(x.gRd())
x.Re()},
aO(d){var x,w,v=this
v.aV(d)
x=d.c
if(v.a.c===x)return
w=v.gRd()
x.y.U(w)
v.a.c.y.a_(w)
v.Re()},
Re(){var x,w,v,u=this.a.c.y.a
A:{x=u instanceof A.vK&&1===u.d&&0===u.e
break A}w=this.gPW()
v=w.r
if(x===(v!=null&&v.a!=null))return
if(x)w.ap1()
else w.sl(w.a)},
cW(){return this.Rc()},
Rc(){var x,w,v=this.e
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
aVG(d){var x,w,v,u=this,t=u.c.al(y.w).f.b,s=u.c
s.toString
x=Math.min(B.L(s,C.bL,y.l).w.b,2)
s=d.b
w=new B.h4([d.a.a,s.a,u.a.d,t,x])
if(!w.k(0,u.f)){u.f=w
u.Rc()}v=u.e
if(v==null){v=u.c.al(y.D)
if(v==null)v=C.dt
s=u.e=A.c9P(d,v.w,x,u.a.d,new A.oc(s,t))}else s=v
return s},
i(){var x=this
x.a.c.y.U(x.gRd())
x.gPW().i()
x.Rc()
x.aws()},
n(d){var x=null,w=this.a.c,v=this.gPW()
return B.bE(new B.cA(B.bm(C.dj,x,x,new A.asj(w,v,this.gaVF(),new B.cQ(B.a([w.y,v],y.A))),C.Q),x),!0,x)}}
A.po.prototype={
V(){return"_Word."+this.b}}
A.Z3.prototype={
ayf(a7,a8,a9,b0,b1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=b0.gfK(),a1=b0.gmj(),a2=b0.gd4(),a3=b0.a,a4=B.b6(a3)===C.E||B.b6(a3)===C.z,a5=new A.bmW(a8,b1),a6=new A.bmX(a5)
a3=y.n
x=B.a([],a3)
for(w=0;w<10;++w)x.push(a6.$2(""+w,100)/100)
v=C.c.bG(x,C.be)
u=a6.$2(".",100)/100+0.02
t=new A.bmY(a6)
x=a7.a.y
s=a7.b.y
r=Math.min(x,s)
q=Math.max(x,s)
p=new A.bmV()
s=B.a([],a3)
if(r<1)s.push(p.$1(Math.min(q,0.999999)*1e6)*v+u+t.$1(D.rb))
if(q>=1)s.push(p.$1(q)*v+t.$1(D.ra))
o=C.c.bG(s,C.be)
x=t.$1(D.nr)
s=a0.c
n=a1.a
m=s<=n.a?a0.d:n.b-a1.b
n=a0.b
l=b0.ghF()
k=a4?0:16
j=Math.max(n,l.b+k)
x=C.c.bG(B.a([(a4?104:190)*a2,(s-a0.a)/(o+(x+0.26)),(m-j)/0.72],a3),C.d1)
d.a!==$&&B.aW()
d.a=x
d.b!==$&&B.aW()
d.b=v*x
d.c!==$&&B.aW()
d.c=u*x
s=a0.gak()
l=(j+m)/2
d.d!==$&&B.aW()
d.d=new B.c(s.a,l)
i=b0.ghF()
h=i.d
g=n<h?i.b-8:h
s=Math.max(1,l-x*0.72/2-g)
d.e!==$&&B.aW()
d.e=s
s=y.f
n=B.a([],s)
for(w=0;w<10;++w)n.push(new B.uL(C.k,""+w))
n.push(new B.uL(C.k,"."))
n=A.bHu(n,D.aX3,a9,a5.$1(x))
d.w!==$&&B.aW()
d.w=n
s=B.a([],s)
for(f=0;f<4;++f)s.push(new B.uL(C.k,D.Ff[f].c))
s=A.bHu(s,D.aXa,a9,a5.$2(x*0.27,1.12))
d.x!==$&&B.aW()
d.x=s
e=new A.bmU()
s=e.$2("0",a5.$1(x))
d.f!==$&&B.aW()
d.f=s
a3=B.a([],a3)
for(f=0;f<4;++f)a3.push(e.$2(D.Ff[f].c,a5.$2(x*0.27,1.12)))
d.r!==$&&B.aW()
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
A.asj.prototype={
a0(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1=a0.b.y.a
if(a1==null)return
x=a1.a
w=a1.b
v=a1.c
u=a1.d
t=a1.e
s=a1.f
r=A.KE(A.pv(u,0.7,1))
q=A.KE(A.pv(s,0,0.22))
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
J.al(o.save())
i=p.d
i===$&&B.b()
o.translate(i.a,i.b-q*j)
a2.a3(1+k*l+0.1*q+0.014*n)
o.translate(0,m*0.72/2)
h=A.bLB(x,w,t)
g=v===D.aa?4.2:1.7
f=t===0?0:Math.abs(A.bLB(x,w,t+0.004)-A.bLB(x,w,t-0.004))/(0.008*g)
e=r*(1-q)
d=h<=0?0:A.KE(A.pv(Math.log(h)/2.302585092994046,-0.1,0.1))
if(d<1)a0.a7b(a2,p,Math.min(h*1e6,999999),f*1e6,-d,e*(1-d),l,0.1*n,!0)
if(d>0)a0.a7b(a2,p,Math.max(h,1),f,1-d,e*d,l,0.1*n,!1)
o.restore()},
a7b(c9,d0,d1,d2,d3,d4,d5,d6,d7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8={}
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
s=C.b.h4(d1)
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
t.push(new B.amf(q>0&&s===0,m,j))}i=d7?t[4].b:0
h=d7?0:A.pv(r,1.6,1.95)
g=new A.bxD(c8)
f=d7?g.$1(D.rb):g.$1(D.r9)+(g.$1(D.ra)-g.$1(D.r9))*h
m=C.c.eA(t,0,new A.bxB(c8))
x=i*x
e=-(g.$1(D.nr)+v+(m+x)+v+f)/2
d=d3*(w*0.72)*0.8
a0=new A.bxE(c8,c9,d,d0,d5)
a1=new A.bxA(C.c.vq(t,new A.bxC()))
a0.$3(D.nr,e,d4)
e+=g.$1(D.nr)+v
for(q=t.length-1,m=u.a,k=c9.a,a2=1-d5,a3=i>0,a4=d4*i,a5=a4*a2,a4*=d5;q>=0;--q){a6=t[q]
j=a6.c
a7=a6.b
a8=a6.a
if(a7>0){a9=C.b.q((d2/Math.pow(10,q)-6)/20,0,1)
b0=a9*a9*(3-2*a9)
b1=b0*a1.$1(q)
b2=a8?a7*a7*(3-2*a7):1
a9=a8?0:(C.b.h4(j)-j)*b0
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
c3=C.h.F(c0,10)
b9=c1*1.25
c4=Math.sin(b9)*(w*0.72)*0.86
c5=w*0.72
c6=Math.cos(b9)*c5
b9=d0.e
b9===$&&B.b()
c7=C.b.q(c4+(c6-c5)/2-b9,0,c6)
J.al(k.save())
b9=c8.b
k.translate(e+a7*b9-b9/2,d-w*0.72/2-(c4-c7/2))
k.scale(1,(c6-c7)/(w*0.72))
b9=m[c3]
c5=d0.f
c5===$&&B.b()
k.translate(-b9.b.a/2,w*0.72/2-c5)
c5=d4*c2
u.N8(c9,c3,c5*b3*a2,c5*Math.max(d5,b7))
k.restore()}e+=a7*c8.b}if(q===3&&a3){J.al(k.save())
a9=d0.f
a9===$&&B.b()
k.translate(e,d-a9)
u.N8(c9,10,a5,a4)
k.restore()
e+=x}}e+=v
if(d7)return a0.$3(D.rb,e,d4)
a0.$3(D.r9,e,d4*(1-h))
a0.$3(D.ra,e,d4*h)},
aW(d){return d.b!==this.b||d.c!==this.c||!J.k(d.d,this.d)}}
A.a13.prototype={
aq(){this.aM()
$.cw.cs$.a.P(0,this.gd9())},
i(){$.cw.cs$.a.N(0,this.gd9())
this.ah()}}
A.a14.prototype={
i(){var x=this,w=x.aP$
if(w!=null)w.U(x.gdf())
x.aP$=null
x.awq()},
bt(){this.bV()
this.bR()
this.dg()}}
A.Ng.prototype={
ga0r(){var x,w=this,v=!1
if(w.d.gyQ()){x=w.e
A:{if(D.cp===x){v=w.y
break A}if(D.dY===x){v=w.f===D.ep
break A}break A}}return v},
gZc(){if(this.r==null){var x=this.e
x=x===D.jF||x===D.jG}else x=!0
return x},
zx(d){var x=this
if(d===x.d)return x.X7()
x.d=d
if(!d.gyQ())x.y=!1
x.adO()
if(x.x){x.x=!1
x.a7O()}else x.b.yN(d.dx)
x.S()},
a7O(){$.cb.ok$.push(new A.aDJ(this))
return null},
bd8(){if(this.x)return
this.x=!0
this.S()},
X7(){if(!this.x)return
this.x=!1
this.S()},
eL(d){var x,w=this,v=w.e
if(d===v&&w.r==null)return
x=d===D.cp&&v!==d
w.e=d
w.adO()
w.S()
if(x)w.a7O()},
adO(){this.r=this.f=null
this.z=!1},
ur(){var x=this
if(x.r!=null){x.r=null
x.S()}else if(x.x)x.X7()
else if(x.e!==D.cp)x.eL(D.cp)
else return!1
return!0},
bfJ(){this.y=!this.y
this.S()},
sa1m(d){if(d===this.z)return
this.z=d
this.S()},
mn(d){var x,w,v,u=this
if(u.e!==D.dY||d===u.f)return
x=u.f
u.f=d
if(d===D.eZ){w=u.d.p1
v=B.cD(new B.oF(new B.as(w,new A.aDL(),B.af(w).j("as<1,a1?>")),y.dH))
if(v!=null)u.b.eH(v,1.15)}else if(x===D.eZ)u.b.yN(u.d.dx)
u.S()},
bgi(d){var x=d.e
if(x!=null)this.b.eH(x,1.6)},
gajB(){var x,w=this.w
A:{x=null
if(w!=null){x=this.a.ajA(w,this.d)
break A}break A}return x},
grM(){var x,w,v,u,t,s,r,q,p=this,o=null,n=p.e===D.dY&&p.f===D.eZ,m=new B.aa(p.d,n,p.w)
if(m.k(0,p.as))return p.at
p.as=m
x=B.a([],y.u)
for(w=p.d.dy,v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u){t=w[u]
x.push(new A.q3(t.a,t.b,t.c,!1,o))}if(n)for(w=p.d.p1,v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u){s=w[u]
r=s.e
if(r!=null)x.push(new A.q3(s.a,r,o,!1,new A.aDK(p,s)))}q=p.gajB()
if(q!=null){w=p.w
w.toString
x.push(new A.q3(w,q.a,o,!0,o))}return p.at=x},
i(){this.Q=!0
var x=this.c
x.T$=$.aj()
x.L$=0
this.bx()}}
A.Nh.prototype={
Z(){return new A.W1(new B.bj(null,y.z),C.vl,B.t9(!0,"P\xe1gina de las eras",!1,C.xt),B.d_(!0,"Todas las eras",!0,!0,null,null,!1))},
bcA(){return this.z.$0()},
anX(d){return this.Q.$1(d)},
vB(){return this.as.$0()},
ani(d){return A.cfo().$1(d)}}
A.W1.prototype={
gnB(){var x,w,v=this.d
if(v===$){x=this.a.e
w=$.aj()
v=this.d=new A.N9(x,C.k,C.k,new B.b_(null,w,y.eJ),A.bRs(),w)}return v},
gqk(){var x=this.f
return x===$?this.f=new A.OV(new A.b8N(this),B.aL(y.E),C.iq,$.aj()):x},
gGA(){var x=this.r
return x===$?this.r=new A.a5n(this.a.c,B.aL(y.q)):x},
aq(){var x=this
x.aM()
$.a9.aA$.d.a_(x.ga9K())
x.gnB().y.a_(x.ga7U())
x.AP()},
aO(d){var x,w=this
w.aV(d)
if(w.a.r&&!d.r)$.a9.ok$.push(new A.b9p(w))
x=!1
if(!w.a.f.a.k(0,d.f.a))if(!w.z){x=w.w
x=x==null?null:x.d.a==="hoy"
x=x===!0}if(x)++w.ch},
i(){var x,w=this
$.a9.aA$.d.U(w.ga9K())
w.dx.i()
x=w.cy
if(x!=null)x.ap()
x=w.go
if(x!=null)x.ap()
x=w.k3
if(x!=null)x.ap()
w.id.i()
w.gGA().i()
x=w.w
if(x!=null)x.i()
x=w.gqk()
x.z=!0
x.bx()
x=w.gnB()
x.y.U(w.ga7U())
x.i()
w.ah()},
AP(){return this.aOh()},
aOh(){var x=0,w=B.G(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$AP=B.H(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:m={}
s.cy=B.bA(C.jy,s.gaHT())
m.a=m.b=m.c=null
u=4
k=m
x=7
return B.t(A.bDt(s.a.c),$async$AP)
case 7:r=k.c=e
m.b=C.c.Yu(r.a,new A.b94())
q=m.a=s.V3(r)
u=2
x=6
break
case 4:u=3
l=t.pop()
m=s.a8I()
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
n=B.L(o,C.w,y.l).w.ax
s.a.anX(null)
if(q.a!=="ultima-glaciacion")s.gGA().a75(q.as)
if(n){o=s.gnB()
q=q.dx
o.jp(new B.dT(C.b.q(q.a,-85,85),C.b.F(q.b+180,360)-180,C.h.q(1,1,24)))
s.cy=B.bA(C.tC,s.ga7g())}s.O(new A.b95(m,s,n))
q=s.a
q.toString
o=s.c
o.toString
q.ani(B.a([A.vI(o,m.a)],y.g)).ci(new A.b96(s),y.H)
case 1:return B.E(v,w)
case 2:return B.D(t.at(-1),w)}})
return B.F($async$AP,w)},
a8I(){var x,w=this
if(w.c==null||w.w!=null)return
x=w.cy
if(x!=null)x.ap()
w.a.anX(new A.b91(w))},
V3(d){var x=new A.b9l(d),w=x.$1(this.a.x)
x=w==null?x.$1("ultima-glaciacion"):w
return x==null?C.c.Mq(d.a,new A.b9k()):x},
afd(){var x,w=this
if(w.x)x=w.y||w.w.d.a==="hoy"
else x=!1
if(x)w.a7h()},
a7h(){var x,w=this
if(w.c==null||w.z)return
x=w.cy
if(x!=null)x.ap()
w.O(new A.b9j(w))
w.a.bcA()},
aFe(){var x,w=this
if(w.c==null)return
w.dx.bo()
x=w.w
if(x.d.a==="hoy")x.zx(w.V3(x.a))
else w.Rf()
w.ag6()},
ag6(){var x,w,v=this,u=v.w,t=u.d,s=u.e,r=u.x,q=u.r
if(!v.a.r||t.a==="hoy")return
x=s!==D.cp||r||q!=null
w=new B.Yy(t.a,x)
if(w.k(0,v.db))return
if(x&&!v.dx.gbC())v.dx.bo()
v.db=w
v.a.y.$1(w)},
aGP(){var x=this,w=x.gnB().y.a,v=w!=null
if(v?w.f>0:x.Q)x.Rf()
if(v!==x.Q)x.O(new A.b8R(x,v))},
Rf(){var x,w,v,u,t,s,r,q,p,o=this
if(o.as)return
o.O(new A.b93(o))
x=o.w
w=x.a
v=x.d
o.gGA().ap8(w,v)
u=o.a
u.toString
t=B.a([],y.g)
for(s=w.a,r=s.length,q=0;q<s.length;s.length===r||(0,B.p)(s),++q){v=s[q]
p=o.c
p.toString
t.push(A.vI(p,v))}u.ani(t)},
ac_(d){var x,w=this
if(w.c==null)return
x=w.w
x.toString
if(d&&x.d.a==="hoy"){x.zx(w.V3(x.a))
w.O(new A.b97(w))
w.cy=B.bA(C.tC,w.ga7g())
return}w.O(new A.b98(w,d))
w.afd()},
aVv(){return this.O(new A.b9i(this))},
azI(){this.O(new A.b8O(this))
var x=this.gnB().b
if(x!=null)x.qs()},
aFi(){var x,w=this
if(w.ay)return
w.ay=!0
x=w.cy
if(x!=null)x.ap()
w.a.vB()},
aUi(d){var x
if(d.a==="hoy")this.aFi()
else{x=this.cy
if(x!=null)x.ap()
this.w.zx(d)}},
aFm(d){return this.w.eL(d)},
aFr(d){var x=this.w
return x.eL(d===x.e?D.cp:d)},
aFk(d,e){var x=!1
if(e instanceof B.h0)if(e.b.k(0,C.cT)){x=this.w
x=x==null?null:x.ur()
x=x===!0}if(x)return C.b5
return d.giM()?this.a9O(d,e):C.aE},
a9O(d,e){if(!this.Q||!(e instanceof B.h0)||!$.c_a().A(0,e.b))return C.aE
this.gnB().DW()
return C.b5},
aLV(){return B.iG(new A.b92(this))},
aOW(d){var x
this.dy=$.a9.aA$.d.c
x=this.w
x.r=d
x.S()},
aFh(){var x,w,v=this,u=v.w,t=u.a,s=u.d,r=u.r,q=u.x,p=u.gZc()
v.ag6()
if(v.as)v.gGA().ap8(t,s)
if(p!==v.fx){v.fx=p
v.fy=!1
x=v.go
if(x!=null)x.ap()
v.go=!p?null:B.bA(C.fs,new A.b8U(v))}if(q!==v.k1){v.k1=q
v.k2=!1
x=v.k3
if(x!=null)x.ap()
x=!q
v.k3=x?null:B.bA(new B.aJ(3e5),new A.b8V(v))
if(x)v.a7f(v.id)}x=v.ax
if(x!=null&&x!==s)v.ax=null
w=r!=null
if(w===v.fr)return
v.fr=w
if(w)return
v.a7f(v.dy)
v.dy=null},
a7f(d){$.a9.ok$.push(new A.b90(this,d))
return null},
n(d){var x=this,w=null,v=x.w
return B.zr(!1,B.eH(C.a9,!0,w,v==null?w:B.bk(new A.b9o(x,v)),C.u,C.F,0,w,w,w,w,w,C.cU),w,!0,w,x.dx,w,x.gaFj(),w)},
aFn(d,e,f){var x,w=this,v=null,u=e.a,t=e.d,s=e.r,r=e.x,q=A.vI(d,t),p=B.a8z(),o=w.k2,n=s==null,m=!n||r,l=B.aA(C.G,w.aFo(e,f),C.q,C.aj,v),k=!r?C.a4:new A.Nj(u.a,t,f,w.gTK(),e.gb4m(),v)
if(n)n=C.a4
else{n=s.a
n=new A.EO(A.vI(d,t),new A.KZ(s,t,u,new A.b99(e),v),new B.au(n,y.O))}if(w.as){x=t.a==="hoy"?"Aqu\xed y ahora":"Hace "+A.KI(t.y)
x=t.b+". "+x}else x=""
return new A.EO(q,B.f4(B.aA(C.G,B.a([new B.mj(o,new A.a4k(m,l,v),v),new B.jj(C.du,C.k,!0,C.aO,!1,k,v),new B.jj(C.dv,C.k,!0,C.aO,!1,n,v),new A.ac_(x,v)],y.p),C.q,C.aj,w.e),v,p),v)},
aFo(d,e){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l={}
l.a=l.b=null
l.b=d.a
l.a=d.d
x=d.e
w=d.gZc()
if(x===D.cp)v=n.as||n.Q
else v=!1
u=new A.b9d(v)
t=n.gnB()
s=B.a([new A.a5y(t,D.b3L),new B.fM(u.$1(new A.b9a(n,d,e)),D.b3Q)],y.p)
r=e.a
if(B.b6(r)!==C.E)s.push(new B.fM(new B.jj(C.dv,C.k,!0,C.aO,!1,x===D.dY?new A.ac8(e,m):C.a4,m),D.b3G))
s.push(A.a5x(6,B.cS(!1,!1,n.aFp(d,e),m,m,m,m,!1,m,m,m,n.gaM8(),m,!0),m))
s.push(new B.fM(u.$1(new A.b9b(e)),D.b3X))
if(n.Q&&!w)s.push(B.eg(B.eG(C.a_,m,C.aw,!0,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,t.gZ2(),m,m,m,m,m),C.f8,D.b3U,m,m,m))
t=x===D.dY
if(t)s.push(n.a8R("hoja",e.gnq()))
s.push(n.a8R("vistas",e.l4(x)))
if(n.at)q=new A.EQ("No se ha podido dibujar el planeta. Los animales, el mar y la historia s\xed se pueden ver.",15,!0,n.gaVu(),m)
else q=!n.x&&n.z?D.ack:m
if(q!=null){p=!w
o=q}else{o=m
p=!1}if(p)s.push(new A.PQ(e,x,!1,o,D.RW))
if(t&&n.x&&!n.at&&n.ax!=null)s.push(new A.PQ(e,x,!0,new A.n5(n.gqk(),A.bOx(!0,n.ga3U()),m),D.b3S))
s.push(A.a5x(5,u.$1(new A.b9c(l,n,e)),m))
u=D.aA0.h(0,x)
s.push(A.a5x(4,n.aFf(d,e),u))
l=x===D.jG?l.a.ch:C.F
s.push(new A.aaU(e,l,d.z&&w,C.RY))
if(!(B.b6(r)===C.E||B.b6(r)===C.z)){l=e.ghF()
s.push(B.fo(A.a5x(2,new B.bd(C.ak,m,m,n.ac0(new A.n5(n.gqk(),new A.KX(d.gaoc(),n.id,m,m),m),D.aC7),m),m),D.b3O,l))}l=B.b6(r)===C.E||B.b6(r)===C.z?n.id:m
s.push(A.a5x(3,n.ac0(new A.a5p(e,x,n.gaFq(),d.gaoc(),l,m),F.Kv),"Qu\xe9 mirar"))
return s},
ac0(d,e){var x=this.as
return new A.tn(!x,new A.a5q(x,e,d,null),null)},
a8R(d,e){return B.fo(B.bE(new A.n5(this.gqk(),C.dj,null),!0,null),new B.au(d,y.O),e)},
aFp(d,e){var x=this,w=d.d.a===x.CW?x.cx:C.vl,v=x.ch,u=x.gnB(),t=x.a.c,s=d.d,r=e.a11(d.e),q=d.d.a==="hoy"?x.a.f:null,p=d.ga0r(),o=x.as?d.grM():D.vm,n=x.gqk(),m=!x.fy&&!x.k2
return new B.cA(new A.N8(u,t,w,s,r,q,p,o,n,m,d.gZc(),new A.b9f(x),new A.b9g(x),new A.b9h(x),new B.au(v,y.a)),null)},
aFf(d,e){var x,w,v,u,t,s=this,r=null,q=d.d,p=d.e,o=d.a
A:{x=D.cp===p
if(x)w=!(s.as||s.Q)
else w=!1
if(w){w=C.a4
break A}if(x){w=s.as
v=s.a.w
u=s.gqk()
t=s.x&&!s.at&&s.ax!=null?A.bOx(!1,s.ga3U()):r
t=new A.tn(!w,new A.Nb(d,e,v,u,t,r),r)
w=t
break A}if(D.jF===p){w=new A.L_(q,o,e,s.gabo(),new A.b8P(d),r)
break A}if(D.jG===p){w=new A.ab3(q,s.aGX(q),o,e,s.gabo(),new A.b8Q(d),r)
break A}if(D.dY===p){w=new A.ac9(q,o.aiD(q),e,s.a.w,d.gNv(),d.gbgh(),s.gaFl(),s.gTK(),d.c,r)
break A}w=r}return new B.jj(C.dv,C.k,!0,C.aO,!1,new B.fM(w,new B.au(new B.j(p,w instanceof B.a7),y.gN)),r)},
aGX(d){var x,w,v=this.a.d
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
break A}return new B.qJ("F\xf3siles marinos \xb7 PBDB",new B.ix(new A.b8Z(v,w),new A.b9_(this,w,d),"PBDB",null,y.hc),null)}}
A.qd.prototype={
V(){return"GeoChapter."+this.b}}
A.vQ.prototype={}
A.bo1.prototype={
gnV(){return B.cF([C.bo,C.cc,C.cE,C.cs],y.B)}}
A.Nj.prototype={
Z(){return new A.W3(B.t9(!0,"Todas las eras",!1,C.fV),B.J(y.d,y.bo),B.J(y.N,y.U),B.lw(0,!0,null,null))},
ao1(d){return this.f.$1(d)}}
A.W3.prototype={
gkf(){var x=this.e
return x===$?this.e=this.a.d:x},
gIF(){var x=B.a3(this.a.c,y.d)
C.c.cc(x,new A.b9O(this))
return x},
qF(d){var x=this.r,w=x.h(0,d)
if(w==null){w=B.d_(!0,"L\xe1mina de "+d.c,!0,!0,null,null,!1)
x.v(0,d,w)
x=w}else x=w
return x},
SM(d){var x=this.w,w=d.a,v=x.h(0,w)
if(v==null){v=new B.bj("era-"+w,y.z)
x.v(0,w,v)
x=v}else x=v
return x},
aq(){this.awv()
$.a9.ok$.push(new A.b9W(this))},
aO(d){var x
this.aV(d)
x=this.a.d
if(d.d!==x)this.e=x},
i(){var x,w,v,u=this
for(x=u.r,x=new B.dc(x,x.r,x.e);x.p();){w=x.d
v=w.ax
if(v!=null)v.aG()
w.bx()}u.x.i()
u.f.i()
u.awu()},
cW(){},
wX(d){if(this.gkf()!==d)this.O(new A.b9H(this,d))},
UA(d,e){var x=this.SM(d),w=$.a9.aA$.x.h(0,x)
if(w==null)return
if(!e){x=this.c
x.toString
x=B.L(x,C.w,y.l).w.ax}else x=!0
B.qP(w,0.5,C.eK,C.au,x?C.t:C.on)},
J6(d){return this.UA(d,!1)},
aaz(d){var x=this,w=x.gIF(),v=B.cD(new B.ap(w,new A.b9J(d),B.af(w).j("ap<1>")))
if(v==null)return
x.wX(v)
x.qF(v).bo()
x.J6(v)},
aNl(){var x=this,w=x.gIF(),v=B.cD(new B.ap(w,new A.b9K(),B.af(w).j("ap<1>")))
if(v==null)return
x.wX(v)
x.qF(v).bo()
x.J6(v)},
aGt(){this.O(new A.b9F(this))
$.a9.ok$.push(new A.b9G(this))},
aFu(d,e){var x,w,v=$.eu.c8$
v===$&&B.b()
v=v.a
x=B.K(v).j("ay<2>")
if(!(new B.ay(v,x).A(0,C.e6)||new B.ay(v,x).A(0,C.eE)))v=new B.ay(v,x).A(0,C.e5)||new B.ay(v,x).A(0,C.eC)||new B.ay(v,x).A(0,C.e7)||new B.ay(v,x).A(0,C.eF)
else v=!0
if(v)return C.aE
w=e.b
A:{if(C.cT.k(0,w)){v=this.a.r
break A}if(C.by.k(0,w)||C.c9.k(0,w)){v=new A.b9M(this)
break A}if(C.bz.k(0,w)||C.c8.k(0,w)){v=new A.b9N(this)
break A}v=null
break A}if(v==null)return C.aE
if(!(e instanceof B.i_))v.$0()
return C.b5},
a7j(d){var x,w=this,v=w.gIF(),u=C.c.hK(v,new A.b9L(w)),t=u<0?C.c.d3(v,w.gkf()):u+d
if(t<0||t>=v.length)return
x=v[t]
w.wX(x)
w.qF(x).bo()
w.J6(x)},
n(d){var x,w,v,u,t,s,r,q,p=this,o=null,n={}
n.a=n.b=null
x=p.a
x.toString
n.b=x.d
w=n.a=x.e
n.c=n.d=n.e=null
x=w.a
v=n.e=B.b6(x)===C.E
n.d=B.b6(x)===C.E||B.b6(x)===C.z
n.c=w.b
u=w.gcZ()
t=p.gIF()
s=v?16:u
x=B.L(d,C.w,y.l).w
r=p.gkf()
r=B.bE(new A.a03(new B.dT(C.h.q(14,-85,85),C.b.F(r.dx.b*0.35+180,360)-180,C.h.q(1,1,24)),o),!0,o)
x=x.ax?C.t:D.a9Q
q=v?D.Tj:D.Tf
return B.zr(!1,B.am(o,o,o,B.hH(B.aA(C.G,B.a([r,B.bE(B.cV(o,C.u,o,o,C.au,new B.ag(o,o,o,o,o,new B.fp(q,0.72,C.n,o,0,B.a([p.gkf().gnj().u(0.14),p.gkf().gnj().u(0)],y.W),o,o),C.v),x,o,o,o,o,o,o),!0,o),new A.F2(B.bk(new A.b9V(n,p,s,t)),o)],y.p),C.q,C.aj,o),C.Al,!0),!0,o,o,o,!1,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,"Todas las eras",o,o,o,o,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,o,o,o,o,o,o,o,o,o),o,!0,o,p.f,o,p.gaFt(),o)},
aFs(d,e){var x,w,v,u=this,t=null,s=B.z(d).ok,r=u.d?"690 Ma \u2192 Hoy":"Hoy \u2192 690 Ma",q=A.vI(d,u.gkf()),p=y.p
q=B.a([B.am(t,t,t,new A.fS("Todas las eras",q.zX(e?24:29,1.15),!1,!1,t),!1,t,t,t,!1,t,!1,t,t,!0,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t)],p)
if(!e){x=s.Q
x.toString
q.push(B.u("690 millones de a\xf1os de evoluci\xf3n oce\xe1nica",t,1,C.aA,t,t,x.dh(C.b0.u(0.72),12.5),t,t,t,t))}q=B.aN(B.O(q,C.r,t,C.e,C.A,0,C.j),1)
x=B.bo(new A.b9I(e,r,s),t,"Cambiar orden cronol\xf3gico: actualmente "+r,48,t,!1,u.gaGs(),24,C.a5,t)
w=u.a.r
v=e?18:20
return B.ah(B.a([q,new A.D2(24,!1,x,t),new A.aeZ(w,v,t)],p),C.p,C.e,C.i,10,t)},
aTE(d,e,f,g,h){var x=this,w=null,v=f.a,u=v+g,t=f.c+g
return B.O(B.a([B.aN(new B.S(new B.N(u,4,t,0),new A.akQ(x.gkf(),C.c.d3(h,x.gkf()),h.length,x.gkf()===e,new A.b9P(x),w),w),48),B.aN(new A.ahO(h,e,x.gkf(),x.d,x.x,g+v,x.gaPu(),x.gaNp(),x.gaGG(),x.a.f,w),46),new B.S(new B.N(u,2,t,f.d+14),new A.aeO(h,e,x.gkf(),x.d,x.gaNj(),x.gaNk(),new A.b9Q(x),w),w)],y.p),C.y,w,C.e,C.i,0,C.j)},
b1R(d,e,f,g,a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null
if(i.d)x=D.pb
else{w=y.L
x=B.a3(new B.cq(D.pb,w),w.j("aB.E"))}v=A.te(i.gkf())
w=g.a+a0
u=g.c+a0
t=y.p
s=B.a([],t)
for(r=x.length,q=0;q<x.length;x.length===r||(0,B.p)(x),++q){p=x[q]
s.push(new A.I8(p.d,p===v,!0,new A.b9R(i,p),h))}s=B.d7(new A.V5(44,s,h),C.q,h,C.a_,h,h,h,h,!1,C.V)
r=i.d
o=r?"INICIO DEL RECORRIDO \xb7 HACE 690 MILLONES DE A\xd1OS":"PRESENTE \xb7 NUESTRO OC\xc9ANO HOY"
o=B.a([new A.Uv(o,r?D.i3:C.R,h)],t)
for(n=0;n<a1.length;n=j){r=B.a([],t)
if(n===0||A.te(a1[n])!==A.te(a1[n-1]))r.push(new A.arI(A.te(a1[n]),h))
if(n>0){m=A.bWH(a1[n-1],a1[n])
if(m!=null)r.push(new A.arK(m,h))}l=i.SM(a1[n])
k=a1[n]
j=n+1
r.push(new A.arJ(k,j,k===e,f,i.qF(k),new A.b9S(i,a1,n),new A.b9T(i,a1,n),l))
C.c.E(o,r)}o.push(C.bR)
r=i.d
l=r?"PRESENTE \xb7 AQU\xcd Y AHORA":"ORIGEN \xb7 HACE 690 MILLONES DE A\xd1OS"
o.push(new A.Uv(l,r?C.R:D.i3,h))
return B.O(B.a([new B.S(new B.N(w,10,u,6),s,h),B.aN(B.u4(C.eW,B.d7(B.O(o,C.y,h,C.e,C.i,0,C.j),C.q,i.x,C.a_,h,new B.N(w,12,u,g.d+24),h,h,!1,C.a2),new A.b9U()),1)],t),C.y,h,C.e,C.i,0,C.j)}}
A.akQ.prototype={
n(d){var x=this.c,w=A.te(x),v=B.z(d)
return B.bk(new A.blS(this,B.L(d,C.w,y.l).w.ax,C.f.ej(""+(this.d+1),2,"0"),w,v.ok,A.bUY(x)))}}
A.Cp.prototype={
n(d){var x=null,w=this.d
return new B.b2(new B.ag(w.u(0.16),x,x,B.aC(10),x,x,C.v),C.W,new B.S(D.abW,B.u(this.c,x,x,x,x,x,B.z(d).ok.ax.ia(w,10,0.8),x,x,x,x),x),x)}}
A.ahO.prototype={
n(d){return B.bk(new A.beh(this))}}
A.VU.prototype={
n(d){var x,w,v=this,u=null,t=B.z(d).ok,s=v.f,r=v.e,q=B.aY(u,B.bN(u,u,C.u,u,u,new B.ag(r,u,u,u,B.a([new B.dB(0,C.aJ,r.u(0.65),C.k,10)],y.V),u,C.aS),u,10,u,u,u,u,u,10),u,u,u,u,s-5,u)
r=B.u(v.c,u,u,u,u,u,t.ax.ia(r,9.5,1),u,u,u,u)
x=t.Q
x.toString
w=y.p
return new B.a7(78,u,B.aA(C.M,B.a([q,B.aY(u,B.O(B.a([r,B.u(v.d,u,u,u,u,u,x.dh(C.b0.u(0.72),11),u,u,u,u)],w),C.p,u,C.e,C.A,0,C.j),u,u,u,u,s+14,u)],w),C.q,C.Z,u),u)}}
A.ahN.prototype={
n(d){var x,w,v=null,u=B.z(d).ok,t=this.c,s=t.b,r=this.d,q=B.aY(v,B.b0a(0.7853981633974483,B.bN(v,v,C.u,v,v,new B.ag(C.bu,v,v,B.aC(2),B.a([new B.dB(0,C.aJ,C.bu.u(0.65),C.k,12)],y.V),v,C.v),v,12,v,v,v,v,v,12)),v,v,v,v,r-6,v),p=u.ax
p.toString
p=B.u("EXTINCI\xd3N",v,v,v,v,v,p.ia(C.bu.u(0.9),8.5,0.7),v,v,v,v)
x=u.Q
x.toString
w=y.p
return B.uj(new B.a7(58,v,B.aA(C.M,B.a([q,B.aY(v,B.O(B.a([p,B.u(s,v,v,v,v,v,x.yl(C.bu.u(0.72),C.cr,10),v,v,v,v)],w),C.p,v,C.e,C.A,0,C.j),v,v,v,v,r+14,v)],w),C.q,C.Z,v),v),v,t.c+" ("+s+")\n"+t.d,v,v,v,v)}}
A.ao4.prototype={
n(d){var x=this,w=null,v=x.c,u=A.te(v),t=B.L(d,C.w,y.l).w,s=B.z(d),r=C.f.ej(""+x.d,2,"0"),q=v.a,p=q==="hoy"?"Aqu\xed y ahora":"Hace "+A.KI(v.y)
return B.eg(B.cS(!1,!1,new B.a7(184,w,B.bo(new A.bnZ(x,x.x-x.w/2,u,s.ok,r,t.ax),new B.au(q,y.O),v.c+". "+p,44,x.y,x.f,x.Q,24,C.eh,w),w),w,w,w,w,!0,w,new A.bo_(x),w,w,w,!0),C.am,w,new A.bo0(x),w,w)}}
A.aeO.prototype={
n(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null
if(f.f)x=D.pb
else{w=y.L
x=B.a3(new B.cq(D.pb,w),w.j("aB.E"))}w=f.e
v=A.te(w)
u=y.p
t=B.a([],u)
for(s=x.length,r=w.a==="hoy",q=!r,p=0;p<x.length;x.length===s||(0,B.p)(x),++p){o=x[p]
n=q&&o===v
t.push(new A.I8(o.c+" \xb7 "+o.d,n,!1,new A.b4L(f,o),e))}t.push(new A.I8("Hoy",r,!1,f.w,e))
t=B.aN(B.d7(new A.V5(46,t,e),C.q,e,C.a_,e,e,e,e,!1,C.V),1)
s=B.a([],u)
for(r=f.c,q=r.length,n=f.d,m=y.l,p=0;p<r.length;r.length===q||(0,B.p)(r),++p){l=r[p]
if(l.a==="hoy")k="Aqu\xed y ahora"
else{k=l.y
k="Hace "+(k<1?A.f1(k*1e6,0)+" a\xf1os":A.f1(k,1)+" millones de a\xf1os")}j=B.L(d,C.w,m).w.ax?C.t:C.a9
i=l===w
h=i?16:6
g=new B.aX(3,3)
if(i)i=l.ay
else i=l===n?C.l:C.m.u(0.24)
s.push(B.uj(B.eG(C.a_,new B.S(D.abf,B.cV(e,C.u,e,e,C.I,new B.ag(i,e,e,new B.dM(g,g,g,g),e,e,C.v),j,e,6,e,e,e,h),e),C.aw,!1,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,new A.b4M(f,l),e,e,e,e,e),e,l.c+" \xb7 "+k,e,e,e,e))}return B.ah(B.a([t,new B.cn(!0,B.ah(s,C.p,C.e,C.A,5,e),e)],u),C.p,C.e,C.i,12,e)}}
A.V5.prototype={
n(d){var x=null,w=this.c
return new A.D2(w/2,!1,new B.S(C.fu,new B.a7(x,w,B.ah(this.d,C.y,C.e,C.A,0,x),x),x),x)}}
A.I8.prototype={
n(d){var x=this,w=x.e?44:46
return B.bo(new A.b4N(x),null,"Ir al cap\xedtulo "+x.c,w,null,x.d,x.f,23,C.eh,null)}}
A.Uv.prototype={
n(d){var x=null,w=this.d
return new B.S(D.aaA,B.ah(B.a([B.bN(x,x,C.u,x,x,new B.ag(w,x,x,x,B.a([new B.dB(0,C.aJ,w.u(0.6),C.k,8)],y.V),x,C.aS),x,8,x,x,x,x,x,8),B.aN(B.u(this.c,x,x,x,x,x,B.z(d).ok.ax.ia(w,10,0.9),x,x,x,x),1)],y.p),C.p,C.e,C.i,10,x),x)}}
A.arI.prototype={
n(d){var x=null,w=B.z(d).ok,v=this.c,u=v.f,t=y.p
return new B.S(D.aaJ,B.ah(B.a([B.bN(x,x,C.u,u.u(0.7),x,x,x,18,x,x,x,x,x,2),B.aN(B.c8(C.K,B.a([B.u(v.c+" \xb7 "+v.d.toUpperCase(),x,x,x,x,x,w.ax.ia(u,11,1),x,x,x,x),B.u(v.e,x,x,x,x,x,w.Q.dh(C.as,11),x,x,x,x)],t),C.b9,C.V,x,C.K,2,8),1)],t),C.p,C.e,C.i,10,x),x)}}
A.arK.prototype={
n(d){var x=null,w=B.z(d),v=B.b0a(0.7853981633974483,B.bN(x,x,C.u,x,x,new B.ag(C.bu,x,x,B.aC(2),B.a([new B.dB(0,C.aJ,C.bu.u(0.55),C.k,8)],y.V),x,C.v),x,10,x,x,x,x,x,10)),u=this.c
w=w.ok.ax
w.toString
return new B.S(D.abY,B.ah(B.a([v,B.aN(B.u(u.c+" \xb7 "+u.b,x,x,x,x,x,w.dh(C.bu.u(0.92),11),x,x,x,x),1)],y.p),C.p,C.e,C.i,12,x),x)}}
A.arJ.prototype={
n(d){var x,w,v,u,t,s=this,r=null,q=B.z(d),p=B.L(d,C.w,y.l).w,o=C.f.ej(""+s.d,2,"0"),n=s.c,m=A.bUY(n),l=B.d3(m,0,B.eQ(2,"count",y.q),B.af(m).c).fz(0),k=s.f?68:82
m=B.e1(0,B.cm(B.bN(r,r,C.u,C.m.u(0.16),r,r,r,r,r,r,r,r,r,1.5),r,r),r,0,0,0)
x=s.e
w=x?10:7
v=x?10:7
u=x?C.l:n.ay
t=y.p
w=B.aA(C.M,B.a([m,B.bN(r,r,C.u,r,r,new B.ag(u,r,r,r,x?B.a([new B.dB(0,C.aJ,C.R.u(0.7),C.k,8)],y.V):r,r,C.aS),r,v,r,r,r,r,r,w)],t),C.q,C.Z,r)
v=n.a
m=v==="hoy"?"Aqu\xed y ahora":"Hace "+A.KI(n.y)
return B.cS(!1,!1,new B.S(C.i9,new B.qk(B.ah(B.a([new B.a7(26,r,w,r),B.aN(B.bo(new A.bwb(s,p.ax,k,o,q.ok,l),new B.au(v,y.O),n.c+". "+m,44,s.r,x,s.x,20,C.eh,r),1)],t),C.y,C.e,C.i,0,r),r),r),r,r,r,r,!0,r,new A.bwc(s),r,r,r,!0)}}
A.aeZ.prototype={
n(d){var x=null
return new A.D2(24,!1,B.bo(new A.b5o(this),x,"Cerrar",48,x,!1,this.c,24,C.a5,x),x)}}
A.D2.prototype={
n(d){var x=null,w=B.aC(this.c),v=this.d,u=B.cz(v?D.a16:C.AA,1)
return B.ks(w,new B.b2(new B.ag(x,x,u,w,x,new B.co(C.a6,C.ab,C.n,v?D.ar5:C.pe,x,x),C.v),C.W,this.e,x))}}
A.a03.prototype={
Z(){var x=A.bRs()
x.e=D.aOx
return new A.a04(x,null,null)}}
A.a04.prototype={
aq(){var x,w=this
w.aM()
x=w.a.c
w.r=x.b
w.d.b=x
x=w.jg(w.gaFv())
w.e!==$&&B.aW()
w.e=x},
bf(){var x,w,v=this
v.bP()
if(!v.f){v.f=!0
x=v.c
x.toString
v.Hk(B.rY(x))}x=v.c
x.toString
if(B.L(x,C.w,y.l).w.ax){x=v.e
x===$&&B.b()
x=x.a!=null}else x=!1
if(x){x=v.e
x===$&&B.b()
x.bO()
x=v.a.c
v.r=x.b
w=v.d
w.b=x
w.S()}},
aO(d){var x,w,v=this
v.aV(d)
x=d.c
w=v.a.c
if(x.b===w.b&&x.a===w.a)return
x=v.c
x.toString
if(B.L(x,C.w,y.l).w.ax){x=v.a.c
v.r=x.b
w=v.d
w.b=x
w.S()}else{x=v.e
x===$&&B.b()
if(x.a==null)x.fO()}},
Hk(d){return this.aOr(d)},
aOr(d){var x=0,w=B.G(y.H),v,u=this,t,s
var $async$Hk=B.H(function(e,f){if(e===1)return B.D(f,w)
for(;;)switch(x){case 0:t=$.bTz
x=3
return B.t(t==null?$.bTz=A.aru(d):t,$async$Hk)
case 3:s=f
if(u.c==null||s==null){x=1
break}t=u.d
t.a=B.vq(s.a,s.b,s)
t.S()
case 1:return B.E(v,w)}})
return B.F($async$Hk,w)},
aFw(d){var x,w,v=this,u=v.a.c.b,t=v.r,s=u-t
if(Math.abs(s)<0.08){v.r=u
t=v.e
t===$&&B.b()
t.bO()}else v.r=t+s*0.14
t=v.d
t.f=d.a/1e6
x=v.a.c
w=v.r
t.b=new B.dT(C.b.q(x.a,-85,85),C.b.F(w+180,360)-180,C.h.q(1,1,24))
t.S()},
i(){var x=this.e
x===$&&B.b()
x.i()
this.d.i()
this.axs()},
n(d){var x=this.d
return new B.cA(B.bm(C.dj,null,null,new A.Sz(x,x),C.Q),null)}}
A.a16.prototype={
aq(){this.aM()
$.cw.cs$.a.P(0,this.gd9())},
i(){$.cw.cs$.a.N(0,this.gd9())
this.ah()}}
A.a1R.prototype={
i(){var x=this,w=x.aP$
if(w!=null)w.U(x.gdf())
x.aP$=null
x.ah()},
bt(){this.bV()
this.bR()
this.dg()}}
A.F2.prototype={
n(d){return B.f4(this.c,null,$.bYP())}}
A.aGe.prototype={
axK(a2,a3,a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null,a1=a5.r
a1.toString
x=Math.ceil(Math.max(0.45,3*Math.max(a3.a,a3.b))*a1*a4)
w=B.a([],y.eg)
for(v=a2.length,u=d.a,t=2*x,s=0,r=0,q=0,p=0,o=0;o<a2.length;a2.length===v||(0,B.p)(a2),++o,s=h){n=a2[o]
m=n.a
l=new B.eb(new B.d4(n.b,a0,a0,C.am,a0,a0,a0,a0,a0,a0,a5),C.ai,C.a0,new B.fT(1),a0,a0,a0,a0,C.aq,a0)
l.cY()
w.push(l)
n=C.b.F(m.a*a4,1)
k=C.b.F(m.b*a4,1)
j=C.b.bZ(l.b.c*a4)+1+t
i=C.b.bZ(l.b.a.c.gb1()*a4)+1+t
if(s>0&&s+j>2048){r+=q
s=0
q=0}h=s+j
n=-(x+n)/a4
k=-(x+k)/a4
g=l.b
u.push(new B.amu(new B.i(s,r,h,r+i),new B.B(g.c,g.a.c.gb1()),new B.i(n,k,n+j/a4,k+i/a4)))
q=Math.max(q,i)
p=Math.max(p,h)}f=new A.aGg(d,a4,w)
e=new B.B(p,r+q)
v=A.bOY(e,f)
d.b!==$&&B.aW()
d.b=v
a1=A.bOY(e.a4(0,0.25),new A.aGf(e,a3,a1,a4,f))
d.c!==$&&B.aW()
d.c=a1
for(a1=w.length,o=0;o<w.length;w.length===a1||(0,B.p)(w),++o)w[o].i()},
N8(d,e,f,g){var x,w,v,u,t,s,r,q={}
q.a=null
x=this.a[e]
w=x.a
q.a=x.c
q=new A.aGh(q,d)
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
A.OV.prototype={
SL(){var x=this
if(x.y||x.z)return
x.y=!0
$.cb.ok$.push(new A.aJg(x))},
i(){this.z=!0
this.bx()}}
A.n5.prototype={
aY(d){var x=new A.X7(this.e,null,new B.bi(),B.aE())
x.aX()
x.sbc(null)
return x},
b8(d,e){var x=this.e
y.gP.a(e).sb3f(x)
return x}}
A.X7.prototype={
sb3f(d){var x=this,w=x.K
if(d===w)return
if(w.x.N(0,x))w.SL()
x.K=d
x.aU()},
a0(d,e){var x
this.hA(d,e)
x=this.K
x.x.P(0,this)
x.SL()},
aG(){var x=this.K
if(x.x.N(0,this))x.SL()
this.ls()}}
A.a7k.prototype={
an7(){var x,w,v=this,u=v.f
if(u.length===0||v.ay)return
if(v.at!=null){x=v.ax
w=C.c.gc0(u).at
w.toString
w=x!==w
x=w}else x=!0
if(x)v.at=v.aNm(C.c.gc0(u))
v.ay=v.at!=null
$.a9.ok$.push(new A.aJj(v))},
aNm(d){var x,w,v,u,t,s,r,q,p,o=d.at
o.toString
if(o<=0)return null
x=d.ax
x.toString
w=o+x/2
o=d.Q
o.toString
v=o+x
for(o=this.as,x=o.length,u=null,t=null,s=0,r=0;r<o.length;o.length===x||(0,B.p)(o),++r){q=o[r]
p=this.VG(q,d)
if(p==null)continue
if(p<w){if(p>=s){s=p
u=q}}else if(p<v){v=p
t=q}}return new B.am9(t,u,(w-s)/(v-s))},
VG(d,e){var x,w=$.a9.aA$.x.h(0,d),v=w==null?null:w.gad()
if(v==null)return null
x=B.wL(v)
x.toString
w=e.at
w.toString
return w+v.b9(x).a1_().a[1]},
aW9(d,e,f){var x,w,v,u,t,s,r,q=this
if(!q.ay)return
q.ay=!1
x=q.at
w=x.b
v=x.a
u=x.c
t=w==null?0:q.VG(w,d)
if(v==null){s=d.ax
s.toString
r=f+s}else r=q.VG(v,d)
if(t==null||r==null)return
s=d.ax
s.toString
q.ax=d.at=C.b.q(t+(r-t)*u-s/2,e,f)
$.a9.ok$.push(new A.aJi(q))},
L4(d,e,f){var x=$.aj()
x=new A.aii(this,C.iM,d,e,!0,null,new B.b_(!1,x,y.d_),x)
x.Gs(e,null,!0,f,d)
x.Gt(e,null,0,!0,f,d)
return x}}
A.aii.prototype={
p8(d,e){this.T.aW9(this,d,e)
return this.a30(d,e)}}
A.bmC.prototype={
bec(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=$.o(),h=B.a([],y.v)
for(x=j.a,w=x.length,v=0,u=0,t=0,s=0,r="";j.ace();){q=j.b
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
q=p}else if(r.length===0||r==="Z"||r==="z")throw B.v(B.cX("N\xfamero sin orden",x,q))
m=r.charCodeAt(0)>=97
l=m?v:0
k=m?u:0
if("M"===r||"m"===r){v=l+j.nD()
u=k+j.nD()
h.push(new B.ar(v,u))
r=m?"l":"L"
s=u
t=v
continue}if("L"===r||"l"===r){v=l+j.nD()
u=k+j.nD()
h.push(new B.a8(v,u))
continue}if("C"===r||"c"===r){q=j.nD()
p=j.nD()
o=j.nD()
n=j.nD()
v=l+j.nD()
u=k+j.nD()
h.push(new B.cR(l+q,k+p,l+o,k+n,v,u))
continue}if("Z"===r||"z"===r){h.push(new B.bG())
u=s
v=t
continue}throw B.v(B.cX("Orden desconocida: "+r,x,q-1))}return new B.ac(i.r,C.o,null,null,h)},
glx(){var x=this.b,w=this.a
return x<w.length?w.charCodeAt(x):0},
gazL(){return this.glx()>=48&&this.glx()<=57},
ace(){var x,w,v,u=this.a,t=u.length
for(;;){x=this.b
w=x<t
v=!0
if((w?u.charCodeAt(x):0)!==32)if((w?u.charCodeAt(x):0)!==44)if((w?u.charCodeAt(x):0)>=9)v=(w?u.charCodeAt(x):0)<=13
else v=!1
if(!v)break
this.b=x+1}return w},
nD(){var x,w,v,u,t,s,r,q,p,o=this,n={}
o.ace()
x=o.b
w=o.glx()
if(o.glx()===43||o.glx()===45)++o.b
n.a=n.b=0
v=new A.bmD(n,o)
u=o.a
t=u.length
for(;;){s=o.b
r=s<t
if((r?u.charCodeAt(s):0)>=48)s=(r?u.charCodeAt(s):0)<=57
else s=!1
if(!s)break
v.$0()}q=0
if(o.glx()===46){++o.b
for(;;){s=o.b
r=s<t
if((r?u.charCodeAt(s):0)>=48)s=(r?u.charCodeAt(s):0)<=57
else s=!1
if(!s)break
v.$0();++q}}if(n.a===0)throw B.v(B.cX("Falta un n\xfamero",u,x))
p=o.aFO()-q
if(p<0)n.b=n.b/Math.pow(10,-p)
if(p>0)n.b=n.b*Math.pow(10,p)
u=n.b
return w===45?-u:u},
aFO(){var x,w,v,u,t,s,r,q=this
if(q.glx()!==101&&q.glx()!==69)return 0;++q.b
x=q.glx()
if(q.glx()===43||q.glx()===45)++q.b
if(!q.gazL())throw B.v(B.cX("Exponente sin cifras",q.a,q.b))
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
A.ab_.prototype={
n(d){var x=null
return B.aA(C.G,B.a([new B.cA(B.bm(x,x,x,new A.arW(this.c,this.e,x),C.Q),x),new B.hv(new A.aVL(this),1.3,x)],y.p),C.q,C.aj,x)}}
A.arW.prototype={
a0(d,e){var x,w,v,u,t,s=this,r=null,q=s.b,p=q.length>=3,o=r,n=r
if(p){x=q[0]
o=q[1]
n=q[2]}else x=r
if(!p)throw B.v(B.aK("Pattern matching error"))
p=e.a
w=e.b
v=0+p
u=0+w
d.a.clipRect(B.bb(new B.i(0,0,v,u)),$.df()[1],!0)
$.o()
t=B.n()
t.sae(B.bv(C.k,new B.c(0,w),B.a([x,o,n,D.A4],y.W),D.vv,C.n,r))
d.ba(new B.i(0,0,v,u),t)
s.aXB(d,e)
s.aT4(d,p,s.c*1.3)},
aXB(d,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this.c*0.46,f=a0.b,e=f-g
for(x=B.bc(D.ay6,0,y.ga),w=J.a4(x.a),x=x.b,v=new B.b7(w,x),u=d.a,t=a0.a+8,s=y.v;v.p();){r=v.c
r=r>=0?new B.j(x+r,w.gC()):B.Y(B.az())
q=r.a
p=r.b
o=p.a
n=p.c
r=$.o()
m=B.a([],s)
l=new B.ac(r.r,C.o,null,null,m)
m.push(new B.ar(0,f))
for(r=q*2,k=0;k<t;k+=8){j=k*n
j=new B.a8(k,e+g*(o+0.07*Math.sin(j+r)+0.035*Math.sin(j*3.1+q)))
m.push(j)
i=l.f
if(i!=null)j.au(i)
j=l.e
if(j!=null)j.a.delete()
l.e=null}r=new B.a8(t,f)
m.push(r)
m=l.f
if(m!=null)r.au(m)
r=l.e
if(r!=null)r.a.delete()
l.e=null
$.o()
r=new B.b1(C.L,C.O,C.S,C.T,C.N)
r.r=C.rS.u(p.b).gl()
h=r.Y()
r=l.e
u.drawPath((r==null?l.e=new B.c7(l.gbr().a.snapshot()):r).a,h)
h.delete()}},
aT4(a1,a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=Math.cos(0.19198621771937624),h=Math.sin(0.19198621771937624),g=B.a([],y.n),f=y.Z,e=B.a([],f),d=B.a([],f),a0=a2*i+a3*h
for(x=0;x<a0;x+=210)for(w=0;w<5;++w){v=D.Eo[w].a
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
C.c.E(d,B.a([n,v,m,v,m,n+3],f))}}f=new Float32Array(B.dt(g))
v=new Int32Array(B.dt(e))
m=new Uint16Array(B.dt(d))
$.o()
j=B.jw(C.cY,f,v,m,null)
a1.f9(j,C.d0,B.n())
j.i()},
aW(d){return d.b!==this.b||d.c!==this.c}}
A.apE.prototype={
a0(d,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=a0.a
if(e!==f.e){f.e=e
e=B.a([],y.e)
for(x=0;x<2;++x)e.push(f.aXA(D.EL[x].c))
f.f=e}e=f.c
if(e.f.length!==0){e=e.gbb().at
e.toString
w=e}else w=0
for(e=B.bc(D.EL,0,y.gY),v=J.a4(e.a),e=e.b,u=new B.b7(v,e),t=d.a,s=f.b;u.p();){r=u.c
r=r>=0?new B.j(e+r,v.gC()):B.Y(B.az())
q=r.a
p=r.b
o=p.c
n=p.b
m=s.gl()*p.a
for(r=o.a,l=o.b,x=0;x<3;++x){k=D.asS[x].a
j=k[0]
i=k[1]
h=k[2]
k=C.b.F(j.a+m*k[3],r)
g=C.b.F(j.b+m-w,l)
J.al(t.save())
t.translate(k-r,w+g-l)
g=f.f[q]
$.o()
k=new B.b1(C.L,C.O,C.S,C.T,C.N)
k.r=C.l.u(n*h).gl()
k.d=C.a3
k.c=i*2
d.Dm(D.aFW,g,k)
t.restore()}}},
aXA(d){var x,w,v,u,t,s,r=y.n,q=B.a([],r)
for(x=d.b,w=this.d+x*2,v=d.a,u=v*2,t=0;t<w;t+=x)for(s=0;s<this.e+u;s+=v)C.c.E(q,B.a([s,t],r))
return new Float32Array(B.dt(q))},
aW(d){return d.d!==this.d||d.c!==this.c||d.b!==this.b}}
A.ab2.prototype={
aY(d){var x=new A.a_5(this,new B.bi(),B.aE())
x.aX()
return x},
b8(d,e){y.ec.a(e)
e.B=this
e.aU()
return e}}
A.a_5.prototype={
gjt(){return!0},
cP(d){return new B.B(B.R(1/0,d.a,d.b),B.R(1/0,d.c,d.d))},
a0(b1,b2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8=this,a9="RenderBox was not laid out: ",b0=B.a([],y.x)
for(x=a8.B.r,w=x.length,v=0;v<x.length;x.length===w||(0,B.p)(x),++v){u=x[v]
t=$.a9.aA$.x.h(0,u)
s=t==null?null:t.gad()
if(s instanceof B.Q){t=B.c6(s.b9(a8),C.k)
r=s.fy
if(r==null)r=B.Y(B.aK(a9+B.W(s).m(0)+"#"+B.bX(s)))
q=t.a
t=t.b
b0.push(new B.i(q,t,q+r.a,t+r.b))}}if(b0.length===0)return
p=a8.B
o=p.d
n=B.a([],y.n)
x=y.Z
m=B.a([],x)
l=B.a([],x)
w=b2.a
t=b2.b
r=p.e*1.3
q=B.af(o)
k=q.c
q=q.j("eC<1>")
j=y.G
i=1
h=0
for(;;){if(i>0){g=a8.fy
g=h<(g==null?B.Y(B.aK(a9+B.W(a8).m(0)+"#"+B.bX(a8))):g).b}else g=!1
if(!g)break
g=a8.fy
f=C.b.q(h/(g==null?B.Y(B.aK(a9+B.W(a8).m(0)+"#"+B.bX(a8))):g).b,0,1)
if(f<0.34)e=0
else e=f<0.72?1:2
g=new B.eC(o,0,3,q)
g.k9(o,0,3,k)
g=B.a3(g,j)
g.push(D.A4)
d=g[e]
a0=e+1
g=g[a0]
a1=D.vv[e]
a1=B.I(d,g,(f-a1)/(D.vv[a0]-a1))
a1.toString
a2=C.b.q(1-h/r,0,1)
a1=B.I(a1,C.l,C.c.ga6(D.Eo).a[2]*a2)
a1.toString
i=a8.b1P(a1)
for(g=h!==0,d=t+h,a3=0;a3<=20;++a3){a0=a8.fy
a4=(a0==null?B.Y(B.aK(a9+B.W(a8).m(0)+"#"+B.bX(a8))):a0).a*a3/20
a5=m.length
n.push(w+a4)
n.push(d)
m.push(o[2].u(i*a8.aXC(b0,a4,h)).R())
if(!g||a3===0)continue
a6=a5-20-1
a0=a5-1
C.c.E(l,B.a([a6-1,a6,a0,a6,a0,a5],x))}h+=36}b0=new Float32Array(B.dt(n))
x=new Int32Array(B.dt(m))
w=new Uint16Array(B.dt(l))
$.o()
a7=B.jw(C.cY,b0,x,w,null)
b1.gc1().f9(a7,C.d0,B.n())
a7.i()},
aXC(d,e,f){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.B.f
for(x=d.length,w=1,v=0;v<d.length;d.length===x||(0,B.p)(d),++v){u=d[v]
t=n.fy
if(t==null)t=B.Y(B.aK("RenderBox was not laid out: "+B.W(n).m(0)+"#"+B.bX(n)))
s=u.c
r=t.a-s<m?0:e-s
q=Math.max(u.b-f,f-u.d)
p=1-Math.pow(C.b.q(r/m,0,1),2)
o=1-Math.pow(C.b.q(q/m,0,1),2)
w*=1-p*p*(o*o)}return 1-w},
b1P(d){var x,w,v,u,t,s=this.B.d[2],r=(C.m.rd()+0.05)/4.5,q=new A.br4(d,s)
if(q.$1(0)<=r)return 0
for(x=0,w=1,v=0;v<8;++v){u=(x+w)/2
t=q.$1(u)>r?new B.j(u,w):new B.j(x,u)
x=t.a
w=t.b}return w*0.56}}
A.ab3.prototype={
n(d){return new A.VB(this,new B.au(this.c.a,y.O))}}
A.VB.prototype={
Z(){return A.c9f()}}
A.VC.prototype={
gabh(){var x,w,v,u,t,s=this,r=s.d
if(r===$){x=B.J(y.aU,y.U)
for(w=y.z,v=0;v<4;++v)x.v(0,D.vc[v],new B.bj(null,w))
for(u=s.a.c.c.p3,t=u.length,v=0;v<u.length;u.length===t||(0,B.p)(u),++v)x.v(0,u[v],new B.bj(null,w))
s.d!==$&&B.ai()
s.d=x
r=x}return r},
ga6X(){var x,w,v,u,t,s=this,r=s.f
if(r===$){x=B.J(y.T,y.U)
for(w=s.a.c.c.p3,v=w.length,u=y.z,t=0;t<w.length;w.length===v||(0,B.p)(w),++t)x.v(0,w[t],new B.bj(null,u))
s.f!==$&&B.ai()
s.f=x
r=x}return r},
gC9(){var x,w,v,u=this,t=u.r
if(t===$){x=u.gabh()
x=B.a3(new B.ay(x,B.K(x).j("ay<2>")),y.U)
w=u.ga6X()
C.c.E(x,new B.ay(w,B.K(w).j("ay<2>")))
v=A.bPv(x)
u.r!==$&&B.ai()
u.r=v
t=v}return t},
aq(){var x=this
x.aM()
x.gC9().a_(x.gaXD())
$.a9.ok$.push(new A.b71(x))},
aO(d){var x,w,v
this.aV(d)
x=d.c.f
w=x.a
w=x.b.aQ(new B.i(0,0,0+w.a,0+w.b))
x=this.a.c.f
v=x.a
v=x.b.aQ(new B.i(0,0,0+v.a,0+v.b))
if(w.c-w.a!==v.c-v.a)this.gC9().an7()},
aXE(){var x,w=this,v=w.gC9().gbb().at
v.toString
x=v>16
if(x===w.w)return
w.w=x
w.a.c.w.$1(x)},
i(){this.gC9().i()
this.ah()},
n(d){var x,w,v,u,t,s,r=this,q=null,p=r.a.c,o=p.c,n=p.f,m=d.al(y.w).f.a.CW,l=n.a,k=l.b,j=C.c.gX(m),i=r.gC9(),h=B.e1(0,new A.ab_(m,i,k,q),q,0,0,0),g=B.b6(l)===C.E?200:400,f=r.e,e=B.a3(new B.ay(f,B.K(f).j("ay<2>")),y.U)
g=B.e1(0,new A.ab2(m,k,g,e,q),q,0,0,0)
e=n.ghy()
x=n.ghy()
l=B.b6(l)===C.E||B.b6(l)===C.z?78:104
w=y.p
l=B.a([new B.a7(q,e.b-Math.min(x.b,l),q,q)],w)
for(v=0;v<4;++v){u=D.vc[v]
t=A.caK(o,u)
if(t!=null){e=r.gabh()
x=e.h(0,u)
l.push(new A.asm(t,r.a.c,e,r.ga6X(),f,x))}}s=r.a.c.d
if(s!=null)l.push(B.cm(B.bN(q,s,C.u,q,D.Up,q,q,q,q,q,C.lM,q,q,q),q,q))
l.push(new B.a7(q,k*0.34,q,q))
return B.hH(new A.F2(B.d7(new B.cA(B.aA(C.G,B.a([h,g,B.O(l,C.y,q,C.e,C.i,0,C.j)],w),C.q,C.Z,q),q),C.q,i,C.a_,q,q,C.rJ,q,!1,C.a2),q),j,!0)}}
A.bxH.prototype={}
A.asm.prototype={
n(c2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=this,b0=null,b1=a9.d,b2=b1.f,b3=b2.a,b4=B.b6(b3)===C.E,b5=b2.b,b6=b3.a,b7=b3.b,b8=0+b6,b9=0+b7,c0=b5.aQ(new B.i(0,0,b8,b9)),c1=b2.ghy()
if(B.b6(b3)===C.E){x=b5.aQ(new B.i(0,0,b8,b9))
w=b2.gcZ()
b9=b5.aQ(new B.i(0,0,b8,b9))
v=new B.YD(x.a+w,Math.min(620,b9.c-b9.a-2*b2.gcZ()))}else{x=b5.aQ(new B.i(0,0,b8,b9))
w=b2.gcZ()
b9=b5.aQ(new B.i(0,0,b8,b9))
v=new B.YD(x.a+w,Math.min(420,(b9.c-b9.a)*0.38))}b5=a9.c
u=b5.c
b8=B.ao(c2,C.C)
b8=b8==null?b0:b8.gaj()
t=(b8==null?C.x:b8).a3(17)/17
s=b6-c1.geh()
r=b4||s<=400?1:C.b.q(Math.max(2,C.b.b6(s,340)),1,Math.max(1,u.length))
q=s/r
p=b4?41:75
b6=B.a([],y.n)
for(o=0;o<r;++o)b6.push(C.h.F(o,2)*90)
b8=B.a([],y.e8)
for(b9=y.gf,o=0;o<r;++o)b8.push(B.a([],b9))
for(b9=B.bc(u,0,y.T),x=J.a4(b9.a),b9=b9.b,w=new B.b7(x,b9),n=43*t,m=128*t,b1=b1.e.b,l=q-26,k=c0.c-c0.a,j=(k-60)*0.88;w.p();){i=w.c
i=i>=0?new B.j(b9+i,x.gC()):B.Y(B.az())
h=i.a
g=i.b
i=b4?j:l
f=B.b6(b3)===C.E
e=b1.h(0,g.z)
e.toString
d=A.au0(g,e,1)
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
a3=C.c.d3(b6,C.c.bG(b6,C.d1))
b6[a3]=b6[a3]+(e+n+p)
a4=b8[a3]
a5=Math.min(q,Math.max(i,m))
a6=b4?C.h.F(h,2):C.b.F(h*0.618+0.2,1)
a4.push(new B.amV([g,new B.B(i,e),a6,h,a5]))}a3=new A.bxJ(a9,p)
b1=b2.ghy()
b3=B.b6(b3)===C.E||B.b6(b3)===C.z?78:104
a7=Math.min(b1.b,b3)
b3=b5.b
b1=b3==null?b0:b3.c.length!==0
b3=a9.r.h(0,b5.a)
a8=new A.ask(b5,C.b.q(k*0.046,32,56),b3)
b3=u.length===0
b5=b3?0.3:0.62
b6=c1.a
if(b4){b9=b3?90:20
if(b3)b1=0
else b1=b1===!0?13:26
b3=B.a([new B.bd(C.aD,b0,b0,new B.a7(v.b,b0,a8,b0),b0)],y.p)
C.c.E(b3,new B.as(b8,a3,y.dZ))
b1=new B.S(new B.N(b6,a7,c1.c,b9),B.O(b3,C.y,b0,C.e,C.i,b1,C.j),b0)}else{b1=B.a([B.bN(C.aD,new B.a7(v.b,b0,a8,b0),C.u,b0,b0,b0,b0,b0,b0,b0,new B.N(v.a,a7,0,90),b0,b0,b6)],y.p)
for(b3=B.bc(b8,0,y.al),b6=J.a4(b3.a),b3=b3.b,b8=new B.b7(b6,b3),b9=a7-8;b8.p();){x=b8.c
x=x>=0?new B.j(b3+x,b6.gC()):B.Y(B.az())
w=C.h.F(x.a,2)
b1.push(B.bN(b0,a3.$1(x.b),C.u,b0,b0,b0,b0,b0,b0,b0,new B.N(0,b9+w*90,0,20),b0,b0,q))}b1=B.ah(b1,C.r,C.e,C.i,0,b0)}return new B.bn(new B.a6(0,1/0,b7*b5,1/0),b1,b0)}}
A.ask.prototype={
n(d){var x,w,v,u,t=null,s=d.al(y.w).f,r=this.c,q=D.azW.h(0,r.a)
q.toString
x=y.p
q=B.a([B.am(t,t,t,new A.fS(q,s.w2(this.d).f7(C.m,D.avF),!1,!0,t),!1,t,t,t,!1,t,!1,t,t,!0,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t)],x)
w=r.b
if(w instanceof A.ze){v=w.b
u=w.c
C.c.E(q,B.a([C.bR,B.u(v,t,t,t,t,t,s.zS(16),t,t,t,t),new A.xg(u,C.m,t)],x))}return E.MA(B.O(q,C.r,t,C.e,C.A,0,C.j),D.b0y,t)}}
A.aq_.prototype={
n(d){var x,w,v,u,t,s=null,r={}
r.a=r.b=r.c=r.d=null
x=this.c.a
r.d=x[3]
w=r.c=x[0]
r.b=x[1]
r.a=x[4]
v=d.al(y.w).f
x=this.d.e.b.h(0,w.z)
x.toString
u=A.a2g(w.ax)
t=B.bo(new A.btg(r,u,v,x),s,w.c+", "+u,44,s,!1,new A.bth(r,this),16,C.a5,s)
if(B.L(d,C.w,y.l).w.ax)return t
return new B.hv(new A.bti(r,t),1.3,s)}}
A.ahD.prototype={
aY(d){var x=new A.ahE(this.e,null,new B.bi(),B.aE())
x.aX()
x.sbc(null)
return x},
b8(d,e){var x=this.e
e.sbaN(x)
return x}}
A.ahE.prototype={
sbaN(d){if(d===this.K)return
this.K=d
this.aU()},
a0(d,e){var x,w,v,u,t=this
if(t.K){x=d.gc1()
w=t.gG()
v=e.a
u=e.b
x.dG(new B.i(v,u,v+w.a,u+w.b).bv(21),$.c_m())
t.hA(d,e)
d.gc1().a.restore()}t.hA(d,e)}}
A.I3.prototype={
aY(d){var x=new A.adF(this.e,this.f,this.r,null,new B.bi(),B.aE())
x.aX()
x.sbc(null)
return x},
b8(d,e){e.sari(this.e)
e.ac=this.f
e.aK=this.r
return e}}
A.adF.prototype={
sari(d){var x=this,w=x.K
if(d===w)return
if(x.y!=null)w.U(x.gds())
x.K=d
if(x.y!=null)d.a_(x.gds())
x.aU()},
gVh(){var x=C.b.F((this.K.gl()+this.aK)/this.ac,2),w=B.eV(D.aDJ,D.aCi,C.dX.ar(x>1?2-x:x))
w.toString
return w},
aN(d){this.oK(d)
this.K.a_(this.gds())},
aG(){this.K.U(this.gds())
this.ls()},
a0(d,e){return this.hA(d,e.W(0,this.gVh()))},
dA(d,e){var x=this.gVh()
e.ev(x.a,x.b,0,1)},
dq(d,e){return d.kW(new A.b1Q(this),this.gVh(),e)}}
A.abC.prototype={
n(d){var x,w,v,u,t,s,r=this,q=null,p=d.al(y.w).f,o=B.b6(r.e.a)===C.E,n=B.a([],y.b)
for(x=r.c.p3,w=x.length,v=r.d.b,u=0;u<x.length;x.length===w||(0,B.p)(x),++u){t=x[u]
if(t.ax!=null&&v.h(0,t.z)!=null)n.push(t)}C.c.cc(n,new A.aYn())
w=B.a([],y.s)
for(v=x.length,u=0;u<x.length;x.length===v||(0,B.p)(x),++u){t=x[u]
if(t.ax==null)w.push(t.c)}if(o)s=0
else{x=B.ao(d,C.C)
x=x==null?q:x.gaj()
s=170*C.b.q((x==null?C.x:x).a3(10),10,17)/10}x=B.aC(22)
v=o?C.BP:D.abt
return new B.b2(new B.ag(q,q,q,x,q,new B.co(C.a6,C.ab,C.n,p.a.CW,C.fC,q),C.v),C.W,new B.S(v,B.bk(new A.aYo(r,o,s,n,w,p)),q),q)}}
A.aoc.prototype={
n(d){var x,w,v,u,t=this,s=null,r=d.al(y.w).f,q=t.w,p=q==null,o=t.c,n=o.ax,m=p?A.f1(n,2)+" m":A.a2g(n)
n=o.c
x=y.p
w=B.O(B.a([new A.fS(n,r.OI(18,C.al).en(D.EM),!1,!1,s),B.u(m,s,s,s,s,s,r.q2(13,D.Zx).en(D.EM),s,s,s,s)],x),C.r,s,C.e,C.A,0,C.j)
v=new A.pC(o,t.d,t.e,s)
o=t.f
u=new A.box(t,o===0?B.O(B.a([w,v],x),C.r,s,C.e,C.A,4,C.j):B.ah(B.a([new B.a7(o,s,w,s),v],x),C.p,C.e,C.i,16,s))
A:{if(!p){q=B.bo(new A.bov(u),s,n+", "+m,44,s,!1,q,8,C.a5,s)
break A}q=u.$1(!1)
q=new B.k9(q,s)
break A}return q}}
A.a3d.prototype={
n(d){var x,w,v,u,t,s,r=null,q=this.c,p=q.ax,o=this.d.b,n=o.h(0,q.z),m=o.h(0,"humano")
if(p==null||n==null||m==null)return C.a4
x=p<0.25
w=x?"junto a una moneda de 1 \u20ac":"junto a una persona"
o=d.al(y.D)
if(o==null)o=C.dt
v=o.w.bn(d.al(y.w).f.oB(13,D.ZL,C.bn))
u=A.au0(q,n,p)
t=x?D.aX5:A.au0(D.nz,m,1.75)
q=B.ao(d,C.C)
q=q==null?r:q.gaj()
s=A.aup(w,v,1/0,q==null?C.x:q,!1).a.a
return B.am(r,r,r,new B.cn(!0,B.bk(new A.awu(this,s<=170,u,t,w,v,x,m,n,s)),r),!0,r,r,r,!1,r,!1,r,r,r,r,r,r,r,!0,r,r,r,r,"Tama\xf1o comparado, "+w,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},
a3A(d){return new B.B(d.a/0.96,d.b/0.94)}}
A.af_.prototype={
n(d){var x=this.c
return B.hB(new B.b2(D.UO,C.W,B.cm(B.hB(D.a9a,x*0.7),null,null),null),x)}}
A.xf.prototype={
Z(){return new A.app(new B.bj(null,y.z))},
i7(d,e){return this.d.$2(d,e)}}
A.app.prototype={
afm(d){var x,w=this,v=Math.max(d.gfv()-d.glb(),0)>1,u=Math.max(d.gla()-d.gfv(),0)>1,t=d.b
t.toString
x=t>1
if(v!==w.e||u!==w.f||x!==w.r)w.O(new A.brN(w,v,u,x))
return!0},
n(d){var x,w=this
w.a.toString
x=new B.eh(new A.brO(w),new B.eh(new A.brP(w),B.tZ(B.je(d).Xt(B.oz(C.vt,y.B),!1),B.bk(new A.brQ(w,!1))),null,y.bT),w.d,y.c)
if(!w.r)return x
return B.u4(C.eW,x,new A.brR(w,!1,new A.brS()))}}
A.j4.prototype={
V(){return"Chapter."+this.b}}
A.a3B.prototype={
n(d){var x,w,v,u,t,s,r=this,q=null,p=r.f,o=p.a,n=p.b.aQ(new B.i(0,0,0+o.a,0+o.b)),m=n.c-n.a
p=C.b.q((n.d-n.b)*0.11,54,110)
x=r.c
A:{if(D.lc===x){w=d.al(y.w).f
v=r.d
u=B.am(q,q,q,new A.fS(v.b,w.NL(C.b.q(m*0.056,42,76),0.98),!1,!0,q),!1,q,q,q,!1,q,!1,q,q,!0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
t=B.u(v.d,q,q,q,q,q,w.oB(15,w.a.ay,C.bn),q,q,q,q)
v=B.a([u,C.cH,t,C.bf,new A.fS(v.e,w.zX(B.b6(o)===C.E?21:25,1.22),!1,!1,q),C.cj,new A.mh(new A.hJ(v.f,q,q,D.eB),q),new A.VD(v.r,r.r===C.Y,r.w)],y.p)
o=v
break A}if(D.rD===x){o=r.b_8(d)
break A}w=d.al(y.w).f
n=r.b_7()
s=n.b
o=B.a([B.am(q,q,q,new A.fS(n.a,w.NL(C.b.q(m*0.03,28,40),1.05),!1,!0,q),!1,q,q,q,!1,q,!1,q,q,!0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),C.bB],y.p)
if(s.length===0)o.push(D.aB_)
else C.c.E(o,s)
break A}return new B.S(new B.N(0,0,0,p),B.O(o,C.r,q,C.e,C.i,0,C.j),q)},
b_7(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0=new A.axr(),a1=e.c
if(D.eo===a1){x=e.d
w=x.fr.e
v=w==null
u=v?d:w.a
x=B.a3(a0.$1(x.fx),y.k)
if(!v&&u!=null)x.push(new A.mh(new A.hJ(w.d,"El d\xeda duraba "+A.f1(u,1)+" horas",d,w.e),d))
return new B.j("El mapa",x)}if(D.ep===a1){x=e.d
t=x.fr
s=t.b
v=B.a([],y._)
r=A.by2("Temperatura media",t.a,15,D.aMB,A.cfs())
if(r!=null)v.push(r)
r=s==null?d:s.c
r=A.by2("CO\u2082 en el aire",s,425,new B.j(0,Math.max(3000,(r==null?0:r)*1.05)),A.cfp())
if(r!=null)v.push(r)
r=A.by2("Ox\xedgeno en el aire",t.c,20.9,D.aGV,A.cfq())
if(r!=null)v.push(r)
v=B.a([new A.UO(v,d)],y.p)
C.c.E(v,a0.$1(x.go))
v.push(new A.mh(new A.hJ(x.gyQ()?"Los colores sobre el mar son la temperatura media del a\xf1o, la del aire en superficie, seg\xfan un modelo: Scotese y otros, 2021.":"Para esta \xe9poca no hay un mapa de la temperatura del aire, y por eso el globo no la pinta.",d,d,D.eB),d))
return new B.j("El aire y el calor",v)}if(D.fh===a1){x=B.a([],y.p)
v=e.d
t=v.k4
if(t instanceof A.hJ)x.push(new A.mh(new A.hJ(t.a,d,d,t.d),d))
q=A.by2("Nivel del mar",v.fr.d,0,D.aMv,A.cfr())
if(q!=null)x.push(new A.UO(B.a([q],y._),d))
return new B.j("El hielo y la altura del mar",x)}if(D.dK===a1){x=e.d
v=B.a3(a0.$1(x.fy),y.k)
p=x.ok
o=d
n=d
r=!1
if(p instanceof A.hJ){m=p.b
o=p.a
n=p.d
x=D.aUg.A(0,x.a)}else{x=r
m=d}if(x){x=B.a([],y.p)
if(m!=null)x.push(new A.D_(m,d))
x.push(new A.mh(new A.hJ(o,d,d,n),d))
C.c.E(v,x)}return new B.j("El mar por dentro",v)}if(D.eY===a1){x=e.d
v=x.k1
r=v.length===0?"Lo verde":"Lo verde y la tierra firme"
x=B.a3(a0.$1(x.id),y.k)
if(v.length!==0){l=B.a([D.b6p],y.p)
C.c.E(l,a0.$1(v))
C.c.E(x,l)}return new B.j(r,x)}if(D.fi===a1)return new B.j("Lo que lo cambi\xf3 todo",a0.$1(e.d.k2))
if(D.eZ===a1){x=y.p
v=B.a([],x)
r=e.d
l=r.p1
if(l.length!==0)v.push(D.aB0)
for(l=B.bc(l,0,y.bP),k=J.a4(l.a),l=l.b,j=new B.b7(k,l),i=e.x;j.p();){h={}
g=j.c
g=g>=0?new B.j(l+g,k.gC()):B.Y(B.az())
h.a=null
f=h.a=g.b
g=B.a([new A.D_(f.a+", "+f.b,i[g.a]),new A.mh(new A.hJ(f.c,d,d,f.d),d)],x)
if(f.e!=null)g.push(new A.Y5(new A.vF("Ir all\xed",d,!1,d,new A.axq(h,e),d),d))
C.c.E(v,g)}v.push(D.b6q)
C.c.E(v,a0.$1(r.k3))
return new B.j("C\xf3mo lo sabemos",v)}if(D.lc===a1||D.rD===a1)return D.aKN},
b_8(d){var x,w,v,u,t=this,s=null,r=y.p
r=B.a([new B.S(D.BI,new A.Y5(B.c8(C.K,B.a([new A.vF("Bajar a su mar",D.C9,!0,s,new A.axs(t),s),new A.vF("Ver sus "+t.d.p3.length+" animales",D.C3,!1,s,new A.axt(t),s)],r),C.aL,C.V,s,C.K,8,8),s),s)],r)
x=t.e
w={}
w.a=null
if(x!=null){w.a=x
v=x.a!=="hoy"
u=x}else{u=s
v=!1}if(v)r.push(new B.S(D.aan,new A.ajH(u,new A.axu(w,t),s),s))
return r}}
A.Y5.prototype={
n(d){return E.MA(this.c,D.b0o,null)}}
A.D_.prototype={
n(d){var x=null,w=d.al(y.w).f
return B.am(x,x,x,new B.S(D.aae,B.u(this.c,x,x,x,x,x,w.oB(15,w.a.ay,C.bn),x,x,x,x),x),!1,x,x,x,!1,x,!1,x,x,!0,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x)}}
A.VD.prototype={
Z(){return new A.ag6()}}
A.ag6.prototype={
gVb(){var x=this.d
return x===$?this.d=this.a.d:x},
aO(d){var x
this.aV(d)
x=this.a.d
if(d.d!==x)this.d=x},
n(d){var x=this,w=null,v=B.a([B.bo(new A.b73(d.al(y.w).f),w,"Con m\xe1s detalle",44,w,x.gVb(),new A.b74(x),8,C.j1,w)],y.p)
if(x.gVb())v.push(new A.mh(new A.hJ(x.a.c,w,w,D.eB),w))
return B.O(v,C.r,w,C.e,C.i,0,C.j)}}
A.UO.prototype={
n(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=d.al(y.w).f,h=y.p,g=B.a([],h)
for(x=this.c,w=x.length,v=i.b,u=i.a.ay,t=0;t<x.length;x.length===w||(0,B.p)(x),++t){s=x[t].a
r=s[3]
q=s[5]
p=s[0]
o=s[4]
n=s[1]
m=s[2]
l=new B.T(!0,C.m,j,j,j,j,14,C.bn,j,j,j,j,1.45,j,j,j,j,j,j,j,j,j,j,C.dx,j,j)
s=v?B.auy().$1$textStyle(l):l
l=new B.T(!0,C.m,j,j,j,j,21,C.d5,j,j,j,j,1,j,j,j,j,j,j,j,j,j,j,C.dx,j,j)
k=v?B.bEn().$1$textStyle(l):l
k=B.ah(B.a([new B.dO(1,C.aY,new B.bL(r,j,s,j,j,j,j,j,j,j,j,j,j),j),new B.bL(q,j,k,j,j,j,j,j,j,j,j,j,j)],h),C.r,C.e,C.i,10,j)
l=new B.T(!0,D.h7,j,j,j,j,13,C.al,j,j,j,j,1.45,j,j,j,j,j,j,j,j,j,j,C.dx,j,j)
s=v?B.auy().$1$textStyle(l):l
g.push(new B.S(C.tD,B.O(B.a([k,C.dU,new B.fw(new A.aei(p,o,u,j),j,D.aXf,j,j),D.aXv,new B.bL(n,j,s,j,j,j,j,j,j,j,j,j,j),new A.xg(m,D.h7,j)],h),C.r,j,C.e,C.i,0,C.j),j))}return B.O(g,C.y,j,C.e,C.i,0,C.j)}}
A.aei.prototype={
a0(d,e){var x,w=new A.b3c(e),v=w.$1(1)
$.o()
x=B.n()
x.r=C.bv.gl()
d.cl(v,x)
x=d.a
J.al(x.save())
x.clipRRect(B.iH(w.$1(1)),$.px(),!0)
w=w.$1(this.b)
v=B.n()
v.r=this.d.gl()
d.cl(w,v)
x.restore()
x=e.a*this.c
x=B.mn(x,0,x+3,e.b,C.eb)
v=B.n()
v.r=C.l.gl()
d.cl(x,v)},
aW(d){return d.b!==this.b||d.c!==this.c||!d.d.k(0,this.d)}}
A.ajH.prototype={
n(d){var x=null,w=d.al(y.w).f,v=this.c,u=v.w===D.fw?"Despu\xe9s lleg\xf3 el hielo":"Despu\xe9s"
return new B.a7(1/0,x,B.bo(new A.bjG(this,u,w),x,u+": "+v.b,44,x,!1,this.d,8,C.a5,x),x)}}
A.ac7.prototype={}
A.ac9.prototype={
n(d){var x,w=B.a([],y.p),v=this.e
if(B.b6(v.a)===C.E){x=v.gnq()
w.push(B.e1(0,B.bE(B.hH(null,C.fm.u(0.95),!0),!0,null),D.b3T,0,0,x.d))}w.push(B.fo(new A.Yq(this,new B.au(this.c.a,y.O)),D.b3M,v.gnq()))
return B.aA(C.G,w,C.q,C.Z,null)}}
A.Yq.prototype={
Z(){var x=y.z
return new A.Ys(new B.bj(null,x),new B.bj(null,x),new B.bj(null,x),D.lc)}}
A.Ys.prototype={
gJD(){var x,w,v=this,u=v.d
if(u===$){x=v.gQa()
x=B.a3(new B.ay(x,B.K(x).j("ay<2>")),y.U)
x.push(v.r)
w=A.bPv(x)
v.d!==$&&B.ai()
v.d=w
u=w}return u},
gQa(){var x,w,v,u,t,s=this,r=s.w
if(r===$){x=B.J(y.f1,y.U)
w=s.a.c.c
v=B.a([D.lc],y.C)
if(w.w===D.fw)w=D.fh
else{w=D.azJ.h(0,w.a)
if(w==null)w=D.eo}w=D.aAm.h(0,w)
w.toString
C.c.E(v,w)
v.push(D.rD)
w=v.length
u=y.z
t=0
for(;t<v.length;v.length===w||(0,B.p)(v),++t)x.v(0,v[t],new B.bj(null,u))
s.w!==$&&B.ai()
s.w=x
r=x}return r},
gafj(){var x,w,v,u,t,s=this,r=s.x
if(r===$){x=B.a([],y.fY)
for(w=s.a.c.c.p1,v=w.length,u=y.z,t=0;t<w.length;w.length===v||(0,B.p)(w),++t)x.push(new B.bj(null,u))
s.x!==$&&B.ai()
s.x=x
r=x}return r},
aq(){var x=this
x.aM()
x.gJD().a_(x.gb_b())
x.a.c.z.a_(x.gVd())
$.a9.ok$.push(new A.bmM(x))},
aO(d){var x,w,v,u,t,s=this
s.aV(d)
x=d.c
w=x.e
v=w.a
v=w.b.aQ(new B.i(0,0,0+v.a,0+v.b))
w=s.a.c
u=w.e
t=u.a
t=u.b.aQ(new B.i(0,0,0+t.a,0+t.b))
if(v.c-v.a!==t.c-t.a||x.f!==w.f)s.gJD().an7()
x=x.z
if(x===s.a.c.z)return
w=s.gVd()
x.U(w)
s.a.c.z.a_(w)},
i(){var x=this
x.a.c.z.U(x.gVd())
x.gJD().i()
x.ah()},
afJ(){var x,w,v,u,t,s,r=this,q=$.a9.aA$.x.h(0,r.e),p=q==null?null:q.gad()
if(!(p instanceof B.Q)||p.fy==null)return
for(q=r.gQa(),q=new B.d0(q,B.K(q).j("d0<1,2>")).gaa(0),x=D.lc;q.p();x=v){w=q.d
v=w.a
u=w.b
w=$.a9.aA$.x.h(0,u)
t=w==null?null:w.gad()
if(!(t instanceof B.Q)||t.fy==null)return
w=B.c6(t.b9(p),C.k)
s=p.fy
if(s==null)s=B.Y(B.aK("RenderBox was not laid out: "+B.W(p).m(0)+"#"+B.bX(p)))
if(w.b>=s.b/2)break}if(x===r.y)return
r.y=x
r.a.c.r.$1(x)},
b_c(){var x,w,v=this.a.c,u=v.z.a
if(u==null)return
x=C.c.d3(v.c.p1,u)
if(x<0)w=null
else{v=this.gafj()[x]
w=$.a9.aA$.x.h(0,v)}if(w==null)return
v=this.c
v.toString
B.qP(w,0.4,C.eK,C.au,B.L(v,C.w,y.l).w.ax?C.t:C.on)},
n(a3){var x,w,v,u,t,s,r,q,p,o=this,n=null,m={},l=o.a.c,k=l.c,j=l.d,i=l.e,h=l.f,g=l.w,f=l.x,e=l.y,d=i.a,a0=B.b6(d),a1=i.gnq(),a2=a1.d-a1.b
a1=B.je(a3).KS(!1)
x=o.gJD()
w=i.ga2c()
v=B.a([],y.p)
for(u=o.gQa(),u=new B.d0(u,B.K(u).j("d0<1,2>")).gaa(0),t=o.r;u.p();){s=u.d
r=s.a
q=s.b
v.push(new A.a3B(r,k,j,i,h,t,o.gafj(),g,f,e,q))}a1=B.tZ(a1,new A.F2(B.d7(new B.cA(E.MA(new A.ajW(v,n),D.aZU,n),n),C.q,x,C.a_,n,w,n,n,!1,C.a2),n))
a0=a0!==C.E?n:new B.co(C.a6,C.ab,C.n,B.a([C.fm.u(0),C.fm.u(0.95)],y.W),B.a([0,26/a2],y.n),n)
m.a=m.b=m.c=null
p=B.b6(d)===C.E||B.b6(d)===C.z?D.aO3:D.aOj
m.c=p.a
m.b=p.b
m.a=p.c
return new B.b2(new B.ag(n,n,n,n,n,a0,C.v),C.W,B.u4(C.eW,new B.eh(new A.bmK(o),a1,o.f,y.c),new A.bmL(m,a2)),o.e)}}
A.ac8.prototype={
n(d){var x,w,v,u=null,t=this.c,s=t.gnq().c-t.ga2c().c
t=t.gnq()
x=s+(t.c-t.a)*0.55
t=B.a([],y.n)
for(w=x-s,v=0;v<=12;++v)t.push((s+w*v/12)/x)
w=B.a([],y.W)
for(v=0;v<=12;++v)w.push(C.F.u(0.76*(1-C.tn.ar(v/12))))
return B.bE(new B.bd(C.U,u,u,new B.a7(x,1/0,new B.b2(new B.ag(u,u,u,u,u,new B.co(C.U,C.ak,C.n,w,t,u),C.v),C.W,u,u),u),u),!0,u)}}
A.ajW.prototype={
n(d){var x=null
return new B.bd(C.a6,x,x,new B.bn(C.nD,B.O(this.c,C.y,x,C.e,C.i,0,C.j),x),x)}}
A.fS.prototype={
Z(){return new A.a0s()}}
A.a0s.prototype={
cW(){},
n(d){var x,w,v,u,t={}
t.a=t.b=null
x=this.a
x.toString
t.b=x.c
t.a=x.e
w=d.al(y.D)
if(w==null)w=C.dt
v=t.c=w.w.bn(this.a.d)
w=B.ao(d,C.C)
u=w==null?null:w.gaj()
if(u==null)u=C.x
t.d=u
if(x.f){x=v.r
x.toString
t.c=A.bVG(v,u.a3(x)/x)
t.d=C.x}return B.bk(new A.bwQ(t))}}
A.atE.prototype={
aq(){this.aM()
$.cw.cs$.a.P(0,this.gd9())},
i(){$.cw.cs$.a.N(0,this.gd9())
this.ah()}}
var z=a.updateTypes(["~()","q(eS)","ja(cT,hs)","q(pg)","T({background:hK?,backgroundColor:f?,color:f?,decoration:p2?,decorationColor:f?,decorationStyle:xl?,decorationThickness:d?,fontFeatures:M<qb>?,fontSize:d?,fontStyle:vV?,fontWeight:iO?,foreground:hK?,height:d?,letterSpacing:d?,locale:oB?,shadows:M<dw>?,textBaseline:nv?,textStyle:T?,wordSpacing:d?})","m(d)","~(aJ)","d(vJ)","~(eS)","Cv(A,q)","d(po)","~(od)","~(wV)","~(q)","vG(A,q)","d(fW,d,q)","~(nj)","~(ct)","~(Ba)","~(Bb)","+animal,column,row,span,text(fW,h,h,h,d)()","~(iu)","h(h,+animal,column,row,span,text(fW,h,h,h,d))","e(A,t4)","xf(A,a6)","~(h)","h(pg,pg)","Ag(A,M<q3>,e?)","q(oc)","xT(eS)","aH(A,t4)","q(m,xT)","Z3(vK)","i7(A,t4)","~(po,d,d)","~(j4)","~(u5)","a1?(u5)","e(eS?,eS?,i{left!q})","M<oZ>(bu<m,a2?>[m])","M<hJ>(m)","hJ?(m)","eS?(m?)","zi()","En()","tn()","~(eS?)","aq<tw>()","j5(tw)","cT(eS)","k7<a_<V>>(eS)","~(qd)","h(eS,eS)","q(ze)","e(M<+animal,art,at,turn,width(fW,B,d,h,d)>)","I3(A,b_<d>)","h(fW,fW)","M<e>(M<hJ>)","f?(a2?)","aq<~>(U<oc>)","Ny?(m)","~(fW)"])
A.b1S.prototype={
$0(){var x=this.a,w=x.d
if(w!=null)w.a.i()
x.d=new B.alK(this.b,x.e)},
$S:0}
A.b1T.prototype={
$2(d,e){return this.a.a3S(d,new B.B(B.R(1/0,e.a,e.b),B.R(1/0,e.c,e.d)))},
$S:31}
A.bzS.prototype={
$1(d){var x,w,v=this,u=v.a,t=u.a
J.al(t.save())
t.translate(2,2)
u.a3(v.b)
if(v.c.fx){x=v.d
t.translate(0,x.c-x.a)
u.h3(-1.5707963267948966)}x=v.d
t.translate(-x.a,-x.b)
x=v.e.gfH()
$.o()
w=B.n()
w.a=d
u.az(x,w)
t.restore()},
$S:1225}
A.bzR.prototype={
$3$blur$shift(d,e,f){var x,w,v=this.a
$.o()
x=B.n()
x.a=C.l1
if(e===0)w=null
else{w=e/2
w=B.op(w,w,C.cm)}x.skt(w)
v.dG(null,x)
x=v.a
x.translate(0,f)
w=B.n()
w.r=d.gl()
v.ba(this.b,w)
this.c.$1(C.rm)
x.restore()},
$1(d){return this.$3$blur$shift(d,0,0)},
$S:1226}
A.bzT.prototype={
$0(){var x=this.a,w=C.h.F(x.a*16807,2147483647)
x.a=w
return w/2147483647},
$S:37}
A.b1V.prototype={
$1(d){var x=this.a
if(x.c!=null)x.e.bo()},
$S:2}
A.b1U.prototype={
$2(d,e){var x,w,v,u=null,t=B.R(1/0,e.a,e.b),s=B.R(1/0,e.c,e.d),r=B.L(d,C.af,y.l).w.r,q=new A.EP(new B.B(t,s),r,1)
s=this.c.a
t=B.a3(s.CW,y.G)
t.push(s.ch)
s=q.goG()
x=this.a
w=x.d
v=q.goG().D4(q.goG().d-10,10)
s=B.e1(0,new B.ik(B.d7(B.cm(new B.bn(D.Um,new A.af7(w,x.c,x.b,q,this.b.e,u),u),u,u),C.q,u,C.a_,new B.au(w.a,y.O),v,u,u,!1,C.a2),u),u,0,0,s.b)
v=q.goG()
return B.bm(B.aA(C.G,B.a([s,B.aY(u,new A.aeY(x.a,u),u,u,u,v.c,r.b+14,u)],y.p),C.q,C.aj,u),u,u,new A.arV(t,u),C.Q)},
$S:257}
A.b5n.prototype={
$2(d,e){var x=null,w=e?D.a6G:C.o0
return B.hB(new B.b2(new B.ag(w,x,B.cz(e?D.tg:C.jo,1),x,x,x,C.aS),C.W,D.WS,x),44)},
$S:54}
A.bad.prototype={
$2(d,e){var x,w,v,u,t,s,r=null,q=B.ao(d,C.C)
q=q==null?r:q.gaj()
if(!((e.b-26)/2>=130*((q==null?C.x:q).a3(15)/15)))return B.O(this.a,C.y,r,C.e,C.i,16,C.j)
q=y.p
x=B.a([],q)
for(w=this.a,v=0;u=w.length,v<u;v+=2){t=w[v]
s=v+1
u=s<u?w[s]:C.a4
x.push(B.ah(B.a([new B.dO(1,C.aY,t,r),new B.dO(1,C.aY,u,r)],q),C.r,C.e,C.i,26,r))}return B.O(x,C.p,r,C.e,C.i,16,C.j)},
$S:66}
A.b2_.prototype={
$1(d){return this.a.agA()},
$S:2}
A.b1Y.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.b1Z.prototype={
$2(d,e){var x=this.a
return new B.hM(new A.WB(x.d,x.c,B.b6(x.b.a)===C.E,e.y-e.e-x.e,x.a,null),null)},
$S:1227}
A.btj.prototype={
$0(){return this.b.d.$1(this.a.b)},
$S:0}
A.btk.prototype={
$2(d,e){var x,w,v,u=this,t=null,s=u.a,r=u.b.c
if(s.b===r)x=1
else x=e?0.1:0
x=C.m.u(x)
w=B.aC(22)
v=s.a
s=s.b===r?C.dL:C.b0
return B.cV(new B.bd(C.M,1,1,B.u(v,t,t,t,t,t,u.d.oB(14,s,C.bn),t,t,t,t),t),C.u,t,C.cN,C.I,new B.ag(x,t,t,w,t,t,C.v),u.c,t,t,t,C.ex,t,t)},
$S:10}
A.bcY.prototype={
$2(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.a,i=l.c,h=a1.b,g=l.d,f=l.e,e=new B.Z0([j.e,i,h,j.b,j.c,g,f]),d=l.b
if(!e.k(0,d.d)){d.d=e
d.azi(h,l.f,new A.bcV(j,i,f,g),g.a3(14)/14)}i=d.f
i===$&&B.b()
g=d.w
g===$&&B.b()
f=l.f
g=Math.max(0,i*(g+f)-f)
i=B.a([],y.p)
for(x=d.ga4O(),w=x.length,v=y.O,u=0;u<x.length;x.length===w||(0,B.p)(x),++u){t=x[u]
s=t.a
r=s[0]
q=s[1]
p=d.r
p===$&&B.b()
p+=f
o=s[2]
n=d.w+f
m=s[3]
i.push(new B.fz(q*p,o*n,k,k,Math.min(m*p-f,h),m*n-f,new A.aeI(r,j.d.b.h(0,r.z),s[3]>1,j.c,s[4],new A.bcW(j,t),k),new B.au(r.a,v)))}return new B.a7(k,g,B.aA(C.G,i,C.q,C.Z,k),k)},
$S:199}
A.bcV.prototype={
$3(d,e,f){var x=this,w=A.bWb(x.b,d,f,x.a.c),v=new A.bcX(x.c,e,x.d)
return v.$2(d.c,w.a)+3+v.$2(A.a2g(d.ax)+". "+d.e,w.b)},
$S:z+15}
A.bcX.prototype={
$2(d,e){return A.aup(d,this.a.bn(e),this.b,this.c,!1).a.b},
$S:222}
A.bcW.prototype={
$0(){return this.a.a.$1(this.b.a[0])},
$S:0}
A.bcT.prototype={
$0(){var x,w,v,u,t,s,r,q=this,p=q.a,o=p.b
if(o!==0)o=o===5&&q.d.length>8
else o=!0
x=o?2:1
o=q.e
w=Math.min(x,o)
v=A.c9n(q.f,o,w,x)
o=q.c.r
o===$&&B.b()
u=q.r
t=x>1
s=q.x.$3(p.a,w*(o+u)-u-q.w*2,t)
o=t?26:8
t=q.z?10:12
r=q.b
r.a=Math.max(r.a,(q.y+s+o+t*2+2-u*(x-1))/x)
return new B.amW([p.a,v.a,v.b,x,s])},
$S:z+20}
A.bcU.prototype={
$2(d,e){var x=e.a
return Math.max(d,x[2]+x[3])},
$S:z+22}
A.b4D.prototype={
$2(d,e){var x,w,v,u=this,t=null,s=B.aC(18),r=B.cz(e?D.tg:D.a5s,1),q=B.aC(18),p=u.c,o=B.a([p,u.d],y.W),n=y.p,m=B.a([],n),l=u.b,k=l.d
if(k!=null){x=u.e-3
w=u.f+1
v=l.e?26:8
m.push(B.aY(w+l.r+v,new A.ajw(e,new A.pC(l.c,k,t,t),t),t,t,x,x,w,t))}m.push(B.aY(0,B.hH(t,p,!0),1,t,0,0,t,t))
m.push(D.aG9)
p=u.e+1
l=l.c
x=u.a
m.push(B.aY(u.f+1,B.O(B.a([new A.fS(l.c,x.b,!1,!1,t),B.u(A.a2g(l.ax)+". "+l.e,t,t,t,t,t,x.a,t,t,t,t)],n),C.r,t,C.e,C.A,3,C.j),t,t,p,p,t,t))
return new B.b2(new B.ag(t,t,r,s,t,t,C.v),C.h8,B.ks(q,new B.b2(new B.ag(t,t,t,t,t,new B.co(C.a6,C.ab,C.n,o,t,t),C.v),C.W,B.aA(C.G,m,C.q,C.Z,t),t)),t)},
$S:76}
A.biq.prototype={
$3(d,e,f){return B.fQ(B.TK(C.M,f,1+0.06*e),new B.c(5*e,0))},
$S:419}
A.axv.prototype={
$0(){return this.a.Ax(this.b)},
$S:0}
A.axx.prototype={
$0(){return this.a.Ax(this.b)},
$S:0}
A.axw.prototype={
$2(d,e){var x=null,w=C.F.u(0.5),v=B.aC(22),u=B.cz(e?C.l:D.Ag,1),t=this.a,s=t==null,r=this.b,q=y.p,p=B.a([B.add(new A.fS("Busca tu ciudad",r,!1,!1,x),!0,!0,!0,s)],q)
if(!s)p.push(new A.fS(t,r,!1,!1,x))
return new B.b2(new B.ag(w,x,u,v,x,x,C.v),C.W,new B.S(D.abb,B.ah(B.a([new B.c4(1,C.ah,B.aA(C.G,p,C.q,C.Z,x),x),D.a8U],q),C.p,C.e,C.A,20,x),x),x)},
$S:76}
A.aD3.prototype={
$1(d){return!this.a.b.A(0,d)},
$S:19}
A.aD4.prototype={
$0(){return C.c.b2(this.b,this.a.gaEz())},
$S:0}
A.b8G.prototype={
$4(d,e,f,g){var x=this.a,w=C.hh.wf(x.d,f!=null)
x.d=w
x=w?1:0
return B.fI(e,C.I,B.L(d,C.w,y.l).w.ax?C.t:C.co,null,x)},
$S:342}
A.b8F.prototype={
$3(d,e,f){return C.a4},
$S:75}
A.b8t.prototype={
$2(d,e){var x,w=null,v=this.b.d.h(0,e.a.a),u=this.a,t=new A.b8u(u,e),s=B.a([],y.p),r=u.d
if(r==null)x=(v==null?w:v.b)!=null
else x=!0
if(x){x=v==null?w:v.b
s.push(t.$4$left(r,x,u.r.b,!0))}r=u.c
if(r==null)x=(v==null?w:v.a)!=null
else x=!0
if(x){x=v==null?w:v.a
s.push(t.$4$left(r,x,u.r.a,!1))}return B.aA(C.G,s,C.q,C.Z,w)},
$S:z+33}
A.b8u.prototype={
$4$left(d,e,f,g){var x,w,v,u=null,t=this.a,s=new A.b8v(t,e,this.b,g)
if(d==null)t=B.bE(new B.cn(!0,s.$1(!1),u),!0,u)
else{x=t.b
if(d.a==="hoy")w="Ir a hoy"
else{w=g?"Era anterior":"Era siguiente"
w=w+": "+d.c}v=t.f?22:24
v=new A.n5(x,B.bo(new A.b8r(s),u,w,44,u,!1,new A.b8s(t,d),v,C.a5,u),u)
t=v}return B.fo(t,new B.au(g,y.hf),f)},
$S:z+38}
A.b8v.prototype={
$1(d){var x,w,v=this,u=v.b
if(u==null)u=C.dj
else{x=v.a
w=v.c
if(x.f)u=new A.Uu(w,40,new A.vG(v.d?D.C8:D.C4,44,!1,d,null),null)
else u=new A.ahw(u,w,v.d,d,x.e,null)}return u},
$S:161}
A.b8s.prototype={
$0(){return this.a.a.$1(this.b)},
$S:0}
A.b8r.prototype={
$2(d,e){return this.a.$1(e)},
$S:52}
A.bcB.prototype={
$3(d,e,f){var x=this.a
return new B.d1(new A.bcA(x,this.b,this.c,e),null,x.d.gWF(),null)},
$S:1228}
A.bcA.prototype={
$2(d,e){var x,w=this,v=w.a,u=A.bUp(v.d),t=w.b
if(v.e)t=-t
x=w.c
v=v.c
return B.fQ(B.hB(B.jd(!1,new A.vH("assets/eras/g"+C.f.ej(""+v.as,3,"0")+".webp",x,new B.au(v.a,y.O)),u.b*w.d),x),new B.c(t+u.a*x*0.62,0))},
$S:79}
A.bcC.prototype={
$2(d,e){return B.dJ(C.M,new B.bn(new B.a6(0,e.b,0,1/0),this.a,null),C.aF)},
$S:107}
A.b1R.prototype={
$2(d,e){var x=this.a,w=A.bUp(x.c)
return B.jd(!1,B.fQ(e,new B.c(w.a*x.d,0)),w.b)},
$S:227}
A.aYI.prototype={
$0(){var x=this.a.w
if(x!=null)if(x.ghx()==="https")b.G.window.open(x.m(0),"_blank","noopener,noreferrer")},
$S:0}
A.aYH.prototype={
$2(d,e){var x=null,w=this.b,v=w.q2(13,e?C.l:this.a.r),u=this.a
w=B.a([B.aZ(x,x,x,x,x,x,x,x,x,B.i8(x,x,x,x,C.eP,w.a.ay,x,x,x,x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x),u.c)],y.R)
u=u.f
if(u.length!==0)w.push(B.aZ(x,x,x,x,x,x,x,x,x,x,u))
return new B.bd(C.U,1,1,B.fD(B.aZ(w,x,x,x,x,x,x,x,x,v,x),x,x,x,x,x,x,x,x),x)},
$S:106}
A.aDa.prototype={
$2(d,e){var x,w,v=this,u=null,t=v.b,s=t==null,r=s?C.F.u(0.5):t,q=B.aC(22)
if(e)t=C.l
else if(s)t=D.Ag
t=B.cz(t,1)
s=B.a([],y.p)
x=v.a
w=x.d
if(w!=null)s.push(new A.q1(w,v.c,18,u))
s.push(new B.c4(1,C.ah,new A.fS(x.c,v.d.oB(14,v.c,C.bn),!1,!1,u),u))
return new B.b2(new B.ag(r,u,t,q,u,u,C.v),C.W,new B.S(D.abc,B.ah(s,C.p,C.e,C.A,9,u),u),u)},
$S:76}
A.bDu.prototype={
aqr(d){var x=0,w=B.G(y.cK),v,u=this,t
var $async$$1=B.H(function(e,f){if(e===1)return B.D(f,w)
for(;;)switch(x){case 0:t=C.aP
x=3
return B.t(u.a.fu("assets/eras/"+d+".json",!1),$async$$1)
case 3:v=t.dO(f,null)
x=1
break
case 1:return B.E(v,w)}})
return B.F($async$$1,w)},
$1(d){return this.aqr(d)},
$S:1229}
A.byB.prototype={
$2(d,e){var x,w,v,u=B.a([],y.Y)
for(x=J.a4(A.X6(d,e)),w=this.a;x.p();){v=w.h(0,x.gC())
if(v!=null)u.push(v)}return u},
$1(d){return this.$2(d,"src")},
$S:z+39}
A.byE.prototype={
$1(d){var x,w,v,u,t,s,r=B.a([],y.h9)
for(x=A.atT(this.a.h(0,d)),w=x.length,v=this.b,u=0;u<x.length;x.length===w||(0,B.p)(x),++u){t=x[u]
s=A.cK(t,"texto")
if(s==null)s=""
r.push(new A.hJ(s,A.cK(t,"nombre"),A.pf(t,"ma"),v.$1(t)))}return r},
$S:z+40}
A.byD.prototype={
$1(d){var x,w,v=A.IF(this.a,d)
A:{if(v!=null){x=A.cK(v,"texto")!=null
w=v}else{w=null
x=!1}if(x){x=A.cK(w,"texto")
if(x==null)x=""
x=new A.hJ(x,A.cK(w,"titulo"),null,this.b.$1(w))
break A}x=null
break A}return x},
$S:z+41}
A.byC.prototype={
$1(d){var x,w,v,u=this.a,t=u==null?null:A.IF(u,d)
A:{u=null
if(t!=null){u=A.pf(t,"valor")
x=A.pf(t,"min")
w=A.pf(t,"max")
v=A.cK(t,"nota")
if(v==null)v=""
v=new A.Ny(u,x,w,v,this.b.$1(t))
u=v
break A}break A}return u},
$S:z+60}
A.aDe.prototype={
$3(d,e,f){return new B.jD(new B.ko(C.b.q(e,0,1),y.dW),B.fQ(f,this.a.d.a4(0,1-e)),null)},
$S:395}
A.avv.prototype={
$2(d,e){var x=null,w=this.a.a,v=e?0.1:0
return new A.Cv(24,w,v,B.cm(new A.q1(D.C5,e?C.l:C.H,20,x),x,x),x)},
$S:z+9}
A.avw.prototype={
$2(d,e){var x=null,w=e?C.H:C.m
return new B.S(D.aaX,B.ah(B.a([new A.q1(D.C5,w,18,x),new B.c4(1,C.ah,B.dJ(C.M,B.u("Todas las eras",x,1,x,x,x,d.al(y.w).f.Oz(14,1.2,C.bn),x,x,x,x),C.aF),x)],y.p),C.p,C.e,C.A,10,x),x)},
$S:51}
A.aUD.prototype={
$2(d,e){var x=this.a
return new A.vG(x.d,44,x.e,e,null)},
$S:z+14}
A.aDb.prototype={
$3(d,e,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l=null,k=new A.aDc(e),j=this.a,i=j.c,h=i.l4(D.cp),g=i.l4(D.jF),f=B.aRG(h,g,e)
f.toString
i=i.a
x=k.$2(B.b6(i)===C.E?5:0,4)
w=h.c-h.a
v=g.c-g.a<230
u=k.$2(w<200?4:8,4)
t=k.$2(30,24)
s=1-e
r=B.a([C.H.u(0.12*s),C.ac,D.YY],y.W)
q=B.aC(k.$2(30,24))
p=B.cz(C.l.u(0.14*s),1)
o=k.$2(24,20)
n=k.$2(B.b6(i)===C.E?24:20,22)
m=B.b6(i)===C.E?4:1
m=k.$2(m,v?0:2)
w=w<270?0:13
w=B.a3(j.agq(m,n,k.$2(w,v?0:12.5),o),y.k)
w.push(new B.a7(Math.min(B.eE(k.$2(B.b6(i)===C.E?58:48,52)),(f.c-f.a-2*x-3*u)/4),l,new A.KX(j.f,j.r,0.6*s,l),l))
return B.fo(B.aA(C.G,B.a([new A.J2(t,new B.b2(new B.ag(l,l,p,q,l,new B.co(C.aD,C.dd,C.n,r,l,l),C.v),C.W,l,l),l),new B.kQ(new B.S(new B.N(x,x,x,x),B.ah(w,C.y,C.e,C.i,u,l),l),l)],y.p),C.q,C.aj,l),l,f)},
$S:1230}
A.aDc.prototype={
$2(d,e){return d+(e-d)*this.a},
$S:18}
A.aDd.prototype={
$0(){return this.b.e.$1(this.a.a)},
$S:0}
A.buT.prototype={
$2(d,e){var x,w,v=null,u=this.a,t=u.e,s=!t,r=!s||e?C.l:C.m
if(t)t=0.16
else t=e?0.1:0
x=B.a([],y.p)
w=u.x
if(w>0){s=!s||e?C.l:C.H
x.push(new A.q1(u.d,s,w,v))}s=u.y
if(s>0)x.push(new B.S(C.fu,B.dJ(C.M,B.u(u.c,v,1,v,v,v,d.al(y.w).f.oC(s,r,1.2,C.bn),v,v,v,v),C.aF),v))
return new A.Cv(u.f,u.w,t,B.O(x,C.p,v,C.ca,C.i,u.r,C.j),v)},
$S:z+9}
A.bb3.prototype={
$1(d){var x,w=this.a,v=!1
if(w.c!=null)if(w.gBp()==null){v=w.a.c
x=w.e
x===$&&B.b()
x=v.a!==x.a
v=x}if(v)w.O(w.gaax())},
$S:2}
A.bb2.prototype={
$0(){var x=this.a,w=this.b,v=w==null
x.f=!v
if(v){w=x.e
w===$&&B.b()}x.e=w
x.r=x.gIl()},
$S:0}
A.aI2.prototype={
$2(d,e){var x=this.a,w=x.c.b6q(x.d),v=w.b
return B.bE(B.jd(!0,B.fQ(e,new B.c(0,22*w.a)),v),v<0.5,null)},
$S:426}
A.aDf.prototype={
$1(d){var x=this.a
return x.Q?null:x.Hj()},
$S:2}
A.b8B.prototype={
$0(){var x=this.a;++x.cx
x.gwN().alz(this.b)
this.c.$0()},
$S:0}
A.b8y.prototype={
$0(){return this.a.ec(this.b)},
$S:1231}
A.b8w.prototype={
$1(d){var x,w=this.a
if(w.c==null)return
x=this.b
if(x>1)w.a76(x-1)
else w.a.at.$0()},
$S:2}
A.b8C.prototype={
$0(){},
$S:0}
A.b8x.prototype={
$0(){var x=this.a,w=x.gdz().as
return x.fx=w==null?null:w.a},
$S:0}
A.b8z.prototype={
$0(){},
$S:0}
A.b8A.prototype={
$2(d,e){var x=this.a,w=x.a
x.jp(new B.dT(C.b.q(w.a+d,-85,85),C.b.F(w.b+e+180,360)-180,C.b.q(w.c,1,24)))},
$S:92}
A.b8E.prototype={
$2(d,e){var x=this.a,w=this.b
x.aEF(new B.B(B.R(1/0,e.a,e.b),B.R(1/0,e.c,e.d)),w,d)
return x.aEV(d,w)},
$S:31}
A.b8D.prototype={
$1(d){return this.a.r.bo()},
$S:53}
A.aD7.prototype={
$1(d){return d},
$S:1232}
A.aD8.prototype={
$1(d){return null},
$S:35}
A.aD9.prototype={
$1(d){return d.i()},
$S:1233}
A.aD6.prototype={
$0(){var x=0,w=B.G(y.I),v,u=this,t
var $async$$0=B.H(function(d,e){if(d===1)return B.D(e,w)
for(;;)switch(x){case 0:x=3
return B.t(u.a.a.ec("assets/eras/"+u.b+".webp"),$async$$0)
case 3:t=e
v=B.pq(J.ig(C.b8.gbS(t),t.byteOffset,t.byteLength))
x=1
break
case 1:return B.E(v,w)}})
return B.F($async$$0,w)},
$S:243}
A.aDj.prototype={
$1(d){return d.a.gyQ()?this.a.c.z:0},
$S:z+7}
A.aDg.prototype={
$1(d){var x,w,v
if(d.e==null)x=0
else if(d===this.b&&d!==this.c)x=1
else{x=this.a.a
if(x==null)x=null
else{w=x.gb5()
v=x.r
if(w===D.aa)x=A.dj(v,0,x.gb5()===D.aa?0.6:0.45)*0.35+x.glP()*4.5
else{w=A.dj(v,0,x.gb5()===D.aa?0.6:0.45)
x=w}x=1-A.dj(x,0.1,1)}if(x==null)x=1}return x},
$S:z+7}
A.aDh.prototype={
$2(d,e){var x=C.b.q((this.a.b.c-d)/(e-d),0,1)
return x*x*(3-2*x)},
$S:18}
A.aDi.prototype={
$1(d){return d.a.a==="hoy"?this.a.c.x:-1},
$S:z+7}
A.aDB.prototype={
$1(d){var x=B.a([],y.p),w=this.a,v=w.f
if(v!=null)x.push(v)
x.push(w.e)
return new B.bn(new B.a6(0,d,0,1/0),B.c8(C.K,x,C.aL,C.V,null,C.K,8,8),null)},
$S:131}
A.aDA.prototype={
$2(d,e){var x=this
return new A.xf(new A.aDz(x.a,x.b,x.c,x.d,e,x.e,x.f,x.r,x.w),null)},
$S:z+24}
A.aDz.prototype={
$2(d,e){var x,w,v=this,u=null,t=v.a,s=t.c?C.a6:C.aO,r=v.b,q=t.b,p=q?D.F0:C.pf,o=t.d,n=v.e.d
if(q&&!v.w){x=t.f
if(x==null)x=C.QN}else x=u
w=q&&!v.w?t.e:u
return new B.bd(s,u,u,new A.a0E(r.c,v.c,r.e,r.f,v.d,p,new B.B(o.c-o.a,n),new B.alJ(v.f-(o.d-o.b-n),v.r),q,x,w,!v.x,!t.a,r.r,e,u),u)},
$S:106}
A.aDE.prototype={
$1(d){return A.aup(d,this.a,1/0,this.b,!1).a.a},
$S:155}
A.aDC.prototype={
$2(d,e){return new A.w2(this.b,d,new A.n5(this.a.f,e,null),new B.au(d,y.a))},
$S:1234}
A.aDD.prototype={
$1(d){var x,w=this.a.c
w.w=d
x=w.gajB()
if(x!=null)w.b.eH(x.a,1.15)
w.S()
return d},
$S:195}
A.bx9.prototype={
$3(d,e,f){return A.aup(d,this.a.bn(e),Math.max(1,f),this.b,!1).a.b},
$S:317}
A.bxa.prototype={
$2(d,e){var x,w,v,u,t,s=this,r=s.c,q=s.a,p=q.c.a
p=p.a==="hoy"?"Aqu\xed y ahora":"Hace "+A.KI(p.y)
x=s.b
w=s.d
v=x.aih(w)
u=r.$3(p,v,q.b==null?d:d-104)
p=B.a([],y.n)
v=s.e
if(v.length!==0)p.push(8+r.$3(v,w.FM(14,1.35).f7(C.l,x.a.w).aR(C.b0),d))
if(q.d&&q.a)p.push(20+r.$3("16 \xb0C",w.Oy(13,C.l,1.3),d))
t=C.c.eA(p,0,C.be)
p=q.b==null?u+6:Math.max(44,u)
v=r.$3(q.f,w.a1z(e,1.2,C.al).f7(C.l,x.a.w),d)
q=q.e
r=q==null?0:8+r.$3(q,w.FM(14,1.35).f7(C.l,x.a.w),d)
return p+v+r+t},
$S:18}
A.bxb.prototype={
$2$key(d,e){var x=this.a,w=x.a
return B.bE(new A.n5(x.b,d,null),!w,e)},
$1(d){return this.$2$key(d,null)},
$S:1235}
A.aDo.prototype={
$1(d){var x=d.f
if(x===(d.w?1:0)){x=d.r
x=x!==(d.x?1:0)}else x=!0
return x},
$S:z+3}
A.aDx.prototype={
$1(d){var x=d.a,w=this.a
return x.a===w.a&&x.b.k(0,w.b)&&x.c==w.c&&x.d===w.d},
$S:z+3}
A.aDu.prototype={
$2(d,e){return!J.av7(e,d.gpG())&&!J.av7(this.a,new B.i(d.a-4,d.b-1,d.c+4,d.d+1).gpG())},
$S:1236}
A.aDs.prototype={
$1(d){var x=!1
if(this.a)if(!d.z){x=this.b.h(0,d)
x.toString
x=x>0.3}return x},
$S:z+3}
A.aDp.prototype={
$1(d){return d.a.c==null},
$S:z+3}
A.aDq.prototype={
$2(d,e){var x,w=e.a.d?1:0,v=w-(d.a.d?1:0)
if(v!==0)w=v
else{w=this.a
x=w.h(0,e)
x.toString
w=w.h(0,d)
w.toString
w=C.b.b7(x,w)}return w},
$S:z+26}
A.aDv.prototype={
$1(d){var x=this,w=x.a.c,v=d?-12-x.b:12
v=w.a+v
w=x.c
return new B.i(v,w,v+x.b,w+x.d)},
$S:1237}
A.aDt.prototype={
$1(d){var x=this,w=x.a.$1(d)
return w.a>=6&&w.c<=x.b.a-6&&x.c.$2(w,x.d)},
$S:1238}
A.aDw.prototype={
$2(d,e){var x=this.a
return e?Math.min(d+x,1):Math.max(d-x,0)},
$S:1239}
A.aDr.prototype={
$1(d){var x,w=d.z&&d.f===0
if(w){x=d.b
if(x!=null)x.i()}return w},
$S:z+3}
A.aDn.prototype={
$0(){var x,w,v,u,t=null,s=this.a,r=s.c,q=r.a.as===690||this.b.a.c===D.uU,p=this.b,o=p.a.c
A:{if(D.DL===o){x=r.wi(17,D.a4u,1.233,!0,C.al)
break A}if(o==null){x=r.Oz(14,1.3,C.bn)
break A}x=r.arx(14,C.l,1.366,C.al)
break A}w=p.a
v=x.d
if(v==null)v=s.d
u=q?D.ZK:t
x=B.dy(t,t,t,t,B.aZ(t,t,t,t,t,t,t,t,t,x.b5N(u,v,q?D.aoE:D.avX),w.a),C.ai,C.a0,t,s.e,C.na)
x.jm(p.a.c==null?s.f:1/0)
return x},
$S:1240}
A.aDk.prototype={
$0(){return this.a.a79(this.b,this.c)},
$S:0}
A.aDl.prototype={
$0(){var x,w=this.b,v=this.c,u=v.c
v=v.a.d
x=v?C.l:this.a.c.a.ay
if(v){$.o()
v=B.n()
v.r=D.tg.gl()
v.z=C.Kf
w.ao(u,11.5,v)}$.o()
v=B.n()
v.r=x.gl()
w.ao(u,8.5,v)
v=B.n()
v.r=C.F.gl()
w.ao(u,6.5,v)
v=B.n()
v.r=x.gl()
w.ao(u,4.5,v)
return null},
$S:0}
A.aDm.prototype={
$0(){return this.a.a79(this.b,this.c)},
$S:0}
A.aDG.prototype={
$3(d,e,f){var x,w,v,u,t,s,r=null,q=this.a.c,p=B.a([],y.p)
for(x=J.a4(e),w=y.ez;x.p();){v=x.gC()
u=v.a
t=v.b
s=v.e
s.toString
p.push(new B.Fw(v,new B.np(u,s,new A.aDF(),C.a5,!1,r,r,22,44,r),new B.au(new B.j(u,t),w)))}return B.eH(C.a9,!0,r,new B.Eq(new A.bko(q,e,q),p,r),C.u,r,0,r,r,r,r,r,C.cB)},
$S:z+27}
A.aDF.prototype={
$2(d,e){return C.dj},
$S:54}
A.bBZ.prototype={
$1(d){return d.b},
$S:z+28}
A.aDy.prototype={
$1(d){return B.d6(new B.c(d,this.a.a.b),44,44)},
$S:1241}
A.aOn.prototype={
$2(d,e){var x=null,w=this.a,v=w.e?C.ab:C.M,u=B.ao(d,C.C)
u=u==null?x:u.gaj()
return new B.bd(v,x,x,new B.bn(new B.a6(0,(u==null?C.x:u).a3(340),0,1/0),w.f,x),x)},
$S:106}
A.b8I.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p=null,o={}
o.a=o.b=null
x=e.a
o.b=x
o.a=e.gML()
if(x.a==="hoy")return C.a4
w=this.b
w.e.dV(0,new A.b8H(o))
v=w.aby(o.b)
u=v.b
u===$&&B.b()
t=v.c
t===$&&B.b()
s=this.a
r=s.a
q=o.a==null?1:0
t=B.a([B.aY(p,new A.n5(r,B.jd(!0,new B.dk(e.c,!1,B.am(p,p,p,B.u(o.b.c,p,1,p,p,!1,u,p,p,p,C.x),!0,p,p,p,!1,p,!1,p,p,!0,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),p),q),p),p,p,t.a,p,t.b,p)],y.p)
if(o.a!=null)t.push(B.e1(0,new B.cA(B.bm(p,p,p,new A.ajh(e,w.gaPi(),s.b.gmj(),e.b),C.Q),p),p,0,0,0))
return B.aA(C.G,t,C.q,C.Z,p)},
$S:z+30}
A.b8H.prototype={
$2(d,e){var x=this.a,w=x.b,v=x.a,u=v==null,t=u?null:v.a.a
v=u?null:v.b.a
v=C.c.A(B.a([w.a,t,v],y.d4),d)
if(!v||x.a==null)e.i()
return!v},
$S:z+31}
A.big.prototype={
$1(d){return this.a.bn(this.b.w2(d).b5g(C.av))},
$S:325}
A.bih.prototype={
$1(d){var x=null,w=B.dy(x,x,1,x,B.aZ(x,x,x,x,x,x,x,x,x,this.b.$1(d),this.a.c),C.ai,C.a0,x,C.cx,C.aq)
w.cY()
return w},
$S:1242}
A.bie.prototype={
$1(d){return d.b.a.ox(C.aG)},
$S:1243}
A.b0j.prototype={
$2(d,e){var x=this.a,w=(e+x*d)*this.b,v=this.c
return new B.j((d+w)*v,(e-x*w)*v)},
$S:1244}
A.b0k.prototype={
$7(d,e,f,g,h,i,j){var x=f-e,w=A.dj(d,e,f),v=1-w
f=2*w
return g*v*v*(1+f)+h*w*w*(3-f)+i*x*w*v*v-j*x*w*w*v},
$S:1245}
A.aPY.prototype={
$0(){return this.a.aL()*2-1},
$S:37}
A.bDY.prototype={
$1(d){return"."},
$S:124}
A.bDh.prototype={
$1(d){var x
if(d<0.1)x=A.f1(d*1e6,0)+" a\xf1os"
else x=d<1?A.f1(d*1000,0)+" mil a\xf1os":A.f1(d,1)+" millones de a\xf1os"
return x},
$S:23}
A.bFW.prototype={
$1(d){return Math.log(1+d/this.a)},
$S:1}
A.bmW.prototype={
$2(d,e){return this.a.bn(this.b.NL(d,e).b5U(C.av,0,B.a([new B.dw(D.a2H,C.k,d*0.22)],y.S)))},
$1(d){return this.$2(d,1)},
$S:1246}
A.bmX.prototype={
$2(d,e){var x,w=null,v=B.dy(w,w,w,w,B.aZ(w,w,w,w,w,w,w,w,w,this.a.$1(e),d),C.ai,C.a0,w,C.cx,C.aq)
v.cY()
x=v.b.c
v.i()
return x},
$S:210}
A.bmY.prototype={
$1(d){return this.a.$2(d.c,100)/100*0.27},
$S:z+10}
A.bmV.prototype={
$1(d){return Math.max(1,(""+C.b.aT(d)).length)},
$S:71}
A.bmU.prototype={
$2(d,e){var x,w=null,v=B.dy(w,w,w,w,B.aZ(w,w,w,w,w,w,w,w,w,e,d),C.ai,C.a0,w,C.cx,C.aq)
v.cY()
x=v.l3()
v.i()
return C.c.gX(x).gkY()},
$S:222}
A.bxD.prototype={
$1(d){return this.a.a.a[d.a].b.a},
$S:z+10}
A.bxB.prototype={
$2(d,e){return d+e.b*this.a.b},
$S:1247}
A.bxE.prototype={
$3(d,e,f){var x,w,v,u,t=this
if(f<=0)return
x=t.b
w=x.a
J.al(w.save())
v=t.d.r
v===$&&B.b()
u=d.a
w.translate(e,t.c-v[u])
v=t.e
t.a.a.N8(x,u,f*(1-v),f*v)
w.restore()},
$S:z+34}
A.bxC.prototype={
$1(d){return!d.a},
$S:1248}
A.bxA.prototype={
$1(d){var x,w=this.a-d
A:{if(w<=0){x=0.15
break A}if(1===w){x=0.6
break A}x=1
break A}return x},
$S:47}
A.aDJ.prototype={
$1(d){var x=this.a
if(!x.Q)x.b.yN(x.d.dx)},
$S:2}
A.aDL.prototype={
$1(d){return d.e},
$S:z+37}
A.aDK.prototype={
$0(){var x=this.a.c
x.a=this.b
x.S()
return null},
$S:0}
A.b8N.prototype={
$0(){var x=$.a9.aA$.x.h(0,this.a.e)
return x==null?null:x.gad()},
$S:1249}
A.b9p.prototype={
$1(d){return this.a.aFe()},
$S:2}
A.b94.prototype={
$1(d){return d.a==="hoy"},
$S:z+1}
A.b95.prototype={
$0(){var x,w=this.b,v=this.a,u=v.c,t=w.gnB()
v=this.c?v.a:v.b
x=$.aj()
x=new A.Ng(u,t,new A.ac7(x),v,D.cp,D.vm,x)
x.a_(w.gaFg())
return w.w=x},
$S:0}
A.b96.prototype={
$1(d){var x=this.a
x.y=!0
x.afd()},
$S:12}
A.b91.prototype={
$0(){this.a.AP()
return null},
$S:0}
A.b9l.prototype={
$1(d){var x=this.a.a
return B.cD(new B.ap(x,new A.b9m(d),B.af(x).j("ap<1>")))},
$S:z+42}
A.b9m.prototype={
$1(d){var x=d.a
return x===this.a&&x!=="hoy"},
$S:z+1}
A.b9k.prototype={
$1(d){return d.a!=="hoy"},
$S:z+1}
A.b9j.prototype={
$0(){return this.a.z=!0},
$S:0}
A.b8R.prototype={
$0(){return this.a.Q=this.b},
$S:0}
A.b93.prototype={
$0(){return this.a.as=!0},
$S:0}
A.b97.prototype={
$0(){return this.a.ch++},
$S:0}
A.b98.prototype={
$0(){var x=this.a
x.at=this.b
x.x=!0},
$S:0}
A.b9i.prototype={
$0(){var x=this.a
x.at=x.x=!1;++x.ch},
$S:0}
A.b8O.prototype={
$0(){return this.a.ax=null},
$S:0}
A.b92.prototype={
$0(){var x,w,v=this.a
if(v.c==null||v.ay||v.dx.gbC())return
x=$.a9.aA$.d.c
if(x==null||C.c.A(v.dx.gda(),x)){w=v.db
w=w==null?null:w.b
w=w===!0}else w=!1
if(w)v.dx.bo()},
$S:0}
A.b8U.prototype={
$0(){var x=this.a
if(x.c!=null)x.O(new A.b8T(x))},
$S:0}
A.b8T.prototype={
$0(){return this.a.fy=!0},
$S:0}
A.b8V.prototype={
$0(){var x=this.a
if(x.c!=null)x.O(new A.b8S(x))},
$S:0}
A.b8S.prototype={
$0(){return this.a.k2=!0},
$S:0}
A.b90.prototype={
$1(d){var x,w=!1
if(this.a.c!=null){x=this.b
if(x!=null){w=x.e
w=w==null?null:w.e!=null
w=w===!0&&x.b&&C.c.cg(x.gda(),B.ft())}}if(w)this.b.bo()},
$S:2}
A.b9o.prototype={
$2(d,e){var x,w=B.R(1/0,e.a,e.b),v=B.R(1/0,e.c,e.d),u=B.L(d,C.af,y.l).w,t=B.ao(d,C.C)
t=t==null?null:t.gaj()
x=this.b
return new B.d1(new A.b9n(this.a,x,new A.EP(new B.B(w,v),u.r,C.b.q((t==null?C.x:t).a3(14)/14,1,1.3))),null,x,null)},
$S:164}
A.b9n.prototype={
$2(d,e){return this.a.aFn(d,this.b,this.c)},
$S:32}
A.b99.prototype={
$0(){var x=this.a
x.r=null
x.S()
return null},
$S:0}
A.b9d.prototype={
$1(d){return new B.jj(C.dv,C.k,!0,C.aO,!1,this.a?d.$0():C.a4,null)},
$S:1250}
A.b9a.prototype={
$0(){return new A.zi(this.b,this.c,this.a.gqk(),null)},
$S:z+43}
A.b9b.prototype={
$0(){return new A.En(this.a,null)},
$S:z+44}
A.b9c.prototype={
$0(){var x=this.b,w=x.as,v=this.a,u=v.b.a
return new A.tn(!w,new A.N7(B.OJ(u,C.c.d3(u,v.a)+1),v.b.aiD(v.a),x.gnB().y,this.c,x.gqk(),x.gTK(),null),null)},
$S:z+45}
A.b9f.prototype={
$0(){return this.a.ac_(!1)},
$S:0}
A.b9g.prototype={
$0(){return this.a.ac_(!0)},
$S:0}
A.b9h.prototype={
$1(d){var x=this.a
x.O(new A.b9e(x,d))
x.Rf()},
$S:z+46}
A.b9e.prototype={
$0(){return this.a.ax=this.b},
$S:0}
A.b8P.prototype={
$1(d){this.a.sa1m(d)
return d},
$S:4}
A.b8Q.prototype={
$1(d){this.a.sa1m(d)
return d},
$S:4}
A.b8Z.prototype={
$0(){return A.bC1(this.a,this.b)},
$S:z+47}
A.b9_.prototype={
$1(d){var x,w=null,v=d.b.length,u=y.p,t=B.a([new B.dr("Intervalo PBDB",this.b,w),new B.dr("Registros con paleoposici\xf3n",""+v,w),D.b1G],u)
if(v!==0){v=this.a
x=this.c
t.push(B.ah(B.a([B.aN(B.fP(B.u(v.CW===x.a?"Ocultar f\xf3siles":"Ver en el globo",w,w,w,w,w,w,w,w,w,w),new A.b8X(v,x,d),w),1),new B.lc(!1,new A.b8Y(d),"Exportar f\xf3siles",w)],u),C.p,C.e,C.i,0,w))}return B.O(t,C.p,w,C.e,C.i,0,C.j)},
$S:z+48}
A.b8X.prototype={
$0(){var x=this.a
x.O(new A.b8W(x,this.b,this.c))
x.w.eL(D.cp)},
$S:0}
A.b8W.prototype={
$0(){var x,w,v,u=this.a,t=this.b.a
u.CW=u.CW===t?null:t
t=B.a([],y.eH)
for(x=this.c.b,w=x.length,v=0;v<w;++v)t.push(x[v].w)
u.cx=t},
$S:0}
A.b8Y.prototype={
$0(){var x,w,v,u,t="[^a-z0-9]+",s=this.a,r=s.a,q=B.c_(t,!0,!1)
q=B.cr(r.toLowerCase(),q,"_")
x=B.c_("^_+|_+$",!0,!1)
B.cr(q,x,"")
q=s.c
x=B.dp(q,!0)
B.cr(x,"-","")
x=A.cfE(s)
w=B.dp(q,!1)
s=""+s.b.length
v=C.f.aF(w,0,10)
u=B.cr(v,"-","")
v=B.c_(t,!0,!1)
return new B.mZ(x,new B.pN("Paleobiology Database (PBDB), CC BY 4.0 (https://paleobiodb.org). Ocurrencias f\xf3siles marinas del intervalo "+r+" ("+s+" registros con paleocoordenadas reconstruidas por modelo tect\xf3nico). Consultado v\xeda Nautila (https://nautila.app) el "+w+".",C.c.aC(B.a(["@misc{pbdb_"+B.cr(r.toLowerCase(),v,"_")+"_"+u+",","  author = {{Paleobiology Database}},","  title = {{Marine fossil occurrences for "+B.a2d(r)+"}},","  howpublished = {Paleobiology Database API v1.2, CC BY 4.0},","  year = {"+B.cu(q.ca())+"},","  url = {https://paleobiodb.org},","  note = {"+s+" registros marinos con paleocoordenadas. Consultado v\xeda Nautila el "+w+".},","}"],y.s),"\n")))},
$S:64}
A.b9O.prototype={
$2(d,e){var x=e.y,w=d.y
return this.a.d?C.b.b7(x,w):C.b.b7(w,x)},
$S:z+52}
A.b9W.prototype={
$1(d){var x=this.a
if(x.c==null)return
x.qF(x.a.d).bo()
x.UA(x.a.d,!0)},
$S:2}
A.b9H.prototype={
$0(){return this.a.e=this.b},
$S:0}
A.b9J.prototype={
$1(d){return A.te(d)===this.a},
$S:z+1}
A.b9K.prototype={
$1(d){return d.a==="hoy"},
$S:z+1}
A.b9F.prototype={
$0(){var x=this.a
return x.d=!x.d},
$S:0}
A.b9G.prototype={
$1(d){var x=this.a
if(x.c!=null)x.UA(x.gkf(),!0)},
$S:2}
A.b9M.prototype={
$0(){return this.a.a7j(-1)},
$S:0}
A.b9N.prototype={
$0(){return this.a.a7j(1)},
$S:0}
A.b9L.prototype={
$1(d){return this.a.qF(d).gbC()},
$S:z+1}
A.b9V.prototype={
$2(d,e){var x,w,v,u,t,s=this,r=s.a,q=r.e,p=!q&&e.b>=760&&e.d>=520,o=r.c,n=s.c,m=r.d
if(m)x=q?4:0
else x=r.a.gaj1()
m=m?10:0
w=s.b
q=w.aFs(d,q)
v=s.d
u=r.b
t=r.c
return B.O(B.a([new B.S(new B.N(o.a+n+x,o.b+m,o.c+n,0),q,null),B.aN(p?w.aTE(d,u,t,n,v):w.b1R(d,u,r.e,t,n,v),1)],y.p),C.y,null,C.e,C.i,0,C.j)},
$S:66}
A.b9I.prototype={
$2(d,e){var x=null,w=B.L(d,C.w,y.l).w.ax?C.t:C.bl,v=this.a,u=v?12:16,t=C.m.u(e?0.1:0),s=this.c.x
s.toString
return B.cV(B.ah(B.a([D.afg,B.u(this.b,x,x,x,x,x,s.b60(C.m,C.cr,v?12.5:14,1.2),x,x,x,x)],y.p),C.p,C.e,C.A,8,x),C.u,t,x,C.I,x,w,x,48,x,new B.N(u,0,u,0),x,x)},
$S:10}
A.b9P.prototype={
$0(){var x=this.a,w=x.a
w.toString
return w.ao1(x.gkf())},
$S:0}
A.b9Q.prototype={
$1(d){var x=this.a
x.wX(d)
x.qF(d).bo()
x.J6(d)},
$S:z+8}
A.b9R.prototype={
$0(){return this.a.aaz(this.b)},
$S:0}
A.b9U.prototype={
$1(d){return B.bv(d.giq(),d.gjC(),D.axx,B.a([0,C.b.q(14/Math.max(1,d.d-d.b),0,0.2),1],y.n),C.n,null)},
$S:115}
A.b9S.prototype={
$0(){return this.a.wX(this.b[this.c])},
$S:0}
A.b9T.prototype={
$0(){return this.a.a.ao1(this.b[this.c])},
$S:0}
A.blS.prototype={
$2(a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=a2.d,g=a2.b,f=C.b.q(Math.min(h*0.92,Math.min(g*0.34,316)),136,316),e=f+44,d=h<250,a0=d?42:C.b.q(g*0.056,48,62)
h=j.a
g=h.c
x=B.a([g.gnj().u(0.44),g.gnj().u(0.14),g.gnj().u(0)],y.W)
w=B.hB(i,e)
v=j.b
u=v?C.t:D.Bz
t=g.a
s=y.O
r=y.p
u=B.aA(C.M,B.a([new B.b2(new B.ag(i,i,i,i,i,new B.fp(C.M,0.5,C.n,i,0,x,D.awp,i),C.aS),C.W,w,i),B.rC(new B.fM(new A.vH("assets/eras/g"+C.f.ej(""+g.as,3,"0")+".webp",f,i),new B.au("preview-globe-"+t,s)),u,B.bAR(),C.au,C.I,B.yk())],r),C.q,C.Z,i)
x=t==="hoy"
w=x?"Aqu\xed y ahora":"Hace "+A.KI(g.y)
q=j.e
p=q.ax
w=B.a([B.u(j.c+" / "+h.e+" \xb7 "+j.d.d.toUpperCase()+" \xb7 "+w.toUpperCase(),i,i,i,i,i,p.b61(g.ay,C.cr,11.5,1.1),i,i,i,i)],r)
o=h.f
if(o)w.push(new A.Cp("ACTUAL",C.R,i))
else if(x)w.push(new A.Cp("PRESENTE",C.R,i))
else if(g.w===D.fw)w.push(new A.Cp("GLACIACI\xd3N",D.Bb,i))
x=B.c8(C.K,w,C.b9,C.V,i,C.K,6,10)
w=d?4:6
n=v?C.t:C.eu
m=g.b
n=B.rC(B.u(m,new B.au("preview-title-"+t,s),2,C.aA,i,i,A.vI(a1,g).w2(a0).b64(C.l,1.04,-0.9,C.b2),i,i,i,i),n,new A.blQ(),C.I,C.I,B.yk())
t=d?4:8
s=q.y
s.toString
g=B.a([x,new B.a7(i,w,i,i),n,new B.a7(i,t,i,i),B.u(g.e,i,2,C.aA,i,i,s.cC(C.b0,d?14.5:16.5,1.35),i,i,i,i)],r)
x=j.f
if(x.length!==0){w=d?10:14
t=B.a([],r)
for(s=x.length,n=q.x,l=0;l<x.length;x.length===s||(0,B.p)(x),++l){k=x[l]
t.push(B.O(B.a([new B.bL(k.a.toUpperCase(),i,p.ia(C.as,10,0.8),i,i,i,i,i,i,i,i,i,i),new B.bL(k.b,i,n.yl(C.l,C.cr,15),i,i,i,i,i,i,i,i,i,i)],r),C.r,i,C.e,C.A,0,C.j))}C.c.E(g,B.a([new B.a7(i,w,i,i),B.c8(C.K,t,C.aL,C.V,i,C.K,8,20)],r))}g.push(new B.a7(i,d?10:16,i,i))
x=o?"Seguir en "+m:"Viajar a "+m
g.push(new A.D2(23,!o,B.bo(new A.blR(h,v,q),i,x,46,i,!1,h.r,23,C.a5,i),i))
return B.cm(new B.bn(D.Uo,B.ah(B.a([new B.a7(e,e,u,i),B.aN(B.d7(B.O(g,C.r,i,C.e,C.A,0,C.j),C.q,i,C.a_,i,i,i,i,!1,C.a2),1)],r),C.p,C.e,C.i,42,i),i),i,i)},
$S:387}
A.blQ.prototype={
$2(d,e){var x=B.a3(e,y.k)
if(d!=null)x.push(d)
return B.aA(C.U,x,C.q,C.Z,null)},
$S:104}
A.blR.prototype={
$2(d,e){var x,w,v,u,t=this,s=null,r=t.b?C.t:C.bl
if(e){x=t.a
w=x.f?0.12:0.16
v=w
w=x
x=v}else{x=t.a
w=x.f?0:0.07
v=w
w=x
x=v}x=C.m.u(x)
w=w.f
u=w?"Seguir en esta era":"Viajar a esta era"
u=B.u(u,s,s,s,s,s,t.c.x.cC(C.l,14,1.2),s,s,s,s)
return B.cV(B.ah(B.a([u,B.fk(C.ig,w?C.m:C.R,s,s,17)],y.p),C.p,C.e,C.A,9,s),C.u,x,s,C.I,s,r,s,46,s,D.abr,s,s)},
$S:10}
A.beh.prototype={
$2(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i="PRESENTE",h=a3.d,g=h*0.48,f=C.b.q(g,84,140),e=this.a,d=e.w,a0=e.f,a1=y.W
a1=B.aY(j,B.bE(new B.b2(new B.ag(j,j,j,j,j,new B.co(C.U,C.ak,C.n,a0?B.a([D.i3.u(0.45),D.rR.u(0.45),C.H.u(0.55),C.R.u(0.75)],a1):B.a([C.R.u(0.75),C.H.u(0.55),D.rR.u(0.45),D.i3.u(0.45)],a1),j,j),C.v),C.W,j,j),!0,j),2,j,56,56,g-1,j)
x=a0?"INICIO":i
w=a0?"690 Ma":"Hoy"
v=a0?D.i3:C.R
u=y.p
v=B.a([new A.VU(x,w,v,g,j)],u)
for(x=e.c,w=e.d,t=e.e,s=e.x,r=e.y,q=0;q<x.length;q=l){p=B.a([],u)
if(q>0){o=A.bWH(x[q-1],x[q])
if(o!=null)p.push(new A.ahN(o,g,j))}n=r.$1(x[q])
m=x[q]
l=q+1
k=q===0||A.te(m)!==A.te(x[q-1])
p.push(new A.ao4(m,l,k,m===w,m===t,f,g,s.$1(m),new A.bed(e,q),new A.bee(e,q),n))
C.c.E(v,p)}x=a0?i:"ORIGEN"
w=a0?"Hoy":"690 Ma"
v.push(new A.VU(x,w,a0?C.R:D.i3,g,j))
return B.i2(C.br,B.u4(C.eW,B.tZ(D.WD,B.d7(new B.a7(j,h,B.aA(C.U,B.a([a1,B.ah(v,C.y,C.e,C.i,0,j)],u),C.q,C.Z,j),j),C.q,e.r,C.a_,j,new B.N(d,0,d,0),j,j,!1,C.V)),new A.bef()),j,j,j,j,j,new A.beg(e),j)},
$S:1251}
A.beg.prototype={
$1(d){var x,w,v,u
if(y.P.b(d)&&this.a.r.f.length!==0){x=d.ghW().b!==0?d.ghW().b:d.ghW().a
w=this.a.r
v=w.gbb().at
v.toString
u=C.c.gc0(w.f).Q
u.toString
w.eI(C.b.q(v+x*1.15,0,u))}},
$S:28}
A.bef.prototype={
$1(d){var x=C.b.q(36/Math.max(1,d.c-d.a),0,0.12)
return B.bv(d.gKz(),d.gaju(),C.EO,B.a([0,x,1-x,1],y.n),C.n,null)},
$S:115}
A.bed.prototype={
$0(){var x=this.a
return x.z.$1(x.c[this.b])},
$S:0}
A.bee.prototype={
$0(){var x=this.a
return x.Q.$1(x.c[this.b])},
$S:0}
A.bo0.prototype={
$1(d){return this.a.z.$0()},
$S:67}
A.bo_.prototype={
$1(d){if(d)this.a.z.$0()},
$S:4}
A.bnZ.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=e||m.a.r,j=y.p,i=B.a([],j),h=m.a
if(h.e){x=Math.max(2,m.b-42)
w=m.c
v=w.f
i.push(B.aY(l,B.ah(B.a([B.bN(l,l,C.u,l,l,new B.ag(v,l,l,l,l,l,C.aS),l,5,l,l,l,l,l,5),B.u(w.c+" \xb7 "+w.d.toUpperCase(),l,l,l,l,l,m.d.ax.ia(v,9.5,0.9),l,l,l,l)],j),C.p,C.e,C.A,5,l),l,l,l,l,x,l))}x=m.b
w=Math.max(16,x-22)
v=m.d
u=v.ax
u.toString
t=!k
s=B.a([B.u(m.e,l,l,l,l,l,u.yl(!t||h.f?h.c.ay:C.as.u(0.7),C.cr,10.5),l,l,l,l)],j)
r=h.f
if(r)s.push(B.u("\xb7 ACTUAL",l,l,l,l,l,u.ia(C.R,9.5,0.7),l,l,l,l))
else if(h.c.w===D.fw)s.push(D.De)
i.push(B.aY(l,B.ah(s,C.p,C.e,C.A,5,l),l,l,l,l,w,l))
w=h.w
u=w+28
s=m.f
q=s?C.t:C.tA
p=!t||r?1:0.48
o=r?C.R:h.c.gnj()
n=h.c
p=B.fI(new B.b2(new B.ag(l,l,l,l,l,new B.fp(C.M,0.5,C.n,l,0,B.a([o.u(r?0.6:0.55),n.gnj().u(0)],y.W),D.awk,l),C.aS),C.W,B.hB(l,u),l),C.I,q,l,p)
q=k&&!s?1.1:1
s=s?C.t:D.Bz
i.push(B.aY(l,B.hB(B.aA(C.M,B.a([p,B.ve(C.M,new A.vH("assets/eras/g"+C.f.ej(""+n.as,3,"0")+".webp",w,l),C.fo,s,q)],j),C.q,C.Z,l),u),l,l,l,l,x-14,l))
x=A.vI(d,n)
x=x.w2(!t||r?17:15.5)
x=B.u(n.c,l,2,C.aA,l,l,x.rh(!t||r?C.l:C.b0.u(0.88),1.15),C.ap,l,l,l)
u=A.bWn(n)
v=v.Q
v.toString
i.push(B.aY(l,B.O(B.a([x,B.u(u,l,1,C.aA,l,l,v.yl(!t||r?n.ay:C.as.u(0.82),C.cr,11.5),C.ap,l,l,l)],j),C.p,l,C.e,C.A,2,C.j),l,l,8,8,h.x+w/2+10,l))
return B.aA(C.a6,i,C.q,C.Z,l)},
$S:160}
A.b4L.prototype={
$0(){return this.a.r.$1(this.b)},
$S:0}
A.b4M.prototype={
$0(){return this.a.x.$1(this.b)},
$S:0}
A.b4N.prototype={
$2(d,e){var x,w,v=null,u=B.L(d,C.w,y.l).w.ax?C.t:C.a9,t=this.a,s=t.e,r=s?13:16,q=B.aC(19),p=t.d
if(p)x=0.18
else x=e?0.1:0
x=C.m.u(x)
w=B.z(d).ok.x
w.toString
s=s?12.5:13.5
return new B.S(C.i9,B.cV(B.cm(B.u(t.c,v,1,v,v,v,w.cC(p||e?C.l:C.b0,s,1.2),v,v,v,v),v,1),C.u,v,v,C.I,new B.ag(x,v,v,q,v,v,C.v),u,v,v,v,new B.N(r,0,r,0),v,v),v)},
$S:51}
A.bwc.prototype={
$1(d){if(d)this.a.w.$0()},
$S:4}
A.bwb.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.b,l=m?C.t:C.a9,k=B.aC(20),j=o.a,i=j.e
if(i)x=j.c.gnj().u(0.16)
else x=e?C.m.u(0.08):C.m.u(0.03)
w=o.c
v=w+14
u=i?C.R:j.c.gnj()
t=j.c
u=B.a([u.u(i?0.58:0.45),t.gnj().u(0)],y.W)
s=B.hB(n,v)
r=e&&!m?1.08:1
m=m?C.t:C.jA
q=y.p
v=B.hB(B.aA(C.M,B.a([new B.b2(new B.ag(n,n,n,n,n,new B.fp(C.M,0.5,C.n,n,0,u,D.axu,n),C.aS),C.W,s,n),B.ve(C.M,new A.vH("assets/eras/g"+C.f.ej(""+t.as,3,"0")+".webp",w,n),C.fo,m,r)],q),C.q,C.Z,n),v)
r=o.e
m=r.ax
w=B.a([B.u(o.d+" \xb7 "+A.bWn(t),n,n,n,n,n,m.yl(t.ay,C.cr,10.5),n,n,n,n)],q)
if(i)w.push(new A.Cp("ACTUAL",C.R,n))
if(t.w===D.fw)w.push(D.De)
i=B.c8(C.K,w,C.b9,C.V,n,C.K,2,6)
w=A.vI(d,t)
w=B.u(t.c,n,n,n,n,n,w.w2(j.f?19:21).rh(C.l,1.15),n,n,n,n)
r=r.Q
r.toString
r=B.a([i,w,B.u(t.e,n,2,C.aA,n,n,r.cC(C.b0.u(0.85),12,1.3),n,n,n,n)],q)
j=o.f
if(j.length!==0){i=B.a([],q)
for(w=j.length,p=0;p<j.length;j.length===w||(0,B.p)(j),++p)i.push(new B.bL(j[p].b,n,m.yl(C.bE,C.cr,10.5),n,n,n,n,n,n,n,n,n,n))
r.push(new B.S(C.BL,B.c8(C.K,i,C.aL,C.V,n,C.K,0,10),n))}return B.cV(B.ah(B.a([v,B.aN(B.O(r,C.r,n,C.e,C.A,2,C.j),1)],q),C.p,C.e,C.i,14,n),C.u,n,n,C.I,new B.ag(x,n,n,k,n,n,C.v),l,n,n,n,D.aay,n,n)},
$S:10}
A.b5o.prototype={
$2(d,e){var x=null,w=B.L(d,C.w,y.l).w.ax?C.t:C.bl,v=C.m.u(e?0.1:0)
return B.cV(B.cm(new A.q1(D.C6,C.m,this.a.d,x),x,x),C.u,v,x,C.I,x,w,x,48,x,x,x,48)},
$S:10}
A.aEZ.prototype={
$5$alignment$alignmentPolicy$curve$duration(d,e,f,g,h){var x
d.bo()
x=d.e
if(x!=null)B.qP(x,0.5,C.eK,C.bk,C.t)},
$1(d){var x=null
return this.$5$alignment$alignmentPolicy$curve$duration(d,x,x,x,x)},
$2$alignmentPolicy(d,e){return this.$5$alignment$alignmentPolicy$curve$duration(d,null,e,null,null)},
$4$alignment$curve$duration(d,e,f,g){return this.$5$alignment$alignmentPolicy$curve$duration(d,e,null,f,g)},
$S:201}
A.aGg.prototype={
$1(d){var x,w,v,u,t,s,r,q,p,o
for(x=B.bc(this.a.a,0,y.dc),w=J.a4(x.a),x=x.b,v=new B.b7(w,x),u=this.c,t=d.a,s=this.b;v.p();){r=v.c
r=r>=0?new B.j(x+r,w.gC()):B.Y(B.az())
q=r.b
p=q.a
o=q.c
J.al(t.save())
t.translate(p.a-o.a*s,p.b-o.b*s)
t.scale(s,s)
u[r.a].a0(d,C.k)
t.restore()}},
$S:38}
A.aGf.prototype={
$1(d){var x,w,v,u,t,s=this
d.a3(0.25)
x=s.a
$.o()
w=B.n()
v=s.b
u=s.c
t=s.d
w.skt(B.op(v.a*u*t,v.b*u*t,C.cm))
d.dG(new B.i(0,0,0+x.a,0+x.b),w)
s.e.$1(d)
d.a.restore()},
$S:38}
A.aGh.prototype={
$3(d,e,f){var x,w
if(f<0.004)return
x=this.a.a
$.o()
w=B.n()
w.r=B.rS(0,0,0,f).gl()
w.Q=C.ey
this.b.ho(d,e,x,w)},
$S:1252}
A.aJg.prototype={
$1(d){var x,w,v,u,t=this.a,s=t.y=!1,r=t.w.$0()
if(t.z||r==null||r.y==null)return
x=B.a([],y.x)
for(w=t.x,w=B.dn(w,w.r,B.K(w).c),v=w.$ti.c;w.p();){u=w.d
if(u==null)u=v.a(u)
if(u.y!=null?u.fy!=null:s){u=A.c4O(u,r)
if(u!=null)x.push(u)}}if(!B.da(x,t.a))t.sl(x)},
$S:2}
A.aJh.prototype={
$1(d){var x=d.b9(this.a),w=d.gG()
return B.eU(x,new B.i(0,0,0+w.a,0+w.b))},
$S:1253}
A.aJj.prototype={
$1(d){return this.a.ay=!1},
$S:2}
A.aJi.prototype={
$1(d){var x=this.a
if(x.f.length!==0)x.S()},
$S:2}
A.bmD.prototype={
$0(){var x=this.a,w=this.b
x.b=x.b*10+(w.glx()-48);++x.a;++w.b},
$S:0}
A.aVL.prototype={
$2(d,e){var x=this.a,w=x.d
return B.bm(null,null,null,new A.apE(e,w,x.e,D.avj,new B.cQ(B.a([e,w],y.A))),C.Q)},
$S:50}
A.br4.prototype={
$1(d){return B.I(this.a,this.b,d).rd()+0.05},
$S:1}
A.b71.prototype={
$1(d){var x=this.a
if(x.c!=null&&!x.w)x.a.c.w.$1(!1)},
$S:2}
A.bxK.prototype={
$1(d){return d.a===this.a},
$S:z+53}
A.bxJ.prototype={
$1(d){var x,w,v,u,t,s,r,q=null,p=y.p,o=B.a([],p)
for(x=J.a4(d),w=this.a,v=w.e,u=w.d,w=w.f,t=this.b;x.p();){s=x.gC()
r=s.a
C.c.E(o,B.a([new B.bd(new B.cL(r[2]*2-1,0),q,q,new A.aq_(s,u,v.h(0,r[0])),q),new B.a7(q,t,q,w.h(0,r[0]))],p))}return B.O(o,C.y,q,C.e,C.i,0,C.j)},
$S:z+54}
A.bth.prototype={
$0(){return this.b.d.r.$1(this.a.c)},
$S:0}
A.btg.prototype={
$2(d,e){var x=this,w=null,v=x.a,u=x.c
return new B.a7(v.a,w,B.O(B.a([B.u(x.b,w,w,w,w,w,u.zS(13).en(D.arn),C.ap,w,w,w),B.u(v.c.c,w,w,w,w,w,u.OI(17,C.al).en(D.ES),C.ap,w,w,w),new A.ahD(e,new A.pC(v.c,x.d,v.b,w),w)],y.p),C.p,w,C.e,C.A,2,C.b45),w)},
$S:54}
A.bti.prototype={
$2(d,e){var x=this.a.d
return new A.I3(e,7+C.h.F(x*37,5),x*1.7,new B.cA(this.b,null),null)},
$S:z+55}
A.b1Q.prototype={
$2(d,e){return this.a.wr(d,e)},
$S:22}
A.aYn.prototype={
$2(d,e){var x,w=e.ax
w.toString
x=d.ax
x.toString
return C.b.b7(w,x)},
$S:z+56}
A.aYo.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.b,h=i?16:k.c+16,g=i?260:420
i=k.d
x=B.cD(i)
x=x==null?j:x.ax
if(x==null)x=0
w=(e.b-h)*0.97/Math.max(x,2)
for(h=i.length,x=k.a,v=x.d.b,u=0;u<i.length;i.length===h||(0,B.p)(i),++u){t=i[u]
s=v.h(0,t.z)
s.toString
r=t.ax
r.toString
w=Math.min(w,g/A.au0(t,s,r).b)}h=B.a([],y.p)
s=y.T
i=B.a3(i,s)
i.push(D.nz)
i=B.bc(i,0,s)
s=J.a4(i.a)
i=i.b
r=new B.b7(s,i)
q=k.c
while(r.p()){p={}
o=r.c
o=o>=0?new B.j(i+o,s.gC()):B.Y(B.az())
p.a=null
t=p.a=o.b
n=v.h(0,t.z)
if(n!=null){m=t.ax
m.toString
m=A.au0(t,n,m)
l=Math.max(m.a*w,6)
m=Math.max(m.b*w,6)
p=t===D.nz?j:new A.aYm(p,x)
h.push(new A.aoc(t,n,new B.B(l,m),q,o.a===0,p,j))}}i=k.e
if(i.length!==0)h.push(B.bN(C.aD,new B.bn(C.nD,B.u("Sin medida fiable, no se pueden comparar: "+C.c.aC(i,", ")+".",j,j,j,j,j,k.f.q2(13,C.m.u(0.85)),j,j,j,j),j),C.u,j,j,j,j,j,j,j,D.BI,j,j,j))
return B.O(h,C.y,j,C.e,C.i,0,C.j)},
$S:66}
A.aYm.prototype={
$0(){return this.b.f.$1(this.a.a)},
$S:0}
A.box.prototype={
$1(d){var x=null,w=d?C.Au:x,v=this.a,u=v.r?x:D.yo
v=v.f===0?10:6
return new B.b2(new B.ag(w,x,u,x,x,x,C.v),C.W,new B.S(new B.N(0,v,0,v),this.b,x),x)},
$S:161}
A.bov.prototype={
$2(d,e){return this.a.$1(e)},
$S:52}
A.awu.prototype={
$2(d,e){var x,w,v,u,t,s=this,r=null,q=e.b,p=s.b,o=p?190:20,n=s.c,m=n.a,l=s.d
n=n.b
x=Math.min((q-o)/(m+l.a),114/Math.max(n,l.b))
w=l.a4(0,x)
m=Math.max(m*x,2)
l=s.a
v=l.a3A(new B.B(m,Math.max(n*x,2)))
u=B.u(s.e,r,r,r,r,r,s.f,r,r,r,r)
o=w.a
n=y.p
l=B.a([B.aY(0,s.r?new A.af_(w.a,r):new A.pC(D.nz,s.w,l.a3A(w),r),r,r,0,r,r,r),B.aY(0,new A.pC(l.c,s.x,v,r),r,r,o+16-(v.a-m)/2,r,r,r)],n)
if(p)l.push(B.aY(4,u,r,r,Math.min(o+m+28,q-s.y),r,r,r))
t=new B.a7(q,120,B.aA(C.G,l,C.u,C.Z,r),r)
return p?t:B.O(B.a([t,u],n),C.r,r,C.e,C.A,6,C.j)},
$S:234}
A.brN.prototype={
$0(){var x=this,w=x.a
w.e=x.b
w.f=x.c
w.r=x.d},
$S:0}
A.brO.prototype={
$1(d){this.a.afm(d.a)
return!0},
$S:100}
A.brP.prototype={
$1(d){this.a.afm(d.a)
return!0},
$S:147}
A.brQ.prototype={
$2(d,e){var x,w,v=null,u=this.a,t=u.a
t.toString
u=u.r
x=u?C.q:C.u
w=this.b?C.hQ:new B.a6(0,1/0,e.d,1/0)
return B.d7(new B.bn(w,t.i7(d,u),v),x,v,C.br,v,v,v,v,!1,C.a2)},
$S:136}
A.brS.prototype={
$1(d){return d?C.ac:C.X},
$S:1254}
A.brR.prototype={
$1(d){var x,w,v,u=this.b,t=Math.min(24/(u?d.c-d.a:d.d-d.b),0.5),s=u?C.U:C.a6
u=u?C.ak:C.ab
x=B.a([0,t,1-t,1],y.n)
w=this.c
v=this.a
return new B.co(s,u,C.n,B.a([w.$1(v.e),C.X,C.X,w.$1(v.f)],y.W),x,null).e9(d)},
$S:170}
A.axr.prototype={
$1(d){var x,w,v=B.a([],y.p)
for(x=d.length,w=0;w<d.length;d.length===x||(0,B.p)(d),++w)v.push(new A.mh(d[w],null))
return v},
$S:z+57}
A.axq.prototype={
$0(){return this.b.y.$1(this.a.a)},
$S:0}
A.axs.prototype={
$0(){return this.a.z.$1(D.jG)},
$S:0}
A.axt.prototype={
$0(){return this.a.z.$1(D.jF)},
$S:0}
A.axu.prototype={
$0(){return this.b.Q.$1(this.a.a)},
$S:0}
A.b74.prototype={
$0(){var x=this.a
return x.O(new A.b72(x))},
$S:0}
A.b72.prototype={
$0(){var x=this.a
return x.d=!x.gVb()},
$S:0}
A.b73.prototype={
$2(d,e){var x=null,w=this.a
return new B.bd(C.U,1,1,B.u("Con m\xe1s detalle",x,x,x,x,x,w.oB(14,e?C.l:w.a.ay,C.bn),x,x,x,x),x)},
$S:106}
A.b3c.prototype={
$1(d){return B.mn(0,4,this.a.a*d,12,C.dS)},
$S:1255}
A.bjG.prototype={
$2(d,e){var x=null,w=this.c,v=B.u(this.b,x,x,x,x,x,w.q2(15,D.h7),x,x,x,x)
w=w.zX(34,1.1)
return new B.b2(D.UC,C.W,new B.S(C.tH,B.O(B.a([v,new A.fS(this.a.c.b,w.b5x(e?C.eP:x,0.6),!1,!1,x)],y.p),C.r,x,C.e,C.i,0,C.j),x),x)},
$S:76}
A.bmM.prototype={
$1(d){var x=this.a
if(x.c!=null)x.a.c.r.$1(x.y)},
$S:2}
A.bmK.prototype={
$1(d){this.a.afJ()
return!1},
$S:100}
A.bmL.prototype={
$1(d){var x=this.a,w=this.b
return new B.co(C.a6,C.ab,C.n,B.a([C.ac,C.F,C.F,x.a>0?C.ac:C.F],y.W),B.a([x.c/w,x.b/w,1-x.a/w,1],y.n),null).e9(d)},
$S:170}
A.bwQ.prototype={
$2(d,e){var x=null,w=this.a,v=A.aup(w.b,w.c,e.b,w.d,w.a),u=w.a?v.a.a:x
return new B.a7(u,x,B.u(w.b,x,x,x,x,x,v.b,x,x,x,w.d),x)},
$S:199};(function aliases(){var x=A.a1a.prototype
x.awz=x.i
x=A.a10.prototype
x.awm=x.i
x=A.a11.prototype
x.awo=x.aq
x.awn=x.i
x=A.a12.prototype
x.awp=x.i
x=A.a13.prototype
x.awr=x.aq
x.awq=x.i
x=A.a14.prototype
x.aws=x.i
x=A.a16.prototype
x.awv=x.aq
x.awu=x.i
x=A.a1R.prototype
x.axs=x.i})();(function installTearOffs(){var x=a._static_1,w=a._instance_2u,v=a._instance_0u,u=a._instance_1u,t=a.installStaticTearOff
x(A,"ce9","c8U",6)
w(A.Uy.prototype,"gazg","azh",2)
var s
v(s=A.Uz.prototype,"gazj","azk",0)
u(s,"gazl","azm",13)
v(A.WC.prototype,"ghr","cW",0)
u(A.a5n.prototype,"gaEz","a75",25)
x(A,"cfn","D6",58)
v(s=A.Wn.prototype,"gaax","aay",0)
v(s,"gR5","aEB",0)
v(s=A.N9.prototype,"gZ2","DW",0)
v(s,"gbJ","i",0)
v(s=A.VW.prototype,"gaFQ","a7t",0)
v(s,"gaP3","abs",0)
v(s,"ghr","cW",0)
v(s,"gR9","aEY",0)
u(s,"gaEW","aEX",6)
v(s,"gadu","aVH",0)
v(s,"gaED","aEE",0)
u(s,"gaEI","aEJ",16)
u(s,"gaEK","aEL",17)
u(s,"gaEQ","aER",18)
u(s,"gaES","aET",19)
u(s,"gaEO","aEP",12)
u(s,"gaEM","aEN",21)
w(s,"gaEG","aEH",2)
v(A.Nc.prototype,"gbJ","i",0)
w(A.Nb.prototype,"gaF_","aF0",23)
v(A.a0F.prototype,"ghr","cW",0)
v(A.Na.prototype,"gbJ","i",0)
x(A,"cfo","bBY",59)
v(A.SA.prototype,"gbJ","i",0)
v(s=A.VY.prototype,"ghr","cW",0)
u(s,"gaPi","aby",29)
x(A,"cfs","cix",5)
x(A,"cfp","ceK",5)
x(A,"cfq","chd",5)
x(A,"cfr","ci4",5)
v(s=A.VZ.prototype,"gRd","Re",0)
v(s,"ghr","cW",0)
u(s,"gaVF","aVG",32)
v(s=A.Ng.prototype,"gaoc","bd8",0)
v(s,"gb4m","X7",0)
v(s,"gbfI","bfJ",0)
u(s,"gNv","mn",35)
u(s,"gbgh","bgi",36)
v(s,"gbJ","i",0)
v(s=A.W1.prototype,"gaHT","a8I",0)
v(s,"ga7g","a7h",0)
v(s,"ga7U","aGP",0)
v(s,"gaVu","aVv",0)
v(s,"ga3U","azI",0)
u(s,"gTK","aUi",8)
u(s,"gaFl","aFm",11)
u(s,"gaFq","aFr",11)
w(s,"gaFj","aFk",2)
w(s,"gaM8","a9O",2)
v(s,"ga9K","aLV",0)
u(s,"gabo","aOW",61)
v(s,"gaFg","aFh",0)
u(s=A.W3.prototype,"gaPu","qF",49)
u(s,"gaNp","SM",50)
v(s,"ghr","cW",0)
u(s,"gaGG","wX",8)
u(s,"gaNj","aaz",51)
v(s,"gaNk","aNl",0)
v(s,"gaGs","aGt",0)
w(s,"gaFt","aFu",2)
u(A.a04.prototype,"gaFv","aFw",6)
v(A.OV.prototype,"gbJ","i",0)
v(A.VC.prototype,"gaXD","aXE",0)
v(s=A.Ys.prototype,"gb_b","afJ",0)
v(s,"gVd","b_c",0)
v(A.a0s.prototype,"ghr","cW",0)
t(A,"cho",0,null,["$19$background$backgroundColor$color$decoration$decorationColor$decorationStyle$decorationThickness$fontFeatures$fontSize$fontStyle$fontWeight$foreground$height$letterSpacing$locale$shadows$textBaseline$textStyle$wordSpacing","$0","$2$fontSize$height","$1$fontWeight","$1$height","$2$color$fontWeight","$2$color$fontFeatures","$1$color","$2$color$fontSize","$2$fontSize$fontWeight","$2$color$fontSize","$3$color$fontSize$height","$4$color$fontSize$height$shadows","$4$color$fontSize$height$letterSpacing","$3$color$height$letterSpacing","$2$fontSize$letterSpacing","$1$shadows","$3$color$fontSize$letterSpacing","$3$color$fontWeight$letterSpacing","$1$fontSize","$1$fontFeatures","$1$fontStyle","$3$color$fontSize$height","$2$color$shadows","$2$color$fontWeight","$2$color$letterSpacing","$3$fontSize$fontWeight$height","$2$color$height","$1$letterSpacing","$2$fontSize$fontStyle","$3$color$letterSpacing$shadows","$4$fontSize$height$letterSpacing$shadows","$2$decoration$decorationColor","$3$fontSize$height$letterSpacing","$3$color$fontStyle$fontWeight","$4$color$fontSize$height$shadows","$3$color$fontSize$fontStyle","$3$fontSize$height$shadows","$2$height$shadows","$5$color$fontSize$fontStyle$height$shadows","$4$color$fontSize$fontWeight$height","$2$fontSize$shadows","$3$fontSize$letterSpacing$shadows","$3$color$height$shadows","$3$color$fontSize$letterSpacing","$5$color$fontSize$height$letterSpacing$shadows","$2$color$height","$5$color$fontSize$fontWeight$height$letterSpacing","$3$color$fontSize$shadows","$3$color$decoration$decorationColor","$1$textStyle","$18$background$backgroundColor$color$decoration$decorationColor$decorationStyle$decorationThickness$fontFeatures$fontSize$fontStyle$fontWeight$foreground$height$letterSpacing$locale$shadows$textBaseline$wordSpacing","$3$color$fontFeatures$fontSize","$4$color$fontFeatures$fontSize$letterSpacing","$4$color$height$letterSpacing$shadows","$4$color$fontFeatures$fontSize$height","$2$decoration$decorationThickness","$4$color$decoration$fontSize$shadows","$5$color$decoration$decorationColor$decorationThickness$fontSize","$4$color$fontSize$letterSpacing$shadows","$3$color$fontSize$letterSpacing","$2$color$letterSpacing","$4$fontSize$fontWeight$height$letterSpacing","$4$color$decoration$decorationColor$fontSize","$4$color$fontSize$fontStyle$height","$3$fontSize$fontStyle$height","$3$fontSize$fontWeight$letterSpacing","$4$color$fontSize$height$letterSpacing"],["cc",function(){var r=null
return A.cc(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cc(r,r,r,r,r,r,r,r,d,r,r,r,e,r,r,r,r,r,r)},function(d){var r=null
return A.cc(r,r,r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.cc(r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,r,r,r,r)},function(d,e){var r=null
return A.cc(r,r,d,r,r,r,r,r,r,r,e,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cc(r,r,d,r,r,r,r,e,r,r,r,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.cc(r,r,d,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cc(r,r,d,r,r,r,r,r,e,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cc(r,r,r,r,r,r,r,r,d,r,e,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cc(r,r,d,r,r,r,r,r,e,r,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cc(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cc(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,g,r,r,r)},function(d,e,f,g){var r=null
return A.cc(r,r,d,r,r,r,r,r,e,r,r,r,f,g,r,r,r,r,r)},function(d,e,f){var r=null
return A.cc(r,r,d,r,r,r,r,r,r,r,r,r,e,f,r,r,r,r,r)},function(d,e){var r=null
return A.cc(r,r,r,r,r,r,r,r,d,r,r,r,r,e,r,r,r,r,r)},function(d){var r=null
return A.cc(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,r)},function(d,e,f){var r=null
return A.cc(r,r,d,r,r,r,r,r,e,r,r,r,r,f,r,r,r,r,r)},function(d,e,f){var r=null
return A.cc(r,r,d,r,r,r,r,r,r,r,e,r,r,f,r,r,r,r,r)},function(d){var r=null
return A.cc(r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.cc(r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.cc(r,r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cc(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,r,r,r,r)},function(d,e){var r=null
return A.cc(r,r,d,r,r,r,r,r,r,r,r,r,r,r,r,e,r,r,r)},function(d,e){var r=null
return A.cc(r,r,d,r,r,r,r,r,r,r,e,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cc(r,r,d,r,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r)},function(d,e,f){var r=null
return A.cc(r,r,r,r,r,r,r,r,d,r,e,r,f,r,r,r,r,r,r)},function(d,e){var r=null
return A.cc(r,r,d,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r,r)},function(d){var r=null
return A.cc(r,r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,r,r,r)},function(d,e){var r=null
return A.cc(r,r,r,r,r,r,r,r,d,e,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cc(r,r,d,r,r,r,r,r,r,r,r,r,r,e,r,f,r,r,r)},function(d,e,f,g){var r=null
return A.cc(r,r,r,r,r,r,r,r,d,r,r,r,e,f,r,g,r,r,r)},function(d,e){var r=null
return A.cc(r,r,r,d,e,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cc(r,r,r,r,r,r,r,r,d,r,r,r,e,f,r,r,r,r,r)},function(d,e,f){var r=null
return A.cc(r,r,d,r,r,r,r,r,r,e,f,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cc(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,g,r,r,r)},function(d,e,f){var r=null
return A.cc(r,r,d,r,r,r,r,r,e,f,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cc(r,r,r,r,r,r,r,r,d,r,r,r,e,r,r,f,r,r,r)},function(d,e){var r=null
return A.cc(r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,e,r,r,r)},function(d,e,f,g,h){var r=null
return A.cc(r,r,d,r,r,r,r,r,e,f,r,r,g,r,r,h,r,r,r)},function(d,e,f,g){var r=null
return A.cc(r,r,d,r,r,r,r,r,e,r,f,r,g,r,r,r,r,r,r)},function(d,e){var r=null
return A.cc(r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,e,r,r,r)},function(d,e,f){var r=null
return A.cc(r,r,r,r,r,r,r,r,d,r,r,r,r,e,r,f,r,r,r)},function(d,e,f){var r=null
return A.cc(r,r,d,r,r,r,r,r,r,r,r,r,e,r,r,f,r,r,r)},function(d,e,f){var r=null
return A.cc(r,r,d,r,r,r,r,r,e,r,r,r,r,f,r,r,r,r,r)},function(d,e,f,g,h){var r=null
return A.cc(r,r,d,r,r,r,r,r,e,r,r,r,f,g,r,h,r,r,r)},function(d,e){var r=null
return A.cc(r,r,d,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r,r)},function(d,e,f,g,h){var r=null
return A.cc(r,r,d,r,r,r,r,r,e,r,f,r,g,h,r,r,r,r,r)},function(d,e,f){var r=null
return A.cc(r,r,d,r,r,r,r,r,e,r,r,r,r,r,r,f,r,r,r)},function(d,e,f){var r=null
return A.cc(r,r,d,e,f,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.cc(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,d,r)},function(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,a0,a1,a2){return A.cc(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,a0,a1,null,a2)},function(d,e,f){var r=null
return A.cc(r,r,d,r,r,r,r,e,f,r,r,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cc(r,r,d,r,r,r,r,e,f,r,r,r,r,g,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cc(r,r,d,r,r,r,r,r,r,r,r,r,e,f,r,g,r,r,r)},function(d,e,f,g){var r=null
return A.cc(r,r,d,r,r,r,r,e,f,r,r,r,g,r,r,r,r,r,r)},function(d,e){var r=null
return A.cc(r,r,r,d,r,r,e,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cc(r,r,d,e,r,r,r,r,f,r,r,r,r,r,r,g,r,r,r)},function(d,e,f,g,h){var r=null
return A.cc(r,r,d,e,f,r,g,r,h,r,r,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cc(r,r,d,r,r,r,r,r,e,r,r,r,r,f,r,g,r,r,r)},function(d,e,f){var r=null
return A.cc(r,r,d,r,r,r,r,r,e,r,r,r,r,f,r,r,r,r,r)},function(d,e){var r=null
return A.cc(r,r,d,r,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cc(r,r,r,r,r,r,r,r,d,r,e,r,f,g,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cc(r,r,d,e,f,r,r,r,g,r,r,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cc(r,r,d,r,r,r,r,r,e,f,r,r,g,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cc(r,r,r,r,r,r,r,r,d,e,r,r,f,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cc(r,r,r,r,r,r,r,r,d,r,e,r,r,f,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cc(r,r,d,r,r,r,r,r,e,r,r,r,f,g,r,r,r,r,r)}],4,0)
t(A,"chp",0,null,["$19$background$backgroundColor$color$decoration$decorationColor$decorationStyle$decorationThickness$fontFeatures$fontSize$fontStyle$fontWeight$foreground$height$letterSpacing$locale$shadows$textBaseline$textStyle$wordSpacing","$0","$2$fontSize$height","$1$fontWeight","$1$height","$2$color$fontWeight","$2$color$fontFeatures","$1$color","$2$color$fontSize","$2$fontSize$fontWeight","$2$color$fontSize","$3$color$fontSize$height","$4$color$fontSize$height$shadows","$4$color$fontSize$height$letterSpacing","$3$color$height$letterSpacing","$2$fontSize$letterSpacing","$1$shadows","$3$color$fontSize$letterSpacing","$3$color$fontWeight$letterSpacing","$1$fontSize","$1$fontFeatures","$1$fontStyle","$3$color$fontSize$height","$2$color$shadows","$2$color$fontWeight","$2$color$letterSpacing","$3$fontSize$fontWeight$height","$2$color$height","$1$letterSpacing","$2$fontSize$fontStyle","$3$color$letterSpacing$shadows","$4$fontSize$height$letterSpacing$shadows","$2$decoration$decorationColor","$3$fontSize$height$letterSpacing","$3$color$fontStyle$fontWeight","$4$color$fontSize$height$shadows","$3$color$fontSize$fontStyle","$3$fontSize$height$shadows","$2$height$shadows","$5$color$fontSize$fontStyle$height$shadows","$4$color$fontSize$fontWeight$height","$2$fontSize$shadows","$3$fontSize$letterSpacing$shadows","$3$color$height$shadows","$3$color$fontSize$letterSpacing","$5$color$fontSize$height$letterSpacing$shadows","$2$color$height","$5$color$fontSize$fontWeight$height$letterSpacing","$3$color$fontSize$shadows","$3$color$decoration$decorationColor","$1$textStyle","$18$background$backgroundColor$color$decoration$decorationColor$decorationStyle$decorationThickness$fontFeatures$fontSize$fontStyle$fontWeight$foreground$height$letterSpacing$locale$shadows$textBaseline$wordSpacing","$3$color$fontFeatures$fontSize","$4$color$fontFeatures$fontSize$letterSpacing","$4$color$height$letterSpacing$shadows","$4$color$fontFeatures$fontSize$height","$2$decoration$decorationThickness","$4$color$decoration$fontSize$shadows","$5$color$decoration$decorationColor$decorationThickness$fontSize","$4$color$fontSize$letterSpacing$shadows","$3$color$fontSize$letterSpacing","$2$color$letterSpacing","$4$fontSize$fontWeight$height$letterSpacing","$4$color$decoration$decorationColor$fontSize","$4$color$fontSize$fontStyle$height","$3$fontSize$fontStyle$height","$3$fontSize$fontWeight$letterSpacing","$4$color$fontSize$height$letterSpacing"],["ce",function(){var r=null
return A.ce(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.ce(r,r,r,r,r,r,r,r,d,r,r,r,e,r,r,r,r,r,r)},function(d){var r=null
return A.ce(r,r,r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.ce(r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,r,r,r,r)},function(d,e){var r=null
return A.ce(r,r,d,r,r,r,r,r,r,r,e,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.ce(r,r,d,r,r,r,r,e,r,r,r,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.ce(r,r,d,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.ce(r,r,d,r,r,r,r,r,e,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.ce(r,r,r,r,r,r,r,r,d,r,e,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.ce(r,r,d,r,r,r,r,r,e,r,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.ce(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.ce(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,g,r,r,r)},function(d,e,f,g){var r=null
return A.ce(r,r,d,r,r,r,r,r,e,r,r,r,f,g,r,r,r,r,r)},function(d,e,f){var r=null
return A.ce(r,r,d,r,r,r,r,r,r,r,r,r,e,f,r,r,r,r,r)},function(d,e){var r=null
return A.ce(r,r,r,r,r,r,r,r,d,r,r,r,r,e,r,r,r,r,r)},function(d){var r=null
return A.ce(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,r)},function(d,e,f){var r=null
return A.ce(r,r,d,r,r,r,r,r,e,r,r,r,r,f,r,r,r,r,r)},function(d,e,f){var r=null
return A.ce(r,r,d,r,r,r,r,r,r,r,e,r,r,f,r,r,r,r,r)},function(d){var r=null
return A.ce(r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.ce(r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.ce(r,r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.ce(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,r,r,r,r)},function(d,e){var r=null
return A.ce(r,r,d,r,r,r,r,r,r,r,r,r,r,r,r,e,r,r,r)},function(d,e){var r=null
return A.ce(r,r,d,r,r,r,r,r,r,r,e,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.ce(r,r,d,r,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r)},function(d,e,f){var r=null
return A.ce(r,r,r,r,r,r,r,r,d,r,e,r,f,r,r,r,r,r,r)},function(d,e){var r=null
return A.ce(r,r,d,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r,r)},function(d){var r=null
return A.ce(r,r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,r,r,r)},function(d,e){var r=null
return A.ce(r,r,r,r,r,r,r,r,d,e,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.ce(r,r,d,r,r,r,r,r,r,r,r,r,r,e,r,f,r,r,r)},function(d,e,f,g){var r=null
return A.ce(r,r,r,r,r,r,r,r,d,r,r,r,e,f,r,g,r,r,r)},function(d,e){var r=null
return A.ce(r,r,r,d,e,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.ce(r,r,r,r,r,r,r,r,d,r,r,r,e,f,r,r,r,r,r)},function(d,e,f){var r=null
return A.ce(r,r,d,r,r,r,r,r,r,e,f,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.ce(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,g,r,r,r)},function(d,e,f){var r=null
return A.ce(r,r,d,r,r,r,r,r,e,f,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.ce(r,r,r,r,r,r,r,r,d,r,r,r,e,r,r,f,r,r,r)},function(d,e){var r=null
return A.ce(r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,e,r,r,r)},function(d,e,f,g,h){var r=null
return A.ce(r,r,d,r,r,r,r,r,e,f,r,r,g,r,r,h,r,r,r)},function(d,e,f,g){var r=null
return A.ce(r,r,d,r,r,r,r,r,e,r,f,r,g,r,r,r,r,r,r)},function(d,e){var r=null
return A.ce(r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,e,r,r,r)},function(d,e,f){var r=null
return A.ce(r,r,r,r,r,r,r,r,d,r,r,r,r,e,r,f,r,r,r)},function(d,e,f){var r=null
return A.ce(r,r,d,r,r,r,r,r,r,r,r,r,e,r,r,f,r,r,r)},function(d,e,f){var r=null
return A.ce(r,r,d,r,r,r,r,r,e,r,r,r,r,f,r,r,r,r,r)},function(d,e,f,g,h){var r=null
return A.ce(r,r,d,r,r,r,r,r,e,r,r,r,f,g,r,h,r,r,r)},function(d,e){var r=null
return A.ce(r,r,d,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r,r)},function(d,e,f,g,h){var r=null
return A.ce(r,r,d,r,r,r,r,r,e,r,f,r,g,h,r,r,r,r,r)},function(d,e,f){var r=null
return A.ce(r,r,d,r,r,r,r,r,e,r,r,r,r,r,r,f,r,r,r)},function(d,e,f){var r=null
return A.ce(r,r,d,e,f,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.ce(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,d,r)},function(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,a0,a1,a2){return A.ce(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,a0,a1,null,a2)},function(d,e,f){var r=null
return A.ce(r,r,d,r,r,r,r,e,f,r,r,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.ce(r,r,d,r,r,r,r,e,f,r,r,r,r,g,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.ce(r,r,d,r,r,r,r,r,r,r,r,r,e,f,r,g,r,r,r)},function(d,e,f,g){var r=null
return A.ce(r,r,d,r,r,r,r,e,f,r,r,r,g,r,r,r,r,r,r)},function(d,e){var r=null
return A.ce(r,r,r,d,r,r,e,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.ce(r,r,d,e,r,r,r,r,f,r,r,r,r,r,r,g,r,r,r)},function(d,e,f,g,h){var r=null
return A.ce(r,r,d,e,f,r,g,r,h,r,r,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.ce(r,r,d,r,r,r,r,r,e,r,r,r,r,f,r,g,r,r,r)},function(d,e,f){var r=null
return A.ce(r,r,d,r,r,r,r,r,e,r,r,r,r,f,r,r,r,r,r)},function(d,e){var r=null
return A.ce(r,r,d,r,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.ce(r,r,r,r,r,r,r,r,d,r,e,r,f,g,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.ce(r,r,d,e,f,r,r,r,g,r,r,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.ce(r,r,d,r,r,r,r,r,e,f,r,r,g,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.ce(r,r,r,r,r,r,r,r,d,e,r,r,f,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.ce(r,r,r,r,r,r,r,r,d,r,e,r,r,f,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.ce(r,r,d,r,r,r,r,r,e,r,r,r,f,g,r,r,r,r,r)}],4,0)
t(A,"chq",0,null,["$19$background$backgroundColor$color$decoration$decorationColor$decorationStyle$decorationThickness$fontFeatures$fontSize$fontStyle$fontWeight$foreground$height$letterSpacing$locale$shadows$textBaseline$textStyle$wordSpacing","$0","$2$fontSize$height","$1$fontWeight","$1$height","$2$color$fontWeight","$2$color$fontFeatures","$1$color","$2$color$fontSize","$2$fontSize$fontWeight","$2$color$fontSize","$3$color$fontSize$height","$4$color$fontSize$height$shadows","$4$color$fontSize$height$letterSpacing","$3$color$height$letterSpacing","$2$fontSize$letterSpacing","$1$shadows","$3$color$fontSize$letterSpacing","$3$color$fontWeight$letterSpacing","$1$fontSize","$1$fontFeatures","$1$fontStyle","$3$color$fontSize$height","$2$color$shadows","$2$color$fontWeight","$2$color$letterSpacing","$3$fontSize$fontWeight$height","$2$color$height","$1$letterSpacing","$2$fontSize$fontStyle","$3$color$letterSpacing$shadows","$4$fontSize$height$letterSpacing$shadows","$2$decoration$decorationColor","$3$fontSize$height$letterSpacing","$3$color$fontStyle$fontWeight","$4$color$fontSize$height$shadows","$3$color$fontSize$fontStyle","$3$fontSize$height$shadows","$2$height$shadows","$5$color$fontSize$fontStyle$height$shadows","$4$color$fontSize$fontWeight$height","$2$fontSize$shadows","$3$fontSize$letterSpacing$shadows","$3$color$height$shadows","$3$color$fontSize$letterSpacing","$5$color$fontSize$height$letterSpacing$shadows","$2$color$height","$5$color$fontSize$fontWeight$height$letterSpacing","$3$color$fontSize$shadows","$3$color$decoration$decorationColor","$1$textStyle","$18$background$backgroundColor$color$decoration$decorationColor$decorationStyle$decorationThickness$fontFeatures$fontSize$fontStyle$fontWeight$foreground$height$letterSpacing$locale$shadows$textBaseline$wordSpacing","$3$color$fontFeatures$fontSize","$4$color$fontFeatures$fontSize$letterSpacing","$4$color$height$letterSpacing$shadows","$4$color$fontFeatures$fontSize$height","$2$decoration$decorationThickness","$4$color$decoration$fontSize$shadows","$5$color$decoration$decorationColor$decorationThickness$fontSize","$4$color$fontSize$letterSpacing$shadows","$3$color$fontSize$letterSpacing","$2$color$letterSpacing","$4$fontSize$fontWeight$height$letterSpacing","$4$color$decoration$decorationColor$fontSize","$4$color$fontSize$fontStyle$height","$3$fontSize$fontStyle$height","$3$fontSize$fontWeight$letterSpacing","$4$color$fontSize$height$letterSpacing"],["cf",function(){var r=null
return A.cf(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cf(r,r,r,r,r,r,r,r,d,r,r,r,e,r,r,r,r,r,r)},function(d){var r=null
return A.cf(r,r,r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.cf(r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,r,r,r,r)},function(d,e){var r=null
return A.cf(r,r,d,r,r,r,r,r,r,r,e,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cf(r,r,d,r,r,r,r,e,r,r,r,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.cf(r,r,d,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cf(r,r,d,r,r,r,r,r,e,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cf(r,r,r,r,r,r,r,r,d,r,e,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cf(r,r,d,r,r,r,r,r,e,r,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cf(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cf(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,g,r,r,r)},function(d,e,f,g){var r=null
return A.cf(r,r,d,r,r,r,r,r,e,r,r,r,f,g,r,r,r,r,r)},function(d,e,f){var r=null
return A.cf(r,r,d,r,r,r,r,r,r,r,r,r,e,f,r,r,r,r,r)},function(d,e){var r=null
return A.cf(r,r,r,r,r,r,r,r,d,r,r,r,r,e,r,r,r,r,r)},function(d){var r=null
return A.cf(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,r)},function(d,e,f){var r=null
return A.cf(r,r,d,r,r,r,r,r,e,r,r,r,r,f,r,r,r,r,r)},function(d,e,f){var r=null
return A.cf(r,r,d,r,r,r,r,r,r,r,e,r,r,f,r,r,r,r,r)},function(d){var r=null
return A.cf(r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.cf(r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.cf(r,r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cf(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,r,r,r,r)},function(d,e){var r=null
return A.cf(r,r,d,r,r,r,r,r,r,r,r,r,r,r,r,e,r,r,r)},function(d,e){var r=null
return A.cf(r,r,d,r,r,r,r,r,r,r,e,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cf(r,r,d,r,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r)},function(d,e,f){var r=null
return A.cf(r,r,r,r,r,r,r,r,d,r,e,r,f,r,r,r,r,r,r)},function(d,e){var r=null
return A.cf(r,r,d,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r,r)},function(d){var r=null
return A.cf(r,r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,r,r,r)},function(d,e){var r=null
return A.cf(r,r,r,r,r,r,r,r,d,e,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cf(r,r,d,r,r,r,r,r,r,r,r,r,r,e,r,f,r,r,r)},function(d,e,f,g){var r=null
return A.cf(r,r,r,r,r,r,r,r,d,r,r,r,e,f,r,g,r,r,r)},function(d,e){var r=null
return A.cf(r,r,r,d,e,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cf(r,r,r,r,r,r,r,r,d,r,r,r,e,f,r,r,r,r,r)},function(d,e,f){var r=null
return A.cf(r,r,d,r,r,r,r,r,r,e,f,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cf(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,g,r,r,r)},function(d,e,f){var r=null
return A.cf(r,r,d,r,r,r,r,r,e,f,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cf(r,r,r,r,r,r,r,r,d,r,r,r,e,r,r,f,r,r,r)},function(d,e){var r=null
return A.cf(r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,e,r,r,r)},function(d,e,f,g,h){var r=null
return A.cf(r,r,d,r,r,r,r,r,e,f,r,r,g,r,r,h,r,r,r)},function(d,e,f,g){var r=null
return A.cf(r,r,d,r,r,r,r,r,e,r,f,r,g,r,r,r,r,r,r)},function(d,e){var r=null
return A.cf(r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,e,r,r,r)},function(d,e,f){var r=null
return A.cf(r,r,r,r,r,r,r,r,d,r,r,r,r,e,r,f,r,r,r)},function(d,e,f){var r=null
return A.cf(r,r,d,r,r,r,r,r,r,r,r,r,e,r,r,f,r,r,r)},function(d,e,f){var r=null
return A.cf(r,r,d,r,r,r,r,r,e,r,r,r,r,f,r,r,r,r,r)},function(d,e,f,g,h){var r=null
return A.cf(r,r,d,r,r,r,r,r,e,r,r,r,f,g,r,h,r,r,r)},function(d,e){var r=null
return A.cf(r,r,d,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r,r)},function(d,e,f,g,h){var r=null
return A.cf(r,r,d,r,r,r,r,r,e,r,f,r,g,h,r,r,r,r,r)},function(d,e,f){var r=null
return A.cf(r,r,d,r,r,r,r,r,e,r,r,r,r,r,r,f,r,r,r)},function(d,e,f){var r=null
return A.cf(r,r,d,e,f,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.cf(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,d,r)},function(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,a0,a1,a2){return A.cf(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,a0,a1,null,a2)},function(d,e,f){var r=null
return A.cf(r,r,d,r,r,r,r,e,f,r,r,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cf(r,r,d,r,r,r,r,e,f,r,r,r,r,g,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cf(r,r,d,r,r,r,r,r,r,r,r,r,e,f,r,g,r,r,r)},function(d,e,f,g){var r=null
return A.cf(r,r,d,r,r,r,r,e,f,r,r,r,g,r,r,r,r,r,r)},function(d,e){var r=null
return A.cf(r,r,r,d,r,r,e,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cf(r,r,d,e,r,r,r,r,f,r,r,r,r,r,r,g,r,r,r)},function(d,e,f,g,h){var r=null
return A.cf(r,r,d,e,f,r,g,r,h,r,r,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cf(r,r,d,r,r,r,r,r,e,r,r,r,r,f,r,g,r,r,r)},function(d,e,f){var r=null
return A.cf(r,r,d,r,r,r,r,r,e,r,r,r,r,f,r,r,r,r,r)},function(d,e){var r=null
return A.cf(r,r,d,r,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cf(r,r,r,r,r,r,r,r,d,r,e,r,f,g,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cf(r,r,d,e,f,r,r,r,g,r,r,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cf(r,r,d,r,r,r,r,r,e,f,r,r,g,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cf(r,r,r,r,r,r,r,r,d,e,r,r,f,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cf(r,r,r,r,r,r,r,r,d,r,e,r,r,f,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cf(r,r,d,r,r,r,r,r,e,r,r,r,f,g,r,r,r,r,r)}],4,0)
t(A,"chr",0,null,["$19$background$backgroundColor$color$decoration$decorationColor$decorationStyle$decorationThickness$fontFeatures$fontSize$fontStyle$fontWeight$foreground$height$letterSpacing$locale$shadows$textBaseline$textStyle$wordSpacing","$0","$2$fontSize$height","$1$fontWeight","$1$height","$2$color$fontWeight","$2$color$fontFeatures","$1$color","$2$color$fontSize","$2$fontSize$fontWeight","$2$color$fontSize","$3$color$fontSize$height","$4$color$fontSize$height$shadows","$4$color$fontSize$height$letterSpacing","$3$color$height$letterSpacing","$2$fontSize$letterSpacing","$1$shadows","$3$color$fontSize$letterSpacing","$3$color$fontWeight$letterSpacing","$1$fontSize","$1$fontFeatures","$1$fontStyle","$3$color$fontSize$height","$2$color$shadows","$2$color$fontWeight","$2$color$letterSpacing","$3$fontSize$fontWeight$height","$2$color$height","$1$letterSpacing","$2$fontSize$fontStyle","$3$color$letterSpacing$shadows","$4$fontSize$height$letterSpacing$shadows","$2$decoration$decorationColor","$3$fontSize$height$letterSpacing","$3$color$fontStyle$fontWeight","$4$color$fontSize$height$shadows","$3$color$fontSize$fontStyle","$3$fontSize$height$shadows","$2$height$shadows","$5$color$fontSize$fontStyle$height$shadows","$4$color$fontSize$fontWeight$height","$2$fontSize$shadows","$3$fontSize$letterSpacing$shadows","$3$color$height$shadows","$3$color$fontSize$letterSpacing","$5$color$fontSize$height$letterSpacing$shadows","$2$color$height","$5$color$fontSize$fontWeight$height$letterSpacing","$3$color$fontSize$shadows","$3$color$decoration$decorationColor","$1$textStyle","$18$background$backgroundColor$color$decoration$decorationColor$decorationStyle$decorationThickness$fontFeatures$fontSize$fontStyle$fontWeight$foreground$height$letterSpacing$locale$shadows$textBaseline$wordSpacing","$3$color$fontFeatures$fontSize","$4$color$fontFeatures$fontSize$letterSpacing","$4$color$height$letterSpacing$shadows","$4$color$fontFeatures$fontSize$height","$2$decoration$decorationThickness","$4$color$decoration$fontSize$shadows","$5$color$decoration$decorationColor$decorationThickness$fontSize","$4$color$fontSize$letterSpacing$shadows","$3$color$fontSize$letterSpacing","$2$color$letterSpacing","$4$fontSize$fontWeight$height$letterSpacing","$4$color$decoration$decorationColor$fontSize","$4$color$fontSize$fontStyle$height","$3$fontSize$fontStyle$height","$3$fontSize$fontWeight$letterSpacing","$4$color$fontSize$height$letterSpacing"],["cg",function(){var r=null
return A.cg(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cg(r,r,r,r,r,r,r,r,d,r,r,r,e,r,r,r,r,r,r)},function(d){var r=null
return A.cg(r,r,r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.cg(r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,r,r,r,r)},function(d,e){var r=null
return A.cg(r,r,d,r,r,r,r,r,r,r,e,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cg(r,r,d,r,r,r,r,e,r,r,r,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.cg(r,r,d,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cg(r,r,d,r,r,r,r,r,e,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cg(r,r,r,r,r,r,r,r,d,r,e,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cg(r,r,d,r,r,r,r,r,e,r,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cg(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cg(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,g,r,r,r)},function(d,e,f,g){var r=null
return A.cg(r,r,d,r,r,r,r,r,e,r,r,r,f,g,r,r,r,r,r)},function(d,e,f){var r=null
return A.cg(r,r,d,r,r,r,r,r,r,r,r,r,e,f,r,r,r,r,r)},function(d,e){var r=null
return A.cg(r,r,r,r,r,r,r,r,d,r,r,r,r,e,r,r,r,r,r)},function(d){var r=null
return A.cg(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,r)},function(d,e,f){var r=null
return A.cg(r,r,d,r,r,r,r,r,e,r,r,r,r,f,r,r,r,r,r)},function(d,e,f){var r=null
return A.cg(r,r,d,r,r,r,r,r,r,r,e,r,r,f,r,r,r,r,r)},function(d){var r=null
return A.cg(r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.cg(r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.cg(r,r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cg(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,r,r,r,r)},function(d,e){var r=null
return A.cg(r,r,d,r,r,r,r,r,r,r,r,r,r,r,r,e,r,r,r)},function(d,e){var r=null
return A.cg(r,r,d,r,r,r,r,r,r,r,e,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.cg(r,r,d,r,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r)},function(d,e,f){var r=null
return A.cg(r,r,r,r,r,r,r,r,d,r,e,r,f,r,r,r,r,r,r)},function(d,e){var r=null
return A.cg(r,r,d,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r,r)},function(d){var r=null
return A.cg(r,r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,r,r,r)},function(d,e){var r=null
return A.cg(r,r,r,r,r,r,r,r,d,e,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cg(r,r,d,r,r,r,r,r,r,r,r,r,r,e,r,f,r,r,r)},function(d,e,f,g){var r=null
return A.cg(r,r,r,r,r,r,r,r,d,r,r,r,e,f,r,g,r,r,r)},function(d,e){var r=null
return A.cg(r,r,r,d,e,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cg(r,r,r,r,r,r,r,r,d,r,r,r,e,f,r,r,r,r,r)},function(d,e,f){var r=null
return A.cg(r,r,d,r,r,r,r,r,r,e,f,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cg(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,g,r,r,r)},function(d,e,f){var r=null
return A.cg(r,r,d,r,r,r,r,r,e,f,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cg(r,r,r,r,r,r,r,r,d,r,r,r,e,r,r,f,r,r,r)},function(d,e){var r=null
return A.cg(r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,e,r,r,r)},function(d,e,f,g,h){var r=null
return A.cg(r,r,d,r,r,r,r,r,e,f,r,r,g,r,r,h,r,r,r)},function(d,e,f,g){var r=null
return A.cg(r,r,d,r,r,r,r,r,e,r,f,r,g,r,r,r,r,r,r)},function(d,e){var r=null
return A.cg(r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,e,r,r,r)},function(d,e,f){var r=null
return A.cg(r,r,r,r,r,r,r,r,d,r,r,r,r,e,r,f,r,r,r)},function(d,e,f){var r=null
return A.cg(r,r,d,r,r,r,r,r,r,r,r,r,e,r,r,f,r,r,r)},function(d,e,f){var r=null
return A.cg(r,r,d,r,r,r,r,r,e,r,r,r,r,f,r,r,r,r,r)},function(d,e,f,g,h){var r=null
return A.cg(r,r,d,r,r,r,r,r,e,r,r,r,f,g,r,h,r,r,r)},function(d,e){var r=null
return A.cg(r,r,d,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r,r)},function(d,e,f,g,h){var r=null
return A.cg(r,r,d,r,r,r,r,r,e,r,f,r,g,h,r,r,r,r,r)},function(d,e,f){var r=null
return A.cg(r,r,d,r,r,r,r,r,e,r,r,r,r,r,r,f,r,r,r)},function(d,e,f){var r=null
return A.cg(r,r,d,e,f,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.cg(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,d,r)},function(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,a0,a1,a2){return A.cg(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,a0,a1,null,a2)},function(d,e,f){var r=null
return A.cg(r,r,d,r,r,r,r,e,f,r,r,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cg(r,r,d,r,r,r,r,e,f,r,r,r,r,g,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cg(r,r,d,r,r,r,r,r,r,r,r,r,e,f,r,g,r,r,r)},function(d,e,f,g){var r=null
return A.cg(r,r,d,r,r,r,r,e,f,r,r,r,g,r,r,r,r,r,r)},function(d,e){var r=null
return A.cg(r,r,r,d,r,r,e,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cg(r,r,d,e,r,r,r,r,f,r,r,r,r,r,r,g,r,r,r)},function(d,e,f,g,h){var r=null
return A.cg(r,r,d,e,f,r,g,r,h,r,r,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cg(r,r,d,r,r,r,r,r,e,r,r,r,r,f,r,g,r,r,r)},function(d,e,f){var r=null
return A.cg(r,r,d,r,r,r,r,r,e,r,r,r,r,f,r,r,r,r,r)},function(d,e){var r=null
return A.cg(r,r,d,r,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cg(r,r,r,r,r,r,r,r,d,r,e,r,f,g,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cg(r,r,d,e,f,r,r,r,g,r,r,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cg(r,r,d,r,r,r,r,r,e,f,r,r,g,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cg(r,r,r,r,r,r,r,r,d,e,r,r,f,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.cg(r,r,r,r,r,r,r,r,d,r,e,r,r,f,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.cg(r,r,d,r,r,r,r,r,e,r,r,r,f,g,r,r,r,r,r)}],4,0)
t(A,"chs",0,null,["$19$background$backgroundColor$color$decoration$decorationColor$decorationStyle$decorationThickness$fontFeatures$fontSize$fontStyle$fontWeight$foreground$height$letterSpacing$locale$shadows$textBaseline$textStyle$wordSpacing","$0","$2$fontSize$height","$1$fontWeight","$1$height","$2$color$fontWeight","$2$color$fontFeatures","$1$color","$2$color$fontSize","$2$fontSize$fontWeight","$2$color$fontSize","$3$color$fontSize$height","$4$color$fontSize$height$shadows","$4$color$fontSize$height$letterSpacing","$3$color$height$letterSpacing","$2$fontSize$letterSpacing","$1$shadows","$3$color$fontSize$letterSpacing","$3$color$fontWeight$letterSpacing","$1$fontSize","$1$fontFeatures","$1$fontStyle","$3$color$fontSize$height","$2$color$shadows","$2$color$fontWeight","$2$color$letterSpacing","$3$fontSize$fontWeight$height","$2$color$height","$1$letterSpacing","$2$fontSize$fontStyle","$3$color$letterSpacing$shadows","$4$fontSize$height$letterSpacing$shadows","$2$decoration$decorationColor","$3$fontSize$height$letterSpacing","$3$color$fontStyle$fontWeight","$4$color$fontSize$height$shadows","$3$color$fontSize$fontStyle","$3$fontSize$height$shadows","$2$height$shadows","$5$color$fontSize$fontStyle$height$shadows","$4$color$fontSize$fontWeight$height","$2$fontSize$shadows","$3$fontSize$letterSpacing$shadows","$3$color$height$shadows","$3$color$fontSize$letterSpacing","$5$color$fontSize$height$letterSpacing$shadows","$2$color$height","$5$color$fontSize$fontWeight$height$letterSpacing","$3$color$fontSize$shadows","$3$color$decoration$decorationColor","$1$textStyle","$18$background$backgroundColor$color$decoration$decorationColor$decorationStyle$decorationThickness$fontFeatures$fontSize$fontStyle$fontWeight$foreground$height$letterSpacing$locale$shadows$textBaseline$wordSpacing","$3$color$fontFeatures$fontSize","$4$color$fontFeatures$fontSize$letterSpacing","$4$color$height$letterSpacing$shadows","$4$color$fontFeatures$fontSize$height","$2$decoration$decorationThickness","$4$color$decoration$fontSize$shadows","$5$color$decoration$decorationColor$decorationThickness$fontSize","$4$color$fontSize$letterSpacing$shadows","$3$color$fontSize$letterSpacing","$2$color$letterSpacing","$4$fontSize$fontWeight$height$letterSpacing","$4$color$decoration$decorationColor$fontSize","$4$color$fontSize$fontStyle$height","$3$fontSize$fontStyle$height","$3$fontSize$fontWeight$letterSpacing","$4$color$fontSize$height$letterSpacing"],["ci",function(){var r=null
return A.ci(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.ci(r,r,r,r,r,r,r,r,d,r,r,r,e,r,r,r,r,r,r)},function(d){var r=null
return A.ci(r,r,r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.ci(r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,r,r,r,r)},function(d,e){var r=null
return A.ci(r,r,d,r,r,r,r,r,r,r,e,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.ci(r,r,d,r,r,r,r,e,r,r,r,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.ci(r,r,d,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.ci(r,r,d,r,r,r,r,r,e,r,r,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.ci(r,r,r,r,r,r,r,r,d,r,e,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.ci(r,r,d,r,r,r,r,r,e,r,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.ci(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.ci(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,g,r,r,r)},function(d,e,f,g){var r=null
return A.ci(r,r,d,r,r,r,r,r,e,r,r,r,f,g,r,r,r,r,r)},function(d,e,f){var r=null
return A.ci(r,r,d,r,r,r,r,r,r,r,r,r,e,f,r,r,r,r,r)},function(d,e){var r=null
return A.ci(r,r,r,r,r,r,r,r,d,r,r,r,r,e,r,r,r,r,r)},function(d){var r=null
return A.ci(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,r)},function(d,e,f){var r=null
return A.ci(r,r,d,r,r,r,r,r,e,r,r,r,r,f,r,r,r,r,r)},function(d,e,f){var r=null
return A.ci(r,r,d,r,r,r,r,r,r,r,e,r,r,f,r,r,r,r,r)},function(d){var r=null
return A.ci(r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.ci(r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.ci(r,r,r,r,r,r,r,r,r,d,r,r,r,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.ci(r,r,d,r,r,r,r,r,e,r,r,r,f,r,r,r,r,r,r)},function(d,e){var r=null
return A.ci(r,r,d,r,r,r,r,r,r,r,r,r,r,r,r,e,r,r,r)},function(d,e){var r=null
return A.ci(r,r,d,r,r,r,r,r,r,r,e,r,r,r,r,r,r,r,r)},function(d,e){var r=null
return A.ci(r,r,d,r,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r)},function(d,e,f){var r=null
return A.ci(r,r,r,r,r,r,r,r,d,r,e,r,f,r,r,r,r,r,r)},function(d,e){var r=null
return A.ci(r,r,d,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r,r)},function(d){var r=null
return A.ci(r,r,r,r,r,r,r,r,r,r,r,r,r,d,r,r,r,r,r)},function(d,e){var r=null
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
return A.ci(r,r,d,r,r,r,r,r,r,r,r,r,e,r,r,f,r,r,r)},function(d,e,f){var r=null
return A.ci(r,r,d,r,r,r,r,r,e,r,r,r,r,f,r,r,r,r,r)},function(d,e,f,g,h){var r=null
return A.ci(r,r,d,r,r,r,r,r,e,r,r,r,f,g,r,h,r,r,r)},function(d,e){var r=null
return A.ci(r,r,d,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r,r)},function(d,e,f,g,h){var r=null
return A.ci(r,r,d,r,r,r,r,r,e,r,f,r,g,h,r,r,r,r,r)},function(d,e,f){var r=null
return A.ci(r,r,d,r,r,r,r,r,e,r,r,r,r,r,r,f,r,r,r)},function(d,e,f){var r=null
return A.ci(r,r,d,e,f,r,r,r,r,r,r,r,r,r,r,r,r,r,r)},function(d){var r=null
return A.ci(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,d,r)},function(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,a0,a1,a2){return A.ci(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,a0,a1,null,a2)},function(d,e,f){var r=null
return A.ci(r,r,d,r,r,r,r,e,f,r,r,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.ci(r,r,d,r,r,r,r,e,f,r,r,r,r,g,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.ci(r,r,d,r,r,r,r,r,r,r,r,r,e,f,r,g,r,r,r)},function(d,e,f,g){var r=null
return A.ci(r,r,d,r,r,r,r,e,f,r,r,r,g,r,r,r,r,r,r)},function(d,e){var r=null
return A.ci(r,r,r,d,r,r,e,r,r,r,r,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.ci(r,r,d,e,r,r,r,r,f,r,r,r,r,r,r,g,r,r,r)},function(d,e,f,g,h){var r=null
return A.ci(r,r,d,e,f,r,g,r,h,r,r,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.ci(r,r,d,r,r,r,r,r,e,r,r,r,r,f,r,g,r,r,r)},function(d,e,f){var r=null
return A.ci(r,r,d,r,r,r,r,r,e,r,r,r,r,f,r,r,r,r,r)},function(d,e){var r=null
return A.ci(r,r,d,r,r,r,r,r,r,r,r,r,r,e,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.ci(r,r,r,r,r,r,r,r,d,r,e,r,f,g,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.ci(r,r,d,e,f,r,r,r,g,r,r,r,r,r,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.ci(r,r,d,r,r,r,r,r,e,f,r,r,g,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.ci(r,r,r,r,r,r,r,r,d,e,r,r,f,r,r,r,r,r,r)},function(d,e,f){var r=null
return A.ci(r,r,r,r,r,r,r,r,d,r,e,r,r,f,r,r,r,r,r)},function(d,e,f,g){var r=null
return A.ci(r,r,d,r,r,r,r,r,e,r,r,r,f,g,r,r,r,r,r)}],4,0)})();(function inheritance(){var x=a.mixinHard,w=a.mixin,v=a.inherit,u=a.inheritMany
v(A.abP,B.Ek)
v(A.at_,B.d2)
v(A.at0,A.at_)
v(A.at1,A.at0)
v(A.anw,A.at1)
u(B.a2,[A.NQ,A.tw,A.oZ,A.hJ,A.Ny,A.aPW,A.u5,A.a5t,A.ze,A.fW,A.eS,A.a8C,A.E1,A.a5o,A.a5n,A.t4,A.vJ,A.aD5,A.q3,A.pg,A.oc,A.EP,A.xT,A.vK,A.b0i,A.aPX,A.Z3,A.vQ,A.aGe,A.bmC,A.bxH])
u(B.V,[A.pC,A.KZ,A.L_,A.WB,A.vH,A.N7,A.zv,A.N8,A.a0E,A.zi,A.Nd,A.Nh,A.Nj,A.a03,A.VB,A.xf,A.VD,A.Yq,A.fS])
u(B.a_,[A.Uw,A.Uy,A.Uz,A.asz,A.agF,A.agE,A.a1a,A.a10,A.atG,A.a12,A.a13,A.W1,A.a16,A.a1R,A.VC,A.app,A.ag6,A.Ys,A.atE])
u(B.rQ,[A.b1S,A.bzT,A.b1Y,A.btj,A.bcW,A.bcT,A.axv,A.axx,A.aD4,A.b8s,A.aYI,A.aDd,A.bb2,A.b8B,A.b8y,A.b8C,A.b8x,A.b8z,A.aD6,A.aDn,A.aDk,A.aDl,A.aDm,A.aPY,A.aDK,A.b8N,A.b95,A.b91,A.b9j,A.b8R,A.b93,A.b97,A.b98,A.b9i,A.b8O,A.b92,A.b8U,A.b8T,A.b8V,A.b8S,A.b99,A.b9a,A.b9b,A.b9c,A.b9f,A.b9g,A.b9e,A.b8Z,A.b8X,A.b8W,A.b8Y,A.b9H,A.b9F,A.b9M,A.b9N,A.b9P,A.b9R,A.b9S,A.b9T,A.bed,A.bee,A.b4L,A.b4M,A.bmD,A.bth,A.aYm,A.brN,A.axq,A.axs,A.axt,A.axu,A.b74,A.b72])
u(B.rR,[A.b1T,A.b1U,A.b5n,A.bad,A.b1Z,A.btk,A.bcY,A.bcX,A.bcU,A.b4D,A.axw,A.b8t,A.b8r,A.bcA,A.bcC,A.b1R,A.aYH,A.aDa,A.avv,A.avw,A.aUD,A.aDc,A.buT,A.aI2,A.b8A,A.b8E,A.aDh,A.aDA,A.aDz,A.aDC,A.bxa,A.aDu,A.aDq,A.aDw,A.aDF,A.aOn,A.b8I,A.b8H,A.b0j,A.bmX,A.bmU,A.bxB,A.b9o,A.b9n,A.b9O,A.b9V,A.b9I,A.blS,A.blQ,A.blR,A.beh,A.bnZ,A.b4N,A.bwb,A.b5o,A.aVL,A.btg,A.bti,A.b1Q,A.aYn,A.aYo,A.bov,A.awu,A.brQ,A.b73,A.bjG,A.bwQ])
u(B.vC,[A.ae6,A.arV,A.aeK,A.a5r,A.a5u,A.Sz,A.ajh,A.asj,A.arW,A.apE,A.aei])
u(B.l7,[A.bzS,A.bzR,A.b1V,A.b2_,A.bcV,A.biq,A.aD3,A.b8G,A.b8F,A.b8u,A.b8v,A.bcB,A.bDu,A.byB,A.byE,A.byD,A.byC,A.aDe,A.aDb,A.bb3,A.aDf,A.b8w,A.b8D,A.aD7,A.aD8,A.aD9,A.aDj,A.aDg,A.aDi,A.aDB,A.aDE,A.aDD,A.bx9,A.bxb,A.aDo,A.aDx,A.aDs,A.aDp,A.aDv,A.aDt,A.aDr,A.aDG,A.bBZ,A.aDy,A.big,A.bih,A.bie,A.b0k,A.bDY,A.bDh,A.bFW,A.bmW,A.bmY,A.bmV,A.bxD,A.bxE,A.bxC,A.bxA,A.aDJ,A.aDL,A.b9p,A.b94,A.b96,A.b9l,A.b9m,A.b9k,A.b90,A.b9d,A.b9h,A.b8P,A.b8Q,A.b9_,A.b9W,A.b9J,A.b9K,A.b9G,A.b9L,A.b9Q,A.b9U,A.beg,A.bef,A.bo0,A.bo_,A.bwc,A.aEZ,A.aGg,A.aGf,A.aGh,A.aJg,A.aJh,A.aJj,A.aJi,A.br4,A.b71,A.bxK,A.bxJ,A.box,A.brO,A.brP,A.brS,A.brR,A.axr,A.b3c,A.bmM,A.bmK,A.bmL])
u(B.w,[A.aeY,A.af7,A.akL,A.afw,A.aqp,A.Xi,A.agN,A.uC,A.aq0,A.aeI,A.ajw,A.a3F,A.ahw,A.Uu,A.xg,A.SI,A.mh,A.vF,A.vG,A.q1,A.a5q,A.J2,A.KX,A.RF,A.a5p,A.aqQ,A.Cv,A.aaU,A.En,A.w2,A.Nb,A.ag2,A.a5v,A.EQ,A.PQ,A.a5w,A.tn,A.a4k,A.ac_,A.a5y,A.akQ,A.Cp,A.ahO,A.VU,A.ahN,A.ao4,A.aeO,A.V5,A.I8,A.Uv,A.arI,A.arK,A.arJ,A.aeZ,A.D2,A.F2,A.ab_,A.ab3,A.asm,A.ask,A.aq_,A.abC,A.aoc,A.a3d,A.af_,A.a3B,A.Y5,A.D_,A.UO,A.ajH,A.ac9,A.ac8,A.ajW])
v(A.WC,A.asz)
u(B.xI,[A.a5s,A.q2,A.zZ,A.tg,A.yX,A.AF,A.mY,A.od,A.acS,A.po,A.qd,A.j4])
v(A.Wn,A.a1a)
u(B.j3,[A.N9,A.Nc,A.Na,A.SA,A.Ng,A.ac7])
v(A.a11,A.a10)
v(A.VW,A.a11)
v(A.a0F,A.atG)
v(A.bko,B.a8b)
v(A.EO,B.c5)
v(A.VY,A.a12)
v(A.a14,A.a13)
v(A.VZ,A.a14)
v(A.bo1,B.a7Z)
v(A.W3,A.a16)
v(A.a04,A.a1R)
v(A.OV,B.b_)
u(B.bs,[A.n5,A.ahD,A.I3])
u(B.Ri,[A.X7,A.ahE,A.adF])
v(A.a7k,B.mq)
v(A.aii,B.wX)
v(A.ab2,B.Fz)
v(A.a_5,B.Q)
v(A.a0s,A.atE)
x(A.at_,B.ba)
x(A.at0,B.Re)
w(A.at1,B.hj)
x(A.asz,B.hg)
x(A.a1a,B.dE)
x(A.a10,B.dE)
x(A.a11,B.hg)
x(A.atG,B.hg)
x(A.a12,B.hg)
x(A.a13,B.hg)
x(A.a14,B.dE)
x(A.a16,B.hg)
x(A.a1R,B.dE)
x(A.atE,B.hg)})()
B.a08(b.typeUniverse,JSON.parse('{"abP":{"l2":["jQ"],"aH":[],"e":[],"l2.0":"jQ"},"anw":{"hj":["jQ","d2"],"d2":[],"ba":["d2"],"P":[],"aI":[],"hj.0":"jQ"},"pC":{"V":[],"e":[]},"Uw":{"a_":["pC"]},"ae6":{"Z":[]},"KZ":{"V":[],"e":[]},"uC":{"w":[],"e":[]},"Uy":{"a_":["KZ"]},"arV":{"Z":[]},"aeY":{"w":[],"e":[]},"af7":{"w":[],"e":[]},"akL":{"w":[],"e":[]},"afw":{"w":[],"e":[]},"aqp":{"w":[],"e":[]},"Xi":{"w":[],"e":[]},"agN":{"w":[],"e":[]},"L_":{"V":[],"e":[]},"WB":{"V":[],"e":[]},"Uz":{"a_":["L_"]},"aq0":{"w":[],"e":[]},"WC":{"a_":["WB"]},"aeI":{"w":[],"e":[]},"ajw":{"w":[],"e":[]},"a3F":{"w":[],"e":[]},"aeK":{"Z":[]},"vH":{"V":[],"e":[]},"agF":{"a_":["vH"]},"N7":{"V":[],"e":[]},"agE":{"a_":["N7"]},"ahw":{"w":[],"e":[]},"Uu":{"w":[],"e":[]},"vG":{"w":[],"e":[]},"xg":{"w":[],"e":[]},"SI":{"w":[],"e":[]},"mh":{"w":[],"e":[]},"vF":{"w":[],"e":[]},"q1":{"w":[],"e":[]},"Cv":{"w":[],"e":[]},"En":{"w":[],"e":[]},"a5q":{"w":[],"e":[]},"J2":{"w":[],"e":[]},"KX":{"w":[],"e":[]},"RF":{"w":[],"e":[]},"a5p":{"w":[],"e":[]},"aqQ":{"w":[],"e":[]},"aaU":{"w":[],"e":[]},"zv":{"V":[],"e":[]},"Wn":{"a_":["zv"]},"w2":{"w":[],"e":[]},"N8":{"V":[],"e":[]},"N9":{"Z":[]},"VW":{"a_":["N8"]},"Nc":{"Z":[]},"a5r":{"Z":[]},"a0E":{"V":[],"e":[]},"Nb":{"w":[],"e":[]},"a0F":{"a_":["a0E"]},"ag2":{"w":[],"e":[]},"Na":{"Z":[]},"a5u":{"Z":[]},"a5v":{"w":[],"e":[]},"EO":{"c5":[],"bP":[],"e":[]},"EQ":{"w":[],"e":[]},"PQ":{"w":[],"e":[]},"tn":{"w":[],"e":[]},"a5w":{"w":[],"e":[]},"a4k":{"w":[],"e":[]},"ac_":{"w":[],"e":[]},"a5y":{"w":[],"e":[]},"SA":{"Z":[]},"Sz":{"Z":[]},"zi":{"V":[],"e":[]},"VY":{"a_":["zi"]},"ajh":{"Z":[]},"Nd":{"V":[],"e":[]},"VZ":{"a_":["Nd"]},"asj":{"Z":[]},"Ng":{"Z":[]},"Nh":{"V":[],"e":[]},"W1":{"a_":["Nh"]},"Nj":{"V":[],"e":[]},"a03":{"V":[],"e":[]},"W3":{"a_":["Nj"]},"akQ":{"w":[],"e":[]},"Cp":{"w":[],"e":[]},"ahO":{"w":[],"e":[]},"VU":{"w":[],"e":[]},"ahN":{"w":[],"e":[]},"ao4":{"w":[],"e":[]},"aeO":{"w":[],"e":[]},"V5":{"w":[],"e":[]},"I8":{"w":[],"e":[]},"Uv":{"w":[],"e":[]},"arI":{"w":[],"e":[]},"arK":{"w":[],"e":[]},"arJ":{"w":[],"e":[]},"aeZ":{"w":[],"e":[]},"D2":{"w":[],"e":[]},"a04":{"a_":["a03"]},"F2":{"w":[],"e":[]},"OV":{"b_":["M<i>"],"Z":[]},"n5":{"bs":[],"aH":[],"e":[]},"X7":{"Q":[],"ba":["Q"],"P":[],"aI":[]},"a7k":{"mq":[],"Z":[]},"aii":{"mr":[],"jm":[],"Z":[]},"ab_":{"w":[],"e":[]},"arW":{"Z":[]},"apE":{"Z":[]},"ab2":{"aH":[],"e":[]},"a_5":{"Q":[],"P":[],"aI":[]},"VB":{"V":[],"e":[]},"I3":{"bs":[],"aH":[],"e":[]},"ab3":{"w":[],"e":[]},"VC":{"a_":["VB"]},"asm":{"w":[],"e":[]},"ask":{"w":[],"e":[]},"aq_":{"w":[],"e":[]},"ahD":{"bs":[],"aH":[],"e":[]},"ahE":{"Q":[],"ba":["Q"],"P":[],"aI":[]},"adF":{"Q":[],"ba":["Q"],"P":[],"aI":[]},"abC":{"w":[],"e":[]},"aoc":{"w":[],"e":[]},"a3d":{"w":[],"e":[]},"af_":{"w":[],"e":[]},"xf":{"V":[],"e":[]},"app":{"a_":["xf"]},"VD":{"V":[],"e":[]},"a3B":{"w":[],"e":[]},"Y5":{"w":[],"e":[]},"D_":{"w":[],"e":[]},"ag6":{"a_":["VD"]},"UO":{"w":[],"e":[]},"aei":{"Z":[]},"ajH":{"w":[],"e":[]},"Yq":{"V":[],"e":[]},"ac7":{"Z":[]},"ac9":{"w":[],"e":[]},"Ys":{"a_":["Yq"]},"ac8":{"w":[],"e":[]},"ajW":{"w":[],"e":[]},"fS":{"V":[],"e":[]},"a0s":{"a_":["fS"]}}'))
var y=(function rtii(){var x=B.ab
return{dW:x("ko<d>"),T:x("fW"),fd:x("fv"),ei:x("yX"),f1:x("j4"),fp:x("E1"),G:x("f"),D:x("pU"),d:x("eS"),dJ:x("a5o"),w:x("EO"),ea:x("q2"),J:x("vJ"),bo:x("cT"),e2:x("NQ"),gl:x("aq<vJ?>"),U:x("k7<a_<V>>"),r:x("cY"),X:x("hd"),bq:x("tg"),I:x("e_"),b:x("r<fW>"),V:x("r<dB>"),C:x("r<j4>"),W:x("r<f>"),eD:x("r<ze>"),dK:x("r<eS>"),cQ:x("r<a5t>"),g:x("r<oc>"),u:x("r<q3>"),e:x("r<m2>"),h0:x("r<NQ>"),c7:x("r<aq<e_>>"),fY:x("r<k7<a_<V>>>"),M:x("r<e_>"),R:x("r<h_>"),eH:x("r<a1>"),e8:x("r<M<+animal,art,at,turn,width(fW,B,d,h,d)>>"),aX:x("r<bu<m,a2?>>"),h9:x("r<hJ>"),v:x("r<dl>"),gx:x("r<tQ<m>>"),f:x("r<+at,text(c,m)>"),eZ:x("r<+(m,m)>"),cs:x("r<+from,size,to(i,B,i)>"),bv:x("r<+label,source,text(m,oZ,m)>"),gF:x("r<+blank,open,turn(q,d,d)>"),cH:x("r<+x,y,z(d,d,d)>"),gf:x("r<+animal,art,at,turn,width(fW,B,d,h,d)>"),bB:x("r<+animal,column,row,span,text(fW,h,h,h,d)>"),_:x("r<+fill,note,sources,title,today,value(d,m,M<oZ>,m,d,m)>"),x:x("r<i>"),fP:x("r<mr>"),S:x("r<dw>"),cS:x("r<u5>"),Y:x("r<oZ>"),s:x("r<m>"),eg:x("r<eb>"),p:x("r<e>"),fI:x("r<uC>"),eu:x("r<pg>"),n:x("r<d>"),Z:x("r<h>"),A:x("r<Z?>"),d4:x("r<m?>"),bl:x("zZ"),z:x("bj<a_<V>>"),al:x("M<+animal,art,at,turn,width(fW,B,d,h,d)>"),gv:x("M<oZ>"),j:x("M<@>"),bz:x("cl<@,@>"),bE:x("bu<m,E1>"),d1:x("bu<m,@>"),eO:x("bu<@,@>"),K:x("bu<m,a2?>"),dh:x("as<m,d>"),dZ:x("as<M<+animal,art,at,turn,width(fW,B,d,h,d)>,e>"),y:x("tw"),l:x("kE"),cq:x("me"),aJ:x("oF<f>"),dH:x("oF<a1>"),c:x("eh<wW>"),bT:x("eh<ms>"),aU:x("a2"),eq:x("a8C"),eh:x("AF"),B:x("it"),bG:x("wz"),P:x("tO"),fR:x("AQ<m>"),hc:x("ix<tw>"),bV:x("+at,text(c,m)"),o:x("+(h,h)"),b8:x("+newer,older(eS?,eS?)"),au:x("+from,to(a2?,a2?)"),dc:x("+from,size,to(i,B,i)"),dd:x("+label,source,text(m,oZ,m)"),ga:x("+(d,d,d)"),gY:x("+fall,light,tile(d,d,B)"),f3:x("i"),E:x("Q"),L:x("cq<qd>"),bP:x("u5"),d6:x("jQ"),Q:x("oZ"),N:x("m"),t:x("aQ<d>"),dO:x("au<eS>"),gN:x("au<+(od,q)>"),ez:x("au<+(m,a1)>"),O:x("au<m>"),hf:x("au<q>"),ha:x("au<d>"),a:x("au<h>"),cG:x("hl<M<q3>>"),cj:x("b_<M<q3>>"),d_:x("b_<q>"),eJ:x("b_<vK?>"),dD:x("ap<h>"),k:x("e"),gP:x("X7"),h:x("pg"),aF:x("xT"),ec:x("a_5"),i:x("d"),cp:x("@"),q:x("h"),eQ:x("f?"),m:x("vJ?"),F:x("a64?"),eT:x("e_?"),cK:x("a2?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.Tf=new B.cL(-0.32,-0.32)
D.Tj=new B.cL(0,-0.7)
D.oQ=new A.tg(0,"superficie")
D.zc=new A.yX(0,"alto")
D.a6s=new B.f(1,0.8745098039215686,0.9176470588235294,0.9411764705882353,C.d)
D.eB=x([],y.Y)
D.nz=new A.fW("persona","","Una persona","","","","","","","","humano",null,null,null,1.75,null,null,null,D.oQ,D.zc,C.l,D.a6s,null,null,!1,D.eB,D.eB)
D.TU=new B.bg(C.nR,1,C.a8,-1)
D.TR=new B.bg(C.Bc,1,C.a8,-1)
D.yo=new B.e8(D.TR,C.P,C.P,C.P)
D.Um=new B.a6(0,1240,0,1/0)
D.Uo=new B.a6(0,1140,0,1/0)
D.Up=new B.a6(0,540,0,1/0)
D.UC=new B.ag(null,null,D.yo,null,null,null,C.v)
D.a03=new B.f(1,0.9137254901960784,0.8509803921568627,0.6274509803921569,C.d)
D.UO=new B.ag(D.a03,null,null,null,null,null,C.aS)
D.WD=new A.bo1()
D.C6=new A.mY(C.hC,4,"close")
D.acd=new A.q1(D.C6,C.l,20,null)
D.WS=new B.hV(C.M,null,null,D.acd,null)
D.rY=new B.f(1,0.10980392156862745,0.23137254901960785,0.611764705882353,C.d)
D.zE=new B.f(1,0.4588235294117647,0.3411764705882353,0.7019607843137254,C.d)
D.B5=new B.f(1,0.8588235294117647,0.4196078431372549,0.47058823529411764,C.d)
D.AD=new B.f(1,0.9607843137254902,0.5215686274509804,0.30980392156862746,C.d)
D.zD=new B.f(1,1,0.7215686274509804,0.34901960784313724,C.d)
D.awH=x([D.rY,D.zE,D.B5,D.AD,D.zD,D.rY],y.W)
D.aec=new B.O3(-1.5707963267948966)
D.aXX=new B.r_(C.M,0,6.283185307179586,C.n,D.awH,null,D.aec)
D.UK=new B.ag(null,null,null,null,null,D.aXX,C.aS)
D.a99=new B.b2(D.UK,C.W,null,null)
D.aXq=new B.a7(16,16,D.a99,null)
D.WU=new B.hV(C.M,null,null,D.aXq,null)
D.zd=new A.yX(2,"bajo")
D.lc=new A.j4(0,"inicio")
D.eo=new A.j4(1,"mapa")
D.ep=new A.j4(2,"clima")
D.fh=new A.j4(3,"hielo")
D.dK=new A.j4(4,"mar")
D.eY=new A.j4(5,"verde")
D.fi=new A.j4(6,"eventos")
D.eZ=new A.j4(7,"ciencia")
D.rD=new A.j4(8,"fin")
D.rR=new B.f(1,1,0.7058823529411765,0.47843137254901963,C.d)
D.Y2=new B.f(0.7490196078431373,0.023529411764705882,0.09803921568627451,0.17647058823529413,C.d)
D.Ya=new B.f(1,0,0.03137254901960784,0.0784313725490196,C.d)
D.zA=new B.f(1,0.8901960784313725,0.9294117647058824,0.9490196078431372,C.d)
D.YY=new B.f(0.26666666666666666,0.07450980392156863,0.10196078431372549,0.17254901960784313,C.d)
D.Zw=new B.f(1,0.0392156862745098,0.06666666666666667,0.11764705882352941,C.d)
D.Zx=new B.f(1,0.8784313725490196,0.9254901960784314,0.9490196078431372,C.d)
D.ZK=new B.f(1,0.043137254901960784,0.13333333333333333,0.21176470588235294,C.d)
D.ZL=new B.f(1,0.8588235294117647,0.9098039215686274,0.9372549019607843,C.d)
D.a__=new B.f(1,0.8274509803921568,0.8784313725490196,0.9098039215686274,C.d)
D.A4=new B.f(1,0.00784313725490196,0.01568627450980392,0.0392156862745098,C.d)
D.a16=new B.f(0.2901960784313726,0.8666666666666667,0.9647058823529412,1,C.d)
D.t3=new B.f(1,0.8156862745098039,0.8745098039215686,0.9098039215686274,C.d)
D.Ag=new B.f(0.27058823529411763,1,1,1,C.d)
D.a2H=new B.f(0.5490196078431373,0,0,0,C.d)
D.a3i=new B.f(0.3333333333333333,0,0,0,C.d)
D.h7=new B.f(1,0.6627450980392157,0.7372549019607844,0.788235294117647,C.d)
D.AB=new B.f(1,0.12156862745098039,0.6235294117647059,0.7529411764705882,C.d)
D.AC=new B.f(1,0.0392156862745098,0.30980392156862746,0.49019607843137253,C.d)
D.a4s=new B.f(1,0.0392156862745098,0.08627450980392157,0.14901960784313725,C.d)
D.a4u=new B.f(1,0.8470588235294118,0.9411764705882353,0.9803921568627451,C.d)
D.i3=new B.f(1,0.5607843137254902,0.8392156862745098,1,C.d)
D.a5s=new B.f(0.10980392156862745,1,1,1,C.d)
D.a6c=new B.f(1,0.8117647058823529,0.8784313725490196,0.9176470588235294,C.d)
D.a6G=new B.f(0.9019607843137255,0.09411764705882353,0.1411764705882353,0.20392156862745098,C.d)
D.a7r=new B.f(0.8549019607843137,0.9411764705882353,0.9803921568627451,1,C.d)
D.Ba=new B.f(0.6588235294117647,0.01568627450980392,0.06666666666666667,0.11372549019607843,C.d)
D.Bb=new B.f(1,0.7411764705882353,0.9019607843137255,1,C.d)
D.tg=new B.f(0.5647058823529412,1,1,1,C.d)
D.a8D=new B.fK(0.45,0,0.2,1)
D.a8F=new B.fK(0.42,0,0.42,1)
D.a8H=new B.fK(0.16,1.12,0.3,1)
D.b4v=new A.aeK(null)
D.a8U=new B.fw(D.b4v,null,C.aWH,null,null)
D.a6y=new B.f(1,0.788235294117647,0.807843137254902,0.8235294117647058,C.d)
D.UB=new B.ag(D.a6y,null,null,null,null,null,C.aS)
D.a9a=new B.b2(D.UB,C.W,null,null)
D.a9G=new B.aJ(28e5)
D.Bz=new B.aJ(36e4)
D.a9Q=new B.aJ(55e4)
D.aae=new B.N(0,10,0,4)
D.BI=new B.N(0,14,0,0)
D.aan=new B.N(0,34,0,0)
D.aao=new B.N(0,3,0,3)
D.aav=new B.N(0,7,0,0)
D.aay=new B.N(10,10,12,10)
D.aaA=new B.N(10,4,0,8)
D.aaJ=new B.N(12,16,0,6)
D.aaK=new B.N(12,5,12,5)
D.aaX=new B.N(16,0,20,0)
D.ab_=new B.N(16,12,16,12)
D.ab1=new B.N(16,22,16,40)
D.ab7=new B.N(18,0,18,0)
D.abb=new B.N(18,5,16,5)
D.abc=new B.N(18,5,18,5)
D.abf=new B.N(1,12,1,12)
D.abr=new B.N(22,0,22,0)
D.abt=new B.N(22,18,22,10)
D.abS=new B.N(7,7,7,7)
D.abW=new B.N(8,3,8,3)
D.abY=new B.N(8,6,0,6)
D.acc=new B.ij(C.h3,C.l0,null,C.nN)
D.aVD=new B.dL("M12 21c-4.5-5-6.5-8-6.5-11a6.5 6.5 0 0 1 13 0c0 3-2 6-6.5 11zM9.7 10a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0-4.6 0",C.bx,31,"city")
D.ace=new A.mY(D.aVD,7,"city")
D.C3=new A.mY(C.wQ,0,"animals")
D.C4=new A.mY(C.cX,5,"next")
D.aVI=new B.dL("M4 4h6v7H4zM14 4h6v7h-6zM4 14h6v6H4zM14 14h6v6h-6z",C.bx,30,"all")
D.C5=new A.mY(D.aVI,6,"all")
D.C7=new A.mY(null,8,"heat")
D.C8=new A.mY(C.mT,3,"back")
D.C9=new A.mY(C.Qc,1,"sea")
D.acg=new A.a5s(0,"era")
D.fw=new A.a5s(1,"hielo")
D.un=new A.q2(0,"hoy")
D.Ca=new A.q2(1,"blanda")
D.Cb=new A.q2(5,"fria")
D.ack=new A.EQ("El planeta est\xe1 llegando\u2026",15,!0,null,null)
D.jF=new A.od("Animales",1,"animales")
D.dY=new A.od("Historia",3,"historia")
D.jG=new A.od("Mar",2,"mar")
D.cp=new A.od("Planeta",0,"planeta")
D.adI=new B.bY("Respuesta PBDB de f\xf3siles sin lista records",null,null)
D.CF=new A.qd("I","Or\xedgenes","690 \u2013 540 Ma",D.i3,0,"origenes")
D.CG=new A.qd("IV","Cenozoico y hoy","50 Ma \u2013 Hoy",C.R,3,"cenozoico")
D.CH=new A.qd("III","Mesozoico","235 \u2013 90 Ma",C.H,2,"mesozoico")
D.CI=new A.qd("II","Paleozoico","510 \u2013 255 Ma",D.rR,1,"paleozoico")
D.uB=new A.tg(1,"abiertas")
D.uC=new A.tg(2,"somero")
D.uD=new A.tg(3,"hondo")
D.afg=new B.dU(C.D7,17,C.m,null,null,null)
D.De=new B.dU(C.CY,11,D.Bb,null,null,null)
D.DL=new A.zZ(0,"mar")
D.DM=new A.zZ(1,"tierra")
D.uU=new A.zZ(2,"blanco")
D.XK=new B.f(1,0.25098039215686274,0.32941176470588235,0.7411764705882353,C.d)
D.Ym=new B.f(1,0.6784313725490196,0.3607843137254902,0.611764705882353,C.d)
D.axR=x([D.rY,D.XK,D.zE,D.Ym,D.B5,D.AD,D.zD],y.W)
D.avD=x([0,0.3,0.46,0.6,0.72,0.84,1],y.n)
D.ao2=new B.co(C.U,C.ak,C.n,D.axR,D.avD,null)
D.aog=x([0,0],y.n)
D.Ei=x([1,1,1],y.n)
D.aV5=new B.dw(C.l,C.k,1.7)
D.aV7=new B.dw(C.l,C.k,6.9)
D.aoE=x([D.aV5,D.aV7],y.S)
D.aoO=x(["\u22122 \xb0C","16 \xb0C","34 \xb0C"],y.s)
D.aS7=new B.fF([0,22,0.09,0.09])
D.aS5=new B.fF([22,40,0.09,0])
D.aSa=new B.fF([96,110,0,0.05])
D.aRX=new B.fF([110,124,0.05,0.05])
D.aS6=new B.fF([124,150,0.05,0])
D.Eo=x([D.aS7,D.aS5,D.aSa,D.aRX,D.aS6],B.ab("r<+(d,d,d,d)>"))
D.apT=x([0.26,0.6,1],y.n)
D.aq3=x([0,0.45,0.8,1],y.n)
D.aql=x([0.24,0.312,0.48],y.n)
D.aqq=x(["id_ocurrencia","taxon","rango","filo","clase","orden","familia","genero","intervalo","edad_max_ma","edad_min_ma","edad_media_ma","paleolat","paleolon","lat_actual","lon_actual","pais_actual","modelo_paleoloc","consultado_utc","fuente"],y.s)
D.pb=x([D.CF,D.CI,D.CH,D.CG],B.ab("r<qd>"))
D.a4h=new B.f(0.6509803921568628,0.10196078431372549,0.2196078431372549,0.29411764705882354,C.d)
D.a_o=new B.f(0.7294117647058823,0.043137254901960784,0.10196078431372549,0.16862745098039217,C.d)
D.ar5=x([D.a4h,D.a_o],y.W)
D.WW=new A.yX(1,"medio")
D.arl=x([D.zc,D.WW,D.zd],B.ab("r<yX>"))
D.Q7=new B.dw(C.F,C.k,2)
D.Q8=new B.dw(C.F,C.k,12)
D.aVa=new B.dw(C.F,C.k,5)
D.arn=x([D.Q7,C.wP,C.qf,D.Q8,D.aVa],y.S)
D.a7F=new B.f(1,0.023529411764705882,0.12549019607843137,0.24705882352941178,C.d)
D.arC=x([D.AB,D.AC,D.a7F],y.W)
D.arL=x([1,0,0,1,0,0],y.n)
D.aLQ=new B.j(!1,"Todos")
D.aJT=new B.j(!0,"Tama\xf1o")
D.as8=x([D.aLQ,D.aJT],B.ab("r<+(q,m)>"))
D.acN=new A.vQ(444,"444 Ma","Extinci\xf3n Ordov\xedcico\u2013Sil\xfarico","Glaciaci\xf3n global y bajada del mar \xb7 ~85 % de especies marinas.")
D.acO=new A.vQ(372,"372 Ma","Extinci\xf3n del Dev\xf3nico tard\xedo","Colapso de los grandes arrecifes y anoxia oce\xe1nica.")
D.acQ=new A.vQ(252,"252 Ma","La Gran Mortandad (P\xe9rmico\u2013Tri\xe1sico)","Vulcanismo extremo en Siberia \xb7 ~96 % de especies marinas.")
D.acP=new A.vQ(201,"201 Ma","Extinci\xf3n Tri\xe1sico\u2013Jur\xe1sico","Fractura inicial de Pangea y acidificaci\xf3n del oc\xe9ano.")
D.acR=new A.vQ(66,"66 Ma","Extinci\xf3n Cret\xe1cico\u2013Pale\xf3geno","Impacto de Chicxulub \xb7 fin de los ammonites y reptiles marinos.")
D.asw=x([D.acN,D.acO,D.acQ,D.acP,D.acR],B.ab("r<vQ>"))
D.aWO=new B.B(310,290)
D.aRI=new B.YO(12.608695652173912,0.5,D.aWO)
D.aWT=new B.B(470,430)
D.aPO=new B.YO(7.25,0.28,D.aWT)
D.EL=x([D.aRI,D.aPO],B.ab("r<+fall,light,tile(d,d,B)>"))
D.asP=x([1,0.4,0.1],y.n)
D.aCx=new B.c(40,60)
D.aRW=new B.fF([D.aCx,1.5,0.69,0.10344827586206896])
D.aCj=new B.c(170,210)
D.aRV=new B.fF([D.aCj,2.1,0.5,0.06896551724137931])
D.aCq=new B.c(260,110)
D.aS3=new B.fF([D.aCq,1.25,0.56,0.13793103448275862])
D.asS=x([D.aRW,D.aRV,D.aS3],B.ab("r<+(c,d,d,d)>"))
D.aVf=new B.dw(C.zt,C.k,8)
D.EM=x([D.aVf],y.S)
D.vc=x([D.oQ,D.uB,D.uC,D.uD],B.ab("r<tg>"))
D.aEV=new A.AF(0,"rayas")
D.aEW=new A.AF(1,"manchas")
D.aEX=new A.AF(2,"lomo")
D.aul=x([D.aEV,D.aEW,D.aEX],B.ab("r<AF>"))
D.aum=x([0.81,0.86,0.98],y.n)
D.ES=x([D.Q7,C.wP,C.qf,D.Q8],y.S)
D.vm=x([],y.u)
D.avj=x([],y.e)
D.avF=x([C.Q6],y.S)
D.avI=x([0.26,0.68,1],y.n)
D.ach=new A.q2(2,"piedra")
D.aci=new A.q2(3,"gigante")
D.acj=new A.q2(4,"cercana")
D.avO=x([D.un,D.Ca,D.ach,D.aci,D.acj,D.Cb],B.ab("r<q2>"))
D.a8e=new B.f(0.9333333333333333,0.011764705882352941,0.023529411764705882,0.050980392156862744,C.d)
D.aVm=new B.dw(D.a8e,C.k,1.7)
D.aVc=new B.dw(C.F,C.k,7.8)
D.avX=x([D.aVm,D.aVc],y.S)
D.a1U=new B.f(0.6,0,0,0,C.d)
D.aV8=new B.dw(D.a1U,C.k,12)
D.F0=x([D.aV8],y.S)
D.awk=x([0.35,1],y.n)
D.awp=x([0.42,0.72,1],y.n)
D.awq=x([D.DL,D.DM,D.uU],B.ab("r<zZ>"))
D.awD=x([0.55,1],y.n)
D.axu=x([0.32,1],y.n)
D.axx=x([C.ac,C.X,C.X],y.W)
D.vv=x([0,0.34,0.72,1],y.n)
D.nr=new A.po("Hace",0,"ago")
D.rb=new A.po("a\xf1os",1,"years")
D.r9=new A.po("mill\xf3n\nde a\xf1os",2,"million")
D.ra=new A.po("millones\nde a\xf1os",3,"millions")
D.Ff=x([D.nr,D.rb,D.r9,D.ra],B.ab("r<po>"))
D.aP_=new B.aa(0.42,0.5,0.0021)
D.aPI=new B.aa(0.6,0.72,0.0034)
D.aPZ=new B.aa(0.78,0.9,0.005)
D.ay6=x([D.aP_,D.aPI,D.aPZ],B.ab("r<+(d,d,d)>"))
D.aBj={ediacarico:0,cambrico:1,ordovicico:2,silurico:3,devonico:4,carbonifero:5,permico:6,triasico:7,jurasico:8,cretacico:9,eoceno:10,mioceno:11}
D.azJ=new B.bJ(D.aBj,[D.dK,D.dK,D.dK,D.dK,D.eY,D.eY,D.fi,D.eo,D.eo,D.ep,D.ep,D.dK],B.ab("bJ<m,j4>"))
D.azW=new B.cM([D.oQ,"Superficie",D.uB,"Aguas abiertas",D.uC,"Fondo somero",D.uD,"Fondo profundo"],B.ab("cM<tg,m>"))
D.aA0=new B.cM([D.cp,"La era",D.jG,"Bajada al mar de la era",D.dY,"Historia de la era"],B.ab("cM<od,m>"))
D.acf=new A.mY(C.wU,2,"story")
D.aA1=new B.cM([D.jF,D.C3,D.jG,D.C9,D.dY,D.acf],B.ab("cM<od,mY>"))
D.ata=x([D.fh,D.eo,D.ep,D.dK,D.eY,D.fi,D.eZ],y.C)
D.ask=x([D.eY,D.dK,D.eo,D.ep,D.fh,D.fi,D.eZ],y.C)
D.asO=x([D.dK,D.eo,D.ep,D.fh,D.eY,D.fi,D.eZ],y.C)
D.ax1=x([D.eo,D.dK,D.ep,D.fh,D.eY,D.fi,D.eZ],y.C)
D.apP=x([D.ep,D.eo,D.dK,D.fh,D.eY,D.fi,D.eZ],y.C)
D.aq2=x([D.eo,D.fi,D.dK,D.ep,D.fh,D.eY,D.eZ],y.C)
D.aAm=new B.cM([D.fh,D.ata,D.eY,D.ask,D.dK,D.asO,D.eo,D.ax1,D.ep,D.apP,D.fi,D.aq2],B.ab("cM<j4,M<j4>>"))
D.aB1=new A.hJ("Sin datos para esta era.",null,null,D.eB)
D.aB_=new A.mh(D.aB1,null)
D.aB2=new A.hJ("Los puntos del globo son los yacimientos, puestos donde estaban entonces.",null,null,D.eB)
D.aB0=new A.mh(D.aB2,null)
D.aC7=new B.c(0,-16)
D.aCi=new B.c(16,-9)
D.aDJ=new B.c(-10,5)
D.aFW=new B.Qm(0,"points")
D.ao5=new B.co(C.a6,C.ab,C.n,F.F4,C.vq,null)
D.UE=new B.ag(null,null,null,null,null,D.ao5,C.v)
D.a9b=new B.b2(D.UE,C.W,null,null)
D.ae_=new B.NR(1,0.55,C.M,D.a9b,null)
D.T0=new B.bd(C.ab,null,null,D.ae_,null)
D.aG9=new B.fz(1,0,1,1,null,null,D.T0,null)
D.aGV=new B.j(0,36)
D.aH2=new B.j(C.al,-0.02)
D.aH4=new B.j(10,92)
D.aI5=new B.j(C.d5,-0.02)
D.aID=new B.j(6,74)
D.aJm=new B.j(C.d5,-0.05)
D.aKN=new B.j("",C.ir)
D.aMv=new B.j(-150,280)
D.aMB=new B.j(-40,40)
D.aN6=new B.pj(0,0)
D.aNB=new B.j(C.lS,-0.03)
D.aO3=new B.aa(0,18,0)
D.aOj=new B.aa(46,80,26)
D.aOx=new B.mE(0,0,1)
D.aPS=new B.mE(0,1,0)
D.aR9=new B.YS(0,0,0)
D.ks=new B.mE(-0.52,0.4,0.755)
D.P5=new B.i(-1,-1,1,1)
D.aBw={ordovicico:0,silurico:1,devonico:2,permico:3,jurasico:4,cretacico:5}
D.aUg=new B.db(D.aBw,6,B.ab("db<m>"))
D.aX3=new B.B(0.012,0.11)
D.aX4=new B.B(0.055,0.055)
D.aX5=new B.B(0.02325,0.02325)
D.aXa=new B.B(0.06,0.06)
D.aXf=new B.B(1/0,16)
D.aXv=new B.a7(null,1,null,null)
D.a_N=new B.f(1,0.8627450980392157,0.9098039215686274,0.9333333333333333,C.d)
D.aZ5=new B.T(!0,D.a_N,null,null,null,null,null,C.bm,C.c3,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aZU=new B.T(!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.ED,null,null,null)
D.aZW=new B.T(!0,C.l,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.b0o=new B.T(!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.pf,null,null,null)
D.b0y=new B.T(!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,D.ES,null,null,null)
D.b1G=new B.bL("Muestra del intervalo completo, no de un instante. PBDB \xb7 CC BY 4.0",null,null,null,null,null,null,null,null,null,null,null,null)
D.aa=new A.acS(0,"hielo")
D.fW=new A.acS(1,"placas")
D.RW=new B.au("aviso",y.O)
D.b3C=new B.au("ciudad",y.O)
D.b3G=new B.au("sombra de la hoja",y.O)
D.b3L=new B.au("fondo",y.O)
D.b3M=new B.au("hoja",y.O)
D.b3O=new B.au("l\xe1minas",y.O)
D.b3Q=new B.au("nombre",y.O)
D.b3S=new B.au("sin mapa",y.O)
D.b3T=new B.au("pie",y.O)
D.b3U=new B.au("prisa",y.O)
D.b3X=new B.au("sombra del pie",y.O)
D.b3Y=new B.au("titular",y.O)
D.b5T=new B.Cw(2e4)
D.b6p=new A.D_("Fuera del agua",null)
D.b6q=new A.D_("Lo que no se sabe",null)})();(function staticFields(){$.bUy=B.J(B.ab("+(m,h)"),y.y)
$.Ux=B.aL(B.ab("Uw"))
$.bIT=!1
$.bTz=null})();(function lazyInitializers(){var x=a.lazyFinal
x($,"cpd","c10",()=>B.bHf())
x($,"cjT","bYI",()=>B.bR(211,0,!1,y.i))
x($,"cmI","c_p",()=>B.c_("^[\xc1\xc9\xcd\xd3\xda]",!0,!1))
x($,"cmH","c_o",()=>B.c_("[gjpqy]",!0,!1))
x($,"cnG","c0_",()=>B.c_("[,;]| y | et al",!0,!1))
x($,"cnT","c09",()=>B.c_("^(.+?)\\s+(?:[A-Z][a-z]?\\.?-?){1,4}$",!0,!1))
x($,"cnP","c05",()=>B.c_(" (of|de|the|for) ",!0,!1))
x($,"cmk","c_a",()=>B.cF([C.fE,C.hm,C.k5],B.ab("x")))
x($,"ck1","bYP",()=>B.wG(new A.aEZ()))
x($,"cmE","c_m",()=>{var w=B.oJ()
w.skt(B.op(7,7,C.cm))
w.skk(D.acc)
return w})})()};
(a=>{a["LdqkkwKB9Q3qHusNmA89xgJaYDw="]=a.current})($__dart_deferred_initializers__);