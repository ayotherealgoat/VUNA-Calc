var left = '';
var operator = '';
var right = '';
let history = []; // Array to store calculation history
let wordPlaceholder = document.getElementById('word-result');
function appendToResult(value) {
    if (operator.length == 0) {
        left += value;
    } else {
        right += value;
    }
    updateResult();
}
function bracketToResult(value) {
    document.getElementById('result').value += value;
}
function operatorToResult(value) {
    if (right.length) {
        calculateResult();
    }
    operator = value;
    updateResult();
}
function clearResult() {
    left = '';
    right = '';
    operator = '';

    document.getElementById('word-text').innerHTML = '';
    updateResult();
    enableSpeakButton();
}

function updateResult() {
    document.getElementById('result').value = left + operator + right;
}

function numberToWords(numVal) {
    let words = '';
    const numberWord = {
        0: 'Zero', 1: 'One', 2: 'Two', 3: 'Three', 4: 'Four',
        5: 'Five', 6: 'Six', 7: 'Seven', 8: 'Eight', 9: 'Nine'
    };
    
    let numStr = numVal.toString();
    let wordArr = [];
    
    for (let i = 0; i < numStr.length; i++) {
        if (numStr[i] === '.') {
            wordArr.push('point');
        } else {
            wordArr.push(numberWord[numStr[i]]);
        }
    }
    
    document.getElementById('word-text').innerHTML = wordArr.join(' ');
    enableSpeakButton();
    // return ;
}

// Text-to-Speech Magic - Makes numbers talk!
function speakResult() {
    const speakBtn = document.getElementById('speak-btn');
    const textToSpeak = document.getElementById('word-text').innerHTML;

    // Stop any ongoing speech
    if (window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
        speakBtn.classList.remove('speaking');
        return;
    }

    // Create and configure speech
    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utterance.rate = 0.9;  // Slightly slower for clarity
    utterance.pitch = 1;
    utterance.volume = 1;

    // When speech starts
    utterance.onstart = function() {
        speakBtn.classList.add('speaking');
    };

    // When speech ends
    utterance.onend = function() {
        speakBtn.classList.remove('speaking');
    };

    // Launch the speech!
    window.speechSynthesis.speak(utterance);
}

// Enable speak button when result is ready
function enableSpeakButton() {
    const speakBtn = document.getElementById('speak-btn');
    const hasContent = document.getElementById('word-text').innerHTML.trim().length > 0;
    speakBtn.disabled = !hasContent;
}

function hardReset() {
    left = '';
    right = '';
    operator = '';

    document.getElementById('result').value = '';
    document.getElementById('word-text').innerHTML = '';
    enableSpeakButton();

    console.log("Calculator fully reset");
}

function calculateResult() {
    if (!left || !operator || !right) return;
    
    let result;
    left = parseFloat(left);
    right = parseFloat(right);
    
    switch(operator) {
        case '+':
            result = left + right;
            break;
        case '-':
            result = left - right;
            break;
        case '*':
            result = left * right;
            break;
        case '/':
            result = right !== 0 ? left / right : 0;
            break;
        default:
            return;
    }
    
    history.push(`${left} ${operator} ${right} = ${result}`);
    updateHistoryDisplay();
    
    left = result.toString();
    right = '';
    operator = '';
    updateResult();
    numberToWords(result);
}

function updateHistoryDisplay() {
    const historyContainer = document.getElementById('history');
    historyContainer.innerHTML = history.map(entry => `<li>${entry}</li>`).join('');
}

function clearHistory() {
    history = []; // Clear the history array
    updateHistoryDisplay(); // Update the display
}