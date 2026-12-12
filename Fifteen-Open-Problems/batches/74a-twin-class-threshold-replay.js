/* Replay finite controls for twin-class t-deck recognition and recovery. */
"use strict";
function check(ok,msg){if(!ok)throw Error(msg);}
let state=0x5ca1ab1e;
function rnd(){state=(Math.imul(state,1664525)+1013904223)>>>0;return state;}
const seq=n=>Array.from({length:n},(_,i)=>i);
function blow(w,type,Q){
 const owner=w.flatMap((m,i)=>Array(m).fill(i));
 return owner.map((a,i)=>owner.map((b,j)=>+(i!==j&&(a===b?type[a]:Q[a][b]))));
}
function parts(A,V){
 const out=[];
 for(const a of V){
  const k=out.find(B=>V.every(c=>c===a||c===B[0]||A[a][c]===A[B[0]][c]));
  if(k)k.push(a);else out.push([a]);
 }
 return out;
}
function * choose(V,k,i=0,current=[]){
 if(!k){yield current.slice();return;}
 for(let j=i;j<=V.length-k;j++){current.push(V[j]);yield*choose(V,k-1,j+1,current);current.pop();}
}
function shortCard(A,t){
 const V=seq(A.length),P=parts(A,V),a=Math.min(...P.map(B=>B.length));
 if(a>=t+2)return null;
 if(a===1){
  const u=P.find(B=>B.length===1)[0],R=V.filter(v=>v!==u);
  for(const D of choose(R,t)){
   const C=parts(A,V.filter(v=>!D.includes(v))).find(B=>B.includes(u));
   if(C.length<=t)return {D,branch:1};
  }
  throw Error("recognition: singleton");
 }
 let X=null, D=[];
 if(a===2){
  const pairs=P.filter(B=>B.length===2);
  const arrow=(S,T)=>A[S[0]][S[1]]!==A[S[0]][T[0]]&&A[S[0]][T[0]]===A[T[0]][T[1]]
  &&P.every(C=>C===S||C===T||A[S[0]][C[0]]===A[T[0]][C[0]]);
  for(const S of pairs)for(const T of pairs)if(S!==T&&arrow(S,T)){
   check(!arrow(T,S),"two-cycle");
   for(const U of pairs)if(U!==S&&U!==T)check(!arrow(T,U),"two-edge path");
  }
  X=pairs.find(T=>pairs.every(S=>S===T||!arrow(S,T)));
  check(X,"pair source");
 }else{
  X=P.find(B=>B.length===a);
  if(a===t+1)D.push(X[0]);
 }
 for(const B of P)if(B!==X){
  const cap=B.length===2?1:B.length-2;
  for(let i=0;i<cap&&D.length<t;i++)D.push(B[i]);
 }
 check(D.length===t,"deletion capacity");
 const C=parts(A,V.filter(v=>!D.includes(v))).find(B=>B.includes(X[X.length-1]));
 check(C.length<=t,"malformed recognition card");
 return {D,branch:a===2?2:3};
}
function recognition(){
 const out=[];
 for(const t of [2,3,4,5]){
  let count=[0,0,0,0],controls=0;
  for(let j=0;j<320;j++){
   const k=4+(rnd()>>>16)%8, mode=j%4;
   const w=seq(k).map(()=>2+(rnd()>>>16)%(t+2));
   w[0]=[1,2,3,2*t+1][mode];
   if(mode>=2)for(let i=1;i<k;i++)w[i]=Math.max(mode===3?2*t+1:3,w[i]);
   if(mode===2)w[0]=3+(rnd()>>>16)%(t-1);
   const ty=w.map(()=>(rnd()>>>16)&1), Q=w.map(()=>w.map(()=>0));
   for(let v=0;v<k;v++)for(let u=0;u<v;u++)Q[u][v]=Q[v][u]=(rnd()>>>16)&1;
   let more=4*t+2-w.reduce((s,x)=>s+x,0);if(more>0)w[k-1]+=more;
   const A=blow(w,ty,Q),res=shortCard(A,t);
   if(res)count[res.branch]++;else count[0]++;
  }
  // An isolated singleton plus disjoint pairs, and its complement.
  for(const inv of [0,1]){
   const A=blow([1,...Array(2*t+1).fill(2)],Array(2*t+2).fill(1-inv),
      seq(2*t+2).map(()=>Array(2*t+2).fill(inv)));
   check(shortCard(A,t)?.branch===1,"matching control");controls++;
  }
  out.push({t,count,controls});
 }
 return out;
}
function recovery(t){
 const P=[];for(let i=0;i<5;i++)for(let s of [1,-1])P.push(seq(5).map(j=>(i+s*j+5)%5));
 const canon=w=>P.map(p=>p.map(i=>w[i]).join(",")).sort()[0];
 const bag=new Map(),types=new Set();let pats=0;
 function add(w){
  if(w.length<5){for(let j=0;j<3;j++)add(w.concat(2*t+1+j));return;}
  const pos=canon(w);if(types.has(pos))return;types.add(pos);
  const d=new Map();
  function visit(i,l,u,c){
   if(i===5){if(!l){let s=canon(u);d.set(s,(d.get(s)||0)+c);pats++;}return;}
   let v=1;
   for(let j=0;j<=l;j++){visit(i+1,l-j,u.concat(w[i]-j),c*v);v=v*(w[i]-j)/(j+1);}
  }
  visit(0,t,[],1);
  const k=[...d].sort().map(z=>z.join(":")).join(";");
  check(!bag.has(k),"deck collision");bag.set(k,pos);
 }
 add([]);return {t,types:types.size,pats};
}
console.log(JSON.stringify({recognition:recognition(),recovery:[2,3,4,5].map(recovery)}));