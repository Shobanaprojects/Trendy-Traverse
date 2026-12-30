import { Fragment, useEffect, useState } from "react";
import SearchIcon from "@mui/icons-material/Search";
import CloseIcon from "@mui/icons-material/Close";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import Navbar from "./Navbar";
import ProductList from "./ProductList";

const FILTER_CHIPS = [
  { label: "All", value: "all" },
  { label: "Beauty", value: "beauty" },
  { label: "Fragrances", value: "fragrances" },
  { label: "Furniture", value: "furniture" },
  { label: "Groceries", value: "groceries" },
  { label: "Laptops", value: "laptops" },
  { label: "Mobiles", value: "smartphones" },
  { label: "Home Decor", value: "home-decoration" },
];

const Home = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [searchItem, setSearchItem] = useState("");
  const [filterpriceItem, setfilterpriceItem] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [toastMsg, setToastMsg] = useState("");

  useEffect(() => {
    getProduct();
  }, []);

  const getProduct = async () => {
    setLoading(true);
    setError(false);
    try {
      const response = await fetch("https://dummyjson.com/products?limit=30");
      const result = await response.json();
      setData(Array.isArray(result.products) ? result.products : []);
    } catch {
      setError(true);
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  const onSearchdata = (e) => {
    setSearchItem(e.target.value);
  };

  const getProductprice = (e) => {
    setfilterpriceItem(e.target.value);
  };

  const handleAddedToast = (title) => {
    setToastMsg(`Added "${title}" to bag`);
    window.clearTimeout(window.__ttToastTimer);
    window.__ttToastTimer = window.setTimeout(() => {
      setToastMsg("");
    }, 2200);
  };

  const clearFilters = () => {
    setSearchItem("");
    setfilterpriceItem("");
    setActiveCategory("all");
  };

  let filteredProducts = [...data];

  const query = searchItem.trim().toLowerCase();
  if (query !== "") {
    filteredProducts = filteredProducts.filter((item) => {
      const title = item.title.toLowerCase();
      const category = (item.category || "").toLowerCase();

      return title.includes(query) || category.includes(query);
    });
  }

  if (activeCategory !== "all") {
    filteredProducts = filteredProducts.filter((item) => {
      const category = (item.category || "").toLowerCase();

      return category === activeCategory.toLowerCase();
    });
  }


  if (filterpriceItem === "under100") {
    filteredProducts = filteredProducts.filter(
      (item) => item.price > 0 && item.price <= 100
    );
  }

  if (filterpriceItem === "100to2000") {
    filteredProducts = filteredProducts.filter(
      (item) => item.price > 100 && item.price <= 2000
    );
  }

  if (filterpriceItem === "low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  }

  if (filterpriceItem === "high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  if (filterpriceItem === "rating") {
    filteredProducts = filteredProducts.filter(
      (item) => Number(item.rating) >= 4.5
    );
  }

  const visibleChips = FILTER_CHIPS.filter((chip) => {
    if (chip.value === "all") {
      return true;
    }

    return data.some(
      (item) => (item.category || "").toLowerCase() === chip.value
    );
  });

  return (
    <Fragment>
      <Navbar
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
      />

      <div className="home-page-shell pb-5">
        <div className="container">
          {/* Header */}
          <div className="text-center pt-5 pb-2 anim-fade-up">
            <span className="landing-section-tag">Discover Collection</span>
            <h2 className="fw-bold mt-2 mb-2 home-page-title">
              Welcome to shop
            </h2>
            <div className="home-title-underline mx-auto"></div>
          </div>

          {/* Search & Sort Toolbar */}
          <div className="productsort-container mt-4 d-flex flex-column flex-md-row align-items-stretch align-items-md-center justify-content-between gap-3 anim-fade-up delay-1">
            <div className="d-flex align-items-center justify-content-between gap-2">
              <span className="items-found-pill">
                {loading
                  ? "Loading items..."
                  : `${filteredProducts.length} Item${filteredProducts.length === 1 ? "" : "s"
                  } Found`}
              </span>
              {(searchItem || filterpriceItem || activeCategory !== "all") && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="btn-reset-filters d-inline-flex align-items-center gap-1"
                >
                  <CloseIcon style={{ fontSize: 14 }} />
                  Reset
                </button>
              )}
            </div>

            <div className="d-flex flex-column flex-sm-row align-items-stretch align-items-sm-center gap-2 toolbar-controls">
              <div className="search-bar-wrap position-relative">
                <SearchIcon className="search-input-icon" fontSize="small" />
                <input
                  className="search-bar form-control"
                  onChange={onSearchdata}
                  value={searchItem}
                  type="text"
                  placeholder="Search products..."
                />
                {searchItem && (
                  <button
                    type="button"
                    className="search-clear-btn"
                    onClick={() => setSearchItem("")}
                    aria-label="Clear search"
                  >
                    <CloseIcon style={{ fontSize: 16 }} />
                  </button>
                )}
              </div>

              <select
                className="sortby-price"
                value={filterpriceItem}
                onChange={getProductprice}
                aria-label="Sort or filter products"
              >
                <option value="">-- Sort by --</option>
                <option value="low">Lowe to High</option>
                <option value="high">High to Low</option>
                <option value="rating">Top Rated</option>
                <option value="under100">Under $100</option>
                <option value="100to2000">$100 - $2000</option>
              </select>
            </div>
          </div>

          {/* Animated Category Chips */}
          {!loading && visibleChips.length > 1 && (
            <div className="category-chips-row d-flex flex-wrap gap-2 mt-3 anim-fade-up delay-2">
              {visibleChips.map((chip) => (
                <button
                  key={chip.value}
                  type="button"
                  onClick={() => setActiveCategory(chip.value)}
                  className={`category-chip ${activeCategory === chip.value ? "is-active" : ""
                    }`}
                >
                  {chip.label}
                </button>
              ))}
            </div>
          )}

          {/* Product Grid */}
          <div className="row g-3 g-md-4 mt-2">
            {loading ? (
              Array.from({ length: 6 }).map((_, idx) => (
                <div key={idx} className="col-6 col-md-4">
                  <div className="product-container skeleton-card h-100">
                    <div className="skeleton-box skeleton-product-img"></div>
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
            ) : error ? (
              <div className="col-12">
                <div className="empty-products-state text-center py-5 anim-fade-up">
                  <Inventory2OutlinedIcon className="empty-state-icon mb-2" />
                  <h5 className="fw-semibold mb-1">Could not load products</h5>
                  <p className="text-muted small mb-3">
                    Please check your connection and try again.
                  </p>
                  <button
                    type="button"
                    onClick={getProduct}
                    className="btn btnbgcolor px-4 rounded-2"
                  >
                    Retry
                  </button>
                </div>
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="col-12">
                <div className="empty-products-state text-center py-5 anim-fade-up">
                  <Inventory2OutlinedIcon className="empty-state-icon mb-2" />
                  <h5 className="fw-semibold mb-1">No matching products</h5>
                  <p className="text-muted small mb-3">
                    Try another keyword or clear your active filters.
                  </p>
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="btn btnbgcolor px-4 rounded-2"
                  >
                    Show All Products
                  </button>
                </div>
              </div>
            ) : (
              filteredProducts.map((item, index) => (
                <div
                  key={item.id}
                  className="col-6 col-md-4 product-grid-col"
                  style={{ animationDelay: `${Math.min(index, 11) * 55}ms` }}
                >
                  <ProductList item={item} onAdded={handleAddedToast} />
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Floating Added-to-Bag Toast */}
      {toastMsg && (
        <div className="tt-toast toast-slide" role="status" aria-live="polite">
          <CheckCircleOutlineIcon fontSize="small" />
          <span>{toastMsg}</span>
        </div>
      )}
    </Fragment>
  );
};

export default Home;
