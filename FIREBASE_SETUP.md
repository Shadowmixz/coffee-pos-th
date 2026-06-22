# วิธีตั้งค่า Firebase สำหรับ Coffee SOP POS

ข้อมูลจะเก็บบน Firebase Firestore (ฟรี) และ sync ทุกอุปกรณ์แบบ real-time

---

## ขั้นที่ 1 — สมัคร Firebase (ฟรี)

1. ไปที่ [https://console.firebase.google.com](https://console.firebase.google.com)
2. กด **"Create a project"**
3. ตั้งชื่อ project เช่น `coffee-pos`
4. ปิด Google Analytics (ไม่จำเป็น) → กด **Create project**
5. รอสักครู่ → กด **Continue**

---

## ขั้นที่ 2 — สร้าง Firestore Database

1. เมนูซ้าย กด **"Build"** → **"Firestore Database"**
2. กด **"Create database"**
3. เลือก **"Start in test mode"** (ใช้งานได้ฟรี 30 วัน ค่อยตั้ง security rules ทีหลัง)
4. เลือก region ใกล้ไทย: **asia-southeast1 (Singapore)** → กด **Enable**

---

## ขั้นที่ 3 — รับ Firebase Config

1. กดไอคอน **⚙️ Settings** → **Project settings**
2. เลื่อนลงหัวข้อ **"Your apps"** → กดไอคอน **"</>"** (Web)
3. ตั้งชื่อ app เช่น `coffee-pos-web` → กด **Register app**
4. จะเห็น code แบบนี้:

```js
const firebaseConfig = {
  apiKey: "AIzaSy...",
  authDomain: "coffee-pos-xxxxx.firebaseapp.com",
  projectId: "coffee-pos-xxxxx",
  storageBucket: "coffee-pos-xxxxx.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef"
};
```

5. **คัดลอก config นี้ทั้งหมด**

---

## ขั้นที่ 4 — วาง Config ใน app.js

เปิดไฟล์ `app.js` บรรทัดแรกๆ จะเห็น:

```js
const firebaseConfig = {
  // TODO: วาง config ของคุณที่นี่
  // apiKey: "...",
  ...
};
```

แก้ให้เป็น config จริงของคุณ เช่น:

```js
const firebaseConfig = {
  apiKey: "AIzaSy...",
  authDomain: "coffee-pos-xxxxx.firebaseapp.com",
  projectId: "coffee-pos-xxxxx",
  storageBucket: "coffee-pos-xxxxx.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef"
};
```

---

## ขั้นที่ 5 — ตั้ง Security Rules (หลัง 30 วัน)

ไปที่ Firestore → **Rules** → แก้เป็น:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /pos/state {
      allow read, write: if true;
    }
  }
}
```

> ⚠️ นี่คือ rule แบบ "เปิดให้ทุกคนอ่าน/เขียน" เหมาะสำหรับใช้ส่วนตัวในร้าน
> ถ้าต้องการความปลอดภัยสูงขึ้น ต้องเพิ่ม Authentication ทีหลัง

---

## ขั้นที่ 6 — อัปโหลดขึ้น GitHub Pages

1. สร้าง repo บน GitHub ชื่อ เช่น `coffee-pos`
2. อัปโหลดไฟล์ทั้ง 3: `index.html`, `styles.css`, `app.js`
3. Settings → Pages → Branch: main → Save
4. รอ 1-2 นาที → เปิด URL บนมือถือได้เลย

---

## สถานะ Sync บนหน้าจอ

| Badge | ความหมาย |
|-------|---------|
| 💾 บันทึกเฉพาะเครื่อง | ยังไม่ได้ตั้งค่า Firebase |
| ⏳ กำลัง sync... | กำลังส่งข้อมูลขึ้น cloud |
| ☁️ sync แล้ว | ข้อมูลปลอดภัยบน cloud |
| ⚠️ sync ล้มเหลว | เน็ตขาดหรือ config ผิด |

---

## Firebase Free Tier (Spark Plan)

| รายการ | ฟรีต่อวัน |
|--------|---------|
| Firestore reads | 50,000 ครั้ง |
| Firestore writes | 20,000 ครั้ง |
| Storage | 1 GB |

สำหรับ POS ร้านกาแฟ 1 ร้าน เกินฟรีได้ยากมากครับ
