import { useEffect, useState, useContext } from "react";
import axios from "axios";
import CustomNavbar from "../components/Navbar";
import MenuCard from "../components/MenuCard";
import { Modal, Button, Form } from "react-bootstrap";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function StaffDashboard() {
  const { user } = useContext(AuthContext);
  const [menu, setMenu] = useState([]);
  const [cart, setCart] = useState([]);
  const [editItem, setEditItem] = useState(null);
  const [showModal, setShowModal] = useState(false);

   const navigate = useNavigate()

  useEffect(() => {
    fetchMenu();
  }, []);

  const fetchMenu = async () => {
    const res = await axios.get("http://localhost:5003/api/menu");
    setMenu(res.data);
  };

  const addItem = (item) => {
    const existing = cart.find(i => i._id === item._id);
    if (existing) {
      setCart(cart.map(i => i._id === item._id ? { ...i, qty: i.qty + 1 } : i));
    } else {
      setCart([...cart, { ...item, qty: 1 }]);
    }
  };

  const removeItem = (item) => {
    setCart(cart.map(i => i._id === item._id ? { ...i, qty: Math.max(i.qty - 1, 0) } : i));
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  // Open modal
  const handleEditClick = (item) => {
    setEditItem(item);
    setShowModal(true);
  };

  // Save edited menu
  const saveEdit = async () => {
    try {
      await axios.put(`http://localhost:5003/api/menu/${editItem._id}`, editItem);
      fetchMenu();
      setShowModal(false);
    } catch (err) {
      console.log(err);
      alert("Failed to save changes");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this item?")) {
      await axios.delete(`http://localhost:5003/api/menu/${id}`);
      fetchMenu();
    }
  };

  return (
    <>
      <CustomNavbar />
      <div className="container mt-4 d-flex flex-wrap" style={{display:"flex",flexWrap:"wrap",justifyContent:"center",gap:"20px",padding:"20px"}}>
        {menu.map(item => (
          <div key={item._id} className="position-relative m-2">
            <MenuCard
              item={item}
              onAdd={addItem}
              onRemove={removeItem}
              quantity={cart.find(i=>i._id===item._id)?.qty}
            />
            {/* Edit/Delete buttons */}
            <div style={{position:"absolute", top:"5px", right:"5px"}}>
              <button className="btn btn-sm btn-warning me-1" onClick={()=>handleEditClick(item)}>Edit</button>
              <button className="btn btn-sm btn-danger" onClick={()=>handleDelete(item._id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>

      <div className="container mt-4">
      <div className="billing-box text-center">
        <h4>Total: ₹ {total}</h4> <button onClick={()=> navigate("/invoice" ,{state:{items:cart.filter(item=>item.qty > 0),total:total}})} className="btn btn-primary"> Generate Invoice </button>
      </div>
    </div>

      {/* Edit Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Edit Menu Item</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group>
              <Form.Label>Name</Form.Label>
              <Form.Control
                type="text"
                value={editItem?.name || ""}
                onChange={e => setEditItem({...editItem, name:e.target.value})}
              />
            </Form.Group>
            <Form.Group>
              <Form.Label>Price</Form.Label>
              <Form.Control
                type="number"
                value={editItem?.price || ""}
                onChange={e => setEditItem({...editItem, price:Number(e.target.value)})}
              />
            </Form.Group>
            <Form.Group>
              <Form.Label>Image URL</Form.Label>
              <Form.Control
                type="text"
                value={editItem?.image || ""}
                onChange={e => setEditItem({...editItem, image:e.target.value})}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={()=>setShowModal(false)}>Cancel</Button>
          <Button variant="primary" onClick={saveEdit}>Save Changes</Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}