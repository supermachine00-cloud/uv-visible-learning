"use strict";
const parts=[
{id:'light',name:'Light source',th:'แหล่งกำเนิดแสง',letter:'ค',desc:'สร้างแสงในช่วงความยาวคลื่นที่เหมาะสมกับการวิเคราะห์'},
{id:'optics',name:'Optical system',th:'ระบบทางเดินแสง',letter:'ฉ',desc:'นำแสงและควบคุมทิศทางของแสงให้ผ่านองค์ประกอบต่าง ๆ ของเครื่องอย่างเหมาะสม'},
{id:'mono',name:'Monochromator',th:'โมโนโครเมเตอร์',letter:'จ',desc:'แยกแสงตามความยาวคลื่นและเลือกความยาวคลื่นที่ต้องการใช้วิเคราะห์'},
{id:'sample',name:'Sample compartment และ cuvette',th:'ช่องใส่ตัวอย่างและคิวเวตต์',letter:'ง',desc:'บรรจุสารตัวอย่างหรือสารอ้างอิง และกำหนดทางเดินแสงผ่านสารละลาย'},
{id:'detector',name:'Detector',th:'ตัวตรวจวัด',letter:'ก',desc:'ตรวจวัดแสงที่ออกจากสารตัวอย่างและเปลี่ยนพลังงานแสงเป็นสัญญาณไฟฟ้า'},
{id:'display',name:'Signal processor และ display',th:'ระบบประมวลผลและจอแสดงผล',letter:'ข',desc:'ประมวลผลสัญญาณและแสดงผลการวิเคราะห์ เช่น ค่า Absorbance หรือ %Transmittance'}
];
const $=id=>document.getElementById(id);
function shuffled(input){const a=[...input];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
if(document.body.dataset.activity==='matching'){
 let selected={left:null,right:null},pairs={},submitted=false,order=[];
 const original=[parts[0],parts[2],parts[1],parts[3],parts[4],parts[5]];
 function pairedSide(id,side){if(side==='left')return !!pairs[id];return Object.values(pairs).includes(id)}
 function pairNumber(id){const p=Object.keys(pairs).indexOf(id);return p<0?'':`✓ ${p+1}`}
 function draw(){
  $('terms').innerHTML=original.map((p,i)=>`<button type="button" data-side="left" data-id="${p.id}" aria-pressed="${selected.left===p.id}" class="match-card ${selected.left===p.id?'selected':''} ${pairedSide(p.id,'left')?'paired':''}"><span class="tag">${i+1}</span><span><b>${esc(p.name)}</b><br><span class="small">${esc(p.th)}</span></span><span class="mark">${pairNumber(p.id)}</span></button>`).join('');
  $('definitions').innerHTML=order.map(p=>`<button type="button" data-side="right" data-id="${p.id}" aria-pressed="${selected.right===p.id}" class="match-card ${selected.right===p.id?'selected':''} ${pairedSide(p.id,'right')?'paired':''}"><span class="tag">${p.letter}</span><span>${esc(p.desc)}</span></button>`).join('');
  $('counter').textContent=`จับคู่แล้ว ${Object.keys(pairs).length} / 6`;
  $('check').disabled=Object.keys(pairs).length!==6 || submitted;
  document.querySelectorAll('.match-card').forEach(b=>b.addEventListener('click',()=>choose(b.dataset.side,b.dataset.id)));
 }
 function choose(side,id){
  if(submitted)return;
  if(pairedSide(id,side)){
   if(side==='left')delete pairs[id]; else {let key=Object.keys(pairs).find(k=>pairs[k]===id);if(key)delete pairs[key]}
   selected={left:null,right:null};$('message').textContent='ยกเลิกคู่เดิมแล้ว เลือกคู่ใหม่ได้';draw();return;
  }
  selected[side]=selected[side]===id?null:id;
  if(selected.left&&selected.right){pairs[selected.left]=selected.right;selected={left:null,right:null};$('message').textContent='บันทึกหนึ่งคู่แล้ว';}
  draw();
 }
 $('check').addEventListener('click',()=>{
  if(Object.keys(pairs).length!==6)return;
  submitted=true;const n=parts.filter(p=>pairs[p.id]===p.id).length;
  $('result').className='feedback '+(n===6?'good':'bad');
  $('result').innerHTML=`<div class="score">${n} / 6 คะแนน</div><p>${n===6?'ยอดเยี่ยม จับคู่ถูกทั้งหมด!':'ตรวจทานเฉลยและลองทำใหม่ได้'}</p><div>${original.map(p=>`<p>${pairs[p.id]===p.id?'✅':'❌'} <b>${esc(p.name)}</b> → ${p.letter}. ${esc(p.desc)}</p>`).join('')}</div>`;
  $('message').textContent='ตรวจคำตอบแล้ว';$('finish-nav').classList.remove('hide');Learn.complete('matching',n,6);draw();
 });
 $('reset').addEventListener('click',reset);
 function reset(){selected={left:null,right:null};pairs={};submitted=false;order=shuffled(parts);$('result').className='feedback hide';$('result').textContent='';$('message').textContent='';$('finish-nav').classList.add('hide');draw()}
 reset();
}
if(document.body.dataset.activity==='sequence'){
 let list=[],dragId=null,submitted=false;
 const note={light:'กำเนิดแสง',optics:'ควบคุมทางเดินแสง',mono:'เลือกความยาวคลื่น',sample:'ผ่านสารตัวอย่าง',detector:'ตรวจวัดและแปลงเป็นสัญญาณ',display:'ประมวลผลและแสดงค่า'};
 const initial=['detector','light','sample','display','optics','mono'];
 function render(){
  $('sequence').innerHTML=list.map((p,i)=>`<li class="seq-item" data-id="${p.id}" draggable="${!submitted}"><span class="grab" title="ลากจัดลำดับ" aria-hidden="true">⠿</span><span class="num">${i+1}</span><span class="seq-title">${esc(p.name)}<br><span class="seq-note">${esc(p.th)}</span></span><span class="move"><button type="button" aria-label="เลื่อน ${esc(p.name)} ขึ้น" data-move="-1" data-pos="${i}" ${i===0||submitted?'disabled':''}>↑</button><button type="button" aria-label="เลื่อน ${esc(p.name)} ลง" data-move="1" data-pos="${i}" ${i===5||submitted?'disabled':''}>↓</button></span></li>`).join('');
  document.querySelectorAll('[data-move]').forEach(b=>b.addEventListener('click',()=>{let i=+b.dataset.pos,j=i+(+b.dataset.move);[list[i],list[j]]=[list[j],list[i]];render()}));
  document.querySelectorAll('.seq-item').forEach(el=>{
   el.addEventListener('dragstart',e=>{if(submitted){e.preventDefault();return}dragId=el.dataset.id;el.classList.add('dragging');e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('text/plain',dragId)});
   el.addEventListener('dragover',e=>{if(!submitted){e.preventDefault();el.classList.add('over')}});
   el.addEventListener('dragleave',()=>el.classList.remove('over'));
   el.addEventListener('drop',e=>{e.preventDefault();if(submitted)return;const from=list.findIndex(p=>p.id===dragId),to=list.findIndex(p=>p.id===el.dataset.id);if(from<0||to<0)return;const [p]=list.splice(from,1);list.splice(to,0,p);dragId=null;render()});
   el.addEventListener('dragend',()=>{dragId=null;el.classList.remove('dragging');document.querySelectorAll('.seq-item').forEach(x=>x.classList.remove('over'))});
  });
 }
 $('check').addEventListener('click',()=>{
  if(submitted)return;submitted=true;let correct=list.filter((p,i)=>p.id===parts[i].id).length;let score=correct===6?2:correct>=4?1:0;
  $('result').className='feedback '+(correct===6?'good':'bad');
  $('result').innerHTML=`<div class="score">${score} / 2 คะแนน</div><p>วางถูกตำแหน่ง ${correct} จาก 6 ตำแหน่ง ${correct===6?'— เรียงลำดับครบถ้วน!':'— ดูลำดับเฉลยด้านล่าง'}</p><p class="small">เกณฑ์คะแนนต้นแบบ: ถูกครบ 6 ตำแหน่ง = 2 คะแนน, ถูก 4–5 = 1 คะแนน, น้อยกว่า 4 = 0 คะแนน (เกณฑ์คะแนนบางส่วนเสนอเพื่อใช้ในเว็บ ควรให้อาจารย์ยืนยัน)</p><p><b>เฉลย:</b> ${parts.map((p,i)=>`${i+1}. ${esc(p.name)}`).join(' → ')}</p>`;
  $('check').disabled=true;$('finish-nav').classList.remove('hide');Learn.complete('sequence',score,2);render();
 });
 $('reset').addEventListener('click',reset);
 function reset(){submitted=false;list=initial.map(id=>parts.find(p=>p.id===id)); // randomize on subsequent resets
  if($('sequence').children.length)list=shuffled(parts);
  $('result').className='feedback hide';$('result').textContent='';$('check').disabled=false;$('finish-nav').classList.add('hide');render()}
 reset();
}
