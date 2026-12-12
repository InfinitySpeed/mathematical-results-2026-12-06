
function prime(p){for(let i=2;i*i<=p;i++)if(!(p%i))return false;return p>1;}
function pow(a,n,p){let x=1;while(n){if(n%2)x=x*a%p;a=a*a%p;n>>=1;}return x;}
function census(){
 let out=[];
 for(let p=3;p<483;p+=2)if(prime(p))for(let d=2;d<p;d+=2)if((p-1)%d===0){
  const A=Array.from({length:p-1},(_,i)=>i+1).filter(x=>pow(x,d,p)===1);
  if(A.length!==d)throw Error('wrong sector');
  const S=new Set(A), near=(x,y)=>S.has((x-y+p)%p), triangle=[], map=new Set(), uniq=new Map();
  const V=A.filter(x=>2*x<p), idx=new Map(V.map((x,i)=>[x,i])), ind=x=>idx.get(Math.min(x,p-x));
  const links=A.map((x,i)=>A.map((y,j)=>j>i&&near(x,y)?j:-1).filter(j=>j>=0));
  let K=null;
  for(let i=0;i<A.length;i++)for(let j of links[i]){
   if(!K){let k=links[j].find(k=>near(A[i],A[k]));if(k!==undefined)K=[0,A[i],A[j],A[k]];}
   let key=[ind(A[i]),ind(A[j]),ind(Math.abs(A[i]-A[j]))].sort((a,b)=>a-b);
   uniq.set(key.join(),key);triangle.push([A[i],A[j]]);
  }
  out.push({p,d,A,V,K,t:triangle.length,T:[...uniq.values()]});
 }
 return out;
}
function nae(C,cap=30000){
 const n=C.V.length, T=C.T;let nodes=0;
 if(T.some(t=>t[0]===t[2]))return {state:'NO_DIRECTION'};
 function go(a){
  if(++nodes>cap)return null;
  let changed=true;
  while(changed){changed=false;
   for(let q of T){
    const L=[...new Set(q)], un=L.filter(i=>a[i]<0), col=L.filter(i=>a[i]>=0).map(i=>a[i]);
    if(col.includes(0)&&col.includes(1))continue;
    if(!un.length)return false;
    if(un.length===1){a[un[0]]=1-col[0];changed=true;}
   }
  }
  const score=new Int32Array(n);
  for(let q of T){let c=q.map(i=>a[i]);if(c.includes(0)&&c.includes(1))continue;for(let i of q)if(a[i]<0)score[i]++;}
  let x=0;for(let i=1;i<n;i++)if(score[i]>score[x])x=i;
  if(!score[x])return a.map(i=>Math.max(0,i));
  for(let i=0;i<2;i++){let b=a.slice();b[x]=i;let r=go(b);if(r!==false)return r;}
  return false;
 }
 let ini=Array(n).fill(-1);ini[0]=0;
 let r=go(ini);return {state:r===null?'TIME':r===false?'NO_DIRECTION':'COLOURED',r,nodes};
}

function vertex(C,cap=20000){
 let n=C.p, N=Array.from({length:n},(_,i)=>C.A.map(x=>(i+x)%n)), col=Array(n).fill(-1), sat=Array(n).fill(0), pc=x=>x.toString(2).replaceAll('0','').length,nodes=0;
 function go(left,used){
  if(++nodes>cap)return null;if(!left)return col.slice();
  let v=-1, max=-1;for(let i=0;i<n;i++)if(col[i]<0){let s=pc(sat[i]);if(s>max){v=i;max=s;}}
  if(max>=5)return false;
  for(let k=0;k<Math.min(5,used+1);k++)if(!(sat[v]>>k&1)){
   col[v]=k;let changed=[];
   for(let w of N[v])if(col[w]<0&&!(sat[w]>>k&1)){sat[w]|=1<<k;changed.push(w)}
   let R=go(left-1,Math.max(used,k+1));
   for(let w of changed)sat[w]^=1<<k;col[v]=-1;
   if(R!==false)return R;
  }return false;
 }
 let r=go(n,0);if(Array.isArray(r))for(let v=0;v<n;v++)for(let w of N[v])if(r[v]===r[w])throw Error('vertex witness');
 return {r,nodes,state:Array.isArray(r)?'FIVE_COLOURED':r===null?'TIME':'NO_FIVE'};
}

function ordinary(C,steps=4000){
 const {p,A}=C,S=new Set(A);let z=p*C.d+315451;const rnd=(n)=>(z=(Math.imul(z,1664525)+1013904223)|0,(z>>>0)%n);
 const E=[],X=Array.from({length:p},()=>new Int32Array(p).fill(-1));
 for(let x=0;x<p;x++)for(let y=x+1;y<p;y++)if(S.has(y-x)){X[x][y]=X[y][x]=E.length;E.push([x,y]);}
 const T=[], at=E.map(()=>[]);for(let i=0;i<E.length;i++){let [x,y]=E[i];for(let z=y+1;z<p;z++)if(X[x][z]>=0&&X[y][z]>=0){
   let q=[i,X[x][z],X[y][z]];for(let j of q)at[j].push(T.length);T.push(q);
 }}
 let col=E.map(()=>rnd(7)%2), count=T.map(q=>q.reduce((s,j)=>s+col[j],0)), mono=k=>k===0||k===3;
 let bag=[], pos=new Int32Array(T.length).fill(-1);
 function add(k){pos[k]=bag.length;bag.push(k)}
 function del(k){let i=pos[k],j=bag.pop();if(i<bag.length){bag[i]=j;pos[j]=i}pos[k]=-1}
 for(let i=0;i<T.length;i++)if(mono(count[i]))add(i);
 let best=bag.length,i=0;
 while(i<steps&&bag.length){
  let q=T[bag[rnd(bag.length)]], x=q[0], cost=Infinity;
  for(let j of q){
   let flip=1-2*col[j],c=0;
   for(let k of at[j])c+=Number(mono(count[k]+flip))-Number(mono(count[k]));
   c=c*5+rnd(5);
   if(c<cost){x=j;cost=c;}
  }
  if(rnd(12)<2)x=q[rnd(3)];
  let delta=1-2*col[x];col[x]^=1;
  for(let j of at[x]){
   let b=mono(count[j]);count[j]+=delta;let a=mono(count[j]);
   if(a&&!b)add(j);if(b&&!a)del(j);
  }
  best=Math.min(best,bag.length);i++;
 }
 if(!bag.length)for(let q of T)if(mono(q.reduce((s,j)=>s+col[j],0)))throw Error('invalid');
 return {best,u:i,edges:E.length,triangles:T.length,witness:best?null:col.join('')};
}

function adaptive(C,steps=4000){
 const {p,A}=C,S=new Set(A);let z=p*C.d+225671;const rnd=(n)=>(z=(Math.imul(z,1664525)+1013904223)|0,(z>>>0)%n);
 const E=[],X=Array.from({length:p},()=>new Int32Array(p).fill(-1));
 for(let x=0;x<p;x++)for(let y=x+1;y<p;y++)if(S.has(y-x)){X[x][y]=X[y][x]=E.length;E.push([x,y]);}
 const T=[], at=E.map(()=>[]);for(let i=0;i<E.length;i++){let [x,y]=E[i];for(let z=y+1;z<p;z++)if(X[x][z]>=0&&X[y][z]>=0){
   let q=[i,X[x][z],X[y][z]];for(let j of q)at[j].push(T.length);T.push(q);
 }}
 let col=E.map(()=>rnd(7)%2), count=T.map(q=>q.reduce((s,j)=>s+col[j],0)), mono=k=>k===0||k===3;
 let bag=[], pos=new Int32Array(T.length).fill(-1);
 function add(k){pos[k]=bag.length;bag.push(k)}
 function del(k){let i=pos[k],j=bag.pop();if(i<bag.length){bag[i]=j;pos[j]=i}pos[k]=-1}
 for(let i=0;i<T.length;i++)if(mono(count[i]))add(i);
 let best=bag.length,i=0;
 while(i<steps&&bag.length){
  let q=T[bag[rnd(bag.length)]], x=q[0], cost=Infinity;
  for(let j of q){
   let flip=1-2*col[j],c=0;
   for(let k of at[j])c+=Number(mono(count[k]+flip))-Number(mono(count[k]));
   c=c*5+rnd(5);
   if(c<cost){x=j;cost=c;}
  }
  if(rnd(10)<3)x=q[rnd(3)];
  let delta=1-2*col[x];col[x]^=1;
  for(let j of at[x]){
   let b=mono(count[j]);count[j]+=delta;let a=mono(count[j]);
   if(a&&!b)add(j);if(b&&!a)del(j);
  }
  best=Math.min(best,bag.length);i++;
 }
 if(!bag.length)for(let q of T)if(mono(q.reduce((s,j)=>s+col[j],0)))throw Error('invalid');
 return {best,u:i,edges:E.length,triangles:T.length,witness:best?null:col.join('')};
}

function verify(all,dir,ordinary){
 let noK=0, K=0, noT=0, dirN=0, ordN=0;
 const directions=new Map(dir.map(t=>[t.p+','+t.d,t]));
 const ord=new Map(ordinary.map(t=>[t.p+','+t.d,t]));
 for(let C of all){
  let P=new Set(C.A),n=C.p, link=(i,j)=>P.has((i-j+n)%n), t=0,k=false;
  for(let i=0;i<C.A.length;i++)for(let j=i+1;j<C.A.length;j++)if(link(C.A[i],C.A[j])){
   t++;
   if(!k)for(let l=j+1;l<C.A.length;l++)if(link(C.A[i],C.A[l])&&link(C.A[j],C.A[l])){k=true;break;}
  }
  if(k!==!!C.K||t!==C.t)throw Error('graph census');
  if(k){let Q=C.K;for(let i=0;i<Q.length;i++)for(let j=0;j<i;j++)if(!link(Q[i],Q[j]))throw Error('bad K4');K++;continue;}
  noK++;if(!t){noT++;continue;}
  let x=directions.get(C.p+','+C.d);if(x.state==='COLOURED'){
   let color=new Map(C.V.map((s,i)=>[s,x.r[i]])), c=i=>color.get(Math.min(i,n-i));
   for(let a of C.A)for(let b of C.A)if(link(a,b)&&c(a)===c(b)&&c(b)===c(Math.abs(a-b)))throw Error('direction witness');
   dirN++;
  }else if(ord.get(C.p+','+C.d)?.witness){
   let X=Array.from({length:n},()=>new Int8Array(n).fill(-1)), s=ord.get(C.p+','+C.d).witness,o=0;
   for(let x=0;x<n;x++)for(let y=x+1;y<n;y++)if(link(x,y)){X[x][y]=X[y][x]=Number(s[o++]);}
   if(o!==s.length)throw Error('edge count');
   for(let x=0;x<n;x++)for(let y=x+1;y<n;y++)if(X[x][y]>=0)for(let z=y+1;z<n;z++)if(X[x][y]===X[y][z]&&X[y][z]===X[x][z])throw Error('ordinary witness');
   ordN++;
  }
 }return {noK,K,noT,dirN,ordN,residual:noK-noT-dirN-ordN};
}

const all=census(), rem=all.filter(x=>!x.K&&x.t);
const directions=rem.map(x=>({p:x.p,d:x.d,...nae(x)}));
const hard=new Set(directions.filter(x=>x.state!=='COLOURED').map(x=>x.p+','+x.d));
const V=rem.filter(x=>hard.has(x.p+','+x.d));
const vertices=V.map(x=>({p:x.p,d:x.d,...vertex(x)}));
const ordinary1=V.map(x=>({p:x.p,d:x.d,...ordinary(x)}));
const retry=new Set(ordinary1.filter(x=>x.best).map(x=>x.p+','+x.d));
const retryResults=V.filter(x=>retry.has(x.p+','+x.d)).map(x=>({p:x.p,d:x.d,...adaptive(x,12000)}));
const verification=verify(all,directions,[...ordinary1,...retryResults.filter(x=>x.witness)]);
console.log(JSON.stringify({scoped:all.length,directions,vertices,ordinary1,retryResults,verification},null,2));
