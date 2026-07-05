import { motion } from "motion/react";
import { BookOpen, Award, CheckCircle2, Star, Zap, ArrowRight, ShieldCheck, Download } from "lucide-react";
import coverImg from "../assets/images/ebook_cover_1783067772730.jpg";

interface HeroSectionProps {
  onBuyClick: () => void;
  onChatClick: () => void;
}

export default function HeroSection({ onBuyClick, onChatClick }: HeroSectionProps) {
  const modules = [
    { num: "01", title: "Mindset Keuangan GFX", desc: "Keluar dari jebakan kelas menengah dan bangun mentalitas magnet uang." },
    { num: "02", title: "Monetisasi Keahlian Digital", desc: "Ubah skill desain, koding, atau copywriting menjadi aset penghasil dollar." },
    { num: "03", title: "Scaling Bisnis Kreatif", desc: "Bagaimana bertransisi dari freelancer yang sibuk menjadi pemilik agensi otomatis." },
    { num: "04", title: "Sistem Sales Funnel Otomatis", desc: "Membangun funnel penjualan digital yang bekerja otomatis 24/7 saat Anda tidur." },
    { num: "05", title: "Seni Personal Branding", desc: "Strategi ArrizalGFX membangun reputasi premium agar klien mengantre kepada Anda." },
    { num: "06", title: "Pembuatan Produk Digital", desc: "Panduan merancang template, e-book, dan course sekali buat untung seumur hidup." },
    { num: "07", title: "Magnet Trafik Organik", desc: "Cara mendatangkan puluhan ribu calon pembeli potensial tanpa biaya iklan berbayar." },
    { num: "08", title: "Copywriting Hipnotis", desc: "Seni menulis kalimat penawaran yang membuat orang sulit menolak untuk membeli." },
    { num: "09", title: "Manajemen & Diversifikasi Risiko", desc: "Strategi memutar profit digital ke portofolio stabil demi kebebasan finansial sejati." },
    { num: "10", title: "Peta Jalan 100 Juta Pertama", desc: "Langkah taktis harian untuk menembus milestone 100 juta rupiah pertama Anda." },
  ];

  return (
    <section className="relative pt-24 pb-16 md:py-32 overflow-hidden bg-[#050505]">
      {/* Background glow animations */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-72 h-72 md:w-96 md:h-96 bg-yellow-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 translate-x-1/2 translate-y-1/2 w-72 h-72 md:w-96 md:h-96 bg-orange-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Headline and Badges */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-yellow-500/10 border border-yellow-500/30 text-xs text-yellow-500 font-mono tracking-wider uppercase font-bold"
            >
              <Zap className="w-3.5 h-3.5" /> GFX Books, by ArrizalGFX
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[0.9] bg-gradient-to-b from-white to-white/40 bg-clip-text text-transparent"
            >
              CARA CEPAT <br />KAYA!<span className="text-yellow-500">.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-white/60 max-w-xl font-light leading-relaxed"
            >
              Jangan habiskan waktu bertahun-tahun dalam ketidakpastian finansial. Dapatkan 
              <strong className="text-white font-medium"> 10 Pilar Utama Kebebasan Finansial & Monetisasi Kreatif</strong> dari praktisi digital ArrizalGFX. Pelajari langkah riil membangun aset digital otomatis hari ini!
            </motion.p>

            {/* Micro-incentives */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="grid grid-cols-2 gap-4 max-w-md pt-2"
            >
              <div className="flex items-center gap-2 text-sm text-white/70">
                <CheckCircle2 className="w-4 h-4 text-yellow-500 shrink-0" />
                <span>Download Instan</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-white/70">
                <CheckCircle2 className="w-4 h-4 text-yellow-500 shrink-0" />
                <span>Pembayaran QRIS/E-Wallet</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-white/70">
                <CheckCircle2 className="w-4 h-4 text-yellow-500 shrink-0" />
                <span>3 Bonus VIP Gratis</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-white/70">
                <CheckCircle2 className="w-4 h-4 text-yellow-500 shrink-0" />
                <span>Update Seumur Hidup</span>
              </div>
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 pt-4"
            >
              <button
                id="cta-hero-buy"
                onClick={onBuyClick}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-yellow-500 hover:bg-yellow-400 text-black font-black rounded-xl shadow-[0_0_30px_rgba(234,179,8,0.3)] transition-all active:scale-[0.98] cursor-pointer text-base uppercase tracking-wider"
              >
                Amankan Promo - Rp 149K <ArrowRight className="w-4 h-4" />
              </button>
              <button
                id="cta-hero-chat"
                onClick={onChatClick}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/5 border border-white/10 hover:bg-white/10 text-white font-bold rounded-xl transition-all cursor-pointer text-base uppercase tracking-wider"
              >
                Tanya GFX AI Bot <BookOpen className="w-4 h-4 text-yellow-500" />
              </button>
            </motion.div>

            {/* Social Proof Bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex items-center gap-3 pt-6 border-t border-white/10"
            >
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((num) => (
                  <img
                    key={num}
                    src={`https://picsum.photos/seed/user-${num}/64/64`}
                    alt={`User review ${num}`}
                    className="w-8 h-8 rounded-full border-2 border-[#050505]"
                    referrerPolicy="no-referrer"
                  />
                ))}
              </div>
              <div className="text-xs text-white/40">
                <div className="flex items-center gap-1 text-yellow-500">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <span className="font-semibold text-white text-sm ml-1">4.9/5</span>
                </div>
                <span>dipercaya oleh 1,200+ kreator digital di Indonesia</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: 3D Rotating Book Cover Mockup */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
              animate={{ opacity: 1, scale: 1, rotate: 3 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              whileHover={{ rotate: 0, scale: 1.05 }}
              className="relative group cursor-pointer"
            >
              {/* Backglow glow card effect */}
              <div className="absolute inset-0 bg-gradient-to-tr from-yellow-400 via-orange-500 to-red-600 rounded-3xl blur-2xl opacity-40 group-hover:opacity-60 transition-opacity" />
              
              {/* Real Ebook Cover container */}
              <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0a0a0a] p-2 shadow-2xl transition-transform max-w-[280px] sm:max-w-[320px]">
                <img
                  src={coverImg}
                  alt="Ebook Cara Cepat Kaya"
                  className="rounded-xl w-full object-cover aspect-[3/4] shadow-md shadow-black"
                  referrerPolicy="no-referrer"
                />
                
                {/* Gloss overlay */}
                <div className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-white/10 to-transparent pointer-events-none transform -skew-x-12 group-hover:translate-x-full transition-transform duration-1000" />
                
                {/* Brand watermark badge overlay */}
                <div className="absolute top-6 right-6 px-2 py-1 bg-black/80 backdrop-blur-md rounded border border-white/10 text-[9px] text-yellow-500 font-mono font-bold uppercase tracking-wider">
                  ORIGINAL GFX
                </div>
              </div>

              {/* Instant Download Badge Float */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                className="absolute -bottom-4 -right-4 bg-black/80 backdrop-blur-md border border-white/10 p-3 rounded-xl flex items-center gap-2.5 shadow-xl shadow-black/80"
              >
                <div className="p-2 bg-yellow-500/10 text-yellow-500 rounded-lg border border-yellow-500/20">
                  <Download className="w-5 h-5" />
                </div>
                <div className="text-left text-xs">
                  <p className="text-white/40 font-mono">Size: 4.8 MB</p>
                  <p className="text-white font-bold">Instant Access</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Modules list / Table of Contents */}
      <div id="modules-preview" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24 md:mt-36">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <h2 className="text-xs uppercase font-mono tracking-widest text-yellow-500 font-bold">Apa Saja Yang Akan Anda Pelajari?</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-white">10 Modul Formula Kebebasan Finansial</h3>
          <p className="text-white/60 font-light">
            Ditulis langsung dari pengalaman taktis di lapangan, setiap modul dirancang agar bisa langsung Anda praktikkan untuk menghasilkan pendapatan digital.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {modules.map((mod, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md hover:border-yellow-500/30 transition-all hover:bg-white/10 group text-left"
            >
              <div className="flex justify-between items-start">
                <span className="text-3xl font-black text-white/10 group-hover:text-yellow-500/20 transition-colors font-mono">{mod.num}</span>
                <span className="p-1.5 bg-black/40 border border-white/10 text-yellow-500 rounded-lg group-hover:scale-110 transition-transform">
                  <Award className="w-4 h-4" />
                </span>
              </div>
              <h4 className="text-lg font-bold text-white mt-4 group-hover:text-yellow-500 transition-colors">{mod.title}</h4>
              <p className="text-sm text-white/60 mt-2 leading-relaxed font-light">{mod.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
