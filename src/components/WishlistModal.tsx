import React from 'react';
import { X, Heart, ShoppingCart, Trash2, BookOpen } from 'lucide-react';
import { Book } from '../types';

interface WishlistModalProps {
  wishlistIds: string[];
  books: Book[];
  onRemoveFromWishlist: (bookId: string) => void;
  onAddToCart: (bookId: string) => void;
  onViewBook: (bookId: string) => void;
  onClose: () => void;
}

export default function WishlistModal({
  wishlistIds,
  books,
  onRemoveFromWishlist,
  onAddToCart,
  onViewBook,
  onClose,
}: WishlistModalProps) {
  // Filter books that are inside the wishlist
  const wishlistBooks = books.filter((b) => wishlistIds.includes(b.id));

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-vibrant-charcoal/60 backdrop-blur-md flex items-center justify-center p-4">
      {/* Modal Container */}
      <div className="relative bg-white w-full max-w-2xl rounded-[32px] shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150 max-h-[85vh] flex flex-col border border-black/5">
        {/* Close Button */}
        <button
          onClick={onClose}
          id="btn-close-wishlist"
          className="absolute top-4 right-4 z-15 p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-full cursor-pointer transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="p-5 border-b border-black/5 bg-vibrant-teal text-white flex items-center gap-2">
          <Heart className="w-5 h-5 text-vibrant-orange fill-current animate-pulse" />
          <div>
            <h2 className="font-display font-black text-lg text-white">Your Saved Wishlist</h2>
            <p className="text-xs text-white/85 font-medium">Keep track of books you would love to read later</p>
          </div>
        </div>

        {/* Scrollable list content */}
        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
          {wishlistBooks.length === 0 ? (
            <div className="text-center py-16 flex flex-col items-center justify-center">
              <div className="p-4 bg-vibrant-ivory rounded-full text-vibrant-orange mb-3">
                <Heart className="w-10 h-10 fill-current" />
              </div>
              <h3 className="font-display font-black text-vibrant-teal text-base">Your wishlist is empty</h3>
              <p className="text-xs text-gray-500 mt-1 max-w-[220px] leading-relaxed">
                Browse the book catalog and click the heart icon on any title to save it here!
              </p>
              <button
                onClick={onClose}
                className="mt-4 px-5 py-2.5 bg-vibrant-teal text-white text-xs font-bold uppercase tracking-widest rounded-xl cursor-pointer hover:bg-vibrant-orange transition-all shadow-sm"
              >
                Explore Books Catalog
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {wishlistBooks.map((book) => {
                const isOutOfStock = book.stock <= 0;
                return (
                  <div
                    key={book.id}
                    id={`wishlist-item-${book.id}`}
                    className="flex gap-4 p-3 border border-black/5 rounded-2xl bg-vibrant-ivory/30 items-center hover:bg-vibrant-ivory/50 transition-colors"
                  >
                    {/* Book Cover Image clickable */}
                    <img
                      src={book.imageUrl}
                      alt={book.title}
                      referrerPolicy="no-referrer"
                      onClick={() => onViewBook(book.id)}
                      className="w-12 h-16 object-cover rounded-xl border border-black/5 shrink-0 cursor-pointer hover:scale-105 transition-transform"
                    />

                    <div className="flex-1 min-w-0">
                      <h4
                        onClick={() => onViewBook(book.id)}
                        className="text-xs font-bold text-vibrant-teal truncate cursor-pointer hover:text-vibrant-orange transition-colors"
                      >
                        {book.title}
                      </h4>
                      <p className="text-[10px] text-gray-400 font-bold mt-0.5">{book.author}</p>
                      <span className="inline-block mt-1.5 bg-vibrant-orange/15 text-vibrant-orange text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                        {book.category}
                      </span>
                    </div>

                    {/* Stock & price info */}
                    <div className="text-right shrink-0">
                      <p className="text-xs font-black text-vibrant-charcoal">${book.price.toFixed(2)}</p>
                      <p className="text-[9px] font-bold mt-1">
                        {isOutOfStock ? (
                          <span className="text-rose-600 uppercase tracking-wider">Sold Out</span>
                        ) : (
                          <span className="text-green-600 uppercase tracking-wider">In Stock</span>
                        )}
                      </p>
                    </div>

                    {/* Actions Column */}
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        onClick={() => onAddToCart(book.id)}
                        disabled={isOutOfStock}
                        id={`btn-wishlist-add-to-cart-${book.id}`}
                        className={`p-2.5 rounded-xl cursor-pointer transition-colors border ${
                          isOutOfStock
                            ? 'bg-gray-100 border-black/5 text-gray-300 cursor-not-allowed'
                            : 'bg-vibrant-teal hover:bg-vibrant-orange text-white border-transparent'
                        }`}
                        title="Add to shopping cart"
                      >
                        <ShoppingCart className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={() => onRemoveFromWishlist(book.id)}
                        id={`btn-wishlist-delete-${book.id}`}
                        className="p-2.5 border border-black/10 text-gray-400 hover:text-vibrant-orange hover:bg-gray-100 rounded-xl cursor-pointer transition-colors"
                        title="Remove from saved wishlist"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
