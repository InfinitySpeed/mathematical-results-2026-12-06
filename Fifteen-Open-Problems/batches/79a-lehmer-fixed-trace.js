"use strict";
const m=6,N=2*m,R=8;
const bin=(n,k)=>{if(k<0||k>n)return 0n;let r=1n;for(let i=1;i<=k;i++)r=r*BigInt(n+1-i)/BigInt(i);return r;};
const C=Array.from({length:N+1},(_,j)=>bin(N,j)), B=Array.from({length:N+1},(_,j)=>bin(N-2,j-1));
const abs=x=>x<0n?-x:x;
function graeffe(a){
 const c=Array(N+1).fill(0n);
 for(let i=0;i<=N;i++)for(let j=i&1;j<=N;j+=2)c[(i+j)/2]+=(j&1?-1n:1n)*a[i]*a[j];
 return c;
}
function fixedTrace(a,X,Y){
 const D=X*Y,e=(X-Y)**2n,s=-a[N-1],s2=s*s-2n*a[N-2]+BigInt(N); // sum of trace-root squares
 let L=s*D-e,H=s*D+e;const edge=BigInt(N)*D;
 if(L>edge||H<-edge)return true;
 L=L<-edge?-edge:L;H=H>edge?edge:H;
 let psi=null;
 for(let j=0;j<=m;j++){
    const b=BigInt(-N+4*j)*D;
    if(L<=b&&b<=H){psi=BigInt(4*m)*D*D;break;}
    if(j<m && b<L&&H<b+4n*D){const p=(L-b-2n*D)**2n,q=(H-b-2n*D)**2n;psi=BigInt(4*(m-1))*D*D+(p>q?p:q);break;}
 }
 if(psi===null)throw Error('missing feasible segment');
 return s2*D*D>psi+4n*e*D+e*e;
}
const old=Array(R+2).fill(0), joint=Array(R+2).fill(0), speed=Array(R+1).fill(0), earlyOnly=Array(R+1).fill(0);
let corpus=0; const survivorsRemoved=[];
function check(a){
 const initial=a;let X=1177n,Y=1000n, h=R+1,s=R+1;
 for(let r=0;r<=R;r++){
  if(s===R+1&&fixedTrace(a,X,Y))s=r;
  if(h===R+1&&a.some((x,j)=>abs(x)*X*Y>C[j]*X*Y+B[j]*(X-Y)**2n))h=r;
  if(h!==R+1)break;
  if(r!==R){
     let b=graeffe(a);
     if(corpus%199===0){const c=Array(N+1).fill(0n);for(let i=0;i<=N;i+=2)for(let j=0;j<=N;j+=2)c[(i+j)/2]+=a[i]*a[j];for(let i=1;i<=N;i+=2)for(let j=1;j<=N;j+=2)c[(i+j)/2]-=a[i]*a[j];if(c.some((x,j)=>x!==b[j]))throw Error('different squaring');}
     a=b;X*=X;Y*=Y;
  }
 }
 if(s<h){
   speed[s]++;
   if(h===R+1)survivorsRemoved.push(initial.slice(1,m+1).map(Number));
 }
 old[h]++;joint[Math.min(h,s)]++;
}
function visit(w){
 if(w.length===m){corpus++;check([1n,...w,...w.slice(0,-1).reverse(),1n]);return;}
 for(let x=-2;x<=2;x++)visit(w.concat(BigInt(x)));
}
visit([]);
const steps=(a)=>a.reduce((z,x,r)=>z+Math.min(r,R)*x,0);
const controls={};
for(let m=1;m<=4;m++){
 const bySum=new Map();
 function loop(k,v,z){
  if(k===m){if(!bySum.has(v)||bySum.get(v)<z)bySum.set(v,z);return;}
  for(let u=-4;u<=4;u++)loop(k+1,v+u,z+u*u);
 }
 loop(0,0,0);
 for(const [v,z] of bySum){
  let j=Math.min(m-1,Math.floor((v+4*m)/8));
  let mid=-4*m+8*j+4;
  if(z!==16*(m-1)+(v-mid)**2)throw Error('wrong clipped moment extrema');
 }
 controls[m]=[9**m,bySum.size];
}

let equalityControls=0;
for(let m=3;m<=20;m++)for(let s=-2*m+5;s<=2*m-5;s++){
 if((s+2*m)%4===0)continue;
 const X=1177n,Y=1000n,D=X*Y,e=(X-Y)**2n;
 const j=Math.floor((s+2*m)/4),b=BigInt(-2*m+4*j)*D,mid=b+2n*D;
 const l=BigInt(s)*D-e,h=BigInt(s)*D+e;
 let v=l,z=1n;
 if((h-mid)**2n>(l-mid)**2n){v=h;z=-1n;}
 const A=[...Array(j).fill(2n*D),...Array(m-1-j).fill(-2n*D),v-mid];
 const k=A.indexOf(z*2n*D);if(k<0)throw Error('missing matching extremal endpoint');
 A[k]+=z*e;
 if(A.reduce((x,y)=>x+y,0n)!==BigInt(s)*D)throw Error('wrong trace');
 const energy=A.reduce((x,y)=>x+y*y,0n);
 if(energy!==BigInt(4*(m-1))*D*D+(v-mid)**2n+4n*e*D+e*e)throw Error('wrong equality');
 equalityControls++;
}
console.log(JSON.stringify({corpus,old,joint,equalityControls,controls,speed,survivorsRemoved,stepsBefore:steps(old),stepsAfter:steps(joint)}));
