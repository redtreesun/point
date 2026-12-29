/* POINT STUDIO — 073 마법 소녀 연대 v4 · BGM·효과음 코드 (v4에서 추출) */
/* 레이어드 BGM: 코드 패드 + 멜로디 + 아르페지오 + 킥/스네어/햇, setIntensity(0 메뉴/1 전투/2 보스·변신) */
(function(){
/* ---------- 사운드: 레이어드 BGM + 카드/변신 SFX ---------- */
var GameSFX=(function(){
 var ac=null,master=null,bgmTimer=null,step=0,on=true,intensity=0; /* 0 메뉴 1 전투 2 보스/변신 */
 function ensure(){if(!ac){try{ac=new(window.AudioContext||window.webkitAudioContext)();master=ac.createGain();master.gain.value=0.2;
   var comp=ac.createDynamicsCompressor();master.connect(comp);comp.connect(ac.destination);}catch(e){}}
  if(ac&&ac.state==='suspended')ac.resume();return ac;}
 function tone(f,d,type,vol,slide,delay){var a=ensure();if(!a||!on)return;var t0=a.currentTime+(delay||0);
  var o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t0);
  if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(30,slide),t0+d);
  g.gain.setValueAtTime(vol||0.15,t0);g.gain.exponentialRampToValueAtTime(0.001,t0+d);
  o.connect(g);g.connect(master);o.start(t0);o.stop(t0+d+0.03);}
 function noise(d,vol,fc){var a=ensure();if(!a||!on)return;var n=a.createBufferSource();var buf=a.createBuffer(1,a.sampleRate*d,a.sampleRate);
  var dd=buf.getChannelData(0);for(var i=0;i<dd.length;i++)dd[i]=(Math.random()*2-1)*(1-i/dd.length);n.buffer=buf;
  var f=a.createBiquadFilter();f.type='highpass';f.frequency.value=fc||3000;var g=a.createGain();g.gain.value=vol||0.1;
  n.connect(f);f.connect(g);g.connect(master);n.start();}
 var CHORDS=[[0,4,7],[5,9,12],[7,11,14],[4,7,11]]; /* C F G Em 반짝 진행 */
 var MEL=[7,9,12,9,7,4,7,9,12,14,12,9,7,9,4,2];
 function bgmStart(){var a=ensure();if(!a||!on)return;if(bgmTimer)clearInterval(bgmTimer);
  var bpm=intensity>=2?164:152,spb=60/bpm/2;step=0;
  bgmTimer=setInterval(function(){if(!on)return;var s=step++,bar=Math.floor(s/8)%4,ch=CHORDS[bar];
   var base=intensity>=2?196:261.63;
   if(s%8===0)ch.forEach(function(n){tone(base*Math.pow(2,n/12),spb*7,'triangle',0.045);});
   tone(base/2*Math.pow(2,ch[0]/12),spb*1.8,'triangle',0.1);
   if(intensity>=1){var mel=MEL[s%16];tone(base*2*Math.pow(2,mel/12),spb*0.92,'square',0.05);
     tone(base*4*Math.pow(2,ch[s%3]/12),spb*0.5,'sine',0.028); /* 아르페지오 반짝이 */
     if(s%4===0)tone(120,0.12,'sine',0.16,45); /* 킥 */
     if(s%4===2)noise(0.07,0.07,1800); /* 스네어 */
     if(s%2===1)noise(0.025,0.035,6000); /* 햇 */}
   else if(s%2===0){var m2=MEL[(s/2)%16];tone(base*2*Math.pow(2,m2/12),spb*1.6,'sine',0.05);}
  },spb*1000);}
 function bgmStop(){if(bgmTimer){clearInterval(bgmTimer);bgmTimer=null;}}
 function arp(notes,gap,type,vol){notes.forEach(function(f,i){tone(f,0.32,type||'sine',vol||0.13,null,i*gap);});}
 return{
  ensure:ensure,
  setIntensity:function(v){if(intensity!==v){intensity=v;if(bgmTimer)bgmStart();}},
  card:function(){noise(0.06,0.06,4000);tone(740,0.09,'triangle',0.1,1180);},
  draw:function(){noise(0.05,0.05,5000);},
  hit:function(big){tone(big?220:440,0.14,'square',0.14,big?70:180);noise(0.08,0.09,1200);},
  hurt:function(){tone(180,0.2,'sawtooth',0.13,80);},
  heal:function(){arp([659,784,988,1319],0.07,'sine',0.1);},
  shield:function(){tone(523,0.25,'triangle',0.12,784);},
  coin:function(){tone(1180,0.08,'sine',0.12,1560);tone(1560,0.14,'sine',0.1,null,0.06);},
  gacha:function(rar){if(rar==='UR')arp([523,659,784,1046,1319,1568,2093],0.09,'square',0.11);
    else if(rar==='SR')arp([523,659,784,1046,1319],0.09,'triangle',0.12);
    else if(rar==='R')arp([659,784,1046],0.08,'sine',0.11);else tone(880,0.15,'sine',0.09,1175);},
  transform:function(){arp([392,523,659,784,1046,1319],0.1,'triangle',0.14);arp([784,1046,1319,1568],0.12,'sine',0.08);
    noise(0.5,0.05,7000);tone(1046,0.9,'sine',0.1,2093,0.15);},
  ult:function(){tone(150,0.5,'sawtooth',0.16,900);noise(0.4,0.13,900);arp([1046,1319,1568,2093],0.08,'square',0.1);},
  boss:function(){arp([196,185,175,147],0.22,'sawtooth',0.12);},
  clear:function(){arp([523,659,784,1046,784,1046,1319],0.11,'triangle',0.13);},
  lose:function(){arp([392,370,349,262],0.24,'triangle',0.11);},
  click:function(){tone(900,0.05,'sine',0.07,1200);},
  bgmStart:bgmStart,bgmStop:bgmStop,
  toggle:function(){on=!on;if(!on)bgmStop();else bgmStart();return on;},
  isOn:function(){return on;}
 };
})();
window.GameSFX=GameSFX;


window.POINT_SFX=window.GameSFX;
})();
