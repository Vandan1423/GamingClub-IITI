import PartnersCard from "./PartnersCard";
import geekBees from "../../assets/images/geekBees.jpg";
import fourHm from "../../assets/images/4hm.jpg";
import partner3 from "../../assets/images/partner.jpg";
import skoar from "../../assets/images/skoar.png";
import noobstorm from "../../assets/images/noobstorm.png";
import asusRog from "../../assets/images/ROG.png";

export default function PartnersCardContainer() {
    const partners = [
        { imgSrc: geekBees, altText: "Geek Bees" },
        { imgSrc: fourHm, altText: "4hm Esports" },
        { imgSrc: partner3, altText: "Partner 3" },
        { imgSrc: skoar, altText: "Partner 4" },
        { imgSrc: noobstorm, altText: "Partner 5" },
        { imgSrc: asusRog, altText: "Partner 6" },
    ];

    return (
        <div className="partners-logos">
            {partners.map((partner, index) => (
                <PartnersCard key={index} imgSrc={partner.imgSrc} altText={partner.altText} />
            ))}
        </div>
    );
}