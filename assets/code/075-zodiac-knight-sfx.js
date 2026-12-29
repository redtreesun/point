/* POINT STUDIO — 075 별자리 기사 v4 · 황도 12궁 레이드 */
/* 레이어드 BGM(강도 0 메뉴/1 레이드/2 페이즈/3 격노) + 효과음. window.GameSFX / POINT_SFX */
(function(){
var CFG={bgm:{bpm:132,scale:'min',lead:'triangle',bass:'sine',perc:'hat'}};
var GameSFX=(function(){
 var ac=null,master=null,bgmTimer=null,step=0,on=true,intensity=0;
 function ensure(){if(!ac){try{ac=new (window.AudioContext||window.webkitAudioContext)();
  master=ac.createGain();master.gain.value=.24;
  var comp=ac.createDynamicsCompressor();master.connect(comp);comp.connect(ac.destination);}catch(e){}}
  if(ac&&ac.state==='suspended')ac.resume();return ac;}
 function tone(f,d,type,vol,slide,when){var a=ensure();if(!a||!on)return;var t0=a.currentTime+(when||0);
  var o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t0);
  if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(30,slide),t0+d);
  g.gain.setValueAtTime(vol||.2,t0);g.gain.exponentialRampToValueAtTime(.001,t0+d);
  o.connect(g);g.connect(master);o.start(t0);o.stop(t0+d+.03);}
 function noise(d,vol,fc){var a=ensure();if(!a||!on)return;
  var n=a.createBufferSource(),buf=a.createBuffer(1,Math.max(1,a.sampleRate*d|0),a.sampleRate),dd=buf.getChannelData(0);
  for(var i=0;i<dd.length;i++)dd[i]=(Math.random()*2-1)*(1-i/dd.length);
  n.buffer=buf;var g=a.createGain();g.gain.value=vol||.15;
  if(fc&&a.createBiquadFilter){var f=a.createBiquadFilter();f.type='lowpass';f.frequency.value=fc;n.connect(f);f.connect(g);}
  else n.connect(g);
  g.connect(master);n.start();}
 var CHORDS=[[110,130.81,164.81],[87.31,110,130.81],[130.81,164.81,196],[98,123.47,146.83]]; /* Am F C G */
 var MEL=[0,3,5,7,12,7,5,3,0,3,5,10,7,5,3,2];
 function bgmStart(){var a=ensure();if(!a||!on)return;if(bgmTimer)clearInterval(bgmTimer);
  var spb=60/CFG.bgm.bpm/2; /* 8분음표 */
  bgmTimer=setInterval(function(){if(!on)return;var s=step++;
   var bar=(s>>3)%4,ch=CHORDS[bar],beat=s%8;
   if(beat===0)tone(ch[0]/2,spb*3.4,'sine',.16);                 /* 베이스 루트 */
   if(beat===4)tone(ch[0]/2*1.5,spb*2.6,'sine',.11);
   if(intensity>=1){ /* 아르페지오 */
     tone(ch[s%3]*2,spb*.9,'triangle',.055);
     if(beat%2===0)tone(120,spb*.7,'sine',.20,45);               /* 킥 */
     if(beat%2===1)noise(.03,.045,6000);                          /* 햇 */
   }
   if(intensity>=2){ /* 리드 + 스네어 */
     var deg=MEL[s%16];tone(220*Math.pow(2,deg/12),spb*1.1,'triangle',.085);
     if(beat===2||beat===6)noise(.09,.10,2400);
     tone(ch[1]*4,spb*.6,'sine',.03);
   }
   if(intensity>=3&&beat%4===0)tone(ch[2]*2,spb*3,'sawtooth',.028); /* 격노 패드 */
   if(intensity===0&&beat%2===0)tone(ch[(s>>1)%3]*2,spb*1.8,'sine',.05); /* 메뉴 */
  },spb*1000);}
 function bgmStop(){if(bgmTimer){clearInterval(bgmTimer);bgmTimer=null;}}
 var LADDER=[523,587,659,784,880,1046,1175,1318,1568];
 return{
  ensure:ensure,
  node:function(i,perfect){var f=LADDER[Math.min(i,LADDER.length-1)];
    tone(f,.22,'sine',perfect?.22:.15);tone(f*2,.16,'triangle',perfect?.12:.06);
    if(perfect)tone(f*3,.3,'sine',.08);},
  slash:function(big){noise(big?.28:.14,big?.22:.12,3800);tone(big?900:700,.16,'sawtooth',.05,180);},
  hit:function(){tone(520,.08,'square',.13,240);},
  shoot:function(){tone(880,.05,'triangle',.08,600);},
  coin:function(){tone(1180,.07,'sine',.12,1560);},
  hurt:function(){tone(160,.2,'sawtooth',.16,70);noise(.15,.1,900);},
  warn:function(){tone(392,.16,'square',.1);tone(392,.16,'square',.1,null,.2);},
  parry:function(){tone(1568,.3,'sine',.2);tone(2093,.4,'sine',.14,null,.05);noise(.12,.08,7000);},
  breakSfx:function(){[392,523,659,880,1175].forEach(function(f,i){tone(f,.32,'triangle',.16,null,i*.07);});noise(.4,.14,3000);},
  ult:function(){[262,392,523,784,1046,1568].forEach(function(f,i){tone(f,.5,'sawtooth',.07,null,i*.09);tone(f*2,.4,'sine',.1,null,i*.09);});},
  select:function(){tone(784,.1,'sine',.12);tone(1046,.14,'sine',.12,null,.07);},
  clear:function(){[523,659,784,1046,1318].forEach(function(f,i){tone(f,.34,'triangle',.15,null,i*.1);});},
  fail:function(){[392,330,262,196].forEach(function(f,i){tone(f,.4,'triangle',.14,null,i*.16);});},
  bgmStart:bgmStart,bgmStop:bgmStop,
  setIntensity:function(v){intensity=v;},
  toggle:function(){on=!on;if(!on)bgmStop();else bgmStart();return on;},
  isOn:function(){return on;}
 };
})();
window.GameSFX=GameSFX;

window.POINT_SFX=window.GameSFX;
})();
