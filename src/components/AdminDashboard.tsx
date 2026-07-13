import React, { useState } from 'react';
import {
  X, Plus, Edit2, Trash2, ShieldCheck, DollarSign, BookOpen, ShoppingBag, Users, BarChart3,
  Check, Loader2, Truck, CheckCircle2, ChevronRight, HelpCircle
} from 'lucide-react';
import { Book, Order, User } from '../types';
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid,
  PieChart, Pie, Cell, LineChart, Line, AreaChart, Area
} from 'recharts';

interface AdminDashboardProps {
  books: Book[];
  orders: Order[];
  users: User[];
  onAddBook: (newBook: Omit<Book, 'id'>) => void;
  onUpdateBook: (id: string, updatedFields: Partial<Book>) => void;
  onDeleteBook: (id: string) => void;
  onUpdateOrderStatus: (id: string, status: 'processing' | 'shipped' | 'delivered') => void;
  onToggleUserRole: (id: string) => void;
  onClose: () => void;
}

export default function AdminDashboard({
  books,
  orders,
  users,
  onAddBook,
  onUpdateBook,
  onDeleteBook,
  onUpdateOrderStatus,
  onToggleUserRole,
  onClose,
}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'books' | 'orders' | 'users'>('overview');

  // Book management form states
  const [editingBookId, setEditingBookId] = useState<string | null>(null);
  const [isAddingBook, setIsAddingBook] = useState(false);

  const [formTitle, setFormTitle] = useState('');
  const [formAuthor, setFormAuthor] = useState('');
  const [formCategory, setFormCategory] = useState('Fiction');
  const [formPrice, setFormPrice] = useState(12.99);
  const [formStock, setFormStock] = useState(20);
  const [formDescription, setFormDescription] = useState('');
  const [formImageUrl, setFormImageUrl] = useState('');

  // -------------------------------------------------------------
  // CALC OVERVIEW METRICS
  // -------------------------------------------------------------
  const totalRevenue = orders.reduce((sum, order) => sum + order.totalAmount, 0);
  const totalBooksSold = orders.reduce(
    (sum, order) => sum + order.items.reduce((itemSum, item) => itemSum + item.quantity, 0),
    0
  );
  const activeCategories = Array.from(new Set(books.map((b) => b.category)));

  // -------------------------------------------------------------
  // RECHARTS CHARTS DATA PREPARATION
  // -------------------------------------------------------------

  // 1. Sales by category
  const salesByCategoryData = activeCategories.map((cat) => {
    let sales = 0;
    orders.forEach((o) => {
      o.items.forEach((item) => {
        const bookObj = books.find((b) => b.id === item.bookId);
        if (bookObj && bookObj.category === cat) {
          sales += item.price * item.quantity;
        }
      });
    });
    return { name: cat, sales: parseFloat(sales.toFixed(2)) };
  }).filter((c) => c.sales > 0);

  // Fallback data in case no orders yet
  const defaultSalesByCategory = [
    { name: 'Fiction', sales: 245.50 },
    { name: 'Self-Help', sales: 180.20 },
    { name: 'Sci-Fi', sales: 145.00 },
    { name: 'Mystery', sales: 90.00 },
  ];
  const chartSalesByCategory = salesByCategoryData.length > 0 ? salesByCategoryData : defaultSalesByCategory;

  // 2. Order status distribution
  const orderStatusData = [
    { name: 'Processing', count: orders.filter((o) => o.orderStatus === 'processing').length },
    { name: 'Shipped', count: orders.filter((o) => o.orderStatus === 'shipped').length },
    { name: 'Delivered', count: orders.filter((o) => o.orderStatus === 'delivered').length },
  ];

  // 3. Simulated/Actual Cumulative Sales Trend (Weekly)
  const salesTrendData = [
    { week: 'Week 1', sales: 120 },
    { week: 'Week 2', sales: 340 },
    { week: 'Week 3', sales: 670 },
    { week: 'Week 4', sales: Math.max(950, Math.floor(totalRevenue)) },
  ];

  const COLORS = ['#004E64', '#FF6B35', '#1A1A1A', '#10B981', '#F59E0B', '#3B82F6'];

  // Handle Book Form Submit
  const handleBookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim() || !formAuthor.trim()) return;

    const bookPayload = {
      title: formTitle,
      author: formAuthor,
      category: formCategory,
      price: Number(formPrice),
      stock: Number(formStock),
      description: formDescription || 'An amazing book on the BookVerse shelves.',
      imageUrl: formImageUrl || 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=400',
      rating: 4.5,
      reviewsCount: 1,
    };

    if (editingBookId) {
      onUpdateBook(editingBookId, bookPayload);
      setEditingBookId(null);
    } else {
      onAddBook(bookPayload);
      setIsAddingBook(false);
    }

    // Reset inputs
    setFormTitle('');
    setFormAuthor('');
    setFormCategory('Fiction');
    setFormPrice(12.99);
    setFormStock(20);
    setFormDescription('');
    setFormImageUrl('');
  };

  const handleEditTrigger = (b: Book) => {
    setEditingBookId(b.id);
    setFormTitle(b.title);
    setFormAuthor(b.author);
    setFormCategory(b.category);
    setFormPrice(b.price);
    setFormStock(b.stock);
    setFormDescription(b.description);
    setFormImageUrl(b.imageUrl);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-vibrant-charcoal/60 backdrop-blur-md flex items-center justify-center p-4">
      {/* Modal Full Container */}
      <div className="relative bg-white w-full max-w-6xl rounded-[32px] shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150 h-[92vh] flex flex-col border border-black/5">
        {/* Header close button */}
        <button
          onClick={onClose}
          id="btn-close-admin-dashboard"
          className="absolute top-4 right-4 z-10 p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-full cursor-pointer transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Dashboard Title Panel */}
        <div className="p-5 border-b border-black/5 bg-vibrant-teal text-white flex items-center gap-3">
          <div className="p-2 bg-vibrant-orange rounded-xl text-white">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-display font-black text-lg leading-tight">Admin Control Center</h2>
            <p className="text-xs text-white/80">Manage catalog inventory, check sales performance and users</p>
          </div>
        </div>

        {/* Navigation Tabs bar */}
        <div className="flex border-b border-black/5 bg-[#F2F2F2] overflow-x-auto">
          {[
            { id: 'overview', label: 'Sales Overview', icon: BarChart3 },
            { id: 'books', label: 'Book Catalogue', icon: BookOpen },
            { id: 'orders', label: 'Order Processing', icon: ShoppingBag },
            { id: 'users', label: 'User Directory', icon: Users },
          ].map((tab) => {
            const IconComponent = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                id={`admin-tab-${tab.id}`}
                className={`py-3.5 px-5 text-xs font-bold uppercase tracking-wider cursor-pointer border-r border-black/5 shrink-0 transition-all flex items-center gap-2 ${
                  activeTab === tab.id
                    ? 'bg-white text-vibrant-orange border-b-2 border-b-vibrant-orange font-black shadow-xs'
                    : 'text-gray-650 hover:text-vibrant-teal hover:bg-gray-100'
                }`}
              >
                <IconComponent className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Inner Content Body */}
        <div className="flex-1 overflow-y-auto p-6 bg-vibrant-ivory/30">
          {/* TAB 1: SALES OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="flex flex-col gap-6">
              {/* Stat Cards Row */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white p-4.5 rounded-2xl border border-black/5 shadow-xs flex items-center gap-3">
                  <div className="p-3 bg-green-50 text-green-600 rounded-xl shrink-0">
                    <DollarSign className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[9px] text-gray-400 uppercase font-bold tracking-widest block mb-0.5">Total Revenue</span>
                    <p className="text-xl font-black text-vibrant-teal">${totalRevenue.toFixed(2)}</p>
                  </div>
                </div>

                <div className="bg-white p-4.5 rounded-2xl border border-black/5 shadow-xs flex items-center gap-3">
                  <div className="p-3 bg-vibrant-teal/10 text-vibrant-teal rounded-xl shrink-0">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[9px] text-gray-400 uppercase font-bold tracking-widest block mb-0.5">Catalogue Books</span>
                    <p className="text-xl font-black text-vibrant-teal">{books.length}</p>
                  </div>
                </div>

                <div className="bg-white p-4.5 rounded-2xl border border-black/5 shadow-xs flex items-center gap-3">
                  <div className="p-3 bg-vibrant-orange/15 text-vibrant-orange rounded-xl shrink-0">
                    <ShoppingBag className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[9px] text-gray-400 uppercase font-bold tracking-widest block mb-0.5">Orders Count</span>
                    <p className="text-xl font-black text-vibrant-teal">{orders.length}</p>
                  </div>
                </div>

                <div className="bg-white p-4.5 rounded-2xl border border-black/5 shadow-xs flex items-center gap-3">
                  <div className="p-3 bg-blue-50 text-blue-600 rounded-xl shrink-0">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[9px] text-gray-400 uppercase font-bold tracking-widest block mb-0.5">Registered Users</span>
                    <p className="text-xl font-black text-vibrant-teal">{users.length}</p>
                  </div>
                </div>
              </div>

              {/* Charts Section Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Chart 1: Category Sales Share */}
                <div className="lg:col-span-6 bg-white p-5 rounded-2xl border border-black/5 shadow-xs flex flex-col gap-3">
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Revenue Share by Genre/Category</h4>
                  <div className="h-64 mt-2">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={chartSalesByCategory}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="sales"
                        >
                          {chartSalesByCategory.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip formatter={(value) => `$${value}`} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Chart 2: Cumulative Weekly Sales Trend */}
                <div className="lg:col-span-6 bg-white p-5 rounded-2xl border border-black/5 shadow-xs flex flex-col gap-3">
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Cumulative Monthly Sales Revenue</h4>
                  <div className="h-64 mt-2">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={salesTrendData}>
                        <defs>
                          <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#004E64" stopOpacity={0.2}/>
                            <stop offset="95%" stopColor="#004E64" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                        <XAxis dataKey="week" stroke="#9CA3AF" fontSize={11} tickLine={false} />
                        <YAxis stroke="#9CA3AF" fontSize={11} tickLine={false} />
                        <Tooltip formatter={(value) => `$${value}`} />
                        <Area type="monotone" dataKey="sales" stroke="#004E64" strokeWidth={2} fillOpacity={1} fill="url(#colorSales)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Order distribution */}
                <div className="lg:col-span-12 bg-white p-5 rounded-2xl border border-black/5 shadow-xs">
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Orders Distribution by Current Status</h4>
                  <div className="h-56">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={orderStatusData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                        <XAxis dataKey="name" stroke="#9CA3AF" fontSize={11} tickLine={false} />
                        <YAxis stroke="#9CA3AF" fontSize={11} tickLine={false} />
                        <Tooltip />
                        <Bar dataKey="count" fill="#FF6B35" radius={[8, 8, 0, 0]} barSize={40} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: BOOK CATALOGUE MANAGEMENT */}
          {activeTab === 'books' && (
            <div className="flex flex-col gap-4">
              <div className="flex justify-between items-center bg-white p-4.5 rounded-2xl border border-black/5 shadow-xs">
                <div>
                  <h3 className="font-display font-black text-vibrant-teal text-base">Catalogue Inventory Control</h3>
                  <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mt-0.5">Total listed: {books.length} unique titles</p>
                </div>
                <button
                  onClick={() => setIsAddingBook(!isAddingBook)}
                  id="btn-add-new-book"
                  className="bg-vibrant-orange hover:bg-vibrant-teal text-white px-4 py-2 text-xs font-bold rounded-xl cursor-pointer transition-all flex items-center gap-1.5 uppercase tracking-wider shadow-sm"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add New Book Title</span>
                </button>
              </div>

              {/* Inline form to Add or Edit Books */}
              {(isAddingBook || editingBookId) && (
                <form
                  onSubmit={handleBookSubmit}
                  id="admin-book-form"
                  className="bg-white p-6 rounded-[24px] border-2 border-vibrant-orange/20 shadow-xl flex flex-col gap-4 animate-in slide-in-from-top-4 duration-150"
                >
                  <h4 className="text-xs font-black text-vibrant-orange uppercase tracking-widest">
                    {editingBookId ? 'Update Existing Book' : 'List a New Book'}
                  </h4>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-vibrant-teal uppercase tracking-wider mb-1">Book Title</label>
                      <input
                        type="text"
                        required
                        value={formTitle}
                        onChange={(e) => setFormTitle(e.target.value)}
                        placeholder="E.g. Brave New World"
                        className="w-full px-3 py-2.5 border border-black/5 rounded-xl text-xs bg-[#F2F2F2] focus:ring-2 focus:ring-vibrant-orange focus:outline-hidden text-vibrant-charcoal font-semibold"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-vibrant-teal uppercase tracking-wider mb-1">Author Name</label>
                      <input
                        type="text"
                        required
                        value={formAuthor}
                        onChange={(e) => setFormAuthor(e.target.value)}
                        placeholder="E.g. Aldous Huxley"
                        className="w-full px-3 py-2.5 border border-black/5 rounded-xl text-xs bg-[#F2F2F2] focus:ring-2 focus:ring-vibrant-orange focus:outline-hidden text-vibrant-charcoal font-semibold"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-vibrant-teal uppercase tracking-wider mb-1">Genre Category</label>
                      <select
                        value={formCategory}
                        onChange={(e) => setFormCategory(e.target.value)}
                        className="w-full px-3 py-2.5 border border-black/5 bg-[#F2F2F2] rounded-xl text-xs focus:ring-2 focus:ring-vibrant-orange focus:outline-hidden text-vibrant-charcoal font-bold"
                      >
                        <option value="Fiction">Fiction</option>
                        <option value="Sci-Fi">Sci-Fi</option>
                        <option value="Biography">Biography</option>
                        <option value="Mystery">Mystery</option>
                        <option value="Self-Help">Self-Help</option>
                        <option value="History">History</option>
                        <option value="Technology">Technology</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-vibrant-teal uppercase tracking-wider mb-1">Unit Price ($)</label>
                      <input
                        type="number"
                        step="0.01"
                        min="0.99"
                        required
                        value={formPrice}
                        onChange={(e) => setFormPrice(parseFloat(e.target.value))}
                        className="w-full px-3 py-2.5 border border-black/5 rounded-xl text-xs bg-[#F2F2F2] focus:ring-2 focus:ring-vibrant-orange focus:outline-hidden text-vibrant-charcoal font-semibold"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-vibrant-teal uppercase tracking-wider mb-1">Inventory Stock</label>
                      <input
                        type="number"
                        min="0"
                        required
                        value={formStock}
                        onChange={(e) => setFormStock(parseInt(e.target.value))}
                        className="w-full px-3 py-2.5 border border-black/5 rounded-xl text-xs bg-[#F2F2F2] focus:ring-2 focus:ring-vibrant-orange focus:outline-hidden text-vibrant-charcoal font-semibold"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-vibrant-teal uppercase tracking-wider mb-1">Cover Image URL</label>
                      <input
                        type="url"
                        value={formImageUrl}
                        onChange={(e) => setFormImageUrl(e.target.value)}
                        placeholder="https://images.unsplash.com/..."
                        className="w-full px-3 py-2.5 border border-black/5 rounded-xl text-xs bg-[#F2F2F2] focus:ring-2 focus:ring-vibrant-orange focus:outline-hidden text-vibrant-charcoal font-semibold"
                      />
                    </div>

                    <div className="md:col-span-3">
                      <label className="block text-xs font-bold text-vibrant-teal uppercase tracking-wider mb-1">Brief Description</label>
                      <textarea
                        value={formDescription}
                        onChange={(e) => setFormDescription(e.target.value)}
                        className="w-full min-h-[70px] px-3 py-2.5 border border-black/5 rounded-xl text-xs bg-[#F2F2F2] focus:ring-2 focus:ring-vibrant-orange focus:outline-hidden text-vibrant-charcoal font-semibold"
                        placeholder="Provide details about the plot, themes, or background..."
                      />
                    </div>
                  </div>

                  <div className="flex justify-end gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingBookId(null);
                        setIsAddingBook(false);
                      }}
                      className="px-4.5 py-2.5 border border-black/10 text-vibrant-charcoal rounded-xl text-xs font-bold hover:bg-gray-50 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2.5 bg-vibrant-teal hover:bg-vibrant-orange text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-sm"
                    >
                      {editingBookId ? 'Apply Changes' : 'Publish to Storefront'}
                    </button>
                  </div>
                </form>
              )}

              {/* Books Catalogue Grid list */}
              <div className="bg-white rounded-[24px] border border-black/5 overflow-hidden shadow-xs">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs text-gray-600">
                    <thead className="bg-[#F2F2F2] text-vibrant-teal font-bold border-b border-black/5 uppercase tracking-widest text-[10px]">
                      <tr>
                        <th className="px-5 py-4">Book Cover & Title</th>
                        <th className="px-5 py-4">Author</th>
                        <th className="px-5 py-4">Category</th>
                        <th className="px-5 py-4 text-right">Price</th>
                        <th className="px-5 py-4 text-center">Stock</th>
                        <th className="px-5 py-4 text-center">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-black/5">
                      {books.map((book) => (
                        <tr key={book.id} className="hover:bg-vibrant-ivory/20 transition-colors">
                          <td className="px-5 py-3.5 flex items-center gap-3 font-bold text-vibrant-teal">
                            <img
                              src={book.imageUrl}
                              alt={book.title}
                              referrerPolicy="no-referrer"
                              className="w-8 h-11 object-cover rounded-lg border border-black/5 shrink-0"
                            />
                            <span className="truncate max-w-[200px]" title={book.title}>{book.title}</span>
                          </td>
                          <td className="px-5 py-3.5 font-bold text-gray-700">{book.author}</td>
                          <td className="px-5 py-3.5">
                            <span className="bg-vibrant-orange/15 text-vibrant-orange px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider">
                              {book.category}
                            </span>
                          </td>
                          <td className="px-5 py-3.5 text-right font-black text-vibrant-charcoal">${book.price.toFixed(2)}</td>
                          <td className="px-5 py-3.5 text-center">
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${
                                book.stock === 0
                                  ? 'bg-rose-50 text-rose-700 border border-rose-200'
                                  : book.stock < 10
                                  ? 'bg-amber-50 text-amber-700 border border-amber-200'
                                  : 'bg-green-50 text-green-700 border border-green-200'
                              }`}
                            >
                              {book.stock} left
                            </span>
                          </td>
                          <td className="px-5 py-3.5 text-center">
                            <div className="flex items-center justify-center gap-1.5">
                              <button
                                onClick={() => handleEditTrigger(book)}
                                id={`btn-edit-book-${book.id}`}
                                className="p-2 text-gray-400 hover:text-vibrant-teal hover:bg-gray-100 rounded-xl cursor-pointer transition-colors"
                                title="Edit Book"
                              >
                                <Edit2 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => onDeleteBook(book.id)}
                                id={`btn-delete-book-${book.id}`}
                                className="p-2 text-gray-400 hover:text-vibrant-orange hover:bg-gray-100 rounded-xl cursor-pointer transition-colors"
                                title="Delete Book"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: ORDER PROCESSING */}
          {activeTab === 'orders' && (
            <div className="bg-white rounded-[24px] border border-black/5 overflow-hidden shadow-xs">
              <div className="p-5 border-b border-black/5 bg-[#F2F2F2]">
                <h3 className="font-display font-black text-vibrant-teal text-base">Storewide Customer Orders</h3>
                <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mt-0.5">Dispatch, ship, and complete order tracking states</p>
              </div>

              <div className="overflow-x-auto">
                {orders.length === 0 ? (
                  <div className="text-center py-20 text-gray-400 italic">
                    <ShoppingBag className="w-12 h-12 text-gray-200 mx-auto mb-3" />
                    <p className="text-xs font-bold uppercase tracking-wider">No orders have been submitted yet.</p>
                  </div>
                ) : (
                  <table className="w-full text-left text-xs text-gray-600">
                    <thead className="bg-[#F2F2F2] text-vibrant-teal font-bold border-b border-black/5 uppercase tracking-widest text-[10px]">
                      <tr>
                        <th className="px-5 py-4">Order ID</th>
                        <th className="px-5 py-4">Customer Info</th>
                        <th className="px-5 py-4">Items list</th>
                        <th className="px-5 py-4 text-right">Total Amount</th>
                        <th className="px-5 py-4 text-center">Current Status</th>
                        <th className="px-5 py-4 text-center">Update Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-black/5">
                      {orders.map((o) => (
                        <tr key={o.id} className="hover:bg-vibrant-ivory/20 transition-colors">
                          <td className="px-5 py-3.5 font-mono font-bold text-vibrant-orange text-xs">
                            #{o.id.substring(0, 8)}
                          </td>
                          <td className="px-5 py-3.5">
                            <p className="font-bold text-vibrant-charcoal">{o.shippingAddress.name}</p>
                            <p className="text-[10px] text-gray-400 font-semibold">{o.shippingAddress.email}</p>
                          </td>
                          <td className="px-5 py-3.5 max-w-xs">
                            <span className="truncate block font-semibold text-gray-700" title={o.items.map((item) => `${item.quantity}x ${item.title}`).join(', ')}>
                              {o.items.map((item) => `${item.quantity}x ${item.title}`).join(', ')}
                            </span>
                          </td>
                          <td className="px-5 py-3.5 text-right font-black text-vibrant-charcoal text-xs">
                            ${o.totalAmount.toFixed(2)}
                          </td>
                          <td className="px-5 py-3.5 text-center">
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider border ${
                                o.orderStatus === 'delivered'
                                  ? 'bg-green-50 text-green-700 border-green-200'
                                  : o.orderStatus === 'shipped'
                                  ? 'bg-blue-50 text-blue-700 border-blue-200'
                                  : 'bg-vibrant-orange/15 text-vibrant-orange border-vibrant-orange/30'
                              }`}
                            >
                              {o.orderStatus}
                            </span>
                          </td>
                          <td className="px-5 py-3.5 text-center">
                            <div className="flex items-center justify-center gap-1.5">
                              {[
                                { id: 'processing', label: 'Proc', icon: Loader2 },
                                { id: 'shipped', label: 'Ship', icon: Truck },
                                { id: 'delivered', label: 'Deliv', icon: CheckCircle2 },
                              ].map((btn) => (
                                <button
                                  key={btn.id}
                                  onClick={() => onUpdateOrderStatus(o.id, btn.id as any)}
                                  className={`p-2 rounded-xl border cursor-pointer transition-all ${
                                    o.orderStatus === btn.id
                                      ? 'border-vibrant-orange bg-vibrant-orange/10 text-vibrant-orange font-black shadow-xs'
                                      : 'border-black/5 text-gray-400 hover:bg-gray-100'
                                  }`}
                                  title={`Mark order as ${btn.id}`}
                                >
                                  <btn.icon className="w-3.5 h-3.5" />
                                </button>
                              ))}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          )}

          {/* TAB 4: USER DIRECTORY CONTROL */}
          {activeTab === 'users' && (
            <div className="bg-white rounded-[24px] border border-black/5 overflow-hidden shadow-xs">
              <div className="p-5 border-b border-black/5 bg-[#F2F2F2]">
                <h3 className="font-display font-black text-vibrant-teal text-base">System Users Directory</h3>
                <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mt-0.5">View customer database and promote/demote administrator credentials</p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-gray-600">
                  <thead className="bg-[#F2F2F2] text-vibrant-teal font-bold border-b border-black/5 uppercase tracking-widest text-[10px]">
                    <tr>
                      <th className="px-5 py-4">User ID</th>
                      <th className="px-5 py-4">Full Name</th>
                      <th className="px-5 py-4">Email Address</th>
                      <th className="px-5 py-4">Phone</th>
                      <th className="px-5 py-4 text-center">Current Role</th>
                      <th className="px-5 py-4 text-center">Toggle Privileges</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/5">
                    {users.map((user) => (
                      <tr key={user.id} className="hover:bg-vibrant-ivory/20 transition-colors">
                        <td className="px-5 py-3.5 font-mono font-medium text-gray-400">
                          #{user.id.substring(0, 8)}
                        </td>
                        <td className="px-5 py-3.5 font-bold text-vibrant-charcoal">{user.name}</td>
                        <td className="px-5 py-3.5 font-semibold text-gray-700">{user.email}</td>
                        <td className="px-5 py-3.5 text-gray-500">{user.phone || '--'}</td>
                        <td className="px-5 py-3.5 text-center">
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider border ${
                              user.role === 'admin'
                                ? 'bg-vibrant-teal text-white border-vibrant-teal shadow-3xs'
                                : 'bg-vibrant-orange/15 text-vibrant-orange border-vibrant-orange/30'
                            }`}
                          >
                            {user.role}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 text-center">
                          <button
                            onClick={() => onToggleUserRole(user.id)}
                            id={`btn-toggle-role-${user.id}`}
                            className="text-xs text-vibrant-orange hover:text-vibrant-teal font-black cursor-pointer py-1.5 px-3.5 hover:bg-vibrant-orange/10 border border-transparent hover:border-vibrant-orange/10 rounded-xl transition-all"
                          >
                            Switch to {user.role === 'admin' ? 'Customer' : 'Admin'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
