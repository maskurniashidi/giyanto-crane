import Image from "next/image";

export default function Clients() {
  const clients = [
    { name: "PT PLN (Persero)", logo: "/logos/pln.webp" },
    { name: "WIKA (Wijaya Karya)", logo: "/logos/wika.webp" },
    { name: "Hume Sakti Indonesia", logo: "/logos/hsi.webp" },
    { name: "JBI (Jaya Bersama Indo)", logo: "/logos/jbi.webp" },
    { name: "PT KAI", logo: "/logos/kai.webp" },
  ];

  return (
    <section className="bg-white py-20 border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4">
        {/* SEO POWER: Hidden Heading untuk pencarian Spesifik */}
        <div className="sr-only">
          <h2>Jasa Sewa Crane Sidoarjo Surabaya Gresik Harian Bulanan</h2>
          <p>
            Berpengalaman mendukung proyek infrastruktur PLN, WIKA, dan Waskita
            sebagai sub-kontraktor penyediaan alat berat truk crane 3 ton.
          </p>
        </div>

        <div className="text-center mb-12">
          <p className="text-blue-900/60 font-bold uppercase tracking-[0.3em] text-[10px] mb-3">
            Rekam Jejak Lapangan
          </p>
          <h3 className="text-3xl font-black text-slate-900 uppercase italic leading-tight">
            Mendukung{" "}
            <span className="text-yellow-500">Proyek Infrastruktur</span>{" "}
            Nasional
          </h3>
          <p className="text-slate-500 text-sm mt-3 max-w-2xl mx-auto font-medium">
            Unit armada kami telah dipercaya dalam berbagai skala proyek
            pembangunan di wilayah Jawa Timur, mulai dari instalasi kelistrikan
            hingga konstruksi umum.
          </p>
        </div>

        {/* Logo Grid */}
        <div className="flex flex-wrap justify-center items-center gap-10 md:gap-20 opacity-50 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-700 ease-in-out">
          {clients.map((client) => (
            <div
              key={client.name}
              className="relative w-24 h-12 md:w-36 md:h-16 group cursor-default"
            >
              <Image
                src={client.logo}
                alt={`Dukungan Proyek ${client.name} oleh Giyanto Crane`}
                fill
                className="object-contain transition-transform duration-300 group-hover:scale-110"
                sizes="(max-width: 768px) 120px, 180px"
              />
            </div>
          ))}
        </div>

        {/* Disclaimer Halus (Opsional, untuk keamanan hukum) */}
        <p className="text-center text-[10px] text-slate-400 mt-12 italic uppercase tracking-widest">
          Seluruh logo adalah hak cipta masing-masing perusahaan. Kerja sama
          dilakukan dalam kapasitas sebagai penyedia unit alat berat.
        </p>
      </div>
    </section>
  );
}
