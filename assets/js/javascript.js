document.addEventListener("DOMContentLoaded", async () => {
  // Muat navbar.html ke dalam #navbar-placeholder terlebih dahulu
  const navbarPlaceholder = document.getElementById("navbar-placeholder");
  if (navbarPlaceholder) {
    try {
      const response = await fetch("navbar.html");
      if (response.ok) {
        navbarPlaceholder.innerHTML = await response.text();
      }
    } catch (error) {
      console.error("Gagal memuat navbar.html:", error);
    }
  }

  // Muat data pengguna dari localStorage
  const savedProfile = localStorage.getItem("userProfile");
  if (savedProfile) {
    try {
      const user = JSON.parse(savedProfile);
      const navAvatar = document.getElementById("nav-user-avatar");
      const dropdownAvatar = document.getElementById("dropdown-user-avatar");
      const dropdownName = document.getElementById("dropdown-user-name");
      const dropdownEmail = document.getElementById("dropdown-user-email");
      const welcomeName = document.getElementById("welcome-user-name");

      if (navAvatar) navAvatar.src = user.avatar;
      if (dropdownAvatar) dropdownAvatar.src = user.avatar;
      if (dropdownName) dropdownName.textContent = user.name;
      if (dropdownEmail) dropdownEmail.textContent = user.email;
      if (welcomeName) welcomeName.textContent = user.name;
    } catch (e) {
      console.error("Gagal memuat profil pengguna:", e);
    }
  }

  // Tombol Logout
  const btnLogout = document.getElementById("btn-logout");
  if (btnLogout) {
    btnLogout.addEventListener("click", function () {
      localStorage.removeItem("isLoggedIn");
      localStorage.removeItem("userProfile");
      localStorage.removeItem("selectedTahunAjaran");
      window.location.replace("auth.html");
    });
  }

  // Penanda Menu Aktif Otomatis sesuai File HTML yang Dibuka
  const navbar = document.querySelector(".custom-pill-navbar");
  const navLinks = document.querySelectorAll(".custom-pill-navbar .nav-link");
  const mobileBrandLabel = document.getElementById("mobile-brand-label");
  const navbarCollapse = document.getElementById("pillNavbarContent");

  // Inisialisasi Bootstrap Collapse (diletakkan di atas agar bisa dipanggil saat Swal muncul)
  let bsCollapse = null;
  if (navbarCollapse) {
    bsCollapse = new bootstrap.Collapse(navbarCollapse, {
      toggle: false,
    });
  }

  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  const selectedTahun = localStorage.getItem("selectedTahunAjaran");

  navLinks.forEach((link) => {
    const linkHref = link.getAttribute("href");
    const isHomeLink = linkHref === "./" || linkHref === "index.html";

    // 1. Cek apakah link adalah halaman Home ("./" atau "index.html") untuk status active
    const isHomeMatch =
      (currentPage === "index.html" || currentPage === "") && isHomeLink;

    if (linkHref === currentPage || isHomeMatch) {
      link.classList.add("active");
      if (mobileBrandLabel) {
        const iconClass = link.getAttribute("data-icon");
        const labelText = link.querySelector("span").textContent.trim();
        mobileBrandLabel.innerHTML = `<i class="bi ${iconClass}"></i><span>${labelText}</span>`;
      }
    } else {
      link.classList.remove("active");
    }

    // 2. Jika bukan menu Home dan belum ada tahun ajaran terpilih -> tampilkan Swal
    if (!isHomeLink && !selectedTahun) {
      link.addEventListener("click", function (e) {
        e.preventDefault();

        // Tutup menu dropdown mobile jika sedang terbuka
        if (navbarCollapse && navbarCollapse.classList.contains("show") && bsCollapse) {
          bsCollapse.hide();
        }

        Swal.fire({
          icon: "warning",
          title: "Tahun Ajaran Belum Dipilih",
          text: "Silakan pilih salah satu kartu Tahun Ajaran terlebih dahulu sebelum membuka menu ini.",
          confirmButtonText: "Pilih Sekarang",
          confirmButtonColor: "#0077ff",
          customClass: {
            popup: "rounded-4"
          }
        });
      });
    }
  });

  // Simpan tahun ajaran ke localStorage saat tombol "Buka Data" pada kartu diklik
  const btnPilihTahun = document.querySelectorAll(".btn-pilih-tahun");
  btnPilihTahun.forEach((btn) => {
    btn.addEventListener("click", function () {
      const tahun = this.getAttribute("data-tahun");
      if (tahun) {
        localStorage.setItem("selectedTahunAjaran", tahun);
      }
    });
  });


  document.addEventListener("click", function (e) {
    if (navbar && navbarCollapse && bsCollapse) {
      const isClickInsideNavbar = navbar.contains(e.target);
      const isNavbarOpen = navbarCollapse.classList.contains("show");

      if (!isClickInsideNavbar && isNavbarOpen) {
        bsCollapse.hide();
      }
    }
  });
});
