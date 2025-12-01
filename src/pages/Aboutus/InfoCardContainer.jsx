import InfoCard from "./InfoCard";
import "../../styles/Aboutus/InfoCardContainer.css";

export default function InfoCardContainer() {
  const info = [
    {
      heading: "OUR MISSION",
      description:
        "Our mission is to bring together gamers from all walks of life, fostering a vibrant and inclusive community where the love for gaming and the bonds of friendship thrive. Whether you’re a competitive eSports enthusiast, a fan of casual multiplayer sessions, or someone passionate about the creativity behind game design, this is your place to belong. Together, let’s create an environment where everyone feels welcome, and let’s craft unforgettable memories that celebrate our shared passion for gaming!",
    },
    {
      heading: "OUR AIM",
      description:
        "We’re envisioning a future where gaming evolves far beyond just entertainment. Imagine a world where games become a powerful platform for driving innovation, solving complex real-world problems, and building meaningful global connections. Gaming has the potential to unite people, inspire creativity, and push the boundaries of what’s possible. Together, we’ll embark on a journey to unlock achievements that extend far beyond the screen, shaping a future where gaming becomes a catalyst for progress and endless opportunities.",
    },
  ];

  return (
    <div className="info-card-container">
      {info.map((card, index) => (
        <InfoCard
          key={index}
          heading={card.heading}
          description={card.description}
        />
      ))}
    </div>
  );
}