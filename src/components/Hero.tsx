"use client";

import {
  MapPin,
  Phone,
  ShieldCheck,
  Truck,
  HardHat,
  UserCheck,
  Wallet,
} from "lucide-react";
import Image from "next/image";

export default function Hero() {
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
    <section className="relative min-h-[90vh] flex items-center pt-28 pb-8 overflow-hidden bg-slate-50">
      {/* BACKGROUND DECORATION - Dioptimalkan dengan Next/Image untuk LCP yang lebih baik */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-slate-50 via-slate-50/95 to-slate-50/20 z-10" />
        <div className="absolute inset-y-0 right-0 w-full lg:w-3/4 opacity-90">
          <Image
            src="https://images.unsplash.com/photo-1586458995526-09ce6839babe?q=80&w=1746&auto=format&fit=crop"
            alt="Layanan Sewa Truk Crane Sidoarjo Surabaya"
            fill
            priority
            className="object-cover object-center"
          />
        </div>
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl">
          {/* Trust Badge - E-E-A-T Signal */}
          <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-200 text-blue-700 px-4 py-2 rounded-full mb-6">
            <ShieldCheck size={16} aria-hidden="true" />
            <span className="text-xs font-bold uppercase tracking-wider">
              Jasa Sewa Crane Langsung Pemilik &bull; Terpercaya
            </span>
          </div>

          {/* H1: Primary Keyword for SEO */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 leading-[1.1] mb-6">
            Sewa Truk Crane 3 Ton{" "}
            <span className="text-yellow-500 block sm:inline">
              Sidoarjo, Surabaya & Gresik
            </span>
          </h1>

          {/* Description: LSI Keywords (angkut, angkat material, tiang listrik) */}
          <p className="text-lg md:text-xl text-slate-600 mb-8 leading-relaxed max-w-2xl">
            Solusi <strong className="text-slate-900">sewa crane 3 ton</strong>{" "}
            profesional untuk angkut material konstruksi, pemasangan tiang
            listrik, dan proyek FO. Lebih dari 10 tahun pengalaman dengan harga
            transparan tanpa perantara.
          </p>

          {/* Local SEO: Area Coverage */}
          <div
            className="flex flex-wrap items-center gap-3 mb-10"
            aria-label="Wilayah Pelayanan"
          >
            <MapPin size={20} className="text-slate-500" aria-hidden="true" />
            <span className="text-sm font-semibold text-slate-500 uppercase">
              Area Layanan:
            </span>
            <div className="flex flex-wrap gap-2">
              {["Sidoarjo", "Surabaya", "Gresik", "Mojokerto", "Pasuruan"].map(
                (kota) => (
                  <span
                    key={kota}
                    className="bg-white border border-slate-200 text-slate-700 text-xs px-3 py-1 rounded-md font-bold shadow-sm"
                  >
                    {kota.toUpperCase()}
                  </span>
                ),
              )}
            </div>
          </div>

          {/* CTA with Schema.org intent */}
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Teks Tersembunyi untuk Crawler Google (SEO Boost) */}
            <span className="sr-only">
              Jasa sewa crane 3 ton Sidoarjo, rental crane Surabaya, sewa crane
              Gresik harian dan bulanan murah.
            </span>

            <button
              onClick={handleContact}
              className="bg-yellow-500 hover:bg-yellow-600 text-slate-900 px-8 py-4 rounded-xl font-black flex items-center justify-center gap-3 transition-all transform hover:scale-[1.02] shadow-lg shadow-yellow-500/20 w-full sm:w-auto group"
              aria-label="Hubungi Pak Giyanto untuk Sewa Crane Sidoarjo Surabaya"
            >
              <Phone
                size={24}
                aria-hidden="true"
                className="fill-slate-900/20 group-hover:rotate-12 transition-transform"
              />
              <div className="flex flex-col items-start text-left leading-none">
                <span className="text-[10px] uppercase font-bold opacity-80 tracking-wider mb-0.5">
                  Langsung Pemilik (Tanpa Perantara)
                </span>
                <span className="text-lg">WhatsApp Pak Giyanto</span>
                {/* Nomor HP Cadangan */}
                <span className="text-[11px] font-bold opacity-70 mt-1 border-t border-slate-900/10 pt-0.5 w-full">
                  0853-3064-5900
                </span>
              </div>
            </button>
          </div>
        </div>

        {/* Feature List (Benefit Oriented) */}
        <div className="mt-12 lg:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 border-t border-slate-200 pt-8">
          <FeatureItem
            icon={<HardHat />}
            title="Berpengalaman"
            desc="Spesialis Tiang PLN, FO, dll"
          />
          <FeatureItem
            icon={<Truck />}
            title="Armada Milik Sendiri"
            desc="Bukan Broker, Lebih Murah"
          />
          <FeatureItem
            icon={<UserCheck />}
            title="Operator Berpengalaman"
            desc="Kerja Cepat & Presisi"
          />
          <FeatureItem
            icon={<Wallet />}
            title="Harga Kompetitif"
            desc="Nego langsung ke pemilik"
          />
        </div>
      </div>
    </section>
  );
}

// Sub-component untuk kebersihan kode dan performa
function FeatureItem({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <div className="flex items-center gap-4 group">
      <div className="bg-yellow-100 p-2.5 rounded-lg flex-shrink-0 text-yellow-600 group-hover:bg-yellow-500 group-hover:text-white transition-colors duration-300">
        {icon}
      </div>
      <div>
        <div className="text-lg font-bold text-slate-900 leading-tight">
          {title}
        </div>
        <div className="text-sm text-slate-500 font-medium">{desc}</div>
      </div>
    </div>
  );
}
