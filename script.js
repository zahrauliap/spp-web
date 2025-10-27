// ===============================
// SISTEM PEMBAYARAN - ADD RIWAYAT
// ===============================

// Proses Pembayaran
document.addEventListener("DOMContentLoaded", function() {
    const paymentForm = document.getElementById("paymentForm");
    const historyList = document.querySelector(".history-list");

    if (paymentForm && historyList) {

        paymentForm.addEventListener("submit", function(e) {
            e.preventDefault();

            // Ambil data form
            const nis = document.getElementById("nis").value;
            const nama = document.getElementById("nama").value;
            const kelas = document.getElementById("kelas").value;
            const bulan = document.getElementById("bulan").value;
            const metode = document.getElementById("metode").value;
            const jumlah = document.getElementById("jumlah").value;
            const keterangan = document.getElementById("keterangan").value;

            // Waktu
            const now = new Date();
            const tanggal = now.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
            const waktu = now.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });

            // Element riwayat baru
            const item = document.createElement("div");
            item.classList.add("history-item");
            item.innerHTML = `
                <div class="date">
                    <i class="far fa-clock"></i> ${tanggal} - ${waktu} WIB
                </div>
                <div class="student">${nama} - ${kelas}</div>
                <div class="amount">Rp ${Number(jumlah).toLocaleString('id-ID')}</div>
                <div style="color: #6B7280; font-size: 0.9em; margin-top: 5px;">
                    Pembayaran ${bulan} - ${metode} ${keterangan ? "- " + keterangan : ""}
                </div>
            `;

            // Masukkan riwayat ke paling atas
            historyList.prepend(item);

            // Notifikasi sukses
            showNotification("Pembayaran berhasil diproses!", "success");

            // Reset form
            paymentForm.reset();
        });
    }
});


// ===============================
// AUTO ISI NAMA & KELAS DARI NIS
// ===============================
document.addEventListener("DOMContentLoaded", function() {
    const nisInput = document.getElementById("nis");

    if (nisInput) {
        nisInput.addEventListener("blur", function() {
            if (this.value === "2021001") {
                document.getElementById("nama").value = "Ahmad Fauzi";
                document.getElementById("kelas").value = "XII RPL";
            } else if (this.value === "2021002") {
                document.getElementById("nama").value = "Siti Nurhaliza";
                document.getElementById("kelas").value = "XI TKJ";
            }
        });
    }
});
// ============= RIWAYAT PEMBAYARAN (LIST CARD) =============

let riwayat = StorageHelper.load('riwayatPembayaran') || [];

function renderRiwayat() {
    const container = document.getElementById('listRiwayatPembayaran');
    if (!container) return;
    container.innerHTML = "";

    riwayat.slice().reverse().forEach((item) => {
        const card = document.createElement('div');
        card.className = "riwayat-item";
        card.style.marginBottom = "12px";
        card.innerHTML = `
            <div style="font-size: 12px; color: gray;">${item.tanggal}</div>
            <div style="font-weight: 600;">${item.nama} - ${item.kelas}</div>
            <div style="color: #10B981; font-weight: bold;">${formatRupiah(item.jumlah)}</div>
            <div style="font-size: 13px; color: gray;">Pembayaran ${item.bulan} - ${item.metode}</div>
        `;
        container.appendChild(card);
    });
}

renderRiwayat();

document.getElementById('formPembayaran')?.addEventListener('submit', function(e) {
    e.preventDefault();

    const data = {
        nama: document.getElementById('namaSiswa').value,
        kelas: document.getElementById('kelasSiswa').value,
        bulan: document.getElementById('bulanPembayaran').value,
        metode: document.getElementById('metodePembayaran').value,
        jumlah: document.getElementById('jumlahPembayaran').value,
        tanggal: new Date().toLocaleDateString('id-ID', { 
            day:'2-digit', month:'long', year:'numeric'
        }) + ' - ' + new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
    };

    riwayat.push(data);
    StorageHelper.save('riwayatPembayaran', riwayat);
    renderRiwayat();
    showNotification('Pembayaran berhasil disimpan!', 'success');
    this.reset();
});
