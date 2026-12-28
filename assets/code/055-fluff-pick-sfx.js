/* POINT STUDIO — 055 복슬복슬 털 도깨비 · BGM·효과음 코드 (v3에서 추출) */
(function(){
  var CFG = {"bgm": {"bpm": 112, "scale": "pent", "lead": "sawtooth", "bass": "triangle", "perc": "janggu", "mel": [0, 4, 2, 5, 3, 2, 4, 1]}};
var GameSFX=(function(){
  var ac=null, master=null, bgmTimer=null, step=0, on=true;
  function ensure(){ if(!ac){ try{ ac=new (window.AudioContext||window.webkitAudioContext)(); master=ac.createGain(); master.gain.value=0.22; master.connect(ac.destination);}catch(e){} } if(ac&&ac.state==='suspended'){ ac.resume(); } return ac; }
  function tone(f,d,type,vol,slide){
    var a=ensure(); if(!a||!on) return;
    var o=a.createOscillator(), g=a.createGain();
    o.type=type||'sine'; o.frequency.value=f;
    if(slide) o.frequency.exponentialRampToValueAtTime(Math.max(30,slide), a.currentTime+d);
    g.gain.value=vol||0.2; g.gain.exponentialRampToValueAtTime(0.001, a.currentTime+d);
    o.connect(g); g.connect(master); o.start(); o.stop(a.currentTime+d+0.02);
  }
  function noise(d,vol){ var a=ensure(); if(!a||!on) return; var n=a.createBufferSource(); var buf=a.createBuffer(1, a.sampleRate*d, a.sampleRate); var dd=buf.getChannelData(0); for(var i=0;i<dd.length;i++) dd[i]=(Math.random()*2-1)*(1-i/dd.length); n.buffer=buf; var g=a.createGain(); g.gain.value=vol||0.15; n.connect(g); g.connect(master); n.start(); }
  var SCALES={min:[0,2,3,5,7,8,10], pent:[0,2,4,7,9], major:[0,2,4,5,7,9,11], dor:[0,2,3,5,7,9,10], hira:[0,2,4,7,9], gyemy:[0,3,5,7,10]};
  function bgmStart(){
    var a=ensure(); if(!a||!on) return;
    if(bgmTimer) clearInterval(bgmTimer);
    var b=CFG.bgm, scale=SCALES[b.scale]||SCALES.pent, spb=60/b.bpm/2;
    step=0;
    bgmTimer=setInterval(function(){
      if(!on) return;
      var s=step++;
      var mel=b.mel||[0,3,5,7,5,3,2,0];
      var deg=scale[Math.abs(mel[s%mel.length])%scale.length]+12*((s%8===0)?1:0);
      var f=220*Math.pow(2,deg/12);
      tone(f, spb*0.95, b.lead||'sine', 0.11);
      if(s%2===0) tone(f/2, spb*0.8, b.bass||'triangle', 0.09);
      if(s%4===0) tone(f/4, spb*1.6, 'sine', 0.07);
      if(b.perc==='janggu' && s%4===2) noise(0.06,0.10);
      if(b.perc==='lofi' && s%4===0) noise(0.04,0.05);
      if(b.perc==='hat' && s%2===1) noise(0.02,0.04);
    }, spb*1000);
  }
  function bgmStop(){ if(bgmTimer){ clearInterval(bgmTimer); bgmTimer=null; } }
  return {
    hit:function(){ tone(520,0.08,'square',0.15,240); },
    shoot:function(){ tone(880,0.05,'triangle',0.08,600); },
    coin:function(){ tone(1180,0.07,'sine',0.12,1560); },
    hurt:function(){ tone(160,0.16,'sawtooth',0.14,80); },
    clear:function(){ [523,659,784,1046].forEach(function(f,i){ setTimeout(function(){ tone(f,0.18,'sine',0.14); }, i*90); }); },
    bgmStart:bgmStart, bgmStop:bgmStop,
    toggle:function(){ on=!on; if(!on) bgmStop(); else bgmStart(); return on; },
    isOn:function(){ return on; }
  };
})();
window.GameSFX=GameSFX;
  window.POINT_SFX = window.GameSFX;
})();
