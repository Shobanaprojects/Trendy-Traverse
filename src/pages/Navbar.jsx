import { Fragment, useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import DehazeIcon from "@mui/icons-material/Dehaze";
import CloseIcon from "@mui/icons-material/Close";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import LogoutIcon from "@mui/icons-material/Logout";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import LocalMallOutlinedIcon from "@mui/icons-material/LocalMallOutlined";
import cartimg from "../assets/images/basket-cart-icon.png";
import { clearCart } from "../Redux/ProductSlice";
import Cart from "./Cart";

const NAV_CATEGORIES = [
  { label: "Laptop", value: "laptops" },
  { label: "Mobile", value: "smartphones" },
  { label: "Home decor", value: "home-decoration" },
  { label: "Beauty", value: "beauty" },
  { label: "Grocery", value: "groceries" },
];

const getStoredUser = () => {
  try {
    const raw = localStorage.getItem("userInfo");
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
};

const Navbar = ({ activeCategory = "all", onSelectCategory }) => {
  const products = useSelector((state) => state.cart.products);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [badgePop, setBadgePop] = useState(false);
  const profileRef = useRef(null);
  const mobileProfileRef = useRef(null);
  const mobileProfileBtnRef = useRef(null);
  const prevCountRef = useRef(0);

  const user = getStoredUser();
  const displayName = user
    ? `${user.firstName || ""} ${user.lastName || ""}`.trim() || user.username || "Shopper"
    : "Shopper";
  const displayHandle = user?.email || (user?.username ? `@${user.username}` : "Signed in member");

  const totalCount = products.reduce((sum, item) => sum + item.quantity, 0);

  // Animate cart badge whenever count increases
  useEffect(() => {
    if (totalCount !== prevCountRef.current && totalCount > 0) {
      setBadgePop(true);
      const timer = setTimeout(() => setBadgePop(false), 450);
      prevCountRef.current = totalCount;
      return () => clearTimeout(timer);
    }
    prevCountRef.current = totalCount;
  }, [totalCount]);

  // Sticky navbar elevation on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close profile dropdown when clicking outside
  useEffect(() => {
    const handleOutside = (e) => {
      const inDesktop = profileRef.current && profileRef.current.contains(e.target);
      const inMobileSheet =
        mobileProfileRef.current && mobileProfileRef.current.contains(e.target);
      const inMobileBtn =
        mobileProfileBtnRef.current && mobileProfileBtnRef.current.contains(e.target);
      if (!inDesktop && !inMobileSheet && !inMobileBtn) {
        setProfileOpen(false);
      }
    };
    const handleEscape = (e) => {
      if (e.key === "Escape") {
        setProfileOpen(false);
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const handleCategoryClick = (value) => {
    if (onSelectCategory) {
      onSelectCategory(activeCategory === value ? "all" : value);
    }
    setMenuOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("userToken");
    localStorage.removeItem("userInfo");
    dispatch(clearCart());
    setProfileOpen(false);
    setMenuOpen(false);
    navigate("/login");
  };

  return (
    <Fragment>
      <nav
        className={`navbar navbar-expand-lg fixed-top bg-color ${
          scrolled ? "navbar-scrolled" : ""
        }`}
      >
        <div className="container">
          <a
            className="navbar-brand fs-2 fw-semibold d-inline-flex align-items-center gap-2"
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              if (onSelectCategory) onSelectCategory("all");
              window.scrollTo({ top: 0, behavior: "smooth" });
              setMenuOpen(false);
            }}
          >
            <img src={cartimg} alt="Trendy Traverse" className="brand-mini-logo" />
            <span>Trendy Traverse</span>
          </a>

          {/* Compact right actions shown on mobile/tablet (< lg) */}
          <div className="d-flex align-items-center gap-1 d-lg-none mobile-nav-actions">
            <button
              type="button"
              className="nav-icon-btn position-relative"
              data-bs-toggle="modal"
              data-bs-target="#cartModal"
              aria-label="Open shopping cart"
            >
              <ShoppingCartOutlinedIcon fontSize="small" />
              <span
                className={`cart-badge-pill ${badgePop ? "badge-pop" : ""}`}
              >
                {totalCount}
              </span>
            </button>

            <button
              ref={mobileProfileBtnRef}
              type="button"
              className="nav-icon-btn"
              onClick={() => {
                setProfileOpen((prev) => !prev);
                setMenuOpen(false);
              }}
              aria-label="Open profile menu"
            >
              {user?.image ? (
                <img
                  src={user.image}
                  alt={displayName}
                  className="nav-avatar-img"
                />
              ) : (
                <AccountCircleOutlinedIcon fontSize="small" />
              )}
            </button>

            <button
              type="button"
              className="navbar-toggler custom-toggler"
              onClick={() => {
                setMenuOpen((prev) => !prev);
                setProfileOpen(false);
              }}
              aria-controls="navbarScroll"
              aria-expanded={menuOpen}
              aria-label="Toggle navigation"
            >
              {menuOpen ? <CloseIcon /> : <DehazeIcon />}
            </button>
          </div>

          {/* Collapsible menu + desktop action icons */}
          <div
            className={`navbar-collapse custom-collapse ${menuOpen ? "show" : ""}`}
            id="navbarScroll"
          >
            <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-1 app-nav-list">
              {NAV_CATEGORIES.map((cat) => (
                <li className="nav-item" key={cat.value}>
                  <button
                    type="button"
                    className={`nav-link nav-link-animated btn-reset-nav ${
                      activeCategory === cat.value ? "is-active" : ""
                    }`}
                    onClick={() => handleCategoryClick(cat.value)}
                  >
                    {cat.label}
                  </button>
                </li>
              ))}

              {/* Desktop actions (>= lg) */}
              <li className="nav-item d-none d-lg-flex align-items-center gap-2 ms-lg-3 ps-lg-3 nav-actions-divider">
                <button
                  type="button"
                  className="nav-icon-btn"
                  title="Wishlist"
                  aria-label="Wishlist"
                  onClick={() => setMenuOpen(false)}
                >
                  <FavoriteBorderIcon fontSize="small" />
                </button>

                <button
                  type="button"
                  className="nav-icon-btn position-relative"
                  data-bs-toggle="modal"
                  data-bs-target="#cartModal"
                  title="My Bag"
                  aria-label="Open shopping cart"
                >
                  <ShoppingCartOutlinedIcon fontSize="small" />
                  <span
                    className={`cart-badge-pill ${badgePop ? "badge-pop" : ""}`}
                  >
                    {totalCount}
                  </span>
                </button>

                {/* Profile dropdown */}
                <div className="profile-menu-wrap position-relative" ref={profileRef}>
                  <button
                    type="button"
                    className="nav-profile-btn d-inline-flex align-items-center gap-1"
                    onClick={() => setProfileOpen((prev) => !prev)}
                    aria-expanded={profileOpen}
                    aria-label="Account profile"
                    title="Profile"
                  >
                    {user?.image ? (
                      <img
                        src={user.image}
                        alt={displayName}
                        className="nav-avatar-img"
                      />
                    ) : (
                      <AccountCircleOutlinedIcon fontSize="small" />
                    )}
                    <span className="nav-profile-name d-none d-xl-inline">
                      {user?.firstName || "Profile"}
                    </span>
                    <KeyboardArrowDownIcon
                      fontSize="small"
                      className={`nav-caret ${profileOpen ? "is-open" : ""}`}
                    />
                  </button>

                  {profileOpen && (
                    <div className="profile-dropdown-card dropdown-fade">
                      <div className="profile-dropdown-header d-flex align-items-center gap-2">
                        <div className="profile-dropdown-avatar">
                          {user?.image ? (
                            <img src={user.image} alt={displayName} />
                          ) : (
                            <AccountCircleOutlinedIcon />
                          )}
                        </div>
                        <div className="overflow-hidden">
                          <div className="fw-semibold text-dark text-truncate">
                            {displayName}
                          </div>
                          <small className="text-muted text-truncate d-block">
                            {displayHandle}
                          </small>
                        </div>
                      </div>
                      <div className="profile-dropdown-divider"></div>
                      <button
                        type="button"
                        className="profile-dropdown-item"
                        data-bs-toggle="modal"
                        data-bs-target="#cartModal"
                        onClick={() => setProfileOpen(false)}
                      >
                        <LocalMallOutlinedIcon fontSize="small" />
                        <span>My Bag ({totalCount})</span>
                      </button>
                      <button
                        type="button"
                        className="profile-dropdown-item text-danger"
                        onClick={handleLogout}
                      >
                        <LogoutIcon fontSize="small" />
                        <span>Logout</span>
                      </button>
                    </div>
                  )}
                </div>

                {/* Explicit Logout button */}
                <button
                  type="button"
                  className="nav-logout-btn d-inline-flex align-items-center gap-1"
                  onClick={handleLogout}
                  title="Logout"
                  aria-label="Logout"
                >
                  <LogoutIcon fontSize="small" />
                  <span className="d-none d-xl-inline">Logout</span>
                </button>
              </li>

              {/* Mobile drawer extra actions (< lg) */}
              <li className="nav-item d-lg-none mobile-drawer-footer mt-2 pt-2">
                <div className="d-flex align-items-center justify-content-between gap-2 mb-2 px-2">
                  <div className="d-flex align-items-center gap-2 text-white overflow-hidden">
                    {user?.image ? (
                      <img
                        src={user.image}
                        alt={displayName}
                        className="nav-avatar-img"
                      />
                    ) : (
                      <AccountCircleOutlinedIcon fontSize="small" />
                    )}
                    <div className="overflow-hidden">
                      <div className="fw-semibold small text-truncate">
                        {displayName}
                      </div>
                      <div className="opacity-75 xsmall text-truncate">
                        {displayHandle}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="d-flex gap-2">
                  <button
                    type="button"
                    className="btn mobile-drawer-action flex-fill d-inline-flex align-items-center justify-content-center gap-1"
                    data-bs-toggle="modal"
                    data-bs-target="#cartModal"
                    onClick={() => setMenuOpen(false)}
                  >
                    <FavoriteBorderIcon fontSize="small" />
                    <span>Bag ({totalCount})</span>
                  </button>
                  <button
                    type="button"
                    className="btn mobile-drawer-logout flex-fill d-inline-flex align-items-center justify-content-center gap-1"
                    onClick={handleLogout}
                  >
                    <LogoutIcon fontSize="small" />
                    <span>Logout</span>
                  </button>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Mobile/Tablet floating profile popover when tapping avatar icon */}
        {profileOpen && (
          <div
            ref={mobileProfileRef}
            className="d-lg-none mobile-profile-sheet dropdown-fade"
          >
            <div className="d-flex align-items-center justify-content-between gap-2 mb-3">
              <div className="d-flex align-items-center gap-2 overflow-hidden">
                <div className="profile-dropdown-avatar">
                  {user?.image ? (
                    <img src={user.image} alt={displayName} />
                  ) : (
                    <AccountCircleOutlinedIcon />
                  )}
                </div>
                <div className="overflow-hidden">
                  <div className="fw-semibold text-dark text-truncate">
                    {displayName}
                  </div>
                  <small className="text-muted text-truncate d-block">
                    {displayHandle}
                  </small>
                </div>
              </div>
              <button
                type="button"
                className="btn-close btn-sm"
                aria-label="Close profile menu"
                onClick={() => setProfileOpen(false)}
              ></button>
            </div>
            <div className="d-flex gap-2">
              <button
                type="button"
                className="btn btn-sm flex-fill profile-sheet-bag"
                data-bs-toggle="modal"
                data-bs-target="#cartModal"
                onClick={() => setProfileOpen(false)}
              >
                <LocalMallOutlinedIcon fontSize="small" className="me-1" />
                My Bag ({totalCount})
              </button>
              <button
                type="button"
                className="btn btn-sm btn-outline-danger flex-fill"
                onClick={handleLogout}
              >
                <LogoutIcon fontSize="small" className="me-1" />
                Logout
              </button>
            </div>
          </div>
        )}
      </nav>
      <Cart />
    </Fragment>
  );
};

export default Navbar;
