import Navbar from "@/components/Navbar";
import PageWrapper from "@/components/PageWrapper";
import CTASectionMain from "@/components/homeMain/CTASectionMain";
import FooterMain from "@/components/homeMain/FooterMain";

export default function ContactPage() {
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
                                    <h1 className="text-light mb-4">Get in Touch</h1>
                                    <p className="text-light text-opacity-70 fs-18 mb-0">
                                        Have questions about Takamul AI, need support, or want to discuss enterprise solutions? Our team is here to help.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form & Info */}
                    <div className="section-space-sm-bottom">
                        <div className="container">
                            <div className="row g-4 align-items-center">
                                <div className="col-lg-6">
                                    <div className="p-4 p-md-8 bg-light bg-opacity-5 rounded-4 border border-light border-opacity-10">
                                        <h3 className="mb-6 text-light">Send us a message</h3>
                                        <form className="row g-4">
                                            <div className="col-md-6">
                                                <input type="text" className="form-control bg-transparent border-light border-opacity-10 text-light focus-ring focus-ring-primary" placeholder="First Name" />
                                            </div>
                                            <div className="col-md-6">
                                                <input type="text" className="form-control bg-transparent border-light border-opacity-10 text-light focus-ring focus-ring-primary" placeholder="Last Name" />
                                            </div>
                                            <div className="col-12">
                                                <input type="email" className="form-control bg-transparent border-light border-opacity-10 text-light focus-ring focus-ring-primary" placeholder="Email Address" />
                                            </div>
                                            <div className="col-12">
                                                <select className="form-select bg-dark border-light border-opacity-10 text-light text-opacity-70 focus-ring focus-ring-primary">
                                                    <option>Select Subject</option>
                                                    <option>General Inquiry</option>
                                                    <option>Technical Support</option>
                                                    <option>Marketplace Selling</option>
                                                    <option>Enterprise Plan</option>
                                                </select>
                                            </div>
                                            <div className="col-12">
                                                <textarea className="form-control bg-transparent border-light border-opacity-10 text-light focus-ring focus-ring-primary" rows={5} placeholder="Your Message"></textarea>
                                            </div>
                                            <div className="col-12">
                                                <button type="button" className="btn bg-gradient-1 border-0 text-light px-6 py-3 w-100"> Send Message </button>
                                            </div>
                                        </form>
                                    </div>
                                </div>
                                <div className="col-lg-5 offset-lg-1">
                                    <div className="d-flex flex-column gap-6">
                                        <div className="d-flex align-items-start gap-4">
                                            <div className="bg-primary bg-opacity-10 text-primary p-3 rounded-circle d-flex align-items-center justify-content-center" style={{ width: "56px", height: "56px" }}>
                                                <iconify-icon icon="solar:letter-bold" className="fs-24"></iconify-icon>
                                            </div>
                                            <div>
                                                <h5 className="text-light mb-2">Email Us</h5>
                                                <p className="text-light text-opacity-70 mb-0"> support@takamulai.com </p>
                                                <p className="text-light text-opacity-70 mb-0"> sales@takamulai.com </p>
                                            </div>
                                        </div>
                                        <div className="d-flex align-items-start gap-4">
                                            <div className="bg-primary bg-opacity-10 text-primary p-3 rounded-circle d-flex align-items-center justify-content-center" style={{ width: "56px", height: "56px" }}>
                                                <iconify-icon icon="solar:phone-bold" className="fs-24"></iconify-icon>
                                            </div>
                                            <div>
                                                <h5 className="text-light mb-2">Call Us</h5>
                                                <p className="text-light text-opacity-70 mb-0"> +1 (555) 123-4567 </p>
                                                <p className="text-light text-opacity-70 mb-0"> Mon-Fri, 9am - 6pm EST </p>
                                            </div>
                                        </div>
                                        <div className="d-flex align-items-start gap-4">
                                            <div className="bg-primary bg-opacity-10 text-primary p-3 rounded-circle d-flex align-items-center justify-content-center" style={{ width: "56px", height: "56px" }}>
                                                <iconify-icon icon="solar:map-point-bold" className="fs-24"></iconify-icon>
                                            </div>
                                            <div>
                                                <h5 className="text-light mb-2">Headquarters</h5>
                                                <p className="text-light text-opacity-70 mb-0"> 123 Innovation Drive, </p>
                                                <p className="text-light text-opacity-70 mb-0"> Tech District, NY 10001 </p>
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
