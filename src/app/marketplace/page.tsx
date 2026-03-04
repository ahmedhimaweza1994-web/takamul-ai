import Navbar from "@/components/Navbar";
import PageWrapper from "@/components/PageWrapper";
import CTASectionMain from "@/components/homeMain/CTASectionMain";
import FooterMain from "@/components/homeMain/FooterMain";

export default function MarketplaceHubPage() {
    return (
        <PageWrapper theme="home-4" bodyClass="bg-black">
            <div id="smooth-wrapper">
                <div id="smooth-content">
                    <Navbar />

                    <div className="section-space-top section-space-sm-bottom bg-black">
                        <div className="container-fluid px-4 px-lg-6">

                            {/* Page Header Concept */}
                            <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end mb-8 border-bottom border-light border-opacity-10 pb-6 mt-lg-8">
                                <div>
                                    <div className="d-inline-flex align-items-center gap-2 px-3 py-2 bg-primary bg-opacity-10 text-primary rounded-pill mb-3 border border-primary border-opacity-25">
                                        <iconify-icon icon="solar:shop-bold-duotone" className="fs-18"></iconify-icon>
                                        <span className="fs-14 fw-medium text-uppercase tracking-wider">Agents & Automations</span>
                                    </div>
                                    <h1 className="text-light mb-2 fw-bold fs-1">AI Marketplace</h1>
                                    <p className="text-light text-opacity-70 fs-18 mb-0 max-text-10">
                                        Discover premium, community-built AI agents designed to supercharge your workflow.
                                    </p>
                                </div>
                                <div className="mt-4 mt-md-0 d-flex gap-3">
                                    <a href="/marketplace/sell" className="btn btn-outline-light border-opacity-10 hover-bg-light hover-bg-opacity-5 d-flex align-items-center gap-2 px-4 py-3 rounded-pill transition">
                                        <iconify-icon icon="solar:box-minimalistic-bold-duotone" className="fs-20"></iconify-icon>
                                        Become a Seller
                                    </a>
                                </div>
                            </div>

                            <div className="row g-6" style={{ minHeight: '80vh' }}>

                                {/* Static Sidebar Filters */}
                                <div className="col-lg-3 d-none d-lg-block">
                                    <div className="bg-light bg-opacity-5 border border-light border-opacity-10 p-5 rounded-4 h-100 sticky-top" style={{ top: '100px' }}>
                                        {/* Search Filter */}
                                        <div className="mb-6">
                                            <h6 className="text-light fw-semibold mb-3 fs-15 text-uppercase tracking-wider text-opacity-50">Search</h6>
                                            <div className="position-relative">
                                                <input type="text" className="form-control bg-black border-light border-opacity-10 text-light focus-ring focus-ring-primary py-3 ps-10" placeholder="Find agents..." />
                                                <iconify-icon icon="solar:minimalistic-magnifer-linear" className="position-absolute top-50 start-0 translate-middle-y ms-4 text-light text-opacity-50 fs-20"></iconify-icon>
                                            </div>
                                        </div>

                                        <hr className="border-light border-opacity-10 mb-6" />

                                        {/* Categories */}
                                        <div className="mb-6">
                                            <h6 className="text-light fw-semibold mb-3 fs-15 text-uppercase tracking-wider text-opacity-50">Categories</h6>
                                            <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
                                                <li>
                                                    <a href="#" className="d-flex align-items-center justify-content-between text-light text-decoration-none hover-text-primary transition py-1">
                                                        <span className="d-flex align-items-center gap-2">
                                                            <iconify-icon icon="solar:chart-square-bold-duotone" className="fs-18 text-primary"></iconify-icon>
                                                            Marketing
                                                        </span>
                                                        <span className="badge bg-light bg-opacity-10 text-light text-opacity-70 fw-normal rounded-pill">124</span>
                                                    </a>
                                                </li>
                                                <li>
                                                    <a href="#" className="d-flex align-items-center justify-content-between text-light text-opacity-70 text-decoration-none hover-text-light transition py-1">
                                                        <span className="d-flex align-items-center gap-2">
                                                            <iconify-icon icon="solar:code-folder-bold-duotone" className="fs-18"></iconify-icon>
                                                            Development
                                                        </span>
                                                        <span className="badge bg-light bg-opacity-10 text-light text-opacity-70 fw-normal rounded-pill">85</span>
                                                    </a>
                                                </li>
                                                <li>
                                                    <a href="#" className="d-flex align-items-center justify-content-between text-light text-opacity-70 text-decoration-none hover-text-light transition py-1">
                                                        <span className="d-flex align-items-center gap-2">
                                                            <iconify-icon icon="solar:headset-bold-duotone" className="fs-18"></iconify-icon>
                                                            Customer Support
                                                        </span>
                                                        <span className="badge bg-light bg-opacity-10 text-light text-opacity-70 fw-normal rounded-pill">42</span>
                                                    </a>
                                                </li>
                                                <li>
                                                    <a href="#" className="d-flex align-items-center justify-content-between text-light text-opacity-70 text-decoration-none hover-text-light transition py-1">
                                                        <span className="d-flex align-items-center gap-2">
                                                            <iconify-icon icon="solar:chat-line-bold-duotone" className="fs-18"></iconify-icon>
                                                            Sales & Lead Gen
                                                        </span>
                                                        <span className="badge bg-light bg-opacity-10 text-light text-opacity-70 fw-normal rounded-pill">216</span>
                                                    </a>
                                                </li>
                                                <li>
                                                    <a href="#" className="d-flex align-items-center justify-content-between text-light text-opacity-70 text-decoration-none hover-text-light transition py-1">
                                                        <span className="d-flex align-items-center gap-2">
                                                            <iconify-icon icon="solar:database-bold-duotone" className="fs-18"></iconify-icon>
                                                            Data Analysis
                                                        </span>
                                                        <span className="badge bg-light bg-opacity-10 text-light text-opacity-70 fw-normal rounded-pill">93</span>
                                                    </a>
                                                </li>
                                            </ul>
                                        </div>

                                        <hr className="border-light border-opacity-10 mb-6" />

                                        {/* Pricing Filter */}
                                        <div className="mb-6">
                                            <h6 className="text-light fw-semibold mb-3 fs-15 text-uppercase tracking-wider text-opacity-50">Pricing Model</h6>
                                            <div className="d-flex flex-column gap-2">
                                                <div className="form-check">
                                                    <input className="form-check-input bg-transparent border-light border-opacity-25" type="checkbox" id="priceAll" defaultChecked />
                                                    <label className="form-check-label text-light text-opacity-70 fs-15 mt-1" htmlFor="priceAll">All Models</label>
                                                </div>
                                                <div className="form-check">
                                                    <input className="form-check-input bg-transparent border-light border-opacity-25" type="checkbox" id="priceFree" />
                                                    <label className="form-check-label text-light text-opacity-70 fs-15 mt-1" htmlFor="priceFree">Free / Open Source</label>
                                                </div>
                                                <div className="form-check">
                                                    <input className="form-check-input bg-transparent border-light border-opacity-25" type="checkbox" id="priceOneOff" />
                                                    <label className="form-check-label text-light text-opacity-70 fs-15 mt-1" htmlFor="priceOneOff">One-Time Payment</label>
                                                </div>
                                                <div className="form-check">
                                                    <input className="form-check-input bg-transparent border-light border-opacity-25" type="checkbox" id="priceSub" />
                                                    <label className="form-check-label text-light text-opacity-70 fs-15 mt-1" htmlFor="priceSub">Subscription</label>
                                                </div>
                                            </div>
                                        </div>

                                        <hr className="border-light border-opacity-10 mb-6" />

                                        {/* Ratings Filter */}
                                        <div>
                                            <h6 className="text-light fw-semibold mb-3 fs-15 text-uppercase tracking-wider text-opacity-50">Minimum Rating</h6>
                                            <div className="d-flex flex-column gap-2">
                                                {[5, 4, 3].map((rating) => (
                                                    <div className="form-check d-flex align-items-center" key={rating}>
                                                        <input className="form-check-input bg-transparent border-light border-opacity-25 mt-0 me-2" type="radio" name="ratingRadio" id={`rating${rating}`} defaultChecked={rating === 4} />
                                                        <label className="form-check-label d-flex align-items-center gap-1 text-warning" htmlFor={`rating${rating}`}>
                                                            {Array.from({ length: 5 }).map((_, i) => (
                                                                <iconify-icon key={i} icon={i < rating ? "solar:star-bold" : "solar:star-outline"} className="fs-16"></iconify-icon>
                                                            ))}
                                                            <span className="text-light text-opacity-70 fs-14 ms-2">& Up</span>
                                                        </label>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Main Content Grid */}
                                <div className="col-12 col-lg-9">

                                    {/* Featured / Top App Banner */}
                                    <div className="position-relative overflow-hidden rounded-4 bg-primary bg-opacity-10 border border-primary border-opacity-25 mb-8 d-flex flex-column flex-md-row">
                                        <div className="p-6 p-md-8 flex-grow-1 z-2">
                                            <div className="d-inline-flex gap-2 mb-3">
                                                <span className="badge bg-warning text-dark fw-bold px-3 py-1 rounded-pill"><iconify-icon icon="solar:crown-bold" className="me-1"></iconify-icon> Editor's Choice</span>
                                            </div>
                                            <h2 className="text-light mb-3 fw-bold">Omni-Channel Lead Gen Bot</h2>
                                            <p className="text-light text-opacity-80 fs-16 mb-6 max-text-6">
                                                An advanced AI agent that scrapes, qualifies, and initiates personalized email outreach to prospects across LinkedIn and Twitter automatically.
                                            </p>
                                            <div className="d-flex align-items-center gap-4">
                                                <a href="/marketplace/agent-1" className="btn bg-gradient-1 border-0 text-light py-2 px-5 fw-medium rounded-pill shadow-lg">View Details</a>
                                                <span className="text-light fw-bold fs-4">$49<span className="fs-16 text-opacity-50 fw-normal">/mo</span></span>
                                            </div>
                                        </div>
                                        <div className="w-100 w-md-50 position-relative z-1 d-none d-md-block" style={{ minHeight: '300px' }}>
                                            <div className="position-absolute top-0 end-0 w-100 h-100" style={{ background: 'linear-gradient(90deg, #10052b 0%, transparent 100%)', zIndex: 1 }}></div>
                                            <img src="/assets/img/demo-img-3.png" alt="Lead Gen Bot Visualization" className="position-absolute top-0 end-0 w-100 h-100 object-fit-cover opacity-75" />
                                        </div>
                                    </div>

                                    {/* Action Header (Sort) */}
                                    <div className="d-flex justify-content-between align-items-center mb-6">
                                        <p className="text-light text-opacity-70 mb-0 fs-15">Showing <span className="text-light fw-semibold">24</span> verified agents</p>
                                        <div className="d-flex align-items-center gap-3">
                                            <span className="text-light text-opacity-50 fs-14">Sort by:</span>
                                            <select className="form-select form-select-sm bg-black border-light border-opacity-10 text-light py-2 px-3 focus-ring-0 shadow-none cursor-pointer w-auto">
                                                <option>Highest Rated</option>
                                                <option>Most Popular (Uses)</option>
                                                <option>Newest Arrivals</option>
                                                <option>Price: Low to High</option>
                                            </select>
                                        </div>
                                    </div>

                                    {/* Advanced Agent Grid */}
                                    <div className="row g-4">

                                        {/* Card 1 */}
                                        <div className="col-md-6 col-xl-4">
                                            <div className="card h-100 bg-light bg-opacity-5 border border-light border-opacity-10 rounded-4 overflow-hidden transition hover-bg-opacity-10 position-relative group">
                                                {/* Header Image/Gradient */}
                                                <div className="position-relative w-100" style={{ height: '140px', background: 'linear-gradient(135deg, #FF6B6B 0%, #8A2387 100%)' }}>
                                                    <div className="position-absolute bottom-0 start-0 w-100 p-4 d-flex justify-content-between align-items-end" style={{ background: 'linear-gradient(0deg, rgba(0,0,0,0.8) 0%, transparent 100%)' }}>
                                                        <div className="bg-black border border-light border-opacity-25 rounded-3 d-flex align-items-center justify-content-center" style={{ width: '56px', height: '56px', marginTop: '20px' }}>
                                                            <iconify-icon icon="solar:camera-square-bold-duotone" className="fs-32 text-light"></iconify-icon>
                                                        </div>
                                                        <span className="badge bg-black bg-opacity-50 border border-light border-opacity-25 text-light fs-12 mb-1"><iconify-icon icon="solar:star-bold" className="text-warning me-1"></iconify-icon> 4.9 (128)</span>
                                                    </div>
                                                </div>

                                                <div className="card-body p-5 d-flex flex-column gap-3">
                                                    <div>
                                                        <h5 className="text-light fw-bold mb-1 fs-5">InstaReel Creator Agent</h5>
                                                        <span className="text-primary fs-13 fw-medium">by VideoCrafters</span>
                                                    </div>

                                                    <p className="text-light text-opacity-70 fs-14 mb-0 flex-grow-1">
                                                        Automate your Instagram presence. This agent converts blog posts into highly engaging script, voiceover, and visual Reel formats.
                                                    </p>

                                                    <div className="d-flex flex-wrap gap-2 mt-2">
                                                        <span className="badge bg-light bg-opacity-10 text-light text-opacity-70 fw-normal">Video</span>
                                                        <span className="badge bg-light bg-opacity-10 text-light text-opacity-70 fw-normal">Social Media</span>
                                                    </div>
                                                </div>

                                                <div className="card-footer bg-transparent border-top border-light border-opacity-10 p-4 d-flex justify-content-between align-items-center">
                                                    <div>
                                                        <span className="text-light fw-bold fs-5">$19</span>
                                                        <span className="text-light text-opacity-50 fs-12 ms-1">/ mo</span>
                                                    </div>
                                                    <a href="/marketplace/agent-detail" className="btn btn-sm btn-outline-light border-opacity-10 hover-bg-light hover-bg-opacity-5 rounded-pill px-4 transition">Details</a>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Card 2 */}
                                        <div className="col-md-6 col-xl-4">
                                            <div className="card h-100 bg-light bg-opacity-5 border border-light border-opacity-10 rounded-4 overflow-hidden transition hover-bg-opacity-10 position-relative group">
                                                <div className="position-relative w-100" style={{ height: '140px', background: 'linear-gradient(135deg, #1fa2ff 0%, #12d8fa 50%, #a6ffcb 100%)' }}>
                                                    <div className="position-absolute bottom-0 start-0 w-100 p-4 d-flex justify-content-between align-items-end" style={{ background: 'linear-gradient(0deg, rgba(0,0,0,0.8) 0%, transparent 100%)' }}>
                                                        <div className="bg-black border border-light border-opacity-25 rounded-3 d-flex align-items-center justify-content-center" style={{ width: '56px', height: '56px', marginTop: '20px' }}>
                                                            <iconify-icon icon="solar:code-file-bold-duotone" className="fs-32 text-light"></iconify-icon>
                                                        </div>
                                                        <span className="badge bg-black bg-opacity-50 border border-light border-opacity-25 text-light fs-12 mb-1"><iconify-icon icon="solar:star-bold" className="text-warning me-1"></iconify-icon> 4.7 (84)</span>
                                                    </div>
                                                </div>

                                                <div className="card-body p-5 d-flex flex-column gap-3">
                                                    <div>
                                                        <h5 className="text-light fw-bold mb-1 fs-5">Senior React Reviewer</h5>
                                                        <span className="text-primary fs-13 fw-medium">by CodeStache</span>
                                                    </div>

                                                    <p className="text-light text-opacity-70 fs-14 mb-0 flex-grow-1">
                                                        Connect this directly to your GitHub repo. It performs deep AST analysis on PRs and leaves actionable comments on React anti-patterns.
                                                    </p>

                                                    <div className="d-flex flex-wrap gap-2 mt-2">
                                                        <span className="badge bg-light bg-opacity-10 text-light text-opacity-70 fw-normal">Development</span>
                                                        <span className="badge bg-light bg-opacity-10 text-light text-opacity-70 fw-normal">GitHub</span>
                                                    </div>
                                                </div>

                                                <div className="card-footer bg-transparent border-top border-light border-opacity-10 p-4 d-flex justify-content-between align-items-center">
                                                    <div>
                                                        <span className="text-success fw-bold fs-5">Free</span>
                                                    </div>
                                                    <a href="/marketplace/agent-detail" className="btn btn-sm btn-outline-light border-opacity-10 hover-bg-light hover-bg-opacity-5 rounded-pill px-4 transition">Install</a>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Card 3 */}
                                        <div className="col-md-6 col-xl-4">
                                            <div className="card h-100 bg-light bg-opacity-5 border border-light border-opacity-10 rounded-4 overflow-hidden transition hover-bg-opacity-10 position-relative group">
                                                <div className="position-relative w-100" style={{ height: '140px', background: 'linear-gradient(135deg, #f12711 0%, #f5af19 100%)' }}>
                                                    <div className="position-absolute bottom-0 start-0 w-100 p-4 d-flex justify-content-between align-items-end" style={{ background: 'linear-gradient(0deg, rgba(0,0,0,0.8) 0%, transparent 100%)' }}>
                                                        <div className="bg-black border border-light border-opacity-25 rounded-3 d-flex align-items-center justify-content-center" style={{ width: '56px', height: '56px', marginTop: '20px' }}>
                                                            <iconify-icon icon="solar:graph-up-bold-duotone" className="fs-32 text-light"></iconify-icon>
                                                        </div>
                                                        <span className="badge bg-black bg-opacity-50 border border-light border-opacity-25 text-light fs-12 mb-1"><iconify-icon icon="solar:star-bold" className="text-warning me-1"></iconify-icon> 5.0 (211)</span>
                                                    </div>
                                                </div>

                                                <div className="card-body p-5 d-flex flex-column gap-3">
                                                    <div>
                                                        <h5 className="text-light fw-bold mb-1 fs-5">SEO Data Analyzer</h5>
                                                        <span className="text-primary fs-13 fw-medium">by GrowthOps</span>
                                                    </div>

                                                    <p className="text-light text-opacity-70 fs-14 mb-0 flex-grow-1">
                                                        Ingest Google Search Console data via API and automatically generate weekly content gap reports and optimization quick-wins.
                                                    </p>

                                                    <div className="d-flex flex-wrap gap-2 mt-2">
                                                        <span className="badge bg-light bg-opacity-10 text-light text-opacity-70 fw-normal">Marketing</span>
                                                        <span className="badge bg-light bg-opacity-10 text-light text-opacity-70 fw-normal">Analytics</span>
                                                    </div>
                                                </div>

                                                <div className="card-footer bg-transparent border-top border-light border-opacity-10 p-4 d-flex justify-content-between align-items-center">
                                                    <div>
                                                        <span className="text-light fw-bold fs-5">$149</span>
                                                        <span className="badge bg-light bg-opacity-10 text-light ms-2 py-1 px-2 mb-1 border border-light border-opacity-10">One-Time</span>
                                                    </div>
                                                    <a href="/marketplace/agent-detail" className="btn btn-sm btn-outline-light border-opacity-10 hover-bg-light hover-bg-opacity-5 rounded-pill px-4 transition">Details</a>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Card 4 */}
                                        <div className="col-md-6 col-xl-4">
                                            <div className="card h-100 bg-light bg-opacity-5 border border-light border-opacity-10 rounded-4 overflow-hidden transition hover-bg-opacity-10 position-relative group">
                                                <div className="position-relative w-100" style={{ height: '140px', background: 'linear-gradient(135deg, #654ea3 0%, #eaafc8 100%)' }}>
                                                    <div className="position-absolute bottom-0 start-0 w-100 p-4 d-flex justify-content-between align-items-end" style={{ background: 'linear-gradient(0deg, rgba(0,0,0,0.8) 0%, transparent 100%)' }}>
                                                        <div className="bg-black border border-light border-opacity-25 rounded-3 d-flex align-items-center justify-content-center" style={{ width: '56px', height: '56px', marginTop: '20px' }}>
                                                            <iconify-icon icon="solar:user-speak-bold-duotone" className="fs-32 text-light"></iconify-icon>
                                                        </div>
                                                        <span className="badge bg-black bg-opacity-50 border border-light border-opacity-25 text-light fs-12 mb-1"><iconify-icon icon="solar:star-bold" className="text-warning me-1"></iconify-icon> 4.5 (62)</span>
                                                    </div>
                                                </div>

                                                <div className="card-body p-5 d-flex flex-column gap-3">
                                                    <div>
                                                        <h5 className="text-light fw-bold mb-1 fs-5">L1 Tech Support Bot</h5>
                                                        <span className="text-primary fs-13 fw-medium">by AutoSupport</span>
                                                    </div>

                                                    <p className="text-light text-opacity-70 fs-14 mb-0 flex-grow-1">
                                                        Connect your knowledge base. This agent acts as a first-line support rep on Intercom, resolving up to 60% of common queries instantly.
                                                    </p>

                                                    <div className="d-flex flex-wrap gap-2 mt-2">
                                                        <span className="badge bg-light bg-opacity-10 text-light text-opacity-70 fw-normal">Support</span>
                                                        <span className="badge bg-light bg-opacity-10 text-light text-opacity-70 fw-normal">RAG</span>
                                                    </div>
                                                </div>

                                                <div className="card-footer bg-transparent border-top border-light border-opacity-10 p-4 d-flex justify-content-between align-items-center">
                                                    <div>
                                                        <span className="text-light fw-bold fs-5">$69</span>
                                                        <span className="text-light text-opacity-50 fs-12 ms-1">/ mo</span>
                                                    </div>
                                                    <a href="/marketplace/agent-detail" className="btn btn-sm btn-outline-light border-opacity-10 hover-bg-light hover-bg-opacity-5 rounded-pill px-4 transition">Details</a>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Pagination */}
                                        <div className="col-12 mt-8">
                                            <nav className="d-flex justify-content-center">
                                                <ul className="pagination pagination-sm gap-2">
                                                    <li className="page-item disabled">
                                                        <a className="page-link bg-light bg-opacity-5 border-light border-opacity-10 text-light rounded-2 px-3 py-2 transition" href="#" tabIndex={-1}><iconify-icon icon="solar:alt-arrow-left-linear"></iconify-icon></a>
                                                    </li>
                                                    <li className="page-item active"><a className="page-link bg-primary border-primary text-light rounded-2 px-3 py-2" href="#">1</a></li>
                                                    <li className="page-item"><a className="page-link bg-light bg-opacity-5 border-light border-opacity-10 text-light hover-bg-primary hover-text-light rounded-2 px-3 py-2 transition" href="#">2</a></li>
                                                    <li className="page-item"><a className="page-link bg-light bg-opacity-5 border-light border-opacity-10 text-light hover-bg-primary hover-text-light rounded-2 px-3 py-2 transition" href="#">3</a></li>
                                                    <li className="page-item">
                                                        <a className="page-link bg-light bg-opacity-5 border-light border-opacity-10 text-light hover-bg-primary hover-text-light rounded-2 px-3 py-2 transition" href="#"><iconify-icon icon="solar:alt-arrow-right-linear"></iconify-icon></a>
                                                    </li>
                                                </ul>
                                            </nav>
                                        </div>

                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <CTASectionMain />

                    <FooterMain />
                </div>
            </div>
        </PageWrapper>
    );
}
