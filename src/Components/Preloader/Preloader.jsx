import React, { useEffect, useState } from 'react';

const Preloader = () => {
    const [loading, setLoading] = useState(true);
    const [fadeOut, setFadeOut] = useState(false);

    useEffect(() => {
        const handleLoad = () => {
            setFadeOut(true);
            setTimeout(() => setLoading(false), 500); // Wait for fade out animation
        };

        // Fallback in case window.onload doesn't fire or takes too long
        const timeout = setTimeout(handleLoad, 800);

        if (document.readyState === 'complete') {
            handleLoad();
        } else {
            window.addEventListener('load', handleLoad);
        }

        return () => {
            window.removeEventListener('load', handleLoad);
            clearTimeout(timeout);
        };
    }, []);

    if (!loading) return null;

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: '#000', // Match theme
            zIndex: 9999,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            opacity: fadeOut ? 0 : 1,
            transition: 'opacity 0.5s ease-out',
            pointerEvents: loading ? 'all' : 'none',
        }}>
            <div className="spinner" style={{
                width: '50px',
                height: '50px',
                border: '3px solid rgba(255,255,255,0.3)',
                borderRadius: '50%',
                borderTopColor: '#e60000', // Brand red
                animation: 'spin 1s ease-in-out infinite',
            }}></div>
            <style>
                {`
                    @keyframes spin {
                        to { transform: rotate(360deg); }
                    }
                `}
            </style>
        </div>
    );
};

export default Preloader;
