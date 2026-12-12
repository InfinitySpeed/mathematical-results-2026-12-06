
const p=43,h=21,N=1<<h,ALL=N-1;
function dist(a,b){let d=Math.abs(a-b);return Math.min(d,p-d)}
function mask(V){let m=0;for(let i=1;i<V.length;i++)for(let j=0;j<i;j++)m|=1<<(dist(V[i],V[j])-1);return m}
function subsets(n,k,f,V=[],lo=0){if(!k){f(V);return}for(let a=lo;a<=n-k;a++){V.push(a);subsets(n,k-1,f,V,a+1);V.pop();}}
let rooted=new Uint32Array(N),centred=new Uint32Array(N);
subsets(42,4,V=>rooted[mask([0,...V.map(x=>x+1)])]++);
subsets(p,5,V=>{if(V.reduce((a,b)=>a+b,0)%p===0)centred[mask(V)]++;});
let popul=0,orbits=0;
for(let m=0;m<N;m++){if(rooted[m]!==5*centred[m])throw Error("orbit count");if(centred[m])popul++;orbits+=centred[m];}
function zeta(B){let A=B.slice();for(let s=1;s<N;s*=2)for(let i=0;i<N;i+=s*2)for(let j=i+s;j<i+2*s;j++)A[j]+=A[j-s];return A}
let z=zeta(centred),pc=new Uint8Array(N);
for(let m=1;m<N;m++)pc[m]=pc[m>>1]+(m&1);
let hist=[],byDegree=Array.from({length:11},()=>[]),near=[],oneSide=[],mins=Array(11).fill(Infinity);
for(let m=0;m<N;m++){
 let a=z[m],b=z[ALL^m],tot=a+b,k=Math.min(pc[m],h-pc[m]);
 hist[tot]=(hist[tot]||0)+1;byDegree[k][tot]=(byDegree[k][tot]||0)+1;mins[k]=Math.min(tot,mins[k]);
 if(tot<=6)near.push({m,a,b,k});
 if(!a||!b)oneSide.push({m,a,b,k});
}
function transform(m,g){let t=0;for(let d=1;d<=h;d++)if(m>>(d-1)&1)t|=1<<(dist((g*d)%p,0)-1);return t}
function rep(m){let best=m;for(let g=1;g<=h;g++){let t=transform(m,g);best=Math.min(best,t,ALL^t);}return best}
for(let x of near){x.rep=rep(x.m);x.stabilizer=Array.from({length:h},(_,i)=>i+1).filter(g=>transform(x.m,g)===x.m).length;}
function literal(m){
 let a=0,b=0;subsets(p,5,V=>{
 let first=!!(m>>(dist(V[0],V[1])-1)&1),yes=true;
 for(let i=1;i<5;i++)for(let j=0;j<i;j++)if(!!(m>>(dist(V[i],V[j])-1)&1)!==first)yes=false;
 if(yes){if(first)a++;else b++;}
 });return [a,b]
}
let reps=[...new Map(near.filter(x=>x.m===x.rep).map(x=>[x.rep,x])).values()];
for(let x of reps){let [a,b]=literal(x.m);if(a!==43*x.a||b!==43*x.b)throw Error("literal");}
let exoo=[1,2,7,10,12,13,14,16,18,20,21].reduce((m,d)=>m|(1<<(d-1)),0);
let vals={popul,orbits,mins,histHead:Array.from({length:30},(_,i)=>hist[i]||0),
 degreeHead:byDegree.map(t=>Array.from({length:15},(_,i)=>t[i]||0)),
 oneSideCount:oneSide.length,oneSideMin:oneSide.reduce((v,x)=>Math.min(v,x.a+x.b),Infinity),reps,exooRep:rep(exoo),exooCounts:[z[exoo],z[ALL^exoo]]}; 

function support(m){return Array.from({length:21},(_,i)=>i+1).filter(d=>m>>(d-1)&1)}
let g3=Array.from({length:h},(_,i)=>i+2).find(g=>!([1,42].includes(g))&&[1,42].includes(g**3%43));
let g7=Array.from({length:h},(_,i)=>i+2).find(g=>!([1,42].includes(g))&&[1,42].includes(g**7%43));
const sym=[[3,g3],[7,g7],[21,null]].map(([o,g])=>{
 let count=0,min=Infinity,at=0;
 for(let m=0;m<N;m++){
  if(g===null?(m!==0&&m!==ALL):transform(m,g)!==m)continue;
  const t=z[m]+z[m^ALL];if(t%o)throw Error('multiplier divisibility');
  count++;if(t<min){min=t;at=0}if(t===min)at++;
 }
 return {o,g,count,min,at}
});
let centeredOpt=[];
subsets(p,5,V=>{if(V.reduce((a,b)=>a+b,0)%p!==0)return;let r=mask(V);if((r&exoo)===r)centeredOpt.push([...V]);});
let gapOrbit=near.filter(x=>x.a+x.b===1).every(x=>x.rep===76281);
let optSummary=reps.map(x=>({...x,lengths:support(x.m)}));
let thresholds=Array.from({length:11},(_,k)=>{let mh=byDegree[k];return mh.reduce((s,n,i)=>s+(i<=14?n:0),0)});
Object.assign(vals,{sym,optSummary,centeredOpt,gapOrbit,thresholds});

console.log(JSON.stringify(vals,null,2));
