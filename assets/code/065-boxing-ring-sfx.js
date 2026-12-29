/* 065 복싱 링 v5 에셋 — 게임 파일에서 추출. 단독 로드 시 window.GameSFX/GameSprites 등록. */
(function(){
'use strict';
var CFG={pal:['#2a1d1a','#e63946','#f1c40f','#5a463c','#b5651d'],bgm:{bpm:146,scale:'min',mel:[0,2,3,5,4,2,1,0]}};
var PAL=CFG.pal.slice();var assetOverrides={};
function rnd(a,b){return a+Math.random()*(b-a);}function pick(a){return a[(Math.random()*a.length)|0];}
function clamp(v,a,b){return v<a?a:(v>b?b:v);}function lerp(a,b,t){return a+(b-a)*t;}
function ease(t){return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;}function easeOut(t){return 1-Math.pow(1-t,3);}
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
function ell(c,x,y,rx,ry){c.beginPath();c.ellipse(x,y,rx,ry,0,0,6.283);}
var W=390,H=800;
/* ---------- 사운드 (GameSFX) ---------- */
var GameSFX=(function(){
  var ac=null,master=null,bgmTimer=null,step=0,on=save.bgm!==0,crowdGain=null;
  function ensure(){if(!ac){try{ac=new (window.AudioContext||window.webkitAudioContext)();master=ac.createGain();master.gain.value=0.24;master.connect(ac.destination);}catch(e){}}if(ac&&ac.state==='suspended')ac.resume();return ac;}
  function tone(f,d,type,vol,slide,delay){var a=ensure();if(!a||!on)return;var t0=a.currentTime+(delay||0);var o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t0);if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(28,slide),t0+d);g.gain.setValueAtTime(vol||0.2,t0);g.gain.exponentialRampToValueAtTime(0.001,t0+d);o.connect(g);g.connect(master);o.start(t0);o.stop(t0+d+0.03);}
  function noise(d,vol,freq,q,delay){var a=ensure();if(!a||!on)return;var t0=a.currentTime+(delay||0);var n=a.createBufferSource();var buf=a.createBuffer(1,Math.max(1,a.sampleRate*d|0),a.sampleRate);var dd=buf.getChannelData(0);for(var i=0;i<dd.length;i++)dd[i]=(Math.random()*2-1)*(1-i/dd.length);n.buffer=buf;var f=a.createBiquadFilter();f.type='bandpass';f.frequency.value=freq||900;f.Q.value=q||0.8;var g=a.createGain();g.gain.setValueAtTime(vol||0.15,t0);g.gain.exponentialRampToValueAtTime(0.001,t0+d);n.connect(f);f.connect(g);g.connect(master);n.start(t0);}
  function thud(power){tone(120+power*30,0.16,'sine',0.32+power*0.2,42);noise(0.09,0.22+power*0.15,420,0.7);}
  var SCALES={min:[0,2,3,5,7,8,10]};
  function bgmStart(){var a=ensure();if(!a||!on)return;if(bgmTimer)clearInterval(bgmTimer);var b=CFG.bgm,scale=SCALES.min,spb=60/b.bpm/2;step=0;
    bgmTimer=setInterval(function(){if(!on)return;var s=step++;var mel=b.mel;var deg=scale[Math.abs(mel[s%mel.length])%scale.length];
      var f=196*Math.pow(2,deg/12);
      if(s%2===0)tone(f/2,spb*0.9,'sawtooth',0.055);
      if(s%4===0)tone(f/4,spb*1.8,'sine',0.09);
      if(s%8===4)noise(0.05,0.07,1800,1);
      if(s%2===1)noise(0.025,0.028,7000,1);
      if(s%16>=12&&s%2===0)tone(f*2,spb*0.7,'square',0.035);
    },spb*1000);}
  function bgmStop(){if(bgmTimer){clearInterval(bgmTimer);bgmTimer=null;}}
  return{
    ensure:ensure,
    whoosh:function(p){noise(0.14,0.10+(p||0)*0.06,1400,1.4);},
    slip:function(){noise(0.18,0.09,900,2);},
    punch:function(p){thud(p||0.4);},
    heavy:function(){thud(1);tone(70,0.3,'sine',0.4,34);},
    block:function(){noise(0.07,0.16,650,0.9);tone(180,0.08,'triangle',0.14,90);},
    parry:function(){tone(1560,0.16,'triangle',0.18,2100);noise(0.05,0.1,3200,2);},
    hurt:function(){tone(150,0.18,'sawtooth',0.15,70);},
    bell:function(){for(var i=0;i<3;i++){tone(1244,0.5,'triangle',0.16,null,i*0.28);tone(1866,0.4,'sine',0.07,null,i*0.28);}},
    cheer:function(big){var a=ensure();if(!a||!on)return;var d=big?1.6:0.8;noise(d,big?0.30:0.16,1100,0.45);noise(d*0.8,big?0.2:0.1,2400,0.5,0.08);if(big)for(var i=0;i<5;i++)tone(rnd(900,1500),0.22,'sine',0.05,rnd(1400,2000),rnd(0,0.4));},
    gasp:function(){noise(0.35,0.14,1600,1.2);},
    count:function(){tone(880,0.12,'square',0.1);},
    coin:function(){tone(1180,0.07,'sine',0.12,1560);},
    clear:function(){[523,659,784,1046].forEach(function(f,i){tone(f,0.2,'sine',0.14,null,i*0.09);});},
    bgmStart:bgmStart,bgmStop:bgmStop,
    toggle:function(){on=!on;save.bgm=on?1:0;persist();if(!on)bgmStop();else bgmStart();return on;},
    isOn:function(){return on;}
  };
})();
window.GameSFX=GameSFX;
})();
