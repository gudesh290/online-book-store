import React from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { CartItem, Book } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  books: Book[];
  onUpdateQuantity: (bookId: string, delta: number) => void;
  onRemoveItem: (bookId: string) => void;
  onClearCart: () => void;
  onCheckout: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  books,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onCheckout,
}: CartDrawerProps) {
  if (!isOpen) return null;

  // Resolve books for cart items
  const cartWithDetails = cart.map((item) => {
    const book = books.find((b) => b.id === item.bookId);
    return {
      ...item,
      book,
    };
  }).filter((item) => item.book !== undefined) as {
    bookId: string;
    quantity: number;
    book: Book;
  }[];

  const subtotal = cartWithDetails.reduce((sum, item) => sum + item.book.price * item.quantity, 0);
  const tax = subtotal * 0.08; // 8% tax
  const shipping = subtotal > 50 || subtotal === 0 ? 0 : 4.99; // free shipping on orders > $50
  const total = subtotal + tax + shipping;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-vibrant-charcoal/60 backdrop-blur-md flex justify-end">
      {/* Slide-out Panel */}
      <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-200 border-l border-black/5">
        {/* Header */}
        <div className="p-5 border-b border-black/5 flex justify-between items-center bg-vibrant-teal text-white">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-vibrant-orange" />
            <h2 className="font-display font-black text-lg tracking-tight text-white">Shopping Cart ({cartWithDetails.length})</h2>
          </div>
          <button
            onClick={onClose}
            id="btn-close-cart"
            className="p-1.5 text-white/70 hover:text-white hover:bg-white/10 rounded-full cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* List Content */}
        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
          {cartWithDetails.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-6 bg-vibrant-ivory/50 rounded-[32px] border border-dashed border-black/10 m-2">
              <div className="p-4 bg-[#F2F2F2] rounded-full text-vibrant-orange mb-3">
                <ShoppingBag className="w-10 h-10" />
              </div>
              <h3 className="font-display font-bold text-vibrant-teal text-base">Your cart is empty</h3>
              <p className="text-xs text-gray-500 mt-1.5 max-w-[200px] leading-relaxed">
                Browse our selection and add books to begin your reading journey!
              </p>
              <button
                onClick={onClose}
                className="mt-5 px-5 py-2.5 bg-vibrant-teal text-white text-xs font-bold uppercase tracking-wider rounded-xl cursor-pointer hover:bg-vibrant-orange transition-colors"
              >
                Continue Browsing
              </button>
            </div>
          ) : (
            <>
              {/* Clear Cart Action */}
              <div className="flex justify-end">
                <button
                  onClick={onClearCart}
                  id="btn-clear-cart"
                  className="text-xs text-vibrant-orange hover:text-vibrant-orange/90 font-bold uppercase tracking-wider flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Clear entire cart</span>
                </button>
              </div>

              {/* Items List */}
              <div className="flex flex-col gap-3">
                {cartWithDetails.map((item) => (
                  <div
                    key={item.bookId}
                    id={`cart-item-${item.bookId}`}
                    className="flex gap-3.5 p-3.5 border border-black/5 rounded-2xl bg-[#F2F2F2]"
                  >
                    <img
                      src={item.book.imageUrl}
                      alt={item.book.title}
                      referrerPolicy="no-referrer"
                      className="w-12 h-16 object-cover rounded-xl border border-black/5 shrink-0 bg-white"
                    />

                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-bold text-vibrant-teal truncate">{item.book.title}</h4>
                      <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider truncate">{item.book.author}</p>
                      <p className="text-sm font-black text-vibrant-orange mt-1.5">${item.book.price.toFixed(2)}</p>
                    </div>

                    {/* Quantity controls */}
                    <div className="flex flex-col items-end justify-between shrink-0">
                      <button
                        onClick={() => onRemoveItem(item.bookId)}
                        id={`btn-remove-cart-item-${item.bookId}`}
                        className="text-gray-400 hover:text-vibrant-orange p-1 rounded-full cursor-pointer hover:bg-white transition-colors"
                        title="Remove book"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>

                      <div className="flex items-center gap-2 bg-white border border-black/5 rounded-lg p-1">
                        <button
                          onClick={() => onUpdateQuantity(item.bookId, -1)}
                          id={`btn-dec-quantity-${item.bookId}`}
                          className="p-1 text-gray-500 hover:text-vibrant-teal hover:bg-gray-100 rounded-sm cursor-pointer"
                          disabled={item.quantity <= 1}
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-bold text-vibrant-charcoal w-4 text-center">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.bookId, 1)}
                          id={`btn-inc-quantity-${item.bookId}`}
                          className="p-1 text-gray-500 hover:text-vibrant-teal hover:bg-gray-100 rounded-sm cursor-pointer"
                          disabled={item.quantity >= item.book.stock}
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Footer Summary */}
        {cartWithDetails.length > 0 && (
          <div className="border-t border-black/5 p-4.5 bg-[#F2F2F2] flex flex-col gap-3">
            <div className="flex flex-col gap-2 text-xs text-gray-500 font-semibold uppercase tracking-wider">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-bold text-vibrant-teal">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Tax (8%)</span>
                <span className="font-bold text-vibrant-teal">${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="font-bold text-vibrant-teal">
                  {shipping === 0 ? <span className="text-vibrant-orange font-black">FREE</span> : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              {shipping > 0 && (
                <p className="text-[10px] text-vibrant-orange text-right italic font-bold">
                  Add ${(50 - subtotal).toFixed(2)} more for free shipping!
                </p>
              )}
            </div>

            <div className="border-t border-black/10 pt-2 flex justify-between text-sm font-black text-vibrant-teal uppercase tracking-wider">
              <span>Estimated Total</span>
              <span className="text-vibrant-orange">${total.toFixed(2)}</span>
            </div>

            <button
              onClick={onCheckout}
              id="btn-cart-checkout"
              className="w-full mt-2 bg-vibrant-teal hover:bg-vibrant-orange text-white font-bold uppercase tracking-wider py-3.5 rounded-xl flex items-center justify-center gap-2 shadow-sm cursor-pointer transition-colors"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
