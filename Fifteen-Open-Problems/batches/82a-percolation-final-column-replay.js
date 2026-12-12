
function perms(A){if(!A.length)return [[]];return A.flatMap((x,i)=>perms(A.filter((_,j)=>i!==j)).map(p=>[x,...p]));}
function mass(A,M,B,D){
 const n=A.length, W=1<<n, pow=Array.from({length:3*n+1},(_,i)=>D**i);
 let total=0;
 for(let m=0;m<W;m++){
  let prob=1;for(let i=0;i<n;i++)prob*=m>>i&1?M[i]:D-M[i];
  let none=1,used=0;
  for(let i=0;i<n;i++)if(m>>i&1){
   let a=1,b=1,k=0;do {a*=D-A[i];b*=D-B[i];k++;i++;}while(i<n&&(m>>i&1));i--;
   let q=pow[k];none*=q*(a+b)-a*b;used+=2*k;
  }
  total+=prob*(pow[2*n]-none*pow[2*n-used]);
 }return total;
}
function find(n,D,tries){
 let P=perms(Array.from({length:n},(_,i)=>i));
 let z=11687,rnd=k=>(z=(Math.imul(z,1664525)+1013904223)|0,(z>>>0)%k);
 for(let t=0;t<tries;t++){
  let raw=Array.from({length:3},()=>Array.from({length:n},()=>1+rnd(D-1)).sort((a,b)=>a-b));
  let rows=raw.map(a=>[...new Map(P.map(p=>{let b=p.map(i=>a[i]);return [b.join(),b]})).values()]);
  let best=Math.max(...P.map(p=>mass(...raw.map(a=>p.map(i=>a[i])),D)));
  for(let A of rows[0])for(let M of rows[1])for(let B of rows[2]){let value=mass(A,M,B,D); if(value>best)return {n,D,raw,best,value,A,M,B,t};}
 }
 return null;
}

function reach(A,M,D){
 const n=A.length,W=1<<n,H=W-1;let mass=Array(W).fill(0);
 function w(a,m){return a.reduce((r,p,i)=>r*(m>>i&1?p:D-p),1);}
 for(let a=0;a<W;a++)for(let m=0;m<W;m++){
  let s=a&m,t=s;do{t=s;s=(s|s<<1|s>>1)&m;}while(s!==t);
  mass[s]+=w(A,a)*w(M,m);
 }return mass;
}
function diff(A,M,B,i,j,D){
 const mass=reach(A,M,D);let un=0,weight=0;
 for(let s=0;s<mass.length;s++){
  let sign=(s>>i&1)-(s>>j&1);if(!sign)continue;
  un+=mass[s]*sign;
  let p=1;for(let k=0;k<B.length;k++)if(k!==i&&k!==j)p*=s>>k&1?D-B[k]:D;
  weight+=mass[s]*sign*p;
 }
 return {un,weight};
}
function fromReach(R,B,D){
 return D**(3*B.length)-R.reduce((a,m,s)=>a+m*B.reduce((b,p,i)=>b*(s>>i&1?D-p:D),1),0);
}
function opt(raw,D){
 const rows=raw.map(x=>[...new Map(perms(x.map((_,i)=>i)).map(p=>{let b=p.map(i=>x[i]);return [b.join(),b];})).values()]);
 let best=-1,aligned=-1, W,C,checks=0;
 for(let A of rows[0])for(let M of rows[1]){
  const R=reach(A,M,D);
  for(let B of rows[2]){let v=fromReach(R,B,D);
   if(v>best){best=v;W=[A,M,B];}checks++;
  }
 }
 for(let p of perms(raw[0].map((_,i)=>i))){let q=raw.map(x=>p.map(i=>x[i])), v=fromReach(reach(...q.slice(0,2),D),q[2],D);if(v>aligned){aligned=v;C=q;}}
 return {best,aligned,W,C,checks}
}
function reversal(){
 let seed=5,r=k=>(seed=(1664525*seed+1013904223)|0,(seed>>>0)%k);
 for(let i=0;i<2000;i++){
  const [A,M,B]=Array.from({length:3},()=>Array.from({length:4},()=>1+r(9)));
  for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
   let z=diff(A,M,B,i,j,10);if(z.un*z.weight<0&&B[i]!==B[j])return {A,M,B,i,j,...z};
  }
 }
}

function direct(A,M,B,D){
 const n=A.length, W=1<<n, open=[...A,...M,...B], top=(W-1)<<(2*n);
 let ans=0, cfg=0;
 for(let mask=1;mask<(1<<(3*n));mask++){
  let seen=mask&(W-1);
  if(!seen)continue;
  for(;;){
   let next=seen;
   for(let j=0;j<3*n;j++)if(seen>>j&1){
    if(j%n>0)next|=1<<(j-1);
    if(j%n<n-1)next|=1<<(j+1);
    if(j>=n)next|=1<<(j-n);
    if(j+n<3*n)next|=1<<(j+n);
   }next&=mask;
   if(next===seen)break;
   seen=next;
  }
  if(!(seen&top))continue;
  ans+=open.reduce((a,p,i)=>a*(mask>>i&1?p:D-p),1);cfg++;
 }return {ans,cfg};
}
function robust(A,M,i,j,D){
 const P=reach(A,M,D), w=(1<<i)|(1<<j), u=[];
 for(let h=0;h<P.length;h++)if(!(h&w)){
  const delta=P.reduce((a,p,s)=>((s&~w)&~h)?a:a+p*((s>>i&1)-(s>>j&1)),0);
  u.push([h,delta]);
 }
 return u;
}
const raw=[[5,6,8,9],[5,9,9,9],[1,5,6,9]],d=10;
const ans=opt(raw,d), bare=diff(...ans.C,1,2,d), corner=robust(ans.C[0],ans.C[1],1,2,d);
const checks=[direct(...ans.C,d),direct(...ans.W,d)];
if(checks[0].ans!==ans.aligned||checks[1].ans!==ans.best||ans.best-ans.aligned!==d*bare.weight*(ans.C[2][2]-ans.C[2][1]))throw Error('witness');
if(bare.un>=0||bare.weight<=0)throw Error('marginal reversal');
let controls=0,patterns=0, z=119;
function rng(n){z=(Math.imul(z,1664525)+1013904223)|0;return (z>>>0)%n}
for(let t=0;t<42;t++){
 const w=2+t%3, a=Array.from({length:3},()=>Array.from({length:w},()=>rng(11)));
 let x=direct(...a,10);controls++;patterns+=x.cfg;
 if(x.ans!==mass(...a,10)||x.ans!==fromReach(reach(a[0],a[1],10),a[2],10))throw Error('control');
}
const result={ans,bare,corner,checks,controls,patterns};

console.log(JSON.stringify(result,null,2));
