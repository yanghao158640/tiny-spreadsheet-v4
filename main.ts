s=require('fs');
({MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env);
ER="DIV/0! VALUE! REF! NAME? N/A NUM! CIRC!".split(' ');
FN="SUM AVERAGE MIN MAX COUNT CONCAT IF VLOOKUP INDEX MATCH LEFT RIGHT LEN DATE YEAR MONTH DAY".split(' ');
MN="11111123221113111";MX="99999934332213111";
OPS="+ - * / ^ & = <> < > <= >= %".split(' ');PR="3344521111116";
F=Math.floor;D=[0,'',!1];
ie=v=>Array.isArray(v);
rk=v=>"nsb".indexOf((typeof v)[0]);
th=n=>{throw n};
U=s=>s.toUpperCase();
tn=(v,k,s)=>{k=rk(v);if(k!=1)return!k?v:k<0?0:+v;s=v.trim().match(/^[+-]?\d*\.?\d+([eE][+-]?\d+)?(%?)$/);if(!s)th(1);return parseFloat(s[0])/(s[2]?100:1)};
tt=(v,k)=>{k=rk(v);return k==1?v:k<0?'':k==2?v?'TRUE':'FALSE':+v.toPrecision(15)+''};
tb=(v,k,u)=>{k=rk(v);if(k!=1)return k==2?v:!k?!!v:!1;u=U(v);return u=='TRUE'?!0:u=='FALSE'?!1:th(1)};
cp=(a,b,x,y)=>{x=rk(a);y=rk(b);if(x<0&&y<0)return 0;if(x<0)a=D[y],x=y;if(y<0)b=D[x],y=x;if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return(a>b)-(a<b)};
gv=x=>ie(x)?th(x[0]):x;
cv=(id,c)=>{c=C[id];if(!c||!('a'in c))return c?c.v:null;if('m'in c)return c.m;if(cyc[id])return c.m=[6];try{c.m=ev(c.a)}catch(e){c.m=[rk(e)?1:e]}return c.m};
pk=()=>T[p]&&!/[\w$".]/.test(T[p][0])?T[p]:'';
pe=(mp,l,c,q)=>{q=pk();
 if(q=='-'|q=='+'){p++;l=[q=='-'?12:13,pe(7)]}
 else l=pm();
 while(q=pk()){c=OPS.indexOf(q);q=+PR[c];if(c<0||q<mp)break;p++;l=c==12?[14,l]:[c,l,pe(q+1)]}
 return l};
pm=(t,u,a,f,q,c,r,e,g,y,x,m)=>{t=T[p++];
 if(t=='('){x=pe(1);p++;return x}
 if(t[0]=='"')return t.slice(1,-1).replace(/""/g,'"');
 if(/[\d.]/.test(t[0]))return+t;
 u=U(t);
 if(pk()=='('){p++;a=[];while((q=pk())!=')'){a.push(q==','?null:pe(1));if(pk()!=',')break;p++}p++;return[18+FN.indexOf(u),...a]}
 if(u=='TRUE'|u=='FALSE')return u=='TRUE';
 m=u.match(/^\$?([A-Z])\$?(\d+)$/);
 if(m&&+m[2]&&+m[2]<1000){c=m[1].charCodeAt()-65;r=+m[2];R.push(r*26+c);
  if(pk()==':'){p++;x=pm();if(x[0]!=15)return[17];e=x[1]%26;g=F(x[1]/26);if(c>e)[c,e]=[e,c];if(r>g)[r,g]=[g,r];for(y=r;y<=g;y++)for(x=c;x<=e;x++)R.push(y*26+x);return[16,c,r,e,g]}
  return[15,r*26+c]}
 return[17]};
tk=s=>{T=s.split(/\s*(<=|>=|<>|"(?:[^"]|"")*"|\d*\.?\d+(?:[eE][+-]?\d+)?|[\w$]+|.)\s*/).filter(x=>x)};
