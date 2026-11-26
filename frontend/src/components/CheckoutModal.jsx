import React, { useState, useEffect } from 'react';
import { X, QrCode, Building2, CheckCircle2, ShieldCheck, Loader2, MapPin } from 'lucide-react';

const VA_BANKS = [
  { id: 'bca', name: 'BCA Virtual Account', code: '827708' },
  { id: 'mandiri', name: 'Mandiri Virtual Account', code: '88010' },
  { id: 'bni', name: 'BNI Virtual Account', code: '98810' },
  { id: 'bri', name: 'BRI Virtual Account', code: '26215' }
];

export default function CheckoutModal({
  isOpen,
  onClose,
  cartItems = [],
  cartTotal = 0,
  currentUser = null,
  formatIDR,
  onOrderSuccess,
  showToast
}) {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('va'); // 'va' | 'qris'
  const [selectedBank, setSelectedBank] = useState(VA_BANKS[0]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [completedOrder, setCompletedOrder] = useState(null);

  useEffect(() => {
    if (isOpen) {
      setCustomerName(currentUser?.name || '');
      setCustomerPhone(currentUser?.phone || '');
      setShippingAddress(currentUser?.address || '');
      setNotes('');
      setCompletedOrder(null);
    }
  }, [isOpen, currentUser]);

  if (!isOpen) return null;

  const formatMoney = (val) =>
    formatIDR
      ? formatIDR(val)
      : new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val);

  const handleSubmitOrder = async (e) => {
    e.preventDefault();

    if (!customerName.trim() || !customerPhone.trim() || !shippingAddress.trim()) {
      showToast?.('Mohon lengkapi nama, nomor WhatsApp/telepon, dan alamat pengiriman.');
      return;
    }

    if (cartItems.length === 0) {
      showToast?.('Tas belanja masih kosong.');
      return;
    }

    setIsSubmitting(true);

    const payload = {
      customer_name: customerName.trim(),
      customer_phone: customerPhone.trim(),
      shipping_address: shippingAddress.trim(),
      notes: notes.trim(),
      payment_method: paymentMethod === 'va' ? `VA_${selectedBank.id.toUpperCase()}` : 'QRIS_SIMULATED',
      total_amount: cartTotal,
      items: cartItems.map((item) => ({
        product_id: item.id,
        name: item.name,
        color: item.color,
        size: item.size,
        quantity: item.quantity,
        price: item.price
      }))
    };

    const token = localStorage.getItem('token');
    let orderRecord = null;

    try {
      const response = await fetch('http://127.0.0.1:8000/api/v1/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {})
        },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        const data = await response.json();
        orderRecord = data.data || data;
      }
    } catch (err) {
      console.warn('Endpoint /api/v1/orders belum aktif, memakai mode simulasi lokal:', err);
    }

    if (!orderRecord) {
      orderRecord = {
        order_code: `SHE-${Date.now().toString().slice(-6)}`,
        status: 'paid_simulated',
        ...payload,
        created_at: new Date().toISOString()
      };
    }

    setIsSubmitting(false);
    setCompletedOrder(orderRecord);
    onOrderSuccess?.(orderRecord);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm overflow-y-auto">
      <div className="bg-[#FFF8EE] text-[#3E000D] w-full max-w-3xl rounded-[32px] shadow-2xl border border-[#3E000D]/20 overflow-hidden relative my-8 text-left">
        {/* Header Modal */}
        <div className="bg-[#3E000D] text-[#FEEDD3] px-6 py-5 flex items-center justify-between border-b border-[#FEEDD3]/15">
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#FEEDD3]/70 font-bold">
              she~eo Checkout
            </p>
            <h2 className="font-serif text-xl sm:text-2xl font-normal">
              {completedOrder ? 'Pesanan Diterima' : 'Ringkasan & Pengiriman'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer w-9 h-9 rounded-full bg-[#FEEDD3]/10 hover:bg-[#FEEDD3] text-[#FEEDD3] hover:text-[#3E000D] flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Konten Sukses / Form Checkout */}
        {completedOrder ? (
          <div className="p-6 sm:p-8 space-y-5">
            <div className="flex items-start space-x-4 bg-[#3E000D]/5 border border-[#3E000D]/15 rounded-2xl p-5">
              <CheckCircle2 className="w-8 h-8 text-emerald-700 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="text-xs font-bold uppercase tracking-wider text-[#3E000D]/70">
                  Kode Pesanan: <span className="font-mono text-[#3E000D]">{completedOrder.order_code}</span>
                </p>
                <h3 className="font-serif text-xl font-bold text-[#3E000D]">
                  Terima kasih, {completedOrder.customer_name}!
                </h3>
                <p className="text-xs text-[#3E000D]/80 leading-relaxed">
                  Pesanan Anda telah dicatat dengan metode pembayaran simulasi ({completedOrder.payment_method}).
                  Kami akan segera memproses pengiriman ke alamat tujuan Anda.
                </p>
              </div>
            </div>

            {completedOrder.items?.length > 0 && (
              <div className="bg-white border border-[#3E000D]/15 rounded-2xl p-4 space-y-2.5 text-xs">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#3E000D]/65 border-b border-[#3E000D]/10 pb-2">
                  Rincian Barang Dipesan
                </p>
                <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                  {completedOrder.items.map((item, idx) => (
                    <div
                      key={item.product_id ? `${item.product_id}-${idx}` : idx}
                      className="flex items-center justify-between gap-3"
                    >
                      <div>
                        <p className="font-bold text-[#3E000D]">{item.name}</p>
                        <p className="text-[11px] text-[#3E000D]/65">
                          {item.color} • {item.size} × {item.quantity}
                        </p>
                      </div>
                      <span className="font-semibold text-[#3E000D] shrink-0">
                        {formatMoney(item.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="bg-white border border-[#3E000D]/15 rounded-2xl p-4 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-[#3E000D]/65">Penerima</span>
                <span className="font-semibold">{completedOrder.customer_name} ({completedOrder.customer_phone})</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#3E000D]/65 shrink-0">Alamat</span>
                <span className="font-semibold text-right">{completedOrder.shipping_address}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#3E000D]/65 shrink-0">Pembayaran</span>
                <span className="font-semibold text-right">{completedOrder.payment_method}</span>
              </div>
              {completedOrder.notes && (
                <div className="flex justify-between gap-4">
                  <span className="text-[#3E000D]/65 shrink-0">Catatan</span>
                  <span className="font-semibold text-right">{completedOrder.notes}</span>
                </div>
              )}
              <div className="flex justify-between pt-2 border-t border-[#3E000D]/10 text-sm font-bold">
                <span>Total Pembayaran</span>
                <span>{formatMoney(completedOrder.total_amount)}</span>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer bg-[#3E000D] hover:bg-black text-[#FEEDD3] px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition"
              >
                Selesai & Lanjut Belanja
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmitOrder} className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Kolom Kiri: Form Pengiriman & Pembayaran Simulasi */}
            <div className="md:col-span-7 space-y-4">
              <div className="space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#3E000D]/75 flex items-center space-x-1.5">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Informasi Pengiriman</span>
                </h3>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#3E000D]/70 mb-1">
                    Nama Lengkap *
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Contoh: Nadira Putri"
                    className="w-full bg-white border border-[#3E000D]/20 focus:border-[#3E000D] rounded-xl px-3.5 py-2.5 text-xs outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#3E000D]/70 mb-1">
                    No. WhatsApp / Telepon *
                  </label>
                  <input
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="Contoh: 081234567890"
                    className="w-full bg-white border border-[#3E000D]/20 focus:border-[#3E000D] rounded-xl px-3.5 py-2.5 text-xs outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#3E000D]/70 mb-1">
                    Alamat Lengkap Pengiriman *
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={shippingAddress}
                    onChange={(e) => setShippingAddress(e.target.value)}
                    placeholder="Jalan, nomor rumah, kecamatan, kota/kabupaten, kode pos"
                    className="w-full bg-white border border-[#3E000D]/20 focus:border-[#3E000D] rounded-xl px-3.5 py-2.5 text-xs outline-none resize-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#3E000D]/70 mb-1">
                    Catatan Pesanan (Opsional)
                  </label>
                  <input
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Contoh: Titip di resepsionis / kemasan kado"
                    className="w-full bg-white border border-[#3E000D]/20 focus:border-[#3E000D] rounded-xl px-3.5 py-2.5 text-xs outline-none"
                  />
                </div>
              </div>

              {/* Metode Pembayaran Simulasi */}
              <div className="space-y-2.5 pt-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#3E000D]/75">
                  Metode Pembayaran (Mode Simulasi)
                </h3>

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('va')}
                    className={`cursor-pointer flex items-center justify-center space-x-2 py-2.5 px-3 rounded-xl border text-xs font-bold transition ${
                      paymentMethod === 'va'
                        ? 'bg-[#3E000D] text-[#FEEDD3] border-[#3E000D]'
                        : 'bg-white text-[#3E000D] border-[#3E000D]/20'
                    }`}
                  >
                    <Building2 className="w-4 h-4" />
                    <span>Virtual Account</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('qris')}
                    className={`cursor-pointer flex items-center justify-center space-x-2 py-2.5 px-3 rounded-xl border text-xs font-bold transition ${
                      paymentMethod === 'qris'
                        ? 'bg-[#3E000D] text-[#FEEDD3] border-[#3E000D]'
                        : 'bg-white text-[#3E000D] border-[#3E000D]/20'
                    }`}
                  >
                    <QrCode className="w-4 h-4" />
                    <span>QRIS Simulasi</span>
                  </button>
                </div>

                {paymentMethod === 'va' ? (
                  <div className="bg-white border border-[#3E000D]/15 rounded-2xl p-3 space-y-2">
                    <div className="flex flex-wrap gap-1.5">
                      {VA_BANKS.map((bank) => (
                        <button
                          key={bank.id}
                          type="button"
                          onClick={() => setSelectedBank(bank)}
                          className={`cursor-pointer px-2.5 py-1 rounded-lg text-[11px] font-bold border ${
                            selectedBank.id === bank.id
                              ? 'bg-[#3E000D] text-[#FEEDD3] border-[#3E000D]'
                              : 'bg-[#FFF8EE] text-[#3E000D] border-[#3E000D]/20'
                          }`}
                        >
                          {bank.id.toUpperCase()}
                        </button>
                      ))}
                    </div>
                    <p className="text-[11px] text-[#3E000D]/75">
                      No. VA Simulasi ({selectedBank.name}):{' '}
                      <span className="font-mono font-bold text-[#3E000D]">{selectedBank.code}08123456</span>
                    </p>
                  </div>
                ) : (
                  <div className="bg-white border border-[#3E000D]/15 rounded-2xl p-3 text-[11px] text-[#3E000D]/75">
                    Kode QRIS simulasi akan dibuat otomatis saat pesanan dikonfirmasi (belum memotong saldo sungguhan).
                  </div>
                )}
              </div>
            </div>

            {/* Kolom Kanan: Ringkasan Item & Submit */}
            <div className="md:col-span-5 bg-white border border-[#3E000D]/15 rounded-2xl p-4 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#3E000D]/75 border-b border-[#3E000D]/10 pb-2">
                  Item Pesanan ({cartItems.reduce((sum, i) => sum + i.quantity, 0)})
                </h3>

                <div className="max-h-48 overflow-y-auto space-y-2.5 pr-1">
                  {cartItems.map((item) => (
                    <div key={item.key} className="flex items-center justify-between gap-2 text-xs">
                      <div className="min-w-0">
                        <p className="font-bold text-[#3E000D] truncate">{item.name}</p>
                        <p className="text-[11px] text-[#3E000D]/65">
                          {item.color} • {item.size} × {item.quantity}
                        </p>
                      </div>
                      <span className="font-semibold text-[#3E000D] shrink-0">
                        {formatMoney(item.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3 pt-3 border-t border-[#3E000D]/15">
                <div className="flex justify-between text-xs text-[#3E000D]/75">
                  <span>Pengiriman</span>
                  <span className="font-bold text-emerald-700">GRATIS</span>
                </div>
                <div className="flex justify-between text-sm font-extrabold text-[#3E000D]">
                  <span>Total Bayar</span>
                  <span>{formatMoney(cartTotal)}</span>
                </div>

                <div className="flex items-start space-x-2 text-[10px] text-[#3E000D]/65 bg-[#FFF8EE] p-2.5 rounded-xl">
                  <ShieldCheck className="w-4 h-4 shrink-0 text-[#3E000D]" />
                  <span>Mode simulasi aktif: pesanan tersimpan ke sistem tanpa integrasi gateway berbayar.</span>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="cursor-pointer w-full bg-[#3E000D] hover:bg-black disabled:opacity-60 text-[#FEEDD3] py-3.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center justify-center space-x-2 transition shadow-lg"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Memproses Pesanan...</span>
                    </>
                  ) : (
                    <span>Konfirmasi & Buat Pesanan</span>
                  )}
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}