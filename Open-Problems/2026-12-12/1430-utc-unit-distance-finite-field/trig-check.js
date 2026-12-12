
const F=10n**36n, dc=(a,b)=>(a+b-1n)/b;
function at(q){
 let lo=0n,hi=0n;
 for(let j=0n;j<60n;j++){
  const B=(2n*j+1n)*q**(2n*j+1n);
  if(j%2n===0n){lo+=F/B;hi+=dc(F,B);}else{lo-=dc(F,B);hi-=F/B;}
 }
 hi+=dc(F,121n*q**121n);return [lo,hi];
}
const [a,b]=at(5n),[c,d]=at(239n),pl=16n*a-4n*d, pu=16n*b-4n*c;
function cos(k,p){
 k=BigInt(Math.min(k,p-k));p=BigInt(p);
 let xl=2n*k*pl/p,xu=dc(2n*k*pu,p);
 let l=F,u=F,al=F,au=F;
 for(let j=1n;j<=30n;j++){
  const b=(2n*j)*(2n*j-1n)*F*F;
  al=al*xl*xl/b;au=dc(au*xu*xu,b);
  if(j%2n){l-=au;u-=al;}else{l+=al;u+=au;}
 }
 l-=dc(au*xu*xu,61n*62n*F*F);
 return [l,u];
}
for(const [p,s,x,y] of [[19,100n,-761n,751n],[31,10000n,-106666n,93718n]]){
 const D=[],C=Array.from({length:p},(_,j)=>cos(j,p));
 for(let a=0;a<p;a++)for(let b=0;b<p;b++)if((a*a+b*b)%p===1)D.push([a,b]);
 let ct=0,lo=BigInt(D.length)*F, hi=-lo;
 for(let a=0;a<p;a++)for(let b=0;b<p;b++)if(a||b){
  let l=0n,u=0n;for(const [x,y] of D){let [L,U]=C[(a*x+b*y)%p];l+=L;u+=U;}
  if(l<lo)lo=l;if(u>hi)hi=u;
  if(l*s<=x*F||u*s>=y*F)throw Error('spectral bracket');
  ct++;
 }
 console.log(JSON.stringify([p,ct,String(lo),String(hi)]));
}
