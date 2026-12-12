
const pk=[
 [19,100n,-761n,751n],
 [23,10000n,-79607n,78981n],
 [31,10000n,-106666n,93718n],
 [47,10000n,-128466n,132468n],
 [59,10000n,-149176n,145110n],
 [71,10000n,-141729n,158700n],
 [79,10000n,-171020n,158075n]
];
function insist(cond,msg){if(!cond)throw Error(msg);}
function certifyPositive(M){let prev=1n;for(let i=0;i<M.length;i++){
 const pivot=M[i][i];insist(pivot>0n,'nonpositive pivot');
 for(let j=i+1;j<M.length;j++)for(let k=i+1;k<M.length;k++){
  const num=pivot*M[j][k]-M[j][i]*M[i][k];
  insist(num%prev===0n,'non-exact Bareiss division');M[j][k]=num/prev;
 }
 prev=pivot;
}}
function sphere(p){const D=[];for(let a=0;a<p;a++)for(let b=0;b<p;b++)if((a*a+b*b)%p===1)D.push([a,b]);return D;}
function forms(p){
 const sq=new Set(Array.from({length:p-1},(_,i)=>(i+1)**2%p));
 let q=0;while(sq.has((1+q*q)%p))q++;
 insist(q<p,'anisotropic form search');return [[1,0],[1,q]];
}
function cert(p,s,a,b){
 const D=sphere(p);insist(D.length===p+1,'degree');
 for(const [x,y] of forms(p)){
  const c=Array(p).fill(0n);for(const [u,v] of D)c[(x*u+y*v)%p]++;
  insist(c.every((x,j)=>x===c[(p-j)%p]),'symmetric');
  const C=(i,j)=>s*c[(i-j+p)%p];
  for(const [sg,h] of [[1n,-a],[-1n,b]]){
   const f=(i,j)=>sg*C(i,j)+(i===j?h:0n);
   const M=Array.from({length:p-1},(_,i)=>Array.from({length:p-1},(_,j)=>f(i,j)-f(i,p-1)-f(p-1,j)+f(p-1,p-1)));
   certifyPositive(M);
  }
 }
 const N=BigInt(p*p),d=BigInt(D.length);
 const H=(-a*N)/(d*s-a);
 let B=H,ex=[];
 for(;B>0n;B--){
  const n=B,A=n*n, f=N-n, m=d*n/f, r=d*n-f*m;
  const L=(f-r)*m*m+r*(m+1n)*(m+1n);
  const num=d*d*A*s*s-(a+b)*d*A*s-a*b*(N*n-A);
  if(num>=N*s*s*L)break;
  ex.push([String(n),String(L),String(num)+'/'+String(N*s*s)]);
 }
 return {p,H:String(H),upper:String(B),excluded:ex,forms:forms(p),pivots:4*(p-1)};
}
for(const [p,s,a,b] of pk) console.log(JSON.stringify(cert(p,s,a,b)));
