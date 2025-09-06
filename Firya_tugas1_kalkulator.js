const readline = require('readline');
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const tambah = (a, b) => a + b;
const kurang = (a, b) => a - b;
const kali = (a, b) => a * b;
const bagi = (a, b) => b !== 0 ? a / b : "Tidak bisa dibagi dengan nol";

console.log("Pilih Operasi :");
console.log("1. Penjumlahan");
console.log("2. Pengurangan");
console.log("3. Perkalian");
console.log("4. Pembagian");

rl.question("Pilih operasi (1-4): ", (operasi) => {
    operasi = parseInt(operasi);

rl.question("Angka 1: ", (angka1) => {
    angka1 = parseFloat(angka1);
    
rl.question("Angka 2: ", (angka2) => {
    angka2 = parseFloat(angka2);
let hasil;

    switch (operasi) {
        case 1:
          hasil = tambah(angka1, angka2);
          console.log(`Hasil: ${hasil}`);
          break;
        case 2:
          hasil = kurang(angka1, angka2);
          console.log(`Hasil: ${hasil}`);
          break;
        case 3:
          hasil = kali(angka1, angka2);
          console.log(`Hasil: ${hasil}`);
          break;
        case 4:
          hasil = bagi(angka1, angka2);
          console.log(`Hasil: ${hasil}`);
          break;
      }
      rl.close();
    });
  });
});