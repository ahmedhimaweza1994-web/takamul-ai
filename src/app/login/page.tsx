import PageWrapper from "@/components/PageWrapper";

export default function LoginPage() {
    return (
        <PageWrapper theme="home-4" bodyClass="bg-black">
            <div className="min-vh-100 d-flex bg-black">
                {/* Left Side - Visual/Branding (Hidden on small screens) */}
                <div className="d-none d-lg-flex col-lg-6 position-relative overflow-hidden align-items-center justify-content-center">
                    {/* Background Graphic/Image */}
                    <div className="position-absolute top-0 start-0 w-100 h-100 bg-gradient-1 opacity-25"></div>
                    <img src="/assets/img/shapes/glow-shape.png" alt="glow" className="position-absolute top-50 start-50 translate-middle w-100 h-100 object-fit-cover" style={{ mixBlendMode: 'screen', opacity: 0.8 }} />
                    <img src="/assets/img/feature-img-22.png" alt="illustration" className="position-relative z-1 img-fluid px-10" />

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
                        <p className="fs-24 text-light fw-medium mb-4">"Takamul AI has completely transformed our workflow. We generate assets 10x faster."</p>
                        <div className="d-flex align-items-center gap-3">
                            <img src="/assets/img/testimonial-1-img-1.png" alt="user" className="rounded-circle" style={{ width: '48px', height: '48px' }} />
                            <div>
                                <h6 className="text-light mb-0 fs-16">Sarah Jenkins</h6>
                                <span className="text-light text-opacity-70 fs-14">Creative Director, TechCorp</span>
                            </div>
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
                                <h2 className="text-light mb-2 fw-semibold fs-1">Welcome back</h2>
                                <p className="text-light text-opacity-70 fs-16">Please enter your details to sign in.</p>
                            </div>

                            <form className="d-flex flex-column gap-5">
                                <div className="d-flex flex-column gap-3">
                                    <button type="button" className="btn btn-outline-light border-opacity-10 py-3 w-100 d-flex align-items-center justify-content-center gap-2 hover-bg-light hover-bg-opacity-5 transition fw-medium fs-15">
                                        <iconify-icon icon="logos:google-icon" className="fs-20"></iconify-icon>
                                        Continue with Google
                                    </button>
                                    <button type="button" className="btn btn-outline-light border-opacity-10 py-3 w-100 d-flex align-items-center justify-content-center gap-2 hover-bg-light hover-bg-opacity-5 transition fw-medium fs-15">
                                        <iconify-icon icon="mdi:github" className="fs-20"></iconify-icon>
                                        Continue with GitHub
                                    </button>
                                </div>

                                <div className="position-relative d-flex align-items-center justify-content-center">
                                    <hr className="border-light border-opacity-10 w-100 m-0" />
                                    <span className="position-absolute px-4 bg-black text-light text-opacity-50 fs-14 pb-1">Or sign in with email</span>
                                </div>

                                <div>
                                    <label className="form-label text-light fw-medium mb-2">Email</label>
                                    <div className="position-relative">
                                        <input type="email" className="form-control bg-light bg-opacity-5 border-light border-opacity-10 text-light focus-ring focus-ring-primary py-3 ps-10" placeholder="Enter your email" />
                                        <iconify-icon icon="solar:letter-bold-duotone" className="position-absolute top-50 start-0 translate-middle-y ms-4 text-light text-opacity-50 fs-20"></iconify-icon>
                                    </div>
                                </div>

                                <div>
                                    <div className="d-flex justify-content-between align-items-center mb-2">
                                        <label className="form-label text-light fw-medium mb-0">Password</label>
                                        <a href="#" className="text-primary fs-14 text-decoration-none hover-text-light transition">Forgot password?</a>
                                    </div>
                                    <div className="position-relative">
                                        <input type="password" className="form-control bg-light bg-opacity-5 border-light border-opacity-10 text-light focus-ring focus-ring-primary py-3 ps-10" placeholder="••••••••" />
                                        <iconify-icon icon="solar:lock-password-bold-duotone" className="position-absolute top-50 start-0 translate-middle-y ms-4 text-light text-opacity-50 fs-20"></iconify-icon>
                                    </div>
                                </div>

                                <div className="form-check">
                                    <input className="form-check-input bg-transparent border-light border-opacity-25" type="checkbox" id="rememberMe" />
                                    <label className="form-check-label text-light text-opacity-70 fs-15 mt-1" htmlFor="rememberMe">
                                        Remember for 30 days
                                    </label>
                                </div>

                                <button type="button" className="btn bg-gradient-1 border-0 text-light py-3 fw-semibold fs-16 mt-2 hover-bg-primary transition shadow-lg">Sign In</button>
                            </form>

                            <p className="text-center text-light text-opacity-70 mt-8 mb-0 fs-15">
                                Don't have an account? <a href="/signup" className="text-primary text-decoration-none fw-semibold hover-text-light transition ms-1">Sign up for free</a>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </PageWrapper>
    );
}
