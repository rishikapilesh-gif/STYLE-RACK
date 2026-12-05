export default function SareeVideo() {
  return (
    <div className="hr-video-showcase">
      <div className="hr-video-header">
        <span className="sr-eyebrow">Boutique Showcase Film</span>
        <h3>Craftsmanship in Motion</h3>
      </div>

      {/* CSS 16:9 Crop Wrapper isolating only the inline website footage */}
      <div className="hr-video-frame">
        <div className="hr-video-crop">
          <video
            className="hr-video-el"
            src="/videos/heritage-weaving.mp4"
            autoPlay
            muted
            loop
            playsInline
            aria-label="StyleRack heritage saree weaving and boutique showcase"
          />
        </div>
      </div>
    </div>
  );
}
