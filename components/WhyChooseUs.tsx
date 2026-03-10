// components/WhyChooseUs.tsx

export default function WhyChooseUs() {
  const features = [
    {
      id: 1,
      title: "Produk Premium",
      description: "Hanya menggunakan sampo pH balance dan obat poles berkualitas tinggi yang aman untuk cat mobil Anda.",
      icon: (
        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      )
    },
    {
      id: 2,
      title: "Peralatan Modern",
      description: "Air bertekanan tinggi yang terfilter, mesin poles dual-action, dan microfiber bersih untuk menghindari swirl mark.",
      icon: (
        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      )
    },
    {
      id: 3,
      title: "Teknisi Profesional",
      description: "Dikerjakan oleh tenaga ahli yang teliti dan berpengalaman dalam merawat berbagai jenis kendaraan.",
      icon: (
        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      )
    },
    {
      id: 4,
      title: "VIP Lounge",
      description: "Menunggu mobil bersih kini lebih nyaman dengan fasilitas AC, WiFi super cepat, dan kopi gratis di ruang tunggu kami.",
      icon: (
        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      )
    }
  ];

  return (
    <section className="w-full bg-[#0a0a0a] py-24 px-6 border-t border-white/5" id="why-us">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
        
        {/* Bagian Kiri: Teks Utama */}
        <div className="lg:w-1/3 flex flex-col justify-center">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-10 h-[2px] bg-yellow-400"></span>
            <h2 className="text-yellow-400 font-bold tracking-widest uppercase text-sm">DNA Excellence</h2>
          </div>
          
          <h3 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-6">
            Kenapa Memilih <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-white">DNA Carwash?</span>
          </h3>
          
          <p className="text-gray-400 text-base leading-relaxed mb-8">
            Kami tidak sekadar mencuci mobil Anda. Kami merawatnya dengan standar tertinggi, peralatan canggih, dan dedikasi penuh untuk mengembalikan kilau sempurna kendaraan kesayangan Anda.
          </p>

          <button className="self-start px-8 py-3 rounded-full border border-yellow-400 text-yellow-400 font-semibold hover:bg-yellow-400 hover:text-black transition-all duration-300">
            Pelajari Lebih Lanjut
          </button>
        </div>

        {/* Bagian Kanan: Grid Keunggulan */}
        <div className="lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-6 relative">
          
          {/* Efek Glow di belakang grid */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-yellow-500/10 blur-[80px] pointer-events-none rounded-full"></div>

          {features.map((feature, index) => (
            <div 
              key={feature.id} 
              // Menambahkan efek turun naik (staggered) agar tidak kotak kaku
              className={`bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-3xl hover:bg-white/10 hover:border-yellow-400/50 transition-all duration-300 group ${
                index % 2 !== 0 ? 'sm:mt-8' : '' // Kolom kedua agak turun ke bawah di layar besar
              }`}
            >
              <div className="w-14 h-14 bg-black/50 border border-white/10 rounded-2xl flex items-center justify-center text-yellow-400 mb-6 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h4 className="text-xl font-bold text-white mb-3 group-hover:text-yellow-400 transition-colors">
                {feature.title}
              </h4>
              <p className="text-gray-400 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}