'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { X, ArrowRight } from 'lucide-react';
import { useShop } from '@/context/ShopContext';

interface ProfileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ProfileDrawer({ isOpen, onClose }: ProfileDrawerProps) {
  const { user, login, logout, userOrders, wishlist } = useShop();

  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    login({
      name: name.trim() || email.split('@')[0] || 'Customer',
      email: email.trim(),
      phone: phone.trim() || '+91 98230 00000',
    });
    setEmail('');
    setName('');
    setPhone('');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div
        className="fixed inset-0 bg-[#1a1a1a]/45 transition-opacity"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-md w-full flex">
        <div className="w-full bg-[#f5f3ee] border-l border-[#d9d5cc] flex flex-col">
          {/* Header */}
          <div className="px-6 h-16 flex items-center justify-between border-b border-[#d9d5cc]">
            <h2 className="font-editorial text-2xl font-normal text-[#1a1a1a]">
              {user ? 'Account' : 'Sign in'}
            </h2>
            <button
              type="button"
              onClick={onClose}
              className="p-2 text-[#1a1a1a] hover:opacity-60 transition-opacity cursor-pointer"
              aria-label="Close profile drawer"
            >
              <X className="w-5 h-5 stroke-[1.5]" />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto px-6 py-8">
            {user ? (
              <div className="space-y-8">
                <div className="pb-6 border-b border-[#d9d5cc]">
                  <p className="text-[11px] uppercase tracking-[0.06em] text-[#6a6a6a] mb-1">
                    Signed in as
                  </p>
                  <p className="font-editorial text-[26px] text-[#1a1a1a] leading-tight">
                    {user.name}
                  </p>
                  <p className="text-[13px] text-[#6a6a6a] mt-1">{user.email}</p>
                  <p className="text-[12px] text-[#6a6a6a]">{user.phone}</p>
                </div>

                <nav className="divide-y divide-[#d9d5cc] border-b border-[#d9d5cc]">
                  <Link
                    href="/account?tab=profile"
                    onClick={onClose}
                    className="py-4 flex items-center justify-between text-[14px] text-[#1a1a1a] hover:underline underline-offset-4"
                  >
                    <span>My profile</span>
                    <ArrowRight className="w-4 h-4 stroke-[1.5] text-[#6a6a6a]" />
                  </Link>
                  <Link
                    href="/account?tab=orders"
                    onClick={onClose}
                    className="py-4 flex items-center justify-between text-[14px] text-[#1a1a1a] hover:underline underline-offset-4"
                  >
                    <span>My orders ({userOrders.length})</span>
                    <ArrowRight className="w-4 h-4 stroke-[1.5] text-[#6a6a6a]" />
                  </Link>
                  <Link
                    href="/account?tab=addresses"
                    onClick={onClose}
                    className="py-4 flex items-center justify-between text-[14px] text-[#1a1a1a] hover:underline underline-offset-4"
                  >
                    <span>Saved addresses</span>
                    <ArrowRight className="w-4 h-4 stroke-[1.5] text-[#6a6a6a]" />
                  </Link>
                  <Link
                    href="/account?tab=wishlist"
                    onClick={onClose}
                    className="py-4 flex items-center justify-between text-[14px] text-[#1a1a1a] hover:underline underline-offset-4"
                  >
                    <span>Saved items ({wishlist.length})</span>
                    <ArrowRight className="w-4 h-4 stroke-[1.5] text-[#6a6a6a]" />
                  </Link>
                  <Link
                    href="/track-order"
                    onClick={onClose}
                    className="py-4 flex items-center justify-between text-[14px] text-[#1a1a1a] hover:underline underline-offset-4"
                  >
                    <span>Track order</span>
                    <ArrowRight className="w-4 h-4 stroke-[1.5] text-[#6a6a6a]" />
                  </Link>
                </nav>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="flex border-b border-[#d9d5cc]">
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
                    Register
                  </button>
                </div>

                <form onSubmit={handleAuthSubmit} className="space-y-4 text-[13px]">
                  <div>
                    <label className="block text-[12px] text-[#6a6a6a] mb-1.5">
                      Email address *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full h-11 px-3 bg-[#ffffff] border border-[#d9d5cc] text-[#1a1a1a] focus:border-[#1a1a1a] focus:outline-none"
                    />
                  </div>

                  {authMode === 'register' && (
                    <>
                      <div>
                        <label className="block text-[12px] text-[#6a6a6a] mb-1.5">
                          Full name *
                        </label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Ramesh Patel"
                          className="w-full h-11 px-3 bg-[#ffffff] border border-[#d9d5cc] text-[#1a1a1a] focus:border-[#1a1a1a] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[12px] text-[#6a6a6a] mb-1.5">
                          Mobile number *
                        </label>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98230 00000"
                          className="w-full h-11 px-3 bg-[#ffffff] border border-[#d9d5cc] text-[#1a1a1a] focus:border-[#1a1a1a] focus:outline-none"
                        />
                      </div>
                    </>
                  )}

                  <button type="submit" className="btn-aesop w-full h-11 mt-2">
                    {authMode === 'login' ? 'Sign in' : 'Create account'}
                  </button>
                </form>
              </div>
            )}
          </div>

          {/* Footer */}
          {user && (
            <div className="p-6 bg-[#ffffff] border-t border-[#d9d5cc]">
              <button
                type="button"
                onClick={() => {
                  logout();
                  onClose();
                }}
                className="btn-aesop-ghost w-full h-11"
              >
                Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

