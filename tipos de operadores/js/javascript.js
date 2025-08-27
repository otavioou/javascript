// 19 - Mudança de tipo (Coerção)
console.log('5' + 5); //'55' - concatenação, número convertido para string
console.log('5' - 5); // 0 - subtração, string convertida para string
console.log('5' * 5); // 25 - multiplicação, string convertida para número
console.log('10' / 2);

let idade = 18;
if(idade >=18) {
   console.log("Maior idade");
} else {
    console.log("Menor idade");
}

let nota = 7;
if (nota>= 9) {
    console.log("excelente");
} else if (nota >= 6) {
    console.log("aprovado");
} else {
    console.log("reprovado");
}