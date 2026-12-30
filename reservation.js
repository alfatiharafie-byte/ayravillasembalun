(function () {
  var f = document.getElementById('rf'); if (!f) return;
  var C = CONFIG;
  C.packages.forEach(function (p) { f.paket.add(new Option(p.name + ' (' + p.nights + ')', p.id)); });
  var q = new URLSearchParams(location.search).get('paket'); if (q) f.paket.value = q;
  document.getElementById('terms').innerHTML = C.terms.map(function (t) { return '<li>' + t + '</li>'; }).join('');
  var today = new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
  f.cin.min = today; f.cout.min = today;
  f.cin.addEventListener('change', function () { f.cout.min = f.cin.value || today; });
  function fmt(v) { return new Date(v + 'T00:00:00').toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }); }
  function err(n, t) { f.querySelector('[data-e="' + n + '"]').textContent = t || ''; return !t; }
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var ok = true, g = parseInt(f.tamu.value, 10), hp = f.hp.value.replace(/[\s+-]/g, '');
    ok = err('nama', f.nama.value.trim() ? '' : 'Nama wajib diisi.') && ok;
    ok = err('hp', !hp || /^\d{9,15}$/.test(hp) ? '' : 'Nomor WhatsApp tidak valid.') && ok;
    ok = err('cin', !f.cin.value ? 'Pilih tanggal check-in.' : f.cin.value < today ? 'Check-in tidak boleh sebelum hari ini.' : '') && ok;
    ok = err('cout', !f.cout.value ? 'Pilih tanggal check-out.' : f.cout.value <= f.cin.value ? 'Check-out harus setelah check-in.' : '') && ok;
    ok = err('tamu', g >= 1 ? '' : 'Jumlah tamu minimal 1 orang.') && ok;
    ok = err('paket', f.paket.value ? '' : 'Pilih paket menginap.') && ok;
    if (!ok) return;
    var pk = f.paket.options[f.paket.selectedIndex].text;
    var msg = 'Halo Ayra Villa Sembalun,\nSaya ingin melakukan pemesanan.\n\nNama: ' + f.nama.value.trim() +
      '\nNomor WhatsApp: ' + (f.hp.value.trim() || '-') + '\nCheck-in: ' + fmt(f.cin.value) + '\nCheck-out: ' + fmt(f.cout.value) +
      '\nJumlah tamu: ' + g + '\nPaket menginap: ' + pk + '\nCatatan tambahan: ' + (f.note.value.trim() || '-') +
      '\n\nMohon informasi ketersediaan dan total pembayaran.\nTerima kasih.';
    window.open('https://wa.me/' + C.wa + '?text=' + encodeURIComponent(msg), '_blank', 'noopener');
  });
})();
