// Data produk
const produk = [
  {nama: "Kaos Keren", harga: 85000},
  {nama: "Tote Bag", harga: 55000},
  {nama: "Notebook Custom", harga: 40000}
];

// Keranjang
let keranjang = [];

// Update tampilan keranjang
function updateKeranjang() {
  const list = document.getElementById('keranjang-list');
  list.innerHTML = '';
  let total = 0;
  keranjang.forEach((item, idx) => {
    total += item.harga;
    list.innerHTML += `<li>${item.nama} - Rp ${item.harga.toLocaleString()} <button onclick="hapusItem(${idx})">Hapus</button></li>`;
  });
  document.getElementById('total-harga').innerText = keranjang.length > 0 ? 'Total: Rp ' + total.toLocaleString() : '';
  // Tampilkan tombol checkout jika keranjang tidak kosong
  document.getElementById('checkout-btn').style.display = keranjang.length > 0 ? 'block' : 'none';
}

// Tambah produk ke keranjang
function tambahKeranjang(idx) {
  keranjang.push(produk[idx]);
  updateKeranjang();
}

// Hapus produk dari keranjang
function hapusItem(idx) {
  keranjang.splice(idx, 1);
  updateKeranjang();
}

// Proses checkout
function checkout() {
  if (keranjang.length === 0) return;
  let pesan = "Ringkasan Pembelian:\n";
  keranjang.forEach((item, idx) => {
    pesan += `${idx+1}. ${item.nama} - Rp ${item.harga.toLocaleString()}\n`;
  });
  const total = keranjang.reduce((a,b) => a+b.harga, 0);
  pesan += `\nTotal: Rp ${total.toLocaleString()}\n\nTerima kasih telah berbelanja di Toko Ari!\n\nSilakan hubungi kami via email atau Instagram untuk proses pembayaran.`;
  alert(pesan);
  keranjang = [];
  updateKeranjang();
}

document.addEventListener("DOMContentLoaded", function() {
  document.querySelectorAll('.buy-btn').forEach((btn, idx) => {
    btn.textContent = "Tambah ke Keranjang";
    btn.onclick = () => tambahKeranjang(idx);
  });

  document.getElementById('checkout-btn').onclick = checkout;

  // Animasi header
  const header = document.querySelector('header');
  header.style.opacity = '0';
  header.style.transform = 'translateY(40px)';
  setTimeout(() => {
    header.style.transition = 'all 800ms cubic-bezier(0.68, -0.55, 0.27, 1.55)';
    header.style.opacity = '1';
    header.style.transform = 'translateY(0)';
  }, 100);
});