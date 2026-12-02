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
