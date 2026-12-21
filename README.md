# แอประบบแจ้งซ่อม SCiEE (หน้าแอปบน GitHub Pages)

หน้านี้เป็น "ประตู" ของระบบแจ้งซ่อม (Google Apps Script) ที่ติดตั้งลงมือถือได้ มีไอคอน SCiEE และรับแจ้งเตือนผ่าน Firebase Cloud Messaging
ระบบเดิมยังเปิดผ่านเบราว์เซอร์ได้ตามปกติ

| ไฟล์ | หน้าที่ |
|---|---|
| `index.html` | หน้าแอป: ปุ่มเข้าระบบ ติดตั้งแอป เปิดรับแจ้งเตือน แชร์ |
| `config.js` | **ไฟล์เดียวที่ต้องแก้**: ลิงก์ระบบ และค่าของ Firebase |
| `manifest.webmanifest` | ชื่อแอปและไอคอนตอนติดตั้ง |
| `firebase-messaging-sw.js` | ตัวรับแจ้งเตือน และเก็บหน้าแอปให้เปิดเร็ว |
| `icons/` | ไอคอนทุกขนาด |

## 1. สร้าง Firebase (ครั้งเดียว)
1. เข้า https://console.firebase.google.com ด้วยบัญชีคณะ → **Create a project** (เช่น `sciee-maintenance`) ปิด Google Analytics ได้
2. ⚙️ **Project settings → General → Your apps → ไอคอน `</>` (Web)** → ตั้งชื่อแอป → **Register app**
   คัดลอกค่าใน `firebaseConfig` (apiKey, authDomain, projectId, storageBucket, messagingSenderId, appId) ไปใส่ใน `config.js`
3. **Project settings → Cloud Messaging → Web configuration → Web Push certificates → Generate key pair**
   คัดลอก Key pair ไปใส่ `VAPID_KEY` ใน `config.js`
4. **Project settings → Service accounts → Generate new private key** จะได้ไฟล์ JSON
   เปิดไฟล์ด้วย Notepad คัดลอกทั้งหมด → ใน Google Sheet เมนู **ระบบแจ้งซ่อม → ตั้งค่า Firebase (แจ้งเตือนมือถือ)** → วาง → OK
   ⚠️ ไฟล์นี้เป็นความลับ ห้ามอัปโหลดขึ้น GitHub หรือส่งต่อ ลบไฟล์ออกจากเครื่องหลังตั้งค่าเสร็จ

ค่าใน `config.js` (apiKey ฯลฯ) เป็นค่าสาธารณะตามการออกแบบของ Firebase จึงอยู่บน GitHub ได้

## 2. ฝากหน้าแอปบน GitHub Pages (ครั้งเดียว)
1. สมัคร/เข้า https://github.com → **New repository** ตั้งชื่อ เช่น `sciee-repair` เลือก **Public** → Create
2. กด **uploading an existing file** → ลากไฟล์ทั้งหมดในโฟลเดอร์นี้ (รวมโฟลเดอร์ `icons`) → **Commit changes**
3. **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `(root)` → Save**
4. รอ 1–2 นาที จะได้ลิงก์ `https://<ชื่อผู้ใช้>.github.io/sciee-repair/`
5. แก้ `config.js` บน GitHub (ไอคอนดินสอ) ใส่ `PUBLIC_URL`, `STAFF_URL` (ลิงก์ /exec ทั้งสอง) และค่าของ Firebase → Commit

## 3. ตั้งค่าในระบบแจ้งซ่อม
1. วาง `Code.gs` และ `Index.html` ฉบับใหม่ใน Apps Script
2. Google Sheet → เมนู **ระบบแจ้งซ่อม → ตั้งค่าเริ่มต้น** (สร้างแท็บ `PushDevices` และแถว `APP_URL`)
3. แท็บ **Settings** แถว `APP_URL` ใส่ลิงก์ GitHub Pages จากข้อ 2.4
4. Deploy เวอร์ชันใหม่ทั้งลิงก์สาธารณะและลิงก์เจ้าหน้าที่

## 4. เจ้าหน้าที่เปิดรับแจ้งเตือน (แต่ละคน แต่ละเครื่อง)
1. เปิดระบบด้วยคอมพิวเตอร์หรือมือถือ → กดกระดิ่ง → **ตั้งค่าแจ้งเตือนบนมือถือ** จะได้รหัส 6 หลัก (ใช้ได้ 15 นาที) และ QR
2. บนมือถือ เปิดลิงก์แอป (สแกน QR ได้)
   - **Android:** กด **ติดตั้งแอป SCiEE** (หรือใช้ในเบราว์เซอร์ก็ได้)
   - **iPhone/iPad (iOS 16.4 ขึ้นไป):** เปิดด้วย Safari → แชร์ → **เพิ่มไปยังหน้าจอโฮม** → เปิดแอปจากไอคอน (iPhone รับแจ้งเตือนได้เฉพาะเมื่อเปิดจากไอคอน)
3. ในแอป กรอกรหัส → **เปิดรับแจ้งเตือน** → อนุญาตการแจ้งเตือน
4. ทดสอบ: Google Sheet → เมนู **ทดสอบแจ้งเตือนมือถือ (ส่งถึงเครื่องของฉัน)**

## แจ้งเตือนเมื่อไร
ส่งถึงเจ้าหน้าที่เมื่อมีงาน "ถึงตา" (กติกาเดียวกับตัวเลขบนกระดิ่ง) เช่น งานอาคารได้ใบแจ้งใหม่หรือมีงานรอตรวจรับ หัวหน้างานมีงานรอมอบหมาย วิศวกรได้งานใหม่หรือถูกส่งกลับแก้ไข
และแจ้งวิศวกรเมื่อคำขอเบิก/จัดซื้อได้รับผล ไม่ส่งหาคนที่เป็นผู้กดดำเนินการเอง กดแจ้งเตือนแล้วเปิดใบแจ้งซ่อมนั้นทันที

## แชร์แอป
ส่งลิงก์ GitHub Pages ให้ผู้ใช้ หรือให้สแกน QR ในหน้าแอป ผู้แจ้งซ่อมทั่วไปใช้ปุ่ม "แจ้งซ่อม / ติดตามสถานะ" ไม่ต้องล็อกอิน
