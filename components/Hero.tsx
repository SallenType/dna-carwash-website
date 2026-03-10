export default function Hero() {
  return (
    <section className="relative w-full min-h-screen flex items-center justify-center bg-black">
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-40"
        style={{ 
          backgroundImage: "url('https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?q=80&w=2000&auto=format&fit=crop')"
         }}  
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black"/>

      <div className="relative z-10 text-center px-6 flex flex-col items-center mt-16">
        <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight">
          Mobil Mengkilap, <br/>
          <span className="text-yellow-400 text-transparent bg-clip-text">Percaya Diri Meningkat</span>
        </h1>

        <p className="text-white text-lg md:text-xl max-w-2xl mb-10 font-light">
          Layanan cuci mobil dan detailing premium di DNA Carwash. Kami merawat kendaraan Anda dengan tingkat ketelitian tinggi dan produk berkualitas.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <button className="bg-yellow-400 text-black px-8 py-3 rounded-full font-bold hover:bg-yellow-300 transition shadow-[0_0_20px_rgba(250,204,21,0.3)]">
            Booking Jadwal
          </button>
          <button className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-3 rounded-full font-bold hover:bg-white/20 transition">
            Lihat Layanan Kami
          </button>
        </div>
      </div>
    </section>
  )
}
