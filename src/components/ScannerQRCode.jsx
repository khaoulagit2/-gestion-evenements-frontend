import { useEffect, useRef, useState } from 'react';
import { Html5Qrcode } from 'html5-qrcode';
import api from '../api/axios';

function ScannerQRCode() {
  const [resultat, setResultat] = useState('');
  const scannerRef = useRef(null);

  useEffect(() => {
    const scanner = new Html5Qrcode('reader');
    scannerRef.current = scanner;

    scanner.start(
      { facingMode: 'environment' },
      { fps: 10, qrbox: 250 },
      async (decodedText) => {
        setResultat('QR Code détecté : ' + decodedText);
        try {
          await api.post('/verifier-inscription', { code: decodedText });
        } catch (err) {
          console.error(err);
        }
      },
      (errorMessage) => {}
    );

    return () => {
      scanner.stop().catch(() => {});
    };
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-4 flex flex-col items-center">
      <h1 className="text-xl font-bold mb-4">Scanner un QR Code</h1>
      <div id="reader" className="w-full max-w-sm rounded-lg overflow-hidden shadow"></div>
      {resultat && <p className="mt-4 text-green-600 font-medium">{resultat}</p>}
    </div>
  );
}

export default ScannerQRCode;