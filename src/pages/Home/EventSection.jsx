import EventCard from "./EventCard";

export default function ({ info }) {
    return (
        <>
            <div className="flex">
                {info.map((card) => {
                    return <EventCard
                        img={card.img}
                        gameName={card.gameName}
                        content={card.content}
                        key={card.id}
                    ></EventCard>;
                })}
            </div>
        </>
    );
}
