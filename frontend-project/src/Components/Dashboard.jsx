// src/Components/Dashboard.jsx

import {
  Package,
  PackageOpen,
  FileBarChart2
} from "lucide-react";

const Dashboard = () => {

  return (

    <div>

      {/* =========================
          PAGE HEADER
      ========================= */}

      <div className="mb-8">

        <h1 className="text-3xl font-bold text-gray-800">
          Dashboard
        </h1>

        <p className="text-gray-500 mt-2">
          Welcome to DAB Enterprise Ltd Store Management System
        </p>

      </div>

      {/* =========================
          DASHBOARD CARDS
      ========================= */}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* STOCK IN */}

        <div className="
          bg-white
          rounded-2xl
          shadow-md
          p-6
          border-l-4 border-green-500
        ">

          <div className="flex justify-between items-center">

            <div>

              <p className="text-gray-500">
                Stock In
              </p>

              <h2 className="text-3xl font-bold mt-2">
                Inventory
              </h2>

            </div>

            <Package
              size={40}
              className="text-green-500"
            />

          </div>

        </div>

        {/* STOCK OUT */}

        <div className="
          bg-white
          rounded-2xl
          shadow-md
          p-6
          border-l-4 border-red-500
        ">

          <div className="flex justify-between items-center">

            <div>

              <p className="text-gray-500">
                Stock Out
              </p>

              <h2 className="text-3xl font-bold mt-2">
                Issued Items
              </h2>

            </div>

            <PackageOpen
              size={40}
              className="text-red-500"
            />

          </div>

        </div>

        {/* REPORTS */}

        <div className="
          bg-white
          rounded-2xl
          shadow-md
          p-6
          border-l-4 border-blue-500
        ">

          <div className="flex justify-between items-center">

            <div>

              <p className="text-gray-500">
                Reports
              </p>

              <h2 className="text-3xl font-bold mt-2">
                Analytics
              </h2>

            </div>

            <FileBarChart2
              size={40}
              className="text-blue-500"
            />

          </div>

        </div>

      </div>

      {/* =========================
          WELCOME SECTION
      ========================= */}

      <div className="
        mt-8
        bg-white
        rounded-2xl
        shadow-md
        p-8
      ">

        <h2 className="text-2xl font-bold text-gray-800 mb-3">
          Welcome Back
        </h2>

        <p className="text-gray-600 leading-7">
          This system helps you manage stock in,
          stock out, and inventory reports efficiently.
          Use the sidebar navigation to access different
          modules of the system.
        </p>

      </div>

    </div>
  );
};

export default Dashboard;