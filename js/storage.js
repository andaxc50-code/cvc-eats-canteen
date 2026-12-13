/* จัดการ localStorage */
CVC.S={
 get(k,d){try{const v=localStorage.getItem(CVC.K[k]);return v===null?d:JSON.parse(v)}catch(e){return d}},
 set(k,v){try{localStorage.setItem(CVC.K[k],JSON.stringify(v))}catch(e){}window.dispatchEvent(new Event('cvc-change'))},
 init(){if(!this.get('shops',null))this.reset(true)},
 reset(quiet){const s=CVC.seed();for(const k in s){try{localStorage.setItem(CVC.K[k],JSON.stringify(s[k]))}catch(e){}}if(!quiet)window.dispatchEvent(new Event('cvc-change'))},
 nextOrderId(){const n=this.get('orders',[]).map(o=>+String(o.id).replace('CVC-',''))||[];return 'CVC-'+(Math.max(1000,...n)+1)},
 setOrder(id,patch){this.set('orders',this.get('orders',[]).map(o=>o.id===id?Object.assign({},o,patch):o))}
};
window.addEventListener('storage',()=>window.dispatchEvent(new Event('cvc-change')));
