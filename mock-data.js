/* ข้อมูลเริ่มต้น (Seed Data) */
CVC.seed=function(){
 const sh=(id,name,lot,cat,wait,pin,phone,r)=>({id,name,lot,category:cat,wait,pin,phone,owner:'แม่ครัว'+name.split(' ')[0],rating:r,isOpen:true,approval:'approved'});
 const shops=[sh(1,'ป้าต้อย อาหารตามสั่ง',1,'อาหารตามสั่ง','10-15 นาที','1111','0811111111',4.8),sh(2,'ก๋วยเตี๋ยวเรือปักษ์ใต้',2,'ก๋วยเตี๋ยว','5-10 นาที','2222','0822222222',4.7),sh(3,'ครัวปักษ์ใต้ ข้าวราดแกง',3,'ข้าวราดแกง','5 นาที (ตักพร้อมเสิร์ฟ)','3333','0833333333',4.6),sh(4,'คาเฟ่อาชีวะ & ของทานเล่น',4,'เครื่องดื่มและของทานเล่น','5-10 นาที','4444','0844444444',4.5)];
 const L={1:[['ข้าวกะเพราหมูสับ',40],['ข้าวผัดกุ้งสด',50],['ข้าวไข่เจียวหมูสับ',35],['คะน้าหมูกรอบราดข้าว',50],['ข้าวหมูกระเทียมพริกไทย',45]],2:[['ก๋วยเตี๋ยวเรือหมูน้ำตก',40],['บะหมี่ต้มยำน้ำข้น',45],['เกาเหลาหมูตุ๋น + ข้าวเปล่า',50],['ก๋วยเตี๋ยวเย็นตาโฟ',45]],3:[['ข้าวราดแกงเขียวหวานไก่ + ไข่พะโล้',40],['ข้าวราดคั่วกลิ้งหมูสับ + ผัดผักรวม',40],['ข้าวราดพะแนงหมู + กุนเชียงทอด',45],['ข้าวราดผัดเผ็ดปลาดุกกรอบ',40]],4:[['ชาไทยเย็น',25],['โกโก้เย็นเข้มข้น',25],['น้ำแดงมะนาวโซดา',25],['ลูกชิ้นปิ้งรวมชุดใหญ่',30],['เฟรนช์ฟรายส์ชีส',35]]};
 const menus=[];let id=1;for(const s in L)L[s].forEach(m=>menus.push({id:id++,shopId:+s,name:m[0],price:m[1],desc:'เมนูยอดนิยมของร้าน',isAvailable:!(+s==4&&m[0]=='เฟรนช์ฟรายส์ชีส')}));
 const it=(menuId,name,unit,qty)=>({menuId,name,size:'ธรรมดา',toppings:[],note:'',qty,unit});
 const o=(id,shopId,st,items,pay,cust)=>({id,shopId,customer:cust||'สมชาย ใจดี',userId:'67219100199',level:CVC.LEVELS[0],time:CVC.TIMES[1],pay,items,total:items.reduce((a,b)=>a+b.unit*b.qty,0),status:st,reason:st=='cancelled'?CVC.REASONS[0]:'',createdAt:Date.now()-3e5});
 const orders=[o('CVC-1001',1,'pending',[it(1,'ข้าวกะเพราหมูสับ',40,2)],'cash'),o('CVC-1002',2,'cooking',[it(6,'ก๋วยเตี๋ยวเรือหมูน้ำตก',40,1)],'qr'),o('CVC-1003',3,'ready',[it(10,'ข้าวราดแกงเขียวหวานไก่ + ไข่พะโล้',40,1)],'cash'),o('CVC-1004',4,'done',[it(14,'ชาไทยเย็น',25,2)],'qr'),o('CVC-1005',1,'cancelled',[it(2,'ข้าวผัดกุ้งสด',50,1)],'cash')];
 return{users:[{id:'67219100199',name:'สมชาย ใจดี',level:CVC.LEVELS[0],phone:'0812345678',password:'123456',role:'student'},{id:'T001',name:'ครูสมศรี รักเรียน',level:CVC.LEVELS[3],phone:'0899999999',password:'123456',role:'staff'}],
 shops,menus,orders,cart:[],cur:null,settings:{sound:true,cooldownUntil:0},
 pending:[{id:'p1',name:'ร้านน้ำปั่นสดชื่น',lot:5,category:'เครื่องดื่มและของทานเล่น',owner:'คุณมาลี สุขใจ',phone:'0855555555',pin:'5555',approval:'pending',createdAt:Date.now()-6e5}]};
};
