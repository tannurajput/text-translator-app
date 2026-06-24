import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-blue-600 text-white p-4">
      <div className="flex gap-6">
        <Link to="/">Home</Link>
        <Link to="/translator">Translator</Link>
        <Link to="/random-string">Random String</Link>
      </div>
    </nav>
  );
}

export default Navbar;