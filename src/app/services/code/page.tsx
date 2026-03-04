import Navbar from "@/components/Navbar";
import PageWrapper from "@/components/PageWrapper";
import CodePreviewMain from "@/components/homeMain/CodePreviewMain";
import IntegrationToolsMain from "@/components/homeMain/IntegrationToolsMain";
import CTASectionMain from "@/components/homeMain/CTASectionMain";
import FooterMain from "@/components/homeMain/FooterMain";

export default function CodeGeneratorPage() {
    return (
        <PageWrapper theme="home-4" bodyClass="bg-black">
            <div id="smooth-wrapper">
                <div id="smooth-content">
                    <Navbar />

                    {/* Service Hero */}
                    <div className="section-space-top section-space-sm-bottom bg-black">
                        <div className="container">
                            <div className="row justify-content-center">
                                <div className="col-lg-8 text-center pt-5 mt-5">
                                    <h1 className="text-light mb-4">AI Code Generator</h1>
                                    <p className="text-light text-opacity-70 fs-18 mb-0">
                                        Accelerate your development workflow. Generate clean, optimized, and bug-free code across multiple languages with just a prompt.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="section-space-sm-bottom">
                        <CodePreviewMain />
                    </div>

                    <IntegrationToolsMain />

                    <CTASectionMain />

                    <FooterMain />
                </div>
            </div>
        </PageWrapper>
    );
}
