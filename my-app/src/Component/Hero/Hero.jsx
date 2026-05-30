import { useEffect, useState } from "react";
import slides from "./HeroData";
import "./Hero.css";

function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) =>
        prev === slides.length - 1 ? 0 : prev + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (<>
  
 
    
    <section className="hero-section" id="shop">

      <div className="container">
<div className="floating-shape shape-1"></div>

        <div className="row align-items-center min-vh-100">

          {/* LEFT */}

          <div className="col-lg-6">
 <div key={currentSlide} className="hero-content">
            <div className="hero-badge">
  <span className="badge-dot"></span>
  <span>{slides[currentSlide].badge}</span>
   </div>

            <h1 className="hero-title">
              {slides[currentSlide].title1}
              <br />

              <span className="highlight">
                {slides[currentSlide].highlight}
              </span>

              <br />

              {slides[currentSlide].title2}
            </h1>

            <p className="hero-description">
              {slides[currentSlide].description}
            </p>

            <div className="hero-buttons">

              <button className="btn-shop">
                Shop Now →
              </button>

              <button className="btn-explore">
                Explore Collection
              </button>
</div>
            </div>

            <div className="dots">

              {slides.map((_, index) => (
                <span
                  key={index}
                  className={
                    currentSlide === index
                      ? "dot active"
                      : "dot"
                  }
                  onClick={() => setCurrentSlide(index)}
                ></span>
              ))}

            </div>

          </div>

          {/* RIGHT */}

          <div className="col-lg-6 text-center">

            <div className="image-wrapper">

              <img key={currentSlide} src={slides[currentSlide].image} className="hero-image"/>
<div className="season-tag">IN SEASON</div>
            </div>

          </div>

        </div>

      </div>
    </section>
 
     </>
  );
}

export default Hero;