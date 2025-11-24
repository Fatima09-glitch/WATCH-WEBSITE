import { useAuth } from "../auth/AuthContext";
import { useNavigate } from "react-router-dom";
import "../styles/admin.css";

const AdminPanel = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  if (!user) {
    navigate("/");   // prevents crash
    return null;
  }

  return (
    <div className="adminPanel">
      <h1>Admin Panel</h1>
      <p>Welcome, {user.username}. Choose what you want to manage.</p>

      <div className="adminButtons">
        <button onClick={() => navigate("/Edit")} className="adminBtn">
          Edit Movies
        </button>

        <button onClick={() => navigate("/EditTv")} className="adminBtn">
          Edit TV-Show
        </button>
      </div>
    </div>
  );
};

export default AdminPanel;
