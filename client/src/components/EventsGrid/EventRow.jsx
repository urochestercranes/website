import { useState } from "react";

import "./EventsGrid.css";

function EventRow({content, columns}) {
    const [expanded, setExpanded] = useState(null);
    const placeholderCount = Math.max(0, columns - content.length);
    const set_expanded_item = (index) => {
        if (expanded === index) {
            setExpanded(null);
            return;
        }
        setExpanded(index);
    }

    const isMobile = window.matchMedia("(max-width: 768px)").matches;

    return (
        <div className="event-row">
            {content.map((item, index) => {
                let expandedState = null;
                if (expanded === null) {
                    expandedState = "";
                }
                else if (index === expanded) {
                    expandedState = "expanded";
                }
                else {
                    expandedState = isMobile ? "" : "collapsed";
                }
                return (
                    <>
                    <div className={`event-row-item ${expandedState}`} onClick={() => set_expanded_item(index)}>
                        {expandedState != "collapsed" && 
                        <>
                            <div className="event-row-item-text">
                                <h3>{item.title}</h3>
                                {expandedState === "expanded" && <h3>{item.text}</h3>}
                                {expandedState === "expanded" && item.linkedPage && <a href={item.linkedPage}><u>More info</u></a>}
                            </div>
                            <img src={item.img}/>
                        </>
                        }
                    </div>
                    {Array.from({ length: placeholderCount }).map((_, i) => (
                        <div
                            key={`placeholder-${i}`}
                            className={`event-row-item placeholder ${expanded !== null ? "collapsed" : ""}`}
                            aria-hidden="true"
                        />
                    ))}
                </>
                )
            })}
        </div>
    )
}

export default EventRow;