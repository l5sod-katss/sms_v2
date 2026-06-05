// src/Components/Stockin.jsx

import { useEffect, useState } from "react";
import axios from "../api/axiosConfig";

const Stockin = () => {

  const [stock, setStock] = useState([]);

  // FORM STATES
  const [stockInID, setStockInID] = useState(null);
  const [itemName, setItemName] = useState("");
  const [description, setDescription] = useState("");
  const [quantity, setQuantity] = useState("");
  const [supplier, setSupplier] = useState("");
  const [search, setSearch] = useState("");

  // =========================
  // FETCH DATA
  // =========================
  const fetchStock = async () => {
    try {
      const res = await axios.get("/stockin");
      setStock(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch stock records");
    }
  };

  useEffect(() => {
    fetchStock();
  }, []);

  // =========================
  // CREATE & UPDATE
  // =========================
  const handleSubmit = async () => {

    if (!itemName || !quantity) {
      alert("Please fill required fields");
      return;
    }

    const data = {
      ItemName: itemName,
      Description: description,
      QuantityIn: Number(quantity),
      SupplierName: supplier,
    };

    try {

      if (stockInID) {
        // UPDATE
        await axios.put(`/stockin/${stockInID}`, data);
        alert("Stock updated successfully");
      } else {
        // CREATE
        await axios.post("/stockin", data);
        alert("Stock added successfully");
      }

      fetchStock();
      clearForm();

    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Operation failed");
    }
  };

  // =========================
  // EDIT
  // =========================
  const handleEdit = (item) => {
    setStockInID(item.StockInID);
    setItemName(item.ItemName);
    setDescription(item.Description);
    setQuantity(item.QuantityIn);
    setSupplier(item.SupplierName);
  };

  // =========================
  // DELETE
  // =========================
  const handleDelete = async (id) => {

    if (!window.confirm("Are you sure you want to delete this stock?")) {
      return;
    }

    try {
      await axios.delete(`/stockin/${id}`);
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
    setStockInID(null);
    setItemName("");
    setDescription("");
    setQuantity("");
    setSupplier("");
  };

  // =========================
  // SEARCH
  // =========================
  const filtered = stock.filter((s) =>
    s.ItemName?.toLowerCase().includes(search.toLowerCase())
  );

  return (

    <div className="p-4">

      <h2 className="text-2xl font-bold mb-4">
        Stock In Management
      </h2>

      {/* =========================
          FORM
      ========================= */}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-5">

        <input
          type="text"
          placeholder="Item Name"
          className="p-2 border rounded"
          value={itemName}
          onChange={(e) => setItemName(e.target.value)}
        />

        <textarea
          placeholder="Description"
          className="p-2 border rounded"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          type="number"
          placeholder="Quantity In"
          className="p-2 border rounded"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />

        <input
          type="text"
          placeholder="Supplier Name"
          className="p-2 border rounded"
          value={supplier}
          onChange={(e) => setSupplier(e.target.value)}
        />

      </div>

      {/* =========================
          BUTTONS
      ========================= */}

      <div className="flex gap-3 mb-5">

        <button
          onClick={handleSubmit}
          className={`px-4 py-2 rounded text-white ${
            stockInID
              ? "bg-yellow-600 hover:bg-yellow-700"
              : "bg-green-600 hover:bg-green-700"
          }`}
        >
          {stockInID ? "Update" : "Save"}
        </button>

        <button
          onClick={clearForm}
          className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded"
        >
          Clear
        </button>

      </div>

      {/* =========================
          SEARCH
      ========================= */}

      <input
        type="text"
        placeholder="Search by Item Name"
        className="p-2 border rounded mb-4 w-full md:w-1/3"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* =========================
          TABLE
      ========================= */}

      <div className="overflow-x-auto">

        <table className="min-w-full bg-white border">

          <thead className="bg-gray-200">

            <tr>
              <th className="border px-2 py-1">StockIn ID</th>
              <th className="border px-2 py-1">Item Name</th>
              <th className="border px-2 py-1">Description</th>
              <th className="border px-2 py-1">Quantity In</th>
              <th className="border px-2 py-1">Total Quantity</th>
              <th className="border px-2 py-1">Supplier Name</th>
              <th className="border px-2 py-1">Username</th>
              <th className="border px-2 py-1">Actions</th>
            </tr>

          </thead>

          <tbody>

            {filtered.map((s) => (

              <tr key={s.StockInID}>

                <td className="border px-2 py-1">
                  {s.StockInID}
                </td>

                <td className="border px-2 py-1">
                  {s.ItemName}
                </td>

                <td className="border px-2 py-1">
                  {s.Description}
                </td>

                <td className="border px-2 py-1">
                  {s.QuantityIn}
                </td>

                <td className="border px-2 py-1">
                  {s.TotalQuantityIn}
                </td>

                <td className="border px-2 py-1">
                  {s.SupplierName}
                </td>

                <td className="border px-2 py-1">
                  {s.Username}
                </td>

                <td className="border px-2 py-1 flex gap-2">

                  <button
                    onClick={() => handleEdit(s)}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(s.StockInID)}
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
};

export default Stockin;