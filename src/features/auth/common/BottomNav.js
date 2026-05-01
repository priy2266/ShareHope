import React from "react";

function BottomNav() {
  return (
    <div
      style={{
        position: "fixed",
        bottom: "0",
        width: "100%",
        background: "#ddd",
        display: "flex",
        justifyContent: "space-around",
        padding: "10px"
      }}
    >
      <button>Home</button>
      <button>Add</button>
      <button>Profile</button>
    </div>
  );
}

export default BottomNav;