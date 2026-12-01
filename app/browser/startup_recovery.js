// Inline in the browser release so recovery does not need another network file.
(()=>{
  const input=document.getElementById('sourceInput');
  const retry=document.getElementById('retryEngine');
  const status=document.getElementById('serviceStatus');
  if(!input||!retry||!status)return;
  const key='era-zero-startup-draft:'+location.pathname;
  const historyKey='eraZeroStartupDraft';
  function historyState(){
    const value=history.state;
    if(value!==null&&(typeof value!=='object'||Array.isArray(value)))throw Error('Unsupported history state');
    return {...value};
  }
  try{
    const draft=sessionStorage.getItem(key);
    if(draft!==null){if(!input.value)input.value=draft;sessionStorage.removeItem(key);}
  }catch{}
  try{
    const saved=history.state?.[historyKey];
    if(saved?.path===location.pathname&&typeof saved.text==='string'){
      if(!input.value)input.value=saved.text;
      const state=historyState();delete state[historyKey];history.replaceState(state,'');
    }
  }catch{}
  window.addEventListener('error',event=>{
    if(event.target?.id!=='translatorModule')return;
    status.textContent='Translator files could not load. Your sentence is still here. Choose Retry loading.';
    retry.hidden=false;
    retry.onclick=()=>{
      let saved=!input.value;
      if(!saved)try{sessionStorage.setItem(key,input.value);saved=true;}catch{}
      if(!saved)try{
        history.replaceState({...historyState(),[historyKey]:{path:location.pathname,text:input.value}},'');
        saved=true;
      }catch{}
      if(saved)location.reload();
      else status.textContent='This browser cannot retain the sentence during a reload. Copy your sentence, then reload this page. Your text is still here.';
    };
  },true);
})();
