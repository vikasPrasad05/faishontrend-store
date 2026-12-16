'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useShop } from '@/context/ShopContext';
import { STORES } from '@/data/stores';
import {
  Phone,
  Mail,
  MapPin,
  Send,
  CheckCircle2,
  Clock,
  Headphones,
  Building,
} from 'lucide-react';

export default function ContactPage() {
  const { addToast, addContactQuery } = useShop();
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    queryType: 'Technical Tool Sizing',
    gstin: '',
    city: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    addContactQuery({
      id: 'QRY-' + Math.floor(100 + Math.random() * 900),
      date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      queryType: formData.queryType,
      gstin: formData.gstin,
      city: formData.city,
      message: formData.message,
      status: 'New',
    });
    addToast('Your inquiry has been routed to our technical support desk!', 'success');
  };

  return (
    <div className="bg-slate-50 min-h-screen py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold text-amber-600 uppercase tracking-widest">
            Contact Technical &amp; MRO Support
          </span>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight mt-1">
            We&apos;re Here to Help Your Workshop
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-2">
            Speak directly with certified tool application specialists, track consignments, or request on-site demonstration.
          </p>
        </div>

        {/* Quick Contact Info Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0 border border-amber-200">
              <Phone className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">National Helpline</h3>
              <p className="text-xs text-slate-500 mt-0.5">Mon – Sat: 8:30 AM – 7:30 PM</p>
              <a href="tel:18004197890" className="text-sm font-black text-slate-950 hover:text-amber-600 mt-1 block">
                1800-419-7890 (Toll-Free)
              </a>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 border border-emerald-200">
              <Mail className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Engineering &amp; Orders</h3>
              <p className="text-xs text-slate-500 mt-0.5">Guaranteed 2-hour response</p>
              <a href="mailto:support@induspro.in" className="text-xs font-bold text-slate-950 hover:text-amber-600 mt-1 block font-mono">
                support@induspro.in
              </a>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 border border-blue-200">
              <Building className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Corporate Headquarters</h3>
              <p className="text-xs text-slate-500 mt-0.5">Chakan MIDC Phase II, Pune, MH</p>
            </div>
          </div>
        </div>

        {/* Contact Form & Store Locations split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Form */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Message Sent Successfully!</h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto mb-6">
                  Thank you, {formData.name}. Our technical support team will contact you at {formData.email} shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="bg-slate-900 text-white font-bold text-xs px-6 py-2.5 rounded-xl"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h2 className="text-lg font-black text-slate-900 border-b border-slate-100 pb-3">
                  Submit a Technical or Order Inquiry
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Anand Kulkarni"
                      className="w-full h-10 px-3 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="name@company.com"
                      className="w-full h-10 px-3 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98230..."
                      className="w-full h-10 px-3 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Query Type *</label>
                    <select
                      value={formData.queryType}
                      onChange={(e) => setFormData({ ...formData, queryType: e.target.value })}
                      className="w-full h-10 px-3 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none cursor-pointer"
                    >
                      <option value="Technical Tool Sizing">Technical Tool Sizing &amp; CFM Calculation</option>
                      <option value="Order Tracking">Consignment Tracking &amp; Delivery</option>
                      <option value="Warranty & Service">Brand Warranty &amp; Service Network</option>
                      <option value="Bulk Quotation">B2B Wholesale Tender &amp; RFQ</option>
                      <option value="GST Invoicing">GST Invoice Correction / ITC</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Company GSTIN (Optional)</label>
                    <input
                      type="text"
                      maxLength={15}
                      value={formData.gstin}
                      onChange={(e) => setFormData({ ...formData, gstin: e.target.value.toUpperCase() })}
                      placeholder="e.g. 27AABCV1234F1Z5"
                      className="w-full h-10 px-3 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none font-mono uppercase"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">City / Region *</label>
                    <input
                      type="text"
                      required
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      placeholder="e.g. Pune, MH"
                      className="w-full h-10 px-3 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Message / Tool Requirements *</label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Describe your requirement, machine problem, or order inquiry..."
                    className="w-full p-3 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold py-3.5 rounded-xl text-xs flex items-center justify-center gap-2 transition shadow-sm"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Inquiry</span>
                </button>
              </form>
            )}
          </div>

          {/* Right: Quick Stores Preview */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
              <h3 className="font-bold text-sm text-slate-900 mb-4 border-b border-slate-100 pb-2">
                Regional Experience Centers
              </h3>
              <div className="space-y-4">
                {STORES.slice(0, 3).map((st) => (
                  <div key={st.id} className="p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs space-y-1">
                    <span className="font-bold text-slate-900 block">{st.name}</span>
                    <p className="text-slate-500">{st.address}</p>
                    <div className="flex items-center justify-between pt-1">
                      <span className="font-mono text-slate-700">{st.phone}</span>
                      <a
                        href={`https://maps.google.com/?q=${encodeURIComponent(st.mapQuery)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-amber-600 hover:underline font-bold"
                      >
                        Directions →
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
