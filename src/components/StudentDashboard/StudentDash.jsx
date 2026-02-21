// import React, { useEffect, useState } from "react";
// import styles from "../styles/StudentDash.module.css";
// import { apiFetch } from "../utils/api";

// function StudentDash() {
//   const [student, setStudent] = useState({
//     name: "Student",
//     email: "Hidden",
//   });

//   // 🔐 Fetch student data securely
//   useEffect(() => {
//     const fetchProfile = async () => {
//       try {
//         // assuming backend returns logged-in user info
//         const res = await apiFetch("/students/me");
//         const data = await res.json();

//         setStudent({
//           name: data.name,
//           email: data.email,
//         });
//       } catch (err) {
//         console.error("Failed to load student data", err);
//       }
//     };

//     fetchProfile();
//   }, []);

//   // 🔓 Logout
//   const handleLogout = () => {
//     localStorage.clear();
//     window.location.href = "/login";
//   };

//   return (
//     <div className={styles.container}>
//       <div className={styles.card}>
//         <h1 className={styles.title}>Student Dashboard</h1>

//         <div className={styles.info}>
//           <p>
//             <span>Name</span>
//             {student.name}
//           </p>
//           <p>
//             <span>Email</span>
//             {student.email}
//           </p>
//           <p>
//             <span>Role</span>
//             Student
//           </p>
//         </div>

//         <div className={styles.actions}>
//           <button className={styles.passwordBtn}>
//             Change Password
//           </button>

//           <button
//             className={styles.passwordBtn}
//             onClick={handleLogout}
//           >
//             Logout
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default StudentDash;


import React, { useMemo } from "react";
import styles from "../styles/StudentDash.module.css";
import { jwtDecode } from "jwt-decode";

function StudentDash() {
  const token = localStorage.getItem("token");

  const student = useMemo(() => {
    if (!token) {
      return { name: "Student", email: "Hidden" };
    }

    try {
      const decoded = jwtDecode(token);
      return {
        name: decoded.name || "Student",
        email: decoded.email || "Hidden",
      };
    } catch {
      return { name: "Student", email: "Hidden" };
    }
  }, [token]);

  const logout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.title}>Student Dashboard</h1>

        <div className={styles.info}>
          <p><span>Name</span>{student.name}</p>
          <p><span>Email</span>{student.email}</p>
          <p><span>Role</span>Student</p>
        </div>

        <button className={styles.passwordBtn}>
          Change Password
        </button>

        <button
          className={styles.passwordBtn}
          onClick={logout}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default StudentDash;