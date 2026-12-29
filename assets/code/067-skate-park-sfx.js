/* POINT STUDIO — 067 스케이트보드 파크 ULTRA v4 · BGM·효과음 코드 (v4 게임에서 추출) */
/* 128BPM min 레이어드 BGM (킥/스네어/햇/베이스 + 아르페지오 + 보스 패드, setIntensity 0~2) */
/* SFX: ollie/flip/land/bail/grindStart·Stop/coin/cheer/rival/boss/clear */
(function(){
var CFG={"bgm":{"bpm":128,"scale":"min","lead":"square","bass":"triangle","perc":"hat"}};
var GameSFX=(function(){
  var ac=null,master=null,bgmTimer=null,step=0,on=true,intensity=0,grindNodes=null;
  function ensure(){if(!ac){try{ac=new (window.AudioContext||window.webkitAudioContext)();master=ac.createGain();master.gain.value=0.22;master.connect(ac.destination);}catch(e){}}
    if(ac&&ac.state==='suspended')ac.resume();return ac;}
  function tone(f,d,type,vol,slide,delay){var a=ensure();if(!a||!on)return;var t0=a.currentTime+(delay||0);
    var o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t0);
    if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(30,slide),t0+d);
    g.gain.setValueAtTime(vol||0.2,t0);g.gain.exponentialRampToValueAtTime(0.001,t0+d);
    o.connect(g);g.connect(master);o.start(t0);o.stop(t0+d+0.03);}
  function noise(d,vol,fc,delay){var a=ensure();if(!a||!on)return;var t0=a.currentTime+(delay||0);
    var n=a.createBufferSource(),buf=a.createBuffer(1,Math.max(1,a.sampleRate*d|0),a.sampleRate),dd=buf.getChannelData(0);
    for(var i=0;i<dd.length;i++)dd[i]=(Math.random()*2-1)*(1-i/dd.length);
    n.buffer=buf;var g=a.createGain();g.gain.value=vol||0.15;
    if(fc&&a.createBiquadFilter){var f=a.createBiquadFilter();f.type='bandpass';f.frequency.value=fc;f.Q.value=0.8;n.connect(f);f.connect(g);}
    else n.connect(g);
    g.connect(master);n.start(t0);}
  /* Am - F - C - G 코드 진행 (근음 Hz) */
  var CHORDS=[110,87.31,130.81,98],ARP=[0,3,7,12,7,3,10,7];
  function bgmStart(){var a=ensure();if(!a||!on)return;if(bgmTimer)clearInterval(bgmTimer);step=0;
    var spb=60/CFG.bgm.bpm/2;
    bgmTimer=setInterval(function(){if(!on)return;var s=step++,bar=(s>>3)%4,beat=s%8,root=CHORDS[bar];
      if(beat%2===0)tone(58,0.14,'sine',0.32,38);                       /* 킥 */
      if(beat===2||beat===6)noise(0.09,0.16,1800);                      /* 스네어 */
      if(beat%2===1)noise(0.03,0.05,7000);                              /* 햇 */
      if(beat%2===0)tone(root,spb*0.95,'triangle',0.17);                /* 베이스 */
      if(intensity>=1){var deg=ARP[s%8];tone(root*4*Math.pow(2,deg/12),spb*0.9,'square',0.055);} /* 아르페지오 */
      if(intensity>=2&&beat===0){tone(root*2,spb*7,'sawtooth',0.035);tone(root*2*Math.pow(2,7/12),spb*7,'sawtooth',0.028);} /* 보스 패드 */
      if(intensity>=1&&beat===7)noise(0.05,0.07,3000);
    },spb*1000);}
  function bgmStop(){if(bgmTimer){clearInterval(bgmTimer);bgmTimer=null;}grindStop();}
  function grindStart(){var a=ensure();if(!a||!on||grindNodes)return;
    try{var n=a.createBufferSource(),buf=a.createBuffer(1,a.sampleRate,a.sampleRate),dd=buf.getChannelData(0);
      for(var i=0;i<dd.length;i++)dd[i]=Math.random()*2-1;
      n.buffer=buf;n.loop=true;var f=a.createBiquadFilter();f.type='bandpass';f.frequency.value=2600;f.Q.value=2;
      var g=a.createGain();g.gain.value=0.055;n.connect(f);f.connect(g);g.connect(master);n.start();
      grindNodes={n:n,g:g};}catch(e){}}
  function grindStop(){if(grindNodes){try{grindNodes.n.stop();}catch(e){}grindNodes=null;}}
  var PENTA=[523,587,659,784,880,1046,1174,1318];
  return{
    ui:function(){tone(660,0.06,'triangle',0.1,880);},
    ollie:function(ch){noise(0.07,0.16,900);tone(220+ch*220,0.14,'square',0.1,520+ch*300);},
    flip:function(i){noise(0.09,0.1,2400);tone(PENTA[Math.min(i,PENTA.length-1)],0.11,'square',0.11);},
    wrong:function(){tone(180,0.14,'sawtooth',0.13,110);},
    land:function(perfect){noise(0.08,0.18,500);tone(perfect?392:196,0.16,'triangle',0.16,perfect?784:130);
      if(perfect){[784,988,1174].forEach(function(f,i){tone(f,0.16,'sine',0.13,null,i*0.06);});}},
    bail:function(){noise(0.3,0.24,700);tone(300,0.35,'sawtooth',0.15,60);},
    grindStart:grindStart,grindStop:grindStop,
    coin:function(){tone(1180,0.07,'sine',0.11,1560);},
    cheer:function(big){noise(big?0.9:0.45,big?0.2:0.11,1100);if(big)[523,659,784,1046].forEach(function(f,i){tone(f,0.22,'square',0.08,null,i*0.09);});},
    hurt:function(){tone(160,0.16,'sawtooth',0.14,80);},
    rival:function(){tone(440,0.12,'square',0.09,330);noise(0.12,0.08,1500,0.05);},
    boss:function(){[110,110,165,110].forEach(function(f,i){tone(f,0.28,'sawtooth',0.16,f*0.94,i*0.22);});},
    clear:function(){[523,659,784,1046,1318].forEach(function(f,i){tone(f,0.2,'sine',0.14,null,i*0.09);});},
    hit:function(){tone(520,0.08,'square',0.13,240);},
    shoot:function(){tone(880,0.05,'triangle',0.07,600);},
    setIntensity:function(n){intensity=n;},
    bgmStart:bgmStart,bgmStop:bgmStop,
    toggle:function(){on=!on;if(!on)bgmStop();else bgmStart();return on;},
    isOn:function(){return on;}
  };
})();
window.GameSFX=GameSFX;

window.POINT_SFX=window.GameSFX;
})();
