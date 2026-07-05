import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from "recharts";
import { TrendingUp, Users, DollarSign, ShoppingCart, Percent, RefreshCw, Plus, Zap, AlertCircle } from "lucide-react";
import { AnalyticsData, Order } from "../types";

export default function Dashboard() {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [autoSimulation, setAutoSimulation] = useState(true);

  // Fetch real-time state from server API
  const fetchStats = async () => {
    try {
      const response = await fetch("/api/analytics");
      const json = await response.json();
      setData(json);
    } catch (err) {
      console.error("Failed fetching analytics from server", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
    
    // Poll stats from backend every 5 seconds to get live updates
    const interval = setInterval(fetchStats, 5000);
    return () => clearInterval(interval);
  }, []);

  // Format IDR money
  const formatIDR = (num: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0
    }).format(num);
  };

  // Prepare chart data based on recent orders
  const getChartData = () => {
    if (!data || !data.orders || data.orders.length === 0) return [];
    
    // Create map of last 7 days or simply a sliding window of historical orders
    // For this simulation, we'll map recent transaction indexes to sequential points to show dynamic flow
    const chartPoints = [...data.orders]
      .reverse()
      .slice(-10) // last 10 transactions
      .map((order, idx) => {
        const timeStr = new Date(order.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        return {
          name: timeStr,
          Revenue: order.price,
          TotalSales: idx + 1
        };
      });
      
    return chartPoints;
  };

  // Prepare coupon data for Recharts bar chart
  const getCouponData = () => {
    if (!data || !data.couponUsage) return [];
    return Object.entries(data.couponUsage).map(([name, count]) => ({
      name,
      Usage: count
    }));
  };

  const simulateVisitor = async () => {
    // Local simulation trigger can also update stats
    if (!data) return;
    setData((prev) => {
      if (!prev) return prev;
      const updatedVis = prev.visitors + 1;
      const updatedConv = Number(((prev.salesCount / updatedVis) * 100).toFixed(2));
      return {
        ...prev,
        visitors: updatedVis,
        conversionRate: updatedConv
      };
    });
  };

  const simulateSale = async () => {
    if (!data) return;
    setLoading(true);
    
    try {
      // Prompt a new custom simulated transaction
      const names = ["Andi", "Taufik", "Siska", "Bambang", "Wulandari", "Farhan", "Rizky", "Mega", "Yosef"];
      const domains = ["gmail.com", "yahoo.com", "co.id", "outlook.com"];
      const paymentMethods = ["GoPay", "OVO", "DANA", "QRIS", "LinkAja"];
      const coupons = ["KAYA50", "GFX70", "MERDEKA", "NONE"];
      
      const randName = names[Math.floor(Math.random() * names.length)];
      const randEmail = `${randName.toLowerCase()}.${Math.floor(Math.random() * 99)}@${domains[Math.floor(Math.random() * domains.length)]}`;
      const chosenMethod = paymentMethods[Math.floor(Math.random() * paymentMethods.length)];
      const chosenCoupon = coupons[Math.floor(Math.random() * coupons.length)];
      
      let price = 298000;
      if (chosenCoupon === "KAYA50") price = 149000;
      else if (chosenCoupon === "GFX70") price = 89400;
      else if (chosenCoupon === "MERDEKA") price = 273000;

      const orderPayload = {
        id: `GFX-${Math.floor(1000 + Math.random() * 9000)}`,
        email: randEmail,
        product: "Ebook Cara Cepat Kaya!",
        price,
        status: "completed",
        timestamp: new Date().toISOString(),
        method: chosenMethod,
        coupon: chosenCoupon
      };

      // Confirm with server
      const response = await fetch("/api/order/confirm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ order: orderPayload })
      });

      const resJson = await response.json();
      if (resJson.success) {
        fetchStats();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (!data) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-3 text-white/40 font-sans">
        <RefreshCw className="w-8 h-8 animate-spin text-yellow-500" />
        <span>Menghubungkan ke server analitik real-time...</span>
      </div>
    );
  }

  const chartData = getChartData();
  const couponData = getCouponData();

  return (
    <div className="space-y-8 font-sans">
      
      {/* Simulation Bar Header */}
      <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="text-left space-y-0.5">
          <h4 className="text-sm font-bold text-white/80 flex items-center gap-2">
            <Zap className="w-4 h-4 text-yellow-500" /> Kontrol Panel Simulasi Penjualan
          </h4>
          <p className="text-xs text-white/40 font-light">Anda dapat memicu kunjungan atau pembelian palsu untuk menguji grafik & alur notifikasi instan.</p>
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <button
            onClick={simulateVisitor}
            className="flex-1 sm:flex-none px-4 py-2 bg-white/5 border border-white/10 hover:border-white/20 text-white/80 hover:text-white rounded-xl text-xs font-semibold cursor-pointer transition-all"
          >
            + Pengunjung Baru
          </button>
          <button
            onClick={simulateSale}
            className="flex-1 sm:flex-none px-4 py-2 bg-yellow-500 hover:bg-yellow-400 text-black font-black rounded-xl text-xs cursor-pointer transition-all flex items-center justify-center gap-1.5 uppercase tracking-wider"
          >
            <Plus className="w-3.5 h-3.5" /> Simulasikan Order
          </button>
        </div>
      </div>

      {/* Main Metric Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        
        {/* Metric 1: Total Revenue */}
        <div className="p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md text-left flex items-start justify-between">
          <div className="space-y-1">
            <p className="text-xs text-white/40 font-mono uppercase tracking-wider font-semibold">Total Pendapatan</p>
            <h3 className="text-lg md:text-2xl font-black text-white font-mono">{formatIDR(data.revenue)}</h3>
            <p className="text-[10px] text-emerald-400 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> +18.4% bulan ini
            </p>
          </div>
          <div className="p-3 bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 rounded-xl">
            <DollarSign className="w-5 h-5" />
          </div>
        </div>

        {/* Metric 2: Completed Orders */}
        <div className="p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md text-left flex items-start justify-between">
          <div className="space-y-1">
            <p className="text-xs text-white/40 font-mono uppercase tracking-wider font-semibold">Volume Penjualan</p>
            <h3 className="text-lg md:text-2xl font-black text-white font-mono">{data.salesCount} Ebook</h3>
            <p className="text-[10px] text-emerald-400 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> +12.3% hari ini
            </p>
          </div>
          <div className="p-3 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 rounded-xl">
            <ShoppingCart className="w-5 h-5" />
          </div>
        </div>

        {/* Metric 3: Conversion Rate */}
        <div className="p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md text-left flex items-start justify-between">
          <div className="space-y-1">
            <p className="text-xs text-white/40 font-mono uppercase tracking-wider font-semibold">Rasio Konversi</p>
            <h3 className="text-lg md:text-2xl font-black text-white font-mono">{data.conversionRate}%</h3>
            <p className="text-[10px] text-yellow-500 flex items-center gap-1">
              • Target Industri: 2.0%
            </p>
          </div>
          <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl">
            <Percent className="w-5 h-5" />
          </div>
        </div>

        {/* Metric 4: Live Traffic */}
        <div className="p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md text-left flex items-start justify-between">
          <div className="space-y-1">
            <p className="text-xs text-white/40 font-mono uppercase tracking-wider font-semibold">Total Kunjungan</p>
            <h3 className="text-lg md:text-2xl font-black text-white font-mono">{data.visitors} Sesi</h3>
            <p className="text-[10px] text-yellow-500 flex items-center gap-1 animate-pulse font-mono font-medium">
              ● Live monitoring aktif
            </p>
          </div>
          <div className="p-3 bg-white/5 border border-white/10 text-white/80 rounded-xl">
            <Users className="w-5 h-5" />
          </div>
        </div>

      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Revenue Area Chart */}
        <div className="p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md lg:col-span-8 space-y-4">
          <div className="flex justify-between items-center">
            <h4 className="text-sm font-bold text-white/80">Tren Pendapatan (Real-Time)</h4>
            <span className="text-[10px] text-white/40 font-mono uppercase">10 Transaksi Terakhir</span>
          </div>
          
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#eab308" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#eab308" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.05)" />
                <XAxis dataKey="name" stroke="rgba(255, 255, 255, 0.3)" fontSize={10} tickLine={false} />
                <YAxis stroke="rgba(255, 255, 255, 0.3)" fontSize={10} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: "#0a0a0a", borderColor: "rgba(255, 255, 255, 0.1)", borderRadius: "12px" }}
                  labelStyle={{ color: "rgba(255, 255, 255, 0.6)", fontSize: "11px", fontWeight: "bold" }}
                  itemStyle={{ color: "#eab308", fontSize: "12px" }}
                />
                <Area type="monotone" dataKey="Revenue" stroke="#eab308" strokeWidth={2} fillOpacity={1} fill="url(#colorRevenue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Coupon Usage Bar Chart */}
        <div className="p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md lg:col-span-4 space-y-4">
          <div className="flex justify-between items-center">
            <h4 className="text-sm font-bold text-white/80">Efektivitas Kupon Diskon</h4>
            <span className="text-[10px] text-white/40 font-mono">Jumlah Pemakaian</span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={couponData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.05)" />
                <XAxis dataKey="name" stroke="rgba(255, 255, 255, 0.3)" fontSize={10} tickLine={false} />
                <YAxis stroke="rgba(255, 255, 255, 0.3)" fontSize={10} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: "#0a0a0a", borderColor: "rgba(255, 255, 255, 0.1)", borderRadius: "12px" }}
                  itemStyle={{ color: "#eab308", fontSize: "12px" }}
                  labelStyle={{ color: "rgba(255, 255, 255, 0.6)", fontSize: "11px" }}
                />
                <Bar dataKey="Usage" fill="#eab308" radius={[4, 4, 0, 0]}>
                  {couponData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 0 ? "#eab308" : "#ca8a04"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Recent Orders List Table */}
      <div className="p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md space-y-4">
        <div className="flex justify-between items-center pb-2 border-b border-white/10">
          <h4 className="text-sm font-bold text-white/80">Arus Transaksi Terkini</h4>
          <span className="px-2.5 py-1 bg-yellow-500/10 border border-yellow-500/20 rounded-full text-[9px] text-yellow-500 font-mono font-bold animate-pulse">
            LIVE ORDER MONITOR
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-white/10 text-white/40 uppercase tracking-widest font-mono">
                <th className="py-3 px-4">Order ID</th>
                <th className="py-3 px-4">E-mail Pembeli</th>
                <th className="py-3 px-4">Metode</th>
                <th className="py-3 px-4">Kupon</th>
                <th className="py-3 px-4">Harga Final</th>
                <th className="py-3 px-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              <AnimatePresence>
                {data.orders.slice(0, 7).map((order) => (
                  <motion.tr
                    key={order.id}
                    initial={{ opacity: 0, bg: "rgba(234, 179, 8, 0.05)" }}
                    animate={{ opacity: 1, bg: "transparent" }}
                    transition={{ duration: 0.5 }}
                    className="text-white/80 hover:bg-white/5"
                  >
                    <td className="py-3.5 px-4 font-mono font-bold text-white">{order.id}</td>
                    <td className="py-3.5 px-4 font-medium truncate max-w-[140px] md:max-w-none">{order.email}</td>
                    <td className="py-3.5 px-4 text-white/60">{order.method}</td>
                    <td className="py-3.5 px-4">
                      {order.coupon !== "NONE" ? (
                        <span className="px-1.5 py-0.5 rounded bg-yellow-500/10 border border-yellow-500/20 text-[10px] text-yellow-500 font-mono font-semibold uppercase">
                          {order.coupon}
                        </span>
                      ) : (
                        <span className="text-white/20 font-mono">-</span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-yellow-500 font-semibold">{formatIDR(order.price)}</td>
                    <td className="py-3.5 px-4 text-right">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] text-emerald-400 font-medium">
                        ● {order.status === "completed" ? "Sukses" : "Pending"}
                      </span>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
