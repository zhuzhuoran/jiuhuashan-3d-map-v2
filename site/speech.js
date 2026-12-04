// Keep each request short enough for mobile speech engines, preserving sentence endings where possible.
export function speechChunks(text) {
 const chars=Array.from(text.trim());
 const chunks=[];
 let start=0;
 while(chars.length-start>160){
  let end=start+150;
  for(let i=end-1;i>=start+89;i--){
   if(/[。！？!?；;\n]/.test(chars[i]) || chars[i]==='.'&&/\s/.test(chars[i+1])){
    end=i+1;
    break;
   }
  }
  chunks.push(chars.slice(start,end).join(''));
  start=end;
 }
 if(start<chars.length)chunks.push(chars.slice(start).join(''));
 return chunks;
}

export function createSpeech({onState, win=window}) {
 const supported=()=>!!win.speechSynthesis&&typeof win.SpeechSynthesisUtterance==='function';
 let current=null;
 function finish(cancel){
  if(!current)return;
  const {timer,refreshVoice,synth}=current;
  current=null;
  win.clearTimeout(timer);
  synth.removeEventListener?.('voiceschanged',refreshVoice);
  if(cancel){try{synth.cancel();}catch{}}
  onState(false);
 }
 const stop=()=>finish(true);
 function play(text){
  if(!supported())return;
  stop();
  const chunks=speechChunks(text);
  if(!chunks.length)return;
  const synth=win.speechSynthesis,run={index:0,timer:null,voice:null,refreshVoice,synth};
  current=run;
  function refreshVoice(){
   const voices=synth.getVoices();
   run.voice=voices.find(v=>/^zh[-_]CN$/i.test(v.lang))||voices.find(v=>/^zh(?:[-_]|$)/i.test(v.lang));
   return voices.length;
  }
  function next(){
   if(current!==run)return;
   const chunk=chunks[run.index++];
   if(!chunk){finish(false);return;}
   const u=new win.SpeechSynthesisUtterance(chunk);
   run.utterance=u; // Keep a reference until the engine completes this chunk.
   u.lang='zh-CN';
   u.rate=.95;
   if(run.voice)u.voice=run.voice;
   u.onend=()=>{
    if(current!==run||run.utterance!==u)return;
    win.clearTimeout(run.timer);
    next();
   };
   u.onerror=()=>{if(current===run&&run.utterance===u)stop();};
   run.timer=win.setTimeout(stop,Math.min(45000,Math.max(12000,chunk.length*420)));
   try{synth.speak(u);}catch{stop();}
  }
  try{
   if(!refreshVoice())synth.addEventListener?.('voiceschanged',refreshVoice,{once:true});
   onState(true);
   next(); // Speak the first chunk inside the user's tap, even if voices are still loading.
  }catch{stop();}
 }
 win.addEventListener('pagehide',stop);
 win.document.addEventListener('visibilitychange',()=>{if(win.document.hidden)stop();});
 return {get supported(){return supported();},play,stop};
}
