const randomAudit=
(() => {
 let seed=9037281;const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 let stats={cases:0,records:0,selectedMasks:0,partitionResources:0,singleSlotResources:0,subsetChecks:0,inducedMixChecks:0,weightedBoundChecks:0};
 const subsets=n=>Array.from({length:(1<<n)-1},(_,j)=>j+1);
 const pos=(h,I)=>Array.from({length:h},(_,j)=>j).filter(j=>I>>j&1);
 const key=(r,J)=>J.map(j=>r[j]).join(',');
 const partitions=J=>{if(!J.length)return [[]];let [a,...tail]=J;let out=[];for(let p of partitions(tail)){out.push([[a],...p]);for(let k=0;k<p.length;k++){let q=p.map(g=>g.slice());q[k]=[a,...q[k]];out.push(q)}}return out};
 const check=(b,msg)=>{if(!b)throw Error(msg)};
 for(let it=0;it<1100;it++){
   let h=2+Math.floor(rand()*3), n=2, all=(1<<h)-1;
   let m=Array.from({length:h*n},()=>Math.exp(-12*rand()));let norm=m.reduce((a,b)=>a+b,0);m=m.map(v=>v/norm);
   let s=.03+.13*rand(),d=.3+rand(),q=.5+rand()*2,K=.3+.7*rand(),Z=.1+5*rand();Z=Math.max(1,Z);
   let w=m.map(v=>K*v**s+(1-K*v**s)*rand());
   let g=Array.from({length:h*n},()=>Array(h*n).fill(false));
   for(let a=0;a<h*n;a++)for(let b=0;b<a;b++)g[a][b]=g[b][a]=rand()<.82;
   let want=Array.from({length:h},()=>Array(h).fill(true));
   for(let i=0;i<h;i++)for(let j=0;j<i;j++)want[i][j]=want[j][i]=rand()<.92;
   let legal=r=>r.every((a,i)=>r.slice(0,i).every((b,j)=>g[a][b]===want[i][j]));
   let rows=Array.from({length:1<<h},(_,mask)=>Array.from({length:h},(_,j)=>j*n+(mask>>j&1))).filter(legal);
   if(!rows.length)continue;
   let P=rows.map(()=>rand()+.001); let total=P.reduce((a,b)=>a+b,0);P=P.map(v=>.9*v/total);
   const proj=(I,z,p,marks)=> rows.reduce((v,r,k)=>v+(key(r,I)===z?p[k]/(marks?marks[k]:1):0),0);
   let B=1;for(let mask=1;mask<all;mask++){let I=pos(h,mask);for(let r of rows)B=Math.max(B,proj(I,key(r,I),P)/I.reduce((v,j)=>v*m[r[j]]**(1-d*s),1))}
   let cover=new Map();
   for(let mask=1;mask<all;mask++){let I=pos(h,mask);for(let r of rows)if(rand()<.018)cover.set(mask+'|'+key(r,I),{mask,I,z:key(r,I)});}
   for(let r of rows)if(![...cover.values()].some(C=>key(r,C.I)===C.z))cover.set(all+'|'+key(r,pos(h,all)),{mask:all,I:pos(h,all),z:key(r,pos(h,all))});
   let cut=[...cover.values()];
   let P0=P.map((v,k)=>cut.some(C=>C.mask!==all&&key(rows[k],C.I)===C.z)?0:v);
   for(let mode=-1;mode<h;mode++){
     let marks=rows.map(r=>mode<0?Math.max(...r.map(x=>w[x]**q)):w[r[mode]]**q);
     let T=P0.map((v,k)=>Math.min(1,Z*v/marks[k]));
     let conflicts=[];
     let D=d+q, c0=mode<0?(B*K**(-q))**h:B**2*K**(-q);
     let bill=C=>c0*C.z.split(',').reduce((x,j)=>x*m[+j]**(1-D*s),1);
     let fullbill=cut.reduce((v,C)=>v+bill(C),0);
     let expectDebt=0;
     for(let C of cut){
       let parts=mode<0?partitions(C.I).filter(J=>J.length>=2):C.I.includes(mode)&&C.I.length>=2?[[[mode],C.I.filter(j=>j!==mode)]]:[];
       for(let parts0 of parts){
         let allowed=parts0.map(J=>{let zz=J.map(j=>C.z.split(',')[C.I.indexOf(j)]).join(',');return rows.map((r,k)=>key(r,J)===zz&&P0[k]>0?k:-1).filter(k=>k>=0)});
         let e=0;
         function build(seq){if(seq.length===allowed.length){let remove=mode<0?seq.reduce((a,b)=>marks[a]<=marks[b]?a:b):seq[1];let cost=marks[remove];let prob=seq.reduce((v,k)=>v*T[k],1);e+=prob*cost;conflicts.push({seq:seq.slice(),remove});return}
           for(let k of allowed[seq.length])if(!seq.includes(k))build([...seq,k])}
         build([]);
         expectDebt+=e;
         check(e<=Z**parts0.length*bill(C)+1e-8,'per-resource charge');
         stats.weightedBoundChecks++;
         mode<0?stats.partitionResources++:stats.singleSlotResources++;
       }
     }
     let coeff=mode<0?h**h*Z**h:Z**2;
     check(expectDebt<=coeff*fullbill+1e-7,'total debt');
     let nrec=rows.length;
     let samples=nrec<=8?1<<nrec:100;
     for(let k=0;k<samples;k++){
       let sel=rows.map((r,i)=>P0[i]>0&&(nrec<=8?!!(k>>i&1):rand()<T[i]));
       for(let C of conflicts)if(C.seq.every(i=>sel[i]))sel[C.remove]=false;
       let ids=sel.map((b,i)=>b?i:-1).filter(i=>i>=0);
       if(mode<0){
         let mix=(seq)=>{if(seq.length===h){if(new Set(seq).size>=2){stats.inducedMixChecks++;check(!legal(seq.map((i,j)=>rows[i][j])),'full mixed record survived')}return}for(let i of ids)mix([...seq,i])};
         mix([]);
         for(let j=0;j<h;j++)check(new Set(ids.map(i=>rows[i][j])).size===ids.length,'duplicate shore');
       }else{
         for(let r of ids)for(let t of ids)if(r!==t){let z=rows[t].slice();z[mode]=rows[r][mode];stats.inducedMixChecks++;check(!legal(z),'single slot replay survived')}
       }
       stats.subsetChecks++;
     }
   }
   stats.cases++;stats.records+=rows.length;stats.selectedMasks+=cut.length;
 }
 return stats;
})();
const fixtures=(() => {
 let checks=0;
 const arc=(r,t,j,k)=>{
   if(r===t)return true;
   if(j===k)return false;
   if(r>t)return arc(t,r,k,j);
   let forward=(r===0&&t===2);
   return k!==((j+(forward?1:2))%3)
 };
 const legal=rr=>arc(rr[0],rr[1],0,1)&&arc(rr[0],rr[2],0,2)&&arc(rr[1],rr[2],1,2);
 for(let r=0;r<3;r++)for(let t=0;t<3;t++)if(r!==t)for(let mask=1;mask<7;mask++){
    if(legal(Array.from({length:3},(_,j)=>(mask>>j&1)?r:t)))throw Error("pair mixed triangle");checks++;
 }
 if(!legal([0,1,2]))throw Error("no genuine triple mix");
 checks++;
 const single=(rr)=>rr[0]===rr[1];
 for(let r=0;r<9;r++)for(let t=0;t<9;t++)if(r!==t){
   if(single([r,t,t])||!single([t,t,r]))throw Error("private fixture");checks+=2;
 }
 return {fixture_checks:checks}
})()
;
if (typeof console !== 'undefined') console.log(JSON.stringify({randomAudit,fixtures}));
({randomAudit,fixtures})