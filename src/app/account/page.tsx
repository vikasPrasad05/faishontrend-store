'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import { useShop } from '@/context/ShopContext';
import ProductCard from '@/components/product/ProductCard';
import { ArrowRight } from 'lucide-react';

function AccountContent() {
  const searchParams = useSearchParams();
  const rawTab = searchParams.get('tab');
  const initialTab: 'profile' | 'orders' | 'addresses' | 'wishlist' | 'recent' | 'auth' =
    rawTab === 'orders' ||
    rawTab === 'addresses' ||
    rawTab === 'wishlist' ||
    rawTab === 'recent' ||
    rawTab === 'auth'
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

  const [activeTab, setActiveTab] = useState<
    'profile' | 'orders' | 'addresses' | 'wishlist' | 'recent' | 'auth'
  >(user ? initialTab : 'auth');

  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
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
    <div className="bg-[#f5f3ee] min-h-screen">
      {/* Editorial Header */}
      <section className="border-b border-[#d9d5cc] py-14 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <p className="text-[12px] tracking-[0.06em] uppercase text-[#6a6a6a] mb-3">
              Account portal
            </p>
            <h1 className="font-editorial text-[36px] sm:text-[48px] font-normal text-[#1a1a1a] leading-[1.1] tracking-[-0.01em]">
              {user ? `Welcome, ${user.name}` : 'Sign in or register'}
            </h1>
            <p className="text-[15px] text-[#333333] leading-[1.6] mt-3 max-w-[48ch]">
              Manage corporate procurement details, track workshop consignments, and download GST tax invoices.
            </p>
          </div>

          {user && (
            <button
              type="button"
              onClick={logout}
              className="btn-aesop-ghost self-start sm:self-auto"
            >
              Sign out
            </button>
          )}
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          {user ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              {/* Sidebar Navigation */}
              <nav
                aria-label="Account sections"
                className="lg:col-span-3 border-t border-b border-[#d9d5cc] divide-y divide-[#d9d5cc]"
              >
                {[
                  { id: 'profile' as const, label: 'Company profile' },
                  { id: 'orders' as const, label: `Orders (${orders.length})` },
                  { id: 'addresses' as const, label: 'Delivery locations' },
                  { id: 'wishlist' as const, label: `Saved items (${wishlist.length})` },
                  { id: 'recent' as const, label: 'Recently viewed' },
                ].map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full py-4 px-2 text-left text-[14px] transition-colors flex items-center justify-between cursor-pointer ${
                        isActive
                          ? 'text-[#1a1a1a] font-medium bg-[#ebe7df]/60'
                          : 'text-[#6a6a6a] hover:text-[#1a1a1a]'
                      }`}
                    >
                      <span>{tab.label}</span>
                      {isActive && <span className="text-[12px]">—</span>}
                    </button>
                  );
                })}
              </nav>

              {/* Tab Content */}
              <div className="lg:col-span-9 bg-[#ffffff] border border-[#d9d5cc] p-6 sm:p-10">
                {/* Profile Tab */}
                {activeTab === 'profile' && (
                  <div className="space-y-8">
                    <div className="pb-4 border-b border-[#d9d5cc]">
                      <h2 className="font-editorial text-[28px] font-normal text-[#1a1a1a]">
                        Company &amp; procurement profile
                      </h2>
                      <p className="text-[13px] text-[#6a6a6a] mt-1">
                        Details used to prefill orders and issue compliant GST tax invoices.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="border-b border-[#d9d5cc] pb-4">
                        <span className="text-[12px] text-[#6a6a6a] block mb-1">
                          Procurement officer
                        </span>
                        <span className="text-[15px] text-[#1a1a1a]">{user.name}</span>
                      </div>

                      <div className="border-b border-[#d9d5cc] pb-4">
                        <span className="text-[12px] text-[#6a6a6a] block mb-1">
                          Organisation
                        </span>
                        <span className="text-[15px] text-[#1a1a1a]">
                          {user.company || 'Not specified'}
                        </span>
                      </div>

                      <div className="border-b border-[#d9d5cc] pb-4">
                        <span className="text-[12px] text-[#6a6a6a] block mb-1">
                          Business email
                        </span>
                        <span className="text-[15px] text-[#1a1a1a]">{user.email}</span>
                      </div>

                      <div className="border-b border-[#d9d5cc] pb-4">
                        <span className="text-[12px] text-[#6a6a6a] block mb-1">
                          Registered phone
                        </span>
                        <span className="text-[15px] text-[#1a1a1a]">{user.phone}</span>
                      </div>
                    </div>

                    <div className="bg-[#ebe7df] border border-[#d9d5cc] p-6 space-y-1.5">
                      <p className="text-[12px] tracking-[0.06em] uppercase text-[#6a6a6a]">
                        Verified GSTIN for Input Tax Credit
                      </p>
                      <p className="font-editorial text-[24px] text-[#1a1a1a] tracking-[0.02em]">
                        {user.gstin || '27AABCA1234F1Z6'}
                      </p>
                      <p className="text-[13px] text-[#333333] leading-relaxed">
                        Orders placed under this account automatically generate compliant B2B tax invoices reflecting on the GST Portal.
                      </p>
                    </div>
                  </div>
                )}

                {/* Orders Tab */}
                {activeTab === 'orders' && (
                  <div className="space-y-8">
                    <div className="pb-4 border-b border-[#d9d5cc]">
                      <h2 className="font-editorial text-[28px] font-normal text-[#1a1a1a]">
                        Consignment history ({orders.length})
                      </h2>
                      <p className="text-[13px] text-[#6a6a6a] mt-1">
                        Inspect past orders, track active shipments, and download tax invoices.
                      </p>
                    </div>

                    <div className="divide-y divide-[#d9d5cc]">
                      {orders.map((order) => (
                        <div key={order.id} className="py-6 first:pt-0 space-y-5">
                          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                            <div className="flex items-center gap-3">
                              <span className="text-[14px] font-medium text-[#1a1a1a]">
                                {order.id}
                              </span>
                              <span className="text-[12px] text-[#6a6a6a]">{order.date}</span>
                            </div>
                            <div className="flex items-center gap-4">
                              <span className="text-[11px] uppercase tracking-[0.04em] border border-[#1a1a1a] px-2.5 py-0.5 text-[#1a1a1a]">
                                {order.status}
                              </span>
                              <span className="text-[15px] text-[#1a1a1a]">
                                ₹{order.total.toLocaleString('en-IN')}
                              </span>
                            </div>
                          </div>

                          <div className="space-y-3">
                            {order.items.map((item) => (
                              <div key={item.id} className="flex items-center gap-4">
                                <div className="relative w-12 h-12 bg-[#ebe7df] shrink-0 overflow-hidden">
                                  <Image
                                    src={item.image}
                                    alt={item.name}
                                    fill
                                    className="object-cover"
                                    sizes="48px"
                                  />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <p className="text-[13px] text-[#1a1a1a] truncate">
                                    {item.name}
                                  </p>
                                  <p className="text-[12px] text-[#6a6a6a]">
                                    Qty: {item.quantity} · ₹{item.price.toLocaleString('en-IN')}
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>

                          <div className="flex items-center justify-between pt-2">
                            <Link
                              href={`/track-order?orderId=${order.id}`}
                              className="link-cta text-[13px]"
                            >
                              <span>Track consignment</span>
                              <ArrowRight className="w-3.5 h-3.5 stroke-[1.5]" />
                            </Link>
                            <button
                              type="button"
                              onClick={() => addToast(`Downloaded Invoice for ${order.id}`, 'info')}
                              className="text-[12px] text-[#6a6a6a] hover:text-[#1a1a1a] underline underline-offset-4 cursor-pointer"
                            >
                              Tax invoice (PDF)
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Addresses Tab */}
                {activeTab === 'addresses' && (
                  <div className="space-y-8">
                    <div className="pb-4 border-b border-[#d9d5cc]">
                      <h2 className="font-editorial text-[28px] font-normal text-[#1a1a1a]">
                        Delivery locations
                      </h2>
                      <p className="text-[13px] text-[#6a6a6a] mt-1">
                        Saved factory and warehouse destinations for workshop dispatch.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="border border-[#1a1a1a] p-6 space-y-2.5 bg-[#f5f3ee]">
                        <span className="text-[11px] uppercase tracking-[0.06em] text-[#6a6a6a] block">
                          Primary plant location
                        </span>
                        <h3 className="font-editorial text-[22px] text-[#1a1a1a]">
                          Bhosari Manufacturing Plant
                        </h3>
                        <p className="text-[13px] text-[#333333] leading-relaxed">
                          Plot 18, MIDC Industrial Area, Bhosari, Pune, Maharashtra 411026
                        </p>
                        <p className="text-[12px] text-[#6a6a6a]">Contact: +91 98230 44120</p>
                        <p className="text-[12px] text-[#4a5a3a] pt-1">
                          GSTIN: 27AABCV1234F1Z5
                        </p>
                      </div>

                      <div className="border border-[#d9d5cc] p-6 space-y-2.5">
                        <span className="text-[11px] uppercase tracking-[0.06em] text-[#6a6a6a] block">
                          Secondary warehouse
                        </span>
                        <h3 className="font-editorial text-[22px] text-[#1a1a1a]">
                          Sanand Assembly Facility
                        </h3>
                        <p className="text-[13px] text-[#333333] leading-relaxed">
                          Gate 3, GIDC Industrial Estate, Sanand II, Ahmedabad, Gujarat 382170
                        </p>
                        <p className="text-[12px] text-[#6a6a6a]">Contact: +91 79 4910 2200</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Wishlist Tab */}
                {activeTab === 'wishlist' && (
                  <div className="space-y-8">
                    <div className="pb-4 border-b border-[#d9d5cc]">
                      <h2 className="font-editorial text-[28px] font-normal text-[#1a1a1a]">
                        Saved items ({wishlist.length})
                      </h2>
                      <p className="text-[13px] text-[#6a6a6a] mt-1">
                        Equipment bookmarked for upcoming procurement cycles.
                      </p>
                    </div>

                    {wishlist.length > 0 ? (
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {wishlist.map((product) => (
                          <ProductCard key={product.id} product={product} />
                        ))}
                      </div>
                    ) : (
                      <div className="py-12 text-[14px] text-[#6a6a6a]">
                        No saved items yet. Select the save icon on any product to add it here.
                      </div>
                    )}
                  </div>
                )}

                {/* Recently Viewed Tab */}
                {activeTab === 'recent' && (
                  <div className="space-y-8">
                    <div className="pb-4 border-b border-[#d9d5cc]">
                      <h2 className="font-editorial text-[28px] font-normal text-[#1a1a1a]">
                        Recently viewed
                      </h2>
                      <p className="text-[13px] text-[#6a6a6a] mt-1">
                        Equipment inspected during your recent sessions.
                      </p>
                    </div>

                    {recentlyViewed.length > 0 ? (
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {recentlyViewed.map((product) => (
                          <ProductCard key={product.id} product={product} />
                        ))}
                      </div>
                    ) : (
                      <div className="py-12 text-[14px] text-[#6a6a6a]">
                        No recently viewed items yet.
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          ) : (
            /* Sign In / Register Form */
            <div className="max-w-md mx-auto bg-[#ffffff] border border-[#d9d5cc] p-8 sm:p-10">
              <div className="flex border-b border-[#d9d5cc] mb-8">
                <button
                  type="button"
                  onClick={() => setAuthMode('login')}
                  className={`flex-1 pb-3 text-[13px] border-b transition-colors cursor-pointer ${
                    authMode === 'login'
                      ? 'border-[#1a1a1a] text-[#1a1a1a] font-medium'
                      : 'border-transparent text-[#6a6a6a] hover:text-[#1a1a1a]'
                  }`}
                >
                  Sign in
                </button>
                <button
                  type="button"
                  onClick={() => setAuthMode('register')}
                  className={`flex-1 pb-3 text-[13px] border-b transition-colors cursor-pointer ${
                    authMode === 'register'
                      ? 'border-[#1a1a1a] text-[#1a1a1a] font-medium'
                      : 'border-transparent text-[#6a6a6a] hover:text-[#1a1a1a]'
                  }`}
                >
                  Register account
                </button>
              </div>

              <form onSubmit={handleLoginSubmit} className="space-y-5">
                <div>
                  <label className="block text-[12px] text-[#6a6a6a] mb-2">
                    Business email address *
                  </label>
                  <input
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="procurement@company.com"
                    className="w-full h-12 px-3 text-[13px] bg-transparent border border-[#d9d5cc] text-[#1a1a1a] focus:border-[#1a1a1a] focus:outline-none"
                  />
                </div>

                {authMode === 'register' && (
                  <>
                    <div>
                      <label className="block text-[12px] text-[#6a6a6a] mb-2">
                        Full name *
                      </label>
                      <input
                        type="text"
                        required
                        value={loginName}
                        onChange={(e) => setLoginName(e.target.value)}
                        placeholder="e.g. Ramesh Patel"
                        className="w-full h-12 px-3 text-[13px] bg-transparent border border-[#d9d5cc] text-[#1a1a1a] focus:border-[#1a1a1a] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[12px] text-[#6a6a6a] mb-2">
                        Company or workshop name
                      </label>
                      <input
                        type="text"
                        value={loginCompany}
                        onChange={(e) => setLoginCompany(e.target.value)}
                        placeholder="e.g. Patel Engineering Works"
                        className="w-full h-12 px-3 text-[13px] bg-transparent border border-[#d9d5cc] text-[#1a1a1a] focus:border-[#1a1a1a] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[12px] text-[#6a6a6a] mb-2">
                        GSTIN (for 100% tax credit)
                      </label>
                      <input
                        type="text"
                        maxLength={15}
                        value={loginGstin}
                        onChange={(e) => setLoginGstin(e.target.value.toUpperCase())}
                        placeholder="e.g. 27AABCA1234F1Z6"
                        className="w-full h-12 px-3 text-[13px] bg-transparent border border-[#d9d5cc] text-[#1a1a1a] focus:border-[#1a1a1a] focus:outline-none uppercase"
                      />
                    </div>
                    <div>
                      <label className="block text-[12px] text-[#6a6a6a] mb-2">
                        Mobile number
                      </label>
                      <input
                        type="tel"
                        value={loginPhone}
                        onChange={(e) => setLoginPhone(e.target.value)}
                        placeholder="+91 98230 00000"
                        className="w-full h-12 px-3 text-[13px] bg-transparent border border-[#d9d5cc] text-[#1a1a1a] focus:border-[#1a1a1a] focus:outline-none"
                      />
                    </div>
                  </>
                )}

                <button type="submit" className="btn-aesop w-full h-12 mt-2">
                  {authMode === 'login' ? 'Sign in' : 'Create account'}
                </button>
              </form>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default function AccountPage() {
  return (
    <Suspense
      fallback={
        <div className="bg-[#f5f3ee] py-24 text-center text-[13px] text-[#6a6a6a]">
          Loading account portal…
        </div>
      }
    >
      <AccountContent />
    </Suspense>
  );
}
