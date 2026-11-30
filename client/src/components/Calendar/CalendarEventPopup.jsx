import { useEffect, useState } from "react"

import "./Calendar.css";

function CalendarEventPopup({event, onClose}){
    const [visible, setVisible] = useState(false)

    useEffect(() => {
        setVisible(true); 

        document.body.classList.add("no-scroll"); //prevent scrolling on rest of site

        const handleEsc = (e) => {
        if (e.key === "Escape") onClose();
        };
        window.addEventListener("keydown", handleEsc);

        return () => {
        document.body.classList.remove("no-scroll");
        window.removeEventListener("keydown", handleEsc);
        };
    }, [onClose]);

    //overlay onClick closes function if you click outside of the box
    //content onClick prevents click passthrough so you don't accidentally click "behind" the box
    return(
        <div className={`popup-overlay ${visible ? "show" : ""}`} onClick={onClose}>
            <div className={`popup-content ${visible ? "show" : ""}`} onClick={(e) => e.stopPropagation()}>
                <button className="popup-close" onClick={onClose} aria-label="Close team member popup.">
                    X
                </button>
                <h3>{event.title} - {new Date(event.date).toLocaleDateString("en-US", { month: "2-digit", day: "2-digit", year: "numeric"})}</h3>
                <p>{event.text}</p>
                <a href={event.instagram} target="_blank" rel="noreferrer"><u>See More about this event!</u></a>
            </div>
        </div>
    );
};

export default CalendarEventPopup;