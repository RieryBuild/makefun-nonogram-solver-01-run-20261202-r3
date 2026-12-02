import{readFileSync as A,writeFileSync as B,mkdirSync as C,readdirSync as D}from'node:fs';
const{MAKEFUN_INPUT_DIR:F='/input',MAKEFUN_OUTPUT_DIR:G='/output'}=process.env;
let W=0,K=6e4,GG=null;
const z=v=>v/(1-v);
const F6=Float64Array;
const{min:mn,max:mx,sqrt:sq,abs:ab}=Math;
function H(t){const L=t.split('\n'),[a,b]=L[0].split(' ').map(Number),q=s=>s==='0'?[]:s.split(' ').map(Number);
return{W:a,H:b,R:L.slice(1,1+b).map(q),C:L.slice(1+b,1+b+a).map(q)}}
function M(c,a,p){
const n=a.length,k=c.length,N=n+1;
function D(cc,aa,pp){
const f=new F6((k+1)*N),e=new Int8Array(N),q=new F6(N);
q[0]=1;
for(let i=0;i<n;i++)e[i+1]=e[i]+(aa[i]===2),q[i+1]=q[i]*pp[i];
for(let i=0,cf=0,pr=1;i<=n;i++)f[i]=cf?0:pr,pr*=1-pp[i],cf+=aa[i]===1;
for(let j=1;j<=k;j++){const y=j*N,z=(j-1)*N;
for(let i=1;i<=n;i++){let v=(aa[i-1]!==1)*f[y+i-1]*(1-pp[i-1]);
const t=i-cc[j-1];
if(t>=0&&e[i]-e[t]===0){if(j===1)v+=f[t]*q[i]/q[t];else if(t>=1&&aa[t-1]!==1)v+=f[z+t-1]*(1-pp[t-1])*q[i]/q[t]}
f[y+i]=v}}
return{f,e,q}}
const X=D(c,a,p),Z=X.f[k*N+n];
if(!Z)return null;
const rv=x=>[...x].reverse(),Y=D(rv(c),rv(a),rv(p));
const m=new F6(n),{f,e,q}=X;
for(let j=0;j<k;j++){
for(let t=0;t+c[j]<=n;t++){if(e[t+c[j]]-e[t]!==0)continue;
const u=j===0?f[t]:t>=1&&a[t-1]!==1?f[j*N+t-1]*(1-p[t-1]):0;
const v=t+c[j],w=j===k-1?Y.f[n-v]:v<n&&a[v]!==1?Y.f[(k-j-1)*N+n-v-1]*(1-p[v]):0;
const x=u*q[v]/q[t]*w;for(let i=t;i<v;i++)m[i]+=x}}
for(let i=n;i--;)m[i]=mn(1,mx(0,m[i]/Z));
return m}
function S(p){
const{W:a,H:b,R,C:c}=p;
const g=new Int8Array(a*b),l=new Int8Array(mx(a,b)),o=new F6(mx(a,b));
W=0;GG=g;
function P(){
let ch=1;
while(ch){ch=0;
for(let i=a+b;i--;){const r=i<b,N=r?a:b,st=r?1:a,bs=r?i*a:i-b;
for(let j=N;j--;)l[j]=g[bs+j*st];
o.fill(.5);
W++;if(W>K)throw 0;
const m=M(r?R[i]:c[i-b],l.subarray(0,N),o.subarray(0,N));
if(!m)return false;
let x=0;
for(let j=N;j--;){if(l[j])continue;const v=m[j]>1-1e-9?1:m[j]<1e-9?2:0;if(v){g[bs+j*st]=v;x=1}}
if(x)ch=1}
}
return true}
function J(){
const rP=new F6(a*b).fill(.5),cP=rP.slice();
for(let d=60;d--;){
for(let s=8;s--;){
for(let i=0;i<a+b;i++){const r=i<b,N=r?a:b,G2=r?rP:cP,st=r?1:a,bs=r?i*a:i-b;
for(let j=N;j--;){const t=bs+j*st;o[j]=mn(.999,mx(.001,(r?cP:rP)[t]));l[j]=g[t]}
const v=M(r?R[i]:c[i-b],l.subarray(0,N),o.subarray(0,N));
if(!v)return-1;
for(let j=N;j--;){const t=bs+j*st;
if(g[t]){G2[t]=g[t]===1?1:0;continue}
let x=z(v[j])/z(o[j]);x=mn(1e4,mx(1e-4,x));
const zg=z(G2[t]),od=sq(zg*x),o2=od/(1+od);
G2[t]=o2}}}
const e2=[];
for(let i=0;i<g.length;i++){if(g[i])continue;
const t=rP[i],v=cP[i];
if((t-.5)*(v-.5)>0){const x=mn(ab(t-.5),ab(v-.5));if(x>=.45)e2.push([x,i])}}
if(!e2.length)return 0;
e2.sort((t,v)=>v[0]-t[0]);
const h=e2.slice(0,e2.length/20|0||1);
const k2=g.slice();
for(const t of h)g[t[1]]=rP[t[1]]>=.5?1:2;
if(P()){if(!g.includes(0))return 1;continue}
g.set(k2);
return-1}
return 0}
function F2(){
const e2=g.indexOf(0);
if(e2<0)return true;
const k2=g.slice();
for(const v2 of[1,2]){g.set(k2);g[e2]=v2;
if(P()&&F2())return true}
g.set(k2);
return false}
if(!P())return false;
const p2=g.slice(),d=J();
if(d>0)return true;
if(d<0)g.set(p2);
return F2()}
for(const id of D(F)){
const p=H(A(F+'/'+id+'/puzzle.txt','utf8'));
try{S(p)}catch{}
C(G+'/'+id,{recursive:true});
let s='';for(let i=0;i<GG.length;i++){s+=GG[i]-1?'.':'#';if((i+1)%p.W===0)s+='\n'}
B(G+'/'+id+'/solution.txt',s)}
