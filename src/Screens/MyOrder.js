import React, { useEffect, useState } from "react";
import Navbar from "../Components/Navbar";

export default function MyOrder() {
  const [orderData, setorderData] = useState([]);

  const fetchMyOrder = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/myOrder", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: localStorage.getItem("userEmail"),
        }),
      });

      const json = await res.json();
      console.log("MY ORDER DATA 👉", json); // for debugging
      setorderData(json.orderData || []);
    } catch (err) {
      console.error("Order fetch error", err);
    }
  };

  useEffect(() => {
    fetchMyOrder();
  }, []);

  return (
    <div>
      <Navbar />

      <div className="container">
        <div className="row">
          {orderData.length > 0 ? (
            orderData.map((data, index) =>
              data.order_data.map((item, idx) => {
                // If it's an Order_date, show date
                if (item.Order_date) {
                  return (
                    <div
                      className="col-12"
                      key={`${index}-${idx}`}
                    >
                      <div className="m-auto mt-5 text-white">
                        {item.Order_date}
                        <hr />
                      </div>
                    </div>
                  );
                }

                // Else it's food items array
                return item.map((arrayData, arrayIndex) => (
                  <div
                    className="col-12 col-md-6 col-lg-3"
                    key={`${index}-${idx}-${arrayIndex}`}
                  >
                    <div
                      className="card mt-3"
                      style={{ width: "20rem", maxHeight: "360px" }}
                    >
                      <img
                        src={arrayData.img}
                        className="card-img-top"
                        alt={arrayData.name}
                        style={{ height: "120px", objectFit: "fill" }}
                      />
                      <div className="card-body">
                        <h5 className="card-title">{arrayData.name}</h5>
                        <div
                          className="container w-100 p-0"
                          style={{ height: "38px" }}
                        >
                          <span className="m-1">{arrayData.qty}</span>
                          <span className="m-1">{arrayData.size}</span>
                          <span className="m-1">{data.Order_date}</span>
                          <div className="d-inline ms-2 h-100 w-20 fs-5">
                            ₹{arrayData.price}/-
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ));
              })
            )
          ) : (
            <h1>No Order !!</h1>
          )}
        </div>
      </div>
    </div>
  );
}
