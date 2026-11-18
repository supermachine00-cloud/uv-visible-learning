const stages=[
 ['profile','ข้อมูลนักศึกษา','กรอกชื่อ นามสกุล และรหัสนักศึกษา','index.html'],
 ['pretest','Pre-test · แบบทดสอบก่อนเรียน','10 ข้อ · คำถามตัวอย่างสำหรับทดสอบระบบ','pretest.html'],
 ['worksheet1','ใบงานที่ 1 · จับคู่และตรวจสอบความเข้าใจ','ตอนที่ 1 · 5 คะแนน','worksheet1.html'],
 ['matching','ใบงานที่ 2 · จับคู่ส่วนประกอบ','ตอนที่ 1 · 6 คะแนน','matching.html'],
 ['sequence','ใบงานที่ 2 · เรียงลำดับการทำงาน','ตอนที่ 2 · 2 คะแนน','sequence.html'],
 ['graph','ใบงานที่ 3 · วิเคราะห์กราฟและ λmax','ตอนที่ 1 · 4 คะแนน','graph.html'],
 ['worksheet4','ใบงานที่ 4 · สร้างกราฟและคำนวณ','ตอนที่ 2–3 · 6 คะแนน','worksheet4.html'],
 ['posttest','Post-test · แบบทดสอบหลังเรียน','10 ข้อ · จบเส้นทางการเรียนรู้','posttest.html'] ];
const form=document.getElementById('student-form');
function display(){let s=Learn.read(),profile=s.profile||{}; for(const key of ['first','last','studentid'])form.elements[key].value=profile[key]||'';
 const done=stages.filter(a=>Learn.has(a[0])).length;document.getElementById('progress-count').textContent=`${done}/8 ขั้นตอน`;document.getElementById('overall-bar').style.width=`${done/8*100}%`;
 document.getElementById('student-greeting').hidden=!profile.first;
 document.getElementById('student-greeting').textContent=profile.first?`ผู้เรียน: ${profile.first} ${profile.last} · รหัส ${profile.studentid}`:'';
 document.getElementById('timeline').innerHTML=stages.map(([id,title,description,url],i)=>{const complete=Learn.has(id),open=Learn.allowed(id),s=complete?'complete':open?'active':'locked',data=s==='complete'?'✓ ทำเสร็จแล้ว':s==='active'?'กำลังดำเนินการ':'🔒 ยังไม่ปลดล็อก',score=Learn.read().completed?.[id],extra=score&&score.max?` · ${score.score}/${score.max} คะแนน`:'';return `<div class="step ${s}"><div class="step-marker">${complete?'✓':i+1}</div><div class="step-content"><div class="step-row"><h3>${title}</h3><span class="state">${data}${extra}</span></div><p>${description}</p>${id==='profile'?(complete?'<span class="small-mute">แก้ไขข้อมูลด้านบนได้</span>':'<span class="small-mute">เริ่มจากแบบฟอร์มด้านบน</span>'):open?`<a href="${url}">${complete?'ทบทวนอีกครั้ง':'เริ่มกิจกรรม'} →</a>`:'<span class="locked-msg">ทำขั้นตอนก่อนหน้าให้เสร็จก่อน</span>'}</div></div>`}).join('');}
form.addEventListener('submit',e=>{e.preventDefault();const o=Learn.read();o.profile={first:form.elements.first.value.trim(),last:form.elements.last.value.trim(),studentid:form.elements.studentid.value.trim()};if(!o.profile.first||!o.profile.last||!o.profile.studentid)return;Learn.save(o);Learn.complete('profile',0,0);display();document.getElementById('timeline').scrollIntoView({behavior:'smooth',block:'start'})});
document.getElementById('example').addEventListener('click',()=>{form.elements.first.value='สมชาย';form.elements.last.value='ใจดี';form.elements.studentid.value='669900001'});
document.getElementById('reset-journey').addEventListener('click',()=>{if(confirm('ล้างข้อมูลผู้เรียน คะแนน และสถานะทั้งหมดในเครื่องนี้?'))Learn.reset()});window.addEventListener('learning-progress',display);display();