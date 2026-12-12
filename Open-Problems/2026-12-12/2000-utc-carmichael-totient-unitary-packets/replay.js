
function prime(p){for(let q=2;q*q<=p;q++)if(p%q===0)return false;return p>1;}
const P=Array.from({length:126},(_,i)=>i+2).filter(prime);
function bank(max=3000000,L=3){
 const out=new Map();let total=0;
 function step(lo,m,n,S){
  if(S.length){if(!out.has(m))out.set(m,[]);out.get(m).push({n,S});total++;}
  if(S.length===L)return;
  for(let i=lo;i<P.length;i++){
   let p=P[i],v=p-1,N=p;
   for(let a=1;a<=8&&m*v<=max;a++,v*=p,N*=p)step(i+1,m*v,n*N,[...S,[p,a]]);
  }
 }
 step(0,1,1,[]);return {out,total};
}
function edges(A,L){
 if(!L)return [];
 let own=new Set(A.S.map(x=>x[0])), seen=new Map();
 for(let b of L)if(b.n!==A.n){
  let E=b.S.map(x=>x[0]).filter(p=>!own.has(p));seen.set(E.join(),{E,b});
 }
 let all=[...seen.values()].sort((a,b)=>a.E.length-b.E.length),r=[];
 for(let v of all)if(!r.some(u=>u.E.every(p=>v.E.includes(p))))r.push(v);
 return r;
}
function hits(E){
 const S=E.map(x=>x.E);if(!S.length)return {k:0,w:[]};
 if(S.some(x=>x.length===0))return {k:-1,w:[]};
 let best=[...new Set(S.flat())];
 function rec(s){if(s.length>=best.length)return;let u=S.find(e=>e.every(x=>!s.includes(x)));if(!u){best=s;return;}for(let x of u)rec([...s,x]);}
 rec([]);return {k:best.length,w:best};
}
function phi(A){return A.S.reduce((s,[p,e])=>s*(p-1)*p**(e-1),1)}
const data=bank(),forced=P.filter(p=>p<=43), results=[];
for(let i=0;i<forced.length;i++)for(let j=i+1;j<forced.length;j++)for(let a=1;a<=5;a++)for(let b=1;b<=5;b++){
 let A={n:forced[i]**a*forced[j]**b,S:[[forced[i],a],[forced[j],b]]},m=phi(A);
 if(m>3000000)continue;
 let L=data.out.get(m),E=edges(A,L),H=hits(E);
 if(E.length)results.push({A,m,E,H});
}
const out={total:data.total,nb:data.out.size,results};

function directInverse(m,maxLen=3){
 const out=[];
 function dfs(k,left,S,n){
  if(left===1&&S.length)out.push({n,S});
  if(S.length===maxLen)return;
  for(let i=k;i<P.length;i++){
   let p=P[i];if(left%(p-1))continue;
   let t=left/(p-1),N=p;
   for(let a=1;a<=8;a++){
    dfs(i+1,t,[...S,[p,a]],n*N);
    if(t%p)break;t/=p;N*=p;
   }
  }
 }
 dfs(0,m,[],1);return out;
}
function independentCounts(rows, bank) {
 let invcount=0, edgescount=0;const mm=new Set(rows.map(x=>x.m));
 for(let m of mm){
  let x=directInverse(m).map(x=>x.n).sort((a,b)=>a-b), y=bank.get(m).map(x=>x.n).sort((a,b)=>a-b);
  if(x.join()!==y.join())throw Error('inverse replay');
  invcount+=x.length;
 }
 let verified=0, multi=0, square=0, nontriv=0;let example;
 const known=new Set([2,3,7,43]);
 for(let row of rows){
  for(let {E,b} of row.E){
   if(phi(b)!==row.m||b.n===row.A.n||!E.every(p=>b.S.some(x=>x[0]===p)&&!row.A.S.some(x=>x[0]===p)))throw Error('collision');
   if(b.S.length<=3&&!row.E.some(v=>v.E.length<E.length&&v.E.every(p=>E.includes(p))))edgescount++;
  }
  if(row.E.some(x=>x.E.length>=2)){multi++;if(row.A.S.every(x=>x[1]>=2))square++;}
  const R=row.E.filter(x=>x.E.length>=2&&x.E.every(p=>!known.has(p)));
  if(R.length&&row.A.S.every(x=>x[1]>=2)){nontriv++;if(!example||example.m>row.m)example={m:row.m,A:row.A,E:R[0]};}
  let H=hits(row.E);if(H.k!==row.H.k)throw Error('hit');verified++;
 }
 return {totients:mm.size,invcount,verified,edgescount,multi,square,nontriv,example};
}

function full(m){
 let pp=[];for(let i=1;i<=m;i++)if(m%i===0&&prime(i+1))pp.push(i+1);
 let out=[];
 function dfs(k,u,S,n){
  if(u===1&&S.length)out.push({n,S});
  for(let i=k;i<pp.length;i++){
   let p=pp[i];if(u%(p-1))continue;
   let t=u/(p-1),N=p;
   for(let a=1;;a++){
    dfs(i+1,t,[...S,[p,a]],n*N);
    if(t%p)break;t/=p;N*=p;
   }
  }
 }
 dfs(0,m,[],1);return out;
}
const small=[225,675,676,1089].map(n=>results.find(r=>r.A.n===n)).map(x=>{
 let B=full(x.m), E=edges(x.A,B), known=new Set([2,3,7,43]);
 return {A:x.A,m:x.m,complete:B.map(x=>x.n).sort((a,b)=>a-b),minimal:E,unhit:E.filter(x=>x.E.every(p=>!known.has(p)))};
});

function sieveTotients(values){
 let W=2*Math.max(...values)**2,q=new Uint32Array(W+1);for(let i=0;i<=W;i++)q[i]=i;
 for(let p=2;p<=W;p++)if(q[p]===p)for(let k=p;k<=W;k+=p)q[k]-=q[k]/p;
 let r=new Map(values.map(x=>[x,[]]));
 for(let i=1;i<=W;i++)if(r.has(q[i]))r.get(q[i]).push(i);
 return r;
}
const sieve=sieveTotients(small.map(x=>x.m));
for(let S of small)if(S.complete.join()!==sieve.get(S.m).join())throw Error('complete inverse check');
const explicit={u:2*7*31*61,x:225*2*7*31*61,y:143*2*7*31*61};
function trial(x){let y=x,n=x;for(let p=2;p*p<=n;p++)if(n%p===0){while(n%p===0)n/=p;y-=y/p;}if(n>1)y-=y/n;return y;}
explicit.t=trial(explicit.x);
if(explicit.x===explicit.y||explicit.t!==trial(explicit.y))throw Error('explicit witness');
const checked={summary:independentCounts(results,data.out),small,explicit,total:data.total,buckets:data.out.size};

console.log(JSON.stringify(checked,null,2));
