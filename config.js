// ===== ISI DENGAN DATA DARI SUPABASE =====
// Supabase -> Project Settings -> API
var SUPABASE_URL = "https://cgnvofbphoyryfzicehr.supabase.co";
var SUPABASE_KEY = "sb_publishable_Ufo-Zo6bT5LMrV3wUCypqw_il0U3TKC";

// koneksi ke database (pengganti config.php)
var db = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// ubah angka jadi format rupiah, contoh: 15000 -> Rp 15.000
function rupiah(angka) {
  return "Rp " + Number(angka || 0).toLocaleString("id-ID");
}

// ubah tanggal dari database jadi format Indonesia
function tanggal(waktu) {
  return new Date(waktu).toLocaleString("id-ID", { timeZone: "Asia/Jakarta" });
}

// pengganti htmlspecialchars() di PHP
function esc(teks) {
  var div = document.createElement("div");
  div.textContent = teks == null ? "" : teks;
  return div.innerHTML;
}
