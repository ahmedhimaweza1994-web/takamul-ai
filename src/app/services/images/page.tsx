import Navbar from "@/components/Navbar";
import PageWrapper from "@/components/PageWrapper";
import FeatureSectionMain from "@/components/homeMain/FeatureSectionMain";
import PortfolioGalleryMain from "@/components/homeMain/PortfolioGalleryMain";
import TestimonialSectionMain from "@/components/homeMain/TestimonialSectionMain";
import CTASectionMain from "@/components/homeMain/CTASectionMain";
import FooterMain from "@/components/homeMain/FooterMain";

export default function ImageGeneratorPage() {
    return (
        <PageWrapper theme="home-4" bodyClass="bg-black">
            <div id="smooth-wrapper">
                <div id="smooth-content">
                    <Navbar />

                    {/* Service Hero */}
                    <div className="section-space-top section-space-lg-bottom bg-black">
                        <div className="container">
                            <div className="row justify-content-center">
                                <div className="col-lg-10 text-center pt-5 mt-5">
                                    <h1 className="text-light mb-4">AI Image Generator</h1>
                                    <p className="text-light text-opacity-70 fs-18 mb-8">
                                        Type a text description and instantly create, enhance, or modify stunning, high-resolution visuals. Perfect for marketing, prototyping, and art design.
                                    </p>
                                    <div className="d-flex align-items-center border border-light border-opacity-10 bg-light bg-opacity-5 p-2 rounded-pill max-text-11 mx-auto">
                                        <input type="text" className="form-control bg-transparent border-0 placeholder::text-light text-light" placeholder="Describe the image you want to generate..." />
                                        <button type="button" className="btn bg-gradient-1 border-0 text-light rounded-pill flex-shrink-0"> Generate </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <FeatureSectionMain />

                    <PortfolioGalleryMain />

                    <TestimonialSectionMain />

                    <CTASectionMain />

                    <FooterMain />
                </div>
            </div>
        </PageWrapper>
    );
}
