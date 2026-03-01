import "./Login.css";
import React, { useState } from "react";

function Login() {
  const [userType, setUserType] = useState("user");

  const handleLogin = (e) => {
    e.preventDefault();

    if (userType === "user") {
      console.log("Login as Normal User");
      // redirect to user dashboard
    } else {
      console.log("Login as Company");
      // redirect to company dashboard
    }
  };

  return (
    <div className="login-container">
      
      <form onSubmit={handleLogin}>
<h2>Login</h2>

        {/* User Type Selection */}
        <div>
          <label>
            <input
              type="radio"
              value="user"
              checked={userType === "user"}
              onChange={() => setUserType("user")}
            />
            Normal User
          </label>

          <label style={{ marginLeft: "20px" }}>
            <input
              type="radio"
              value="company"
              checked={userType === "company"}
              onChange={() => setUserType("company")}
            />
            Company
          </label>
        </div>

        <br />

        <input type="email" placeholder="Enter Email" required />
        <br /><br />
        <input type="password" placeholder="Enter Password" required />
        <br /><br />

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;