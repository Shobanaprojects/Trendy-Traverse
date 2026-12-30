import { Fragment, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import cartimg from "../assets/images/basket-cart-icon.png";
import LoginIcon from "@mui/icons-material/Login";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import ReplayOutlinedIcon from "@mui/icons-material/ReplayOutlined";
import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined";
import LaptopMacOutlinedIcon from "@mui/icons-material/LaptopMacOutlined";
import PhoneIphoneOutlinedIcon from "@mui/icons-material/PhoneIphoneOutlined";
import ChairOutlinedIcon from "@mui/icons-material/ChairOutlined";
import SpaOutlinedIcon from "@mui/icons-material/SpaOutlined";
import LocalGroceryStoreOutlinedIcon from "@mui/icons-material/LocalGroceryStoreOutlined";
import WatchOutlinedIcon from "@mui/icons-material/WatchOutlined";
import StarIcon from "@mui/icons-material/Star";
import LocalOfferOutlinedIcon from "@mui/icons-material/LocalOfferOutlined";
import DehazeIcon from "@mui/icons-material/Dehaze";
import CloseIcon from "@mui/icons-material/Close";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";

const categories = [
  { name: "Laptops", count: "120+ items", icon: <LaptopMacOutlinedIcon fontSize="large" /> },
  { name: "Mobiles", count: "240+ items", icon: <PhoneIphoneOutlinedIcon fontSize="large" /> },
  { name: "Home Decor", count: "180+ items", icon: <ChairOutlinedIcon fontSize="large" /> },
  { name: "Beauty", count: "150+ items", icon: <SpaOutlinedIcon fontSize="large" /> },
  { name: "Grocery", count: "300+ items", icon: <LocalGroceryStoreOutlinedIcon fontSize="large" /> },
  { name: "Accessories", count: "95+ items", icon: <WatchOutlinedIcon fontSize="large" /> },
];

const features = [
  {
    title: "Free Shipping",
    desc: "Fast doorstep delivery on all orders above $50.",
    icon: <LocalShippingOutlinedIcon fontSize="large" />,
  },
  {
    title: "Secure Payment",
    desc: "100% protected checkout with trusted gateways.",
    icon: <VerifiedUserOutlinedIcon fontSize="large" />,
  },
  {
    title: "Easy Returns",
    desc: "Hassle-free 7-day return & replacement policy.",
    icon: <ReplayOutlinedIcon fontSize="large" />,
  },
  {
    title: "24/7 Support",
    desc: "Friendly help whenever you need assistance.",
    icon: <SupportAgentOutlinedIcon fontSize="large" />,
  },
];

const AnimatedCounter = ({ end, suffix = "", decimals = 0, duration = 1200 }) => {
  const [value, setValue] = useState(0);
  const startedRef = useRef(false);
  const elRef = useRef(null);

  useEffect(() => {
    const node = elRef.current;
    if (!node) return;

    const runAnimation = () => {
      if (startedRef.current) return;
      startedRef.current = true;
      const startTime = performance.now();

      const step = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setValue(eased * end);
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          setValue(end);
        }
      };

      requestAnimationFrame(step);
    };

    if (typeof IntersectionObserver === "undefined") {
      runAnimation();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          runAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [end, duration]);

  const formatted = decimals > 0 ? value.toFixed(decimals) : Math.round(value).toString();
  return (
    <span ref={elRef}>
      {formatted}
      {suffix}
    </span>
  );
};

const Landing = () => {
  const navigate = useNavigate();
  const [featured, setFeatured] = useState([]);
  const [loadingFeatured, setLoadingFeatured] = useState(true);
  const [navScrolled, setNavScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  // Fetch a few live products for the trending preview section
  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=4")
      .then((res) => res.json())
      .then((result) => {
        if (result && Array.isArray(result.products)) {
          setFeatured(result.products);
        }
      })
      .catch(() => {
        setFeatured([]);
      })
      .finally(() => {
        setLoadingFeatured(false);
      });
  }, []);

  // Track scroll for navbar elevation and active link highlight
  useEffect(() => {
    const onScroll = () => {
      setNavScrolled(window.scrollY > 24);
      const sectionIds = ["features", "categories", "trending"];
      const scrollPos = window.scrollY + 140;
      let current = "hero";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Reveal elements smoothly on scroll
  useEffect(() => {
    const nodes = document.querySelectorAll(".reveal-on-scroll");
    if (nodes.length === 0) return;

    if (typeof IntersectionObserver === "undefined") {
      nodes.forEach((n) => n.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [loadingFeatured, featured.length]);

  const goToLogin = () => {
    setMobileMenuOpen(false);
    navigate("/login");
  };

  const handleNavLinkClick = (sectionId) => {
    setActiveSection(sectionId);
    setMobileMenuOpen(false);
  };

  return (
    <Fragment>
      {/* 1. LANDING NAVBAR */}
      <nav
        className={`navbar navbar-expand-lg bg-color sticky-top landing-navbar ${
          navScrolled ? "navbar-scrolled" : ""
        }`}
      >
        <div className="container">
          <a
            className="navbar-brand fs-2 fw-semibold d-inline-flex align-items-center gap-2"
            href="#hero"
            onClick={() => handleNavLinkClick("hero")}
          >
            <img src={cartimg} alt="Trendy Traverse" className="brand-mini-logo" />
            <span>Trendy Traverse</span>
          </a>

          <button
            className="navbar-toggler custom-toggler d-lg-none"
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-controls="landingNav"
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <CloseIcon /> : <DehazeIcon />}
          </button>

          <div
            className={`navbar-collapse custom-collapse ${
              mobileMenuOpen ? "show" : ""
            }`}
            id="landingNav"
          >
            <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-2 landing-nav-list">
              <li className="nav-item">
                <a
                  className={`nav-link nav-link-animated ${
                    activeSection === "categories" ? "is-active" : ""
                  }`}
                  href="#categories"
                  onClick={() => handleNavLinkClick("categories")}
                >
                  Categories
                </a>
              </li>
              <li className="nav-item">
                <a
                  className={`nav-link nav-link-animated ${
                    activeSection === "trending" ? "is-active" : ""
                  }`}
                  href="#trending"
                  onClick={() => handleNavLinkClick("trending")}
                >
                  Trending
                </a>
              </li>
              <li className="nav-item">
                <a
                  className={`nav-link nav-link-animated ${
                    activeSection === "features" ? "is-active" : ""
                  }`}
                  href="#features"
                  onClick={() => handleNavLinkClick("features")}
                >
                  Why Us
                </a>
              </li>
              <li className="nav-item ms-lg-3 mt-2 mt-lg-0">
                <button
                  type="button"
                  onClick={goToLogin}
                  className="btn landing-login-nav-btn btn-shine d-inline-flex align-items-center justify-content-center gap-2 w-100 w-lg-auto"
                >
                  <LoginIcon fontSize="small" />
                  Login
                </button>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* 2. HERO SECTION */}
      <section id="hero" className="landing-hero position-relative">
        <div className="hero-orb hero-orb-1" aria-hidden="true"></div>
        <div className="hero-orb hero-orb-2" aria-hidden="true"></div>

        <div className="container position-relative">
          <div className="row align-items-center g-5">
            <div className="col-lg-6 anim-fade-up">
              <span className="landing-badge d-inline-flex align-items-center gap-2 mb-3">
                <LocalOfferOutlinedIcon fontSize="small" />
                New Season Deals &bull; Up to 30% Off
              </span>
              <h1 className="landing-hero-title fw-bold mb-3">
                Everything You Love, Delivered to Your Door
              </h1>
              <p className="landing-hero-subtitle mb-4">
                Explore trending electronics, stylish home decor, beauty
                essentials, and daily groceries in one simple shopping
                experience. Sign in to unlock your personal cart and deals.
              </p>

              <div className="d-flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={goToLogin}
                  className="btn landing-cta-primary btn-shine cta-arrow-hover d-inline-flex align-items-center gap-2"
                >
                  Login to Shop
                  <ArrowForwardIcon fontSize="small" className="cta-arrow-icon" />
                </button>
                <a href="#categories" className="btn landing-cta-outline">
                  Browse Categories
                </a>
              </div>

              <div className="d-flex flex-wrap gap-4 mt-5 landing-stats">
                <div className="landing-stat-item">
                  <h4 className="fw-bold mb-0">
                    <AnimatedCounter end={500} suffix="+" />
                  </h4>
                  <small>Products</small>
                </div>
                <div className="landing-stat-divider"></div>
                <div className="landing-stat-item">
                  <h4 className="fw-bold mb-0">
                    <AnimatedCounter end={10} suffix="K+" />
                  </h4>
                  <small>Happy Shoppers</small>
                </div>
                <div className="landing-stat-divider"></div>
                <div className="landing-stat-item">
                  <h4 className="fw-bold mb-0">
                    <AnimatedCounter end={4.9} decimals={1} />
                  </h4>
                  <small>Avg Rating</small>
                </div>
              </div>
            </div>

            <div className="col-lg-6 text-center anim-fade-up delay-2">
              <div className="landing-hero-visual">
                <div className="hero-ring hero-ring-outer" aria-hidden="true"></div>
                <div className="hero-ring hero-ring-inner" aria-hidden="true"></div>

                <div className="landing-floating-card anim-float">
                  <div className="landing-hero-img-ring mx-auto mb-2">
                    <img
                      src={cartimg}
                      alt="Trendy Traverse Shopping Cart"
                      className="landing-hero-img"
                    />
                  </div>
                  <div className="d-inline-flex align-items-center gap-1 text-warning mb-1">
                    <StarIcon style={{ fontSize: 16 }} />
                    <StarIcon style={{ fontSize: 16 }} />
                    <StarIcon style={{ fontSize: 16 }} />
                    <StarIcon style={{ fontSize: 16 }} />
                    <StarIcon style={{ fontSize: 16 }} />
                  </div>
                  <h4 className="fw-bold mt-1 mb-1">Welcome to Shop</h4>
                  <p className="text-muted small mb-3">
                    Curated picks waiting inside your account
                  </p>
                  <button
                    type="button"
                    onClick={goToLogin}
                    className="btn btnbgcolor btn-shine w-100 py-2 rounded-2 fw-semibold"
                  >
                    Sign In Now
                  </button>
                </div>

                <div className="hero-pills-wrap">
                  <div className="floating-pill pill-top anim-float-slow">
                    <StarIcon fontSize="small" className="text-warning" />
                    <span>Top Rated Store</span>
                  </div>
                  <div className="floating-pill pill-bottom anim-float-reverse">
                    <LocalShippingOutlinedIcon fontSize="small" />
                    <span>Free Delivery</span>
                  </div>
                  <div className="floating-pill pill-mid anim-float-gentle d-none d-md-inline-flex">
                    <VerifiedOutlinedIcon fontSize="small" />
                    <span>100% Authentic</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURES STRIP */}
      <section id="features" className="py-5 landing-features-section scroll-section">
        <div className="container">
          <div className="row g-4">
            {features.map((item, index) => (
              <div
                className="col-sm-6 col-lg-3 reveal-on-scroll"
                style={{ transitionDelay: `${index * 90}ms` }}
                key={item.title}
              >
                <div className="landing-feature-card h-100 text-center">
                  <div className="landing-icon-circle mb-3">{item.icon}</div>
                  <h5 className="fw-semibold mb-2">{item.title}</h5>
                  <p className="text-muted small mb-0">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SHOP BY CATEGORY */}
      <section id="categories" className="py-5 scroll-section">
        <div className="container">
          <div className="text-center mb-5 reveal-on-scroll">
            <span className="landing-section-tag">Collections</span>
            <h2 className="fw-bold mt-2">Shop by Category</h2>
            <p className="text-muted">
              Pick a category and sign in to start exploring products.
            </p>
          </div>

          <div className="row g-4">
            {categories.map((cat, index) => (
              <div
                className="col-6 col-md-4 col-lg-2 reveal-on-scroll"
                style={{ transitionDelay: `${index * 65}ms` }}
                key={cat.name}
              >
                <button
                  type="button"
                  onClick={goToLogin}
                  className="landing-category-card w-100 h-100 text-center"
                >
                  <div className="landing-category-icon mb-3">{cat.icon}</div>
                  <h6 className="fw-semibold mb-1">{cat.name}</h6>
                  <small className="text-muted">{cat.count}</small>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. TRENDING PRODUCTS PREVIEW */}
      {(loadingFeatured || featured.length > 0) && (
        <section id="trending" className="py-5 landing-trending-section scroll-section">
          <div className="container">
            <div className="d-flex flex-wrap justify-content-between align-items-end mb-4 gap-3 reveal-on-scroll">
              <div>
                <span className="landing-section-tag">Best Sellers</span>
                <h2 className="fw-bold mt-2 mb-0">Trending Right Now</h2>
              </div>
              <button
                type="button"
                onClick={goToLogin}
                className="btn landing-cta-outline-dark cta-arrow-hover d-inline-flex align-items-center gap-2"
              >
                View All Products
                <ArrowForwardIcon fontSize="small" className="cta-arrow-icon" />
              </button>
            </div>

            <div className="row g-4">
              {loadingFeatured
                ? [1, 2, 3, 4].map((n) => (
                    <div className="col-6 col-lg-3" key={n}>
                      <div className="landing-product-card skeleton-card h-100">
                        <div className="skeleton-box skeleton-img"></div>
                        <div className="p-3">
                          <div className="skeleton-box skeleton-line-sm mb-2"></div>
                          <div className="skeleton-box skeleton-line-md mb-3"></div>
                          <div className="d-flex justify-content-between align-items-center">
                            <div className="skeleton-box skeleton-price"></div>
                            <div className="skeleton-box skeleton-btn"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                : featured.map((product, index) => (
                    <div
                      className="col-6 col-lg-3 reveal-on-scroll"
                      style={{ transitionDelay: `${index * 80}ms` }}
                      key={product.id}
                    >
                      <div className="landing-product-card h-100 d-flex flex-column">
                        <div className="landing-product-img-wrap position-relative">
                          <img src={product.thumbnail} alt={product.title} />
                          {product.discountPercentage > 0 && (
                            <span className="product-discount-badge">
                              {Math.round(product.discountPercentage)}%
                            </span>
                          )}
                          {product.rating && (
                            <span className="product-rating-badge d-inline-flex align-items-center gap-1">
                              <StarIcon style={{ fontSize: 13 }} className="text-warning" />
                              {Number(product.rating).toFixed(1)}
                            </span>
                          )}
                        </div>
                        <div className="p-3 d-flex flex-column flex-grow-1">
                          <small className="text-uppercase landing-cat-label mb-1">
                            {product.category}
                          </small>
                          <h6 className="fw-semibold mb-2 text-truncate" title={product.title}>
                            {product.title}
                          </h6>
                          <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mt-auto pt-2">
                            <span className="fw-bold landing-price">
                              $ {product.price}
                            </span>
                            <button
                              type="button"
                              onClick={goToLogin}
                              className="btn btnbgcolor btn-sm btn-shine rounded-1"
                            >
                              Login to Buy
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. PROMO BANNER */}
      <section className="py-5">
        <div className="container">
          <div className="landing-promo-banner position-relative overflow-hidden text-center text-white reveal-on-scroll">
            <div className="promo-glow promo-glow-1" aria-hidden="true"></div>
            <div className="promo-glow promo-glow-2" aria-hidden="true"></div>
            <div className="position-relative">
              <span className="promo-tag d-inline-block mb-3">
                Member Exclusive Access
              </span>
              <h2 className="fw-bold mb-2">Ready to Start Shopping?</h2>
              <p className="mb-4 opacity-75 mx-auto promo-subtitle">
                Sign in now to browse our full catalog, filter prices, and
                manage your bag effortlessly.
              </p>
              <button
                type="button"
                onClick={goToLogin}
                className="btn landing-promo-btn btn-shine d-inline-flex align-items-center gap-2"
              >
                <LoginIcon fontSize="small" />
                Go to Login Page
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FOOTER */}
      <footer className="landing-footer text-center text-white py-4">
        <div className="container">
          <div className="d-inline-flex align-items-center gap-2 mb-2">
            <img src={cartimg} alt="Trendy Traverse" className="brand-mini-logo footer-mini-logo" />
            <p className="fw-semibold mb-0 fs-5">Trendy Traverse</p>
          </div>
          <p className="small opacity-75 mb-2">
            Electronics &bull; Home Decor &bull; Beauty &bull; Grocery &bull; Accessories
          </p>
          <small className="opacity-75">
            &copy; {new Date().getFullYear()} Trendy Traverse. All rights
            reserved.
          </small>
        </div>
      </footer>
    </Fragment>
  );
};

export default Landing;
