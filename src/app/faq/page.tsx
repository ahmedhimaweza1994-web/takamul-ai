import Navbar from "@/components/Navbar";
import PageWrapper from "@/components/PageWrapper";
import FAQSectionMain from "@/components/homeMain/FAQSectionMain";
import FooterMain from "@/components/homeMain/FooterMain";

export default function FAQPage() {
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
                                    <h1 className="text-light mb-4">Frequently Asked Questions</h1>
                                    <p className="text-light text-opacity-70 fs-18 mb-0">
                                        Everything you need to know about Takamul AI platform and our marketplace. Can't find an answer? Feel free to contact our support.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Content Sections */}
                    <FAQSectionMain />

                    <FooterMain />
                </div>
            </div>
        </PageWrapper>
    );
}
