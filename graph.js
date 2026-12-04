"use strict";
(() => {
 const $ = id => document.getElementById(id);
 const svg = $('spectrum'), hit = $('hit');
 const hoverLine=$('hover-line'),hoverDot=$('hover-dot'),hoverTip=$('hover-tooltip');
 const cross=$('cross'), dot=$('dot');
 const left=90,right=715,top=35,bottom=348,xMin=350,xMax=700;
 const X=w=>left+(w-xMin)/(xMax-xMin)*(right-left);
 const Y=a=>bottom-a*(bottom-top);
 const A=w=>0.065+0.83*Math.exp(-0.5*((w-510)/43)**2)+0.06*Math.exp(-0.5*((w-385)/23)**2);
 // Conversion to SVG coordinates accounts for responsive resizing and aspect-ratio letterboxing.
 function svgX(evt){
   const point=svg.createSVGPoint(); point.x=evt.clientX; point.y=evt.clientY;
   const matrix=svg.getScreenCTM();
   if(matrix) return point.matrixTransform(matrix.inverse()).x;
   const rect=svg.getBoundingClientRect();return (evt.clientX-rect.left)/rect.width*760;
 }
 const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
 function wavelength(evt){return xMin+(clamp(svgX(evt),left,right)-left)/(right-left)*(xMax-xMin)}
 function showHover(w){
   const x=X(w),y=Y(A(w));
   hoverLine.setAttribute('x1',x);hoverLine.setAttribute('x2',x);
   hoverDot.setAttribute('cx',x);hoverDot.setAttribute('cy',y);
   hoverLine.setAttribute('visibility','visible');hoverDot.setAttribute('visibility','visible');
   const tx=clamp(x+13, left+3, right-175);
   const ty=y<105?y+15:y-67;
   hoverTip.setAttribute('transform',`translate(${tx} ${ty})`);
   $('tip-w').textContent=`Wavelength: ${Math.round(w)} nm`;
   $('tip-a').textContent=`Absorbance: ${A(w).toFixed(3)}`;
   hoverTip.setAttribute('visibility','visible');
   $('cursor-label').textContent=`กำลังอ่านค่า: ${Math.round(w)} nm · Absorbance ${A(w).toFixed(3)}`;
 }
 function hideHover(){
   for(const el of [hoverLine,hoverDot,hoverTip])el.setAttribute('visibility','hidden');
   $('cursor-label').textContent='เลื่อนเมาส์บนกราฟเพื่อดูค่า Wavelength และ Absorbance';
 }
 hit.addEventListener('pointermove',evt=>showHover(wavelength(evt)));
 hit.addEventListener('pointerenter',evt=>showHover(wavelength(evt)));
 hit.addEventListener('pointerleave',hideHover);
 // Click selects a position only during question three; otherwise it is a preview.
 hit.addEventListener('click',evt=>{
   const w=Math.round(wavelength(evt));showHover(w);
   if(idx===2&&!answered)setPoint(w);
 });
 function marker(w){
   cross.setAttribute('x1',X(w));cross.setAttribute('x2',X(w));
   dot.setAttribute('cx',X(w));dot.setAttribute('cy',Y(A(w)));
   cross.setAttribute('visibility','visible');dot.setAttribute('visibility','visible');
   $('selected-label').textContent=`เลือก ${w} nm · Absorbance ${A(w).toFixed(3)}`;
 }
 const questions=[
  {q:'แกน X ของกราฟแสดงข้อมูลอะไร?',h:'สังเกตชื่อแกนแนวนอนใต้กราฟ',choices:['ความยาวคลื่น (Wavelength, nm)','ค่าการดูดกลืนแสง (Absorbance)','ความเข้มข้นของสาร'],correct:0,ex:'แกน X คือ Wavelength มีหน่วยเป็น nm'},
  {q:'แกน Y ของกราฟแสดงข้อมูลอะไร?',h:'สังเกตชื่อแกนแนวตั้งทางซ้าย',choices:['อุณหภูมิ','ค่าการดูดกลืนแสง (Absorbance)','ความยาวคลื่น'],correct:1,ex:'แกน Y คือ Absorbance (ไม่มีหน่วย)'},
  {q:'คลิกจุดสูงสุดบนกราฟเพื่อเลือก λmax',h:'เลื่อนเมาส์จะเห็นจุดและค่า จากนั้นคลิกใกล้ยอดกราฟ สามารถคลิกเลือกจุดบนกราฟ หรือกรอกค่าความยาวคลื่นด้านล่างได้',point:true,ex:'จุดสูงสุดของกราฟจำลองอยู่ใกล้ 510–511 nm จึงยอมรับคำตอบ λmax เป็น 510 หรือ 511 nm'},
  {q:'ตำแหน่งความยาวคลื่นที่สารดูดกลืนแสงสูงสุด เรียกว่าอะไร?',h:'เลือกชื่อที่ถูกต้อง',choices:['%Transmittance','λmax (Lambda max)','Calibration curve'],correct:1,ex:'λmax คือความยาวคลื่นที่มีการดูดกลืนแสงสูงสุด'}
 ];
 let idx=0,answered=false,score=0,logs=[];
 function render(){
  answered=false;const q=questions[idx];
  $('step-counter').textContent=`ข้อ ${idx+1} / 4`;
  $('progress-bar').style.width=`${(idx+1)*25}%`;
  $('question').textContent=q.q;$('instruction').textContent=q.h;
  $('feedback').hidden=true;$('next').hidden=true;$('answer-area').replaceChildren();
  cross.setAttribute('visibility','hidden');dot.setAttribute('visibility','hidden');$('selected-label').textContent='ยังไม่ได้เลือกจุด';
  if(q.point){
    const hint=document.createElement('p');hint.className='hint';hint.textContent='เลื่อนเมาส์อ่านค่าเพื่อหาจุดสูงสุด แล้วคลิกเลือก หรือกรอกค่าความยาวคลื่นที่อ่านได้ในช่องด้านล่าง';
    const form=document.createElement('form');form.className='point-answer';form.innerHTML='<label for="wavelength">ความยาวคลื่น</label><input id="wavelength" type="number" min="350" max="700" step="1" placeholder="เช่น 505" required><span>nm</span><button class="primary" type="submit">ตรวจคำตอบ</button>';
    form.addEventListener('submit',e=>{e.preventDefault();setPoint(Number($('wavelength').value))});
    $('answer-area').append(hint,form);
  }else{
    const wrap=document.createElement('div');wrap.className='choice-list';
    q.choices.forEach((s,i)=>{const b=document.createElement('button');b.className='choice';b.textContent=s;b.addEventListener('click',()=>check(i===q.correct,s,b));wrap.appendChild(b)});
    $('answer-area').appendChild(wrap);
  }
 }
 function setPoint(w){if(answered||!Number.isFinite(w)||w<350||w>700)return;marker(w);check(w===510||w===511,`${w} nm`)}
 function check(ok,value,button){
  if(answered)return;answered=true;const q=questions[idx];if(ok)score++;
  logs.push({q:q.q,ok,value});
  if(button)button.classList.add('selected');
  document.querySelectorAll('.choice').forEach(el=>el.disabled=true);
  const submit=$('answer-area').querySelector('button[type="submit"]');if(submit)submit.disabled=true;
  const feedback=$('feedback');feedback.hidden=false;feedback.className=`feedback ${ok?'ok':'no'}`;
  feedback.textContent=`${ok?'✓ ถูกต้อง (+1 คะแนน)':'✕ ยังไม่ถูก (0 คะแนน)'} — ${q.ex}`;
  $('next').textContent=idx===3?'ดูผลคะแนน →':'ข้อต่อไป →';$('next').hidden=false;
  if(idx===2)$('lambda-hint').innerHTML='λ<sub>max</sub> ≈ 510–511 nm';
 }
 $('next').addEventListener('click',()=>{idx++;if(idx<4)render();else results()});
 function results(){
  $('quiz-panel').hidden=true;$('results').hidden=false;Learn.complete('graph',score,4);$('score-text').textContent=`${score} / 4`;
  $('score-message').textContent=score===4?'ยอดเยี่ยม! อ่านกราฟและระบุ λmax ได้ครบทุกข้อ':score>=3?'ทำได้ดี ลองทบทวนข้อที่พลาดอีกครั้ง':'ลองอ่านคำอธิบายและฝึกใหม่อีกครั้ง';
  $('review').replaceChildren();logs.forEach((r,i)=>{const el=document.createElement('div');el.className='review-item';el.textContent=`${r.ok?'✓':'○'} ข้อ ${i+1}: ${r.value} — ${r.ok?'ถูกต้อง':'ควรทบทวน'}`;$('review').appendChild(el)});
  $('results').scrollIntoView({behavior:'smooth',block:'start'});
 }
 $('restart').addEventListener('click',()=>{idx=0;score=0;logs=[];$('lambda-hint').innerHTML='ลองค้นหา λ<sub>max</sub> บนกราฟ';$('results').hidden=true;$('quiz-panel').hidden=false;render();$('quiz-panel').scrollIntoView({behavior:'smooth',block:'start'})});
 render();
})();
