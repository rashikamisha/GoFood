import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {

  const [isSignup, setIsSignup] = useState(false);

  const [credentials, setCredentials] = useState({
    email: "",
    password: "",
    name: "",
    address: ""
  });

  let navigate = useNavigate();

  // 🔹 LOGIN SUBMIT
  const handleLoginSubmit = async (e) => {
    e.preventDefault();

    const response = await fetch("http://localhost:5000/api/loginuser", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: credentials.email,
        password: credentials.password,
      }),
    });

    const json = await response.json();

    if (json.success) {
      localStorage.setItem("userEmail", credentials.email);
      localStorage.setItem("token", json.authToken);
      navigate("/");
    } else {
      alert("Enter Valid Credentials");
    }
  };

  // 🔹 SIGNUP SUBMIT (dummy – API baad me connect kar sakti ho)
  const handleSignupSubmit = (e) => {
    e.preventDefault();
    alert("Signup Successful");
    setIsSignup(false); // signup ke baad login page
  };

  const onChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  return (
    <div
      style={{
        backgroundImage:
          'url("https://images.pexels.com/photos/326278/pexels-photo-326278.jpeg")',
        height: "100vh",
        backgroundSize: "cover",
      }}
    >
      <div className="container d-flex justify-content-center align-items-center h-100">
        <form
          onSubmit={isSignup ? handleSignupSubmit : handleLoginSubmit}
          className="p-4 bg-dark text-white rounded"
          style={{ width: "350px" }}
        >
          <h3 className="text-center mb-3">
            {isSignup ? "Signup" : "Login"}
          </h3>

          {isSignup && (
            <>
              <input
                type="text"
                className="form-control mb-2"
                placeholder="Name"
                name="name"
                onChange={onChange}
              />
              <input
                type="text"
                className="form-control mb-2"
                placeholder="Address"
                name="address"
                onChange={onChange}
              />
            </>
          )}

          <input
            type="email"
            className="form-control mb-2"
            placeholder="Email"
            name="email"
            onChange={onChange}
          />

          <input
            type="password"
            className="form-control mb-3"
            placeholder="Password"
            name="password"
            onChange={onChange}
          />

          <button type="submit" className="btn btn-success w-100">
            {isSignup ? "Signup" : "Login"}
          </button>

          <button
            type="button"
            className="btn btn-danger w-100 mt-2"
            onClick={() => setIsSignup(!isSignup)}
          >
            {isSignup ? "Already a User" : "New User"}
          </button>
        </form>
      </div>
    </div>
  );
}

