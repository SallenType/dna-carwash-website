import { Droplet } from "lucide-react";

export default function Login() {
  return (
    <div className="min-h-screen grid md:grid-cols-2 bg-black font-sans">
      
      {/* Bagian Kiri: Info Panel (Warna Gelap Polos dengan Akses Glow) */}
      <div className="hidden md:flex flex-col justify-center items-center bg-[#0a0a0a] border-r border-white/5 relative overflow-hidden p-12">
        {/* Efek Cahaya Kuning di Background */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-yellow-500/10 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="relative z-10 flex flex-col items-center">
          {/* Ikon dengan kotak glassmorphism */}
          <div className="w-20 h-20 bg-black/50 backdrop-blur-md border border-white/10 rounded-2xl flex items-center justify-center text-yellow-400 mb-8 shadow-[0_0_30px_rgba(250,204,21,0.1)]">
            <Droplet size={40} />
          </div>
          
          <h1 className="text-4xl font-extrabold mb-4 text-white">
            DNA <span className="text-yellow-400">Carwash</span>
          </h1>
          
          <p className="text-gray-400 text-center max-w-sm leading-relaxed">
            Selamat Datang di Panel Admin. <br />
            Kelola Layanan, Testimonial, dan Informasi Website Dengan Mudah.
          </p>
        </div>
      </div>

      {/* Bagian Kanan: Login Form */}
      <div className="flex items-center justify-center bg-[#050505] p-6 relative">
        {/* Efek Cahaya Tipis di Kanan */}
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-yellow-500/5 rounded-full blur-[80px] pointer-events-none"></div>

        {/* Card Form - Glassmorphism */}
        <div className="w-full max-w-md bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 sm:p-10 relative z-10 shadow-2xl">
          
          <div className="mb-8 text-center md:text-left">
            <h2 className="text-2xl font-bold text-white mb-2">Masuk ke Dasbor</h2>
            <p className="text-gray-400 text-sm">Silakan masukkan kredensial admin Anda.</p>
          </div>

          <form className="space-y-6">
            {/* Input Email */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Email
              </label>
              <input 
                type="email"
                placeholder="admin@dnacarwash.com"
                className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 transition-all" 
              />
            </div>

            {/* Input Password */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-medium text-gray-300">
                  Password
                </label>
                <a href="#" className="text-xs text-yellow-400 hover:text-yellow-300 transition-colors">
                  Lupa Sandi?
                </a>
              </div>
              <input 
                type="password"
                placeholder="••••••••"
                className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 transition-all" 
              />
            </div>

            {/* Tombol Login */}
            <button
              type="submit" 
              className="w-full bg-yellow-400 text-black font-bold py-3 rounded-xl hover:bg-yellow-300 transition-all duration-300 hover:-translate-y-1 shadow-[0_5px_20px_rgba(250,204,21,0.2)] mt-4">
              Login
            </button>
          </form>

        </div>
      </div>
      
    </div>
  )
}