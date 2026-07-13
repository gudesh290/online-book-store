import React, { useState } from 'react';
import { X, Calendar, Package, FileText, CheckCircle2, Truck, Loader2 } from 'lucide-react';
import { Order } from '../types';

interface OrderHistoryModalProps {
  orders: Order[];
  onClose: () => void;
}

export default function OrderHistoryModal({ orders, onClose }: OrderHistoryModalProps) {
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-vibrant-charcoal/60 backdrop-blur-md flex items-center justify-center p-4">
      {/* Modal Container */}
      <div className="relative bg-white w-full max-w-4xl rounded-[32px] shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150 max-h-[90vh] flex flex-col border border-black/5">
        {/* Close Button */}
        <button
          onClick={onClose}
          id="btn-close-orders"
          className="absolute top-5 right-5 z-10 p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-full cursor-pointer transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-5 border-b border-black/5 bg-vibrant-teal text-white flex items-center gap-2">
          <Package className="w-5 h-5 text-vibrant-orange" />
          <div>
            <h2 className="font-display font-black text-lg text-white">Your Order History & Tracking</h2>
            <p className="text-xs text-white/80">Track current book deliveries and download invoices</p>
          </div>
        </div>

        {/* Modal body split layout */}
        <div className="flex-1 overflow-hidden flex flex-col md:flex-row min-h-[450px]">
          {/* Left Column: Orders list */}
          <div className="w-full md:w-5/12 border-r border-black/5 overflow-y-auto p-4 flex flex-col gap-3">
            <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-1">Your Orders ({orders.length})</h3>

            {orders.length === 0 ? (
              <div className="text-center py-12 text-gray-400 font-medium italic bg-vibrant-ivory/50 rounded-2xl border border-dashed border-black/10">
                <Package className="w-10 h-10 text-gray-300 mx-auto mb-2" />
                <p className="text-xs">No orders placed yet.</p>
              </div>
            ) : (
              orders.map((order) => {
                const isSelected = selectedOrder?.id === order.id;
                return (
                  <button
                    key={order.id}
                    onClick={() => setSelectedOrder(order)}
                    id={`order-list-item-${order.id}`}
                    className={`w-full text-left p-3.5 rounded-2xl border cursor-pointer transition-all flex flex-col gap-1 ${
                      isSelected
                        ? 'border-vibrant-orange bg-vibrant-orange/10'
                        : 'border-black/5 bg-white hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <span className="text-[11px] font-mono text-vibrant-orange font-bold">#{order.id.substring(0, 8).toUpperCase()}</span>
                      <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{order.orderDate}</span>
                    </div>

                    <p className="text-xs font-bold text-vibrant-teal truncate mt-1">
                      {order.items.map((item) => `${item.quantity}x ${item.title}`).join(', ')}
                    </p>

                    <div className="flex justify-between items-center mt-2.5 pt-2 border-t border-dashed border-black/10">
                      <span className="text-xs font-black text-vibrant-charcoal">${order.totalAmount.toFixed(2)}</span>
                      <span
                        className={`text-[9px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider ${
                          order.orderStatus === 'delivered'
                            ? 'bg-green-50 text-green-700 border border-green-200'
                            : order.orderStatus === 'shipped'
                            ? 'bg-sky-50 text-sky-700 border border-sky-200 animate-pulse'
                            : 'bg-vibrant-orange/10 text-vibrant-orange border border-vibrant-orange/20'
                        }`}
                      >
                        {order.orderStatus}
                      </span>
                    </div>
                  </button>
                );
              })
            )}
          </div>

          {/* Right Column: Order detail / tracker / invoice view */}
          <div className="w-full md:w-7/12 bg-vibrant-ivory/30 overflow-y-auto p-5 md:p-6 flex flex-col gap-5">
            {selectedOrder ? (
              <>
                {/* 1. Real-time delivery status visual map */}
                <div className="bg-white p-4.5 rounded-2xl border border-black/5 shadow-xs">
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Real-time Order Tracker</h4>

                  <div className="flex items-center justify-between relative">
                    {/* Line behind steps */}
                    <div className="absolute left-6 right-6 top-1/2 h-0.5 bg-gray-100 -translate-y-1/2 z-0" />

                    {/* Step 1: Processing */}
                    <div className="flex flex-col items-center gap-1.5 z-10">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center shadow-sm ${
                          ['processing', 'shipped', 'delivered'].includes(selectedOrder.orderStatus)
                            ? 'bg-vibrant-orange text-white'
                            : 'bg-gray-100 text-gray-400'
                        }`}
                      >
                        <Loader2 className={`w-4 h-4 ${selectedOrder.orderStatus === 'processing' ? 'animate-spin' : ''}`} />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-vibrant-charcoal">Processing</span>
                    </div>

                    {/* Step 2: Shipped */}
                    <div className="flex flex-col items-center gap-1.5 z-10">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center shadow-sm ${
                          ['shipped', 'delivered'].includes(selectedOrder.orderStatus)
                            ? 'bg-vibrant-teal text-white'
                            : 'bg-gray-100 text-gray-400'
                        }`}
                      >
                        <Truck className={`w-4 h-4 ${selectedOrder.orderStatus === 'shipped' ? 'animate-bounce' : ''}`} />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-vibrant-charcoal">Shipped</span>
                    </div>

                    {/* Step 3: Delivered */}
                    <div className="flex flex-col items-center gap-1.5 z-10">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center shadow-sm ${
                          selectedOrder.orderStatus === 'delivered'
                            ? 'bg-green-600 text-white'
                            : 'bg-gray-100 text-gray-400'
                        }`}
                      >
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-vibrant-charcoal">Delivered</span>
                    </div>
                  </div>
                </div>

                {/* 2. Invoice Details Card */}
                <div id="invoice-printable-container" className="bg-white p-5 rounded-2xl border border-black/5 shadow-xs flex flex-col gap-4 text-xs text-gray-500">
                  <div className="flex justify-between items-start border-b border-black/5 pb-3.5">
                    <div>
                      <h4 className="text-base font-display font-black text-vibrant-teal">BookVerse Invoice</h4>
                      <p className="text-[10px] text-gray-400 mt-0.5">Order ID: <span className="font-mono font-bold text-vibrant-charcoal">{selectedOrder.id}</span></p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-vibrant-teal">Date: {selectedOrder.orderDate}</p>
                      <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mt-0.5">Payment: {selectedOrder.paymentMethod.toUpperCase()}</p>
                    </div>
                  </div>

                  {/* Shipping Address */}
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Delivery Information</span>
                    <p className="font-black text-vibrant-teal mt-1">{selectedOrder.shippingAddress.name}</p>
                    <p className="text-gray-600 font-medium mt-0.5">{selectedOrder.shippingAddress.address}</p>
                    <p className="text-gray-600 font-semibold text-[11px] mt-0.5">Phone: {selectedOrder.shippingAddress.phone}</p>
                  </div>

                  {/* Items Invoice list */}
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Purchased Books</span>
                    <div className="flex flex-col gap-2 mt-2">
                      {selectedOrder.items.map((item) => (
                        <div key={item.bookId} className="flex justify-between items-center py-1.5 border-b border-black/5">
                          <span className="font-medium text-gray-700">
                            {item.title} <strong className="text-vibrant-orange font-bold">x{item.quantity}</strong>
                          </span>
                          <span className="font-bold text-vibrant-charcoal">${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Total Calculations */}
                  <div className="bg-[#F2F2F2] border border-black/5 p-3.5 rounded-xl flex flex-col gap-1.5 text-gray-500 font-bold uppercase tracking-wider">
                    <div className="flex justify-between">
                      <span>Total Invoice Amount</span>
                      <span className="font-black text-vibrant-orange text-sm">${selectedOrder.totalAmount.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-[10px]">
                      <span>Payment Gateway Status</span>
                      <span className="text-green-600 font-black">AUTHORIZED & PAID</span>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-6 bg-white rounded-2xl border border-dashed border-black/10">
                <FileText className="w-12 h-12 text-gray-300 mb-2" />
                <h4 className="font-display font-bold text-vibrant-teal text-base">No Order Selected</h4>
                <p className="text-xs text-gray-500 mt-1 max-w-[240px] leading-relaxed">
                  Select any order from the left column to track delivery and inspect your detailed invoice.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
