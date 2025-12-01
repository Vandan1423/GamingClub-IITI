import { useEffect, useRef } from "react";
import Logo from "./Logo";
import NavLinks from "./NavLinks";
import "./Navbar.css";

export default function Navbar() {
    const headerRef = useRef(null);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 100) {
                headerRef.current?.classList.add("sticky");
            } else {
                headerRef.current?.classList.remove("sticky");
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header ref={headerRef} className="navbar">
            <Logo />
            <NavLinks />
        </header>
    );
}