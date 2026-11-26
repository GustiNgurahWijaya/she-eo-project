import React, { useState } from 'react';
import { Ruler, X, Sparkles, Check, ArrowRight } from 'lucide-react';

export default function FitCalculatorModal({ isOpen, onClose, onSelectSize }) {
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [fitPreference, setFitPreference] = useState('snug'); // 'snug' (kompresi ketat) atau 'relaxed' (longgar nyaman)
  const [resultSize, setResultSize] = useState(null);

  if (!isOpen) return null;

  const calculateSize = (e) => {
    e.preventDefault();
    const h = parseFloat(height);
    const w = parseFloat(weight);

    if (!h || !w) return;

    // Logika Sederhana Berdasarkan Tinggi & Berat Badan untuk Activewear Kompresi
    let calculated = 'S';
    
    if (w < 50 && h < 160) {
      calculated = 'XS';
    } else if (w >= 50 && w <= 58 && h >= 155 && h <= 170) {
      calculated = fitPreference === 'snug' ? 'S' : 'M';
    } else if (w > 58 && w <= 66 && h >= 160 && h <= 175) {
      calculated = fitPreference === 'snug' ? 'M' : 'L';
    } else if (w > 66) {
      calculated = fitPreference === 'snug' ? 'L' : 'XL';
    } else {
      calculated = 'M'; // Default aman
    }

    setResultSize(calculated);
  };

  const handleApplySize = () => {
    if (resultSize && onSelectSize) {
      onSelectSize(resultSize);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-[#FFF8EE] text-[#3E000D] w-full max-w-lg rounded-[36px] shadow-2xl border border-[#3E000D]/20 overflow-hidden relative p-8 sm:p-10 text-left">
        
        {/* Tombol Close */}
        <button 
          onClick={onClose}
          className="cursor-pointer absolute top-6 right-6 w-10 h-10 rounded-full bg-[#3E000D]/5 flex items-center justify-center hover:bg-[#3E000D]/10 transition-all text-[#3E000D]"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Modal */}
        <div className="mb-8">
          <div className="inline-flex items-center space-x-2 bg-[#3E000D] text-[#FEEDD3] px-3.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-[0.25em] mb-3">
            <Ruler className="w-3 h-3 text-[#FEEDD3]" />
            <span>Smart Fit Technology</span>
          </div>
          <h3 className="font-serif text-3xl font-normal text-[#3E000D]">
            Find Your Perfect Size
          </h3>
          <p className="text-xs text-gray-600 font-light mt-1 leading-relaxed">
            Masukkan tinggi dan berat badan Anda untuk rekomendasi ukuran kompresi yang paling presisi.
          </p>
        </div>

        {/* Jika Belum Dihitung */}
        {!resultSize ? (
          <form onSubmit={calculateSize} className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] font-bold uppercase tracking-wider text-gray-500 block mb-2">
                  Height (cm)
                </label>
                <input 
                  type="number" 
                  placeholder="e.g., 165"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  required
                  className="w-full bg-white text-xs text-[#3E000D] px-4 py-3.5 rounded-2xl border border-[#3E000D]/15 focus:border-[#3E000D] outline-none"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold uppercase tracking-wider text-gray-500 block mb-2">
                  Weight (kg)
                </label>
                <input 
                  type="number" 
                  placeholder="e.g., 55"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  required
                  className="w-full bg-white text-xs text-[#3E000D] px-4 py-3.5 rounded-2xl border border-[#3E000D]/15 focus:border-[#3E000D] outline-none"
                />
              </div>
            </div>

            <div>
              <label className="text-[10px] font-bold uppercase tracking-wider text-gray-500 block mb-2">
                Fit Preference
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setFitPreference('snug')}
                  className={`cursor-pointer py-3 px-4 rounded-2xl text-xs font-bold border transition-all text-center ${
                    fitPreference === 'snug' 
                      ? 'bg-[#3E000D] text-[#FEEDD3] border-[#3E000D]' 
                      : 'bg-white text-[#3E000D] border-gray-200 hover:border-gray-400'
                  }`}
                >
                  Snug / Sculpting <span className="block text-[9px] font-light opacity-80 mt-0.5">(Standard Compression)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setFitPreference('relaxed')}
                  className={`cursor-pointer py-3 px-4 rounded-2xl text-xs font-bold border transition-all text-center ${
                    fitPreference === 'relaxed' 
                      ? 'bg-[#3E000D] text-[#FEEDD3] border-[#3E000D]' 
                      : 'bg-white text-[#3E000D] border-gray-200 hover:border-gray-400'
                  }`}
                >
                  Relaxed Comfort <span className="block text-[9px] font-light opacity-80 mt-0.5">(Slightly Roomier)</span>
                </button>
              </div>
            </div>

            <button 
              type="submit"
              className="cursor-pointer w-full bg-[#3E000D] text-[#FEEDD3] py-4 rounded-2xl text-xs font-bold uppercase tracking-wider hover:bg-black transition-all shadow-lg flex items-center justify-center space-x-2 mt-4"
            >
              <Sparkles className="w-4 h-4" />
              <span>Calculate My Size</span>
            </button>
          </form>
        ) : (
          /* Hasil Rekomendasi Ukuran */
          <div className="space-y-6 text-center py-4">
            <div className="bg-white p-6 rounded-3xl border border-[#3E000D]/10 shadow-sm space-y-3">
              <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold block">
                Recommended Size For You
              </span>
              <div className="font-serif text-6xl font-bold text-[#3E000D]">
                {resultSize}
              </div>
              <p className="text-xs text-gray-600 font-light">
                Berdasarkan tinggi {height} cm dan berat {weight} kg dengan preferensi <strong className="font-bold text-[#3E000D]">{fitPreference === 'snug' ? 'Snug / Sculpting' : 'Relaxed Comfort'}</strong>.
              </p>
            </div>

            <div className="flex gap-3">
              <button 
                onClick={() => setResultSize(null)}
                className="cursor-pointer flex-1 bg-white text-[#3E000D] border border-[#3E000D]/20 py-3.5 rounded-2xl text-xs font-bold uppercase tracking-wider hover:bg-gray-50 transition-all"
              >
                Recalculate
              </button>
              <button 
                onClick={handleApplySize}
                className="cursor-pointer flex-1 bg-[#3E000D] text-[#FEEDD3] py-3.5 rounded-2xl text-xs font-bold uppercase tracking-wider hover:bg-black transition-all shadow-lg flex items-center justify-center space-x-2"
              >
                <span>Apply Size</span>
                <Check className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}