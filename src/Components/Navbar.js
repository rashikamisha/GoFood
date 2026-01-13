import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Badge from 'react-bootstrap/Badge'
import Modal from '../Model'        // ✅ name correct
import Cart from '../Screens/Cart' // ✅ Cart import (path check)
import { useCart } from '../Components/ContextReducer';

export default function Navbar() {

  const [cartView, setCartView] = useState(false)
  let data = useCart();
  const navigate = useNavigate()
  const authToken = localStorage.getItem("token")

  const handleLogout = () => {
    localStorage.removeItem("token")
    navigate("/login")
  }

  return (
    <nav className="navbar navbar-dark bg-success">
      <div className="container-fluid d-flex align-items-center">

        {/* 🔹 LOGO */}
        <Link className="navbar-brand fs-1 fst-italic fw-bold text-dark" to="/">
          GoFood
        </Link>

        {/* 🔹 LEFT MENU */}
        <ul className="navbar-nav d-flex flex-row ms-3">
          <li className="nav-item">
            <Link className="nav-link active" to="/" style={{ color: "#1f1f1f" }}>
              Home
            </Link>
          </li>

          {authToken && (
            <li className="nav-item ms-3 d-flex align-items-center">
              <Link
                to="/myOrder"
                className="btn btn-sm"
                style={{
                  backgroundColor: "#6f42c1",
                  color: "white",
                  padding: "4px 14px",
                  fontSize: "14px",
                }}
              >
                My Orders
              </Link>
            </li>
          )}
        </ul>

        {/* 🔹 RIGHT SIDE */}
        <div className="d-flex ms-auto align-items-center">
          {authToken ? (
            <>
              <button
                className="btn bg-white btn-outline-light me-2"
                onClick={() => setCartView(true)}   // ✅ FIX
              >
                My Cart {" "}
                <Badge pill bg="danger">{data.length}</Badge>
              </button>

              {/* ✅ FIXED */}
              {cartView && (
                <Modal onClose={() => setCartView(false)}>
                  <Cart />
                </Modal>
              )}

              <button className="btn btn-danger" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link className="btn btn-danger me-2" to="/login">
                Login
              </Link>
              <Link className="btn bg-white text-success" to="/creatuser">
                Signup
              </Link>
            </>
          )}
        </div>

      </div>
    </nav>
  )
}
