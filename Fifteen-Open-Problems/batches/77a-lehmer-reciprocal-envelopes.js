"use strict";
const D=6,N=2*D,R=8;
const bin=(n,k)=>{if(k<0||k>n)return 0n;let r=1n;for(let i=1;i<=k;i++)r=r*BigInt(n+1-i)/BigInt(i);return r;};
const C=Array.from({length:N+1},(_,j)=>bin(N,j)), B=Array.from({length:N+1},(_,j)=>bin(N-2,j-1));
const abs=x=>x<0n?-x:x;
function graeffe(a){
 const c=Array(N+1).fill(0n);
 for(let i=0;i<=N;i++)for(let j=i&1;j<=N;j+=2)c[(i+j)/2]+=(j&1?-1n:1n)*a[i]*a[j];
 return c;
}
function graeffe2(a){
 const c=Array(N+1).fill(0n);
 for(let i=0;i<=N;i+=2)for(let j=0;j<=N;j+=2)c[(i+j)/2]+=a[i]*a[j];
 for(let i=1;i<=N;i+=2)for(let j=1;j<=N;j+=2)c[(i+j)/2]-=a[i]*a[j];
 return c;
}
const quartet=Array(R+2).fill(0), fasterQuartet=Array(R+1).fill(0); const old=Array(R+2).fill(0), sharp=Array(R+2).fill(0), faster=Array(R+1).fill(0);
let corpus=0,controls=0;const witnesses=[];
function check(a){
 const initial=a;let X=1177n,Y=1000n, h=R+1,s=R+1,u=R+1;
 for(let r=0;r<=R;r++){
  if(s===R+1&&a.some((x,j)=>abs(x)*X*Y>C[j]*X*Y+B[j]*(X-Y)**2n))s=r;
  if(u===R+1&&a.some((x,j)=>{
   const p=bin(N-4,j)+2n*bin(N-4,j-2)+bin(N-4,j-4);
   const v=2n*(bin(N-4,j-1)+bin(N-4,j-3)), w=bin(N-4,j-2);
   const D=X*Y, S=X+Y;
   const tmp=(abs(x)-p)*D-w*S*S;
   return tmp>0n && tmp*tmp>v*v*S*S*D;
  }))u=r;
  if(h===R+1&&a.some((x,j)=>abs(x)*Y>C[j]*X))h=r;
  if(h!==R+1)break;
  if(r!==R){
    let b=graeffe(a);
    if(corpus%131===0){let c=graeffe2(a);if(c.some((x,j)=>x!==b[j]))throw Error("Graeffe disagreement");controls++;}
    if(b[0]!==1n||b[N]!==1n||b.some((x,j)=>x!==b[N-j]))throw Error("not reciprocal monic");
    a=b;X*=X;Y*=Y;
  }
 }
 if(s>h)throw Error("sharper sieve must dominate");
 if(s<h)faster[s]++;
 if(u>s)throw Error('quartet bound weaker'); if(u<s)fasterQuartet[u]++; if(s>R&&u<=R)witnesses.push([initial.slice(1,D+1).map(Number),u]);old[h]++;sharp[s]++;quartet[u]++;
}
function visit(w){
 if(w.length===D){corpus++;check([1n,...w,w[D-2],w[D-3],w[D-4],w[D-5],w[D-6],1n]);return;}
 for(let x=-2;x<=2;x++)visit(w.concat(BigInt(x)));
}
visit([]);
console.log(JSON.stringify({D,N,R,corpus,controls,old,sharp,quartet,witnesses,faster,fasterQuartet,totalQuartetTransforms:quartet.reduce((a,x,r)=>a+Math.min(r,R)*x,0),totalStdTransforms:old.reduce((a,x,r)=>a+Math.min(r,R)*x,0),totalSharpTransforms:sharp.reduce((a,x,r)=>a+Math.min(r,R)*x,0)}));
