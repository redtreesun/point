/* POINT STUDIO — 058 물길 마법사 v4 · BGM·효과음 코드 (v4에서 추출) */
/* 코드 진행(Am-F-C-G) 레이어 BGM + 위기 레이어(setIntensity) + 상황별 SFX 13종 */
(function(){
var CFG={bgm:{bpm:104,scale:'pent'}};
var save={bgm:1};function persist(){}
/* ---------- 사운드: 코드 진행 + 레이어 BGM / 상황별 SFX ---------- */
var GameSFX=(function(){
 var ac=null,master=null,bgmTimer=null,step=0,on=(save.bgm!==0),intensity=0;
 function ensure(){if(!ac){try{ac=new (window.AudioContext||window.webkitAudioContext)();
   master=ac.createGain();master.gain.value=0.20;
   var comp=ac.createDynamicsCompressor();master.connect(comp);comp.connect(ac.destination);}catch(e){}}
  if(ac&&ac.state==='suspended')ac.resume();return ac;}
 function tone(f,d,type,vol,slide,delay){var a=ensure();if(!a||!on)return;var t0=a.currentTime+(delay||0);
  var o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t0);
  if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(30,slide),t0+d);
  g.gain.setValueAtTime(0.0001,t0);g.gain.exponentialRampToValueAtTime(vol||0.15,t0+0.015);
  g.gain.exponentialRampToValueAtTime(0.001,t0+d);o.connect(g);g.connect(master);o.start(t0);o.stop(t0+d+0.05);}
 function noise(d,vol,fc,delay){var a=ensure();if(!a||!on)return;var t0=a.currentTime+(delay||0);
  var n=a.createBufferSource(),buf=a.createBuffer(1,Math.max(1,a.sampleRate*d|0),a.sampleRate),dd=buf.getChannelData(0);
  for(var i=0;i<dd.length;i++)dd[i]=(Math.random()*2-1)*(1-i/dd.length);n.buffer=buf;
  var f=a.createBiquadFilter();f.type='bandpass';f.frequency.value=fc||1800;
  var g=a.createGain();g.gain.value=vol||0.1;n.connect(f);f.connect(g);g.connect(master);n.start(t0);}
 /* Am – F – C – G 진행, 펜타토닉 아르페지오 + 패드 + 베이스 + 물방울 플럭 */
 var CHORDS=[[220,261.6,329.6],[174.6,220,261.6],[130.8,196,261.6],[196,246.9,293.7]];
 var ARP=[0,1,2,1,2,1,0,1,0,2,1,2,2,1,0,1];
 function bgmStart(){var a=ensure();if(!a||!on)return;if(bgmTimer)clearInterval(bgmTimer);
  var spb=60/(CFG.bgm.bpm+intensity*14)/2;step=0;
  bgmTimer=setInterval(function(){if(!on)return;var s=step++,bar=(s>>4)%4,ch=CHORDS[bar];
   if(s%16===0){for(var i=0;i<3;i++)tone(ch[i],spb*15,'sine',0.028);tone(ch[0]/2,spb*7,'triangle',0.075);}
   if(s%8===4)tone(ch[0]/2*1.5,spb*3,'triangle',0.05);
   var f=ch[ARP[s%16]]*2;tone(f,spb*0.92,'triangle',0.062);
   if(s%4===2)tone(f*2,spb*0.5,'sine',0.026);              /* 물방울 반짝임 */
   if(intensity>0&&s%2===0)tone(ch[0]*2,spb*0.4,'square',0.016); /* 위기 레이어 */
   if(s%2===1)noise(0.025,0.022,6500);
   if(s%8===0)noise(0.09,0.05,320);
  },spb*1000);}
 function bgmStop(){if(bgmTimer){clearInterval(bgmTimer);bgmTimer=null;}}
 return{
  place:function(){tone(340,0.09,'triangle',0.16,190);noise(0.05,0.08,900);},
  rotate:function(){tone(620,0.06,'sine',0.1,880);},
  demolish:function(){noise(0.14,0.14,500);tone(180,0.14,'triangle',0.12,70);},
  connect:function(n){var base=[523,587,659,784,880];for(var i=0;i<Math.min(3+n,5);i++)tone(base[i],0.16,'sine',0.13,0,i*0.06);noise(0.25,0.05,2400);},
  splash:function(){noise(0.3,0.12,1600);tone(900,0.18,'sine',0.06,420);},
  coin:function(){tone(1180,0.07,'sine',0.1,1560);},
  tax:function(){tone(990,0.06,'sine',0.07,1320);},
  leak:function(){noise(0.4,0.16,3000);tone(1400,0.3,'sine',0.05,700);},
  repair:function(){tone(440,0.08,'square',0.08);tone(660,0.1,'square',0.08,0,0.09);},
  alarm:function(){tone(880,0.14,'square',0.07);tone(880,0.14,'square',0.07,0,0.2);},
  rain:function(){noise(0.8,0.07,1200);},
  policy:function(){[392,523,659].forEach(function(f,i){tone(f,0.22,'triangle',0.12,0,i*0.09);});},
  day:function(){[523,659,784,1046,1318].forEach(function(f,i){tone(f,0.24,'sine',0.12,0,i*0.1);});},
  over:function(){[392,330,262,196].forEach(function(f,i){tone(f,0.4,'triangle',0.13,0,i*0.22);});},
  hit:function(){tone(520,0.08,'square',0.13,240);},
  shoot:function(){tone(880,0.05,'triangle',0.07,600);},
  hurt:function(){tone(160,0.16,'sawtooth',0.12,80);},
  clear:function(){[523,659,784,1046].forEach(function(f,i){tone(f,0.2,'sine',0.13,0,i*0.09);});},
  setIntensity:function(v){if(v!==intensity){intensity=v;if(bgmTimer)bgmStart();}},
  bgmStart:bgmStart,bgmStop:bgmStop,
  toggle:function(){on=!on;save.bgm=on?1:0;persist();if(!on)bgmStop();else bgmStart();return on;},
  isOn:function(){return on;}
 };
})();
window.GameSFX=GameSFX;
window.POINT_SFX=window.GameSFX;
})();
