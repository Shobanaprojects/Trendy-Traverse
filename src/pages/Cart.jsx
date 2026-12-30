import { Fragment } from "react";
import { useSelector } from "react-redux";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import CartProduct from "./CartProduct";

const Cart = () => {
  const products = useSelector((state) => state.cart.products);
  const bagTotal = products.reduce(
    (sum, item) => sum + item.quantity * item.price,
    0
  );

  return (
    <Fragment>
      <div
        className="modal fade"
        id="cartModal"
        tabIndex="-1"
        aria-labelledby="cartModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-xl modal-dialog-centered modal-dialog-scrollable">
          <div className="modal-content cart-modal-content">
            <div className="modal-header cart-modal-header">
              <h3 className="modal-title fw-bold d-inline-flex align-items-center gap-2" id="cartModalLabel">
                <ShoppingBagOutlinedIcon style={{ color: "#4F0341" }} />
                My Bag
                <span className="cart-modal-count">
                  {products.reduce((sum, item) => sum + item.quantity, 0)}
                </span>
              </h3>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <div className="modal-body">
              {products.length === 0 ? (
                <div className="text-center py-5">
                  <ShoppingBagOutlinedIcon
                    style={{ fontSize: 54, color: "#8b6a84" }}
                  />
                  <h5 className="fw-semibold mt-3 mb-1">Your bag is empty</h5>
                  <p className="text-muted small mb-0">
                    Add some products to see them here.
                  </p>
                </div>
              ) : (
                products.map((item) => (
                  <div key={item.id}>
                    <CartProduct item={item} />
                  </div>
                ))
              )}
            </div>
            <div className="modal-footer cart-modal-footer flex-wrap gap-2 justify-content-between">
              <div className="bag-total">
                Bag Total ={" "}
                <span className="fw-bold" style={{ color: "#4F0341" }}>
                  $ {bagTotal.toFixed(2)}
                </span>
              </div>
              <button
                type="button"
                className="btn btnbgcolor px-4 rounded-2"
                data-bs-dismiss="modal"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </Fragment>
  );
};

export default Cart;
