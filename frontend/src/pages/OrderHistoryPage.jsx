import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Package,
  MapPin,
  CreditCard,
  RefreshCw,
  ShoppingBag,
  CheckCircle2,
  Search,
  Truck,
  ChevronDown
} from 'lucide-react';

const PAGE_SIZE = 10;

const STATUS_BADGE = {
  paid_simulated: { label: 'Paid (Simulasi)', style: 'bg-emerald-900/60 text-emerald-200 border-emerald-400/30' },
  paid: { label: 'Paid', style: 'bg-emerald-900/60 text-emerald-200 border-emerald-400/30' },
  pending: { label: 'Menunggu Pembayaran', style: 'bg-amber-900/60 text-amber-200 border-amber-400/30' },
  processing: { label: 'Diproses', style: 'bg-sky-900/60 text-sky-200 border-sky-400/30' },
  shipped: { label: 'Dikirim', style: 'bg-indigo-900/60 text-indigo-200 border-indigo-400/30' },
  completed: { label: 'Pesanan Diterima', style: 'bg-emerald-950/80 text-emerald-300 border-emerald-400/40' },
  cancelled: { label: 'Dibatalkan', style: 'bg-red-950/70 text-red-200 border-red-400/30' }
};

const TRACKING_STEPS = [
  { key: 'paid', label: 'Dibayar', desc: 'Pembayaran tercatat' },
  { key: 'processing', label: 'Diproses', desc: 'Penyiapan & pengemasan' },
  { key: 'shipped', label: 'Dikirim', desc: 'Dalam pengiriman kurir' },
  { key: 'completed', label: 'Diterima', desc: 'Diterima pembeli' }
];

const FILTER_TABS = [
  { id: 'all', label: 'Semua' },
  { id: 'pending', label: 'Menunggu Bayar' },
  { id: 'active', label: 'Diproses & Dikirim' },
  { id: 'completed', label: 'Diterima' }
];

const getStepIndex = (status) => {
  if (status === 'pending' || status === 'cancelled') return -1;
  if (status === 'paid_simulated' || status === 'paid') return 0;
  if (status === 'processing') return 1;
  if (status === 'shipped') return 2;
  if (status === 'completed') return 3;
  return 0;
};

export default function OrderHistoryPage({
  orders = [],
  onSyncOrders,
  onMarkReceived,
  onPayPendingOrder,
  formatIDR,
  onGoToShop,
  onBack
}) {
  const [isSyncing, setIsSyncing] = useState(false);
  const [activeTab, setActiveTab] = useState('all');
  const [query, setQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [expandedCodes, setExpandedCodes] = useState(() =>
    orders[0]?.order_code ? [orders[0].order_code] : []
  );

  useEffect(() => {
    if (orders.length > 0 && expandedCodes.length === 0) {
      const firstKey = orders[0].order_code || String(orders[0].id || 0);
      setExpandedCodes([firstKey]);
    }
  }, [orders]);

  useEffect(() => {
    setCurrentPage(1);
  }, [activeTab, query, orders.length]);

  useEffect(() => {
    if (onSyncOrders) {
      setIsSyncing(true);
      Promise.resolve(onSyncOrders()).finally(() => setIsSyncing(false));
    }
  }, []);

  const toggleExpand = (key) => {
    setExpandedCodes((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key]
    );
  };

  const formatMoney = (val) =>
    formatIDR
      ? formatIDR(val)
      : new Intl.NumberFormat('id-ID', {
          style: 'currency',
          currency: 'IDR',
          maximumFractionDigits: 0
        }).format(val || 0);

  const formatDate = (dateStr) => {
    if (!dateStr) return '-';
    const d = new Date(dateStr);
    if (Number.isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleManualRefresh = async () => {
    if (!onSyncOrders) return;
    setIsSyncing(true);
    try {
      await onSyncOrders();
    } finally {
      setIsSyncing(false);
    }
  };

  const filteredOrders = orders.filter((order) => {
    const matchesTab =
      activeTab === 'all' ||
      (activeTab === 'pending' && order.status === 'pending') ||
      (activeTab === 'active' && ['paid_simulated', 'paid', 'processing', 'shipped'].includes(order.status)) ||
      (activeTab === 'completed' && order.status === 'completed');

    if (!matchesTab) return false;

    if (!query.trim()) return true;
    const q = query.toLowerCase();
    const matchCode = (order.order_code || '').toLowerCase().includes(q);
    const matchRecipient = (order.customer_name || '').toLowerCase().includes(q);
    const matchItem = (order.items || []).some((it) =>
      (it.name || it.product_name || '').toLowerCase().includes(q)
    );
    return matchCode || matchRecipient || matchItem;
  });

  const totalPages = Math.max(1, Math.ceil(filteredOrders.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * PAGE_SIZE;
  const paginatedOrders = filteredOrders.slice(startIndex, startIndex + PAGE_SIZE);

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8 text-left">
      {/* Top Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#FEEDD3]/15 pb-6">
        <div className="space-y-1.5">
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="cursor-pointer inline-flex items-center space-x-1.5 text-xs text-[#FEEDD3]/75 hover:text-white transition-colors mb-1"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Kembali ke Beranda</span>
            </button>
          )}
          <div className="flex items-center space-x-3">
            <div className="w-11 h-11 rounded-2xl bg-[#2B0009] border border-[#FEEDD3]/25 flex items-center justify-center">
              <Package className="w-5 h-5 text-[#FEEDD3]" />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#FEEDD3]/65 font-bold">
                she~eo Order Tracking & Shipping
              </p>
              <h1 className="font-serif text-2xl sm:text-3xl font-normal text-[#FEEDD3]">
                Riwayat Pesanan & Pengiriman ({orders.length})
              </h1>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-2.5">
          {onSyncOrders && (
            <button
              type="button"
              onClick={handleManualRefresh}
              disabled={isSyncing}
              className="cursor-pointer inline-flex items-center space-x-2 bg-[#2B0009] hover:bg-[#FEEDD3] text-[#FEEDD3] hover:text-[#3E000D] border border-[#FEEDD3]/25 px-4 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-colors"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
              <span>Sinkronkan</span>
            </button>
          )}
          {onGoToShop && (
            <button
              type="button"
              onClick={onGoToShop}
              className="cursor-pointer inline-flex items-center space-x-2 bg-[#FEEDD3] hover:bg-white text-[#3E000D] px-4 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition shadow"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Belanja Lagi</span>
            </button>
          )}
        </div>
      </div>

      {/* Filter Tabs & Search */}
      {orders.length > 0 && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {FILTER_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`cursor-pointer px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider border transition ${
                  activeTab === tab.id
                    ? 'bg-[#FEEDD3] text-[#3E000D] border-[#FEEDD3]'
                    : 'bg-[#2B0009] text-[#FEEDD3]/80 border-[#FEEDD3]/20 hover:border-[#FEEDD3]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari kode SHE-... atau produk..."
              className="w-full bg-[#2B0009] text-xs text-[#FEEDD3] rounded-full pl-9 pr-4 py-2.5 border border-[#FEEDD3]/20 focus:border-[#FEEDD3] outline-none placeholder-[#FEEDD3]/40"
            />
            <Search className="w-3.5 h-3.5 text-[#FEEDD3]/60 absolute left-3.5 top-3" />
          </div>
        </div>
      )}

      {/* Orders Accordion List */}
      {filteredOrders.length === 0 ? (
        <div className="bg-[#2B0009] border border-[#FEEDD3]/15 rounded-3xl p-12 text-center space-y-4">
          <Package className="w-11 h-11 mx-auto text-[#FEEDD3]/50" />
          <div className="space-y-1">
            <p className="font-serif text-xl text-[#FEEDD3]">
              {orders.length === 0 ? 'Belum ada riwayat pesanan' : 'Tidak ada pesanan yang cocok'}
            </p>
            <p className="text-xs text-[#FEEDD3]/70 max-w-md mx-auto">
              {orders.length === 0
                ? 'Pesanan yang Anda buat melalui halaman koleksi, Mix & Match, atau checkout akan tampil lengkap beserta status pengirimannya di sini.'
                : 'Coba ubah tab filter status atau kata kunci pencarian Anda.'}
            </p>
          </div>
          {orders.length === 0 && onGoToShop && (
            <button
              type="button"
              onClick={onGoToShop}
              className="cursor-pointer inline-flex items-center space-x-2 bg-[#FEEDD3] text-[#3E000D] px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-white transition"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Jelajahi Koleksi</span>
            </button>
          )}
        </div>
      ) : (
        <>
          <div className="space-y-4">
            {paginatedOrders.map((order, index) => {
              const orderKey = order.order_code || String(order.id || startIndex + index);
              const isExpanded = expandedCodes.includes(orderKey);
              const badge = STATUS_BADGE[order.status] || {
                label: order.status || 'Diproses',
                style: 'bg-[#FEEDD3]/15 text-[#FEEDD3] border-[#FEEDD3]/30'
              };
              const activeStepIdx = getStepIndex(order.status);
              const canConfirmReceived =
                onMarkReceived && ['paid_simulated', 'paid', 'processing', 'shipped'].includes(order.status);
              const totalQty = (order.items || []).reduce((s, i) => s + (i.quantity || 1), 0);
              const firstItemName = order.items?.[0]?.name || order.items?.[0]?.product_name;

              return (
                <div
                  key={orderKey}
                  className="bg-[#2B0009] border border-[#FEEDD3]/20 rounded-3xl p-4 sm:p-5 shadow-xl transition"
                >
                  {/* Accordion Header (Ringkas saat tertutup) */}
                  <button
                    type="button"
                    onClick={() => toggleExpand(orderKey)}
                    className="cursor-pointer w-full flex flex-wrap items-center justify-between gap-3 text-left"
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-sm sm:text-base font-bold text-[#FEEDD3]">
                          {order.order_code || `SHE-${startIndex + index + 1}`}
                        </span>
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider px-3 py-0.5 rounded-full border ${badge.style}`}
                        >
                          {badge.label}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#FEEDD3]/65 truncate">
                        {formatDate(order.created_at)}
                        {firstItemName
                          ? ` • ${firstItemName}${totalQty > 1 ? ` (+${totalQty - 1} item)` : ''}`
                          : ` • ${totalQty} item`}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 sm:gap-4 shrink-0">
                      <div className="text-right">
                        <span className="text-[10px] uppercase tracking-wider text-[#FEEDD3]/60 block">
                          Total Pembayaran
                        </span>
                        <span className="text-sm sm:text-base font-extrabold text-[#FEEDD3]">
                          {formatMoney(order.total_amount)}
                        </span>
                      </div>
                      <div className="w-8 h-8 rounded-full bg-[#3E000D] border border-[#FEEDD3]/15 flex items-center justify-center">
                        <ChevronDown
                          className={`w-4 h-4 text-[#FEEDD3] transition-transform duration-200 ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                        />
                      </div>
                    </div>
                  </button>

                  {/* Accordion Body (Detail saat dibuka) */}
                  {isExpanded && (
                    <div className="mt-5 pt-5 border-t border-[#FEEDD3]/15 space-y-5">
                      {/* Tracking Stepper */}
                      {order.status !== 'pending' && order.status !== 'cancelled' && (
                        <div className="bg-[#3E000D]/70 border border-[#FEEDD3]/15 rounded-2xl p-4 space-y-3">
                          <div className="flex items-center space-x-2 text-[11px] font-bold uppercase tracking-wider text-[#FEEDD3]/80">
                            <Truck className="w-4 h-4 text-[#FEEDD3]" />
                            <span>Status Tracking Paket</span>
                          </div>

                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                            {TRACKING_STEPS.map((step, idx) => {
                              const isReached = idx <= activeStepIdx;
                              return (
                                <div
                                  key={step.key}
                                  className={`rounded-xl p-2.5 border transition ${
                                    isReached
                                      ? 'bg-[#2B0009] border-[#FEEDD3]/40'
                                      : 'bg-[#2B0009]/40 border-[#FEEDD3]/10 opacity-55'
                                  }`}
                                >
                                  <div
                                    className={`h-1.5 rounded-full mb-2 ${
                                      isReached ? 'bg-[#FEEDD3]' : 'bg-[#FEEDD3]/15'
                                    }`}
                                  />
                                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#FEEDD3]">
                                    {step.label}
                                  </p>
                                  <p className="text-[10px] text-[#FEEDD3]/65 mt-0.5">{step.desc}</p>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* Grid Utama: Produk Dipesan + Informasi Pengiriman & Pembayaran */}
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                        {order.items?.length > 0 && (
                          <div className="lg:col-span-7 bg-[#3E000D]/55 rounded-2xl p-4 space-y-3 border border-[#FEEDD3]/10">
                            <p className="text-[10px] font-bold uppercase tracking-wider text-[#FEEDD3]/65 border-b border-[#FEEDD3]/10 pb-2">
                              Produk Dipesan ({totalQty} item)
                            </p>
                            <div className="space-y-2.5">
                              {order.items.map((item, idx) => (
                                <div
                                  key={item.id || `${item.product_id || 'item'}-${idx}`}
                                  className="flex items-center justify-between gap-3 text-xs"
                                >
                                  <div>
                                    <p className="font-bold text-[#FEEDD3]">{item.name || item.product_name}</p>
                                    <p className="text-[11px] text-[#FEEDD3]/65">
                                      {item.color} • Ukuran {item.size} × {item.quantity}
                                    </p>
                                  </div>
                                  <span className="font-semibold text-[#FEEDD3] shrink-0">
                                    {formatMoney((item.price || 0) * (item.quantity || 1))}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        <div className="lg:col-span-5 bg-[#3E000D]/55 rounded-2xl p-4 space-y-3.5 border border-[#FEEDD3]/10 text-xs">
                          <div className="flex items-start space-x-2.5">
                            <MapPin className="w-4 h-4 text-[#FEEDD3]/75 shrink-0 mt-0.5" />
                            <div className="space-y-0.5">
                              <p className="text-[10px] uppercase tracking-wider text-[#FEEDD3]/60 font-bold">
                                Informasi Pengiriman
                              </p>
                              <p className="font-bold text-[#FEEDD3]">
                                {order.customer_name} • {order.customer_phone}
                              </p>
                              <p className="text-[11px] text-[#FEEDD3]/80 leading-relaxed">
                                {order.shipping_address}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-start space-x-2.5 pt-2.5 border-t border-[#FEEDD3]/10">
                            <CreditCard className="w-4 h-4 text-[#FEEDD3]/75 shrink-0 mt-0.5" />
                            <div className="space-y-0.5">
                              <p className="text-[10px] uppercase tracking-wider text-[#FEEDD3]/60 font-bold">
                                Metode Pembayaran & Catatan
                              </p>
                              <p className="font-semibold text-[#FEEDD3]">{order.payment_method || '-'}</p>
                              <p className="text-[11px] text-[#FEEDD3]/70">
                                Catatan: {order.notes ? order.notes : 'Tidak Ada'}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Tombol Aksi */}
                      <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2">
                        {order.status === 'pending' && onPayPendingOrder && (
                          <button
                            type="button"
                            onClick={() => onPayPendingOrder(order)}
                            className="cursor-pointer inline-flex items-center space-x-1.5 bg-[#FEEDD3] hover:bg-white text-[#3E000D] px-4 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition shadow"
                          >
                            <span>Bayar Sekarang</span>
                          </button>
                        )}

                        {canConfirmReceived && (
                          <button
                            type="button"
                            onClick={() => onMarkReceived(order)}
                            className="cursor-pointer inline-flex items-center space-x-1.5 bg-[#FEEDD3] hover:bg-white text-[#3E000D] px-4 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition shadow"
                          >
                            <CheckCircle2 className="w-4 h-4" />
                            <span>Pesanan Diterima</span>
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#FEEDD3]/15 text-xs">
              <span className="text-[#FEEDD3]/70">
                Menampilkan {startIndex + 1}–{Math.min(startIndex + PAGE_SIZE, filteredOrders.length)} dari{' '}
                {filteredOrders.length} pesanan
              </span>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={safePage === 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  className="cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed px-3 py-1.5 rounded-full bg-[#2B0009] border border-[#FEEDD3]/20 text-[#FEEDD3] hover:border-[#FEEDD3] font-bold"
                >
                  Prev
                </button>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                  <button
                    key={pageNum}
                    type="button"
                    onClick={() => setCurrentPage(pageNum)}
                    className={`cursor-pointer w-8 h-8 rounded-full font-bold border transition ${
                      safePage === pageNum
                        ? 'bg-[#FEEDD3] text-[#3E000D] border-[#FEEDD3]'
                        : 'bg-[#2B0009] text-[#FEEDD3]/80 border-[#FEEDD3]/20 hover:border-[#FEEDD3]'
                    }`}
                  >
                    {pageNum}
                  </button>
                ))}

                <button
                  type="button"
                  disabled={safePage === totalPages}
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  className="cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed px-3 py-1.5 rounded-full bg-[#2B0009] border border-[#FEEDD3]/20 text-[#FEEDD3] hover:border-[#FEEDD3] font-bold"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </section>
  );
}