// src/Components/Reports.jsx

import { useEffect, useState } from "react";
import axios from "../api/axiosConfig";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const Reports = () => {

  const [report, setReport] = useState([]);
  const [search, setSearch] = useState("");

  // =========================
  // FETCH REPORT
  // =========================
  const fetchReport = async () => {

    try {

      const res = await axios.get("/report/daily");

      setReport(res.data);

    } catch (err) {

      console.error(err);

      alert("Failed to fetch report");
    }
  };

  useEffect(() => {

    fetchReport();

  }, []);

  // =========================
  // SEARCH FILTER
  // =========================
  const filtered = report.filter((r) =>
    r.ItemName?.toLowerCase().includes(search.toLowerCase())
  );

  // =========================
  // TOTALS
  // =========================
  const totalReceived = filtered.reduce(
    (sum, item) => sum + Number(item.TotalReceived || 0),
    0
  );

  const totalIssued = filtered.reduce(
    (sum, item) => sum + Number(item.TotalIssued || 0),
    0
  );

  const totalRemaining = filtered.reduce(
    (sum, item) => sum + Number(item.RemainingStock || 0),
    0
  );

  // =========================
  // DOWNLOAD PDF
  // =========================
  const downloadPDF = () => {

    const doc = new jsPDF();

    // TITLE
    doc.setFontSize(20);

    doc.text("Daily Stock Status Report", 14, 20);

    // DATE
    doc.setFontSize(11);

    doc.text(
      `Generated On: ${new Date().toLocaleString()}`,
      14,
      30
    );

    // TABLE
    autoTable(doc, {

      startY: 40,

      head: [[
        "Item Name",
        "Total Received",
        "Total Issued",
        "Remaining Stock"
      ]],

      body: filtered.map((r) => [
        r.ItemName,
        r.TotalReceived,
        r.TotalIssued,
        r.RemainingStock,
      ]),

    });

    // SAVE PDF
    doc.save("Daily_Stock_Report.pdf");
  };

  return (

    <div className="min-h-screen bg-gray-100 p-6">

      {/* =========================
          HEADER
      ========================= */}

      <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">

        <div className="flex flex-col md:flex-row justify-between items-center gap-4">

          <div>

            <h1 className="text-3xl font-bold text-gray-800">
              Daily Stock Status Report
            </h1>

            <p className="text-gray-500 mt-2">
              View all received, issued and remaining stock records.
            </p>

          </div>

          <button
            onClick={downloadPDF}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl shadow-md transition"
          >
            Download PDF
          </button>

        </div>

      </div>

      {/* =========================
          SUMMARY CARDS
      ========================= */}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">

        {/* TOTAL RECEIVED */}

        <div className="bg-white rounded-2xl shadow-md p-5 border-l-4 border-green-500">

          <p className="text-gray-500 mb-2">
            Total Received
          </p>

          <h2 className="text-3xl font-bold text-green-600">
            {totalReceived}
          </h2>

        </div>

        {/* TOTAL ISSUED */}

        <div className="bg-white rounded-2xl shadow-md p-5 border-l-4 border-red-500">

          <p className="text-gray-500 mb-2">
            Total Issued
          </p>

          <h2 className="text-3xl font-bold text-red-600">
            {totalIssued}
          </h2>

        </div>

        {/* REMAINING STOCK */}

        <div className="bg-white rounded-2xl shadow-md p-5 border-l-4 border-blue-500">

          <p className="text-gray-500 mb-2">
            Remaining Stock
          </p>

          <h2 className="text-3xl font-bold text-blue-600">
            {totalRemaining}
          </h2>

        </div>

      </div>

      {/* =========================
          SEARCH SECTION
      ========================= */}

      <div className="bg-white rounded-2xl shadow-md p-4 mb-6">

        <input
          type="text"
          placeholder="Search by Item Name..."
          className="
            w-full md:w-1/3
            border border-gray-300
            rounded-xl
            p-3
            focus:outline-none
            focus:ring-2
            focus:ring-blue-500
          "
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

      </div>

      {/* =========================
          TABLE SECTION
      ========================= */}

      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">

        <div className="overflow-x-auto">

          <table className="min-w-full">

            <thead className="bg-blue-600 text-white">

              <tr>

                <th className="px-6 py-4 text-left">
                  Item Name
                </th>

                <th className="px-6 py-4 text-left">
                  Total Received
                </th>

                <th className="px-6 py-4 text-left">
                  Total Issued
                </th>

                <th className="px-6 py-4 text-left">
                  Remaining Stock
                </th>

              </tr>

            </thead>

            <tbody>

              {filtered.length > 0 ? (

                filtered.map((r, index) => (

                  <tr
                    key={index}
                    className="
                      border-b
                      hover:bg-gray-50
                      transition
                    "
                  >

                    <td className="px-6 py-4 font-medium text-gray-700">
                      {r.ItemName}
                    </td>

                    <td className="px-6 py-4 text-green-600 font-semibold">
                      {r.TotalReceived}
                    </td>

                    <td className="px-6 py-4 text-red-600 font-semibold">
                      {r.TotalIssued}
                    </td>

                    <td className="px-6 py-4 text-blue-600 font-semibold">
                      {r.RemainingStock}
                    </td>

                  </tr>

                ))

              ) : (

                <tr>

                  <td
                    colSpan="4"
                    className="text-center py-10 text-gray-500"
                  >
                    No report data found
                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
};

export default Reports;