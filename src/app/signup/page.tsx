import PageWrapper from "@/components/PageWrapper";

export default function SignUpPage() {
    return (
        <PageWrapper theme="home-4" bodyClass="bg-black">
            <div className="min-vh-100 d-flex bg-black">
                {/* Left Side - Visual/Branding (Hidden on small screens) */}
                <div className="d-none d-lg-flex col-lg-6 position-relative overflow-hidden align-items-center justify-content-center">
                    {/* Background Graphic/Image */}
                    <div className="position-absolute top-0 start-0 w-100 h-100 bg-gradient-1 opacity-25"></div>
                    <img src="/assets/img/shapes/glow-shape.png" alt="glow" className="position-absolute top-50 start-50 translate-middle w-100 h-100 object-fit-cover" style={{ mixBlendMode: 'screen', opacity: 0.8 }} />
                    <img src="/assets/img/feature-img-24.png" alt="illustration" className="position-relative z-1 img-fluid px-10" />

                    {/* Branding Overlay */}
                    <div className="position-absolute top-0 start-0 p-8 z-2">
                        <a className="logo text-decoration-none d-flex align-items-center gap-2" href="/">
                            <div className="bg-primary text-light d-flex align-items-center justify-content-center rounded" style={{ width: '40px', height: '40px' }}>
                                <iconify-icon icon="solar:widget-5-bold-duotone" className="fs-24"></iconify-icon>
                            </div>
                            <span className="fs-24 fw-bold text-light mb-0">Takamul<span className="text-primary ms-1">AI</span></span>
                        </a>
                    </div>

                    {/* Testimonial/Text Overlay */}
                    <div className="position-absolute bottom-0 start-0 p-8 w-100 z-2" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)' }}>
                        <h4 className="text-light fw-semibold mb-3">Join 10,000+ creators and developers</h4>
                        <div className="d-flex align-items-center gap-2 mb-4">
                            <ul className="list-unstyled d-flex m-0">
                                <li><img src="/assets/img/testimonial-1-img-1.png" alt="user" className="rounded-circle border border-2 border-black" style={{ width: '36px', height: '36px', marginLeft: '-0px' }} /></li>
                                <li><img src="/assets/img/testimonial-1-img-2.png" alt="user" className="rounded-circle border border-2 border-black" style={{ width: '36px', height: '36px', marginLeft: '-12px' }} /></li>
                                <li><img src="/assets/img/testimonial-1-img-3.png" alt="user" className="rounded-circle border border-2 border-black" style={{ width: '36px', height: '36px', marginLeft: '-12px' }} /></li>
                                <li><img src="/assets/img/testimonial-1-img-4.png" alt="user" className="rounded-circle border border-2 border-black" style={{ width: '36px', height: '36px', marginLeft: '-12px' }} /></li>
                            </ul>
                            <div className="d-flex text-warning fs-14">
                                <iconify-icon icon="solar:star-bold"></iconify-icon>
                                <iconify-icon icon="solar:star-bold"></iconify-icon>
                                <iconify-icon icon="solar:star-bold"></iconify-icon>
                                <iconify-icon icon="solar:star-bold"></iconify-icon>
                                <iconify-icon icon="solar:star-bold"></iconify-icon>
                            </div>
                            <span className="text-light text-opacity-70 fs-14 fw-medium">4.9/5 from reviews</span>
                        </div>
                    </div>
                </div>

                {/* Right Side - Login Form */}
                <div className="col-12 col-lg-6 d-flex flex-column">
                    <div className="flex-grow-1 d-flex align-items-center justify-content-center p-6 p-md-10">
                        <div className="w-100" style={{ maxWidth: '440px' }}>
                            {/* Mobile Logo (Visible only on small screens) */}
                            <a className="logo text-decoration-none d-flex d-lg-none align-items-center gap-2 mb-10 justify-content-center" href="/">
                                <div className="bg-primary text-light d-flex align-items-center justify-content-center rounded" style={{ width: '32px', height: '32px' }}>
                                    <iconify-icon icon="solar:widget-5-bold-duotone" className="fs-18"></iconify-icon>
                                </div>
                                <span className="fs-24 fw-bold text-light mb-0">Takamul<span className="text-primary ms-1">AI</span></span>
                            </a>

                            <div className="text-center text-lg-start mb-8">
                                <h2 className="text-light mb-2 fw-semibold fs-1">Create an account</h2>
                                <p className="text-light text-opacity-70 fs-16">Start building with Takamul AI today.</p>
                            </div>

                            <form className="d-flex flex-column gap-4">
                                <div className="d-flex flex-column gap-3">
                                    <button type="button" className="btn btn-outline-light border-opacity-10 py-3 w-100 d-flex align-items-center justify-content-center gap-2 hover-bg-light hover-bg-opacity-5 transition fw-medium fs-15">
                                        <iconify-icon icon="logos:google-icon" className="fs-20"></iconify-icon>
                                        Sign up with Google
                                    </button>
                                    <button type="button" className="btn btn-outline-light border-opacity-10 py-3 w-100 d-flex align-items-center justify-content-center gap-2 hover-bg-light hover-bg-opacity-5 transition fw-medium fs-15">
                                        <iconify-icon icon="mdi:github" className="fs-20"></iconify-icon>
                                        Sign up with GitHub
                                    </button>
                                </div>

                                <div className="position-relative d-flex align-items-center justify-content-center my-2">
                                    <hr className="border-light border-opacity-10 w-100 m-0" />
                                    <span className="position-absolute px-4 bg-black text-light text-opacity-50 fs-14 pb-1">Or sign up with email</span>
                                </div>

                                <div className="row g-4">
                                    <div className="col-sm-6">
                                        <label className="form-label text-light fw-medium mb-2">First Name</label>
                                        <div className="position-relative">
                                            <input type="text" className="form-control bg-light bg-opacity-5 border-light border-opacity-10 text-light focus-ring focus-ring-primary py-3 ps-10" placeholder="John" />
                                            <iconify-icon icon="solar:user-bold-duotone" className="position-absolute top-50 start-0 translate-middle-y ms-4 text-light text-opacity-50 fs-20"></iconify-icon>
                                        </div>
                                    </div>
                                    <div className="col-sm-6">
                                        <label className="form-label text-light fw-medium mb-2">Last Name</label>
                                        <div className="position-relative">
                                            <input type="text" className="form-control bg-light bg-opacity-5 border-light border-opacity-10 text-light focus-ring focus-ring-primary py-3 ps-10" placeholder="Doe" />
                                            <iconify-icon icon="solar:user-bold-duotone" className="position-absolute top-50 start-0 translate-middle-y ms-4 text-light text-opacity-50 fs-20"></iconify-icon>
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <label className="form-label text-light fw-medium mb-2">Email</label>
                                    <div className="position-relative">
                                        <input type="email" className="form-control bg-light bg-opacity-5 border-light border-opacity-10 text-light focus-ring focus-ring-primary py-3 ps-10" placeholder="Enter your email" />
                                        <iconify-icon icon="solar:letter-bold-duotone" className="position-absolute top-50 start-0 translate-middle-y ms-4 text-light text-opacity-50 fs-20"></iconify-icon>
                                    </div>
                                </div>

                                <div>
                                    <label className="form-label text-light fw-medium mb-2">Password</label>
                                    <div className="position-relative">
                                        <input type="password" className="form-control bg-light bg-opacity-5 border-light border-opacity-10 text-light focus-ring focus-ring-primary py-3 ps-10" placeholder="Create a password" />
                                        <iconify-icon icon="solar:lock-password-bold-duotone" className="position-absolute top-50 start-0 translate-middle-y ms-4 text-light text-opacity-50 fs-20"></iconify-icon>
                                    </div>
                                    <span className="fs-13 text-light text-opacity-50 mt-2 d-block">Must be at least 8 characters long</span>
                                </div>

                                <div className="form-check mt-1">
                                    <input className="form-check-input bg-transparent border-light border-opacity-25" type="checkbox" id="termsAgree" />
                                    <label className="form-check-label text-light text-opacity-70 fs-14 mt-1" htmlFor="termsAgree">
                                        I agree to the <a href="#" className="text-primary hover-text-light text-decoration-none transition fw-medium">Terms of Service</a> and <a href="#" className="text-primary hover-text-light text-decoration-none transition fw-medium">Privacy Policy</a>
                                    </label>
                                </div>

                                <button type="button" className="btn bg-gradient-1 border-0 text-light py-3 fw-semibold fs-16 mt-2 hover-bg-primary transition shadow-lg">Create Account</button>
                            </form>

                            <p className="text-center text-light text-opacity-70 mt-8 mb-0 fs-15">
                                Already have an account? <a href="/login" className="text-primary text-decoration-none fw-semibold hover-text-light transition ms-1">Log in</a>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </PageWrapper>
    );
}
