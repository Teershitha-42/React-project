
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';

function Navbar({ addcart = [] }) {

    const navigate = useNavigate();

    function change() {
        let a = document.getElementById("search").value;
        navigate(`/Cart?search=${a}`);
    }

    const count = addcart.reduce((total, x) => {
        return total + (x.quantity || 1);
    }, 0);

    return (
        <nav className="navbar">

            <h2 className="logo">My Food App 🍕</h2>

            <div className="nav-link">

                <ul>
                    <li><Link to="/Home">Home</Link></li>

                    <li><Link to="/About">About</Link></li>

                    <li><Link to="/Contact">Contact</Link></li>

                    <li><Link to="/Cart">Cart</Link></li>

                    <li>
                        <Link to="/Addcart" className="cart-icon">
                            🛒
                            <span className="cart-count">{count}</span>
                        </Link>
                    </li>

                    <li>
                        <input
                            type="search"
                            placeholder="Enter product names"
                            id="search"
                        />
                    </li>

                    <li>
                        <button onClick={change}>Search</button>
                    </li>

                </ul>

            </div>

        </nav>
    );
}

export default Navbar;
