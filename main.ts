fs=require('fs');
({MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env);
ER="#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!".split(' ');
FN="SUM AVERAGE MIN MAX COUNT IF VLOOKUP INDEX MATCH CONCAT LEFT RIGHT LEN DATE YEAR MONTH DAY".split(' ');
MN="11111232211113111";MX="99999343392213111";
OPS="+ - * / ^ & = <> < > <= >=".split(' ');PR="334452111111";
F=Math.floor;
RE=/(\d+(\.\d+)?|\.\d+)([eE][+-]?\d+)?|"(([^"]|"")*)"|([A-Za-z_$][\w$]*)|<=|>=|<>|./g;
ie=v=>v&&typeof v=='object';
rk=v=>typeof v=='number'?0:typeof v=='string'?1:typeof v=='boolean'?2:3;
tn=(v,k,s)=>{k=rk(v);if(!k)return v;if(k==2)return v?1:0;if(k==3)return 0;s=v.trim();if(!/^[+-]?(\d*\.\d+|\d+)(e[+-]?\d+)?%?$/i.test(s))throw 1;return parseFloat(s)/(s.endsWith('%')?100:1)};
tt=(v,k)=>{k=rk(v);return k==1?v:k==3?'':k==2?v?'TRUE':'FALSE':String(Number(v.toPrecision(15)))};
tb=(v,k,u)=>{k=rk(v);if(k==2)return v;if(!k)return!!v;if(k==3)return!1;u=v.toUpperCase();if(u=='TRUE'||u=='FALSE')return u=='TRUE';throw 1};
ti=v=>Math.trunc(tn(v));
cmp=(a,b,x,y)=>{if(a==null&&b==null)return 0;if(a==null)a=[0,'',!1][rk(b)];if(b==null)b=[0,'',!1][rk(a)];x=rk(a);y=rk(b);if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
dfc=(y,m,d,e,o)=>{y-=m<=2?1:0;e=F(y/400);o=y-e*400;return e*146097+o*365+F(o/4)-F(o/100)+F((153*(m+(m>2?-3:9))+2)/5)+d-1-719468};
rf=(u,m)=>{m=u.match(/^\$?([A-Z])\$?(\d+)$/);return m&&+m[2]>0&&+m[2]<1000?[m[1].charCodeAt()-65,+m[2]]:0};
gv=x=>{if(ie(x))throw x[0];return x};
vl=x=>{if(ie(x)){if(x.length<3)return gv(x[0]);throw 1}return x};
cells=x=>x.length<3?[1,1,x]:x;
rc2=(a,b,c,d,s,r,k)=>{s=[];for(r=b;r<=d;r++)for(k=a;k<=c;k++)s.push(cv(r*26+k));return[c-a+1,d-b+1,s]};
look=(v,cs,t,st,b,i,c,k)=>{b=-1;for(i=0;i<cs.length;i+=st){c=cs[i];if(rk(c)!=rk(v))continue;k=cmp(c,v);if(!t){if(!k)return i}else if(t>0){if(k>0)break;b=i}else{if(k<0)break;b=i}}return b};
cv=(id,c,sT,sp)=>{c=C[id];if(!c)return null;if(!c.T)return c.v;if(c.m!==undefined)return c.m;if(cyc[id])return c.m=[6];sT=T;sp=p;T=c.T;p=0;R=[];D=0;try{c.m=vl(pe(1))}catch(e){c.m=[typeof e=='number'?e:1]}T=sT;p=sp;return c.m};
isRef=(a,i,e,ok)=>{i=a[0];e=a[1];while(i<e&&T[i][1]=='(')i++;ok=()=>i<e&&T[i][0]==2&&rf(T[i][1].toUpperCase())&&(i++,true);if(!ok())return!1;if(i<e&&T[i][1]==':'){i++;if(!ok())return!1}while(i<e&&T[i][1]==')')i++;return i==e};
pk=()=>T[p]&&T[p][0]==3?T[p][1]:'';
pe=(mp,l,c,q,a,b,x)=>{l=px();while(pk()){c=OPS.indexOf(pk());q=+PR[c];if(c<0||q<mp)break;p++;
 if(D){pe(q+1);continue}
 if(c==5)l=tt(vl(l))+tt(vl(pe(q+1)));
 else if(c>=6){a=vl(l);l=!!([2,5,1,4,3,6][c-6]>>cmp(a,vl(pe(q+1)))+1&1)}
 else{a=tn(vl(l));b=tn(vl(pe(q+1)));
  if(c==3){if(!b)throw 0;x=a/b}else if(c==4){if(!a){if(!b)throw 5;if(b<0)throw 0;x=0}else x=Math.pow(a,b)}else x=c==0?a+b:c==1?a-b:a*b;
  if(!isFinite(x))throw 5;l=x}}
 return l};
px=(n,q)=>{q=pk();
 if(q=='-'||q=='+'){p++;n=px();if(!D){if(q=='-'){n=-tn(vl(n));if(!isFinite(n))throw 5}else n=vl(n)}}
 else n=pm();
 while(pk()=='%'){p++;if(!D){n=tn(vl(n))/100;if(!isFinite(n))throw 5}}
 return n};
pm=(t,u,A,f,sp,q,c,r,q2,c2,r2,y,x)=>{t=T[p++];
 if(t[0]<2)return t[1];
 if(t[1]=='('){x=pe(1);p++;return x}
 u=t[1].toUpperCase();
 if(pk()=='('){p++;A=pa();p++;if(D)return null;f=FN.indexOf(u);if(f<0)throw 3;if(A.length<+MN[f]||+MX[f]<9&&A.length>+MX[f])throw 1;sp=p;x=call(f,A);p=sp;return x}
 if(u=='TRUE'||u=='FALSE')return u=='TRUE';
 q=rf(u);
 if(q){c=q[0];r=q[1];R.push(r*26+c);
  if(pk()==':'){p++;q2=rf(T[p++][1].toUpperCase());if(!q2){if(D)return null;throw 3}c2=q2[0];r2=q2[1];if(c>c2)[c,c2]=[c2,c];if(r>r2)[r,r2]=[r2,r];for(y=r;y<=r2;y++)for(x=c;x<=c2;x++)R.push(y*26+x);if(D)return null;return rc2(c,r,c2,r2)}
  if(D)return null;return[cv(r*26+c)]}
 if(D)return null;throw 3};
pa=(a,d,s)=>{a=[];if(pk()==')')return a;d=D;D=1;for(;;){s=p;if(pk()!=','&&pk()!=')')pe(1);a.push([s,p]);if(pk()==','){p++;if(pk()==')')break;continue}break}D=d;return a};
tk=(s,m)=>{T=[];RE.lastIndex=0;while(m=RE.exec(s)){if(m[1]!=null)T.push([0,+m[0]]);else if(m[4]!=null)T.push([1,m[4].replace(/""/g,'"')]);else if(m[6]!=null)T.push([2,m[6]]);else if(m[0]!=' ')T.push([3,m[0]])}};
call=(f,A,na,av,vv,x,v,k,s,c,mn,mx,str,ad,w,h,cs,ix,col,ap,t,r,y,m,d,z,e,doe,yoe,doy,mp,i)=>{na=A.length;av=i=>A[i][0]==A[i][1]?null:(p=A[i][0],pe(1));vv=i=>vl(av(i));
 if(f<4||f==9){s=0;c=0;mn=1/0;mx=-1/0;str='';ad=v=>{s+=v;c++;if(v<mn)mn=v;if(v>mx)mx=v};
  for(i=0;i<na;i++){x=av(i);
   if(ie(x)){for(v of x.length<3?x:x[2]){if(ie(v))throw v[0];if(f==9)str+=tt(v);else if(!rk(v))ad(v)}}
   else if(f==9)str+=tt(x);else ad(tn(x))}
  if(f==1&&!c)throw 0;if(f<2&&!isFinite(s))throw 5;return f==9?str:f==0?s:f==1?s/c:c?(f==2?mn:mx):0}
 if(f==4){c=0;for(i=0;i<na;i++){try{x=av(i)}catch(e){continue}
   if(ie(x)){for(v of x.length<3?x:x[2])if(!rk(v))c++}
   else{k=rk(x);try{if(k==1)tn(x);if(k<3)c++}catch(e){}}}return c}
 if(f==5)return tb(vv(0))?vv(1):na>2?vv(2):false;
 if(f==6||f==8){v=vv(0);if(v==null)throw 4;if(!isRef(A[1]))throw 1;[w,h,cs]=cells(av(1));
  if(f==6){col=ti(vv(2));ap=na>3?tb(vv(3)):true;if(col<1)throw 1;if(col>w)throw 2;ix=look(v,cs,ap?1:0,w);if(ix<0)throw 4;return gv(cs[ix+col-1])}
  t=na>2?Math.sign(ti(vv(2))):1;if(h>1&&w>1)throw 4;ix=look(v,cs,t,1);if(ix<0)throw 4;return ix+1}
 if(f==7){if(!isRef(A[0]))throw 1;[w,h,cs]=cells(av(0));r=ti(vv(1));if(na>2)c=ti(vv(2));else if(h==1&&w>1){c=r;r=1}else c=1;if(r<1||c<1)throw 1;if(r>h||c>w)throw 2;return gv(cs[(r-1)*w+c-1])}
 if(f<12){s=tt(vv(0));c=na>1?ti(vv(1)):1;if(c<0)throw 1;return f==10?s.slice(0,c):s.slice(-c||s.length)}
 if(f==12)return tt(vv(0)).length;
 if(f==13){y=ti(vv(0));m=ti(vv(1));d=ti(vv(2));if(y<1900||y>9999)throw 5;t=y*12+m-1;y=F(t/12);s=dfc(y,t-y*12+1,d)+25569;if(!(s>=61&&s<=2958465))throw 5;return s}
 s=F(tn(vv(0)));if(!(s>=61&&s<=2958465))throw 5;z=s+693899;e=F(z/146097);doe=z-e*146097;yoe=F((doe-F(doe/1460)+F(doe/36524)-F(doe/146096))/365);y=yoe+e*400;doy=doe-(365*yoe+F(yoe/4)-F(yoe/100));mp=F((5*doy+2)/153);d=doy-F((153*mp+2)/5)+1;m=mp+(mp<10?3:-9);y+=m<=2?1:0;return[y,m,d][f-14]};
for(id of fs.readdirSync(I)){C={};cyc={};FF=[];isF={};ord=[];
 txt=fs.readFileSync(I+'/'+id+'/workbook.txt','utf8');
 for(ln of txt.split('\n')){if(!ln)continue;t=ln.indexOf('\t');rs=ln.slice(0,t);c=ln.slice(t+1);cid=+rs.slice(1)*26+rs.charCodeAt()-65;
  if(c[0]=='='){tk(c.slice(1));R=[];D=1;p=0;pe(1);C[cid]={T:T,d:R};FF.push(cid);isF[cid]=1;ord.push([rs,cid])}
  else C[cid]={v:c[0]=="'"?c.slice(1):c=='TRUE'?!0:c=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(c)?+c:c}}
 for(k of FF)C[k].e=C[k].d.filter(x=>isF[x]);
 for(k of FF){st=C[k].e.slice();sn={};while(st.length){x=st.pop();if(x==k){cyc[k]=1;break}if(sn[x])continue;sn[x]=1;st.push(...C[x].e)}}
 out='';for([rs,cid]of ord){v=cv(cid);out+=rs+'\t'+(v==null?'0':typeof v=='number'?String(v):typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?(v?'TRUE':'FALSE'):ER[v[0]])+'\n'}
 fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',out)}
