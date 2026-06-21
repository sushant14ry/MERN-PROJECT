import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <h1>Welcome Home</h1>
      <div>
        <Link to="/">Home</Link>
        <Link to="/login">Login</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/price">Price</Link>
      </div>
    </div>
  );
}

export default Home;
