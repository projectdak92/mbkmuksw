document.addEventListener('DOMContentLoaded', () => {
  loadNavbar();

  // Simpan tahun ajaran ke localStorage saat tombol "Buka Data" pada kartu diklik
  const btnPilihTahun = document.querySelectorAll('.btn-pilih-tahun');
  btnPilihTahun.forEach((btn) => {
    btn.addEventListener('click', function () {
      const tahun = this.getAttribute('data-tahun');
      if (tahun) {
        localStorage.setItem('selectedTahunAjaran', tahun);
      }
    });
  });
});
