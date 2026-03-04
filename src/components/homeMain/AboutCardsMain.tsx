export default function AboutCardsMain() {
  return (
    <>
      <div className="section-space-md-top section-space-bottom">
                <div className="section-space-sm-bottom">
                    <div className="container">
                        <div className="row justify-content-center">
                            <div className="col-md-8 col-xl-7 col-xxl-6">
                                <h3 className="mb-0 text-light text-center gsap-text-animation" data-scroll-trigger="true" data-split-type="words" data-start="65%"> AI Image Generators </h3>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="container">
                    <div className="row g-3 g-xl-4">
                        <div className="col-sm-6 col-md-4 gsap-fade-in" data-scroll-trigger="true" data-start="70%" data-y="10" data-delay="0.25">
                            <div className="about-card-1 p-6 p-xl-8 rounded-4 text-center position-relative z-1 overflow-hidden shadow-lg h-100">
                                <h6>
                                    <a href="about.html" className="link text-light hover:text-primary line-clamp line-clamp--2"> Choose your image style with Text to Image </a>
                                </h6>
                                <p className="mb-8 text-light line-clamp line-clamp--2"> Upload images to Chatsonic and utilize GPT-4 Vision and Claude. </p>
                                <img src="/assets/img/about-img-20.png" alt="image" className="img-fluid" />
                            </div>
                        </div>
                        <div className="col-sm-6 col-md-4 gsap-fade-in" data-scroll-trigger="true" data-start="70%" data-y="10" data-delay=".5">
                            <div className="about-card-1 p-6 p-xl-8 rounded-4 text-center position-relative z-1 overflow-hidden shadow-lg h-100">
                                <h6>
                                    <a href="about.html" className="link text-light hover:text-primary line-clamp line-clamp--2"> Create captivating designs with Media </a>
                                </h6>
                                <p className="mb-8 text-light line-clamp line-clamp--2"> Upload images to Chatsonic and utilize GPT-4 Vision and Claude. </p>
                                <img src="/assets/img/about-img-21.png" alt="image" className="img-fluid" />
                            </div>
                        </div>
                        <div className="col-sm-6 col-md-4 gsap-fade-in" data-scroll-trigger="true" data-start="70%" data-y="10" data-delay=".75">
                            <div className="about-card-1 p-6 p-xl-8 rounded-4 text-center position-relative z-1 overflow-hidden shadow-lg h-100">
                                <h6>
                                    <a href="about.html" className="link text-light hover:text-primary line-clamp line-clamp--2"> Explore our AI image generator tools </a>
                                </h6>
                                <p className="mb-8 text-light line-clamp line-clamp--2"> Upload images to Chatsonic and utilize GPT-4 Vision and Claude. </p>
                                <img src="/assets/img/about-img-22.png" alt="image" className="img-fluid" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
    </>
  );
}
