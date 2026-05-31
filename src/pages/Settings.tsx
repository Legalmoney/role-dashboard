import { useAuth } from "../context/useAuth";
import { Navigate } from "react-router-dom";

export const Settings = () => {
  const { user } = useAuth();

  if (!user || user.role !== "admin") {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Settings</h1>
      <p>Admin only settings page</p>
    </div>
  );
};