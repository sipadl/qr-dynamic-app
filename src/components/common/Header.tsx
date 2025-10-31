'use client'; 
import React, { useState } from 'react';
import Link from 'next/link';
import { QrCode, User, Menu, X } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isAuthenticated = true; // SIMULASI status login

  const navItems = [
    { name: 'Dashboard', href: '/dashboard' },
    { name: 'Harga', href: '/pricing' },
    { name: 'Bantuan', href: '/help' },
  ];

  return (
    <header className="bg-white shadow-md sticky top-0 z-20 border-b border-gray-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-16 flex justify-between items-center">
        
        {/* Logo/Nama Aplikasi */}
        <div className="flex items-center">
          <QrCode className="text-blue-600 mr-2" size={24} />
          <Link href="/" className="text-xl font-bold text-gray-900 hover:text-blue-600 transition">
            QR Converter
          </Link>
        </div>

        {/* Navigasi Desktop */}
        <nav className="hidden md:flex space-x-6 items-center">
          {navItems.map((item) => (
            <Link 
              key={item.name} 
              href={item.href} 
              className="text-gray-600 hover:text-blue-600 font-medium transition duration-150"
            >
              {item.name}
            </Link>
          ))}
          
          {/* Status Pengguna/Aksi Desktop */}
          {isAuthenticated ? (
            <Link href="/profile" className="ml-4 flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition">
              <User size={20} />
              <span>Akun Saya</span>
            </Link>
          ) : (
            <div className="space-x-4 ml-4">
              <Link href="/login" className="text-gray-600 hover:text-blue-600 font-medium">Login</Link>
              <Link href="/register" className="py-2 px-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition">Daftar</Link>
            </div>
          )}
        </nav>

        {/* Tombol Menu Mobile (Hamburger) */}
        <div className="md:hidden flex items-center">
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)} 
            className="text-gray-600 hover:text-blue-600 p-2"
            aria-expanded={isMenuOpen}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* --- Menu Dropdown Mobile --- */}
      <div 
        className={`md:hidden absolute w-full bg-white shadow-xl transition-all duration-300 ease-in-out ${
          isMenuOpen ? 'max-h-96 opacity-100 py-2' : 'max-h-0 opacity-0 overflow-hidden'
        }`}
      >
        <div className="flex flex-col space-y-2 px-4 pb-4 pt-1 border-t border-gray-100">
          {navItems.map((item) => (
            <Link 
              key={item.name} 
              href={item.href} 
              onClick={() => setIsMenuOpen(false)}
              className="block py-2 text-gray-700 hover:bg-gray-100 rounded-md font-medium"
            >
              {item.name}
            </Link>
          ))}
          
          <hr className="my-2 border-gray-100" />

          {/* Aksi Pengguna Mobile */}
          {isAuthenticated ? (
            <Link href="/profile" className="flex items-center py-2 text-gray-700 hover:bg-gray-100 rounded-md font-medium">
              <User size={20} className="mr-2" /> Akun Saya
            </Link>
          ) : (
            <>
              <Link href="/login" className="block py-2 text-gray-700 hover:bg-gray-100 rounded-md font-medium">Login</Link>
              <Link href="/register" className="block py-2 text-white text-center bg-blue-600 rounded-lg font-semibold hover:bg-blue-700">Daftar</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;