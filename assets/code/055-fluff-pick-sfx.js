/* POINT STUDIO — 055 복슬복슬 털 도깨비 ULTRA v4 · BGM·효과음 코드 (게임에서 추출) */
/* 적응형 BGM: setMood('day'|'night'|'danger') · 그루밍 피치 래더 groom(gold) */
(function(){
  var CFG={"bgm":{"bpm":112}};
  var save={bgm:1}; function persist(){}

/* ---------- 사운드: 적응형 BGM(낮/밤/위기 레이어) + 그루밍 피치 래더 ---------- */
var GameSFX=(function(){
  var ac=null,master=null,bgmTimer=null,step=0,on=save.bgm!==0,mood='day',windGain=null;
  function ensure(){if(!ac){try{ac=new (window.AudioContext||window.webkitAudioContext)();
    master=ac.createGain();master.gain.value=0.24;master.connect(ac.destination);
    var nb=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate),d=nb.getChannelData(0),l=0;
    for(var i=0;i<d.length;i++){l=l*0.98+(Math.random()*2-1)*0.02;d[i]=l*8;}
    var src=ac.createBufferSource();src.buffer=nb;src.loop=true;
    var f=ac.createBiquadFilter();f.type='bandpass';f.frequency.value=480;f.Q.value=0.6;
    windGain=ac.createGain();windGain.gain.value=0;
    src.connect(f);f.connect(windGain);windGain.connect(master);src.start();
    var lfo=ac.createOscillator(),lg=ac.createGain();lfo.frequency.value=0.13;lg.gain.value=160;
    lfo.connect(lg);lg.connect(f.frequency);lfo.start();
  }catch(e){}}if(ac&&ac.state==='suspended')ac.resume();return ac;}
  function tone(f,d,type,vol,slide,delay){var a=ensure();if(!a||!on)return;
    var t0=a.currentTime+(delay||0),o=a.createOscillator(),g=a.createGain();
    o.type=type||'sine';o.frequency.setValueAtTime(f,t0);
    if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(28,slide),t0+d);
    g.gain.setValueAtTime(vol||0.18,t0);g.gain.exponentialRampToValueAtTime(0.001,t0+d);
    o.connect(g);g.connect(master);o.start(t0);o.stop(t0+d+0.03);}
  function pluck(f,d,vol,delay){tone(f,d,'triangle',vol,f*0.995,delay);tone(f*2,d*0.5,'sine',(vol||0.15)*0.35,null,delay);}
  function noise(d,vol,fc,delay){var a=ensure();if(!a||!on)return;var t0=a.currentTime+(delay||0);
    var n=a.createBufferSource(),buf=a.createBuffer(1,Math.max(1,a.sampleRate*d|0),a.sampleRate),dd=buf.getChannelData(0);
    for(var i=0;i<dd.length;i++)dd[i]=(Math.random()*2-1)*(1-i/dd.length);
    n.buffer=buf;var g=a.createGain();g.gain.value=vol||0.14;
    if(fc){var f=a.createBiquadFilter();f.type='lowpass';f.frequency.value=fc;n.connect(f);f.connect(g);}
    else n.connect(g);
    g.connect(master);n.start(t0);}
  var PENT=[0,2,4,7,9],MIN=[0,3,5,7,10];
  var MEL=[0,2,4,3,2,1,2,4, 5,4,3,2,1,2,0,-1, 0,2,4,7,5,4,3,2, 3,2,1,2,0,0,-1,0];
  var BASS=[0,-1,-1,3,-1,-1,4,-1, 0,-1,-1,3,-1,2,-1,-1];
  function bgmStart(){var a=ensure();if(!a||!on)return;if(bgmTimer)clearInterval(bgmTimer);
    var spb=60/CFG.bgm.bpm/2;step=0;
    bgmTimer=setInterval(function(){if(!on)return;var s=step++;
      var night=(mood==='night'||mood==='danger'),scale=night?MIN:PENT,root=night?196:220;
      var bar=(s>>4)%4,idx=s%32;
      if(windGain)windGain.gain.value+=(((mood==='danger')?0.16:(night?0.07:0.012))-windGain.gain.value)*0.08;
      if(!night||s%2===0){var deg=MEL[idx];
        if(deg>=0&&!(night&&idx%4===2)){var f=root*2*Math.pow(2,(scale[deg%5]+12*Math.floor(deg/5))/12);
          pluck(f,spb*1.7,night?0.07:0.105);}}
      var bd=BASS[s%16];
      if(bd>=0&&s%2===0)tone(root/2*Math.pow(2,scale[bd%5]/12),spb*2.6,'sine',0.13);
      if(!night){ /* 장구 패턴 */
        if(s%8===0)noise(0.09,0.10,900); if(s%8===3)noise(0.05,0.07,2400);
        if(s%8===4)noise(0.07,0.09,1200); if(s%8===6)noise(0.04,0.06,3000);
        if(bar===3&&s%16===14)pluck(root*4,spb*2,0.06);
      }else{
        if(s%16===0)tone(58,0.5,'sine',0.20,40);            /* 심장 북 */
        if(mood==='danger'&&s%8===4)tone(466,spb*1.4,'sawtooth',0.028,440); /* 긴장음 */
        if(s%32===24)tone(392,0.9,'sine',0.035,330);        /* 먼 울음 */
      }
    },spb*1000);}
  function bgmStop(){if(bgmTimer){clearInterval(bgmTimer);bgmTimer=null;}if(windGain)windGain.gain.value=0;}
  var groomN=0;
  return{
    setMood:function(m){mood=m;},
    groom:function(gold){var sc=PENT,deg=sc[groomN%5]+12*Math.floor((groomN%15)/5);groomN++;
      pluck(523*Math.pow(2,deg/12),0.22,0.13);noise(0.05,0.05,3800);
      if(gold)[1318,1568,2093].forEach(function(f,i){tone(f,0.3,'sine',0.1,null,i*0.06);});},
    groomReset:function(){groomN=0;},
    pop:function(){tone(rnd(600,900),0.07,'sine',0.1,1200);},
    coin:function(n){tone(1180+Math.min(600,(n||0)*40),0.08,'sine',0.09,1560);},
    heart:function(){tone(784,0.14,'sine',0.1,1046);tone(1046,0.2,'sine',0.08,null,0.07);},
    munch:function(){noise(0.07,0.12,700);noise(0.07,0.1,600,0.1);tone(300,0.1,'triangle',0.07,200,0.05);},
    chop:function(){noise(0.08,0.18,500);tone(140,0.12,'triangle',0.16,70);},
    stove:function(){noise(0.4,0.12,900);tone(196,0.35,'sine',0.08,294);},
    crackle:function(){noise(0.03,0.05,2600);},
    clean:function(){noise(0.12,0.1,1800);tone(660,0.1,'sine',0.07,880);},
    hurt:function(){tone(160,0.2,'sawtooth',0.13,80);},
    wolf:function(){tone(494,0.7,'sawtooth',0.05,740);tone(740,0.8,'sawtooth',0.045,392,0.55);},
    thief:function(){[880,1174,880,1318].forEach(function(f,i){tone(f,0.09,'square',0.05,null,i*0.08);});},
    alarm:function(){tone(880,0.16,'square',0.07);tone(880,0.16,'square',0.07,null,0.2);},
    card:function(){[523,659,784].forEach(function(f,i){pluck(f,0.3,0.1,i*0.07);});},
    dawn:function(){[392,523,659,784,1046].forEach(function(f,i){pluck(f,0.5,0.12,i*0.11);});noise(0.5,0.04,5000,0.2);},
    clear:function(){[523,659,784,1046,1318].forEach(function(f,i){tone(f,0.24,'sine',0.12,null,i*0.09);});},
    buy:function(){tone(988,0.09,'sine',0.1);tone(1318,0.14,'sine',0.1,null,0.07);},
    hit:function(){tone(520,0.08,'square',0.12,240);},
    shoot:function(){tone(880,0.05,'triangle',0.07,600);},
    bgmStart:bgmStart,bgmStop:bgmStop,
    toggle:function(){on=!on;save.bgm=on?1:0;persist();if(!on)bgmStop();else bgmStart();return on;},
    isOn:function(){return on;}
  };
})();
window.GameSFX=GameSFX;

  window.POINT_SFX=window.GameSFX;
})();
