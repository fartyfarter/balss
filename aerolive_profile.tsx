import React from 'react';
import { ExternalLink } from 'lucide-react';

export default function AeroliveProfile() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-white p-8 flex items-center justify-center overflow-hidden">
      <style>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-8px);
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        .card-container {
          animation: slideUp 0.8s ease-out;
        }

        .logo-float {
          animation: float 3s ease-in-out infinite;
        }

        .fade-in {
          animation: fadeIn 1s ease-in;
        }
      `}</style>

      {/* Animated credit text - top left */}
      <div className="absolute top-8 left-8 z-20 text-white text-xs opacity-60 hover:opacity-100 transition-opacity duration-300">
        <p className="font-bold mb-1">WEBSITE CREDITS</p>
        <p className="text-gray-400">"Discord Credits"</p>
        <p className="text-gray-400">aerolive (Styling x Info)</p>
        <p className="text-gray-400">root1urf (Alot of styling x Animations)</p>
      </div>

      {/* Enhanced acrylic effect background with animations */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full mix-blend-screen blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gray-700 rounded-full mix-blend-multiply blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-gray-500 rounded-full mix-blend-overlay blur-3xl opacity-30 animate-pulse" style={{animationDelay: '2s'}}></div>
      </div>

      {/* Main container */}
      <div className="relative z-10 w-full max-w-md fade-in">
        <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8 shadow-2xl hover:bg-white/15 hover:border-white/30 transition-all duration-500 ease-out card-container">
          
          {/* Logo Section */}
          <div className="flex justify-center mb-8">
            <div className="w-24 h-24 bg-gradient-to-br from-white to-gray-600 rounded-full flex items-center justify-center shadow-lg hover:shadow-2xl hover:from-gray-100 hover:to-gray-500 transition-all duration-500 ease-out transform hover:scale-105 logo-float">
              {/* Silhouette of horse and rider */}
              <svg viewBox="0 0 100 100" className="w-20 h-20 text-black">
                <g fill="currentColor">
                  {/* Horse head */}
                  <path d="M 35 50 Q 30 45 25 50 Q 25 60 35 65 Q 40 62 40 55 Z" />
                  {/* Horse body */}
                  <ellipse cx="50" cy="60" rx="18" ry="15" />
                  {/* Horse legs */}
                  <rect x="42" y="74" width="3" height="15" />
                  <rect x="56" y="74" width="3" height="15" />
                  {/* Rider body */}
                  <ellipse cx="48" cy="40" rx="6" ry="8" />
                  {/* Rider head */}
                  <circle cx="48" cy="28" r="4" />
                  {/* Rider arm */}
                  <line x1="42" y1="42" x2="35" y2="35" stroke="currentColor" strokeWidth="1.5" />
                </g>
              </svg>
            </div>
          </div>

          {/* Header */}
          <h1 className="text-4xl font-bold text-center text-white mb-2">aerolive</h1>

          {/* Contacts Section */}
          <div className="bg-white/5 border border-white/20 rounded-2xl p-4 mb-4 hover:bg-white/15 hover:border-white/40 transition-all duration-500 ease-out hover:shadow-lg">
            <h2 className="text-lg font-bold text-white mb-2">CONTACTS</h2>
            <p className="text-gray-300 text-sm">discord: aerolive/lualive</p>
          </div>

          {/* About Me Section */}
          <div className="bg-white/5 border border-white/20 rounded-2xl p-4 mb-4 hover:bg-white/15 hover:border-white/40 transition-all duration-500 ease-out hover:shadow-lg">
            <h2 className="text-lg font-bold text-white mb-3">ABOUT ME</h2>
            <div className="text-gray-300 text-sm space-y-1">
              <p>I'm 18 years old</p>
              <p>my birthday is 05.11</p>
              <p>im not racist</p>
              <p>i love puppies</p>
              <p>luau scripter</p>
              <p>i love talking w people</p>
              <p>i use paypal</p>
              <p>wave is good imo</p>
              <p className="text-blue-300 font-semibold">i love ultrakill</p>
            </div>
          </div>

          {/* Links Section */}
          <div className="bg-white/5 border border-white/20 rounded-2xl p-4 hover:bg-white/15 hover:border-white/40 transition-all duration-500 ease-out hover:shadow-lg">
            <h2 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
              LINKS
              <ExternalLink size={16} />
            </h2>
            <p className="text-gray-300 text-sm">No links right now</p>
          </div>

          {/* Modern note */}
          <p className="text-gray-400 text-xs mt-6 text-center italic">i hope u aint lurkin here for bad thengs</p>
        </div>
      </div>
    </div>
  );
}