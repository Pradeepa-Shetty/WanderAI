import React from 'react';

function Header() {
  return (
    <header className="w-full flex items-center justify-between px-6 md:px-12 py-4 shadow-sm bg-white">
      {/* Logo with text */}
      <div className="flex items-center gap-3">
        <img
          src="/logo.svg"
          alt="WanderAI Logo"
          className="h-10 w-10 md:h-12 md:w-12 object-contain"
        />
        <h1 className="text-xl md:text-2xl font-bold text-gray-800">
          WanderAI
        </h1>
      </div>

      {/* Sign In button */}
      <button className="bg-black text-white px-4 md:px-6 py-2 rounded hover:bg-gray-800 transition-colors">
        Sign In
      </button>
    </header>
  );
}

export default Header;
