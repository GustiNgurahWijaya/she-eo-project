import React, { useEffect, useMemo, useState } from 'react';
import { Heart, SlidersHorizontal, X } from 'lucide-react';

const COLOR_FILTERS = [
  { label: 'Burgundy', hex: '#3E000D' },
  { label: 'Cream', hex: '#FEEDD3' },
  { label: 'Rose', hex: '#E11D48' },
  { label: 'Slate', hex: '#334155' },
  { label: 'Olive', hex: '#4D7C0F' },
  { label: 'Espresso', hex: '#2B1612' }
];

const DEFAULT_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

const normalizeCategory = (cat) => {
  if (!cat) return 'ALL';
  const upper = String(cat).trim().toUpperCase();
  return upper === 'ALL PIECES' ? 'ALL' : upper;
};

export default function CollectionPage({
  products = [],
  initialCategory,
  activeCategory,
  searchQuery = '',
  onSelectCategory,
  onSelectProduct,
  onOpenDetailPage,
  onAddToCart,
  onOpenCart,
  formatIDR,
  wishlist: externalWishlist,
  wishlistItems,
  onToggleWishlist
}) {
  const incomingCategory = normalizeCategory(initialCategory ?? activeCategory ?? 'ALL');
  const [selectedCategory, setSelectedCategory] = useState(incomingCategory);
  const [selectedColorHex, setSelectedColorHex] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);
  const [priceRange, setPriceRange] = useState('all');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState('featured');
  const [hoveredId, setHoveredId] = useState(null);
  const [localWishlist, setLocalWishlist] = useState([]);
  const [quickAddedId, setQuickAddedId] = useState(null);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const activeWishlist = wishlistItems ?? externalWishlist;
  const openProductHandler = onOpenDetailPage ?? onSelectProduct;

  const wishlistIds = useMemo(() => {
    if (Array.isArray(activeWishlist)) {
      return activeWishlist.map((item) =>
        typeof item === 'object' && item !== null ? item.id : item
      );
    }
    return localWishlist;
  }, [activeWishlist, localWishlist]);

  useEffect(() => {
    setSelectedCategory(normalizeCategory(initialCategory ?? activeCategory ?? 'ALL'));
  }, [initialCategory, activeCategory]);

  const formatMoney = (val) =>
    formatIDR
      ? formatIDR(val)
      : new Intl.NumberFormat('id-ID', {
          style: 'currency',
          currency: 'IDR',
          maximumFractionDigits: 0
        }).format(val || 0);

  const categories = useMemo(() => {
    const raw = products
      .map((p) => (p.category || 'ACTIVEWEAR').toUpperCase())
      .filter(Boolean);
    return ['ALL', ...Array.from(new Set(raw))];
  }, [products]);

  const availableSizes = useMemo(() => {
    const set = new Set(DEFAULT_SIZES);
    products.forEach((p) => {
      if (Array.isArray(p.sizes)) {
        p.sizes.forEach((s) => set.add(String(s).toUpperCase()));
      }
    });
    return Array.from(set);
  }, [products]);

  const filteredProducts = useMemo(() => {
    const query = String(searchQuery || '').trim().toLowerCase();

    const list = products.filter((p) => {
      const cat = (p.category || 'ACTIVEWEAR').toUpperCase();
      if (selectedCategory !== 'ALL' && cat !== selectedCategory) return false;

      if (query) {
        const matchName = (p.name || '').toLowerCase().includes(query);
        const matchCat = cat.toLowerCase().includes(query);
        const matchDesc = (p.description || '').toLowerCase().includes(query);
        if (!matchName && !matchCat && !matchDesc) return false;
      }

      if (selectedColorHex) {
        const hasColor = Array.isArray(p.colors)
          ? p.colors.some(
              (c) => (c.hex || '').toLowerCase() === selectedColorHex.toLowerCase()
            )
          : false;
        if (!hasColor) return false;
      }

      if (selectedSize) {
        const sizes = Array.isArray(p.sizes)
          ? p.sizes.map((s) => String(s).toUpperCase())
          : DEFAULT_SIZES;
        if (!sizes.includes(selectedSize)) return false;
      }

      const price = Number(p.price) || 0;
      if (priceRange === 'under_250' && price >= 250000) return false;
      if (priceRange === '250_500' && (price < 250000 || price > 500000)) return false;
      if (priceRange === 'over_500' && price <= 500000) return false;

      const stock = Number(p.stock ?? 20);
      if (inStockOnly && stock <= 0) return false;

      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price_asc') sorted.sort((a, b) => (a.price || 0) - (b.price || 0));
    else if (sortBy === 'price_desc') sorted.sort((a, b) => (b.price || 0) - (a.price || 0));
    else if (sortBy === 'name_asc')
      sorted.sort((a, b) => (a.name || '').localeCompare(b.name || ''));

    return sorted;
  }, [
    products,
    selectedCategory,
    searchQuery,
    selectedColorHex,
    selectedSize,
    priceRange,
    inStockOnly,
    sortBy
  ]);

  const handleCategoryClick = (cat) => {
    const normalized = normalizeCategory(cat);
    setSelectedCategory(normalized);
    if (onSelectCategory) onSelectCategory(normalized);
  };

  const handleClearFilters = () => {
    setSelectedCategory('ALL');
    setSelectedColorHex(null);
    setSelectedSize(null);
    setPriceRange('all');
    setInStockOnly(false);
    setSortBy('featured');
    if (onSelectCategory) onSelectCategory('ALL');
  };

  const toggleWishlist = (e, prod) => {
    e.preventDefault();
    e.stopPropagation();

    if (typeof onToggleWishlist === 'function') {
      onToggleWishlist(prod);
    }

    setLocalWishlist((prev) =>
      prev.includes(prod.id) ? prev.filter((item) => item !== prod.id) : [...prev, prod.id]
    );
  };

  const handleQuickAddSize = (e, prod, size) => {
    e.preventDefault();
    e.stopPropagation();

    const firstColor = prod.colors?.[0] || {
      name: 'Default',
      hex: '#3E000D',
      img: ''
    };
    const primaryImg = firstColor.img || prod.gallery?.[0] || prod.img || '';
    const unitPrice = Number(prod.price) || 0;

    const cartPayload = {
      ...prod,
      id: prod.id,
      productId: prod.id,
      name: prod.name,
      price: unitPrice,
      color: firstColor.name,
      selectedColor: firstColor.name,
      size,
      selectedSize: size,
      quantity: 1,
      qty: 1,
      img: primaryImg,
      image: primaryImg
    };

    if (typeof onAddToCart === 'function') {
      if (onAddToCart.length >= 3) {
        onAddToCart(prod, firstColor, size);
      } else {
        onAddToCart(cartPayload);
      }
    }

    setQuickAddedId(`${prod.id}-${size}`);
    setTimeout(() => setQuickAddedId(null), 1200);

    if (typeof onOpenCart === 'function') {
      onOpenCart();
    }
  };

  const renderFilterSidebar = () => (
    <div className="space-y-6 text-left">
      <div className="space-y-2.5">
        <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#2B0009]">
          Colour
        </h3>
        <div className="flex flex-wrap gap-2">
          {COLOR_FILTERS.map((col) => {
            const active = selectedColorHex === col.hex;
            return (
              <button
                key={col.label}
                type="button"
                onClick={() => setSelectedColorHex(active ? null : col.hex)}
                className={`cursor-pointer inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] border transition-colors ${
                  active
                    ? 'bg-[#2B0009] text-[#FEEDD3] border-[#2B0009] font-semibold'
                    : 'bg-white text-[#2B0009]/80 border-[#2B0009]/20 hover:border-[#2B0009]'
                }`}
              >
                <span
                  className="w-2.5 h-2.5 rounded-full border border-black/20 shrink-0"
                  style={{ backgroundColor: col.hex }}
                />
                <span>{col.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-2.5">
        <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#2B0009]">
          Size
        </h3>
        <div className="grid grid-cols-3 gap-1.5 max-w-[180px]">
          {availableSizes.map((sz) => {
            const active = selectedSize === sz;
            return (
              <button
                key={sz}
                type="button"
                onClick={() => setSelectedSize(active ? null : sz)}
                className={`cursor-pointer py-1.5 rounded-full text-[11px] font-semibold border transition-colors ${
                  active
                    ? 'bg-[#2B0009] text-[#FEEDD3] border-[#2B0009]'
                    : 'bg-white text-[#2B0009]/80 border-[#2B0009]/20 hover:border-[#2B0009]'
                }`}
              >
                {sz}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-2">
        <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#2B0009]">
          Price
        </h3>
        <div className="space-y-1.5 text-xs text-[#2B0009]/85">
          {[
            { id: 'all', label: 'All prices' },
            { id: 'under_250', label: `Under ${formatMoney(250000)}` },
            { id: '250_500', label: `${formatMoney(250000)} – ${formatMoney(500000)}` },
            { id: 'over_500', label: `Over ${formatMoney(500000)}` }
          ].map((opt) => (
            <label key={opt.id} className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={priceRange === opt.id}
                onChange={() => setPriceRange(opt.id)}
                className="accent-[#2B0009] rounded"
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#2B0009]">
          Availability
        </h3>
        <label className="flex items-center gap-2 text-xs text-[#2B0009]/85 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => setInStockOnly(e.target.checked)}
            className="accent-[#2B0009] rounded"
          />
          <span>In stock only</span>
        </label>
      </div>

      <button
        type="button"
        onClick={handleClearFilters}
        className="cursor-pointer text-xs font-semibold underline underline-offset-4 text-[#2B0009]/80 hover:text-[#2B0009]"
      >
        Clear all filters
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F7F3EA] text-[#1E1412] py-8 sm:py-10 px-4 sm:px-8 lg:px-12 text-left">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="space-y-3">
          <div className="text-[11px] text-[#1E1412]/55 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <span>Home</span>
              <span>›</span>
              <span className="text-[#1E1412] font-medium">Collection</span>
            </div>
            {wishlistIds.length > 0 && (
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#1A0D10]">
                <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
                <span>{wishlistIds.length} saved</span>
              </span>
            )}
          </div>

          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#1E1412]/65">
            {filteredProducts.length} PIECES, CURATED FOR DAILY MOVEMENT
          </p>

          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-[#1A0D10]">
            The <span className="font-serif italic font-normal">collection.</span>
          </h1>

          <p className="text-sm text-[#1E1412]/70 max-w-xl leading-relaxed">
            Every piece is crafted with breathable stretch and clean tailoring for effortless comfort
            from studio sessions to everyday wear.
          </p>

          <div className="flex flex-wrap items-center gap-2 pt-2">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              const label =
                cat === 'ALL' ? 'All pieces' : cat.charAt(0) + cat.slice(1).toLowerCase();
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategoryClick(cat)}
                  className={`cursor-pointer px-4 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                    active
                      ? 'bg-[#1A0D10] text-[#FEEDD3] border-[#1A0D10]'
                      : 'bg-white text-[#1A0D10] border-[#1A0D10]/20 hover:border-[#1A0D10]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex lg:hidden items-center justify-between border-y border-[#1A0D10]/10 py-3">
          <span className="text-xs font-semibold">{filteredProducts.length} items</span>
          <button
            type="button"
            onClick={() => setMobileFilterOpen((v) => !v)}
            className="cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#1A0D10]/25 bg-white text-xs font-semibold"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Filters</span>
          </button>
        </div>

        {mobileFilterOpen && (
          <div className="lg:hidden bg-white border border-[#1A0D10]/15 rounded-2xl p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold uppercase tracking-wider">Filter Products</span>
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                className="cursor-pointer p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {renderFilterSidebar()}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <aside className="hidden lg:block lg:col-span-3 pr-2">{renderFilterSidebar()}</aside>

          <div className="lg:col-span-9 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-[#1E1412]/70">
                <strong className="font-bold text-[#1A0D10]">{filteredProducts.length}</strong> items
              </p>

              <div className="flex items-center gap-2 text-xs">
                <span className="text-[#1E1412]/60">Sort</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-white border border-[#1A0D10]/20 rounded-full px-3.5 py-1.5 text-xs font-semibold text-[#1A0D10] outline-none cursor-pointer"
                >
                  <option value="featured">Featured</option>
                  <option value="price_asc">Price: Low to High</option>
                  <option value="price_desc">Price: High to Low</option>
                  <option value="name_asc">Name: A – Z</option>
                </select>
              </div>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="bg-white border border-[#1A0D10]/15 rounded-2xl p-12 text-center space-y-3">
                <p className="text-sm font-semibold text-[#1A0D10]">
                  Tidak ada produk yang cocok dengan filter ini.
                </p>
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="cursor-pointer px-4 py-2 rounded-full bg-[#1A0D10] text-[#FEEDD3] text-xs font-semibold"
                >
                  Reset Filter
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((prod) => {
                  const isHovered = hoveredId === prod.id;
                  const primaryImg =
                    prod.colors?.[0]?.img ||
                    prod.gallery?.[0] ||
                    prod.img ||
                    'https://images.unsplash.com/photo-1506152983158-b4a74a01c721?q=80&w=800&auto=format&fit=crop';
                  const hoverImg = prod.gallery?.[1] || prod.colors?.[1]?.img || primaryImg;
                  const sizes =
                    Array.isArray(prod.sizes) && prod.sizes.length > 0
                      ? prod.sizes
                      : ['XS', 'S', 'M', 'L', 'XL'];
                  const isSaved = wishlistIds.includes(prod.id);

                  return (
                    <article
                      key={prod.id}
                      onMouseEnter={() => setHoveredId(prod.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      onClick={() => openProductHandler && openProductHandler(prod)}
                      className={`cursor-pointer bg-white border border-[#1A0D10] p-3.5 flex flex-col justify-between transition-shadow duration-150 ${
                        isHovered ? 'shadow-[6px_6px_0px_#1A0D10]' : ''
                      }`}
                    >
                      <div className="space-y-3">
                        <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#EFEAE0]">
                          <img
                            src={isHovered ? hoverImg : primaryImg}
                            alt={prod.name}
                            className="w-full h-full object-cover object-center"
                          />

                          {prod.tag && (
                            <span className="absolute top-2.5 left-2.5 z-10 bg-[#F6C84C] text-[#1A0D10] text-[9px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-sm">
                              {prod.tag}
                            </span>
                          )}

                          <button
                            type="button"
                            onMouseDown={(e) => e.stopPropagation()}
                            onClick={(e) => toggleWishlist(e, prod)}
                            aria-pressed={isSaved}
                            aria-label={isSaved ? 'Remove from wishlist' : 'Save to wishlist'}
                            className={`cursor-pointer absolute top-2.5 right-2.5 z-30 w-8 h-8 rounded-full flex items-center justify-center border transition-colors ${
                              isSaved
                                ? 'bg-rose-50 border-rose-300 text-rose-500'
                                : 'bg-white/95 border-black/10 text-[#1A0D10] hover:bg-white'
                            }`}
                          >
                            <Heart
                              className={`w-4 h-4 ${
                                isSaved ? 'fill-rose-500 text-rose-500' : ''
                              }`}
                            />
                          </button>

                          {isHovered && (
                            <div
                              onClick={(e) => e.stopPropagation()}
                              onMouseDown={(e) => e.stopPropagation()}
                              className="absolute inset-x-3 bottom-3 z-20 rounded-2xl bg-[#191615]/95 text-white px-3 py-2.5 shadow-lg"
                            >
                              <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] font-semibold">
                                <span className="text-white/65 mr-1">Quick add</span>
                                {sizes.map((sz) => {
                                  const addedKey = `${prod.id}-${sz}`;
                                  const justAdded = quickAddedId === addedKey;
                                  return (
                                    <button
                                      key={sz}
                                      type="button"
                                      onClick={(e) => handleQuickAddSize(e, prod, sz)}
                                      className="cursor-pointer px-1.5 py-0.5 rounded hover:bg-white/15 hover:text-[#FEEDD3] transition-colors"
                                    >
                                      {justAdded ? `✓ ${sz}` : sz}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          )}
                        </div>

                        <div className="text-[11px] tracking-wider text-[#1A0D10]">★★★★★</div>

                        <div className="flex items-center justify-between gap-2">
                          <h2 className="text-sm font-bold text-[#1A0D10] truncate">
                            {prod.name}
                          </h2>
                          {Array.isArray(prod.colors) && prod.colors.length > 0 && (
                            <div className="flex items-center gap-1 shrink-0">
                              {prod.colors.slice(0, 4).map((c, i) => (
                                <span
                                  key={i}
                                  title={c.name}
                                  className="w-2.5 h-2.5 rounded-full border border-black/20"
                                  style={{ backgroundColor: c.hex || '#3E000D' }}
                                />
                              ))}
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="pt-2 flex items-center gap-2">
                        <span className="text-xs font-semibold text-[#1A0D10]/85">
                          {formatMoney(prod.price)}
                        </span>
                        {prod.originalPrice && (
                          <span className="text-[11px] line-through text-[#1A0D10]/45">
                            {formatMoney(prod.originalPrice)}
                          </span>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}