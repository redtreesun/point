/* POINT STUDIO — 056 도미노 연쇄 v4 · BGM·효과음 코드 (v4 게임에서 추출)
   사용: <script src="056-domino-rush-sfx.js"></script>
   → window.GameSFX.{bgmStart,bgmStop,setIntensity,clack,place,rotate,glass,boom,coin,hurt,horn,bossRoar,fever,choose,clear,fail,toggle}
   clack(chain): 연쇄 단계마다 음정이 오르는 목재 '딱' 소리 */
(function(){
'use strict';
var CFG={bgm:{bpm:124,scale:'min',lead:'square',bass:'sawtooth',perc:'hat',
 mel:[0,2,3,5,7,5,3,2,0,2,3,5,4,3,2,1]}};
var save={bgm:1};function persist(){}
function clamp(v,a,b){return v<a?a:(v>b?b:v);}
var GameSFX=(function(){
  var ac=null,master=null,bgmTimer=null,step=0,on=save.bgm!==0,intensity=1;
  function ensure(){if(!ac){try{ac=new(window.AudioContext||window.webkitAudioContext)();
    master=ac.createGain();master.gain.value=.24;master.connect(ac.destination);}catch(e){}}
    if(ac&&ac.state==='suspended')ac.resume();return ac;}
  function tone(f,d,type,vol,slide,delay){var a=ensure();if(!a||!on)return;
    var t0=a.currentTime+(delay||0),o=a.createOscillator(),g=a.createGain();
    o.type=type||'sine';o.frequency.setValueAtTime(f,t0);
    if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(30,slide),t0+d);
    g.gain.setValueAtTime(vol||.2,t0);g.gain.exponentialRampToValueAtTime(.001,t0+d);
    o.connect(g);g.connect(master);o.start(t0);o.stop(t0+d+.03);}
  function noise(d,vol,fc,delay){var a=ensure();if(!a||!on)return;
    var t0=a.currentTime+(delay||0),n=a.createBufferSource();
    var buf=a.createBuffer(1,Math.max(1,a.sampleRate*d|0),a.sampleRate),dd=buf.getChannelData(0);
    for(var i=0;i<dd.length;i++)dd[i]=(Math.random()*2-1)*(1-i/dd.length);
    n.buffer=buf;var g=a.createGain();g.gain.value=vol||.15;
    var f=a.createBiquadFilter();f.type=fc?'bandpass':'highpass';f.frequency.value=fc||1200;
    n.connect(f);f.connect(g);g.connect(master);n.start(t0);}
  /* 목재 '딱' — 연쇄 단계마다 음정이 오르는 핵심 손맛 */
  function clack(chain){var base=420*Math.pow(2,Math.min(chain||1,12)/12);
    noise(.05,.20,base*2.2);tone(base,.09,'triangle',.16,base*.55);
    if(chain>=4)tone(base*2,.12,'sine',.07);}
  var SCALES={min:[0,2,3,5,7,8,10]};
  function bgmStart(){var a=ensure();if(!a||!on)return;if(bgmTimer)clearInterval(bgmTimer);
    var b=CFG.bgm,scale=SCALES.min,spb=60/b.bpm/2;step=0;
    var bassLine=[0,0,7,0, 5,5,3,5, 0,0,7,0, 10,8,7,5];
    bgmTimer=setInterval(function(){if(!on)return;var s=step++,bar=(s>>4)%4;
      var mel=b.mel,deg=scale[Math.abs(mel[s%mel.length])%scale.length]+(bar===3?12:0);
      var f=220*Math.pow(2,deg/12);
      if(intensity>=1)tone(f,spb*.92,'square',.055);
      if(s%2===0){var bd=bassLine[s%16];tone(110*Math.pow(2,bd/12),spb*1.5,'sawtooth',.075);}
      if(s%8===0){tone(65,.22,'sine',.20,42);noise(.08,.05,300);}        /* 북 */
      if(intensity>=2&&s%2===1)noise(.025,.035);                          /* 햇 */
      if(intensity>=2&&s%4===2){noise(.04,.09,900);tone(330,.05,'triangle',.05,190);} /* 목탁 */
      if(intensity>=3&&s%4===0)tone(f*2,spb*.8,'triangle',.04);          /* 보스 옥타브 */
      if(bar===3&&s%16===14)tone(196,spb*2,'square',.05,147);
    },spb*1000);}
  function bgmStop(){if(bgmTimer){clearInterval(bgmTimer);bgmTimer=null;}}
  return{
    ensure:ensure,clack:clack,
    place:function(){noise(.06,.14,700);tone(240,.1,'triangle',.14,150);},
    rotate:function(){tone(660,.05,'square',.06,880);},
    select:function(){tone(880,.05,'sine',.07,1180);},
    deny:function(){tone(150,.14,'square',.09,110);},
    glass:function(){[1560,2090,2630].forEach(function(f,i){tone(f,.16,'sine',.06,f*.7,i*.03);});noise(.12,.08,4200);},
    boom:function(){tone(90,.3,'sine',.24,38);noise(.25,.16,240);},
    coin:function(){tone(1240,.07,'sine',.09,1660);},
    hurt:function(){tone(150,.2,'sawtooth',.16,70);noise(.15,.1,400);},
    horn:function(){[196,262,392].forEach(function(f,i){tone(f,.32,'sawtooth',.07,f,i*.09);});},
    bossRoar:function(){tone(82,.7,'sawtooth',.2,49);tone(123,.7,'square',.1,73,.05);noise(.5,.1,220);},
    fever:function(){[523,659,784,1046,1318].forEach(function(f,i){tone(f,.2,'triangle',.11,f,i*.06);});},
    choose:function(){tone(784,.12,'sine',.1);tone(1046,.18,'sine',.1,1046,.09);},
    clear:function(){[523,659,784,1046].forEach(function(f,i){tone(f,.22,'sine',.13,f,i*.1);});},
    fail:function(){[392,330,262,196].forEach(function(f,i){tone(f,.26,'triangle',.12,f*.94,i*.14);});},
    hit:function(){clack(1);},shoot:function(){tone(880,.05,'triangle',.06,600);},
    setIntensity:function(n){intensity=clamp(n,0,3);},
    bgmStart:bgmStart,bgmStop:bgmStop,
    toggle:function(){on=!on;save.bgm=on?1:0;persist();if(!on)bgmStop();else bgmStart();return on;},
    isOn:function(){return on;}
  };
})();
window.GameSFX=GameSFX;

window.POINT_SFX=window.GameSFX;
})();
