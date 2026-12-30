import { Fragment, useState } from "react";
import { useDispatch } from "react-redux";
import LocalMallOutlinedIcon from "@mui/icons-material/LocalMallOutlined";
import CheckIcon from "@mui/icons-material/Check";
import StarIcon from "@mui/icons-material/Star";
import { storeProducts } from "../Redux/ProductSlice";

const ProductList = ({ item, onAdded }) => {
  const dispatch = useDispatch();
  const [added, setAdded] = useState(false);

  const addTocart = () => {
    dispatch(
      storeProducts({
        id: item.id,
        title: item.title,
        thumbnail: item.thumbnail,
        price: item.price,
        description: item.description,
        quantity: 1,
      })
    );
    setAdded(true);
    if (onAdded) onAdded(item.title);
    window.setTimeout(() => setAdded(false), 1100);
  };

  return (
    <Fragment>
      <div className="product-container h-100 d-flex flex-column">
        <div className="productimg-container position-relative">
          <img src={item.thumbnail} alt={item.title} loading="lazy" />
          {item.discountPercentage > 0 && (
            <span className="product-discount-badge">
              {Math.round(item.discountPercentage)}%
            </span>
          )}
          {item.rating && (
            <span className="product-rating-badge d-inline-flex align-items-center gap-1">
              <StarIcon style={{ fontSize: 13 }} className="text-warning" />
              {Number(item.rating).toFixed(1)}
            </span>
          )}
        </div>

        <div className="product-card-body d-flex flex-column flex-grow-1 p-3">
          {item.category && (
            <small className="landing-cat-label text-uppercase mb-1">
              {item.category}
            </small>
          )}
          <div className="product-card-title lh-sm mb-2 sm-f-12" title={item.title}>
            {item.title}
          </div>

          <div className="d-flex justify-content-between align-items-center gap-2 mt-auto pt-2">
            <div className="fw-bold product-card-price">$ {item.price}</div>

            <div>
              <div className="d-none d-sm-block">
                <button
                  type="button"
                  className={`btn btnbgcolor btn-sm text-nowrap btn-shine add-cart-btn ${
                    added ? "is-added" : ""
                  }`}
                  onClick={addTocart}
                >
                  {added ? (
                    <span className="d-inline-flex align-items-center gap-1">
                      <CheckIcon style={{ fontSize: 16 }} />
                      Added
                    </span>
                  ) : (
                    "Add cart"
                  )}
                </button>
              </div>
              <div className="d-block d-sm-none">
                <button
                  type="button"
                  className={`btn btnbgcolor btn-sm text-nowrap add-cart-btn ${
                    added ? "is-added" : ""
                  }`}
                  onClick={addTocart}
                  aria-label={`Add ${item.title} to cart`}
                >
                  {added ? (
                    <CheckIcon style={{ fontSize: 18 }} />
                  ) : (
                    <LocalMallOutlinedIcon style={{ fontSize: 18 }} />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Fragment>
  );
};

export default ProductList;
