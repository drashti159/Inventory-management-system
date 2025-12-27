import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import { useState, useEffect } from "react";
import ProtectedRoute from "./components/ProtectedRoutes";
import api from "./api/api";
function App() {
  const [auth, setAuth] = useState(null);

  useEffect(() => {
    api.get("check-session.php").then((res) => {
      setAuth(res.data.loggedIn);
    });
  }, []);
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login setAuth={setAuth} />} />
        <Route path="/register" element={<Register />} />
        <Route element={<ProtectedRoute auth={auth} />}>
          <Route path="/" element={<Home />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
