"use strict";
function req(x,m){if(!x)throw Error(m);}
function evaluate(tab,s){let u=0;for(let a of s)u=tab[u][+a];return u;}
function route(tab,start,f,allow=()=>true){
 const Q=[start],P=new Map([[start,""]]);
 for(let u of Q){if(f(u))return P.get(u);for(let a of [0,1]){let v=tab[u][a];if(!P.has(v)&&allow(v)){P.set(v,P.get(u)+a);Q.push(v);}}}
 return null;
}
function loopCore(tab,mask){
 let s=tab.length,start=tab[0][1], end=u=>mask>>u&1;
 for(let p=0;p<s;p++){
  let h=route(tab,start,u=>u===p),f=route(tab,p,end);if(h===null||f===null)continue;
  let u=route(tab,tab[p][0],v=>v===p),v=route(tab,tab[p][1],w=>w===p);
  if(u===null||v===null)continue;u="0"+u;v="1"+v;
  let X=u.length===v.length?u:u+v,Y=u.length===v.length?v:v+u;
  req(X.length===Y.length&&X!==Y&&X.length<=2*s-1&&evaluate(tab,"1"+h+X)===p&&evaluate(tab,"1"+h+Y)===p,"loops");
  return ["1"+h,X,Y,f];
 }
 return null;
}
function enumerateDFA(){
 let counts=[];for(let s of [1,2,3]){
  let branching=0,all=0,pairs=0;
  for(let t=0;t<s**(2*s);t++){let d=t, tab=[];for(let i=0;i<s;i++){let a=d%s;d=(d-a)/s;let b=d%s;d=(d-b)/s;tab.push([a,b]);}
   for(let mask=0;mask<1<<s;mask++){all++;let v=loopCore(tab,mask);if(!v)continue;branching++;let [P,X,Y,S]=v;
    for(let k=1;k<=4;k++){let sum=null,used=new Set();
     for(let u=0;u<1<<k;u++){let a=P,b=P;for(let j=0;j<k;j++){a+=u>>j&1?X:Y;b+=u>>j&1?Y:X;}a+=S;b+=S;
      req(((mask>>evaluate(tab,a))&1)&&((mask>>evaluate(tab,b))&1),"accepted operands");
      const av=BigInt("0b"+a),bv=BigInt("0b"+b);if(sum===null)sum=av+bv;
      req(av+bv===sum&&!used.has(av),"swap multiplicity");used.add(av);pairs++;}
    }
   }
  }counts.push({s,all,branching,pairs});
 }
 return counts;
}
function checkSharpLoops(){
 let o=[];for(let s=2;s<=23;s++){let tab=Array.from({length:s},(_,u)=>[[(u+1)%s],[]]);tab[0][1]=[2%s];
  let L=Infinity;
  for(let q=0;q<s;q++){
   let row=Array(s).fill(0);row[q]=1;
   for(let i=1;i<=2*s-1;i++){let nxt=Array(s).fill(0);for(let p=0;p<s;p++)for(let v of tab[p].flat())nxt[v]=Math.min(2,nxt[v]+row[p]);row=nxt;
    if(row[q]>1){L=Math.min(L,i);break;}}
  }
  req(L===(s===2?2:2*s-1),"sharp loop length");o.push([s,L]);
 }return o;
}
function carryCount(tab,mask,n){
 let Dn=n.toString(2),s=tab.length, pad=s, T=(q,v)=>q===pad?(v?tab[0][v]:pad):tab[q][v],ok=q=>mask>>(q===pad?tab[0][0]:q)&1;
 let memo=new Map();function f(j,p,q,c){if(j===Dn.length)return !c&&ok(p)&&ok(q)?1:0;let key=((j*(s+1)+p)*(s+1)+q)*2+c;if(memo.has(key))return memo.get(key);let ans=0;
  for(let a of [0,1])for(let b of [0,1]){let d=+Dn[j]+2*c-a-b;if(d===0||d===1)ans+=f(j+1,T(p,a),T(q,b),d);}
  memo.set(key,ans);return ans;}
 return f(0,pad,pad,0);
}
function carryReplay(){
 let cases=0;for(let x=0;x<729;x+=7)for(let mask=0;mask<8;mask++){
  let v=x,T=Array.from({length:3},()=>Array.from({length:2},()=>{let a=v%3;v=(v-a)/3;return a;}));
  const A=Array.from({length:128},(_,i)=>mask>>evaluate(T,i.toString(2))&1);
  for(let n=0;n<128;n++){let r=0;for(let a=0;a<=n;a++)r+=A[a]*A[n-a];req(r===carryCount(T,mask,n),"carry replay");cases++;}
 }return cases;
}
function changes(n){let s=n.toString(2),k=0;for(let i=1;i<s.length;i++)k+=s[i]!==s[i-1];return k;}
function maxSparse(){
 let M=2**12, ch=Array.from({length:M},(_,n)=>changes(n)),total=0,pairCounts=0;
 function choose(n,j){if(j>n)return 0;let b=1;for(let i=1;i<=j;i++)b=b*(n-i+1)/i;return b;}
 const stats=[];
 for(let d=0;d<=7;d++){
  const A=Array.from({length:M},(_,n)=>n).filter(n=>ch[n]<=d),R=new Uint32Array(M),last=[];
  for(let i=0;i<A.length;i++)for(let j=i;j<A.length&&A[i]+A[j]<M;j++){R[A[i]+A[j]]++;pairCounts++;}
  for(let k=1;k<=12;k++){const cap=2**k,th=Array.from({length:d+1},(_,j)=>choose(k-1,j)).reduce((a,b)=>a+b,0), max=Math.max(...R.slice(0,cap));
   req(max===th&&R[cap-1]===th,"sparse extremum");total++;last.push(th);}
  stats.push([d,last.at(-1)]);
 }
 return {total,pairCounts,stats};
}
function thinDigits(){
 let cases=0;for(let B of [2,3])for(let e=1;e<=4;e++)for(let h=2;h<=8;h++){
  let step=e%h,p=0,d=0,counts=0,next;
  do{for(let j=0;j<e;j++)if((p+j)%h===0)counts++;p=(p+step)%h;d++;}while(p);
  function gcd(a,b){return b?gcd(b,a%b):a;}
  req(d===h/gcd(h,e)&&counts*h===e*d,"period and characteristic-root cycle");
  for(let n=0;n<500;n++){let f=n, out=Array(h).fill(0),j=0,pow=1;
   while(f){let a=f%B;f=(f-a)/B;out[j%h]+=a*pow;pow*=B;j++;}
   req(out.reduce((a,b)=>a+b,0)===n,"mixed carry-free covering");cases++;
  }
 }return cases;
}

function nestedReplay(){
 const specs=[["0","1","1","0"],["","01","","10"],["011","001","1","00"],["11","101","11","110"],["1","","00",""]];
 let tests=0,tuples=0;
 for(let [u,v,x,y] of specs){
  const A=[u+x,y+v],B=[x+u,v+y];
  req(A[0].length===B[0].length&&A[1].length===B[1].length&&(A[0]!==B[0]||A[1]!==B[1]),"noncommuting context");
  for(let r=2;r<=5;r++)for(let m=1;m<=4;m++){
   let possible=[];for(let i=0;i<1<<r;i++){let b=0,n=i;while(n){n&=n-1;b++;}if(b===Math.floor(r/2))possible.push(i);}
   const seen=new Set(),choice=[];let total=null;
   function rec(){if(choice.length<m){for(let i of possible){choice.push(i);rec();choice.pop();}return;}
    let F=[];for(let i=0;i<r;i++){let P="1",S="";for(let mask of choice){let W=mask>>i&1?A:B;P+=W[0];S=W[1]+S;}F.push(BigInt("0b"+P+"101"+S));}
    let sum=F.reduce((a,b)=>a+b,0n),key=F.join(":");
    if(total===null)total=sum;
    req(sum===total&&!seen.has(key),"nested choice constant sum and injectivity");seen.add(key);tuples++;
   }rec();req(seen.size===possible.length**m,"nested tuple count");tests++;
  }
 }return {tests,tuples};
}
function palindromeReplay(){
 let products=0,tests=0;
 function ispal(n){let s=n.toString(2);return s===[...s].reverse().join("");}
 for(let k=3;k<=15;k++){
  const n=3*2**(k-1),lo=2**(k-1),hi=2*lo-1;
  let count=0;
  for(let a=lo;a<=hi;a++){let b=n-a;if(a<=b&&b<=hi&&b>=lo&&ispal(a)&&ispal(b)){count++;products++;}}
  req(count===2**(Math.ceil((k-2)/2)-1),"complementary palindrome representations");
  req(ispal(2**k-1),"all ones");
  tests++;
 }return {tests,products};
}
console.log(JSON.stringify({nested:nestedReplay(),palindrome:palindromeReplay(),loops:enumerateDFA(),sharp:checkSharpLoops(),carry:carryReplay(),sparse:maxSparse(),periodCoverage:thinDigits()}));
