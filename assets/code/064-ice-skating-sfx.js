/* POINT STUDIO — 064 빙상 점프 v4 · BGM·효과음 코드 (v4 게임에서 추출)
   레이어드 왈츠(3/4) 126BPM: 코드 I–vi–IV–V, 멜로디, 아르페지오, 스트링 패드.
   사용: window.GameSFX.{bgmStart,bgmStop,setIntensity,perfect,great,fall,cheer,...} */
(function(){
'use strict';
var save={bgm:1};function persist(){}
var GameSFX=(function(){
 var ac=null,master=null,verb=null,on=save.bgm!==0,timer=null,step=0,nextT=0,bpm=126,intensity=1,playing=false;
 function ensure(){if(!ac){try{ac=new (window.AudioContext||window.webkitAudioContext)();
   master=ac.createGain();master.gain.value=.5;
   var comp=ac.createDynamicsCompressor();master.connect(comp);comp.connect(ac.destination);
   verb=ac.createConvolver();var len=ac.sampleRate*1.4,buf=ac.createBuffer(2,len,ac.sampleRate);
   for(var ch=0;ch<2;ch++){var d=buf.getChannelData(ch);for(var i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.6);}
   verb.buffer=buf;var vg=ac.createGain();vg.gain.value=.35;verb.connect(vg);vg.connect(master);
  }catch(e){}}if(ac&&ac.state==='suspended')ac.resume();return ac;}
 function tone(f,dur,type,vol,slide,when,wet){var a=ensure();if(!a||!on)return;var t0=when||a.currentTime;
  var o=a.createOscillator(),g=a.createGain(),o2=a.createOscillator(),g2=a.createGain();
  o.type=type||'sine';o.frequency.setValueAtTime(f,t0);
  if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(30,slide),t0+dur);
  o2.type='sine';o2.frequency.setValueAtTime(f*2,t0);g2.gain.value=.25;
  g.gain.setValueAtTime(0.0001,t0);g.gain.exponentialRampToValueAtTime(vol||.15,t0+.015);
  g.gain.exponentialRampToValueAtTime(.0001,t0+dur);
  o.connect(g);o2.connect(g2);g2.connect(g);g.connect(master);if(wet&&verb)g.connect(verb);
  o.start(t0);o2.start(t0);o.stop(t0+dur+.05);o2.stop(t0+dur+.05);}
 function noise(dur,vol,freq,when,type){var a=ensure();if(!a||!on)return;var t0=when||a.currentTime;
  var n=a.createBufferSource(),buf=a.createBuffer(1,Math.max(1,a.sampleRate*dur),a.sampleRate),d=buf.getChannelData(0);
  for(var i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length);
  n.buffer=buf;var f=a.createBiquadFilter();f.type=type||'bandpass';f.frequency.value=freq||2000;f.Q.value=.8;
  var g=a.createGain();g.gain.setValueAtTime(vol||.12,t0);g.gain.exponentialRampToValueAtTime(.0001,t0+dur);
  n.connect(f);f.connect(g);g.connect(master);n.start(t0);}
 /* 왈츠 코드 진행 I–vi–IV–V (C major), 멜로디는 마디 단위 */
 var CHORDS=[[261.6,329.6,392],[220,261.6,329.6],[174.6,220,261.6],[196,246.9,293.7],
             [261.6,329.6,392],[220,261.6,349.2],[174.6,220,293.7],[196,293.7,392]];
 var MEL=[523,659,784, 659,523,587, 698,659,587, 587,494,587, 523,659,1046, 880,698,659, 587,698,880, 784,659,523];
 function schedule(){if(!ac||!playing)return;var spb=60/bpm; /* 1박 */
  while(nextT<ac.currentTime+.18){var s=step,bar=((s/3)|0)%8,beat=s%3,ch=CHORDS[bar];
   if(beat===0){tone(ch[0]/2,spb*1.7,'triangle',.20,null,nextT,1);noise(.05,.02,6000,nextT,'highpass');}
   else{tone(ch[1],spb*.9,'triangle',.07,null,nextT,1);tone(ch[2],spb*.9,'triangle',.07,null,nextT,1);}
   if(intensity>=1)tone(MEL[s%24],spb*.95,'sine',.11,null,nextT,1);
   if(intensity>=2){tone(MEL[s%24]*2,spb*.5,'sine',.035,null,nextT+spb/2,1);
     if(beat!==0)noise(.03,.018,8000,nextT,'highpass');}
   if(intensity>=3){ch.forEach(function(f){tone(f*2,spb*2.6,'sawtooth',.016,null,nextT,1);});
     if(beat===0)tone(ch[0]/4,spb*2.8,'sine',.16,null,nextT);}
   step++;nextT+=spb;}}
 function bgmStart(newBpm){var a=ensure();if(!a||!on)return;if(newBpm)bpm=newBpm;
  if(playing)return;playing=true;step=0;nextT=a.currentTime+.06;
  if(timer)clearInterval(timer);timer=setInterval(schedule,40);schedule();}
 function bgmStop(){playing=false;if(timer){clearInterval(timer);timer=null;}}
 return{
  ensure:ensure,bgmStart:bgmStart,bgmStop:bgmStop,
  setIntensity:function(v){intensity=v;},setBpm:function(v){bpm=v;},
  isOn:function(){return on;},
  toggle:function(){on=!on;save.bgm=on?1:0;persist();if(!on)bgmStop();return on;},
  flip:function(){noise(.09,.10,3200);tone(880,.07,'triangle',.05,1320);},
  draw:function(){noise(.07,.07,2600);},
  perfect:function(){[1318,1568,2093].forEach(function(f,i){setTimeout(function(){tone(f,.22,'sine',.13,null,0,1);},i*45);});noise(.25,.05,9000,0,'highpass');},
  great:function(){tone(1046,.16,'sine',.11,1318,0,1);},
  good:function(){tone(784,.12,'sine',.08);},
  miss:function(){tone(220,.3,'sawtooth',.10,110);noise(.3,.14,500,0,'lowpass');},
  fall:function(){noise(.45,.22,700,0,'lowpass');tone(160,.4,'sine',.16,60);},
  jump:function(){noise(.28,.07,1800);tone(520,.28,'sine',.05,980);},
  land:function(){noise(.12,.16,900,0,'lowpass');tone(196,.18,'sine',.12,130);},
  spin:function(){noise(.5,.06,4200);},
  blade:function(){noise(.18,.05,5200);},
  cheer:function(big){for(var i=0;i<(big?14:6);i++)(function(i){setTimeout(function(){noise(.35,.05,1200+Math.random()*1600);tone(700+Math.random()*700,.18,'sine',.025);},i*55);})(i);},
  coin:function(){tone(1180,.08,'sine',.11,1560);},
  draft:function(){[784,988,1175,1568].forEach(function(f,i){setTimeout(function(){tone(f,.25,'triangle',.12,null,0,1);},i*80);});},
  fanfare:function(){[523,659,784,1046,784,1046].forEach(function(f,i){setTimeout(function(){tone(f,.4,'triangle',.15,null,0,1);},i*140);});},
  hit:function(){tone(1046,.12,'sine',.1,1318);},hurt:function(){tone(160,.2,'sawtooth',.12,80);},
  clear:function(){this.fanfare();}
 };
})();
window.GameSFX=GameSFX;
window.POINT_SFX=window.GameSFX;
})();
