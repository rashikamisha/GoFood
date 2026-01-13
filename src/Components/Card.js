import React, { useRef, useState, useEffect } from "react";
import { useCart, useDispatchCart } from "./ContextReducer";

export default function Card(props) {
  const dispatch = useDispatchCart();
  const data = useCart();

  const options = props.options;
  const priceOptions = Object.keys(options);

  const [qty, setQty] = useState(1);
  const [size, setSize] = useState("");
  const priceRef = useRef(null);

  const finalPrice = size ? qty * parseInt(options[size]) : 0;

  const handleAddToCart = async () => {
    let food = null;

    for (const item of data) {
      if (item.id === props.foodItem._id && item.size === size) {
        food = item;
        break;
      }
    }

    if (food) {
      dispatch({
        type: "UPDATE",
        id: props.foodItem._id,
        qty: qty,
        price: finalPrice
      });
    } else {
      dispatch({
        type: "ADD",
        id: props.foodItem._id,
        name: props.foodItem.name,
        price: finalPrice,
        qty: qty,
        size: size
      });
    }
  };

  useEffect(() => {
    if (priceRef.current) {
      setSize(priceRef.current.value);
    }
  }, []);

  return (
    <div className="card mt-3" style={{ width: "18rem", maxHeight: "360px" }}>
      <img
        src={props.foodItem.img}
        className="card-img-top"
        alt="food"
        style={{ height: "120px", objectFit: "fill" }}
      />

      <div className="card-body">
        <h5 className="card-title">{props.foodItem.name}</h5>

        <div className="container w-100">

          {/* Quantity */}
          <select
            className="m-2 h-100 bg-success rounded"
            value={qty}
            onChange={(e) => setQty(Number(e.target.value))}
          >
            {Array.from({ length: 6 }, (_, i) => (
              <option key={i + 1} value={i + 1}>
                {i + 1}
              </option>
            ))}
          </select>

          {/* Size */}
          <select
            className="m-2 h-100 bg-success rounded"
            ref={priceRef}
            value={size}
            onChange={(e) => setSize(e.target.value)}
          >
            {priceOptions.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <div className="d-inline h-100 fs-5">
            ₹{finalPrice}/-
          </div>

          <hr />

          <button
            className="btn btn-success justify-center ms-2"
            onClick={handleAddToCart}
            disabled={!size}
          >
            Add to Cart
          </button>

        </div>
      </div>
    </div>
  );
}
