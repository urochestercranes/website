import { NavLink } from "react-router-dom";
import { useState, useEffect , useNavigate} from "react"

import { RxHamburgerMenu } from "react-icons/rx";



import "./Nav.css";

function Navbar({pages}) {
  // scroll functionality, changes height and transparency when scrolling to match background 

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
            // the X in "window.scrollY > X" is the value that dictates when the navbar collapses
            // higher value --> more scrolling before navbar collapses
            setScrolled(window.scrollY > 260);
        };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  });
  
  return (
    <>
    {pages &&
    <nav className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
      <h1 className="logo">
        <NavLink to="/"> {/* link logo to homepage */}
          <img src="/craneslogo_circle.png"></img>
          CRANES
        </NavLink>
      </h1>

      <ul className={`nav-links`}>
        {pages.map((page, index) => {
          return (
            <NavLink to={page.path} key={index} onClick={() => setActive(page.title)}>{page.title}</NavLink>
          )
        })}

      <a className="nav-links donate-button" href="https://securelb.imodules.com/s/1676/giving19/giving19.aspx?sid=1676&gid=2&pgid=13976&bledit=1&sort=1&appealcode=24C2S+" target ="_blank" rel="noreferrer">
        Donate
      </a> 
      </ul>
    </nav>
    }
    </>
  );
}

export default Navbar;