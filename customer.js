/* ฝั่งผู้สั่งอาหาร */
CVC.U={cat:'all',q:'',of:'all',c:null,
 setCat(c){this.cat=c;this.render()},search(x){this.q=x.trim().toLowerCase();document.getElementById('q-clear').classList.toggle('hide',!x);this.render()},
 clear(){document.getElementById('q').value='';this.search('')},
 render(){const shops=CVC.S.get('shops',[]).filter(s=>s.approval==='approved'&&(this.cat==='all'||s.category===this.cat)),menus=CVC.S.get('menus',[]);
  document.getElementById('cats').innerHTML=['all'].concat(CVC.CATS).map(c=>`<button class="${this.cat===c?'on':''}" onclick="CVC.U.setCat('${c}')">${c==='all'?'ทั้งหมด':c}</button>`).join('');
  let h='';shops.forEach(s=>{const hit=!this.q||s.name.toLowerCase().includes(this.q);const ms=menus.filter(m=>m.shopId===s.id&&(hit||m.name.toLowerCase().includes(this.q)));if(!ms.length)return;
   h+=`<div class="card"><h3>${CVC.esc(s.name)}</h3><span class="tag ${s.isOpen?'ok':'bad'}">${s.isOpen?'เปิดรับออเดอร์':'ปิดร้าน'}</span><span class="tag">ล็อก ${s.lot}</span><span class="tag">รอ ${CVC.esc(s.wait)}</span><span class="tag">★ ${s.rating}</span>`+
   ms.map(m=>{const ok=m.isAvailable&&s.isOpen;return `<div class="item"><div>${CVC.esc(m.name)}<br><small>฿${m.price} ${m.isAvailable?'':'<span class="tag off">สินค้าหมด</span>'}</small></div><button class="btn-p" ${ok?'':'disabled'} onclick="CVC.U.openMenu(${m.id})">${ok?'สั่ง':'ไม่พร้อม'}</button></div>`}).join('')+'</div>'});
  document.getElementById('shopGrid').innerHTML=h||'<div class="empty">ไม่พบร้านหรือเมนูที่ค้นหา</div>';
  const cart=CVC.S.get('cart',[]),n=cart.reduce((a,b)=>a+b.qty,0),sum=cart.reduce((a,b)=>a+b.qty*b.unit,0),u=CVC.A.user();
  document.getElementById('cartBtn').innerHTML=`🛒 ตะกร้า <span class="badge">${n}</span> ฿${sum}`;
  const act=CVC.S.get('orders',[]).filter(o=>this.mine(o,u)&&['pending','cooking','ready'].includes(o.status)).length;
  document.getElementById('ordBtn').innerHTML=`📋 ออเดอร์ของฉัน <span class="badge">${act}</span>`},
 mine(o,u){return u&&u.role==='customer'&&o.userId===u.id},
 openMenu(id){const m=CVC.S.get('menus',[]).find(x=>x.id===id);this.c={m,size:0,tops:[],qty:1};
  document.getElementById('cust-body').innerHTML=`<h3>${CVC.esc(m.name)}</h3><p><small>${CVC.esc(m.desc||'')}</small></p><b>ขนาด/ปริมาณ</b><div class="row"><label><input type="radio" name="sz" value="0" checked onchange="CVC.U.upd()" style="width:auto"> ธรรมดา (+0 บาท)</label><label><input type="radio" name="sz" value="10" onchange="CVC.U.upd()" style="width:auto"> พิเศษ (+10 บาท)</label></div><b>ท็อปปิ้ง</b>`+CVC.TOPS.map((t,i)=>`<div><label><input type="checkbox" class="tp" value="${i}" onchange="CVC.U.upd()" style="width:auto"> ${t[0]} (+${t[1]} บาท)</label></div>`).join('')+`<label>หมายเหตุถึงร้านค้า</label><input id="c-note" maxlength="80"><div class="chips">${CVC.CHIPS.map(c=>`<button onclick="CVC.U.chip('${c}')">${c}</button>`).join('')}</div><div class="row"><button onclick="CVC.U.qty(-1)">−</button><b id="c-qty">1</b><button onclick="CVC.U.qty(1)">+</button></div><br><button class="btn-p btn-w" id="c-add" onclick="CVC.U.add()"></button>`;
  document.getElementById('custModal').classList.add('show');this.upd()},
 chip(c){const i=document.getElementById('c-note');i.value=(i.value?i.value+', ':'')+c},
 qty(d){this.c.qty=Math.max(1,this.c.qty+d);this.upd()},
 unit(){const sz=+(document.querySelector('input[name=sz]:checked')||{value:0}).value;const tops=[...document.querySelectorAll('.tp:checked')].map(e=>+e.value);return{sz,tops,unit:this.c.m.price+sz+tops.reduce((a,i)=>a+CVC.TOPS[i][1],0)}},
 upd(){const u=this.unit();document.getElementById('c-qty').textContent=this.c.qty;document.getElementById('c-add').textContent='เพิ่มลงตะกร้า • ฿'+u.unit*this.c.qty},
 add(){const u=this.unit(),note=document.getElementById('c-note').value.trim();if(CVC.bad(note))return CVC.App.toast('หมายเหตุมีคำไม่เหมาะสม');
  const cart=CVC.S.get('cart',[]),m=this.c.m;cart.push({key:Date.now()+Math.random(),shopId:m.shopId,menuId:m.id,name:m.name,size:u.sz?'พิเศษ':'ธรรมดา',toppings:u.tops.map(i=>CVC.TOPS[i][0]),note,qty:this.c.qty,unit:u.unit});
  CVC.S.set('cart',cart);document.getElementById('custModal').classList.remove('show');CVC.App.toast('เพิ่มลงตะกร้าแล้ว')},
 openCart(){this.cartRender();document.getElementById('cartDrawer').classList.add('show')},
 cartRender(){const cart=CVC.S.get('cart',[]),shops=CVC.S.get('shops',[]),u=CVC.A.user()||{};
  if(!cart.length){document.getElementById('cart-body').innerHTML='<div class="empty">ตะกร้าว่าง เลือกเมนูได้เลย</div>';return}
  const sum=cart.reduce((a,b)=>a+b.qty*b.unit,0);
  document.getElementById('cart-body').innerHTML=cart.map(c=>`<div class="item"><div><b>${CVC.esc(c.name)}</b><br><small>${CVC.esc((shops.find(s=>s.id===c.shopId)||{}).name)} • ${c.size}${c.toppings.length?' • '+c.toppings.join(', '):''}${c.note?' • '+CVC.esc(c.note):''}</small><br><button onclick="CVC.U.cq(${c.key},-1)">−</button> ${c.qty} <button onclick="CVC.U.cq(${c.key},1)">+</button> <button class="btn-bad" onclick="CVC.U.cdel(${c.key})">ลบ</button></div><b>฿${c.qty*c.unit}</b></div>`).join('')+
  `<button onclick="CVC.U.cclear()">ล้างตะกร้า</button><div class="note">รับอาหารเองที่หน้าร้านในโรงอาหารเท่านั้น • ไม่มีค่าจัดส่ง (฿0)</div><label>ชื่อ-สกุล ผู้สั่งซื้อ *</label><input id="k-name" value="${CVC.esc(u.role==='customer'?u.name:'')}"><label>สถานะ / ระดับชั้นและแผนกวิชา</label><select id="k-lv">${CVC.LEVELS.map(l=>`<option ${l===u.level?'selected':''}>${l}</option>`).join('')}</select><label>เวลารับอาหาร</label><select id="k-time">${CVC.TIMES.map(t=>`<option>${t}</option>`).join('')}</select><label>วิธีชำระเงิน</label><select id="k-pay" onchange="document.getElementById('k-qr').classList.toggle('hide',this.value!=='qr')"><option value="cash">ชำระเงินสดหน้าร้าน (ตอนรับอาหาร)</option><option value="qr">สแกน QR พร้อมเพย์ / ออนไลน์ (รองรับต่อยอดในอนาคต)</option></select><div id="k-qr" class="note hide" style="text-align:center"><div class="qr"></div>QR จำลอง — ยังไม่มีการตัดเงินจริง</div><button class="btn-p btn-w" onclick="CVC.U.checkout()">ยืนยันคำสั่งซื้อล่วงหน้า • ฿${sum}</button>`},
 cq(k,d){CVC.S.set('cart',CVC.S.get('cart',[]).map(c=>c.key===k?Object.assign({},c,{qty:Math.max(1,c.qty+d)}):c));this.cartRender()},
 cdel(k){CVC.S.set('cart',CVC.S.get('cart',[]).filter(c=>c.key!==k));this.cartRender()},
 cclear(){CVC.S.set('cart',[]);this.cartRender()},
 checkout(){const u=CVC.A.user();if(!u||u.role!=='customer'){CVC.App.toast('กรุณาเข้าสู่ระบบก่อนสั่งอาหาร');document.getElementById('cartDrawer').classList.remove('show');return CVC.A.open('cl')}
  const name=document.getElementById('k-name').value.trim();if(!name||CVC.bad(name))return CVC.App.toast('กรอกชื่อ-สกุลให้ถูกต้อง');
  const cart=CVC.S.get('cart',[]),orders=CVC.S.get('orders',[]),by={};cart.forEach(c=>(by[c.shopId]=by[c.shopId]||[]).push(c));
  for(const sid in by){const items=by[sid].map(c=>({menuId:c.menuId,name:c.name,size:c.size,toppings:c.toppings,note:c.note,qty:c.qty,unit:c.unit}));
   orders.push({id:CVC.S.nextOrderId.call({get:(k,d)=>orders}),shopId:+sid,customer:name,userId:u.id,level:document.getElementById('k-lv').value,time:document.getElementById('k-time').value,pay:document.getElementById('k-pay').value,items,total:items.reduce((a,b)=>a+b.qty*b.unit,0),status:'pending',reason:'',createdAt:Date.now()})}
  CVC.S.set('orders',orders);CVC.S.set('cart',[]);document.getElementById('cartDrawer').classList.remove('show');CVC.App.toast('สั่งอาหารล่วงหน้าสำเร็จ');this.openOrders()},
 openOrders(){this.ordRender();document.getElementById('ordDrawer').classList.add('show')},
 setOf(f){this.of=f;this.ordRender()},
 ordRender(){const u=CVC.A.user(),shops=CVC.S.get('shops',[]);let os=CVC.S.get('orders',[]).filter(o=>this.mine(o,u)).sort((a,b)=>b.createdAt-a.createdAt);
  if(this.of==='act')os=os.filter(o=>['pending','cooking','ready'].includes(o.status));if(this.of==='end')os=os.filter(o=>['done','cancelled'].includes(o.status));
  const f=`<div class="tabs">${[['all','ทั้งหมด'],['act','กำลังดำเนินการ'],['end','เสร็จสิ้น/ยกเลิก']].map(x=>`<button class="${this.of===x[0]?'on':''}" onclick="CVC.U.setOf('${x[0]}')">${x[1]}</button>`).join('')}</div>`;
  document.getElementById('ord-body').innerHTML=f+(os.map(o=>{const i=['pending','cooking','ready','done'].indexOf(o.status);const sn=['รอยืนยัน','กำลังปรุง','พร้อมรับอาหาร','เสร็จสิ้น'];
   return `<div class="card" style="margin-bottom:8px"><b>${o.id}</b> • ${CVC.esc((shops.find(s=>s.id===o.shopId)||{}).name)}<br><small>${o.items.map(x=>x.qty+'× '+CVC.esc(x.name)).join(', ')} • ฿${o.total}</small>`+
   (o.status==='cancelled'?`<div class="note red"><b>ยกเลิกออเดอร์</b><br>เหตุผล: ${CVC.esc(o.reason)}</div>`:`<div class="step">${sn.map((s,j)=>`<div class="${j<=i?(j==2&&i==2?'g':'d'):''}">${s}</div>`).join('')}</div>`+(o.status==='ready'?'<div class="note" style="color:#166534;background:#DCFCE7">อาหารพร้อมแล้ว! มารับที่หน้าร้านในโรงอาหาร</div>':''))+'</div>'}).join('')||'<div class="empty">ยังไม่มีออเดอร์</div>')}
};
