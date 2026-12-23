import React, { useState, useEffect } from "react";
import {
  FiChevronLeft,
  FiChevronRight,
  FiShoppingBag,
  FiTruck,
  FiShield,
  FiRefreshCw,
  FiHeadphones,
} from "react-icons/fi";
import { getProducts } from "../services/ProductService";
import "../styles/Home.css";

function Home() {
  const slides = [
    {
      background: "/images/slider-1.webp",
      textImage: "/images/blue_text-min.webp",
      shoeImage: "/images/blue_shoe-min.webp",
      description: "Step into style! Where every move makes a statement.",
    },
    {
      background: "/images/slider-2.webp",
      textImage: "/images/re_run-min-1.webp",
      shoeImage: "/images/red_shoe-min-1-1.webp",
      description:
        "Fashion that fits your stride! Confidence starts at your feet.",
    },
    {
      background: "/images/slider-3.webp",
      textImage: "/images/run_text.webp",
      shoeImage: "/images/yellow-shoe.webp",
      description: "Every step tells your story! Make it unforgettable.",
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [addedProductId, setAddedProductId] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (error) {
        console.error("Product Fetch Error:", error);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  // Add product to local cart
  const addToCart = (product) => {
    try {
      const existingCart = JSON.parse(
        localStorage.getItem("steporaCart") || "[]"
      );

      const existingProduct = existingCart.find(
        (item) => item._id === product._id
      );

      if (existingProduct) {
        existingProduct.quantity += 1;
      } else {
        existingCart.push({
          ...product,
          quantity: 1,
        });
      }

      localStorage.setItem("steporaCart", JSON.stringify(existingCart));

      setAddedProductId(product._id);

      setTimeout(() => {
        setAddedProductId(null);
      }, 1500);
    } catch (error) {
      console.error("Add to Cart Error:", error);
    }
  };

  const activeSlide = slides[currentSlide];

  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div
          className="hero-slide"
          style={{
            backgroundImage: `url("${activeSlide.background}")`,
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

          <div className="hero-price">₹3400</div>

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
                  currentSlide === index ? "active" : ""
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
            {products.slice(0, 4).map((product) => (
              <div
                className="popular-product-card"
                key={product._id}
              >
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

                  <button
                    className="add-to-cart-btn"
                    onClick={() => addToCart(product)}
                  >
                    <FiShoppingBag />
                    {addedProductId === product._id
                      ? "ADDED TO CART"
                      : "ADD TO CART"}
                  </button>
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

      {/* Why Choose STEPORA Section */}
      <section className="why-stepora">
        <div className="why-stepora-heading">
          <p>THE STEPORA PROMISE</p>
          <h2>Why Choose STEPORA?</h2>
          <span>
            More than just footwear. Experience comfort, quality and style
            with every step.
          </span>
        </div>

        <div className="why-stepora-grid">
          <div className="why-stepora-card">
            <div className="why-stepora-icon">
              <FiTruck />
            </div>
            <h3>Free Shipping</h3>
            <p>Enjoy convenient delivery on eligible orders.</p>
          </div>

          <div className="why-stepora-card">
            <div className="why-stepora-icon">
              <FiShield />
            </div>
            <h3>Secure Payment</h3>
            <p>Shop confidently with a secure checkout experience.</p>
          </div>

          <div className="why-stepora-card">
            <div className="why-stepora-icon">
              <FiRefreshCw />
            </div>
            <h3>Easy Returns</h3>
            <p>Simple and convenient returns for a better experience.</p>
          </div>

          <div className="why-stepora-card">
            <div className="why-stepora-icon">
              <FiHeadphones />
            </div>
            <h3>Customer Support</h3>
            <p>We're here to help whenever you need us.</p>
          </div>
        </div>
      </section>

      {/* Featured Brands Section */}
      <section className="featured-brands">
        <div className="featured-brands-heading">
          <p>OUR PARTNERS</p>
          <h2>Explore Our Brands</h2>
          <span>
            Discover footwear styles from the brands you love.
          </span>
        </div>

        <div className="brand-slider">
          <div className="brand-slider-track">
            {[1, 2].map((group) => (
              <div className="brand-slider-group" key={group}>
                <div className="brand-logo">
                  <svg
                    fill="#111111"
                    role="img"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <title>Nike</title>
                    <path d="M24 7.8L6.442 15.276c-1.456.616-2.679.925-3.668.925-1.12 0-1.933-.392-2.437-1.177-.317-.504-.41-1.143-.28-1.918.13-.775.476-1.6 1.036-2.478.467-.71 1.232-1.643 2.297-2.8a6.122 6.122 0 00-.784 1.848c-.28 1.195-.028 2.072.756 2.632.373.261.886.392 1.54.392.522 0 1.11-.084 1.764-.252L24 7.8z" />
                  </svg>
                </div>

                <div className="brand-logo">
                  <svg
                    role="img"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <title>Puma</title>
                    <path d="M23.845 3.008c-.417-.533-1.146-.106-1.467.08-2.284 1.346-2.621 3.716-3.417 5.077-.626 1.09-1.652 1.89-2.58 1.952-.686.049-1.43-.084-2.168-.405-1.807-.781-2.78-1.792-3.017-1.97-.487-.37-4.23-4.015-7.28-4.164 0 0-.372-.75-.465-.763-.222-.025-.45.451-.616.501-.15.053-.413-.512-.565-.487-.153.02-.302.586-.6.877-.22.213-.486.2-.637.463-.052.096-.034.265-.093.42-.127.32-.551.354-.555.697 0 .381.357.454.669.72.248.212.265.362.554.461.258.088.632-.187.964-.088.277.081.543.14.602.423.054.256 0 .658-.34.613-.112-.015-.598-.174-1.198-.11-.725.077-1.553.309-1.634 1.11-.041.447.514.97 1.055.866.371-.071.196-.506.399-.716.267-.27 1.772.944 3.172.944.593 0 1.031-.15 1.467-.605.04-.029.093-.102.155-.11a.632.632 0 01.195.088c1.131.897 1.984 2.7 6.13 2.721.582.007 1.25.279 1.796.777.48.433.764 1.125 1.037 1.825.418 1.053 1.161 2.069 2.292 3.203.06.068.99.78 1.06.833.012.01.084.167.053.255-.02.69-.123 2.67 1.365 2.753.366.02.275-.231.275-.41-.005-.341-.065-.685.113-1.04.253-.478-.526-.709-.509-1.756.019-.784-.645-.651-.984-1.25-.19-.343-.368-.532-.35-.946.073-2.38-.517-3.948-.805-4.327-.227-.294-.423-.403-.207-.54 1.24-.815 1.525-1.574 1.525-1.574.66-1.541 1.256-2.945 2.075-3.57.166-.12.589-.44.852-.56.763-.362 1.173-.578 1.388-.788.356-.337.635-1.053.294-1.48z" />
                  </svg>
                </div>

                <div className="brand-logo">
                  <svg
                    fill="#000000"
                    role="img"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <title>Adidas</title>
                    <path d="m24 19.535-8.697-15.07-4.659 2.687 7.145 12.383Zm-8.287 0L9.969 9.59 5.31 12.277l4.192 7.258ZM4.658 14.723l2.776 4.812H1.223L0 17.41Z" />
                  </svg>
                </div>

                <div className="brand-logo">
                  <svg
                    role="img"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <title>Reebok</title>
                    <path d="M14.991 11.48C17.744 10.38 19.458 9.748 24 8.64c-2.467.163-7.922.537-11.682 1.271l2.673 1.57m-8.56 3.651h3.6c.713-1.08 1.422-1.606 2.248-2.191a71.382 71.382 0 00-1.892-.701c-2.297 1.014-3.575 2.375-3.953 2.892m.709-3.928c-3.21 1.147-4.994 2.393-6.199 3.928h3.975c.387-.539 1.862-2.093 4.633-3.174a57.092 57.092 0 00-2.41-.754M8.79 8.788H0c8.862 1.6 13.133 3.66 20 6.572-.587-.439-10.051-6.013-11.209-6.572" />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="stepora-newsletter">
        <div className="newsletter-content">
          <p className="newsletter-subtitle">STAY IN THE LOOP</p>

          <h2>Join the STEPORA Community</h2>

          <p className="newsletter-description">
            Be the first to discover new arrivals, exclusive offers
            and the latest footwear trends.
          </p>

          <form
            className="newsletter-form"
            onSubmit={(e) => {
              e.preventDefault();
              alert("Thank you for subscribing to STEPORA!");
              e.target.reset();
            }}
          >
            <input
              type="email"
              placeholder="Enter your email address"
              required
            />

            <button type="submit">SUBSCRIBE</button>
          </form>

          <span className="newsletter-note">
            Stay connected with STEPORA.
          </span>
        </div>
      </section>
    </>
  );
}

export default Home;