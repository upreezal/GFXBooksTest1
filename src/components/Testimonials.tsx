import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Star, CheckCircle, Quote, Plus, AlertCircle } from "lucide-react";
import { Testimonial } from "../types";

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([
    {
      id: "t1",
      name: "Rian Hidayat",
      role: "Digital Artist & Freelancer",
      avatar: "https://picsum.photos/seed/rian/120/120",
      rating: 5,
      text: "Sumpah ini bukan ebook teori sampah yang biasa bertebaran. Formula GFX beneran ngasih panduan detail bagaimana ngebangun agensi dari nol. Bulan lalu saya praktekkin Modul 4 seputar sales funnel otomatis, dan pecah rekor dapet client agensi pertama senilai Rp 15 Juta! Makasih mas ArrizalGFX!",
      verified: true,
      date: "2026-06-28"
    },
    {
      id: "t2",
      name: "Nabila Putri",
      role: "Side Hustler & Content Creator",
      avatar: "https://picsum.photos/seed/nabila/120/120",
      rating: 5,
      text: "Investasi Rp 149rb terbaik dalam hidupku! Bab tentang personal branding ngebuka mata banget. Dulu saya jualan aset digital sepi terus, sekarang setelah nerapin trik kemasan produk premium di bab 5, DM Instagram saya selalu penuh calon pembeli tiap hari.",
      verified: true,
      date: "2026-07-01"
    },
    {
      id: "t3",
      name: "Eko Prasetyo",
      role: "Mahasiswa & Web Developer",
      avatar: "https://picsum.photos/seed/eko/120/120",
      rating: 5,
      text: "Ebook ini bahas monetisasi digital dengan bahasa yang gampang dimengerti anak muda. Sangat actionable. Bagian favorit saya di bonus template desain premium-nya, sangat ngebantu bikin portofolio cepat. Dapat akses VIP Discord juga, bisa tanya jawab bareng member lain.",
      verified: true,
      date: "2026-06-30"
    }
  ]);

  const [showAddForm, setShowAddForm] = useState(false);
  const [newName, setNewName] = useState("");
  const [newRole, setNewRole] = useState("");
  const [newText, setNewText] = useState("");
  const [newRating, setNewRating] = useState(5);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Load testimonials from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("gfx_testimonials");
    if (saved) {
      try {
        setTestimonials(JSON.parse(saved));
      } catch (err) {
        console.error("Error parsing testimonials", err);
      }
    }
  }, []);

  const handleAddTestimonial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newText) return;

    const newTest: Testimonial = {
      id: `custom-${Date.now()}`,
      name: newName,
      role: newRole || "Sobat GFX",
      avatar: `https://picsum.photos/seed/${encodeURIComponent(newName)}/120/120`,
      rating: newRating,
      text: newText,
      verified: false, // Custom user added requires validation
      date: new Date().toISOString().split("T")[0]
    };

    const updated = [newTest, ...testimonials];
    setTestimonials(updated);
    localStorage.setItem("gfx_testimonials", JSON.stringify(updated));

    // Reset form states
    setNewName("");
    setNewRole("");
    setNewText("");
    setNewRating(5);
    setSubmitSuccess(true);
    
    setTimeout(() => {
      setSubmitSuccess(false);
      setShowAddForm(false);
    }, 3000);
  };

  return (
    <section className="py-20 bg-black border-t border-white/10 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="text-left space-y-3">
            <span className="text-xs font-mono font-bold tracking-widest text-yellow-500 uppercase">Testimonial Pembeli</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white">Apa Kata Sobat GFX?</h2>
            <p className="text-white/60 font-light max-w-xl">
              Simak cerita sukses langsung dari mereka yang telah mempraktikkan isi materi ebook ini untuk membangun aliran pendapatan baru secara instan.
            </p>
          </div>
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="px-5 py-3 bg-white/5 border border-white/10 text-white/80 hover:bg-white/10 hover:text-white rounded-xl flex items-center gap-2 transition-all self-start md:self-auto cursor-pointer font-semibold text-xs uppercase tracking-wider"
          >
            <Plus className="w-4 h-4" /> Tulis Testimonial Kamu
          </button>
        </div>

        {/* Form Container */}
        <AnimatePresence>
          {showAddForm && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="p-6 md:p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md max-w-xl mx-auto mb-12 text-left"
            >
              <h3 className="text-lg font-bold text-white mb-4">Bagikan Pengalaman Suksesmu</h3>
              
              {submitSuccess ? (
                <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 shrink-0" />
                  <div>
                    <p className="font-bold">Testimonial Berhasil Dikirim!</p>
                    <p className="text-xs">Terima kasih banyak Sobat GFX. Ulasan Anda segera tampil di galeri.</p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleAddTestimonial} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs text-white/40 uppercase font-mono font-bold">Nama Lengkap</label>
                      <input
                        type="text"
                        required
                        value={newName}
                        onChange={(e) => setNewName(e.target.value)}
                        placeholder="Contoh: Rian Pratama"
                        className="w-full px-4 py-2.5 bg-black/40 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-yellow-500 text-sm"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs text-white/40 uppercase font-mono font-bold">Pekerjaan / Jabatan</label>
                      <input
                        type="text"
                        value={newRole}
                        onChange={(e) => setNewRole(e.target.value)}
                        placeholder="Contoh: Desainer Grafis"
                        className="w-full px-4 py-2.5 bg-black/40 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-yellow-500 text-sm"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs text-white/40 uppercase font-mono font-bold">Rating Penilaian</label>
                    <div className="flex gap-1.5">
                      {[1, 2, 3, 4, 5].map((stars) => (
                        <button
                          key={stars}
                          type="button"
                          onClick={() => setNewRating(stars)}
                          className="text-2xl cursor-pointer"
                        >
                          <Star className={`w-6 h-6 ${stars <= newRating ? "fill-amber-400 text-amber-400" : "text-white/10"}`} />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs text-white/40 uppercase font-mono font-bold">Ulasan Singkat</label>
                    <textarea
                      required
                      value={newText}
                      onChange={(e) => setNewText(e.target.value)}
                      rows={4}
                      placeholder="Bagikan ceritamu setelah membaca buku ini... Apakah materi taktisnya membantumu menghasilkan income?"
                      className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-yellow-500 text-sm resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-yellow-500 hover:bg-yellow-400 text-black font-black rounded-xl cursor-pointer transition-colors uppercase tracking-wider text-xs"
                  >
                    Kirim Ulasan Saya
                  </button>
                </form>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((test, idx) => (
            <motion.div
              key={test.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md relative flex flex-col justify-between text-left group hover:border-yellow-500/30 transition-all"
            >
              <div className="absolute top-6 right-6 text-white/5 group-hover:text-yellow-500/10 transition-colors">
                <Quote className="w-10 h-10 transform rotate-180" />
              </div>

              {/* Stars & Content */}
              <div className="space-y-4">
                <div className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${i < test.rating ? "fill-amber-400 text-amber-400" : "text-white/10"}`}
                    />
                  ))}
                </div>
                <p className="text-sm text-white/80 font-light leading-relaxed font-sans relative z-10">"{test.text}"</p>
              </div>

              {/* Author Info */}
              <div className="flex items-center gap-3 pt-6 border-t border-white/10 mt-6">
                <img
                  src={test.avatar}
                  alt={test.name}
                  className="w-10 h-10 rounded-full object-cover border border-white/10"
                  referrerPolicy="no-referrer"
                />
                <div className="text-left">
                  <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
                    {test.name}
                    {test.verified && (
                      <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-[9px] text-emerald-400 font-semibold uppercase">
                        <CheckCircle className="w-2.5 h-2.5 shrink-0" /> Verified
                      </span>
                    )}
                  </h4>
                  <p className="text-xs text-white/40">{test.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
