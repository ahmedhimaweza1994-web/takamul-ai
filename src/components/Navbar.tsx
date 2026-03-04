"use client";

import { servicesMenuItems, marketplaceMenuItems, pagesMenuItems } from "@/data/navigation";

interface NavbarProps {
    theme?: "home-3" | "home-4" | "home-6";
}

export default function Navbar({ theme = "home-3" }: NavbarProps) {
    const logoLight = "assets/img/logo-light.png";
    const logoDark =
        theme === "home-4"
            ? "assets/img/logo-purple.png"
            : theme === "home-6"
                ? "assets/img/logo-red.png"
                : "assets/img/logo-light.png";

    const signUpClass =
        theme === "home-4"
            ? "btn btn-sm btn-primary order-lg-2 text-light fw-medium rounded-pill"
            : theme === "home-6"
                ? "btn btn-sm btn-primary order-lg-2 text-light fw-medium rounded-pill"
                : "btn btn-sm btn-primary order-lg-2 text-dark fw-medium rounded-pill";

    return (
        <nav className="navbar navbar-expand-lg primary-header primary-header--transparent-light-alt primary-header--fixed top-0">
            <div className="container align-items-lg-center">
                <a className="logo text-decoration-none d-flex align-items-center gap-2" href="/">
                    <div className="bg-primary text-light d-flex align-items-center justify-content-center rounded" style={{ width: '36px', height: '36px' }}>
                        <iconify-icon icon="solar:widget-5-bold-duotone" className="fs-20"></iconify-icon>
                    </div>
                    <span className="fs-24 fw-bold text-light mb-0 d-none d-sm-block">Takamul<span className="text-primary ms-1">AI</span></span>
                </a>
                <button
                    className="navbar-toggler border-0"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbar0"
                    aria-controls="navbar0"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <iconify-icon icon="solar:hamburger-menu-line-duotone"></iconify-icon>
                </button>
                <div className="collapse navbar-collapse" id="navbar0">
                    <ul className="navbar-nav flex-grow-1 justify-content-center mx-lg-4 mb-2 mb-lg-0">
                        {/* Home Menu (Stand-alone link) */}
                        <li className="nav-item">
                            <a className="nav-link active" aria-current="page" href="/">
                                Home
                            </a>
                        </li>

                        {/* Services Mega Menu */}
                        <li className="nav-item has-sub-menu navigation-0">
                            <a className="nav-link" aria-current="page" href="#">
                                Services
                            </a>
                            <ul className="navigation-0__menu">
                                {servicesMenuItems.map((item: { href: string; img: string; title: string }, i: number) => (
                                    <li key={i} className="navigation-0__menu-list">
                                        <a href={item.href} className="link navigation-0__menu-link">
                                            <img src={item.img} alt="image" className="navigation-0__menu-img" />
                                            <span className="navigation-0__menu-title"> {item.title} </span>
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </li>

                        {/* Apps Link */}
                        <li className="nav-item">
                            <a className="nav-link" aria-current="page" href="/apps">
                                Apps
                            </a>
                        </li>

                        {/* Marketplace Menu */}
                        <li className="nav-item has-sub-menu navigation-1">
                            <a className="nav-link" aria-current="page" href="/marketplace">
                                Marketplace
                            </a>
                            <ul className="navigation-1__menu">
                                {marketplaceMenuItems.map((item: { href: string; label: string }, i: number) => (
                                    <li key={i} className="navigation-1__menu-list">
                                        <a href={item.href} className="link navigation-1__menu-link">
                                            {" "}{item.label}{" "}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </li>

                        {/* Pages Menu */}
                        <li className="nav-item has-sub-menu navigation-1">
                            <a className="nav-link" aria-current="page" href="#">
                                Pages
                            </a>
                            <ul className="navigation-1__menu">
                                {pagesMenuItems.map((item: { href: string; label: string }, i: number) => (
                                    <li key={i} className="navigation-1__menu-list">
                                        <a href={item.href} className="link navigation-1__menu-link">
                                            {" "}{item.label}{" "}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </li>
                    </ul>

                    {/* Right Side */}
                    <div className="d-flex align-items-center gap-3 ms-lg-auto">
                        <a href="/login" className="btn btn-outline-light border-opacity-10 d-none d-lg-inline-flex hover-bg-light hover-bg-opacity-5 fs-15 transition">
                            Login
                        </a>
                        <a href="/signup" className="btn bg-gradient-1 text-light border-0 d-none d-lg-inline-flex hover-bg-primary fs-15 shadow-sm transition">
                            Sign Up
                        </a>
                        <div className="dropdown dropdown-modifier dropdown-xsm order-lg-1 theme-settings">
                            <button
                                className="btn dropdown-toggle px-4 px-lg-0 fs-14 border-0 align-items-center gap-1"
                                type="button"
                                data-bs-toggle="dropdown"
                                aria-haspopup="true"
                                aria-expanded="false"
                            >
                                <iconify-icon id="themeDropdownIcon" icon="bi:sun"></iconify-icon>
                            </button>
                            <ul className="dropdown-menu dropdown-menu-end dropdown-menu-light mw-unset">
                                <li>
                                    <button type="button" className="dropdown-item d-flex align-items-center gap-2 fs-14" id="lightTheme">
                                        <span className="d-block flex-shrink-0"><iconify-icon icon="bi:sun"></iconify-icon></span>
                                        <span className="d-block flex-grow-1"> Light </span>
                                    </button>
                                </li>
                                <li>
                                    <button type="button" className="dropdown-item d-flex align-items-center gap-2 fs-14" id="darkTheme">
                                        <span className="d-block flex-shrink-0"><iconify-icon icon="bi:moon-stars"></iconify-icon></span>
                                        <span className="d-block flex-grow-1"> Dark </span>
                                    </button>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
}
