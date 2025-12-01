import clubLogo from "../../assets/images/clubLogoNav.png"

export default function Logo(){
    return (
        <>
            <div className="clubInfo">
                <img src={clubLogo} alt="Club Logo" />
                <a href="#" className="name">GAMING CLUB</a>
            </div>
        </>
    )
}