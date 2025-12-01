export default function LiveEventCard({property, value, icon}) {
    return (
        <>
            <div className="detail-item">
                <i className={icon}></i>
                <h4>{property}</h4>
                <p>{value}</p>
            </div>
        </>
    );
}
