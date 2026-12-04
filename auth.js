// Memeriksa apakah pengguna sudah login
async function wajibLogin() {
  const { data, error } = await db.auth.getUser();

  // Jika tidak ada sesi atau terjadi error
  if (error || !data.user) {
    window.location.replace("login.html");
    return null;
  }

  return data.user;
}

// Proses logout
async function logoutKasir() {
  const konfirmasi = confirm("Apakah kamu yakin ingin logout?");

  if (!konfirmasi) {
    return;
  }

  const { error } = await db.auth.signOut();

  if (error) {
    alert("Gagal logout: " + error.message);
    return;
  }

  window.location.replace("login.html");
}
