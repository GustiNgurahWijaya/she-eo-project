import React, { useState, useRef, useEffect } from 'react';
import {
  ShoppingBag,
  Heart,
  Search,
  Sparkles,
  Ruler,
  X,
  User,
  LogOut,
  Settings,
  Package,
  ChevronDown,
  LayoutDashboard
} from 'lucide-react';
import HomePage from './pages/HomePage';
import CollectionPage from './pages/CollectionPage';
import BundlePage from './pages/BundlePage';
import ClubPage from './pages/ClubPage';
import OrderHistoryPage from './pages/OrderHistoryPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import ProductDetailPage from './pages/ProductDetailPage';
import FitCalculatorModal from './components/FitCalculatorModal';
import AuthModal from './components/AuthModal';
import WishlistDrawer from './components/WishlistDrawer';
import MembershipPaymentModal from './components/MembershipPaymentModal';
import ProductQuickViewModal from './components/ProductQuickViewModal';
import CheckoutModal from './components/CheckoutModal';
import OrderHistoryModal from './components/OrderHistoryModal';

// --- BRAND LOGO COMPONENT ---
const SheEoLogo = ({ className = "h-10", variant = "cream" }) => {
  const isCream = variant === "cream";
  const textColor = isCream ? "#FEEDD3" : "#3E000D";

  return (
    <div className={`flex items-center space-x-2.5 select-none ${className}`}>
      <div className="h-9 w-9 sm:h-11 sm:w-11 shrink-0 overflow-hidden flex items-center justify-center">
        <img
          src="/she-eo-logo.png"
          alt="she~eo logo"
          className={`w-full h-full object-contain scale-[2.8] origin-center transition-all duration-300 ${isCream
            ? "brightness-0 invert sepia-[.25] saturate-[4] hue-rotate-[-20deg]"
            : ""
            }`}
        />
      </div>
      <div className="flex flex-col leading-none text-left">
        <span className="font-serif text-2xl font-normal tracking-tight" style={{ color: textColor }}>
          she<span className="text-sm px-0.5 opacity-80">~</span>eo
        </span>
        <span className="text-[8px] uppercase tracking-[0.28em] opacity-75 font-sans" style={{ color: textColor }}>
          WEAR ON REPEAT
        </span>
      </div>
    </div>
  );
};

const MOCK_PRODUCTS = [
  {
    id: 'p1',
    name: 'Aura Sculpt Bra & Legging Set',
    category: 'ACTIVEWEAR',
    price: 330650,
    originalPrice: 389000,
    discount: '-15%',
    tag: 'Best Seller',
    stock: 24,
    material: '78% Nylon, 22% Spandex • Matte Interlock 4-Way Stretch',
    careGuide: 'Cuci lembut dengan air dingin, hindari pemutih & pengering panas, jemur teduh.',
    gallery: [
      'https://images.unsplash.com/photo-1506152983158-b4a74a01c721?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=800&auto=format&fit=crop'
    ],
    colors: [
      { name: 'Burgundy Executive', hex: '#3E000D', img: 'https://images.unsplash.com/photo-1506152983158-b4a74a01c721?q=80&w=800&auto=format&fit=crop' },
      { name: 'Sand Cream', hex: '#FEEDD3', img: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=800&auto=format&fit=crop' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    description: 'Squat-proof, 4-way stretch, ultra-high compression waistband for ultimate confidence.'
  },
  {
    id: 'p2',
    name: 'Cobalt Speed Runner Set',
    category: 'ACTIVEWEAR',
    price: 279200,
    originalPrice: 349000,
    discount: '-20%',
    stock: 18,
    material: '75% Polyamide, 25% Elastane • Breathable Sweat-Wicking Knit',
    careGuide: 'Cuci dengan air dingin, jangan direndam lama, hindari setrika panas.',
    gallery: [
      'https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=800&auto=format&fit=crop'
    ],
    colors: [{ name: 'Cobalt Blue', hex: '#1D4ED8', img: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=800&auto=format&fit=crop' }],
    sizes: ['XS', 'S', 'M', 'L'],
    description: 'Breathable padding, crossed strap design for max mobility without dig-in.'
  },
  {
    id: 'p3',
    name: 'Power Core Compression Set',
    category: 'ACTIVEWEAR',
    price: 269100,
    originalPrice: 299000,
    discount: '-10%',
    stock: 30,
    material: '80% Micro-Nylon, 20% Spandex • Cloud-Soft Brushed Finish',
    careGuide: 'Cuci lembut dengan air dingin, keringkan di tempat teduh.',
    gallery: [
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1506152983158-b4a74a01c721?q=80&w=800&auto=format&fit=crop'
    ],
    colors: [{ name: 'Onyx Black', hex: '#141414', img: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=800&auto=format&fit=crop' }],
    sizes: ['S', 'M', 'L'],
    description: 'Cloud-soft feel made for Yoga, Pilates, and slow morning stretches.'
  },
  {
    id: 'p4',
    name: 'Seamless Flex Ribbed Leggings',
    category: 'ACTIVEWEAR',
    price: 249000,
    originalPrice: null,
    discount: null,
    stock: 15,
    material: '76% Ribbed Nylon, 24% Spandex • Sculpting Seamless Rib',
    careGuide: 'Cuci terpisah dengan air dingin, hindari pemutih.',
    gallery: [
      'https://images.unsplash.com/photo-1506152983158-b4a74a01c721?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=800&auto=format&fit=crop'
    ],
    colors: [{ name: 'Deep Onyx', hex: '#141414', img: 'https://images.unsplash.com/photo-1506152983158-b4a74a01c721?q=80&w=800&auto=format&fit=crop' }],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    description: 'Flattering split-hem flare cut designed to elongate your silhouette effortlessly.'
  }
];

const INITIAL_PROMOS = [
  {
    id: 'promo-1',
    code: 'SHEACTIVE15',
    title: 'Mix & Match Executive Bundle',
    discountPercent: 15,
    targetLabel: 'Set & Bundle',
    active: true
  }
];

const ENABLE_ORDERS_API = false;

const ROUTE_TO_PAGE = {
  '/': 'home',
  '/shop': 'shop',
  '/bundle': 'bundle',
  '/club': 'club',
  '/orders': 'orders',
  '/admin': 'admin'
};

const PAGE_TO_ROUTE = {
  home: '/',
  shop: '/shop',
  bundle: '/bundle',
  club: '/club',
  orders: '/orders',
  admin: '/admin'
};

const parseInitialRoute = () => {
  const cleanPath = window.location.pathname.replace(/\/+$/, '') || '/';
  if (cleanPath.startsWith('/product/')) {
    const productId = decodeURIComponent(cleanPath.replace('/product/', ''));
    return { page: 'product-detail', productId };
  }
  return { page: ROUTE_TO_PAGE[cleanPath] || 'home', productId: null };
};

export default function App() {
  const initialRoute = parseInitialRoute();
  const [currentPage, setCurrentPage] = useState(initialRoute.page);
  const [selectedProductId, setSelectedProductId] = useState(initialRoute.productId);
  const [activeCategoryFilter, setActiveCategoryFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [products, setProducts] = useState(MOCK_PRODUCTS);
  const [promos, setPromos] = useState(INITIAL_PROMOS);
  const [isScrolled, setIsScrolled] = useState(false);

  // Cart, Wishlist, & Modals States
  const [cartItems, setCartItems] = useState([]);
  const [wishlistItems, setWishlistItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isSizeModalOpen, setIsSizeModalOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [isCheckingAuth, setIsCheckingAuth] = useState(() => Boolean(localStorage.getItem('token')));
  const [toastMessage, setToastMessage] = useState(null);

  // Mobile Menu & Selected Tier States
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedTierForAuth, setSelectedTierForAuth] = useState(null);

  // Dropdown Profil State & Ref
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [selectedPaymentTier, setSelectedPaymentTier] = useState(null);

  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isOrderHistoryOpen, setIsOrderHistoryOpen] = useState(false);
  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem('sheeo_orders');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const isAdminUser = Boolean(
    currentUser && ['admin', 'superadmin'].includes((currentUser.role || '').toLowerCase())
  );
  const isAdminWorkspace = currentPage === 'admin' && isAdminUser;
  const isTransparentTop = !isAdminWorkspace && currentPage === 'home' && !isScrolled;

  const selectedProduct =
    products.find((p) => String(p.id) === String(selectedProductId)) || products[0] || null;

  // Pantau posisi scroll untuk efek transparan di atas lalu solid saat di-scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Verifikasi Sesi User via API /me saat pertama kali dimuat
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      setIsCheckingAuth(false);
      return;
    }

    fetch('http://127.0.0.1:8000/api/v1/auth/me', {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Accept': 'application/json'
      }
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setCurrentUser(data.data);
        } else {
          localStorage.removeItem('token');
        }
      })
      .catch(err => console.error("Gagal memuat sesi user:", err))
      .finally(() => setIsCheckingAuth(false));
  }, []);

  // Jaga agar rute /admin hanya bisa diakses oleh role admin / superadmin
  useEffect(() => {
    if (!isCheckingAuth && currentPage === 'admin' && !isAdminUser) {
      setCurrentPage('home');
      if (currentUser) {
        showToast('Akses ditolak. Halaman Admin Dashboard khusus Admin & Superadmin.');
      }
    }
  }, [isCheckingAuth, currentPage, isAdminUser, currentUser]);

  // Sinkronkan URL path browser dengan currentPage + dukung tombol Back/Forward browser
  useEffect(() => {
    const targetPath =
      currentPage === 'product-detail' && selectedProductId
        ? `/product/${encodeURIComponent(selectedProductId)}`
        : PAGE_TO_ROUTE[currentPage] || '/';

    const cleanCurrentPath = window.location.pathname.replace(/\/+$/, '') || '/';
    if (cleanCurrentPath !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
  }, [currentPage, selectedProductId]);

  useEffect(() => {
    const handlePopState = () => {
      const next = parseInitialRoute();
      setCurrentPage(next.page);
      setSelectedProductId(next.productId);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Simpan riwayat pesanan ke localStorage sebagai cadangan mode simulasi
  useEffect(() => {
    try {
      localStorage.setItem('sheeo_orders', JSON.stringify(orders));
    } catch (err) {
      console.warn('Gagal menyimpan riwayat pesanan ke localStorage:', err);
    }
  }, [orders]);

  // Sinkronisasi riwayat pesanan dari backend Laravel bila endpoint sudah tersedia
  const fetchOrdersFromApi = async () => {
    if (!ENABLE_ORDERS_API) return;
    const token = localStorage.getItem('token');
    if (!token) return;
    try {
      const res = await fetch('http://127.0.0.1:8000/api/v1/orders', {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'application/json'
        }
      });
      if (res.ok) {
        const data = await res.json();
        const list = Array.isArray(data) ? data : data.data;
        if (Array.isArray(list) && list.length > 0) {
          setOrders(list);
        }
      }
    } catch (err) {
      console.warn('Endpoint GET /api/v1/orders belum tersedia, memakai data lokal:', err);
    }
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsProfileDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const formatIDR = (val) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val);
  };

  const handleNavigate = (page, category = 'All') => {
    if (page === 'admin' && !isAdminUser) {
      showToast('Akses ditolak. Menu ini khusus untuk Admin & Superadmin.');
      setCurrentPage('home');
      return;
    }
    setCurrentPage(page);
    setActiveCategoryFilter(category);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenProductDetail = (prod) => {
    if (!prod?.id) return;
    setSelectedProductId(prod.id);
    setCurrentPage('product-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLoginSuccess = (userData) => {
    setCurrentUser(userData);
    const roleLower = (userData?.role || '').toLowerCase();
    if (['admin', 'superadmin'].includes(roleLower)) {
      setCurrentPage('admin');
      showToast(`Selamat datang, ${userData.name}! Masuk ke Admin Dashboard.`);
    }
  };

  const handleLogout = () => {
    const token = localStorage.getItem('token');
    if (token) {
      fetch('http://127.0.0.1:8000/api/v1/auth/logout', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Accept': 'application/json'
        }
      }).catch(err => console.error('Logout error:', err));
    }
    localStorage.removeItem('token');
    setCurrentUser(null);
    setIsProfileDropdownOpen(false);
    if (currentPage === 'admin') {
      setCurrentPage('home');
    }
    showToast('Berhasil keluar (Logout). Sampai jumpa!');
  };

  // Handler pemilihan tier dari ClubPage (Support Register Baru & Upgrade Real-Time)
  const handleSelectTier = (tierObj) => {
    if (!currentUser) {
      setSelectedTierForAuth(tierObj);
      setIsAuthModalOpen(true);
    } else {
      setSelectedPaymentTier(tierObj);
      setIsPaymentModalOpen(true);
    }
  };

  const handlePaymentSuccess = async (targetTier) => {
    const token = localStorage.getItem('token');
    showToast(`Pembayaran Sukses! Mengaktifkan ${targetTier.name} Member...`);

    try {
      const response = await fetch('http://127.0.0.1:8000/api/v1/auth/upgrade-tier', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
          'Accept': 'application/json'
        },
        body: JSON.stringify({ tier: targetTier.id })
      });

      const data = await response.json();

      if (data.success) {
        setCurrentUser(data.data.user);
        showToast(`Selamat! Akun Anda kini berstatus ${targetTier.name} Member.`);
      } else {
        showToast(data.message || 'Gagal memperbarui status keanggotaan.');
      }
    } catch (error) {
      console.error('Upgrade error:', error);
      showToast('Terjadi kesalahan saat verifikasi server.');
    }
  };

  const handleToggleWishlist = (product) => {
    setWishlistItems((prev) => {
      const exists = prev.some((item) => item.id === product.id);
      if (exists) {
        showToast(`"${product.name}" dihapus dari wishlist.`);
        return prev.filter((item) => item.id !== product.id);
      }
      showToast(`"${product.name}" disimpan ke wishlist!`);
      return [...prev, product];
    });
  };

  const handleMarkOrderReceived = async (targetOrder) => {
    const targetCode = targetOrder.order_code;

    setOrders((prev) =>
      prev.map((ord) =>
        ord.order_code === targetCode ? { ...ord, status: 'completed' } : ord
      )
    );
    showToast(`Pesanan ${targetCode} ditandai sudah diterima.`);

    const token = localStorage.getItem('token');
    if (targetOrder.id && token) {
      try {
        await fetch(`http://127.0.0.1:8000/api/v1/orders/${targetOrder.id}/complete`, {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
            Authorization: `Bearer ${token}`
          }
        });
      } catch (err) {
        console.warn('Endpoint update status pesanan belum aktif, status diperbarui lokal:', err);
      }
    }
  };

  const handlePayPendingOrder = (targetOrder) => {
    const targetCode = targetOrder.order_code;

    setOrders((prev) =>
      prev.map((ord) =>
        ord.order_code === targetCode ? { ...ord, status: 'paid_simulated' } : ord
      )
    );
    showToast(`Pembayaran simulasi untuk ${targetCode} berhasil dikonfirmasi.`);
  };

  const handleUpdateOrderStatus = async (targetOrder, nextStatus, trackingNote = '') => {
    const targetCode = targetOrder.order_code;
    setOrders((prev) =>
      prev.map((ord) =>
        ord.order_code === targetCode
          ? {
              ...ord,
              status: nextStatus,
              tracking_note: trackingNote?.trim() ? trackingNote.trim() : ord.tracking_note
            }
          : ord
      )
    );
    showToast(`Status pesanan ${targetCode} diperbarui menjadi "${nextStatus}".`);

    const token = localStorage.getItem('token');
    if (targetOrder.id && token) {
      try {
        await fetch(`http://127.0.0.1:8000/api/v1/admin/orders/${targetOrder.id}/status`, {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({ status: nextStatus, tracking_note: trackingNote })
        });
      } catch (err) {
        console.warn('Endpoint admin order status belum aktif, diperbarui lokal:', err);
      }
    }
  };

  const handleOrderCreated = (newOrder) => {
    setOrders((prev) => [newOrder, ...prev]);
    setCartItems([]);

    const orderedItems = Array.isArray(newOrder?.items) ? newOrder.items : [];
    if (orderedItems.length > 0) {
      const qtyByProductId = orderedItems.reduce((acc, item) => {
        const key = String(item.product_id ?? item.id ?? '');
        if (!key) return acc;
        acc[key] = (acc[key] || 0) + (Number(item.quantity) || 1);
        return acc;
      }, {});

      setProducts((prev) =>
        prev.map((prod) => {
          const soldQty = qtyByProductId[String(prod.id)] || 0;
          if (!soldQty) return prod;
          const currentStock = Number(prod.stock ?? 20);
          return {
            ...prod,
            stock: Math.max(0, currentStock - soldQty)
          };
        })
      );
    }

    showToast(`Pesanan ${newOrder.order_code} berhasil dibuat & stok diperbarui!`);
  };

  const handleAddProduct = (newProd) => {
    setProducts((prev) => [newProd, ...prev]);
    showToast(`Produk "${newProd.name}" ditambahkan ke katalog.`);
  };

  const handleUpdateProduct = (updatedProd) => {
    setProducts((prev) => prev.map((p) => (p.id === updatedProd.id ? updatedProd : p)));
    showToast(`Produk "${updatedProd.name}" diperbarui.`);
  };

  const handleDeleteProduct = (productId) => {
    setProducts((prev) => prev.filter((p) => p.id !== productId));
    showToast('Produk dihapus dari katalog.');
  };

  const handleAddPromo = (newPromo) => {
    setPromos((prev) => [newPromo, ...prev]);
    showToast(`Promo "${newPromo.code}" berhasil dibuat.`);
  };

  const handleTogglePromo = (promoId) => {
    setPromos((prev) =>
      prev.map((pr) => (pr.id === promoId ? { ...pr, active: !pr.active } : pr))
    );
  };

  const handleDeletePromo = (promoId) => {
    setPromos((prev) => prev.filter((pr) => pr.id !== promoId));
    showToast('Promo dihapus.');
  };

  const addToCart = (product, colorObj, sizeStr) => {
    const availableStock = Number(product.stock ?? 20);
    if (availableStock <= 0) {
      showToast(`Stok "${product.name}" sedang habis.`);
      return;
    }

    const itemKey = `${product.id}-${colorObj.name}-${sizeStr}`;
    const existingIndex = cartItems.findIndex((ci) => ci.key === itemKey);

    if (existingIndex > -1) {
      const updated = [...cartItems];
      updated[existingIndex].quantity += 1;
      setCartItems(updated);
    } else {
      setCartItems([
        ...cartItems,
        {
          key: itemKey,
          id: product.id,
          product_id: product.id,
          name: product.name,
          price: product.price,
          color: colorObj.name,
          size: sizeStr,
          quantity: 1,
          img: colorObj.img || colorObj.colors?.[0]?.img
        }
      ]);
    }
    showToast(`Ditambahkan "${product.name}" ke Tas Belanja!`);
    setIsCartOpen(true);
  };

  const updateQuantity = (key, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.key === key) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean)
    );
  };

  const cartTotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#3E000D] text-[#FEEDD3] font-sans flex flex-col selection:bg-[#FEEDD3] selection:text-[#3E000D]">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#141414] text-[#FEEDD3] px-5 py-3 rounded-xl shadow-2xl flex items-center space-x-3 border border-[#FEEDD3]/30 animate-bounce">
          <Sparkles className="w-5 h-5 text-[#FEEDD3]" />
          <span className="text-xs font-medium tracking-wide">{toastMessage}</span>
        </div>
      )}

      {/* TOP ANNOUNCEMENT BAR + HEADER NAVBAR GLOBAL */}
      {!isAdminWorkspace && (
        <div
          className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
            isTransparentTop
              ? 'bg-gradient-to-b from-[#160105]/85 via-[#160105]/35 to-transparent'
              : 'bg-[#2B0009]/95 backdrop-blur-md border-b border-[#FEEDD3]/15 shadow-lg'
          }`}
        >
          {/* TOP ANNOUNCEMENT BAR */}
          <div
            className={`text-[9px] sm:text-[10px] py-1.5 px-4 text-center tracking-[0.2em] uppercase font-medium transition-colors duration-300 truncate ${
              isTransparentTop
                ? 'text-[#FEEDD3]/85'
                : 'bg-[#210006] text-[#FEEDD3]/80 border-b border-[#FEEDD3]/10'
            }`}
          >
            EXECUTIVE PRIVILEGE: COMPLIMENTARY EXPRESS SHIPPING ACROSS INDONESIA • WEAR ON REPEAT
          </div>

          {/* MAIN HEADER */}
          <header className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-2 sm:gap-4">
            {/* Logo & Mobile Hamburger Menu */}
            <div className="flex items-center space-x-3 lg:space-x-8 shrink-0">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="cursor-pointer lg:hidden p-1.5 text-[#FEEDD3] hover:text-white transition-colors"
                title="Menu"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {isMobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>

              <div onClick={() => handleNavigate('home')} className="cursor-pointer flex items-center group shrink-0">
                <SheEoLogo className="h-7 sm:h-9 transition-transform duration-300 group-hover:scale-105" variant="cream" />
              </div>

              {/* Menu Desktop */}
              <nav className="hidden lg:flex items-center space-x-5 xl:space-x-7 text-xs uppercase tracking-[0.15em] font-medium text-[#FEEDD3]">
                <button
                  onClick={() => handleNavigate('home')}
                  className={`cursor-pointer hover:text-white transition-all py-1 whitespace-nowrap ${currentPage === 'home' ? 'font-bold border-b-2 border-[#FEEDD3]' : 'opacity-80 hover:opacity-100'}`}
                >
                  Home
                </button>
                <button
                  onClick={() => handleNavigate('shop')}
                  className={`cursor-pointer hover:text-white transition-all py-1 whitespace-nowrap ${currentPage === 'shop' ? 'font-bold border-b-2 border-[#FEEDD3]' : 'opacity-80 hover:opacity-100'}`}
                >
                  Collection
                </button>
                <button
                  onClick={() => handleNavigate('bundle')}
                  className={`cursor-pointer hover:text-white transition-all py-1 flex items-center space-x-2 group whitespace-nowrap ${currentPage === 'bundle' ? 'font-bold border-b-2 border-[#FEEDD3]' : 'opacity-80 hover:opacity-100'}`}
                >
                  <span>Mix & Match</span>
                  <span className="bg-[#FEEDD3] text-[#3E000D] text-[9px] px-1.5 py-0.5 rounded font-black tracking-normal">
                    SAVE 15%
                  </span>
                </button>
                <button
                  onClick={() => handleNavigate('club')}
                  className={`cursor-pointer hover:text-white transition-all py-1 whitespace-nowrap ${currentPage === 'club' ? 'font-bold border-b-2 border-[#FEEDD3]' : 'opacity-80 hover:opacity-100'}`}
                >
                  She EO Club
                </button>
              </nav>
            </div>

            {/* Right Action Icons & Search */}
            <div className="flex items-center space-x-2 sm:space-x-4 shrink-0">
              <div className="relative hidden xl:block w-44">
                <input
                  type="text"
                  placeholder="Search collection..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    if (currentPage !== 'shop') handleNavigate('shop');
                  }}
                  className="w-full bg-[#190207]/60 text-xs text-[#FEEDD3] rounded-full pl-9 pr-4 py-2 border border-[#FEEDD3]/20 focus:border-[#FEEDD3] outline-none"
                />
                <Search className="w-3.5 h-3.5 text-[#FEEDD3]/60 absolute left-3 top-2.5" />
              </div>

              <button
                onClick={() => setIsSizeModalOpen(true)}
                className="cursor-pointer hidden sm:flex items-center space-x-1.5 text-xs bg-[#FEEDD3] hover:bg-white text-[#3E000D] px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-full font-bold transition-all shadow-md shrink-0 whitespace-nowrap"
              >
                <Ruler className="w-3.5 h-3.5" />
                <span>Smart Fit</span>
              </button>

              {/* Tombol User / Profile Dropdown & VIP Digital Card */}
              <div className="relative" ref={dropdownRef}>
                {currentUser ? (
                  <button
                    onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                    className="cursor-pointer bg-[#2B0009]/85 border border-[#FEEDD3]/30 hover:border-[#FEEDD3] px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-full flex items-center space-x-1.5 sm:space-x-2 transition-all whitespace-nowrap"
                  >
                    <User className="w-4 h-4 text-[#FEEDD3] shrink-0" />
                    <span className="text-[11px] sm:text-xs font-semibold tracking-wide text-[#FEEDD3] max-w-[80px] sm:max-w-[120px] truncate">
                      {currentUser.name}
                    </span>
                    <ChevronDown className={`w-3.5 h-3.5 text-[#FEEDD3] transition-transform duration-200 shrink-0 ${isProfileDropdownOpen ? 'rotate-180' : ''}`} />
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setSelectedTierForAuth(null);
                      setIsAuthModalOpen(true);
                    }}
                    className="cursor-pointer bg-[#2B0009]/85 border border-[#FEEDD3]/30 hover:border-[#FEEDD3] px-3 sm:px-4 py-1.5 sm:py-2 rounded-full flex items-center space-x-1.5 transition-all whitespace-nowrap text-[#FEEDD3]"
                  >
                    <User className="w-4 h-4 text-[#FEEDD3] shrink-0" />
                    <span className="text-xs font-semibold">Login</span>
                  </button>
                )}

                {currentUser && isProfileDropdownOpen && (
                  <div className="absolute right-0 mt-3 w-72 bg-[#2B0009] border border-[#FEEDD3]/20 rounded-3xl shadow-2xl p-4 z-50 text-left backdrop-blur-md space-y-4">
                    {/* DIGITAL VIP MEMBER CARD */}
                    <div className="relative overflow-hidden bg-gradient-to-br from-[#3E000D] via-[#2B0009] to-[#141414] rounded-2xl p-4 border border-[#FEEDD3]/30 shadow-inner">
                      <div className="flex items-center justify-between mb-3">
                        <span className="font-serif text-sm font-bold tracking-wider text-[#FEEDD3]">she~eo</span>
                        <span className="text-[9px] uppercase tracking-[0.2em] bg-[#FEEDD3]/15 text-[#FEEDD3] px-2 py-0.5 rounded-full font-bold border border-[#FEEDD3]/20">
                          {isAdminUser ? (currentUser.role || 'ADMIN').toUpperCase() : 'VIP MEMBER'}
                        </span>
                      </div>
                      <div className="space-y-1 my-2">
                        <p className="text-[9px] uppercase tracking-wider text-[#FEEDD3]/60">Member Name</p>
                        <p className="text-sm font-bold text-[#FEEDD3] truncate">{currentUser.name}</p>
                      </div>
                      <div className="flex items-end justify-between mt-4 pt-2 border-t border-[#FEEDD3]/10">
                        <div>
                          <p className="text-[8px] uppercase tracking-wider text-[#FEEDD3]/60">Member ID</p>
                          <p className="text-xs font-mono font-bold tracking-widest text-[#FEEDD3]">
                            {currentUser.member_id || 'SHE-EO-2026'}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-[8px] uppercase tracking-wider text-[#FEEDD3]/60">Tier Status</p>
                          <p className="text-xs font-bold text-[#FEEDD3] uppercase">
                            {currentUser.tier || 'Associate'}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <button
                        type="button"
                        onClick={() => { setIsProfileDropdownOpen(false); showToast('Membuka Pengaturan Profil...'); }}
                        className="w-full flex items-center space-x-3 px-3 py-2 rounded-xl text-xs text-[#FEEDD3]/90 hover:bg-[#3E000D] transition-colors cursor-pointer text-left"
                      >
                        <Settings className="w-4 h-4" />
                        <span>Pengaturan Akun</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setIsProfileDropdownOpen(false);
                          handleNavigate('orders');
                        }}
                        className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs text-[#FEEDD3]/90 hover:bg-[#3E000D] transition-colors cursor-pointer text-left"
                      >
                        <span className="flex items-center space-x-3">
                          <Package className="w-4 h-4" />
                          <span>Riwayat Pesanan</span>
                        </span>
                        {orders.length > 0 && (
                          <span className="bg-[#FEEDD3] text-[#3E000D] text-[10px] font-extrabold px-2 py-0.5 rounded-full">
                            {orders.length}
                          </span>
                        )}
                      </button>
                      {isAdminUser && (
                        <button
                          type="button"
                          onClick={() => {
                            setIsProfileDropdownOpen(false);
                            handleNavigate('admin');
                          }}
                          className="w-full flex items-center space-x-3 px-3 py-2 rounded-xl text-xs text-[#FEEDD3] font-semibold hover:bg-[#3E000D] transition-colors cursor-pointer text-left"
                        >
                          <LayoutDashboard className="w-4 h-4" />
                          <span>Admin Dashboard</span>
                        </button>
                      )}
                    </div>

                    <div className="border-t border-[#FEEDD3]/10 pt-2">
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center space-x-3 px-3 py-2 rounded-xl text-xs text-red-300 hover:bg-red-950/40 transition-colors text-left font-medium cursor-pointer"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Keluar (Logout)</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Wishlist Button */}
              <button
                onClick={() => setIsWishlistOpen(true)}
                className="cursor-pointer p-1.5 sm:p-2 text-[#FEEDD3] hover:text-white relative shrink-0"
                title="Wishlist"
              >
                <Heart className="w-5 h-5" />
                {wishlistItems.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-[#FEEDD3] text-[#3E000D] text-[9px] font-extrabold w-3.5 h-3.5 rounded-full flex items-center justify-center">
                    {wishlistItems.length}
                  </span>
                )}
              </button>

              {/* Cart Button */}
              <button
                onClick={() => setIsCartOpen(true)}
                className="cursor-pointer relative bg-[#FEEDD3] text-[#3E000D] p-2 sm:p-2.5 rounded-full hover:bg-white transition-all shadow-md flex items-center justify-center shrink-0"
              >
                <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-[#141414] text-[#FEEDD3] text-[9px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center border border-[#FEEDD3]">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </header>

          {/* MOBILE DROPDOWN MENU */}
          {isMobileMenuOpen && (
            <div className="lg:hidden bg-[#2B0009] border-t border-[#FEEDD3]/15 px-6 py-5 space-y-4 text-left animate-fadeIn">
              <nav className="flex flex-col space-y-3 text-xs uppercase tracking-[0.18em] font-medium text-[#FEEDD3]">
                <button
                  onClick={() => { handleNavigate('home'); setIsMobileMenuOpen(false); }}
                  className={`py-2 text-left transition-colors ${currentPage === 'home' ? 'font-bold text-white border-l-2 border-[#FEEDD3] pl-3' : 'opacity-80'}`}
                >
                  Home
                </button>
                <button
                  onClick={() => { handleNavigate('shop'); setIsMobileMenuOpen(false); }}
                  className={`py-2 text-left transition-colors ${currentPage === 'shop' ? 'font-bold text-white border-l-2 border-[#FEEDD3] pl-3' : 'opacity-80'}`}
                >
                  Collection
                </button>
                <button
                  onClick={() => { handleNavigate('bundle'); setIsMobileMenuOpen(false); }}
                  className={`py-2 text-left transition-colors flex items-center justify-between ${currentPage === 'bundle' ? 'font-bold text-white border-l-2 border-[#FEEDD3] pl-3' : 'opacity-80'}`}
                >
                  <span>Mix & Match</span>
                  <span className="bg-[#FEEDD3] text-[#3E000D] text-[9px] px-1.5 py-0.5 rounded font-black">
                    SAVE 15%
                  </span>
                </button>
                <button
                  onClick={() => { handleNavigate('club'); setIsMobileMenuOpen(false); }}
                  className={`py-2 text-left transition-colors ${currentPage === 'club' ? 'font-bold text-white border-l-2 border-[#FEEDD3] pl-3' : 'opacity-80'}`}
                >
                  She EO Club
                </button>
                {isAdminUser && (
                  <button
                    onClick={() => { handleNavigate('admin'); setIsMobileMenuOpen(false); }}
                    className={`py-2 text-left transition-colors ${currentPage === 'admin' ? 'font-bold text-white border-l-2 border-[#FEEDD3] pl-3' : 'opacity-80'}`}
                  >
                    Admin Dashboard
                  </button>
                )}
              </nav>

              <div className="pt-3 border-t border-[#FEEDD3]/10">
                <button
                  onClick={() => { setIsSizeModalOpen(true); setIsMobileMenuOpen(false); }}
                  className="w-full flex items-center justify-center space-x-2 text-xs bg-[#FEEDD3] text-[#3E000D] py-2.5 rounded-full font-bold shadow"
                >
                  <Ruler className="w-3.5 h-3.5" />
                  <span>Smart Fit Calculator</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ROUTING HALAMAN MAIN */}
      <main className={`flex-grow ${!isAdminWorkspace && currentPage !== 'home' ? 'pt-24 sm:pt-28' : ''}`}>
        {currentPage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            products={products}
            onAddToCart={addToCart}
            formatIDR={formatIDR}
          />
        )}

        {currentPage === 'shop' && (
          <CollectionPage
            products={products}
            onAddToCart={addToCart}
            formatIDR={formatIDR}
            initialCategory={activeCategoryFilter}
            searchQuery={searchQuery}
            wishlistItems={wishlistItems}
            onToggleWishlist={handleToggleWishlist}
            onQuickView={(prod) => setQuickViewProduct(prod)}
            onOpenDetailPage={handleOpenProductDetail}
          />
        )}

        {currentPage === 'product-detail' && (
          <ProductDetailPage
            product={selectedProduct}
            allProducts={products}
            onAddToCart={addToCart}
            onSelectProduct={handleOpenProductDetail}
            onOpenSizeCalculator={() => setIsSizeModalOpen(true)}
            isWishlisted={
              selectedProduct ? wishlistItems.some((item) => item.id === selectedProduct.id) : false
            }
            onToggleWishlist={handleToggleWishlist}
            formatIDR={formatIDR}
            onBack={() => handleNavigate('shop')}
          />
        )}

        {currentPage === 'bundle' && (
          <BundlePage
            products={products}
            onAddToCart={addToCart}
            formatIDR={formatIDR}
          />
        )}

        {currentPage === 'club' && (
          <ClubPage
            onSelectTier={handleSelectTier}
            currentUser={currentUser}
            showToast={showToast}
          />
        )}

        {currentPage === 'orders' && (
          <OrderHistoryPage
            orders={orders}
            onSyncOrders={fetchOrdersFromApi}
            onMarkReceived={handleMarkOrderReceived}
            onPayPendingOrder={handlePayPendingOrder}
            formatIDR={formatIDR}
            onGoToShop={() => handleNavigate('shop')}
            onBack={() => handleNavigate('home')}
          />
        )}

        {isAdminWorkspace && (
          <AdminDashboardPage
            currentUser={currentUser}
            orders={orders}
            products={products}
            promos={promos}
            onUpdateOrderStatus={handleUpdateOrderStatus}
            onAddProduct={handleAddProduct}
            onUpdateProduct={handleUpdateProduct}
            onDeleteProduct={handleDeleteProduct}
            onAddPromo={handleAddPromo}
            onTogglePromo={handleTogglePromo}
            onDeletePromo={handleDeletePromo}
            onLogout={handleLogout}
            formatIDR={formatIDR}
            onBackToStore={() => handleNavigate('home')}
          />
        )}
      </main>

      {/* CART DRAWER */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end">
          <div className="w-full max-w-md bg-[#3E000D] text-[#FEEDD3] h-full p-6 flex flex-col justify-between shadow-2xl border-l border-[#FEEDD3]/20">
            <div className="flex items-center justify-between border-b border-[#FEEDD3]/15 pb-4">
              <h3 className="font-serif text-xl font-bold text-[#FEEDD3]">Tas Belanja ({cartCount})</h3>
              <button onClick={() => setIsCartOpen(false)} className="cursor-pointer p-1 hover:text-white"><X className="w-5 h-5" /></button>
            </div>

            <div className="flex-grow overflow-y-auto py-4 space-y-4">
              {cartItems.length === 0 ? (
                <p className="text-center text-sm text-[#FEEDD3]/50 py-12">Tas belanja Anda kosong.</p>
              ) : (
                cartItems.map((item) => (
                  <div key={item.key} className="flex items-center space-x-4 bg-[#2B0009] p-3 rounded-2xl border border-[#FEEDD3]/10">
                    <img src={item.img} alt={item.name} className="w-16 h-16 rounded-xl object-cover" />
                    <div className="flex-grow text-left">
                      <h4 className="text-xs font-bold text-[#FEEDD3]">{item.name}</h4>
                      <p className="text-[11px] text-[#FEEDD3]/60">{item.color} | {item.size}</p>
                      <p className="text-xs font-semibold mt-1 text-[#FEEDD3]">{formatIDR(item.price)}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button onClick={() => updateQuantity(item.key, -1)} className="cursor-pointer px-2 py-0.5 bg-[#FEEDD3]/10 text-[#FEEDD3] rounded border border-[#FEEDD3]/20">-</button>
                      <span className="text-xs font-bold">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.key, 1)} className="cursor-pointer px-2 py-0.5 bg-[#FEEDD3]/10 text-[#FEEDD3] rounded border border-[#FEEDD3]/20">+</button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="border-t border-[#FEEDD3]/15 pt-4 space-y-4">
              <div className="flex justify-between font-bold text-base">
                <span>Total:</span>
                <span className="text-[#FEEDD3]">{formatIDR(cartTotal)}</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  if (cartItems.length === 0) {
                    showToast('Tas belanja Anda masih kosong.');
                    return;
                  }
                  setIsCartOpen(false);
                  setIsCheckoutOpen(true);
                }}
                className="cursor-pointer w-full bg-[#FEEDD3] text-[#3E000D] py-3.5 rounded-full font-bold uppercase text-xs hover:bg-white transition shadow-lg"
              >
                Lanjut Pembayaran
              </button>
            </div>
          </div>
        </div>
      )}

      {/* WISHLIST DRAWER */}
      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlistItems={wishlistItems}
        onRemoveFromWishlist={(id) => {
          setWishlistItems((prev) => prev.filter((item) => item.id !== id));
          showToast('Produk dihapus dari wishlist.');
        }}
        onAddToCart={addToCart}
        formatIDR={formatIDR}
      />

      {/* SMART FIT CALCULATOR MODAL */}
      <FitCalculatorModal
        isOpen={isSizeModalOpen}
        onClose={() => setIsSizeModalOpen(false)}
        onSelectSize={(size) => {
          showToast(`Ukuran ${size} berhasil direkomendasikan!`);
        }}
      />

      {/* AUTHENTICATION MODAL (LOGIN & REGISTER) */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => {
          setIsAuthModalOpen(false);
          setSelectedTierForAuth(null);
        }}
        showToast={showToast}
        selectedTier={selectedTierForAuth}
        onLoginSuccess={handleLoginSuccess}
      />

      {/* MODAL CHECKOUT PEMBAYARAN MEMBERSHIP */}
      <MembershipPaymentModal
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        selectedTier={selectedPaymentTier}
        currentUser={currentUser}
        onPaymentSuccess={handlePaymentSuccess}
        formatIDR={formatIDR}
      />

      <ProductQuickViewModal
        isOpen={!!quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        product={quickViewProduct}
        onAddToCart={addToCart}
        onOpenDetailPage={handleOpenProductDetail}
        formatIDR={formatIDR}
        onOpenSizeCalculator={() => setIsSizeModalOpen(true)}
        isWishlisted={
          quickViewProduct ? wishlistItems.some((item) => item.id === quickViewProduct.id) : false
        }
        onToggleWishlist={handleToggleWishlist}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        cartTotal={cartTotal}
        currentUser={currentUser}
        formatIDR={formatIDR}
        showToast={showToast}
        onOrderSuccess={handleOrderCreated}
      />

      <OrderHistoryModal
        isOpen={isOrderHistoryOpen}
        onClose={() => setIsOrderHistoryOpen(false)}
        orders={orders}
        onSyncOrders={fetchOrdersFromApi}
        onMarkReceived={handleMarkOrderReceived}
        onPayPendingOrder={handlePayPendingOrder}
        formatIDR={formatIDR}
        onGoToShop={() => handleNavigate('shop')}
      />

      {/* FOOTER GLOBAL */}
      {!isAdminWorkspace && (
        <footer className="bg-[#2B0009] text-[#FEEDD3] pt-16 pb-8 px-4 sm:px-6 lg:px-8 border-t border-[#FEEDD3]/10 mt-auto">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-[#FEEDD3]/15">
            <div className="md:col-span-5 space-y-4 text-left">
              <SheEoLogo className="h-9" variant="cream" />
              <p className="text-xs text-[#FEEDD3]/80 leading-relaxed font-light max-w-sm">
                Elevated activewear engineered for women who take charge. High-performance compression fabrics, squat-proof reliability, and refined aesthetics.
              </p>
            </div>

            <div className="md:col-span-3 text-left">
              <h4 className="font-serif text-xs font-bold uppercase tracking-[0.2em] mb-4 text-[#FEEDD3]">
                NAVIGATION
              </h4>
              <ul className="space-y-2.5 text-xs text-[#FEEDD3]/80 font-light">
                <li><a href="#shop" onClick={() => handleNavigate('shop')} className="hover:text-white transition-colors">Activewear Collection</a></li>
                <li><a href="#bundle" onClick={() => handleNavigate('bundle')} className="hover:text-white transition-colors">Mix & Match Set</a></li>
                <li><a href="#smartfit" onClick={() => setIsSizeModalOpen(true)} className="hover:text-white transition-colors">Smart Fit Calculator</a></li>
                <li><a href="#club" onClick={() => handleNavigate('club')} className="hover:text-white transition-colors">She EO Club</a></li>
              </ul>
            </div>

            <div className="md:col-span-4 text-left space-y-4">
              <h4 className="font-serif text-xs font-bold uppercase tracking-[0.2em] text-[#FEEDD3]">
                JOIN THE SUITE
              </h4>
              <p className="text-xs text-[#FEEDD3]/80 font-light">
                Subscribe for exclusive previews and 10% off your first order.
              </p>
              <div className="flex items-center space-x-2">
                <input
                  type="email"
                  placeholder="Enter your email..."
                  className="w-full bg-[#FEEDD3]/10 text-xs text-[#FEEDD3] rounded-full px-4 py-3 border border-[#FEEDD3]/20 focus:border-[#FEEDD3] outline-none placeholder-[#FEEDD3]/40"
                />
                <button
                  onClick={() => showToast('Terima kasih telah bergabung dengan She EO Suite!')}
                  className="cursor-pointer bg-[#FEEDD3] text-[#3E000D] px-6 py-3 rounded-full text-xs font-bold tracking-widest uppercase hover:bg-white transition-all shadow"
                >
                  JOIN
                </button>
              </div>
            </div>
          </div>

          <div className="max-w-7xl mx-auto pt-6 text-center text-[11px] text-[#FEEDD3]/60 tracking-wider">
            © {new Date().getFullYear()} she~eo Activewear Inc. All rights reserved. WEAR ON REPEAT.
          </div>
        </footer>
      )}
    </div>
  );
}