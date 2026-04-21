import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import AuthPages from "./components/Auth";
import ManagerDashboard from "./components/Company";
import StudentDashboard from "./components/Student";
import TeacherDashboard from "./components/Teacher";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AuthPages />} />
        <Route path="/student" element={<StudentDashboard />} />
        <Route path="/teacher" element={<TeacherDashboard />} />
        <Route path="/company" element={<ManagerDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
