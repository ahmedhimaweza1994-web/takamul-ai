import Navbar from "@/components/Navbar";
import PageWrapper from "@/components/PageWrapper";
import CTASectionMain from "@/components/homeMain/CTASectionMain";
import FooterMain from "@/components/homeMain/FooterMain";

export default function AgentDetailsPage({ params }: { params: { id: string } }) {
    return (
        <PageWrapper theme="home-4" bodyClass="bg-black">
            <div id="smooth-wrapper">
                <div id="smooth-content">
                    <Navbar />

                    <div className="section-space-top section-space-sm-bottom bg-black">
                        <div className="container">
                            <div className="row g-4 justify-content-between">
                                <div className="col-lg-7 pt-5 mt-5">
                                    <div className="d-inline-flex align-items-center gap-2 px-3 py-2 bg-primary bg-opacity-10 text-primary rounded-pill mb-4">
                                        <iconify-icon icon="solar:shop-bold-duotone" className="fs-18"></iconify-icon>
                                        <span className="fs-14 fw-medium">Marketing Category</span>
                                    </div>
                                    <h1 className="text-light mb-4 text-break">Expert SEO Article Writer Pro</h1>
                                    <p className="text-light text-opacity-70 fs-18 mb-6">
                                        Automatically generates fully optimized, long-form articles that rank on Google. Includes keyword research, H1-H3 structuring, and meta descriptions.
                                    </p>
                                    <div className="d-flex flex-wrap gap-4 mb-8">
                                        <div className="d-flex align-items-center gap-2 text-light text-opacity-70">
                                            <iconify-icon icon="solar:star-fall-bold-duotone" className="text-warning fs-20"></iconify-icon>
                                            <span className="fw-medium text-light">4.9/5</span> (124 reviews)
                                        </div>
                                        <div className="d-flex align-items-center gap-2 text-light text-opacity-70">
                                            <iconify-icon icon="solar:download-square-bold-duotone" className="fs-20"></iconify-icon>
                                            <span>3,400+ installs</span>
                                        </div>
                                        <div className="d-flex align-items-center gap-2 text-light text-opacity-70">
                                            <iconify-icon icon="solar:user-circle-bold-duotone" className="fs-20"></iconify-icon>
                                            <span>By TakamulCommunity</span>
                                        </div>
                                    </div>

                                    <h4 className="text-light mb-4">About this Agent</h4>
                                    <p className="text-light text-opacity-70 mb-4">
                                        This agent takes a single seed keyword and outputs a 2,000+ word article that is perfectly formatted for WordPress and Ghost blogs. It uses the latest GPT-4 SEO protocols and automatically finds semantic LSI keywords to sprinkle throughout the content.
                                    </p>
                                    <p className="text-light text-opacity-70 mb-6">
                                        What's included in the output:
                                    </p>
                                    <ul className="list-unstyled d-flex flex-column gap-3 mb-8">
                                        <li className="d-flex align-items-center gap-2 text-light text-opacity-70">
                                            <iconify-icon icon="solar:check-circle-bold" className="text-primary fs-20"></iconify-icon>
                                            Title and Meta Description
                                        </li>
                                        <li className="d-flex align-items-center gap-2 text-light text-opacity-70">
                                            <iconify-icon icon="solar:check-circle-bold" className="text-primary fs-20"></iconify-icon>
                                            Full HTML formatted body (H2, H3, bold text, lists)
                                        </li>
                                        <li className="d-flex align-items-center gap-2 text-light text-opacity-70">
                                            <iconify-icon icon="solar:check-circle-bold" className="text-primary fs-20"></iconify-icon>
                                            FAQ Schema Generation
                                        </li>
                                    </ul>
                                </div>

                                <div className="col-lg-4 pt-5 mt-5">
                                    <div className="p-6 bg-light bg-opacity-5 rounded-4 border border-light border-opacity-10 position-sticky" style={{ top: "120px" }}>
                                        <div className="d-flex align-items-end justify-content-between mb-6">
                                            <div>
                                                <span className="text-light text-opacity-50 text-decoration-line-through d-block mb-1">$49.00</span>
                                                <h2 className="text-light mb-0">$19.99<span className="fs-16 text-opacity-50 fw-normal">/month</span></h2>
                                            </div>
                                            <span className="badge bg-success bg-opacity-20 text-success rounded-pill px-3 py-2">Most Popular</span>
                                        </div>

                                        <button className="btn bg-gradient-1 border-0 text-light py-3 w-100 fw-medium mb-4 shadow-lg"> Deploy this Agent </button>
                                        <button className="btn btn-outline-light border-opacity-10 py-3 w-100 fw-medium"> View Live Demo </button>

                                        <hr className="border-light border-opacity-10 my-6" />

                                        <div className="d-flex flex-column gap-3">
                                            <div className="d-flex justify-content-between text-light text-opacity-70 fs-14">
                                                <span>Version</span>
                                                <span className="text-light">2.4.1</span>
                                            </div>
                                            <div className="d-flex justify-content-between text-light text-opacity-70 fs-14">
                                                <span>Last Updated</span>
                                                <span className="text-light">2 weeks ago</span>
                                            </div>
                                            <div className="d-flex justify-content-between text-light text-opacity-70 fs-14">
                                                <span>Base Model</span>
                                                <span className="text-light">GPT-4 Turbo</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <CTASectionMain />

                    <FooterMain />
                </div>
            </div>
        </PageWrapper>
    );
}
