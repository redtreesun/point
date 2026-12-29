/* POINT STUDIO — 054 수 배열 전투 · BGM·효과음 코드 (v4에서 추출) */
/* 96BPM 도리안 레이어드 BGM(베이스·아르페지오·리드·퍼커션, 강도 3단계) + 머지 피치 상승 */
(function(){
var save={bgm:1};function persist(){}
var GameSFX=(function(){
 var ac=null,master=null,timer=null,step=0,on=save.bgm!==0,inten=0;
 function ensure(){if(!ac){try{ac=new (window.AudioContext||window.webkitAudioContext)();
   master=ac.createGain();master.gain.value=.20;master.connect(ac.destination);}catch(e){}}
  if(ac&&ac.state==='suspended')ac.resume();return ac;}
 function tone(f,d,type,vol,slide,delay){var a=ensure();if(!a||!on)return;
  var t0=a.currentTime+(delay||0),o=a.createOscillator(),g=a.createGain();
  o.type=type||'sine';o.frequency.setValueAtTime(f,t0);
  if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(30,slide),t0+d);
  g.gain.setValueAtTime(vol||.15,t0);g.gain.exponentialRampToValueAtTime(.001,t0+d);
  o.connect(g);g.connect(master);o.start(t0);o.stop(t0+d+.03);}
 function noise(d,vol,fc){var a=ensure();if(!a||!on)return;
  var n=a.createBufferSource(),buf=a.createBuffer(1,a.sampleRate*d,a.sampleRate),dd=buf.getChannelData(0);
  for(var i=0;i<dd.length;i++)dd[i]=(Math.random()*2-1)*(1-i/dd.length);
  n.buffer=buf;var f=a.createBiquadFilter();f.type='lowpass';f.frequency.value=fc||1200;
  var g=a.createGain();g.gain.value=vol||.1;n.connect(f);f.connect(g);g.connect(master);n.start();}
 var DOR=[0,2,3,5,7,9,10],BASS=[0,-1,0,-1,3,-1,5,-1,0,-1,0,-1,-2,-1,3,5],
     ARP=[0,2,4,7,4,2,5,4,0,2,4,7,9,7,4,2],LEAD=[7,-1,4,-1,5,-1,4,2,0,-1,2,-1,4,-1,-1,-1];
 function bgmStart(){var a=ensure();if(!a||!on)return;if(timer)clearInterval(timer);step=0;
  var spb=60/96/2;
  timer=setInterval(function(){if(!on)return;var s=step++,i16=s%16;
   var bd=BASS[i16];if(bd>=0)tone(110*Math.pow(2,(DOR[((bd%7)+7)%7]+12*Math.floor(bd/7))/12),spb*1.8,'sine',.16);
   tone(220*Math.pow(2,DOR[ARP[i16]%7]/12+(ARP[i16]>=7?1:0)),spb*.9,'triangle',.055);
   if(inten>0&&LEAD[i16]>=0)tone(440*Math.pow(2,DOR[LEAD[i16]%7]/12),spb*1.6,'triangle',.07);
   if(i16%4===0)noise(.05,.05,500); if(inten>1&&i16%2===1)noise(.03,.035,6000);
   if(inten>2&&i16%8===4)noise(.09,.07,1800);
  },spb*1000);}
 function bgmStop(){if(timer){clearInterval(timer);timer=null;}}
 return{
  draw:function(){noise(.07,.06,3000);tone(700,.06,'triangle',.05,1100);},
  place:function(){tone(330,.1,'triangle',.12,520);noise(.05,.05,900);},
  merge:function(v,combo){var base=392*Math.pow(2,Math.min(12,Math.log2(v)-1)/6);
    tone(base,.16,'triangle',.16,base*1.5);tone(base*2,.2,'sine',.10,null,.05);
    if(combo>=4)tone(base*3,.22,'sine',.08,null,.1);noise(.08,.05,2400);},
  shoot:function(){tone(920,.05,'triangle',.045,620);},
  hit:function(){noise(.06,.07,1400);},
  kill:function(){tone(520,.14,'square',.07,180);noise(.1,.08,800);},
  cast:function(){tone(660,.25,'sawtooth',.06,1320);noise(.18,.07,4000);},
  hurt:function(){tone(150,.2,'sawtooth',.14,70);},
  warn:function(){tone(196,.3,'square',.10);tone(196,.3,'square',.10,null,.35);},
  pack:function(){[523,659,784,1046,1318].forEach(function(f,i){tone(f,.22,'triangle',.11,null,i*.08);});},
  clear:function(){[523,659,784,1046].forEach(function(f,i){tone(f,.24,'sine',.13,null,i*.1);});},
  bgmStart:bgmStart,bgmStop:bgmStop,
  setIntensity:function(n){inten=n;},
  toggle:function(){on=!on;save.bgm=on?1:0;persist();if(!on)bgmStop();else bgmStart();return on;},
  isOn:function(){return on;}
 };
})();
window.GameSFX=GameSFX;


window.POINT_SFX=window.GameSFX;
})();
