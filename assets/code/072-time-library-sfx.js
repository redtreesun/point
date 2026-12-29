/* POINT STUDIO — 072 시간 도서관 v4 · BGM·효과음 (92BPM 레이어드: 하프·패드·시계 초침·종) */
(function(){
'use strict';
var GameSFX=(function(){
  var ac=null,master=null,bgmTimer=null,step=0,on=true,intensity=0,mode='explore';
  function ensure(){
    if(!ac){try{ac=new (window.AudioContext||window.webkitAudioContext)();
      master=ac.createGain();master.gain.value=0.24;
      var comp=ac.createDynamicsCompressor();master.connect(comp);comp.connect(ac.destination);
    }catch(e){}}
    if(ac&&ac.state==='suspended')ac.resume();
    return ac;
  }
  function tone(f,d,type,vol,slide,delay){
    var a=ensure();if(!a||!on)return;
    var t0=a.currentTime+(delay||0);
    var o=a.createOscillator(),g=a.createGain();
    o.type=type||'sine';o.frequency.setValueAtTime(f,t0);
    if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(30,slide),t0+d);
    g.gain.setValueAtTime(0.0001,t0);
    g.gain.exponentialRampToValueAtTime(vol||0.15,t0+0.012);
    g.gain.exponentialRampToValueAtTime(0.001,t0+d);
    o.connect(g);g.connect(master);o.start(t0);o.stop(t0+d+0.05);
  }
  function noise(d,vol,fc,delay){
    var a=ensure();if(!a||!on)return;
    var t0=a.currentTime+(delay||0);
    var n=a.createBufferSource(),buf=a.createBuffer(1,Math.max(1,a.sampleRate*d),a.sampleRate),dd=buf.getChannelData(0);
    for(var i=0;i<dd.length;i++)dd[i]=(Math.random()*2-1)*(1-i/dd.length);
    n.buffer=buf;
    var f=a.createBiquadFilter();f.type='bandpass';f.frequency.value=fc||1200;f.Q.value=0.8;
    var g=a.createGain();g.gain.value=vol||0.12;
    n.connect(f);f.connect(g);g.connect(master);n.start(t0);
  }
  function bell(f,vol,delay){tone(f,1.6,'sine',vol||0.16,null,delay);tone(f*2.76,0.9,'sine',(vol||0.16)*0.4,null,delay);tone(f*5.4,0.4,'sine',(vol||0.16)*0.15,null,delay);}
  /* C major → Am → F → G, 92BPM 8분음표 */
  var CHORDS=[[261.6,329.6,392],[220,261.6,329.6],[174.6,220,261.6],[196,246.9,293.7]];
  var MEL=[4,2,0,2, 4,4,2,-1, 0,2,4,5, 4,2,1,-1];
  var SCALE=[0,2,4,5,7,9,11,12,14];
  function bgmStart(m){
    mode=m||mode;var a=ensure();if(!a||!on)return;
    if(bgmTimer)clearInterval(bgmTimer);
    var spb=60/92/2;step=0;
    bgmTimer=setInterval(function(){
      if(!on)return;
      var s=step++,bar=Math.floor(s/8)%4,ch=CHORDS[bar];
      /* 패드: 마디 시작 */
      if(s%8===0)ch.forEach(function(f){tone(f,spb*8,'triangle',0.028);tone(f*2,spb*8,'sine',0.012);});
      /* 베이스 */
      if(s%4===0)tone(ch[0]/2,spb*3.4,'sine',0.11);
      if(s%8===6)tone(ch[0]/2*1.5,spb*1.6,'sine',0.07);
      /* 하프 아르페지오 */
      var arp=ch[s%3]*(s%6>=3?2:1);
      tone(arp,spb*1.7,'triangle',0.045);
      /* 멜로디 */
      var deg=MEL[s%16];
      if(deg>=0)tone(261.6*Math.pow(2,SCALE[deg]/12),spb*1.9,'sine',mode==='boss'?0.075:0.06);
      /* 시계 초침 */
      noise(0.015,s%2?0.018:0.03,4200);
      if(intensity>=2&&s%2===0)noise(0.02,0.045,3000);
      /* 보스: 저음 펄스+종 */
      if(mode==='boss'){
        if(s%4===2)tone(65.4,spb*1.4,'sawtooth',0.05,55);
        if(s%16===0)bell(392,0.05);
      }
      if(intensity>=1&&s%8===4)noise(0.05,0.035,900);
    },spb*1000);
  }
  function bgmStop(){if(bgmTimer){clearInterval(bgmTimer);bgmTimer=null;}}
  return {
    ensure:ensure,
    setIntensity:function(v){intensity=v;},
    setMode:function(m){if(m!==mode){mode=m;if(bgmTimer)bgmStart(m);}else mode=m;},
    hit:function(){noise(0.09,0.16,700);tone(300,0.1,'square',0.1,140);},
    crit:function(){noise(0.14,0.2,1600);tone(880,0.18,'triangle',0.16,1760);bell(1318,0.07);},
    light:function(){tone(1046,0.32,'sine',0.13,2093);tone(1568,0.26,'triangle',0.08,2349,0.05);},
    warp:function(){tone(1200,0.4,'sine',0.13,300);tone(600,0.4,'triangle',0.09,150,0.06);noise(0.3,0.05,2400);},
    hurt:function(){tone(170,0.2,'sawtooth',0.14,75);noise(0.12,0.1,500);},
    defend:function(){tone(440,0.16,'triangle',0.1,440);tone(660,0.2,'sine',0.08,null,0.04);},
    breakSfx:function(){noise(0.25,0.22,2800);bell(1568,0.12);tone(784,0.3,'square',0.07,392,0.03);},
    heal:function(){[523,659,784].forEach(function(f,i){tone(f,0.24,'sine',0.1,null,i*0.07);});},
    coin:function(){tone(1180,0.08,'sine',0.11,1560);tone(1560,0.14,'sine',0.09,null,0.06);},
    page:function(){noise(0.16,0.09,1800);noise(0.12,0.06,2600,0.07);},
    step:function(){noise(0.05,0.05,600);},
    select:function(){tone(740,0.07,'triangle',0.08,880);},
    clue:function(){[659,784,988,1318].forEach(function(f,i){bell(f,0.09,i*0.1);});},
    levelup:function(){[523,659,784,1046,1318].forEach(function(f,i){tone(f,0.3,'triangle',0.12,null,i*0.09);});bell(1568,0.08,0.45);},
    relic:function(){bell(880,0.12);bell(1174,0.1,0.12);bell(1568,0.09,0.24);},
    boss:function(){bell(196,0.2);bell(196,0.18,0.5);tone(98,1.2,'sawtooth',0.09,73);},
    loopBell:function(){for(var i=0;i<3;i++)bell(261.6,0.2,i*0.55);},
    tick:function(){noise(0.02,0.06,4200);},
    clear:function(){[523,659,784,1046].forEach(function(f,i){bell(f,0.11,i*0.13);});},
    shoot:function(){tone(880,0.06,'triangle',0.07,600);},
    toggle:function(){on=!on;if(!on)bgmStop();else bgmStart(mode);return on;},
    isOn:function(){return on;},
    bgmStart:bgmStart,bgmStop:bgmStop
  };
})();
window.GameSFX=GameSFX;
window.POINT_SFX=window.GameSFX;
})();
