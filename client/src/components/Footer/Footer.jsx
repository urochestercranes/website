import "./Footer.css"
import { NavLink } from "react-router-dom";

import List from "../List/List"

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
                    <List content={content.contactItems} inverted={true} ></List>
                </div>
            </div>

            <NavLink className="admin-button" to="/admin">Admin</NavLink>
        </footer>
    )
}

export default Footer;