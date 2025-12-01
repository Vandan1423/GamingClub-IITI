import LiveEventCard from "./LiveEventCard";
import "../../styles/Tournament/LiveEventDetails.css"

export default function LiveEventContainer({eventName, gameDetails}) {
    return (
        <>
            <h1 className="section-title neon">{eventName}</h1>
            <div className="display-grid">
                {gameDetails.map((obj, index) => {
                    return (
                        <LiveEventCard
                            key={index}
                            property={obj.property}
                            value={obj.value}
                            icon={obj.icon}
                        />
                    );
                })}
            </div>
        </>
    );
}
