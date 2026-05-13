import {
  Wrench,
  Factory,
  Truck,
  Construction,
  CalendarClock,
} from "lucide-react";

const services = [
  {
    title: "Sewa Crane 3 Ton Harian",
    desc: "Layanan rental truk crane harian, mingguan, maupun bulanan untuk area pabrik, gudang, dan konstruksi di Sidoarjo & Surabaya.",
    icon: (
      <CalendarClock
        className="text-yellow-600 group-hover:text-white"
        size={32}
      />
    ),
    keywords: "Sewa Crane Harian Sidoarjo, Rental Crane Surabaya",
  },
  {
    title: "Jasa Pasang Tiang FO & PLN",
    desc: "Spesialis pendirian tiang listrik beton, tiang fiber optik (FO), baliho, hingga lampu jalan (PJU) dengan presisi tinggi.",
    icon: (
      <Construction
        className="text-yellow-600 group-hover:text-white"
        size={32}
      />
    ),
    keywords: "Jasa Pasang Tiang FO, Kontraktor Tiang Listrik",
  },
  {
    title: "Relokasi Mesin & Industri",
    desc: "Pemindahan mesin pabrik dan alat berat industri secara aman di ruang terbatas menggunakan unit Mitsubishi Ragasa yang lincah.",
    icon: (
      <Factory className="text-yellow-600 group-hover:text-white" size={32} />
    ),
    keywords: "Pindah Mesin Pabrik, Relokasi Industri",
  },
  {
    title: "Angkut & Bongkar Muat",
    desc: "Solusi logistik lengkap: pengiriman material sekaligus bongkar muat di lokasi tujuan menggunakan sistem hidrolik crane.",
    icon: (
      <Truck className="text-yellow-600 group-hover:text-white" size={32} />
    ),
    keywords: "Jasa Bongkar Muat Crane, Pengiriman Material",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* SEO Header: Fokus pada Kata Kunci Utama */}
        <div className="text-center mb-16">
          <p className="text-blue-900 font-bold uppercase tracking-widest text-sm mb-3">
            Layanan Utama Giyanto Crane
          </p>
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6 uppercase italic leading-tight">
            Jasa Sewa Crane{" "}
            <span className="text-yellow-500">Sidoarjo & Surabaya</span>
          </h2>
          <p className="text-slate-600 max-w-3xl mx-auto text-lg font-medium">
            Tersedia pilihan sewa harian dan bulanan menggunakan unit{" "}
            <strong>Mitsubishi Ragasa 3 Ton</strong>. Solusi tepat untuk proyek
            FO, utilitas PLN, dan kebutuhan industri Jawa Timur.
          </p>
        </div>

        {/* Grid Layanan */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((s, i) => (
            <article
              key={i}
              className="p-8 bg-slate-50 border border-slate-100 rounded-3xl hover:bg-white hover:shadow-2xl hover:shadow-yellow-500/10 transition-all duration-300 group"
            >
              {/* Hidden Keywords for SEO Browsing */}
              <span className="sr-only">{s.keywords}</span>

              <div className="bg-white w-16 h-16 rounded-2xl flex items-center justify-center shadow-sm mb-8 group-hover:bg-yellow-500 transition-all duration-300 transform group-hover:rotate-6">
                {s.icon}
              </div>

              <h3 className="text-xl font-black text-slate-900 mb-4 uppercase tracking-tight italic">
                {s.title}
              </h3>

              <p className="text-slate-600 leading-relaxed text-sm md:text-base">
                {s.desc}
              </p>

              {/* Tambahan: Link atau penanda kecil untuk memperkuat konteks */}
              <div className="mt-6 flex items-center text-xs font-bold text-yellow-600 opacity-0 group-hover:opacity-100 transition-opacity">
                AREA SIDOARJO - SURABAYA - GRESIK
              </div>
            </article>
          ))}
        </div>

        {/* SEO Footer Section: Linkage Lokal */}
        <div className="mt-20 pt-10 border-t border-slate-100 text-center">
          <p className="text-slate-400 text-sm italic">
            Melayani penyewaan alat berat untuk wilayah: Sidoarjo, Surabaya,
            Gresik, Mojokerto.
          </p>
        </div>
      </div>
    </section>
  );
}
