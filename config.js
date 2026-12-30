/* PENGATURAN UTAMA: ubah di sini, semua halaman ikut berubah */
const CONFIG = {
  wa: '6287794697885',            // format internasional, tanpa + atau 0 di depan
  waDisplay: '0877-9469-7885',
  ig: 'https://www.instagram.com/ayravillasembalun/',
  igHandle: '@ayravillasembalun',
  maps: 'https://maps.app.goo.gl/veLPd7xfzXC9y8hy7',
  terms: [
    'DP sebesar 10%.',
    'Check-in pukul 10.00.',
    'Check-out pukul 12.00.',
    'Pembatalan H-1 menyebabkan DP hangus.',
    'Ketersediaan kamar dan total pembayaran dikonfirmasi oleh admin melalui WhatsApp.'
  ],
  packages: [
    { id: 'one-night', name: 'One Night Escape', nights: '1 malam', price: 'Rp700.000',
      desc: 'Cocok untuk istirahat singkat dan menikmati suasana Sembalun.',
      includes: ['Satu villa utuh (4–6 orang)', 'Kamar dengan loft', 'Dapur', 'Parkir', 'Gazebo dan area camping'] },
    { id: 'couple', name: 'Couple Escape', nights: '2 malam', was: 'Rp1.400.000', price: 'Rp1.200.000',
      desc: 'Nikmati lebih banyak waktu untuk beristirahat dan menikmati kebersamaan.',
      includes: ['Satu villa utuh (4–6 orang)', 'Kamar dengan loft', 'Dapur', 'Parkir', 'Gazebo dan area camping'] },
    { id: 'long', name: 'Long Escape', nights: '7 malam (satu minggu)', was: 'Rp4.200.000', price: 'Rp3.900.000',
      desc: 'Nikmati suasana Sembalun lebih lama dengan waktu yang lebih santai.',
      includes: ['Satu villa utuh (4–6 orang)', 'Kamar dengan loft', 'Dapur', 'Parkir', 'Gazebo dan area camping'] }
  ]
};
