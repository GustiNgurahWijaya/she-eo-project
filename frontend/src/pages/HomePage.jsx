import React, { useEffect, useMemo, useState } from 'react';
import {
  Sparkles,
  Heart,
  ArrowRight,
  Zap,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play
} from 'lucide-react';

const DEFAULT_LOGO_PNG = '/she-eo-logo.png';

const HERO_SLIDES = [
  {
    id: 'slide-1',
    eyebrow: 'SHE~EO STUDIO • DAILY RITUAL',
    titleLine1: 'MOVE WITH',
    titleLine2: 'QUIET POWER.',
    subtitle:
      'Squat-proof 4-way stretch crafted in Deep Burgundy & Sand Cream for training, errands, and everything in between.',
    ctaPrimary: 'Shop Collection',
    ctaSecondary: 'Build Set (-15%)',
    targetCategory: 'ACTIVEWEAR',
    img: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=1400&auto=format&fit=crop',
    lookTag: 'LOOK 01 • SCULPT & FLOW'
  },
  {
    id: 'slide-2',
    eyebrow: 'LIMITED CAPSULE • SAND & WINE',
    titleLine1: 'BUILT FOR',
    titleLine2: 'EVERYDAY FLOW.',
    subtitle:
      'Second-skin compression that stays put without digging in—designed so you never have to choose between comfort and poise.',
    ctaPrimary: 'Explore Sets',
    ctaSecondary: 'Smart Size Fit',
    targetCategory: 'ACTIVEWEAR',
    img: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=1400&auto=format&fit=crop',
    lookTag: 'LOOK 02 • STUDIO TO STREET'
  },
  {
    id: 'slide-3',
    eyebrow: 'MIX & MATCH • CURATED PAIRINGS',
    titleLine1: 'YOUR PACE.',
    titleLine2: 'YOUR SIGNATURE.',
    subtitle:
      'Mix tops and bottoms in matching tones and unlock bundle savings automatically in your bag.',
    ctaPrimary: 'Mix & Match',
    ctaSecondary: 'All Pieces',
    targetCategory: 'All',
    img: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=1400&auto=format&fit=crop',
    lookTag: 'LOOK 03 • EDITORIAL LAYER'
  }
];

const MOVEMENT_CARDS = [
  {
    key: 'move',
    title: 'Move & Sweat',
    badge: 'HIGH IMPACT',
    desc: 'Gym, HIIT & high-output sessions. Lock-in support with breathable 4-way stretch.',
    cta: 'Explore Move',
    category: 'ACTIVEWEAR',
    img: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=1000&auto=format&fit=crop'
  },
  {
    key: 'flow',
    title: 'Flow & Restore',
    badge: 'LOW IMPACT & FLEX',
    desc: 'Pilates, yoga & stretching. Cloud-soft second-skin feel with zero waistband dig.',
    cta: 'Explore Flow',
    category: 'ACTIVEWEAR',
    img: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=1000&auto=format&fit=crop'
  },
  {
    key: 'offduty',
    title: 'Off-Duty & Lounge',
    badge: 'ATHLEISURE LUXE',
    desc: 'Café runs, travel & rest days. Effortless layers in signature Sand Cream & Wine.',
    cta: 'Explore Off-Duty',
    category: 'All',
    img: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=1000&auto=format&fit=crop'
  }
];

const FEATURED_DUO_CARDS = [
  {
    key: 'activewear',
    badge: 'KATEGORI',
    badgeClass: 'bg-[#A67832] text-white',
    title: 'Activewear',
    category: 'ACTIVEWEAR',
    img: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=1200&auto=format&fit=crop'
  },
  {
    key: 'casual-lounge',
    badge: 'BARU',
    badgeClass: 'bg-[#36000B] text-[#FEEDD3]',
    title: 'Casual & Lounge',
    category: 'All',
    img: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=1200&auto=format&fit=crop'
  }
];

const DEFAULT_PRODUCTS = [
  {
    id: 'aura-sculpt-set',
    name: 'Aura Sculpt Bra & Legging Set',
    category: 'ACTIVEWEAR',
    price: 330650,
    originalPrice: 389000,
    discount: '-15%',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      {
        name: 'Sand Cream',
        hex: '#FEEDD3',
        img: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=900&auto=format&fit=crop'
      }
    ],
    gallery: [
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=900&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=900&auto=format&fit=crop'
    ]
  },
  {
    id: 'cobalt-speed-runner-set',
    name: 'Cobalt Speed Runner Set',
    category: 'ACTIVEWEAR',
    price: 279200,
    originalPrice: 349000,
    discount: '-20%',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      {
        name: 'Burgundy & Berry',
        hex: '#7A1C32',
        img: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=900&auto=format&fit=crop'
      }
    ],
    gallery: [
      'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=900&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=900&auto=format&fit=crop'
    ]
  },
  {
    id: 'power-core-compression-set',
    name: 'Power Core Compression Set',
    category: 'ACTIVEWEAR',
    price: 269100,
    originalPrice: 299000,
    discount: '-10%',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      {
        name: 'Editorial Sky',
        hex: '#7CA5C8',
        img: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=900&auto=format&fit=crop'
      }
    ],
    gallery: [
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=900&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=900&auto=format&fit=crop'
    ]
  },
  {
    id: 'seamless-flex-ribbed-leggings',
    name: 'Seamless Flex Ribbed Leggings',
    category: 'ACTIVEWEAR',
    price: 249000,
    originalPrice: null,
    discount: null,
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      {
        name: 'Sand Cream',
        hex: '#FEEDD3',
        img: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=900&auto=format&fit=crop'
      }
    ],
    gallery: [
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=900&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=900&auto=format&fit=crop'
    ]
  }
];

function SheEoSwirlMark({ className = 'w-11 h-11 sm:w-12 sm:h-12 text-[#FEEDD3]' }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M44 13C36 8 23 11 22 19C21 26 32 29 39 33C46 37 47 45 38 49C31 52 22 50 17 46"
        stroke="currentColor"
        strokeWidth="5.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M27 25C18 28 14 35 18 40C22 45 33 41 34 34C35 28 28 24 23 22"
        stroke="currentColor"
        strokeWidth="4.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ManifestoBrandLockup({ logoSrc = DEFAULT_LOGO_PNG, variant = 'cream' }) {
  const [imgFailed, setImgFailed] = useState(false);
  const isCream = variant === 'cream';
  const textColor = isCream ? '#FEEDD3' : '#3E000D';

  useEffect(() => {
    setImgFailed(false);
  }, [logoSrc]);

  return (
    <div className="flex items-center space-x-2.5 select-none">
      <div className="h-9 w-9 sm:h-11 sm:w-11 shrink-0 overflow-hidden flex items-center justify-center">
        {!imgFailed && logoSrc ? (
          <img
            src={logoSrc}
            alt="she~eo logo"
            onError={() => setImgFailed(true)}
            className={`w-full h-full object-contain scale-[2.8] origin-center transition-all duration-300 ${
              isCream
                ? 'brightness-0 invert sepia-[.25] saturate-[4] hue-rotate-[-20deg]'
                : ''
            }`}
          />
        ) : (
          <SheEoSwirlMark
            className={`w-9 h-9 sm:w-11 sm:h-11 ${
              isCream ? 'text-[#FEEDD3]' : 'text-[#3E000D]'
            }`}
          />
        )}
      </div>
      <div className="flex flex-col leading-none text-left">
        <span
          className="font-serif text-2xl font-normal tracking-tight"
          style={{ color: textColor }}
        >
          she<span className="text-sm px-0.5 opacity-80">~</span>eo
        </span>
        <span
          className="text-[8px] uppercase tracking-[0.28em] opacity-75 font-sans"
          style={{ color: textColor }}
        >
          WEAR ON REPEAT
        </span>
      </div>
    </div>
  );
}

export default function HomePage({
  products = [],
  wishlist = [],
  logoSrc = DEFAULT_LOGO_PNG,
  brandLogo = null,
  onNavigate,
  onSelectCategory,
  onSelectProduct,
  onAddToCart,
  onOpenCart,
  onToggleWishlist,
  formatIDR
}) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [hoveredId, setHoveredId] = useState(null);
  const [localWishlist, setLocalWishlist] = useState([]);
  const [quickAddedKey, setQuickAddedKey] = useState(null);

  const resolvedLogoSrc = logoSrc || DEFAULT_LOGO_PNG;

  useEffect(() => {
    if (!isPlaying) return undefined;
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [isPlaying]);

  const catalog = products.length > 0 ? products : DEFAULT_PRODUCTS;
  const featuredBestsellers = useMemo(() => catalog.slice(0, 4), [catalog]);
  const activeSlide = HERO_SLIDES[slideIdx] || HERO_SLIDES[0];

  const savedIds = useMemo(() => {
    if (Array.isArray(wishlist) && wishlist.length > 0) {
      return wishlist.map((w) => (typeof w === 'object' && w !== null ? w.id : w));
    }
    return localWishlist;
  }, [wishlist, localWishlist]);

  const formatMoney = (val) =>
    formatIDR
      ? formatIDR(val)
      : new Intl.NumberFormat('id-ID', {
          style: 'currency',
          currency: 'IDR',
          maximumFractionDigits: 0
        }).format(val || 0);

  const goTo = (page, category = null) => {
    if (category && typeof onSelectCategory === 'function') {
      onSelectCategory(category);
    }
    if (typeof onNavigate === 'function') {
      onNavigate(page, category || 'All');
    }
  };

  const handleToggleHeart = (e, prod) => {
    e.preventDefault();
    e.stopPropagation();
    if (typeof onToggleWishlist === 'function') {
      onToggleWishlist(prod);
    }
    setLocalWishlist((prev) =>
      prev.includes(prod.id) ? prev.filter((id) => id !== prod.id) : [...prev, prod.id]
    );
  };

  const handleQuickAddSize = (e, prod, size) => {
    e.preventDefault();
    e.stopPropagation();

    const firstColor = prod.colors?.[0] || { name: 'Sand Cream', hex: '#FEEDD3', img: '' };
    const primaryImg = firstColor.img || prod.gallery?.[0] || prod.img || '';
    const unitPrice = Number(prod.price) || 0;

    const payload = {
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
        onAddToCart(payload);
      }
    }

    setQuickAddedKey(`${prod.id}-${size}`);
    setTimeout(() => setQuickAddedKey(null), 1100);

    if (typeof onOpenCart === 'function') {
      onOpenCart();
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F3EA] text-[#1A0D10] text-left">
      {/* FULL-BLEED CAMPAIGN HERO */}
      <section className="relative bg-[#1B0207] text-[#FEEDD3] overflow-hidden">
        <div className="relative min-h-[calc(100dvh-42px)] lg:min-h-[calc(100vh-42px)] flex items-end">
          <img
            src={activeSlide.img}
            alt={activeSlide.titleLine1}
            className="absolute inset-0 w-full h-full object-cover object-top sm:object-center"
          />

          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(24,2,6,0.34) 0%, rgba(24,2,6,0.56) 52%, rgba(20,1,5,0.94) 100%)'
            }}
          />

          <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-8 pb-10 sm:pb-12 pt-28 flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#FEEDD3]/15 border border-[#FEEDD3]/25 px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#FEEDD3] mb-3">
              <Sparkles className="w-3 h-3 text-[#E6B87D]" />
              <span>{activeSlide.eyebrow}</span>
            </div>

            <h1 className="font-black uppercase tracking-tight text-4xl sm:text-6xl lg:text-7xl text-white leading-[0.98]">
              {activeSlide.titleLine1}{' '}
              <span className="font-serif italic font-normal lowercase tracking-normal text-[#FEEDD3] block sm:inline">
                {activeSlide.titleLine2.toLowerCase()}
              </span>
            </h1>

            <p className="text-xs sm:text-sm text-[#FEEDD3]/85 max-w-xl mt-3.5 leading-relaxed">
              {activeSlide.subtitle}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-2.5 mt-6">
              <button
                type="button"
                onClick={() => goTo('shop', activeSlide.targetCategory)}
                className="cursor-pointer rounded-full bg-[#FEEDD3] hover:bg-white text-[#2B0009] px-5 py-2 text-xs font-extrabold transition-colors"
              >
                {activeSlide.ctaPrimary}
              </button>

              <button
                type="button"
                onClick={() => goTo('bundle')}
                className="cursor-pointer inline-flex items-center gap-1.5 rounded-full bg-[#2B0009]/85 hover:bg-[#2B0009] border border-[#FEEDD3]/35 text-[#FEEDD3] px-5 py-2 text-xs font-bold transition-colors"
              >
                <Zap className="w-3.5 h-3.5 text-[#E6B87D]" />
                <span>{activeSlide.ctaSecondary}</span>
              </button>
            </div>

            <div className="flex items-center gap-2 mt-6">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSlideIdx(idx)}
                  aria-label={`Slide ${idx + 1}`}
                  className={`cursor-pointer h-1.5 rounded-full transition-all ${
                    slideIdx === idx ? 'w-6 bg-[#FEEDD3]' : 'w-1.5 bg-[#FEEDD3]/40'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-1.5 absolute bottom-5 right-6 z-20">
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              aria-label={isPlaying ? 'Pause slides' : 'Play slides'}
              className="cursor-pointer w-8 h-8 rounded-full bg-[#240007]/85 border border-[#FEEDD3]/25 text-[#FEEDD3] flex items-center justify-center hover:bg-[#240007]"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            </button>
            <button
              type="button"
              onClick={() =>
                setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
              }
              aria-label="Previous slide"
              className="cursor-pointer w-8 h-8 rounded-full bg-[#240007]/85 border border-[#FEEDD3]/25 text-[#FEEDD3] flex items-center justify-center hover:bg-[#240007]"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length)}
              aria-label="Next slide"
              className="cursor-pointer w-8 h-8 rounded-full bg-[#240007]/85 border border-[#FEEDD3]/25 text-[#FEEDD3] flex items-center justify-center hover:bg-[#240007]"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* SIGNATURE CAMPAIGN STRIP */}
      <div
        onClick={() => goTo('bundle')}
        className="cursor-pointer bg-[#FEEDD3] text-[#2B0009] border-b border-[#2B0009]/15 px-4 py-2.5 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.18em]">
          <span className="truncate">SHE~EO • WEAR ON REPEAT</span>
          <span className="hidden md:inline text-[#6E1228]">
            BUNDLE ANY TOP + BOTTOM & SAVE 15% AUTOMATICALLY
          </span>
          <span className="inline-flex items-center gap-1 shrink-0 underline underline-offset-4">
            <span>BUILD SET</span>
            <ArrowRight className="w-3 h-3" />
          </span>
        </div>
      </div>

      {/* SHOP BY MOVEMENT & LIFESTYLE (VISUAL FIRST) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 pt-14 sm:pt-16 pb-4 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#6E1228]">
              TAILORED TO YOUR RHYTHM
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1A0D10] mt-1">
              Shop by Movement & Lifestyle
            </h2>
          </div>
          <p className="text-xs text-[#1A0D10]/70 max-w-sm">
            Engineered silhouettes that transition effortlessly from high-output training to slow
            everyday moments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {MOVEMENT_CARDS.map((item) => (
            <div
              key={item.key}
              onClick={() => goTo('shop', item.category)}
              className="cursor-pointer group relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#240007] flex items-end"
            >
              <img
                src={item.img}
                alt={item.title}
                className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(20,1,5,0.05) 35%, rgba(20,1,5,0.88) 100%)'
                }}
              />

              <div className="relative z-10 p-5 sm:p-6 w-full space-y-2 text-[#FEEDD3]">
                <span className="inline-block rounded-full bg-[#FEEDD3] text-[#2B0009] text-[9px] font-extrabold uppercase tracking-[0.16em] px-2.5 py-0.5">
                  {item.badge}
                </span>
                <h3 className="font-serif text-2xl font-bold text-white leading-tight">
                  {item.title}
                </h3>
                <p className="text-xs text-[#FEEDD3]/80 leading-relaxed line-clamp-2">
                  {item.desc}
                </p>
                <div className="pt-1.5 inline-flex items-center gap-1.5 text-xs font-extrabold text-[#FEEDD3] group-hover:text-white">
                  <span>{item.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* BESTSELLERS + TWO-COLUMN CATEGORY SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-14 sm:py-20 space-y-12">
        <div className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#6E1228]">
                CURATED ESSENTIALS • {activeSlide.lookTag}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1A0D10] mt-1">
                Most Empowering Bestsellers
              </h2>
            </div>

            <button
              type="button"
              onClick={() => goTo('shop', 'All')}
              className="cursor-pointer inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#1A0D10] hover:opacity-75 transition-opacity"
            >
              <span>VIEW ALL PRODUCT</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredBestsellers.map((prod) => {
              const isHovered = hoveredId === prod.id;
              const primaryImg =
                prod.colors?.[0]?.img ||
                prod.gallery?.[0] ||
                prod.img ||
                DEFAULT_PRODUCTS[0].gallery[0];
              const insetImg = prod.gallery?.[1] || prod.colors?.[1]?.img || primaryImg;
              const sizes =
                Array.isArray(prod.sizes) && prod.sizes.length > 0
                  ? prod.sizes
                  : ['XS', 'S', 'M', 'L', 'XL'];
              const isSaved = savedIds.includes(prod.id);

              return (
                <article
                  key={prod.id}
                  onMouseEnter={() => setHoveredId(prod.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onClick={() => onSelectProduct && onSelectProduct(prod)}
                  className="cursor-pointer group flex flex-col justify-between space-y-2.5"
                >
                  <div className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden bg-[#EAE4D7]">
                    <img
                      src={isHovered ? insetImg : primaryImg}
                      alt={prod.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />

                    {prod.discount && (
                      <span className="absolute top-3 left-3 z-10 rounded-full bg-[#2B0009] text-[#FEEDD3] text-[10px] font-bold px-2.5 py-0.5">
                        {prod.discount}
                      </span>
                    )}

                    <button
                      type="button"
                      onMouseDown={(e) => e.stopPropagation()}
                      onClick={(e) => handleToggleHeart(e, prod)}
                      aria-pressed={isSaved}
                      aria-label={isSaved ? 'Remove from wishlist' : 'Save to wishlist'}
                      className={`cursor-pointer absolute top-3 right-3 z-30 w-7 h-7 rounded-full flex items-center justify-center transition-colors ${
                        isSaved
                          ? 'bg-rose-500 text-white'
                          : 'bg-white/85 text-[#1A0D10] hover:bg-white'
                      }`}
                    >
                      <Heart className={`w-3.5 h-3.5 ${isSaved ? 'fill-white' : ''}`} />
                    </button>

                    <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-white shadow absolute bottom-3 left-3 z-10 bg-[#1A0D10]">
                      <img src={insetImg} alt="" className="w-full h-full object-cover" />
                    </div>

                    {isHovered && (
                      <div
                        onClick={(e) => e.stopPropagation()}
                        onMouseDown={(e) => e.stopPropagation()}
                        className="absolute inset-x-3 bottom-3 z-20 rounded-xl bg-[#191615]/95 text-white px-2.5 py-2 flex items-center justify-center gap-2 text-[10px] font-bold shadow-lg"
                      >
                        <span className="text-white/60">Quick add</span>
                        {sizes.map((sz) => {
                          const key = `${prod.id}-${sz}`;
                          const added = quickAddedKey === key;
                          return (
                            <button
                              key={sz}
                              type="button"
                              onClick={(e) => handleQuickAddSize(e, prod, sz)}
                              className="cursor-pointer px-1.5 py-0.5 rounded hover:bg-white/15 hover:text-[#FEEDD3] transition-colors"
                            >
                              {added ? `✓ ${sz}` : sz}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  <div className="space-y-0.5 pt-1">
                    <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#6E1228]/75">
                      {prod.category || 'ACTIVEWEAR'}
                    </p>
                    <h3 className="text-sm font-bold text-[#1A0D10] truncate">{prod.name}</h3>
                    <div className="flex items-center gap-2 text-xs pt-0.5">
                      <span className="font-bold text-[#1A0D10]">{formatMoney(prod.price)}</span>
                      {prod.originalPrice && (
                        <span className="text-[11px] line-through text-[#1A0D10]/45">
                          {formatMoney(prod.originalPrice)}
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* TWO-COLUMN FEATURED BANNER BELOW BESTSELLERS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
          {FEATURED_DUO_CARDS.map((card) => (
            <div
              key={card.key}
              onClick={() => goTo('shop', card.category)}
              className="cursor-pointer group relative aspect-[16/9] rounded-2xl overflow-hidden bg-[#240007] flex items-end"
            >
              <img
                src={card.img}
                alt={card.title}
                className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(20,1,5,0.08) 35%, rgba(20,1,5,0.86) 100%)'
                }}
              />

              <div className="relative z-10 p-5 sm:p-7 w-full space-y-2">
                <span
                  className={`inline-block rounded-sm text-[9px] font-extrabold uppercase tracking-[0.16em] px-2.5 py-1 ${card.badgeClass}`}
                >
                  {card.badge}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white leading-tight">
                  {card.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SHE~EO MANIFESTO */}
      <section className="bg-[#160206] text-[#FEEDD3] py-16 sm:py-20 px-4 sm:px-8 text-center">
        <div className="max-w-3xl mx-auto space-y-4">
          <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-[#E6B87D]">
            THE SHE~EO MANIFESTO
          </p>
          <blockquote className="font-serif italic text-2xl sm:text-4xl text-[#FEEDD3] leading-snug">
            “Every woman is the CEO of her own journey. We design activewear that moves with
            your ambition, strength, and grace.”
          </blockquote>

          <div className="pt-5 flex items-center justify-center">
            {brandLogo ? (
              brandLogo
            ) : (
              <ManifestoBrandLockup logoSrc={resolvedLogoSrc} variant="cream" />
            )}
          </div>
        </div>
      </section>
    </div>
  );
}