import { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "../styles/Login.module.css";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch(
        "https://collegeberender.onrender.com/auth/login",
        {
          method: "POST",
          credentials: "include", // ✅ REQUIRED for refresh-token cookie
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email, password }),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Invalid credentials");
        return;
      }

      // ✅ SAVE ACCESS TOKEN (NOT refresh token)
      localStorage.setItem("token", data.accessToken);
      localStorage.setItem("role", data.role);

      // redirect based on role
      if (data.role === "admin") navigate("/admin");
      else if (data.role === "trainer") navigate("/trainer");
      else navigate("/student");

    } catch (err) {
      setError("Server error. Try again later.");
    }
  };

  return (
    <div className={styles.container}>
      <form className={styles.form} onSubmit={handleLogin}>
        <h1>Login</h1>

        {error && <p className={styles.error}>{error}</p>}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Login</button>

        <p className={styles.text}>
          Don’t have an account?{" "}
          <span onClick={() => navigate("/register")}>
            Register
          </span>
        </p>

        <p className={styles.text}>
          Go to Home{" "}
          <span onClick={() => navigate("/")}>
            Home
          </span>
        </p>
      </form>
    </div>
  );
}