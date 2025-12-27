import { useState } from "react";
import api from "../api/api";
import { useNavigate } from "react-router-dom";

function Register(){
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const register = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("username", username);
    formData.append("password", password);

    const res = await api.post("register.php", formData);

    if (res.data.status === "success") {
      alert("Registered successfully");
      navigate("/");
    } else {
      alert("Registration failed");
    }
  };

  return (
    <form onSubmit={register}>
      <h2>Register</h2>

      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={e => setUsername(e.target.value)}
        required
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={e => setPassword(e.target.value)}
        required
      />

      <button type="submit">Register</button>
    </form>
  );
}

export default Register;
