import { MapPin, Phone, Clock, Mail } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-slate-100 pt-20 pb-8 text-slate-600">
      {/* SEO Hidden Keywords: Untuk membantu indexing area tanpa memenuhi visual */}
      <div className="sr-only">
        <h2>Sewa Crane Sidoarjo Murah, Rental Crane Surabaya Harian Bulanan</h2>
        <p>
          Jasa truk crane 3 ton untuk pasang tiang listrik, FO, reklame, dan
          pindah mesin di area Sidoarjo, Surabaya, Gresik, Mojokerto, Pasuruan.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand & Tagline SEO */}
          <div className="col-span-1 md:col-span-1">
            <div className="font-black text-2xl text-slate-900 mb-6 tracking-tighter uppercase italic">
              GIYANTO <span className="text-yellow-500">CRANE</span>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed font-medium">
              Spesialis <strong>sewa truk crane 3 ton</strong> langsung pemilik.
              Solusi cepat dan aman untuk infrastruktur FO, utilitas PLN, dan
              pemasangan reklame di wilayah Jawa Timur.
            </p>
          </div>

          {/* Kolom 2: Area Layanan (Targeted Keywords) */}
          <div>
            <h4 className="font-black text-slate-900 mb-6 uppercase text-sm tracking-widest italic">
              Cakupan Wilayah
            </h4>
            <ul className="space-y-3 text-sm font-semibold">
              <li className="flex items-center gap-2 hover:text-yellow-600 transition-colors">
                <MapPin size={14} className="text-yellow-500" /> Sidoarjo
                (Krian, Waru, Prambon)
              </li>
              <li className="flex items-center gap-2 hover:text-yellow-600 transition-colors">
                <MapPin size={14} className="text-yellow-500" /> Surabaya
                (Barat, Utara, Perak)
              </li>
              <li className="flex items-center gap-2 hover:text-yellow-600 transition-colors">
                <MapPin size={14} className="text-yellow-500" /> Gresik
                (Driyorejo, Manyar)
              </li>
              <li className="flex items-center gap-2 hover:text-yellow-600 transition-colors">
                <MapPin size={14} className="text-yellow-500" /> Mojokerto &
                Pasuruan
              </li>
            </ul>
          </div>

          {/* Kolom 3: Alamat Lengkap (Local SEO) */}
          <div className="md:col-span-1">
            <h4 className="font-black text-slate-900 mb-6 uppercase text-sm tracking-widest italic">
              WorkShop & Garasi
            </h4>
            <address className="not-italic text-sm leading-relaxed font-medium space-y-4">
              <div className="flex gap-3">
                <MapPin size={20} className="text-yellow-500 flex-shrink-0" />
                <span>
                  Bendotretek, Kec. Prambon,
                  <br />
                  Kabupaten Sidoarjo, Jawa Timur 61264
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Clock size={18} className="text-yellow-500" />
                <span>24 Jam (Layanan Darurat)</span>
              </div>
            </address>
          </div>

          {/* Kolom 4: Kontak Langsung */}
          <div>
            <h4 className="font-black text-slate-900 mb-6 uppercase text-sm tracking-widest italic">
              Kontak Owner
            </h4>
            <div className="space-y-4">
              <a
                href="https://wa.me/6285330645900"
                className="flex items-center gap-3 p-3 bg-slate-50 border border-slate-100 rounded-xl hover:border-yellow-500 transition-all group"
              >
                <div className="bg-yellow-500 p-2 rounded-lg text-slate-900">
                  <Phone size={16} />
                </div>
                <div>
                  <div className="text-[10px] uppercase font-black text-slate-400">
                    WhatsApp Aktif
                  </div>
                  <div className="text-sm font-black text-slate-900">
                    0853-3064-5900
                  </div>
                </div>
              </a>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">
                *Tersedia Sewa Harian & Bulanan
              </p>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-slate-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
            © {currentYear} GIYANTO CRANE SIDOARJO. ALL RIGHTS RESERVED.
          </div>
          <div className="flex gap-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">
            <Link href="#services" className="hover:text-yellow-600">
              Layanan
            </Link>
            <Link href="#portfolio" className="hover:text-yellow-600">
              Armada
            </Link>
            <Link href="#why-us" className="hover:text-yellow-600">
              Harga
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
