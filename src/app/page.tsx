'use client'; 
// Harus Client Component untuk handling form dan state

import React, { useState } from 'react';
import QRForm from '@/components/dashboard/QRForm';
import QRDisplayCard from '@/components/dashboard/QRDisplayCard';
import { QRProcessing } from '@/logic/QRProcessing';

export default function HomePage() {
  const [qrString, setQrString] = useState(''); // URL/String yang akan diinput pengguna
  const [nominal, setNominal] = useState('0');    // Nominal yang diinput
  const [generatedUrl, setGeneratedUrl] = useState(''); // URL unik dari server yang di-encode

  // Fungsi yang dipanggil saat form disubmit
  const handleGenerate = (data: { url: string, amount: string }) => {
    // Di aplikasi nyata:
    // 1. Panggil API untuk menyimpan data.
    // 2. API akan mengembalikan short URL unik (misal: "https://qrdynamic.app/q/XYZ789").
    
    const QRAfterProcess = QRProcessing(data.url, data.amount);
    
    setQrString(data.url);
    setNominal(data.amount);
    setGeneratedUrl(QRAfterProcess); // Set URL pendek yang akan di-encode
    
    // Di sini Anda bisa menambahkan logika notifikasi atau navigasi
  };

  return (
    <div className="container mx-auto p-6 lg:p-10">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* Kolom Kiri: Form Input */}
        <div className="lg:col-span-2">
          <QRForm onSubmit={handleGenerate} />
        </div>

        {/* Kolom Kanan: Tampilan QR Card */}
        <div className="lg:col-span-1">
          <QRDisplayCard 
            generatedUrl={generatedUrl} 
            targetUrl={qrString}
          />
        </div>
      </div>
    </div>
  );
}