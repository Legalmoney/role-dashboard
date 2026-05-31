import { useAuth } from "../context/useAuth";

export const RoleDashboard = () => {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Dashboard</h1>

      <p>
        Welcome {user.name} ({user.role})
      </p>

      {user.role === "admin" && <p>Admin Controls: Manage users & system</p>}
      {user.role === "editor" && <p>Editor Panel: Create & edit content</p>}
      {user.role === "viewer" && <p>Viewer Panel: Read-only access</p>}
    </div>
  );
};