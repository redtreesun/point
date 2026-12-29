/* POINT STUDIO — 070 e스포츠 감독 v4 · BGM·효과음 코드 (v4 게임에서 추출) */
/* 138BPM 레이어 BGM: setIntensity(0=경영,1=경기,2=막판/결승) */
(function(){
function rnd(a,b){return a+Math.random()*(b-a);}
var CFG={"bgm":{"bpm":138,"scale":"min","lead":"square","bass":"square","perc":"hat","mel":[0,2,5,3,4,1,2,0]}};
/* ---------- 사운드: 레이어 BGM(138BPM) + 지령 피치 래더 ---------- */
var GameSFX=(function(){
  var ac=null,master=null,bgmTimer=null,step=0,on=true,intensity=0;
  function ensure(){if(!ac){try{ac=new(window.AudioContext||window.webkitAudioContext)();master=ac.createGain();master.gain.value=0.22;
    var comp=ac.createDynamicsCompressor();master.connect(comp);comp.connect(ac.destination);}catch(e){}}
    if(ac&&ac.state==='suspended')ac.resume();return ac;}
  function tone(f,d,type,vol,slide,delay){var a=ensure();if(!a||!on)return;var t0=a.currentTime+(delay||0);
    var o=a.createOscillator(),g=a.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t0);
    if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(30,slide),t0+d);
    g.gain.setValueAtTime(vol||0.2,t0);g.gain.exponentialRampToValueAtTime(0.001,t0+d);
    o.connect(g);g.connect(master);o.start(t0);o.stop(t0+d+0.03);}
  function noise(d,vol,fc){var a=ensure();if(!a||!on)return;var n=a.createBufferSource();
    var buf=a.createBuffer(1,Math.max(1,a.sampleRate*d),a.sampleRate),dd=buf.getChannelData(0);
    for(var i=0;i<dd.length;i++)dd[i]=(Math.random()*2-1)*(1-i/dd.length);n.buffer=buf;
    var g=a.createGain();g.gain.value=vol||0.15;var f=a.createBiquadFilter();f.type='bandpass';f.frequency.value=fc||3000;
    n.connect(f);f.connect(g);g.connect(master);n.start();}
  var SCALE=[0,2,3,5,7,8,10],CHORDS=[[0,3,7],[ -4,0,3],[-2,2,5],[-5,-1,2]];
  var BASS=[0,-1,0,-1,0,-1,3,-1,0,-1,0,-1,5,-1,3,2];
  function bgmStart(){var a=ensure();if(!a||!on)return;if(bgmTimer)clearInterval(bgmTimer);
    var spb=60/CFG.bgm.bpm/2;step=0;
    bgmTimer=setInterval(function(){if(!on)return;var s=step++,bar=(s>>4)%4,st=s%16;
      var chord=CHORDS[bar],root=110*Math.pow(2,chord[0]/12);
      if(st%4===0)tone(root/2,spb*3.4,'sine',0.10);                       // 킥/루트
      if(BASS[st]>=0)tone(root*Math.pow(2,SCALE[BASS[st]%7]/12),spb*0.9,'square',0.055); // 베이스라인
      if(st%2===1)noise(0.03,0.035,7000);                                  // 햇
      if(st===4||st===12)noise(0.09,0.07,1800);                            // 스네어
      if(intensity>=1){var mel=CFG.bgm.mel,deg=SCALE[Math.abs(mel[s%mel.length])%7]+12;
        tone(220*Math.pow(2,deg/12),spb*0.95,'square',0.06);}              // 리드
      if(intensity>=2&&st%2===0){var arp=chord[(s>>1)%3]+24;
        tone(110*Math.pow(2,arp/12),spb*0.8,'triangle',0.05);}             // 아르페지오
      if(intensity>=1&&st===0)chord.forEach(function(n){tone(220*Math.pow(2,n/12),spb*14,'triangle',0.022);}); // 패드
    },spb*1000);}
  function bgmStop(){if(bgmTimer){clearInterval(bgmTimer);bgmTimer=null;}}
  return{
    unlock:function(){ensure();},
    setIntensity:function(n){intensity=n;},
    draft:function(){[660,880,1320].forEach(function(f,i){tone(f,0.12,'triangle',0.12,null,i*0.06);});},
    perfect:function(combo){var f=740*Math.pow(2,Math.min(combo,12)/12);tone(f,0.14,'square',0.13,f*1.5);noise(0.05,0.05,6000);},
    good:function(){tone(620,0.1,'triangle',0.11,840);},
    miss:function(){tone(220,0.18,'sawtooth',0.1,130);},
    hit:function(){noise(0.05,0.08,2400);tone(420,0.06,'square',0.07,220);},
    kill:function(){tone(980,0.12,'square',0.1,1500);setTimeout(function(){tone(1470,0.14,'square',0.09);},70);},
    ult:function(){tone(180,0.5,'sawtooth',0.16,1400);noise(0.4,0.14,900);[523,659,784,1046].forEach(function(f,i){tone(f,0.3,'square',0.1,null,0.12+i*0.07);});},
    alarm:function(){[0,1,2].forEach(function(i){tone(880,0.14,'square',0.12,660,i*0.18);});},
    coin:function(){tone(1180,0.07,'sine',0.12,1560);tone(1560,0.12,'sine',0.1,null,0.06);},
    hurt:function(){tone(160,0.2,'sawtooth',0.14,70);noise(0.15,0.1,700);},
    whistle:function(){tone(2300,0.16,'square',0.07);tone(2300,0.22,'square',0.07,null,0.2);},
    crowd:function(){noise(0.9,0.1,1200);noise(0.7,0.07,2000);},
    clear:function(){[523,659,784,1046,1318].forEach(function(f,i){tone(f,0.24,'triangle',0.14,null,i*0.1);});},
    lose:function(){[392,330,262,196].forEach(function(f,i){tone(f,0.3,'triangle',0.12,null,i*0.16);});},
    click:function(){tone(840,0.05,'triangle',0.07);},
    bgmStart:bgmStart,bgmStop:bgmStop,
    toggle:function(){on=!on;if(!on)bgmStop();else bgmStart();return on;},
    isOn:function(){return on;}
  };
})();
window.GameSFX=GameSFX;

/* ---------- 이펙트 ---------- */
var GameFX={parts:[],rings:[],floats:[],
  burst:function(x,y,color,n,sp){for(var i=0;i<(n||12);i++){var a=Math.random()*6.283,s=rnd(40,sp||230);
    this.parts.push({x:x,y:y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-40,life:rnd(.3,.75),t:0,c:color,r:rnd(2,4.5)});}},
  ring:function(x,y,color,maxR){this.rings.push({x:x,y:y,c:color,r:8,max:maxR||70,t:0,life:.45});},
  float:function(x,y,txt,color,big){this.floats.push({x:x,y:y,txt:txt,c:color||'#fff',t:0,life:big?1.25:.9,big:!!big});},
  update:function(dt){var i,p;
    for(i=this.parts.length-1;i>=0;i--){p=this.parts[i];p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=300*dt;if(p.t>=p.life)this.parts.splice(i,1);}
    for(i=this.rings.length-1;i>=0;i--){p=this.rings[i];p.t+=dt;p.r+=(p.max-p.r)*dt*9;if(p.t>=p.life)this.rings.splice(i,1);}
    for(i=this.floats.length-1;i>=0;i--){p=this.floats[i];p.t+=dt;p.y-=42*dt;if(p.t>=p.life)this.floats.splice(i,1);}},
  draw:function(c){var i,p,k;
    for(i=0;i<this.rings.length;i++){p=this.rings[i];k=1-p.t/p.life;c.globalAlpha=k*.9;c.strokeStyle=p.c;c.lineWidth=3;
      c.beginPath();c.arc(p.x,p.y,p.r,0,6.283);c.stroke();}
    for(i=0;i<this.parts.length;i++){p=this.parts[i];k=1-p.t/p.life;c.globalAlpha=k;c.fillStyle=p.c;
      c.beginPath();c.arc(p.x,p.y,p.r*k+0.5,0,6.283);c.fill();}
    c.globalAlpha=1;c.textAlign='center';
    for(i=0;i<this.floats.length;i++){p=this.floats[i];k=1-p.t/p.life;c.globalAlpha=Math.min(1,k*2);
      c.font='900 '+(p.big?24:15)+'px sans-serif';c.fillStyle=p.c;c.shadowColor=p.c;c.shadowBlur=10;
      c.fillText(p.txt,p.x,p.y);c.shadowBlur=0;}
    c.globalAlpha=1;},
  clear:function(){this.parts.length=this.rings.length=this.floats.length=0;}
};
window.GameFX=GameFX;

window.POINT_SFX=window.GameSFX;window.POINT_FX=window.GameFX;
})();
