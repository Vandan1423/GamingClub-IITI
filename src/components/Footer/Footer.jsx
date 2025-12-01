import QuickLinks from "./QuickLinks"
import Contactus from "./Contactus"
import FooterClubInfo from "./FooterClubInfo"
import "./Footer.css"

export default function Footer(){
    return(
        <footer>
            <div className="footer-content">
                <FooterClubInfo></FooterClubInfo>
                <QuickLinks></QuickLinks>
                <Contactus></Contactus>
            </div>
            <div className="footer-bottom">&copy; 2024 Gaming Club IITI</div>
        </footer>
    )
}