/**
 * ============================================================
 *  script.js — Form Nilai Mahasiswa
 *  Praktikum Dasar Pemrograman Web
 * ============================================================
 *
 *  File ini menangani:
 *    1. Pengambilan nilai dari form menggunakan DOM
 *    2. Validasi input (nama, UTS, UAS)
 *    3. Perhitungan rata-rata
 *    4. Penentuan indeks nilai (A–E)
 *    5. Penampilan hasil ke textbox readonly
 *    6. Alert melalui modal kustom
 * ============================================================
 */


/* ============================================================
   BAGIAN 1 — PENGAMBILAN ELEMEN DOM
   ============================================================
   JAWABAN PERTANYAAN 2 (DOM):
   `document.getElementById('id')` mengembalikan referensi ke
   elemen HTML. Setelah itu, `.value` membaca isi textbox.

   Kita simpan referensi elemen di variabel agar tidak perlu
   memanggil getElementById berulang kali (lebih efisien).
   ============================================================ */

const elNama   = document.getElementById('nama');
const elUTS    = document.getElementById('uts');
const elUAS    = document.getElementById('uas');
const elIndeks = document.getElementById('indeks');      // readonly

// Elemen tampilan hasil
const elRataDisplay = document.getElementById('rata-display');
const elGradeChip   = document.getElementById('gradeChip');
const elGradeLetter = document.getElementById('gradeLetter');
const elGradeLabel  = document.getElementById('gradeLabel');
const elGradeRange  = document.getElementById('gradeRange');

// Elemen pesan error inline
const errNama = document.getElementById('err-nama');
const errUTS  = document.getElementById('err-uts');
const errUAS  = document.getElementById('err-uas');


/* ============================================================
   BAGIAN 2 — FUNGSI TAMPIL ALERT (Modal Kustom)
   ============================================================
   Menggantikan window.alert() bawaan browser agar tampilannya
   konsisten dengan desain form.
   ============================================================ */

function tampilAlert(judul, pesan) {
  document.getElementById('modal-title').textContent = judul;
  document.getElementById('modal-msg').textContent   = pesan;
  document.getElementById('overlay').classList.add('show');
}

function tutupModal() {
  document.getElementById('overlay').classList.remove('show');
}


/* ============================================================
   BAGIAN 3 — FUNGSI VALIDASI
   ============================================================ */

/**
 * clearErrors()
 * Membersihkan semua tanda error sebelum validasi baru dijalankan.
 */
function clearErrors() {
  [elNama, elUTS, elUAS].forEach(el => el.classList.remove('error'));
  [errNama, errUTS, errUAS].forEach(el => {
    el.textContent = '';
    el.classList.remove('visible');
  });
}

/**
 * tandaiError(elInput, elMsg, pesan)
 * Memberi gaya merah pada input dan menampilkan pesan error di bawahnya.
 */
function tandaiError(elInput, elMsg, pesan) {
  elInput.classList.add('error');
  elMsg.textContent = pesan;
  elMsg.classList.add('visible');
}

/**
 * validasiForm()
 * Menjalankan semua validasi secara berurutan.
 * Mengembalikan `true` jika semua valid, `false` jika ada yang gagal.
 *
 * JAWABAN PERTANYAAN 6 (Event Handling):
 * Fungsi ini dipanggil SAAT TOMBOL DIKLIK (onclick di HTML).
 * Pendekatan ini lebih baik daripada `oninput` karena:
 *   - Pengguna bisa menyelesaikan ketikan tanpa gangguan error dini.
 *   - Validasi menyeluruh terjadi sekali di akhir pengisian.
 * Alternatif: gunakan `onblur` per-field untuk validasi saat
 * fokus pindah, cocok untuk form yang lebih panjang.
 */
function validasiForm() {
  clearErrors();

  const nama  = elNama.value.trim();
  const uts   = elUTS.value.trim();
  const uas   = elUAS.value.trim();

  let valid = true;

  /* -- Validasi 1: Cek field kosong ---------------------------------- */
  if (nama === '') {
    tandaiError(elNama, errNama, 'Nama mahasiswa tidak boleh kosong.');
    tampilAlert('Field Kosong', 'Nama mahasiswa wajib diisi.');
    return false;
  }
  if (uts === '') {
    tandaiError(elUTS, errUTS, 'Nilai UTS tidak boleh kosong.');
    tampilAlert('Field Kosong', 'Nilai UTS wajib diisi.');
    return false;
  }
  if (uas === '') {
    tandaiError(elUAS, errUAS, 'Nilai UAS tidak boleh kosong.');
    tampilAlert('Field Kosong', 'Nilai UAS wajib diisi.');
    return false;
  }

  /* -- Validasi 2: Nama tidak boleh mengandung angka -----------------
     JAWABAN PERTANYAAN 4 (Validasi String):
     Cara paling efektif: Regex /[0-9]/ atau /\d/
       - /[0-9]/.test(string)  → true jika ada karakter angka
       - \d adalah shorthand untuk [0-9]
     Regex .test() mengembalikan boolean dan sangat cepat
     dibanding loop manual atau parseInt().
  -------------------------------------------------------------------- */
  if (/\d/.test(nama)) {
    tandaiError(elNama, errNama, 'Nama tidak boleh mengandung angka.');
    tampilAlert('Nama Tidak Valid', 'Nama mahasiswa tidak boleh mengandung angka. Contoh yang benar: "Budi Santoso".');
    return false;
  }

  /* -- Validasi 3 & 4: Nilai UTS harus angka dan ≤ 100 ---------------
     JAWABAN PERTANYAAN 5 (Validasi Angka):
     Langkah:
       a. isNaN(value) → true jika bukan angka valid
       b. parseFloat() mengubah string ke angka desimal
       c. Cek apakah hasilnya > 100
     Kita pakai isNaN() dan parseFloat() bukan parseInt() agar
     nilai desimal seperti 75.5 juga diterima.
  -------------------------------------------------------------------- */
  if (isNaN(uts) || uts === '') {
    tandaiError(elUTS, errUTS, 'Nilai UTS harus berupa angka.');
    tampilAlert('Nilai Tidak Valid', 'Nilai UTS harus berupa angka, bukan teks.');
    return false;
  }
  if (parseFloat(uts) > 100) {
    tandaiError(elUTS, errUTS, 'Nilai UTS tidak boleh lebih dari 100.');
    tampilAlert('Nilai Melebihi Batas', 'Nilai UTS maksimal adalah 100.');
    return false;
  }
  if (parseFloat(uts) < 0) {
    tandaiError(elUTS, errUTS, 'Nilai UTS tidak boleh negatif.');
    tampilAlert('Nilai Tidak Valid', 'Nilai UTS tidak boleh kurang dari 0.');
    return false;
  }

  if (isNaN(uas) || uas === '') {
    tandaiError(elUAS, errUAS, 'Nilai UAS harus berupa angka.');
    tampilAlert('Nilai Tidak Valid', 'Nilai UAS harus berupa angka, bukan teks.');
    return false;
  }
  if (parseFloat(uas) > 100) {
    tandaiError(elUAS, errUAS, 'Nilai UAS tidak boleh lebih dari 100.');
    tampilAlert('Nilai Melebihi Batas', 'Nilai UAS maksimal adalah 100.');
    return false;
  }
  if (parseFloat(uas) < 0) {
    tandaiError(elUAS, errUAS, 'Nilai UAS tidak boleh negatif.');
    tampilAlert('Nilai Tidak Valid', 'Nilai UAS tidak boleh kurang dari 0.');
    return false;
  }

  return true; // Semua validasi lolos
}


/* ============================================================
   BAGIAN 4 — LOGIKA PERHITUNGAN
   ============================================================ */

/**
 * hitungRataRata(uts, uas)
 * Menghitung rata-rata dari dua nilai.
 *
 * JAWABAN PERTANYAAN 3 (Logika Perhitungan):
 * Rumus rata-rata dua nilai: (UTS + UAS) / 2
 * Hasilnya dibulatkan 2 desimal dengan .toFixed(2).
 */
function hitungRataRata(uts, uas) {
  return (uts + uas) / 2;
}

/**
 *enentukanIndeks(rata)
 * Mengembalikan huruf indeks beserta label keterangan.
 *
 * JAWABAN PERTANYAAN 3 (Logika Perhitungan — Indeks):
 * Menggunakan if-else bertingkat sesuai rentang:
 *   80 ≤ x ≤ 100 → A
 *   70 ≤ x < 80  → B
 *   60 ≤ x < 70  → C
 *   50 ≤ x < 60  → D
 *   x < 50       → E
 */
function nentukanIndeks(rata) {
  if (rata >= 80 && rata <= 100) {
    return { huruf: 'A', label: 'Sangat Baik',  rentang: '80 – 100' };
  } else if (rata >= 70) {
    return { huruf: 'B', label: 'Baik',          rentang: '70 – 79'  };
  } else if (rata >= 60) {
    return { huruf: 'C', label: 'Cukup',         rentang: '60 – 69'  };
  } else if (rata >= 50) {
    return { huruf: 'D', label: 'Kurang',         rentang: '50 – 59'  };
  } else {
    return { huruf: 'E', label: 'Sangat Kurang', rentang: '< 50'     };
  }
}


/* ============================================================
   BAGIAN 5 — FUNGSI UTAMA: hitungNilai()
   ============================================================
   Dipanggil saat tombol "Hitung Nilai" diklik.
   ============================================================ */

function hitungNilai() {

  // Langkah 1: Jalankan semua validasi
  if (!validasiForm()) return; // Stop jika ada yang gagal

  // Langkah 2: Ambil nilai dari DOM dan konversi ke angka
  const utsAngka = parseFloat(elUTS.value);
  const uasAngka = parseFloat(elUAS.value);

  // Langkah 3: Hitung rata-rata
  const rata = hitungRataRata(utsAngka, uasAngka);

  // Langkah 4: Tentukan indeks
  const { huruf, label, rentang } = nentukanIndeks(rata);

  // Langkah 5: Tampilkan hasil ke DOM
  // JAWABAN PERTANYAAN 1 & 2 (readonly + DOM manipulation):
  // Meski #indeks adalah readonly (tidak bisa diketik user),
  // JavaScript TETAP BISA mengubah .value-nya melalui DOM.
  // Inilah perbedaan readonly vs disabled.
  elIndeks.value = huruf;
  elIndeks.classList.add('filled');

  elRataDisplay.textContent = rata.toFixed(2);

  // Tampilkan chip hasil
  elGradeLetter.textContent = huruf;
  elGradeLabel.textContent  = label;
  elGradeRange.textContent  = `Rata-rata: ${rata.toFixed(2)} (rentang ${rentang})`;
  elGradeChip.classList.add('show');
}


/* ============================================================
   BAGIAN 6 — RESET FORM
   ============================================================ */

function resetForm() {
  // Reset value semua input
  elNama.value  = '';
  elUTS.value   = '';
  elUAS.value   = '';
  elIndeks.value = '';

  // Bersihkan kelas styling
  elIndeks.classList.remove('filled');
  elGradeChip.classList.remove('show');

  // Reset tampilan hasil
  elRataDisplay.textContent = '–';

  // Bersihkan error
  clearErrors();
}


/* ============================================================
   BAGIAN 7 — EVENT: Tutup modal jika klik di luar modal
   ============================================================ */
document.getElementById('overlay').addEventListener('click', function(e) {
  if (e.target === this) tutupModal();
});
