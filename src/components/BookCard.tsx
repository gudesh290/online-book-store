import React from 'react';
import { Heart, Star, ShoppingCart, Info, AlertTriangle } from 'lucide-react';
import { Book } from '../types';

interface BookCardProps {
  key?: string;
  book: Book;
  isInWishlist: boolean;
  onToggleWishlist: () => void;
  onAddToCart: () => void;
  onViewDetails: () => void;
}

export default function BookCard({
  book,
  isInWishlist,
  onToggleWishlist,
  onAddToCart,
  onViewDetails,
}: BookCardProps) {
  const isOutOfStock = book.stock <= 0;
  const isLowStock = book.stock > 0 && book.stock < 10;

  return (
    <div
      id={`book-card-${book.id}`}
      className="bg-white rounded-3xl border border-black/5 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden group h-full cursor-pointer"
      onClick={onViewDetails}
    >
      {/* Cover Image Wrapper */}
      <div className="relative aspect-3/4 bg-[#E8E8E8] overflow-hidden shrink-0">
        <img
          src={book.imageUrl}
          alt={book.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          onError={(e) => {
            // Fallback image in case of broken unsplash link
            (e.target as HTMLImageElement).src =
              'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=400';
          }}
        />

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist();
          }}
          id={`btn-wishlist-toggle-${book.id}`}
          className={`absolute top-3 right-3 p-2 rounded-full cursor-pointer transition-all border ${
            isInWishlist
              ? 'bg-vibrant-orange border-vibrant-orange text-white shadow-md'
              : 'bg-white/80 backdrop-blur-md hover:bg-white border-black/5 text-vibrant-charcoal hover:text-vibrant-orange'
          }`}
          title={isInWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}
        >
          <Heart className={`w-4 h-4 ${isInWishlist ? 'fill-current' : ''}`} />
        </button>

        {/* Category Badge */}
        <span className="absolute bottom-3 left-3 bg-vibrant-teal/90 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-0.5 rounded-lg uppercase tracking-wider">
          {book.category}
        </span>

        {/* Stock Alert Badge */}
        {isOutOfStock ? (
          <div className="absolute inset-0 bg-vibrant-charcoal/60 backdrop-blur-xs flex items-center justify-center">
            <span className="bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              Out of Stock
            </span>
          </div>
        ) : isLowStock ? (
          <span className="absolute top-3 left-3 bg-vibrant-orange text-white text-[9px] font-bold px-2 py-0.5 rounded-lg flex items-center gap-1 shadow-sm">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Only {book.stock} left</span>
          </span>
        ) : null}
      </div>

      {/* Info Content */}
      <div className="p-4 flex flex-col flex-1">
        <div className="flex-1">
          {/* Author */}
          <p className="text-[11px] text-gray-400 font-bold uppercase tracking-wider truncate">{book.author}</p>

          {/* Title */}
          <h3 className="font-display font-bold text-vibrant-teal text-base mt-1 line-clamp-2 hover:text-vibrant-orange transition-colors">
            {book.title}
          </h3>

          {/* Stars & Rating */}
          <div className="flex items-center gap-1.5 mt-2">
            <div className="flex items-center text-amber-400">
              <Star className="w-3.5 h-3.5 fill-current" />
            </div>
            <span className="text-xs font-bold text-vibrant-charcoal">{book.rating.toFixed(1)}</span>
            <span className="text-[11px] text-gray-400">({book.reviewsCount} reviews)</span>
          </div>
        </div>

        {/* Price & Action Footer */}
        <div className="mt-4 pt-3 border-t border-black/5 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-gray-400 text-[10px] uppercase font-bold tracking-wider">Price</span>
            <span className="text-lg font-black text-vibrant-orange">${book.price.toFixed(2)}</span>
          </div>

          <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={onViewDetails}
              id={`btn-details-${book.id}`}
              className="p-2.5 text-gray-500 hover:text-vibrant-teal hover:bg-vibrant-teal/5 rounded-xl cursor-pointer transition-colors border border-black/5"
              title="View Book Details"
            >
              <Info className="w-4 h-4" />
            </button>
            <button
              onClick={onAddToCart}
              disabled={isOutOfStock}
              id={`btn-add-to-cart-${book.id}`}
              className={`flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-bold uppercase tracking-wider rounded-xl cursor-pointer transition-all shadow-xs ${
                isOutOfStock
                  ? 'bg-gray-100 text-gray-400 border border-black/5 cursor-not-allowed'
                  : 'bg-vibrant-teal hover:bg-vibrant-orange text-white hover:scale-[1.02]'
              }`}
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              <span>Add</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
