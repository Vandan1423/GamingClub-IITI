import { useEffect, useState } from "react";
import PartnersContent from "./PartnersContent";
import PartnersCardContainer from "./PartnersCardConatiner";
import "../../styles/Home/PartnersSection.css";

export default function PartnersSection() {
    const [animate, setAnimate] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const section = document.getElementById("partners-section");
            if (section && window.scrollY + window.innerHeight >= section.offsetTop + 100) {
                setAnimate(true);
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <section id="partners-section" className={`partners-section ${animate ? "animate" : ""}`}>
            <h1>PREVIOUS PARTNERS</h1>
            <hr className="partners-hr top" />
            <div className="partners-content">
                <PartnersContent />
                <hr className="partners-hr" />
                <PartnersCardContainer />
            </div>
            <hr className="partners-hr bottom" />
        </section>
    );
}