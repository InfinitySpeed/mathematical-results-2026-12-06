"use strict";
function ok(x,msg){if(!x)throw Error(msg);}
function monoTables(t){
 const n=1<<t, all=(2**n)-1, out=[], fromAntichains=new Set();
 const up=Array.from({length:n},(_,a)=>Array.from({length:n},(_,b)=>((a&b)===a)?1<<b:0).reduce((x,y)=>x|y,0));
 for(let f=0;f<=all;f++){
  let valid=true;
  for(let a=0;a<n&&valid;a++)if((f>>a)&1)for(let i=0;i<t;i++)if(!((f>>(a|(1<<i)))&1)){valid=false;break;}
  if(valid)out.push(f);
 }
 function loop(s,p,u){
  fromAntichains.add(u);
  for(let a=s;a<n;a++)if(p.every(b=>(a&b)!==a&&(a&b)!==b))loop(a+1,p.concat(a),u|up[a]);
 }
 loop(0,[],0);
 ok(fromAntichains.size===out.length&&out.every(f=>fromAntichains.has(f)),"table generator");
 return out;
}
function test(t,b){
 const tables=monoTables(t), N=1<<t,TN=N-1,B=1<<b, M=N*B;
 let assigned=0, star=0, degree=0, degreeEmpty=0, failedStar=0;
 const fibers=[];
 function handle(){
  const f=(u,z)=>(fibers[z]>>u)&1;
  let p=0;for(let u=0;u<N;u++)if(!f(u,0))p=u; // numeric maximum is inclusion-maximal
  const rem=TN^p, E=f(p,1), F=b===2?f(p,2):0;
  let hit=rem | (E?N:0) | (F?2*N:0);
  const isPair=b===2&&!E&&!F&&!!f(p,3);
  if(isPair)hit|=N; // by symmetry the other endpoint works too
  const fv=x=>f(x&TN,x>>t);
  const mins=[];
  for(let x=1;x<M;x++)if(fv(x)&&!mins.some(z=>(x&z)===z))mins.push(x);
  ok(mins.every(z=>z&hit),"unhit minimum");
  assigned++;
  if(!isPair){
   let starHere=0;
   for(let i=0;i<t+b;i++)if(fv(p)!==fv(p^(1<<i)))starHere|=1<<i;
   ok((starHere&hit)===hit,"no selected star");
   star++;
  }else if(!rem){
   ok(f(p,0)-f(p,1)-f(p,2)+f(p,3)===1,"AND top coefficient");
   degreeEmpty++;
  }else{
   const c=[];
   for(let z=0;z<B;z++){let sum=0;for(let x=rem;;x=(x-1)&rem){let d=rem^x,n=0;while(d){d&=d-1;n++;}sum+=(n%2?-1:1)*f(p|x,z);if(!x)break;}c.push(sum);}
   ok(Math.abs(c[0])===1&&c[3]===0,"top slices");
   ok(c[1]!==c[0]||c[2]!==c[0]||c[3]-c[1]-c[2]+c[0]!==0,"no coefficient using an exceptional direction");
   degree++;
  }
  if(b===2&&t<=3){
   let yes=false;
   for(let x=0;x<M&&!yes;x++){let S=0;for(let i=0;i<t+b;i++)if(fv(x)!==fv(x^(1<<i)))S|=1<<i;yes=mins.every(z=>z&S);}
   if(!yes)failedStar++;
  }
 }
 function gen(){
  if(fibers.length===B){handle();return;}
  for(const tbl of tables){
   if(!fibers.length&&(tbl&1))continue;
   fibers.push(tbl);gen();fibers.pop();
  }
 }
 gen();return {t,b,monotone:tables.length,assigned,star,degree,degreeEmpty,failedStar};
}
const W=[...[0,1,2,3,4].map(t=>test(t,1)),...[0,1,2,3].map(t=>test(t,2))];
console.log(JSON.stringify(W,null,2));
