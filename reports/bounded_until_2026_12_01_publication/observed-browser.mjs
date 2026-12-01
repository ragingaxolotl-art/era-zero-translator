// DBA_PLAYWRIGHT=/path/to/index.mjs DBA_CHROME=/path/to/chrome node tools/check_bounded_until_browser.mjs URL REPORT
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import {decodeStoryMidi} from '../../pages/story_music.mjs';
import {expandChordMidi} from '../../pages/compact_chords.mjs';
import {encodeName} from '../../pages/names.mjs';
import {notesFromMidi} from '../../pages/performance_codec.mjs';
const [site,output]=process.argv.slice(2);if(!site||!output)throw Error('Supply site URL and report path.');
const {chromium}=await import(process.env.DBA_PLAYWRIGHT?pathToFileURL(process.env.DBA_PLAYWRIGHT):'playwright');
const authority=JSON.parse(await fs.readFile(new URL('../../pages/data/index.json',import.meta.url)));
const cold='cold (temperature, relative to the local standard)',wide='wide (physical width, relative to the local standard)';
const keep='CMP:cac584a394535e4912c75b5a',stay='CMP:ec3a1fad0ed828279e948372',wait='CMP:e17374fbc08546afa196b2cd';
const closed='CMP:82a697e83c845e4a7b38b53e',open='CMP:3c7e1b60fb3087e942be4555',anger='CMP:cb08e472d5553618f3c93a4b',happy='CMP:c58b38d03fab27880ac3e1f0';
const n=s=>[s,'name'],d=s=>[s,'definite_nominal'];
const e=(predicate,args,condition)=>({predicate,arguments:args.map(([role,entity])=>({role,entity,properties:[]})),scopes:['time_before_speech'],quantifier:null,negated_quantifier:false,...(condition?{condition}:{})});
const cases=[
 {text:'Nora kept the hatch closed until Mira arrived.',names:[n('Nora'),d('hatch'),n('Mira')],events:[e(keep,[['cause',0],['bearer',1]],closed),e('MOV:110',[['actor',2]])],choices:[]},
 {text:'The gate stayed closed until Mira arrived. [2]',state:2,names:[d('gate'),n('Mira')],events:[e(stay,[['bearer',0]],closed),e('MOV:110',[['actor',1]])],choices:[]},
 {text:'Nora waited until Mira arrived. [0]',state:0,names:[n('Nora'),n('Mira')],events:[e(wait,[['actor',0]]),e('MOV:110',[['actor',1]])],choices:[]},
 {text:'Nora stayed angry until Mira found the file.',names:[n('Nora'),n('Mira'),d('file')],events:[e(stay,[['bearer',0]],anger),e('CMP:ec01f9b5c6eb3c5483bc3b72',[['experiencer',1],['target',2]])],choices:[]},
 {text:'Nora kept the gate cold until Mira arrived.',names:[n('Nora'),d('gate'),n('Mira')],events:[e(keep,[['cause',0],['bearer',1]],{contextual_norm:'cold'}),e('MOV:110',[['actor',2]])],choices:[cold]},
 {text:'The gate remained open until Mira copied the record.',names:[d('gate'),n('Mira'),d('record')],events:[e(stay,[['bearer',0]],open),e('CMP:9ea919967152aa85bc1c7169',[['actor',1],['target',2]])],choices:[]},
 {text:'Nora waited until Mira left the archive.',names:[n('Nora'),n('Mira'),d('archive')],events:[e(wait,[['actor',0]]),e('MOV:100',[['actor',1],['source',2]])],choices:[]},
 {text:'Nora waited until the hatch closed.',names:[n('Nora'),d('hatch')],events:[e(wait,[['actor',0]]),e('CMP:9a954f78879ed70ce262bdc5',[['bearer',1]])],choices:[]},
 {text:'Nora kept the gate wide until Mira closed the hatch.',names:[n('Nora'),d('gate'),n('Mira'),d('hatch')],events:[e(keep,[['cause',0],['bearer',1]],{contextual_norm:'wide'}),e('CMP:3019a12938289fa9f3a23237',[['cause',2],['bearer',3]])],choices:[wide]},
 {text:'Nora kept Mira happy until they arrived.',names:[n('Nora'),n('Mira')],events:[e(keep,[['cause',0],['bearer',1]],happy),e('MOV:110',[['actor',0]])],choices:['Nora (reference 1)']},
 {text:'Nora kept Mira happy until they arrived.',names:[n('Nora'),n('Mira')],events:[e(keep,[['cause',0],['bearer',1]],happy),e('MOV:110',[['actor',1]])],choices:['Mira (reference 2)']},
 {text:'Nora kept the gate closed until Mira saved the record.',names:[n('Nora'),d('gate'),n('Mira'),d('record')],events:[e(keep,[['cause',0],['bearer',1]],closed),e('CMP:58cfa479709294b9809be1b7',[['actor',2],['target',3]])],choices:[]}
];
const report={timestamp:new Date().toISOString(),site,layouts:[],downloads:[],choices:[],unsupported:[],observations:[],network:[],recovery:[],keyboard:[],staleCleared:[],queueCleared:[]};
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
 for(const width of process.env.DBA_WIDTHS?process.env.DBA_WIDTHS.split(',').map(Number):[320,390,768]){
  const context=await browser.newContext({viewport:{width,height:900},acceptDownloads:true}),page=await context.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400)report.network.push({width,url:r.url(),status:r.status()})});page.on('requestfailed',r=>report.network.push({width,url:r.url(),failure:r.failure()}));
  try{
   await page.goto(site,{waitUntil:'domcontentloaded',timeout:60000});
   try{await page.waitForFunction(()=>!document.getElementById('analyzeButton').disabled,{},{timeout:45000});}
   catch(error){
    const view=await page.evaluate(()=>({status:document.getElementById('serviceStatus')?.textContent,retryVisible:!document.getElementById('retryEngine')?.hidden,text:document.getElementById('sourceInput')?.value}));
    const row={width,...view,pageErrors:[...errors],retry:false};report.recovery.push(row);
    if(!view.retryVisible)throw error;
    const draft='Nora kept the hatch closed until Mira arrived. [2]';await page.locator('#sourceInput').fill(draft);await page.locator('#retryEngine').click();
    await page.waitForFunction(()=>!document.getElementById('analyzeButton').disabled,{},{timeout:45000});assert.equal(await page.locator('#sourceInput').inputValue(),draft);
    row.retry=true;row.draftPreserved=true;errors.length=0;
   }
   for(const item of cases){
    await translate(page,item.text);
    for(const choice of item.choices){assert.equal(await add(page).count(),0);await layout(page,width);await page.getByRole('button',{name:choice,exact:true}).click();}
    try{await add(page).waitFor({state:'visible',timeout:30000});}catch(error){report.observations.push({width,text:item.text,errors:[...errors],view:await page.evaluate(()=>({input:document.querySelector('#sourceInput')?.value,disabled:document.querySelector('#analyzeButton')?.disabled,status:document.querySelector('#serviceStatus')?.textContent,summary:document.querySelector('#decisionSummary')?.textContent,candidates:document.querySelector('#candidateList')?.innerText,output:document.querySelector('#output')?.innerText}))});throw error;}await layout(page,width);
    assert.equal(await page.locator('#sourceInput').inputValue(),item.text);assert.deepEqual(errors,[]);
    assert((await page.locator('#candidateList details.meaning-explanation').textContent()).includes('Whether that state or activity continues afterward is left open'));
    report.layouts.push({width,text:item.text,status:'pass'});
    if(width===390){
     await add(page).click();let first,melodyTicks;
     for(const arrangement of ['melody','chords']){
      await page.locator('#songArrangement').selectOption(arrangement);const pending=page.waitForEvent('download');await page.locator('#exportSong').click();const file=await pending;
      const bytes=new Uint8Array(await fs.readFile(await file.path())),m=decodeStoryMidi(arrangement==='chords'?expandChordMidi(bytes,authority.atoms):bytes,authority.atoms);
      assert.equal(m.runtime_state,item.state??1);assert.equal(m.speech_act,'assertion');
      assert.deepEqual(m.relations,[{kind:'until',events:[0,1]}]);assert.deepEqual(m.events,item.events);
      assert.deepEqual(m.entities,await Promise.all(item.names.map(async([label,mode])=>({identity:{kind:'phonemic',reference_mode:mode,phonemes:(await encodeName(label)).phonemes,instance_code:null},plural:false,owner:null}))));
      if(first)assert.deepEqual(m,first);else first=m;
      const {notes}=notesFromMidi(bytes,{allowPolyphony:true}),ticks=Math.max(...notes.map(n=>n.end_tick));
      if(arrangement==='melody')melodyTicks=ticks;else {assert(ticks<melodyTicks);assert(notes.some((n,i)=>i&&n.start_tick===notes[i-1].start_tick));}
      report.downloads.push({text:item.text,choices:item.choices,arrangement,sha256:createHash('sha256').update(bytes).digest('hex'),ticks,...(arrangement==='chords'?{shorterPercent:100*(1-ticks/melodyTicks)}:{})});
     }
     await page.getByRole('button',{name:'Remove line 1',exact:true}).click();assert.equal(await page.getByRole('button',{name:'Remove line 1',exact:true}).count(),0);report.queueCleared.push({text:item.text,status:'pass'});
    }
    await page.locator('#sourceInput').fill('Changed sentence');assert.equal(await add(page).count(),0);report.staleCleared.push({width,text:item.text,status:'pass'});
   }
   for(const [text,choices] of [[cases[4].text,['Another meaning']],[cases[8].text,['Another meaning']]]){
    await translate(page,text);for(const label of choices)await page.getByRole('button',{name:label,exact:true}).click();assert.equal(await add(page).count(),0);report.choices.push({width,text,choices,status:'pass'});
   }
   for(const text of ['Nora did not keep the hatch closed until Mira arrived.','Nora kept the hatch closed until Mira did not arrive.','Nora will keep the hatch closed until Mira arrives.','Nora kept the hatch closed until Mira was angry.','Nora waited until Mira left.','Both workers waited until Mira arrived.']){
    await translate(page,text);assert.equal(await add(page).count(),0);report.unsupported.push({width,text,status:'pass'});
   }
   await translate(page,cases[4].text);await page.getByRole('button',{name:cold,exact:true}).focus();await page.keyboard.press('Enter');await add(page).waitFor();
   const disclosure=page.locator('#candidateList details.meaning-explanation');assert(!(await disclosure.textContent()).includes('[object Object]'));
   await disclosure.locator('summary').focus();await page.keyboard.press('Enter');assert.equal(await disclosure.evaluate(e=>e.open),true);await page.keyboard.press('Space');assert.equal(await disclosure.evaluate(e=>e.open),false);
   report.keyboard.push({width,status:'pass'});
  }finally{await context.close();}
 }
 report.status='pass';
}catch(error){report.status='fail';report.error=error.stack;throw error;}
finally{await browser.close();await fs.writeFile(output,JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify({site,status:report.status,layouts:report.layouts.length,downloads:report.downloads.length,choices:report.choices.length,unsupported:report.unsupported.length,keyboard:report.keyboard.length,staleCleared:report.staleCleared.length,queueCleared:report.queueCleared.length,error:report.error}));}

