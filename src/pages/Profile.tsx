import { useAuth } from "../context/useAuth";

export const Profile = () => {
  const { user } = useAuth();

  return (
    <div style={{ padding: "20px" }}>
      <h1>Profile</h1>

      <p>Name: {user?.name}</p>
      <p>Role: {user?.role}</p>
    </div>
  );
};