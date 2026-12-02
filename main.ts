import*as f from'node:fs';
const E=e=>({e}),G=v=>v?.e!==undefined,F=Math.floor;
const N=/^\s*([+-]?[\d.]+([eE][+-]?\d+)?)\s*(%?)\s*$/;
const T=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2})(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),:]))/y;
const P=Date.UTC(1899,11,30),D=(y,m,d)=>(Date.UTC(y,m-1,d)-P)/864e5,C=z=>new Date(P+z*864e5).toISOString().slice(0,10).split('-').map(Number),e1='#VALUE!',X='#NUM!',d1='#DIV/0!',n1='#N/A',M=x=>isFinite(x)?x:E(X);
const R=v=>+v===v?0:typeof v=='string'?1:2;
const O=(a,b)=>{let z=v=>R(v)==1?'':R(v)?!1:0;a??=z(b);b??=z(a);let r=R(a)-R(b);if(r)return r;if(typeof a=='string')a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b);};
const A=v=>typeof v=='number'?v:v==null?0:G(v)?v:typeof v=='boolean'?+v:(m=>m?m[3]?+m[1]/100:+m[1]:E(e1))(N.exec(v));
const B=v=>typeof v=='string'?v:v==null?'':G(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+ +v.toPrecision(15);
const H=v=>typeof v=='boolean'?v:G(v)?v:v==null?!1:typeof v=='number'?v!=0:(u=>u=='TRUE'?!0:u=='FALSE'?!1:E(e1))(v.toUpperCase());
const W=v=>G(v)?v:Math.trunc(v);
const S=(a,b)=>a!=null&&b!=null&&!G(a)&&!G(b)&&R(a)==R(b);
const L=(v,l,t)=>{let f=-1;for(let k in l){let x=l[k];if(!S(x,v))continue;let o=O(x,v);if(t){if(t==1?o<=0:o>=0)f=+k;else break;}else if(!o)return+k;}return f;};
const Z=c=>c[0]=="'"?c.slice(1):c=='TRUE'?!0:c=='FALSE'?!1:/^-?[\d.]+$/.test(c)?+c:c;
const V=v=>G(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):v==null?'0':''+v;
const Y=x=>{
let t=[],i=0,m;
for(T.lastIndex=0;m=T.exec(x);)t.push(m[1]?[0,+m[1]]:m[2]?[0,m[2].slice(1,-1).replace(/""/g,'"')]:m[3]?[1,m[3].replace(/\$/g,'')]:m[4]?[2,m[4].toUpperCase()]:[3,m[5]]);
const o=v=>t[i]?.[0]==3&&t[i][1]==v;
const e=v=>{if(!o(v))throw Error();i++;};
const c=x=>[x.charCodeAt(0)-64,+x.slice(1)];
const r=()=>{
let n=t[i++];
if(!n[0])return[0,n[1]];
if(n[0]==1){
let a=c(n[1]);
if(o(':')){i++;let d=c(t[i++][1]);return[2,Math.min(a[0],d[0]),Math.min(a[1],d[1]),Math.max(a[0],d[0]),Math.max(a[1],d[1])];}
return[1,a[0],a[1],a[0],a[1]];
}
if(n[0]==2){
if(o('(')){i++;let a=[];while(!o(')')){a.push(k(0));if(o(','))i++;}e(')');return[6,n[1],a];}
if(n[1][1]=='A'||n[1][1]=='R')return[0,n[1][1]=='R'];
return[3];
}
if(n[1]=='('){let q=k(0);e(')');return q;}
throw Error();
};
const u=()=>o('-')||o('+')?[4,t[i++][1],u()]:r();
const g=()=>{let a=u();for(;o('%');i++)a=[5,a];return a;};
const P=['<>=<><=>=','&','+-','*/','^'];
const k=p=>{let a=p<5?k(p+1):g();while(p<5&&t[i]?.[0]==3&&P[p].includes(t[i][1]))a=[7,t[i++][1],a,k(p+1)];return a;};
return k(0);
};
const J=x=>{
let a={},s=[];
for(let l of x.trim().split('\n')){
let t=l.search('\t'),u=l.charCodeAt(0)-64,v=+l.slice(1,t),e=l[t+1]=='=';
let y={c:u,r:v,f:e,ast:e?Y(l.slice(t+2)):null,v:e?null:Z(l.slice(t+1))};
a[v*32+u]=y;
s.push([l.slice(0,t),y]);
}
const n=(q,s,w)=>{q[0]==1?s.push(q):q[0]==2?w.push(q):q.forEach(z=>Array.isArray(z)&&n(z,s,w));};
const q2=(y,o)=>{let s=[],w=[];n(y.ast,s,w);const k=x=>{let g=a[x];g&&g.f&&o.push(g);};for(let q of s)k(q[2]*32+q[1]);for(let q of w)for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)k(r*32+c);};
let w=new Set();
for(let[,y] of s){if(!y.f)continue;let v=[y],t=[];q2(y,t);while(t.length){let g=t.pop();if(g==y){w.add(y);break;}if(v.includes(g))continue;v.push(g);q2(g,t);}}
const cv=(c,r)=>{let x=a[r*32+c];if(x==null)return null;if(!x.f)return x.v;if(w.has(x))return E('#CIRC!');x.v??=ev(x.ast)??0;return x.v;};
const Q=n=>n[0]==1||n[0]==2?n.slice(1):null;
const p=q=>{let o=[];for(let r=q[1],c;r<=q[3];r++)for(c=q[0];c<=q[2];c++)o.push(cv(c,r));return o;};
const m=z=>{let o=[];for(let q of z){let r=Q(q);for(let v of r?p(r):[A(ev(q))]){if(G(v))return v;typeof v=='number'&&o.push(v);}}return o;};
const j=(z,k)=>h(z,1,1,()=>{let n=A(ev(z[0]));if(G(n))return n;return(n=F(n))<61||n>2958465?E(X):C(n)[k];});
const l=(z,r)=>h(z,1,2,()=>{let t=B(ev(z[0]));if(G(t))return t;let n=z.length==2?W(A(ev(z[1]))):1;if(G(n))return n;return n<0?E(e1):r?t.slice(0,n):n?t.slice(-n):'';});
const g=(z,fn)=>{let x=m(z);return G(x)?x:fn(x);};
const h=(z,a,b,f)=>z.length<a||z.length>b?E(e1):f();
const U={
SUM:z=>g(z,x=>M(x.reduce((s,v)=>s+v,0))),
AVERAGE:z=>g(z,x=>x.length?M(x.reduce((s,v)=>s+v,0)/x.length):E(d1)),
MIN:z=>g(z,x=>x.length?Math.min(...x):0),
MAX:z=>g(z,x=>x.length?Math.max(...x):0),
COUNT:z=>{let n=0;for(let x of z){let q=Q(x);if(q)for(let v of p(q))typeof v=='number'&&n++;else{let v=ev(x);v!=null&&(v=A(v),typeof v=='number'&&n++);}}return n;},
IF:z=>h(z,2,3,()=>{let c=H(ev(z[0]));return G(c)?c:c?ev(z[1]):z.length==3?ev(z[2]):!1;}),
VLOOKUP:z=>h(z,3,4,()=>{let v=ev(z[0]);if(G(v))return v;if(v==null)return E(n1);let q=Q(z[1]);if(!q)return E(e1);let c=W(A(ev(z[2])));if(G(c))return c;let u=H(z.length==4?ev(z[3]):!0);if(G(u))return u;if(c<1)return E(e1);if(c>q[2]-q[0]+1)return E('#REF!');let k=L(v,p([q[0],q[1],q[0],q[3]]),+u);return k<0?E(n1):cv(q[0]+c-1,q[1]+k);}),
INDEX:z=>h(z,2,3,()=>{let q=Q(z[0]);if(!q)return E(e1);let r=W(A(ev(z[1]))),c=1;if(G(r))return r;if(z.length==3){c=W(A(ev(z[2])));if(G(c))return c;}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1;}return r<1||c<1?E(e1):r>q[3]-q[1]+1||c>q[2]-q[0]+1?E('#REF!'):cv(q[0]+c-1,q[1]+r-1);}),
MATCH:z=>h(z,2,3,()=>{let v=ev(z[0]);if(G(v))return v;if(v==null)return E(n1);let q=Q(z[1]);if(!q)return E(e1);let t=1;if(z.length==3){t=W(A(ev(z[2])));if(G(t))return t;t=Math.sign(t);}if(q[1]-q[3]&&q[0]-q[2])return E(n1);let k=L(v,p(q),t);return k<0?E(n1):k+1;}),
CONCAT:z=>{let s='';for(let x of z){let q=Q(x);for(let v of q?p(q):[ev(x)]){let t=B(v);if(G(t))return t;s+=t;}}return s;},
LEFT:z=>l(z,1),
RIGHT:z=>l(z,0),
LEN:z=>h(z,1,1,()=>{let t=B(ev(z[0]));return G(t)?t:t.length;}),
DATE:z=>h(z,3,3,()=>{let q=z.map(x=>W(A(ev(x))));if(q.some(G))return q.find(G);let[y,m,d]=q;if(y<1900||y>9999)return E(X);let o=y*12+m-1,u=F(o/12),s=D(u,o-u*12+1,1)+d-1;return s<61||s>2958465||s!=s?E(X):s;}),
YEAR:z=>j(z,0),
MONTH:z=>j(z,1),
DAY:z=>j(z,2)
};
const bi=(o,a,b)=>{
if(o=='&'){let s=B(a),t=B(b);return G(s)?s:G(t)?t:s+t;}
if('<>=<><=>='.includes(o)){
if(G(a))return a;
if(G(b))return b;
let c=O(a,b);
return o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0;
}
let x=A(a),y=A(b);
if(G(x))return x;
if(G(y))return y;
return{'+':M(x+y),'-':M(x-y),'*':M(x*y),'/':y==0?E(d1):M(x/y),'^':x==0?y<=0?(y?E(d1):E(X)):0:M(x**y)}[o];
};
function ev(n){
switch(n[0]){
case 0:return n[1];
case 1:return cv(n[1],n[2]);
case 2:return E(e1);
case 3:return E('#NAME?');
case 4:return n[1]=='+'?ev(n[2]):(x=>G(x)?x:-x)(A(ev(n[2])));
case 5:{let x=A(ev(n[1]));return G(x)?x:x/100;}
case 6:return(f=>f==null?E('#NAME?'):f(n[2]))(U[n[1]]);
case 7:return bi(n[1],ev(n[2]),ev(n[3]));
}
}
let o='';
for(let [r,y] of s)if(y.f)o+=r+'\t'+V(cv(y.c,y.r))+'\n';
return o;
};
const e=process.env,i=e.MAKEFUN_INPUT_DIR??'/input',o=e.MAKEFUN_OUTPUT_DIR??'/output';
for(let id of f.readdirSync(i)){f.mkdirSync(o+'/'+id,{recursive:true});f.writeFileSync(o+'/'+id+'/values.txt',J(f.readFileSync(i+'/'+id+'/workbook.txt','utf8')));}
