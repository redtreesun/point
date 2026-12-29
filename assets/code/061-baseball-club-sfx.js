/* POINT STUDIO — 061 야구단 타격 노트 v4 · BGM·효과음 코드 (v4에서 추출) */
/* 사용: <script src="...sfx.js"></script> → window.GameSFX / window.POINT_SFX
   구장 오르간 × 응원 박수 레이어드 BGM 116BPM, setIntensity(1~3)로 레이어 조절 */
(function(){
'use strict';
var CFG={bgm:{bpm:116,scale:'major',lead:'square',bass:'triangle',perc:'clap'}};
var save={sound:true};
function persist(){}
function clamp(v,a,b){return v<a?a:(v>b?b:v);}
function rnd(a,b){return a+Math.random()*(b-a);}
function pick(a){return a[Math.floor(Math.random()*a.length)];}
/* ===== 오디오: 구장 오르간 × 응원 박수 레이어드 BGM 116BPM + 타격 SFX ===== */
var GameSFX=(function(){
 var ac=null,master=null,timer=null,step=0,on=save.sound!==false,intensity=1;
 function ensure(){if(!ac){try{ac=new(window.AudioContext||window.webkitAudioContext)();master=ac.createGain();master.gain.value=.24;master.connect(ac.destination);}catch(e){}}
  if(ac&&ac.state==='suspended')ac.resume();return ac;}
 function tone(f,d,type,vol,slide,when){var a=ensure();if(!a||!on)return;var t0=a.currentTime+(when||0);
  var o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t0);
  if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(30,slide),t0+d);
  g.gain.setValueAtTime(vol||.15,t0);g.gain.exponentialRampToValueAtTime(.001,t0+d);
  o.connect(g);g.connect(master);o.start(t0);o.stop(t0+d+.03);}
 function noise(d,vol,fc,when){var a=ensure();if(!a||!on)return;var t0=a.currentTime+(when||0);
  var n=a.createBufferSource(),buf=a.createBuffer(1,Math.max(1,a.sampleRate*d),a.sampleRate),dd=buf.getChannelData(0);
  for(var i=0;i<dd.length;i++)dd[i]=(Math.random()*2-1)*(1-i/dd.length);
  n.buffer=buf;var g=a.createGain();g.gain.value=vol||.12;var f=a.createBiquadFilter();f.type='bandpass';f.frequency.value=fc||1200;
  n.connect(f);f.connect(g);g.connect(master);n.start(t0);}
 var MEL=[0,-1,4,-1,7,-1,4,2,0,-1,4,-1,9,7,4,2,5,-1,5,-1,9,-1,7,5,4,2,0,2,4,-1,-1,-1];
 var BASS=[0,0,7,7,5,5,7,7,0,0,7,7,9,9,7,7];
 function bgmStart(){var a=ensure();if(!a||!on)return;if(timer)clearInterval(timer);step=0;
  var spb=60/CFG.bgm.bpm/2;
  timer=setInterval(function(){if(!on)return;var s=step++;
   var m=MEL[s%MEL.length];
   if(m>=0)tone(523*Math.pow(2,m/12),spb*.92,'square',.055);
   if(s%2===0)tone(131*Math.pow(2,BASS[(s/2)%BASS.length]/12),spb*.95,'triangle',.11);
   if(s%4===2)noise(.07,.10,1800); /* 응원 박수 */
   if(s%2===1)noise(.025,.035,6000);
   if(intensity>=2&&s%8===0)[0,4,7].forEach(function(d){tone(262*Math.pow(2,d/12),spb*3.4,'square',.04);}); /* 오르간 코드 */
   if(intensity>=3&&m>=0)tone(1046*Math.pow(2,m/12),spb*.5,'sine',.045,0,spb/2); /* 보스 아르페지오 */
  },spb*1000);}
 function bgmStop(){if(timer){clearInterval(timer);timer=null;}}
 return{
  unlock:ensure,
  setIntensity:function(v){intensity=v;},
  bat:function(p){noise(.09,.30,2600);tone(p?190:150,.16,'triangle',.28,55);if(p){tone(880,.3,'sine',.12,1760);noise(.35,.10,900,.03);}},
  glove:function(){noise(.06,.16,700);tone(120,.09,'sine',.14,60);},
  swing:function(){noise(.13,.10,3200);},
  foul:function(){noise(.05,.2,3400);tone(1400,.12,'sine',.08,900);},
  cheer:function(big){noise(big?1.4:.7,big?.20:.11,1000);[523,659,784].forEach(function(f,i){tone(f,.35,'square',.07,0,i*.11);});},
  organ:function(){[392,392,392,523].forEach(function(f,i){tone(f,i===3?.55:.16,'square',.11,0,i*.17);});},
  card:function(){noise(.08,.10,2400);tone(700,.09,'triangle',.08,1100);},
  pack:function(){noise(.25,.16,1600);[440,554,659].forEach(function(f,i){tone(f,.16,'triangle',.09,0,i*.07);});},
  ssr:function(){[523,659,784,1046,1318].forEach(function(f,i){tone(f,.4,'square',.10,0,i*.1);});noise(.8,.12,5000);},
  coin:function(){tone(1180,.08,'sine',.10,1560);},
  hurt:function(){tone(170,.18,'sawtooth',.12,80);},
  select:function(){tone(660,.06,'triangle',.08,880);},
  clear:function(){[523,659,784,1046,784,1046].forEach(function(f,i){tone(f,.3,'square',.10,0,i*.13);});},
  bgmStart:bgmStart,bgmStop:bgmStop,
  toggle:function(){on=!on;save.sound=on;persist();if(!on)bgmStop();else bgmStart();return on;},
  isOn:function(){return on;}
 };
})();

window.GameSFX=GameSFX;window.POINT_SFX=GameSFX;
})();
