/* Who is waiting in a room. Nobody picks a patient: the next one comes out of a shuffled queue, and stays until the case is finished.
   SHIFT(helpers, key, cases) keeps the queue in st.sh[key]: bag, cur (who is in the room now), n (visit number), r (results of this shift of three). */
const SHIFT=(st,save,k,A)=>{const S=()=>{const a=st.sh||={};return a[k]||={bag:[],cur:null,n:1,r:[],last:null}},has=id=>A.some(c=>c.id==id);
return{N:3,
 get s(){return S()},
 /* the address says only which visit it is, never who */
 link:()=>'r'+S().n,is:h=>/^r\d+$/.test(h||''),
 waiting:()=>has(S().cur),
 next(){const s=S();if(has(s.cur))return s.cur;s.bag=s.bag.filter(has);if(!s.bag.length){const a=A.map(c=>c.id);for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}if(a.length>1&&a[0]==s.last)a.push(a.shift());s.bag=a}s.cur=s.bag.shift();if(s.r.length>=3)s.r=[];save();return s.cur},
 /* a finished case; going over an old one again does not count */
 end(id,sc,ok){const s=S();if(s.cur!=id)return false;s.r.push([id,sc,ok?1:0]);s.last=id;s.cur=null;s.n++;save();return true},
 dots(){const r=S().r.length>=3&&!has(S().cur)?[]:S().r;return`<ol class="sfd" aria-label="${r.length} لە 3 نەخۆش">${[0,1,2].map(i=>`<li class="${r[i]?r[i][2]?'ok':'no':i==r.length?'nw':''}">${r[i]?r[i][1]+'%':i+1}</li>`).join('')}</ol>`},
 dots_(){return`<ol class="sfd">${S().r.map(x=>`<li class="${x[2]?'ok':'no'}">${x[1]}%</li>`).join('')}</ol>`},
 avg(){const r=S().r;return r.length?Math.round(r.reduce((a,x)=>a+x[1],0)/r.length):0}}};
