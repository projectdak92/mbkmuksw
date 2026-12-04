document.addEventListener("DOMContentLoaded", () => {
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
      window.location.replace("auth.html");
    });
  }

  // Penanda Menu Aktif Otomatis sesuai File HTML yang Dibuka
  const navbar = document.querySelector(".custom-pill-navbar");
  const navLinks = document.querySelectorAll(".custom-pill-navbar .nav-link");
  const mobileBrandLabel = document.getElementById("mobile-brand-label");
  const navbarCollapse = document.getElementById("pillNavbarContent");

  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  navLinks.forEach((link) => {
    const linkHref = link.getAttribute("href");
    
    // Cek apakah link adalah halaman Home ("./" atau "index.html")
    const isHomeMatch =
      (currentPage === "index.html" || currentPage === "") &&
      (linkHref === "./" || linkHref === "index.html");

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
  });


  // Tutup menu dropdown mobile otomatis saat mengetuk area di luar navbar
  let bsCollapse = null;
  if (navbarCollapse) {
    bsCollapse = new bootstrap.Collapse(navbarCollapse, {
      toggle: false,
    });
  }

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
