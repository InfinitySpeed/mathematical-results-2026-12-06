#include <bits/stdc++.h>
using namespace std;
vector<pair<int,int>> E;
int pc(int n){return __builtin_popcount((unsigned)n);}
int bip(const array<int,7>&A){
 int C[7]={},b=0;
 for(int i=0;i<7;i++)if(!C[i]){
  int Q[7]={i},z=1;bool ok=1;C[i]=1;
  for(int j=0;j<z;j++) for(int v=0;v<7;v++)if(A[Q[j]]>>v&1){
    if(!C[v]){C[v]=3-C[Q[j]];Q[z++]=v;}else if(C[v]==C[Q[j]])ok=0;
  }
  b+=ok;
 }
 return b;
}
int main(){
 for(int i=0;i<7;i++)for(int j=i+1;j<7;j++) E.push_back({i,j});
 set<array<int,109>> types;
 for(int R=0;R<1<<21;R++){
  int e=pc(R);
  if(e>15)continue;
  array<int,7>A{},B{},h{};
  for(int k=0;k<21;k++)if(R>>k&1){auto [u,v]=E[k];A[u]|=1<<v;A[v]|=1<<u;}
  int m=e*(e-1)/2;
  for(int u=0;u<7;u++){int d=pc(A[u]); h[d]++;m-=d*(d-1)/2;B[u]=127^A[u]^(1<<u);}
  int base=bip(B);bool ok=1;
  for(auto[u,v]:E)if(B[u]>>v&1){B[u]^=1<<v;B[v]^=1<<u;int nb=bip(B);B[u]^=1<<v;B[v]^=1<<u;if(nb!=base){ok=0;break;}}
  if(!ok)continue;
  if(h[6]>2)continue; array<int,109> v{};v[0]=e;v[1]=m;copy(h.begin(),h.end(),v.begin()+2);
  if(h[6]==1) {int w=0;while(pc(A[w])!=6)w++;for(int i=0;i<7;i++)if(i!=w&&pc(A[i])-1==e-6)v[9]++;}
  v[10]=(h[6]==0?e:0);
  for(auto [u,w]:E)if(A[u]>>w&1){
 int a=pc(A[u]), b=pc(A[w]);if(a>b)swap(a,b);
 int j=7*a+b;v[11+j]++;
 bool disjoint=false;
 for(auto[x,y]:E)if(x!=u&&x!=w&&y!=u&&y!=w&&(A[x]>>y&1)){disjoint=true;break;}
 if(!disjoint)v[60+j]++;
 }
 types.insert(v);
 }
 for(auto v:types){for(auto x:v)cout<<x<<" ";cout<<"\n";}
}
