const questions = [
    {
        soal: "Dasar negara Indonesia adalah ....",
        gambar: "",
        pilihan: ["Pancasila", "UUD 1945", "Bhinneka Tunggal Ika", "Burung Garuda"],
        jawabanBenar: "Pancasila"
    },
    {
        soal: "Tujuan dibuatnya Pancasila adalah ....",
        gambar: "",
        pilihan: ["Sebagai penguat proklamasi Indonesia", "Sebagai pemersatu keragaman bangsa", "Sebagai pemecahbelah keragaman bangsa", "Sebagai produk sejarah dan pahlawan"],
        jawabanBenar: "Sebagai pemersatu keragaman bangsa"
    },
    {
        soal: "Nilai-nilai Pancasila berasal dari ....",
        gambar: "",
        pilihan: ["Kepribadian para pahlawan", "Nenek moyang", "Penjajah", "Jiwa bangsa Indonesia"],
        jawabanBenar: "Jiwa bangsa Indonesia"
    },
    {
        soal: "Negara Indonesia adalah Negara hukum yang berdasarkan Pancasila dan UUD 1945. Hal ini berarti bahwa ....",
        gambar: "",
        pilihan: ["Semua warga negara tunduk dan taat kepada hukum yang berlaku", "Semua warga negara memiliki hak dan kewajiban yang sama di depan hukum", "Semua warga Negara dilindungi oleh hukum tanpa diskriminasi", "Semua jawaban benar"],
        jawabanBenar: "Semua jawaban benar"
    },
    {
        soal: "Berikut ini merupakan nilai-nilai perjuangan yang tidak menjwai para pejuang kemerdekaan pada saat perumusan Pancasila sebagai dasar negara yaitu ....",
        gambar: "",
        pilihan: ["Pemimpin", "Keikhlasan", "Kegigihan", "Kebersamaan"],
        jawabanBenar: "Pemimpin"
    },
    {
        soal: "Di bawah ini bukan merupakan nilai Pancasila, yaitu ....",
        gambar: "",
        pilihan: ["Ketuhanan", "Kebahasaan mutlak", "Kemanusiaan", "Kebangsaan"],
        jawabanBenar: "Kebahasaan mutlak"
    },
    {
        soal: "Sila Pancasila ke berapa yang sesuai dengan gambar di samping  ....",
        gambar: "gtg-royong-dikelas.png", // Placeholder untuk gambar
        pilihan: ["Ketuhanan (1)", "Kemanusiaan (2)", "Persatuan (3)", "Keadilan (5)"],
        jawabanBenar: "Keadilan (5)"
    },
    {
        soal: "Sila Pancasila ke berapa yang sesuai dengan gambar di samping  ....",
        gambar: "jenguk-teman.jpg", // Placeholder untuk gambar
        pilihan: ["Ketuhanan (1)", "Kemanusiaan (2)", "Persatuan (3)", "Kerakyatan (4)"],
        jawabanBenar: "Kerakyatan (4)"
    },
    {
        soal: "Semboyan bangsa Indonesia adalah Bhinneka Tunggal Ika yang memiliki makna ....",
        gambar: "",
        pilihan: ["Bersama-sama dan tetap berbeda jua", "Bersama-sama tetapi tetap berbeda pula", "Berbeda-beda tetapi tetap sama saja", "Berbeda-beda tetapi tetap satu jua"],
        jawabanBenar: "Berbeda-beda tetapi tetap satu jua"
    },
    {
        soal: "Anwar, Hakim dan Mahmud sudah sepakat akan melihat pertandingan sepak bola di lapangan. Anwar dan Hakim menghampiri Mahmud di rumahnya. Sampai di rumah Mahmud, ternyata Mahmud sedang melaksanakan ibadah sholat ashar. Sikap apa yang seharusnya Anwar dan Hakim lakukan ....",
        gambar: "",
        pilihan: ["Meninggalkan Mahmud karena takut terlambat melihat pertandingan sepak bola di lapangan", "Meminta Mahmud untuk secepatnya menyelesaikan ibadah sholatnya", "Menunggu Mahmud sampai selesai melaksanakan ibadah sholat", "Menitipkan pesan kepada adiknya Mahmud supaya Mahmud segera menyusul ke lapangan"],
        jawabanBenar: "Menunggu Mahmud sampai selesai melaksanakan ibadah sholat"
    },
    {
        soal: "Pancasila berasal dari bahasa ...",
        gambar: "",
        pilihan: ["Sanskerta", "Jawa", "Latin", "Arab"],
        jawabanBenar: "Sanskerta"
    },
    {
        soal: "Lambang sila kelima Pancasila adalah ...",
        gambar: "",
        pilihan: ["Bintang", "Padi dan Kapas", "Pohon Beringin", "Rantai"],
        jawabanBenar: "Padi dan Kapas"
    },
    {
        soal: "Mau berbagi kepada teman merupakan sikap yang sesuai dengan sila ... Pancasila",
        gambar: "",
        pilihan: ["Pertama", "Kedua", "Ketiga", "Kelima"],
        jawabanBenar: "Kelima"
    },
    {
        soal: "Sila keempat Pancasila menunjukkan bahwa pemerintahan ..., oleh rakyat dan untuk rakyat",
        gambar: "",
        pilihan: ["Dari rakyat", "Bersama rakyat", "Untuk rakyat", "Oleh rakyat"],
        jawabanBenar: "Dari rakyat"
    },
    {
        soal: "Musyawarah dilaksanakan untuk mendapatkan ... secara bersama-sama",
        gambar: "",
        pilihan: ["Kekuasaan", "Keputusan", "Keuntungan", "Kekayaan"],
        jawabanBenar: "Keputusan"
    },
    {
        soal: "Sikap saling menghargai dan menghormati di dalam sebuah perbedaan dikenal dengan istilah ...",
        gambar: "",
        pilihan: ["Toleransi", "Diskriminasi", "Egoisme", "Individualisme"],
        jawabanBenar: "Toleransi"
    },
    {
        soal: "Contoh perilaku membuang air secara berlebihan (pemborosan). Sila Pancasila keberapa yang tidak mereka terapkan ...",
        gambar: "",
        pilihan: ["Sila pertama", "Sila kedua", "Sila kelima", "Sila ketiga"],
        jawabanBenar: "Sila kelima"
    },
    {
        soal: "Nama Pancasila pertama kali diberikan oleh ...",
        gambar: "",
        pilihan: ["Soekarno", "Mohammad Hatta", "Mohammad Yamin", "Soepomo"],
        jawabanBenar: "Soekarno"
    },
    {
        soal: "Membiasakan diri beribadah tepat waktu adalah penerapan sila Pancasila yang berlambangkan ...",
        gambar: "",
        pilihan: ["Bintang", "Rantai", "Pohon Beringin", "Padi dan Kapas"],
        jawabanBenar: "Bintang"
    },
    {
        soal: "Pancasila ditetapkan sebagai dasar negara Indonesia pada tanggal ...",
        gambar: "",
        pilihan: ["17 Agustus 1945", "18 Agustus 1945", "1 Juni 1945", "28 Oktober 1928"],
        jawabanBenar: "18 Agustus 1945"
    },
    {
        soal: "Sikap cinta tanah air merupakan penerapan nilai sila ...",
        gambar: "",
        pilihan: ["Pertama", "Kedua", "Ketiga", "Keempat"],
        jawabanBenar: "Ketiga"
    },
    {
        soal: "Membedakan teman berdasarkan ras, agama, jenis kelamin dapat menyebabkan ...",
        gambar: "",
        pilihan: ["Persatuan", "Diskriminasi", "Kebersamaan", "Kerukunan"],
        jawabanBenar: "Diskriminasi"
    },
    {
        soal: "Sila kelima Pancasila mengajarkan tentang ...",
        gambar: "",
        pilihan: ["Keadilan sosial", "Persatuan", "Ketuhanan", "Kerakyatan"],
        jawabanBenar: "Keadilan sosial"
    },
    {
        soal: "Apabila melihat teman terjatuh, maka sebaiknya ...",
        gambar: "",
        pilihan: ["Menertawakannya", "Membantunya berdiri", "Mengabaikannya", "Memarahinya"],
        jawabanBenar: "Membantunya berdiri"
    },
    {
        soal: "Indonesia akan menjadi bangsa yang kuat apabila warganya senantiasa menjaga ... dan ...",
        gambar: "",
        pilihan: ["Persatuan dan kesatuan", "Keberagaman dan kekayaan", "Kekuasaan dan keadilan", "Kebebasan dan kemakmuran"],
        jawabanBenar: "Persatuan dan kesatuan"
    },
    {
        soal: "Melakukan siskamling merupakan perwujudan Pancasila sila ketiga yang bunyinya persatuan Indonesia yang berlambangkan ...",
        gambar: "siskamling123.png",
        pilihan: ["Bintang", "Rantai", "Pohon Beringin", "Padi dan Kapas"],
        jawabanBenar: "Pohon Beringin"
    },
    {
        soal: "Merasa paling benar dan memaksakan pendapat pada orang lain bertentangan dengan sila ke ...",
        gambar: "",
        pilihan: ["Pertama", "Kedua", "Keempat", "Kelima"],
        jawabanBenar: "Keempat"
    },
    {
        soal: "Sila keempat Pancasila mengajarkan tentang pentingnya saling berkomunikasi dan bermusyawarah. Lambang sila keempat ini adalah ...",
        gambar: "",
        pilihan: ["Kepala Banteng", "Pohon Beringin", "Bintang", "Rantai"],
        jawabanBenar: "Kepala Banteng"
    },
    {
        soal: "Cita-cita atau landasan yang dimiliki suatu bangsa disebut ...",
        gambar: "",
        pilihan: ["Ideologi", "Konstitusi", "Hukum", "Peraturan"],
        jawabanBenar: "Ideologi"
    },
    {
        soal: "Tokoh yang pertama mengusulkan rumusan dasar negara adalah ...",
        gambar: "",
        pilihan: ["Soekarno", "Mohammad Yamin", "Mohammad Hatta", "Soepomo"],
        jawabanBenar: "Mohammad Yamin"
    },
    {
        soal: "Apa saja kedudukan Pancasila?",
        gambar: "",
        pilihan: ["Sebagai dasar negara, ideologi negara, dan alat pemersatu bangsa", "Sebagai undang-undang dasar negara", "Sebagai hukum tertinggi di Indonesia", "Sebagai peraturan pemerintah"],
        jawabanBenar: "Sebagai dasar negara, ideologi negara, dan alat pemersatu bangsa"
    },
    {
        soal: "Perilaku berikut yang bertentangan dengan nilai-nilai Pancasila adalah...",
        gambar: "",
        pilihan: ["Menghormati orang lain", "Menghina suku atau agama lain", "Membantu teman yang kesusahan", "Menjaga kerukunan di masyarakat"],
        jawabanBenar: "Menghina suku atau agama lain"
    },
    {
        soal: "Bunyi sila keempat Pancasila adalah...",
        gambar: "",
        pilihan: ["Kemanusiaan yang adil dan beradab", "Persatuan Indonesia", "Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan", "Keadilan sosial bagi seluruh rakyat Indonesia"],
        jawabanBenar: "Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan"
    },
    {
        soal: "Tokoh pendiri rumusan dasar negara adalah...",
        gambar: "",
        pilihan: ["Mohammad Yamin", "Joko Widodo", "Megawati Soekarnoputri", "Susilo Bambang Yudhoyono"],
        jawabanBenar: "Mohammad Yamin"
    },
    {
        soal: "Contoh perilaku yang mendukung pengamalan sila ketiga Pancasila dalam keluarga adalah...",
        gambar: "",
        pilihan: ["Memaksakan pendapat kepada anggota keluarga", "Bersama-sama menjaga kebersihan rumah", "Mengabaikan pendapat anggota keluarga", "Bertengkar dengan saudara kandung"],
        jawabanBenar: "Bersama-sama menjaga kebersihan rumah"
    },
    {
        soal: "Nilai yang terkandung dalam sila keempat Pancasila, kecuali...",
        gambar: "",
        pilihan: ["Musyawarah", "Demokrasi", "Keadilan sosial", "Pengambilan keputusan bersama"],
        jawabanBenar: "Keadilan sosial"
    },
    {
        soal: "Salah satu cara rukun dengan teman saat bermain bersama adalah...",
        gambar: "",
        pilihan: ["Memaksakan permainan yang diinginkan", "Berbagi mainan dengan teman", "Mengabaikan teman yang ingin ikut bermain", "Bermain sendiri tanpa melibatkan teman"],
        jawabanBenar: "Berbagi mainan dengan teman"
    },
    {
        soal: "Contoh perilaku yang menerapkan nilai-nilai Pancasila di sekolah adalah...",
        gambar: "",
        pilihan: ["Menyontek saat ujian", "Menghormati guru dan teman", "Membolos dari sekolah", "Merusak fasilitas sekolah"],
        jawabanBenar: "Menghormati guru dan teman"
    },
    {
        soal: "Mengapa kita tidak diperbolehkan memaksakan kehendak kepada orang lain?",
        gambar: "",
        pilihan: ["Karena melanggar sila keempat Pancasila", "Karena tidak sesuai dengan undang-undang", "Karena membuat orang lain senang", "Karena tidak menghormati hak asasi manusia"],
        jawabanBenar: "Karena melanggar sila keempat Pancasila"
    },
    {
        soal: "Apa yang dimaksud dengan Pancasila sebagai alat pemersatu bangsa?",
        gambar: "",
        pilihan: ["Pancasila sebagai hukum tertinggi negara", "Pancasila sebagai pedoman untuk menyatukan berbagai suku, agama, dan budaya", "Pancasila sebagai peraturan pemerintah", "Pancasila sebagai dasar ekonomi negara"],
        jawabanBenar: "Pancasila sebagai pedoman untuk menyatukan berbagai suku, agama, dan budaya"
    }
];
