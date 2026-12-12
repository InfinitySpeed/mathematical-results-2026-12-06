"use strict";
function req(x,m){if(!x)throw Error(m);}
const sum=a=>a.reduce((x,y)=>x+y,0n);
const dot=(a,b)=>a.reduce((x,y,i)=>x+y*b[i],0n);
const idx=a=>a.reduce((j,x,i)=>x>a[j]?i:j,0);
function rationalCap(P,Q){
 // t=P/Q and kappa=P/(Q+3P).
 const A=BigInt(P),D=BigInt(Q+3*P),out=[];
 for(let i=0;i<4;i++){let b=Array(4).fill(0n);b[i]=1n;out.push({b,h:1n,j:i});}
 const V=[];
 for(let a=-4;a<=-1;a++)for(let b=0;b<=5;b++)for(let c=0;c<=5;c++)for(let d=0;d<=5;d++){
 let v=[a,b,c,d].map(BigInt),h=D*dot(v,v)-A*sum(v)**2n;
 if(h<=0n)continue;let u=v.map(x=>-2n*v[0]*D*x);u[0]+=h;
 if(u.some(x=>x<0n))continue;
 req(D*(dot(u,u)-h*h)===A*(sum(u)-h)**2n,"quadric");
 V.push(u);
 for(let i=0;i<4;i++){let y=u.slice(i).concat(u.slice(0,i));out.push({b:y,h,j:idx(y)});}
 }
 let pairs=0,solidPairs=0;const sample=out.slice(4,504);
 for(let a of out)for(let b of sample)if(a.j===b.j){
 let St=sum(a.b),Ut=sum(b.b),num=D*dot(a.b,b.b)-A*(St-a.h)*(Ut-b.h);
 req(400n*num>=D*a.h*b.h,"uniform cap gap");pairs++;
 }

 if(P>=0){
  // Segment q -> lambda*q stays inside the solid intersection.
  for(let i=0;i<Math.min(out.length,1500);i++){
   const a=out[2*i%out.length],b=out[(17*i+1)%out.length];
   if(a.j!==b.j)continue;
   for(let h of [0n,1n,2n,3n,4n])for(let j of [0n,1n,2n,3n,4n]){
    const ah=4n*a.h,bh=4n*b.h,aq=a.b.map(x=>h*x),bq=b.b.map(x=>j*x);
    req(D*(dot(aq,aq)-ah*ah)<=A*(sum(aq)-ah)**2n,"solid norm a");
    req(D*(dot(bq,bq)-bh*bh)<=A*(sum(bq)-bh)**2n,"solid norm b");
    const v=aq.map((x,k)=>x*bh-bq[k]*ah);
    const dist=D*dot(v,v)-A*sum(v)**2n;
    req(200n*dist<=399n*D*ah**2n*bh**2n,"solid gap");solidPairs++;
   }
  }
 }
 // Check the route from the direct Gram inverse on a separate pairing.
 for(let i=0;i<Math.min(out.length,1000);i++){
 let a=out[2*i%out.length],b=out[(17*i+1)%out.length],U=a.b.map(x=>A*a.h+BigInt(Q-P)*x),V=b.b.map(x=>A*b.h+BigInt(Q-P)*x);
 let L=D*dot(U,V)-A*sum(U)*sum(V)-A*BigInt(Q-P)*D*a.h*b.h;
 let R=D*dot(a.b,b.b)-A*(sum(a.b)-a.h)*(sum(b.b)-b.h);
 req(L===BigInt(Q-P)**2n*R,"direct Gram identity");
 }
 return {t:[P,Q],rationalPoints:out.length,paired:pairs,solidPairs};
}
function partitions(n,low=1){if(!n)return [[]];let o=[];for(let i=low;i<=n;i++)for(let p of partitions(n-i,i))o.push([i,...p]);return o;}
const types=partitions(6).filter(a=>a.length>1&&!a.includes(2));
req(JSON.stringify(types)==="[[1,1,1,1,1,1],[1,1,1,3],[1,1,4],[1,5],[3,3]]","join cases");
function failure19(){let d=19,den=15n,A=1n,D=36n,u=Array(d).fill(0n),v=u.slice();u[0]=v[0]=6n;
 for(let i=1;i<=9;i++)u[i]=5n;for(let i=10;i<19;i++)v[i]=5n;
 for(let x of [u,v])req(D*(dot(x,x)-den*den)===A*(sum(x)-den)**2n,"19d unit norms");
 req(D*dot(u,v)===A*(sum(u)-den)*(sum(v)-den)&&idx(u)===0&&idx(v)===0,"diameter failure");
 // 1/18 pair dot, gives kappa=t/(1+18t)=1/36.
 return [d,"1/18",true];
}
console.log(JSON.stringify({caps:[[-6,25],[-1,5],[-1,10],[0,1],[1,10],[1,3],[1,2],[4,5],[9,10],[99,100]].map(([p,q])=>rationalCap(p,q)),types,failure19:failure19()}));
