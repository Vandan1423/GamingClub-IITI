import "../../styles/Aboutus/PersonCard.css"
export default function PersonCard({img, name, position, team, socialLinks}) {
    return (
        <>
            <div className="personCard">
                <div className="image-section">
                    <img src={img} alt="" />
                </div>
                <div className="text-content">
                    <span className="text">{name}</span>
                    <span className="text">{position}</span>
                    <div className="social-media">
                        <a href={socialLinks.insta}><i className="fa-brands fa-instagram"></i></a>
                        <a href={socialLinks.linkedIn}><i className="fa-brands fa-linkedin"></i></a>
                        <a href={socialLinks.mailId}><i className="fa-solid fa-envelope"></i></a>
                    </div>
                </div>
            </div>
        </>
    );
}
