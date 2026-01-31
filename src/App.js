import React, { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Header from "./components/Layout/Header";
import Footer from "./components/Layout/Footer";
import Dashboard from "./components/Pages/Dashboard";
import Login from "./components/Auth/Login";
import SignUp from "./components/Auth/SignUp";
import ResumeForm from './components/Resume/ResumeForm';
import ResumePreview from "./components/Resume/ResumePreview";
import ResumeDownload from "./components/Resume/ResumeDownload";
import ResumeCard from "./components/Resume/ResumeCard";



function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <Routes>

 
      <Route
        path="/login"
        element={<Login setIsLoggedIn={setIsLoggedIn} />}
      />

      <Route
        path="/signup"
        element={<SignUp />}
      />

      
      <Route
        path="/dashboard"
        element={
          isLoggedIn ? (
            <>
              <Header />
              <Dashboard />
              <ResumeForm />
              <br></br>
              <ResumePreview />
              <ResumeDownload />
              <br></br>
              <ResumeCard />
              <Footer />
            </>
          ) : (
            <Navigate to="/login" />
          )
        }
      />
      <Route
        path="*"
        element={<Navigate to="/login" />}
      />

    </Routes>
  );
}

export default App;
