/* สมัครร้านใหม่ และผู้ดูแลระบบ */
CVC.AD={
 openReg(){CVC.A.close();document.getElementById('regModal').classList.add('show')},
 submit(){const g=id=>document.getElementById(id).value.trim(),st=CVC.S.get('settings',{});
  if(Date.now()<st.cooldownUntil)return CVC.App.toast('กรุณารอ '+Math.ceil((st.cooldownUntil-Date.now())/1000)+' วินาที ก่อนส่งซ้ำ');
  const name=g('r-name'),lot=g('r-lot'),owner=g('r-owner'),ph=g('r-ph'),pin=g('r-pin');
  if(!name||!lot||!owner||!ph||!pin)return CVC.App.toast('กรอกข้อมูลให้ครบทุกช่อง');
  if(CVC.bad(name)||CVC.bad(owner))return CVC.App.toast('พบคำไม่เหมาะสม');
  if(!/^\d{9,10}$/.test(ph))return CVC.App.toast('เบอร์โทรต้องเป็นตัวเลข 9-10 หลัก');
  if(!/^\d{4}$/.test(pin))return CVC.App.toast('PIN ต้องเป็นตัวเลข 4 หลัก');
  if(g('r-code')!==CVC.SHOP_CODE)return CVC.App.toast('รหัสยืนยันผู้ประกอบการไม่ถูกต้อง ปฏิเสธคำขอ');
  const all=CVC.S.get('shops',[]).concat(CVC.S.get('pending',[]));
  if(all.some(s=>s.name===name))return CVC.App.toast('ชื่อร้านนี้ถูกใช้แล้ว');
  if(all.some(s=>String(s.lot)===lot))return CVC.App.toast('ล็อกนี้ถูกใช้แล้ว');
  const p=CVC.S.get('pending',[]);p.push({id:'p'+Date.now(),name,lot,category:g('r-cat'),owner,phone:ph,pin,approval:'pending',createdAt:Date.now()});CVC.S.set('pending',p);
  st.cooldownUntil=Date.now()+CVC.COOLDOWN*1000;CVC.S.set('settings',st);document.getElementById('regModal').classList.remove('show');CVC.App.toast('ส่งคำขอแล้ว รอเจ้าหน้าที่อนุมัติ')},
 render(){const p=CVC.S.get('pending',[]),el=document.getElementById('adminView');
  el.innerHTML=`<div class="row"><h2 class="sp" style="margin:0;color:var(--dark)">คำขอเปิดร้านที่รออนุมัติ (${p.length})</h2><button onclick="CVC.A.logout()">ออกจากระบบ</button></div><div class="grid" style="margin-top:10px">`+(p.map(s=>`<div class="card"><h3>${CVC.esc(s.name)}</h3><span class="tag warn">รออนุมัติ</span><span class="tag">ล็อก ${CVC.esc(s.lot)}</span><span class="tag">${CVC.esc(s.category)}</span><p><small>ผู้ประกอบการ: ${CVC.esc(s.owner)}<br>โทร: ${CVC.esc(s.phone)}</small></p><div class="row"><button class="btn-ok sp" onclick="CVC.AD.approve('${s.id}')">อนุมัติเปิดร้าน</button><button class="btn-bad" onclick="CVC.AD.reject('${s.id}')">ปฏิเสธ / ลบคำขอสมัครเล่น</button></div></div>`).join('')||'<div class="empty">ไม่มีคำขอค้างอยู่</div>')+'</div>'},
 approve(id){const p=CVC.S.get('pending',[]),s=p.find(x=>x.id===id);if(!s)return;const shops=CVC.S.get('shops',[]);shops.push(Object.assign({},s,{id:Math.max(0,...shops.map(x=>x.id))+1,wait:'10 นาที',rating:4.5,isOpen:true,approval:'approved'}));CVC.S.set('shops',shops);CVC.S.set('pending',p.filter(x=>x.id!==id));CVC.App.toast('อนุมัติร้านแล้ว')},
 reject(id){CVC.S.set('pending',CVC.S.get('pending',[]).filter(x=>x.id!==id));CVC.App.toast('ลบคำขอแล้ว')}
};
