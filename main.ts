const fs=require('fs');
let I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
let ER="#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!".split(' ');
let FN="SUM AVERAGE MIN MAX COUNT IF VLOOKUP INDEX MATCH CONCAT LEFT RIGHT LEN DATE YEAR MONTH DAY".split(' ');
let MN="1111123221113111",MX="999993433922213111";
let OPS=['+','-','*','/','^','&','=','<>','<','>','<=','>='],PR=[3,3,4,4,5,2,1,1,1,1,1,1];
let F=Math.floor,TR=Math.trunc;
let C,T,p,R,cyc;
let ie=v=>v&&typeof v=='object';
let rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
let tn=v=>{if(typeof v=='number')return v;if(typeof v=='boolean')return v?1:0;if(v==null)return 0;let s=v.trim();if(!/^[+-]?(\d+(\.\d+)?|\.\d+)([eE][+-]?\d+)?%?$/.test(s))throw 1;let x=parseFloat(s);return s.endsWith('%')?x/100:x};
let tt=v=>typeof v=='string'?v:v==null?'':typeof v=='boolean'?(v?'TRUE':'FALSE'):String(Number(v.toPrecision(15)));
let tb=v=>{if(typeof v=='boolean')return v;if(typeof v=='number')return v!=0;if(v==null)return false;let u=v.toUpperCase();if(u=='TRUE')return true;if(u=='FALSE')return false;throw 1};
let ti=v=>TR(tn(v));
let cmp=(a,b)=>{if(a==null&&b==null)return 0;if(a==null)a=[0,'',false][rk(b)];else if(b==null)b=[0,'',false][rk(a)];let x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
let dfc=(y,m,d)=>{y-=m<=2?1:0;let e=F(y/400),o=y-e*400;return e*146097+o*365+F(o/4)-F(o/100)+F((153*(m+(m>2?-3:9))+2)/5)+d-1-719468};
let cv=id=>{let c=C[id];if(!c)return null;if(!c.a)return c.v;if(c.m!==undefined)return c.m;if(cyc[id])return c.m=[6];try{c.m=ev(c.a)}catch(e){c.m=[typeof e=='number'?e:1]}return c.m};
let ir=n=>n[0]==3||n[0]==4;
let rc=n=>{if(n[0]==3)return[1,1,[cv(n[1])]];let a=n[1],b=n[2],c=n[3],d=n[4],s=[];for(let r=b;r<=d;r++)for(let k=a;k<=c;k++)s.push(cv(r*26+k));return[c-a+1,d-b+1,s]};
let look=(v,cs,t)=>{let b=-1;for(let i=0;i<cs.length;i++){let c=cs[i];if(c==null||ie(c)||rk(c)!=rk(v))continue;let k=cmp(c,v);if(t==0){if(k==0)return i}else if(t==1){if(k>0)break;b=i}else{if(k<0)break;b=i}}return b};
let pk=()=>T[p]&&T[p][0]==3?T[p][1]:'';
let pe=mp=>{let l=pp();while(p<T.length&&T[p][0]==3){let c=OPS.indexOf(T[p][1]);if(c<0||PR[c]<mp)break;p++;l=[7,c,l,pe(PR[c]+1)]}return l};
let pp=()=>{let n=ps();while(pk()=='%'){p++;n=[6,2,n]}return n};
let ps=()=>{if(pk()=='-'){p++;return[6,0,ps()]}if(pk()=='+'){p++;return[6,1,ps()]}return pm()};
let pm=()=>{let t=T[p++];
 if(t[0]<2)return[t[0],t[1]];
 if(t[1]=='('){let n=pe(1);p++;return n}
 let u=t[1].toUpperCase();
 if(pk()=='('){p++;let a=pa();p++;return[8,FN.indexOf(u),...a]}
 if(u=='TRUE')return[2,true];
 if(u=='FALSE')return[2,false];
 let m=u.match(/^\$?([A-Z])\$?(\d+)$/);
 if(m){let r=+m[2];if(r>=1&&r<=999){let c=m[1].charCodeAt(0)-65,id=r*26+c;R.push(id);
  if(pk()==':'){p++;let m2=T[p++][1].toUpperCase().match(/^\$?([A-Z])\$?(\d+)$/);if(!m2)return[5];let c2=m2[1].charCodeAt(0)-65,r2=+m2[2],a=Math.min(c,c2),b=Math.min(r,r2),cc=Math.max(c,c2),d=Math.max(r,r2);for(let y=b;y<=d;y++)for(let x=a;x<=cc;x++)R.push(y*26+x);return[4,a,b,cc,d]}
  return[3,id]}}
 return[5]};
let pa=()=>{let a=[];if(pk()==')')return a;for(;;){if(pk()==','||pk()==')')a.push([9]);else a.push(pe(1));if(pk()==','){p++;if(pk()==')')break;continue}break}return a};
let parse=s=>{T=[];let re=/(\d+(?:\.\d+)?|\.\d+)(?:[eE][+-]?\d+)?|"((?:[^"]|"")*)"|([A-Za-z_$][\w$]*)|<=|>=|<>|./g,m;while(m=re.exec(s)){if(m[1]!=null)T.push([0,+m[0]]);else if(m[2]!=null)T.push([1,m[2].replace(/""/g,'"')]);else if(m[3]!=null)T.push([2,m[3]]);else if(m[0]!=' ')T.push([3,m[0]])}p=0;return pe(1)};
