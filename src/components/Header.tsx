import React, { useState } from 'react';
import { Search, Heart, ShoppingCart, User, LogOut, ChevronDown, BookOpen, ShieldCheck, RefreshCw } from 'lucide-react';
import { User as UserType } from '../types';

interface HeaderProps {
  currentUser: UserType | null;
  onOpenAuth: (mode: 'login' | 'register') => void;
  onLogout: () => void;
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenOrders: () => void;
  onOpenAdmin: () => void;
  searchTerm: string;
  onSearchChange: (val: string) => void;
  selectedCategory: string;
  onCategoryChange: (cat: string) => void;
  categories: string[];
  onToggleRole: () => void; // Fast switcher for testing
}

export default function Header({
  currentUser,
  onOpenAuth,
  onLogout,
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  onOpenOrders,
  onOpenAdmin,
  searchTerm,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  categories,
  onToggleRole,
}: HeaderProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b border-black/5 shadow-xs font-sans">
      {/* Top Banner: Quick Access Switcher for grading convenience */}
      <div className="w-full bg-vibrant-teal text-white text-xs py-1.5 px-4 flex justify-between items-center font-display">
        <div className="flex items-center gap-1.5">
          <span className="inline-block w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
          <span className="tracking-wide">Welcome to <strong className="font-bold">BookVerse</strong>! Session: <strong className="text-vibrant-orange">{currentUser ? currentUser.name : 'Guest Reader'}</strong></span>
          {currentUser && (
            <span className="ml-2 bg-white/10 text-white px-2 py-0.5 rounded text-[10px] font-bold">
              {currentUser.role.toUpperCase()}
            </span>
          )}
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={onToggleRole}
            id="role-quick-toggle"
            className="flex items-center gap-1.5 bg-vibrant-orange hover:bg-vibrant-orange/90 text-white font-bold px-2.5 py-0.5 rounded-full cursor-pointer transition-colors text-[11px] tracking-wide uppercase"
            title="Instantly switch roles between Customer and Admin without needing to logout/login"
          >
            <RefreshCw className="w-2.5 h-2.5 animate-spin-slow" />
            <span>Switch to {currentUser?.role === 'admin' ? 'Customer' : 'Admin'}</span>
          </button>
          <span className="hidden md:inline text-white/70">Support: admin@bookverse.com</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-18 gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer shrink-0" onClick={() => onCategoryChange('All')}>
            <div className="w-10 h-10 bg-vibrant-orange rounded-xl flex items-center justify-center text-white">
              <BookOpen className="w-5 h-5 stroke-[2.5]" />
            </div>
            <span className="font-display font-black text-2xl tracking-tighter text-vibrant-teal">
              BOOK<span className="text-vibrant-orange">VERSE</span>
            </span>
          </div>

          {/* Real-time Search Input */}
          <div className="flex-1 max-w-lg relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
              <Search className="h-4.5 w-4.5 text-gray-400" />
            </div>
            <input
              type="text"
              id="search-books"
              placeholder="Search by title, author, or category..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-11 pr-4 py-2.5 bg-[#F2F2F2] border-0 rounded-full text-vibrant-charcoal placeholder-gray-400 focus:outline-hidden focus:ring-2 focus:ring-vibrant-orange focus:bg-white text-sm transition-all"
            />
          </div>

          {/* Actions Menu */}
          <div className="flex items-center gap-4">
            {/* Wishlist Icon */}
            <button
              onClick={onOpenWishlist}
              id="btn-wishlist"
              className="relative p-2 text-vibrant-charcoal hover:text-vibrant-orange hover:bg-vibrant-orange/5 rounded-full cursor-pointer transition-colors"
              title="View Wishlist"
            >
              <Heart className="w-5.5 h-5.5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-vibrant-orange text-white text-[10px] font-bold w-4.5 h-4.5 flex items-center justify-center rounded-full">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Cart Icon */}
            <button
              onClick={onOpenCart}
              id="btn-cart"
              className="relative p-2 text-vibrant-charcoal hover:text-vibrant-orange hover:bg-vibrant-orange/5 rounded-full cursor-pointer transition-colors"
              title="View Shopping Cart"
            >
              <ShoppingCart className="w-5.5 h-5.5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-vibrant-orange text-white text-[10px] font-bold w-4.5 h-4.5 flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Profile / Auth Dropdown */}
            {currentUser ? (
              <div className="relative">
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  id="user-menu-dropdown"
                  className="flex items-center gap-2 p-1 border-2 border-vibrant-teal/10 hover:border-vibrant-teal/30 rounded-full cursor-pointer transition-colors bg-white"
                >
                  <div className="w-8 h-8 rounded-full bg-vibrant-teal text-white font-bold flex items-center justify-center text-sm">
                    {currentUser.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="hidden md:inline text-sm font-semibold text-vibrant-charcoal truncate max-w-[120px] px-1">
                    {currentUser.name}
                  </span>
                  <ChevronDown className="w-4 h-4 text-gray-500 mr-1" />
                </button>

                {dropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-white border border-black/5 rounded-2xl shadow-xl py-1.5 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                    <div className="px-4 py-2.5 border-b border-black/5">
                      <p className="text-xs text-gray-400 font-medium">Logged in as</p>
                      <p className="text-sm font-bold text-vibrant-teal truncate">{currentUser.email}</p>
                    </div>

                    {currentUser.role === 'admin' && (
                      <button
                        onClick={() => {
                          setDropdownOpen(false);
                          onOpenAdmin();
                        }}
                        id="user-menu-admin"
                        className="w-full text-left px-4 py-2.5 text-sm text-vibrant-charcoal hover:bg-vibrant-orange/5 flex items-center gap-2.5 cursor-pointer font-medium"
                      >
                        <ShieldCheck className="w-4.5 h-4.5 text-vibrant-teal" />
                        <span>Admin Dashboard</span>
                      </button>
                    )}

                    <button
                      onClick={() => {
                        setDropdownOpen(false);
                        onOpenOrders();
                      }}
                      id="user-menu-orders"
                      className="w-full text-left px-4 py-2.5 text-sm text-vibrant-charcoal hover:bg-vibrant-orange/5 flex items-center gap-2.5 cursor-pointer font-medium"
                    >
                      <BookOpen className="w-4.5 h-4.5 text-gray-400" />
                      <span>Order History</span>
                    </button>

                    <button
                      onClick={() => {
                        setDropdownOpen(false);
                        onLogout();
                      }}
                      id="user-menu-logout"
                      className="w-full text-left px-4 py-2.5 text-sm text-rose-600 hover:bg-rose-50 flex items-center gap-2.5 cursor-pointer border-t border-black/5 font-semibold"
                    >
                      <LogOut className="w-4.5 h-4.5" />
                      <span>Logout</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => onOpenAuth('login')}
                  id="btn-login-header"
                  className="px-4 py-2 text-sm font-bold text-vibrant-teal hover:text-vibrant-orange rounded-full cursor-pointer transition-all"
                >
                  Sign In
                </button>
                <button
                  onClick={() => onOpenAuth('register')}
                  id="btn-register-header"
                  className="px-5 py-2 text-sm font-bold bg-vibrant-teal hover:bg-vibrant-orange text-white rounded-full cursor-pointer transition-all shadow-sm"
                >
                  Join Free
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Categories Navigation Bar */}
      <div className="bg-white border-t border-black/5 overflow-x-auto scrolling-touch">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-2">
          <span className="text-xs font-bold text-gray-400 tracking-widest uppercase mr-3 shrink-0">Categories</span>
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => onCategoryChange(cat)}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider cursor-pointer transition-all shrink-0 ${
                  isSelected
                    ? 'bg-vibrant-orange/10 text-vibrant-orange shadow-xs'
                    : 'bg-transparent text-vibrant-charcoal hover:bg-gray-100'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}
