import React from "react";
import { Route, Routes } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import "./App.css";
import UserProvier from "./context/UserContext";
import Dashboard from "./pages/Dashboard";
import EditResume from "./components/EditResume";
import { Toaster } from "react-hot-toast";

function App() {
  return (
    <UserProvier>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/resume/:resumeId" element={<EditResume/>} />
      </Routes>
      <Toaster toastOptions={{
        className: '',
        style: {
          fontSize: '13px'
        }
      }}>
        
      </Toaster>
      
    </UserProvier>
  );
}
export default App;
