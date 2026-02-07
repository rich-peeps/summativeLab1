const history = [];
function addToHistory(operand1, operand2, operator, result) {
  const entry = {
    operand1: operand1,
    operand2: operand2,
    operator: operator,
    result: result,
  };
  history.push(entry);
}
function add(a, b) {
  const result = a + b;
  addToHistory(a, b, '+', result);
  return result;
}
function subtract(a, b) {
  const result = a - b;
  addToHistory(a, b, '-', result);
  return result;
}
function multiply(a, b) {
  const result = a * b;
  addToHistory(a, b, '*', result);
  return result;
}
function divide(a, b) {
  if (b === 0) {
    console.log('Error: Division by zero is not allowed.');
    return null;
  }
  const result = a / b;
  addToHistory(a, b, '/', result);
  return result;
}
function displayHistory() {
  if (history.length === 0) {
    console.log('No stored calculations.');
    return;
  }
  console.log('Calculation History:');
  for (let i = 0; i < history.length; i++) {
    const entry = history[i];
    console.log(
      `${i + 1}: ${entry.operand1} ${entry.operator} ${entry.operand2} = ${entry.result}`
    );
  }
}
add(7, 3);
subtract(10, 5);
multiply(2, 5);
divide(20, 4);

