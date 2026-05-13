import Image from "next/image";
import { CheckCircle2 } from "lucide-react";

const projects = [
  {
    title: "Instalasi Tiang Listrik",
    location: "Sidoarjo",
    img: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=1740&auto=format&fit=crop",
    alt: "Sewa crane 3 ton untuk instalasi tiang listrik PLN di Sidoarjo",
  },
  {
    title: "Pemindahan Mesin",
    location: "Surabaya",
    img: "https://images.unsplash.com/photo-1581094288338-2314dddb7ecc?q=80&w=800&auto=format&fit=crop",
    alt: "Jasa relokasi mesin pabrik menggunakan truk crane di Surabaya",
  },
  {
    title: "Konstruksi Gudang",
    location: "Gresik",
    img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=800&auto=format&fit=crop",
    alt: "Sewa crane harian untuk konstruksi gudang di Gresik",
  },
  {
    title: "Logistik Alat Berat",
    location: "Mojokerto",
    img: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=800&auto=format&fit=crop",
    alt: "Layanan angkut material berat dengan crane 3 ton di Mojokerto",
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* KEYWORD INJECTION (Hidden from users, visible to Search Bots) */}
        <div className="sr-only">
          <h2>Sewa Crane Sidoarjo Surabaya Gresik Mojokerto</h2>
          <p>
            Rental truk crane 3 ton harian dan bulanan untuk pasang tiang FO,
            reklame, dan pindah mesin pabrik.
          </p>
        </div>

        {/* HEADER SECTION */}
        <header className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4 uppercase italic tracking-tighter">
            Armada & Galeri Kerja
          </h2>
          <div className="w-24 h-2 bg-yellow-500 mx-auto rounded-full mb-6" />
          <p className="text-slate-600 max-w-2xl mx-auto font-medium text-lg">
            Unit milik sendiri dengan perawatan rutin, siap mendukung mobilitas
            proyek Anda di berbagai medan.
          </p>
        </header>

        {/* GRID ARMADA */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          {/* UNIT 1: MITSUBISHI RAGASA */}
          <article className="bg-white p-4 rounded-[2.5rem] shadow-xl shadow-slate-200/60 border border-slate-100 group">
            <div className="relative overflow-hidden rounded-[2rem] aspect-video mb-6 bg-slate-200">
              <Image
                src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=1740&auto=format&fit=crop"
                alt="Sewa Truk Crane Mitsubishi Ragasa 3 Ton Sidoarjo Surabaya"
                fill
                priority // Meningkatkan skor LCP
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute top-4 left-4 bg-yellow-500 text-slate-900 text-[10px] font-black px-3 py-1 rounded-full italic z-10 shadow-sm">
                UNIT UTAMA
              </div>
            </div>
            <div className="px-4 pb-4">
              <h3 className="text-2xl font-black text-slate-900 uppercase italic mb-1">
                Mitsubishi Ragasa 3T
              </h3>
              <p className="text-blue-700 font-bold text-xs mb-3 uppercase tracking-wider">
                Tadano Super Z Crane System
              </p>
              <p className="text-sm text-slate-500 mb-6 font-medium leading-relaxed">
                Kombinasi tenaga Mitsubishi Ragasa dengan sistem hidrolik{" "}
                <strong className="text-slate-700">Tadano Super Z</strong> yang
                presisi untuk angkat-muat material berat.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-4">
                {[
                  "Kapasitas Angkat 3 Ton",
                  "Hydraulic Tadano Super Z",
                  "Boom Teleskopik 3 Tingkat",
                  "Winch Seling Baja Presisi",
                  "Double Outrigger",
                  "Kontrol Operasional Halus",
                ].map((item, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-2 text-[10px] font-bold text-slate-700 uppercase tracking-tight"
                  >
                    <CheckCircle2
                      size={14}
                      className="text-blue-600 flex-shrink-0"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </article>

          {/* UNIT 2: ISUZU PANTHER */}
          <article className="bg-white p-4 rounded-[2.5rem] shadow-xl shadow-slate-200/60 border border-slate-100 group">
            <div className="relative overflow-hidden rounded-[2rem] aspect-video mb-6 bg-slate-200">
              <Image
                src="https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=1740&auto=format&fit=crop"
                alt="Isuzu Panther Pickup untuk mobilitas proyek FO dan tiang listrik"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute top-4 left-4 bg-blue-600 text-white text-[10px] font-black px-3 py-1 rounded-full italic z-10 shadow-sm">
                UNIT MOBILITAS
              </div>
            </div>
            <div className="px-4 pb-4">
              <h3 className="text-2xl font-black text-slate-900 uppercase italic mb-2">
                Isuzu Panther Pickup
              </h3>
              <p className="text-blue-700 font-bold text-xs mb-3 uppercase tracking-wider">
                High Mobility Unit
              </p>
              <p className="text-sm text-slate-500 mb-6 font-medium leading-relaxed">
                Andalan untuk pengiriman material cepat dan akses ke lokasi
                jalan sempit atau gang yang tidak bisa dimasuki truk besar.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-4">
                {[
                  "Mesin Diesel Tangguh",
                  "Akses Jalan Sempit",
                  "Respon Cepat",
                  "Irit & Efisien",
                  "Muatan Material Ringan",
                  "Operasional 24 Jam",
                ].map((item, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-2 text-[10px] font-bold text-slate-700 uppercase tracking-tight"
                  >
                    <CheckCircle2
                      size={14}
                      className="text-blue-600 flex-shrink-0"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>

        {/* GALERI PEKERJAAN */}
        <section>
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-black text-slate-900 mb-4 uppercase italic tracking-tighter">
              Dokumentasi Lapangan
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {projects.map((p, i) => (
              <figure
                key={i}
                className="relative group overflow-hidden rounded-[2rem] aspect-[4/5] bg-slate-200 border-4 border-white shadow-lg"
              >
                <Image
                  src={p.img}
                  alt={p.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <figcaption className="absolute inset-0 bg-gradient-to-t from-slate-900/95 via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 z-10">
                  <p className="text-yellow-500 font-bold text-[10px] uppercase tracking-widest mb-1">
                    {p.location}
                  </p>
                  <h4 className="text-white font-bold text-lg leading-tight uppercase italic">
                    {p.title}
                  </h4>
                  <div className="w-8 h-1 bg-yellow-500 mt-2" />
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}
