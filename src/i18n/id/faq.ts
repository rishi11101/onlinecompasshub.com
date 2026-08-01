/**
 * Indonesian FAQ.
 *
 * Every figure was computed with this site's own libraries for Indonesian
 * locations, and three of them make the answers materially different from the
 * English:
 *
 * - Declination across Indonesia is under one degree (Jakarta 0,6°, Medan
 *   −0,2°), so the magnetic/true distinction barely matters here. Saying that
 *   plainly is more useful than repeating the English emphasis.
 * - Near the equator twilight is very short: Jakarta's civil twilight is about
 *   22 minutes and golden hour about 30, against roughly an hour in Berlin.
 * - The sun passes directly overhead twice a year — 5 March and 9 October in
 *   Jakarta, at 89,9°.
 *
 * Scope: this locale answers the same seven questions the English does. Do not
 * add entries for things the tool does not compute, however well they match
 * local search volume — an answer that has to begin by saying the page cannot
 * do the thing is not serving the intent that brought the reader.
 */

import type { FaqItem } from '../../lib/faq.ts';

export const faq = {
  home: [
    {
      q: 'Apakah kompas online bisa dipakai di komputer?',
      a: 'Sebenarnya tidak, dan yang tampak berfungsi sedang menampilkan animasi. Kompas butuh magnetometer, dan komputer desktop serta hampir semua laptop tidak punya — tidak ada solusi perangkat lunak, karena perangkat kerasnya memang tidak ada. Halaman ini memeriksanya dan menandai piringan sebagai demo alih-alih berpura-pura. Pakai Posisi Matahari sebagai gantinya: mengetahui letak matahari sudah cukup untuk tahu Anda menghadap ke mana.',
    },
    {
      q: 'Bisakah ponsel dipakai sebagai kompas?',
      a: 'Bisa. Hampir semua ponsel pintar buatan sejak sekitar 2010 punya magnetometer — chip yang sama yang dibaca aplikasi kompas dan peta bawaan. Buka halaman ini di ponsel, izinkan akses gerak saat diminta, dan piringan akan mengikuti saat Anda berputar. Di iPhone dan iPad muncul permintaan izin pada kali pertama, karena iOS mengunci sensor gerak di baliknya; Android umumnya langsung jalan tanpa bertanya.',
    },
    {
      q: 'Seberapa akurat kompas digital?',
      a: 'Magnetometer ponsel yang sudah dikalibrasi dan dijauhkan dari gangguan biasanya tepat dalam beberapa derajat — setara kompas bidik yang layak. Batasnya hampir tidak pernah perhitungannya, melainkan lingkungan sekitar. Logam, magnet, atau arus listrik di dekatnya bisa menarik pembacaan 10 sampai 20 derajat, dan ponsel yang lama tidak dikalibrasi bisa lebih buruk lagi.',
    },
    {
      q: 'Bagaimana cara mengkalibrasi kompas di ponsel?',
      a: 'Gerakkan ponsel perlahan membentuk angka 8, sambil memutar pergelangan tangan supaya perangkat melewati sebanyak mungkin orientasi berbeda. Itulah yang memungkinkan sistem operasi menghitung ulang simpangan magnetometer. Halaman ini menampilkan panduan dengan cincin yang terisi saat Anda mencakup sudut-sudut baru, jadi Anda bisa melihat kapan sudah cukup alih-alih mengibaskan ponsel sambil berharap. Jauhi logam dan magnet selama melakukannya.',
    },
    {
      q: 'Bagaimana mengaktifkan kompas di peramban?',
      a: 'Di Android tidak ada yang perlu diaktifkan: halaman mulai membaca orientasi perangkat begitu dimuat. Di iPhone dan iPad, ketuk Aktifkan kompas lalu pilih Izinkan pada permintaan yang muncul; iOS mewajibkan ketukan itu, jadi tidak bisa terjadi otomatis. Kalau sebelumnya Anda pernah memblokirnya, permintaan itu tidak akan muncul lagi — hapus izin untuk situs ini di pengaturan peramban, muat ulang, lalu ketuk lagi.',
    },
    {
      q: 'Apa beda utara magnetis dan utara sejati?',
      a: 'Utara sejati adalah kutub, utara yang ada di setiap peta. Utara magnetis adalah tempat garis-garis medan bertemu — saat ini di Samudra Arktik, dan terus bergeser. Sudut di antara keduanya disebut deklinasi magnetik. Kabar baiknya untuk Indonesia: di sini nilainya sangat kecil. Sekitar 0,6° di Jakarta, 0,8° di Surabaya, dan −0,2° di Medan — lebih kecil daripada ketelitian sensor ponsel itu sendiri. Hanya di timur, seperti Jayapura, nilainya naik ke sekitar 2,8°. Jadi tombol Sejati memang tersedia, tetapi di sebagian besar Indonesia perbedaannya tidak akan terlihat.',
    },
    {
      q: 'Apakah kompas online ini akurat?',
      a: 'Seakurat magnetometer di ponsel Anda, dan itu batas atas untuk aplikasi kompas mana pun. Yang ditambahkan halaman ini adalah koreksi kemiringan: ia mengikuti sisi atas ponsel sekaligus arah kamera belakang dan memadukan keduanya, sehingga mengangkat ponsel untuk membidik sesuatu di kejauhan tidak merusak pembacaan. Utara sejati diambil dari World Magnetic Model untuk posisi Anda, bukan dari selisih tetap.',
    },
  ] satisfies FaqItem[],

  sun: [
    {
      q: 'Seberapa akurat kompas matahari?',
      a: 'Posisi matahari bisa diramalkan sampai pecahan derajat, jadi perhitungannya tidak pernah jadi mata rantai terlemah. Ketelitian Anda bergantung pada menaksir letak matahari dengan mata dan seberapa lurus Anda menghadapnya — dalam praktiknya beberapa derajat, yang tetap mengalahkan magnetometer tak terkalibrasi di samping mobil. Hati-hati di sekitar tengah hari, saat matahari tinggi dan arahnya bergeser paling cepat.',
    },
    {
      q: 'Bagaimana menghitung posisi matahari untuk tanggal mana pun?',
      a: 'Gunakan kontrol tanggal di atas piringan: maju satu hari dengan panah, atau buka kalender dan pilih tanggalnya. Lalu geser penggeser waktu ke saat yang Anda inginkan. Arah, ketinggian, dan penanda semuanya ikut, dan jam terbit, terbenam, serta senja hari itu ikut diperbarui. Kedua pengaturan masuk ke alamat halaman, jadi tampilannya adalah tautan yang bisa Anda simpan atau kirim.',
    },
    {
      q: 'Apa itu azimut matahari?',
      a: 'Azimut matahari adalah arah kompas ke matahari, diukur searah jarum jam dari utara: 0° utara, 90° timur, 180° selatan, 270° barat. Bersama ketinggian — sudut di atas ufuk — ia menetapkan posisi matahari di langit secara lengkap. Keduanya ditampilkan di bawah piringan, dan azimutnya juga ditulis dengan kata, sehingga 168° terbaca sebagai selatan menenggara.',
    },
    {
      q: 'Kapan golden hour?',
      a: 'Buka Jam matahari lainnya. Golden hour pagi berakhir pada jam yang tertera di sana; yang sore dimulai pada jam satunya. Keduanya ditentukan oleh matahari yang berada 6° di atas ufuk. Perlu diketahui bahwa di Indonesia jendelanya sempit: di Jakarta hanya sekitar 30 menit, bukan satu jam seperti di lintang tinggi, karena dekat khatulistiwa matahari naik dan turun hampir tegak lurus terhadap ufuk. Kalau Anda memotret, siapkan segalanya sebelum waktunya tiba.',
    },
    {
      q: 'Kenapa arah matahari berubah sepanjang hari?',
      a: 'Karena Bumi berputar. Matahari terbit di timur, melintasi langit, dan terbenam di barat. Di Jakarta titik terbenamnya bergeser dari sekitar 246° pada solstis Desember ke sekitar 293° pada solstis Juni — rentang sekitar 47°, jauh lebih sempit daripada di lintang tinggi. Yang khas Indonesia adalah arah tengah harinya: matahari lewat di sebelah utara dari sekitar 5 Maret sampai 9 Oktober dan di sebelah selatan sisanya, dan pada dua tanggal itu ia melintas hampir tepat di atas kepala — 89,9° di Jakarta, saat bayangan nyaris hilang.',
    },
  ] satisfies FaqItem[],

  moon: [
    {
      q: 'Seberapa akurat kompas bulan?',
      a: 'Posisi bulan dihitung di sini sampai pecahan kecil derajat, jadi seperti pada matahari, batasnya adalah Anda dan bukan perhitungannya — perkirakan beberapa derajat saat membidik dengan mata, dan sedikit lebih meleset pada sabit tipis yang pusatnya lebih sulit ditaksir. Bulan juga terbit sekitar 50 menit lebih lambat setiap hari, jadi arah yang Anda catat tadi malam tidak berlaku malam ini.',
    },
    {
      q: 'Apa itu azimut bulan?',
      a: 'Azimut bulan adalah arah kompas menuju bulan, diukur searah jarum jam dari utara — 0° utara, 90° timur, 180° selatan, 270° barat. Bersama ketinggian, sudut di atas ufuk, ia menetapkan posisi bulan secara lengkap. Keduanya ada di bawah piringan, dan azimutnya juga ditulis dengan kata, sehingga 214° juga terbaca sebagai barat daya.',
    },
    {
      q: 'Ke arah mana saya harus melihat untuk melihat bulan?',
      a: 'Ke arah yang ditunjukkan piringan. Jarumnya mengikuti azimut bulan dan penandanya duduk di cincin pada arah itu, jadi berputarlah sampai Anda menghadapnya. Periksa juga ketinggiannya — angka negatif berarti bulan berada di bawah ufuk dan mencarinya tidak akan berhasil, dan catatan di bawah memberi tahu berapa lama lagi sampai terbit. Di ponsel, Arah hadap memutar piringan bersama Anda supaya penandanya bisa diluruskan ke atas.',
    },
    {
      q: 'Apakah bulan bisa terlihat di siang hari?',
      a: 'Sering kali bisa — bulan berada di atas ufuk kira-kira sama lamanya pada siang hari seperti pada malam hari. Paling mudah dilihat di sekitar kuartal pertama dan kuartal terakhir, ketika ia tinggi di langit biru dan cukup jauh dari matahari sehingga menonjol. Purnama adalah pengecualian: ia terbit menjelang matahari terbenam dan terbenam menjelang matahari terbit, jadi praktis hanya terlihat malam hari.',
    },
    {
      q: 'Apakah ini berfungsi di komputer dan ponsel?',
      a: 'Ya, dan tidak seperti halaman kompas, yang ini sama sekali tidak butuh sensor — cukup lokasi dan jam, dan komputer punya keduanya. Semua di sini berjalan sama di peramban laptop maupun di ponsel. Satu-satunya tambahan khusus ponsel adalah Arah hadap, yang memakai magnetometer untuk memutar piringan saat Anda berbalik; di komputer piringan tetap dengan utara di atas, dan itu sepenuhnya bisa dipakai.',
    },
  ] satisfies FaqItem[],
};
