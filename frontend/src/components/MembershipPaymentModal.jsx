import React, { useState } from 'react';
import { X, Crown, CreditCard, ShieldCheck, CheckCircle2, Loader2, Copy, Check, ArrowLeft } from 'lucide-react';

export default function MembershipPaymentModal({ isOpen, onClose, selectedTier, currentUser, onPaymentSuccess, formatIDR }) {
  const [paymentType, setPaymentType] = useState('qris'); // 'qris' atau 'va'
  const [selectedBank, setSelectedBank] = useState('BCA');
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentStep, setPaymentStep] = useState('checkout'); // 'checkout' atau 'success_va'
  const [copied, setCopied] = useState(false);

  if (!isOpen || !selectedTier) return null;

  const dummyVANumber = "8800" + Math.floor(1000000000 + Math.random() * 9000000000);

  const handleProcessPayment = () => {
    setIsProcessing(true);
    
    setTimeout(() => {
      setIsProcessing(false);
      if (paymentType === 'va') {
        // Jika VA, tampilkan layar instruksi nomor VA terlebih dahulu
        setPaymentStep('success_va');
      } else {
        // Jika QRIS, langsung sukses simulasi instant
        onPaymentSuccess(selectedTier);
        handleClose();
      }
    }, 1200);
  };

  const handleFinishVA = async () => {
    await onPaymentSuccess(selectedTier);
    handleClose();
  };

  const handleClose = () => {
    setPaymentStep('checkout');
    setPaymentType('qris');
    setIsProcessing(false);
    onClose();
  };

  const handleCopyVA = () => {
    navigator.clipboard.writeText(dummyVANumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div className="bg-[#FFF8EE] text-[#3E000D] w-full max-w-lg rounded-[36px] shadow-2xl border border-[#3E000D]/20 overflow-hidden relative p-6 sm:p-8 text-left">
        
        {/* Tombol Close */}
        <button 
          onClick={handleClose}
          disabled={isProcessing}
          className="cursor-pointer absolute top-6 right-6 w-10 h-10 rounded-full bg-[#3E000D]/5 flex items-center justify-center hover:bg-[#3E000D]/10 transition-colors"
        >
          <X className="w-5 h-5 text-[#3E000D]" />
        </button>

        {paymentStep === 'checkout' ? (
          <>
            {/* Header Modal */}
            <div className="mb-6">
              <div className="inline-flex items-center space-x-2 bg-[#3E000D] text-[#FEEDD3] px-3.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-[0.25em] mb-2">
                <Crown className="w-3.5 h-3.5 text-[#FEEDD3]" />
                <span>Membership Checkout</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#3E000D]">
                Subscription & Upgrade
              </h3>
              <p className="text-xs text-gray-600 font-light mt-1">
                Konfirmasi pesanan keanggotaan <span className="font-semibold">she~eo Club</span> Anda.
              </p>
            </div>

            {/* Card Order Summary */}
            <div className="bg-[#3E000D] text-[#FEEDD3] p-5 rounded-2xl border border-[#FEEDD3]/20 space-y-3 mb-6 shadow-inner">
              <div className="flex justify-between items-center pb-3 border-b border-[#FEEDD3]/15">
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-[#FEEDD3]/60">Target Tier</p>
                  <h4 className="font-serif text-lg font-bold">{selectedTier.name} Member</h4>
                </div>
                <span className="text-xs font-bold bg-[#FEEDD3] text-[#3E000D] px-3 py-1 rounded-full">
                  {selectedTier.badge}
                </span>
              </div>

              <div className="flex justify-between items-center text-xs">
                <span className="text-[#FEEDD3]/70">Member Name:</span>
                <span className="font-semibold">{currentUser?.name}</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-[#FEEDD3]/70">Current Tier:</span>
                <span className="font-semibold">{currentUser?.tier || 'Associate'}</span>
              </div>
              
              <div className="pt-2 border-t border-[#FEEDD3]/15 flex justify-between items-center font-bold">
                <span className="text-sm">Total Commitment:</span>
                <span className="text-base text-[#FEEDD3]">{selectedTier.spend}</span>
              </div>
            </div>

            {/* Pilihan Metode Pembayaran */}
            <div className="space-y-3 mb-6">
              <label className="text-[10px] font-bold uppercase tracking-wider text-gray-500 block">
                Select Payment Method
              </label>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setPaymentType('qris')}
                  className={`cursor-pointer p-3 rounded-2xl border text-left text-xs font-semibold flex items-center justify-between transition-all ${
                    paymentType === 'qris' 
                      ? 'border-[#3E000D] bg-[#3E000D]/5 text-[#3E000D]' 
                      : 'border-gray-200 bg-white text-gray-600'
                  }`}
                >
                  <span className="flex items-center space-x-2">
                    <CreditCard className="w-4 h-4" />
                    <span>QRIS Instant</span>
                  </span>
                  {paymentType === 'qris' && <CheckCircle2 className="w-4 h-4 text-[#3E000D]" />}
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentType('va')}
                  className={`cursor-pointer p-3 rounded-2xl border text-left text-xs font-semibold flex items-center justify-between transition-all ${
                    paymentType === 'va' 
                      ? 'border-[#3E000D] bg-[#3E000D]/5 text-[#3E000D]' 
                      : 'border-gray-200 bg-white text-gray-600'
                  }`}
                >
                  <span className="flex items-center space-x-2">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Virtual Account</span>
                  </span>
                  {paymentType === 'va' && <CheckCircle2 className="w-4 h-4 text-[#3E000D]" />}
                </button>
              </div>

              {/* Sub-pilihan Bank jika memilih Virtual Account */}
              {paymentType === 'va' && (
                <div className="mt-3 pt-3 border-t border-gray-200 animate-fadeIn">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-gray-500 mb-2">
                    Choose Bank
                  </p>
                  <div className="grid grid-cols-4 gap-2">
                    {['BCA', 'Mandiri', 'BNI', 'BRI'].map((bank) => (
                      <button
                        key={bank}
                        type="button"
                        onClick={() => setSelectedBank(bank)}
                        className={`cursor-pointer py-2 rounded-xl text-xs font-bold border transition-all ${
                          selectedBank === bank
                            ? 'bg-[#3E000D] text-[#FEEDD3] border-[#3E000D]'
                            : 'bg-white text-gray-700 border-gray-200 hover:border-gray-400'
                        }`}
                      >
                        {bank}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Tombol Eksekusi Pembayaran */}
            <button
              onClick={handleProcessPayment}
              disabled={isProcessing}
              className="cursor-pointer w-full bg-[#3E000D] text-[#FEEDD3] py-4 rounded-2xl text-xs font-bold uppercase tracking-wider hover:bg-black transition-colors shadow-lg flex items-center justify-center space-x-2 disabled:opacity-50"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-[#FEEDD3]" />
                  <span>Generating Payment Instruction...</span>
                </>
              ) : (
                <span>Confirm & Pay Membership</span>
              )}
            </button>
          </>
        ) : (
          /* SCREEN KEDUA: TAMPILAN NOMOR VIRTUAL ACCOUNT */
          <div className="space-y-6 text-center animate-fadeIn py-2">
            <div className="w-12 h-12 bg-[#3E000D] text-[#FEEDD3] rounded-full flex items-center justify-center mx-auto shadow-lg">
              <ShieldCheck className="w-6 h-6" />
            </div>

            <div className="space-y-1">
              <span className="text-[10px] uppercase font-bold tracking-widest bg-[#3E000D]/10 text-[#3E000D] px-3 py-1 rounded-full">
                {selectedBank} Virtual Account
              </span>
              <h3 className="font-serif text-2xl font-bold text-[#3E000D] pt-2">
                Selesaikan Pembayaran Anda
              </h3>
              <p className="text-xs text-gray-600 font-light">
                Silakan transfer ke nomor Virtual Account di bawah ini sebelum keanggotaan Anda aktif.
              </p>
            </div>

            {/* Kotak Nomor VA */}
            <div className="bg-[#3E000D] text-[#FEEDD3] p-5 rounded-2xl border border-[#FEEDD3]/20 space-y-2">
              <p className="text-[10px] uppercase tracking-wider text-[#FEEDD3]/60">Virtual Account Number</p>
              <div className="flex items-center justify-between bg-black/30 px-4 py-3 rounded-xl border border-[#FEEDD3]/20">
                <span className="font-mono text-lg sm:text-xl font-bold tracking-wider text-[#FEEDD3]">
                  {dummyVANumber}
                </span>
                <button
                  onClick={handleCopyVA}
                  className="cursor-pointer bg-[#FEEDD3] text-[#3E000D] p-2 rounded-lg hover:bg-white transition-colors flex items-center space-x-1 text-xs font-bold"
                  title="Copy Number"
                >
                  {copied ? <Check className="w-4 h-4 text-green-700" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
              {copied && <p className="text-[10px] text-green-400 text-right">Nomor berhasil disalin!</p>}
              <div className="flex justify-between text-xs pt-2 border-t border-[#FEEDD3]/15">
                <span className="text-[#FEEDD3]/70">Total Tagihan:</span>
                <span className="font-bold text-[#FEEDD3]">{selectedTier.spend}</span>
              </div>
            </div>

            <div className="flex space-x-3 pt-2">
              <button
                onClick={() => setPaymentStep('checkout')}
                className="cursor-pointer w-1/3 bg-gray-200 text-gray-700 py-3 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-gray-300 transition-colors flex items-center justify-center space-x-1"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Kembali</span>
              </button>

              <button
                onClick={handleFinishVA}
                className="cursor-pointer w-2/3 bg-[#3E000D] text-[#FEEDD3] py-3 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-black transition-colors shadow-lg"
              >
                Saya Sudah Membayar
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}