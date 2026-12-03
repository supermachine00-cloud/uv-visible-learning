/* V13: ส่งข้อมูลภาพรวมเมื่อ Learn.complete() เรียกหลังจบกิจกรรม
 * Google Apps Script Web App ตอบกลับผ่าน postMessage จาก iframe.
 * อย่าใส่รหัสผ่าน/API key ในไฟล์สาธารณะนี้
 */
(function(){
  'use strict';
  const cfg=window.UV_SYNC_CONFIG||{},endpoint=String(cfg.endpoint||'').trim();
  const enabled=/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(endpoint);
  const statusEl=document.getElementById('sync-status-text');
  const retry=document.getElementById('sync-retry');
  const status=(message)=>{if(statusEl)statusEl.textContent=message;};
  let busy=false,pending=null;
  const localKey='uv-visible-v13-sync-meta';
  let meta={};try{meta=JSON.parse(localStorage.getItem(localKey)||'{}')||{}}catch(e){}
  function persist(){try{localStorage.setItem(localKey,JSON.stringify(meta))}catch(e){}}
  function getSnapshot(){
    if(!window.Learn)return null;
    const state=Learn.read(),p=state.profile||{},c=state.completed||{};
    if(!p.first||!p.last||!p.studentid||!c.profile)return null;
    const score={};for(const name of ['pretest','worksheet1','matching','sequence','graph','worksheet4','posttest']){
      if(c[name])score[name]=Number(c[name].score);
    }
    let sid=state.sessionId;if(!sid){sid='session-'+Date.now()+'-'+Math.random().toString(36).slice(2,9);state.sessionId=sid;Learn.save(state)}
    return {first:p.first,last:p.last,studentid:p.studentid,sessionId:sid,scores:score,
      completed:Object.keys(c),latestActivity:Object.keys(c).slice(-1)[0]||'profile',
      nonce:'r'+Date.now()+Math.random().toString(36).slice(2,10)};
  }
  function send(force=false){
    if(!enabled){status('ยังไม่ตั้งค่า Apps Script URL — คะแนนเก็บในเบราว์เซอร์เท่านั้น');return;}
    const snapshot=getSnapshot();
    if(!snapshot){status('กรอกข้อมูลนักศึกษาและกดบันทึกก่อนเริ่มส่งคะแนน');return;}
    const signature=JSON.stringify({studentid:snapshot.studentid,scores:snapshot.scores,completed:snapshot.completed,first:snapshot.first,last:snapshot.last,sessionId:snapshot.sessionId});
    if(!force&&signature===meta.lastSent){status('ข้อมูลชุดล่าสุดส่งแล้ว (โปรดตรวจสอบใน Google Sheets)');return;}
    if(busy){pending=force?'force':'updated';return;}
    busy=true;
    status('กำลังส่งข้อมูลไป Google Sheets…');
    const frame=document.createElement('iframe');frame.style.display='none';frame.name='uv-sync-'+snapshot.nonce;
    const form=document.createElement('form');form.method='POST';form.action=endpoint;form.target=frame.name;form.style.display='none';
    const field=document.createElement('input');field.name='payload';field.value=JSON.stringify(snapshot);form.appendChild(field);
    const clear=()=>{frame.remove();form.remove();busy=false};
    let finishTimer;
    function done(ok){clearTimeout(finishTimer);window.removeEventListener('message',receiver);clear();if(ok){meta.lastSent=signature;meta.lastConfirmed=new Date().toISOString();persist();status('✓ ยืนยันแล้ว: บันทึกข้อมูลล่าสุดใน Google Sheets สำเร็จ');}else{status('ยังยืนยันการบันทึกไม่ได้ — โปรดเปิดชีทตรวจสอบ หรือกดส่งอีกครั้ง');}
      if(pending){const again=pending==='force';pending=null;send(again)}
    }
    function receiver(event){
      const data=event.data;
      if(!data||data.type!=='UV_VISIBLE_SYNC_ACK'||data.nonce!==snapshot.nonce)return;
      // ผลตอบรับจากโดเมนของ Google เท่านั้น พร้อม nonce เพื่อจับคู่คำขอ
      if(!/^https:\/\/([a-z0-9-]+\.)*(googleusercontent\.com|google\.com)$/i.test(event.origin))return;
      done(data.ok===true);
    }
    window.addEventListener('message',receiver);
    document.body.append(frame,form);
    finishTimer=setTimeout(()=>done(false),18000);
    try{form.submit()}catch(e){done(false)}
  }
  if(retry)retry.addEventListener('click',()=>send(true));
  window.addEventListener('learning-progress',()=>{setTimeout(()=>send(false),50)});
  if(!enabled){status('ยังไม่เชื่อม Google Sheets — เพิ่ม Apps Script URL ใน sync-config.js');if(retry)retry.disabled=true;}
  else {status(meta.lastConfirmed?'เชื่อมต่อแล้ว — บันทึกครั้งล่าสุด: '+new Date(meta.lastConfirmed).toLocaleString('th-TH'):'ตั้งค่า URL แล้ว — เมื่อบันทึกข้อมูล/ทำกิจกรรมเสร็จ ระบบจะส่งคะแนน');}
})();
