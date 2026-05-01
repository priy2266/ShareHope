import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function RoleSelect() {
  const { login } = useAuth();
  const nav = useNavigate();

  return (
    <div className="center">
      <button onClick={() => { login("Restaurant User", "restaurant"); nav("/restaurant"); }}>
        Restaurant
      </button>

      {/* <button onClick={() => { login("NGO User", "ngo"); nav("/ngo"); }}>
        NGO
      </button> */}
    </div>
  );
}