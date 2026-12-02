fs=require('fs');
({MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env);
ER="#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!".split(' ');
FN="SUM AVERAGE MIN MAX COUNT IF VLOOKUP INDEX MATCH CONCAT LEFT RIGHT LEN DATE YEAR MONTH DAY".split(' ');
MN="11111232211113111";MX="99999343392213111";
OPS="+ - * / ^ & = <> < > <= >=".split(' ');PR="334452111111";
F=Math.floor;
ie=v=>v&&typeof v=='object';
rk=v=>"nsb".indexOf((typeof v)[0]);
th=n=>{throw n};
tn=(v,k,s)=>{k=rk(v);if(k!=1)return!k?v:k==2?v?1:0:0;s=v.trim();if(!/^[+-]?(\d*\.\d+|\d+)(e[+-]?\d+)?%?$/i.test(s))th(1);return parseFloat(s)/(s.endsWith('%')?100:1)};
tt=(v,k)=>{k=rk(v);return k==1?v:k<0?'':k==2?v?'TRUE':'FALSE':+v.toPrecision(15)+''};
tb=(v,k,u)=>{k=rk(v);if(k!=1)return k==2?v:!k?!!v:!1;u=v.toUpperCase();if(u=='TRUE'||u=='FALSE')return u=='TRUE';th(1)};
ti=v=>Math.trunc(tn(v));
cp=(a,b,x,y)=>{if(a==null&&b==null)return 0;if(a==null)a=[0,'',!1][rk(b)];if(b==null)b=[0,'',!1][rk(a)];x=rk(a);y=rk(b);if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return(a>b)-(a<b)};
rf=(u,m)=>{m=u.match(/^\$?([A-Z])\$?(\d+)$/);return m&&+m[2]&&+m[2]<1000?[m[1].charCodeAt()-65,+m[2]]:0};
gv=x=>{if(ie(x))th(x[0]);return x};
lk=(v,cs,t,st,b,i,c,k)=>{b=-1;for(i=0;i<cs.length;i+=st){c=cs[i];if(rk(c)!=rk(v))continue;k=cp(c,v);if(!t){if(!k)return i}else if(t>0?k>0:k<0)break;else b=i}return b};
cv=(id,c)=>{c=C[id];if(!c)return null;if(!('a'in c))return c.v;if('m'in c)return c.m;if(cyc[id])return c.m=[6];try{c.m=ev(c.a)}catch(e){c.m=[rk(e)?1:e]}return c.m};
rc=(n,s,r,k)=>{s=[];for(r=n[2];r<=n[4];r++)for(k=n[1];k<=n[3];k++)s.push(cv(r*26+k));return[n[3]-n[1]+1,n[4]-n[2]+1,s]};
pk=()=>T[p]?.[0]==3?T[p][1]:'';
pe=(mp,l,c,q)=>{l=px();while(q=pk()){c=OPS.indexOf(q);q=+PR[c];if(c<0||q<mp)break;p++;l=[c,l,pe(q+1)]}return l};
px=(n,q)=>{q=pk();if(q=='-'||q=='+'){p++;n=[q=='-'?12:13,px()]}else n=pm();while(pk()=='%'){p++;n=[14,n]}return n};
pm=(t,u,A,f,q,c,r,c2,r2,y,x)=>{t=T[p++];
 if(t[0]<2)return t[1];
 if(t[1]=='('){x=pe(1);p++;return x}
 u=t[1].toUpperCase();
 if(pk()=='('){p++;A=[];if(pk()!=')')while(1){A.push(pk()==','||pk()==')'?null:pe(1));if(pk()!=',')break;p++;if(pk()==')')break}p++;f=FN.indexOf(u);return f<0?[17]:[18+f,...A]}
 if(u=='TRUE'||u=='FALSE')return u=='TRUE';
 q=rf(u);
 if(q){c=q[0];r=q[1];R.push(r*26+c);
  if(pk()==':'){p++;q=rf(T[p++][1].toUpperCase());if(!q)return[17];c2=q[0];r2=q[1];if(c>c2)[c,c2]=[c2,c];if(r>r2)[r,r2]=[r2,r];for(y=r;y<=r2;y++)for(x=c;x<=c2;x++)R.push(y*26+x);return[16,c,r,c2,r2]}
  return[15,r*26+c]}
 return[17]};
tk=(s,m,r)=>{T=[];r=/\s*(?:(\d*\.\d+|\d+)([eE][+-]?\d+)?|"(([^"]|"")*)"|([\w$]+)|(<=|>=|<>|.))/g;while(m=r.exec(s))m[1]?T.push([0,+m[0]]):m[3]!=null?T.push([1,m[3].replace(/""/g,'"')]):m[5]?T.push([2,m[5]]):T.push([3,m[6]])};
ev=(n,r,t,v,a,b,x)=>{if(!n||typeof n!='object')return n;t=n[0];
 if(t<12){
  if(t==5)return tt(ev(n[1]))+tt(ev(n[2]));
  if(t>5)return!!("251436"[t-6]>>cp(ev(n[1]),ev(n[2]))+1&1);
  a=tn(ev(n[1]));b=tn(ev(n[2]));
  if(t==3&&!b)th(0);if(t==4&&!a){if(!b)th(5);if(b<0)th(0)}
  x=t==0?a+b:t==1?a-b:t==2?a*b:t==3?a/b:Math.pow(a,b);if(!isFinite(x))th(5);return x}
 if(t<15){
  if(t==13)return ev(n[1]);
  x=tn(ev(n[1]));x=t==14?x/100:-x;if(!isFinite(x))th(5);return x}
 if(t==15){v=cv(n[1]);return r?[1,1,[v]]:gv(v)}
 if(t==16){if(!r)th(1);return rc(n)}
 if(t==17)th(3);
 return call(n)};
call=(n,f,A,na,vv,x,v,k,s,c,mn,mx,str,ad,w,h,cs,ix,t,r,y,m,d,e,i)=>{f=n[0]-18;A=n.slice(1);na=A.length;
 if(na<+MN[f]||+MX[f]<9&&na>+MX[f])th(1);
 vv=i=>ev(A[i]);
 if(f<5||f==9){s=0;c=0;mn=1/0;mx=-1/0;str='';ad=v=>{s+=v;c++;if(v<mn)mn=v;if(v>mx)mx=v};
  for(i=0;i<na;i++){try{x=ev(A[i],1)}catch(e){if(f==4)continue;throw e}
   if(ie(x)){for(v of x[2]){if(f==4){if(!rk(v))c++}else{if(ie(v))th(v[0]);if(f==9)str+=tt(v);else if(!rk(v))ad(v)}}}
   else if(f==4){k=rk(x);try{if(k==1)tn(x);if(k>=0)c++}catch(e){}}
   else if(f==9)str+=tt(x);else ad(tn(x))}
  if(f==4)return c;if(f==1&&!c)th(0);if(f<2&&!isFinite(s))th(5);return f==9?str:f==0?s:f==1?s/c:c?(f==2?mn:mx):0}
 if(f==5)return tb(vv(0))?vv(1):na>2?vv(2):!1;
 if(f==6||f==8){v=vv(0);if(v==null)th(4);if(!(A[1]&&A[1][0]>14&&A[1][0]<17))th(1);[w,h,cs]=ev(A[1],1);
  if(f==6){x=ti(vv(2));t=na>3?tb(vv(3))?1:0:1;if(x<1)th(1);if(x>w)th(2)}else{t=na>2?Math.sign(ti(vv(2))):1;if(h>1&&w>1)th(4)}
  ix=lk(v,cs,t,f==6?w:1);if(ix<0)th(4);return f==6?gv(cs[ix+x-1]):ix+1}
 if(f==7){if(!(A[0]&&A[0][0]>14&&A[0][0]<17))th(1);[w,h,cs]=ev(A[0],1);r=ti(vv(1));if(na>2)c=ti(vv(2));else if(h==1&&w>1){c=r;r=1}else c=1;if(r<1||c<1)th(1);if(r>h||c>w)th(2);return gv(cs[(r-1)*w+c-1])}
 if(f<13){s=tt(vv(0));if(f==12)return s.length;c=na>1?ti(vv(1)):1;if(c<0)th(1);return f==10?s.slice(0,c):s.slice(-c||s.length)}
 if(f==13){y=ti(vv(0));m=ti(vv(1));d=ti(vv(2));if(y<1900||y>9999)th(5);t=y*12+m-1;y=F(t/12);m=t-y*12+1;y-=m<3;e=F(y/400);x=y-e*400;s=e*146097+x*365+F(x/4)-F(x/100)+F((153*(m+(m>2?-3:9))+2)/5)+d-1-693899;if(!(s>=61&&s<=2958465))th(5);return s}
 s=F(tn(vv(0)));if(!(s>=61&&s<=2958465))th(5);x=s+693899;e=F(x/146097);v=x-e*146097;k=F((v-F(v/1460)+F(v/36524)-F(v/146096))/365);y=k+e*400;x=v-(365*k+F(k/4)-F(k/100));c=F((5*x+2)/153);d=x-F((153*c+2)/5)+1;m=c+(c<10?3:-9);y+=m<3;return[y,m,d][f-14]};
for(id of fs.readdirSync(I)){C={};cyc={};FF=[];
 txt=fs.readFileSync(I+'/'+id+'/workbook.txt','utf8');
 for(ln of txt.split('\n')){if(!ln)continue;[rs,c]=ln.split('\t');cid=+rs.slice(1)*26+rs.charCodeAt()-65;
  if(c[0]=='='){tk(c.slice(1));R=[];p=0;C[cid]={a:pe(1),d:R};FF.push(cid)}
  else C[cid]={v:c[0]=="'"?c.slice(1):c=='TRUE'?!0:c=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(c)?+c:c}}
 for(k of FF)C[k].e=C[k].d.filter(x=>C[x]&&'a'in C[x]);
 for(k of FF){st=[...C[k].e];sn={};while(st.length){x=st.pop();if(x==k){cyc[k]=1;break}if(!sn[x]){sn[x]=1;st.push(...C[x].e)}}}
 out='';for(k of FF){v=cv(k);out+=String.fromCharCode(65+k%26)+F(k/26)+'\t'+((q=rk(v))==0?v+'':q==1?JSON.stringify(v):q==2?v?'TRUE':'FALSE':v==null?'0':ER[v[0]])+'\n'}
 fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',out)}
