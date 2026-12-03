import {useState} from "react";

import "./Resources.css";

function Resources({content}) {
    const [expanded, setExpanded] = useState(null);

    const set_expanded_resource = (index) => {
        if (index === expanded) {
            setExpanded(null);
        }
        else {
            setExpanded(index);
        }
    }

    console.log(content.items[0].list)

    return (
        <div className="resources-container">
            <h2>{content.title}</h2>
            {content.items.map((item, index) => {
                const isOpen = index === expanded;
                return (
                    <div key={index} className={`resource ${isOpen ? "open" : ""}`} onClick={() => set_expanded_resource(index)}>
                        <h3><span className="arrow">&#9654;</span> {item.title}</h3>
                        <div className="resource-body">
                            <div className="resource-body-inner">
                                <ul>
                                    {item.list.map((list_item, i) => (
                                        <li key={i}>{list_item}</li>
                                    ))}
                                </ul>
                                <h4>Quick Links:</h4>
                                <ul>
                                    {item.links.map((link, i) => (
                                        <li key={i}>
                                            <a href={link.url} target="_blank" rel="noreferrer">
                                                <u>{link.text}</u>
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                    );
            })}
        </div>
    )
}

export default Resources;