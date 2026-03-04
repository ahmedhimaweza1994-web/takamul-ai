"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Re-initializes all template JavaScript functionality after React hydration.
 * 
 * The original app.js runs on DOMContentLoaded, which fires before React
 * hydrates the page. This component re-triggers the initialization after
 * React has finished rendering, ensuring all GSAP animations, Swiper sliders,
 * scrollers, and other interactive features work correctly.
 */
export default function AnimationInitializer() {
    const pathname = usePathname();

    useEffect(() => {
        // Wait a short tick for DOM to settle after React hydration
        const timer = setTimeout(() => {
            reinitialize();
        }, 100);

        return () => clearTimeout(timer);
    }, [pathname]);

    return null;
}

function reinitialize() {
    // Check if GSAP and required plugins are loaded
    if (typeof window === "undefined") return;
    const w = window as any;
    const gsap = w.gsap;
    const ScrollTrigger = w.ScrollTrigger;
    const ScrollSmoother = w.ScrollSmoother;
    const SplitText = w.SplitText;
    const Flip = w.Flip;
    const DrawSVGPlugin = w.DrawSVGPlugin;
    const Swiper = w.Swiper;

    if (!gsap) {
        // GSAP not loaded yet, retry in a bit
        setTimeout(reinitialize, 300);
        return;
    }

    // Register plugins if not already registered
    try {
        gsap.registerPlugin(ScrollTrigger, Flip, SplitText, DrawSVGPlugin, ScrollSmoother);
    } catch (e) {
        // Some plugins may not be available
    }

    // Kill existing ScrollTrigger instances to prevent duplicates
    if (ScrollTrigger) {
        ScrollTrigger.getAll().forEach((t: any) => t.kill());
        ScrollTrigger.refresh();
    }

    // ---- Scroller-X Duplication ----
    document.querySelectorAll(".scroller-x").forEach((scroller: any) => {
        if (scroller.dataset.duplicated === "true") return;
        const scrollerInner = scroller.querySelector(".scroller-x__list");
        if (!scrollerInner) return;
        const scrollerContent = Array.from(scrollerInner.children);
        if (!scrollerContent.length) return;
        const fragment = document.createDocumentFragment();
        scrollerContent.forEach((item: any) => {
            fragment.appendChild(item.cloneNode(true));
        });
        scrollerInner.appendChild(fragment);
        scroller.dataset.duplicated = "true";
    });

    // ---- Scroller-Y Duplication ----
    document.querySelectorAll(".scroller-y").forEach((scroller: any) => {
        if (scroller.dataset.duplicated === "true") return;
        const scrollerInner = scroller.querySelector(".scroller-y__list");
        if (!scrollerInner) return;
        const scrollerContent = Array.from(scrollerInner.children);
        if (!scrollerContent.length) return;
        const fragment = document.createDocumentFragment();
        scrollerContent.forEach((item: any) => {
            fragment.appendChild(item.cloneNode(true));
        });
        scrollerInner.appendChild(fragment);
        scroller.dataset.duplicated = "true";
    });

    // ---- Swiper Sliders ----
    if (Swiper) {
        // Testimonial Slider 3 (Home-3)
        const ts3 = document.querySelector(".testimonial-slider-3__is");
        if (ts3 && !(ts3 as any).swiper) {
            new Swiper(ts3, {
                loop: true,
                autoplay: { delay: 3000 },
                slidesPerView: 1,
                effect: "fade",
                fadeEffect: { crossFade: true },
            });
        }

        // Testimonial Slider 1
        const ts1 = document.querySelector(".testimonial-slider-1");
        if (ts1 && !(ts1 as any).swiper) {
            new Swiper(ts1, {
                loop: true,
                centeredSlides: true,
                centeredSlidesBounds: true,
                speed: 1000,
                autoplay: { delay: 3000, disableOnInteraction: false },
                slidesPerView: 1,
                breakpoints: { 768: { slidesPerView: 2 }, 992: { slidesPerView: 3 }, 1400: { slidesPerView: 4 }, 1920: { slidesPerView: 5 } },
            });
        }

        // Testimonial Slider 2
        const ts2 = document.querySelector(".testimonial-slider-2");
        if (ts2 && !(ts2 as any).swiper) {
            new Swiper(ts2, {
                loop: true,
                centeredSlides: true,
                centeredSlidesBounds: true,
                speed: 1000,
                autoplay: { delay: 3000, disableOnInteraction: false, reverseDirection: true },
                slidesPerView: 1,
                breakpoints: { 768: { slidesPerView: 2 }, 992: { slidesPerView: 3 }, 1400: { slidesPerView: 4 }, 1920: { slidesPerView: 5 } },
            });
        }

        // Testimonial Slider 4
        const ts4 = document.querySelector(".testimonial-slider-4");
        const ts4Thumb = document.querySelector(".testimonial-slider-4__thumb");
        if (ts4 && ts4Thumb && !(ts4 as any).swiper) {
            const thumbSwiper = new Swiper(ts4Thumb, {
                loop: true, spaceBetween: 16, slidesPerView: 1, freeMode: true, watchSlidesProgress: true,
                centeredSlides: true, centeredSlidesBounds: true, centerInsufficientSlides: true,
                breakpoints: { 576: { slidesPerView: 2 }, 768: { slidesPerView: 3 } },
            });
            new Swiper(ts4, {
                loop: true, slidesPerView: 1, autoplay: { delay: 3000 },
                effect: "fade", fadeEffect: { crossFade: true },
                thumbs: { swiper: thumbSwiper },
            });
        }

        // Apps Gallery Slider
        const appsSliders = document.querySelectorAll(".apps-gallery-slider");
        appsSliders.forEach((slider) => {
            if (!(slider as any).swiper) {
                new Swiper(slider, {
                    loop: false,
                    spaceBetween: 24,
                    speed: 800,
                    slidesPerView: 1.5, // Default for mobile
                    navigation: {
                        nextEl: '.swiper-button-next',
                        prevEl: '.swiper-button-prev',
                    },
                    // Adjusted items per breakpoint for larger cards
                    breakpoints: {
                        576: { slidesPerView: 2.5 },
                        768: { slidesPerView: 3.2 },
                        992: { slidesPerView: 4.2 },
                        1200: { slidesPerView: 5.2 }
                    },
                });
            }
        });
    }

    // ---- Orbit Animation ----
    document.querySelectorAll(".orbit").forEach((orbitContainer: any) => {
        if (orbitContainer.dataset.orbitInit === "true") return;
        const planet = orbitContainer.querySelector(".orbit__planet");
        if (!planet) return;

        let radiusInPixels: number;
        const calculateRadius = () => {
            radiusInPixels = orbitContainer.offsetWidth * 0.5;
        };
        calculateRadius();

        orbitContainer.innerHTML = "";
        for (let i = 0; i < 6; i++) {
            const p = document.createElement("span");
            p.classList.add("orbit__planet");
            orbitContainer.appendChild(p);
        }

        const tl = gsap.timeline({ repeat: -1 });
        tl.to(orbitContainer, {
            rotation: 360,
            duration: 30,
            ease: "linear",
            onUpdate: function (this: any) {
                const children = orbitContainer.children;
                for (let i = 0; i < children.length; i++) {
                    const angle = (i * 360) / 6 + this.progress() * 360;
                    const x = radiusInPixels * Math.cos((angle * Math.PI) / 180);
                    const y = radiusInPixels * Math.sin((angle * Math.PI) / 180);
                    (children[i] as HTMLElement).style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
                }
            },
        });

        orbitContainer.dataset.orbitInit = "true";
    });

    // ---- GSAP Animations (desktop only) ----
    const mm = gsap.matchMedia();
    mm.add("(min-width: 992px)", () => {
        // ScrollSmoother
        try {
            if (ScrollSmoother && document.getElementById("smooth-wrapper")) {
                ScrollSmoother.create({
                    wrapper: "#smooth-wrapper",
                    content: "#smooth-content",
                    smooth: 1.5,
                    effects: true,
                    normalizeScroll: true,
                    smoothTouch: 0.1,
                });
            }
        } catch (e) {
            // ScrollSmoother may fail silently
        }

        // Text Animation
        const textItems = gsap.utils.toArray(".gsap-text-animation") as HTMLElement[];
        textItems.forEach((item) => {
            if ((item as any).dataset.gsapInit === "true") return;
            const scrollTriggerSupport = item.dataset.scrollTrigger;
            const animationStart = item.dataset.start || "90%";
            const animationEnd = item.dataset.end || "25%";
            const animationStagger = item.dataset.stagger || "0.05";
            const animationDuration = item.dataset.duration || "1";
            const animationDelay = item.dataset.delay || "0";
            const animationY = item.dataset.y || "50";
            const animationOpacity = item.dataset.opacity || "0";
            const splitType = item.dataset.splitType || "chars";

            if (!SplitText) return;
            const textSplit = new SplitText(item, { type: splitType });
            let itemsToAnimate: any[];
            if (splitType === "chars") itemsToAnimate = textSplit.chars;
            else if (splitType === "words") itemsToAnimate = textSplit.words;
            else if (splitType === "lines") itemsToAnimate = textSplit.lines;
            else return;

            if (!itemsToAnimate.length) { textSplit.revert(); return; }

            const tl = scrollTriggerSupport
                ? gsap.timeline({ scrollTrigger: { trigger: item, start: `clamp(top ${animationStart})`, end: `clamp(bottom ${animationEnd})`, once: true } })
                : gsap.timeline();

            tl.from(itemsToAnimate, {
                opacity: parseFloat(animationOpacity),
                delay: parseFloat(animationDelay),
                yPercent: parseFloat(animationY),
                duration: parseFloat(animationDuration),
                stagger: parseFloat(animationStagger),
                ease: "back.out",
                onComplete: () => textSplit.revert(),
            });

            (item as any).dataset.gsapInit = "true";
        });

        // Fade In Animation
        const fadeInItems = gsap.utils.toArray(".gsap-fade-in") as HTMLElement[];
        fadeInItems.forEach((item) => {
            if ((item as any).dataset.gsapInit === "true") return;
            const scrollTriggerSupport = item.dataset.scrollTrigger;
            const animationStart = item.dataset.start || "90%";
            const animationEnd = item.dataset.end || "25%";
            const animationDelay = item.dataset.delay || "0";
            const animationY = item.dataset.y || "0";
            const animationX = item.dataset.x || "0";
            const animationOpacity = item.dataset.opacity || "0";
            const animationDuration = item.dataset.duration || "1";

            const tl = scrollTriggerSupport
                ? gsap.timeline({ scrollTrigger: { trigger: item, start: `clamp(top ${animationStart})`, end: `clamp(bottom ${animationEnd})`, once: true } })
                : gsap.timeline();

            tl.from(item, {
                opacity: parseFloat(animationOpacity),
                yPercent: parseFloat(animationY),
                xPercent: parseFloat(animationX),
                delay: parseFloat(animationDelay),
                duration: parseFloat(animationDuration),
                ease: "back.out",
            });

            (item as any).dataset.gsapInit = "true";
        });

        // Image Reveal Animation
        const imageContainers = gsap.utils.toArray(".gsap-image-reveal") as HTMLElement[];
        imageContainers.forEach((image) => {
            if ((image as any).dataset.gsapInit === "true") return;
            const revealImage = image.querySelector("img");
            if (!revealImage) return;
            const scrollTriggerSupport = image.dataset.scrollTrigger;
            const animationStart = image.dataset.start || "90%";
            const animationEnd = image.dataset.end || "25%";

            const tl = scrollTriggerSupport
                ? gsap.timeline({ scrollTrigger: { trigger: image, start: `clamp(top ${animationStart})`, end: `clamp(bottom ${animationEnd})`, once: true } })
                : gsap.timeline();

            tl.set(image, { autoAlpha: 1 });
            tl.from(image, { xPercent: -100, duration: 1.5, ease: "power2.out" });
            tl.from(revealImage, { xPercent: 100, ease: "power2.out", scale: 1.5, duration: 1.5, delay: -1.5 });

            (image as any).dataset.gsapInit = "true";
        });

        // Path Animations
        const paths2 = gsap.utils.toArray(".path-2") as HTMLElement[];
        paths2.forEach((path) => {
            if ((path as any).dataset.gsapInit === "true") return;
            if (!DrawSVGPlugin) return;
            gsap.timeline({
                scrollTrigger: { trigger: path, start: "clamp(top 90%)", end: "clamp(bottom 25%)", once: true },
            }).from(path, { drawSVG: 0, duration: 2 });
            (path as any).dataset.gsapInit = "true";
        });

        const paths1 = gsap.utils.toArray(".path-1") as HTMLElement[];
        paths1.forEach((path) => {
            if ((path as any).dataset.gsapInit === "true") return;
            if (!DrawSVGPlugin) return;
            gsap.timeline({
                scrollTrigger: { trigger: path, start: "clamp(top 90%)", end: "clamp(bottom 25%)", once: true },
            }).from(path, { drawSVG: "100% 100%", duration: 2 });
            (path as any).dataset.gsapInit = "true";
        });

        // Zoom Animation
        const zoomItems = gsap.utils.toArray(".gsap-zoom") as HTMLElement[];
        zoomItems.forEach((item) => {
            if ((item as any).dataset.gsapInit === "true") return;
            const scrollTriggerSupport = item.dataset.scrollTrigger;
            const animationStart = item.dataset.start || "90%";
            const animationEnd = item.dataset.end || "25%";
            const animationOpacity = item.dataset.opacity || "1";
            const animationScale = item.dataset.scale || "1";

            const tl = scrollTriggerSupport
                ? gsap.timeline({ scrollTrigger: { trigger: item, start: `clamp(top ${animationStart})`, end: `clamp(bottom ${animationEnd})`, once: true } })
                : gsap.timeline();

            tl.from(item, { opacity: parseFloat(animationOpacity), scale: parseFloat(animationScale) });
            (item as any).dataset.gsapInit = "true";
        });
    });
}
