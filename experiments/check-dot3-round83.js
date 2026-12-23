const randomAudit=
(() => {
 let seed=9037281;const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 let stats={cases:0,records:0,selectedMasks:0,partitionResources:0,singleSlotResources:0,subsetChecks:0,inducedMixChecks:0,weightedBoundChecks:0,ensembleCases:0,ensembleMarginals:0,entropyChecks:0};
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
     let samples=nrec<=8?1<<nrec:0;let Q=rows.map(()=>0),sumS=0,sumSlog=0,sumSH=0,probSum=0;
     for(let k=0;k<samples;k++){
       let sel=rows.map((r,i)=>!!(k>>i&1));
       let prob=sel.reduce((p,b,i)=>p*(b?T[i]:1-T[i]),1);probSum+=prob;if(prob===0)continue;for(let C of conflicts)if(C.seq.every(i=>sel[i]))sel[C.remove]=false;
       let ids=sel.map((b,i)=>b?i:-1).filter(i=>i>=0);
       if(mode<0){
         let mix=(seq)=>{if(seq.length===h){if(new Set(seq).size>=2){stats.inducedMixChecks++;check(!legal(seq.map((i,j)=>rows[i][j])),'full mixed record survived')}return}for(let i of ids)mix([...seq,i])};
         mix([]);
         for(let j=0;j<h;j++)check(new Set(ids.map(i=>rows[i][j])).size===ids.length,'duplicate shore');
       }else{
         for(let r of ids)for(let t of ids)if(r!==t){let z=rows[t].slice();z[mode]=rows[r][mode];stats.inducedMixChecks++;check(!legal(z),'single slot replay survived')}
       }
       let S=ids.reduce((v,i)=>v+marks[i],0);sumS+=prob*S;if(S>0){sumSlog+=prob*S*Math.log(S);let H=0;for(let i of ids){Q[i]+=prob*marks[i]/Z;let r=marks[i]/S;H-=r*Math.log(r)}sumSH+=prob*S*H}stats.subsetChecks++;
     }
     if(samples){
       check(Math.abs(probSum-1)<1e-8,'sampling law');
       let mass=Q.reduce((a,b)=>a+b,0);check(Math.abs(Z*mass-sumS)<1e-8,'q mass');
       let target=P0.reduce((v,b,i)=>v+Math.min(marks[i],Z*b),0)-expectDebt;
       check(sumS+1e-8>=target,'ensemble loss');
       for(let i=0;i<rows.length;i++){check(Q[i]<=P0[i]+1e-9,'submeasure');stats.ensembleMarginals++}
       if(sumS>1e-14){
          let avgLog=sumSlog/sumS,avgH=sumSH/sumS,avgMark=Q.reduce((v,b,i)=>v+b*Math.log(marks[i]),0)/mass;
          check(avgLog+1e-8>=Math.log(sumS),'tilted Jensen');
          check(Math.abs(avgH-avgLog+avgMark)<1e-7,'entropy ledger');stats.entropyChecks++;
       }stats.ensembleCases++;
     }
   }
   stats.cases++;stats.records+=rows.length;stats.selectedMasks+=cut.length;
 }
 return stats;
})();

const fixedGraphAudit=(()=>{
const nb=[2617470,16634217,7621105,8742387,14076045,12348623,8004655,8053820,1366030,10255360,11109096,15037236,8121091,5380841,11803583,11408787,9444363,8958161,1624895,16160482,9270262,580839,538838,1822266];const n=nb.length,full=(1<<n)-1;
const pc=x=>{let k=0;while(x){x&=x-1;k++}return k};
const assert=(x,msg)=>{if(!x)throw Error(msg)};
for(let i=0;i<n;i++){assert(!(nb[i]>>i&1),'loop');for(let j=0;j<n;j++)assert((nb[i]>>j&1)===(nb[j]>>i&1),'symmetry')}
let seeds4=0,seeds2=0,modules=0,deletions=0,max4=0,max2=0;
function grow(cur,rule){let steps=0;while(cur!==full){let add=0,k=pc(cur);for(let x=0;x<n;x++)if(!(cur>>x&1)){let v=pc(cur&nb[x]);if(rule(v,k))add|=1<<x}if(!add)return -1;cur|=add;steps++}return steps}
for(let a=0;a<n;a++)for(let b=0;b<a;b++){
 let seed=(1<<a)|(1<<b);for(let sign=0;sign<2;sign++){let steps=grow(seed,(v,k)=>(sign?v:k-v)>=2);assert(steps>=0,'pure 2 closure');max2=Math.max(max2,steps);seeds2++}
 assert(grow(seed,(v,k)=>v>0&&v<k)>=0,'module closure');modules++;
 for(let c=0;c<b;c++)for(let d=0;d<c;d++){let steps=grow(seed|(1<<c)|(1<<d),(v,k)=>v>=2&&k-v>=2);assert(steps>=0,'mixed 4 closure');max4=Math.max(max4,steps);seeds4++}
}
function connectivity(deleted){let rem=full^deleted;for(let sign=0;sign<2;sign++){let S=rem&-rem;while(true){let T=S;for(let x=0;x<n;x++)if(S>>x&1)T|=rem&(sign?nb[x]:(full^nb[x]^(1<<x)));if(T===S)break;S=T}assert(S===rem,'small deletion connectivity');deletions++}}
connectivity(0);for(let a=0;a<n;a++){connectivity(1<<a);for(let b=0;b<a;b++){connectivity((1<<a)|(1<<b));for(let c=0;c<b;c++)connectivity((1<<a)|(1<<b)|(1<<c))}}
return {n,seeds4,seeds2,modules,deletions,max4,max2};
})();
if(typeof console!=='undefined')console.log(JSON.stringify({randomAudit,fixedGraphAudit}));
({randomAudit,fixedGraphAudit});