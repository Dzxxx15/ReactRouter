import { Link } from "react-router-dom";

export default function NavBar() {
  return (
    <nav className="navbar">
      <Link className="nav-link" to="/">Home</Link>
      <Link className="nav-link" to="/empresa">Empresa</Link>
      <Link className="nav-link" to="/contato">Contato</Link>
    </nav>
  );
}
