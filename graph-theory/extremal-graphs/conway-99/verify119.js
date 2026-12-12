'use strict';
// Independently assemble the inequality system and check the same exact proof.
const fs=require('node:fs'),path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,f),'utf8');
const ok=(b,msg)=>{if(!b)throw Error(msg);};
const profiles=read('axis-public.txt').trim().split(/\n/).map(x=>{
 const [e,m,...h]=x.trim().split(/\s+/).map(Number);
 return {e,m,h:h.slice(0,7),r:h[6],q:h[7],z:h[8],
         standard:e===11&&m===20&&h[6]===2,
         rare:h[0]+h[1]+h[3]+h[4]+h[5]};
});
const types=[]; for(let a=0;a<=3;a++)for(let b=a;b<=3;b++)types.push({a,b});
const one=(p)=>+!!p, weights=({a,b})=>a*b;
for(const p of profiles.filter(p=>p.r<=2)){
 ok(p.m>=4*p.e-24,'nonnegative slack');
 ok(p.standard || 11-p.e+p.m-4*p.e+24>=2,'nonstandard spending');
}
const data=JSON.parse(read('endpoint119.json'));ok(Object.keys(data).length===217,'root count');
const gcd=(a,b)=>{while(b){[a,b]=[b,a%b]}return a;};
let leafCount=0, splitCount=0;
function checkRoot(b,f){
 const acc=profiles.filter(p=>p.r<=2&&2*p.rare<=b-1);
 const vec=(fn,gn)=>acc.map(fn).concat(types.map(gn));
 const nil=()=>0;
 const row=[],rhs=[];
 const add=(a,x,eq=false)=>{row.push(a);rhs.push(x);if(eq){row.push(a.map(v=>-v));rhs.push(-x);}};
 add(vec(()=>1,nil),99,true);
 add(vec(p=>p.e,nil),1080,true);
 add(vec(p=>p.m-4*p.e+24,nil),54);
 add(vec(nil,()=>1),120,true);
 add(vec(p=>one(!p.standard),nil),b,true);
 add(vec(p=>-2*p.r,t=>t.a+t.b),0,true);
 add(vec(p=>-one(p.r===2),weights),0,true);
 add(vec(p=>-p.q,({a,b})=>a>0&&a+b>=3&&a<3? a*(3-b)+b*(3-a):0),0);
 add(vec(p=>-p.z,({a,b})=>a>0&&b<=2?(3-a)*(3-b):0),0);
 add(vec(p=>-one(p.standard),({a,b})=>a>=2?a*b:0),0);
 const correction=b>1&&2*Math.floor(Math.sqrt((b-1)/2))**2!==b-1;
 add(vec(p=>p.rare**2,nil),b*(b-1)/2-one(correction));
 add(vec(nil,({a,b})=>one(a===3&&b===3)),f,true);
 add(vec(p=>-one(p.standard),nil),-9*f);
 const width=row[0].length;
 const walk=(node)=>{
  ok(Array.isArray(node)&&node.length>0,'shape');
  if(typeof node[0]==='string'){
   ok(node.length===row.length,'leaf length');
   const rat=node.map(s=>{ok(typeof s==='string'&&/^\d+(?:\/\d+)?$/.test(s),'multiplier');const [a,d='1']=s.split('/').map(String);const B=BigInt(d);ok(B>0n,'denominator');return [BigInt(a),B];});
   const den=rat.reduce((L,[,d])=>L/gcd(L,d)*d,1n);
   const v=rat.map(([a,d])=>a*(den/d));
   const dot=fn=>v.reduce((sum,z,i)=>sum+z*BigInt(fn(i)),0n);
   ok(dot(i=>rhs[i])<0n,'right hand side must be negative');
   for(let j=0;j<width;j++)ok(dot(i=>row[i][j])>=0n,'left hand coefficients must be nonnegative');
   leafCount++;return;
  }
  ok(node.length===4,'split length');
  const [j,k,left,right]=node;
  ok(Number.isSafeInteger(j)&&j>=-8&&j<width&&Number.isSafeInteger(k),'split index or threshold');
  const unit=j>=0?1:j===-8?1:3;
  const form=j>=0?row[0].map((_,i)=>one(i===j)):j===-8?vec(p=>one(p.r===2),nil):vec(p=>p.h[-j-1],nil);
  splitCount++;
  add(form,unit*k);walk(left);row.pop();rhs.pop();
  add(form.map(x=>-x),-unit*(k+1));walk(right);row.pop();rhs.pop();
 };
 walk(data[b+','+f]);
}
for(let b=1;b<=31;b++)for(let f=0;f<=6;f++)checkRoot(b,f);
ok(leafCount===545&&splitCount===328,'unexpected proof size');
console.log(`${leafCount} exact rational leaves, ${splitCount} integer splits, 217 root cases`);
