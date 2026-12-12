'use strict';
const fs=require('node:fs'),path=require('node:path');
const r=JSON.parse(fs.readFileSync(path.join(__dirname,'../bound-118/geo-g119-s108.json'),'utf8'));
const slope=new Map([[2,18n],[3,-18n],[4,-108n],[5,2n],[6,-2n]]);
if(Object.keys(r).length!==448)throw Error('wrong odd certificate size');
for(const [k,z]of Object.entries(r)){
 let U=0n,V=1n;
 for(const [i,t]of z)if(slope.has(i)){
  const [a,d='1']=t.split('/');
  U=U*BigInt(d)+BigInt(a)*slope.get(i)*V;
  V*=BigInt(d);
 }
 if(V<=0n||U>0n)throw Error(k+' positive odd-interval slope');
}
console.log('Odd half-line from 119: 448 nonpositive slopes');
