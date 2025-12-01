import LiveEventContainer from "./LiveEventContainer";

export default function LiveEventDetails({ info }) {
    return (
        <section className="tournament-details" data-aos="fade-up">
            <div className="container">
                {info.map((eve,idx)=>{
                    return eve.isLive ? <LiveEventContainer eventName={eve.nameEvent} key={idx} gameDetails={eve.gameDetails} /> : null
                })}
            </div>
        </section>
    );
}
