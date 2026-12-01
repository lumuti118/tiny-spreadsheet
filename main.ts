import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const E=s=>({e:s}),V=E('#VALUE!'),D=E('#DIV/0!'),R=E('#REF!'),N=E('#NAME?'),A=E('#N/A'),U=E('#NUM!'),C=E('#CIRC!');
const ie=v=>v&&typeof v.e=='string';
const NT=/^\s*([+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/;
const tn=v=>v==null?0:typeof v=='number'||typeof v=='boolean'?+v:ie(v)?v:(m=>m?m[5]?+m[1]/100:+m[1]:V)(NT.exec(v));
const tt=v=>typeof v=='string'?v:v==null?'':ie(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):+v.toPrecision(15)+'';
const tb=v=>typeof v=='boolean'?v:ie(v)?v:v==null?false:typeof v=='number'?v:({TRUE:1,FALSE:0})[v.toUpperCase()]??V;
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const co=(a,b)=>a<b?-1:a>b?1:0;
const Z=[0,'',false];
const ord=(a,b)=>{a??=Z[rk(b)];b??=Z[rk(a)];const x=rk(a),y=rk(b);return x!=y?co(x,y):x==1?co(a.toLowerCase(),b.toLowerCase()):co(a,b)};
const fi=x=>isFinite(x)?x:U;
const RX=/\d+\.?\d*|"(?:[^"]|"")*"|\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?|[A-Za-z]+|<>|<=|>=|[-+*/^&=<>%(),]/g;
const cp=s=>[s.charCodeAt(0)&31,+s.slice(1)];
let val;
function parse(src){const t=src.match(RX);let i=0;
const bin=(n,o)=>()=>{let a=n();while(o.includes(t[i])){const p=t[i++],l=a,r=n();a=()=>bn(p,l(),r())}return a};
const prim=()=>{const x=t[i++];
if(+x==x)return()=>+x;
if(x[0]=='"')return()=>x.slice(1,-1).replaceAll('""','"');
if(x[0]=='('){const e=cm();i++;return e}
if(/^\$?[A-Z]\$?\d/.test(x)){const p=x.replace(/\$/g,'').split(':'),a=cp(p[0]),b=p[1]?cp(p[1]):a,q=[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];
if(!p[1]){const f=()=>val(a[0],a[1]);f.q=q;return f}
const f=()=>V;f.q=q;return f}
const w=x.toUpperCase();
if(t[i]=='('){const a=[];for(i++;t[i]!=')';i++){a.push(cm());if(t[i]!=',')break}i++;return()=>Object.hasOwn(FN,w)?FN[w](a):N}
return()=>w=='TRUE'?true:w=='FALSE'?false:N};
const un=()=>'-+'.includes(t[i])?((o,a)=>()=>{if(o=='+')return a();const x=tn(a());return ie(x)?x:-x||0})(t[i++],un()):prim();
const pc=()=>{let a=un();while(t[i]=='%'){i++;const b=a;a=()=>{const x=tn(b());return ie(x)?x:x/100}}return a};
let cm=pc;for(const o of'^,*/,+-,&,=<> < > <= >='.split(','))cm=bin(cm,o);
return cm()}
const cnst=c=>c[0]=="'"?c.slice(1):({TRUE:true,FALSE:false})[c]??(/^-?\d+(\.\d+)?$/.test(c)?+c:c);
const fmt=v=>ie(v)?v.e:typeof v!='boolean'?JSON.stringify(v):tt(v);
const ac=(a,l,h)=>a.length<l||a.length>h;
const tr=v=>ie(v)?v:Math.trunc(v);
const cl=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(val(c,r));return o};
const ag=(a,f)=>{const o=[];for(const t of a)for(const v of t.q?cl(t.q):[tn(t())]){if(ie(v))return v;typeof v=='number'&&o.push(v)}return f(o)};
const sd=(a,l)=>{if(ac(a,1,2))return V;const t=tt(a[0]());if(ie(t))return t;const n=a[1]?tr(tn(a[1]())):1;if(ie(n))return n;return n<0?V:l?t.slice(0,n):n?t.slice(-n):''};
const pt=(a,k)=>{if(ac(a,1,1))return V;let n=tr(tn(a[0]()));if(ie(n))return n;if(n<61||n>2958465)return U;const d=new Date((n-25569)*864e5);return d['getUTC'+['FullYear','Month','Date'][k]]()+(k&1)};
const lk=(v,L,t)=>{let f=-1;for(let k=0;k<L.length;k++){const x=L[k];if(x==null||ie(x)||rk(x)!=rk(v))continue;const o=ord(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
const bn=(o,a,b)=>{if(ie(a))return a;if(ie(b))return b;if(o=='&')return tt(a)+tt(b);if('<=>'.includes(o[0])){const r=ord(a,b);return eval('r'+(o=='='?'==':o=='<>'?'!=':o)+'0')}const x=tn(a),y=tn(b);if(ie(x))return x;if(ie(y))return y;if(o!='/'&&o!='^')return fi(o=='+'?x+y:o=='-'?x-y:x*y);if(o=='/')return y==0?D:fi(x/y);if(x==0)return y==0?U:y<0?D:0;return fi(x**y)};
const FN={
SUM:a=>ag(a,x=>fi(x.reduce((s,v)=>s+v,0))),
AVERAGE:a=>ag(a,x=>x.length?fi(x.reduce((s,v)=>s+v,0)/x.length):D),
MIN:a=>ag(a,x=>x.length?Math.min(...x):0),
MAX:a=>ag(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const t of a){if(t.q){for(const v of cl(t.q))typeof v=='number'&&n++}else{const v=t();if(v!=null&&typeof tn(v)=='number')n++}}return n},
IF:a=>{if(ac(a,2,3))return V;const c=tb(a[0]());if(ie(c))return c;return c?a[1]():a[2]?a[2]():false},
VLOOKUP:a=>{if(ac(a,3,4))return V;const v=a[0]();if(ie(v))return v;if(v==null)return A;const q=a[1].q;if(!q)return V;const c=tr(tn(a[2]())),p=a[3]?tb(a[3]()):true;if(ie(c))return c;if(ie(p))return p;if(c<1)return V;if(c>q[2]-q[0]+1)return R;const k=lk(v,cl([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?A:val(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(ac(a,2,3))return V;const q=a[0].q;if(!q)return V;let r=tr(tn(a[1]())),c=1;if(ie(r))return r;if(a[2]){c=tr(tn(a[2]()));if(ie(c))return c}else if(q[1]==q[3]){c=r;r=1}if(r<1||c<1)return V;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return R;return val(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(ac(a,2,3))return V;const v=a[0]();if(ie(v))return v;if(v==null)return A;const q=a[1].q;if(!q)return V;let t=a[2]?tr(tn(a[2]())):1;if(ie(t))return t;t=Math.sign(t);if(q[2]>q[0]&&q[3]>q[1])return A;const k=lk(v,cl(q),t);return k<0?A:k+1},
CONCAT:a=>{let s='';for(const t of a){for(const v of t.q?cl(t.q):[t()]){if(ie(v))return v;s+=tt(v)}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(ac(a,1,1))return V;const t=tt(a[0]());return t.length??t},
DATE:a=>{if(ac(a,3,3))return V;const y=tr(tn(a[0]())),m=tr(tn(a[1]())),d=tr(tn(a[2]()));for(const z of[y,m,d])if(ie(z))return z;if(y<1900||y>9999)return U;const s=Date.UTC(y,m-1,d)/864e5+25569;return s!=s||s<61||s>2958465?U:s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function book(txt){
const at={},F=[];
for(const l of txt.split('\n')){if(!l)continue;const t=l.indexOf('\t'),s=l.slice(t+1),c=l.charCodeAt(0)&31,r=+l.slice(1,t),g=s[0]=='=';
const cl={c,r,f:g,k:l.slice(0,t),a:g?parse(s.slice(1)):null};if(!g)cl.v=cnst(s);at[r*32+c]=cl;if(g)F.push(cl)}
let ci=new Set(),cy;
for(;;){cy=null;const st=[];
val=(c,r)=>{const x=at[r*32+c];if(!x||!x.f)return x?x.v:null;if(ci.has(x))return C;const k=st.indexOf(x);if(~k)return cy=st.slice(k),C;if(x.v==null){st.push(x);x.v=x.a()??0;st.pop()}return x.v};
F.map(f=>val(f.c,f.r));
if(!cy)break;
cy.map(x=>ci.add(x));
F.map(f=>f.v=void 0)}
return F.map(x=>x.k+'\t'+fmt(val(x.c,x.r))+'\n').join('')}
for(const id of fs.readdirSync(I)){let o='';try{o=book(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8'))}catch(e){}fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',o)}
