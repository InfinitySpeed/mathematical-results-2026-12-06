
function choose(n,k){if(k<0||k>n)return 0;let r=1;for(let i=1;i<=k;i++)r=r*(n-i+1)/i;return r;}
function census(n,w){
 const N=n*w, adj=Array(N).fill(0);
 for(let y=0;y<w;y++)for(let x=0;x<n;x++){
  const i=y*n+x;
  for(const [a,b] of [[x-1,y],[x+1,y],[x,y-1],[x,y+1]])if(a>=0&&a<n&&b>=0&&b<w)adj[i]|=1<<(b*n+a);
 }
 const left=Array.from({length:w},(_,y)=>1<<(y*n)).reduce((a,b)=>a|b,0), right=left<<(n-1), all=(1<<N)-1;
 function isBlocked(closed){
  const o=all^closed;let bfs=o&left, frontier=bfs;
  while(frontier){
   if(bfs&right)return false;
   let m=0;while(frontier){const b=frontier&-frontier;frontier^=b;m|=adj[31-Math.clz32(b)];}
   frontier=m&o&~bfs;bfs|=frontier;
  }
  return true;
 }
 function count(k){let blocked=0;function run(i,k,s){if(k===0){blocked+=isBlocked(s);return;}for(let j=i;j<=N-k;j++)run(j+1,k-1,s|1<<j);}run(0,k,0);return blocked;}
 const a=count(w), d=count(w+1);
 const byrow=Array(w).fill(0);
 function duplicates(i,k,mask){if(k===0){if(!isBlocked(mask))return;
   const nclus=Array(w).fill(0);let q=mask;while(q){const b=q&-q;q^=b;nclus[Math.floor((31-Math.clz32(b))/n)]++;}
   if(nclus.filter(v=>v===2).length!==1||nclus.some(v=>!v||v>2))throw Error('missing row');
   byrow[nclus.indexOf(2)]++;return;}
  for(let j=i;j<=N-k;j++)duplicates(j+1,k-1,mask|1<<j);
 }
 duplicates(0,w+1);
 if(count(w-1)!==0)throw Error('minimum width');
 return [a,d-(N-w)*a,choose(N,w-1)+choose(N,w)+choose(N,w+1),byrow.map(v=>v-(n-1)*a)];
}
function translations(n,w){
 let A=0,B=0,C=0, J=-1, byrow=Array(w).fill(0);
 function add(target,x){const b=Math.max(0,n-Math.max(...x)+Math.min(...x));if(target==='A')A+=b;else if(target==='B'){B+=b;byrow[J]+=b;}else{C+=b;byrow[J]-=b;}}
 function step(profiles,k){
  if(k===w){add('A',profiles);return;}
  for(let d=-1;d<=1;d++)step(profiles.concat(profiles.at(-1)+d),k+1);
 }
 step([0],1);
 // Anchor x in the first non-doubled row. Track one or two x per row.
 for(let j=0;j<w;j++){
  J=j;const r=Array(w).fill(null), anchor=j===0?1:0;
  let scan=(i)=>{
   if(i===w){
    const R=r.flat();
    if(j===0||j===w-1){
     let a=r[j===0?1:w-2][0];
     for(let u=a-1;u<a+1;u++)for(let v=u+1;v<=a+1;v++)add('C',R.concat(u,v));
    }else{
     let a=r[j-1][0],b=r[j+1][0],lo=Math.max(a,b)-1,hi=Math.min(a,b)+1;
     for(let u=lo;u<hi;u++)for(let v=u+1;v<=hi;v++)add('C',R.concat(u,v));
     if(Math.abs(a-b)===3)add('B',R.concat(Math.min(a,b)+1,Math.min(a,b)+2));
    }return;
   }
   if(i===j){scan(i+1);return;}
   if(i===anchor){r[i]=[0];scan(i+1);return;}
   const prior=r[i-1]??r[i-2];
   const k=i===j+1?3:1;
   for(let d=-k;d<=k;d++){r[i]=[prior[0]+d];scan(i+1);}
  };scan(0);
 }
 return [A,B-C,byrow];
}
const cases=[[3,2],[4,2],[7,2],[4,3],[5,3],[6,3],[7,3],[5,4],[6,4],[7,4],[5,5],[6,5]];
let total=0;
for(const [n,w] of cases){
 const x=census(n,w),y=translations(n,w);if(x[0]!==y[0]||x[1]!==y[1]||x[3].some((c,i)=>c!==y[2][i]))throw Error(JSON.stringify({n,w,x,y}));total+=x[2];console.log(n,w,x.slice(0,2).join(' '),x[3]);
}
for(let w=2;w<=8;w++){
 const a=translations(w+2,w),b=translations(w+3,w);
 if(b[0]-a[0]!==3**(w-1)||b[1]-a[1]!==-(w+4)*3**(w-2))throw Error('slope '+w);
 for(let j=0;j<w;j++)if(b[2][j]-a[2][j]!==-(j===0||j===w-1?3**(w-1):3**(w-2)))throw Error('row slope '+w+','+j);
}
console.log('exact configurations',total);

