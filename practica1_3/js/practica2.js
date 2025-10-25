const userInput = prompt('Ingresa el total de la factura:');
const billTotal = Number(userInput);

if (Number.isNaN(billTotal)) {
  console.error('El total ingresado no es un numero valido.');
} else {
  const TIP_PERCENTAGE = 0.1;
  const tipAmount = billTotal * TIP_PERCENTAGE;
  console.log(`Total de la factura: $${billTotal.toFixed(2)}, Propina: $${tipAmount.toFixed(2)}`);
}
