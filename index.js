

const nombre = "Agustin";
const apellido = "Rueda";
console.log("Nombre completo:", nombre, apellido);


for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) {
    console.log("Par:", i);
  }
}


let suma = 0;
for (let i = 5; i <= 20; i++) {
  suma += i;
}
console.log("Suma:", suma);


for (let num = 1; num <= 100; num++) {
  let esPrimo = true;

  if (num <= 1) esPrimo = false;

  for (let i = 2; i < num; i++) {
    if (num % i === 0) {
      esPrimo = false;
      break;
    }
  }

  if (esPrimo) {
    console.log("Primo:", num);
  }
}


let a = 0;
let b = 1;

for (let i = 0; i < 10; i++) {
  console.log("Fibonacci:", a);
  let temp = a + b;
  a = b;
  b = temp;
}