/* เสียงแจ้งเตือนด้วย Web Audio API */
CVC.Audio={ctx:null,
 beep(seq){const s=CVC.S.get('settings',{});if(!s.sound)return;try{this.ctx=this.ctx||new(window.AudioContext||window.webkitAudioContext)();let t=this.ctx.currentTime;seq.forEach(f=>{const o=this.ctx.createOscillator(),g=this.ctx.createGain();o.frequency.value=f;o.connect(g);g.connect(this.ctx.destination);g.gain.setValueAtTime(.15,t);g.gain.exponentialRampToValueAtTime(.001,t+.25);o.start(t);o.stop(t+.25);t+=.28})}catch(e){}},
 newOrder(){this.beep([660,880])},ready(){this.beep([523,659,784])}};
