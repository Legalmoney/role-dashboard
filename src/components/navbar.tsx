import { useAuth } from "../context/useAuth";
import { Link, useNavigate } from "react-router-dom";

export const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();


  if (!user) {
  return (
    <div style={{ padding: "10px", borderBottom: "1px solid #ccc" }}>
      <h3>Dashboard App</h3>
    </div>
  );
}

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div style={{ display: "flex", justifyContent: "space-between", padding: "10px", borderBottom: "1px solid #ccc" }}>
      <div>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/profile" style={{ marginLeft: "10px" }}>Profile</Link>

        {user.role === "admin" && (
          <Link to="/settings" style={{ marginLeft: "10px" }}>
            Settings
          </Link>
        )}
      </div>

      <div>
        <span style={{ marginRight: "10px" }}>
          {user.name} ({user.role})
        </span>
        <button onClick={handleLogout}>Logout</button>
      </div>
    </div>
  );
};