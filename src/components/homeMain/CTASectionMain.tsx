export default function CTASectionMain() {
  return (
    <>
      <div className="section-space-top section-space-sm-bottom overflowx-hidden">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-md-10 col-xl-8">
              <div className="cta-4 text-center position-relative">
                <h3 className="text-light gsap-text-animation" data-scroll-trigger="true" data-split-type="words"> Experience the Power of Takamul AI </h3>
                <p className="mb-12 text-light fs-18 fw-medium gsap-text-animation" data-scroll-trigger="true" data-split-type="words"> Your all-in-one platform for AI Agents, Automations, and Creation </p>
                <a href="/signup" className="btn btn-light text-primary rounded-pill fw-semibold gsap-fade-in" data-scroll-trigger="true" data-y="25"> Start Building for Free </a>
                <span className="cta-4__frosted"></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
