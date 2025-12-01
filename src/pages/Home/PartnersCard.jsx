export default function PartnersCard({ imgSrc, altText }) {
    return (
        <div className="partner-logo">
            <img src={imgSrc} alt={altText} />
        </div>
    );
}