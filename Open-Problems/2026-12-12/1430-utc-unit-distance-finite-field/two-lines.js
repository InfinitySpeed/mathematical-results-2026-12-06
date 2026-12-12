
const p=19,N=p*p;
const mod=x=>(x+p*p)%p;
const xy=id=>[Math.floor(id/p),id%p];
const id=(f,x)=>x*p+mod(f-x);
const D=[];for(let x=0;x<p;x++)for(let y=0;y<p;y++)if((x*x+y*y)%p===1)D.push([x,y]);
const freq=Array.from({length:p},(_,j)=>D.filter(([x,y])=>mod(x+y)===j).length);
if(freq[0]!==0||freq.filter(t=>t===2).length!==10||freq.some(t=>t!==0&&t!==2))throw Error('wrong fiber multiplicity');
const forbidden=new Set(D.map(([x,y])=>mod(x+y)));
const S=[0,3,8,11];if(S.some((x,i)=>S.slice(0,i).some(y=>forbidden.has(mod(x-y)))))throw Error('invalid stripe');
const allowed=[...Array(p).keys()].filter(j=>j&&!forbidden.has(j));
const Adj=Array.from({length:N},(_,z)=>{let [x,y]=xy(z);return D.map(([u,v])=>mod(x+u)*p+mod(y+v));});
const HS=Array.from({length:p},(_,x)=>Array.from({length:p-x-1},(_,i)=>[x,x+i+1])).flat();
const NS=Array.from({length:9},(_,i)=>[0,i+1]);
const rep=[], global={cases:0, masks:0, max:0, maxEx:0, winning:null};
function exact(k,A,B,mul){
 const baseA=Array.from({length:p},(_,x)=>id(0,x)).filter(x=>!A.includes(Math.floor(x/p)));
 const baseB=Array.from({length:p},(_,x)=>id(k,x)).filter(x=>!B.includes(Math.floor(x/p)));
 const part=Array(N).fill(0);
 for(const x of baseA)part[x]=1;for(const x of baseB)part[x]=1;
 const P=allowed.filter(c=>c!==k&&!forbidden.has(mod(c-k)));
 const color=new Map();
 for(const x of P){if(color.has(x))continue;color.set(x,0);const Q=[x];
  for(let i=0;i<Q.length;i++)for(const y of P)if(forbidden.has(mod(Q[i]-y))){
   if(color.has(y)){if(color.get(y)===color.get(Q[i]))throw Error('not bipartite');}
   else{color.set(y,1-color.get(Q[i]));Q.push(y);}
  }
 }
 const left=[],right=[],exc=[];
 for(let f=1;f<p;f++){
  if(f===k)continue;const hole=Array.from({length:p},(_,x)=>id(f,x));
  if(!color.has(f)){
   const v=hole.filter(z=>Adj[z].every(x=>!part[x]));
   if(v.length>1)throw Error('exception uniqueness');exc.push(...v);
  }else if(color.get(f)===0)left.push(...hole);else right.push(...hole);
 }
 global.maxEx=Math.max(global.maxEx,exc.length);global.cases++;
 const U=new Set(right);
 let local=0,localWitness=null;
 for(let s=0;s<1<<exc.length;s++){
  const E=exc.filter((_,i)=>s>>i&1);
  if(E.some((v,i)=>E.slice(0,i).some(w=>Adj[v].includes(w))))continue;
  global.masks++;
  const banned=new Set(E.flatMap(a=>Adj[a]));
  const match=new Map();let count=0;
  function dfs(v,seen){for(const z of Adj[v])if(U.has(z)&&!banned.has(z)&&!seen.has(z)){
   seen.add(z);if(!match.has(z)||dfs(match.get(z),seen)){match.set(z,v);return true;}
  }return false;}
  let available=right.filter(v=>!banned.has(v)).length;
  for(const z of left)if(!banned.has(z)){available++;count+=dfs(z,new Set());}
  const answer=baseA.length+baseB.length+E.length+available-count;
  if(answer>local){local=answer;localWitness=E;}
 }
 if(local>global.max){global.max=local;global.winning={k,A,B,localWitness};}
 return local;
}
for(const k of allowed){
 let modes=[exact(k,[],[]),0,0,0];
 for(const a of NS){modes[1]=Math.max(modes[1],exact(k,a,[]));modes[2]=Math.max(modes[2],exact(k,[],a));
  for(const b of HS)modes[3]=Math.max(modes[3],exact(k,a,b));
 }
 rep.push([k,modes]);
}
console.log(JSON.stringify({rep,global}));
