
let keranjang = [];
let produkDipilih = null;

const dataProduk = {
    "Oversized Shirt": 89000,
    "Korean Cardigan": 125000,
    "Wide Leg Jeans": 145000,
    "Korean Blouse": 95000,
    "Cargo Pants": 115000,
    "Midi Skirt": 99000,
    "Varsity Jacket": 175000,
    "Basic T-Shirt": 65000,
    "Floral Dress": 145000,
    "Blazer Casual": 165000,
    "Pleated Skirt": 105000,
    "Knit Sweater": 120000,
    "Premium Hijab": 45000,
    "Mini Shoulder Bag": 110000,
    "Basic Knit Top": 79000,
    "Casual Sneakers": 155000
};

function formatRupiah(angka) {
    return "Rp" + angka.toLocaleString("id-ID");
}

// DETAIL PRODUK
function lihatDetail(nama) {
    produkDipilih = nama;

    document.getElementById("detailNama").innerText = nama;
    document.getElementById("detailHarga").innerText =
        formatRupiah(dataProduk[nama]);

    document.getElementById("detailModal").style.display = "flex";
}

function tutupDetail() {
    document.getElementById("detailModal").style.display = "none";
}

// TAMBAH KERANJANG
function tambahDariDetail() {
    const ukuran = document.getElementById("ukuran").value;
    const warna = document.getElementById("warna").value;
    const qty = parseInt(document.getElementById("qty").value);

    if (!produkDipilih || !dataProduk[produkDipilih]) {
        alert("Produk tidak ditemukan!");
        return;
    }

    if (!Number.isInteger(qty) || qty < 1) {
        alert("Jumlah produk minimal 1!");
        return;
    }

    keranjang.push({
        nama: produkDipilih,
        harga: dataProduk[produkDipilih],
        ukuran: ukuran,
        warna: warna,
        jumlah: qty
    });

    updateKeranjang();
    tutupDetail();

    alert("Produk berhasil ditambahkan ke keranjang!");
}

// UPDATE KERANJANG
function updateKeranjang() {
    const isi = document.getElementById("isiKeranjang");
    const jumlah = document.getElementById("jumlahKeranjang");
    const total = document.getElementById("totalHarga");

    let totalHarga = 0;
    let totalBarang = 0;

    isi.innerHTML = "";

    keranjang.forEach((item, index) => {
        const subtotal = item.harga * item.jumlah;

        totalHarga += subtotal;
        totalBarang += item.jumlah;

        isi.innerHTML += `
            <div class="cart-item">
                <h3>${item.nama}</h3>
                <p>Ukuran: ${item.ukuran}</p>
                <p>Warna: ${item.warna}</p>
                <p>Jumlah: ${item.jumlah}</p>
                <p>${formatRupiah(subtotal)}</p>
                <button onclick="hapusProduk(${index})">
                    Hapus
                </button>
            </div>
            <hr>
        `;
    });

    jumlah.innerText = totalBarang;
    total.innerText = "Total: " + formatRupiah(totalHarga);
}

// HAPUS PRODUK
function hapusProduk(index) {
    keranjang.splice(index, 1);
    updateKeranjang();
}

// BUKA KERANJANG
function bukaKeranjang() {
    updateKeranjang();
    document.getElementById("cartModal").style.display = "flex";
}

function tutupKeranjang() {
    document.getElementById("cartModal").style.display = "none";
}

// CHECKOUT WHATSAPP
function checkoutWhatsApp() {
    if (keranjang.length === 0) {
        alert("Keranjang masih kosong!");
        return;
    }

    const nomorWhatsApp = "6285150685545";

    let pesan = "Halo LAVISÉ FASHION, saya ingin memesan:\n\n";
    let total = 0;

    keranjang.forEach((item, index) => {
        const subtotal = item.harga * item.jumlah;
        total += subtotal;

        pesan += `${index + 1}. ${item.nama}\n`;
        pesan += `Ukuran: ${item.ukuran}\n`;
        pesan += `Warna: ${item.warna}\n`;
        pesan += `Jumlah: ${item.jumlah}\n`;
        pesan += `Subtotal: ${formatRupiah(subtotal)}\n\n`;
    });

    pesan += "Total Pesanan: " + formatRupiah(total);
    pesan += "\n\nMohon konfirmasi pesanan saya. Terima kasih!";

    const url = "https://wa.me/" + nomorWhatsApp +
        "?text=" + encodeURIComponent(pesan);

    window.open(url, "_blank");
}

// PENCARIAN PRODUK
function cariProduk() {
    const keyword = document.getElementById("searchInput")
        .value.toLowerCase();

    document.querySelectorAll(".product-card").forEach(card => {
        const nama = card.dataset.nama.toLowerCase();

        card.style.display = nama.includes(keyword) ? "" : "none";
    });
}

// FILTER KATEGORI
function filterProduk(kategori) {
    document.querySelectorAll(".product-card").forEach(card => {
        const jenis = card.dataset.kategori;

        card.style.display =
            kategori === "all" || jenis === kategori ? "" : "none";
    });
}
