import React, { useState } from 'react';
import { ShoppingBag, Sparkles, Check, SlidersHorizontal } from 'lucide-react';

export default function BundlePage({ products, onAddToCart, formatIDR }) {
  // 1. DEFAULT RECOMMENDATIONS (Curated Sets)
  const curatedSets = [
    {
      id: 'set-1',
      name: 'The Executive Suite',
      subtitle: 'Aura Sculpt Set',
      description: 'The perfect combination of high compression and elegant style for effortless daily mobility.',
      image: 'https://images.unsplash.com/photo-1506152983158-b4a74a01c721?q=80&w=800&auto=format&fit=crop',
      topItem: { name: 'Aura Sculpt Sports Bra', price: 289000, sizes: ['XS', 'S', 'M', 'L'] },
      bottomItem: { name: 'Aura Sculpt High-Waist Leggings', price: 389000, sizes: ['XS', 'S', 'M', 'L', 'XL'] },
      colors: [
        { name: 'Burgundy Executive', hex: '#3E000D' },
        { name: 'Sand Cream', hex: '#FEEDD3' },
        { name: 'Onyx Black', hex: '#141414' }
      ]
    },
    {
      id: 'set-2',
      name: 'The Power Flow Set',
      subtitle: 'Cobalt Speed & Flex',
      description: 'Designed for ultimate flexibility during yoga, pilates, or dynamic morning training sessions.',
      image: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=800&auto=format&fit=crop',
      topItem: { name: 'Visionary Support Crop', price: 269000, sizes: ['S', 'M', 'L'] },
      bottomItem: { name: 'Cobalt Speed Runner Leggings', price: 349000, sizes: ['XS', 'S', 'M', 'L'] },
      colors: [
        { name: 'Cobalt Blue', hex: '#1e3a8a' },
        { name: 'Onyx Black', hex: '#141414' }
      ]
    }
  ];

  // 2. DATA FOR CUSTOM BUILDER
  const tops = products.filter(p => 
    p.name.toLowerCase().includes('bra') || 
    p.name.toLowerCase().includes('crop') || 
    p.name.toLowerCase().includes('top') ||
    p.id === 'p2'
  );
  
  const bottoms = products.filter(p => 
    p.name.toLowerCase().includes('legging') || 
    p.name.toLowerCase().includes('shorts') || 
    p.name.toLowerCase().includes('pant') ||
    p.id === 'p1' || p.id === 'p4'
  );

  const [selectedSizes, setSelectedSizes] = useState({});
  const [selectedColors, setSelectedColors] = useState({});

  const [customTop, setCustomTop] = useState(tops[0] || null);
  const [customTopColor, setCustomTopColor] = useState(0);
  const [customTopSize, setCustomTopSize] = useState('S');

  const [customBottom, setCustomBottom] = useState(bottoms[0] || null);
  const [customBottomColor, setCustomBottomColor] = useState(0);
  const [customBottomSize, setCustomBottomSize] = useState('S');

  const handleSizeChange = (setId, type, size) => {
    setSelectedSizes(prev => ({ ...prev, [setId]: { ...prev[setId], [type]: size } }));
  };

  const handleColorChange = (setId, colorObj) => {
    setSelectedColors(prev => ({ ...prev, [setId]: colorObj }));
  };

  const handleAddSetToBag = (set) => {
    const topSize = selectedSizes[set.id]?.top || set.topItem.sizes[0];
    const bottomSize = selectedSizes[set.id]?.bottom || set.bottomItem.sizes[0];
    const chosenColor = selectedColors[set.id] || set.colors[0];

    onAddToCart(
      { id: `${set.id}-top`, name: `[Set] ${set.name} - ${set.topItem.name}`, price: set.topItem.price * 0.85, category: 'BUNDLE SET', description: set.description },
      chosenColor,
      topSize
    );
    onAddToCart(
      { id: `${set.id}-bottom`, name: `[Set] ${set.name} - ${set.bottomItem.name}`, price: set.bottomItem.price * 0.85, category: 'BUNDLE SET', description: set.description },
      chosenColor,
      bottomSize
    );
  };

  const rawTopPrice = customTop ? customTop.price : 0;
  const rawBottomPrice = customBottom ? customBottom.price : 0;
  const customTotalPrice = rawTopPrice + rawBottomPrice;
  const customDiscount = customTotalPrice * 0.15;
  const customFinalPrice = customTotalPrice - customDiscount;

  const handleAddCustomBundle = () => {
    if (!customTop || !customBottom) return;

    const topColorObj = customTop.colors?.[customTopColor] || { name: 'Standard', hex: '#3E000D', img: customTop.img };
    const bottomColorObj = customBottom.colors?.[customBottomColor] || { name: 'Standard', hex: '#3E000D', img: customBottom.img };

    onAddToCart(
      { ...customTop, name: `[Custom Bundle] ${customTop.name}`, price: customTop.price * 0.85 },
      topColorObj,
      customTopSize
    );
    onAddToCart(
      { ...customBottom, name: `[Custom Bundle] ${customBottom.name}`, price: customBottom.price * 0.85 },
      bottomColorObj,
      customBottomSize
    );
  };

  return (
    <div className="bg-[#FFF8EE] text-[#3E000D] min-h-screen py-16 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
        
        {/* Header Section */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-[#3E000D] text-[#FEEDD3] px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-[0.25em] mb-4 shadow-md">
            <Sparkles className="w-3.5 h-3.5 text-[#FEEDD3]" />
            <span>Mix & Match Suite</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-normal text-[#3E000D] mb-3">
            Curated Sets & Custom Build
          </h1>
          <p className="text-xs text-gray-600 font-light leading-relaxed">
            Choose from our exclusive recommended sets or curate your own top and bottom combination. Every complete set automatically receives an <strong className="font-bold text-[#3E000D]">15% Privilege Discount</strong>.
          </p>
        </div>

        {/* SECTION 1: CURATED LOOKBOOK SETS */}
        <div className="mb-20">
          <div className="flex items-center space-x-3 mb-8 border-b border-[#3E000D]/10 pb-4">
            <Sparkles className="w-5 h-5 text-[#3E000D]" />
            <h2 className="font-serif text-2xl font-normal text-[#3E000D]">Curated Designer Recommendations</h2>
          </div>

          <div className="space-y-12">
            {curatedSets.map((set) => {
              const normalPrice = set.topItem.price + set.bottomItem.price;
              const bundlePrice = normalPrice * 0.85;
              const activeColor = selectedColors[set.id] || set.colors[0];
              const topSize = selectedSizes[set.id]?.top || set.topItem.sizes[0];
              const bottomSize = selectedSizes[set.id]?.bottom || set.bottomItem.sizes[0];

              return (
                <div key={set.id} className="bg-white rounded-[36px] overflow-hidden shadow-sm border border-[#3E000D]/10 grid grid-cols-1 lg:grid-cols-12 gap-0">
                  <div className="lg:col-span-6 relative min-h-[400px] overflow-hidden bg-[#FAF6F0]">
                    <img src={set.image} alt={set.name} className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" />
                    <span className="absolute top-6 left-6 bg-[#3E000D] text-[#FEEDD3] text-[10px] font-bold px-4 py-1.5 rounded-full uppercase tracking-widest shadow-md">
                      Recommended Set (-15%)
                    </span>
                  </div>

                  <div className="lg:col-span-6 p-8 sm:p-12 flex flex-col justify-between bg-[#FFF8EE]">
                    <div className="space-y-6">
                      <div>
                        <span className="text-[10px] uppercase tracking-[0.25em] text-gray-500 font-semibold block mb-1">{set.subtitle}</span>
                        <h3 className="font-serif text-3xl font-normal text-[#3E000D]">{set.name}</h3>
                        <p className="text-xs text-gray-600 font-light leading-relaxed mt-2">{set.description}</p>
                      </div>

                      <div className="bg-white/60 p-4 rounded-2xl border border-[#3E000D]/10 space-y-2 text-xs">
                        <div className="flex justify-between"><span>• {set.topItem.name}</span><span className="font-semibold">{formatIDR(set.topItem.price)}</span></div>
                        <div className="flex justify-between"><span>• {set.bottomItem.name}</span><span className="font-semibold">{formatIDR(set.bottomItem.price)}</span></div>
                      </div>

                      {/* Color & Size Selectors */}
                      <div className="space-y-4">
                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500 block mb-2">Color: <strong className="text-[#3E000D]">{activeColor.name}</strong></span>
                          <div className="flex items-center space-x-2.5">
                            {set.colors.map((c, idx) => (
                              <button key={idx} onClick={() => handleColorChange(set.id, c)} className={`w-7 h-7 rounded-full border-2 transition-all cursor-pointer ${activeColor.name === c.name ? 'border-[#3E000D] scale-110 shadow-md ring-2 ring-[#3E000D]/20' : 'border-transparent opacity-80'}`} style={{ backgroundColor: c.hex }} />
                            ))}
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500 block mb-1">Top Size</span>
                            <div className="flex gap-1.5">
                              {set.topItem.sizes.map((sz) => (
                                <button key={sz} onClick={() => handleSizeChange(set.id, 'top', sz)} className={`cursor-pointer px-3 py-1.5 rounded-xl text-xs font-bold border ${topSize === sz ? 'bg-[#3E000D] text-[#FEEDD3] border-[#3E000D]' : 'bg-white text-[#3E000D] border-gray-200'}`}>{sz}</button>
                              ))}
                            </div>
                          </div>
                          <div>
                            <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500 block mb-1">Bottom Size</span>
                            <div className="flex gap-1.5">
                              {set.bottomItem.sizes.map((sz) => (
                                <button key={sz} onClick={() => handleSizeChange(set.id, 'bottom', sz)} className={`cursor-pointer px-3 py-1.5 rounded-xl text-xs font-bold border ${bottomSize === sz ? 'bg-[#3E000D] text-[#FEEDD3] border-[#3E000D]' : 'bg-white text-[#3E000D] border-gray-200'}`}>{sz}</button>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="pt-8 mt-8 border-t border-[#3E000D]/10 flex items-center justify-between">
                      <div>
                        <span className="font-serif text-2xl font-bold text-[#3E000D]">{formatIDR(bundlePrice)}</span>
                        <span className="text-xs text-gray-400 line-through ml-2">{formatIDR(normalPrice)}</span>
                      </div>
                      <button onClick={() => handleAddSetToBag(set)} className="cursor-pointer bg-[#3E000D] text-[#FEEDD3] px-6 py-3.5 rounded-2xl text-xs font-bold uppercase tracking-wider hover:bg-black transition-all shadow-lg flex items-center space-x-2">
                        <ShoppingBag className="w-4 h-4" />
                        <span>Add Recommended Set</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* SECTION 2: CUSTOM BUILDER */}
        <div className="pt-12 border-t border-[#3E000D]/15">
          <div className="flex items-center space-x-3 mb-8">
            <SlidersHorizontal className="w-5 h-5 text-[#3E000D]" />
            <div>
              <h2 className="font-serif text-2xl font-normal text-[#3E000D]">Build Your Own Custom Set</h2>
              <p className="text-xs text-gray-500 font-light">Select your preferred top and bottom combination and enjoy an automatic 15% discount.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Select Top */}
            <div className="lg:col-span-4 bg-white p-6 rounded-[32px] border border-[#3E000D]/10 space-y-4">
              <h3 className="font-serif text-base font-bold text-[#3E000D] border-b pb-2">1. Select Your Top</h3>
              <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
                {tops.map(item => (
                  <div key={item.id} onClick={() => { setCustomTop(item); setCustomTopColor(0); }} className={`cursor-pointer p-3 rounded-2xl border flex items-center space-x-3 ${customTop?.id === item.id ? 'border-[#3E000D] bg-[#3E000D]/5' : 'border-gray-200'}`}>
                    <img src={item.colors?.[0]?.img || item.img} alt={item.name} className="w-12 h-12 rounded-xl object-cover" />
                    <div className="flex-grow"><h4 className="text-xs font-bold">{item.name}</h4><p className="text-[11px] text-gray-500">{formatIDR(item.price)}</p></div>
                    {customTop?.id === item.id && <Check className="w-4 h-4 text-[#3E000D]" />}
                  </div>
                ))}
              </div>
              {customTop && (
                <div className="pt-3 border-t space-y-3 text-xs">
                  <div>
                    <span className="text-[10px] font-bold text-gray-500 uppercase block mb-1">Top Size</span>
                    <div className="flex gap-1.5">{customTop.sizes?.map(sz => (
                      <button key={sz} onClick={() => setCustomTopSize(sz)} className={`px-2.5 py-1 rounded-lg font-bold border ${customTopSize === sz ? 'bg-[#3E000D] text-[#FEEDD3]' : 'bg-white'}`}>{sz}</button>
                    ))}</div>
                  </div>
                </div>
              )}
            </div>

            {/* Custom Preview & Total */}
            <div className="lg:col-span-4 bg-[#3E000D] text-[#FEEDD3] p-6 rounded-[32px] shadow-xl flex flex-col justify-between items-center text-center space-y-6">
              <span className="bg-[#FEEDD3] text-[#3E000D] text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-widest">Custom Combo (-15%)</span>
              <div className="flex justify-center items-center gap-3 my-2">
                <div className="w-28 aspect-[3/4] rounded-xl overflow-hidden border border-[#FEEDD3]/20">
                  <img src={customTop?.colors?.[customTopColor]?.img || customTop?.img} alt="Top" className="w-full h-full object-cover" />
                </div>
                <span className="text-lg italic text-[#FEEDD3]/60">+</span>
                <div className="w-28 aspect-[3/4] rounded-xl overflow-hidden border border-[#FEEDD3]/20">
                  <img src={customBottom?.colors?.[customBottomColor]?.img || customBottom?.img} alt="Bottom" className="w-full h-full object-cover" />
                </div>
              </div>

              <div className="w-full bg-[#2B0009] p-3 rounded-xl border border-[#FEEDD3]/15 text-xs space-y-1">
                <div className="flex justify-between text-[#FEEDD3]/70"><span>Normal Total:</span><span className="line-through">{formatIDR(customTotalPrice)}</span></div>
                <div className="flex justify-between text-emerald-400 font-bold"><span>Bundle Savings (15%):</span><span>-{formatIDR(customDiscount)}</span></div>
                <div className="pt-1 border-t border-[#FEEDD3]/10 flex justify-between font-bold text-sm"><span>Total:</span><span>{formatIDR(customFinalPrice)}</span></div>
              </div>

              <button onClick={handleAddCustomBundle} className="cursor-pointer w-full bg-[#FEEDD3] text-[#3E000D] py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-white shadow-md flex items-center justify-center space-x-2">
                <ShoppingBag className="w-4 h-4" />
                <span>Add Custom Set to Bag</span>
              </button>
            </div>

            {/* Select Bottom */}
            <div className="lg:col-span-4 bg-white p-6 rounded-[32px] border border-[#3E000D]/10 space-y-4">
              <h3 className="font-serif text-base font-bold text-[#3E000D] border-b pb-2">2. Select Your Bottom</h3>
              <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
                {bottoms.map(item => (
                  <div key={item.id} onClick={() => { setCustomBottom(item); setCustomBottomColor(0); }} className={`cursor-pointer p-3 rounded-2xl border flex items-center space-x-3 ${customBottom?.id === item.id ? 'border-[#3E000D] bg-[#3E000D]/5' : 'border-gray-200'}`}>
                    <img src={item.colors?.[0]?.img || item.img} alt={item.name} className="w-12 h-12 rounded-xl object-cover" />
                    <div className="flex-grow"><h4 className="text-xs font-bold">{item.name}</h4><p className="text-[11px] text-gray-500">{formatIDR(item.price)}</p></div>
                    {customBottom?.id === item.id && <Check className="w-4 h-4 text-[#3E000D]" />}
                  </div>
                ))}
              </div>
              {customBottom && (
                <div className="pt-3 border-t space-y-3 text-xs">
                  <div>
                    <span className="text-[10px] font-bold text-gray-500 uppercase block mb-1">Bottom Size</span>
                    <div className="flex gap-1.5">{customBottom.sizes?.map(sz => (
                      <button key={sz} onClick={() => setCustomBottomSize(sz)} className={`px-2.5 py-1 rounded-lg font-bold border ${customBottomSize === sz ? 'bg-[#3E000D] text-[#FEEDD3]' : 'bg-white'}`}>{sz}</button>
                    ))}</div>
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}