export default function Navbar() {
  return (
    <div className="w-full fixed top-0 z-50 flex justify-center pt-6">
      <nav className="max-w-6xl w-[90%] bg-black/60 backdrop-blur-xl border border-white/10 rounded-full px-8 py-3 flex items-center justify-between text-white">

        <div className="font-bold text-yellow-400 text-lg">
          <span className="text-yellow-400">DNA </span>
           <span className="text-white">Carwash</span>
        </div>

        <div className="hidden md:flex gap-8 text-sm">
          <a className="hover:text-yellow-400 transition cursor-pointer" href="#">Home</a>
          <a className="hover:text-yellow-400 transition cursor-pointer" href="#">Service</a>
          <a className="hover:text-yellow-400 transition cursor-pointer" href="#">Pricing</a>
          <a className="hover:text-yellow-400 transition cursor-pointer" href="#">About</a>
          <a className="hover:text-yellow-400 transition cursor-pointer" href="#">Contact</a>
        </div>

        <button className="bg-yellow-400 text-black px-4 py-2 rounded-full text-sm font-semibold hover:bg-yellow-300 transition">
          Book Now
        </button>

      </nav>
    </div>
  )
}
