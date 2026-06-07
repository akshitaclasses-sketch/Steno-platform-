import React, { useState, useRef } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';

/**
 * QR Payment Component
 * Handles QR code scanning for payment
 */
const QRPayment = () => {
  const [scanResult, setScanResult] = useState(null);
  const [isScanning, setIsScanning] = useState(false);
  const scannerRef = useRef(null);

  const handleScanSuccess = (decodedText, decodedResult) => {
    console.log('QR Code Data:', decodedText);
    setScanResult(decodedText);
    // Process payment based on QR data
    // Send to backend for payment processing
  };

  const handleScanError = (error) => {
    console.warn('QR Scan Error:', error);
  };

  const startScanning = () => {
    setIsScanning(true);
    const scanner = new Html5QrcodeScanner(
      'qr-reader',
      { fps: 10, qrbox: { width: 250, height: 250 } },
      false
    );

    scanner.render(handleScanSuccess, handleScanError);
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-4 text-center">QR Code Payment</h2>
      
      {!isScanning ? (
        <button
          onClick={startScanning}
          className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded"
        >
          Start QR Scan
        </button>
      ) : (
        <div id="qr-reader" className="mb-4"></div>
      )}

      {scanResult && (
        <div className="mt-4 p-4 bg-green-100 rounded">
          <p className="text-green-700 font-semibold">Payment Scanned Successfully!</p>
          <p className="text-sm mt-2">{scanResult}</p>
        </div>
      )}
    </div>
  );
};

export default QRPayment;
