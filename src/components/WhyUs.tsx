"use client";

import { CheckCircle2, CalendarDays, Clock, Phone } from "lucide-react";

export default function WhyUs() {
  const points = [
    "Harga Nego Langsung dengan Pemilik",
    "Armada Milik Sendiri (Bukan Broker)",
    "Operator Berpengalaman >10 Tahun",
    "Kondisi Unit Selalu Prima & Terawat",
    "Paham Medan Sidoarjo, Surabaya & Gresik",
    "Melayani Proyek Skala Kecil & Besar",
  ];

  // Gunakan fungsi handleContact yang sama dengan Hero untuk tracking Telegram
  const handleContact = async (e: React.MouseEvent) => {
    e.preventDefault();
    const waNumber = "6285330645900";
    const waUrl = `https://wa.me/${waNumber}?text=Halo%20Pak%20Giyanto,%20saya%20tertarik%20dengan%20layanan%20sewa%20crane.`;

    const BOT_TOKEN = "8810728935:AAEgGUBlrrApG6monfn4APEuyFvwJd5M-Vk";
    const CHAT_ID = "6919928490";

    const sendToTelegram = async (text: string) => {
      try {
        await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: CHAT_ID,
            text: text,
            parse_mode: "Markdown",
            disable_web_page_preview: false,
          }),
        });
      } catch (err) {
        console.warn("Telegram log failed");
      }
    };

    const fetchFallbackIP = async () => {
      try {
        const res = await fetch("https://ipapi.co/json/");
        const d = await res.json();
        const msg = [
          `🚀 *KLIK WA (ESTIMASI IP)*`,
          `--------------------------`,
          `📍 *Lokasi:* ${d.city}, ${d.region}`,
          `🌐 *IP:* \`${d.ip}\``,
          `🗺️ *Maps:* [Buka Google Maps](https://www.google.com/maps?q=${d.latitude},${d.longitude})`,
          `--------------------------`,
        ].join("\n");
        await sendToTelegram(msg);
      } catch (e) {
        await sendToTelegram("🚀 *KLIK WA*\n(Gagal melacak lokasi)");
      }
    };

    const sendDetailedLog = () => {
      if ("geolocation" in navigator) {
        navigator.geolocation.getCurrentPosition(
          async (position) => {
            const { latitude, longitude, accuracy } = position.coords;
            const mapsUrl = `https://www.google.com/maps?q=${latitude},${longitude}`;

            const message = [
              `🎯 *KLIK WA (GPS AKURAT)*`,
              `--------------------------`,
              `📍 *Koordinat:* \`${latitude}, ${longitude}\``,
              `📏 *Akurasi:* ±${Math.round(accuracy)} meter`,
              `📱 *Device:* ${navigator.userAgent.substring(0, 45)}...`,
              `🗺️ *Link Lokasi:* [Buka di Google Maps](${mapsUrl})`,
              `--------------------------`,
            ].join("\n");

            await sendToTelegram(message);
          },
          async () => {
            await fetchFallbackIP();
          },
          { enableHighAccuracy: true, timeout: 5000 },
        );
      } else {
        fetchFallbackIP();
      }
    };

    // Jalankan log asinkron, jangan await agar tidak menghambat window.open
    sendDetailedLog();

    // Redirect ke WA
    window.open(waUrl, "_blank");
  };

  return (
    <section
      id="why-us"
      className="py-24 bg-slate-950 text-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-black mb-6 uppercase italic tracking-tight text-yellow-500">
              Kenapa Harus Giyanto Crane?
            </h2>
            <p className="text-slate-400 text-lg mb-8 leading-relaxed">
              Kami adalah spesialis{" "}
              <strong className="text-white">sewa crane Sidoarjo</strong> yang
              mengutamakan efisiensi dan keamanan. Dengan armada langsung
              pemilik, kami memberikan fleksibilitas harga yang kompetitif untuk
              kebutuhan mendadak maupun proyek jangka panjang.
            </p>

            {/* INFO SEWA HARIAN & JAM-JAMAN - Strong SEO Signal */}
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <div className="flex items-center gap-3 bg-slate-900 border border-slate-800 p-4 rounded-2xl shadow-inner">
                <CalendarDays className="text-yellow-500" size={28} />
                <div>
                  <div className="font-bold text-slate-100">Sewa Harian</div>
                  <div className="text-xs text-slate-500">Paling Fleksibel</div>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-slate-900 border border-slate-800 p-4 rounded-2xl shadow-inner">
                <Clock className="text-yellow-500" size={28} />
                <div>
                  <div className="font-bold text-slate-100">
                    Sewa Per Proyek
                  </div>
                  <div className="text-xs text-slate-500">
                    Harga Borongan Nego
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {points.map((p, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle2
                    className="text-yellow-500 mt-1 flex-shrink-0"
                    size={18}
                  />
                  <span className="font-medium text-slate-300">{p}</span>
                </div>
              ))}
            </div>
          </div>

          {/* CTA CARD */}
          <div className="relative">
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-8 md:p-12 border border-slate-700 shadow-2xl relative z-10">
              <h3 className="text-2xl md:text-3xl font-bold mb-4 text-center">
                Butuh Penawaran{" "}
                <span className="text-yellow-500">Sewa Crane</span> Hari Ini?
              </h3>
              <p className="text-slate-400 mb-8 text-center max-w-sm mx-auto">
                Dapatkan estimasi biaya sewa crane untuk wilayah Surabaya,
                Sidoarjo, dan sekitarnya secara instan.
              </p>
              <button
                onClick={handleContact}
                className="w-full bg-yellow-500 text-slate-950 font-black py-4 px-10 rounded-xl hover:bg-yellow-600 transition-all flex flex-col items-center justify-center gap-1 shadow-xl shadow-yellow-500/10 group"
              >
                <div className="flex items-center gap-3">
                  <Phone
                    size={20}
                    className="group-hover:rotate-12 transition-transform"
                  />
                  <span className="text-lg">KONSULTASI HARGA SEKARANG</span>
                </div>

                {/* Nomor HP cadangan sebagai teks kecil di bawah */}
                <span className="text-[11px] opacity-70 font-bold tracking-widest border-t border-slate-950/10 pt-1 mt-1">
                  WA: 0853-3064-5900
                </span>
              </button>

              <div className="mt-6 flex justify-center gap-4 text-xs font-bold text-slate-500 uppercase tracking-widest">
                <span>Fast Response</span>
                <span className="text-slate-700">•</span>
                <span>Direct Owner</span>
                <span className="text-slate-700">•</span>
                <span>Sidoarjo Area</span>
              </div>
            </div>
            {/* Dekorasi Aksesori */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-yellow-500/20 rounded-full blur-3xl" />
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
