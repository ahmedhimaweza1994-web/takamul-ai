import Navbar from "@/components/Navbar";
import PageWrapper from "@/components/PageWrapper";
import AboutCardsMain from "@/components/homeMain/AboutCardsMain";
import TestimonialSectionMain from "@/components/homeMain/TestimonialSectionMain";
import CTASectionMain from "@/components/homeMain/CTASectionMain";
import FooterMain from "@/components/homeMain/FooterMain";

export default function AboutPage() {
    return (
        <PageWrapper theme="home-4" bodyClass="bg-black">
            <div id="smooth-wrapper">
                <div id="smooth-content">
                    <Navbar />

                    {/* Inner Hero Section */}
                    <div className="section-space-top section-space-lg-bottom bg-black">
                        <div className="container">
                            <div className="row justify-content-center">
                                <div className="col-lg-8 text-center pt-5 mt-5">
                                    <h1 className="text-light mb-4">Empowering Creativity with Artificial Intelligence</h1>
                                    <p className="text-light text-opacity-70 fs-18 mb-0">
                                        Takamul AI is a leading platform providing state-of-the-art tools for image, video, and code generation, alongside a vibrant marketplace for AI Agent automation.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Content Sections */}
                    <AboutCardsMain />

                    <TestimonialSectionMain />

                    <CTASectionMain />

                    <FooterMain />
                </div>
            </div>
        </PageWrapper>
    );
}
