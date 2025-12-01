import infoImg from "../../assets/images/infoevent.jpg"
import "../../styles/Home/ClubInfo.css"

export default function ClubInfo() {
    return (
        <section className="trans">
            <h1 className="neon-text">Gaming Club IITI</h1>
            <div className="gaming-club-content">
                <p>
                    Our gaming club unites enthusiasts from all corners of the
                    world to celebrate the passion for gaming. Whether you are
                    looking to dive into casual play or take on the fiercest
                    competitors, we offer a welcoming environment for every
                    level of gamer. Join us to participate in thrilling
                    tournaments, explore new game releases, and build lasting
                    friendships. From strategy games to eSports competitions, we
                    have something for everyone.
                </p>
            </div>
            <img
                src={infoImg}
                alt="Gaming Club"
                fetchpriority="high"
            />
        </section>
    );
}
