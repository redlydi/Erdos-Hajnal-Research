let seed=441561;const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
const sum=a=>a.reduce((x,y)=>x+y,0);function run(trials=2500){let tested=0,witnesses=0,inequalities=0,nonempty=0;const eps=1e-8;
for(let it=0;it<trials;it++){
 const n=3+Math.floor(rnd()*5),adj=Array.from({length:n},()=>Array(n).fill(0));
 for(let x=0;x<n;x++)for(let y=0;y<x;y++)adj[x][y]=adj[y][x]=rnd()<.5?1:0;
 const vs=mask=>Array.from({length:n},(_,i)=>i).filter(i=>(mask>>i)&1);
 const good=Array.from({length:1<<n},(_,mask)=>mask).filter(mask=>{let a=vs(mask);return a.every((x,j)=>a.slice(0,j).every(y=>!adj[x][y]))});
 const raw=Array.from({length:n},()=>.01+rnd()),scale=Math.max(...good.map(mask=>sum(vs(mask).map(x=>raw[x])))),w=raw.map(x=>x/scale);
 const sources=good.filter(mask=>mask>0&&mask!==(1<<n)-1);if(!sources.length)continue;
 const sm=sources[Math.floor(rnd()*sources.length)],S=vs(sm);let cm=0;for(let x=0;x<n;x++)if(!S.includes(x)&&rnd()<.8)cm|=1<<x;if(!cm)continue;
 const C=vs(cm),rawrho=C.map(()=>.01+rnd()),z=sum(rawrho),rho=rawrho.map(x=>x/z),ep=.01+.98*rnd(),ell=Math.log1p(ep),c=-Math.log1p(-ep);
 const tickets=S.flatMap(a=>C.filter(b=>!adj[a][b]&&rnd()<.5).map(b=>[a,b]));
 if(tickets.length)nonempty++;
 const G=Array(n).fill(0),E=Array(n).fill(0);
 for(const [a,b] of tickets)G[b]+=w[b]*w[a];
 for(const x of C){E[x]=Math.min(1,sum(S.filter(a=>adj[a][x]).map(a=>Math.min(1,w[a]/w[x])*Math.min(1,sum(tickets.filter(([aa,b])=>aa===a&&b!==x&&!adj[b][x]).map(([a,b])=>w[b]))))));}
 const folded=w.map((a,x)=>a+ep*(G[x]-a*E[x])),sets=good.filter(m=>(m&cm)===m);
 const rs=w.map((a,x)=>C.includes(x)?Math.max(...sets.filter(m=>(m>>x)&1).map(m=>sum(vs(m).map(y=>w[y])))):1);
 const de=rs.map(r=>Math.min((1+ep)*r,ep+(1-ep)*r));
 for(const m of sets){let I=vs(m),old=sum(I.map(x=>w[x]));if(sum(I.map(x=>folded[x]))>ep+(1-ep)*old+eps||sum(I.map(x=>folded[x]/de[x]))>1+eps)throw Error('fold/rebate feasibility');witnesses++;}
 let gain=sum(C.map((x,j)=>rho[j]*Math.log(folded[x]/(w[x]*de[x])))),gross=ell*sum(tickets.map(([a,b])=>w[a]*rho[C.indexOf(b)])),bill=c*sum(C.map((x,j)=>rho[j]*E[x])),reb=sum(C.map((x,j)=>rho[j]*Math.log(1/de[x])));
 if(gain+eps<gross-bill+reb)throw Error('log income inequality');inequalities++;tested++;
}
return {trials,tested,witnesses,inequalities,nonempty};
}
if(typeof module!=='undefined'){module.exports=run;if(require.main===module)console.log(JSON.stringify(run()));}else return run();
