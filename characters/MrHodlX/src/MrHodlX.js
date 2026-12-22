(()=>{
"use strict";
let B=window.BL,H=B.heroBody,{geometry:G,pushVert:V,face:F,cached:C,merge:M,lathe:L}=B.models,{createNode:N,addChild:A}=B.scene,R=B.math.hexToRgb;
let {cos:co,sin:si,PI:pi,min:mn,max:mx,abs:ab,hypot:hy,sqrt:sq,imul:im}=Math,tt=2*pi,ss=[-1,1],up=[0,0,1],aa=Array.from;
let [I,P,D,S,O,J,E,K,T,Y,U,W,X,Z,$,_,red]="100a15 16171d 1b2428 1b232c 182c2e 1b3135 243639 274041 395959 3e6265 557a80 699495 94c6c3 c3dad7 7ff5c2 98f99d df202e".split(" ").map(x=>"#"+x);
let ar=(n,f)=>aa({length:n},(_,i)=>f(i)),q=(s,n=100)=>s.split(" ").map(r=>r.split(",").map(x=>x/n)),hash=i=>{
let n=im(i+23,7334147);
n=im(n^(n>>>16),1597334677);
return(n^(n>>>13))>>>0
},mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),pt=(g,p,c,e=0,f)=>{
let a=p.map(v=>V(g,...v));
F(g,f?a.reverse():a,R(c),{emissive:e})
},web=(g,a,b,c,e=0,h=true,f)=>{
for(let j=0;j<a.length-(h?0:1);j++){
let n=(j+1)%a.length;
pt(g,[a[j],a[n],b[n],b[j]],Array.isArray(c)?c[j%c.length]:c,e,f)
}
},strip=(g,a,c,h=true,f)=>{
for(let j=1;j<a.length;j++)web(g,a[j-1],a[j],c[j-1],0,h,f)
},poly=(g,p,c,e=0,f=1)=>pt(g,p,c,e,f*p.reduce((v,q,i)=>{
let r=p[(i+1)%p.length];
return v+q[0]*r[1]-q[1]*r[0]
},0)<0),pl=(g,x,y,z,w,h,t,c,s=I,b=.07,a=0,e=0)=>H.slab(g,H.rect(x-w/2,x+w/2,y-h/2,y+h/2,z,mn(w*.3,h*.3,b),a),up,t,.92,c,s,e),rot=(g,n,p,r)=>{
let l;
for(let [a,d,c,e=0] of r){
let b=ar(n,i=>{
let t=(i+.5)*tt/n;
return p(a*co(t),a*si(t),d)
});
if(l)web(g,l,b,c,e);
else pt(g,b,I,0,true);
l=b
}
pt(g,l,r.at(-1)[2],r.at(-1)[3]||0)
};
let el=([y,w,d,x,z],a,h=0)=>{
let s=si(a),k=co(a),r=(ab(s)**2.4+ab(k)**2.4)**(-1/2.4);
return[x+(w*r+h)*s,y,z+(d*r+h)*k]
},sp=(a,m=3)=>a.flatMap((p,i)=>{
let b=a[i+1],o=a[i-1]||p,n=a[i+2]||b;
return b?ar(m,k=>{
let t=k/m;
return p.map((v,j)=>v+t/2*(b[j]-o[j]+t*(2*o[j]-5*v+4*b[j]-n[j]+t*(3*v-o[j]-3*b[j]+n[j]))))
}):[p]
}),skin=(g,a,c,e=3)=>{
let v=a.map(r=>r.map(p=>V(g,...p))),n=a[0].length;
for(let j=1;j<v.length;j++)for(let i=0;i<n;i++){
let k=(i+1)%n;
F(g,[v[j-1][i],v[j-1][k],v[j][k],v[j][i]],R(c(j-1,i)))
}
if(e&1)F(g,v[0].slice().reverse(),R(c(0,0)));
if(e&2)F(g,v.at(-1),R(c(v.length-2,0)));
return g
},tube=(g,a,c,n=20,e)=>skin(g,a.map(r=>ar(n,i=>el(r,tt*i/n))),c,e),weld=g=>{
let at={},v=[];
for(let f of g.faces)f.i=aa(f.i,i=>{
let p=aa(g.verts.slice(3*i,3*i+3)),k=p.map(x=>x.toFixed(3))+"";
if(!(k in at))at[k]=v.length/3,v.push(...p);
return at[k]
});
g.verts=v;
return g
},speck=(g,a,n,u0,u1,m,s,z)=>{
for(let i=0;i<n;i++){
let u=(u0+(u1-u0)*(i*.7549%1))*(a.length-1),t=m+s*((i*.5698+.13)%1-.5),r=z*(.5+(hash(i)%10/9)**2),j=u|0,h=hy(a[j+1][0]-a[j][0],1e-3);
pt(g,ar(6,k=>{
let b=k*tt/6,q=u+r/h*si(b),l=mx(0,mn(a.length-2,q|0));
return el(mix(a[l],a[l+1],q-l),t+r*(.7+hash(i*7+k)%5/9)*co(b)/a[j][1],.012)
}),["#b9a999","#a8968a","#8f7d70"][hash(i+5)%3])
}
},coin=(put,w=1)=>{
let bar=(x,y,w,h)=>put([[x,y],[x+w,y],[x+w,y+h],[x,y+h]]);
for(let i=0;i<w;i++)bar(-.242,-.39+.78*i/w,.167,.78/w);
for(let y of[-.39,.25])bar(-.371,y,.438,.14);
bar(-.091,-.058,.163,.129);
for(let x of[-.217,-.012])for(let y of[-.535,.387])bar(x,y,.1,.148);
for(let[x,y,r,h]of[[.036,.16,.296,.23],[.045,-.16,.34,.23]]){
let arc=(i,d)=>{
let a=tt*(i/12-.25);
return[x+(r-d*.162)*co(a),y+(h-d*.138)*si(a)]
};
for(let j=0;j<6;j++)put([arc(j,0),arc(j+1,0),arc(j+1,1),arc(j,1)])
}
};
let mirror=a=>a.concat(a.slice(1,-1).reverse().map(([x,...r])=>[-x,...r])),rim=mirror(q("0,647,496 119,638,491 219,615,467 304,588,432 377,528,397 406,454,359 413,361,347 407,260,318 387,139,276 385,58,291 369,-49,305 276,-127,257 132,-149,233 0,-148,228")),ex=(x,y,z)=>rim.map(([a,b,c])=>[a*x,2.5+(b-2.5)*y,c+z]),span=mirror(q("0,951 128,940 234,887 336,786 412,680 449,574 460,458 471,316 488,183 470,41 457,-70 342,-159 197,-191 0,-199")),band=(w,h,z,l,s,r=1)=>span.map(([x,y],j)=>{
let a=mx(0,(y-3)/6.33),b=(hash(j+100)%7-3)*r;
return[w*x+l*a,2+(y-2)*h+b*.026,z+s*a+.12*b]
}),dome=sp([ex(1.112,1.151,-.15),band(.98,.864,1.87,.42,.6),band(1,1,-.46,.8,-.54,.35),band(.916,.927,-2.66,.5,-.18,0),band(.651,.722,-4.02,.35,.14,0),band(.32,.393,-4.79,.05,0,0),band(.1,.13,-5,0,0,0)].map(r=>r.flat())).map(r=>ar(26,i=>r.slice(3*i,3*i+3))),mark=(g,f,c="#f7931a")=>coin(p=>poly(g,p.map(([x,y])=>{
x*=-3.3;y=y*3.3+4.7;
return f([x,y,-5.06+.083*x*x+.042*(y-2.6)**2])
}),c,.3,-1),3);
let hood=C(()=>{
let g=G(),welt=span.map((_,j)=>[Y,T,K,W,T][hash(j+1)%5]);
strip(g,[ex(.83,.82,-2),ex(.954,.954,-.31),rim,ex(1.052,1.064,.245),dome[0]],[I,P,welt,J]);
let fold=(i,j)=>si(i*.78+1.6*si(i*.31))*si(pi*mn(1,j/10));
skin(g,dome.map((r,j)=>r.flatMap((p,i)=>[p,mix(p,r[(i+1)%26],.5)]).map(([x,y,z],i)=>{
let k=1+.036*fold(i,j);
return[x*k,2.5+(y-2.5)*k,z]
})),()=>J,2);
mark(g,p=>p);
g.smooth=true;
return H.scaled(g,1/16)
});
let glass=(g,s,rim)=>{
let c=co(.22),a=si(.22)*s,at=(x,y,z)=>[1.96*s+x*c+z*a,3.83+y,3.94+z*c-x*a],ruby="#ec0f1e",rose="#c30d38",blush="#db688a",gold="#f9eaaf",honey="#f79c3d",copper="#d96029",petal="#ffc7e1",silk="#fff2f9",palm="#f07499",berry="#b32459";
if(!rim){
rot(g,20,at,[[1.54,.49],[1.51,.52,rose,.45],[1.44,.54,red,1.06],[1.37,.525,blush,1.1],[1.34,.52,ruby,.92]]);
let dep=z=>.54+(z-.54)*.43,lay=(p,z,t,e)=>poly(g,p.map(([x,y])=>at(x,y,dep(z))),t,e),ring=ar(20,i=>{
let a=(i+.5)*tt/20;
return at(1.335*co(a),1.335*si(a),.531)
});
for(let j=0;j<20;j++)pt(g,[ring[j],ring[(j+1)%20],at(.04,.21,.535)],[ruby,ruby,red,"#de272c",honey,red,red,ruby,rose,ruby,ruby,rose,rose,blush,rose,rose,blush,ruby,ruby,ruby][j],.76);
lay(q("-119,49 -108,76 -78,104 -98,68"),.55,silk,1.01);
lay(q("79,98 107,74 121,27"),.55,blush,1.06);
lay(q("-96,-86 -57,-108 83,-95 31,-126 -44,-121"),.55,"#ce739b",.82);
let disc=(x,y,d)=>at(x-.055*s,y+.465,dep(d));
rot(g,20,disc,[[.77,.553],[.799,.567,"#781731"],[.793,.581,copper,.38],[.748,.594,honey,.74],[.712,.6,gold,.94],[.682,.607,copper,.54],[.65,.615,"#f4e491",.66]]);
let gl=(p,c,e)=>poly(g,p.map(([x,y])=>disc(x,y,.621)),c,e);
gl(q("-642,0 -566,290 -290,563 0,640 280,570 -390,-480",1000),gold,.81);
gl(q("-3,-64 57,28 64,0 57,-28 28,-57"),honey,.75);
coin(p=>poly(g,p.map(([x,y])=>disc(.975*x+.22*y,.975*y-.22*x,.635)),"#470428",.06));
let hand=(p,z,t,e)=>lay(p.map(([x,y])=>[x*s,y]),z,t,e),finger=(p,w,z)=>{
let rows=q(p,1000).map(([x,y],j)=>{
let h=w*[1.14,1,.78,.41][j];
return[[x-h,y],[x-h*.42,y+.024],[x+h*.6,y+.012],[x+h,y]]
});
for(let j=0;j<3;j++)for(let i=0;i<3;i++){
let k=rows[j],l=rows[j+1];
hand([k[i],k[i+1],l[i+1],l[i]],z,[[berry,palm,petal],[berry,petal,silk],[palm,petal,silk]][j][i],i==2?.94:i==1?.51:.26)
}
};
finger("180,-690 470,-390 599,-120 565,20",.119,.643);
finger("340,-780 663,-390 833,193 818,355",.124,.649);
finger("488,-790 874,-367 1040,15 1066,190",.113,.655);
finger("476,-862 868,-591 1155,-324 1209,-145",.098,.661);
let h=(p,z,c,e)=>hand(q(p,1000),z,c,e);
h("-450,-360 110,-289 470,-405 721,-697 412,-936 43,-1064 -530,-808",.675,palm,.43);
h("-680,-1096 -530,-808 43,-1064 -111,-1292",.675,palm,.43);
h("-680,-1096 -395,-676 75,-752 -359,-1243",.682,berry,.34);
h("-359,-1243 75,-752 590,-790 40,-1055 -111,-1292",.685,petal,.74);
h("40,-1055 590,-790 412,-936 -111,-1292",.691,silk,.91);
h("-401,-653 -224,-387 354,-387 646,-568 83,-777",.696,"#f78a98",.61);
h("-140,-460 127,-327 458,-413 564,-529 216,-438",.701,berry,.27);
h("-660,-1079 -756,-704 -811,-334 -451,-207 -269,-484",.708,berry,.38);
h("-811,-334 -1047,15 -1040,312 -735,21 -451,-207",.708,berry,.38);
h("-756,-704 -811,-334 -1047,15 -1040,312 -931,237 -811,-41 -606,-329",.713,palm,.48);
h("-1040,312 -948,421 -843,352 -735,21 -811,-41",.719,silk,1.03);
h("-811,-41 -735,21 -451,-207 -269,-484 -398,-612 -606,-329",.725,petal,.78);
h("-451,-207 -164,-268 87,-297 195,-371 -215,-395 -269,-484",.733,silk,.91);
h("-643,-975 -398,-612 -269,-484 -355,-823",.735,petal,.66);
return
}
rot(g,20,at,[[1.67,-1.76],[1.91,-.76,I],[1.94,.12,S],[1.83,.38,J],[1.79,.46,U],[1.69,.46,X],[1.64,.43,P],[1.54,.49,"#351f24"]]);
for(let j=0;j<8;j++){
let t=tt*(j+.5)/8;
rot(g,6,(x,y,z)=>at(x+1.82*si(t),y+1.82*co(t),z),[[.077,.317],[.066,.42,j%2?T:U]])
}
};
let mask=C(()=>{
let g=G(),c=co(.22),a=si(.22);
for(let s of ss){
let f=s>0,m=p=>q(p).map(([x,y,z])=>[s*x,y,z]),ring=(r,d)=>ar(20,i=>{
let t=tt*(i+.5)/20,x=r*co(t);
return[s*(1.96+c*x+a*d),3.83+r*si(t),3.94+c*d-a*x]
}),b=m("399,417,355 384,483,369 361,528,386 303,569,410 238,591,430 151,607,445 0,620,461 0,557,465 0,486,468 0,416,467 0,350,476 0,287,505 0,158,538 105,149,515 183,142,475 252,139,429 324,137,385 368,138,324 384,250,333 397,342,348");
strip(g,[ring(1.87,.12),ring(2.02,.19),b],[T,[Y,U,U,U,U,U,Y,U,U,Y,U,W,W,U,U,Y,T,Y,Y,Y]],true,f);
let h=[b.slice(12,18),m("0,62,548 110,61,529 191,61,480 261,61,435 328,61,386 368,61,326"),m("0,-61,519 110,-57,502 182,-51,466 248,-45,427 308,-38,376 348,-24,323"),m("0,-122,446 108,-122,438 168,-117,418 227,-107,391 275,-92,352 312,-66,314")];
strip(g,h,[[Y,U,Y,T,Y],[Y,T,U,Y,T],[T,Y,Y,T,K]],false,f);
let p=[...h[3],h[2][5],h[1][5],...b.slice(17),...b.slice(0,7)],back=(r,d)=>p.map(([x,y,z])=>[x*r,2.5+(y-2.5)*r,z-d]);
strip(g,[p,back(.982,.24),back(.87,2.35)],[T,K],false,f);
for(let j of ss){
let v=q("269,199,411 300,185,416 308,179,419 336,154,409 342,148,400 370,120,387 387,102,361 390,91,319 380,77,153 379,67,-160 326,60,-248 260,57,-271").map(([x,y,z],i)=>{
let d=i==2||i==3?.21:.15,r=(h,u)=>[s*(x-u*.15),3.78+j*y+d*h,z-u*(i<7?.2:0)];
return[r(-1,0),r(1,0),r(1,1),r(-1,1)]
});
strip(g,v,[D,U,X,U,P,D,K,S,T,E,D],true,f);
pt(g,v[0],K,0,s<0)
}
let v=(x,y,d)=>[s*(2.6+.56*d)+.83*x,.57+y,4.4+.83*d-.56*s*x];
rot(g,12,v,[[.76,-.52],[.84,.12,D],[.79,.26,U],[.68,.32,X],[.6,.32,E],[.57,.29,I],[.49,.3,$,.56],[.46,.35,P],[.32,.39,T],[.27,.4,D]]);
for(let i=0;i<3;i++){
let t=i*tt/3,r=(a,b)=>v(a*co(t)-b*si(t),a*si(t)+b*co(t),.454-.19*a);
pt(g,[r(.26,-.048),r(.66,-.061),r(.66,.061),r(.26,.048)],Y)
}
}
let at=(x,y,z)=>[x,.7+y*.8,z];
rot(g,16,at,[[1.21,4.58],[1.39,5.43,K],[1.31,5.52,U],[1.31,6.09,D],[1.79,6.13,T],[1.94,6.24,W],[1.94,6.37,E],[1.84,6.42,P],[1.84,7.28,D],[1.94,7.33,Y],[1.94,7.46,U],[1.83,7.59,X],[1.63,7.69,T],[1.56,7.73,K],[1.47,7.73,$,.52],[1.41,7.64,P],[1.36,7.61,I]]);
let last;
for(let i=0;i<=40;i++){
let t=tt*i/16,h=5.42+i*.014,p=(r,d)=>at(r*co(t),r*si(t),h+d),b=[p(1.25,0),p(1.43,.04),p(1.43,.1),p(1.25,.14)];
if(last)web(g,last,b,[E,U,Y],0,false,true);
last=b
}
let grip=z=>ar(64,i=>{
let t=(i+.5)*tt/64,r=i%4==1||i%4==2?1.9:1.81;
return at(r*co(t),r*si(t),z)
});
web(g,grip(6.35),grip(7.35),[E,T,D,P,K,J,D,P]);
for(let i=-4;i<=4;i++){
let y=i*.32,r=s=>[[-.105,7.6],[-.063,7.72],[.056,7.72],[.105,7.6]].map(([h,z])=>at(s*sq(1.46**2-(y+h)**2),y+h,z));
web(g,r(-1),r(1),[D,Y,W],0,false,true)
}
pl(g,0,1.6,7.614,.62,.09,.014,$,K,.03,0,.45);
return H.scaled(weld(g),1/16)
});
let lining=w=>{
let g=H.loft(G(),q("-185,226,212,98,0,-23 -124,285,252,106,0,-24 19,323,277,121,0,-26 275,366,291,116,0,-25 466,367,297,135,0,-25 571,339,282,131,0,-23 674,262,231,116,0,-35 722,184,158,78,0,-52"),[I,O,P,I,S,D,E]);
if(w){
let c="#f3f1e6",f=([x,y,z],i)=>[x*.91,2.5+(y-2.5)*(y>2.5?.88:.78+.028*i),z*.93-.07],r=dome.slice(4).filter((_,i)=>i%2==0).map((r,i)=>r.map(p=>f(p,i))),a=(k,d)=>r[0].map(([x,y,z])=>[x*k,2.5+(y-2.5)*k,z+d]);
web(g,a(.6,-.8),a(.95,.12),P);
web(g,a(.95,.12),a(1,.12),"#ff9900");
web(g,a(1,.12),r[0],"#ff9900");
skin(g,r,()=>c,2);
mark(g,p=>f(p));
H.loft(g,q("-15,165,250,85,0,-8 35,245,300,120,0,-10 130,275,310,120,0,-10 200,250,275,112,0,-12"),["#c5ccd0","#e6ebec","#c5ccd0"]);
pl(g,0,6.49,2.3,2.3,.32,2.3,"#e6ebec","#8e959a");
pl(g,0,6.49,4.55,1.7,.24,.16,"#dff8ff",P,.1,0,.8);
for(let s of ss)rot(g,14,(x,y,d)=>[s*(1.45+.3*d)+x,.6+y*.9,2.6+d],[[.98,-.3],[1.05,.45,"#8e959a"],[1.05,.95,"#f3f1e6"],[.9,1.08,"#f3f1e6"],[.72,1.08,"#ff9900"],[.62,1,"#485058"]])
}
return g
};
let badge=(g,x,y,z,f=1,r=1,k=.14)=>{
let at=(a,b,d)=>[x+f*a*r,y+b*r,z+f*(d+k*a)*r];
rot(g,12,at,[[1.08,-.51],[1.16,-.17,P],[1.11,-.04,E],[1.02,0,K],[.94,.02,"#319518",.18],[.89,.026,O]]);
let mark=(p,c,e,d=.067)=>poly(g,p.map(([a,b])=>at(a,b,d)),c,e,f);
for(let i=0;i<3;i++){
let t=i*tt/3,spin=(a,b)=>[a*co(t)-b*si(t),a*si(t)+b*co(t)],loop=q("12,12 27,27 32,51 26,72 8,95 33,82 47,56 49,31 38,8");
for(let s of ss)for(let h of[1,0]){
let l=loop.map(([a,b],j)=>spin(s*(a+h*(j<5?-.045:.057)),b));
for(let j=0;j<4;j++)mark([l[j],l[j+1],l[7-j],l[8-j]],h?"#0fac12":j==3?$:_,h?1.45:1.64,h?.05:.067)
}
mark([spin(-.15,.39),spin(.15,.39),spin(.2,.31),spin(-.2,.31)],_,.93)
}
mark(q("0,23 19,11 19,-10 0,-22 -19,-10 -19,11"),"#e4ffee",1.86)
};
let coat=(k,p)=>{
let g=G(),lift=(x,y,s)=>{
let w=0,a=0,l=99,b=s*2.6;
for(let v of p)if(v[2]*s>0){
let r=hy(v[0]-x,v[1]-y),d=.6-r;
if(r<l)l=r,b=v[2];
if(d>0)w+=d,a+=d*v[2]
}
return w?a/w:b
},on=(x,y,d,s=1)=>{
x*=1.15;y=1.5+(y-1.19)*1.15;
return[x,y,lift(x,y,s)+s*d]
},pin=(x,y,d,...r)=>pl(g,...on(x,y,d),...r),tape=(a,b,f,w,d,c,s=1)=>{
let ys=[b];
for(let y=a;y<b-.05;y+=.4)ys.splice(-1,0,y);
let v=ys.map(y=>{
let x=f(y),h=w/2;
return[[-h,.05],[-h,d-.04],[h-.09,d],[h,d-.034],[h,.05]].map(([a,b])=>on(x+a,y,b,s))
});
strip(g,v,ys.slice(1).map((y,i)=>s<0&&(i==2||i==10)?[E,Y,X,T]:c),false,s<0);
pt(g,v[0],I,0,s<0);
pt(g,v.at(-1),I,0,s>0)
};
tape(1.59,7.9,()=>0,.43,.22,[I,O,T,I]);
tube(g,q("660,340,276,0,0 780,330,284,0,0 860,305,268,0,0"),j=>j?D:E,24,0);
for(let s of ss){
tape(1.57,7.78,y=>s*(2.62+.17*mx(0,y-4)),.14,.21,[I,K,E,P]);
tape(1.76,7.81,y=>s*(.81+.22*(y-1.76)),.43,.27,[P,E,Y,P],-1);
tape(1.71,4.48,y=>s*(2.32-.45*(y-1.71)),.26,.24,[P,I,T,I]);
tape(5.07,7.88,y=>s*(1.12+.08*(y-5.1)),.084,.32,[I,W,X,Y]);
pin(s*1.12,5.09,.25,.175,.48,.15,U,P);
pin(s*1.12,4.98,.39,.13,.095,.018,X);
for(let j=0;j<2;j++)pin(s*(1+j*1.04),3.28-j*.48,.17,.18,.32,.13,T,I,.06,s*.49);
for(let a of[1.43,2.68]){
let[x,y,z]=on(s*a,1.16,-.17);
pl(g,x,y,z,.34,1.26,.49,J,P);
for(let h of[-.36,.36])pl(g,x,y+h,z+.48,.22,.09,.04,T)
}
}
for(let i=0;i<14;i++)pin(0,2.12+i*.204,.2,.15,.07,.05,i%2?T:Y,E);
pin(0,4.74,.23,.27,.46,.135,U,E);
pin(0,4.66,.36,.11,.18,.024,P);
let [x,y,z]=on(-.97,2.47,.26);
badge(g,x,y,z,1,.58,lift(x+.5,y,1)-lift(x-.5,y,1));
badge(g,...on(0,4.4,.2,-1),-1,1.05,0);
pin(0,1.19,.12,2.14,1.33,.28,U,E,.23);
pin(0,1.19,.395,1.76,.95,.07,I,T,.15);
for(let s of ss){
pin(.49*s,1.19,.46,.53,.61,.09,T,S);
pin(.49*s,1.19,.55,.36,.13,.02,X)
}
pin(0,1.19,.46,.19,.65,.124,$,Y,.05,0,.34);
return H.scaled(weld(g),k.u)
};
let sub=(p,q)=>p.map((c,i)=>c-q[i]),dot=(p,q)=>p.reduce((a,c,i)=>a+c*q[i],0),cross=(p,q)=>[1,2,0].map((i,j)=>p[i]*q[(j+2)%3]-p[(j+2)%3]*q[i]),vert=(g,i)=>aa(g.verts.slice(3*i,3*i+3)),append=(g,b,f=v=>v)=>{
let n=g.verts.length/3;
for(let i=0;i<b.verts.length/3;i++){
g.verts.push(...f(vert(b,i)));
if(g.normals)g.normals.push(0,0,0)
}
for(let a of b.faces)g.faces.push({...a,i:aa(a.i,j=>j+n)})
},part=(g,c)=>{
let v=g.verts,n=g.normals,at={};
g.faces=g.faces.flatMap(f=>{
let r=[[],[]];
f.i.forEach((i,j)=>{
let k=f.i[(j+1)%f.i.length],p=v[3*i]-c,q=v[3*k]-c;
r[+(p>0)].push(i);
if(p*q<0){
let e=mn(i,k)+"_"+mx(i,k),t=p/(p-q);
if(!(e in at)){
at[e]=v.length/3;
for(let a=0;a<3;a++){
v.push(v[3*i+a]+t*(v[3*k+a]-v[3*i+a]));
if(n)n.push(n[3*i+a]+t*(n[3*k+a]-n[3*i+a]))
}
}
for(let l of r)l.push(at[e])
}
});
return r.filter(i=>i.length>2).map(i=>({...f,i}))
})
},flat=g=>{
let v=[];
for(let f of g.faces)f.i=aa(f.i,i=>v.push(...vert(g,i))/3-1);
g.verts=v;
return g
},side=(g,s,x,y,z)=>(a,b,d,w,h,t,c,k=I,r=.07)=>{
let p=H.rect(a-w/2,a+w/2,b-h/2,b+h/2,0,mn(r,w*.3,h*.3));
H.slab(g,p.map(([u,v])=>[x+s*d,y+v,z-s*u]),[s,0,0],t,.91,c,k)
},sole=(g,x,y,z,w,d,b)=>{
let row=(h,r)=>[y+h,w+r,d+r,mn(.39,d*.38),x,z,b];
H.loft(g,[row(.015,-.09),row(.085,0),row(.22,0),row(.27,-.045)],[I,E,Y]);
let n=mx(2,Math.round(d*2.5));
for(let i=0;i<n;i++){
let a=z-d+(i+.5)*2*d/n,r=i&&i<n-1?w-.015:w-.22,e=b?r*mn(1,.7+i/n):r;
H.loft(g,[[y,e-.06,.135,.07,x,a],[y+.115,e,.15,.08,x,a]],P)
}
};
let build=(k,w)=>{
let t=k.traits,u=k.u,p=k.parts,was=t.stoneIdentity,memo=new Map,pts=[],nil=G();
t.stoneIdentity="character:github:mrhodlx";t.iris=t.iris||red;
let body=B.oogaRig.model(k,w,t.stoneIdentity);
t.stoneIdentity=was;
for(let n of p.torso.children.slice())if(n.fittedStone)B.scene.removeChild(p.torso,n);
let rgb=h=>String(R(h)),skin=R(t.skin),tone=f=>String(skin.map((c,i)=>Math.round(c*f[i]))),bare=[rgb(t.skin),tone([.83,.69,.76])],gone=[rgb(t.fur),rgb("#4c291f"),rgb("#9e4c28"),rgb("#ffc45a"),tone([.61,.51,.54])],rim=rgb("#763e24"),paint=(g,dy,pick)=>{
let v=g.verts,n=g.normals,fs=aa(g.faces),o={...g,verts:[],faces:[]},at=new Map,m=memo.get(g.faces);
if(!m)memo.set(g.faces,m=fs.map(f=>{
let c=String(aa(f.color)),s=bare.includes(c)?1:c==rim?2:gone.includes(c)?0:3,l=[9,9,9],h=[-9,-9,-9];
for(let i of f.i)for(let a=0;a<3;a++){
let x=v[3*i+a]/u;
l[a]=mn(l[a],x);h[a]=mx(h[a],x)
}
let[x,y,z]=l.map((v,i)=>(v+h[i])/2),b=s&&pick(x,y+dy,z,s,hy(...h.map((v,i)=>v-l[i])));
return b&&(b==1?aa(f.color):R(b))
}));
if(n)o.normals=[];
delete o.compactGeometry;
fs.forEach((f,j)=>m[j]&&o.faces.push({...f,color:m[j],i:aa(f.i,i=>{
if(!at.has(i)){
at.set(i,o.verts.length/3);
for(let a=0;a<3;a++){
o.verts.push(v[3*i+a]);
if(n)o.normals.push(n[3*i+a])
}
}
return at.get(i)
})}));
return o
},box=(g,a=-99,b=99)=>{
let l=[99,99,99],h=[-99,-99,-99];
for(let i=0;i<g.verts.length;i+=3){
let y=g.verts[i+1]/u;
if(y<a||y>b)continue;
for(let j=0;j<3;j++){
let v=g.verts[i+j]/u;
l[j]=mn(l[j],v);h[j]=mx(h[j],v)
}
}
if(l[0]>h[0])return a==-99&&b==99?[0,0,0,1,1,1]:box(g);
return l.map((v,i)=>(v+h[i])/2).concat(l.map((v,i)=>(h[i]-v)/2))
},belt=(g,m,y,h,c,k=1)=>{
let[x,,z,w,,d]=box(m,y-h-.18,y+h+.18);
w*=k;d*=k;
let row=(a,b)=>[y+a,w+b,d+b,mn(w,d)*.55,x,z];
H.loft(g,[row(-h,-.045),row(-h+.065,.105),row(h-.065,.105),row(h,-.035)],[P,c,T]);
return[x,z,w,d]
},leg=(x,y,z,s)=>s>1||(-y>7.6?I:-y>5.3?(-y<5.55||ab(y+6.4)<.12?U:P):ab(x)>1.25?K:E),jacket=(x,y,z,s,d)=>{
if(s>2||y>9.3||s<2&&z>1.9&&d<.12)return 0;
if(s>1)return y>.9&&y<2.4&&P;
if(y>1)pts.push([x,y,z]);
return y<1.5?E:ab(x)>2.9?S:D
},ts=p.torso.skins;
body.torso=ts.rest=paint(ts.rest,0,jacket);
ts.seated=ts.moving=paint(ts.moving,0,jacket);
for(let n of[p.loin,p.fringeL,p.fringeR,p.fringeBack]){
n.geometry=nil;
for(let s in n.skins)n.skins[s]=nil
}
for(let sd of"RL"){
let s=sd=="R"?-1:1,l=p["leg"+sd].skins,shin=p["shin"+sd],foot=p["foot"+sd],toes=p["toes"+sd],dy=shin.position.y/u,fy=dy+foot.position.y/u,ty=fy+toes.position.y/u,tz=toes.position.z/u,names=["stand","seated","ground"],raw=names.map(n=>l[n]),src=raw[0],ids=[[],[]];
aa(src.faces).forEach((f,j)=>ids[+(j>=src.toes)].push(...f.i));
for(let n of[...names,"thigh"])l[n]=paint(l[n],0,leg);
let calf=shin.skins.calf=paint(shin.skins.calf,dy,leg),boot=foot.geometry=paint(foot.geometry,fy,leg);
let put=(g,m,a,b,y=0,z=0)=>{
let v=i=>vert(src,i),r=a==null?ids[1]:ids[0].filter(i=>{
let d=src.verts[i*3+1]/u;
return d>=a&&d<=b
});
if(r.length<3)r=ids[0];
let best=f=>r.reduce((i,j)=>f(j)>f(i)?j:i),i=best(j=>-src.verts[3*j]),j=best(j=>src.verts[3*j]),e=sub(v(j),v(i)),h=best(n=>{
if(a==null)return src.verts[3*n+2];
let d=cross(e,sub(v(n),v(i)));
return dot(d,d)
}),tri=g=>{
let[x,b,c]=[i,j,h].map(n=>vert(g,n)),e=sub(b,x),f=sub(c,x);
return[x,e,f,cross(e,f)]
},[o,...d]=tri(src),w=[cross(d[1],d[2]),cross(d[2],d[0]),cross(d[0],d[1])],det=dot(d[0],w[0]),base=sub(o,[0,y*u,z*u]),baked=H.scaled(g,u);
names.forEach((n,j)=>{
let[x,...a]=tri(raw[j]);
append(l[n],baked,p=>{
if(!det)return[p[0],p[1]+y*u,p[2]+z*u];
let c=w.map(v=>dot(sub(p,base),v)/det);
return x.map((v,i)=>v+c[0]*a[0][i]+c[1]*a[1][i]+c[2]*a[2][i])
})
});
if(m)append(m,baked);
return baked
};
{
let g=G(),[x,,z,w,,d]=box(l.thigh,-2.85,-.85),f=side(g,s,x+s*w,-1.85,z);
f(0,0,-.43,1.86,1.94,.63,O,P,.21);
f(0,-.11,.17,1.62,1.43,.16,K,E,.14);
f(0,.54,.24,1.84,.57,.18,T,P,.115);
f(0,.49,.405,.28,.67,.085,S,I);
f(0,.36,.48,.19,.16,.044,U);
for(let j of ss){
f(j*.68,-.25,.31,.062,.86,.036,Y,E);
pl(g,x+s*(w*.61),-1.8,z+d-.35,.095,2.55,.37,K,E,.04)
}
put(g,l.thigh,-3.05,-.68)
}
{
let g=G(),[x,,z,w,,d]=box(calf,-1.05,.25),a=z+d,y=-3.98-dy;
pl(g,x,y,a-.47,2.18,1.99,.68,P,I,.39);
pl(g,x,y,a+.18,1.94,1.73,.24,K,T,.37);
pl(g,x,y+.04,a+.4,1.54,1.24,.12,S,E,.32);
for(let j of ss){
pl(g,x,y+j*.37,a+.505,1.09,.085,.043,j>0?Y:T,E);
pl(g,x+j*.86,y,a+.36,.12,.32,.09,U,P)
}
for(let h of[-5.71,-6.44]){
let b=h-dy,[x,z,w,d]=belt(g,calf,b,.205,h>-6?O:S,h>-6?.92:.86);
pl(g,x+s*.32,b,z+d-.13,1.03,.34,.29,T,P);
pl(g,x+s*.32,b,z+d+.145,.68,.16,.05,P,U)
}
put(g,calf,dy-2.5,dy-.32,dy)
}
{
let g=G(),[x,y,z,w,h,d]=box(boot),a=z-d,b=tz-.57;
if(b>a+.4)sole(g,x,y-h,(a+b)/2+.1,w*.86,(b-a)/2-.1,[w*.34,(b-a)*.34]);
put(g,boot,-99,fy-.12,fy)
}
{
let x=.25*s,g=fore([[-.7,1.62,.5,.25,x,-.42],[.3,1.62,.48,.3,x,-.42],[.8,1.45,.4,.3,x,-.36],[1.05,1.1,.28,.25,x,-.3]],[P,P,I],0,0);
sole(g,x,-.08,.15,1.645,.81);
for(let z of[-.4,.02])H.loft(g,[[.75,1.36,.13,.08,x,z],[.94,1.17,.13,.07,x,z],[.99,1.09,.095,.06,x,z]],[O,T]);
toes.geometry=put(g,null,null,null,ty,tz)
}
let b=paint(p["knee"+sd][0].skins.band,0,()=>T);
for(let n of p["knee"+sd])n.skins.band=b
}
body.leg=p.legR.skins.stand;
body.legL=p.legL.skins.stand;
for(let[key,f]of[["arm",y=>y<-.8&&y>-1.25?X:y<-1.25&&y>-1.4?T:D],["forearm",y=>y<-4.4?S:y<-4.2?U:D],["hand",()=>S]])for(let n of[key+(key=="hand"?"R":""),key+"L"])body[n]=paint(body[n],0,(x,y,z,s)=>s>1||f(y));
for(let s of ss){
let r=s<0,x=s*.09,g=G();
H.loft(g,[[-2.9,1.68,1.8,.6,x,-.19],[-3.6,1.78,1.91,.6,x,-.29],[-4.7,1.75,1.9,.6,x,-.49],[-5.4,1.46,1.56,.5,x,-.54]],[S,K,S]);
append(body[r?"arm":"armL"],flat(H.scaled(g,u)));
let c=G(),m=body[r?"forearm":"forearmL"],[a,z,w,d]=belt(c,m,-4.79,.39,E);
pl(c,a,-4.79,z+d-.17,1.38,.76,.34,E,I);
pl(c,a,-4.79,z+d+.15,1.15,.55,.075,P,T);
for(let j=-1;j<=1;j++)pl(c,a+j*.31,-4.81,z+d+.218,.16,.28,.049,j==1?$:Y,E,.02,-.23,j==1?.58:0);
append(m,flat(H.scaled(c,u)));
let hand=body[r?"handR":"handL"],b=G(),[u0,v,h,l,k0,n]=box(hand),f=side(b,s,u0+s*l,v,h);
f(0,0,-l*.53,n*1.39,k0*1.36,l*.56,P,I,.22);
for(let j=-1;j<=1;j++){
let a=j*.43;
if(r)f(0,a*k0,.005,n*.98,k0*.35,.16,j?K:T,E,.13);
else f(a*n,.07*k0,.005,n*.35,k0*.77,.16,j?K:T,E,.13)
}
for(let j of ss)if(r)f(0,j*k0*.216,.031,n*1.26,.052,.035,I,P);
else f(j*n*.216,-k0*.12,.031,.052,k0*1.01,.035,I,P);
append(hand,H.scaled(b,u))
}
let gear=coat(k,pts),wide=.3*mx(...ts.rest.verts.concat(gear.verts).filter((_,i)=>i%3==0));
for(let g of new Set([ts.rest,ts.moving])){
for(let s of ss)part(g,s*wide);
append(g,gear)
}
let eyes=G(),en=[];
for(let s of ss)glass(eyes,s);
t.headGlassFaces=eyes.faces.length;
let m=eyes.verts.length/3;
for(let s of ss)glass(eyes,s,true);
let n=eyes.verts.length/3;
for(let i=0;i<n;i++){
let p=vert(eyes,i),s=Math.sign(p[0]);
if(i<m){
let a=si(.22)*s,c=co(.22),x=.65*((p[0]-1.96*s)*c-(p[2]-3.94)*a);
en.push(a+c*x,.65*(p[1]-3.83),c-a*x)
}else en.push(...sub(p,[1.96*s,3.83,3.94]).map((x,j)=>[.22*s,0,1][j]+.6*x))
}
let head=w=>{
let g=H.scaled(lining(w),u);
g.normals=en.concat(g.verts.map(()=>0));
g.verts=eyes.verts.map(x=>x*k.h/16).concat(g.verts);
g.faces=eyes.faces.concat(g.faces.map(f=>({...f,i:f.i.map(i=>i+n)})));
g.smooth=true;
return g
};
t.headGlossFaces=eyes.faces.length;
body.portrait=body.headOpen=body.headClosed=head(!t.equipmentBare);
return body
};
let stick=h=>{
let u=h/16,g=G(),o="#f7931a",b="#111115",a="#b8560c",hash=i=>im(i+71,1597334677)>>>0,t=["#eeeae0","#d9d6cc","#e5e2d8"],e="#a9a9a3",s="#858680",p,d="#292e31",l="#171c1f",cut=(x,y,z,n,m,w,h,k,c,r=e)=>{
let f=mn(.12,h*.4),v=[];
for(let[a,b]of[[-w+f,-h],[w-f,-h],[w,-h+f],[w,h-f],[w-f,h],[-w+f,h],[-w,h-f],[-w,-h+f]]){
let t=a*k;
v.push(V(g,(x+a*n-t*m)*u,(y+a*m+t*n)*u,(z+b)*u))
}
if(!p)F(g,v,R(c));
else for(let i=0;i<8;i++){
let j=(i+1)%8;
F(g,[p[i],v[i],v[j],p[j]],R(i%4?r:c))
}
p=v
},shaft=(y,w,d,a,c,e)=>cut(0,y,0,1,0,w,d,a,c,e);
shaft(-3,.84,.58,0,e);
shaft(-2.88,.96,.69,0,t[0]);
shaft(-2.52,.96,.69,0,t[1]);
shaft(-2.4,.82,.55,0,e);
for(let i=0;i<7;i++){
let y=-1.84+.58*i;
shaft(y,.82,.55,.18,t[hash(i)%3]);
shaft(y+.048,.81,.54,.18,s,s)
}
let sh=(y,c,r,k=0)=>shaft(y,.79,.51,k,c,r);
sh(1.91,e);
sh(2.08,b,b);
sh(2.16,o,a);
sh(2.32,l,l,.09);
for(let y of[2.47,2.74,3.01]){
sh(y,d,l,.09);
sh(y+.08,a,l,.09)
}
sh(12.62,d,l);
sh(12.74,o,a);
sh(13.2,d,l);
let blade=(t,c=d,e=l,a=0,w=0)=>{
let l=mn(1,t/.4),r=sq(mx(.01,1-(mx(0,t-.78)/.22)**2)),x=8.5*(4*t-3*t*t),y=8.4*(1-t)**2,n=hy(x,y);
cut(-8.5*t*t*(2-t),16-2.8*(1-t)**3,1.15*t*t*(3-2*t),y/n,x/n,(.79+.86*l*l*(3-2*l)+w)*r,(.51-.1*t+w)*r,a,c,e)
};
for(let i=1;i<=9;i++)blade(i*.035);
blade(.35,d,l,.09);
for(let i=0;i<7;i++){
let v=.35+.064*i;
blade(v+.006,s,s,.09,.032);
blade(v+.064,t[hash(i+17)%3],e,.09,.032)
}
blade(.806,s,s,.09);
for(let v of[.84,.89,.93,.96,.98,.995,1])blade(v);
F(g,p.reverse(),R(l));
g.stoneAxe=true;g.weaponLength=18*u;
return g
};
let fit=(k,g)=>{
let h=k.h;
A(k.parts.head,N({geometry:g,scale:{x:h,y:h,z:h}}))
},turn=(g,a,b,c,d,e,f)=>{
let v=g.verts,l=co(a),m=si(a),n=co(b),o=si(b),p=co(c),r=si(c);
for(let i=0;i<v.length;i+=3){
let x=v[i],y=v[i+1],z=v[i+2],t;
t=y*l-z*m;z=y*m+z*l;y=t;
t=x*n+z*o;z=-x*o+z*n;x=t;
t=x*p-y*r;y=x*r+y*p;x=t;
v[i]=x+d;v[i+1]=y+e;v[i+2]=z+f
}
return g
},fore=(a,c,y,z)=>turn(H.loft(G(),a,c),pi/2,0,0,0,y,z);
let white="#f2efe9",shade="#dcd7ce",gold="#c9a24a",ear=s=>{
let m=p=>p.map(([x,y])=>[x*s,y]),plate=(p,h)=>{
let g=G(),a=m(p).map(([x,y])=>[x,y,0]);
for(let z of[1,-1])H.slab(g,a,[0,0,z],h,.88,white,shade);
return g
},g=plate(q("-49,0 45,4 48,67 30,114 -10,127 -40,98"),.115);
H.slab(g,m(q("-33,19 25,21 32,67 14,102 -19,89")).map(([x,y])=>[x,y,.116]),up,.039,.74,"#e8a2a5","#c97971");
for(let[x,y]of[[.06,.44],[-.1,.62],[.19,.65]])H.slab(g,H.rect(x*s-.034,x*s+.034,y-.03,y+.03,.154),up,.009,.9,"#7d5a5c");
let t=plate(q("-430,0 410,20 340,380 75,880 -65,900 -300,550",1000),.095);
turn(t,1.97,.18*s,.23*s,0,1.06,.06);
return turn(M(weld(g),weld(t)),-.14,.3*s,-.62*s,1.18*s,7.78,3.34)
},back=sp(q("-300,50,40,0,-470 -270,105,90,0,-460 -210,142,116,0,-456 -120,138,118,0,-460 -40,130,127,0,-447 50,150,152,0,-424 140,168,170,0,-418 220,162,165,0,-425 290,125,130,0,-430 330,75,80,0,-430"));
let soft=g=>{g.smooth=true;return g},santa=C(()=>{
let a=q("0,100,0,370 0,260,-20,330 20,420,-50,260 70,550,-90,190 160,620,-130,130 260,600,-160,90 340,520,-180,65 390,420,-190,45",1000),r=R("#c8162e"),f=R("#b8122a"),w=R("#f5f0e8"),g=G(),rings=a.map(([x,y,z,h],i)=>{
let b=a[mx(0,i-1)],c=a[mn(a.length-1,i+1)],u=c[0]-b[0],v=c[1]-b[1],l=hy(u,v)||1;
return ar(12,k=>{
let t=k*tt/12;
return V(g,x+v/l*h*co(t),y-u/l*h*co(t),z+h*si(t))
})
});
for(let i=0;i+1<rings.length;i++)for(let k=0;k<12;k++){
let j=(k+1)%12;
F(g,[rings[i][k],rings[i+1][k],rings[i+1][j],rings[i][j]],(k+i)%5==1?f:r,{emissive:.08})
}
let[x,y,z]=a.at(-1);
return M(g,L({segments:14,color:"#f5f0e8",emissive:.1,profile:[[0,-.03],[.34,-.03],[.436,-.03],[.47,.004],[.47,.103],[.446,.14],[.36,.17],[.3,.16]]}),B.models.moved(L({segments:10,color:"#f5f0e8",emissive:.1,profile:ar(7,k=>[si(pi*k/6)*.1,-co(pi*k/6)*.1])}),x+.02,y-.1,z))
}),dogHat=()=>{
let g=M(santa()),v=g.verts,x=1.365/.4,z=1.185/.4,y=(x+z)/2;
for(let i=0;i<v.length;i+=3){
v[i]*=x;v[i+1]=7.9+v[i+1]*y;v[i+2]=3.57+v[i+2]*z
}
return g
},skull=q("600,104,100,360,70,71 647,149,123,360,78,79 677,156,129,360,59,121 703,154,129,360,23,165 735,150,127,360,12,189 762,143,122,360,16,197 788,129,112,356,37,188 810,110,99,351,68,152 822,98,91,350,104,105"),dogHead=()=>{
let g=G(),w=R(white),a=R("#76614d"),d=R("#59483d"),at=(y,t,h=0)=>{
let j=0;
while(j<skull.length-2&&skull[j+1][0]<y)j++;
let l=skull[j],b=skull[j+1],f=(y-l[0])/(b[0]-l[0]),m=i=>l[i]+f*(b[i]-l[i]),x=si(t),z=co(t),c=(ab(x)**3.6+ab(z)**3.6)**(-1/3.6);
return[x*(m(1)*c+h),y,m(3)+z*(m(2)*c+h)]
},rows=skull.map(([y,,,,l,r])=>{
let v=[];
for(let[a,b,n]of[[-pi,l,14],[l,r,12],[r,pi,6]])for(let i=0;i<n;i++)v.push(V(g,...at(y,a+(b-a)*i/n)));
return v
});
for(let j=0;j<rows.length-1;j++)for(let i=0;i<32;i++){
let k=(i+1)%32,h=(i==17+(j>>1)||i==22+(j>>1)||i==15+j)&&j>1&&j<7;
F(g,[rows[j][i],rows[j][k],rows[j+1][k],rows[j+1][i]],j>0&&i>=14&&i<26?h?d:a:w)
}
F(g,rows[0].slice().reverse(),w);F(g,rows.at(-1),w);
let oval=(a,y,w,h,o,c)=>{
let p=ar(12,i=>{
let t=i*pi/6,x=w*co(t);
return V(g,...at(y+h*si(t)+.13*Math.sign(a)*x,a+x,o))
}),b=V(g,...at(y,a,o+.009)),r=R(c);
for(let i=0;i<12;i++)F(g,[b,p[i],p[(i+1)%12]],r)
};
for(let s of ss){
let a=.45*s;
oval(a,7.345,.212,.184,.024,s<0?"#2a2421":"#3d3028");
oval(a,7.34,.18,.156,.05,"#151414");
oval(a,7.334,.119,.133,.072,"#b36c39");
oval(a,7.35,.088,.111,.092,"#271c1b");
oval(a-.041,7.409,.033,.044,.115,"#fffaf1");
oval(a+.052,7.306,.014,.019,.11,"#e4b481")
}
return g
};
let dogBody=()=>{
let g=G();
tube(g,back,(j,i)=>j>5&&(i<2||i>17)?"#eaddd5":white);
speck(g,back,84,.08,.88,pi,4.4,.062);
turn(g,pi/2,0,0,0,0,0);
tube(g,sp(q("300,50,45,0,250 340,95,80,0,250 410,120,100,0,250 490,120,106,0,260 550,108,102,0,285 610,102,97,0,310 670,100,93,0,332")),()=>white);
let b=tube(G(),[[-.17,1.08,1],[-.12,1.15,1.07],[.12,1.15,1.07],[.17,1.08,1]].map(r=>[...r,0,0]),j=>j%2?"#1f4a37":"#477760",24,0);
H.slab(b,[[.17,-.13,-1.07],[-.17,-.13,-1.07],[-.17,.13,-1.07],[.17,.13,-1.07]],[0,0,-1],.06,.7,gold);
for(let i=1;i<12;i++){
let a=pi+i*tt/12,[x,,z]=el([0,1.14,1.06,0,0],a),s=si(a),k=co(a);
H.slab(b,ss.flatMap(i=>[-i,i].map(j=>[x+k*i*.05,j*.05,z-s*i*.05])),[s,0,k],.035,.7,gold)
}
turn(b,.55,0,0,0,5.714,2.98);
let m=weld(fore(q("0,880,590,290 470,911,570,283,0,40 940,800,530,234,0,74 1310,704,476,221,0,119 1530,568,398,194,0,134 1625,436,341,168,0,110",1000),white,6.52,4.29));
for(let s of ss)for(let[y,z,x]of[[6.32,5.3,.783],[6.46,5.42,.752],[6.3,5.54,.72],[6.47,5.2,.81]])H.slab(m,[[x+.007,y-.025,z-.025],[x-.007,y-.025,z+.025],[x-.007,y+.025,z+.025],[x+.007,y+.025,z-.025]].map(([a,b,c])=>[s*a,b,c]),[s,0,.24],.012,.82,"#9a8d82");
let n=weld(fore(q("0,291,173,100 174,345,197,105 314,329,182,111 390,252,142,93",1000),["#382f2e","#201e1e","#151414"],6.568,5.736));
H.slab(n,H.rect(-.097,.094,6.635,6.673,6.126,.019),up,.006,1,"#544949");
for(let s of ss)H.slab(n,H.rect(s*.131-.064,s*.131+.064,6.51,6.591,6.126,.031,s*.29),up,.008,.83,"#080708");
let jaw=weld(fore(q("0,720,290,120 750,627,245,130 1190,456,173,110 1390,319,113,74",1000),shade,5.866,4.367)),lip=G(),smile=q("0,6390,5923 0,6110,5923 158,6062,5923 298,6059,5910 457,6058,5820 629,6057,5600 734,6070,5230 823,6126,4990 915,6200,4805",1000);
for(let s of ss){
let p;
for(let[i,[x,y,z]]of smile.entries()){
let r=ss.map(d=>V(lip,s*x+(i<2?d*.019:i>3?s*d*.029:0),y+(i<2?0:d*.028),z));
if(i&&!(s<0&&i==1)){
let a=[...p,r[1],r[0]],c=R("#36282a");
F(lip,a,c);F(lip,a.slice().reverse(),c)
}
p=r
}
}
let tag=fore(q("0,177,210,85 46,204,237,94 91,178,206,79",1000),["#77502b",gold],4.855,3.905);
H.slab(tag,H.rect(-.048,.048,5.012,5.14,3.791,.023),up,.2,.94,"#f6cc72");
H.slab(tag,H.rect(-.092,.092,4.765,4.944,3.996,.067),up,.009,.84,"#f6c660");
return soft(M(g,dogHead(),b,tag,m,n,jaw,lip,ear(-1),ear(1),dogHat()))
},dogLeg=r=>{
let a=sp(q(r?"-380,40,58,0,24 -372,52,72,0,24 -350,50,69,0,20 -325,39,48,0,4 -285,34,39,0,-13 -220,35,41,0,-25 -175,41,51,0,-20 -110,55,73,0,5 -30,68,95,0,18 50,68,100,0,14 110,46,70,0,5 135,14,24,0,0":"-380,42,58,0,22 -372,54,72,0,22 -350,52,69,0,18 -325,42,50,0,5 -285,38,42,0,0 -220,40,44,0,0 -140,47,54,0,0 -60,60,72,0,0 30,68,85,0,5 95,48,60,0,5 120,16,22,0,5"),2),g=tube(G(),a,j=>j<2?shade:white,16);
for(let x of[-.3,0,.3])tube(g,[[-3.79,.08,.08],[-3.72,.17,.2],[-3.55,.17,.2],[-3.42,.07,.08]].map(v=>[...v,x,x?.76:.84]),j=>j?white:shade,8);
speck(g,a,r?9:20,.34,r?.66:.8,0,3.6,.05);
return soft(g)
},dog=k=>{
let u=k.u*1.61,h=k.h,node=N({position:{x:1.45*h,y:-k.legH,z:-.2*h},geometry:H.scaled(dogBody(),u)}),f=H.scaled(dogLeg(false),u),b=H.scaled(dogLeg(true),u);
node.legs=[[-.8,2.2,f],[.8,2.2,f],[-.85,-2,b],[.85,-2,b]].map(([x,z,g])=>{
let n=N({position:{x:x*u,y:3.8*u,z:z*u},geometry:g});
A(node,n);
return n
});
let tail=tube(G(),sp(q("-45,10,12,0,0 -20,28,31,0,0 40,29,31,0,2 140,22,23,0,10 260,14,14,0,34 370,8,8,0,74 420,3,3,0,100")),()=>white,12);
node.tail=N({position:{x:0,y:5.1*u,z:-2.8*u},geometry:soft(H.scaled(turn(tail,-2.25,0,0,0,0,0),u))});
A(node,node.tail);
node.packAt={y:6*u,z:-.6*u,scale:.45};
return node
};
window.BL.characters.add({
handle:"MrHodlX",joined:1788800920,lastCommit:1788200000,
look:{frame:2,build:"normal",height:1.3,skin:"#1b232c",hairless:true,noBrow:true,face:"none",gasMask:true,stoneAxe:true,headGlossFaces:1010,headGlassFaces:598},
dress:{
club:k=>({default:stick(k.h),rest:{x:0,y:pi/2,z:.24},carry:{x:0,y:pi/2,z:.95}}),
headgear(k){fit(k,mask())},
hatNodes(k){fit(k,hood())},
extras(k){k.parts.dog=dog(k);A(k.root,k.parts.dog)},
model(k,wear){return build(k,wear)}
}
})
})();
