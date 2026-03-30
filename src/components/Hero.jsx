import React, { useState, useEffect } from 'react';
import { useApp } from '../store/AppContext';

const Hero = () => {
    const { state, dispatch } = useApp();
    const [radius, setRadius] = useState(50);
    const [showPanel, setShowPanel] = useState(false);

    const t = (en, kn) => state.language === 'en' ? en : kn;

    const currentCity = state.cities?.find(c => c.slug === state.currentCity) || {
        name: 'Karnataka',
        overview: 'Discover the hidden gems of the Karunadu.',
        highlights: ['Culture', 'Heritage', 'Nature'],
        bestTime: 'Year-round'
    };

    return (
        <section id="hero">
            <div className="hero-video-wrap">
                <video autoPlay muted loop playsInline key={currentCity.name}>
                    <source src={`https://assets.mixkit.co/videos/preview/mixkit-forest-stream-in-the-sunlight-529-large.mp4`} type="video/mp4" />
                </video>
                <div className="hero-video-overlay"></div>
            </div>

            <div className="container hero-inner">
                <div className="hero-content">
                    <div className="hero-tag">
                        ✨ {t('Authentic Karnataka Experiences', 'ಅಪ್ಪಟ ಕರ್ನಾಟಕದ ಅನುಭವಗಳು')}
                    </div>
                    <h1 className="hero-title">
                        {t('Explore', 'ಅನ್ವೇಷಿಸಿ')} <span className="highlight">{t(currentCity.name, currentCity.name)}</span><br />
                        {t('Like a Local', 'ಸ್ಥಳೀಯರಂತೆ')}
                    </h1>
                    <p className="hero-desc">
                        {t(currentCity.overview, currentCity.overview)}
                    </p>

                    <div className="hero-ctas">
                        <a href="#discover-section" className="btn btn-primary">
                            🚀 {t('Start Exploring', 'ಅನ್ವೇಷಣೆ ಆರಂಭಿಸಿ')}
                        </a>
                        <a href="#map-section" className="btn btn-ghost">
                            🗺️ {t('View Map', 'ನಕ್ಷೆ ನೋಡಿ')}
                        </a>
                    </div>

                    <div className="hero-radius-wrap">
                        <label>{t('Search Radius', 'ಹುಡುಕಾಟದ ವ್ಯಾಪ್ತಿ')}:</label>
                        <input 
                            type="range" 
                            min="5" 
                            max="100" 
                            value={radius} 
                            onChange={(e) => setRadius(e.target.value)}
                            id="radius-slider" 
                        />
                        <span id="radius-val">{radius} km</span>
                    </div>

                    <div className="hero-stats">
                        <div className="stat-item">
                            <div className="hero-stat-num">500+</div>
                            <div className="hero-stat-label">{t('Verified Spots', 'ಪರಿಶೀಲಿಸಿದ ಸ್ಥಳಗಳು')}</div>
                        </div>
                        <div className="stat-item">
                            <div className="hero-stat-num">50k+</div>
                            <div className="hero-stat-label">{t('Happy Travelers', 'ಸಂತುಷ್ಟ ಪ್ರಯಾಣಿಕರು')}</div>
                        </div>
                    </div>
                </div>

                <button className="hero-know-more-btn" onClick={() => setShowPanel(!showPanel)}>
                    ℹ️ {t('Know More About', 'ಬಗ್ಗೆ ಇನ್ನಷ್ಟು ತಿಳಿಯಿರಿ')} {currentCity.name}
                </button>

                <div className={`location-summary-panel ${showPanel ? 'open' : ''}`}>
                    <h3 className="lsp-title">{currentCity.name}</h3>
                    <p className="lsp-subtitle">{t('Quick Overview', 'ತ್ವರಿತ ಅವಲೋಕನ')}</p>
                    <ul className="lsp-highlights">
                        {currentCity.highlights?.map((h, i) => <li key={i}>{h}</li>)}
                    </ul>
                    <div className="lsp-best-time">
                        🕒 {t('Best Time', 'ಅತ್ಯುತ್ತಮ ಸಮಯ')}: {currentCity.bestTime}
                    </div>
                    <button className="btn btn-xs btn-primary w-full" onClick={() => setShowPanel(false)}>
                        {t('Close', 'ಮುಚ್ಚಿ')}
                    </button>
                </div>
            </div>

            <div className="hero-search-wrap">
                <div className="hero-search">
                    <input type="text" placeholder={t('Search for "CTR Dosa" or "Hampi"...', '"CTR ದೋಸೆ" ಅಥವಾ "ಹಂಪಿ" ಎಂದು ಹುಡುಕಿ...')} />
                    <div className="divider"></div>
                    <select value={state.currentCity} onChange={(e) => dispatch({ type: 'SET_CITY', payload: e.target.value })}>
                        {state.cities?.map(c => <option key={c.slug} value={c.slug}>{c.name}</option>)}
                    </select>
                    <button className="btn btn-primary">{t('Search', 'ಹುಡುಗಿ')}</button>
                </div>
            </div>
        </section>
    );
};

export default Hero;
