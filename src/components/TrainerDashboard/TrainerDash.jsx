import React, { useMemo } from "react";
import styles from "../styles/TrainerDash.module.css";
import { jwtDecode } from "jwt-decode";

function TrainerDash() {
  const token = localStorage.getItem("token");

  const trainer = useMemo(() => {
    if (!token) {
      return {
        name: "Trainer",
        email: "Hidden",
      };
    }

    try {
      const decoded = jwtDecode(token);

      return {
        name: decoded.name || "Trainer",
        email: decoded.email || "Hidden",
      };
    } catch (error) {
      console.error("Invalid token:", error);
      return {
        name: "Trainer",
        email: "Hidden",
      };
    }
  }, [token]);

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.title}>Trainer Dashboard</h1>

        <div className={styles.info}>
          <p>
            <span>Name</span>
            {trainer.name}
          </p>
          <p>
            <span>Email</span>
            {trainer.email}
          </p>
          <p>
            <span>Role</span>
            Trainer
          </p>
        </div>

        <button className={styles.passwordBtn}>
          Change Password
        </button>

        <button
          className={styles.passwordBtn}
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default TrainerDash;