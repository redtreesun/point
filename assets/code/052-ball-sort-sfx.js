/* POINT STUDIO — 052 구슬 소용돌이 · BGM·효과음 코드 (v4.0 ULTRA에서 추출) */
/* 132BPM pent · 장구 궁/채 + 가야금풍 플럭 · 강도/보스 모드 레이어 */
(function(){
/* ---------- 사운드 (GameSFX) : 장구·가야금풍 절차 생성 ---------- */
var GameSFX=(function(){
 var ac=null,master=null,bgmTimer=null,step=0,on=true,intensity=0,bossMode=false;
 function ensure(){if(!ac){try{ac=new (window.AudioContext||window.webkitAudioContext)();
   master=ac.createGain();master.gain.value=0.24;
   var comp=ac.createDynamicsCompressor();master.connect(comp);comp.connect(ac.destination);}catch(e){}}
  if(ac&&ac.state==='suspended')ac.resume();return ac;}
 function tone(f,d,type,vol,slide,delay){var a=ensure();if(!a||!on)return;var t0=a.currentTime+(delay||0);
  var o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t0);
  if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(30,slide),t0+d);
  g.gain.setValueAtTime(vol||0.15,t0);g.gain.exponentialRampToValueAtTime(0.001,t0+d);
  o.connect(g);g.connect(master);o.start(t0);o.stop(t0+d+0.03);}
 function pluck(f,vol,delay){var a=ensure();if(!a||!on)return;var t0=a.currentTime+(delay||0);
  var o=a.createOscillator(),o2=a.createOscillator(),g=a.createGain(),fl=a.createBiquadFilter();
  o.type='triangle';o.frequency.setValueAtTime(f*1.02,t0);o.frequency.exponentialRampToValueAtTime(f,t0+0.08);
  o2.type='sine';o2.frequency.value=f*2;fl.type='lowpass';fl.frequency.value=2600;
  g.gain.setValueAtTime(vol||0.14,t0);g.gain.exponentialRampToValueAtTime(0.001,t0+0.42);
  o.connect(fl);o2.connect(fl);fl.connect(g);g.connect(master);o.start(t0);o2.start(t0);o.stop(t0+0.45);o2.stop(t0+0.45);}
 function noise(d,vol,fc,delay){var a=ensure();if(!a||!on)return;var t0=a.currentTime+(delay||0);
  var n=a.createBufferSource(),buf=a.createBuffer(1,Math.max(1,a.sampleRate*d|0),a.sampleRate),dd=buf.getChannelData(0);
  for(var i=0;i<dd.length;i++)dd[i]=(Math.random()*2-1)*(1-i/dd.length);
  n.buffer=buf;var g=a.createGain();g.gain.value=vol||0.12;
  var fl=a.createBiquadFilter();fl.type='bandpass';fl.frequency.value=fc||1200;
  n.connect(fl);fl.connect(g);g.connect(master);n.start(t0);}
 var PENT=[0,2,4,7,9],MINOR=[0,2,3,5,7,8,10];
 var MEL=[0,2,4,3,5,4,2,0, 0,2,4,7,5,4,3,2, 4,4,3,2,1,2,0,-1, 0,2,4,3,2,1,0,0];
 function bgmStart(){var a=ensure();if(!a)return;if(bgmTimer)clearInterval(bgmTimer);
  var spb=60/132/2;step=0;
  bgmTimer=setInterval(function(){if(!on)return;var s=step++;
   var scale=bossMode?MINOR:PENT,root=bossMode?196:220;
   var deg=scale[((MEL[s%MEL.length]%scale.length)+scale.length)%scale.length]+12*(MEL[s%MEL.length]>=5?1:0);
   var f=root*Math.pow(2,deg/12);
   if(s%2===0)pluck(f,0.10+intensity*0.03);
   if(intensity>=1&&s%2===1)pluck(f*2,0.035);
   if(s%8===0)tone(root/2,spb*3.4,'sine',0.16);
   if(s%8===4)tone(root/2*Math.pow(2,7/12),spb*2.6,'sine',0.11);
   if(s%16===0){tone(root,spb*7,'triangle',0.028);tone(root*Math.pow(2,7/12),spb*7,'triangle',0.02);}
   /* 장구: 궁(저음)·채(고음) */
   if(s%8===0){tone(92,0.16,'sine',0.30,58);noise(0.05,0.05,500);}
   if(s%8===3||s%8===6)noise(0.045,0.09,2400);
   if(s%8===4)tone(120,0.12,'sine',0.20,74);
   if(intensity>=2&&s%2===1)noise(0.025,0.035,5200);
   if(bossMode&&s%16===8)tone(65,0.5,'sawtooth',0.10,49);
  },spb*1000);}
 function bgmStop(){if(bgmTimer){clearInterval(bgmTimer);bgmTimer=null;}}
 return{
  unlock:function(){ensure();},
  sort:function(combo){var scale=PENT,d=scale[combo%scale.length]+12*Math.min(2,(combo/5)|0);
   pluck(523*Math.pow(2,d/12),0.16);noise(0.03,0.04,3400);},
  wrong:function(){tone(196,0.16,'square',0.10,147);tone(185,0.16,'square',0.08,139,0.02);},
  shatter:function(){noise(0.14,0.16,3800);tone(880,0.12,'triangle',0.08,220);},
  shoot:function(e){var f=[660,880,1180,740][e||0];tone(f,0.09,'triangle',0.07,f*0.55);},
  hit:function(){noise(0.05,0.07,900);tone(300,0.06,'square',0.06,180);},
  boom:function(){noise(0.35,0.24,300);tone(110,0.35,'sine',0.28,42);},
  freeze:function(){[1568,1318,1046].forEach(function(f,i){tone(f,0.22,'sine',0.08,f*0.8,i*0.06);});noise(0.2,0.05,6000);},
  zap:function(){noise(0.16,0.14,4200);tone(1400,0.14,'sawtooth',0.06,240);},
  coin:function(){tone(1318,0.07,'sine',0.09);tone(1760,0.12,'sine',0.09,null,0.06);},
  hurt:function(){tone(150,0.22,'sawtooth',0.16,70);noise(0.12,0.12,400);},
  jam:function(){tone(220,0.3,'square',0.10,110);noise(0.25,0.10,700);},
  skill:function(){[523,659,784,1046].forEach(function(f,i){pluck(f,0.15,i*0.07);});noise(0.3,0.08,2000,0.05);},
  roar:function(){tone(98,0.8,'sawtooth',0.20,55);tone(147,0.8,'square',0.10,73);noise(0.7,0.14,500);},
  clear:function(){[523,659,784,1046,1318].forEach(function(f,i){pluck(f,0.16,i*0.1);});},
  lose:function(){[392,330,262,196].forEach(function(f,i){tone(f,0.3,'triangle',0.13,null,i*0.16);});},
  click:function(){tone(740,0.05,'triangle',0.07,990);},
  bgmStart:bgmStart,bgmStop:bgmStop,
  setIntensity:function(n){intensity=n;},setBoss:function(b){bossMode=!!b;},
  toggle:function(){on=!on;if(!on)bgmStop();else bgmStart();return on;},
  setOn:function(v){on=!!v;if(!on)bgmStop();},
  isOn:function(){return on;}
 };
})();
window.GameSFX=GameSFX;
  window.POINT_SFX=window.GameSFX;
})();
