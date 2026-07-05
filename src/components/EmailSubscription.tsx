import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Check, RefreshCw, Send, Terminal, BellRing, Sparkles, Inbox } from "lucide-react";
import { Subscriber } from "../types";

export default function EmailSubscription() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
  const [sentCampaigns, setSentCampaigns] = useState<Array<{ id: string, title: string, count: number, date: string, type: string }>>([
    { id: "c1", title: "Selamat Datang di GFX Books! Akses VIP Kamu Terbuka", count: 2, date: "2026-07-02T12:00:00Z", type: "Welcome Email" },
    { id: "c2", title: "[GFX Tips #1] Cara ArrizalGFX Tembus 10 Juta Pertama dari Jualan Icon Pack", count: 1, date: "2026-07-01T08:00:00Z", type: "Newsletter" }
  ]);
  const [isBroadcasting, setIsBroadcasting] = useState(false);
  const [broadcastSuccess, setBroadcastSuccess] = useState(false);

  // Sync with server's state
  const fetchSubscribers = async () => {
    try {
      const response = await fetch("/api/analytics");
      const data = await response.json();
      if (data.subscribers) {
        setSubscribers(data.subscribers);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchSubscribers();
    // Poll every 10 seconds to get newly registered emails (e.g. from checkout)
    const interval = setInterval(fetchSubscribers, 10000);
    return () => clearInterval(interval);
  }, []);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) return;

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();
      if (data.success) {
        setSubscribed(true);
        fetchSubscribers();
        setEmail("");
        setTimeout(() => setSubscribed(false), 5000);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSimulateBroadcast = () => {
    setIsBroadcasting(true);
    setBroadcastSuccess(false);

    // Simulate sending newsletter to all subscribers
    setTimeout(() => {
      const templates = [
        "[Update v1.5] Modul Tambahan: 3 Studi Kasus Agensi Desain Sukses di Jakarta",
        "[Kaya Series] Cara Praktis Setup Otomasi Link Pembayaran QRIS Gratis",
        "Eksklusif: Sesi Tanya Jawab Langsung Bareng ArrizalGFX di Discord VIP Hari Minggu!"
      ];
      const randomTitle = templates[Math.floor(Math.random() * templates.length)];

      const newCampaign = {
        id: `camp-${Date.now()}`,
        title: randomTitle,
        count: subscribers.length || 2,
        date: new Date().toISOString(),
        type: "Product Update"
      };

      setSentCampaigns((prev) => [newCampaign, ...prev]);
      setIsBroadcasting(false);
      setBroadcastSuccess(true);
      setTimeout(() => setBroadcastSuccess(false), 4000);
    }, 2000);
  };

  return (
    <section className="py-20 bg-[#050505] border-t border-white/10 font-sans relative overflow-hidden">
      {/* Background radial accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-yellow-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Column: Subscriber Box */}
          <div className="space-y-6 text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-yellow-500/10 border border-yellow-500/30 rounded-full text-xs font-mono text-yellow-500 font-bold uppercase tracking-wider">
              <Mail className="w-3.5 h-3.5" /> Email Marketing & Updates
            </div>

            <h3 className="text-3xl md:text-4xl font-extrabold text-white leading-tight">
              Dapatkan Update & Tips <span className="text-yellow-500">Keuangan Kreatif</span> Langsung ke Kotak Masukmu
            </h3>
            
            <p className="text-white/60 font-light leading-relaxed">
              Daftarkan email Anda sekarang untuk menerima notifikasi update modul gratis seumur hidup, tips strategi digital rahasia mingguan dari ArrizalGFX, dan info kupon promo eksklusif GFX Books.
            </p>

            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-md pt-2">
              <div className="relative flex-1">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                <input
                  type="email"
                  required
                  placeholder="Ketik email hebatmu di sini..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-11 pr-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-yellow-500 text-sm"
                />
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-6 py-3.5 bg-yellow-500 hover:bg-yellow-400 text-black font-black rounded-xl cursor-pointer transition-all flex items-center justify-center gap-2 shrink-0 text-sm disabled:opacity-50 uppercase tracking-wider"
              >
                {isSubmitting ? (
                  <RefreshCw className="w-4 h-4 animate-spin" />
                ) : subscribed ? (
                  <>
                    <Check className="w-4 h-4" /> Berhasil!
                  </>
                ) : (
                  <>
                    Ikuti Update <Send className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </form>
            
            <p className="text-[10px] text-white/30 font-light">Kami menghargai privasi Anda. Bebas spam & unsubscribe kapan saja dengan sekali klik.</p>
          </div>

          {/* Right Column: Email Marketing Broadcaster Simulator */}
          <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md text-left space-y-5">
            <div className="flex justify-between items-center pb-3 border-b border-white/10">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-yellow-500" />
                <span className="text-xs font-bold text-white/80 font-mono uppercase tracking-wider">Email Marketing Simulator</span>
              </div>
              <span className="px-2 py-0.5 rounded bg-yellow-500/10 border border-yellow-500/20 text-[9px] text-yellow-500 font-mono font-bold uppercase tracking-wider">
                {subscribers.length} AKTIF SUBSCRIBER
              </span>
            </div>

            <p className="text-xs text-white/60 font-light leading-normal">
              Simulasi alur email marketing penjualan otomatis: Sebagai pemilik toko (ArrizalGFX), Anda dapat mengirim notifikasi update produk baru atau newsletter secara berkala kepada semua pelanggan terdaftar di bawah ini secara instan.
            </p>

            {/* Simulated actions */}
            <div className="space-y-3">
              <button
                onClick={handleSimulateBroadcast}
                disabled={isBroadcasting || subscribers.length === 0}
                className="w-full p-3.5 bg-white/5 border border-white/10 hover:border-yellow-500/30 text-white/80 hover:text-white rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-all disabled:opacity-40 font-bold text-xs uppercase tracking-wider"
              >
                {isBroadcasting ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" /> Mengirim E-mail ke {subscribers.length} Orang...
                  </>
                ) : (
                  <>
                    <BellRing className="w-4 h-4 text-yellow-500" /> Broadcast Update Produk Berkala
                  </>
                )}
              </button>

              <AnimatePresence>
                {broadcastSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="p-3 bg-emerald-500/15 border border-emerald-500/20 rounded-xl text-emerald-400 text-xs flex items-center gap-2"
                  >
                    <Sparkles className="w-4 h-4 shrink-0 animate-spin" />
                    <span>Sukses menyiarkan update email ke semua Sobat GFX yang berlangganan!</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Broadcaster history log list */}
            <div className="space-y-2">
              <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest font-mono">Riwayat Pengiriman Kampanye E-mail</p>
              
              <div className="space-y-2 max-h-[160px] overflow-y-auto pr-1">
                {sentCampaigns.map((camp) => (
                  <div key={camp.id} className="p-3 rounded-xl bg-black/40 border border-white/10 flex items-start gap-3">
                    <div className="p-1.5 bg-white/5 border border-white/10 rounded-lg text-yellow-500 mt-0.5 shrink-0">
                      <Inbox className="w-3.5 h-3.5" />
                    </div>
                    <div className="text-left space-y-0.5 min-w-0">
                      <p className="text-xs font-bold text-white/80 truncate leading-snug">{camp.title}</p>
                      <div className="flex items-center gap-2 text-[9px] text-white/30 font-mono">
                        <span>Tipe: {camp.type}</span>
                        <span>•</span>
                        <span>Terkirim: {camp.count} inbox</span>
                        <span>•</span>
                        <span>{new Date(camp.date).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
