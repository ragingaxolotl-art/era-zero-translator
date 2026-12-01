// DBA_PLAYWRIGHT=/path/to/index.mjs DBA_CHROME=/path/to/chrome node tools/check_contextual_pair_browser.mjs URL REPORT
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import {decodeStoryMidi} from '../pages/story_music.mjs';
import {expandChordMidi} from '../pages/compact_chords.mjs';
import {encodeName} from '../pages/names.mjs';
import {notesFromMidi} from '../pages/performance_codec.mjs';
const [site,output]=process.argv.slice(2);if(!site||!output)throw Error('Supply site URL and report path.');
const {chromium}=await import(process.env.DBA_PLAYWRIGHT?pathToFileURL(process.env.DBA_PLAYWRIGHT):'playwright');
const authority=JSON.parse(await fs.readFile(new URL('../pages/data/index.json',import.meta.url)));
const each='The negative holds for every member',notAll='Not every member satisfies the statement without the negative',duty='A rule, duty or commitment';
const wait='CMP:e17374fbc08546afa196b2cd',anger='CMP:cb08e472d5553618f3c93a4b';
const stay='CMP:ec3a1fad0ed828279e948372',closed='CMP:82a697e83c845e4a7b38b53e';
const cases=[
 {text:'Both gates stayed closed.',choices:[]},
 {text:'Both the gates remained cold. [2]',state:2,condition:{contextual_norm:'cold'},choices:['cold (temperature, relative to the local standard)']},
 {text:'Not both gates stayed closed.',negative:true,choices:[]},
 {text:'Both gates did not remain closed.',scopes:['time_before_speech','negation'],choices:[each]},
 {text:'Both gates did not remain closed.',negative:true,choices:[notAll]},
 {text:'Both records remained stored. [0]',state:0,noun:'record',condition:'DAT:000',choices:[]},
 {text:'Both children remained angry.',noun:'child',condition:anger,choices:[]},
 {text:'Did both children remain afraid?',noun:'child',condition:'CMP:c3f2bafbd6b9f7374885936e',act:'question',choices:[]},
 {text:'Both records are still stored.',noun:'record',condition:'DAT:000',scopes:[],choices:['The same state continues']},
 {text:'Both gates might remain wide.',condition:{contextual_norm:'wide'},scopes:['modality_possible'],choices:['wide (physical width, relative to the local standard)']},
 {text:'Both gates must stay closed.',scopes:['modality_obligated'],choices:[duty]},
 {text:'Both children are still angry.',noun:'child',condition:anger,scopes:[],choices:['The same state continues']}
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
  const context=await browser.newContext({viewport:{width,height:900},acceptDownloads:true}),page=await context.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  try{
   await page.goto(site,{waitUntil:'domcontentloaded',timeout:60000});await page.waitForFunction(()=>!document.getElementById('analyzeButton').disabled,{},{timeout:45000});
   for(const item of cases){
    await translate(page,item.text);
    for(const choice of item.choices){assert.equal(await add(page).count(),0);await layout(page,width);await page.getByRole('button',{name:choice,exact:true}).click();}
    await add(page).waitFor({state:'visible',timeout:30000});await layout(page,width);
    assert.equal(await page.locator('#sourceInput').inputValue(),item.text);assert.deepEqual(errors,[]);
    assert((await page.locator('#candidateList details.meaning-explanation').textContent()).includes('particular pair of two distinct members'));
    report.layouts.push({width,text:item.text,status:'pass'});
    if(width===390){
     await add(page).click();let first,melodyTicks;
     for(const arrangement of ['melody','chords']){
      await page.locator('#songArrangement').selectOption(arrangement);const pending=page.waitForEvent('download');await page.locator('#exportSong').click();const file=await pending;
      const bytes=new Uint8Array(await fs.readFile(await file.path())),m=decodeStoryMidi(arrangement==='chords'?expandChordMidi(bytes,authority.atoms):bytes,authority.atoms);
      assert.equal(m.runtime_state,item.state??1);assert.equal(m.speech_act,item.act||'assertion');assert.equal(m.events.length,1);assert.deepEqual(m.relations,[]);
      assert.equal(m.entities.length,1);assert(m.entities[0].plural);assert.deepEqual(m.entities[0].identity,{kind:'contextual_pair',cardinality:'2',restriction:{kind:'phonemic',reference_mode:'nominal_class',phonemes:(await encodeName(item.noun||'gate')).phonemes,instance_code:null}});
      const e=m.events[0];assert.equal(e.predicate,stay);assert.equal(e.quantifier,'all');assert.deepEqual(e.condition,item.condition||closed);
      assert.equal(e.negated_quantifier,!!item.negative);assert.deepEqual(e.scopes,item.scopes||['time_before_speech']);
      assert.deepEqual(e.arguments,[{role:'bearer',entity:0,properties:[]}]);
      if(first)assert.deepEqual(m,first);else first=m;
      const {notes}=notesFromMidi(bytes,{allowPolyphony:true}),ticks=Math.max(...notes.map(n=>n.end_tick));
      if(arrangement==='melody')melodyTicks=ticks;else {assert(ticks<melodyTicks);assert(notes.some((n,i)=>i&&n.start_tick===notes[i-1].start_tick));}
      report.downloads.push({text:item.text,choices:item.choices,arrangement,sha256:createHash('sha256').update(bytes).digest('hex'),ticks,...(arrangement==='chords'?{shorterPercent:100*(1-ticks/melodyTicks)}:{})});
     }
     await page.getByRole('button',{name:'Remove line 1',exact:true}).click();assert.equal(await page.getByRole('button',{name:'Remove line 1',exact:true}).count(),0);report.queueCleared.push({text:item.text,status:'pass'});
    }
    await page.locator('#sourceInput').fill('Changed sentence');assert.equal(await add(page).count(),0);report.staleCleared.push({width,text:item.text,status:'pass'});
   }
   for(const [text,choices] of [[cases[3].text,['Another quantity relationship']],[cases.at(-1).text,['Another meaning']],[cases[1].text,['Another meaning']]]){
    await translate(page,text);for(const label of choices)await page.getByRole('button',{name:label,exact:true}).click();assert.equal(await add(page).count(),0);report.choices.push({width,text,choices,status:'pass'});
   }
   for(const text of ['Both cold gates stayed closed.','Both workers kept the hatch closed.','Both gates stayed closed until Mira arrived.','Both records still might be stored.','Both of the gates stayed closed.','Both gates remained closed yesterday.']){
    await translate(page,text);assert.equal(await add(page).count(),0);report.unsupported.push({width,text,status:'pass'});
   }
   await translate(page,cases[3].text);await page.getByRole('button',{name:each,exact:true}).focus();await page.keyboard.press('Enter');await add(page).waitFor();
   const disclosure=page.locator('#candidateList details.meaning-explanation');assert(!(await disclosure.textContent()).includes('[object Object]'));
   await disclosure.locator('summary').focus();await page.keyboard.press('Enter');assert.equal(await disclosure.evaluate(e=>e.open),true);await page.keyboard.press('Space');assert.equal(await disclosure.evaluate(e=>e.open),false);
   report.keyboard.push({width,status:'pass'});
  }finally{await context.close();}
 }
 report.status='pass';
}catch(error){report.status='fail';report.error=error.stack;throw error;}
finally{await browser.close();await fs.writeFile(output,JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify({site,status:report.status,layouts:report.layouts.length,downloads:report.downloads.length,choices:report.choices.length,unsupported:report.unsupported.length,keyboard:report.keyboard.length,staleCleared:report.staleCleared.length,queueCleared:report.queueCleared.length,error:report.error}));}

