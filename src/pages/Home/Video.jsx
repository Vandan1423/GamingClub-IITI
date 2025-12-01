import montage from "../../assets/images/Montage.mp4";
import "../../styles/Home/Video.css"

export default function Video() {
    return (
        <>
            <section className="top">
                <video autoPlay loop muted plays-inline="true" className="back">
                    <source
                        src={montage}
                        type="video/mp4"
                        fetchpriority="high"
                    />
                </video>
            </section>
        </>
    );
}
