"use strict";
const assert=require("node:assert/strict");
const sum=x=>x.reduce((s,y)=>s+y,0n);
const prod=x=>x.reduce((s,y)=>s*y,1n);
let pairs=0,sharpAxis=0,sharpCorner=0,whiten=0,hess=0;
for(let a=1n;a<=9n;a++)for(let b=1n;b<=9n;b++)for(let c=1n;c<=9n;c++){
 const P=[a*a,b*b,c*c],N=sum(P);
 const C=[b*c,a*c,a*b], A=C.map(x=>x*x);
 // Unnormalized determinant-one shape tests; remove the cube-root scale
 // by raising both positive sides to powers 3 (axes) or 6 (corners).
 const test=(T)=>{
  const det=prod(T), s=sum(T.map((x,i)=>x*P[i])), v=sum(T.map((x,i)=>x*x*P[i]));
  assert(s**3n>=27n*prod(P)*det); // axes: first power of q
  assert(v**3n>=27n*prod(P)*det**2n); // corners: square-root of q
  pairs++;
  return [s**3n===27n*prod(P)*det,v**3n===27n*prod(P)*det**2n];
 };
 assert(test(A)[0]);sharpAxis++;
 assert(test(C)[1]);sharpCorner++;
 for(let i=1n;i<=6n;i++)for(let j=1n;j<=6n;j++)for(let k=1n;k<=6n;k++)test([i,j,k]);
 // In the axes law whitening maps the relative weights z_i to sqrt(z_i).
 // Squared log-gap inequality after exponentiation cancels products:
 // (sum sqrt(z_i))^2 <= 3 sum z_i.  Four rounds start at degree 16.
 for(const e of [16n,8n,4n,2n]){
  let init=[a,b,c].map(x=>x**e), next=[a,b,c].map(x=>x**(e/2n));
  assert(sum(next)**2n<=3n*sum(init));
  whiten++;
 }
}
for(let a=-4n;a<=4n;a++)for(let b=-4n;b<=4n;b++)for(let s=-4n;s<=4n;s++)for(let t=-4n;t<=4n;t++)for(let u=-4n;u<=4n;u++){
 const tr=a*a+b*b+(a+b)**2n, H2=tr+2n*(s*s+t*t+u*u);
 const axes=2n*H2-tr; // 3 times the normalized Hessian
 assert(axes>=H2 && axes<=2n*H2);
 if(s===0n&&t===0n&&u===0n)assert(axes===H2);
 if(a===0n&&b===0n)assert(axes===2n*H2);
 hess++;
}
console.log(JSON.stringify({determinantCases:pairs,sharpAxes:sharpAxis,sharpCorners:sharpCorner,whiteningSteps:whiten,hessianCases:hess}));
