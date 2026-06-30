import React from 'react';
import Link from 'next/link';

export default function Page() {
  return (
    <div className="min-h-screen bg-[#F4F5F7] flex flex-col items-center justify-center p-6 font-sans">
      
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-sm border border-gray-100 p-10 md:p-16 text-center">
        
        {/* Illustration Placeholder 
          Hostinger typically uses clean vector illustrations here. 
          This is a placeholder SVG that fits the styling.
        */}
        <div className="flex justify-center mb-8">
          <svg 
            className="w-48 h-48 md:w-64 md:h-64" 
            viewBox="0 0 24 24" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Background circle with a light purple tint */}
            <circle cx="12" cy="12" r="10" fill="#F3F0FF" />
            {/* Stylized server / broken link icon in Hostinger's brand purple */}
            <path 
              d="M12 7V13" 
              stroke="#673DE6" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round" 
            />
            <path 
              d="M12 17.01L12.01 16.9989" 
              stroke="#673DE6" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round" 
            />
            <rect 
              x="5" y="4" width="14" height="16" rx="2" 
              stroke="#673DE6" 
              strokeWidth="1.5" 
            />
          </svg>
        </div>

        {/* Header */}
        <h1 className="text-5xl md:text-6xl font-black text-gray-900 mb-4 tracking-tight">
          404
        </h1>
        
        {/* Main Message */}
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
          Website not found
        </h2>
        
        {/* Hosting-specific sub-message */}
        <p className="text-gray-600 mb-10 max-w-md mx-auto leading-relaxed">
          The domain you are looking for is registered and hosted, but there is no website content uploaded yet. If you are the owner, please log in to your control panel to publish your site.
        </p>

        {/* Call to Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link 
            href="#" 
            className="w-full sm:w-auto px-8 py-3.5 bg-[#673DE6] hover:bg-[#5231B8] text-white font-semibold rounded-lg transition-colors duration-200 shadow-sm"
          >
            Go to Control Panel
          </Link>
          <Link 
            href="#" 
            className="w-full sm:w-auto px-8 py-3.5 bg-white hover:bg-gray-50 text-gray-700 font-semibold rounded-lg border border-gray-200 transition-colors duration-200"
          >
            Read Tutorials
          </Link>
        </div>

      </div>
      
      {/* Footer */}
      <div className="mt-12 text-sm text-gray-500 font-medium tracking-wide">
        <p>Hostinger International Ltd.</p>
      </div>

    </div>
  );
}