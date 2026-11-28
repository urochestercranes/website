import "./PeopleGridPopup.css"

import { useEffect, useState } from "react"

function PeopleGridPopup({selectedMember, onClose}){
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
                <img src={selectedMember.img || "/profile-pic-default.png"} className="popup-image"/>
                <h2>{selectedMember.name}</h2>
                <h4>{selectedMember.position}</h4>
                <p>{selectedMember.bio}</p>
                {selectedMember.motivation && <p>{selectedMember.motivation}</p>}
            </div>
        </div>
    );
};

export default PeopleGridPopup;