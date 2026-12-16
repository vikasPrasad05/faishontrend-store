'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useShop } from '@/context/ShopContext';
import { paymentService, PaymentMethodType } from '@/services/payment';
import { INDIA_STATES, INDIA_STATES_CITIES } from '@/data/indiaLocations';
import { Lock } from 'lucide-react';

export default function CheckoutPage() {
  const router = useRouter();
  const {
    cart,
    finalTotal,
    subtotal,
    totalGst,
    shippingCost,
    couponDiscount,
    user,
    login,
    addOrder,
  } = useShop();

  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [authEmail, setAuthEmail] = useState('');
  const [authName, setAuthName] = useState('');
  const [authPhone, setAuthPhone] = useState('');

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [isProcessing, setIsProcessing] = useState(false);

  const [formData, setFormData] = useState({
    fullName: user ? user.name : '',
    email: user ? user.email : '',
    phone: user ? user.phone : '',
    companyName: user?.company || '',
    gstin: user?.gstin || '',
    wantsGstInvoice: Boolean(user?.gstin),

    addressLine1: '',
    addressLine2: '',
    city: 'Ahmedabad',
    state: 'Gujarat',
    pincode: '380015',
    landmark: '',

    deliveryMethod: 'standard' as 'standard' | 'express',

    paymentMethod: 'upi' as PaymentMethodType,
    upiId: '',
    cardName: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvv: '',
    bankName: 'HDFC Bank',
  });

  if (cart.length === 0) {
    return (
      <div className="bg-[#f5f3ee] min-h-[70vh] flex flex-col items-center justify-center p-6 text-center space-y-4">
        <p className="text-[12px] tracking-[0.06em] uppercase text-[#6a6a6a]">
          Checkout
        </p>
        <h1 className="font-editorial text-[34px] text-[#1a1a1a]">
          No items to checkout
        </h1>
        <p className="text-[14px] text-[#6a6a6a]">
          Your cart is currently empty. Add garments before proceeding to checkout.
        </p>
        <Link href="/collections" className="btn-aesop mt-2">
          Browse collection
        </Link>
      </div>
    );
  }

  if (!user) {
    const handleCheckoutAuth = (e: React.FormEvent) => {
      e.preventDefault();
      if (!authEmail.trim()) return;
      const resolvedName = authName.trim() || authEmail.split('@')[0] || 'Customer';
      const resolvedPhone = authPhone.trim() || '+91 98230 00000';
      login({
        name: resolvedName,
        email: authEmail.trim(),
        phone: resolvedPhone,
      });
      setFormData((prev) => ({
        ...prev,
        fullName: resolvedName,
        email: authEmail.trim(),
        phone: resolvedPhone,
      }));
    };

    return (
      <div className="bg-[#f5f3ee] min-h-[75vh] py-14 lg:py-20 px-6">
        <div className="max-w-md mx-auto bg-[#ffffff] border border-[#d9d5cc] p-8 sm:p-10 space-y-6">
          <div className="pb-4 border-b border-[#d9d5cc]">
            <p className="text-[11px] uppercase tracking-[0.06em] text-[#6a6a6a] mb-2">
              Checkout Authentication
            </p>
            <h1 className="font-editorial text-[30px] text-[#1a1a1a] leading-[1.15]">
              Sign in to continue
            </h1>
            <p className="text-[13px] text-[#6a6a6a] mt-2">
              Please sign in or create an account before placing your order. Your cart items are saved.
            </p>
          </div>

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
              Register account
            </button>
          </div>

          <form onSubmit={handleCheckoutAuth} className="space-y-4 text-[13px]">
            <div>
              <label className="block text-[12px] text-[#6a6a6a] mb-1.5">
                Email address *
              </label>
              <input
                type="email"
                required
                value={authEmail}
                onChange={(e) => setAuthEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full h-11 px-3 bg-transparent border border-[#d9d5cc] text-[#1a1a1a] focus:border-[#1a1a1a] focus:outline-none"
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
                    value={authName}
                    onChange={(e) => setAuthName(e.target.value)}
                    placeholder="e.g. Ramesh Patel"
                    className="w-full h-11 px-3 bg-transparent border border-[#d9d5cc] text-[#1a1a1a] focus:border-[#1a1a1a] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[12px] text-[#6a6a6a] mb-1.5">
                    Mobile number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={authPhone}
                    onChange={(e) => setAuthPhone(e.target.value)}
                    placeholder="+91 98230 00000"
                    className="w-full h-11 px-3 bg-transparent border border-[#d9d5cc] text-[#1a1a1a] focus:border-[#1a1a1a] focus:outline-none"
                  />
                </div>
              </>
            )}

            <button type="submit" className="btn-aesop w-full h-11 mt-2">
              {authMode === 'login' ? 'Sign in & continue to checkout' : 'Register & continue to checkout'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const expressSurcharge = formData.deliveryMethod === 'express' ? 199 : 0;
  const grandPayable = finalTotal + expressSurcharge;

  const handleNextStep = () => {
    if (step < 4) {
      setStep((prev) => (prev + 1) as 1 | 2 | 3 | 4);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrevStep = () => {
    if (step > 1) {
      setStep((prev) => (prev - 1) as 1 | 2 | 3 | 4);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    const generatedOrderId = 'FT-' + Math.floor(100000 + Math.random() * 900000);

    try {
      const paymentResult = await paymentService.processPayment({
        amount: grandPayable,
        currency: 'INR',
        orderId: generatedOrderId,
        customer: {
          name: formData.fullName,
          email: formData.email,
          phone: formData.phone,
        },
        method: formData.paymentMethod,
        metadata: {
          gstin: formData.gstin || '',
          company: formData.companyName || '',
        },
      });

      if (paymentResult.success) {
        const newOrder = {
          id: generatedOrderId,
          customerEmail: user?.email?.toLowerCase(),
          date: new Date().toLocaleDateString('en-GB', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
          }),
          status: 'Processing' as const,
          items: cart.map((i) => ({
            id: i.product.id,
            name: i.product.name,
            price: i.product.price,
            quantity: i.quantity,
            image: i.product.images[0],
            sku: i.product.sku,
          })),
          total: grandPayable,
          shippingAddress: {
            name: formData.fullName,
            phone: formData.phone,
            address: `${formData.addressLine1}${
              formData.addressLine2 ? ', ' + formData.addressLine2 : ''
            }`,
            city: formData.city,
            state: formData.state,
            pincode: formData.pincode,
            gstin: formData.wantsGstInvoice ? formData.gstin : undefined,
          },
          paymentMethod:
            formData.paymentMethod === 'upi'
              ? 'Instant UPI'
              : formData.paymentMethod === 'card'
              ? 'Credit / Debit Card'
              : formData.paymentMethod === 'netbanking'
              ? `Net Banking (${formData.bankName})`
              : 'Cash on Delivery (COD)',
          trackingNumber: 'DEL-' + Math.floor(1000000 + Math.random() * 9000000),
          carrier: 'Delhivery Express',
        };

        addOrder(newOrder);
        router.push(`/order-success?orderId=${generatedOrderId}`);
      }
    } catch {
      alert('Payment processing error. Please try again.');
      setIsProcessing(false);
    }
  };

  return (
    <div className="bg-[#f5f3ee] min-h-screen">
      {/* Header Bar */}
      <section className="border-b border-[#d9d5cc] py-6 bg-[#ffffff]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 flex items-center justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.06em] text-[#6a6a6a]">
              FaishonTrend
            </p>
            <h1 className="font-editorial text-[28px] text-[#1a1a1a] leading-tight">
              Secure Checkout
            </h1>
          </div>
          <div className="flex items-center gap-2 text-[12px] text-[#6a6a6a]">
            <Lock className="w-3.5 h-3.5 stroke-[1.5] text-[#1a1a1a]" />
            <span>256-bit encrypted</span>
          </div>
        </div>
      </section>

      {/* Step Indicator */}
      <section className="border-b border-[#d9d5cc] bg-[#ebe7df]/50 py-5">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 grid grid-cols-4 gap-4 text-[12px]">
          {[
            { num: 1, label: '01 · Contact' },
            { num: 2, label: '02 · Address' },
            { num: 3, label: '03 · Delivery' },
            { num: 4, label: '04 · Payment' },
          ].map((s) => (
            <div
              key={s.num}
              className={`pb-2 border-b-2 transition-colors ${
                step === s.num
                  ? 'border-[#1a1a1a] text-[#1a1a1a] font-medium'
                  : step > s.num
                  ? 'border-[#4a5a3a] text-[#4a5a3a]'
                  : 'border-[#d9d5cc] text-[#6a6a6a]'
              }`}
            >
              {s.label}
            </div>
          ))}
        </div>
      </section>

      {/* Checkout Content */}
      <section className="py-12 lg:py-16">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Form Steps */}
          <div className="lg:col-span-8 bg-[#ffffff] border border-[#d9d5cc] p-6 sm:p-10">
            {/* Step 1: Contact */}
            {step === 1 && (
              <div className="space-y-6">
                <div className="pb-4 border-b border-[#d9d5cc]">
                  <h2 className="font-editorial text-[26px] text-[#1a1a1a]">
                    Contact &amp; billing details
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-[13px]">
                  <div>
                    <label className="block text-[12px] text-[#6a6a6a] mb-1.5">
                      Full name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) =>
                        setFormData({ ...formData, fullName: e.target.value })
                      }
                      placeholder="e.g. Ramesh Patel"
                      className="w-full h-11 px-3 bg-transparent border border-[#d9d5cc] text-[#1a1a1a] focus:border-[#1a1a1a] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[12px] text-[#6a6a6a] mb-1.5">
                      Mobile number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      placeholder="+91 98230 00000"
                      className="w-full h-11 px-3 bg-transparent border border-[#d9d5cc] text-[#1a1a1a] focus:border-[#1a1a1a] focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-[12px] text-[#6a6a6a] mb-1.5">
                      Email address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      placeholder="name@example.com"
                      className="w-full h-11 px-3 bg-transparent border border-[#d9d5cc] text-[#1a1a1a] focus:border-[#1a1a1a] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <label className="flex items-center gap-2.5 text-[13px] text-[#333333] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.wantsGstInvoice}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          wantsGstInvoice: e.target.checked,
                        })
                      }
                      className="w-4 h-4 accent-[#1a1a1a]"
                    />
                    <span>Include GSTIN for tax invoice</span>
                  </label>

                  {formData.wantsGstInvoice && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4 text-[13px]">
                      <input
                        type="text"
                        value={formData.companyName}
                        onChange={(e) =>
                          setFormData({ ...formData, companyName: e.target.value })
                        }
                        placeholder="Company / Boutique name"
                        className="h-11 px-3 bg-transparent border border-[#d9d5cc] text-[#1a1a1a] focus:border-[#1a1a1a] focus:outline-none"
                      />
                      <input
                        type="text"
                        maxLength={15}
                        value={formData.gstin}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            gstin: e.target.value.toUpperCase(),
                          })
                        }
                        placeholder="GSTIN (15 characters)"
                        className="h-11 px-3 bg-transparent border border-[#d9d5cc] text-[#1a1a1a] focus:border-[#1a1a1a] focus:outline-none uppercase"
                      />
                    </div>
                  )}
                </div>

                <div className="pt-4 flex justify-end">
                  <button
                    type="button"
                    onClick={handleNextStep}
                    disabled={!formData.fullName || !formData.phone || !formData.email}
                    className="btn-aesop disabled:opacity-40"
                  >
                    Continue to address
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Shipping Address */}
            {step === 2 && (
              <div className="space-y-6">
                <div className="pb-4 border-b border-[#d9d5cc]">
                  <h2 className="font-editorial text-[26px] text-[#1a1a1a]">
                    Delivery address
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-[13px]">
                  <div className="sm:col-span-2">
                    <label className="block text-[12px] text-[#6a6a6a] mb-1.5">
                      Address line 1 *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.addressLine1}
                      onChange={(e) =>
                        setFormData({ ...formData, addressLine1: e.target.value })
                      }
                      placeholder="House / Flat / Street"
                      className="w-full h-11 px-3 bg-transparent border border-[#d9d5cc] text-[#1a1a1a] focus:border-[#1a1a1a] focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-[12px] text-[#6a6a6a] mb-1.5">
                      Address line 2 (Optional)
                    </label>
                    <input
                      type="text"
                      value={formData.addressLine2}
                      onChange={(e) =>
                        setFormData({ ...formData, addressLine2: e.target.value })
                      }
                      placeholder="Apartment, area, or landmark"
                      className="w-full h-11 px-3 bg-transparent border border-[#d9d5cc] text-[#1a1a1a] focus:border-[#1a1a1a] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[12px] text-[#6a6a6a] mb-1.5">
                      State *
                    </label>
                    <select
                      required
                      value={formData.state}
                      onChange={(e) => {
                        const newState = e.target.value;
                        const cities = INDIA_STATES_CITIES[newState] || [];
                        setFormData({
                          ...formData,
                          state: newState,
                          city: cities[0] || '',
                        });
                      }}
                      className="w-full h-11 px-3 bg-[#ffffff] border border-[#d9d5cc] text-[#1a1a1a] focus:border-[#1a1a1a] focus:outline-none cursor-pointer"
                    >
                      <option value="">Select state</option>
                      {INDIA_STATES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[12px] text-[#6a6a6a] mb-1.5">
                      City *
                    </label>
                    <select
                      required
                      value={formData.city}
                      onChange={(e) =>
                        setFormData({ ...formData, city: e.target.value })
                      }
                      disabled={!formData.state}
                      className="w-full h-11 px-3 bg-[#ffffff] border border-[#d9d5cc] text-[#1a1a1a] focus:border-[#1a1a1a] focus:outline-none cursor-pointer disabled:opacity-50"
                    >
                      <option value="">Select city</option>
                      {(INDIA_STATES_CITIES[formData.state] || []).map((ct) => (
                        <option key={ct} value={ct}>
                          {ct}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[12px] text-[#6a6a6a] mb-1.5">
                      PIN code *
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={6}
                      value={formData.pincode}
                      onChange={(e) =>
                        setFormData({ ...formData, pincode: e.target.value })
                      }
                      className="w-full h-11 px-3 bg-transparent border border-[#d9d5cc] text-[#1a1a1a] focus:border-[#1a1a1a] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="pt-4 flex justify-between">
                  <button
                    type="button"
                    onClick={handlePrevStep}
                    className="btn-aesop-ghost"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={handleNextStep}
                    disabled={!formData.addressLine1 || !formData.city || !formData.pincode}
                    className="btn-aesop disabled:opacity-40"
                  >
                    Continue to delivery
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Delivery Method */}
            {step === 3 && (
              <div className="space-y-6">
                <div className="pb-4 border-b border-[#d9d5cc]">
                  <h2 className="font-editorial text-[26px] text-[#1a1a1a]">
                    Delivery method
                  </h2>
                </div>

                <div className="space-y-4 text-[13px]">
                  <label
                    className={`block p-5 border cursor-pointer transition-colors ${
                      formData.deliveryMethod === 'standard'
                        ? 'border-[#1a1a1a] bg-[#f5f3ee]'
                        : 'border-[#d9d5cc]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="deliveryMethod"
                          checked={formData.deliveryMethod === 'standard'}
                          onChange={() =>
                            setFormData({ ...formData, deliveryMethod: 'standard' })
                          }
                          className="accent-[#1a1a1a]"
                        />
                        <div>
                          <p className="font-medium text-[#1a1a1a]">
                            Standard pan-India delivery
                          </p>
                          <p className="text-[12px] text-[#6a6a6a]">
                            Delivered within 2–4 business days
                          </p>
                        </div>
                      </div>
                      <span className="text-[#1a1a1a]">
                        {shippingCost === 0 ? 'Complimentary' : `₹${shippingCost}`}
                      </span>
                    </div>
                  </label>

                  <label
                    className={`block p-5 border cursor-pointer transition-colors ${
                      formData.deliveryMethod === 'express'
                        ? 'border-[#1a1a1a] bg-[#f5f3ee]'
                        : 'border-[#d9d5cc]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="deliveryMethod"
                          checked={formData.deliveryMethod === 'express'}
                          onChange={() =>
                            setFormData({ ...formData, deliveryMethod: 'express' })
                          }
                          className="accent-[#1a1a1a]"
                        />
                        <div>
                          <p className="font-medium text-[#1a1a1a]">
                            Priority express air dispatch
                          </p>
                          <p className="text-[12px] text-[#6a6a6a]">
                            Next-day or 48-hour metro delivery
                          </p>
                        </div>
                      </div>
                      <span className="text-[#1a1a1a]">+₹199</span>
                    </div>
                  </label>
                </div>

                <div className="pt-4 flex justify-between">
                  <button
                    type="button"
                    onClick={handlePrevStep}
                    className="btn-aesop-ghost"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={handleNextStep}
                    className="btn-aesop"
                  >
                    Continue to payment
                  </button>
                </div>
              </div>
            )}

            {/* Step 4: Payment */}
            {step === 4 && (
              <form onSubmit={handlePlaceOrder} className="space-y-6">
                <div className="pb-4 border-b border-[#d9d5cc]">
                  <h2 className="font-editorial text-[26px] text-[#1a1a1a]">
                    Payment method
                  </h2>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-[12px]">
                  {[
                    { id: 'upi' as const, label: 'UPI' },
                    { id: 'card' as const, label: 'Card' },
                    { id: 'netbanking' as const, label: 'Net Banking' },
                    { id: 'cod' as const, label: 'Cash on Delivery' },
                  ].map((pm) => (
                    <button
                      key={pm.id}
                      type="button"
                      onClick={() =>
                        setFormData({ ...formData, paymentMethod: pm.id })
                      }
                      className={`h-12 border px-3 transition-colors cursor-pointer ${
                        formData.paymentMethod === pm.id
                          ? 'border-[#1a1a1a] bg-[#1a1a1a] text-[#f5f3ee]'
                          : 'border-[#d9d5cc] bg-[#ffffff] text-[#1a1a1a] hover:border-[#1a1a1a]'
                      }`}
                    >
                      {pm.label}
                    </button>
                  ))}
                </div>

                {formData.paymentMethod === 'upi' && (
                  <div className="p-5 bg-[#f5f3ee] border border-[#d9d5cc] space-y-2 text-[13px]">
                    <label className="block text-[12px] text-[#6a6a6a]">
                      UPI ID (Optional for demo)
                    </label>
                    <input
                      type="text"
                      value={formData.upiId}
                      onChange={(e) =>
                        setFormData({ ...formData, upiId: e.target.value })
                      }
                      placeholder="name@okhdfcbank"
                      className="w-full h-11 px-3 bg-[#ffffff] border border-[#d9d5cc] text-[#1a1a1a] focus:border-[#1a1a1a] focus:outline-none"
                    />
                  </div>
                )}

                {formData.paymentMethod === 'cod' && (
                  <div className="p-5 bg-[#f5f3ee] border border-[#d9d5cc] text-[13px] text-[#333333]">
                    Pay via cash or UPI at the time of doorstep delivery.
                  </div>
                )}

                <div className="pt-4 flex justify-between">
                  <button
                    type="button"
                    onClick={handlePrevStep}
                    className="btn-aesop-ghost"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={isProcessing}
                    className="btn-aesop disabled:opacity-40"
                  >
                    {isProcessing
                      ? 'Processing…'
                      : `Complete order · ₹${grandPayable.toLocaleString('en-IN')}`}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right: Order Summary */}
          <div className="lg:col-span-4 bg-[#ffffff] border border-[#d9d5cc] p-6 sm:p-8 space-y-6 lg:sticky lg:top-24">
            <h2 className="font-editorial text-[24px] text-[#1a1a1a] pb-3 border-b border-[#d9d5cc]">
              Order summary ({cart.length})
            </h2>

            <div className="divide-y divide-[#d9d5cc] max-h-72 overflow-y-auto">
              {cart.map((item) => (
                <div key={item.product.id} className="py-3 flex items-center gap-3">
                  <div className="relative w-12 h-16 bg-[#ebe7df] shrink-0 overflow-hidden">
                    <Image
                      src={item.product.images[0]}
                      alt={item.product.name}
                      fill
                      className="object-cover object-top"
                      sizes="48px"
                    />
                  </div>
                  <div className="flex-1 min-w-0 text-[12px]">
                    <p className="text-[#1a1a1a] truncate">{item.product.name}</p>
                    <p className="text-[#6a6a6a]">
                      Qty: {item.quantity} · ₹
                      {(item.product.price * item.quantity).toLocaleString('en-IN')}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-2.5 text-[13px] pt-3 border-t border-[#d9d5cc]">
              <div className="flex justify-between text-[#6a6a6a]">
                <span>Subtotal (incl. ₹{totalGst.toLocaleString('en-IN')} GST)</span>
                <span className="text-[#1a1a1a]">₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              {couponDiscount > 0 && (
                <div className="flex justify-between text-[#4a5a3a]">
                  <span>Discount</span>
                  <span>-₹{couponDiscount.toLocaleString('en-IN')}</span>
                </div>
              )}
              <div className="flex justify-between text-[#6a6a6a]">
                <span>Shipping</span>
                <span className="text-[#1a1a1a]">
                  {shippingCost + expressSurcharge === 0
                    ? 'Complimentary'
                    : `₹${shippingCost + expressSurcharge}`}
                </span>
              </div>
              <div className="flex justify-between pt-3 border-t border-[#d9d5cc] text-[#1a1a1a] items-baseline">
                <span className="text-[14px] font-medium">Total payable</span>
                <span className="font-editorial text-[26px]">
                  ₹{grandPayable.toLocaleString('en-IN')}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
