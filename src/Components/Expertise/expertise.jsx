import React from "react";
import AnimateOnScroll from "../Hooks/AnimateOnScroll";
import CounterOnScroll from "../Hooks/CounterOnScroll";

function ExpertiseSection() {

    return (
        <>
            <div className="section">
                <div className="hero-container">
                    <div className="d-flex flex-column flex-lg-row gspace-5">
                        <div className="expertise-img-layout">
                            <div className="image-container expertise-img">
                                <AnimateOnScroll animation="fadeInUp" speed="normal">
                                    <img
                                        src="/assets/images/videoimagenes/director-and-actor-on-the-set-of-the-film-2026-01-11-09-33-42-utc.jpg"
                                        alt="Producción Audiovisual"
                                        className="img-fluid"
                                    />
                                </AnimateOnScroll>
                                <div className="expertise-layout">
                                    <div className="d-flex flex-column">
                                        <div className="card-expertise-wrapper">
                                            <AnimateOnScroll animation="fadeInDown" speed="normal">
                                                <div className="card card-expertise">
                                                    <h4>¿Listo para producir tu próximo evento?</h4>
                                                    <p>Creamos una estrategia audiovisual a la medida de tus necesidades.</p>
                                                    <div className="d-flex align-items-center flex-row gspace-2 expertise-link">
                                                        <a href="./contact">Cotizar Ahora</a>
                                                        <i className="fa-solid fa-circle-arrow-right"></i>
                                                    </div>
                                                </div>
                                            </AnimateOnScroll>
                                        </div>
                                        <div className="expertise-spacer"></div>
                                    </div>
                                    <div className="expertise-spacer"></div>
                                </div>
                            </div>
                        </div>
                        <div className="expertise-title">
                            <AnimateOnScroll animation="fadeInRight" speed="normal">
                                <div className="sub-heading">
                                    <i className="fa-regular fa-circle-dot"></i>
                                    <span>Our Expertise</span>
                                </div>
                            </AnimateOnScroll>

                            <AnimateOnScroll animation="fadeInRight" speed="normal">
                                <h2 className="title-heading">
                                    Experiencia y Tecnología a tu Alcance
                                </h2>
                            </AnimateOnScroll>
                            <p>
                                En VIANtv combinamos tecnología de punta con un equipo de expertos para garantizar el éxito de tu producción, desde la captura hasta la transmisión.
                            </p>
                            <div className="d-flex flex-column flex-md-row gspace-2">
                                <div className="expertise-list">
                                    <h5>Nuestra Especialidad</h5>
                                    <ul className="check-list">
                                        <li><a href="./service">Arri, Red & Sony</a></li>
                                        <li><a href="./service">Iluminación Aputure</a></li>
                                        <li><a href="./service">Audio Sennheiser/Shure</a></li>
                                        <li><a href="./service">Streaming Multi-plataforma</a></li>
                                        <li><a href="./service">Circuitos Cerrados (CCTV)</a></li>
                                        <li><a href="./service">Personal Técnico Calificado</a></li>
                                    </ul>
                                </div>

                                <AnimateOnScroll animation="fadeInUp">
                                    <div className="card card-expertise card-expertise-counter animate-box">
                                        <div className="d-flex flex-row gspace-2 align-items-center">
                                            <div className="d-flex flex-row align-items-center">
                                                <CounterOnScroll
                                                    target={21}
                                                    suffix="+"
                                                    counterClassName="counter"
                                                    suffixClassName="counter-detail"
                                                />
                                            </div>
                                            <h6>Años de Experiencia en Producción Audiovisual</h6>
                                        </div>
                                        <p>
                                            Comprometidos con la calidad y la excelencia en cada proyecto que realizamos.
                                        </p>
                                    </div>
                                </AnimateOnScroll>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </>
    );
}

export default ExpertiseSection;