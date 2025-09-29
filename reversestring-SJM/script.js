/* Updated script.js for real-time reversing */

const dom = {
    input: document.getElementById('inputText'),
    btnReverse: document.getElementById('btnReverse'),
    result: document.getElementById('result'),
    btnCopy: document.getElementById('btnCopy'),
    copyLabel: document.getElementById('copyLabel')
};

/**
 * Reverses a string using Array methods
 * @param {string} s - The string to reverse
 * @returns {string} The reversed string
 */
function reverseString(s) {
    return Array.from(s).reverse().join('');
}

/**
 * Copies text to clipboard with fallback for older browsers
 * @param {string} text - The text to copy to clipboard
 * @returns {Promise<boolean>} Promise that resolves to true if successful, false otherwise
 */
async function copyToClipboard(text) {
    if (!navigator.clipboard) {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'absolute';
        ta.style.left = '-9999px';
        document.body.appendChild(ta);
        ta.select();
        try {
            const ok = document.execCommand('copy');
            document.body.removeChild(ta);
            return ok;
        } catch (e) {
            document.body.removeChild(ta);
            return false;
        }
    }
    try {
        await navigator.clipboard.writeText(text);
        return true;
    } catch (e) {
        return false;
    }
}

/**
 * Shows visual feedback when copy operation completes
 * @param {boolean} success - Whether the copy operation was successful
 * @returns {void}
 */
function showCopyFeedback(success) {
    const btn = dom.btnCopy;
    btn.classList.add('copied');
    dom.copyLabel.textContent = success ? 'Copiado' : 'Error';
    setTimeout(() => {
        btn.classList.remove('copied');
        dom.copyLabel.textContent = 'Copiar';
    }, 1600);
}

/**
 * Updates the result display and button states based on input value
 * Shows/hides reverse button based on input length and updates result text
 * @returns {void}
 */
function updateResult() {
    const value = dom.input.value;
    const reversed = reverseString(value);
    dom.result.textContent = reversed || ' — Aquí aparecerá el resultado — ';
    dom.btnCopy.disabled = (reversed.length === 0);

    // Show/hide Reverse button based on length > 3
    if (value.length > 3) {
        dom.btnReverse.classList.remove('hidden');
    } else {
        dom.btnReverse.classList.add('hidden');
    }
}

/**
 * Handles copy button click event
 * Copies the current result text to clipboard and shows feedback
 * @returns {void}
 */
function handleCopy() {
    const text = dom.result.textContent;
    if (!text || text.includes('— Aquí aparecerá')) return;
    copyToClipboard(text).then(showCopyFeedback);
}

/**
 * Initializes the application by setting up event listeners and initial state
 * Registers all necessary event handlers and calls updateResult to sync UI
 * @returns {void}
 */
function init() {
    dom.input.addEventListener('input', updateResult);
    dom.btnReverse.addEventListener('click', updateResult);
    dom.btnCopy.addEventListener('click', handleCopy);
    dom.btnCopy.disabled = true;
    
    // Initialize UI state to sync with any pre-filled values
    updateResult();
}

// Initialize once DOM is ready (script is loaded with defer)
init();