import { motion } from "framer-motion";

import BannerContainer from "./BannerContainer";
import Navbar from "../../components/Navbar/Navbar.jsx";
import Footer from "../../components/Footer/Footer.jsx";
import LiveEventDetails from "./LiveEventDetails.jsx";
import CardConatiner from "./CardContainer.jsx";
import { bannerInfo, tournaments } from "./data.js";

export default function Tournament() {
    let previousTournaments = tournaments.filter((eve) => eve.isPrevious);
    let upcomingTournaments = tournaments.filter((eve) => eve.isUpcoming);

    return (
        <>
            <Navbar />

            {/* Banner Section */}
            <motion.div 
                initial={{ opacity: 0, y: -50 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                viewport={{ once: false, amount: 0.2 }} 
                transition={{ duration: 1 }}
            >
                <BannerContainer bannerInfo={bannerInfo} />
            </motion.div>

            {/* Live Event Details */}
            <motion.div 
                initial={{ opacity: 0, y: 50 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                viewport={{ once: false, amount: 0.2 }} 
                transition={{ duration: 1 }}
            >
                <LiveEventDetails info={bannerInfo} />
            </motion.div>

            {/* Previous Tournaments */}
            <motion.div 
                initial={{ opacity: 0, x: -100 }} 
                whileInView={{ opacity: 1, x: 0 }} 
                viewport={{ once: false, amount: 0.2 }} 
                transition={{ duration: 1 }}
            >
                <CardConatiner type="Previous Tournament" info={previousTournaments} />
            </motion.div>

            {/* Upcoming Tournaments */}
            <motion.div 
                initial={{ opacity: 0, x: 100 }} 
                whileInView={{ opacity: 1, x: 0 }} 
                viewport={{ once: false, amount: 0.2 }} 
                transition={{ duration: 1 }}
            >
                <CardConatiner type="Upcoming Tournament" info={upcomingTournaments} />
            </motion.div>

            <Footer />
        </>
    );
}
