/* POINT STUDIO — 059 고양이 밥 배달 v4 · BGM·효과음 코드 (v4 게임에서 추출)
   레이어 BGM: Am-F-C-G 코드 패드 + 펜타토닉 멜로디 + 베이스 + 로파이 퍼커션 (92BPM)
   효과음: meow(타입별 피치) · bark · thunder · golden · munch 등 Web Audio 합성 */
(function(){
'use strict';
var CFG={bgm:{bpm:92}};
var save={bgm:1};
function rnd(a,b){return a+Math.random()*(b-a);}
function pick(a){return a[Math.floor(Math.random()*a.length)];}
function persist(){}
/* ===== 사운드: 레이어 BGM + 합성 효과음 ===== */
var GameSFX=(function(){
 var ac=null,master=null,bgmTimer=null,step=0,on=save.bgm!==0,urgent=false;
 function ensure(){if(!ac){try{ac=new (window.AudioContext||window.webkitAudioContext)();
  master=ac.createGain();master.gain.value=0.24;master.connect(ac.destination);}catch(e){}}
  if(ac&&ac.state==='suspended')ac.resume();return ac;}
 function tone(f,d,type,vol,slide,delay){var a=ensure();if(!a||!on)return;
  var t0=a.currentTime+(delay||0),o=a.createOscillator(),g=a.createGain();
  o.type=type||'sine';o.frequency.setValueAtTime(f,t0);
  if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(30,slide),t0+d);
  g.gain.setValueAtTime(vol||0.15,t0);g.gain.exponentialRampToValueAtTime(0.001,t0+d);
  o.connect(g);g.connect(master);o.start(t0);o.stop(t0+d+0.03);}
 function noise(d,vol,fc,delay){var a=ensure();if(!a||!on)return;
  var t0=a.currentTime+(delay||0),n=a.createBufferSource();
  var buf=a.createBuffer(1,Math.max(1,a.sampleRate*d),a.sampleRate),dd=buf.getChannelData(0);
  for(var i=0;i<dd.length;i++)dd[i]=(Math.random()*2-1)*(1-i/dd.length);
  n.buffer=buf;var g=a.createGain();g.gain.value=vol||0.12;
  var f=a.createBiquadFilter();f.type='lowpass';f.frequency.value=fc||3000;
  n.connect(f);f.connect(g);g.connect(master);n.start(t0);}
 /* Am - F - C - G 코드 진행, 92BPM 8분음표 */
 var CHORDS=[[220,261.6,329.6],[174.6,220,261.6],[261.6,329.6,392],[196,246.9,293.7]];
 var MEL=[4,2,0,2, 4,4,2,-1, 0,2,4,7, 4,2,0,-1];
 function bgmStart(){var a=ensure();if(!a||!on)return;if(bgmTimer)clearInterval(bgmTimer);
  var spb=60/CFG.bgm.bpm/2;step=0;
  bgmTimer=setInterval(function(){if(!on)return;var s=step++;
   var bar=Math.floor(s/8)%4,ch=CHORDS[bar],beat=s%8;
   if(beat===0){ch.forEach(function(f){tone(f,spb*7.5,'triangle',0.045);});
    tone(ch[0]/2,spb*3.5,'sine',0.11);}
   if(beat===4)tone(ch[0]/2*1.5,spb*3,'triangle',0.07);
   var m=MEL[s%16];
   if(m>=0){var scale=[0,2,4,7,9,12,14,16];var f=440*Math.pow(2,scale[m]/12);
    tone(f,spb*1.7,'sine',0.075);tone(f*2,spb*0.8,'sine',0.018);}
   if(beat%2===1)noise(0.03,0.022,6000);
   if(beat===2||beat===6)noise(0.05,0.035,1800);
   if(urgent&&beat%2===0)tone(880,0.06,'square',0.02,660);
  },spb*1000);}
 function bgmStop(){if(bgmTimer){clearInterval(bgmTimer);bgmTimer=null;}}
 return{
  unlock:ensure,
  setUrgent:function(v){urgent=!!v;},
  click:function(){tone(660,0.06,'triangle',0.1,880);},
  plan:function(n){tone(520+n*60,0.09,'sine',0.12,760+n*60);},
  go:function(){[392,523,659].forEach(function(f,i){tone(f,0.14,'triangle',0.12,null,i*0.07);});
   noise(0.25,0.04,1200);},
  meow:function(pitch){var a=ensure();if(!a||!on)return;var base=620*(pitch||1);
   tone(base,0.32,'sine',0.16,base*0.72);tone(base*1.5,0.2,'triangle',0.05,base*1.05,0.03);},
  munch:function(){for(var i=0;i<3;i++)noise(0.06,0.09,900,i*0.11);},
  coin:function(){tone(1180,0.08,'sine',0.12,1560);tone(1560,0.12,'sine',0.09,null,0.06);},
  golden:function(){[784,988,1175,1568].forEach(function(f,i){tone(f,0.16,'sine',0.12,null,i*0.06);});},
  hurt:function(){tone(220,0.25,'sawtooth',0.1,110);},
  bark:function(){for(var i=0;i<2;i++){tone(180,0.09,'square',0.13,90,i*0.16);noise(0.07,0.08,700,i*0.16);}},
  thunder:function(){noise(0.9,0.16,220);tone(55,0.8,'sine',0.14,38);},
  error:function(){tone(300,0.14,'square',0.07,210);},
  clear:function(){[523,659,784,1046,1318].forEach(function(f,i){tone(f,0.24,'sine',0.13,null,i*0.1);});},
  fail:function(){[392,330,262,196].forEach(function(f,i){tone(f,0.3,'triangle',0.12,null,i*0.16);});},
  bgmStart:bgmStart,bgmStop:bgmStop,
  toggle:function(){on=!on;save.bgm=on?1:0;persist();if(!on)bgmStop();else bgmStart();return on;},
  isOn:function(){return on;}
 };
})();
window.GameSFX=GameSFX;

/* ===== juice: 파티클·플로팅 텍스트·흔들림 ===== */
var GameFX=(function(){
 var parts=[],floats=[],shake=0;
 return{
  burst:function(x,y,col,n,shape){for(var i=0;i<(n||12);i++){var a=rnd(0,6.28),v=rnd(25,110);
   parts.push({x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-45,life:rnd(.45,.95),t:0,col:col,shape:shape||'dot',r:rnd(2,4.5)});}},
  hearts:function(x,y,n){for(var i=0;i<(n||6);i++)parts.push({x:x+rnd(-16,16),y:y+rnd(-6,6),
   vx:rnd(-12,12),vy:rnd(-62,-34),life:rnd(.8,1.4),t:0,col:pick(['#ff8fab','#e07a5f','#f2cc8f']),shape:'heart',r:rnd(4,7)});},
  rain:function(w){for(var i=0;i<3;i++)parts.push({x:rnd(0,w),y:-8,vx:-55,vy:rnd(330,430),
   life:2.2,t:0,col:'rgba(174,205,255,.75)',shape:'rain',r:1.4});},
  steam:function(x,y){parts.push({x:x+rnd(-7,7),y:y,vx:rnd(-4,4),vy:rnd(-26,-16),life:rnd(.7,1.2),t:0,
   col:'rgba(255,250,235,.55)',shape:'steam',r:rnd(3,6)});},
  float:function(x,y,txt,col,big){floats.push({x:x,y:y,txt:txt,col:col||'#fdf0d5',t:0,life:1.25,big:!!big});},
  shake:function(n){shake=Math.max(shake,n);},
  update:function(dt){var i,p;
   for(i=parts.length-1;i>=0;i--){p=parts[i];p.t+=dt;if(p.t>p.life){parts.splice(i,1);continue;}
    p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.shape==='dot')p.vy+=190*dt;if(p.shape==='heart')p.x+=Math.sin(p.t*7)*14*dt;}
   for(i=floats.length-1;i>=0;i--){p=floats[i];p.t+=dt;p.y-=34*dt;if(p.t>p.life)floats.splice(i,1);}
   shake*=Math.pow(0.001,dt);if(shake<0.15)shake=0;},
  draw:function(c){var i,p,a;
   for(i=0;i<parts.length;i++){p=parts[i];a=1-p.t/p.life;c.globalAlpha=a;c.fillStyle=p.col;
    if(p.shape==='heart'){c.save();c.translate(p.x,p.y);c.scale(p.r/7,p.r/7);
     c.beginPath();c.moveTo(0,4);c.bezierCurveTo(-7,-2,-3.5,-8,0,-3.5);
     c.bezierCurveTo(3.5,-8,7,-2,0,4);c.fill();c.restore();}
    else if(p.shape==='rain'){c.strokeStyle=p.col;c.lineWidth=1.4;c.beginPath();
     c.moveTo(p.x,p.y);c.lineTo(p.x-3,p.y+13);c.stroke();}
    else{c.beginPath();c.arc(p.x,p.y,p.r*(p.shape==='steam'?(1+p.t):1),0,6.29);c.fill();}}
   c.globalAlpha=1;c.textAlign='center';
   for(i=0;i<floats.length;i++){p=floats[i];a=1-p.t/p.life;c.globalAlpha=a;
    c.font='900 '+(p.big?21:15)+'px sans-serif';c.lineWidth=4;c.strokeStyle='rgba(30,20,50,.85)';
    c.strokeText(p.txt,p.x,p.y);c.fillStyle=p.col;c.fillText(p.txt,p.x,p.y);}
   c.globalAlpha=1;},
  getShake:function(){return shake;}
 };
})();
window.GameFX=GameFX;

window.POINT_SFX=window.GameSFX;
window.POINT_FX=window.GameFX;
})();
