document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('kalkulator-form');
    const hphtInput = document.getElementById('hpht-date');
    const hplDisplay = document.getElementById('hpl-date');
    const usiaDisplay = document.getElementById('usia-kehamilan');

    form.addEventListener('submit', (event) => {
        event.preventDefault(); // Mencegah form melakukan submit standar (reload halaman)
        
        const hphtValue = hphtInput.value;
        if (!hphtValue) {
            alert("Mohon masukkan tanggal HPHT.");
            return;
        }

        // 1. Ambil input HPHT sebagai objek Date
        const hphtDate = new Date(hphtValue);
        
        // Cek validitas
        if (isNaN(hphtDate.getTime())) {
            alert("Format tanggal tidak valid.");
            return;
        }

        // Jalankan perhitungan
        const hplResult = hitungHPL(hphtDate);
        const usiaResult = hitungUsiaKehamilan(hphtDate);

        // Tampilkan hasil
        hplDisplay.textContent = hplResult;
        usiaDisplay.textContent = usiaResult;
    });

    /**
     * Fungsi untuk menghitung Hari Perkiraan Lahir (HPL) menggunakan Rumus Naegele.
     * Rumus: (HPHT + 7 hari) - 3 bulan + 1 tahun (jika diperlukan)
     * @param {Date} hpht - Objek Date dari HPHT.
     * @returns {string} Tanggal HPL dalam format "DD MMMM YYYY".
     */
    function hitungHPL(hpht) {
        // Buat salinan objek Date agar tanggal HPHT asli tidak berubah
        const hpl = new Date(hpht); 

        // 1. Tambah 7 hari
        hpl.setDate(hpl.getDate() + 7);

        // 2. Kurangi 3 bulan
        // JavaScript otomatis menyesuaikan tahun jika bulan menjadi negatif
        hpl.setMonth(hpl.getMonth() - 3); 

        // 3. Tambah 1 tahun (Rumus Naegele harus menghasilkan 280 hari dari HPHT)
        // Jika tahunnya belum berubah (misal HPHT Jan-Mar), tambahkan 1 tahun secara manual
        const hplTahun = hpl.getFullYear();
        const hphtTahun = hpht.getFullYear();

        // Pastikan hasilnya adalah 280 hari kemudian (jika belum, naikkan 1 tahun)
        if (hplTahun < hphtTahun) {
             hpl.setFullYear(hpl.getFullYear() + 1);
        }
        
        // Format tanggal HPL
        return formatTanggal(hpl);
    }

    /**
     * Fungsi untuk menghitung Usia Kehamilan saat ini (dalam Minggu dan Hari).
     * @param {Date} hpht - Objek Date dari HPHT.
     * @returns {string} Usia Kehamilan dalam format "X Minggu Y Hari".
     */
    function hitungUsiaKehamilan(hpht) {
        const today = new Date();
        
        // Hitung selisih waktu dalam milidetik
        const selisihWaktu = today.getTime() - hpht.getTime();
        
        // Konversi milidetik ke hari
        const selisihHari = Math.floor(selisihWaktu / (1000 * 60 * 60 * 24));

        if (selisihHari < 0) {
            return "HPHT di masa depan, tidak dapat dihitung.";
        }
        
        // Hitung Minggu dan Hari
        const totalMinggu = Math.floor(selisihHari / 7);
        const sisaHari = selisihHari % 7;

        return `${totalMinggu} Minggu ${sisaHari} Hari`;
    }

    /**
     * Fungsi pembantu untuk memformat objek Date menjadi string yang mudah dibaca.
     * @param {Date} date - Objek Date.
     * @returns {string} Tanggal dalam format "DD MMMM YYYY".
     */
    function formatTanggal(date) {
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        // Gunakan 'id-ID' untuk format Bahasa Indonesia
        return date.toLocaleDateString('id-ID', options);
    }
});