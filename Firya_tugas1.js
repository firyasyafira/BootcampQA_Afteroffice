//klasifikasi usia
function kategoriUsia(usia) {
  if (usia >=0 && usia <=12){
    return "Anak-anak"
  } else if (usia >=13 && usia <=17){
    return "Remaja"
  } else if (usia >= 18 && usia <=59){
    return "Dewasa"
  } else if (usia >=60){
    return "Lansia"
  } else {
    return "Data Tidak Valid"
  }
}

//Untuk memasukkan data usia
let inputUsia = [5, 10, 15, 17, 45, 59, 65];

let dataUsia = {
  "Anak-anak" : 0, 
  "Remaja" : 0, 
  "Dewasa" : 0, 
  "Lansia" : 0
};

for (let i = 0; i < inputUsia.length; i++){
  let kategori = kategoriUsia(inputUsia[i])
  if (kategori in dataUsia) {
    dataUsia[kategori]++;
  }
}

//Menampilkan Hasil
  console.log("\n=== Hasil Kategori Usia ===");
  for (let kategori in dataUsia) {
      console.log(`${kategori}: ${dataUsia[kategori]}`);
    }