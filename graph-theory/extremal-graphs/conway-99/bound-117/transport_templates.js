'use strict';
const fs=require('node:fs');
const L=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8]];
const set=a=>a.reduce((s,x)=>s|1<<x,0);
const idx=new Map(L.map((x,i)=>[set(x),i]));
const pos=x=>[Math.floor(x/3),x%3];
const adj=(x,y)=>x!==y&&(pos(x)[0]===pos(y)[0]||pos(x)[1]===pos(y)[1]);
const independent=new Set();for(let x=0;x<9;x++)for(let y=x+1;y<9;y++)for(let z=y+1;z<9;z++)if(!adj(x,y)&&!adj(x,z)&&!adj(y,z))independent.add(set([x,y,z]));
const red=(a,b)=>L.map((_,i)=>i<3?i<a:i-3<b);
const masks=(a,b)=>{
 const r=red(a,b);
 return {r, rr:Array.from({length:9},(_,i)=>r[pos(i)[0]]&&r[3+pos(i)[1]]),a,b};
};
function* perms(a=[],seen=0){if(a.length===9){yield a;return;}for(let i=0;i<9;i++)if(!(seen>>i&1))yield* perms([...a,i],seen|1<<i);}
const inv=p=>p.map((_,i)=>p.indexOf(i));
const types=[[1,1],[1,2],[1,3],[2,2],[2,3],[3,3]].map(x=>masks(...x));
const max={};for(const A of types)for(const B of types)max[[A.a,A.b,B.a,B.b].join('')]=[];
for(const p of perms()){
 const q=inv(p),P=L.map(l=>set(l.map(x=>p[x]))),Q=L.map(l=>set(l.map(x=>q[x]))),D=P.map(x=>idx.get(x)??-1),E=Q.map(x=>idx.get(x)??-1),t=D.filter(x=>x>=0).length;
 for(const A of types)for(const B of types){
  if(A.r.some((v,i)=>v&&D[i]<0&&!independent.has(P[i]))||B.r.some((v,i)=>v&&E[i]<0&&!independent.has(Q[i])))continue;
  const extended=D.map((j,i)=>j>=0&&(A.r[i]||B.r[j]));
  const n=extended.filter(Boolean).length;
  if((t===6&&n>=3&&extended.slice(0,3).some(Boolean)&&extended.slice(3).some(Boolean))||n>=4)continue;
  const valid=(r,s,F,k)=>{const [a,b]=pos(k);return [a,b+3].every(j=>!s[j]||(F[j]>=0&&r[F[j]]));};
  const av=A.rr.map((v,i)=>v&&valid(A.r,B.r,E,p[i])).filter(Boolean).length;
  const bv=B.rr.map((v,i)=>v&&valid(B.r,A.r,D,q[i])).filter(Boolean).length;
  const k=[A.a,A.b,B.a,B.b].join(''),M=max[k];
  if(!M.some(([x,y])=>x>=av&&y>=bv)){max[k]=M.filter(([x,y])=>!(av>=x&&bv>=y));max[k].push([av,bv]);}
 }
}
console.log(JSON.stringify(max));
