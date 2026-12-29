/* POINT STUDIO — 062 길거리 축구 스트라이크 ULTRA v4.0 · BGM·효과음 코드 (v4 게임과 동기화) */
/* 레이어드 BGM: 140BPM major C-G-Am-F, 킥/스네어/햇/베이스/아르페지오, setIntensity(0~2) */
/* SFX: kick, post, save, net, whistle, crowd, groan, draft, coin, clear */
(function(){
'use strict';
var CFG={"bgm":{"bpm":140,"scale":"major"}};
var save={bgm:1}; function persist(){}
/* ---------- 사운드: 레이어드 BGM + 축구 SFX ---------- */
var GameSFX=(function(){
  var ac=null,master=null,bgmTimer=null,step=0,on=save.bgm!==0,intensity=0;
  function ensure(){if(!ac){try{ac=new (window.AudioContext||window.webkitAudioContext)();
    master=ac.createGain();master.gain.value=0.24;
    var comp=ac.createDynamicsCompressor();master.connect(comp);comp.connect(ac.destination);}catch(e){}}
    if(ac&&ac.state==='suspended')ac.resume();return ac;}
  function tone(f,d,type,vol,slide,when){var a=ensure();if(!a||!on)return;var t0=a.currentTime+(when||0);
    var o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t0);
    if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(28,slide),t0+d);
    g.gain.setValueAtTime(vol||0.2,t0);g.gain.exponentialRampToValueAtTime(0.001,t0+d);
    o.connect(g);g.connect(master);o.start(t0);o.stop(t0+d+0.03);}
  function noise(d,vol,fc,when){var a=ensure();if(!a||!on)return;var t0=a.currentTime+(when||0);
    var n=a.createBufferSource(),buf=a.createBuffer(1,Math.max(1,a.sampleRate*d|0),a.sampleRate),dd=buf.getChannelData(0);
    for(var i=0;i<dd.length;i++)dd[i]=(Math.random()*2-1)*(1-i/dd.length);
    n.buffer=buf;var g=a.createGain();g.gain.value=vol||0.15;
    if(fc){var f=a.createBiquadFilter();f.type='bandpass';f.frequency.value=fc;f.Q.value=0.8;n.connect(f);f.connect(g);}
    else n.connect(g);
    g.connect(master);n.start(t0);}
  /* 코드 진행 C–G–Am–F (major), 140BPM 16분음표 레이어 */
  var CHORDS=[[130.8,164.8,196.0],[98.0,123.5,146.8],[110.0,130.8,164.8],[87.3,110.0,130.8]];
  var ARP=[0,1,2,1,0,2,1,2,0,1,2,1,2,1,0,1];
  function bgmStart(){var a=ensure();if(!a||!on)return;if(bgmTimer)clearInterval(bgmTimer);
    var spb=60/CFG.bgm.bpm/4;step=0;
    bgmTimer=setInterval(function(){if(!on)return;var s=step++,bar=(s>>4)%4,ch=CHORDS[bar],inBar=s%16;
      if(inBar%4===0)tone(120,0.14,'sine',0.34,42);                 /* 킥 드럼 */
      if(inBar===4||inBar===12)noise(0.09,0.13,1800);                /* 스네어/클랩 */
      if(inBar%2===1)noise(0.03,intensity>0?0.075:0.045,7000);       /* 햇 */
      if(inBar%2===0)tone(ch[0]/2*(inBar===14?1.5:1),spb*1.8,'sawtooth',0.10); /* 베이스 */
      var lead=ch[ARP[inBar]]*4;
      if(intensity>0||inBar%2===0)tone(lead,spb*0.95,'square',intensity>1?0.085:0.06);
      if(intensity>1&&inBar%4===2)tone(lead*1.5,spb*0.8,'triangle',0.05);
      if(inBar===0)tone(ch[1]*2,spb*8,'triangle',0.035);
    },spb*1000);}
  function bgmStop(){if(bgmTimer){clearInterval(bgmTimer);bgmTimer=null;}}
  return{
    kick:function(p){tone(150,0.16,'sine',0.4,45);noise(0.06,0.16,900);if(p>0.8)tone(90,0.22,'sine',0.3,38,0.01);},
    hit:function(){tone(520,0.08,'square',0.15,240);},
    shoot:function(){this.kick(0.6);},
    coin:function(){tone(1180,0.07,'sine',0.12,1560);tone(1560,0.1,'sine',0.1,null,0.06);},
    hurt:function(){tone(160,0.16,'sawtooth',0.14,80);},
    post:function(){tone(1244,0.5,'triangle',0.16,1180);tone(1866,0.34,'sine',0.08,1800);noise(0.05,0.08,3200);},
    save:function(){noise(0.14,0.22,500);tone(220,0.14,'sine',0.16,110);},
    net:function(){noise(0.3,0.2,2600);noise(0.45,0.1,1200,0.05);},
    whistle:function(n){for(var i=0;i<(n||1);i++)tone(2350,0.16,'square',0.055,2250,i*0.22);},
    crowd:function(big){noise(big?1.6:0.9,big?0.2:0.12,900);noise(big?1.3:0.7,0.09,1600,0.12);
      [523,659,784,1046].forEach(function(f,i){tone(f,0.22,'square',0.07,null,i*0.09);});},
    groan:function(){noise(0.7,0.1,600);tone(196,0.4,'sawtooth',0.05,147);},
    draft:function(){[659,784,988].forEach(function(f,i){tone(f,0.16,'triangle',0.12,null,i*0.08);});},
    clear:function(){[523,659,784,1046,1318].forEach(function(f,i){tone(f,0.24,'sine',0.14,null,i*0.1);});this.whistle(3);},
    bgmStart:bgmStart,bgmStop:bgmStop,
    setIntensity:function(v){intensity=v;},
    toggle:function(){on=!on;save.bgm=on?1:0;persist();if(!on)bgmStop();else bgmStart();return on;},
    isOn:function(){return on;}
  };
})();
window.GameSFX=GameSFX;


window.POINT_SFX=window.GameSFX;
})();
