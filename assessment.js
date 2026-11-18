const BANK=[
 {q:'ค่าการดูดกลืนแสง เรียกเป็นภาษาอังกฤษว่าอะไร?',options:['Absorbance','Wavelength','Concentration','Monochromator'],correct:0},
 {q:'แกน X ของกราฟ Absorption Spectrum โดยทั่วไปแสดงค่าใด?',options:['Absorbance','Wavelength (nm)','อุณหภูมิ','เวลาทดลอง'],correct:1},
 {q:'λmax หมายถึงอะไร?',options:['ความเข้มข้นสูงสุด','ความยาวคลื่นที่ดูดกลืนแสงสูงสุด','เวลาที่เครื่องทำงาน','ค่าการส่งผ่านแสงสูงสุด'],correct:1},
 {q:'หน้าที่หลักของ Monochromator คือข้อใด?',options:['วัดอุณหภูมิ','เลือกช่วงความยาวคลื่น','ประมวลผลคะแนน','ใส่สารตัวอย่าง'],correct:1},
 {q:'ภาชนะใดใช้ใส่สารตัวอย่างขณะวัดแสง?',options:['Cuvette','Burette','Condenser','Pipette tip'],correct:0},
 {q:'ตัวตรวจวัด (Detector) ทำหน้าที่ใด?',options:['สร้างแสง','เปลี่ยนแสงที่ตรวจพบเป็นสัญญาณไฟฟ้า','ชั่งน้ำหนัก','ตั้งค่า pH'],correct:1},
 {q:'ตามกฎ Beer–Lambert เมื่อความเข้มข้นเพิ่มขึ้นในช่วงที่กฎใช้ได้ Absorbance มีแนวโน้มอย่างไร?',options:['เพิ่มขึ้น','ลดลงเสมอ','คงที่เสมอ','ไม่มีความสัมพันธ์'],correct:0},
 {q:'กราฟมาตรฐานควรใช้ค่าความเข้มข้นเป็นแกนใด?',options:['แกน X','แกน Y','ไม่มีแกน X','แกนเวลา'],correct:0},
 {q:'ใน Excel ควรเลือกกราฟชนิดใดสำหรับข้อมูลความเข้มข้นกับ Absorbance?',options:['Pie','Scatter (XY)','Radar','Doughnut'],correct:1},
 {q:'หากสมการกราฟมาตรฐานคือ y = mx + k และวัด y ได้ จะหาความเข้มข้น x อย่างไร?',options:['(y−k)/m','(y+k)×m','m/(y−k)','y×k+m'],correct:0}
];
const kind=document.body.dataset.kind;const isPre=kind==='pretest';const title=isPre?'แบบทดสอบก่อนเรียน (Pre-test)':'แบบทดสอบหลังเรียน (Post-test)';
let i=0,answers=new Array(BANK.length).fill(null);const get=id=>document.getElementById(id);
get('test-title').textContent=title;get('test-kind').textContent=isPre?'ก่อนเริ่มใบงานที่ 1':'หลังทำใบงานที่ 4';
get('warning').textContent='ข้อสอบตัวอย่างเพื่อทดลองระบบ 10 ข้อ ยังไม่ใช่ข้อสอบที่อาจารย์อนุมัติ';
function render(){get('test').hidden=false;get('outcome').hidden=true;const q=BANK[i];get('counter').textContent=`ข้อ ${i+1} / ${BANK.length}`;get('test-progress').style.width=`${(i+1)/BANK.length*100}%`;get('question').textContent=q.q;get('options').replaceChildren();q.options.forEach((option,j)=>{const lab=document.createElement('label'),radio=document.createElement('input');radio.type='radio';radio.name='choice';radio.value=String(j);radio.checked=answers[i]===j;radio.addEventListener('change',()=>{answers[i]=j;get('forward').disabled=false});lab.append(radio,document.createTextNode(option));get('options').append(lab)});get('back').disabled=i===0;get('forward').disabled=answers[i]===null;get('forward').textContent=i===9?'ส่งคำตอบและดูคะแนน':'ข้อต่อไป →';}
get('back').onclick=()=>{if(i>0){i--;render()}};get('forward').onclick=()=>{if(answers[i]===null)return;if(i<9){i++;render()}else finish()};
function finish(){const score=BANK.reduce((s,q,j)=>s+(q.correct===answers[j]?1:0),0);Learn.complete(kind,score,10);get('test').hidden=true;get('outcome').hidden=false;get('total').textContent=`${score} / 10`;get('review').replaceChildren();BANK.forEach((q,j)=>{const p=document.createElement('p');p.className='quiz-review';p.textContent=`${q.correct===answers[j]?'✓':'✗'} ข้อ ${j+1}: ${q.q} — เฉลย: ${q.options[q.correct]}`;get('review').append(p)});get('next-link').href=isPre?'worksheet1.html':'index.html';get('next-link').textContent=isPre?'เริ่มใบงานที่ 1 →':'กลับเส้นทางการเรียนรู้ →';get('outcome').scrollIntoView({behavior:'smooth',block:'start'})}
if(!Learn.allowed(kind)){get('test').hidden=true;get('outcome').hidden=true;get('blocked').hidden=false}else render();