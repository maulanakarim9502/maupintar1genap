// Bank data autentik Kelas 1 SD/MI Semester Genap — Bagian 1
// Mapel: PAI & Budi Pekerti, Pendidikan Pancasila, Bahasa Indonesia, Matematika
// Acuan: Kurikulum Merdeka Fase A (CP BSKAP No. 032/H/KR/2024) + Konteks Sidoarjo–Porong

export const IMG = {
  gotong: '/src/assets/images/ilustrasi_gotong_royong_1796681930678.jpg',
  sidoarjo: '/src/assets/images/ilustrasi_sidoarjo_porong_1796681932045.jpg',
  buahHewan: '/src/assets/images/ilustrasi_buah_dan_hewan_1796681932823.jpg',
  olahraga: '/src/assets/images/ilustrasi_olahraga_anak_1796681935470.jpg',
  masjid: '/src/assets/images/ilustrasi_masjid_wudu_1796681935034.jpg',
  bendera: '/src/assets/images/ilustrasi_bendera_pancasila_1796984345980.jpg',
  menabung: '/src/assets/images/ilustrasi_menabung_profesi_1796984345952.jpg',
  seni: '/src/assets/images/ilustrasi_seni_rupa_kolase_1796984346270.jpg',
  satoIwen: '/src/assets/images/ilustrasi_sato_iwen_jawa_1796984346314.jpg',
};

export const PART1_MAPEL = [
  {
    id: 'pai',
    nama: 'Pendidikan Agama Islam & Budi Pekerti',
    namaPendek: 'PAI & BP',
    ikon: 'mosque',
    warna: '#15803d',
    warnaTeks: '#ffffff',
    opsional: false,
    agama: 'Islam',
    agamaTersedia: ['Islam', 'Kristen (struktur siap)', 'Katolik (struktur siap)', 'Hindu (struktur siap)', 'Buddha (struktur siap)', 'Konghucu (struktur siap)'],
    bukuAcuan: 'Pendidikan Agama Islam dan Budi Pekerti untuk SD Kelas I',
    tahunBuku: 2021,
    penerbit: 'Pusat Kurikulum dan Perbukuan, Kemendikbudristek',
    penulis: 'Muhammad Nurzakun & Joko Santoso',
    urlBuku: 'https://buku.kemdikbud.go.id',
    deskripsi: 'Belajar Al-Qur’an, kasih sayang Allah, akhlak mulia, bersuci, dan kisah Nabi Adam a.s.',
    bab: [
      {
        babNo: 6,
        judul: 'Al-Qur’an Pedoman Hidupku',
        ikon: 'book',
        halamanBuku: 'hlm. 81–96',
        cp: 'Elemen Al-Qur’an Hadis: Mengenal huruf hijaiah, harakat sederhana (fathah, kasrah, damah), serta melafalkan Surah Al-Ikhlas dengan benar.',
        verifikasi: true,
        subBab: [
          {
            subBabNo: 1,
            judul: 'Mengenal Harakat Dasar',
            atp: 'Peserta didik dapat menyebutkan dan membedakan tanda baca fathah, kasrah, dan damah.',
            imgKey: 'masjid',
            imgCaption: 'Ilustrasi anak-anak rajin mengaji di masjid yang bersih di Porong (Ilustrasi AI).',
            imgPrompt: 'Flat vector kids illustration, cozy bright Indonesian neighborhood mosque where children can learn to read calmly, clean white background, no text, no Arabic script',
            pengertian: 'Harakat adalah tanda baca pada huruf hijaiah. Harakat membuat huruf Arab bisa dibaca bunyi a, i, atau u.',
            contoh: [
              'Tanda fathah (garis di atas huruf) berbunyi "a", contohnya ba.',
              'Tanda kasrah (garis di bawah huruf) berbunyi "i", contohnya bi.',
              'Tanda damah (seperti koma di atas) berbunyi "u", contohnya bu.',
              'Di TPQ Porong, Raka belajar membaca a-i-u bersama ustaz.'
            ],
            pemantik: [
              'Pernahkah kamu mengaji buku Iqra di rumah atau TPQ?',
              'Kenapa huruf Arab punya garis kecil di atas dan di bawah?'
            ],
            kosakata: [
              { istilah: 'Harakat', arti: 'Tanda baca pada huruf hijaiah', contohKalimat: 'Harakat membantu kita membaca Al-Qur’an.' },
              { istilah: 'Fathah', arti: 'Garis miring di atas huruf, bunyi "a"', contohKalimat: 'Huruf ba diberi fathah dibaca ba.' },
              { istilah: 'Kasrah', arti: 'Garis miring di bawah huruf, bunyi "i"', contohKalimat: 'Huruf ba diberi kasrah dibaca bi.' },
              { istilah: 'Damah', arti: 'Tanda seperti wau kecil di atas, bunyi "u"', contohKalimat: 'Huruf ba diberi damah dibaca bu.' }
            ],
            tabel: {
              judul: 'Tiga Harakat Dasar',
              headers: ['Nama Harakat', 'Letak Tanda', 'Bunyi Vokal', 'Contoh Baca'],
              rows: [
                ['Fathah', 'Di atas huruf', 'a', 'ba, ta, sa'],
                ['Kasrah', 'Di bawah huruf', 'i', 'bi, ti, si'],
                ['Damah', 'Di atas huruf (melengkung)', 'u', 'bu, tu, su']
              ]
            },
            hafalkan: [
              'Al-Qur’an adalah kitab suci umat Islam.',
              'Harakat adalah tanda baca pada huruf hijaiah.',
              'Fathah letaknya di atas huruf, bunyinya "a".',
              'Kasrah letaknya di bawah huruf, bunyinya "i".',
              'Damah letaknya di atas huruf, bunyinya "u".',
              'Sebelum mengaji kita berwudu dan membaca basmalah.'
            ],
            tahukahKamu: 'Huruf hijaiah berjumlah 29 atau 30 huruf dan dibaca dari kanan ke kiri.',
            qaPairs: [
              ['Kitab suci umat Islam adalah', 'Al-Qur’an', 'Injil', 'Taurat', 'Weda', 'Al-Qur’an adalah kitab suci umat Islam yang menjadi pedoman hidup.'],
              ['Tanda baca pada huruf hijaiah disebut', 'harakat', 'koma', 'titik', 'spasi', 'Harakat adalah tanda baca untuk membunyikan huruf hijaiah.'],
              ['Harakat fathah terletak di ... huruf', 'atas', 'bawah', 'kiri', 'kanan', 'Fathah berupa garis miring kecil di atas huruf hijaiah.'],
              ['Harakat fathah dibaca dengan bunyi', 'a', 'i', 'u', 'o', 'Setiap huruf berharakat fathah dibaca berbunyi vokal a.'],
              ['Harakat kasrah terletak di ... huruf', 'bawah', 'atas', 'depan', 'belakang', 'Kasrah berupa garis miring kecil di bawah huruf.'],
              ['Harakat kasrah dibaca dengan bunyi', 'i', 'a', 'u', 'e', 'Kasrah menghasilkan bunyi vokal i.'],
              ['Harakat damah dibaca dengan bunyi', 'u', 'a', 'i', 'e', 'Damah berbentuk seperti koma/wau kecil di atas huruf berbunyi u.'],
              ['Huruf ba diberi harakat fathah dibaca', 'ba', 'bi', 'bu', 'be', 'Fathah berbunyi a, jadi ba dibaca ba.'],
              ['Huruf ba diberi harakat kasrah dibaca', 'bi', 'ba', 'bu', 'bo', 'Kasrah berbunyi i, jadi ba dibaca bi.'],
              ['Huruf ta diberi harakat damah dibaca', 'tu', 'ta', 'ti', 'te', 'Damah berbunyi u, jadi ta dibaca tu.'],
              ['Membaca huruf hijaiah dimulai dari arah', 'kanan ke kiri', 'kiri ke kanan', 'bawah ke atas', 'tengah', 'Tulisan Arab dan Al-Qur’an dibaca dari kanan ke kiri.'],
              ['Sebelum membaca Al-Qur’an sebaiknya kita', 'berwudu', 'berlari', 'tidur', 'makan', 'Kita menyentuh dan membaca Al-Qur’an dalam keadaan suci.'],
              ['Doa pembuka sebelum mengaji adalah', 'ta’awuz dan basmalah', 'doa tidur', 'doa makan', 'doa keluar rumah', 'Awali mengaji dengan ta’awuz lalu bismillahirrahmanirrahim.'],
              ['Huruf sa berharakat kasrah dibaca', 'si', 'sa', 'su', 'so', 'Kasrah memberi bunyi i pada huruf sa menjadi si.'],
              ['Huruf mim berharakat damah dibaca', 'mu', 'ma', 'mi', 'me', 'Damah memberi bunyi u pada huruf mim menjadi mu.'],
              ['Bentuk harakat damah mirip seperti', 'wau kecil melengkung', 'kotak besar', 'segitiga', 'garis lurus bawah', 'Damah berbentuk melengkung seperti huruf wau kecil di atas huruf.'],
              ['Siti mengaji di TPQ Porong dengan sikap', 'tenang dan sopan', 'berteriak keras', 'bermain bola', 'sambil tidur', 'Saat mengaji kita harus duduk rapi, tenang, dan sopan.'],
              ['Jika membaca ba-bi-bu, urutan harakatnya adalah', 'fathah, kasrah, damah', 'kasrah, fathah, damah', 'damah, kasrah, fathah', 'fathah, damah, kasrah', 'Ba (fathah), bi (kasrah), bu (damah).'],
              ['Jika guru TPQ membacakan ayat, kita harus', 'menyimak dengan baik', 'mengobrol sendiri', 'keluar ruangan', 'menutup telinga', 'Menyimak bacaan guru membuat kita cepat lancar mengaji.'],
              ['Manfaat rajin belajar harakat adalah', 'lancar membaca Al-Qur’an', 'mudah mengantuk', 'lupa berhitung', 'malas sekolah', 'Mengenal harakat memudahkan kita membaca ayat Al-Qur’an.']
            ]
          },
          {
            subBabNo: 2,
            judul: 'Surah Al-Ikhlas',
            atp: 'Peserta didik dapat melafalkan Surah Al-Ikhlas dan memahami arti keesaan Allah Swt.',
            imgKey: 'masjid',
            imgCaption: 'Suasana tenang masjid untuk menghafal Surah Al-Ikhlas bersama teman (Ilustrasi AI).',
            imgPrompt: 'Flat vector kids illustration, serene small bright mosque garden in morning light, pure white background, no text',
            pengertian: 'Surah Al-Ikhlas adalah surah ke-112 dalam Al-Qur’an. Surah ini mengajarkan bahwa Allah Swt. Maha Esa (hanya satu).',
            contoh: [
              'Ayat 1: Qul huwallahu ahad (Katakanlah: Dialah Allah, Yang Maha Esa).',
              'Membaca Surah Al-Ikhlas saat salat fardu di rumah atau musala.',
              'Berdoa dan memohon pertolongan hanya kepada Allah Swt.',
              'Ali dan keluarganya di Sidoarjo mengulang hafalan Al-Ikhlas setelah Magrib.'
            ],
            pemantik: [
              'Siapa yang sudah hafal Surah Al-Ikhlas?',
              'Ada berapa ayat dalam Surah Al-Ikhlas?'
            ],
            kosakata: [
              { istilah: 'Al-Ikhlas', arti: 'Memurnikan keesaan Allah', contohKalimat: 'Surah Al-Ikhlas terdiri dari 4 ayat.' },
              { istilah: 'Ahad', arti: 'Esa atau satu', contohKalimat: 'Allah itu Ahad, tidak ada sekutu bagi-Nya.' },
              { istilah: 'As-Samad', arti: 'Tempat bergantung segala sesuatu', contohKalimat: 'Kita hanya memohon kepada Allah.' },
              { istilah: 'Makkiyah', arti: 'Surah yang turun di Kota Makkah', contohKalimat: 'Surah Al-Ikhlas termasuk surah Makkiyah.' }
            ],
            tabel: {
              judul: 'Urutan Ayat Surah Al-Ikhlas',
              headers: ['Ayat', 'Lafal Latin', 'Arti Sederhana'],
              rows: [
                ['1', 'Qul huwallahu ahad', 'Katakanlah: Dialah Allah Yang Maha Esa'],
                ['2', 'Allahus-samad', 'Allah tempat meminta segala sesuatu'],
                ['3', 'Lam yalid wa lam yulad', 'Allah tidak beranak dan tidak diperanakkan'],
                ['4', 'Wa lam yakul lahu kufuwan ahad', 'Tidak ada sesuatu yang setara dengan Dia']
              ]
            },
            hafalkan: [
              'Surah Al-Ikhlas terdiri dari 4 ayat.',
              'Surah Al-Ikhlas diturunkan di Kota Makkah (Makkiyah).',
              'Al-Ikhlas artinya memurnikan keesaan Allah.',
              'Ayat pertama berbunyi: Qul huwallahu ahad.',
              'Allah Swt. Maha Esa, artinya hanya satu.',
              'Kita hanya menyembah dan berdoa kepada Allah Swt.'
            ],
            tahukahKamu: 'Meskipun pendek, membaca Surah Al-Ikhlas memiliki pahala yang sangat besar bagi umat Islam.',
            qaPairs: [
              ['Surah Al-Ikhlas terdiri dari ... ayat', '4', '3', '5', '6', 'Surah Al-Ikhlas memiliki 4 ayat pendek.'],
              ['Surah Al-Ikhlas diturunkan di Kota', 'Makkah', 'Madinah', 'Surabaya', 'Kairo', 'Surah Al-Ikhlas termasuk golongan surah Makkiyah karena turun di Makkah.'],
              ['Surah yang turun di Makkah disebut surah', 'Makkiyah', 'Madaniyah', 'Hijriah', 'Alamiyah', 'Makkiyah adalah surah yang turun sebelum hijrah di Makkah.'],
              ['Pesan utama Surah Al-Ikhlas adalah Allah Maha', 'Esa', 'Kecil', 'Lemah', 'Lupa', 'Surah Al-Ikhlas menegaskan bahwa Allah Maha Esa (satu).'],
              ['Arti kata "Ahad" adalah', 'Satu atau Esa', 'Dua', 'Banyak', 'Kosong', 'Ahad berarti Maha Esa, tidak ada tuhan selain Allah.'],
              ['Bunyi ayat pertama Surah Al-Ikhlas adalah', 'Qul huwallahu ahad', 'Allahus-samad', 'Lam yalid', 'Alhamdulillah', 'Ayat 1 berbunyi Qul huwallahu ahad.'],
              ['Bunyi ayat kedua Surah Al-Ikhlas adalah', 'Allahus-samad', 'Qul huwallahu ahad', 'Lam yalid wa lam yulad', 'Maliki yaumiddin', 'Ayat 2 berbunyi Allahus-samad.'],
              ['Allahus-samad artinya Allah tempat', 'meminta segala sesuatu', 'bermain bola', 'tidur siang', 'berbelanja', 'Hanya kepada Allah semua makhluk bergantung dan meminta.'],
              ['Lanjutan dari "Lam yalid wa lam ..." adalah', 'yulad', 'ahad', 'samad', 'kufuwan', 'Ayat 3 lengkapnya: Lam yalid wa lam yulad.'],
              ['Ayat keempat Surah Al-Ikhlas berakhir dengan kata', 'ahad', 'samad', 'yulad', 'akbar', 'Wa lam yakul lahu kufuwan ahad.'],
              ['Allah tidak beranak dan tidak', 'diperanakkan', 'mencipta', 'melihat', 'mendengar', 'Itulah arti ayat ke-3 Surah Al-Ikhlas.'],
              ['Kita boleh menyembah selain Allah? Jawabannya', 'tidak boleh', 'boleh saja', 'kadang-kadang', 'jika mau', 'Umat Islam hanya menyembah Allah Swt. saja.'],
              ['Surah Al-Ikhlas adalah surah ke-... di Al-Qur’an', '112', '1', '10', '50', 'Surah Al-Ikhlas terletak di urutan ke-112 (Juz 30).'],
              ['Jika menginginkan nilai bagus, selain belajar kita', 'berdoa kepada Allah', 'menyontek teman', 'meminta pohon', 'marah-marah', 'Berusaha belajar dan berdoa kepada Allah adalah perilaku terpuji.'],
              ['Tidak ada makhluk yang ... dengan Allah', 'setara atau sama', 'diciptakan', 'meminta', 'tunduk', 'Ayat ke-4 menegaskan tidak ada satu pun yang setara dengan Allah.'],
              ['Surah Al-Ikhlas biasa dibaca saat salat setelah', 'Surah Al-Fatihah', 'salam', 'duduk tasyahud', 'azan', 'Setelah Al-Fatihah pada rakaat 1 dan 2 kita boleh membaca Al-Ikhlas.'],
              ['Al-Ikhlas artinya memurnikan ... Allah', 'keesaan', 'warna', 'ukuran', 'suara', 'Ikhlas berarti tulus dan memurnikan keesaan Allah.'],
              ['Sebelum menghafal Surah Al-Ikhlas kita membaca', 'bismillahirrahmanirrahim', 'hamdalah dulu', 'doa tidur', 'salam pulang', 'Setiap membaca surah diawali dengan basmalah.'],
              ['Agar cepat hafal Surah Al-Ikhlas, Dinda di Porong sebaiknya', 'mengulang setiap hari', 'menunda terus', 'tidak pernah membuka buku', 'malas mengaji', 'Mengulang hafalan setiap hari membuat ingatan makin kuat.'],
              ['Urutan kata yang benar: (1) ahad (2) Qul (3) huwallahu', '2 - 3 - 1', '1 - 2 - 3', '3 - 2 - 1', '2 - 1 - 3', 'Susunan ayat 1 yang benar adalah Qul huwallahu ahad.']
            ]
          }
        ]
      },
      {
        babNo: 7,
        judul: 'Kasih Sayang Terhadap Sesama',
        ikon: 'heart',
        halamanBuku: 'hlm. 97–112',
        cp: 'Elemen Akidah: Mengenal Asmaulhusna Ar-Rahman dan Ar-Rahim serta meneladani kasih sayang Nabi Muhammad saw.',
        verifikasi: true,
        subBab: [
          {
            subBabNo: 1,
            judul: 'Ar-Rahman dan Ar-Rahim',
            atp: 'Peserta didik dapat menyebutkan arti Ar-Rahman dan Ar-Rahim beserta contoh kasih sayang Allah.',
            imgKey: 'sidoarjo',
            imgCaption: 'Alam Sidoarjo yang subur adalah tanda kasih sayang Allah kepada semua makhluk (Ilustrasi AI).',
            imgPrompt: 'Flat vector kids illustration, sunny green East Java nature with calm river and pond fish, pure white background, no text',
            pengertian: 'Asmaulhusna adalah nama-nama Allah yang baik dan indah. Ar-Rahman artinya Maha Pengasih, sedangkan Ar-Rahim artinya Maha Penyayang.',
            contoh: [
              'Allah memberi sinar matahari dan udara gratis untuk semua orang (Ar-Rahman).',
              'Allah menumbuhkan padi dan ikan bandeng di tambak Sidoarjo sebagai rezeki.',
              'Allah menyayangi anak yang rajin salat, jujur, dan patuh (Ar-Rahim).',
              'Kita meneladani dengan menyayangi kucing, tanaman, dan teman di sekolah.'
            ],
            pemantik: [
              'Siapa yang menciptakan matahari, air sungai, dan tubuh kita?',
              'Bagaimana cara kita menyayangi teman dan hewan di rumah?'
            ],
            kosakata: [
              { istilah: 'Asmaulhusna', arti: 'Nama-nama Allah yang baik dan indah', contohKalimat: 'Jumlah Asmaulhusna ada 99.' },
              { istilah: 'Ar-Rahman', arti: 'Allah Maha Pengasih', contohKalimat: 'Allah mengasihi semua makhluk di dunia.' },
              { istilah: 'Ar-Rahim', arti: 'Allah Maha Penyayang', contohKalimat: 'Allah menyayangi orang yang beriman.' }
            ],
            tabel: {
              judul: 'Perbedaan Ar-Rahman dan Ar-Rahim',
              headers: ['Asmaulhusna', 'Arti', 'Untuk Siapa?'],
              rows: [
                ['Ar-Rahman', 'Maha Pengasih', 'Semua makhluk di dunia (manusia, hewan, tumbuhan)'],
                ['Ar-Rahim', 'Maha Penyayang', 'Khusus bagi hamba yang beriman di dunia dan akhirat']
              ]
            },
            hafalkan: [
              'Asmaulhusna artinya nama-nama Allah yang baik.',
              'Jumlah Asmaulhusna seluruhnya ada 99 nama.',
              'Ar-Rahman artinya Allah Maha Pengasih.',
              'Ar-Rahim artinya Allah Maha Penyayang.',
              'Ar-Rahman dan Ar-Rahim ada di dalam bacaan basmalah.',
              'Kita harus saling menyayangi sesama makhluk Allah.'
            ],
            tahukahKamu: 'Setiap kali membaca "Bismillahirrahmanirrahim", kita sudah menyebut dua Asmaulhusna sekaligus: Ar-Rahman dan Ar-Rahim!',
            qaPairs: [
              ['Asmaulhusna artinya nama-nama Allah yang', 'baik dan indah', 'sulit dibaca', 'panjang saja', 'rahasia', 'Asmaulhusna adalah nama-nama Allah Swt. yang baik dan indah.'],
              ['Jumlah Asmaulhusna ada', '99', '10', '25', '50', 'Allah memiliki 99 Asmaulhusna.'],
              ['Ar-Rahman artinya Allah Maha', 'Pengasih', 'Melihat', 'Mendengar', 'Besar', 'Ar-Rahman berarti Maha Pengasih kepada seluruh makhluk.'],
              ['Ar-Rahim artinya Allah Maha', 'Penyayang', 'Kaya', 'Kuat', 'Adil', 'Ar-Rahim berarti Maha Penyayang kepada orang beriman.'],
              ['Bacaan basmalah menyebut Asmaulhusna Ar-Rahman dan', 'Ar-Rahim', 'Al-Malik', 'Al-Quddus', 'As-Salam', 'Bismillahir-rahmani-r-rahim mengandung Ar-Rahman dan Ar-Rahim.'],
              ['Allah memberi udara untuk bernapas kepada', 'semua makhluk hidup', 'orang kaya saja', 'guru saja', 'anak besar saja', 'Sifat Ar-Rahman meliputi seluruh makhluk di dunia.'],
              ['Contoh meneladani sifat kasih sayang kepada teman adalah', 'membantu teman yang jatuh', 'mengejek teman', 'merebut mainan', 'memukul teman', 'Menolong teman yang kesusahan adalah wujud kasih sayang.'],
              ['Cara menyayangi tanaman di halaman sekolah adalah', 'menyiramnya teratur', 'mencabut daunnya', 'menginjak bunganya', 'membuang sampah di pot', 'Menyiram tanaman membuat tanaman tumbuh subur.'],
              ['Cara menyayangi hewan peliharaan seperti kucing adalah', 'memberi makan dan minum', 'melempar batu', 'menarik ekornya', 'mengurung tanpa air', 'Hewan juga makhluk Allah yang harus disayangi.'],
              ['Rasa syukur atas nikmat Allah diucapkan dengan', 'Alhamdulillah', 'Astaghfirullah', 'Innalillahi', 'Permisi', 'Alhamdulillah artinya segala puji bagi Allah.'],
              ['Pak Tani di Sidoarjo memanen padi berkat rezeki dari', 'Allah Swt.', 'batu besar', 'awan saja', 'traktor saja', 'Semua rezeki berasal dari kasih sayang Allah Swt.'],
              ['Allah menyayangi orang yang beriman di dunia dan akhirat, itu bukti sifat', 'Ar-Rahim', 'Al-Khaliq', 'Al-Bari', 'Al-Aziz', 'Ar-Rahim adalah kasih sayang khusus Allah bagi orang beriman.'],
              ['Melihat adik menangis, sikap kita sebaiknya', 'menghiburnya dengan lembut', 'ikut memarahi', 'menertawakannya', 'pergi menjauh', 'Menghibur adik adalah bukti kasih sayang dalam keluarga.'],
              ['Berbagi bekal kue dengan teman yang lupa membawa bekal adalah sikap', 'terpuji', 'tercela', 'sombong', 'pelit', 'Berbagi membuat teman senang dan disayang Allah.'],
              ['Air hujan yang turun menyuburkan sawah di Porong adalah bukti Allah Maha', 'Pengasih', 'Marah', 'Pelit', 'Lupa', 'Hujan adalah rahmat dari Allah Ar-Rahman.'],
              ['Agar disayang Allah, kita harus rajin', 'beribadah dan berbuat baik', 'bermalas-malasan', 'berbohong', 'melawan orang tua', 'Allah mencintai anak yang taat dan berakhlak baik.'],
              ['Jika melihat sampah plastik di kolam ikan, kita sebaiknya', 'mengambil dan membuangnya ke tempat sampah', 'menambah sampah lagi', 'membiarkannya', 'melempar ke teman', 'Menjaga kolam tetap bersih melindungi ikan-ikan.'],
              ['Kepada ayah dan ibu, kita menunjukkan kasih sayang dengan', 'patuh dan berkata lembut', 'berteriak', 'membantah', 'cemberut', 'Patuh kepada orang tua adalah bentuk kasih sayang anak saleh.'],
              ['Tanda orang yang tidak punya kasih sayang adalah suka', 'menyakiti makhluk lain', 'tersenyum ramah', 'menolong tetangga', 'menyapa guru', 'Anak penyayang tidak pernah menyakiti makhluk lain.'],
              ['Lawan kata dari sikap penyayang adalah', 'kejam atau kasar', 'ramah', 'sabar', 'jujur', 'Orang penyayang bersikap lembut, bukan kasar.']
            ]
          },
          {
            subBabNo: 2,
            judul: 'Kasih Sayang Nabi Muhammad saw.',
            atp: 'Peserta didik dapat menceritakan contoh kasih sayang Nabi Muhammad saw. kepada anak-anak dan sesama.',
            imgKey: 'gotong',
            imgCaption: 'Meneladani kasih sayang Nabi Muhammad saw. dengan rukun membantu teman (Ilustrasi AI).',
            imgPrompt: 'Flat vector kids illustration, Indonesian elementary kids smiling and helping each other in clean school yard, pure white background, no text',
            pengertian: 'Nabi Muhammad saw. adalah nabi dan rasul terakhir. Beliau sangat penyayang kepada keluarga, anak-anak, orang tua, dan hewan.',
            contoh: [
              'Nabi Muhammad saw. selalu tersenyum dan menyapa anak-anak dengan lembut.',
              'Nabi Muhammad saw. melarang menyakiti hewan dan merusak pohon.',
              'Kita membaca selawat sebagai tanda cinta kepada Nabi Muhammad saw.',
              'Saat bertemu guru di sekolah, kita mengucapkan salam dan tersenyum.'
            ],
            pemantik: [
              'Siapa nama nabi terakhir umat Islam?',
              'Pernahkah kamu mengucapkan selawat kepada Nabi Muhammad saw.?'
            ],
            kosakata: [
              { istilah: 'Teladan', arti: 'Contoh perbuatan baik yang patut ditiru', contohKalimat: 'Nabi Muhammad saw. adalah teladan kita.' },
              { istilah: 'Selawat', arti: 'Doa keselamatan dan cinta untuk Nabi', contohKalimat: 'Ayo baca Allahumma salli ala Muhammad.' },
              { istilah: 'Santun', arti: 'Halus budi bahasa dan tingkah lakunya', contohKalimat: 'Berbicara santun disukai semua orang.' }
            ],
            tabel: {
              judul: 'Meneladani Nabi Muhammad saw.',
              headers: ['Sikap Nabi', 'Cara Meniru di Rumah / Sekolah'],
              rows: [
                ['Sayang anak kecil', 'Menjaga dan mengajak bermain adik dengan rukun'],
                ['Gemar memberi salam', 'Mengucap Assalamu’alaikum saat bertemu guru dan teman'],
                ['Menyayangi orang lemah', 'Menjenguk teman yang sakit dan berbagi makanan'],
                ['Menyayangi hewan', 'Tidak melempar burung atau mengganggu kucing']
              ]
            },
            hafalkan: [
              'Nabi Muhammad saw. adalah nabi dan rasul terakhir.',
              'Nabi Muhammad saw. adalah teladan yang baik (uswatun hasanah).',
              'Nabi Muhammad saw. sangat menyayangi anak-anak dan keluarga.',
              'Bacaan selawat pendek: Allahumma salli ‘ala Muhammad.',
              'Salam umat Islam: Assalamu’alaikum warahmatullahi wabarakatuh.',
              'Kita meniru Nabi dengan berkata jujur, lembut, dan suka menolong.'
            ],
            tahukahKamu: 'Ketika Nabi Muhammad saw. pulang bepergian, anak-anak di Madinah selalu menyambut beliau dengan gembira karena beliau sangat ramah.',
            qaPairs: [
              ['Nabi dan rasul terakhir umat Islam adalah', 'Nabi Muhammad saw.', 'Nabi Adam a.s.', 'Nabi Nuh a.s.', 'Nabi Musa a.s.', 'Nabi Muhammad saw. adalah penutup para nabi.'],
              ['Tanda cinta kita kepada Nabi Muhammad saw. adalah rajin membaca', 'selawat', 'komik', 'berita', 'iklan', 'Membaca selawat adalah doa dan tanda cinta kepada Nabi.'],
              ['Contoh bacaan selawat pendek adalah', 'Allahumma salli ‘ala Muhammad', 'Subhanallah', 'Bismillah', 'Innalillahi', 'Kita biasa mengucapkan Allahumma salli ‘ala Muhammad.'],
              ['Sifat Nabi Muhammad saw. kepada anak-anak adalah', 'sangat penyayang', 'pemarah', 'sombong', 'kasar', 'Beliau selalu ramah, lembut, dan mencintai anak-anak.'],
              ['Saat bertemu teman sesama muslim kita mengucapkan', 'Assalamu’alaikum', 'Selamat tidur', 'Pergi sana', 'Diam saja', 'Mengucap salam mendoakan keselamatan teman.'],
              ['Jawaban dari ucapan Assalamu’alaikum adalah', 'Wa’alaikumussalam', 'Alhamdulillah', 'Terima kasih', 'Aamiin', 'Kita wajib menjawab salam dengan Wa’alaikumussalam.'],
              ['Arti kata "teladan" adalah', 'contoh baik yang ditiru', 'barang mahal', 'permainan baru', 'makanan enak', 'Nabi Muhammad saw. adalah suri teladan terbaik.'],
              ['Jika mendengar nama Nabi Muhammad disebut, kita ucapkan', 'Sallallahu ‘alaihi wasallam', 'Selamat pagi', 'Halo teman', 'Sudah selesai', 'Singkatan "saw." artinya sallallahu ‘alaihi wasallam.'],
              ['Nabi Muhammad saw. melarang kita ... hewan', 'menyakiti', 'memberi makan', 'menyayangi', 'merawat', 'Islam mengajarkan kasih sayang kepada semua hewan.'],
              ['Jika teman di kelas 1 sedang sakit, kita sebaiknya', 'mendoakan dan menjenguknya', 'mengejeknya', 'melupakannya', 'menertawakannya', 'Menjenguk orang sakit adalah akhlak mulia yang dicontohkan Nabi.'],
              ['Nabi Muhammad saw. saat berbicara selalu berkata', 'jujur dan lembut', 'bohong', 'keras dan kasar', 'marah-marah', 'Kejujuran Nabi membuatnya dijuluki Al-Amin (dapat dipercaya).'],
              ['Gelar Nabi Muhammad saw. karena sangat jujur adalah', 'Al-Amin', 'Al-Faruq', 'As-Siddiq', 'Al-Kamil', 'Al-Amin artinya orang yang dapat dipercaya.'],
              ['Menyayangi anak yatim berarti kita meneladani', 'Nabi Muhammad saw.', 'orang sombong', 'anak nakal', 'orang pelit', 'Nabi sangat memuliakan dan menyayangi anak yatim.'],
              ['Di rumah, contoh meniru kasih sayang Nabi adalah', 'membantu ibu merapikan mainan', 'membiarkan kamar berantakan', 'berebut mainan dengan adik', 'menolak disuruh belajar', 'Membantu orang tua membuat rumah rukun dan bahagia.'],
              ['Jika ada teman yang berbeda suku, sikap kita tetap', 'sopan dan berteman baik', 'menjauhinya', 'mengejek bahasanya', 'tidak mau menyapa', 'Nabi mengajarkan kasih sayang untuk seluruh alam.'],
              ['Kepada nenek dan kakek, kita harus bersikap', 'hormat dan sayang', 'cuek saja', 'berkata kasar', 'membentak', 'Menghormati orang yang lebih tua adalah ajaran Nabi.'],
              ['Ketika sedang marah, sebaiknya kita', 'bersabar dan menahan diri', 'memukul meja', 'melempar buku', 'berteriak keras', 'Nabi mengajarkan untuk tidak mudah marah.'],
              ['Saat memberi sesuatu kepada orang lain gunakan tangan', 'kanan', 'kiri', 'kaki', 'siku', 'Menggunakan tangan kanan lebih sopan dan sesuai sunah.'],
              ['Budi menemukan pensil teman di kelas. Sikap meneladani Nabi adalah', 'mengembalikan kepada pemiliknya', 'menyembunyikan di tas', 'mematahkannya', 'membawa pulang', 'Mengembalikan barang temuan menunjukkan sifat jujur.'],
              ['Orang yang suka memaafkan kesalahan teman akan', 'disayang Allah dan punya banyak teman', 'dijauhi teman', 'rugi sendiri', 'selalu sedih', 'Memaafkan adalah sifat mulia Nabi Muhammad saw.']
            ]
          }
        ]
      },
      {
        babNo: 8,
        judul: 'Aku Suka Berterima Kasih dan Disiplin',
        ikon: 'star',
        halamanBuku: 'hlm. 113–128',
        cp: 'Elemen Akhlak: Membiasakan ucapan terima kasih kepada Allah dan sesama serta berperilaku disiplin dalam kehidupan sehari-hari.',
        verifikasi: true,
        subBab: [
          {
            subBabNo: 1,
            judul: 'Berterima Kasih kepada Sesama',
            atp: 'Peserta didik dapat membiasakan ucapan terima kasih saat menerima kebaikan.',
            imgKey: 'gotong',
            imgCaption: 'Mengucapkan terima kasih membuat pertemanan di sekolah semakin hangat (Ilustrasi AI).',
            imgPrompt: 'Flat vector kids illustration, two friendly Indonesian kids smiling in school yard sharing help, white background, no text',
            pengertian: 'Berterima kasih adalah ucapan syukur dan rasa senang saat kita diberi sesuatu atau ditolong oleh orang lain.',
            contoh: [
              'Mengucap "Terima kasih, Bu" setelah ibu menyiapkan sarapan bandeng goreng.',
              'Mengucap "Terima kasih" saat teman meminjamkan penghapus.',
              'Mengucap "Alhamdulillah" sebagai rasa terima kasih kepada Allah.',
              'Mengucap "Jazakallahu khairan" artinya semoga Allah membalas kebaikanmu.'
            ],
            pemantik: [
              'Apa yang kamu ucapkan jika diberi hadiah oleh ayah?',
              'Bagaimana perasaanmu jika ada teman yang berterima kasih padamu?'
            ],
            kosakata: [
              { istilah: 'Terima kasih', arti: 'Ungkapan rasa syukur atas kebaikan', contohKalimat: 'Terima kasih sudah menolongku.' },
              { istilah: 'Bersyukur', arti: 'Berterima kasih kepada Allah Swt.', contohKalimat: 'Kita bersyukur punya tubuh yang sehat.' },
              { istilah: 'Jazakallahu khairan', arti: 'Semoga Allah membalas dengan kebaikan', contohKalimat: 'Ustaz mengajarkan doa terima kasih ini.' }
            ],
            tabel: {
              judul: 'Kapan Kita Berterima Kasih?',
              headers: ['Situasi', 'Ucapan yang Tepat'],
              rows: [
                ['Mendapat nikmat sehat dari Allah', 'Alhamdulillah'],
                ['Diberi makanan atau hadiah', 'Terima kasih banyak'],
                ['Ditolong guru atau teman', 'Terima kasih sudah membantu'],
                ['Mendoakan orang yang menolong', 'Jazakallahu khairan']
              ]
            },
            hafalkan: [
              'Berterima kasih kepada Allah disebut bersyukur.',
              'Ucapan syukur kepada Allah adalah Alhamdulillah.',
              'Kita berterima kasih saat diberi sesuatu atau ditolong.',
              'Terima kasih diucapkan dengan wajah tersenyum dan sopan.',
              'Orang yang berterima kasih disayang Allah dan teman.'
            ],
            tahukahKamu: 'Nabi Muhammad saw. bersabda bahwa orang yang tidak berterima kasih kepada manusia berarti belum bersyukur kepada Allah.',
            qaPairs: [
              ['Saat diberi pensil oleh ibu, kita mengucapkan', 'terima kasih', 'maaf', 'selamat tinggal', 'diam saja', 'Mengucap terima kasih menghargai kebaikan ibu.'],
              ['Berterima kasih kepada Allah Swt. disebut', 'bersyukur', 'bermain', 'berlomba', 'berteriak', 'Bersyukur adalah wujud terima kasih kepada Allah.'],
              ['Ucapan terima kasih kepada Allah adalah', 'Alhamdulillah', 'Permisi', 'Halo', 'Sampai jumpa', 'Alhamdulillah artinya segala puji bagi Allah.'],
              ['Ketika mengucap terima kasih, wajah kita sebaiknya', 'tersenyum ramah', 'cemberut', 'melotot', 'membuang muka', 'Senyuman membuat ucapan terima kasih terasa tulus.'],
              ['Jika teman berkata "terima kasih", jawaban kita adalah', 'sama-sama', 'terserah', 'tidak mau', 'pergi sana', 'Sama-sama adalah balasan sopan atas ucapan terima kasih.'],
              ['Rina ditolong Rani mengambil buku yang jatuh. Rina mengucapkan', 'terima kasih, Rani', 'kenapa jatuh?', 'jangan pegang', 'awas kamu', 'Setiap pertolongan pantas dibalas terima kasih.'],
              ['Jazakallahu khairan adalah doa agar Allah membalas dengan', 'kebaikan', 'kemarahan', 'hukuman', 'kesedihan', 'Doa ini sering diucapkan umat Islam sebagai terima kasih.'],
              ['Setelah selesai makan nasi dan kerupuk udang, kita berterima kasih kepada', 'Allah dan orang tua', 'piring saja', 'meja makan', 'sendok', 'Allah pemberi rezeki dan orang tua yang menyiapkan makanan.'],
              ['Siapa yang paling berjasa merawat kita sejak bayi?', 'orang tua (ayah dan ibu)', 'tetangga jauh', 'pedagang mainan', 'sopir bus', 'Ayah dan ibu wajib kita hormati dan syukuri jasanya.'],
              ['Di sekolah, kita berterima kasih kepada ... yang mengajar kita', 'guru', 'papan tulis', 'kursi', 'gerbang', 'Guru membimbing kita membaca, menulis, dan berakhlak baik.'],
              ['Contoh perbuatan berterima kasih kepada guru adalah', 'belajar dengan sungguh-sungguh', 'ramai saat pelajaran', 'tidak mengerjakan tugas', 'tidur di kelas', 'Belajar rajin membuat guru senang dan bangga.'],
              ['Kepada petugas kebersihan sekolah, kita juga harus', 'berterima kasih dan sopan', 'membuang sampah sembarangan', 'mengejeknya', 'mengabaikannya', 'Semua orang yang berjasa patut dihormati.'],
              ['Perasaan orang yang menerima ucapan terima kasih adalah', 'senang dan dihargai', 'sedih', 'marah', 'takut', 'Ucapan terima kasih menumbuhkan rasa bahagia.'],
              ['Lawan dari sikap bersyukur adalah', 'kufur nikmat (tidak bersyukur)', 'sabar', 'ramah', 'jujur', 'Kita tidak boleh mengeluh terus dan melupakan nikmat Allah.'],
              ['Jika kita bersyukur, Allah berjanji akan ... nikmat-Nya', 'menambah', 'mengambil semua', 'menghapus', 'mengurangi', 'Allah menambah nikmat bagi hamba yang bersyukur.'],
              ['Ayah membelikan tas sekolah dari Tanggulangin. Sikap kita', 'berterima kasih dan merawat tas', 'melempar tas', 'mencoret tas', 'marah minta lagi', 'Merawat barang pemberian adalah bukti syukur.'],
              ['Berterima kasih termasuk akhlak yang', 'mulia dan terpuji', 'buruk', 'sombong', 'terlarang', 'Berterima kasih sangat dianjurkan dalam agama.'],
              ['Ucapan terima kasih harus diucapkan dengan suara', 'lembut dan jelas', 'membentak', 'berbisik marah', 'sambil tertawa mengejek', 'Suara lembut menunjukkan kesopanan.'],
              ['Selain lewat kata-kata, terima kasih kepada ibu bisa dilakukan dengan', 'membantu pekerjaan ringan di rumah', 'meminta jajan terus', 'mengotori lantai', 'menonton TV seharian', 'Membantu ibu adalah terima kasih lewat perbuatan.'],
              ['Jika teman meminjamkan rautan, setelah selesai kita', 'mengembalikan dan ucap terima kasih', 'memasukkan ke tas sendiri', 'membuangnya', 'membiarkan hilang', 'Kembalikan barang pinjaman dengan utuh dan ucap terima kasih.']
            ]
          },
          {
            subBabNo: 2,
            judul: 'Hidup Disiplin Setiap Hari',
            atp: 'Peserta didik dapat menyebutkan contoh perilaku disiplin waktu, belajar, dan beribadah.',
            imgKey: 'olahraga',
            imgCaption: 'Bangun pagi dan berolahraga teratur adalah contoh anak disiplin (Ilustrasi AI).',
            imgPrompt: 'Flat vector kids illustration, cheerful Indonesian kids exercising in the morning, pure white background, no text',
            pengertian: 'Disiplin adalah sikap patuh dan tertib mengikuti aturan yang berlaku, baik di rumah, sekolah, maupun saat beribadah.',
            contoh: [
              'Bangun pagi tepat waktu lalu salat Subuh.',
              'Berangkat ke sekolah di Porong sebelum bel berbunyi.',
              'Memakai seragam rapi dan lengkap sesuai hari.',
              'Menaruh sepatu di rak dan buku di meja belajar.'
            ],
            pemantik: [
              'Pukul berapa kamu bangun pagi setiap hari?',
              'Apa jadinya jika kita tidak menaati aturan antre?'
            ],
            kosakata: [
              { istilah: 'Disiplin', arti: 'Patuh dan tertib pada aturan', contohKalimat: 'Anak disiplin datang tepat waktu.' },
              { istilah: 'Tertib', arti: 'Rapi dan teratur sesuai urutan', contohKalimat: 'Siswa berbaris tertib sebelum masuk kelas.' },
              { istilah: 'Tepat waktu', arti: 'Tidak terlambat dari jadwal', contohKalimat: 'Salat lima waktu dikerjakan tepat waktu.' }
            ],
            tabel: {
              judul: 'Jadwal Disiplin Anak Kelas 1',
              headers: ['Waktu', 'Kegiatan Disiplin'],
              rows: [
                ['Pagi', 'Bangun pagi, salat Subuh, mandi, sarapan, berangkat sekolah'],
                ['Siang', 'Pulang sekolah, ganti baju, makan siang, salat Zuhur, istirahat'],
                ['Sore', 'Salat Asar, mengaji di TPQ, bermain secukupnya'],
                ['Malam', 'Salat Magrib & Isya, belajar, siapkan tas, tidur tidak larut']
              ]
            },
            hafalkan: [
              'Disiplin artinya patuh dan tertib mengikuti aturan.',
              'Disiplin beribadah: salat lima waktu tepat waktu.',
              'Disiplin di sekolah: datang sebelum bel dan memakai seragam rapi.',
              'Disiplin di rumah: bangun pagi, belajar, dan merapikan mainan.',
              'Manfaat disiplin: hidup rapi, tenang, dan mudah meraih cita-cita.'
            ],
            tahukahKamu: 'Menyiapkan buku dan seragam pada malam hari membuat kita tidak terburu-buru di pagi hari!',
            qaPairs: [
              ['Patuh dan tertib mengikuti aturan disebut', 'disiplin', 'malas', 'sombong', 'ceroboh', 'Disiplin berarti taat pada aturan dan waktu.'],
              ['Contoh disiplin beribadah adalah', 'salat lima waktu tepat waktu', 'menunda-nunda salat', 'bermain saat azan', 'tidur saat Subuh', 'Anak saleh segera bersiap salat saat azan berkumandang.'],
              ['Saat bel masuk sekolah berbunyi, siswa harus', 'segera berbaris rapi masuk kelas', 'tetap jajan di kantin', 'berlari keluar gerbang', 'tidur di lapangan', 'Masuk kelas tepat waktu menunjukkan disiplin sekolah.'],
              ['Agar tidak terlambat ke sekolah, malam hari kita harus', 'tidur tidak terlalu larut', 'bermain HP sampai tengah malam', 'menonton film semalaman', 'begadang', 'Tidur cukup membuat tubuh segar di pagi hari.'],
              ['Sepulang sekolah, sepatu diletakkan di', 'rak sepatu', 'atas kasur', 'meja makan', 'tengah jalan', 'Menaruh sepatu di rak membuat rumah rapi.'],
              ['Saat membeli makanan di kantin, sikap disiplin adalah', 'mengantre dengan tertib', 'menyerobot teman', 'mendorong dari belakang', 'berteriak paling depan', 'Mengantre melatih kesabaran dan ketertiban.'],
              ['Memakai seragam sesuai jadwal hari adalah contoh disiplin di', 'sekolah', 'pasar', 'kolam renang', 'kebun binatang', 'Seragam sekolah dipakai rapi sesuai ketentuan.'],
              ['Ketika lampu lalu lintas menyala merah di jalan raya Porong, kendaraan harus', 'berhenti', 'melaju kencang', 'belok sembarangan', 'membunyikan klakson keras', 'Lampu merah berarti berhenti demi keselamatan bersama.'],
              ['Manfaat hidup disiplin adalah', 'hidup menjadi teratur dan tenang', 'sering terlambat', 'dimarahi setiap hari', 'barang sering hilang', 'Kedisiplinan memudahkan semua kegiatan kita.'],
              ['Kapan waktu terbaik menyiapkan buku pelajaran untuk esok?', 'malam hari sebelum tidur', 'saat sudah di jalan', 'setelah bel berbunyi', 'siang nanti', 'Menyiapkan tas malam hari mencegah buku tertinggal.'],
              ['Setelah selesai bermain balok kayu, kita wajib', 'merapikannya kembali ke kotak', 'membiarkan berserakan', 'menyuruh adik semua', 'menendangnya', 'Merapikan mainan melatih tanggung jawab dan disiplin.'],
              ['Akibat jika anak tidak disiplin bangun pagi adalah', 'terlambat datang ke sekolah', 'menjadi juara lari', 'dapat hadiah', 'lebih cepat sampai', 'Bangun kesiangan membuat kita tergesa-gesa dan terlambat.'],
              ['Saat upacara bendera hari Senin, sikap disiplin adalah', 'berdiri tegak dan khidmat', 'mengobrol dengan teman', 'duduk di rumput', 'bermain kejar-kejaran', 'Berdiri rapi menghormati bendera Merah Putih.'],
              ['Belajar disiplin sebaiknya dimulai sejak', 'kecil', 'sudah tua', 'sudah lulus kuliah', 'kapan saja nanti', 'Kebiasaan baik sejak kecil akan terbawa sampai dewasa.'],
              ['Tugas PR dari guru sebaiknya dikerjakan dengan', 'segera dan jujur', 'menunda sampai pagi', 'menyontek teman', 'tidak dikerjakan', 'Mengerjakan PR tepat waktu bukti siswa disiplin.'],
              ['Sampah bungkus jajan harus dibuang ke', 'tempat sampah', 'laci meja', 'selokan', 'bawah kursi', 'Membuang sampah pada tempatnya menjaga lingkungan sehat.'],
              ['Saat menyeberang jalan, kita menyeberang di', 'zebra cross (tempat penyeberangan)', 'tengah tikungan', 'belakang truk', 'sembarang tempat', 'Zebra cross aman untuk pejalan kaki.'],
              ['Budi rutin mengaji setiap sore pukul empat. Budi adalah anak yang', 'disiplin waktu', 'pemalas', 'pelupa', 'penakut', 'Melakukan kegiatan sesuai jadwal adalah disiplin waktu.'],
              ['Berjalan di koridor sekolah sebaiknya', 'tenang dan tidak berlari', 'berlarian kencang', 'saling dorong', 'melompat-lompat', 'Berjalan tertib mencegah tabrakan dan jatuh.'],
              ['Menonton TV atau bermain gawai sebaiknya', 'dibatasi waktunya sesuai izin orang tua', 'seharian penuh', 'sambil melupakan salat', 'sampai lupa makan', 'Membatasi waktu layar menjaga kesehatan mata dan disiplin belajar.']
            ]
          }
        ]
      },
      {
        babNo: 9,
        judul: 'Membiasakan Hidup Bersih',
        ikon: 'droplet',
        halamanBuku: 'hlm. 129–144',
        cp: 'Elemen Fikih: Mengenal konsep bersuci (taharah) dan mempraktikkan tata cara wudu dengan tertib.',
        verifikasi: true,
        subBab: [
          {
            subBabNo: 1,
            judul: 'Bersuci (Taharah) dan Hidup Bersih',
            atp: 'Peserta didik dapat menjelaskan arti bersuci dan menyebutkan alat untuk bersuci.',
            imgKey: 'masjid',
            imgCaption: 'Air bersih yang mengalir digunakan untuk bersuci sebelum ibadah (Ilustrasi AI).',
            imgPrompt: 'Flat vector kids illustration, sparkling clean water taps for ablution outside a small bright mosque, pure white background, no text',
            pengertian: 'Bersuci (taharah) adalah membersihkan diri, pakaian, dan tempat ibadah dari kotoran, hadas, dan najis agar sah beribadah.',
            contoh: [
              'Mandi dua kali sehari memakai air bersih dan sabun.',
              'Mencuci tangan sebelum makan dan sesudah dari kamar mandi.',
              'Berwudu memakai air suci dan menyucikan.',
              'Tayamum memakai debu yang suci jika tidak ada air.'
            ],
            pemantik: [
              'Mengapa Islam menyukai kebersihan?',
              'Air apa saja yang boleh dipakai untuk bersuci?'
            ],
            kosakata: [
              { istilah: 'Taharah', arti: 'Bersuci dari najis dan hadas', contohKalimat: 'Sebelum salat kita melakukan taharah.' },
              { istilah: 'Najis', arti: 'Kotoran yang menghalangi sahnya ibadah', contohKalimat: 'Pakaian salat harus bersih dari najis.' },
              { istilah: 'Tayamum', arti: 'Bersuci memakai debu suci pengganti wudu', contohKalimat: 'Jika tidak ada air, kita boleh tayamum.' }
            ],
            tabel: {
              judul: 'Alat untuk Bersuci',
              headers: ['Jenis Alat', 'Contoh'],
              rows: [
                ['Air suci menyucikan', 'Air sumur, air keran (PDAM), air hujan, air sungai yang bersih, air laut'],
                ['Pengganti air (saat darurat)', 'Debu/tanah yang suci untuk tayamum'],
                ['Untuk istinja (cebok)', 'Air bersih (utama), atau tisu/batu bersih jika tidak ada air']
              ]
            },
            hafalkan: [
              'Kebersihan adalah sebagian dari iman.',
              'Taharah artinya bersuci dari najis dan hadas.',
              'Alat bersuci yang paling utama adalah air bersih yang suci.',
              'Contoh air suci: air hujan, air sumur, air PDAM, air laut.',
              'Air teh, kopi, dan sirup tidak boleh dipakai berwudu.',
              'Jika tidak ada air, pengganti wudu adalah tayamum dengan debu suci.'
            ],
            tahukahKamu: 'Allah Swt. sangat mencintai orang yang bertaubat dan orang yang menyucikan diri (QS. Al-Baqarah: 222).',
            qaPairs: [
              ['Arti kata taharah adalah', 'bersuci', 'berlari', 'bernyanyi', 'berdagang', 'Taharah berarti membersihkan diri dari hadas dan najis.'],
              ['Kebersihan adalah sebagian dari', 'iman', 'permainan', 'tidur', 'hobi', 'Hadis Nabi mengajarkan bahwa kebersihan sebagian dari iman.'],
              ['Alat bersuci yang paling utama adalah', 'air bersih yang suci', 'minyak goreng', 'sirup merah', 'susu cair', 'Air mutlak (suci dan menyucikan) adalah alat utama bersuci.'],
              ['Air berikut yang BOLEH dipakai berwudu adalah', 'air sumur yang jernih', 'air teh manis', 'air kopi', 'air sabun', 'Air teh, kopi, dan sabun sudah berubah sehingga tidak sah untuk wudu.'],
              ['Kotoran yang membuat salat tidak sah disebut', 'najis', 'wangi', 'hiasan', 'sabun', 'Badan, pakaian, dan tempat salat harus bebas dari najis.'],
              ['Jika sama sekali tidak ada air, kita bersuci dengan cara', 'tayamum', 'mandi susu', 'tidak salat', 'berlari', 'Tayamum adalah keringanan bersuci memakai debu suci.'],
              ['Tayamum dilakukan menggunakan', 'debu yang suci dan bersih', 'lumpur kotor', 'cat tembok', 'pasir bercampur sampah', 'Debu tayamum harus kering, bersih, dan suci.'],
              ['Kita mandi sebaiknya minimal ... kali sehari', 'dua', 'satu minggu sekali', 'sebulan sekali', 'lima jam sekali', 'Mandi pagi dan sore menjaga tubuh tetap bersih dan segar.'],
              ['Membersihkan gigi dilakukan menggunakan sikat dan', 'pasta gigi', 'sabun cuci piring', 'sampo', 'minyak rambut', 'Menggosok gigi mencegah gigi berlubang dan bau mulut.'],
              ['Membersihkan kotoran setelah buang air kecil/besar disebut', 'istinja', 'sujud', 'rukuk', 'azan', 'Istinja adalah membersihkan diri setelah buang air.'],
              ['Air hujan yang turun langsung dari langit hukumnya', 'suci dan menyucikan', 'najis', 'kotor sekali', 'tidak boleh disentuh', 'Air hujan termasuk air suci menyucikan.'],
              ['Agar kuku tidak menyimpan kuman, kuku panjang harus', 'dipotong rapi', 'dibiarkan panjang', 'digigit terus', 'diwarnai tanah', 'Kuku pendek dan bersih mencegah kuman masuk ke perut.'],
              ['Mencuci rambut agar bersih dan wangi menggunakan', 'sampo', 'odol', 'bedak', 'garam', 'Sampo membersihkan kulit kepala dan rambut.'],
              ['Sebelum makan nasi, kita harus', 'mencuci tangan dengan sabun', 'langsung mengambil', 'mengelap ke baju', 'meniup tangan', 'Sabun membunuh kuman di tangan.'],
              ['Pakaian untuk salat harus dalam keadaan', 'bersih dan suci', 'mahal dan baru', 'basah kuyup', 'berlumpur', 'Tidak harus baru, yang penting bersih dan suci dari najis.'],
              ['Masuk ke kamar mandi sebaiknya mendahulukan kaki', 'kiri', 'kanan', 'dua kaki lompat', 'mundur', 'Adab masuk kamar mandi adalah membaca doa dan kaki kiri dahulu.'],
              ['Keluar dari kamar mandi mendahulukan kaki', 'kanan', 'kiri', 'berlari', 'melompat', 'Keluar kamar mandi dengan kaki kanan lalu mengucap Ghufranaka.'],
              ['Tiga hal yang harus bersih saat salat: badan, pakaian, dan', 'tempat salat', 'sepeda', 'tas belanja', 'televisi', 'Kebersihan badan, baju, dan sajadah/tempat salat syarat sah salat.'],
              ['Anak yang rajin menjaga kebersihan tubuhnya akan', 'sehat dan terhindar dari penyakit', 'mudah sakit perut', 'gatal-gatal', 'dijauhi teman', 'Kebersihan pangkal kesehatan.'],
              ['Air di gelas yang terkena air kencing tikus hukumnya menjadi', 'najis (tidak boleh untuk wudu)', 'tetap boleh diminum', 'suci menyucikan', 'harum', 'Air sedikit yang terkena najis tidak boleh dipakai bersuci.']
            ]
          },
          {
            subBabNo: 2,
            judul: 'Tata Cara Wudu yang Benar',
            atp: 'Peserta didik dapat menyebutkan urutan gerakan wudu secara runtut (tertib).',
            imgKey: 'masjid',
            imgCaption: 'Tempat wudu yang rapi dan bersih di masjid dekat rumah (Ilustrasi AI).',
            imgPrompt: 'Flat vector kids illustration, neat outdoor ablution area with flowing clear water taps, clean white background, no text',
            pengertian: 'Wudu adalah cara bersuci menggunakan air bersih sebelum melaksanakan salat atau membaca Al-Qur’an.',
            contoh: [
              'Membaca basmalah dan niat wudu di dalam hati.',
              'Membasuh telapak tangan, berkumur, dan membasuh hidung.',
              'Membasuh muka, kedua tangan sampai siku, mengusap kepala, membasuh telinga, dan mencuci kaki sampai mata kaki.',
              'Di musala sekolah di Porong, siswa kelas 1 mengantre wudu dan menghemat air keran.'
            ],
            pemantik: [
              'Bagian tubuh mana saja yang dibasuh saat berwudu?',
              'Mengapa keran air harus ditutup rapat setelah selesai wudu?'
            ],
            kosakata: [
              { istilah: 'Wudu', arti: 'Bersuci dengan air sebelum salat', contohKalimat: 'Ayo berwudu sebelum salat Zuhur.' },
              { istilah: 'Rukun wudu', arti: 'Bagian wudu yang wajib dilakukan', contohKalimat: 'Membasuh muka termasuk rukun wudu.' },
              { istilah: 'Tertib', arti: 'Berurutan dari awal sampai akhir', contohKalimat: 'Wudu harus dilakukan dengan tertib.' }
            ],
            tabel: {
              judul: 'Urutan Rukun Wudu (6 Wajib)',
              headers: ['Urutan', 'Rukun Wudu'],
              rows: [
                ['1', 'Niat berwudu karena Allah Swt.'],
                ['2', 'Membasuh seluruh muka (wajah)'],
                ['3', 'Membasuh kedua tangan sampai siku'],
                ['4', 'Mengusap sebagian kepala'],
                ['5', 'Membasuh kedua kaki sampai mata kaki'],
                ['6', 'Tertib (berurutan tidak dibolak-balik)']
              ]
            },
            hafalkan: [
              'Wudu wajib dilakukan sebelum melaksanakan salat.',
              'Rukun wudu ada 6: niat, muka, tangan sampai siku, kepala, kaki sampai mata kaki, tertib.',
              'Saat wudu dianjurkan membasuh setiap anggota sebanyak 3 kali.',
              'Mendahulukan anggota badan sebelah kanan saat berwudu.',
              'Setelah selesai wudu, tutup keran air dan baca doa setelah wudu.',
              'Hal yang membatalkan wudu: buang angin (kentut), buang air, dan tidur nyenyak.'
            ],
            tahukahKamu: 'Berwudu membuat wajah, tangan, dan kaki kita segar sekaligus melatih kita hidup hemat air!',
            qaPairs: [
              ['Sebelum salat, kita wajib melaksanakan', 'wudu', 'makan besar', 'tidur siang', 'lari pagi', 'Salat tidak sah tanpa wudu terlebih dahulu.'],
              ['Jumlah rukun wudu yang wajib ada', '6', '2', '4', '10', 'Enam rukun wudu: niat, muka, tangan, kepala, kaki, tertib.'],
              ['Rukun wudu yang pertama adalah', 'niat', 'membasuh kaki', 'mengusap telinga', 'duduk', 'Niat di dalam hati mengawali ibadah wudu.'],
              ['Sebelum mulai wudu kita membaca', 'bismillahirrahmanirrahim', 'salam', 'doa tidur', 'doa naik kendaraan', 'Awali wudu dengan bacaan basmalah.'],
              ['Setiap anggota wudu sunah dibasuh sebanyak ... kali', '3', '10', '20', '100', 'Membasuh 3 kali adalah sunah Nabi agar bersih sempurna.'],
              ['Membasuh kedua tangan dilakukan sampai batas', 'siku', 'pergelangan saja', 'bahu', 'jari saja', 'Kedua tangan wajib dibasuh dari ujung jari sampai melewati siku.'],
              ['Setelah membasuh kedua tangan sampai siku, kita mengusap', 'sebagian kepala', 'kaki', 'perut', 'punggung', 'Urutannya: muka -> tangan -> sebagian kepala -> kaki.'],
              ['Membasuh kedua kaki dilakukan sampai batas', 'mata kaki', 'lutut', 'paha', 'tumit saja', 'Kedua kaki dibasuh sampai mata kaki, kanan dulu lalu kiri.'],
              ['Saat membasuh tangan dan kaki, dahulukan sebelah', 'kanan', 'kiri', 'tengah', 'bebas', 'Sunah Nabi mendahulukan anggota kanan.'],
              ['Arti "tertib" dalam rukun wudu adalah', 'berurutan dengan benar', 'sangat cepat', 'sambil bermain air', 'diacak saja', 'Wudu harus urut dari niat hingga membasuh kaki.'],
              ['Gerakan wudu yang terakhir dibasuh adalah', 'kedua kaki sampai mata kaki', 'muka', 'hidung', 'telapak tangan', 'Kaki adalah anggota terakhir sebelum membaca doa sesudah wudu.'],
              ['Berkumur-kumur bertujuan membersihkan', 'mulut dan sisa makanan', 'rambut', 'kaki', 'telinga', 'Berkumur termasuk sunah wudu untuk kebersihan mulut.'],
              ['Salah satu hal yang membatalkan wudu adalah', 'buang angin (kentut)', 'tersenyum', 'berjalan ke masjid', 'membaca Al-Qur’an', 'Kentut, buang air kecil/besar, dan tidur nyenyak membatalkan wudu.'],
              ['Jika wudu kita batal sebelum salat, kita harus', 'berwudu lagi', 'langsung salat saja', 'pulang ke rumah', 'menangis', 'Kita mengulang wudu agar salat menjadi sah.'],
              ['Saat memakai air wudu di sekolah, kita tidak boleh', 'boros dan bermain air', 'hemat air', 'mengantre', 'menutup keran', 'Islam melarang sikap boros air meskipun di sungai mengalir.'],
              ['Setelah selesai berwudu, keran air harus', 'ditutup rapat', 'dibiarkan mengalir', 'dipukul', 'dibuka lebih besar', 'Menutup keran menghemat air bersih.'],
              ['Setelah selesai berwudu, kita dianjurkan membaca', 'doa setelah wudu', 'doa makan', 'doa tidur', 'doa masuk WC', 'Doa sesudah wudu dimulai dengan syahadat.'],
              ['Urutan yang benar: (1) muka (2) kaki (3) tangan sampai siku', '1 - 3 - 2', '2 - 3 - 1', '3 - 1 - 2', '1 - 2 - 3', 'Basuh muka dahulu, lalu tangan sampai siku, kemudian kepala dan kaki.'],
              ['Mengusap kedua daun telinga dilakukan setelah mengusap', 'kepala', 'kaki', 'perut', 'lutut', 'Telinga diusap setelah mengusap kepala sebelum membasuh kaki.'],
              ['Jika sudah berwudu lalu tidur nyenyak sambil berbaring, maka wudunya', 'batal', 'tetap sah', 'bertambah', 'lebih wangi', 'Tidur nyenyak berbaring membatalkan wudu.']
            ]
          }
        ]
      },
      {
        babNo: 10,
        judul: 'Nabi Adam a.s. Manusia Pertama',
        ikon: 'sparkles',
        halamanBuku: 'hlm. 145–160',
        cp: 'Elemen Sejarah Peradaban Islam: Mengenal kisah singkat Nabi Adam a.s. dan meneladani sikap berani mengakui kesalahan dan bertaubat.',
        verifikasi: true,
        subBab: [
          {
            subBabNo: 1,
            judul: 'Kisah Nabi Adam a.s.',
            atp: 'Peserta didik dapat menceritakan secara sederhana penciptaan Nabi Adam a.s. sebagai manusia pertama.',
            imgKey: 'sidoarjo',
            imgCaption: 'Bumi yang indah tempat manusia hidup dan merawat alam (Ilustrasi AI).',
            imgPrompt: 'Flat vector kids illustration, lush peaceful green earth garden with river and trees, sunny sky, pure white background, no text',
            pengertian: 'Nabi Adam a.s. adalah manusia pertama sekaligus nabi pertama yang diciptakan oleh Allah Swt. dari tanah.',
            contoh: [
              'Allah mengajarkan Nabi Adam a.s. nama-nama benda sehingga ia berilmu.',
              'Istri Nabi Adam a.s. bernama Hawa (Siti Hawa).',
              'Nabi Adam a.s. dan Hawa awalnya tinggal di surga yang indah.',
              'Iblis sombong dan menolak menghormati Nabi Adam a.s.'
            ],
            pemantik: [
              'Siapa manusia pertama yang diciptakan Allah Swt.?',
              'Mengapa kita tidak boleh bersikap sombong?'
            ],
            kosakata: [
              { istilah: 'Nabi pertama', arti: 'Nabi yang paling awal diutus Allah', contohKalimat: 'Nabi Adam a.s. adalah nabi pertama.' },
              { istilah: 'Khalifah', arti: 'Pemimpin dan pemelihara bumi', contohKalimat: 'Manusia bertugas merawat bumi.' },
              { istilah: 'Sombong', arti: 'Merasa diri paling hebat', contohKalimat: 'Sifat sombong dibenci Allah.' }
            ],
            tabel: {
              judul: 'Ringkasan Kisah Nabi Adam a.s.',
              headers: ['Pertanyaan', 'Jawaban Singkat'],
              rows: [
                ['Siapa Nabi Adam a.s.?', 'Manusia dan nabi pertama'],
                ['Diciptakan dari apa?', 'Tanah'],
                ['Siapa nama istrinya?', 'Hawa (Siti Hawa)'],
                ['Di mana tinggal awalnya?', 'Di surga, lalu diturunkan ke bumi'],
                ['Siapa yang menggoda?', 'Iblis / setan yang sombong']
              ]
            },
            hafalkan: [
              'Nabi Adam a.s. adalah manusia pertama dan nabi pertama.',
              'Nabi Adam a.s. diciptakan Allah Swt. dari tanah.',
              'Malaikat diciptakan dari cahaya dan selalu taat kepada Allah.',
              'Iblis diciptakan dari api dan bersikap sombong.',
              'Istri Nabi Adam a.s. bernama Hawa.',
              'Allah mengutus Nabi Adam a.s. menjadi khalifah (pemelihara) di bumi.'
            ],
            tahukahKamu: 'Nabi Adam a.s. diberi gelar Abul Basyar yang artinya Bapak seluruh manusia.',
            qaPairs: [
              ['Manusia pertama yang diciptakan Allah Swt. adalah', 'Nabi Adam a.s.', 'Nabi Ibrahim a.s.', 'Nabi Isa a.s.', 'Nabi Yunus a.s.', 'Nabi Adam a.s. adalah manusia sekaligus nabi pertama.'],
              ['Nabi Adam a.s. diciptakan Allah dari', 'tanah', 'api', 'cahaya', 'besi', 'Allah membentuk Nabi Adam a.s. dari tanah lalu meniupkan ruh.'],
              ['Malaikat diciptakan Allah dari', 'cahaya (nur)', 'tanah', 'api', 'air', 'Malaikat tercipta dari cahaya dan selalu patuh pada Allah.'],
              ['Iblis diciptakan Allah dari', 'api', 'tanah', 'cahaya', 'kayu', 'Iblis merasa lebih hebat karena tercipta dari api.'],
              ['Makhluk yang sombong dan menolak menghormati Nabi Adam adalah', 'iblis', 'malaikat', 'burung', 'pohon', 'Iblis diusir dari surga karena kesombongannya.'],
              ['Nama istri Nabi Adam a.s. adalah', 'Hawa', 'Khadijah', 'Aminah', 'Maryam', 'Allah menciptakan Hawa untuk menemani Nabi Adam a.s.'],
              ['Sebelum turun ke bumi, Nabi Adam dan Hawa tinggal di', 'surga', 'gunung', 'lautan', 'gua', 'Surga adalah tempat yang penuh kenikmatan dan keindahan.'],
              ['Keistimewaan Nabi Adam a.s. yang diajarkan Allah adalah mengenal', 'nama-nama benda', 'cara terbang', 'membuat roket', 'menggambar gedung', 'Dengan ilmu itu, malaikat mengakui keutamaan Nabi Adam a.s.'],
              ['Di surga, Allah melarang Nabi Adam dan Hawa mendekati', 'satu pohon terlarang', 'semua sungai', 'semua bunga', 'awan putih', 'Allah menguji ketaatan mereka lewat satu pohon larangan.'],
              ['Siapa yang membujuk Nabi Adam dan Hawa melanggar larangan Allah?', 'iblis', 'malaikat Jibril', 'kelinci', 'ikan', 'Iblis menipu mereka agar memakan buah pohon terlarang.'],
              ['Akibat memakan buah larangan, Nabi Adam dan Hawa diturunkan ke', 'bumi', 'bulan', 'matahari', 'bintang', 'Mereka diturunkan ke bumi sebagai khalifah.'],
              ['Tugas manusia sebagai khalifah di bumi adalah', 'merawat dan menjaga bumi', 'merusak hutan', 'membuang sampah di sungai', 'berkelahi', 'Khalifah berarti pemimpin yang memelihara alam dengan baik.'],
              ['Nabi Adam a.s. diberi singkatan "a.s." yang artinya', 'alaihissalam', 'allahu akbar', 'alhamdulillah', 'amin selalu', 'Alaihissalam artinya semoga keselamatan tercurah kepadanya.'],
              ['Malaikat bersujud hormat kepada Nabi Adam karena', 'taat perintah Allah', 'takut gelap', 'ingin hadiah', 'dipaksa iblis', 'Malaikat selalu melaksanakan semua perintah Allah.'],
              ['Sifat iblis yang harus kita jauhi adalah', 'sombong dan suka membantah', 'jujur', 'ramah', 'sabar', 'Kesombongan menyebabkan celaka.'],
              ['Anak yang merawat tanaman di sekolah meneladani tugas', 'khalifah pemelihara bumi', 'pemalas', 'perusak', 'penakut', 'Merawat alam adalah perintah Allah.'],
              ['Cara agar tidak mudah tergoda berbuat nakal adalah', 'selalu ingat Allah dan berdoa', 'ikut teman yang nakal', 'melupakan salat', 'berbohong terus', 'Membaca ta’awuz melindungi kita dari godaan setan.'],
              ['Ilmu pengetahuan membuat manusia menjadi', 'mulia dan pintar', 'sombong', 'malas', 'jahat', 'Allah memuliakan orang beriman dan berilmu.'],
              ['Di Sidoarjo, contoh menjaga bumi Allah adalah', 'tidak membuang sampah ke Sungai Porong', 'menebang semua pohon', 'menangkap ikan dengan racun', 'membakar plastik di kelas', 'Sungai yang bersih bermanfaat bagi banyak orang.'],
              ['Kisah Nabi Adam a.s. terdapat di dalam kitab suci', 'Al-Qur’an', 'majalah anak', 'buku dongeng', 'koran harian', 'Al-Qur’an menceritakan kisah nyata para nabi.']
            ]
          },
          {
            subBabNo: 2,
            judul: 'Keteladanan Nabi Adam a.s. (Bertaubat)',
            atp: 'Peserta didik dapat membiasakan sikap mengakui kesalahan, meminta maaf, dan membaca istigfar.',
            imgKey: 'gotong',
            imgCaption: 'Berani meminta maaf dan saling memaafkan saat bermain bersama (Ilustrasi AI).',
            imgPrompt: 'Flat vector kids illustration, two friendly Indonesian kids reconciling with happy smiles in bright yard, pure white background, no text',
            pengertian: 'Taubat adalah menyesali kesalahan, memohon ampun kepada Allah Swt., dan berjanji tidak mengulanginya lagi.',
            contoh: [
              'Nabi Adam a.s. segera mengakui salah dan berdoa memohon ampun kepada Allah.',
              'Membaca "Astaghfirullahal ‘azim" saat berbuat salah.',
              'Berani meminta maaf kepada ibu jika tidak sengaja menjatuhkan gelas.',
              'Tidak menyalahkan teman atas kesalahan kita sendiri.'
            ],
            pemantik: [
              'Apa yang kamu lakukan jika tidak sengaja menabrak teman?',
              'Apakah Allah mau memaafkan orang yang sungguh-sungguh bertaubat?'
            ],
            kosakata: [
              { istilah: 'Taubat', arti: 'Memohon ampun kepada Allah dan tidak mengulangi salah', contohKalimat: 'Nabi Adam a.s. segera bertaubat.' },
              { istilah: 'Istigfar', arti: 'Ucapan memohon ampun (Astaghfirullah)', contohKalimat: 'Bacalah istigfar bila berbuat salah.' },
              { istilah: 'Memaafkan', arti: 'Tidak marah lagi pada orang yang salah', contohKalimat: 'Kita harus mudah memaafkan teman.' }
            ],
            tabel: {
              judul: 'Langkah Saat Kita Berbuat Salah',
              headers: ['Langkah', 'Yang Harus Dilakukan'],
              rows: [
                ['1', 'Sadari dan akui kesalahan dengan jujur'],
                ['2', 'Ucapkan istigfar (Astaghfirullah) kepada Allah'],
                ['3', 'Minta maaf dengan sopan kepada orang yang dirugikan'],
                ['4', 'Berjanji tidak mengulangi kesalahan yang sama']
              ]
            },
            hafalkan: [
              'Taubat artinya memohon ampun kepada Allah atas kesalahan.',
              'Nabi Adam a.s. berani mengakui kesalahan dan bertaubat.',
              'Allah Maha Pengampun, menerima taubat Nabi Adam a.s.',
              'Bacaan istigfar: Astaghfirullahal ‘azim.',
              'Jika salah kepada teman atau orang tua, segera minta maaf.',
              'Kita tidak boleh menyalahkan orang lain atas salah kita.'
            ],
            tahukahKamu: 'Setelah lama terpisah di bumi dan terus berdoa memohon ampun, Nabi Adam a.s. dan Hawa dipertemukan kembali oleh Allah di Padang Arafah.',
            qaPairs: [
              ['Setelah sadar berbuat salah, Nabi Adam a.s. segera', 'bertaubat memohon ampun', 'bersembunyi terus', 'menyombongkan diri', 'marah-marah', 'Nabi Adam a.s. segera menyesal dan memohon ampun kepada Allah.'],
              ['Ucapan memohon ampun kepada Allah disebut', 'istigfar', 'tahmid', 'takbir', 'salam', 'Istigfar berbunyi Astaghfirullahal ‘azim.'],
              ['Bacaan istigfar pendek adalah', 'Astaghfirullah', 'Alhamdulillah', 'Allahu Akbar', 'Bismillah', 'Astaghfirullah artinya aku memohon ampun kepada Allah.'],
              ['Allah menerima taubat Nabi Adam karena Allah Maha', 'Pengampun', 'Pendendam', 'Kasar', 'Lupa', 'Allah selalu mengampuni hamba yang bertaubat sungguh-sungguh.'],
              ['Jika tidak sengaja mematahkan pensil teman, kita harus', 'jujur mengakui dan minta maaf', 'lari keluar kelas', 'menyalahkan orang lain', 'berbohong', 'Berani mengakui salah adalah teladan Nabi Adam a.s.'],
              ['Orang yang bertaubat berjanji untuk', 'tidak mengulangi kesalahan', 'mengulangi besok lagi', 'lebih nakal', 'tetap berbohong', 'Syarat taubat yang benar adalah berusaha memperbaiki diri.'],
              ['Jika teman meminta maaf dengan tulus, sikap kita adalah', 'memaafkannya', 'memarahinya terus', 'tidak mau bicara selamanya', 'membalas memukul', 'Saling memaafkan membuat hati tenang dan damai.'],
              ['Arti "Astaghfirullah" adalah aku mohon ... kepada Allah', 'ampun', 'uang', 'mainan', 'liburan', 'Istigfar memohon ampunan dosa kepada Allah.'],
              ['Nabi Adam a.s. dan Hawa dipertemukan kembali di', 'Padang Arafah', 'Sidoarjo', 'Jakarta', 'Mesir', 'Bukit Jabal Rahmah di Padang Arafah dikenal dalam kisah pertemuan mereka.'],
              ['Beda sikap Nabi Adam dan iblis saat salah: Nabi Adam bertaubat, sedangkan iblis', 'tetap sombong', 'ikut minta maaf', 'menangis menyesal', 'menjadi baik', 'Iblis sombong dan menolak mengakui kesalahannya.'],
              ['Syarat pertama agar hati mau meminta maaf adalah rasa', 'jujur dan rendah hati', 'sombong', 'iri hati', 'malas', 'Orang rendah hati tidak malu mengakui kesalahan.'],
              ['Jika tidak sengaja menumpahkan air minum di rumah, kita ucapkan', 'Maaf Bu, aku bantu mengelap', 'Bukan aku!', 'Kenapa gelasnya di sini?', 'Biarin saja', 'Meminta maaf disertai tanggung jawab sangat terpuji.'],
              ['Doa Nabi Adam memohon ampun diawali dengan kata', 'Rabbana zalamna anfusana', 'Qul huwallahu', 'Inna a’taina', 'Tabbat yada', 'Rabbana zalamna anfusana artinya Ya Tuhan kami, kami telah menzalimi diri sendiri.'],
              ['Menyalahkan adik padahal kita yang salah adalah sikap', 'tidak jujur dan tercela', 'hebat', 'pemberani', 'saleh', 'Anak saleh selalu berani berkata jujur.'],
              ['Berapa kali kita boleh membaca istigfar dalam sehari?', 'sebanyak-banyaknya kapan saja', 'setahun sekali', 'tidak perlu', 'satu kali seumur hidup', 'Nabi Muhammad saw. pun rutin beristigfar setiap hari.'],
              ['Hati orang yang sudah dimaafkan akan terasa', 'lega dan tenang', 'gelisah terus', 'semakin marah', 'sakit perut', 'Minta maaf menghapus rasa bersalah.'],
              ['Jika lupa mengerjakan salat Asar lalu baru ingat, kita', 'segera salat dan beristigfar', 'membiarkannya', 'menertawakannya', 'tidak salat lagi', 'Segera kerjakan dan mohon ampun atas kelalaian.'],
              ['Anak yang berani mengakui kesalahan disebut anak yang', 'kesatria dan jujur', 'penakut', 'lemah', 'nakal', 'Mengakui salah butuh keberanian dan kejujuran.'],
              ['Saat bertengkar kecil dengan teman di kelas 1, sebaiknya', 'segera berdamai dan bersalaman', 'terus bermusuhan', 'saling mengejek', 'mengajak teman lain memusuhi', 'Berdamai membuat kelas kembali ceria.'],
              ['Pelajaran terbesar dari kisah Nabi Adam a.s. adalah', 'jauhi sombong dan segera bertaubat', 'boleh melanggar aturan', 'tidak usah belajar', 'takut mengakui salah', 'Menjauhi sifat sombong dan segera bertaubat adalah akhlak mulia.']
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'pancasila',
    nama: 'Pendidikan Pancasila',
    namaPendek: 'Pancasila',
    ikon: 'shield',
    warna: '#b91c1c',
    warnaTeks: '#ffffff',
    opsional: false,
    bukuAcuan: 'Pendidikan Pancasila untuk SD/MI Kelas I (Edisi Revisi)',
    tahunBuku: 2023,
    penerbit: 'Pusat Perbukuan, Kemendikbudristek (SIBI)',
    penulis: 'Canny Ilmiati, Etika Indah Febriani, & Elisa Seftriyana',
    urlBuku: 'https://buku.kemdikbud.go.id',
    deskripsi: 'Bab 3 Aku Mengenal Indonesia (Bendera Merah Putih, Indonesia Raya, Garuda Pancasila) dan Bab 4 Aku dan Lingkunganku (rumah, sekolah, gotong royong di Sidoarjo–Porong).',
    bab: [
      {
        babNo: 3,
        judul: 'Aku Mengenal Indonesia',
        ikon: 'flag',
        halamanBuku: 'Bab 3 (SIBI Edisi Revisi 2023)',
        cp: 'Elemen Pancasila & NKRI: Mengenal bendera negara Sang Merah Putih, lagu kebangsaan Indonesia Raya, serta lambang negara Garuda Pancasila dan simbol sila-silanya.',
        verifikasi: true,
        subBab: [
          {
            subBabNo: 1,
            judul: 'Bendera Merah Putih dan Indonesia Raya',
            atp: 'Peserta didik dapat mengenal arti warna bendera Merah Putih, sikap hormat saat upacara, serta pencipta dan sikap saat menyanyikan lagu Indonesia Raya.',
            imgKey: 'bendera',
            imgCaption: 'Siswa kelas 1 berdiri tegak memberi hormat kepada Bendera Merah Putih saat upacara (Ilustrasi AI).',
            imgPrompt: 'Flat vector kids illustration, Indonesian elementary 1st grade students saluting Indonesian red-white flag neatly in courtyard, white background, no text',
            pengertian: 'Bendera negara Indonesia adalah Sang Merah Putih. Merah artinya berani dan putih artinya suci. Lagu kebangsaan Indonesia adalah Indonesia Raya ciptaan Wage Rudolf Supratman.',
            contoh: [
              'Bendera Merah Putih dikibarkan saat upacara hari Senin di sekolah.',
              'Bagian atas bendera berwarna merah, bagian bawah berwarna putih.',
              'Ibu Fatmawati menjahit Bendera Pusaka Sang Saka Merah Putih pertama kali.',
              'Saat lagu Indonesia Raya berkumandang, kita berdiri tegak dan khidmat.'
            ],
            pemantik: [
              'Warna apa saja yang ada pada bendera negara Indonesia?',
              'Bagaimana sikapmu saat mengikuti upacara bendera hari Senin di sekolah?'
            ],
            kosakata: [
              { istilah: 'Sang Merah Putih', arti: 'Nama resmi bendera negara Indonesia', contohKalimat: 'Sang Merah Putih berkibar gagah di halaman sekolah.' },
              { istilah: 'Lagu kebangsaan', arti: 'Lagu resmi yang menjadi identitas suatu negara', contohKalimat: 'Lagu kebangsaan kita adalah Indonesia Raya.' },
              { istilah: 'Khidmat', arti: 'Sikap tenang, tertib, dan penuh hormat', contohKalimat: 'Siswa menyanyikan Indonesia Raya dengan khidmat.' }
            ],
            tabel: {
              judul: 'Identitas Nasional: Bendera & Lagu Kebangsaan',
              headers: ['Identitas Negara', 'Keterangan Pokok'],
              rows: [
                ['Bendera Negara', 'Sang Merah Putih (merah di atas = berani, putih di bawah = suci)'],
                ['Penjahit Bendera Pusaka', 'Ibu Fatmawati'],
                ['Lagu Kebangsaan', 'Indonesia Raya'],
                ['Pencipta Lagu', 'Wage Rudolf (W.R.) Supratman'],
                ['Sikap Saat Upacara', 'Berdiri tegak sempurna, topi rapi, tidak mengobrol']
              ]
            },
            hafalkan: [
              'Bendera negara Indonesia adalah Sang Merah Putih.',
              'Merah berarti berani; putih berarti suci.',
              'Posisi warna bendera Indonesia: merah di atas, putih di bawah.',
              'Penjahit Bendera Pusaka Merah Putih adalah Ibu Fatmawati.',
              'Lagu kebangsaan Indonesia adalah Indonesia Raya ciptaan W.R. Supratman.',
              'Saat bendera dinaikkan dan lagu Indonesia Raya dinyanyikan, sikap kita berdiri tegak penuh hormat.'
            ],
            tahukahKamu: 'Bendera Merah Putih pertama kali dikibarkan saat Proklamasi Kemerdekaan Indonesia pada tanggal 17 Agustus 1945!',
            qaPairs: [
              ['Nama bendera negara Indonesia adalah', 'Sang Merah Putih', 'Sang Hijau Kuning', 'Sang Biru Putih', 'Sang Merah Biru', 'Bendera negara kita bernama Sang Merah Putih.'],
              ['Warna merah pada bendera Indonesia berada di bagian', 'atas', 'bawah', 'kiri saja', 'tengah saja', 'Merah di bagian atas, sedangkan putih di bagian bawah.'],
              ['Arti warna MERAH pada bendera Indonesia adalah', 'berani', 'suci', 'sedih', 'takut', 'Merah melambangkan keberanian membela kebenaran.'],
              ['Arti warna PUTIH pada bendera Indonesia adalah', 'suci', 'berani', 'marah', 'malas', 'Putih melambangkan kesucian hati dan niat yang bersih.'],
              ['Lagu kebangsaan negara Indonesia berjudul', 'Indonesia Raya', 'Garuda Pancasila', 'Padhang Bulan', 'Hari Merdeka', 'Indonesia Raya adalah lagu kebangsaan resmi NKRI.'],
              ['Pencipta lagu kebangsaan Indonesia Raya adalah', 'W.R. Supratman', 'Ibu Sud', 'Pak Kasur', 'C. Simanjuntak', 'Wage Rudolf Supratman menciptakan lagu Indonesia Raya.'],
              ['Ibu yang menjahit Bendera Pusaka Merah Putih adalah', 'Ibu Fatmawati', 'Ibu Kartini', 'Ibu Dewi Sartika', 'Cut Nyak Dien', 'Ibu Fatmawati menjahit Bendera Pusaka menjelang proklamasi.'],
              ['Upacara bendera di SD biasanya dilaksanakan pada hari', 'Senin pagi', 'Minggu malam', 'Sabtu sore', 'setiap jam makan', 'Upacara bendera rutin digelar tiap Senin pagi untuk melatih disiplin.'],
              ['Saat Bendera Merah Putih dikibarkan, tangan kanan diangkat memberi', 'hormat dengan rapi', 'lambai-lambai santai', 'tepuk tangan keras', 'disimpan di saku', 'Memberi hormat menunjukkan rasa cinta tanah air.'],
              ['Saat lagu Indonesia Raya dinyanyikan, sikap badan yang benar adalah', 'berdiri tegak dan khidmat', 'duduk bersila santai', 'mengobrol dengan teman', 'berlari di lapangan', 'Berdiri tegak dan bernyanyi semangat menghormati lagu kebangsaan.'],
              ['Jika melihat bendera Merah Putih jatuh ke tanah, sikap kita', 'segera mengambil dan merapikannya', 'menginjaknya', 'membiarkannya kotor', 'menendangnya', 'Bendera negara wajib kita jaga kehormatannya.'],
              ['Hari Kemerdekaan Republik Indonesia diperingati setiap tanggal', '17 Agustus', '21 April', '2 Mei', '10 November', 'Indonesia merdeka pada 17 Agustus 1945.'],
              ['Saat upacara hari Senin, petugas pengibar bendera berjumlah biasanya', '3 anak', '10 anak', '1 anak duduk', 'semua guru', 'Regu pengibar bendera biasanya terdiri atas 3 siswa.'],
              ['Contoh sikap cinta tanah air anak kelas 1 di sekolah adalah', 'mengikuti upacara dengan tertib', 'ramai saat pengibaran bendera', 'mencoret tembok kelas', 'datang terlambat', 'Tertib saat upacara wujud cinta tanah air.'],
              ['Warna putih pada bendera Indonesia berada di bagian', 'bawah', 'atas', 'kanan saja', 'pojok', 'Susunan warna bendera kita: merah di atas, putih di bawah.'],
              ['Lirik pembuka lagu Indonesia Raya berbunyi: "Indonesia tanah airku, tanah tumpah ..."', 'darahku', 'airku', 'bungaku', 'rumputku', 'Indonesia tanah airku, tanah tumpah darahku.'],
              ['Tempat menyimpan bendera sekolah setelah upacara selesai harus', 'dilipat rapi di ruang sekolah', 'dilempar ke halaman', 'dijadikan lap meja', 'dibiarkan kehujanan malam hari', 'Bendera sekolah diturunkan sore hari dan dilipat rapi.'],
              ['Bahasa persatuan bangsa Indonesia yang digunakan di lagu Indonesia Raya adalah Bahasa', 'Indonesia', 'Jawa Kuno', 'Inggris', 'Belanda', 'Lagu Indonesia Raya berbahasa Indonesia.'],
              ['Jika ada teman bercanda saat lagu Indonesia Raya berkumandang, kita', 'mengingatkan dengan isyarat tenang', 'ikut tertawa keras', 'berteriak memarahinya', 'mendorongnya jatuh', 'Menegur pelan tanpa membuat kegaduhan saat upacara.'],
              ['Mengenal bendera dan lagu kebangsaan menumbuhkan rasa', 'bangga dan cinta Indonesia', 'takut sekolah', 'malas belajar', 'sombong', 'Kita bangga menjadi anak Indonesia.']
            ]
          },
          {
            subBabNo: 2,
            judul: 'Lambang Negara Garuda Pancasila & Sila-Sila',
            atp: 'Peserta didik dapat mengenal lambang negara Garuda Pancasila, 5 simbol pada perisai, dan bunyi sila 1 sampai 5 Pancasila.',
            imgKey: 'bendera',
            imgCaption: 'Cinta Indonesia dimulai dari mengenal Sang Merah Putih dan Pancasila (Ilustrasi AI).',
            imgPrompt: 'Flat vector kids illustration, Indonesian students smiling respectfully beside red-white flag at school, clean white background, no text',
            pengertian: 'Dasar negara Indonesia adalah Pancasila (lima sila). Lambang negara Indonesia adalah Burung Garuda Pancasila yang di dadanya terdapat perisai berisi 5 simbol sila Pancasila.',
            contoh: [
              'Sila 1 (Bintang Emas): Ketuhanan Yang Maha Esa → rajin berdoa dan salat.',
              'Sila 2 (Rantai Emas): Kemanusiaan yang adil dan beradab → menolong teman jatuh.',
              'Sila 3 (Pohon Beringin): Persatuan Indonesia → hidup rukun dan cinta produk Indonesia.',
              'Sila 4 (Kepala Banteng): Kerakyatan... → bermusyawarah memilih ketua kelas.',
              'Sila 5 (Padi dan Kapas): Keadilan sosial... → berbagi adil dan hemat.'
            ],
            pemantik: [
              'Ada berapa sila di dalam Pancasila?',
              'Simbol apa yang terdapat pada dada Burung Garuda untuk sila ke-1 dan ke-5?'
            ],
            kosakata: [
              { istilah: 'Pancasila', arti: 'Lima dasar negara Indonesia (panca = lima, sila = dasar)', contohKalimat: 'Kita mengamalkan nilai-nilai Pancasila setiap hari.' },
              { istilah: 'Garuda Pancasila', arti: 'Lambang negara Republik Indonesia', contohKalimat: 'Burung Garuda mencengkeram pita Bhinneka Tunggal Ika.' },
              { istilah: 'Bhinneka Tunggal Ika', arti: 'Berbeda-beda tetapi tetap satu jua', contohKalimat: 'Semboyan Indonesia tertulis di pita putih kaki Garuda.' }
            ],
            tabel: {
              judul: 'Lima Sila Pancasila dan Simbolnya',
              headers: ['Sila', 'Simbol di Perisai', 'Bunyi Singkat & Contoh Sikap Kelas 1'],
              rows: [
                ['Sila 1', 'Bintang Emas', 'Ketuhanan Yang Maha Esa (berdoa, beribadah, hormati agama lain)'],
                ['Sila 2', 'Rantai Emas', 'Kemanusiaan yang adil dan beradab (sopan, menolong teman)'],
                ['Sila 3', 'Pohon Beringin', 'Persatuan Indonesia (rukun, gotong royong, cinta tanah air)'],
                ['Sila 4', 'Kepala Banteng', 'Kerakyatan... (musyawarah, berdiskusi, menghargai pendapat)'],
                ['Sila 5', 'Padi dan Kapas', 'Keadilan sosial... (bersikap adil, tidak boros, rajin menabung)']
              ]
            },
            hafalkan: [
              'Dasar negara Indonesia adalah Pancasila. Lambang negara: Garuda Pancasila.',
              'Semboyan negara di kaki Garuda: Bhinneka Tunggal Ika (berbeda-beda tetap satu).',
              'Sila 1 = Bintang Emas (Ketuhanan Yang Maha Esa).',
              'Sila 2 = Rantai Emas (Kemanusiaan yang adil dan beradab).',
              'Sila 3 = Pohon Beringin (Persatuan Indonesia).',
              'Sila 4 = Kepala Banteng (Musyawarah). Sila 5 = Padi dan Kapas (Keadilan Sosial).'
            ],
            tahukahKamu: 'Jumlah bulu Garuda Pancasila melambangkan tanggal kemerdekaan Indonesia: 17 helai di sayap, 8 helai di ekor, 19 di pangkal ekor, dan 45 di leher!',
            qaPairs: [
              ['Lambang negara Republik Indonesia adalah', 'Garuda Pancasila', 'Harimau Sumatra', 'Elang Jawa', 'Rajawali', 'Garuda Pancasila adalah lambang resmi negara Indonesia.'],
              ['Dasar negara Indonesia adalah', 'Pancasila', 'Undang-Undang saja', 'Piagam sekolah', 'Bhinneka', 'Pancasila artinya lima dasar.'],
              ['Jumlah sila dalam Pancasila ada', '5', '3', '4', '6', 'Panca berarti lima, jadi ada 5 sila.'],
              ['Simbol sila PERTAMA Pancasila adalah', 'bintang emas', 'rantai emas', 'pohon beringin', 'padi dan kapas', 'Bintang melambangkan Ketuhanan Yang Maha Esa.'],
              ['Simbol sila KEDUA Pancasila adalah', 'rantai emas', 'bintang', 'kepala banteng', 'pohon beringin', 'Rantai melambangkan kemanusiaan yang saling terikat erat.'],
              ['Simbol sila KETIGA Pancasila adalah', 'pohon beringin', 'kepala banteng', 'padi dan kapas', 'bintang', 'Pohon beringin rindang tempat berteduh melambangkan persatuan.'],
              ['Simbol sila KEEMPAT Pancasila adalah', 'kepala banteng', 'pohon beringin', 'rantai', 'padi dan kapas', 'Banteng suka berkumpul melambangkan musyawarah mufakat.'],
              ['Simbol sila KELIMA Pancasila adalah', 'padi dan kapas', 'bintang emas', 'kepala banteng', 'rantai emas', 'Padi (pangan) dan kapas (sandang) lambang kemakmuran dan keadilan.'],
              ['Bunyi sila ke-1 Pancasila adalah', 'Ketuhanan Yang Maha Esa', 'Persatuan Indonesia', 'Kemanusiaan yang adil', 'Keadilan sosial', 'Sila pertama berbunyi Ketuhanan Yang Maha Esa.'],
              ['Bunyi sila ke-3 Pancasila adalah', 'Persatuan Indonesia', 'Ketuhanan Yang Maha Esa', 'Keadilan sosial', 'Kerakyatan', 'Sila ketiga berbunyi Persatuan Indonesia.'],
              ['Semboyan yang dicengkeram Burung Garuda pada pita putih adalah', 'Bhinneka Tunggal Ika', 'Tut Wuri Handayani', 'Merdeka atau Mati', 'Bersih Pangkal Sehat', 'Semboyan kita adalah Bhinneka Tunggal Ika.'],
              ['Arti semboyan Bhinneka Tunggal Ika adalah', 'berbeda-beda tetapi tetap satu jua', 'sama semua tanpa beda', 'terpisah-pisah', 'menang sendiri', 'Keberagaman suku dan agama tetap bersatu dalam NKRI.'],
              ['Berdoa sebelum belajar dan beribadah sesuai agama mengamalkan sila ke-', '1', '2', '4', '5', 'Beriman dan berdoa sesuai sila ke-1 (Bintang).'],
              ['Menolong teman yang jatuh dari sepeda di halaman sekolah sesuai sila ke-', '2', '1', '4', '3', 'Menolong sesama adalah sikap kemanusiaan (sila ke-2).'],
              ['Memilih ketua kelas 1 dengan berdiskusi bersama (musyawarah) sesuai sila ke-', '4', '1', '3', '5', 'Musyawarah mufakat adalah ciri utama sila ke-4 (Kepala Banteng).'],
              ['Bersikap adil saat membagi kue kepada adik dan kakak sesuai sila ke-', '5', '1', '3', '4', 'Berlaku adil dan hemat mencerminkan sila ke-5 (Padi dan Kapas).'],
              ['Berapa jumlah helai bulu pada masing-masing sayap Garuda Pancasila?', '17 helai', '8 helai', '19 helai', '45 helai', '17 helai sayap melambangkan tanggal 17 Agustus.'],
              ['Jumlah helai bulu pada ekor Garuda Pancasila adalah', '8 helai', '17 helai', '45 helai', '10 helai', '8 helai ekor melambangkan bulan ke-8 (Agustus).'],
              ['Kepala Burung Garuda Pancasila menoleh ke arah', 'kanan (dari sudut Garuda)', 'kiri', 'bawah tanah', 'belakang', 'Menoleh ke kanan melambangkan kebaikan dan kebenaran.'],
              ['Foto Presiden, Wakil Presiden, dan lambang Garuda Pancasila dipasang rapi di', 'dinding depan ruang kelas', 'bawah meja', 'lantai teras', 'gudang belakang', 'Lambang negara dipasang terhormat di kelas.']
            ]
          }
        ]
      },
      {
        babNo: 4,
        judul: 'Aku dan Lingkunganku',
        ikon: 'home',
        halamanBuku: 'Bab 4 (SIBI Edisi Revisi 2023)',
        cp: 'Elemen NKRI & Bhinneka Tunggal Ika: Mengenal lingkungan tempat tinggal dan sekolah serta membiasakan sikap peduli lingkungan dan kerja sama (gotong royong).',
        verifikasi: true,
        subBab: [
          {
            subBabNo: 1,
            judul: 'Lingkungan Tempat Tinggalku & Gotong Royong',
            atp: 'Peserta didik dapat mengenal bagian rumah, batas tetangga, lingkungan Sidoarjo–Porong, serta bentuk kerja sama di rumah dan kampung.',
            imgKey: 'sidoarjo',
            imgCaption: 'Lingkungan tempat tinggal di Sidoarjo–Porong dengan rumah rapi, Candi Pari, sungai, dan tambak (Ilustrasi AI).',
            imgPrompt: 'Flat vector kids illustration, neat Indonesian East Java neighborhood with tidy tiled-roof house, red brick temple, calm river and pond, white background, no text',
            pengertian: 'Lingkungan tempat tinggal adalah rumah kita beserta tetangga dan alam di sekitarnya. Kita harus mengenal alamat rumah, rukun bertetangga, dan bergotong royong merawat lingkungan.',
            contoh: [
              'Bagian rumah: atap, dinding, pintu, jendela (udara/cahaya), kamar tidur, dapur, ruang tamu.',
              'Tetangga adalah orang yang tinggal di sebelah kanan, kiri, depan, dan belakang rumah.',
              'Di Porong, Sidoarjo terdapat Candi Pari dari bata merah, Sungai Porong, sawah, dan tambak bandeng.',
              'Gotong royong di rumah: ayah, ibu, dan anak bekerja sama membersihkan halaman agar cepat selesai.'
            ],
            pemantik: [
              'Apa gunanya jendela dan ventilasi udara di rumahmu?',
              'Bagaimana cara kamu membantu orang tua dan tetangga di sekitar rumah?'
            ],
            kosakata: [
              { istilah: 'Tetangga', arti: 'Orang yang tinggal di dekat rumah kita', contohKalimat: 'Kita harus menyapa tetangga dengan ramah.' },
              { istilah: 'Gotong royong', arti: 'Bekerja bersama-sama secara sukarela', contohKalimat: 'Gotong royong membuat pekerjaan berat jadi ringan.' },
              { istilah: 'Kota Delta', arti: 'Julukan Kabupaten Sidoarjo karena diapit dua sungai', contohKalimat: 'Sidoarjo dijuluki Kota Delta.' }
            ],
            tabel: {
              judul: 'Mengenal Rumah, Tetangga, & Sidoarjo–Porong',
              headers: ['Bagian / Tempat', 'Kegunaan / Keterangan'],
              rows: [
                ['Ruang tamu & Kamar tidur', 'Menerima tamu & tempat istirahat nyaman'],
                ['Jendela & Ventilasi', 'Jalan masuk sinar matahari pagi & udara segar'],
                ['Tetangga & Kampung', 'Saling menyapa, kerja bakti membersihkan selokan'],
                ['Candi Pari & Sungai Porong', 'Cagar budaya bata merah & sungai besar di selatan Sidoarjo'],
                ['Tambak Bandeng & Tanggulangin', 'Budidaya ikan bandeng/udang & sentra kerajinan kulit Sidoarjo']
              ]
            },
            hafalkan: [
              'Rumah melindungi kita dari panas matahari, hujan, dan angin.',
              'Jendela dibuka pagi hari agar udara segar dan sinar matahari masuk.',
              'Tetangga adalah orang terdekat di sekitar rumah; kita harus hidup rukun.',
              'Gotong royong membuat pekerjaan berat menjadi ringan dan cepat selesai.',
              'Kabupaten Sidoarjo dijuluki Kota Delta; di Porong terdapat Candi Pari.',
              'Menjaga lingkungan sekitar dengan tidak membuang sampah ke selokan atau sungai.'
            ],
            tahukahKamu: 'Sidoarjo dijuluki Kota Delta karena diapit dua aliran sungai besar: Kali Surabaya di utara dan Kali Porong di selatan!',
            qaPairs: [
              ['Tempat tinggal keluarga yang melindungi dari panas dan hujan adalah', 'rumah', 'pasar', 'stasiun', 'jalan raya', 'Rumah adalah tempat tinggal dan berlindung keluarga.'],
              ['Ruangan di rumah untuk menerima tamu yang berkunjung adalah', 'ruang tamu', 'kamar mandi', 'dapur', 'gudang', 'Tamu disambut dengan sopan di ruang tamu.'],
              ['Bagian rumah yang berguna sebagai jalan keluar masuk udara dan cahaya adalah', 'jendela', 'atap genteng', 'lantai keramik', 'pagar besi', 'Membuka jendela pagi membuat rumah sehat dan tidak pengap.'],
              ['Ruangan tempat ibu menyiapkan dan memasak makanan adalah', 'dapur', 'ruang tamu', 'kamar tidur', 'teras', 'Dapur adalah tempat memasak keluarga.'],
              ['Orang yang tinggal di sebelah kanan, kiri, depan, dan belakang rumah disebut', 'tetangga', 'turis asing', 'penumpang bus', 'tamu jauh', 'Tetangga adalah kerabat terdekat di lingkungan rumah.'],
              ['Bekerja bersama-sama secara sukarela untuk kepentingan bersama disebut', 'gotong royong', 'bermain sendiri', 'bertengkar', 'tidur siang', 'Gotong royong membuat pekerjaan cepat selesai dan mempererat persatuan.'],
              ['Pekerjaan berat jika dikerjakan bergotong royong akan terasa', 'ringan dan cepat selesai', 'makin berat', 'sangat lama', 'rusak semua', 'Banyak tangan bekerja bersama meringankan beban.'],
              ['Contoh tugas ringan anak kelas 1 saat bekerja sama di rumah adalah', 'merapikan mainan dan menyapu teras', 'memperbaiki genteng tinggi', 'mengangkat lemari besar', 'menyetir mobil', 'Anak kelas 1 membantu pekerjaan yang aman sesuai usia.'],
              ['Saat bertamu ke rumah tetangga, sebelum masuk kita harus', 'mengetuk pintu dan mengucap salam', 'langsung membuka pintu', 'berteriak keras', 'mengintip jendela', 'Mengetuk pintu dan mengucap salam adalah adab bertamu.'],
              ['Bangunan candi bata merah bersejarah di Kecamatan Porong adalah', 'Candi Pari', 'Candi Borobudur', 'Candi Prambanan', 'Candi Mendut', 'Candi Pari adalah peninggalan sejarah di Porong, Sidoarjo.'],
              ['Kabupaten Sidoarjo dikenal dengan julukan Kota', 'Delta', 'Hujan', 'Bunga', 'Gunung', 'Sidoarjo diapit aliran Kali Surabaya dan Kali Porong.'],
              ['Ikan khas hasil tambak dari Sidoarjo adalah', 'bandeng dan udang', 'paus biru', 'hiu', 'salmon', 'Bandeng asap dan kerupuk udang khas dari Sidoarjo.'],
              ['Daerah dekat Porong yang terkenal sebagai sentra kerajinan tas dan sepatu adalah', 'Tanggulangin', 'Batu', 'Malang', 'Jogja', 'Sentra kerajinan kulit Tanggulangin berada di Sidoarjo.'],
              ['Agar Sungai Porong tetap bersih dan tidak banjir, warga tidak boleh', 'membuang sampah ke sungai dan selokan', 'menanam pohon', 'membersihkan parit', 'memakai tempat sampah', 'Sampah di sungai menyumbat air dan mencemari lingkungan.'],
              ['Keset di depan pintu rumah berguna untuk', 'membersihkan debu dan air di telapak kaki', 'alas makan', 'bantal tidur', 'menutup jendela', 'Mengelap kaki di keset menjaga lantai rumah tetap bersih.'],
              ['Lawan dari arah depan rumah adalah arah', 'belakang', 'kanan', 'kiri', 'samping', 'Arah depan berlawanan dengan belakang.'],
              ['Gambar sederhana yang menunjukkan letak rumah dan jalan sekitar disebut', 'denah', 'poster', 'jadwal', 'kalender', 'Denah membantu mencari alamat rumah atau sekolah.'],
              ['Jika melihat tetangga kesulitan membawa barang belanjaan yang jatuh, kita', 'segera membantu memungutnya', 'menertawakannya', 'lari meninggalkannya', 'diam saja', 'Tolong-menolong membuat kampung rukun dan damai.'],
              ['Kita wajib menghafal alamat lengkap rumah dan nama orang tua untuk', 'keamanan diri jika tersesat', 'lomba mewarnai', 'bermain game', 'menjahit baju', 'Pengetahuan alamat membantu jika anak terpisah dari keluarga.'],
              ['Rumah dan halaman yang bersih dirawat bersama akan membuat keluarga', 'sehat dan nyaman', 'mudah sakit', 'banyak nyamuk', 'bau tidak sedap', 'Lingkungan bersih pangkal kesehatan.']
            ]
          },
          {
            subBabNo: 2,
            judul: 'Lingkungan Sekolahku & Peduli Lingkungan Sekolah',
            atp: 'Peserta didik dapat mengenal bagian dan warga sekolah, melaksanakan piket kelas, serta bekerja sama peduli lingkungan sekolah.',
            imgKey: 'gotong',
            imgCaption: 'Siswa kelas 1 peduli lingkungan sekolah: menyapu, memilah sampah, dan menyiram tanaman bersama (Ilustrasi AI).',
            imgPrompt: 'Flat vector kids illustration, Indonesian 1st grade students sweeping and watering potted plants cheerfully at school, pure white background, no text',
            pengertian: 'Lingkungan sekolah adalah tempat kita belajar bersama guru dan teman. Sekolah memiliki ruang kelas, perpustakaan, UKS, kantin, lapangan, dan taman yang wajib kita jaga kebersihannya bersama.',
            contoh: [
              'Warga sekolah: kepala sekolah, guru, siswa, pustakawan, petugas kebersihan, dan penjaga sekolah.',
              'UKS (Usaha Kesehatan Sekolah) adalah tempat mengobati siswa yang sakit ringan.',
              'Melaksanakan piket kelas secara bergilir dengan semua teman tanpa membeda-bedakan.',
              'Peduli lingkungan sekolah: membuang sampah sesuai jenisnya dan menyiram pot bunga.'
            ],
            pemantik: [
              'Ruangan apa saja yang ada di sekolahmu selain ruang kelas?',
              'Apa tugasmu saat mendapat giliran piket kelas bersama teman?'
            ],
            kosakata: [
              { istilah: 'Piket kelas', arti: 'Tugas bergilir membersihkan ruang kelas', contohKalimat: 'Regu piket datang lebih pagi untuk menyapu kelas.' },
              { istilah: 'UKS', arti: 'Usaha Kesehatan Sekolah (ruang kesehatan di sekolah)', contohKalimat: 'Siswa yang pusing beristirahat di ruang UKS.' },
              { istilah: 'Peduli lingkungan', arti: 'Sikap menjaga kebersihan dan merawat tanaman sekitar', contohKalimat: 'Menyiram bunga sekolah bukti peduli lingkungan.' }
            ],
            tabel: {
              judul: 'Ruang Sekolah & Tugas Peduli Lingkungan',
              headers: ['Ruang / Kegiatan', 'Kegunaan & Sikap Kita'],
              rows: [
                ['Ruang Kelas', 'Tempat belajar; disapu, dilap, papan tulis dihapus regu piket'],
                ['Perpustakaan', 'Membaca & meminjam buku; berbicara tenang dan rapikan buku'],
                ['UKS & Toilet Sekolah', 'Istirahat saat sakit / buang air; jaga tetap bersih & siram setelah pakai'],
                ['Taman & Halaman Sekolah', 'Upacara, olahraga, & menanam bunga; dilarang memetik bunga sembarangan']
              ]
            },
            hafalkan: [
              'Warga sekolah: kepala sekolah, guru, siswa, petugas perpustakaan, penjaga sekolah.',
              'Piket kelas adalah wujud gotong royong menjaga kebersihan ruang kelas.',
              'Kita bekerja sama dan berteman dengan semua teman tanpa membeda-bedakan.',
              'Kerja sama tidak boleh dilakukan saat mengerjakan soal ulangan atau ujian.',
              'Ruang UKS untuk merawat siswa sakit; perpustakaan untuk membaca buku dengan tenang.',
              'Peduli lingkungan sekolah: buang sampah di tempatnya, hemat air, dan rawat tanaman.'
            ],
            tahukahKamu: 'Banyak SD di Kabupaten Sidoarjo ikut program Sekolah Adiwiyata yang mengajari anak cinta lingkungan, memilah sampah, dan menanam pohon!',
            qaPairs: [
              ['Tugas bergilir siswa membersihkan ruang kelas disebut', 'piket kelas', 'upacara bendera', 'ulangan harian', 'istirahat siang', 'Piket kelas melatih tanggung jawab dan kerja sama siswa.'],
              ['Ruangan di sekolah untuk membaca dan meminjam buku cerita adalah', 'perpustakaan', 'kantin', 'tempat parkir', 'gudang', 'Di perpustakaan kita harus tenang agar teman tidak terganggu.'],
              ['Ruangan di sekolah tempat beristirahat dan diobati jika sakit ringan adalah', 'UKS', 'lapangan bola', 'kantin', 'pos satpam', 'UKS singkatan dari Usaha Kesehatan Sekolah.'],
              ['Pemimpin tertinggi di lingkungan sekolah adalah', 'kepala sekolah', 'ketua kelas', 'penjaga kantin', 'siswa baru', 'Kepala sekolah memimpin dan membina seluruh warga sekolah.'],
              ['Orang yang bertugas menjaga keamanan gerbang sekolah adalah', 'penjaga sekolah / satpam', 'dokter', 'pilot', 'masinis', 'Penjaga sekolah membantu keamanan dan penyeberangan siswa.'],
              ['Alat yang dipakai regu piket untuk menyapu lantai kelas adalah', 'sapu ijuk dan pengki', 'cangkul sawah', 'gergaji kayu', 'palu besi', 'Sapu ijuk dan pengki membersihkan debu lantai kelas.'],
              ['Alat untuk membersihkan debu pada meja dan kaca jendela adalah', 'kemoceng atau kain lap', 'sapu lidi', 'gunting kertas', 'penghapus karet', 'Kemoceng/kain lap membuat meja belajar bebas debu.'],
              ['Saat kegiatan kerja bakti Jumat Bersih di sekolah, kita bekerja sama dengan', 'semua teman tanpa membeda-bedakan', 'teman sebangku saja', 'anak yang sama hobinya saja', 'guru saja', 'Semua teman setara dan kompak bergotong royong.'],
              ['Kegiatan yang TIDAK BOLEH dilakukan dengan bekerja sama di sekolah adalah', 'mengerjakan soal ulangan/ujian', 'membersihkan taman sekolah', 'menyusun kursi kelas', 'menyiram tanaman', 'Ulangan harus dikerjakan sendiri dengan jujur.'],
              ['Jika melihat tanaman bunga di depan kelas tampak layu, tindakan peduli kita adalah', 'menyiramnya dengan air secukupnya', 'mencabut daunnya', 'menginjak potnya', 'membiarkannya mati', 'Menyiram tanaman menjaga taman sekolah tetap hijau dan asri.'],
              ['Setelah selesai memakai toilet sekolah, kewajiban kita adalah', 'menyiram bersih dan mematikan keran air', 'membiarkan keran menyala terus', 'mencoret dinding', 'lari keluar saja', 'Menjaga kebersihan toilet dan hemat air membuat sekolah nyaman.'],
              ['Tempat membuang sampah bungkus makanan jajan di sekolah adalah', 'tempat sampah', 'laci meja kelas', 'bawah pot bunga', 'lantai koridor', 'Jangan menaruh sampah di laci meja karena mengundang semut dan kecoa.'],
              ['Regu piket kelas sebaiknya datang ke sekolah', 'lebih pagi sebelum bel masuk', 'sesudah bel pulang', 'siang hari', 'terlambat', 'Kelas sudah bersih dan rapi sebelum pelajaran dimulai.'],
              ['Setelah selesai melaksanakan piket menyapu kelas, siswa harus', 'mencuci tangan memakai sabun', 'langsung makan roti', 'mengelap tangan ke baju teman', 'tidur di karpet', 'Cuci tangan membersihkan debu dan kuman di tangan.'],
              ['Jika ada teman terjatuh di halaman sekolah saat bermain, sikap kita adalah', 'membantu menolong dan melapor guru/UKS', 'menertawakannya keras-keras', 'meninggalkannya', 'merekam saja', 'Peduli sesama di sekolah menciptakan rasa aman.'],
              ['Di kantin sekolah saat jam istirahat, siswa membeli jajan dengan cara', 'mengantre dengan tertib', 'saling menyerobot', 'berteriak paling depan', 'mendorong teman', 'Antre tertib menjaga keamanan dan kerukunan di kantin.'],
              ['Menjaga kebersihan sekolah adalah tanggung jawab', 'seluruh warga sekolah', 'penjaga sekolah saja', 'kepala sekolah saja', 'orang tua saja', 'Semua siswa, guru, dan petugas bekerja sama merawat sekolah.'],
              ['Siti dan Lani berbeda agama. Saat tugas piket kelas bersama, mereka harus', 'tetap rukun dan kompak bekerja sama', 'saling menjauh', 'bertengkar', 'memilih kelompok berbeda', 'Perbedaan agama tidak menghalangi kerja sama yang baik.'],
              ['Agar tidak merusak fasilitas sekolah, bangku dan meja kelas tidak boleh', 'dicoret-coret atau dinaiki', 'dilap bersih', 'ditata rapi', 'dipakai belajar', 'Meja dan kursi kelas harus dirawat untuk dipakai bersama.'],
              ['Manfaat lingkungan sekolah yang bersih, hijau, dan rapi adalah', 'belajar menjadi nyaman, sehat, dan semangat', 'sering mengantuk', 'banyak lalat dan nyamuk', 'sulit berkonsentrasi', 'Sekolah yang bersih dan asri mendukung prestasi belajar siswa.']
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'bindo',
    nama: 'Bahasa Indonesia',
    namaPendek: 'B. Indonesia',
    ikon: 'bookOpen',
    warna: '#0284c7',
    warnaTeks: '#ffffff',
    opsional: false,
    bukuAcuan: 'Bahasa Indonesia: Aku Bisa! untuk SD Kelas I',
    tahunBuku: 2021,
    penerbit: 'Pusat Kurikulum dan Perbukuan, Kemendikbudristek',
    penulis: 'Sofie Dewayani',
    urlBuku: 'https://buku.kemdikbud.go.id',
    deskripsi: 'Belajar suku kata, tanda baca titik, 4 kata ajaib, menghargai perbedaan, kebutuhan vs keinginan, dan profesi.',
    bab: [
      {
        babNo: 5,
        judul: 'Teman Baru',
        ikon: 'smile',
        halamanBuku: 'hlm. 107–132',
        cp: 'Elemen Menyimak, Membaca, Menulis: Mengenali suku kata m-, menggunakan tanda titik, dan mengucapkan 4 kata ajaib dengan santun.',
        verifikasi: true,
        subBab: [
          {
            subBabNo: 1,
            judul: 'Suku Kata m- dan Tanda Titik (.)',
            atp: 'Peserta didik dapat membaca suku kata ma, mi, mu, me, mo dan memakai tanda titik di akhir kalimat berita.',
            imgKey: 'gotong',
            imgCaption: 'Mimi dan Maya berkenalan dengan ramah di halaman sekolah (Ilustrasi AI).',
            imgPrompt: 'Flat vector kids illustration, two cheerful Indonesian 1st grade students greeting each other at school, white background, no text',
            pengertian: 'Suku kata m- adalah gabungan huruf m dengan huruf vokal a, i, u, e, o (ma, mi, mu, me, mo). Tanda titik (.) dipakai di akhir kalimat berita.',
            contoh: [
              'ma: mata, makan, mangga, mama.',
              'mi: minum, Mimi, minyak.',
              'mu: mulut, muda, muka.',
              'me: meja, merah, melon. mo: mobil, motor.',
              'Contoh kalimat: Mimi makan mangga dari Pasar Porong.'
            ],
            pemantik: [
              'Benda apa di kelas yang diawali suku kata "me-"?',
              'Tanda baca apa yang diletakkan di akhir kalimat cerita?'
            ],
            kosakata: [
              { istilah: 'Suku kata', arti: 'Penggalan bunyi dalam satu kata', contohKalimat: 'Kata ma-ta punya 2 suku kata.' },
              { istilah: 'Tanda titik (.)', arti: 'Tanda berhenti di akhir kalimat berita', contohKalimat: 'Budi membaca buku.' },
              { istilah: 'Huruf kapital', arti: 'Huruf besar di awal kalimat dan nama orang', contohKalimat: 'Maya tinggal di Porong.' }
            ],
            tabel: {
              judul: 'Tabel Suku Kata m-',
              headers: ['Suku Kata', 'Contoh Kata 1', 'Contoh Kata 2'],
              rows: [
                ['ma', 'mata', 'mangga'],
                ['mi', 'minum', 'Mimi'],
                ['mu', 'mulut', 'muka'],
                ['me', 'meja', 'merah'],
                ['mo', 'mobil', 'motor']
              ]
            },
            hafalkan: [
              'Suku kata m- ada 5: ma, mi, mu, me, mo.',
              'Huruf vokal ada 5: a, i, u, e, o.',
              'Tanda titik (.) diletakkan di akhir kalimat berita.',
              'Awal kalimat dan nama orang ditulis dengan huruf kapital (besar).',
              'Saat membaca bertemu tanda titik, kita berhenti sejenak.'
            ],
            tahukahKamu: 'Dalam buku Aku Bisa! Kelas 1, tokoh Mimi dan Maya adalah teman baru yang saling menyapa dengan ramah!',
            qaPairs: [
              ['Gabungan huruf m dan a dibaca', 'ma', 'mi', 'mu', 'mo', 'm + a menghasilkan suku kata ma.'],
              ['Kata yang diawali suku kata "me-" adalah', 'meja', 'mobil', 'mata', 'mulut', 'Me-ja diawali suku kata me-.'],
              ['Kata yang diawali suku kata "mo-" adalah', 'motor', 'minum', 'mangga', 'merah', 'Mo-tor diawali suku kata mo-.'],
              ['Kata yang diawali suku kata "mi-" adalah', 'minum', 'makan', 'meja', 'muda', 'Mi-num diawali suku kata mi-.'],
              ['Kata yang diawali suku kata "mu-" adalah', 'mulut', 'mata', 'melon', 'mobil', 'Mu-lut diawali suku kata mu-.'],
              ['Kata "ma-ta" terdiri dari ... suku kata', '2', '1', '3', '4', 'Penggalannya adalah ma - ta (2 suku kata).'],
              ['Tanda baca di akhir kalimat "Maya makan mangga..." adalah', 'titik (.)', 'tanya (?)', 'koma (,)', 'seru (!)', 'Kalimat berita diakhiri tanda titik (.).'],
              ['Saat membaca dan bertemu tanda titik, kita harus', 'berhenti sejenak', 'berlari', 'berteriak', 'membaca makin cepat', 'Tanda titik menandakan akhir kalimat.'],
              ['Huruf awal nama orang "mimi" yang benar adalah', 'Mimi', 'mImi', 'miMi', 'mimI', 'Nama orang selalu diawali huruf kapital (M).'],
              ['Penggalan suku kata "melon" yang benar adalah', 'me - lon', 'm - elon', 'mel - on', 'melo - n', 'Melon dipenggal menjadi dua suku kata: me-lon.'],
              ['Lengkapi: Ibu membeli ... di Pasar Porong. (diawali ma-)', 'mangga', 'jeruk', 'pisang', 'salak', 'Mangga diawali suku kata ma-.'],
              ['Warna baju seragam rok/celana SD adalah ... (diawali me-)', 'merah', 'biru', 'hijau', 'kuning', 'Me-rah diawali suku kata me-.'],
              ['Jumlah huruf vokal (a, i, u, e, o) ada', '5', '3', '4', '6', 'Huruf vokal terdiri dari a, i, u, e, dan o.'],
              ['Kalimat yang penulisannya paling benar adalah', 'Mimi minum susu.', 'mimi minum susu', 'mimi Minum susu?', 'MIMI MINUM SUSU,', 'Awal kalimat kapital dan diakhiri tanda titik.'],
              ['Benda di jalan raya beroda empat diawali "mo-" adalah', 'mobil', 'sepeda', 'becak', 'kapal', 'Mo-bil beroda empat.'],
              ['Kata "ma-du" terdiri dari huruf-huruf', 'm - a - d - u', 'm - u - d - a', 'm - a - d - i', 'n - a - d - u', 'Urutan hurufnya m, a, d, u.'],
              ['Bagian tubuh untuk melihat yang diawali "ma-" adalah', 'mata', 'telinga', 'hidung', 'kaki', 'Mata dipakai untuk melihat.'],
              ['Bagian tubuh untuk berbicara dan makan diawali "mu-" adalah', 'mulut', 'tangan', 'pipi', 'dagu', 'Mulut diawali suku kata mu-.'],
              ['Huruf konsonan pada suku kata "mi" adalah', 'm', 'i', 'a', 'u', 'm adalah konsonan, sedangkan i adalah vokal.'],
              ['Ayah mencuci ... di depan rumah. (diawali mo-)', 'motor', 'piring', 'baju', 'sepatu', 'Motor diawali suku kata mo-.']
            ]
          },
          {
            subBabNo: 2,
            judul: 'Empat Kata Ajaib (Sopan Santun)',
            atp: 'Peserta didik dapat menggunakan kata maaf, tolong, terima kasih, dan permisi dengan tepat.',
            imgKey: 'gotong',
            imgCaption: 'Berbicara santun dengan empat kata ajaib membuat banyak teman (Ilustrasi AI).',
            imgPrompt: 'Flat vector kids illustration, polite Indonesian 1st grade boy and girl waving and smiling kindly at school, white background, no text',
            pengertian: 'Empat kata ajaib adalah empat ucapan sopan yang membuat orang lain senang, yaitu: maaf, tolong, terima kasih, dan permisi.',
            contoh: [
              'Maaf: saat tidak sengaja menabrak teman.',
              'Tolong: saat meminta bantuan mengambilkan buku.',
              'Terima kasih: saat sudah dibantu atau diberi sesuatu.',
              'Permisi: saat lewat di depan guru atau orang tua.'
            ],
            pemantik: [
              'Apa saja empat kata ajaib yang kamu tahu?',
              'Kenapa disebut "kata ajaib"?'
            ],
            kosakata: [
              { istilah: 'Maaf', arti: 'Ucapan penyesalan saat berbuat salah', contohKalimat: 'Maaf, aku tidak sengaja menyenggolmu.' },
              { istilah: 'Tolong', arti: 'Ucapan sopan saat minta bantuan', contohKalimat: 'Tolong ambilkan penggaris itu.' },
              { istilah: 'Permisi', arti: 'Ucapan sopan minta izin lewat/masuk', contohKalimat: 'Permisi, Bu, saya mau ke toilet.' }
            ],
            tabel: {
              judul: 'Penggunaan 4 Kata Ajaib',
              headers: ['Kata Ajaib', 'Kapan Diucapkan?'],
              rows: [
                ['Tolong', 'Saat membutuhkan bantuan orang lain'],
                ['Terima kasih', 'Setelah menerima bantuan atau pemberian'],
                ['Maaf', 'Ketika melakukan kesalahan'],
                ['Permisi', 'Saat lewat di depan orang atau masuk ruangan']
              ]
            },
            hafalkan: [
              'Empat kata ajaib: maaf, tolong, terima kasih, dan permisi.',
              'Ucapkan "tolong" saat meminta bantuan.',
              'Ucapkan "terima kasih" setelah dibantu atau diberi.',
              'Ucapkan "maaf" bila berbuat salah.',
              'Ucapkan "permisi" saat lewat di depan orang yang lebih tua.'
            ],
            tahukahKamu: 'Dalam Bahasa Jawa di Sidoarjo, ucapan permisi yang sopan saat lewat di depan orang tua adalah "Nuwun sewu" sambil sedikit membungkuk!',
            qaPairs: [
              ['Yang termasuk empat kata ajaib adalah', 'maaf, tolong, terima kasih, permisi', 'halo, dadah, pergi, diam', 'ayo, cepat, sini, sana', 'awas, minggir, berhenti, lari', 'Empat kata ajaib adalah maaf, tolong, terima kasih, permisi.'],
              ['Saat ingin meminta bantuan kakak, kita ucapkan', 'tolong', 'awas', 'cepat sana', 'diam', 'Kata tolong membuat permintaan terdengar sopan.'],
              ['Saat tidak sengaja menginjak kaki teman, kita ucapkan', 'maaf', 'terima kasih', 'selamat', 'hore', 'Segera ucapkan maaf bila berbuat salah.'],
              ['Saat ingin lewat di depan ibu guru yang duduk, kita ucapkan', 'permisi', 'minggir', 'awas dong', 'halo bos', 'Ucapkan permisi sambil sedikit membungkukkan badan.'],
              ['Setelah diberi kue oleh nenek, kita ucapkan', 'terima kasih', 'maaf', 'permisi', 'tolong', 'Terima kasih menghargai pemberian nenek.'],
              ['Lengkapi: "..., ambilkan penghapusku yang jatuh."', 'Tolong', 'Maaf', 'Hore', 'Dadah', 'Meminta bantuan selalu diawali kata tolong.'],
              ['Lengkapi: "..., aku terlambat datang hari ini."', 'Maaf', 'Terima kasih', 'Ayo', 'Sama-sama', 'Terlambat adalah kesalahan, jadi kita minta maaf.'],
              ['Lengkapi: "..., Pak, boleh saya masuk kelas?"', 'Permisi', 'Terima kasih', 'Sama-sama', 'Selamat makan', 'Permisi dipakai untuk meminta izin masuk.'],
              ['Lengkapi: "..., Raka, sudah meminjamkan pensil."', 'Terima kasih', 'Permisi', 'Awas', 'Tolong', 'Kita berterima kasih setelah dipinjami pensil.'],
              ['Jika ada teman berkata "Maaf ya", jawaban yang baik adalah', 'Iya, tidak apa-apa', 'Aku marah terus!', 'Pergi sana!', 'Tidak mau kenal!', 'Memaafkan menjaga persahabatan tetap rukun.'],
              ['Saat mengucap permisi di depan orang tua, sikap badan sebaiknya', 'sedikit membungkuk sopan', 'berlari kencang', 'melompat tinggi', 'berjalan mundur', 'Menunduk sedikit menunjukkan rasa hormat.'],
              ['Mengapa empat kata itu disebut "kata ajaib"?', 'membuat orang lain senang dan dihargai', 'bisa mengubah batu jadi emas', 'bisa membuat kita terbang', 'bisa menghilang', 'Ucapan sopan membawa kebaikan dan kerukunan.'],
              ['Budi: "Tolong tutup pintunya, Lan." Lani menutup pintu. Lalu Budi berkata', 'terima kasih, Lani', 'permisi', 'maaf', 'diam saja', 'Setelah ditolong, jangan lupa ucap terima kasih.'],
              ['Kalimat yang paling sopan saat minta minum ke ibu adalah', 'Bu, tolong ambilkan air minum.', 'Bu, mana minumku sekarang!', 'Ambilkan minum cepat!', 'Hei, aku haus!', 'Gunakan kata tolong dengan nada lembut.'],
              ['Saat ingin bertanya ke guru yang sedang berbicara, kita ucapkan', 'permisi, Bu', 'stop dulu!', 'dengarkan aku!', 'berisik!', 'Permisi menunjukkan kesopanan saat menyela pembicaraan.'],
              ['Kata "to-long" terdiri dari ... suku kata', '2', '1', '3', '4', 'Penggalannya adalah to - long.'],
              ['Kata "per-mi-si" terdiri dari ... suku kata', '3', '2', '1', '4', 'Penggalannya adalah per - mi - si (3 suku kata).'],
              ['Anak yang rajin memakai 4 kata ajaib akan', 'memiliki banyak teman', 'dijauhi semua orang', 'sering dimarahi', 'tidak disukai', 'Anak sopan disenangi guru, orang tua, dan teman.'],
              ['Jika batuk atau bersin dekat teman, kita tutup mulut lalu ucapkan', 'maaf atau permisi', 'hore', 'terima kasih', 'selamat pagi', 'Menutup mulut menjaga kebersihan dan kesopanan.'],
              ['Ucapan sopan dalam Bahasa Jawa untuk "permisi" di Sidoarjo adalah', 'nuwun sewu', 'matur nuwun', 'monggo dahar', 'sugeng enjang', 'Nuwun sewu artinya permisi.']
            ]
          }
        ]
      },
      {
        babNo: 6,
        judul: 'Berbeda Itu Tak Apa',
        ikon: 'heartHandshake',
        halamanBuku: 'hlm. 133–158',
        cp: 'Elemen Membaca & Berbicara: Mengenali suku kata g- serta memahami cerita tentang menghargai perbedaan teman.',
        verifikasi: true,
        subBab: [
          {
            subBabNo: 1,
            judul: 'Suku Kata g- dan Cerita Teman',
            atp: 'Peserta didik dapat membaca dan menulis kata bersuku kata ga, gi, gu, ge, go.',
            imgKey: 'buahHewan',
            imgCaption: 'Mengenal kosakata hewan dan benda bersuku kata g- lewat gambar (Ilustrasi AI).',
            imgPrompt: 'Flat vector kids illustration, cute friendly animals and fruits in bright colors, white background, no text',
            pengertian: 'Suku kata g- adalah gabungan huruf g dengan huruf vokal a, i, u, e, o menjadi ga, gi, gu, ge, go.',
            contoh: [
              'ga: gajah, garpu, garam.',
              'gi: gigi, gitar.',
              'gu: gula, guru, gunung.',
              'ge: gelas, gelang. go: goreng (bandeng goreng khas Sidoarjo).'
            ],
            pemantik: [
              'Hewan besar apa yang berbelalai dan diawali suku kata "ga-"?',
              'Alat minum apa yang diawali suku kata "ge-"?'
            ],
            kosakata: [
              { istilah: 'Gajah', arti: 'Hewan darat besar berbelalai panjang', contohKalimat: 'Gajah suka makan buah dan daun.' },
              { istilah: 'Gigi', arti: 'Bagian keras di mulut untuk mengunyah', contohKalimat: 'Gigi disikat pagi dan malam.' },
              { istilah: 'Gelas', arti: 'Wadah untuk minum air', contohKalimat: 'Gelas berisi air putih bersih.' }
            ],
            tabel: {
              judul: 'Tabel Suku Kata g-',
              headers: ['Suku Kata', 'Contoh Kata 1', 'Contoh Kata 2'],
              rows: [
                ['ga', 'gajah', 'garam'],
                ['gi', 'gigi', 'gitar'],
                ['gu', 'guru', 'gula'],
                ['ge', 'gelas', 'gelang'],
                ['go', 'goreng', 'gosok']
              ]
            },
            hafalkan: [
              'Suku kata g- ada 5: ga, gi, gu, ge, go.',
              'Contoh ga: gajah, garam, garpu.',
              'Contoh gi: gigi, gitar.',
              'Contoh gu: guru, gula, gunung.',
              'Contoh ge: gelas, gelang. Contoh go: goreng, gosok.'
            ],
            tahukahKamu: 'Sidoarjo memiliki banyak pabrik dan tambak garam tradisional di pesisir timur!',
            qaPairs: [
              ['Gabungan huruf g dan a dibaca', 'ga', 'gi', 'gu', 'go', 'g + a dibaca ga.'],
              ['Hewan besar berbelalai yang diawali "ga-" adalah', 'gajah', 'kucing', 'bebek', 'ikan', 'Ga-jah diawali suku kata ga-.'],
              ['Kata yang diawali suku kata "gi-" adalah', 'gigi', 'gelas', 'gula', 'garam', 'Gi-gi diawali suku kata gi-.'],
              ['Orang yang mengajar kita di sekolah (diawali gu-) adalah', 'guru', 'gajah', 'gelas', 'gitar', 'Gu-ru diawali suku kata gu-.'],
              ['Wadah untuk minum air (diawali ge-) adalah', 'gelas', 'garpu', 'gula', 'gosok', 'Ge-las diawali suku kata ge-.'],
              ['Bahan dapur rasanya manis (diawali gu-) adalah', 'gula', 'garam', 'cabe', 'cuka', 'Gula rasanya manis.'],
              ['Bahan dapur rasanya asin (diawali ga-) adalah', 'garam', 'gula', 'madu', 'sirup', 'Garam rasanya asin.'],
              ['Kata yang diawali suku kata "go-" adalah', 'gosok', 'gigi', 'guru', 'gajah', 'Go-sok diawali suku kata go-.'],
              ['Penggalan kata "garpu" yang benar adalah', 'gar - pu', 'ga - rpu', 'g - arpu', 'garp - u', 'Garpu dipenggal gar-pu (2 suku kata).'],
              ['Alat musik petik yang diawali "gi-" adalah', 'gitar', 'drum', 'seruling', 'piano', 'Gi-tar dimainkan dengan dipetik.'],
              ['Ibu memasak bandeng ... di dapur. (diawali go-)', 'goreng', 'rebus', 'bakar', 'kukus', 'Go-reng diawali suku kata go-.'],
              ['Lawan kata dari huruf "g" kecil adalah huruf kapital', 'G', 'Q', 'C', 'J', 'Huruf besar dari g adalah G.'],
              ['Kata "gu-nung" terdiri dari ... suku kata', '2', '1', '3', '4', 'Gu-nung memiliki 2 suku kata.'],
              ['Perhiasan yang dipakai di pergelangan tangan (diawali ge-) adalah', 'gelang', 'kalung', 'topi', 'sepatu', 'Ge-lang dipakai di tangan.'],
              ['Sebelum tidur kita harus ... gigi.', 'gosok', 'goreng', 'gula', 'garam', 'Menggosok gigi menjaga gigi tetap sehat.'],
              ['Alat makan pasangan sendok yang diawali "ga-" adalah', 'garpu', 'piring', 'mangkuk', 'gelas', 'Sendok dan garpu adalah alat makan.'],
              ['Alam yang menjulang tinggi diawali "gu-" adalah', 'gunung', 'laut', 'sungai', 'sawah', 'Gunung Penanggungan tampak dari wilayah selatan Sidoarjo saat cerah.'],
              ['Suku kata pertama dari kata "gembira" adalah', 'gem', 'bi', 'ra', 'ga', 'Penggalannya adalah gem-bi-ra.'],
              ['Kalimat yang benar adalah', 'Gita minum air dari gelas.', 'gita minum air dari gelas', 'Gita Minum air', 'gita minum Gelas?', 'Gunakan huruf kapital di awal dan tanda titik di akhir.'],
              ['Kata yang memiliki 2 huruf g adalah', 'gigi', 'gula', 'gelas', 'guru', 'Kata g-i-g-i memakai dua huruf g.']
            ]
          },
          {
            subBabNo: 2,
            judul: 'Menghargai Perbedaan',
            atp: 'Peserta didik dapat menyebutkan contoh perbedaan ciri fisik/kesukaan dan sikap menghargai teman.',
            imgKey: 'gotong',
            imgCaption: 'Meski berbeda kesukaan dan ciri tubuh, kita tetap sahabat yang rukun (Ilustrasi AI).',
            imgPrompt: 'Flat vector kids illustration, diverse happy Indonesian kids playing together peacefully at school, white background, no text',
            pengertian: 'Setiap anak itu unik dan berbeda. Berbeda rambut, warna kulit, tinggi badan, agama, atau hobi itu biasa dan tidak apa-apa.',
            contoh: [
              'Ada teman berambut lurus, ada yang berambut keriting.',
              'Dika suka makan bandeng presto, Sinta suka makan sate kerang.',
              'Ada yang suka bermain bola, ada yang suka menggambar.',
              'Semua teman tetap bermain rukun di halaman sekolah.'
            ],
            pemantik: [
              'Apakah makanan kesukaanmu sama dengan teman sebangkumu?',
              'Kenapa kita tidak boleh mengejek ciri tubuh teman?'
            ],
            kosakata: [
              { istilah: 'Berbeda', arti: 'Tidak sama antara satu dengan lainnya', contohKalimat: 'Rambut kita berbeda tapi tetap indah.' },
              { istilah: 'Hobi', arti: 'Kegiatan yang sangat disukai', contohKalimat: 'Hobi Raka adalah membaca buku.' },
              { istilah: 'Menghargai', arti: 'Menghormati dan menerima orang lain', contohKalimat: 'Kita saling menghargai kesukaan teman.' }
            ],
            tabel: {
              judul: 'Contoh Perbedaan dan Sikap Baik',
              headers: ['Jenis Perbedaan', 'Sikap yang Benar'],
              rows: [
                ['Ciri fisik (rambut, tinggi)', 'Tidak mengejek, semua ciptaan Tuhan'],
                ['Makanan kesukaan', 'Tidak mencela makanan teman'],
                ['Hobi / permainan', 'Bermain bergantian dengan adil'],
                ['Agama & bahasa daerah', 'Saling menghormati dan rukun']
              ]
            },
            hafalkan: [
              'Setiap anak unik dan memiliki perbedaan.',
              'Perbedaan adalah anugerah dari Tuhan yang harus disyukuri.',
              'Dilarang mengejek fisik, nama, atau makanan teman.',
              'Semboyan Indonesia: Bhinneka Tunggal Ika (berbeda-beda tetapi tetap satu).',
              'Menghargai perbedaan membuat hidup damai dan punya banyak teman.'
            ],
            tahukahKamu: 'Indonesia memiliki ratusan suku bangsa dan bahasa daerah, tetapi semua dipersatukan oleh Bahasa Indonesia!',
            qaPairs: [
              ['Jika rambut teman kita keriting sedangkan kita lurus, sikap kita', 'tetap berteman dan tidak mengejek', 'menertawakannya', 'menarik rambutnya', 'menjauhinya', 'Semua ciri tubuh adalah ciptaan Tuhan yang baik.'],
              ['Kegiatan yang paling disukai seseorang disebut', 'hobi', 'tugas', 'hukuman', 'masalah', 'Contoh hobi: menggambar, bersepeda, membaca.'],
              ['Semboyan bangsa Indonesia adalah', 'Bhinneka Tunggal Ika', 'Tut Wuri Handayani', 'Rajin Pangkal Pandai', 'Bersih Pangkal Sehat', 'Bhinneka Tunggal Ika artinya berbeda-beda tetapi tetap satu.'],
              ['Arti Bhinneka Tunggal Ika adalah berbeda-beda tetapi tetap', 'satu jua', 'berpisah', 'bertengkar', 'sendiri', 'Persatuan tetap terjaga walau beragam.'],
              ['Teman membawa bekal sayur bayam yang tidak kamu suka. Sikapmu', 'menghormati dan tidak mencela', 'bilang makanannya jelek', 'membuang bekalnya', 'mengejeknya', 'Tidak boleh mencela makanan orang lain.'],
              ['Jika kamu ingin main petak umpet dan teman ingin main bola, sebaiknya', 'bermain bergantian dengan adil', 'langsung bertengkar', 'memaksa teman', 'menangis pulang', 'Bergantian adalah cara adil menghargai perbedaan.'],
              ['Perbedaan fisik antar manusia merupakan ciptaan', 'Tuhan Yang Maha Esa', 'toko mainan', 'pabrik', 'tetangga', 'Setiap ciptaan Tuhan patut disyukuri.'],
              ['Teman baru dari luar Jawa berbicara dengan logat berbeda. Kita', 'mendengarkan dengan ramah', 'menirukan untuk mengejek', 'menertawakan keras', 'tidak mau menyapa', 'Logat daerah adalah kekayaan budaya Indonesia.'],
              ['Bahasa persatuan kita di sekolah adalah Bahasa', 'Indonesia', 'Jerman', 'Prancis', 'Korea', 'Bahasa Indonesia menyatukan semua suku di Indonesia.'],
              ['Tanda baca untuk kalimat tanya "Apa hobimu..." adalah', 'tanda tanya (?)', 'tanda titik (.)', 'tanda koma (,)', 'tanda kurang (-)', 'Kalimat pertanyaan diakhiri tanda tanya (?).'],
              ['Manfaat saling menghargai perbedaan di kelas adalah', 'kelas menjadi rukun dan damai', 'sering berkelahi', 'tidak punya teman', 'suasana ribut', 'Kerukunan lahir dari sikap saling menghargai.'],
              ['Mengejek teman yang lebih pendek adalah perbuatan', 'tidak baik dan menyakiti hati', 'lucu sekali', 'hebat', 'patut ditiru', 'Ejekan bisa membuat teman sedih.'],
              ['Saat teman berbeda agama sedang beribadah, kita harus', 'tenang dan tidak mengganggu', 'berteriak di dekatnya', 'mengajaknya bermain keras', 'mengejeknya', 'Menghormati ibadah teman adalah wujud toleransi.'],
              ['Jika melihat teman diejek oleh anak lain, sebaiknya kita', 'menolong teman dan melapor guru', 'ikut mengejek', 'merekam sambil tertawa', 'membiarkan saja', 'Membela teman yang sedih adalah sikap berani dan baik.'],
              ['Sifat suka menghargai perbedaan disebut juga', 'toleransi', 'egois', 'sombong', 'iri', 'Toleransi menjaga persatuan.'],
              ['Rani kidal (menulis dengan tangan kiri). Sikap kita', 'menghargai karena itu biasa', 'melarangnya menulis', 'mengejeknya', 'merebut pensilnya', 'Menulis dengan tangan kiri adalah keunikan yang wajar.'],
              ['Dika suka mangga, Sinta suka pisang. Mereka memiliki perbedaan', 'buah kesukaan', 'warna seragam', 'nama sekolah', 'jumlah jari', 'Kesukaan makanan tiap anak bisa berbeda.'],
              ['Walau berbeda-beda, di dalam kelas 1 kita semua adalah', 'teman dan saudara', 'musuh', 'saingan berat', 'orang asing', 'Satu kelas adalah keluarga besar di sekolah.'],
              ['Kata "ber-be-da" memiliki ... suku kata', '3', '2', '4', '1', 'Penggalannya adalah ber - be - da.'],
              ['Judul bab 6 Bahasa Indonesia kelas 1 mengajarkan bahwa berbeda itu', 'tak apa (wajar dan indah)', 'sangat buruk', 'harus dijauhi', 'memalukan', 'Berbeda itu tak apa selama kita saling menghormati.']
            ]
          }
        ]
      },
      {
        babNo: 7,
        judul: 'Aku Ingin',
        ikon: 'coins',
        halamanBuku: 'hlm. 159–184',
        cp: 'Elemen Membaca & Menyimak: Membedakan kebutuhan dan keinginan sederhana serta mengenal uang dan kebiasaan menabung.',
        verifikasi: true,
        subBab: [
          {
            subBabNo: 1,
            judul: 'Kebutuhan dan Keinginan',
            atp: 'Peserta didik dapat membedakan benda kebutuhan pokok dan benda keinginan.',
            imgKey: 'buahHewan',
            imgCaption: 'Makanan sehat seperti buah adalah kebutuhan tubuh kita (Ilustrasi AI).',
            imgPrompt: 'Flat vector kids illustration, fresh basket of healthy fruits mango banana apple orange, white background, no text',
            pengertian: 'Kebutuhan adalah barang yang HARUS ada agar kita bisa hidup sehat dan belajar. Keinginan adalah barang yang kita sukai, tetapi boleh ditunda.',
            contoh: [
              'Kebutuhan: makanan sehat, air minum, pakaian, rumah, dan buku sekolah.',
              'Keinginan: mainan robot baru, es krim mahal, balon warna-warni.',
              'Sepatu sekolah rusak -> membeli sepatu baru adalah kebutuhan.',
              'Sudah punya 5 mobil mainan lalu minta lagi -> itu keinginan.'
            ],
            pemantik: [
              'Mana yang lebih penting dibeli dulu: pensil untuk sekolah atau mainan baru?',
              'Kenapa kita tidak harus membeli semua barang yang kita inginkan?'
            ],
            kosakata: [
              { istilah: 'Kebutuhan', arti: 'Sesuatu yang penting dan harus dipenuhi', contohKalimat: 'Makan dan minum adalah kebutuhan.' },
              { istilah: 'Keinginan', arti: 'Sesuatu yang disukai namun bisa ditunda', contohKalimat: 'Mainan baru termasuk keinginan.' },
              { istilah: 'Hemat', arti: 'Tidak boros memakai uang atau barang', contohKalimat: 'Anak hemat suka menabung.' }
            ],
            tabel: {
              judul: 'Beda Kebutuhan dan Keinginan',
              headers: ['Kebutuhan (Dahulukan)', 'Keinginan (Boleh Ditunda)'],
              rows: [
                ['Nasi, sayur, buah, air minum', 'Permen dan jajanan mahal'],
                ['Seragam dan sepatu sekolah', 'Mainan baru padahal sudah banyak'],
                ['Buku tulis dan pensil', 'Stiker karakter koleksi'],
                ['Obat saat sedang sakit', 'Boneka raksasa']
              ]
            },
            hafalkan: [
              'Kebutuhan harus didahulukan daripada keinginan.',
              'Contoh kebutuhan: makan, minum, pakaian, rumah, alat sekolah, obat.',
              'Contoh keinginan: mainan tambahan, jajan berlebihan.',
              'Membeli sesuai kebutuhan disebut hidup hemat.',
              'Menyisihkan sisa uang saku disebut menabung.'
            ],
            tahukahKamu: 'Menabung sedikit demi sedikit setiap hari di celengan bisa terkumpul banyak: "Sedikit demi sedikit lama-lama menjadi bukit"!',
            qaPairs: [
              ['Barang yang harus ada agar kita sehat dan bisa belajar disebut', 'kebutuhan', 'keinginan', 'pajangan', 'hadiah', 'Kebutuhan sifatnya penting dan utama.'],
              ['Barang yang kita sukai tetapi boleh ditunda membelinya disebut', 'keinginan', 'kebutuhan pokok', 'kewajiban', 'aturan', 'Keinginan tidak harus dibeli saat itu juga.'],
              ['Contoh kebutuhan utama manusia adalah', 'makanan dan air minum', 'robot mahal', 'balon gas', 'mobil remote', 'Tanpa makan dan minum tubuh menjadi lemah.'],
              ['Contoh keinginan adalah', 'membeli mainan baru lagi', 'minum air putih', 'memakai baju', 'minum obat saat sakit', 'Mainan tambahan bisa ditunda.'],
              ['Antara kebutuhan dan keinginan, mana yang harus didahulukan?', 'kebutuhan', 'keinginan', 'yang paling mahal', 'yang paling berkilau', 'Dahulukan kebutuhan sebelum keinginan.'],
              ['Pensil Raka habis dan patah semua. Membeli pensil baru adalah', 'kebutuhan', 'keinginan', 'boros', 'tidak penting', 'Pensil dibutuhkan untuk menulis pelajaran.'],
              ['Sinta sudah punya 4 boneka, lalu minta boneka ke-5. Itu adalah', 'keinginan', 'kebutuhan pokok', 'darurat', 'kewajiban', 'Sudah punya banyak sehingga tidak mendesak.'],
              ['Membeli barang hanya yang benar-benar diperlukan disebut sikap', 'hemat', 'boros', 'pelit', 'sombong', 'Hemat berarti bijak menggunakan uang.'],
              ['Lawan kata dari hemat adalah', 'boros', 'rajin', 'jujur', 'sabar', 'Boros artinya membelanjakan uang secara berlebihan.'],
              ['Saat sedang demam, membeli obat ke apotek adalah', 'kebutuhan', 'keinginan', 'mainan', 'hobi', 'Obat diperlukan agar tubuh cepat sembuh.'],
              ['Sepatu sekolah Dika sobek saat hujan di Porong. Membeli sepatu Tanggulangin baru termasuk', 'kebutuhan', 'keinginan', 'boros', 'pamer', 'Sepatu layak dibutuhkan untuk berangkat sekolah.'],
              ['Membawa bekal nasi dan air minum dari rumah membuat kita lebih', 'hemat dan sehat', 'boros', 'lapar', 'repot terus', 'Bekal rumah bersih, bergizi, dan menghemat uang jajan.'],
              ['Sisa uang jajan sebaiknya disimpan di', 'celengan (ditabung)', 'bawah batu', 'tong sampah', 'jalan raya', 'Menabung di celengan melatih hidup hemat sejak kecil.'],
              ['Jika ibu belum bisa membelikan mainan baru, sikap kita adalah', 'mengerti dan bersabar', 'menangis guling-guling', 'marah seharian', 'membanting pintu', 'Anak baik memahami penjelasan orang tua.'],
              ['Pakaian seragam sekolah termasuk', 'kebutuhan', 'keinginan', 'jajanan', 'hiburan', 'Seragam wajib dipakai ke sekolah.'],
              ['Peribahasa untuk orang yang rajin menabung: hemat pangkal', 'kaya', 'sakit', 'malas', 'lupa', 'Hemat pangkal kaya, rajin pangkal pandai.'],
              ['Kalimat "Aku ingin membeli buku cerita" menyatakan', 'keinginan atau harapan', 'larangan', 'pertanyaan', 'kemarahan', 'Kata "ingin" menunjukkan harapan/keinginan.'],
              ['Yang termasuk makanan kebutuhan bergizi adalah', 'nasi, ikan bandeng, dan sayur', 'permen saja setiap hari', 'keripik pedas saja', 'es warna-warni saja', 'Makanan bergizi membuat tubuh tumbuh kuat.'],
              ['Jumlah suku kata pada kata "he-mat" adalah', '2', '1', '3', '4', 'Penggalannya adalah he - mat.'],
              ['Manfaat menabung uang saku adalah', 'punya simpanan untuk keperluan penting', 'uang cepat habis', 'jadi anak boros', 'lupa belajar', 'Tabungan sangat berguna di masa depan.']
            ]
          },
          {
            subBabNo: 2,
            judul: 'Mengenal Uang Rupiah dan Menabung',
            atp: 'Peserta didik dapat mengenal mata uang Indonesia (Rupiah) berupa uang logam dan kertas.',
            imgKey: 'menabung',
            imgCaption: 'Siswa kelas 1 rajin menabung koin Rupiah di celengan kotak di meja belajar (Ilustrasi AI).',
            imgPrompt: 'Flat vector kids illustration, Indonesian 1st grade student putting coins into cute piggy bank at tidy study desk, white background, no text',
            pengertian: 'Uang adalah alat tukar yang sah untuk membeli barang atau jasa. Mata uang negara Indonesia adalah Rupiah (Rp).',
            contoh: [
              'Uang logam (koin): Rp100, Rp200, Rp500, dan Rp1.000.',
              'Uang kertas: Rp1.000, Rp2.000, Rp5.000, Rp10.000, dan seterusnya.',
              'Bimo membeli sepotong kue di kantin memakai uang Rp2.000.',
              'Menabung Rp1.000 setiap hari di celengan kotak.'
            ],
            pemantik: [
              'Apa nama mata uang negara Indonesia?',
              'Apa bedanya uang logam dan uang kertas?'
            ],
            kosakata: [
              { istilah: 'Rupiah', arti: 'Mata uang resmi negara Indonesia', contohKalimat: 'Harga pensil ini dua ribu rupiah.' },
              { istilah: 'Uang logam', arti: 'Uang berbentuk koin bulat keras', contohKalimat: 'Koin lima ratus rupiah berwarna perak.' },
              { istilah: 'Uang kertas', arti: 'Uang berbentuk lembaran persegi panjang', contohKalimat: 'Simpan uang kertas dengan rapi.' },
              { istilah: 'Menabung', arti: 'Menyimpan sebagian uang untuk nanti', contohKalimat: 'Lani menabung di celengan setiap hari.' }
            ],
            tabel: {
              judul: 'Jenis Uang Rupiah di Indonesia',
              headers: ['Jenis', 'Bentuk', 'Contoh Pecahan'],
              rows: [
                ['Uang Logam', 'Bulat pipih (koin)', 'Rp100, Rp200, Rp500, Rp1.000'],
                ['Uang Kertas', 'Persegi panjang', 'Rp1.000, Rp2.000, Rp5.000, Rp10.000, Rp20.000, Rp50.000, Rp100.000']
              ]
            },
            hafalkan: [
              'Mata uang negara Indonesia adalah Rupiah (ditulis Rp).',
              'Uang di Indonesia ada 2 jenis: uang logam dan uang kertas.',
              'Uang digunakan sebagai alat pembayaran saat berbelanja.',
              'Menjaga uang kertas dengan tidak melipat kasar atau mencoretnya.',
              'Kita bisa menabung di celengan, sekolah, atau bank.'
            ],
            tahukahKamu: 'Bank Indonesia adalah lembaga resmi yang mencetak dan mengedarkan uang Rupiah di Indonesia!',
            qaPairs: [
              ['Mata uang resmi negara Indonesia adalah', 'Rupiah', 'Dolar', 'Yen', 'Ringgit', 'Indonesia menggunakan mata uang Rupiah (Rp).'],
              ['Singkatan penulisan Rupiah adalah', 'Rp', 'Ru', 'Rm', 'Rd', 'Simbol resmi Rupiah ditulis Rp tanpa spasi sebelum angka.'],
              ['Dua jenis bentuk uang di Indonesia adalah uang kertas dan uang', 'logam', 'kayu', 'daun', 'kaca', 'Ada uang kertas (lembaran) dan uang logam (koin).'],
              ['Bentuk uang logam (koin) adalah', 'bulat (lingkaran)', 'segitiga', 'bintang', 'kotak panjang', 'Semua koin Rupiah berbentuk lingkaran.'],
              ['Bentuk uang kertas adalah', 'persegi panjang', 'bulat', 'segitiga', 'lonjong', 'Lembaran uang kertas berbentuk persegi panjang.'],
              ['Kegunaan utama uang adalah sebagai alat', 'tukar atau pembayaran', 'melempar mangga', 'menggambar', 'menyapu lantai', 'Uang dipakai untuk membeli barang dan jasa.'],
              ['Pecahan berikut yang ada dalam bentuk uang logam adalah', 'Rp500', 'Rp50.000', 'Rp100.000', 'Rp20.000', 'Rp100, Rp200, Rp500, dan Rp1.000 tersedia dalam bentuk logam.'],
              ['Pecahan berikut yang nilainya paling besar adalah', 'Rp10.000', 'Rp1.000', 'Rp2.000', 'Rp5.000', '10.000 lebih besar daripada 5.000, 2.000, dan 1.000.'],
              ['Pecahan berikut yang nilainya paling kecil adalah', 'Rp100', 'Rp500', 'Rp1.000', 'Rp200', '100 lebih kecil dari 200, 500, dan 1.000.'],
              ['Cara merawat uang kertas yang benar adalah', 'disimpan rapi di dompet/celengan', 'diremas-remas', 'dicoret dengan spidol', 'digunting-gunting', 'Uang Rupiah harus dirawat (jangan dilipat kasar, dicoret, atau distapler).'],
              ['Dua keping uang Rp500 nilainya sama dengan', 'Rp1.000', 'Rp200', 'Rp500', 'Rp5.000', '500 + 500 = 1.000 rupiah.'],
              ['Dua lembar uang Rp1.000 nilainya sama dengan', 'Rp2.000', 'Rp1.000', 'Rp5.000', 'Rp10.000', '1.000 + 1.000 = 2.000 rupiah.'],
              ['Uang kembalian diterima jika uang yang kita bayarkan', 'lebih besar dari harga barang', 'kurang dari harga', 'sama persis', 'tidak membayar', 'Misal harga Rp2.000 dibayar Rp5.000, kembali Rp3.000.'],
              ['Jika harga penghapus Rp1.000 dan kita bayar Rp2.000, kembaliannya', 'Rp1.000', 'Rp2.000', 'Rp5.000', 'Rp0', '2.000 - 1.000 = 1.000 rupiah.'],
              ['Menyimpan uang di tempat yang aman selain celengan rumah adalah di', 'bank', 'pinggir jalan', 'kebun', 'lapangan', 'Bank adalah lembaga resmi tempat menabung uang.'],
              ['Di pasar Porong, ibu membeli kerupuk udang. Orang yang menjual disebut', 'pedagang (penjual)', 'dokter', 'pilot', 'masinis', 'Penjual melayani pembeli di pasar atau toko.'],
              ['Orang yang membeli barang di toko disebut', 'pembeli', 'penjual', 'nelayan', 'petani', 'Pembeli menukar uang dengan barang.'],
              ['Setelah memegang uang logam atau kertas, sebaiknya kita', 'mencuci tangan sebelum makan', 'memasukkan uang ke mulut', 'mengusap mata', 'langsung makan roti', 'Uang berpindah banyak tangan sehingga perlu cuci tangan.'],
              ['Cara membaca "Rp5.000" adalah', 'lima ribu rupiah', 'lima ratus rupiah', 'lima puluh rupiah', 'lima rupiah', 'Tiga angka nol di belakang 5 berarti lima ribu.'],
              ['Penggalan suku kata "ru-pi-ah" berjumlah ... suku kata', '3', '2', '4', '1', 'Ru - pi - ah terdiri dari 3 suku kata.']
            ]
          }
        ]
      },
      {
        babNo: 8,
        judul: 'Di Sekitar Rumah',
        ikon: 'compass',
        halamanBuku: 'hlm. 185–210',
        cp: 'Elemen Membaca & Berbicara: Memahami kata penunjuk letak benda serta mengenal berbagai profesi di sekitar kita.',
        verifikasi: true,
        subBab: [
          {
            subBabNo: 1,
            judul: 'Letak Benda dan Arah',
            atp: 'Peserta didik dapat menggunakan kata depan di atas, di bawah, di dalam, di luar, di samping, di depan, dan di belakang.',
            imgKey: 'sidoarjo',
            imgCaption: 'Mengamati letak benda, pohon, sungai, dan candi pada gambar (Ilustrasi AI).',
            imgPrompt: 'Flat vector kids illustration, clear East Java village scene with river, trees, temple on right, pond on left, white background, no text',
            pengertian: 'Kata penunjuk letak adalah kata yang menjelaskan posisi suatu benda atau tempat agar mudah ditemukan.',
            contoh: [
              'Buku berada di atas meja belajar.',
              'Sepatu disimpan di bawah rak.',
              'Pensil dimasukkan di dalam kotak pensil.',
              'Kucing duduk di depan pintu rumah.'
            ],
            pemantik: [
              'Di mana letak papan tulis di kelasmu?',
              'Di mana kamu menaruh kotak pensilmu sekarang?'
            ],
            kosakata: [
              { istilah: 'Di atas', arti: 'Posisi lebih tinggi menempel di permukaan', contohKalimat: 'Lampu hias di atas meja.' },
              { istilah: 'Di bawah', arti: 'Posisi lebih rendah dari benda lain', contohKalimat: 'Bola menggelinding di bawah kursi.' },
              { istilah: 'Di dalam', arti: 'Berada di bagian isi suatu wadah', contohKalimat: 'Air ada di dalam botol.' },
              { istilah: 'Di samping', arti: 'Berada di sebelah kiri atau kanan', contohKalimat: 'Tas diletakkan di samping kursi.' }
            ],
            tabel: {
              judul: 'Pasangan Kata Letak Berlawanan',
              headers: ['Kata Letak', 'Lawan Katanya'],
              rows: [
                ['Di atas', 'Di bawah'],
                ['Di dalam', 'Di luar'],
                ['Di depan', 'Di belakang'],
                ['Di kanan', 'Di kiri'],
                ['Dekat', 'Jauh']
              ]
            },
            hafalkan: [
              'Kata penunjuk letak: di atas, di bawah, di dalam, di luar, di depan, di belakang, di samping.',
              'Penulisan "di" sebagai kata tempat dipisah (contoh: di atas, di rumah).',
              'Lawan kata atas adalah bawah; dalam adalah luar.',
              'Lawan kata depan adalah belakang; kanan adalah kiri.',
              'Empat arah mata angin utama: utara, selatan, timur, barat.'
            ],
            tahukahKamu: 'Matahari selalu terbit di sebelah timur dan terbenam di sebelah barat!',
            qaPairs: [
              ['Lawan kata dari "di atas" adalah', 'di bawah', 'di dalam', 'di samping', 'di depan', 'Atas berlawanan dengan bawah.'],
              ['Lawan kata dari "di dalam" adalah', 'di luar', 'di atas', 'di kiri', 'di kanan', 'Dalam berlawanan dengan luar.'],
              ['Lawan kata dari "dekat" adalah', 'jauh', 'tinggi', 'besar', 'cepat', 'Dekat berlawanan dengan jauh.'],
              ['Ikan bandeng berenang ... air tambak.', 'di dalam', 'di atas awan', 'di luar', 'di belakang meja', 'Ikan hidup di dalam air.'],
              ['Awan putih tampak ... langit.', 'di atas', 'di bawah tanah', 'di dalam laci', 'di bawah kasur', 'Awan berada di atas langit.'],
              ['Baju bersih dilipat rapi ... lemari.', 'di dalam', 'di atas genteng', 'di bawah jalan', 'di luar pagar', 'Lemari adalah wadah untuk menyimpan baju di dalamnya.'],
              ['Papan tulis biasanya dipasang ... kelas.', 'di depan', 'di bawah lantai', 'di luar pagar', 'di dalam tas', 'Semua siswa menghadap papan tulis di depan kelas.'],
              ['Penulisan kata tempat yang benar adalah', 'di rumah', 'dirumah', 'd-rumah', 'diRumah', 'Kata depan "di" yang menunjukkan tempat ditulis terpisah.'],
              ['Penulisan kata depan tempat yang tepat adalah', 'di sekolah', 'disekolah', 'diSekolah', 'dis-ekolah', '"di sekolah" menunjukkan tempat sehingga ditulis pisah.'],
              ['Burung bertengger ... dahan pohon.', 'di atas', 'di dalam tanah', 'di bawah batu', 'di dalam gelas', 'Burung hinggap di atas dahan.'],
              ['Akar pohon tumbuh ... tanah.', 'di dalam', 'di atas atap', 'di luar angkasa', 'di samping awan', 'Akar berada di dalam tanah untuk menyerap air.'],
              ['Saat hujan deras, kita berteduh ... rumah.', 'di dalam', 'di luar', 'di atas atap', 'di tengah lapangan', 'Di dalam rumah melindungi kita dari hujan.'],
              ['Matahari terbit pada pagi hari dari arah', 'timur', 'barat', 'utara', 'selatan', 'Matahari terbit di timur dan tenggelam di barat.'],
              ['Matahari terbenam pada sore hari di arah', 'barat', 'timur', 'utara', 'atas', 'Sore hari matahari tenggelam di sebelah barat.'],
              ['Jumlah arah mata angin utama ada', '4', '2', '3', '7', 'Utara, selatan, timur, dan barat.'],
              ['Lawan arah utara adalah', 'selatan', 'timur', 'barat', 'kanan', 'Utara berlawanan dengan selatan.'],
              ['Ani duduk di sebelah kanan Budi. Maka Budi duduk di sebelah ... Ani.', 'kiri', 'kanan', 'depan', 'atas', 'Posisi kanan-kiri saling berkebalikan.'],
              ['Topi dipakai ... kepala.', 'di atas', 'di bawah', 'di dalam', 'di samping kaki', 'Topi melindungi bagian atas kepala.'],
              ['Bola jatuh menggelinding ... kolong meja.', 'di bawah', 'di atas', 'di dalam botol', 'di belakang langit', 'Kolong meja terletak di bawah meja.'],
              ['Teman yang berbaris di urutan 1 berada paling', 'depan', 'belakang', 'tengah', 'bawah', 'Urutan pertama selalu di posisi paling depan.']
            ]
          },
          {
            subBabNo: 2,
            judul: 'Mengenal Profesi di Sekitar Kita',
            atp: 'Peserta didik dapat menyebutkan berbagai pekerjaan/profesi beserta tugas dan tempat kerjanya.',
            imgKey: 'sidoarjo',
            imgCaption: 'Petani sawah dan petambak ikan bekerja rajin di Sidoarjo (Ilustrasi AI).',
            imgPrompt: 'Flat vector kids illustration, smiling East Java rural villagers near rice field and fish pond, pure white background, no text',
            pengertian: 'Profesi adalah pekerjaan yang dilakukan seseorang dengan keahlian tertentu untuk membantu orang lain dan mencari nafkah.',
            contoh: [
              'Guru mengajar dan mendidik siswa di sekolah.',
              'Dokter dan perawat mengobati orang sakit di rumah sakit/puskesmas.',
              'Petani menanam padi di sawah; petambak memelihara bandeng di Sidoarjo.',
              'Polisi mengatur lalu lintas di jalan raya Porong.'
            ],
            pemantik: [
              'Apa cita-citamu saat besar nanti?',
              'Pekerjaan apa saja yang kamu temui saat berangkat ke sekolah?'
            ],
            kosakata: [
              { istilah: 'Profesi', arti: 'Pekerjaan dengan keahlian khusus', contohKalimat: 'Profesi ibu Dinda adalah guru.' },
              { istilah: 'Petambak', arti: 'Orang yang membudidayakan ikan/udang di tambak', contohKalimat: 'Banyak petambak bandeng di Sidoarjo.' },
              { istilah: 'Masinis', arti: 'Pengemudi kereta api', contohKalimat: 'Masinis mengemudikan kereta melewati Stasiun Porong.' }
            ],
            tabel: {
              judul: 'Profesi dan Tempat Kerjanya',
              headers: ['Profesi', 'Tugas Utama', 'Tempat Kerja'],
              rows: [
                ['Guru', 'Mengajar dan mendidik murid', 'Sekolah'],
                ['Dokter', 'Memeriksa dan mengobati pasien', 'Rumah sakit / Puskesmas'],
                ['Petani', 'Menanam padi dan sayuran', 'Sawah / kebun'],
                ['Polisi', 'Menjaga keamanan & lalu lintas', 'Kantor polisi / jalan'],
                ['Pemadam kebakaran', 'Memadamkan api kebakaran', 'Pos pemadam'],
                ['Masinis', 'Mengemudikan kereta api', 'Kereta api / stasiun']
              ]
            },
            hafalkan: [
              'Guru mengajar siswa di sekolah.',
              'Dokter mengobati orang sakit di rumah sakit atau puskesmas.',
              'Polisi menjaga keamanan dan mengatur lalu lintas.',
              'Pilot mengemudikan pesawat; masinis mengemudikan kereta api.',
              'Nakhoda mengemudikan kapal laut; sopir mengemudikan mobil/bus.',
              'Semua pekerjaan yang halal dan baik wajib kita hormati.'
            ],
            tahukahKamu: 'Kecamatan Porong memiliki Stasiun Porong tempat kereta api melintas menuju Surabaya, Malang, atau Banyuwangi!',
            qaPairs: [
              ['Pekerjaan yang dilakukan untuk membantu sesama dan mencari nafkah disebut', 'profesi', 'hobi saja', 'liburan', 'permainan', 'Profesi adalah pekerjaan dengan keahlian tertentu.'],
              ['Orang yang bertugas mengajar murid di sekolah adalah', 'guru', 'pilot', 'nelayan', 'koki', 'Guru mendidik siswa di sekolah.'],
              ['Orang yang memeriksa dan mengobati orang sakit adalah', 'dokter', 'masinis', 'montir', 'penjahit', 'Dokter bekerja di rumah sakit, klinik, atau puskesmas.'],
              ['Orang yang membantu dokter merawat pasien adalah', 'perawat', 'sopir', 'tukang kayu', 'petani', 'Perawat mendampingi dokter merawat orang sakit.'],
              ['Pengemudi pesawat terbang disebut', 'pilot', 'masinis', 'nakhoda', 'kusir', 'Pilot bertugas menerbangkan pesawat.'],
              ['Pengemudi kereta api yang melintasi Stasiun Porong disebut', 'masinis', 'pilot', 'nakhoda', 'sopir', 'Masinis mengemudikan kereta api.'],
              ['Pengemudi kapal laut disebut', 'nakhoda', 'masinis', 'pilot', 'polisi', 'Nakhoda memimpin pelayaran kapal laut.'],
              ['Orang yang mengatur lalu lintas di jalan raya adalah', 'polisi', 'dokter', 'koki', 'petani', 'Polisi menjaga keamanan dan ketertiban jalan.'],
              ['Petugas yang memadamkan api saat terjadi kebakaran adalah', 'pemadam kebakaran', 'tukang pos', 'pedagang', 'pustakawan', 'Pemadam kebakaran sigap menolong saat kebakaran.'],
              ['Orang yang menanam padi di sawah adalah', 'petani', 'nelayan', 'pilot', 'dokter', 'Beras berasal dari padi yang ditanam petani.'],
              ['Orang yang menangkap ikan di laut adalah', 'nelayan', 'petani', 'penjahit', 'koki', 'Nelayan melaut mencari ikan segar.'],
              ['Orang yang memelihara bandeng di tambak Sidoarjo disebut', 'petambak', 'pilot', 'masinis', 'dokter gigi', 'Sidoarjo terkenal dengan hasil tambak bandeng dan udang.'],
              ['Orang yang ahli memasak di restoran disebut', 'koki (juru masak)', 'montir', 'polisi', 'nakhoda', 'Koki menyiapkan berbagai hidangan lezat.'],
              ['Orang yang membuat baju dan seragam disebut', 'penjahit', 'tukang batu', 'nelayan', 'masinis', 'Penjahit menjahit kain menjadi pakaian.'],
              ['Orang yang memperbaiki motor atau mobil rusak disebut', 'montir', 'dokter', 'guru', 'petani', 'Montir bekerja di bengkel.'],
              ['Pengrajin tas dan sepatu kulit banyak ditemukan di', 'Tanggulangin, Sidoarjo', 'puncak gunung', 'tengah laut', 'bandara', 'Tanggulangin adalah sentra kerajinan kulit Sidoarjo.'],
              ['Orang yang menjaga dan meminjamkan buku di perpustakaan adalah', 'pustakawan', 'pilot', 'polisi', 'nelayan', 'Pustakawan menata koleksi buku perpustakaan.'],
              ['Alat yang biasa dipakai dokter untuk mendengar detak jantung adalah', 'stetoskop', 'cangkul', 'peluit', 'obeng', 'Stetoskop membantu dokter memeriksa dada pasien.'],
              ['Semua pekerjaan yang halal dan bermanfaat harus kita', 'hormati dan hargai', 'ejek', 'rendahkan', 'jauhi', 'Setiap profesi saling membutuhkan satu sama lain.'],
              ['Agar cita-citamu tercapai saat besar nanti, sekarang kamu harus', 'rajin belajar dan berdoa', 'malas membaca', 'tidur sepanjang hari', 'sering membolos', 'Rajin belajar sejak kelas 1 membuka jalan menuju cita-cita.']
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'matematika',
    nama: 'Matematika',
    namaPendek: 'Matematika',
    ikon: 'calculator',
    warna: '#d97706',
    warnaTeks: '#ffffff',
    opsional: false,
    bukuAcuan: 'Matematika untuk SD/MI Kelas I',
    tahunBuku: 2022,
    penerbit: 'Pusat Perbukuan, Kemendikbudristek',
    penulis: 'Dara Retno Wulan & Rasfaniwaty',
    urlBuku: 'https://buku.kemdikbud.go.id',
    deskripsi: 'Membilang 11–20, nilai tempat puluhan-satuan, penjumlahan & pengurangan sampai 20, panjang benda, dan diagram gambar.',
    bab: [
      {
        babNo: 5,
        judul: 'Ayo Membilang sampai dengan 20',
        ikon: 'hash',
        halamanBuku: 'hlm. 143–172',
        cp: 'Elemen Bilangan: Membilang, membaca, menulis, membandingkan, dan menentukan nilai tempat bilangan cacah sampai dengan 20.',
        verifikasi: true,
        subBab: [
          {
            subBabNo: 1,
            judul: 'Membilang dan Menulis 11–20',
            atp: 'Peserta didik dapat membilang, membaca, menulis, dan mengurutkan bilangan 11 sampai 20.',
            isMathVisual: true,
            visualMath: {
              jenis: 'hitung',
              judul: 'Visual Balok Hitung: Bilangan 12 dan 15',
              keterangan: 'Diagram balok SVG presisi (10 balok hijau = 1 puluhan, ditambah balok kuning satuan).',
              items: [
                { label: '12 = 10 + 2', nilai: 12, warna: '#16a34a' },
                { label: '15 = 10 + 5', nilai: 15, warna: '#0284c7' },
                { label: '18 = 10 + 8', nilai: 18, warna: '#d97706' }
              ]
            },
            pengertian: 'Membilang adalah menghitung banyak benda satu per satu secara urut. Setelah 10 ada bilangan 11, 12, 13, 14, 15, 16, 17, 18, 19, dan 20.',
            contoh: [
              '11 dibaca sebelas; 12 dibaca dua belas.',
              '15 dibaca lima belas; 20 dibaca dua puluh.',
              'Ibu membeli 14 kerupuk udang Sidoarjo di Pasar Porong.',
              'Urutan mundur dari 15 ke 11: 15, 14, 13, 12, 11.'
            ],
            pemantik: [
              'Berapa jumlah jari tanganmu ditambah 5 jari kaki?',
              'Bilangan apa yang berada tepat sesudah 16?'
            ],
            kosakata: [
              { istilah: 'Lambang bilangan', arti: 'Bentuk angka (contoh: 14)', contohKalimat: 'Lambang bilangan empat belas adalah 14.' },
              { istilah: 'Nama bilangan', arti: 'Tulisan huruf dari angka', contohKalimat: 'Nama bilangan 17 adalah tujuh belas.' },
              { istilah: 'Hitung maju', arti: 'Mengurutkan dari kecil ke besar', contohKalimat: '11, 12, 13, 14, 15.' }
            ],
            tabel: {
              judul: 'Lambang dan Nama Bilangan 11–20',
              headers: ['Angka', 'Dibaca', 'Angka', 'Dibaca'],
              rows: [
                ['11', 'sebelas', '16', 'enam belas'],
                ['12', 'dua belas', '17', 'tujuh belas'],
                ['13', 'tiga belas', '18', 'delapan belas'],
                ['14', 'empat belas', '19', 'sembilan belas'],
                ['15', 'lima belas', '20', 'dua puluh']
              ]
            },
            hafalkan: [
              'Urutan maju: 11, 12, 13, 14, 15, 16, 17, 18, 19, 20.',
              'Urutan mundur: 20, 19, 18, 17, 16, 15, 14, 13, 12, 11.',
              '11 dibaca sebelas (bukan satu belas).',
              '20 dibaca dua puluh.',
              'Mengelompokkan 10 benda dulu membuat kita lebih cepat menghitung.'
            ],
            tahukahKamu: 'Jumlah semua jari tangan (10) dan jari kaki (10) manusia adalah tepat 20!',
            qaPairs: [
              ['Bilangan 11 dibaca', 'sebelas', 'satu belas', 'sepuluh satu', 'dua belas', '11 dibaca sebelas.'],
              ['Lambang bilangan "empat belas" adalah', '14', '41', '15', '13', 'Empat belas ditulis angka 14.'],
              ['Bilangan 17 dibaca', 'tujuh belas', 'tujuh puluh', 'enam belas', 'delapan belas', '17 dibaca tujuh belas.'],
              ['Lambang bilangan "dua puluh" adalah', '20', '12', '21', '10', 'Dua puluh ditulis angka 20.'],
              ['Bilangan tepat sesudah 15 adalah', '16', '14', '17', '13', 'Urutan: 14, 15, 16.'],
              ['Bilangan tepat sebelum 19 adalah', '18', '20', '17', '16', 'Urutan: 17, 18, 19.'],
              ['Bilangan di antara 12 dan 14 adalah', '13', '11', '15', '16', 'Urutan: 12, 13, 14.'],
              ['Lengkapi urutan maju: 11, 12, ..., 14, 15', '13', '16', '10', '12', 'Setelah 12 adalah 13.'],
              ['Lengkapi urutan mundur: 20, 19, 18, ..., 16', '17', '15', '21', '14', 'Hitung mundur: 20, 19, 18, 17, 16.'],
              ['Manakah bilangan yang PALING BESAR?', '19', '14', '11', '17', '19 paling besar di antara 11, 14, 17, 19.'],
              ['Manakah bilangan yang PALING KECIL?', '12', '18', '15', '20', '12 paling kecil di antara 12, 15, 18, 20.'],
              ['16 ... daripada 13.', 'lebih banyak', 'lebih sedikit', 'sama banyak', 'lebih kecil', '16 > 13, jadi 16 lebih banyak dari 13.'],
              ['11 ... daripada 18.', 'lebih sedikit', 'lebih banyak', 'sama banyak', 'lebih besar', '11 < 18, jadi 11 lebih sedikit dari 18.'],
              ['Pak Rudi memanen 10 bandeng lalu 5 bandeng lagi. Totalnya', '15', '14', '16', '12', '10 + 5 = 15 ekor bandeng.'],
              ['Urutan dari terkecil: 16, 12, 19, 14 adalah', '12, 14, 16, 19', '19, 16, 14, 12', '12, 16, 14, 19', '14, 12, 16, 19', 'Dari kecil ke besar: 12, 14, 16, 19.'],
              ['Urutan dari terbesar: 13, 18, 11, 15 adalah', '18, 15, 13, 11', '11, 13, 15, 18', '18, 13, 15, 11', '15, 18, 13, 11', 'Dari besar ke kecil: 18, 15, 13, 11.'],
              ['Nama bilangan dari 18 adalah', 'delapan belas', 'delapan puluh', 'sembilan belas', 'enam belas', '18 dibaca delapan belas.'],
              ['Lambang bilangan "tiga belas" adalah', '13', '31', '12', '14', 'Tiga belas ditulis 13.'],
              ['Jumlah semua jari tangan dan jari kaki kita adalah', '20', '10', '15', '18', '10 jari tangan + 10 jari kaki = 20 jari.'],
              ['Loncat 2 maju: 12, 14, 16, ...', '18', '17', '19', '15', '16 + 2 = 18.']
            ]
          },
          {
            subBabNo: 2,
            judul: 'Nilai Tempat Puluhan dan Satuan',
            atp: 'Peserta didik dapat menentukan nilai tempat puluhan dan satuan pada bilangan 11 sampai 20.',
            isMathVisual: true,
            visualMath: {
              jenis: 'nilai-tempat',
              judul: 'Tabel Nilai Tempat Bilangan 14 dan 17',
              keterangan: 'Setiap 1 ikat berisi 10 batang (1 puluhan). Sisanya adalah satuan.',
              items: [
                { label: '14 → 1 puluhan + 4 satuan', nilai: 14, warna: '#15803d' },
                { label: '17 → 1 puluhan + 7 satuan', nilai: 17, warna: '#0284c7' },
                { label: '20 → 2 puluhan + 0 satuan', nilai: 20, warna: '#b45309' }
              ]
            },
            pengertian: 'Nilai tempat menunjukkan nilai suatu angka berdasarkan posisinya. Pada bilangan dua angka (11–20), angka di depan adalah PULUHAN dan angka di belakang adalah SATUAN.',
            contoh: [
              '13 = 1 puluhan + 3 satuan = 10 + 3.',
              '16 = 1 puluhan + 6 satuan = 10 + 6.',
              '20 = 2 puluhan + 0 satuan = 20 + 0.',
              '1 ikat isi 10 tusuk sate + 4 tusuk lepas = 14 tusuk.'
            ],
            pemantik: [
              'Pada angka 15, mana yang puluhan dan mana yang satuan?',
              'Berapa nilai angka 1 pada bilangan 18?'
            ],
            kosakata: [
              { istilah: 'Puluhan', arti: 'Kelompok yang berisi sepuluh (10)', contohKalimat: '1 puluhan nilainya 10.' },
              { istilah: 'Satuan', arti: 'Bilangan lepas 0 sampai 9', contohKalimat: 'Pada 14, satuannya adalah 4.' },
              { istilah: 'Nilai tempat', arti: 'Kedudukan angka pada bilangan', contohKalimat: 'Puluhan ada di kiri, satuan di kanan.' }
            ],
            tabel: {
              judul: 'Contoh Nilai Tempat 11–20',
              headers: ['Bilangan', 'Puluhan', 'Satuan', 'Bentuk Panjang'],
              rows: [
                ['12', '1 (nilai 10)', '2 (nilai 2)', '10 + 2'],
                ['15', '1 (nilai 10)', '5 (nilai 5)', '10 + 5'],
                ['19', '1 (nilai 10)', '9 (nilai 9)', '10 + 9'],
                ['20', '2 (nilai 20)', '0 (nilai 0)', '20 + 0']
              ]
            },
            hafalkan: [
              'Angka di sebelah kiri (depan) adalah puluhan.',
              'Angka di sebelah kanan (belakang) adalah satuan.',
              '1 puluhan nilainya 10; 2 puluhan nilainya 20.',
              '14 = 1 puluhan + 4 satuan = 10 + 4.',
              '10 + 0 = 10; 20 + 0 = 20.'
            ],
            tahukahKamu: 'Angka 0 pada 20 sangat penting! Tanpa 0 di tempat satuan, 20 akan terbaca 2 saja.',
            qaPairs: [
              ['Pada bilangan 14, angka yang menempati puluhan adalah', '1', '4', '0', '5', 'Angka di depan (1) adalah puluhan.'],
              ['Pada bilangan 14, angka yang menempati satuan adalah', '4', '1', '10', '0', 'Angka di belakang (4) adalah satuan.'],
              ['1 puluhan + 6 satuan =', '16', '61', '7', '15', '10 + 6 = 16.'],
              ['1 puluhan + 9 satuan =', '19', '10', '91', '18', '10 + 9 = 19.'],
              ['2 puluhan + 0 satuan =', '20', '2', '12', '10', '2 puluhan nilainya 20.'],
              ['Nilai angka 1 pada bilangan 17 adalah', '10', '1', '7', '17', 'Karena 1 di tempat puluhan, nilainya 10.'],
              ['Nilai angka 7 pada bilangan 17 adalah', '7', '70', '10', '1', 'Karena 7 di tempat satuan, nilainya 7.'],
              ['Bentuk panjang dari 13 adalah', '10 + 3', '1 + 3', '30 + 1', '10 + 13', '13 = 10 + 3.'],
              ['Bentuk panjang dari 18 adalah', '10 + 8', '1 + 8', '80 + 1', '8 + 8', '18 = 10 + 8.'],
              ['10 + 5 =', '15', '51', '105', '6', '1 puluhan (10) + 5 satuan = 15.'],
              ['Pada bilangan 11, angka 1 di belakang nilainya', '1', '10', '11', '2', 'Angka di belakang adalah satuan (nilainya 1).'],
              ['Pada bilangan 20, angka puluhannya adalah', '2', '0', '1', '20', '2 di depan menempati puluhan.'],
              ['Pada bilangan 20, angka satuannya adalah', '0', '2', '10', '1', '0 di belakang menempati satuan.'],
              ['1 ikat isi 10 pensil + 2 pensil lepas berjumlah', '12', '21', '3', '10', '10 + 2 = 12 pensil.'],
              ['1 kotak isi 10 kue lumpur Sidoarjo + 8 kue lepas =', '18', '81', '9', '16', '10 + 8 = 18 kue lumpur.'],
              ['Bilangan yang memiliki 1 puluhan dan 0 satuan adalah', '10', '1', '20', '11', '10 + 0 = 10.'],
              ['Bilangan yang memiliki 1 puluhan dan 5 satuan adalah', '15', '51', '6', '14', '10 + 5 = 15.'],
              ['10 + ... = 19. Angka yang tepat adalah', '9', '1', '10', '8', '10 + 9 = 19.'],
              ['Nilai tempat angka 2 pada bilangan 12 adalah', 'satuan', 'puluhan', 'ratusan', 'nol', 'Pada 12, angka 2 ada di belakang (satuan).'],
              ['Nilai angka 2 pada bilangan 20 adalah', '20', '2', '10', '0', '2 di tempat puluhan nilainya 20.']
            ]
          }
        ]
      },
      {
        babNo: 6,
        judul: 'Penjumlahan dan Pengurangan sampai 20',
        ikon: 'plus',
        halamanBuku: 'hlm. 173–204',
        cp: 'Elemen Bilangan: Melakukan operasi penjumlahan dan pengurangan bilangan cacah sampai dengan 20 serta menyelesaikan soal cerita.',
        verifikasi: true,
        subBab: [
          {
            subBabNo: 1,
            judul: 'Penjumlahan sampai dengan 20',
            atp: 'Peserta didik dapat menghitung hasil penjumlahan bilangan sampai 20 dengan tepat.',
            isMathVisual: true,
            visualMath: {
              jenis: 'hitung',
              judul: 'Strategi Membuat 10: 8 + 5 = 13',
              keterangan: 'Ambil 2 dari 5 agar 8 menjadi 10. Lalu 10 + 3 = 13!',
              items: [
                { label: '8 + 2 = 10', nilai: 10, warna: '#16a34a' },
                { label: 'Sisa 3', nilai: 3, warna: '#f59e0b' },
                { label: 'Total = 13', nilai: 13, warna: '#0284c7' }
              ]
            },
            pengertian: 'Penjumlahan adalah menggabungkan dua kelompok benda sehingga jumlahnya bertambah banyak. Tandanya adalah tambah (+).',
            contoh: [
              '12 + 3 = 15 (hitung maju dari 12: 13, 14, 15).',
              '8 + 5 = 13 (8 + 2 = 10, lalu 10 + 3 = 13).',
              '9 + 7 = 16 (9 + 1 = 10, lalu 10 + 6 = 16).',
              'Di Pasar Porong, ibu membeli 7 mangga dan 6 jeruk. Total 13 buah.'
            ],
            pemantik: [
              'Jika kamu punya 9 kelereng lalu diberi 4 kelereng, jadi berapa?',
              'Lebih mudah mana menghitung 10 + 4 atau 8 + 6?'
            ],
            kosakata: [
              { istilah: 'Tambah (+)', arti: 'Tanda operasi penjumlahan', contohKalimat: '7 + 5 dibaca tujuh tambah lima.' },
              { istilah: 'Sama dengan (=)', arti: 'Menunjukkan hasil hitungan', contohKalimat: '7 + 5 = 12.' },
              { istilah: 'Jumlah', arti: 'Hasil dari penjumlahan', contohKalimat: 'Jumlah seluruh apel ada 14.' }
            ],
            tabel: {
              judul: 'Pasangan Bilangan Menjadi 10 (Wajib Hafal)',
              headers: ['Pasangan', 'Hasil'],
              rows: [
                ['1 + 9  atau  9 + 1', '10'],
                ['2 + 8  atau  8 + 2', '10'],
                ['3 + 7  atau  7 + 3', '10'],
                ['4 + 6  atau  6 + 4', '10'],
                ['5 + 5', '10']
              ]
            },
            hafalkan: [
              'Penjumlahan berarti menggabungkan (makin banyak). Tandanya (+).',
              'Hafalkan pasangan 10: 1+9, 2+8, 3+7, 4+6, 5+5.',
              'Hitung maju dari angka yang lebih besar agar lebih cepat.',
              'Urutan penjumlahan boleh ditukar: 7 + 5 = 5 + 7 = 12.',
              'Bilangan ditambah 0 hasilnya tetap bilangan itu sendiri.'
            ],
            tahukahKamu: 'Strategi "genapkan ke 10" membuat anak kelas 1 bisa menghitung 8 + 7 = 15 tanpa kehabisan jari!',
            qaPairs: [
              ['Hasil dari 10 + 4 adalah', '14', '13', '15', '12', '10 + 4 = 14.'],
              ['Hasil dari 11 + 3 adalah', '14', '13', '15', '12', 'Hitung maju 3 dari 11: 12, 13, 14.'],
              ['Hasil dari 12 + 5 adalah', '17', '16', '18', '15', '12 + 5 = 17.'],
              ['Hasil dari 8 + 4 adalah', '12', '11', '13', '10', '8 + 2 = 10, lalu 10 + 2 = 12.'],
              ['Hasil dari 9 + 3 adalah', '12', '11', '13', '14', '9 + 1 = 10, lalu 10 + 2 = 12.'],
              ['Hasil dari 7 + 6 adalah', '13', '12', '14', '11', '7 + 3 = 10, lalu 10 + 3 = 13.'],
              ['Hasil dari 8 + 7 adalah', '15', '14', '16', '13', '8 + 2 = 10, lalu 10 + 5 = 15.'],
              ['Hasil dari 9 + 6 adalah', '15', '14', '16', '17', '9 + 1 = 10, lalu 10 + 5 = 15.'],
              ['Hasil dari 9 + 9 adalah', '18', '17', '19', '16', '9 + 9 = 18.'],
              ['Hasil dari 10 + 10 adalah', '20', '10', '19', '18', '10 + 10 = 20.'],
              ['Hasil dari 13 + 6 adalah', '19', '18', '20', '17', '13 + 6 = 19.'],
              ['Hasil dari 14 + 0 adalah', '14', '0', '15', '13', 'Semua bilangan ditambah 0 tetap bilangan itu sendiri.'],
              ['Hasil dari 6 + 6 adalah', '12', '10', '14', '11', '6 + 6 = 12.'],
              ['Hasil dari 7 + 8 adalah', '15', '14', '16', '13', '7 + 8 = 15.'],
              ['Hasil dari 15 + 4 adalah', '19', '18', '20', '17', '15 + 4 = 19.'],
              ['Dika punya 9 buku. Ibu membelikan 5 buku lagi. Total buku Dika adalah', '14', '13', '15', '12', '9 + 5 = 14 buku.'],
              ['Di tambak Porong ada 8 bandeng besar dan 8 bandeng kecil. Jumlahnya', '16', '14', '18', '15', '8 + 8 = 16 ekor bandeng.'],
              ['Ani membeli 7 kue lumpur dan 4 onde-onde. Seluruh kuenya ada', '11', '10', '12', '13', '7 + 4 = 11 kue.'],
              ['9 + ... = 14. Bilangan yang tepat adalah', '5', '4', '6', '3', '9 + 5 = 14.'],
              ['Hasil 5 + 9 sama dengan hasil dari', '9 + 5', '9 - 5', '5 + 5', '9 + 9', '5 + 9 = 14 dan 9 + 5 = 14 (sifat pertukaran).']
            ]
          },
          {
            subBabNo: 2,
            judul: 'Pengurangan sampai dengan 20',
            atp: 'Peserta didik dapat menghitung hasil pengurangan bilangan sampai 20 dengan tepat.',
            isMathVisual: true,
            visualMath: {
              jenis: 'hitung',
              judul: 'Visual Pengurangan: 15 − 4 = 11',
              keterangan: 'Kurangi bagian satuannya dulu: 5 − 4 = 1. Lalu 10 + 1 = 11.',
              items: [
                { label: 'Awal: 15', nilai: 15, warna: '#0284c7' },
                { label: 'Diambil: 4', nilai: 4, warna: '#dc2626' },
                { label: 'Sisa: 11', nilai: 11, warna: '#16a34a' }
              ]
            },
            pengertian: 'Pengurangan adalah mengambil sebagian benda dari kelompoknya sehingga jumlahnya berkurang (menjadi sisa). Tandanya adalah kurang (−).',
            contoh: [
              '15 − 3 = 12 (hitung mundur: 14, 13, 12).',
              '18 − 5 = 13 (8 − 5 = 3, jadi 10 + 3 = 13).',
              '13 − 6 = 7 (13 − 3 = 10, lalu 10 − 3 = 7).',
              'Ibu punya 16 kerupuk udang, dimakan 4. Sisanya 12 kerupuk.'
            ],
            pemantik: [
              'Jika ada 12 pisang lalu dimakan 2, tinggal berapa sisanya?',
              'Tanda apa yang dipakai untuk pengurangan?'
            ],
            kosakata: [
              { istilah: 'Kurang (−)', arti: 'Tanda operasi pengurangan', contohKalimat: '15 − 4 dibaca lima belas kurang empat.' },
              { istilah: 'Sisa', arti: 'Jumlah yang tertinggal setelah diambil', contohKalimat: 'Sisa kue di piring ada 6.' },
              { istilah: 'Selisih', arti: 'Beda banyak dua bilangan', contohKalimat: 'Selisih 14 dan 10 adalah 4.' }
            ],
            tabel: {
              judul: 'Contoh Cara Cepat Pengurangan',
              headers: ['Soal', 'Langkah Mudah', 'Hasil'],
              rows: [
                ['17 − 4', '7 − 4 = 3 → 10 + 3', '13'],
                ['19 − 6', '9 − 6 = 3 → 10 + 3', '13'],
                ['14 − 4', '4 − 4 = 0 → 10 + 0', '10'],
                ['12 − 5', '12 − 2 = 10 → 10 − 3', '7']
              ]
            },
            hafalkan: [
              'Pengurangan berarti mengambil/berkurang. Tandanya (−).',
              'Kata kunci soal cerita kurang: dimakan, pecah, diberikan, hilang, sisa, selisih.',
              'Bilangan dikurangi 0 hasilnya tetap bilangan itu sendiri.',
              'Bilangan dikurangi bilangan itu sendiri hasilnya 0.',
              'Pengurangan dapat dicek dengan penjumlahan: 15 − 4 = 11 karena 11 + 4 = 15.'
            ],
            tahukahKamu: 'Kamu bisa memeriksa jawaban pengurangan dengan menjumlahkan kembali hasilnya!',
            qaPairs: [
              ['Hasil dari 15 − 2 adalah', '13', '12', '14', '17', 'Hitung mundur 2 dari 15: 14, 13.'],
              ['Hasil dari 16 − 4 adalah', '12', '11', '13', '14', '6 − 4 = 2, maka 16 − 4 = 12.'],
              ['Hasil dari 18 − 5 adalah', '13', '12', '14', '15', '8 − 5 = 3, maka 18 − 5 = 13.'],
              ['Hasil dari 14 − 4 adalah', '10', '11', '9', '12', '14 − 4 = 10.'],
              ['Hasil dari 19 − 7 adalah', '12', '11', '13', '14', '9 − 7 = 2, maka 19 − 7 = 12.'],
              ['Hasil dari 20 − 5 adalah', '15', '14', '16', '10', '20 − 5 = 15.'],
              ['Hasil dari 12 − 5 adalah', '7', '6', '8', '9', '12 − 2 = 10, lalu 10 − 3 = 7.'],
              ['Hasil dari 13 − 6 adalah', '7', '6', '8', '5', '13 − 3 = 10, lalu 10 − 3 = 7.'],
              ['Hasil dari 11 − 4 adalah', '7', '6', '8', '9', '11 − 4 = 7 (cek: 7 + 4 = 11).'],
              ['Hasil dari 15 − 8 adalah', '7', '6', '8', '9', '15 − 8 = 7 (cek: 7 + 8 = 15).'],
              ['Hasil dari 14 − 6 adalah', '8', '7', '9', '6', '14 − 6 = 8 (cek: 8 + 6 = 14).'],
              ['Hasil dari 17 − 9 adalah', '8', '7', '9', '6', '17 − 9 = 8 (cek: 8 + 9 = 17).'],
              ['Hasil dari 16 − 0 adalah', '16', '0', '15', '17', 'Dikurangi 0 nilainya tetap.'],
              ['Hasil dari 13 − 13 adalah', '0', '1', '13', '26', 'Bilangan dikurangi dirinya sendiri hasilnya 0.'],
              ['Hasil dari 20 − 10 adalah', '10', '5', '15', '0', '20 − 10 = 10.'],
              ['Ibu goreng 15 bandeng. Dimakan keluarga 6 ekor. Sisanya', '9', '8', '10', '7', '15 − 6 = 9 ekor bandeng.'],
              ['Bimo punya 18 kelereng. Diberikan ke adik 7 kelereng. Sisanya', '11', '10', '12', '9', '18 − 7 = 11 kelereng.'],
              ['Ada 14 balon. Meletus 5 balon. Balon yang masih utuh ada', '9', '8', '10', '7', '14 − 5 = 9 balon.'],
              ['Selisih antara 17 dan 12 adalah', '5', '4', '6', '3', '17 − 12 = 5.'],
              ['16 − ... = 10. Angka yang tepat adalah', '6', '5', '7', '4', '16 − 6 = 10.']
            ]
          }
        ]
      },
      {
        babNo: 7,
        judul: 'Mengukur Panjang Benda',
        ikon: 'ruler',
        halamanBuku: 'hlm. 205–224',
        cp: 'Elemen Pengukuran: Membandingkan panjang, tinggi, dan mengukur panjang benda menggunakan satuan tidak baku.',
        verifikasi: true,
        subBab: [
          {
            subBabNo: 1,
            judul: 'Membandingkan Panjang dan Tinggi',
            atp: 'Peserta didik dapat membandingkan benda menggunakan istilah lebih panjang, lebih pendek, lebih tinggi, dan sama panjang.',
            isMathVisual: true,
            visualMath: {
              jenis: 'ukur',
              judul: 'Perbandingan Panjang Benda Sekolah',
              keterangan: 'Semua benda disejajarkan dari garis pangkal kiri (0) agar perbandingan adil.',
              items: [
                { label: 'Penggaris kayu', nilai: 16, warna: '#d97706' },
                { label: 'Pensil warna', nilai: 11, warna: '#0284c7' },
                { label: 'Penghapus', nilai: 4, warna: '#16a34a' }
              ]
            },
            pengertian: 'Membandingkan panjang berarti melihat benda mana yang lebih panjang, lebih pendek, lebih tinggi, lebih rendah, atau sama panjang.',
            contoh: [
              'Penggaris lebih panjang daripada penghapus.',
              'Penghapus lebih pendek daripada pensil.',
              'Pohon mangga lebih tinggi daripada bunga mawar.',
              'Candi Pari lebih tinggi daripada anak kelas 1.'
            ],
            pemantik: [
              'Mana yang lebih panjang: sapu atau pensil?',
              'Mengapa ujung benda harus sejajar saat dibandingkan?'
            ],
            kosakata: [
              { istilah: 'Lebih panjang', arti: 'Ukuran memanjang lebih besar', contohKalimat: 'Tali A lebih panjang dari tali B.' },
              { istilah: 'Lebih pendek', arti: 'Ukuran memanjang lebih kecil', contohKalimat: 'Krayon lebih pendek dari penggaris.' },
              { istilah: 'Sejajar', arti: 'Lurus tepat di garis awal yang sama', contohKalimat: 'Sejajarkan ujung pensil saat membandingkan.' }
            ],
            tabel: {
              judul: 'Kata Pembanding Ukuran',
              headers: ['Posisi Benda', 'Kata yang Dipakai'],
              rows: [
                ['Mendatar (tidur)', 'lebih panjang, lebih pendek, paling panjang, paling pendek'],
                ['Tegak (berdiri)', 'lebih tinggi, lebih rendah, paling tinggi, paling pendek'],
                ['Sama ukurannya', 'sama panjang / sama tinggi']
              ]
            },
            hafalkan: [
              'Benda mendatar dibandingkan dengan kata panjang dan pendek.',
              'Benda tegak/berdiri dibandingkan dengan kata tinggi dan rendah.',
              'Saat membandingkan dua benda, ujung pangkalnya harus sejajar.',
              'Jika ukurannya tepat sama, disebut sama panjang atau sama tinggi.',
              'Kita bisa mengurutkan 3 benda dari terpendek ke terpanjang.'
            ],
            tahukahKamu: 'Tinggi badanmu di kelas 1 akan terus bertambah setiap tahun karena kamu rajin makan bergizi dan berolahraga!',
            qaPairs: [
              ['Sapu lidi ... daripada sendok makan.', 'lebih panjang', 'lebih pendek', 'sama panjang', 'lebih kecil', 'Sapu jauh lebih panjang daripada sendok.'],
              ['Penghapus ... daripada penggaris panjang.', 'lebih pendek', 'lebih panjang', 'sama panjang', 'lebih tinggi', 'Penghapus ukurannya pendek.'],
              ['Pohon kelapa ... daripada rumput.', 'lebih tinggi', 'lebih pendek', 'lebih rendah', 'sama tinggi', 'Pohon kelapa menjulang tinggi.'],
              ['Lawan kata dari "panjang" adalah', 'pendek', 'tinggi', 'lebar', 'besar', 'Panjang berlawanan dengan pendek.'],
              ['Lawan kata dari "tinggi" adalah', 'rendah atau pendek', 'panjang', 'jauh', 'luas', 'Tinggi berlawanan dengan rendah/pendek.'],
              ['Agar perbandingan panjang 2 pensil benar, ujung bawahnya harus', 'sejajar di satu garis', 'dilempar dulu', 'berjauhan', 'dimiringkan', 'Pangkal sejajar memastikan perbandingan tepat.'],
              ['Hewan yang lehernya paling tinggi di kebun binatang adalah', 'jerapah', 'kelinci', 'kucing', 'bebek', 'Jerapah memiliki leher sangat tinggi.'],
              ['Meja guru 8 jengkal, meja siswa 5 jengkal. Meja guru', 'lebih panjang', 'lebih pendek', 'sama panjang', 'paling kecil', '8 lebih besar daripada 5.'],
              ['Pita Ani 4 klip, pita Sinta 4 klip. Pita mereka', 'sama panjang', 'berbeda jauh', 'lebih pendek', 'lebih panjang', '4 sama dengan 4.'],
              ['Urutkan dari terpendek: (1) krayon, (2) sapu, (3) penghapus', '3 - 1 - 2', '2 - 1 - 3', '1 - 2 - 3', '3 - 2 - 1', 'Penghapus terpendek, lalu krayon, lalu sapu.'],
              ['Urutkan dari tertinggi: (1) kursi, (2) pohon mangga, (3) gelas', '2 - 1 - 3', '3 - 1 - 2', '1 - 2 - 3', '2 - 3 - 1', 'Pohon mangga paling tinggi, gelas paling rendah.'],
              ['Bus antar kota ... daripada sepeda anak.', 'lebih panjang', 'lebih pendek', 'sama panjang', 'lebih mungil', 'Bus ukurannya jauh lebih panjang.'],
              ['Jari tangan yang paling panjang adalah jari', 'tengah', 'kelingking', 'ibu jari', 'semua sama', 'Jari tengah adalah jari terpanjang.'],
              ['Jari tangan yang paling pendek adalah jari', 'kelingking', 'tengah', 'telunjuk', 'manis', 'Jari kelingking paling kecil dan pendek.'],
              ['Pensil A = 7 klip, Pensil B = 9 klip, Pensil C = 5 klip. Yang paling panjang adalah', 'Pensil B', 'Pensil A', 'Pensil C', 'semua sama', '9 paling besar di antara 5, 7, 9.'],
              ['Dari soal sebelumnya (A=7, B=9, C=5), yang paling pendek adalah', 'Pensil C', 'Pensil A', 'Pensil B', 'A dan B', '5 paling kecil di antara 5, 7, 9.'],
              ['Tali merah lebih panjang dari tali biru. Artinya tali biru ... dari tali merah.', 'lebih pendek', 'lebih panjang', 'sama panjang', 'lebih tebal', 'Jika A lebih panjang dari B, maka B lebih pendek dari A.'],
              ['Candi Pari di Porong ... daripada sepeda motor.', 'lebih tinggi', 'lebih rendah', 'lebih pendek', 'sama tinggi', 'Bangunan candi tinggi menjulang.'],
              ['Rumah tingkat dua ... daripada rumah tingkat satu.', 'lebih tinggi', 'lebih rendah', 'sama rendah', 'lebih sempit', 'Dua lantai lebih tinggi dari satu lantai.'],
              ['Mengukur tinggi badan anak sebaiknya dalam posisi', 'berdiri tegak', 'duduk santai', 'tiduran melengkung', 'jongkok', 'Berdiri tegak menghasilkan ukuran tinggi yang benar.']
            ]
          },
          {
            subBabNo: 2,
            judul: 'Mengukur dengan Satuan Tidak Baku',
            atp: 'Peserta didik dapat mengukur panjang benda memakai jengkal, depa, langkah, hasta, klip kertas, atau stik es krim.',
            isMathVisual: true,
            visualMath: {
              jenis: 'ukur',
              judul: 'Mengukur Pakai Satuan Tidak Baku (Klip & Jengkal)',
              keterangan: 'Panjang buku tulis = 6 klip kertas; panjang meja belajar = 5 jengkal.',
              items: [
                { label: 'Buku tulis (klip)', nilai: 6, warna: '#0284c7' },
                { label: 'Kotak pensil (klip)', nilai: 5, warna: '#16a34a' },
                { label: 'Meja belajar (jengkal)', nilai: 8, warna: '#d97706' }
              ]
            },
            pengertian: 'Satuan tidak baku adalah alat ukur sederhana dari anggota tubuh atau benda sekitar (seperti jengkal, depa, langkah, klip kertas, dan korek api).',
            contoh: [
              'Jengkal: rentangan ujung ibu jari sampai jari kelingking.',
              'Depa: rentangan kedua tangan ke samping kiri dan kanan.',
              'Langkah: jarak langkah kaki saat berjalan biasa.',
              'Mengukur panjang buku dengan deretan klip kertas atau stik es krim.'
            ],
            pemantik: [
              'Berapa jengkal panjang meja belajarmu?',
              'Apakah jengkalmu sama panjang dengan jengkal ayah?'
            ],
            kosakata: [
              { istilah: 'Jengkal', arti: 'Jarak ujung jempol ke kelingking terbuka', contohKalimat: 'Panjang meja ada 6 jengkal.' },
              { istilah: 'Depa', arti: 'Rentangan kedua tangan dari ujung jari kiri ke kanan', contohKalimat: 'Papan tulis sepanjang 2 depa.' },
              { istilah: 'Hasta', arti: 'Jarak dari siku sampai ujung jari tengah', contohKalimat: 'Meja guru panjangnya 3 hasta.' },
              { istilah: 'Langkah', arti: 'Jarak antara dua kaki saat melangkah', contohKalimat: 'Lebar kelas ada 12 langkah.' }
            ],
            tabel: {
              judul: 'Alat Ukur Tidak Baku dan Kegunaannya',
              headers: ['Alat Ukur', 'Cocok untuk Mengukur'],
              rows: [
                ['Klip kertas / korek api', 'Benda kecil: pensil, penghapus, buku'],
                ['Jengkal / stik es krim', 'Benda sedang: meja, tas, kursi'],
                ['Depa / hasta', 'Papan tulis, pintu, lemari'],
                ['Langkah kaki', 'Panjang ruang kelas atau halaman']
              ]
            },
            hafalkan: [
              'Satuan tidak baku dari tubuh: jengkal, depa, hasta, langkah, telapak kaki.',
              'Satuan tidak baku dari benda: klip kertas, korek api, stik es krim.',
              'Jengkal = ujung jempol sampai kelingking.',
              'Depa = rentangan kedua lengan kiri dan kanan.',
              'Hasil ukur tidak baku bisa berbeda tiap orang karena ukuran tangan berbeda.'
            ],
            tahukahKamu: 'Saat mengukur dengan klip kertas, semua klip harus sama besar dan diletakkan lurus rapat tanpa celah!',
            qaPairs: [
              ['Rentangan jari dari ujung ibu jari ke ujung kelingking disebut', 'jengkal', 'depa', 'langkah', 'hasta', 'Jengkal memakai satu telapak tangan terbuka lebar.'],
              ['Rentangan kedua tangan dari ujung jari kanan ke kiri disebut', 'depa', 'jengkal', 'langkah', 'klip', 'Depa cocok untuk mengukur benda panjang seperti papan tulis.'],
              ['Jarak dari siku sampai ujung jari tengah disebut', 'hasta', 'jengkal', 'depa', 'langkah', 'Hasta menggunakan panjang lengan bawah.'],
              ['Alat ukur tidak baku yang cocok untuk mengukur panjang lapangan adalah', 'langkah kaki', 'klip kertas', 'penghapus kecil', 'batang korek api', 'Langkah kaki lebih cepat untuk area luas.'],
              ['Alat ukur tidak baku yang cocok untuk mengukur pensil adalah', 'klip kertas', 'depa', 'langkah kaki', 'tali tambang', 'Klip kertas pas untuk benda kecil.'],
              ['Yang termasuk satuan tidak baku dari benda sekitar adalah', 'stik es krim dan klip kertas', 'meteran besi', 'timbangan kue', 'jam dinding', 'Stik es krim dan klip adalah satuan panjang tidak baku.'],
              ['Mengapa hasil ukur jengkal ayah dan anak berbeda?', 'ukuran tangan ayah lebih besar', 'mejanya berubah', 'salah mata', 'karena hari hujan', 'Ukuran anggota tubuh tiap orang berbeda.'],
              ['Meja = 5 jengkal ayah. Jika diukur jengkal anak kelas 1, jumlahnya akan', 'lebih banyak dari 5', 'lebih sedikit', 'nol', 'sama persis 1', 'Karena jengkal anak lebih pendek, butuh lebih banyak jengkal.'],
              ['Saat menyusun batang korek api untuk mengukur buku, susunannya harus', 'lurus dan rapat tanpa celah', 'berjauhan', 'ditumpuk ke atas', 'miring-miring', 'Rapat dan lurus agar hasilnya akurat.'],
              ['Panjang buku A = 8 klip, buku B = 6 klip. Selisih panjangnya adalah', '2 klip', '14 klip', '4 klip', '1 klip', '8 − 6 = 2 klip.'],
              ['Pensil Rina = 5 korek api. Pensil Budi = 4 korek api. Jika disambung panjangnya', '9 korek api', '1 korek api', '10 korek api', '8 korek api', '5 + 4 = 9 korek api.'],
              ['Kotak pensil diukur dengan stik es krim, hasilnya 2 stik. Ini menggunakan satuan', 'tidak baku', 'waktu', 'berat', 'uang', 'Stik es krim adalah satuan panjang tidak baku.'],
              ['Panjang ruang kelas 1 di SD Porong paling pas diukur memakai', 'langkah kaki', 'korek api', 'penghapus', 'klip', 'Langkah kaki praktis mengukur panjang ruangan.'],
              ['Benda yang dipakai mengukur harus berukuran', 'sama besar semua', 'beda-beda', 'patah-patah', 'acak', 'Ukuran satuan harus seragam agar pengukuran benar.'],
              ['Jarak antara dua tapak kaki saat berjalan disebut', 'langkah', 'depa', 'jengkal', 'hasta', 'Langkah dipakai mengukur jarak di lantai/tanah.'],
              ['Jika papan tulis panjangnya 3 depa dan meja 1 depa, maka papan tulis', 'lebih panjang 2 depa', 'lebih pendek', 'sama panjang', '4 depa lebih pendek', '3 − 1 = 2 depa lebih panjang.'],
              ['Yang BUKAN alat ukur panjang tidak baku adalah', 'jam dinding', 'jengkal', 'depa', 'langkah', 'Jam dinding adalah alat ukur waktu, bukan panjang.'],
              ['Telapak kaki bisa dipakai untuk mengukur panjang', 'karpet atau lantai', 'pensil', 'penghapus', 'kancing baju', 'Telapak kaki pas untuk lantai/karpet.'],
              ['Panjang pita merah 10 klip, pita kuning 7 klip. Pita yang lebih pendek adalah', 'pita kuning', 'pita merah', 'sama saja', 'tidak ada', '7 lebih kecil daripada 10.'],
              ['Panjang pita merah 10 klip, pita kuning 7 klip. Jumlah panjang keduanya adalah', '17 klip', '3 klip', '16 klip', '18 klip', '10 + 7 = 17 klip.']
            ]
          }
        ]
      },
      {
        babNo: 8,
        judul: 'Mengenal Diagram',
        ikon: 'barChart',
        halamanBuku: 'hlm. 225–244',
        cp: 'Elemen Analisis Data: Mengelompokkan benda, menyajikan, dan membaca data sederhana menggunakan daftar dan diagram gambar (piktogram).',
        verifikasi: true,
        subBab: [
          {
            subBabNo: 1,
            judul: 'Mengelompokkan Benda dan Data',
            atp: 'Peserta didik dapat mengelompokkan benda menurut jenis, warna, atau bentuk lalu menghitung banyaknya.',
            isMathVisual: true,
            visualMath: {
              jenis: 'diagram',
              judul: 'Pengelompokan Buah di Keranjang Ibu',
              keterangan: 'Setiap 1 kotak mewakili 1 buah.',
              items: [
                { label: 'Mangga', nilai: 6, warna: '#f59e0b' },
                { label: 'Apel', nilai: 4, warna: '#dc2626' },
                { label: 'Pisang', nilai: 7, warna: '#eab308' }
              ]
            },
            pengertian: 'Mengelompokkan benda berarti memisahkan benda yang sama (jenis, warna, atau bentuk) ke dalam satu kelompok agar mudah dihitung.',
            contoh: [
              'Memisahkan kelereng merah, biru, dan hijau.',
              'Mengelompokkan buah mangga, pisang, dan jeruk dari Pasar Porong.',
              'Menghitung banyak buku, pensil, dan penghapus di dalam tas.',
              'Mencatat jumlah siswa laki-laki dan perempuan di kelas 1.'
            ],
            pemantik: [
              'Bagaimana caramu merapikan mainan yang tercampur?',
              'Lebih mudah mana menghitung buah yang tercampur atau yang sudah dikelompokkan?'
            ],
            kosakata: [
              { istilah: 'Data', arti: 'Catatan informasi atau hasil hitungan', contohKalimat: 'Data buah kesukaan siswa kelas 1.' },
              { istilah: 'Kelompok', arti: 'Kumpulan benda yang sejenis', contohKalimat: 'Kelompokkan pensil berdasarkan warna.' },
              { istilah: 'Tabel', arti: 'Daftar data dalam baris dan kolom', contohKalimat: 'Tabel memudahkan kita membaca angka.' }
            ],
            tabel: {
              judul: 'Contoh Tabel Data Jajanan Khas di Meja',
              headers: ['Nama Jajanan', 'Banyaknya'],
              rows: [
                ['Kue lumpur', '8 buah'],
                ['Onde-onde', '5 buah'],
                ['Klepon', '10 buah']
              ]
            },
            hafalkan: [
              'Mengelompokkan benda bisa berdasarkan jenis, warna, bentuk, atau ukuran.',
              'Data adalah catatan hasil pengamatan atau hitungan.',
              'Setelah dikelompokkan, hitung setiap kelompok dengan teliti.',
              'Data dapat ditulis rapi dalam bentuk daftar atau tabel.',
              'Mengelompokkan benda membuat data lebih cepat dibaca.'
            ],
            tahukahKamu: 'Di perpustakaan sekolah, buku juga dikelompokkan berdasarkan jenisnya agar siswa mudah mencari buku cerita!',
            qaPairs: [
              ['Memisahkan benda yang sama ke satu kumpulan disebut', 'mengelompokkan', 'mengacak', 'membuang', 'menghilangkan', 'Mengelompokkan merapikan benda sejenis.'],
              ['Catatan informasi berupa hasil hitungan disebut', 'data', 'lagu', 'puisi', 'lukisan', 'Data berisi fakta atau jumlah benda.'],
              ['Agar mudah dihitung, mainan yang tercampur sebaiknya', 'dikelompokkan dulu', 'dilempar ke lantai', 'disembunyikan', 'dibiarkan acak', 'Benda sejenis lebih mudah dan teliti dihitung.'],
              ['Kelereng merah, biru, dan kuning dikelompokkan berdasarkan', 'warna', 'rasa', 'bau', 'suara', 'Merah, biru, kuning adalah perbedaan warna.'],
              ['Bola, kotak tisu, dan topi kerucut dikelompokkan berdasarkan', 'bentuk', 'rasa', 'harga', 'suara', 'Bola bulat, kotak segi empat, topi kerucut.'],
              ['Data: 6 mangga, 4 apel, 7 pisang. Buah yang PALING BANYAK adalah', 'pisang', 'mangga', 'apel', 'sama semua', '7 paling besar dari 4, 6, 7.'],
              ['Data: 6 mangga, 4 apel, 7 pisang. Buah yang PALING SEDIKIT adalah', 'apel', 'mangga', 'pisang', 'semua sama', '4 paling kecil dari 4, 6, 7.'],
              ['Data: 6 mangga, 4 apel, 7 pisang. Jumlah seluruh buah adalah', '17', '15', '16', '18', '6 + 4 + 7 = 17 buah.'],
              ['Data: 8 kue lumpur, 5 onde-onde, 10 klepon. Yang paling banyak adalah', 'klepon', 'kue lumpur', 'onde-onde', 'semua sama', '10 paling besar.'],
              ['Data: 8 kue lumpur, 5 onde-onde. Selisih banyaknya adalah', '3', '13', '2', '4', '8 − 5 = 3 buah.'],
              ['Data: 8 kue lumpur, 5 onde-onde. Jumlah keduanya adalah', '13', '3', '12', '14', '8 + 5 = 13 buah.'],
              ['Di tas Ani ada 5 buku, 3 pensil, dan 2 penghapus. Total semua benda', '10', '8', '9', '11', '5 + 3 + 2 = 10 benda.'],
              ['Daftar yang disusun dengan baris dan kolom disebut', 'tabel', 'lingkaran', 'segitiga', 'garis lurus', 'Tabel membuat data sangat rapi.'],
              ['Ayam, bebek, dan burung dapat dimasukkan dalam kelompok hewan', 'berkaki dua (unggas)', 'hidup di laut', 'berkaki empat', 'bertaring panjang', 'Ayam, bebek, dan burung sama-sama berkaki dua.'],
              ['Sapi, kambing, dan kucing dapat dikelompokkan sebagai hewan', 'berkaki empat', 'bersayap', 'bersirip', 'tanpa kaki', 'Ketiganya berkaki empat.'],
              ['Ikan bandeng, udang, dan lele adalah kelompok hewan', 'hidup di air', 'terbang di langit', 'di atas pohon', 'di padang pasir', 'Semuanya hidup di air.'],
              ['Sendok, garpu, dan piring dikelompokkan sebagai alat', 'makan', 'tulis', 'olahraga', 'kebersihan', 'Ketiganya dipakai saat makan.'],
              ['Sapu, pengki, dan kemoceng adalah kelompok alat', 'kebersihan', 'musik', 'makan', 'tulis', 'Ketiganya alat untuk membersihkan ruangan.'],
              ['Di kelas 1 ada 9 siswa laki-laki dan 10 siswa perempuan. Jumlah seluruh siswa', '19', '18', '20', '1', '9 + 10 = 19 siswa.'],
              ['Selisih 10 siswa perempuan dan 9 siswa laki-laki adalah', '1 siswa', '2 siswa', '19 siswa', '0 siswa', '10 − 9 = 1 siswa.']
            ]
          },
          {
            subBabNo: 2,
            judul: 'Membaca Diagram Gambar Sederhana',
            atp: 'Peserta didik dapat membaca informasi (terbanyak, tersedikit, jumlah, selisih) dari diagram gambar.',
            isMathVisual: true,
            visualMath: {
              jenis: 'diagram',
              judul: 'Diagram Gambar Hewan di Tambak & Kebun Porong',
              keterangan: '1 kotak warna = 1 ekor hewan.',
              items: [
                { label: 'Bandeng', nilai: 9, warna: '#0284c7' },
                { label: 'Bebek', nilai: 6, warna: '#d97706' },
                { label: 'Ayam', nilai: 5, warna: '#16a34a' },
                { label: 'Kambing', nilai: 3, warna: '#7c3aed' }
              ]
            },
            pengertian: 'Diagram gambar (piktogram) adalah cara menampilkan data memakai gambar atau simbol yang disusun rapi agar langsung terlihat mana yang paling banyak dan sedikit.',
            contoh: [
              'Diagram hewan: Bandeng = 9, Bebek = 6, Ayam = 5, Kambing = 3.',
              'Hewan paling banyak adalah bandeng (9 ekor).',
              'Hewan paling sedikit adalah kambing (3 ekor).',
              'Selisih bandeng dan bebek = 9 − 6 = 3 ekor.'
            ],
            pemantik: [
              'Dari diagram di atas, hewan mana yang barisnya paling panjang?',
              'Berapa selisih banyak bebek dan kambing?'
            ],
            kosakata: [
              { istilah: 'Diagram gambar', arti: 'Grafik data yang memakai gambar', contohKalimat: 'Diagram gambar mudah dibaca anak kelas 1.' },
              { istilah: 'Terbanyak', arti: 'Jumlah yang paling besar', contohKalimat: 'Ikan bandeng jumlahnya terbanyak.' },
              { istilah: 'Tersedikit', arti: 'Jumlah yang paling kecil', contohKalimat: 'Kambing jumlahnya tersedikit.' }
            ],
            tabel: {
              judul: 'Data Hobi Siswa Kelas 1 (1 ★ = 1 siswa)',
              headers: ['Hobi', 'Gambar', 'Jumlah'],
              rows: [
                ['Membaca', '★ ★ ★ ★ ★', '5'],
                ['Menggambar', '★ ★ ★ ★ ★ ★ ★', '7'],
                ['Sepak Bola', '★ ★ ★ ★ ★ ★', '6'],
                ['Bersepeda', '★ ★ ★ ★', '4']
              ]
            },
            hafalkan: [
              'Diagram gambar menampilkan jumlah data dengan gambar/ikon.',
              'Setiap 1 gambar pada kelas 1 umumnya mewakili 1 benda/anak.',
              'Barisan gambar paling panjang menunjukkan data terbanyak.',
              'Barisan gambar paling pendek menunjukkan data tersedikit.',
              'Untuk mencari selisih, kurangkan angka besar dengan angka kecil.'
            ],
            tahukahKamu: 'Nama lain dari diagram gambar adalah piktogram!',
            qaPairs: [
              ['Diagram yang menyajikan data memakai gambar disebut', 'diagram gambar', 'peta dunia', 'kalender', 'jam pasir', 'Diagram gambar disebut juga piktogram.'],
              ['Pada diagram gambar kelas 1, barisan gambar paling panjang berarti', 'paling banyak', 'paling sedikit', 'kosong', 'sama semua', 'Makin banyak gambar, makin besar jumlahnya.'],
              ['Barisan gambar yang paling pendek berarti', 'paling sedikit', 'paling banyak', 'paling berat', 'paling mahal', 'Gambar tersedikit menunjukkan jumlah terkecil.'],
              ['Data diagram: Bandeng 9, Bebek 6, Ayam 5, Kambing 3. Terbanyak adalah', 'bandeng', 'bebek', 'ayam', 'kambing', 'Bandeng memiliki 9 ekor (terbanyak).'],
              ['Dari data yang sama (9, 6, 5, 3), tersedikit adalah', 'kambing', 'bandeng', 'bebek', 'ayam', 'Kambing hanya 3 ekor.'],
              ['Selisih banyak bandeng (9) dan bebek (6) adalah', '3', '15', '2', '4', '9 − 6 = 3 ekor.'],
              ['Selisih banyak bandeng (9) dan kambing (3) adalah', '6', '12', '5', '4', '9 − 3 = 6 ekor.'],
              ['Jumlah bebek (6) dan ayam (5) adalah', '11', '1', '10', '12', '6 + 5 = 11 ekor.'],
              ['Jumlah ayam (5) dan kambing (3) adalah', '8', '2', '7', '9', '5 + 3 = 8 ekor.'],
              ['Data hobi: Membaca 5, Menggambar 7, Bola 6, Sepeda 4. Hobi paling disukai adalah', 'menggambar', 'membaca', 'bola', 'sepeda', 'Menggambar dipilih 7 siswa.'],
              ['Dari data hobi (5, 7, 6, 4), hobi yang paling sedikit dipilih adalah', 'bersepeda', 'menggambar', 'membaca', 'bola', 'Bersepeda hanya dipilih 4 siswa.'],
              ['Banyak siswa yang hobi membaca (5) ditambah bersepeda (4) adalah', '9 siswa', '1 siswa', '8 siswa', '10 siswa', '5 + 4 = 9 siswa.'],
              ['Banyak siswa yang hobi menggambar (7) ditambah bola (6) adalah', '13 siswa', '1 siswa', '12 siswa', '14 siswa', '7 + 6 = 13 siswa.'],
              ['Selisih siswa hobi menggambar (7) dan bersepeda (4) adalah', '3 siswa', '11 siswa', '2 siswa', '4 siswa', '7 − 4 = 3 siswa.'],
              ['Selisih siswa hobi bola (6) dan membaca (5) adalah', '1 siswa', '11 siswa', '2 siswa', '3 siswa', '6 − 5 = 1 siswa.'],
              ['Jika 1 ★ mewakili 1 kue, maka ★ ★ ★ ★ ★ ★ berarti ada ... kue', '6', '5', '7', '4', 'Hitung jumlah bintangnya: ada 6 bintang.'],
              ['Jika ada 8 apel dan 1 gambar = 1 apel, kita menggambar ... apel', '8', '4', '10', '6', 'Delapan apel digambar 8 simbol apel.'],
              ['Nama lain dari diagram gambar adalah', 'piktogram', 'telegram', 'kilogram', 'monogram', 'Piktogram adalah istilah lain diagram gambar.'],
              ['Jika barisan jeruk dan mangga sama panjang (sama-sama 5), artinya jumlahnya', 'sama banyak', 'jeruk lebih banyak', 'mangga lebih sedikit', 'tidak bisa dibaca', '5 sama dengan 5.'],
              ['Manfaat membaca diagram gambar adalah data menjadi', 'cepat dan mudah dipahami', 'makin membingungkan', 'susah dilihat', 'hilang', 'Visual gambar memudahkan anak membandingkan data.']
            ]
          }
        ]
      }
    ]
  }
];
