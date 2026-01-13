import React, { useEffect } from "react";
import { useCart, useDispatchCart } from "../Components/ContextReducer";
import { loadStripe } from "@stripe/stripe-js";

export default function Cart() {
  const data = useCart();
  const dispatch = useDispatchCart();

  async function handleCheckOut() {
    if (data.length === 0) return;

    try {
      const orderDate = new Date().toDateString();

      // ✅ SAVE ORDER (FORMAT FIXED)
      await fetch("http://localhost:5000/api/orderData", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: localStorage.getItem("userEmail"),
          order_data: [
            { Order_date: orderDate },
            data
          ],
        }),
      });

      // ✅ CLEAR CART
      dispatch({ type: "DROP" });
      localStorage.removeItem("Lastcart");

      // ✅ STRIPE PAYMENT
      const stripe = await loadStripe(
        "pk_test_51PY4lKRpg92mkcsJkY02HuqqpQxOuw9RCItMhcfUtVa8Zal8pM0OEII4RRfOKPUx5KhrmG7VnLd7yy3zVDcUgqLP00raIdsCLy"
      );

      const response = await fetch(
        "http://localhost:5000/api/create-checkout-session",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ products: data }),
        }
      );

      const session = await response.json();

      await stripe.redirectToCheckout({
        sessionId: session.id,
      });
    } catch (err) {
      console.error("Checkout Error:", err);
    }
  }

  useEffect(() => {
    const savedCart = localStorage.getItem("Lastcart");
    if (savedCart) {
      dispatch({ type: "UPDATE", data: JSON.parse(savedCart) });
    }
  }, [dispatch]);

  if (data.length === 0) {
    return (
      <div className="m-5 w-100 text-center fs-3 text-white">
        The Cart is Empty!
      </div>
    );
  }

  const totalPrice = data.reduce((sum, food) => sum + food.price, 0);

  return (
    <div className="container m-auto mt-5 table-responsive">
      <table className="table table-hover">
        <thead className="text-success fs-4">
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Quantity</th>
            <th>Option</th>
            <th>Amount</th>
            <th></th>
          </tr>
        </thead>

        <tbody>
          {data.map((food, index) => (
            <tr className="text-white" key={index}>
              <td>{index + 1}</td>
              <td>{food.name}</td>
              <td>{food.qty}</td>
              <td>{food.size}</td>
              <td>{food.price}</td>
              <td>
                <button
                  className="btn p-0 text-warning"
                  onClick={() => dispatch({ type: "REMOVE", index })}
                >
                  CANCEL
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h1 className="fs-2 text-white">Total Price: ₹{totalPrice}/-</h1>

      <button className="btn bg-success mt-4" onClick={handleCheckOut}>
        Check Out
      </button>
    </div>
  );
}
