import { useState, useEffect } from "react";
import EventCard from "./EventCard";
import "../../styles/Home/EventGallery.css";
import valorant from "../../assets/images/valo_home.jpg";
import tekken from "../../assets/images/tekken_home.jpg";
import rl from "../../assets/images/rl_home.jpg";
import minecraft from "../../assets/images/minecrraft.jpg";
import fifa from "../../assets/images/fifa.jpg";
import bgmi from "../../assets/images/bgmi.jpg";
import cr from "../../assets/images/CR.png";
import csgo from "../../assets/images/CSGo.jpg";
import { v4 as uuidv4 } from "uuid";

export default function EventGallery() {
    const allCards = [
        {
            img: valorant,
            gameName: "Valorant",
            content: "Valorant is a tactical, team-based FPS by Riot Games, combining precise shooting mechanics with unique character abilities.",
            id: uuidv4(),
        },
        {
            img: rl,
            gameName: "Rocket League",
            content: "Rocket League is a high-octane blend of soccer and rocket-powered cars, where players compete in fast-paced matches.",
            id: uuidv4(),
        },
        {
            img: fifa,
            gameName: "FIFA",
            content: "FIFA is a popular football video game series by EA that allows players to simulate football matches and compete in various leagues worldwide.",
            id: uuidv4(),
        },
        {
            img: minecraft,
            gameName: "Minecraft",
            content: "Minecraft is a chaotic and colorful multiplayer party game where players compete in wild obstacle courses and hilarious mini-games.",
            id: uuidv4(),
        },
        {
            img: bgmi,
            gameName: "BGMI",
            content: "BGMI is a popular battle royale, designed for Indian players. It has a strategic gameplay where 100 players compete to be the last one standing.",
            id: uuidv4(),
        },
        {
            img: tekken,
            gameName: "Tekken",
            content: "Mortal Kombat is a legendary fighting game franchise known for its intense combat, iconic characters, and brutal finishers.",
            id: uuidv4(),
        },
        {
            img: csgo,
            gameName: "CS 2",
            content: "CS2 is the latest installment in the iconic FPS series, featuring better graphics, gameplay mechanics, and enhanced tactical elements.",
            id: uuidv4(),
        },
        {
            img: cr,
            gameName: "Clash Royale",
            content: "CR is a real-time strategy game where players battle opponents in dynamic arenas using a custom deck of cards featuring troops, spells, and buildings.",
            id: uuidv4(),
        },
    ];

    const [currentSet, setCurrentSet] = useState(0);
    const [cardsPerSet, setCardsPerSet] = useState(window.innerWidth <= 1024 ? 2 : 4);

    useEffect(() => {
        const handleResize = () => setCardsPerSet(window.innerWidth <= 1024 ? 2 : 4);
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const totalSets = Math.ceil(allCards.length / cardsPerSet);
    const visibleCards = allCards.slice(currentSet * cardsPerSet, (currentSet + 1) * cardsPerSet);

    return (
        <section className="cards" id="gallery-to">
            <h1 className="Heading-cards">EVENT GALLERY</h1>
            <div className="flex">
                {visibleCards.map(({ img, gameName, content, id }) => (
                    <EventCard key={id} img={img} gameName={gameName} content={content} />
                ))}
            </div>
            <div className="navigation-buttons">
                <button className="nav-btn" onClick={() => setCurrentSet((prev) => Math.max(prev - 1, 0))} disabled={currentSet === 0}>
                    &lt; Previous
                </button>
                <button className="nav-btn" onClick={() => setCurrentSet((prev) => Math.min(prev + 1, totalSets - 1))} disabled={currentSet === totalSets - 1}>
                    Next &gt;
                </button>
            </div>
        </section>
    );
}