import Navbar from "@/components/Navbar";
import PageWrapper from "@/components/PageWrapper";

// Home 4 Base
import HeroMain from "@/components/homeMain/HeroMain";
import AboutCardsMain from "@/components/homeMain/AboutCardsMain";
import TickerBandMain from "@/components/homeMain/TickerBandMain";
import FeatureSectionMain from "@/components/homeMain/FeatureSectionMain";
import PortfolioGalleryMain from "@/components/homeMain/PortfolioGalleryMain";
import UsageStatsMain from "@/components/homeMain/UsageStatsMain";
import PricingSectionMain from "@/components/homeMain/PricingSectionMain";
import TestimonialSectionMain from "@/components/homeMain/TestimonialSectionMain";
import CTASectionMain from "@/components/homeMain/CTASectionMain";
import FooterMain from "@/components/homeMain/FooterMain";

// Home 6 Video
import VideoFeaturesMain from "@/components/homeMain/VideoFeaturesMain";
import VideoPlayerMain from "@/components/homeMain/VideoPlayerMain";
import VideoGeneratorMain from "@/components/homeMain/VideoGeneratorMain";

// Home 3 Code
import CodePreviewMain from "@/components/homeMain/CodePreviewMain";
import IntegrationToolsMain from "@/components/homeMain/IntegrationToolsMain";
import FAQSectionMain from "@/components/homeMain/FAQSectionMain";

export default function HomeMainPage() {
    return (
        <PageWrapper theme="home-4" bodyClass="bg-black">
            <div id="smooth-wrapper">
                <div id="smooth-content">
                    <Navbar />

                    {/* Hero & Capability Cards */}
                    <HeroMain />
                    <AboutCardsMain />
                    <TickerBandMain />

                    {/* Image Generation Area */}
                    <FeatureSectionMain />
                    <PortfolioGalleryMain />

                    {/* Video Generation Area */}
                    <VideoFeaturesMain />
                    <VideoPlayerMain />
                    <VideoGeneratorMain />

                    {/* Code Generation Area */}
                    <CodePreviewMain />
                    <IntegrationToolsMain />

                    {/* Trust & Conversion Area */}
                    <UsageStatsMain />
                    <PricingSectionMain />
                    <TestimonialSectionMain />
                    <FAQSectionMain />
                    <CTASectionMain />

                    <FooterMain />
                </div>
            </div>
        </PageWrapper>
    );
}
