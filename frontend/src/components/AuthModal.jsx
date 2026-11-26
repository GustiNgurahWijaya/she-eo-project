import React, { useState, useRef, memo } from 'react';
import { X, Sparkles, User, Lock, Mail, ArrowRight, Loader2 } from 'lucide-react';

const AuthModal = memo(function AuthModal({ isOpen, onClose, showToast, onLoginSuccess, selectedTier }) {
  const [isRegister, setIsRegister] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const passwordRef = useRef(null);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const email = emailRef.current?.value || '';
    const password = passwordRef.current?.value || '';
    const name = nameRef.current?.value || '';

    if (!email || !password) return;

    setIsLoading(true);

    try {
      const endpoint = isRegister 
        ? 'http://127.0.0.1:8000/api/v1/auth/register' 
        : 'http://127.0.0.1:8000/api/v1/auth/login';

      const payload = isRegister 
        ? { 
            name, 
            email, 
            password, 
            role: 'customer', 
            tier: selectedTier?.id || 'Associate' // otomatis menyimpan tier pilihan user saat register
          }
        : { email, password };

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (data.success) {
        if (data.data?.token) {
          localStorage.setItem('token', data.data.token);
        }

        showToast(data.message || 'Autentikasi berhasil!');
        
        if (onLoginSuccess && data.data?.user) {
          onLoginSuccess(data.data.user);
        }
        
        onClose();
      } else {
        showToast(data.message || 'Terjadi kesalahan pada validasi.');
      }
    } catch (error) {
      console.error('Auth error:', error);
      showToast('Gagal terhubung ke server backend Laravel.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-[#FFF8EE] text-[#3E000D] w-full max-w-md rounded-[36px] shadow-2xl border border-[#3E000D]/20 overflow-hidden relative p-8 sm:p-10 text-left">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          type="button"
          className="cursor-pointer absolute top-6 right-6 w-10 h-10 rounded-full bg-[#3E000D]/5 flex items-center justify-center hover:bg-[#3E000D]/10 transition-colors text-[#3E000D]"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="mb-8">
          <div className="inline-flex items-center space-x-2 bg-[#3E000D] text-[#FEEDD3] px-3.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-[0.25em] mb-3">
            <Sparkles className="w-3 h-3 text-[#FEEDD3]" />
            <span>
              {selectedTier 
                ? `Join ${selectedTier.name} Tier` 
                : isRegister ? 'Member Registration' : 'Executive Portal'}
            </span>
          </div>
          <h3 className="font-serif text-3xl font-normal text-[#3E000D]">
            {isRegister ? 'Create Account' : 'Welcome Back'}
          </h3>
          <p className="text-xs text-gray-600 font-light mt-1 leading-relaxed">
            {selectedTier 
              ? `Buat akun Anda sekarang untuk langsung mendaftar ke keanggotaan ${selectedTier.name}.`
              : isRegister 
                ? 'Daftar untuk mengakses She EO Club dan menyimpan riwayat belanja Anda.' 
                : 'Masuk ke akun Anda untuk melacak pesanan dan menikmati hak istimewa VIP.'}
          </p>
        </div>

        {/* Form Login / Register */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {isRegister && (
            <div>
              <label className="text-[10px] font-bold uppercase tracking-wider text-gray-500 block mb-1.5">
                Full Name
              </label>
              <div className="relative">
                <input 
                  ref={nameRef}
                  type="text" 
                  placeholder="e.g., Victoria Sterling"
                  required={isRegister}
                  className="w-full bg-white text-xs text-[#3E000D] pl-10 pr-4 py-3.5 rounded-2xl border border-[#3E000D]/15 focus:border-[#3E000D] outline-none"
                />
                <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-4 pointer-events-none" />
              </div>
            </div>
          )}

          <div>
            <label className="text-[10px] font-bold uppercase tracking-wider text-gray-500 block mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <input 
                ref={emailRef}
                type="email" 
                placeholder="executive@she-eo.com"
                required
                className="w-full bg-white text-xs text-[#3E000D] pl-10 pr-4 py-3.5 rounded-2xl border border-[#3E000D]/15 focus:border-[#3E000D] outline-none"
              />
              <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-4 pointer-events-none" />
            </div>
          </div>

          <div>
            <label className="text-[10px] font-bold uppercase tracking-wider text-gray-500 block mb-1.5">
              Password
            </label>
            <div className="relative">
              <input 
                ref={passwordRef}
                type="password" 
                placeholder="••••••••"
                required
                className="w-full bg-white text-xs text-[#3E000D] pl-10 pr-4 py-3.5 rounded-2xl border border-[#3E000D]/15 focus:border-[#3E000D] outline-none"
              />
              <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-4 pointer-events-none" />
            </div>
          </div>

          <button 
            type="submit"
            disabled={isLoading}
            className="cursor-pointer w-full bg-[#3E000D] text-[#FEEDD3] py-4 rounded-2xl text-xs font-bold uppercase tracking-wider hover:bg-black transition-colors shadow-lg flex items-center justify-center space-x-2 mt-2 disabled:opacity-50"
          >
            {isLoading ? (
              <Loader2 className="w-4 h-4 animate-spin text-[#FEEDD3]" />
            ) : (
              <>
                <span>{isRegister ? `Register as ${selectedTier?.name || 'Member'}` : 'Sign In'}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Toggle Register / Login */}
        <div className="mt-6 text-center pt-4 border-t border-[#3E000D]/10">
          <p className="text-xs text-gray-600">
            {isRegister ? 'Sudah memiliki akun?' : 'Belum memiliki akun?'}{' '}
            <button 
              type="button"
              onClick={() => setIsRegister(!isRegister)}
              className="cursor-pointer font-bold text-[#3E000D] underline hover:text-black ml-1"
            >
              {isRegister ? 'Sign In' : 'Create One'}
            </button>
          </p>
        </div>

      </div>
    </div>
  );
});

export default AuthModal;