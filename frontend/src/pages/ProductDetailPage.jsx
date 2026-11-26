import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Heart,
  ShoppingBag,
  Ruler,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  Layers
} from 'lucide-react';

export default function ProductDetailPage({
  product,
  allProducts = [],
  onAddToCart,
  onSelectProduct,
  onOpenSizeCalculator,
  isWishlisted = false,
  onToggleWishlist,
  formatIDR,
  onBack
}) {
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [activePhoto, setActivePhoto] = useState('');

  const colorList = useMemo(() => {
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

  const photoList = useMemo(() => {
    const photos = [];
    const activeColorImg = colorList[selectedColorIdx]?.img;
    if (activeColorImg) photos.push(activeColorImg);

    colorList.forEach((c) => {
      if (c?.img && !photos.includes(c.img)) photos.push(c.img);
    });

    if (Array.isArray(product?.gallery)) {
      product.gallery.forEach((g) => {
        if (g && !photos.includes(g)) photos.push(g);
      });
    }

    return photos.length > 0
      ? photos
      : ['https://images.unsplash.com/photo-1506152983158-b4a74a01c721?q=80&w=800&auto=format&fit=crop'];
  }, [colorList, product]);

  useEffect(() => {
    setSelectedColorIdx(0);
    setSelectedSize(product?.sizes?.[1] || product?.sizes?.[0] || 'M');
    setActivePhoto(
      product?.colors?.[0]?.img ||
        product?.gallery?.[0] ||
        'https://images.unsplash.com/photo-1506152983158-b4a74a01c721?q=80&w=800&auto=format&fit=crop'
    );
  }, [product]);

  if (!product) {
    return (
      <section className="max-w-5xl mx-auto px-4 py-16 text-center space-y-4">
        <p className="font-serif text-2xl text-[#FEEDD3]">Produk tidak ditemukan</p>
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            className="cursor-pointer inline-flex items-center gap-2 bg-[#FEEDD3] text-[#3E000D] px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Koleksi</span>
          </button>
        )}
      </section>
    );
  }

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
  const activeColor = colorList[selectedColorIdx] || colorList[0];
  const currentImg = activePhoto || activeColor?.img || photoList[0];
  const sizes = product.sizes?.length > 0 ? product.sizes : ['XS', 'S', 'M', 'L', 'XL'];

  const relatedProducts = allProducts
    .filter((p) => p.id !== product.id)
    .slice(0, 3);

  const handleColorSelect = (idx) => {
    setSelectedColorIdx(idx);
    if (colorList[idx]?.img) {
      setActivePhoto(colorList[idx].img);
    }
  };

  const handleAdd = () => {
    if (isOutOfStock || !onAddToCart) return;
    onAddToCart(
      product,
      { ...activeColor, img: currentImg || activeColor.img },
      selectedSize || sizes[0]
    );
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-14 text-left">
      {/* Breadcrumb / Back */}
      <div>
        <button
          type="button"
          onClick={onBack}
          className="cursor-pointer inline-flex items-center gap-2 text-xs text-[#FEEDD3]/80 hover:text-white transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Koleksi</span>
        </button>
      </div>

      {/* Main Product Detail Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left: Galeri Foto & Contoh Pemakaian */}
        <div className="lg:col-span-6 space-y-4">
          <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-[#2B0009] border border-[#FEEDD3]/20 shadow-2xl">
            <img
              src={currentImg}
              alt={`${product.name} - ${activeColor?.name || ''}`}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 left-4 flex flex-wrap gap-2">
              {product.tag && (
                <span className="bg-[#FEEDD3] text-[#3E000D] text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full shadow">
                  {product.tag}
                </span>
              )}
              {product.discount && (
                <span className="bg-[#141414]/90 text-[#FEEDD3] text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border border-[#FEEDD3]/25">
                  {product.discount}
                </span>
              )}
            </div>
          </div>

          {/* Thumbnails */}
          <div className="grid grid-cols-4 gap-3">
            {photoList.map((photoUrl, idx) => {
              const isSelected = currentImg === photoUrl;
              return (
                <button
                  key={`${photoUrl}-${idx}`}
                  type="button"
                  onClick={() => setActivePhoto(photoUrl)}
                  className={`cursor-pointer aspect-square rounded-2xl overflow-hidden border transition ${
                    isSelected
                      ? 'border-[#FEEDD3] ring-2 ring-[#FEEDD3]/40'
                      : 'border-[#FEEDD3]/15 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={photoUrl}
                    alt={`Contoh tampilan ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Informasi Produk, Bahan, Stok & Aksi */}
        <div className="lg:col-span-6 space-y-6 bg-[#2B0009]/80 border border-[#FEEDD3]/15 rounded-3xl p-6 sm:p-8 shadow-xl">
          <div className="space-y-2 border-b border-[#FEEDD3]/15 pb-5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] uppercase tracking-widest text-[#FEEDD3]/65 font-bold">
              <span>{product.category || 'ACTIVEWEAR'}</span>
              <span
                className={`px-2.5 py-0.5 rounded-full border text-[10px] ${
                  isOutOfStock
                    ? 'bg-rose-950/70 text-rose-200 border-rose-500/30'
                    : stockCount <= 5
                    ? 'bg-amber-950/70 text-amber-200 border-amber-500/30'
                    : 'bg-emerald-950/60 text-emerald-200 border-emerald-500/30'
                }`}
              >
                {isOutOfStock ? 'Stok Habis' : `Stok Tersedia: ${stockCount} pcs`}
              </span>
            </div>

            <h1 className="font-serif text-2xl sm:text-4xl text-[#FEEDD3] leading-tight">
              {product.name}
            </h1>

            <div className="flex items-baseline gap-3 pt-1">
              <span className="text-xl sm:text-2xl font-extrabold text-[#FEEDD3]">
                {formatMoney(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-sm line-through text-[#FEEDD3]/50">
                  {formatMoney(product.originalPrice)}
                </span>
              )}
            </div>
          </div>

          {/* Deskripsi */}
          <p className="text-xs sm:text-sm text-[#FEEDD3]/85 leading-relaxed">
            {product.description ||
              'Dirancang dengan potongan presisi dan kenyamanan maksimal untuk sesi latihan maupun aktivitas harian.'}
          </p>

          {/* Spesifikasi Bahan & Perawatan */}
          <div className="bg-[#3E000D]/70 border border-[#FEEDD3]/15 rounded-2xl p-4 space-y-3 text-xs">
            <div className="flex items-start gap-2.5">
              <Layers className="w-4 h-4 text-[#FEEDD3] shrink-0 mt-0.5" />
              <div>
                <p className="text-[10px] uppercase tracking-wider font-bold text-[#FEEDD3]/65">
                  Komposisi & Karakter Bahan
                </p>
                <p className="font-semibold text-[#FEEDD3] mt-0.5">
                  {product.material || '78% Nylon, 22% Spandex • 4-Way Stretch, Breathable & Squat-Proof'}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2.5 pt-2.5 border-t border-[#FEEDD3]/10">
              <ShieldCheck className="w-4 h-4 text-[#FEEDD3] shrink-0 mt-0.5" />
              <div>
                <p className="text-[10px] uppercase tracking-wider font-bold text-[#FEEDD3]/65">
                  Panduan Perawatan Kain
                </p>
                <p className="text-[#FEEDD3]/80 mt-0.5">
                  {product.careGuide ||
                    'Cuci lembut dengan air dingin, hindari pemutih & pengering panas, jemur di tempat teduh.'}
                </p>
              </div>
            </div>
          </div>

          {/* Pilih Warna */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#FEEDD3]/65">
                Warna
              </span>
              <span className="font-semibold text-[#FEEDD3]">{activeColor?.name}</span>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {colorList.map((col, idx) => (
                <button
                  key={`${col.name}-${idx}`}
                  type="button"
                  onClick={() => handleColorSelect(idx)}
                  className={`cursor-pointer inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs border transition ${
                    selectedColorIdx === idx
                      ? 'bg-[#FEEDD3] text-[#3E000D] border-[#FEEDD3] font-bold'
                      : 'bg-[#3E000D]/60 text-[#FEEDD3]/85 border-[#FEEDD3]/20 hover:border-[#FEEDD3]'
                  }`}
                >
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-black/25 shrink-0"
                    style={{ backgroundColor: col.hex || '#3E000D' }}
                  />
                  <span>{col.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Pilih Ukuran */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#FEEDD3]/65">
                Pilih Ukuran
              </span>
              {onOpenSizeCalculator && (
                <button
                  type="button"
                  onClick={onOpenSizeCalculator}
                  className="cursor-pointer inline-flex items-center gap-1 text-[11px] text-[#FEEDD3] underline hover:text-white"
                >
                  <Ruler className="w-3.5 h-3.5" />
                  <span>Smart Fit Guide</span>
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              {sizes.map((sz) => {
                const active = (selectedSize || sizes[0]) === sz;
                return (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setSelectedSize(sz)}
                    className={`cursor-pointer min-w-[44px] px-3.5 py-2 rounded-xl text-xs font-bold border transition ${
                      active
                        ? 'bg-[#FEEDD3] text-[#3E000D] border-[#FEEDD3]'
                        : 'bg-[#3E000D]/60 text-[#FEEDD3]/85 border-[#FEEDD3]/20 hover:border-[#FEEDD3]'
                    }`}
                  >
                    {sz}
                  </button>
                );
              })}
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex items-center gap-3 pt-2">
            <button
              type="button"
              disabled={isOutOfStock}
              onClick={handleAdd}
              className="cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed flex-grow inline-flex items-center justify-center gap-2 bg-[#FEEDD3] hover:bg-white text-[#3E000D] py-3.5 px-6 rounded-full text-xs font-extrabold uppercase tracking-wider transition shadow-lg"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>
                {isOutOfStock ? 'Stok Habis' : `Add to Bag • ${selectedSize || sizes[0]}`}
              </span>
            </button>

            {onToggleWishlist && (
              <button
                type="button"
                onClick={() => onToggleWishlist(product)}
                title="Simpan ke Wishlist"
                className={`cursor-pointer p-3.5 rounded-full border transition ${
                  isWishlisted
                    ? 'bg-[#FEEDD3] text-[#3E000D] border-[#FEEDD3]'
                    : 'bg-[#3E000D]/60 text-[#FEEDD3] border-[#FEEDD3]/25 hover:border-[#FEEDD3]'
                }`}
              >
                <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2 text-[11px] text-[#FEEDD3]/70">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />
              <span>Original she~eo Quality</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#FEEDD3]" />
              <span>Siap Kirim Seluruh Indonesia</span>
            </span>
          </div>
        </div>
      </div>

      {/* Produk Lainnya */}
      {relatedProducts.length > 0 && (
        <div className="pt-8 border-t border-[#FEEDD3]/15 space-y-5">
          <h2 className="font-serif text-xl sm:text-2xl text-[#FEEDD3]">Koleksi Lainnya</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {relatedProducts.map((rel) => {
              const relImg = rel.colors?.[0]?.img || rel.gallery?.[0];
              return (
                <div
                  key={rel.id}
                  onClick={() => onSelectProduct && onSelectProduct(rel)}
                  className="cursor-pointer bg-[#2B0009] border border-[#FEEDD3]/15 hover:border-[#FEEDD3]/40 rounded-3xl overflow-hidden transition group"
                >
                  {relImg && (
                    <div className="aspect-[4/3] overflow-hidden">
                      <img
                        src={relImg}
                        alt={rel.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                      />
                    </div>
                  )}
                  <div className="p-4 space-y-1">
                    <p className="text-xs font-bold text-[#FEEDD3] truncate">{rel.name}</p>
                    <div className="flex items-center justify-between text-[11px] text-[#FEEDD3]/70">
                      <span>{formatMoney(rel.price)}</span>
                      <span>Stok: {rel.stock ?? 20} pcs</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}