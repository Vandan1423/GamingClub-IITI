export default function EventCard({img, gameName, content}) {
    return (
        <>
            <div
                className="card"
            >
                <div className="bg">
                    <img
                        src={img}
                        alt={gameName}
                        className="card-img"
                    />
                </div>
                <div className="content">
                    <h1 className="heading">{gameName}</h1>
                    <p className="info">
                        {content}
                    </p>
                </div>
            </div>
        </>
    );
}
