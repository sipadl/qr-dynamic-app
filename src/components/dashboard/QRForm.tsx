// src/components/dashboard/QRForm.tsx

import React, { useState } from 'react';

interface QRFormProps {
  onSubmit: (data: { url: string, amount: string }) => void;
}

const QRForm: React.FC<QRFormProps> = ({ onSubmit }) => {
  const [urlInput, setUrlInput] = useState('00020101021226690021ID.CO.BANKMANDIRI.WWW01189360000801715147400211717151474030303URE51440014ID.CO.QRIS.WWW0215ID20253684978350303URE5204939953033605402205802ID5924KEMENHUB  SBY REGULER 056015Jakarta Selatan61051285062070703A016304C38E630446E4');
  const [amountInput, setAmountInput] = useState('0');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!urlInput.trim()) {
      setError('URL Tujuan tidak boleh kosong.');
      return;
    }
    setError('');
    
    // Kirim data ke fungsi handler di halaman utama
    onSubmit({ url: urlInput, amount: amountInput });
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow-2xl border border-gray-100">
      <h2 className="text-2xl font-semibold mb-6 text-gray-800">1. Masukkan Detail</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* Kolom Textarea: QR String (URL Tujuan Awal) */}
        <div>
          <label htmlFor="url" className="block text-sm font-medium text-gray-700 mb-2">
            URL Tujuan Awal <span className="text-red-500">*</span>
          </label>
          <textarea
            id="url"
            rows={3}
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            placeholder="Contoh: https://website-anda.com/promo-spesial"
            required
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition duration-150"
          />
          {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
          <p className="mt-1 text-xs text-gray-500">
            Ini adalah URL yang akan dimuat saat QR dipindai. Anda bisa mengubahnya nanti.
          </p>
        </div>

        {/* Kolom Input Number: Nominal (Opsional) */}
        <div>
          <label htmlFor="nominal" className="block text-sm font-medium text-gray-700 mb-2">
            Nominal Pembayaran (Opsional)
          </label>
          <div className="relative">
            <span className="absolute left-0 top-0 mt-3 ml-3 text-gray-500 font-semibold">Rp</span>
            <input
              id="nominal"
              type="number"
              value={amountInput}
              onChange={(e) => setAmountInput((e.target.value))}
              placeholder="0"
              className="w-full p-3 pl-10 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition duration-150"
            />
          </div>
        </div>
        
        <button
          type="submit"
          className="w-full py-3 px-4 bg-blue-600 text-white font-semibold rounded-lg shadow-lg hover:bg-blue-700 transition duration-200 disabled:bg-gray-400"
          disabled={!urlInput.trim()}
        >
          Generate Kode QR Dinamis
        </button>
      </form>
    </div>
  );
};

export default QRForm;