'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useShop } from '@/context/ShopContext';
import { paymentService, PaymentMethodType } from '@/services/payment';
import {
  ShieldCheck,
  CheckCircle2,
  ChevronRight,
  Truck,
  CreditCard,
  QrCode,
  Landmark,
  Banknote,
  Lock,
  ArrowLeft,
  Building,
  FileCheck2,
} from 'lucide-react';

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, finalTotal, subtotal, totalGst, shippingCost, couponDiscount, user, addOrder } = useShop();

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [isProcessing, setIsProcessing] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    // Step 1: Customer info
    fullName: user ? user.name : '',
    email: user ? user.email : '',
    phone: user ? user.phone : '',
    companyName: user?.company || '',
    gstin: user?.gstin || '',
    wantsGstInvoice: Boolean(user?.gstin),

    // Step 2: Shipping Address
    addressLine1: 'Plot 42, Sector 8, Industrial Area',
    addressLine2: 'Near Central Warehousing Complex',
    city: 'Pune',
    state: 'Maharashtra',
    pincode: '411026',
    landmark: 'Opposite Bosch Service Depot',

    // Step 3: Delivery method
    deliveryMethod: 'standard' as 'standard' | 'express',

    // Step 4: Payment method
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
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center">
        <h2 className="text-xl font-bold text-slate-800 mb-2">No items to checkout</h2>
        <p className="text-xs text-slate-500 mb-6">Your cart is empty. Please add items to proceed with order.</p>
        <Link
          href="/collections"
          className="bg-amber-500 text-slate-950 font-bold px-6 py-2.5 rounded-lg text-xs"
        >
          Browse Industrial Catalog
        </Link>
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

    const generatedOrderId = 'IND-' + Math.floor(100000 + Math.random() * 900000);

    try {
      // Process through payment service abstraction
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
        // Construct Order object
        const newOrder = {
          id: generatedOrderId,
          date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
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
            address: `${formData.addressLine1}, ${formData.addressLine2}`,
            city: formData.city,
            state: formData.state,
            pincode: formData.pincode,
            gstin: formData.wantsGstInvoice ? formData.gstin : undefined,
          },
          paymentMethod:
            formData.paymentMethod === 'upi'
              ? 'Instant UPI (Google Pay / PhonePe)'
              : formData.paymentMethod === 'card'
              ? 'Credit/Debit Card'
              : formData.paymentMethod === 'netbanking'
              ? `Net Banking (${formData.bankName})`
              : 'Cash on Delivery (COD)',
          trackingNumber: 'DEL-' + Math.floor(1000000 + Math.random() * 9000000),
          carrier: 'Delhivery Industrial Surface',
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
    <div className="bg-slate-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Checkout Header */}
        <div className="flex items-center justify-between pb-6 mb-8 border-b border-slate-200">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-xl sm:text-2xl font-black tracking-tight text-slate-950">
              INDUS<span className="text-amber-500">PRO</span>
            </span>
            <span className="text-xs uppercase font-extrabold bg-slate-900 text-amber-400 px-2 py-0.5 rounded">
              Secure Checkout
            </span>
          </Link>

          <div className="flex items-center gap-2 text-xs text-slate-600 font-medium">
            <Lock className="w-3.5 h-3.5 text-emerald-600" />
            <span>256-bit SSL Encrypted</span>
          </div>
        </div>

        {/* Step Progress Bar */}
        <div className="max-w-3xl mx-auto mb-10">
          <div className="grid grid-cols-4 gap-2 text-center text-xs font-bold">
            {[
              { num: 1, label: 'Customer & GST' },
              { num: 2, label: 'Delivery Address' },
              { num: 3, label: 'Shipping Mode' },
              { num: 4, label: 'Payment Method' },
            ].map((s) => (
              <div key={s.num} className="flex flex-col items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center mb-1 text-xs transition ${
                    step === s.num
                      ? 'bg-amber-500 text-slate-950 font-black ring-4 ring-amber-100'
                      : step > s.num
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-200 text-slate-500'
                  }`}
                >
                  {step > s.num ? '✓' : s.num}
                </div>
                <span className={`text-[11px] ${step === s.num ? 'text-slate-900 font-extrabold' : 'text-slate-500'}`}>
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT: Multi-Step Forms */}
          <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
            {/* STEP 1: Customer Information & GST */}
            {step === 1 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-lg font-black text-slate-900">
                    1. Customer &amp; Billing Information
                  </h2>
                  <p className="text-xs text-slate-500 mt-1">
                    Enter the point-of-contact details for delivery updates and dispatch notices.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="e.g. Ramesh Patel"
                      className="w-full h-11 px-3 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Mobile Number (For Delivery SMS / OTP) *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98230 00000"
                      className="w-full h-11 px-3 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-amber-500 font-mono"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Email Address (For PDF Tax Invoice) *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="procurement@company.com"
                      className="w-full h-11 px-3 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-amber-500"
                    />
                  </div>
                </div>

                {/* Optional B2B Tax Invoice Section */}
                <div className="pt-4 border-t border-slate-200">
                  <label className="flex items-center gap-2.5 cursor-pointer mb-3 select-none">
                    <input
                      type="checkbox"
                      checked={formData.wantsGstInvoice}
                      onChange={(e) => setFormData({ ...formData, wantsGstInvoice: e.target.checked })}
                      className="w-4 h-4 text-amber-600 rounded border-slate-300 focus:ring-amber-500"
                    />
                    <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                      <Building className="w-4 h-4 text-amber-600" />
                      Claim 100% GST Input Tax Credit (ITC) for Company / MSME
                    </span>
                  </label>

                  {formData.wantsGstInvoice && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200 mt-2">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Company / Firm Registered Name *
                        </label>
                        <input
                          type="text"
                          value={formData.companyName}
                          onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                          placeholder="e.g. Apex Precision Engineering Pvt Ltd"
                          className="w-full h-10 px-3 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Company GSTIN (15-digit) *
                        </label>
                        <input
                          type="text"
                          maxLength={15}
                          value={formData.gstin}
                          onChange={(e) => setFormData({ ...formData, gstin: e.target.value.toUpperCase() })}
                          placeholder="e.g. 27AABCA1234F1Z6"
                          className="w-full h-10 px-3 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none font-mono uppercase"
                        />
                      </div>
                    </div>
                  )}
                </div>

                <div className="pt-4 flex justify-end">
                  <button
                    type="button"
                    onClick={handleNextStep}
                    disabled={!formData.fullName || !formData.email || !formData.phone}
                    className="bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-slate-950 font-bold px-8 py-3 rounded-xl text-xs flex items-center gap-2 transition"
                  >
                    <span>Proceed to Delivery Address</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: Shipping Address */}
            {step === 2 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-lg font-black text-slate-900">
                    2. Shipping Address &amp; Delivery Location
                  </h2>
                  <p className="text-xs text-slate-500 mt-1">
                    Provide the factory, workshop or warehouse delivery address where packages will be received.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Street / Plot / Factory Shed Address *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.addressLine1}
                      onChange={(e) => setFormData({ ...formData, addressLine1: e.target.value })}
                      placeholder="e.g. Plot B-24, MIDC Industrial Area Phase 1"
                      className="w-full h-11 px-3 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Address Line 2 (Optional)
                    </label>
                    <input
                      type="text"
                      value={formData.addressLine2}
                      onChange={(e) => setFormData({ ...formData, addressLine2: e.target.value })}
                      placeholder="Near Industrial Estate Gate 2"
                      className="w-full h-11 px-3 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      City *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      placeholder="e.g. Pune"
                      className="w-full h-11 px-3 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      State *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.state}
                      onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                      placeholder="e.g. Maharashtra"
                      className="w-full h-11 px-3 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      PIN Code (6 Digits) *
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={6}
                      value={formData.pincode}
                      onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                      placeholder="411026"
                      className="w-full h-11 px-3 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Landmark (Optional)
                    </label>
                    <input
                      type="text"
                      value={formData.landmark}
                      onChange={(e) => setFormData({ ...formData, landmark: e.target.value })}
                      placeholder="Near Central Warehousing Depot"
                      className="w-full h-11 px-3 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none"
                    />
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-between border-t border-slate-200">
                  <button
                    type="button"
                    onClick={handlePrevStep}
                    className="text-slate-600 hover:text-slate-900 font-bold text-xs flex items-center gap-1.5"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleNextStep}
                    disabled={!formData.addressLine1 || !formData.city || !formData.pincode}
                    className="bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-slate-950 font-bold px-8 py-3 rounded-xl text-xs flex items-center gap-2 transition"
                  >
                    <span>Proceed to Delivery Method</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: Delivery Method */}
            {step === 3 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-lg font-black text-slate-900">
                    3. Select Delivery Method
                  </h2>
                  <p className="text-xs text-slate-500 mt-1">
                    Choose from standard surface freight or express priority cargo.
                  </p>
                </div>

                <div className="space-y-3">
                  <label
                    className={`block p-4 rounded-xl border cursor-pointer transition ${
                      formData.deliveryMethod === 'standard'
                        ? 'border-amber-500 bg-amber-50/40 ring-2 ring-amber-500/20'
                        : 'border-slate-200 bg-slate-50 hover:bg-white'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3">
                        <input
                          type="radio"
                          name="deliveryMethod"
                          checked={formData.deliveryMethod === 'standard'}
                          onChange={() => setFormData({ ...formData, deliveryMethod: 'standard' })}
                          className="w-4 h-4 text-amber-600 mt-0.5"
                        />
                        <div>
                          <span className="font-bold text-xs text-slate-900 block">
                            Standard Surface Freight (Delhivery / BlueDart Road)
                          </span>
                          <span className="text-[11px] text-slate-500 block mt-0.5">
                            Estimated delivery: 2 - 4 business days. Dispatched from nearest regional warehouse hub.
                          </span>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-emerald-700">
                        {shippingCost === 0 ? 'FREE' : `₹${shippingCost}`}
                      </span>
                    </div>
                  </label>

                  <label
                    className={`block p-4 rounded-xl border cursor-pointer transition ${
                      formData.deliveryMethod === 'express'
                        ? 'border-amber-500 bg-amber-50/40 ring-2 ring-amber-500/20'
                        : 'border-slate-200 bg-slate-50 hover:bg-white'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3">
                        <input
                          type="radio"
                          name="deliveryMethod"
                          checked={formData.deliveryMethod === 'express'}
                          onChange={() => setFormData({ ...formData, deliveryMethod: 'express' })}
                          className="w-4 h-4 text-amber-600 mt-0.5"
                        />
                        <div>
                          <span className="font-bold text-xs text-slate-900 block">
                            Priority Air Cargo (Next-Day Delivery for Critical MRO)
                          </span>
                          <span className="text-[11px] text-slate-500 block mt-0.5">
                            Priority dispatch within 6 hours. Guaranteed next-day arrival for tier 1 &amp; 2 industrial cities.
                          </span>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-slate-900">
                        ₹199
                      </span>
                    </div>
                  </label>
                </div>

                <div className="pt-4 flex items-center justify-between border-t border-slate-200">
                  <button
                    type="button"
                    onClick={handlePrevStep}
                    className="text-slate-600 hover:text-slate-900 font-bold text-xs flex items-center gap-1.5"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleNextStep}
                    className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-8 py-3 rounded-xl text-xs flex items-center gap-2 transition"
                  >
                    <span>Proceed to Payment</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 4: Payment Method */}
            {step === 4 && (
              <form onSubmit={handlePlaceOrder} className="space-y-6">
                <div>
                  <h2 className="text-lg font-black text-slate-900">
                    4. Select Payment Method
                  </h2>
                  <p className="text-xs text-slate-500 mt-1">
                    Powered by IndusPro Secure Payment Engine. Supports UPI, NetBanking, Cards, and Cash on Delivery.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* UPI */}
                  <label
                    className={`p-4 rounded-xl border cursor-pointer flex items-center gap-3 transition ${
                      formData.paymentMethod === 'upi'
                        ? 'border-amber-500 bg-amber-50/50 ring-2 ring-amber-500/20'
                        : 'border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={formData.paymentMethod === 'upi'}
                      onChange={() => setFormData({ ...formData, paymentMethod: 'upi' })}
                      className="w-4 h-4 text-amber-600"
                    />
                    <QrCode className="w-5 h-5 text-amber-600" />
                    <div>
                      <span className="font-bold text-xs text-slate-900 block">UPI (GPay / PhonePe / Paytm)</span>
                      <span className="text-[10px] text-slate-400">Zero surcharge instant payment</span>
                    </div>
                  </label>

                  {/* Cards */}
                  <label
                    className={`p-4 rounded-xl border cursor-pointer flex items-center gap-3 transition ${
                      formData.paymentMethod === 'card'
                        ? 'border-amber-500 bg-amber-50/50 ring-2 ring-amber-500/20'
                        : 'border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={formData.paymentMethod === 'card'}
                      onChange={() => setFormData({ ...formData, paymentMethod: 'card' })}
                      className="w-4 h-4 text-amber-600"
                    />
                    <CreditCard className="w-5 h-5 text-amber-600" />
                    <div>
                      <span className="font-bold text-xs text-slate-900 block">Corporate / Personal Cards</span>
                      <span className="text-[10px] text-slate-400">Visa, Mastercard, RuPay</span>
                    </div>
                  </label>

                  {/* Net Banking */}
                  <label
                    className={`p-4 rounded-xl border cursor-pointer flex items-center gap-3 transition ${
                      formData.paymentMethod === 'netbanking'
                        ? 'border-amber-500 bg-amber-50/50 ring-2 ring-amber-500/20'
                        : 'border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={formData.paymentMethod === 'netbanking'}
                      onChange={() => setFormData({ ...formData, paymentMethod: 'netbanking' })}
                      className="w-4 h-4 text-amber-600"
                    />
                    <Landmark className="w-5 h-5 text-amber-600" />
                    <div>
                      <span className="font-bold text-xs text-slate-900 block">Corporate Net Banking</span>
                      <span className="text-[10px] text-slate-400">HDFC, ICICI, SBI, Axis</span>
                    </div>
                  </label>

                  {/* Cash on Delivery */}
                  <label
                    className={`p-4 rounded-xl border cursor-pointer flex items-center gap-3 transition ${
                      formData.paymentMethod === 'cod'
                        ? 'border-amber-500 bg-amber-50/50 ring-2 ring-amber-500/20'
                        : 'border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={formData.paymentMethod === 'cod'}
                      onChange={() => setFormData({ ...formData, paymentMethod: 'cod' })}
                      className="w-4 h-4 text-amber-600"
                    />
                    <Banknote className="w-5 h-5 text-emerald-600" />
                    <div>
                      <span className="font-bold text-xs text-slate-900 block">Cash on Delivery (COD)</span>
                      <span className="text-[10px] text-slate-400">Pay cash or UPI upon package arrival</span>
                    </div>
                  </label>
                </div>

                {/* Conditional Payment Details */}
                {formData.paymentMethod === 'upi' && (
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                    <label className="block text-xs font-bold text-slate-700">Enter UPI ID (or scan dynamic QR code at checkout)</label>
                    <input
                      type="text"
                      value={formData.upiId}
                      onChange={(e) => setFormData({ ...formData, upiId: e.target.value })}
                      placeholder="e.g. yourname@okhdfcbank or 9823000000@paytm"
                      className="w-full h-10 px-3 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none"
                    />
                  </div>
                )}

                {formData.paymentMethod === 'cod' && (
                  <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200 text-xs text-amber-900 space-y-1">
                    <span className="font-bold">Cash on Delivery Terms:</span>
                    <p>
                      Our logistics partner will verify consignment upon arrival. You can pay via Cash or scan the delivery agent&apos;s dynamic UPI QR code.
                    </p>
                  </div>
                )}

                <div className="pt-4 flex items-center justify-between border-t border-slate-200">
                  <button
                    type="button"
                    onClick={handlePrevStep}
                    className="text-slate-600 hover:text-slate-900 font-bold text-xs flex items-center gap-1.5"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>
                  <button
                    type="submit"
                    disabled={isProcessing}
                    className="bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-slate-950 font-black px-10 py-4 rounded-xl text-sm transition shadow-lg flex items-center gap-2"
                  >
                    {isProcessing ? (
                      <span>Authorizing Payment...</span>
                    ) : (
                      <>
                        <ShieldCheck className="w-5 h-5" />
                        <span>Confirm &amp; Place Order (₹{grandPayable.toLocaleString('en-IN')})</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* RIGHT: Order Summary Sidebar */}
          <div className="lg:col-span-4 space-y-4 sticky top-24">
            <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs space-y-4">
              <h3 className="font-bold text-sm text-slate-900 border-b border-slate-100 pb-3">
                Order Review ({cart.length} items)
              </h3>

              {/* Items summary */}
              <div className="space-y-3 max-h-60 overflow-y-auto pr-1 divide-y divide-slate-100">
                {cart.map((item) => (
                  <div key={item.product.id} className="pt-3 first:pt-0 flex items-center gap-3">
                    <div className="relative w-12 h-12 rounded-lg bg-slate-50 border border-slate-200 overflow-hidden shrink-0">
                      <Image
                        src={item.product.images[0]}
                        alt={item.product.name}
                        fill
                        className="object-cover"
                        sizes="48px"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-bold text-slate-900 truncate">
                        {item.product.name}
                      </h4>
                      <div className="flex justify-between items-center text-[11px] text-slate-500 mt-0.5">
                        <span>Qty: {item.quantity}</span>
                        <span className="font-bold text-slate-800">
                          ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Price Calculations */}
              <div className="pt-3 border-t border-slate-200 space-y-2 text-xs">
                <div className="flex justify-between text-slate-600">
                  <span>Gross Total (Incl. GST)</span>
                  <span>₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-slate-500 text-[11px]">
                  <span>Claimable GST Component</span>
                  <span className="font-mono">₹{totalGst.toLocaleString('en-IN')}</span>
                </div>
                {couponDiscount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-semibold">
                    <span>Coupon Discount</span>
                    <span>-₹{couponDiscount.toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div className="flex justify-between text-slate-600">
                  <span>Standard Shipping</span>
                  <span>{shippingCost === 0 ? <strong className="text-emerald-700">FREE</strong> : `₹${shippingCost}`}</span>
                </div>
                {formData.deliveryMethod === 'express' && (
                  <div className="flex justify-between text-amber-700 font-semibold">
                    <span>Priority Air Cargo</span>
                    <span>₹199</span>
                  </div>
                )}
                <div className="border-t border-slate-200 pt-3 flex justify-between items-baseline font-black text-slate-950">
                  <span className="text-sm">Final Amount</span>
                  <span className="text-xl">₹{grandPayable.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
