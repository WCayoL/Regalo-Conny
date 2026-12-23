const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./room-fWZTRqWB.js","./world-CpudqFQo.js","./nexus-DQNQ2f2b.js","./base-COtrDdyk.js","./chakra-RhIVlrwO.js","./stitch-0ejKs6W3.js","./mafalda-Da5MHZx9.js","./konoha-D3P7eBFd.js","./spidey-DjGgonpW.js","./garden-BRsPyDVF.js"])))=>i.map(i=>d[i]);
(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Vu="modulepreload",Hu=function(i,t){return new URL(i,t).href},ql={},_i=function(t,e,n){let s=Promise.resolve();if(e&&e.length>0){let a=function(h){return Promise.all(h.map(u=>Promise.resolve(u).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};const o=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=(l==null?void 0:l.nonce)||(l==null?void 0:l.getAttribute("nonce"));s=a(e.map(h=>{if(h=Hu(h,n),h in ql)return;ql[h]=!0;const u=h.endsWith(".css"),f=u?'[rel="stylesheet"]':"";if(!!n)for(let v=o.length-1;v>=0;v--){const m=o[v];if(m.href===h&&(!u||m.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${f}`))return;const g=document.createElement("link");if(g.rel=u?"stylesheet":Vu,u||(g.as="script"),g.crossOrigin="",g.href=h,c&&g.setAttribute("nonce",c),document.head.appendChild(g),u)return new Promise((v,m)=>{g.addEventListener("load",v),g.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${h}`)))})}))}function r(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return s.then(a=>{for(const o of a||[])o.status==="rejected"&&r(o.reason);return t().catch(r)})},Ls=i=>440*Math.pow(2,(i-69)/12),Me=[0,4,7],rn=[0,3,7],Wn=[0,4,7,11],Xi=[0,3,7,10],Ds=[0,4,7,10],Gu={C:0,D:2,E:4,F:5,G:7,A:9,B:11};function fr(i){const t={};let e=0;for(const n of i.trim().split(/\s+/)){if(n==="|")continue;const[s,r]=n.split(":"),a=+(r||2);if(s!=="-"){const o=s.match(/^([A-G])([#b]?)(\d)$/);(t[e]||(t[e]=[])).push([12*(+o[3]+1)+Gu[o[1]]+(o[2]==="#"?1:o[2]==="b"?-1:0),a])}e+=a}return{at:t,len:e}}const Yl={menu:{bpm:64,chords:[[50,Xi],[46,Wn],[53,Wn],[48,Me]],pad:"sine",padVol:.08,lead:"sine",leadVol:.035,leadRhythm:"x...........x...",bass:"sine",bassRhythm:"x...............",octave:24,scale:[0,2,3,5,7,9,10],sparkle:!0},nexus:{bpm:76,chords:[[57,Xi],[53,Wn],[48,Wn],[55,Me]],pad:"sine",padVol:.07,lead:"triangle",leadVol:.05,leadRhythm:"x.......x...x...",bass:"sine",bassRhythm:"x...............",drums:{h:"..x...x...x...x."},octave:24,scale:[0,2,3,5,7,8,10],sparkle:!0},room:{bpm:78,chords:[[53,Wn],[52,Xi],[50,Xi],[48,Wn]],pad:"triangle",padVol:.045,lead:"sine",leadVol:.07,leadRhythm:"x..x..x...x.x...",bass:"triangle",bassRhythm:"x.....x...x.....",drums:{k:"x.......x.x.....",s:"....x.......x...",h:"x.x.x.x.x.x.x.x."},octave:24,scale:[0,2,4,5,7,9,11],lofi:!0},tropical:{bpm:100,chords:[[48,Me],[57,rn],[53,Me],[55,Ds],[48,Me],[57,rn],[50,Xi],[55,Ds]],strum:!0,bass:"triangle",bassRhythm:"x.....x.x.......",drums:{k:"x.......x.......",sh:"x.xxx.xxx.xxx.xx"},mel:fr("E5:4 G5:2 E5:2 C5:4 D5:2 E5:2 | C5:6 A4:2 -:2 C5:2 E5:4 | F5:4 E5:2 F5:2 A5:6 G5:2 | G5:8 F5:2 E5:2 D5:4 | E5:4 G5:2 A5:2 G5:4 E5:2 C5:2 | A4:4 C5:2 E5:2 A5:8 | F5:4 E5:2 D5:2 C5:4 D5:4 | D5:4 B4:4 G4:8"),voice:{type:"sine",vol:.1,glide:2,vib:!0,cut:3e3,harm:.35}},barrio:{bpm:112,chords:[[50,rn],[50,rn],[45,Ds],[45,Ds],[50,rn],[43,rn],[45,Ds],[50,rn]],bass:"triangle",bassRhythm:"x...x...x...x...",bassVol:.16,stabs:"x..x..x.x..x..x.",stabType:"triangle",stabVol:.05,stabCut:2400,drums:{s:"............x..."},mel:fr("A4:3 A4:3 A4:2 D5:6 -:2 | C#5:2 D5:2 E5:2 F5:2 E5:4 D5:4 | E5:3 E5:3 E5:2 A5:6 -:2 | G5:2 F5:2 E5:2 D5:2 C#5:8 | D5:3 F5:3 A5:2 D6:6 C6:2 | Bb5:4 A5:2 G5:2 D5:8 | G5:2 F5:2 E5:2 F5:2 E5:2 D5:2 C#5:4 | D5:8 -:2 A4:2 D4:4"),voice:{type:"sawtooth",vol:.05,cut:1700,vib:!0,detune:.12,attack:.03}},ninja:{bpm:132,chords:[[52,rn],[48,Me],[50,Me],[52,rn],[52,rn],[48,Me],[50,Me],[47,Me]],pluck:"sawtooth",bass:"triangle",bassRhythm:"x.x...x.x.x...x.",drums:{t:"x.....x...x.....",s:"....x.......x...",h:"x.x.x.x.x.x.x.x."},mel:fr("E5:2 G5:2 A5:4 B5:6 D6:2 | B5:4 A5:2 G5:2 E5:8 | D5:2 E5:2 G5:4 A5:4 G5:2 A5:2 | B5:12 -:4 | E6:4 D6:2 B5:2 A5:4 B5:2 D6:2 | E6:6 G6:2 E6:4 D6:4 | B5:4 A5:2 G5:2 A5:4 D5:4 | D#5:4 F#5:4 B5:8"),voice:{type:"sine",vol:.1,vib:!0,breath:!0,glide:1,attack:.04,cut:2800}},spidey:{bpm:140,chords:[[50,Me],[50,Me],[46,Me],[48,Me],[50,Me],[50,Me],[43,Me],[45,Me]],arp:!0,bass:"sawtooth",bassRhythm:"x.xxx.xxx.xxx.xx",bassCut:800,stabs:"x.....x...x.....",stabType:"sawtooth",stabVol:.045,stabCut:2e3,drums:{k:"x...x...x...x.x.",s:"....x.......x...",h:".x.x.x.x.x.x.x.x"},mel:fr("A4:4 D5:4 A5:6 G5:1 A5:1 | B5:4 A5:4 F#5:4 D5:4 | F5:4 Bb5:4 D6:6 C6:2 | C6:4 Bb5:2 A5:2 G5:4 E5:4 | A4:4 D5:4 A5:4 D6:4 | E6:2 D6:2 C#6:2 D6:2 A5:8 | B5:4 D6:4 G6:4 F#6:2 E6:2 | E6:4 C#6:4 A5:8"),voice:{type:"sawtooth",vol:.045,cut:2600,detune:.1,attack:.02,oct:-12}},collapse:{bpm:142,chords:[[48,rn],[44,Me],[46,Me],[43,Me]],pad:"sawtooth",padVol:.03,padCut:1400,arp:!0,lead:"square",leadVol:.03,leadRhythm:"xxxxxxxxxxxxxxxx",bass:"sawtooth",bassRhythm:"x.x.x.x.x.x.x.x.",bassCut:600,drums:{k:"x...x...x...x...",s:"....x.......x.x.",h:"xxxxxxxxxxxxxxxx"},octave:24,scale:[0,2,3,5,7,8,10]},incondicional:{bpm:70,chords:[[48,Wn]],pad:"sine",padVol:0},garden:{bpm:70,chords:[[48,Wn],[55,Me],[57,Xi],[53,Wn]],pad:"sine",padVol:.07,lead:"triangle",leadVol:.08,leadRhythm:"x...x.x.x.....x.",bass:"sine",bassRhythm:"x.......x.......",drums:{h:"....x.......x..."},octave:24,scale:[0,2,4,7,9],koto:!0,sparkle:!0},minigame:{bpm:132,chords:[[50,rn],[46,Me],[48,Me],[45,rn]],lead:"square",leadVol:.03,arp:!0,leadRhythm:"x.x.x.x.x.x.x.x.",bass:"triangle",bassRhythm:"x...x.x.x...x.x.",drums:{k:"x.....x.x.......",s:"....x.......x...",h:"x.x.x.x.x.x.x.x."},octave:24,scale:[0,2,3,5,7,9,10]}};class Wu{constructor(){this.ctx=null,this.track=null,this.musicVol=.55,this.sfxVol=.8,this.step=0,this.nextTime=0,this.timer=null,this.seed=1}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t;const e=this.ctx.createDynamicsCompressor();e.connect(this.ctx.destination),this.master=this.ctx.createGain(),this.master.gain.value=.9,this.master.connect(e),this.mus=this.ctx.createGain(),this.mus.gain.value=this.musicVol,this.mus.connect(this.master),this.sfx=this.ctx.createGain(),this.sfx.gain.value=this.sfxVol,this.sfx.connect(this.master);const n=this.ctx.sampleRate;this.noise=this.ctx.createBuffer(1,n,this.ctx.sampleRate);const s=this.noise.getChannelData(0);for(let r=0;r<n;r++)s[r]=Math.random()*2-1;if(this.pending){const r=this.pending;this.pending=null,this.play(r)}}setVolumes(t,e){this.musicVol=t,this.sfxVol=e,this.mus&&(this.mus.gain.value=t,this.sfx.gain.value=e)}hasTheme(t){var e;return!!((e=Yl[t])!=null&&e.mel)}play(t){if(!this.ctx){this.pending=t;return}if(this.trackName===t)return;this.trackName=t;const e=Yl[t];if(!e)return;const n=this.ctx.currentTime,s=this.token=(this.token||0)+1;this.mus.gain.cancelScheduledValues(n),this.mus.gain.setValueAtTime(this.mus.gain.value,n),this.mus.gain.linearRampToValueAtTime(0,n+.35),clearTimeout(this.swap),this.stopFile(),this.findFile(t).then(r=>{s===this.token&&(this.swap=setTimeout(()=>{s===this.token&&(r?(this.track=null,this.startFile(r)):(this.track=e,this.step=0,this.nextTime=this.ctx.currentTime+.05,this.seed=7),this.mus.gain.cancelScheduledValues(this.ctx.currentTime),this.mus.gain.setValueAtTime(0,this.ctx.currentTime),this.mus.gain.linearRampToValueAtTime(this.musicVol,this.ctx.currentTime+.8),this.timer||(this.timer=setInterval(()=>this.tick(),40)))},380))})}findFile(t){if(this.files||(this.files={}),!(t in this.files)){const e=`./music/${t}.mp3`;this.files[t]=fetch(e,{method:"HEAD"}).then(n=>n.ok&&/audio|mpeg|octet/.test(n.headers.get("content-type")||"")?e:null).catch(()=>null)}return this.files[t]}startFile(t){const e=new Audio(t);e.loop=!0,this.ctx.createMediaElementSource(e).connect(this.mus),e.play().catch(()=>{}),this.fileEl=e}stopFile(){const t=this.fileEl;t&&(this.fileEl=null,setTimeout(()=>{t.pause(),t.removeAttribute("src"),t.load()},400))}stopMusic(){this.track=null,this.trackName=null,this.token=(this.token||0)+1,this.stopFile()}rnd(){return this.seed=this.seed*16807%2147483647,this.seed/2147483647}tick(){const t=this.track;if(!t||!this.ctx)return;const e=60/t.bpm/4;for(;this.nextTime<this.ctx.currentTime+.12;)this.playStep(t,this.step,this.nextTime,e),this.nextTime+=e,this.step++}playStep(t,e,n,s){const r=e%16,a=Math.floor(e/16),o=a%t.chords.length;r===0&&a%(t.chords.length*2)===0&&(this.seed=7+Math.floor(a/(t.chords.length*2))%2*13);const[l,c]=t.chords[o],h=this.mus;if(t.pad&&r===0&&c.forEach(f=>this.tone(n,l+12+f,s*16,{type:t.pad,vol:t.padVol,attack:.4,release:.6,cut:t.padCut||2200,dest:h})),t.strum&&(r%4===2||r===0)&&c.forEach((f,d)=>this.tone(n+d*.018,l+24+f,.25,{type:"triangle",vol:.045,attack:.003,dest:h})),t.pluck&&r%2===0&&this.rnd()<.6&&this.tone(n,l+12+c[Math.floor(this.rnd()*c.length)],.15,{type:t.pluck,vol:.03,attack:.002,cut:1800,dest:h}),t.koto&&r%4===0&&this.tone(n,l+24+c[r/4%c.length],.9,{type:"triangle",vol:.04,attack:.002,dest:h}),t.arp&&r%2===1&&this.tone(n,l+24+c[(r>>1)%c.length],s*1.5,{type:"square",vol:.022,attack:.002,cut:2500,dest:h}),t.stabs&&t.stabs[r]==="x"&&c.forEach((f,d)=>this.tone(n+d*.006,l+12+f,s*(r===0?1.6:1.1),{type:t.stabType,vol:t.stabVol*(r===0?1.3:1),attack:.004,release:.08,cut:t.stabCut,dest:h})),t.bassRhythm[r]==="x"&&this.tone(n,l-12+(r===8&&c.length>2?c[2]:0),s*2.5,{type:t.bass,vol:t.bassVol||.13,attack:.005,cut:t.bassCut||1200,dest:h}),t.mel){const f=t.mel.at[e%t.mel.len],d=t.voice;if(f)for(const[g,v]of f){const m=g+(d.oct||0),p=s*v*.92,M={type:d.type,vol:d.vol,attack:d.attack||.015,release:.18,cut:d.cut,vib:d.vib&&v>=4,glide:d.glide,dest:h};this.tone(n,m,p,M),d.detune&&this.tone(n,m+d.detune,p,{...M,vol:d.vol*.8,vib:!1}),d.harm&&this.tone(n,m+12,p*.5,{...M,type:"triangle",vol:d.vol*d.harm,vib:!1}),d.breath&&this.noiseHit(n,Math.min(.25,p),d.vol*.25,"bandpass",Ls(m)*2,h,3)}}else if(t.leadRhythm&&t.leadRhythm[r]==="x"&&this.rnd()<.85){const f=t.scale,d=c.map(M=>M),v=this.rnd()<.55?d[Math.floor(this.rnd()*d.length)]:f[Math.floor(this.rnd()*f.length)],m=l+t.octave+v+(this.rnd()<.2?12:0),p=t.marimba?.25:s*(2+Math.floor(this.rnd()*3));this.tone(n,m,p,{type:t.lead,vol:t.leadVol,attack:t.marimba?.002:.02,vib:t.vibrato,cut:3200,dest:h})}t.sparkle&&r%8===4&&this.rnd()<.5&&this.tone(n,l+48+c[Math.floor(this.rnd()*c.length)],.6,{type:"sine",vol:.025,attack:.002,dest:h});const u=t.drums||{};u.k&&u.k[r]==="x"&&this.kick(n,h),u.t&&u.t[r]==="x"&&this.taiko(n,h),u.s&&u.s[r]==="x"&&this.snare(n,h,t.lofi?.05:.08),u.h&&u.h[r]==="x"&&this.hat(n,h,t.lofi?.02:.03),u.sh&&u.sh[r]==="x"&&this.hat(n,h,r%2?.012:.02,.03)}tone(t,e,n,{type:s="sine",vol:r=.1,attack:a=.01,release:o=.12,cut:l=0,vib:c=!1,dest:h,slide:u=0,glide:f=0}={}){const d=this.ctx,g=d.createOscillator(),v=d.createGain();g.type=s,f?(g.frequency.setValueAtTime(Ls(e-f),t),g.frequency.exponentialRampToValueAtTime(Ls(e),t+.09)):g.frequency.setValueAtTime(Ls(e),t),u&&g.frequency.exponentialRampToValueAtTime(Math.max(30,Ls(e+u)),t+n);let m=g;if(l){const p=d.createBiquadFilter();p.type="lowpass",p.frequency.value=l,g.connect(p),m=p}if(c){const p=d.createOscillator(),M=d.createGain();p.frequency.value=5.5,M.gain.value=6,p.connect(M),M.connect(g.frequency),p.start(t),p.stop(t+n+o+.05)}m.connect(v),v.connect(h||this.sfx),v.gain.setValueAtTime(0,t),v.gain.linearRampToValueAtTime(r,t+a),v.gain.setValueAtTime(r,t+Math.max(a,n*.6)),v.gain.exponentialRampToValueAtTime(1e-4,t+n+o),g.start(t),g.stop(t+n+o+.05)}noiseHit(t,e,n,s,r,a,o=1){const l=this.ctx,c=l.createBufferSource();c.buffer=this.noise;const h=l.createBiquadFilter();h.type=s,h.frequency.value=r,h.Q.value=o;const u=l.createGain();u.gain.setValueAtTime(n,t),u.gain.exponentialRampToValueAtTime(1e-4,t+e),c.connect(h),h.connect(u),u.connect(a||this.sfx),c.start(t,Math.random()*.5),c.stop(t+e+.02)}kick(t,e){const n=this.ctx,s=n.createOscillator(),r=n.createGain();s.frequency.setValueAtTime(140,t),s.frequency.exponentialRampToValueAtTime(42,t+.14),r.gain.setValueAtTime(.32,t),r.gain.exponentialRampToValueAtTime(.001,t+.25),s.connect(r),r.connect(e),s.start(t),s.stop(t+.3)}taiko(t,e){const n=this.ctx,s=n.createOscillator(),r=n.createGain();s.frequency.setValueAtTime(95,t),s.frequency.exponentialRampToValueAtTime(55,t+.3),r.gain.setValueAtTime(.35,t),r.gain.exponentialRampToValueAtTime(.001,t+.5),s.connect(r),r.connect(e),s.start(t),s.stop(t+.55),this.noiseHit(t,.08,.08,"lowpass",600,e)}snare(t,e,n=.08){this.noiseHit(t,.16,n,"bandpass",1800,e,.8)}hat(t,e,n=.03,s=.05){this.noiseHit(t,s,n,"highpass",7e3,e)}sfxPlay(t){if(!this.ctx)return;const e=this.ctx.currentTime,n=(s,r,a)=>this.tone(e+((a==null?void 0:a.at)||0),s,r,a);switch(t){case"blip":n(84+Math.floor(Math.random()*3),.03,{type:"square",vol:.025,attack:.001,release:.02});break;case"click":n(88,.04,{type:"triangle",vol:.08,attack:.001});break;case"step":this.noiseHit(e,.05,.025,"lowpass",500);break;case"interact":n(76,.06,{type:"triangle",vol:.1}),n(83,.1,{type:"triangle",vol:.1,at:.06});break;case"pickup":[72,76,79,84].forEach((s,r)=>n(s,.1,{type:"square",vol:.05,at:r*.06,attack:.002}));break;case"fragment":[60,64,67,72,76,79,84].forEach((s,r)=>n(s,.25,{type:"triangle",vol:.09,at:r*.07})),n(96,.8,{type:"sine",vol:.05,at:.5});break;case"win":[67,72,76,79,76,79,84].forEach((s,r)=>n(s,.16,{type:"square",vol:.05,at:r*.1,attack:.003}));break;case"lose":[67,63,60,55].forEach((s,r)=>n(s,.22,{type:"triangle",vol:.09,at:r*.15}));break;case"error":n(45,.18,{type:"sawtooth",vol:.06,cut:900});break;case"ok":n(79,.07,{type:"triangle",vol:.08}),n(86,.12,{type:"triangle",vol:.08,at:.07});break;case"bark":{for(let s=0;s<2;s++){const r=e+s*.16;this.tone(r,74,.06,{type:"square",vol:.06,attack:.003,release:.04,slide:-9,cut:2e3}),this.noiseHit(r,.07,.04,"bandpass",1500)}break}case"portal":{const s=this.ctx,r=s.createBufferSource();r.buffer=this.noise;const a=s.createBiquadFilter();a.type="bandpass",a.Q.value=3,a.frequency.setValueAtTime(200,e),a.frequency.exponentialRampToValueAtTime(3e3,e+1.2);const o=s.createGain();o.gain.setValueAtTime(0,e),o.gain.linearRampToValueAtTime(.25,e+.5),o.gain.exponentialRampToValueAtTime(.001,e+1.6),r.connect(a),a.connect(o),o.connect(this.sfx),r.start(e),r.stop(e+1.7),n(48,1.4,{type:"sine",vol:.12,slide:24,attack:.3});break}case"whoosh":this.noiseHit(e,.35,.12,"bandpass",1200,null,1.5);break;case"poof":this.noiseHit(e,.3,.14,"lowpass",1400),n(60,.15,{type:"sine",vol:.08,slide:12});break;case"web":n(90,.12,{type:"sawtooth",vol:.03,slide:-24,cut:3e3}),this.noiseHit(e,.12,.06,"highpass",3e3);break;case"jump":n(64,.12,{type:"square",vol:.04,slide:12,attack:.002,cut:2500});break;case"hit":this.noiseHit(e,.2,.2,"lowpass",800),n(40,.2,{type:"square",vol:.06,slide:-12,cut:800});break;case"glitch":for(let s=0;s<6;s++)n(40+Math.random()*50,.04,{type:"square",vol:.04,at:s*.05,attack:.001,cut:3e3});break;case"alarm":for(let s=0;s<3;s++)n(76,.18,{type:"sawtooth",vol:.05,at:s*.4,cut:2e3}),n(71,.18,{type:"sawtooth",vol:.05,at:s*.4+.2,cut:2e3});break;case"msg":[81,88,84].forEach((s,r)=>n(s,.07,{type:"sine",vol:.08,at:r*.09}));break;case"fanfare":[60,64,67,72,67,72,76,79].forEach((s,r)=>n(s,r===7?.7:.13,{type:"square",vol:.05,at:r*.12,attack:.003,cut:3500}));break;case"happy":{const s=[[67,.75],[67,.25],[69,1],[67,1],[72,1],[71,2],[67,.75],[67,.25],[69,1],[67,1],[74,1],[72,2],[67,.75],[67,.25],[79,1],[76,1],[72,1],[71,1],[69,2],[77,.75],[77,.25],[76,1],[72,1],[74,1],[72,3]];let r=0;const a=.42;for(const[o,l]of s)n(o,l*a*.9,{type:"triangle",vol:.1,at:r,attack:.01}),n(o-12,l*a*.9,{type:"sine",vol:.05,at:r}),r+=l*a;break}}}}const ie=new Wu,yi=(i,t="dot")=>`<i class="tu-${t}" style="--c:${i}"></i>`;function Xu(i){const t=[{t:"¡Bienvenida, Agente Conny! 🕵️‍♀️",h:`<p>Antes de empezar, un pequeño entrenamiento.</p>
        <div class="tu-row">${i?"<b>🕹️ Joystick</b>":"<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd>"}<span>para moverte</span></div>
        <div class="tu-row"><kbd>E</kbd><span>para interactuar: hablar con personajes y revisar objetos</span></div>
        <div class="tu-row">${i?"<b>🏃</b>":"<kbd>SHIFT</kbd>"}<span>para correr</span></div>
        <div class="tu-row">${i?"<b>☝️ Desliza</b>":"<b>🖱️ Arrastra</b>"}<span>para girar la cámara</span></div>`},{t:"El mapa 🗺️",h:`<p>Al avanzar verás un mapa en la esquina (ábrelo en grande con ${i?"el botón 🗺️":"<kbd>M</kbd>"}). Esto significa cada marca:</p>
        <div class="tu-row">${yi("#c084fc","arrow")}<span>Tú, Conny</span></div>
        <div class="tu-row">${yi("#fbbf24","dia")}<span><b>Amarillo:</b> objetos o lugares por revisar</span></div>
        <div class="tu-row">${yi("#cbd5e1")}<span><b>Gris:</b> personajes con los que puedes hablar</span></div>
        <div class="tu-row">${yi("#fbbf24")}<span><b>❗ Amarillo:</b> alguien importante te está esperando</span></div>
        <div class="tu-row">${yi("#4ade80")}${yi("#4ade80","dia")}<span><b>Verde:</b> ya lo revisaste. Los personajes secundarios y objetos se marcan al interactuar; los principales, cuando ya no necesitas hablar más con ellos</span></div>
        <div class="tu-row">${yi("#a78bfa")}<span><b>Morado:</b> portales 🌀</span></div>
        <div class="tu-row"><b style="color:#fb923c;width:16px;text-align:center">?</b><span><b>Zona naranja:</b> por ahí hay una pista escondida que Rocky puede olfatear</span></div>`},{t:"Misiones y referencias 📜",h:`<p>Al costado de la pantalla siempre verás la <b>misión</b> que tienes que realizar en ese momento.</p>
        <p>Además, cada mundo tiene su propia lista de <b>referencias escondidas</b> (🌺 🏙️ 🍥 🕷️...). Búscalas y encuéntralas todas: el contador te dirá cuántas llevas.</p>
        <p>Ah, y Rocky 🐾 te acompaña: si ladra, ¡encontró algo!</p>`},{t:"¿Lista? 💜",h:'<p class="tu-big">Que comience la aventura...</p>'}];return new Promise(e=>{const n=document.createElement("div");n.id="tutorial",document.body.appendChild(n);let s=0;const r=()=>{const l=t[s],c=s===t.length-1;n.innerHTML=`<div class="tu-card"><div class="tu-step">${s+1} / ${t.length}</div><h2>${l.t}</h2><div class="tu-body">${l.h}</div>
        <div class="tu-btns">${s?'<button class="btn ghost" data-b="-1">◀ Atrás</button>':""}<button class="btn" data-b="1">${c?"¡COMENZAR!":"Siguiente ▶"}</button></div></div>`,n.querySelectorAll("[data-b]").forEach(h=>h.onclick=()=>a(+h.dataset.b))},a=l=>{if(ie.sfxPlay("click"),s+=l,s>=t.length){removeEventListener("keydown",o),n.classList.add("out"),setTimeout(()=>n.remove(),400),e();return}s=Math.max(0,s),r()},o=l=>{const c=l.key.toLowerCase();c==="e"||c==="enter"||c===" "||c==="arrowright"?(l.preventDefault(),a(1)):c==="arrowleft"&&s&&a(-1)};addEventListener("keydown",o),r(),requestAnimationFrame(()=>n.classList.add("show"))})}const $l="multiverse_last_portal_v1",Is=()=>({started:!1,stage:"room",fragments:[],minigames:{},settings:{music:.55,sfx:.8,sens:1,quality:"high",autoCam:!0}}),Te={data:Is(),load(){try{const i=localStorage.getItem($l);if(i){const t=JSON.parse(i);this.data={...Is(),...t,settings:{...Is().settings,...t.settings||{}}}}}catch{this.data=Is()}return this.data},write(){try{localStorage.setItem($l,JSON.stringify(this.data))}catch{}},reset(i=!0){const t=this.data.settings;this.data=Is(),i&&(this.data.settings=t),this.write()},hasFragment(i){return this.data.fragments.includes(i)},addFragment(i){this.hasFragment(i)||this.data.fragments.push(i),this.data.stage===i&&(this.data.stage="nexus"),this.write()},setStage(i){this.data.stage=i,this.data.started=!0,this.write()},doneMinigame(i){this.data.minigames[i]=!0,this.write()}},wh=["stitch","spidey","mafalda","konoha"],di={stitch:{name:"ISLA ALOHA",sub:"Algo travieso se esconde en la isla",color:"#22d3ee",hex:2282478},mafalda:{name:"EL BARRIO",sub:"Donde las preguntas no tienen fin",color:"#fbbf24",hex:16498468},konoha:{name:"LA ALDEA OCULTA",sub:"Entre las hojas",color:"#f97316",hex:16347926},spidey:{name:"LA GRAN CIUDAD",sub:"Algo se balancea entre los rascacielos",color:"#ef4444",hex:15680580}},Li=i=>document.getElementById(i),qu={stitch:"🌺",spidey:"🕷️",mafalda:"🍜",konoha:"🍃"},jl=[["conny","¿Rocky, estás listo? Esto se ve... ¡enorme!"],["rocky","¡Guau! 🐾 (Rocky mueve la cola a mil por hora)"],["conny","El año pasado fui detective... ¿y ahora qué seré?"],["rocky","🐾 Rocky olfatea el portal... huele a aventura."],["conny","Cuatro universos... y un solo portal. 🌀"],["conny","¿Quién habrá preparado todo esto? 💜"]];function Yu(){const i=Li("menu"),t=Li("mStars"),e=t.getContext("2d");let n=0,s=0,r=[];const a=()=>{const f=Math.min(devicePixelRatio||1,2);n=t.width=innerWidth*f,s=t.height=innerHeight*f,r=Array.from({length:150},()=>({x:Math.random()*n,y:Math.random()*s,z:Math.random(),t:Math.random()*6}))};a(),addEventListener("resize",a);const o=f=>{if(requestAnimationFrame(o),!i.classList.contains("hidden")){e.clearRect(0,0,n,s);for(const d of r){const g=.25+.75*Math.abs(Math.sin(f/900+d.t))*d.z,v=1+d.z*2;e.fillStyle=`rgba(${200+d.z*55},${190+d.z*40},255,${g})`,e.fillRect(d.x,d.y,v,v),d.y+=.06+d.z*.18,d.y>s&&(d.y=0)}}};requestAnimationFrame(o);const l=Li("mStage"),c=Li("mBubble");let h=0,u;l.onclick=()=>{ie.init(),ie.sfxPlay("click"),l.classList.remove("shake"),l.offsetWidth,l.classList.add("shake");const[,f]=jl[h++%jl.length];c.textContent=f,c.classList.add("on"),clearTimeout(u),u=setTimeout(()=>c.classList.remove("on"),2800),navigator.vibrate&&navigator.vibrate(30)}}function $u(){const i=Te.data,t=i.fragments.length,e=i.started?i.stage==="done"||i.stage==="garden"?"¡Caso resuelto, agente! 💜<br><b>Pero el multiverso siempre guarda una sorpresa más...</b>":`Tu caso sigue abierto: <b>${t} / 4 universos</b> restaurados.<br><b>Rocky te espera junto al portal.</b> 🐾`:"El año pasado resolviste todos los expedientes.<br><b>Este año, el multiverso te necesita, agente.</b>";Li("mLead").innerHTML=e;const n=Li("mFiles");n.innerHTML="",wh.forEach((s,r)=>{const a=i.fragments.includes(s),o=document.createElement("div");o.className="mfile "+(a?"ok":"lock"),o.innerHTML=`<small>EXP. 0${r+1}</small><b>${qu[s]} ${di[s].name}</b><span class="st">${a?"RESUELTO":"CLASIFICADO"}</span>`,o.onclick=()=>{ie.init(),ie.sfxPlay("click");const l=Li("mBubble");l.textContent=a?`✔ ${di[s].name}: ¡caso cerrado!`:`🔒 ${di[s].sub}...`,l.classList.add("on"),clearTimeout(o._t),o._t=setTimeout(()=>l.classList.remove("on"),2600)},n.appendChild(o)})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const pl="170",ju=0,Zl=1,Zu=2,Eh=1,Th=2,Jn=3,gi=0,ze=1,ke=2,Oe=0,Ui=1,er=2,Jl=3,Kl=4,Ah=5,bn=100,Ju=101,Ku=102,Qu=103,tf=104,$s=200,ef=201,nf=202,sf=203,_o=204,yo=205,Mo=206,rf=207,So=208,af=209,of=210,lf=211,cf=212,hf=213,uf=214,bo=0,wo=1,Eo=2,ys=3,To=4,Ao=5,Co=6,Ro=7,Ch=0,ff=1,df=2,pi=0,Rh=1,Ph=2,Lh=3,ml=4,pf=5,Dh=6,Ih=7,Uh=300,Ms=301,Ss=302,Po=303,Lo=304,_a=306,Tn=1e3,Di=1001,Do=1002,Ke=1003,mf=1004,dr=1005,Fn=1006,Ra=1007,Ii=1008,Bn=1009,Nh=1010,Fh=1011,nr=1012,gl=1013,Ni=1014,On=1015,pn=1016,xl=1017,vl=1018,Fi=1020,Oh=35902,kh=1021,Bh=1022,dn=1023,zh=1024,Vh=1025,vs=1026,Oi=1027,_l=1028,yl=1029,Hh=1030,Ml=1031,Sl=1033,ta=33776,ea=33777,na=33778,ia=33779,Io=35840,Uo=35841,No=35842,Fo=35843,Oo=36196,ko=37492,Bo=37496,zo=37808,Vo=37809,Ho=37810,Go=37811,Wo=37812,Xo=37813,qo=37814,Yo=37815,$o=37816,jo=37817,Zo=37818,Jo=37819,Ko=37820,Qo=37821,sa=36492,tl=36494,el=36495,Gh=36283,nl=36284,il=36285,sl=36286,gf=3200,xf=3201,bl=0,vf=1,ui="",be="srgb",Ts="srgb-linear",ya="linear",ue="srgb",qi=7680,Ql=519,_f=512,yf=513,Mf=514,Wh=515,Sf=516,bf=517,wf=518,Ef=519,rl=35044,tc="300 es",Qn=2e3,oa=2001;class As{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const He=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Pa=Math.PI/180,la=180/Math.PI;function ti(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(He[i&255]+He[i>>8&255]+He[i>>16&255]+He[i>>24&255]+"-"+He[t&255]+He[t>>8&255]+"-"+He[t>>16&15|64]+He[t>>24&255]+"-"+He[e&63|128]+He[e>>8&255]+"-"+He[e>>16&255]+He[e>>24&255]+He[n&255]+He[n>>8&255]+He[n>>16&255]+He[n>>24&255]).toLowerCase()}function Ne(i,t,e){return Math.max(t,Math.min(e,i))}function Tf(i,t){return(i%t+t)%t}function La(i,t,e){return(1-e)*i+e*t}function Un(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function de(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class tt{constructor(t=0,e=0){tt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class $t{constructor(t,e,n,s,r,a,o,l,c){$t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],v=s[0],m=s[3],p=s[6],M=s[1],S=s[4],x=s[7],A=s[2],b=s[5],w=s[8];return r[0]=a*v+o*M+l*A,r[3]=a*m+o*S+l*b,r[6]=a*p+o*x+l*w,r[1]=c*v+h*M+u*A,r[4]=c*m+h*S+u*b,r[7]=c*p+h*x+u*w,r[2]=f*v+d*M+g*A,r[5]=f*m+d*S+g*b,r[8]=f*p+d*x+g*w,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Da.makeScale(t,e)),this}rotate(t){return this.premultiply(Da.makeRotation(-t)),this}translate(t,e){return this.premultiply(Da.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Da=new $t;function Xh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ca(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Af(){const i=ca("canvas");return i.style.display="block",i}const ec={};function js(i){i in ec||(ec[i]=!0,console.warn(i))}function Cf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Rf(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Pf(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ne={enabled:!0,workingColorSpace:Ts,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ue&&(i.r=ei(i.r),i.g=ei(i.g),i.b=ei(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ue&&(i.r=_s(i.r),i.g=_s(i.g),i.b=_s(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ui?ya:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function _s(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const nc=[.64,.33,.3,.6,.15,.06],ic=[.2126,.7152,.0722],sc=[.3127,.329],rc=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ac=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ne.define({[Ts]:{primaries:nc,whitePoint:sc,transfer:ya,toXYZ:rc,fromXYZ:ac,luminanceCoefficients:ic,workingColorSpaceConfig:{unpackColorSpace:be},outputColorSpaceConfig:{drawingBufferColorSpace:be}},[be]:{primaries:nc,whitePoint:sc,transfer:ue,toXYZ:rc,fromXYZ:ac,luminanceCoefficients:ic,outputColorSpaceConfig:{drawingBufferColorSpace:be}}});let Yi;class Lf{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Yi===void 0&&(Yi=ca("canvas")),Yi.width=t.width,Yi.height=t.height;const n=Yi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Yi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ca("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ei(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ei(e[n]/255)*255):e[n]=ei(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Df=0;class qh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Df++}),this.uuid=ti(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ia(s[a].image)):r.push(Ia(s[a]))}else r=Ia(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Ia(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Lf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let If=0;class We extends As{constructor(t=We.DEFAULT_IMAGE,e=We.DEFAULT_MAPPING,n=Di,s=Di,r=Fn,a=Ii,o=dn,l=Bn,c=We.DEFAULT_ANISOTROPY,h=ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=ti(),this.name="",this.source=new qh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Uh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Tn:t.x=t.x-Math.floor(t.x);break;case Di:t.x=t.x<0?0:1;break;case Do:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Tn:t.y=t.y-Math.floor(t.y);break;case Di:t.y=t.y<0?0:1;break;case Do:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}We.DEFAULT_IMAGE=null;We.DEFAULT_MAPPING=Uh;We.DEFAULT_ANISOTROPY=1;class pe{constructor(t=0,e=0,n=0,s=1){pe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(c+1)/2,x=(d+1)/2,A=(p+1)/2,b=(h+f)/4,w=(u+v)/4,T=(g+m)/4;return S>x&&S>A?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=b/n,r=w/n):x>A?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=b/s,r=T/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=w/r,s=T/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-v)/M,this.z=(f-h)/M,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Uf extends As{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new We(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new qh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class nn extends Uf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Yh extends We{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Nf extends We{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class lr{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const f=r[a+0],d=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==f||c!==d||h!==g){let m=1-o;const p=l*f+c*d+h*g+u*v,M=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){const A=Math.sqrt(S),b=Math.atan2(A,p*M);m=Math.sin(m*b)/A,o=Math.sin(o*b)/A}const x=o*M;if(l=l*m+f*x,c=c*m+d*x,h=h*m+g*x,u=u*m+v*x,m===1-o){const A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-o*d,t[e+2]=c*g+h*d+o*f-l*u,t[e+3]=h*g-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ne(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,n=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(oc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(oc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ua.copy(this).projectOnVector(t),this.sub(Ua)}reflect(t){return this.sub(Ua.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ua=new L,oc=new lr;class zi{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,vn):vn.fromBufferAttribute(r,a),vn.applyMatrix4(t.matrixWorld),this.expandByPoint(vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),pr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),pr.copy(n.boundingBox)),pr.applyMatrix4(t.matrixWorld),this.union(pr)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,vn),vn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Us),mr.subVectors(this.max,Us),$i.subVectors(t.a,Us),ji.subVectors(t.b,Us),Zi.subVectors(t.c,Us),ri.subVectors(ji,$i),ai.subVectors(Zi,ji),Mi.subVectors($i,Zi);let e=[0,-ri.z,ri.y,0,-ai.z,ai.y,0,-Mi.z,Mi.y,ri.z,0,-ri.x,ai.z,0,-ai.x,Mi.z,0,-Mi.x,-ri.y,ri.x,0,-ai.y,ai.x,0,-Mi.y,Mi.x,0];return!Na(e,$i,ji,Zi,mr)||(e=[1,0,0,0,1,0,0,0,1],!Na(e,$i,ji,Zi,mr))?!1:(gr.crossVectors(ri,ai),e=[gr.x,gr.y,gr.z],Na(e,$i,ji,Zi,mr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Xn=[new L,new L,new L,new L,new L,new L,new L,new L],vn=new L,pr=new zi,$i=new L,ji=new L,Zi=new L,ri=new L,ai=new L,Mi=new L,Us=new L,mr=new L,gr=new L,Si=new L;function Na(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Si.fromArray(i,r);const o=s.x*Math.abs(Si.x)+s.y*Math.abs(Si.y)+s.z*Math.abs(Si.z),l=t.dot(Si),c=e.dot(Si),h=n.dot(Si);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Ff=new zi,Ns=new L,Fa=new L;class Vi{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Ff.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ns.subVectors(t,this.center);const e=Ns.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ns,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ns.copy(t.center).add(Fa)),this.expandByPoint(Ns.copy(t.center).sub(Fa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const qn=new L,Oa=new L,xr=new L,oi=new L,ka=new L,vr=new L,Ba=new L;class Ma{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=qn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(qn.copy(this.origin).addScaledVector(this.direction,e),qn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Oa.copy(t).add(e).multiplyScalar(.5),xr.copy(e).sub(t).normalize(),oi.copy(this.origin).sub(Oa);const r=t.distanceTo(e)*.5,a=-this.direction.dot(xr),o=oi.dot(this.direction),l=-oi.dot(xr),c=oi.lengthSq(),h=Math.abs(1-a*a);let u,f,d,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){const v=1/h;u*=v,f*=v,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Oa).addScaledVector(xr,f),d}intersectSphere(t,e){qn.subVectors(t.center,this.origin);const n=qn.dot(this.direction),s=qn.dot(qn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,qn)!==null}intersectTriangle(t,e,n,s,r){ka.subVectors(e,t),vr.subVectors(n,t),Ba.crossVectors(ka,vr);let a=this.direction.dot(Ba),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;oi.subVectors(this.origin,t);const l=o*this.direction.dot(vr.crossVectors(oi,vr));if(l<0)return null;const c=o*this.direction.dot(ka.cross(oi));if(c<0||l+c>a)return null;const h=-o*oi.dot(Ba);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ee{constructor(t,e,n,s,r,a,o,l,c,h,u,f,d,g,v,m){ee.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,f,d,g,v,m)}set(t,e,n,s,r,a,o,l,c,h,u,f,d,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ee().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Ji.setFromMatrixColumn(t,0).length(),r=1/Ji.setFromMatrixColumn(t,1).length(),a=1/Ji.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=a*h,d=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-v*c,e[9]=-o*l,e[2]=v-f*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,g=c*h,v=c*u;e[0]=f+v*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=v+f*o,e[10]=a*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,g=c*h,v=c*u;e[0]=f-v*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=v-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const f=a*h,d=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,d=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-f*u,e[8]=g*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-v*u}else if(t.order==="XZY"){const f=a*l,d=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=a*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Of,t,kf)}lookAt(t,e,n){const s=this.elements;return an.subVectors(t,e),an.lengthSq()===0&&(an.z=1),an.normalize(),li.crossVectors(n,an),li.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),li.crossVectors(n,an)),li.normalize(),_r.crossVectors(an,li),s[0]=li.x,s[4]=_r.x,s[8]=an.x,s[1]=li.y,s[5]=_r.y,s[9]=an.y,s[2]=li.z,s[6]=_r.z,s[10]=an.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],v=n[6],m=n[10],p=n[14],M=n[3],S=n[7],x=n[11],A=n[15],b=s[0],w=s[4],T=s[8],y=s[12],_=s[1],R=s[5],I=s[9],N=s[13],H=s[2],O=s[6],U=s[10],q=s[14],V=s[3],j=s[7],st=s[11],ut=s[15];return r[0]=a*b+o*_+l*H+c*V,r[4]=a*w+o*R+l*O+c*j,r[8]=a*T+o*I+l*U+c*st,r[12]=a*y+o*N+l*q+c*ut,r[1]=h*b+u*_+f*H+d*V,r[5]=h*w+u*R+f*O+d*j,r[9]=h*T+u*I+f*U+d*st,r[13]=h*y+u*N+f*q+d*ut,r[2]=g*b+v*_+m*H+p*V,r[6]=g*w+v*R+m*O+p*j,r[10]=g*T+v*I+m*U+p*st,r[14]=g*y+v*N+m*q+p*ut,r[3]=M*b+S*_+x*H+A*V,r[7]=M*w+S*R+x*O+A*j,r[11]=M*T+S*I+x*U+A*st,r[15]=M*y+S*N+x*q+A*ut,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*o*f+n*c*f+s*o*d-n*l*d)+v*(+e*l*d-e*c*f+r*a*f-s*a*d+s*c*h-r*l*h)+m*(+e*c*u-e*o*d-r*a*u+n*a*d+r*o*h-n*c*h)+p*(-s*o*h-e*l*u+e*o*f+s*a*u-n*a*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],v=t[13],m=t[14],p=t[15],M=u*m*c-v*f*c+v*l*d-o*m*d-u*l*p+o*f*p,S=g*f*c-h*m*c-g*l*d+a*m*d+h*l*p-a*f*p,x=h*v*c-g*u*c+g*o*d-a*v*d-h*o*p+a*u*p,A=g*u*l-h*v*l-g*o*f+a*v*f+h*o*m-a*u*m,b=e*M+n*S+s*x+r*A;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/b;return t[0]=M*w,t[1]=(v*f*r-u*m*r-v*s*d+n*m*d+u*s*p-n*f*p)*w,t[2]=(o*m*r-v*l*r+v*s*c-n*m*c-o*s*p+n*l*p)*w,t[3]=(u*l*r-o*f*r-u*s*c+n*f*c+o*s*d-n*l*d)*w,t[4]=S*w,t[5]=(h*m*r-g*f*r+g*s*d-e*m*d-h*s*p+e*f*p)*w,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*p-e*l*p)*w,t[7]=(a*f*r-h*l*r+h*s*c-e*f*c-a*s*d+e*l*d)*w,t[8]=x*w,t[9]=(g*u*r-h*v*r-g*n*d+e*v*d+h*n*p-e*u*p)*w,t[10]=(a*v*r-g*o*r+g*n*c-e*v*c-a*n*p+e*o*p)*w,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*d-e*o*d)*w,t[12]=A*w,t[13]=(h*v*s-g*u*s+g*n*f-e*v*f-h*n*m+e*u*m)*w,t[14]=(g*o*s-a*v*s-g*n*l+e*v*l+a*n*m-e*o*m)*w,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*f+e*o*f)*w,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,g=r*u,v=a*h,m=a*u,p=o*u,M=l*c,S=l*h,x=l*u,A=n.x,b=n.y,w=n.z;return s[0]=(1-(v+p))*A,s[1]=(d+x)*A,s[2]=(g-S)*A,s[3]=0,s[4]=(d-x)*b,s[5]=(1-(f+p))*b,s[6]=(m+M)*b,s[7]=0,s[8]=(g+S)*w,s[9]=(m-M)*w,s[10]=(1-(f+v))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Ji.set(s[0],s[1],s[2]).length();const a=Ji.set(s[4],s[5],s[6]).length(),o=Ji.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],_n.copy(this);const c=1/r,h=1/a,u=1/o;return _n.elements[0]*=c,_n.elements[1]*=c,_n.elements[2]*=c,_n.elements[4]*=h,_n.elements[5]*=h,_n.elements[6]*=h,_n.elements[8]*=u,_n.elements[9]*=u,_n.elements[10]*=u,e.setFromRotationMatrix(_n),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Qn){const l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s);let d,g;if(o===Qn)d=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===oa)d=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Qn){const l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(a-r),f=(e+t)*c,d=(n+s)*h;let g,v;if(o===Qn)g=(a+r)*u,v=-2*u;else if(o===oa)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ji=new L,_n=new ee,Of=new L(0,0,0),kf=new L(1,1,1),li=new L,_r=new L,an=new L,lc=new ee,cc=new lr;class zn{constructor(t=0,e=0,n=0,s=zn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ne(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ne(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return lc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return cc.setFromEuler(this),this.setFromQuaternion(cc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}zn.DEFAULT_ORDER="XYZ";class wl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Bf=0;const hc=new L,Ki=new lr,Yn=new ee,yr=new L,Fs=new L,zf=new L,Vf=new lr,uc=new L(1,0,0),fc=new L(0,1,0),dc=new L(0,0,1),pc={type:"added"},Hf={type:"removed"},Qi={type:"childadded",child:null},za={type:"childremoved",child:null};class ge extends As{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ge.DEFAULT_UP.clone();const t=new L,e=new zn,n=new lr,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ee},normalMatrix:{value:new $t}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=ge.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ki.setFromAxisAngle(t,e),this.quaternion.multiply(Ki),this}rotateOnWorldAxis(t,e){return Ki.setFromAxisAngle(t,e),this.quaternion.premultiply(Ki),this}rotateX(t){return this.rotateOnAxis(uc,t)}rotateY(t){return this.rotateOnAxis(fc,t)}rotateZ(t){return this.rotateOnAxis(dc,t)}translateOnAxis(t,e){return hc.copy(t).applyQuaternion(this.quaternion),this.position.add(hc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(uc,t)}translateY(t){return this.translateOnAxis(fc,t)}translateZ(t){return this.translateOnAxis(dc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?yr.copy(t):yr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(Fs,yr,this.up):Yn.lookAt(yr,Fs,this.up),this.quaternion.setFromRotationMatrix(Yn),s&&(Yn.extractRotation(s.matrixWorld),Ki.setFromRotationMatrix(Yn),this.quaternion.premultiply(Ki.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(pc),Qi.child=t,this.dispatchEvent(Qi),Qi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Hf),za.child=t,this.dispatchEvent(za),za.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(pc),Qi.child=t,this.dispatchEvent(Qi),Qi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,t,zf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,Vf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}ge.DEFAULT_UP=new L(0,1,0);ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const yn=new L,$n=new L,Va=new L,jn=new L,ts=new L,es=new L,mc=new L,Ha=new L,Ga=new L,Wa=new L,Xa=new pe,qa=new pe,Ya=new pe;class un{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),yn.subVectors(t,e),s.cross(yn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){yn.subVectors(s,e),$n.subVectors(n,e),Va.subVectors(t,e);const a=yn.dot(yn),o=yn.dot($n),l=yn.dot(Va),c=$n.dot($n),h=$n.dot(Va),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,jn)===null?!1:jn.x>=0&&jn.y>=0&&jn.x+jn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,jn.x),l.addScaledVector(a,jn.y),l.addScaledVector(o,jn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Xa.setScalar(0),qa.setScalar(0),Ya.setScalar(0),Xa.fromBufferAttribute(t,e),qa.fromBufferAttribute(t,n),Ya.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Xa,r.x),a.addScaledVector(qa,r.y),a.addScaledVector(Ya,r.z),a}static isFrontFacing(t,e,n,s){return yn.subVectors(n,e),$n.subVectors(t,e),yn.cross($n).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yn.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),yn.cross($n).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return un.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return un.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return un.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return un.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return un.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;ts.subVectors(s,n),es.subVectors(r,n),Ha.subVectors(t,n);const l=ts.dot(Ha),c=es.dot(Ha);if(l<=0&&c<=0)return e.copy(n);Ga.subVectors(t,s);const h=ts.dot(Ga),u=es.dot(Ga);if(h>=0&&u<=h)return e.copy(s);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(ts,a);Wa.subVectors(t,r);const d=ts.dot(Wa),g=es.dot(Wa);if(g>=0&&d<=g)return e.copy(r);const v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(es,o);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return mc.subVectors(r,s),o=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(mc,o);const p=1/(m+v+f);return a=v*p,o=f*p,e.copy(n).addScaledVector(ts,a).addScaledVector(es,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const $h={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ci={h:0,s:0,l:0},Mr={h:0,s:0,l:0};function $a(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class gt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ne.workingColorSpace){if(t=Tf(t,1),e=Ne(e,0,1),n=Ne(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=$a(a,r,t+1/3),this.g=$a(a,r,t),this.b=$a(a,r,t-1/3)}return ne.toWorkingColorSpace(this,s),this}setStyle(t,e=be){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=be){const n=$h[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ei(t.r),this.g=ei(t.g),this.b=ei(t.b),this}copyLinearToSRGB(t){return this.r=_s(t.r),this.g=_s(t.g),this.b=_s(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=be){return ne.fromWorkingColorSpace(Ge.copy(this),t),Math.round(Ne(Ge.r*255,0,255))*65536+Math.round(Ne(Ge.g*255,0,255))*256+Math.round(Ne(Ge.b*255,0,255))}getHexString(t=be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.fromWorkingColorSpace(Ge.copy(this),e);const n=Ge.r,s=Ge.g,r=Ge.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.fromWorkingColorSpace(Ge.copy(this),e),t.r=Ge.r,t.g=Ge.g,t.b=Ge.b,t}getStyle(t=be){ne.fromWorkingColorSpace(Ge.copy(this),t);const e=Ge.r,n=Ge.g,s=Ge.b;return t!==be?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ci),this.setHSL(ci.h+t,ci.s+e,ci.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ci),t.getHSL(Mr);const n=La(ci.h,Mr.h,e),s=La(ci.s,Mr.s,e),r=La(ci.l,Mr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ge=new gt;gt.NAMES=$h;let Gf=0;class ni extends As{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gf++}),this.uuid=ti(),this.name="",this.blending=Ui,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_o,this.blendDst=yo,this.blendEquation=bn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gt(0,0,0),this.blendAlpha=0,this.depthFunc=ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ql,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qi,this.stencilZFail=qi,this.stencilZPass=qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ui&&(n.blending=this.blending),this.side!==gi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==_o&&(n.blendSrc=this.blendSrc),this.blendDst!==yo&&(n.blendDst=this.blendDst),this.blendEquation!==bn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ys&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ql&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==qi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==qi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Vn extends ni{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=Ch,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ce=new L,Sr=new tt;class Pe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=rl,this.updateRanges=[],this.gpuType=On,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Sr.fromBufferAttribute(this,e),Sr.applyMatrix3(t),this.setXY(e,Sr.x,Sr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Un(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Un(e,this.array)),e}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Un(e,this.array)),e}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Un(e,this.array)),e}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Un(e,this.array)),e}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array),r=de(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==rl&&(t.usage=this.usage),t}}class jh extends Pe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Zh extends Pe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Gt extends Pe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Wf=0;const cn=new ee,ja=new ge,ns=new L,on=new zi,Os=new zi,Ie=new L;class ye extends As{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wf++}),this.uuid=ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Xh(t)?Zh:jh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new $t().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return cn.makeRotationFromQuaternion(t),this.applyMatrix4(cn),this}rotateX(t){return cn.makeRotationX(t),this.applyMatrix4(cn),this}rotateY(t){return cn.makeRotationY(t),this.applyMatrix4(cn),this}rotateZ(t){return cn.makeRotationZ(t),this.applyMatrix4(cn),this}translate(t,e,n){return cn.makeTranslation(t,e,n),this.applyMatrix4(cn),this}scale(t,e,n){return cn.makeScale(t,e,n),this.applyMatrix4(cn),this}lookAt(t){return ja.lookAt(t),ja.updateMatrix(),this.applyMatrix4(ja.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ns).negate(),this.translate(ns.x,ns.y,ns.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Gt(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];on.setFromBufferAttribute(r),this.morphTargetsRelative?(Ie.addVectors(this.boundingBox.min,on.min),this.boundingBox.expandByPoint(Ie),Ie.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(Ie)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(on.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Os.setFromBufferAttribute(o),this.morphTargetsRelative?(Ie.addVectors(on.min,Os.min),on.expandByPoint(Ie),Ie.addVectors(on.max,Os.max),on.expandByPoint(Ie)):(on.expandByPoint(Os.min),on.expandByPoint(Os.max))}on.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ie.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ie));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ie.fromBufferAttribute(o,c),l&&(ns.fromBufferAttribute(t,c),Ie.add(ns)),s=Math.max(s,n.distanceToSquared(Ie))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pe(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let T=0;T<n.count;T++)o[T]=new L,l[T]=new L;const c=new L,h=new L,u=new L,f=new tt,d=new tt,g=new tt,v=new L,m=new L;function p(T,y,_){c.fromBufferAttribute(n,T),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,_),f.fromBufferAttribute(r,T),d.fromBufferAttribute(r,y),g.fromBufferAttribute(r,_),h.sub(c),u.sub(c),d.sub(f),g.sub(f);const R=1/(d.x*g.y-g.x*d.y);isFinite(R)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(R),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(R),o[T].add(v),o[y].add(v),o[_].add(v),l[T].add(m),l[y].add(m),l[_].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let T=0,y=M.length;T<y;++T){const _=M[T],R=_.start,I=_.count;for(let N=R,H=R+I;N<H;N+=3)p(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const S=new L,x=new L,A=new L,b=new L;function w(T){A.fromBufferAttribute(s,T),b.copy(A);const y=o[T];S.copy(y),S.sub(A.multiplyScalar(A.dot(y))).normalize(),x.crossVectors(b,y);const R=x.dot(l[T])<0?-1:1;a.setXYZW(T,S.x,S.y,S.z,R)}for(let T=0,y=M.length;T<y;++T){const _=M[T],R=_.start,I=_.count;for(let N=R,H=R+I;N<H;N+=3)w(t.getX(N+0)),w(t.getX(N+1)),w(t.getX(N+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Pe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,u=new L;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ie.fromBufferAttribute(t,e),Ie.normalize(),t.setXYZ(e,Ie.x,Ie.y,Ie.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h);let d=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new Pe(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ye,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const gc=new ee,bi=new Ma,br=new Vi,xc=new L,wr=new L,Er=new L,Tr=new L,Za=new L,Ar=new L,vc=new L,Cr=new L;class Bt extends ge{constructor(t=new ye,e=new Vn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Ar.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(Za.fromBufferAttribute(u,t),a?Ar.addScaledVector(Za,h):Ar.addScaledVector(Za.sub(e),h))}e.add(Ar)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),br.copy(n.boundingSphere),br.applyMatrix4(r),bi.copy(t.ray).recast(t.near),!(br.containsPoint(bi.origin)===!1&&(bi.intersectSphere(br,xc)===null||bi.origin.distanceToSquared(xc)>(t.far-t.near)**2))&&(gc.copy(r).invert(),bi.copy(t.ray).applyMatrix4(gc),!(n.boundingBox!==null&&bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,bi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=a[m.materialIndex],M=Math.max(m.start,d.start),S=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let x=M,A=S;x<A;x+=3){const b=o.getX(x),w=o.getX(x+1),T=o.getX(x+2);s=Rr(this,p,t,n,c,h,u,b,w,T),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const M=o.getX(m),S=o.getX(m+1),x=o.getX(m+2);s=Rr(this,a,t,n,c,h,u,M,S,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=a[m.materialIndex],M=Math.max(m.start,d.start),S=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let x=M,A=S;x<A;x+=3){const b=x,w=x+1,T=x+2;s=Rr(this,p,t,n,c,h,u,b,w,T),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const M=m,S=m+1,x=m+2;s=Rr(this,a,t,n,c,h,u,M,S,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Xf(i,t,e,n,s,r,a,o){let l;if(t.side===ze?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===gi,o),l===null)return null;Cr.copy(o),Cr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Cr);return c<e.near||c>e.far?null:{distance:c,point:Cr.clone(),object:i}}function Rr(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,wr),i.getVertexPosition(l,Er),i.getVertexPosition(c,Tr);const h=Xf(i,t,e,n,wr,Er,Tr,vc);if(h){const u=new L;un.getBarycoord(vc,wr,Er,Tr,u),s&&(h.uv=un.getInterpolatedAttribute(s,o,l,c,u,new tt)),r&&(h.uv1=un.getInterpolatedAttribute(r,o,l,c,u,new tt)),a&&(h.normal=un.getInterpolatedAttribute(a,o,l,c,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new L,materialIndex:0};un.getNormal(wr,Er,Tr,f.normal),h.face=f,h.barycoord=u}return h}class Be extends ye{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Gt(c,3)),this.setAttribute("normal",new Gt(h,3)),this.setAttribute("uv",new Gt(u,2));function g(v,m,p,M,S,x,A,b,w,T,y){const _=x/w,R=A/T,I=x/2,N=A/2,H=b/2,O=w+1,U=T+1;let q=0,V=0;const j=new L;for(let st=0;st<U;st++){const ut=st*R-N;for(let wt=0;wt<O;wt++){const Kt=wt*_-I;j[v]=Kt*M,j[m]=ut*S,j[p]=H,c.push(j.x,j.y,j.z),j[v]=0,j[m]=0,j[p]=b>0?1:-1,h.push(j.x,j.y,j.z),u.push(wt/w),u.push(1-st/T),q+=1}}for(let st=0;st<T;st++)for(let ut=0;ut<w;ut++){const wt=f+ut+O*st,Kt=f+ut+O*(st+1),Z=f+(ut+1)+O*(st+1),it=f+(ut+1)+O*st;l.push(wt,Kt,it),l.push(Kt,Z,it),V+=6}o.addGroup(d,V,y),d+=V,f+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Be(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function bs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ye(i){const t={};for(let e=0;e<i.length;e++){const n=bs(i[e]);for(const s in n)t[s]=n[s]}return t}function qf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Jh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}const Nn={clone:bs,merge:Ye};var Yf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$f=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ae extends ni{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yf,this.fragmentShader=$f,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=bs(t.uniforms),this.uniformsGroups=qf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Kh extends ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=Qn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const hi=new L,_c=new tt,yc=new tt;class Ze extends Kh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=la*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Pa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return la*2*Math.atan(Math.tan(Pa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(hi.x,hi.y).multiplyScalar(-t/hi.z),hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hi.x,hi.y).multiplyScalar(-t/hi.z)}getViewSize(t,e){return this.getViewBounds(t,_c,yc),e.subVectors(yc,_c)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Pa*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const is=-90,ss=1;class jf extends ge{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Ze(is,ss,t,e);s.layers=this.layers,this.add(s);const r=new Ze(is,ss,t,e);r.layers=this.layers,this.add(r);const a=new Ze(is,ss,t,e);a.layers=this.layers,this.add(a);const o=new Ze(is,ss,t,e);o.layers=this.layers,this.add(o);const l=new Ze(is,ss,t,e);l.layers=this.layers,this.add(l);const c=new Ze(is,ss,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===oa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Qh extends We{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ms,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Zf extends nn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Qh(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Fn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Be(5,5,5),r=new Ae({name:"CubemapFromEquirect",uniforms:bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ze,blending:Oe});r.uniforms.tEquirect.value=e;const a=new Bt(s,r),o=e.minFilter;return e.minFilter===Ii&&(e.minFilter=Fn),new jf(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}const Ja=new L,Jf=new L,Kf=new $t;class Ci{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Ja.subVectors(n,e).cross(Jf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ja),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Kf.getNormalMatrix(t),s=this.coplanarPoint(Ja).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const wi=new Vi,Pr=new L;class El{constructor(t=new Ci,e=new Ci,n=new Ci,s=new Ci,r=new Ci,a=new Ci){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Qn){const n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],v=s[10],m=s[11],p=s[12],M=s[13],S=s[14],x=s[15];if(n[0].setComponents(l-r,f-c,m-d,x-p).normalize(),n[1].setComponents(l+r,f+c,m+d,x+p).normalize(),n[2].setComponents(l+a,f+h,m+g,x+M).normalize(),n[3].setComponents(l-a,f-h,m-g,x-M).normalize(),n[4].setComponents(l-o,f-u,m-v,x-S).normalize(),e===Qn)n[5].setComponents(l+o,f+u,m+v,x+S).normalize();else if(e===oa)n[5].setComponents(o,u,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),wi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),wi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(wi)}intersectsSprite(t){return wi.center.set(0,0,0),wi.radius=.7071067811865476,wi.applyMatrix4(t.matrixWorld),this.intersectsSphere(wi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Pr.x=s.normal.x>0?t.max.x:t.min.x,Pr.y=s.normal.y>0?t.max.y:t.min.y,Pr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Pr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function tu(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Qf(i){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const v=u[d];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}class Hi extends ye{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const M=p*f-a;for(let S=0;S<c;S++){const x=S*u-r;g.push(x,-M,0),v.push(0,0,1),m.push(S/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){const S=M+c*p,x=M+c*(p+1),A=M+1+c*(p+1),b=M+1+c*p;d.push(S,x,b),d.push(x,A,b)}this.setIndex(d),this.setAttribute("position",new Gt(g,3)),this.setAttribute("normal",new Gt(v,3)),this.setAttribute("uv",new Gt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hi(t.width,t.height,t.widthSegments,t.heightSegments)}}var td=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ed=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,nd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,id=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ad=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,od=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ld=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,cd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ud=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fd=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,dd=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,pd=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,md=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,gd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_d=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,yd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Md=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Sd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,bd=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,wd=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Ed=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Td=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ad=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ld=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Id=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ud=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Nd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Od=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vd=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Hd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wd=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xd=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,qd=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Yd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$d=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zd=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jd=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Kd=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Qd=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,tp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ep=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,np=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ip=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ap=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,op=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,cp=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,up=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,pp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mp=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,gp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,vp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,_p=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Sp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,bp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ep=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ap=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Rp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ip=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Up=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Np=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Fp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Op=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,kp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Bp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zp=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Vp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hp=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Gp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qp=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yp=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,$p=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Kp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Qp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,am=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,om=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,lm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,um=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,fm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,dm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,pm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,vm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_m=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,ym=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Mm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Sm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,wm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Em=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Tm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Am=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Cm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Rm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Pm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Lm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Dm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,jt={alphahash_fragment:td,alphahash_pars_fragment:ed,alphamap_fragment:nd,alphamap_pars_fragment:id,alphatest_fragment:sd,alphatest_pars_fragment:rd,aomap_fragment:ad,aomap_pars_fragment:od,batching_pars_vertex:ld,batching_vertex:cd,begin_vertex:hd,beginnormal_vertex:ud,bsdfs:fd,iridescence_fragment:dd,bumpmap_pars_fragment:pd,clipping_planes_fragment:md,clipping_planes_pars_fragment:gd,clipping_planes_pars_vertex:xd,clipping_planes_vertex:vd,color_fragment:_d,color_pars_fragment:yd,color_pars_vertex:Md,color_vertex:Sd,common:bd,cube_uv_reflection_fragment:wd,defaultnormal_vertex:Ed,displacementmap_pars_vertex:Td,displacementmap_vertex:Ad,emissivemap_fragment:Cd,emissivemap_pars_fragment:Rd,colorspace_fragment:Pd,colorspace_pars_fragment:Ld,envmap_fragment:Dd,envmap_common_pars_fragment:Id,envmap_pars_fragment:Ud,envmap_pars_vertex:Nd,envmap_physical_pars_fragment:qd,envmap_vertex:Fd,fog_vertex:Od,fog_pars_vertex:kd,fog_fragment:Bd,fog_pars_fragment:zd,gradientmap_pars_fragment:Vd,lightmap_pars_fragment:Hd,lights_lambert_fragment:Gd,lights_lambert_pars_fragment:Wd,lights_pars_begin:Xd,lights_toon_fragment:Yd,lights_toon_pars_fragment:$d,lights_phong_fragment:jd,lights_phong_pars_fragment:Zd,lights_physical_fragment:Jd,lights_physical_pars_fragment:Kd,lights_fragment_begin:Qd,lights_fragment_maps:tp,lights_fragment_end:ep,logdepthbuf_fragment:np,logdepthbuf_pars_fragment:ip,logdepthbuf_pars_vertex:sp,logdepthbuf_vertex:rp,map_fragment:ap,map_pars_fragment:op,map_particle_fragment:lp,map_particle_pars_fragment:cp,metalnessmap_fragment:hp,metalnessmap_pars_fragment:up,morphinstance_vertex:fp,morphcolor_vertex:dp,morphnormal_vertex:pp,morphtarget_pars_vertex:mp,morphtarget_vertex:gp,normal_fragment_begin:xp,normal_fragment_maps:vp,normal_pars_fragment:_p,normal_pars_vertex:yp,normal_vertex:Mp,normalmap_pars_fragment:Sp,clearcoat_normal_fragment_begin:bp,clearcoat_normal_fragment_maps:wp,clearcoat_pars_fragment:Ep,iridescence_pars_fragment:Tp,opaque_fragment:Ap,packing:Cp,premultiplied_alpha_fragment:Rp,project_vertex:Pp,dithering_fragment:Lp,dithering_pars_fragment:Dp,roughnessmap_fragment:Ip,roughnessmap_pars_fragment:Up,shadowmap_pars_fragment:Np,shadowmap_pars_vertex:Fp,shadowmap_vertex:Op,shadowmask_pars_fragment:kp,skinbase_vertex:Bp,skinning_pars_vertex:zp,skinning_vertex:Vp,skinnormal_vertex:Hp,specularmap_fragment:Gp,specularmap_pars_fragment:Wp,tonemapping_fragment:Xp,tonemapping_pars_fragment:qp,transmission_fragment:Yp,transmission_pars_fragment:$p,uv_pars_fragment:jp,uv_pars_vertex:Zp,uv_vertex:Jp,worldpos_vertex:Kp,background_vert:Qp,background_frag:tm,backgroundCube_vert:em,backgroundCube_frag:nm,cube_vert:im,cube_frag:sm,depth_vert:rm,depth_frag:am,distanceRGBA_vert:om,distanceRGBA_frag:lm,equirect_vert:cm,equirect_frag:hm,linedashed_vert:um,linedashed_frag:fm,meshbasic_vert:dm,meshbasic_frag:pm,meshlambert_vert:mm,meshlambert_frag:gm,meshmatcap_vert:xm,meshmatcap_frag:vm,meshnormal_vert:_m,meshnormal_frag:ym,meshphong_vert:Mm,meshphong_frag:Sm,meshphysical_vert:bm,meshphysical_frag:wm,meshtoon_vert:Em,meshtoon_frag:Tm,points_vert:Am,points_frag:Cm,shadow_vert:Rm,shadow_frag:Pm,sprite_vert:Lm,sprite_frag:Dm},pt={common:{diffuse:{value:new gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new gt(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},In={basic:{uniforms:Ye([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:Ye([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new gt(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:Ye([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new gt(0)},specular:{value:new gt(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:Ye([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:Ye([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new gt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:Ye([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:Ye([pt.points,pt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:Ye([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:Ye([pt.common,pt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:Ye([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:Ye([pt.sprite,pt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:Ye([pt.common,pt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:Ye([pt.lights,pt.fog,{color:{value:new gt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};In.physical={uniforms:Ye([In.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new gt(0)},specularColor:{value:new gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};const Lr={r:0,b:0,g:0},Ei=new zn,Im=new ee;function Um(i,t,e,n,s,r,a){const o=new gt(0);let l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(M){let S=M.isScene===!0?M.background:null;return S&&S.isTexture&&(S=(M.backgroundBlurriness>0?e:t).get(S)),S}function v(M){let S=!1;const x=g(M);x===null?p(o,l):x&&x.isColor&&(p(x,1),S=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,S){const x=g(S);x&&(x.isCubeTexture||x.mapping===_a)?(h===void 0&&(h=new Bt(new Be(1,1,1),new Ae({name:"BackgroundCubeMaterial",uniforms:bs(In.backgroundCube.uniforms),vertexShader:In.backgroundCube.vertexShader,fragmentShader:In.backgroundCube.fragmentShader,side:ze,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,b,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ei.copy(S.backgroundRotation),Ei.x*=-1,Ei.y*=-1,Ei.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ei.y*=-1,Ei.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Im.makeRotationFromEuler(Ei)),h.material.toneMapped=ne.getTransfer(x.colorSpace)!==ue,(u!==x||f!==x.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=x,f=x.version,d=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Bt(new Hi(2,2),new Ae({name:"BackgroundMaterial",uniforms:bs(In.background.uniforms),vertexShader:In.background.vertexShader,fragmentShader:In.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=ne.getTransfer(x.colorSpace)!==ue,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,f=x.version,d=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,S){M.getRGB(Lr,Jh(i)),n.buffers.color.setClear(Lr.r,Lr.g,Lr.b,S,a)}return{getClearColor:function(){return o},setClearColor:function(M,S=1){o.set(M),l=S,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(o,l)},render:v,addToRenderList:m}}function Nm(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(_,R,I,N,H){let O=!1;const U=u(N,I,R);r!==U&&(r=U,c(r.object)),O=d(_,N,I,H),O&&g(_,N,I,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,x(_,R,I,N),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function u(_,R,I){const N=I.wireframe===!0;let H=n[_.id];H===void 0&&(H={},n[_.id]=H);let O=H[R.id];O===void 0&&(O={},H[R.id]=O);let U=O[N];return U===void 0&&(U=f(l()),O[N]=U),U}function f(_){const R=[],I=[],N=[];for(let H=0;H<e;H++)R[H]=0,I[H]=0,N[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:I,attributeDivisors:N,object:_,attributes:{},index:null}}function d(_,R,I,N){const H=r.attributes,O=R.attributes;let U=0;const q=I.getAttributes();for(const V in q)if(q[V].location>=0){const st=H[V];let ut=O[V];if(ut===void 0&&(V==="instanceMatrix"&&_.instanceMatrix&&(ut=_.instanceMatrix),V==="instanceColor"&&_.instanceColor&&(ut=_.instanceColor)),st===void 0||st.attribute!==ut||ut&&st.data!==ut.data)return!0;U++}return r.attributesNum!==U||r.index!==N}function g(_,R,I,N){const H={},O=R.attributes;let U=0;const q=I.getAttributes();for(const V in q)if(q[V].location>=0){let st=O[V];st===void 0&&(V==="instanceMatrix"&&_.instanceMatrix&&(st=_.instanceMatrix),V==="instanceColor"&&_.instanceColor&&(st=_.instanceColor));const ut={};ut.attribute=st,st&&st.data&&(ut.data=st.data),H[V]=ut,U++}r.attributes=H,r.attributesNum=U,r.index=N}function v(){const _=r.newAttributes;for(let R=0,I=_.length;R<I;R++)_[R]=0}function m(_){p(_,0)}function p(_,R){const I=r.newAttributes,N=r.enabledAttributes,H=r.attributeDivisors;I[_]=1,N[_]===0&&(i.enableVertexAttribArray(_),N[_]=1),H[_]!==R&&(i.vertexAttribDivisor(_,R),H[_]=R)}function M(){const _=r.newAttributes,R=r.enabledAttributes;for(let I=0,N=R.length;I<N;I++)R[I]!==_[I]&&(i.disableVertexAttribArray(I),R[I]=0)}function S(_,R,I,N,H,O,U){U===!0?i.vertexAttribIPointer(_,R,I,H,O):i.vertexAttribPointer(_,R,I,N,H,O)}function x(_,R,I,N){v();const H=N.attributes,O=I.getAttributes(),U=R.defaultAttributeValues;for(const q in O){const V=O[q];if(V.location>=0){let j=H[q];if(j===void 0&&(q==="instanceMatrix"&&_.instanceMatrix&&(j=_.instanceMatrix),q==="instanceColor"&&_.instanceColor&&(j=_.instanceColor)),j!==void 0){const st=j.normalized,ut=j.itemSize,wt=t.get(j);if(wt===void 0)continue;const Kt=wt.buffer,Z=wt.type,it=wt.bytesPerElement,xt=Z===i.INT||Z===i.UNSIGNED_INT||j.gpuType===gl;if(j.isInterleavedBufferAttribute){const lt=j.data,bt=lt.stride,It=j.offset;if(lt.isInstancedInterleavedBuffer){for(let Rt=0;Rt<V.locationSize;Rt++)p(V.location+Rt,lt.meshPerAttribute);_.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Rt=0;Rt<V.locationSize;Rt++)m(V.location+Rt);i.bindBuffer(i.ARRAY_BUFFER,Kt);for(let Rt=0;Rt<V.locationSize;Rt++)S(V.location+Rt,ut/V.locationSize,Z,st,bt*it,(It+ut/V.locationSize*Rt)*it,xt)}else{if(j.isInstancedBufferAttribute){for(let lt=0;lt<V.locationSize;lt++)p(V.location+lt,j.meshPerAttribute);_.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let lt=0;lt<V.locationSize;lt++)m(V.location+lt);i.bindBuffer(i.ARRAY_BUFFER,Kt);for(let lt=0;lt<V.locationSize;lt++)S(V.location+lt,ut/V.locationSize,Z,st,ut*it,ut/V.locationSize*lt*it,xt)}}else if(U!==void 0){const st=U[q];if(st!==void 0)switch(st.length){case 2:i.vertexAttrib2fv(V.location,st);break;case 3:i.vertexAttrib3fv(V.location,st);break;case 4:i.vertexAttrib4fv(V.location,st);break;default:i.vertexAttrib1fv(V.location,st)}}}}M()}function A(){T();for(const _ in n){const R=n[_];for(const I in R){const N=R[I];for(const H in N)h(N[H].object),delete N[H];delete R[I]}delete n[_]}}function b(_){if(n[_.id]===void 0)return;const R=n[_.id];for(const I in R){const N=R[I];for(const H in N)h(N[H].object),delete N[H];delete R[I]}delete n[_.id]}function w(_){for(const R in n){const I=n[R];if(I[_.id]===void 0)continue;const N=I[_.id];for(const H in N)h(N[H].object),delete N[H];delete I[_.id]}}function T(){y(),a=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:y,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfProgram:w,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function Fm(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Om(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(w){return!(w!==dn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){const T=w===pn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Bn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==On&&!T)}function l(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:x,vertexTextures:A,maxSamples:b}}function km(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new Ci,o=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const M=r?0:n,S=M*4;let x=p.clippingState||null;l.value=x,x=h(g,f,S,d);for(let A=0;A!==S;++A)x[A]=e[A];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=d+v*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,x=d;S!==v;++S,x+=4)a.copy(u[S]).applyMatrix4(M,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Bm(i){let t=new WeakMap;function e(a,o){return o===Po?a.mapping=Ms:o===Lo&&(a.mapping=Ss),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Po||o===Lo)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Zf(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Tl extends Kh{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const ps=4,Mc=[.125,.215,.35,.446,.526,.582],Pi=20,Ka=new Tl,Sc=new gt;let Qa=null,to=0,eo=0,no=!1;const Ri=(1+Math.sqrt(5))/2,rs=1/Ri,bc=[new L(-Ri,rs,0),new L(Ri,rs,0),new L(-rs,0,Ri),new L(rs,0,Ri),new L(0,Ri,-rs),new L(0,Ri,rs),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];class al{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Qa=this._renderer.getRenderTarget(),to=this._renderer.getActiveCubeFace(),eo=this._renderer.getActiveMipmapLevel(),no=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ec(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Qa,to,eo),this._renderer.xr.enabled=no,t.scissorTest=!1,Dr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ms||t.mapping===Ss?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Qa=this._renderer.getRenderTarget(),to=this._renderer.getActiveCubeFace(),eo=this._renderer.getActiveMipmapLevel(),no=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Fn,minFilter:Fn,generateMipmaps:!1,type:pn,format:dn,colorSpace:Ts,depthBuffer:!1},s=wc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wc(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=zm(r)),this._blurMaterial=Vm(r,t,e)}return s}_compileMaterial(t){const e=new Bt(this._lodPlanes[0],t);this._renderer.compile(e,Ka)}_sceneToCubeUV(t,e,n,s){const o=new Ze(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Sc),h.toneMapping=pi,h.autoClear=!1;const d=new Vn({name:"PMREM.Background",side:ze,depthWrite:!1,depthTest:!1}),g=new Bt(new Be,d);let v=!1;const m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,v=!0):(d.color.copy(Sc),v=!0);for(let p=0;p<6;p++){const M=p%3;M===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):M===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));const S=this._cubeSize;Dr(s,M*S,p>2?S:0,S,S),h.setRenderTarget(s),v&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Ms||t.mapping===Ss;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ec());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Bt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;Dr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Ka)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=bc[(s-r-1)%bc.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Bt(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Pi-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Pi;m>Pi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Pi}`);const p=[];let M=0;for(let w=0;w<Pi;++w){const T=w/v,y=Math.exp(-T*T/2);p.push(y),w===0?M+=y:w<m&&(M+=2*y)}for(let w=0;w<p.length;w++)p[w]=p[w]/M;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:S}=this;f.dTheta.value=g,f.mipInt.value=S-n;const x=this._sizeLods[s],A=3*x*(s>S-ps?s-S+ps:0),b=4*(this._cubeSize-x);Dr(e,A,b,3*x,2*x),l.setRenderTarget(e),l.render(u,Ka)}}function zm(i){const t=[],e=[],n=[];let s=i;const r=i-ps+1+Mc.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-ps?l=Mc[a-i+ps-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,v=3,m=2,p=1,M=new Float32Array(v*g*d),S=new Float32Array(m*g*d),x=new Float32Array(p*g*d);for(let b=0;b<d;b++){const w=b%3*2/3-1,T=b>2?0:-1,y=[w,T,0,w+2/3,T,0,w+2/3,T+1,0,w,T,0,w+2/3,T+1,0,w,T+1,0];M.set(y,v*g*b),S.set(f,m*g*b);const _=[b,b,b,b,b,b];x.set(_,p*g*b)}const A=new ye;A.setAttribute("position",new Pe(M,v)),A.setAttribute("uv",new Pe(S,m)),A.setAttribute("faceIndex",new Pe(x,p)),t.push(A),s>ps&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function wc(i,t,e){const n=new nn(i,t,e);return n.texture.mapping=_a,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Dr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Vm(i,t,e){const n=new Float32Array(Pi),s=new L(0,1,0);return new Ae({name:"SphericalGaussianBlur",defines:{n:Pi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Al(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Oe,depthTest:!1,depthWrite:!1})}function Ec(){return new Ae({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Al(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Oe,depthTest:!1,depthWrite:!1})}function Tc(){return new Ae({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Al(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Oe,depthTest:!1,depthWrite:!1})}function Al(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Hm(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Po||l===Lo,h=l===Ms||l===Ss;if(c||h){let u=t.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new al(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new al(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Gm(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&js("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Wm(i,t,e,n){const s={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);for(const g in f.morphAttributes){const v=f.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}f.removeEventListener("dispose",a),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const g in f)t.update(f[g],i.ARRAY_BUFFER);const d=u.morphAttributes;for(const g in d){const v=d[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],i.ARRAY_BUFFER)}}function c(u){const f=[],d=u.index,g=u.attributes.position;let v=0;if(d!==null){const M=d.array;v=d.version;for(let S=0,x=M.length;S<x;S+=3){const A=M[S+0],b=M[S+1],w=M[S+2];f.push(A,b,b,w,w,A)}}else if(g!==void 0){const M=g.array;v=g.version;for(let S=0,x=M.length/3-1;S<x;S+=3){const A=S+0,b=S+1,w=S+2;f.push(A,b,b,w,w,A)}}else return;const m=new(Xh(f)?Zh:jh)(f,1);m.version=v;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Xm(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*a,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/a,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,v,0,g);let p=0;for(let M=0;M<g;M++)p+=d[M]*v[M];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function qm(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ym(i,t,e){const n=new WeakMap,s=new pe;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let y=function(){w.dispose(),n.delete(o),o.removeEventListener("dispose",y)};f!==void 0&&f.texture.dispose();const d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let S=0;d===!0&&(S=1),g===!0&&(S=2),v===!0&&(S=3);let x=o.attributes.position.count*S,A=1;x>t.maxTextureSize&&(A=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const b=new Float32Array(x*A*4*u),w=new Yh(b,x,A,u);w.type=On,w.needsUpdate=!0;const T=S*4;for(let _=0;_<u;_++){const R=m[_],I=p[_],N=M[_],H=x*A*4*_;for(let O=0;O<R.count;O++){const U=O*T;d===!0&&(s.fromBufferAttribute(R,O),b[H+U+0]=s.x,b[H+U+1]=s.y,b[H+U+2]=s.z,b[H+U+3]=0),g===!0&&(s.fromBufferAttribute(I,O),b[H+U+4]=s.x,b[H+U+5]=s.y,b[H+U+6]=s.z,b[H+U+7]=0),v===!0&&(s.fromBufferAttribute(N,O),b[H+U+8]=s.x,b[H+U+9]=s.y,b[H+U+10]=s.z,b[H+U+11]=N.itemSize===4?s.w:1)}}f={count:u,texture:w,size:new tt(x,A)},n.set(o,f),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];const g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function $m(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}class Cl extends We{constructor(t,e,n,s,r,a,o,l,c,h=vs){if(h!==vs&&h!==Oi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===vs&&(n=Ni),n===void 0&&h===Oi&&(n=Fi),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ke,this.minFilter=l!==void 0?l:Ke,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const eu=new We,Ac=new Cl(1,1),nu=new Yh,iu=new Nf,su=new Qh,Cc=[],Rc=[],Pc=new Float32Array(16),Lc=new Float32Array(9),Dc=new Float32Array(4);function Cs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Cc[s];if(r===void 0&&(r=new Float32Array(s),Cc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Le(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function De(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Sa(i,t){let e=Rc[t];e===void 0&&(e=new Int32Array(t),Rc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function jm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Zm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2fv(this.addr,t),De(e,t)}}function Jm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;i.uniform3fv(this.addr,t),De(e,t)}}function Km(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4fv(this.addr,t),De(e,t)}}function Qm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;Dc.set(n),i.uniformMatrix2fv(this.addr,!1,Dc),De(e,n)}}function t0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;Lc.set(n),i.uniformMatrix3fv(this.addr,!1,Lc),De(e,n)}}function e0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;Pc.set(n),i.uniformMatrix4fv(this.addr,!1,Pc),De(e,n)}}function n0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function i0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2iv(this.addr,t),De(e,t)}}function s0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;i.uniform3iv(this.addr,t),De(e,t)}}function r0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4iv(this.addr,t),De(e,t)}}function a0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function o0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2uiv(this.addr,t),De(e,t)}}function l0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;i.uniform3uiv(this.addr,t),De(e,t)}}function c0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4uiv(this.addr,t),De(e,t)}}function h0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ac.compareFunction=Wh,r=Ac):r=eu,e.setTexture2D(t||r,s)}function u0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||iu,s)}function f0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||su,s)}function d0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||nu,s)}function p0(i){switch(i){case 5126:return jm;case 35664:return Zm;case 35665:return Jm;case 35666:return Km;case 35674:return Qm;case 35675:return t0;case 35676:return e0;case 5124:case 35670:return n0;case 35667:case 35671:return i0;case 35668:case 35672:return s0;case 35669:case 35673:return r0;case 5125:return a0;case 36294:return o0;case 36295:return l0;case 36296:return c0;case 35678:case 36198:case 36298:case 36306:case 35682:return h0;case 35679:case 36299:case 36307:return u0;case 35680:case 36300:case 36308:case 36293:return f0;case 36289:case 36303:case 36311:case 36292:return d0}}function m0(i,t){i.uniform1fv(this.addr,t)}function g0(i,t){const e=Cs(t,this.size,2);i.uniform2fv(this.addr,e)}function x0(i,t){const e=Cs(t,this.size,3);i.uniform3fv(this.addr,e)}function v0(i,t){const e=Cs(t,this.size,4);i.uniform4fv(this.addr,e)}function _0(i,t){const e=Cs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function y0(i,t){const e=Cs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function M0(i,t){const e=Cs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function S0(i,t){i.uniform1iv(this.addr,t)}function b0(i,t){i.uniform2iv(this.addr,t)}function w0(i,t){i.uniform3iv(this.addr,t)}function E0(i,t){i.uniform4iv(this.addr,t)}function T0(i,t){i.uniform1uiv(this.addr,t)}function A0(i,t){i.uniform2uiv(this.addr,t)}function C0(i,t){i.uniform3uiv(this.addr,t)}function R0(i,t){i.uniform4uiv(this.addr,t)}function P0(i,t,e){const n=this.cache,s=t.length,r=Sa(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||eu,r[a])}function L0(i,t,e){const n=this.cache,s=t.length,r=Sa(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||iu,r[a])}function D0(i,t,e){const n=this.cache,s=t.length,r=Sa(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||su,r[a])}function I0(i,t,e){const n=this.cache,s=t.length,r=Sa(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||nu,r[a])}function U0(i){switch(i){case 5126:return m0;case 35664:return g0;case 35665:return x0;case 35666:return v0;case 35674:return _0;case 35675:return y0;case 35676:return M0;case 5124:case 35670:return S0;case 35667:case 35671:return b0;case 35668:case 35672:return w0;case 35669:case 35673:return E0;case 5125:return T0;case 36294:return A0;case 36295:return C0;case 36296:return R0;case 35678:case 36198:case 36298:case 36306:case 35682:return P0;case 35679:case 36299:case 36307:return L0;case 35680:case 36300:case 36308:case 36293:return D0;case 36289:case 36303:case 36311:case 36292:return I0}}class N0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=p0(e.type)}}class F0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=U0(e.type)}}class O0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const io=/(\w+)(\])?(\[|\.)?/g;function Ic(i,t){i.seq.push(t),i.map[t.id]=t}function k0(i,t,e){const n=i.name,s=n.length;for(io.lastIndex=0;;){const r=io.exec(n),a=io.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ic(e,c===void 0?new N0(o,i,t):new F0(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new O0(o),Ic(e,u)),e=u}}}class ra{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);k0(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function Uc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const B0=37297;let z0=0;function V0(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Nc=new $t;function H0(i){ne._getMatrix(Nc,ne.workingColorSpace,i);const t=`mat3( ${Nc.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(i)){case ya:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Fc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+V0(i.getShaderSource(t),a)}else return s}function G0(i,t){const e=H0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function W0(i,t){let e;switch(t){case Rh:e="Linear";break;case Ph:e="Reinhard";break;case Lh:e="Cineon";break;case ml:e="ACESFilmic";break;case Dh:e="AgX";break;case Ih:e="Neutral";break;case pf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ir=new L;function X0(){ne.getLuminanceCoefficients(Ir);const i=Ir.x.toFixed(4),t=Ir.y.toFixed(4),e=Ir.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function q0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zs).join(`
`)}function Y0(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function $0(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Zs(i){return i!==""}function Oc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function kc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const j0=/^[ \t]*#include +<([\w\d./]+)>/gm;function ol(i){return i.replace(j0,J0)}const Z0=new Map;function J0(i,t){let e=jt[t];if(e===void 0){const n=Z0.get(t);if(n!==void 0)e=jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ol(e)}const K0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bc(i){return i.replace(K0,Q0)}function Q0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zc(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function tg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Eh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Th?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Jn&&(t="SHADOWMAP_TYPE_VSM"),t}function eg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ms:case Ss:t="ENVMAP_TYPE_CUBE";break;case _a:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ng(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ss:t="ENVMAP_MODE_REFRACTION";break}return t}function ig(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ch:t="ENVMAP_BLENDING_MULTIPLY";break;case ff:t="ENVMAP_BLENDING_MIX";break;case df:t="ENVMAP_BLENDING_ADD";break}return t}function sg(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function rg(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=tg(e),c=eg(e),h=ng(e),u=ig(e),f=sg(e),d=q0(e),g=Y0(r),v=s.createProgram();let m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Zs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Zs).join(`
`),p.length>0&&(p+=`
`)):(m=[zc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zs).join(`
`),p=[zc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==pi?"#define TONE_MAPPING":"",e.toneMapping!==pi?jt.tonemapping_pars_fragment:"",e.toneMapping!==pi?W0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,G0("linearToOutputTexel",e.outputColorSpace),X0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Zs).join(`
`)),a=ol(a),a=Oc(a,e),a=kc(a,e),o=ol(o),o=Oc(o,e),o=kc(o,e),a=Bc(a),o=Bc(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===tc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===tc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=M+m+a,x=M+p+o,A=Uc(s,s.VERTEX_SHADER,S),b=Uc(s,s.FRAGMENT_SHADER,x);s.attachShader(v,A),s.attachShader(v,b),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function w(R){if(i.debug.checkShaderErrors){const I=s.getProgramInfoLog(v).trim(),N=s.getShaderInfoLog(A).trim(),H=s.getShaderInfoLog(b).trim();let O=!0,U=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,A,b);else{const q=Fc(s,A,"vertex"),V=Fc(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+I+`
`+q+`
`+V)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(N===""||H==="")&&(U=!1);U&&(R.diagnostics={runnable:O,programLog:I,vertexShader:{log:N,prefix:m},fragmentShader:{log:H,prefix:p}})}s.deleteShader(A),s.deleteShader(b),T=new ra(s,v),y=$0(s,v)}let T;this.getUniforms=function(){return T===void 0&&w(this),T};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(v,B0)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=z0++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=b,this}let ag=0;class og{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new lg(t),e.set(t,n)),n}}class lg{constructor(t){this.id=ag++,this.code=t,this.usedTimes=0}}function cg(i,t,e,n,s,r,a){const o=new wl,l=new og,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,_,R,I,N){const H=I.fog,O=N.geometry,U=y.isMeshStandardMaterial?I.environment:null,q=(y.isMeshStandardMaterial?e:t).get(y.envMap||U),V=q&&q.mapping===_a?q.image.height:null,j=g[y.type];y.precision!==null&&(d=s.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));const st=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ut=st!==void 0?st.length:0;let wt=0;O.morphAttributes.position!==void 0&&(wt=1),O.morphAttributes.normal!==void 0&&(wt=2),O.morphAttributes.color!==void 0&&(wt=3);let Kt,Z,it,xt;if(j){const he=In[j];Kt=he.vertexShader,Z=he.fragmentShader}else Kt=y.vertexShader,Z=y.fragmentShader,l.update(y),it=l.getVertexShaderID(y),xt=l.getFragmentShaderID(y);const lt=i.getRenderTarget(),bt=i.state.buffers.depth.getReversed(),It=N.isInstancedMesh===!0,Rt=N.isBatchedMesh===!0,Jt=!!y.map,K=!!y.matcap,ot=!!q,D=!!y.aoMap,Ct=!!y.lightMap,rt=!!y.bumpMap,Mt=!!y.normalMap,ht=!!y.displacementMap,Nt=!!y.emissiveMap,vt=!!y.metalnessMap,P=!!y.roughnessMap,E=y.anisotropy>0,G=y.clearcoat>0,J=y.dispersion>0,nt=y.iridescence>0,Q=y.sheen>0,At=y.transmission>0,ft=E&&!!y.anisotropyMap,mt=G&&!!y.clearcoatMap,Xt=G&&!!y.clearcoatNormalMap,at=G&&!!y.clearcoatRoughnessMap,Et=nt&&!!y.iridescenceMap,Ft=nt&&!!y.iridescenceThicknessMap,Ot=Q&&!!y.sheenColorMap,Tt=Q&&!!y.sheenRoughnessMap,Qt=!!y.specularMap,kt=!!y.specularColorMap,se=!!y.specularIntensityMap,k=At&&!!y.transmissionMap,dt=At&&!!y.thicknessMap,Y=!!y.gradientMap,et=!!y.alphaMap,St=y.alphaTest>0,_t=!!y.alphaHash,qt=!!y.extensions;let Ee=pi;y.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Ee=i.toneMapping);const Ve={shaderID:j,shaderType:y.type,shaderName:y.name,vertexShader:Kt,fragmentShader:Z,defines:y.defines,customVertexShaderID:it,customFragmentShaderID:xt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:Rt,batchingColor:Rt&&N._colorsTexture!==null,instancing:It,instancingColor:It&&N.instanceColor!==null,instancingMorph:It&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:lt===null?i.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:Ts,alphaToCoverage:!!y.alphaToCoverage,map:Jt,matcap:K,envMap:ot,envMapMode:ot&&q.mapping,envMapCubeUVHeight:V,aoMap:D,lightMap:Ct,bumpMap:rt,normalMap:Mt,displacementMap:f&&ht,emissiveMap:Nt,normalMapObjectSpace:Mt&&y.normalMapType===vf,normalMapTangentSpace:Mt&&y.normalMapType===bl,metalnessMap:vt,roughnessMap:P,anisotropy:E,anisotropyMap:ft,clearcoat:G,clearcoatMap:mt,clearcoatNormalMap:Xt,clearcoatRoughnessMap:at,dispersion:J,iridescence:nt,iridescenceMap:Et,iridescenceThicknessMap:Ft,sheen:Q,sheenColorMap:Ot,sheenRoughnessMap:Tt,specularMap:Qt,specularColorMap:kt,specularIntensityMap:se,transmission:At,transmissionMap:k,thicknessMap:dt,gradientMap:Y,opaque:y.transparent===!1&&y.blending===Ui&&y.alphaToCoverage===!1,alphaMap:et,alphaTest:St,alphaHash:_t,combine:y.combine,mapUv:Jt&&v(y.map.channel),aoMapUv:D&&v(y.aoMap.channel),lightMapUv:Ct&&v(y.lightMap.channel),bumpMapUv:rt&&v(y.bumpMap.channel),normalMapUv:Mt&&v(y.normalMap.channel),displacementMapUv:ht&&v(y.displacementMap.channel),emissiveMapUv:Nt&&v(y.emissiveMap.channel),metalnessMapUv:vt&&v(y.metalnessMap.channel),roughnessMapUv:P&&v(y.roughnessMap.channel),anisotropyMapUv:ft&&v(y.anisotropyMap.channel),clearcoatMapUv:mt&&v(y.clearcoatMap.channel),clearcoatNormalMapUv:Xt&&v(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&v(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&v(y.iridescenceMap.channel),iridescenceThicknessMapUv:Ft&&v(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ot&&v(y.sheenColorMap.channel),sheenRoughnessMapUv:Tt&&v(y.sheenRoughnessMap.channel),specularMapUv:Qt&&v(y.specularMap.channel),specularColorMapUv:kt&&v(y.specularColorMap.channel),specularIntensityMapUv:se&&v(y.specularIntensityMap.channel),transmissionMapUv:k&&v(y.transmissionMap.channel),thicknessMapUv:dt&&v(y.thicknessMap.channel),alphaMapUv:et&&v(y.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Mt||E),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!O.attributes.uv&&(Jt||et),fog:!!H,useFog:y.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:bt,skinning:N.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:wt,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ee,decodeVideoTexture:Jt&&y.map.isVideoTexture===!0&&ne.getTransfer(y.map.colorSpace)===ue,decodeVideoTextureEmissive:Nt&&y.emissiveMap.isVideoTexture===!0&&ne.getTransfer(y.emissiveMap.colorSpace)===ue,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ke,flipSided:y.side===ze,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:qt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&y.extensions.multiDraw===!0||Rt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ve.vertexUv1s=c.has(1),Ve.vertexUv2s=c.has(2),Ve.vertexUv3s=c.has(3),c.clear(),Ve}function p(y){const _=[];if(y.shaderID?_.push(y.shaderID):(_.push(y.customVertexShaderID),_.push(y.customFragmentShaderID)),y.defines!==void 0)for(const R in y.defines)_.push(R),_.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(M(_,y),S(_,y),_.push(i.outputColorSpace)),_.push(y.customProgramCacheKey),_.join()}function M(y,_){y.push(_.precision),y.push(_.outputColorSpace),y.push(_.envMapMode),y.push(_.envMapCubeUVHeight),y.push(_.mapUv),y.push(_.alphaMapUv),y.push(_.lightMapUv),y.push(_.aoMapUv),y.push(_.bumpMapUv),y.push(_.normalMapUv),y.push(_.displacementMapUv),y.push(_.emissiveMapUv),y.push(_.metalnessMapUv),y.push(_.roughnessMapUv),y.push(_.anisotropyMapUv),y.push(_.clearcoatMapUv),y.push(_.clearcoatNormalMapUv),y.push(_.clearcoatRoughnessMapUv),y.push(_.iridescenceMapUv),y.push(_.iridescenceThicknessMapUv),y.push(_.sheenColorMapUv),y.push(_.sheenRoughnessMapUv),y.push(_.specularMapUv),y.push(_.specularColorMapUv),y.push(_.specularIntensityMapUv),y.push(_.transmissionMapUv),y.push(_.thicknessMapUv),y.push(_.combine),y.push(_.fogExp2),y.push(_.sizeAttenuation),y.push(_.morphTargetsCount),y.push(_.morphAttributeCount),y.push(_.numDirLights),y.push(_.numPointLights),y.push(_.numSpotLights),y.push(_.numSpotLightMaps),y.push(_.numHemiLights),y.push(_.numRectAreaLights),y.push(_.numDirLightShadows),y.push(_.numPointLightShadows),y.push(_.numSpotLightShadows),y.push(_.numSpotLightShadowsWithMaps),y.push(_.numLightProbes),y.push(_.shadowMapType),y.push(_.toneMapping),y.push(_.numClippingPlanes),y.push(_.numClipIntersection),y.push(_.depthPacking)}function S(y,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),y.push(o.mask)}function x(y){const _=g[y.type];let R;if(_){const I=In[_];R=Nn.clone(I.uniforms)}else R=y.uniforms;return R}function A(y,_){let R;for(let I=0,N=h.length;I<N;I++){const H=h[I];if(H.cacheKey===_){R=H,++R.usedTimes;break}}return R===void 0&&(R=new rg(i,_,y,r),h.push(R)),R}function b(y){if(--y.usedTimes===0){const _=h.indexOf(y);h[_]=h[h.length-1],h.pop(),y.destroy()}}function w(y){l.remove(y)}function T(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:A,releaseProgram:b,releaseShaderCache:w,programs:h,dispose:T}}function hg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ug(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Vc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Hc(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,f,d,g,v,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function o(u,f,d,g,v,m){const p=a(u,f,d,g,v,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(u,f,d,g,v,m){const p=a(u,f,d,g,v,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||ug),n.length>1&&n.sort(f||Vc),s.length>1&&s.sort(f||Vc)}function h(){for(let u=t,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function fg(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new Hc,i.set(n,[a])):s>=r.length?(a=new Hc,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function dg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new gt};break;case"SpotLight":e={position:new L,direction:new L,color:new gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new gt,groundColor:new gt};break;case"RectAreaLight":e={color:new gt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function pg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let mg=0;function gg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function xg(i){const t=new dg,e=pg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);const s=new L,r=new ee,a=new ee;function o(c){let h=0,u=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,M=0,S=0,x=0,A=0,b=0,w=0;c.sort(gg);for(let y=0,_=c.length;y<_;y++){const R=c[y],I=R.color,N=R.intensity,H=R.distance,O=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=I.r*N,u+=I.g*N,f+=I.b*N;else if(R.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(R.sh.coefficients[U],N);w++}else if(R.isDirectionalLight){const U=t.get(R);if(U.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const q=R.shadow,V=e.get(R);V.shadowIntensity=q.intensity,V.shadowBias=q.bias,V.shadowNormalBias=q.normalBias,V.shadowRadius=q.radius,V.shadowMapSize=q.mapSize,n.directionalShadow[d]=V,n.directionalShadowMap[d]=O,n.directionalShadowMatrix[d]=R.shadow.matrix,M++}n.directional[d]=U,d++}else if(R.isSpotLight){const U=t.get(R);U.position.setFromMatrixPosition(R.matrixWorld),U.color.copy(I).multiplyScalar(N),U.distance=H,U.coneCos=Math.cos(R.angle),U.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),U.decay=R.decay,n.spot[v]=U;const q=R.shadow;if(R.map&&(n.spotLightMap[A]=R.map,A++,q.updateMatrices(R),R.castShadow&&b++),n.spotLightMatrix[v]=q.matrix,R.castShadow){const V=e.get(R);V.shadowIntensity=q.intensity,V.shadowBias=q.bias,V.shadowNormalBias=q.normalBias,V.shadowRadius=q.radius,V.shadowMapSize=q.mapSize,n.spotShadow[v]=V,n.spotShadowMap[v]=O,x++}v++}else if(R.isRectAreaLight){const U=t.get(R);U.color.copy(I).multiplyScalar(N),U.halfWidth.set(R.width*.5,0,0),U.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=U,m++}else if(R.isPointLight){const U=t.get(R);if(U.color.copy(R.color).multiplyScalar(R.intensity),U.distance=R.distance,U.decay=R.decay,R.castShadow){const q=R.shadow,V=e.get(R);V.shadowIntensity=q.intensity,V.shadowBias=q.bias,V.shadowNormalBias=q.normalBias,V.shadowRadius=q.radius,V.shadowMapSize=q.mapSize,V.shadowCameraNear=q.camera.near,V.shadowCameraFar=q.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=O,n.pointShadowMatrix[g]=R.shadow.matrix,S++}n.point[g]=U,g++}else if(R.isHemisphereLight){const U=t.get(R);U.skyColor.copy(R.color).multiplyScalar(N),U.groundColor.copy(R.groundColor).multiplyScalar(N),n.hemi[p]=U,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pt.LTC_FLOAT_1,n.rectAreaLTC2=pt.LTC_FLOAT_2):(n.rectAreaLTC1=pt.LTC_HALF_1,n.rectAreaLTC2=pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const T=n.hash;(T.directionalLength!==d||T.pointLength!==g||T.spotLength!==v||T.rectAreaLength!==m||T.hemiLength!==p||T.numDirectionalShadows!==M||T.numPointShadows!==S||T.numSpotShadows!==x||T.numSpotMaps!==A||T.numLightProbes!==w)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=x+A-b,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=w,T.directionalLength=d,T.pointLength=g,T.spotLength=v,T.rectAreaLength=m,T.hemiLength=p,T.numDirectionalShadows=M,T.numPointShadows=S,T.numSpotShadows=x,T.numSpotMaps=A,T.numLightProbes=w,n.version=mg++)}function l(c,h){let u=0,f=0,d=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const S=c[p];if(S.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(S.isSpotLight){const x=n.spot[d];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(S.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(S.width*.5,0,0),x.halfHeight.set(0,S.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){const x=n.point[f];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(S.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function Gc(i){const t=new xg(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function vg(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Gc(i),t.set(s,[o])):r>=a.length?(o=new Gc(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class _g extends ni{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=gf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class yg extends ni{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Mg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function bg(i,t,e){let n=new El;const s=new tt,r=new tt,a=new pe,o=new _g({depthPacking:xf}),l=new yg,c={},h=e.maxTextureSize,u={[gi]:ze,[ze]:gi,[ke]:ke},f=new Ae({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:Mg,fragmentShader:Sg}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new ye;g.setAttribute("position",new Pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Bt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Eh;let p=this.type;this.render=function(b,w,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const y=i.getRenderTarget(),_=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Oe),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const N=p!==Jn&&this.type===Jn,H=p===Jn&&this.type!==Jn;for(let O=0,U=b.length;O<U;O++){const q=b[O],V=q.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const j=V.getFrameExtents();if(s.multiply(j),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,V.mapSize.y=r.y)),V.map===null||N===!0||H===!0){const ut=this.type!==Jn?{minFilter:Ke,magFilter:Ke}:{};V.map!==null&&V.map.dispose(),V.map=new nn(s.x,s.y,ut),V.map.texture.name=q.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();const st=V.getViewportCount();for(let ut=0;ut<st;ut++){const wt=V.getViewport(ut);a.set(r.x*wt.x,r.y*wt.y,r.x*wt.z,r.y*wt.w),I.viewport(a),V.updateMatrices(q,ut),n=V.getFrustum(),x(w,T,V.camera,q,this.type)}V.isPointLightShadow!==!0&&this.type===Jn&&M(V,T),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(y,_,R)};function M(b,w){const T=t.update(v);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new nn(s.x,s.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(w,null,T,f,v,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(w,null,T,d,v,null)}function S(b,w,T,y){let _=null;const R=T.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(R!==void 0)_=R;else if(_=T.isPointLight===!0?l:o,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const I=_.uuid,N=w.uuid;let H=c[I];H===void 0&&(H={},c[I]=H);let O=H[N];O===void 0&&(O=_.clone(),H[N]=O,w.addEventListener("dispose",A)),_=O}if(_.visible=w.visible,_.wireframe=w.wireframe,y===Jn?_.side=w.shadowSide!==null?w.shadowSide:w.side:_.side=w.shadowSide!==null?w.shadowSide:u[w.side],_.alphaMap=w.alphaMap,_.alphaTest=w.alphaTest,_.map=w.map,_.clipShadows=w.clipShadows,_.clippingPlanes=w.clippingPlanes,_.clipIntersection=w.clipIntersection,_.displacementMap=w.displacementMap,_.displacementScale=w.displacementScale,_.displacementBias=w.displacementBias,_.wireframeLinewidth=w.wireframeLinewidth,_.linewidth=w.linewidth,T.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const I=i.properties.get(_);I.light=T}return _}function x(b,w,T,y,_){if(b.visible===!1)return;if(b.layers.test(w.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&_===Jn)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,b.matrixWorld);const N=t.update(b),H=b.material;if(Array.isArray(H)){const O=N.groups;for(let U=0,q=O.length;U<q;U++){const V=O[U],j=H[V.materialIndex];if(j&&j.visible){const st=S(b,j,y,_);b.onBeforeShadow(i,b,w,T,N,st,V),i.renderBufferDirect(T,null,N,st,b,V),b.onAfterShadow(i,b,w,T,N,st,V)}}}else if(H.visible){const O=S(b,H,y,_);b.onBeforeShadow(i,b,w,T,N,O,null),i.renderBufferDirect(T,null,N,O,b,null),b.onAfterShadow(i,b,w,T,N,O,null)}}const I=b.children;for(let N=0,H=I.length;N<H;N++)x(I[N],w,T,y,_)}function A(b){b.target.removeEventListener("dispose",A);for(const T in c){const y=c[T],_=b.target.uuid;_ in y&&(y[_].dispose(),delete y[_])}}}const wg={[bo]:wo,[Eo]:Co,[To]:Ro,[ys]:Ao,[wo]:bo,[Co]:Eo,[Ro]:To,[Ao]:ys};function Eg(i,t){function e(){let k=!1;const dt=new pe;let Y=null;const et=new pe(0,0,0,0);return{setMask:function(St){Y!==St&&!k&&(i.colorMask(St,St,St,St),Y=St)},setLocked:function(St){k=St},setClear:function(St,_t,qt,Ee,Ve){Ve===!0&&(St*=Ee,_t*=Ee,qt*=Ee),dt.set(St,_t,qt,Ee),et.equals(dt)===!1&&(i.clearColor(St,_t,qt,Ee),et.copy(dt))},reset:function(){k=!1,Y=null,et.set(-1,0,0,0)}}}function n(){let k=!1,dt=!1,Y=null,et=null,St=null;return{setReversed:function(_t){if(dt!==_t){const qt=t.get("EXT_clip_control");dt?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT);const Ee=St;St=null,this.setClear(Ee)}dt=_t},getReversed:function(){return dt},setTest:function(_t){_t?lt(i.DEPTH_TEST):bt(i.DEPTH_TEST)},setMask:function(_t){Y!==_t&&!k&&(i.depthMask(_t),Y=_t)},setFunc:function(_t){if(dt&&(_t=wg[_t]),et!==_t){switch(_t){case bo:i.depthFunc(i.NEVER);break;case wo:i.depthFunc(i.ALWAYS);break;case Eo:i.depthFunc(i.LESS);break;case ys:i.depthFunc(i.LEQUAL);break;case To:i.depthFunc(i.EQUAL);break;case Ao:i.depthFunc(i.GEQUAL);break;case Co:i.depthFunc(i.GREATER);break;case Ro:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}et=_t}},setLocked:function(_t){k=_t},setClear:function(_t){St!==_t&&(dt&&(_t=1-_t),i.clearDepth(_t),St=_t)},reset:function(){k=!1,Y=null,et=null,St=null,dt=!1}}}function s(){let k=!1,dt=null,Y=null,et=null,St=null,_t=null,qt=null,Ee=null,Ve=null;return{setTest:function(he){k||(he?lt(i.STENCIL_TEST):bt(i.STENCIL_TEST))},setMask:function(he){dt!==he&&!k&&(i.stencilMask(he),dt=he)},setFunc:function(he,gn,Hn){(Y!==he||et!==gn||St!==Hn)&&(i.stencilFunc(he,gn,Hn),Y=he,et=gn,St=Hn)},setOp:function(he,gn,Hn){(_t!==he||qt!==gn||Ee!==Hn)&&(i.stencilOp(he,gn,Hn),_t=he,qt=gn,Ee=Hn)},setLocked:function(he){k=he},setClear:function(he){Ve!==he&&(i.clearStencil(he),Ve=he)},reset:function(){k=!1,dt=null,Y=null,et=null,St=null,_t=null,qt=null,Ee=null,Ve=null}}}const r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,M=null,S=null,x=null,A=null,b=null,w=new gt(0,0,0),T=0,y=!1,_=null,R=null,I=null,N=null,H=null;const O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,q=0;const V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(V)[1]),U=q>=1):V.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),U=q>=2);let j=null,st={};const ut=i.getParameter(i.SCISSOR_BOX),wt=i.getParameter(i.VIEWPORT),Kt=new pe().fromArray(ut),Z=new pe().fromArray(wt);function it(k,dt,Y,et){const St=new Uint8Array(4),_t=i.createTexture();i.bindTexture(k,_t),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qt=0;qt<Y;qt++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(dt,0,i.RGBA,1,1,et,0,i.RGBA,i.UNSIGNED_BYTE,St):i.texImage2D(dt+qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,St);return _t}const xt={};xt[i.TEXTURE_2D]=it(i.TEXTURE_2D,i.TEXTURE_2D,1),xt[i.TEXTURE_CUBE_MAP]=it(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),xt[i.TEXTURE_2D_ARRAY]=it(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),xt[i.TEXTURE_3D]=it(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),lt(i.DEPTH_TEST),a.setFunc(ys),rt(!1),Mt(Zl),lt(i.CULL_FACE),D(Oe);function lt(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function bt(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function It(k,dt){return u[k]!==dt?(i.bindFramebuffer(k,dt),u[k]=dt,k===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=dt),k===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=dt),!0):!1}function Rt(k,dt){let Y=d,et=!1;if(k){Y=f.get(dt),Y===void 0&&(Y=[],f.set(dt,Y));const St=k.textures;if(Y.length!==St.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,qt=St.length;_t<qt;_t++)Y[_t]=i.COLOR_ATTACHMENT0+_t;Y.length=St.length,et=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,et=!0);et&&i.drawBuffers(Y)}function Jt(k){return g!==k?(i.useProgram(k),g=k,!0):!1}const K={[bn]:i.FUNC_ADD,[Ju]:i.FUNC_SUBTRACT,[Ku]:i.FUNC_REVERSE_SUBTRACT};K[Qu]=i.MIN,K[tf]=i.MAX;const ot={[$s]:i.ZERO,[ef]:i.ONE,[nf]:i.SRC_COLOR,[_o]:i.SRC_ALPHA,[of]:i.SRC_ALPHA_SATURATE,[So]:i.DST_COLOR,[Mo]:i.DST_ALPHA,[sf]:i.ONE_MINUS_SRC_COLOR,[yo]:i.ONE_MINUS_SRC_ALPHA,[af]:i.ONE_MINUS_DST_COLOR,[rf]:i.ONE_MINUS_DST_ALPHA,[lf]:i.CONSTANT_COLOR,[cf]:i.ONE_MINUS_CONSTANT_COLOR,[hf]:i.CONSTANT_ALPHA,[uf]:i.ONE_MINUS_CONSTANT_ALPHA};function D(k,dt,Y,et,St,_t,qt,Ee,Ve,he){if(k===Oe){v===!0&&(bt(i.BLEND),v=!1);return}if(v===!1&&(lt(i.BLEND),v=!0),k!==Ah){if(k!==m||he!==y){if((p!==bn||x!==bn)&&(i.blendEquation(i.FUNC_ADD),p=bn,x=bn),he)switch(k){case Ui:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case er:i.blendFunc(i.ONE,i.ONE);break;case Jl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Ui:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case er:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Jl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}M=null,S=null,A=null,b=null,w.set(0,0,0),T=0,m=k,y=he}return}St=St||dt,_t=_t||Y,qt=qt||et,(dt!==p||St!==x)&&(i.blendEquationSeparate(K[dt],K[St]),p=dt,x=St),(Y!==M||et!==S||_t!==A||qt!==b)&&(i.blendFuncSeparate(ot[Y],ot[et],ot[_t],ot[qt]),M=Y,S=et,A=_t,b=qt),(Ee.equals(w)===!1||Ve!==T)&&(i.blendColor(Ee.r,Ee.g,Ee.b,Ve),w.copy(Ee),T=Ve),m=k,y=!1}function Ct(k,dt){k.side===ke?bt(i.CULL_FACE):lt(i.CULL_FACE);let Y=k.side===ze;dt&&(Y=!Y),rt(Y),k.blending===Ui&&k.transparent===!1?D(Oe):D(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);const et=k.stencilWrite;o.setTest(et),et&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Nt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):bt(i.SAMPLE_ALPHA_TO_COVERAGE)}function rt(k){_!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),_=k)}function Mt(k){k!==ju?(lt(i.CULL_FACE),k!==R&&(k===Zl?i.cullFace(i.BACK):k===Zu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):bt(i.CULL_FACE),R=k}function ht(k){k!==I&&(U&&i.lineWidth(k),I=k)}function Nt(k,dt,Y){k?(lt(i.POLYGON_OFFSET_FILL),(N!==dt||H!==Y)&&(i.polygonOffset(dt,Y),N=dt,H=Y)):bt(i.POLYGON_OFFSET_FILL)}function vt(k){k?lt(i.SCISSOR_TEST):bt(i.SCISSOR_TEST)}function P(k){k===void 0&&(k=i.TEXTURE0+O-1),j!==k&&(i.activeTexture(k),j=k)}function E(k,dt,Y){Y===void 0&&(j===null?Y=i.TEXTURE0+O-1:Y=j);let et=st[Y];et===void 0&&(et={type:void 0,texture:void 0},st[Y]=et),(et.type!==k||et.texture!==dt)&&(j!==Y&&(i.activeTexture(Y),j=Y),i.bindTexture(k,dt||xt[k]),et.type=k,et.texture=dt)}function G(){const k=st[j];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function J(){try{i.compressedTexImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function nt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Q(){try{i.texSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function At(){try{i.texSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ft(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function mt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Xt(){try{i.texStorage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function at(){try{i.texStorage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Et(){try{i.texImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ft(){try{i.texImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ot(k){Kt.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),Kt.copy(k))}function Tt(k){Z.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),Z.copy(k))}function Qt(k,dt){let Y=c.get(dt);Y===void 0&&(Y=new WeakMap,c.set(dt,Y));let et=Y.get(k);et===void 0&&(et=i.getUniformBlockIndex(dt,k.name),Y.set(k,et))}function kt(k,dt){const et=c.get(dt).get(k);l.get(dt)!==et&&(i.uniformBlockBinding(dt,et,k.__bindingPointIndex),l.set(dt,et))}function se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},j=null,st={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,M=null,S=null,x=null,A=null,b=null,w=new gt(0,0,0),T=0,y=!1,_=null,R=null,I=null,N=null,H=null,Kt.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:lt,disable:bt,bindFramebuffer:It,drawBuffers:Rt,useProgram:Jt,setBlending:D,setMaterial:Ct,setFlipSided:rt,setCullFace:Mt,setLineWidth:ht,setPolygonOffset:Nt,setScissorTest:vt,activeTexture:P,bindTexture:E,unbindTexture:G,compressedTexImage2D:J,compressedTexImage3D:nt,texImage2D:Et,texImage3D:Ft,updateUBOMapping:Qt,uniformBlockBinding:kt,texStorage2D:Xt,texStorage3D:at,texSubImage2D:Q,texSubImage3D:At,compressedTexSubImage2D:ft,compressedTexSubImage3D:mt,scissor:Ot,viewport:Tt,reset:se}}function Wc(i,t,e,n){const s=Tg(n);switch(e){case kh:return i*t;case zh:return i*t;case Vh:return i*t*2;case _l:return i*t/s.components*s.byteLength;case yl:return i*t/s.components*s.byteLength;case Hh:return i*t*2/s.components*s.byteLength;case Ml:return i*t*2/s.components*s.byteLength;case Bh:return i*t*3/s.components*s.byteLength;case dn:return i*t*4/s.components*s.byteLength;case Sl:return i*t*4/s.components*s.byteLength;case ta:case ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case na:case ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Uo:case Fo:return Math.max(i,16)*Math.max(t,8)/4;case Io:case No:return Math.max(i,8)*Math.max(t,8)/2;case Oo:case ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Vo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ho:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Go:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Wo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Xo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case qo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Yo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case $o:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case jo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Zo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Jo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ko:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Qo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case sa:case tl:case el:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Gh:case nl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case il:case sl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Tg(i){switch(i){case Bn:case Nh:return{byteLength:1,components:1};case nr:case Fh:case pn:return{byteLength:2,components:1};case xl:case vl:return{byteLength:2,components:4};case Ni:case gl:case On:return{byteLength:4,components:1};case Oh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Ag(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new tt,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,E){return d?new OffscreenCanvas(P,E):ca("canvas")}function v(P,E,G){let J=1;const nt=vt(P);if((nt.width>G||nt.height>G)&&(J=G/Math.max(nt.width,nt.height)),J<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const Q=Math.floor(J*nt.width),At=Math.floor(J*nt.height);u===void 0&&(u=g(Q,At));const ft=E?g(Q,At):u;return ft.width=Q,ft.height=At,ft.getContext("2d").drawImage(P,0,0,Q,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+Q+"x"+At+")."),ft}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(P,E,G,J,nt=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Q=E;if(E===i.RED&&(G===i.FLOAT&&(Q=i.R32F),G===i.HALF_FLOAT&&(Q=i.R16F),G===i.UNSIGNED_BYTE&&(Q=i.R8)),E===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.R8UI),G===i.UNSIGNED_SHORT&&(Q=i.R16UI),G===i.UNSIGNED_INT&&(Q=i.R32UI),G===i.BYTE&&(Q=i.R8I),G===i.SHORT&&(Q=i.R16I),G===i.INT&&(Q=i.R32I)),E===i.RG&&(G===i.FLOAT&&(Q=i.RG32F),G===i.HALF_FLOAT&&(Q=i.RG16F),G===i.UNSIGNED_BYTE&&(Q=i.RG8)),E===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.RG8UI),G===i.UNSIGNED_SHORT&&(Q=i.RG16UI),G===i.UNSIGNED_INT&&(Q=i.RG32UI),G===i.BYTE&&(Q=i.RG8I),G===i.SHORT&&(Q=i.RG16I),G===i.INT&&(Q=i.RG32I)),E===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),G===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),G===i.UNSIGNED_INT&&(Q=i.RGB32UI),G===i.BYTE&&(Q=i.RGB8I),G===i.SHORT&&(Q=i.RGB16I),G===i.INT&&(Q=i.RGB32I)),E===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),G===i.UNSIGNED_INT&&(Q=i.RGBA32UI),G===i.BYTE&&(Q=i.RGBA8I),G===i.SHORT&&(Q=i.RGBA16I),G===i.INT&&(Q=i.RGBA32I)),E===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),E===i.RGBA){const At=nt?ya:ne.getTransfer(J);G===i.FLOAT&&(Q=i.RGBA32F),G===i.HALF_FLOAT&&(Q=i.RGBA16F),G===i.UNSIGNED_BYTE&&(Q=At===ue?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function x(P,E){let G;return P?E===null||E===Ni||E===Fi?G=i.DEPTH24_STENCIL8:E===On?G=i.DEPTH32F_STENCIL8:E===nr&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ni||E===Fi?G=i.DEPTH_COMPONENT24:E===On?G=i.DEPTH_COMPONENT32F:E===nr&&(G=i.DEPTH_COMPONENT16),G}function A(P,E){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Ke&&P.minFilter!==Fn?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function b(P){const E=P.target;E.removeEventListener("dispose",b),T(E),E.isVideoTexture&&h.delete(E)}function w(P){const E=P.target;E.removeEventListener("dispose",w),_(E)}function T(P){const E=n.get(P);if(E.__webglInit===void 0)return;const G=P.source,J=f.get(G);if(J){const nt=J[E.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&y(P),Object.keys(J).length===0&&f.delete(G)}n.remove(P)}function y(P){const E=n.get(P);i.deleteTexture(E.__webglTexture);const G=P.source,J=f.get(G);delete J[E.__cacheKey],a.memory.textures--}function _(P){const E=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(E.__webglFramebuffer[J]))for(let nt=0;nt<E.__webglFramebuffer[J].length;nt++)i.deleteFramebuffer(E.__webglFramebuffer[J][nt]);else i.deleteFramebuffer(E.__webglFramebuffer[J]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[J])}else{if(Array.isArray(E.__webglFramebuffer))for(let J=0;J<E.__webglFramebuffer.length;J++)i.deleteFramebuffer(E.__webglFramebuffer[J]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let J=0;J<E.__webglColorRenderbuffer.length;J++)E.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[J]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const G=P.textures;for(let J=0,nt=G.length;J<nt;J++){const Q=n.get(G[J]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),a.memory.textures--),n.remove(G[J])}n.remove(P)}let R=0;function I(){R=0}function N(){const P=R;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),R+=1,P}function H(P){const E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function O(P,E){const G=n.get(P);if(P.isVideoTexture&&ht(P),P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){const J=P.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(G,P,E);return}}e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+E)}function U(P,E){const G=n.get(P);if(P.version>0&&G.__version!==P.version){Z(G,P,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+E)}function q(P,E){const G=n.get(P);if(P.version>0&&G.__version!==P.version){Z(G,P,E);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+E)}function V(P,E){const G=n.get(P);if(P.version>0&&G.__version!==P.version){it(G,P,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+E)}const j={[Tn]:i.REPEAT,[Di]:i.CLAMP_TO_EDGE,[Do]:i.MIRRORED_REPEAT},st={[Ke]:i.NEAREST,[mf]:i.NEAREST_MIPMAP_NEAREST,[dr]:i.NEAREST_MIPMAP_LINEAR,[Fn]:i.LINEAR,[Ra]:i.LINEAR_MIPMAP_NEAREST,[Ii]:i.LINEAR_MIPMAP_LINEAR},ut={[_f]:i.NEVER,[Ef]:i.ALWAYS,[yf]:i.LESS,[Wh]:i.LEQUAL,[Mf]:i.EQUAL,[wf]:i.GEQUAL,[Sf]:i.GREATER,[bf]:i.NOTEQUAL};function wt(P,E){if(E.type===On&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Fn||E.magFilter===Ra||E.magFilter===dr||E.magFilter===Ii||E.minFilter===Fn||E.minFilter===Ra||E.minFilter===dr||E.minFilter===Ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,j[E.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,j[E.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,j[E.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,st[E.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,st[E.minFilter]),E.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,ut[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Ke||E.minFilter!==dr&&E.minFilter!==Ii||E.type===On&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Kt(P,E){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",b));const J=E.source;let nt=f.get(J);nt===void 0&&(nt={},f.set(J,nt));const Q=H(E);if(Q!==P.__cacheKey){nt[Q]===void 0&&(nt[Q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),nt[Q].usedTimes++;const At=nt[P.__cacheKey];At!==void 0&&(nt[P.__cacheKey].usedTimes--,At.usedTimes===0&&y(E)),P.__cacheKey=Q,P.__webglTexture=nt[Q].texture}return G}function Z(P,E,G){let J=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(J=i.TEXTURE_3D);const nt=Kt(P,E),Q=E.source;e.bindTexture(J,P.__webglTexture,i.TEXTURE0+G);const At=n.get(Q);if(Q.version!==At.__version||nt===!0){e.activeTexture(i.TEXTURE0+G);const ft=ne.getPrimaries(ne.workingColorSpace),mt=E.colorSpace===ui?null:ne.getPrimaries(E.colorSpace),Xt=E.colorSpace===ui||ft===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt);let at=v(E.image,!1,s.maxTextureSize);at=Nt(E,at);const Et=r.convert(E.format,E.colorSpace),Ft=r.convert(E.type);let Ot=S(E.internalFormat,Et,Ft,E.colorSpace,E.isVideoTexture);wt(J,E);let Tt;const Qt=E.mipmaps,kt=E.isVideoTexture!==!0,se=At.__version===void 0||nt===!0,k=Q.dataReady,dt=A(E,at);if(E.isDepthTexture)Ot=x(E.format===Oi,E.type),se&&(kt?e.texStorage2D(i.TEXTURE_2D,1,Ot,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,Ot,at.width,at.height,0,Et,Ft,null));else if(E.isDataTexture)if(Qt.length>0){kt&&se&&e.texStorage2D(i.TEXTURE_2D,dt,Ot,Qt[0].width,Qt[0].height);for(let Y=0,et=Qt.length;Y<et;Y++)Tt=Qt[Y],kt?k&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,Tt.width,Tt.height,Et,Ft,Tt.data):e.texImage2D(i.TEXTURE_2D,Y,Ot,Tt.width,Tt.height,0,Et,Ft,Tt.data);E.generateMipmaps=!1}else kt?(se&&e.texStorage2D(i.TEXTURE_2D,dt,Ot,at.width,at.height),k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at.width,at.height,Et,Ft,at.data)):e.texImage2D(i.TEXTURE_2D,0,Ot,at.width,at.height,0,Et,Ft,at.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){kt&&se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,Ot,Qt[0].width,Qt[0].height,at.depth);for(let Y=0,et=Qt.length;Y<et;Y++)if(Tt=Qt[Y],E.format!==dn)if(Et!==null)if(kt){if(k)if(E.layerUpdates.size>0){const St=Wc(Tt.width,Tt.height,E.format,E.type);for(const _t of E.layerUpdates){const qt=Tt.data.subarray(_t*St/Tt.data.BYTES_PER_ELEMENT,(_t+1)*St/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,_t,Tt.width,Tt.height,1,Et,qt)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,Tt.width,Tt.height,at.depth,Et,Tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,Ot,Tt.width,Tt.height,at.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else kt?k&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,Tt.width,Tt.height,at.depth,Et,Ft,Tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Y,Ot,Tt.width,Tt.height,at.depth,0,Et,Ft,Tt.data)}else{kt&&se&&e.texStorage2D(i.TEXTURE_2D,dt,Ot,Qt[0].width,Qt[0].height);for(let Y=0,et=Qt.length;Y<et;Y++)Tt=Qt[Y],E.format!==dn?Et!==null?kt?k&&e.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,Tt.width,Tt.height,Et,Tt.data):e.compressedTexImage2D(i.TEXTURE_2D,Y,Ot,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):kt?k&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,Tt.width,Tt.height,Et,Ft,Tt.data):e.texImage2D(i.TEXTURE_2D,Y,Ot,Tt.width,Tt.height,0,Et,Ft,Tt.data)}else if(E.isDataArrayTexture)if(kt){if(se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,Ot,at.width,at.height,at.depth),k)if(E.layerUpdates.size>0){const Y=Wc(at.width,at.height,E.format,E.type);for(const et of E.layerUpdates){const St=at.data.subarray(et*Y/at.data.BYTES_PER_ELEMENT,(et+1)*Y/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,at.width,at.height,1,Et,Ft,St)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,Et,Ft,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ot,at.width,at.height,at.depth,0,Et,Ft,at.data);else if(E.isData3DTexture)kt?(se&&e.texStorage3D(i.TEXTURE_3D,dt,Ot,at.width,at.height,at.depth),k&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,Et,Ft,at.data)):e.texImage3D(i.TEXTURE_3D,0,Ot,at.width,at.height,at.depth,0,Et,Ft,at.data);else if(E.isFramebufferTexture){if(se)if(kt)e.texStorage2D(i.TEXTURE_2D,dt,Ot,at.width,at.height);else{let Y=at.width,et=at.height;for(let St=0;St<dt;St++)e.texImage2D(i.TEXTURE_2D,St,Ot,Y,et,0,Et,Ft,null),Y>>=1,et>>=1}}else if(Qt.length>0){if(kt&&se){const Y=vt(Qt[0]);e.texStorage2D(i.TEXTURE_2D,dt,Ot,Y.width,Y.height)}for(let Y=0,et=Qt.length;Y<et;Y++)Tt=Qt[Y],kt?k&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,Et,Ft,Tt):e.texImage2D(i.TEXTURE_2D,Y,Ot,Et,Ft,Tt);E.generateMipmaps=!1}else if(kt){if(se){const Y=vt(at);e.texStorage2D(i.TEXTURE_2D,dt,Ot,Y.width,Y.height)}k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Et,Ft,at)}else e.texImage2D(i.TEXTURE_2D,0,Ot,Et,Ft,at);m(E)&&p(J),At.__version=Q.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function it(P,E,G){if(E.image.length!==6)return;const J=Kt(P,E),nt=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+G);const Q=n.get(nt);if(nt.version!==Q.__version||J===!0){e.activeTexture(i.TEXTURE0+G);const At=ne.getPrimaries(ne.workingColorSpace),ft=E.colorSpace===ui?null:ne.getPrimaries(E.colorSpace),mt=E.colorSpace===ui||At===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);const Xt=E.isCompressedTexture||E.image[0].isCompressedTexture,at=E.image[0]&&E.image[0].isDataTexture,Et=[];for(let et=0;et<6;et++)!Xt&&!at?Et[et]=v(E.image[et],!0,s.maxCubemapSize):Et[et]=at?E.image[et].image:E.image[et],Et[et]=Nt(E,Et[et]);const Ft=Et[0],Ot=r.convert(E.format,E.colorSpace),Tt=r.convert(E.type),Qt=S(E.internalFormat,Ot,Tt,E.colorSpace),kt=E.isVideoTexture!==!0,se=Q.__version===void 0||J===!0,k=nt.dataReady;let dt=A(E,Ft);wt(i.TEXTURE_CUBE_MAP,E);let Y;if(Xt){kt&&se&&e.texStorage2D(i.TEXTURE_CUBE_MAP,dt,Qt,Ft.width,Ft.height);for(let et=0;et<6;et++){Y=Et[et].mipmaps;for(let St=0;St<Y.length;St++){const _t=Y[St];E.format!==dn?Ot!==null?kt?k&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,St,0,0,_t.width,_t.height,Ot,_t.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,St,Qt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):kt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,St,0,0,_t.width,_t.height,Ot,Tt,_t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,St,Qt,_t.width,_t.height,0,Ot,Tt,_t.data)}}}else{if(Y=E.mipmaps,kt&&se){Y.length>0&&dt++;const et=vt(Et[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,dt,Qt,et.width,et.height)}for(let et=0;et<6;et++)if(at){kt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Et[et].width,Et[et].height,Ot,Tt,Et[et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Qt,Et[et].width,Et[et].height,0,Ot,Tt,Et[et].data);for(let St=0;St<Y.length;St++){const qt=Y[St].image[et].image;kt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,St+1,0,0,qt.width,qt.height,Ot,Tt,qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,St+1,Qt,qt.width,qt.height,0,Ot,Tt,qt.data)}}else{kt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Ot,Tt,Et[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Qt,Ot,Tt,Et[et]);for(let St=0;St<Y.length;St++){const _t=Y[St];kt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,St+1,0,0,Ot,Tt,_t.image[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,St+1,Qt,Ot,Tt,_t.image[et])}}}m(E)&&p(i.TEXTURE_CUBE_MAP),Q.__version=nt.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function xt(P,E,G,J,nt,Q){const At=r.convert(G.format,G.colorSpace),ft=r.convert(G.type),mt=S(G.internalFormat,At,ft,G.colorSpace),Xt=n.get(E),at=n.get(G);if(at.__renderTarget=E,!Xt.__hasExternalTextures){const Et=Math.max(1,E.width>>Q),Ft=Math.max(1,E.height>>Q);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,Q,mt,Et,Ft,E.depth,0,At,ft,null):e.texImage2D(nt,Q,mt,Et,Ft,0,At,ft,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),Mt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,nt,at.__webglTexture,0,rt(E)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,nt,at.__webglTexture,Q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(P,E,G){if(i.bindRenderbuffer(i.RENDERBUFFER,P),E.depthBuffer){const J=E.depthTexture,nt=J&&J.isDepthTexture?J.type:null,Q=x(E.stencilBuffer,nt),At=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=rt(E);Mt(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft,Q,E.width,E.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,Q,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Q,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,P)}else{const J=E.textures;for(let nt=0;nt<J.length;nt++){const Q=J[nt],At=r.convert(Q.format,Q.colorSpace),ft=r.convert(Q.type),mt=S(Q.internalFormat,At,ft,Q.colorSpace),Xt=rt(E);G&&Mt(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Xt,mt,E.width,E.height):Mt(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Xt,mt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,mt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function bt(P,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=n.get(E.depthTexture);J.__renderTarget=E,(!J.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),O(E.depthTexture,0);const nt=J.__webglTexture,Q=rt(E);if(E.depthTexture.format===vs)Mt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0);else if(E.depthTexture.format===Oi)Mt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function It(P){const E=n.get(P),G=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){const J=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),J){const nt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,J.removeEventListener("dispose",nt)};J.addEventListener("dispose",nt),E.__depthDisposeCallback=nt}E.__boundDepthTexture=J}if(P.depthTexture&&!E.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");bt(E.__webglFramebuffer,P)}else if(G){E.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[J]),E.__webglDepthbuffer[J]===void 0)E.__webglDepthbuffer[J]=i.createRenderbuffer(),lt(E.__webglDepthbuffer[J],P,!1);else{const nt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=E.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),lt(E.__webglDepthbuffer,P,!1);else{const J=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,nt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Rt(P,E,G){const J=n.get(P);E!==void 0&&xt(J.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&It(P)}function Jt(P){const E=P.texture,G=n.get(P),J=n.get(E);P.addEventListener("dispose",w);const nt=P.textures,Q=P.isWebGLCubeRenderTarget===!0,At=nt.length>1;if(At||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=E.version,a.memory.textures++),Q){G.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer[ft]=[];for(let mt=0;mt<E.mipmaps.length;mt++)G.__webglFramebuffer[ft][mt]=i.createFramebuffer()}else G.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer=[];for(let ft=0;ft<E.mipmaps.length;ft++)G.__webglFramebuffer[ft]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(At)for(let ft=0,mt=nt.length;ft<mt;ft++){const Xt=n.get(nt[ft]);Xt.__webglTexture===void 0&&(Xt.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&Mt(P)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ft=0;ft<nt.length;ft++){const mt=nt[ft];G.__webglColorRenderbuffer[ft]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[ft]);const Xt=r.convert(mt.format,mt.colorSpace),at=r.convert(mt.type),Et=S(mt.internalFormat,Xt,at,mt.colorSpace,P.isXRRenderTarget===!0),Ft=rt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft,Et,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,G.__webglColorRenderbuffer[ft])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),lt(G.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),wt(i.TEXTURE_CUBE_MAP,E);for(let ft=0;ft<6;ft++)if(E.mipmaps&&E.mipmaps.length>0)for(let mt=0;mt<E.mipmaps.length;mt++)xt(G.__webglFramebuffer[ft][mt],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,mt);else xt(G.__webglFramebuffer[ft],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);m(E)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let ft=0,mt=nt.length;ft<mt;ft++){const Xt=nt[ft],at=n.get(Xt);e.bindTexture(i.TEXTURE_2D,at.__webglTexture),wt(i.TEXTURE_2D,Xt),xt(G.__webglFramebuffer,P,Xt,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,0),m(Xt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let ft=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ft=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,J.__webglTexture),wt(ft,E),E.mipmaps&&E.mipmaps.length>0)for(let mt=0;mt<E.mipmaps.length;mt++)xt(G.__webglFramebuffer[mt],P,E,i.COLOR_ATTACHMENT0,ft,mt);else xt(G.__webglFramebuffer,P,E,i.COLOR_ATTACHMENT0,ft,0);m(E)&&p(ft),e.unbindTexture()}P.depthBuffer&&It(P)}function K(P){const E=P.textures;for(let G=0,J=E.length;G<J;G++){const nt=E[G];if(m(nt)){const Q=M(P),At=n.get(nt).__webglTexture;e.bindTexture(Q,At),p(Q),e.unbindTexture()}}}const ot=[],D=[];function Ct(P){if(P.samples>0){if(Mt(P)===!1){const E=P.textures,G=P.width,J=P.height;let nt=i.COLOR_BUFFER_BIT;const Q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(P),ft=E.length>1;if(ft)for(let mt=0;mt<E.length;mt++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let mt=0;mt<E.length;mt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),ft){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[mt]);const Xt=n.get(E[mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Xt,0)}i.blitFramebuffer(0,0,G,J,0,0,G,J,nt,i.NEAREST),l===!0&&(ot.length=0,D.length=0,ot.push(i.COLOR_ATTACHMENT0+mt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ot.push(Q),D.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,D)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ot))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ft)for(let mt=0;mt<E.length;mt++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,At.__webglColorRenderbuffer[mt]);const Xt=n.get(E[mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,Xt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const E=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function rt(P){return Math.min(s.maxSamples,P.samples)}function Mt(P){const E=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ht(P){const E=a.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function Nt(P,E){const G=P.colorSpace,J=P.format,nt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==Ts&&G!==ui&&(ne.getTransfer(G)===ue?(J!==dn||nt!==Bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),E}function vt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=I,this.setTexture2D=O,this.setTexture2DArray=U,this.setTexture3D=q,this.setTextureCube=V,this.rebindTextures=Rt,this.setupRenderTarget=Jt,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=Ct,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=Mt}function Cg(i,t){function e(n,s=ui){let r;const a=ne.getTransfer(s);if(n===Bn)return i.UNSIGNED_BYTE;if(n===xl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===vl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Oh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Nh)return i.BYTE;if(n===Fh)return i.SHORT;if(n===nr)return i.UNSIGNED_SHORT;if(n===gl)return i.INT;if(n===Ni)return i.UNSIGNED_INT;if(n===On)return i.FLOAT;if(n===pn)return i.HALF_FLOAT;if(n===kh)return i.ALPHA;if(n===Bh)return i.RGB;if(n===dn)return i.RGBA;if(n===zh)return i.LUMINANCE;if(n===Vh)return i.LUMINANCE_ALPHA;if(n===vs)return i.DEPTH_COMPONENT;if(n===Oi)return i.DEPTH_STENCIL;if(n===_l)return i.RED;if(n===yl)return i.RED_INTEGER;if(n===Hh)return i.RG;if(n===Ml)return i.RG_INTEGER;if(n===Sl)return i.RGBA_INTEGER;if(n===ta||n===ea||n===na||n===ia)if(a===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ta)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ta)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Io||n===Uo||n===No||n===Fo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Io)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Uo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===No)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Fo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Oo||n===ko||n===Bo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Oo||n===ko)return a===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Bo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===zo||n===Vo||n===Ho||n===Go||n===Wo||n===Xo||n===qo||n===Yo||n===$o||n===jo||n===Zo||n===Jo||n===Ko||n===Qo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===zo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Vo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ho)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Go)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===qo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Yo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$o)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===jo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Zo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Jo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ko)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Qo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===sa||n===tl||n===el)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===sa)return a===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===tl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===el)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Gh||n===nl||n===il||n===sl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===sa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===nl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===il)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class Rg extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Zt extends ge{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Pg={type:"move"};class so{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Pg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Zt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Lg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Dg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Ig{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new We,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ae({vertexShader:Lg,fragmentShader:Dg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Bt(new Hi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ug extends As{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null;const v=new Ig,m=e.getContextAttributes();let p=null,M=null;const S=[],x=[],A=new tt;let b=null;const w=new Ze;w.viewport=new pe;const T=new Ze;T.viewport=new pe;const y=[w,T],_=new Rg;let R=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let it=S[Z];return it===void 0&&(it=new so,S[Z]=it),it.getTargetRaySpace()},this.getControllerGrip=function(Z){let it=S[Z];return it===void 0&&(it=new so,S[Z]=it),it.getGripSpace()},this.getHand=function(Z){let it=S[Z];return it===void 0&&(it=new so,S[Z]=it),it.getHandSpace()};function N(Z){const it=x.indexOf(Z.inputSource);if(it===-1)return;const xt=S[it];xt!==void 0&&(xt.update(Z.inputSource,Z.frame,c||a),xt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function H(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",O);for(let Z=0;Z<S.length;Z++){const it=x[Z];it!==null&&(x[Z]=null,S[Z].disconnect(it))}R=null,I=null,v.reset(),t.setRenderTarget(p),d=null,f=null,u=null,s=null,M=null,Kt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",H),s.addEventListener("inputsourceschange",O),m.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(A),s.renderState.layers===void 0){const it={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,it),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new nn(d.framebufferWidth,d.framebufferHeight,{format:dn,type:Bn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let it=null,xt=null,lt=null;m.depth&&(lt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=m.stencil?Oi:vs,xt=m.stencil?Fi:Ni);const bt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(bt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new nn(f.textureWidth,f.textureHeight,{format:dn,type:Bn,depthTexture:new Cl(f.textureWidth,f.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Kt.setContext(s),Kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function O(Z){for(let it=0;it<Z.removed.length;it++){const xt=Z.removed[it],lt=x.indexOf(xt);lt>=0&&(x[lt]=null,S[lt].disconnect(xt))}for(let it=0;it<Z.added.length;it++){const xt=Z.added[it];let lt=x.indexOf(xt);if(lt===-1){for(let It=0;It<S.length;It++)if(It>=x.length){x.push(xt),lt=It;break}else if(x[It]===null){x[It]=xt,lt=It;break}if(lt===-1)break}const bt=S[lt];bt&&bt.connect(xt)}}const U=new L,q=new L;function V(Z,it,xt){U.setFromMatrixPosition(it.matrixWorld),q.setFromMatrixPosition(xt.matrixWorld);const lt=U.distanceTo(q),bt=it.projectionMatrix.elements,It=xt.projectionMatrix.elements,Rt=bt[14]/(bt[10]-1),Jt=bt[14]/(bt[10]+1),K=(bt[9]+1)/bt[5],ot=(bt[9]-1)/bt[5],D=(bt[8]-1)/bt[0],Ct=(It[8]+1)/It[0],rt=Rt*D,Mt=Rt*Ct,ht=lt/(-D+Ct),Nt=ht*-D;if(it.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Nt),Z.translateZ(ht),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),bt[10]===-1)Z.projectionMatrix.copy(it.projectionMatrix),Z.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{const vt=Rt+ht,P=Jt+ht,E=rt-Nt,G=Mt+(lt-Nt),J=K*Jt/P*vt,nt=ot*Jt/P*vt;Z.projectionMatrix.makePerspective(E,G,J,nt,vt,P),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function j(Z,it){it===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(it.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let it=Z.near,xt=Z.far;v.texture!==null&&(v.depthNear>0&&(it=v.depthNear),v.depthFar>0&&(xt=v.depthFar)),_.near=T.near=w.near=it,_.far=T.far=w.far=xt,(R!==_.near||I!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),R=_.near,I=_.far),w.layers.mask=Z.layers.mask|2,T.layers.mask=Z.layers.mask|4,_.layers.mask=w.layers.mask|T.layers.mask;const lt=Z.parent,bt=_.cameras;j(_,lt);for(let It=0;It<bt.length;It++)j(bt[It],lt);bt.length===2?V(_,w,T):_.projectionMatrix.copy(w.projectionMatrix),st(Z,_,lt)};function st(Z,it,xt){xt===null?Z.matrix.copy(it.matrixWorld):(Z.matrix.copy(xt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(it.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(it.projectionMatrix),Z.projectionMatrixInverse.copy(it.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=la*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let ut=null;function wt(Z,it){if(h=it.getViewerPose(c||a),g=it,h!==null){const xt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let lt=!1;xt.length!==_.cameras.length&&(_.cameras.length=0,lt=!0);for(let It=0;It<xt.length;It++){const Rt=xt[It];let Jt=null;if(d!==null)Jt=d.getViewport(Rt);else{const ot=u.getViewSubImage(f,Rt);Jt=ot.viewport,It===0&&(t.setRenderTargetTextures(M,ot.colorTexture,f.ignoreDepthValues?void 0:ot.depthStencilTexture),t.setRenderTarget(M))}let K=y[It];K===void 0&&(K=new Ze,K.layers.enable(It),K.viewport=new pe,y[It]=K),K.matrix.fromArray(Rt.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(Rt.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(Jt.x,Jt.y,Jt.width,Jt.height),It===0&&(_.matrix.copy(K.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),lt===!0&&_.cameras.push(K)}const bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")){const It=u.getDepthInformation(xt[0]);It&&It.isValid&&It.texture&&v.init(t,It,s.renderState)}}for(let xt=0;xt<S.length;xt++){const lt=x[xt],bt=S[xt];lt!==null&&bt!==void 0&&bt.update(lt,it,c||a)}ut&&ut(Z,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),g=null}const Kt=new tu;Kt.setAnimationLoop(wt),this.setAnimationLoop=function(Z){ut=Z},this.dispose=function(){}}}const Ti=new zn,Ng=new ee;function Fg(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Jh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,S,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,M,S):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ze&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ze&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=t.get(p),S=M.envMap,x=M.envMapRotation;S&&(m.envMap.value=S,Ti.copy(x),Ti.x*=-1,Ti.y*=-1,Ti.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Ti.y*=-1,Ti.z*=-1),m.envMapRotation.value.setFromMatrix4(Ng.makeRotationFromEuler(Ti)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=S*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ze&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Og(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,S){const x=S.program;n.uniformBlockBinding(M,x)}function c(M,S){let x=s[M.id];x===void 0&&(g(M),x=h(M),s[M.id]=x,M.addEventListener("dispose",m));const A=S.program;n.updateUBOMapping(M,A);const b=t.render.frame;r[M.id]!==b&&(f(M),r[M.id]=b)}function h(M){const S=u();M.__bindingPointIndex=S;const x=i.createBuffer(),A=M.__size,b=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,A,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,x),x}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const S=s[M.id],x=M.uniforms,A=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let b=0,w=x.length;b<w;b++){const T=Array.isArray(x[b])?x[b]:[x[b]];for(let y=0,_=T.length;y<_;y++){const R=T[y];if(d(R,b,y,A)===!0){const I=R.__offset,N=Array.isArray(R.value)?R.value:[R.value];let H=0;for(let O=0;O<N.length;O++){const U=N[O],q=v(U);typeof U=="number"||typeof U=="boolean"?(R.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,I+H,R.__data)):U.isMatrix3?(R.__data[0]=U.elements[0],R.__data[1]=U.elements[1],R.__data[2]=U.elements[2],R.__data[3]=0,R.__data[4]=U.elements[3],R.__data[5]=U.elements[4],R.__data[6]=U.elements[5],R.__data[7]=0,R.__data[8]=U.elements[6],R.__data[9]=U.elements[7],R.__data[10]=U.elements[8],R.__data[11]=0):(U.toArray(R.__data,H),H+=q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,S,x,A){const b=M.value,w=S+"_"+x;if(A[w]===void 0)return typeof b=="number"||typeof b=="boolean"?A[w]=b:A[w]=b.clone(),!0;{const T=A[w];if(typeof b=="number"||typeof b=="boolean"){if(T!==b)return A[w]=b,!0}else if(T.equals(b)===!1)return T.copy(b),!0}return!1}function g(M){const S=M.uniforms;let x=0;const A=16;for(let w=0,T=S.length;w<T;w++){const y=Array.isArray(S[w])?S[w]:[S[w]];for(let _=0,R=y.length;_<R;_++){const I=y[_],N=Array.isArray(I.value)?I.value:[I.value];for(let H=0,O=N.length;H<O;H++){const U=N[H],q=v(U),V=x%A,j=V%q.boundary,st=V+j;x+=j,st!==0&&A-st<q.storage&&(x+=A-st),I.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=x,x+=q.storage}}}const b=x%A;return b>0&&(x+=A-b),M.__size=x,M.__cache={},this}function v(M){const S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=48,S.storage=48):M.isMatrix4?(S.boundary=64,S.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),S}function m(M){const S=M.target;S.removeEventListener("dispose",m);const x=a.indexOf(S.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(const M in s)i.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}class ru{constructor(t={}){const{canvas:e=Af(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const M=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=be,this.toneMapping=pi,this.toneMappingExposure=1;const x=this;let A=!1,b=0,w=0,T=null,y=-1,_=null;const R=new pe,I=new pe;let N=null;const H=new gt(0);let O=0,U=e.width,q=e.height,V=1,j=null,st=null;const ut=new pe(0,0,U,q),wt=new pe(0,0,U,q);let Kt=!1;const Z=new El;let it=!1,xt=!1;const lt=new ee,bt=new ee,It=new L,Rt=new pe,Jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let K=!1;function ot(){return T===null?V:1}let D=n;function Ct(C,B){return e.getContext(C,B)}try{const C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${pl}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",_t,!1),D===null){const B="webgl2";if(D=Ct(B,C),D===null)throw Ct(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let rt,Mt,ht,Nt,vt,P,E,G,J,nt,Q,At,ft,mt,Xt,at,Et,Ft,Ot,Tt,Qt,kt,se,k;function dt(){rt=new Gm(D),rt.init(),kt=new Cg(D,rt),Mt=new Om(D,rt,t,kt),ht=new Eg(D,rt),Mt.reverseDepthBuffer&&f&&ht.buffers.depth.setReversed(!0),Nt=new qm(D),vt=new hg,P=new Ag(D,rt,ht,vt,Mt,kt,Nt),E=new Bm(x),G=new Hm(x),J=new Qf(D),se=new Nm(D,J),nt=new Wm(D,J,Nt,se),Q=new $m(D,nt,J,Nt),Ot=new Ym(D,Mt,P),at=new km(vt),At=new cg(x,E,G,rt,Mt,se,at),ft=new Fg(x,vt),mt=new fg,Xt=new vg(rt),Ft=new Um(x,E,G,ht,Q,d,l),Et=new bg(x,Q,Mt),k=new Og(D,Nt,Mt,ht),Tt=new Fm(D,rt,Nt),Qt=new Xm(D,rt,Nt),Nt.programs=At.programs,x.capabilities=Mt,x.extensions=rt,x.properties=vt,x.renderLists=mt,x.shadowMap=Et,x.state=ht,x.info=Nt}dt();const Y=new Ug(x,D);this.xr=Y,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const C=rt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=rt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(C){C!==void 0&&(V=C,this.setSize(U,q,!1))},this.getSize=function(C){return C.set(U,q)},this.setSize=function(C,B,W=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=C,q=B,e.width=Math.floor(C*V),e.height=Math.floor(B*V),W===!0&&(e.style.width=C+"px",e.style.height=B+"px"),this.setViewport(0,0,C,B)},this.getDrawingBufferSize=function(C){return C.set(U*V,q*V).floor()},this.setDrawingBufferSize=function(C,B,W){U=C,q=B,V=W,e.width=Math.floor(C*W),e.height=Math.floor(B*W),this.setViewport(0,0,C,B)},this.getCurrentViewport=function(C){return C.copy(R)},this.getViewport=function(C){return C.copy(ut)},this.setViewport=function(C,B,W,X){C.isVector4?ut.set(C.x,C.y,C.z,C.w):ut.set(C,B,W,X),ht.viewport(R.copy(ut).multiplyScalar(V).round())},this.getScissor=function(C){return C.copy(wt)},this.setScissor=function(C,B,W,X){C.isVector4?wt.set(C.x,C.y,C.z,C.w):wt.set(C,B,W,X),ht.scissor(I.copy(wt).multiplyScalar(V).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(C){ht.setScissorTest(Kt=C)},this.setOpaqueSort=function(C){j=C},this.setTransparentSort=function(C){st=C},this.getClearColor=function(C){return C.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor.apply(Ft,arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha.apply(Ft,arguments)},this.clear=function(C=!0,B=!0,W=!0){let X=0;if(C){let z=!1;if(T!==null){const ct=T.texture.format;z=ct===Sl||ct===Ml||ct===yl}if(z){const ct=T.texture.type,yt=ct===Bn||ct===Ni||ct===nr||ct===Fi||ct===xl||ct===vl,Pt=Ft.getClearColor(),Lt=Ft.getClearAlpha(),zt=Pt.r,Yt=Pt.g,Dt=Pt.b;yt?(g[0]=zt,g[1]=Yt,g[2]=Dt,g[3]=Lt,D.clearBufferuiv(D.COLOR,0,g)):(v[0]=zt,v[1]=Yt,v[2]=Dt,v[3]=Lt,D.clearBufferiv(D.COLOR,0,v))}else X|=D.COLOR_BUFFER_BIT}B&&(X|=D.DEPTH_BUFFER_BIT),W&&(X|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),mt.dispose(),Xt.dispose(),vt.dispose(),E.dispose(),G.dispose(),Q.dispose(),se.dispose(),k.dispose(),At.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",kl),Y.removeEventListener("sessionend",Bl),vi.stop()};function et(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const C=Nt.autoReset,B=Et.enabled,W=Et.autoUpdate,X=Et.needsUpdate,z=Et.type;dt(),Nt.autoReset=C,Et.enabled=B,Et.autoUpdate=W,Et.needsUpdate=X,Et.type=z}function _t(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function qt(C){const B=C.target;B.removeEventListener("dispose",qt),Ee(B)}function Ee(C){Ve(C),vt.remove(C)}function Ve(C){const B=vt.get(C).programs;B!==void 0&&(B.forEach(function(W){At.releaseProgram(W)}),C.isShaderMaterial&&At.releaseShaderCache(C))}this.renderBufferDirect=function(C,B,W,X,z,ct){B===null&&(B=Jt);const yt=z.isMesh&&z.matrixWorld.determinant()<0,Pt=ku(C,B,W,X,z);ht.setMaterial(X,yt);let Lt=W.index,zt=1;if(X.wireframe===!0){if(Lt=nt.getWireframeAttribute(W),Lt===void 0)return;zt=2}const Yt=W.drawRange,Dt=W.attributes.position;let re=Yt.start*zt,me=(Yt.start+Yt.count)*zt;ct!==null&&(re=Math.max(re,ct.start*zt),me=Math.min(me,(ct.start+ct.count)*zt)),Lt!==null?(re=Math.max(re,0),me=Math.min(me,Lt.count)):Dt!=null&&(re=Math.max(re,0),me=Math.min(me,Dt.count));const xe=me-re;if(xe<0||xe===1/0)return;se.setup(z,X,Pt,W,Lt);let Qe,le=Tt;if(Lt!==null&&(Qe=J.get(Lt),le=Qt,le.setIndex(Qe)),z.isMesh)X.wireframe===!0?(ht.setLineWidth(X.wireframeLinewidth*ot()),le.setMode(D.LINES)):le.setMode(D.TRIANGLES);else if(z.isLine){let Ut=X.linewidth;Ut===void 0&&(Ut=1),ht.setLineWidth(Ut*ot()),z.isLineSegments?le.setMode(D.LINES):z.isLineLoop?le.setMode(D.LINE_LOOP):le.setMode(D.LINE_STRIP)}else z.isPoints?le.setMode(D.POINTS):z.isSprite&&le.setMode(D.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)le.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(rt.get("WEBGL_multi_draw"))le.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Ut=z._multiDrawStarts,Gn=z._multiDrawCounts,ce=z._multiDrawCount,xn=Lt?J.get(Lt).bytesPerElement:1,Wi=vt.get(X).currentProgram.getUniforms();for(let sn=0;sn<ce;sn++)Wi.setValue(D,"_gl_DrawID",sn),le.render(Ut[sn]/xn,Gn[sn])}else if(z.isInstancedMesh)le.renderInstances(re,xe,z.count);else if(W.isInstancedBufferGeometry){const Ut=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Gn=Math.min(W.instanceCount,Ut);le.renderInstances(re,xe,Gn)}else le.render(re,xe)};function he(C,B,W){C.transparent===!0&&C.side===ke&&C.forceSinglePass===!1?(C.side=ze,C.needsUpdate=!0,ur(C,B,W),C.side=gi,C.needsUpdate=!0,ur(C,B,W),C.side=ke):ur(C,B,W)}this.compile=function(C,B,W=null){W===null&&(W=C),p=Xt.get(W),p.init(B),S.push(p),W.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),C!==W&&C.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();const X=new Set;return C.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const ct=z.material;if(ct)if(Array.isArray(ct))for(let yt=0;yt<ct.length;yt++){const Pt=ct[yt];he(Pt,W,z),X.add(Pt)}else he(ct,W,z),X.add(ct)}),S.pop(),p=null,X},this.compileAsync=function(C,B,W=null){const X=this.compile(C,B,W);return new Promise(z=>{function ct(){if(X.forEach(function(yt){vt.get(yt).currentProgram.isReady()&&X.delete(yt)}),X.size===0){z(C);return}setTimeout(ct,10)}rt.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let gn=null;function Hn(C){gn&&gn(C)}function kl(){vi.stop()}function Bl(){vi.start()}const vi=new tu;vi.setAnimationLoop(Hn),typeof self<"u"&&vi.setContext(self),this.setAnimationLoop=function(C){gn=C,Y.setAnimationLoop(C),C===null?vi.stop():vi.start()},Y.addEventListener("sessionstart",kl),Y.addEventListener("sessionend",Bl),this.render=function(C,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(B),B=Y.getCamera()),C.isScene===!0&&C.onBeforeRender(x,C,B,T),p=Xt.get(C,S.length),p.init(B),S.push(p),bt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Z.setFromProjectionMatrix(bt),xt=this.localClippingEnabled,it=at.init(this.clippingPlanes,xt),m=mt.get(C,M.length),m.init(),M.push(m),Y.enabled===!0&&Y.isPresenting===!0){const ct=x.xr.getDepthSensingMesh();ct!==null&&Ca(ct,B,-1/0,x.sortObjects)}Ca(C,B,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(j,st),K=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,K&&Ft.addToRenderList(m,C),this.info.render.frame++,it===!0&&at.beginShadows();const W=p.state.shadowsArray;Et.render(W,C,B),it===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=m.opaque,z=m.transmissive;if(p.setupLights(),B.isArrayCamera){const ct=B.cameras;if(z.length>0)for(let yt=0,Pt=ct.length;yt<Pt;yt++){const Lt=ct[yt];Vl(X,z,C,Lt)}K&&Ft.render(C);for(let yt=0,Pt=ct.length;yt<Pt;yt++){const Lt=ct[yt];zl(m,C,Lt,Lt.viewport)}}else z.length>0&&Vl(X,z,C,B),K&&Ft.render(C),zl(m,C,B);T!==null&&(P.updateMultisampleRenderTarget(T),P.updateRenderTargetMipmap(T)),C.isScene===!0&&C.onAfterRender(x,C,B),se.resetDefaultState(),y=-1,_=null,S.pop(),S.length>0?(p=S[S.length-1],it===!0&&at.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Ca(C,B,W,X){if(C.visible===!1)return;if(C.layers.test(B.layers)){if(C.isGroup)W=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(B);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Z.intersectsSprite(C)){X&&Rt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(bt);const yt=Q.update(C),Pt=C.material;Pt.visible&&m.push(C,yt,Pt,W,Rt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Z.intersectsObject(C))){const yt=Q.update(C),Pt=C.material;if(X&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Rt.copy(C.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Rt.copy(yt.boundingSphere.center)),Rt.applyMatrix4(C.matrixWorld).applyMatrix4(bt)),Array.isArray(Pt)){const Lt=yt.groups;for(let zt=0,Yt=Lt.length;zt<Yt;zt++){const Dt=Lt[zt],re=Pt[Dt.materialIndex];re&&re.visible&&m.push(C,yt,re,W,Rt.z,Dt)}}else Pt.visible&&m.push(C,yt,Pt,W,Rt.z,null)}}const ct=C.children;for(let yt=0,Pt=ct.length;yt<Pt;yt++)Ca(ct[yt],B,W,X)}function zl(C,B,W,X){const z=C.opaque,ct=C.transmissive,yt=C.transparent;p.setupLightsView(W),it===!0&&at.setGlobalState(x.clippingPlanes,W),X&&ht.viewport(R.copy(X)),z.length>0&&hr(z,B,W),ct.length>0&&hr(ct,B,W),yt.length>0&&hr(yt,B,W),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function Vl(C,B,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new nn(1,1,{generateMipmaps:!0,type:rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float")?pn:Bn,minFilter:Ii,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));const ct=p.state.transmissionRenderTarget[X.id],yt=X.viewport||R;ct.setSize(yt.z,yt.w);const Pt=x.getRenderTarget();x.setRenderTarget(ct),x.getClearColor(H),O=x.getClearAlpha(),O<1&&x.setClearColor(16777215,.5),x.clear(),K&&Ft.render(W);const Lt=x.toneMapping;x.toneMapping=pi;const zt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),it===!0&&at.setGlobalState(x.clippingPlanes,X),hr(C,W,X),P.updateMultisampleRenderTarget(ct),P.updateRenderTargetMipmap(ct),rt.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let Dt=0,re=B.length;Dt<re;Dt++){const me=B[Dt],xe=me.object,Qe=me.geometry,le=me.material,Ut=me.group;if(le.side===ke&&xe.layers.test(X.layers)){const Gn=le.side;le.side=ze,le.needsUpdate=!0,Hl(xe,W,X,Qe,le,Ut),le.side=Gn,le.needsUpdate=!0,Yt=!0}}Yt===!0&&(P.updateMultisampleRenderTarget(ct),P.updateRenderTargetMipmap(ct))}x.setRenderTarget(Pt),x.setClearColor(H,O),zt!==void 0&&(X.viewport=zt),x.toneMapping=Lt}function hr(C,B,W){const X=B.isScene===!0?B.overrideMaterial:null;for(let z=0,ct=C.length;z<ct;z++){const yt=C[z],Pt=yt.object,Lt=yt.geometry,zt=X===null?yt.material:X,Yt=yt.group;Pt.layers.test(W.layers)&&Hl(Pt,B,W,Lt,zt,Yt)}}function Hl(C,B,W,X,z,ct){C.onBeforeRender(x,B,W,X,z,ct),C.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),z.onBeforeRender(x,B,W,X,C,ct),z.transparent===!0&&z.side===ke&&z.forceSinglePass===!1?(z.side=ze,z.needsUpdate=!0,x.renderBufferDirect(W,B,X,z,C,ct),z.side=gi,z.needsUpdate=!0,x.renderBufferDirect(W,B,X,z,C,ct),z.side=ke):x.renderBufferDirect(W,B,X,z,C,ct),C.onAfterRender(x,B,W,X,z,ct)}function ur(C,B,W){B.isScene!==!0&&(B=Jt);const X=vt.get(C),z=p.state.lights,ct=p.state.shadowsArray,yt=z.state.version,Pt=At.getParameters(C,z.state,ct,B,W),Lt=At.getProgramCacheKey(Pt);let zt=X.programs;X.environment=C.isMeshStandardMaterial?B.environment:null,X.fog=B.fog,X.envMap=(C.isMeshStandardMaterial?G:E).get(C.envMap||X.environment),X.envMapRotation=X.environment!==null&&C.envMap===null?B.environmentRotation:C.envMapRotation,zt===void 0&&(C.addEventListener("dispose",qt),zt=new Map,X.programs=zt);let Yt=zt.get(Lt);if(Yt!==void 0){if(X.currentProgram===Yt&&X.lightsStateVersion===yt)return Wl(C,Pt),Yt}else Pt.uniforms=At.getUniforms(C),C.onBeforeCompile(Pt,x),Yt=At.acquireProgram(Pt,Lt),zt.set(Lt,Yt),X.uniforms=Pt.uniforms;const Dt=X.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Dt.clippingPlanes=at.uniform),Wl(C,Pt),X.needsLights=zu(C),X.lightsStateVersion=yt,X.needsLights&&(Dt.ambientLightColor.value=z.state.ambient,Dt.lightProbe.value=z.state.probe,Dt.directionalLights.value=z.state.directional,Dt.directionalLightShadows.value=z.state.directionalShadow,Dt.spotLights.value=z.state.spot,Dt.spotLightShadows.value=z.state.spotShadow,Dt.rectAreaLights.value=z.state.rectArea,Dt.ltc_1.value=z.state.rectAreaLTC1,Dt.ltc_2.value=z.state.rectAreaLTC2,Dt.pointLights.value=z.state.point,Dt.pointLightShadows.value=z.state.pointShadow,Dt.hemisphereLights.value=z.state.hemi,Dt.directionalShadowMap.value=z.state.directionalShadowMap,Dt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Dt.spotShadowMap.value=z.state.spotShadowMap,Dt.spotLightMatrix.value=z.state.spotLightMatrix,Dt.spotLightMap.value=z.state.spotLightMap,Dt.pointShadowMap.value=z.state.pointShadowMap,Dt.pointShadowMatrix.value=z.state.pointShadowMatrix),X.currentProgram=Yt,X.uniformsList=null,Yt}function Gl(C){if(C.uniformsList===null){const B=C.currentProgram.getUniforms();C.uniformsList=ra.seqWithValue(B.seq,C.uniforms)}return C.uniformsList}function Wl(C,B){const W=vt.get(C);W.outputColorSpace=B.outputColorSpace,W.batching=B.batching,W.batchingColor=B.batchingColor,W.instancing=B.instancing,W.instancingColor=B.instancingColor,W.instancingMorph=B.instancingMorph,W.skinning=B.skinning,W.morphTargets=B.morphTargets,W.morphNormals=B.morphNormals,W.morphColors=B.morphColors,W.morphTargetsCount=B.morphTargetsCount,W.numClippingPlanes=B.numClippingPlanes,W.numIntersection=B.numClipIntersection,W.vertexAlphas=B.vertexAlphas,W.vertexTangents=B.vertexTangents,W.toneMapping=B.toneMapping}function ku(C,B,W,X,z){B.isScene!==!0&&(B=Jt),P.resetTextureUnits();const ct=B.fog,yt=X.isMeshStandardMaterial?B.environment:null,Pt=T===null?x.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Ts,Lt=(X.isMeshStandardMaterial?G:E).get(X.envMap||yt),zt=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Yt=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Dt=!!W.morphAttributes.position,re=!!W.morphAttributes.normal,me=!!W.morphAttributes.color;let xe=pi;X.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(xe=x.toneMapping);const Qe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,le=Qe!==void 0?Qe.length:0,Ut=vt.get(X),Gn=p.state.lights;if(it===!0&&(xt===!0||C!==_)){const ln=C===_&&X.id===y;at.setState(X,C,ln)}let ce=!1;X.version===Ut.__version?(Ut.needsLights&&Ut.lightsStateVersion!==Gn.state.version||Ut.outputColorSpace!==Pt||z.isBatchedMesh&&Ut.batching===!1||!z.isBatchedMesh&&Ut.batching===!0||z.isBatchedMesh&&Ut.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Ut.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Ut.instancing===!1||!z.isInstancedMesh&&Ut.instancing===!0||z.isSkinnedMesh&&Ut.skinning===!1||!z.isSkinnedMesh&&Ut.skinning===!0||z.isInstancedMesh&&Ut.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ut.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ut.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ut.instancingMorph===!1&&z.morphTexture!==null||Ut.envMap!==Lt||X.fog===!0&&Ut.fog!==ct||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==at.numPlanes||Ut.numIntersection!==at.numIntersection)||Ut.vertexAlphas!==zt||Ut.vertexTangents!==Yt||Ut.morphTargets!==Dt||Ut.morphNormals!==re||Ut.morphColors!==me||Ut.toneMapping!==xe||Ut.morphTargetsCount!==le)&&(ce=!0):(ce=!0,Ut.__version=X.version);let xn=Ut.currentProgram;ce===!0&&(xn=ur(X,B,z));let Wi=!1,sn=!1,Rs=!1;const ve=xn.getUniforms(),Pn=Ut.uniforms;if(ht.useProgram(xn.program)&&(Wi=!0,sn=!0,Rs=!0),X.id!==y&&(y=X.id,sn=!0),Wi||_!==C){ht.buffers.depth.getReversed()?(lt.copy(C.projectionMatrix),Rf(lt),Pf(lt),ve.setValue(D,"projectionMatrix",lt)):ve.setValue(D,"projectionMatrix",C.projectionMatrix),ve.setValue(D,"viewMatrix",C.matrixWorldInverse);const ii=ve.map.cameraPosition;ii!==void 0&&ii.setValue(D,It.setFromMatrixPosition(C.matrixWorld)),Mt.logarithmicDepthBuffer&&ve.setValue(D,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ve.setValue(D,"isOrthographic",C.isOrthographicCamera===!0),_!==C&&(_=C,sn=!0,Rs=!0)}if(z.isSkinnedMesh){ve.setOptional(D,z,"bindMatrix"),ve.setOptional(D,z,"bindMatrixInverse");const ln=z.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),ve.setValue(D,"boneTexture",ln.boneTexture,P))}z.isBatchedMesh&&(ve.setOptional(D,z,"batchingTexture"),ve.setValue(D,"batchingTexture",z._matricesTexture,P),ve.setOptional(D,z,"batchingIdTexture"),ve.setValue(D,"batchingIdTexture",z._indirectTexture,P),ve.setOptional(D,z,"batchingColorTexture"),z._colorsTexture!==null&&ve.setValue(D,"batchingColorTexture",z._colorsTexture,P));const Ps=W.morphAttributes;if((Ps.position!==void 0||Ps.normal!==void 0||Ps.color!==void 0)&&Ot.update(z,W,xn),(sn||Ut.receiveShadow!==z.receiveShadow)&&(Ut.receiveShadow=z.receiveShadow,ve.setValue(D,"receiveShadow",z.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Pn.envMap.value=Lt,Pn.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&B.environment!==null&&(Pn.envMapIntensity.value=B.environmentIntensity),sn&&(ve.setValue(D,"toneMappingExposure",x.toneMappingExposure),Ut.needsLights&&Bu(Pn,Rs),ct&&X.fog===!0&&ft.refreshFogUniforms(Pn,ct),ft.refreshMaterialUniforms(Pn,X,V,q,p.state.transmissionRenderTarget[C.id]),ra.upload(D,Gl(Ut),Pn,P)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(ra.upload(D,Gl(Ut),Pn,P),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ve.setValue(D,"center",z.center),ve.setValue(D,"modelViewMatrix",z.modelViewMatrix),ve.setValue(D,"normalMatrix",z.normalMatrix),ve.setValue(D,"modelMatrix",z.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const ln=X.uniformsGroups;for(let ii=0,si=ln.length;ii<si;ii++){const Xl=ln[ii];k.update(Xl,xn),k.bind(Xl,xn)}}return xn}function Bu(C,B){C.ambientLightColor.needsUpdate=B,C.lightProbe.needsUpdate=B,C.directionalLights.needsUpdate=B,C.directionalLightShadows.needsUpdate=B,C.pointLights.needsUpdate=B,C.pointLightShadows.needsUpdate=B,C.spotLights.needsUpdate=B,C.spotLightShadows.needsUpdate=B,C.rectAreaLights.needsUpdate=B,C.hemisphereLights.needsUpdate=B}function zu(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(C,B,W){vt.get(C.texture).__webglTexture=B,vt.get(C.depthTexture).__webglTexture=W;const X=vt.get(C);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||rt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,B){const W=vt.get(C);W.__webglFramebuffer=B,W.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(C,B=0,W=0){T=C,b=B,w=W;let X=!0,z=null,ct=!1,yt=!1;if(C){const Lt=vt.get(C);if(Lt.__useDefaultFramebuffer!==void 0)ht.bindFramebuffer(D.FRAMEBUFFER,null),X=!1;else if(Lt.__webglFramebuffer===void 0)P.setupRenderTarget(C);else if(Lt.__hasExternalTextures)P.rebindTextures(C,vt.get(C.texture).__webglTexture,vt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Dt=C.depthTexture;if(Lt.__boundDepthTexture!==Dt){if(Dt!==null&&vt.has(Dt)&&(C.width!==Dt.image.width||C.height!==Dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(C)}}const zt=C.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(yt=!0);const Yt=vt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Yt[B])?z=Yt[B][W]:z=Yt[B],ct=!0):C.samples>0&&P.useMultisampledRTT(C)===!1?z=vt.get(C).__webglMultisampledFramebuffer:Array.isArray(Yt)?z=Yt[W]:z=Yt,R.copy(C.viewport),I.copy(C.scissor),N=C.scissorTest}else R.copy(ut).multiplyScalar(V).floor(),I.copy(wt).multiplyScalar(V).floor(),N=Kt;if(ht.bindFramebuffer(D.FRAMEBUFFER,z)&&X&&ht.drawBuffers(C,z),ht.viewport(R),ht.scissor(I),ht.setScissorTest(N),ct){const Lt=vt.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+B,Lt.__webglTexture,W)}else if(yt){const Lt=vt.get(C.texture),zt=B||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Lt.__webglTexture,W||0,zt)}y=-1},this.readRenderTargetPixels=function(C,B,W,X,z,ct,yt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=vt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&yt!==void 0&&(Pt=Pt[yt]),Pt){ht.bindFramebuffer(D.FRAMEBUFFER,Pt);try{const Lt=C.texture,zt=Lt.format,Yt=Lt.type;if(!Mt.textureFormatReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Mt.textureTypeReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=C.width-X&&W>=0&&W<=C.height-z&&D.readPixels(B,W,X,z,kt.convert(zt),kt.convert(Yt),ct)}finally{const Lt=T!==null?vt.get(T).__webglFramebuffer:null;ht.bindFramebuffer(D.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(C,B,W,X,z,ct,yt){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=vt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&yt!==void 0&&(Pt=Pt[yt]),Pt){const Lt=C.texture,zt=Lt.format,Yt=Lt.type;if(!Mt.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Mt.textureTypeReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=C.width-X&&W>=0&&W<=C.height-z){ht.bindFramebuffer(D.FRAMEBUFFER,Pt);const Dt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Dt),D.bufferData(D.PIXEL_PACK_BUFFER,ct.byteLength,D.STREAM_READ),D.readPixels(B,W,X,z,kt.convert(zt),kt.convert(Yt),0);const re=T!==null?vt.get(T).__webglFramebuffer:null;ht.bindFramebuffer(D.FRAMEBUFFER,re);const me=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Cf(D,me,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Dt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ct),D.deleteBuffer(Dt),D.deleteSync(me),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,B=null,W=0){C.isTexture!==!0&&(js("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,C=arguments[1]);const X=Math.pow(2,-W),z=Math.floor(C.image.width*X),ct=Math.floor(C.image.height*X),yt=B!==null?B.x:0,Pt=B!==null?B.y:0;P.setTexture2D(C,0),D.copyTexSubImage2D(D.TEXTURE_2D,W,0,0,yt,Pt,z,ct),ht.unbindTexture()},this.copyTextureToTexture=function(C,B,W=null,X=null,z=0){C.isTexture!==!0&&(js("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,C=arguments[1],B=arguments[2],z=arguments[3]||0,W=null);let ct,yt,Pt,Lt,zt,Yt,Dt,re,me;const xe=C.isCompressedTexture?C.mipmaps[z]:C.image;W!==null?(ct=W.max.x-W.min.x,yt=W.max.y-W.min.y,Pt=W.isBox3?W.max.z-W.min.z:1,Lt=W.min.x,zt=W.min.y,Yt=W.isBox3?W.min.z:0):(ct=xe.width,yt=xe.height,Pt=xe.depth||1,Lt=0,zt=0,Yt=0),X!==null?(Dt=X.x,re=X.y,me=X.z):(Dt=0,re=0,me=0);const Qe=kt.convert(B.format),le=kt.convert(B.type);let Ut;B.isData3DTexture?(P.setTexture3D(B,0),Ut=D.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(P.setTexture2DArray(B,0),Ut=D.TEXTURE_2D_ARRAY):(P.setTexture2D(B,0),Ut=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,B.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,B.unpackAlignment);const Gn=D.getParameter(D.UNPACK_ROW_LENGTH),ce=D.getParameter(D.UNPACK_IMAGE_HEIGHT),xn=D.getParameter(D.UNPACK_SKIP_PIXELS),Wi=D.getParameter(D.UNPACK_SKIP_ROWS),sn=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,xe.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,xe.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Lt),D.pixelStorei(D.UNPACK_SKIP_ROWS,zt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Yt);const Rs=C.isDataArrayTexture||C.isData3DTexture,ve=B.isDataArrayTexture||B.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){const Pn=vt.get(C),Ps=vt.get(B),ln=vt.get(Pn.__renderTarget),ii=vt.get(Ps.__renderTarget);ht.bindFramebuffer(D.READ_FRAMEBUFFER,ln.__webglFramebuffer),ht.bindFramebuffer(D.DRAW_FRAMEBUFFER,ii.__webglFramebuffer);for(let si=0;si<Pt;si++)Rs&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,vt.get(C).__webglTexture,z,Yt+si),C.isDepthTexture?(ve&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,vt.get(B).__webglTexture,z,me+si),D.blitFramebuffer(Lt,zt,ct,yt,Dt,re,ct,yt,D.DEPTH_BUFFER_BIT,D.NEAREST)):ve?D.copyTexSubImage3D(Ut,z,Dt,re,me+si,Lt,zt,ct,yt):D.copyTexSubImage2D(Ut,z,Dt,re,me+si,Lt,zt,ct,yt);ht.bindFramebuffer(D.READ_FRAMEBUFFER,null),ht.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ve?C.isDataTexture||C.isData3DTexture?D.texSubImage3D(Ut,z,Dt,re,me,ct,yt,Pt,Qe,le,xe.data):B.isCompressedArrayTexture?D.compressedTexSubImage3D(Ut,z,Dt,re,me,ct,yt,Pt,Qe,xe.data):D.texSubImage3D(Ut,z,Dt,re,me,ct,yt,Pt,Qe,le,xe):C.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,z,Dt,re,ct,yt,Qe,le,xe.data):C.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,z,Dt,re,xe.width,xe.height,Qe,xe.data):D.texSubImage2D(D.TEXTURE_2D,z,Dt,re,ct,yt,Qe,le,xe);D.pixelStorei(D.UNPACK_ROW_LENGTH,Gn),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ce),D.pixelStorei(D.UNPACK_SKIP_PIXELS,xn),D.pixelStorei(D.UNPACK_SKIP_ROWS,Wi),D.pixelStorei(D.UNPACK_SKIP_IMAGES,sn),z===0&&B.generateMipmaps&&D.generateMipmap(Ut),ht.unbindTexture()},this.copyTextureToTexture3D=function(C,B,W=null,X=null,z=0){return C.isTexture!==!0&&(js("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,C=arguments[2],B=arguments[3],z=arguments[4]||0),js('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,B,W,X,z)},this.initRenderTarget=function(C){vt.get(C).__webglFramebuffer===void 0&&P.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?P.setTextureCube(C,0):C.isData3DTexture?P.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?P.setTexture2DArray(C,0):P.setTexture2D(C,0),ht.unbindTexture()},this.resetState=function(){b=0,w=0,T=null,ht.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}}class au{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new gt(t),this.near=e,this.far=n}clone(){return new au(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Rl extends ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class kg{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=rl,this.updateRanges=[],this.version=0,this.uuid=ti()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ti()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ti()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Xe=new L;class ha{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Un(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Un(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Un(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Un(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Un(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array),r=de(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Pe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ha(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Pl extends ni{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new gt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let as;const ks=new L,os=new L,ls=new L,cs=new tt,Bs=new tt,ou=new ee,Ur=new L,zs=new L,Nr=new L,Xc=new tt,ro=new tt,qc=new tt;class lu extends ge{constructor(t=new Pl){if(super(),this.isSprite=!0,this.type="Sprite",as===void 0){as=new ye;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new kg(e,5);as.setIndex([0,1,2,0,2,3]),as.setAttribute("position",new ha(n,3,0,!1)),as.setAttribute("uv",new ha(n,2,3,!1))}this.geometry=as,this.material=t,this.center=new tt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),os.setFromMatrixScale(this.matrixWorld),ou.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ls.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&os.multiplyScalar(-ls.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;Fr(Ur.set(-.5,-.5,0),ls,a,os,s,r),Fr(zs.set(.5,-.5,0),ls,a,os,s,r),Fr(Nr.set(.5,.5,0),ls,a,os,s,r),Xc.set(0,0),ro.set(1,0),qc.set(1,1);let o=t.ray.intersectTriangle(Ur,zs,Nr,!1,ks);if(o===null&&(Fr(zs.set(-.5,.5,0),ls,a,os,s,r),ro.set(0,1),o=t.ray.intersectTriangle(Ur,Nr,zs,!1,ks),o===null))return;const l=t.ray.origin.distanceTo(ks);l<t.near||l>t.far||e.push({distance:l,point:ks.clone(),uv:un.getInterpolation(ks,Ur,zs,Nr,Xc,ro,qc,new tt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Fr(i,t,e,n,s,r){cs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Bs.x=r*cs.x-s*cs.y,Bs.y=s*cs.x+r*cs.y):Bs.copy(cs),i.copy(t),i.x+=Bs.x,i.y+=Bs.y,i.applyMatrix4(ou)}class Ll extends We{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ke,h=Ke,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Yc extends Pe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const hs=new ee,$c=new ee,Or=[],jc=new zi,Bg=new ee,Vs=new Bt,Hs=new Vi;class zg extends Bt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Yc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Bg)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new zi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,hs),jc.copy(t.boundingBox).applyMatrix4(hs),this.boundingBox.union(jc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,hs),Hs.copy(t.boundingSphere).applyMatrix4(hs),this.boundingSphere.union(Hs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Vs.geometry=this.geometry,Vs.material=this.material,Vs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hs.copy(this.boundingSphere),Hs.applyMatrix4(n),t.ray.intersectsSphere(Hs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,hs),$c.multiplyMatrices(n,hs),Vs.matrixWorld=$c,Vs.raycast(t,Or);for(let a=0,o=Or.length;a<o;a++){const l=Or[a];l.instanceId=r,l.object=this,e.push(l)}Or.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Yc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ll(new Float32Array(s*this.count),s,this.count,_l,On));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class cu extends ni{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new gt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const ua=new L,fa=new L,Zc=new ee,Gs=new Ma,kr=new Vi,ao=new L,Jc=new L;class Vg extends ge{constructor(t=new ye,e=new cu){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)ua.fromBufferAttribute(e,s-1),fa.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ua.distanceTo(fa);t.setAttribute("lineDistance",new Gt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),kr.copy(n.boundingSphere),kr.applyMatrix4(s),kr.radius+=r,t.ray.intersectsSphere(kr)===!1)return;Zc.copy(s).invert(),Gs.copy(t.ray).applyMatrix4(Zc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=d,m=g-1;v<m;v+=c){const p=h.getX(v),M=h.getX(v+1),S=Br(this,t,Gs,l,p,M);S&&e.push(S)}if(this.isLineLoop){const v=h.getX(g-1),m=h.getX(d),p=Br(this,t,Gs,l,v,m);p&&e.push(p)}}else{const d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let v=d,m=g-1;v<m;v+=c){const p=Br(this,t,Gs,l,v,v+1);p&&e.push(p)}if(this.isLineLoop){const v=Br(this,t,Gs,l,g-1,d);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Br(i,t,e,n,s,r){const a=i.geometry.attributes.position;if(ua.fromBufferAttribute(a,s),fa.fromBufferAttribute(a,r),e.distanceSqToSegment(ua,fa,ao,Jc)>n)return;ao.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(ao);if(!(l<t.near||l>t.far))return{distance:l,point:Jc.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}class hu extends ni{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Kc=new ee,ll=new Ma,zr=new Vi,Vr=new L;class Hg extends ge{constructor(t=new ye,e=new hu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zr.copy(n.boundingSphere),zr.applyMatrix4(s),zr.radius+=r,t.ray.intersectsSphere(zr)===!1)return;Kc.copy(s).invert(),ll.copy(t.ray).applyMatrix4(Kc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=f,v=d;g<v;g++){const m=c.getX(g);Vr.fromBufferAttribute(u,m),Qc(Vr,m,l,s,t,e,this)}}else{const f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=f,v=d;g<v;g++)Vr.fromBufferAttribute(u,g),Qc(Vr,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Qc(i,t,e,n,s,r,a){const o=ll.distanceSqToPoint(i);if(o<e){const l=new L;ll.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class An extends We{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Cn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new tt:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new L,s=[],r=[],a=[],o=new L,l=new ee;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Ne(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Ne(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class ba extends Cn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new tt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Gg extends ba{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Dl(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const Hr=new L,oo=new Dl,lo=new Dl,co=new Dl;class ir extends Cn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Hr.subVectors(s[0],s[1]).add(s[0]),c=Hr);const u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Hr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Hr),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),oo.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,v,m),lo.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,v,m),co.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(oo.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),lo.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),co.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(oo.calc(l),lo.calc(l),co.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function th(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Wg(i,t){const e=1-i;return e*e*t}function Xg(i,t){return 2*(1-i)*i*t}function qg(i,t){return i*i*t}function Ks(i,t,e,n){return Wg(i,t)+Xg(i,e)+qg(i,n)}function Yg(i,t){const e=1-i;return e*e*e*t}function $g(i,t){const e=1-i;return 3*e*e*i*t}function jg(i,t){return 3*(1-i)*i*i*t}function Zg(i,t){return i*i*i*t}function Qs(i,t,e,n,s){return Yg(i,t)+$g(i,e)+jg(i,n)+Zg(i,s)}class uu extends Cn{constructor(t=new tt,e=new tt,n=new tt,s=new tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new tt){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Qs(t,s.x,r.x,a.x,o.x),Qs(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Jg extends Cn{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Qs(t,s.x,r.x,a.x,o.x),Qs(t,s.y,r.y,a.y,o.y),Qs(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class fu extends Cn{constructor(t=new tt,e=new tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new tt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class du extends Cn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class pu extends Cn{constructor(t=new tt,e=new tt,n=new tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new tt){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ks(t,s.x,r.x,a.x),Ks(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class mu extends Cn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ks(t,s.x,r.x,a.x),Ks(t,s.y,r.y,a.y),Ks(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Il extends Cn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new tt){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(th(o,l.x,c.x,h.x,u.x),th(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new tt().fromArray(s))}return this}}var da=Object.freeze({__proto__:null,ArcCurve:Gg,CatmullRomCurve3:ir,CubicBezierCurve:uu,CubicBezierCurve3:Jg,EllipseCurve:ba,LineCurve:fu,LineCurve3:du,QuadraticBezierCurve:pu,QuadraticBezierCurve3:mu,SplineCurve:Il});class gu extends Cn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new da[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new da[s.type]().fromJSON(s))}return this}}class cl extends gu{constructor(t){super(),this.type="Path",this.currentPoint=new tt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new fu(this.currentPoint.clone(),new tt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new pu(this.currentPoint.clone(),new tt(t,e),new tt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new uu(this.currentPoint.clone(),new tt(t,e),new tt(n,s),new tt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Il(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){const c=new ba(t,e,n,s,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class xi extends ye{constructor(t=[new tt(0,-.5),new tt(.5,0),new tt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ne(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/e,u=new L,f=new tt,d=new L,g=new L,v=new L;let m=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,d.x=p*1,d.y=-m,d.z=p*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(g)}for(let M=0;M<=e;M++){const S=n+M*h*s,x=Math.sin(S),A=Math.cos(S);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*x,u.y=t[b].y,u.z=t[b].x*A,a.push(u.x,u.y,u.z),f.x=M/e,f.y=b/(t.length-1),o.push(f.x,f.y);const w=l[3*b+0]*x,T=l[3*b+1],y=l[3*b+0]*A;c.push(w,T,y)}}for(let M=0;M<e;M++)for(let S=0;S<t.length-1;S++){const x=S+M*t.length,A=x,b=x+t.length,w=x+t.length+1,T=x+1;r.push(A,b,T),r.push(w,T,b)}this.setIndex(r),this.setAttribute("position",new Gt(a,3)),this.setAttribute("uv",new Gt(o,2)),this.setAttribute("normal",new Gt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xi(t.points,t.segments,t.phiStart,t.phiLength)}}class kn extends xi{constructor(t=1,e=1,n=4,s=8){const r=new cl;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new kn(t.radius,t.length,t.capSegments,t.radialSegments)}}class Ul extends ye{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new L,h=new tt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Gt(a,3)),this.setAttribute("normal",new Gt(o,3)),this.setAttribute("uv",new Gt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ul(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Je extends ye{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let g=0;const v=[],m=n/2;let p=0;M(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Gt(u,3)),this.setAttribute("normal",new Gt(f,3)),this.setAttribute("uv",new Gt(d,2));function M(){const x=new L,A=new L;let b=0;const w=(e-t)/n;for(let T=0;T<=r;T++){const y=[],_=T/r,R=_*(e-t)+t;for(let I=0;I<=s;I++){const N=I/s,H=N*l+o,O=Math.sin(H),U=Math.cos(H);A.x=R*O,A.y=-_*n+m,A.z=R*U,u.push(A.x,A.y,A.z),x.set(O,w,U).normalize(),f.push(x.x,x.y,x.z),d.push(N,1-_),y.push(g++)}v.push(y)}for(let T=0;T<s;T++)for(let y=0;y<r;y++){const _=v[y][T],R=v[y+1][T],I=v[y+1][T+1],N=v[y][T+1];(t>0||y!==0)&&(h.push(_,R,N),b+=3),(e>0||y!==r-1)&&(h.push(R,I,N),b+=3)}c.addGroup(p,b,0),p+=b}function S(x){const A=g,b=new tt,w=new L;let T=0;const y=x===!0?t:e,_=x===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,m*_,0),f.push(0,_,0),d.push(.5,.5),g++;const R=g;for(let I=0;I<=s;I++){const H=I/s*l+o,O=Math.cos(H),U=Math.sin(H);w.x=y*U,w.y=m*_,w.z=y*O,u.push(w.x,w.y,w.z),f.push(0,_,0),b.x=O*.5+.5,b.y=U*.5*_+.5,d.push(b.x,b.y),g++}for(let I=0;I<s;I++){const N=A+I,H=R+I;x===!0?h.push(H,H+1,N):h.push(H+1,H,N),T+=3}c.addGroup(p,T,x===!0?1:2),p+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Je(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ki extends Je{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new ki(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class cr extends ye{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Gt(r,3)),this.setAttribute("normal",new Gt(r.slice(),3)),this.setAttribute("uv",new Gt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const S=new L,x=new L,A=new L;for(let b=0;b<e.length;b+=3)d(e[b+0],S),d(e[b+1],x),d(e[b+2],A),l(S,x,A,M)}function l(M,S,x,A){const b=A+1,w=[];for(let T=0;T<=b;T++){w[T]=[];const y=M.clone().lerp(x,T/b),_=S.clone().lerp(x,T/b),R=b-T;for(let I=0;I<=R;I++)I===0&&T===b?w[T][I]=y:w[T][I]=y.clone().lerp(_,I/R)}for(let T=0;T<b;T++)for(let y=0;y<2*(b-T)-1;y++){const _=Math.floor(y/2);y%2===0?(f(w[T][_+1]),f(w[T+1][_]),f(w[T][_])):(f(w[T][_+1]),f(w[T+1][_+1]),f(w[T+1][_]))}}function c(M){const S=new L;for(let x=0;x<r.length;x+=3)S.x=r[x+0],S.y=r[x+1],S.z=r[x+2],S.normalize().multiplyScalar(M),r[x+0]=S.x,r[x+1]=S.y,r[x+2]=S.z}function h(){const M=new L;for(let S=0;S<r.length;S+=3){M.x=r[S+0],M.y=r[S+1],M.z=r[S+2];const x=m(M)/2/Math.PI+.5,A=p(M)/Math.PI+.5;a.push(x,1-A)}g(),u()}function u(){for(let M=0;M<a.length;M+=6){const S=a[M+0],x=a[M+2],A=a[M+4],b=Math.max(S,x,A),w=Math.min(S,x,A);b>.9&&w<.1&&(S<.2&&(a[M+0]+=1),x<.2&&(a[M+2]+=1),A<.2&&(a[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function d(M,S){const x=M*3;S.x=t[x+0],S.y=t[x+1],S.z=t[x+2]}function g(){const M=new L,S=new L,x=new L,A=new L,b=new tt,w=new tt,T=new tt;for(let y=0,_=0;y<r.length;y+=9,_+=6){M.set(r[y+0],r[y+1],r[y+2]),S.set(r[y+3],r[y+4],r[y+5]),x.set(r[y+6],r[y+7],r[y+8]),b.set(a[_+0],a[_+1]),w.set(a[_+2],a[_+3]),T.set(a[_+4],a[_+5]),A.copy(M).add(S).add(x).divideScalar(3);const R=m(A);v(b,_+0,M,R),v(w,_+2,S,R),v(T,_+4,x,R)}}function v(M,S,x,A){A<0&&M.x===1&&(a[S]=M.x-1),x.x===0&&x.z===0&&(a[S]=A/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cr(t.vertices,t.indices,t.radius,t.details)}}class xu extends cr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new xu(t.radius,t.detail)}}class vu extends cl{constructor(t){super(t),this.uuid=ti(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new cl().fromJSON(s))}return this}}const Kg={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=_u(i,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,f,d;if(n&&(r=ix(i,t,r,e)),i.length>80*e){o=c=i[0],l=h=i[1];for(let g=e;g<s;g+=e)u=i[g],f=i[g+1],u<o&&(o=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-o,h-l),d=d!==0?32767/d:0}return sr(r,a,e,o,l,d,0),a}};function _u(i,t,e,n,s){let r,a;if(s===px(i,t,e,n)>0)for(r=t;r<e;r+=n)a=eh(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=eh(r,i[r],i[r+1],a);return a&&wa(a,a.next)&&(ar(a),a=a.next),a}function Bi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(wa(e,e.next)||we(e.prev,e,e.next)===0)){if(ar(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function sr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&lx(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?tx(i,n,s,r):Qg(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),ar(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=ex(Bi(i),t,e),sr(i,t,e,n,s,r,2)):a===2&&nx(i,t,e,n,s,r):sr(Bi(i),t,e,n,s,r,1);break}}}function Qg(i){const t=i.prev,e=i,n=i.next;if(we(t,e,n)>=0)return!1;const s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,f=s>r?s>a?s:a:r>a?r:a,d=o>l?o>c?o:c:l>c?l:c;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&ms(s,o,r,l,a,c,g.x,g.y)&&we(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function tx(i,t,e,n){const s=i.prev,r=i,a=i.next;if(we(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=o<l?o<c?o:c:l<c?l:c,g=h<u?h<f?h:f:u<f?u:f,v=o>l?o>c?o:c:l>c?l:c,m=h>u?h>f?h:f:u>f?u:f,p=hl(d,g,t,e,n),M=hl(v,m,t,e,n);let S=i.prevZ,x=i.nextZ;for(;S&&S.z>=p&&x&&x.z<=M;){if(S.x>=d&&S.x<=v&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&ms(o,h,l,u,c,f,S.x,S.y)&&we(S.prev,S,S.next)>=0||(S=S.prevZ,x.x>=d&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&ms(o,h,l,u,c,f,x.x,x.y)&&we(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;S&&S.z>=p;){if(S.x>=d&&S.x<=v&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&ms(o,h,l,u,c,f,S.x,S.y)&&we(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;x&&x.z<=M;){if(x.x>=d&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&ms(o,h,l,u,c,f,x.x,x.y)&&we(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function ex(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!wa(s,r)&&yu(s,n,n.next,r)&&rr(s,r)&&rr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),ar(n),ar(n.next),n=i=r),n=n.next}while(n!==i);return Bi(n)}function nx(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ux(a,o)){let l=Mu(a,o);a=Bi(a,a.next),l=Bi(l,l.next),sr(a,t,e,n,s,r,0),sr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function ix(i,t,e,n){const s=[];let r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=_u(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(hx(c));for(s.sort(sx),r=0;r<s.length;r++)e=rx(s[r],e);return e}function sx(i,t){return i.x-t.x}function rx(i,t){const e=ax(i,t);if(!e)return t;const n=Mu(e,i);return Bi(n,n.next),Bi(e,e.next)}function ax(i,t){let e=t,n=-1/0,s;const r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const f=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;const o=s,l=s.x,c=s.y;let h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&ms(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),rr(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&ox(s,e)))&&(s=e,h=u)),e=e.next;while(e!==o);return s}function ox(i,t){return we(i.prev,i,t.prev)<0&&we(t.next,i,i.next)<0}function lx(i,t,e,n){let s=i;do s.z===0&&(s.z=hl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,cx(s)}function cx(i){let t,e,n,s,r,a,o,l,c=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(a>1);return i}function hl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function hx(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ms(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function ux(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!fx(i,t)&&(rr(i,t)&&rr(t,i)&&dx(i,t)&&(we(i.prev,i,t.prev)||we(i,t.prev,t))||wa(i,t)&&we(i.prev,i,i.next)>0&&we(t.prev,t,t.next)>0)}function we(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function wa(i,t){return i.x===t.x&&i.y===t.y}function yu(i,t,e,n){const s=Wr(we(i,t,e)),r=Wr(we(i,t,n)),a=Wr(we(e,n,i)),o=Wr(we(e,n,t));return!!(s!==r&&a!==o||s===0&&Gr(i,e,t)||r===0&&Gr(i,n,t)||a===0&&Gr(e,i,n)||o===0&&Gr(e,t,n))}function Gr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Wr(i){return i>0?1:i<0?-1:0}function fx(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&yu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function rr(i,t){return we(i.prev,i,i.next)<0?we(i,t,i.next)>=0&&we(i,i.prev,t)>=0:we(i,t,i.prev)<0||we(i,i.next,t)<0}function dx(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Mu(i,t){const e=new ul(i.i,i.x,i.y),n=new ul(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function eh(i,t,e,n){const s=new ul(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ar(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ul(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function px(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class mi{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return mi.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];nh(t),ih(n,t);let a=t.length;e.forEach(nh);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,ih(n,e[l]);const o=Kg.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function nh(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ih(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Su extends ye{constructor(t=new vu([new tt(.5,.5),new tt(-.5,.5),new tt(-.5,-.5),new tt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new Gt(s,3)),this.setAttribute("uv",new Gt(r,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:mx;let S,x=!1,A,b,w,T;p&&(S=p.getSpacedPoints(h),x=!0,f=!1,A=p.computeFrenetFrames(h,!1),b=new L,w=new L,T=new L),f||(m=0,d=0,g=0,v=0);const y=o.extractPoints(c);let _=y.shape;const R=y.holes;if(!mi.isClockWise(_)){_=_.reverse();for(let K=0,ot=R.length;K<ot;K++){const D=R[K];mi.isClockWise(D)&&(R[K]=D.reverse())}}const N=mi.triangulateShape(_,R),H=_;for(let K=0,ot=R.length;K<ot;K++){const D=R[K];_=_.concat(D)}function O(K,ot,D){return ot||console.error("THREE.ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(ot,D)}const U=_.length,q=N.length;function V(K,ot,D){let Ct,rt,Mt;const ht=K.x-ot.x,Nt=K.y-ot.y,vt=D.x-K.x,P=D.y-K.y,E=ht*ht+Nt*Nt,G=ht*P-Nt*vt;if(Math.abs(G)>Number.EPSILON){const J=Math.sqrt(E),nt=Math.sqrt(vt*vt+P*P),Q=ot.x-Nt/J,At=ot.y+ht/J,ft=D.x-P/nt,mt=D.y+vt/nt,Xt=((ft-Q)*P-(mt-At)*vt)/(ht*P-Nt*vt);Ct=Q+ht*Xt-K.x,rt=At+Nt*Xt-K.y;const at=Ct*Ct+rt*rt;if(at<=2)return new tt(Ct,rt);Mt=Math.sqrt(at/2)}else{let J=!1;ht>Number.EPSILON?vt>Number.EPSILON&&(J=!0):ht<-Number.EPSILON?vt<-Number.EPSILON&&(J=!0):Math.sign(Nt)===Math.sign(P)&&(J=!0),J?(Ct=-Nt,rt=ht,Mt=Math.sqrt(E)):(Ct=ht,rt=Nt,Mt=Math.sqrt(E/2))}return new tt(Ct/Mt,rt/Mt)}const j=[];for(let K=0,ot=H.length,D=ot-1,Ct=K+1;K<ot;K++,D++,Ct++)D===ot&&(D=0),Ct===ot&&(Ct=0),j[K]=V(H[K],H[D],H[Ct]);const st=[];let ut,wt=j.concat();for(let K=0,ot=R.length;K<ot;K++){const D=R[K];ut=[];for(let Ct=0,rt=D.length,Mt=rt-1,ht=Ct+1;Ct<rt;Ct++,Mt++,ht++)Mt===rt&&(Mt=0),ht===rt&&(ht=0),ut[Ct]=V(D[Ct],D[Mt],D[ht]);st.push(ut),wt=wt.concat(ut)}for(let K=0;K<m;K++){const ot=K/m,D=d*Math.cos(ot*Math.PI/2),Ct=g*Math.sin(ot*Math.PI/2)+v;for(let rt=0,Mt=H.length;rt<Mt;rt++){const ht=O(H[rt],j[rt],Ct);lt(ht.x,ht.y,-D)}for(let rt=0,Mt=R.length;rt<Mt;rt++){const ht=R[rt];ut=st[rt];for(let Nt=0,vt=ht.length;Nt<vt;Nt++){const P=O(ht[Nt],ut[Nt],Ct);lt(P.x,P.y,-D)}}}const Kt=g+v;for(let K=0;K<U;K++){const ot=f?O(_[K],wt[K],Kt):_[K];x?(w.copy(A.normals[0]).multiplyScalar(ot.x),b.copy(A.binormals[0]).multiplyScalar(ot.y),T.copy(S[0]).add(w).add(b),lt(T.x,T.y,T.z)):lt(ot.x,ot.y,0)}for(let K=1;K<=h;K++)for(let ot=0;ot<U;ot++){const D=f?O(_[ot],wt[ot],Kt):_[ot];x?(w.copy(A.normals[K]).multiplyScalar(D.x),b.copy(A.binormals[K]).multiplyScalar(D.y),T.copy(S[K]).add(w).add(b),lt(T.x,T.y,T.z)):lt(D.x,D.y,u/h*K)}for(let K=m-1;K>=0;K--){const ot=K/m,D=d*Math.cos(ot*Math.PI/2),Ct=g*Math.sin(ot*Math.PI/2)+v;for(let rt=0,Mt=H.length;rt<Mt;rt++){const ht=O(H[rt],j[rt],Ct);lt(ht.x,ht.y,u+D)}for(let rt=0,Mt=R.length;rt<Mt;rt++){const ht=R[rt];ut=st[rt];for(let Nt=0,vt=ht.length;Nt<vt;Nt++){const P=O(ht[Nt],ut[Nt],Ct);x?lt(P.x,P.y+S[h-1].y,S[h-1].x+D):lt(P.x,P.y,u+D)}}}Z(),it();function Z(){const K=s.length/3;if(f){let ot=0,D=U*ot;for(let Ct=0;Ct<q;Ct++){const rt=N[Ct];bt(rt[2]+D,rt[1]+D,rt[0]+D)}ot=h+m*2,D=U*ot;for(let Ct=0;Ct<q;Ct++){const rt=N[Ct];bt(rt[0]+D,rt[1]+D,rt[2]+D)}}else{for(let ot=0;ot<q;ot++){const D=N[ot];bt(D[2],D[1],D[0])}for(let ot=0;ot<q;ot++){const D=N[ot];bt(D[0]+U*h,D[1]+U*h,D[2]+U*h)}}n.addGroup(K,s.length/3-K,0)}function it(){const K=s.length/3;let ot=0;xt(H,ot),ot+=H.length;for(let D=0,Ct=R.length;D<Ct;D++){const rt=R[D];xt(rt,ot),ot+=rt.length}n.addGroup(K,s.length/3-K,1)}function xt(K,ot){let D=K.length;for(;--D>=0;){const Ct=D;let rt=D-1;rt<0&&(rt=K.length-1);for(let Mt=0,ht=h+m*2;Mt<ht;Mt++){const Nt=U*Mt,vt=U*(Mt+1),P=ot+Ct+Nt,E=ot+rt+Nt,G=ot+rt+vt,J=ot+Ct+vt;It(P,E,G,J)}}}function lt(K,ot,D){l.push(K),l.push(ot),l.push(D)}function bt(K,ot,D){Rt(K),Rt(ot),Rt(D);const Ct=s.length/3,rt=M.generateTopUV(n,s,Ct-3,Ct-2,Ct-1);Jt(rt[0]),Jt(rt[1]),Jt(rt[2])}function It(K,ot,D,Ct){Rt(K),Rt(ot),Rt(Ct),Rt(ot),Rt(D),Rt(Ct);const rt=s.length/3,Mt=M.generateSideWallUV(n,s,rt-6,rt-3,rt-2,rt-1);Jt(Mt[0]),Jt(Mt[1]),Jt(Mt[3]),Jt(Mt[1]),Jt(Mt[2]),Jt(Mt[3])}function Rt(K){s.push(l[K*3+0]),s.push(l[K*3+1]),s.push(l[K*3+2])}function Jt(K){r.push(K.x),r.push(K.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return gx(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new da[s.type]().fromJSON(s)),new Su(n,t.options)}}const mx={generateTopUV:function(i,t,e,n,s){const r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new tt(r,a),new tt(o,l),new tt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],g=t[s*3+2],v=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new tt(a,1-l),new tt(c,1-u),new tt(f,1-g),new tt(v,1-p)]:[new tt(o,1-l),new tt(h,1-u),new tt(d,1-g),new tt(m,1-p)]}};function gx(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class bu extends cr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new bu(t.radius,t.detail)}}class pa extends cr{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new pa(t.radius,t.detail)}}class wu extends ye{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let u=t;const f=(e-t)/s,d=new L,g=new tt;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){const p=r+m/n*a;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let v=0;v<s;v++){const m=v*(n+1);for(let p=0;p<n;p++){const M=p+m,S=M,x=M+n+1,A=M+n+2,b=M+1;o.push(S,x,b),o.push(x,A,b)}}this.setIndex(o),this.setAttribute("position",new Gt(l,3)),this.setAttribute("normal",new Gt(c,3)),this.setAttribute("uv",new Gt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wu(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Eu extends ye{constructor(t=new vu([new tt(0,.5),new tt(-.5,-.5),new tt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],a=[];let o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Gt(s,3)),this.setAttribute("normal",new Gt(r,3)),this.setAttribute("uv",new Gt(a,2));function c(h){const u=s.length/3,f=h.extractPoints(e);let d=f.shape;const g=f.holes;mi.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){const M=g[m];mi.isClockWise(M)===!0&&(g[m]=M.reverse())}const v=mi.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){const M=g[m];d=d.concat(M)}for(let m=0,p=d.length;m<p;m++){const M=d[m];s.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let m=0,p=v.length;m<p;m++){const M=v[m],S=M[0]+u,x=M[1]+u,A=M[2]+u;n.push(S,x,A),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return xx(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const a=e[t.shapes[s]];n.push(a)}return new Eu(n,t.curveSegments)}}function xx(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class Ht extends ye{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new L,f=new L,d=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const M=[],S=p/n;let x=0;p===0&&a===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let A=0;A<=e;A++){const b=A/e;u.x=-t*Math.cos(s+b*r)*Math.sin(a+S*o),u.y=t*Math.cos(a+S*o),u.z=t*Math.sin(s+b*r)*Math.sin(a+S*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(b+x,1-S),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){const S=h[p][M+1],x=h[p][M],A=h[p+1][M],b=h[p+1][M+1];(p!==0||a>0)&&d.push(S,x,b),(p!==n-1||l<Math.PI)&&d.push(x,A,b)}this.setIndex(d),this.setAttribute("position",new Gt(g,3)),this.setAttribute("normal",new Gt(v,3)),this.setAttribute("uv",new Gt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ht(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class wn extends ye{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new L,u=new L,f=new L;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){const v=g/s*r,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){const v=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,M=(s+1)*d+g;a.push(v,m,M),a.push(m,p,M)}this.setIndex(a),this.setAttribute("position",new Gt(o,3)),this.setAttribute("normal",new Gt(l,3)),this.setAttribute("uv",new Gt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class or extends ye{constructor(t=new mu(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new L,l=new L,c=new tt;let h=new L;const u=[],f=[],d=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Gt(u,3)),this.setAttribute("normal",new Gt(f,3)),this.setAttribute("uv",new Gt(d,2));function v(){for(let S=0;S<e;S++)m(S);m(r===!1?e:0),M(),p()}function m(S){h=t.getPointAt(S/e,h);const x=a.normals[S],A=a.binormals[S];for(let b=0;b<=s;b++){const w=b/s*Math.PI*2,T=Math.sin(w),y=-Math.cos(w);l.x=y*x.x+T*A.x,l.y=y*x.y+T*A.y,l.z=y*x.z+T*A.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function p(){for(let S=1;S<=e;S++)for(let x=1;x<=s;x++){const A=(s+1)*(S-1)+(x-1),b=(s+1)*S+(x-1),w=(s+1)*S+x,T=(s+1)*(S-1)+x;g.push(A,b,T),g.push(b,w,T)}}function M(){for(let S=0;S<=e;S++)for(let x=0;x<=s;x++)c.x=S/e,c.y=x/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new or(new da[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class vx extends Ae{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class te extends ni{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bl,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class En extends te{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new tt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ne(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new gt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new gt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new gt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class _x extends ni{static get type(){return"MeshNormalMaterial"}constructor(t){super(),this.isMeshNormalMaterial=!0,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bl,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}}class Ea extends ge{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new gt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class yx extends Ea{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ho=new ee,sh=new L,rh=new L;class Nl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tt(512,512),this.map=null,this.mapPass=null,this.matrix=new ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new El,this._frameExtents=new tt(1,1),this._viewportCount=1,this._viewports=[new pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;sh.setFromMatrixPosition(t.matrixWorld),e.position.copy(sh),rh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(rh),e.updateMatrixWorld(),ho.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ho),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ho)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Mx extends Nl{constructor(){super(new Ze(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=la*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Iv extends Ea{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ge.DEFAULT_UP),this.updateMatrix(),this.target=new ge,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Mx}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const ah=new ee,Ws=new L,uo=new L;class Sx extends Nl{constructor(){super(new Ze(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new tt(4,2),this._viewportCount=6,this._viewports=[new pe(2,1,1,1),new pe(0,1,1,1),new pe(3,1,1,1),new pe(1,1,1,1),new pe(3,0,1,1),new pe(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ws.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ws),uo.copy(n.position),uo.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(uo),n.updateMatrixWorld(),s.makeTranslation(-Ws.x,-Ws.y,-Ws.z),ah.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ah)}}class Tu extends Ea{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Sx}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class bx extends Nl{constructor(){super(new Tl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class wx extends Ea{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ge.DEFAULT_UP),this.updateMatrix(),this.target=new ge,this.shadow=new bx}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Au{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=oh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=oh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function oh(){return performance.now()}const lh=new ee;class Cu{constructor(t,e,n=0,s=1/0){this.ray=new Ma(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new wl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return lh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(lh),this}intersectObject(t,e=!0,n=[]){return fl(t,this,n,e),n.sort(ch),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)fl(t[s],this,n,e);return n.sort(ch),n}}function ch(i,t){return i.distance-t.distance}function fl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)fl(r[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:pl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=pl);class Ex extends Rl{constructor(){super();const t=new Be;t.deleteAttribute("uv");const e=new te({side:ze}),n=new te,s=new Tu(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new Bt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new Bt(t,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);const o=new Bt(t,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);const l=new Bt(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new Bt(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const h=new Bt(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const u=new Bt(t,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);const f=new Bt(t,us(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);const d=new Bt(t,us(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);const g=new Bt(t,us(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const v=new Bt(t,us(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);const m=new Bt(t,us(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const p=new Bt(t,us(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function us(i){const t=new Vn;return t.color.setScalar(i),t}class Tx{constructor(){this.keys=new Set,this.edges=new Set,this.joy={x:0,y:0,id:null},this.cam={dx:0,dy:0},this.runToggle=!1,this.touch=!1,this.enabled=!0,this.listeners=[],addEventListener("keydown",s=>{const r=s.key.toLowerCase();["arrowup","arrowdown","arrowleft","arrowright"," "].includes(r)&&s.preventDefault(),s.repeat||(this.edges.add(r),(r==="e"||r==="enter")&&this.edges.add("interact"),r===" "&&this.edges.add("jump"),(r==="escape"||r==="p")&&this.edges.add("pause"),r==="f"&&this.edges.add("web"),(r===" "||r==="enter"||r==="e"||r==="z")&&this.edges.add("advance"),this.emit(r)),this.keys.add(r)}),addEventListener("keyup",s=>this.keys.delete(s.key.toLowerCase())),addEventListener("blur",()=>this.keys.clear());const t=document.getElementById("app");let e=null;t.addEventListener("pointerdown",s=>{var r;e={id:s.pointerId,x:s.clientX,y:s.clientY,x0:s.clientX,y0:s.clientY,t0:performance.now(),mouse:s.pointerType==="mouse"&&s.button===0},(r=t.setPointerCapture)==null||r.call(t,s.pointerId)}),t.addEventListener("pointermove",s=>{!e||e.id!==s.pointerId||(this.cam.dx+=s.clientX-e.x,this.cam.dy+=s.clientY-e.y,e.x=s.clientX,e.y=s.clientY)});const n=s=>{e&&e.id===s.pointerId&&(e.mouse&&s.type==="pointerup"&&Math.hypot(s.clientX-e.x0,s.clientY-e.y0)<6&&performance.now()-e.t0<280&&this.edges.add("web"),e=null)};t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n),t.addEventListener("contextmenu",s=>s.preventDefault()),this.setupTouch()}on(t){this.listeners.push(t)}emit(t){this.listeners.forEach(e=>e(t))}setupTouch(){const t=matchMedia("(pointer: coarse)").matches||"ontouchstart"in window,e=()=>{this.touch||(this.touch=!0,document.body.classList.add("touch"))};t&&e(),addEventListener("touchstart",e,{passive:!0});const n=document.getElementById("joy"),s=document.getElementById("knob"),r=52,a=c=>{const h=n.getBoundingClientRect();let u=c.clientX-(h.left+h.width/2),f=c.clientY-(h.top+h.height/2);const d=Math.hypot(u,f);d>r&&(u*=r/d,f*=r/d),s.style.transform=`translate(${u}px,${f}px)`,this.joy.x=u/r,this.joy.y=f/r,this.joy.mag=Math.min(1,d/r)};n.addEventListener("pointerdown",c=>{c.stopPropagation(),this.joy.id=c.pointerId,n.setPointerCapture(c.pointerId),a(c)}),n.addEventListener("pointermove",c=>{this.joy.id===c.pointerId&&a(c)});const o=c=>{this.joy.id===c.pointerId&&(this.joy.id=null,this.joy.x=this.joy.y=0,this.joy.mag=0,s.style.transform="")};n.addEventListener("pointerup",o),n.addEventListener("pointercancel",o);const l=(c,h)=>{const u=document.getElementById(c);u.addEventListener("pointerdown",f=>{f.preventDefault(),f.stopPropagation(),h(u)})};l("tAct",()=>{this.edges.add("interact"),this.edges.add("advance"),this.emit("e")}),l("tJump",()=>{this.edges.add("jump"),this.emit(" ")}),l("tWeb",()=>this.edges.add("web")),l("tRun",c=>{this.runToggle=!this.runToggle,c.classList.toggle("on",this.runToggle)})}showTouch(t){document.getElementById("touch").classList.toggle("hidden",!(t&&this.touch))}move(){let t=0,e=0;const n=this.keys;if((n.has("w")||n.has("arrowup"))&&(e+=1),(n.has("s")||n.has("arrowdown"))&&(e-=1),(n.has("a")||n.has("arrowleft"))&&(t-=1),(n.has("d")||n.has("arrowright"))&&(t+=1),t||e){const s=Math.hypot(t,e);return{x:t/s,y:e/s,mag:1}}return this.joy.id!==null&&this.joy.mag>.12?{x:this.joy.x/(this.joy.mag||1),y:-this.joy.y/(this.joy.mag||1),mag:this.joy.mag}:{x:0,y:0,mag:0}}running(){return this.keys.has("shift")||this.runToggle||this.joy.id!==null&&this.joy.mag>.95&&this.touchAutoRun}consume(t){return this.edges.has(t)?(this.edges.delete(t),!0):!1}takeCam(){const t={...this.cam};return this.cam.dx=this.cam.dy=0,t}endFrame(){this.edges.clear()}}const Zn=i=>document.getElementById(i),gs=i=>new Promise(t=>setTimeout(t,i));class Ax{constructor(){this.r=null,this.cache=new Map}ensure(){if(this.r)return;this.r=new ru({alpha:!0,antialias:!0,preserveDrawingBuffer:!0}),this.r.setSize(128,128),this.r.setPixelRatio(1),this.r.outputColorSpace=be,this.scene=new Rl,this.scene.add(new yx(16777215,8943530,2.2));const t=new wx(16777215,1.6);t.position.set(1,2,3),this.scene.add(t),this.cam=new Ze(30,1,.05,50)}draw(t,e,n){const s=n.getContext("2d");if(s.clearRect(0,0,n.width,n.height),!this.cache.has(t)){const r=document.createElement("canvas");if(r.width=r.height=n.width,e.model){this.ensure();const a=e.model.clone(!0);a.position.set(0,0,0),a.rotation.set(0,e.portraitRot||0,0),a.scale.setScalar(1),a.visible=!0,a.traverse(c=>{c.userData.hideInPortrait&&(c.visible=!1)}),this.scene.add(a);const o=e.headY??1.5,l=e.dist??1.25;this.cam.position.set(0,o+.05,l),this.cam.lookAt(0,o-.02,0),this.r.render(this.scene,this.cam),r.getContext("2d").drawImage(this.r.domElement,0,0),this.scene.remove(a)}else e.draw&&e.draw(r.getContext("2d"));this.cache.set(t,r)}s.drawImage(this.cache.get(t),0,0)}}class Cx{constructor(t){this.input=t,this.speakers={},this.portraits=new Ax,this.dlg=null,this.el={dialog:Zn("dialog"),name:document.querySelector(".dname"),text:document.querySelector(".dtext"),choices:document.querySelector(".dchoices"),next:document.querySelector(".dnext"),port:document.querySelector(".dport canvas")},this.el.dialog.addEventListener("pointerdown",e=>{e.target.tagName!=="BUTTON"&&this.advance()}),this.registerSpeaker("unknown",{name:"???  DESCONOCIDO",draw:Rx,tx:!0}),this.registerSpeaker("sys",{name:""}),this.buildFrags()}registerSpeaker(t,e){this.speakers[t]=e,this.portraits.cache.delete(t)}get talking(){return!!this.dlg}async talk(t){let e=-1;for(const n of t){const s=typeof n=="string"?{who:"sys",text:n}:n;if(s.do){await s.do();continue}e=await this.line(s)}return this.close(),e}line({who:t="sys",text:e,choices:n=null,name:s}){const r=this.speakers[t]||{name:t},a=this.el;a.dialog.classList.remove("hidden"),a.dialog.classList.toggle("tx",!!r.tx),a.dialog.classList.toggle("live",!!r.anim);const o=s??r.name;a.name.textContent=o,a.name.style.display=o?"":"none",a.name.style.background=r.color||"";const l=!!(r.model||r.draw);if(a.port.parentElement.style.display=l?"":"none",l)try{this.portraits.draw(t,r,a.port)}catch(c){console.warn("retrato",c)}return a.choices.innerHTML="",a.next.style.visibility="hidden",a.text.textContent="",new Promise(c=>{const h=this.dlg={text:e,i:0,done:!1,choices:n,resolve:c,sel:0,acc:0};h.finish=()=>{h.i=e.length,a.text.textContent=e,h.done=!0,n?(n.forEach((u,f)=>{const d=document.createElement("button");d.textContent=u,d.onclick=g=>{g.stopPropagation(),ie.sfxPlay("click"),this.dlg=null,c(f)},a.choices.appendChild(d)}),this.markSel()):a.next.style.visibility="visible"}})}markSel(){[...this.el.choices.children].forEach((t,e)=>t.classList.toggle("sel",e===this.dlg.sel))}advance(){const t=this.dlg;if(t){if(!t.done){t.finish();return}if(t.choices){const e=t.sel;this.dlg=null,ie.sfxPlay("click"),t.resolve(e);return}this.dlg=null,ie.sfxPlay("click"),t.resolve(-1)}}close(){this.el.dialog.classList.add("hidden"),this.dlg=null}update(t){const e=this.dlg;if(!e)return;if(!e.done){e.acc+=t*48;let s=!1;for(;e.acc>=1&&e.i<e.text.length;)e.i++,e.acc-=1,s=!0;s&&(this.el.text.textContent=e.text.slice(0,e.i),e.i%3===0&&ie.sfxPlay("blip")),e.i>=e.text.length&&e.finish()}const n=this.input;e.done&&e.choices&&((n.consume("arrowleft")||n.consume("a")||n.consume("arrowup")||n.consume("w"))&&(e.sel=(e.sel+e.choices.length-1)%e.choices.length,this.markSel(),ie.sfxPlay("blip")),(n.consume("arrowright")||n.consume("d")||n.consume("arrowdown")||n.consume("s"))&&(e.sel=(e.sel+1)%e.choices.length,this.markSel(),ie.sfxPlay("blip"))),n.consume("advance")&&this.advance()}showHUD(t){Zn("hud").classList.toggle("hidden",!t)}refs(t){const e=Zn("refs");e.innerHTML=t||"",e.style.display=t?"block":"none"}objective(t){const e=Zn("objective");e.querySelector("span").textContent=t,e.style.display=t?"":"none",e.classList.remove("pulse"),e.offsetWidth,e.classList.add("pulse")}buildFrags(){const t=Zn("frags");t.innerHTML="",wh.forEach(e=>{const n=document.createElement("i");n.dataset.id=e,n.title=di[e].name,t.appendChild(n)}),this.refreshFrags()}refreshFrags(){document.querySelectorAll("#frags i").forEach(t=>{const e=Te.hasFragment(t.dataset.id);t.classList.toggle("on",e),t.style.background=e?di[t.dataset.id].color:"",t.style.color=di[t.dataset.id].color})}prompt(t){const e=Zn("prompt");if(!t){e.classList.contains("hidden")||e.classList.add("hidden"),this._pt=null;return}this._pt!==t&&(this._pt=t,e.querySelector("span").textContent=t,e.classList.remove("hidden"),e.querySelector("kbd").textContent=this.input.touch?"●":"E")}toast(t,e=2400){const n=Zn("toast");n.textContent=t,n.classList.add("show"),clearTimeout(this._tt),this._tt=setTimeout(()=>n.classList.remove("show"),e)}async banner(t,e,n=""){const s=Zn("banner");s.querySelector("small").textContent=t,s.querySelector("h1").textContent=e,s.querySelector("p").textContent=n,s.classList.remove("hidden"),s.style.animation="none",s.offsetWidth,s.style.animation="",await gs(3600),s.classList.add("hidden")}async fade(t,e=!1,n=600){const s=Zn("fade");s.classList.toggle("white",e),s.style.transition=`opacity ${n}ms`,s.style.opacity=t?1:0,await gs(n+30)}}function Rx(i){const t=i.createRadialGradient(64,54,4,64,64,80);t.addColorStop(0,"#4c1d95"),t.addColorStop(1,"#05010f"),i.fillStyle=t,i.fillRect(0,0,128,128),i.fillStyle="#0a0612",i.beginPath(),i.arc(64,52,24,0,Math.PI*2),i.fill(),i.beginPath(),i.ellipse(64,128,46,44,0,Math.PI,0),i.fill(),i.fillStyle="#c084fc",i.font="bold 34px Fredoka, sans-serif",i.textAlign="center",i.fillText("?",64,64);for(let e=0;e<128;e+=4)i.fillStyle="rgba(192,132,252,.08)",i.fillRect(0,e,128,1);i.fillStyle="rgba(34,211,238,.5)",i.fillRect(0,84,128,3),i.fillRect(20,30,50,2)}const Xs=new L;function hn(i,t,e,n,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Xs.copy(t),Xs[n]=0,Xs.normalize();const c=.5*a/(a+o),h=1-Xs.angleTo(i)/l;return Math.sign(Xs[e])===1?h*c:o/(a+o)+c+c*(1-h)}class Px extends Be{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const o=new L,l=new L,c=new L(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,d=h.length/6,g=new L,v=.5/s;for(let m=0,p=0;m<h.length;m+=3,p+=2)switch(o.fromArray(h,m),l.copy(o),l.x-=Math.sign(l.x)*v,l.y-=Math.sign(l.y)*v,l.z-=Math.sign(l.z)*v,l.normalize(),h[m+0]=c.x*Math.sign(o.x)+l.x*r,h[m+1]=c.y*Math.sign(o.y)+l.y*r,h[m+2]=c.z*Math.sign(o.z)+l.z*r,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/d)){case 0:g.set(1,0,0),f[p+0]=hn(g,l,"z","y",r,n),f[p+1]=1-hn(g,l,"y","z",r,e);break;case 1:g.set(-1,0,0),f[p+0]=1-hn(g,l,"z","y",r,n),f[p+1]=1-hn(g,l,"y","z",r,e);break;case 2:g.set(0,1,0),f[p+0]=1-hn(g,l,"x","z",r,t),f[p+1]=hn(g,l,"z","x",r,n);break;case 3:g.set(0,-1,0),f[p+0]=1-hn(g,l,"x","z",r,t),f[p+1]=1-hn(g,l,"z","x",r,n);break;case 4:g.set(0,0,1),f[p+0]=1-hn(g,l,"x","y",r,t),f[p+1]=1-hn(g,l,"y","x",r,e);break;case 5:g.set(0,0,-1),f[p+0]=hn(g,l,"x","y",r,t),f[p+1]=1-hn(g,l,"y","x",r,e);break}}}const fo=new Map;function hh(i={}){return new te({flatShading:!1,roughness:.6,metalness:0,...i})}function $(i,t){if(!t){const e="t"+i;return fo.has(e)||fo.set(e,hh({color:i})),fo.get(e)}return hh({color:i,...t})}function Fe(i,t={}){return new Vn({color:i,...t})}function Lx(i,t,{cast:e=!0,receive:n=!0}={}){const s=new Bt(i,t);return s.castShadow=e,s.receiveShadow=n,s}const uh=new Map;function Dx(i){if(!i.isMeshStandardMaterial||i.flatShading)return i;let t=uh.get(i);return t||(t=i.clone(),t.flatShading=!0,uh.set(i,t)),t}function F(i,t,e,n=0,s=0,r=0,a={}){const o=typeof e=="object"?e:$(e),l=t.parameters||{},c=l.radialSegments!==void 0&&l.radialSegments<8&&t.type!=="CapsuleGeometry"||l.detail===0&&/hedron/.test(t.type),h=Lx(t,c?Dx(o):o,a);return h.position.set(n,s,r),a.rx&&(h.rotation.x=a.rx),a.ry&&(h.rotation.y=a.ry),a.rz&&(h.rotation.z=a.rz),a.s&&h.scale.set(...Array.isArray(a.s)?a.s:[a.s,a.s,a.s]),a.outline&&(h.userData.outline=!0),i.add(h),h}const fe=(i,t,e)=>new Be(i,t,e),Mn=(i,t,e,n=.04,s=2)=>new Px(i,t,e,s,Math.min(n,Math.min(i,t,e)/2-1e-4)),Re=(i,t,e,n=10)=>new Je(i,t,e,n),qe=(i,t=12,e=10)=>new Ht(i,t,e),Ue=(i,t,e=8)=>new ki(i,t,e),ds=(i,t,e=8)=>new kn(i,t,4,e),$e=(i,t,e=8,n=20,s=Math.PI*2)=>new wn(i,t,e,n,s);new Vn({color:1708080,side:ze});function Uv(i,{w:t=256,h:e=64,bg:n="#fff",fg:s="#222",font:r="bold 34px Fredoka, sans-serif",border:a=null,lines:o=null}={}){const l=document.createElement("canvas");l.width=t,l.height=e;const c=l.getContext("2d");c.fillStyle=n,c.fillRect(0,0,t,e),a&&(c.strokeStyle=a,c.lineWidth=8,c.strokeRect(4,4,t-8,e-8)),c.fillStyle=s,c.font=r,c.textAlign="center",c.textBaseline="middle";const h=o||[i],u=e/(h.length+.4);h.forEach((d,g)=>c.fillText(d,t/2,u*(g+.7)));const f=new An(l);return f.colorSpace=be,f.anisotropy=4,f}function ma(i,t,e,n){const s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);const r=new An(s);return r.colorSpace=be,n&&(r.wrapS=r.wrapT=Tn,r.repeat.set(n[0],n[1])),r}const po=new Map;function Ix(i,{spots:t=220,strength:e=.13,strokes:n=0}={}){const s=i+":"+t+":"+e+":"+n;if(po.has(s))return po.get(s);const r=new gt(i),a=Nx(i%9973+7),o=ma(256,256,(l,c,h)=>{l.fillStyle="#"+r.getHexString(),l.fillRect(0,0,c,h);const u=(f,d,g,v)=>{for(const m of[-c,0,c])for(const p of[-h,0,h])l.beginPath(),l.arc(f+m,d+p,g,0,Math.PI*2),l.fillStyle=v,l.fill()};l.filter="blur(9px)";for(let f=0;f<t;f++){const d=r.clone().offsetHSL((a()-.5)*.03,(a()-.5)*.08,(a()-.5)*e*2);u(a()*c,a()*h,10+a()*30,`rgba(${d.r*255|0},${d.g*255|0},${d.b*255|0},.16)`)}if(l.filter="none",n){l.lineWidth=1.5;for(let f=0;f<n;f++){const d=r.clone().offsetHSL(0,.05,-.12+a()*.08);l.strokeStyle=`rgba(${d.r*255|0},${d.g*255|0},${d.b*255|0},.55)`;const g=a()*c,v=a()*h;l.beginPath(),l.moveTo(g,v),l.lineTo(g+(a()-.5)*4,v-5-a()*4),l.stroke()}}});return o.wrapS=o.wrapT=Tn,o.anisotropy=8,po.set(s,o),o}function Nv(i,t,e,n=7,s={}){const r=Ix(i,s).clone();return r.needsUpdate=!0,r.repeat.set(t/n,e/n),$(16777215,{map:r})}const je=(i,t)=>i+Math.random()*(t-i),Ux=(i,t,e)=>i+(t-i)*e,fi=(i,t,e)=>Math.max(t,Math.min(e,i));function oe(i,t,e,n){return Ux(i,t,1-Math.exp(-e*n))}function ga(i,t,e,n){let s=t-i;for(;s>Math.PI;)s-=Math.PI*2;for(;s<-Math.PI;)s+=Math.PI*2;return i+s*(1-Math.exp(-e*n))}function Nx(i=1){let t=i;return()=>(t=t*16807%2147483647)/2147483647}function fh(i){for(let t=i;t;t=t.parent)if(t.userData.isChar)return!0;return!1}const dh=new WeakMap;function Ru(i){let t=dh.get(i);return t||(t=i.clone(),t.transparent=!0,t.opacity=.14,t.depthWrite=!1,dh.set(i,t)),t}const Fx=(i,t)=>i.visible&&!i.userData.isChar&&!i.userData.noRay&&!i.userData.noFade&&i!==t.skyMesh&&i!==t.water&&!i.isSprite&&!i.isPoints&&!i.isLight&&!i.isInstancedMesh&&!i.isSkinnedMesh;class Ox{constructor(t){this.cam=t,this.yaw=0,this.pitch=.74,this.dist=18,this.minZoom=10,this.maxZoom=26,this.pos=new L(0,12,14),this.look=new L,this.override=null,this.shakeAmt=0,this.sens=1,this.ray=new Cu,this.ray.camera=t,this.faded=new Map,this.autoFollow=!0,this.follow=!0,this.manualT=0,this.ahead=new L}setView({dist:t=18,pitch:e=.74,min:n=10,max:s=26,follow:r=!0}={}){this.dist=t,this.pitch=e,this.minZoom=n,this.maxZoom=s,this.follow=r,this.ahead.set(0,0,0),this.manualT=0,this.clearFade()}zoom(t){this.dist=fi(this.dist+Math.sign(t)*1.2,this.minZoom,this.maxZoom)}snap(t,e){e!==void 0&&(this.yaw=e),this.look.copy(t).add(new L(0,.9,0)),this.pos.copy(this.desired(this.look,this.dist)),this.cam.position.copy(this.pos),this.cam.lookAt(this.look)}desired(t,e){const n=Math.cos(this.pitch);return new L(t.x+Math.sin(this.yaw)*n*e,t.y+Math.sin(this.pitch)*e,t.z+Math.cos(this.yaw)*n*e)}cinematic(t,e,n=2.5){this.override={pos:t.clone(),look:e.clone(),k:n}}release(){this.override=null}shake(t=.3){this.shakeAmt=Math.max(this.shakeAmt,t)}update(t,e,n,s,r){if(this.override){const a=this.override;this.pos.lerp(a.pos,1-Math.exp(-a.k*t)),this.look.lerp(a.look,1-Math.exp(-a.k*t))}else{if(s){const d=s.takeCam();this.yaw-=d.dx*.005*this.sens,this.pitch=fi(this.pitch+d.dy*.003*this.sens,.45,1.15);const g=s.keys;g.has("q")&&(this.yaw+=t*1.8*this.sens),g.has("r")&&(this.yaw-=t*1.8*this.sens),(d.dx||d.dy||g.has("q")||g.has("r"))&&(this.manualT=2.5)}this.manualT=Math.max(0,this.manualT-t);const a=e.vel,o=a?Math.hypot(a.x,a.z):0,l=this.autoFollow&&this.follow;if(l&&o>1.2&&this.manualT<=0){let d=Math.atan2(a.x,a.z)+Math.PI-this.yaw;d=Math.atan2(Math.sin(d),Math.cos(d)),Math.abs(d)<2&&(this.yaw+=fi(d*1.1,-.6,.6)*fi(o/3.3,.4,1.4)*t)}const c=l&&a?Math.min(1.6,o*.32):0,h=o>.1?c/o:0;this.ahead.x=oe(this.ahead.x,a?a.x*h:0,2.2,t),this.ahead.z=oe(this.ahead.z,a?a.z*h:0,2.2,t);const u=e.root.position.clone().add(this.ahead);u.y+=.9,this.look.x=oe(this.look.x,u.x,6,t),this.look.z=oe(this.look.z,u.z,6,t),this.look.y=oe(this.look.y,u.y,4,t);const f=this.desired(this.look,this.dist);this.pos.x=oe(this.pos.x,f.x,8,t),this.pos.y=oe(this.pos.y,f.y,8,t),this.pos.z=oe(this.pos.z,f.z,8,t)}this.cam.position.copy(this.pos),this.shakeAmt>0&&(this.cam.position.x+=(Math.random()-.5)*this.shakeAmt,this.cam.position.y+=(Math.random()-.5)*this.shakeAmt,this.shakeAmt=Math.max(0,this.shakeAmt-t*.8)),this.cam.lookAt(this.look);try{this.occlusion(e,n)}catch(a){console.warn("occlusion",a)}}occlusion(t,e){var a;if(!e||(this.frame=(this.frame||0)+1,this.frame%3&&this.lastWorld===e))return;this.lastWorld=e;const n=new Set,s=t.root.position.clone(),r=e.scene.children.filter(o=>Fx(o,e));for(const o of[.5,1.4]){const l=s.clone();l.y+=o;const c=l.clone().sub(this.cam.position),h=c.length();c.normalize(),this.ray.set(this.cam.position,c),this.ray.far=h-.9;for(const u of this.ray.intersectObjects(r,!0)){const f=u.object;if(!f.isMesh||f.userData.noFade||f===e.skyMesh||(a=f.material)!=null&&a.transparent&&!this.faded.has(f)||fh(f))continue;const d=f.parent&&f.parent!==e.scene&&f.parent.children.length<40?f.parent:null;d?d.traverse(g=>{var v;g.isMesh&&(!((v=g.material)!=null&&v.transparent)||this.faded.has(g))&&!fh(g)&&n.add(g)}):n.add(f)}}if(e.talls){const o=this.cam.position.distanceTo(s),l=new L;for(const{g:c,h}of e.talls)c.parent&&(l.copy(c.position),l.y+=h*.8,!(this.cam.position.distanceTo(l)>o)&&(l.project(this.cam),l.z<1&&l.y<-.05&&Math.abs(l.x)<1.3&&c.traverse(u=>{u.isMesh&&n.add(u)})))}for(const o of n){if(this.faded.has(o)||!o.material||Array.isArray(o.material))continue;const l=o.material;this.faded.set(o,l),o.material=Ru(l)}for(const[o,l]of this.faded)n.has(o)||(o.material=l,this.faded.delete(o))}clearFade(){for(const[t,e]of this.faded)t.material=e;this.faded.clear()}}const tr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Gi{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const kx=new Tl(-1,1,1,-1,0,1);class Bx extends ye{constructor(){super(),this.setAttribute("position",new Gt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Gt([0,2,0,0,2,0],2))}}const zx=new Bx;class Ta{constructor(t){this._mesh=new Bt(zx,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,kx)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Js extends Gi{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Ae?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Nn.clone(t.uniforms),this.material=new Ae({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Ta(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class ph extends Gi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class Vx extends Gi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Hx{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new tt);this._width=n.width,this._height=n.height,e=new nn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:pn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Js(tr),this.copyPass.material.blending=Oe,this.clock=new Au}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ph!==void 0&&(a instanceof ph?n=!0:a instanceof Vx&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new tt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Gx extends Gi{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new gt}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}}const Xr={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new tt},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new ee},cameraProjectionMatrixInverse:{value:new ee},cameraWorldMatrix:{value:new ee},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new L(-1,-1,-1)},sceneBoxMax:{value:new L(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;		
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif
		
		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {  
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {   
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}
		
		void main() {
			float depth = getDepth(vUv.xy);
			if (depth >= 1.0) {
				discard;
				return;
			}
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif
			
			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {
				
				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w); 
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));
				
				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));
				
				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);	

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}		

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);		
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},qr={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},mo={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function Wx(i=5){const t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=Xx(t),n=e.length,s=new Uint8Array(n*4);for(let a=0;a<n;++a){const o=e[a],l=2*Math.PI*o/n,c=new L(Math.cos(l),Math.sin(l),0).normalize();s[a*4]=(c.x*.5+.5)*255,s[a*4+1]=(c.y*.5+.5)*255,s[a*4+2]=127,s[a*4+3]=255}const r=new Ll(s,t,t);return r.wrapS=Tn,r.wrapT=Tn,r.needsUpdate=!0,r}function Xx(i){const t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=t*t,n=Array(e).fill(0);let s=Math.floor(t/2),r=t-1;for(let a=1;a<=e;){if(s===-1&&r===t?(r=t-2,s=0):(r===t&&(r=0),s<0&&(s=t-1)),n[s*t+r]!==0){r-=2,s++;continue}else n[s*t+r]=a++;r++,s--}return n}const Yr={defines:{SAMPLES:16,SAMPLE_VECTORS:Pu(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new tt},cameraProjectionMatrixInverse:{value:new ee},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;
		
		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}
		
		float getDepth(const vec2 uv) {
		#if DEPTH_VALUE_SOURCE == 1    
			return textureLod(tDepth, uv.xy, 0.0).a;
		#else
			return textureLod(tDepth, uv.xy, 0.0).r;
		#endif
		}

		float fetchDepth(const ivec2 uv) {
			#if DEPTH_VALUE_SOURCE == 1    
				return texelFetch(tDepth, uv.xy, 0).a;
			#else
				return texelFetch(tDepth, uv.xy, 0).r;
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);
			
			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;
		
			denoised += w * neighborColor;
			totalWeight += w;
		}
		
		void main() {
			float depth = getDepth(vUv.xy);	
			vec3 viewNormal = getViewNormal(vUv);	
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);
		
			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}
		
			if (totalWeight > 0.) { 
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function Pu(i,t,e){const n=qx(i,t,e);let s="vec3[SAMPLES](";for(let r=0;r<i;r++){const a=n[r];s+=`vec3(${a.x}, ${a.y}, ${a.z})${r<i-1?",":")"}`}return s}function qx(i,t,e){const n=[];for(let s=0;s<i;s++){const r=2*Math.PI*t*s/i,a=Math.pow(s/(i-1),e);n.push(new L(Math.cos(r),Math.sin(r),a))}return n}class Yx{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(t,e,n){return t[0]*e+t[1]*n}dot3(t,e,n,s){return t[0]*e+t[1]*n+t[2]*s}dot4(t,e,n,s,r){return t[0]*e+t[1]*n+t[2]*s+t[3]*r}noise(t,e){let n,s,r;const a=.5*(Math.sqrt(3)-1),o=(t+e)*a,l=Math.floor(t+o),c=Math.floor(e+o),h=(3-Math.sqrt(3))/6,u=(l+c)*h,f=l-u,d=c-u,g=t-f,v=e-d;let m,p;g>v?(m=1,p=0):(m=0,p=1);const M=g-m+h,S=v-p+h,x=g-1+2*h,A=v-1+2*h,b=l&255,w=c&255,T=this.perm[b+this.perm[w]]%12,y=this.perm[b+m+this.perm[w+p]]%12,_=this.perm[b+1+this.perm[w+1]]%12;let R=.5-g*g-v*v;R<0?n=0:(R*=R,n=R*R*this.dot(this.grad3[T],g,v));let I=.5-M*M-S*S;I<0?s=0:(I*=I,s=I*I*this.dot(this.grad3[y],M,S));let N=.5-x*x-A*A;return N<0?r=0:(N*=N,r=N*N*this.dot(this.grad3[_],x,A)),70*(n+s+r)}noise3d(t,e,n){let s,r,a,o;const c=(t+e+n)*.3333333333333333,h=Math.floor(t+c),u=Math.floor(e+c),f=Math.floor(n+c),d=1/6,g=(h+u+f)*d,v=h-g,m=u-g,p=f-g,M=t-v,S=e-m,x=n-p;let A,b,w,T,y,_;M>=S?S>=x?(A=1,b=0,w=0,T=1,y=1,_=0):M>=x?(A=1,b=0,w=0,T=1,y=0,_=1):(A=0,b=0,w=1,T=1,y=0,_=1):S<x?(A=0,b=0,w=1,T=0,y=1,_=1):M<x?(A=0,b=1,w=0,T=0,y=1,_=1):(A=0,b=1,w=0,T=1,y=1,_=0);const R=M-A+d,I=S-b+d,N=x-w+d,H=M-T+2*d,O=S-y+2*d,U=x-_+2*d,q=M-1+3*d,V=S-1+3*d,j=x-1+3*d,st=h&255,ut=u&255,wt=f&255,Kt=this.perm[st+this.perm[ut+this.perm[wt]]]%12,Z=this.perm[st+A+this.perm[ut+b+this.perm[wt+w]]]%12,it=this.perm[st+T+this.perm[ut+y+this.perm[wt+_]]]%12,xt=this.perm[st+1+this.perm[ut+1+this.perm[wt+1]]]%12;let lt=.6-M*M-S*S-x*x;lt<0?s=0:(lt*=lt,s=lt*lt*this.dot3(this.grad3[Kt],M,S,x));let bt=.6-R*R-I*I-N*N;bt<0?r=0:(bt*=bt,r=bt*bt*this.dot3(this.grad3[Z],R,I,N));let It=.6-H*H-O*O-U*U;It<0?a=0:(It*=It,a=It*It*this.dot3(this.grad3[it],H,O,U));let Rt=.6-q*q-V*V-j*j;return Rt<0?o=0:(Rt*=Rt,o=Rt*Rt*this.dot3(this.grad3[xt],q,V,j)),32*(s+r+a+o)}noise4d(t,e,n,s){const r=this.grad4,a=this.simplex,o=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20;let h,u,f,d,g;const v=(t+e+n+s)*l,m=Math.floor(t+v),p=Math.floor(e+v),M=Math.floor(n+v),S=Math.floor(s+v),x=(m+p+M+S)*c,A=m-x,b=p-x,w=M-x,T=S-x,y=t-A,_=e-b,R=n-w,I=s-T,N=y>_?32:0,H=y>R?16:0,O=_>R?8:0,U=y>I?4:0,q=_>I?2:0,V=R>I?1:0,j=N+H+O+U+q+V,st=a[j][0]>=3?1:0,ut=a[j][1]>=3?1:0,wt=a[j][2]>=3?1:0,Kt=a[j][3]>=3?1:0,Z=a[j][0]>=2?1:0,it=a[j][1]>=2?1:0,xt=a[j][2]>=2?1:0,lt=a[j][3]>=2?1:0,bt=a[j][0]>=1?1:0,It=a[j][1]>=1?1:0,Rt=a[j][2]>=1?1:0,Jt=a[j][3]>=1?1:0,K=y-st+c,ot=_-ut+c,D=R-wt+c,Ct=I-Kt+c,rt=y-Z+2*c,Mt=_-it+2*c,ht=R-xt+2*c,Nt=I-lt+2*c,vt=y-bt+3*c,P=_-It+3*c,E=R-Rt+3*c,G=I-Jt+3*c,J=y-1+4*c,nt=_-1+4*c,Q=R-1+4*c,At=I-1+4*c,ft=m&255,mt=p&255,Xt=M&255,at=S&255,Et=o[ft+o[mt+o[Xt+o[at]]]]%32,Ft=o[ft+st+o[mt+ut+o[Xt+wt+o[at+Kt]]]]%32,Ot=o[ft+Z+o[mt+it+o[Xt+xt+o[at+lt]]]]%32,Tt=o[ft+bt+o[mt+It+o[Xt+Rt+o[at+Jt]]]]%32,Qt=o[ft+1+o[mt+1+o[Xt+1+o[at+1]]]]%32;let kt=.6-y*y-_*_-R*R-I*I;kt<0?h=0:(kt*=kt,h=kt*kt*this.dot4(r[Et],y,_,R,I));let se=.6-K*K-ot*ot-D*D-Ct*Ct;se<0?u=0:(se*=se,u=se*se*this.dot4(r[Ft],K,ot,D,Ct));let k=.6-rt*rt-Mt*Mt-ht*ht-Nt*Nt;k<0?f=0:(k*=k,f=k*k*this.dot4(r[Ot],rt,Mt,ht,Nt));let dt=.6-vt*vt-P*P-E*E-G*G;dt<0?d=0:(dt*=dt,d=dt*dt*this.dot4(r[Tt],vt,P,E,G));let Y=.6-J*J-nt*nt-Q*Q-At*At;return Y<0?g=0:(Y*=Y,g=Y*Y*this.dot4(r[Qt],J,nt,Q,At)),27*(h+u+f+d+g)}}class Sn extends Gi{constructor(t,e,n,s,r,a,o){super(),this.width=n!==void 0?n:512,this.height=s!==void 0?s:512,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=new Map,this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Wx(),this.pdNoiseTexture=this.generateNoise(),this.gtaoRenderTarget=new nn(this.width,this.height,{type:pn}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new Ae({defines:Object.assign({},Xr.defines),uniforms:Nn.clone(Xr.uniforms),vertexShader:Xr.vertexShader,fragmentShader:Xr.fragmentShader,blending:Oe,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new _x,this.normalMaterial.blending=Oe,this.pdMaterial=new Ae({defines:Object.assign({},Yr.defines),uniforms:Nn.clone(Yr.uniforms),vertexShader:Yr.vertexShader,fragmentShader:Yr.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new Ae({defines:Object.assign({},qr.defines),uniforms:Nn.clone(qr.uniforms),vertexShader:qr.vertexShader,fragmentShader:qr.fragmentShader,blending:Oe}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Ae({uniforms:Nn.clone(tr.uniforms),vertexShader:tr.vertexShader,fragmentShader:tr.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:So,blendDst:$s,blendEquation:bn,blendSrcAlpha:Mo,blendDstAlpha:$s,blendEquationAlpha:bn}),this.blendMaterial=new Ae({uniforms:Nn.clone(mo.uniforms),vertexShader:mo.vertexShader,fragmentShader:mo.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Ah,blendSrc:So,blendDst:$s,blendEquation:bn,blendSrcAlpha:Mo,blendDstAlpha:$s,blendEquationAlpha:bn}),this.fsQuad=new Ta(null),this.originalClearColor=new gt,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){t!==void 0?(this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1):(this.depthTexture=new Cl,this.depthTexture.format=Oi,this.depthTexture.type=Fi,this.normalRenderTarget=new nn(this.width,this.height,{minFilter:Ke,magFilter:Ke,type:pn,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const n=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Pu(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,n){switch(this._renderGBuffer&&(this.overrideVisibility(),this.renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this.renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case Sn.OUTPUT.Off:break;case Sn.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Oe,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case Sn.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Oe,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case Sn.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Oe,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case Sn.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case Sn.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=Oe,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case Sn.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Oe,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}renderPass(t,e,n,s,r){t.getClearColor(this.originalClearColor);const a=t.getClearAlpha(),o=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this.fsQuad.material=e,this.fsQuad.render(t),t.autoClear=o,t.setClearColor(this.originalClearColor),t.setClearAlpha(a)}renderOverride(t,e,n,s,r){t.getClearColor(this.originalClearColor);const a=t.getClearAlpha(),o=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s=e.clearColor||s,r=e.clearAlpha||r,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=o,t.setClearColor(this.originalClearColor),t.setClearAlpha(a)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}overrideVisibility(){const t=this.scene,e=this._visibilityCache;t.traverse(function(n){e.set(n,n.visible),(n.isPoints||n.isLine)&&(n.visible=!1)})}restoreVisibility(){const t=this.scene,e=this._visibilityCache;t.traverse(function(n){const s=e.get(n);n.visible=s}),e.clear()}generateNoise(t=64){const e=new Yx,n=t*t*4,s=new Uint8Array(n);for(let a=0;a<t;a++)for(let o=0;o<t;o++){const l=a,c=o;s[(a*t+o)*4]=(e.noise(l,c)*.5+.5)*255,s[(a*t+o)*4+1]=(e.noise(l+t,c)*.5+.5)*255,s[(a*t+o)*4+2]=(e.noise(l,c+t)*.5+.5)*255,s[(a*t+o)*4+3]=(e.noise(l+t,c+t)*.5+.5)*255}const r=new Ll(s,t,t,dn,Bn);return r.wrapS=Tn,r.wrapT=Tn,r.needsUpdate=!0,r}}Sn.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const $x={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new gt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class ws extends Gi{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new tt(t.x,t.y):new tt(256,256),this.clearColor=new gt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new nn(r,a,{type:pn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const f=new nn(r,a,{type:pn});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const d=new nn(r,a,{type:pn});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}const o=$x;this.highPassUniforms=Nn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ae({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new tt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=tr;this.copyUniforms=Nn.clone(h.uniforms),this.blendMaterial=new Ae({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:er,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new gt,this.oldClearAlpha=1,this.basic=new Vn,this.fsQuad=new Ta(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new tt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=ws.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=ws.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Ae({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new tt(.5,.5)},direction:{value:new tt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new Ae({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}ws.BlurDirectionX=new tt(1,0);ws.BlurDirectionY=new tt(0,1);const jx={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Zx extends Gi{constructor(){super();const t=jx;this.uniforms=Nn.clone(t.uniforms),this.material=new vx({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Ta(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ne.getTransfer(this._outputColorSpace)===ue&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Rh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ph?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Lh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ml?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Dh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ih&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const xa={uniforms:{tDiffuse:{value:null},dir:{value:new tt(1,0)},res:{value:new tt(1,1)},amount:{value:3},focus:{value:.52},band:{value:.16}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform sampler2D tDiffuse; uniform vec2 dir; uniform vec2 res; uniform float amount; uniform float focus; uniform float band; varying vec2 vUv;
  void main(){
    float d = abs(vUv.y - focus);
    float b = smoothstep(band, band + .32, d) * amount;
    if (b < .01) { gl_FragColor = texture2D(tDiffuse, vUv); return; }
    // muestras densas (cada ~1.5 px como máximo) para que los puntos brillantes (estrellas) no se vuelvan cuadrículas de puntitos
    vec2 st = dir / res * b * .5;
    vec4 c = texture2D(tDiffuse, vUv); float wsum = 1.;
    for (int i = 1; i <= 7; i++) {
      float fi = float(i), w = exp(-fi * fi / 18.);
      c += (texture2D(tDiffuse, vUv + st * fi) + texture2D(tDiffuse, vUv - st * fi)) * w; wsum += 2. * w;
    }
    gl_FragColor = c / wsum;
  }`},Jx={uniforms:{tDiffuse:{value:null},sat:{value:1.06},vig:{value:.42},tint:{value:new gt(1,.98,1.03)},shadowT:{value:new L(.9,.85,1.08)},lightT:{value:new L(1.05,1,.92)},contrast:{value:1.08}},vertexShader:xa.vertexShader,fragmentShader:`uniform sampler2D tDiffuse; uniform float sat; uniform float vig; uniform vec3 tint; uniform vec3 shadowT; uniform vec3 lightT; uniform float contrast; varying vec2 vUv;
  void main(){
    vec4 c = texture2D(tDiffuse, vUv);
    float l = dot(c.rgb, vec3(.2126,.7152,.0722));
    c.rgb = mix(vec3(l), c.rgb, sat) * tint;
    // tonos partidos (por mundo): sombras / luces
    float k = smoothstep(.05, .9, l);
    c.rgb *= mix(shadowT, lightT, k);
    c.rgb = (c.rgb - .5) * contrast + .5;
    vec2 p = vUv - .5; c.rgb *= 1. - dot(p, p) * vig * 2.2;
    gl_FragColor = c;
  }`},Kx={uniforms:{tDiffuse:{value:null},res:{value:new tt(1,1)}},vertexShader:xa.vertexShader,fragmentShader:`uniform sampler2D tDiffuse; uniform vec2 res; varying vec2 vUv;
  bool bad(vec4 c){ return any(isnan(c)) || any(isinf(c)) || any(lessThan(c, vec4(-.001))); }
  void main(){
    vec4 c = texture2D(tDiffuse, vUv);
    if (bad(c)) {
      vec4 s = vec4(0.); float n = 0.;
      for (int i = 0; i < 4; i++) {
        vec2 o = vec2(i == 0 ? 1. : i == 1 ? -1. : 0., i == 2 ? 1. : i == 3 ? -1. : 0.) * 2. / res;
        vec4 q = texture2D(tDiffuse, vUv + o); if (!bad(q)) { s += q; n += 1.; }
      }
      c = n > 0. ? s / n : vec4(0., 0., 0., 1.);
    }
    gl_FragColor = min(c, vec4(48.));
  }`};class Qx{constructor(t,e,n){this.r=t,this.camera=e,this.quality=n;const s=t.getDrawingBufferSize(new tt),r=new nn(s.x,s.y,{type:pn,samples:n==="high"?4:0}),a=this.composer=new Hx(t,r);if(this.scene=new Rl,this.renderPass=new Gx(this.scene,e),a.addPass(this.renderPass),n==="high"){const o=this.ao=new Sn(this.scene,e,s.x,s.y);o.output=Sn.OUTPUT.Default,o.blendIntensity=.9,o.updateGtaoMaterial({radius:.6,distanceExponent:1.6,thickness:1.2,scale:1.1,samples:12}),o.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:12});const l=o.render.bind(o),c=[];o.render=(...h)=>{o.scene.traverseVisible(u=>{(u.isSprite||u.isPoints||u.userData.noAO)&&c.push(u)});for(const u of c)u.visible=!1;try{l(...h)}finally{for(const u of c)u.visible=!0;c.length=0}},a.addPass(o)}this.clean=new Js(Kx),this.clean.uniforms.res.value.copy(s),a.addPass(this.clean),this.bloom=new ws(new tt(s.x/2,s.y/2),.4,.5,1.05),a.addPass(this.bloom),this.tsH=new Js(xa),this.tsV=new Js(xa),this.tsV.uniforms.dir.value.set(0,1),a.addPass(this.tsH),a.addPass(this.tsV),a.addPass(new Zx),this.grade=new Js(Jx),a.addPass(this.grade),this.tilt=1,this.setLook()}setLook(t={}){const e=this.grade.uniforms;this.tiltMax=t.tilt??3.2,e.sat.value=t.sat??1.06,e.vig.value=t.vig??.42,e.contrast.value=t.contrast??1.08,e.shadowT.value.set(...t.shadow||[.9,.85,1.08]),e.lightT.value.set(...t.light||[1.05,1,.92]),e.tint.value.setRGB(...t.tint||[1,.98,1.03])}setSize(t,e){this.composer.setSize(t,e);const n=this.r.getDrawingBufferSize(new tt);for(const s of[this.tsH,this.tsV,this.clean])s.uniforms.res.value.set(n.x,n.y)}render(t,e=.016,n=!1){this.renderPass.scene!==t&&(this.renderPass.scene=t,this.ao&&(this.ao.scene=t)),this.tilt+=((n?.35:1)-this.tilt)*Math.min(1,e*3);const s=this.tiltMax*this.tilt;this.tsH.uniforms.amount.value=s,this.tsV.uniforms.amount.value=s,this.composer.render(e)}}const fs=i=>document.getElementById(i);class tv{constructor(t){this.game=t,this.mini=fs("minimap"),this.big=fs("mapCanvas"),this.panel=fs("map"),this.open=!1,this.t=0,fs("hMap").addEventListener("click",()=>this.toggle()),this.mini.addEventListener("click",()=>this.toggle()),this.panel.addEventListener("click",e=>{e.target===this.panel&&this.toggle(!1)}),t.input.on(e=>{e==="m"&&t.mode==="play"&&!t.paused&&this.toggle()})}toggle(t=!this.open){var e;t&&(this.game.busy||this.game.ui.talking)||(this.open=t,this.panel.classList.toggle("hidden",!t),t&&(fs("mapTitle").textContent="🗺️ "+(((e=this.game.world)==null?void 0:e.mapName)||"MAPA"),this.draw(this.big,!0)))}update(t){this.t+=t;const e=this.game.world;e&&(this.mini.style.display=e.noMap?"none":"",fs("hMap").style.display=e.noMap?"none":"",!e.noMap&&(this.frame=(this.frame||0)+1,this.frame%2===0&&this.draw(this.mini,!1),this.open&&this.draw(this.big,!0)))}extents(t){const e=t.bounds;return(e==null?void 0:e.type)==="circle"?{cx:e.x,cz:e.z,r:e.r+1}:(e==null?void 0:e.type)==="rect"?{cx:(e.minX+e.maxX)/2,cz:(e.minZ+e.maxZ)/2,r:Math.max(e.maxX-e.minX,e.maxZ-e.minZ)/2+1,rect:e}:{cx:0,cz:0,r:30}}draw(t,e){const n=this.game.world,s=t.getContext("2d"),r=t.width,a=t.height,o=this.game.player.root.position,l=this.game.rig.yaw,c=this.extents(n),h=e?c.cx:o.x,u=e?c.cz:o.z,f=e?(r/2-16)/c.r:r/2/17,d=Math.cos(l),g=Math.sin(l),v=(_,R)=>{const I=_-h,N=R-u;return[r/2+(I*d-N*g)*f,a/2+(I*g+N*d)*f]};s.clearRect(0,0,r,a),s.save(),e||(s.beginPath(),s.arc(r/2,a/2,r/2,0,Math.PI*2),s.clip(),s.fillStyle="#140f2e",s.fillRect(0,0,r,a)),s.fillStyle="#2b2358";const m=n.bounds;if((m==null?void 0:m.type)==="circle"){const[_,R]=v(m.x,m.z);s.beginPath(),s.arc(_,R,m.r*f,0,Math.PI*2),s.fill()}else(m==null?void 0:m.type)==="rect"&&(this.poly(s,[[m.minX,m.minZ],[m.maxX,m.minZ],[m.maxX,m.maxZ],[m.minX,m.maxZ]].map(([_,R])=>v(_,R))),s.fill());s.fillStyle="#4a3f86";for(const _ of n.boxes)this.poly(s,[[_.minX,_.minZ],[_.maxX,_.minZ],[_.maxX,_.maxZ],[_.minX,_.maxZ]].map(([R,I])=>v(R,I))),s.fill();const p=new Set(n.npcs.map(_=>_.col));s.fillStyle="#3f6b4f";for(const _ of n.circles){if(p.has(_))continue;const[R,I]=v(_.x,_.z);s.beginPath(),s.arc(R,I,Math.max(1.5,_.r*f),0,Math.PI*2),s.fill()}const M=.5+Math.sin(this.t*4)*.5;if(n.clues)for(const _ of n.clues){if(_.found||_.cond&&!_.cond())continue;const[R,I]=v(_.pos.x+1.3,_.pos.z-.9);s.fillStyle=`rgba(251,146,60,${.18+M*.12})`,s.beginPath(),s.arc(R,I,(_.r||5)*f*.8,0,Math.PI*2),s.fill(),this.label(s,R,I,"?","#fb923c",e?22:16)}const S=n.mapMarks(),x=new Set(S.map(_=>_.pos));for(const _ of n.npcs){if(!_.root.visible||x.has(_.root.position))continue;const[R,I]=v(_.root.position.x,_.root.position.z);this.dot(s,R,I,e?6:4,_.inter&&n.isDone(_.inter)?"#4ade80":"#cbd5e1"),e&&this.label(s,R,I-13,_.name[0]+_.name.slice(1).toLowerCase(),"#e9e3ff",12)}for(const _ of n.interactables){if(!_.enabled||_.cond&&!_.cond()||_.npc)continue;const[R,I]=v(_.pos.x,_.pos.z),N=n.isDone(_);this.diamond(s,R,I,(e?8:6)+(N?0:M*2),N?"#4ade80":"#fbbf24"),e&&_.label&&this.label(s,R,I-16,_.label,N?"#bbf7d0":"#fde68a",12)}for(const _ of S){const[R,I]=v(_.pos.x,_.pos.z);this.dot(s,R,I,e?9:6,_.color),_.icon==="❗"&&!e&&this.label(s,R,I-11,"❗",_.color,12),e&&_.label&&this.label(s,R,I-18,(_.icon||"")+" "+_.label,_.color,13)}const A=this.game.dog.root.position;{const[_,R]=v(A.x,A.z);this.dot(s,_,R,e?4:3,"#c98a4b")}const[b,w]=v(o.x,o.z),T=this.game.player.root.rotation.y-l;s.save(),s.translate(b,w),s.rotate(-T+Math.PI),s.fillStyle="#c084fc",s.strokeStyle="#fff",s.lineWidth=2;const y=e?1.4:1;s.beginPath(),s.moveTo(0,-9*y),s.lineTo(6*y,7*y),s.lineTo(0,3*y),s.lineTo(-6*y,7*y),s.closePath(),s.fill(),s.stroke(),s.restore(),s.restore(),e||(s.strokeStyle="#8b5cf6",s.lineWidth=3,s.beginPath(),s.arc(r/2,a/2,r/2-2,0,Math.PI*2),s.stroke())}poly(t,e){t.beginPath(),e.forEach(([n,s],r)=>r?t.lineTo(n,s):t.moveTo(n,s)),t.closePath()}dot(t,e,n,s,r){t.fillStyle=r,t.strokeStyle="#0b0820",t.lineWidth=2,t.beginPath(),t.arc(e,n,s,0,Math.PI*2),t.fill(),t.stroke()}diamond(t,e,n,s,r){t.fillStyle=r,t.strokeStyle="#0b0820",t.lineWidth=2,t.beginPath(),t.moveTo(e,n-s),t.lineTo(e+s,n),t.lineTo(e,n+s),t.lineTo(e-s,n),t.closePath(),t.fill(),t.stroke()}label(t,e,n,s,r,a){t.font=`600 ${a}px Fredoka, sans-serif`,t.textAlign="center",t.textBaseline="middle",t.lineWidth=4,t.strokeStyle="#0b0820",t.strokeText(s,e,n),t.fillStyle=r,t.fillText(s,e,n)}}let $r=null;function Lu(){if($r)return $r;const i=document.createElement("canvas");i.width=i.height=32;const t=i.getContext("2d"),e=t.createRadialGradient(16,16,0,16,16,16);return e.addColorStop(0,"#fff"),e.addColorStop(.35,"rgba(255,255,255,.8)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,32,32),$r=new An(i),$r}class ev{constructor(t,e=700,n=.18,s=!0){this.max=e,this.n=0,this.pos=new Float32Array(e*3),this.col=new Float32Array(e*3),this.vel=new Float32Array(e*3),this.life=new Float32Array(e),this.grav=new Float32Array(e);const r=new ye;r.setAttribute("position",new Pe(this.pos,3)),r.setAttribute("color",new Pe(this.col,3)),this.points=new Hg(r,new hu({size:n,map:Lu(),vertexColors:!0,transparent:!0,depthWrite:!1,blending:s?er:Ui})),this.points.frustumCulled=!1;for(let a=0;a<e;a++)this.pos[a*3+1]=-999;t.add(this.points),this.idx=0}emit(t,e,{color:n=16777215,colors:s=null,speed:r=2,up:a=1,life:o=1,gravity:l=0,spread:c=1}={}){const h=new gt;for(let u=0;u<e;u++){const f=this.idx=(this.idx+1)%this.max;h.set(s?s[Math.floor(Math.random()*s.length)]:n),this.pos[f*3]=t.x+je(-.1,.1)*c,this.pos[f*3+1]=t.y+je(-.1,.1)*c,this.pos[f*3+2]=t.z+je(-.1,.1)*c;const d=Math.random()*Math.PI*2,g=Math.random()*Math.PI-Math.PI/2,v=r*je(.4,1);this.vel[f*3]=Math.cos(d)*Math.cos(g)*v,this.vel[f*3+1]=Math.abs(Math.sin(g))*v*a+a*.5,this.vel[f*3+2]=Math.sin(d)*Math.cos(g)*v,this.col[f*3]=h.r,this.col[f*3+1]=h.g,this.col[f*3+2]=h.b,this.life[f]=o*je(.6,1.2),this.grav[f]=l}}update(t){for(let e=0;e<this.max;e++){if(this.life[e]<=0)continue;if(this.life[e]-=t,this.life[e]<=0){this.pos[e*3+1]=-999;continue}this.vel[e*3+1]-=this.grav[e]*t,this.pos[e*3]+=this.vel[e*3]*t,this.pos[e*3+1]+=this.vel[e*3+1]*t,this.pos[e*3+2]+=this.vel[e*3+2]*t;const n=Math.min(1,this.life[e]*2);this.col[e*3]*=.995+n*.005,this.col[e*3+1]*=.995+n*.005,this.col[e*3+2]*=.995+n*.005}this.points.geometry.attributes.position.needsUpdate=!0,this.points.geometry.attributes.color.needsUpdate=!0}}const Fl=new Set;class Ol extends ge{constructor(t,e=1,n=0,s=2){super(),this.color=new gt(t),this.intensity=e,this.distance=n,this.decay=s,Fl.add(this)}}const Du=()=>Fl.clear();function Iu(i,t){return Array.from({length:t},()=>{const e=new Tu(16777215,0,5);return i.add(e),e})}const mh=new L;function dl(i,t,e){const n=[];for(const s of Fl){if(s.intensity<=0)continue;let r=s,a=!0;for(;r;){if(!r.visible){a=!1;break}if(!r.parent)break;r=r.parent}!a||r!==i||(s.getWorldPosition(mh),s._d=mh.distanceToSquared(e),n.push(s))}n.length>t.length&&n.sort((s,r)=>s._d-r._d),t.forEach((s,r)=>{const a=n[r];if(!a){s.intensity=0;return}a.getWorldPosition(s.position),s.color.copy(a.color),s.intensity=a.intensity,s.distance=a.distance,s.decay=a.decay})}const nv="varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",iv=`uniform float t; uniform vec3 c1; uniform vec3 c2; uniform float on; varying vec2 vUv;
void main(){ vec2 p=vUv-.5; float r=length(p)*2.; if(r>1.) discard; float a=atan(p.y,p.x);
 float s=sin(a*5.+r*10.-t*3.)*.5+.5; float s2=sin(a*3.-r*14.+t*2.)*.5+.5;
 vec3 col=mix(c1,c2,s*s2); col+= (1.-r)*(1.-r)*.9; float alpha=(.55+.45*s)*smoothstep(1.,.85,r)*on + (1.-on)*.12*(1.-r);
 gl_FragColor=vec4(col*(.35+on*.75),alpha); }`;function sv(i=9133302,t=2282478,e=1.2){const n=new Zt,s={t:{value:0},c1:{value:new gt(i)},c2:{value:new gt(t)},on:{value:1}},r=new Bt(new Ul(e,40),new Ae({uniforms:s,vertexShader:nv,fragmentShader:iv,transparent:!0,side:ke,depthWrite:!1}));n.add(r);const a=new Bt($e(e,.09,8,40),Fe(i));n.add(a);const o=new Bt($e(e*1.12,.03,6,40),Fe(t,{transparent:!0,opacity:.8}));n.add(o);const l=new Ol(i,6,7,1.6);l.position.z=.4,n.add(l);const c={group:n,disc:r,ring:a,light:l,uni:s,active:!0,setColor(h){s.c1.value.set(h),a.material=Fe(h),l.color.set(h)},setActive(h){c.active=h,s.on.value=h?1:0,a.material.color.set(h?i:3880277),l.intensity=h?6:0,o.visible=h},update(h){s.t.value+=h,o.rotation.z+=h*.6,a.rotation.z-=h*.2,n.scale.setScalar(1+Math.sin(s.t.value*2)*.015)}};return c}function rv(i){const t=new Zt,e=new Bt(new pa(.28,0),new te({flatShading:!0,roughness:.85,color:i,emissive:i,emissiveIntensity:.7}));e.scale.set(1,1.5,1),t.add(e);const n=new Bt(new pa(.14,0),Fe(16777215));n.scale.set(1,1.5,1),t.add(n);const s=new Ol(i,3,4);return t.add(s),t.userData.update=(r,a)=>{e.rotation.y+=r*1.5,n.rotation.y-=r*2,t.position.y=(t.userData.baseY??t.position.y)+Math.sin(a*2)*.08},t}function av(i=16498468){const t=new lu(new Pl({map:Lu(),color:i,transparent:!0,depthWrite:!1,blending:er}));return t.scale.set(.4,.4,1),t}class ov{constructor(t,e=260){this.n=e,this.mesh=new zg(new Hi(.08,.12),new Vn({side:ke}),e),this.mesh.frustumCulled=!1;const n=[16020150,16498468,2282478,9133302,3462041,16281969];this.p=[];const s=new gt;for(let r=0;r<e;r++)s.set(n[r%n.length]),this.mesh.setColorAt(r,s),this.p.push({x:0,y:-99,z:0,vx:0,vy:0,vz:0,r:0,vr:0});this.dummy=new ge,t.add(this.mesh),this.active=!1}burst(t,e=6,n=8){this.active=!0;for(const s of this.p)s.x=t.x+je(-e,e),s.y=t.y+n+je(0,6),s.z=t.z+je(-e,e),s.vx=je(-.5,.5),s.vy=je(-2.5,-1),s.vz=je(-.5,.5),s.r=je(0,6),s.vr=je(-6,6)}update(t){this.active&&(this.p.forEach((e,n)=>{e.x+=(e.vx+Math.sin(e.r)*.6)*t,e.y+=e.vy*t,e.z+=e.vz*t,e.r+=e.vr*t,e.y<0&&(e.y=-99),this.dummy.position.set(e.x,e.y,e.z),this.dummy.rotation.set(e.r,e.r*.7,e.r*.3),this.dummy.updateMatrix(),this.mesh.setMatrixAt(n,this.dummy.matrix)}),this.mesh.instanceMatrix.needsUpdate=!0)}}const Fv=Object.freeze(Object.defineProperty({__proto__:null,Confetti:ov,Particles:ev,VLight:Ol,makeFragment:rv,makeLightPool:Iu,makePortal:sv,makeSparkle:av,resetVLights:Du,updateLightPool:dl},Symbol.toStringTag,{value:"Module"})),mn=i=>{let t=i*2654435761>>>0||1;return()=>(t=t*1664525+1013904223>>>0)/4294967296},_e=(i,t)=>{const e=document.createElement("canvas");return e.width=i,e.height=t,e};function Uu(i,t=2){const e=i.width,n=i.height,s=i.getContext("2d").getImageData(0,0,e,n).data,r=new Float32Array(e*n);for(let h=0;h<e*n;h++)r[h]=s[h*4]/255;const a=_e(e,n),o=a.getContext("2d"),l=o.createImageData(e,n),c=l.data;for(let h=0;h<n;h++){const u=(h-1+n)%n*e,f=(h+1)%n*e,d=h*e;for(let g=0;g<e;g++){const v=(g-1+e)%e,m=(g+1)%e,p=(r[d+v]-r[d+m])*t,M=(r[f+g]-r[u+g])*t,S=Math.hypot(p,M,1),x=(d+g)*4;c[x]=(p/S*.5+.5)*255,c[x+1]=(M/S*.5+.5)*255,c[x+2]=(1/S*.5+.5)*255,c[x+3]=255}}return o.putImageData(l,0,0),a}function aa(i,t){const e=new An(i);return e.wrapS=e.wrapT=Tn,e.anisotropy=8,t&&(e.colorSpace=be),e}function Rn(i,t,e,n){return{map:aa(i,!0),normalMap:aa(Uu(t,n)),roughnessMap:e?aa(e):null}}function en(i,{color:t=16777215,repeat:e=[1,1],normal:n=1,roughness:s=1,metalness:r=0,sheen:a=0,sheenColor:o,side:l,physical:c}={}){const h=f=>{if(!f)return null;const d=f.clone();return d.repeat.set(e[0],e[1]),d.needsUpdate=!0,d},u={color:t,map:h(i.map),normalMap:h(i.normalMap),normalScale:new tt(n,n),roughness:s,metalness:r};return i.roughnessMap&&(u.roughnessMap=h(i.roughnessMap)),l&&(u.side=l),a||c?new En({...u,sheen:a,sheenRoughness:.75,sheenColor:o??16777215}):new te(u)}function Ov(i,t,{plank:e=.24,ppm:n=200,seed:s=3,hue:r=24,sat:a=42,light:o=37}={}){const l=Math.round(i*n),c=Math.round(t*n),h=mn(s),u=_e(l,c),f=_e(l,c),d=_e(l,c),g=u.getContext("2d"),v=f.getContext("2d"),m=d.getContext("2d");v.fillStyle="#000",v.fillRect(0,0,l,c),m.fillStyle="#fff",m.fillRect(0,0,l,c);const p=e*n;for(let M=0,S=0;M<c;M+=p,S++){let x=-h()*1.6*n;for(;x<l;){const A=(1.1+h()*1.3)*n,b=o+(h()-.5)*9,w=a+(h()-.5)*10,T=r+(h()-.5)*5,y=g.createLinearGradient(x,0,x+A,0);y.addColorStop(0,`hsl(${T},${w}%,${b-2}%)`),y.addColorStop(.5,`hsl(${T+1},${w+2}%,${b+2}%)`),y.addColorStop(1,`hsl(${T},${w}%,${b-1}%)`),g.fillStyle=y,g.fillRect(x,M,A,p);const _=150+(h()-.5)*20;v.fillStyle=`rgb(${_},${_},${_})`,v.fillRect(x+2,M+2,A-4,p-4);const R=120+(h()-.5)*40;m.fillStyle=`rgb(${R},${R},${R})`,m.fillRect(x+1,M+1,A-2,p-2),g.save(),g.beginPath(),g.rect(x,M,A,p),g.clip(),v.save(),v.beginPath(),v.rect(x,M,A,p),v.clip();const I=16+Math.floor(h()*10);for(let N=0;N<I;N++){const H=M+h()*p,O=1+h()*4,U=.004+h()*.01,q=h()*6;g.strokeStyle=h()<.75?`rgba(55,28,12,${.06+h()*.14})`:`rgba(255,225,190,${.04+h()*.06})`,g.lineWidth=.6+h()*1.6,v.strokeStyle=`rgba(0,0,0,${.05+h()*.1})`,v.lineWidth=g.lineWidth;for(const V of[g,v]){V.beginPath();for(let j=x;j<=x+A;j+=12){const st=H+Math.sin(j*U+q)*O;j===x?V.moveTo(j,st):V.lineTo(j,st)}V.stroke()}}if(h()<.18){const N=x+h()*A,H=M+p*(.3+h()*.4);for(let O=5;O>0;O--)g.strokeStyle=`rgba(60,30,12,${.12+.05*O})`,g.lineWidth=1.2,g.beginPath(),g.ellipse(N,H,4+O*4,2+O*1.6,0,0,7),g.stroke();g.fillStyle="rgba(50,25,10,.5)",g.beginPath(),g.ellipse(N,H,4,2.5,0,0,7),g.fill()}g.restore(),v.restore(),g.fillStyle="rgba(25,13,6,.75)",g.fillRect(x,M,2,p),g.fillRect(x,M,A,2),x+=A}}for(let M=0;M<l*c/900;M++)g.fillStyle=`rgba(255,240,220,${h()*.035})`,g.fillRect(h()*l,h()*c,1+h()*3,1);return Rn(u,f,d,3.2)}function lv({color:i="#d9cebf",size:t=512,seed:e=7,bumps:n=1}={}){const s=mn(e),r=_e(t,t),a=_e(t,t),o=r.getContext("2d"),l=a.getContext("2d");o.fillStyle=i,o.fillRect(0,0,t,t),l.fillStyle="#808080",l.fillRect(0,0,t,t);for(let c=0;c<2600;c++){const h=s()*t,u=s()*t,f=2+s()*14,d=s()<.5,g=o.createRadialGradient(h,u,0,h,u,f);g.addColorStop(0,d?`rgba(110,90,70,${.035*n})`:`rgba(255,255,255,${.04*n})`),g.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=g,o.fillRect(h-f,u-f,f*2,f*2);const v=l.createRadialGradient(h,u,0,h,u,f);v.addColorStop(0,d?`rgba(0,0,0,${.12*n})`:`rgba(255,255,255,${.12*n})`),v.addColorStop(1,"rgba(128,128,128,0)"),l.fillStyle=v,l.fillRect(h-f,u-f,f*2,f*2)}return Rn(r,a,null,2.2)}function cv({size:i=512,seed:t=5}={}){const e=mn(t),n=_e(i,i),s=_e(i,i),r=n.getContext("2d"),a=s.getContext("2d");r.fillStyle="#e9e4de",r.fillRect(0,0,i,i),a.fillStyle="#909090",a.fillRect(0,0,i,i);for(let o=0;o<9;o++){const l=e()*i,c=10+e()*30,h=r.createLinearGradient(0,l,0,l+c);h.addColorStop(0,"rgba(90,55,30,0)"),h.addColorStop(.5,`rgba(90,55,30,${.05+e()*.06})`),h.addColorStop(1,"rgba(90,55,30,0)"),r.fillStyle=h,r.fillRect(0,l,i,c)}for(let o=0;o<420;o++){const l=e()*i,c=.4+e()*2.2,h=(1+Math.floor(e()*2))*Math.PI*2/i,u=e()*6,f=e()<.8;r.strokeStyle=f?`rgba(70,40,20,${.03+e()*.08})`:`rgba(255,255,255,${.03+e()*.05})`,r.lineWidth=.5+e()*1.2,a.strokeStyle=`rgba(0,0,0,${.04+e()*.07})`,a.lineWidth=r.lineWidth;for(const d of[r,a])for(const g of[-i,0,i]){d.beginPath();for(let v=0;v<=i;v+=8){const m=l+g+Math.sin(v*h+u)*c;v?d.lineTo(v,m):d.moveTo(v,m)}d.stroke()}}return Rn(n,s,null,2.4)}function jr(i="linen",{size:t=256,seed:e=9}={}){const n=mn(e),s=_e(t,t),r=_e(t,t),a=s.getContext("2d"),o=r.getContext("2d");if(a.fillStyle="#f2f0ec",a.fillRect(0,0,t,t),o.fillStyle="#808080",o.fillRect(0,0,t,t),i==="linen"||i==="quilt"){for(let l=0;l<t;l+=2){const c=.03+n()*.05;a.fillStyle=`rgba(0,0,0,${c})`,a.fillRect(0,l,t,1),o.fillStyle=`rgba(0,0,0,${c*2})`,o.fillRect(0,l,t,1)}for(let l=0;l<t;l+=2){const c=.02+n()*.05;a.fillStyle=`rgba(0,0,0,${c})`,a.fillRect(l,0,1,t),o.fillStyle=`rgba(255,255,255,${c*2})`,o.fillRect(l,0,1,t)}for(let l=0;l<260;l++)a.fillStyle=`rgba(0,0,0,${n()*.04})`,a.fillRect(n()*t,n()*t,8+n()*30,1)}if(i==="quilt"){const l=t/4;for(let c=0;c<t;c+=l){const h=o.createLinearGradient(0,c,0,c+l);h.addColorStop(0,"rgba(0,0,0,.55)"),h.addColorStop(.18,"rgba(255,255,255,.15)"),h.addColorStop(.5,"rgba(255,255,255,.3)"),h.addColorStop(.82,"rgba(255,255,255,.15)"),h.addColorStop(1,"rgba(0,0,0,.55)"),o.fillStyle=h,o.fillRect(0,c,t,l);const u=a.createLinearGradient(0,c,0,c+l);u.addColorStop(0,"rgba(0,0,0,.14)"),u.addColorStop(.15,"rgba(0,0,0,0)"),u.addColorStop(.85,"rgba(0,0,0,0)"),u.addColorStop(1,"rgba(0,0,0,.14)"),a.fillStyle=u,a.fillRect(0,c,t,l),a.fillStyle="rgba(0,0,0,.18)";for(let f=0;f<t;f+=6)a.fillRect(f,c,3,1)}}if(i==="knit")for(let h=0;h<t;h+=12)for(let u=0;u<t;u+=16)for(const f of[-1,1]){const d=u+8+f*16/4,g=o.createRadialGradient(d,h+12/2,0,d,h+12/2,12*.7);g.addColorStop(0,"rgba(255,255,255,.55)"),g.addColorStop(1,"rgba(0,0,0,.45)"),o.save(),o.translate(d,h+12/2),o.rotate(f*.45),o.scale(.55,1),o.translate(-d,-(h+12/2)),o.fillStyle=g,o.beginPath(),o.arc(d,h+12/2,12*.7,0,7),o.fill(),o.restore(),a.fillStyle=`rgba(0,0,0,${.04+n()*.05})`,a.save(),a.translate(d,h+12/2),a.rotate(f*.45),a.fillRect(-1,-12/2,2,12),a.restore()}if(i==="rug")for(let l=0;l<t*t/6;l++){const c=n()*t,h=n()*t,u=n();o.fillStyle=u<.5?"rgba(0,0,0,.25)":"rgba(255,255,255,.25)",o.fillRect(c,h,1,2+n()*2),a.fillStyle=`rgba(${u<.5?"0,0,0":"255,255,255"},.05)`,a.fillRect(c,h,1,2)}return Rn(s,r,null,i==="quilt"?4:i==="knit"?3:1.6)}function hv({size:i=256,seed:t=2}={}){const e=mn(t),n=_e(i,i),s=_e(i,i),r=n.getContext("2d"),a=s.getContext("2d");r.fillStyle="#f0f0f0",r.fillRect(0,0,i,i),a.fillStyle="#808080",a.fillRect(0,0,i,i);for(let o=0;o<900;o++){const l=e()*i,c=e()*.03;r.fillStyle=`rgba(0,0,0,${c})`,r.fillRect(0,l,i,1),a.fillStyle=`rgba(${e()<.5?"0,0,0":"255,255,255"},${c*2})`,a.fillRect(0,l,i,1)}return Rn(n,s,null,.8)}const Es=(i,t,e,n,s)=>{for(const r of[-i,0,i])for(const a of[-i,0,i]){const o=t+r,l=e+a;o+n>0&&o-n<i&&l+n>0&&l-n<i&&s(o,l)}},va=(i,t,e,n,s)=>{const r=i.createRadialGradient(t,e,0,t,e,n);r.addColorStop(0,s),r.addColorStop(1,s.replace(/[\d.]+\)$/,"0)")),i.fillStyle=r,i.fillRect(t-n,e-n,n*2,n*2)};function uv({size:i=512,seed:t=21}={}){const e=mn(t),n=_e(i,i),s=_e(i,i),r=n.getContext("2d"),a=s.getContext("2d");r.fillStyle="#ece4d6",r.fillRect(0,0,i,i),a.fillStyle="#808080",a.fillRect(0,0,i,i);for(let c=0;c<60;c++){const h=e()*i,u=e()*i,f=30+e()*90;Es(i,h,u,f,(d,g)=>va(r,d,g,f,e()<.5?"rgba(150,120,80,.025)":"rgba(255,255,255,.03)"))}const o=a.getImageData(0,0,i,i),l=o.data;for(let c=0;c<i;c++)for(let h=0;h<i;h++){const u=h/i*Math.PI*2,f=c/i*Math.PI*2,d=Math.sin(f*9+Math.sin(u*2)*1.6+Math.cos(u*3)*.8)*22+Math.sin(f*17+u*2)*6,g=(c*i+h)*4;l[g]=l[g+1]=l[g+2]=128+d}a.putImageData(o,0,0);for(let c=0;c<i*i/5;c++){const h=e()*i,u=e()*i,f=e();r.fillStyle=f<.45?`rgba(120,95,60,${.08+e()*.14})`:f<.9?`rgba(255,255,255,${.1+e()*.15})`:"rgba(90,80,75,.25)",r.fillRect(h,u,1,1),a.fillStyle=f<.5?"rgba(0,0,0,.35)":"rgba(255,255,255,.35)",a.fillRect(h,u,1,1)}return Rn(n,s,null,2.6)}function fv({size:i=512,seed:t=31}={}){const e=mn(t),n=_e(i,i),s=_e(i,i),r=n.getContext("2d"),a=s.getContext("2d");r.fillStyle="#c9d9b8",r.fillRect(0,0,i,i),a.fillStyle="#505050",a.fillRect(0,0,i,i);for(let o=0;o<40;o++){const l=e()*i,c=e()*i,h=40+e()*110;Es(i,l,c,h,(u,f)=>va(r,u,f,h,e()<.5?"rgba(40,70,20,.06)":"rgba(255,250,200,.05)"))}for(let o=0;o<9e3;o++){const l=e()*i,c=e()*i,h=4+e()*9,u=-Math.PI/2+(e()-.5)*1.2,f=e(),d=f<.55?`rgba(30,60,15,${.18+e()*.2})`:f<.9?`rgba(240,255,210,${.15+e()*.2})`:"rgba(180,160,90,.35)";Es(i,l,c,h,(g,v)=>{r.strokeStyle=d,r.lineWidth=.8+e()*.8,r.beginPath(),r.moveTo(g,v),r.lineTo(g+Math.cos(u)*h,v+Math.sin(u)*h),r.stroke(),a.strokeStyle=`rgba(255,255,255,${.25+e()*.3})`,a.lineWidth=1,a.beginPath(),a.moveTo(g,v),a.lineTo(g+Math.cos(u)*h,v+Math.sin(u)*h),a.stroke()})}return Rn(n,s,null,2.2)}function dv({size:i=512,seed:t=41}={}){const e=mn(t),n=_e(i,i),s=_e(i,i),r=n.getContext("2d"),a=s.getContext("2d");r.fillStyle="#d8d6d2",r.fillRect(0,0,i,i),a.fillStyle="#808080",a.fillRect(0,0,i,i);for(let o=0;o<700;o++){const l=e()*i,c=e()*i,h=4+e()*40,u=e()<.5;Es(i,l,c,h,(f,d)=>{va(r,f,d,h,u?"rgba(60,55,50,.09)":"rgba(255,255,255,.08)"),va(a,f,d,h,u?"rgba(0,0,0,.18)":"rgba(255,255,255,.18)")})}for(let o=0;o<26;o++){let l=e()*i,c=e()*i;const h=6+e()*10;r.strokeStyle="rgba(40,35,30,.35)",a.strokeStyle="rgba(0,0,0,.7)",r.lineWidth=a.lineWidth=.7+e(),r.beginPath(),a.beginPath(),r.moveTo(l,c),a.moveTo(l,c);for(let u=0;u<h;u++)l+=(e()-.5)*26,c+=(e()-.5)*26,r.lineTo(l,c),a.lineTo(l,c);r.stroke(),a.stroke()}for(let o=0;o<i*i/8;o++){const l=e();r.fillStyle=l<.5?"rgba(0,0,0,.06)":"rgba(255,255,255,.07)",r.fillRect(e()*i,e()*i,1,1)}return Rn(n,s,null,3)}function pv({size:i=256,seed:t=51}={}){const e=mn(t),n=_e(i,i),s=_e(i,i),r=n.getContext("2d"),a=s.getContext("2d");r.fillStyle="#e2d6c6",r.fillRect(0,0,i,i),a.fillStyle="#808080",a.fillRect(0,0,i,i);const o=i/8;for(let l=0;l<i;l+=o){const c=a.createLinearGradient(0,l,0,l+o);c.addColorStop(0,"#505050"),c.addColorStop(.3,"#a8a8a8"),c.addColorStop(1,"#787878"),a.fillStyle=c,a.fillRect(0,l,i,o);const h=r.createLinearGradient(0,l,0,l+o);h.addColorStop(0,"rgba(50,30,15,.22)"),h.addColorStop(.3,"rgba(255,255,255,.08)"),h.addColorStop(1,"rgba(60,40,20,.15)"),r.fillStyle=h,r.fillRect(0,l,i,o)}for(let l=0;l<900;l++){const c=e()*i,h=e()*i,u=4+e()*12;r.fillStyle=`rgba(${e()<.6?"60,40,20":"255,250,240"},${.06+e()*.1})`,r.fillRect(c,h,1,u),a.fillStyle="rgba(0,0,0,.15)",a.fillRect(c,h,1,u)}return Rn(n,s,null,3)}function mv({size:i=256,seed:t=61}={}){const e=mn(t),n=_e(i,i),s=_e(i,i),r=n.getContext("2d"),a=s.getContext("2d");r.fillStyle="#e8dcc4",r.fillRect(0,0,i,i),a.fillStyle="#606060",a.fillRect(0,0,i,i);for(let o=0;o<3200;o++){const l=e()*i,c=e()*i,h=14+e()*40,u=Math.PI/2+(e()-.5)*.25,f=e();Es(i,l,c,h,(d,g)=>{r.strokeStyle=f<.5?`rgba(110,75,30,${.12+e()*.2})`:`rgba(255,245,210,${.12+e()*.2})`,r.lineWidth=.8+e()*1.2,r.beginPath(),r.moveTo(d,g),r.lineTo(d+Math.cos(u)*h,g+Math.sin(u)*h),r.stroke(),a.strokeStyle=`rgba(255,255,255,${.2+e()*.3})`,a.lineWidth=r.lineWidth,a.beginPath(),a.moveTo(d,g),a.lineTo(d+Math.cos(u)*h,g+Math.sin(u)*h),a.stroke()})}return Rn(n,s,null,2.5)}function kv({size:i=512,seed:t=71}={}){const e=mn(t),n=_e(i,i),s=n.getContext("2d"),r=s.createImageData(i,i),a=r.data,o=[];for(let l=0;l<14;l++)o.push([1+Math.floor(e()*6),Math.floor((e()-.5)*10),e()*6,.4+e()*.6]);for(let l=0;l<i;l++)for(let c=0;c<i;c++){const h=c/i*Math.PI*2,u=l/i*Math.PI*2;let f=0;for(const[g,v,m,p]of o)f+=Math.sin(h*g+u*(v||1)+m)*p;const d=(l*i+c)*4;a[d]=a[d+1]=a[d+2]=128+f*18,a[d+3]=255}return s.putImageData(r,0,0),aa(Uu(n,3))}function gv({size:i=256,seed:t=81}={}){const e=mn(t),n=_e(i,i),s=_e(i,i),r=n.getContext("2d"),a=s.getContext("2d");r.fillStyle="#d8e6cc",r.fillRect(0,0,i,i),a.fillStyle="#404040",a.fillRect(0,0,i,i);for(let o=0;o<1400;o++){const l=e()*i,c=e()*i,h=6+e()*7,u=e()*Math.PI*2,f=e();Es(i,l,c,h,(d,g)=>{r.save(),r.translate(d,g),r.rotate(u),r.fillStyle=f<.5?`rgba(40,70,25,${.25+e()*.25})`:`rgba(250,255,225,${.2+e()*.25})`,r.beginPath(),r.ellipse(0,0,h,h*.45,0,0,7),r.fill(),r.strokeStyle="rgba(30,50,15,.25)",r.lineWidth=.6,r.beginPath(),r.moveTo(-h,0),r.lineTo(h,0),r.stroke(),r.restore(),a.save(),a.translate(d,g),a.rotate(u);const v=a.createRadialGradient(0,0,0,0,0,h);v.addColorStop(0,"rgba(255,255,255,.8)"),v.addColorStop(1,"rgba(0,0,0,.6)"),a.fillStyle=v,a.beginPath(),a.ellipse(0,0,h,h*.45,0,0,7),a.fill(),a.restore()})}return Rn(n,s,null,2.4)}let Zr=null;function Bv(){if(Zr)return Zr;const i={sand:uv(),grass:fv(),stone:dv(),bark:pv(),thatch:mv(),leaves:gv()},t=new Map,e=(n,s)=>(t.has(n)||t.set(n,s()),t.get(n));return Zr={sets:i,sand:(n,s)=>e("s"+n+s,()=>en(i.sand,{color:n,repeat:s,normal:.8,roughness:.95})),grass:(n,s)=>e("g"+n+s,()=>en(i.grass,{color:n,repeat:s,normal:.9,roughness:.92})),stone:(n,s=[1,1])=>e("r"+n+s,()=>en(i.stone,{color:n,repeat:s,normal:1.1,roughness:.85})),bark:(n,s=[1,1])=>e("b"+n+s,()=>en(i.bark,{color:n,repeat:s,normal:1.2,roughness:.9})),leaves:n=>e("f"+n,()=>en(i.leaves,{color:new gt(n).offsetHSL(0,0,.08),repeat:[3,2],normal:1.1,roughness:.7})),thatch:(n,s=[3,1])=>e("t"+n+s,()=>en(i.thatch,{color:n,repeat:s,normal:1.3,roughness:.95}))},Zr}let Jr=null;function xv(){if(Jr)return Jr;const i=cv(),t=jr("linen"),e=jr("knit",{seed:4}),n=jr("quilt",{seed:6}),s=jr("rug",{seed:8}),r=hv(),a=lv({color:"#ffffff",seed:12,bumps:.5}),o=new Map,l=(c,h)=>(o.has(c)||o.set(c,h()),o.get(c));return Jr={sets:{wood:i,linen:t,knit:e,quilt:n,rug:s,metal:r,paint:a},wood:(c,h=[1,1])=>l("w"+c+h,()=>en(i,{color:c,repeat:h,normal:.7,roughness:.62})),lacquer:(c,h=[1,1])=>l("l"+c+h,()=>en(i,{color:c,repeat:h,normal:.35,roughness:.32,physical:!0})),paint:c=>l("p"+c,()=>en(a,{color:c,repeat:[2,2],normal:.15,roughness:.55})),linen:(c,h=[2,2])=>l("n"+c+h,()=>en(t,{color:c,repeat:h,normal:.8,roughness:.95,sheen:.6})),knit:(c,h=[3,3])=>l("k"+c+h,()=>en(e,{color:c,repeat:h,normal:1,roughness:1,sheen:.7})),velvet:c=>l("v"+c,()=>en(t,{color:c,repeat:[3,3],normal:.5,roughness:.9,sheen:1,sheenColor:14277600})),metal:(c,h=.35)=>l("m"+c+h,()=>en(r,{color:c,repeat:[1,1],normal:.3,roughness:h,metalness:.85})),ceramic:c=>l("c"+c,()=>new En({color:c,roughness:.25,clearcoat:.6,clearcoatRoughness:.2}))},Jr}const ae=(i,t,e)=>new L(i,t,e),fn=(i,t,e)=>{const n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},Kn=(i,t,e,n)=>Math.exp(-(i*i)/e-t*t/n),Aa=i=>{let t=i>>>0||1;return()=>(t=t*1664525+1013904223>>>0)/4294967296},xs=i=>"#"+new gt(i).getHexString();function Vt(i,t,e,n=0,s=0,r=0,a={}){const o=new Bt(t,e);return o.position.set(n,s,r),a.rx&&(o.rotation.x=a.rx),a.ry&&(o.rotation.y=a.ry),a.rz&&(o.rotation.z=a.rz),a.s&&o.scale.set(...a.s),o.castShadow=!0,i.add(o),o}function go(i,t,e,n){const s=new Il(i.map(([o,l])=>new tt(o,l))),r=new xi(s.getPoints(48),t),a=r.attributes.position;for(let o=0;o<a.count;o++){let l=a.getX(o),c=a.getY(o),h=a.getZ(o)*e;n&&([l,c,h]=n(l,c,h)),a.setXYZ(o,l,c,h)}return r.computeVertexNormals(),r}const Ai=(i,t,e,n=24)=>{const s=new Je(t,i,e,n,6);return s.translate(0,-e/2,0),s};function vv(i){const t=new Ht(i,80,60),e=t.attributes.position;for(let n=0;n<e.count;n++){const s=e.getX(n)/i,r=e.getY(n)/i,a=e.getZ(n)/i,o=Math.abs(s);let l=s,c=r,h=a;if(a>0){let u=0,f=0;r<.16&&r>-.33&&(f=r>-.21?.015+.115*((.16-r)/.37):.13*(1-(-.21-r)/.12)),u+=Math.max(0,f)*Math.exp(-s*s/(.0025+.007*fn(.1,-.2,r))),u+=.03*Kn(o-.075,r+.24,.0016,.002),u-=.05*Kn(o-.36,r-.05,.012,.007),u+=.022*Kn(0,r-.25,1,.004)*(1-fn(.45,.75,o)),u+=.028*Kn(s,r+.45,.018,.0012)+.034*Kn(s,r+.535,.014,.0016),u-=.012*Kn(s,r+.62,.02,.002),u+=.035*Kn(s,r+.8,.03,.01),h+=u*fn(.15,.6,a)}if(r<.1&&r>-.45&&(l*=1+.045*Kn(0,r+.1,1,.02)*fn(.45,.85,o)),r<0){const u=fn(-.05,-1,r);l*=1-.24*u,a>0?h*=1-.05*u:h*=1-.25*u}a<0&&r>-.35&&(h*=1.12),e.setXYZ(n,l*.84*i,c*1.13*i,h*i)}return t.computeVertexNormals(),t}const Ln=(i,t)=>{const e=Math.sqrt(Math.max(0,1-i*i-t*t));return[Math.atan2(e,-i)/(Math.PI*2)*1024,Math.acos(t)/Math.PI*512]};function gh(i,t){const s=document.createElement("canvas");s.width=1024,s.height=512;const r=s.getContext("2d"),a=new gt(i.skin),o=(x,A)=>{const b=a.clone().multiplyScalar(x);return`rgba(${b.r*255|0},${b.g*255|0},${b.b*255|0},${A})`};r.fillStyle=xs(i.skin),r.fillRect(0,0,1024,512);const l=(x,A,b,w,T)=>{r.save(),r.translate(x,A),r.scale(1,w/b);const y=r.createRadialGradient(0,0,0,0,0,b);y.addColorStop(0,T),y.addColorStop(1,T.replace(/[\d.]+\)$/,"0)")),r.fillStyle=y,r.beginPath(),r.arc(0,0,b,0,7),r.fill(),r.restore()},[c,h]=Ln(0,.3);l(c,h,70,40,o(1.07,.5));for(const x of[-1,1]){const[A,b]=Ln(x*.55,-.28);l(A,b,34,22,`rgba(225,110,100,${typeof i.blush=="number"?i.blush:.16})`);const[w,T]=Ln(x*.75,.2);l(w,T,40,60,o(.86,.35));const[y,_]=Ln(x*.55,-.6);l(y,_,46,30,o(.88,.3))}const[u,f]=Ln(0,-.05);l(u,f,9,34,o(1.1,.5));for(const x of[-1,1]){const[A,b]=Ln(x*.09,-.1);l(A,b,9,30,o(.9,.35))}for(const x of[-1,1]){const[A,b]=Ln(x*.055,-.265);l(A,b,4.5,2.6,"rgba(70,30,25,.55)")}const d="#1a1012",g=new gt(i.iris??5911576);for(const x of[-1,1]){const[A,b]=Ln(x*.36,.05),w=i.eyeBig||1;r.save(),r.translate(A,b),r.scale(w,w),r.translate(-A,-b);const T=[A-x*24,b+2],y=[A+x*27,b-3];l(A+x*2,b-8,36,20,o(.85,.45)),i.liner!==!1&&l(A+x*6,b-10,30,12,"rgba(70,40,50,.18)"),r.fillStyle=xs(i.browColor??i.hair),r.beginPath(),r.moveTo(A-x*27,b-22),r.lineTo(A-x*26,b-33),r.quadraticCurveTo(A+x*4,b-44,A+x*16,b-46),r.quadraticCurveTo(A+x*30,b-42,A+x*38,b-30),r.quadraticCurveTo(A+x*26,b-36,A+x*14,b-37),r.quadraticCurveTo(A-x*2,b-33,A-x*27,b-22),r.closePath(),r.fill();for(let O=0;O<40;O++){const U=O/40,q=A-x*25+x*U*60,V=b-28-Math.sin(U*Math.PI*.8)*14;r.strokeStyle="rgba(20,12,16,.5)",r.lineWidth=1.2,r.beginPath(),r.moveTo(q,V+3),r.lineTo(q+x*5,V-2),r.stroke()}if(t){r.strokeStyle=d,r.lineWidth=3.5,r.lineCap="round",r.beginPath(),r.moveTo(...T),r.bezierCurveTo(A-x*8,b+9,A+x*14,b+7,...y),r.stroke();for(let O=0;O<7;O++){const U=.35+O*.09,q=A-x*24+x*51*U,V=b+5-U*4;r.lineWidth=1.4,r.beginPath(),r.moveTo(q,V),r.lineTo(q+x*3,V+5),r.stroke()}r.restore();continue}const _=()=>{r.beginPath(),r.moveTo(...T),r.bezierCurveTo(A-x*10,b-15,A+x*14,b-16,...y),r.bezierCurveTo(A+x*12,b+9,A-x*10,b+10,...T),r.closePath()};r.save(),_(),r.clip(),r.fillStyle="#eee5df",r.fillRect(A-40,b-30,80,60);const R=A+x*1,I=b-1,N=r.createRadialGradient(R,I,2,R,I,12);N.addColorStop(0,"#"+g.clone().multiplyScalar(1.5).getHexString()),N.addColorStop(.6,xs(g)),N.addColorStop(1,"#"+g.clone().multiplyScalar(.35).getHexString()),r.fillStyle=N,r.beginPath(),r.arc(R,I,12,0,7),r.fill(),r.fillStyle="#080404",r.beginPath(),r.arc(R,I,4.8,0,7),r.fill();const H=r.createLinearGradient(0,b-16,0,b-2);H.addColorStop(0,"rgba(40,20,20,.6)"),H.addColorStop(1,"rgba(40,20,20,0)"),r.fillStyle=H,r.fillRect(A-40,b-20,80,20),r.fillStyle="rgba(255,255,255,.95)",r.beginPath(),r.arc(R+3.5,I-4,2.6,0,7),r.fill(),r.fillStyle="rgba(255,255,255,.45)",r.beginPath(),r.arc(R-4,I+5,1.4,0,7),r.fill(),r.restore(),r.strokeStyle=d,r.lineCap="round",r.lineJoin="round",r.lineWidth=4.2,r.beginPath(),r.moveTo(...T),r.bezierCurveTo(A-x*10,b-15,A+x*14,b-16,...y),r.stroke(),r.fillStyle=d,r.beginPath(),r.moveTo(A+x*8,b-15),r.quadraticCurveTo(A+x*24,b-13,A+x*40,b-13),r.quadraticCurveTo(A+x*30,b-6,y[0],y[1]+1),r.closePath(),r.fill(),r.lineWidth=1.3,r.strokeStyle="rgba(40,20,20,.55)",r.beginPath(),r.moveTo(T[0]+x*4,T[1]+2),r.bezierCurveTo(A-x*8,b+10,A+x*12,b+9,y[0]-x*2,y[1]+2),r.stroke(),r.lineWidth=1.8,r.strokeStyle="rgba(95,55,45,.45)",r.beginPath(),r.moveTo(A-x*20,b-10),r.bezierCurveTo(A-x*6,b-24,A+x*16,b-24,A+x*28,b-12),r.stroke(),r.strokeStyle=d,r.lineWidth=1.4;for(let O=0;O<4;O++){const U=.72+O*.07,q=(1-U)**3*T[0]+3*(1-U)**2*U*(A-x*10)+3*(1-U)*U*U*(A+x*14)+U**3*y[0],V=(1-U)**3*T[1]+3*(1-U)**2*U*(b-15)+3*(1-U)*U*U*(b-16)+U**3*y[1];r.beginPath(),r.moveTo(q,V),r.lineTo(q+x*(2+U*4),V-5-U*2),r.stroke()}r.restore()}const v=new gt(i.lips??12085866),[m,p]=Ln(0,-.47),[,M]=Ln(0,-.535);r.fillStyle=xs(v),r.beginPath(),r.moveTo(m-42,p+4),r.bezierCurveTo(m-26,p-8,m-11,p-12,m,p-5),r.bezierCurveTo(m+11,p-12,m+26,p-8,m+42,p+4),r.bezierCurveTo(m+26,M+17,m-26,M+17,m-42,p+4),r.fill(),r.strokeStyle="#"+v.clone().multiplyScalar(.45).getHexString(),r.lineWidth=2,r.beginPath(),r.moveTo(m-41,p+4),r.bezierCurveTo(m-14,p+8,m+14,p+8,m+41,p+4),r.stroke(),l(m+2,M+6,14,5,"rgba(255,235,235,.3)"),l(m,M+22,22,7,o(.85,.4));const S=new An(s);return S.colorSpace=be,S.anisotropy=8,S}function _v(){const t=document.createElement("canvas");t.width=t.height=256;const e=t.getContext("2d"),n=Aa(7);e.fillStyle="#9a9a9a",e.fillRect(0,0,256,256);for(let l=0;l<260;l++){const c=n()*256,h=90+n()*165|0;e.fillStyle=`rgba(${h},${h},${h},.55)`,e.fillRect(c,0,.8+n()*1.6,256)}const s=e.getImageData(0,0,256,256),r=s.data,a=Array.from({length:256},()=>.9+n()*.1);for(let l=0;l<256;l++)for(let c=0;c<256;c++){const h=c/256,u=l/256,f=Math.min(h,1-h)*2,d=Math.min(1,f*4.5+(n()-.5)*.12)*(u>a[c]?0:1);r[(l*256+c)*4+3]=Math.max(0,d)*255}e.putImageData(s,0,0);const o=new An(t);return o.colorSpace=be,o.anisotropy=8,o}let xh=null,xo=null;function yv(){const t=document.createElement("canvas");t.width=t.height=256;const e=t.getContext("2d"),n=Aa(19);e.fillStyle="#b8b8b8",e.fillRect(0,0,256,256);for(let r=0;r<3200;r++){const a=n()*256,o=n()*256,l=8+n()*26,c=n()<.5?110+n()*50:200+n()*55;e.strokeStyle=`rgba(${c},${c},${c},.35)`,e.lineWidth=.5+n()*.7,e.beginPath(),e.moveTo(a,o),e.lineTo(a+(n()-.5)*6,o+l),e.stroke()}const s=new An(t);return s.wrapS=s.wrapT=Tn,s.repeat.set(7,5),s.colorSpace=be,s.anisotropy=8,s}function Dn({r:i=.1,s:t=[1,1,1],tufts:e=60,amp:n=.03,sharp:s=60,droop:r=.4,seed:a=1,color:o,mask:l,segs:c=[48,36],sheenColor:h=16773341,sheen:u=.6}){xo||(xo=yv()),Dn.tex=xo;const f=Aa(a),d=[];for(let S=0;S<e;S++){const x=f()*2-1,A=f()*Math.PI*2,b=Math.sqrt(1-x*x);d.push([b*Math.cos(A),x,b*Math.sin(A),.5+f()*.7])}const g=new Ht(i,c[0],c[1]),v=g.attributes.position,m=new Float32Array(v.count*3),p=new L;for(let S=0;S<v.count;S++){p.set(v.getX(S),v.getY(S),v.getZ(S)).normalize();let x=0;for(const[R,I,N,H]of d){const O=p.x*R+p.y*I+p.z*N;O>.8&&(x=Math.max(x,Math.exp(-(1-O)*s)*H))}const A=l?l(p):1,b=n*(.25+x)*A,w=p.x*(i+b)*t[0],T=p.z*(i+b)*t[2],y=p.y*(i+b)*t[1]-b*r*(1+p.y*.3);v.setXYZ(S,w,y,T);const _=o(p,x*A);m[S*3]=_.r,m[S*3+1]=_.g,m[S*3+2]=_.b}g.setAttribute("color",new Pe(m,3)),g.computeVertexNormals();const M=new Bt(g,new En({color:16777215,vertexColors:!0,map:xo,roughness:.7,sheen:u,sheenRoughness:.5,sheenColor:h}));return M.castShadow=!0,M}function Mv(i,t,e){xh||(xh=_v());const n=Aa(e.hairSeed??3),s=new gt(e.hair),r=new gt(e.streaks??e.hair),a=new gt,o=[],l=[],c=[],h=[],u=(O,U,q=1.05)=>{const V=Math.sqrt(Math.max(0,1-U*U));return ae(Math.sin(O)*V*.86*t*q,U*1.13*t*q,Math.cos(O)*V*t*q*(Math.cos(O)<0?1.12:1))},f=(O,U,q,V=1)=>{const j=new ir(O),st=30,ut=o.length/3,wt=n()*6,Kt=.85+n()*.3;for(let Z=0;Z<=st;Z++){const it=Z/st,xt=j.getPointAt(it),lt=j.getTangentAt(it),bt=ae(xt.x,Math.max(0,xt.y),xt.z);bt.lengthSq()<1e-6&&bt.set(0,0,1),bt.normalize();const It=new L().crossVectors(lt,bt).normalize();xt.addScaledVector(It,Math.sin(it*8+wt)*.011*it*V).addScaledVector(bt,Math.sin(it*7+wt)*.006*it);const Rt=U*(1-.3*it)*(it>.88?.35+.65*(1-it)/.12:1),Jt=q?fn(.18,.55,it)*.9:fn(.8,1,it)*.12;a.copy(s).lerp(r,Jt).multiplyScalar(Kt);for(const K of[-1,1]){const ot=xt.clone().addScaledVector(It,K*Rt/2).addScaledVector(bt,.002*(1-Math.abs(K)));o.push(ot.x,ot.y,ot.z),l.push(a.r,a.g,a.b),c.push((K+1)/2,it)}if(Z<st){const K=ut+Z*2;h.push(K,K+1,K+2,K+1,K+3,K+2)}}},d=e.hairStyle==="pony";if(d){const O=ae(0,t*.7,-t*1.02);for(let U=0;U<110;U++){const q=Math.PI*2*U/110+(n()-.5)*.03,V=.18+n()*.5,j=u(q,V,1.075),st=j.clone().lerp(O,.5);st.y+=t*.08;const ut=st.length();ut<t*1.16&&st.multiplyScalar(t*1.16/ut);const wt=()=>n()-.5;f([j,st,O.clone().add(ae(wt()*.012,wt()*.01,0)),ae(wt()*.04,t*.35,-t*1.5),ae(wt()*.07,-t*.7,-t*1.62),ae(wt()*.09,-t*2-n()*t*.5,-t*1.35)],.05+n()*.015,!1,.5)}for(let U=0;U<9;U++){const q=U/8;f([ae(.01,t*1.1,t*.35),ae(-t*(.15+q*.35),t*.95,t*.85),ae(-t*(.35+q*.45),t*.55,t*.95),ae(-t*(.55+q*.4),t*.25,t*.82)],.045,!1,.2)}Vt(i,new wn(t*.16,t*.07,10,24),new En({color:e.tie??3122848,roughness:.6,sheen:.6}),O.x,O.y+t*.02,O.z-t*.05,{rx:-.9})}if(!d){for(let O=0;O<160;O++){const U=Math.PI*(.4+1.2*(O/159))+(n()-.5)*.03,q=.45+n()*.35,V=Math.sin(U),j=Math.cos(U),st=.6+n()*.08;f([u(U,q,1.085),ae(V*t*1.09,-t*.12,j*t*1.2),ae(V*.155,-.2,j*.13-.02),ae(V*.15,-.42,Math.min(j*.145,-.075)),ae(V*.13,-st,Math.min(j*.13,-.09))],.06+n()*.02,n()<.3,.6)}for(const O of[-1,1])for(let U=0;U<16;U++){const q=O*(.32+U*.065),V=.66+n()*.1,j=.56+n()*.05;f([u(q,V,1.08),ae(O*(t*.95+U*.003),-t*.08,t*(.48-U*.028)),ae(O*(.108+U*.005),-.2,.07-U*.007),ae(O*(.1+U*.006),-.38,.14-U*.006),ae(O*(.1+U*.007),-j,.125-U*.005)],.048+n()*.01,U%3===1||U===6,.6)}for(const O of[-1,1])for(let U=0;U<14;U++){const q=U/13,V=.8+q*1.9,j=O*(.75+q*1.7),st=ae(O*.003,Math.sin(V)*1.13*t*1.04,Math.cos(V)*t*1.04*(Math.cos(V)<0?1.12:1));f([st,u(O*(.3+q*1.1),.78-q*.2,1.06),u(j,.15,1.1),ae(Math.sin(j)*.15,-.22,Math.cos(j)*.13),ae(Math.sin(j)*.14,-.47,Math.cos(j)>.3?.13:Math.min(Math.cos(j)*.14,-.08))],.06,U%4===2,.5)}}const g=new ye;g.setAttribute("position",new Gt(o,3)),g.setAttribute("color",new Gt(l,3)),g.setAttribute("uv",new Gt(c,2)),g.setIndex(h),g.computeVertexNormals();const v=new te({color:16777215,vertexColors:!0,map:xh,alphaTest:.5,side:ke,roughness:.5,metalness:0});Vt(i,g,v);const m=t*1.075,p=new Ht(m,64,40,0,Math.PI*2,0,Math.PI*.64),M=p.attributes.position;for(let O=0;O<M.count;O++){const U=M.getX(O)/m,q=M.getY(O)/m,V=M.getZ(O)/m,j=1-.13*fn(-.04,.06,.66-.55*U*U-q)*fn(.02,.2,V)*(1-fn(.75,.9,Math.abs(U)));M.setXYZ(O,M.getX(O)*.88*j,M.getY(O)*1.12*j,M.getZ(O)*j*(V<0?1.14:1))}p.computeVertexNormals();const S=document.createElement("canvas");S.width=512,S.height=256;const x=S.getContext("2d");x.fillStyle=xs(s),x.fillRect(0,0,512,256);const A=x.createLinearGradient(0,0,0,256);A.addColorStop(0,"rgba(255,255,255,0)"),A.addColorStop(.32,"rgba(255,255,255,.05)"),A.addColorStop(.42,"rgba(255,255,255,0)"),x.fillStyle=A,x.fillRect(0,0,512,256);for(let O=0;O<700;O++){const U=n()*512;x.strokeStyle=`rgba(${n()<.35?"255,255,255":"0,0,0"},${.03+n()*.05})`,x.lineWidth=1,x.beginPath(),x.moveTo(U,0),x.lineTo(U+(n()-.5)*8,256),x.stroke()}x.fillStyle=xs(new gt(e.skin).multiplyScalar(.45)),x.fillRect(127,0,2,70);const b=new An(S);b.colorSpace=be;const w=new En({map:b,color:9077908,roughness:.75,sheen:.25,sheenColor:4864602,sheenRoughness:.5});if(Vt(i,p,w),d)return;const T=48,y=28,_=[],R=[],I=[];for(let O=0;O<=T;O++){const U=Math.PI*(.36+1.28*O/T),q=Math.sin(U),V=Math.cos(U),j=new ir([u(U,.62,1.06),ae(q*t*1.07,-t*.12,V*t*1.17),ae(q*.15,-.2,V*.125-.025),ae(q*.145,-.42,Math.min(V*.14,-.07)),ae(q*.125,-.57,Math.min(V*.125,-.085))]);for(let st=0;st<=y;st++){const ut=j.getPointAt(st/y);if(_.push(ut.x,ut.y,ut.z),R.push(O/T*8,st/y),O<T&&st<y){const wt=O*(y+1)+st;I.push(wt,wt+y+1,wt+1,wt+1,wt+y+1,wt+y+2)}}}const N=new ye;N.setAttribute("position",new Gt(_,3)),N.setAttribute("uv",new Gt(R,2)),N.setIndex(I),N.computeVertexNormals();const H=w.clone();H.side=ke,H.color=new gt(.8,.8,.85),Vt(i,N,H)}function Sv(i,t){const e=xv(),n=new En({color:t.skin,roughness:.52,sheen:.35,sheenColor:16758938,sheenRoughness:.6}),s=t.topMat||e.linen(t.top,[5,5]).clone();t.topMat||(s.sheen=.25,s.sheenColor=new gt(3814976));const r=t.outfit||"jeans",a=r==="dress",o=r!=="jeans",l=en(e.sets.linen,{color:t.bottom,repeat:[7,9],normal:1.2,roughness:.9,physical:!0,sheen:.2}),c=a?s:l,h=.86,u=.1;i.root=new Zt;const f=i.body=new Zt;f.position.y=h,i.root.add(f),i.hipY=h,t.headR=u,t.torsoH=.5,t.legLen=h;const d=[[.001,-.02],[.11,-.016],[.158,.01],[.17,.05],[.16,.1],[.133,.19],[.128,.23],[.14,.3],[.152,.36],[.154,.42],[.163,.465],[.13,.505],[.06,.53],[.001,.535]],g=(b,w,T)=>(T>0&&(T+=.034*Kn(Math.abs(b)-.066,w-.35,.0018,.0022)),[b,w,T]),v=d.filter(([,b])=>b<=.22).map(([b,w])=>[b*1.025,w]).concat([[.135,.235],[.001,.24]]),m=[[.001,.17],[.131,.17],...d.filter(([,b])=>b>.19)];if(Vt(f,go(v,40,.58,(b,w,T)=>(T>0?T*=.7+.3*fn(-.02,.16,w):T*=1.05,b*=.9+.1*fn(-.02,.08,w),[b,w,T])),c),i.torso=Vt(f,go(m,40,.64,g),s),!a)Vt(f,new wn(.134,.009,6,40),c,0,.225,0,{rx:Math.PI/2,s:[1,.66,1]}),Vt(f,new Je(.007,.007,.004,12),e.metal(12035466,.3),0,.225,.097,{rx:Math.PI/2});else{const b=new Je(.15,.27,.62,48,6,!0),w=b.attributes.position;for(let y=0;y<w.count;y++){const _=w.getX(y),R=w.getY(y),I=w.getZ(y),N=Math.atan2(_,I),H=(.31-R)/.62,O=1+.05*Math.sin(N*9)*H;w.setXYZ(y,_*O,R,I*O*.82)}b.computeVertexNormals();const T=s.clone();T.side=ke,Vt(f,b,T,0,-.09,0)}Vt(f,new Je(.04,.047,.14,20),n,0,.58,.005);const p=i.head=new Zt;p.position.set(0,.672,.012),f.add(p),i.faceOpen=gh(t,!1),i.faceClosed=gh(t,!0);const M=i.faceMat=new En({map:i.faceOpen,roughness:.5,sheen:.35,sheenColor:16758938,sheenRoughness:.6});Vt(p,vv(u),M);for(const b of[-1,1])Vt(p,new Ht(u*.2,16,12),n,b*u*.84,-u*.05,-u*.02,{s:[.45,1.25,.8],rz:b*.1});if(i.eyes=null,i.mouth=new ge,p.add(i.mouth),t.glasses){const b=new te({color:1314838,roughness:.3,metalness:.4}),w=.029,T=.021,y=.008,_=[];for(let I=0;I<4;I++){const N=I===0||I===3?w-y:-w+y,H=I<2?T-y:-T+y;for(let O=0;O<=8;O++){const U=I*Math.PI/2+O/8*Math.PI/2;_.push(ae(N+Math.cos(U)*y,H+Math.sin(U)*y,0))}}const R=new or(new ir(_,!0),64,.0019,6,!0);for(const I of[-1,1]){Vt(p,R,b,I*.032,.008,.108,{ry:I*.12});const N=new ir([ae(I*.061,.014,.1),ae(I*.083,.012,.06),ae(I*.087,.008,-.01),ae(I*.08,-.01,-.03)]);Vt(p,new or(N,16,.0022,5),b)}if(Vt(p,new Je(.0018,.0018,.008,6),b,0,.014,.112,{rz:Math.PI/2}),t.lens!==!1)for(const I of[-1,1])Vt(p,new Hi(w*2,T*2),new En({color:16777215,transparent:!0,opacity:.08,roughness:.05,clearcoat:1}),I*.032,.008,.107,{ry:I*.12}).castShadow=!1}(t.hairStyle==="longReal"||t.hairStyle==="pony")&&Mv(p,u,t),t.headScale&&p.scale.setScalar(t.headScale),i.headY=h+p.position.y;const S=i.armLen=.55,x=b=>{const w=new Zt;w.position.set(b*.176,.445,-.005),f.add(w),t.sleeves==="none"?Vt(w,new Ht(.046,20,14),n,-b*.006,-.004,0,{s:[1,.9,.95]}):(Vt(w,new Ht(.05,20,14),s,-b*.006,-.004,0,{s:[1,.85,.95]}),Vt(w,Ai(.05,.047,.13),s,0,.005,0),Vt(w,new wn(.047,.004,6,24),s,0,-.122,0,{rx:Math.PI/2})),Vt(w,Ai(.043,.033,.29),n,0,-.01,0);const T=new Zt;T.position.y=-.29,w.add(T),w.userData.elbow=T,Vt(T,new Ht(.033,16,12),n,0,0,0),Vt(T,Ai(.033,.025,.23),n,0,0,0);const y=new Zt;y.position.y=-.23,T.add(y),w.userData.hand=y,Vt(y,new Be(.024,.075,.058).translate(0,-.035,0),n,0,0,0);for(let _=0;_<4;_++)Vt(y,new kn(.0075,.045-Math.abs(_-1.5)*.006,3,8),n,0,-.095+Math.abs(_-1.5)*.003,-.021+_*.014,{rx:.08});if(t.nails)for(let _=0;_<4;_++)Vt(y,new Ht(.006,8,6),new te({color:t.nails,roughness:.2}),b*-.004,-.122+Math.abs(_-1.5)*.006,-.021+_*.014,{s:[.5,1,1]});return Vt(y,new kn(.009,.03,3,8),n,b*-.008,-.035,.03,{rx:-.6}),w.rotation.z=b*.07,w};i.armL=x(1),i.armR=x(-1);const A=b=>{const w=new Zt;w.position.set(b*.08,h,0),i.root.add(w);const T=new Zt;T.position.y=-.4,w.add(T),w.userData.knee=T,o?(Vt(w,Ai(.078,.05,.48),n,0,.08,0,{s:[1,1,1.05]}),r==="shorts"&&(Vt(w,Ai(.106,.098,.24),l,0,.09,0,{s:[1,1,1.08]}),Vt(w,new wn(.099,.006,6,24),l,0,-.148,0,{rx:Math.PI/2,s:[1,1.08,1]})),Vt(T,new Ht(.05,16,12),n,0,0,0),Vt(T,go([[.001,.01],[.049,.005],[.053,-.1],[.046,-.2],[.033,-.33],[.029,-.4],[.001,-.41]],20,1),n,0,0,0)):(Vt(w,Ai(.1,.084,.5),c,0,.08,0,{s:[1,1,1.08]}),Vt(T,new Ht(.084,20,14),c,0,0,0,{s:[1,1,1.08]}),Vt(T,Ai(.086,.074,.38),c,0,.02,0,{s:[1,1,1.08]}),Vt(T,new wn(.075,.007,6,24),c,0,-.375,0,{rx:Math.PI/2}));const y=new Zt;if(y.position.set(0,-h+.4,.03),T.add(y),t.feet==="bare"||t.feet==="sandals"){if(Vt(y,new kn(.032,.12,6,12),n,0,.03,.01,{rx:Math.PI/2,s:[1.15,1,.7]}),Vt(y,new Ht(.036,12,10),n,0,.055,-.06),t.feet==="sandals"){const _=new te({color:t.shoes,roughness:.7});Vt(y,new Be(.085,.014,.22),_,0,.007,.01),Vt(y,new wn(.036,.006,6,16,Math.PI),_,0,.03,.03,{rx:0})}return w}Vt(y,new kn(.045,.14,6,14),new te({color:t.shoes,roughness:.55}),0,.055,0,{rx:Math.PI/2,s:[1,1,.75]}),Vt(y,new Be(.1,.03,.25).translate(0,.015,0),new te({color:t.sole??16052974,roughness:.7}),0,0,0),Vt(y,new Je(.05,.05,.03,20),new te({color:t.sole??16052974,roughness:.7}),0,.015,.1,{s:[1,1,.7]});for(let _=0;_<3;_++)Vt(y,new Be(.05,.004,.008),new te({color:16052974}),0,.093-_*.006,.02+_*.025,{rx:-.5});return w};i.legL=A(1),i.legR=A(-1),i.joints={kneeL:i.legL.userData.knee,kneeR:i.legR.userData.knee,elbowL:i.armL.userData.elbow,elbowR:i.armR.userData.elbow},i.dims={neckY:.58,shoulderY:.465,shoulderR:.165,chestZ:.13,armLen:S,headR:u}}const Se=(i,t=12,e=10)=>qe(i,Math.max(t,20),Math.max(e,16)),qs=(i,t,e,n=10)=>Re(i,t,e,Math.max(n,18)),tn=(i,t,e=8)=>ds(i,t,Math.max(e,14)),vh=new Map;function bv(i){i.traverse(t=>{if(!t.isMesh||t.isSprite)return;const e=t.material;if(!e||Array.isArray(e)||!e.isMeshStandardMaterial||e.userData.sm)return;let n=vh.get(e);n||(n=e.clone(),n.userData.sm=!0,n.flatShading=!1,n.roughness=Math.min(e.roughness,.62),n.emissive&&n.emissive.getHex()===0&&n.emissive.copy(n.color).multiplyScalar(.16),n.needsUpdate=!0,vh.set(e,n)),t.material=n})}const _h=new Map;function wv(i,t={}){i.traverse(e=>{if(!e.isMesh||!e.material||Array.isArray(e.material)||e.material.isMeshPhysicalMaterial||!e.material.isMeshStandardMaterial)return;const n=e.material;let s=_h.get(n);if(!s){const r=n.roughness<.3;s=new En({color:n.color,map:t.fur&&!r?Dn.tex:n.map,roughness:r?.1:t.rough??.7,clearcoat:r?1:t.clearcoat??0,sheen:r?0:t.sheen??.6,sheenColor:n.color.clone().lerp(new gt(16777215),.5),sheenRoughness:.5}),_h.set(n,s)}e.material=s})}function yh(i,t){const s=document.createElement("canvas");s.width=1024,s.height=512;const r=s.getContext("2d"),a=v=>"#"+v.toString(16).padStart(6,"0");r.fillStyle=a(i.skin),r.fillRect(0,0,1024,512);const o=256,l=256,c=50,h=l+14,u=i.iris??7162838,f=new gt(u);for(const v of[-1,1]){const m=r.createRadialGradient(o+v*76,l+52,2,o+v*76,l+52,26);m.addColorStop(0,"rgba(255,120,150,.55)"),m.addColorStop(1,"rgba(255,120,150,0)"),r.fillStyle=m,r.beginPath(),r.ellipse(o+v*76,l+52,30,18,0,0,7),r.fill()}const d="#1d1226";for(const v of[-1,1]){const m=o+v*c,p=i.eyeScale??1;if(r.save(),r.translate(m,h),r.scale(p,p*(i.eyeSquash??1)),r.translate(-m,-h),t)r.strokeStyle=d,r.lineWidth=7,r.lineCap="round",r.beginPath(),r.ellipse(m,h-4,24,12,0,.15,Math.PI-.15),r.stroke();else{r.fillStyle="#ffffff",r.beginPath(),r.ellipse(m,h,25,33,0,0,7),r.fill();const M=r.createLinearGradient(0,h-30,0,h+30);M.addColorStop(0,"#"+f.clone().multiplyScalar(.35).getHexString()),M.addColorStop(.55,a(u)),M.addColorStop(1,"#"+f.clone().lerp(new gt(16777215),.45).getHexString()),r.fillStyle=M,r.beginPath(),r.ellipse(m+v*1,h+2,21,30,0,0,7),r.fill(),r.fillStyle="#140a24",r.beginPath(),r.ellipse(m+v*1,h-1,10,15,0,0,7),r.fill(),r.fillStyle="rgba(255,255,255,.95)",r.beginPath(),r.ellipse(m+8,h-12,8,10,-.3,0,7),r.fill(),r.beginPath(),r.arc(m-8,h+14,4,0,7),r.fill(),r.strokeStyle="rgba(255,255,255,.35)",r.lineWidth=3,r.beginPath(),r.ellipse(m+v,h+8,15,18,0,.3,Math.PI-.3),r.stroke(),r.strokeStyle=d,r.lineCap="round",r.lineWidth=9,r.beginPath(),r.ellipse(m,h+2,27,34,0,Math.PI+.25,Math.PI*2-.25),r.stroke(),r.lineWidth=6,r.beginPath(),r.moveTo(m+v*24,h-22),r.quadraticCurveTo(m+v*34,h-28,m+v*38,h-34),r.stroke(),r.lineWidth=3,r.beginPath(),r.ellipse(m,h+2,22,31,0,.6,Math.PI-.6),r.stroke()}r.restore(),r.strokeStyle=a(i.browColor??i.hair),r.lineWidth=5,r.lineCap="round",r.beginPath(),r.moveTo(m-v*16,h-54),r.quadraticCurveTo(m+v*4,h-62,m+v*22,h-56),r.stroke()}if(i.lips){const v=a(i.lips),m=l+62;r.fillStyle=v,r.beginPath(),r.moveTo(o-17,m),r.quadraticCurveTo(o-8,m-9,o,m-4),r.quadraticCurveTo(o+8,m-9,o+17,m),r.quadraticCurveTo(o,m+3,o-17,m),r.fill(),r.beginPath(),r.moveTo(o-15,m+1),r.quadraticCurveTo(o,m+15,o+15,m+1),r.quadraticCurveTo(o,m+4,o-15,m+1),r.fill(),r.fillStyle="rgba(255,255,255,.25)",r.beginPath(),r.ellipse(o+4,m+6,5,2,0,0,7),r.fill()}else r.strokeStyle="#8a2b44",r.lineWidth=5,r.lineCap="round",r.beginPath(),r.arc(o,l+58,11,.25,Math.PI-.25),r.stroke();r.fillStyle="rgba(150,80,90,.35)",r.beginPath(),r.arc(o,l+34,2.5,0,7),r.fill();const g=new An(s);return g.colorSpace=be,g.anisotropy=8,g}const Ev=new Vn({color:2364463,side:ze}),Mh=new Map;function Tv(i,t=.01,e=null){let n=Mh.get(t);n||(n=Ev.clone(),n.onBeforeCompile=r=>{r.vertexShader=r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed += normalize(normal) * `+t.toFixed(4)+";")},n.customProgramCacheKey=()=>"ink"+t,Mh.set(t,n));const s=[];i.traverse(r=>{r.isMesh&&!r.userData.isOutline&&!r.userData.noInk&&r.visible&&!(r.material&&r.material.isMeshBasicMaterial)&&(!e||e(r))&&s.push(r)});for(const r of s){const a=new Bt(r.geometry,n);a.userData.isOutline=!0,a.castShadow=!1,a.raycast=()=>{},r.add(a)}}const Ys=1905968,Kr=16777215,Av=16748451,Cv=8004148;class Rv{constructor(t){if(this.cfg=t={skin:15910560,hair:2760474,top:9133302,bottom:3359061,shoes:16777215,sleeves:"long",legs:"pants",headR:.25,legLen:.58,torsoH:.44,eyes:"normal",blush:!0,...t},t.real){Sv(this,t),t.build&&t.build(this,t),this.root.userData.isChar=!0,this.root.traverse(d=>{d.isMesh&&(d.castShadow=!0,d.receiveShadow=!0)}),this.root.scale.setScalar(t.scale||1),this.phase=0,this.t=Math.random()*10,this.speed=0,this.action=null,this.actionT=0,this.actionDur=0,this.blinkT=2+Math.random()*3,this.lookTarget=null,this.headYaw=0,this.airY=0;return}t._chibi||(t._chibi=!0,t.headR*=1.2,t.legLen*=.82,t.torsoH*=.9);const e=t.headR,n=t.legLen,s=t.torsoH;this.root=new Zt;const r=this.body=new Zt;r.position.y=n+.04,this.root.add(r),this.hipY=n+.04;const a=t.topMat||$(t.top),o=[[0,0],[.16,0],[.178,.05],[.172,s*.45],[.16,s*.8],[.12,s*.97],[0,s+.02]].map(([d,g])=>new tt(d,g));if(this.torso=F(r,new xi(o,22),a,0,0,0),F(r,Se(.175,20,14),a,0,s-.02,0,{s:[1.05,.5,1]}),t.legs==="dress"||t.legs==="skirt"){const d=F(r,qs(.15,t.legs==="dress"?.3:.26,.3,14),$(t.legs==="dress"?t.dress??t.top:t.bottom),0,-.06,0);this.skirt=d}else F(r,qs(.16,.17,.12,12),$(t.bottom),0,.02,0);const l=t.neck||0;F(r,qs(.06,.07,.08+l,8),$(t.skin),0,s+.06+l/2,0);const c=this.head=new Zt;c.position.y=s+.08+e*.92+l,r.add(c),this.headY=this.hipY+c.position.y,t.head?t.head(c,t,this):this.buildFace(c,t),this.headY=this.hipY+c.position.y;const h=s*.95,u=d=>{const g=new Zt;g.position.set(d*.215,s-.04,0),r.add(g);const v=t.sleeves==="none"?$(t.skin):a;F(g,tn(t.slim?.056:.068,h*.42,6),v,0,-h*.3,0);const m=t.sleeves==="long"?v:$(t.skin);F(g,tn(t.slim?.05:.062,h*.38,6),m,0,-h*.66,0);const p=F(g,Se(.058,8,6),$(t.gloves??t.skin),0,-h-.01,0,{s:[1,1.1,.9]});return g.userData.hand=p,g.rotation.z=d*.08,g};this.armL=u(1),this.armR=u(-1);const f=d=>{const g=new Zt;g.position.set(d*.085,n+.04,0),this.root.add(g);const v=t.legs==="pants"?$(t.bottom):$(t.skin);return t.legs==="shorts"&&F(g,qs(.075,.07,n*.38,8),$(t.bottom),0,-n*.17,0),F(g,tn(.07,n*.6,6),v,0,-n*.47,0),t.socks&&F(g,qs(.062,.062,.1,8),$(t.socks),0,-n+.1,0),F(g,Mn(.12,.085,.21,.04),$(t.shoes),0,-n+.005,.035),F(g,Mn(.125,.03,.22,.012),$(t.sole??15067115),0,-n-.035,.035),g};this.legL=f(1),this.legR=f(-1),t.build&&t.build(this,t),this.root.userData.isChar=!0,t.creature?wv(this.root,t.creature):(this.root,bv(this.root),t.ink&&Tv(this.root,t.ink)),this.root.traverse(d=>{d.isMesh&&!d.userData.isOutline&&(d.castShadow=!0,d.receiveShadow=!1)}),this.root.scale.setScalar(t.scale||1),this.phase=0,this.t=Math.random()*10,this.speed=0,this.action=null,this.actionT=0,this.actionDur=0,this.blinkT=2+Math.random()*3,this.lookTarget=null,this.headYaw=0,this.airY=0}buildFace(t,e){const n=e.headR;if(e.animeFace)return this.buildAnimeFace(t,e);F(t,Se(n,18,14),$(e.skin),0,0,0),F(t,Se(n*.2,8,6),$(e.skin),n*.97,-n*.05,0,{s:[.6,1,.8]}),F(t,Se(n*.2,8,6),$(e.skin),-n*.97,-n*.05,0,{s:[.6,1,.8]}),this.eyes=[];const s=e.eyeY??n*.02,r=n*.36;for(const a of[-1,1]){const o=e.eyes==="big";if(e.iris){const c=F(t,Se(n*.25,22,18),$(Ys),a*r,s,n*.86,{s:[.74,1.1,.4]});F(c,Se(n*.2,20,16),$(e.iris,{emissive:e.iris,emissiveIntensity:.45}),0,-n*.045,n*.14,{s:[1,1,.6]}),F(c,Se(n*.1,14,10),$(Ys),0,-n*.03,n*.22,{s:[1,1.15,.5]}),F(c,Se(n*.075,12,10),Fe(Kr),n*.07,n*.1,n*.27),F(c,Se(n*.035,8,6),Fe(Kr),-n*.07,-n*.1,n*.27),F(t,tn(n*.03,n*.3,8),$(Ys),a*r,s+n*.27,n*.92,{rz:Math.PI/2+a*.12}),F(t,Ue(n*.035,n*.12,8),$(Ys),a*(r+n*.19),s+n*.24,n*.86,{rz:-a*1.1}),this.eyes.push(c);continue}const l=F(t,Se(n*(o?.2:.14),10,8),$(Ys),a*r,s,n*.9,{s:[.75,1,.45]});F(l,Se(n*.055,8,6),Fe(Kr),n*.045,n*.06,n*.08),F(l,Se(n*.025,6,4),Fe(Kr),-n*.04,-n*.05,n*.09),this.eyes.push(l)}if(e.brows!==!1){this.brows=[];for(const a of[-1,1])this.brows.push(F(t,tn(n*.028,n*.16,6),$(e.browColor??(e.hair===16777215?10265519:e.hair)),a*r,s+n*(e.eyes==="big"?.34:.28),n*.9,{rz:Math.PI/2+a*.12}))}if(e.blush)for(const a of[-1,1])F(t,Se(n*.09,8,6),$(Av),a*n*.55,-n*.28,n*.8,{s:[1,.55,.4]});if(e.mouth!==!1&&(this.mouth=F(t,$e(n*.1,n*.025,4,10,Math.PI),$(Cv),0,-n*.36,n*.93,{rz:Math.PI})),e.nose&&F(t,Se(n*.07,6,4),$(e.skin),0,-n*.14,n,{s:[1,.8,.7]}),e.glasses==="rect"){const a=$(e.glassesColor??1380383),o=n*.5,l=n*.36,c=n*.07,h=n*.97;for(const u of[-1,1]){const f=u*r*1.02;F(t,Mn(o,c,c,c*.45),a,f,s+l/2,h),F(t,Mn(o,c*.8,c,c*.4),a,f,s-l/2,h),F(t,Mn(c,l,c,c*.45),a,f-o/2,s,h),F(t,Mn(c,l,c,c*.45),a,f+o/2,s,h),F(t,Mn(c*.8,c*.8,n*.75,c*.35),a,u*(r*1.02+o/2),s+l*.3,n*.6)}F(t,Mn(n*.2,c*.8,c,c*.35),a,0,s+l*.15,h)}else if(e.glasses){const a=$(e.glassesColor??1380383),o=e.glasses==="round"?n*.33:n*.27,l=e.glasses==="round"?n*.028:n*.05;for(const c of[-1,1])F(t,$e(o,l,10,32),a,c*r,s,n*1,{s:[1,.9,1]});F(t,fe(n*.2,n*.05,n*.05),a,0,s+n*.02,n*1);for(const c of[-1,1])F(t,fe(n*.05,n*.05,n*.8),a,c*n*.9,s+n*.05,n*.55)}Sh(t,e)}buildAnimeFace(t,e){const n=e.headR,s=new Ht(n,48,36),r=s.attributes.position;for(let o=0;o<r.count;o++){const l=r.getY(o)/n;if(l<.15){const c=Math.pow((.15-l)/1.15,1.4),h=e.oval?.34:.2;r.setX(o,r.getX(o)*(1-h*c)),r.setZ(o,r.getZ(o)*(1-.08*c))}e.oval&&r.setY(o,r.getY(o)*(l<0?1.06:1.02))}s.computeVertexNormals(),this.faceOpen=yh(e,!1),this.faceClosed=yh(e,!0);const a=this.faceMat=new te({map:this.faceOpen,roughness:.55,emissive:16777215,emissiveMap:this.faceOpen,emissiveIntensity:.14});a.userData.sm=!0,F(t,s,a,0,0,0);for(const o of[-1,1])F(t,Se(n*.18,12,10),$(e.skin),o*n*.9,-n*.08,-n*.02,{s:[.55,1,.8]});if(this.eyes=[],this.mouth=new ge,t.add(this.mouth),e.glasses){const o=$(e.glassesColor??1380383),l=n*.3,c=-n*.06,h=n*.27,u=n*.2,f=n*.08,d=new gu,g=[[-h+f,-u],[h-f,-u],[h,-u+f],[h,u-f],[h-f,u],[-h+f,u],[-h,u-f],[-h,-u+f]].map(([p,M])=>new L(p,M,0)),v=[[h-f,-u+f],[h-f,u-f],[-h+f,u-f],[-h+f,-u+f]];for(let p=0;p<4;p++){d.add(new du(g[p*2],g[p*2+1]));const[M,S]=v[p],x=-Math.PI/2+p*Math.PI/2;d.add(new ba(M,S,f,f,x,x+Math.PI/2,!1,0).getPoints?new class extends Cn{getPoint(A,b=new L){const w=x+A*Math.PI/2;return b.set(M+Math.cos(w)*f,S+Math.sin(w)*f,0)}}:null)}const m=new or(d,96,n*.02,8,!0);for(const p of[-1,1])e.glasses==="rect"?F(t,m,o,p*l,c,n*.99,{ry:p*.28}):F(t,$e(n*.27,n*.017,10,36),o,p*l,c,n*.99,{ry:p*.28,s:[1,.92,1]}),F(t,fe(n*.04,n*.04,n*.7),o,p*n*.6,c+n*.04,n*.5,{ry:p*.2});F(t,$e(n*.07,n*.022,6,12,Math.PI),o,0,c+n*.03,n*1.04)}Sh(t,e)}play(t,e=1.2){this.action=t,this.actionT=0,this.actionDur=e}lookAt(t){this.lookTarget=t}update(t,e=0){this.t+=t;const n=e>4.2;this.speed=oe(this.speed,e,10,t);const s=this.speed,r=!!this.joints;this.phase+=t*(r?s*2.4+(s>.1?1.6:0):s*3.1+(s>.1?2:0));const a=fi(s/4,0,1)*(n?1.05:.75)*(r?.82:1),o=Math.sin(this.phase);let l=o*a,c=-o*a,h=-o*a*.9,u=o*a*.9,f=.08,d=-.08,g=Math.abs(Math.cos(this.phase))*.05*a,v=n?.18:s*.02,m=0,p=0;if(s<.2){const x=Math.sin(this.t*2.2);this.torso.scale.y=1+x*.012,f=.1+x*.03,d=-.1-x*.03}else this.torso.scale.y=1;if(this.action){this.actionT+=t;const x=this.actionT/this.actionDur,A=this.actionT;switch(this.action){case"wave":u=-2.6,d=-.3+Math.sin(A*12)*.35;break;case"celebrate":h=u=-2.8,f=.35,d=-.35,m=Math.abs(Math.sin(A*7))*.3;break;case"surprise":h=u=-1.2,f=.9,d=-.9,m=x<.3?Math.sin(x/.3*Math.PI)*.2:0,v=-.15,p=-.15;break;case"interact":u=-1.3,d=-.1,v=.08;break;case"train":h=-1.6+Math.sin(A*14)*.6,u=-1.6-Math.sin(A*14)*.6,l=.3,c=-.2,v=.1;break;case"read":h=u=-1.1,f=-.35,d=.35,p=.3;break;case"think":u=-2,d=.7,p=.1;break;case"sit":l=c=-1.4,m=-.32;break;case"point":u=-1.55,d=-.2;break;case"cheer":h=-2.8+Math.sin(A*10)*.2,f=.2,u=-2.8-Math.sin(A*10)*.2,d=-.2,m=Math.abs(Math.sin(A*6))*.18;break;case"seal":{const b=this.sealPose||[-1.3,-.55,-1.3,.55];h=b[0],f=b[1],u=b[2],d=b[3],v=.05;break}case"jutsu":h=u=-1.3,f=-.55,d=.55,v=.05,m=Math.sin(A*30)*.01;break}this.actionDur>0&&this.actionT>this.actionDur&&(this.action=null)}const M=14;this.legL.rotation.x=oe(this.legL.rotation.x,l,M,t),this.legR.rotation.x=oe(this.legR.rotation.x,c,M,t),this.armL.rotation.x=oe(this.armL.rotation.x,h,M,t),this.armR.rotation.x=oe(this.armR.rotation.x,this.holdR??u,M,t),this.armL.rotation.z=oe(this.armL.rotation.z,f,M,t),this.armR.rotation.z=oe(this.armR.rotation.z,this.holdRz??d,M,t),this.body.position.y=oe(this.body.position.y,this.hipY+g+m,18,t);for(const x of[this.legL,this.legR])x.position.y=this.hipY+Math.min(0,m);if(this.body.rotation.x=oe(this.body.rotation.x,v,8,t),r){const x=this.joints,A=Math.cos(this.phase);let b=a*1.3*Math.max(0,-A)+a*.18,w=a*1.3*Math.max(0,A)+a*.18,T=-.14-a*.4,y=-.14-a*.4;switch(this.action){case"sit":b=w=1.45;break;case"think":y=-1.9;break;case"read":T=y=-1.1;break;case"wave":y=-.6;break;case"jutsu":case"seal":case"train":T=y=-1;break;case"interact":y=-.4;break;case"point":y=-.05;break;case"surprise":T=y=-.9;break;case"celebrate":case"cheer":T=y=-.35,b=w=m>.05?.5:.15;break}this.air&&(b=.9,w=.45),x.kneeL.rotation.x=oe(x.kneeL.rotation.x,b,M,t),x.kneeR.rotation.x=oe(x.kneeR.rotation.x,w,M,t),x.elbowL.rotation.x=oe(x.elbowL.rotation.x,T,M,t),x.elbowR.rotation.x=oe(x.elbowR.rotation.x,y,M,t),this.body.rotation.y=oe(this.body.rotation.y,Math.sin(this.phase)*a*.14,8,t),this.body.rotation.z=oe(this.body.rotation.z,Math.sin(this.phase)*a*.035,8,t)}let S=0;if(this.lookTarget){const x=new L;this.root.getWorldPosition(x);let b=Math.atan2(this.lookTarget.x-x.x,this.lookTarget.z-x.z)-this.root.rotation.y;for(;b>Math.PI;)b-=Math.PI*2;for(;b<-Math.PI;)b+=Math.PI*2;S=fi(b,-1,1)}else s<.2&&(S=Math.sin(this.t*.5)*.25);if(this.headYaw=ga(this.headYaw,S,6,t),this.head.rotation.y=this.headYaw,this.head.rotation.x=oe(this.head.rotation.x,p,8,t),this.blinkT-=t,this.faceMat){const x=this.blinkT<0?this.faceClosed:this.faceOpen;this.faceMat.map!==x&&(this.faceMat.map=this.faceMat.emissiveMap=x)}if(this.eyes){const x=this.blinkT<0?.1:1;this.eyes.forEach(A=>A.scale.y=x)}this.blinkT<-.12&&(this.blinkT=2+Math.random()*3.5)}}function Sh(i,t){const e=t.headR,n=$(t.hair),s=t.hairStyle||"short",r=(a=1.07,o=.2,l=.1)=>F(i,Se(e*a,18,14),n,0,e*l,-e*o);switch(s){case"none":break;case"long":{r(1.08,.2,.1);const a=F(i,fe(e*1.9,e*2.7,e*.55),n,0,-e*1.05,-e*.62);a.geometry=new kn(e*.55,e*1.6,4,10),a.scale.set(1.65,1,.8);for(const o of[-1,1])F(i,tn(e*.2,e*1.5,6),n,o*e*.92,-e*.75,e*.05,{rz:o*.06});for(let o=-2;o<=2;o++)F(i,tn(e*.19,e*.3,6),n,o*e*.29,e*.62-Math.abs(o)*e*.06,e*.74-Math.abs(o)*e*.06,{rz:o*.28,rx:-.55});if(t.streaks){const o=$(t.streaks);F(i,tn(e*.12,e*1.7,6),o,-e*.45,-e*.95,-e*1.02,{rz:.05}),F(i,tn(e*.12,e*1.5,6),o,e*.5,-e*1,-e*1,{rz:-.05}),F(i,tn(e*.1,e*1.25,6),o,e*.9,-e*.8,e*.05,{rz:-.06}),F(i,tn(e*.1,e*.3,6),o,e*.62,e*.62,e*.68,{rz:.55,rx:-.5})}break}case"wavy":{const a=new gt(t.streaks??8077280),o=new gt(t.hair);F(i,Se(e*1.09,28,20),n,0,e*.14,-e*.2,{s:[1.05,.98,1]});const l=[],c=16,h=e*.78,u=e*2.15;for(let p=0;p<=c;p++){const M=p/c;l.push(new tt(e*(1+.34*Math.sin(Math.min(M*1.7,1)*Math.PI/2)-.12*M*M),h-M*u))}l.reverse();const f=1.42,d=new xi(l,56,f,Math.PI*2-f*2),g=d.attributes.position,v=new Float32Array(g.count*3),m=new gt;for(let p=0;p<g.count;p++){let M=g.getX(p),S=g.getY(p),x=g.getZ(p);const A=Math.atan2(M,x),b=(h-S)/u,w=1+.075*Math.sin(A*10+b*8)*Math.min(1,b*1.5);M*=w,x*=w,b>.97&&(S-=e*.38*Math.pow(Math.abs(Math.sin(A*8)),.7)),g.setXYZ(p,M,S,x-e*.16);let T=Math.max(0,(b-.5)/.5)*(.55+.45*Math.sin(A*6+1.3));Math.sin(A*5+2)>.8&&(T=Math.max(T,b*.9)),m.copy(o).lerp(a,Math.min(1,T)),v[p*3]=m.r,v[p*3+1]=m.g,v[p*3+2]=m.b}d.setAttribute("color",new Pe(v,3)),d.computeVertexNormals(),F(i,d,new te({color:16777215,vertexColors:!0,roughness:.42,side:ke,emissive:o,emissiveIntensity:.25}),0,0,0);for(let p=-4;p<=4;p++){const M=p*.26,S=e*(.5+Math.abs(p)*.05-(p===0?.06:0)),x=e*.72-S/2,A=Math.sqrt(Math.max(.05,1-(x/e)**2))*e+e*.07;F(i,Ue(e*.21,S,14),n,Math.sin(M)*A,x,Math.cos(M)*A,{rx:Math.PI+.25,ry:M,rz:p*.05,s:[1,1,.42]})}F(i,new Ht(e*1.03,28,12,0,Math.PI*2,0,Math.PI*.3),n,0,e*.08,0);for(const p of[-1,1])F(i,Ue(e*.22,e*1.45,14),n,p*e*.92,-e*.55,e*.18,{rx:Math.PI+.08,rz:p*.1,s:[1,1,.55]}),F(i,Ue(e*.18,e*1.6,14),$(t.streaks??8077280),p*e*1.02,-e*.7,-e*.02,{rx:Math.PI,rz:p*.14,s:[1,1,.55]});break}case"cover":{const a=new gt(t.streaks??8077280),o=new gt(t.hair),l=new gt,c=new te({color:16777215,vertexColors:!0,roughness:.42,side:ke,emissive:o,emissiveIntensity:.25}),h=(x,A,b)=>{const w=Math.min(1,Math.max(0,(b-x)/(A-x)));return w*w*(3-2*w)};F(i,Se(e*1.08,28,20),n,0,e*.12,-e*.16,{s:[1.04,1,1]}),F(i,new Ht(e*1.045,32,14,0,Math.PI*2,0,Math.PI*.36),n,0,e*.06,0);for(const[x,A]of[[.12,1.12],[.38,1.05],[.6,.9]])F(i,tn(e*.022,e*.2,6),$(4864580),0,e*A,e*x,{rx:1.1+x*.9}).userData.noInk=!0;for(const x of[-1,1])F(i,Se(e*.62,20,14),n,x*e*.42,e*.62,e*.46,{s:[1.05,.62,.62],rz:x*.5});const u=[],f=22,d=e*.7,g=e*3.1;for(let x=0;x<=f;x++){const A=x/f;u.push(new tt(e*(1.02+.32*Math.sin(Math.min(A*2.2,1)*Math.PI/2)-.2*A*A),d-A*g))}u.reverse();const v=1.5,m=new xi(u,60,v,Math.PI*2-v*2),p=m.attributes.position,M=new Float32Array(p.count*3);for(let x=0;x<p.count;x++){let A=p.getX(x),b=p.getY(x),w=p.getZ(x);const T=Math.atan2(A,w),y=(d-b)/g,_=1+.08*Math.sin(T*11+y*9)*Math.min(1,y*1.6);A*=_*(1-.12*y),w*=_,y>.96&&(b-=e*.45*Math.pow(Math.abs(Math.sin(T*9)),.7)),p.setXYZ(x,A,b,w-e*.16-e*.3*y*y);const I=Math.sin(T*7+1.3)>.6||Math.sin(T*4-.7)>.9?h(.12,.5,y)*.95:h(.7,1,y)*.3;l.copy(o).lerp(a,I),M[x*3]=l.r,M[x*3+1]=l.g,M[x*3+2]=l.b}m.setAttribute("color",new Pe(M,3)),m.computeVertexNormals(),F(i,m,c,0,0,0);const S=(x,A,b,w)=>{const T=new Je(x,A,b,12,10);T.translate(0,-b/2,0);const y=T.attributes.position,_=new Float32Array(y.count*3);for(let R=0;R<y.count;R++){const I=-y.getY(R)/b,N=y.getX(R);y.setX(R,N+Math.sin(I*9)*e*.06*I),l.copy(o).lerp(a,w?h(.15,.55,I):h(.75,1,I)*.35),_[R*3]=l.r,_[R*3+1]=l.g,_[R*3+2]=l.b}return T.setAttribute("color",new Pe(_,3)),T.computeVertexNormals(),T};for(const x of[-1,1])[[.95,.25,2.75,!1,.16],[.82,.4,2.55,!0,.2],[1.04,.02,2.85,!1,.12]].forEach(([A,b,w,T,y],_)=>{F(i,S(e*(.2-_*.02),e*.05,e*w,T),c,x*e*A,e*.38,e*b,{rz:-x*y,rx:-.16,s:[1,1,.6]})});break}case"straight":{r(1.08,.2,.1),F(i,new kn(e*.55,e*(t.hairLen||1.6),4,10),n,0,-e*(t.hairLen?t.hairLen*.55:.9),-e*.55).scale.set(1.7,1,.8);for(let o=-2;o<=2;o++)F(i,fe(e*.3,e*.35,e*.2),n,o*e*.28,e*.72,e*.7,{rx:-.4});break}case"mafalda":{F(i,Se(e*1.32,18,14),n,0,e*.1,-e*.38);for(let a=-3;a<=3;a++)F(i,Se(e*.28,8,6),n,a*e*.27,e*.75,e*.62);for(const a of[-1,1])F(i,Se(e*.5,10,8),n,a*e*1.05,-e*.35,-e*.1);break}case"spiky":case"kakashi":case"sasuke":{r(1.05,.15,.12);const a=s==="spiky"?11:9;for(let o=0;o<a;o++){const l=o/a*Math.PI*2,c=s==="kakashi"?.55:0,h=F(i,Ue(e*.32,e*(s==="sasuke"?.9:.8),5),n,Math.cos(l)*e*.55-c*e*.3,e*.75+Math.sin(l*2)*.02,Math.sin(l)*e*.55-(s==="sasuke"?e*.3:0)),u=h.position.clone().setY(0).normalize().multiplyScalar(.8).add(new L(-c,s==="sasuke"?.5:1,s==="sasuke"?-.9:0)).normalize();h.quaternion.setFromUnitVectors(new L(0,1,0),u)}if(s==="sasuke")for(const o of[-1,1])F(i,tn(e*.14,e*.9,5),n,o*e*.78,-e*.1,e*.45,{rz:o*.1});if(s==="spiky")for(let o=-1;o<=1;o++)F(i,Ue(e*.2,e*.5,4),n,o*e*.35,e*.65,e*.75,{rx:1.2});break}case"bob":{r(1.1,.12,.08);for(const a of[-1,1])F(i,tn(e*.3,e*.8,8),n,a*e*.85,-e*.35,e*0);F(i,fe(e*1.8,e*.8,e*.6),n,0,-e*.2,-e*.65);break}case"curly":{r(1.05,.15,.12);for(let a=0;a<14;a++){const o=a/14*Math.PI*2;F(i,Se(e*.28,8,6),n,Math.cos(o)*e*.95,e*.15+Math.sin(o*3)*e*.1,Math.sin(o)*e*.9-e*.2)}break}case"felipe":{r(1.06,.15,.12),F(i,Ue(e*.18,e*.5,4),n,-e*.2,e*1.05,e*.3,{rz:.4}),F(i,Ue(e*.18,e*.5,4),n,e*.05,e*1.1,e*.25,{rz:-.2});break}case"messy":{r(1.07,.15,.14);for(let a=0;a<10;a++){const o=a/10*Math.PI-.1;F(i,Ue(e*.22,e*.5,4),n,Math.cos(o)*e*.65,e*.85,Math.sin(o)*e*.2+e*.25,{rx:.9,rz:(o-Math.PI/2)*-.6})}for(let a=0;a<6;a++){const o=a/6*Math.PI;F(i,Ue(e*.25,e*.5,4),n,Math.cos(o)*e*.6,e*.55,-e*.75,{rx:-1.2})}break}default:r(1.05,.18,.14)}}const Qr=(i,t,e=1981066,n=0,s=!1)=>{const r=new Zt;i.add(r),F(r,Re(t*1.04,t*1.04,t*.28,18),$(e),0,t*.42,0,{s:[1,1,1]});const a=F(r,fe(t*.8,t*.3,t*.06),$(13620962),0,t*.42,t*1.02);return F(a,$e(t*.07,t*.02,4,10),$(7041664),0,0,t*.04),r.rotation.z=n,s&&(r.rotation.z=-.32,r.rotation.x=.12,r.position.y=-t*.3,r.position.x=t*.08),r},bh=(i="#ffffff")=>ma(128,128,(t,e,n)=>{t.fillStyle=i,t.fillRect(0,0,e,n),t.strokeStyle="#2a0a0e",t.lineWidth=2.2;for(let s=0;s<8;s++)t.beginPath(),t.moveTo(e/2,n/2),t.lineTo(e/2+Math.cos(s*Math.PI/4)*e,n/2+Math.sin(s*Math.PI/4)*n),t.stroke();for(let s=14;s<100;s+=16){t.beginPath();for(let r=0;r<=8;r++){const a=r*Math.PI/4,o=e/2+Math.cos(a)*s,l=n/2+Math.sin(a)*s;r?t.quadraticCurveTo(e/2+Math.cos(a-Math.PI/8)*s*.8,n/2+Math.sin(a-Math.PI/8)*s*.8,o,l):t.moveTo(o,l)}t.stroke()}}),Nu={conny:{name:"CONNY",color:"#8b5cf6",cfg:{skin:15250574,hair:1511709,hairStyle:"cover",streaks:6956740,glasses:"rect",iris:7027996,lips:9061456,eyeScale:.82,eyeSquash:.86,oval:!0,neck:.05,headR:.255,legLen:.68,torsoH:.5,animeFace:!0,ink:.011,slim:!0,browColor:1511709,top:1907490,sleeves:"short",bottom:7311300,shoes:2039078,sole:16052984,build(i){const t=i.cfg.legLen,e=i.cfg.torsoH,n=e*.95;F(i.body,$e(.07,.018,6,16),$(2762545),0,e+.01,0,{rx:Math.PI/2}),F(i.body,$e(.066,.011,8,24),$(854800),0,e+.1,0,{rx:Math.PI/2});const s=$(16052984);for(const l of[-1,1]){const c=new L(l*.075,e+.04,.075),h=new L(l*.062,e-.19,.185),u=h.clone().sub(c),f=F(i.body,Re(.006,.006,u.length(),6),s,(c.x+h.x)/2,(c.y+h.y)/2,(c.z+h.z)/2);f.quaternion.setFromUnitVectors(new L(0,1,0),u.normalize()),f.userData.noInk=!0,F(i.body,qe(.018,10,8),s,h.x,h.y-.012,h.z)}F(i.armL,Re(.058,.058,.035,14),$(1118228),0,-n*.86,0),F(i.armL,fe(.04,.03,.02),$(2828592),0,-n*.86,.058);for(let l=0;l<9;l++){const c=l/9*Math.PI*2;F(i.armR,qe(.014,8,6),$(8141549),Math.cos(c)*.056,-n*.87,Math.sin(c)*.056).userData.noInk=!0}const r=ma(64,64,(l,c,h)=>{l.fillStyle="#ffffff",l.fillRect(0,0,c,h);for(let u=0;u<140;u++)l.fillStyle=`rgba(30,50,90,${Math.random()*.12})`,l.fillRect(Math.random()*c,Math.random()*h,1,4)},[2,3]),a=$(7311300,{map:r}),o=$(8954834);for(const l of[i.legL,i.legR])F(l,Re(.085,.105,t*.9,18),a,0,-t*.5,0),F(l,Re(.108,.108,.05,18),o,0,-t+.07,0);F(i.body,Re(.168,.172,.1,20),a,0,.02,0);for(const[l,c]of[[i.legL,1],[i.legR,-1]])F(l,Mn(.04,.12,.1,.015),a,c*.095,-t*.5,0);for(const l of[i.legL,i.legR])F(l,Mn(.14,.05,.24,.02),$(16052984),0,-t-.03,.035);for(const l of[i.legL,i.legR])for(let c=0;c<2;c++)F(l,fe(.07,.008,.012),$(16317180),0,-t+.05,.09+c*.03)}}},wilson:{name:"AGENTE WILSON",color:"#a07a4b",cfg:{skin:13011810,hair:1511694,hairStyle:"messy",headR:.26,top:10254150,bottom:2829107,shoes:1841431,legLen:.64,build(i){F(i.body,Re(.17,.27,.55,14),$(10254150),0,-.2,0),F(i.body,fe(.12,.3,.02),$(15987958),0,i.cfg.torsoH-.17,.15),F(i.body,fe(.045,.26,.02),$(1118481),0,i.cfg.torsoH-.19,.165);for(const t of[-1,1])F(i.body,fe(.08,.3,.03),$(9070136),t*.08,i.cfg.torsoH-.16,.155,{rz:t*.25});F(i.body,fe(.3,.04,.32),$(7295536),0,.1,0);for(const t of[-1,1])F(i.head,qe(.015,6,4),Fe(13948120),t*.27,-.08,.02)}}},lilo:{name:"LILO",color:"#dc2626",cfg:{skin:11894101,hair:985867,hairStyle:"straight",hairLen:1.7,top:14036794,legs:"dress",dress:14036794,shoes:11894101,eyes:"big",scale:.66,headR:.3,sleeves:"none",build(i){for(let t=0;t<6;t++)F(i.body,qe(.03,6,4),$(16777215),Math.cos(t)*.2,-.08+t%3*.1,Math.sin(t)*.1+.16,{s:[1.4,.7,.5]})}}},nani:{name:"NANI",color:"#2563eb",cfg:{skin:11894101,hair:985867,hairStyle:"straight",hairLen:2.1,top:16446952,sleeves:"none",legs:"shorts",bottom:3895249,shoes:9132587,scale:.98,legLen:.64}},stitch:{name:"STITCH",color:"#3b82f6",cfg:{skin:4027606,top:4027606,bottom:4027606,shoes:2908090,sole:2908090,gloves:4027606,sleeves:"none",scale:.6,headR:.34,legLen:.32,torsoH:.36,head(i,t,e){const n=t.headR,s=$(4027606),r=$(2839981),a=$(10273015),o=$(1450575,{roughness:.25}),l=c=>new Ht(c,32,24);F(i,l(n),s,0,0,0,{s:[1.32,.9,1.05]}),F(i,l(n*.62),r,0,n*.58,-n*.15,{s:[1.25,.42,1.1]}),F(i,l(n*.78),a,0,-n*.34,n*.4,{s:[1.38,.66,.8]}),e.eyes=[];for(const c of[-1,1]){const h=new Zt;h.position.set(c*n*1.12,n*.32,-n*.2),h.rotation.set(-.25,c*-.35,c*-.32),i.add(h),F(h,l(n*.7),s,c*n*.78,0,0,{s:[1.75,.62,.14]}),F(h,l(n*.55),$(16230088),c*n*.72,-n*.02,n*.07,{s:[1.65,.48,.08]}),F(h,l(n*.16),s,c*n*1.45,n*.3,0,{s:[1,.6,.3]}),F(i,l(n*.36),$(1851279),c*n*.5,n*.1,n*.78,{s:[1,1.18,.42],rz:c*.3});const u=F(i,l(n*.32),$(461596,{roughness:.08}),c*n*.5,n*.1,n*.83,{s:[1,1.18,.42],rz:c*.3});F(u,l(n*.085),Fe(16777215),c*-n*.07+n*.05,n*.12,n*.3),F(u,l(n*.04),Fe(16777215),-n*.08,-n*.1,n*.3),e.eyes.push(u)}F(i,l(n*.26),o,0,-n*.04,n*1.1,{s:[1.55,.95,.85]}),F(i,$e(n*.42,n*.035,8,24,Math.PI),o,0,-n*.4,n*.9,{rz:Math.PI,s:[1,.55,1]});for(const c of[-1,1])F(i,Ue(n*.06,n*.16,8),Fe(16777215),c*n*.3,-n*.5,n*.93,{rx:Math.PI})},build(i){F(i.body,new Ht(.15,24,18),$(10273015),0,.14,.07,{s:[1,1.15,.6]}),F(i.body,new Ht(.2,24,18),$(4027606),0,.17,-.02,{s:[1.05,1,.95]}),F(i.body,ds(.045,.1,8),$(4027606),0,.05,-.18,{rx:-1.1});for(const t of[i.armL,i.armR])for(let e=-1;e<=1;e++)F(t.userData.hand,Ue(.014,.05,6),$(1450575),e*.025,-.05,.03,{rx:Math.PI})}}},jumba:{name:"JUMBA",color:"#9d4b8f",cfg:{_chibi:!0,creature:{sheen:.35,rough:.55,clearcoat:.25},skin:9063046,top:10471654,sleeves:"short",bottom:3877450,shoes:8011126,sole:5975896,scale:1.45,headR:.3,legLen:.36,torsoH:.5,topMat:(()=>{const i=ma(128,128,(t,e,n)=>{t.fillStyle="#9fc8e6",t.fillRect(0,0,e,n),t.fillStyle="#ffffff";for(let s=0;s<9;s++){const r=s*47%e,a=s*71%n;for(let o=0;o<5;o++){const l=o*1.256;t.beginPath(),t.ellipse(r+Math.cos(l)*7,a+Math.sin(l)*7,6,3.5,l,0,7),t.fill()}}},[2,2]);return $(16777215,{map:i})})(),head(i,t,e){const n=t.headR,s=$(9063046),r=$(7222121),a=o=>new Ht(o,32,24);i.position.y-=n*.55,F(i,a(n),s,0,n*.05,0,{s:[1.45,1.05,1.15]}),F(i,a(n*.95),s,0,-n*.3,n*.22,{s:[1.5,.85,1.05]}),e.eyes=[];for(const o of[-1,1])for(const[l,c,h,u]of[[.5,.18,.2,.98],[.28,.58,.12,1]]){const f=F(i,a(n*h),$(16175946,{roughness:.2}),o*n*l,n*c,n*u,{s:[1.2,1,.6]});F(i,a(n*h*.5),$(1118481),o*n*l,n*c,n*u+n*h*.5,{s:[.35,1.2,.3]}),F(i,a(n*h*.2),Fe(16777215),o*n*l+n*h*.3,n*c+n*h*.35,n*u+n*h*.55),F(i,a(n*h*1.05),r,o*n*l,n*(c+h*.95),n*u-n*.02,{s:[1.3,.35,.6],rz:o*-.25}),e.eyes.push(f)}F(i,a(n*.13),r,0,-n*.02,n*1.12,{s:[1.7,.8,.8]}),F(i,a(n*.5),$(2756394),0,-n*.42,n*1.06,{s:[1.8,.55,.45]});for(let o=-3;o<=3;o++)F(i,Ue(n*.05,n*.13,6),Fe(16775136),o*n*.14,-n*.24,n*1.22,{rx:Math.PI});for(const o of[-1,1])F(i,Ue(n*.06,n*.16,6),Fe(16775136),o*n*.55,-n*.55,n*1.12);F(i,a(n*.16),$(3900150),0,-n*.6,n*1.2,{s:[1.2,.5,1]})},build(i){const t=i.cfg.torsoH;i.torso.scale.set(1.9,1,1.6),F(i.body,new Ht(.42,32,24),i.cfg.topMat,0,.26,.06,{s:[1.15,1,1.05]}),F(i.body,new Ht(.36,28,20),$(9063046),0,t+.04,-.02,{s:[1.4,.45,1.1]});for(let e=0;e<3;e++)F(i.body,new Ht(.022,10,8),$(1976635),0,.46-e*.13,.49);for(const[e,n]of[[i.armL,1],[i.armR,-1]])e.position.x=n*.5,e.scale.set(1.7,1.1,1.7);for(const e of[i.legL,i.legR])e.scale.set(1.8,1,1.6),e.position.x*=1.8}}},pleakley:{name:"PLEAKLEY",color:"#65a30d",cfg:{_chibi:!0,creature:{sheen:.35,rough:.55,clearcoat:.25},skin:9685322,top:16347926,sleeves:"none",legs:"pants",bottom:9685322,shoes:8038458,sole:8038458,scale:1.15,headR:.19,legLen:.95,torsoH:.5,slim:!0,head(i,t,e){const n=t.headR,s=$(9685322),r=o=>new Ht(o,32,24);i.position.y+=.3;const a=[];for(let o=0;o<=16;o++){const l=o/16,c=-1.1+l*3,h=Math.sin(Math.PI*Math.min(1,l*1.05))*(l<.55?1.05:.95-(l-.55)*.7);a.push(new tt(Math.max(.001,h)*n,c*n))}F(i,new xi(a,32),s,0,0,0),F(i,r(n*.55),$(16777215,{roughness:.2}),0,n*.55,n*.62,{s:[1,1.05,.55]}),F(i,r(n*.3),$(2278750),0,n*.55,n*.88,{s:[1,1,.4]}),F(i,r(n*.15),$(723723),0,n*.55,n*.96,{s:[1,1,.4]}),F(i,r(n*.06),Fe(16777215),n*.08,n*.63,n*1),F(i,r(n*.58),$(8368954),0,n*.78,n*.55,{s:[1.05,.5,.6]}),e.eyes=[],F(i,Re(n*.04,n*.04,n*1.1,8),s,0,n*2.3,0),F(i,r(n*.14),s,0,n*2.9,0),F(i,r(n*.45),$(8368954),0,-n*.35,n*.62,{s:[1.3,.45,.6]}),F(i,$e(n*.35,n*.05,8,20,Math.PI),$(4153874),0,-n*.3,n*.85,{rz:Math.PI,s:[1,.45,1]})},build(i){const t=i.cfg.torsoH;i.torso.scale.set(.6,1,.65),F(i.body,Re(.045,.05,.42,12),$(9685322),0,t+.24,0),F(i.body,$e(.1,.02,6,16),$(16486972),0,t*1.06,0,{rx:Math.PI/2});for(const r of[i.armL,i.armR])r.position.x*=.7,r.scale.set(.75,1.25,.75);const e=i.cfg.legLen;for(const r of[i.legL,i.legR])r.scale.set(.75,1,.75),F(r,ds(.06,e*.4,6),$(9685322),0,-e*.78,0);const n=new Zt;n.position.set(0,i.cfg.legLen+.04,-.08),i.root.add(n);const s=i.cfg.legLen;F(n,ds(.045,s*.9,6),$(9685322),0,-s*.5,0),F(n,Mn(.1,.08,.18,.04),$(8038458),0,-s+.005,.03),i.leg3=n}}},turista:{name:"TURISTA",color:"#dc2626",cfg:{skin:14238523,hair:14238523,hairStyle:"none",top:15967386,sleeves:"none",legs:"shorts",bottom:1981066,shoes:9132587,scale:1.15,headR:.27,legLen:.5,torsoH:.46,mouth:!1,blush:!1,eyes:"dots",build(i){const t=i.cfg.headR;F(i.body,new Ht(.36,28,20),$(15967386),0,.22,.06,{s:[1.15,1.05,1.05]}),F(i.body,new Ht(.2,20,14),$(14238523),0,i.cfg.torsoH-.02,0,{s:[1.5,.5,1.2]}),F(i.body,new Ht(.025,8,6),$(11818058),.14,.3,.42,{s:[1,.6,.4]}),i.armL.position.x=.46,i.armR.position.x=-.46,i.holdR=-1.15,i.holdRz=.25;for(const s of[-1,1])F(i.head,new Ht(t*.26,20,14),$(723723,{roughness:.05}),s*t*.32,t*.08,t*.9,{s:[1.25,.7,.35]});F(i.head,fe(t*.3,t*.05,t*.05),$(723723),0,t*.14,t*.98);for(const s of[-1,1])F(i.head,fe(t*.05,t*.05,t*.9),$(723723),s*t*.75,t*.1,t*.45);F(i.head,fe(t*.3,t*.04,t*.04),$(8330525),0,-t*.45,t*.93);const e=new Zt;e.position.set(0,-.03,.02),e.rotation.x=1.15,i.armR.userData.hand.add(e),F(e,Ue(.06,.2,14),$(12024127),0,.02,0,{rx:Math.PI});const n=new Zt;n.position.y=.14,e.add(n),F(n,new Ht(.085,20,14),$(9429626,{roughness:.3}),0,0,0);for(let s=0;s<6;s++)F(n,new Ht(.014,6,4),$(3875862),Math.cos(s*2.1)*.07,Math.sin(s*1.3)*.05,Math.sin(s*2.1)*.07);i.scoop=n,i.ice=e,i.armR.rotation.x=-1.15}}},mafalda:{name:"MAFALDA",color:"#e11d48",cfg:{skin:16176053,hair:723726,hairStyle:"mafalda",top:14100029,legs:"dress",dress:14100029,socks:16777215,shoes:1118481,scale:.6,headR:.36,eyes:"big",legLen:.5,torsoH:.4,build(i){const t=i.cfg.headR,e=new Zt;e.position.set(0,t*1.32,-t*.3),i.head.add(e),F(e,qe(t*.22,8,6),$(14100029),-t*.22,0,0,{s:[1.2,.8,.5]}),F(e,qe(t*.22,8,6),$(14100029),t*.22,0,0,{s:[1.2,.8,.5]}),F(e,qe(t*.1,6,4),$(12131356))}}},felipe:{name:"FELIPE",color:"#2563eb",cfg:{skin:16176053,hair:15320931,hairStyle:"felipe",top:3900150,legs:"shorts",bottom:7032634,socks:16777215,shoes:8145438,scale:.63,headR:.35,legLen:.5,torsoH:.4,build(i){const t=i.cfg.headR;for(const e of[-1,1])F(i.head,fe(t*.14,t*.2,t*.06),Fe(16777215),e*t*.08,-t*.38,t*.96)}}},manolito:{name:"MANOLITO",color:"#92400e",cfg:{skin:15976867,hair:4861723,hairStyle:"short",top:15857145,legs:"shorts",bottom:7032634,socks:16777215,shoes:4139547,scale:.63,headR:.35,legLen:.5,torsoH:.4,build(i){F(i.body,Re(.165,.2,.36,12),$(15067115),0,.14,.01),F(i.body,fe(.2,.3,.02),$(16317180),0,.18,.16)}}},susanita:{name:"SUSANITA",color:"#db2777",cfg:{skin:16176053,hair:14260821,hairStyle:"curly",top:16361684,legs:"dress",dress:16020150,socks:16777215,shoes:8330525,scale:.6,headR:.35,legLen:.5,torsoH:.4,eyes:"big"}},kakashi:{name:"KAKASHI",color:"#64748b",cfg:{skin:15846054,hair:14278375,hairStyle:"none",top:2306122,bottom:2306122,shoes:1976635,mouth:!1,blush:!1,legLen:.64,build(i){const t=i.cfg.headR,e=$(14278375,{roughness:.55});F(i.head,qe(t*1.07,20,16),e,0,t*.14,-t*.14);const n=new L(0,1,0);for(let r=0;r<13;r++){const a=r/13*Math.PI*2,o=Math.cos(a)*t*.55,l=Math.sin(a)*t*.5-t*.2,c=t*(1.25+r*5%4*.14)*(l>t*.1?.75:1),h=F(i.head,Ue(t*.3,c,6),e,o,t*.78,l),u=new L(o/t*.7+.6,1.15,l/t*.5-.35).normalize();h.quaternion.setFromUnitVectors(n,u),h.position.addScaledVector(u,c*.32)}for(const[r,a]of[[-.5,.55],[-.15,.2],[.25,-.25]])F(i.head,Ue(t*.17,t*.55,5),e,r*t,t*.7,t*.78,{rx:2.35,rz:a});F(i.head,new Ht(t*1.03,18,10,0,Math.PI*2,Math.PI*.55,Math.PI*.45),$(2042436),0,0,0),F(i.body,Re(.07,.08,.1,8),$(2042436),0,i.cfg.torsoH+.06,0);const s=Qr(i.head,t,2306138);s.rotation.z=-.28,s.position.set(-t*.1,-t*.28,0),i.eyes[1].visible=!1,F(i.body,Re(.175,.18,i.cfg.torsoH*.85,12),$(6126140),0,i.cfg.torsoH*.5,0),F(i.body,$e(.14,.045,6,14),$(6126140),0,i.cfg.torsoH+.02,0,{rx:Math.PI/2});for(const r of[-1,1])F(i.body,fe(.08,.1,.03),$(5138992),r*.07,i.cfg.torsoH*.45,.17)}}},tsunade:{name:"TSUNADE",color:"#65a30d",cfg:{skin:16176053,hair:15913835,hairStyle:"short",top:10265519,bottom:3359061,shoes:1976635,legLen:.66,eyeColor:9136954,build(i){const t=i.cfg.headR,e=$(15913835),n=i.cfg.torsoH;for(const s of[-1,1])F(i.head,qe(t*.2,10,8),e,s*t*.55,-t*.45,-t*.7),F(i.head,ds(t*.2,t*1.4,8),e,s*t*.6,-t*1.25,-t*.7,{rz:s*.08});for(const s of[-1,1])F(i.head,ds(t*.2,t*.7,6),e,s*t*.55,t*.15,t*.7,{rz:s*.5,rx:-.3});F(i.head,fe(t*.14,t*.14,t*.03),$(9133302),0,t*.52,t*.97,{rz:Math.PI/4}),F(i.body,Re(.19,.2,n*.95,14),$(5078090),0,n*.48,0),F(i.body,fe(.2,.5,.02),$(5078090),0,n*.2,-.19),F(i.body,Re(.205,.22,.05,14),$(1981023),0,n*.35,0)}}},shikamaru:{name:"SHIKAMARU",color:"#475569",cfg:{skin:15846054,hair:1776418,hairStyle:"short",top:3883602,bottom:3883602,shoes:1976635,legLen:.62,eyeColor:3813156,build(i){const t=i.cfg.headR,e=$(1776418),n=i.cfg.torsoH;F(i.head,Re(t*.14,t*.1,t*.2,8),e,0,t*.78,-t*.55,{rx:-.6});for(let s=0;s<8;s++){const r=s/8*Math.PI*2;F(i.head,Ue(t*.2,t*.8,6),e,Math.cos(r)*t*.16,t*1.15,-t*.7+Math.sin(r)*t*.16,{rx:-.35+Math.sin(r)*.55,rz:-Math.cos(r)*.55})}for(const s of[-1,1])F(i.head,$e(t*.07,t*.02,6,12),$(13948120),s*t*1,-t*.15,0,{ry:Math.PI/2});F(i.body,Re(.175,.18,n*.85,12),$(6126140),0,n*.5,0),F(i.body,$e(.14,.045,6,14),$(6126140),0,n+.02,0,{rx:Math.PI/2})}}},naruto:{name:"NARUTO",color:"#f97316",cfg:{skin:15976864,hair:16764723,hairStyle:"spiky",top:16347926,bottom:16347926,shoes:1981066,eyeColor:2450411,legLen:.6,build(i){const t=i.cfg.headR;Qr(i.head,t);for(const e of[-1,1])for(let n=0;n<3;n++)F(i.head,fe(t*.3,t*.025,t*.02),$(3811872),e*t*.55,-t*.15-n*t*.1,t*.86,{ry:e*.5});F(i.body,fe(.3,.14,.02),$(1981066),0,i.cfg.torsoH-.05,.15)}}},sakura:{name:"SAKURA",color:"#ec4899",cfg:{skin:16176053,hair:16361684,hairStyle:"bob",top:14427686,sleeves:"none",legs:"skirt",bottom:15770564,shoes:1981066,legLen:.58,headR:.26,build(i){Qr(i.head,i.cfg.headR,14427686)}}},sasuke:{name:"SASUKE",color:"#1e3a8a",cfg:{skin:15979192,hair:1776947,hairStyle:"sasuke",top:2371691,sleeves:"short",legs:"shorts",bottom:15197668,shoes:1981066,legLen:.62,mouth:!1,build(i){Qr(i.head,i.cfg.headR),F(i.body,Re(.14,.16,.1,10),$(2371691),0,i.cfg.torsoH+.07,0)}}},kid:{name:"TOMI",color:"#ef4444",cfg:{skin:14724201,hair:3877402,hairStyle:"messy",top:13114661,bottom:3890066,shoes:16316922,gloves:13114661,scale:.62,headR:.3,eyes:"big",build(i){const t=new Zt;t.position.set(0,i.cfg.torsoH*.6,.16),i.body.add(t),F(t,qe(.035,8,6),$(723723),0,0,0,{s:[1,1.4,.3]});for(const e of[-1,1])for(let n=0;n<4;n++)F(t,fe(.07,.01,.01),$(723723),e*.05,.03-n*.02,0,{rz:e*(.6-n*.4)});for(const e of[-1,1])F(i.body,Re(.06,.06,.06,10),$(1981066),e*.2,i.cfg.torsoH*.25,0)}}},spidey:{name:"SPIDER-MAN",color:"#dc2626",cfg:{skin:11735581,top:11735581,bottom:1981066,shoes:11735581,gloves:11735581,legLen:.64,mouth:!1,blush:!1,head(i,t,e){const n=t.headR,s=bh(),r=$(11735581,{map:s});F(i,qe(n,18,14),r,0,0,0,{s:[.95,1.08,1]}),e.eyes=[];for(const a of[-1,1])F(i,qe(n*.36,16,10),$(723723),a*n*.4,n*.14,n*.76,{s:[1.05,.72,.32],rz:a*.55}),F(i,qe(n*.3,16,10),$(15857145,{roughness:.3}),a*n*.41,n*.14,n*.82,{s:[1,.7,.3],rz:a*.55})},build(i){const t=bh();i.torso.material=$(11735581,{map:t});const e=new Zt;e.position.set(0,i.cfg.torsoH*.62,.155),i.body.add(e),F(e,qe(.04,6,4),$(723723),0,0,0,{s:[1,1.4,.3]});for(let n=0;n<4;n++)for(const s of[-1,1])F(e,fe(.1,.012,.01),$(723723),s*.05,.04-n*.025,0,{rz:s*(.6-n*.4)});for(const n of[-1,1])F(i.body,fe(.06,i.cfg.torsoH*.9,.3),$(1920728),n*.15,i.cfg.torsoH*.45,0)}}}};[[2825492,"long",15844515],[5913122,"bob",14724201],[1118481,"straight",13011810],[9067051,"wavy",15911336],[1708578,"curly",14263674]].forEach(([i,t,e],n)=>{Nu["alumna"+n]={name:"ALUMNA",color:"#f472b6",cfg:{skin:e,hair:i,hairStyle:t,hairLen:1.2,top:16317180,sleeves:"short",legs:"dress",dress:1976906,bottom:1976906,shoes:1118481,scale:.64,headR:.3,eyes:"big",build(s){F(s.body,fe(.05,.14,.02),$(1976906),0,s.cfg.torsoH-.1,.16),F(s.body,fe(.2,.26,.02),$(1976906),0,s.cfg.torsoH*.42,.155)}}}});function Fu(i,t={}){const e=Nu[i],n=new Rv({...e.cfg,...t});return n.id=i,n.name=e.name,n.color=e.color,n}function zv(i){return{name:i.name,color:i.color,model:i.root,headY:i.headY,dist:i.dims?.62*(i.cfg.headScale||1):i.cfg.headR*5.2}}class Pv{constructor(){this.h=Fu("conny"),this.root=this.h.root,this.vel=new L,this.vy=0,this.grounded=!0,this.moveSpeed=0,this.stepAcc=0,this.radius=.3,this.auto=null}addBow(){if(this.bow)return;const t=this.h,e=t.cfg.headR,n=new te({color:14686253,roughness:.45}),s=this.bow=new Zt;s.position.set(e*.45,e*1.12,e*.18),s.rotation.set(-.25,.2,-.45),s.scale.setScalar(t.dims?.45:1.2),t.head.add(s);const r=o=>new Ht(o,16,12),a=(o,l,c,h,u,f=0)=>{const d=new Bt(o,n);return d.position.set(l,c,h),d.scale.set(...u),d.rotation.z=f,d.castShadow=!0,s.add(d),d};a(r(.11),-.11,0,0,[1.25,.85,.45],.35),a(r(.11),.11,0,0,[1.25,.85,.45],-.35),a(r(.05),0,0,.01,[1,1,.9]),a(new ki(.035,.12,8),-.04,-.08,0,[1,1,.5],.4),a(new ki(.035,.12,8),.04,-.08,0,[1,1,.5],-.4)}addVest(){if(this.vest)return;const t=this.h,e=t.cfg.torsoH,n=new te({color:6126140,roughness:.7}),s=new te({color:4875824,roughness:.7});t.torso.geometry.computeBoundingBox();const r=t.torso.geometry.boundingBox,a=Math.max(r.max.x,r.max.z)*Math.max(t.torso.scale.x,1),o=this.vest=new Zt;t.body.add(o);const l=(c,h,u,f,d,g=0)=>{const v=new Bt(c,h);return v.position.set(u,f,d),v.rotation.x=g,v.castShadow=!0,o.add(v),v};l(new Je(a*1.1,a*1.14,e*.86,20),n,0,e*.48,0),l(new wn(a*.78,.04,8,20),n,0,e*.97,0,Math.PI/2);for(const c of[-1,1])for(let h=0;h<2;h++)l(new Be(.075,.09,.035),s,c*a*.42,e*(.5-h*.2),a*1.12);l(new Be(.012,e*.8,.02),s,0,e*.5,a*1.14),l(new Ht(.045,10,8),new te({color:13183530}),a*.9,e*.75,0)}addGloves(){if(this.gloves)return;this.gloves=[];const t=this.h,e=t.armLen??t.cfg.torsoH*.95,n=new te({color:11735581,roughness:.5}),s=new te({color:1981066,roughness:.5}),r=new te({color:13358561,metalness:.7,roughness:.3});for(const a of[t.armL,t.armR]){const o=new Zt;(a.userData.elbow||a).add(o),a.userData.elbow&&(o.position.y=.29),this.gloves.push(o);const l=new Bt(t.dims?new Be(.03,.085,.064).translate(0,.01,0):new Ht(.066,12,10),n);l.position.y=t.dims?-e-.04:-e-.01,t.dims||l.scale.set(1,1.1,.92),l.castShadow=!0,o.add(l);const c=new Bt(new Je(.058,.062,.07,14),s);c.position.y=-e*.87,t.dims&&c.scale.setScalar(.6),o.add(c);const h=new Bt(new Be(.05,.06,.03),r);h.position.set(0,-e*.87,t.dims?.038:.055),t.dims&&h.scale.setScalar(.65),o.add(h)}}addLei(){if(this.lei)return;const t=this.h,e=this.lei=new Zt;e.position.y=t.dims?t.dims.shoulderY+.02:t.cfg.torsoH+.02,t.dims&&e.scale.set(.66,.8,.72),t.body.add(e);const n=[16731533,16498468,16777215,16020150,10980346,16478597],s=new Ht(.045,12,8),r=new Ht(.02,8,6);for(let a=0;a<18;a++){const o=a/18*Math.PI*2,l=Math.sin(o)*.23,c=Math.cos(o)*.2+.03,h=Math.cos(o)*-.1+.02,u=new Bt(s,new te({color:n[a%n.length],roughness:.5}));u.position.set(l,h,c),u.scale.set(1,.7,1),u.castShadow=!0,e.add(u);const f=new Bt(r,new te({color:16638023,roughness:.5}));f.position.set(l*1.13,h+.015,c*1.13+.005),e.add(f)}for(let a=0;a<9;a++){const o=a/9*Math.PI*2+.2,l=new Bt(new Ht(.024,8,6),new te({color:2270026,roughness:.6}));l.position.set(Math.sin(o)*.2,Math.cos(o)*-.1,Math.cos(o)*.18+.03),l.scale.set(1.4,.5,.8),e.add(l)}}syncOutfit(t){const e=n=>{const s=this[n];s&&((Array.isArray(s)?s:[s]).forEach(r=>{var a;return(a=r.parent)==null?void 0:a.remove(r)}),this[n]=null)};t.lei||e("lei"),t.bow||e("bow"),t.vest||e("vest"),t.gloves||e("gloves")}walkTo(t,e=2.6){const n=this.root.position.distanceTo(t)/e*1.6+1;return new Promise(s=>{this.auto={target:t.clone(),speed:e,resolve:s,t:0,max:n}})}faceTo(t){this.root.rotation.y=Math.atan2(t.x-this.root.position.x,t.z-this.root.position.z)}update(t,e,n,s,r){const a=this.root.position;let o=new L,l=0;if(this.auto){const d=this.auto.target.clone().sub(a);if(d.y=0,this.auto.t+=t,this.auto.t>this.auto.max&&(a.x=this.auto.target.x,a.z=this.auto.target.z,d.set(0,0,0)),d.length()<.12){const g=this.auto.resolve;this.auto=null,g()}else o.copy(d.normalize()),l=this.auto.speed}else if(r){const d=e.move();if(d.mag>0){const g=new L(-Math.sin(n),0,-Math.cos(n)),v=new L(Math.cos(n),0,-Math.sin(n));o.addScaledVector(g,d.y).addScaledVector(v,d.x).normalize(),l=(e.running()||e.touch&&d.mag>.97&&e.runToggle?6.4:3.3)*Math.max(.35,d.mag)}e.consume("jump")&&this.grounded&&(this.vy=5.4,this.grounded=!1,ie.sfxPlay("jump"))}const c=o.multiplyScalar(l),h=l>0?12:16;this.vel.x=oe(this.vel.x,c.x,h,t),this.vel.z=oe(this.vel.z,c.z,h,t),a.x+=this.vel.x*t,a.z+=this.vel.z*t,s&&s.collide(a,this.radius);const u=Math.hypot(this.vel.x,this.vel.z);this.moveSpeed=u,u>.2&&(this.root.rotation.y=ga(this.root.rotation.y,Math.atan2(this.vel.x,this.vel.z),12,t));const f=s?s.groundAt(a.x,a.z):0;this.vy-=15*t,a.y+=this.vy*t,a.y<=f&&(!this.grounded&&this.vy<-2&&ie.sfxPlay("step"),a.y=f,this.vy=0,this.grounded=!0),this.grounded&&u>.8&&(this.stepAcc+=t*u,this.stepAcc>1.1&&(this.stepAcc=0,ie.sfxPlay("step"))),this.h.update(t,this.grounded?u:1.5),this.h.air=!this.grounded,this.grounded||(this.h.legL.rotation.x=-.6,this.h.legR.rotation.x=.3)}}class Lv{constructor(){const t=this.root=new Zt,e=w=>new gt(w),n=(w,T,y)=>w.clone().lerp(T,Math.min(1,Math.max(0,y))),s=e(2762800),r=e(7108232),a=e(13802072),o=e(15778950),l=e(10117680),c=new te({color:11565636,roughness:.85}),h=(w,T,y,_,R,I,N={})=>{const H=new Bt(T,y);return H.position.set(_,R,I),N.rx&&(H.rotation.x=N.rx),N.rz&&(H.rotation.z=N.rz),N.s&&H.scale.set(...N.s),w.add(H),H},u=(w,T,y,_,R)=>(T.position.set(y,_,R),w.add(T),T),f=this.body=new Zt;f.position.y=.2,t.add(f),u(f,Dn({r:.068,s:[1,.95,1.75],tufts:110,amp:.03,sharp:45,droop:.7,seed:3,color:(w,T)=>w.y>-.3&&w.z<.75?n(s,r,T*.9):n(l,o,T)}),0,0,0);const d=new Je(.074,.092,.14,64,10,!0,.75,Math.PI*2-1.5),g=d.attributes.position,v=new Float32Array(g.count*3);for(let w=0;w<g.count;w++){const T=g.getX(w),y=g.getY(w),_=g.getZ(w),R=Math.atan2(T,_),I=(.07-y)/.14,N=1+.06*Math.sin(R*23)*I;let H=y;I>.85&&(H-=.03*Math.abs(Math.sin(R*19))*(I-.85)/.15),g.setXYZ(w,T*N,H,_*N*1.7);const O=n(s,r,I*1.1);v.set([O.r,O.g,O.b],w*3)}d.setAttribute("color",new Pe(v,3)),d.computeVertexNormals(),u(f,new Bt(d,new te({color:16777215,vertexColors:!0,map:Dn.tex||null,side:ke,roughness:.5})),0,-.065,-.01),u(f,Dn({r:.046,s:[1.05,1.15,.85],tufts:50,amp:.03,sharp:40,droop:.9,seed:5,color:(w,T)=>n(a,o,T)}),0,-.015,.105),h(f,new wn(.047,.008,8,28),new te({color:7023238,roughness:.45}),0,.058,.125,{rx:1.05});const m=new te({color:14079708,metalness:1,roughness:.25}),p=new Zt;p.position.set(0,.006,.172),p.rotation.x=-.35,f.add(p),h(p,new Be(.026,.009,.005),m,0,0,0);for(const w of[-1,1])for(const T of[-1,1])h(p,new Ht(.0055,8,6),m,w*.014,T*.004,0,{s:[1,1,.6]});const M=this.head=new Zt;M.position.set(0,.088,.15),f.add(M),u(M,Dn({r:.05,s:[1,.95,.95],tufts:80,amp:.036,sharp:40,droop:.3,seed:7,color:(w,T)=>w.y>.42&&w.z<.62?n(s,e(4866640),T):n(l,o,.35+T*.8),mask:w=>w.z>.7&&Math.abs(w.y)<.5?.2:1}),0,0,0),u(M,Dn({r:.024,s:[1.05,.85,1.1],tufts:36,amp:.022,sharp:35,droop:1.1,seed:9,color:(w,T)=>n(a,o,.4+T),mask:w=>w.y>.3?.2:1}),0,-.022,.052),h(M,new Ht(.0085,16,12),new te({color:789004,roughness:.3}),0,-.012,.078,{s:[1.3,.9,1]}),this.eyes=[];for(const w of[-1,1]){const T=h(M,new Ht(.0092,18,14),new En({color:3807754,roughness:.05,clearcoat:1}),w*.023,.013,.049);h(T,new Ht(.0022,8,6),new Vn({color:16777215}),.003,.004,.008),this.eyes.push(T)}h(M,new Ht(.016,14,10),new te({color:3806232,roughness:.6}),0,-.042,.062,{s:[1.2,.55,.7]}),this.tongue=h(M,new kn(.01,.014,4,10),new te({color:15232390,roughness:.35}),0,-.054,.07,{rx:.5,s:[1.1,1,.45]}),this.ears=[];for(const w of[-1,1]){const T=new Zt;T.position.set(w*.032,.045,-.008),M.add(T);const y=new ki(.026,.072,16,4),_=y.attributes.position;for(let R=0;R<_.count;R++){const I=Math.atan2(_.getX(R),_.getZ(R)),N=1+.25*Math.max(0,Math.sin(I*7))*(_.getY(R)<.02?1:.4);_.setX(R,_.getX(R)*N)}y.computeVertexNormals(),h(T,y,new En({color:11037234,map:Dn.tex,roughness:.8,sheen:.5,sheenColor:16769216}),0,.036,0,{rz:-w*.28,s:[1,1,.4]}),h(T,new ki(.012,.04,12),new te({color:12087402,roughness:.7}),-w*.002,.028,.007,{rz:-w*.28,s:[1,1,.25]}),this.ears.push(T)}this.legs=[];for(const[w,T]of[[-.04,.095],[.04,.095],[-.04,-.095],[.04,-.095]]){const y=new Zt;y.position.set(w,.13,T),t.add(y),h(y,new Je(.014,.012,.12,12),c,0,-.06,0),u(y,Dn({r:.018,s:[1,3,1],tufts:24,amp:.012,sharp:30,droop:.6,seed:11+this.legs.length,color:(_,R)=>n(a,o,.2+R)}),0,-.07,0),h(y,new Ht(.018,12,10),new te({color:14197862,roughness:.85}),0,-.123,.008,{s:[1,.65,1.3]}),this.legs.push(y)}const S=this.tail=new Zt;S.position.set(0,.05,-.12),f.add(S),u(S,Dn({r:.016,s:[1,2.6,1],tufts:20,amp:.014,sharp:30,droop:.2,seed:13,color:(w,T)=>n(s,r,T)}),0,.04,0),S.rotation.x=-.5;const x=document.createElement("canvas");x.width=x.height=64;const A=x.getContext("2d");A.fillStyle="#fbbf24",A.beginPath(),A.arc(32,32,28,0,7),A.fill(),A.strokeStyle="#fff",A.lineWidth=4,A.stroke(),A.fillStyle="#1a1030",A.font="bold 40px Fredoka,sans-serif",A.textAlign="center",A.fillText("!",32,46);const b=new An(x);b.colorSpace=be,this.alert=new lu(new Pl({map:b,depthTest:!1})),this.alert.scale.set(.28,.28,1),this.alert.position.y=.65,this.alert.visible=!1,this.alert.renderOrder=10,t.add(this.alert),t.userData.isChar=!0,t.traverse(w=>{w.isMesh&&(w.castShadow=!0)}),t.scale.setScalar(1.35),this.name="ROCKY",this.color="#c98a4b",this.vel=new L,this.speed=0,this.phase=0,this.t=0,this.state="follow",this.stateT=0,this.idleT=3,this.wag=1,this.goal=null,this.onArrive=null,this.mode="follow",this.barkT=0,this.hopY=0,this.radius=.22}get headY(){return .5}speaker(){return{name:"🐾 ROCKY",color:"#c98a4b",model:this.root,headY:.38,dist:.75,portraitRot:0}}setAlert(t){this.alert.visible=t}bark(){this.barkT=.5,ie.sfxPlay("bark"),this.wag=2}sit(t=3){this.state="sit",this.stateT=t}goTo(t){return new Promise(e=>{this.goal=t.clone(),this.onArrive=e,this.mode="goto",this.gotoT=0})}follow(){this.mode="follow",this.goal=null}stay(){this.mode="stay"}update(t,e,n){this.t+=t;const s=this.root.position;let r=null,a=3;const o=e.root.position;if(this.mode==="goto"&&this.goal){if(r=this.goal,a=5,this.gotoT=(this.gotoT||0)+t,this.gotoT>5&&s.copy(this.goal),s.distanceTo(this.goal)<.35){this.mode="stay";const c=this.onArrive;this.onArrive=null,this.goal=null,this.state="sniff",this.stateT=1.5,c&&c()}}else if(this.mode==="follow"){const c=s.distanceTo(o);if(c>14&&s.copy(o).add(new L(Math.sin(e.root.rotation.y+Math.PI),0,Math.cos(e.root.rotation.y+Math.PI)).multiplyScalar(1)),c>1.6){const h=new L(Math.sin(e.root.rotation.y),0,Math.cos(e.root.rotation.y)).multiplyScalar(-1),u=new L(Math.cos(e.root.rotation.y),0,-Math.sin(e.root.rotation.y)).multiplyScalar(.6);r=o.clone().add(h).add(u),a=fi(c*1.8,2.4,Math.max(3.5,e.moveSpeed+1.6))}}let l=0;if(r&&this.state!=="sitlock"){const c=r.clone().sub(s);c.y=0;const h=c.length();h>.05&&(c.normalize(),l=Math.min(a,h*4),s.addScaledVector(c,l*t),this.root.rotation.y=ga(this.root.rotation.y,Math.atan2(c.x,c.z),10,t),(this.state==="sit"||this.state==="sniff"||this.state==="sleep")&&(this.state="follow"))}else if(this.mode!=="stay"||this.state==="follow"){const c=o.x-s.x,h=o.z-s.z;Math.hypot(c,h)>.3&&(this.root.rotation.y=ga(this.root.rotation.y,Math.atan2(c,h),4,t))}if(n&&n.collide(s,this.radius),s.y=n?n.groundAt(s.x,s.z):0,this.speed=oe(this.speed,l,10,t),l<.1&&(this.idleT-=t,this.idleT<0&&this.state!=="sleep")){const c=Math.random();this.state=c<.35?"sit":c<.65?"sniff":c<.8?"wag":"barkidle",this.stateT=je(1.5,4),this.idleT=je(4,8),this.state==="barkidle"&&(this.bark(),this.state="wag")}this.stateT>0&&(this.stateT-=t,this.stateT<=0&&this.state!=="sleep"&&(this.state="follow")),this.animate(t)}animate(t){const e=this.speed;this.phase+=t*(6+e*5);const n=fi(e/3,0,1)*.8;this.legs.forEach((l,c)=>{l.rotation.x=Math.sin(this.phase+(c===0||c===3?0:Math.PI))*n});let s=0,r=0,a=.2+Math.abs(Math.sin(this.phase))*.03*n;const o=this.state;o==="sit"&&e<.1?(s=-.45,a=.17,this.legs[2].rotation.x=this.legs[3].rotation.x=-1.2,this.legs[2].position.y=this.legs[3].position.y=.08):this.legs[2].position.y=this.legs[3].position.y=.13,o==="sniff"&&e<.1&&(r=.55,s=.15,this.head.position.z=.15+Math.sin(this.t*20)*.004),o==="sleep"?(s=0,a=.1,r=.3,this.legs.forEach(l=>l.rotation.x=1.4),this.eyes.forEach(l=>l.scale.y=.15)):this.eyes.forEach(l=>l.scale.y=Math.sin(this.t*.7)>.985?.15:1),this.barkT>0&&(this.barkT-=t,a+=Math.sin((.5-this.barkT)*12)*.05,r=-.3),this.body.rotation.x=oe(this.body.rotation.x,s,10,t),this.body.position.y=oe(this.body.position.y,a,14,t),this.head.rotation.x=oe(this.head.rotation.x,r,10,t),this.head.rotation.z=Math.sin(this.t*1.3)*.12,this.wag=oe(this.wag,o==="sleep"?0:e>.5?1.2:1,2,t),this.tail.rotation.z=Math.sin(this.t*18)*.6*this.wag,this.ears.forEach((l,c)=>l.rotation.z=Math.sin(this.t*3+c)*.08+(e>2?c?-.25:.25:0)),this.tongue.scale.y=1+Math.sin(this.t*10)*.15*(e>1?1:.4),this.alert.position.y=.65+Math.sin(this.t*5)*.04}}const vo={room:()=>_i(()=>import("./room-fWZTRqWB.js"),__vite__mapDeps([0,1]),import.meta.url),nexus:()=>_i(()=>import("./nexus-DQNQ2f2b.js"),__vite__mapDeps([2,1,3,4]),import.meta.url),stitch:()=>_i(()=>import("./stitch-0ejKs6W3.js"),__vite__mapDeps([5,1,3]),import.meta.url),mafalda:()=>_i(()=>import("./mafalda-Da5MHZx9.js"),__vite__mapDeps([6,1,3]),import.meta.url),konoha:()=>_i(()=>import("./konoha-D3P7eBFd.js"),__vite__mapDeps([7,1,4,3]),import.meta.url),spidey:()=>_i(()=>import("./spidey-DjGgonpW.js"),__vite__mapDeps([8,1,3]),import.meta.url),garden:()=>_i(()=>import("./garden-BRsPyDVF.js"),__vite__mapDeps([9,1]),import.meta.url)},Wt=i=>document.getElementById(i);class Dv{constructor(){Te.load(),this.quality=Te.data.settings.quality;const t=this.renderer=new ru({antialias:this.quality==="high",powerPreference:"high-performance"});t.setPixelRatio(Math.min(devicePixelRatio,this.quality==="high"?2:1.25)),t.setSize(innerWidth,innerHeight),t.shadowMap.enabled=!0,t.shadowMap.type=Th,t.outputColorSpace=be,t.toneMapping=ml,t.toneMappingExposure=.92,Wt("app").appendChild(t.domElement),this.camera=new Ze(32,innerWidth/innerHeight,.3,700),this.rig=new Ox(this.camera),this.post=new Qx(t,this.camera,this.quality),addEventListener("wheel",s=>{this.mode==="play"&&!this.paused&&this.rig.zoom(s.deltaY)},{passive:!0}),this.input=new Tx,this.ui=new Cx(this.input),this.player=new Pv,this.dog=new Lv;const e=new Image;e.onload=()=>this.ui.portraits.cache.delete("conny"),e.src="./conny.webp",this.ui.registerSpeaker("conny",{name:"CONNY",color:"#8b5cf6",anim:!0,draw:s=>{e.complete&&e.naturalWidth&&s.drawImage(e,380,60,540,540,0,0,s.canvas.width,s.canvas.height)}});const n=new Image;n.onload=()=>this.ui.portraits.cache.delete("dog"),n.src="./rocky.webp",this.ui.registerSpeaker("dog",{name:this.dog.speaker().name,color:this.dog.speaker().color,anim:!0,draw:s=>{n.complete&&n.naturalWidth&&s.drawImage(n,330,60,650,650,0,0,s.canvas.width,s.canvas.height)}}),this.world=null,this.mode="menu",this.busy=0,this.t=0,this.clock=new Au,this.applySettings(),addEventListener("resize",()=>this.resize()),this.bindMenus(),this.map=new tv(this),this.loop=this.loop.bind(this),requestAnimationFrame(this.loop)}resize(){this.renderer.setSize(innerWidth,innerHeight),this.camera.aspect=innerWidth/innerHeight,this.camera.fov=innerWidth<innerHeight?46:32,this.camera.updateProjectionMatrix(),this.post&&this.post.setSize(innerWidth,innerHeight)}applySettings(){const t=Te.data.settings;ie.setVolumes(t.music,t.sfx),this.rig.sens=t.sens,this.rig.autoFollow=t.autoCam!==!1,this.resize()}bindMenus(){const t=(r,a)=>Wt(r).classList.toggle("hidden",!a),e=()=>ie.init();addEventListener("pointerdown",e),addEventListener("keydown",e),Wt("bNew").onclick=async()=>{ie.init(),ie.sfxPlay("click"),!(Te.data.started&&!confirm("¿Comenzar una nueva partida? Se borrará el progreso actual."))&&(Te.reset(),this.ui.refreshFrags(),t("menu",!1),this.start("room",{tutorial:!0}))},Wt("bCont").onclick=()=>{ie.init(),ie.sfxPlay("click"),t("menu",!1);let r=Te.data.stage;r==="collapse"&&(r="nexus"),r==="done"&&(r="garden"),Te.hasFragment(r)&&(r="nexus"),this.start(r)};const n=r=>{ie.sfxPlay("click"),this.optFrom=r,t(r,!1),t("options",!0);const a=Te.data.settings;Wt("oMusic").value=a.music,Wt("oSfx").value=a.sfx,Wt("oSens").value=a.sens,Wt("oQual").value=a.quality,Wt("oAuto").checked=a.autoCam!==!1};Wt("bOpt").onclick=()=>n("menu"),Wt("pOpt").onclick=()=>n("pause");const s=()=>{const r=Te.data.settings;r.music=+Wt("oMusic").value,r.sfx=+Wt("oSfx").value,r.sens=+Wt("oSens").value,r.autoCam=Wt("oAuto").checked;const a=Wt("oQual").value,o=a!==r.quality;r.quality=a,Te.write(),this.applySettings(),o&&this.ui.toast("La calidad se aplicará al recargar la página")};["oMusic","oSfx","oSens","oQual"].forEach(r=>Wt(r).oninput=s),Wt("oAuto").onchange=s,Wt("oBack").onclick=()=>{ie.sfxPlay("click"),t("options",!1),t(this.optFrom,!0)},Wt("oReset").onclick=()=>{confirm("¿Borrar todo el progreso?")&&(Te.reset(),this.ui.refreshFrags(),this.ui.toast("Progreso reiniciado"),this.refreshMenu())},Wt("pResume").onclick=()=>this.pause(!1),Wt("pMenu").onclick=()=>{this.pause(!1),this.toMenu()},Yu(),Wt("hPause").onclick=()=>this.pause(!0),this.refreshMenu()}refreshMenu(){Wt("bCont").disabled=!Te.data.started,$u()}async boot(){const t=Wt("lfill"),e=Wt("ltext"),n=["Calibrando portales...","Despertando a Rocky...","Sincronizando universos...","Listo"];for(let s=0;s<n.length;s++)e.textContent=n[s],t.style.width=(s+1)/n.length*100+"%",await gs(280);try{await document.fonts.ready}catch{}vo.room(),vo.nexus(),Wt("loading").classList.add("hidden"),Wt("menu").classList.remove("hidden"),await this.ui.fade(!1),ie.play("menu")}async toMenu(){await this.ui.fade(!0),this.world&&(this.world.dispose(),this.world=null),this.gen=(this.gen||0)+1,this.mode="menu",this.busy=0,this.ui.showHUD(!1),this.ui.close(),this.input.showTouch(!1),Wt("mg").classList.add("hidden"),Wt("mg").innerHTML="",Wt("ending").classList.add("hidden"),this.refreshMenu(),Wt("menu").classList.remove("hidden"),ie.play("menu"),await this.ui.fade(!1)}pause(t){t&&this.mode!=="play"||(this.paused=t,Wt("pause").classList.toggle("hidden",!t),ie.sfxPlay("click"))}async start(t,e={}){this.mode="play",await this.go(t,{fromMenu:!0,...e})}async go(t,e={}){var a,o,l,c;this.busy=1,this.gen=(this.gen||0)+1,this.ui.prompt(null),await this.ui.fade(!0,!!e.white),this.ui.close(),Wt("loading").classList.remove("hidden"),Wt("lfill").style.width="30%",Wt("ltext").textContent="Viajando...",this.world&&(this.world.dispose(),this.world=null);const n=await vo[t]();Wt("lfill").style.width="70%",Du();const s=new n.default(this,e);if(await s.build(),s.lightPool=Iu(s.scene,s.poolSize||(t==="nexus"?10:2)),!this.envTex){const h=new al(this.renderer);this.envTex=h.fromScene(new Ex,.04).texture,h.dispose()}s.scene.environment=this.envTex,s.scene.environmentIntensity=s.envIntensity??.35,s.scene.add(this.player.root,this.dog.root);const r=s.spawn;this.player.root.position.set(r.x,0,r.z),this.player.root.rotation.y=r.rot,this.player.vel.set(0,0,0),this.player.auto=null,this.dog.root.position.set(r.x+Math.sin(r.rot+2.4)*1.2,0,r.z+Math.cos(r.rot+2.4)*1.2),this.dog.follow(),this.dog.setAlert(!1),this.dog.state="follow",this.world=s,this.dogHint=null,this.map.toggle(!1),s.mapName=s.mapName||{room:"TU HABITACIÓN",nexus:"NEXUS",garden:"UN LINDO JARDÍN"}[t]||((a=di[t])==null?void 0:a.name),t==="room"&&(s.noMap=!0),this.rig.release(),this.rig.setView(s.view||{}),(l=(o=this.post).setLook)==null||l.call(o,s.look||{}),this.rig.snap(this.player.root.position,r.rot+Math.PI+(((c=s.view)==null?void 0:c.diag)??Math.PI/4)),s.saveStage&&Te.setStage(s.saveStage),dl(s.scene,s.lightPool,this.player.root.position),await this.warm(s),Wt("lfill").style.width="100%",Wt("loading").classList.add("hidden"),this.ui.showHUD(!0),this.ui.refreshFrags(),this.input.showTouch(!0),ie.play(s.music),this.ui.objective(s.objectiveText||""),this.ui.refs(s.refsText?s.refsText():""),this.player.syncOutfit(Te.data),Te.data.lei&&this.player.addLei(),Te.data.bow&&this.player.addBow(),Te.data.vest&&this.player.addVest(),Te.data.gloves&&this.player.addGloves(),Wt("tWeb").classList.toggle("hidden",!Te.data.gloves),await this.ui.fade(!1,!!e.white,700),e.tutorial&&(this.helpShown=!0,await Xu(this.input.touch)),this.busy=0,this.showHelp(),s.enter()}async warm(t){this.warming=!0;const e=this.renderer,n=Wt("lfill");try{const a=(t.preload||[]).map(h=>{const u=Fu(h);return u.root.position.y=-60,t.scene.add(u.root),u});t._keep=a;const o=new Zt,l=new Set;t.scene.traverse(h=>{if(!h.isMesh||h.isInstancedMesh||h.isSkinnedMesh||Array.isArray(h.material)||h.material.transparent||h.material.isShaderMaterial||h===t.skyMesh)return;const u=h.material.uuid+h.receiveShadow;if(l.has(u))return;l.add(u);const f=new Bt(h.geometry,Ru(h.material));f.receiveShadow=h.receiveShadow,o.add(f)}),t.scene.add(o),e.setRenderTarget(this.post.composer.renderTarget1);const c=e.compileAsync(t.scene,this.camera);e.setRenderTarget(null),await Promise.race([c,gs(25e3)]),t.scene.remove(o)}catch(a){console.warn("compilar",a),e.setRenderTarget(null)}n.style.width="88%";const s=document.createElement("canvas");s.width=s.height=128;for(const a of t.npcs||[]){const o=this.ui.speakers[a.id];if(o!=null&&o.model){try{this.ui.portraits.draw(a.id,o,s)}catch{}await gs(0)}}const r=(t.npcs||[]).filter(a=>!a.root.visible);for(const a of r)a.root.visible=!0;try{this.post.render(t.scene)}finally{for(const a of r)a.root.visible=!1;for(const a of t._keep||[])t.scene.remove(a.root);this.warming=!1}}async cut(t){const e=this.gen;this.busy++,this.ui.prompt(null);try{return await t()}finally{e===this.gen&&(this.busy=Math.max(0,this.busy-1),this.rig.release())}}async minigame(t,e={}){const n=this.gen;this.busy++,this.ui.prompt(null),this.input.showTouch(!1),ie.play(ie.hasTheme(this.world.music)?this.world.music:"minigame");try{return await new t(this,e).run()}finally{n===this.gen&&(ie.play(this.world.music),this.input.showTouch(!0),this.busy=Math.max(0,this.busy-1))}}talk(t){return this.ui.talk(t)}canMove(){return this.mode==="play"&&!this.busy&&!this.paused&&!this.ui.talking&&!this.map.open}showHelp(){if(this.helpShown)return;this.helpShown=!0;const t=Wt("help"),e=this.input.touch;t.innerHTML="<h4>CÓMO JUGAR</h4>"+(e?'<div class="k">🕹️ Joystick: moverte</div><div class="k"><kbd>E</kbd> interactuar / hablar</div><div class="k">🏃 correr</div><div class="k">🗺️ mapa</div><div class="k">☝️ desliza: girar cámara</div>':'<div class="k"><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> moverte</div><div class="k"><kbd>E</kbd> interactuar / hablar</div><div class="k"><kbd>SHIFT</kbd> correr</div><div class="k"><kbd>M</kbd> mapa</div><div class="k">🖱️ arrastra: girar cámara · rueda: zoom</div>'),t.classList.remove("hidden","fade");const n=this.player.root.position.clone(),s=performance.now(),r=setInterval(()=>{(this.player.root.position.distanceTo(n)>4&&performance.now()-s>4e3||performance.now()-s>14e3)&&(clearInterval(r),t.classList.add("fade"),setTimeout(()=>t.classList.add("hidden"),700))},300)}async banner(t){const e=di[t];ie.sfxPlay("fanfare"),await this.ui.banner("UNIVERSO",e.name,e.sub)}autoQuality(t,e){var r;const n=this.aq||(this.aq={ema:16,slow:0,level:0,world:null,settle:0});if(e!==n.world&&(n.world=e,n.settle=2.5,n.slow=0),document.hidden||!e||this.paused||t>.5)return;if(n.settle>0){n.settle-=t;return}if(n.ema+=(t*1e3-n.ema)*.05,n.slow=n.ema>21?n.slow+t:Math.max(0,n.slow-t*.5),n.slow<3||n.level>=3)return;n.level++,n.slow=0,n.ema=16;const s=this.renderer;if(n.level===1&&((r=this.post.ao)!=null&&r.enabled))this.post.ao.enabled=!1;else if(n.level<=2){const a=s.getPixelRatio();s.setPixelRatio(a>1?1:.85),this.post.composer.setPixelRatio(s.getPixelRatio()),this.post.setSize(innerWidth,innerHeight)}else n.level===3&&this.post.bloom&&(this.post.bloom.enabled=!1);console.info("[calidad] ajuste automático nivel",n.level)}loop(){requestAnimationFrame(this.loop);const t=this.clock.getDelta(),e=Math.min(t,.05);this.t+=e;const n=this.warming?null:this.world;if(this.autoQuality(t,n),this.input.consume("pause")&&this.mode==="play"&&(this.map.open?this.map.toggle(!1):this.pause(!this.paused)),n&&this.mode==="play"&&this.map.update(e),n&&!this.paused){n.update(e),dl(n.scene,n.lightPool,this.player.root.position);const r=this.canMove();this.player.update(e,this.input,this.rig.yaw,n,r),this.dog.update(e,this.player,n),this.rig.update(e,this.player,n,r||this.mode==="play"?this.input:null,this.t),this.ui.update(e),this.handleInteract(r),this.input.consume("web")&&r&&Te.data.gloves&&this.shootWeb();const a=this.mgEl||(this.mgEl=Wt("mg"));(!(!a.classList.contains("hidden")&&!a.classList.contains("jutsu"))||(this.mgFrame=(this.mgFrame||0)+1)%4===0)&&this.post.render(n.scene,e,!!this.rig.override)}else n&&this.paused?this.post.render(n.scene,e):this.ui.update(e);this.input.endFrame();const s=this.renderer.shadowMap;s.autoUpdate=!n||this.warming,!s.autoUpdate&&(this.shF=(this.shF||0)+1)%2===0&&(s.needsUpdate=!0)}handleInteract(t){const e=this.world;if(!t){this.input.consume("interact");return}let n=e.nearestInteract();const s=this.player.root.position,r=this.dog.root.position,a=Math.hypot(s.x-r.x,s.z-r.z);if(this.dogHint&&a<1.8?n={label:this.dogHint.label||"🐾 ¿Qué encontraste?",fn:this.dogHint.fn,dogHint:!0}:!n&&a<1.1&&!e.noPet&&(n={label:"🐾 Acariciar a Rocky",fn:()=>this.pet()}),this.ui.prompt(n?n.label:null),n&&this.input.consume("interact")){n.dogHint&&(this.dogHint=null,this.dog.setAlert(!1)),this.busy++,this.ui.prompt(null),ie.sfxPlay("interact");const o=this.gen,l=e.progressSig();n.dogHint||(n.used=!0),Promise.resolve(n.fn(n)).then(()=>{if(n.dogHint||this.world!==e)return;const c=e.progressSig();c!==l?(n.advanced=!0,n.doneSig=null):n.doneSig=c}).catch(c=>console.error(c)).finally(()=>{o===this.gen&&(this.busy=Math.max(0,this.busy-1),this.rig.release())})}}shootWeb(){var m,p;const t=performance.now();if(t<(this.webCd||0))return;this.webCd=t+380;const e=this.world,n=this.player,s=n.root.rotation.y;n.h.play("point",.4),ie.sfxPlay("web");const r=new L(Math.sin(s),0,Math.cos(s)),a=n.root.position.clone().add(new L(0,1.25,0)).addScaledVector(r,.35),o=r.clone().setY(.28).normalize(),l=new Cu(a,o,0,15),c=((m=e.blockers)!=null&&m.length?l.intersectObjects(e.blockers,!1):[])[0],h=c?c.point.clone():a.clone().addScaledVector(o,13),u=new ye().setFromPoints([a,a]),f=new Vg(u,new cu({color:16777215,transparent:!0}));e.scene.add(f);let d=null;const g=t,v=()=>{var x;if(this.world!==e)return;const M=(performance.now()-g)/1e3,S=Math.min(1,M/.14);if(u.setFromPoints([a,a.clone().lerp(h,S)]),S>=1&&c&&!d){this.webTex||(this.webTex=(()=>{const b=document.createElement("canvas");b.width=b.height=64;const w=b.getContext("2d");w.strokeStyle="#fff",w.lineWidth=2;for(let T=0;T<8;T++)w.beginPath(),w.moveTo(32,32),w.lineTo(32+Math.cos(T*.785)*30,32+Math.sin(T*.785)*30),w.stroke();for(const T of[10,18,26])w.beginPath(),w.arc(32,32,T,0,7),w.stroke();return new An(b)})()),d=new Bt(new Hi(.9,.9),new Vn({map:this.webTex,transparent:!0,depthWrite:!1}));const A=c.face?c.face.normal.clone().transformDirection(c.object.matrixWorld):o.clone().negate();d.position.copy(h).addScaledVector(A,.03),d.lookAt(h.clone().add(A)),e.scene.add(d),(x=e.fx)==null||x.emit(h,10,{color:16777215,speed:1.5})}M>.7&&(f.material.opacity=Math.max(0,1-(M-.7)/.4)),d&&M>6&&(d.material.opacity=Math.max(0,1-(M-6)/1.5)),M<7.5?requestAnimationFrame(v):(e.scene.remove(f),u.dispose(),d&&(e.scene.remove(d),d.geometry.dispose()))};requestAnimationFrame(v),(p=e.onWeb)==null||p.call(e,h,!!c)}setDogHint(t,e){this.dogHint={label:t,fn:e},this.dog.setAlert(!0),this.dog.bark()}clearDogHint(){this.dogHint=null,this.dog.setAlert(!1)}async pet(){this.player.faceTo(this.dog.root.position),this.player.h.play("interact",.8),this.dog.bark(),this.world.fx.emit(this.dog.root.position.clone().add(new L(0,.6,0)),10,{color:16739229,speed:1,up:1.5,life:1}),await gs(700)}}document.getElementById("fade").style.opacity=0;const Ou=new Dv;window.__game=Ou;Ou.boot();export{wh as $,er as A,Ol as B,gt as C,wx as D,L as E,ye as F,Zt as G,yx as H,Pe as I,Ae as J,Hg as K,lu as L,En as M,Pl as N,Bt as O,Tu as P,An as Q,wu as R,Iv as S,or as T,be as U,tt as V,te as W,Ht as X,ze as Y,Be as Z,pa as _,ie as a,di as a0,rv as a1,Te as a2,Uv as a3,je as a4,Vg as a5,cu as a6,kv as a7,Bv as a8,bu as a9,Fv as aA,vu as aa,Eu as ab,ge as ac,zg as ad,xu as ae,Su as af,Gt as ag,kn as ah,Nx as ai,Nv as aj,Tn as ak,Rv as al,wn as am,ov as an,Rl as ao,ev as ap,au as aq,ee as ar,zi as as,av as at,Fu as au,zv as av,_i as aw,ki as ax,zn as ay,lr as az,Lx as b,Hi as c,F as d,lv as e,ma as f,Vn as g,Ul as h,ke as i,Re as j,en as k,Fe as l,xv as m,Ue as n,hh as o,Ov as p,ds as q,Mn as r,qe as s,$e as t,fe as u,$ as v,ir as w,Je as x,gs as y,sv as z};
