/*
  script.js
  - Small, well-scoped functions following Single Responsibility principles.
  - Comments are in English describing each function's purpose.
*/

// Cache DOM nodes to avoid repeated queries
const dom = {
    input: document.getElementById('inputText'),
    btnReverse: document.getElementById('btnReverse'),
    result: document.getElementById('result'),
    btnCopy: document.getElementById('btnCopy'),
    copyLabel: document.getElementById('copyLabel')
  };
  
  // --- Utility functions ---
  
  /**
   * Reverse a string while preserving exact characters (case, accents, spaces).
   * @param {string} s - input string
   * @returns {string} reversed string
   */
  function reverseString(s){
    // split by codepoints to properly handle surrogate pairs
    return Array.from(s).reverse().join('');
  }
  
  /**
   * Safely copy text to clipboard using navigator.clipboard when available.
   * Returns a Promise that resolves to true/false on success/failure.
   * @param {string} text
   */
  async function copyToClipboard(text){
    if(!navigator.clipboard) {
      // Fallback: create a temporary textarea
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'absolute';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      try{
        const ok = document.execCommand('copy');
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
    }catch(e){
      return false;
    }
  }
  
  /**
   * Show visual feedback on the copy button for a short period.
   * @param {boolean} success
   */
  function showCopyFeedback(success){
    const btn = dom.btnCopy;
    if(success){
      btn.classList.add('copied');
      dom.copyLabel.textContent = 'Copiado';
    }else{
      // simple failure feedback
      dom.copyLabel.textContent = 'Error';
      btn.classList.add('copied');
    }
  
    // revert after 1.6s
    setTimeout(()=>{
      btn.classList.remove('copied');
      dom.copyLabel.textContent = 'Copiar';
    },1600);
  }
  
  // --- UI handling functions ---
  
  /**
   * Read input, produce reversed value, and update the UI.
   */
  function handleReverse(){
    const value = dom.input.value;
    const reversed = reverseString(value);
    dom.result.textContent = reversed || ' — Aquí aparecerá el resultado — ';
  
    // Enable copy button only if there's something to copy
    dom.btnCopy.disabled = (reversed.length === 0);
  }
  
  /**
   * Handle copy button click event: copy result text and show feedback.
   */
  async function handleCopy(){
    const text = dom.result.textContent;
    if(!text || text.trim().length === 0 || text.includes('— Aquí aparecerá')) return;
  
    const ok = await copyToClipboard(text);
    showCopyFeedback(ok);
  }
  
  // --- Wiring events (one-time setup) ---
  function init(){
    // keep functions small and focused
    dom.btnReverse.addEventListener('click', handleReverse);
    dom.btnCopy.addEventListener('click', handleCopy);
  
    // Allow Enter key to trigger reverse while focused in input
    dom.input.addEventListener('keydown', (e) => {
      if(e.key === 'Enter'){
        e.preventDefault();
        handleReverse();
      }
    });
  
    // initialize copy button state
    dom.btnCopy.disabled = true;
  }
  
  // Initialize once DOM is ready (script is loaded with defer)
  init();