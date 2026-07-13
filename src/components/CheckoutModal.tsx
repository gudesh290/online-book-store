import React, { useState } from 'react';
import { X, CreditCard, Landmark, Truck, ShieldCheck, ShoppingBag } from 'lucide-react';
import { CartItem, Book, User } from '../types';

interface CheckoutModalProps {
  currentUser: User | null;
  cart: CartItem[];
  books: Book[];
  onPlaceOrder: (shippingAddress: {
    name: string;
    email: string;
    phone: string;
    address: string;
  }, paymentMethod: string) => void;
  onClose: () => void;
}

export default function CheckoutModal({
  currentUser,
  cart,
  books,
  onPlaceOrder,
  onClose,
}: CheckoutModalProps) {
  const [name, setName] = useState(currentUser?.name || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [phone, setPhone] = useState(currentUser?.phone || '');
  const [address, setAddress] = useState(currentUser?.address || '');
  const [paymentMethod, setPaymentMethod] = useState('card');

  // Card details
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  // UPI detail
  const [upiId, setUpiId] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});

  const cartWithDetails = cart.map((item) => {
    const book = books.find((b) => b.id === item.bookId);
    return { ...item, book };
  }).filter((item) => item.book !== undefined) as {
    bookId: string;
    quantity: number;
    book: Book;
  }[];

  const subtotal = cartWithDetails.reduce((sum, item) => sum + item.book.price * item.quantity, 0);
  const tax = subtotal * 0.08;
  const shipping = subtotal > 50 ? 0 : 4.99;
  const total = subtotal + tax + shipping;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!name.trim()) newErrors.name = 'Full Name is required.';
    if (!email.trim() || !email.includes('@')) newErrors.email = 'Valid email is required.';
    if (!phone.trim()) newErrors.phone = 'Phone number is required.';
    if (!address.trim()) newErrors.address = 'Full shipping address is required.';

    if (paymentMethod === 'card') {
      if (!cardNumber.trim() || cardNumber.replace(/\s/g, '').length !== 16) {
        newErrors.cardNumber = 'Provide a valid 16-digit card number.';
      }
      if (!cardExpiry.trim() || !cardExpiry.includes('/')) {
        newErrors.cardExpiry = 'Expiry date must be in MM/YY format.';
      }
      if (!cardCvv.trim() || cardCvv.length < 3) {
        newErrors.cardCvv = 'Provide 3-digit CVV.';
      }
    } else if (paymentMethod === 'upi') {
      if (!upiId.trim() || !upiId.includes('@')) {
        newErrors.upiId = 'Provide a valid UPI ID (e.g. user@bank).';
      }
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onPlaceOrder({ name, email, phone, address }, paymentMethod);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-vibrant-charcoal/60 backdrop-blur-md flex items-center justify-center p-4">
      {/* Modal Container */}
      <div className="relative bg-white w-full max-w-4xl rounded-[32px] shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150 max-h-[90vh] flex flex-col border border-black/5">
        {/* Close */}
        <button
          onClick={onClose}
          id="btn-close-checkout"
          className="absolute top-5 right-5 z-10 p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-full cursor-pointer transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-5 border-b border-black/5 bg-vibrant-teal text-white">
          <h2 className="font-display font-black text-lg tracking-tight text-white">Secure Book Checkout</h2>
          <p className="text-xs text-white/80">Provide shipping details to complete your order</p>
        </div>

        {/* Scrollable grid */}
        <form onSubmit={handleSubmit} id="checkout-form" className="overflow-y-auto flex-1 p-6 grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Left Column: Form Info */}
          <div className="md:col-span-7 flex flex-col gap-6">
            {/* Section 1: Contact & Shipping */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3.5 flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-vibrant-orange" />
                <span>1. Shipping & Contact Information</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-vibrant-charcoal mb-1">Full Name</label>
                  <input
                    type="text"
                    id="checkout-name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-black/5 rounded-xl text-xs focus:ring-2 focus:ring-vibrant-orange focus:outline-hidden bg-[#F2F2F2]"
                    placeholder="E.g. John Doe"
                  />
                  {errors.name && <p className="text-[10px] text-rose-600 mt-1 font-bold">{errors.name}</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold text-vibrant-charcoal mb-1">Email Address</label>
                  <input
                    type="email"
                    id="checkout-email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-black/5 rounded-xl text-xs focus:ring-2 focus:ring-vibrant-orange focus:outline-hidden bg-[#F2F2F2]"
                    placeholder="john@example.com"
                  />
                  {errors.email && <p className="text-[10px] text-rose-600 mt-1 font-bold">{errors.email}</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold text-vibrant-charcoal mb-1">Phone Number</label>
                  <input
                    type="tel"
                    id="checkout-phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-black/5 rounded-xl text-xs focus:ring-2 focus:ring-vibrant-orange focus:outline-hidden bg-[#F2F2F2]"
                    placeholder="E.g. +1 (555) 019-2834"
                  />
                  {errors.phone && <p className="text-[10px] text-rose-600 mt-1 font-bold">{errors.phone}</p>}
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-vibrant-charcoal mb-1">Shipping Address</label>
                  <textarea
                    id="checkout-address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full min-h-[60px] px-3.5 py-2.5 border border-black/5 rounded-xl text-xs focus:ring-2 focus:ring-vibrant-orange focus:outline-hidden bg-[#F2F2F2]"
                    placeholder="123 Street Name, Apartment, State, ZIP Code"
                  />
                  {errors.address && <p className="text-[10px] text-rose-600 mt-1 font-bold">{errors.address}</p>}
                </div>
              </div>
            </div>

            {/* Section 2: Secure Payment Gateway Simulation */}
            <div className="border-t border-black/5 pt-6">
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3.5 flex items-center gap-1.5">
                <CreditCard className="w-4 h-4 text-vibrant-orange" />
                <span>2. Payment Method Gateway</span>
              </h3>

              {/* Selector Tabs */}
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { id: 'card', label: 'Credit/Debit Card', icon: CreditCard },
                  { id: 'upi', label: 'UPI / NetBanking', icon: Landmark },
                  { id: 'cod', label: 'Cash on Delivery', icon: Truck },
                ].map((p) => {
                  const IconComp = p.icon;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setPaymentMethod(p.id)}
                      id={`pay-tab-${p.id}`}
                      className={`py-3 px-2 border rounded-xl flex flex-col items-center gap-1.5 text-center cursor-pointer transition-all ${
                        paymentMethod === p.id
                          ? 'border-vibrant-orange bg-vibrant-orange/10 text-vibrant-orange font-bold'
                          : 'border-black/5 bg-white text-vibrant-charcoal hover:bg-gray-50'
                      }`}
                    >
                      <IconComp className="w-4.5 h-4.5" />
                      <span className="text-[10px] font-bold uppercase tracking-wider leading-tight">{p.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Conditional Payment forms */}
              <div className="mt-4 p-4.5 bg-[#F2F2F2] border border-black/5 rounded-2xl">
                {paymentMethod === 'card' && (
                  <div className="grid grid-cols-3 gap-3">
                    <div className="col-span-3">
                      <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Card Number</label>
                      <input
                        type="text"
                        id="card-number-input"
                        placeholder="4111 2222 3333 4444"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, '').substring(0, 16))}
                        className="w-full px-3 py-2 bg-white border border-black/5 rounded-xl text-xs text-vibrant-charcoal font-medium"
                      />
                      {errors.cardNumber && <p className="text-[10px] text-rose-600 mt-1 font-bold">{errors.cardNumber}</p>}
                    </div>
                    <div className="col-span-2">
                      <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Expiry Date</label>
                      <input
                        type="text"
                        id="card-expiry-input"
                        placeholder="MM/YY"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value.substring(0, 5))}
                        className="w-full px-3 py-2 bg-white border border-black/5 rounded-xl text-xs text-vibrant-charcoal font-medium"
                      />
                      {errors.cardExpiry && <p className="text-[10px] text-rose-600 mt-1 font-bold">{errors.cardExpiry}</p>}
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">CVV</label>
                      <input
                        type="password"
                        id="card-cvv-input"
                        placeholder="123"
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, '').substring(0, 3))}
                        className="w-full px-3 py-2 bg-white border border-black/5 rounded-xl text-xs text-vibrant-charcoal font-medium"
                      />
                      {errors.cardCvv && <p className="text-[10px] text-rose-600 mt-1 font-bold">{errors.cardCvv}</p>}
                    </div>
                  </div>
                )}

                {paymentMethod === 'upi' && (
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">UPI ID (VPA)</label>
                    <input
                      type="text"
                      id="upi-id-input"
                      placeholder="username@bank"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-black/5 rounded-xl text-xs text-vibrant-charcoal font-medium"
                    />
                    {errors.upiId && <p className="text-[10px] text-rose-600 mt-1 font-bold">{errors.upiId}</p>}
                    <p className="text-[10px] text-gray-400 mt-1.5 italic font-medium">
                      A request will be sent to your UPI app for completion.
                    </p>
                  </div>
                )}

                {paymentMethod === 'cod' && (
                  <div className="flex items-center gap-3 text-gray-600 py-1">
                    <ShieldCheck className="w-5.5 h-5.5 text-vibrant-teal shrink-0" />
                    <div>
                      <p className="text-xs font-bold text-vibrant-teal uppercase tracking-wider">Cash on Delivery Verified</p>
                      <p className="text-[10px] text-gray-400 font-medium leading-relaxed">Pay securely in cash or card when the driver delivers books to your door.</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Order Summary list */}
          <div className="md:col-span-5 bg-vibrant-ivory/50 border border-black/5 p-4.5 rounded-2xl flex flex-col gap-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-1 flex items-center gap-1.5">
              <ShoppingBag className="w-4 h-4 text-vibrant-orange" />
              <span>Order Books Summary</span>
            </h3>

            {/* Book list items */}
            <div className="flex flex-col gap-2 max-h-[220px] overflow-y-auto pr-1">
              {cartWithDetails.map((item) => (
                <div key={item.bookId} className="flex gap-2.5 p-2.5 bg-white rounded-xl border border-black/5 shadow-2xs">
                  <img
                    src={item.book.imageUrl}
                    alt={item.book.title}
                    referrerPolicy="no-referrer"
                    className="w-8 h-10 object-cover rounded-md border border-black/5"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-[11px] font-bold text-vibrant-teal truncate">{item.book.title}</h4>
                    <p className="text-[9px] text-gray-400 font-bold uppercase tracking-wider truncate">Qty: {item.quantity}</p>
                  </div>
                  <span className="text-[11px] font-bold text-vibrant-charcoal">${(item.book.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            {/* Calculations breakdown */}
            <div className="border-t border-black/5 pt-3.5 flex flex-col gap-2 text-xs text-gray-500 font-semibold uppercase tracking-wider">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-bold text-vibrant-teal">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Estimated Tax (8%)</span>
                <span className="font-bold text-vibrant-teal">${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping fee</span>
                <span className="font-bold text-vibrant-teal">
                  {shipping === 0 ? <span className="text-vibrant-orange font-black">FREE</span> : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="border-t border-black/10 mt-1 pt-2.5 flex justify-between text-sm font-black text-vibrant-teal">
                <span>Order Total Amount</span>
                <span className="text-vibrant-orange">${total.toFixed(2)}</span>
              </div>
            </div>

            {/* Place Order CTA */}
            <button
              type="submit"
              id="btn-place-order"
              className="w-full bg-vibrant-orange hover:bg-vibrant-teal text-white font-bold uppercase tracking-widest py-3.5 rounded-xl flex items-center justify-center gap-2 cursor-pointer shadow-sm transition-all text-xs mt-3"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Complete Payment & Order</span>
            </button>
            <p className="text-[10px] text-gray-400 text-center italic font-semibold uppercase tracking-wider">
              SSL Secured 256-bit Connection
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
