import { Truck, Box, Clock, CalendarCheck } from "lucide-react";

export default function QuickStats() {
  return (
    <section className="bg-yellow-500 py-8 border-b-4 border-yellow-600 relative overflow-hidden">
      {/* SEO Hidden Text: Membantu indexing kata kunci tanpa merusak visual */}
      <h2 className="sr-only">
        Keunggulan Sewa Crane Sidoarjo Surabaya - Tersedia Sewa Harian dan
        Bulanan
      </h2>

      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-6 text-center font-black text-slate-950 uppercase tracking-tight italic">
        {/* Stat 1: Durasi Sewa (Fokus Keyword SEO) */}
        <div className="flex items-center justify-center gap-3 group">
          <CalendarCheck
            size={28}
            className="text-slate-900 group-hover:scale-110 transition-transform"
          />
          <span className="text-sm md:text-base">Sewa Harian & Bulanan</span>
        </div>

        {/* Stat 2: Ketepatan Waktu */}
        <div className="flex items-center justify-center gap-3 border-t md:border-t-0 md:border-l border-slate-900/10 pt-4 md:pt-0">
          <Clock size={28} className="text-slate-900" />
          <span className="text-sm md:text-base">
            Respon Cepat & Tepat Waktu
          </span>
        </div>

        {/* Stat 3: Kelincahan Armada */}
        <div className="flex items-center justify-center gap-3 border-t md:border-t-0 md:border-l border-slate-900/10 pt-4 md:pt-0">
          <Truck size={28} className="text-slate-900" />
          <span className="text-sm md:text-base">
            Unit 3 Ton Lincah & Terawat
          </span>
        </div>

        {/* Stat 4: Fleksibilitas Material */}
        <div className="flex items-center justify-center gap-3 border-t md:border-t-0 md:border-l border-slate-900/10 pt-4 md:pt-0">
          <Box size={28} className="text-slate-900" />
          <span className="text-sm md:text-base">
            Angkat & Muat Segala Beban
          </span>
        </div>
      </div>
    </section>
  );
}
