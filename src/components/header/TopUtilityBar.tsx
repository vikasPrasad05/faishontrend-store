'use client';

import React from 'react';
import Link from 'next/link';

export default function TopUtilityBar() {
  return (
    <div className="bg-[#121212] text-white text-[12px] border-b border-[#242424] select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-8 sm:h-9 flex items-center justify-between">
        {/* Left: Cash on Delivery Available */}
        <div className="flex items-center">
          <span className="text-gray-200 font-medium tracking-wide text-xs">
            Cash on Delivery Available
          </span>
        </div>

        {/* Right: Quick Links & Social Icons */}
        <div className="flex items-center gap-4 sm:gap-6">
          <nav className="flex items-center gap-3 sm:gap-5 text-gray-300 font-normal text-xs">
            <Link
              href="/track-order"
              className="hover:text-white transition"
            >
              Track Order
            </Link>
            <Link
              href="/about"
              className="hover:text-white transition"
            >
              About us
            </Link>
            <Link
              href="/bulk-order"
              className="hover:text-white transition"
            >
              Bulk Order/Contact Us
            </Link>
          </nav>

          {/* Social Icons */}
          <div className="flex items-center gap-2 sm:gap-2.5 text-gray-200">
            {/* Facebook */}
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="hover:text-[#1877F2] transition hover:scale-110"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>

            {/* Instagram */}
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="hover:text-[#E4405F] transition hover:scale-110"
            >
              <svg className="w-3.5 h-3.5 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>

            {/* LinkedIn */}
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="hover:text-[#0A66C2] transition hover:scale-110"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.64 1.64 0 1 0 0-3.28 1.64 1.64 0 0 0 0 3.28m1.4 9.74v-8.37H5.06v8.37h2.8z" />
              </svg>
            </a>

            {/* YouTube */}
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="hover:text-[#FF0000] transition hover:scale-110"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </a>

            {/* WhatsApp */}
            <a
              href="https://whatsapp.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="hover:text-[#25D366] transition hover:scale-110"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M12.031 0C5.394 0 0 5.394 0 12.031c0 2.119.553 4.188 1.603 6.012L.055 24l6.156-1.616a11.964 11.964 0 0 0 5.82 1.504h.005c6.637 0 12.031-5.394 12.031-12.031C24.067 5.394 18.672 0 12.031 0zm0 22.062c-1.815 0-3.593-.489-5.143-1.413l-.369-.219-3.822 1.003 1.02-3.725-.24-.383a9.98 9.98 0 0 1-1.53-5.295c0-5.542 4.51-10.052 10.057-10.052 2.686 0 5.21 1.047 7.108 2.946a9.98 9.98 0 0 1 2.946 7.106c0 5.542-4.512 10.052-10.054 10.052zm5.508-7.525c-.302-.151-1.785-.88-2.063-.981-.277-.101-.479-.151-.68.151-.202.302-.781.981-.957 1.182-.176.202-.353.226-.654.075s-1.274-.469-2.428-1.498c-.898-.801-1.504-1.79-1.681-2.092-.176-.302-.019-.465.132-.616.136-.135.302-.353.453-.529.151-.176.202-.302.302-.503.101-.202.05-.378-.025-.529-.075-.151-.68-1.639-.931-2.245-.245-.59-.494-.51-.68-.52l-.578-.01c-.202 0-.529.075-.805.378-.277.302-1.057 1.033-1.057 2.52s1.082 2.924 1.233 3.125c.151.202 2.13 3.252 5.16 4.561.721.312 1.284.498 1.723.638.724.23 1.383.197 1.904.12.581-.087 1.785-.729 2.037-1.433.252-.704.252-1.308.176-1.433-.075-.126-.277-.202-.578-.353z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
