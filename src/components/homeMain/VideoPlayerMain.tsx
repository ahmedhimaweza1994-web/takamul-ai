export default function VideoPlayerMain() {
  return (
    <>
      <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-md-10">
                            <div className="d-block position-relative z-1 rounded-3 overflow-hidden video-player  gsap-zoom" data-scroll-trigger="true" data-scrub="true" data-scale="0.75">
                                <video autoPlay loop muted playsInline src="/assets/img/ai-video.mp4" className="w-100 h-100 object-fit-cover position-absolute top-0 bottom-0 start-0 end-0 video-player__is"></video>
                            </div>
                        </div>
                    </div>
                </div>
    </>
  );
}
