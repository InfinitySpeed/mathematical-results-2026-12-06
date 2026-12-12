'use strict';
// Independently assemble and check the sparse Farkas certificates using BigInt.
const fs=require('node:fs'),path=require('node:path');
const root=__dirname, read=(f)=>fs.readFileSync(path.join(root,f),'utf8');
const ok=(b,msg)=>{if(!b)throw Error(msg);};
const tab=read('../frontier-110/axes_typed.txt').trim().split(/\n/).map(x=>{
 const v=x.trim().split(/\s+/).map(Number);
 return {e:v[0],m:v[1],h:v.slice(2,9),r:v[8],R:2*(v[2]+v[3]+v[5]+v[6]+v[7]),
   s:v[0]===11&&v[1]===20&&v[8]===2,all:v.slice(11,60),isol:v.slice(60,109)};
});
const kinds=[1,2,3,4,6],tag=(a,b)=>7*Math.min(a,b)+Math.max(a,b), yes=b=>+!!b, C2=k=>k*(k-1)/2;
const lines=[];for(const a of kinds)for(const b of kinds)for(const c of kinds)if(a<=b&&b<=c)lines.push([a,b,c]);
const grids=[];
for(let i=0;i<lines.length;i++)for(let j=i;j<lines.length;j++){
 const L=[lines[i],lines[j]], [u,v]=L.map(w=>w.filter(x=>x===6).length);
 const box=[];const all=new Array(49).fill(0),isol=[...all],edge=new Array(7).fill(0),out=[...edge];
 for(let a=0;a<3;a++)for(let b=0;b<3;b++){
  const x=L[0][a],y=L[1][b],off=u-yes(x===6)>0&&v-yes(y===6)>0;
  all[tag(x,y)]++;if(off)isol[tag(x,y)]++;
  const s=x===6&&y===6, opt=(x===6&&y===2)||(x===2&&y===6);
  box.push({a,b,X:!s&&(!opt||off),Y:s&&off});
 }
 const bb=box.filter(w=>w.X),ww=box.filter(w=>w.Y);
 let nb=0,nw=0,nm=0;
 for(let a=0;a<9;a++)for(let b=a+1;b<9;b++){
  const p=box[a],q=box[b];const non=p.a!==q.a&&p.b!==q.b;
  if(non){
   nb+=yes(p.X&&q.X);nw+=yes(p.Y&&q.Y);nm+=yes((p.Y&&q.X)||(p.X&&q.Y));
  } else if(p.X&&q.X){const d=p.a===q.a?L[0][p.a]:L[1][p.b];edge[d]++;}
 }
 for(const p of bb)for(let k=0;k<3;k++){
  if(k!==p.a)out[L[0][k]]++;if(k!==p.b)out[L[1][k]]++;
 }
 grids.push({u,v,red:yes(u===3&&v===3),all,isol,nb,nw,nm,edge,out});
}
const tri=[];for(const d of [0,...kinds])for(let k=0;k<=3;k++)if(d===2||d===6||k===3)tri.push({d,k});
const zero=()=>0;
function build(g,b,D,S,kase){
 const allowed=tab.filter(x=>x.R<=D&&x.R<=b-1);
 const vec=(A=zero,G=zero,T=zero)=>allowed.map(A).concat(grids.map(G),tri.map(T));
 const rows=[],rhs=[];
 const add=(a,x,eq=false)=>{rows.push(a);rhs.push(x);if(eq){rows.push(a.map(y=>-y));rhs.push(-x);}};
 add(vec(()=>1),99,true);
 add(vec(p=>p.e),9*g,true);
 add(vec(p=>p.m-4*p.e+24),S);
 add(vec(zero,()=>1),g,true);
 add(vec(p=>yes(!p.s)),b,true);
 const corr=b>1&&2*Math.floor(Math.sqrt((b-1)/2))**2!==b-1;
 add(vec(p=>p.R*p.R/4),C2(b)-yes(corr));
 add(vec(zero,q=>q.red),3);
 add(vec(p=>-yes(p.s),q=>9*q.red),0);
 add(vec(zero,q=>30*q.red-yes((q.u===0)!==(q.v===0))),0);
 add(vec(p=>-p.r,q=>q.u>=2&&q.v>=2?3*(q.u+q.v):0),0);
 for(const a of kinds)for(const c of kinds)if(a<=c){
  const k=tag(a,c);
  add(vec(p=>-p.all[k],q=>q.all[k]),0,true);
  add(vec(p=>-p.isol[k],q=>q.isol[k]),0);
 }
 add(vec(p=>-yes(p.R===D)),-1);
 add(vec(p=>p.R*p.R-p.R),2*b*(b-1)-b*D);
 add(vec(p=>p.R*p.R-2*p.R),2*b*(b-1)-2*b*D+D*D);
 for(let t=0;t<=D;t+=2)add(vec(p=>p.R*p.R-2*p.R-Math.max(0,D-p.R-t)),2*b*(b-1)-2*b*D+D*t);
 for(const d of [0,...kinds]){
  add(vec(p=>-p.h[d],zero,t=>3*yes(t.d===d)),0,true);
  add(vec(p=>-p.h[d]*yes(!p.s),zero,t=>t.k*yes(t.d===d)),0,true);
  if(d!==0){
   add(vec(zero,q=>q.edge[d],t=>-d*C2(t.k)*yes(t.d===d)),0);
   add(vec(p=>p.h[d]*yes(!p.s),q=>q.out[d],t=>-b*yes(t.d===d)),0);
  }
 }
 add(vec(zero,q=>q.nb,t=>C2(t.k)),C2(b));
 add(vec(zero,q=>q.nw,t=>C2(3-t.k)),C2(99-b));
 add(vec(zero,q=>q.nm,t=>t.k*(3-t.k)),(99-b)*b);
 add(vec(zero,zero,t=>C2(t.k)),Math.floor((27*b+b*b)/18));
 add(vec(zero,zero,t=>-C2(t.k)),Math.floor((22*b-b*b)/11));
 add(vec(zero,q=>yes(q.u>=2&&q.v>=2)),1);
 add(vec(p=>-p.r,q=>3*(q.u*yes(q.u>=2&&q.v>=1)+q.v*yes(q.v>=2&&q.u>=1))),0);
 add(vec(p=>-yes(p.r===1),q=>q.u*(3-q.v)*yes(q.u>=2&&q.v>=1)+q.v*(3-q.u)*yes(q.v>=2&&q.u>=1)),0);
 const is13=q=>(q.u===1&&q.v===3)||(q.u===3&&q.v===1);
 if(kase===0)add(vec(zero,q=>yes(q.u>=1&&q.v>=1)),1);
 else{
   add(vec(p=>-yes(!p.s),q=>-q.u*q.v+yes(is13(q))),-99);
   if(kase===1)add(vec(zero,q=>yes(q.u>=2&&q.v>=2)),0);
   else{
     add(vec(zero,q=>yes(is13(q)||q.red)),0);
     add(vec(zero,q=>-yes(q.u>=2&&q.v>=2)),-1);
   }
 }
 const mod2=x=>((x%2)+2)%2, c=121-g;
 const mod=vec(p=>mod2(3*(11-p.e)+c)-14*mod2(11-p.e));
 if(mod.some(x=>x>0))add(mod,0);
 if(c%2)add(vec(p=>-yes(p.e%2===0)),-9);
 add(vec(p=>-yes(p.h[2]>0),q=>11*q.u*q.v*yes(q.u>=2&&q.v>=2)),0);
 return [rows,rhs];
}
const gcd=(a,b)=>{while(b){[a,b]=[b,a%b]}return a;};
for(const kase of [0,1,2].filter(c=>process.argv[2]===undefined||c===Number(process.argv[2]))){
 const [g,S]=[118,162]; const proof=JSON.parse(read('interval-g'+g+'-s'+S+'-c'+kase+'.json'));
 let cases=0;
 for(let b=1;b<=Math.min(99,Math.floor((S+1089-9*g)/2));b++)for(let D=0;D<=Math.min(b-1,14);D+=2){
  const [rows,rhs]=build(g,b,D,S,kase), caseId=b+','+D, seen=new Set();
  const Y=proof[caseId].map(([i,x])=>{
    ok(Number.isInteger(i)&&i>=0&&i<rows.length&&!seen.has(i),caseId+' sparse row');
    seen.add(i);
    ok(typeof x==='string'&&/^\d+(?:\/[1-9]\d*)?$/.test(x),caseId+' coefficient');
    const [u,v='1']=x.split('/');return [i,BigInt(u),BigInt(v)];
  });
  const L=Y.reduce((a,[,,d])=>a/gcd(a,d)*d,1n), Z=Y.map(([i,u,d])=>[i,u*(L/d)]);
  const dot=F=>Z.reduce((x,[i,z])=>x+z*BigInt(F(i)),0n);
  ok(dot(i=>rhs[i])<0n,caseId+' strict negative right side');
  const slope=new Map([[2,18],[3,-18],[4,-108],[5,2],[6,-2]]);
  ok(dot(i=>slope.get(i)??0)<=0n,caseId+' nonpositive slope over the parity interval');
  for(let j=0;j<rows[0].length;j++)ok(dot(i=>rows[i][j])>=0n,caseId+' left coefficient '+j);
  cases++;
 }
 ok(cases===Object.keys(proof).length,'missing or extra case');
 console.log('Independent replay: '+cases+' exact interval cases from g='+g+', S<='+S+', branch '+kase);
}
