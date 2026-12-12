const assert=require('node:assert/strict');
let sig=[[0,0,0]];
for(let i=0;i<3;i++){
  for(let j=0;j<3;j++)if(i!==j){let a=[0,0,0];a[i]=1;a[j]=-1;sig.push(a);}
  let a=[1,1,1];a[i]=-2;sig.push(a);
}
const add=(a,b)=>a.map((x,i)=>x+b[i]), scale=(a,k)=>a.map(x=>k*x);
const sum=A=>A.reduce(add,[0,0,0]),key=a=>a.join(','),zero=a=>a.every(x=>x===0);
function canRow(a,b,c){
  const want=add(scale(a,-4),scale(add(b,c),-1)),n=a.map(x=>2*(1-x));
  const ranges=n.map(x=>[Math.max(0,x-4),Math.min(4,x)]);
  for(let x=ranges[0][0];x<=ranges[0][1];x++)
    for(let y=ranges[1][0];y<=ranges[1][1];y++)
      for(let z=ranges[2][0];z<=ranges[2][1];z++)
        if(want[0]===n[0]-y-z&&want[1]===n[1]-x-(n[2]-z)&&want[2]===n[2]-(n[0]-x)-(n[1]-y))return true;
  return false;
}
let candidates=[], zeroes=0;
for(const a of sig)for(const b of sig)for(const c of sig)for(const d of sig){
  const W=[a,b,c,d]; if(!zero(sum(W)))continue;zeroes++;
  if(!W.every((w,i)=>canRow(w,W[(i+1)%4],W[(i+3)%4])))continue;
  const norms=[0,1,2].map(j=>W.reduce((s,w)=>s+w[j]**2,0));
  candidates.push({norms,b0:add(a,b),b1:add(a,d)});
}
const map=new Map();
for(const u of candidates){const k=key(u.b0);if(!map.has(k))map.set(k,[]);map.get(k).push(u);}
let windows=0, passing=0;
for(const x of candidates)
  for(const y of map.get(key(scale(x.b0,-1)))??[])
    for(const z of map.get(key(scale(x.b1,-1)))??[]){
      if(!zero(add(y.b1,z.b1)))continue;windows++;
      if(sum([x.norms,y.norms,z.norms]).every(x=>x===12))passing++;
    }
assert.deepEqual([zeroes,candidates.length,windows,passing],[415,247,16021,0]);
console.log({zeroes, squares:candidates.length, windows, passing});
