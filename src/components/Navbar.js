import { Link } from "react-router-dom";

function Navbar() {
    return (
        <div style={{
            display: "flex",
            justifyContent: "space-between",
            padding: "15px 20px",
            backgroundColor: "#222",
            color: "white"
        }}>
            <h2>📝 My Blog</h2>

            <div>
                <Link to="/" style={{ margin: "0 10px", color: "white" }}>Home</Link>
                <Link to="/login" style={{ margin: "0 10px", color: "white" }}>Login</Link>
            </div>
        </div>
    );
}

export default Navbar;