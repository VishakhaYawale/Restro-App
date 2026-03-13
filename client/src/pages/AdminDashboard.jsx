import { useEffect, useState } from "react";
import axios from "axios";
import CustomNavbar from "../components/Navbar";
import "./AdminDashboard.css";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";
import { Bar, Line, Pie } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Tooltip,
  Legend
);

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [bills, setBills] = useState([]);
  const [menuItem, setMenuItem] = useState({ name: "", price: "", image: "" });
  const [activeTab, setActiveTab] = useState("menu");

  useEffect(() => {
    const token = localStorage.getItem("token");

    axios
      .get("http://localhost:5003/api/users", { headers: { Authorization: `Bearer ${token}` } })
      .then(res => setUsers(res.data))
      .catch(err => console.log(err));

    axios
      .get("http://localhost:5003/api/bill", { headers: { Authorization: `Bearer ${token}` } })
      .then(res => setBills(res.data))
      .catch(err => console.log(err));
  }, []);

  const addMenu = async () => {
    try {
      const token = localStorage.getItem("token");
      await axios.post("http://localhost:5003/api/menu", menuItem, { headers: { Authorization: `Bearer ${token}` } });
      alert("Menu Added");
      setMenuItem({ name: "", price: "", image: "" });
    } catch (error) {
      alert(error.response?.data?.msg || "Failed to add menu");
    }
  };

  /* ---------------------- ITEM ANALYSIS ---------------------- */
  const itemCount = {};
  const customerOrders = {};

  bills.forEach(bill => {
    // Count items globally
    bill.items?.forEach(item => {
      if (!itemCount[item.name]) itemCount[item.name] = 0;
      itemCount[item.name] += item.qty;
    });

    // Count per customer
    const customer = bill.customerName || "Unknown"; // replace with actual customer field
    if (!customerOrders[customer]) customerOrders[customer] = {};

    bill.items?.forEach(item => {
      if (!customerOrders[customer][item.name]) customerOrders[customer][item.name] = 0;
      customerOrders[customer][item.name] += item.qty;
    });
  });

  // Categorize Most / Medium / Less Ordered
  const sortedItems = Object.entries(itemCount)
    .map(([name, qty]) => ({ name, qty }))
    .sort((a, b) => b.qty - a.qty);

  let mostOrdered = [];
  let mediumOrdered = [];
  let lessOrdered = [];

  if (sortedItems.length > 0) {
    const maxQty = sortedItems[0].qty;
    const minQty = sortedItems[sortedItems.length - 1].qty;

    sortedItems.forEach(item => {
      if (item.qty === maxQty) mostOrdered.push(item);
      else if (item.qty === minQty) lessOrdered.push(item);
      else mediumOrdered.push(item);
    });
  }

  // Customer favorite food
  const customerFavorites = Object.entries(customerOrders).map(([customer, items]) => {
    const favItem = Object.entries(items).sort((a, b) => b[1] - a[1])[0];
    return {
      customer,
      favoriteFood: favItem?.[0],
      quantity: favItem?.[1]
    };
  });

  /* ---------------------- CHART DATA ---------------------- */
  const barChartData = {
    labels: Object.keys(itemCount),
    datasets: [
      {
        label: "Most Ordered Items",
        data: Object.values(itemCount),
        backgroundColor: "rgba(75,192,192,0.6)"
      }
    ]
  };

  const lineChartData = {
    labels: bills.map((b, index) => `Invoice ${index + 1}`),
    datasets: [
      {
        label: "Revenue Growth",
        data: bills.map(b => b.total),
        borderColor: "blue",
        fill: false
      }
    ]
  };

  const roleCount = { admin: 0, staff: 0, customer: 0 };
  users.forEach(u => {
    if (roleCount[u.role] !== undefined) roleCount[u.role]++;
  });

  const pieChartData = {
    labels: ["Admin", "Staff", "Customer"],
    datasets: [
      {
        data: Object.values(roleCount),
        backgroundColor: ["#FF4D4D", "#FFA500", "#28A745"],
        hoverOffset: 10
      }
    ]
  };

  return (
    <>
      <CustomNavbar />
      <div className="admin-container">
        <div className="admin-layout">
          {/* Sidebar */}
          <div className="admin-sidebar">
            <h4 className="sidebar-title">Admin Panel</h4>
            <button className={`sidebar-btn ${activeTab === "menu" ? "active" : ""}`} onClick={() => setActiveTab("menu")}>🍽 Add Menu</button>
            <button className={`sidebar-btn ${activeTab === "users" ? "active" : ""}`} onClick={() => setActiveTab("users")}>👥 Users</button>
            <button className={`sidebar-btn ${activeTab === "chart" ? "active" : ""}`} onClick={() => setActiveTab("chart")}>📊 Analytics</button>
          </div>

          {/* Content */}
          <div className="admin-content">
            {/* Add Menu */}
            {activeTab === "menu" && (
              <div className="dashboard-card">
                <h3>Add Menu Item</h3>
                <input placeholder="Item Name" value={menuItem.name} onChange={e => setMenuItem({ ...menuItem, name: e.target.value })} />
                <input placeholder="Price" value={menuItem.price} onChange={e => setMenuItem({ ...menuItem, price: e.target.value })} />
                <input placeholder="Image URL" value={menuItem.image} onChange={e => setMenuItem({ ...menuItem, image: e.target.value })} />
                <button className="primary-btn" onClick={addMenu}>Add Menu</button>
              </div>
            )}

            {/* Users Pie Chart */}
            {activeTab === "users" && (
              <div className="dashboard-card text-center">
                <h3>User Roles Distribution</h3>
                <div style={{ maxWidth: "400px", margin: "0 auto" }}>
                  <Pie
                    data={pieChartData}
                    options={{ responsive: true, maintainAspectRatio: false }}
                    height={300}
                    width={300}
                  />
                </div>
                <p className="mt-3">Total Users: {users.length}</p>
              </div>
            )}

            {/* Analytics */}
            {activeTab === "chart" && (
              <div className="dashboard-card">
                <h3>📊 Most Ordered Items</h3>
                <Bar data={barChartData} />

                <h3 className="mt-5">📈 Revenue Growth</h3>
                <Line data={lineChartData} />
                <p className="mt-3">Total Invoices: {bills.length}</p>

                {/* Most/Medium/Less Ordered */}
                <h3 className="mt-5">🔥 Item Popularity</h3>
                <h4>Most Ordered</h4>
                {mostOrdered.map(item => <p key={item.name}>{item.name} - {item.qty}</p>)}

                <h4>Medium Ordered</h4>
                {mediumOrdered.map(item => <p key={item.name}>{item.name} - {item.qty}</p>)}

                <h4>Less Ordered</h4>
                {lessOrdered.map(item => <p key={item.name}>{item.name} - {item.qty}</p>)}

                {/* Customer Favorites */}
                <h3 className="mt-5">👤 Customer Favorites</h3>
                {customerFavorites.map((c, index) => (
                  <p key={index}>{c.customer} mostly orders {c.favoriteFood} ({c.quantity} times)</p>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}