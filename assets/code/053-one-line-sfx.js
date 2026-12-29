/* POINT STUDIO — 053 한 획 베기 v4 · BGM·효과음 (v4에서 추출) 고토·태고·샤쿠하치 96BPM hira */
(function(){
var W=390,H=800;function rnd(a,b){return a+Math.random()*(b-a);}function pick(a){return a[(Math.random()*a.length)|0];}function clamp(v,a,b){return v<a?a:v>b?b:v;}function dist(x1,y1,x2,y2){var dx=x1-x2,dy=y1-y2;return Math.sqrt(dx*dx+dy*dy);}var PAL=['#e9e4d8','#2f2f2f','#b23a48','#cfc8b8','#8d99ae'];var save={bgm:1};function persist(){}
var GameSFX=(function(){
 var ac=null,master=null,timer=null,step=0,on=save.bgm!==0,inten=0;
 function ensure(){if(!ac){try{ac=new(window.AudioContext||window.webkitAudioContext)();master=ac.createGain();master.gain.value=.24;
  var comp=ac.createDynamicsCompressor();master.connect(comp);comp.connect(ac.destination);}catch(e){}}
  if(ac&&ac.state==='suspended')ac.resume();return ac;}
 function tone(f,d,type,vol,slide,delay){var a=ensure();if(!a||!on)return;var t0=a.currentTime+(delay||0);
  var o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t0);
  if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(30,slide),t0+d);
  g.gain.setValueAtTime(vol||.15,t0);g.gain.exponentialRampToValueAtTime(.001,t0+d);
  o.connect(g);g.connect(master);o.start(t0);o.stop(t0+d+.03);}
 function noiseBuf(d){var a=ensure(),buf=a.createBuffer(1,a.sampleRate*d,a.sampleRate),dd=buf.getChannelData(0);
  for(var i=0;i<dd.length;i++)dd[i]=Math.random()*2-1;return buf;}
 function noise(d,vol,f0,f1,type,delay){var a=ensure();if(!a||!on)return;var t0=a.currentTime+(delay||0);
  var n=a.createBufferSource();n.buffer=noiseBuf(d);var fl=a.createBiquadFilter();fl.type=type||'bandpass';fl.Q.value=1.1;
  fl.frequency.setValueAtTime(f0||1200,t0);if(f1)fl.frequency.exponentialRampToValueAtTime(f1,t0+d);
  var g=a.createGain();g.gain.setValueAtTime(vol,t0);g.gain.exponentialRampToValueAtTime(.001,t0+d);
  n.connect(fl);fl.connect(g);g.connect(master);n.start(t0);}
 function koto(f,vol,delay){tone(f,.5,'triangle',vol,null,delay);tone(f*2,.22,'sine',vol*.45,null,delay);tone(f*3.01,.1,'sine',vol*.15,null,delay);}
 function taiko(vol,delay){tone(92,.34,'sine',vol,44,delay);noise(.09,vol*.35,300,120,'lowpass',delay);}
 var SCALE=[0,2,4,7,9],MEL=[0,2,1,3,2,4,3,2,1,2,0,-1,0,2,4,3],ROOT=196;
 function bgmStart(){var a=ensure();if(!a||!on)return;if(timer)clearInterval(timer);step=0;
  var spb=60/96/2;
  timer=setInterval(function(){if(!on)return;var s=step++,bar=(s/8)|0;
   var deg=MEL[s%16],f=ROOT*Math.pow(2,(SCALE[((deg%5)+5)%5]+12*Math.floor(deg/5))/12);
   if(s%2===0||inten>1)koto(f*2,.075);
   if(s%8===0){koto(ROOT/2,.12);taiko(.16);}
   if(inten>=1&&s%8===4)taiko(.11);
   if(inten>=2&&s%4===2)noise(.05,.05,5000,3000,'highpass');
   if(inten>=3&&s%2===1)koto(f*4,.028);
   if(s%16===12)noise(.7,.018,900,1400); /* 샤쿠하치 숨결 */
   if(bar%4===3&&s%8===6)tone(ROOT*3,.6,'sine',.03,ROOT*2.98);
  },spb*1000);}
 function bgmStop(){if(timer){clearInterval(timer);timer=null;}}
 return{ensure:ensure,
  slash:function(n){noise(.16,.20,3200,500);if(n>2)noise(.22,.14,4200,700,'bandpass',.04);},
  hit:function(c){tone(c?1500:640,.09,'square',.10,c?2200:300);noise(.07,.12,1800,600);},
  clang:function(){tone(2100,.16,'square',.07,1900);tone(3150,.1,'sine',.06);},
  counter:function(){tone(1560,.3,'sine',.16,2340);noise(.3,.1,6000,1500,'highpass');},
  hurt:function(){tone(150,.22,'sawtooth',.16,70);taiko(.2);},
  coin:function(){tone(1240,.08,'sine',.09,1860);},
  level:function(){[392,523,659,784].forEach(function(f,i){koto(f,.12,i*.09);});},
  ult:function(){noise(.6,.22,400,5200);taiko(.3,.1);tone(98,.7,'sine',.2,49,.1);},
  boss:function(){taiko(.3);taiko(.3,.28);tone(110,.8,'sawtooth',.06,104);},
  clear:function(){[523,659,784,1046,1318].forEach(function(f,i){koto(f,.13,i*.1);});},
  setIntensity:function(v){inten=v;},
  bgmStart:bgmStart,bgmStop:bgmStop,
  toggle:function(){on=!on;save.bgm=on?1:0;persist();if(!on)bgmStop();else bgmStart();return on;},
  isOn:function(){return on;}};
})();
window.GameSFX=GameSFX;


window.POINT_SFX=window.GameSFX;
})();
