// Ambil elemen tombol dan modal
const btnTambah = document.querySelector('#btn-tambah');
const modal = document.querySelector('#modal-input');

// Saat tombol diklik, hilangkan class 'hidden' di modal
btnTambah.addEventListener('click', () => {
    modal.classList.remove('hidden');
});

// Logika simpan data
function simpanJadwal() {
    alert("Jadwal berhasil disimpan!");
    modal.classList.add('hidden');
}