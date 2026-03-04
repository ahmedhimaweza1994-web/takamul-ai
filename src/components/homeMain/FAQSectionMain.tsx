const faqItems = [
    {
        id: "accordion-s1",
        question: "Does BTCPayServer cost extra?",
        answer: "Yes. After you deploy your Lightning Node, you can click the BTCPayServer icon on the node dashboard to easily start your BTCPayServer which connects to your node automatically.",
        defaultOpen: true,
    },
    {
        id: "accordion-s2",
        question: "Does my Voltage Lightning Node connect to BTC Server automatically?",
        answer: "Yes. After you deploy your Lightning Node, you can click the BTCPayServer icon on the node dashboard to easily start your BTCPayServer which connects to your node automatically.",
    },
    {
        id: "accordion-s3",
        question: "Can I accept payments on chain?",
        answer: "Yes. After you deploy your Lightning Node, you can click the BTCPayServer icon on the node dashboard to easily start your BTCPayServer which connects to your node automatically.",
    },
];

export default function FAQSectionMain() {
    return (
        <div className="section-space-y position-relative z-1 overflow-hidden">
            <div className="container">
                <div className="row g-4 justify-content-between">
                    {/* Left Column */}
                    <div className="col-md-6 col-xl-5">
                        <h3
                            className="text-light overflow-hidden gsap-text-animation"
                            data-scroll-trigger="true"
                            data-split-type="lines"
                        >
                            {" "}Frequently asked{" "}
                            <span className="text-clip text-clip--primary-alt"> Questions </span>
                        </h3>
                        <p
                            className="mb-8 text-light text-opacity-70 overflow-hidden gsap-text-animation"
                            data-scroll-trigger="true"
                            data-split-type="words"
                        >
                            Discover clarity and insights as we unravel answers to your questions.
                        </p>
                        <a
                            href="#"
                            className="btn bg-gradient-1 text-light text-dark gap-1 justify-content-center align-items-center fw-semibold gsap-fade-in"
                            data-scroll-trigger="true"
                            data-y="50"
                        >
                            <span className="d-inline-block"> Contact Us Now </span>
                            <iconify-icon icon="solar:arrow-right-outline" className="align-middle fs-20 flex-shrink-0"></iconify-icon>
                        </a>
                    </div>

                    {/* FAQ Accordion */}
                    <div className="col-md-6">
                        <div className="accordion accordion--dark accordion-separate-body" id="accordion-separate-rounded">
                            {faqItems.map((item) => (
                                <div key={item.id} className="accordion-item gsap-fade-in" data-scroll-trigger="true" data-y="15">
                                    <h2 className="accordion-header">
                                        <button
                                            className={`accordion-button bg-dark text-light fw-medium${item.defaultOpen ? "" : " collapsed"}`}
                                            type="button"
                                            data-bs-toggle="collapse"
                                            data-bs-target={`#${item.id}`}
                                            aria-expanded={item.defaultOpen ? "true" : "false"}
                                        >
                                            {item.question}
                                        </button>
                                    </h2>
                                    <div
                                        id={item.id}
                                        className={`accordion-collapse collapse${item.defaultOpen ? " show" : ""}`}
                                        data-bs-parent="#accordion-separate-rounded"
                                    >
                                        <div className="accordion-body fs-14 bg-dark text-light text-opacity-70">{item.answer}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Background glow */}
            <svg width="680" height="290" viewBox="0 0 680 290" fill="none" xmlns="http://www.w3.org/2000/svg" className="position-absolute top-0 start-0 z-n1 pointer-none opacity-50 overflow-visible">
                <path d="M680 290L197.153 -107L-111 -80.2897L-84.2585 149.138L680 290Z" fill="url(#faq3_grad)" />
                <defs>
                    <radialGradient id="faq3_grad" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(-111 -107) rotate(30.4147) scale(850.28 171.195)">
                        <stop stopColor="#6366F1" offset="0" />
                        <stop stopColor="#6366F1" stopOpacity="0.6" offset="0" />
                        <stop offset="0.986083" stopColor="#05050B" stopOpacity="0" />
                    </radialGradient>
                </defs>
            </svg>
        </div>
    );
}
