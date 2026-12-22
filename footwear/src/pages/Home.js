
import React, { useState, useEffect } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { getProducts } from '../services/ProductService';
import '../styles/Home.css';

function Home() {
  const slides = [
    {
      background: '/images/slider-1.webp',
      textImage: '/images/blue_text-min.webp',
      shoeImage: '/images/blue_shoe-min.webp',
      description: 'Step into style! Where every move makes a statement.'
    },
    {
      background: '/images/slider-2.webp',
      textImage: '/images/re_run-min-1.webp',
      shoeImage: '/images/red_shoe-min-1-1.webp',
      description: 'Fashion that fits your stride! Confidence starts at your feet.'
    },
    {
      background: '/images/slider-3.webp',
      textImage: '/images/run_text.webp',
      shoeImage: '/images/yellow-shoe.webp',
      description: 'Every step tells your story! Make it unforgettable.'
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  // Product API States
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch Products from Backend
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (error) {
        console.error('Product Fetch Error:', error);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Automatic Slider
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [slides.length]);

  // Next Slide
  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  // Previous Slide
  const prevSlide = () => {
    setCurrentSlide((prev) =>
      (prev - 1 + slides.length) % slides.length
    );
  };

  const activeSlide = slides[currentSlide];

  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div
          className="hero-slide"
          style={{
            backgroundImage: `url("${activeSlide.background}")`
          }}
        >
          <div className="hero-content" key={`content-${currentSlide}`}>
            <p className="hero-small-title">OUR EXCLUSIVE</p>

            <h1>Adidas Campus</h1>

            <p className="hero-description">
              {activeSlide.description}
            </p>

            <a href="/shop" className="hero-button">
              VIEW COLLECTIONS
            </a>
          </div>

          <div className="hero-price">
            ₹3400
          </div>

          <img
            key={`text-${currentSlide}`}
            src={activeSlide.textImage}
            alt=""
            className="hero-text-image"
          />

          <img
            key={`shoe-${currentSlide}`}
            src={activeSlide.shoeImage}
            alt="Adidas Campus Shoe"
            className="hero-shoe"
          />

          <button
            className="hero-arrow hero-prev"
            onClick={prevSlide}
            aria-label="Previous slide"
          >
            <FiChevronLeft />
          </button>

          <button
            className="hero-arrow hero-next"
            onClick={nextSlide}
            aria-label="Next slide"
          >
            <FiChevronRight />
          </button>

          <div className="hero-dots">
            {slides.map((slide, index) => (
              <button
                key={index}
                className={`hero-dot ${
                  currentSlide === index ? 'active' : ''
                }`}
                onClick={() => setCurrentSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Most Popular Products */}
      <section className="popular-products">
        <div className="popular-heading">
          <p>OUR COLLECTION</p>
          <h2>Most Popular Products</h2>
        </div>

        {loading ? (
          <p className="product-message">Loading products...</p>
        ) : products.length === 0 ? (
          <p className="product-message">
            No products available yet.
          </p>
        ) : (
          <div className="popular-product-grid">
            {products.map((product) => (
              <div className="popular-product-card" key={product._id}>
                <div className="popular-product-image">
                  {product.images && product.images.length > 0 ? (
                    <img
                      src={product.images[0]}
                      alt={product.name}
                    />
                  ) : (
                    <div className="product-image-placeholder">
                      STEPORA
                    </div>
                  )}
                </div>

                <div className="popular-product-info">
                  <p className="popular-product-brand">
                    {product.category}
                  </p>

                  <h3>{product.name}</h3>

                  <div className="popular-product-price">
                    <span>₹{product.price}</span>

                    {product.originalPrice > product.price && (
                      <del>₹{product.originalPrice}</del>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}

export default Home;