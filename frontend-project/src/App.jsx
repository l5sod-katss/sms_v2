// src/App.jsx

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./Components/Home";
import Login from "./Components/Login";
import CreateAccount from "./Components/CreateAccount";

import Dashboard from "./Components/Dashboard";
import Stockin from "./Components/Stockin";
import Stockout from "./Components/Stockout";
import Reports from "./Components/Reports";

import NavBar from "./Components/NavBar";

import Logout from "./Components/Logout";
import NotFound from "./Components/NotFound";
import ProtectedRoute from "./Components/ProtectedRoute";

function Layout({ children }) {
  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* Sidebar */}
      <NavBar />

      {/* Main Content */}
      <div className="flex-1 p-6 overflow-auto">
        {children}
      </div>

    </div>
  );
}

function App() {

  return (

    <Router>

      <Routes>

        {/* =========================
            PUBLIC ROUTES
        ========================= */}

        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<CreateAccount />} />

        {/* =========================
            PROTECTED ROUTES
        ========================= */}

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Layout>
                <Dashboard />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/stockin"
          element={
            <ProtectedRoute>
              <Layout>
                <Stockin />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/stockout"
          element={
            <ProtectedRoute>
              <Layout>
                <Stockout />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/report"
          element={
            <ProtectedRoute>
              <Layout>
                <Reports />
              </Layout>
            </ProtectedRoute>
          }
        />

        {/* =========================
            OTHER ROUTES
        ========================= */}

        <Route path="/logout" element={<Logout />} />

        <Route path="*" element={<NotFound />} />

      </Routes>

    </Router>
  );
}

export default App;