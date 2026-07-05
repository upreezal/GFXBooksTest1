import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Check, ArrowRight, Smartphone, ShieldCheck, Ticket, RefreshCw, Sparkles, Download, HelpCircle } from "lucide-react";
import { Order } from "../types";

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPaymentSuccess: (order: Order) => void;
}

export default function CheckoutModal({ isOpen, onClose, onPaymentSuccess }: CheckoutModalProps) {
  const [step, setStep] = useState<"details" | "payment" | "success">("details");
  const [email, setEmail] = useState("");
  const [coupon, setCoupon] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponError, setCouponError] = useState<string | null>(null);
  const [couponSuccess, setCouponSuccess] = useState<string | null>(null);
  const [selectedMethod, setSelectedMethod] = useState("QRIS");
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentOrder, setCurrentOrder] = useState<Order | null>(null);
  const [countdown, setCountdown] = useState(300); // 5 minutes in seconds
  const [isVerifying, setIsVerifying] = useState(false);

  const basePrice = 499000;
  const promoPrice = 298000;

  // Calculate prices based on coupon
  const getPrices = () => {
    let final = promoPrice;
    let discount = 0;
    
    if (appliedCoupon === "KAYA50") {
      final = 149000;
      discount = promoPrice - 149000;
    } else if (appliedCoupon === "GFX70") {
      final = 89400;
      discount = promoPrice - 89400;
    } else if (appliedCoupon === "MERDEKA") {
      final = promoPrice - 25000;
      discount = 25000;
    }

    return { basePrice, promoPrice, discount, final };
  };

  const { final: finalPrice, discount: discountAmount } = getPrices();

  // Reset modal states when opened
  useEffect(() => {
    if (isOpen) {
      setStep("details");
      setCoupon("");
      setAppliedCoupon(null);
      setCouponError(null);
      setCouponSuccess(null);
      setSelectedMethod("QRIS");
      setIsProcessing(false);
      setCountdown(300);
      setIsVerifying(false);
    }
  }, [isOpen]);

  // Countdown timer for simulated payment page
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (step === "payment" && countdown > 0) {
      timer = setInterval(() => {
        setCountdown((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [step, countdown]);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60).toString().padStart(2, "0");
    const s = (secs % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  const handleApplyCoupon = () => {
    setCouponError(null);
    setCouponSuccess(null);
    const upperCoupon = coupon.trim().toUpperCase();

    if (upperCoupon === "KAYA50") {
      setAppliedCoupon("KAYA50");
      setCouponSuccess("Kupon KAYA50 berhasil dipakai! Diskon Ekstra 50% Diaktifkan!");
    } else if (upperCoupon === "GFX70") {
      setAppliedCoupon("GFX70");
      setCouponSuccess("Kupon Spesial GFX70 berhasil dipakai! Diskon Ekstra 70% Diaktifkan!");
    } else if (upperCoupon === "MERDEKA") {
      setAppliedCoupon("MERDEKA");
      setCouponSuccess("Kupon MERDEKA berhasil dipakai! Potongan Rp 25.000 Diaktifkan!");
    } else if (upperCoupon === "") {
      setCouponError("Silakan ketik kode kupon terlebih dahulu.");
    } else {
      setCouponError("Kupon tidak valid. Coba gunakan kupon 'KAYA50'.");
    }
  };

  const handleCreateOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      alert("Masukkan alamat email yang valid!");
      return;
    }

    setIsProcessing(true);

    try {
      const response = await fetch("/api/order/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          coupon: appliedCoupon || "NONE",
          method: selectedMethod,
        }),
      });

      const data = await response.json();
      if (data.success) {
        setCurrentOrder(data.order);
        setStep("payment");
        setCountdown(300); // 5 minutes
      } else {
        alert("Gagal memproses pemesanan, coba lagi.");
      }
    } catch (err) {
      console.error(err);
      alert("Terjadi kesalahan koneksi server.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSimulatePayment = async () => {
    if (!currentOrder) return;
    setIsVerifying(true);

    // Simulate payment validation check for 3 seconds
    setTimeout(async () => {
      try {
        const response = await fetch("/api/order/confirm", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ order: currentOrder }),
        });

        const data = await response.json();
        if (data.success) {
          setCurrentOrder(data.order);
          onPaymentSuccess(data.order);
          setStep("success");
        } else {
          alert("Konfirmasi pembayaran gagal.");
        }
      } catch (err) {
        console.error(err);
        alert("Koneksi gagal.");
      } finally {
        setIsVerifying(false);
      }
    }, 2500);
  };

  const handleDirectDownload = () => {
    if (!currentOrder) return;
    window.location.href = `/api/download/${currentOrder.id}`;
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />

      {/* Modal Container */}
      <div className="relative w-full max-w-lg bg-[#0a0a0a] border border-white/10 rounded-2xl overflow-hidden shadow-2xl z-10 flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-5 border-b border-white/10 flex justify-between items-center bg-white/5">
          <div>
            <h3 className="text-lg font-extrabold text-white font-sans">
              {step === "details" && "Formulir Pemesanan"}
              {step === "payment" && "Menunggu Pembayaran"}
              {step === "success" && "Pembayaran Berhasil!"}
            </h3>
            <p className="text-xs text-white/40">GFX Books • ArrizalGFX Premium Series</p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-white/5 border border-white/10 text-white/60 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Body (Scrollable if necessary) */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          <AnimatePresence mode="wait">
            
            {/* Step 1: Entry Details */}
            {step === "details" && (
              <motion.form
                key="step-details"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                onSubmit={handleCreateOrder}
                className="space-y-5"
              >
                {/* Product mini card */}
                <div className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/10">
                  <div className="w-16 h-20 bg-[#050505] border border-white/10 rounded-md overflow-hidden shrink-0 flex items-center justify-center text-yellow-500 font-bold text-xs p-1">
                    📖 GFX EBOOK
                  </div>
                  <div className="space-y-1 text-left">
                    <h4 className="text-sm font-bold text-white">Ebook Cara Cepat Kaya!</h4>
                    <p className="text-xs text-white/40 leading-tight">Formula Kebebasan Finansial & Monetisasi Kreatif ArrizalGFX</p>
                    <div className="flex items-center gap-2 pt-1">
                      <span className="text-xs line-through text-white/20">Rp {basePrice.toLocaleString("id-ID")}</span>
                      <span className="text-xs text-yellow-500 font-mono font-semibold">Rp {promoPrice.toLocaleString("id-ID")}</span>
                    </div>
                  </div>
                </div>

                {/* Email Input */}
                <div className="space-y-2 text-left">
                  <label className="text-xs font-bold text-white/60 font-mono uppercase tracking-wider">Email Pengiriman</label>
                  <input
                    type="email"
                    required
                    placeholder="nama.kamu@domain.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-yellow-500 font-sans text-sm"
                  />
                  <p className="text-[10px] text-white/30 leading-none">Akses download instan dan update berkala dikirim ke email ini.</p>
                </div>

                {/* Coupon Input */}
                <div className="space-y-2 text-left">
                  <label className="text-xs font-bold text-white/60 font-mono uppercase tracking-wider">Kupon Diskon</label>
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Ticket className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                      <input
                        type="text"
                        placeholder="Contoh: KAYA50"
                        value={coupon}
                        onChange={(e) => setCoupon(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-yellow-500 font-mono uppercase text-sm"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={handleApplyCoupon}
                      className="px-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white/80 hover:text-white rounded-xl text-xs font-semibold cursor-pointer transition-colors"
                    >
                      Terapkan
                    </button>
                  </div>
                  {couponError && <p className="text-xs text-rose-400">{couponError}</p>}
                  {couponSuccess && <p className="text-xs text-yellow-500 font-medium">{couponSuccess}</p>}
                  <p className="text-[10px] text-white/30">Coba ketik kupon <span className="text-yellow-500 font-mono font-bold">KAYA50</span> (diskon 50%) atau <span className="text-yellow-500 font-mono font-bold">GFX70</span> (diskon 70%).</p>
                </div>

                {/* Payment E-Wallet selection */}
                <div className="space-y-3 text-left">
                  <label className="text-xs font-bold text-white/60 font-mono uppercase tracking-wider">Metode Pembayaran (E-Wallet Lokal)</label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { name: "QRIS", desc: "Scan otomatis, cepat" },
                      { name: "GoPay", desc: "GoPay Instan" },
                      { name: "OVO", desc: "OVO SmartPay" },
                      { name: "DANA", desc: "DANA Balance" },
                    ].map((method) => (
                      <button
                        key={method.name}
                        type="button"
                        onClick={() => setSelectedMethod(method.name)}
                        className={`p-3 rounded-xl border text-left cursor-pointer transition-all ${
                          selectedMethod === method.name
                            ? "bg-yellow-500/10 border-yellow-500 text-white"
                            : "bg-white/5 border-white/10 text-white/60 hover:border-white/20"
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span className={`w-2.5 h-2.5 rounded-full ${selectedMethod === method.name ? "bg-yellow-500" : "bg-white/10"}`} />
                          <span className="text-sm font-bold text-white/80">{method.name}</span>
                        </div>
                        <p className="text-[10px] text-white/30 mt-1 leading-none">{method.desc}</p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Final Breakdown and Submit Button */}
                <div className="p-4 rounded-xl bg-black/40 border border-white/10 text-left space-y-2">
                  <div className="flex justify-between text-xs text-white/40">
                    <span>Harga Normal Promo</span>
                    <span>Rp {promoPrice.toLocaleString("id-ID")}</span>
                  </div>
                  {appliedCoupon && (
                    <div className="flex justify-between text-xs text-yellow-500 font-medium">
                      <span>Kupon ({appliedCoupon})</span>
                      <span>- Rp {discountAmount.toLocaleString("id-ID")}</span>
                    </div>
                  )}
                  <div className="border-t border-white/10 pt-2 flex justify-between text-sm font-extrabold text-white">
                    <span>Total Pembayaran</span>
                    <span className="text-yellow-500 font-mono">Rp {finalPrice.toLocaleString("id-ID")}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full py-4 bg-yellow-500 hover:bg-yellow-400 text-black font-black rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-yellow-500/10 cursor-pointer disabled:opacity-50 uppercase tracking-wider"
                >
                  {isProcessing ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      Memproses Pemesanan...
                    </>
                  ) : (
                    <>
                      Lanjutkan Pembayaran <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </motion.form>
            )}

            {/* Step 2: Payment Wait / QRIS */}
            {step === "payment" && currentOrder && (
              <motion.div
                key="step-payment"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="text-center space-y-5"
              >
                <div className="flex flex-col items-center space-y-2">
                  <p className="text-xs text-white/40 uppercase font-mono">Selesaikan pembayaran dalam waktu</p>
                  <p className="text-2xl font-black font-mono text-yellow-500 tracking-wider bg-white/5 border border-white/10 px-4 py-2 rounded-xl">
                    {formatTime(countdown)}
                  </p>
                </div>

                {/* Simulated QR Code Card */}
                <div className="bg-white p-5 rounded-2xl max-w-[240px] mx-auto border border-slate-200 shadow-xl relative group">
                  <img
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=00020101021226380010ID.CO.GFXBOOKS.WWW01189360000${currentOrder.id}&color=0f172a`}
                    alt="Simulated QRIS QR Code"
                    className="w-full aspect-square"
                    referrerPolicy="no-referrer"
                  />
                  <div className="text-[9px] font-bold text-slate-800 uppercase tracking-widest border-t border-slate-100 pt-3 mt-2 flex justify-between items-center">
                    <span>QRIS GFX BOOKS</span>
                    <Smartphone className="w-3.5 h-3.5" />
                  </div>
                </div>

                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-white">Lakukan Scan Menggunakan Aplikasi E-Wallet Anda</h4>
                  <p className="text-xs text-white/40">Mendukung GoPay, OVO, DANA, LinkAja, ShopeePay, dan M-Banking.</p>
                </div>

                <div className="p-3 bg-white/5 border border-white/10 rounded-xl max-w-sm mx-auto flex justify-between items-center">
                  <div className="text-left">
                    <p className="text-[10px] text-white/30 uppercase font-mono">Nominal Pas</p>
                    <p className="text-sm font-extrabold text-yellow-500 font-mono">Rp {currentOrder.price.toLocaleString("id-ID")}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-white/30 uppercase font-mono">ID Transaksi</p>
                    <p className="text-xs font-mono text-white/60">{currentOrder.id}</p>
                  </div>
                </div>

                {/* Checking simulated scanner */}
                <div className="py-2 flex items-center justify-center gap-2 text-xs text-white/40">
                  <RefreshCw className="w-4 h-4 text-yellow-500 animate-spin" />
                  <span>Sistem mendeteksi transaksi secara real-time...</span>
                </div>

                {/* Actions */}
                <div className="space-y-2 pt-2">
                  <button
                    onClick={handleSimulatePayment}
                    disabled={isVerifying}
                    className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-emerald-600/10"
                  >
                    {isVerifying ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        Memverifikasi Pembayaran...
                      </>
                    ) : (
                      <>
                        <Check className="w-4 h-4" /> Simulasikan Pembayaran Sukses
                      </>
                    )}
                  </button>
                  <p className="text-[10px] text-white/30">Klik tombol di atas untuk menyimulasikan konfirmasi pembayaran e-wallet instan Anda secara aman.</p>
                </div>
              </motion.div>
            )}

            {/* Step 3: Success Confirmation & Direct Download */}
            {step === "success" && currentOrder && (
              <motion.div
                key="step-success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="text-center space-y-6"
              >
                <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/30">
                  <Sparkles className="w-8 h-8 animate-pulse" />
                </div>

                <div className="space-y-2">
                  <h4 className="text-xl font-extrabold text-white">Sukses! Selamat, Sobat GFX!</h4>
                  <p className="text-xs text-white/40 max-w-sm mx-auto leading-relaxed">
                    Pembayaran Anda telah sukses divalidasi oleh sistem GFX Books. Akses produk premium Anda kini telah aktif!
                  </p>
                </div>

                {/* Downloads Block */}
                <div className="space-y-2 text-left">
                  <p className="text-xs font-bold text-white/40 font-mono uppercase tracking-wider">File Siap Download</p>
                  
                  {/* Primary Ebook download button */}
                  <div className="p-3 bg-white/5 border border-white/10 rounded-xl flex items-center justify-between hover:border-yellow-500/30 transition-colors">
                    <div className="text-left space-y-0.5">
                      <p className="text-sm font-bold text-white">Ebook Utama: Cara Cepat Kaya PDF</p>
                      <p className="text-[10px] text-white/30 font-mono">Format: PDF • 4.8 MB • v1.4 Premium</p>
                    </div>
                    <button
                      onClick={handleDirectDownload}
                      className="p-2.5 bg-yellow-500/10 border border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-black rounded-lg transition-all cursor-pointer shadow"
                    >
                      <Download className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Bonus Pack */}
                  <div className="p-3 bg-white/5 border border-white/10 rounded-xl flex items-center justify-between">
                    <div className="text-left space-y-0.5">
                      <p className="text-sm font-bold text-white/80">VIP Bonus GFX Assets Pack</p>
                      <p className="text-[10px] text-white/30 font-mono">Format: ZIP • 142 MB • Template & Assets</p>
                    </div>
                    <a
                      href="https://drive.google.com/drive/folders/gfx-books-bonus-access"
                      target="_blank"
                      rel="noreferrer"
                      className="p-2.5 bg-white/5 border border-white/10 text-white/40 hover:bg-white/10 hover:text-white rounded-lg transition-all"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>

                  {/* Discord Membership access */}
                  <div className="p-3 bg-white/5 border border-white/10 rounded-xl flex items-center justify-between">
                    <div className="text-left space-y-0.5">
                      <p className="text-sm font-bold text-white/80">VIP Discord Community Invite</p>
                      <p className="text-[10px] text-white/30 font-mono">Role: GFX-MEMBER-KAYA</p>
                    </div>
                    <a
                      href="https://discord.gg/gfx-vip-kaya"
                      target="_blank"
                      rel="noreferrer"
                      className="p-2.5 bg-white/5 border border-white/10 text-white/40 hover:bg-white/10 hover:text-white rounded-lg transition-all"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                {/* Email warning copy */}
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-start gap-3 text-left">
                  <ShieldCheck className="w-5 h-5 text-yellow-500 shrink-0 mt-0.5" />
                  <div className="text-xs space-y-1">
                    <p className="text-white font-bold">Salinan Akses Dikirim Ke Email</p>
                    <p className="text-white/40 leading-normal">
                      Salinan link download dan invoice pembayaran telah dikirim otomatis ke <strong className="text-white">{currentOrder.email}</strong>. Cek kotak masuk Anda.
                    </p>
                  </div>
                </div>

                <button
                  onClick={onClose}
                  className="w-full py-3.5 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold rounded-xl cursor-pointer transition-colors"
                >
                  Selesai & Tutup
                </button>
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
