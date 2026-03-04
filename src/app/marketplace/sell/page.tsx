import Navbar from "@/components/Navbar";
import PageWrapper from "@/components/PageWrapper";
import FooterMain from "@/components/homeMain/FooterMain";

export default function SellAgentPage() {
    return (
        <PageWrapper theme="home-4" bodyClass="bg-black">
            <div id="smooth-wrapper">
                <div id="smooth-content">
                    <Navbar />

                    <div className="section-space-top section-space-y bg-black">
                        <div className="container">
                            <div className="row justify-content-center">
                                <div className="col-lg-8 text-center pt-5 mt-5 mb-8">
                                    <h1 className="text-light mb-4">Sell Your AI Agent</h1>
                                    <p className="text-light text-opacity-70 fs-18 mb-0">
                                        Monetize your AI expertise by listing your trained agents on the Takamul AI Marketplace. Reach thousands of users instantly.
                                    </p>
                                </div>
                                <div className="col-lg-8">
                                    <div className="p-4 p-md-8 bg-light bg-opacity-5 rounded-4 border border-light border-opacity-10">
                                        <h3 className="mb-6 text-light text-center">Agent Listing Details</h3>
                                        <form className="row g-4">
                                            <div className="col-12">
                                                <label className="form-label text-light">Agent Name</label>
                                                <input type="text" className="form-control bg-transparent border-light border-opacity-10 text-light focus-ring focus-ring-primary" placeholder="e.g. Expert SEO Writer" />
                                            </div>
                                            <div className="col-md-6">
                                                <label className="form-label text-light">Category</label>
                                                <select className="form-select bg-dark border-light border-opacity-10 text-light focus-ring focus-ring-primary">
                                                    <option>Select Category</option>
                                                    <option>Marketing</option>
                                                    <option>Sales</option>
                                                    <option>Development</option>
                                                    <option>Customer Support</option>
                                                    <option>Data Analysis</option>
                                                </select>
                                            </div>
                                            <div className="col-md-6">
                                                <label className="form-label text-light">Price (USD)</label>
                                                <input type="number" className="form-control bg-transparent border-light border-opacity-10 text-light focus-ring focus-ring-primary" placeholder="0.00" />
                                            </div>
                                            <div className="col-12">
                                                <label className="form-label text-light">Agent Description</label>
                                                <textarea className="form-control bg-transparent border-light border-opacity-10 text-light focus-ring focus-ring-primary" rows={5} placeholder="Describe what your agent does, its features, and ideal use cases..."></textarea>
                                            </div>
                                            <div className="col-12">
                                                <label className="form-label text-light">Agent Configuration JSON or System Prompt</label>
                                                <textarea className="form-control bg-transparent border-light border-opacity-10 text-light focus-ring focus-ring-primary" rows={6} placeholder="Paste your system instructions here..."></textarea>
                                            </div>
                                            <div className="col-12">
                                                <div className="form-check">
                                                    <input className="form-check-input bg-transparent border-light border-opacity-10" type="checkbox" id="termsCheck" />
                                                    <label className="form-check-label text-light text-opacity-70 fs-14" htmlFor="termsCheck">
                                                        I agree to the Takamul AI Marketplace <a href="#" className="text-primary hover-text-light text-decoration-underline">Terms and Conditions</a> and revenue sharing structure.
                                                    </label>
                                                </div>
                                            </div>
                                            <div className="col-12 pt-4">
                                                <button type="button" className="btn bg-gradient-1 border-0 text-light px-6 py-3 w-100"> Submit Agent for Review </button>
                                            </div>
                                        </form>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <FooterMain />
                </div>
            </div>
        </PageWrapper>
    );
}
