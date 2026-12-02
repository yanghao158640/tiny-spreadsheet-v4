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
