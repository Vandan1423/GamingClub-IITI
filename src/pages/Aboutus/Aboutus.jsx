import PersonContainer from "./AllTeam";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import ImageContainer from "./ImageContainer";
import InfoCardContainer from "./InfoCardContainer";

export default function Aboutus() {
    return (
        <>
            <Navbar></Navbar>
            <ImageContainer></ImageContainer>
            <InfoCardContainer></InfoCardContainer>
            <PersonContainer></PersonContainer>
            <Footer></Footer>
        </>
    );
}
