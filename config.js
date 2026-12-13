/* ค่าคงที่ของระบบ CVC EATS */
window.CVC={
 COLORS:{primary:'#0284C7',accent:'#0EA5E9',dark:'#0369A1',tint:'#E0F2FE',bg:'#F0F9FF'},
 K:{users:'cvc_users',cur:'cvc_current_user',shops:'cvc_shops',menus:'cvc_menus',orders:'cvc_orders',cart:'cvc_cart',pending:'cvc_pending_shops',settings:'cvc_settings'},
 SHOP_CODE:'CVC-SHOP2569',ADMIN_CODE:'CVC-ADMIN2569',COOLDOWN:15,
 BAD:['ควย','เหี้ย','สัส','ไอ้เวร','ห่า','fuck','shit','test123','asdf'],
 CATS:['อาหารตามสั่ง','ก๋วยเตี๋ยว','ข้าวราดแกง','เครื่องดื่มและของทานเล่น'],
 LEVELS:['นักศึกษา ปวช. 3/5 แผนกเทคโนโลยีธุรกิจดิจิทัล','นักศึกษา ปวช. 1-3 (แผนกอื่นๆ)','นักศึกษา ปวส. 1-2','บุคลากร / ครู-อาจารย์ วิทยาลัยอาชีวศึกษาชุมพร'],
 TIMES:['รับทันที (ตามคิวหน้าร้าน)','พักเที่ยงรอบ 11:30 น.','พักเที่ยงรอบ 11:45 น.','พักเที่ยงรอบ 12:00 น.','พักเที่ยงรอบ 12:30 น.'],
 REASONS:['วัตถุดิบ/เมนูหมดชั่วคราว','คิวเต็ม/ปิดรับชั่วคราว','ผู้สั่งขอยกเลิก'],
 TOPS:[['ไข่ดาว',10],['ไข่เจียว',10],['เพิ่มเนื้อสัตว์ / ลูกชิ้น',15]],
 CHIPS:['ไม่ใส่ผักชี','เผ็ดน้อย','แยกน้ำซุป','หวานน้อย'],
 STATUS:{pending:'รอยืนยัน',cooking:'กำลังปรุง',ready:'พร้อมรับอาหาร',done:'เสร็จสิ้น',cancelled:'ยกเลิกออเดอร์'},
 bad(s){s=(s||'').toLowerCase();return CVC.BAD.some(w=>s.includes(w))},
 esc(s){return String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
};
