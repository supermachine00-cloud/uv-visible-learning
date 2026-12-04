UV–Visible Interactive Learning V11

เริ่มจาก index.html ใน Chrome
1. กรอกข้อมูลตัวอย่าง (ชื่อ นามสกุล รหัสนักศึกษา)
2. Pre-test 10 ข้อ (ตัวอย่างสำหรับทดสอบเท่านั้น)
3. ใบงาน 1 / ใบงาน 2 ตอน 1–2 / ใบงาน 3 / ใบงาน 4 ตอน 2–3
4. Post-test 10 ข้อ (ตัวอย่างสำหรับทดสอบเท่านั้น)

ไทม์ไลน์แสดงขั้นตอนเสร็จแล้วและคะแนนของกิจกรรม โดยใช้ localStorage ในเบราว์เซอร์เครื่องเดียว ไม่ส่งข้อมูลไปยังระบบอาจารย์ และไม่ใช่ระบบล็อกอินจริง
หากต้องการล้างสถานะ กดปุ่มล้างข้อมูลจากหน้าแรก
สำคัญ: ก่อนใช้กับนักศึกษาจริง ให้ผู้สอนตรวจชุดข้อสอบและตั้งค่าระบบจัดเก็บข้อมูลอย่างปลอดภัย


V12 updates:
- Added hero banner image with rounded frame on main page.
- Worksheet 3 accepts wavelength answers 510 or 511 nm.
- Included score sheet template: เก็บคะแนนแผนการเรียนรู้ที่ 1.xlsx

V13: Google Sheets integration; configure sync-config.js and deploy Apps Script from separate file.


V14 update:
- Highest score per activity remains in browser upon retake (same V13 localStorage key to retain prior progress).
- Apps Script V14 must be deployed as a NEW VERSION of the existing deployment to preserve /exec URL. Server also takes max(existing,incoming).
- Worksheet 4 equation appears in the graph header only after Display Equation; R² only after its own button.
- Worksheet 3 no longer reveals the answer before the question is attempted.
- Worksheet 1 vocabulary word enlarged.
- IMPORTANT: sync-config.js in distributed ZIP has a blank endpoint. Retain/copy your already configured real /exec URL from your local V13 sync-config.js before updating GitHub.
