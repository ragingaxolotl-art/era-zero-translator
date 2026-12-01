// DBA_PLAYWRIGHT=/path/to/index.mjs DBA_CHROME=/path/to/chrome node tools/check_reduced_temporal_browser.mjs URL REPORT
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
const past=name=>'Yes, both are past actions by '+name,remove='Remove the stored information item';
const save='CMP:58cfa479709294b9809be1b7',erase='erase_stored_object',fear='CMP:3b516d312d103e8fdf372983';
const close='CMP:3019a12938289fa9f3a23237',tired='CMP:3c13b9c619d95f1c40ea5da5';
const cases=[
 {text:'Nora saved the record before deleting the copy.',predicates:[save,erase],args:[['actor',0],['target',2]],choices:[past('Nora'),remove]},
 {text:'Nora saved the record after deleting the copy.',predicates:[save,erase],args:[['actor',0],['target',2]],after:true,choices:[remove]},
 {text:'The tired worker saved the record before closing the hatch.',predicates:[save,close],args:[['cause',0],['bearer',2]],properties:[tired],choices:[past('the tired worker')]},
 {text:'We waited before shutting the hatch. [0]',predicates:['CMP:e17374fbc08546afa196b2cd',close],args:[['cause',0],['bearer',1]],state:0,plural:true,choices:[past('us')]},
 {text:'We saved the record after putting the box at the shelf. [2]',predicates:[save,'CMP:64574c1a25d72a89aafc46ef'],args:[['actor',0],['target',2],['destination',3]],state:2,plural:true,after:true,choices:[]},
 {text:'Nora was frightened by Mira before leaving the room.',predicates:[fear,'MOV:100'],args:[['actor',0],['source',2]],passive:true,choices:[past('Nora')]},
 {text:'Nora recalled the route before scaring Mira.',predicates:['CMP:aa39f8fdd0d04ee37348de05',fear],args:[['cause',0],['experiencer',2]],choices:['Bring it back to mind',past('Nora')]},
 {text:'I saved the record before deleting it.',predicates:[save,erase],args:[['actor',0],['target',1]],speaker:true,choices:[past('me')]},
 {text:'Nora saved the record after moving.',predicates:[save,'MOV:120'],args:[['actor',0]],after:true,choices:[]}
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
      assert.equal(m.runtime_state,item.state??1);assert.equal(m.speech_act,'assertion');assert.deepEqual(m.events.map(e=>e.predicate),item.predicates);
      assert(m.events.every(e=>JSON.stringify(e.scopes)===JSON.stringify(['time_before_speech'])));
      assert.deepEqual(m.relations,[{kind:'before',events:item.after?[1,0]:[0,1]}]);
      assert.deepEqual(m.events[1].arguments,item.args.map(([role,entity])=>({role,entity,properties:[]})));
      assert.deepEqual(m.events[0].arguments[0].properties,item.properties||[]);
      if(item.passive)assert.deepEqual(m.events[0].arguments.map(x=>x.entity),[1,0]);
      if(item.plural){assert(m.entities[0].plural);assert.deepEqual(m.entities[0].identity,{kind:'deictic',role:'speaker_group'});}
      if(item.speaker)assert.deepEqual(m.entities[0].identity,{kind:'deictic',role:'speaker'});
      if(first)assert.deepEqual(m,first);else first=m;
      const {notes}=notesFromMidi(bytes,{allowPolyphony:true}),ticks=Math.max(...notes.map(n=>n.end_tick));
      if(arrangement==='melody')melodyTicks=ticks;else {assert(ticks<melodyTicks);assert(notes.some((n,i)=>i&&n.start_tick===notes[i-1].start_tick));}
      report.downloads.push({text:item.text,choices:item.choices,arrangement,sha256:createHash('sha256').update(bytes).digest('hex'),ticks,...(arrangement==='chords'?{shorterPercent:100*(1-ticks/melodyTicks)}:{})});
     }
     await page.getByRole('button',{name:'Remove line 1',exact:true}).click();assert.equal(await page.getByRole('button',{name:'Remove line 1',exact:true}).count(),0);report.queueCleared.push({text:item.text,status:'pass'});
    }
    await page.locator('#sourceInput').fill('Changed sentence');assert.equal(await add(page).count(),0);report.staleCleared.push({width,text:item.text,status:'pass'});
   }
   for(const choices of [['Another meaning'],[past('Nora'),'Another meaning']]){
    await translate(page,cases[0].text);for(const label of choices)await page.getByRole('button',{name:label,exact:true}).click();assert.equal(await add(page).count(),0);report.choices.push({width,choices,status:'pass'});
   }
   for(const text of ['Nora will save the record before deleting the copy.','Nora did not save the record before deleting the copy.','Before deleting the copy, Nora saved the record.','Nora saved the record before glimmering the copy.']){
    await translate(page,text);assert.equal(await add(page).count(),0);report.unsupported.push({width,text,status:'pass'});
   }
   await translate(page,cases[0].text);await page.getByRole('button',{name:past('Nora'),exact:true}).focus();await page.keyboard.press('Enter');
   assert.equal(await add(page).count(),0);await page.getByRole('button',{name:remove,exact:true}).focus();await page.keyboard.press('Enter');await add(page).waitFor();
   const disclosure=page.locator('#candidateList details.meaning-explanation');await disclosure.locator('summary').focus();await page.keyboard.press('Enter');assert.equal(await disclosure.evaluate(e=>e.open),true);await page.keyboard.press('Space');assert.equal(await disclosure.evaluate(e=>e.open),false);
   report.keyboard.push({width,status:'pass'});
  }finally{await context.close();}
 }
 report.status='pass';
}catch(error){report.status='fail';report.error=error.stack;throw error;}
finally{await browser.close();await fs.writeFile(output,JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify({site,status:report.status,layouts:report.layouts.length,downloads:report.downloads.length,choices:report.choices.length,unsupported:report.unsupported.length,keyboard:report.keyboard.length,staleCleared:report.staleCleared.length,queueCleared:report.queueCleared.length,error:report.error}));}

