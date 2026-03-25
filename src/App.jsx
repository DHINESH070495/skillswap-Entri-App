import { Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";
import Login from "./components/Login";
import Register from "./components/Register";
import Profile from "./components/Profile";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import bgImage from "./assets/E-learning.png";
import UserCards from "./components/UserCards";
import Requests from "./components/Requests";
import Chat from "./components/Chat";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(
    localStorage.getItem("isAuthenticated") === "true"
  );

  return (
    <div className="relative min-h-screen ">

      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-40 "
        style={{ backgroundImage: `url(${bgImage})` }}
      ></div>

      {/* Main */}
      <div className="relative z-10 min-h-screen bg-gradient-to-br from-indigo-100/80 via-purple-100/80 to-pink-100/80">
        
        {/* Navbar */}
        <Navbar
          isAuthenticated={isAuthenticated}
          setIsAuthenticated={setIsAuthenticated}
        />

        {/* Main Section */}
        <div
          className={` m-6 p-6 min-h-[85vh] px-6 ${
            isAuthenticated
              ? "flex justify-center items-start"
              : "flex items-center justify-center gap-10"
          }`}
        >

          {/* Left Side (ONLY before login) */}
          {!isAuthenticated && (
            <div className="flex-1 text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight">
                SkillSwap <br />
                <span className="text-indigo-600">
                  E-Learning Platform
                </span>
              </h1>

              <p className="mt-4 text-gray-600">
                Learn, share and grow your skills with others on SkillSwap.<br />
                Join our community of learners and educators today!
              </p>
            </div>
          )}

          {/* Right Side */}
          <div
            className={`flex justify-center ${
              isAuthenticated ? "w-full" : "flex-1"
            }`}
          >
            <div
              className={`bg-white shadow-2xl rounded-3xl p-6 ${
                isAuthenticated ? "w-full max-w-6xl" : "w-full max-w-md"
              }`}
            >

              {/* Optional Welcome */}
              {isAuthenticated && (
                <h2 className="text-xl font-semibold text-center mb-4 ">
                  Welcome to SkillSwap! Explore your matches below.
                </h2>
              )}

              <Routes>
                {/* Default Route */}
                <Route path="/" element={<Navigate to="/login" />} />

                {/* Login */}
                <Route
                  path="/login"
                  element={
                    <Login setIsAuthenticated={setIsAuthenticated} />
                  }
                />

                {/* Register */}
                <Route path="/register" element={<Register />} />

                {/* Users (Protected) */}
                <Route
                  path="/users"
                  element={
                    <ProtectedRoute isAuthenticated={isAuthenticated}>
                      <UserCards />
                    </ProtectedRoute>
                  }
                />

                {/* Profile (Protected) */}
                <Route
                  path="/profile"
                  element={
                    <ProtectedRoute isAuthenticated={isAuthenticated}>
                      <Profile />
                    </ProtectedRoute>
                  }
                />

                <Route
                  path="/chat/:id"
                  element={
                  <ProtectedRoute isAuthenticated={isAuthenticated}>
                    <Chat />
                  </ProtectedRoute>
                  }
                />

                {/* Requests (Protected) */}
                <Route
                  path="/requests"
                  element={
                    <ProtectedRoute isAuthenticated={isAuthenticated}>
                      <Requests />
                    </ProtectedRoute>
                  }
                />
                {/* Chat (Protected) */}
                <Route
                  path="/chat"
                  element={
                    <ProtectedRoute isAuthenticated={isAuthenticated}>
                      <Chat />  
                    </ProtectedRoute>
                  }
                />
              </Routes>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

export default App;