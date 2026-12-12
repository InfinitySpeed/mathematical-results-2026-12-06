'use strict';
// Seeds: Adam McKenna, DOI 10.5281/zenodo.23937655, github.com/mysticflounder/schur-538, CC BY 4.0.
const words=["1214532151415455221412131223442151413435231512441225413135322515141312233421314255522313123452214421513353131415524432213122432215151435332141216142453215141545512141216362141216145641516161626666141316564651614166626616161626666166616666666666666636616166666666666666666666666666666666666366666661666666161666666261666666266616666564656131416666261616156465416121412636121412156451415123542416121412335141515122342213122344255141313523151244122543213132255524131243322131415152235313145221442151325343141512443221312141225545141512354121","1214532151415455221412131223442151413435231512441225413135322515141312233421314255522313123452214421513353131415524432213122432215151435332141216142453215141546512141216362141216145241516161626666141316564651616666626616661626664166656666661666666636656666666366666666666666616666661666666366666661665666561654666261616166266614151524656135416666261516151425456121412636121412155451415123542416121412335341515122343233122344255541313533151244122543213132255524131243322131415152235313145221442151325343145512443221312141225545143512354121"];

function run(words){
 const out=[];
 function pairs(n,w){let z=0;for(let x=1;2*x<=n;x++)for(let y=x;y<=n-x;y++){z++;if(w[x]===w[y]&&w[x]===w[x+y])throw Error('seed violates '+[x,y]);}return z;}
 function blockers(w,u,c){
   const H=[];
   for(let x=1;x+u<=538;x++)if(w[x]===c&&w[x+u]===c)H.push([x,x+u]);
   for(let x=1;2*x<=u;x++)if(w[x]===c&&w[u-x]===c)H.push([x,u-x]);
   if(2*u<=538&&w[2*u]===c)H.push([2*u,2*u]);return H;
 }
 function exactPath(H){
   const F=new Set(H.filter(([a,b])=>a===b).map(([a])=>a)),A=new Map();
   for(const [a,b]of H)if(!F.has(a)&&!F.has(b)&&a!==b){if(!A.has(a))A.set(a,new Set());if(!A.has(b))A.set(b,new Set());A.get(a).add(b);A.get(b).add(a);}
   if([...A.values()].some(s=>s.size>2))throw Error('not path');
   const seen=new Set();let score=F.size;
   for(const [v,N]of A)if(N.size===1&&!seen.has(v)){
     const todo=[v];seen.add(v);
     for(const x of todo)for(const y of A.get(x))if(!seen.has(y)){seen.add(y);todo.push(y);}
     score+=Math.floor(todo.length/2);
   }
   if(seen.size!==A.size)throw Error('cycle');return score;
 }
 function coverLower(list){
  let ans=0;
  for(let c=1;c<=6;c++){
   const L=list.filter(x=>x.c===c);if(!L.length)continue;
   if(L.length===1){ans+=L[0].s;continue;}
   const H=L.flatMap(x=>x.H),F=new Set(H.filter(([a,b])=>a===b).map(([a])=>a));
   let E=H.filter(([a,b])=>!F.has(a)&&!F.has(b)),degree=new Map();
   for(const [a,b]of E){degree.set(a,(degree.get(a)||0)+1);degree.set(b,(degree.get(b)||0)+1);}
   const greed=B=>{const X=new Set(),m=[];for(const [a,b]of B)if(!X.has(a)&&!X.has(b)){X.add(a);X.add(b);m.push([a,b]);}return m.length;};
   const light=[...E].sort(([a,b],[d,e])=>degree.get(a)+degree.get(b)-degree.get(d)-degree.get(e));
   ans+=Math.max(...L.map(x=>x.s),F.size+Math.max(greed(E),greed([...E].reverse()),greed(light)));
  }return ans;
 }
 for(let sid=0;sid<words.length;sid++){
  const w=[0,...words[sid].split('').map(Number)];if(w.length!==539||new Set(w.slice(1)).size!==6)throw Error('seed');
  const controls=pairs(538,w);
  for(let c=1;c<=6;c++){
   const bad=[];for(let u=1;2*u<=539;u++)if(w[u]===c&&w[539-u]===c)bad.push([u,539-u]);
   const options=bad.map(P=>P.flatMap(u=>[1,2,3,4,5,6].filter(j=>j!==c).map(j=>{const H=blockers(w,u,j);return {u,c:j,H,s:exactPath(H)};})));
   const top=options.map((L,i)=>[Math.min(...L.map(x=>x.s)),i]).sort((a,b)=>b[0]-a[0]||a[1]-b[1]).slice(0,7);
   let b2=[0,[]],b3=[0,[]];
   for(let i=0;i<top.length;i++)for(let j=i+1;j<top.length;j++){
    const L=[top[i][1],top[j][1]];
    let m=Infinity;for(const a of options[L[0]])for(const b of options[L[1]])m=Math.min(m,coverLower([a,b]));
    if(m>b2[0])b2=[m,L];
    for(let k=j+1;k<top.length;k++){
     const K=[...L,top[k][1]];
     let mt=Infinity;for(const a of options[K[0]])for(const b of options[K[1]])for(const d of options[K[2]])mt=Math.min(mt,coverLower([a,b,d]));
     if(mt>b3[0])b3=[mt,K];
    }
   }
   out.push({seed:sid+1,colour:c,controls,B:bad.length,extra:[top[0][0],b2[0],b3[0]],chosen:[bad[top[0][1]],b2[1].map(i=>bad[i]),b3[1].map(i=>bad[i])]});
  }
 }
 return out;
}

function check(words,rec){
 function edges(w,u,j){
  let E=[];
  for(let i=1;i<=538;i++)if(w[i]===j)for(let k=i;k<=538;k++)if(w[k]===j&&(i+k===u||k-i===u))E.push([i,k]);
  if(2*u<=538&&w[2*u]===j)E.push([2*u,2*u]);return E;
 }
 function minCover(edges){
  const forced=new Set(edges.filter(e=>e[0]===e[1]).map(e=>e[0]));
  const raw=[...new Map(edges.filter(([u,v])=>!forced.has(u)&&!forced.has(v)).map(e=>[e.join(','),e])).values()];
  function solve(E){
   if(!E.length)return 0;
   let A=new Map();
   for(const [a,b]of E){if(!A.has(a))A.set(a,new Set());if(!A.has(b))A.set(b,new Set());A.get(a).add(b);A.get(b).add(a);}
   for(const [a,S]of A)if(S.size===1){const b=[...S][0];return 1+solve(E.filter(e=>!e.includes(b)));}
   const root=[...A.keys()][0],seen=new Set([root]),todo=[root];for(const u of todo)for(const v of A.get(u))if(!seen.has(v)){seen.add(v);todo.push(v);}
   if(seen.size<A.size)return solve(E.filter(e=>seen.has(e[0])))+solve(E.filter(e=>!seen.has(e[0])));
   if([...A.values()].every(s=>s.size===2))return Math.ceil(A.size/2);
   let [u,N]=[...A.entries()].sort((a,b)=>b[1].size-a[1].size)[0];
   return Math.min(1+solve(E.filter(e=>!e.includes(u))),N.size+solve(E.filter(e=>!N.has(e[0])&&!N.has(e[1]))));
  }
  return forced.size+solve(raw);
 }
 for(const r of rec){
  const w=[0,...words[r.seed-1].split('').map(Number)],c=r.colour;
  if(r.B!==w.slice(1,270).filter((x,i)=>x===c&&w[538-i]===c).length)throw Error('reflections');
  for(let t=0;t<3;t++){
   const K=t===0?[r.chosen[t]]:r.chosen[t];
   for(const [a,b]of K)if(a+b!==539||w[a]!==c||w[b]!==c)throw Error('bad selected pair');
   const O=K.map(P=>P.flatMap(u=>[1,2,3,4,5,6].filter(j=>j!==c).map(j=>[j,edges(w,u,j)])));
   const saved=new Map();
   const recu=(i,L)=>{
    if(i===O.length){
     let q=0;
     for(let j=1;j<=6;j++){
      const E=L.filter(o=>o[0]===j).flatMap(o=>o[1]);const key=E.map(e=>e.join(',')).join('|');
      if(!saved.has(key))saved.set(key,minCover(E));
      q+=saved.get(key);
     }
     if(q<r.extra[t])throw Error('lower certificate');return;
    }
    for(const o of O[i])recu(i+1,[...L,o]);
   };
   recu(0,[]);
  }
 }
 return '36 exact independent blocker checks';
}
const report=run(words);console.log(JSON.stringify(report,null,2));console.log(check(words,report));
