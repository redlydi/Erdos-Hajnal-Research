// Finite sanity only: proofs are in notes/dot2-round28-*.md.
let counter=0, ordered=0, noCorner=0, forestErr=0, orderErr=0;
for(let mask=0;mask<512;mask++){
 const ed=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(mask&(1<<(3*i+j)))ed.push([i,j]);const set=new Set(ed.map(([i,j])=>i*3+j));let c=false,o=false;
 for(const [i,j] of ed)for(let k=0;k<3;k++)for(let l=0;l<3;l++)if(k!==i&&l!==j&&set.has(i*3+l)&&set.has(k*3+j)){c=true;if(k>i&&l>j)o=true;}
 if(!c){noCorner++;const deg=Array(6).fill(0);for(const [i,j]of ed){deg[i]++;deg[j+3]++}if(ed.some(([i,j])=>deg[i]>1&&deg[j+3]>1)||ed.length>deg.filter(x=>x>0).length)forestErr++}
 if(!o){ordered++;if(ed.some(([i,j])=>ed.some(([k,l])=>k===i&&l>j)&&ed.some(([k,l])=>l===j&&k>i)))orderErr++}
 counter++;
}
let cases=0,checks=0,err=0;
for(let r=1;r<=5;r++)for(let a=0;a<(1<<r);a++)for(let b=0;b<(1<<r);b++)for(let c=0;c<(1<<r);c++){
 let fresh=Array(r).fill(1);const words=[a,b,c];for(let w of words){let edge=Array(r).fill(0);
 for(let j=0;j<r;j++)if(!(w>>j&1)){edge[j]=fresh[j]++;}
 for(let j=0;j<r;j++){checks++;if((edge[j]===0)!==Boolean(w>>j&1))err++;}
 }cases++;
}
console.log({counter,ordered,noCorner,forestErr,orderErr,profileCases:cases,signChecks:checks,err})
if(forestErr||orderErr||err)throw Error("sign or support check failed");
// Executed in JS: 512 supports, 103 corner-free, 230 ordered-corner-free;
// 37,448 three-word families, 545,688 sign comparisons, zero failures.
