import Navbar from "@/components/Navbar";
import PageWrapper from "@/components/PageWrapper";
import PricingSectionMain from "@/components/homeMain/PricingSectionMain";
import FAQSectionMain from "@/components/homeMain/FAQSectionMain";
import CTASectionMain from "@/components/homeMain/CTASectionMain";
import FooterMain from "@/components/homeMain/FooterMain";

export default function PricingPage() {
    return (
        <PageWrapper theme="home-4" bodyClass="bg-black">
            <div id="smooth-wrapper">
                <div id="smooth-content">
                    <Navbar />

                    {/* Inner Hero Section */}
                    <div className="section-space-top section-space-sm-bottom bg-black">
                        <div className="container">
                            <div className="row justify-content-center">
                                <div className="col-lg-8 text-center pt-5 mt-5">
                                    <h1 className="text-light mb-4">Simple, Transparent Pricing</h1>
                                    <p className="text-light text-opacity-70 fs-18 mb-0">
                                        Choose the perfect plan for you or your team. Unlock all Takamul AI features including Images, Videos, Code, and the Agents Marketplace.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Content Sections */}
                    <PricingSectionMain />

                    <div className="section-space-sm-bottom">
                        <FAQSectionMain />
                    </div>

                    <CTASectionMain />

                    <FooterMain />
                </div>
            </div>
        </PageWrapper>
    );
}
