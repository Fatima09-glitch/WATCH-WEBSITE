import { useState } from "react";
import { useAuth } from "./AuthContext.js";
import { useNavigate } from "react-router-dom";
import "../styles/Login.css";

const RegisterForm = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const success = register(username, password);

    if (success) {
      alert("Registration successful!");
      navigate("/");
    } else {
      alert("Username already exists!");
    }
  };

  return (
    <div className="loginPageWrapper">
    <form className="login-container" onSubmit={handleSubmit}>
      <h2>Sign Up</h2>

      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        required
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      <button type="submit">Register</button>
    </form>
    </div>
  );
};

export default RegisterForm;
