import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function CreateAccount() {

  const navigate = useNavigate();

  const [role, setRole] = useState("");

  const handleSubmit = () => {

    if(role === "ngo"){
      navigate("/ngo");
    }

    if(role === "restaurant"){
      navigate("/restaurant");
    }

  };

  return (
    <div className="center">
      <div className="form-card">

        <h2>Create Account</h2>

        <input type="text" placeholder="Enter Name" />

        <input type="email" placeholder="Enter Email" />

        <input type="text" placeholder="Enter Phone Number" />

        <input type="text" placeholder="Enter Address" />

        {/* Dropdown */}
        <select 
          value={role}
          onChange={(e)=>setRole(e.target.value)}
        >
          <option value="">Select Role</option>
          <option value="ngo">NGO</option>
          <option value="restaurant">Restaurant</option>
        </select>

        <button onClick={handleSubmit}>
          Create Account
        </button>

      </div>
    </div>
  );
}