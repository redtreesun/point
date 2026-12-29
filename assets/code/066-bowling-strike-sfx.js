/* POINT STUDIO — 066 볼링 스트라이크 ULTRA v4.0 · BGM·효과음 코드 (v4 게임에서 추출)
   126BPM major · 코드 진행 + 킥/스네어/햇 · 보스 레이어
   사용: window.GameSFX.{bgmStart(layer),hit,crash,strike,spare,pocket,explode,...} / POINT_SFX 동일 */
(function(){
'use strict';
var CFG={bgm:{bpm:126,scale:'major',lead:'square',bass:'square',perc:'hat'}};
var save={bgm:1};
function persist(){}

/* ---------- GameSFX: 126BPM 레이어드 BGM + 볼링 타격음 ---------- */
var GameSFX=(function(){
 var ac=null,master=null,bgmTimer=null,step=0,on=save.bgm!==0,layer=0,rollNode=null;
 function ensure(){if(!ac){try{ac=new (window.AudioContext||window.webkitAudioContext)();
   master=ac.createGain();master.gain.value=.24;
   var comp=ac.createDynamicsCompressor();master.connect(comp);comp.connect(ac.destination);}catch(e){}}
  if(ac&&ac.state==='suspended')ac.resume();return ac;}
 function tone(f,d,type,vol,slide,when){var a=ensure();if(!a||!on)return;
  var t0=a.currentTime+(when||0),o=a.createOscillator(),g=a.createGain();
  o.type=type||'sine';o.frequency.setValueAtTime(f,t0);
  if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(30,slide),t0+d);
  g.gain.setValueAtTime(vol||.2,t0);g.gain.exponentialRampToValueAtTime(.001,t0+d);
  o.connect(g);g.connect(master);o.start(t0);o.stop(t0+d+.03);}
 function noise(d,vol,freq,when){var a=ensure();if(!a||!on)return;
  var t0=a.currentTime+(when||0),n=a.createBufferSource();
  var buf=a.createBuffer(1,Math.max(1,a.sampleRate*d|0),a.sampleRate),dd=buf.getChannelData(0);
  for(var i=0;i<dd.length;i++)dd[i]=(Math.random()*2-1)*(1-i/dd.length);
  n.buffer=buf;var f=a.createBiquadFilter();f.type='bandpass';f.frequency.value=freq||1200;f.Q.value=.8;
  var g=a.createGain();g.gain.setValueAtTime(vol||.15,t0);g.gain.exponentialRampToValueAtTime(.001,t0+d);
  n.connect(f);f.connect(g);g.connect(master);n.start(t0);}
 var CHORDS=[[0,4,7],[5,9,12],[7,11,14],[4,7,11]]; // C F G Em-ish major 진행
 var MEL=[7,4,9,7,12,9,7,4,5,9,12,14,12,9,7,4];
 function bgmStart(l){layer=l||0;var a=ensure();if(!a||!on)return;
  if(bgmTimer)clearInterval(bgmTimer);step=0;
  var spb=60/CFG.bgm.bpm/2;
  bgmTimer=setInterval(function(){if(!on)return;var s=step++,bar=(s>>4)%4,ch=CHORDS[bar];
   var root=130.81*Math.pow(2,ch[0]/12);
   if(s%4===0)tone(root/2,spb*3.4,'triangle',.16);
   if(s%8===4)tone(root/2*Math.pow(2,7/12),spb*2.6,'triangle',.11);
   var deg=MEL[s%16],f=261.63*Math.pow(2,deg/12);
   tone(f,spb*.92,'square',.055);
   if(layer>=1&&s%2===1)tone(f*2,spb*.5,'sine',.028);           // 아르페지오 레이어
   if(layer>=2)tone(261.63*Math.pow(2,ch[s%3]/12),spb*.8,'sawtooth',.02); // 보스 패드
   if(s%4===0)tone(120,spb*.9,'sine',.22,45);                    // 킥
   if(s%8===4)noise(spb*.7,.09,1800);                            // 스네어
   if(s%2===1)noise(.03,.035,7000);                              // 햇
  },spb*1000);}
 function bgmStop(){if(bgmTimer){clearInterval(bgmTimer);bgmTimer=null;}}
 function rollStart(){var a=ensure();if(!a||!on||rollNode)return;
  try{var n=a.createBufferSource(),buf=a.createBuffer(1,a.sampleRate,a.sampleRate),dd=buf.getChannelData(0),v=0;
   for(var i=0;i<dd.length;i++){v=v*.94+(Math.random()*2-1)*.06;dd[i]=v*3;}
   n.buffer=buf;n.loop=true;var f=a.createBiquadFilter();f.type='lowpass';f.frequency.value=320;
   var g=a.createGain();g.gain.value=.14;n.connect(f);f.connect(g);g.connect(master);n.start();
   rollNode={n:n,g:g};}catch(e){}}
 function rollStop(){if(rollNode){try{rollNode.g.gain.linearRampToValueAtTime(.001,ac.currentTime+.12);
   rollNode.n.stop(ac.currentTime+.15);}catch(e){}rollNode=null;}}
 return{
  hit:function(n){noise(.14,.22,900);tone(220,.12,'square',.13,90);
   for(var i=0;i<Math.min(5,n||1);i++)noise(.07,.12,1400+Math.random()*1600,i*.035);},
  crash:function(n){this.hit(n);tone(90,.3,'sine',.25,40);},
  shoot:function(){tone(660,.09,'triangle',.09,990);},
  coin:function(){tone(1180,.07,'sine',.11,1560);tone(1760,.09,'sine',.07,null,.05);},
  hurt:function(){tone(170,.18,'sawtooth',.15,75);noise(.12,.1,500);},
  gutter:function(){tone(320,.35,'sine',.12,70);},
  pocket:function(){tone(1046,.12,'square',.1);tone(1568,.16,'square',.1,null,.07);},
  strike:function(){[523,659,784,1046,1318].forEach(function(f,i){tone(f,.22,'square',.11,null,i*.08);});
   noise(.4,.08,6000,.1);},
  spare:function(){[659,784,1046].forEach(function(f,i){tone(f,.18,'triangle',.12,null,i*.08);});},
  explode:function(){noise(.45,.3,240);tone(70,.45,'sine',.3,32);},
  heal:function(){tone(880,.14,'sine',.08,1320);},
  pick:function(){tone(784,.1,'triangle',.12);tone(1174,.14,'triangle',.12,null,.07);},
  clear:function(){[523,659,784,1046].forEach(function(f,i){tone(f,.2,'sine',.13,null,i*.09);});},
  boss:function(){[98,98,147,98].forEach(function(f,i){tone(f,.28,'sawtooth',.16,null,i*.22);});},
  rollStart:rollStart,rollStop:rollStop,
  bgmStart:bgmStart,bgmStop:bgmStop,
  setLayer:function(l){if(bgmTimer)bgmStart(l);else layer=l;},
  toggle:function(){on=!on;save.bgm=on?1:0;persist();if(!on){bgmStop();rollStop();}else bgmStart(layer);return on;},
  isOn:function(){return on;}};
})();

window.GameSFX=GameSFX;
window.POINT_SFX=GameSFX;
})();
