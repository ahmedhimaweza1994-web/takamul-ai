import { codePreviewFeatures } from "@/data/home3Features";

export default function CodePreviewMain() {
    return (
        <div className="section-space-md-y">
            {/* Title */}
            <div className="section-space-sm-bottom">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-md-10 col-lg-9 col-xl-8">
                            <h2
                                className="mb-0 text-center text-light overflow-hidden gsap-text-animation"
                                data-scroll-trigger="true"
                                data-split-type="lines"
                            >
                                {" "}Unlock the full true power of{" "}
                                <span className="text-clip text-clip--primary-alt"> AI-driven coding </span>
                            </h2>
                        </div>
                    </div>
                </div>
            </div>

            {/* Code Preview Image */}
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-md-10">
                        <div className="text-center hero-5__hero-img gsap-fade-in" data-scroll-trigger="true" data-y="25">
                            <img src="/assets/img/code-preview-img.png" alt="Code Preview" className="img-fluid" style={{ filter: "hue-rotate(240deg) saturate(1.5)" }} />
                        </div>
                    </div>
                </div>
            </div>

            {/* Feature Grid */}
            <div className="section-space-md-top">
                <div className="container">
                    <div className="row">
                        {codePreviewFeatures.map((feature) => (
                            <div key={feature.title} className="col-sm-6 col-lg-4 col-xl-3 p-6 feature-separate-border group">
                                <div className="gsap-fade-in" data-scroll-trigger="true" data-delay={feature.delay}>
                                    <div className="w-12 h-12 d-grid place-content-center rounded bg-dark text-light group-hover:bg-primary-alt group-hover:text-dark transition">
                                        <iconify-icon icon={feature.icon} className="fs-24"></iconify-icon>
                                    </div>
                                    <h6 className="mt-6 mb-3">
                                        <a href="#" className="link d-inline-block fs-20 text-light group-hover:text-primary-alt">
                                            {feature.title}
                                        </a>
                                    </h6>
                                    <p className="mb-0 text-light text-opacity-70">
                                        Create AI images that visualize a product or idea, draft a creative concept, or push the limits of what&apos;s possible.
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
