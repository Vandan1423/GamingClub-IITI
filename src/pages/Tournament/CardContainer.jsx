import TournamentCard from "./TournamentCard";
import "../../styles/Tournament/Tournament.css";

export default function CardConatiner({ type, info }) {
    return (
        <>
            <h2 className="section-title neon">{type}</h2>
            <div className="tournament-grid">
                {info.map((card, idx) => {
                    return <TournamentCard info={card} key={idx}/>;
                })}
            </div>
        </>
    );
}
