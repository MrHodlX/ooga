(() => {
  "use strict";
  const BL = window.BL;
  const {geometry,pushVert,face,cached,merge,lathe}=BL.models;
  const {createNode,addChild}=BL.scene;
  const {hexToRgb}=BL.math;
  const ink="#100a15",pitch="#16171d",cloth="#1b2428",slate="#1b232c",petrol="#182c2e",reef="#1b3135";
  const edge="#243639",fold="#274041",thread="#395959",jade="#3e6265",alloy="#557a80",smoke="#699495";
  const ice="#94c6c3",silver="#c3dad7",pearl="#dbede3",foam="#f9fdf2",mint="#7ff5c2",lime="#98f99d";
  const wine="#351f24",ruby="#ec0f1e",ember="#df202e",rose="#c30d38",blush="#db688a",gold="#f9eaaf";
  const sides=[-1,1],tau=2*Math.PI,front=[0,0,1];
  const hash=i=>{
    let n=Math.imul(i+23,7334147);
    n=Math.imul(n^(n>>>16),1597334677);
    return (n^(n>>>13))>>>0;
  };
  const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
  const patch=(g,p,c,e=0,flip=false)=>{
    const ids=p.map(q=>pushVert(g,...q));
    face(g,flip?ids.reverse():ids,hexToRgb(c),{emissive:e});
  };
  const web=(g,a,b,c,e=0,closed=true,flip=false)=>{
    for(let j=0;j<a.length-(closed?0:1);j++){
      const n=(j+1)%a.length;
      patch(g,[a[j],a[n],b[n],b[j]],Array.isArray(c)?c[j%c.length]:c,e,flip);
    }
  };
  const strip=(g,rows,colors,closed=true,flip=false)=>{
    for(let j=1;j<rows.length;j++)web(g,rows[j-1],rows[j],colors[j-1],0,closed,flip);
  };
  const poly=(g,p,c,e=0)=>patch(g,p,c,e,
    p.reduce((v,q,i)=>{const r=p[(i+1)%p.length];return v+q[0]*r[1]-q[1]*r[0];},0)<0);
  const plate=(g,x,y,z,w,h,t,c,s=ink,b=.07,a=0,e=0)=>{
    const H=BL.heroBody;
    H.slab(g,H.rect(x-w/2,x+w/2,y-h/2,y+h/2,z,Math.min(w*.3,h*.3,b),a),front,t,.92,c,s,e);
  };
  const shell=(g,sections,paint)=>BL.heroBody.loft(g,sections,paint);
  const rotor=(g,n,place,profile,cap=true)=>{
    let last;
    for(const [r,d,c,e=0] of profile){
      const ring=Array.from({length:n},(_,i)=>{
        const a=(i+.5)*tau/n;
        return place(r*Math.cos(a),r*Math.sin(a),d);
      });
      if(last)web(g,last,ring,c,e);
      else if(cap)patch(g,ring,ink,0,true);
      last=ring;
    }
    if(cap)patch(g,last,profile.at(-1)[2],profile.at(-1)[3]||0);
    return last;
  };
  const crown=cached(()=>{
    const g=geometry();
    const arch=[[0,6.47,4.96],[1.19,6.38,4.91],[2.19,6.15,4.67],[3.04,5.88,4.32],
      [3.77,5.28,3.97],[4.06,4.54,3.59],[4.13,3.61,3.47],[4.07,2.6,3.18],
      [3.87,1.39,2.76],[3.85,.58,2.91],[3.69,-.49,3.05],[2.76,-1.27,2.57],
      [1.32,-1.49,2.33],[0,-1.48,2.28]];
    const rim=arch.concat(arch.slice(1,-1).reverse().map(([x,y,z])=>[-x,y,z]));
    const expand=(x,y,z)=>rim.map(([a,b,c])=>[a*x,2.5+(b-2.5)*y,c+z]);
    const top=[[0,9.8],[1.28,9.34],[2.34,8.63],[3.36,7.72],[4.12,6.8],[4.49,5.74],[4.6,4.58],
      [4.71,3.16],[4.88,1.83],[4.7,.41],[4.57,-.7],[3.42,-1.59],[1.97,-1.91],[0,-1.99]];
    const span=top.concat(top.slice(1,-1).reverse().map(([x,y])=>[-x,y]));
    const band=(w,h,z,lean,sag)=>span.map(([x,y],j)=>{
      const a=Math.max(0,(y-3)/6.33),b=hash(j+100)%7;
      return [w*x+lean*a,2+(y-2)*h+(b-3)*.026,z+sag*a+.12*(b-3)];
    });
    const lip=expand(1.052,1.064,.245),outside=expand(1.112,1.151,-.15);
    const pleat=band(.98,.864,1.87,.42,.6),peak=band(1,1,-.46,.8,-.54);
    const back=band(.916,.927,-2.66,.5,-.18),seam=band(.651,.722,-4.02,.35,.14);
    const ends=band(.32,.393,-4.67,.05,.04);
    const shade=span.map((_,j)=>[petrol,edge,cloth,reef,petrol,slate][hash(j)%6]);
    const welt=span.map((_,j)=>[jade,thread,fold,smoke,thread][hash(j+1)%5]);
    strip(g,[expand(.83,.82,-2),expand(.954,.954,-.31),rim,lip,outside,pleat,peak,back,seam,ends],
      [ink,pitch,welt,reef,shade,shade,petrol,cloth,petrol]);
    patch(g,ends,cloth);
    const ridge=(a,b,i,t,width,c)=>{
      const j=(i+1)%a.length,p=mix(a[i],a[j],t),q=mix(b[i],b[j],t);
      const x=mix(a[i],a[j],t+width),y=mix(b[i],b[j],t+width*.31);
      const r=mix(p,x,.5),s=mix(q,y,.5);
      const lift=v=>[v[0]*1.012,v[1]+.01*(v[1]-2),v[2]+(v[2]>0?.033:-.04)];
      const m=lift(r),n=lift(s);
      patch(g,[p,m,n,q],c);
      patch(g,[m,x,y,n],petrol);
      patch(g,[x,m,p],cloth);
      patch(g,[q,n,y],cloth);
    };
    for(let j=0;j<span.length;j++){
      if(j>9&&j<17)continue;
      ridge(outside,pleat,j,.12,.44,j%3?thread:jade);
      ridge(pleat,peak,j,.26,.3,j%4?fold:jade);
      if(j%2)ridge(outside,pleat,j,.59,.23,fold);
      if(j%3)ridge(back,seam,j,.3,.22,fold);
    }
    for(const [a,b] of [[outside,pleat],[pleat,peak],[peak,back],[back,seam],[seam,ends]]){
      const trim=r=>[mix(r[0],r.at(-1),.09),[r[0][0],r[0][1]+.071,r[0][2]-.035],mix(r[0],r[1],.09)];
      web(g,trim(a),trim(b),[thread,ink],0,false);
    }
    return BL.heroBody.scaled(g,1/16);
  });
  const glass=(g,s)=>{
    const c=Math.cos(.22),a=Math.sin(.22)*s;
    const at=(x,y,z)=>[1.96*s+x*c+z*a,3.83+y,3.94+z*c-x*a];
    rotor(g,20,at,[[1.67,-1.76],[1.91,-.76,ink],[1.94,.12,slate],[1.83,.38,reef],
      [1.79,.46,alloy],[1.69,.46,ice],[1.64,.43,pitch],[1.54,.49,wine],[1.51,.52,rose,.45],
      [1.44,.54,ember,1.06],[1.37,.525,blush,1.1],[1.34,.52,ruby,.92]]);
    const wineRed="#781731",honey="#f79c3d",copper="#d96029",lemon="#f4e491";
    const petal="#ffc7e1",silk="#fff2f9",palm="#f07499",berry="#b32459";
    const depth=z=>.54+(z-.54)*.43;
    const lay=(p,z,t,e)=>poly(g,p.map(([x,y])=>at(x,y,depth(z))),t,e);
    const ring=Array.from({length:20},(_,i)=>{
      const q=(i+.5)*tau/20;
      return at(1.335*Math.cos(q),1.335*Math.sin(q),.531);
    });
    for(let j=0;j<20;j++)patch(g,[ring[j],ring[(j+1)%20],at(.04,.21,.535)],
      [ruby,ruby,ember,"#de272c",honey,ember,ember,ruby,rose,ruby,ruby,rose,rose,blush,rose,rose,blush,ruby,ruby,ruby][j],.76);
    lay([[-1.19,.49],[-1.08,.76],[-.78,1.04],[-.98,.68]],.55,silk,1.01);
    lay([[.79,.98],[1.07,.74],[1.21,.27]],.55,blush,1.06);
    lay([[-.96,-.86],[-.57,-1.08],[.83,-.95],[.31,-1.26],[-.44,-1.21]],.55,"#ce739b",.82);
    const disc=(x,y,d)=>at(x-.055*s,y+.465,depth(d));
    rotor(g,20,disc,[[.77,.553],[.799,.567,wineRed],[.793,.581,copper,.38],
      [.748,.594,honey,.74],[.712,.6,gold,.94],[.682,.607,copper,.54],[.65,.615,lemon,.66]]);
    const glint=(p,c,e)=>poly(g,p.map(([x,y])=>disc(x,y,.621)),c,e);
    glint([[-.642,0],[-.566,.29],[-.29,.563],[0,.64],[.28,.57],[-.39,-.48]],gold,.81);
    glint([[-.03,-.64],[.57,.28],[.64,0],[.57,-.28],[.28,-.57]],honey,.75);
    const stamp=p=>poly(g,p.map(([x,y])=>disc(.975*x+.22*y,.975*y-.22*x,.635)),"#470428",.06);
    const bar=(x,y,w,h)=>stamp([[x,y],[x+w,y],[x+w,y+h],[x,y+h]]);
    bar(-.242,-.39,.167,.78);
    for(const y of [-.39,.25])bar(-.371,y,.438,.14);
    bar(-.091,-.058,.163,.129);
    for(const x of [-.217,-.012])for(const y of [-.535,.387])bar(x,y,.1,.148);
    for(const [x,y,rx,ry] of [[.036,.16,.296,.23],[.045,-.16,.34,.23]]){
      const arc=(i,r)=>{
        const q=tau*(i/12-.25);
        return [x+(rx-r*.162)*Math.cos(q),y+(ry-r*.138)*Math.sin(q)];
      };
      for(let j=0;j<6;j++)stamp([arc(j,0),arc(j+1,0),arc(j+1,1),arc(j,1)]);
    }
    const hand=(p,z,t,e)=>lay(p.map(([x,y])=>[x*s,y]),z,t,e);
    const finger=(a,b,c,d,w,z)=>{
      const rows=[a,b,c,d].map(([x,y],j)=>{
        const h=w*[1.14,1,.78,.41][j];
        return [[x-h,y],[x-h*.42,y+.024],[x+h*.6,y+.012],[x+h,y]];
      });
      for(let j=0;j<3;j++)for(let i=0;i<3;i++){
        const k=rows[j],l=rows[j+1];
        hand([k[i],k[i+1],l[i+1],l[i]],z,
          [[berry,palm,petal],[berry,petal,silk],[palm,petal,silk]][j][i],i===2?.94:i===1?.51:.26);
      }
    };
    finger([.18,-.69],[.47,-.39],[.599,-.12],[.565,.02],.119,.643);
    finger([.34,-.78],[.663,-.39],[.833,.193],[.818,.355],.124,.649);
    finger([.488,-.79],[.874,-.367],[1.04,.015],[1.066,.19],.113,.655);
    finger([.476,-.862],[.868,-.591],[1.155,-.324],[1.209,-.145],.098,.661);
    hand([[-.45,-.36],[.11,-.289],[.47,-.405],[.721,-.697],[.412,-.936],[.043,-1.064],[-.53,-.808]],.675,palm,.43);
    hand([[-.68,-1.096],[-.53,-.808],[.043,-1.064],[-.111,-1.292]],.675,palm,.43);
    hand([[-.68,-1.096],[-.395,-.676],[.075,-.752],[-.359,-1.243]],.682,berry,.34);
    hand([[-.359,-1.243],[.075,-.752],[.59,-.79],[.04,-1.055],[-.111,-1.292]],.685,petal,.74);
    hand([[.04,-1.055],[.59,-.79],[.412,-.936],[-.111,-1.292]],.691,silk,.91);
    hand([[-.401,-.653],[-.224,-.387],[.354,-.387],[.646,-.568],[.083,-.777]],.696,"#f78a98",.61);
    hand([[-.14,-.46],[.127,-.327],[.458,-.413],[.564,-.529],[.216,-.438]],.701,berry,.27);
    hand([[-.66,-1.079],[-.756,-.704],[-.811,-.334],[-.451,-.207],[-.269,-.484]],.708,berry,.38);
    hand([[-.811,-.334],[-1.047,.015],[-1.04,.312],[-.735,.021],[-.451,-.207]],.708,berry,.38);
    hand([[-.756,-.704],[-.811,-.334],[-1.047,.015],[-1.04,.312],[-.931,.237],[-.811,-.041],[-.606,-.329]],.713,palm,.48);
    hand([[-1.04,.312],[-.948,.421],[-.843,.352],[-.735,.021],[-.811,-.041]],.719,silk,1.03);
    hand([[-.811,-.041],[-.735,.021],[-.451,-.207],[-.269,-.484],[-.398,-.612],[-.606,-.329]],.725,petal,.78);
    hand([[-.451,-.207],[-.164,-.268],[.087,-.297],[.195,-.371],[-.215,-.395],[-.269,-.484]],.733,silk,.91);
    hand([[-.643,-.975],[-.398,-.612],[-.269,-.484],[-.355,-.823]],.735,petal,.66);
    for(let j=0;j<8;j++){
      const t=tau*(j+.5)/8;
      const bolt=(x,y,z)=>at(x+1.82*Math.sin(t),y+1.82*Math.cos(t),z);
      rotor(g,6,bolt,[[.077,.317],[.066,.42,j%2?thread:alloy]]);
    }
  };
  const respirator=cached(()=>{
    const g=geometry();
    const row=(s,y,w,t,k)=>[[0,1],[.21,.94],[.34,.78],[.5,.88],[.78,.58],[1,.03],[.91,-.52]]
      .map(([x,z],j)=>[s*w*x,y+(j>3?k*(j-3)/3:0),2.38+t*z]);
    for(const s of sides){
      const cheeks=[[-.12,1.34,3.29,.55],[.53,1.74,3.65,.53],[1.06,2.19,3.07,.67],
        [2.31,3.64,1.99,.61],[3.36,3.81,1.55,1.24],[4.32,3.44,1.22,.95]];
      strip(g,cheeks.map(a=>row(s,...a)),[[alloy,thread,ice,alloy,jade,slate],
        [ice,thread,alloy,smoke,jade,slate],[ice,fold,silver,smoke,jade,edge],
        ["#84c3c7",reef,alloy,smoke,petrol,cloth],[jade,slate,reef,fold,slate,pitch]],false,s<0);
      const latch=(x,y,z)=>[s*(3.44+z),y+2.43,-s*x+.07];
      rotor(g,12,latch,[[1.27,-.43],[1.46,.06,pitch],[1.32,.41,edge],[1.07,.48,thread],[.87,.44,ink],[.7,.51,slate]]);
      if(s>0)for(const h of [3.62,5.12]){
        shell(g,[[h-.28,3.74,2.86,1.32],[h-.18,3.81,2.94,1.34],[h+.19,3.81,2.94,1.34],[h+.27,3.72,2.86,1.29]],[edge,ink,thread]);
      }
      glass(g,s);
    }
    shell(g,[[-.48,1.35,1.52,.47,0,3.24],[.61,1.95,1.65,.55,0,3.05],
      [2.6,2.59,1.01,.76,0,2.42],[4.09,2.66,1.1,.87,0,2.21]],[pitch,reef,edge]);
    const down=(x,y,d)=>[x*.851,.51-d*.575,5.42+y*.867];
    rotor(g,16,down,[[1.06,-.76],[1.35,-.68,jade],[1.41,-.58,silver],[1.41,-.37,alloy],
      [1.31,-.3,edge],[1.31,.05,pitch],[1.42,.11,ice],[1.42,.27,alloy],[1.08,.39,thread],
      [.94,.47,pitch],[.94,.79,reef],[1.52,.88,alloy],[1.79,1.05,silver],[1.79,1.21,thread],
      [1.72,1.27,ink],[1.72,1.93,slate],[1.81,1.98,ice],[1.81,2.11,alloy],[1.72,2.17,pitch],
      [1.72,2.84,cloth],[1.81,2.9,smoke],[1.81,3.01,jade],[1.6,3.16,edge],[1.35,3.17,ink],
      [1.3,3.12,alloy],[1.18,3.11,pitch]]);
    for(let i=0;i<16;i++){
      const t=i*tau/16,p=(a,h,r)=>down(Math.sin(t+a)*r,Math.cos(t+a)*r,h);
      patch(g,[p(-.094,.026,1.31),p(.094,.026,1.31),p(.094,-.263,1.31),p(-.094,-.263,1.31)],i%3?ice:pearl,.12);
      for(const y of [1.29,2.2]){
        const c=i===15?mint:i%4?petrol:edge;
        patch(g,[p(-.083,y+.59,1.715),p(.083,y+.59,1.715),p(.083,y,1.715),p(-.083,y,1.715)],c,i===15?.48:0);
      }
    }
    for(let i=-3;i<=3;i++){
      const x=i*.277,w=Math.sqrt(1.13-x*x);
      patch(g,[[x-.06,-1.297,5.42-w*.9],[x+.06,-1.297,5.42-w*.9],[x+.06,-1.297,5.42+w*.9],[x-.06,-1.297,5.42+w*.9]],thread);
    }
    const nozzle=(x,y,z)=>[x*1.05,1.55+y*.89,z];
    rotor(g,16,nozzle,[[1.28,4.19],[1.24,5.04,jade],[1.12,5.78,smoke],[.978,6.39,silver],
      [.92,6.52,edge],[.94,6.62,alloy],[.817,7.1,petrol],[.898,7.18,thread],
      [.905,7.28,alloy],[.847,7.4,silver],[.772,7.48,ice],[.71,7.46,pitch],[.67,7.41,slate]]);
    for(let i=-3;i<=3;i++){
      const x=i*.181,y=Math.sqrt(.426-x*x);
      plate(g,x*1.05,1.55,7.41,.086,1.75*y,.054,i?jade:ice,ink,.021);
    }
    return BL.heroBody.scaled(g,1/16);
  });
  const lining=k=>{
    const g=geometry();
    shell(g,[[-1.85,2.26,2.12,.98,0,-.23],[-1.24,2.85,2.52,1.06,0,-.24],[.19,3.23,2.77,1.21,0,-.26],
      [2.75,3.66,2.91,1.16,0,-.25],[4.66,3.67,2.97,1.35,0,-.25],[5.71,3.39,2.82,1.31,0,-.23],
      [6.74,2.62,2.31,1.16,0,-.35],[7.22,1.84,1.58,.78,0,-.52]],
      [ink,petrol,pitch,ink,slate,cloth,edge]);
    return BL.heroBody.scaled(g,k.u);
  };
  const hoodSeat=k=>{
    const g=geometry();
    shell(g,[[6.54,3,2.12,1.02],[6.91,4.21,2.52,1.41],[7.4,4.43,2.83,1.62],
      [7.88,4.04,2.96,1.47],[8.32,3.84,3.16,1.67],[8.52,3.91,3.23,1.6],
      [8.66,3.74,3.13,1.67],[9.31,3.26,2.82,1.24],[10.28,2.49,2.13,1]],
      [pitch,cloth,edge,petrol,thread,reef,cloth,ink]);
    return BL.heroBody.scaled(g,k.u);
  };
  const beacon=(g,x,y,z)=>{
    const at=(a,b,d)=>[x+a,y+b,z+d+.14*a];
    rotor(g,12,at,[[1.08,-.51],[1.16,-.17,pitch],[1.11,-.04,edge],[1.02,0,fold],[.94,.02,"#319518",.18],[.89,.026,petrol]]);
    const mark=(p,c,e)=>poly(g,p.map(([a,b])=>at(a,b,.067)),c,e);
    for(let i=0;i<3;i++){
      const t=i*tau/3;
      const spin=(a,b)=>[a*Math.cos(t)-b*Math.sin(t),a*Math.sin(t)+b*Math.cos(t)];
      const loop=[[.12,.12],[.27,.27],[.32,.51],[.26,.72],[.08,.95],[.33,.82],[.47,.56],[.49,.31],[.38,.08]];
      for(const s of sides){
        const halo=loop.map(([a,b],i)=>spin(s*(a+(i<5?-.045:.057)),b));
        for(let j=0;j<4;j++){
          const shape=[halo[j],halo[j+1],halo[7-j],halo[8-j]];
          poly(g,shape.map(([a,b])=>at(a,b,.05)),"#0fac12",1.45);
        }
        const line=loop.map(([a,b])=>spin(s*a,b));
        for(let j=0;j<4;j++)mark([line[j],line[j+1],line[7-j],line[8-j]],j===3?mint:lime,1.64);
      }
      mark([spin(-.15,.39),spin(.15,.39),spin(.2,.31),spin(-.2,.31)],lime,.93);
    }
    mark([[0,.23],[.19,.11],[.19,-.1],[0,-.22],[-.19,-.1],[-.19,.11]],"#e4ffee",1.86);
  };
  const jacket=k=>{
    const H=BL.heroBody,T=H.trunk(k.traits.slim,k.traits.bodyShape),g=geometry();
    const cut=(y,d)=>{
      const [x,z,a,m,b=a]=T.ring(y);
      const path=[[0,z],[x-a,z],[x,z-a],[x,b-z],[x-b,-z],[0,-z],[b-x,-z],[-x,b-z],[-x,z-a],[a-x,z]];
      return path.map(([r,t])=>T.lift([r,y,t+m],[r/x,0,t/z],d));
    };
    const levels=(lo,hi)=>[lo,...T.heights.filter(h=>h>lo&&h<hi),hi];
    const layer=(ys,ds,colors)=>strip(g,ys.map((y,j)=>cut(y,ds[j])),colors);
    const body=T.heights,ys=levels(T.low,T.top);
    shell(g,body.map(y=>{const [x,z,c,m]=T.ring(y);return [y,x,z,c,0,m];}),cloth);
    const panel=[cloth,reef,slate,petrol,slate,cloth,reef,slate,edge,cloth];
    layer(ys,ys.map(()=>.135),ys.slice(1).map(y=>y<1.1?pitch:panel));
    layer([T.low,T.low+.02,T.low+.19,T.low+.28],[.024,.18,.23,.12],[ink,thread,slate]);
    const on=(x,y,d,s=1)=>T.lift([x,y,T.face(x,y,s)],[0,0,s],d);
    const tape=(y0,y1,curve,width,d,colors,s=1)=>{
      const plies=levels(y0,y1).map(y=>{
        const x=curve(y),w=width/2;
        return [[-w,.095],[-w,d-.04],[w-.09,d],[w,d-.034],[w,.095]].map(([a,b])=>on(x+a,y,b,s));
      });
      strip(g,plies,plies.slice(1).map(()=>colors),false,s<0);
      patch(g,plies[0],ink,0,s<0);
      patch(g,plies.at(-1),ink,0,s>0);
    };
    tape(1.59,7.9,()=>0,.43,.22,[ink,petrol,thread,ink]);
    for(const s of sides){
      tape(.17,7.78,y=>s*(2.62+.17*Math.max(0,y-4)),.14,.21,[ink,fold,edge,pitch]);
      tape(1.76,7.81,y=>s*(.81+.22*(y-1.76)),.35,.24,[ink,edge,thread,pitch],-1);
      tape(1.71,4.48,y=>s*(2.32-.45*(y-1.71)),.26,.24,[pitch,ink,thread,ink]);
      tape(5.07,7.88,y=>s*(1.12+.08*(y-5.1)),.084,.32,[ink,smoke,ice,jade]);
      plate(g,s*1.12,5.09,2.47,.175,.48,.15,alloy,pitch);
      plate(g,s*1.12,4.98,2.614,.13,.095,.018,ice);
      for(let j=0;j<2;j++){
        const x=s*(1+j*1.04);
        plate(g,x,3.28-j*.48,2.31,.18,.32,.13,thread,ink,.06,s*.49);
      }
    }
    for(let i=0;i<14;i++)plate(g,0,2.12+i*.204,2.348,.15,.07,.05,i%2?thread:jade,edge);
    plate(g,0,4.74,2.38,.27,.46,.135,alloy,edge);
    plate(g,0,4.66,2.51,.11,.18,.024,pitch);
    beacon(g,-2.54,5.99,3.18);
    g.fringe=g.belt=g.faces.length;
    layer([.57,.64,.76,1,1.54,1.65,1.74],[.08,.34,.38,.37,.35,.33,.1],[ink,thread,pitch,slate,fold,ink]);
    for(const s of sides){
      for(const x of [1.43,2.68]){
        plate(g,s*x,1.16,2.43,.34,1.26,.23,reef,pitch);
        for(const y of [.82,1.49])plate(g,s*x,y,2.655,.22,.09,.026,thread);
      }
      for(let j=0;j<3;j++)plate(g,s*(1.76+.29*j),1.17,2.516,.092,.124,.044,ink);
    }
    g.flap=g.buckle=g.faces.length;
    plate(g,0,1.19,2.46,2.14,1.33,.28,alloy,edge,.23);
    plate(g,0,1.19,2.735,1.76,.95,.07,ink,thread,.15);
    for(const s of sides){
      plate(g,.49*s,1.19,2.8,.53,.61,.09,thread,slate);
      plate(g,.49*s,1.19,2.89,.36,.13,.02,ice);
    }
    plate(g,0,1.19,2.8,.19,.65,.124,mint,jade,.05,0,.34);
    return H.scaled(g,k.u);
  };
  const sleeves=k=>{
    const H=BL.heroBody,cuff=geometry();
    shell(cuff,[[-2.13,1.24,1.32,.55],[-2.29,1.41,1.51,.54],[-2.46,1.43,1.53,.53],
      [-2.55,1.34,1.43,.5],[-3.59,1.26,1.34,.48],[-3.71,1.31,1.41,.43],
      [-3.87,1.31,1.41,.43],[-4.03,1.13,1.24,.42]],[edge,alloy,slate,pitch,edge,thread,ink]);
    plate(cuff,0,-3.08,1.32,1.38,.83,.17,edge,ink);
    plate(cuff,0,-3.08,1.47,1.15,.61,.068,pitch,thread);
    for(let j=-1;j<=1;j++)plate(cuff,j*.31,-3.1,1.535,.16,.3,.048,j===1?mint:jade,edge,.02,-.23,j===1?.58:0);
    H.scaled(cuff,k.u);
    for(const arm of [k.parts.armL,k.parts.armR]){
      const guard=createNode({geometry:cuff});
      guard.forearm=0;
      addChild(arm,guard);
    }
  };
  const finishLeg=(leg,u)=>{
    const v=leg.verts;
    leg.faces.length=leg.foot;
    let count=0;
    for(const f of leg.faces){
      let h=0,z=0,x=0;
      for(const i of f.i){
        count=Math.max(count,i+1);
        h-=v[3*i+1]/u;z+=v[3*i+2]/u;x+=v[3*i]/u;
      }
      h/=f.i.length;z/=f.i.length;x/=f.i.length;
      const c=h>5.9?pitch:h>5.77?thread:h>5.35?ink:h>5.18?edge:h>5.04?alloy:h>4.5?slate:
        h>3.86?cloth:h>2.65&&z>.76?(h>3.52?slate:h>3.1?fold:h>2.91?jade:thread):
        h>2.62?pitch:h>2.06?reef:Math.abs(x)>1.12?fold:edge;
      f.color=hexToRgb(c);
    }
    v.length=count*3;
    const shoe=rows=>rows.map(r=>r.map(x=>x*u));
    const foot=shoe([[-7,1.41,1.97,.36,0,.32],[-6.83,1.45,1.97,.37,0,.32],[-6.73,1.44,1.95,.38,0,.32],
      [-6.34,1.39,1.91,.4,0,.32],[-5.94,1.2,1.35,.46,0,-.02],[-5.6,.99,1.12,.42,0,-.1]]);
    shell(leg,foot,[ink,thread,pitch,slate,cloth]);
    leg.toes=leg.faces.length;
    shell(leg,shoe([[-7,1.32,.63,.23,0,2.61],[-6.83,1.42,.71,.28,0,2.61],
      [-6.73,1.41,.69,.28,0,2.61],[-6.46,1.35,.64,.25,0,2.61],[-6.38,1.21,.52,.21,0,2.61]]),
      [ink,thread,pitch,slate]);
  };
  const frame=(k,wear)=>{
    const body=BL.bodyFrameV2?BL.bodyFrameV2.build(k):wear(),H=BL.heroBody;
    const upper=geometry(),lower=geometry();
    shell(upper,[[.65,.91,1.04,.42,0,.09],[.32,1.64,1.65,.66,0,.05],[-.72,1.94,2,.82,0,-.11],
      [-1.56,1.91,1.98,.83,0,-.26],[-1.7,1.94,2,.84,0,-.29],[-1.9,1.89,1.96,.81,0,-.31],
      [-2.19,1.78,1.85,.8,0,-.36],[-3.63,1.61,1.73,.7,0,-.55],
      [-4.66,1.43,1.49,.59,0,-.9],[-5.71,.88,1,.37,0,-1.07]],
      [fold,edge,petrol,thread,slate,edge,cloth,slate,pitch]);
    for(let j=-1;j<=1;j++){
      const x=.55*j;
      poly(upper,[[x-.31,-.75,1.903],[x-.12,-.75,1.904],[x+.29,-1.54,1.74]],j?fold:jade);
    }
    shell(lower,[[1.22,.84,.89,.46],[.64,1.22,1.34,.49,0,-.12],[-.56,1.36,1.43,.6],
      [-1.12,1.44,1.47,.61,0,.03],[-2.32,1.3,1.37,.56],[-3.27,1.1,1.15,.46],
      [-4.17,1.09,1.12,.46]],[pitch,slate,edge,cloth,petrol,pitch]);
    body.arm=body.armL=H.scaled(upper,k.u);
    body.forearm=body.forearmL=H.scaled(lower,k.u);
    body.torso=jacket(k);
    if(body.frameV2)for(const leg of [body.leg,body.legL])finishLeg(leg,k.u);
    body.headOpen=lining(k);
    body.headClosed=lining(k);
    return body;
  };
  const signal=k=>{
    const g=geometry();
    const up=(x,y,d)=>[x,d,-y];
    rotor(g,10,up,[[.49,-2.31],[.62,-2.18,thread],[.62,-1.98,alloy],[.53,-1.86,ink],
      [.53,1.95,pitch],[.62,2.04,thread],[.62,2.23,ice],[.49,2.33,edge],[.49,4.18,petrol],
      [.78,4.37,thread],[.85,4.55,slate],[.85,4.71,alloy],[.69,4.83,ink],[.69,5.07,edge],
      [.75,5.19,mint,.53],[.75,6.96,"#97d4db",.57],[.69,7.09,silver,.4],
      [.88,7.16,alloy],[.88,7.4,pitch],[.72,7.57,thread],[.52,7.57,ice],[.46,7.55,mint,.84]]);
    for(let i=0;i<7;i++){
      const t=-1.87+i*.544;
      rotor(g,10,up,[[.53,t],[.569,t+.052,edge],[.569,t+.443,cloth],[.53,t+.518,ink]],false);
    }
    for(let i=0;i<5;i++){
      const a=tau*i/5,b=Math.cos(a),c=Math.sin(a);
      const at=(x,y,d)=>[b*(.75+x)+c*y,d,-c*(.75+x)+b*y];
      rotor(g,4,at,[[.167,4.59],[.197,4.87,slate],[.146,5.22,thread],[.146,6.96,reef],[.213,7.22,slate]]);
    }
    const baton=BL.heroBody.scaled(g,k.u);
    baton.weaponLength=9.88*k.u;
    return {default:baton,rest:{x:0,y:0,z:.91},carry:{x:0,y:0,z:.64}};
  };
  const fit=(k,g)=>{
    const u=k.h;
    addChild(k.parts.head,createNode({geometry:g,scale:{x:u,y:u,z:u}}));
  };
  const DOG={white:"#f2efe9",shade:"#dcd7ce",patch:"#76614d",brindle:"#3d3028",rim:"#2a2421",smudge:"#9a8d82",pink:"#e8a2a5",ink:"#151414",iris:"#7a4520",collar:"#1f4a37",gold:"#c9a24a",speck:"#b9a999",spot:"#8c837c",freckle:"#7d5a5c"};
  const turn=(g,rx,ry,rz,tx,ty,tz)=>{
  const v=g.verts,cx=Math.cos(rx),sx=Math.sin(rx),cy=Math.cos(ry),sy=Math.sin(ry),cz=Math.cos(rz),sz=Math.sin(rz);
  for(let i=0;i<v.length;i+=3){
  let x=v[i],y=v[i+1],z=v[i+2],t;
  t=y*cx-z*sx;z=y*sx+z*cx;y=t;
  t=x*cy+z*sy;z=-x*sy+z*cy;x=t;
  t=x*cz-y*sz;y=x*sz+y*cz;x=t;
  v[i]=x+tx;v[i+1]=y+ty;v[i+2]=z+tz;
  }
  return g;
  };
  const dogPlate=(H,g,pts,half,color,side)=>{
  const foot=pts.map(([x,y])=>[x,y,0]);
  H.slab(g,foot,[0,0,1],half,.88,color,side);
  H.slab(g,foot,[0,0,-1],half,.88,color,side);
  return g;
  };
  const fore=(H,sections,colors,y,z)=>turn(H.loft(geometry(),sections,colors),Math.PI/2,0,0,0,y,z);
  const dogEar=(H,s)=>{
  const m=pts=>pts.map(([x,y])=>[x*s,y]);
  const low=dogPlate(H,geometry(),m([[-.49,0],[.45,.04],[.48,.67],[.3,1.14],[-.1,1.27],[-.4,.98]]),.115,DOG.white,DOG.shade);
  const inner=m([[-.33,.19],[.25,.21],[.32,.67],[.14,1.02],[-.19,.89]]);
  H.slab(low,inner.map(([x,y])=>[x,y,.116]),[0,0,1],.039,.74,DOG.pink,"#c97971");
  for(const[x,y]of[[.06,.44],[-.1,.62],[.19,.65]])
  H.slab(low,H.rect(x*s-.034,x*s+.034,y-.03,y+.03,.154),[0,0,1],.009,.9,DOG.freckle);
  const tip=dogPlate(H,geometry(),m([[-.43,0],[.41,.02],[.34,.38],[.075,.88],[-.065,.9],[-.3,.55]]),.095,DOG.white,DOG.shade);
  turn(tip,1.97,.18*s,.23*s,0,1.06,.06);
  return turn(merge(low,tip),-.14,.3*s,-.62*s,1.18*s,7.78,3.34);
  };
  const BACK=[[0,1.05,1.13,.44],[.53,1.51,1.45,.62],[1.25,1.52,1.51,.59],[2.5,1.3,1.28,.52,0,-.19],
  [3.45,1.55,1.66,.66],[4.35,1.72,1.81,.71,0,.08],[5.21,1.7,1.76,.74],[5.91,1.43,1.45,.56,0,-.19],[6.35,.94,.95,.41,0,-.38]];
  const SPECKS=[[.9,.5],[1.4,1.1],[1.8,.2],[2.2,1.4],[2.5,.8],[2.9,.35],[3.2,1.2],[3.5,.6],[3.9,1.5],[4.1,.25],[1.2,1.7],[3,1.8],[2,.95],[4.5,1],
  [.6,1.3],[1.6,.6],[2.7,1.6],[3.4,.15],[3.7,1],[4.2,1.7],[4.8,.5],[2.3,.1],[1,.9],[3.3,1.55]];
  const ticking=(H,g)=>{
  const at=(t)=>{
  let i=0;
  while(i<BACK.length-2&&BACK[i+1][0]<t)i++;
  const a=BACK[i],b=BACK[i+1],f=(t-a[0])/(b[0]-a[0]),m=(j)=>(a[j]||0)+((b[j]||0)-(a[j]||0))*f;
  return{hx:m(1),hh:m(2),y:4.3-m(5),z:t-3};
  };
  SPECKS.forEach(([t,a],n)=>{
  const w=.06+(n%3)*.025;
  for(const s of[-1,1]){
  const tt=t+(s>0?.35:0);
  const q=at(tt);
  if(a<.6){
  const x=s*a*(q.hx-.6),y=q.y+q.hh;
  H.slab(g,[[x-w,y,q.z-w],[x+w,y,q.z-w],[x+w,y,q.z+w],[x-w,y,q.z+w]],[0,1,0],.012,1,DOG.speck);
  }else{
  const x=s*q.hx,y=q.y+q.hh-.6-(a-.6)*.9;
  H.slab(g,[[x,y-w,q.z-w],[x,y-w,q.z+w],[x,y+w,q.z+w],[x,y+w,q.z-w]],[s,0,0],.012,1,DOG.speck);
  }
  }
  });
  return g;
  };
  const HAT_SPINE=[[0,.1,0,.37],[0,.26,-.02,.33],[.02,.42,-.05,.26],[.07,.55,-.09,.19],[.16,.62,-.13,.13],
  [.26,.6,-.16,.09],[.34,.52,-.18,.065],[.39,.42,-.19,.045]];
  const clankerHat=cached(()=>{
  const M=BL.models,red=hexToRgb("#c8162e"),fold=hexToRgb("#b8122a"),fur="#f5f0e8",cap=geometry(),sides=12,rings=[];
  for(let i=0;i<HAT_SPINE.length;i++){
  const[x,y,z,r]=HAT_SPINE[i],a=HAT_SPINE[Math.max(0,i-1)],b=HAT_SPINE[Math.min(HAT_SPINE.length-1,i+1)];
  const tx=b[0]-a[0],ty=b[1]-a[1],tl=Math.hypot(tx,ty)||1,nx=ty/tl,ny=-tx/tl;
  rings.push(Array.from({length:sides},(_,k)=>{
  const t=k*Math.PI*2/sides;
  return pushVert(cap,x+nx*r*Math.cos(t),y+ny*r*Math.cos(t),z+r*Math.sin(t));
  }));
  }
  for(let i=0;i+1<rings.length;i++)for(let k=0;k<sides;k++){
  const q=(k+1)%sides;
  face(cap,[rings[i][k],rings[i+1][k],rings[i+1][q],rings[i][q]],(k+i)%5===1?fold:red,{emissive:.08});
  }
  const[tx,ty,tz]=HAT_SPINE[HAT_SPINE.length-1];
  return merge(cap,
  lathe({segments:14,color:fur,emissive:.1,profile:[[0,-.03],[.34,-.03],[.436,-.03],[.47,.004],[.47,.103],[.446,.14],[.36,.17],[.3,.16]]}),
  M.moved(lathe({segments:10,color:fur,emissive:.1,profile:Array.from({length:7},(_,k)=>[Math.sin(Math.PI*k/6)*.1,-Math.cos(Math.PI*k/6)*.1])}),tx+.02,ty-.1,tz));
  });
  const dogHat=()=>{
  const hat=merge(clankerHat()),v=hat.verts,sx=1.365/.4,sz=1.185/.4,sy=(sx+sz)/2;
  for(let i=0;i<v.length;i+=3){v[i]*=sx;v[i+1]=7.9+v[i+1]*sy;v[i+2]=3.57+v[i+2]*sz;}
  return hat;
  };
  const skullRings=[
  [6,1.04,1,3.60,.70,.71],[6.47,1.49,1.23,3.60,.78,.79],
  [6.77,1.56,1.29,3.60,.59,1.21],[7.03,1.54,1.29,3.60,.23,1.65],
  [7.35,1.50,1.27,3.60,.12,1.89],[7.62,1.43,1.22,3.60,.16,1.97],
  [7.88,1.29,1.12,3.56,.37,1.88],[8.10,1.10,.99,3.51,.68,1.52],
  [8.22,.98,.91,3.50,1.04,1.05]
  ];
  const coatPoint=(y,a,offset=0)=>{
  let j=0;
  while(j<skullRings.length-2&&skullRings[j+1][0]<y)j++;
  const lo=skullRings[j],hi=skullRings[j+1],t=(y-lo[0])/(hi[0]-lo[0]);
  const rx=lo[1]+t*(hi[1]-lo[1]),rz=lo[2]+t*(hi[2]-lo[2]),cz=lo[3]+t*(hi[3]-lo[3]);
  const x=Math.sin(a),z=Math.cos(a),curve=(Math.abs(x)**3.6+Math.abs(z)**3.6)**(-1/3.6);
  return[x*(rx*curve+offset),y,cz+z*(rz*curve+offset)];
  };
  const dogHead=()=>{
  const g=geometry(),white=hexToRgb(DOG.white),warm=hexToRgb(DOG.patch),dark=hexToRgb("#59483d");
  const rows=skullRings.map(([y,,,,left,right])=>{
  const ring=[];
  for(const[a,b,n]of[[-Math.PI,left,14],[left,right,12],[right,Math.PI,6]]){
  for(let i=0;i<n;i++)ring.push(pushVert(g,...coatPoint(y,a+(b-a)*i/n)));
  }
  return ring;
  });
  for(let j=0;j<rows.length-1;j++)for(let i=0;i<rows[j].length;i++){
  const k=(i+1)%rows[j].length,inPatch=j>0&&i>=14&&i<26;
  const streak=(i===17+(j>>1)||i===22+(j>>1)||i===15+j)&&j>1&&j<7;
  face(g,[rows[j][i],rows[j][k],rows[j+1][k],rows[j+1][i]],inPatch?(streak?dark:warm):white);
  }
  face(g,rows[0].slice().reverse(),white);face(g,rows.at(-1),white);
  const oval=(a,y,width,height,offset,color)=>{
  const ids=[];
  for(let i=0;i<12;i++){
  const t=i*Math.PI/6,dx=width*Math.cos(t),dy=height*Math.sin(t);
  ids.push(pushVert(g,...coatPoint(y+dy+.13*Math.sign(a)*dx,a+dx,offset)));
  }
  const center=pushVert(g,...coatPoint(y,a,offset+.009)),ink=hexToRgb(color);
  for(let i=0;i<ids.length;i++)face(g,[center,ids[i],ids[(i+1)%ids.length]],ink);
  };
  for(const side of[-1,1]){
  const a=.45*side;
  oval(a,7.345,.212,.184,.024,side<0?DOG.rim:DOG.brindle);
  oval(a,7.34,.18,.156,.05,DOG.ink);
  oval(a,7.334,.119,.133,.072,"#b36c39");
  oval(a,7.35,.088,.111,.092,"#271c1b");
  oval(a-.041,7.409,.033,.044,.115,"#fffaf1");
  oval(a+.052,7.306,.014,.019,.11,"#e4b481");
  }
  return g;
  };
  const dogBody=(H)=>{
  const{white,ink,collar,gold}=DOG;
  const g=fore(H,BACK,white,4.3,-3);
  ticking(H,g);
  H.loft(g,[[3.14,.76,.78,.31,0,2.395],[3.76,1.22,1.04,.43,0,2.53],
  [4.47,1.22,1.10,.44,0,2.56],[5.16,1.074,1.015,.412,0,2.733],
  [5.87,1.04,.99,.41,0,3],[6.6,1,.95,.4,0,3.3]],white);
  const CW=1.18,CD=1.081;
  const band=H.loft(geometry(),[[-.15,CW-.04,CD-.04,.41],[-.1,CW,CD,.45],[.1,CW,CD,.45],[.15,CW-.04,CD-.04,.41]],collar,[false,false]);
  H.slab(band,[[.17,-.13,-CD],[-.17,-.13,-CD],[-.17,.13,-CD],[.17,.13,-CD]],[0,0,-1],.06,.7,gold);
  for(const y of[-.109,.109])H.loft(band,[[y-.013,CW+.008,CD+.008,.45],[y+.013,CW+.008,CD+.008,.45]],"#477760",[false,false]);
  for(const s of[-1,1])for(const z of[-.41,0,.41])
  H.slab(band,[[-.045,-.046],[.045,-.046],[.045,.046],[-.045,.046]].map(([a,b])=>[s*CW,b,z+a]),[s,0,0],.026,.76,gold);
  const neckband=turn(band,.55,0,0,0,5.714,2.98);
  const muzzle=fore(H,[[0,.88,.59,.29],[.47,.911,.57,.283,0,.04],[.94,.80,.53,.234,0,.074],
  [1.31,.704,.476,.221,0,.119],[1.53,.568,.398,.194,0,.134],[1.625,.436,.341,.168,0,.11]],white,6.52,4.29);
  for(const side of[-1,1]){
  for(const[y,z,x]of[[6.32,5.3,.783],[6.46,5.42,.752],[6.3,5.54,.72],[6.47,5.2,.81]])
  H.slab(muzzle,[[x+.007,y-.025,z-.025],[x-.007,y-.025,z+.025],[x-.007,y+.025,z+.025],[x+.007,y+.025,z-.025]].map(([a,b,c])=>[side*a,b,c]),[side,0,.24],.012,.82,DOG.smudge);
  }
  const nose=fore(H,[[0,.291,.173,.1],[.174,.345,.197,.105],[.314,.329,.182,.111],[.39,.252,.142,.093]],["#382f2e","#201e1e",ink],6.568,5.736);
  H.slab(nose,H.rect(-.097,.094,6.635,6.673,6.126,.019),[0,0,1],.006,1,"#544949");
  for(const side of[-1,1])H.slab(nose,H.rect(side*.131-.064,side*.131+.064,6.51,6.591,6.126,.031,side*.29),[0,0,1],.008,.83,"#080708");
  const jaw=fore(H,[[0,.72,.29,.12],[.75,.627,.245,.13],[1.19,.456,.173,.11],[1.39,.319,.113,.074]],DOG.shade,5.866,4.367);
  const lip=geometry();
  const smile=[[0,6.39,5.923],[0,6.11,5.923],[.158,6.062,5.923],[.298,6.059,5.91],
  [.457,6.058,5.82],[.629,6.057,5.6],[.734,6.07,5.23],[.823,6.126,4.99],[.915,6.2,4.805]];
  for(const s of[-1,1]){
  let prev;
  for(const[i,[x,y,z]]of smile.entries()){
  const pair=[-1,1].map(d=>pushVert(lip,s*x+(i<2?d*.019:i>3?s*d*.029:0),y+(i<2?0:d*.028),z));
  if(i&&!(s<0&&i===1)){
  const q=[...prev,pair[1],pair[0]];
  face(lip,q,hexToRgb("#36282a"));face(lip,q.slice().reverse(),hexToRgb("#36282a"));
  }
  prev=pair;
  }
  }
  const tag=fore(H,[[0,.177,.21,.085],[.046,.204,.237,.094],[.091,.178,.206,.079]],["#77502b",gold],4.855,3.905);
  H.slab(tag,H.rect(-.048,.048,5.012,5.14,3.791,.023),[0,0,1],.2,.94,"#f6cc72");
  H.slab(tag,H.rect(-.092,.092,4.765,4.944,3.996,.067),[0,0,1],.009,.84,"#f6c660");
  return merge(g,dogHead(),neckband,tag,muzzle,nose,jaw,lip,dogEar(H,-1),dogEar(H,1),dogHat());
  };
  const dogLeg=(H,rear)=>{
  const g=H.loft(geometry(),rear
  ?[[-3.8,.502,.765,.259,0,.25],[-3.58,.544,.788,.234,0,.25],[-3.33,.426,.469,.172],
  [-2.18,.363,.411,.153,0,-.161],[-1.95,.414,.47,.16,0,-.19],[-1.28,.49,.605,.19,0,.051],[-.658,.66,.786,.235,0,.147],[.35,.727,.85,.265]]
  :[[-3.8,.54,.79,.256,0,.246],[-3.58,.572,.82,.268,0,.238],[-3.31,.46,.531,.172,0,.048],
  [-2.55,.411,.459,.145],[-1.74,.438,.49,.163],[-.86,.55,.607,.226],[.56,.716,.748,.264]],[DOG.shade,DOG.white]);
  for(const x of[-.167,.167])H.slab(g,H.rect(x-.021,x+.021,-3.791,-3.58,rear?1.041:1.059,.017),[0,0,1],.009,.8,"#9e938c");
  if(!rear)for(const[x,y,f]of[[-.1,-2.6,.467],[.14,-2.2,.472],[-.05,-1.6,.509],[.12,-3,.53],[.02,-1.1,.575]])
  H.slab(g,H.rect(x-.04,x+.04,y-.04,y+.04,f),[0,0,1],.013,.85,DOG.spot);
  return g;
  };
  const dog=(k)=>{
  const H=BL.heroBody,u=k.u*1.61,h=k.h;
  const node=createNode({position:{x:1.45*h,y:-k.legH,z:-.2*h},geometry:H.scaled(dogBody(H),u)});
  const front=H.scaled(dogLeg(H,false),u),back=H.scaled(dogLeg(H,true),u);
  node.legs=[[-.8,2.2,front],[.8,2.2,front],[-.85,-2,back],[.85,-2,back]].map(([x,z,leg])=>{
  const n=createNode({position:{x:x*u,y:3.8*u,z:z*u},geometry:leg});
  addChild(node,n);
  return n;
  });
  const tail=H.loft(geometry(),[[0,.32,.32,.12],[1.3,.26,.26,.1,0,.12],[2.9,.17,.17,.06,0,.42],[4.1,.07,.07,.03,0,.8]],DOG.white);
  node.tail=createNode({position:{x:0,y:4.9*u,z:-3*u},geometry:H.scaled(turn(tail,-(Math.PI/2+1.1),0,0,0,0,0),u)});
  addChild(node,node.tail);
  node.packAt={y:6*u,z:-.6*u,scale:.45};
  return node;
  };
  BL.characters.add({
    handle: "MrHodlX",
    joined:1788800920,
    lastCommit:1788200000,
    look: { frame: 2, build: "normal", height: 1.3, skin: "#1b232c", hairless: true, noBrow: true, face: "none", gasMask: true },
    dress: {
      club(k){return signal(k);},
      headgear(k){fit(k,respirator());},
      hatNodes(k){fit(k,crown());},
      torso(k,v){v.fill(0,8,0,7,0,5,k.color(cloth));},
      gear(k){sleeves(k);},
      extras(k){addChild(k.parts.torso,createNode({geometry:hoodSeat(k)}));k.parts.dog=dog(k);addChild(k.root,k.parts.dog);},
      model(k,wear){return frame(k,wear);}
    }
  });
})();
