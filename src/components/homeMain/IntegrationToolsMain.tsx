import {
    integrationToolsRow1,
    integrationToolsRow2,
    integrationToolsRow3,
    integrationToolsRow4,
} from "@/data/home3Features";

function ToolRow({ icons, direction, className }: { icons: string[]; direction?: string; className?: string }) {
    return (
        <div
            className={`scroller-x ${className || ""} gsap-fade-in`}
            data-speed="slow"
            data-direction={direction}
            data-scroll-trigger="true"
            data-y="10"
        >
            <ul className="list list-row scroller-x__list gap-6 align-items-center">
                {icons.map((icon, i) => (
                    <li key={i}>
                        <div className="w-20 h-18 d-grid place-content-center rounded bg-light bg-opacity-5">
                            <iconify-icon icon={icon} className="fs-28"></iconify-icon>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default function IntegrationToolsMain() {
    return (
        <div className="section-space-md-y">
            {/* Title */}
            <div className="section-space-sm-bottom">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-md-10 col-lg-8 col-xl-6 col-xxl-5">
                            <h2
                                className="mb-0 text-center text-light overflow-hidden gsap-text-animation"
                                data-scroll-trigger="true"
                                data-split-type="lines"
                            >
                                {" "}Integrating with{" "}
                                <span className="text-clip text-clip--primary-alt"> Top Tools </span>
                            </h2>
                        </div>
                    </div>
                </div>
            </div>

            {/* Scrolling Tool Rows */}
            <div className="position-relative z-1 blend-y-end overflow-hidden gsap-fade-in">
                <div className="container">
                    <div className="row">
                        <div className="col-12">
                            <ToolRow icons={integrationToolsRow1} className="mb-6" />
                            <ToolRow icons={integrationToolsRow2} direction="right" className="mb-6" />
                            <ToolRow icons={integrationToolsRow3} className="mb-6" />
                            <ToolRow icons={integrationToolsRow4} direction="right" />
                        </div>
                    </div>
                </div>

                {/* Background glow SVG */}
                <svg width="1588" height="637" viewBox="0 0 1588 637" fill="none" xmlns="http://www.w3.org/2000/svg" className="position-absolute start-50 top-50 translate-middle z-n1 pointer-none">
                    <g filter="url(#it_glow)">
                        <path d="M100 574C270.4 554 722.5 197.5 785 1.5C835 231 1381.83 549.5 1488 574H100Z" fill="#6366F1" fillOpacity="0.1" />
                    </g>
                    <defs>
                        <filter id="it_glow" x="0" y="-98.5" width="1588" height="772.5" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                            <feFlood floodOpacity="0" result="BackgroundImageFix" />
                            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                            <feGaussianBlur stdDeviation="50" result="effect1" />
                        </filter>
                    </defs>
                </svg>
            </div>
        </div>
    );
}
