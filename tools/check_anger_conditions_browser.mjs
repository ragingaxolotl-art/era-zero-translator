// DBA_PLAYWRIGHT=/path/to/index.mjs DBA_CHROME=/path/to/chrome node tools/check_anger_conditions_browser.mjs URL REPORT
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
const anger='CMP:cb08e472d5553618f3c93a4b',caused='CMP:51775eb8e0e1b2d768d7820d',stay='CMP:ec3a1fad0ed828279e948372';
const closed='CMP:82a697e83c845e4a7b38b53e',tired='CMP:3c13b9c619d95f1c40ea5da5';
const causal=['cause','experiencer'],feeling=['experiencer'];
const cases=[
 {text:'Nora is angry.',predicate:anger,state:1,scopes:[],roles:feeling,choices:[]},
 {text:'The closed hatch angered Nora.',predicate:caused,state:1,scopes:['time_before_speech'],roles:causal,properties:[[closed],[]],choices:[]},
 {text:'We anger Mira. [2]',predicate:caused,state:2,scopes:[],roles:causal,choices:[],deictic:'speaker_group',plural:true},
 {text:'I am not angry. [0]',predicate:anger,state:0,scopes:['negation'],roles:feeling,choices:[],deictic:'speaker'},
 {text:'Nora was angered by Mira.',predicate:caused,state:1,scopes:['time_before_speech'],roles:causal,entities:[1,0],choices:[]},
 {text:'Do not anger the child.',predicate:caused,state:1,scopes:['negation'],roles:causal,act:'command',deictic:'addressee',choices:[]},
 {text:'Is Nora angry?',predicate:anger,state:1,scopes:[],roles:feeling,act:'question',choices:[]},
 {text:'Every child is angry.',predicate:anger,state:1,scopes:[],roles:feeling,q:'all',choices:[]},
 {text:'The tired child must not be angry.',predicate:anger,state:1,scopes:['modality_obligated','negation'],roles:feeling,properties:[[tired]],choices:[duty]},
 {text:'Nora is angry. They anger Mira.',predicate:anger,state:1,scopes:[],roles:feeling,choices:[],second:true},
 {text:'Nora is still angry.',predicate:stay,condition:anger,state:1,scopes:[],roles:['bearer'],choices:[continued]},
 {text:'The angry child angers Nora.',predicate:caused,state:1,scopes:[],roles:causal,properties:[[anger],[]],choices:[]}
];
const report={timestamp:new Date().toISOString(),site,layouts:[],downloads:[],choices:[],unsupported:[],wordGaps:[],definedWordChoices:[],keyboard:[],staleCleared:[],queueCleared:[]};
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
    assert.equal(await page.locator('#sourceInput').inputValue(),item.text);assert.deepEqual(errors,[]);
    const explanation=await page.locator('#candidateList details.meaning-explanation').textContent();
    assert(!explanation.includes(anger)&&!explanation.includes(caused),'The whole-sentence explanation needs readable feeling labels.');
    report.layouts.push({width,text:item.text,status:'pass'});
    if(width===390){
     await add(page).click();let first,melodyTicks;
     for(const arrangement of ['melody','chords']){
      await page.locator('#songArrangement').selectOption(arrangement);const pending=page.waitForEvent('download');await page.locator('#exportSong').click();const file=await pending;
      const bytes=new Uint8Array(await fs.readFile(await file.path())),meaning=decodeStoryMidi(arrangement==='chords'?expandChordMidi(bytes,authority.atoms):bytes,authority.atoms),event=meaning.events[0];
      assert.equal(event.predicate,item.predicate);assert.equal(meaning.runtime_state,item.state);assert.equal(meaning.speech_act,item.act||'assertion');assert.deepEqual(event.scopes,item.scopes);
      assert.deepEqual(event.arguments.map(a=>a.role),item.roles||['bearer']);assert.deepEqual(event.arguments.map(a=>a.entity),item.entities||item.roles.map((_,i)=>i));
      assert.equal(event.quantifier,item.q||null);assert.equal(event.negated_quantifier,!!item.negative);if(item.q){assert.equal(meaning.entities[0].identity.reference_mode,'nominal_class');assert(meaning.entities[0].plural);}assert.deepEqual(event.arguments.map(a=>a.properties),item.properties||(item.roles||['bearer']).map(()=>[]));assert.deepEqual(event.condition,item.condition);
      if(item.plural)assert(meaning.entities[0].plural);if(item.deictic)assert.deepEqual(meaning.entities[0].identity,{kind:'deictic',role:item.deictic});
      assert.equal(meaning.events.length,item.second?2:1);if(item.second){assert.equal(meaning.events[1].predicate,caused);assert.deepEqual(meaning.events[1].arguments,[{role:'cause',entity:0,properties:[]},{role:'experiencer',entity:1,properties:[]}]);assert.deepEqual(meaning.events[1].scopes,[]);}
      if(first)assert.deepEqual(meaning,first);else first=meaning;
      const {notes}=notesFromMidi(bytes,{allowPolyphony:true}),ticks=Math.max(...notes.map(n=>n.end_tick));
      if(arrangement==='melody')melodyTicks=ticks;else {assert(ticks<melodyTicks);assert(notes.some((n,i)=>i&&n.start_tick===notes[i-1].start_tick));}
      report.downloads.push({text:item.text,choices:item.choices,arrangement,sha256:createHash('sha256').update(bytes).digest('hex'),ticks,...(arrangement==='chords'?{shorterPercent:100*(1-ticks/melodyTicks)}:{})});
     }
     await page.getByRole('button',{name:'Remove line 1',exact:true}).click();assert.equal(await page.getByRole('button',{name:'Remove line 1',exact:true}).count(),0);report.queueCleared.push({text:item.text,status:'pass'});
    }
    await page.locator('#sourceInput').fill('Changed sentence');assert.equal(await add(page).count(),0);report.staleCleared.push({width,text:item.text,status:'pass'});
   }
   for(const [text,choices] of [['Nora is still angry.',['Another meaning']],['Nora must be angry.',['Another meaning']],['The box is still heavy.',[continued,'Another meaning']]]){
    await translate(page,text);for(const label of choices)await page.getByRole('button',{name:label,exact:true}).click();assert.equal(await add(page).count(),0);report.choices.push({width,text,status:'pass'});
   }
   for(const text of ['Nora is angry at the storm.','Nora is very angry.','Nora angers Mira away.','Every worker angers a child.','Nora is glimmerwise.','Exactly three children are angry.']){
    await translate(page,text);assert.equal(await add(page).count(),0);report.unsupported.push({width,text,status:'pass'});
   }
   for(const word of ['angered','mad','annoyed','frustrated']){
    const text='I am '+word+'.';await translate(page,text);assert.equal(await add(page).count(),0);
    if(word==='angered'){
     await page.locator('#phraseCoverage details.partial-word-details > summary').click();
     const card=page.locator('.phrase-term').filter({has:page.getByRole('combobox',{name:'Meaning match for '+word,exact:true})});
     assert((await card.textContent()).includes('documented vocabulary gap'),text);
     assert((await card.locator('select option:checked').textContent()).includes('A meaning still missing from the dictionary'),text);
    }else{
     assert((await page.locator('#decisionSummary').innerText()).includes('Missing definition'),text);
     assert((await page.locator('#candidateList').innerText()).includes(word),text);
     assert(await page.getByRole('link',{name:'Find or build this meaning',exact:true}).isVisible());
    }
    report.wordGaps.push({width,text,status:'pass'});
   }
   await translate(page,'Nora is very angry.');
   await page.locator('#phraseCoverage details.partial-word-details > summary').click();
   const angryChoice=page.getByRole('combobox',{name:'Meaning match for angry',exact:true});
   assert((await angryChoice.locator('option:checked').textContent()).includes('Feels anger; actual wrongdoing and aggression are not asserted'));
   report.definedWordChoices.push({width,status:'pass'});
   await translate(page,'Nora must not be angry.');assert.equal(await add(page).count(),0);
   await page.getByRole('button',{name:duty,exact:true}).focus();await page.keyboard.press('Enter');await add(page).waitFor();
   const disclosure=page.locator('#candidateList details.meaning-explanation');assert.equal(await disclosure.evaluate(e=>e.open),false);
   await disclosure.locator('summary').focus();await page.keyboard.press('Enter');assert.equal(await disclosure.evaluate(e=>e.open),true);await page.keyboard.press('Space');assert.equal(await disclosure.evaluate(e=>e.open),false);
   assert(await add(page).isVisible());report.keyboard.push({width,status:'pass'});
  }finally{await context.close();}
 }
 report.status='pass';
}catch(error){report.status='fail';report.error=error.stack;throw error;}
finally{await browser.close();await fs.writeFile(output,JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify({site,status:report.status,layouts:report.layouts.length,downloads:report.downloads.length,choices:report.choices.length,unsupported:report.unsupported.length,wordGaps:report.wordGaps.length,definedWordChoices:report.definedWordChoices.length,keyboard:report.keyboard.length,staleCleared:report.staleCleared.length,queueCleared:report.queueCleared.length,error:report.error}));}
