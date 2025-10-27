import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import UploadSection from './components/UploadSection';
import SamplesSection from './components/SamplesSection';

function App() {
    const [isProcessing, setIsProcessing] = useState(false);
    const [hasPaid, setHasPaid] = useState(false);

    useEffect(() => {
        const script = document.createElement('script');
        script.src = 'https://app.sandbox.midtrans.com/snap/snap.js';
        script.setAttribute('data-client-key', 'SB-Mid-client-YourClientKey');
        document.body.appendChild(script);
        
        return () => {
            document.body.removeChild(script);
        };
    }, []);

    const handlePaymentInitiate = async (amount, type) => {
        setIsProcessing(true);

        try {
            // Data transaksi langsung untuk Snap
            const transaction = {
                transaction_details: {
                    order_id: 'ORDER-' + Math.round((new Date()).getTime() / 1000),
                    gross_amount: 150000
                }
            };

            window.snap.pay(transaction.token, {
                onSuccess: function(result) {
                    setHasPaid(true);
                    alert('Pembayaran berhasil!');
                },
                onPending: function(result) {
                    alert('Menunggu pembayaran...');
                },
                onError: function(result) {
                    alert('Pembayaran gagal');
                },
                onClose: function() {
                    alert('Popup ditutup');
                }
            });
        } catch (error) {
            console.error('Payment error:', error);
            alert('Error pembayaran');
        } finally {
            setIsProcessing(false);
        }
    };

    return (
        <div className="App">
            <Header />
            <main>
                <UploadSection 
                    onPaymentInitiate={handlePaymentInitiate} 
                    hasPaid={hasPaid}
                />
                <SamplesSection 
                    onPaymentInitiate={handlePaymentInitiate}
                />
            </main>

            {isProcessing && (
                <div style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    background: 'rgba(0,0,0,0.5)',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    zIndex: 1000
                }}>
                    <div style={{
                        background: 'white',
                        padding: '2rem',
                        borderRadius: '8px',
                        textAlign: 'center'
                    }}>
                        <div className="loading-spinner"></div>
                        <p>Membuka pembayaran...</p>
                    </div>
                </div>
            )}

            <footer>
                <div className="container">
                    <p>&copy; 2024 SwapFace. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
}

export default App;