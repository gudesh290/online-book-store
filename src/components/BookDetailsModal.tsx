import React, { useState } from 'react';
import { X, Star, Heart, ShoppingCart, MessageSquare, Plus, AlertTriangle, Calendar } from 'lucide-react';
import { Book, Review, User } from '../types';

interface BookDetailsModalProps {
  book: Book;
  reviews: Review[];
  currentUser: User | null;
  isInWishlist: boolean;
  onToggleWishlist: () => void;
  onAddToCart: () => void;
  onAddReview: (rating: number, comment: string) => void;
  onClose: () => void;
}

export default function BookDetailsModal({
  book,
  reviews,
  currentUser,
  isInWishlist,
  onToggleWishlist,
  onAddToCart,
  onAddReview,
  onClose,
}: BookDetailsModalProps) {
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [reviewError, setReviewError] = useState('');

  const isOutOfStock = book.stock <= 0;
  const isLowStock = book.stock > 0 && book.stock < 10;

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) {
      setReviewError('Please write a comment for your review.');
      return;
    }
    onAddReview(newRating, newComment.trim());
    setNewComment('');
    setNewRating(5);
    setReviewError('');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-vibrant-charcoal/60 backdrop-blur-md flex items-center justify-center p-4">
      {/* Modal Container */}
      <div className="relative bg-white w-full max-w-4xl rounded-[32px] shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150 max-h-[90vh] flex flex-col border border-black/5">
        {/* Header Close */}
        <button
          onClick={onClose}
          id="btn-close-details-modal"
          className="absolute top-5 right-5 z-10 p-2.5 text-gray-400 hover:text-vibrant-orange hover:bg-gray-100 rounded-full cursor-pointer transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Scrollable Content */}
        <div className="overflow-y-auto flex-1 p-6 md:p-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {/* Left Column: Image & Stock */}
            <div className="md:col-span-5 flex flex-col gap-4">
              <div className="relative aspect-3/4 rounded-2xl overflow-hidden bg-[#E8E8E8] border border-black/5 shadow-sm">
                <img
                  src={book.imageUrl}
                  alt={book.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=400';
                  }}
                />

                {/* Stock Tag Overlay */}
                {isOutOfStock ? (
                  <span className="absolute top-4 left-4 bg-red-600 text-white text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                    Out of Stock
                  </span>
                ) : isLowStock ? (
                  <span className="absolute top-4 left-4 bg-vibrant-orange text-white text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1 shadow-sm">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>Low Stock: {book.stock} left</span>
                  </span>
                ) : (
                  <span className="absolute top-4 left-4 bg-green-600 text-white text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                    In Stock ({book.stock})
                  </span>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={onAddToCart}
                  disabled={isOutOfStock}
                  id="btn-modal-add-to-cart"
                  className={`flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold uppercase tracking-wider text-xs cursor-pointer transition-all shadow-sm ${
                    isOutOfStock
                      ? 'bg-gray-100 text-gray-400 border border-black/5 cursor-not-allowed'
                      : 'bg-vibrant-teal hover:bg-vibrant-orange text-white'
                  }`}
                >
                  <ShoppingCart className="w-4.5 h-4.5" />
                  <span>{isOutOfStock ? 'Temporarily Out of Stock' : 'Add to Shopping Cart'}</span>
                </button>

                <button
                  onClick={onToggleWishlist}
                  id="btn-modal-toggle-wishlist"
                  className={`p-3.5 rounded-xl cursor-pointer transition-all border ${
                    isInWishlist
                      ? 'bg-vibrant-orange border-vibrant-orange text-white shadow-sm'
                      : 'bg-white hover:bg-gray-50 border-black/10 text-vibrant-charcoal hover:text-vibrant-orange'
                  }`}
                  title={isInWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}
                >
                  <Heart className={`w-5 h-5 ${isInWishlist ? 'fill-current' : ''}`} />
                </button>
              </div>
            </div>

            {/* Right Column: Meta details, Description & Reviews */}
            <div className="md:col-span-7 flex flex-col gap-6">
              <div>
                <span className="text-xs font-bold text-vibrant-orange uppercase tracking-wider bg-vibrant-orange/10 px-3 py-1 rounded-lg">
                  {book.category}
                </span>
                <h2 className="text-2xl md:text-3xl font-display font-black text-vibrant-teal tracking-tight mt-4">
                  {book.title}
                </h2>
                <p className="text-gray-500 font-bold text-xs uppercase tracking-wider mt-1.5">
                  by <span className="text-vibrant-charcoal font-black">{book.author}</span>
                </p>

                {/* Rating summary */}
                <div className="flex items-center gap-2 mt-3.5">
                  <div className="flex items-center text-amber-400">
                    <Star className="w-4.5 h-4.5 fill-current" />
                  </div>
                  <span className="text-sm font-bold text-vibrant-charcoal">{book.rating.toFixed(1)} out of 5</span>
                  <span className="text-sm text-gray-300">•</span>
                  <span className="text-sm text-gray-500 font-medium">{book.reviewsCount} verified customer reviews</span>
                </div>

                {/* Price Display */}
                <div className="mt-4.5 p-3.5 bg-[#F2F2F2] border border-black/5 rounded-2xl inline-flex items-center gap-3.5">
                  <span className="text-xs uppercase text-gray-500 font-bold tracking-wider">Bookstore Price</span>
                  <span className="text-2xl font-black text-vibrant-orange">${book.price.toFixed(2)}</span>
                </div>
              </div>

              {/* Description */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400">About this book</h4>
                <p className="text-gray-600 text-sm mt-2 leading-relaxed whitespace-pre-line bg-vibrant-ivory p-4 rounded-2xl border border-black/5">
                  {book.description}
                </p>
              </div>

              {/* Reviews and Ratings System */}
              <div className="border-t border-black/5 pt-6">
                <h4 className="text-base font-black text-vibrant-teal font-display flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-vibrant-orange" />
                  <span>Reader Reviews & Ratings</span>
                </h4>

                {/* Post New Review Form */}
                <form onSubmit={handleReviewSubmit} id="review-form" className="mt-4 bg-[#F2F2F2] border border-black/5 p-4 rounded-2xl flex flex-col gap-3">
                  <p className="text-xs font-bold text-vibrant-charcoal">Write a quick review:</p>

                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-500 font-medium">Your Rating:</span>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setNewRating(star)}
                          className="text-amber-400 hover:scale-110 transition-transform cursor-pointer"
                        >
                          <Star className={`w-5 h-5 ${star <= newRating ? 'fill-current' : 'text-gray-200'}`} />
                        </button>
                      ))}
                    </div>
                  </div>

                  <textarea
                    id="input-review-comment"
                    placeholder={currentUser ? "Share your experience with this book..." : "Please log in first, or write as a guest..."}
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    className="w-full min-h-[70px] bg-white border border-black/5 rounded-xl p-3 text-xs focus:ring-2 focus:ring-vibrant-orange focus:outline-hidden text-vibrant-charcoal font-medium"
                  />

                  {reviewError && <p className="text-xs text-rose-600 font-bold">{reviewError}</p>}

                  <div className="flex justify-between items-center">
                    <span className="text-[11px] text-gray-500 font-medium">
                      Posting as: <strong className="text-vibrant-teal font-bold">{currentUser ? currentUser.name : 'Guest Reader'}</strong>
                    </span>
                    <button
                      type="submit"
                      id="btn-submit-review"
                      className="px-4 py-2 bg-vibrant-teal hover:bg-vibrant-orange text-white text-xs font-bold uppercase tracking-wider rounded-xl cursor-pointer transition-colors shadow-xs"
                    >
                      Post Review
                    </button>
                  </div>
                </form>

                {/* List of Reviews */}
                <div className="mt-4 flex flex-col gap-3 max-h-[220px] overflow-y-auto pr-1">
                  {reviews.length === 0 ? (
                    <p className="text-xs text-gray-400 font-medium italic text-center py-6 bg-vibrant-ivory rounded-2xl border border-dashed border-black/10">
                      No reviews posted yet. Be the first to share your review!
                    </p>
                  ) : (
                    reviews.map((rev) => (
                      <div key={rev.id} className="p-4 bg-white border border-black/5 rounded-2xl shadow-2xs">
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="text-xs font-bold text-vibrant-teal">{rev.userName}</span>
                            <div className="flex items-center text-amber-400 gap-0.5 mt-0.5">
                              {Array.from({ length: 5 }).map((_, i) => (
                                <Star
                                  key={i}
                                  className={`w-3 h-3 ${i < rev.rating ? 'fill-current' : 'text-gray-200'}`}
                                />
                              ))}
                            </div>
                          </div>
                          <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {rev.date}
                          </span>
                        </div>
                        <p className="text-gray-600 text-xs mt-2.5 leading-relaxed font-medium">{rev.comment}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
