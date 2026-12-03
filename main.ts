import fs from 'node:fs'
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env
const X=c=>{throw{e:c}},u=v=>{if(v&&v.e)throw v;return v}
const $V='#VALUE!',$A='#N/A',$U='#NUM!',$D='#DIV/0!'
const NR=/^\s*[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?%?\s*$/i
const K=(r,c)=>String.fromCharCode(64+c)+r
function N(v){v=u(v);if(typeof v!='string')return+v;return NR.test(v)?parseFloat(v)/(/%\s*$/.test(v)?100:1):X($V)}
function T(v){u(v);return typeof v=='string'?v:v==null?'':v===+v?''+ +v.toPrecision(15):v?'TRUE':'FALSE'}
function B(v){u(v);if(typeof v!='string')return!!v;return{true:!0,false:!1}[v.toLowerCase()]??X($V)}
function C(a,b){return typeof a=='number'?a-b:typeof a=='string'?(a=a.toLowerCase(),b=b.toLowerCase(),(a>b)-(a<b)):!!a-!!b}
let RF=[]
const LV=['<>=<=','&','+-','*/','^']
function parse(s){let t=[],p=0;for(let m of s.matchAll(/"((?:[^"]|"")*)"|(\d+\.?\d*)|(\$?([A-Za-z])\$?(\d+)|[A-Za-z]+)|(<[=>]?|>=|[^\s])/g)){if(m[1]!=null)t.push(['s',m[1].replaceAll('""','"')]);else if(m[2]!=null)t.push(['n',+m[2]]);else if(m[3]!=null){if(m[5]!=null)t.push(['r',+m[5],m[4].charCodeAt(0)&31]);else{let w=m[3].toUpperCase();t.push(w=='TRUE'||w=='FALSE'?['l',w=='TRUE']:['w',w])}}else t.push(['o',m[6]])}
const k=()=>t[p],x=()=>t[p++];
const ex=d=>{if(d>4){if(k()?.[0]=='o'&&'+-'.includes(k()[1])){let o=x()[1];return['u',o,ex(5)]}let v=pr();while(k()?.[1]=='%'){x();v=['p',v]}return v}let l=ex(d+1);while(LV[d].includes(k()?.[1]))l=['b',x()[1],l,ex(d+1)];return l}
const pr=()=>{let q=x();if(!q)return['l',0];if(q[0]=='r'){RF.push(K(q[1],q[2]));if(k()?.[1]==':'){x();let m=x();if(m[1]<q[1]||m[1]==q[1]&&m[2]<q[2])[q,m]=[m,q];for(let r=q[1];r<=m[1];r++)for(let c=q[2];c<=m[2];c++)RF.push(K(r,c));return['g',q[1],q[2],m[1],m[2]]}return q}if(q[0]=='w'){if(k()?.[1]=='('){x();let a=[];for(;k()&&k()[1]!=')';){if(k()[1]==',')x();a.push(ex(0))}x();return['f',q[1],a]}return['n']}if(q[0]=='o'){let v=ex(0);return x(),v}return['l',q[1]]}
return ex(0)}
function solve(txt){
let cells={},order=[]
for(let m of txt.matchAll(/(\S+)\t(.*)/g)){let[,ref,ct]=m;
if(ct[0]=='='){RF=[];cells[ref]={a:parse(ct.slice(1)),r:RF};order.push(ref)}
else cells[ref]={v:ct[0]=="'"?ct.slice(1):{TRUE:!0,FALSE:!1}[ct]??(ct&&ct==+ct?+ct:ct)}}
const tb=([t,a,b,...r])=>t=='r'?[a,b,a,b]:t=='g'?[a,b,...r]:null
const vs=(r1,c1,r2,c2)=>{let o=[];for(;r1<=r2;r1++)for(let c=c1;c<=c2;c++)o.push(val(K(r1,c)));return o}
let succ={};for(let k of order)succ[k]=cells[k].r.filter(x=>cells[x]?.a)
let circ={};for(let k of order){let s={[k]:1},q=[...succ[k]];for(let x;x=q.pop();){if(x==k){circ[k]=1;break}if(!s[x]){s[x]=1;q.push(...succ[x])}}}
const val=k=>{let c=cells[k]||{v:null};if('w'in c)return c.w;try{return c.w=!c.a?c.v:circ[k]?{e:'#CIRC!'}:ev(c.a)}catch(x){return c.w=x}}
const tin=a=>N(ev(a))|0
const lk=(v,a,t)=>{let b=-1,i=0;for(let c of a){if(c!=null&&!c.e&&typeof c==typeof v){let d=C(c,v);if(!t){if(!d)return i}else if(t>0?d>0:d<0)break;else b=i}i++}return b}
const z=(v,w)=>v==null?(w==null||w===+w?0:typeof w=='string'?'':!1):v
const cmpO=(a,b,o)=>{a=z(a,b);b=z(b,a);let c=typeof a==typeof b?C(a,b):typeof a=='number'||typeof b=='boolean'?-1:1;return eval('c'+(o=='='?'==':o=='<>'?'!=':o)+'0')}
const ck=r=>isFinite(r)?r||0:X($U)
const ar=(o,x,y)=>{if(o=='/')return y?ck(x/y):X($D);if(o=='^')return x?ck(x**y):y?y<0?X($D):0:X($U);return ck(o=='+'?x+y:o=='-'?x-y:x*y)}
const it=(A,f)=>{for(let a of A){let w=tb(a);if(w)for(let v of vs(...w))f(v,1);else try{f(ev(a))}catch(x){f(x)}}}
const AM='IF23SUM19AVERAGE19MIN19MAX19COUNT19CONCAT19LEFT12RIGHT12LEN11DATE33YEAR11MONTH11DAY11VLOOKUP34INDEX23MATCH23'
const fn=(nm,A)=>{let L=A.length,[a,b,c,d]=A,m=AM.match(new RegExp('(^|\\d)'+nm+'(\\d)(\\d)'));if(!m)X('#NAME?');if(L<m[2]||L>m[3])X($V);switch(m.index){
case 0:return B(ev(a))?ev(b):L==3?ev(c):false
case 3:case 8:case 17:case 22:{let s=0,ct=0,mn=1/0,mx=-1/0;const add=x=>{s+=x;ct++;mn=x<mn?x:mn;mx=x>mx?x:mx};it(A,(v,r)=>{if(r){u(v);if(v===+v)add(v)}else add(N(v))});if(!isFinite(s))X($U);if(nm=='AVERAGE'&&!ct)X($D);return nm=='SUM'?s:nm=='AVERAGE'?s/ct:nm=='MIN'?ct?mn:0:ct?mx:0}
case 27:{let ct=0;it(A,(v,r)=>{if(v===+v)ct++;else if(!r&&(v===!0||v===!1||typeof v=='string'&&NR.test(v)))ct++});return ct}
case 34:{let o='';it(A,v=>o+=T(v));return o}
case 42:case 48:{let s=T(ev(a)),nn=L==2?tin(b):1;if(nn<0)X($V);return nm=='LEFT'?s.slice(0,nn):s.slice(-nn||9e9)}
case 55:return T(ev(a)).length
case 60:{let[Y,M,D]=A.map(tin);if(Y<1900||Y>9999)X($U);let t=Y*12+M-1,y2=t/12|0,m2=t-y2*12+1,s=(new Date(0).setUTCFullYear(y2,m2-1,1)+22091616e5)/864e5+D-1;if(s<61||s>2958465)X($U);return s}
case 66:case 72:case 79:{let f=tin(a);if(f<61||f>2958465)X($U);let g=new Date(-22091616e5+f*864e5);return nm=='YEAR'?g.getUTCFullYear():nm=='MONTH'?g.getUTCMonth()+1:g.getUTCDate()}
case 84:{let v=ev(a)??X($A),w=tb(b)||X($V),[r1,c1,r2,c2]=w,ci=tin(c),ap=L<4||B(ev(d));ci<1?X($V):ci>c2-c1+1?X('#REF!'):0;let ix=lk(v,vs(r1,c1,r2,c1),ap?1:0);if(ix<0)X($A);return u(val(K(r1+ix,c1+ci-1)))}
case 93:{let[r1,c1,r2,c2]=tb(a)||X($V),x=tin(b),y=L==2?1:tin(c);if(L==2&&r2==r1&&c2>c1)y=x,x=1;x<1||y<1?X($V):x>r2-r1+1||y>c2-c1+1?X('#REF!'):0;return u(val(K(r1+x-1,c1+y-1)))}
case 100:{let v=ev(a)??X($A),w=tb(b)||X($V),ty=L==3?Math.sign(tin(c)):1;if(w[2]-w[0]>0&&w[3]-w[1]>0)X($A);let ix=lk(v,vs(...w),ty);if(ix<0)X($A);return ix+1}}}
const ev=([t,a,b,c])=>{
if(t=='l')return a
if(t=='n')X('#NAME?')
if(t=='r')return u(val(K(a,b)))
if(t=='g')X($V)
if(t=='p')return N(ev(a))/100
if(t=='u')return a=='+'?ev(b):-N(ev(b))||0
if(t=='b'){let x=ev(b),y=ev(c);if(a=='&')return T(x)+T(y);if(LV[0].includes(a))return cmpO(x,y,a);return ar(a,N(x),N(y))}
return fn(a,b)}
let out='';for(let k of order){let v=val(k);out+=`${k}\t${v==null?'0':v===+v?v:typeof v=='string'?JSON.stringify(v):v.e||(v?'TRUE':'FALSE')}\n`}return out
}
for(let id of fs.readdirSync(I).sort()){try{let p=O+'/'+id,q=I+'/'+id;fs.mkdirSync(p,{recursive:!0});fs.writeFileSync(p+'/values.txt',solve(fs.readFileSync(q+'/workbook.txt','utf8')))}catch{}}
