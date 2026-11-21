'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import { useShop } from '@/context/ShopContext';
import ProductCard from '@/components/product/ProductCard';
import {
  User,
  Package,
  Heart,
  MapPin,
  Clock,
  Building,
  FileCheck2,
  Lock,
  LogOut,
  CheckCircle2,
  Eye,
  ExternalLink,
} from 'lucide-react';

function AccountContent() {
  const searchParams = useSearchParams();
  const rawTab = searchParams.get('tab');
  const initialTab: 'profile' | 'orders' | 'addresses' | 'wishlist' | 'recent' | 'auth' =
    rawTab === 'orders' || rawTab === 'addresses' || rawTab === 'wishlist' || rawTab === 'recent' || rawTab === 'auth'
      ? rawTab
      : 'profile';

  const {
    user,
    login,
    logout,
    orders,
    wishlist,
    recentlyViewed,
    addToast,
  } = useShop();

  const [activeTab, setActiveTab] = useState<'profile' | 'orders' | 'addresses' | 'wishlist' | 'recent' | 'auth'>(
    user ? initialTab : 'auth'
  );

  // Auth forms state
  const [authMode, setAuthMode] = useState<'login' | 'register' | 'forgot'>('login');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginName, setLoginName] = useState('');
  const [loginPhone, setLoginPhone] = useState('');
  const [loginCompany, setLoginCompany] = useState('');
  const [loginGstin, setLoginGstin] = useState('');

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login({
      name: loginName || 'Industrial Procurement Officer',
      email: loginEmail || 'procurement@machineworks.in',
      phone: loginPhone || '+91 98230 44120',
      company: loginCompany || 'Apex Precision Engineering Pvt Ltd',
      gstin: loginGstin || '27AABCA1234F1Z6',
    });
    setActiveTab('profile');
  };

  return (
    <div className="bg-slate-50 min-h-screen py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Industrial Account Portal
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Manage corporate procurement, track MRO consignments, and download GST tax invoices.
            </p>
          </div>

          {user && (
            <button
              type="button"
              onClick={logout}
              className="self-start sm:self-auto text-xs font-bold text-rose-600 hover:text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 px-3.5 py-2 rounded-lg flex items-center gap-1.5 transition"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>
          )}
        </div>

        {/* Tab Navigation if logged in */}
        {user ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Sidebar Tabs */}
            <div className="lg:col-span-3 bg-white rounded-2xl border border-slate-200 p-3 shadow-xs space-y-1">
              {[
                { id: 'profile' as const, label: 'Company Profile', icon: User },
                { id: 'orders' as const, label: `My Orders (${orders.length})`, icon: Package },
                { id: 'addresses' as const, label: 'Delivery Warehouses', icon: MapPin },
                { id: 'wishlist' as const, label: `Wishlist (${wishlist.length})`, icon: Heart },
                { id: 'recent' as const, label: 'Recently Viewed', icon: Eye },
              ].map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition text-left ${
                      isActive
                        ? 'bg-amber-500 text-slate-950 font-black shadow-xs'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Main Tab Content */}
            <div className="lg:col-span-9 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
              {/* Profile Tab */}
              {activeTab === 'profile' && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-lg font-black text-slate-900">
                      Company &amp; Procurement Officer Profile
                    </h2>
                    <p className="text-xs text-slate-500 mt-1">
                      Details used to prefill orders and generate automated GST tax invoices.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                      <span className="text-slate-400 block mb-1">Procurement Officer Name</span>
                      <span className="font-bold text-slate-900 text-sm">{user.name}</span>
                    </div>
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                      <span className="text-slate-400 block mb-1">Company / Organization</span>
                      <span className="font-bold text-slate-900 text-sm">{user.company || 'Not Specified'}</span>
                    </div>
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                      <span className="text-slate-400 block mb-1">Registered Business Email</span>
                      <span className="font-bold text-slate-900 font-mono">{user.email}</span>
                    </div>
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                      <span className="text-slate-400 block mb-1">Registered Phone Number</span>
                      <span className="font-bold text-slate-900 font-mono">{user.phone}</span>
                    </div>
                    <div className="sm:col-span-2 p-4 rounded-xl bg-amber-50/70 border border-amber-200 flex items-start gap-3">
                      <FileCheck2 className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold text-slate-900 block">Verified GSTIN for Input Tax Credit</span>
                        <span className="font-mono font-bold text-amber-900 text-sm block mt-0.5">{user.gstin || '27AABCA1234F1Z6'}</span>
                        <span className="text-[11px] text-amber-800">All orders placed with this account will automatically generate B2B tax invoices reflecting on GST Portal.</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Orders Tab */}
              {activeTab === 'orders' && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-lg font-black text-slate-900">
                      Consignment &amp; Order History ({orders.length})
                    </h2>
                    <p className="text-xs text-slate-500 mt-1">
                      View past orders, track active shipments, and download stamped tax invoices.
                    </p>
                  </div>

                  <div className="space-y-4">
                    {orders.map((order) => (
                      <div key={order.id} className="p-5 rounded-xl border border-slate-200 bg-slate-50/50 space-y-4">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-slate-200 gap-2 text-xs">
                          <div>
                            <span className="font-mono font-bold text-slate-900 mr-2">
                              {order.id}
                            </span>
                            <span className="text-slate-500">{order.date}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded text-[11px]">
                              {order.status}
                            </span>
                            <span className="font-black text-slate-950">
                              ₹{order.total.toLocaleString('en-IN')}
                            </span>
                          </div>
                        </div>

                        <div className="space-y-2">
                          {order.items.map((item) => (
                            <div key={item.id} className="flex items-center gap-3">
                              <div className="relative w-10 h-10 rounded bg-white border border-slate-200 overflow-hidden shrink-0">
                                <Image src={item.image} alt={item.name} fill className="object-cover" sizes="40px" />
                              </div>
                              <div className="flex-1 min-w-0 text-xs">
                                <span className="font-bold text-slate-900 block truncate">{item.name}</span>
                                <span className="text-slate-500">Qty: {item.quantity} • ₹{item.price.toLocaleString('en-IN')}</span>
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="pt-2 flex items-center justify-between text-xs">
                          <Link
                            href={`/track-order?orderId=${order.id}`}
                            className="font-bold text-amber-700 hover:text-amber-800 flex items-center gap-1"
                          >
                            <span>Live Consignment Tracking</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </Link>
                          <button
                            type="button"
                            onClick={() => addToast(`Downloaded Invoice for ${order.id}`, 'info')}
                            className="text-slate-600 hover:text-slate-900 font-medium underline"
                          >
                            Tax Invoice (PDF)
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Addresses Tab */}
              {activeTab === 'addresses' && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-lg font-black text-slate-900">
                      Saved Factory &amp; Warehouse Delivery Locations
                    </h2>
                    <p className="text-xs text-slate-500 mt-1">
                      Manage delivery destinations for rapid single-click reordering.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div className="p-4 rounded-xl border-2 border-amber-500 bg-amber-50/20 space-y-2 relative">
                      <span className="bg-amber-500 text-slate-950 font-black text-[10px] px-2 py-0.5 rounded">
                        PRIMARY PLANT LOCATION
                      </span>
                      <h4 className="font-bold text-slate-900 text-sm">Bhosari Manufacturing Plant</h4>
                      <p className="text-slate-600">
                        Plot 18, MIDC Industrial Area, Bhosari, Pune, Maharashtra 411026
                      </p>
                      <p className="text-slate-500 font-mono">Contact: +91 98230 44120</p>
                      <span className="text-emerald-700 font-mono font-bold block pt-1">GSTIN: 27AABCV1234F1Z5</span>
                    </div>

                    <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                      <span className="bg-slate-200 text-slate-700 font-bold text-[10px] px-2 py-0.5 rounded">
                        SECONDARY WAREHOUSE
                      </span>
                      <h4 className="font-bold text-slate-900 text-sm">Sanand Assembly Facility</h4>
                      <p className="text-slate-600">
                        Gate 3, GIDC Industrial Estate, Sanand II, Ahmedabad, Gujarat 382170
                      </p>
                      <p className="text-slate-500 font-mono">Contact: +91 79 4910 2200</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Wishlist Tab */}
              {activeTab === 'wishlist' && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-lg font-black text-slate-900">
                      Saved Industrial Wishlist ({wishlist.length})
                    </h2>
                    <p className="text-xs text-slate-500 mt-1">
                      Tools and machinery bookmarked for future procurement cycles.
                    </p>
                  </div>

                  {wishlist.length > 0 ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                      {wishlist.map((product) => (
                        <ProductCard key={product.id} product={product} />
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12 text-xs text-slate-500">
                      Your wishlist is empty. Click the heart icon on any tool card to save items.
                    </div>
                  )}
                </div>
              )}

              {/* Recently Viewed Tab */}
              {activeTab === 'recent' && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-lg font-black text-slate-900">
                      Recently Viewed Tools
                    </h2>
                    <p className="text-xs text-slate-500 mt-1">
                      Items inspected during your recent browsing sessions.
                    </p>
                  </div>

                  {recentlyViewed.length > 0 ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                      {recentlyViewed.map((product) => (
                        <ProductCard key={product.id} product={product} />
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12 text-xs text-slate-500">
                      No recently viewed items yet.
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        ) : (
          /* Login / Register Portal if not logged in */
          <div className="max-w-md mx-auto bg-white rounded-2xl border border-slate-200 p-8 shadow-xs">
            <div className="flex border-b border-slate-200 mb-6 text-xs font-bold">
              <button
                type="button"
                onClick={() => setAuthMode('login')}
                className={`flex-1 py-3 text-center border-b-2 transition ${
                  authMode === 'login' ? 'border-amber-500 text-slate-950 font-black' : 'border-transparent text-slate-400'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => setAuthMode('register')}
                className={`flex-1 py-3 text-center border-b-2 transition ${
                  authMode === 'register' ? 'border-amber-500 text-slate-950 font-black' : 'border-transparent text-slate-400'
                }`}
              >
                Register Business Account
              </button>
            </div>

            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Business Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="procurement@company.com"
                  className="w-full h-11 px-3 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-amber-500"
                />
              </div>

              {authMode === 'register' && (
                <>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={loginName}
                      onChange={(e) => setLoginName(e.target.value)}
                      placeholder="e.g. Ramesh Patel"
                      className="w-full h-11 px-3 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Company / Workshop Name
                    </label>
                    <input
                      type="text"
                      value={loginCompany}
                      onChange={(e) => setLoginCompany(e.target.value)}
                      placeholder="e.g. Patel Engineering Works"
                      className="w-full h-11 px-3 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      GSTIN (For 100% Tax Credit)
                    </label>
                    <input
                      type="text"
                      maxLength={15}
                      value={loginGstin}
                      onChange={(e) => setLoginGstin(e.target.value.toUpperCase())}
                      placeholder="e.g. 27AABCA1234F1Z6"
                      className="w-full h-11 px-3 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none font-mono uppercase"
                    />
                  </div>
                </>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Password *
                </label>
                <input
                  type="password"
                  required
                  defaultValue="demoPassword123"
                  className="w-full h-11 px-3 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-black py-3.5 rounded-xl text-xs transition shadow-sm mt-2"
              >
                {authMode === 'login' ? 'Sign In to Industrial Account' : 'Create Business Account'}
              </button>
            </form>

            <div className="mt-4 text-center">
              <span className="text-[11px] text-slate-400">
                Demo access pre-enabled. Click button to sign in immediately.
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function AccountPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-xs text-slate-500">Loading Account Portal...</div>}>
      <AccountContent />
    </Suspense>
  );
}
