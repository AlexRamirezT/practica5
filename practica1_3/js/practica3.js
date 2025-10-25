/*
const userInput = prompt('Ingresa el total de la factura:');
const billTotal = Number(userInput);
*/

const billTotals = [50, 150, 20, 500, 75];
const tips = [];

for (let i = 0; i < billTotals.length; i += 1) {
  const billAmount = billTotals[i];
  let tipPercentage;

  if (billAmount > 75) {
    tipPercentage = 0.1;
  } else if (billAmount >= 30) {
    tipPercentage = 0.2;
  } else {
    tipPercentage = 0.3;
  }

  const tipAmount = billAmount * tipPercentage;
  tips.push(tipAmount);
}

for (let i = 0; i < billTotals.length; i += 1) {
  const total = billTotals[i];
  const tipAmount = tips[i];
  console.log(`Total de la factura: $${total.toFixed(2)}, Propina: $${tipAmount.toFixed(2)}`);
}
