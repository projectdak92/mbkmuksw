/*
document.addEventListener("DOMContentLoaded", () => {
  const btnGoogleLogin = document.getElementById("btn-google-login");
  if (btnGoogleLogin) {
    btnGoogleLogin.addEventListener("click", function () {
      // Simulasi efek loading tombol Google
      this.disabled = true;
      this.innerHTML = `<span class="spinner-border spinner-border-sm text-primary" role="status" aria-hidden="true"></span><span>Menghubungkan ke Google...</span>`;

      // Data profil contoh (dapat diganti dari respon Google OAuth asli)
      const userData = {
        name: "Budi Santoso",
        email: "budi.santoso@gmail.com",
        avatar:
          "https://ui-avatars.com/api/?name=Budi+Santoso&background=0077ff&color=fff&size=128&bold=true",
      };

      setTimeout(() => {
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("userProfile", JSON.stringify(userData));
        window.location.replace("index.html");
      }, 600);
    });
    return; // Hentikan eksekusi skrip halaman utama jika sedang di auth.html
  }
});
*/

const CLIENT_ID = "22029951428-0v6mpbpuchlqknun88hn0ecljurg5v1l.apps.googleusercontent.com";
const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbz-3MPKbek1YselH8k9dOWtAjcO12brjOzG8H7yngX7FdLZPDeDWM1Jjs_7nOPUpywgNA/exec";
let tokenClient;

window.onload = function() {
  // Inisialisasi OAuth 2.0 Token Client
  tokenClient = google.accounts.oauth2.initTokenClient({
    client_id: CLIENT_ID,
    scope: 'https://www.googleapis.com/auth/userinfo.email https://www.googleapis.com/auth/userinfo.profile',
    callback: async (tokenResponse) => {
      if (tokenResponse && tokenResponse.access_token) {
        await ambilDataProfil(tokenResponse.access_token);
      }
    },
  });
};

// Memicu pop-up pilihan akun tanpa mencabut izin
function loginGoogle() {
  tokenClient.requestAccessToken({ prompt: 'select_account' });
}

// Mengambil nama, email, dan foto profil
async function ambilDataProfil(accessToken) {
  try {
    // Kirim access_token lewat URL agar tidak memicu CORS preflight
    const res = await fetch(`https://www.googleapis.com/oauth2/v3/userinfo?access_token=${accessToken}`);
    
    if (!res.ok) throw new Error("Gagal mengambil data");
    
    const userData = await res.json();
    localStorage.setItem("userProfile", JSON.stringify({ name: userData.name, email: userData.email, avatar: userData.picture }));
    localStorage.setItem("isLoggedIn", "true");
    window.location.replace('./');

    //kirimKeLog(nama, email);
  } catch (error) {
    console.error(error);
  }
}

// Mengirim log ke Google Sheets
function kirimKeLog(nama, email) {
  document.getElementById("status").innerText = "Menyimpan ke log...";
  fetch(SCRIPT_URL, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: nama, email: email })
  })
  .then(() => {
    document.getElementById("status").innerText = "Data berhasil tercatat di log.";
  })
  .catch(() => {
    document.getElementById("status").innerText = "Gagal mengirim log.";
  });
}
