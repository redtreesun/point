/* POINT STUDIO — 057 컵 탑 수호자 v4.0 · BGM·효과음 코드 (v4 게임에서 추출)
   사용: <script src="057-cup-stack-sfx.js"></script>
   → window.GameSFX.{bgmStart,bgmStop,setIntensity,stackNote,shoot,pop,steam,...}
   BGM: 112BPM major, I–V–vi–IV 코드 + 베이스/멜로디/퍼커션 레이어, 보스 시 단조 전환 */
(function(){
  var CFG={bgm:{bpm:112,scale:'major',lead:'triangle',bass:'sine',perc:'lofi'}};
  function rnd(a,b){return a+Math.random()*(b-a);}
/* ---------- 사운드: GameSFX (Web Audio 절차 생성 · 레이어드 BGM) ---------- */
var GameSFX=(function(){
  var ac=null,master=null,bgmTimer=null,step=0,on=true,intensity=0,bossMode=false;
  function ensure(){if(!ac){try{ac=new (window.AudioContext||window.webkitAudioContext)();master=ac.createGain();master.gain.value=0.24;master.connect(ac.destination);}catch(e){}}if(ac&&ac.state==='suspended')ac.resume();return ac;}
  function tone(f,d,type,vol,slide,when){var a=ensure();if(!a||!on)return;var t0=a.currentTime+(when||0);var o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t0);if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(30,slide),t0+d);g.gain.setValueAtTime(vol||0.18,t0);g.gain.exponentialRampToValueAtTime(0.001,t0+d);o.connect(g);g.connect(master);o.start(t0);o.stop(t0+d+0.03);}
  function noise(d,vol,fc,when){var a=ensure();if(!a||!on)return;var t0=a.currentTime+(when||0);var n=a.createBufferSource();var buf=a.createBuffer(1,Math.max(1,a.sampleRate*d|0),a.sampleRate);var dd=buf.getChannelData(0);for(var i=0;i<dd.length;i++)dd[i]=(Math.random()*2-1)*(1-i/dd.length);n.buffer=buf;var g=a.createGain();g.gain.value=vol||0.12;var f=a.createBiquadFilter();f.type='bandpass';f.frequency.value=fc||1200;n.connect(f);f.connect(g);g.connect(master);n.start(t0);}
  /* 코드 진행 I–V–vi–IV (보스: i–VI–III–VII), 8분음표 스케줄러 */
  var CHORDS=[[0,4,7],[7,11,14],[9,12,16],[5,9,12]],BCHORDS=[[0,3,7],[-4,0,3],[3,7,10],[-2,2,5]];
  var MEL=[12,-1,16,-1,19,16,-1,14, 14,-1,19,-1,23,19,-1,16, 16,-1,21,-1,24,21,-1,19, 17,-1,21,-1,19,16,14,-1];
  var BASS=[0,-1,7,-1,0,-1,7,12];
  function nf(semi){return 261.63*Math.pow(2,semi/12);}
  function bgmStart(){var a=ensure();if(!a||!on)return;if(bgmTimer)clearInterval(bgmTimer);step=0;var spb=60/CFG.bgm.bpm/2;
    bgmTimer=setInterval(function(){if(!on)return;var s=step++,bar=(s>>3)%4,beat=s%8;
      var ch=(bossMode?BCHORDS:CHORDS)[bar];
      if(beat===0){ch.forEach(function(n){tone(nf(n-12),spb*7.5,'triangle',0.045);});}
      var b=BASS[beat];if(b>=0)tone(nf(ch[0]-24+b),spb*0.95,'sine',0.13);
      var m=MEL[s%32];if(m>=0&&(intensity>0||beat%2===0))tone(nf(m+(bossMode?-3:0)),spb*0.92,'triangle',0.085);
      if(intensity>=1&&beat%2===1)tone(nf(ch[beat%3]+12),spb*0.5,'sine',0.04);
      if(intensity>=2&&beat%4===2)noise(0.05,0.07,3000);
      if(beat%2===1)noise(0.03,0.028,6000);
      if(beat===4)noise(0.06,0.05,900);
      if(beat===0)tone(120,0.12,'sine',0.10,55);
    },spb*1000);}
  function bgmStop(){if(bgmTimer){clearInterval(bgmTimer);bgmTimer=null;}}
  var PENTA=[523.25,587.33,659.25,783.99,880,1046.5,1174.7,1318.5,1568,1760];
  return{
    ensure:ensure,bgmStart:bgmStart,bgmStop:bgmStop,
    setIntensity:function(i,b){intensity=i;bossMode=!!b;},
    toggle:function(){on=!on;if(!on)bgmStop();else bgmStart();return on;},
    isOn:function(){return on;},
    shoot:function(){tone(920,0.09,'triangle',0.10,420);noise(0.04,0.05,2400);},
    hit:function(){tone(520,0.07,'square',0.10,240);},
    pop:function(){tone(rnd(600,900),0.10,'sine',0.13,1400);noise(0.06,0.06,1800);},
    coin:function(){tone(1180,0.07,'sine',0.10,1560);tone(1760,0.09,'sine',0.07,null,0.05);},
    hurt:function(){tone(170,0.18,'sawtooth',0.13,75);noise(0.12,0.10,500);},
    stackNote:function(combo,perfect){var f=PENTA[Math.min(combo,PENTA.length-1)];tone(f,0.22,'triangle',0.16);tone(f*2,0.16,'sine',0.07);if(perfect){tone(f*1.5,0.3,'sine',0.10,null,0.05);tone(f*3,0.35,'sine',0.06,null,0.1);noise(0.15,0.05,5000);}},
    miss:function(){tone(300,0.25,'sawtooth',0.09,110);noise(0.18,0.12,700);},
    crack:function(){noise(0.14,0.16,2600);tone(220,0.14,'square',0.08,90);},
    steam:function(){noise(0.7,0.20,1600);tone(392,0.5,'sine',0.08,784);},
    glue:function(){tone(440,0.18,'sine',0.11,660);tone(660,0.22,'sine',0.09,null,0.09);},
    choose:function(){[659,880,1046].forEach(function(f,i){tone(f,0.16,'triangle',0.11,null,i*0.07);});},
    warn:function(){tone(880,0.14,'square',0.08);tone(880,0.14,'square',0.08,null,0.18);},
    boss:function(){[196,196,233,196,311].forEach(function(f,i){tone(f,0.34,'sawtooth',0.10,f*0.94,i*0.22);});noise(0.8,0.08,400,0.2);},
    clear:function(){[523,659,784,1046,1318].forEach(function(f,i){tone(f,0.24,'triangle',0.13,null,i*0.1);});},
    fail:function(){[392,330,262,196].forEach(function(f,i){tone(f,0.3,'triangle',0.11,null,i*0.16);});}
  };
})();
window.GameSFX=GameSFX;
  window.POINT_SFX=window.GameSFX;
})();
