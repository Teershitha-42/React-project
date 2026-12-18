
import './Contact.css';
import { useState } from 'react';

function Contact() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [message, setMessage] = useState("");

    function submit(e) {
        e.preventDefault();

        alert("Thank you " + name + "! Your message has been submitted.");

        setName("");
        setEmail("");
        setPhone("");
        setMessage("");
    }

    return (
        <>
            <div className="contact">

                {/* Contact Banner */}
                <div className="contact-hero">
                    <h1>Contact Us</h1>
                    <p>We would love to hear from you!</p>
                </div>

                {/* Contact Information */}
                <div className="contact-info">

                    <div className="info-card">
                        <h2>📞</h2>
                        <h3>Phone</h3>
                        <p>+91 9876543210</p>
                    </div>

                    <div className="info-card">
                        <h2>📧</h2>
                        <h3>Email</h3>
                        <p>support@foodiehub.com</p>
                    </div>

                    <div className="info-card">
                        <h2>📍</h2>
                        <h3>Location</h3>
                        <p>Hyderabad, India</p>
                    </div>

                </div>

                {/* Contact Form */}
                <div className="contact-container">

                    <div className="contact-text">
                        <h2>Get In Touch</h2>
                        <p>
                            Have questions, feedback or suggestions?
                            Fill out the form and we will get back to you.
                        </p>
                    </div>

                    <form className="contact-form" onSubmit={submit}>

                        <input
                            type="text"
                            placeholder="Enter your name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />

                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />

                        <input
                            type="tel"
                            placeholder="Enter your phone number"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            required
                        />

                        <textarea
                            placeholder="Enter your message"
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            required
                        ></textarea>

                        <button type="submit">Send Message</button>

                    </form>

                </div>

            </div>
        </>
    );
}

export default Contact;
