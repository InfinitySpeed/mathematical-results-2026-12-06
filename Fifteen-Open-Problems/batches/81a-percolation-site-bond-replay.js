
function masks(x){return [(10-x[0])*(10-x[1]),x[0]*(10-x[1]),(10-x[0])*x[1],x[0]*x[1]]}
function solve(P, rung){
 let len=P.length, W=P.map(masks), mass=0n;
 for(let code=0;code<4**len;code++){
  let a=P.map((_,i)=>code>>(2*i)&3); 
  let hist=1n;for(let i=0;i<len;i++)hist*=BigInt(W[i][a[i]]);
  if(!hist)continue;
  let A=3;
  for(let i=0;i<len;i++){
   A&=a[i];
   if(!A)break;
   if(i%2===0&&((rung>>(i/2))&1)&&a[i]===3)A=3;
  }
  if(A)mass+=hist;
 }
 return mass;
}
function bfs(P,rung){
 let W=P.map(masks), mass=0n; const n=(P.length+1)/2;
 for(let code=0;code<4**P.length;code++){
  const a=P.map((_,i)=>code>>(2*i)&3);let q=[], seen=new Set;
  function put(i,r){let k=2*i+r;if(!(a[2*i]>>r&1)||seen.has(k))return;seen.add(k);q.push(k)}
  put(0,0);put(0,1);
  let yes=false;
  for(let t=0;t<q.length;t++){
    let i=q[t]>>1,r=q[t]&1;if(i===n-1){yes=true;break;}
    if(rung>>i&1)put(i,1-r);
    if(i>0&&(a[2*i-1]>>r&1))put(i-1,r);
    if(i+1<n&&(a[2*i+1]>>r&1))put(i+1,r);
  }
  if(yes){let h=1n;for(let i=0;i<P.length;i++)h*=BigInt(W[i][a[i]]);mass+=h;}
 }
 return mass;
}
let controls=0, cmp=0,strict=0;
for(const n of [2,3]){
 let L=2*n-1;
 for(let k=0;k<32;k++){
  let P=Array.from({length:L},(_,i)=>{let l=1+((k+3*i)%4),h=6+((3*k+5*i)%4);return [h,l]});
  for(let rung=0;rung<(1<<n);rung++){
   let base=solve(P,rung);
   for(let c=0;c<(1<<(L-1));c++){
    let Q=P.map((p,i)=>c>>i&1?[p[1],p[0]]:p), m=solve(Q,rung);
    if(m>base || (m===base)!==(c===0))throw Error('alignment');
    cmp++;if(m<base)strict++;
    if(k<2){if(m!==bfs(Q,rung))throw Error('flood');controls++;}
   }
  }
 }
}
let vals=[];
for(let c=0;c<8;c++){let a=[[9,1],[10,10],[6,5],[10,10],[9,1]].map((p,i)=>i%2===0&&(c>>(i/2)&1)?[p[1],p[0]]:p);let v=solve(a,7);if(v!==bfs(a,7))throw Error('counterexample verification');vals.push(Number(v/10000n));}
if(vals[2]-vals[1]!==120000||vals[1]!==Math.min(...vals))throw Error(JSON.stringify(vals));
console.log(JSON.stringify({cmp,strict,controls,counterexampleNumerators:vals,counterexampleDenominator:1000000}));
