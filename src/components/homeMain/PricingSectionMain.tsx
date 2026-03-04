export default function PricingSectionMain() {
  return (
    <>
      <div className="section-space-y">
                <div className="section-space-sm-bottom">
                    <div className="container">
                        <div className="row justify-content-center">
                            <div className="col-md-8 col-xl-7 col-xxl-6">
                                <h3 className="mb-0 text-light text-center gsap-text-animation" data-scroll-trigger="true" data-split-type="words"> Our Pricing Plan </h3>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="container">
                    <div className="row">
                        <div className="col-12">
                            <div className="rounded-4 bg-dark bg-opacity-40 p-4 p-md-6 shadow-lg">
                                <div className="gradient-border gradient-border--surface-dark section-space-sm-y px-4 px-md-6 px-xxl-10 rounded-4 shadow-lg">
                                    <div className="section-space-sm-bottom text-center">
                                        <ul className="nav nav-pills tab-1 p-2 gradient-border gradient-border--surface-dark rounded-pill gsap-fade-in" data-scroll-trigger="true" data-y="25" data-delay="0.25">
                                            <li className="nav-item">
                                                <button className="nav-link fs-12 text-secondary-emphasis fw-semibold rounded-pill active" data-bs-toggle="pill" data-bs-target="#priceOneMonth" type="button"> Monthly </button>
                                            </li>
                                            <li className="nav-item">
                                                <button className="nav-link fs-12 text-secondary-emphasis fw-semibold rounded-pill" data-bs-toggle="pill" data-bs-target="#priceOneYear" type="button"> Yearly <span className="tab-1__text-hilight">20% Off</span>
                                                </button>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="tab-content">
                                        <div className="tab-pane fade show active" id="priceOneMonth">
                                            <div className="container">
                                                <div className="row g-3 align-items-center">
                                                    <div className="col-md-6 col-lg-4 col-xl-3 gsap-fade-in" data-scroll-trigger="true" data-y="10" data-delay="0.25">
                                                        <div className="p-4">
                                                            <p className="mb-6 fs-20 fw-bold text-light"> Free Plan </p>
                                                            <div className="d-flex align-items-baseline gap-2 mb-6">
                                                                <h3 className="mb-0 text-light">$0</h3>
                                                                <p className="mb-0 fs-14 text-light"> /mo </p>
                                                            </div>
                                                            <a href="sign-in-1.html" className="btn gradient-border gradient-border--surface-dark align-items-center rounded-pill fw-semibold mb-6 fs-14 text-light shadow">
                                                                <span className="d-inline-block flex-grow-1"> Join this plan </span>
                                                                <iconify-icon icon="teenyicons:arrow-right-solid" className="align-middle fs-20 flex-shrink-0"></iconify-icon>
                                                            </a>
                                                            <p className="fw-bold text-light"> Plan Includes </p>
                                                            <ul className="list gap-3">
                                                                <li className="d-flex align-items-center gap-3">
                                                                    <span className="btn btn-icon btn-xsm bg-light bg-opacity-10 border border-light border-opacity-30 rounded-circle cursor-default text-light">
                                                                        <iconify-icon icon="clarity:check-line"></iconify-icon>
                                                                    </span>
                                                                    <p className="mb-0 text-light fs-14 fw-medium"> 25 Free Messages </p>
                                                                </li>
                                                                <li className="d-flex align-items-center gap-3">
                                                                    <span className="btn btn-icon btn-xsm bg-light bg-opacity-10 border border-light border-opacity-30 rounded-circle cursor-default text-light">
                                                                        <iconify-icon icon="clarity:check-line"></iconify-icon>
                                                                    </span>
                                                                    <p className="mb-0 text-light fs-14 fw-medium"> 1 Chatbot </p>
                                                                </li>
                                                                <li className="d-flex align-items-center gap-3">
                                                                    <span className="btn btn-icon btn-xsm bg-light bg-opacity-10 border border-light border-opacity-30 rounded-circle cursor-default text-light">
                                                                        <iconify-icon icon="clarity:check-line"></iconify-icon>
                                                                    </span>
                                                                    <p className="mb-0 text-light fs-14 fw-medium"> Basic Models </p>
                                                                </li>
                                                                <li className="d-flex align-items-center gap-3">
                                                                    <span className="btn btn-icon btn-xsm bg-light bg-opacity-10 border border-light border-opacity-30 rounded-circle cursor-default text-light">
                                                                        <iconify-icon icon="clarity:check-line"></iconify-icon>
                                                                    </span>
                                                                    <p className="mb-0 text-light fs-14 fw-medium"> 100 Captured Contacts </p>
                                                                </li>
                                                                <li className="d-flex align-items-center gap-3">
                                                                    <span className="btn btn-icon btn-xsm bg-light bg-opacity-10 border border-light border-opacity-30 rounded-circle cursor-default text-light">
                                                                        <iconify-icon icon="clarity:check-line"></iconify-icon>
                                                                    </span>
                                                                    <p className="mb-0 text-light fs-14 fw-medium"> Basic Support </p>
                                                                </li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                    <div className="col-md-6 col-lg-4 col-xl-3 gsap-fade-in" data-scroll-trigger="true" data-y="10" data-delay="0.5">
                                                        <div className="p-4">
                                                            <p className="mb-6 fs-20 fw-bold text-light"> Starter </p>
                                                            <div className="d-flex align-items-baseline gap-2 mb-6">
                                                                <h3 className="mb-0 text-light">$19</h3>
                                                                <p className="mb-0 fs-14 text-light"> /mo </p>
                                                            </div>
                                                            <a href="sign-in-1.html" className="btn gradient-border gradient-border--surface-dark align-items-center rounded-pill fw-semibold mb-6 fs-14 text-light shadow">
                                                                <span className="d-inline-block flex-grow-1"> Join this plan </span>
                                                                <iconify-icon icon="teenyicons:arrow-right-solid" className="align-middle fs-20 flex-shrink-0"></iconify-icon>
                                                            </a>
                                                            <p className="fw-bold text-light"> Plan Includes </p>
                                                            <ul className="list gap-3">
                                                                <li className="d-flex align-items-center gap-3">
                                                                    <span className="btn btn-icon btn-xsm bg-light bg-opacity-10 border border-light border-opacity-30 rounded-circle cursor-default text-light">
                                                                        <iconify-icon icon="clarity:check-line"></iconify-icon>
                                                                    </span>
                                                                    <p className="mb-0 text-light fs-14 fw-medium"> Api Access </p>
                                                                </li>
                                                                <li className="d-flex align-items-center gap-3">
                                                                    <span className="btn btn-icon btn-xsm bg-light bg-opacity-10 border border-light border-opacity-30 rounded-circle cursor-default text-light">
                                                                        <iconify-icon icon="clarity:check-line"></iconify-icon>
                                                                    </span>
                                                                    <p className="mb-0 text-light fs-14 fw-medium"> Multi-Currency Support </p>
                                                                </li>
                                                                <li className="d-flex align-items-center gap-3">
                                                                    <span className="btn btn-icon btn-xsm bg-light bg-opacity-10 border border-light border-opacity-30 rounded-circle cursor-default text-light">
                                                                        <iconify-icon icon="clarity:check-line"></iconify-icon>
                                                                    </span>
                                                                    <p className="mb-0 text-light fs-14 fw-medium"> Comprehensive API </p>
                                                                </li>
                                                                <li className="d-flex align-items-center gap-3">
                                                                    <span className="btn btn-icon btn-xsm bg-light bg-opacity-10 border border-light border-opacity-30 rounded-circle cursor-default text-light">
                                                                        <iconify-icon icon="clarity:check-line"></iconify-icon>
                                                                    </span>
                                                                    <p className="mb-0 text-light fs-14 fw-medium"> Advanced Protection </p>
                                                                </li>
                                                                <li className="d-flex align-items-center gap-3">
                                                                    <span className="btn btn-icon btn-xsm bg-light bg-opacity-10 border border-light border-opacity-30 rounded-circle cursor-default text-light">
                                                                        <iconify-icon icon="clarity:check-line"></iconify-icon>
                                                                    </span>
                                                                    <p className="mb-0 text-light fs-14 fw-medium"> 3,000 Words/Month </p>
                                                                </li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                    <div className="col-md-6 col-lg-4 col-xl-3 gsap-fade-in" data-scroll-trigger="true" data-y="10" data-delay="0.75">
                                                        <div className="p-4 bg-gradient-1 rounded-4 position-relative z-1 overflow-hidden">
                                                            <div className="d-flex align-items-center justify-content-between gap-3 flex-wrap mb-6">
                                                                <p className="mb-0 fs-20 fw-bold text-light"> Pro </p>
                                                                <span className="badge bg-light text-dark rounded-pill"> Popular </span>
                                                            </div>
                                                            <div className="d-flex align-items-baseline gap-2 mb-6">
                                                                <h3 className="mb-0 text-light">$24</h3>
                                                                <p className="mb-0 fs-14 text-light"> /mo </p>
                                                            </div>
                                                            <a href="sign-in-1.html" className="btn btn-light align-items-center rounded-pill fw-semibold mb-6 fs-14 text-dark shadow">
                                                                <span className="d-inline-block flex-grow-1"> Join this plan </span>
                                                                <iconify-icon icon="teenyicons:arrow-right-solid" className="align-middle fs-20 flex-shrink-0"></iconify-icon>
                                                            </a>
                                                            <p className="fw-bold text-light"> Plan Includes </p>
                                                            <ul className="list gap-3">
                                                                <li className="d-flex align-items-center gap-3">
                                                                    <span className="btn btn-icon btn-xsm bg-light bg-opacity-10 border border-light border-opacity-30 rounded-circle cursor-default text-light">
                                                                        <iconify-icon icon="clarity:check-line"></iconify-icon>
                                                                    </span>
                                                                    <p className="mb-0 text-light fs-14 fw-medium"> 25 Free Messages </p>
                                                                </li>
                                                                <li className="d-flex align-items-center gap-3">
                                                                    <span className="btn btn-icon btn-xsm bg-light bg-opacity-10 border border-light border-opacity-30 rounded-circle cursor-default text-light">
                                                                        <iconify-icon icon="clarity:check-line"></iconify-icon>
                                                                    </span>
                                                                    <p className="mb-0 text-light fs-14 fw-medium"> 1 Chatbot </p>
                                                                </li>
                                                                <li className="d-flex align-items-center gap-3">
                                                                    <span className="btn btn-icon btn-xsm bg-light bg-opacity-10 border border-light border-opacity-30 rounded-circle cursor-default text-light">
                                                                        <iconify-icon icon="clarity:check-line"></iconify-icon>
                                                                    </span>
                                                                    <p className="mb-0 text-light fs-14 fw-medium"> Basic Models </p>
                                                                </li>
                                                                <li className="d-flex align-items-center gap-3">
                                                                    <span className="btn btn-icon btn-xsm bg-light bg-opacity-10 border border-light border-opacity-30 rounded-circle cursor-default text-light">
                                                                        <iconify-icon icon="clarity:check-line"></iconify-icon>
                                                                    </span>
                                                                    <p className="mb-0 text-light fs-14 fw-medium"> 100 Captured Contacts </p>
                                                                </li>
                                                                <li className="d-flex align-items-center gap-3">
                                                                    <span className="btn btn-icon btn-xsm bg-light bg-opacity-10 border border-light border-opacity-30 rounded-circle cursor-default text-light">
                                                                        <iconify-icon icon="clarity:check-line"></iconify-icon>
                                                                    </span>
                                                                    <p className="mb-0 text-light fs-14 fw-medium"> Basic Support </p>
                                                                </li>
                                                            </ul>
                                                            <svg width="300" height="328" viewBox="0 0 300 328" fill="none" xmlns="http://www.w3.org/2000/svg" className="position-absolute start-50 top-50 translate-middle z-n1 pointer-none">
                                                                <path d="M380.009 2.38353C404.337 -10.5312 433.491 41.7319 447.372 74.7293C449.06 78.7414 448.49 83.3407 445.804 86.7656C402.442 142.056 305.251 200.583 247.708 230.494C239.012 235.014 228.606 229.473 227.238 219.769L224.542 200.656C224.028 197.007 219.772 195.267 216.848 197.509L123.381 269.182C114.09 276.307 100.628 269.992 100.167 258.293L98.29 210.662C98.1695 207.604 95.288 205.431 92.3613 206.326C38.3168 222.851 -77.2091 292.125 -129.953 325.848C-150.488 331.463 -151.344 322.706 -149.205 317.626L135.824 82.2159C144.832 74.776 158.486 80.5582 159.412 92.2047L161.262 115.486C161.577 119.445 166.28 121.34 169.252 118.706L249.927 47.1848C257.682 40.3098 269.939 43.6014 273.207 53.4363L284.511 87.4591C285.638 90.8499 289.936 91.8741 292.471 89.3558L380.009 2.38353Z" fill="#5C65FF" />
                                                            </svg>
                                                        </div>
                                                    </div>
                                                    <div className="col-md-6 col-lg-4 col-xl-3 gsap-fade-in" data-scroll-trigger="true" data-y="10" data-delay="1">
                                                        <div className="p-4">
                                                            <p className="mb-6 fs-20 fw-bold text-light"> Enterprise </p>
                                                            <div className="d-flex align-items-baseline gap-2 mb-6">
                                                                <h3 className="mb-0 text-light">$39</h3>
                                                                <p className="mb-0 fs-14 text-light"> /mo </p>
                                                            </div>
                                                            <a href="sign-in-1.html" className="btn gradient-border gradient-border--surface-dark align-items-center rounded-pill fw-semibold mb-6 fs-14 text-light shadow">
                                                                <span className="d-inline-block flex-grow-1"> Join this plan </span>
                                                                <iconify-icon icon="teenyicons:arrow-right-solid" className="align-middle fs-20 flex-shrink-0"></iconify-icon>
                                                            </a>
                                                            <p className="fw-bold text-light"> Plan Includes </p>
                                                            <ul className="list gap-3">
                                                                <li className="d-flex align-items-center gap-3">
                                                                    <span className="btn btn-icon btn-xsm bg-light bg-opacity-10 border border-light border-opacity-30 rounded-circle cursor-default text-light">
                                                                        <iconify-icon icon="clarity:check-line"></iconify-icon>
                                                                    </span>
                                                                    <p className="mb-0 text-light fs-14 fw-medium"> 25 Free Messages </p>
                                                                </li>
                                                                <li className="d-flex align-items-center gap-3">
                                                                    <span className="btn btn-icon btn-xsm bg-light bg-opacity-10 border border-light border-opacity-30 rounded-circle cursor-default text-light">
                                                                        <iconify-icon icon="clarity:check-line"></iconify-icon>
                                                                    </span>
                                                                    <p className="mb-0 text-light fs-14 fw-medium"> 1 Chatbot </p>
                                                                </li>
                                                                <li className="d-flex align-items-center gap-3">
                                                                    <span className="btn btn-icon btn-xsm bg-light bg-opacity-10 border border-light border-opacity-30 rounded-circle cursor-default text-light">
                                                                        <iconify-icon icon="clarity:check-line"></iconify-icon>
                                                                    </span>
                                                                    <p className="mb-0 text-light fs-14 fw-medium"> Basic Models </p>
                                                                </li>
                                                                <li className="d-flex align-items-center gap-3">
                                                                    <span className="btn btn-icon btn-xsm bg-light bg-opacity-10 border border-light border-opacity-30 rounded-circle cursor-default text-light">
                                                                        <iconify-icon icon="clarity:check-line"></iconify-icon>
                                                                    </span>
                                                                    <p className="mb-0 text-light fs-14 fw-medium"> 100 Captured Contacts </p>
                                                                </li>
                                                                <li className="d-flex align-items-center gap-3">
                                                                    <span className="btn btn-icon btn-xsm bg-light bg-opacity-10 border border-light border-opacity-30 rounded-circle cursor-default text-light">
                                                                        <iconify-icon icon="clarity:check-line"></iconify-icon>
                                                                    </span>
                                                                    <p className="mb-0 text-light fs-14 fw-medium"> Basic Support </p>
                                                                </li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="tab-pane fade" id="priceOneYear">
                                            <div className="container">
                                                <div className="row g-3 align-items-center">
                                                    <div className="col-md-6 col-lg-4 col-xl-3 gsap-fade-in" data-scroll-trigger="true" data-y="10" data-delay="1">
                                                        <div className="p-4">
                                                            <p className="mb-6 fs-20 fw-bold text-light"> Free Plan </p>
                                                            <div className="d-flex align-items-baseline gap-2 mb-6">
                                                                <h3 className="mb-0 text-light">$0</h3>
                                                                <p className="mb-0 fs-14 text-light"> /year </p>
                                                            </div>
                                                            <a href="sign-in-1.html" className="btn gradient-border gradient-border--surface-dark align-items-center rounded-pill fw-semibold mb-6 fs-14 text-light shadow">
                                                                <span className="d-inline-block flex-grow-1"> Join this plan </span>
                                                                <iconify-icon icon="teenyicons:arrow-right-solid" className="align-middle fs-20 flex-shrink-0"></iconify-icon>
                                                            </a>
                                                            <p className="fw-bold text-light"> Plan Includes </p>
                                                            <ul className="list gap-3">
                                                                <li className="d-flex align-items-center gap-3">
                                                                    <span className="btn btn-icon btn-xsm bg-light bg-opacity-10 border border-light border-opacity-30 rounded-circle cursor-default text-light">
                                                                        <iconify-icon icon="clarity:check-line"></iconify-icon>
                                                                    </span>
                                                                    <p className="mb-0 text-light fs-14 fw-medium"> 25 Free Messages </p>
                                                                </li>
                                                                <li className="d-flex align-items-center gap-3">
                                                                    <span className="btn btn-icon btn-xsm bg-light bg-opacity-10 border border-light border-opacity-30 rounded-circle cursor-default text-light">
                                                                        <iconify-icon icon="clarity:check-line"></iconify-icon>
                                                                    </span>
                                                                    <p className="mb-0 text-light fs-14 fw-medium"> 1 Chatbot </p>
                                                                </li>
                                                                <li className="d-flex align-items-center gap-3">
                                                                    <span className="btn btn-icon btn-xsm bg-light bg-opacity-10 border border-light border-opacity-30 rounded-circle cursor-default text-light">
                                                                        <iconify-icon icon="clarity:check-line"></iconify-icon>
                                                                    </span>
                                                                    <p className="mb-0 text-light fs-14 fw-medium"> Basic Models </p>
                                                                </li>
                                                                <li className="d-flex align-items-center gap-3">
                                                                    <span className="btn btn-icon btn-xsm bg-light bg-opacity-10 border border-light border-opacity-30 rounded-circle cursor-default text-light">
                                                                        <iconify-icon icon="clarity:check-line"></iconify-icon>
                                                                    </span>
                                                                    <p className="mb-0 text-light fs-14 fw-medium"> 100 Captured Contacts </p>
                                                                </li>
                                                                <li className="d-flex align-items-center gap-3">
                                                                    <span className="btn btn-icon btn-xsm bg-light bg-opacity-10 border border-light border-opacity-30 rounded-circle cursor-default text-light">
                                                                        <iconify-icon icon="clarity:check-line"></iconify-icon>
                                                                    </span>
                                                                    <p className="mb-0 text-light fs-14 fw-medium"> Basic Support </p>
                                                                </li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                    <div className="col-md-6 col-lg-4 col-xl-3 gsap-fade-in" data-scroll-trigger="true" data-y="10" data-delay="1">
                                                        <div className="p-4">
                                                            <p className="mb-6 fs-20 fw-bold text-light"> Starter </p>
                                                            <div className="d-flex align-items-baseline gap-2 mb-6">
                                                                <h3 className="mb-0 text-light">$228</h3>
                                                                <p className="mb-0 fs-14 text-light"> /year </p>
                                                            </div>
                                                            <a href="sign-in-1.html" className="btn gradient-border gradient-border--surface-dark align-items-center rounded-pill fw-semibold mb-6 fs-14 text-light shadow">
                                                                <span className="d-inline-block flex-grow-1"> Join this plan </span>
                                                                <iconify-icon icon="teenyicons:arrow-right-solid" className="align-middle fs-20 flex-shrink-0"></iconify-icon>
                                                            </a>
                                                            <p className="fw-bold text-light"> Plan Includes </p>
                                                            <ul className="list gap-3">
                                                                <li className="d-flex align-items-center gap-3">
                                                                    <span className="btn btn-icon btn-xsm bg-light bg-opacity-10 border border-light border-opacity-30 rounded-circle cursor-default text-light">
                                                                        <iconify-icon icon="clarity:check-line"></iconify-icon>
                                                                    </span>
                                                                    <p className="mb-0 text-light fs-14 fw-medium"> Api Access </p>
                                                                </li>
                                                                <li className="d-flex align-items-center gap-3">
                                                                    <span className="btn btn-icon btn-xsm bg-light bg-opacity-10 border border-light border-opacity-30 rounded-circle cursor-default text-light">
                                                                        <iconify-icon icon="clarity:check-line"></iconify-icon>
                                                                    </span>
                                                                    <p className="mb-0 text-light fs-14 fw-medium"> Multi-Currency Support </p>
                                                                </li>
                                                                <li className="d-flex align-items-center gap-3">
                                                                    <span className="btn btn-icon btn-xsm bg-light bg-opacity-10 border border-light border-opacity-30 rounded-circle cursor-default text-light">
                                                                        <iconify-icon icon="clarity:check-line"></iconify-icon>
                                                                    </span>
                                                                    <p className="mb-0 text-light fs-14 fw-medium"> Comprehensive API </p>
                                                                </li>
                                                                <li className="d-flex align-items-center gap-3">
                                                                    <span className="btn btn-icon btn-xsm bg-light bg-opacity-10 border border-light border-opacity-30 rounded-circle cursor-default text-light">
                                                                        <iconify-icon icon="clarity:check-line"></iconify-icon>
                                                                    </span>
                                                                    <p className="mb-0 text-light fs-14 fw-medium"> Advanced Protection </p>
                                                                </li>
                                                                <li className="d-flex align-items-center gap-3">
                                                                    <span className="btn btn-icon btn-xsm bg-light bg-opacity-10 border border-light border-opacity-30 rounded-circle cursor-default text-light">
                                                                        <iconify-icon icon="clarity:check-line"></iconify-icon>
                                                                    </span>
                                                                    <p className="mb-0 text-light fs-14 fw-medium"> 3,000 Words/Month </p>
                                                                </li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                    <div className="col-md-6 col-lg-4 col-xl-3 gsap-fade-in" data-scroll-trigger="true" data-y="10" data-delay="1">
                                                        <div className="p-4 bg-gradient-1 rounded-4 position-relative z-1 overflow-hidden">
                                                            <div className="d-flex align-items-center justify-content-between gap-3 flex-wrap mb-6">
                                                                <p className="mb-0 fs-20 fw-bold text-light"> Pro </p>
                                                                <span className="badge bg-light text-dark rounded-pill"> Popular </span>
                                                            </div>
                                                            <div className="d-flex align-items-baseline gap-2 mb-6">
                                                                <h3 className="mb-0 text-light">$288</h3>
                                                                <p className="mb-0 fs-14 text-light"> /year </p>
                                                            </div>
                                                            <a href="sign-in-1.html" className="btn btn-light align-items-center rounded-pill fw-semibold mb-6 fs-14 text-dark shadow">
                                                                <span className="d-inline-block flex-grow-1"> Join this plan </span>
                                                                <iconify-icon icon="teenyicons:arrow-right-solid" className="align-middle fs-20 flex-shrink-0"></iconify-icon>
                                                            </a>
                                                            <p className="fw-bold text-light"> Plan Includes </p>
                                                            <ul className="list gap-3">
                                                                <li className="d-flex align-items-center gap-3">
                                                                    <span className="btn btn-icon btn-xsm bg-light bg-opacity-10 border border-light border-opacity-30 rounded-circle cursor-default text-light">
                                                                        <iconify-icon icon="clarity:check-line"></iconify-icon>
                                                                    </span>
                                                                    <p className="mb-0 text-light fs-14 fw-medium"> 25 Free Messages </p>
                                                                </li>
                                                                <li className="d-flex align-items-center gap-3">
                                                                    <span className="btn btn-icon btn-xsm bg-light bg-opacity-10 border border-light border-opacity-30 rounded-circle cursor-default text-light">
                                                                        <iconify-icon icon="clarity:check-line"></iconify-icon>
                                                                    </span>
                                                                    <p className="mb-0 text-light fs-14 fw-medium"> 1 Chatbot </p>
                                                                </li>
                                                                <li className="d-flex align-items-center gap-3">
                                                                    <span className="btn btn-icon btn-xsm bg-light bg-opacity-10 border border-light border-opacity-30 rounded-circle cursor-default text-light">
                                                                        <iconify-icon icon="clarity:check-line"></iconify-icon>
                                                                    </span>
                                                                    <p className="mb-0 text-light fs-14 fw-medium"> Basic Models </p>
                                                                </li>
                                                                <li className="d-flex align-items-center gap-3">
                                                                    <span className="btn btn-icon btn-xsm bg-light bg-opacity-10 border border-light border-opacity-30 rounded-circle cursor-default text-light">
                                                                        <iconify-icon icon="clarity:check-line"></iconify-icon>
                                                                    </span>
                                                                    <p className="mb-0 text-light fs-14 fw-medium"> 100 Captured Contacts </p>
                                                                </li>
                                                                <li className="d-flex align-items-center gap-3">
                                                                    <span className="btn btn-icon btn-xsm bg-light bg-opacity-10 border border-light border-opacity-30 rounded-circle cursor-default text-light">
                                                                        <iconify-icon icon="clarity:check-line"></iconify-icon>
                                                                    </span>
                                                                    <p className="mb-0 text-light fs-14 fw-medium"> Basic Support </p>
                                                                </li>
                                                            </ul>
                                                            <svg width="300" height="328" viewBox="0 0 300 328" fill="none" xmlns="http://www.w3.org/2000/svg" className="position-absolute start-50 top-50 translate-middle z-n1 pointer-none">
                                                                <path d="M380.009 2.38353C404.337 -10.5312 433.491 41.7319 447.372 74.7293C449.06 78.7414 448.49 83.3407 445.804 86.7656C402.442 142.056 305.251 200.583 247.708 230.494C239.012 235.014 228.606 229.473 227.238 219.769L224.542 200.656C224.028 197.007 219.772 195.267 216.848 197.509L123.381 269.182C114.09 276.307 100.628 269.992 100.167 258.293L98.29 210.662C98.1695 207.604 95.288 205.431 92.3613 206.326C38.3168 222.851 -77.2091 292.125 -129.953 325.848C-150.488 331.463 -151.344 322.706 -149.205 317.626L135.824 82.2159C144.832 74.776 158.486 80.5582 159.412 92.2047L161.262 115.486C161.577 119.445 166.28 121.34 169.252 118.706L249.927 47.1848C257.682 40.3098 269.939 43.6014 273.207 53.4363L284.511 87.4591C285.638 90.8499 289.936 91.8741 292.471 89.3558L380.009 2.38353Z" fill="#5C65FF" />
                                                            </svg>
                                                        </div>
                                                    </div>
                                                    <div className="col-md-6 col-lg-4 col-xl-3 gsap-fade-in" data-scroll-trigger="true" data-y="10" data-delay="1">
                                                        <div className="p-4">
                                                            <p className="mb-6 fs-20 fw-bold text-light"> Enterprise </p>
                                                            <div className="d-flex align-items-baseline gap-2 mb-6">
                                                                <h3 className="mb-0 text-light">$468</h3>
                                                                <p className="mb-0 fs-14 text-light"> /year </p>
                                                            </div>
                                                            <a href="sign-in-1.html" className="btn gradient-border gradient-border--surface-dark align-items-center rounded-pill fw-semibold mb-6 fs-14 text-light shadow">
                                                                <span className="d-inline-block flex-grow-1"> Join this plan </span>
                                                                <iconify-icon icon="teenyicons:arrow-right-solid" className="align-middle fs-20 flex-shrink-0"></iconify-icon>
                                                            </a>
                                                            <p className="fw-bold text-light"> Plan Includes </p>
                                                            <ul className="list gap-3">
                                                                <li className="d-flex align-items-center gap-3">
                                                                    <span className="btn btn-icon btn-xsm bg-light bg-opacity-10 border border-light border-opacity-30 rounded-circle cursor-default text-light">
                                                                        <iconify-icon icon="clarity:check-line"></iconify-icon>
                                                                    </span>
                                                                    <p className="mb-0 text-light fs-14 fw-medium"> 25 Free Messages </p>
                                                                </li>
                                                                <li className="d-flex align-items-center gap-3">
                                                                    <span className="btn btn-icon btn-xsm bg-light bg-opacity-10 border border-light border-opacity-30 rounded-circle cursor-default text-light">
                                                                        <iconify-icon icon="clarity:check-line"></iconify-icon>
                                                                    </span>
                                                                    <p className="mb-0 text-light fs-14 fw-medium"> 1 Chatbot </p>
                                                                </li>
                                                                <li className="d-flex align-items-center gap-3">
                                                                    <span className="btn btn-icon btn-xsm bg-light bg-opacity-10 border border-light border-opacity-30 rounded-circle cursor-default text-light">
                                                                        <iconify-icon icon="clarity:check-line"></iconify-icon>
                                                                    </span>
                                                                    <p className="mb-0 text-light fs-14 fw-medium"> Basic Models </p>
                                                                </li>
                                                                <li className="d-flex align-items-center gap-3">
                                                                    <span className="btn btn-icon btn-xsm bg-light bg-opacity-10 border border-light border-opacity-30 rounded-circle cursor-default text-light">
                                                                        <iconify-icon icon="clarity:check-line"></iconify-icon>
                                                                    </span>
                                                                    <p className="mb-0 text-light fs-14 fw-medium"> 100 Captured Contacts </p>
                                                                </li>
                                                                <li className="d-flex align-items-center gap-3">
                                                                    <span className="btn btn-icon btn-xsm bg-light bg-opacity-10 border border-light border-opacity-30 rounded-circle cursor-default text-light">
                                                                        <iconify-icon icon="clarity:check-line"></iconify-icon>
                                                                    </span>
                                                                    <p className="mb-0 text-light fs-14 fw-medium"> Basic Support </p>
                                                                </li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                </div>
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
