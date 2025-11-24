import { useAuth } from "./AuthContext.js";
import LoginForm from "./LoginForm";
import "../styles/Login.css";

const Login = () => {
  const { user, logout } = useAuth();

  return (
    <div className="loginPageWrapper">
      <div className="login-container">
        {user ? (
          <div className="logged-in-message">
            <h2>Welcome, {user.username}!</h2>
            <button className="logoutBtn" onClick={logout}>
              Logout
            </button>
          </div>
        ) : (
          <LoginForm />
        )}
      </div>
    </div>
  );
};

export default Login;
