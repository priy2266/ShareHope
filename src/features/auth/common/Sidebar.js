import React from "react";

function Sidebar() {
  return (
    <div style={{ width: "200px", background: "#f4f4f4", padding: "20px" }}>
      <h3>ShareHope</h3>
      <ul style={{ listStyle: "none", padding: 0 }}>
        <li>Dashboard</li>
        <li>Add Food</li>
        <li>History</li>
      </ul>
    </div>
  );
}

export default Sidebar;