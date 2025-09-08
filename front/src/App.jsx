import React, { useState } from "react";
import "./App.css";
import { GoogleLogin } from "@react-oauth/google";
import Insce from "./Insce";

const App = () => {
  const [page, setPage] = useState("login");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isPasswordShown, setIsPasswordShown] = useState(false);

  // 🔹 Login Handler
  const handleLogin = (e) => {
    e.preventDefault();
    const correctPassword = "12345";

    if (password === correctPassword) {
      alert("✅ Login Successful!");
      setPage("insce"); // Navigate to Insce page on successful login
    } else {
      alert("❌ Wrong password! Try again.");
    }
  };

  // 🔹 Signup Handler
  const handleSignup = (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("❌ Passwords do not match!");
      return;
    }

    if (password.length < 5) {
      alert("⚠️ Password must be at least 5 characters long.");
      return;
    }

    alert(`✅ Signup Successful! Welcome ${fullName}`);
    setPage("login"); // redirect back to login after signup
  };

  // 🔹 Insce Page
  if (page === "insce") return <Insce />;

  // 🔹 Signup Page
  if (page === "signup") {
    return (
      <div className="signup-container">
        <h2>Create an Account</h2>

        {/* Social Signup */}
        <div className="social-login">
          <GoogleLogin
            onSuccess={(credentialResponse) => {
              console.log("Google signup success:", credentialResponse);
              alert("✅ Google Signup Successful!");
              setPage("insce"); // Navigate to Insce page after signup
            }}
            onError={() => {
              console.log("Signup Failed");
            }}
          />
          <button className="social-button">
            <img src="face.jpeg" alt="facebook" className="social-icon" />
            Facebook
          </button>
        </div>

        <p className="seperater">
          <span>or</span>
        </p>

        <form className="signup-form" onSubmit={handleSignup}>
          <input
            type="text"
            placeholder="Full Name"
            className="input-field"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />
          <input
            type="email"
            placeholder="Email address"
            className="input-field"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            className="input-field"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <input
            type="password"
            placeholder="Confirm Password"
            className="input-field"
            required
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
          <button type="submit" className="signup-button">
            Sign Up
          </button>
        </form>

        <p className="signup-text">
          Already have an account?{" "}
          <a href="#" onClick={() => setPage("login")}>
            Log in
          </a>
        </p>
      </div>
    );
  }

  // 🔹 Login Page
  return (
    <div className="login-container">
      <h2>Log in with</h2>

      {/* Social Login */}
      <div className="social-login">
        <GoogleLogin
          onSuccess={(credentialResponse) => {
            console.log("Google login success:", credentialResponse);
            alert("✅ Google Login Successful!");
            setPage("insce"); // Navigate to Insce page after successful Google login
          }}
          onError={() => {
            console.log("Login Failed");
          }}
        />
        <button className="social-button">
          <img src="face.jpeg" alt="facebook" className="social-icon" />
          Facebook
        </button>
      </div>

      <p className="seperater">
        <span>or</span>
      </p>

      <form className="login-form" onSubmit={handleLogin}>
        <div className="input-wrapper">
          <input
            type="email"
            placeholder="Email address"
            className="input-field"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <i className="material-symbols-rounded">mail</i>
        </div>

        <div className="input-wrapper">
          <input
            type={isPasswordShown ? "text" : "password"}
            placeholder="Password"
            className="input-field"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <i className="material-symbols-rounded">lock</i>
          <i
            className="material-symbols-rounded eye-icon"
            onClick={() => setIsPasswordShown((prev) => !prev)}
            style={{ cursor: "pointer" }}
          >
            {isPasswordShown ? "visibility" : "visibility_off"}
          </i>
        </div>

        <a href="#" className="forgot-possword-link">
          Forgot Password ?
        </a>
        <button type="submit" className="login-button">
          Log In
        </button>
      </form>

      <p className="signup-text">
        Don't have an account?{" "}
        <a href="#" onClick={() => setPage("signup")}>
          Signup now
        </a>
      </p>
    </div>
  );
};

export default App;
