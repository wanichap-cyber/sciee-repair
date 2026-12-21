/*
 * ค่าตั้งค่าของแอป SCiEE  (แก้ไฟล์นี้ไฟล์เดียว)
 * - ค่าของ Firebase ในไฟล์นี้เป็นค่าสาธารณะ ใส่บน GitHub ได้
 * - ห้ามนำไฟล์ Service account (JSON ที่มี private_key) มาใส่ที่นี่หรืออัปโหลดขึ้น GitHub
 */
self.SCIEE = {
  // ลิงก์ /exec ของ Deployment สาธารณะ (Who has access: Anyone) ใช้แจ้งซ่อม ติดตามสถานะ และลงทะเบียนแจ้งเตือน
  PUBLIC_URL: 'https://script.google.com/macros/s/AKfycbw0g09eea_42sQpLDLu0a-gfyNnop4HwF7c20dMHxY6O6T3Cro5zZo7qy9QqwSJjDDJ/exec',
  // ลิงก์ /exec ของ Deployment เจ้าหน้าที่ (Anyone within sciee.kmutnb.ac.th) ตรงกับแถว STAFF_URL ในแท็บ Settings
  STAFF_URL: 'https://script.google.com/a/macros/sciee.kmutnb.ac.th/s/AKfycbyHSG-wpuU7UC8zidd-c2qnJYfAaQ5BxlJJ6n6NCsNyUdTTCBXXNMEcHm649HnyNODV/exec',

  // Firebase → Project settings → General → Your apps → Web app → firebaseConfig
  firebase: {
    apiKey: 'AIzaSyDbDqEwNmc9SmFstqMf4fqcRWOJ-C2xLRQ',
    authDomain: 'sciee-maintenance.firebaseapp.com',
    projectId: 'sciee-maintenance',
    storageBucket: 'sciee-maintenance.firebasestorage.app',
    messagingSenderId: '239035903818',
    appId: '1:239035903818:web:ad60eba726fe777ae25bb3'
  },
  // Firebase → Project settings → Cloud Messaging → Web Push certificates → Key pair
  VAPID_KEY: 'BFEOUFW-Cqv55Lq5m3Gy7vdM99uxU1AYp0rFHXPcsUSfRnW7oF4X6kdth08gvh96OPKMaBDRCfTKKMuK1STECMs'
};
