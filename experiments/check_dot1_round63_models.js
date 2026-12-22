// R63 finite support checks, not asymptotic proof.
function latin(k,m){
 let prefix=0,both=0,a=0,b=0;
 for(let i=0;i<k;i++)for(let j=0;j<k;j++){
  const c=(i+j)%k;
  for(let code=0;code<(2*m)**k;code++){
   let v=code;const e=[],rail=[];
   for(let h=0;h<k;h++){const w=v%(2*m);v=Math.floor(v/(2*m));e.push(Math.floor(w/m));rail.push(w%m)}
   for(let q=0;q<m;q++)if(rail[i]===q){
    prefix++;let wa=false,wb=false;
    for(let i1=0;i1<k;i1++){let j1=(c-i1+k)%k;if(i1===i&&j1!==j)wa=true;if(j1===j&&i1!==i)wb=true;}
    const sa=e[i]===0||wa,sb=e[(c-j+k)%k]===1||wb;
    if(sa)a++;if(sb)b++;if(sa&&sb)both++;
   }
  }
 }
 if(both!==0||a!==prefix/2||b!==prefix/2)throw Error('Latin support failure');
 return {k,m,prefix,a,b,both};
}
function grid(K,n){let count=0,total=0;
 for(let i=0;i<K;i++)for(let t=0;t<K;t++)for(let j=0;j<n;j++)for(let k=0;k<n;k++)for(let z=0;z<n;z++)for(let y=0;y<n;y++){total++;if(j===z&&k===y)count++;}
 if(count*n*n!==total)throw Error('Grid count failure');
 return {K,n,count,total};
}
console.log([latin(2,2),latin(2,3),latin(3,2),latin(3,3),grid(2,3),grid(3,4)]);
