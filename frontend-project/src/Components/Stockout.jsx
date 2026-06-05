// src/Components/Stockout.jsx

import { useEffect, useState } from "react";
import axios from "../api/axiosConfig";

const Stockout = () => {

  const [stock, setStock] = useState([]);

  // =========================
  // FORM STATES
  // =========================
  const [stockOutID, setStockOutID] = useState(null);
  const [stockInID, setStockInID] = useState("");
  const [quantityOut, setQuantityOut] = useState("");

  const [search, setSearch] = useState("");

  // =========================
  // FETCH STOCK OUT
  // =========================
  const fetchStock = async () => {

    try {

      const res = await axios.get("/stockout");

      setStock(res.data);

    } catch (err) {

      console.error(err);

      alert("Failed to fetch stock out records");
    }
  };

  useEffect(() => {

    fetchStock();

  }, []);

  // =========================
  // SAVE & UPDATE
  // =========================
  const handleSubmit = async () => {

    if (!stockInID || !quantityOut) {
      alert("Please fill all required fields");
      return;
    }

    try {

      const data = {
        StockInID: Number(stockInID),
        QuantityOut: Number(quantityOut),
      };

      // UPDATE
      if (stockOutID) {

        await axios.put(
          `/stockout/${stockOutID}`,
          data
        );

        alert("Stock out updated successfully");

      } else {

        // CREATE
        await axios.post("/stockout", data);

        alert("Stock issued successfully");
      }

      clearForm();

      fetchStock();

    } catch (err) {

      console.error(err);

      alert(
        err.response?.data?.message ||
        "Operation failed"
      );
    }
  };

  // =========================
  // EDIT
  // =========================
  const handleEdit = (item) => {

    setStockOutID(item.StockOutID);

    setStockInID(item.StockInID);

    setQuantityOut(item.QuantityOut);
  };

  // =========================
  // DELETE
  // =========================
  const handleDelete = async (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this record?"
    );

    if (!confirmDelete) return;

    try {

      await axios.delete(`/stockout/${id}`);

      alert("Deleted successfully");

      fetchStock();

    } catch (err) {

      console.error(err);

      alert("Delete failed");
    }
  };

  // =========================
  // CLEAR FORM
  // =========================
  const clearForm = () => {

    setStockOutID(null);

    setStockInID("");

    setQuantityOut("");
  };

  // =========================
  // SEARCH FILTER
  // =========================
  const filtered = stock.filter((s) =>
    s.ItemName?.toLowerCase().includes(
      search.toLowerCase()
    )
  );

  return (

    <div className="min-h-screen bg-gray-100 p-6">

      {/* =========================
          PAGE HEADER
      ========================= */}

      <div className="
        bg-white
        rounded-2xl
        shadow-md
        p-6
        mb-6
      ">

        <h1 className="text-3xl font-bold text-gray-800">
          Stock Out Management
        </h1>

        <p className="text-gray-500 mt-2">
          Manage issued stock records efficiently.
        </p>

      </div>

      {/* =========================
          FORM SECTION
      ========================= */}

      <div className="
        bg-white
        rounded-2xl
        shadow-md
        p-6
        mb-6
      ">

        <h2 className="text-xl font-semibold mb-5">
          {stockOutID
            ? "Update Stock Out"
            : "Issue New Stock"}
        </h2>

        <div className="
          grid grid-cols-1
          md:grid-cols-2
          gap-5
        ">

          {/* STOCK IN ID */}

          <div>

            <label className="
              block
              mb-2
              font-medium
              text-gray-700
            ">
              Stock In ID
            </label>

            <input
              type="number"
              placeholder="Enter Stock In ID"
              className="
                w-full
                border
                border-gray-300
                rounded-xl
                p-3
                focus:outline-none
                focus:ring-2
                focus:ring-blue-500
              "
              value={stockInID}
              onChange={(e) =>
                setStockInID(e.target.value)
              }
            />

          </div>

          {/* QUANTITY OUT */}

          <div>

            <label className="
              block
              mb-2
              font-medium
              text-gray-700
            ">
              Quantity Out
            </label>

            <input
              type="number"
              placeholder="Enter Quantity Out"
              className="
                w-full
                border
                border-gray-300
                rounded-xl
                p-3
                focus:outline-none
                focus:ring-2
                focus:ring-blue-500
              "
              value={quantityOut}
              onChange={(e) =>
                setQuantityOut(e.target.value)
              }
            />

          </div>

        </div>

        {/* BUTTONS */}

        <div className="flex gap-4 mt-6">

          <button
            onClick={handleSubmit}
            className={`
              px-6 py-3 rounded-xl
              text-white font-medium
              transition
              ${
                stockOutID
                  ? "bg-yellow-600 hover:bg-yellow-700"
                  : "bg-green-600 hover:bg-green-700"
              }
            `}
          >
            {stockOutID ? "Update" : "Save"}
          </button>

          <button
            onClick={clearForm}
            className="
              bg-gray-500
              hover:bg-gray-600
              text-white
              px-6 py-3
              rounded-xl
              transition
            "
          >
            Clear
          </button>

        </div>

      </div>

      {/* =========================
          SEARCH SECTION
      ========================= */}

      <div className="
        bg-white
        rounded-2xl
        shadow-md
        p-4
        mb-6
      ">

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
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

      </div>

      {/* =========================
          TABLE SECTION
      ========================= */}

      <div className="
        bg-white
        rounded-2xl
        shadow-lg
        overflow-hidden
      ">

        <div className="overflow-x-auto">

          <table className="min-w-full">

            <thead className="bg-blue-600 text-white">

              <tr>

                <th className="px-5 py-4 text-left">
                  StockOut ID
                </th>

                <th className="px-5 py-4 text-left">
                  StockIn ID
                </th>

                <th className="px-5 py-4 text-left">
                  Item Name
                </th>

                <th className="px-5 py-4 text-left">
                  Quantity Out
                </th>

                <th className="px-5 py-4 text-left">
                  Remaining Stock
                </th>

                <th className="px-5 py-4 text-left">
                  Username
                </th>

                <th className="px-5 py-4 text-left">
                  Stock Out Date
                </th>

                <th className="px-5 py-4 text-center">
                  Actions
                </th>

              </tr>

            </thead>

            <tbody>

              {filtered.length > 0 ? (

                filtered.map((s) => (

                  <tr
                    key={s.StockOutID}
                    className="
                      border-b
                      hover:bg-gray-50
                      transition
                    "
                  >

                    <td className="px-5 py-4">
                      {s.StockOutID}
                    </td>

                    <td className="px-5 py-4">
                      {s.StockInID}
                    </td>

                    <td className="px-5 py-4 font-medium">
                      {s.ItemName}
                    </td>

                    <td className="px-5 py-4 text-red-600 font-semibold">
                      {s.QuantityOut}
                    </td>

                    <td className="px-5 py-4 text-blue-600 font-semibold">
                      {s.TotalQuantityOut}
                    </td>

                    <td className="px-5 py-4">
                      {s.Username}
                    </td>

                    <td className="px-5 py-4">
                      {new Date(
                        s.StockOutDate
                      ).toLocaleString()}
                    </td>

                    <td className="
                      px-5 py-4
                      flex gap-2
                      justify-center
                    ">

                      <button
                        onClick={() => handleEdit(s)}
                        className="
                          bg-blue-500
                          hover:bg-blue-600
                          text-white
                          px-4 py-2
                          rounded-lg
                          transition
                        "
                      >
                        Edit
                      </button>

                      <button
                        onClick={() =>
                          handleDelete(s.StockOutID)
                        }
                        className="
                          bg-red-500
                          hover:bg-red-600
                          text-white
                          px-4 py-2
                          rounded-lg
                          transition
                        "
                      >
                        Delete
                      </button>

                    </td>

                  </tr>

                ))

              ) : (

                <tr>

                  <td
                    colSpan="8"
                    className="
                      text-center
                      py-10
                      text-gray-500
                    "
                  >
                    No stock out records found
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

export default Stockout;