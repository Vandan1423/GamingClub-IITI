import { useState, useEffect } from "react";
import GameBanner from "./GameBanner";
import "../../styles/Tournament/Banner.css";

export default function BannerContainer({ bannerInfo }) {
    // Find if any banner is live
    const liveIndex = bannerInfo.findIndex((banner) => banner.isLive);

    // If no live event, pick a random one on page load
    const initialIndex =
        liveIndex !== -1
            ? liveIndex
            : Math.floor(Math.random() * bannerInfo.length);

    // State to track active banner
    const [isActive, setIsActive] = useState(initialIndex);
    // Handle next button click
    function handleNextClick() {
        setIsActive((prevIndex) => (prevIndex + 1) % bannerInfo.length);
    }

    // Handle previous button click
    function handlePrevClick() {
        setIsActive(
            (prevIndex) =>
                (prevIndex - 1 + bannerInfo.length) % bannerInfo.length
        );
    }

    return (
        <section className="banner">
            <div className="slider">
                {bannerInfo.map((banner, index) => (
                    <GameBanner
                        key={index}
                        banner={banner}
                        isActive={isActive === index}
                    />
                ))}
            </div>
            <div className="navigation">
                <span className="prev-btn" onClick={handlePrevClick}>
                    <i className="fa-solid fa-chevron-left fa-3x"></i>
                </span>
                <span className="next-btn" onClick={handleNextClick}>
                    <i className="fa-solid fa-chevron-right fa-3x"></i>
                </span>
            </div>
        </section>
    );
}
