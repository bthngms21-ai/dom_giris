function mesajVer() {
  console.log("Fonksiyon çalıştı!");
}

setTimeout(mesajVer, 2000);     // 2 saniye sonra çalışır
setTimeout(mesajVer(), 2000);   // hemen çalışır