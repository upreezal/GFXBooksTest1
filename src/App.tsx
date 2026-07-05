import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { BookOpen, ShieldCheck, Zap, Sparkles, Award, Star, Smartphone, Laptop, Check, RefreshCw, BarChart3, ShoppingBag } from "lucide-react";
import HeroSection from "./components/HeroSection";
import Testimonials from "./components/Testimonials";
import EmailSubscription from "./components/EmailSubscription";
import CheckoutModal from "./components/CheckoutModal";
import SupportChat from "./components/SupportChat";
import Dashboard from "./components/Dashboard";
import { Order } from "./types";

export default function App() {
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"buyer" | "owner">("buyer");
  const [chatOpenTrigger, setChatOpenTrigger] = useState(false);
  const [purchasedOrders, setPurchasedOrders] = useState<Order[]>([]);
  const [selectedProductPrice, setSelectedProductPrice] = useState(149000);
  const [liveSalesCount, setLiveSalesCount] = useState(42);

  // Load purchase history from localStorage to verify instant downloads access
  useEffect(() => {
    const history = localStorage.getItem("gfx_purchase_history");
    if (history) {
      try {
        const parsed = JSON.parse(history) as Order[];
        setPurchasedOrders(parsed);
      } catch (e) {
        console.error(e);
      }
    }

    // Keep dynamic live purchase count ticking
    const fetchLiveStats = async () => {
      try {
        const res = await fetch("/api/analytics");
        const data = await res.json();
        if (data.salesCount) {
          setLiveSalesCount(data.salesCount);
        }
      } catch (err) {
        // Fallback
      }
    };
    fetchLiveStats();
    const interval = setInterval(fetchLiveStats, 10000);
    return () => clearInterval(interval);
  }, []);

  const handlePaymentSuccess = (order: Order) => {
    const updated = [order, ...purchasedOrders];
    setPurchasedOrders(updated);
    localStorage.setItem("gfx_purchase_history", JSON.stringify(updated));
    setLiveSalesCount((prev) => prev + 1);
  };

  const handleOpenChat = () => {
    setChatOpenTrigger(true);
    // Auto reset trigger
    setTimeout(() => setChatOpenTrigger(false), 500);
  };

  const hasPurchased = purchasedOrders.length > 0;

  return (
    <div className="min-h-screen bg-[#050505] text-slate-100 font-sans antialiased overflow-x-hidden selection:bg-yellow-500/30 selection:text-yellow-200">
      
      {/* Immersive glow background gradients */}
      <div className="fixed top-0 left-0 right-0 h-[500px] bg-radial-gradient from-yellow-500/5 via-transparent to-transparent pointer-events-none z-0" />

      {/* Global Navigation Header */}
      <nav className="fixed top-0 left-0 right-0 z-30 bg-black/40 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            
            {/* Logo Brand */}
            <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => setActiveTab("buyer")}>
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-yellow-400 to-orange-600 flex items-center justify-center text-black font-black text-sm shadow-md shadow-yellow-500/20">
                GFX
              </div>
              <div className="text-left leading-tight">
                <span className="block text-sm font-extrabold text-white tracking-tight">GFX Books</span>
                <span className="block text-[10px] text-white/40 uppercase tracking-widest font-mono">by ArrizalGFX</span>
              </div>
            </div>

            {/* Navigation links & Mode Toggles */}
            <div className="flex items-center gap-4">
              
              {/* Internal Desktop Scroll Navs */}
              {activeTab === "buyer" && (
                <div className="hidden md:flex items-center gap-6 text-sm text-white/60 font-medium">
                  <a href="#modules-preview" className="hover:text-yellow-400 transition-colors">10 Modul</a>
                  <a href="#benefits-bento" className="hover:text-yellow-400 transition-colors">Kelebihan</a>
                  <a href="#pricing-cta" className="hover:text-yellow-400 transition-colors">Harga Promo</a>
                  <a href="#testimonials-section" className="hover:text-yellow-400 transition-colors">Testimonial</a>
                </div>
              )}

              {/* View/Mode switch tabs */}
              <div className="p-1 rounded-xl bg-black/50 border border-white/10 flex items-center gap-1">
                <button
                  id="tab-toggle-buyer"
                  onClick={() => setActiveTab("buyer")}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                    activeTab === "buyer"
                      ? "bg-white/10 text-white shadow-sm border border-white/10"
                      : "text-white/40 hover:text-slate-300"
                  }`}
                >
                  <ShoppingBag className="w-3.5 h-3.5 text-yellow-500" /> Pembeli 🛒
                </button>
                <button
                  id="tab-toggle-owner"
                  onClick={() => setActiveTab("owner")}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                    activeTab === "owner"
                      ? "bg-white/10 text-white shadow-sm border border-white/10"
                      : "text-white/40 hover:text-slate-300"
                  }`}
                >
                  <BarChart3 className="w-3.5 h-3.5 text-yellow-500" /> Analitik 📊
                </button>
              </div>

              {/* Direct Quick Purchase Call-to-action */}
              {activeTab === "buyer" && (
                <button
                  id="nav-quick-buy"
                  onClick={() => setIsCheckoutOpen(true)}
                  className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 bg-yellow-500 hover:bg-yellow-400 text-black font-bold rounded-xl text-xs transition-all shadow shadow-yellow-500/15 cursor-pointer"
                >
                  Beli Ebook
                </button>
              )}

            </div>
          </div>
        </div>
      </nav>

      {/* Main Switch Container */}
      <main className="relative z-10">
        <AnimatePresence mode="wait">
          
          {/* BUYER LANDING PAGE */}
          {activeTab === "buyer" ? (
            <motion.div
              key="buyer-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {/* Hero Banner with rotated ebook mock */}
              <HeroSection onBuyClick={() => setIsCheckoutOpen(true)} onChatClick={handleOpenChat} />

              {/* Bento Grid Features list */}
              <section id="benefits-bento" className="py-20 bg-[#050505] border-t border-white/10 text-left">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="text-center space-y-4 max-w-2xl mx-auto mb-16">
                    <span className="text-xs font-mono font-bold tracking-widest text-yellow-500 uppercase">Kelebihan GFX Books</span>
                    <h3 className="text-3xl md:text-4xl font-extrabold text-white">Beli Sekali, Nikmati Akses Kebebasan Selamanya</h3>
                    <p className="text-sm text-white/60 leading-relaxed font-light">
                      Sistem kami dirancang serba otomatis untuk memberikan kenyamanan belanja digital terbaik di era modern.
                    </p>
                  </div>

                  {/* Bento Layout */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                    
                    {/* Bento Card 1: Instant Download (6 cols) */}
                    <div className="md:col-span-7 p-6 md:p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md flex flex-col justify-between hover:border-yellow-500/20 transition-all group">
                      <div className="space-y-4">
                        <div className="w-12 h-12 rounded-2xl bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 flex items-center justify-center">
                          <Zap className="w-6 h-6" />
                        </div>
                        <h4 className="text-xl font-bold text-white group-hover:text-yellow-500 transition-colors">Pengiriman & Download Instan Otomatis</h4>
                        <p className="text-sm text-white/60 leading-relaxed font-light">
                          Tidak perlu menunggu konfirmasi admin manual lewat WA! Begitu scan pembayaran e-wallet Anda berhasil divalidasi sistem, tombol download file PDF langsung terbuka seketika. Salinan link download cadangan juga dikirim otomatis ke e-mail Anda.
                        </p>
                      </div>
                      <div className="pt-6 flex items-center gap-2 text-xs font-semibold text-yellow-500 font-mono uppercase">
                        Sistem callback real-time aktif <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                      </div>
                    </div>

                    {/* Bento Card 2: Local E-Wallet (5 cols) */}
                    <div className="md:col-span-5 p-6 md:p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md flex flex-col justify-between hover:border-yellow-500/20 transition-all group">
                      <div className="space-y-4">
                        <div className="w-12 h-12 rounded-2xl bg-orange-500/10 border border-orange-500/20 text-orange-400 flex items-center justify-center">
                          <Smartphone className="w-6 h-6" />
                        </div>
                        <h4 className="text-xl font-bold text-white group-hover:text-orange-400 transition-colors">E-Wallet Lokal & QRIS Kompatibel</h4>
                        <p className="text-sm text-white/60 leading-relaxed font-light">
                          Kemudahan transaksi adalah prioritas kami. Bayar aman tanpa ribet ketik nomor rekening bank memakai GoPay, OVO, DANA, LinkAja, ataupun scan QRIS lewat aplikasi mobile banking Anda.
                        </p>
                      </div>
                      <div className="pt-6 flex gap-3 text-xs text-white/40 font-mono font-bold">
                        <span>QRIS</span> • <span>GOPAY</span> • <span>OVO</span> • <span>DANA</span>
                      </div>
                    </div>

                    {/* Bento Card 3: VIP Bonuses (5 cols) */}
                    <div className="md:col-span-5 p-6 md:p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md flex flex-col justify-between hover:border-yellow-500/20 transition-all group">
                      <div className="space-y-4">
                        <div className="w-12 h-12 rounded-2xl bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 flex items-center justify-center">
                          <Award className="w-6 h-6" />
                        </div>
                        <h4 className="text-xl font-bold text-white group-hover:text-yellow-500 transition-colors">3 Bonus VIP Bernilai Jutaan Rupiah</h4>
                        <p className="text-sm text-white/60 leading-relaxed font-light">
                          Tidak hanya ebook, Anda mendapatkan GFX Assets Starter Kit berisi ribuan aset desain premium, puluhan Canva Templates siap pakai untuk promosi, serta undangan VIP bergabung ke komunitas Discord eksklusif untuk diskusi & networking.
                        </p>
                      </div>
                      <div className="pt-6 flex items-center gap-1 text-xs text-yellow-500 font-semibold font-mono">
                        <Sparkles className="w-3.5 h-3.5" /> 100% GRATIS UNTUK PEMBELI PROMO
                      </div>
                    </div>

                    {/* Bento Card 4: Support & Update Hub (7 cols) */}
                    <div className="md:col-span-7 p-6 md:p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md flex flex-col justify-between hover:border-yellow-500/20 transition-all group">
                      <div className="space-y-4">
                        <div className="w-12 h-12 rounded-2xl bg-orange-500/10 border border-orange-500/20 text-orange-400 flex items-center justify-center">
                          <Star className="w-6 h-6" />
                        </div>
                        <h4 className="text-xl font-bold text-white group-hover:text-orange-400 transition-colors">Asisten Dukungan AI & Update Berkelanjutan</h4>
                        <p className="text-sm text-white/60 leading-relaxed font-light">
                          Dapatkan dukungan instan 24/7 melalui asisten AI GFX Bot yang ditenagai Gemini. Tanyakan seputar isi modul atau kendala transaksi kapan saja. Selain itu, Anda akan terintegrasi ke email marketing hub untuk mendapatkan suplemen artikel keuangan dan update ebook gratis selamanya!
                        </p>
                      </div>
                      <div className="pt-6 flex items-center gap-2 text-xs text-orange-400 font-semibold font-mono uppercase">
                        Dukungan Multi-Turn Gemini AI Aktif
                      </div>
                    </div>

                  </div>
                </div>
              </section>

              {/* Verified buyer purchase history downloads panel if any */}
              {hasPurchased && (
                <section className="py-12 bg-white/5 border-t border-b border-white/10 text-left">
                  <div className="max-w-4xl mx-auto px-4 sm:px-6">
                    <div className="p-6 rounded-2xl bg-yellow-500/5 border border-yellow-500/20 flex flex-col sm:flex-row justify-between items-center gap-6">
                      <div className="space-y-1.5 text-center sm:text-left">
                        <span className="text-xs font-mono font-bold text-yellow-500 uppercase tracking-widest flex items-center justify-center sm:justify-start gap-1">
                          <Sparkles className="w-3.5 h-3.5" /> AREA AKSES PEMBELI SAH
                        </span>
                        <h4 className="text-lg font-bold text-white">Akses Download Ebook Anda Aktif!</h4>
                        <p className="text-xs text-white/60 leading-normal">
                          Sistem mendeteksi riwayat pembelian dari browser ini. Silakan download ebook dan bonus premium kapan saja.
                        </p>
                      </div>
                      <div className="flex gap-2 w-full sm:w-auto">
                        <a
                          href={`/api/download/${purchasedOrders[0].id}`}
                          className="flex-1 sm:flex-none px-5 py-3 bg-yellow-500 hover:bg-yellow-400 text-black font-black rounded-xl text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer shadow-lg shadow-yellow-500/10"
                        >
                          Download Ebook <Check className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  </div>
                </section>
              )}

              {/* Call-to-action pricing block */}
              <section id="pricing-cta" className="py-20 bg-[#050505] border-t border-white/10">
                <div className="max-w-4xl mx-auto px-4 sm:px-6">
                  
                  {/* Epic Promo Card */}
                  <div className="p-8 md:p-12 rounded-3xl bg-gradient-to-b from-white/10 to-transparent border border-white/20 relative overflow-hidden text-center space-y-6 shadow-2xl">
                    <div className="absolute top-0 right-0 p-6 opacity-5 pointer-events-none">
                      <BookOpen className="w-96 h-96" />
                    </div>

                    <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-red-500 text-white rounded-full text-xs font-mono font-bold uppercase tracking-wider">
                      Diskon Terbatas 70% OFF Hari Ini
                    </div>

                    <div className="space-y-3">
                      <h3 className="text-3xl md:text-5xl font-black text-white">Mulai Bangun Kekayaanmu Sekarang</h3>
                      <p className="text-sm text-white/60 max-w-xl mx-auto leading-relaxed font-light">
                        Kunci kebebasan finansial ada di tangan Anda. Dapatkan formula taktis ArrizalGFX lengkap dengan 3 bonus VIP sebelum harga naik kembali ke normal.
                      </p>
                    </div>

                    {/* Price Visual block */}
                    <div className="py-6 space-y-2">
                      <div className="flex items-center justify-center gap-3">
                        <span className="text-lg line-through text-white/30">Rp 499.000</span>
                        <span className="px-2 py-0.5 rounded bg-red-500 text-white text-xs font-extrabold uppercase font-mono">DISKON 70%</span>
                      </div>
                      <div className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40 font-mono tracking-tight">
                        Rp 149.000
                      </div>
                      <p className="text-xs text-yellow-500 font-mono font-bold uppercase">Akses Seumur Hidup + Lisensi Original GFX</p>
                    </div>

                    {/* Urgency Progress bar */}
                    <div className="max-w-md mx-auto space-y-2">
                      <div className="flex justify-between text-xs text-white/40">
                        <span>Kuota Promo Hari Ini</span>
                        <span className="font-bold text-red-500">Tersisa 7 Slot Ebook Lagi!</span>
                      </div>
                      <div className="h-2 w-full bg-[#0a0a0a] rounded-full overflow-hidden p-0.5 border border-white/10">
                        <motion.div
                          initial={{ width: "0%" }}
                          whileInView={{ width: "86%" }}
                          transition={{ duration: 1, ease: "easeOut" }}
                          className="h-full bg-gradient-to-r from-yellow-500 to-red-500 rounded-full"
                        />
                      </div>
                    </div>

                    {/* Big Action CTA Button */}
                    <div className="pt-4 max-w-md mx-auto">
                      <button
                        id="cta-pricing-buy"
                        onClick={() => setIsCheckoutOpen(true)}
                        className="w-full py-4.5 bg-yellow-500 hover:bg-yellow-400 text-black font-black rounded-2xl shadow-xl shadow-yellow-500/20 hover:shadow-yellow-400/35 transition-all text-base tracking-wide flex items-center justify-center gap-2 cursor-pointer animate-pulse"
                      >
                        Beli Sekarang & Download Instan <Zap className="w-5 h-5 fill-current" />
                      </button>
                    </div>

                    {/* Local payment badges representation */}
                    <div className="pt-4 flex items-center justify-center gap-5 text-xs text-white/30 font-mono">
                      <span>GOPAY</span>
                      <span>•</span>
                      <span>OVO</span>
                      <span>•</span>
                      <span>DANA</span>
                      <span>•</span>
                      <span>LINKAJA</span>
                      <span>•</span>
                      <span>QRIS AUTOMATIC</span>
                    </div>

                    <div className="pt-2 flex justify-center items-center gap-2 text-white/40 text-xs font-light">
                      <ShieldCheck className="w-4 h-4 text-yellow-500 shrink-0" />
                      <span>Garansi uang kembali jika transaksi tidak terproses dalam 5 menit.</span>
                    </div>
                  </div>
                </div>
              </section>

              {/* Testimonials grid with custom reviews capability */}
              <div id="testimonials-section">
                <Testimonials />
              </div>

              {/* Email marketing subscription box */}
              <EmailSubscription />

            </motion.div>
          ) : (
            
            // ANALYTICS DASHBOARD VIEW
            <motion.div
              key="owner-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 min-h-[70vh]"
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                <div className="text-left space-y-3">
                  <span className="text-xs font-mono font-bold tracking-widest text-yellow-500 uppercase">Dasbor Penjualan Toko</span>
                  <h2 className="text-3xl md:text-4xl font-extrabold text-white">Monitoring Performa Real-Time</h2>
                  <p className="text-white/60 font-light max-w-xl">
                    Pantau volume penjualan ebook "Cara Cepat Kaya!", rasio konversi pengunjung, efektivitas kupon, dan log transaksi e-wallet lokal secara instan.
                  </p>
                </div>
                <div className="flex items-center gap-2 text-xs text-white/40 bg-white/5 border border-white/10 px-4 py-2.5 rounded-xl font-mono">
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse shrink-0" />
                  <span>Koneksi Real-time Aktif</span>
                </div>
              </div>

              {/* Dashboard Content Component */}
              <Dashboard />
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Global Footer */}
      <footer className="py-12 bg-black border-t border-white/10 font-sans text-xs text-white/40 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-yellow-500 font-extrabold font-mono">
              GFX
            </div>
            <div className="text-left leading-none">
              <span className="block font-bold text-white/60 text-sm">GFX Books</span>
              <span className="text-[10px] text-white/30 font-mono uppercase tracking-wider">by ArrizalGFX • Premium Ebook Series</span>
            </div>
          </div>
          
          <div className="flex gap-6 text-white/40">
            <a href="#modules-preview" className="hover:text-yellow-500 transition-colors">Modul Belajar</a>
            <a href="#benefits-bento" className="hover:text-yellow-500 transition-colors">Kelebihan</a>
            <a href="#testimonials-section" className="hover:text-yellow-500 transition-colors">Testimonial</a>
            <span className="cursor-pointer hover:text-yellow-500 transition-colors" onClick={() => setActiveTab("owner")}>Dasbor Owner</span>
          </div>

          <div className="text-center md:text-right space-y-1 font-light">
            <p>© {new Date().getFullYear()} GFX Books, by ArrizalGFX. Hak Cipta Dilindungi.</p>
            <p className="text-[10px] text-white/20 font-mono">Developed for Google AI Studio Web Application Applet</p>
          </div>
        </div>
      </footer>

      {/* Popups & Chat overlays */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        onPaymentSuccess={handlePaymentSuccess}
      />

      <SupportChat
        onBuyClick={() => setIsCheckoutOpen(true)}
        isOpenExternal={chatOpenTrigger}
      />

    </div>
  );
}
