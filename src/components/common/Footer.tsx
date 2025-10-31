// src/components/common/Footer.tsx

import Link from 'next/link';
import { Github, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Kolom Link: Tata Letak Responsif */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-8">
          
          {/* Kolom 1: Layanan */}
          <div>
            <h4 className="text-sm font-semibold text-gray-800 uppercase mb-4">Layanan</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/pricing" className="text-gray-600 hover:text-blue-600 transition">Harga</Link></li>
              <li><Link href="/features" className="text-gray-600 hover:text-blue-600 transition">Fitur</Link></li>
              <li><Link href="/faq" className="text-gray-600 hover:text-blue-600 transition">FAQ</Link></li>
            </ul>
          </div>

          {/* Kolom 2: Dukungan */}
          <div>
            <h4 className="text-sm font-semibold text-gray-800 uppercase mb-4">Dukungan</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/help" className="text-gray-600 hover:text-blue-600 transition">Pusat Bantuan</Link></li>
              <li><Link href="/contact" className="text-gray-600 hover:text-blue-600 transition">Hubungi Kami</Link></li>
              <li><Link href="/status" className="text-gray-600 hover:text-blue-600 transition">Status Server</Link></li>
            </ul>
          </div>

          {/* Kolom 3: Legal (Akan pindah ke baris baru di layar kecil) */}
          <div className="mt-6 sm:mt-0"> {/* Tambahkan margin top di mobile, hapus di sm+ */}
            <h4 className="text-sm font-semibold text-gray-800 uppercase mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/terms" className="text-gray-600 hover:text-blue-600 transition">Syarat & Ketentuan</Link></li>
              <li><Link href="/privacy" className="text-gray-600 hover:text-blue-600 transition">Kebijakan Privasi</Link></li>
            </ul>
          </div>

          {/* Kolom 4: Sosial Media */}
          <div className="mt-6 sm:mt-0">
            <h4 className="text-sm font-semibold text-gray-800 uppercase mb-4">Ikuti Kami</h4>
            <div className="flex space-x-4">
              <a href="#" aria-label="GitHub" className="text-gray-500 hover:text-gray-700 transition"><Github size={20} /></a>
              <a href="#" aria-label="Twitter" className="text-gray-500 hover:text-blue-400 transition"><Twitter size={20} /></a>
            </div>
          </div>
        </div>

        {/* Hak Cipta */}
        <div className="mt-8 pt-6 border-t border-gray-200 text-center">
          <p className="text-xs text-gray-500">
            &copy; {new Date().getFullYear()} QR Dynamic Pro. Hak Cipta Dilindungi.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;