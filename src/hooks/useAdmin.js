import {
  useAuth,
} from "../context/AuthContext";

export default function useAdmin() {

  const {
    role,
  } = useAuth();

  return (
    role === "admin"
  );

}