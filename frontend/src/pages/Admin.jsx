import React, { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { toast } from "sonner";
import { RefreshCw, ArrowLeft, Phone, Calendar, MapPin } from "lucide-react";
import { ADMIN } from "@/constants/testIds";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const STATUSES = ["new", "contacted", "confirmed", "completed", "cancelled"];

const statusColor = {
  new: "text-[#EDC64B] border-[#D4AF37]/50 bg-[#D4AF37]/10",
  contacted: "text-[#A3B1A7] border-[#23392A] bg-[#112116]",
  confirmed: "text-[#6FD49A] border-[#3A6B4B] bg-[#3A6B4B]/15",
  completed: "text-[#FDFBF7] border-[#3A6B4B] bg-[#0d1a11]",
  cancelled: "text-[#E37070] border-[#8B0000] bg-[#8B0000]/15",
};

export default function Admin() {
  const [orders, setOrders] = useState([]);
  const [stats, setStats] = useState({ total_orders: 0, new_orders: 0, completed_orders: 0, total_plates: 0 });
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  const fetchAll = useCallback(async () => {
    setLoading(true);
    try {
      const [o, s] = await Promise.all([
        axios.get(`${API}/orders`),
        axios.get(`${API}/stats`),
      ]);
      setOrders(o.data);
      setStats(s.data);
    } catch {
      toast.error("Could not load orders");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  const updateStatus = async (id, status) => {
    try {
      await axios.patch(`${API}/orders/${id}`, { status });
      toast.success(`Marked as ${status}`);
      fetchAll();
    } catch {
      toast.error("Update failed");
    }
  };

  const filtered = filter === "all" ? orders : orders.filter((o) => o.status === filter);

  return (
    <div data-testid={ADMIN.page} className="min-h-screen bg-[#0A130D] text-[#FDFBF7]">
      <header className="border-b border-[#23392A] px-6 lg:px-12 py-6 sticky top-0 z-30 bg-[#0A130D]/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link to="/" className="text-[#A3B1A7] hover:text-[#D4AF37] flex items-center gap-2 text-xs uppercase tracking-[0.25em]">
              <ArrowLeft size={14} /> Back
            </Link>
            <div className="h-6 w-px bg-[#23392A]" />
            <div>
              <p className="text-[10px] uppercase tracking-[0.4em] text-[#D4AF37]">Kitchen Dashboard</p>
              <h1 className="font-display text-2xl text-[#FDFBF7]">Roshan Dum Biryani • Orders</h1>
            </div>
          </div>
          <button
            onClick={fetchAll}
            data-testid={ADMIN.refresh}
            className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] border border-[#23392A] hover:border-[#D4AF37] text-[#A3B1A7] hover:text-[#D4AF37] px-4 py-2 transition-colors"
          >
            <RefreshCw size={14} className={loading ? "animate-spin" : ""} /> Refresh
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 lg:px-12 py-10">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          <Stat testId={ADMIN.statTotal} label="Total Orders" value={stats.total_orders} />
          <Stat testId={ADMIN.statNew} label="New / Pending" value={stats.new_orders} accent />
          <Stat testId={ADMIN.statCompleted} label="Completed" value={stats.completed_orders} />
          <Stat testId={ADMIN.statPlates} label="Total Plates" value={stats.total_plates} />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-6">
          {["all", ...STATUSES].map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`text-[10px] uppercase tracking-[0.3em] px-4 py-2 border transition-colors ${
                filter === s
                  ? "bg-[#D4AF37] text-[#0A130D] border-[#D4AF37]"
                  : "border-[#23392A] text-[#A3B1A7] hover:border-[#D4AF37]/50 hover:text-[#D4AF37]"
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        {/* Orders */}
        {filtered.length === 0 ? (
          <div
            data-testid={ADMIN.emptyState}
            className="border border-dashed border-[#23392A] py-20 text-center"
          >
            <p className="font-display text-3xl text-[#A3B1A7] mb-2">No orders yet</p>
            <p className="text-sm text-[#A3B1A7]/70">New order requests will appear here in real time.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((o) => (
              <article
                key={o.id}
                data-testid={ADMIN.row(o.id)}
                className="grid lg:grid-cols-12 gap-6 p-6 bg-[#112116] border border-[#23392A] hover:border-[#D4AF37]/40 transition-colors"
              >
                <div className="lg:col-span-3">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-[#A3B1A7] mb-1">Customer</p>
                  <p className="font-display text-2xl text-[#FDFBF7] leading-tight">{o.customer_name}</p>
                  <a href={`tel:${o.phone}`} className="text-sm text-[#D4AF37] hover:text-[#EDC64B] flex items-center gap-1 mt-1">
                    <Phone size={12} /> {o.phone}
                  </a>
                </div>

                <div className="lg:col-span-3">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-[#A3B1A7] mb-1">Order</p>
                  <p className="font-body text-base text-[#FDFBF7]">{o.item}</p>
                  <p className="font-display text-3xl text-gold-gradient leading-none mt-1">
                    {o.plates} <span className="text-sm text-[#A3B1A7] tracking-normal">plates</span>
                  </p>
                </div>

                <div className="lg:col-span-3">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-[#A3B1A7] mb-1">Delivery</p>
                  <p className="text-sm text-[#FDFBF7] flex items-center gap-1.5">
                    <Calendar size={12} className="text-[#D4AF37]" /> {o.delivery_date} • {o.delivery_time}
                  </p>
                  <p className="text-xs text-[#A3B1A7] mt-1 flex items-start gap-1.5">
                    <MapPin size={12} className="text-[#D4AF37] mt-0.5 flex-shrink-0" />
                    <span className="line-clamp-2">{o.address}</span>
                  </p>
                  {o.notes && (
                    <p className="text-xs text-[#A3B1A7] italic mt-1.5 line-clamp-2">&ldquo;{o.notes}&rdquo;</p>
                  )}
                </div>

                <div className="lg:col-span-3 flex flex-col items-stretch gap-2">
                  <span className={`text-[10px] uppercase tracking-[0.3em] px-3 py-1.5 border self-start ${statusColor[o.status]}`}>
                    {o.status}
                  </span>
                  <select
                    value={o.status}
                    onChange={(e) => updateStatus(o.id, e.target.value)}
                    data-testid={ADMIN.statusSelect(o.id)}
                    className="bg-transparent border border-[#23392A] focus:border-[#D4AF37] text-xs uppercase tracking-[0.25em] text-[#FDFBF7] py-2 px-3 focus:outline-none cursor-pointer"
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s} className="bg-[#0A130D]">
                        {s}
                      </option>
                    ))}
                  </select>
                  <p className="text-[10px] uppercase tracking-[0.25em] text-[#A3B1A7]/60 mt-auto">
                    Placed {new Date(o.created_at).toLocaleString()}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

const Stat = ({ label, value, accent, testId }) => (
  <div
    data-testid={testId}
    className={`p-6 border ${
      accent ? "border-[#D4AF37]/50 bg-[#D4AF37]/5" : "border-[#23392A] bg-[#112116]"
    }`}
  >
    <p className="text-[10px] uppercase tracking-[0.3em] text-[#A3B1A7] mb-2">{label}</p>
    <p className="font-display text-4xl text-gold-gradient">{value}</p>
  </div>
);
