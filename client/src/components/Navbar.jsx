import { Navbar, Container, Button } from "react-bootstrap";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function CustomNavbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <Navbar bg="dark" variant="dark">
      <Container>
        <Navbar.Brand>Restaurant Billing</Navbar.Brand>
        <div className="text-white">
          {user?.role.toUpperCase()}
          <Button
            variant="danger"
            size="sm"
            className="ms-3"
            onClick={logout}
          >
            Logout
          </Button>
        </div>
      </Container>
    </Navbar>
  );
}