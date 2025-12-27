import { useNavigate } from 'react-router-dom';
import { Link } from "react-router-dom";

import api from "../api/api";
 function Navbar() {
  const navigate = useNavigate();
  const logout = async (e) => {
    e.preventDefault();
    const res = await api.post("logout.php");
    if (res.data.status === "success") {
      navigate("/login");       
    } else {
      alert("Logout Failed");
    }
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm">
      <h1 className="navbar-brand fw-bold">Inventory Management System</h1>
      <div className="collapse navbar-collapse">
        <ul className="navbar-nav ms-auto">
          <li className="nav-item">
            <Link className="nav-link mx-3" to="/">Home</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link mx-3" to="/product">Products</Link>
          </li>
          <li className="nav-item">
          <button className='btn btn-link nav-link text-danget' onClick={logout}>Logout</button>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar