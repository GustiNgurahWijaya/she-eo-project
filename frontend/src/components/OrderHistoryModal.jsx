import React, { useEffect, useState } from 'react';
import { X, Package, MapPin, CreditCard, RefreshCw, ShoppingBag, CheckCircle2 } from 'lucide-react';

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
  { key: 'paid', label: 'Dibayar' },
  { key: 'processing', label: 'Diproses' },
  { key: 'shipped', label: 'Dikirim' },
  { key: 'completed', label: 'Diterima' }
];

const getStepIndex = (status) => {
  if (status === 'pending' || status === 'cancelled') return -1;
  if (status === 'paid_simulated' || status === 'paid') return 0;
  if (status === 'processing') return 1;
  if (status === 'shipped') return 2;
  if (status === 'completed') return 3;
  return 0;
};

export default function OrderHistoryModal({
  isOpen,
  onClose,
  orders = [],
  onSyncOrders,
  onMarkReceived,
  onPayPendingOrder,
  formatIDR,
  onGoToShop
}) {
  const [isSyncing, setIsSyncing] = useState(false);

  useEffect(() => {
    if (isOpen && onSyncOrders) {
      setIsSyncing(true);
      Promise.resolve(onSyncOrders()).finally(() => setIsSyncing(false));
    }
  }, [isOpen]);

  if (!isOpen) return null;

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

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm overflow-y-auto">
      <div className="bg-[#2B0009] text-[#FEEDD3] w-full max-w-3xl rounded-[32px] shadow-2xl border border-[#FEEDD3]/25 overflow-hidden my-8 text-left">
        {/* Header */}
        <div className="bg-[#3E000D] px-6 py-5 flex items-center justify-between border-b border-[#FEEDD3]/15">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-[#FEEDD3]/10 border border-[#FEEDD3]/20 flex items-center justify-center">
              <Package className="w-5 h-5 text-[#FEEDD3]" />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#FEEDD3]/65 font-bold">
                she~eo Member & Orders
              </p>
              <h2 className="font-serif text-xl sm:text-2xl font-normal text-[#FEEDD3]">
                Riwayat Pesanan ({orders.length})
              </h2>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            {onSyncOrders && (
              <button
                type="button"
                onClick={handleManualRefresh}
                disabled={isSyncing}
                title="Muat ulang riwayat"
                className="cursor-pointer w-9 h-9 rounded-full bg-[#FEEDD3]/10 hover:bg-[#FEEDD3] text-[#FEEDD3] hover:text-[#3E000D] flex items-center justify-center transition-colors"
              >
                <RefreshCw className={`w-4 h-4 ${isSyncing ? 'animate-spin' : ''}`} />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer w-9 h-9 rounded-full bg-[#FEEDD3]/10 hover:bg-[#FEEDD3] text-[#FEEDD3] hover:text-[#3E000D] flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 max-h-[75vh] overflow-y-auto space-y-4">
          {orders.length === 0 ? (
            <div className="bg-[#3E000D]/60 border border-[#FEEDD3]/15 rounded-3xl p-10 text-center space-y-4">
              <Package className="w-10 h-10 mx-auto text-[#FEEDD3]/50" />
              <div className="space-y-1">
                <p className="font-serif text-xl text-[#FEEDD3]">Belum ada riwayat pesanan</p>
                <p className="text-xs text-[#FEEDD3]/70 max-w-md mx-auto">
                  Pesanan yang Anda buat melalui halaman koleksi, Mix & Match, atau checkout akan muncul di sini.
                </p>
              </div>
              {onGoToShop && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onGoToShop();
                  }}
                  className="cursor-pointer inline-flex items-center space-x-2 bg-[#FEEDD3] text-[#3E000D] px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-white transition"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Jelajahi Koleksi</span>
                </button>
              )}
            </div>
          ) : (
            orders.map((order, index) => {
              const badge = STATUS_BADGE[order.status] || {
                label: order.status || 'Diproses',
                style: 'bg-[#FEEDD3]/15 text-[#FEEDD3] border-[#FEEDD3]/30'
              };
              const activeStepIdx = getStepIndex(order.status);
              const canConfirmReceived =
                onMarkReceived && ['paid_simulated', 'paid', 'processing', 'shipped'].includes(order.status);

              return (
                <div
                  key={order.id || order.order_code || index}
                  className="bg-[#3E000D]/75 border border-[#FEEDD3]/20 rounded-3xl p-5 space-y-4 shadow-lg"
                >
                  {/* Top Bar Order */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#FEEDD3]/10">
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-[#FEEDD3]/60">
                        Kode Pesanan
                      </p>
                      <p className="font-mono text-sm font-bold text-[#FEEDD3]">
                        {order.order_code || `SHE-${index + 1}`}
                      </p>
                      <p className="text-[11px] text-[#FEEDD3]/65">
                        {formatDate(order.created_at)}
                      </p>
                    </div>

                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border ${badge.style}`}
                    >
                      {badge.label}
                    </span>
                  </div>

                  {/* Mini Tracking Bar */}
                  {order.status !== 'pending' && order.status !== 'cancelled' && (
                    <div className="grid grid-cols-4 gap-1.5 bg-[#2B0009]/60 border border-[#FEEDD3]/10 rounded-2xl p-2.5">
                      {TRACKING_STEPS.map((step, idx) => {
                        const isReached = idx <= activeStepIdx;
                        return (
                          <div key={step.key} className="text-center space-y-1">
                            <div
                              className={`h-1.5 rounded-full transition-all ${
                                isReached ? 'bg-[#FEEDD3]' : 'bg-[#FEEDD3]/15'
                              }`}
                            />
                            <span
                              className={`text-[9px] uppercase tracking-wider font-bold block ${
                                isReached ? 'text-[#FEEDD3]' : 'text-[#FEEDD3]/40'
                              }`}
                            >
                              {step.label}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Items */}
                  {order.items?.length > 0 && (
                    <div className="bg-[#2B0009]/80 rounded-2xl p-3.5 space-y-2.5 border border-[#FEEDD3]/10">
                      {order.items.map((item, idx) => (
                        <div
                          key={item.id || `${item.product_id || 'item'}-${idx}`}
                          className="flex items-center justify-between gap-3 text-xs"
                        >
                          <div>
                            <p className="font-bold text-[#FEEDD3]">{item.name || item.product_name}</p>
                            <p className="text-[11px] text-[#FEEDD3]/65">
                              {item.color} • {item.size} × {item.quantity}
                            </p>
                          </div>
                          <span className="font-semibold text-[#FEEDD3] shrink-0">
                            {formatMoney((item.price || 0) * (item.quantity || 1))}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Shipping & Payment Info */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-[#2B0009]/50 rounded-2xl p-3.5 border border-[#FEEDD3]/10">
                    <div className="flex items-start space-x-2">
                      <MapPin className="w-4 h-4 text-[#FEEDD3]/70 shrink-0 mt-0.5" />
                      <div className="space-y-0.5">
                        <p className="text-[10px] uppercase tracking-wider text-[#FEEDD3]/60 font-bold">
                          Pengiriman
                        </p>
                        <p className="font-semibold text-[#FEEDD3]">
                          {order.customer_name} ({order.customer_phone})
                        </p>
                        <p className="text-[11px] text-[#FEEDD3]/75 leading-relaxed">
                          {order.shipping_address}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-2">
                      <CreditCard className="w-4 h-4 text-[#FEEDD3]/70 shrink-0 mt-0.5" />
                      <div className="space-y-0.5">
                        <p className="text-[10px] uppercase tracking-wider text-[#FEEDD3]/60 font-bold">
                          Pembayaran
                        </p>
                        <p className="font-semibold text-[#FEEDD3]">{order.payment_method || '-'}</p>
                        {order.notes && (
                          <p className="text-[11px] text-[#FEEDD3]/70">Catatan: {order.notes}</p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Total & Aksi */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#FEEDD3]/10">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-[#FEEDD3]/65 block">
                        Total Pembayaran
                      </span>
                      <span className="text-sm font-extrabold text-[#FEEDD3]">
                        {formatMoney(order.total_amount)}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      {order.status === 'pending' && onPayPendingOrder && (
                        <button
                          type="button"
                          onClick={() => onPayPendingOrder(order)}
                          className="cursor-pointer inline-flex items-center space-x-1.5 bg-[#FEEDD3] hover:bg-white text-[#3E000D] px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition shadow"
                        >
                          <span>Bayar Sekarang</span>
                        </button>
                      )}

                      {canConfirmReceived && (
                        <button
                          type="button"
                          onClick={() => onMarkReceived(order)}
                          className="cursor-pointer inline-flex items-center space-x-1.5 bg-[#FEEDD3] hover:bg-white text-[#3E000D] px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition shadow"
                        >
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Pesanan Diterima</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}