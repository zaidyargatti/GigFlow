import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import api from "../utils/Axios";

const ProtectedRoute = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const [isAuth, setIsAuth] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        await api.get("/auth/me"); // ✅ NOW EXISTS
        setIsAuth(true);
      } catch {
        setIsAuth(false);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spinner />
      </div>
    );
  }

  if (!isAuth) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

const Spinner = () => (
  <div className="w-8 h-8 border-4 border-black border-t-transparent rounded-full animate-spin"></div>
);

export default ProtectedRoute;
