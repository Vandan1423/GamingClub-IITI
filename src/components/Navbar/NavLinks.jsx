import { Link } from "react-router-dom";
export default function NavLinks() {
    return (
        <>
            <ul>
                <li>
                    <Link to="/">Home</Link>
                </li>
                <li>
                    <Link to="/tournaments">Tournaments</Link>
                </li>
                <li>
                    <Link to="/glitchpop">Glitchpop</Link>
                </li>
                <li>
                <Link to="/aboutus">About Us</Link>
                </li>
            </ul>
        </>
    );
}
