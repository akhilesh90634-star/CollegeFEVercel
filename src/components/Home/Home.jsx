import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useState } from "react";
import styles from "../styles/Home.module.css";

export default function Home() {
  const navigate = useNavigate();
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);

  async function fetchStudents() {
    try {
      setLoading(true);
      const res = await axios.get("https://collegeberender.onrender.com/students");
      setStudents(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.glowBg} />

      <h1 className={styles.title}>COLLEGE PORTAL</h1>
      <p className={styles.subtitle}>Neon access point ✦</p>

      <div className={styles.actions}>
        <button className={styles.btn} onClick={() => navigate("/login")}>
          LOGIN
        </button>
        <button className={styles.btnAlt} onClick={() => navigate("/register")}>
          REGISTER
        </button>
        <button className={styles.btnGlow} onClick={fetchStudents}>
          FETCH STUDENTS
        </button>
      </div>

      {loading && <p className={styles.loading}>Fetching data…</p>}

      <div className={styles.studentGrid}>
        {students.map((student, index) => (
          <div key={index} className={styles.card}>
            <span className={styles.index}>#{index + 1}</span>
            <h3>{student.name}</h3>
            <p>{student.email}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
