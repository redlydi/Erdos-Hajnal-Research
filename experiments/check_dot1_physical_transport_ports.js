
const assert=(x)=>{if(!x)throw Error('assert');};
function model(s,left,right,one){
 const L=Array.from({length:s},(_,i)=>'L'+i),R=Array.from({length:s},(_,i)=>'R'+i),V=new Map();
 function add(x){if(!V.has(x))V.set(x,new Set());}
 function join(x,y){add(x);add(y);V.get(x).add(y);V.get(y).add(x);}
 const lob=L.map(()=>[]),rob=R.map(()=>[]),cyc=[];
 for(let i=0;i<s;i++)for(let j=0;j<s;j++){
  const A='A'+i+'_'+j,B=one?A:'B'+i+'_'+j;
  if(one){lob[i].push(A);rob[j].push(A);join(L[i],A);join(R[j],A);}
  else{lob[i].push(A);rob[j].push(B);join(L[i],A);join(R[j],B);join(A,B);}
  if(j===i||j===(i+s-1)%s){cyc.push(A);if(!one)cyc.push(B);}
 }
 for(let side=0;side<2;side++){
  const groups=side?rob:lob,bit=side?right:left;
  if(bit)for(const list of groups)for(let i=0;i<list.length;i++)for(let j=i+1;j<list.length;j++)join(list[i],list[j]);
  else cyc.push(...(side?R:L));
 }
 const S=new Set(cyc);
 assert(cyc.length===S.size);
 assert(cyc.every(x=>[...V.get(x)].filter(y=>S.has(y)).length===2));
 let reach=new Set([cyc[0]]),Q=[cyc[0]];
 for(let i=0;i<Q.length;i++)for(const y of V.get(Q[i]))if(S.has(y)&&!reach.has(y)){reach.add(y);Q.push(y);}
 assert(reach.size===S.size);
 return S.size;
}
let cycles=0;
for(let h=1;h<=4;h++)for(let i=0;i<2;i++)for(let j=0;j<2;j++){
 const m1=4-i-j,m2=6-i-j;
 assert(model(12*h/m1,i,j,true)===12*h);
 assert(model(60*h/m2,i,j,false)===60*h);cycles+=2;
}
let maximal=0;
const edges=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)if((i>>1)!==(j>>1))edges.push([i,j]);
for(let Z=0;Z<(1<<edges.length);Z++){
 const E=edges.filter((_,i)=>Z>>i&1);
 const stable=S=>E.every(([x,y])=>!(S>>x&1)||!(S>>y&1));
 let a=0;
 for(let S=0;S<64;S++)if(stable(S))a=Math.max(a,S.toString(2).replaceAll('0','').length);
 let U=63,bits=new Set();
 for(const [x,y] of E){
  const key=(x>>1)+':'+(y>>1);
  if((U>>x&1)&&(U>>y&1)&&!bits.has(key)){bits.add(key);U&=~(1<<x|1<<y);}
 }
 assert(U.toString(2).replaceAll('0','').length<=3*a);maximal++;
}
const out={cycleTemplates:cycles,maximalMatchings:maximal};

console.log(JSON.stringify(out));
