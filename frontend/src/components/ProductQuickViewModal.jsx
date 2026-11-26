import React, { useState, useEffect, useMemo } from 'react';
import { X, Ruler, Heart, ShoppingBag, Sparkles, ArrowUpRight, Layers } from 'lucide-react';

export default function ProductQuickViewModal({
  isOpen,
  onClose,
  product,
  onAddToCart,
  onOpenDetailPage,
  formatIDR,
  onOpenSizeCalculator,
  isWishlisted = false,
  onToggleWishlist
}) {
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [activePhoto, setActivePhoto] = useState('');

  const colors = useMemo(() => {
    if (Array.isArray(product?.colors) && product.colors.length > 0) {
      return product.colors;
    }
    return [
      {
        name: 'Burgundy Executive',
        hex: '#3E000D',
        img: 'https://images.unsplash.com/photo-1506152983158-b4a74a01c721?q=80&w=800&auto=format&fit=crop'
      }
    ];
  }, [product]);

  const photoThumbnails = useMemo(() => {
    const list = [];
    colors.forEach((c) => {
      if (c?.img && !list.includes(c.img)) list.push(c.img);
    });
    if (Array.isArray(product?.gallery)) {
      product.gallery.forEach((g) => {
        if (g && !list.includes(g)) list.push(g);
      });
    }
    return list;
  }, [colors, product]);

  useEffect(() => {
    if (product && isOpen) {
      setSelectedColorIdx(0);
      setSelectedSize(product.sizes?.[1] || product.sizes?.[0] || 'M');
      setActivePhoto(
        product.colors?.[0]?.img ||
          product.gallery?.[0] ||
          'https://images.unsplash.com/photo-1506152983158-b4a74a01c721?q=80&w=800&auto=format&fit=crop'
      );
    }
  }, [product, isOpen]);

  if (!isOpen || !product) return null;

  const formatMoney = (val) =>
    formatIDR
      ? formatIDR(val)
      : new Intl.NumberFormat('id-ID', {
          style: 'currency',
          currency: 'IDR',
          maximumFractionDigits: 0
        }).format(val || 0);

  const stockCount = Number(product.stock ?? 20);
  const isOutOfStock = stockCount <= 0;
  const activeColor = colors[selectedColorIdx] || colors[0];
  const currentImg = activePhoto || activeColor?.img;
  const sizes = product.sizes?.length > 0 ? product.sizes : ['XS', 'S', 'M', 'L', 'XL'];

  const handleAdd = () => {
    if (isOutOfStock) return;
    onAddToCart(
      product,
      { ...activeColor, img: currentImg || activeColor.img },
      selectedSize || sizes[0]
    );
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#FEEDD3] text-[#3E000D] w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl border border-[#3E000D]/20 relative my-auto">
        <button
          type="button"
          onClick={onClose}
          className="cursor-pointer absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-[#3E000D]/10 hover:bg-[#3E000D] text-[#3E000D] hover:text-[#FEEDD3] flex items-center justify-center transition"
          aria-label="Tutup"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Left: Foto Produk + Thumbnails */}
          <div className="md:col-span-6 bg-[#2B0009] p-4 flex flex-col justify-between gap-3">
            <div className="relative aspect-[4/4] rounded-2xl overflow-hidden">
              <img
                src={currentImg}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 left-3 flex gap-1.5">
                {product.tag && (
                  <span className="bg-[#FEEDD3] text-[#3E000D] text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full">
                    {product.tag}
                  </span>
                )}
                {product.discount && (
                  <span className="bg-[#141414]/90 text-[#FEEDD3] text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                    {product.discount}
                  </span>
                )}
              </div>
            </div>

            {photoThumbnails.length > 1 && (
              <div className="flex items-center gap-2 overflow-x-auto pb-0.5">
                {photoThumbnails.map((thumb, idx) => (
                  <button
                    key={`${thumb}-${idx}`}
                    type="button"
                    onClick={() => setActivePhoto(thumb)}
                    className={`cursor-pointer w-12 h-12 rounded-xl overflow-hidden border shrink-0 transition ${
                      currentImg === thumb
                        ? 'border-[#FEEDD3] ring-2 ring-[#FEEDD3]/50'
                        : 'border-[#FEEDD3]/20 opacity-65 hover:opacity-100'
                    }`}
                  >
                    <img src={thumb} alt={`Preview ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Detail, Bahan, Stok & Aksi */}
          <div className="md:col-span-6 p-6 sm:p-7 text-left flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 pr-8">
                <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#3E000D]/65">
                  {product.category || 'ACTIVEWEAR'}
                </span>
                <span className="text-[11px] font-bold text-[#3E000D]">
                  {isOutOfStock ? 'Stok Habis' : `Stok: ${stockCount} pcs`}
                </span>
              </div>

              <h2 className="font-serif text-2xl text-[#3E000D] leading-snug">{product.name}</h2>

              <div className="flex items-baseline gap-2.5">
                <span className="text-lg font-extrabold text-[#3E000D]">
                  {formatMoney(product.price)}
                </span>
                {product.originalPrice && (
                  <span className="text-xs line-through text-[#3E000D]/50">
                    {formatMoney(product.originalPrice)}
                  </span>
                )}
              </div>

              <p className="text-xs text-[#3E000D]/80 leading-relaxed">{product.description}</p>

              {/* Bahan & Keunggulan */}
              <div className="bg-[#3E000D]/8 border border-[#3E000D]/15 rounded-2xl p-3 text-xs space-y-1">
                <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#3E000D]/70">
                  <Layers className="w-3.5 h-3.5" />
                  <span>Bahan & Detail Kain</span>
                </div>
                <p className="font-semibold text-[#3E000D]">
                  {product.material || '78% Nylon, 22% Spandex • 4-Way Stretch & Squat-Proof'}
                </p>
                <p className="text-[11px] text-[#3E000D]/70 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 shrink-0" />
                  <span>
                    {product.careGuide || 'Cuci air dingin, hindari pemutih & pengering panas.'}
                  </span>
                </p>
              </div>

              {/* Warna */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#3E000D]/65">
                    Colorway
                  </span>
                  <span className="font-bold text-[#3E000D]">{activeColor?.name}</span>
                </div>
                <div className="flex gap-2">
                  {colors.map((c, idx) => (
                    <button
                      key={`${c.name}-${idx}`}
                      type="button"
                      onClick={() => {
                        setSelectedColorIdx(idx);
                        if (c.img) setActivePhoto(c.img);
                      }}
                      className={`cursor-pointer w-7 h-7 rounded-full border-2 transition ${
                        selectedColorIdx === idx ? 'border-[#3E000D] scale-110' : 'border-transparent opacity-75'
                      }`}
                      style={{ backgroundColor: c.hex || '#3E000D' }}
                      title={c.name}
                    />
                  ))}
                </div>
              </div>

              {/* Ukuran */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#3E000D]/65">
                    Select Size
                  </span>
                  {onOpenSizeCalculator && (
                    <button
                      type="button"
                      onClick={onOpenSizeCalculator}
                      className="cursor-pointer inline-flex items-center gap-1 text-[11px] font-semibold underline"
                    >
                      <Ruler className="w-3 h-3" />
                      <span>Smart Fit Guide</span>
                    </button>
                  )}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {sizes.map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setSelectedSize(sz)}
                      className={`cursor-pointer px-3 py-1.5 rounded-lg text-xs font-bold border transition ${
                        (selectedSize || sizes[0]) === sz
                          ? 'bg-[#3E000D] text-[#FEEDD3] border-[#3E000D]'
                          : 'bg-white/60 text-[#3E000D] border-[#3E000D]/20 hover:border-[#3E000D]'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-2 pt-2">
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={isOutOfStock}
                  onClick={handleAdd}
                  className="cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed flex-grow inline-flex items-center justify-center gap-2 bg-[#3E000D] hover:bg-[#2B0009] text-[#FEEDD3] py-3 rounded-full text-xs font-bold uppercase tracking-wider transition shadow"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>{isOutOfStock ? 'Stok Habis' : `Add to Bag • ${selectedSize || sizes[0]}`}</span>
                </button>
                {onToggleWishlist && (
                  <button
                    type="button"
                    onClick={() => onToggleWishlist(product)}
                    className={`cursor-pointer p-3 rounded-full border transition ${
                      isWishlisted
                        ? 'bg-[#3E000D] text-[#FEEDD3] border-[#3E000D]'
                        : 'border-[#3E000D]/30 text-[#3E000D] hover:bg-[#3E000D]/10'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
                  </button>
                )}
              </div>

              {onOpenDetailPage && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenDetailPage(product);
                  }}
                  className="cursor-pointer w-full inline-flex items-center justify-center gap-1.5 py-2 rounded-full text-[11px] font-bold text-[#3E000D] hover:bg-[#3E000D]/10 transition"
                >
                  <span>Lihat Halaman Detail Produk Lengkap</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}