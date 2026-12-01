// Inject a failed module response, then recover through the visible Retry button.
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {decodeStoryMidi} from '../pages/story_music.mjs';
import {expandChordMidi} from '../pages/compact_chords.mjs';
const [site,output]=process.argv.slice(2);
const {chromium}=await import(pathToFileURL(process.env.DBA_PLAYWRIGHT));
const authority=JSON.parse(await fs.readFile(new URL('../pages/data/index.json',import.meta.url)));
const browser=await chromium.launch({headless:true,executablePath:process.env.DBA_CHROME});
const report={site,timestamp:new Date().toISOString(),cases:[],downloads:[]};
const ready=page=>page.waitForFunction(()=>{const button=document.getElementById('analyzeButton');return button&&!button.disabled;},{},{timeout:30000});
try{
 for(const [width,state,historyFallback] of [[320,0,false],[390,1,false],[768,2,false],[390,2,true]]){
  const context=await browser.newContext({viewport:{width,height:900},acceptDownloads:true});
  if(historyFallback)await context.addInitScript(()=>{
   Object.defineProperty(window,'sessionStorage',{get(){throw new DOMException('Blocked for test','SecurityError');}});
   if(!history.state)history.replaceState({unrelated:'preserved'},'');
  });
  const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
  let fail=true,failures=0,navigations=0;
  page.on('request',request=>{if(request.isNavigationRequest()&&request.frame()===page.mainFrame())navigations++;});
  await page.route('**/story_music.mjs*',route=>{if(fail){failures++;return route.fulfill({status:503,contentType:'text/plain',body:'Unavailable in this test'});}return route.continue();});
  try{
   await page.goto(site+'?text=Other%20shared%20sentence',{waitUntil:'domcontentloaded'});
   const retry=page.getByRole('button',{name:'Retry loading',exact:true});await retry.waitFor({state:'visible'});
   assert(failures>0);assert(await page.locator('#analyzeButton').isDisabled());
   assert.match(await page.locator('#serviceStatus').innerText(),/Translator files could not load/);
   const text='Nora did not anger Mira. ['+state+']';await page.locator('#sourceInput').fill(text);
   assert(await page.evaluate(()=>document.documentElement.scrollWidth)<=width+1);
   fail=false;const before=navigations;
   await Promise.all([page.waitForNavigation({waitUntil:'domcontentloaded'}),retry.click()]);await ready(page);
   assert.equal(navigations,before+1);assert.equal(await page.locator('#sourceInput').inputValue(),text);assert.equal(await retry.isVisible(),false);
   if(historyFallback)assert.deepEqual(await page.evaluate(()=>history.state),{unrelated:'preserved'});
   await page.locator('#analyzeButton').click();await ready(page);
   const add=page.getByRole('button',{name:'Add to song',exact:true}).filter({visible:true});await add.waitFor();await add.click();
   for(const arrangement of ['melody','chords']){
    await page.locator('#songArrangement').selectOption(arrangement);const pending=page.waitForEvent('download');await page.locator('#exportSong').click();
    const bytes=new Uint8Array(await fs.readFile(await (await pending).path()));
    const meaning=decodeStoryMidi(arrangement==='chords'?expandChordMidi(bytes,authority.atoms):bytes,authority.atoms);
    assert.equal(meaning.runtime_state,state);assert.equal(meaning.events[0].predicate,'CMP:51775eb8e0e1b2d768d7820d');
    assert.deepEqual(meaning.events[0].scopes,['time_before_speech','negation']);assert.deepEqual(meaning.events[0].arguments.map(a=>[a.role,a.entity]),[['cause',0],['experiencer',1]]);
    report.downloads.push({width,historyFallback,arrangement,state,status:'pass'});
   }
   assert.deepEqual(errors,[]);report.cases.push({width,state,historyFallback,moduleFailure:true,sentenceRestored:true,status:'pass'});
  }finally{await context.close();}
 }
 // A data failure still uses the existing in-place retry instead of reloading.
 const context=await browser.newContext({viewport:{width:390,height:900}}),page=await context.newPage();let fail=true,navigations=0;
 page.on('request',request=>{if(request.isNavigationRequest()&&request.frame()===page.mainFrame())navigations++;});
 await page.route('**/data/index.json',route=>fail?route.fulfill({status:503,contentType:'text/plain',body:'Unavailable in this test'}):route.continue());
 try{
  await page.goto(site,{waitUntil:'domcontentloaded'});const retry=page.getByRole('button',{name:'Retry loading',exact:true});await retry.waitFor({state:'visible'});
  assert.match(await page.locator('#serviceStatus').innerText(),/Translator could not load/);
  await page.locator('#sourceInput').fill('Keep this unfinished sentence.');const before=navigations;fail=false;await retry.click();await ready(page);
  assert.equal(navigations,before);assert.equal(await page.locator('#sourceInput').inputValue(),'Keep this unfinished sentence.');report.cases.push({dataFailure:true,reloaded:false,sentenceRestored:true,status:'pass'});
 }finally{await context.close();}
 report.status='pass';
}catch(error){report.status='fail';report.error=error.stack;throw error;}
finally{await browser.close();await fs.writeFile(output,JSON.stringify(report,null,2)+'\n');console.log({site,status:report.status,cases:report.cases.length,downloads:report.downloads.length,error:report.error});}
