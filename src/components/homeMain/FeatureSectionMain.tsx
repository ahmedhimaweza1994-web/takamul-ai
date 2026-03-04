export default function FeatureSectionMain() {
  return (
    <>
      <div className="section-space-y">
                <div className="container">
                    <div className="row g-4">
                        <div className="col-12">
                            <div className="text-center">
                                <div className="d-inline-block">
                                    <ul className="list list-row gap-4 justify-content-between align-items-center">
                                        <li className="gsap-fade-in" data-scroll-trigger="true" data-y="10" data-delay="0.25">
                                            <div className="d-grid place-content-center w-17 h-17 outline outline-8x outline-light outline-opacity-10 bg-light bg-opacity-20 rounded-circle">
                                                <iconify-icon icon="arcticons:openai-chatgpt" className="text-light fs-40"></iconify-icon>
                                            </div>
                                        </li>
                                        <li className="gsap-fade-in" data-scroll-trigger="true" data-y="10" data-delay="0.5">
                                            <div className="d-grid place-content-center w-17 h-17 outline outline-8x outline-light outline-opacity-10 bg-light bg-opacity-20 rounded-circle">
                                                <iconify-icon icon="radix-icons:discord-logo" className="text-light fs-40"></iconify-icon>
                                            </div>
                                        </li>
                                        <li className="gsap-fade-in" data-scroll-trigger="true" data-y="10" data-delay="0.75">
                                            <div className="d-grid place-content-center w-17 h-17 outline outline-8x outline-light outline-opacity-10 bg-light bg-opacity-20 rounded-circle">
                                                <iconify-icon icon="mingcute:ai-fill" className="text-light fs-40"></iconify-icon>
                                            </div>
                                        </li>
                                    </ul>
                                    <svg width="540" height="108" viewBox="0 0 540 108" fill="none" xmlns="http://www.w3.org/2000/svg" className="mw-100">
                                        <path d="M537.466 5.83401C537.169 27.2348 519.276 68.6097 450.08 62.9029C449.503 63.4797 371.526 63.318 310.271 63.0778C288.526 62.9925 270.848 80.5889 270.848 102.334V107.488" stroke="url(#paint0_linear_10346_1214)" strokeWidth="4" className="path-1" />
                                        <path d="M269.064 107.488C268.767 86.087 250.873 44.712 181.677 50.4189C181.1 49.8421 103.123 50.0038 41.8688 50.244C20.1235 50.3293 2.44531 32.7329 2.44531 10.9874V5.83398" stroke="url(#paint1_linear_10346_1214)" strokeWidth="4" className="path-2" />
                                        <path d="M269.064 107.488L269.064 0.483719" stroke="url(#paint2_linear_10346_1214)" strokeWidth="4" className="path-2" />
                                        <defs>
                                            <linearGradient id="paint0_linear_10346_1214" x1="404.157" y1="107.488" x2="404.157" y2="5.83401" gradientUnits="userSpaceOnUse">
                                                <stop stop-color="#5C65FF" offset="0" />
                                                <stop offset="1" stop-color="#5248FF" stop-opacity="0" />
                                            </linearGradient>
                                            <linearGradient id="paint1_linear_10346_1214" x1="195" y1="70.4736" x2="2" y2="-11.5264" gradientUnits="userSpaceOnUse">
                                                <stop stop-color="#5C65FF" offset="0" />
                                                <stop offset="1" stop-color="#5248FF" stop-opacity="0" />
                                            </linearGradient>
                                            <linearGradient id="paint2_linear_10346_1214" x1="269.064" y1="0.483719" x2="269.064" y2="107.488" gradientUnits="userSpaceOnUse">
                                                <stop stop-color="#373D99" stop-opacity="0.1" offset="0" />
                                                <stop offset="1" stop-color="#5C65FF" />
                                            </linearGradient>
                                        </defs>
                                    </svg>
                                </div>
                            </div>
                            <div className="gradient-border gradient-border--primary gradient-border--surface-dark p-4 rounded-4 shadow-lg">
                                <div className="row g-4 align-items-center">
                                    <div className="col-lg-6">
                                        <div className="section-space-md-y px-4 px-sm-6 px-md-15 px-lg-5 ps-xxl-15 pe-xxl-8">
                                            <h4 className="overflow-hidden">
                                                <a href="feature.html" className="link d-inline-block text-light hover:text-primary gsap-text-animation" data-scroll-trigger="true" data-split-type="words"> Visualize what you dream of Creating images from text </a>
                                            </h4>
                                            <p className="mb-8 text-light text-opacity-70 gsap-text-animation" data-scroll-trigger="true" data-split-type="words"> Instantly create stunning images using AI Image Generator - your tool for artistic innovation. </p>
                                            <ul className="list list-row flex-wrap gap-4 mb-8">
                                                <li className="gsap-fade-in" data-scroll-trigger="true" data-y="10" data-delay="0.25">
                                                    <a href="feature.html" className="link d-inline-flex py-1 px-4 border border-light text-light rounded-pill fw-semibold hover:bg-light hover:text-dark fs-14"> Stable Diffusion </a>
                                                </li>
                                                <li className="gsap-fade-in" data-scroll-trigger="true" data-y="10" data-delay="0.5">
                                                    <a href="feature.html" className="link d-inline-flex py-1 px-4 border border-light text-light rounded-pill fw-semibold hover:bg-light hover:text-dark fs-14"> Dell-e </a>
                                                </li>
                                                <li className="gsap-fade-in" data-scroll-trigger="true" data-y="10" data-delay="0.75">
                                                    <a href="feature.html" className="link d-inline-flex py-1 px-4 border border-light text-light rounded-pill fw-semibold hover:bg-light hover:text-dark fs-14"> Midjourney (SD) </a>
                                                </li>
                                            </ul>
                                            <div className="row g-4">
                                                <div className="col-md-6">
                                                    <ul className="list list-disc gap-3">
                                                        <li className="text-light fs-14 gsap-fade-in" data-scroll-trigger="true" data-y="15" data-delay="0.25"> Text to Image </li>
                                                        <li className="text-light fs-14 gsap-fade-in" data-scroll-trigger="true" data-y="15" data-delay="0.5"> Upscale & Enhancee </li>
                                                    </ul>
                                                </div>
                                                <div className="col-md-6">
                                                    <ul className="list list-disc gap-3">
                                                        <li className="text-light fs-14 gsap-fade-in" data-scroll-trigger="true" data-y="15" data-delay="0.25"> Image to Image Remix </li>
                                                        <li className="text-light fs-14 gsap-fade-in" data-scroll-trigger="true" data-y="15" data-delay="0.5"> Enhance Prompts </li>
                                                    </ul>
                                                </div>
                                            </div>
                                            <a href="sign-in-1.html" className="btn gradient-border gradient-border--surface-dark rounded-pill text-light shadow mt-8 gsap-fade-in" data-scroll-trigger="true" data-y="15"> Subscribe Now </a>
                                        </div>
                                    </div>
                                    <div className="col-lg-6">
                                        <div className="portfolio-section-2__bg-overlay position-relative map-view map-view--md z-1 gap-4 gsap-fade-in" data-scroll-trigger="true" data-delay="0.75" data-start="80%">
                                            <div className="w-25">
                                                <div className="scroller-y" data-speed="slow">
                                                    <ul className="list gap-4 scroller-y__list">
                                                        <li>
                                                            <img src="/assets/img/feature-img-21.png" alt="image" className="img-fluid" />
                                                        </li>
                                                        <li>
                                                            <img src="/assets/img/feature-img-22.png" alt="image" className="img-fluid" />
                                                        </li>
                                                        <li>
                                                            <img src="/assets/img/feature-img-23.png" alt="image" className="img-fluid" />
                                                        </li>
                                                        <li>
                                                            <img src="/assets/img/feature-img-24.png" alt="image" className="img-fluid" />
                                                        </li>
                                                        <li>
                                                            <img src="/assets/img/feature-img-25.png" alt="image" className="img-fluid" />
                                                        </li>
                                                        <li>
                                                            <img src="/assets/img/feature-img-26.png" alt="image" className="img-fluid" />
                                                        </li>
                                                        <li>
                                                            <img src="/assets/img/feature-img-27.png" alt="image" className="img-fluid" />
                                                        </li>
                                                        <li>
                                                            <img src="/assets/img/feature-img-28.png" alt="image" className="img-fluid" />
                                                        </li>
                                                        <li>
                                                            <img src="/assets/img/feature-img-29.png" alt="image" className="img-fluid" />
                                                        </li>
                                                        <li>
                                                            <img src="/assets/img/feature-img-30.png" alt="image" className="img-fluid" />
                                                        </li>
                                                        <li>
                                                            <img src="/assets/img/feature-img-31.png" alt="image" className="img-fluid" />
                                                        </li>
                                                        <li>
                                                            <img src="/assets/img/feature-img-32.png" alt="image" className="img-fluid" />
                                                        </li>
                                                    </ul>
                                                </div>
                                            </div>
                                            <div className="w-25">
                                                <div className="scroller-y" data-direction="bottom" data-speed="slow">
                                                    <ul className="list gap-4 scroller-y__list">
                                                        <li>
                                                            <img src="/assets/img/feature-img-21.png" alt="image" className="img-fluid" />
                                                        </li>
                                                        <li>
                                                            <img src="/assets/img/feature-img-22.png" alt="image" className="img-fluid" />
                                                        </li>
                                                        <li>
                                                            <img src="/assets/img/feature-img-23.png" alt="image" className="img-fluid" />
                                                        </li>
                                                        <li>
                                                            <img src="/assets/img/feature-img-24.png" alt="image" className="img-fluid" />
                                                        </li>
                                                        <li>
                                                            <img src="/assets/img/feature-img-25.png" alt="image" className="img-fluid" />
                                                        </li>
                                                        <li>
                                                            <img src="/assets/img/feature-img-26.png" alt="image" className="img-fluid" />
                                                        </li>
                                                        <li>
                                                            <img src="/assets/img/feature-img-27.png" alt="image" className="img-fluid" />
                                                        </li>
                                                        <li>
                                                            <img src="/assets/img/feature-img-28.png" alt="image" className="img-fluid" />
                                                        </li>
                                                        <li>
                                                            <img src="/assets/img/feature-img-29.png" alt="image" className="img-fluid" />
                                                        </li>
                                                        <li>
                                                            <img src="/assets/img/feature-img-30.png" alt="image" className="img-fluid" />
                                                        </li>
                                                        <li>
                                                            <img src="/assets/img/feature-img-31.png" alt="image" className="img-fluid" />
                                                        </li>
                                                        <li>
                                                            <img src="/assets/img/feature-img-32.png" alt="image" className="img-fluid" />
                                                        </li>
                                                    </ul>
                                                </div>
                                            </div>
                                            <div className="w-25">
                                                <div className="scroller-y" data-speed="slow">
                                                    <ul className="list gap-4 scroller-y__list">
                                                        <li>
                                                            <img src="/assets/img/feature-img-25.png" alt="image" className="img-fluid" />
                                                        </li>
                                                        <li>
                                                            <img src="/assets/img/feature-img-26.png" alt="image" className="img-fluid" />
                                                        </li>
                                                        <li>
                                                            <img src="/assets/img/feature-img-27.png" alt="image" className="img-fluid" />
                                                        </li>
                                                        <li>
                                                            <img src="/assets/img/feature-img-28.png" alt="image" className="img-fluid" />
                                                        </li>
                                                        <li>
                                                            <img src="/assets/img/feature-img-29.png" alt="image" className="img-fluid" />
                                                        </li>
                                                        <li>
                                                            <img src="/assets/img/feature-img-30.png" alt="image" className="img-fluid" />
                                                        </li>
                                                        <li>
                                                            <img src="/assets/img/feature-img-31.png" alt="image" className="img-fluid" />
                                                        </li>
                                                        <li>
                                                            <img src="/assets/img/feature-img-32.png" alt="image" className="img-fluid" />
                                                        </li>
                                                        <li>
                                                            <img src="/assets/img/feature-img-21.png" alt="image" className="img-fluid" />
                                                        </li>
                                                        <li>
                                                            <img src="/assets/img/feature-img-22.png" alt="image" className="img-fluid" />
                                                        </li>
                                                        <li>
                                                            <img src="/assets/img/feature-img-23.png" alt="image" className="img-fluid" />
                                                        </li>
                                                        <li>
                                                            <img src="/assets/img/feature-img-24.png" alt="image" className="img-fluid" />
                                                        </li>
                                                    </ul>
                                                </div>
                                            </div>
                                            <div className="w-25">
                                                <div className="scroller-y" data-direction="bottom" data-speed="slow">
                                                    <ul className="list gap-4 scroller-y__list">
                                                        <li>
                                                            <img src="/assets/img/feature-img-28.png" alt="image" className="img-fluid" />
                                                        </li>
                                                        <li>
                                                            <img src="/assets/img/feature-img-29.png" alt="image" className="img-fluid" />
                                                        </li>
                                                        <li>
                                                            <img src="/assets/img/feature-img-30.png" alt="image" className="img-fluid" />
                                                        </li>
                                                        <li>
                                                            <img src="/assets/img/feature-img-31.png" alt="image" className="img-fluid" />
                                                        </li>
                                                        <li>
                                                            <img src="/assets/img/feature-img-32.png" alt="image" className="img-fluid" />
                                                        </li>
                                                        <li>
                                                            <img src="/assets/img/feature-img-21.png" alt="image" className="img-fluid" />
                                                        </li>
                                                        <li>
                                                            <img src="/assets/img/feature-img-22.png" alt="image" className="img-fluid" />
                                                        </li>
                                                        <li>
                                                            <img src="/assets/img/feature-img-23.png" alt="image" className="img-fluid" />
                                                        </li>
                                                        <li>
                                                            <img src="/assets/img/feature-img-24.png" alt="image" className="img-fluid" />
                                                        </li>
                                                        <li>
                                                            <img src="/assets/img/feature-img-25.png" alt="image" className="img-fluid" />
                                                        </li>
                                                        <li>
                                                            <img src="/assets/img/feature-img-26.png" alt="image" className="img-fluid" />
                                                        </li>
                                                        <li>
                                                            <img src="/assets/img/feature-img-27.png" alt="image" className="img-fluid" />
                                                        </li>
                                                    </ul>
                                                </div>
                                            </div>
                                            <div className="w-25">
                                                <div className="scroller-y" data-speed="slow">
                                                    <ul className="list gap-4 scroller-y__list">
                                                        <li>
                                                            <img src="/assets/img/feature-img-26.png" alt="image" className="img-fluid" />
                                                        </li>
                                                        <li>
                                                            <img src="/assets/img/feature-img-27.png" alt="image" className="img-fluid" />
                                                        </li>
                                                        <li>
                                                            <img src="/assets/img/feature-img-28.png" alt="image" className="img-fluid" />
                                                        </li>
                                                        <li>
                                                            <img src="/assets/img/feature-img-29.png" alt="image" className="img-fluid" />
                                                        </li>
                                                        <li>
                                                            <img src="/assets/img/feature-img-30.png" alt="image" className="img-fluid" />
                                                        </li>
                                                        <li>
                                                            <img src="/assets/img/feature-img-21.png" alt="image" className="img-fluid" />
                                                        </li>
                                                        <li>
                                                            <img src="/assets/img/feature-img-22.png" alt="image" className="img-fluid" />
                                                        </li>
                                                        <li>
                                                            <img src="/assets/img/feature-img-23.png" alt="image" className="img-fluid" />
                                                        </li>
                                                        <li>
                                                            <img src="/assets/img/feature-img-24.png" alt="image" className="img-fluid" />
                                                        </li>
                                                        <li>
                                                            <img src="/assets/img/feature-img-25.png" alt="image" className="img-fluid" />
                                                        </li>
                                                        <li>
                                                            <img src="/assets/img/feature-img-31.png" alt="image" className="img-fluid" />
                                                        </li>
                                                        <li>
                                                            <img src="/assets/img/feature-img-32.png" alt="image" className="img-fluid" />
                                                        </li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6 col-lg-4 gsap-fade-in" data-scroll-trigger="true" data-y="25" data-delay="0.25">
                            <div className="gradient-border gradient-border--surface-dark p-4 p-md-6 p-xxl-8 rounded-4 shadow-lg h-100">
                                <div className="mb-4 mb-md-6 text-center">
                                    <img src="/assets/img/feature-img-33.png" alt="image" className="img-fluid w-100" />
                                </div>
                                <h6>
                                    <a href="feature.html" className="link d-inline-block text-light hover:text-primary"> Replace background </a>
                                </h6>
                                <p className="mb-0 text-light line-clamp line-clamp--2"> Change your images locations, colors, lighting, and more - all with a simple prompt. </p>
                            </div>
                        </div>
                        <div className="col-md-6 col-lg-4 gsap-fade-in" data-scroll-trigger="true" data-y="25" data-delay="0.5">
                            <div className="gradient-border gradient-border--surface-dark p-4 p-md-6 p-xxl-8 rounded-4 shadow-lg h-100">
                                <div className="mb-4 mb-md-6 text-center">
                                    <img src="/assets/img/feature-img-34.png" alt="image" className="img-fluid w-100" />
                                </div>
                                <h6>
                                    <a href="feature.html" className="link d-inline-block text-light hover:text-primary"> Remove background </a>
                                </h6>
                                <p className="mb-0 text-light line-clamp line-clamp--2"> Change your images locations, colors, lighting, and more - all with a simple prompt. </p>
                            </div>
                        </div>
                        <div className="col-md-6 col-lg-4 gsap-fade-in" data-scroll-trigger="true" data-y="25" data-delay="0.75">
                            <div className="gradient-border gradient-border--surface-dark p-4 p-md-6 p-xxl-8 rounded-4 shadow-lg h-100">
                                <div className="mb-4 mb-md-6 text-center">
                                    <img src="/assets/img/feature-img-35.png" alt="image" className="img-fluid w-100" />
                                </div>
                                <h6>
                                    <a href="feature.html" className="link d-inline-block text-light hover:text-primary"> Uncrop images </a>
                                </h6>
                                <p className="mb-0 text-light line-clamp line-clamp--2"> Change your images locations, colors, lighting, and more - all with a simple prompt. </p>
                            </div>
                        </div>
                        <div className="col-12">
                            <div className="gradient-border gradient-border--surface-dark p-4 p-md-6 p-xxl-8 rounded-4 shadow-lg blend-x">
                                <div className="row g-4 align-items-center">
                                    <div className="col-sm-6 col-md-4 gsap-fade-in" data-scroll-trigger="true" data-y="25" data-delay="0.25">
                                        <div className="d-flex flex-column gap-4 flex-lg-row align-items-start group">
                                            <div className="d-grid place-content-center w-15 h-15 rounded fs-32 flex-shrink-0 bg-light bg-opacity-5 group-hover:bg-primary group-hover:bg-opacity-100 text-light transition">
                                                <iconify-icon icon="stash:image-duotone"></iconify-icon>
                                            </div>
                                            <div className="flex-grow-1">
                                                <h6 className="fs-20 mb-2 text-light"> Generate images from text </h6>
                                                <p className="mb-0 text-light text-opacity-70 line-clamp line-clamp--3"> Create AI images that visualize a product or idea, draft a creative concept, or push the limits of what's possible. </p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-sm-6 col-md-4 gsap-fade-in" data-scroll-trigger="true" data-y="25" data-delay="0.5">
                                        <div className="d-flex flex-column gap-4 flex-lg-row align-items-start group">
                                            <div className="d-grid place-content-center w-15 h-15 rounded fs-32 flex-shrink-0 bg-primary text-light transition">
                                                <iconify-icon icon="mdi:art"></iconify-icon>
                                            </div>
                                            <div className="flex-grow-1">
                                                <h6 className="fs-20 mb-2 text-light"> Various art styles available </h6>
                                                <p className="mb-0 text-light text-opacity-70 line-clamp line-clamp--3"> Create AI images that visualize a product or idea, draft a creative concept, or push the limits of what's possible. </p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-sm-6 col-md-4 gsap-fade-in" data-scroll-trigger="true" data-y="25" data-delay="0.75">
                                        <div className="d-flex flex-column gap-4 flex-lg-row align-items-start group">
                                            <div className="d-grid place-content-center w-15 h-15 rounded fs-32 flex-shrink-0 bg-light bg-opacity-5 group-hover:bg-primary group-hover:bg-opacity-100 text-light transition">
                                                <iconify-icon icon="mdi:magic"></iconify-icon>
                                            </div>
                                            <div className="flex-grow-1">
                                                <h6 className="fs-20 mb-2 text-light">Magic Edit</h6>
                                                <p className="mb-0 text-light text-opacity-70 line-clamp line-clamp--3"> Create AI images lets you add to, replace, or edit your image with a short written prompt. </p>
                                            </div>
                                        </div>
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
