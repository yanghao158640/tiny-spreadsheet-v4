const fs=require('fs');
let I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
let ER="#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!".split(' ');
let FN="SUM AVERAGE MIN MAX COUNT IF VLOOKUP INDEX MATCH CONCAT LEFT RIGHT LEN DATE YEAR MONTH DAY".split(' ');
let MN="1111123221113111",MX="999993433922213111";
let OPS=['+','-','*','/','^','&','=','<>','<','>','<=','>='],PR=[3,3,4,4,5,2,1,1,1,1,1,1];
let F=Math.floor,TR=Math.trunc;
let C,T,p,R,cyc;
let ie=v=>v&&typeof v=='object';
let rk=v=>typeof v=='number'?0:typeof v=='string'?1:typeof v=='boolean'?2:3;
let tn=v=>{if(typeof v=='number')return v;if(typeof v=='boolean')return v?1:0;if(v==null)return 0;let s=v.trim();if(!/^[+-]?(\d+(\.\d+)?|\.\d+)([eE][+-]?\d+)?%?$/.test(s))throw 1;let x=parseFloat(s);return s.endsWith('%')?x/100:x};
let tt=v=>typeof v=='string'?v:v==null?'':typeof v=='boolean'?(v?'TRUE':'FALSE'):String(Number(v.toPrecision(15)));
let tb=v=>{if(typeof v=='boolean')return v;if(typeof v=='number')return v!=0;if(v==null)return false;let u=v.toUpperCase();if(u=='TRUE')return true;if(u=='FALSE')return false;throw 1};
let ti=v=>TR(tn(v));
let cmp=(a,b)=>{if(a==null&&b==null)return 0;if(a==null)a=[0,'',false][rk(b)];else if(b==null)b=[0,'',false][rk(a)];let x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
let dfc=(y,m,d)=>{y-=m<=2?1:0;let e=F(y/400),o=y-e*400;return e*146097+o*365+F(o/4)-F(o/100)+F((153*(m+(m>2?-3:9))+2)/5)+d-1-719468};
let cv=id=>{let c=C[id];if(!c)return null;if(!c.a)return c.v;if(c.m!==undefined)return c.m;if(cyc[id])return c.m=[6];try{c.m=ev(c.a)}catch(e){c.m=[typeof e=='number'?e:1]}return c.m};
let ir=n=>n[0]==3||n[0]==4;
let rc=n=>{if(n[0]==3)return[1,1,[cv(n[1])]];let a=n[1],b=n[2],c=n[3],d=n[4],s=[];for(let r=b;r<=d;r++)for(let k=a;k<=c;k++)s.push(cv(r*26+k));return[c-a+1,d-b+1,s]};
let look=(v,cs,t,st)=>{let b=-1;for(let i=0;i<cs.length;i+=st){let c=cs[i];if(rk(c)!=rk(v))continue;let k=cmp(c,v);if(!t){if(!k)return i}else if(t>0){if(k>0)break;b=i}else{if(k<0)break;b=i}}return b};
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
let ev=(n,r)=>{let t=n[0];
 if(t<3)return n[1];
 if(t==3){let v=cv(n[1]);if(r)return[1,1,[v]];if(ie(v))throw v[0];return v}
 if(t==4){if(!r)throw 1;return rc(n)}
 if(t==5)throw 3;
 if(t==9)return null;
 if(t==6){if(n[1]==1)return ev(n[2]);let x=tn(ev(n[2]));x=n[1]==2?x/100:-x;if(!isFinite(x))throw 5;return x}
 if(t==7){let c=n[1],a,b,x;
  if(c==5)return tt(ev(n[2]))+tt(ev(n[3]));
  if(c>=6){a=ev(n[2]);b=ev(n[3]);x=cmp(a,b);return!!([2,5,4,1,6,3][c-6]>>x+1&1)}
  a=tn(ev(n[2]));b=tn(ev(n[3]));
  if(c==3){if(!b)throw 0;x=a/b}
  else if(c==4){if(!a){if(!b)throw 5;if(b<0)throw 0;return 0}x=Math.pow(a,b)}
  else x=c==0?a+b:c==1?a-b:a*b;
  if(!isFinite(x))throw 5;return x}
 return call(n)};
let gv=x=>{if(ie(x))throw x[0];return x};
let call=n=>{let f=n[1];if(f<0)throw 3;let A=n.slice(2),na=A.length;
 if(na<+MN[f]||+MX[f]<9&&na>+MX[f])throw 1;
 if(f<4||f==9){let s=0,c=0,mn=1/0,mx=-1/0,str='',ad=v=>{s+=v;c++;if(v<mn)mn=v;if(v>mx)mx=v};
  for(let a of A){let x=ev(a,1);
   if(ie(x)){for(let v of x[2]){if(ie(v))throw v[0];if(f==9)str+=tt(v);else if(typeof v=='number')ad(v)}}
   else if(f==9)str+=tt(x);else ad(tn(x))}
  if(f==1&&!c)throw 0;if(f<2&&!isFinite(s))throw 5;
  return f==9?str:f==0?s:f==1?s/c:c?(f==2?mn:mx):0}
 if(f==4){let c=0;for(let a of A){let x;try{x=ev(a,1)}catch(e){continue}
   if(ie(x)){for(let v of x[2])if(typeof v=='number')c++}
   else{let k=rk(x);if(k==1){try{tn(x);c++}catch(e){}}else if(k<3)c++}}return c}
 if(f==5)return tb(ev(A[0]))?ev(A[1]):na>2?ev(A[2]):false;
 if(f==6||f==8){let v=ev(A[0]);if(v==null)throw 4;if(!ir(A[1]))throw 1;let[w,h,cs]=rc(A[1]);
  if(f==6){let col=ti(ev(A[2])),ap=na>3?tb(ev(A[3])):true;if(col<1)throw 1;if(col>w)throw 2;let ix=look(v,cs,ap?1:0,w);if(ix<0)throw 4;return gv(cs[ix+col-1])}
  let t=na>2?Math.sign(ti(ev(A[2]))):1;if(h>1&&w>1)throw 4;let ix=look(v,cs,t,1);if(ix<0)throw 4;return ix+1}
 if(f==7){if(!ir(A[0]))throw 1;let[w,h,cs]=rc(A[0]);let r=ti(ev(A[1])),c;if(na>2)c=ti(ev(A[2]));else if(h==1&&w>1){c=r;r=1}else c=1;if(r<1||c<1)throw 1;if(r>h||c>w)throw 2;return gv(cs[(r-1)*w+c-1])}
 if(f<12){let s=tt(ev(A[0])),n=na>1?ti(ev(A[1])):1;if(n<0)throw 1;return f==10?s.slice(0,n):s.slice(-n||s.length)}
 if(f==12)return tt(ev(A[0])).length;
 if(f==13){let y=ti(ev(A[0])),m=ti(ev(A[1])),d=ti(ev(A[2]));if(y<1900||y>9999)throw 5;let t=y*12+m-1,y2=F(t/12),s=dfc(y2,t-y2*12+1,d)+25569;if(!(s>=61&&s<=2958465))throw 5;return s}
 let s=F(tn(ev(A[0])));if(!(s>=61&&s<=2958465))throw 5;let z=s+693899,e=F(z/146097),doe=z-e*146097,yoe=F((doe-F(doe/1460)+F(doe/36524)-F(doe/146096))/365),y=yoe+e*400,doy=doe-(365*yoe+F(yoe/4)-F(yoe/100)),mp=F((5*doy+2)/153),d=doy-F((153*mp+2)/5)+1,m=mp+(mp<10?3:-9);y+=m<=2?1:0;return[y,m,d][f-14]};
for(let id of fs.readdirSync(I)){
 C={};cyc={};let FF=[],isF={},ord=[];
 let txt=fs.readFileSync(I+'/'+id+'/workbook.txt','utf8');
 for(let ln of txt.split('\n')){if(!ln)continue;let t=ln.indexOf('\t'),rf=ln.slice(0,t),c=ln.slice(t+1),cid=+rf.slice(1)*26+rf.charCodeAt(0)-65;
  if(c[0]=='='){R=[];C[cid]={a:parse(c.slice(1)),d:R};FF.push(cid);isF[cid]=1;ord.push([rf,cid])}
  else if(c[0]=="'")C[cid]={v:c.slice(1)};
  else if(c=='TRUE')C[cid]={v:true};
  else if(c=='FALSE')C[cid]={v:false};
  else if(/^-?\d+(\.\d+)?$/.test(c))C[cid]={v:+c};
  else C[cid]={v:c}}
 for(let k of FF)C[k].e=C[k].d.filter(x=>isF[x]);
 for(let k of FF){let st=C[k].e.slice(),sn={};while(st.length){let x=st.pop();if(x==k){cyc[k]=1;break}if(sn[x])continue;sn[x]=1;st.push(...C[x].e)}}
 let out='';
 for(let[rf,cid]of ord){let v=cv(cid);out+=rf+'\t'+(v==null?'0':typeof v=='number'?String(v):typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?(v?'TRUE':'FALSE'):ER[v[0]])+'\n'}
 fs.mkdirSync(O+'/'+id,{recursive:true});
 fs.writeFileSync(O+'/'+id+'/values.txt',out);
}
