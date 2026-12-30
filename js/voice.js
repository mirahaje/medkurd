/* The voices of the patients. Every spoken line is a small file voice/<patient>/<hash of the text>.mp3; voice/list.json says which exist,
   so a line whose text was changed later is simply silent. One <audio> element, unlocked by the tap that starts the room (iPhone needs that). */
const VOICE={el:null,list:null,on:true,cur:'',
 hash(s){let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619)>>>0;return h.toString(36)},
 load(){this.list||=fetch('voice/list.json').then(r=>r.ok?r.json():{}).catch(()=>({}));return this.list},
 unlock(){this.load();if(this.el)return;const a=this.el=new Audio();a.preload='auto';a.src='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';a.play().catch(()=>{})},
 /* say(patient, text, start): start(seconds) is called when the sound begins, so the lips can move with it */
 async say(p,text,start){const id=p+'/'+this.hash(text);this.cur=id;if(!this.on||!this.el)return;const L=await this.load();if(this.cur!=id||!L[p]?.includes(id.split('/')[1]))return;const a=this.el;a.onplaying=()=>{a.onplaying=null;if(this.cur==id&&isFinite(a.duration))start?.(a.duration)};a.src='voice/'+id+'.mp3';a.play().catch(()=>{})},
 stop(){this.cur='';this.el?.pause()}};
