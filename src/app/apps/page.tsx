import React from 'react';
import Navbar from "@/components/Navbar";
import PageWrapper from "@/components/PageWrapper";
import CTASectionMain from "@/components/homeMain/CTASectionMain";
import FooterMain from "@/components/homeMain/FooterMain";
import { appsDataByCategory } from "@/data/apps";

export default function AppsGalleryPage() {
    return (
        <PageWrapper theme="home-4" bodyClass="bg-black">
            <div id="smooth-wrapper">
                <div id="smooth-content">
                    <Navbar />

                    <div className="section-space-top section-space-sm-bottom bg-black">
                        <div className="container">
                            <div className="row justify-content-center">
                                <div className="col-lg-10 text-center pt-5 mt-5">
                                    <h1 className="text-light mb-4">Takamul AI Apps Gallery</h1>
                                    <p className="text-light text-opacity-70 fs-18 mb-8 max-text-10 mx-auto">
                                        One-click AI effects that transform any content into professional ads, viral trends, or artistic masterpieces. Explore our collection of premium apps.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="section-space-y section-space-sm-bottom bg-black pt-0">
                        <div className="container-fluid overflow-hidden px-4 px-md-8">

                            {appsDataByCategory.map((categoryGroup, index) => (
                                <div key={index} className="mb-14">
                                    <div className="d-flex align-items-center mb-8 px-2">
                                        <h2 className="text-light mb-0 fs-3">{categoryGroup.category}</h2>
                                        <div className="flex-grow-1 ms-6 border-top border-light border-opacity-10"></div>
                                    </div>

                                    <div className="swiper apps-gallery-slider pb-4">
                                        <div className="swiper-wrapper">
                                            {categoryGroup.apps.map((app, appIndex) => {
                                                // Fallback order: video -> poster -> local fallback
                                                const mediaUrl = app.videoUrl || app.posterUrl || app.imageUrl || "/assets/img/shapes/demo-img-4.png";
                                                const isVideo = mediaUrl.endsWith('.mp4');

                                                return (
                                                    <div key={appIndex} className="swiper-slide h-auto">
                                                        <a href={app.href} target="_blank" rel="noopener noreferrer" className="card border-0 bg-light bg-opacity-5 rounded-4 overflow-hidden d-flex flex-column text-decoration-none transition hover:bg-opacity-10 w-100 h-100 group">
                                                            <div className="position-relative w-100" style={{ paddingBottom: '133%' }}>  {/* Aspect ratio ~3:4 for mobile portraits */}
                                                                {isVideo ? (
                                                                    <video
                                                                        src={mediaUrl}
                                                                        autoPlay
                                                                        muted
                                                                        loop
                                                                        playsInline
                                                                        className="position-absolute top-0 start-0 w-100 h-100 object-fit-cover"
                                                                    />
                                                                ) : (
                                                                    <img
                                                                        src={mediaUrl}
                                                                        alt={app.title}
                                                                        className="position-absolute top-0 start-0 w-100 h-100 object-fit-cover"
                                                                        loading="lazy"
                                                                    />
                                                                )}
                                                            </div>
                                                            <div className="p-4 flex-grow-1 d-flex flex-column border-top border-light border-opacity-10">
                                                                <h4 className="text-light fs-18 mb-2 fw-semibold">{app.title}</h4>
                                                                {app.description && (
                                                                    <p className="text-light text-opacity-70 fs-14 mb-0 flex-grow-1">
                                                                        {app.description}
                                                                    </p>
                                                                )}
                                                            </div>
                                                        </a>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>
                                </div>
                            ))}

                        </div>
                    </div>

                    <CTASectionMain />

                    <FooterMain />
                </div>
            </div>
        </PageWrapper>
    );
}
