/* SIMPUS Nusantara — Dokumentasi. Satu sumber navigasi untuk header, sidebar, pencarian, dan sebelum/sesudah. */
(() => {
  const DEMO = 'http://103.219.251.105:8090/login';
  const REPO = 'https://github.com/simpus-nusantara/simpus-nusantara';

  // siap: halaman sudah ditulis. Halaman yang belum siap tampil "Segera" dan tidak bisa diklik.
  const NAV = [
    { grup: 'Memulai', item: [
      { t: 'Memulai', u: 'panduan/memulai.html', siap: true, k: 'login masuk akun peran email demo menu aplikasi tampilan' },
      { t: 'Peran dan Hak Akses', u: 'panduan/peran.html', k: 'admin loket perawat dokter lab apotek kasir kepala akses modul' },
    ]},
    { grup: 'Alur Pelayanan', item: [
      { t: 'Pendaftaran Pasien', u: 'panduan/pendaftaran-pasien.html', k: 'pasien baru nik bpjs rm cek peserta excel impor ekspor' },
      { t: 'Kunjungan dan Antrean', u: 'panduan/kunjungan-antrean.html', k: 'registrasi daftar kunjungan panggil antrean layar ruang tunggu' },
      { t: 'Asesmen Awal', u: 'panduan/asesmen.html', k: 'tanda vital tensi suhu berat tinggi' },
      { t: 'Pemeriksaan Dokter', u: 'panduan/pemeriksaan.html', k: 'diagnosa icd tindakan resep rujuk internal autosave' },
      { t: 'Laboratorium', u: 'panduan/laboratorium.html', k: 'order lab hasil parameter cetak nilai rujukan' },
      { t: 'Farmasi', u: 'panduan/farmasi.html', k: 'resep obat stok serahkan proses gudang opname' },
      { t: 'Kasir dan Kwitansi', u: 'panduan/kasir.html', k: 'bayar tagihan tunai kwitansi pembayaran' },
    ]},
    { grup: 'Laporan', item: [
      { t: 'Laporan Data Dasar', u: 'panduan/laporan-data-dasar.html', k: 'formulir 1 tahunan permenkes 31' },
      { t: 'Rekap dan Formulir Program', u: 'panduan/laporan-program.html', k: 'bulanan formulir 10 kesakitan 10 besar penyakit mingguan klb' },
      { t: 'Formulir Isian Manual', u: 'panduan/laporan-manual.html', k: 'formulir 2 3 4 5 6 7 8 9 18 19 20 gizi kia imunisasi' },
    ]},
    { grup: 'Data Master', item: [
      { t: 'Ikhtisar Data Master', u: 'panduan/data-master.html', siap: true, k: 'master urutan pengisian awal setup konfigurasi' },
      { t: 'Identitas Puskesmas', u: 'panduan/puskesmas.html', siap: true, k: 'nama kode alamat kontak zona waktu logo pengaturan umum' },
      { t: 'Gudang', u: 'panduan/gudang.html', siap: true, k: 'master gudang stok farmasi' },
      { t: 'Poli dan Unit', u: 'panduan/poli.html', siap: true, k: 'master poli antrean awalan kode bpjs pcare unit penunjang' },
      { t: 'Tenaga Kesehatan dan Jadwal', u: 'panduan/nakes.html', siap: true, k: 'nakes dokter bidan perawat str sip jadwal praktik hfis' },
      { t: 'Tindakan dan Tarif', u: 'panduan/tarif.html', siap: true, k: 'tarif harga icd-9 kategori tagihan' },
      { t: 'Obat dan BHP', u: 'panduan/obat.html', siap: true, k: 'obat bhp satuan sediaan kfa stok minimum farmasi' },
      { t: 'Tindakan Laboratorium', u: 'panduan/lab-master.html', siap: true, k: 'lab katalog nasional parameter nilai rujukan tarif' },
      { t: 'Pengguna', u: 'panduan/pengguna.html', siap: true, k: 'akun password peran username email nonaktif' },
    ]},
    { grup: 'Integrasi', item: [
      { t: 'Bridging BPJS', u: 'panduan/bpjs.html', k: 'pcare antrean fktp hfis kredensial referensi' },
      { t: 'Integrasi SatuSehat', u: 'panduan/satusehat.html', k: 'fhir ihs kirim ulang monitoring resource' },
    ]},
    { grup: 'Referensi', item: [
      { t: 'Pertanyaan Umum (FAQ)', u: 'panduan/faq.html', k: 'tanya masalah lupa password' },
      { t: 'Glosarium', u: 'panduan/glosarium.html', k: 'istilah singkatan rm nik ihs icd loinc kfa' },
    ]},
  ];

  const root = document.body.dataset.root || '.';
  const halaman = document.body.dataset.halaman || '';
  const semua = NAV.flatMap((g) => g.item.map((i) => ({ ...i, grup: g.grup })));
  const h = (tag, atr = {}, anak = '') => { const e = document.createElement(tag); Object.entries(atr).forEach(([k, v]) => e.setAttribute(k, v)); if (anak) e.innerHTML = anak; return e; };

  /* Tema */
  const tema = () => document.documentElement.dataset.tema;
  const setTema = (t) => { document.documentElement.dataset.tema = t; try { localStorage.setItem('tema-docs', t); } catch (e) {} };

  /* Header */
  const header = document.getElementById('header');
  if (header) {
    header.className = 'header';
    header.innerHTML = `
      <button class="ikon-btn menu-btn" type="button" aria-label="Buka menu navigasi" aria-expanded="false" aria-controls="side">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
      </button>
      <a class="brand" href="${root}/index.html">
        <span class="brand-mark" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></span>
        SIMPUS Nusantara <small>Dokumentasi</small>
      </a>
      <div class="cari" role="search">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        <label class="sr-only" for="q">Cari dokumentasi</label>
        <input id="q" type="search" placeholder="Cari panduan…" autocomplete="off" role="combobox" aria-expanded="false" aria-controls="hasil">
        <kbd aria-hidden="true">/</kbd>
        <div class="hasil" id="hasil" role="listbox"></div>
      </div>
      <div class="header-aksi">
        <a class="btn btn-garis" href="${REPO}" target="_blank" rel="noopener">GitHub</a>
        <a class="btn btn-utama" href="${DEMO}" target="_blank" rel="noopener">Coba Demo</a>
        <button class="ikon-btn" id="tema" type="button" aria-label="Ganti tema terang/gelap">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>
        </button>
      </div>`;
    document.getElementById('tema').addEventListener('click', () => setTema(tema() === 'gelap' ? 'terang' : 'gelap'));
  }

  /* Sidebar */
  const side = document.getElementById('side');
  if (side) {
    side.setAttribute('aria-label', 'Navigasi dokumentasi');
    side.innerHTML = NAV.map((g) => `<h2>${g.grup}</h2><ul>${g.item.map((i) => i.siap
      ? `<li><a href="${root}/${i.u}"${i.u === halaman ? ' aria-current="page"' : ''}>${i.t}</a></li>`
      : `<li><span class="segera" title="Halaman ini sedang disusun">${i.t}<span class="lencana">Segera</span></span></li>`).join('')}</ul>`).join('');
    const tombol = document.querySelector('.menu-btn');
    tombol?.addEventListener('click', () => { const b = side.classList.toggle('buka'); tombol.setAttribute('aria-expanded', b); });
    side.querySelector('[aria-current]')?.scrollIntoView({ block: 'center' });
  }

  /* Daftar isi halaman + tautan judul */
  const artikel = document.querySelector('.artikel');
  const toc = document.getElementById('toc');
  if (artikel && toc) {
    const judul = [...artikel.querySelectorAll('h2, h3')];
    judul.forEach((e) => {
      e.id ||= e.textContent.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      e.insertAdjacentHTML('beforeend', `<a class="tautan-h" href="#${e.id}" aria-label="Tautan ke bagian ini">#</a>`);
    });
    toc.innerHTML = judul.length ? `<h2>Di halaman ini</h2><ul>${judul.map((e) => `<li><a class="${e.tagName === 'H3' ? 'sub' : ''}" href="#${e.id}">${e.firstChild.textContent}</a></li>`).join('')}</ul>` : '';
    const tautan = [...toc.querySelectorAll('a')];
    const io = new IntersectionObserver((es) => es.forEach((en) => {
      if (en.isIntersecting) { tautan.forEach((a) => a.classList.toggle('aktif', a.getAttribute('href') === `#${en.target.id}`)); }
    }), { rootMargin: '-80px 0px -70% 0px' });
    judul.forEach((e) => io.observe(e));
  }

  /* Sebelum / sesudah (hanya halaman yang sudah siap) */
  const sn = document.getElementById('sebelum-sesudah');
  if (sn) {
    const siap = semua.filter((i) => i.siap);
    const i = siap.findIndex((x) => x.u === halaman);
    const kartu = (x, kelas, label) => x ? `<a class="${kelas}" href="${root}/${x.u}"><small>${label}</small><span>${x.t}</span></a>` : '<span></span>';
    sn.className = 'sebelum-sesudah';
    sn.innerHTML = kartu(siap[i - 1], 'kiri', '← Sebelumnya') + kartu(siap[i + 1], 'kanan', 'Berikutnya →');
  }

  /* Pencarian: judul dan kata kunci halaman */
  const q = document.getElementById('q');
  const hasil = document.getElementById('hasil');
  if (q && hasil) {
    let aktif = -1;
    const tutup = () => { hasil.classList.remove('buka'); q.setAttribute('aria-expanded', 'false'); aktif = -1; };
    const cari = () => {
      const kata = q.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
      if (!kata.length) return tutup();
      const cocok = semua.filter((i) => kata.every((k) => `${i.t} ${i.grup} ${i.k || ''}`.toLowerCase().includes(k)));
      hasil.innerHTML = cocok.length
        ? cocok.slice(0, 8).map((i) => i.siap
          ? `<a role="option" href="${root}/${i.u}">${i.t}<small>${i.grup}</small></a>`
          : `<a role="option" aria-disabled="true" href="#" onclick="return false" style="opacity:.55">${i.t}<small>${i.grup} · segera hadir</small></a>`).join('')
        : '<p>Tidak ada hasil. Coba kata lain, misalnya "resep" atau "laporan".</p>';
      hasil.classList.add('buka'); q.setAttribute('aria-expanded', 'true'); aktif = -1;
    };
    q.addEventListener('input', cari);
    q.addEventListener('keydown', (e) => {
      const a = [...hasil.querySelectorAll('a')];
      if (e.key === 'Escape') { tutup(); q.blur(); }
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); aktif = (aktif + (e.key === 'ArrowDown' ? 1 : -1) + a.length) % (a.length || 1); a.forEach((x, n) => x.classList.toggle('aktif', n === aktif)); }
      if (e.key === 'Enter') { (a[aktif] || a[0])?.click(); }
    });
    document.addEventListener('click', (e) => { if (!e.target.closest('.cari')) tutup(); });
    document.addEventListener('keydown', (e) => {
      if ((e.key === '/' || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) && !/input|textarea|select/i.test(document.activeElement.tagName)) { e.preventDefault(); q.focus(); }
    });
  }
})();
