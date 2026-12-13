/* เข้าสู่ระบบ / ลงทะเบียน / เซสชัน */
CVC.A={
 user(){return CVC.S.get('cur',null)},
 tab(t){['cl','cr','m','a'].forEach(x=>{document.getElementById('t-'+x).classList.toggle('hide',x!==t);document.getElementById('tb-'+x).classList.toggle('on',x===t)});if(t==='m')this.shopHint()},
 open(t){document.getElementById('authModal').classList.add('show');this.tab(t||'cl')},close(){document.getElementById('authModal').classList.remove('show')},
 setUser(u){CVC.S.set('cur',u);this.close();CVC.App.toast('เข้าสู่ระบบแล้ว')},
 loginCustomer(){const id=v('cl-id').trim(),pw=v('cl-pw');const u=CVC.S.get('users',[]).find(x=>x.id===id&&x.password===pw);if(!u)return CVC.App.toast('รหัสหรือรหัสผ่านไม่ถูกต้อง');this.setUser({role:'customer',id:u.id,name:u.name,level:u.level})},
 quick(id){const u=CVC.S.get('users',[]).find(x=>x.id===id);if(u)this.setUser({role:'customer',id:u.id,name:u.name,level:u.level})},
 guest(){CVC.S.set('cur',{role:'guest',name:'ผู้เยี่ยมชม (Guest)'});this.close();CVC.App.setMode('customer')},
 register(){const id=v('cr-id').trim(),name=v('cr-name').trim(),ph=v('cr-ph').trim(),pw=v('cr-pw');
  if(!id||!name||pw.length<4)return CVC.App.toast('กรอกข้อมูลให้ครบ (รหัสผ่านอย่างน้อย 4 ตัว)');
  if(CVC.bad(name)||CVC.bad(id))return CVC.App.toast('พบคำไม่เหมาะสม กรุณาแก้ไข');
  if(!/^\d{9,10}$/.test(ph))return CVC.App.toast('เบอร์โทรต้องเป็นตัวเลข 9-10 หลัก');
  const us=CVC.S.get('users',[]);if(us.some(u=>u.id===id))return CVC.App.toast('รหัสนี้ถูกใช้ลงทะเบียนแล้ว');
  const level=v('cr-lv');us.push({id,name,level,phone:ph,password:pw,role:'student'});CVC.S.set('users',us);this.setUser({role:'customer',id,name,level})},
 shopHint(){const s=CVC.S.get('shops',[]).find(x=>x.id==v('m-shop'));document.getElementById('m-hint').textContent=s?'คำใบ้ PIN ของร้านทดสอบ: '+s.pin:''},
 autoPin(){const s=CVC.S.get('shops',[]).find(x=>x.id==v('m-shop'));if(s)document.getElementById('m-pin').value=s.pin},
 loginMerchant(){const shops=CVC.S.get('shops',[]).filter(s=>s.approval==='approved');const ph=v('m-phone').trim();const s=ph?shops.find(x=>x.phone===ph):shops.find(x=>x.id==v('m-shop'));
  if(!s||s.pin!==v('m-pin'))return CVC.App.toast('ร้านหรือ PIN ไม่ถูกต้อง');this.setUser({role:'merchant',shopId:s.id,name:s.name});CVC.App.setMode('merchant')},
 loginAdmin(){if(v('a-user')==='admin'&&v('a-pw')===CVC.ADMIN_CODE){this.setUser({role:'admin',name:'เจ้าหน้าที่โรงอาหาร'});CVC.App.setMode('admin')}else CVC.App.toast('ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง')},
 logout(){CVC.S.set('cur',null);CVC.App.setMode('customer')}
};
function v(id){return document.getElementById(id).value}
