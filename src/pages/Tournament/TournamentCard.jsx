export default function TournamentCard({ info }) {
    return (
        <>
            <div className="box">
                <div className="card-inner">
                    <div className="card-front">
                        <img src={info.img} alt="Image" />
                        <h3>{info.eventName}</h3>
                    </div>
                    <div className="card-back">
                        <h3>{info.eventName}</h3>
                        <p>{info.content}</p>
                        <a href={info.postLink} className="learn-more">
                            Learn More
                        </a>
                    </div>
                </div>
            </div>
        </>
    );
}
