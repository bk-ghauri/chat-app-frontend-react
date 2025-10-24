import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import "./index.css";
import ConversationsPage from "./pages/ConversationsPage";
import LoginPage from "./pages/LoginPage";
import { ProtectedRoute } from "./components/routing/ProtectedRoute";
import { useEffect } from "react";
import SignUpPage from "./pages/SignupPage";

function App() {
  const location = useLocation();
  useEffect(() => {
    console.log("[App] location changed:", location.pathname);
  }, [location]);
  return (
    <div className="min-h-screen bg-slate-900 relative flex items-center justify-center p-4 overflow-hidden">
      {/* DECORATORS - GRID BG & GLOW SHAPES */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px]" />
      <div className="absolute top-0 -left-4 size-96 bg-pink-500 opacity-20 blur-[100px]" />
      <div className="absolute bottom-0 -right-4 size-96 bg-cyan-500 opacity-20 blur-[100px]" />

      <Routes>
        {/* Default route — go to login if not logged in already*/}
        <Route
          path="/"
          element={
            localStorage.getItem("access_token") ? (
              <Navigate to="/conversations" replace />
            ) : (
              <Navigate to="/signup" replace />
            )
          }
        />

        {/* Signup route */}
        <Route path="/signup" element={<SignUpPage />} />

        {/* Login route */}
        <Route path="/login" element={<LoginPage />} />

        {/* Protected Conversations route */}
        <Route
          path="/conversations"
          element={
            <ProtectedRoute>
              <ConversationsPage />
            </ProtectedRoute>
          }
        />
      </Routes>
    </div>
  );
}

export default App;
