/* POINT STUDIO — 060 컬러 타워 사수 v4 · BGM·효과음 코드 (v4에서 추출) */
/* 132BPM 레이어드 신스웨이브(Am-F-C-G) + 색 음계 SFX. setIntensity(0|1|2)로 피버/보스 레이어 추가 */
(function(){
'use strict';
var CFG={bgm:{bpm:132,scale:'min',lead:'sawtooth',bass:'sawtooth',perc:'hat'}};
var COLORS=[
 {n:'빨강',c:'#ff2d55',dark:'#8f1230',note:0},
 {n:'파랑',c:'#4cc9f0',dark:'#1a5f7a',note:3},
 {n:'초록',c:'#2ee66b',dark:'#14703a',note:5},
 {n:'노랑',c:'#ffd60a',dark:'#8a7303',note:7},
 {n:'보라',c:'#b26bff',dark:'#5b2a8f',note:10},
 {n:'무지개',c:'#ffffff',dark:'#888888',note:12}];
var GameSFX=(function(){
 var ac=null,master=null,bgmTimer=null,step=0,on=true,intensity=0;
 function ensure(){if(!ac){try{ac=new (window.AudioContext||window.webkitAudioContext)();
   var comp=ac.createDynamicsCompressor();comp.connect(ac.destination);
   master=ac.createGain();master.gain.value=.24;master.connect(comp);}catch(e){}}
  if(ac&&ac.state==='suspended')ac.resume();return ac;}
 function tone(f,d,type,vol,slide,delay){var a=ensure();if(!a||!on)return;var t0=a.currentTime+(delay||0);
  var o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t0);
  if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(30,slide),t0+d);
  g.gain.setValueAtTime(vol||.2,t0);g.gain.exponentialRampToValueAtTime(.001,t0+d);
  o.connect(g);g.connect(master);o.start(t0);o.stop(t0+d+.03);}
 function noise(d,vol,delay,fc){var a=ensure();if(!a||!on)return;var t0=a.currentTime+(delay||0);
  var n=a.createBufferSource(),buf=a.createBuffer(1,Math.max(1,a.sampleRate*d|0),a.sampleRate),dd=buf.getChannelData(0);
  for(var i=0;i<dd.length;i++)dd[i]=(Math.random()*2-1)*(1-i/dd.length);n.buffer=buf;
  var g=a.createGain();g.gain.value=vol||.15;
  if(fc){var f=a.createBiquadFilter();f.type='highpass';f.frequency.value=fc;n.connect(f);f.connect(g);}
  else n.connect(g);
  g.connect(master);n.start(t0);}
 /* Am - F - C - G 코드 진행 (근음 반음 오프셋, A2=110Hz 기준) */
 var CHORDS=[[0,3,7],[ -4,0,3],[-9,-5,-2],[-2,2,5]];
 var ARP=[0,1,2,1,0,2,1,2];
 function bgmStart(){var a=ensure();if(!a||!on)return;if(bgmTimer)clearInterval(bgmTimer);
  var spb=60/CFG.bgm.bpm/4; /* 16분음표 */
  bgmTimer=setInterval(function(){if(!on)return;var s=step++,bar=(s>>4)%4,st=s%16,ch=CHORDS[bar];
   var root=110*Math.pow(2,ch[0]/12);
   if(st%4===0)tone(120,.14,'sine',.5,42);                 /* 킥 */
   if(st===4||st===12)noise(.09,.16,0,1200);               /* 스네어 */
   if(st%2===1)noise(.03,st%4===3?.09:.05,0,6000);         /* 햇 */
   if(st%2===0)tone(root*(st===14?1.5:1),spb*1.8,'sawtooth',.13); /* 베이스 8분 */
   var deg=ch[ARP[st%8]]+12,af=220*Math.pow(2,deg/12);
   tone(af,spb*.95,'square',.045);                          /* 아르페지오 */
   if(intensity>=1&&st%2===0)tone(af*2,spb*.8,'triangle',.035);
   if(intensity>=2){var mel=[12,15,14,12,10,12,15,19][(s>>1)%8];
    if(st%2===0)tone(220*Math.pow(2,(ch[0]+mel)/12),spb*1.9,'sawtooth',.055);} /* 피버/보스 리드 */
   if(st===0)tone(root*2,spb*14,'triangle',.05);            /* 패드 근음 */
  },spb*1000);}
 function bgmStop(){if(bgmTimer){clearInterval(bgmTimer);bgmTimer=null;}}
 function noteHz(n){return 440*Math.pow(2,n/12);}
 return{
  shoot:function(ci,charged){var f=noteHz(COLORS[ci]?COLORS[ci].note:0);
   tone(f*2,.16,'sawtooth',charged?.22:.14,f*.7);noise(.06,.1,0,3000);
   if(charged)tone(f*3,.3,'triangle',.16,f*1.5,.02);},
  charge:function(){tone(300,.35,'sine',.06,900);},
  select:function(ci){tone(noteHz(COLORS[ci].note)*2,.09,'triangle',.12);},
  match:function(ci,combo){var f=noteHz(COLORS[ci].note+Math.min(combo,12));
   tone(f,.14,'triangle',.2);tone(f*2,.2,'sine',.14,0,.03);noise(.08,.1,0,2500);},
  chain:function(n){tone(noteHz(12+n*2),.18,'square',.1);},
  wrong:function(){tone(140,.18,'square',.14,90);tone(147,.18,'square',.1,95);},
  explode:function(big){noise(big?.4:.22,big?.3:.18);tone(big?90:130,.3,'sine',.3,40);},
  coin:function(){tone(1320,.07,'sine',.08,1760);},
  hurt:function(){tone(160,.22,'sawtooth',.2,60);noise(.15,.14);},
  draft:function(){[523,659,784].forEach(function(f,i){tone(f,.16,'triangle',.13,0,i*.07);});},
  fever:function(){[0,4,7,12,16,19].forEach(function(n,i){tone(noteHz(n),.22,'sawtooth',.1,0,i*.06);});},
  bossWarn:function(){[0,0,6,0].forEach(function(n,i){tone(noteHz(n-12),.3,'sawtooth',.18,0,i*.22);});},
  clear:function(){[523,659,784,1046,1318].forEach(function(f,i){tone(f,.24,'triangle',.15,0,i*.1);});},
  over:function(){[392,330,262,196].forEach(function(f,i){tone(f,.3,'triangle',.14,0,i*.16);});},
  hit:function(){tone(520,.08,'square',.12,240);},
  bgmStart:bgmStart,bgmStop:bgmStop,
  setIntensity:function(v){intensity=v;},
  toggle:function(){on=!on;if(!on)bgmStop();return on;},
  setOn:function(v){on=!!v;if(!on)bgmStop();},
  isOn:function(){return on;}
 };
})();
window.GameSFX=GameSFX;
window.POINT_SFX=window.GameSFX;
})();
