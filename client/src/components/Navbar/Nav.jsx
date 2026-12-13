import { NavLink } from "react-router-dom";
import { useState, useEffect , useNavigate} from "react"

import { RxHamburgerMenu } from "react-icons/rx";

import "./Nav.css";

function Navbar({pages}) {
  const [scrolled, setScrolled] = useState(false);

  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    if (menuOpen) {
      document.body.classList.add("nav-open");
    } else {
      document.body.classList.remove("nav-open");
    }

    return () => {
      document.body.classList.remove("nav-open");
    };
  }, [menuOpen]);

  useEffect(() => {
    const handleScroll = () => {
            // the X in "window.scrollY > X" is the value that dictates when the navbar collapses
            // higher value --> more scrolling before navbar collapses
            setScrolled(window.scrollY > 260);
        };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  });

  const scrollToTop = () => {
    window.scrollTo({top: 0, behavior: "smooth"});
  }
  
  return (
    <>
    {pages &&
    <nav className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
      <h1 className="logo">
        <NavLink to="/"> {/* link logo to homepage */}
          <img src="/craneslogo_circle.png"></img>
          <div className="logo-text">CRANES</div>
        </NavLink>
      </h1>

      <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
        ☰
      </button>

      <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
        {pages.map((page, index) => {
          return (
            <NavLink to={page.path} key={index} onClick={() => {setMenuOpen(!menuOpen); scrollToTop();}}>{page.title}</NavLink>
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