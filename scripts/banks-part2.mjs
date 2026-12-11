// Bank data autentik Kelas 1 SD/MI Semester Genap — Bagian 2
// Mapel: PJOK, Seni Budaya (Seni Rupa), Bahasa Inggris (Opsional), Muatan Lokal Bahasa Jawa (Jatim)
// Acuan: Kurikulum Merdeka Fase A (CP BSKAP No. 032/H/KR/2024) + Konteks Sidoarjo–Porong

export const PART2_MAPEL = [
  {
    id: 'pjok',
    nama: 'Pendidikan Jasmani, Olahraga, & Kesehatan',
    namaPendek: 'PJOK',
    ikon: 'activity',
    warna: '#059669',
    warnaTeks: '#ffffff',
    opsional: false,
    bukuAcuan: 'Buku Panduan Guru PJOK untuk SD Kelas I',
    tahunBuku: 2021,
    penerbit: 'Pusat Kurikulum dan Perbukuan, Kemendikbudristek',
    penulis: 'Muhajir & Agus Gunawan',
    urlBuku: 'https://buku.kemdikbud.go.id',
    deskripsi: 'Gerak berirama, pengenalan air dan keselamatan kolam, sikap tubuh bugar, serta menjaga kebersihan diri.',
    bab: [
      {
        babNo: 5,
        judul: 'Aktivitas Gerak Berirama',
        ikon: 'music',
        halamanBuku: 'Unit 5, hlm. 131–154',
        cp: 'Elemen Keterampilan Gerak: Mempraktikkan pola gerak dasar langkah kaki dan ayunan lengan mengikuti irama (ketukan/lagu).',
        verifikasi: true,
        subBab: [
          {
            subBabNo: 1,
            judul: 'Gerak Langkah Kaki Berirama',
            atp: 'Peserta didik dapat mempraktikkan jalan di tempat, langkah ke depan, belakang, dan samping sesuai ketukan.',
            imgKey: 'olahraga',
            imgCaption: 'Siswa kelas 1 melakukan senam gerak berirama dengan ceria di lapangan (Ilustrasi AI).',
            imgPrompt: 'Flat vector kids illustration, two happy Indonesian elementary students doing morning rhythmic exercise on grass, pure white background, no text',
            pengertian: 'Gerak berirama adalah gerakan tubuh yang dilakukan mengikuti irama, seperti hitungan (1–8), tepuk tangan, peluit, atau musik lagu anak.',
            contoh: [
              'Jalan di tempat sambil menghitung 1 sampai 8.',
              'Melangkah ke depan dan ke belakang dengan kompak.',
              'Melangkah ke samping kanan dan kiri.',
              'Senam pagi hari Jumat di lapangan SD Porong.'
            ],
            pemantik: ['Pernahkah kamu ikut senam pagi di sekolah?', 'Apa saja yang bisa dipakai sebagai pengiring gerak berirama?'],
            kosakata: [
              { istilah: 'Irama', arti: 'Bunyi ketukan yang teratur', contohKalimat: 'Kita melangkah mengikuti irama lagu.' },
              { istilah: 'Pemanasan', arti: 'Gerakan ringan sebelum olahraga', contohKalimat: 'Pemanasan mencegah otot cedera.' },
              { istilah: 'Kompak', arti: 'Serempak dan rapi bersama-sama', contohKalimat: 'Regu senam bergerak sangat kompak.' }
            ],
            tabel: {
              judul: 'Pengiring Gerak Berirama',
              headers: ['Jenis Pengiring', 'Contoh'],
              rows: [
                ['Tanpa musik', 'Hitungan 1–8, tepuk tangan, ketukan meja'],
                ['Dengan alat sederhana', 'Peluit guru, tamborin, kendang'],
                ['Dengan musik', 'Lagu anak Indonesia (misal: Naik Delman, Gundul Pacul)']
              ]
            },
            hafalkan: [
              'Gerak berirama adalah gerak mengikuti irama/ketukan teratur.',
              'Nama lain gerak berirama adalah senam irama.',
              'Pengiring gerak berirama: musik, hitungan, tepuk tangan, nyanyian.',
              'Sebelum olahraga wajib melakukan pemanasan.',
              'Setelah olahraga lakukan pendinginan dan minum air putih.'
            ],
            tahukahKamu: 'Senam irama bisa membuat jantung sehat, tubuh lentur, dan hati gembira!',
            qaPairs: [
              ['Gerakan tubuh yang mengikuti ketukan atau musik disebut', 'gerak berirama', 'tidur siang', 'berenang', 'duduk diam', 'Gerak berirama selalu selaras dengan irama.'],
              ['Nama lain dari gerak berirama adalah', 'senam irama', 'sepak bola', 'bulu tangkis', 'catur', 'Gerak berirama dikenal juga sebagai senam irama.'],
              ['Sebelum memulai olahraga, kita wajib melakukan', 'pemanasan', 'makan banyak', 'tidur', 'lari sekuat tenaga', 'Pemanasan menyiapkan otot agar tidak cedera.'],
              ['Setelah selesai berolahraga, kita melakukan', 'pendinginan', 'lompat tinggi', 'makan pedas', 'berkelahi', 'Pendinginan menormalkan napas dan detak jantung.'],
              ['Hitungan yang biasa dipakai dalam senam irama adalah', '1 sampai 8', '1 sampai 2', '10 sampai 100', '0 saja', 'Hitungan 1–8 membuat gerakan mudah diingat dan kompak.'],
              ['Contoh pengiring gerak berirama tanpa musik adalah', 'tepuk tangan dan hitungan', 'diam saja', 'menulis', 'tidur', 'Tepuk tangan menghasilkan ketukan teratur.'],
              ['Saat jalan di tempat, pandangan mata mengarah ke', 'depan', 'belakang', 'sepatu terus', 'langit terus', 'Pandangan ke depan menjaga keseimbangan tubuh.'],
              ['Saat melangkah ke depan dalam senam, posisi badan harus', 'tegak dan rileks', 'membungkuk jauh', 'miring ke tanah', 'jongkok', 'Sikap tegak membuat gerakan indah dan sehat.'],
              ['Gerak melangkah ke kanan dan ke kiri melatih otot', 'kaki', 'rambut', 'telinga', 'kuku', 'Langkah kaki menguatkan otot tungkai dan kaki.'],
              ['Berolahraga senam pagi sebaiknya memakai', 'baju olahraga dan sepatu', 'baju tidur', 'sandal jepit licin', 'jas hujan', 'Pakaian olahraga menyerap keringat dan sepatu melindungi kaki.'],
              ['Jika gerak berirama dilakukan bersama teman, gerakan harus', 'kompak dan serempak', 'beda-beda sendiri', 'asal-asalan', 'saling dorong', 'Kekompakan membuat senam terlihat indah.'],
              ['Lagu daerah Jawa yang ceria untuk gerak berirama adalah', 'Gundul-Gundul Pacul', 'lagu sedih pelan', 'suara sirine', 'suara petir', 'Lagu dolanan anak ceria cocok untuk senam kelas 1.'],
              ['Manfaat melakukan pemanasan sebelum olahraga adalah', 'mencegah cedera otot', 'membuat cepat sakit', 'membuat mengantuk', 'menambah berat tas', 'Otot yang lentur tidak mudah terkilir.'],
              ['Saat haus setelah senam pagi, minuman terbaik adalah', 'air putih bersih', 'air es manis berlebihan', 'minuman bersoda', 'kopi', 'Air putih menggantikan cairan tubuh yang keluar lewat keringat.'],
              ['Lawan arah langkah ke depan adalah langkah ke', 'belakang', 'atas', 'kanan', 'kiri', 'Maju (depan) berlawanan dengan mundur (belakang).'],
              ['Gerak berpindah tempat seperti melangkah dan berlari disebut gerak', 'lokomotor', 'diam', 'tidur', 'makan', 'Lokomotor artinya gerak berpindah tempat.'],
              ['Gerak jalan di tempat tidak berpindah posisi, dilakukan dengan', 'mengangkat lutut bergantian', 'duduk di kursi', 'meloncat ke jalan', 'berbaring', 'Kaki kanan dan kiri diangkat bergantian sesuai ketukan.'],
              ['Alat yang ditiup guru PJOK untuk memberi aba-aba adalah', 'peluit', 'pensil', 'penggaris', 'sapu', 'Peluit memberi tanda mulai dan berhenti.'],
              ['Senam irama membuat tubuh menjadi', 'sehat, bugar, dan gembira', 'lemas terus', 'sering demam', 'kaku', 'Olahraga teratur meningkatkan kebugaran jasmani.'],
              ['Berapa kali minimal kita dianjurkan bergerak aktif setiap minggu?', 'secara rutin beberapa kali seminggu', 'setahun sekali', 'tidak pernah', 'sebulan sekali', 'Bergerak rutin menjaga kesehatan anak.']
            ]
          },
          {
            subBabNo: 2,
            judul: 'Ayunan Lengan Berirama',
            atp: 'Peserta didik dapat mempraktikkan gerak mengayun lengan ke depan, belakang, atas, dan samping mengikuti irama.',
            imgKey: 'olahraga',
            imgCaption: 'Mengayun kedua lengan ke atas dan samping sesuai hitungan guru (Ilustrasi AI).',
            imgPrompt: 'Flat vector kids illustration, Indonesian 1st grade kids stretching arms upward cheerfully outdoors, white background, no text',
            pengertian: 'Ayunan lengan adalah gerakan menggerakkan satu atau kedua lengan dengan lentur ke berbagai arah mengikuti hitungan atau musik.',
            contoh: [
              'Mengayun kedua lengan ke depan dan ke belakang.',
              'Mengayun kedua lengan ke samping kanan dan kiri seperti pohon tertiup angin.',
              'Mengangkat kedua lengan ke atas lalu menurunkannya pelan.',
              'Kombinasi jalan di tempat sambil mengayun lengan.'
            ],
            pemantik: ['Gerakan alam apa yang mirip ayunan lengan ke kiri dan kanan?', 'Mengapa jarak antar teman tidak boleh terlalu rapat saat senam?'],
            kosakata: [
              { istilah: 'Lentur', arti: 'Mudah digerakkan, tidak kaku', contohKalimat: 'Ayunan lengan dilakukan dengan lentur.' },
              { istilah: 'Nonlokomotor', arti: 'Gerak di tempat tanpa berpindah', contohKalimat: 'Mengayun lengan di tempat adalah gerak nonlokomotor.' },
              { istilah: 'Kombinasi', arti: 'Gabungan dua gerakan atau lebih', contohKalimat: 'Kombinasi jalan dan ayunan tangan.' }
            ],
            tabel: {
              judul: 'Variasi Ayunan Lengan Kelas 1',
              headers: ['Gerakan', 'Arah Lengan', 'Manfaat'],
              rows: [
                ['Ayunan 1 lengan', 'Depan–belakang bergantian', 'Melenturkan bahu'],
                ['Ayunan 2 lengan', 'Kanan–kiri bersama', 'Melatih keseimbangan'],
                ['Meniru burung terbang', 'Naik–turun di samping', 'Menguatkan otot lengan'],
                ['Meniru pohon tertiup angin', 'Ke atas lalu miring kiri-kanan', 'Melenturkan pinggang']
              ]
            },
            hafalkan: [
              'Ayunan lengan melatih kelenturan bahu dan kekuatan otot lengan.',
              'Mengayun lengan di tempat termasuk gerak nonlokomotor.',
              'Saat senam, rentangkan tangan untuk menjaga jarak aman dengan teman.',
              'Gerakan meniru burung terbang: lengan dikebakkan naik-turun.',
              'Gerakan dilakukan rileks, tidak kaku, dan mengikuti irama.'
            ],
            tahukahKamu: 'Rentangan tangan saat baris ("Lencang kanan / rentangkan tangan!") bertujuan agar tangan kita tidak menabrak teman saat mengayun!',
            qaPairs: [
              ['Mengayun lengan di tempat termasuk gerak', 'nonlokomotor', 'lokomotor', 'lari cepat', 'berenang', 'Nonlokomotor adalah gerak tanpa berpindah tempat.'],
              ['Ayunan lengan terutama melatih kelenturan otot', 'bahu dan lengan', 'kaki saja', 'leher saja', 'jari kaki', 'Bahu dan lengan menjadi kuat dan lentur.'],
              ['Agar tangan tidak mengenai teman saat mengayun, kita harus', 'menjaga jarak barisan', 'berdiri sangat rapat', 'menutup mata', 'berputar cepat', 'Rentangkan tangan untuk mengatur jarak aman.'],
              ['Mengepakkan kedua lengan naik dan turun menirukan gerak', 'burung terbang', 'ikan berenang', 'ular melata', 'batu diam', 'Sayap burung bergerak naik-turun.'],
              ['Mengangkat kedua tangan lalu melenggok kiri-kanan menirukan', 'pohon tertiup angin', 'meja kayu', 'tembok', 'sepeda parkir', 'Dahan pohon bergoyang lembut saat tertiup angin.'],
              ['Saat mengayun lengan, otot bahu sebaiknya', 'rileks dan lentur', 'sangat kaku', 'ditegangkan keras', 'dihentak kasar', 'Gerakan lentur terasa nyaman dan aman.'],
              ['Sikap awal sebelum mengayun lengan adalah berdiri', 'tegak, kaki sedikit dibuka', 'tiduran', 'duduk bersila', 'jongkok rendah', 'Posisi berdiri tegak menjaga keseimbangan.'],
              ['Ketika kaki kiri melangkah ke depan, tangan yang diayun ke depan adalah tangan', 'kanan', 'kiri juga', 'diam semua', 'ditekuk ke belakang', 'Gerak silang (kaki kiri–tangan kanan) menjaga keseimbangan alami.'],
              ['Memutar kedua lengan perlahan berbentuk lingkaran melatih sendi', 'bahu', 'lutut', 'tumit', 'jari kaki', 'Sendi bahu bisa berputar ke segala arah.'],
              ['Gabungan langkah kaki dan ayunan lengan disebut', 'gerak kombinasi', 'gerak diam', 'gerak tidur', 'istirahat', 'Kombinasi memadukan dua gerakan sekaligus.'],
              ['Bertepuk tangan di atas kepala dilakukan saat lengan berada di', 'atas', 'bawah lutut', 'belakang punggung', 'saku celana', 'Tangan diangkat lurus ke atas lalu bertepuk.'],
              ['Jika tangan mulai terasa lelah saat senam, kita', 'istirahat sejenak dan atur napas', 'memaksa sampai sakit', 'menangis keras', 'mendorong teman', 'Dengarkan kondisi tubuh dan ikuti arahan guru.'],
              ['Memegang pinggang lalu memiringkan badan kiri-kanan melatih kelenturan', 'pinggang', 'telinga', 'tumit', 'rambut', 'Otot pinggang menjadi lentur dan tidak mudah pegal.'],
              ['Meniru kupu-kupu terbang dilakukan dengan ayunan lengan yang', 'lembut dan ringan', 'sangat kasar', 'memukul teman', 'kaku', 'Sayap kupu-kupu mengepak lembut.'],
              ['Posisi telapak tangan saat mendorong ke depan menghadap ke', 'depan', 'wajah sendiri', 'atas langit', 'bawah tanah', 'Dorongan ke depan dengan telapak menghadap depan.'],
              ['Aba-aba "Rentangkan tangan, gerak!" bertujuan untuk', 'mengatur jarak antar siswa', 'mulai berlari', 'duduk bersama', 'pulang sekolah', 'Siswa tidak saling bersenggolan saat senam.'],
              ['Jika senam diiringi lagu cepat, ayunan lengan menjadi lebih', 'bersemangat mengikuti tempo', 'diam saja', 'tertidur', 'berhenti', 'Tempo gerakan selalu menyesuaikan tempo irama.'],
              ['Gerakan menarik napas dalam sambil mengangkat tangan dilakukan saat', 'pendinginan', 'tengah berlari', 'saat makan', 'saat ulangan', 'Pendinginan menenangkan napas setelah olahraga.'],
              ['Mengayun lengan ke samping kanan lalu ke samping', 'kiri', 'bawah tanah', 'dalam tas', 'depan saja', 'Gerakan seimbang kanan dan kiri.'],
              ['Setelah berkeringat banyak seusai PJOK, kita sebaiknya', 'mengelap keringat dan ganti baju kering', 'tidur dengan baju basah', 'minum air keran mentah', 'tidak mandi', 'Baju basah keringat bisa memicu gatal dan masuk angin.']
            ]
          }
        ]
      },
      {
        babNo: 6,
        judul: 'Aktivitas Pengenalan Air',
        ikon: 'waves',
        halamanBuku: 'Unit 6, hlm. 155–176',
        cp: 'Elemen Keterampilan Gerak: Mengenal aktivitas bermain di air dangkal dan mematuhi aturan keselamatan di kolam renang.',
        verifikasi: true,
        subBab: [
          {
            subBabNo: 1,
            judul: 'Bermain di Air Dangkal',
            atp: 'Peserta didik dapat menyebutkan contoh aktivitas pengenalan air di kolam dangkal dengan aman.',
            imgKey: 'olahraga',
            imgCaption: 'Berolahraga ceria dan melakukan pemanasan sebelum masuk ke air (Ilustrasi AI).',
            imgPrompt: 'Flat vector kids illustration, happy Indonesian kids doing warm up stretches outdoors, clean white background, no text',
            pengertian: 'Pengenalan air adalah latihan awal bermain di kolam renang dangkal agar tubuh terbiasa dengan air dan tidak takut sebelum belajar berenang.',
            contoh: [
              'Duduk di tepi kolam sambil menggerak-gerakkan kaki di air.',
              'Berjalan pelan di kolam renang yang dangkal (setinggi lutut/pinggang).',
              'Membasuh wajah dengan air dan meniup gelembung di permukaan air.',
              'Berlatih memegang papan luncur (pelampung) didampingi guru/orang tua.'
            ],
            pemantik: ['Siapa yang pernah bermain di kolam renang bersama keluarga?', 'Mengapa anak kelas 1 harus berlatih di kolam yang dangkal?'],
            kosakata: [
              { istilah: 'Dangkal', arti: 'Tidak dalam (aman untuk berdiri anak)', contohKalimat: 'Anak kelas 1 berlatih di kolam dangkal.' },
              { istilah: 'Pelampung', arti: 'Alat bantu agar tubuh mengapung di air', contohKalimat: 'Ban renang dan papan luncur adalah pelampung.' },
              { istilah: 'Mengapung', arti: 'Berada di permukaan air, tidak tenggelam', contohKalimat: 'Pelampung membantu kita mengapung.' }
            ],
            tabel: {
              judul: 'Latihan Pengenalan Air',
              headers: ['Latihan', 'Tujuan'],
              rows: [
                ['Duduk tepi kolam, gerak kaki', 'Membiasakan kaki di dalam air'],
                ['Berjalan di air dangkal', 'Melatih keseimbangan di air'],
                ['Meniup air (gelembung)', 'Melatih pernapasan mulut & hidung'],
                ['Berpegangan tepi kolam', 'Melatih rasa berani dan aman']
              ]
            },
            hafalkan: [
              'Anak kelas 1 hanya boleh berlatih di kolam renang yang dangkal.',
              'Wajib didampingi guru, pelatih, atau orang tua saat di air.',
              'Alat bantu renang: pelampung ban, papan luncur, kacamata renang.',
              'Pemanasan dilakukan sebelum masuk kolam agar otot tidak kram.',
              'Meniup air membuat gelembung melatih cara bernapas di kolam.'
            ],
            tahukahKamu: 'Air memberikan gaya dorong ke atas sehingga tubuh kita terasa lebih ringan saat berjalan di kolam!',
            qaPairs: [
              ['Latihan awal membiasakan diri di dalam air disebut', 'pengenalan air', 'lari jauh', 'lompat tali', 'main catur', 'Pengenalan air membantu anak berani dan nyaman di air.'],
              ['Anak kelas 1 harus berlatih renang di kolam yang', 'dangkal', 'sangat dalam', 'berarus deras', 'keruh', 'Kolam dangkal memungkinkan kaki anak menapak aman.'],
              ['Saat bermain di kolam renang, kita wajib didampingi oleh', 'orang tua atau guru', 'adik bayi', 'sendirian saja', 'tidak perlu siapapun', 'Pengawasan orang dewasa mencegah kecelakaan air.'],
              ['Alat bantu agar tubuh tidak mudah tenggelam di air adalah', 'pelampung', 'batu besar', 'tas berat', 'sepatu bot', 'Pelampung berisi udara sehingga membantu mengapung.'],
              ['Alat yang dipakai di mata agar tidak perih terkena air kolam adalah', 'kacamata renang', 'kacamata hitam kaca', 'topi sekolah', 'masker kain', 'Kacamata renang melindungi mata di dalam air.'],
              ['Pakaian yang paling tepat saat berenang adalah', 'baju renang', 'seragam sekolah', 'jaket tebal', 'celana jeans berat', 'Baju renang ringan dan mudah digerakkan di air.'],
              ['Sebelum masuk ke kolam renang, kita wajib melakukan', 'pemanasan', 'makan sampai kekenyangan', 'tidur', 'berlari di pinggir licin', 'Pemanasan mencegah otot kram saat di air dingin.'],
              ['Duduk di pinggir kolam lalu menendang-nendang air melatih otot', 'kaki', 'rambut', 'telinga', 'gigi', 'Gerakan kaki naik-turun melatih tungkai untuk berenang.'],
              ['Latihan meniup permukaan air hingga muncul gelembung melatih', 'pernapasan', 'menulis', 'melompat', 'berhitung', 'Pemula belajar membuang napas perlahan di air.'],
              ['Papan luncur (kickboard) dipegang menggunakan kedua', 'tangan', 'kaki', 'telinga', 'lutut', 'Tangan memegang papan luncur sambil kaki digerakkan.'],
              ['Sebelum mencebur ke kolam, sebaiknya tubuh dibilas air agar', 'bersih dan tidak kaget suhu dingin', 'baju jadi kotor', 'kolam jadi penuh', 'cepat lapar', 'Membilas badan menjaga kebersihan air kolam.'],
              ['Saat berjalan di dalam air, gerakan terasa ... daripada di darat.', 'lebih berat/pelan', 'lebih cepat sekali', 'terbang', 'sama seperti meluncur es', 'Air menahan gerakan sehingga bagus melatih kekuatan kaki.'],
              ['Sesudah selesai berenang, kita harus segera', 'mandi bilas air bersih dan sabun', 'langsung tidur basah-basahan', 'bermain tanah', 'tidak ganti baju', 'Membilas air kolam mencegah kulit kering dan gatal.'],
              ['Lawan kata dari kolam "dangkal" adalah kolam', 'dalam', 'lebar', 'bersih', 'biru', 'Dangkal berlawanan dengan dalam.'],
              ['Bolehkah anak kelas 1 bermain berenang sendiri di Sungai Porong?', 'tidak boleh karena berbahaya', 'boleh setiap sore', 'sangat aman', 'boleh saat banjir', 'Sungai besar berarus deras dan dalam, sangat berbahaya untuk anak.'],
              ['Jika masuk kolam pertama kali masih takut, kita bisa berpegangan pada', 'tepi kolam atau tangan guru', 'air saja', 'awan', 'kaki teman lain', 'Tepi kolam kokoh untuk pegangan pengenalan air.'],
              ['Saat berada di dalam air, kita TIDAK boleh', 'meminum air kolam', 'tersenyum', 'mendengar aba-aba guru', 'memakai pelampung', 'Air kolam renang bukan air minum.'],
              ['Contoh permainan air yang aman di kolam dangkal adalah', 'saling melempar bola plastik', 'menenggelamkan kepala teman', 'mendorong teman ke kolam dalam', 'berlari di lantai licin', 'Melempar bola plastik seru dan aman.'],
              ['Manfaat olahraga berenang bagi anak adalah', 'melatih pernapasan dan tubuh kuat', 'membuat mudah sakit', 'membuat malas belajar', 'membuat kaku', 'Berenang melatih hampir seluruh otot tubuh.'],
              ['Saat mengambil napas sebelum memasukkan wajah ke air, kita hirup melalui', 'mulut', 'telinga', 'mata', 'kaki', 'Dalam renang, udara dihirup lewat mulut agar air tidak tersedak ke hidung.']
            ]
          },
          {
            subBabNo: 2,
            judul: 'Keselamatan di Kolam Renang',
            atp: 'Peserta didik dapat menyebutkan aturan keselamatan yang boleh dan tidak boleh dilakukan di sekitar kolam.',
            imgKey: 'olahraga',
            imgCaption: 'Mematuhi aba-aba guru menjaga keselamatan saat berolahraga (Ilustrasi AI).',
            imgPrompt: 'Flat vector kids illustration, happy safe Indonesian elementary kids following teacher exercise instructions, white background, no text',
            pengertian: 'Keselamatan di air adalah semua aturan yang wajib dipatuhi agar kita terhindar dari terpeleset, tersedak air, kram, atau tenggelam.',
            contoh: [
              'Tidak berlari-lari di tepi kolam yang basah dan licin.',
              'Tidak mendorong atau menenggelamkan teman saat bercanda.',
              'Tidak berenang saat hujan deras atau ada petir.',
              'Segera naik jika tubuh mulai menggigil kedinginan.'
            ],
            pemantik: ['Kenapa dilarang berlari di pinggir kolam renang?', 'Apa yang harus dilakukan jika hujan disertai petir saat berenang?'],
            kosakata: [
              { istilah: 'Licin', arti: 'Permukaan basah yang mudah membuat jatuh', contohKalimat: 'Lantai tepi kolam sangat licin.' },
              { istilah: 'Kram', arti: 'Otot terasa kaku dan nyeri tiba-tiba', contohKalimat: 'Pemanasan mencegah kram otot.' },
              { istilah: 'Tanda kedalaman', arti: 'Angka penunjuk dalamnya air kolam', contohKalimat: 'Perhatikan papan tanda kedalaman kolam.' }
            ],
            tabel: {
              judul: 'Boleh vs Dilarang di Kolam Renang',
              headers: ['Boleh Dilakukan', 'Dilarang Dilakukan'],
              rows: [
                ['Berjalan pelan di tepi kolam', 'Berlari kencang di lantai basah'],
                ['Memakai pelampung & baju renang', 'Mendorong teman ke dalam air'],
                ['Berenang diawasi orang dewasa', 'Masuk kolam dalam tanpa izin'],
                ['Naik saat hujan atau kedinginan', 'Berenang saat ada petir']
              ]
            },
            hafalkan: [
              'Dilarang berlari di pinggir kolam karena lantai licin.',
              'Dilarang mendorong atau bercanda kasar di dalam air.',
              'Perhatikan papan tanda kedalaman kolam renang.',
              'Segera keluar dari air bila turun hujan lebat atau ada petir.',
              'Jangan berenang saat sedang sakit demam atau baru makan terlalu kenyang.'
            ],
            tahukahKamu: 'Petir sangat berbahaya di kolam renang karena air mudah menghantarkan listrik. Jadi segera keluar jika mendung petir!',
            qaPairs: [
              ['Mengapa kita dilarang berlari di tepi kolam renang?', 'lantai basah dan licin bisa terpeleset', 'agar kolam tidak pecah', 'supaya tidak cepat sampai', 'dilarang pakai sepatu', 'Lantai basah tepi kolam sangat mudah membuat jatuh.'],
              ['Jika bercanda mendorong teman ke kolam, akibatnya teman bisa', 'terpeleset, tersedak, atau cedera', 'menjadi juara', 'tertawa terus', 'tambah sehat', 'Bercanda kasar di air sangat berbahaya.'],
              ['Saat sedang berenang tiba-tiba turun hujan disertai petir. Kita harus', 'segera naik ke tempat teduh dan aman', 'tetap berenang di tengah kolam', 'menyelam lama', 'berlari kencang di pinggir', 'Air menghantarkan listrik petir sehingga wajib keluar.'],
              ['Jika bibir mulai biru dan tubuh menggigil kedinginan, kita harus', 'segera naik dan mengeringkan badan dengan handuk', 'berendam lebih lama', 'minum es batu', 'masuk kolam dalam', 'Menggigil tanda tubuh sudah terlalu dingin.'],
              ['Papan bertuliskan "0,5 m" dan "2 m" di tepi kolam menunjukkan', 'kedalaman air kolam', 'harga tiket', 'jam buka', 'jumlah anak', 'Kolam 0,5 m dangkal, sedangkan 2 m sangat dalam bagi anak.'],
              ['Antara kolam 0,5 meter dan kolam 2 meter, anak kelas 1 memilih', 'kolam 0,5 meter (dangkal)', 'kolam 2 meter', 'keduanya sama', 'yang paling dalam', 'Tinggi anak kelas 1 sekitar 1,1–1,2 meter, jadi 0,5 m aman.'],
              ['Otot kaki terasa kaku dan sakit tiba-tiba saat berenang disebut', 'kram', 'lapar', 'mengantuk', 'batuk', 'Pemanasan sebelum renang membantu mencegah kram.'],
              ['Jika melihat teman kesulitan di air, tindakan aman anak kelas 1 adalah', 'berteriak memanggil guru/orang dewasa', 'langsung melompat ke kolam dalam', 'diam saja', 'menertawakan', 'Segera panggil orang dewasa atau penjaga kolam.'],
              ['Saat sedang demam atau sakit kulit menular, sebaiknya kita', 'istirahat di rumah, tidak berenang dulu', 'tetap berenang lama', 'bermain hujan', 'menyelam', 'Istirahat mempercepat sembuh dan menjaga kesehatan orang lain.'],
              ['Barang yang wajib dibawa setelah berenang untuk mengeringkan tubuh adalah', 'handuk bersih dan baju ganti', 'bantal besar', 'buku PR', 'sapu lidi', 'Handuk cepat menghangatkan tubuh seusai berenang.'],
              ['Bolehkah buang air kecil di dalam kolam renang?', 'tidak boleh, harus ke toilet', 'boleh diam-diam', 'boleh sekali', 'tidak apa-apa', 'Buang air di toilet menjaga air kolam tetap bersih dan sehat.'],
              ['Sampah bungkus makanan di area kolam renang dibuang ke', 'tempat sampah', 'dalam kolam', 'bawah kursi', 'kamar bilas', 'Lingkungan kolam harus tetap bersih.'],
              ['Bolehkah mengunyah permen karet sambil berenang?', 'tidak boleh karena bisa tersedak', 'boleh agar wangi', 'sangat dianjurkan', 'boleh 2 butir', 'Makan sambil berenang berisiko tersedak.'],
              ['Jika baru selesai makan siang sangat kenyang, sebaiknya', 'tunggu sejenak sebelum berenang', 'langsung melompat keras', 'menyelam lama', 'berlari kencang', 'Beristirahat sebentar mencegah perut mual saat di air.'],
              ['Turun ke dalam kolam dangkal paling aman dilakukan lewat', 'tangga kolam sambil berpegangan', 'melompat kepala dulu', 'didorong teman', 'berlari kencang', 'Tangga kolam dirancang agar kaki tidak terpeleset.'],
              ['Dilarang melompat (terjun) dengan kepala dulu ke kolam dangkal karena', 'kepala bisa terbentur dasar kolam', 'airnya jadi manis', 'kacamata jadi bersih', 'celana jadi kering', 'Kolam dangkal tidak boleh untuk terjun kepala.'],
              ['Petugas khusus yang mengawasi keamanan pengunjung kolam renang disebut', 'penjaga kolam (lifeguard)', 'masinis', 'tukang pos', 'koki', 'Patuhi semua peringatan penjaga kolam.'],
              ['Jika telinga kemasukan air kolam, kita', 'miringkan kepala pelan dan lap luar telinga', 'menusuk dengan pensil', 'memukul keras', 'mengisi pasir', 'Jangan pernah memasukkan benda tajam ke telinga.'],
              ['Saat berjalan menuju kamar ganti, kaki melangkah dengan', 'pelan dan hati-hati', 'melompat-lompat', 'berlari balapan', 'berjalan mundur', 'Lantai kamar ganti juga sering basah dan licin.'],
              ['Semua aturan di kolam renang dibuat untuk menjaga', 'keselamatan kita bersama', 'supaya tidak seru', 'agar cepat pulang', 'hiasan dinding', 'Mematuhi aturan membuat olahraga air aman dan menyenangkan.']
            ]
          }
        ]
      },
      {
        babNo: 7,
        judul: 'Aktivitas Kebugaran Jasmani',
        ikon: 'heart',
        halamanBuku: 'Unit 7, hlm. 177–196',
        cp: 'Elemen Pengembangan Kebugaran: Mengenal dan mempraktikkan sikap tubuh yang benar (duduk, berdiri, berjalan) serta latihan keseimbangan, kelenturan, dan kekuatan ringan.',
        verifikasi: true,
        subBab: [
          {
            subBabNo: 1,
            judul: 'Sikap Tubuh Duduk, Berdiri, & Keseimbangan',
            atp: 'Peserta didik dapat mempraktikkan sikap duduk, berdiri tegak, dan latihan keseimbangan tubuh (berdiri satu kaki).',
            imgKey: 'olahraga',
            imgCaption: 'Berdiri tegak dan melatih keseimbangan badan membuat tulang tumbuh sehat (Ilustrasi AI).',
            imgPrompt: 'Flat vector kids illustration, Indonesian 1st grade students standing straight and balancing cheerfully, white background, no text',
            pengertian: 'Sikap tubuh yang benar adalah posisi tulang punggung lurus saat duduk maupun berdiri, disertai latihan keseimbangan agar badan kokoh dan tidak mudah jatuh.',
            contoh: [
              'Duduk di kursi sekolah dengan punggung tegak dan kedua kaki menapak rata di lantai.',
              'Jarak mata ke buku bacaan sekitar 30 cm di tempat terang, tidak sambil tiduran.',
              'Berdiri tegak sempurna seperti saat upacara bendera hari Senin.',
              'Latihan keseimbangan statis: berdiri dengan satu kaki meniru burung bangau (10 detik).'
            ],
            pemantik: ['Bagaimana posisi punggungmu saat menulis di meja?', 'Berapa lama kamu bisa berdiri seimbang dengan satu kaki seperti burung bangau?'],
            kosakata: [
              { istilah: 'Tegak', arti: 'Lurus ke atas, tidak miring atau bungkuk', contohKalimat: 'Duduk tegak menyehatkan tulang belakang.' },
              { istilah: 'Keseimbangan', arti: 'Kemampuan tubuh tetap tegak tidak terjatuh', contohKalimat: 'Sikap pesawat terbang melatih keseimbangan.' },
              { istilah: 'Bugar', arti: 'Tubuh sehat, segar, dan tidak mudah lelah', contohKalimat: 'Anak bugar semangat belajar dan bermain.' }
            ],
            tabel: {
              judul: 'Sikap Duduk, Berdiri, & Keseimbangan',
              headers: ['Kegiatan', 'Cara Benar', 'Manfaat'],
              rows: [
                ['Duduk belajar', 'Punggung tegak, kaki menapak lantai, jarak mata ±30 cm', 'Menjaga tulang punggung dan kesehatan mata'],
                ['Berdiri siap', 'Badan tegak, bahu sejajar, pandangan lurus ke depan', 'Membentuk postur tubuh yang gagah'],
                ['Sikap bangau / pesawat', 'Berdiri satu kaki, tangan direntangkan ke samping', 'Melatih keseimbangan dan kekuatan tungkai']
              ]
            },
            hafalkan: [
              'Saat duduk belajar, punggung harus tegak dan tidak membungkuk.',
              'Jarak ideal mata ke buku sekitar 30 cm di ruangan yang cukup cahaya.',
              'Dilarang membaca sambil tiduran karena merusak kesehatan mata.',
              'Sikap berdiri yang benar: badan tegak, bahu sejajar, pandangan ke depan.',
              'Latihan keseimbangan: berdiri satu kaki (sikap bangau) dan sikap pesawat terbang.'
            ],
            tahukahKamu: 'Tulang anak kelas 1 masih dalam masa pertumbuhan, jadi kebiasaan duduk tegak dan berlatih keseimbangan membuat posturmu kuat!',
            qaPairs: [
              ['Posisi punggung yang benar saat duduk menulis di kelas adalah', 'tegak lurus nyaman', 'membungkuk rendah', 'miring ke kiri', 'tiduran di meja', 'Duduk tegak menjaga kesehatan tulang belakang.'],
              ['Jarak yang baik antara mata dan buku saat membaca adalah sekitar', '30 cm', '2 cm', '5 cm', '2 meter', '30 cm (sepanjang penggaris sekolah) aman untuk mata.'],
              ['Membaca buku sebaiknya dilakukan di tempat yang', 'terang dan cukup cahaya', 'gelap gulita', 'bawah selimut', 'remang-remang', 'Cahaya cukup mencegah mata cepat lelah dan rabun.'],
              ['Kebiasaan membaca sambil tiduran dapat merusak kesehatan', 'mata', 'sepatu', 'rambut', 'kuku', 'Membaca sambil tiduran membuat jarak pandang tidak stabil dan mata lelah.'],
              ['Saat duduk belajar di kursi, kedua kaki sebaiknya', 'menapak rapi di lantai', 'dinaikkan ke meja', 'ditekuk ke atas kepala', 'diselonjorkan ke jalan', 'Kaki menapak membuat tubuh seimbang.'],
              ['Jika sering duduk membungkuk, tulang punggung bisa menjadi', 'bengkok atau bungkuk', 'makin lurus', 'makin panjang sekali', 'seperti besi', 'Postur salah sejak kecil memengaruhi bentuk tulang.'],
              ['Sikap berdiri sempurna dilakukan saat kegiatan', 'upacara bendera', 'tidur malam', 'mandi', 'berenang', 'Berdiri tegak menunjukkan disiplin dan sikap hormat.'],
              ['Saat berdiri tegak, pandangan mata mengarah lurus ke', 'depan', 'bawah sepatu', 'atas atap', 'belakang', 'Pandangan lurus ke depan menjaga leher tetap sehat.'],
              ['Posisi kedua lengan saat sikap siap berdiri adalah', 'lurus rapat di samping badan', 'di atas kepala', 'di dalam saku', 'disilangkan', 'Tangan di samping badan dengan jari mengepal rileks.'],
              ['Sikap duduk bersila biasanya dilakukan saat duduk di atas', 'tikar atau karpet', 'sepeda', 'pohon', 'kursi tinggi', 'Duduk bersila nyaman dengan punggung tetap tegak.'],
              ['Saat membawa tas ransel sekolah, tali tas dipakai di', 'kedua bahu (kanan dan kiri)', 'satu bahu saja terus', 'kepala', 'leher', 'Memakai dua tali membagi beban merata agar bahu tidak miring.'],
              ['Isi tas sekolah sebaiknya', 'sesuai jadwal pelajaran hari itu', 'semua buku dibawa sekaligus', 'diisi batu', 'penuh mainan berat', 'Tas terlalu berat membebani punggung anak kelas 1.'],
              ['Agar mata sehat saat belajar di layar HP/komputer, kita harus', 'mengistirahatkan mata secara berkala', 'menatap layar sangat dekat', 'bermain di kamar gelap', 'menatap 10 jam nonstop', 'Istirahat mata mencegah mata kering dan lelah.'],
              ['Duduk dengan meletakkan dagu di atas meja belajar adalah sikap', 'kurang baik (salah)', 'paling benar', 'harus ditiru', 'sangat sehat', 'Punggung menjadi melengkung dan leher pegal.'],
              ['Tubuh yang sehat, kuat, dan tidak mudah lelah disebut', 'bugar', 'lemas', 'lesu', 'sakit', 'Kebugaran didapat dari olahraga, makan bergizi, dan tidur cukup.'],
              ['Berdiri dengan satu kaki selama beberapa detik melatih', 'keseimbangan', 'kecepatan lari', 'kekuatan gigi', 'daya ingat', 'Meniru burung bangau melatih keseimbangan tubuh.'],
              ['Gerakan berdiri satu kaki sambil merentangkan tangan meniru', 'burung bangau / pesawat terbang', 'katak melompat', 'ikan berenang', 'kelinci tidur', 'Merentangkan tangan membantu menyeimbangkan badan.'],
              ['Saat duduk rapi di kursi, posisi bahu harus', 'sejajar dan rileks', 'satu naik tinggi', 'miring jauh', 'ditegangkan', 'Bahu sejajar mencegah pegal di punggung.'],
              ['Makanan yang membantu tulang dan gigi tumbuh kuat banyak mengandung kalsium, contohnya', 'susu dan ikan', 'permen kapas', 'kerupuk saja', 'sirup manis', 'Susu, ikan, dan sayur hijau kaya gizi untuk tulang.'],
              ['Lama tidur malam yang baik untuk anak kelas 1 SD adalah sekitar', '9–11 jam', '2 jam', '4 jam', '20 jam', 'Tidur cukup mendukung pertumbuhan tubuh dan kecerdasan.']
            ]
          },
          {
            subBabNo: 2,
            judul: 'Berjalan Benar, Kelenturan, & Kekuatan Ringan',
            atp: 'Peserta didik dapat mempraktikkan cara berjalan lurus seimbang serta latihan kelenturan dan kekuatan otot ringan untuk anak kelas 1.',
            imgKey: 'olahraga',
            imgCaption: 'Berjalan tegap dan berolahraga ringan menjaga otot kuat dan lentur (Ilustrasi AI).',
            imgPrompt: 'Flat vector kids illustration, healthy Indonesian school kids walking cheerfully and stretching on straight path, white background, no text',
            pengertian: 'Berjalan benar dilakukan dengan badan tegak, pandangan ke depan, dan ayunan tangan silang. Kebugaran juga dilatih lewat kelenturan (peregangan) dan kekuatan otot ringan (jongkok-berdiri).',
            contoh: [
              'Berjalan lurus mengikuti garis kapur di lapangan sambil mengayun tangan berlawanan dengan kaki.',
              'Berjalan kaki santai di trotoar sebelah kiri bersama orang tua.',
              'Latihan kelenturan: mencium lutut sambil duduk selonjor dan memutar bahu pelan.',
              'Latihan kekuatan ringan: gerakan jongkok-berdiri dan meniru katak melompat pelan.'
            ],
            pemantik: ['Kaki mana dan tangan mana yang maju bersamaan saat berjalan?', 'Gerakan apa yang melatih kelenturan badanmu?'],
            kosakata: [
              { istilah: 'Kelenturan', arti: 'Kemampuan otot dan sendi bergerak leluasa tidak kaku', contohKalimat: 'Peregangan pagi melatih kelenturan tubuh.' },
              { istilah: 'Kekuatan', arti: 'Kemampuan otot menahan atau menggerakkan beban tubuh', contohKalimat: 'Jongkok-berdiri melatih kekuatan otot kaki.' },
              { istilah: 'Trotoar', arti: 'Jalur khusus pejalan kaki di tepi jalan', contohKalimat: 'Pejalan kaki berjalan di trotoar.' }
            ],
            tabel: {
              judul: 'Latihan Berjalan, Kelenturan, & Kekuatan Kelas 1',
              headers: ['Latihan', 'Cara Melakukan'],
              rows: [
                ['Berjalan seimbang', 'Badan tegak, mata ke depan, kaki kanan + tangan kiri maju bergantian'],
                ['Kelenturan sendi', 'Peregangan leher/bahu, duduk selonjor sentuh ujung kaki'],
                ['Kekuatan otot kaki', 'Jongkok-berdiri 5–8 kali atau lompat katak jarak dekat'],
                ['Keamanan jalan', 'Berjalan tertib di trotoar dan menyeberang di zebra cross']
              ]
            },
            hafalkan: [
              'Saat berjalan, badan tegak dan pandangan lurus ke depan.',
              'Saat kaki kanan melangkah, tangan kiri mengayun ke depan (gerak silang).',
              'Berjalan mengikuti garis lurus melatih keseimbangan dinamis.',
              'Kelenturan dilatih dengan peregangan lembut sebelum dan sesudah olahraga.',
              'Kekuatan otot kaki dilatih dengan jongkok-berdiri dan jalan jinjit.'
            ],
            tahukahKamu: 'Meniru gerak hewan seperti katak melompat atau beruang berjalan adalah cara seru melatih kekuatan otot anak kelas 1!',
            qaPairs: [
              ['Berjalan termasuk gerak berpindah tempat yang disebut', 'lokomotor', 'nonlokomotor', 'diam', 'istirahat', 'Saat berjalan posisi tubuh berpindah tempat.'],
              ['Saat berjalan, pandangan mata harus ke arah', 'depan', 'belakang terus', 'bawah terus', 'samping terus', 'Melihat ke depan agar tidak tersandung atau menabrak.'],
              ['Saat kaki kanan melangkah ke depan, tangan yang mengayun ke depan adalah', 'tangan kiri', 'tangan kanan', 'kedua tangan diam', 'tangan di saku', 'Ayunan silang menjaga tubuh tetap seimbang.'],
              ['Saat kaki kiri melangkah ke depan, tangan yang mengayun ke depan adalah', 'tangan kanan', 'tangan kiri', 'tangan di kepala', 'tangan di belakang', 'Kaki kiri berpasangan dengan ayunan tangan kanan.'],
              ['Berjalan di atas garis lurus melatih', 'keseimbangan tubuh', 'suara nyaring', 'menulis cepat', 'menggambar', 'Menjaga kaki tepat di garis mengasah keseimbangan.'],
              ['Posisi badan saat berjalan yang benar adalah', 'tegak dan santai', 'membungkuk seperti kakek sakit', 'miring ke kanan', 'melengkung ke belakang', 'Badan tegak membuat langkah rapi dan sehat.'],
              ['Jalur khusus bagi pejalan kaki di pinggir jalan raya disebut', 'trotoar', 'rel kereta', 'tengah jalan tol', 'selokan', 'Trotoar melindungi pejalan kaki dari kendaraan.'],
              ['Saat berjalan sambil memakai sepatu, telapak kaki sebaiknya', 'diangkat wajar, tidak diseret', 'diseret keras di aspal', 'berjinjit terus', 'melompat-lompat', 'Menyeret kaki bisa membuat tersandung dan sepatu cepat rusak.'],
              ['Berjalan di atas balok titian rendah di sekolah melatih', 'keseimbangan dan keberanian', 'kekuatan jari', 'kemampuan menyanyi', 'kecepatan makan', 'Balok titian melatih stabilitas tubuh.'],
              ['Saat berjalan dengan kedua tangan di dalam saku celana, bahayanya adalah', 'sulit menyeimbangkan jika tersandung', 'terlihat keren', 'lebih cepat', 'sepatu jadi bersih', 'Biarkan tangan bebas mengayun agar siap menahan keseimbangan.'],
              ['Bolehkah berjalan di jalan sambil bermain HP?', 'tidak boleh karena bisa menabrak/jatuh', 'boleh setiap hari', 'sangat aman', 'dianjurkan', 'Perhatian harus fokus pada jalan di depan.'],
              ['Saat berjalan kaki di lorong sekolah yang ramai, kita harus', 'berjalan tertib dan tidak berlari', 'berlarian kencang', 'mendorong teman', 'bermain bola', 'Berjalan tertib mencegah tabrakan.'],
              ['Berjalan ke belakang disebut juga jalan', 'mundur', 'maju', 'samping', 'jinjit', 'Jalan mundur harus hati-hati melihat belakang.'],
              ['Berjalan memakai ujung jari kaki (tumit diangkat) disebut jalan', 'jinjit', 'mundur', 'jongkok', 'merangkak', 'Jalan jinjit melatih kekuatan otot betis dan pergelangan kaki.'],
              ['Menyeberang jalan raya yang aman adalah dengan', 'melihat kanan-kiri dan digandeng orang dewasa', 'langsung lari mendadak', 'menutup mata', 'berhenti di tengah jalan', 'Tengok kanan-kiri memastikan kendaraan sudah berhenti.'],
              ['Jika tali sepatu terlepas saat sedang berjalan, kita sebaiknya', 'berhenti di pinggir lalu mengikatnya', 'terus berlari', 'membiarkan terinjak', 'melepas sepatu di jalan', 'Tali sepatu lepas sangat sering membuat anak tersandung.'],
              ['Bagian kaki yang biasa menyentuh tanah lebih dulu saat berjalan normal adalah', 'tumit', 'lutut', 'betis', 'paha', 'Tumit menapak dulu lalu bergulir ke ujung jari kaki.'],
              ['Berjalan sehat bersama keluarga pada hari Minggu membuat badan', 'segar dan bugar', 'lemas dan sakit', 'pemarah', 'mudah lupa', 'Jalan pagi menyehatkan tubuh dan mempererat keluarga.'],
              ['Berjalan membawa buku tipis di atas kepala melatih sikap badan', 'tegak dan seimbang', 'membungkuk', 'miring', 'lari cepat', 'Jika badan miring, buku akan jatuh.'],
              ['Berjalan berbaris dua-dua bersama teman di sekolah melatih sikap', 'disiplin dan kompak', 'egois', 'ceroboh', 'malas', 'Berbaris rapi menjaga keamanan rombongan siswa.']
            ]
          }
        ]
      },
      {
        babNo: 8,
        judul: 'Bagian Tubuh & Kebersihan Diri',
        ikon: 'shieldCheck',
        halamanBuku: 'Unit 8, hlm. 197–220',
        cp: 'Elemen Memilih Hidup Sehat: Mengenal bagian tubuh pribadi yang tidak boleh disentuh orang lain dan cara menjaga kebersihan diri serta pakaian.',
        verifikasi: true,
        subBab: [
          {
            subBabNo: 1,
            judul: 'Bagian Tubuh Pribadi & Menjaga Diri',
            atp: 'Peserta didik dapat membedakan bagian tubuh yang boleh dan tidak boleh disentuh orang lain (sentuhan aman & tidak aman).',
            imgKey: 'gotong',
            imgCaption: 'Anak-anak bermain aman dan saling menjaga di lingkungan sekolah (Ilustrasi AI).',
            imgPrompt: 'Flat vector kids illustration, happy safe Indonesian boy and girl students in modest neat red-white school uniform smiling at school, white background, no text',
            pengertian: 'Tubuh kita sangat berharga dan wajib dijaga. Ada bagian tubuh pribadi (yang tertutup baju dalam) yang TIDAK boleh dilihat atau disentuh orang lain.',
            contoh: [
              'Bagian tubuh yang boleh disentuh sopan: kepala (usapan kasih orang tua), tangan (bersalaman), kaki.',
              'Bagian tubuh pribadi (TIDAK boleh disentuh): mulut, dada, area kemaluan, dan pantat.',
              'Yang boleh menyentuh hanya diri sendiri (saat mandi), ibu/ayah saat membantu mandi/cebok, atau dokter saat memeriksa didampingi orang tua.',
              'Jika ada yang menyentuh tidak sopan: katakan TIDAK!, segera lari, dan lapor ke orang tua atau guru.'
            ],
            pemantik: ['Bagian tubuh mana yang tertutup pakaian dalam?', 'Apa yang harus kamu lakukan jika ada orang asing mengajak pergi?'],
            kosakata: [
              { istilah: 'Bagian pribadi', arti: 'Bagian tubuh yang tertutup baju dalam', contohKalimat: 'Bagian pribadi harus kita jaga.' },
              { istilah: 'Sentuhan aman', arti: 'Sentuhan sopan yang membuat nyaman', contohKalimat: 'Bersalaman dengan guru adalah sentuhan aman.' },
              { istilah: 'Berani berkata tidak', arti: 'Menolak tegas hal yang tidak aman', contohKalimat: 'Katakan tidak jika ada sentuhan tidak sopan.' }
            ],
            tabel: {
              judul: 'Lagu / Aturan "Sentuhan Boleh & Tidak Boleh"',
              headers: ['Kategori', 'Bagian Tubuh'],
              rows: [
                ['Sentuhan Boleh (sopan)', 'Kepala, tangan, kaki (misal bersalaman, menolong jatuh)'],
                ['Sentuhan Tidak Boleh', 'Semua bagian yang tertutup baju dalam (mulut, dada, kemaluan, pantat)']
              ]
            },
            hafalkan: [
              'Tubuhku berharga, aku harus menjaganya.',
              'Sentuhan boleh (sopan): kepala, tangan, dan kaki.',
              'Sentuhan tidak boleh: mulut, dada, kemaluan, dan pantat (tertutup baju dalam).',
              'Langkah bila ada sentuhan tidak aman: 1) Katakan TIDAK!, 2) Lari ke tempat ramai, 3) Lapor ayah/ibu/guru.',
              'Jangan menerima makanan atau ikut pergi dengan orang asing tanpa izin orang tua.'
            ],
            tahukahKamu: 'Dokter hanya boleh memeriksa bagian tubuh anak jika ditemani oleh ayah atau ibu!',
            qaPairs: [
              ['Bagian tubuh yang tertutup pakaian dalam disebut bagian tubuh', 'pribadi', 'umum', 'mainan', 'biasa', 'Bagian pribadi harus dijaga dan tidak boleh disentuh sembarang orang.'],
              ['Contoh sentuhan yang BOLEH dan sopan adalah', 'bersalaman dengan tangan', 'memukul teman', 'mencubit keras', 'menyentuh bagian pribadi', 'Bersalaman adalah tanda hormat dan ramah.'],
              ['Bagian tubuh berikut yang TIDAK boleh disentuh orang lain adalah', 'dada dan area tertutup baju dalam', 'telapak tangan saat salaman', 'sepatu', 'tas sekolah', 'Bagian tertutup pakaian dalam tidak boleh disentuh orang lain.'],
              ['Selain area tertutup baju dalam, bagian wajah yang tidak boleh disentuh sembarangan adalah', 'mulut', 'topi', 'kacamata', 'kerah baju', 'Mulut, dada, kemaluan, dan pantat adalah zona pribadi.'],
              ['Jika ada orang mencoba menyentuh bagian tubuh pribadimu, hal pertama yang dilakukan adalah', 'berkata TIDAK! dengan tegas', 'diam saja ketakutan', 'ikut pergi bersamanya', 'merahasiakannya', 'Anak harus berani menolak tegas, lari, dan melapor.'],
              ['Setelah menolak dan berlari dari orang yang tidak sopan, segera lapor kepada', 'orang tua atau guru', 'orang asing lain', 'tidak cerita siapa-siapa', 'kucing di jalan', 'Ayah, ibu, dan guru akan melindungimu.'],
              ['Siapa yang boleh memeriksa tubuhmu saat sakit di puskesmas?', 'dokter yang didampingi orang tua', 'orang asing di jalan', 'teman main', 'siapa saja', 'Pemeriksaan dokter selalu didampingi ayah atau ibu.'],
              ['Jika ada orang tidak dikenal menawari permen dan mengajak naik motor, sikapmu', 'menolak dan segera menjauh ke guru/orang tua', 'langsung ikut naik', 'menerima permennya', 'diam di pojok sepi', 'Jangan pernah ikut orang asing tanpa izin orang tua.'],
              ['Menutup pintu kamar mandi saat mandi atau ganti baju bertujuan untuk', 'menjaga privasi dan kesopanan tubuh', 'biar gelap', 'biar air penuh', 'bermain petak umpet', 'Mengganti baju dilakukan di tempat tertutup.'],
              ['Pakaian yang sopan berguna untuk', 'melindungi dan menutup tubuh', 'pamer kekayaan', 'mengotori badan', 'supaya berat', 'Pakaian melindungi dari panas, dingin, dan menjaga kehormatan.'],
              ['Di dalam lagu anak "Sentuhan Boleh", bagian yang boleh disentuh adalah', 'kepala, tangan, kaki', 'mulut dan dada', 'bagian baju dalam', 'semua bagian', 'Kepala, tangan, kaki boleh disentuh dengan kasih sayang dan sopan.'],
              ['Jika sepulang sekolah ayah/ibu belum menjemput, kita menunggu di', 'dalam area sekolah dekat guru/satpam', 'pinggir jalan raya jauh', 'ikut orang tidak dikenal', 'jalan pulang sendiri tanpa izin', 'Menunggu di dalam sekolah jauh lebih aman.'],
              ['Mencium atau memeluk teman secara paksa adalah perilaku', 'tidak boleh (tidak sopan)', 'bagus sekali', 'wajib dilakukan', 'lucu', 'Kita juga harus menghormati batas tubuh teman.'],
              ['Jika seseorang menyuruhmu "jangan bilang ibu ya" setelah berbuat aneh, kamu harus', 'tetap bercerita jujur kepada ibu/ayah', 'menuruti rahasianya', 'takut bicara', 'ikut lagi besok', 'Rahasia yang membuat tidak nyaman wajib diceritakan ke orang tua.'],
              ['Menghafal nama lengkap ayah, ibu, dan nomor telepon penting untuk', 'keamanan jika tersesat atau darurat', 'lomba lari', 'menggambar', 'bermain game', 'Informasi darurat membantu petugas menghubungi orang tua.'],
              ['Bersalaman dan mencium tangan orang tua sebelum berangkat sekolah adalah', 'sentuhan aman dan tanda hormat', 'sentuhan berbahaya', 'larangan', 'kesalahan', 'Salim kepada orang tua adalah budaya sopan santun Indonesia.'],
              ['Alat indra di kepala yang digunakan untuk mendengar adalah', 'telinga', 'hidung', 'mata', 'lidah', 'Telinga ada dua di kanan dan kiri kepala.'],
              ['Alat indra yang digunakan untuk mencium bau adalah', 'hidung', 'mata', 'telinga', 'tangan', 'Hidung untuk bernapas dan mencium aroma.'],
              ['Alat indra untuk mengecap rasa manis, asin, asam, pahit adalah', 'lidah', 'kulit', 'hidung', 'mata', 'Lidah berada di dalam mulut.'],
              ['Cara bersyukur atas tubuh yang sehat pemberian Tuhan adalah', 'merawat dan menjaga tubuh dengan baik', 'jajan sembarangan', 'tidak mau mandi', 'bermain berbahaya', 'Menjaga tubuh aman dan bersih adalah bentuk syukur.']
            ]
          },
          {
            subBabNo: 2,
            judul: 'Menjaga Kebersihan Diri dan Pakaian',
            atp: 'Peserta didik dapat menyebutkan cara merawat kebersihan badan, rambut, gigi, kuku, dan pakaian.',
            imgKey: 'masjid',
            imgCaption: 'Air bersih dan kebiasaan rapi menjaga tubuh tetap sehat setiap hari (Ilustrasi AI).',
            imgPrompt: 'Flat vector kids illustration, sparkling clean water taps in bright tidy courtyard, pure white background, no text',
            pengertian: 'Kebersihan diri adalah usaha merawat seluruh anggota tubuh dan pakaian setiap hari agar bersih, wangi, rapi, dan bebas kuman penyakit.',
            contoh: [
              'Mandi 2 kali sehari (pagi dan sore) memakai sabun.',
              'Menggosok gigi setelah sarapan dan sebelum tidur malam.',
              'Keramas secara teratur memakai sampo dan memotong kuku setiap minggu.',
              'Mencuci dan mengganti pakaian dalam, seragam, serta kaus kaki yang kotor.'
            ],
            pemantik: ['Kapan saja waktu terbaik menggosok gigi?', 'Apa yang terjadi jika kaus kaki dipakai seminggu tanpa dicuci?'],
            kosakata: [
              { istilah: 'Kuman', arti: 'Makhluk sangat kecil penyebab penyakit', contohKalimat: 'Sabun membersihkan kuman di tangan.' },
              { istilah: 'Keramas', arti: 'Mencuci rambut dengan sampo', contohKalimat: 'Keramas membuat rambut bersih dan wangi.' },
              { istilah: 'Gigi berlubang', arti: 'Kerusakan gigi akibat jarang sikat gigi', contohKalimat: 'Kurangi permen agar gigi tidak berlubang.' }
            ],
            tabel: {
              judul: 'Jadwal Merawat Diri',
              headers: ['Kegiatan', 'Alat', 'Frekuensi'],
              rows: [
                ['Mandi', 'Air bersih, sabun, handuk', '2 kali sehari'],
                ['Sikat gigi', 'Sikat gigi & pasta gigi', 'Minimal 2 kali sehari'],
                ['Keramas', 'Air & sampo', '2–3 kali seminggu'],
                ['Potong kuku', 'Gunting kuku', '1 kali seminggu'],
                ['Cuci tangan', 'Air mengalir & sabun', 'Sebelum makan, usai bermain/WC']
              ]
            },
            hafalkan: [
              'Mandi minimal 2 kali sehari: pagi dan sore.',
              'Menggosok gigi setelah sarapan dan sebelum tidur malam.',
              'Cuci tangan pakai sabun dengan air mengalir sebelum makan.',
              'Potong kuku secara rutin minimal seminggu sekali.',
              'Baju kotor dan berkeringat harus segera diganti dan dicuci.'
            ],
            tahukahKamu: 'Mencuci tangan pakai sabun selama 20 detik (sepanjang menyanyi lagu "Selamat Ulang Tahun" dua kali) sangat ampuh mengusir kuman!',
            qaPairs: [
              ['Waktu yang tepat menggosok gigi minimal 2 kali sehari adalah', 'sesudah makan pagi dan sebelum tidur malam', 'saat sedang tidur', 'sebulan sekali', 'sebelum makan permen saja', 'Menyikat gigi sebelum tidur membersihkan sisa makanan semalaman.'],
              ['Mandi menggunakan sabun bertujuan untuk membersihkan tubuh dari', 'keringat, debu, dan kuman', 'air bersih', 'baju baru', 'rambut', 'Sabun mengangkat kotoran dan bakteri di kulit.'],
              ['Agar rambut bersih, tidak gatal, dan wangi, kita keramas memakai', 'sampo', 'pasta gigi', 'sabun cuci baju', 'minyak goreng', 'Sampo khusus dibuat untuk membersihkan rambut dan kulit kepala.'],
              ['Alat yang aman untuk memotong kuku panjang adalah', 'gunting kuku', 'pisau dapur', 'gigi (digigit)', 'silet', 'Mintalah bantuan orang tua saat memotong kuku.'],
              ['Akibat jika malas menyikat gigi dan suka makan permen adalah', 'gigi berlubang dan sakit gigi', 'gigi makin putih', 'suara makin merdu', 'tumbuh tinggi', 'Sisa gula mengundang kuman perusak gigi.'],
              ['Mencuci tangan paling efektif menggunakan', 'sabun dan air mengalir', 'air kotor di ember', 'tisu kering saja', 'lap meja', 'Sabun dan air mengalir membilas kuman dengan bersih.'],
              ['Kapan kita wajib mencuci tangan?', 'sebelum makan dan setelah dari toilet', 'hanya hari Minggu', 'saat tidur', 'setahun sekali', 'Cuci tangan mencegah diare dan sakit perut.'],
              ['Kaus kaki sekolah yang basah keringat sebaiknya', 'dicuci dan diganti yang bersih', 'dipakai terus sebulan', 'disimpan di bawah bantal', 'dimasukkan kotak makan', 'Kaus kaki kotor menimbulkan bau dan jamur kaki.'],
              ['Sikat gigi dan handuk adalah barang pribadi, artinya', 'tidak boleh dipakai bergantian', 'boleh dipakai sekelas', 'dipakai bersama tetangga', 'dibuang tiap jam', 'Berbagi sikat gigi/handuk bisa menularkan kuman.'],
              ['Sepulang sekolah, seragam yang sudah dipakai sebaiknya', 'diganti dengan baju rumah', 'dipakai tidur sampai besok', 'dipakai main lumpur', 'dibuang', 'Mengganti baju menjaga seragam awet dan tubuh nyaman.'],
              ['Membersihkan pakaian kotor dilakukan dengan cara', 'dicuci memakai deterjen lalu dijemur', 'disemprot parfum saja', 'dilipat langsung', 'disimpan di lemari', 'Deterjen dan sinar matahari membunuh kuman di kain.'],
              ['Agar baju rapi dan tidak kusut setelah kering, baju dapat', 'disetrika', 'diremas', 'diinjak', 'digunting', 'Menyetrika dilakukan oleh orang dewasa karena setrika panas.'],
              ['Penyakit sakit perut sering muncul jika kita makan dengan tangan', 'kotor tidak dicuci', 'bersih bersabun', 'kering dan rapi', 'memakai sendok bersih', 'Kuman dari tangan kotor masuk bersama makanan.'],
              ['Membersihkan hidung saat pilek sebaiknya menggunakan', 'tisu atau saputangan bersih', 'ujung baju seragam', 'tirai kelas', 'tangan lalu diusap ke meja', 'Buang tisu bekas ke tempat sampah lalu cuci tangan.'],
              ['Saat bersin atau batuk di depan teman, kita tutup mulut dengan', 'siku bagian dalam atau tisu', 'biarkan terbuka lebar', 'hadap ke wajah teman', 'tidak perlu ditutup', 'Etika batuk mencegah penularan flu.'],
              ['Rambut yang panjang dan acak-acakan sebaiknya dirapikan memakai', 'sisir', 'sikat WC', 'penggaris', 'sapu', 'Menyisir rambut membuat penampilan rapi.'],
              ['Membersihkan daun telinga bagian luar dilakukan memakai', 'kain lembut basah hangat', 'lidah', 'peniti tajam', 'batang kayu', 'Jangan mengorek bagian dalam telinga dengan benda keras.'],
              ['Sepatu kain sekolah yang berlumpur dibersihkan dengan', 'disikat, dicuci, dan dijemur', 'dimasukkan kulkas', 'disembunyikan di kasur', 'dicoret spidol', 'Sepatu bersih nyaman dan tidak berbau.'],
              ['Mencuci kaki sebelum naik ke tempat tidur membuat', 'kasur bersih dan tidur nyenyak', 'kasur basah kuyup', 'kaki kotor', 'mudah sakit', 'Kebiasaan cuci tangan, kaki, dan gosok gigi sebelum tidur sangat baik.'],
              ['Peribahasa yang tepat tentang kebersihan adalah: bersih pangkal', 'sehat', 'malas', 'kaya mendadak', 'lapar', 'Hidup bersih membuat kita selalu sehat.']
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'seni',
    nama: 'Seni Budaya (Seni Rupa)',
    namaPendek: 'Seni Rupa',
    ikon: 'palette',
    warna: '#7c3aed',
    warnaTeks: '#ffffff',
    opsional: false,
    bukuAcuan: 'Buku Panduan Guru Seni Rupa untuk SD Kelas I',
    tahunBuku: 2021,
    penerbit: 'Pusat Kurikulum dan Perbukuan, Kemendikbudristek',
    penulis: 'Dewi Miranti Amri & Rizki Raindriati',
    urlBuku: 'https://buku.kemdikbud.go.id',
    deskripsi: 'Mengenal bentuk 3 dimensi, membuat model bangunan dari kardus bekas, tekstur & kolase alam, serta warna primer dan campuran.',
    bab: [
      {
        babNo: 5,
        judul: 'Membuat Model Bangunan',
        ikon: 'box',
        halamanBuku: 'Unit 11–12 (Model Bangunan & Tata Kota), Semester Genap',
        cp: 'Elemen Menciptakan: Mengenal bentuk geometris 3 dimensi dan merakit model bangunan sederhana dari bahan bekas di sekitar.',
        verifikasi: true,
        subBab: [
          {
            subBabNo: 1,
            judul: 'Mengenal Bentuk 3 Dimensi',
            atp: 'Peserta didik dapat membedakan karya 2 dimensi (datar) dan 3 dimensi (punya ruang/volume).',
            imgKey: 'sidoarjo',
            imgCaption: 'Candi Pari dan rumah memiliki bentuk bangunan 3 dimensi yang kokoh (Ilustrasi AI).',
            imgPrompt: 'Flat vector kids illustration, small red brick historical temple and tidy house showing 3D block shapes, white background, no text',
            pengertian: 'Bentuk 3 dimensi (3D) adalah bentuk yang memiliki panjang, lebar, dan tinggi sehingga bisa dilihat dari depan, samping, dan belakang.',
            contoh: [
              'Kubus: dadu, rubik, kotak kado persegi.',
              'Balok: kotak pasta gigi, kardus sepatu, batu bata Candi Pari.',
              'Tabung: kaleng susu, gelas, gulungan tisu.',
              'Bola: bola sepak, kelereng, jeruk. Kerucut: topi ulang tahun.'
            ],
            pemantik: ['Apa bedanya gambar rumah di kertas dengan mainan rumah dari kardus?', 'Benda apa di kelas yang berbentuk balok?'],
            kosakata: [
              { istilah: '2 Dimensi', arti: 'Karya datar hanya dilihat dari depan', contohKalimat: 'Lukisan dan foto adalah karya 2 dimensi.' },
              { istilah: '3 Dimensi', arti: 'Karya beruang, bisa dipegang dan dilihat segala arah', contohKalimat: 'Patung dan rumah kardus adalah 3 dimensi.' },
              { istilah: 'Geometris', arti: 'Bentuk teratur seperti kotak, bulat, segitiga', contohKalimat: 'Batu bata berbentuk balok geometris.' }
            ],
            tabel: {
              judul: 'Bentuk 3 Dimensi di Sekitar Kita',
              headers: ['Nama Bentuk', 'Contoh Benda Nyata'],
              rows: [
                ['Kubus', 'Dadu, kotak rubik'],
                ['Balok', 'Kardus sepatu, kotak tisu, penghapus'],
                ['Tabung', 'Botol minum, kaleng, gelas'],
                ['Kerucut', 'Topi ulang tahun, nasi tumpeng'],
                ['Bola', 'Bola plastik, kelereng, semangka']
              ]
            },
            hafalkan: [
              'Karya 2 dimensi (datar): gambar, lukisan, foto, kolase kertas.',
              'Karya 3 dimensi (beruang): patung, model rumah, vas bunga, celengan.',
              'Bentuk 3D dasar: kubus, balok, tabung, kerucut, dan bola.',
              'Karya 3D memiliki panjang, lebar, dan tinggi.',
              'Batu bata merah Candi Pari di Porong berbentuk balok.'
            ],
            tahukahKamu: 'Nasi tumpeng tradisional Jawa berbentuk kerucut yang melambangkan rasa syukur kepada Tuhan!',
            qaPairs: [
              ['Karya seni yang memiliki panjang, lebar, dan tinggi (beruang) disebut', '3 dimensi', '1 dimensi', '2 dimensi', 'garis lurus', 'Benda 3 dimensi bisa dilihat dari segala sisi.'],
              ['Karya seni yang datar dan hanya dilihat dari depan disebut', '2 dimensi', '3 dimensi', '4 dimensi', 'ruang', 'Contoh 2 dimensi: gambar di buku, lukisan, foto.'],
              ['Contoh karya seni 3 dimensi adalah', 'patung dan model rumah kardus', 'gambar di kertas', 'foto keluarga', 'stiker datar', 'Patung dan maket memiliki volume/ruang.'],
              ['Dadu dan mainan rubik berbentuk', 'kubus', 'tabung', 'bola', 'kerucut', 'Semua sisi kubus berbentuk persegi sama besar.'],
              ['Kardus sepatu dan kotak pasta gigi berbentuk', 'balok', 'bola', 'kerucut', 'lingkaran', 'Balok punya sisi panjang dan lebar.'],
              ['Kaleng susu dan gelas minum berbentuk', 'tabung', 'kubus', 'kerucut', 'segitiga', 'Tabung beralas dan bertutup lingkaran.'],
              ['Topi ulang tahun dan nasi tumpeng berbentuk', 'kerucut', 'kubus', 'balok', 'tabung', 'Kerucut memiliki alas bulat dan ujung lancip.'],
              ['Kelereng dan bola sepak berbentuk', 'bola', 'kubus', 'balok', 'kerucut', 'Bola berbentuk bulat utuh seperti lingkaran 3D.'],
              ['Batu bata merah penyusun Candi Pari di Porong berbentuk', 'balok', 'bola', 'kerucut', 'tabung', 'Batu bata berbentuk balok agar mudah disusun rapat.'],
              ['Lukisan pemandangan di atas kertas gambar termasuk karya', '2 dimensi', '3 dimensi', 'patung', 'bangunan', 'Kertas gambar bersifat datar (2D).'],
              ['Benda yang dapat menggelinding dengan mudah di lantai adalah', 'bola', 'kubus', 'balok', 'lemari', 'Permukaan lengkung bola mudah menggelinding.'],
              ['Atap rumah joglo atau rumah biasa sering berbentuk seperti', 'limas / prisma segitiga', 'bola', 'tabung', 'kelereng', 'Atap miring agar air hujan mudah mengalir turun.'],
              ['Berapa sisi datar yang dimiliki kubus (seperti dadu)?', '6 sisi', '2 sisi', '3 sisi', '10 sisi', 'Dadu memiliki angka 1 sampai 6 pada 6 sisinya.'],
              ['Gulungan karton tisu bekas berbentuk', 'tabung', 'kubus', 'bola', 'kerucut', 'Gulungan tisu berbentuk tabung berongga.'],
              ['Untuk membuat model bangunan rumah dari barang bekas, kita bisa memakai', 'kardus bekas kemasan', 'air minum', 'asap', 'kapas basah', 'Kardus bekas mudah dipotong dan ditempel.'],
              ['Orang yang ahli merancang gambar bangunan dan rumah disebut', 'arsitek', 'dokter', 'nelayan', 'koki', 'Arsitek merancang bentuk bangunan agar kuat dan indah.'],
              ['Penghapus karet berbentuk kotak panjang adalah contoh', 'balok', 'bola', 'kerucut', 'tabung', 'Sisi-sisinya persegi panjang seperti balok.'],
              ['Celengan berbentuk silinder dari kaleng bekas adalah contoh', 'tabung', 'kubus', 'limas', 'bola', 'Kaleng silinder berbentuk tabung.'],
              ['Karya 3 dimensi bisa diamati dari', 'depan, belakang, samping, dan atas', 'depan saja', 'tidak bisa dilihat', 'dalam kertas saja', 'Karena memiliki ruang, benda 3D bisa diputar dan dilihat dari berbagai arah.'],
              ['Menggunakan kardus bekas untuk prakarya membantu', 'mengurangi sampah (daur ulang)', 'menambah sampah', 'mengotori sungai', 'memboroskan uang', 'Daur ulang kreatif ramah lingkungan.']
            ]
          },
          {
            subBabNo: 2,
            judul: 'Merakit Bangunan dari Kardus Bekas',
            atp: 'Peserta didik dapat menyebutkan alat, bahan, dan langkah aman membuat maket bangunan dari kardus bekas.',
            imgKey: 'seni',
            imgCaption: 'Siswa berkreasi membuat model bangunan kardus, kolase daun, dan warna primer (Ilustrasi AI).',
            imgPrompt: 'Flat vector kids illustration, neat colorful cardboard house model craft with glue and safety scissors, white background, no text',
            pengertian: 'Merakit model bangunan (maket) adalah menyusun dan menempelkan kotak-kotak bekas seperti kardus susu, odol, dan tisu menjadi bentuk rumah, sekolah, atau gedung kecil.',
            contoh: [
              'Kardus susu UHT kecil jadi badan rumah.',
              'Karton dilipat dua jadi atap segitiga.',
              'Gulungan tisu jadi menara masjid atau pohon.',
              'Dihias dengan kertas origami untuk pintu dan jendela.'
            ],
            pemantik: ['Kardus bekas apa yang ada di rumahmu?', 'Bagaimana cara aman memakai gunting saat prakarya?'],
            kosakata: [
              { istilah: 'Daur ulang', arti: 'Mengolah barang bekas jadi berguna lagi', contohKalimat: 'Kardus bekas didaur ulang jadi mainan rumah.' },
              { istilah: 'Maket', arti: 'Model tiruan bangunan berukuran kecil', contohKalimat: 'Kami membuat maket sekolah kelas 1.' },
              { istilah: 'Perekat', arti: 'Bahan untuk menempel (lem, selotip)', contohKalimat: 'Gunakan lem kertas untuk menempel jendela.' }
            ],
            tabel: {
              judul: 'Alat dan Bahan Prakarya Bangunan',
              headers: ['Bahan Bekas', 'Alat Bantu'],
              rows: [
                ['Kardus obat / pasta gigi / susu', 'Gunting tumpul khusus anak'],
                ['Gulungan tisu, tutup botol', 'Lem kertas / lem kayu putih / selotip'],
                ['Kertas warna (origami) / koran', 'Pensil, penggaris, krayon/spidol']
              ]
            },
            hafalkan: [
              'Merakit bangunan memakai bahan bekas termasuk kegiatan daur ulang.',
              'Alat pemotong kertas untuk anak kelas 1 adalah gunting berujung tumpul.',
              'Bahan perekat: lem kertas, lem putih (PVAc), dan selotip.',
              'Saat menggunting harus hati-hati, duduk tenang, dan tidak bercanda.',
              'Setelah selesai prakarya, bersihkan potongan kertas ke tempat sampah.'
            ],
            tahukahKamu: 'Banyak miniatur Candi Pari dibuat siswa sekolah dasar di Sidoarjo memakai kardus bekas dan kertas warna cokelat bata!',
            qaPairs: [
              ['Tiruan bangunan dalam ukuran kecil disebut', 'maket (model bangunan)', 'puisi', 'lagu', 'resep', 'Maket membantu melihat bentuk bangunan secara 3D.'],
              ['Mengolah kardus bekas menjadi mainan rumah disebut', 'daur ulang', 'pemborosan', 'pembakaran', 'pencemaran', 'Daur ulang mengurangi timbunan sampah.'],
              ['Alat yang dipakai untuk memotong kertas adalah', 'gunting', 'sendok', 'penghapus', 'lem', 'Gunakan gunting berujung tumpul agar aman bagi anak.'],
              ['Untuk anak kelas 1, ujung gunting yang aman berbentuk', 'tumpul (membulat)', 'sangat runcing', 'bergerigi tajam', 'seperti jarum', 'Gunting tumpul mengurangi risiko tertusuk.'],
              ['Bahan yang digunakan untuk menempel kertas ke kardus adalah', 'lem atau selotip', 'air putih', 'pasir', 'kapur', 'Lem dan selotip adalah bahan perekat.'],
              ['Jika ingin membuat atap rumah berbentuk miring, kertas karton cukup', 'dilipat menjadi dua', 'diremas bulat', 'dicelup air', 'dirobek kecil-kecil', 'Lipatan dua membentuk atap prisma segitiga.'],
              ['Saat menyerahkan gunting kepada teman, bagian yang diarahkan ke teman adalah', 'gagang (pegangan) gunting', 'ujung pisau gunting', 'dilempar saja', 'terbuka lebar', 'Pegang ujung tertutup dan berikan gagangnya agar aman.'],
              ['Untuk membuat dinding rumah tampak ceria, kardus dapat dihias dengan', 'kertas warna atau dicat/diwarnai', 'lumpur kotor', 'sisa nasi', 'sampah basah', 'Kertas origami dan cat warna membuat karya indah.'],
              ['Bentuk potongan kertas untuk jendela rumah biasanya', 'persegi atau persegi panjang', 'bintang 10', 'garis tipis saja', 'tidak berbentuk', 'Jendela umumnya berbentuk kotak segi empat.'],
              ['Agar potongan kardus bekas tidak berserakan setelah prakarya, kita', 'membuang sisa kertas ke tempat sampah', 'meninggalkan di bawah meja', 'meniup ke meja teman', 'memasukkan ke laci', 'Merapikan alat melatih disiplin dan kebersihan.'],
              ['Jika kardus terlalu tebal dan keras dipotong, kita sebaiknya', 'meminta bantuan guru atau orang tua', 'menggigit kardus', 'memakai pisau dapur besar', 'menangis', 'Pemotong tajam (cutter) hanya boleh dipakai orang dewasa.'],
              ['Tutup botol plastik bekas pada maket kota bisa dimanfaatkan sebagai', 'roda mobil atau lampu taman', 'kaca jendela datar', 'atap panjang', 'lem', 'Tutup botol berbentuk bulat kecil cocok jadi roda.'],
              ['Untuk membuat garis lurus sebelum menggunting kertas, gunakan', 'pensil dan penggaris', 'krayon tumpul tanpa alat', 'jari kaki', 'penghapus', 'Penggaris menghasilkan garis potongan yang rapi.'],
              ['Jika ingin membuat model Candi Pari, warna cat yang paling cocok adalah', 'merah bata / cokelat kemerahan', 'biru neon', 'ungu muda', 'hijau tua', 'Candi Pari di Porong terbuat dari batu bata merah.'],
              ['Urutan langkah membuat model rumah: (1) hias jendela (2) siapkan kardus (3) tempel atap', '2 - 3 - 1', '1 - 2 - 3', '3 - 2 - 1', '1 - 3 - 2', 'Siapkan bahan, rakit atap, lalu hias detailnya.'],
              ['Tangan yang lengket terkena lem setelah berkarya dibersihkan dengan', 'mencuci tangan memakai air dan sabun', 'mengelap ke baju teman', 'mengelap ke rambut', 'dibiarkan saja', 'Sabun membersihkan sisa lem dengan cepat.'],
              ['Berapa maksimal orang dewasa yang boleh memakai cutter tajam di kelas?', 'hanya guru/orang dewasa', 'semua anak kelas 1', 'adik TK', 'sambil berlari', 'Cutter sangat tajam dan berbahaya bagi anak usia 6–7 tahun.'],
              ['Agar maket rumah bisa berdiri kokoh, bagian dasar (alas) bisa memakai', 'karton tebal rata', 'kertas tisu tipis', 'plastik kresek', 'air', 'Alas karton tebal menyangga seluruh model bangunan.'],
              ['Memuji karya teman yang bagus adalah sikap', 'menghargai karya orang lain', 'iri hati', 'sombong', 'mengejek', 'Apresiasi membuat teman semangat berkarya.'],
              ['Salah satu contoh bahan bekas berbentuk kotak kecil di rumah adalah', 'kotak pasta gigi', 'kulit pisang', 'daun basah', 'air hujan', 'Kotak pasta gigi bersih dan mudah dirakit.']
            ]
          }
        ]
      },
      {
        babNo: 6,
        judul: 'Membuat Karya dari Alam',
        ikon: 'leaf',
        halamanBuku: 'Unit 13–14 (Garis, Tekstur & Kolase Alam), Semester Genap',
        cp: 'Elemen Mengalami & Menciptakan: Mengenal tekstur benda alam (kasar/halus) dan membuat kolase sederhana dari daun kering atau biji-bijian.',
        verifikasi: true,
        subBab: [
          {
            subBabNo: 1,
            judul: 'Tekstur dan Pola Daun',
            atp: 'Peserta didik dapat membedakan tekstur kasar dan halus serta membuat teknik gosok (frottage) daun.',
            imgKey: 'seni',
            imgCaption: 'Beragam karya seni rupa anak kelas 1 dari tekstur daun dan bahan alam (Ilustrasi AI).',
            imgPrompt: 'Flat vector kids illustration, assorted green and autumn fallen leaves collage art on white paper, pure white background, no text',
            pengertian: 'Tekstur adalah rasa permukaan suatu benda saat diraba dengan jari tangan, misalnya halus, kasar, licin, atau lembut.',
            contoh: [
              'Permukaan halus: kaca jendela, kertas buku, kulit apel.',
              'Permukaan kasar: kulit pohon, batu bata, kulit salak, tulang daun bagian bawah.',
              'Permukaan lembut: kapas, bulu kucing, kain handuk.',
              'Teknik gosok (frottage): meletakkan daun di bawah kertas lalu menggosok krayon di atasnya.'
            ],
            pemantik: ['Bagaimana rasa kulit pohon mangga saat kamu raba?', 'Apa indra tubuh kita untuk merasakan tekstur benda?'],
            kosakata: [
              { istilah: 'Tekstur', arti: 'Sifat kasar atau halusnya permukaan benda', contohKalimat: 'Batu bata memiliki tekstur kasar.' },
              { istilah: 'Frottage', arti: 'Teknik menggosok krayon di atas kertas beralas benda bertekstur', contohKalimat: 'Hasil gosokan daun memunculkan pola tulang daun.' },
              { istilah: 'Tulang daun', arti: 'Garis-garis urat pada helai daun', contohKalimat: 'Tulang daun tampak jelas di bagian bawah daun.' }
            ],
            tabel: {
              judul: 'Contoh Tekstur Benda',
              headers: ['Tekstur', 'Contoh Benda'],
              rows: [
                ['Halus / licin', 'Kaca, cermin, keramik, kertas HVS, kulit mangga'],
                ['Kasar', 'Kulit salak, kulit durian, batu kerikil, batang pohon, parutan'],
                ['Lembut / empuk', 'Kapas, bantal, bulu kelinci, boneka kain']
              ]
            },
            hafalkan: [
              'Tekstur dirasakan dengan indra peraba, yaitu kulit (jari tangan).',
              'Jenis tekstur: halus, kasar, licin, dan lembut.',
              'Contoh benda kasar: kulit salak, batu bata, kulit kayu, ampelas.',
              'Contoh benda halus: kaca, kertas, piring keramik.',
              'Teknik gosok (frottage) memakai kertas tipis, daun/koin, dan pensil/krayon.'
            ],
            tahukahKamu: 'Selain daun, uang logam (koin) juga bisa digosok dengan pensil di bawah kertas hingga muncul gambarnya!',
            qaPairs: [
              ['Kasar atau halusnya permukaan suatu benda disebut', 'tekstur', 'suara', 'aroma', 'berat', 'Tekstur dapat kita rasakan saat meraba permukaan benda.'],
              ['Indra tubuh kita untuk merasakan tekstur adalah', 'kulit (tangan)', 'telinga', 'hidung', 'lidah', 'Kulit adalah indra peraba.'],
              ['Contoh benda yang memiliki tekstur HALUS adalah', 'kaca jendela dan kertas', 'kulit salak', 'batu bata', 'kulit pohon', 'Kaca dan kertas terasa halus saat diraba.'],
              ['Contoh benda yang memiliki tekstur KASAR adalah', 'kulit kayu dan batu kerikil', 'cermin', 'kapas', 'plastik mulus', 'Permukaan kulit kayu dan batu terasa tidak rata (kasar).'],
              ['Contoh benda yang memiliki tekstur LEMBUT adalah', 'kapas dan bulu kelinci', 'batu karang', 'paku besi', 'ampelas', 'Kapas terasa empuk dan lembut.'],
              ['Lawan kata dari tekstur "kasar" adalah', 'halus', 'tinggi', 'merah', 'panas', 'Kasar berlawanan dengan halus.'],
              ['Buah yang kulitnya terasa kasar bersisik adalah', 'salak', 'apel', 'anggur', 'tomat', 'Kulit buah salak bersisik dan kasar.'],
              ['Buah yang kulitnya halus licin adalah', 'apel dan anggur', 'durian', 'salak', 'nanas', 'Apel dan anggur berkulit halus.'],
              ['Teknik memindahkan pola daun dengan menggosok krayon di atas kertas disebut', 'teknik gosok (frottage)', 'melipat', 'menganyam', 'memahat', 'Frottage memunculkan motif tulang daun dengan mudah.'],
              ['Saat membuat teknik gosok daun, daun diletakkan di ... kertas.', 'bawah', 'atas', 'samping', 'dalam tas', 'Daun di bawah kertas tipis, lalu atasnya digosok miring.'],
              ['Agar pola tulang daun tercetak jelas, bagian daun yang menghadap ke atas adalah', 'bagian bawah daun (tulang daun menonjol)', 'bagian atas licin', 'tangkai dipatahkan', 'daun dibakar', 'Urat/tulang daun lebih menonjol di sisi bawah.'],
              ['Selain daun, benda berikut yang seru untuk teknik gosok adalah', 'uang logam (koin)', 'air putih', 'awan', 'api', 'Koin punya gambar timbul yang jelas saat digosok pensil.'],
              ['Daun yang paling baik diambil untuk prakarya agar tidak merusak pohon adalah', 'daun yang sudah gugur di tanah', 'mencabut semua daun muda', 'mematahkan dahan', 'menebang pohon', 'Mengambil daun gugur menjaga tanaman tetap hidup subur.'],
              ['Alat mewarnai yang cocok untuk menggosok tekstur daun adalah', 'krayon atau pensil warna', 'cat air encer', 'spidol basah', 'lem cair', 'Krayon digosok miring memberi hasil tekstur terbaik.'],
              ['Kulit buah durian memiliki tekstur', 'kasar dan berduri tajam', 'halus licin', 'lembut seperti kapas', 'rata seperti kaca', 'Hati-hati saat memegang durian karena durinya tajam.'],
              ['Lantai keramik ruang kelas memiliki tekstur', 'halus dan licin', 'sangat kasar berduri', 'berbulu', 'empuk', 'Keramik halus agar mudah disapu dan dipel.'],
              ['Garis-garis urat yang membentuk pola pada daun disebut', 'tulang daun', 'batang besi', 'akar pohon', 'biji daun', 'Tulang daun menguatkan helai daun.'],
              ['Kertas ampelas yang dipakai tukang kayu bertekstur', 'kasar', 'licin', 'empuk', 'cair', 'Ampelas kasar dipakai menghaluskan kayu.'],
              ['Pola gambar yang diulang-ulang dengan teratur (daun–bunga–daun–bunga) disebut', 'pola berulang', 'coretan acak', 'warna tunggal', 'garis putus', 'Pengulangan teratur menciptakan irama visual yang indah.'],
              ['Bulu pada handuk mandi terasa', 'lembut', 'tajam', 'keras seperti batu', 'licin seperti kaca', 'Handuk lembut nyaman untuk kulit.']
            ]
          },
          {
            subBabNo: 2,
            judul: 'Kolase Bahan Alam',
            atp: 'Peserta didik dapat membuat karya kolase dari daun kering, ranting kecil, atau biji-bijian.',
            imgKey: 'seni',
            imgCaption: 'Kolase daun kering, model kardus, dan palet cat warna karya siswa kelas 1 (Ilustrasi AI).',
            imgPrompt: 'Flat vector kids illustration, elementary students crafting dried leaf collage and primary paint palette, white background, no text',
            pengertian: 'Kolase adalah karya seni menempelkan berbagai potongan bahan (seperti daun kering, biji-bijian, bunga kering, atau kertas) pada pola gambar.',
            contoh: [
              'Kolase gambar ikan bandeng Sidoarjo dari daun kering.',
              'Kolase gambar kupu-kupu memakai biji kacang hijau dan jagung.',
              'Kolase pemandangan memakai ranting kecil dan kelopak bunga kering.',
              'Kolase memakai cangkang telur bersih yang dihancurkan kecil.'
            ],
            pemantik: ['Bahan alam apa di halaman rumah yang bisa ditempel jadi kolase?', 'Kenapa daun kering lebih baik dipakai daripada daun basah?'],
            kosakata: [
              { istilah: 'Kolase', arti: 'Karya seni tempel dari aneka bahan pada gambar', contohKalimat: 'Rani membuat kolase kupu-kupu dari daun.' },
              { istilah: 'Bahan alam', arti: 'Bahan yang berasal langsung dari alam', contohKalimat: 'Biji jagung dan daun kering adalah bahan alam.' },
              { istilah: 'Sketsa', arti: 'Gambar rancangan awal dengan pensil', contohKalimat: 'Buat sketsa ikan sebelum menempel biji.' }
            ],
            tabel: {
              judul: 'Bahan Alam vs Bahan Buatan untuk Kolase',
              headers: ['Bahan Alam', 'Bahan Buatan'],
              rows: [
                ['Daun kering, kelopak bunga kering', 'Kertas origami / majalah bekas'],
                ['Biji kacang hijau, jagung, kedelai, beras', 'Kancing baju plastik'],
                ['Ranting kecil, cangkang telur, pasir', 'Pita kain, manik-manik']
              ]
            },
            hafalkan: [
              'Kolase adalah karya seni dengan teknik menempel aneka bahan.',
              'Kolase umumnya termasuk karya seni 2 dimensi.',
              'Contoh bahan alam: daun kering, biji-bijian, ranting, bunga kering, cangkang telur.',
              'Langkah kolase: buat sketsa gambar → oles lem → tempel bahan rapi → keringkan.',
              'Gunakan lem putih (lem kayu/PVAc) agar biji-bijian menempel kuat.'
            ],
            tahukahKamu: 'Daun kering yang sudah gugur warnanya cokelat keemasan, sangat indah dan tidak mudah membusuk saat ditempel!',
            qaPairs: [
              ['Karya seni rupa dengan cara menempelkan berbagai bahan pada pola gambar disebut', 'kolase', 'melukis cat', 'menyanyi', 'menari', 'Kolase memadukan aneka bahan dengan teknik tempel.'],
              ['Contoh bahan ALAM untuk membuat kolase adalah', 'daun kering dan biji-bijian', 'sedotan plastik', 'kertas origami', 'kancing plastik', 'Daun dan biji berasal langsung dari alam.'],
              ['Contoh bahan BUATAN untuk membuat kolase adalah', 'kertas origami dan kancing', 'daun mangga', 'biji jagung', 'ranting pohon', 'Kertas origami dan kancing dibuat oleh pabrik/manusia.'],
              ['Langkah pertama sebelum menempel biji pada kertas adalah membuat', 'sketsa (pola gambar)', 'langsung menuang banyak lem', 'membakar daun', 'melipat kertas', 'Sketsa pensil memandu tempat menempel bahan.'],
              ['Untuk membuat warna hijau alami pada kolase biji, kita dapat memakai biji', 'kacang hijau', 'jagung kuning', 'beras putih', 'ketan hitam', 'Kacang hijau berwarna hijau alami.'],
              ['Untuk membuat warna kuning cerah pada kolase biji, kita dapat memakai biji', 'jagung kering', 'kacang hitam', 'kacang merah', 'daun cokelat', 'Biji jagung berwarna kuning keemasan.'],
              ['Untuk warna putih alami pada kolase, kita bisa memakai', 'beras atau cangkang telur putih', 'kacang hitam', 'kacang hijau', 'arang', 'Beras mudah ditempel pada gambar awan atau bulu domba.'],
              ['Perekat yang kuat untuk menempel biji-bijian dan ranting adalah', 'lem putih (lem PVAc/Fox)', 'air putih', 'minyak goreng', 'bedak', 'Lem putih kental dan bening saat kering.'],
              ['Mengapa daun KERING lebih baik untuk kolase dibanding daun basah?', 'tidak mudah layu dan membusuk', 'lebih berat', 'lebih berair', 'lebih mahal', 'Daun kering awet disimpan lama.'],
              ['Karya kolase pada kertas gambar termasuk karya seni', '2 dimensi', '3 dimensi besar', 'seni musik', 'seni tari', 'Kolase ditempel pada bidang datar (2D).'],
              ['Agar hasil kolase rapi, saat menempel biji kita harus', 'mengikuti garis pola dengan sabar', 'menabur sembarangan', 'melempar dari jauh', 'menumpuk asal', 'Kesabaran dan ketelitian menghasilkan kolase indah.'],
              ['Ranting kayu kecil pada kolase pohon cocok ditempel di bagian', 'batang dan dahan', 'awan putih', 'matahari kuning', 'air laut', 'Ranting menyerupai batang pohon asli.'],
              ['Sebelum cangkang telur dipakai kolase, cangkang harus', 'dicuci bersih dan dikeringkan', 'langsung dipakai kotor', 'direndam minyak', 'dimakan', 'Mencuci cangkang menghilangkan bau amis.'],
              ['Daun kering berbentuk lonjong ramping cocok untuk membuat kolase sirip', 'ikan bandeng', 'ban mobil', 'meja kotak', 'bola', 'Bentuk daun lonjong mirip tubuh dan sirip ikan.'],
              ['Setelah selesai menempel seluruh kolase, karya sebaiknya', 'diangin-anginkan hingga lem kering', 'langsung dilipat dua', 'dimasukkan tas segera', 'disiram air', 'Menunggu lem kering agar tempelan tidak lepas.'],
              ['Alat untuk meratakan lem agar tidak berantakan adalah', 'kuas kecil atau lidi/tusuk es krim', 'rambut', 'sepatu', 'penghapus', 'Oles lem secukupnya pada bagian yang akan ditempel.'],
              ['Kelebihan membuat kolase dari bahan alam sekitar rumah adalah', 'hemat biaya dan melatih kreativitas', 'sangat mahal', 'harus beli ke luar negeri', 'sulit dicari', 'Daun gugur dan ranting tersedia gratis di alam.'],
              ['Karya kolase yang sudah kering dan bagus bisa dipajang di', 'dinding kelas atau kamar', 'tempat sampah', 'selokan', 'bawah keset', 'Memajang karya menambah keindahan ruang.'],
              ['Kacang merah dapat memberi warna ... pada kolase.', 'merah kecokelatan', 'biru laut', 'putih salju', 'kuning terang', 'Warna alami biji membuat kolase menarik tanpa dicat.'],
              ['Selesai membuat kolase, sisa biji yang masih bersih dan tidak terpakai sebaiknya', 'disimpan kembali rapi', 'dibuang ke lantai', 'diinjak-injak', 'dibuang ke parit', 'Kita tidak boleh membuang-buang bahan makanan/biji.']
            ]
          }
        ]
      },
      {
        babNo: 7,
        judul: 'Warna dan Ekspresi',
        ikon: 'sparkles',
        halamanBuku: 'Unit 15+ & Eksplorasi Warna Fase A, Semester Genap',
        cp: 'Elemen Mengalami & Menciptakan: Mengenal warna primer (merah, kuning, biru), campuran warna sekunder, serta menggambar ekspresif suasana sekitar.',
        verifikasi: true,
        subBab: [
          {
            subBabNo: 1,
            judul: 'Warna Primer dan Warna Campuran',
            atp: 'Peserta didik dapat menyebutkan 3 warna primer dan hasil pencampuran warna sekunder (hijau, oranye, ungu).',
            imgKey: 'buahHewan',
            imgCaption: 'Buah-buahan segar menunjukkan indahnya warna merah, kuning, oranye, dan hijau (Ilustrasi AI).',
            imgPrompt: 'Flat vector kids illustration, bright basket of red apple, yellow banana, orange fruit, and green leaves on white background, no text',
            pengertian: 'Warna primer adalah tiga warna dasar (merah, kuning, biru) yang tidak bisa dibuat dari campuran warna lain. Warna sekunder adalah warna baru hasil campuran dua warna primer.',
            contoh: [
              'Merah + Kuning = Oranye (jingga), seperti buah jeruk.',
              'Kuning + Biru = Hijau, seperti daun sawah di Porong.',
              'Merah + Biru = Ungu, seperti buah anggur atau terong.',
              'Warna hangat: merah, oranye, kuning. Warna dingin: biru, hijau, ungu.'
            ],
            pemantik: ['Apa yang terjadi jika cat kuning dicampur cat biru?', 'Sebutkan warna buah yang kamu sukai!'],
            kosakata: [
              { istilah: 'Warna primer', arti: 'Tiga warna dasar: merah, kuning, biru', contohKalimat: 'Merah termasuk warna primer.' },
              { istilah: 'Warna sekunder', arti: 'Hasil campuran dua warna primer', contohKalimat: 'Hijau adalah warna sekunder.' },
              { istilah: 'Palet', arti: 'Wadah datar untuk mencampur cat warna', contohKalimat: 'Lani mencampur cat di atas palet.' }
            ],
            tabel: {
              judul: 'Rumus Campuran Warna Dasar',
              headers: ['Campuran Warna Primer', 'Hasil Warna Sekunder', 'Contoh Benda'],
              rows: [
                ['Merah + Kuning', 'Oranye (Jingga)', 'Jeruk, wortel'],
                ['Kuning + Biru', 'Hijau', 'Daun, sawah, rumput'],
                ['Merah + Biru', 'Ungu', 'Terong, anggur ungu']
              ]
            },
            hafalkan: [
              'Tiga warna primer (dasar): MERAH, KUNING, BIRU.',
              'Merah + Kuning = Oranye (Jingga).',
              'Kuning + Biru = Hijau.',
              'Merah + Biru = Ungu.',
              'Warna hangat: merah, kuning, oranye (seperti matahari/api).',
              'Warna dingin: biru, hijau, ungu (seperti air/hutan).'
            ],
            tahukahKamu: 'Hanya dari 3 cat warna (merah, kuning, biru) ditambah hitam dan putih, pelukis bisa membuat ratusan warna baru!',
            qaPairs: [
              ['Tiga warna dasar (warna primer) adalah', 'merah, kuning, dan biru', 'hijau, ungu, hitam', 'putih, abu, cokelat', 'oranye, pink, hijau', 'Merah, kuning, dan biru adalah warna primer.'],
              ['Campuran warna MERAH dan KUNING menghasilkan warna', 'oranye (jingga)', 'hijau', 'ungu', 'hitam', 'Merah + kuning = oranye.'],
              ['Campuran warna KUNING dan BIRU menghasilkan warna', 'hijau', 'oranye', 'ungu', 'merah muda', 'Kuning + biru = hijau.'],
              ['Campuran warna MERAH dan BIRU menghasilkan warna', 'ungu', 'hijau', 'oranye', 'kuning', 'Merah + biru = ungu.'],
              ['Warna hasil campuran dua warna primer disebut warna', 'sekunder', 'primer', 'tunggal', 'gelap', 'Oranye, hijau, dan ungu adalah warna sekunder.'],
              ['Wadah yang digunakan untuk mencampur cat air disebut', 'palet', 'penggaris', 'rautan', 'penghapus', 'Palet memiliki lekukan untuk menaruh cat.'],
              ['Alat yang dipakai untuk menyapukan cat air di kertas adalah', 'kuas', 'sisir', 'garpu', 'gunting', 'Kuas memiliki bulu halus untuk melukis.'],
              ['Contoh benda berwarna primer MERAH adalah', 'buah apel merah dan stroberi', 'daun pandan', 'langit siang', 'terong', 'Apel merah berwarna merah (primer).'],
              ['Contoh benda berwarna primer KUNING adalah', 'pisang matang dan matahari', 'awan mendung', 'daun tua', 'batu bara', 'Pisang matang berwarna kuning cerah.'],
              ['Contoh benda berwarna sekunder HIJAU adalah', 'daun sawah di Porong', 'buah jeruk', 'terong ungu', 'cabai merah', 'Hijau hasil campuran kuning dan biru.'],
              ['Warna yang terasa hangat seperti matahari dan api adalah', 'merah, kuning, dan oranye', 'biru dan hijau', 'ungu tua dan abu', 'hitam', 'Merah, oranye, kuning adalah kelompok warna hangat.'],
              ['Warna yang terasa sejuk/dingin seperti air laut dan daun adalah', 'biru, hijau, dan ungu', 'merah menyala', 'oranye terang', 'kuning api', 'Biru, hijau, dan ungu memberi kesan sejuk.'],
              ['Jika warna merah dicampur dengan warna putih, hasilnya menjadi', 'merah muda (pink)', 'hijau tua', 'hitam', 'biru', 'Putih membuat warna menjadi lebih muda/terang.'],
              ['Jika warna hitam dicampur dengan putih, hasilnya adalah', 'abu-abu', 'hijau', 'kuning', 'oranye', 'Hitam + putih = abu-abu.'],
              ['Warna bendera negara Indonesia adalah', 'merah dan putih', 'merah dan kuning', 'biru dan putih', 'hijau dan putih', 'Merah berarti berani, putih berarti suci.'],
              ['Warna seragam SD bagian atas (kemeja) adalah', 'putih', 'merah', 'biru tua', 'hitam', 'Kemeja putih, rok/celana merah.'],
              ['Agar warna cat tidak tercampur kotor, sebelum ganti warna kuas harus', 'dicelup dan dibersihkan di air bersih', 'dijilat', 'dibuang', 'diusap ke baju', 'Bilas kuas dan lap dengan kain/tisu sebelum ambil warna lain.'],
              ['Krayon terbuat dari bahan lilin dan pewarna, termasuk pewarna', 'kering', 'cair encer', 'gas', 'makanan', 'Krayon dan pensil warna adalah pewarna kering.'],
              ['Pelangi di langit memiliki banyak warna indah, disingkat', 'Mejikuhibiniu', 'Abcdefg', 'Aiuoe', 'Bhinneka', 'Merah, jingga, kuning, hijau, biru, nila, ungu.'],
              ['Jumlah warna primer ada', '3', '2', '5', '7', 'Hanya 3: merah, kuning, dan biru.']
            ]
          },
          {
            subBabNo: 2,
            judul: 'Menggambar Suasana di Sidoarjo',
            atp: 'Peserta didik dapat menggambar ekspresif suasana lingkungan (sawah, tambak, candi, atau sekolah) menggunakan garis dan bentuk.',
            imgKey: 'sidoarjo',
            imgCaption: 'Inspirasi gambar suasana alam Sidoarjo–Porong yang cerah dan indah (Ilustrasi AI).',
            imgPrompt: 'Flat vector kids illustration, sunny East Java rural scenery with rice terraces, river, temple, pond and happy children, white background, no text',
            pengertian: 'Menggambar ekspresi adalah menuangkan ide, perasaan, dan pengalaman kita menjadi gambar indah memakai garis, bentuk, dan warna.',
            contoh: [
              'Menggambar suasana sawah hijau dan Sungai Porong.',
              'Menggambar tambak ikan bandeng di Sidoarjo.',
              'Menggambar bangunan Candi Pari dengan warna merah bata.',
              'Menggambar kegiatan bermain bersama teman di halaman sekolah.'
            ],
            pemantik: ['Tempat apa di Sidoarjo yang ingin kamu gambar hari ini?', 'Garis apa yang dipakai untuk menggambar ombak air sungai?'],
            kosakata: [
              { istilah: 'Ekspresi', arti: 'Ungkapan perasaan (senang, ceria, kagum)', contohKalimat: 'Wajah anak pada gambar tampak ceria.' },
              { istilah: 'Garis lengkung', arti: 'Garis yang tidak lurus, seperti awan/ombak', contohKalimat: 'Awan digambar memakai garis lengkung.' },
              { istilah: 'Garis zig-zag', arti: 'Garis patah-patah seperti gunung/petir', contohKalimat: 'Rumput tajam digambar garis zig-zag.' }
            ],
            tabel: {
              judul: 'Jenis Garis untuk Menggambar',
              headers: ['Jenis Garis', 'Cocok Menggambar'],
              rows: [
                ['Garis lurus tegak/datar', 'Dinding rumah, pagar, tiang bendera, Candi Pari'],
                ['Garis lengkung', 'Awan, pelangi, bukit, tubuh ikan bandeng'],
                ['Garis bergelombang', 'Air Sungai Porong, kolam tambak'],
                ['Garis zig-zag', 'Rumput, daun tajam, puncak gunung']
              ]
            },
            hafalkan: [
              'Unsur dasar gambar: titik, garis, bentuk, dan warna.',
              'Jenis garis: lurus, lengkung, bergelombang, zig-zag, dan spiral.',
              'Gambar suasana siang memakai warna cerah (langit biru, matahari kuning).',
              'Gambar suasana malam memakai warna gelap (langit biru tua, bulan, bintang).',
              'Saat mewarnai, arah goresan rapi dan tidak keluar garis.'
            ],
            tahukahKamu: 'Garis tipis dengan pensil memudahkan kita menghapus jika ada bagian gambar yang ingin diperbaiki!',
            qaPairs: [
              ['Menggambar sesuai ide, perasaan, dan pengalaman sendiri disebut menggambar', 'ekspresi', 'menjiplak buku', 'fotokopi', 'mengetik', 'Gambar ekspresi melatih imajinasi anak.'],
              ['Garis yang cocok untuk menggambar aliran air Sungai Porong adalah garis', 'bergelombang', 'lurus kaku', 'kotak', 'titik satu', 'Air mengalir tampak alami dengan garis bergelombang.'],
              ['Garis yang cocok untuk menggambar awan dan pelangi adalah garis', 'lengkung', 'zig-zag tajam', 'tegak lurus', 'patah-patah', 'Awan berbentuk gumpalan garis lengkung lembut.'],
              ['Garis yang cocok untuk menggambar dinding rumah dan pagar adalah garis', 'lurus', 'spiral', 'acak', 'lingkaran', 'Bangunan berdiri tegak memakai garis lurus.'],
              ['Garis patah-patah naik turun seperti huruf W atau M disebut garis', 'zig-zag', 'lengkung', 'mendatar', 'spiral', 'Garis zig-zag cocok untuk rumput atau petir.'],
              ['Warna langit yang cocok untuk gambar suasana SIANG cerah adalah', 'biru muda dan awan putih', 'hitam pekat', 'merah tua', 'cokelat lumpur', 'Siang cerah identik dengan langit biru dan matahari kuning.'],
              ['Benda langit yang biasa digambar pada suasana MALAM adalah', 'bulan dan bintang', 'matahari terik', 'pelangi siang', 'awan kuning', 'Bulan dan bintang tampak di malam hari.'],
              ['Saat membuat sketsa awal dengan pensil, sebaiknya ditekan secara', 'tipis dan ringan', 'sangat keras sampai robek', 'pakai spidol hitam tebal', 'pakai cat minyak', 'Garis tipis mudah dihapus jika salah.'],
              ['Agar hasil mewarnai tampak indah dan rapi, kita mewarnai dengan', 'penuh dan tidak keluar garis', 'asal coret tipis', 'keluar kertas', 'banyak lubang kosong', 'Mewarnai rata searah membuat gambar rapi.'],
              ['Jika menggambar wajah anak yang sedang SENANG, bentuk mulutnya melengkung ke', 'atas (tersenyum)', 'bawah (cemberut)', 'tertutup rapat marah', 'miring sedih', 'Senyum menunjukkan ekspresi gembira.'],
              ['Jika menggambar tambak di Sidoarjo, hewan yang digambar di kolam adalah', 'ikan bandeng dan udang', 'singa dan gajah', 'paus dan beruang kutub', 'jerapah', 'Tambak Sidoarjo terkenal dengan ikan bandeng dan udang.'],
              ['Unsur seni rupa yang paling kecil adalah', 'titik', 'gunung', 'buku', 'bingkai', 'Gabungan banyak titik membentuk garis.'],
              ['Warna yang cocok untuk mewarnai sawah padi yang masih muda adalah', 'hijau cerah', 'hitam', 'ungu', 'merah', 'Padi muda berwarna hijau segar.'],
              ['Warna padi di sawah yang sudah siap dipanen adalah', 'kuning keemasan', 'biru tua', 'merah muda', 'ungu', 'Padi matang menguning.'],
              ['Untuk menghapus garis pensil yang salah, kita gunakan', 'penghapus karet bersih', 'air ludah', 'penggaris', 'gunting', 'Gosok pelan agar kertas gambar tidak robek.'],
              ['Bentuk dasar untuk menggambar matahari dan roda sepeda adalah', 'lingkaran', 'persegi panjang', 'segitiga', 'zig-zag', 'Matahari digambar lingkaran dengan garis sinar.'],
              ['Benda yang terlihat JAUH pada gambar pemandangan digambar lebih', 'kecil', 'sangat raksasa', 'tebal sekali', 'keluar kertas', 'Di alam, benda jauh tampak lebih kecil.'],
              ['Benda yang berada DEKAT dengan kita digambar lebih', 'besar', 'kecil sekali', 'hilang', 'titik saja', 'Benda dekat tampak lebih besar dan jelas.'],
              ['Garis yang melingkar seperti cangkang siput disebut garis', 'spiral', 'lurus', 'datar', 'zig-zag', 'Cangkang siput berbentuk lengkung spiral.'],
              ['Jika gambar teman berbeda gaya dengan gambar kita, sikap kita adalah', 'saling memuji dan menghargai', 'mengejeknya jelek', 'mencoret gambarnya', 'merobeknya', 'Setiap anak punya kreativitas unik.']
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'bing',
    nama: 'Bahasa Inggris',
    namaPendek: 'B. Inggris',
    ikon: 'globe',
    warna: '#0f766e',
    warnaTeks: '#ffffff',
    opsional: true,
    bukuAcuan: 'My Next Words Grade 1 – Student’s Book for Elementary School',
    tahunBuku: 2021,
    penerbit: 'Pusat Kurikulum dan Perbukuan, Kemendikbudristek',
    penulis: 'EYLC Team (Liliek Yudiarti, dkk.)',
    urlBuku: 'https://buku.kemdikbud.go.id',
    deskripsi: 'Mapel pilihan: menghitung benda kelas, hewan ternak, he/she, anggota keluarga, buah-buahan, have/has, dan I like.',
    bab: [
      {
        babNo: 8,
        judul: 'I Have Two Pencils',
        ikon: 'book',
        halamanBuku: 'Unit 8, hlm. 69–78',
        cp: 'Elemen Menyimak–Berbicara: Menyebutkan jumlah (1–10) dan nama benda di dalam kelas dalam Bahasa Inggris sederhana.',
        verifikasi: true,
        subBab: [
          {
            subBabNo: 1,
            judul: 'Counting Classroom Objects',
            atp: 'Siswa dapat menyebutkan nama benda kelas dan jumlah 1–10 dalam Bahasa Inggris.',
            imgKey: 'gotong',
            imgCaption: 'Siswa siap belajar mengenal benda kelas dalam Bahasa Inggris (Ilustrasi AI).',
            imgPrompt: 'Flat vector kids illustration, neat school items book pencil bag ruler eraser on clean white background, no text',
            pengertian: '"I have..." artinya "Saya mempunyai...". Kita memakai angka Bahasa Inggris (one sampai ten) untuk menghitung benda di tas dan kelas.',
            contoh: [
              'I have two pencils. (Saya punya dua pensil.)',
              'I have four books. (Saya punya empat buku.)',
              'I have one bag. (Saya punya satu tas.)',
              'I have three erasers. (Saya punya tiga penghapus.)'
            ],
            pemantik: ['Apa Bahasa Inggrisnya buku dan pensil?', 'Berapa banyak buku di tasmu hari ini? (Sebutkan dalam Bahasa Inggris!)'],
            kosakata: [
              { istilah: 'Book', arti: 'Buku', contohKalimat: 'I have four books.' },
              { istilah: 'Pencil', arti: 'Pensil', contohKalimat: 'I have one pencil.' },
              { istilah: 'Bag', arti: 'Tas', contohKalimat: 'My bag is blue.' },
              { istilah: 'Eraser', arti: 'Penghapus', contohKalimat: 'I have two erasers.' },
              { istilah: 'Ruler', arti: 'Penggaris', contohKalimat: 'This is a ruler.' }
            ],
            tabel: {
              judul: 'Angka 1–10 (Numbers)',
              headers: ['Angka', 'English', 'Angka', 'English'],
              rows: [
                ['1', 'one', '6', 'six'],
                ['2', 'two', '7', 'seven'],
                ['3', 'three', '8', 'eight'],
                ['4', 'four', '9', 'nine'],
                ['5', 'five', '10', 'ten']
              ]
            },
            hafalkan: [
              'I have = Saya punya.',
              '1 one, 2 two, 3 three, 4 four, 5 five.',
              '6 six, 7 seven, 8 eight, 9 nine, 10 ten.',
              'Book (buku), pencil (pensil), eraser (penghapus), ruler (penggaris), bag (tas).',
              'Table (meja), chair (kursi), whiteboard (papan tulis putih).'
            ],
            tahukahKamu: 'Banyak tas sekolah siswa di Sidoarjo dibuat oleh pengrajin Tanggulangin. Bahasa Inggris tas adalah "bag"!',
            qaPairs: [
              ['Bahasa Inggris dari "buku" adalah', 'book', 'bag', 'chair', 'ruler', 'Book artinya buku.'],
              ['Bahasa Inggris dari "tas" adalah', 'bag', 'book', 'pen', 'table', 'Bag artinya tas.'],
              ['Bahasa Inggris dari "penghapus" adalah', 'eraser', 'ruler', 'chair', 'door', 'Eraser (atau rubber) artinya penghapus.'],
              ['Bahasa Inggris dari "penggaris" adalah', 'ruler', 'pencil', 'table', 'book', 'Ruler artinya penggaris.'],
              ['Bahasa Inggris dari "kursi" adalah', 'chair', 'table', 'bag', 'window', 'Chair artinya kursi.'],
              ['Bahasa Inggris dari "meja" adalah', 'table', 'chair', 'book', 'pencil', 'Table artinya meja.'],
              ['Arti kalimat "I have four books" adalah saya punya ... buku.', 'empat', 'lima', 'tiga', 'dua', 'Four artinya empat (4).'],
              ['Bahasa Inggris angka 7 adalah', 'seven', 'six', 'eight', 'nine', '7 = seven.'],
              ['Bahasa Inggris angka 9 adalah', 'nine', 'five', 'ten', 'eight', '9 = nine.'],
              ['Bahasa Inggris angka 10 adalah', 'ten', 'two', 'three', 'one', '10 = ten.'],
              ['"Eight" adalah Bahasa Inggris dari angka', '8', '6', '7', '9', 'Eight = 8.'],
              ['"Five" adalah Bahasa Inggris dari angka', '5', '4', '3', '2', 'Five = 5.'],
              ['"Three pencils" artinya', 'tiga pensil', 'dua pensil', 'empat pensil', 'satu pensil', 'Three = 3, pencils = pensil.'],
              ['Lengkapi: one, two, ..., four, five.', 'three', 'six', 'seven', 'ten', 'Setelah two (2) adalah three (3).'],
              ['Lengkapi: six, seven, eight, ..., ten.', 'nine', 'five', 'four', 'two', 'Setelah eight (8) adalah nine (9).'],
              ['Arti kata "I have" dalam Bahasa Indonesia adalah', 'saya mempunyai', 'kamu pergi', 'dia tidur', 'mereka makan', 'I = saya, have = punya.'],
              ['"Six rulers" artinya', 'enam penggaris', 'tujuh penggaris', 'lima penggaris', 'satu penggaris', 'Six = 6, rulers = penggaris.'],
              ['Bahasa Inggris dari "papan tulis putih" adalah', 'whiteboard', 'chair', 'eraser', 'pencil case', 'White (putih) + board (papan).'],
              ['Bahasa Inggris dari "kotak pensil" adalah', 'pencil case', 'book bag', 'ruler box', 'chair', 'Pencil case = tempat pensil.'],
              ['Two + three = ... (dalam Bahasa Inggris)', 'five', 'four', 'six', 'seven', '2 + 3 = 5 (five).']
            ]
          },
          {
            subBabNo: 2,
            judul: 'Singular and Plural (-s)',
            atp: 'Siswa dapat membedakan benda tunggal (one book) dan jamak (two books) dengan tambahan huruf -s.',
            imgKey: 'gotong',
            imgCaption: 'Belajar one book (satu) dan many books (lebih dari satu) (Ilustrasi AI).',
            imgPrompt: 'Flat vector kids illustration, single book compared with stack of three books, clean white background, no text',
            pengertian: 'Jika benda hanya SATU (singular), tidak ditambah -s (one book). Jika benda LEBIH DARI SATU (plural: 2, 3, 4...), tambahkan huruf -s di belakang (two books).',
            contoh: [
              '1 buku = one book (atau a book).',
              '2 buku = two books (pakai -s).',
              '1 pensil = one pencil; 5 pensil = five pencils.',
              '1 tas = one bag; 3 tas = three bags.'
            ],
            pemantik: ['Kenapa "one book" tidak pakai s, tapi "four books" pakai s?', 'Bagaimana cara menyebut 2 penghapus dalam Bahasa Inggris?'],
            kosakata: [
              { istilah: 'One / a', arti: 'Satu (benda tunggal)', contohKalimat: 'I have a pencil.' },
              { istilah: 'Singular', arti: 'Tunggal (jumlahnya 1)', contohKalimat: 'One bag adalah singular.' },
              { istilah: 'Plural', arti: 'Jamak (jumlah lebih dari 1, tambah -s)', contohKalimat: 'Three bags adalah plural.' }
            ],
            tabel: {
              judul: 'Satu vs Lebih dari Satu',
              headers: ['1 Benda (Tanpa -s)', '2 atau Lebih (Tambah -s)'],
              rows: [
                ['one book', 'four books'],
                ['one pencil', 'two pencils'],
                ['one bag', 'three bags'],
                ['one eraser', 'five erasers'],
                ['one chair', 'six chairs']
              ]
            },
            hafalkan: [
              '1 benda (singular): tanpa huruf -s. Contoh: one book.',
              '2 benda atau lebih (plural): tambah -s di akhir. Contoh: two books.',
              'Kata "a" berarti satu. Contoh: a bag = satu tas.',
              'An dipakai sebelum huruf vokal: an eraser = satu penghapus.',
              'How many...? artinya Berapa banyak...?'
            ],
            tahukahKamu: 'Pertanyaan "How many books do you have?" artinya "Berapa banyak buku yang kamu punya?"',
            qaPairs: [
              ['Penulisan yang benar untuk 1 buku adalah', 'one book', 'one books', 'two book', 'books one', 'Jumlah 1 tidak ditambah -s.'],
              ['Penulisan yang benar untuk 4 buku adalah', 'four books', 'four book', 'one books', 'book four', 'Jumlah lebih dari 1 ditambah -s.'],
              ['Penulisan yang benar untuk 2 pensil adalah', 'two pencils', 'two pencil', 'one pencils', 'two penciles', '2 adalah jamak, jadi pencil + s = pencils.'],
              ['Penulisan yang benar untuk 1 tas adalah', 'one bag', 'one bags', 'two bag', 'bags', 'Satu tas = one bag.'],
              ['Penulisan yang benar untuk 5 penghapus adalah', 'five erasers', 'five eraser', 'eraser five', 'one erasers', 'Five = 5 (jamak) → erasers.'],
              ['Penulisan yang benar untuk 3 penggaris adalah', 'three rulers', 'three ruler', 'one rulers', 'ruler three', 'Three = 3 → rulers.'],
              ['Penulisan yang benar untuk 1 kursi adalah', 'a chair', 'a chairs', 'two chair', 'chairs', 'A = satu (tunggal).'],
              ['Penulisan yang benar untuk 6 meja adalah', 'six tables', 'six table', 'one tables', 'table six', 'Six = 6 → tables.'],
              ['I have ... eraser. (1 penghapus)', 'one', 'two', 'three', 'four', 'Karena eraser tanpa -s, jumlahnya one (1).'],
              ['I have ... books. (lihat ada huruf -s)', 'three', 'one', 'a', 'an', 'Ada huruf -s berarti jumlahnya lebih dari 1 (three).'],
              ['"How many bags?" artinya', 'Berapa banyak tas?', 'Apa warna tas?', 'Di mana tasmu?', 'Siapa namamu?', 'How many = berapa banyak.'],
              ['Bentuk jamak (plural) dari "pen" adalah', 'pens', 'pen', 'pene', 'pena', 'Tambahkan -s: pens.'],
              ['Bentuk tunggal (singular) dari "sharpeners" (rautan) adalah', 'sharpener', 'sharp', 'sharpens', 'er', 'Hilangkan huruf -s di akhir.'],
              ['Bentuk jamak dari "crayon" adalah', 'crayons', 'crayon', 'crayone', 'crayona', 'Crayon + s = crayons.'],
              ['I have seven ... (7 krayon).', 'crayons', 'crayon', 'a crayon', 'one crayon', 'Seven = 7 → crayons.'],
              ['She has one ... (1 rautan).', 'sharpener', 'sharpeners', 'two sharpener', 'rulers', 'One = 1 → tanpa -s.'],
              ['Arti kalimat "I have ten pencils" adalah saya punya', 'sepuluh pensil', 'satu pensil', 'dua pensil', 'lima pensil', 'Ten = 10.'],
              ['Manakah kalimat yang BENAR?', 'I have two bags.', 'I have two bag.', 'I have one bags.', 'I have a books.', 'Two (2) dipasangkan dengan bags (pakai -s).'],
              ['Manakah kalimat yang SALAH?', 'I have five book.', 'I have five books.', 'I have one book.', 'I have two pens.', 'Five (5) seharusnya books, bukan book.'],
              ['Four + four = ... (books)', 'eight books', 'seven books', 'six books', 'nine books', '4 + 4 = 8 (eight books).']
            ]
          }
        ]
      },
      {
        babNo: 9,
        judul: 'At Cici’s Farm',
        ikon: 'bird',
        halamanBuku: 'Unit 9, hlm. 79–88',
        cp: 'Elemen Menyimak–Berbicara: Mengenal nama hewan ternak dan menyebutkan jumlah hewan dalam Bahasa Inggris.',
        verifikasi: true,
        subBab: [
          {
            subBabNo: 1,
            judul: 'Farm Animals (Hewan Ternak)',
            atp: 'Siswa dapat menyebutkan nama hewan ternak dan peliharaan dalam Bahasa Inggris.',
            imgKey: 'buahHewan',
            imgCaption: 'Ilustrasi duck (bebek), hen (ayam), rabbit (kelinci), dan goat (kambing) (Ilustrasi AI).',
            imgPrompt: 'Flat vector kids illustration, cute friendly duck, hen, rabbit, and goat on green grass, pure white background, no text',
            pengertian: 'Farm animals adalah hewan ternak atau peliharaan yang sering dipelihara di peternakan, kebun, atau tambak sekitar rumah.',
            contoh: [
              'Duck = bebek (banyak diternak di Sidoarjo untuk telur asin!).',
              'Chicken / hen = ayam; rooster = ayam jantan.',
              'Fish = ikan (seperti bandeng di tambak Sidoarjo).',
              'Cow = sapi; goat = kambing; rabbit = kelinci; bird = burung; cat = kucing.'
            ],
            pemantik: ['Hewan apa saja yang ada di gambar di atas?', 'Apa Bahasa Inggrisnya bebek dan ikan?'],
            kosakata: [
              { istilah: 'Duck', arti: 'Bebek', contohKalimat: 'It is a yellow duck.' },
              { istilah: 'Chicken', arti: 'Ayam', contohKalimat: 'Cici has three chickens.' },
              { istilah: 'Goat', arti: 'Kambing', contohKalimat: 'I have two goats.' },
              { istilah: 'Rabbit', arti: 'Kelinci', contohKalimat: 'The rabbit is cute.' },
              { istilah: 'Fish', arti: 'Ikan', contohKalimat: 'Fish lives in water.' }
            ],
            tabel: {
              judul: 'Kosakata Hewan (Animals)',
              headers: ['English', 'Indonesia', 'English', 'Indonesia'],
              rows: [
                ['duck', 'bebek', 'cow', 'sapi'],
                ['chicken', 'ayam', 'goat', 'kambing'],
                ['rabbit', 'kelinci', 'cat', 'kucing'],
                ['bird', 'burung', 'fish', 'ikan']
              ]
            },
            hafalkan: [
              'Duck = bebek, chicken = ayam, bird = burung.',
              'Cow = sapi, goat = kambing, cat = kucing, rabbit = kelinci.',
              'Fish = ikan, buffalo = kerbau.',
              'Farm = peternakan.',
              'It is a... = Ini adalah seekor...'
            ],
            tahukahKamu: 'Di Kabupaten Sidoarjo banyak peternak bebek (duck) penghasil telur asin dan petambak ikan bandeng (milkfish)!',
            qaPairs: [
              ['Bahasa Inggris dari "bebek" adalah', 'duck', 'cat', 'cow', 'bird', 'Duck = bebek.'],
              ['Bahasa Inggris dari "ayam" adalah', 'chicken', 'fish', 'goat', 'rabbit', 'Chicken = ayam.'],
              ['Bahasa Inggris dari "kelinci" adalah', 'rabbit', 'duck', 'cow', 'bird', 'Rabbit = kelinci.'],
              ['Bahasa Inggris dari "kambing" adalah', 'goat', 'cat', 'fish', 'chicken', 'Goat = kambing.'],
              ['Bahasa Inggris dari "sapi" adalah', 'cow', 'duck', 'rabbit', 'bird', 'Cow = sapi.'],
              ['Bahasa Inggris dari "ikan" adalah', 'fish', 'goat', 'cat', 'cow', 'Fish = ikan.'],
              ['Bahasa Inggris dari "kucing" adalah', 'cat', 'cow', 'duck', 'bird', 'Cat = kucing.'],
              ['Bahasa Inggris dari "burung" adalah', 'bird', 'fish', 'rabbit', 'goat', 'Bird = burung.'],
              ['Arti kata "farm" adalah', 'peternakan', 'sekolah', 'pasar', 'kamar', 'At Cici’s farm = di peternakan Cici.'],
              ['Hewan yang bertelinga panjang dan suka wortel adalah', 'rabbit', 'fish', 'duck', 'cow', 'Rabbit (kelinci) bertelinga panjang.'],
              ['Hewan yang hidup di dalam air tambak adalah', 'fish', 'bird', 'cat', 'goat', 'Fish (ikan) hidup di air.'],
              ['Hewan yang bisa terbang di langit adalah', 'bird', 'cow', 'goat', 'fish', 'Bird (burung) bersayap dan terbang.'],
              ['Hewan yang menghasilkan susu segar adalah', 'cow', 'duck', 'chicken', 'fish', 'Cow (sapi) menghasilkan susu.'],
              ['Hewan yang menghasilkan telur dan berenang di kolam adalah', 'duck', 'cat', 'rabbit', 'cow', 'Duck (bebek) pandai berenang.'],
              ['"Four ducks" artinya', 'empat bebek', 'lima bebek', 'tiga bebek', 'satu bebek', 'Four = 4, ducks = bebek.'],
              ['"Two cows" artinya', 'dua sapi', 'tiga sapi', 'dua kucing', 'satu sapi', 'Two = 2, cows = sapi.'],
              ['"It is a cat" artinya', 'Ini adalah seekor kucing', 'Ini seekor sapi', 'Ini seekor bebek', 'Ini seekor ikan', 'Cat = kucing.'],
              ['Hewan yang makan rumput dan punya dua tanduk kecil adalah', 'goat', 'fish', 'duck', 'bird', 'Goat = kambing.'],
              ['"Three rabbits" artinya', 'tiga kelinci', 'dua kelinci', 'empat kelinci', 'satu kelinci', 'Three = 3, rabbits = kelinci.'],
              ['Huruf yang hilang pada kata "d _ c k" adalah', 'u', 'a', 'i', 'o', 'Ejaan yang benar: d-u-c-k.']
            ]
          },
          {
            subBabNo: 2,
            judul: 'Animal Sounds and Counts',
            atp: 'Siswa dapat menyebutkan bunyi hewan dalam Bahasa Inggris dan menghitung jumlah hewan di peternakan.',
            imgKey: 'buahHewan',
            imgCaption: 'Menghitung hewan di peternakan Cici dengan penuh semangat (Ilustrasi AI).',
            imgPrompt: 'Flat vector kids illustration, happy cartoon farm animals duck hen rabbit goat on sunny grass, white background, no text',
            pengertian: 'Setiap hewan memiliki suara khas. Kita juga dapat menyebutkan jumlah hewan dengan "I have..." atau "There are..." (Ada...).',
            contoh: [
              'Duck says "quack, quack!"',
              'Cat says "meow, meow!"',
              'Cow says "moo, moo!"',
              'Chicken says "cluck, cluck!"'
            ],
            pemantik: ['Bagaimana suara bebek (duck) dalam Bahasa Inggris?', 'Ada berapa ekor hewan di gambar halaman ini?'],
            kosakata: [
              { istilah: 'Quack', arti: 'Suara bebek', contohKalimat: 'The duck goes quack-quack.' },
              { istilah: 'Meow', arti: 'Suara kucing', contohKalimat: 'My cat says meow.' },
              { istilah: 'Moo', arti: 'Suara sapi', contohKalimat: 'The cow says moo.' },
              { istilah: 'Fish (plural)', arti: 'Tetap "fish" walau banyak', contohKalimat: 'I have five fish.' }
            ],
            tabel: {
              judul: 'Suara Hewan (Animal Sounds)',
              headers: ['Hewan', 'Suara (English)', 'Jumlah Kaki'],
              rows: [
                ['Duck (bebek)', 'Quack-quack', 'two (2)'],
                ['Chicken (ayam)', 'Cluck-cluck', 'two (2)'],
                ['Cat (kucing)', 'Meow-meow', 'four (4)'],
                ['Cow (sapi)', 'Moo-moo', 'four (4)'],
                ['Goat (kambing)', 'Baa / mbee', 'four (4)']
              ]
            },
            hafalkan: [
              'Duck: quack-quack. Cat: meow-meow. Cow: moo-moo.',
              'Duck, chicken, and bird have TWO legs (2 kaki).',
              'Cow, goat, cat, and rabbit have FOUR legs (4 kaki).',
              'Kata "fish" tidak perlu ditambah -s (five fish).',
              'Cici has... = Cici mempunyai...'
            ],
            tahukahKamu: 'Dalam Bahasa Inggris, 1 ikan adalah "one fish" dan 5 ikan tetap ditulis "five fish"!',
            qaPairs: [
              ['Suara kucing (cat) adalah', 'meow', 'moo', 'quack', 'roar', 'Cat says meow-meow.'],
              ['Suara sapi (cow) adalah', 'moo', 'meow', 'quack', 'tweet', 'Cow says moo-moo.'],
              ['Suara bebek (duck) adalah', 'quack', 'moo', 'meow', 'woof', 'Duck says quack-quack.'],
              ['Suara burung kecil (bird) adalah', 'tweet-tweet', 'moo', 'meow', 'quack', 'Bird says tweet-tweet.'],
              ['A duck has ... legs. (jumlah kaki bebek)', 'two', 'four', 'six', 'zero', 'Bebek berkaki dua (two).'],
              ['A cow has ... legs. (jumlah kaki sapi)', 'four', 'two', 'three', 'one', 'Sapi berkaki empat (four).'],
              ['A fish has ... legs.', 'zero (no legs)', 'two', 'four', 'six', 'Ikan tidak berkaki; ia berenang memakai sirip.'],
              ['A rabbit has ... legs.', 'four', 'two', 'six', 'eight', 'Kelinci berkaki empat (four).'],
              ['A chicken has ... legs.', 'two', 'four', 'five', 'zero', 'Ayam berkaki dua (two).'],
              ['"Cici has five ducks" artinya Cici punya', 'lima bebek', 'empat bebek', 'lima ayam', 'tiga bebek', 'Five = 5, ducks = bebek.'],
              ['"I have six birds" artinya saya punya', 'enam burung', 'tujuh burung', 'enam ikan', 'lima burung', 'Six = 6, birds = burung.'],
              ['Penulisan yang benar untuk 5 ikan adalah', 'five fish', 'five ducks', 'one fishs', 'fish five', 'Fish bentuk jamaknya tetap fish.'],
              ['2 ducks + 3 ducks = ...', 'five ducks', 'four ducks', 'six ducks', 'three ducks', '2 + 3 = 5 (five ducks).'],
              ['4 cats + 4 cats = ...', 'eight cats', 'seven cats', 'six cats', 'nine cats', '4 + 4 = 8 (eight cats).'],
              ['6 goats − 2 goats = ...', 'four goats', 'three goats', 'five goats', 'eight goats', '6 − 2 = 4 (four goats).'],
              ['"Seven chickens" artinya', 'tujuh ayam', 'delapan ayam', 'enam ayam', 'tujuh bebek', 'Seven = 7, chickens = ayam.'],
              ['Hewan yang berwarna "white" (putih) pada umumnya di gambar adalah', 'hen and goat', 'dark stone', 'blue pond', 'red apple', 'Ayam betina dan kambing sering berwarna putih.'],
              ['Warna bebek kuning dalam Bahasa Inggris adalah', 'yellow duck', 'blue duck', 'red duck', 'black duck', 'Yellow = kuning.'],
              ['Kata "cute" untuk kelinci artinya', 'lucu / imut', 'galak', 'besar sekali', 'jahat', 'The rabbit is cute = kelinci itu lucu.'],
              ['"There are two cows" artinya', 'Ada dua ekor sapi', 'Saya dua sapi', 'Ini satu sapi', 'Tidak ada sapi', 'There are = ada (untuk lebih dari satu).']
            ]
          }
        ]
      },
      {
        babNo: 10,
        judul: 'She is Cici and He is Made',
        ikon: 'users',
        halamanBuku: 'Unit 10, hlm. 89–98',
        cp: 'Elemen Menyimak–Berbicara: Menggunakan kata ganti "he" (laki-laki) dan "she" (perempuan) untuk memperkenalkan teman.',
        verifikasi: true,
        subBab: [
          {
            subBabNo: 1,
            judul: 'Using He and She',
            atp: 'Siswa dapat membedakan penggunaan "He is..." untuk laki-laki dan "She is..." untuk perempuan.',
            imgKey: 'gotong',
            imgCaption: 'He is Made (anak laki-laki) dan She is Cici (anak perempuan) (Ilustrasi AI).',
            imgPrompt: 'Flat vector kids illustration, friendly Indonesian boy and girl 1st graders standing together smiling, white background, no text',
            pengertian: '"He" artinya dia (untuk laki-laki / boy). "She" artinya dia (untuk perempuan / girl). Keduanya diikuti kata "is".',
            contoh: [
              'He is Made. He is a boy. (Dia Made. Dia anak laki-laki.)',
              'She is Cici. She is a girl. (Dia Cici. Dia anak perempuan.)',
              'He is Joshua. He is my friend.',
              'She is Aisyah. She is my friend.'
            ],
            pemantik: ['Untuk teman laki-laki kita pakai "He" atau "She"?', 'Apa Bahasa Inggrisnya anak perempuan?'],
            kosakata: [
              { istilah: 'He', arti: 'Dia (laki-laki)', contohKalimat: 'He is Budi.' },
              { istilah: 'She', arti: 'Dia (perempuan)', contohKalimat: 'She is Siti.' },
              { istilah: 'Boy', arti: 'Anak laki-laki', contohKalimat: 'Made is a boy.' },
              { istilah: 'Girl', arti: 'Anak perempuan', contohKalimat: 'Cici is a girl.' }
            ],
            tabel: {
              judul: 'Penggunaan He dan She',
              headers: ['Kata Ganti', 'Untuk Siapa?', 'Contoh'],
              rows: [
                ['He is...', 'Laki-laki (boy, father, brother, grandfather)', 'He is Made. He is a boy.'],
                ['She is...', 'Perempuan (girl, mother, sister, grandmother)', 'She is Cici. She is a girl.']
              ]
            },
            hafalkan: [
              'He = dia (laki-laki). Pasangannya: He is.',
              'She = dia (perempuan). Pasangannya: She is.',
              'Boy = anak laki-laki. Girl = anak perempuan.',
              'Friend = teman. My friend = temanku.',
              'Student = siswa / murid.'
            ],
            tahukahKamu: 'Dalam Bahasa Indonesia, "dia" bisa untuk laki-laki dan perempuan. Dalam Bahasa Inggris harus dibedakan: "he" dan "she"!',
            qaPairs: [
              ['Kata ganti "dia" untuk anak LAKI-LAKI adalah', 'He', 'She', 'It', 'They', 'He dipakai untuk laki-laki.'],
              ['Kata ganti "dia" untuk anak PEREMPUAN adalah', 'She', 'He', 'We', 'It', 'She dipakai untuk perempuan.'],
              ['... is Cici. (Cici perempuan)', 'She', 'He', 'You', 'We', 'Cici perempuan → She is Cici.'],
              ['... is Made. (Made laki-laki)', 'He', 'She', 'They', 'I', 'Made laki-laki → He is Made.'],
              ['Bahasa Inggris dari "anak laki-laki" adalah', 'boy', 'girl', 'book', 'bird', 'Boy = anak laki-laki.'],
              ['Bahasa Inggris dari "anak perempuan" adalah', 'girl', 'boy', 'bag', 'goat', 'Girl = anak perempuan.'],
              ['Pasangan yang tepat: He ... Joshua.', 'is', 'am', 'are', 'have', 'He selalu berpasangan dengan is.'],
              ['Pasangan yang tepat: She ... Aisyah.', 'is', 'am', 'are', 'do', 'She selalu berpasangan dengan is.'],
              ['... is Raka. He is a boy.', 'He', 'She', 'It', 'My', 'Raka adalah anak laki-laki → He.'],
              ['... is Sinta. She is a girl.', 'She', 'He', 'It', 'Am', 'Sinta adalah anak perempuan → She.'],
              ['Arti kata "friend" adalah', 'teman', 'guru', 'buku', 'rumah', 'My friend = temanku.'],
              ['Arti kalimat "She is my friend" adalah', 'Dia (perempuan) temanku', 'Dia (laki-laki) temanku', 'Saya gurumu', 'Ini tasku', 'She = dia perempuan, my friend = temanku.'],
              ['Arti kalimat "He is a student" adalah', 'Dia (laki-laki) seorang siswa', 'Dia seorang dokter', 'Dia anak perempuan', 'Saya seorang siswa', 'Student = siswa/murid.'],
              ['Untuk ayah (father), kita memakai kata ganti', 'He', 'She', 'It', 'We', 'Father adalah laki-laki → He.'],
              ['Untuk ibu (mother), kita memakai kata ganti', 'She', 'He', 'It', 'You', 'Mother adalah perempuan → She.'],
              ['Aisyah is a ...', 'girl', 'boy', 'father', 'brother', 'Aisyah anak perempuan (girl).'],
              ['Budi is a ...', 'boy', 'girl', 'mother', 'sister', 'Budi anak laki-laki (boy).'],
              ['Manakah kalimat yang BENAR?', 'She is Rani.', 'He is Rani.', 'She am Rani.', 'He are Rani.', 'Rani perempuan → She is Rani.'],
              ['Pilih kalimat perkenalan yang tepat untuk anak laki-laki:', 'He is Dika.', 'She is Dika.', 'He am Dika.', 'She are Dika.', 'Dika laki-laki → He is Dika.'],
              ['"I am a student" artinya', 'Saya seorang siswa', 'Dia seorang siswa', 'Kamu seorang guru', 'Ini buku saya', 'I am = saya adalah.']
            ]
          },
          {
            subBabNo: 2,
            judul: 'Introducing Friends (Memperkenalkan Teman)',
            atp: 'Siswa dapat mengucapkan salam sapaan dan memperkenalkan diri serta teman dalam Bahasa Inggris.',
            imgKey: 'gotong',
            imgCaption: 'Berkenalan ramah dengan "Hello! My name is..." di sekolah (Ilustrasi AI).',
            imgPrompt: 'Flat vector kids illustration, two Indonesian elementary kids waving hello happily at school, white background, no text',
            pengertian: 'Introducing artinya memperkenalkan diri atau teman baru dengan sopan dan ceria memakai Bahasa Inggris sederhana.',
            contoh: [
              'Hello! My name is Cici.',
              'Good morning! (Selamat pagi!)',
              'This is my friend. He is Made.',
              'Nice to meet you! (Senang bertemu denganmu!)'
            ],
            pemantik: ['Bagaimana cara menyapa guru di pagi hari dalam Bahasa Inggris?', 'Apa jawaban dari "How are you?"'],
            kosakata: [
              { istilah: 'Good morning', arti: 'Selamat pagi', contohKalimat: 'Good morning, teacher!' },
              { istilah: 'Good afternoon', arti: 'Selamat siang/sore', contohKalimat: 'Good afternoon, Made!' },
              { istilah: 'How are you?', arti: 'Apa kabarmu?', contohKalimat: 'I am fine, thank you.' },
              { istilah: 'Thank you', arti: 'Terima kasih', contohKalimat: 'Thank you, Cici!' }
            ],
            tabel: {
              judul: 'Kalimat Perkenalan Sehari-hari',
              headers: ['Kalimat', 'Arti Bahasa Indonesia'],
              rows: [
                ['Hello! / Hi!', 'Halo! / Hai!'],
                ['My name is ...', 'Nama saya adalah ...'],
                ['What is your name?', 'Siapa namamu?'],
                ['How are you?', 'Apa kabarmu?'],
                ['I am fine, thank you.', 'Saya baik, terima kasih.'],
                ['Nice to meet you.', 'Senang bertemu denganmu.']
              ]
            },
            hafalkan: [
              'Good morning = Selamat pagi.',
              'Good afternoon = Selamat siang/sore.',
              'What is your name? = Siapa namamu?',
              'My name is ... = Nama saya ...',
              'How are you? → I am fine, thank you.'
            ],
            tahukahKamu: 'Mengucapkan "Thank you" dan "Good morning" setiap pagi membuat kita makin berani berbicara Bahasa Inggris!',
            qaPairs: [
              ['"Selamat pagi" dalam Bahasa Inggris adalah', 'Good morning', 'Good night', 'Good bye', 'Thank you', 'Good morning dipakai di pagi hari.'],
              ['"Selamat siang / sore" dalam Bahasa Inggris adalah', 'Good afternoon', 'Good morning', 'Good night', 'Hello', 'Good afternoon untuk siang hingga sore.'],
              ['"Selamat tinggal" saat pulang sekolah adalah', 'Good bye', 'Good morning', 'How are you', 'My name is', 'Good bye / bye-bye = selamat tinggal.'],
              ['"Siapa namamu?" dalam Bahasa Inggris adalah', 'What is your name?', 'How old are you?', 'Where is my bag?', 'How many books?', 'What is your name menanyakan nama.'],
              ['Jawaban dari "What is your name?" adalah', 'My name is ...', 'I am fine', 'Good morning', 'Four books', 'Kita menjawab dengan My name is (nama).'],
              ['"How are you?" artinya', 'Apa kabarmu?', 'Siapa namamu?', 'Apa warnamu?', 'Berapa bukumu?', 'How are you menanyakan kabar.'],
              ['Jawaban sopan untuk "How are you?" adalah', 'I am fine, thank you', 'I am a book', 'She is Cici', 'Two pencils', 'I am fine = saya baik-baik saja.'],
              ['"Terima kasih" dalam Bahasa Inggris adalah', 'Thank you', 'Sorry', 'Hello', 'Please', 'Thank you = terima kasih.'],
              ['"Maaf" dalam Bahasa Inggris adalah', 'Sorry', 'Thank you', 'Good bye', 'Fine', 'I am sorry = saya minta maaf.'],
              ['"Nice to meet you" artinya', 'Senang bertemu denganmu', 'Selamat tidur', 'Ayo makan', 'Sampai besok', 'Diucapkan saat baru berkenalan.'],
              ['"Guru" dalam Bahasa Inggris adalah', 'teacher', 'student', 'doctor', 'farmer', 'Teacher = guru.'],
              ['"This is my friend" artinya', 'Ini adalah temanku', 'Ini bukuku', 'Saya gurumu', 'Itu bebek', 'This is = ini adalah.'],
              ['Saat malam hari sebelum tidur kita ucapkan', 'Good night', 'Good morning', 'Good afternoon', 'Hello', 'Good night = selamat tidur/malam.'],
              ['Cici: "Good morning, Aisyah!" Aisyah menjawab', 'Good morning, Cici!', 'Good night!', 'Two books!', 'Sorry!', 'Balas sapaan pagi dengan Good morning juga.'],
              ['Budi: "Thank you, Lani." Lani menjawab', 'You are welcome', 'Good bye', 'My name is', 'I am sorry', 'You are welcome = sama-sama.'],
              ['Pasangan yang benar: I ... fine.', 'am', 'is', 'are', 'has', 'I selalu berpasangan dengan am.'],
              ['"I live in Porong" artinya saya tinggal di', 'Porong', 'sekolah', 'buku', 'kebun', 'Live in = tinggal di.'],
              ['"Good evening" artinya', 'Selamat malam (sapaan sore/malam)', 'Selamat pagi', 'Terima kasih', 'Apa kabar', 'Good evening dipakai saat bertemu di petang/malam.'],
              ['Kata "happy" artinya', 'senang / bahagia', 'sedih', 'marah', 'lapar', 'I am happy = saya senang.'],
              ['Urutkan kata: name / My / is / Made', 'My name is Made', 'Made is name My', 'Is My Made name', 'Name Made My is', 'Susunan kalimat yang benar: My name is Made.']
            ]
          }
        ]
      },
      {
        babNo: 11,
        judul: 'Aisyah’s Family',
        ikon: 'home',
        halamanBuku: 'Unit 11, hlm. 99–108',
        cp: 'Elemen Menyimak–Berbicara: Menyebutkan nama anggota keluarga inti dan besar dalam Bahasa Inggris sederhana.',
        verifikasi: true,
        subBab: [
          {
            subBabNo: 1,
            judul: 'Family Members (Anggota Keluarga)',
            atp: 'Siswa dapat menyebutkan father, mother, brother, sister, grandfather, dan grandmother.',
            imgKey: 'gotong',
            imgCaption: 'Belajar menyebut anggota keluarga dengan penuh kasih sayang (Ilustrasi AI).',
            imgPrompt: 'Flat vector kids illustration, warm smiling Indonesian family style kids standing neatly, white background, no text',
            pengertian: 'Family artinya keluarga. Keluarga inti terdiri dari ayah (father), ibu (mother), saudara laki-laki (brother), dan saudara perempuan (sister).',
            contoh: [
              'Father = ayah; Mother = ibu.',
              'Brother = kakak/adik laki-laki; Sister = kakak/adik perempuan.',
              'Grandfather = kakek; Grandmother = nenek.',
              'He is my father. She is my mother.'
            ],
            pemantik: ['Siapa saja yang tinggal di rumahmu?', 'Apa Bahasa Inggrisnya ayah dan ibu?'],
            kosakata: [
              { istilah: 'Father', arti: 'Ayah', contohKalimat: 'He is my father.' },
              { istilah: 'Mother', arti: 'Ibu', contohKalimat: 'She is my mother.' },
              { istilah: 'Brother', arti: 'Saudara laki-laki', contohKalimat: 'I have one brother.' },
              { istilah: 'Sister', arti: 'Saudara perempuan', contohKalimat: 'She is my sister.' },
              { istilah: 'Grandfather', arti: 'Kakek', contohKalimat: 'He is my grandfather.' },
              { istilah: 'Grandmother', arti: 'Nenek', contohKalimat: 'She is my grandmother.' }
            ],
            tabel: {
              judul: 'Anggota Keluarga (Family)',
              headers: ['English', 'Indonesia', 'Kata Ganti'],
              rows: [
                ['Father', 'Ayah', 'He'],
                ['Mother', 'Ibu', 'She'],
                ['Brother', 'Saudara laki-laki', 'He'],
                ['Sister', 'Saudara perempuan', 'She'],
                ['Grandfather', 'Kakek', 'He'],
                ['Grandmother', 'Nenek', 'She']
              ]
            },
            hafalkan: [
              'Family = keluarga. Parents = orang tua.',
              'Father = ayah (He). Mother = ibu (She).',
              'Brother = saudara laki-laki (He). Sister = saudara perempuan (She).',
              'Grandfather = kakek (He). Grandmother = nenek (She).',
              'I love my family = Aku sayang keluargaku.'
            ],
            tahukahKamu: 'Panggilan singkat yang akrab untuk father adalah "dad" dan untuk mother adalah "mom"!',
            qaPairs: [
              ['Bahasa Inggris dari "keluarga" adalah', 'family', 'farm', 'friend', 'fruit', 'Family = keluarga.'],
              ['Bahasa Inggris dari "ayah" adalah', 'father', 'mother', 'sister', 'aunt', 'Father = ayah.'],
              ['Bahasa Inggris dari "ibu" adalah', 'mother', 'father', 'brother', 'uncle', 'Mother = ibu.'],
              ['Bahasa Inggris dari "saudara laki-laki" adalah', 'brother', 'sister', 'mother', 'grandmother', 'Brother = kakak/adik laki-laki.'],
              ['Bahasa Inggris dari "saudara perempuan" adalah', 'sister', 'brother', 'father', 'grandfather', 'Sister = kakak/adik perempuan.'],
              ['Bahasa Inggris dari "kakek" adalah', 'grandfather', 'grandmother', 'brother', 'uncle', 'Grandfather = kakek.'],
              ['Bahasa Inggris dari "nenek" adalah', 'grandmother', 'grandfather', 'sister', 'mother', 'Grandmother = nenek.'],
              ['... is my father.', 'He', 'She', 'It', 'They', 'Ayah laki-laki → He.'],
              ['... is my mother.', 'She', 'He', 'It', 'We', 'Ibu perempuan → She.'],
              ['... is my sister.', 'She', 'He', 'It', 'Am', 'Sister perempuan → She.'],
              ['... is my brother.', 'He', 'She', 'It', 'Are', 'Brother laki-laki → He.'],
              ['... is my grandfather.', 'He', 'She', 'It', 'We', 'Grandfather laki-laki → He.'],
              ['... is my grandmother.', 'She', 'He', 'It', 'They', 'Grandmother perempuan → She.'],
              ['Arti kalimat "I love my family" adalah', 'Aku sayang keluargaku', 'Aku punya buku', 'Ini sekolahku', 'Selamat pagi', 'Love = sayang/cinta.'],
              ['Ayah dan ibu bersama-sama disebut', 'parents', 'students', 'animals', 'fruits', 'Parents = orang tua.'],
              ['Bahasa Inggris dari "bayi" adalah', 'baby', 'boy', 'dad', 'mom', 'Baby = bayi.'],
              ['Panggilan akrab untuk "mother" adalah', 'mom', 'dad', 'bro', 'son', 'Mom / mommy = ibu.'],
              ['Panggilan akrab untuk "father" adalah', 'dad', 'mom', 'sis', 'aunt', 'Dad / daddy = ayah.'],
              ['Huruf yang hilang: f a t h _ r', 'e', 'a', 'i', 'o', 'Ejaan benar: father.'],
              ['Huruf yang hilang: m o t h _ r', 'e', 'u', 'i', 'a', 'Ejaan benar: mother.']
            ]
          },
          {
            subBabNo: 2,
            judul: 'Talking About My Family',
            atp: 'Siswa dapat memperkenalkan foto keluarga dengan kalimat sederhana Bahasa Inggris.',
            imgKey: 'sidoarjo',
            imgCaption: 'Berlibur bersama keluarga di lingkungan yang asri (Ilustrasi AI).',
            imgPrompt: 'Flat vector kids illustration, happy rural family scenery near calm river and trees, white background, no text',
            pengertian: 'Kita bisa bercerita tentang keluarga memakai "This is my..." (Ini adalah ... saya) dan "He/She is..." (Dia adalah...).',
            contoh: [
              'This is my father. His name is Mr. Udin.',
              'This is my mother. Her name is Mrs. Ani.',
              'I have one sister and one brother.',
              'We are a happy family!'
            ],
            pemantik: ['Berapa jumlah anggota keluargamu di rumah?', 'Apa arti "Mr." dan "Mrs."?'],
            kosakata: [
              { istilah: 'Mr.', arti: 'Pak / Tuan (untuk laki-laki dewasa)', contohKalimat: 'He is Mr. Udin.' },
              { istilah: 'Mrs.', arti: 'Bu / Nyonya (untuk perempuan menikah)', contohKalimat: 'She is Mrs. Ani.' },
              { istilah: 'His', arti: 'Milik dia (laki-laki)', contohKalimat: 'His name is Made.' },
              { istilah: 'Her', arti: 'Milik dia (perempuan)', contohKalimat: 'Her name is Cici.' }
            ],
            tabel: {
              judul: 'Kata Sapaan Keluarga',
              headers: ['English', 'Arti'],
              rows: [
                ['Mr. (Mister)', 'Bapak'],
                ['Mrs. (Misses)', 'Ibu'],
                ['Uncle', 'Paman / Om'],
                ['Aunt', 'Bibi / Tante']
              ]
            },
            hafalkan: [
              'Mr. = Bapak (untuk ayah/kakek/guru laki-laki).',
              'Mrs. = Ibu (untuk ibu/nenek/guru perempuan).',
              'This is my mother = Ini ibuku.',
              'Uncle = paman. Aunt = bibi.',
              'We are a happy family = Kami keluarga bahagia.'
            ],
            tahukahKamu: 'Dalam Bahasa Inggris, "Aisyah’s family" memakai tanda petik s (’s) yang artinya "keluarganya Aisyah"!',
            qaPairs: [
              ['"This is my mother" artinya', 'Ini adalah ibuku', 'Ini adalah ayahku', 'Ini adalah temanku', 'Ini adalah guruku', 'Mother = ibu.'],
              ['Sebutan "Bapak" sebelum nama laki-laki dewasa adalah', 'Mr.', 'Mrs.', 'Miss', 'Sis', 'Mr. dibaca Mister (Bapak).'],
              ['Sebutan "Ibu" sebelum nama perempuan sudah menikah adalah', 'Mrs.', 'Mr.', 'Boy', 'Dad', 'Mrs. dipakai untuk ibu.'],
              ['Bahasa Inggris dari "paman" adalah', 'uncle', 'aunt', 'sister', 'mother', 'Uncle = paman / om.'],
              ['Bahasa Inggris dari "bibi / tante" adalah', 'aunt', 'uncle', 'brother', 'father', 'Aunt = bibi / tante.'],
              ['"We are a happy family" artinya kami keluarga yang', 'bahagia', 'sedih', 'marah', 'takut', 'Happy = bahagia/senang.'],
              ['... is Mrs. Sari. She is my mother.', 'She', 'He', 'It', 'They', 'Mrs. Sari perempuan → She.'],
              ['... is Mr. Budi. He is my father.', 'He', 'She', 'It', 'We', 'Mr. Budi laki-laki → He.'],
              ['Ayahnya ayah atau ibu kita disebut', 'grandfather', 'brother', 'uncle', 'baby', 'Grandfather = kakek.'],
              ['Ibunya ayah atau ibu kita disebut', 'grandmother', 'sister', 'aunt', 'girl', 'Grandmother = nenek.'],
              ['"I have two sisters" artinya saya punya', 'dua saudara perempuan', 'dua saudara laki-laki', 'satu ibu', 'tiga nenek', 'Two = 2, sisters = saudara perempuan.'],
              ['"I have one brother" artinya saya punya', 'satu saudara laki-laki', 'dua saudara laki-laki', 'satu saudara perempuan', 'satu kakek', 'One = 1, brother = saudara laki-laki.'],
              ['Di rumah ada father, mother, brother, dan aku. Jumlah semuanya', 'four (4)', 'two (2)', 'three (3)', 'six (6)', '1 + 1 + 1 + 1 = 4 (four).'],
              ['Arti "Aisyah’s family" adalah', 'keluarga Aisyah', 'buku Aisyah', 'tas Aisyah', 'sekolah Aisyah', 'Family = keluarga.'],
              ['"Home" atau "house" artinya', 'rumah', 'pasar', 'kolam', 'kebun', 'We live in a house = kami tinggal di rumah.'],
              ['He is my uncle. ... name is Mr. Ali.', 'His', 'Her', 'It', 'My', 'His untuk milik dia laki-laki.'],
              ['She is my aunt. ... name is Mrs. Lina.', 'Her', 'His', 'He', 'Am', 'Her untuk milik dia perempuan.'],
              ['"Who is he?" artinya', 'Siapa dia (laki-laki)?', 'Siapa dia (perempuan)?', 'Di mana rumahmu?', 'Berapa bukumu?', 'Who = siapa.'],
              ['Bahasa Inggris dari "kakak/saudara" laki-laki yang besar adalah', 'big brother', 'big sister', 'little mom', 'small dad', 'Big brother = kakak laki-laki.'],
              ['Bahasa Inggris dari "adik perempuan" adalah', 'little sister', 'little brother', 'big father', 'grandma', 'Little sister = adik perempuan.']
            ]
          }
        ]
      },
      {
        babNo: 12,
        judul: 'She Has Some Fruits',
        ikon: 'apple',
        halamanBuku: 'Unit 12, hlm. 109–118',
        cp: 'Elemen Menyimak–Berbicara: Mengenal nama buah-buahan dan membedakan penggunaan "have" dan "has".',
        verifikasi: true,
        subBab: [
          {
            subBabNo: 1,
            judul: 'Names of Fruits (Nama Buah)',
            atp: 'Siswa dapat menyebutkan nama-nama buah populer dalam Bahasa Inggris.',
            imgKey: 'buahHewan',
            imgCaption: 'Keranjang buah segar: mango, banana, apple, dan orange (Ilustrasi AI).',
            imgPrompt: 'Flat vector kids illustration, woven basket of fresh mango, banana, red apple, and orange fruit, pure white background, no text',
            pengertian: 'Fruits artinya buah-buahan. Makan buah setiap hari membuat tubuh sehat, kuat, dan kaya vitamin.',
            contoh: [
              'Mango = mangga; Banana = pisang.',
              'Apple = apel; Orange = jeruk.',
              'Watermelon = semangka; Papaya = pepaya.',
              'Strawberry = stroberi; Grape = anggur; Avocado = alpukat.'
            ],
            pemantik: ['Buah apa yang sering kamu lihat di Pasar Porong?', 'Apa Bahasa Inggrisnya pisang dan mangga?'],
            kosakata: [
              { istilah: 'Mango', arti: 'Mangga', contohKalimat: 'I have two mangoes.' },
              { istilah: 'Banana', arti: 'Pisang', contohKalimat: 'Banana is yellow.' },
              { istilah: 'Apple', arti: 'Apel', contohKalimat: 'Apple is red.' },
              { istilah: 'Orange', arti: 'Jeruk', contohKalimat: 'She has an orange.' },
              { istilah: 'Watermelon', arti: 'Semangka', contohKalimat: 'Watermelon is big.' }
            ],
            tabel: {
              judul: 'Kosakata Buah-buahan',
              headers: ['English', 'Indonesia', 'Warna Umum'],
              rows: [
                ['Apple', 'Apel', 'Red / green'],
                ['Banana', 'Pisang', 'Yellow'],
                ['Mango', 'Mangga', 'Green / yellow'],
                ['Orange', 'Jeruk', 'Orange'],
                ['Watermelon', 'Semangka', 'Green (luar), red (dalam)'],
                ['Grape', 'Anggur', 'Purple / green']
              ]
            },
            hafalkan: [
              'Fruit = buah. Fruits = buah-buahan.',
              'Apple (apel), banana (pisang), mango (mangga), orange (jeruk).',
              'Watermelon (semangka), papaya (pepaya), grape (anggur), pineapple (nanas).',
              'Avocado (alpukat), strawberry (stroberi).',
              'Sweet = manis. Sour = asam.'
            ],
            tahukahKamu: 'Jawa Timur sangat terkenal dengan buah mangga (mango) manis dan apel (apple) segar!',
            qaPairs: [
              ['Bahasa Inggris dari "pisang" adalah', 'banana', 'apple', 'mango', 'grape', 'Banana = pisang.'],
              ['Bahasa Inggris dari "mangga" adalah', 'mango', 'orange', 'papaya', 'banana', 'Mango = mangga.'],
              ['Bahasa Inggris dari "apel" adalah', 'apple', 'grape', 'melon', 'pear', 'Apple = apel.'],
              ['Bahasa Inggris dari "jeruk" adalah', 'orange', 'mango', 'apple', 'banana', 'Orange = jeruk.'],
              ['Bahasa Inggris dari "semangka" adalah', 'watermelon', 'pineapple', 'strawberry', 'papaya', 'Watermelon = semangka.'],
              ['Bahasa Inggris dari "anggur" adalah', 'grape', 'apple', 'banana', 'orange', 'Grape = anggur.'],
              ['Bahasa Inggris dari "pepaya" adalah', 'papaya', 'mango', 'avocado', 'grape', 'Papaya = pepaya.'],
              ['Bahasa Inggris dari "nanas" adalah', 'pineapple', 'apple', 'watermelon', 'banana', 'Pineapple = nanas.'],
              ['Bahasa Inggris dari "alpukat" adalah', 'avocado', 'orange', 'mango', 'grape', 'Avocado = alpukat.'],
              ['Bahasa Inggris dari "stroberi" adalah', 'strawberry', 'banana', 'papaya', 'melon', 'Strawberry = stroberi.'],
              ['Warna buah "banana" yang matang adalah', 'yellow', 'blue', 'black', 'purple', 'Yellow = kuning.'],
              ['Warna buah "apple" pada umumnya adalah', 'red', 'blue', 'black', 'brown', 'Red = merah.'],
              ['Warna buah "grape" yang umum adalah', 'purple', 'orange', 'yellow', 'brown', 'Purple = ungu.'],
              ['Buah yang ukurannya besar, kulit hijau, daging merah berair adalah', 'watermelon', 'grape', 'strawberry', 'cherry', 'Watermelon = semangka.'],
              ['Arti kata "sweet" untuk rasa buah adalah', 'manis', 'asin', 'pedas', 'pahit', 'Mango is sweet = mangga itu manis.'],
              ['Arti kata "some fruits" adalah', 'beberapa buah', 'satu batu', 'banyak buku', 'tidak ada buah', 'Some = beberapa.'],
              ['Huruf yang hilang: b a n _ n a', 'a', 'i', 'u', 'o', 'Ejaan benar: banana.'],
              ['Huruf yang hilang: m _ n g o', 'a', 'e', 'i', 'u', 'Ejaan benar: mango.'],
              ['"Three apples" artinya', 'tiga apel', 'dua apel', 'empat apel', 'lima apel', 'Three = 3.'],
              ['Makan buah membuat tubuh kita', 'healthy (sehat)', 'sick (sakit)', 'sad (sedih)', 'lazy (malas)', 'Buah kaya vitamin untuk kesehatan.']
            ]
          },
          {
            subBabNo: 2,
            judul: 'Using Have and Has',
            atp: 'Siswa dapat membedakan penggunaan "I have" dengan "He has / She has".',
            imgKey: 'buahHewan',
            imgCaption: 'She has some fruits! He has two bananas! (Ilustrasi AI).',
            imgPrompt: 'Flat vector kids illustration, fresh tropical fruits basket apple mango banana orange, pure white background, no text',
            pengertian: '"Have" dan "has" artinya sama, yaitu MEMPUNYAI. Bedanya: "I / You / We / They" memakai HAVE, sedangkan "He / She / 1 nama orang" memakai HAS.',
            contoh: [
              'I have two apples. (Saya punya dua apel.)',
              'You have three bananas. (Kamu punya tiga pisang.)',
              'She has some fruits. (Dia perempuan punya beberapa buah.)',
              'He has four oranges. (Dia laki-laki punya empat jeruk.)',
              'Cici has a mango. (Cici punya satu mangga.)'
            ],
            pemantik: ['Mana yang benar: "She have" atau "She has"?', 'Jika subjeknya "I" (saya), pakai have atau has?'],
            kosakata: [
              { istilah: 'Have', arti: 'Punya (untuk I, You, We, They)', contohKalimat: 'I have a banana.' },
              { istilah: 'Has', arti: 'Punya (untuk He, She, 1 nama)', contohKalimat: 'He has a mango.' },
              { istilah: 'Basket', arti: 'Keranjang', contohKalimat: 'Fruits are in the basket.' }
            ],
            tabel: {
              judul: 'Pasangan Subjek: Have vs Has',
              headers: ['Pakai HAVE', 'Pakai HAS'],
              rows: [
                ['I have ...', 'He has ...'],
                ['You have ...', 'She has ...'],
                ['We have ...', 'Cici has ... (1 nama)'],
                ['They have ...', 'Made has ... (1 nama)']
              ]
            },
            hafalkan: [
              'I → have (I have...).',
              'You → have (You have...).',
              'He → has (He has...).',
              'She → has (She has...).',
              '1 nama orang (Cici, Made, Mother, Father) → has.'
            ],
            tahukahKamu: 'Cara mudah mengingat: He, She, dan satu nama suka huruf S → jadi pakai haS!',
            qaPairs: [
              ['I ... two apples.', 'have', 'has', 'is', 'am', 'Subjek I selalu memakai have.'],
              ['She ... some fruits.', 'has', 'have', 'am', 'are', 'Subjek She selalu memakai has.'],
              ['He ... three bananas.', 'has', 'have', 'am', 'are', 'Subjek He selalu memakai has.'],
              ['You ... four oranges.', 'have', 'has', 'is', 'am', 'Subjek You selalu memakai have.'],
              ['Cici ... one watermelon.', 'has', 'have', 'am', 'are', 'Cici (1 nama orang) memakai has.'],
              ['Made ... five mangoes.', 'has', 'have', 'am', 'are', 'Made (1 nama orang) memakai has.'],
              ['Mother ... a papaya.', 'has', 'have', 'am', 'are', 'Mother = She → has.'],
              ['Father ... two avocados.', 'has', 'have', 'am', 'are', 'Father = He → has.'],
              ['We ... some grapes.', 'have', 'has', 'is', 'am', 'We (kami) memakai have.'],
              ['They ... six strawberries.', 'have', 'has', 'is', 'am', 'They (mereka) memakai have.'],
              ['Arti kata "have" dan "has" adalah', 'mempunyai', 'makan', 'tidur', 'berlari', 'Keduanya berarti punya/memiliki.'],
              ['Manakah kalimat yang BENAR?', 'She has an apple.', 'She have an apple.', 'I has an apple.', 'He have an apple.', 'She berpasangan dengan has.'],
              ['Pilih kalimat "have" yang tepat berikut ini:', 'I have some bananas.', 'I has some bananas.', 'Cici have bananas.', 'He have bananas.', 'I berpasangan dengan have.'],
              ['Manakah kalimat yang SALAH?', 'He have two oranges.', 'He has two oranges.', 'I have two oranges.', 'You have two oranges.', 'He seharusnya memakai has.'],
              ['"Aisyah has four bananas" artinya Aisyah punya', 'empat pisang', 'lima pisang', 'empat apel', 'tiga mangga', 'Four = 4, bananas = pisang.'],
              ['"Joshua has two apples" artinya Joshua punya', 'dua apel', 'satu apel', 'tiga apel', 'dua jeruk', 'Two = 2, apples = apel.'],
              ['"My sister ... a mango." Kata yang tepat adalah', 'has', 'have', 'are', 'am', 'My sister = She → has.'],
              ['"My brother ... three oranges." Kata yang tepat adalah', 'has', 'have', 'are', 'am', 'My brother = He → has.'],
              ['Lengkapi: ... has five grapes. (subjek yang cocok)', 'She', 'I', 'You', 'They', 'Karena pakai has, subjek yang cocok adalah She.'],
              ['Lengkapi: ... have two mangoes. (subjek yang cocok)', 'I', 'She', 'He', 'Cici', 'Karena pakai have, subjek yang cocok adalah I.']
            ]
          }
        ]
      },
      {
        babNo: 13,
        judul: 'I Like Fruits',
        ikon: 'heart',
        halamanBuku: 'Unit 13, hlm. 119–128',
        cp: 'Elemen Menyimak–Berbicara: Mengungkapkan buah kesukaan dengan "I like..." dan "He/She likes...".',
        verifikasi: true,
        subBab: [
          {
            subBabNo: 1,
            judul: 'Expressing Likes (I like / likes)',
            atp: 'Siswa dapat menyatakan kesukaan dengan "I like..." dan tidak suka dengan "I do not like...".',
            imgKey: 'buahHewan',
            imgCaption: 'I like mango and banana! Sebutkan buah kesukaanmu! (Ilustrasi AI).',
            imgPrompt: 'Flat vector kids illustration, cheerful basket of tropical fruits banana mango apple orange, white background, no text',
            pengertian: '"I like..." artinya "Saya suka...". Jika menanyakan kesukaan teman, tanyakan: "Do you like...?" (Apakah kamu suka...?).',
            contoh: [
              'I like mango. (Saya suka mangga.)',
              'I like apples and bananas.',
              'She likes watermelon. (Dia suka semangka — tambah -s pada likes!)',
              'Do you like orange? Yes, I do! / No, I do not.'
            ],
            pemantik: ['Do you like banana?', 'Do you like mango?'],
            kosakata: [
              { istilah: 'Like', arti: 'Suka', contohKalimat: 'I like papaya.' },
              { istilah: 'Likes', arti: 'Suka (untuk He/She)', contohKalimat: 'Cici likes strawberry.' },
              { istilah: 'Yes, I do', arti: 'Ya, saya suka', contohKalimat: 'Do you like apple? Yes, I do.' },
              { istilah: 'No, I don’t', arti: 'Tidak, saya tidak suka', contohKalimat: 'No, I don’t like sour fruit.' }
            ],
            tabel: {
              judul: 'Pola Kalimat Kesukaan',
              headers: ['Subjek', 'Kalimat Positif', 'Arti'],
              rows: [
                ['I', 'I like mango.', 'Saya suka mangga.'],
                ['You', 'You like apple.', 'Kamu suka apel.'],
                ['He', 'He likes banana.', 'Dia (lk) suka pisang.'],
                ['She', 'She likes orange.', 'Dia (pr) suka jeruk.']
              ]
            },
            hafalkan: [
              'I like ... = Saya suka ...',
              'I don’t like ... = Saya tidak suka ...',
              'He likes ... / She likes ... (pakai -s!).',
              'Do you like ...? = Apakah kamu suka ...?',
              'Jawaban: Yes, I do (Ya) / No, I don’t (Tidak).'
            ],
            tahukahKamu: 'Walau tidak menyukai suatu buah, kita tetap berbicara sopan dan tidak mengejek makanan teman!',
            qaPairs: [
              ['"Saya suka mangga" dalam Bahasa Inggris adalah', 'I like mango', 'I have mango', 'She like mango', 'I am mango', 'Like = suka.'],
              ['"Saya suka pisang" dalam Bahasa Inggris adalah', 'I like banana', 'I like apple', 'I like book', 'I like duck', 'Banana = pisang.'],
              ['Arti kata "like" adalah', 'suka', 'benci', 'tidur', 'lari', 'Like = suka/menyukai.'],
              ['She ... strawberry. (ingat aturan He/She!)', 'likes', 'like', 'liking', 'am', 'Untuk She/He tambahkan -s menjadi likes.'],
              ['He ... watermelon.', 'likes', 'like', 'is', 'are', 'He memakai likes.'],
              ['I ... orange.', 'like', 'likes', 'is', 'has', 'I memakai like (tanpa -s).'],
              ['You ... grapes.', 'like', 'likes', 'is', 'has', 'You memakai like (tanpa -s).'],
              ['Cici ... papaya.', 'likes', 'like', 'am', 'are', 'Cici (1 nama) → likes.'],
              ['"Do you like apple?" artinya', 'Apakah kamu suka apel?', 'Berapa apelmu?', 'Mana apelmu?', 'Apa warna apel?', 'Do you like menanyakan kesukaan.'],
              ['Jika kamu SUKA apel, jawaban untuk "Do you like apple?" adalah', 'Yes, I do.', 'No, I am not.', 'Good bye.', 'Three apples.', 'Yes, I do = ya, saya suka.'],
              ['Jika kamu TIDAK suka durian, jawaban sopannya adalah', 'No, I don’t.', 'Yes, I do.', 'Good morning.', 'Thank you.', 'No, I don’t (do not) = tidak.'],
              ['"I like avocado" artinya', 'Saya suka alpukat', 'Saya suka anggur', 'Saya suka nanas', 'Saya punya alpukat', 'Avocado = alpukat.'],
              ['"Father likes mango" artinya', 'Ayah suka mangga', 'Ibu suka mangga', 'Ayah suka pisang', 'Adik suka mangga', 'Father = ayah, likes = suka.'],
              ['"Mother likes papaya" artinya', 'Ibu suka pepaya', 'Ayah suka pepaya', 'Ibu suka apel', 'Kakak suka jeruk', 'Mother = ibu.'],
              ['Arti kalimat "What fruit do you like?" adalah', 'Buah apa yang kamu suka?', 'Hewan apa ini?', 'Siapa namamu?', 'Berapa umurmu?', 'What fruit = buah apa.'],
              ['Manakah kalimat yang BENAR?', 'Made likes banana.', 'Made like banana.', 'I likes banana.', 'She like apple.', 'Made = He → likes.'],
              ['Pilih kalimat "like" yang tepat untuk subjek "I":', 'I like red apples.', 'I likes red apples.', 'He like red apples.', 'Cici like orange.', 'I → like.'],
              ['"Yummy" atau "delicious" artinya', 'enak / lezat', 'kotor', 'pahit sekali', 'mahal', 'The mango is delicious = mangga itu lezat.'],
              ['"Eat" dalam Bahasa Inggris artinya', 'makan', 'minum', 'tidur', 'baca', 'I eat banana = saya makan pisang.'],
              ['"Drink" dalam Bahasa Inggris artinya', 'minum', 'makan', 'lompat', 'tulis', 'I drink orange juice = saya minum jus jeruk.']
            ]
          },
          {
            subBabNo: 2,
            judul: 'Healthy Fruit Snacks',
            atp: 'Siswa dapat mengenal kebiasaan makan buah sehat dan mencuci buah sebelum dimakan dalam kalimat sederhana.',
            imgKey: 'buahHewan',
            imgCaption: 'Buah segar adalah camilan sehat untuk anak kelas 1 (Ilustrasi AI).',
            imgPrompt: 'Flat vector kids illustration, fresh washed healthy fruits in basket on white background, no text',
            pengertian: 'Healthy snack adalah camilan sehat seperti buah segar, jus buah, atau salad buah. Sebelum makan buah, cuci buah dan cuci tangan!',
            contoh: [
              'Wash the apple! (Cuci apelnya!)',
              'Peel the banana! (Kupas pisangnya!)',
              'Cut the watermelon! (Potong semangkanya!)',
              'Orange juice is fresh and healthy.'
            ],
            pemantik: ['Buah apa yang harus dikupas kulitnya sebelum dimakan?', 'Buah apa yang bisa langsung dimakan setelah dicuci bersih?'],
            kosakata: [
              { istilah: 'Wash', arti: 'Mencuci', contohKalimat: 'Wash the fruits with clean water.' },
              { istilah: 'Peel', arti: 'Mengupas', contohKalimat: 'Peel the banana first.' },
              { istilah: 'Juice', arti: 'Jus (sari buah)', contohKalimat: 'I like mango juice.' },
              { istilah: 'Healthy', arti: 'Sehat', contohKalimat: 'Fruits are healthy food.' }
            ],
            tabel: {
              judul: 'Cara Menikmati Buah (English)',
              headers: ['Kata Kerja', 'Arti', 'Contoh Buah'],
              rows: [
                ['Wash', 'Cuci', 'Apple, grape, strawberry'],
                ['Peel', 'Kupas', 'Banana, orange, mango'],
                ['Cut', 'Potong (bantuan orang tua)', 'Watermelon, papaya, pineapple']
              ]
            },
            hafalkan: [
              'Healthy = sehat. Fresh = segar.',
              'Wash = cuci. Peel = kupas. Cut = potong.',
              'Water = air. Clean water = air bersih.',
              'Mango juice = jus mangga. Orange juice = jus jeruk.',
              'Eat fruits every day = makan buah setiap hari.'
            ],
            tahukahKamu: 'Jangan memotong buah memakai pisau tajam sendiri ya! Mintalah bantuan ayah atau ibu.',
            qaPairs: [
              ['Sebelum makan apel, kita harus "wash the apple". Arti "wash" adalah', 'mencuci', 'melempar', 'menggambar', 'menjual', 'Wash = mencuci dengan air bersih.'],
              ['"Peel the banana" artinya ... pisang.', 'kupas', 'cuci', 'goreng', 'lempar', 'Peel = mengupas kulit.'],
              ['"Orange juice" artinya', 'jus jeruk', 'jus mangga', 'susu cokelat', 'air teh', 'Juice = jus buah.'],
              ['"Mango juice" artinya', 'jus mangga', 'jus apel', 'jus alpukat', 'jus tomat', 'Mango = mangga.'],
              ['Arti kata "healthy" adalah', 'sehat', 'sakit', 'kotor', 'berat', 'Healthy food = makanan sehat.'],
              ['Arti kata "fresh" adalah', 'segar', 'busuk', 'kering', 'lama', 'Fresh fruit = buah segar.'],
              ['Buah yang kulitnya mudah dikupas dengan tangan anak adalah', 'banana and orange', 'watermelon', 'pineapple', 'coconut', 'Pisang dan jeruk mudah dikupas.'],
              ['Buah yang bisa dimakan kulitnya setelah dicuci bersih adalah', 'apple and grape', 'banana', 'pineapple', 'durian', 'Kulit apel dan anggur tipis dan bisa dimakan.'],
              ['"Clean water" artinya', 'air bersih', 'air kotor', 'api panas', 'es krim', 'Clean = bersih, water = air.'],
              ['Arti kata "cut" adalah', 'potong', 'minum', 'tidur', 'baca', 'Memotong buah harus dibantu orang tua.'],
              ['"Wash your hands!" artinya', 'Cuci tanganmu!', 'Tutup bukumu!', 'Buka pintumu!', 'Rapikan tasmu!', 'Hands = tangan.'],
              ['"Banana is yellow and sweet." Arti kalimat ini adalah pisang berwarna kuning dan', 'manis', 'asam', 'asin', 'pedas', 'Sweet = manis.'],
              ['"Lemon is sour." Arti kata "sour" adalah', 'asam / kecut', 'manis', 'pedas', 'gurih', 'Lemon rasanya asam.'],
              ['"Big watermelon" artinya semangka yang', 'besar', 'kecil', 'tipis', 'pendek', 'Big = besar.'],
              ['"Small grape" artinya anggur yang', 'kecil', 'besar', 'panjang', 'tinggi', 'Small = kecil.'],
              ['"Fruit salad" artinya', 'salad buah', 'sup ayam', 'nasi goreng', 'roti bakar', 'Salad buah campuran aneka buah segar.'],
              ['Kulit pisang setelah dimakan dibuang ke', 'trash bin (tempat sampah)', 'floor (lantai)', 'table (meja)', 'bag (tas)', 'Kulit pisang di lantai bisa membuat orang terpeleset!'],
              ['"Every day" artinya', 'setiap hari', 'setahun sekali', 'kemarin', 'tidak pernah', 'Eat fruits every day = makan buah setiap hari.'],
              ['"Milk" dalam Bahasa Inggris artinya', 'susu', 'air', 'jus', 'teh', 'Susu dan buah adalah menu sehat anak kelas 1.'],
              ['Camilan paling sehat untuk bekal sekolah adalah', 'fresh fruits (buah segar)', 'too much candy', 'spicy chips only', 'dirty ice', 'Buah segar penuh vitamin dan serat.']
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'bjawa',
    nama: 'Muatan Lokal Bahasa Jawa',
    namaPendek: 'B. Jawa',
    ikon: 'feather',
    warna: '#b45309',
    warnaTeks: '#ffffff',
    opsional: false,
    bukuAcuan: 'Tantri Basa Kelas 1 SD/MI (Muatan Lokal Wajib Provinsi Jawa Timur)',
    tahunBuku: 2016,
    penerbit: 'Dinas Pendidikan Provinsi Jawa Timur',
    penulis: 'Tim Penyusun Buku Bahasa Jawa Jawa Timur',
    urlBuku: 'https://dindik.jatimprov.go.id',
    deskripsi: 'Wulangan semester genap (Tantri Basa Kelas 1): Wulangan 4 Kulawargaku (ngoko–krama & ukara prentah/panjaluk), Wulangan 5 Pengalamanku, Wulangan 6 Lingkungan Resik lan Asri, lan Wulangan 7 Sato Iwen, Karang Kitri, & Tembang Dolanan.',
    bab: [
      {
        babNo: 4,
        judul: 'Kulawargaku (Keluargaku)',
        ikon: 'users',
        halamanBuku: 'Wulangan 4, Semester Genap (Tantri Basa)',
        cp: 'CP Mulok Bahasa Jawa Jatim Fase A: Mengenal kosakata anggota keluarga, unggah-ungguh basa ngoko–krama sederhana, serta memahami ukara prentah (perintah) dan ukara panjaluk (permintaan).',
        verifikasi: true,
        subBab: [
          {
            subBabNo: 1,
            judul: 'Anggota Kulawarga lan Basa Ngoko–Krama',
            atp: 'Siswa saged nyebataken anggota kulawarga lan mbedakaken tembung ngoko saha krama sederhana.',
            imgKey: 'gotong',
            imgCaption: 'Anak-anak Jawa Timur urip rukun lan matur nganggo basa krama sopan (Ilustrasi AI).',
            imgPrompt: 'Flat vector kids illustration, smiling East Java Indonesian children playing and greeting politely, white background, no text',
            pengertian: 'Kulawarga yaiku wong-wong sing manggon saomah (bapak, ibu, mas/mbak, adhik, simbah). Basa NGOKO kanggo kanca sebaya, dene basa KRAMA kanggo matur marang wong tuwa lan guru.',
            contoh: [
              'Bapak / Rama (ayah), Ibu, Mas / Kangmas (kakak lk), Mbak / Mbakyu (kakak pr), Adhik (adik).',
              'Eyang / Simbah kakung (kakek), Eyang / Simbah putri (nenek), Paklik / Bulik (paman/bibi).',
              'Ngoko → Krama: mangan → dhahar; turu → sare; lunga → tindak; teka → rawuh.',
              'Matur nuwun (terima kasih), Nuwun sewu (permisi), Nyuwun pangapunten (minta maaf).'
            ],
            pemantik: ['Sapa wae anggota kulawargamu ing omah?', 'Apa basa kramane tembung "mangan" lan "turu" kanggo Simbah?'],
            kosakata: [
              { istilah: 'Kulawarga', arti: 'Keluarga', contohKalimat: 'Kulawargaku manggon ing Porong.' },
              { istilah: 'Eyang kakung / putri', arti: 'Kakek / Nenek', contohKalimat: 'Eyang kakung lan eyang putri tindak pengajian.' },
              { istilah: 'Matur nuwun', arti: 'Terima kasih (krama)', contohKalimat: 'Matur nuwun, Bu, sampun maringi buku.' },
              { istilah: 'Nuwun sewu', arti: 'Permisi (krama)', contohKalimat: 'Nuwun sewu, Pak, badhe liwat.' }
            ],
            tabel: {
              judul: 'Anggota Kulawarga & Tembung Ngoko–Krama',
              headers: ['Basa Indonesia', 'Ngoko / Umume', 'Krama Inggil (kanggo Wong Tuwa)'],
              rows: [
                ['Ayah / Ibu', 'Bapak / Ibu', 'Rama / Ibu (ngajeni)'],
                ['Kakek / Nenek', 'Simbah lanang / wadon', 'Eyang kakung / Eyang putri'],
                ['Makan / Minum', 'mangan / ngombe', 'dhahar / ngunjuk'],
                ['Tidur / Pergi', 'turu / lunga', 'sare / tindak'],
                ['Datang / Duduk', 'teka / lungguh', 'rawuh / pinarak (lenggah)']
              ]
            },
            hafalkan: [
              'Kulawarga = keluarga; Mas = kakak lk; Mbak = kakak pr; Adhik = adik.',
              'Simbah kakung = kakek; Simbah putri = nenek; Paklik/Bulik = adik ayah/ibu.',
              'Basa ngoko kanggo kanca sebaya; basa krama kanggo wong tuwa lan guru.',
              'Mangan → dhahar; Ngombe → ngunjuk; Turu → sare; Lunga → tindak.',
              'Matur nuwun = terima kasih; Nuwun sewu = permisi; Nyuwun pangapunten = maaf.'
            ],
            tahukahKamu: 'Ing tlatah Sidoarjo lan Porong, celukan akrab kanggo kakak laki-laki kerep disebut "Cak" utawa "Mas" lan kakak perempuan "Ning" utawa "Mbak"!',
            qaPairs: [
              ['Tembung "kulawarga" tegese', 'keluarga', 'sekolah', 'pasar', 'kanca', 'Kulawarga artinya keluarga.'],
              ['Kakak laki-laki ing Basa Jawa diarani', 'mas / kangmas', 'mbak', 'adhik', 'bulik', 'Mas / kangmas = kakak laki-laki.'],
              ['Kakak perempuan ing Basa Jawa diarani', 'mbak / mbakyu', 'mas', 'paklik', 'eyang kakung', 'Mbak / mbakyu = kakak perempuan.'],
              ['Kakek (bapake bapak utawa ibu) ing Basa Jawa diarani', 'simbah / eyang kakung', 'eyang putri', 'paklik', 'adhik', 'Kakung artinya laki-laki.'],
              ['Nenek (ibune bapak utawa ibu) ing Basa Jawa diarani', 'simbah / eyang putri', 'eyang kakung', 'pakdhe', 'mas', 'Putri artinya perempuan.'],
              ['Adike bapak utawa ibu sing lanang diarani', 'paklik', 'pakdhe', 'bulik', 'mbak', 'Paklik (bapak cilik) = paman lebih muda.'],
              ['Adike bapak utawa ibu sing wadon diarani', 'bulik', 'budhe', 'paklik', 'eyang', 'Bulik (ibu cilik) = bibi lebih muda.'],
              ['Kakake bapak utawa ibu sing lanang diarani', 'pakdhe', 'paklik', 'adhik', 'mas', 'Pakdhe (bapak gedhe) = paman lebih tua.'],
              ['Anak paling cilik (terakhir) ing kulawarga diarani anak', 'ragil (wuragil)', 'mbarep', 'tuwa', 'gedhe', 'Mbarep = sulung; ragil = bungsu.'],
              ['Basa sing digunakake matur marang wong tuwa lan guru yaiku basa', 'krama', 'ngoko kasar', 'bengok', 'guyon', 'Basa krama luwih sopan kanggo wong sing luwih tuwa.'],
              ['Basa sing biasa digunakake ngomong karo kanca sebaya yaiku basa', 'ngoko', 'krama inggil', 'asing', 'sandi', 'Basa ngoko akrab kanggo kanca saumuran.'],
              ['"Terima kasih" ing Basa Jawa sopan yaiku', 'matur nuwun', 'nuwun sewu', 'sugeng enjang', 'monggo', 'Matur nuwun = terima kasih.'],
              ['"Permisi" yen liwat ing ngarepe wong tuwa yaiku', 'nuwun sewu', 'matur nuwun', 'sugeng dalu', 'ora apa-apa', 'Nuwun sewu diucapake karo rada mbungkuk.'],
              ['"Minta maaf" ing Basa Jawa krama yaiku', 'nyuwun pangapunten', 'matur nuwun', 'sugeng siang', 'tindak', 'Nyuwun pangapunten = mohon maaf.'],
              ['"Selamat pagi" ing Basa Jawa yaiku', 'sugeng enjang', 'sugeng siang', 'sugeng sonten', 'sugeng dalu', 'Enjang = pagi.'],
              ['Basa kramane "mangan" (makan) kanggo Ibu yaiku', 'dhahar', 'sare', 'tindak', 'ngunjuk', 'Ibu lagi dhahar sega pecel.'],
              ['Basa kramane "turu" (tidur) kanggo Simbah yaiku', 'sare', 'dhahar', 'rawuh', 'lenggah', 'Simbah sampun sare.'],
              ['Basa kramane "lunga" (pergi) kanggo Bapak yaiku', 'tindak', 'sare', 'dhahar', 'ngombe', 'Bapak tindak menyang Pasar Porong.'],
              ['Basa kramane "teka" (datang) kanggo Bu Guru yaiku', 'rawuh', 'turu', 'mangan', 'lunga', 'Bu Guru sampun rawuh ing kelas.'],
              ['Ukara sing bener kanggo ngurmati wong tuwa yaiku', 'Ibu sampun dhahar.', 'Ibu sampun mangan.', 'Aku sampun dhahar.', 'Simbah lagi turu.', 'Dhahar krama inggil mung kanggo wong sing diajeni (ibu/bapak/simbah).']
            ]
          },
          {
            subBabNo: 2,
            judul: 'Ukara Prentah lan Ukara Panjaluk',
            atp: 'Siswa saged mbedakaken ukara prentah (kalimat perintah) lan ukara panjaluk (kalimat permintaan) kanthi sopan.',
            imgKey: 'gotong',
            imgCaption: 'Ngucapake panjaluk lan prentah kanthi sopan karo kanca lan kulawarga (Ilustrasi AI).',
            imgPrompt: 'Flat vector kids illustration, polite Indonesian elementary kids sharing classroom items and helping kindly, white background, no text',
            pengertian: 'Ukara prentah yaiku ukara sing isine kongkonan (perintah) supaya wong liya nindakake pakaryan, biasane dipungkasi tanda seru (!). Ukara panjaluk yaiku ukara sing isine njaluk tulung kanthi alus lan sopan.',
            contoh: [
              'Ukara prentah: Tutupen lawange! / Resikana mejamu! / Buwangen uwuh ing kranjang!',
              'Ukara prentah larangan: Aja rame-rame ing kelas! / Aja mbuwang sampah ing kali!',
              'Ukara panjaluk (sopan): Tulung jupukna buku kuwi! / Nyuwun tulung, Mbak, bukakna lawang!',
              'Wangsulan sopan yen dijaluki tulung: Inggih, siap! / Mangga, takrewangi!'
            ],
            pemantik: ['Endi sing luwih alus yen njaluk bantuan kanca: "Jupukna!" apa "Tulung jupukna!"?', 'Tanda waca apa sing dienggo ing pungkasane ukara prentah?'],
            kosakata: [
              { istilah: 'Ukara prentah', arti: 'Kalimat perintah / suruhan', contohKalimat: 'Sapinen latar omah kuwi!' },
              { istilah: 'Ukara panjaluk', arti: 'Kalimat permintaan tolong yang sopan', contohKalimat: 'Tulung siramna kembang ing ngarep!' },
              { istilah: 'Tulung / Nyuwun', arti: 'Tolong / mohon (kata sopan permintaan)', contohKalimat: 'Nyuwun pangapunten lan nyuwun tulung.' },
              { istilah: 'Aja', arti: 'Jangan (larangan)', contohKalimat: 'Aja lali sinau saben bengi!' }
            ],
            tabel: {
              judul: 'Bedane Ukara Prentah lan Ukara Panjaluk',
              headers: ['Jenis Ukara', 'Ciri-ciri', 'Tuladha Ukara'],
              rows: [
                ['Ukara Prentah (Perintah)', 'Kongkonan langsung, akhiran -en / -a / -na, tanda seru (!)', 'Tutupen jendhelane! / Sinaua sing sregep!'],
                ['Ukara Prentah Larangan', 'Nganggo tembung "Aja..." (jangan)', 'Aja nyoret tembok sekolah!'],
                ['Ukara Panjaluk (Permintaan)', 'Nganggo tembung alus "Tulung / Nyuwun tulung / Nyuwun"', 'Tulung jupukna potelotku, Lan!']
              ]
            },
            hafalkan: [
              'Ukara prentah = kalimat perintah (kongkonan) supaya nindakake pakaryan.',
              'Ukara prentah dipungkasi nganggo tanda seru (!).',
              'Tembung "Aja" tegese jangan (kanggo ukara larangan).',
              'Ukara panjaluk = kalimat permintaan nganggo tembung sopan: Tulung / Nyuwun tulung.',
              'Marang wong tuwa lan guru nggunakake tembung "Nyuwun tulung" utawa "Nyuwun sewu".'
            ],
            tahukahKamu: 'Senajan aweh prentah marang adhik utawa kanca, luwih apik nganggo tembung "tulung" lan swara alus supaya ora gawe lara ati!',
            qaPairs: [
              ['Ukara sing isine kongkonan (perintah) marang wong liya diarani', 'ukara prentah', 'ukara pitakon', 'ukara crita', 'tembang dolanan', 'Ukara prentah tegese kalimat perintah.'],
              ['Ukara sing isine njaluk tulung kanthi alus lan sopan diarani', 'ukara panjaluk', 'ukara pitakon', 'ukara pawarta', 'ukara sesanti', 'Ukara panjaluk tegese kalimat permintaan.'],
              ['Tanda waca ing pungkasan ukara prentah yaiku tanda', 'seru (!)', 'titik (.)', 'pitakon (?)', 'koma (,)', 'Kalimat perintah diakhiri tanda seru (!).'],
              ['Tembung sing dadi ciri ukara panjaluk marang kanca yaiku', 'tulung', 'cepet', 'awas', 'lunga', 'Tulung gawe ukara panjaluk luwih alus lan sopan.'],
              ['Yen njaluk tulung marang Ibu utawa Bu Guru, luwih sopan nganggo tembung', 'nyuwun tulung', 'hei cepet', 'kudu gelem', 'jupukna saiki', 'Nyuwun tulung iku basa krama alus.'],
              ['Tembung "aja" ing ukara "Aja rame ing kelas!" tegese', 'jangan', 'silakan', 'harus', 'ayo', 'Aja = jangan (kalimat larangan).'],
              ['Tuladha ukara PANJALUK sing sopan yaiku', 'Tulung jupukna buku iku, Dik!', 'Minggir kabeh saiki!', 'Kowe kudu nulis cepet!', 'Aja cedhak-cedhak!', 'Nganggo tembung tulung kanthi sopan.'],
              ['Tuladha ukara PRENTAH kanggo njaga karesikan yaiku', 'Buwangen uwuh ing panggonane!', 'Sapa jenengmu?', 'Ibu mundhut pelem.', 'Omahku ana ing Porong.', 'Buwangen akhiran -en mujudake prentah.'],
              ['Genepi ukara: "... resikana papan tulise, Raka!" (luwih sopan)', 'Tulung', 'Heh', 'Awas', 'Ora', 'Tulung gawe panyuwun dadi sopan.'],
              ['Genepi ukara larangan: "... mbuwang sampah menyang Kali Porong!"', 'Aja', 'Mangga', 'Ayo', 'Matur', 'Aja = jangan.'],
              ['Tembung "tutupen" ing ukara "Tutupen lawange!" tegese', 'tutuplah', 'bukalah', 'sapulah', 'lihatlah', 'Tutup + -en = tutuplah.'],
              ['Tembung "resikana" ing ukara "Resikana mejamu!" tegese', 'bersihkanlah', 'kotori', 'pindahlah', 'tutuplah', 'Resik + -ana = bersihkanlah.'],
              ['Tembung "sinaua" ing ukara "Sinaua sing sregep!" tegese', 'belajarlah', 'tidurlah', 'mainlah', 'berlarilah', 'Sinau + -a = belajarlah.'],
              ['Yen kanca nyuwun tulung njupukake penghapus sing tiba, sikap kita', 'gelem mbantu kanthi seneng', 'menolak lan ngguyu', 'ngalih adoh', 'nesu-nesu', 'Mbantu kanca gawe paseduluran tambah raket.'],
              ['Ukara "Nyuwun sewu, Bu, kula badhe menyang kamar mandi." nuduhake sikap', 'sopan lan njaluk izin', 'nesu', 'pamer', 'kesed', 'Njaluk izin menyang guru kudu sopan.'],
              ['Tembung "jupukna" tegese', 'ambilkan', 'buangkan', 'simpanlah', 'tuliskan', 'Jupuk = ambil; jupukna = ambilkan.'],
              ['Tembung "wacanen" tegese', 'bacalah', 'tulislah', 'dengarkanlah', 'gambarlah', 'Waca = baca; wacanen = bacalah.'],
              ['Ing ngisor iki sing BUKAN ukara prentah yaiku', 'Siti tuku roti ing pasar.', 'Sapinen latar kuwi!', 'Aja bengok-bengok!', 'Bukaken bukumu!', 'Siti tuku roti iku ukara crita (kalimat berita).'],
              ['Nalika ngucapake ukara prentah utawa panjaluk, swarane becike', 'alus, cetha, lan ora mbentak', 'bengok-bengok banter', 'nesu banget', 'cepet ora cetha', 'Swara alus nuduhake bocah sing duwe tata krama.'],
              ['Yen wis ditulungi kanca, aja lali ngucapake', 'matur nuwun', 'nuwun sewu', 'sugeng enjang', 'aja', 'Matur nuwun = terima kasih.']
            ]
          }
        ]
      },
      {
        babNo: 5,
        judul: 'Pengalamanku',
        ikon: 'smile',
        halamanBuku: 'Wulangan 5, Semester Genap (Tantri Basa)',
        cp: 'CP Mulok Bahasa Jawa Jatim Fase A: Menceritakan pengalaman sehari-hari yang menyenangkan serta mengenal tembung aran (kata benda) dan tembung kriya (kata kerja).',
        verifikasi: true,
        subBab: [
          {
            subBabNo: 1,
            judul: 'Crita Pengalaman Nyenengake',
            atp: 'Siswa saged mangerteni isi crita cekak babagan pengalaman sing nyenengake lan ngrenyuhake.',
            imgKey: 'sidoarjo',
            imgCaption: 'Dolan menyang Candi Pari lan tambak iwak ing Sidoarjo iku pengalaman nyenengake (Ilustrasi AI).',
            imgPrompt: 'Flat vector kids illustration, happy children visiting East Java red brick temple and fish pond on sunny weekend, white background, no text',
            pengertian: 'Pengalaman yaiku kedadeyan sing wis tau dialami awake dhewe. Pengalaman ana sing nyenengake (senang), ana sing lucu, lan ana sing nyedhihake (sedih).',
            contoh: [
              'Dolan menyang Candi Pari Porong bareng bapak lan ibu.',
              'Mancing lan ndelok iwak bandeng ing tambak Sidoarjo.',
              'Entuk biji apik amarga sregep sinau.',
              'Tiba saka sepedha (pengalaman nyedhihake, dadi luwih ati-ati).'
            ],
            pemantik: ['Pengalaman apa sing paling mbok senengi nalika prei sekolah?', 'Tau dolan menyang ngendi karo kulawarga?'],
            kosakata: [
              { istilah: 'Pengalaman', arti: 'Peristiwa yang pernah dialami', contohKalimat: 'Pengalaman dolan ing pantai nyenengake.' },
              { istilah: 'Nyenengake', arti: 'Menyenangkan / bikin gembira', contohKalimat: 'Sinau bareng kanca iku nyenengake.' },
              { istilah: 'Nyedhihake', arti: 'Menyedihkan', contohKalimat: 'Kelangan potelot iku nyedhihake.' },
              { istilah: 'Prei', arti: 'Libur', contohKalimat: 'Dina Minggu sekolah prei.' }
            ],
            tabel: {
              judul: 'Tuladha Pengalaman',
              headers: ['Nyenengake (Senang)', 'Nyedhihake (Sedih)'],
              rows: [
                ['Plesir menyang Candi Pari Porong', 'Tiba saka sepedha nalika dolanan'],
                ['Ulang taun diparingi kado buku', 'Lara panas ora bisa mlebu sekolah'],
                ['Menang lomba mewarnai', 'Kucing kesayangan lara']
              ]
            },
            hafalkan: [
              'Pengalaman yaiku kedadeyan sing wis tau kita alami.',
              'Pengalaman nyenengake gawe ati bungah (senang).',
              'Pengalaman nyedhihake dadi piwulang supaya luwih ati-ati.',
              'Yen nyritakake pengalaman, swarane kudu cetha (jelas) lan sopan.',
              'Sregep = rajin, bungah = gembira, prei = libur.'
            ],
            tahukahKamu: 'Nalika kanca lagi crita ing ngarep kelas, kita kudu ngrungokake kanthi anteng supaya ngajeni kanca!',
            qaPairs: [
              ['Kedadeyan sing wis tau kita alami diarani', 'pengalaman', 'impian', 'dolanan', 'tontonan', 'Pengalaman wis tau kedadeyan.'],
              ['Tembung "nyenengake" tegese', 'menyenangkan', 'menyedihkan', 'menakutkan', 'melelahkan', 'Nyenengake saka tembung seneng.'],
              ['Tembung "bungah" padha tegese karo', 'seneng', 'sedhih', 'nesu', 'wedi', 'Bungah = senang/gembira.'],
              ['Tembung "prei" tegese', 'libur', 'mlebu', 'turu', 'sinau', 'Dina Minggu iku dina prei.'],
              ['Dolan menyang Candi Pari bareng kulawarga iku pengalaman sing', 'nyenengake', 'nyedhihake', 'medeni', 'ala', 'Plesir bareng kulawarga gawe ati seneng.'],
              ['Tiba saka sepedha nganti dhengkule lecet iku pengalaman', 'nyedhihake', 'nyenengake', 'lucu banget', 'apik', 'Pengalaman tiba ngajari supaya luwih ati-ati.'],
              ['Lawan tembung (kosok balen) saka "seneng" yaiku', 'sedhih / susah', 'bungah', 'guyu', 'ramah', 'Seneng kosok balene sedhih.'],
              ['Basa Jawane "rajin belajar" yaiku', 'sregep sinau', 'kesed turu', 'dolan terus', 'ora maca', 'Sregep = rajin, sinau = belajar.'],
              ['Basa Jawane "malas" yaiku', 'kesed', 'sregep', 'pinter', 'apik', 'Kesed kosok balene sregep.'],
              ['Nalika kanca lagi crita ing ngarep kelas, sikap kita kudu', 'ngrungokake kanthi anteng', 'rame dhewe', 'mlayu metu', 'ngguyu ngece', 'Ngrungokake nuduhake sopan santun.'],
              ['Supaya crita bisa dirungokake kanca sakelas, swarane kudu', 'cetha (jelas)', 'bisik-bisik banget', 'meneng wae', 'cepet banget', 'Swara cetha gampang dimangerteni.'],
              ['Tembung "plesir" utawa "dolan" tegese', 'berwisata / bermain', 'turu', 'adus', 'mangan', 'Plesir bareng bapak ibu pas liburan.'],
              ['"Iwak bandeng" iku oleh-oleh khas saka kabupaten', 'Sidoarjo', 'Bandung', 'Medan', 'Makassar', 'Sidoarjo misuwur kanthi tambak bandeng.'],
              ['"Kerupuk urang" tegese', 'kerupuk udang', 'kerupuk iwak', 'kerupuk tempe', 'kerupuk tahu', 'Urang ing Basa Jawa artinya udang.'],
              ['Tembung "biji apik" nalika ulangan tegese', 'nilai bagus', 'wiji tanduran', 'biji elek', 'buku anyar', 'Biji sekolah = nilai.'],
              ['Lawan tembung saka "apik" (bagus) yaiku', 'elek / ala', 'becik', 'resik', 'endah', 'Apik kosok balene elek.'],
              ['Tembung "lara" tegese', 'sakit', 'sehat', 'kuwat', 'seger', 'Yen lara enggal priksa menyang dokter.'],
              ['Tembung "sepedha anyar" tegese sepeda', 'baru', 'lawas / lama', 'rusak', 'cilik', 'Anyar = baru; lawas = lama.'],
              ['Kosok balen saka "anyar" (baru) yaiku', 'lawas (lama)', 'apik', 'resik', 'gedhe', 'Anyar >< lawas.'],
              ['Yen duwe pengalaman tiba, piwulange supaya kita luwih', 'ati-ati', 'sembrono', 'cepet-cepet', 'wedi metu omah', 'Pengalaman dadi guru sing paling apik.']
            ]
          },
          {
            subBabNo: 2,
            judul: 'Tembung Aran lan Tembung Kriya',
            atp: 'Siswa saged mbedakaken tembung aran (kata benda) lan tembung kriya (kata kerja) ing ukara sederhana.',
            imgKey: 'buahHewan',
            imgCaption: 'Bebek, ayam, lan woh-wohan iku tuladha tembung aran (kata benda) (Ilustrasi AI).',
            imgPrompt: 'Flat vector kids illustration, cute farm animals and basket of fresh fruits on clean white background, no text',
            pengertian: 'Tembung aran yaiku kata benda (jenenge barang, kewan, wong, utawa panggonan). Tembung kriya yaiku kata kerja (tindakan utawa kegiatan sing dilakoni).',
            contoh: [
              'Tembung aran: buku, potelot (pensil), tas, kucing, iwak, sega (nasi), omah.',
              'Tembung kriya: maca (membaca), nulis (menulis), nyapu (menyapu), mangan, adus, mlaku.',
              'Ukara: Rina (aran) maca (kriya) buku (aran).',
              'Ukara: Bapak (aran) nyiram (kriya) kembang (aran).'
            ],
            pemantik: ['Endi sing kalebu kata kerja: "meja" utawa "nyapu"?', 'Apa Basa Jawane pensil, nasi, lan mandi?'],
            kosakata: [
              { istilah: 'Tembung aran', arti: 'Kata benda', contohKalimat: 'Potelot lan buku iku tembung aran.' },
              { istilah: 'Tembung kriya', arti: 'Kata kerja / kegiatan', contohKalimat: 'Sinau lan nyapu iku tembung kriya.' },
              { istilah: 'Potelot', arti: 'Pensil', contohKalimat: 'Aku nulis nganggo potelot.' },
              { istilah: 'Sega', arti: 'Nasi', contohKalimat: 'Adhik mangan sega goreng.' }
            ],
            tabel: {
              judul: 'Tembung Aran vs Tembung Kriya',
              headers: ['Tembung Aran (Benda)', 'Tembung Kriya (Kerja)'],
              rows: [
                ['buku (buku)', 'maca (membaca)'],
                ['potelot (pensil)', 'nulis (menulis)'],
                ['sapu (sapu)', 'nyapu (menyapu)'],
                ['sega (nasi)', 'mangan (makan)'],
                ['banyu (air)', 'ngombe (minum) / adus (mandi)'],
                ['kembang (bunga)', 'nyiram (menyiram)']
              ]
            },
            hafalkan: [
              'Tembung aran = kata benda (bisa dideleng/dicekel: buku, sapu, banyu, iwak).',
              'Tembung kriya = kata kerja (kegiatan: maca, nulis, nyapu, mlaku, adus).',
              'Potelot = pensil. Garisan = penggaris. Kembang = bunga.',
              'Banyu = air. Sega = nasi. Lawuh = lauk.',
              'Adus = mandi. Mlaku = berjalan. Mlayu = berlari.'
            ],
            tahukahKamu: 'Ing ukara "Siti nyapu latar", Siti lan latar iku tembung aran, dene "nyapu" iku tembung kriya!',
            qaPairs: [
              ['Kata benda ing Basa Jawa diarani tembung', 'aran', 'kriya', 'kahanan', 'wilangan', 'Tembung aran = kata benda.'],
              ['Kata kerja ing Basa Jawa diarani tembung', 'kriya', 'aran', 'ganti', 'sifat', 'Tembung kriya = kata kerja.'],
              ['Tuladha tembung ARAN (benda) yaiku', 'buku, meja, lan potelot', 'maca, nulis, mlayu', 'adus lan turu', 'nyapu lan nyiram', 'Buku, meja, lan potelot iku jeneng barang.'],
              ['Tuladha tembung KRIYA (kerja) yaiku', 'maca, nulis, lan nyapu', 'tas, kursi, lawang', 'iwak, bebek, kucing', 'sega, banyu, roti', 'Maca, nulis, lan nyapu iku kegiatan.'],
              ['Tembung "potelot" tegese', 'pensil', 'penghapus', 'tas', 'sepatu', 'Potelot = pensil.'],
              ['Tembung "banyu" tegese', 'air', 'geni (api)', 'lemah (tanah)', 'angin', 'Banyu resik kanggo ngombe lan adus.'],
              ['Tembung "sega" tegese', 'nasi', 'roti', 'sayur', 'woh', 'Sega goreng = nasi goreng.'],
              ['Tembung "kembang" tegese', 'bunga', 'wit', 'godhong', 'oyot', 'Kembang mlathi wangi ambune.'],
              ['Tembung "godhong" tegese', 'daun', 'bunga', 'buah', 'akar', 'Godhong gedhang = daun pisang.'],
              ['Tembung "adus" tegese', 'mandi', 'makan', 'tidur', 'lari', 'Adus sedina ping pindho (2 kali).'],
              ['Tembung "mlaku" tegese', 'berjalan', 'berlari', 'melompat', 'duduk', 'Mlaku = berjalan; mlayu = berlari.'],
              ['Tembung "mlayu" tegese', 'berlari', 'berjalan', 'tidur', 'menulis', 'Mlayu = berlari.'],
              ['Ing ukara "Budi maca buku", tembung kriyane yaiku', 'maca', 'Budi', 'buku', 'ora ana', 'Maca (membaca) yaiku kata kerja.'],
              ['Ing ukara "Siti nyapu latar", tembung "nyapu" kalebu tembung', 'kriya', 'aran', 'wilangan', 'panggonan', 'Nyapu iku kegiatan (kata kerja).'],
              ['Tembung "latar" tegese', 'halaman rumah', 'atap', 'kamar', 'dapur', 'Latar disapu saben esuk.'],
              ['Ing ukara "Ibu masak jangan bayem", tembung "jangan" tegese', 'sayur', 'larangan', 'buah', 'minuman', 'Jangan ing Basa Jawa artinya sayur (misal jangan asem).'],
              ['Tembung "lawang" tegese', 'pintu', 'jendela', 'meja', 'kursi', 'Lawang ditutup yen bengi.'],
              ['Tembung "cethak / jendhela" gunane kanggo mlebu metune', 'hawa lan cahya srengenge', 'sepedha', 'uwuh', 'iwak', 'Srengenge = matahari.'],
              ['Tembung "nulis" nganggo piranti (alat) sing diarani', 'potelot / polpen', 'sapu', 'piring', 'sendhok', 'Kita nulis ing buku nganggo potelot.'],
              ['"Adhik ngombe susu." Tembung kriyane yaiku', 'ngombe', 'adhik', 'susu', 'kabeh', 'Ngombe (minum) yaiku kata kerja.']
            ]
          }
        ]
      },
      {
        babNo: 6,
        judul: 'Lingkungan Resik, Sehat, lan Asri',
        ikon: 'leaf',
        halamanBuku: 'Wulangan 6, Semester Genap (Tantri Basa)',
        cp: 'CP Mulok Bahasa Jawa Jatim Fase A: Membiasakan menjaga kebersihan rumah dan sekolah serta merawat tanaman agar lingkungan tetap sehat dan asri.',
        verifikasi: true,
        subBab: [
          {
            subBabNo: 1,
            judul: 'Njaga Karesikan Omah lan Sekolah',
            atp: 'Siswa saged nyebataken cara njaga karesikan lingkungan nganggo Basa Jawa.',
            imgKey: 'gotong',
            imgCaption: 'Gugur gunung / kerja bakti nyapu lan ngresiki kelas bebarengan (Ilustrasi AI).',
            imgPrompt: 'Flat vector kids illustration, Indonesian 1st grade students sweeping leaves and cleaning school yard happily, white background, no text',
            pengertian: 'Karesikan yaiku kahanan sing resik, rapi, lan bebas saka uwuh (sampah) lan rereget. Lingkungan resik ndadekake awak sehat lan adoh saka penyakit.',
            contoh: [
              'Mbuwang uwuh (sampah) ing panggonane (kranjang uwuh).',
              'Nyapu latar nganggo sapu sada (sapu lidi).',
              'Kerja bakti (gugur gunung) ngresiki kelas lan got.',
              'Ora mbuwang sampah menyang Kali Porong.'
            ],
            pemantik: ['Apa Basa Jawane sampah lan sapu lidi?', 'Kepriye rasane sinau ing kelas sing resik?'],
            kosakata: [
              { istilah: 'Resik', arti: 'Bersih', contohKalimat: 'Kelasku resik lan wangi.' },
              { istilah: 'Reged', arti: 'Kotor', contohKalimat: 'Aja nggawe latar dadi reged.' },
              { istilah: 'Uwuh', arti: 'Sampah', contohKalimat: 'Buwangen uwuh ing tempat sampah.' },
              { istilah: 'Sapu sada', arti: 'Sapu lidi', contohKalimat: 'Bapak nyapu godhong nganggo sapu sada.' }
            ],
            tabel: {
              judul: 'Kosakata Karesikan (Ngoko – Indonesia)',
              headers: ['Basa Jawa', 'Basa Indonesia'],
              rows: [
                ['Resik >< Reged', 'Bersih >< Kotor'],
                ['Uwuh / larahan', 'Sampah'],
                ['Sapu sada', 'Sapu lidi'],
                ['Sapu duk / ijuk', 'Sapu ijuk'],
                ['Gugur gunung', 'Gotong royong / kerja bakti'],
                ['Kali / bengawan', 'Sungai']
              ]
            },
            hafalkan: [
              'Resik = bersih. Kosok balene (lawannya): reged = kotor.',
              'Uwuh = sampah. Aja mbuwang uwuh sembarangan.',
              'Sapu sada = sapu lidi (kanggo nyapu latar).',
              'Gugur gunung = gotong royong / kerja bakti.',
              'Kali = sungai. Got = selokan. Tanduran = tanaman.'
            ],
            tahukahKamu: 'Paribasan Jawa "Rukun agawe santosa, crah agawe bubrah" tegese kerukunan nggawe kuwat, tukaran nggawe rusak!',
            qaPairs: [
              ['Tembung "resik" tegese', 'bersih', 'kotor', 'bau', 'basah', 'Resik = bersih.'],
              ['Kosok balen (lawan kata) saka "resik" yaiku', 'reged', 'apik', 'wangi', 'seger', 'Reged = kotor.'],
              ['Tembung "uwuh" tegese', 'sampah', 'kembang', 'banyu', 'panganan', 'Uwuh = sampah.'],
              ['Uwuh kudu dibuwang menyang', 'panggonan uwuh (tempat sampah)', 'kali', 'got', 'ngisor meja', 'Mbuwang sampah ing panggonane njaga karesikan.'],
              ['Sapu lidi ing Basa Jawa diarani', 'sapu sada', 'sulak', 'cikrak', 'pel', 'Sada = lidi (tulang daun kelapa).'],
              ['Kemoceng kanggo ngresiki bledug ing Basa Jawa diarani', 'sulak', 'sapu sada', 'pacul', 'arit', 'Sulak = kemoceng.'],
              ['Pengki (serok sampah) ing Basa Jawa diarani', 'cikrak / ekrak', 'sulak', 'ember', 'timba', 'Uwuh disapu mlebu cikrak.'],
              ['Kerja bakti utawa gotong royong ing Basa Jawa diarani', 'gugur gunung', 'turu awan', 'balapan', 'dolanan', 'Gugur gunung ngenthengake gaweyan abot.'],
              ['Sungai ing Basa Jawa diarani', 'kali', 'gunung', 'sawah', 'segara', 'Kali Porong = Sungai Porong.'],
              ['Yen mbuwang uwuh ing got (selokan), nalika udan bisa njalari', 'banjir', 'garing', 'wangi', 'resik', 'Got mampet marakake banyu mbludag.'],
              ['Tembung "bledug" tegese', 'debu', 'udan', 'angin', 'godhong', 'Meja disulaki supaya bebas bledug.'],
              ['Lantai kelas sing reged diresiki kanthi cara disapu lan', 'dipel', 'disiram pasir', 'dicoret', 'diidak-idak', 'Ngepel nganggo banyu lan cairan pembersih.'],
              ['Lingkungan sing reged dadi omahe', 'lemud (nyamuk) lan laler (lalat)', 'manuk dara', 'iwak bandeng', 'kupu-kupu', 'Lemud lan laler bisa nggawa penyakit.'],
              ['Tembung "lemud" tegese', 'nyamuk', 'semut', 'kucing', 'bebek', 'Lemud seneng ing banyu mandheg lan panggonan reged.'],
              ['Tanduran kembang ing ngarep kelas supaya ora alum kudu', 'disiram banyu', 'dicabut', 'diidak', 'dibakar', 'Alum = layu.'],
              ['Tembung "seger" lan "ayem" yen lingkungan', 'resik lan akeh wit-witan', 'akeh uwuh', 'panas gersang', 'mambu bosok', 'Wit-witan ngasilake hawa seger.'],
              ['Tembung "wit" tegese', 'pohon', 'watu', 'banyu', 'kertas', 'Wit pelem = pohon mangga.'],
              ['Paribasan "Rukun agawe santosa" ngajari supaya kita urip', 'rukun lan kompak', 'tukaran terus', 'egois', 'dhewekan', 'Santosa tegese kuwat lan sentosa.'],
              ['Sakwise kerja bakti ngresiki kelas, tangan kudu', 'wisuh (cuci tangan) nganggo sabun', 'langsung mangan', 'dielap ing klambi', 'diumbar reged', 'Wisuh = mencuci tangan/kaki.'],
              ['Njaga karesikan sekolah iku kewajibane', 'kabeh warga sekolah', 'guru wae', 'murid siji wae', 'pak kebon wae', 'Kabeh melu njaga supaya sekolah tetep resik.']
            ]
          },
          {
            subBabNo: 2,
            judul: 'Ngrawat Tanduran lan Lingkungan Asri',
            atp: 'Siswa saged nyebataken perangane wit-witan lan cara ngrawat tanduran supaya lingkungan seger lan asri.',
            imgKey: 'sidoarjo',
            imgCaption: 'Tanduran ijo, taman, lan sawah ing Sidoarjo njaga hawa tetep seger lan asri (Ilustrasi AI).',
            imgPrompt: 'Flat vector kids illustration, bright green East Java garden and rice fields with trees and flowers, pure white background, no text',
            pengertian: 'Lingkungan asri yaiku lingkungan sing endah, ijo, akeh wit-witan, lan hawane seger. Kita kudu ngrawat tanduran kanthi nyiram, menehi rabuk (pupuk), lan ora ngrusak kembang.',
            contoh: [
              'Perangane wit: oyot (akar), wit/batang, pang (dahan), godhong (daun), kembang (bunga), lan woh (buah).',
              'Nyiram tanduran saben esuk utawa sore nganggo banyu resik.',
              'Menehi rabuk (pupuk) lan njabuti suket liar ing sakubenge pot.',
              'Ing Sidoarjo akeh tanduran pelem, gedhang, lan kembang mlathi sing wangi.'
            ],
            pemantik: ['Tanduran apa wae sing ana ing taman sekolahmu?', 'Kenapa godhong wit-witan nggawe hawa ing sekitar omah dadi adhem?'],
            kosakata: [
              { istilah: 'Asri', arti: 'Indah, sejuk, dan sedap dipandang', contohKalimat: 'Taman sekolahku katon asri.' },
              { istilah: 'Tanduran', arti: 'Tanaman', contohKalimat: 'Tanduran kembang disiram saben sore.' },
              { istilah: 'Rabuk', arti: 'Pupuk (makanan tambahan bagi tanaman)', contohKalimat: 'Wit pelem diwenehi rabuk supaya subur.' },
              { istilah: 'Suket', arti: 'Rumput', contohKalimat: 'Suket liar ing pot kudu dicabuti.' }
            ],
            tabel: {
              judul: 'Perangane Tanduran (Bagian Tumbuhan)',
              headers: ['Basa Jawa', 'Basa Indonesia', 'Gunane'],
              rows: [
                ['Oyot', 'Akar', 'Nyedhot banyu ing lemah lan nguwatake wit'],
                ['Pang / Ranting', 'Dahan / Cabang', 'Papan thukule godhong lan kembang'],
                ['Godhong', 'Daun', 'Masak panganan tanduran nganggo cahya srengenge'],
                ['Kembang', 'Bunga', 'Gawe taman endah lan bakal dadi woh'],
                ['Woh', 'Buah', 'Ngasilake woh sing bisa dipangan lan wiji']
              ]
            },
            hafalkan: [
              'Asri tegese endah, seger, lan ayem dideleng.',
              'Perangane tanduran: oyot (akar), pang (dahan), godhong (daun), kembang (bunga), woh (buah).',
              'Cara ngrawat tanduran: disiram, diwenehi rabuk (pupuk), lan diresiki sukete.',
              'Suket = rumput. Alum = layu. Subur = thukul apik lan sehat.',
              'Ora oleh nyabuti utawa ngidak-idak tanduran ing taman sekolah.'
            ],
            tahukahKamu: 'Kembang mlathi (melati) wernane putih lan ambune wangi banget, dadi salah siji kembang khas ing Jawa Timur!',
            qaPairs: [
              ['Lingkungan sing endah, ijo, lan hawane seger diarani', 'asri', 'reged', 'gersang', 'sepi', 'Asri tegese indah dan sejuk dipandang.'],
              ['Perangane wit sing ana ing njero lemah kanggo nyedhot banyu yaiku', 'oyot', 'kembang', 'godhong', 'woh', 'Oyot = akar.'],
              ['Tembung "godhong" tegese', 'daun', 'akar', 'buah', 'batang', 'Godhong umume wernane ijo.'],
              ['Tembung "kembang" ing Basa Indonesia tegese', 'bunga', 'pohon', 'daun', 'biji', 'Kembang mlathi, kembang mawar.'],
              ['Tembung "woh" tegese', 'buah', 'akar', 'daun', 'kayu', 'Woh pelem = buah mangga.'],
              ['Tembung "suket" tegese', 'rumput', 'pohon besar', 'bunga', 'tanah', 'Suket liar ing pot kudu dicabuti supaya ora ngrebut panganan kembang.'],
              ['Pupuk supaya tanduran dadi subur ing Basa Jawa diarani', 'rabuk', 'bledhug', 'uwuh', 'watu', 'Rabuk = pupuk.'],
              ['Tanduran sing kurang banyu bakal katon', 'alum (layu)', 'subur', 'seger', 'gedhe', 'Alum = layu.'],
              ['Wektu sing paling apik kanggo nyiram tanduran yaiku', 'esuk utawa sore', 'tengah awan panas banget', 'tengah wengi', 'setahun pisan', 'Nyiram esuk/sore banyune ora cepet nguap.'],
              ['Tanduran supaya bisa thukul subur mbutuhake banyu lan cahya', 'srengenge (matahari)', 'lampu senter', 'angin kenceng', 'uwuh plastik', 'Srengenge = matahari.'],
              ['Yen weruh kanca ngidak-idak tanduran kembang ing taman, kita kudu', 'ngelingake kanthi alus', 'melu ngidak', 'ngguyu banter', 'meneng wae', 'Kita kudu padha-padha njaga taman sekolah.'],
              ['Kembang sing wernane putih lan ambune wangi yaiku kembang', 'mlathi (melati)', 'suket', 'lombok', 'kangkung', 'Kembang mlathi wangi ambune.'],
              ['Tembung "lemah" kanggo papan nandur tanduran tegese', 'tanah', 'air', 'api', 'awan', 'Lemah subur ngasilake tanduran sehat.'],
              ['Tembung "banyu udan" tegese', 'air hujan', 'air laut', 'air sumur', 'air hangat', 'Udan = hujan.'],
              ['Piranti (alat) kanggo nyiram kembang nganggo bolongan alus diarani', 'gembor', 'pacul', 'arit', 'palu', 'Banyu gembor metu alus ora ngrusak kembang cilik.'],
              ['Piranti kanggo ndhudhuk lemah ing kebon yaiku', 'pacul (cangkul)', 'sapu ijuk', 'sulak', 'potelot', 'Pacul kanggo ngolah lemah.'],
              ['Wernane godhong sing seger lan sehat yaiku', 'ijo (hijau)', 'abang', 'ireng', 'biru', 'Ijo = hijau.'],
              ['Godhong garing sing rontok ing taman bisa diolah dadi', 'kompos / rabuk', 'plastik', 'watu', 'kaca', 'Godhong garing mbusuk dadi pupuk kompos alami.'],
              ['Taman sekolah sing akeh wit-witane nggawe hawa krasa', 'adhem lan seger', 'panas banget', 'mambu uwuh', 'sesek', 'Wit ngasilake oksigen kanggo ambegan.'],
              ['Tembung "nandur" tegese', 'menanam', 'memetik', 'memotong', 'membakar', 'Nandur wit-witan = menanam pepohonan.']
            ]
          }
        ]
      },
      {
        babNo: 7,
        judul: 'Sato Iwen lan Karang Kitri',
        ikon: 'bird',
        halamanBuku: 'Wulangan 7, Semester Genap (Tantri Basa)',
        cp: 'CP Mulok Bahasa Jawa Jatim Fase A: Mengenal kosakata sato iwen (hewan peliharaan/unggas), tanduran karang kitri (pekarangan), serta melantunkan dan memetik pesan tembang dolanan anak.',
        verifikasi: true,
        subBab: [
          {
            subBabNo: 1,
            judul: 'Sato Iwen lan Tanduran Karang Kitri',
            atp: 'Siswa saged nyebataken tuladha sato iwen, swarane kewan, lan tanduran karang kitri saha cara ngopeni.',
            imgKey: 'satoIwen',
            imgCaption: 'Sato iwen (kucing lan menthog/bebek) lan wit pelem ing pekarangan omah Jawa (Ilustrasi AI).',
            imgPrompt: 'Flat vector kids illustration, friendly orange cat and plump white duck in sunny Javanese backyard with mango tree and plants, pure white background, no text',
            pengertian: 'Sato iwen yaiku kewan ingon-ingon (peliharaan/unggas) ing omah kayata pitik, bebek, menthog, dara, lan kucing. Karang kitri yaiku tanduran woh-wohan lan bumbu ing pekarangan omah kayata gedhang, pelem, kates, lan klapa.',
            contoh: [
              'Sato iwen: pitik (ayam), bebek, menthog (itik manila), manuk dara (merpati), lan kucing.',
              'Swarane kewan: pitik jago "kukuruyuk", bebek "wek-wek", kucing "meong", wedhus "embek".',
              'Karang kitri: wit pelem (mangga), gedhang (pisang), kates (pepaya), klapa (kelapa), lan empon-empon (jahe, kunir).',
              'Ngopeni kewan ingon-ingon kudu dipakani, diombeni, lan diresiki kandhange.'
            ],
            pemantik: ['Kewan ingon-ingon apa sing ana ing omahmu utawa tanggamu?', 'Tanduran woh apa wae sing ditandur ing pekarangan omah ing Porong?'],
            kosakata: [
              { istilah: 'Sato iwen', arti: 'Hewan peliharaan / unggas di rumah', contohKalimat: 'Bapak ngingu sato iwen pitik lan bebek.' },
              { istilah: 'Karang kitri', arti: 'Tanaman buah dan guna di pekarangan rumah', contohKalimat: 'Pekarangan simbah kebak tanduran karang kitri.' },
              { istilah: 'Pitik / Menthog', arti: 'Ayam / Itik manila gemuk', contohKalimat: 'Menthog mlakune megal-megol.' },
              { istilah: 'Gedhang / Pelem', arti: 'Pisang / Mangga', contohKalimat: 'Wit gedhang lan pelem akeh ing Sidoarjo.' }
            ],
            tabel: {
              judul: 'Sato Iwen, Swarane, lan Karang Kitri',
              headers: ['Kategori', 'Tuladha Basa Jawa', 'Basa Indonesia & Katrangan'],
              rows: [
                ['Sato iwen', 'Pitik (jago/babon), bebek, menthog, dara', 'Ayam, bebek, entok, burung merpati (ngendhog / bertelur)'],
                ['Kewan liyane', 'Kucing, wedhus, sapi, iwak bandeng', 'Kucing, kambing, sapi, ikan bandeng'],
                ['Karang kitri', 'Pelem, gedhang, kates, klapa, jambu', 'Mangga, pisang, pepaya, kelapa, jambu'],
                ['Empon-empon', 'Jahe, kunir, laos, kencur', 'Tanaman obat & bumbu dapur']
              ]
            },
            hafalkan: [
              'Sato iwen = kewan ingon-ingon / unggas (pitik, bebek, menthog, dara).',
              'Karang kitri = tanduran pekarangan omah (pelem, gedhang, kates, klapa).',
              'Swara pitik jago: kukuruyuk; bebek: wek-wek; kucing: meong.',
              'Anak pitik diarani kuthuk; anak bebek diarani meri.',
              'Kewan ingon-ingon kudu disayangi, dipakani, lan diresiki kandhange.'
            ],
            tahukahKamu: 'Ing basa Jawa, jeneng anak kewan iku beda-beda: anak pitik diarani "kuthuk", anak bebek diarani "meri", lan anak wedhus diarani "cempe"!',
            qaPairs: [
              ['Kewan ingon-ingon utawa unggas ing omah diarani', 'sato iwen', 'karang kitri', 'tembang dolanan', 'bledug', 'Sato iwen kayata pitik, bebek, menthog, lan dara.'],
              ['Tanduran woh-wohan lan bumbu ing pekarangan omah diarani', 'karang kitri', 'sato iwen', 'gamelan', 'wayang', 'Karang kitri ngasilake woh lan bahan panganan kulawarga.'],
              ['Basa Jawane "ayam" yaiku', 'pitik', 'bebek', 'kucing', 'wedhus', 'Pitik lanang diarani jago, pitik wadon diarani babon.'],
              ['Basa Jawane "kambing" yaiku', 'wedhus', 'pitik', 'iwak', 'manuk', 'Wedhus mangan suket lan godhong.'],
              ['Basa Jawane buah "mangga" yaiku', 'pelem', 'gedhang', 'kates', 'klapa', 'Wit pelem = pohon mangga.'],
              ['Basa Jawane buah "pisang" yaiku', 'gedhang', 'pelem', 'kates', 'jambu', 'Godhong gedhang biasa kanggo bungkus jajanan pasar.'],
              ['Basa Jawane buah "pepaya" yaiku', 'kates', 'pelem', 'gedhang', 'semangka', 'Kates legi rasane lan sehat kanggo weteng.'],
              ['Swarane pitik jago ing wayah esuk yaiku', 'kukuruyuk', 'meong', 'wek-wek', 'embek', 'Pitik jago kluruk nalika srengenge arep mlethek.'],
              ['Anak pitik ing Basa Jawa diarani', 'kuthuk', 'meri', 'cempe', 'pedhet', 'Kuthuk = anak ayam; meri = anak bebek.'],
              ['Anak bebek ing Basa Jawa diarani', 'meri', 'kuthuk', 'cempe', 'gudel', 'Meri = anak bebek.'],
              ['Ing Sidoarjo akeh peternak bebek. Asil olahane sing misuwur yaiku', 'endhog asin (telur asin)', 'tempe gembus', 'gula aren', 'kopi ireng', 'Telur asin bebek iku oleh-oleh khas Sidoarjo.'],
              ['Kandhang sato iwen supaya sehat lan ora mambu kudu kerep', 'diresiki', 'diumbar reged', 'ditutup rapet tanpa angin', 'dibakar', 'Kandhang resik njaga kewan ora gampang lara.'],
              ['Kucing lan pitik iku titahane Gusti Allah sing kudu kita', 'sayangi lan pakani', 'balangi watu', 'jiwit buntute', 'usir kasar', 'Kita ora oleh nglarani kewan.'],
              ['Tembung "ngingu" tegese', 'memelihara (hewan)', 'menjual', 'menggambar', 'menangkap', 'Bapak ngingu pitik ing mburi omah.'],
              ['Tembung "endhog" tegese', 'telur', 'daging', 'susu', 'buntut', 'Pitik lan bebek ngasilake endhog.'],
              ['Tembung "suwiwi" ing pitik lan manuk tegese', 'sayap', 'paruh', 'kaki', 'ekor', 'Manuk mabur nganggo suwiwi.'],
              ['Jahe, kunir, lan kencur iku tanduran karang kitri sing diarani', 'empon-empon (jamu / obat)', 'woh legi', 'kembang hias', 'wit gedhe', 'Empon-empon dadi bahan jamu tradisional sehat.'],
              ['Kewan sing bisa mabur ing angkasa yaiku', 'manuk dara', 'iwak lele', 'kura-kura', 'keong', 'Manuk = burung.'],
              ['Panganane wedhus lan sapi yaiku', 'suket (rumput) lan godhong', 'iwak goreng', 'sega pecel', 'permen', 'Wedhus lan sapi iku kewan pemakan tetuwuhan.'],
              ['Wit klapa iku akeh gunane. Banyu klapa enom (degan) rasane', 'seger lan legi', 'asin banget', 'pedhes', 'pahit', 'Degan = kelapa muda.']
            ]
          },
          {
            subBabNo: 2,
            judul: 'Tembang Dolanan Anak',
            atp: 'Siswa saged nyebataken tuladha tembang dolanan Jawa lan piwulang becik ing jerone.',
            imgKey: 'olahraga',
            imgCaption: 'Nembang dolanan kanthi gembira bebarengan karo kanca-kanca (Ilustrasi AI).',
            imgPrompt: 'Flat vector kids illustration, joyful Indonesian children singing and moving together on green grass, white background, no text',
            pengertian: 'Tembang dolanan yaiku lagu tradisional Jawa kanggo bocah-bocah sing ditembangake nalika dolanan. Iramane ceria, basane gampang, lan ngemu piwulang becik.',
            contoh: [
              'Padhang Bulan: ngajak dolanan lan syukur marang Gusti nalika wulan purnama.',
              'Gundul-Gundul Pacul: ngajari supaya ora sombong lan tanggung jawab.',
              'Cublak-Cublak Suweng: lagu dolanan tebak-tebakan karo kanca.',
              'Menthog-Menthog: ngajari supaya ora kesed (malas) lan ora seneng turu wae.',
              'Kucingku Telu, Gajah-Gajah, lan Kidang Talun.'
            ],
            pemantik: ['Tembang dolanan Jawa apa sing wis tau mbok nyanyekake?', 'Kewan apa sing dicritakake ing tembang "Menthog-Menthog"?'],
            kosakata: [
              { istilah: 'Tembang dolanan', arti: 'Lagu permainan anak-anak Jawa', contohKalimat: 'Padhang Bulan iku tembang dolanan.' },
              { istilah: 'Piwulang', arti: 'Nasihat / pelajaran yang baik', contohKalimat: 'Tembang dolanan isi piwulang becik.' },
              { istilah: 'Menthog', arti: 'Itik manila (sejenis bebek gemuk)', contohKalimat: 'Menthog mlakune megal-megol.' },
              { istilah: 'Nembang', arti: 'Menyanyi (tembang Jawa)', contohKalimat: 'Bocah kelas 1 nembang bareng.' }
            ],
            tabel: {
              judul: 'Tuladha Tembang Dolanan lan Piwulange',
              headers: ['Judul Tembang', 'Piwulang Becik (Pesan Moral)'],
              rows: [
                ['Menthog-Menthog', 'Aja dadi bocah kesed (malas) sing turu wae'],
                ['Gundul-Gundul Pacul', 'Aja sombong/sembrono, kudu tanggung jawab'],
                ['Padhang Bulan', 'Syukur marang Gusti lan rukun dolanan'],
                ['Cublak-Cublak Suweng', 'Aja serakah, golek kabecikan kanthi ati resik'],
                ['Kucingku Telu', 'Nyayangi kewan ingon-ingon (telu kucing ing omah)'],
                ['Gajah-Gajah', 'Ngenal ciri-ciri kewan gajah (kuping gedhe, tlale dawa)']
              ]
            },
            hafalkan: [
              'Tembang dolanan yaiku lagu dolanan bocah ing Basa Jawa.',
              'Tuladha: Padhang Bulan, Gundul-Gundul Pacul, Menthog-Menthog, Kucingku Telu.',
              'Tembang dolanan ditembangake kanthi rasa seneng lan ceria.',
              'Piwulang Menthog-Menthog: aja dadi bocah kesed (malas).',
              'Piwulang Gundul-Gundul Pacul: aja sombong (gembelengan).'
            ],
            tahukahKamu: 'Tembang dolanan iku warisan budaya leluhur sing apik banget kanggo nglestarekake Basa Jawa!',
            qaPairs: [
              ['Lagu tradisional Jawa kanggo bocah-bocah nalika dolanan diarani', 'tembang dolanan', 'pawarta', 'iklan', 'pidato', 'Tembang dolanan gampang diapalake bocah.'],
              ['Sing kalebu tembang dolanan yaiku', 'Gundul-Gundul Pacul', 'Indonesia Raya', 'Garuda Pancasila', 'Balonku (B. Indonesia)', 'Gundul-Gundul Pacul lagu dolanan Jawa.'],
              ['Tembang dolanan ditembangake kanthi rasa', 'seneng lan ceria', 'nangis', 'nesu', 'wedi', 'Iramane tembang dolanan gembira.'],
              ['Lanjutan tembang: "Gundul-gundul pacul-cul, ..."', 'gembelengan', 'megal-megol', 'padhang bulan', 'suweng', 'Gembelengan tegese sombong/sembrono.'],
              ['Lanjutan tembang: "Menthog-menthog tak kandhani, mung lakumu angisin-isini, mbok ya aja ngetok ana ... wae."', 'kandhang', 'sekolah', 'pasar', 'sawah', 'Ana kandhang wae, enak-enak ngorok.'],
              ['Piwulang becik saka tembang "Menthog-Menthog" yaiku', 'aja dadi bocah kesed (malas)', 'turu wae sedina', 'ora usah sekolah', 'seneng nesu', 'Menthog diseneni amarga turu ngorok wae ora gelem nyambut gawe.'],
              ['Mlaku menthog ing tembang Menthog-Menthog digambarake', 'megal-megol', 'mlayu banter', 'mabur dhuwur', 'mlumpat', 'Megal-megol gawe guyu.'],
              ['Lanjutan tembang: "Yo prakanca dolanan ing njaba, padhang bulan padhange kaya ..."', 'rina', 'wengi', 'peteng', 'udan', 'Rina tegese siang (terang seperti siang hari).'],
              ['Tembung "prakanca" ing tembang Padhang Bulan tegese', 'para teman / kanca-kanca', 'bapak guru', 'kewan', 'tanduran', 'Prakanca = teman-teman.'],
              ['Tembung "wulan / rembulan" tegese', 'bulan', 'matahari', 'bintang', 'awan', 'Rembulane sing awe-awe.'],
              ['Tembung "rina" tegese', 'siang', 'malam', 'sore', 'hujan', 'Rina (siang) kosok balene wengi (malam).'],
              ['Piwulang saka tembang "Gundul-Gundul Pacul" yaiku', 'aja sombong lan kudu ati-ati', 'oleh sembrono', 'nyunggi wakul karo mlayu', 'ngece kanca', 'Wakule ngglimpang amarga gembelengan (sombong).'],
              ['Tembung "wakul" ing Gundul-Gundul Pacul tegese', 'bakul nasi (wadah sega)', 'topi', 'sepatu', 'tas', 'Wakul kanggo wadah sega.'],
              ['Tembung "ngglimpang" tegese', 'terguling / jatuh tumpah', 'mabur', 'mlaku', 'turu', 'Wakul ngglimpang segane dadi sak latar.'],
              ['Tembang dolanan sing ngajak main tebak-tebakan kerikil/biji ing tangan yaiku', 'Cublak-Cublak Suweng', 'Menthog-Menthog', 'Gajah-Gajah', 'Lir-Ilir', 'Cublak-Cublak Suweng dolanan bareng kanca.'],
              ['Ing tembang "Kucingku Telu", tegese tembung "telu" yaiku', 'tiga (3)', 'satu (1)', 'lima (5)', 'sepuluh (10)', 'Kucingku telu kabeh lemu-lemu.'],
              ['Tembung "tlale" ing gajah tegese', 'belalai', 'buntut', 'sikil', 'mripat', 'Gajah duwe tlale dawa.'],
              ['Tembung "nembang" tegese', 'menyanyi', 'nulis', 'mangan', 'turu', 'Nembang bebarengan karo kanca.'],
              ['Alat musik tradisional Jawa sing biasa ngiringi tembang yaiku', 'gamelan', 'gitar listrik', 'drum band', 'piano modern', 'Gamelan iku budaya luhur Jawa.'],
              ['Kewan "kidang" ing tembang "Kidang Talun" mangan', 'lembayung (daun kacang panjang)', 'watu', 'iwak hiu', 'kertas', 'Mangan kacang talun, mil kethemil si kidang mangan lembayung.']
            ]
          }
        ]
      }
    ]
  }
];
