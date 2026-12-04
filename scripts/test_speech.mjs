import assert from 'node:assert/strict';
import test from 'node:test';
import {createSpeech,speechChunks} from '../site/speech.js';

const narration=['化城寺',...Array(5).fill('这是游览时可以留意的一段介绍'.repeat(5))].join('。')+'。';

function fixture(){
 const win=new EventTarget();
 win.document=new EventTarget();
 win.SpeechSynthesisUtterance=class {constructor(text){this.text=text;}};
 const spoken=[],states=[],timers=new Map();
 let voices=[],cancelled=0,id=0;
 win.setTimeout=(fn,delay)=>{timers.set(++id,{fn,delay});return id;};
 win.clearTimeout=id=>timers.delete(id);
 win.speechSynthesis=Object.assign(new EventTarget(),{
  getVoices:()=>voices,speak:u=>spoken.push(u),cancel:()=>{cancelled++;}
 });
 const speech=createSpeech({win,onState:on=>states.push(on)});
 return {win,speech,spoken,states,timers,get cancelled(){return cancelled;},
  loadVoices(value){voices=value;win.speechSynthesis.dispatchEvent(new Event('voiceschanged'));}};
}

test('keeps the place name and narration together and bounds every chunk',()=>{
 const chunks=speechChunks(narration);
 assert(chunks[0].startsWith('化城寺'));
 assert(chunks[0].length>=50);
 assert(chunks.length>1&&chunks.every(s=>s.length<=160));
 assert.equal(chunks.join(''),narration);
 assert.deepEqual(speechChunks('化城寺。'),['化城寺。']);
 assert.deepEqual(speechChunks(' '),[]);
 const punctuated=speechChunks(('这是第一句。'.repeat(21)+'这是第二句！'.repeat(10)));
 assert.match(punctuated[0],/[。！]$/);
});

test('keeps an interior space at a punctuation-free chunk boundary',()=>{
 const text='山'.repeat(149)+' '+'路'.repeat(40);
 assert.equal(speechChunks(text).join(''),text);
});

test('speaks one chunk per completion and picks up asynchronously loaded Mandarin voices',()=>{
 const f=fixture();
 f.speech.play(narration);
 assert.equal(f.spoken.length,1);
 assert.equal(f.spoken[0].lang,'zh-CN');
 const mandarin={lang:'zh-CN'};
 f.loadVoices([{lang:'en-US'},mandarin]);
 f.spoken[0].onend();
 assert.equal(f.spoken.length,2);
 assert.equal(f.spoken[1].voice,mandarin);
 for(let i=1;i<f.spoken.length;i++)f.spoken[i].onend();
 assert.deepEqual(f.states,[true,false]);
 assert.equal(f.timers.size,0);
 assert.equal(f.cancelled,0);
});

test('watchdog cancels a stalled request and ignores stale engine callbacks',()=>{
 const f=fixture();
 f.speech.play(narration);
 const [{fn,delay}]=f.timers.values();
 assert(delay>=12000&&delay<=45000);
 fn();
 f.spoken[0].onend();
 f.spoken[0].onerror();
 assert.deepEqual(f.states,[true,false]);
 assert.equal(f.timers.size,0);
 assert.equal(f.cancelled,1);
 assert.equal(f.spoken.length,1);
});

test('cancels on pagehide, hidden visibility, and engine errors',()=>{
 const f=fixture();
 f.speech.play(narration);
 f.win.dispatchEvent(new Event('pagehide'));
 f.speech.play(narration);
 f.win.document.hidden=false;
 f.win.document.dispatchEvent(new Event('visibilitychange'));
 assert.equal(f.cancelled,1);
 f.win.document.hidden=true;
 f.win.document.dispatchEvent(new Event('visibilitychange'));
 f.speech.play(narration);
 f.spoken.at(-1).onerror();
 assert.equal(f.cancelled,3);
 assert.deepEqual(f.states,[true,false,true,false,true,false]);
 assert.equal(f.timers.size,0);
});
