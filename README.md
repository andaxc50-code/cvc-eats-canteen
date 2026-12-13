# CVC EATS — ระบบสั่งอาหารล่วงหน้า วิทยาลัยอาชีวศึกษาชุมพร
โครงการ ปวช. 3 แผนกเทคโนโลยีธุรกิจดิจิทัล ปีการศึกษา 2569 (11 พ.ค. 2569 – 11 ก.พ. 2570)

## ความเป็นมาและวัตถุประสงค์
ช่วงพักเที่ยงโรงอาหารแออัดและต้องรอคิวนาน โครงการนี้สร้างเว็บสั่งอาหารล่วงหน้าเพื่อ 1) ออกแบบระบบสั่งอาหารล่วงหน้า 2) ลดเวลารอคิวและความผิดพลาดในการรับออเดอร์ 3) รองรับการต่อยอดชำระเงินออนไลน์และการแจ้งเตือนในอนาคต

## ขอบเขต
สั่งล่วงหน้าและ **มารับเองที่หน้าร้านในโรงอาหารเท่านั้น** ไม่มีไรเดอร์ ไม่มีที่อยู่จัดส่ง ค่าจัดส่ง 0 บาท

## โครงสร้างไฟล์
```
index.html  README.md
css/ variables.css  style.css  print-summary.css
js/  config.js mock-data.js storage.js audio.js auth.js customer.js merchant.js admin.js app.js
database/cvc_food_ordering.sql
```
ใช้ Relative Path ทั้งหมด เปิดบน `username.github.io/cvc-eats-canteen/` ได้ทันที

## รหัสทดสอบ
| บทบาท | ผู้ใช้ / ร้าน | รหัส |
|---|---|---|
| นักศึกษา ปวช. 3/5 | 67219100199 | 123456 |
| ครู/อาจารย์ | T001 | 123456 |
| ป้าต้อย อาหารตามสั่ง | ล็อก 1 | PIN 1111 |
| ก๋วยเตี๋ยวเรือปักษ์ใต้ | ล็อก 2 | PIN 2222 |
| ครัวปักษ์ใต้ ข้าวราดแกง | ล็อก 3 | PIN 3333 |
| คาเฟ่อาชีวะ & ของทานเล่น | ล็อก 4 | PIN 4444 |
| ผู้ดูแลระบบ | admin | CVC-ADMIN2569 |
| รหัสยืนยันสมัครร้านใหม่ | — | CVC-SHOP2569 |

## เปิดรันใน VS Code
เปิดโฟลเดอร์ด้วย VS Code → ติดตั้งส่วนขยาย Live Server → คลิกขวา `index.html` → Open with Live Server (หรือดับเบิลคลิก `index.html`)

## อัปโหลดขึ้น GitHub และเปิด GitHub Pages
1. สร้าง repository ชื่อ `cvc-eats-canteen` แล้วอัปโหลดไฟล์ทั้งหมด (ให้ `index.html` อยู่ราก)
2. Settings → Pages → Source: Deploy from a branch → Branch: `main` / `(root)` → Save
3. รอ 1-2 นาที เปิด `https://username.github.io/cvc-eats-canteen/`

## เชื่อมต่อ API / PHP / Node.js กับ MySQL (แนวทางต่อยอด)
1. นำเข้า `database/cvc_food_ordering.sql` ผ่าน phpMyAdmin หรือ `mysql < file.sql`
2. สร้าง REST API (PHP PDO หรือ Node.js + Express + mysql2): `POST /login`, `GET /shops`, `GET /menus`, `POST /orders`, `PATCH /orders/:id/status`, `POST /shops/apply`, `PATCH /shops/:id/approve`
3. แทนที่ฟังก์ชันใน `js/storage.js` ด้วย `fetch()` ไปยัง API และใช้ polling/WebSocket แทนเหตุการณ์ `cvc-change`
4. เก็บรหัสผ่านและ PIN ด้วย `password_hash()` / bcrypt เสมอ ห้ามเก็บข้อความล้วน
5. ระบบชำระเงินจริง (PromptPay API) ต่อเพิ่มที่ขั้นตอน checkout

> หมายเหตุ: ต้นแบบนี้เก็บข้อมูลใน localStorage ของเบราว์เซอร์ รหัสทดสอบเป็นข้อความล้วนเพื่อสาธิตเท่านั้น
