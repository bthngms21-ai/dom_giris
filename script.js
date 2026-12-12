const giris = document.querySelector("#gorev-girisi");
const buton = document.querySelector("#ekle-butonu");
const liste = document.querySelector("#gorev-listesi");

// Ekleme işlemini tek bir fonksiyonda topladık
function gorevEkle() {
  const metin = giris.value.trim(); // Boşlukları temizle
  
  if (metin === "") return; // Kutu boşsa hiçbir şey yapma

  const eleman = document.createElement("li");
  eleman.textContent = metin;
  eleman.addEventListener("click", () => {
  eleman.classList.toggle("bitti");
});
const silButonu = document.createElement("button");
silButonu.textContent = "Sil";

silButonu.addEventListener("click", () => {
  eleman.remove();
});

eleman.append(silButonu);
  liste.append(eleman);
  giris.value = "";
  
}

// 1. Butona tıklandığında çalıştır
buton.addEventListener("click", gorevEkle);

// 2. Input içinde Enter'a basıldığında çalıştır
giris.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    gorevEkle();
  }
});


