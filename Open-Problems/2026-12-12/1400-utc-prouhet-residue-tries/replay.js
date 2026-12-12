
function poly(roots,p) {let a=[1];for(const d of roots){let b=Array(a.length+1).fill(0);for(let i=0;i<a.length;i++){b[i]=(b[i]+a[i]*(p-d))%p;b[i+1]=(b[i+1]+a[i])%p;}a=b;}return a;}
function terminal(p){
 let out=[0], samples=0;for(let n=1;n<p;n++){
  let seen=new Map(),res=0;
  function go(lo,r){if(r.length<n){for(let j=lo;j<p;j++)go(j,r.concat(j));return;}
   samples++;
   const f=poly(r,p),key=f.slice(1).join(','), a=seen.get(key)||0;
   for(let j=0;j<p;j++)if(a>>j&1 && j!==f[0]){
    res|=1<<((f[0]+p-j)%p);res|=1<<((j+p-f[0])%p);
   }
   seen.set(key,a|(1<<f[0]));
  }go(0,[]);out[n]=res;
 }return [out,samples];
}
function dp(p,N,S,T,ordered){
 const Z=(1<<p)-2, cache=Array.from({length:S+1},()=>Array(N+1).fill(0));
 for(let n=1;n<=N;n++){let d=n;while(d%p===0)d/=p;cache[0][n]=d<p?T[d]:0;}
 for(let s=1;s<=S;s++)for(let n=1;n<=N;n++){
  if(s<Math.ceil(n/p))continue;
  const pool=Array.from({length:Math.min(n,s)+1},(_,m)=>m).filter(m=>!m||cache[s-m][m]);
  const a=Array(p).fill(0);
  function visit(i,lo,left){
   if(i===p){
    if(left)return;
    let msk=Z;
    if(ordered){for(let j=0;j<p;j++)if(a[j]){
     let m=a[j],u=1;
     for(let k=0;k<p;k++)if(j!==k)for(let l=0;l<a[k];l++)u=u*(p+j-k)%p;
     let M=0;for(let c=1;c<p;c++)if(cache[s-m][m]>>c&1)M|=1<<((u*c)%p);msk&=M;
    }}
    cache[s][n]|=msk;return;
   }
   for(const m of pool)if(m>=lo&&m<=left&&left-m<=Math.min(n,s)*(p-i-1)){
    if(!ordered && (left-m)<m*(p-i-1))continue;
    a[i]=m;visit(i+1,ordered?0:m,left-m);
    if(cache[s][n]===Z)return;
   }
  }
  visit(0,0,n);
 }
 return cache;
}
function minima(fr,N){return Array.from({length:N},(_,i)=>fr.findIndex(r=>r[i+1]));}
for(const p of [2,3,5,7,11]){
 const [T,c]=terminal(p),N=20,M=20;
 const A=dp(p,N,M,T,false),B=dp(p,N,M,T,true),F=minima(A,N),G=minima(B,N);
 let dis=0;for(let n=1;n<=N;n++)for(let s=0;s<=M;s++)if(A[s][n]&&!B[s][n])dis++;
 console.log(p,T,c,F.join(','),G.join(','),dis);
}
