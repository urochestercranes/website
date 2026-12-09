import "./Footer.css"
import { NavLink } from "react-router-dom";
import {FaInstagram, FaFacebook, FaLinkedin, FaYoutube, FaEnvelope} from "react-icons/fa";
import { SiLinktree } from "react-icons/si";

function Footer({content}) {

    return (
        <footer className="footer">
            <div className="footer-content">
                <div className= "main-text">
                    <p>Want to get involved?</p>
                    <p>Join our CCC List/Newsletter!</p>
                    <form className="subscribe-form">
                        <input
                            type="email"
                            placeholder="example@mail.com"
                            aria-label="Email address"
                            required
                        />
                        <button type="submit">Subscribe</button>
                    </form>
                </div>
                <div className="main-text">
                    {content.contactItems.items.map((item, index) => {
                        if (item.text === "" || item.text === null) {
                            return;
                        }
                        let icon = <></>;
                        console.log(item.icon)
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