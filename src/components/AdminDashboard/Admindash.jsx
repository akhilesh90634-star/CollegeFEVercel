// import { useEffect, useState } from "react";
// import styles from "../styles/Admin.module.css";

// export default function Admindash() {
//   const token = localStorage.getItem("token");

//   const [students, setStudents] = useState([]);
//   const [trainers, setTrainers] = useState([]);

//   // Trainer register
//   const [tname, setTname] = useState("");
//   const [temail, setTemail] = useState("");
//   const [tpassword, setTpassword] = useState("");

//   // Student edit
//   const [editingStudent, setEditingStudent] = useState(null);
//   const [studentName, setStudentName] = useState("");
//   const [studentEmail, setStudentEmail] = useState("");

//   // Trainer edit
//   const [editingTrainer, setEditingTrainer] = useState(null);
//   const [trainerName, setTrainerName] = useState("");
//   const [trainerEmail, setTrainerEmail] = useState("");

//   /* ================= FETCH ================= */
//   const fetchStudents = async () => {
//     const res = await fetch("http://localhost:5000/students", {
//       headers: { Authorization: `Bearer ${token}` },
//     });
//     const data = await res.json();
//     setStudents(Array.isArray(data) ? data : []);
//   };

//   const fetchTrainers = async () => {
//     const res = await fetch("http://localhost:5000/trainers", {
//       headers: { Authorization: `Bearer ${token}` },
//     });
//     const data = await res.json();
//     setTrainers(Array.isArray(data) ? data : []);
//   };

//   useEffect(() => {
//     fetchStudents();
//     fetchTrainers();
//   }, []);

//   /* ================= REGISTER TRAINER ================= */
//   const registerTrainer = async (e) => {
//     e.preventDefault();

//     await fetch("http://localhost:5000/trainers/register", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//         Authorization: `Bearer ${token}`,
//       },
//       body: JSON.stringify({
//         name: tname,
//         email: temail,
//         password: tpassword,
//       }),
//     });

//     setTname("");
//     setTemail("");
//     setTpassword("");
//     fetchTrainers();
//   };

//   /* ================= DELETE ================= */
//   const deleteStudent = async (id) => {
//     await fetch(`http://localhost:5000/students/${id}`, {
//       method: "DELETE",
//       headers: { Authorization: `Bearer ${token}` },
//     });
//     fetchStudents();
//   };

//   const deleteTrainer = async (id) => {
//     await fetch(`http://localhost:5000/trainers/${id}`, {
//       method: "DELETE",
//       headers: { Authorization: `Bearer ${token}` },
//     });
//     fetchTrainers();
//   };

//   /* ================= EDIT STUDENT ================= */
//   const startStudentEdit = (s) => {
//     setEditingStudent(s._id);
//     setStudentName(s.name);
//     setStudentEmail(s.email);
//   };

//   const saveStudent = async () => {
//     await fetch(`http://localhost:5000/students/${editingStudent}`, {
//       method: "PUT",
//       headers: {
//         "Content-Type": "application/json",
//         Authorization: `Bearer ${token}`,
//       },
//       body: JSON.stringify({
//         name: studentName,
//         email: studentEmail,
//       }),
//     });

//     setEditingStudent(null);
//     fetchStudents();
//   };

//   /* ================= EDIT TRAINER ================= */
//   const startTrainerEdit = (t) => {
//     setEditingTrainer(t._id);
//     setTrainerName(t.name);
//     setTrainerEmail(t.email);
//   };

//   const saveTrainer = async () => {
//     await fetch(`http://localhost:5000/trainers/${editingTrainer}`, {
//       method: "PUT",
//       headers: {
//         "Content-Type": "application/json",
//         Authorization: `Bearer ${token}`,
//       },
//       body: JSON.stringify({
//         name: trainerName,
//         email: trainerEmail,
//       }),
//     });

//     setEditingTrainer(null);
//     fetchTrainers();
//   };

//   return (
//     <div className={styles.container}>
//       <h1 className={styles.title}>Admin Dashboard</h1>

//       {/* REGISTER TRAINER */}
//       <div className={styles.card}>
//         <h2>Register Trainer</h2>
//         <form className={styles.form} onSubmit={registerTrainer}>
//           <input value={tname} onChange={(e) => setTname(e.target.value)} placeholder="Name" />
//           <input value={temail} onChange={(e) => setTemail(e.target.value)} placeholder="Email" />
//           <input value={tpassword} onChange={(e) => setTpassword(e.target.value)} placeholder="Password" />
//           <button>Add Trainer</button>
//         </form>
//       </div>

//       {/* STUDENTS */}
//       <div className={styles.card}>
//         <h2>Students</h2>
//         {students.map((s) => (
//           <div key={s._id} className={styles.listItem}>
//             {editingStudent === s._id ? (
//               <>
//                 <input value={studentName} onChange={(e) => setStudentName(e.target.value)} />
//                 <input value={studentEmail} onChange={(e) => setStudentEmail(e.target.value)} />
//                 <button onClick={saveStudent}>Save</button>
//               </>
//             ) : (
//               <>
//                 <span>{s.name} - {s.email}</span>
//                 <div>
//                   <button onClick={() => startStudentEdit(s)}>Edit</button>
//                   <button onClick={() => deleteStudent(s._id)}>Delete</button>
//                 </div>
//               </>
//             )}
//           </div>
//         ))}
//       </div>

//       {/* TRAINERS */}
//       <div className={styles.card}>
//         <h2>Trainers</h2>
//         {trainers.map((t) => (
//           <div key={t._id} className={styles.listItem}>
//             {editingTrainer === t._id ? (
//               <>
//                 <input value={trainerName} onChange={(e) => setTrainerName(e.target.value)} />
//                 <input value={trainerEmail} onChange={(e) => setTrainerEmail(e.target.value)} />
//                 <button onClick={saveTrainer}>Save</button>
//               </>
//             ) : (
//               <>
//                 <span>{t.name} - {t.email}</span>
//                 <div>
//                   <button onClick={() => startTrainerEdit(t)}>Edit</button>
//                   <button onClick={() => deleteTrainer(t._id)}>Delete</button>
//                 </div>
//               </>
//             )}
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// import { useEffect, useState, useCallback } from "react";
// import styles from "../styles/Admin.module.css";

// export default function Admindash() {
//   const token = localStorage.getItem("token");

//   const [students, setStudents] = useState([]);
//   const [trainers, setTrainers] = useState([]);

//   // Trainer register
//   const [tname, setTname] = useState("");
//   const [temail, setTemail] = useState("");
//   const [tpassword, setTpassword] = useState("");

//   // Student edit
//   const [editingStudent, setEditingStudent] = useState(null);
//   const [studentName, setStudentName] = useState("");
//   const [studentEmail, setStudentEmail] = useState("");

//   // Trainer edit
//   const [editingTrainer, setEditingTrainer] = useState(null);
//   const [trainerName, setTrainerName] = useState("");
//   const [trainerEmail, setTrainerEmail] = useState("");

//   /* ================= FETCH ================= */
//   const fetchStudents = useCallback(async () => {
//     const res = await fetch("https://collegeberender.onrender.com/students", {
//       headers: { Authorization: `Bearer ${token}` },
//     });
//     const data = await res.json();
//     setStudents(Array.isArray(data) ? data : []);
//   }, [token]);

//   const fetchTrainers = useCallback(async () => {
//     const res = await fetch("https://collegeberender.onrender.com/trainers", {
//       headers: { Authorization: `Bearer ${token}` },
//     });
//     const data = await res.json();
//     setTrainers(Array.isArray(data) ? data : []);
//   }, [token]);

//   useEffect(() => {
//     fetchStudents();
//     fetchTrainers();
//   }, [fetchStudents, fetchTrainers]);

//   /* ================= REGISTER TRAINER ================= */
//   const registerTrainer = async (e) => {
//     e.preventDefault();

//     await fetch("https://collegeberender.onrender.com/trainers/register", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//         Authorization: `Bearer ${token}`,
//       },
//       body: JSON.stringify({
//         name: tname,
//         email: temail,
//         password: tpassword,
//       }),
//     });

//     setTname("");
//     setTemail("");
//     setTpassword("");
//     fetchTrainers();
//   };

//   /* ================= DELETE ================= */
//   const deleteStudent = async (id) => {
//     await fetch(`https://collegeberender.onrender.com/students/${id}`, {
//       method: "DELETE",
//       headers: { Authorization: `Bearer ${token}` },
//     });
//     fetchStudents();
//   };

//   const deleteTrainer = async (id) => {
//     await fetch(`https://collegeberender.onrender.com/trainers/${id}`, {
//       method: "DELETE",
//       headers: { Authorization: `Bearer ${token}` },
//     });
//     fetchTrainers();
//   };

//   /* ================= EDIT STUDENT ================= */
//   const startStudentEdit = (s) => {
//     setEditingStudent(s._id);
//     setStudentName(s.name);
//     setStudentEmail(s.email);
//   };

//   const saveStudent = async () => {
//     await fetch(`https://collegeberender.onrender.com/students/${editingStudent}`, {
//       method: "PUT",
//       headers: {
//         "Content-Type": "application/json",
//         Authorization: `Bearer ${token}`,
//       },
//       body: JSON.stringify({
//         name: studentName,
//         email: studentEmail,
//       }),
//     });

//     setEditingStudent(null);
//     fetchStudents();
//   };

//   /* ================= EDIT TRAINER ================= */
//   const startTrainerEdit = (t) => {
//     setEditingTrainer(t._id);
//     setTrainerName(t.name);
//     setTrainerEmail(t.email);
//   };

//   const saveTrainer = async () => {
//     await fetch(`https://collegeberender.onrender.com/trainers/${editingTrainer}`, {
//       method: "PUT",
//       headers: {
//         "Content-Type": "application/json",
//         Authorization: `Bearer ${token}`,
//       },
//       body: JSON.stringify({
//         name: trainerName,
//         email: trainerEmail,
//       }),
//     });

//     setEditingTrainer(null);
//     fetchTrainers();
//   };

//   return (
//     <div className={styles.container}>
//       <h1 className={styles.title}>Admin Dashboard</h1>

//       {/* REGISTER TRAINER */}
//       <div className={styles.card}>
//         <h2>Register Trainer</h2>
//         <form className={styles.form} onSubmit={registerTrainer}>
//           <input
//             value={tname}
//             onChange={(e) => setTname(e.target.value)}
//             placeholder="Name"
//           />
//           <input
//             value={temail}
//             onChange={(e) => setTemail(e.target.value)}
//             placeholder="Email"
//           />
//           <input
//             value={tpassword}
//             onChange={(e) => setTpassword(e.target.value)}
//             placeholder="Password"
//             type="password"
//           />
//           <button>Add Trainer</button>
//         </form>
//       </div>

//       {/* STUDENTS */}
//       <div className={styles.card}>
//         <h2>Students</h2>
//         {students.map((s) => (
//           <div key={s._id} className={styles.listItem}>
//             {editingStudent === s._id ? (
//               <>
//                 <input
//                   value={studentName}
//                   onChange={(e) => setStudentName(e.target.value)}
//                 />
//                 <input
//                   value={studentEmail}
//                   onChange={(e) => setStudentEmail(e.target.value)}
//                 />
//                 <button onClick={saveStudent}>Save</button>
//               </>
//             ) : (
//               <>
//                 <span>{s.name} - {s.email}</span>
//                 <div>
//                   <button onClick={() => startStudentEdit(s)}>Edit</button>
//                   <button onClick={() => deleteStudent(s._id)}>Delete</button>
//                 </div>
//               </>
//             )}
//           </div>
//         ))}
//       </div>

//       {/* TRAINERS */}
//       <div className={styles.card}>
//         <h2>Trainers</h2>
//         {trainers.map((t) => (
//           <div key={t._id} className={styles.listItem}>
//             {editingTrainer === t._id ? (
//               <>
//                 <input
//                   value={trainerName}
//                   onChange={(e) => setTrainerName(e.target.value)}
//                 />
//                 <input
//                   value={trainerEmail}
//                   onChange={(e) => setTrainerEmail(e.target.value)}
//                 />
//                 <button onClick={saveTrainer}>Save</button>
//               </>
//             ) : (
//               <>
//                 <span>{t.name} - {t.email}</span>
//                 <div>
//                   <button onClick={() => startTrainerEdit(t)}>Edit</button>
//                   <button onClick={() => deleteTrainer(t._id)}>Delete</button>
//                 </div>
//               </>
//             )}
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }


import { useEffect, useState, useCallback } from "react";
import styles from "../styles/Admin.module.css";

export default function Admindash() {
  const token = localStorage.getItem("token");

  const [students, setStudents] = useState([]);
  const [trainers, setTrainers] = useState([]);

  // Trainer register
  const [tname, setTname] = useState("");
  const [temail, setTemail] = useState("");
  const [tpassword, setTpassword] = useState("");

  // Student edit
  const [editingStudent, setEditingStudent] = useState(null);
  const [studentName, setStudentName] = useState("");
  const [studentEmail, setStudentEmail] = useState("");

  // Trainer edit
  const [editingTrainer, setEditingTrainer] = useState(null);
  const [trainerName, setTrainerName] = useState("");
  const [trainerEmail, setTrainerEmail] = useState("");

  /* ================= LOGOUT ================= */
  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  /* ================= FETCH ================= */
  const fetchStudents = useCallback(async () => {
    const res = await fetch("https://collegeberender.onrender.com/students", {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    setStudents(Array.isArray(data) ? data : []);
  }, [token]);

  const fetchTrainers = useCallback(async () => {
    const res = await fetch("https://collegeberender.onrender.com/trainers", {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    setTrainers(Array.isArray(data) ? data : []);
  }, [token]);

  useEffect(() => {
    fetchStudents();
    fetchTrainers();
  }, [fetchStudents, fetchTrainers]);

  /* ================= REGISTER TRAINER ================= */
  const registerTrainer = async (e) => {
    e.preventDefault();

    await fetch("https://collegeberender.onrender.com/trainers/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        name: tname,
        email: temail,
        password: tpassword,
      }),
    });

    setTname("");
    setTemail("");
    setTpassword("");
    fetchTrainers();
  };

  /* ================= DELETE ================= */
  const deleteStudent = async (id) => {
    await fetch(`https://collegeberender.onrender.com/students/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    fetchStudents();
  };

  const deleteTrainer = async (id) => {
    await fetch(`https://collegeberender.onrender.com/trainers/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    fetchTrainers();
  };

  /* ================= EDIT STUDENT ================= */
  const startStudentEdit = (s) => {
    setEditingStudent(s._id);
    setStudentName(s.name);
    setStudentEmail(s.email);
  };

  const saveStudent = async () => {
    await fetch(
      `https://collegeberender.onrender.com/students/${editingStudent}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: studentName,
          email: studentEmail,
        }),
      }
    );

    setEditingStudent(null);
    fetchStudents();
  };

  /* ================= EDIT TRAINER ================= */
  const startTrainerEdit = (t) => {
    setEditingTrainer(t._id);
    setTrainerName(t.name);
    setTrainerEmail(t.email);
  };

  const saveTrainer = async () => {
    await fetch(
      `https://collegeberender.onrender.com/trainers/${editingTrainer}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: trainerName,
          email: trainerEmail,
        }),
      }
    );

    setEditingTrainer(null);
    fetchTrainers();
  };

  return (
    <div className={styles.container}>
      {/* HEADER */}
      <div className={styles.header}>
        <h1 className={styles.title}>Admin Dashboard</h1>
        <button className={styles.logoutBtn} onClick={handleLogout}>
          Logout
        </button>
      </div>

      {/* REGISTER TRAINER */}
      <div className={styles.card}>
        <h2>Register Trainer</h2>
        <form className={styles.form} onSubmit={registerTrainer}>
          <input
            value={tname}
            onChange={(e) => setTname(e.target.value)}
            placeholder="Name"
          />
          <input
            value={temail}
            onChange={(e) => setTemail(e.target.value)}
            placeholder="Email"
          />
          <input
            value={tpassword}
            onChange={(e) => setTpassword(e.target.value)}
            placeholder="Password"
            type="password"
          />
          <button>Add Trainer</button>
        </form>
      </div>

      {/* STUDENTS */}
      <div className={styles.card}>
        <h2>Students</h2>
        {students.map((s) => (
          <div key={s._id} className={styles.listItem}>
            {editingStudent === s._id ? (
              <>
                <input
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                />
                <input
                  value={studentEmail}
                  onChange={(e) => setStudentEmail(e.target.value)}
                />
                <button onClick={saveStudent}>Save</button>
              </>
            ) : (
              <>
                <span>
                  {s.name} - {s.email}
                </span>
                <div>
                  <button onClick={() => startStudentEdit(s)}>Edit</button>
                  <button onClick={() => deleteStudent(s._id)}>Delete</button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>

      {/* TRAINERS */}
      <div className={styles.card}>
        <h2>Trainers</h2>
        {trainers.map((t) => (
          <div key={t._id} className={styles.listItem}>
            {editingTrainer === t._id ? (
              <>
                <input
                  value={trainerName}
                  onChange={(e) => setTrainerName(e.target.value)}
                />
                <input
                  value={trainerEmail}
                  onChange={(e) => setTrainerEmail(e.target.value)}
                />
                <button onClick={saveTrainer}>Save</button>
              </>
            ) : (
              <>
                <span>
                  {t.name} - {t.email}
                </span>
                <div>
                  <button onClick={() => startTrainerEdit(t)}>Edit</button>
                  <button onClick={() => deleteTrainer(t._id)}>Delete</button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}