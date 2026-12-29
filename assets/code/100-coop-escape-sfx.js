/* #100 협동 탈출 방 v2 — 사운드 추출본 (WebAudio 절차 생성) */
(function(){
const TAU=Math.PI*2;
/* ================= 사운드 ================= */
window.GameSFX=(function(){
 let ac=null,master=null,muted=false,bgmTimer=null,step=0,intensity=1;
 function ensure(){if(ac)return true;try{ac=new(window.AudioContext||window.webkitAudioContext)();
  master=ac.createGain();master.gain.value=.5;master.connect(ac.destination);}catch(e){return false;}return true;}
 function tone(f,d,type,vol,slide,delay){if(muted||!ensure())return;const t=ac.currentTime+(delay||0);
  const o=ac.createOscillator(),g=ac.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t);
  if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(30,slide),t+d);
  g.gain.setValueAtTime(vol||.15,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);
  o.connect(g);g.connect(master);o.start(t);o.stop(t+d+.02);}
 function noise(d,vol,fc,delay){if(muted||!ensure())return;const t=ac.currentTime+(delay||0);
  const len=ac.sampleRate*d,buf=ac.createBuffer(1,len,ac.sampleRate),ch=buf.getChannelData(0);
  for(let i=0;i<len;i++)ch[i]=(Math.random()*2-1)*(1-i/len);
  const src=ac.createBufferSource();src.buffer=buf;const f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=fc||1200;
  const g=ac.createGain();g.gain.value=vol||.12;src.connect(f);f.connect(g);g.connect(master);src.start(t);}
 const scale=[0,3,5,7,10,12,15];
 function bgmStart(){if(bgmTimer||muted)return;ensure();if(!ac)return;
  const bpm=138,spb=60/bpm/2;
  bgmTimer=setInterval(()=>{if(muted)return;const s=step++;
   const bass=[45,45,48,43][(s>>3)%4];
   if(s%2===0)tone(440*Math.pow(2,(bass-69)/12),spb*1.8,'triangle',.10);
   const arp=[0,2,4,5,4,2][s%6]+(intensity>=2?7:0);
   tone(440*Math.pow(2,(57+scale[arp%7]+12*Math.floor(arp/7)-69)/12),spb*.9,'square',.028);
   if(s%4===2)noise(.03,.035,6000);
   if(intensity>=2&&s%8===0)tone(110,spb*3,'sawtooth',.05,55);
  },spb*1000);}
 function bgmStop(){if(bgmTimer){clearInterval(bgmTimer);bgmTimer=null;}}
 return{
  unlock(){ensure();if(ac&&ac.state==='suspended')ac.resume();},
  setMuted(m){muted=m;if(m)bgmStop();},isMuted(){return muted;},
  setIntensity(i){intensity=i;},bgmStart,bgmStop,
  step(){noise(.05,.03,500);},swap(){tone(620,.09,'sine',.12,980);tone(930,.12,'sine',.09,1240,.05);},
  key(){[880,1174,1568].forEach((f,i)=>tone(f,.16,'triangle',.14,null,i*.07));},
  pad(on){tone(on?392:330,.18,'sine',.13,on?587:262);},
  gate(){noise(.7,.16,700);tone(98,.8,'sawtooth',.10,65);[523,659,784].forEach((f,i)=>tone(f,.3,'triangle',.11,null,.25+i*.1));},
  stun(){tone(1400,.22,'square',.12,180);noise(.18,.14,3000);},
  alarm(){tone(740,.16,'square',.09,990);tone(740,.16,'square',.09,990,.2);},
  caught(){tone(220,.5,'sawtooth',.16,70);noise(.4,.18,600);},
  hurt(){tone(180,.2,'square',.13,90);},
  clear(){[523,659,784,1046,1318].forEach((f,i)=>tone(f,.4,'triangle',.14,null,i*.11));},
  pick(){tone(740,.1,'triangle',.12,1100);},
  deny(){tone(160,.15,'square',.1,120);},
  tick(){tone(1200,.05,'square',.05);}
 };
})();


})();
