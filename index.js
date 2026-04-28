function calcularDobro(numero) {
  return numero * 2;
}

const meuNumero = 5;

console.log('O dobro do numero', meuNumero, 'é', calcularDobro(meuNumero));

function calcularMedia(nota01, nota02, nota03) {
  return (nota01 + nota02 + nota03) / 3;
}

const nota01 = 10;
const nota02 = 4;
const nota03 = 7;

console.log('A media das notas é', calcularMedia(nota01, nota02, nota03));
