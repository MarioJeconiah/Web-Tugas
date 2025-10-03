const nama = prompt("Masukkan nama anda");
const Hobi = prompt("Masukkan hobi anda");
const tentangKamu = prompt("Jelaskan apa saja tentang kamu");

document.getElementById("user").innerHTML +=
  "<h3><b>Nama user:</b> " + nama + "</h3>" +
  "<p><b>Hobi:</b> " + Hobi + "</p>" +
  "<p>" + tentangKamu + "</p>" ;

// console.log(nama + Hobi + tentangKamu);
