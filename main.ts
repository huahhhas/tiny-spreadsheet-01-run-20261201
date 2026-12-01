import $ from'node:fs';
const E=process.env,I=E.MAKEFUN_INPUT_DIR||'/input',O=E.MAKEFUN_OUTPUT_DIR||'/output';
const[V,W,G,K,U,J,C]='#VALUE! #DIV/0! #REF! #N/A #NUM! #NAME? #CIRC!'.split(' ').map(e=>({e}));
const Q=e=>{throw e};
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2})(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),:]))/y;
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const tok=s=>{const o=[];let m;while(m=TOK.exec(s))o.push(m[1]?['n',+m[1]]:m[2]?['s',m[2].slice(1,-1).replaceAll('""','"')]:m[3]?['r',m[3].replaceAll('$','')]:m[4]?['w',m[4].toUpperCase()]:['o',m[5]]);return o};
const parse=s=>{const t=tok(s);let i=0;const op=()=>t[i]?.[0]=='o'?t[i][1]:0;const is=v=>op()==v;
const bin=(n,o)=>()=>{let a=n();while(o.includes(op()))a=['b',t[i++][1],a,n()];return a};
const prim=()=>{const x=t[i++];
if(x[0]=='n'|x[0]=='s')return['l',x[1]];
if(x[0]=='r'){const a=at(x[1]);if(is(':')){i++;const b=at(t[i++][1]);return['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]}return['r',a[0],a[1]]}
if(x[0]=='w'){if(!is('('))return x[1]=='TRUE'?['l',true]:x[1]=='FALSE'?['l',false]:['w',x[1]];i++;const a=[];if(!is(')')){a.push(cm());while(is(',')){i++;a.push(cm())}}i++;return['f',x[1],a]}
const e=cm();return i++,e};
const un=()=>is('-')||is('+')?['n',t[i++][1],un()]:prim();
const pc=()=>{let a=un();while(is('%')){i++;a=['p',a]}return a};
const cm=[['^'],['*','/'],['+','-'],['&'],['=','<>','<','>','<=','>=']].reduce(bin,pc);
return cm()};
const wb=text=>{
const m=new Map(),a=[];
for(const line of text.split('\n'))if(line){const[ref,s]=line.split('\t'),[c,r]=at(ref),x={c,r,n:ref};
if(s[0]=='='){x.a=parse(s.slice(1));a.push(x)}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
m.set(r*32+c,x)}
const s=v=>{const o=[],k=n=>{if(n[0]=='r'){const g=m.get(n[2]*32+n[1]);if(g&&g.a)o.push(g)}else if(n[0]=='g'){for(const g of a)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])o.push(g)}else if(n[0]=='b'){k(n[2]);k(n[3])}else if(n[0]=='f')for(const a of n[2])k(a);else if(n[0]=='n'||n[0]=='p')k(n[2]||n[1])};k(v.a);return o};
const H=new Set();
for(const f of a){const seen=new Set([f]),st=[f];let h=0;while(st.length&&!h)for(const x of s(st.pop()))x===f?h=1:seen.has(x)||(seen.add(x),st.push(x));if(h)H.add(f)}
const f=x=>isFinite(x)?x:Q(U);
const B=(c,r)=>{const x=m.get(r*32+c);if(!x||!x.a)return x?x.v:null;if(H.has(x))return C;if(x.v===undefined)try{x.v=e(x.a)??0}catch(v){x.v=v}return x.v};
const g=(c,r)=>{const v=B(c,r);if(v?.e)Q(v);return v};
const n=v=>{if(typeof v=='number')return v;if(v===null)return 0;if(typeof v=='boolean')return+v;const m=NT.exec(v);if(!m)Q(V);return m[2]?+m[1]/100:+m[1]};
const t=v=>typeof v=='string'?v:v===null?'':typeof v=='boolean'?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15);
const b=v=>{if(typeof v=='boolean')return v;if(v===null)return false;if(typeof v=='number')return v!==0;const u=v.toUpperCase();return u=='TRUE'?true:u=='FALSE'?false:Q(V)};
const k=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const q=(a,b)=>a===null?[0,'',false][k(b)]:a;
const o=(a,b)=>{a=q(a,b);b=q(b,a);const c=k(a),d=k(b);if(c!=d)return c<d?-1:1;if(c==1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0};
const r=x=>x[0]=='g'?x:x[0]=='r'?['g',x[1],x[2],x[1],x[2]]:null;
const l=(y,g)=>{const o=[];for(let a=y[2];a<=y[4];a++)for(let c=y[1];c<=y[3];c++)o.push(g(c,a));return o};
const u=a=>{const o=[];for(const x of a){const y=r(x);if(y)for(const v of l(y,g))typeof v=='number'&&o.push(v);else o.push(n(e(x)))}return o};
const w=(v,z,y)=>{let p=-1;for(let i=0;i<z.length;i++){const x=z[i];if(x===null||v===null||x?.e||v?.e||k(x)!=k(v))continue;const d=o(x,v);if(!y){if(!d)return i;continue}if(y==1?d<=0:d>=0)p=i;else break}return p};
const z=x=>Math.trunc(n(e(x)));
const A=(a,b,fn)=>x=>{if(x.length<a||x.length>b)Q(V);return fn(x)};
const S=(a,fn)=>fn(u(a));
const F={
SUM:a=>f(u(a).reduce((p,v)=>p+v,0)),
AVERAGE:a=>S(a,x=>x.length?f(x.reduce((p,v)=>p+v,0)/x.length):Q(W)),
MIN:a=>S(a,x=>x.reduce((p,v)=>v<p?v:p,x.length?x[0]:0)),
MAX:a=>S(a,x=>x.reduce((p,v)=>v>p?v:p,x.length?x[0]:0)),
COUNT:a=>{let y=0;for(const x of a){const q=r(x);if(q){for(const v of l(q,B))typeof v=='number'&&y++;continue}let v;try{v=e(x)}catch(w){v=w}typeof v=='number'?y++:typeof v=='boolean'?y++:typeof v=='string'&&NT.test(v)&&y++}return y},
IF:A(2,3,a=>{const c=b(e(a[0]));return c?e(a[1]):a.length==3?e(a[2]):false}),
VLOOKUP:A(3,4,a=>{const v=e(a[0]);if(v===null)Q(K);const q=r(a[1]);if(!q)Q(V);const c=z(a[2]);const p=a.length==4?b(e(a[3])):true;if(c<1)Q(V);if(c>q[3]-q[1]+1)Q(G);const m=w(v,l(['g',q[1],q[2],q[1],q[4]],B),p?1:0);if(m<0)Q(K);return g(q[1]+c-1,q[2]+m)}),
INDEX:A(2,3,a=>{const q=r(a[0]);if(!q)Q(V);let m=z(a[1]),c=a.length==3?z(a[2]):1;if(a.length<3&&q[2]==q[4]&&q[3]>q[1]){c=m;m=1}if(m<1||c<1)Q(V);if(m>q[4]-q[2]+1||c>q[3]-q[1]+1)Q(G);return g(q[1]+c-1,q[2]+m-1)}),
MATCH:A(2,3,a=>{const v=e(a[0]);if(v===null)Q(K);const q=r(a[1]);if(!q)Q(V);const m=a.length==3?Math.sign(z(a[2])):1;if(q[2]!=q[4]&&q[1]!=q[3])Q(K);const p=w(v,l(q,B),m);if(p<0)Q(K);return p+1}),
CONCAT:a=>{let s='';for(const x of a){const q=r(x);for(const v of q?l(q,g):[e(x)])s+=t(v)}return s},
LEFT:A(1,2,a=>d(a,1)),
RIGHT:A(1,2,a=>d(a,0)),
LEN:A(1,1,a=>t(e(a[0])).length),
DATE:A(3,3,a=>{const p=[z(a[0]),z(a[1]),z(a[2])];if(p[0]<1900||p[0]>9999)Q(U);const mo=p[0]*12+p[1]-1,yy=Math.floor(mo/12),dt=new Date(0);dt.setUTCFullYear(yy,mo-yy*12,1);const s=(dt.getTime()+25569*864e5)/864e5+p[2]-1;if(s!=s||s<61||s>2958465)Q(U);return s}),
YEAR:A(1,1,a=>P(a,0)),MONTH:A(1,1,a=>P(a,1)),DAY:A(1,1,a=>P(a,2)),
};
const d=(a,y)=>{const x=t(e(a[0]));const s=a.length==2?z(a[1]):1;if(s<0)Q(V);return y?x.slice(0,s):s==0?'':x.slice(-s)};
const P=(a,y)=>{let x=Math.floor(n(e(a[0])));if(x<61||x>2958465)Q(U);const dt=new Date((x-25569)*864e5);return y==0?dt.getUTCFullYear():y==1?dt.getUTCMonth()+1:dt.getUTCDate()};
function e(x){
switch(x[0]){
case 'l':return x[1];
case 'r':return g(x[1],x[2]);
case 'g':case 'w':Q(x[0]=='g'?V:J);
case 'n':{const v=e(x[2]);if(x[1]=='+')return v;return -n(v)||0}
case 'p':return n(e(x[1]))/100;
case 'f':{const y=F[x[1]];if(!y)Q(J);return y(x[2])}
case 'b':{const q=x[1],a=e(x[2]),b=e(x[3]);
if(q=='&')return t(a)+t(b);
if('<=>'.includes(q[0])){const d=o(a,b);return q=='='?d==0:q=='<>'?d!=0:q=='<'?d<0:q=='>'?d>0:q=='<='?d<=0:d>=0}
const y=n(a),v=n(b);
if(q=='+')return f(y+v);
if(q=='-')return f(y-v);
if(q=='*')return f(y*v);
if(q=='/'){if(!v)Q(W);return f(y/v)}
if(y==0&&v==0)Q(U);
if(y==0&&v<0)Q(W);
return f(y**v)}
}
}
const Y=v=>v?.e||(typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):''+v);
return a.map(x=>x.n+'\t'+Y(B(x.c,x.r))+'\n').join('');
};
for(const id of $.readdirSync(I)){const d=O+'/'+id;$.mkdirSync(d,{recursive:true});$.writeFileSync(d+'/values.txt',wb($.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
