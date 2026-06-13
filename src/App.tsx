import { Col, Container, Nav, Navbar, Row } from "react-bootstrap";
import { sampleProducts } from "./data";

function App() {
  return (
    <div className="d-flex flex-column vh-full">
      <header className="App-header">
        <Navbar bg="dark" variant="dark">
          <Container>
            <Navbar.Brand href="#home">E-Commerce</Navbar.Brand>
          </Container>
          <Nav>
            <a href="#home" className="nav-link">
              Home
            </a>
            <a href="#products" className="nav-link">
              Products
            </a>
            <a href="#about" className="nav-link">
              About
            </a>
            <a href="#signin" className="nav-link">
              Signin
            </a>
          </Nav>
        </Navbar>
      </header>

      <main>
        <Container className="mt-3">
          <Row>
            {sampleProducts.map((product) => (
              <Col key={product.slug} sm={12} md={6} lg={4} className="mb-3">
                <img src={product.image} alt={product.name} />
                <h2>{product.name}</h2>
                <p>{product.price}</p>
              </Col>
            ))}
          </Row>
        </Container>
      </main>

      <footer>
        <div className="text-center">all right reserved @2024</div>
      </footer>
    </div>
  );
}

export default App;
