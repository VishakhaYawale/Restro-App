import { Card, Button } from "react-bootstrap";
import { FaPlus, FaMinus } from "react-icons/fa";

export default function MenuCard({ item, onAdd, onRemove, quantity }) {
  return (
    <Card className="menu-card m-3 shadow-lg" style={{ width: "18rem" }}>
      <Card.Img variant="top" src={item.image} height="180" />
      <Card.Body>
        <Card.Title>{item.name}</Card.Title>
        <Card.Text>₹ {item.price}</Card.Text>

        {onAdd && (
          <div className="d-flex justify-content-between align-items-center">
            <Button onClick={() => onRemove(item)} variant="danger">
              <FaMinus />
            </Button>
            <span>{quantity || 0}</span>
            <Button onClick={() => onAdd(item)} variant="success">
              <FaPlus />
            </Button>
          </div>
        )}
      </Card.Body>
    </Card>
  );
}