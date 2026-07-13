import React, { useState } from 'react';
import { X, Mail, Lock, User, MapPin, Phone, ShieldCheck } from 'lucide-react';

interface AuthModalProps {
  initialMode: 'login' | 'register';
  onClose: () => void;
  onSubmit: (data: {
    name: string;
    email: string;
    password?: string;
    role: 'customer' | 'admin';
    phone?: string;
    address?: string;
  }, isRegister: boolean) => void;
}

export default function AuthModal({ initialMode, onClose, onSubmit }: AuthModalProps) {
  const [isRegister, setIsRegister] = useState(initialMode === 'register');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [role, setRole] = useState<'customer' | 'admin'>('customer');

  // Forgot password state
  const [isForgot, setIsForgot] = useState(false);
  const [forgotSuccess, setForgotSuccess] = useState('');

  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !email.includes('@')) {
      setError('Provide a valid email address.');
      return;
    }

    if (isForgot) {
      // Simulate sending reset link
      setForgotSuccess(`We sent a temporary password reset link to ${email}. Please check your inbox!`);
      return;
    }

    if (!password.trim() || password.length < 4) {
      setError('Password must be at least 4 characters long.');
      return;
    }

    if (isRegister) {
      if (!name.trim()) {
        setError('Name is required for registration.');
        return;
      }
      onSubmit({ name, email, password, role, phone, address }, true);
    } else {
      onSubmit({ name: '', email, password, role: 'customer' }, false);
    }
  };

  const handleRoleSelection = (selectedRole: 'customer' | 'admin') => {
    setRole(selectedRole);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-vibrant-charcoal/60 backdrop-blur-md flex items-center justify-center p-4">
      {/* Modal Container */}
      <div className="relative bg-white w-full max-w-md rounded-[32px] shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150 border border-black/5">
        {/* Close Button */}
        <button
          onClick={onClose}
          id="btn-close-auth"
          className="absolute top-4 right-4 z-10 p-2 text-gray-400 hover:text-vibrant-orange hover:bg-gray-100 rounded-full cursor-pointer transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Tabs Header */}
        {!isForgot && (
          <div className="grid grid-cols-2 border-b border-black/5 bg-[#F2F2F2]">
            <button
              onClick={() => {
                setIsRegister(false);
                setError('');
              }}
              id="tab-login"
              className={`py-4 text-center text-xs font-bold uppercase tracking-wider cursor-pointer transition-all ${
                !isRegister
                  ? 'bg-white border-b-2 border-vibrant-orange text-vibrant-teal font-black'
                  : 'text-gray-500 hover:text-vibrant-teal hover:bg-gray-100'
              }`}
            >
              Customer / Admin Sign In
            </button>
            <button
              onClick={() => {
                setIsRegister(true);
                setError('');
              }}
              id="tab-register"
              className={`py-4 text-center text-xs font-bold uppercase tracking-wider cursor-pointer transition-all ${
                isRegister
                  ? 'bg-white border-b-2 border-vibrant-orange text-vibrant-teal font-black'
                  : 'text-gray-500 hover:text-vibrant-teal hover:bg-gray-100'
              }`}
            >
              Join BookVerse
            </button>
          </div>
        )}

        {/* Form Body */}
        <form onSubmit={handleSubmit} id="auth-form" className="p-6 flex flex-col gap-4">
          {isForgot ? (
            <div className="flex flex-col gap-3">
              <h3 className="font-display font-black text-vibrant-teal text-base">Reset your password</h3>
              <p className="text-xs text-gray-500 font-medium">Provide your account email to receive a temporary pass key.</p>

              {forgotSuccess ? (
                <div className="p-4.5 bg-green-50 border border-green-200 text-green-800 rounded-2xl text-xs leading-relaxed font-semibold">
                  {forgotSuccess}
                </div>
              ) : (
                <div className="relative mt-2">
                  <Mail className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-vibrant-orange" />
                  <input
                    type="email"
                    id="forgot-email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 border border-black/5 rounded-xl text-xs focus:ring-2 focus:ring-vibrant-orange focus:outline-hidden text-vibrant-charcoal font-semibold bg-[#F2F2F2]"
                  />
                </div>
              )}

              {forgotSuccess ? (
                <button
                  type="button"
                  onClick={() => {
                    setIsForgot(false);
                    setForgotSuccess('');
                  }}
                  className="w-full bg-vibrant-teal hover:bg-vibrant-orange text-white font-bold uppercase tracking-wider py-3 rounded-xl cursor-pointer text-xs mt-2 transition-colors shadow-sm"
                >
                  Back to Sign In
                </button>
              ) : (
                <div className="flex gap-2.5 mt-2">
                  <button
                    type="button"
                    onClick={() => setIsForgot(false)}
                    className="flex-1 border border-black/10 hover:bg-gray-50 text-vibrant-charcoal font-bold py-3 rounded-xl cursor-pointer text-xs transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-vibrant-teal hover:bg-vibrant-orange text-white font-bold uppercase tracking-wider py-3 rounded-xl cursor-pointer text-xs transition-colors shadow-sm"
                  >
                    Send Reset Key
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              {/* Account Title helper */}
              <div className="mb-1">
                <h3 className="font-display font-black text-vibrant-teal text-base">
                  {isRegister ? 'Create an account' : 'Welcome back to BookVerse'}
                </h3>
                <p className="text-xs text-gray-500 font-medium leading-relaxed mt-1">
                  {isRegister ? 'Enjoy quick checkouts, review history, and sync lists!' : 'Sign in to access your wishlist, shopping cart & orders.'}
                </p>
              </div>

              {/* Demo Credentials Alert Banner */}
              {!isRegister && (
                <div className="p-3 bg-vibrant-ivory border border-black/5 rounded-2xl text-[10px] text-gray-600 font-medium">
                  <span className="font-bold text-vibrant-teal uppercase tracking-wider">Quick Test Credentials:</span>
                  <br />• Customer: <span className="font-mono font-bold text-vibrant-orange">user@bookverse.com</span> / pass: <span className="font-mono font-bold text-vibrant-orange">user123</span>
                  <br />• Admin: <span className="font-mono font-bold text-vibrant-orange">admin@bookverse.com</span> / pass: <span className="font-mono font-bold text-vibrant-orange">admin123</span>
                </div>
              )}

              {/* Error Alert */}
              {error && (
                <p className="text-xs text-rose-600 bg-rose-50 border border-rose-200 p-3 rounded-xl font-bold">
                  {error}
                </p>
              )}

              {/* Form Input fields */}
              <div className="flex flex-col gap-3">
                {isRegister && (
                  <>
                    <div className="relative">
                      <User className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-vibrant-orange" />
                      <input
                        type="text"
                        id="auth-name"
                        placeholder="Your Full Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full pl-11 pr-4 py-3 border border-black/5 rounded-xl text-xs focus:ring-2 focus:ring-vibrant-orange focus:outline-hidden text-vibrant-charcoal font-semibold bg-[#F2F2F2]"
                      />
                    </div>

                    {/* Role selector so they can easily register as an admin for quick validation */}
                    <div className="border border-black/5 bg-vibrant-ivory p-3 rounded-2xl">
                      <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2">
                        Choose Your User Role
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => handleRoleSelection('customer')}
                          className={`py-2 px-3 rounded-xl text-xs font-bold uppercase tracking-wider cursor-pointer border transition-all ${
                            role === 'customer'
                              ? 'bg-vibrant-teal border-vibrant-teal text-white shadow-xs'
                              : 'bg-white border-black/5 text-gray-500 hover:bg-gray-50'
                          }`}
                        >
                          Customer
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRoleSelection('admin')}
                          className={`py-2 px-3 rounded-xl text-xs font-bold uppercase tracking-wider cursor-pointer border transition-all flex items-center justify-center gap-1.5 ${
                            role === 'admin'
                              ? 'bg-vibrant-teal border-vibrant-teal text-white shadow-xs'
                              : 'bg-white border-black/5 text-gray-500 hover:bg-gray-50'
                          }`}
                        >
                          <ShieldCheck className="w-3.5 h-3.5" />
                          <span>Admin Control</span>
                        </button>
                      </div>
                    </div>
                  </>
                )}

                <div className="relative">
                  <Mail className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-vibrant-orange" />
                  <input
                    type="email"
                    id="auth-email"
                    placeholder="Email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 border border-black/5 rounded-xl text-xs focus:ring-2 focus:ring-vibrant-orange focus:outline-hidden text-vibrant-charcoal font-semibold bg-[#F2F2F2]"
                  />
                </div>

                <div className="relative">
                  <Lock className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-vibrant-orange" />
                  <input
                    type="password"
                    id="auth-password"
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 border border-black/5 rounded-xl text-xs focus:ring-2 focus:ring-vibrant-orange focus:outline-hidden text-vibrant-charcoal font-semibold bg-[#F2F2F2]"
                  />
                </div>

                {isRegister && (
                  <>
                    <div className="relative">
                      <Phone className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-vibrant-orange" />
                      <input
                        type="text"
                        id="auth-phone"
                        placeholder="Phone Number (Optional)"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full pl-11 pr-4 py-3 border border-black/5 rounded-xl text-xs focus:ring-2 focus:ring-vibrant-orange focus:outline-hidden text-vibrant-charcoal font-semibold bg-[#F2F2F2]"
                      />
                    </div>

                    <div className="relative">
                      <MapPin className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-vibrant-orange" />
                      <input
                        type="text"
                        id="auth-address"
                        placeholder="Default Shipping Address (Optional)"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        className="w-full pl-11 pr-4 py-3 border border-black/5 rounded-xl text-xs focus:ring-2 focus:ring-vibrant-orange focus:outline-hidden text-vibrant-charcoal font-semibold bg-[#F2F2F2]"
                      />
                    </div>
                  </>
                )}
              </div>

              {/* Forgot password trigger */}
              {!isRegister && (
                <div className="text-right">
                  <button
                    type="button"
                    onClick={() => setIsForgot(true)}
                    className="text-xs text-vibrant-orange hover:text-vibrant-teal font-bold cursor-pointer"
                  >
                    Forgot Password?
                  </button>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                id="btn-submit-auth"
                className="w-full mt-2 bg-vibrant-teal hover:bg-vibrant-orange text-white font-bold uppercase tracking-widest py-3.5 rounded-xl cursor-pointer text-xs transition-all shadow-sm flex items-center justify-center gap-1"
              >
                <span>{isRegister ? 'Create Account' : 'Sign In'}</span>
              </button>
            </>
          )}
        </form>
      </div>
    </div>
  );
}
