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

int dsMin[220][32][64],dsMax[220][32][64];vector<T> F; unordered_map<string,bool> cache;
// A second independent necessary condition: global red-line counts.
// Red means that a triangle belongs to six grids.
bool red_grid_bound_ok() {
    int q=0, zeroSlots=0, zero=0, rTwo=99-b, rSum=2*(99-b);
    for(int i:L){
      auto&t=F[i];const int r=t.h[6];
      if(r>2)return true; // do not assume the previous 15-grid refinement
      rTwo+=(r==2);rSum+=r;q+=t.q;
      if(r==0){++zero;zeroSlots+=11-t.d;}
    }
    const int standard=99-b;
    for(int f=0;f<=min(rTwo,standard)/9;f++){
      if(f>=10){
       if(f>10) continue;  // 11 all-red grids would make all 99 vertices standard.
       int rk=rSum-180,rr=rTwo-90;
       bool fits=false;
       for(int a=0;a<4;a++)for(int z=a;z<4;z++)
        fits|=(3*(a+z)==rk&&a*z==rr&&(3-a)*(3-z)==zero);
       if(!fits)continue;
      }
      for(int k=0;3*k<=q&&6*k+9*f<=standard;k++)
      for(int j=0;4*j+3*k<=q&&4*j+6*k+9*f<=standard&&j<=zeroSlots&&(zero||!j);j++)
      for(int i=0;6*i+4*j+3*k<=q;i++)
      for(int l=0;4*l+6*i+4*j+3*k<=q&&2*l+j<=zeroSlots&&(zero>=2||!l);l++){
        int m=rTwo-9*f-6*k-4*j-3*i-2*l;
        if(m<0||4*m+2*l+j>zeroSlots||(zero<4&&m))continue;
        int left=120-f-k-j-i-l-m, missing=2*rSum-6*f-5*k-4*j-4*i-3*l-2*m;
        if(left>=0&&0<=missing&&missing<=3*left)return true;
      }
    }
    return false;
}
long long redFail=0;
bool rec(int depth,int from,int d,int S,int R,array<int,7> h){
 nodes++;
 int left=b-depth;
 if(S>LIM||R>b*(b-1)/2)return false;
 if(d+dsMin[from][left][LIM-S]>9||d+dsMax[from][left][LIM-S]<9)return false;
 if(!left){
  if(d!=9)return false;
  for(int j=0;j<7;j++)if(h[j]%3)return false;
  profiles++;
  if(!red_grid_bound_ok()){redFail++;return false;}
  vector<array<int,5>> W;
  for(int u=0;u<b;u++){
   array<int,5> w{};for(int c=0;c<5;c++)w[c]=F[L[u]].h[wanted[c]];
   if(accumulate(w.begin(),w.end(),0))W.push_back(w);
  }
  sort(W.begin(),W.end());string key;
  for(auto&w:W)for(int v:w)key+=char(v);
  auto got=cache.find(key);bool feasible;
  if(got!=cache.end())feasible=got->second;
  else{
   int old=b;b=W.size();memset(pairUse,0,sizeof(pairUse));
   for(int u=0;u<b;u++)for(int c=0;c<5;c++)deg[u][c]=W[u][c];
   feasible=go(R/3);b=old;cache[key]=feasible;
  }
  if(!feasible){impossible++;return false;}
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
  for(int t=F.size();t>=0;t--){
   for(int k=0;k<=LIM;k++)dsMin[t][0][k]=dsMax[t][0][k]=0;
   for(int j=1;j<=b;j++)for(int k=0;k<=LIM;k++){
    dsMin[t][j][k]=(t==(int)F.size()?900:dsMin[t+1][j][k]);
    dsMax[t][j][k]=(t==(int)F.size()?-900:dsMax[t+1][j][k]);
    if(t<(int)F.size()&&F[t].s<=k){
     dsMin[t][j][k]=min(dsMin[t][j][k],F[t].d+dsMin[t][j-1][k-F[t].s]);
     dsMax[t][j][k]=max(dsMax[t][j][k],F[t].d+dsMax[t][j-1][k-F[t].s]);
    }
   }
  }
  array<int,7> h;for(int j=0;j<7;j++)h[j]=(99-b)*good[j];
  if(rec(0,0,0,0,0,h)){cerr<<"nodes "<<nodes<<" profiles "<<profiles<<" rare-fail "<<impossible<<" red-fail "<<redFail<<"\n";return 1;}
 }
 cerr<<"nodes "<<nodes<<" profiles "<<profiles<<" rare-fail "<<impossible<<" red-fail "<<redFail<<"\n";
}
