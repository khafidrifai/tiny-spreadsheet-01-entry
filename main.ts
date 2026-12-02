import{mkdirSync as a,readdirSync as b,readFileSync as c,writeFileSync as d}from'node:fs';
let{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env,
[V,D,R,A,U,M]='#VALUE! #DIV/0! #REF! #N/A #NUM! #NAME?'.split(' ').map(e=>({e})),X={e:'#CIRC!'},B={__proto__:null,TRUE:!0,FALSE:!1},
E=v=>v?.e!==undefined,f=x=>Number.isFinite(x)?x:U,
tn=v=>typeof v=='number',ts=v=>typeof v=='string',tb=v=>typeof v=='boolean',
G=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y,
NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/,
n=v=>tn(v)?v:v===null?0:E(v)?v:tb(v)?+v:(v=NR.exec(v))?v[2]=='%'?+v[1]/100:+v[1]:V,
t=v=>ts(v)?v:v===null?'':E(v)?v:tb(v)?v?'TRUE':'FALSE':v==0?'0':String(Number(v.toPrecision(15))),
h=v=>tb(v)?v:E(v)?v:v===null?!1:tn(v)?v!=0:B[v.toUpperCase()]??V,
k=v=>tn(v)?0:ts(v)?1:2,
o=(a,b)=>{a??=b===null?0:tn(b)?0:ts(b)?'':!1;b??=tn(a)?0:ts(a)?'':!1;let x=k(a),y=k(b);return x!=y?x<y?-1:1:(x==1&&(a=a.toLowerCase(),b=b.toLowerCase()),a<b?-1:a>b?1:0)};
function ps(s){let T=[],m,i=0;G.lastIndex=0;while(m=G.exec(s))T.push(m);
let op=v=>T[i]&&T[i][5]==v,bn=(x,os)=>()=>{let a=x();while(T[i]&&os.includes(T[i][5]))a=[3,T[i++][5],a,x()];return a},
pr=()=>{if(op('-')||op('+'))return[4,T[i++][5],pr()];let t=T[i++];if(t[1])return[0,+t[1]];if(t[2])return[0,t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]){let[a,b]=t[3].replaceAll('$','').split(':').map(x=>[x.charCodeAt(0)-64,+x.slice(1)]);return b?[2,Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]:[1,a[0],a[1]]}
if(t[4]){let w=t[4].toUpperCase();if(op('(')){i++;let as=[];if(!op(')')){as.push(cm());while(op(',')){i++;as.push(cm())}}i++;return[6,w,as]}return[0,B[w]??M]}
let e=cm();return i++,e},
pc=()=>{let a=pr();while(op('%'))i++,a=[5,a];return a},
cm=bn(bn(bn(bn(bn(pc,'^'),['*','/']),['+','-']),'&'),['=','<>','<','>','<=','>=']);return cm()}
function bk(tx){let C=new Map(),L=[];
for(let ln of tx.split('\n')){if(!ln)continue;let[rf,s]=ln.split('\t'),x={ref:rf,c:rf.charCodeAt(0)-64,r:+rf.slice(1)};
s[0]=='='?(x.a=ps(s.slice(1)),L.push(x)):x.v=s[0]=="'"?s.slice(1):B[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s);C.set(x.r*32+x.c,x)}
let wk=(z,u)=>{let g=z[0];
if(g==1){let y=C.get(z[2]*32+z[1]);y&&y.a&&u.push(y)}else if(g==2){for(let y of L)if(y.c>=z[1]&&y.c<=z[3]&&y.r>=z[2]&&y.r<=z[4])u.push(y)}
else if(g>2){for(let a of g==3?[z[2],z[3]]:g==6?z[2]:[z[g==5?1:2]])wk(a,u)}},cy=new Set();
for(let y of L){let sn=[],st=[];wk(y.a,st);while(st.length){let g=st.pop();if(g===y){cy.add(y);break}if(!sn.includes(g)){sn.push(g);wk(g.a,st)}}}
let gt=(c,r)=>{let x=C.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(cy.has(x))return X;return x.v??(x.v=ev(x.a)??0)},
rc=z=>z[0]==2?z.slice(1):z[0]==1?[z[1],z[2],z[1],z[2]]:null,
cl=q=>{let u=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)u.push(gt(c,r));return u},
nm=as=>{let u=[];for(let a of as){let q=rc(a);if(q)for(let v of cl(q)){if(E(v))return v;if(tn(v))u.push(v)}else{let v=n(ev(a));if(E(v))return v;u.push(v)}}return u},
w=v=>E(v)?v:Math.trunc(v),ct=(as,l,m)=>as.length>=l&&as.length<=m,
vr=(a,b)=>{let v=ev(a);if(E(v))return v;if(v===null)return A;let q=rc(b);return q?[v,q]:V},
lk=(v,l,m)=>{let z=-1;for(let i=0;i<l.length;i++){let x=l[i];if(x===null||E(x)||k(x)!=k(v))continue;let d=o(x,v);if(m==0){if(d==0)return i}else if(m==1?d<=0:d>=0)z=i;else break}return z},
sd=(as,l)=>{if(!ct(as,1,2))return V;let s=t(ev(as[0]));if(E(s))return s;let m=as.length==2?w(n(ev(as[1]))):1;if(E(m))return m;return m<0?V:l?s.slice(0,m):m==0?'':s.slice(-m)},
pt=(as,m)=>{if(!ct(as,1,1))return V;let z=n(ev(as[0]));if(E(z))return z;z=Math.floor(z);if(z<61||z>2958465)return U;let d=new Date((z-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][m]},
AG=(as,m)=>{let x=nm(as);if(E(x))return x;let s=m<2?x.reduce((p,q)=>p+q,0):x.length?x.reduce((p,q)=>m==2?q<p?q:p:q>p?q:p):0;return m==0?f(s):m==1?x.length?f(s/x.length):D:s},
FN={SUM:as=>AG(as,0),AVERAGE:as=>AG(as,1),MIN:as=>AG(as,2),MAX:as=>AG(as,3),
COUNT:as=>{let g=0;for(let a of as){let q=rc(a);if(q){for(let v of cl(q))if(tn(v))g++}else{let v=ev(a);if(tn(v)||tb(v)||ts(v)&&!E(n(v)))g++}}return g},
IF:as=>{if(!ct(as,2,3))return V;let c=h(ev(as[0]));if(E(c))return c;return c?ev(as[1]):as.length==3?ev(as[2]):!1},
VLOOKUP:as=>{if(!ct(as,3,4))return V;let s=vr(as[0],as[1]);if(E(s))return s;let[v,q]=s,c=w(n(ev(as[2])));if(E(c))return c;let ap=as.length==4?h(ev(as[3])):!0;if(E(ap))return ap;if(c<1)return V;if(c>q[2]-q[0]+1)return R;let z=lk(v,cl([q[0],q[1],q[0],q[3]]),ap?1:0);return z<0?A:gt(q[0]+c-1,q[1]+z)},
INDEX:as=>{if(!ct(as,2,3))return V;let q=rc(as[0]);if(!q)return V;let r=w(n(ev(as[1]))),c=1;if(E(r))return r;if(as.length==3){c=w(n(ev(as[2])));if(E(c))return c}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return V;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return R;return gt(q[0]+c-1,q[1]+r-1)},
MATCH:as=>{if(!ct(as,2,3))return V;let s=vr(as[0],as[1]);if(E(s))return s;let[v,q]=s,m=1;if(as.length==3){m=w(n(ev(as[2])));if(E(m))return m;m=Math.sign(m)}if(q[1]!=q[3]&&q[0]!=q[2])return A;let z=lk(v,cl(q),m);return z<0?A:z+1},
CONCAT:as=>{let s='';for(let a of as){let q=rc(a);for(let v of q?cl(q):[ev(a)]){let z=t(v);if(E(z))return z;s+=z}}return s},
LEFT:as=>sd(as,1),RIGHT:as=>sd(as,0),LEN:as=>{if(!ct(as,1,1))return V;let z=t(ev(as[0]));return E(z)?z:z.length},
DATE:as=>{if(!ct(as,3,3))return V;let p=as.map(a=>w(n(ev(a))));for(let x of p)if(E(x))return x;if(p[0]<1900||p[0]>9999)return U;let s=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;return s<61||s>2958465?U:s},
YEAR:as=>pt(as,0),MONTH:as=>pt(as,1),DAY:as=>pt(as,2)},
bn=(op,a,b)=>{if(op=='&'){let s=t(a);if(E(s))return s;let z=t(b);return E(z)?z:s+z}
if(!'+-*/^'.includes(op)){if(E(a))return a;if(E(b))return b;let d=o(a,b);return op=='='?d==0:op=='<>'?d!=0:op=='<'?d<0:op=='>'?d>0:op=='<='?d<=0:d>=0}
let x=n(a);if(E(x))return x;let y=n(b);if(E(y))return y;
if(op=='/')return y==0?D:f(x/y);if(op=='^'){if(x==0&&y==0)return U;if(x==0&&y<0)return D;let p=Math.pow(x,y);return Number.isNaN(p)?U:f(p)}
return f(op=='+'?x+y:op=='-'?x-y:x*y)};
function ev(z){let g=z[0];if(g==0)return z[1];if(g==1)return gt(z[1],z[2]);if(g==2)return V;
if(g==3)return bn(z[1],ev(z[2]),ev(z[3]));
if(g==4||g==5){let a=g==4?z[2]:z[1];if(g==4&&z[1]=='+')return ev(a);let x=n(ev(a));return E(x)?x:g==5?x/100:x==0?0:-x}
return Object.hasOwn(FN,z[1])?FN[z[1]](z[2]):M}
let fm=v=>E(v)?v.e:tb(v)?v?'TRUE':'FALSE':ts(v)?JSON.stringify(v):String(v);
return L.map(x=>x.ref+'\t'+fm(gt(x.c,x.r))+'\n').join('')}
for(let id of b(I))a(O+'/'+id,{recursive:!0}),d(O+'/'+id+'/values.txt',bk(c(I+'/'+id+'/workbook.txt','utf8')))
