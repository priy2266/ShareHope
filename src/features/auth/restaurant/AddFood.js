import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../../components/Header";

/**
 * AddFood Page
 * UI-only form
 * Backend integration point:
 * - Submit food data to API
 */
export default function AddFood() {
  const navigate = useNavigate();

  const [foodName, setFoodName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [unit, setUnit] = useState("");

  /**
   * Dynamic unit logic based on food name
   * This can later be moved to backend / config file
   */
  const getUnitsForFood = () => {
    const name = foodName.toLowerCase();

    if (["pizza", "naan", "roti"].some(item => name.includes(item))) {
      return ["Number of Slices", "Number of Pieces"];
    }

    if (["fries", "french fries"].some(item => name.includes(item))) {
      return ["Half Plate", "Less Than Half Plate"];
    }

    return ["Quantity"];
  };

  const units = getUnitsForFood();

  const handleAddFood = () => {
    if (!foodName || !quantity || !unit) {
      alert("Please fill all fields");
      return;
    }

    /**
     * Backend integration point:
     * POST /restaurant/foods
     * payload: { foodName, quantity, unit }
     */

    navigate("/restaurant");
  };

  return (
    <>
      <Header title="Add Food Item" />

      <div className="form-container">
        <label>Food Name</label>
        <input
          type="text"
          placeholder="e.g. Pizza, Roti, Fries"
          value={foodName}
          onChange={(e) => {
            setFoodName(e.target.value);
            setUnit("");
          }}
        />

        <label>Quantity</label>
        <input
          type="number"
          placeholder="Enter quantity"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />

        <label>Unit</label>
        <select
          value={unit}
          onChange={(e) => setUnit(e.target.value)}
        >
          <option value="">Select Unit</option>
          {units.map((u, index) => (
            <option key={index} value={u}>
              {u}
            </option>
          ))}
        </select>

        <div className="form-actions">
          <button onClick={handleAddFood}>Add Food</button>
          <button
            className="secondary"
            onClick={() => navigate("/restaurant")}
          >
            Cancel
          </button>
        </div>
      </div>
    </>
  );
}