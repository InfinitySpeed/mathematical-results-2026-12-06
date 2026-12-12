
function seq(n){return Array.from({length:n},(_,i)=>i)}
function partitions(t,hi=t){if(!t)return [[]];let p=[];for(let i=Math.min(hi,t);i>0;i--)for(let q of partitions(t-i,i))p.push([i,...q]);return p;}
function catalog(n){
 const A=seq(n).map(()=>Array(n).fill(-1)),rb=Array(n).fill(0),cb=Array(n).fill(0),top=(1<<n)-1;
 for(let i=0;i<n;i++){A[0][i]=i;A[i][0]=i;rb[i]|=1<<i;cb[i]|=1<<i;}rb[0]=cb[0]=top;
 const profiles=partitions(n-1).map(p=>({p,N:0,w:null}));let squares=0;
 function trial(x){const cnt=x.p.slice(),f=Array(n).fill(-1);function go(r,mask){
  if(r===n){for(let j=0;j<n;j++){let v=j, seen=0;while(v>=0){if(seen>>v&1)return false;seen|=1<<v;v=f[v];}}return true;}
  for(let j=0;j<n;j++)if(!(mask>>j&1)){const v=A[r][j];if(!(cnt[v]>0))continue;
    cnt[v]--;f[j]=v;if(go(r+1,mask|1<<j))return true;f[j]=-1;cnt[v]++;
  }return false;
 }
 if(go(1,0)){x.N++;x.w??={A:A.map(r=>r.slice()),f:f.slice()};}}
 function rec(r,c){if(r===n){squares++;for(let p of profiles)trial(p);return;}let mask=top&~(rb[r]|cb[c]);while(mask){const b=mask&-mask;mask^=b;const i=31-Math.clz32(b);rb[r]|=b;cb[c]|=b;A[r][c]=i;if(c===n-1)rec(r+1,1);else rec(r,c+1);rb[r]^=b;cb[c]^=b;}}
 rec(1,1);return {n,squares,profiles:profiles.map(x=>[x.p,x.N]),witnesses:profiles.map(x=>x.w)};
}

function smallSeven(){
function seq(n){return Array.from({length:n},(_,i)=>i)}
function partitions(t,hi=t){if(!t)return [[]];let p=[];for(let i=Math.min(hi,t);i>0;i--)for(let q of partitions(t-i,i))p.push([i,...q]);return p;}
function catalog(n){
 const A=seq(n).map(()=>Array(n).fill(-1)),rb=Array(n).fill(0),cb=Array(n).fill(0),top=(1<<n)-1;
 for(let i=0;i<n;i++){A[0][i]=i;A[i][0]=i;rb[i]|=1<<i;cb[i]|=1<<i;}rb[0]=cb[0]=top;
 const profiles=partitions(n-1).filter(p=>p.length<=3).map(p=>({p,N:0,w:null}));let squares=0;
 function trial(x){const cnt=x.p.slice(),f=Array(n).fill(-1);function go(r,mask){
  if(r===n){for(let j=0;j<n;j++){let v=j, seen=0;while(v>=0){if(seen>>v&1)return false;seen|=1<<v;v=f[v];}}return true;}
  for(let j=0;j<n;j++)if(!(mask>>j&1)){const v=A[r][j];if(!(cnt[v]>0))continue;
    cnt[v]--;f[j]=v;if(go(r+1,mask|1<<j))return true;f[j]=-1;cnt[v]++;
  }return false;
 }
 if(go(1,0)){x.N++;x.w??={A:A.map(r=>r.slice()),f:f.slice()};}}
 function rec(r,c){if(profiles.every(p=>p.N))return;if(r===n){squares++;for(let p of profiles)trial(p);return;}let mask=top&~(rb[r]|cb[c]);while(mask){const b=mask&-mask;mask^=b;const i=31-Math.clz32(b);rb[r]|=b;cb[c]|=b;A[r][c]=i;if(c===n-1)rec(r+1,1);else rec(r,c+1);rb[r]^=b;cb[c]^=b;}}
 rec(1,1);return {n,squares,profiles:profiles.map(x=>[x.p,x.N]),witnesses:profiles.map(x=>x.w)};
}
return catalog(7);
}

function assert(x){if(!x)throw Error('assert');}
function matching(rows,cols,edge){let match=new Map();function aug(r,seen){for(let c of cols)if(edge(r,c)&&!seen.has(c)){seen.add(c);if(!match.has(c)||aug(match.get(c),seen)){match.set(c,r);return true;}}return false;}for(let r of rows)assert(aug(r,new Set()));return match;}
function tree(p,n){let deg=Array(n).fill(1),code=[];for(let i=0;i<p.length;i++){deg[i]+=p[i]-(i===0?1:0);for(let j=0;j<p[i]-(i===0?1:0);j++)code.push(i);}
const A=seq(n).map(()=>[]);function add(i,j){A[i].push(j);A[j].push(i);}
for(let i of code){let z=deg.findIndex(x=>x===1);assert(z>=0&&z!==i);add(i,z);deg[z]=0;deg[i]--;}
let ij=seq(n).filter(i=>deg[i]===1);assert(ij.length===2);add(...ij);let parent=Array(n).fill(-1),Q=[0];for(let z of Q)for(let w of A[z])if(w!==0&&w!==parent[z]){parent[w]=z;Q.push(w);}assert(Q.length===n);return parent;}
function schedule(p,n){const A=seq(n).map(()=>Array(n).fill(-1)),f=tree(p,n),wanted=Array(n).fill(-1);A[0]=seq(n);
for(let j=1;j<n;j++){A[j][j]=f[j];wanted[j]=f[j];}
for(let c=0;c<n;c++){let R=seq(n).filter(r=>!A[r].includes(c)),C=seq(n).filter(j=>A.every(row=>row[j]!==c));
 assert(R.length===C.length);
 for(let [j,r] of matching(R,C,(r,j)=>A[r][j]<0))A[r][j]=c;
}
return {A,f,wanted};}
function rank(vectors){let P=Array(32).fill(0),d=0;for(let a of vectors)while(a){let k=31-Math.clz32(a);if(P[k])a^=P[k];else{P[k]=a;d++;break;}}return d;}
let st=914161;function rand(){st=(Math.imul(st,1664525)+1013904223)>>>0;return st>>>9;}
function verifyOnline(S,n){
 const {A,f}=S,wanted=S.wanted??A.map((row,r)=>r===0?-1:row.find((v,j)=>f[j]===v&&j!==v));
 // Use a matching to recover marked rows from the witness (heads can repeat).
 const M=matching(seq(n).filter(j=>f[j]>=0),seq(n).slice(1),(j,r)=>A[r][j]===f[j]);
 const marks=Array(n).fill(-1);for(let [r,j] of M)marks[r]=f[j];
 for(let i=0;i<n;i++){assert(new Set(A[i]).size===n&&new Set(A.map(r=>r[i])).size===n);let j=i,seen=new Set();while(j>=0){assert(!seen.has(j));seen.add(j);j=f[j];}}
 const W=seq(n).map(i=>i?((1<<marks[i])|(rand()&((1<<n)-1))):0),B=seq(n).map(i=>1<<i);
 for(let j=0;j<20*n;j++){let i=rand()%n,k=rand()%n;if(i!==k)B[i]^=B[k];}
 const cols=seq(n).map(j=>seq(n).slice(1).map(i=>A[i][j]===marks[i]?W[i]:1<<A[i][j]));
 for(let C of cols)assert(rank(C)===n-1);
 const completion=matching(seq(n),seq(n),(j,k)=>rank([...cols[j],B[k]])===n);assert(completion.size===n);
 for(let [k,j] of completion)assert(rank([...cols[j],B[k]])===n);
}
function rankTwo(){let out=[];for(let p of [2,3,5,7]){
 let checks=0,need=0;
 for(let a=1;a<p;a++)for(let b=0;b<p;b++)for(let c=0;c<p;c++)for(let d=1;d<p;d++){checks++;if((a*d-b*c)%p===0){assert(b!==0&&c!==0);need++;}}
 out.push({p,checks,need});}
 return out;}
const rows=[2,3,4,5,6].map(catalog).concat(smallSeven()),schedules=[];for(let row of rows) for(let w of row.witnesses)if(w){for(let j=0;j<16;j++)verifyOnline(w,row.n);}
for(let n=4;n<=22;n++){let profiles=partitions(n-1).filter(p=>p.length>=3&&n>=4*p.length-4),cases=0;
 for(let p of profiles){const S=schedule(p,n);for(let j=0;j<4;j++){verifyOnline(S,n);cases++;}}
 schedules.push([n,profiles.length,cases]);}
console.log(JSON.stringify({small:rows.map(({witnesses,...q})=>q),schedules,rankTwo:rankTwo()}));