import Navbar from "@/components/Navbar";
import PageWrapper from "@/components/PageWrapper";
import TickerBandMain from "@/components/homeMain/TickerBandMain";
import IntegrationToolsMain from "@/components/homeMain/IntegrationToolsMain";
import CTASectionMain from "@/components/homeMain/CTASectionMain";
import FooterMain from "@/components/homeMain/FooterMain";

export default function AutomationsPage() {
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
                                    <h1 className="text-light mb-4">AI Automations & Agents</h1>
                                    <p className="text-light text-opacity-70 fs-18 mb-0">
                                        Automate your daily workflows using intelligent AI Agents. Build custom integrations or deploy pre-trained agents from our marketplace across your entire tech stack.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <TickerBandMain />

                    <div className="section-space-y">
                        <div className="container">
                            <div className="row g-4">
                                <div className="col-md-6 col-lg-4">
                                    <div className="p-6 bg-light bg-opacity-5 rounded-4 border border-light border-opacity-10 h-100">
                                        <div className="bg-primary bg-opacity-10 text-primary p-3 rounded-circle d-inline-flex align-items-center justify-content-center mb-6" style={{ width: "64px", height: "64px" }}>
                                            <iconify-icon icon="solar:programming-bold-duotone" className="fs-32"></iconify-icon>
                                        </div>
                                        <h4 className="text-light mb-3">Custom Workflows</h4>
                                        <p className="text-light text-opacity-70 mb-0">Connect multiple tools together and train your agent to execute complex multi-step processes automatically.</p>
                                    </div>
                                </div>
                                <div className="col-md-6 col-lg-4">
                                    <div className="p-6 bg-light bg-opacity-5 rounded-4 border border-light border-opacity-10 h-100">
                                        <div className="bg-primary bg-opacity-10 text-primary p-3 rounded-circle d-inline-flex align-items-center justify-content-center mb-6" style={{ width: "64px", height: "64px" }}>
                                            <iconify-icon icon="solar:shop-bold-duotone" className="fs-32"></iconify-icon>
                                        </div>
                                        <h4 className="text-light mb-3">Agent Marketplace</h4>
                                        <p className="text-light text-opacity-70 mb-0">Browse hundreds of pre-built AI agents ready to be deployed. Find the perfect assistant for marketing, sales, or support.</p>
                                    </div>
                                </div>
                                <div className="col-md-6 col-lg-4">
                                    <div className="p-6 bg-light bg-opacity-5 rounded-4 border border-light border-opacity-10 h-100">
                                        <div className="bg-primary bg-opacity-10 text-primary p-3 rounded-circle d-inline-flex align-items-center justify-content-center mb-6" style={{ width: "64px", height: "64px" }}>
                                            <iconify-icon icon="solar:chart-square-bold-duotone" className="fs-32"></iconify-icon>
                                        </div>
                                        <h4 className="text-light mb-3">24/7 Execution</h4>
                                        <p className="text-light text-opacity-70 mb-0">Your agents run in the cloud constantly monitoring triggers and executing tasks without any manual intervention.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <IntegrationToolsMain />

                    <CTASectionMain />

                    <FooterMain />
                </div>
            </div>
        </PageWrapper>
    );
}
