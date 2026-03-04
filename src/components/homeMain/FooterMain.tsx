export default function FooterMain() {
    return (
        <>
            <div className="section-space-top footer-3">
                <div className="section-space-lg-y">
                    <div className="container">
                        <div className="row g-4 justify-content-xxl-between">
                            <div className="col-md-6 col-lg-4 col-xxl-3">
                                <div className="p-4 p-sm-6 p-md-8 bg-light bg-opacity-5 rounded-4">
                                    <h6 className="mb-2 fs-20 text-light">NewsLetter</h6>
                                    <p className="mb-6 fs-14 text-light text-opacity-60"> Subscribe now and stay up-to-date </p>
                                    <div className="d-flex align-items-center border border-light border-opacity-10 bg-light bg-opacity-5 p-2 rounded max-text-11">
                                        <input type="text" className="form-control form-control-sm bg-transparent border-0 placeholder::text-light text-light" placeholder="Enter your email" />
                                        <button type="button" className="btn btn-sm bg-gradient-1 border-0 text-light rounded-1 flex-shrink-0"> Generate </button>
                                    </div>
                                    <span className="d-block fs-12 text-light text-opacity-60 mt-3"> We don't spam your inbox </span>
                                </div>
                            </div>
                            <div className="col-lg-8">
                                <div className="row g-4 justify-content-xl-around">
                                    <div className="col-sm-6 col-md-3">
                                        <h6 className="fs-18 fw-semibold text-light">Services</h6>
                                        <ul className="list gap-2">
                                            <li>
                                                <a href="/services/images" className="link d-inline-block text-light text-opacity-70 hover:text-opacity-100 fw-medium fs-14"> AI Image Generator </a>
                                            </li>
                                            <li>
                                                <a href="/services/videos" className="link d-inline-block text-light text-opacity-70 hover:text-opacity-100 fw-medium fs-14"> AI Video Generator </a>
                                            </li>
                                            <li>
                                                <a href="/services/code" className="link d-inline-block text-light text-opacity-70 hover:text-opacity-100 fw-medium fs-14"> AI Code Generator </a>
                                            </li>
                                            <li>
                                                <a href="/services/automations" className="link d-inline-block text-light text-opacity-70 hover:text-opacity-100 fw-medium fs-14"> AI Automations </a>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="col-sm-6 col-md-3">
                                        <h6 className="fs-18 fw-semibold text-light">Company</h6>
                                        <ul className="list gap-2">
                                            <li>
                                                <a href="/about" className="link d-inline-block text-light text-opacity-70 hover:text-opacity-100 fw-medium fs-14"> About Us </a>
                                            </li>
                                            <li>
                                                <a href="/pricing" className="link d-inline-block text-light text-opacity-70 hover:text-opacity-100 fw-medium fs-14"> Pricing </a>
                                            </li>
                                            <li>
                                                <a href="/contact" className="link d-inline-block text-light text-opacity-70 hover:text-opacity-100 fw-medium fs-14"> Contact Us </a>
                                            </li>
                                            <li>
                                                <a href="/faq" className="link d-inline-block text-light text-opacity-70 hover:text-opacity-100 fw-medium fs-14"> FAQ </a>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="col-sm-6 col-md-3">
                                        <h6 className="fs-18 fw-semibold text-light">Marketplace</h6>
                                        <ul className="list gap-2">
                                            <li>
                                                <a href="/marketplace" className="link d-inline-block text-light text-opacity-70 hover:text-opacity-100 fw-medium fs-14"> Browse Agents </a>
                                            </li>
                                            <li>
                                                <a href="/marketplace/sell" className="link d-inline-block text-light text-opacity-70 hover:text-opacity-100 fw-medium fs-14"> Sell Your Agent </a>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="col-sm-6 col-md-3">
                                        <h6 className="fs-18 fw-semibold text-light">Getting Started</h6>
                                        <ul className="list gap-2">
                                            <li>
                                                <a href="/login" className="link d-inline-block text-light text-opacity-70 hover:text-opacity-100 fw-medium fs-14"> Login </a>
                                            </li>
                                            <li>
                                                <a href="/signup" className="link d-inline-block text-light text-opacity-70 hover:text-opacity-100 fw-medium fs-14"> Sign Up </a>
                                            </li>
                                            <li>
                                                <a href="/terms" className="link d-inline-block text-light text-opacity-70 hover:text-opacity-100 fw-medium fs-14"> Terms of Service </a>
                                            </li>
                                            <li>
                                                <a href="/privacy" className="link d-inline-block text-light text-opacity-70 hover:text-opacity-100 fw-medium fs-14"> Privacy Policy </a>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="container">
                    <div className="row">
                        <div className="col-12">
                            <div className="section-space-xsm-y border-top border-light border-opacity-10">
                                <div className="row g-4 align-items-center">
                                    <div className="col-md-5">
                                        <p className="mb-0 fs-14 text-light text-opacity-60 text-center text-md-start"> &copy; 2025 Takamul AI, All Rights Reserved. </p>
                                    </div>
                                    <div className="col-md-2">
                                        <div className="text-center">
                                            <a className="logo text-decoration-none d-flex align-items-center justify-content-center justify-content-md-start gap-2" href="/">
                                                <div className="bg-primary text-light d-flex align-items-center justify-content-center rounded" style={{ width: '36px', height: '36px' }}>
                                                    <iconify-icon icon="solar:widget-5-bold-duotone" className="fs-20"></iconify-icon>
                                                </div>
                                                <span className="fs-24 fw-bold text-light mb-0">Takamul<span className="text-primary ms-1">AI</span></span>
                                            </a>
                                        </div>
                                    </div>
                                    <div className="col-md-5">
                                        <ul className="list list-row gap-3 flex-wrap justify-content-center justify-content-md-end align-items-center">
                                            <li>
                                                <button type="button" className="btn btn-icon btn-dark-emphasis rounded-circle">
                                                    <iconify-icon icon="mdi:twitter"></iconify-icon>
                                                </button>
                                            </li>
                                            <li>
                                                <button type="button" className="btn btn-icon btn-dark-emphasis rounded-circle">
                                                    <iconify-icon icon="ic:baseline-facebook"></iconify-icon>
                                                </button>
                                            </li>
                                            <li>
                                                <button type="button" className="btn btn-icon btn-dark-emphasis rounded-circle">
                                                    <iconify-icon icon="akar-icons:linkedin-fill"></iconify-icon>
                                                </button>
                                            </li>
                                            <li>
                                                <button type="button" className="btn btn-icon btn-dark-emphasis rounded-circle">
                                                    <iconify-icon icon="hugeicons:instagram"></iconify-icon>
                                                </button>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
