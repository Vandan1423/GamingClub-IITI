export default function GameBanner({ banner, isActive }) {
    return (
        <>
            <div className={`slide ${isActive ? "active" : ""}`}>
                <img src={banner.bannerImg} alt="Event Poster" fetchpriority="high" />
                <div className="left-info">
                    <div className="penetrte-blur">
                        <h1>{banner.leftEventName}</h1>
                    </div>
                    <div className="content">
                        <h3>{banner.nameEvent}</h3>
                        <p>{banner.content}</p>
                        <a href="#" className="btn">
                            {banner.isLive ? "Register Here" : "Not Live"}
                        </a>
                    </div>
                </div>
                <div className="right-info">
                    <h1>{banner.rightEventName}</h1>
                </div>
            </div>
        </>
    );
}