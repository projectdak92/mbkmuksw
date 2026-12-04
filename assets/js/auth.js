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
