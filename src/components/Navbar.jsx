import { Link } from "react-router-dom";

function Navbar() {
return (
    <nav className="navbar">
        <h1> Animal Tracker </h1>

        <div className="nav-links">
            <Link to="/"> Home </Link>
            <Link to="/add"> Add Animal </Link>
        </div>
    </nav>
)
}

export default Navbar;