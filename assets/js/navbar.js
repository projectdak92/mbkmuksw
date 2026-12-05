function loadNavbar() {
  fetch('navbar.html')
    .then(res => {
      if (!res.ok) throw new Error('Gagal memuat navbar');
      return res.text();
    })
    .then(res => {
      document.body.insertAdjacentHTML('afterbegin', res);
      menuActive();
      loadUserProfile();
    })
    .catch(err => console.log(err));
}

function menuActive() {
  // Penanda Menu Aktif Otomatis sesuai File HTML yang Dibuka
  const navbar = document.querySelector('.custom-pill-navbar');
  const navLinks = document.querySelectorAll('.custom-pill-navbar .nav-link');
  const mobileBrandLabel = document.getElementById('mobile-brand-label');
  const navbarCollapse = document.getElementById('pillNavbarContent');

  // Inisialisasi Bootstrap Collapse (diletakkan di atas agar bisa dipanggil saat Swal muncul)
  let bsCollapse = null;
  if (navbarCollapse) {
    bsCollapse = new bootstrap.Collapse(navbarCollapse, {
      toggle: false,
    });
  }

  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const selectedTahun = localStorage.getItem('selectedTahunAjaran');

  navLinks.forEach((link) => {
    const linkHref = link.getAttribute('href');
    const isHomeLink = linkHref === './' || linkHref === 'index.html';

    // 1. Cek apakah link adalah halaman Home ("./" atau "index.html") untuk status active
    const isHomeMatch =
      (currentPage === 'index.html' || currentPage === '') && isHomeLink;

    if (linkHref.replace('./', '') === currentPage || isHomeMatch) {
      link.classList.add('active');
      if (mobileBrandLabel) {
        const iconClass = link.getAttribute('data-icon');
        const labelText = link.querySelector('span').textContent.trim();
        mobileBrandLabel.innerHTML = `<i class="bi ${iconClass}"></i><span>${labelText}</span>`;
      }
    } else {
      link.classList.remove('active');
    }

    // 2. Jika bukan menu Home dan belum ada tahun ajaran terpilih -> tampilkan Swal
    if (!isHomeLink && !selectedTahun) {
      link.addEventListener('click', function (e) {
        e.preventDefault();

        // Tutup menu dropdown mobile jika sedang terbuka
        if (navbarCollapse && navbarCollapse.classList.contains('show') && bsCollapse) {
          bsCollapse.hide();
        }

        Swal.fire({
          icon: 'warning', title: 'Tahun Ajaran Belum Dipilih',
          text: 'Silakan pilih salah satu kartu Tahun Ajaran terlebih dahulu sebelum membuka menu ini.',
          confirmButtonText: 'OK', confirmButtonColor: '#0077ff',
          customClass: { popup: 'rounded-4' }
        });
      });
    }
  });

  document.addEventListener('click', function (e) {
    if (navbar && navbarCollapse && bsCollapse) {
      const isClickInsideNavbar = navbar.contains(e.target);
      const isNavbarOpen = navbarCollapse.classList.contains('show');

      if (!isClickInsideNavbar && isNavbarOpen) {
        bsCollapse.hide();
      }
    }
  });
}

function loadUserProfile() {
  if (window.currentUser) {
    try {
      document.getElementById('nav-user-avatar').src = window.currentUser.picture;
      document.getElementById('dropdown-user-avatar').src = window.currentUser.picture;
      document.getElementById('dropdown-user-name').textContent = window.currentUser.name;
      document.getElementById('dropdown-user-email').textContent = window.currentUser.email;
    } catch (err) {
      console.error('Gagal memuat profil pengguna:', err);
    }
  }
}
