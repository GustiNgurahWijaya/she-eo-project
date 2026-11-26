import React, { useMemo, useState } from 'react';
import {
  LayoutGrid,
  Package,
  ShoppingBag,
  Tag,
  Store,
  LogOut,
  Plus,
  Pencil,
  Trash2,
  Truck,
  CheckCircle2,
  Search,
  X,
  ShieldCheck,
  TrendingUp,
  Boxes,
  Percent,
  Sparkles,
  ArrowUpRight,
  Bell,
  Clock
} from 'lucide-react';

const STATUS_BADGE = {
  paid_simulated: { label: 'Paid', style: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30' },
  paid: { label: 'Paid', style: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30' },
  pending: { label: 'Menunggu Bayar', style: 'bg-amber-500/15 text-amber-300 border-amber-500/30' },
  processing: { label: 'Diproses', style: 'bg-sky-500/15 text-sky-300 border-sky-500/30' },
  shipped: { label: 'Dikirim', style: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30' },
  completed: { label: 'Diterima', style: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/40' },
  cancelled: { label: 'Dibatalkan', style: 'bg-rose-500/15 text-rose-300 border-rose-500/30' }
};

const KNOWN_CATEGORIES = ['ACTIVEWEAR', 'CASUAL', 'LOUNGEWEAR', 'ACCESSORIES'];

const EMPTY_PRODUCT_FORM = {
  name: '',
  category: 'ACTIVEWEAR',
  customCategory: '',
  price: '',
  originalPrice: '',
  stock: '20',
  tag: 'New Arrival',
  colorName: 'Burgundy Executive',
  img: 'https://images.unsplash.com/photo-1506152983158-b4a74a01c721?q=80&w=800&auto=format&fit=crop',
  sizesText: 'XS, S, M, L, XL',
  material: '78% Nylon, 22% Spandex • 4-Way Stretch',
  description: ''
};

export default function AdminDashboardPage({
  currentUser,
  orders = [],
  products = [],
  promos = [],
  onUpdateOrderStatus,
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
  onAddPromo,
  onTogglePromo,
  onDeletePromo,
  onLogout,
  formatIDR,
  onBackToStore
}) {
  const [activeNav, setActiveNav] = useState('overview');
  const [chartRange, setChartRange] = useState('7d');
  const [orderFilter, setOrderFilter] = useState('all');
  const [orderSearch, setOrderSearch] = useState('');
  const [shippingNotes, setShippingNotes] = useState({});

  const [showProductForm, setShowProductForm] = useState(false);
  const [editingProductId, setEditingProductId] = useState(null);
  const [productForm, setProductForm] = useState(EMPTY_PRODUCT_FORM);

  const [promoForm, setPromoForm] = useState({
    code: '',
    title: '',
    discountPercent: '15',
    targetLabel: 'Semua Koleksi'
  });

  const formatMoney = (val) =>
    formatIDR
      ? formatIDR(val)
      : new Intl.NumberFormat('id-ID', {
          style: 'currency',
          currency: 'IDR',
          maximumFractionDigits: 0
        }).format(val || 0);

  const validOrders = useMemo(
    () => orders.filter((o) => !['pending', 'cancelled'].includes(o.status)),
    [orders]
  );

  const totalRevenue = useMemo(
    () => validOrders.reduce((sum, o) => sum + (Number(o.total_amount) || 0), 0),
    [validOrders]
  );

  const avgOrderValue = validOrders.length > 0 ? Math.round(totalRevenue / validOrders.length) : 0;
  const totalStock = useMemo(
    () => products.reduce((sum, p) => sum + (Number(p.stock) || 0), 0),
    [products]
  );
  const activePromoCount = useMemo(() => promos.filter((p) => p.active).length, [promos]);

  const lowStockProducts = useMemo(
    () => products.filter((p) => (Number(p.stock) || 0) <= 5),
    [products]
  );

  const pendingPackCount = useMemo(
    () => orders.filter((o) => ['paid_simulated', 'paid', 'processing'].includes(o.status)).length,
    [orders]
  );

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const matchStatus =
        orderFilter === 'all' ||
        (orderFilter === 'need_action' && ['paid_simulated', 'paid', 'processing'].includes(order.status)) ||
        order.status === orderFilter;

      if (!matchStatus) return false;
      if (!orderSearch.trim()) return true;
      const q = orderSearch.toLowerCase();
      return (
        (order.order_code || '').toLowerCase().includes(q) ||
        (order.customer_name || '').toLowerCase().includes(q) ||
        (order.customer_phone || '').toLowerCase().includes(q)
      );
    });
  }, [orders, orderFilter, orderSearch]);

  const chartSeries = useMemo(() => {
    const base = Math.max(totalRevenue, 250000);
    const factorMap = {
      '7d': [0.35, 0.52, 0.44, 0.72, 0.61, 0.88, 1.0],
      '30d': [0.45, 0.62, 0.55, 0.78, 0.84, 0.92, 1.15],
      '12m': [0.3, 0.5, 0.75, 0.68, 0.95, 1.1, 1.3]
    };
    const labelsMap = {
      '7d': ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      '30d': ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'Now'],
      '12m': ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan']
    };
    const factors = factorMap[chartRange] || factorMap['7d'];
    const labels = labelsMap[chartRange] || labelsMap['7d'];

    return labels.map((label, idx) => ({
      label,
      activewear: Math.round(base * 0.62 * factors[idx]),
      casual: Math.round(base * 0.38 * factors[idx])
    }));
  }, [totalRevenue, chartRange]);

  const openCreateProduct = () => {
    setEditingProductId(null);
    setProductForm(EMPTY_PRODUCT_FORM);
    setShowProductForm(true);
    setActiveNav('products');
  };

  const openEditProduct = (prod) => {
    const firstColor = prod.colors?.[0] || {};
    const prodCat = (prod.category || 'ACTIVEWEAR').toUpperCase();
    const isKnown = KNOWN_CATEGORIES.includes(prodCat);

    setEditingProductId(prod.id);
    setProductForm({
      name: prod.name || '',
      category: isKnown ? prodCat : 'CUSTOM',
      customCategory: isKnown ? '' : prod.category || '',
      price: prod.price || '',
      originalPrice: prod.originalPrice || '',
      stock: prod.stock ?? 20,
      tag: prod.tag || '',
      colorName: firstColor.name || 'Burgundy Executive',
      img: firstColor.img || '',
      sizesText: Array.isArray(prod.sizes) ? prod.sizes.join(', ') : 'XS, S, M, L, XL',
      material: prod.material || '78% Nylon, 22% Spandex • 4-Way Stretch',
      description: prod.description || ''
    });
    setShowProductForm(true);
    setActiveNav('products');
  };

  const handleSaveProduct = (e) => {
    e.preventDefault();
    const priceNum = Number(productForm.price);
    if (!productForm.name.trim() || Number.isNaN(priceNum) || priceNum <= 0) return;

    const finalCategory =
      productForm.category === 'CUSTOM'
        ? (productForm.customCategory.trim() || 'CASUAL').toUpperCase()
        : (productForm.category || 'ACTIVEWEAR').toUpperCase();

    const origNum = productForm.originalPrice ? Number(productForm.originalPrice) : null;
    const stockNum = Math.max(0, Number(productForm.stock) || 0);
    const sizes = productForm.sizesText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const existing = products.find((p) => p.id === editingProductId);
    const imgUrl =
      productForm.img.trim() ||
      'https://images.unsplash.com/photo-1506152983158-b4a74a01c721?q=80&w=800&auto=format&fit=crop';

    const colors = [
      {
        name: productForm.colorName.trim() || 'Burgundy Executive',
        hex: existing?.colors?.[0]?.hex || '#3E000D',
        img: imgUrl
      },
      ...(existing?.colors?.slice(1) || [])
    ];

    const payload = {
      id: editingProductId || `p-${Date.now()}`,
      name: productForm.name.trim(),
      category: finalCategory,
      price: priceNum,
      originalPrice: origNum && origNum > priceNum ? origNum : null,
      discount:
        origNum && origNum > priceNum ? `-${Math.round(((origNum - priceNum) / origNum) * 100)}%` : null,
      stock: stockNum,
      tag: productForm.tag.trim() || null,
      material: productForm.material.trim() || '78% Nylon, 22% Spandex • 4-Way Stretch',
      gallery: existing?.gallery?.length
        ? [imgUrl, ...existing.gallery.filter((u) => u !== imgUrl)]
        : [imgUrl],
      colors,
      sizes: sizes.length > 0 ? sizes : ['XS', 'S', 'M', 'L', 'XL'],
      description:
        productForm.description.trim() ||
        `Koleksi ${finalCategory.toLowerCase()} she~eo dengan potongan nyaman untuk aktivitas sehari-hari.`
    };

    if (editingProductId && onUpdateProduct) onUpdateProduct(payload);
    else if (onAddProduct) onAddProduct(payload);

    setShowProductForm(false);
    setEditingProductId(null);
  };

  const handleCreatePromo = (e) => {
    e.preventDefault();
    const pct = Number(promoForm.discountPercent);
    if (!promoForm.title.trim() || Number.isNaN(pct) || pct <= 0 || pct > 90) return;

    if (onAddPromo) {
      onAddPromo({
        id: `promo-${Date.now()}`,
        code: (promoForm.code.trim() || `SHE${pct}`).toUpperCase(),
        title: promoForm.title.trim(),
        discountPercent: pct,
        targetLabel: promoForm.targetLabel.trim() || 'Semua Koleksi',
        active: true
      });
    }
    setPromoForm({ code: '', title: '', discountPercent: '15', targetLabel: 'Semua Koleksi' });
  };

  const navItems = [
    { id: 'overview', label: 'Overview', icon: LayoutGrid },
    { id: 'orders', label: 'Orders', icon: Package, badge: orders.length },
    { id: 'products', label: 'Products & Stock', icon: ShoppingBag, badge: products.length },
    { id: 'promos', label: 'Discounts', icon: Tag, badge: promos.length }
  ];

  const maxVal = Math.max(100000, ...chartSeries.map((d) => d.activewear + d.casual));
  const pointsTotal = chartSeries.map((d, i) => {
    const x = (i / Math.max(1, chartSeries.length - 1)) * 640;
    const y = 210 - ((d.activewear + d.casual) / maxVal) * 175;
    return [x, y];
  });
  const pointsBase = chartSeries.map((d, i) => {
    const x = (i / Math.max(1, chartSeries.length - 1)) * 640;
    const y = 210 - (d.activewear / maxVal) * 175;
    return [x, y];
  });

  const lineFromPts = (pts) =>
    pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ');
  const areaFromPts = (pts) => `${lineFromPts(pts)} L 640 215 L 0 215 Z`;

  return (
    <div className="min-h-screen bg-[#12080B] text-[#F8EFE8] flex flex-col lg:flex-row p-3 sm:p-5 gap-4 sm:gap-5 text-left">
      {/* LEFT SIDEBAR */}
      <aside className="w-full lg:w-64 shrink-0 rounded-3xl bg-[#1B0C11] border border-[#FEEDD3]/12 p-4 sm:p-5 flex flex-col justify-between">
        <div className="space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-[#FEEDD3]/10">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-2xl bg-[#FEEDD3] flex items-center justify-center text-[#2B0009] font-black">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-serif text-xl text-[#FEEDD3] leading-none">she~eo</span>
                  <span className="text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded-md bg-[#FEEDD3]/15 text-[#FEEDD3] font-bold">
                    {(currentUser?.role || 'ADMIN').toUpperCase()}
                  </span>
                </div>
                <p className="text-[10px] text-[#FEEDD3]/50 mt-0.5">Executive Suite</p>
              </div>
            </div>
          </div>

          <div className="space-y-1">
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#FEEDD3]/40 px-3 mb-2 font-bold">
              Store Menu
            </p>
            <nav className="flex lg:flex-col gap-1.5 overflow-x-auto pb-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = activeNav === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveNav(item.id)}
                    className={`cursor-pointer flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-2xl text-xs font-semibold whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-[#3A101B] text-[#FEEDD3] border border-[#FEEDD3]/25'
                        : 'text-[#FEEDD3]/65 hover:text-[#FEEDD3] hover:bg-white/[0.04] border border-transparent'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className="w-4 h-4 shrink-0" />
                      <span>{item.label}</span>
                    </span>
                    {typeof item.badge === 'number' && (
                      <span
                        className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                          active
                            ? 'bg-[#FEEDD3] text-[#2B0009]'
                            : 'bg-[#FEEDD3]/10 text-[#FEEDD3]/75'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="pt-3 border-t border-[#FEEDD3]/10 space-y-1.5">
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#FEEDD3]/40 px-3 mb-1.5 font-bold">
              Quick Actions
            </p>
            {onBackToStore && (
              <button
                type="button"
                onClick={onBackToStore}
                className="cursor-pointer w-full flex items-center justify-between px-3.5 py-2 rounded-2xl text-xs text-[#FEEDD3]/75 hover:text-[#FEEDD3] hover:bg-white/[0.04] transition-colors"
              >
                <span className="flex items-center gap-2.5">
                  <Store className="w-4 h-4" />
                  <span>Online Store</span>
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
              </button>
            )}
          </div>
        </div>

        {/* Bottom Profile & Stock Target Card */}
        <div className="pt-4 mt-6 border-t border-[#FEEDD3]/10 space-y-3">
          <div className="rounded-2xl bg-[#241016] border border-[#FEEDD3]/15 p-3.5 space-y-2">
            <div className="flex items-center justify-between text-[10px]">
              <span className="text-[#FEEDD3]/60 font-semibold">Inventory Health</span>
              <span className="font-bold text-[#FEEDD3]">{totalStock} pcs</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full rounded-full bg-[#FEEDD3]"
                style={{ width: `${Math.min(100, Math.max(18, totalStock))}%` }}
              />
            </div>
            <div className="flex items-center gap-1.5 text-[10px] text-emerald-300 pt-0.5">
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate font-medium">
                {currentUser?.name || 'Admin'} • {(currentUser?.role || 'admin').toUpperCase()}
              </span>
            </div>
          </div>

          {onLogout && (
            <button
              type="button"
              onClick={onLogout}
              className="cursor-pointer w-full flex items-center justify-center gap-2 px-3.5 py-2 rounded-2xl text-xs text-rose-300 hover:bg-rose-500/10 border border-rose-500/15 transition-colors font-semibold"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Keluar</span>
            </button>
          )}
        </div>
      </aside>

      {/* RIGHT WORKSPACE */}
      <div className="flex-grow flex flex-col gap-4 sm:gap-5 min-w-0">
        {/* TOP COMMAND BAR */}
        <header className="rounded-2xl bg-[#1B0C11] border border-[#FEEDD3]/12 px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs">
            <span className="text-[#FEEDD3]/55">she~eo Suite</span>
            <span className="text-[#FEEDD3]/30">/</span>
            <span className="font-bold text-[#FEEDD3] capitalize">{activeNav}</span>
            <span className="ml-2 inline-flex items-center gap-1.5 text-[10px] bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 px-2.5 py-0.5 rounded-full font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>Live</span>
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="relative w-44 sm:w-60">
              <input
                type="text"
                value={orderSearch}
                onChange={(e) => {
                  setOrderSearch(e.target.value);
                  if (activeNav !== 'orders' && e.target.value.trim()) {
                    setActiveNav('orders');
                  }
                }}
                placeholder="Search order / customer..."
                className="w-full bg-[#12080B] text-xs text-[#FEEDD3] rounded-full pl-8 pr-3 py-1.5 border border-[#FEEDD3]/15 focus:border-[#FEEDD3]/50 outline-none placeholder-[#FEEDD3]/35"
              />
              <Search className="w-3.5 h-3.5 text-[#FEEDD3]/45 absolute left-2.5 top-2" />
            </div>

            <button
              type="button"
              onClick={() => setActiveNav('orders')}
              title="Pesanan perlu diproses"
              className="cursor-pointer relative p-2 rounded-full bg-[#241016] border border-[#FEEDD3]/15 text-[#FEEDD3]/80 hover:text-white transition-colors"
            >
              <Bell className="w-3.5 h-3.5" />
              {pendingPackCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-400 text-[#1B070C] text-[9px] font-black flex items-center justify-center">
                  {pendingPackCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={openCreateProduct}
              className="cursor-pointer inline-flex items-center gap-1.5 rounded-full bg-[#FEEDD3] hover:bg-white text-[#2B0009] px-3.5 py-1.5 text-xs font-extrabold transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>New Product</span>
            </button>
          </div>
        </header>

        {/* GREETING & SUBHEADER */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-1">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Welcome back, {currentUser?.name || 'Admin'}
            </h1>
            <p className="text-xs text-[#FEEDD3]/60 mt-1">
              <strong className="text-[#FEEDD3]">{pendingPackCount}</strong> pesanan perlu diproses •{' '}
              <strong className="text-amber-300">{lowStockProducts.length}</strong> produk stok menipis
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveNav('products')}
              className="cursor-pointer px-3.5 py-2 rounded-full bg-[#241016] hover:bg-[#2F141D] border border-[#FEEDD3]/15 text-xs font-semibold text-[#FEEDD3] transition-colors"
            >
              Kelola Stok ({products.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveNav('orders')}
              className="cursor-pointer px-3.5 py-2 rounded-full bg-[#FEEDD3] hover:bg-white text-[#2B0009] text-xs font-extrabold transition-colors"
            >
              Lihat Orders
            </button>
          </div>
        </div>

        {/* OVERVIEW TAB */}
        {activeNav === 'overview' && (
          <div className="space-y-5">
            {/* Top Split: Area Chart (8 cols) + Right Now Activity (4 cols) */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 sm:gap-5">
              <div className="xl:col-span-8 rounded-3xl bg-[#1B0C11] border border-[#FEEDD3]/12 p-5 sm:p-6 flex flex-col justify-between">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#FEEDD3]/55 font-semibold">
                      Revenue Trend • {chartRange}
                    </p>
                    <div className="flex items-baseline gap-2.5 mt-1">
                      <span className="text-2xl sm:text-3xl font-extrabold text-white">
                        {formatMoney(totalRevenue)}
                      </span>
                      <span className="text-[11px] px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 font-bold">
                        +12.4%
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 bg-[#12080B] p-1 rounded-full border border-[#FEEDD3]/10 text-[11px]">
                    {[
                      { id: '7d', label: '7 days' },
                      { id: '30d', label: '30 days' },
                      { id: '12m', label: '12 months' }
                    ].map((r) => (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => setChartRange(r.id)}
                        className={`cursor-pointer px-3 py-1 rounded-full font-semibold transition-colors ${
                          chartRange === r.id
                            ? 'bg-[#FEEDD3] text-[#2B0009]'
                            : 'text-[#FEEDD3]/65 hover:text-white'
                        }`}
                      >
                        {r.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="w-full overflow-hidden">
                  <svg viewBox="0 0 640 235" className="w-full h-52 sm:h-56">
                    <defs>
                      <linearGradient id="shePinkGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#F472B6" stopOpacity="0.45" />
                        <stop offset="100%" stopColor="#F472B6" stopOpacity="0.02" />
                      </linearGradient>
                      <linearGradient id="sheAmberGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.35" />
                        <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.02" />
                      </linearGradient>
                    </defs>

                    {[40, 95, 150, 205].map((yLine) => (
                      <line
                        key={yLine}
                        x1="0"
                        y1={yLine}
                        x2="640"
                        y2={yLine}
                        stroke="rgba(254,237,211,0.08)"
                        strokeDasharray="4 4"
                      />
                    ))}

                    <path d={areaFromPts(pointsTotal)} fill="url(#sheAmberGrad)" />
                    <path d={lineFromPts(pointsTotal)} fill="none" stroke="#FBBF24" strokeWidth="2.5" />

                    <path d={areaFromPts(pointsBase)} fill="url(#shePinkGrad)" />
                    <path d={lineFromPts(pointsBase)} fill="none" stroke="#F472B6" strokeWidth="2.5" />

                    {pointsTotal.map((pt, idx) => (
                      <g key={chartSeries[idx].label}>
                        <circle
                          cx={pt[0]}
                          cy={pt[1]}
                          r="4"
                          fill="#1B0C11"
                          stroke="#FBBF24"
                          strokeWidth="2"
                        />
                        <text
                          x={pt[0]}
                          y="230"
                          textAnchor="middle"
                          fill="rgba(254,237,211,0.55)"
                          fontSize="11"
                        >
                          {chartSeries[idx].label}
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>
              </div>

              {/* Right Now / Live Activity Panel */}
              <div className="xl:col-span-4 rounded-3xl bg-[#1B0C11] border border-[#FEEDD3]/12 p-5 sm:p-6 flex flex-col justify-between space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-bold text-white">Store Pulse</p>
                    <p className="text-[11px] text-[#FEEDD3]/55">Ringkasan operasional terkini</p>
                  </div>
                  <span className="text-[10px] px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-bold">
                    ● Active
                  </span>
                </div>

                <div className="space-y-3 text-xs">
                  <div>
                    <div className="flex justify-between text-[11px] mb-1">
                      <span className="text-[#FEEDD3]/70">Total Orders</span>
                      <span className="font-bold text-white">{orders.length}</span>
                    </div>
                    <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-pink-400"
                        style={{ width: `${Math.min(100, orders.length * 15 || 15)}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-[11px] mb-1">
                      <span className="text-[#FEEDD3]/70">Catalog Items</span>
                      <span className="font-bold text-white">{products.length}</span>
                    </div>
                    <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-sky-400"
                        style={{ width: `${Math.min(100, products.length * 16 || 20)}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-[11px] mb-1">
                      <span className="text-[#FEEDD3]/70">Active Promos</span>
                      <span className="font-bold text-white">{activePromoCount}</span>
                    </div>
                    <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-amber-400"
                        style={{ width: `${Math.min(100, activePromoCount * 25 || 15)}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#FEEDD3]/10 space-y-2">
                  <p className="text-[10px] uppercase tracking-wider text-[#FEEDD3]/45 font-bold">
                    Latest Orders
                  </p>
                  {orders.length === 0 ? (
                    <p className="text-xs text-[#FEEDD3]/50 py-2">Belum ada pesanan masuk.</p>
                  ) : (
                    orders.slice(0, 3).map((ord, idx) => (
                      <div
                        key={ord.order_code || idx}
                        className="flex items-center justify-between text-xs py-1"
                      >
                        <div className="min-w-0">
                          <p className="font-semibold text-white truncate">
                            {ord.customer_name || 'Customer'}
                          </p>
                          <p className="text-[10px] text-[#FEEDD3]/50 font-mono">
                            {ord.order_code}
                          </p>
                        </div>
                        <span className="font-bold text-[#FEEDD3] shrink-0">
                          {formatMoney(ord.total_amount)}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>

            {/* 4 KPI Cards Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              <div className="rounded-3xl bg-[#1B0C11] border border-[#FEEDD3]/12 p-5 space-y-2">
                <div className="flex items-center justify-between text-xs text-[#FEEDD3]/60">
                  <span>Orders</span>
                  <span className="w-8 h-8 rounded-xl bg-pink-500/15 text-pink-300 flex items-center justify-center">
                    <Package className="w-4 h-4" />
                  </span>
                </div>
                <p className="text-2xl font-extrabold text-white">{orders.length}</p>
                <p className="text-[11px] text-emerald-300 font-semibold">Live order tracking</p>
              </div>

              <div className="rounded-3xl bg-[#1B0C11] border border-[#FEEDD3]/12 p-5 space-y-2">
                <div className="flex items-center justify-between text-xs text-[#FEEDD3]/60">
                  <span>Avg. Order</span>
                  <span className="w-8 h-8 rounded-xl bg-sky-500/15 text-sky-300 flex items-center justify-center">
                    <TrendingUp className="w-4 h-4" />
                  </span>
                </div>
                <p className="text-xl font-extrabold text-white truncate">
                  {formatMoney(avgOrderValue)}
                </p>
                <p className="text-[11px] text-[#FEEDD3]/55">Per completed/paid order</p>
              </div>

              <div className="rounded-3xl bg-[#1B0C11] border border-[#FEEDD3]/12 p-5 space-y-2">
                <div className="flex items-center justify-between text-xs text-[#FEEDD3]/60">
                  <span>Total Stock</span>
                  <span className="w-8 h-8 rounded-xl bg-amber-500/15 text-amber-300 flex items-center justify-center">
                    <Boxes className="w-4 h-4" />
                  </span>
                </div>
                <p className="text-2xl font-extrabold text-white">{totalStock} pcs</p>
                <p className="text-[11px] text-amber-300 font-semibold">
                  {lowStockProducts.length} low-stock items
                </p>
              </div>

              <div className="rounded-3xl bg-[#1B0C11] border border-[#FEEDD3]/12 p-5 space-y-2">
                <div className="flex items-center justify-between text-xs text-[#FEEDD3]/60">
                  <span>Active Promos</span>
                  <span className="w-8 h-8 rounded-xl bg-emerald-500/15 text-emerald-300 flex items-center justify-center">
                    <Percent className="w-4 h-4" />
                  </span>
                </div>
                <p className="text-2xl font-extrabold text-white">{activePromoCount}</p>
                <p className="text-[11px] text-[#FEEDD3]/55">Out of {promos.length} campaigns</p>
              </div>
            </div>

            {/* Bottom Split: Queue & Top Stock */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
              <div className="rounded-3xl bg-[#1B0C11] border border-[#FEEDD3]/12 p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-bold text-white flex items-center gap-2">
                    <Clock className="w-4 h-4 text-amber-300" />
                    <span>Packing & Order Queue</span>
                  </h2>
                  <button
                    type="button"
                    onClick={() => setActiveNav('orders')}
                    className="cursor-pointer text-xs text-[#FEEDD3] hover:underline"
                  >
                    All orders →
                  </button>
                </div>

                {orders.length === 0 ? (
                  <p className="text-xs text-[#FEEDD3]/50 py-6 text-center">
                    Belum ada antrean pesanan.
                  </p>
                ) : (
                  <div className="space-y-2.5">
                    {orders.slice(0, 3).map((ord, i) => {
                      const badge = STATUS_BADGE[ord.status] || {
                        label: ord.status || 'Diproses',
                        style: 'bg-white/10 text-white border-white/20'
                      };
                      return (
                        <div
                          key={ord.order_code || i}
                          className="rounded-2xl bg-[#12080B] border border-[#FEEDD3]/10 p-3 flex items-center justify-between gap-3"
                        >
                          <div>
                            <p className="text-xs font-bold text-white font-mono">
                              {ord.order_code} • {ord.customer_name}
                            </p>
                            <p className="text-[11px] text-[#FEEDD3]/55">
                              {ord.items?.length || 1} item • {formatMoney(ord.total_amount)}
                            </p>
                          </div>
                          <span
                            className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${badge.style}`}
                          >
                            {badge.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="rounded-3xl bg-[#1B0C11] border border-[#FEEDD3]/12 p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-bold text-white">Catalog & Stock Snapshot</h2>
                  <button
                    type="button"
                    onClick={() => setActiveNav('products')}
                    className="cursor-pointer text-xs text-[#FEEDD3] hover:underline"
                  >
                    Manage stock →
                  </button>
                </div>

                <div className="space-y-2.5">
                  {products.slice(0, 3).map((prod) => (
                    <div
                      key={prod.id}
                      className="rounded-2xl bg-[#12080B] border border-[#FEEDD3]/10 p-3 flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        {prod.colors?.[0]?.img && (
                          <img
                            src={prod.colors[0].img}
                            alt={prod.name}
                            loading="lazy"
                            className="w-10 h-10 rounded-xl object-cover shrink-0"
                          />
                        )}
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-white truncate">{prod.name}</p>
                          <p className="text-[10px] text-[#FEEDD3]/55">
                            {prod.category || 'ACTIVEWEAR'} • {formatMoney(prod.price)}
                          </p>
                        </div>
                      </div>
                      <span className="text-xs font-extrabold text-[#FEEDD3] shrink-0">
                        {prod.stock ?? 20} pcs
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ORDERS TAB */}
        {activeNav === 'orders' && (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'all', label: 'Semua' },
                { id: 'need_action', label: 'Perlu Diproses / Dikirim' },
                { id: 'processing', label: 'Diproses' },
                { id: 'shipped', label: 'Dikirim' },
                { id: 'completed', label: 'Selesai' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setOrderFilter(tab.id)}
                  className={`cursor-pointer px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                    orderFilter === tab.id
                      ? 'bg-[#FEEDD3] text-[#2B0009] border-[#FEEDD3]'
                      : 'bg-[#1B0C11] text-[#FEEDD3]/75 border-[#FEEDD3]/15 hover:border-[#FEEDD3]/40'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {filteredOrders.length === 0 ? (
              <div className="rounded-3xl bg-[#1B0C11] border border-[#FEEDD3]/12 p-10 text-center text-xs text-[#FEEDD3]/55">
                Tidak ada pesanan customer pada filter ini.
              </div>
            ) : (
              <div className="space-y-3">
                {filteredOrders.map((order, idx) => {
                  const badge = STATUS_BADGE[order.status] || {
                    label: order.status || 'Diproses',
                    style: 'bg-white/10 text-white border-white/20'
                  };
                  const code = order.order_code || `SHE-${idx + 1}`;
                  const canProcess = ['paid_simulated', 'paid'].includes(order.status);
                  const canShip = ['paid_simulated', 'paid', 'processing'].includes(order.status);

                  return (
                    <div
                      key={code}
                      className="rounded-3xl bg-[#1B0C11] border border-[#FEEDD3]/12 p-4 sm:p-5 space-y-3.5"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-2.5">
                            <span className="font-mono text-sm font-bold text-[#FEEDD3]">{code}</span>
                            <span
                              className={`text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full border ${badge.style}`}
                            >
                              {badge.label}
                            </span>
                          </div>
                          <p className="text-xs font-semibold text-white pt-1">
                            {order.customer_name} • {order.customer_phone}
                          </p>
                          <p className="text-[11px] text-[#FEEDD3]/60">{order.shipping_address}</p>
                        </div>

                        <div className="text-right">
                          <span className="text-[10px] text-[#FEEDD3]/50 block">Total Bayar</span>
                          <span className="text-sm font-extrabold text-[#FEEDD3]">
                            {formatMoney(order.total_amount)}
                          </span>
                        </div>
                      </div>

                      {order.items?.length > 0 && (
                        <div className="bg-[#12080B] rounded-2xl p-3 border border-[#FEEDD3]/10 text-xs space-y-1.5">
                          {order.items.map((item, i) => (
                            <div key={i} className="flex justify-between gap-2">
                              <span className="text-[#FEEDD3]/85">
                                <strong className="text-white">{item.name || item.product_name}</strong>{' '}
                                <span className="text-[#FEEDD3]/55">
                                  ({item.color} • {item.size} × {item.quantity})
                                </span>
                              </span>
                              <span className="font-semibold text-white shrink-0">
                                {formatMoney((item.price || 0) * (item.quantity || 1))}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}

                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2.5 pt-1">
                        <input
                          type="text"
                          value={shippingNotes[code] ?? order.tracking_note ?? ''}
                          onChange={(e) =>
                            setShippingNotes((prev) => ({ ...prev, [code]: e.target.value }))
                          }
                          placeholder="Catatan kurir / nomor resi..."
                          className="w-full md:max-w-xs bg-[#12080B] text-xs text-white rounded-xl px-3.5 py-2 border border-[#FEEDD3]/15 focus:border-[#FEEDD3]/50 outline-none placeholder-[#FEEDD3]/35"
                        />

                        <div className="flex flex-wrap gap-2">
                          {canProcess && (
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateOrderStatus &&
                                onUpdateOrderStatus(order, 'processing', shippingNotes[code])
                              }
                              className="cursor-pointer inline-flex items-center gap-1.5 bg-sky-500/15 hover:bg-sky-500/25 text-sky-300 border border-sky-500/30 px-3.5 py-2 rounded-xl text-xs font-bold transition-colors"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>Proses</span>
                            </button>
                          )}
                          {canShip && (
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateOrderStatus &&
                                onUpdateOrderStatus(order, 'shipped', shippingNotes[code])
                              }
                              className="cursor-pointer inline-flex items-center gap-1.5 bg-[#FEEDD3] hover:bg-white text-[#2B0009] px-3.5 py-2 rounded-xl text-xs font-bold transition-colors"
                            >
                              <Truck className="w-3.5 h-3.5" />
                              <span>Kirim</span>
                            </button>
                          )}
                          {order.status === 'completed' && (
                            <span className="text-[11px] text-emerald-300 font-semibold py-1.5">
                              ✓ Selesai diterima pembeli
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* PRODUCTS & STOCK TAB */}
        {activeNav === 'products' && (
          <div className="space-y-4">
            {showProductForm && (
              <form
                onSubmit={handleSaveProduct}
                className="rounded-3xl bg-[#1B0C11] border border-[#FEEDD3]/25 p-5 space-y-4"
              >
                <div className="flex items-center justify-between border-b border-[#FEEDD3]/10 pb-2.5">
                  <h2 className="text-sm font-bold text-white">
                    {editingProductId ? 'Edit Data & Stok Barang' : 'Input Data & Stok Barang Baru'}
                  </h2>
                  <button
                    type="button"
                    onClick={() => setShowProductForm(false)}
                    className="cursor-pointer text-[#FEEDD3]/60 hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 text-xs">
                  <div>
                    <label className="block text-[10px] uppercase text-[#FEEDD3]/60 mb-1">
                      Nama Barang *
                    </label>
                    <input
                      type="text"
                      required
                      value={productForm.name}
                      onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                      placeholder="Contoh: Everyday Linen Overshirt"
                      className="w-full bg-[#12080B] text-white rounded-xl px-3 py-2 border border-[#FEEDD3]/15 outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase text-[#FEEDD3]/60 mb-1">
                      Kategori *
                    </label>
                    <select
                      value={productForm.category}
                      onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                      className="w-full bg-[#12080B] text-white rounded-xl px-3 py-2 border border-[#FEEDD3]/15 outline-none"
                    >
                      <option value="ACTIVEWEAR">ACTIVEWEAR</option>
                      <option value="CASUAL">CASUAL</option>
                      <option value="LOUNGEWEAR">LOUNGEWEAR</option>
                      <option value="ACCESSORIES">ACCESSORIES</option>
                      <option value="CUSTOM">+ Kategori Baru / Custom...</option>
                    </select>
                  </div>

                  {productForm.category === 'CUSTOM' && (
                    <div>
                      <label className="block text-[10px] uppercase text-[#FEEDD3]/60 mb-1">
                        Nama Kategori Baru *
                      </label>
                      <input
                        type="text"
                        required
                        value={productForm.customCategory}
                        onChange={(e) =>
                          setProductForm({ ...productForm, customCategory: e.target.value })
                        }
                        placeholder="Contoh: CASUAL atau OUTERWEAR"
                        className="w-full bg-[#12080B] text-white rounded-xl px-3 py-2 border border-[#FEEDD3]/15 outline-none uppercase"
                      />
                    </div>
                  )}

                  <div>
                    <label className="block text-[10px] uppercase text-[#FEEDD3]/60 mb-1">
                      Harga Jual (IDR) *
                    </label>
                    <input
                      type="number"
                      required
                      min="1"
                      value={productForm.price}
                      onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
                      className="w-full bg-[#12080B] text-white rounded-xl px-3 py-2 border border-[#FEEDD3]/15 outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase text-[#FEEDD3]/60 mb-1">
                      Stok Barang (pcs) *
                    </label>
                    <input
                      type="number"
                      required
                      min="0"
                      value={productForm.stock}
                      onChange={(e) => setProductForm({ ...productForm, stock: e.target.value })}
                      className="w-full bg-[#12080B] text-white rounded-xl px-3 py-2 border border-[#FEEDD3]/15 outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase text-[#FEEDD3]/60 mb-1">
                      Harga Normal
                    </label>
                    <input
                      type="number"
                      min="1"
                      value={productForm.originalPrice}
                      onChange={(e) =>
                        setProductForm({ ...productForm, originalPrice: e.target.value })
                      }
                      className="w-full bg-[#12080B] text-white rounded-xl px-3 py-2 border border-[#FEEDD3]/15 outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase text-[#FEEDD3]/60 mb-1">
                      Warna Utama
                    </label>
                    <input
                      type="text"
                      value={productForm.colorName}
                      onChange={(e) => setProductForm({ ...productForm, colorName: e.target.value })}
                      className="w-full bg-[#12080B] text-white rounded-xl px-3 py-2 border border-[#FEEDD3]/15 outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase text-[#FEEDD3]/60 mb-1">
                      Ukuran (Koma)
                    </label>
                    <input
                      type="text"
                      value={productForm.sizesText}
                      onChange={(e) => setProductForm({ ...productForm, sizesText: e.target.value })}
                      className="w-full bg-[#12080B] text-white rounded-xl px-3 py-2 border border-[#FEEDD3]/15 outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase text-[#FEEDD3]/60 mb-1">
                      Bahan / Material
                    </label>
                    <input
                      type="text"
                      value={productForm.material}
                      onChange={(e) => setProductForm({ ...productForm, material: e.target.value })}
                      placeholder="Contoh: Cotton Combed / Nylon Spandex"
                      className="w-full bg-[#12080B] text-white rounded-xl px-3 py-2 border border-[#FEEDD3]/15 outline-none"
                    />
                  </div>

                  <div className="sm:col-span-2 lg:col-span-3">
                    <label className="block text-[10px] uppercase text-[#FEEDD3]/60 mb-1">
                      Deskripsi Singkat
                    </label>
                    <input
                      type="text"
                      value={productForm.description}
                      onChange={(e) =>
                        setProductForm({ ...productForm, description: e.target.value })
                      }
                      placeholder="Penjelasan produk untuk halaman Collection & Detail..."
                      className="w-full bg-[#12080B] text-white rounded-xl px-3 py-2 border border-[#FEEDD3]/15 outline-none"
                    />
                  </div>

                  <div className="sm:col-span-2 lg:col-span-3">
                    <label className="block text-[10px] uppercase text-[#FEEDD3]/60 mb-1">
                      URL Gambar
                    </label>
                    <input
                      type="text"
                      value={productForm.img}
                      onChange={(e) => setProductForm({ ...productForm, img: e.target.value })}
                      className="w-full bg-[#12080B] text-white rounded-xl px-3 py-2 border border-[#FEEDD3]/15 outline-none"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowProductForm(false)}
                    className="cursor-pointer px-4 py-2 rounded-xl text-xs border border-[#FEEDD3]/20 text-[#FEEDD3]/75"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="cursor-pointer bg-[#FEEDD3] text-[#2B0009] px-4 py-2 rounded-xl text-xs font-bold"
                  >
                    Simpan Barang
                  </button>
                </div>
              </form>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {products.map((prod) => (
                <div
                  key={prod.id}
                  className="rounded-3xl bg-[#1B0C11] border border-[#FEEDD3]/12 p-4 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    {prod.colors?.[0]?.img && (
                      <img
                        src={prod.colors[0].img}
                        alt={prod.name}
                        loading="lazy"
                        className="w-14 h-14 rounded-2xl object-cover shrink-0 border border-[#FEEDD3]/15"
                      />
                    )}
                    <div className="min-w-0">
                      <span className="text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-md bg-[#FEEDD3]/12 text-[#FEEDD3] font-bold">
                        {prod.category || 'ACTIVEWEAR'}
                      </span>
                      <p className="text-xs font-bold text-white truncate mt-1">{prod.name}</p>
                      <p className="text-[11px] text-[#FEEDD3]/60 mt-0.5">
                        Stok: <strong className="text-[#FEEDD3]">{prod.stock ?? 20} pcs</strong> •{' '}
                        {formatMoney(prod.price)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => openEditProduct(prod)}
                      className="cursor-pointer p-2 rounded-xl bg-white/5 hover:bg-[#FEEDD3] text-[#FEEDD3] hover:text-[#2B0009] transition-colors"
                      title="Edit"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                    {onDeleteProduct && (
                      <button
                        type="button"
                        onClick={() => onDeleteProduct(prod.id)}
                        className="cursor-pointer p-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 transition-colors"
                        title="Hapus"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PROMOS TAB */}
        {activeNav === 'promos' && (
          <div className="space-y-4">
            <form
              onSubmit={handleCreatePromo}
              className="rounded-3xl bg-[#1B0C11] border border-[#FEEDD3]/12 p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 text-xs items-end"
            >
              <div>
                <label className="block text-[10px] uppercase text-[#FEEDD3]/60 mb-1">
                  Nama Promo *
                </label>
                <input
                  type="text"
                  required
                  value={promoForm.title}
                  onChange={(e) => setPromoForm({ ...promoForm, title: e.target.value })}
                  placeholder="Contoh: Weekend Active Sale"
                  className="w-full bg-[#12080B] text-white rounded-xl px-3 py-2 border border-[#FEEDD3]/15 outline-none"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase text-[#FEEDD3]/60 mb-1">
                  Kode Promo
                </label>
                <input
                  type="text"
                  value={promoForm.code}
                  onChange={(e) => setPromoForm({ ...promoForm, code: e.target.value })}
                  placeholder="SHEWEEKEND15"
                  className="w-full bg-[#12080B] text-white rounded-xl px-3 py-2 border border-[#FEEDD3]/15 outline-none uppercase"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase text-[#FEEDD3]/60 mb-1">
                  Diskon (%) *
                </label>
                <input
                  type="number"
                  required
                  min="1"
                  max="90"
                  value={promoForm.discountPercent}
                  onChange={(e) => setPromoForm({ ...promoForm, discountPercent: e.target.value })}
                  className="w-full bg-[#12080B] text-white rounded-xl px-3 py-2 border border-[#FEEDD3]/15 outline-none"
                />
              </div>
              <button
                type="submit"
                className="cursor-pointer bg-[#FEEDD3] hover:bg-white text-[#2B0009] px-4 py-2.5 rounded-xl font-bold transition-colors"
              >
                + Buat Promo
              </button>
            </form>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {promos.map((promo) => (
                <div
                  key={promo.id}
                  className="rounded-3xl bg-[#1B0C11] border border-[#FEEDD3]/12 p-4 flex items-center justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold bg-[#3E000D] text-[#FEEDD3] px-2.5 py-0.5 rounded-lg border border-[#FEEDD3]/20">
                        {promo.code}
                      </span>
                      <span className="text-xs font-bold text-emerald-300">
                        -{promo.discountPercent}%
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-white mt-1">{promo.title}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    {onTogglePromo && (
                      <button
                        type="button"
                        onClick={() => onTogglePromo(promo.id)}
                        className={`cursor-pointer px-3 py-1.5 rounded-xl text-[11px] font-bold border ${
                          promo.active
                            ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                            : 'bg-[#12080B] text-[#FEEDD3]/45 border-[#FEEDD3]/10'
                        }`}
                      >
                        {promo.active ? 'Aktif' : 'Nonaktif'}
                      </button>
                    )}
                    {onDeletePromo && (
                      <button
                        type="button"
                        onClick={() => onDeletePromo(promo.id)}
                        className="cursor-pointer p-2 rounded-xl bg-rose-500/10 text-rose-300"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}