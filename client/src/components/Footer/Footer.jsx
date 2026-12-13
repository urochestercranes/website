import "./Footer.css"
import { useState, useRef, useEffect } from "react";
import { NavLink } from "react-router-dom";
import {FaInstagram, FaFacebook, FaLinkedin, FaYoutube, FaEnvelope} from "react-icons/fa";
import { SiLinktree } from "react-icons/si";

function Footer({content}) {
    const [buttonText, setButtonText] = useState("Submit");
    const [email, setEmail] = useState("");

    const timerRef = useRef(null);

    useEffect(() => {
        return () => clearTimeout(timerRef.current);
    }, []);


    const on_submit_button_clicked = async (e) => {
        e.preventDefault();
        setButtonText("Loading");
        try {
            const res = await fetch('/.netlify/functions/add-to-sheet', {
                method: "POST",
                headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ 
                value: email,
                timestamp: new Date()
            }),

            });
            if (!res.ok) {
                throw new Error(`Request failed: ${res.status}`);
            }
            const data = await res.json();
            setEmail("");
            setButtonText("Success!");
        } catch (err) {
            console.log(err);
            setButtonText("Error, try again");
        } finally {
            timerRef.current = setTimeout(() => setButtonText("Submit"), 3000);
        }
    }
    return (
        <footer className="footer">
            <div className="footer-content">
                <div className= "main-text">
                    <p>Want to get involved?</p>
                    <p>Join our CCC List/Newsletter!</p>
                    <form className="subscribe-form" onSubmit={on_submit_button_clicked}>
                        <input
                            type="email"
                            placeholder="example@mail.com"
                            aria-label="Email address"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                        <button type="submit" disabled={buttonText === "Loading"}>
                            {buttonText}
                        </button>
                    </form>
                </div>
                <div className="main-text">
                    {content.contactItems.items.map((item, index) => {
                        if (item.text === "" || item.text === null) {
                            return;
                        }
                        let icon = <></>;
                        switch (item.icon) {
                            case "facebook":
                                icon = <FaFacebook />;
                                break;
                            case "instagram":
                                icon = <FaInstagram />;
                                break;
                            case "linkedin":
                                icon = <FaLinkedin />;
                                break;
                            case "youtube":
                                icon = <FaYoutube />;
                                break;
                            case "email":
                                icon = <FaEnvelope />;
                                break;
                            case "linktree":
                                icon = <SiLinktree />
                                break;
                            default:
                                icon = null;
                            }
                        return(
                            <div className="footer-row" key={index}>
                                {icon} <a href={item.link} target="_blank" rel="noreferrer">{item.text}</a>
                            </div>
                        )
                    })}
                </div>
            </div>

            <NavLink className="admin-button" to="/admin">Admin</NavLink>
        </footer>
    )
}

export default Footer;