// src/Components/Home.jsx
import { useNavigate } from "react-router-dom";
import { Package, FileText, Home as HomeIcon } from "lucide-react";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="bg-blue-600 text-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex justify-between items-center h-16">
          <div className="text-2xl font-bold">DAB Enterprise Ltd</div>
          <div className="space-x-4">
            <button
              onClick={() => navigate("/login")}
              className="px-4 py-2 bg-white text-blue-600 rounded hover:bg-gray-100 transition-colors"
            >
              Sign In
            </button>
            <button
              onClick={() => navigate("/register")}
              className="px-4 py-2 bg-white text-blue-600 rounded hover:bg-gray-100 transition-colors"
            >
              Sign Up
            </button>
          </div>
        </div>
      </header>

      {/* Body */}
      <main className="flex-1 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Welcome to DAB Enterprise Ltd Store Management
          </h1>
          <p className="text-gray-600 mb-10 text-lg md:text-xl">
            Manage your inventory efficiently, track stock in/out, and generate reports effortlessly.
          </p>

          {/* Feature cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white shadow-lg rounded-lg p-6 hover:shadow-xl transition-shadow cursor-pointer">
              <div className="flex items-center gap-2 mb-4 text-blue-600">
                <Package size={28} />
                <h2 className="text-xl font-semibold">Stock In</h2>
              </div>
              <p className="text-gray-600">
                Record incoming items and keep track of your inventory updates.
              </p>
            </div>
            <div className="bg-white shadow-lg rounded-lg p-6 hover:shadow-xl transition-shadow cursor-pointer">
              <div className="flex items-center gap-2 mb-4 text-red-600">
                <Package size={28} />
                <h2 className="text-xl font-semibold">Stock Out</h2>
              </div>
              <p className="text-gray-600">
                Issue items to users or departments while automatically updating stock levels.
              </p>
            </div>
            <div className="bg-white shadow-lg rounded-lg p-6 hover:shadow-xl transition-shadow cursor-pointer">
              <div className="flex items-center gap-2 mb-4 text-green-600">
                <FileText size={28} />
                <h2 className="text-xl font-semibold">Reports</h2>
              </div>
              <p className="text-gray-600">
                Generate daily and comprehensive stock reports for better decision making.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-blue-600 text-white py-6 mt-auto">
        <div className="max-w-7xl mx-auto px-4 md:px-6 text-center text-sm">
          &copy; {new Date().getFullYear()} DAB Enterprise Ltd. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default Home;