function ok(x,msg){if(!x)throw Error(msg);}
const vec=n=>Array.from({length:n},(_,i)=>i);
function comb(a,k){if(k===0)return [[]];return a.flatMap((x,i)=>comb(a.slice(i+1),k-1).map(y=>[x,...y]));}
function ord(a,k){if(k===0)return [[]];return a.flatMap((x,i)=>ord(a.filter(y=>y!==x),k-1).map(z=>[x,...z]));}
const V=vec(12), role=i=>Math.floor(i/3),col=i=>i%3;
function q(i,j){if(i===j)return false;const a=role(i),b=role(j);if(a===b)return a===1||a===2;return (Math.abs(a-b)===1)===(col(i)!==col(j));}
let cyc5=0,pressure=0,triples=0;
for(const A of comb(V,5)){const count=A.map(i=>A.filter(j=>q(i,j)).length);if(count.every(x=>x===2))cyc5++;}
ok(cyc5===0,"C5 present");
const good=A=>A.every((i,k)=>A.slice(0,k).every(j=>q(i,j)===(Math.abs(role(i)-role(j))===1)));
for (const S of [[0,1,2],[0,1,3],[0,2,3],[1,2,3]]) {
 const L=ord(vec(3),3); ok(L.length===6,"wrong triple law");
 const cnt=new Map();for(const z of L){ok(good(z.map((x,j)=>3*S[j]+x)),"bad triple");
   for(const [a,b] of comb(vec(3),2)){const k=S[a]+":"+S[b]+":"+z[a]+":"+z[b];cnt.set(k,(cnt.get(k)||0)+1);}
 }
 ok(cnt.size===18&&[...cnt.values()].every(x=>x===1),"unmatched pair marginal");triples+=L.length;
}
for(const a of vec(3))for(const b of vec(3))for(const c of vec(3))for(const d of vec(3)){ok(!good([a,3+b,6+c,9+d]),"four-role compatible");pressure++;}
let alpha=0,omega=0;
for(let mask=1;mask<(1<<12);mask++){
 const A=V.filter(i=>mask>>i&1), P=comb(A,2);
 if(P.every(([i,j])=>q(i,j)))omega=Math.max(omega,A.length);
 if(P.every(([i,j])=>!q(i,j)))alpha=Math.max(alpha,A.length);
}
ok(alpha===4&&omega===4,"wrong ranks");
const cycle=(n,i,j)=>((i-j+n)%n===1)||((j-i+n)%n===1);
const conn=(L,adj)=>{let C=new Set([L[0]]);while(true){const k=C.size;for(const i of L)if(!C.has(i)&&[...C].some(j=>adj(i,j)))C.add(i);if(k===C.size)return k===L.length;}};
let residuals=0;
for(const [n,co] of [[5,false],[6,false],[6,true]])for(const [v] of comb(vec(n),1)){
 const L=vec(n).filter(i=>i!==v);
 for(const sign of [false,true])ok(conn(L,(i,j)=>i!==j&&(cycle(n,i,j)!==co)!==sign),"deletion loses both-connectedness");
 residuals++;
}
console.log(JSON.stringify({fiveSets:comb(V,5).length,cycle5:cyc5,triples,fullTransversals:pressure,alpha,omega,residuals}));