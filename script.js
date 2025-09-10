// Fungsi untuk mengambil kutipan dari API
async function getQuote() {
  const quoteText = document.getElementById("quote");
  const characterText = document.getElementById("character");
  const animeText = document.getElementById("anime");

  // Tampilkan loading sementara
  quoteText.textContent = "Memuat...";
  characterText.textContent = "-";
  animeText.textContent = "-";

  try {
    const response = await fetch("https://katanime.vercel.app/api/getrandom");

    if (!response.ok) {
      throw new Error("Gagal mengambil data");
    }

    const data = await response.json();

    if (data.result && data.result.length > 0) {
      const quote = data.result[0];
      quoteText.textContent = `"${quote.indo}"`;
      characterText.textContent = quote.character || "Tidak diketahui";
      animeText.textContent = quote.anime || "Tidak diketahui";
    } else {
      quoteText.textContent = "Gagal mendapatkan kutipan.";
    }
  } catch (error) {
    console.error("Error:", error);
    quoteText.textContent = "Terjadi kesalahan saat memuat kutipan.";
    characterText.textContent = "-";
    animeText.textContent = "-";
  }
}

// Event listener untuk tombol
document.getElementById("new-quote").addEventListener("click", getQuote);

// Dapatkan kutipan pertama saat halaman dimuat
document.addEventListener("DOMContentLoaded", getQuote);
