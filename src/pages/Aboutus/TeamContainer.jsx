import { motion } from "framer-motion";
import PersonCard from "./PersonCard";
import "../../styles/Aboutus/personContainer.css";

export default function TeamContainer({ info, title }) {
    return (
        <div className="team">
            {/* Heading - Staggered Fade In + Scale */}
            <motion.h1
                className="team-heading"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, ease: "easeOut" }}
            >
                {title}
            </motion.h1>

            <div className="personContainer">
                {info.map((member, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ rotateY: 90, opacity: 0, scale: 0.8 }}
                        whileInView={{ rotateY: 0, opacity: 1, scale: 1 }}
                        transition={{
                            duration: 1,
                            ease: "easeOut",
                            type: "spring",
                            stiffness: 50,
                            delay: idx * 0.1, // Staggered effect
                        }}
                        viewport={{ once: true, amount: 0.3 }}
                    >
                        <PersonCard
                            img={member.img}
                            name={member.name}
                            position={member.position}
                            team={member.team}
                            socialLinks={member.socialLinks}
                        />
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
