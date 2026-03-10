export default function Services() {
  const serviceData = [
    {
      id: 1,
      title: "Signature Wash",
      description: "Pencucian detail menyeluruh menggunakan snow wash premium, pembersihan velg, dan dressing ban.",
      price: "Rp 50.000",
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      )
    },
    {
      id: 2,
      title: "Interior Detailing",
      description: "Vakum mendalam, pembersihan noda jok, sterilisasi kabin dengan fogging anti-bakteri, dan perawatan panel.",
      price: "Rp 350.000",
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
        </svg>
      )
    },
    {
      id: 3,
      title: "Nano Ceramic Coating",
      description: "Laminasi cat dengan cairan nano ceramic 9H. Memberikan efek daun talas, anti kusam, dan kilau permanen.",
      price: "Rp 2.500.000",
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      )
    },
  ];

  return (
    <section className="relative w-full bg-[#050505] py-32 px-6 overflow-hidden" id="services">
      
      {/* Efek Cahaya Ambient di Background (Glow) */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-yellow-500/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="relative z-10 max-w-6xl mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-12 h-[2px] bg-yellow-400"></span>
              <h2 className="text-yellow-400 font-bold tracking-widest uppercase text-sm">DNA Services</h2>
            </div>
            <h3 className="text-4xl md:text-5xl font-extrabold text-white leading-tight">
              Tingkatkan Tampilan <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/40">Kendaraan Anda</span>
            </h3>
          </div>
          <p className="text-gray-400 text-base md:text-lg max-w-md pb-2">
            Dari cuci rutin hingga proteksi cat tingkat lanjut, kami menyediakan layanan komprehensif untuk menjaga mobil Anda tetap prima.
          </p>
        </div>

        {/* Grid Card */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {serviceData.map((service) => (
            // Card Container dengan Gradient Border Palsu
            <div 
              key={service.id} 
              className="group relative rounded-3xl bg-gradient-to-b from-white/10 to-transparent p-[1px] hover:from-yellow-400/50 transition-all duration-500 hover:-translate-y-2 cursor-pointer shadow-2xl shadow-black"
            >
              {/* Card Inner Content */}
              <div className="relative h-full bg-[#0a0a0a] backdrop-blur-xl rounded-[23px] p-8 overflow-hidden flex flex-col">
                
                {/* Efek Glow di dalam card saat hover */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-400/10 rounded-full blur-3xl group-hover:bg-yellow-400/20 transition-all duration-500"></div>

                {/* Ikon */}
                <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white mb-8 group-hover:bg-yellow-400 group-hover:text-black group-hover:border-yellow-400 transition-all duration-500 z-10">
                  {service.icon}
                </div>

                {/* Teks Konten */}
                <div className="z-10 flex-grow">
                  <h4 className="text-2xl font-bold text-white mb-4 group-hover:text-yellow-400 transition-colors duration-300">
                    {service.title}
                  </h4>
                  <p className="text-gray-400 text-sm leading-relaxed mb-8">
                    {service.description}
                  </p>
                </div>

                {/* Footer Card (Harga & Tombol Arrow) */}
                <div className="flex items-center justify-between mt-auto pt-6 border-t border-white/5 z-10">
                  <span className="text-white font-semibold">
                    Mulai <span className="text-yellow-400">{service.price}</span>
                  </span>
                  
                  {/* Arrow Icon yang bergeser saat hover */}
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-yellow-400 group-hover:text-black transition-all duration-300">
                    <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}