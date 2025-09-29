/* Updated script.js for real-time reversing */

const dom = {
    input: document.getElementById('inputText'),
    btnReverse: document.getElementById('btnReverse'),
    result: document.getElementById('result'),
    btnCopy: document.getElementById('btnCopy'),
    copyLabel: document.getElementById('copyLabel')
  };
  
  function reverseString(s){
    return Array.from(s).reverse().join('');
  }
  
  async function copyToClipboard(text){
    if(!navigator.clipboard){
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly','');
      ta.style.position='absolute';
      ta.style.left='-9999px';
      document.body.appendChild(ta);
      ta.select();
      try{
        const ok=document.execCommand('copy');
        document.body.removeChild(ta);
        return ok;
      }catch(e){
        document.body.removeChild(ta);
        return false;
      }
    }
    try{
      await navigator.clipboard.writeText(text);
      return true;
    }catch(e){return false;}
  }
  
  function showCopyFeedback(success){
    const btn=dom.btnCopy;
    btn.classList.add('copied');
    dom.copyLabel.textContent= success ? 'Copiado' : 'Error';
    setTimeout(()=>{
      btn.classList.remove('copied');
      dom.copyLabel.textContent='Copiar';
    },1600);
  }
  
  function updateResult(){
    const value=dom.input.value;
    const reversed=reverseString(value);
    dom.result.textContent = reversed || ' — Aquí aparecerá el resultado — ';
    dom.btnCopy.disabled=(reversed.length===0);
  
    // Show/hide Reverse button based on length > 3
    if(value.length>3){
      dom.btnReverse.classList.remove('hidden');
    }else{
      dom.btnReverse.classList.add('hidden');
    }
  }
  
  function handleCopy(){
    const text=dom.result.textContent;
    if(!text||text.includes('— Aquí aparecerá')) return;
    copyToClipboard(text).then(showCopyFeedback);
  }
  
  function init(){
    dom.input.addEventListener('input', updateResult);
    dom.btnReverse.addEventListener('click', updateResult);
    dom.btnCopy.addEventListener('click', handleCopy);
    dom.btnCopy.disabled=true;
  }
  
  // Initialize once DOM is ready (script is loaded with defer)
  init();