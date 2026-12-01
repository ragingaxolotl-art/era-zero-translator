// DBA_PLAYWRIGHT=/path/to/index.mjs DBA_CHROME=/path/to/chrome node tools/check_continuing_states_browser.mjs URL REPORT
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import {decodeStoryMidi} from '../pages/story_music.mjs';
import {expandChordMidi} from '../pages/compact_chords.mjs';
import {notesFromMidi} from '../pages/performance_codec.mjs';
const [site,output]=process.argv.slice(2);if(!site||!output)throw Error('Supply site URL and report path.');
const {chromium}=await import(process.env.DBA_PLAYWRIGHT?pathToFileURL(process.env.DBA_PLAYWRIGHT):'playwright');
const authority=JSON.parse(await fs.readFile(new URL('../pages/data/index.json',import.meta.url)));
const continued='The same state continues',duty='A rule, duty or commitment';
const stay='CMP:ec3a1fad0ed828279e948372',happy='CMP:c58b38d03fab27880ac3e1f0',thirsty='CMP:60cd46250d183e3105b7250a',hungry='CMP:748be1f0ce7ceb2963716292',tired='CMP:3c13b9c619d95f1c40ea5da5',closed='CMP:82a697e83c845e4a7b38b53e';
const cases=[
 {text:'Nora is still happy.',predicate:stay,condition:happy,state:1,scopes:[],choices:[continued]},
 {text:'The hatch was still closed. [0]',predicate:stay,condition:closed,state:0,scopes:['time_before_speech'],choices:[continued]},
 {text:'We might still be thirsty. [2]',predicate:stay,condition:thirsty,state:2,scopes:['modality_possible'],choices:[continued],deictic:true,plural:true},
 {text:'The record is still stored.',predicate:stay,condition:'DAT:000',state:1,scopes:[],choices:[continued]},
 {text:'The box is still heavy.',predicate:stay,condition:{contextual_norm:'heavy'},state:1,scopes:[],choices:[continued,'heavy (mass, relative to the local standard)']},
 {text:'Is the child still hungry?',predicate:stay,condition:hungry,state:1,scopes:[],act:'question',choices:[continued]},
 {text:'Nora might still be happy tomorrow.',predicate:stay,condition:happy,state:1,scopes:['modality_possible','time_next_day'],choices:[continued,'When the action or state happens']},
 {text:'Every worker is still tired.',predicate:stay,condition:tired,state:1,scopes:[],q:'all',choices:[continued]},
 {text:'The tired child must still be happy.',predicate:stay,condition:happy,state:1,scopes:['modality_obligated'],properties:[[tired]],choices:[continued,duty]},
 {text:'Nora is still happy. They are still tired.',predicate:stay,condition:happy,state:1,scopes:[],choices:[continued,continued],second:true}
];
const report={timestamp:new Date().toISOString(),site,layouts:[],downloads:[],choices:[],unsupported:[],keyboard:[],staleCleared:[],queueCleared:[]};
const browser=await chromium.launch({headless:true,...(process.env.DBA_CHROME?{executablePath:process.env.DBA_CHROME}:{})});
const add=page=>page.getByRole('button',{name:'Add to song',exact:true}).filter({visible:true});
async function translate(page,text){
 await page.locator('#sourceInput').fill(text);assert.equal(await add(page).count(),0);
 await page.locator('#analyzeButton').click();await page.waitForFunction(()=>!document.getElementById('analyzeButton').disabled);
}
async function layout(page,width){
 const bounds=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,controls:[...document.querySelectorAll('#candidateList input,#candidateList select,#candidateList button')].filter(e=>e.getClientRects().length).map(e=>({label:e.textContent,left:e.getBoundingClientRect().left,right:e.getBoundingClientRect().right}))}));
 assert(bounds.scroll<=width+1,JSON.stringify(bounds));for(const c of bounds.controls)assert(c.left>=0&&c.right<=width+1,c.label);
}
try{
 for(const width of [320,390,768]){
  // Repeated translations share one page, as in actual use. Exported lines are
  // removed through the visible editor so each next download contains one line.
  const context=await browser.newContext({viewport:{width,height:900},acceptDownloads:true}),page=await context.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  try{
   await page.goto(site,{waitUntil:'networkidle',timeout:60000});await page.locator('#catalogJump option').nth(50).waitFor({state:'attached'});
   for(const item of cases){
    await translate(page,item.text);
    for(const choice of item.choices){assert.equal(await add(page).count(),0);await layout(page,width);await page.getByRole('button',{name:choice,exact:true}).click();}
    await add(page).waitFor({state:'visible',timeout:30000});await layout(page,width);
    assert.equal(await page.locator('#sourceInput').inputValue(),item.text);assert.deepEqual(errors,[]);report.layouts.push({width,text:item.text,status:'pass'});
    if(width===390){
     await add(page).click();let first,melodyTicks;
     for(const arrangement of ['melody','chords']){
      await page.locator('#songArrangement').selectOption(arrangement);const pending=page.waitForEvent('download');await page.locator('#exportSong').click();const file=await pending;
      const bytes=new Uint8Array(await fs.readFile(await file.path())),meaning=decodeStoryMidi(arrangement==='chords'?expandChordMidi(bytes,authority.atoms):bytes,authority.atoms),event=meaning.events[0];
      assert.equal(event.predicate,item.predicate);assert.equal(meaning.runtime_state,item.state);assert.equal(meaning.speech_act,item.act||'assertion');assert.deepEqual(event.scopes,item.scopes);
      assert.deepEqual(event.arguments.map(a=>a.role),item.roles||['bearer']);assert.deepEqual(event.arguments.map(a=>a.entity),item.entities||[0]);
      assert.equal(event.quantifier,item.q||null);assert.equal(event.negated_quantifier,!!item.negative);if(item.q){assert.equal(meaning.entities[0].identity.reference_mode,'nominal_class');assert(meaning.entities[0].plural);}assert.deepEqual(event.arguments.map(a=>a.properties),item.properties||(item.roles||['bearer']).map(()=>[]));assert.deepEqual(event.condition,item.condition);
      if(item.plural)assert(meaning.entities[0].plural);if(item.deictic)assert.deepEqual(meaning.entities.map(e=>e.identity),[{kind:'deictic',role:'speaker_group'}]);
      assert.equal(meaning.events.length,item.second?2:1);if(item.second){assert.equal(meaning.events[1].predicate,stay);assert.equal(meaning.events[1].condition,tired);assert.deepEqual(meaning.events[1].arguments,[{role:'bearer',entity:0,properties:[]}]);assert.deepEqual(meaning.events[1].scopes,[]);}
      if(first)assert.deepEqual(meaning,first);else first=meaning;
      const {notes}=notesFromMidi(bytes,{allowPolyphony:true}),ticks=Math.max(...notes.map(n=>n.end_tick));
      if(arrangement==='melody')melodyTicks=ticks;else {assert(ticks<melodyTicks);assert(notes.some((n,i)=>i&&n.start_tick===notes[i-1].start_tick));}
      report.downloads.push({text:item.text,choices:item.choices,arrangement,sha256:createHash('sha256').update(bytes).digest('hex'),ticks,...(arrangement==='chords'?{shorterPercent:100*(1-ticks/melodyTicks)}:{})});
     }
     await page.getByRole('button',{name:'Remove line 1',exact:true}).click();assert.equal(await page.getByRole('button',{name:'Remove line 1',exact:true}).count(),0);report.queueCleared.push({text:item.text,status:'pass'});
    }
    await page.locator('#sourceInput').fill('Changed sentence');assert.equal(await add(page).count(),0);report.staleCleared.push({width,text:item.text,status:'pass'});
   }
   for(const [text,choices] of [['Nora is still happy.',['Another meaning']],['The hatch is still closed.',['Another meaning']],['The box is still heavy.',[continued,'Another meaning']]]){
    await translate(page,text);for(const label of choices)await page.getByRole('button',{name:label,exact:true}).click();assert.equal(await add(page).count(),0);report.choices.push({width,text,status:'pass'});
   }
   for(const text of ['Nora is still not happy.','Nora still might be happy.','Nora is still very happy.','Nora is still glimmerwise.']){
    await translate(page,text);assert.equal(await add(page).count(),0);report.unsupported.push({width,text,status:'pass'});
   }
   await translate(page,'Nora is still happy.');assert.equal(await add(page).count(),0);
   await page.getByRole('button',{name:continued,exact:true}).focus();await page.keyboard.press('Enter');await add(page).waitFor();
   const disclosure=page.locator('#candidateList details.meaning-explanation');assert.equal(await disclosure.evaluate(e=>e.open),false);
   await disclosure.locator('summary').focus();await page.keyboard.press('Enter');assert.equal(await disclosure.evaluate(e=>e.open),true);await page.keyboard.press('Space');assert.equal(await disclosure.evaluate(e=>e.open),false);
   assert(await add(page).isVisible());report.keyboard.push({width,status:'pass'});
  }finally{await context.close();}
 }
 report.status='pass';
}catch(error){report.status='fail';report.error=error.stack;throw error;}
finally{await browser.close();await fs.writeFile(output,JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify({site,status:report.status,layouts:report.layouts.length,downloads:report.downloads.length,choices:report.choices.length,unsupported:report.unsupported.length,keyboard:report.keyboard.length,staleCleared:report.staleCleared.length,queueCleared:report.queueCleared.length,error:report.error}));}
