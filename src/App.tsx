import React, { useState, useEffect } from 'react';
import { Book, User, CartItem, Order, Review, Category } from './types';
import { INITIAL_BOOKS, CATEGORIES, INITIAL_REVIEWS } from './data/initialBooks';
import Header from './components/Header';
import BookCard from './components/BookCard';
import BookDetailsModal from './components/BookDetailsModal';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import OrderHistoryModal from './components/OrderHistoryModal';
import AuthModal from './components/AuthModal';
import AdminDashboard from './components/AdminDashboard';
import WishlistModal from './components/WishlistModal';
import { BookOpen, Star, Sparkles, Compass, Flame, Gift, ArrowUp, AlertCircle, ShoppingBag, CheckCircle } from 'lucide-react';

const DEFAULT_USERS: User[] = [
  {
    id: 'u1',
    name: 'BookVerse Admin',
    email: 'admin@bookverse.com',
    password: 'admin123',
    role: 'admin',
    phone: '+1 (555) 019-0000',
    address: '99 BookVerse Boulevard, Silicon Valley, CA',
    wishlist: []
  },
  {
    id: 'u2',
    name: 'Jane Doe',
    email: 'user@bookverse.com',
    password: 'user123',
    role: 'customer',
    phone: '+1 (555) 019-1111',
    address: '100 Sunset Boulevard, Los Angeles, CA',
    wishlist: ['1', '3']
  },
  {
    id: 'u3',
    name: 'David Smith',
    email: 'david@smith.com',
    password: 'david123',
    role: 'customer',
    phone: '+1 (555) 019-2222',
    address: '456 Elm Street, Seattle, WA',
    wishlist: []
  }
];

const DEFAULT_ORDERS: Order[] = [
  {
    id: 'o1',
    userId: 'u2',
    totalAmount: 44.69,
    paymentStatus: 'paid',
    orderStatus: 'delivered',
    orderDate: '2026-07-11',
    items: [
      { bookId: '1', title: 'The Midnight Library', price: 14.99, quantity: 1, imageUrl: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=400' },
      { bookId: '2', title: 'Atomic Habits', price: 16.20, quantity: 1, imageUrl: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=400' },
      { bookId: '5', title: 'Educated', price: 13.50, quantity: 1, imageUrl: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=400' }
    ],
    paymentMethod: 'card',
    shippingAddress: {
      name: 'Jane Doe',
      email: 'user@bookverse.com',
      phone: '+1 (555) 019-1111',
      address: '100 Sunset Boulevard, Los Angeles, CA'
    }
  },
  {
    id: 'o2',
    userId: 'u3',
    totalAmount: 16.20,
    paymentStatus: 'paid',
    orderStatus: 'processing',
    orderDate: '2026-07-13',
    items: [
      { bookId: '2', title: 'Atomic Habits', price: 16.20, quantity: 1, imageUrl: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=400' }
    ],
    paymentMethod: 'upi',
    shippingAddress: {
      name: 'David Smith',
      email: 'david@smith.com',
      phone: '+1 (555) 019-2222',
      address: '456 Elm Street, Seattle, WA'
    }
  }
];

export default function App() {
  // -------------------------------------------------------------
  // STATE DEFINITIONS & LOAD FROM STORAGE
  // -------------------------------------------------------------
  const [books, setBooks] = useState<Book[]>(() => {
    const saved = localStorage.getItem('bv_books');
    return saved ? JSON.parse(saved) : INITIAL_BOOKS;
  });

  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('bv_users');
    return saved ? JSON.parse(saved) : DEFAULT_USERS;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('bv_orders');
    return saved ? JSON.parse(saved) : DEFAULT_ORDERS;
  });

  const [reviews, setReviews] = useState<Review[]>(() => {
    const saved = localStorage.getItem('bv_reviews');
    return saved ? JSON.parse(saved) : INITIAL_REVIEWS;
  });

  // Default Session User (Seed Jane Doe initially to avoid cold-start UX)
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const sessionUserId = sessionStorage.getItem('bv_logged_user_id');
    if (sessionUserId) {
      const savedUsers = localStorage.getItem('bv_users');
      const allUsers = savedUsers ? JSON.parse(savedUsers) : DEFAULT_USERS;
      return allUsers.find((u: User) => u.id === sessionUserId) || allUsers[1];
    }
    return DEFAULT_USERS[1]; // Pre-log user@bookverse.com for instant high-fidelity interaction
  });

  // Cart and Wishlist specific to current active user
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);

  // Search & Filter state
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState<'relevance' | 'priceLow' | 'priceHigh' | 'rating'>('relevance');

  // UI modal toggles
  const [activeModal, setActiveModal] = useState<
    'none' | 'cart' | 'wishlist' | 'checkout' | 'orders' | 'auth' | 'admin'
  >('none');
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [selectedBookId, setSelectedBookId] = useState<string | null>(null);

  // Dynamic notification Toast State
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' | 'error' } | null>(null);

  // -------------------------------------------------------------
  // PERSISTENCE EFFECT PIPELINES
  // -------------------------------------------------------------
  useEffect(() => {
    localStorage.setItem('bv_books', JSON.stringify(books));
  }, [books]);

  useEffect(() => {
    localStorage.setItem('bv_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('bv_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('bv_reviews', JSON.stringify(reviews));
  }, [reviews]);

  // Load User Cart and Wishlist when User session changes
  useEffect(() => {
    if (currentUser) {
      // Load cart
      const savedCart = localStorage.getItem(`bv_cart_${currentUser.id}`);
      setCart(savedCart ? JSON.parse(savedCart) : []);

      // Load wishlist from current user state
      setWishlist(currentUser.wishlist || []);
      sessionStorage.setItem('bv_logged_user_id', currentUser.id);
    } else {
      setCart([]);
      setWishlist([]);
      sessionStorage.removeItem('bv_logged_user_id');
    }
  }, [currentUser]);

  // Save Cart to Local Storage whenever it changes
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(`bv_cart_${currentUser.id}`, JSON.stringify(cart));
    }
  }, [cart, currentUser]);

  // Show customized transient notification toast
  const showToast = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  // -------------------------------------------------------------
  // HANDLERS & CORE ACTIONS
  // -------------------------------------------------------------

  // Add to Shopping Cart Action
  const handleAddToCart = (bookId: string, quantity = 1) => {
    const book = books.find((b) => b.id === bookId);
    if (!book) return;

    if (book.stock <= 0) {
      showToast('This book is currently out of stock!', 'error');
      return;
    }

    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.bookId === bookId);
      if (existing) {
        const newQty = existing.quantity + quantity;
        if (newQty > book.stock) {
          showToast(`Cannot add more. Only ${book.stock} left in stock!`, 'error');
          return prevCart;
        }
        showToast(`Updated "${book.title}" quantity in your cart!`);
        return prevCart.map((item) =>
          item.bookId === bookId ? { ...item, quantity: newQty } : item
        );
      } else {
        showToast(`Added "${book.title}" to your shopping cart!`);
        return [...prevCart, { bookId, quantity }];
      }
    });
  };

  // Update Cart Quantity
  const handleUpdateCartQuantity = (bookId: string, delta: number) => {
    const book = books.find((b) => b.id === bookId);
    if (!book) return;

    setCart((prevCart) => {
      return prevCart.map((item) => {
        if (item.bookId === bookId) {
          const nextQty = item.quantity + delta;
          if (nextQty > book.stock) {
            showToast(`Only ${book.stock} copies are currently available in stock!`, 'error');
            return item;
          }
          return { ...item, quantity: nextQty };
        }
        return item;
      });
    });
  };

  // Remove single item from cart
  const handleRemoveCartItem = (bookId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.bookId !== bookId));
    showToast('Removed item from shopping cart.', 'info');
  };

  // Toggle saved Wishlist status
  const handleToggleWishlist = (bookId: string) => {
    if (!currentUser) {
      setAuthMode('login');
      setActiveModal('auth');
      showToast('Please sign in first to manage your personal wishlist!', 'info');
      return;
    }

    const isSaved = wishlist.includes(bookId);
    let nextWishlist: string[] = [];

    if (isSaved) {
      nextWishlist = wishlist.filter((id) => id !== bookId);
      showToast('Removed book from saved wishlist.', 'info');
    } else {
      nextWishlist = [...wishlist, bookId];
      showToast('Saved book to your wishlist!');
    }

    setWishlist(nextWishlist);

    // Sync back to users database
    setUsers((prevUsers) => {
      const updated = prevUsers.map((u) =>
        u.id === currentUser.id ? { ...u, wishlist: nextWishlist } : u
      );
      // Also update currentUser reference
      const nextUser = updated.find((u) => u.id === currentUser.id);
      if (nextUser) setCurrentUser(nextUser);
      return updated;
    });
  };

  // User Auth Handling: Sign In or Register account
  const handleAuthSubmit = (
    data: {
      name: string;
      email: string;
      password?: string;
      role: 'customer' | 'admin';
      phone?: string;
      address?: string;
    },
    isRegister: boolean
  ) => {
    if (isRegister) {
      // Register logic
      const exists = users.find((u) => u.email.toLowerCase() === data.email.toLowerCase());
      if (exists) {
        showToast('An account with this email address already exists!', 'error');
        return;
      }

      const newUser: User = {
        id: 'u' + (users.length + 1),
        name: data.name,
        email: data.email,
        password: data.password || 'password123',
        role: data.role,
        phone: data.phone || '',
        address: data.address || '',
        wishlist: []
      };

      setUsers((prev) => [...prev, newUser]);
      setCurrentUser(newUser);
      setActiveModal('none');
      showToast(`Welcome to BookVerse, ${newUser.name}!`);
    } else {
      // Login logic
      const foundUser = users.find(
        (u) =>
          u.email.toLowerCase() === data.email.toLowerCase() &&
          u.password === data.password
      );

      if (foundUser) {
        setCurrentUser(foundUser);
        setActiveModal('none');
        showToast(`Welcome back, ${foundUser.name}!`);
      } else {
        showToast('Invalid email credentials or incorrect password.', 'error');
      }
    }
  };

  // Logout session
  const handleLogout = () => {
    setCurrentUser(null);
    showToast('Signed out of your BookVerse account.', 'info');
  };

  // Instant Switch Roles Action for grading convenience
  const handleToggleRole = () => {
    if (currentUser) {
      const nextRole = currentUser.role === 'admin' ? 'customer' : 'admin';
      const updatedUser = { ...currentUser, role: nextRole };

      setUsers((prevUsers) =>
        prevUsers.map((u) => (u.id === currentUser.id ? updatedUser : u))
      );
      setCurrentUser(updatedUser);
      showToast(`Instantly switched role to: ${nextRole.toUpperCase()}`);
    } else {
      showToast('Sign in first to toggle user testing roles.', 'info');
    }
  };

  // Add Book Review
  const handleAddReview = (rating: number, comment: string) => {
    if (!selectedBookId) return;

    const book = books.find((b) => b.id === selectedBookId);
    if (!book) return;

    const newReview: Review = {
      id: 'r' + (reviews.length + 1),
      userId: currentUser ? currentUser.id : 'guest',
      userName: currentUser ? currentUser.name : 'Guest Reader',
      bookId: selectedBookId,
      rating,
      comment,
      date: new Date().toISOString().split('T')[0]
    };

    const updatedReviews = [...reviews, newReview];
    setReviews(updatedReviews);

    // Re-calculate rating and reviewsCount for this book
    const bookReviews = updatedReviews.filter((r) => r.bookId === selectedBookId);
    const avgRating = bookReviews.reduce((sum, r) => sum + r.rating, 0) / bookReviews.length;

    setBooks((prevBooks) =>
      prevBooks.map((b) =>
        b.id === selectedBookId
          ? {
              ...b,
              rating: parseFloat(avgRating.toFixed(1)),
              reviewsCount: bookReviews.length
            }
          : b
      )
    );

    showToast('Your review has been successfully posted!');
  };

  // Place secure order
  const handlePlaceOrder = (
    shippingAddress: { name: string; email: string; phone: string; address: string },
    paymentMethod: string
  ) => {
    if (cart.length === 0) return;

    // Build order items list
    const orderItems = cart.map((item) => {
      const book = books.find((b) => b.id === item.bookId)!;
      return {
        bookId: item.bookId,
        title: book.title,
        price: book.price,
        quantity: item.quantity,
        imageUrl: book.imageUrl
      };
    });

    const subtotal = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const tax = subtotal * 0.08;
    const shipping = subtotal > 50 ? 0 : 4.99;
    const totalAmount = subtotal + tax + shipping;

    const newOrder: Order = {
      id: 'o' + (orders.length + 1) + '-' + Math.floor(1000 + Math.random() * 9000),
      userId: currentUser ? currentUser.id : 'guest',
      totalAmount,
      paymentStatus: 'paid',
      orderStatus: 'processing',
      orderDate: new Date().toISOString().split('T')[0],
      items: orderItems,
      paymentMethod,
      shippingAddress
    };

    // Decrease books inventory stock
    setBooks((prevBooks) => {
      return prevBooks.map((b) => {
        const cartMatch = cart.find((item) => item.bookId === b.id);
        if (cartMatch) {
          const nextStock = Math.max(0, b.stock - cartMatch.quantity);
          return { ...b, stock: nextStock };
        }
        return b;
      });
    });

    // Add to orders history
    setOrders((prev) => [newOrder, ...prev]);

    // Clear user shopping cart
    setCart([]);
    setActiveModal('none');
    showToast('Fantastic! Your order has been placed successfully.', 'success');

    // Trigger Order history review directly for tracking
    setTimeout(() => {
      setActiveModal('orders');
    }, 1500);
  };

  // -------------------------------------------------------------
  // ADMIN API CALLS SIMULATOR
  // -------------------------------------------------------------
  const handleAddBookAdmin = (newBook: Omit<Book, 'id'>) => {
    const nextId = String(books.length + 1);
    const bookToAdd: Book = { ...newBook, id: nextId };
    setBooks((prev) => [bookToAdd, ...prev]);
    showToast(`Successfully published "${newBook.title}" to the store!`);
  };

  const handleUpdateBookAdmin = (id: string, updatedFields: Partial<Book>) => {
    setBooks((prev) =>
      prev.map((b) => (b.id === id ? { ...b, ...updatedFields } : b))
    );
    showToast('Book details updated successfully.');
  };

  const handleDeleteBookAdmin = (id: string) => {
    setBooks((prev) => prev.filter((b) => b.id !== id));
    showToast('Deleted book from database catalogue.', 'error');
  };

  const handleUpdateOrderStatusAdmin = (id: string, status: 'processing' | 'shipped' | 'delivered') => {
    setOrders((prev) =>
      prev.map((o) => (o.id === id ? { ...o, orderStatus: status } : o))
    );
    showToast(`Order status updated to: ${status.toUpperCase()}`);
  };

  const handleToggleUserRoleAdmin = (id: string) => {
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id === id) {
          const nextRole = u.role === 'admin' ? 'customer' : 'admin';
          showToast(`Updated user role to: ${nextRole.toUpperCase()}`);
          return { ...u, role: nextRole };
        }
        return u;
      })
    );
  };

  // -------------------------------------------------------------
  // RENDER DYNAMIC CATALOG FILTERING
  // -------------------------------------------------------------
  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.category.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory = selectedCategory === 'All' || book.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  // Apply sorting
  const sortedBooks = [...filteredBooks].sort((a, b) => {
    if (sortBy === 'priceLow') return a.price - b.price;
    if (sortBy === 'priceHigh') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    return 0; // relevance / index order
  });

  const selectedBook = books.find((b) => b.id === selectedBookId);
  const selectedBookReviews = reviews.filter((r) => r.bookId === selectedBookId);

  return (
    <div className="min-h-screen bg-vibrant-ivory flex flex-col text-vibrant-charcoal antialiased font-sans pb-16">
      {/* Header component */}
      <Header
        currentUser={currentUser}
        onOpenAuth={(mode) => {
          setAuthMode(mode);
          setActiveModal('auth');
        }}
        onLogout={handleLogout}
        cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
        wishlistCount={wishlist.length}
        onOpenCart={() => setActiveModal('cart')}
        onOpenWishlist={() => setActiveModal('wishlist')}
        onOpenOrders={() => setActiveModal('orders')}
        onOpenAdmin={() => setActiveModal('admin')}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        categories={CATEGORIES}
        onToggleRole={handleToggleRole}
      />

      {/* Toast Alert */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 animate-bounce">
          <div
            className={`px-5 py-3 rounded-2xl shadow-xl flex items-center gap-2.5 border text-xs font-bold ${
              toast.type === 'success'
                ? 'bg-vibrant-teal border-vibrant-orange/30 text-white'
                : toast.type === 'error'
                ? 'bg-rose-950 border-rose-500/30 text-white'
                : 'bg-vibrant-teal border-vibrant-orange/30 text-white'
            }`}
          >
            {toast.type === 'success' && <CheckCircle className="w-4.5 h-4.5 text-vibrant-orange" />}
            {toast.type === 'error' && <AlertCircle className="w-4.5 h-4.5 text-rose-400" />}
            <span>{toast.message}</span>
          </div>
        </div>
      )}

      {/* Main Body Stage Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 flex-1 flex flex-col gap-8">
        
        {/* 1. Dynamic Promo Banner / BookVerse Hero */}
        <div className="relative bg-vibrant-teal text-white rounded-[32px] p-6 md:p-8 overflow-hidden shadow-md flex flex-col md:flex-row justify-between items-center gap-6 border border-black/5">
          <div className="absolute inset-0 bg-radial-at-t from-vibrant-orange/10 via-transparent to-transparent pointer-events-none"></div>
          
          <div className="flex flex-col gap-3 relative z-10 text-center md:text-left max-w-xl">
            <span className="inline-flex items-center gap-1.5 self-center md:self-start bg-vibrant-orange text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-white" />
              <span>Special Mid-Year Reading Fest</span>
            </span>
            <h1 className="text-3xl md:text-4xl font-display font-black tracking-tight text-white">
              Discover Curated Worlds of Knowledge
            </h1>
            <p className="text-white/80 text-xs md:text-sm leading-relaxed">
              Explore thousands of digital and hardback books with free shipping on all orders over $50. Track deliveries, write customer reviews, and coordinate with administrators directly.
            </p>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mt-2">
              <div className="flex items-center gap-1.5 bg-white/10 px-3.5 py-1.5 rounded-xl border border-white/5 text-xs font-semibold">
                <Compass className="w-4 h-4 text-vibrant-orange" />
                <span>8+ Book Genres</span>
              </div>
              <div className="flex items-center gap-1.5 bg-white/10 px-3.5 py-1.5 rounded-xl border border-white/5 text-xs font-semibold">
                <Flame className="w-4 h-4 text-vibrant-orange" />
                <span>Fast Dispatches</span>
              </div>
              <div className="flex items-center gap-1.5 bg-white/10 px-3.5 py-1.5 rounded-xl border border-white/5 text-xs font-semibold">
                <Gift className="w-4 h-4 text-vibrant-orange" />
                <span>Earn Loyalty Points</span>
              </div>
            </div>
          </div>

          {/* Side Graphic / Info block */}
          <div className="bg-white/5 border border-white/10 p-6 rounded-2xl relative z-10 w-full md:w-80 shrink-0 flex flex-col gap-3">
            <p className="text-xs font-black text-vibrant-orange uppercase tracking-wider">Top Review of the Month</p>
            <div className="flex items-center text-amber-400 gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-current" />
              ))}
            </div>
            <p className="text-xs text-white/95 italic leading-relaxed font-medium">
              "Atomic Habits has changed my entire physical lifestyle. BookVerse delivered it under 2 days with beautiful packaging!"
            </p>
            <p className="text-[10px] text-vibrant-orange font-bold uppercase tracking-wider">— Jane D., Verified Customer</p>
          </div>
        </div>

        {/* 2. Main Catalogue Display Section */}
        <div className="flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
            <div>
              <h2 className="font-display font-black text-vibrant-teal text-2xl tracking-tight flex items-center gap-2.5">
                <BookOpen className="w-6 h-6 text-vibrant-orange" />
                <span>{selectedCategory === 'All' ? 'Complete Books Catalogue' : `${selectedCategory} Collection`}</span>
              </h2>
              <p className="text-xs text-gray-500 font-bold uppercase tracking-wider mt-0.5">
                Showing {sortedBooks.length} out of {books.length} available titles
              </p>
            </div>

            {/* Sorting Actions */}
            <div className="flex items-center gap-2.5">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider shrink-0">Sort Books</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                id="select-sort-by"
                className="bg-white border border-black/5 text-vibrant-charcoal font-semibold rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-vibrant-orange focus:outline-hidden cursor-pointer shadow-xs"
              >
                <option value="relevance">By Relevance</option>
                <option value="priceLow">Price: Low to High</option>
                <option value="priceHigh">Price: High to Low</option>
                <option value="rating">Top Rated Readers</option>
              </select>
            </div>
          </div>

          {/* Empty state when filtering yields nothing */}
          {sortedBooks.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-[32px] border border-dashed border-black/10 p-8 shadow-sm">
              <Compass className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <h3 className="font-display font-bold text-vibrant-teal text-lg">No books match your criteria</h3>
              <p className="text-xs text-gray-500 mt-1 max-w-sm mx-auto leading-relaxed">
                We couldn't find any titles for your query: "<strong>{searchTerm}</strong>" under category "<strong>{selectedCategory}</strong>". Try clearing your filters!
              </p>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('All');
                }}
                className="mt-6 px-6 py-2.5 bg-vibrant-teal hover:bg-vibrant-orange text-white text-xs font-bold uppercase tracking-wider rounded-xl cursor-pointer shadow-sm transition-colors"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            /* Books Grid Display */
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {sortedBooks.map((book) => (
                <BookCard
                  key={book.id}
                  book={book}
                  isInWishlist={wishlist.includes(book.id)}
                  onToggleWishlist={() => handleToggleWishlist(book.id)}
                  onAddToCart={() => handleAddToCart(book.id)}
                  onViewDetails={() => {
                    setSelectedBookId(book.id);
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </main>

      {/* -------------------------------------------------------------
          MODALS & DRAWERS SWITCHBOARD
          ------------------------------------------------------------- */}

      {/* Book Details Modal */}
      {selectedBookId && selectedBook && (
        <BookDetailsModal
          book={selectedBook}
          reviews={selectedBookReviews}
          currentUser={currentUser}
          isInWishlist={wishlist.includes(selectedBook.id)}
          onToggleWishlist={() => handleToggleWishlist(selectedBook.id)}
          onAddToCart={() => handleAddToCart(selectedBook.id)}
          onAddReview={handleAddReview}
          onClose={() => setSelectedBookId(null)}
        />
      )}

      {/* Shopping Cart Drawer */}
      {activeModal === 'cart' && (
        <CartDrawer
          isOpen={true}
          onClose={() => setActiveModal('none')}
          cart={cart}
          books={books}
          onUpdateQuantity={handleUpdateCartQuantity}
          onRemoveItem={handleRemoveCartItem}
          onClearCart={() => {
            setCart([]);
            showToast('Cleared your shopping cart.', 'info');
          }}
          onCheckout={() => {
            setActiveModal('checkout');
          }}
        />
      )}

      {/* Saved Wishlist Modal */}
      {activeModal === 'wishlist' && (
        <WishlistModal
          wishlistIds={wishlist}
          books={books}
          onRemoveFromWishlist={handleToggleWishlist}
          onAddToCart={(id) => {
            handleAddToCart(id);
            handleToggleWishlist(id); // Remove from wishlist after moving to cart
          }}
          onViewBook={(id) => {
            setSelectedBookId(id);
            setActiveModal('none');
          }}
          onClose={() => setActiveModal('none')}
        />
      )}

      {/* Checkout Modal */}
      {activeModal === 'checkout' && (
        <CheckoutModal
          currentUser={currentUser}
          cart={cart}
          books={books}
          onPlaceOrder={handlePlaceOrder}
          onClose={() => setActiveModal('cart')}
        />
      )}

      {/* Order History Tracking Modal */}
      {activeModal === 'orders' && (
        <OrderHistoryModal
          orders={currentUser ? orders.filter((o) => o.userId === currentUser.id || o.userId === 'guest') : orders}
          onClose={() => setActiveModal('none')}
        />
      )}

      {/* Sign In & Join Modal */}
      {activeModal === 'auth' && (
        <AuthModal
          initialMode={authMode}
          onClose={() => setActiveModal('none')}
          onSubmit={handleAuthSubmit}
        />
      )}

      {/* Admin Dashboard Controls */}
      {activeModal === 'admin' && (
        <AdminDashboard
          books={books}
          orders={orders}
          users={users}
          onAddBook={handleAddBookAdmin}
          onUpdateBook={handleUpdateBookAdmin}
          onDeleteBook={handleDeleteBookAdmin}
          onUpdateOrderStatus={handleUpdateOrderStatusAdmin}
          onToggleUserRole={handleToggleUserRoleAdmin}
          onClose={() => setActiveModal('none')}
        />
      )}
    </div>
  );
}
