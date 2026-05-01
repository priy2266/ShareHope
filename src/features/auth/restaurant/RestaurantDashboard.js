export default function RestaurantDashboard() {
  return (
    <div className="dashboard">

      <h1>Restaurant Dashboard</h1>

      <div className="card">
        <h3>Post Surplus Food</h3>

        <input type="text" placeholder="Food Item" />
        <input type="text" placeholder="Quantity" />
        <input type="text" placeholder="Pickup Time" />

        <button>Post Donation</button>
      </div>

      <div className="card">
        <h3>Donation Status</h3>
        <p>Track NGO pickup requests here.</p>
      </div>

    </div>
  );
}