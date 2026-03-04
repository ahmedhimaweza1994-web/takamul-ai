export default function UsageStatsMain() {
  return (
    <>
      <div className="section-space-y position-relative z-1 overflow-hidden">
                <div className="section-space-md-bottom">
                    <div className="container">
                        <div className="row g-4">
                            <div className="col-lg-6 col-xl-7">
                                <h3 className="text-light gsap-text-animation" data-scroll-trigger="true" data-split-type="words"> How does AI Image Work? </h3>
                                <p className="mb-0 max-text-14 line-clamp line-clamp--3 text-light text-opacity-70 gsap-text-animation" data-scroll-trigger="true" data-split-type="words"> Your own generative AI Large Language Model framework, designed and launched . Take creativity a step further with the transformative power </p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="container">
                    <div className="row g-4 justify-content-xl-between align-items-center">
                        <div className="col-lg-6">
                            <div className="d-block position-relative z-1 rounded-3 overflow-hidden video-player video-player--half gsap-fade-in" data-scroll-trigger="true" data-delay="0.25">
                                <video autoPlay loop muted playsInline src="/assets/img/ai-video.mp4" className="w-100 h-100 object-fit-cover position-absolute top-0 bottom-0 start-0 end-0 video-player__is"></video>
                            </div>
                        </div>
                        <div className="col-lg-6 col-xl-5 col-xxl-4">
                            <div className="timeline-1">
                                <div className="timeline-1__item gsap-fade-in" data-scroll-trigger="true" data-delay="0.5">
                                    <div className="timeline-1__right">
                                        <h6 className="text-light fs-20">For Amazing Creator</h6>
                                        <p className="mb-0 text-light text-opacity-60"> Delcap Asset Management Ltd is incorporated in London and regulated by the Financial Conduct Authority (FCA). </p>
                                    </div>
                                </div>
                                <div className="timeline-1__item gsap-fade-in" data-scroll-trigger="true" data-delay="0.75">
                                    <div className="timeline-1__right">
                                        <h6 className="text-light fs-20">Easy For Teams</h6>
                                        <p className="mb-0 text-light text-opacity-60"> To be able to create an account, input your email address and password. </p>
                                    </div>
                                </div>
                                <div className="timeline-1__item gsap-fade-in" data-scroll-trigger="true" data-delay="1">
                                    <div className="timeline-1__right">
                                        <h6 className="text-light fs-20">For Developers</h6>
                                        <p className="mb-0 text-light text-opacity-60"> Our team has the expertise to help you achieve your visual content goals </p>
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
