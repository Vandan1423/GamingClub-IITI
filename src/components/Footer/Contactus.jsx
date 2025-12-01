export default function Contactus() {
    return (
        <>
            <div className="footer-section contact-form" id="contactForm">
                <h2>Contact Us</h2>
                <form action="../queries" method="post">
                    <input
                        type="email"
                        name="email"
                        className="text-input contact-input"
                        placeholder="Your email address..."
                    />
                    <textarea
                        name="message"
                        className="text-input contact-input"
                        placeholder="Your message..."
                    ></textarea>
                    <button type="submit" className="btn btn-big contact-btn">
                        <i className="fas fa-envelope"></i> Send
                    </button>
                </form>
            </div>
        </>
    );
}
