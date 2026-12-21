/* Finite sanity checks only. Run: node experiments/check-dot3-round52.js */
function main(){
let seed=51431;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}function assert(b,t){if(!b)throw Error(t)}
let lps=0;for(let t=0;t<2000;t++){let n=1+rnd(5), cap=Array.from({length:n},()=>rnd(5)), val=Array.from({length:n},()=>rnd(13));let brute=0;
 function rec(i,rem,v){if(i===n){brute=Math.max(brute,v);return}for(let k=0;k<=Math.min(rem,cap[i]);k++)rec(i+1,rem-k,v+k*val[i])}rec(0,4,0);
 let dual=Math.min(...[0,...val].map(z=>4*z+cap.reduce((r,c,i)=>r+c*Math.max(0,val[i]-z),0)));assert(brute===dual,"Bellman LP dual");lps++}
let prunes=0;for(let t=0;t<1000;t++){const w=Array.from({length:3},()=>{let x=[1+rnd(15),1+rnd(15),1+rnd(15)];let y=x.reduce((a,b)=>a+b);return x.map(z=>z/(3*y))});let theta=0.82,gamma=0.15,M=Math.max(...w.flat()), c=w.map(q=>q.map(x=>Math.pow(x,1-gamma)/3));let R=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(let k=0;k<3;k++)if(rnd(7)<3)R.push([[i,j,k],c[0][i]*c[1][j]*c[2][k]]);
 const old=R.reduce((a,z)=>a+z[1],0);let run=true;while(run){run=false;outer: for(let i=0;i<3;i++)for(const [r] of R){const p=r.slice(0,i).join(','), ids=[...new Set(R.filter(q=>q[0].slice(0,i).join(',')===p).map(q=>q[0][i]))];const good=ids.some(j=>{const a=w[i][j];return ids.filter(k=>w[i][k]<=a).reduce((n,k)=>n+w[i][k],0)+1e-14>=a**theta});if(!good){R=R.filter(q=>q[0].slice(0,i).join(',')!==p);run=true;break outer}}}
 assert(old-R.reduce((a,z)=>a+z[1],0)<=3*theta/(theta-gamma)*M**(theta-gamma)+1e-12,"a^theta budget");prunes++}
const N=[1,3,4,9,10,12], B=[1,2,5,6,7,8,11];assert(JSON.stringify(B.filter(y=>N.includes(y)))==="[1]","Paley genuine singleton");
let mixed=0, maxActual=0;
for(let i=0;i<300;i++){
 const m=1e-4,g=.1,t=.5,L=1,c=m**(1-g);
 let orig=0,lost=0,keep=0;
 const G=Array.from({length:500},(_,j)=>(i*31+j*19)%241+1);
 for(const n of G){const mass=c*Math.min(1,c*n);orig+=mass;if(n*m<m**t-1e-15)lost+=mass;else keep+=mass}
 if(lost>0&&keep>0)mixed++;
 assert(lost<=orig && lost<=2*L*t/(t-g)*m**(t-g)+1e-12 && Math.abs(keep+lost-orig)<=1e-12,"mixed prefix pruning");maxActual=Math.max(maxActual,lost)
}
return {bellman_integer_duals:lps,physical_prefix_prune_tests:prunes,paley_fixed_bank:B.length,paley_retained:1,mixed_nontrivial_prefix_prunes:mixed,max_loss_seen:maxActual};
}
if(typeof module!=='undefined')module.exports=main;
if(typeof require!=='undefined'&&require.main===module)console.log(JSON.stringify(main(),null,2));
