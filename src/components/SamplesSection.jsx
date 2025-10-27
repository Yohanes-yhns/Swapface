import React from 'react';

const SamplesSection = ({ onPaymentInitiate }) => {
    const sampleVideos = [
        { id: 1, title: "Sample Video 1", thumbnail: "https://via.placeholder.com/300x169?text=Sample+1" },
        { id: 2, title: "Sample Video 2", thumbnail: "https://via.placeholder.com/300x169?text=Sample+2" },
        { id: 3, title: "Sample Video 3", thumbnail: "https://via.placeholder.com/300x169?text=Sample+3" },
        { id: 4, title: "Sample Video 4", thumbnail: "https://via.placeholder.com/300x169?text=Sample+4" },
        { id: 5, title: "Sample Video 5", thumbnail: "https://via.placeholder.com/300x169?text=Sample+5" }
    ];

    const handleGetPremium = () => {
        onPaymentInitiate(150000, 'premium');
    };

    return (
        <section id="samples" className="section">
            <div className="container">
                <h2 className="section-title">Watch Video</h2>
                
                <div className="samples-grid">
                    {sampleVideos.map(video => (
                        <div key={video.id} className="sample-item">
                            <div className="video-thumbnail">
                                <img src={video.thumbnail} alt={video.title} />
                            </div>
                            <h3>{video.title}</h3>
                            <button 
                                className="btn-watch-sample"
                                onClick={handleGetPremium}
                            >
                                Get Premium Full Access
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SamplesSection;