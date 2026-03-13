import { useEffect, useState } from "react";
import axios from "axios";
import CustomNavbar from "../components/Navbar";
import MenuCard from "../components/MenuCard";

export default function CustomerDashboard() {
  const [menu, setMenu] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5003/api/menu")
      .then(res => setMenu(res.data));
  }, []);

  return (
    <>
      <CustomNavbar />
      <div className="container mt-4 d-flex flex-wrap">
        {menu.map(item => (
          <MenuCard key={item._id} item={item} />
        ))}
      </div>
    </>
  );
}