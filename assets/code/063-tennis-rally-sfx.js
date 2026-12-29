/* POINT STUDIO — 063 테니스 랠리 ULTRA v4 · BGM·효과음 코드
   레이어드 Web Audio 118 BPM (베이스/패드/리드/킥/아르페지오, 랠리 강도 연동)
   사용: window.GameSFX.{bgmStart,bgmStop,setIntensity,pop,bounce,winner,smash,...} */
(function(){
'use strict';
function clamp(v,a,b){return v<a?a:(v>b?b:v);}
var GameSFX=(function(){
 var ac=null,master=null,bgmTimer=null,step=0,on=true,intensity=0;
 function ensure(){if(!ac){try{ac=new(window.AudioContext||window.webkitAudioContext)();master=ac.createGain();master.gain.value=0.24;master.connect(ac.destination);}catch(e){}}if(ac&&ac.state==='suspended')ac.resume();return ac;}
 function tone(f,d,type,vol,slide,delay){var a=ensure();if(!a||!on)return;var t0=a.currentTime+(delay||0);
  var o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t0);
  if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(30,slide),t0+d);
  g.gain.setValueAtTime(vol||0.15,t0);g.gain.exponentialRampToValueAtTime(0.001,t0+d);
  o.connect(g);g.connect(master);o.start(t0);o.stop(t0+d+0.03);}
 function noise(d,vol,freq,delay){var a=ensure();if(!a||!on)return;var t0=a.currentTime+(delay||0);
  var len=Math.max(1,Math.floor(a.sampleRate*d)),buf=a.createBuffer(1,len,a.sampleRate),dd=buf.getChannelData(0);
  for(var i=0;i<len;i++)dd[i]=(Math.random()*2-1)*(1-i/len);
  var src=a.createBufferSource();src.buffer=buf;
  var fl=a.createBiquadFilter();fl.type='bandpass';fl.frequency.value=freq||1200;fl.Q.value=0.8;
  var g=a.createGain();g.gain.setValueAtTime(vol||0.12,t0);g.gain.exponentialRampToValueAtTime(0.001,t0+d);
  src.connect(fl);fl.connect(g);g.connect(master);src.start(t0);}
 var CHORDS=[[130.81,164.81,196],[98,123.47,146.83],[110,130.81,164.81],[87.31,110,130.81]];
 var MEL=[12,16,19,16,21,19,16,14,12,14,16,19,24,21,19,16];
 function bgmStart(){var a=ensure();if(!a||!on)return;if(bgmTimer)clearInterval(bgmTimer);step=0;
  var spb=60/118/2;
  bgmTimer=setInterval(function(){if(!on)return;var s=step++,bar=Math.floor(s/8)%4,ch=CHORDS[bar];
   if(s%2===0)tone(ch[0]/2,spb*1.7,'triangle',0.13);
   if(s%2===1)noise(0.03,0.035,7000);
   if(intensity>=1&&s%8===0)ch.forEach(function(f){tone(f*2,spb*7,'sine',0.028);});
   if(intensity>=2){var deg=MEL[s%16];tone(261.63*Math.pow(2,deg/12),spb*0.92,'triangle',0.075);}
   if(intensity>=3){if(s%4===0)tone(65,0.16,'sine',0.2,40);if(s%2===0)noise(0.05,0.03,3000);}
   if(intensity>=4&&s%2===0){var d2=MEL[(s+4)%16]+12;tone(261.63*Math.pow(2,d2/12),spb*0.5,'square',0.022);}
  },spb*1000);}
 function bgmStop(){if(bgmTimer){clearInterval(bgmTimer);bgmTimer=null;}}
 return{
  ensure:ensure,
  setIntensity:function(n){intensity=clamp(n,0,4);},
  swing:function(){noise(0.12,0.07,900);},
  pop:function(q){noise(0.06,q==='perfect'?0.22:0.15,1800);tone(q==='perfect'?340:260,0.09,'sine',0.18,120);if(q==='perfect')[880,1174,1568].forEach(function(f,i){tone(f,0.14,'sine',0.09,null,i*0.045);});},
  bounce:function(){tone(150,0.07,'sine',0.1,80);},
  whiff:function(){noise(0.14,0.05,600);},
  winner:function(){noise(0.7,0.13,1400);[523,659,784,1046].forEach(function(f,i){tone(f,0.22,'triangle',0.13,null,i*0.08);});},
  losePoint:function(){tone(220,0.25,'sawtooth',0.08,110);noise(0.4,0.05,900);},
  whistle:function(){tone(2200,0.16,'square',0.045);tone(2200,0.22,'square',0.045,null,0.2);},
  smash:function(){noise(0.25,0.28,700);tone(90,0.3,'sine',0.3,38);},
  ui:function(){tone(660,0.06,'triangle',0.08,880);},
  levelup:function(){[523,659,784,1046,1318].forEach(function(f,i){tone(f,0.2,'triangle',0.12,null,i*0.09);});},
  clear:function(){[523,659,784,1046,784,1046,1318].forEach(function(f,i){tone(f,0.26,'triangle',0.14,null,i*0.13);});noise(1.1,0.12,1500);},
  bgmStart:bgmStart,bgmStop:bgmStop,
  toggle:function(){on=!on;if(!on)bgmStop();else bgmStart();return on;},
  isOn:function(){return on;}
 };
})();
window.GameSFX=GameSFX;


window.POINT_SFX=window.GameSFX;
})();
