// src/components/dashboard/QRDisplayCard.tsx

import React, { useCallback, useRef } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import { Copy, Download, Zap } from 'lucide-react';
import Image from 'next/image';

interface QRDisplayCardProps {
  generatedUrl: string; // URL Pendek (yang di-encode dalam QR)
  targetUrl: string;    // URL Tujuan (URL asli yang diinput user)
}


const QRDisplayCard: React.FC<QRDisplayCardProps> = ({ generatedUrl, targetUrl }) => {
  
  // Fungsi untuk mengunduh QR Code
  const downloadQRCode = () => {
    const canvas = document.getElementById('qr-canvas') as HTMLCanvasElement;
    if (canvas) {
      const pngUrl = canvas
        .toDataURL('image/png')
        .replace('image/png', 'image/octet-stream');
      
      const downloadLink = document.createElement('a');
      downloadLink.href = pngUrl;
      downloadLink.download = `dynamic-qr-${Date.now()}.png`;
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);
    }
  };

  if (!generatedUrl) {
    return (
      <div className="bg-white p-6 rounded-xl shadow-xl border border-dashed border-gray-300 h-full flex items-center justify-center">
        <div className="text-center text-gray-500 p-4">
          <Zap size={32} className="mx-auto text-blue-400 mb-3" />
          <p className="font-medium">QR Anda akan muncul di sini</p>
          <p className="text-sm mt-1">Isi formulir di sebelah kiri untuk memulai proses *Generate*.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-xl shadow-xl border border-blue-100 sticky top-10">
      <h2 className="text-2xl font-semibold mb-6 text-center text-blue-600">
        2. Hasil QR Dinamis
      </h2>
      
      <div className="flex flex-col items-center">
        {/* Tampilan QR Code */}
        <div className="p-4 border-4 border-blue-500 rounded-lg shadow-lg bg-white mb-6">
          <QRCodeCanvas
            id="qr-canvas" // ID untuk fungsi download
            value={generatedUrl} 
            size={220}
            level="H"
            includeMargin={false}
            className="mx-auto"
          />
        </div>
        
        {/* <p className="text-xs font-semibold text-gray-700">Link yang Di-encode (Short URL):</p>
        <p className="mt-1 mb-4 text-sm text-center text-blue-600 truncate w-full px-2">
          {generatedUrl}
        </p> */}

        {/* Tombol Aksi */}
        <div className="flex space-x-3 w-full">
          <button
            onClick={downloadQRCode}
            type="button"
            className="flex-1 flex items-center justify-center space-x-2 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition text-sm"
          >
            <Download size={16} />
            <span>Download</span>
          </button>
        </div>
        
        <p className="mt-4 pt-3 border-t text-xs text-gray-500 text-center">
            *QR ini mengarah ke **{targetUrl.substring(0, 30)}...** (Dapat diubah kapan saja).
        </p>
      </div>
    </div>
  );
};

export default QRDisplayCard;