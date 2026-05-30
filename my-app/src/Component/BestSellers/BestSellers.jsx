import { useState } from "react";
import products from "../../data/Products";
import "./BestSellers.css";

function BestSellers() {

  const [currentIndex, setCurrentIndex] =
    useState(0);

  const sliderProducts = [
    ...products,
    ...products,
  ];

  const nextSlide = () => {

    if (
      currentIndex <
      sliderProducts.length - 4
    ) {

      setCurrentIndex(
        currentIndex + 1
      );

    }

  };

  const prevSlide = () => {

    if (currentIndex > 0) {

      setCurrentIndex(
        currentIndex - 1
      );

    }

  };

  return (

    <section className="best-section">

      <div className="container">

        <div className="best-header">

          <div>

            <p>
              BEST SELLERS
            </p>

            <h2>
              Loved by romantics
              everywhere
            </h2>

          </div>

          <div className="slider-arrows">

            <button
              onClick={prevSlide}
            >
              ←
            </button>

            <button
              onClick={nextSlide}
            >
              →
            </button>

          </div>

        </div>

        <div className="slider-wrapper">

          <div
            className="slider-track"
            style={{
              transform:
                `translateX(-${
                  currentIndex * 320
                }px)`
            }}
          >

            {sliderProducts.map(
              (product, index) => (

                <div
                  key={`${product.id}-${index}`}
                  className="best-card"
                >

                  <img
                    src={product.image}
                    alt={product.name}
                  />

                  <h4>
                    {product.name}
                  </h4>

                  <span>
                    ${product.price}
                  </span>

                </div>

              )
            )}

          </div>

        </div>

      </div>

    </section>

  );

}

export default BestSellers;