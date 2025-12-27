import { Navigate, Outlet } from "react-router-dom";
import Navbar from "./Navbar";
export default function ProtectedRoute({ auth }) {
  if (auth === null) return null;
  return auth ? <div><Navbar /><Outlet /></div> : <Navigate to="/" />;
}