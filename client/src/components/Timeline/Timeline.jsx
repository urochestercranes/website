import { useState }  from 'react';

import "./Timeline.css"

function Timeline({content}) {
    const [expanded, setExpanded] = useState(null);

    const set_expanded_item = (index) => {
        if (index == expanded) {
            setExpanded(null);
            return;
        }
        setExpanded(index)
    } 

    let items = content.items;
    items.sort((a, b) => new Date(a.time) - new Date(b.time));

    return (
        <div className="timeline-container">
            <h2>{content.title}</h2>
            <div className="timeline">
                {items.map((item, index) => {
                    let stateClass = "";
                    if (expanded !== null) {
                        stateClass = expanded === index ? "expanded" : "collapsed";
                    }
                    return(
                        <div key={item.title + item.time} className={`item ${index % 2 === 0 ? "top" : "bottom"}`}>
                            <div className={`item-card ${stateClass}`} onClick={()  => set_expanded_item(index)}>
                                {stateClass != "collapsed" && 
                                <>
                                    <h3>{item.title}</h3>
                                    <p>{new Date(item.time).toLocaleDateString("en-US", {
                                        month: "2-digit",
                                        day: "2-digit",
                                        year: "numeric",
                                        timeZone: "UTC",
                                        })}
                                    </p>
                                {stateClass == "expanded" && <p>{item.info}</p>}
                                </>
                                }
                            </div>
                        </div>    
                    )
                })}
            </div>
        </div>
    )

}

export default Timeline;