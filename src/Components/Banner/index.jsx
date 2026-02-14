import React from "react";
import AnimateOnScroll from "../Hooks/AnimateOnScroll";

const FilmStrip = React.lazy(() => import("../FilmStrip/FilmStrip"));

function BannerHomeSection() {
    return (
        <div className="section-banner position-relative">
            <AnimateOnScroll animation="fadeInUp">
                <div className="banner-video-container keep-dark">
                    <div id="banner-video-background" style={{ backgroundImage: 'url("/assets/images/videoimagenes/professional-film-and-video-camera-on-the-set-sho-2026-01-09-14-05-05-utc.jpg")', backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
                    <div className="hero-overlay"></div>
                    <div className="hero-container position-relative">
                        {/* FilmStrip Positioned Here */}
                        <React.Suspense fallback={<div>Loading...</div>}>
                            <FilmStrip />
                        </React.Suspense>

                        <div className="d-flex flex-column align-items-end text-end gspace-2" style={{ paddingBottom: '280px', zIndex: 2, position: 'relative' }}>

                            <AnimateOnScroll animation="fadeInDown" speed="normal">
                                <div className="banner-logo-container" style={{ marginBottom: '20px' }}>
                                    <img src="/assets/logo/VIANsinrecortesfondo.png" alt="VIANtv" className="floating-logo" style={{ height: '15em' }} />
                                </div>
                            </AnimateOnScroll>
                            <AnimateOnScroll animation="fadeInLeft" speed="normal">
                                <h1 className="title-heading-banner">
                                    Tu evento merece calidad cinematográfica.
                                </h1>
                            </AnimateOnScroll>
                            <div className="banner-heading w-100 d-flex flex-column align-items-end">

                                <AnimateOnScroll animation="fadeInUp" speed="normal">
                                    <div className="banner-video-content order-lg-1 order-2 w-100 d-flex justify-content-end">
                                        <div className="d-flex flex-column flex-lg-row text-end align-items-center justify-content-end gspace-5">
                                            <p style={{ color: 'white', maxWidth: '600px' }}>
                                                Renta de equipo líder y producción audiovisual experta. Capturando momentos irrepetibles con tecnología de punta.
                                            </p>
                                        </div>
                                    </div>
                                </AnimateOnScroll>

                                <AnimateOnScroll animation="fadeInRight" speed="normal">
                                    <div className="banner-content order-lg-2 order-1 w-100 d-flex flex-column align-items-end">
                                        <p style={{ color: 'white', maxWidth: '600px' }}>
                                            En VIANtv ofrecemos soluciones integrales para eventos corporativos y sociales, desde la renta de cámaras 4K hasta la producción multicámara y streaming en vivo.
                                        </p>
                                        {/* Button moved to left (align-self-start) to avoid film strip overlap */}
                                        <div className="d-flex flex-md-row flex-column justify-content-start align-self-start gspace-3">
                                            <a href="./contact" className="btn btn-accent btn-solid-red">
                                                <div className="btn-title">
                                                    <span>Cotizar mi Evento</span>
                                                </div>
                                                <div className="icon-circle">
                                                    <i className="fa-solid fa-arrow-right"></i>
                                                </div>
                                            </a>
                                        </div>
                                    </div>
                                </AnimateOnScroll>
                            </div>
                        </div>
                    </div>
                </div>
            </AnimateOnScroll>
        </div>
    );
}

export default BannerHomeSection;