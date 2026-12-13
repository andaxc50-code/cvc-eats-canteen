/* ตัวควบคุมหลัก */
CVC.App={mode:'customer',snap:null,
 toast(m){const t=document.getElementById('toast');t.textContent=m;t.style.display='block';clearTimeout(this._t);this._t=setTimeout(()=>t.style.display='none',2600)},
 setMode(m){const u=CVC.A.user()||{};if(m==='merchant'&&u.role!=='merchant'){this.toast('กรุณาเข้าสู่ระบบร้านค้าก่อน');return CVC.A.open('m')}
  if(m==='admin'&&u.role!=='admin'){this.toast('เฉพาะผู้ดูแลระบบ');return CVC.A.open('a')}this.mode=m;this.render()},
 render(){let u=CVC.A.user();const role=u&&u.role;
  if(this.mode==='merchant'&&role!=='merchant')this.mode='customer';if(this.mode==='admin'&&role!=='admin')this.mode='customer';
  const lbl=!u?'ผู้เยี่ยมชม (Guest)':role==='customer'?u.name+' • '+u.level:role==='merchant'?'ร้านค้า: '+u.name:role==='admin'?'ผู้ดูแลระบบ: '+u.name:u.name;
  const pn=CVC.S.get('pending',[]).length;
  document.getElementById('who').textContent='👤 '+lbl;
  document.getElementById('modeBtns').innerHTML=`<button class="${this.mode==='customer'?'on':''}" onclick="CVC.App.setMode('customer')">ผู้สั่งอาหาร</button><button class="${this.mode==='merchant'?'on':''}" onclick="CVC.App.setMode('merchant')">ร้านค้า</button><button class="${this.mode==='admin'?'on':''}" onclick="CVC.App.setMode('admin')">ผู้ดูแลระบบ${pn?`<span class="badge">${pn}</span>`:''}</button>`;
  document.getElementById('authBtn').textContent=u&&role!=='guest'?'ออกจากระบบ':'เข้าสู่ระบบ / สลับบัญชี';
  document.getElementById('authBtn').onclick=()=>u&&role!=='guest'?CVC.A.logout():CVC.A.open('cl');
  document.getElementById('soundBtn').textContent=CVC.S.get('settings',{}).sound?'🔔 ปิดเสียง':'🔕 เปิดเสียงแจ้งเตือน';
  ['customer','merchant','admin'].forEach(x=>document.getElementById(x+'View').classList.toggle('hide',x!==this.mode));
  if(this.mode==='customer')CVC.U.render();if(this.mode==='merchant')CVC.M.render();if(this.mode==='admin')CVC.AD.render();
  if(document.getElementById('ordDrawer').classList.contains('show'))CVC.U.ordRender();
  this.notify(u)},
 notify(u){const os=CVC.S.get('orders',[]),cur={};os.forEach(o=>cur[o.id]=o.status);
  if(this.snap&&u){if(u.role==='merchant'&&os.some(o=>o.shopId===u.shopId&&o.status==='pending'&&!(o.id in this.snap)))CVC.Audio.newOrder();
   if(u.role==='customer'&&os.some(o=>o.userId===u.id&&o.status==='ready'&&this.snap[o.id]&&this.snap[o.id]!=='ready')){CVC.Audio.ready();this.toast('อาหารพร้อมรับแล้ว!')}}
  this.snap=cur},
 sound(){const s=CVC.S.get('settings',{});s.sound=!s.sound;CVC.S.set('settings',s)},
 reset(){if(confirm('ล้างข้อมูลทั้งหมดและโหลดข้อมูลตัวอย่างใหม่?')){CVC.S.reset();this.mode='customer';this.toast('รีเซ็ตข้อมูลแล้ว')}},
 init(){CVC.S.init();document.getElementById('m-shop').innerHTML=CVC.S.get('shops',[]).filter(s=>s.approval==='approved').map(s=>`<option value="${s.id}">${CVC.esc(s.name)} (ล็อก ${s.lot})</option>`).join('');
  document.getElementById('cr-lv').innerHTML=CVC.LEVELS.map(l=>`<option>${l}</option>`).join('');document.getElementById('r-cat').innerHTML=CVC.CATS.map(l=>`<option>${l}</option>`).join('');
  window.addEventListener('cvc-change',()=>{this.render();const s=document.getElementById('m-shop');if(s.options.length!==CVC.S.get('shops',[]).filter(x=>x.approval==='approved').length)this.init2()});this.render()},
 init2(){document.getElementById('m-shop').innerHTML=CVC.S.get('shops',[]).filter(s=>s.approval==='approved').map(s=>`<option value="${s.id}">${CVC.esc(s.name)} (ล็อก ${s.lot})</option>`).join('')}
};
document.addEventListener('DOMContentLoaded',()=>CVC.App.init());
