// คำศัพท์ตัวอย่าง: ปรับคำถามและคำตอบหลังอาจารย์ตรวจเนื้อหาวิชา
const questions = [
  {term:'Absorbance',answer:'ค่าการดูดกลืนแสง'},
  {term:'Transmittance',answer:'สัดส่วนของแสงที่ผ่านสารตัวอย่าง'},
  {term:'Wavelength (λ)',answer:'ความยาวคลื่นของแสง'},
  {term:'λmax',answer:'ความยาวคลื่นที่สารมีค่าการดูดกลืนแสงสูงสุด'},
  {term:'Cuvette',answer:'ภาชนะใส่สารตัวอย่างสำหรับการวัดแสง'}
];
const $ = id => document.getElementById(id);
let index = 0, points = 0, answered = false;
function show(section){['intro','quiz','result'].forEach(id=>$(id).classList.toggle('hidden',id!==section));}
function render(){
  answered=false;
  $('feedback').textContent='';$('next').classList.add('hidden');
  $('progress').textContent=`ข้อ ${index+1} / ${questions.length}`;
  $('term').textContent=questions[index].term;
  const options=questions.map(q=>q.answer);
  // หมุนตัวเลือกเพื่อไม่ให้ตำแหน่งคำตอบถูกอยู่ตำแหน่งเดิมทุกข้อ
  const rotated=options.slice(index+1).concat(options.slice(0,index+1));
  $('choices').replaceChildren();
  rotated.forEach(option=>{
    const button=document.createElement('button');button.className='choice';button.textContent=option;
    button.addEventListener('click',()=>choose(option));$('choices').appendChild(button);
  });
}
function choose(option){
  if(answered)return;answered=true;
  const correct=questions[index].answer, ok=option===correct;
  if(ok) points++;
  [...$('choices').children].forEach(btn=>{btn.disabled=true;if(btn.textContent===correct)btn.classList.add('correct');else if(btn.textContent===option)btn.classList.add('incorrect');});
  $('feedback').textContent=ok?'ถูกต้อง! ได้ 1 คะแนน':`ยังไม่ถูก คำตอบคือ: ${correct}`;
  $('next').textContent=index===questions.length-1?'ดูคะแนนรวม':'ข้อต่อไป';$('next').classList.remove('hidden');
}
$('start').addEventListener('click',()=>{index=0;points=0;show('quiz');render();});
$('next').addEventListener('click',()=>{index++;if(index<questions.length)render();else{$('score').textContent=`คุณได้ ${points} / ${questions.length} คะแนน`;show('result');Learn.complete('worksheet1',points,5);}});
$('restart').addEventListener('click',()=>{index=0;points=0;show('quiz');render();});
