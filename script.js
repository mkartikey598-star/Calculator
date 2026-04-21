let expression = '';
let justCalculated = false;
const resultEl = document.getElementById('result');
const exprEl   = document.getElementById('expression');
const display  = document.getElementById('display');
function updateDisplay() {
  if (expression === '') {
    resultEl.textContent = '0';
    exprEl.textContent = '';
  } else {
    resultEl.textContent = expression;
    exprEl.textContent = '';
  }
  resultEl.classList.remove('error');
}
function showError(msg) {
  resultEl.textContent = msg;
  resultEl.classList.add('error');
  exprEl.textContent = '';
  display.classList.remove('shake');
  void display.offsetWidth;
  display.classList.add('shake');
  expression = '';
  justCalculated = false;
}
function appendDigit(d) {
  if (justCalculated) {
    expression = '';
    justCalculated = false;
  }
  const parts = expression.split(/[\+\-\*\/]/);
  const last = parts[parts.length - 1];
  if (last === '0' && d === '0') return;
  if (last === '0' && d !== '.') {
    expression = expression.slice(0, -1);
  }
  expression += d;
  updateDisplay();
}
function appendDot() {
  if (justCalculated) { expression = '0'; justCalculated = false; }
  const parts = expression.split(/[\+\-\*\/]/);
  const last = parts[parts.length - 1];
  if (last.includes('.')) return;
  if (last === '') expression += '0';
  expression += '.';
  updateDisplay();
}
function appendOperator(op) {
  if (expression === '' && op !== '-') return;
  justCalculated = false;
  const lastChar = expression.slice(-1);
  if (['+','-','*','/'].includes(lastChar)) {
    expression = expression.slice(0, -1);
  }
  expression += op;
  updateDisplay();
}
function clearAll() {
  expression = '';
  justCalculated = false;
  resultEl.textContent = '0';
  exprEl.textContent = '';
  resultEl.classList.remove('error');
}
function calculate() {
  if (expression === '') return;
  if (/\/\s*0(\D|$)/.test(expression)) {
    showError('Division by zero');
    return;
  }
  try {
    const result = Function('"use strict"; return (' + expression + ')')();
    if (!isFinite(result)) { showError('Math Error'); return; }
    const rounded = parseFloat(result.toPrecision(12));
    exprEl.textContent = expression + ' =';
    resultEl.textContent = rounded;
    resultEl.classList.remove('error');
    expression = String(rounded);
    justCalculated = true;
  } catch(e) {
    showError('Syntax Error');
  }
}
document.addEventListener('keydown', e => {
  if (e.key >= '0' && e.key <= '9') appendDigit(e.key);
  else if (e.key === '.') appendDot();
  else if (e.key === '+') appendOperator('+');
  else if (e.key === '-') appendOperator('-');
  else if (e.key === '*') appendOperator('*');
  else if (e.key === '/') { e.preventDefault(); appendOperator('/'); }
  else if (e.key === 'Enter' || e.key === '=') calculate();
  else if (e.key === 'Escape') clearAll();
  else if (e.key === 'Backspace') {
    expression = expression.slice(0, -1);
    updateDisplay();
  }
});








   

