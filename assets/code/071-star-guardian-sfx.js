/* POINT STUDIO — 071 별의 수호자 ULTRA v4 · BGM·효과음 코드 (v4 게임에서 추출)
   사용: <script src="071-star-guardian-sfx.js"></script>
   → window.GameSFX.{bgmStart,bgmStop,setIntensity,summon,merge,place,skill,warn,boom,...}
   BGM: 112BPM Am-F-C-G 코드 패드 + 펜타토닉 아르페지오, 강도 0(메뉴)/1(전투)/2(보스) 레이어 */
(function(){
'use strict';
var save={bgm:1};
function persist(){}
function rnd(a,b){ return a+Math.random()*(b-a); }
var GameSFX=(function(){
  var ac=null, master=null, bgmTimer=null, step=0, on=(save.bgm!==0), intensity=0;
  function ensure(){ if(!ac){ try{ ac=new (window.AudioContext||window.webkitAudioContext)(); master=ac.createGain(); master.gain.value=0.22;
    var comp=ac.createDynamicsCompressor(); master.connect(comp); comp.connect(ac.destination);}catch(e){} }
    if(ac&&ac.state==='suspended') ac.resume(); return ac; }
  function tone(f,d,type,vol,slide,delay){
    var a=ensure(); if(!a||!on) return;
    var t0=a.currentTime+(delay||0);
    var o=a.createOscillator(), g=a.createGain();
    o.type=type||'sine'; o.frequency.setValueAtTime(f,t0);
    if(slide) o.frequency.exponentialRampToValueAtTime(Math.max(30,slide), t0+d);
    g.gain.setValueAtTime(vol||0.2,t0); g.gain.exponentialRampToValueAtTime(0.001,t0+d);
    o.connect(g); g.connect(master); o.start(t0); o.stop(t0+d+0.03);
  }
  function noise(d,vol,fc,delay){ var a=ensure(); if(!a||!on) return; var t0=a.currentTime+(delay||0);
    var n=a.createBufferSource(); var buf=a.createBuffer(1,Math.max(1,a.sampleRate*d),a.sampleRate); var dd=buf.getChannelData(0);
    for(var i=0;i<dd.length;i++) dd[i]=(Math.random()*2-1)*(1-i/dd.length);
    n.buffer=buf; var g=a.createGain(); g.gain.value=vol||0.15;
    if(fc){ var f=a.createBiquadFilter(); f.type='lowpass'; f.frequency.value=fc; n.connect(f); f.connect(g); } else n.connect(g);
    g.connect(master); n.start(t0); }
  /* Am – F – C – G, 펜타토닉 아르페지오 + 코드 패드 + 베이스 + 킥/햇 */
  var CHORDS=[[220,261.6,329.6],[174.6,220,261.6],[261.6,329.6,392],[196,246.9,293.7]];
  var ARP=[0,1,2,1, 0,2,1,2];
  function bgmStart(){
    var a=ensure(); if(!a||!on) return;
    if(bgmTimer) clearInterval(bgmTimer);
    var spb=60/112/2; step=0;
    bgmTimer=setInterval(function(){
      if(!on) return;
      var s=step++, bar=(s>>3)%4, ch=CHORDS[bar], pos=s%8;
      if(pos===0){ ch.forEach(function(f){ tone(f,spb*8,'triangle',0.028); tone(f*2,spb*8,'sine',0.012); }); }
      var lead=ch[ARP[pos]]*2;
      tone(lead,spb*0.95,'sine',intensity>=2?0.10:0.075);
      if(intensity>=1 && pos%2===0) tone(ch[0]/2,spb*0.9,'triangle',0.10);
      if(intensity>=1){ if(pos%4===0) tone(58,0.16,'sine',0.20,38); if(pos%2===1) noise(0.025,0.035,7000); }
      if(intensity>=2){ if(pos%4===2) noise(0.07,0.07,1800); tone(lead*1.5,spb*0.5,'square',0.018); }
    }, spb*1000);
  }
  function bgmStop(){ if(bgmTimer){ clearInterval(bgmTimer); bgmTimer=null; } }
  return {
    hit:function(){ tone(520,0.08,'square',0.10,240); },
    shoot:function(){ tone(rnd(820,980),0.06,'triangle',0.045,560); },
    coin:function(){ tone(1180,0.07,'sine',0.10,1560); },
    hurt:function(){ tone(160,0.18,'sawtooth',0.13,70); noise(0.12,0.08,900); },
    place:function(){ tone(392,0.12,'triangle',0.13,587); tone(784,0.16,'sine',0.08,null,0.05); },
    merge:function(r){ var base=[523,659,784,1046,1318]; for(var i=0;i<3+(r||1);i++) tone(base[i],0.22,'sine',0.13,null,i*0.06); noise(0.25,0.05,6000); },
    skill:function(){ tone(660,0.2,'sawtooth',0.05,1320); tone(990,0.24,'sine',0.10,null,0.06); },
    summon:function(rr){ var seq=rr==='SSR'?[523,659,784,1046,1318,1568]:rr==='SR'?[523,659,784,1046]:[523,659,784];
      seq.forEach(function(f,i){ tone(f,0.3,'sine',0.13,null,i*0.09); }); if(rr==='SSR') noise(0.5,0.06,8000,0.2); },
    warn:function(){ tone(196,0.28,'sawtooth',0.12); tone(196,0.28,'sawtooth',0.12,null,0.34); },
    boom:function(){ noise(0.35,0.18,500); tone(70,0.35,'sine',0.22,34); },
    draft:function(){ [659,880].forEach(function(f,i){ tone(f,0.16,'triangle',0.11,null,i*0.08); }); },
    clear:function(){ [523,659,784,1046,1318].forEach(function(f,i){ tone(f,0.24,'sine',0.13,null,i*0.1); }); },
    lose:function(){ [392,330,262,196].forEach(function(f,i){ tone(f,0.3,'triangle',0.12,null,i*0.16); }); },
    bgmStart:bgmStart, bgmStop:bgmStop,
    setIntensity:function(n){ intensity=n; },
    toggle:function(){ on=!on; save.bgm=on?1:0; persist(); if(!on) bgmStop(); else bgmStart(); return on; },
    isOn:function(){ return on; }, ensure:ensure
  };
})();
window.GameSFX=GameSFX;


window.POINT_SFX=window.GameSFX;
})();
