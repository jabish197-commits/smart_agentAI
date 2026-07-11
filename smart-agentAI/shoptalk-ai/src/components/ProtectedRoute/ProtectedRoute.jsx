import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {

  const token =

    localStorage.getItem("token") ||

    localStorage.getItem("authToken") ||

    localStorage.getItem("smartBuyToken");

  if (!token) {

    return <Navigate to="/login" replace />;

  }

  return children;

}

export default ProtectedRoute;
