import React from 'react';
import { X, Heart, ShoppingBag, Trash2 } from 'lucide-react';

export default function WishlistDrawer({ isOpen, onClose, wishlistItems, onRemoveFromWishlist, onAddToCart, formatIDR }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end animate-fade-in">
      <div className="w-full max-w-md bg-[#3E000D] text-[#FEEDD3] h-full p-6 flex flex-col justify-between shadow-2xl border-l border-[#FEEDD3]/20">
        
        {/* Header Drawer */}
        <div className="flex items-center justify-between border-b border-[#FEEDD3]/15 pb-4">
          <div className="flex items-center space-x-2">
            <Heart className="w-5 h-5 text-[#FEEDD3]" fill="#FEEDD3" />
            <h3 className="font-serif text-xl font-bold text-[#FEEDD3]">My Wishlist ({wishlistItems.length})</h3>
          </div>
          <button onClick={onClose} className="cursor-pointer p-1 hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Daftar Item Wishlist */}
        <div className="flex-grow overflow-y-auto py-4 space-y-4">
          {wishlistItems.length === 0 ? (
            <div className="text-center py-20 space-y-3">
              <Heart className="w-12 h-12 text-[#FEEDD3]/30 mx-auto" />
              <p className="text-xs text-[#FEEDD3]/50">Wishlist Anda masih kosong.</p>
              <p className="text-[10px] text-[#FEEDD3]/40">Simpan produk favorit Anda untuk dilihat nanti.</p>
            </div>
          ) : (
            wishlistItems.map((item) => {
              const defaultColor = item.colors?.[0] || { name: 'Standard', hex: '#3E000D', img: item.img };
              const defaultSize = item.sizes?.[0] || 'S';

              return (
                <div key={item.id} className="flex items-center space-x-4 bg-[#2B0009] p-3.5 rounded-2xl border border-[#FEEDD3]/10 relative group">
                  <img src={defaultColor.img || item.img} alt={item.name} className="w-16 h-16 rounded-xl object-cover shrink-0" />
                  
                  <div className="flex-grow text-left">
                    <h4 className="text-xs font-bold text-[#FEEDD3] line-clamp-1">{item.name}</h4>
                    <p className="text-[11px] text-[#FEEDD3]/60 mt-0.5">{formatIDR(item.price)}</p>
                    
                    {/* Tombol Pindah ke Bag */}
                    <button
                      onClick={() => {
                        onAddToCart(item, defaultColor, defaultSize);
                        onRemoveFromWishlist(item.id);
                      }}
                      className="cursor-pointer mt-2 inline-flex items-center space-x-1.5 bg-[#FEEDD3] text-[#3E000D] px-3 py-1.5 rounded-xl text-[10px] font-bold uppercase tracking-wider hover:bg-white transition-all shadow-sm"
                    >
                      <ShoppingBag className="w-3 h-3" />
                      <span>Move to Bag</span>
                    </button>
                  </div>

                  {/* Tombol Hapus dari Wishlist */}
                  <button
                    onClick={() => onRemoveFromWishlist(item.id)}
                    className="cursor-pointer text-[#FEEDD3]/40 hover:text-red-400 p-2 transition-colors"
                    title="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              );
            })
          )}
        </div>

        {/* Footer Info */}
        <div className="border-t border-[#FEEDD3]/15 pt-4 text-center">
          <p className="text-[10px] text-[#FEEDD3]/60 uppercase tracking-widest font-light">
            Items saved in your wishlist are reserved for 30 days.
          </p>
        </div>

      </div>
    </div>
  );
}