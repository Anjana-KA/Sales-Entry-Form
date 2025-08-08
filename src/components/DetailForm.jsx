import React, { useState, useEffect } from "react";
import axios from "axios";

function DetailForm() {
  const [items, setItems] = useState([]);
  const [rows, setRows] = useState([
    { item_code: "", item_name: "", description: "", qty: "", rate: "" },
  ]);

  // 🔁 Fetch items from item_master API
  useEffect(() => {
    axios
      .get("http://5.189.180.8:8010/item")
      .then((res) => setItems(res.data))
      .catch((err) => console.error("Item fetch error:", err));
  }, []);

  // 🔁 Handle change in each input field
  const handleChange = (index, e) => {
    const { name, value } = e.target;
    const updatedRows = [...rows];
    updatedRows[index][name] = value;

    // Auto-fill item_name based on item_code
    if (name === "item_code") {
      const selectedItem = items.find((item) => item.item_code === value);
      updatedRows[index]["item_name"] = selectedItem
        ? selectedItem.item_name
        : "";
    }

    setRows(updatedRows);
  };

  // ➕ Add a new row
  const addRow = () => {
    setRows([
      ...rows,
      { item_code: "", item_name: "", description: "", qty: "", rate: "" },
    ]);
  };

  // ➖ Remove a row
  const removeRow = (index) => {
    const updatedRows = [...rows];
    updatedRows.splice(index, 1);
    setRows(updatedRows);
  };

  return (
    <div>
      <h2>Detail Section</h2>
      {rows.map((row, index) => (
        <div
          key={index}
          style={{
            marginBottom: "10px",
            padding: "10px",
            border: "1px solid #ccc",
          }}
        >
          <label>
            Item Code:
            <select
              name="item_code"
              value={row.item_code}
              onChange={(e) => handleChange(index, e)}
            >
              <option value="">--Select--</option>
              {items.map((item) => (
                <option key={item.item_code} value={item.item_code}>
                  {item.item_code}
                </option>
              ))}
            </select>
          </label>
          <br />
          <label>
            Item Name:
            <input
              name="item_name"
              value={row.item_name}
              readOnly
            />
          </label>
          <br />
          <label>
            Description:
            <input
              name="description"
              value={row.description}
              onChange={(e) => handleChange(index, e)}
            />
          </label>
          <br />
          <label>
            Qty:
            <input
              name="qty"
              type="number"
              value={row.qty}
              onChange={(e) => handleChange(index, e)}
            />
          </label>
          <br />
          <label>
            Rate:
            <input
              name="rate"
              type="number"
              value={row.rate}
              onChange={(e) => handleChange(index, e)}
            />
          </label>
          <br />
          <button onClick={() => removeRow(index)}>Remove</button>
        </div>
      ))}
      <button onClick={addRow}>Add Row</button>
    </div>
  );
}

export default DetailForm;
