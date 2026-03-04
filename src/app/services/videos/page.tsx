import Navbar from "@/components/Navbar";
import PageWrapper from "@/components/PageWrapper";
import VideoFeaturesMain from "@/components/homeMain/VideoFeaturesMain";
import VideoPlayerMain from "@/components/homeMain/VideoPlayerMain";
import VideoGeneratorMain from "@/components/homeMain/VideoGeneratorMain";
import CTASectionMain from "@/components/homeMain/CTASectionMain";
import FooterMain from "@/components/homeMain/FooterMain";

export default function VideoGeneratorPage() {
    return (
        <PageWrapper theme="home-4" bodyClass="bg-black">
            <div id="smooth-wrapper">
                <div id="smooth-content">
                    <Navbar />

                    {/* Service Hero */}
                    <div className="section-space-top section-space-sm-bottom bg-black">
                        <div className="container">
                            <div className="row justify-content-center">
                                <div className="col-lg-8 text-center pt-5 mt-5">
                                    <h1 className="text-light mb-4">AI Video Generator</h1>
                                    <p className="text-light text-opacity-70 fs-18 mb-0">
                                        Transform text prompts or static images into dynamic, professional-grade videos. From promotional clips to character animation in seconds.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <VideoPlayerMain />

                    <VideoFeaturesMain />

                    <VideoGeneratorMain />

                    <CTASectionMain />

                    <FooterMain />
                </div>
            </div>
        </PageWrapper>
    );
}
