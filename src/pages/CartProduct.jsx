import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import { useDispatch } from "react-redux";
import { removeItem, incrementItem, decrementItem } from "../Redux/ProductSlice";
import CustomButton from "./Custombutton";

const CartProduct = ({ item }) => {
  const dispatch = useDispatch();

  const deleteItem = (target) => {
    dispatch(removeItem(target.id));
  };

  const addItem = (target) => {
    dispatch(incrementItem(target));
  };

  const reduceItem = (target) => {
    dispatch(decrementItem(target));
  };

  return (
    <div className="cart-container anim-fade-up">
      <div className="row g-0 align-items-center">
        <div className="col-lg-2 col-sm-3 cartimg">
          <img src={item.thumbnail} alt={item.title || "Cart product"} />
        </div>
        <div className="col-lg-10 col-sm-9 p-3 p-md-4">
          {item.title && <h6 className="fw-semibold mb-1">{item.title}</h6>}
          <div className="product-description text-muted mb-3">
            {item.description}
          </div>
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
            <div className="d-flex align-items-center gap-2 qty-control-group">
              <CustomButton
                btnStyle="product-decrementbtn"
                title="-"
                btnonClick={() => reduceItem(item)}
              />
              <div className="product-quantity">{item.quantity}</div>
              <CustomButton
                btnStyle="product-incrementbtn"
                title="+"
                btnonClick={() => addItem(item)}
              />
            </div>
            <div className="product-price fw-semibold">$ {item.price}</div>
          </div>
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mt-3 pt-2 border-top">
            <div className="item-total">
              Item Total : {item.price} x {item.quantity} ={" "}
              <strong>$ {(item.price * item.quantity).toFixed(2)}</strong>
            </div>
            <button
              type="button"
              className="product-deletebtn d-inline-flex align-items-center gap-1"
              onClick={() => deleteItem(item)}
            >
              <DeleteOutlineIcon fontSize="small" />
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartProduct;
