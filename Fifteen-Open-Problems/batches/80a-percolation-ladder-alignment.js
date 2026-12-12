"use strict";
// Integer numerator weights: each independent site has denominator 7.
function weight(a,b,s){return BigInt((s&1?a:7-a)*(s&2?b:7-b));}
function runFormula(cols){
 let out=0n;
 for(let mask=0;mask<2**cols.length;mask++){
  let term=1n, x=1n, y=1n, run=false;
  for(let i=0;i<cols.length;i++){
   const [a,b]=cols[i];
   if(mask>>i&1){
    if(run)term*=x+y;
    x=y=1n;run=false;term*=weight(a,b,3);
   }else{x*=weight(a,b,1);y*=weight(a,b,2);run=true;}
  }
  if(run)term*=x+y;
  out+=term;
 }
 return out;
}
function flood(cols){
 let out=0n,n=cols.length;
 for(let mask=0;mask<4**n;mask++){
  let queue=[],seen=new Set(),w=1n;
  for(let j=0;j<n;j++)w*=weight(...cols[j],(mask>>(2*j))&3);
  for(let i=0;i<2;i++)if(mask>>i&1){queue.push(i);seen.add(i);}
  for(let t=0;t<queue.length;t++){
   const i=queue[t];
   for(const j of [i^1,i-2,i+2])if(j>=0&&j<2*n&&(mask>>j&1)&&!seen.has(j)){seen.add(j);queue.push(j);}
  }
  if(seen.has(2*n-1)||seen.has(2*n-2))out+=w;
 }
 return out;
}
const choices=[[6,1],[5,3],[4,4]];
let comparisons=0,strict=0,floods=0;
function rec(n,cols){
 if(cols.length<n){for(const p of choices)rec(n,[...cols,p]);return;}
 const best=runFormula(cols);
 for(let mask=0;mask<2**n;mask++){
  let normal=false,flipped=false;
  const cur=cols.map(([a,b],i)=>{
    if(mask>>i&1){if(a>b)flipped=true;return [b,a];}
    if(a>b)normal=true;return [a,b];
  });
  const val=runFormula(cur);
  if(val>best||(val<best)!==(normal&&flipped))throw Error("alignment");
  comparisons++;if(val<best)strict++;
  if(n<=3||((13*mask+cols.flat().reduce((s,z,i)=>s+(i+1)*z,0))%149===0)){
   if(flood(cur)!==val)throw Error("reachability mismatch");
   floods++;
  }
 }
}
for(let n=1;n<=5;n++)rec(n,[]);
console.log(JSON.stringify({comparisons,strict,floods}));
