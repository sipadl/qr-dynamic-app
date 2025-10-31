export const QRProcessing = (qrstring: string, amount: string): string => {
    // 1. PARSE: Ubah string QRIS menjadi Object TLV
    const qrJson = parseQrisString(qrstring);

    // Pastikan nominal baru adalah string yang hanya berisi angka
    const cleanAmount = amount.replace(/[^0-9]/g, ''); 

    // 2. MODIFY: Ganti Tag 54 (Nominal Transaksi)
    if (!qrJson['54']) {
        // Handle case jika Tag 54 tidak ada (sangat jarang di QRIS valid)
        console.error("Error: Tag 54 (Nominal) tidak ditemukan dalam string QRIS.");
        return qrstring; // Kembalikan string awal atau lempar error
    }

    // Ubah Value Tag 54
    qrJson['54'].value = cleanAmount; 
    
    // Perbarui Length Tag 54 sesuai panjang string nominal baru
    qrJson['54'].length = cleanAmount.length;

    // 3. SERIALIZE & CRC: Bangun string QRIS baru dengan CRC yang dihitung ulang
    const newQrisString = buildNewQrisString(qrJson);
    
    // Kembalikan string QRIS baru
    return newQrisString;
}

// --- Tipe Data ---
interface QrisTag {
    tag: string;
    length: number;
    value: string | Record<string, string>;
  }
  
  // --- FUNGSI 1: PARSING (STRING -> OBJECT) ---
  export const parseQrisString = (qrisString: string): Record<string, QrisTag> => {
    const result: Record<string, QrisTag> = {};
    let cursor = 0;
  
    // Fungsi internal untuk memparsing sub-field (Tag 26, 62, 51)
    const parseSubFields = (subString: string): Record<string, string> => {
      const subResult: Record<string, string> = {};
      let subCursor = 0;
      while (subCursor < subString.length) {
        const subTag = subString.substring(subCursor, subCursor + 2);
        subCursor += 2;
        const subLength = parseInt(subString.substring(subCursor, subCursor + 2), 10);
        subCursor += 2;
        const subValue = subString.substring(subCursor, subCursor + subLength);
        subCursor += subLength;
        subResult[subTag] = subValue;
      }
      return subResult;
    };
  
    while (cursor < qrisString.length) {
      const tag = qrisString.substring(cursor, cursor + 2);
      cursor += 2;
  
      const lengthStr = qrisString.substring(cursor, cursor + 2);
      const length = parseInt(lengthStr, 10);
      cursor += 2;
  
      const value = qrisString.substring(cursor, cursor + length);
      cursor += length;
      
      let finalValue: string | Record<string, string> = value;
      if (['26', '51', '62'].includes(tag)) {
        finalValue = parseSubFields(value);
      }
  
      result[tag] = { tag, length, value: finalValue };
    }
  
    return result;
  };
  
  
  // --- FUNGSI 2: SERIALISASI (OBJECT -> STRING) ---
  // Mengubah objek kembali menjadi string TLV, termasuk sub-field
  const serializeValue = (tagData: QrisTag): string => {
      let valueStr = '';
      
      // Jika value adalah objek (sub-field), serialize sub-field tersebut
      if (typeof tagData.value === 'object') {
          for (const subTag in tagData.value) {
              const subValue = tagData.value[subTag];
              // Format: SubTag (2) + SubLength (2) + SubValue (Length)
              valueStr += subTag;
              valueStr += subValue.length.toString().padStart(2, '0');
              valueStr += subValue;
          }
      } else {
          valueStr = tagData.value;
      }
      
      // Hitung panjang string value yang sudah diserialisasi
      const finalLength = valueStr.length.toString().padStart(2, '0');
      
      // Format: Tag (2) + Length (2) + Value (Length)
      return tagData.tag + finalLength + valueStr;
  };
  
  
  // --- FUNGSI 3: MENGHITUNG ULANG CRC (Cyclic Redundancy Check) ---
  // Diperlukan untuk validasi QRIS baru
  const recalculateCRC = (data: string): string => {
      // Implementasi CRC-16-CCITT (Standar ISO 14443)
      let crc = 0xFFFF;
      const polynomial = 0x1021;
      
      for (let i = 0; i < data.length; i++) {
          let charCode = data.charCodeAt(i);
          if (charCode > 255) charCode = 63; // Karakter non-ASCII diganti '?'
          
          crc ^= (charCode << 8);
          for (let j = 0; j < 8; j++) {
              if (crc & 0x8000) {
                  crc = (crc << 1) ^ polynomial;
              } else {
                  crc <<= 1;
              }
          }
      }
      
      // Pastikan hasil 4 digit Hex
      return (crc & 0xFFFF).toString(16).toUpperCase().padStart(4, '0');
  };
  
  /**
   * Mengambil objek data QRIS, menggabungkannya kembali menjadi string QRIS
   * baru, dan menghitung ulang CRC.
   */
  export const buildNewQrisString = (parsedData: Record<string, QrisTag>): string => {
      let baseString = '';
      
      // Urutkan keys secara numerik untuk memastikan urutan TLV yang benar (00, 01, 26, 52, dll.)
      const sortedKeys = Object.keys(parsedData).sort((a, b) => parseInt(a, 10) - parseInt(b, 10));
  
      // 1. Gabungkan semua tag KECUALI Tag 63 (CRC)
      for (const tag of sortedKeys) {
          if (tag !== '63') {
              baseString += serializeValue(parsedData[tag]);
          }
      }
      
      // 2. Tambahkan Tag 63 (CRC) tanpa Value/Length
      // Format CRC Tag: '6304' (Tag + Length 4)
      const crcBase = baseString + '6304'; 
      
      // 3. Hitung CRC dari string dasar + '6304'
      const newCrcValue = recalculateCRC(crcBase);
      
      // 4. Gabungkan String Akhir
      const finalQrisString = baseString + '6304' + newCrcValue;
  
      return finalQrisString;
  };