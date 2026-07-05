import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

// Lazy initialize Gemini API to prevent crash if key is missing on startup
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not defined. Please add it to your secrets.");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

// In-memory server state for beautiful real-time dashboard simulation!
let serverState = {
  visitors: 1245,
  salesCount: 42,
  revenue: 6258000, // IDR
  conversionRate: 3.37,
  orders: [
    { id: "GFX-1082", email: "budi.s@gmail.com", product: "Ebook Cara Cepat Kaya!", price: 149000, status: "completed", timestamp: "2026-07-03T01:10:00Z", method: "GoPay", coupon: "KAYA50" },
    { id: "GFX-1081", email: "siti.rahma@yahoo.com", product: "Ebook Cara Cepat Kaya!", price: 149000, status: "completed", timestamp: "2026-07-03T00:45:00Z", method: "OVO", coupon: "KAYA50" },
    { id: "GFX-1080", email: "doni.creatives@outlook.com", product: "Ebook Cara Cepat Kaya!", price: 149000, status: "completed", timestamp: "2026-07-02T23:15:00Z", method: "DANA", coupon: "KAYA50" },
    { id: "GFX-1079", email: "amalia_putri@gmail.com", product: "Ebook Cara Cepat Kaya!", price: 149000, status: "completed", timestamp: "2026-07-02T21:30:00Z", method: "QRIS", coupon: "KAYA50" },
    { id: "GFX-1078", email: "rudi_gfx_fan@gmail.com", product: "Ebook Cara Cepat Kaya!", price: 89000, status: "completed", timestamp: "2026-07-02T19:20:00Z", method: "GoPay", coupon: "GFX70" },
  ] as Array<{ id: string, email: string, product: string, price: number, status: string, timestamp: string, method: string, coupon: string }>,
  subscribers: [
    { email: "upreezal@gmail.com", date: "2026-07-01T08:00:00Z" },
    { email: "design.pro@gfxbooks.com", date: "2026-07-02T12:00:00Z" },
  ] as Array<{ email: string, date: string }>,
  couponUsage: {
    KAYA50: 38,
    GFX70: 4,
    MERDEKA: 0
  } as Record<string, number>
};

// Periodic simulated incoming organic visitor and occasional sale to keep the dashboard "live"
setInterval(() => {
  serverState.visitors += Math.floor(Math.random() * 3) + 1;
  
  // 5% chance of automated simulated sale every 30 seconds
  if (Math.random() < 0.08) {
    const paymentMethods = ["GoPay", "OVO", "DANA", "QRIS", "LinkAja"];
    const coupons = ["KAYA50", "GFX70", "MERDEKA", "NONE"];
    const chosenMethod = paymentMethods[Math.floor(Math.random() * paymentMethods.length)];
    const chosenCoupon = coupons[Math.floor(Math.random() * coupons.length)];
    
    let price = 298000; // Original normal promo
    if (chosenCoupon === "KAYA50") {
      price = 149000;
      serverState.couponUsage.KAYA50++;
    } else if (chosenCoupon === "GFX70") {
      price = 89400;
      serverState.couponUsage.GFX70++;
    } else if (chosenCoupon === "MERDEKA") {
      price = 273000;
      serverState.couponUsage.MERDEKA++;
    }
    
    const randomID = Math.floor(Math.random() * 9000) + 1000;
    const domains = ["gmail.com", "yahoo.com", "outlook.com", "co.id", "protonmail.com"];
    const names = ["andika", "reza", "putra", "sari", "kartika", "bagus", "hendra", "mega", "yulia", "arif"];
    const mockEmail = `${names[Math.floor(Math.random() * names.length)]}.${names[Math.floor(Math.random() * names.length)]}@${domains[Math.floor(Math.random() * domains.length)]}`;
    
    const newOrder = {
      id: `GFX-${randomID}`,
      email: mockEmail,
      product: "Ebook Cara Cepat Kaya!",
      price,
      status: "completed",
      timestamp: new Date().toISOString(),
      method: chosenMethod,
      coupon: chosenCoupon
    };
    
    serverState.orders.unshift(newOrder);
    if (serverState.orders.length > 50) {
      serverState.orders.pop();
    }
    
    serverState.salesCount++;
    serverState.revenue += price;
    serverState.conversionRate = Number(((serverState.salesCount / serverState.visitors) * 100).toFixed(2));
  }
}, 30000);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route: Get real-time stats & order history
  app.get("/api/analytics", (req, res) => {
    res.json(serverState);
  });

  // API Route: Create Order (Mock Payment Initialization)
  app.post("/api/order/create", (req, res) => {
    const { email, coupon, method } = req.body;
    if (!email) {
      return res.status(400).json({ error: "Email is required" });
    }

    let originalPrice = 298000;
    let finalPrice = originalPrice;
    
    if (coupon === "KAYA50") {
      finalPrice = 149000;
    } else if (coupon === "GFX70") {
      finalPrice = 89400;
    } else if (coupon === "MERDEKA") {
      finalPrice = originalPrice - 25000;
    }

    const orderId = `GFX-${Math.floor(100000 + Math.random() * 900000)}`;
    const newOrder = {
      id: orderId,
      email,
      product: "Ebook Cara Cepat Kaya!",
      price: finalPrice,
      status: "pending", // Payment pending simulation
      timestamp: new Date().toISOString(),
      method: method || "QRIS",
      coupon: coupon || "NONE"
    };

    res.json({
      success: true,
      order: newOrder,
      qrcode: `00020101021226380010ID.CO.GFXBOOKS.WWW01189360000${Math.floor(1000000000 + Math.random() * 9000000000)}5204581153033605802ID5910ARRIZALGFX6007JAKARTA62070703GFX6304FC7D`
    });
  });

  // API Route: Confirm payment (Complete purchase simulation)
  app.post("/api/order/confirm", (req, res) => {
    const { order } = req.body;
    if (!order) {
      return res.status(400).json({ error: "Order details are required" });
    }

    const completedOrder = {
      ...order,
      status: "completed",
      timestamp: new Date().toISOString()
    };

    // Add to server stats
    serverState.orders.unshift(completedOrder);
    serverState.salesCount++;
    serverState.revenue += completedOrder.price;
    serverState.conversionRate = Number(((serverState.salesCount / serverState.visitors) * 100).toFixed(2));
    
    if (completedOrder.coupon && completedOrder.coupon !== "NONE") {
      const c = completedOrder.coupon as string;
      if (serverState.couponUsage[c] !== undefined) {
        serverState.couponUsage[c]++;
      } else {
        serverState.couponUsage[c] = 1;
      }
    }

    res.json({
      success: true,
      order: completedOrder,
      downloadUrl: `/api/download/${completedOrder.id}?token=GFX_SECURE_TOKEN_KAYA`
    });
  });

  // API Route: Email newsletter subscription
  app.post("/api/subscribe", (req, res) => {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ error: "Email is required" });
    }

    const alreadySubscribed = serverState.subscribers.some(sub => sub.email === email);
    if (!alreadySubscribed) {
      serverState.subscribers.unshift({
        email,
        date: new Date().toISOString()
      });
    }

    res.json({
      success: true,
      message: "Subscribed successfully to GFX Books newsletter!"
    });
  });

  // API Route: Gemini Support Chatbot endpoint
  app.post("/api/chat", async (req, res) => {
    const { message, history } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    try {
      const ai = getGeminiClient();
      
      const systemInstruction = 
        `Anda adalah "GFX Bot", asisten dukungan pelanggan AI resmi dari "GFX Books, by ArrizalGFX".\n` +
        `Anda bertugas untuk meningkatkan konversi dan melayani calon pembeli ebook premium "Cara Cepat Kaya!" (Formula GFX - 10 Pilar Utama Kebebasan Finansial & Monetisasi Kreatif di Era Digital).\n\n` +
        `Panduan Kepribadian & Gaya Bicara Anda:\n` +
        `- Ramah, gaul, santai tapi sopan (style kekinian anak muda tech/creatives Indonesia).\n` +
        `- Selalu antusias, suportif, dan memotivasi calon pembeli.\n` +
        `- Memanggil user dengan sebutan "Sobat GFX" atau "Bro/Sist" secara bersahabat.\n` +
        `- Gunakan bahasa Indonesia, diselingi sedikit istilah tech/keuangan populer jika perlu (seperti side hustle, passive income, scaling, branding).\n` +
        `- JANGAN KAKU. Jawab dengan cerdas dan interaktif.\n\n` +
        `Detail Ebook yang Harus Anda Ketahui untuk Menjawab:\n` +
        `1. Judul: "Cara Cepat Kaya!" - Formula GFX Membangun Kerajaan Bisnis Digital dari Nol.\n` +
        `2. Penulis: ArrizalGFX (praktisi berpengalaman, desainer grafis legendaris, & tech entrepreneur).\n` +
        `3. Harga Promo: Hanya Rp 149.000 (Harga Normal Rp 499.000 - Diskon 70%!).\n` +
        `4. Fitur & Kelebihan:\n` +
        `   - Akses Download Instan setelah pembayaran e-wallet otomatis (GoPay, OVO, DANA, LinkAja, QRIS).\n` +
        `   - 10 Modul Pembelajaran Praktis (bukan sekadar teori, tapi panduan actionable).\n` +
        `   - Bonus Gratis: Template desain senilai Rp 500.000, GFX Assets Starter Kit, dan Akses ke VIP Discord Community.\n` +
        `5. Metode Pembayaran: Mendukung QRIS, GoPay, OVO, DANA, LinkAja dengan deteksi otomatis cepat dalam 5 detik!\n` +
        `6. Garansi: Akses seumur hidup + update berkala gratis lewat email.\n\n` +
        `Taktik Penjualan Anda:\n` +
        `- Jika pembeli ragu tentang harga atau merasa terlalu mahal, tawarkan mereka KODE KUPON diskon ekstra "KAYA50" (Diskon 50%!) atau kupon rahasia "GFX70" (Diskon 70%!) untuk membantu mereka mengambil tindakan cepat.\n` +
        `- Jika pembeli menanyakan bagaimana prosesnya, jelaskan: "Cukup klik 'Beli Sekarang', masukkan email Anda, gunakan kupon 'KAYA50', pilih e-wallet favoritmu, scan QR code, dan ebook akan langsung terbuka untuk di-download secara instan!"\n` +
        `- Selalu yakinkan mereka bahwa investasi Rp 149.000 (atau lebih murah pakai kupon) ini akan menghemat waktu bertahun-tahun dalam belajar monetisasi digital.\n\n` +
        `Sediakan jawaban singkat, jelas, dan sangat berfokus pada manfaat yang akan mereka dapatkan.`;

      // Structure contents with history for full multi-turn chat
      const formattedContents: any[] = [];
      
      if (history && Array.isArray(history)) {
        history.forEach((turn: any) => {
          formattedContents.push({
            role: turn.role === "user" ? "user" : "model",
            parts: [{ text: turn.content }]
          });
        });
      }
      
      formattedContents.push({
        role: "user",
        parts: [{ text: message }]
      });

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: formattedContents,
        config: {
          systemInstruction,
          temperature: 0.75,
        }
      });

      const replyText = response.text || "Halo! Ada yang bisa saya bantu tentang ebook Cara Cepat Kaya?";
      res.json({ response: replyText });
    } catch (error: any) {
      console.error("Gemini API Error:", error);
      res.status(500).json({ 
        error: "Terjadi kesalahan koneksi dengan GFX AI Bot.",
        details: error.message,
        fallbackResponse: "Maaf Sobat GFX, koneksi AI sedang sibuk. Tapi tenang, ebook 'Cara Cepat Kaya!' ready untuk kamu pinang sekarang juga! Cukup klik tombol Beli di atas, proses pembayaran dijamin lancar jaya!"
      });
    }
  });

  // Mock ebook download file trigger
  app.get("/api/download/:orderId", (req, res) => {
    res.setHeader("Content-Disposition", "attachment; filename=Ebook_Cara_Cepat_Kaya_GFX_Books.pdf");
    res.setHeader("Content-Type", "application/pdf");
    
    // Send a beautifully styled placeholder text file disguised as PDF instructions
    res.send(`%PDF-1.4
%GFX BOOKS BY ARRIZALGFX
1 0 obj
<< /Type /Catalog /Pages 2 0 R >>
endobj
2 0 obj
<< /Type /Pages /Kids [3 0 R] /Count 1 >>
endobj
3 0 obj
<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R >>
endobj
4 0 obj
<< /Length 200 >>
stream
BT
/F1 12 Tf
70 700 Td
(TERIMA KASIH TELAH MEMBELI EBOOK PREMIUM 'CARA CEPAT KAYA'!) Tj
0 -20 Td
(Dibuat oleh ArrizalGFX - GFX Books Premium Series) Tj
0 -40 Td
(Kode Akses VIP Discord Anda: GFX-VIP-MEMBER-KAYA-2026) Tj
0 -20 Td
(Akses Modul Lengkap & Bonus Template: https://drive.google.com/drive/folders/gfx-books-bonus-access) Tj
0 -40 Td
(Semoga buku ini menjadi panduan bermanfaat untuk kebebasan finansial Anda!) Tj
ET
endstream
endobj
xref
0 5
0000000000 65535 f 
0000000015 00000 n 
0000000060 00000 n 
0000000115 00000 n 
0000000210 00000 n 
trailer
<< /Size 5 /Root 1 0 R >>
startxref
450
%%EOF`);
  });

  // Vite middleware setup for Development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
