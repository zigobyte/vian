import React from 'react';

const images = [
    // Heavy images commented out for performance testing
    // "/assets/images/filmstrip_lite/a-professional-film-or-video-production-setup-2026-01-09-11-58-13-utc.jpg",
    // "/assets/images/filmstrip_lite/behind-the-scene-2026-01-08-07-45-40-utc.jpg",
    // "/assets/images/filmstrip_lite/black-dslr-camera-with-mounted-lens-on-a-dark-matt-2026-01-11-10-58-12-utc.jpg",
    // "/assets/images/filmstrip_lite/close-up-detail-photographic-camera-lens-close-up-2026-01-08-06-06-45-utc.jpg",
    // "/assets/images/filmstrip_lite/director-and-actor-on-the-set-of-the-film-2026-01-11-09-33-42-utc.jpg",
    // "/assets/images/filmstrip_lite/diversity-partner-teamwork-collaborate-team-meetin-2026-01-09-10-09-34-utc.jpg",
    // "/assets/images/filmstrip_lite/photography-gear-on-sale-2026-01-09-08-21-49-utc.jpg"

    // Lightweight photo placeholders (8KB) to avoid "letters" issue and maintain performance
    "/assets/images/camera-rental.jpg",
    "/assets/images/event-streaming.jpg",
    "/assets/images/camera-rental.jpg",
    "/assets/images/event-streaming.jpg",
    "/assets/images/camera-rental.jpg",
    "/assets/images/event-streaming.jpg",
    "/assets/images/camera-rental.jpg",
];

// Duplicate images to create seamless loop
const filmStripImages = [...images, ...images];

const FilmStrip = () => {
    return (
        <div className="film-strip-container">
            <div className="film-strip-track">
                {filmStripImages.map((src, index) => (
                    <div className="film-strip-item" key={index}>
                        <img src={src} alt={`Event ${index}`} />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default FilmStrip;
