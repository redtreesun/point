/* POINT STUDIO — 068 드리프트 레이싱 v4 · BGM·효과음 코드 (152BPM 레이어 BGM + 엔진/드리프트 루프) */
(function(){
var CFG={bgm:{bpm:152,scale:'min',mel:[0,3,5,7,5,3,2,3,0,3,5,10,7,5,3,2]}};
var save={bgm:1};function persist(){}
function clamp(v,a,b){return v<a?a:(v>b?b:v);}
var GameSFX=(function(){
 var ac=null,master=null,bgmTimer=null,step=0,on=save.bgm!==0,intensity=0.4;
 var eng=null,engGain=null,scr=null,scrGain=null;
 function ensure(){if(!ac){try{ac=new (window.AudioContext||window.webkitAudioContext)();master=ac.createGain();master.gain.value=0.24;
   var comp=ac.createDynamicsCompressor();master.connect(comp);comp.connect(ac.destination);}catch(e){}}
  if(ac&&ac.state==='suspended')ac.resume();return ac;}
 function tone(f,d,type,vol,slide,when){var a=ensure();if(!a||!on)return;var t=a.currentTime+(when||0);
  var o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t);
  if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(30,slide),t+d);
  g.gain.setValueAtTime(vol||0.15,t);g.gain.exponentialRampToValueAtTime(0.001,t+d);
  o.connect(g);g.connect(master);o.start(t);o.stop(t+d+0.03);}
 function noise(d,vol,fc,when){var a=ensure();if(!a||!on)return;var t=a.currentTime+(when||0);
  var src=a.createBufferSource(),buf=a.createBuffer(1,Math.max(1,a.sampleRate*d|0),a.sampleRate),dd=buf.getChannelData(0);
  for(var i=0;i<dd.length;i++)dd[i]=(Math.random()*2-1)*(1-i/dd.length);src.buffer=buf;
  var f=a.createBiquadFilter();f.type=fc?'bandpass':'highpass';f.frequency.value=fc||6000;
  var g=a.createGain();g.gain.value=vol;src.connect(f);f.connect(g);g.connect(master);src.start(t);}
 function kick(when){tone(150,0.16,'sine',0.5,42,when);}
 var SCALES={min:[0,2,3,5,7,8,10]};
 var CHORDS=[[0,3,7],[ -4,0,3],[-2,2,5],[-5,-1,2]]; /* Am F G Em-ish */
 function bgmStart(){var a=ensure();if(!a||!on)return;if(bgmTimer)clearInterval(bgmTimer);
  var spb=60/CFG.bgm.bpm/2;step=0;
  bgmTimer=setInterval(function(){if(!on)return;var s=step++,bar=Math.floor(s/8)%4,ch=CHORDS[bar];
   var mel=CFG.bgm.mel,deg=SCALES.min[Math.abs(mel[s%mel.length])%7]+12;
   if(s%2===0)kick(0);
   if(s%4===2)noise(0.09,0.16,1800);
   if(s%2===1)noise(0.03,0.05+intensity*0.05,8000);
   var bass=55*Math.pow(2,ch[0]/12);
   tone(bass*(s%4===3?1.5:1),spb*0.9,'sawtooth',0.13);
   if(intensity>0.25)tone(220*Math.pow(2,deg/12),spb*0.92,'square',0.055+intensity*0.05);
   if(intensity>0.6&&s%2===0)tone(440*Math.pow(2,ch[s%3]/12),spb*0.5,'triangle',0.06);
   if(s%16===0)ch.forEach(function(n){tone(220*Math.pow(2,n/12),spb*7,'triangle',0.035);});
  },spb*1000);}
 function bgmStop(){if(bgmTimer){clearInterval(bgmTimer);bgmTimer=null;}engine(0,false);}
 function engine(speedRatio,drifting){var a=ensure();if(!a)return;
  if(!eng){eng=a.createOscillator();eng.type='sawtooth';engGain=a.createGain();engGain.gain.value=0;
   var f=a.createBiquadFilter();f.type='lowpass';f.frequency.value=900;eng.connect(f);f.connect(engGain);engGain.connect(master);eng.start();
   scr=a.createBufferSource();var buf=a.createBuffer(1,a.sampleRate*1,a.sampleRate),dd=buf.getChannelData(0);
   for(var i=0;i<dd.length;i++)dd[i]=Math.random()*2-1;scr.buffer=buf;scr.loop=true;
   var bf=a.createBiquadFilter();bf.type='bandpass';bf.frequency.value=1400;bf.Q.value=6;
   scrGain=a.createGain();scrGain.gain.value=0;scr.connect(bf);bf.connect(scrGain);scrGain.connect(master);scr.start();}
  var t=a.currentTime;
  eng.frequency.setTargetAtTime(55+speedRatio*165+(drifting?28:0),t,0.06);
  engGain.gain.setTargetAtTime(on?0.028+speedRatio*0.05:0,t,0.08);
  scrGain.gain.setTargetAtTime(on&&drifting?0.075:0,t,0.05);}
 return{
  ensure:ensure,bgmStart:bgmStart,bgmStop:bgmStop,engine:engine,
  setIntensity:function(v){intensity=clamp(v,0,1);},
  hit:function(){tone(220,0.14,'square',0.2,70);noise(0.18,0.22,500);},
  near:function(c){tone(700+c*60,0.09,'sine',0.13,1400+c*80);},
  coin:function(){tone(1180,0.07,'sine',0.13,1560);tone(1760,0.1,'sine',0.1,null,0.06);},
  fuel:function(){tone(320,0.2,'triangle',0.16,640);},
  checkpoint:function(){[660,880,1320].forEach(function(f,i){tone(f,0.13,'triangle',0.14,null,i*0.07);});},
  nitro:function(){noise(0.45,0.2,900);tone(180,0.45,'sawtooth',0.12,720);},
  hurt:function(){tone(160,0.18,'sawtooth',0.16,70);},
  fine:function(){tone(980,0.12,'square',0.12);tone(980,0.12,'square',0.12,null,0.16);},
  clear:function(){[523,659,784,1046,1318].forEach(function(f,i){tone(f,0.22,'triangle',0.16,null,i*0.1);});},
  fail:function(){[392,330,262,196].forEach(function(f,i){tone(f,0.26,'sawtooth',0.1,null,i*0.16);});},
  cash:function(){noise(0.06,0.1,7000);tone(1560,0.08,'sine',0.12,2093,0.04);},
  toggle:function(){on=!on;save.bgm=on?1:0;persist();if(!on)bgmStop();return on;},
  isOn:function(){return on;}
 };
})();
window.GameSFX=GameSFX;
window.POINT_SFX=window.GameSFX;
})();
