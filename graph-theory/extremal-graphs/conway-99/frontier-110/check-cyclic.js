"use strict";
const assert = require("node:assert/strict");
const L=[0,1,2], P=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
const part=(r,s,c)=>9*r+3*s+c;
const sites=Array.from({length:27},(_,i)=>i);
const row=x=>Math.floor(x/9), layer=x=>Math.floor(x/3)%3, col=x=>x%3;
function adj(x,y){
  if(x===y)return false;
  const r=row(x), s=layer(x), c=col(x), R=row(y), S=layer(y), C=col(y);
  return r===R?(s===S||c===C):s===S&&(c+s*r-C-s*R)%3===0;
}
const common=(x,y)=>sites.filter(z=>adj(x,z)&&adj(y,z));
const tip=(x,y)=>{const a=common(x,y);assert.equal(a.length,1);return a[0];};
function margin(x,y){assert(!adj(x,y));return 2-common(x,y).length;}
function tables(p){
  const choices=L.map((r)=>L.map(c=>part(r,p[r],c)));
  const A=choices[0].map(x=>choices[1].map(y=>margin(x,y)));
  const B=choices[0].map(x=>choices[2].map(z=>margin(x,z)));
  const C=choices[1].map(y=>choices[2].map(z=>margin(y,z)));
  const out=[], set=[];
  function go(q){
    if(q===9){
      if(B.concat(C).every(a=>a.every(x=>x===0)))out.push(set.map(x=>x.slice()));
      return;
    }
    const i=Math.floor(q/3),j=q%3;
    for(let m=0;m<8;m++){
      const l=L.filter(k=>m>>k&1);
      if(l.length!==A[i][j]||l.some(k=>!B[i][k]||!C[j][k]))continue;
      for(let k of l){B[i][k]--;C[j][k]--;set.push([choices[0][i],choices[1][j],choices[2][k]]);}
      go(q+1);
      for(let k of l){B[i][k]++;C[j][k]++;set.pop();}
    }
  }
  go(0);return out;
}
const data=P.map(tables);assert.deepEqual(data.map(x=>x.length),[2,2,2,2,2,2]);
function requirements(S,b,mode){
  const want=new Set([b]);
  for(let u of S)if(u!==b)for(let v of common(b,u)){
    if((mode&1)&&layer(v)===layer(u)&&layer(u)!==2)want.add(tip(v,u));
    if((mode&2)&&layer(v)===layer(b)&&layer(b)!==2)want.add(tip(v,u));
  }
  return [...want];
}
const count=(a,b)=>a.filter(z=>b.includes(z)).length;
function eligible(S,T){
  if(S===T||count(S,T)>1)return false;
  const safe=(S,T)=>T.every(z=>S.filter(w=>adj(w,z)).length+(1)<= (S.includes(z)?1:2));
  return safe(S,T)&&safe(T,S);
}
function fails(ext,mode){
  for(const S of ext)for(const b of S){
    const W=requirements(S,b,mode);
    if(W.length<2)continue;
    if(!ext.some(T=>eligible(S,T)&&W.every(x=>T.includes(x))))
      return {S,b,W};
  }
  return null;
}
const rejected=[0,0,0,0], examples={};
for(let m=0;m<64;m++){
 const ext=data.flatMap((a,k)=>a[m>>k&1]);
 assert.equal(ext.length,72);
 assert.equal(new Set(ext.map(x=>x.join(","))).size,72);
 for(let mode=1;mode<=3;mode++){
   const bad=fails(ext,mode);
   if(bad){rejected[mode]++;examples[mode]??={m,...bad};}
 }
}
assert.deepEqual(rejected,[0,63,63,64]);
console.log(JSON.stringify({marginTables:data.map(x=>x.length),extPatterns:64,rejected,examples}));
