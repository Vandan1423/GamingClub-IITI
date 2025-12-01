import { useEffect, useState } from "react";
import img1 from "../../assets/images/image1.jpg";
import img2 from "../../assets/images/image2.jpg";
import img3 from "../../assets/images/image3.jpg";
import img4 from "../../assets/images/image4.jpg";
import Image from "./Image";
import "../../styles/Aboutus/ImageSection.css";

export default function ImageContainer() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const imgArr = [img1, img2, img3, img4];

    useEffect(() => {
        // Set scroll behavior to smooth when the component mounts
        const style = document.createElement("style");
        style.textContent = `
            body {
                scroll-behavior: smooth;
            }
        `;
        document.head.appendChild(style);

        // Cleanup the added style when the component unmounts
        return () => {
            document.head.removeChild(style);
        };
    }, []); // Empty dependency array ensures this runs once when the component mounts

    useEffect(() => {
        // Intersection Observer
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                } else {
                    entry.target.classList.remove("show");
                }
            });
        });

        const hiddenElements = document.querySelectorAll(".hidden");
        hiddenElements.forEach((el) => observer.observe(el));

        // Cleanup on component unmount
        return () => {
            hiddenElements.forEach((el) => observer.unobserve(el));
        };
    }, []);

    const nextImage = () => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % imgArr.length);
    };

    const prevImage = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex === 0 ? imgArr.length - 1 : prevIndex - 1
        );
    };

    return (
        <section className="img-section">
            <div className="hero-container">
                {imgArr.map((img, idx) => (
                    <Image
                        img={img}
                        key={idx}
                        className={idx === currentIndex ? "show" : "hidden"}
                    />
                ))}
            </div>
        </section>
    );
}
