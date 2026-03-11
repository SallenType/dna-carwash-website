export default function Pricing() {
    const plans = [
        {
        name: "Basic Wash",
        price: "50K",
        description: "Perawatan rutin untuk menjaga kebersihan harian mobil Anda.",
        features: [
            "Cuci Eksterior (Snow Wash)",
            "Pembersihan Kaca Luar",
            "Vakum Interior Dasar",
            "Semir Ban",
        ],
        isPopular: false,
        },
        {
        name: "Premium Care",
        price: "150K",
        description: "Perlindungan ekstra dan kebersihan mendalam untuk luar dalam.",
        features: [
            "Semua layanan Basic Wash",
            "Waxing (Pengkilap Body)",
            "Pembersihan Jamur Kaca Ringan",
            "Vakum Bagasi & Sela Jok",
            "Pengharum Kabin Premium",
        ],
        isPopular: true, // Ini akan kita highlight
        },
        {
        name: "VIP Detailing",
        price: "450K",
        description: "Perawatan menyeluruh mengembalikan kondisi mobil seperti baru.",
        features: [
            "Semua layanan Premium Care",
            "Detailing Mesin (Engine Bay)",
            "Pembersihan Kerak Velg",
            "Poles Body (Koreksi Cat Ringan)",
            "Sterilisasi Fogging Interior",
        ],
        isPopular: false,
        },
    ];
    return(
        <section className="w-full bg-[#050505] py-24 px-6 border-t border-white/5" id="pricing">
            <div className="max-w-6xl mx-auto">
                
                {/* Header Section */}
                <div className="text-center mb-16">
                <div className="flex justify-center items-center gap-3 mb-4">
                    <span className="w-8 h-[2px] bg-yellow-400"></span>
                    <h2 className="text-yellow-400 font-bold tracking-widest uppercase text-sm">Paket Harga</h2>
                    <span className="w-8 h-[2px] bg-yellow-400"></span>
                </div>
                <h3 className="text-3xl md:text-5xl font-extrabold text-white">
                    Pilih Paket <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600">Sesuai Kebutuhan</span>
                </h3>
                <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
                    Harga transparan tanpa biaya tersembunyi. Dapatkan perawatan terbaik untuk kendaraan Anda dengan harga yang kompetitif.
                </p>
                </div>

                {/* Grid Pricing Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
                {plans.map((plan, index) => (
                    <div 
                    key={index} 
                    className={`relative rounded-3xl p-[1px] transition-all duration-300 ${
                        plan.isPopular 
                        ? "bg-gradient-to-b from-yellow-400 to-yellow-600 shadow-[0_0_30px_rgba(250,204,21,0.2)] md:-translate-y-4" // Highlight paket tengah
                        : "bg-white/10 hover:bg-white/20"
                    }`}
                    >
                    {/* Badge "Paling Laris" untuk paket popular */}
                    {plan.isPopular && (
                        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-yellow-400 text-black px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider z-20">
                        Paling Laris
                        </div>
                    )}

                    {/* Inner Card */}
                    <div className={`relative h-full rounded-[23px] p-8 flex flex-col ${
                        plan.isPopular ? "bg-[#111]" : "bg-[#0a0a0a]"
                    }`}>
                        <h4 className="text-xl font-bold text-white mb-2">{plan.name}</h4>
                        <p className="text-gray-400 text-sm mb-6 min-h-[40px]">{plan.description}</p>
                        
                        <div className="flex items-baseline gap-1 mb-8">
                        <span className="text-sm font-bold text-gray-400">Rp</span>
                        <span className={`text-5xl font-extrabold ${plan.isPopular ? "text-yellow-400" : "text-white"}`}>
                            {plan.price}
                        </span>
                        </div>

                        {/* List Fitur */}
                        <ul className="flex flex-col gap-4 mb-8 flex-grow">
                        {plan.features.map((feature, idx) => (
                            <li key={idx} className="flex items-start gap-3">
                            <svg className={`w-5 h-5 shrink-0 mt-0.5 ${plan.isPopular ? "text-yellow-400" : "text-gray-500"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            <span className="text-gray-300 text-sm leading-relaxed">{feature}</span>
                            </li>
                        ))}
                        </ul>

                        {/* Tombol CTA */}
                        <button className={`w-full py-3 rounded-full font-bold transition-all duration-300 mt-auto ${
                        plan.isPopular 
                            ? "bg-yellow-400 text-black hover:bg-yellow-300" 
                            : "bg-white/5 text-white border border-white/10 hover:bg-white/10 hover:border-yellow-400 hover:text-yellow-400"
                        }`}>
                        Pilih {plan.name}
                        </button>
                    </div>
                    </div>
                ))}
                </div>
            </div>
        </section>
    )
}