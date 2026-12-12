#include <bits/stdc++.h>
using namespace std;
struct T{int d,s;array<int,7> h;int r,q;};
vector<T>A;
int LIM,b;
array<int,7> good={0,0,5,0,0,0,2};
int wanted[5]={0,1,3,4,5};
long long nodes=0, profiles=0, impossible=0;
long long byLimit[100]{}, byBad[32]{};
vector<int>L;
int deg[32][5],nxt[32],pairUse[32];
bool cap(){
 for(int a=0;a<b;a++)for(int z=a+1;z<b;z++)
  if(__builtin_popcount((unsigned)(pairUse[a]&pairUse[z]))>2-(pairUse[a]>>z&1))return false;
 return true;
}
bool go(int left);
bool assignGroup(int left,int u,int c,int from,const vector<pair<int,int>>&V) {
 if(!deg[u][c])return go(left);
 if((int)V.size()-from<deg[u][c])return false;
 for(int i=from;i<(int)V.size();i++){
   auto[v,w]=V[i];if(!deg[v][c]||!deg[w][c]||(pairUse[u]>>v&1)||(pairUse[u]>>w&1)||(pairUse[v]>>w&1))continue;
   deg[u][c]--;deg[v][c]--;deg[w][c]--;
   pairUse[u]^=(1<<v)|(1<<w);pairUse[v]^=(1<<u)|(1<<w);pairUse[w]^=(1<<u)|(1<<v);
   if(cap()&&assignGroup(left-1,u,c,i+1,V))return true;
   pairUse[u]^=(1<<v)|(1<<w);pairUse[v]^=(1<<u)|(1<<w);pairUse[w]^=(1<<u)|(1<<v);
   deg[u][c]++;deg[v][c]++;deg[w][c]++;
 }
 return false;
}
bool go(int left){
 if(!left)return true;
 int ui=-1,ci=-1,best=INT_MAX;
 vector<pair<int,int>> V;
 for(int u=0;u<b;u++)for(int c=0;c<5;c++)if(deg[u][c]){
  vector<pair<int,int>> O;int used=0;
  for(int v=0;v<b;v++)if(v!=u&&deg[v][c]&&!(pairUse[u]>>v&1))
   for(int w=v+1;w<b;w++)if(w!=u&&deg[w][c]&&!(pairUse[u]>>w&1)&&!(pairUse[v]>>w&1)){
    if(__builtin_popcount((unsigned)(pairUse[u]&pairUse[v]))!=0||
       __builtin_popcount((unsigned)(pairUse[u]&pairUse[w]))!=0||
       __builtin_popcount((unsigned)(pairUse[v]&pairUse[w]))!=0)continue;
    O.push_back({v,w});used|=(1<<v)|(1<<w);
   }
  if(__builtin_popcount((unsigned)used)<2*deg[u][c])return false;
  int score=O.size(); if(deg[u][c]>1)score=score*(score-1)/2;
  if(score<best){best=score;ui=u;ci=c;V=move(O);}
 }
 if(ui<0)abort();
 return assignGroup(left,ui,ci,0,V);
}

int dsMin[32][64],dsMax[32][64];vector<T> F;
bool rec(int depth,int from,int d,int S,int R,array<int,7> h){
 nodes++;
 int left=b-depth;
 if(S>LIM||R>b*(b-1)/2)return false;
 if(d+dsMin[left][LIM-S]>9||d+dsMax[left][LIM-S]<9)return false;
 if(!left){
  if(d!=9)return false;
  for(int j=0;j<7;j++)if(h[j]%3)return false;
  profiles++;
  memset(pairUse,0,sizeof(pairUse));
  for(int u=0;u<b;u++)for(int c=0;c<5;c++)deg[u][c]=F[L[u]].h[wanted[c]];
  if(!go(R/3)){impossible++;return false;}
  byLimit[S]++;byBad[b]++;
  cout<<"SURVIVOR S="<<S<<" b="<<b<<"\n";
  for(int i:L){auto&t=F[i];cout<<t.d<<" "<<t.s<<" : ";for(int x:t.h)cout<<x<<" ";cout<<"\n";}
  return true;
 }
 for(int i=from;i<(int)F.size();i++){
  auto&t=F[i];
  if(S+t.s>LIM)continue;
  auto k=h;for(int j=0;j<7;j++)k[j]+=t.h[j];
  L.push_back(i);bool ok=rec(depth+1,i,d+t.d,S+t.s,R+t.r,k);L.pop_back();
  if(ok){/* keep enumerating profiles */}
 }
 return false;
}
int main(int argc,char**argv){
 LIM=argc>1?stoi(argv[1]):10;
 for(int e,m;cin>>e>>m;){
  T t;t.d=11-e;t.s=m-4*e+24;t.r=0;
  for(int j=0;j<7;j++)cin>>t.h[j];
  for(int j:wanted)t.r+=t.h[j];
  int y,n;cin>>t.q>>y>>n;
  if(t.h==good&&e==11&&m==20)continue;
  if(t.d+t.s<2)abort();
  A.push_back(t);
 }
 for(b=1;b<=(LIM+9)/2;b++){
  F.clear();
  for(auto&t:A)if(t.s<=LIM&&t.r*2<=b-1)F.push_back(t);
  for(int k=0;k<=LIM;k++)dsMin[0][k]=dsMax[0][k]=0;
  for(int j=1;j<=b;j++)for(int k=0;k<=LIM;k++){
   dsMin[j][k]=900;dsMax[j][k]=-900;
   for(auto&t:F)if(t.s<=k){
    dsMin[j][k]=min(dsMin[j][k],t.d+dsMin[j-1][k-t.s]);
    dsMax[j][k]=max(dsMax[j][k],t.d+dsMax[j-1][k-t.s]);
   }
  }
  array<int,7> h;for(int j=0;j<7;j++)h[j]=(99-b)*good[j];
  if(rec(0,0,0,0,0,h)){cerr<<"nodes "<<nodes<<" profiles "<<profiles<<" rare-fail "<<impossible<<"\n";return 1;}
 }
 cerr<<"nodes "<<nodes<<" profiles "<<profiles<<" rare-fail "<<impossible<<"\n";
}
