import { useNavigate } from "react-router-dom";
import styles from "../styles/Reg.module.css";
import { useState } from "react";
import axios from "axios";

export default function Reg() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const navigate = useNavigate();

  async function register(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    const data = { name, email, password };

    try {
       await axios.post(
        "https://collegeberender.onrender.com/students/register",
        data
      );

      setSuccess("Account created successfully 🎉");

      // clear fields
      setName("");
      setEmail("");
      setPassword("");

      // optional auto-redirect
      setTimeout(() => navigate("/login"), 1500);

    } catch (err) {
      setError(
        err.response?.data?.message || "Registration failed"
      );
    }
  }

  return (
    <div className={styles.container}>
      <form className={styles.form} onSubmit={register}>
        <h1>Create Student Account</h1>

        {error && <p className={styles.error}>{error}</p>}
        {success && <p className={styles.success}>{success}</p>}

        <input
          type="text"
          placeholder="Username"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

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

        <button type="submit">Register</button>

        <p className={styles.text}>
          Already have an account?{" "}
          <span onClick={() => navigate("/login")}>Login</span>
        </p>
      </form>
    </div>
  );
}
