import React, { useState, useRef } from 'react';

const UploadSection = ({ onPaymentInitiate, hasPaid = false }) => {
    const [uploadedFiles, setUploadedFiles] = useState({
        video: null,
        photo: null
    });

    const videoFileRef = useRef(null);
    const photoFileRef = useRef(null);

    const handleVideoUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            setUploadedFiles(prev => ({ ...prev, video: file }));
        }
    };

    const handlePhotoUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            setUploadedFiles(prev => ({ ...prev, photo: file }));
        }
    };

    const handleGetPremium = () => {
        onPaymentInitiate(150000, 'premium');
    };

    const handleUploadBoxClick = (type) => {
        if (!hasPaid) {
            handleGetPremium();
            return;
        }
        
        if (type === 'video') {
            videoFileRef.current?.click();
        } else {
            photoFileRef.current?.click();
        }
    };

    return (
        <section id="upload" className="section">
            <div className="container">
                <h2 className="section-title">Create your own videos</h2>
                
                <div className="upload-container">
                    <div 
                        className={`upload-box ${!hasPaid ? 'disabled' : ''}`}
                        onClick={() => handleUploadBoxClick('video')}
                    >
                        <div className="upload-icon">
                            {!hasPaid ? '🔒' : '📹'}
                        </div>
                        <h3>Upload Video</h3>
                        <input 
                            ref={videoFileRef}
                            type="file" 
                            onChange={handleVideoUpload}
                            accept="video/*" 
                            hidden 
                            disabled={!hasPaid}
                        />
                        <button 
                            className="upload-btn"
                            onClick={(e) => {
                                e.stopPropagation();
                                if (!hasPaid) {
                                    handleGetPremium();
                                } else {
                                    videoFileRef.current?.click();
                                }
                            }}
                        >
                            {!hasPaid ? 'Get Premium' : 'Choose Video'}
                        </button>
                    </div>
                    
                    <div 
                        className={`upload-box ${!hasPaid ? 'disabled' : ''}`}
                        onClick={() => handleUploadBoxClick('photo')}
                    >
                        <div className="upload-icon">
                            {!hasPaid ? '🔒' : '📷'}
                        </div>
                        <h3>Upload Photo</h3>
                        <input 
                            ref={photoFileRef}
                            type="file" 
                            onChange={handlePhotoUpload}
                            accept="image/*" 
                            hidden 
                            disabled={!hasPaid}
                        />
                        <button 
                            className="upload-btn"
                            onClick={(e) => {
                                e.stopPropagation();
                                if (!hasPaid) {
                                    handleGetPremium();
                                } else {
                                    photoFileRef.current?.click();
                                }
                            }}
                        >
                            {!hasPaid ? 'Get Premium' : 'Choose Foto'}
                        </button>
                    </div>
                </div>

                {/* Tombol Generate Image dan Video */}
                <div style={{ textAlign: 'center', marginTop: '2rem' }}>
                    <button 
                        className="generate-btn"
                        onClick={handleGetPremium}
                    >
                        Generate Image and Video
                    </button>
                </div>
            </div>
        </section>
    );
};

export default UploadSection;