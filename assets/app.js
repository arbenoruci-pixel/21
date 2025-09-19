
// TEPIHA — STATIC BUNDLE CORE
(function(){
  const DRAFT_KEY = 'tepiha:draft_v1';

  function saveDraftAtomic(data){
    try{
      if(saveDraftAtomic._t) clearTimeout(saveDraftAtomic._t);
      saveDraftAtomic._t = setTimeout(()=>{
        localStorage.setItem(DRAFT_KEY, JSON.stringify(data));
        localStorage.setItem(DRAFT_KEY+':ts', String(Date.now()));
      }, 120);
    }catch(e){ console.error(e); }
  }
  function loadDraft(){
    try{
      const raw = localStorage.getItem(DRAFT_KEY);
      return raw ? JSON.parse(raw) : null;
    }catch(e){ console.error(e); return null; }
  }
  function clearDraft(){
    localStorage.removeItem(DRAFT_KEY);
    localStorage.removeItem(DRAFT_KEY+':ts');
  }

  function parseNum(x){
    if(x==null) return 0;
    const v = parseFloat(String(x).replace(',', '.'));
    return isNaN(v) ? 0 : v;
  }

  function calcTotals(pieces, pricePerSqm){
    const cleaned = pieces.map(parseNum);
    const totalSqm = cleaned.reduce((a,b)=>a+b,0);
    const totalPrice = Math.round(totalSqm*parseNum(pricePerSqm)*100)/100;
    return { totalSqm, totalPrice };
  }

  // Expose to window for inline handlers on static pages
  window.Tepiha = {
    saveDraftAtomic, loadDraft, clearDraft, calcTotals, parseNum
  };
})();
