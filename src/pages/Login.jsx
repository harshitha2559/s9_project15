import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    if (username === "admin" && password === "admin123") {
      navigate("/admin");
    } else if (username === "user" && password === "user123") {
      navigate("/user");
    } else {
      setError("Invalid Username or Password");
    }
  };

  return (
    <div className="login-container">

      {/* Floating background shapes */}
      <div className="login-circle l1"></div>
      <div className="login-circle l2"></div>

      <div className="login-card">

        <h2 className="login-title">🔐 Welcome Back</h2>
        <p className="login-subtitle">Login to access your dashboard</p>

        <input
          type="text"
          placeholder="Username"
          className="login-input"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="login-input"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && <p className="error-text">{error}</p>}

        <button className="login-btn" onClick={handleLogin}>
          Login →
        </button>

      </div>

    </div>
  );
}

export default Login;