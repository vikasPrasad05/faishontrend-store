'use client';

import React, { useState } from 'react';
import {
  X,
  Search,
  ChevronRight,
  Send,
  Phone,
  Mail,
  ArrowLeft,
} from 'lucide-react';
import { usePathname } from 'next/navigation';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

const FAQS: FAQItem[] = [
  {
    id: 'bulk-order',
    question: 'Can I do bulk order?',
    answer:
      'Yes! We offer wholesale B2B pricing with instant GST invoicing for MSMEs, fabrication workshops, and manufacturing plants. Contact our engineering desk or use the bulk quote tool for quantities of 5+ units.',
  },
  {
    id: 'delivery-time',
    question: 'How long will it take to receive my order?',
    answer:
      'Orders within Gujarat and major metro areas (Pune, Mumbai, Delhi, Bengaluru) are delivered within 24 to 48 hours. Pan-India dispatch across 18,000+ PIN codes typically arrives within 3-5 business days.',
  },
  {
    id: 'warranty',
    question: 'How much warranty on products?',
    answer:
      'All products come with 100% official manufacturer warranty (typically 6 months to 1 year on KP Tech, Bosch, Makita, DeWalt, and Stanley tools), fully honored at authorized service centers across India.',
  },
  {
    id: 'return-policy',
    question: 'What is your return policy?',
    answer:
      'We have a hassle-free 7-day replacement and return policy for any manufacturing defects, transit damage, or incorrect items with quick reverse-pickup.',
  },
];

export default function BookMyPartsChatWidget() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [view, setView] = useState<'home' | 'chat' | 'faq'>('home');
  const [selectedFaq, setSelectedFaq] = useState<FAQItem | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  if (pathname?.startsWith('/admin')) return null;
  const [messages, setMessages] = useState<
    { sender: 'bot' | 'user'; text: string; time: string }[]
  >([
    {
      sender: 'bot',
      text: 'Hi there! Welcome to BookMyParts. How can we assist you with industrial tools or spare parts today?',
      time: 'Just now',
    },
  ]);
  const [inputMessage, setInputMessage] = useState('');

  const filteredFaqs = FAQS.filter((faq) =>
    faq.question.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const userText = inputMessage.trim();
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    setMessages((prev) => [...prev, { sender: 'user', text: userText, time: now }]);
    setInputMessage('');

    // Automated helpful reply
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          sender: 'bot',
          text: `Thank you for your message! Our tool specialist has received your inquiry: "${userText}". An executive will connect with you right away, or you can call us directly at 98250-43422.`,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    }, 700);
  };

  const handleOpenFaq = (faq: FAQItem) => {
    setSelectedFaq(faq);
    setView('faq');
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 select-none font-sans">
      {/* Popover Card */}
      {isOpen && (
        <div className="absolute bottom-16 right-0 w-[350px] max-w-[calc(100vw-2rem)] bg-white rounded-3xl shadow-2xl border border-neutral-100 overflow-hidden text-neutral-900 animate-in fade-in slide-in-from-bottom-3 duration-200">
          {view === 'home' && (
            <div>
              {/* Header with Warm Yellow-Orange Gradient */}
              <div className="bg-gradient-to-b from-[#FFA700] via-[#FFA700] to-white/0 pt-6 px-5 pb-8 relative">
                {/* Close Button */}
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="absolute top-4 right-4 text-neutral-900 hover:text-black p-1 transition-colors cursor-pointer"
                  aria-label="Close"
                >
                  <X className="w-5 h-5 stroke-[2.5]" />
                </button>

                {/* Greeting */}
                <div className="pr-8">
                  <h3 className="text-xl font-black text-neutral-900 tracking-tight flex items-center gap-1.5">
                    <span>Hi</span>
                    <span className="text-xl">👋</span>
                  </h3>
                  <p className="text-xs font-semibold text-neutral-900 mt-0.5 opacity-90">
                    How can we help you?
                  </p>
                </div>
              </div>

              {/* Floating "Contact us" Card */}
              <div className="px-4 -mt-5">
                <div className="bg-white rounded-2xl p-3.5 shadow-md border border-neutral-100">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-neutral-900">
                      Contact us
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 text-[11px] font-medium text-neutral-600 mb-3">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span>We are online</span>
                  </div>

                  {/* Contact Action Buttons Row */}
                  <div className="flex items-center gap-2">
                    {/* Chat now button */}
                    <button
                      type="button"
                      onClick={() => setView('chat')}
                      className="flex-1 bg-[#FFB800] hover:bg-[#FFA500] text-neutral-950 font-bold text-xs py-2 px-3 rounded-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer active:scale-95 shadow-xs"
                    >
                      <Send className="w-3.5 h-3.5 rotate-45 stroke-[2.5]" />
                      <span>Chat now</span>
                    </button>

                    {/* WhatsApp */}
                    <a
                      href="https://wa.me/919825043422?text=Hello%20BookMyParts%20Support,%20I%20have%20an%20inquiry."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 bg-[#25D366] hover:bg-[#20ba5a] text-white rounded-xl flex items-center justify-center transition-colors shadow-xs shrink-0"
                      title="Chat on WhatsApp"
                      aria-label="WhatsApp"
                    >
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                      </svg>
                    </a>

                    {/* Phone Call */}
                    <a
                      href="tel:9825043422"
                      className="w-9 h-9 bg-[#10B981] hover:bg-[#059669] text-white rounded-xl flex items-center justify-center transition-colors shadow-xs shrink-0"
                      title="Call Helpline: 98250-43422"
                      aria-label="Call"
                    >
                      <Phone className="w-4 h-4 fill-current stroke-none" />
                    </a>

                    {/* Email */}
                    <a
                      href="mailto:support@bookmyparts.com?subject=Inquiry%20via%20BookMyParts%20Website"
                      className="w-9 h-9 bg-[#FFB800] hover:bg-[#FFA500] text-white rounded-xl flex items-center justify-center transition-colors shadow-xs shrink-0"
                      title="Send an Email"
                      aria-label="Email"
                    >
                      <Mail className="w-4 h-4 text-white" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Search Bar */}
              <div className="px-4 mt-3.5">
                <div className="relative">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search for help"
                    className="w-full h-10 pl-3.5 pr-9 rounded-xl bg-neutral-100/90 text-xs text-neutral-800 placeholder-neutral-400 focus:outline-none focus:ring-1 focus:ring-amber-500 transition"
                  />
                  <Search className="w-4 h-4 text-neutral-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              {/* FAQ Questions List */}
              <div className="px-4 py-2 mt-1">
                <div className="divide-y divide-neutral-100">
                  {filteredFaqs.length > 0 ? (
                    filteredFaqs.map((faq) => (
                      <button
                        key={faq.id}
                        type="button"
                        onClick={() => handleOpenFaq(faq)}
                        className="w-full flex items-center justify-between py-3 text-left group cursor-pointer hover:text-[#E50914] transition-colors"
                      >
                        <span className="text-xs font-semibold text-neutral-800 group-hover:text-[#E50914] transition-colors line-clamp-1 pr-2">
                          {faq.question}
                        </span>
                        <ChevronRight className="w-4 h-4 text-neutral-400 group-hover:text-neutral-700 group-hover:translate-x-0.5 transition-all shrink-0" />
                      </button>
                    ))
                  ) : (
                    <div className="py-4 text-center text-xs text-neutral-400">
                      No results found for &quot;{searchQuery}&quot;
                    </div>
                  )}
                </div>
              </div>

              {/* Small branding footer */}
              <div className="bg-neutral-50 px-4 py-2.5 border-t border-neutral-100 flex items-center justify-center gap-1.5 text-[10.5px] text-neutral-400">
                <span>Powered by</span>
                <span className="font-bold text-neutral-600">BookMyParts</span>
              </div>
            </div>
          )}

          {/* VIEW: Direct Chat Interface */}
          {view === 'chat' && (
            <div className="flex flex-col h-[460px]">
              {/* Chat Header */}
              <div className="bg-[#FFA700] p-4 text-neutral-900 flex items-center justify-between shrink-0 shadow-xs">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setView('home')}
                    className="p-1 hover:bg-black/10 rounded-full transition cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4 stroke-[2.5]" />
                  </button>
                  <div>
                    <h4 className="text-xs font-bold leading-tight">
                      BookMyParts Support
                    </h4>
                    <span className="text-[10px] font-medium flex items-center gap-1 opacity-90">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                      Online
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="p-1 hover:bg-black/10 rounded-full transition cursor-pointer"
                >
                  <X className="w-4 h-4 stroke-[2.5]" />
                </button>
              </div>

              {/* Message History */}
              <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-neutral-50/70 text-xs">
                {messages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex flex-col ${
                      msg.sender === 'user' ? 'items-end' : 'items-start'
                    }`}
                  >
                    <div
                      className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl shadow-xs leading-relaxed ${
                        msg.sender === 'user'
                          ? 'bg-[#E50914] text-white rounded-br-xs'
                          : 'bg-white border border-neutral-200/80 text-neutral-900 rounded-bl-xs'
                      }`}
                    >
                      {msg.text}
                    </div>
                    <span className="text-[9.5px] text-neutral-400 mt-1 px-1">
                      {msg.time}
                    </span>
                  </div>
                ))}
              </div>

              {/* Chat Input */}
              <form
                onSubmit={handleSendMessage}
                className="p-2.5 bg-white border-t border-neutral-200 flex items-center gap-2 shrink-0"
              >
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  placeholder="Type your message..."
                  className="flex-1 h-9 px-3 text-xs bg-neutral-100 rounded-xl focus:outline-none focus:ring-1 focus:ring-amber-500 text-neutral-900"
                />
                <button
                  type="submit"
                  className="h-9 w-9 bg-[#E50914] hover:bg-[#d00812] text-white rounded-xl flex items-center justify-center transition-colors shrink-0 shadow-xs cursor-pointer active:scale-95"
                >
                  <Send className="w-3.5 h-3.5 stroke-[2.5]" />
                </button>
              </form>
            </div>
          )}

          {/* VIEW: Specific FAQ Answer Detail */}
          {view === 'faq' && selectedFaq && (
            <div className="flex flex-col h-[400px]">
              <div className="bg-[#FFA700] p-4 text-neutral-900 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setView('home')}
                    className="p-1 hover:bg-black/10 rounded-full transition cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4 stroke-[2.5]" />
                  </button>
                  <h4 className="text-xs font-bold">Help & FAQ</h4>
                </div>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="p-1 hover:bg-black/10 rounded-full transition cursor-pointer"
                >
                  <X className="w-4 h-4 stroke-[2.5]" />
                </button>
              </div>

              <div className="flex-1 p-5 overflow-y-auto space-y-4">
                <h3 className="text-sm font-bold text-neutral-900 leading-snug">
                  {selectedFaq.question}
                </h3>
                <p className="text-xs text-neutral-700 leading-relaxed bg-neutral-50 p-4 rounded-xl border border-neutral-100">
                  {selectedFaq.answer}
                </p>

                <div className="pt-2">
                  <div className="text-xs text-neutral-500 mb-2 font-medium">
                    Still have questions?
                  </div>
                  <button
                    type="button"
                    onClick={() => setView('chat')}
                    className="w-full bg-[#FFB800] hover:bg-[#FFA500] text-neutral-950 font-bold text-xs py-2.5 rounded-xl transition flex items-center justify-center gap-1.5 shadow-xs cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5 rotate-45 stroke-[2.5]" />
                    <span>Talk to a Tool Specialist</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* The Floating Yellow Button (Image 1) */}
      <button
        type="button"
        onClick={() => {
          setIsOpen(!isOpen);
          if (!isOpen) setView('home');
        }}
        className="relative w-14 h-14 bg-[#FFB800] hover:bg-[#ffa700] rounded-full shadow-2xl flex items-center justify-center cursor-pointer transition-transform hover:scale-105 active:scale-95 group"
        aria-label="Open BookMyParts Help Desk"
      >
        {/* Top-Right Green Active Dot */}
        <span className="absolute top-0.5 right-0.5 w-3.5 h-3.5 bg-[#00C853] rounded-full border-2 border-white shadow-xs" />

        {/* White Chat Bubble in Center */}
        <svg
          className="w-7 h-7 fill-white text-white"
          viewBox="0 0 24 24"
        >
          <path d="M12 2C6.477 2 2 6.145 2 11.258c0 2.871 1.455 5.438 3.743 7.086L4.5 22l4.137-1.379C9.771 20.873 10.865 21 12 21c5.523 0 10-4.145 10-9.258C22 6.145 17.523 2 12 2z" />
        </svg>
      </button>
    </div>
  );
}
