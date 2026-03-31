
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginWithEmail, loginWithGoogle } from "../services/authService.js";
import "../App.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();


const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await loginWithEmail(email, password);
      navigate("/dashboard");
    } catch (err) {
      setError("Email หรือ Password ไม่ถูกต้อง");
    }
  };


  const handleGoogle = async () => {
    setError("");
    try {
      await loginWithGoogle();
      navigate("/dashboard");
    } catch (err) {
      setError("Google login ไม่สำเร็จ");
    }
  };

    return (
    <div className="login-container" style={{ maxWidth: 400, margin: "100px auto" }}>
      <h2>AirGuard AI <span role="img" aria-label="wind">🌬️</span></h2>
      {error && <p style={{ color: "#ff4d4f", marginBottom: 12 }}>{error}</p>}
      <form onSubmit={handleLogin}>
        <div>
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="กรอก Email"
            required
          />
        </div>

        <div>
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="กรอก Password"
            required
          />
        </div>

        <button type="submit">เข้าสู่ระบบ</button>
      </form>

      <button onClick={handleGoogle}>
        เข้าสู่ระบบด้วย Google
      </button>
    </div>
  );
}

export default Login;