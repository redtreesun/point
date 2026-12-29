/* POINT STUDIO — 051 수채색 도주 · BGM·효과음 코드 (v4에서 추출) */
/* 사용: <script src="051-color-escape-sfx.js"></script>
   → window.GameSFX / window.POINT_SFX
   .bgmStart()/.bgmStop()/.setDanger(0~1) 적응형 레이어
   .absorb/.shard/.dash/.alarm/.stun/.bossHit/.levelup/.coin/.hurt/.clear/.gate */
(function(){
'use strict';
var CFG={"bgm":{"bpm":88,"scale":"major","lead":"triangle","bass":"sine","perc":"lofi"}};
function clamp(v,a,b){return v<a?a:(v>b?b:v);}
/* ---------- 사운드 GameSFX (Web Audio 절차 생성 · 적응형 레이어) ---------- */
var GameSFX=(function(){
  var ac=null,master=null,bgmTimer=null,step=0,on=true,danger=0,heartT=0;
  function ensure(){if(!ac){try{ac=new (window.AudioContext||window.webkitAudioContext)();master=ac.createGain();master.gain.value=0.24;
    var comp=ac.createDynamicsCompressor();master.connect(comp);comp.connect(ac.destination);}catch(e){}}
    if(ac&&ac.state==='suspended')ac.resume();return ac;}
  function tone(f,d,type,vol,slide,delay){var a=ensure();if(!a||!on)return;var t0=a.currentTime+(delay||0);
    var o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t0);
    if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(30,slide),t0+d);
    g.gain.setValueAtTime(0.0001,t0);g.gain.exponentialRampToValueAtTime(vol||0.2,t0+0.015);
    g.gain.exponentialRampToValueAtTime(0.001,t0+d);
    o.connect(g);g.connect(master);o.start(t0);o.stop(t0+d+0.05);}
  function noise(d,vol,fc){var a=ensure();if(!a||!on)return;var n=a.createBufferSource();
    var buf=a.createBuffer(1,Math.max(1,a.sampleRate*d|0),a.sampleRate),dd=buf.getChannelData(0);
    for(var i=0;i<dd.length;i++)dd[i]=(Math.random()*2-1)*(1-i/dd.length);
    n.buffer=buf;var g=a.createGain();g.gain.value=vol||0.15;
    if(fc&&a.createBiquadFilter){var f=a.createBiquadFilter();f.type='bandpass';f.frequency.value=fc;f.Q.value=0.8;n.connect(f);f.connect(g);}
    else n.connect(g);
    g.connect(master);n.start();}
  /* 코드 진행: C – Am – F – G (수채화처럼 번지는 패드) */
  var CHORDS=[[261.6,329.6,392.0],[220.0,261.6,329.6],[174.6,220.0,261.6],[196.0,246.9,293.7]];
  var MEL=[0,2,4,7,9,7,4,2,0,2,4,7,11,9,7,4];
  function bgmStart(){var a=ensure();if(!a||!on)return;if(bgmTimer)clearInterval(bgmTimer);step=0;
    var spb=60/(CFG.bgm.bpm||88)/2;
    bgmTimer=setInterval(function(){if(!on)return;var s=step++,bar=(s/8|0)%4,ch=CHORDS[bar];
      /* 패드: 마디 첫 박에 코드 3음 */
      if(s%8===0){for(var i=0;i<3;i++)tone(ch[i],spb*8,'sine',0.045,null,i*0.02);
        tone(ch[0]/2,spb*7,'triangle',0.075);}
      if(s%8===4)tone(ch[0]/2*1.5,spb*3,'triangle',0.05);
      /* 플럭 멜로디 (펜타토닉) */
      var deg=MEL[s%16],f=523.25*Math.pow(2,deg/12)/2;
      if(s%2===0||danger>0.35)tone(f,spb*1.4,'triangle',0.075);
      if(s%4===2)tone(f*2,spb*0.9,'sine',0.028);
      /* 로파이 퍼커션 */
      if(s%4===0)noise(0.05,0.05,180);
      if(s%4===2)noise(0.03,0.035,3200);
      /* 위험 레이어: 탐지될수록 심장·저음 긴장 */
      if(danger>0.08){
        if(s%2===0)tone(55+danger*22,spb*0.9,'sawtooth',0.028+danger*0.05);
        if(s%4===0){tone(64,0.14,'sine',0.10+danger*0.14,42);tone(58,0.12,'sine',0.08+danger*0.1,40,0.16);}
        if(danger>0.6&&s%2===1)noise(0.025,0.05,5200);
      }
    },spb*1000);}
  function bgmStop(){if(bgmTimer){clearInterval(bgmTimer);bgmTimer=null;}danger=0;}
  return{
    absorb:function(){noise(0.28,0.10,900);tone(320,0.3,'sine',0.10,760);tone(640,0.22,'triangle',0.06,980,0.06);},
    shard:function(n){var base=880*Math.pow(2,(n||0)/12);tone(base,0.16,'sine',0.13);tone(base*1.5,0.2,'sine',0.09,null,0.06);tone(base*2,0.26,'triangle',0.06,null,0.12);},
    dash:function(){noise(0.18,0.13,1600);tone(500,0.16,'triangle',0.05,1200);},
    alarm:function(){for(var i=0;i<3;i++){tone(988,0.13,'square',0.07,null,i*0.16);tone(740,0.13,'square',0.07,null,i*0.16+0.08);}},
    stun:function(){tone(1200,0.2,'square',0.06,300);noise(0.12,0.08,2400);},
    bossHit:function(){noise(0.25,0.2,500);tone(180,0.35,'sawtooth',0.16,60);tone(1046,0.3,'triangle',0.1,1568,0.05);},
    levelup:function(){[523,659,784,1046,1318].forEach(function(f,i){tone(f,0.24,'triangle',0.12,null,i*0.09);});},
    hit:function(){tone(520,0.08,'square',0.13,240);},
    shoot:function(){tone(880,0.05,'triangle',0.07,600);},
    coin:function(){tone(1180,0.07,'sine',0.11,1560);},
    hurt:function(){tone(160,0.18,'sawtooth',0.15,75);noise(0.12,0.1,700);},
    clear:function(){[523,659,784,1046,1318,1568].forEach(function(f,i){tone(f,0.32,'triangle',0.13,null,i*0.11);});},
    gate:function(){tone(392,0.5,'sine',0.11);tone(587,0.5,'sine',0.1,null,0.12);tone(784,0.7,'sine',0.11,null,0.24);},
    setDanger:function(v){danger=clamp(v,0,1);},
    bgmStart:bgmStart,bgmStop:bgmStop,
    toggle:function(){on=!on;if(!on)bgmStop();else bgmStart();return on;},
    isOn:function(){return on;}
  };
})();
window.GameSFX=GameSFX;
window.POINT_SFX=window.GameSFX;
})();
