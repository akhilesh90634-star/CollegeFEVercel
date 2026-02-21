// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Home from "./components/Home/Home"
// import Login from "./components/auth/Login";
// import Reg from "./components/auth/Reg";

// function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/register" element={<Reg />} />
//         <Route path="/login" element={<Login />} />
//       </Routes>
//     </BrowserRouter>  
//   );
// }

// export default App;

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./components/auth/Login";
import Reg from "./components/auth/Reg";
import Home from "./components/Home/Home";

import AdminDash from "./components/AdminDashboard/Admindash";
import TrainerDash from "./components/TrainerDashboard/TrainerDash";
import StudentDash from "./components/StudentDashboard/StudentDash";

import ProtectedRoute from "./components/auth/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Reg />} />

        <Route
          path="/admin"
          element={
            <ProtectedRoute role="admin">
              <AdminDash />
            </ProtectedRoute>
          }
        />

        <Route
          path="/trainer"
          element={
            <ProtectedRoute role="trainer">
              <TrainerDash />
            </ProtectedRoute>
          }
        />

        <Route
          path="/student"
          element={
            <ProtectedRoute role="student">
              <StudentDash />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
