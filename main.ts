s=require('fs');
({MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env);
ER="#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!".split(' ');
FN="SUM AVERAGE MIN MAX COUNT IF VLOOKUP INDEX MATCH CONCAT LEFT RIGHT LEN DATE YEAR MONTH DAY".split(' ');
MN="11111232211113111";MX="99999343392213111";
OPS="+ - * / ^ & = <> < > <= >=".split(' ');PR="334452111111";
F=Math.floor;
ie=v=>v?.constructor==Array;
rk=v=>"nsb".indexOf((typeof v)[0]);
th=n=>{throw n};
tn=(v,k,s)=>{k=rk(v);if(k!=1)return!k?v:k==2?v?1:0:0;s=v.trim().match(/^[+-]?\d*\.?\d+([eE][+-]?\d+)?(%?)$/);if(!s)th(1);return parseFloat(s[0])/(s[2]?100:1)};
tt=(v,k)=>{k=rk(v);return k==1?v:k<0?'':k==2?v?'TRUE':'FALSE':+v.toPrecision(15)+''};
tb=(v,k,u)=>{k=rk(v);if(k!=1)return k==2?v:!k?!!v:!1;u=v.toUpperCase();return u=='TRUE'?!0:u=='FALSE'?!1:th(1)};
ti=v=>Math.trunc(tn(v));
cp=(a,b,x,y)=>{x=rk(a);y=rk(b);if(x<0&&y<0)return 0;if(x<0)a=[0,'',!1][y],x=y;if(y<0)b=[0,'',!1][x],y=x;if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return(a>b)-(a<b)};
gv=x=>ie(x)?th(x[0]):x;
ir=a=>a&&a[0]>14&&a[0]<17;
lk=(v,cs,t,st,b,i,c,k)=>{b=-1;for(i=0;i<cs.length;i+=st){c=cs[i];if(rk(c)!=rk(v))continue;k=cp(c,v);if(!t){if(!k)return i}else if(k*t>0)break;else b=i}return b};
cv=(id,c)=>{c=C[id];if(!c||!('a'in c))return c?c.v:null;if('m'in c)return c.m;if(cyc[id])return c.m=[6];try{c.m=ev(c.a)}catch(e){c.m=[rk(e)?1:e]}return c.m};
pk=()=>T[p]&&!/[\w$".]/.test(T[p][0])?T[p]:'';
pe=(mp,l,c,q)=>{q=pk();
 if(q=='-'|q=='+'){p++;l=[q=='-'?12:13,pe(7)]}
 else l=pm();
 while(q=pk()){if(q=='%'){if(mp>6)break;p++;l=[14,l];continue}c=OPS.indexOf(q);q=+PR[c];if(c<0||q<mp)break;p++;l=[c,l,pe(q+1)]}
 return l};
pm=(t,u,A,f,q,c,r,c2,r2,y,x,m)=>{t=T[p++];
 if(t=='('){x=pe(1);p++;return x}
 if(t[0]=='"')return t.slice(1,-1).replace(/""/g,'"');
 if(/[\d.]/.test(t[0]))return+t;
 u=t.toUpperCase();
 if(pk()=='('){p++;A=[];while(pk()!=')'){A.push(pk()==','?null:pe(1));if(pk()==',')p++;else break}p++;f=FN.indexOf(u);return f<0?[17]:[18+f,...A]}
 if(u=='TRUE'|u=='FALSE')return u=='TRUE';
 m=u.match(/^\$?([A-Z])\$?(\d+)$/);
 if(m&&+m[2]&&+m[2]<1000){c=m[1].charCodeAt()-65;r=+m[2];R.push(r*26+c);
  if(pk()==':'){p++;x=pm();if(x[0]!=15)return[17];c2=x[1]%26;r2=F(x[1]/26);if(c>c2)[c,c2]=[c2,c];if(r>r2)[r,r2]=[r2,r];for(y=r;y<=r2;y++)for(x=c;x<=c2;x++)R.push(y*26+x);return[16,c,r,c2,r2]}
  return[15,r*26+c]}
 return[17]};
tk=s=>{T=s.split(/\s*(<=|>=|<>|"(?:[^"]|"")*"|\d*\.?\d+(?:[eE][+-]?\d+)?|[\w$]+|.)\s*/).filter(x=>x)};
ev=(n,r,t,v,a,b,x,f,A,na,vv,vi,k,s,c,mn,mx,g,ad,w,h,cs,i,z)=>{if(!ie(n))return n;t=n[0];
 if(t<12){
  if(t==5)return tt(ev(n[1]))+tt(ev(n[2]));
  if(t>5)return!!("251436"[t-6]>>cp(ev(n[1]),ev(n[2]))+1&1);
  a=tn(ev(n[1]));b=tn(ev(n[2]));
  if(t==3&&!b||t==4&&!a&&b<0)th(0);if(t==4&&!a&&!b)th(5);
  x=[a+b,a-b,a*b,a/b,Math.pow(a,b)][t];if(x-x)th(5);return x}
 if(t<15){
  if(t==13)return ev(n[1]);
  x=tn(ev(n[1]));x=t==14?x/100:-x;if(x-x)th(5);return x}
 if(t==15){v=cv(n[1]);return r?[1,1,[v]]:gv(v)}
 if(t==16){if(!r)th(1);v=[];for(a=n[2];a<=n[4];a++)for(b=n[1];b<=n[3];b++)v.push(cv(a*26+b));return[n[3]-n[1]+1,n[4]-n[2]+1,v]}
 if(t==17)th(3);
 f=t-18;A=n.slice(1);na=A.length;
 if(na<+MN[f]||na>(x=+MX[f])&&x<9)th(1);
 vv=i=>ev(A[i]);vi=i=>ti(vv(i));
 if(f<5||f==9){s=0;c=0;mn=1/0;mx=-1/0;g='';ad=v=>{s+=v;c++;mn=v<mn?v:mn;mx=v>mx?v:mx};z=[];
  for(i=0;i<na;i++){try{x=ev(A[i],1)}catch(e){if(f==4)continue;throw e}if(ie(x))for(v of x[2])z.push([v,1]);else z.push([x,0])}
  for([v,r]of z){
   if(f==4){if(r){if(!rk(v))c++}else{k=rk(v);try{if(k==1)tn(v);if(k>=0)c++}catch(e){}}}
   else if(r){if(ie(v))th(v[0]);if(f==9)g+=tt(v);else if(!rk(v))ad(v)}
   else if(f==9)g+=tt(v);else ad(tn(v))}
  return f==4?c:f==9?g:f<2?(f&&!c?th(0):s-s?th(5):f?s/c:s):c?f==2?mn:mx:0}
 if(f==5)return tb(vv(0))?vv(1):na>2?vv(2):!1;
 if(f>5&&f<9){
  if(f==7){if(!ir(A[0]))th(1);[w,h,cs]=ev(A[0],1);r=vi(1);c=na>2?vi(2):1;if(na<3&&h==1&&w>1){c=r;r=1}if(r<1||c<1)th(1);if(r>h||c>w)th(2);return gv(cs[(r-1)*w+c-1])}
  v=vv(0);if(v==null)th(4);if(!ir(A[1]))th(1);[w,h,cs]=ev(A[1],1);
  if(f==6){x=vi(2);t=na>3?tb(vv(3))?1:0:1;if(x<1)th(1);if(x>w)th(2)}else{t=na>2?Math.sign(vi(2)):1;if(h>1&&w>1)th(4)}
  i=lk(v,cs,t,f==6?w:1);if(i<0)th(4);return f==6?gv(cs[i+x-1]):i+1}
 if(f<13){s=tt(vv(0));if(f==12)return s.length;c=na>1?vi(1):1;if(c<0)th(1);return f==10?s.slice(0,c):s.slice(-c||s.length)}
 if(f==13){x=vi(0);a=vi(1);b=vi(2);if(x<1900|x>9999)th(5);t=x*12+a-1;x=F(t/12);a=t-x*12+1;x-=a<3;v=F(x/400);k=x-v*400;s=v*146097+k*365+F(k/4)-F(k/100)+F((153*(a>2?a-3:a+9)+2)/5)+b-1-693899;if(!(s>60&&s<2958466))th(5);return s}
 s=F(tn(vv(0)));if(!(s>60&&s<2958466))th(5);x=s+693899;t=F(x/146097);v=x-t*146097;k=F((v-F(v/1460)+F(v/36524)-F(v/146096))/365);a=k+t*400;x=v-(365*k+F(k/4)-F(k/100));c=F((5*x+2)/153);b=x-F((153*c+2)/5)+1;a+=c>9;return[a,c<10?c+3:c-9,b][f-14]};
for(id of s.readdirSync(I)){C={};cyc={};FF=[];
 txt=s.readFileSync(I+'/'+id+'/workbook.txt','utf8');
 for(ln of txt.split('\n')){if(!ln)continue;[rs,c]=ln.split('\t');cid=rs.slice(1)*26+rs.charCodeAt()-65;
  if(c[0]=='='){tk(c.slice(1));R=[];p=0;C[cid]={a:pe(1),d:R};FF.push([cid,rs])}
  else C[cid]={v:c[0]=="'"?c.slice(1):c=='TRUE'?!0:c=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(c)?+c:c}}
 for([k]of FF)C[k].e=C[k].d.filter(x=>C[x]&&'a'in C[x]);
 for([k]of FF){st=[...C[k].e];sn={};while(st.length){x=st.pop();if(x==k){cyc[k]=1;break}if(!sn[x]){sn[x]=1;st.push(...C[x].e)}}}
 out='';for([k,rs]of FF){v=cv(k);out+=rs+'\t'+((q=rk(v))==0?v+'':q==1?JSON.stringify(v):q==2?v?'TRUE':'FALSE':v==null?'0':ER[v[0]])+'\n'}
 w=O+'/'+id;s.mkdirSync(w,{recursive:true});s.writeFileSync(w+'/values.txt',out)}
