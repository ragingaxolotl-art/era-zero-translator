// DBA_PLAYWRIGHT=/path/to/index.mjs DBA_CHROME=/path/to/chrome node tools/check_counted_story_browser.mjs URL REPORT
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
const exact='Exactly 3 members satisfy it',minimum='At least 3 members satisfy it',duty='A rule, duty or commitment';
const wait='CMP:e17374fbc08546afa196b2cd';
const cases=[
 {text:'Exactly three workers waited.',choices:[]},
 {text:'Three workers waited.',choices:[exact]},
 {text:'Three workers waited.',kind:'at_least',choices:[minimum]},
 {text:'At most two records were stored.',kind:'at_most',value:'2',predicate:'DAT:000',role:'bearer',choices:[]},
 {text:'Exactly zero workers waited. [2]',value:'0',state:2,choices:[]},
 {text:'Exactly one worker waits. [0]',value:'1',state:0,scopes:[],choices:[]},
 {text:'Exactly 100 workers waited.',value:'100',choices:[]},
 {text:'Not exactly three workers waited.',negative:true,choices:[]},
 {text:'Exactly three workers did not wait.',scopes:['time_before_speech','negation'],choices:[]},
 {text:'Exactly three workers might not wait.',scopes:['modality_possible','negation'],choices:[]},
 {text:'Exactly three gates were closed.',predicate:'CMP:82a697e83c845e4a7b38b53e',role:'bearer',choices:[]},
 {text:'Exactly three workers must wait.',scopes:['modality_obligated'],choices:[duty]}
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
   await page.goto(site,{waitUntil:'networkidle',timeout:60000});await page.locator('#catalogJump option').nth(50).waitFor({state:'attached'});
   for(const item of cases){
    await translate(page,item.text);
    for(const choice of item.choices){assert.equal(await add(page).count(),0);await layout(page,width);await page.getByRole('button',{name:choice,exact:true}).click();}
    await add(page).waitFor({state:'visible',timeout:30000});await layout(page,width);
    assert.equal(await page.locator('#sourceInput').inputValue(),item.text);assert.deepEqual(errors,[]);
    report.layouts.push({width,text:item.text,status:'pass'});
    if(width===390){
     await add(page).click();let first,melodyTicks;
     for(const arrangement of ['melody','chords']){
      await page.locator('#songArrangement').selectOption(arrangement);const pending=page.waitForEvent('download');await page.locator('#exportSong').click();const file=await pending;
      const bytes=new Uint8Array(await fs.readFile(await file.path())),m=decodeStoryMidi(arrangement==='chords'?expandChordMidi(bytes,authority.atoms):bytes,authority.atoms);
      assert.equal(m.runtime_state,item.state??1);assert.equal(m.speech_act,'assertion');assert.equal(m.events.length,1);assert.deepEqual(m.relations,[]);
      assert.equal(m.entities.length,1);assert(m.entities[0].plural);assert.equal(m.entities[0].identity.reference_mode,'nominal_class');
      const e=m.events[0];assert.equal(e.predicate,item.predicate||wait);assert.deepEqual(e.quantifier,{kind:item.kind||'exact',value:item.value||'3'});
      assert.equal(e.negated_quantifier,!!item.negative);assert.deepEqual(e.scopes,item.scopes||['time_before_speech']);
      assert.deepEqual(e.arguments,[{role:item.role||'actor',entity:0,properties:[]}]);
      if(first)assert.deepEqual(m,first);else first=m;
      const {notes}=notesFromMidi(bytes,{allowPolyphony:true}),ticks=Math.max(...notes.map(n=>n.end_tick));
      if(arrangement==='melody')melodyTicks=ticks;else {assert(ticks<melodyTicks);assert(notes.some((n,i)=>i&&n.start_tick===notes[i-1].start_tick));}
      report.downloads.push({text:item.text,choices:item.choices,arrangement,sha256:createHash('sha256').update(bytes).digest('hex'),ticks,...(arrangement==='chords'?{shorterPercent:100*(1-ticks/melodyTicks)}:{})});
     }
     await page.getByRole('button',{name:'Remove line 1',exact:true}).click();assert.equal(await page.getByRole('button',{name:'Remove line 1',exact:true}).count(),0);report.queueCleared.push({text:item.text,status:'pass'});
    }
    await page.locator('#sourceInput').fill('Changed sentence');assert.equal(await add(page).count(),0);report.staleCleared.push({width,text:item.text,status:'pass'});
   }
   for(const [text,choices] of [[cases[1].text,['Another quantity relationship']],[cases.at(-1).text,['Another meaning']]]){
    await translate(page,text);for(const label of choices)await page.getByRole('button',{name:label,exact:true}).click();assert.equal(await add(page).count(),0);report.choices.push({width,text,choices,status:'pass'});
   }
   for(const text of ['Both workers saved the file.','Exactly three tired workers waited.','Exactly three workers frightened Nora.','Exactly three workers were afraid.','Exactly three workers waited and Nora arrived.']){
    await translate(page,text);assert.equal(await add(page).count(),0);report.unsupported.push({width,text,status:'pass'});
   }
   await translate(page,cases[1].text);await page.getByRole('button',{name:exact,exact:true}).focus();await page.keyboard.press('Enter');await add(page).waitFor();
   const disclosure=page.locator('#candidateList details.meaning-explanation');assert(!(await disclosure.textContent()).includes('[object Object]'));
   await disclosure.locator('summary').focus();await page.keyboard.press('Enter');assert.equal(await disclosure.evaluate(e=>e.open),true);await page.keyboard.press('Space');assert.equal(await disclosure.evaluate(e=>e.open),false);
   report.keyboard.push({width,status:'pass'});
  }finally{await context.close();}
 }
 report.status='pass';
}catch(error){report.status='fail';report.error=error.stack;throw error;}
finally{await browser.close();await fs.writeFile(output,JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify({site,status:report.status,layouts:report.layouts.length,downloads:report.downloads.length,choices:report.choices.length,unsupported:report.unsupported.length,keyboard:report.keyboard.length,staleCleared:report.staleCleared.length,queueCleared:report.queueCleared.length,error:report.error}));}

