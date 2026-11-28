import {useState} from "react";
import PeopleGridPopup from "./PeopleGridPopup";
import "./PeopleGrid.css"

function PeopleGrid({content}) {
    content.categories.sort((a, b) => b.year.localeCompare(a.year))
    const [category, setCategory] = useState(content.categories[0]);
    const [selectedMember, setSelectedMember] = useState(null);
    return (
        <>
        <div className="people-grid-container">
            <div className="people-grid-header-row">
                <h2>{category.title}</h2>
                {content.categories[1] && <div className="people-grid-header-sub-row">
                    <button className="people-grid-category" onClick={() => setCategory(content.categories[0])}>{content.categories[0].year}</button>
                    {content.categories.slice(1).map((category) => (
                        <button className="people-grid-category" onClick={() => setCategory(category)}> | {category.year}</button>             
                    ))}
                </div>}
            </div>
            <div className="people-grid">
                {category.items.map((item) => (
                    <div className="people-grid-item" onClick={() => setSelectedMember(item)}>
                        <img src={item.img ? item.img : "/profile-pic-default.png"}/>
                        <h3 className="h3-no-margin">{item.name}</h3>
                        <p>{item.position}</p>
                    </div>
                ))}
            </div>
        </div>
        {content.clickable && selectedMember && <PeopleGridPopup selectedMember={selectedMember} onClose={() => setSelectedMember(null)}/>}
        </>

    )
}

export default PeopleGrid;