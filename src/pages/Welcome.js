import { useNavigate } from "react-router-dom";
import logo from "../assets/sharehope-logo.jpeg";

export default function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="center">
      <div className="form-card">

        <img 
          src={logo} 
          alt="ShareHope Logo"
          style={{ width: "120px", margin: "0 auto" }}
        />

        <h1 style={{ textAlign: "center" }}>ShareHope</h1>

        <p style={{ textAlign: "center" }}>
          Connecting surplus food to those in need
        </p>

        <button onClick={() => navigate("/create-account")}>
          Create Account
        </button>

      </div>
    </div>
  );
}