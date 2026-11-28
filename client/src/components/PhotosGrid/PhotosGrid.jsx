import {useState} from "react";
import "./PhotosGrid.css"

function PhotosGrid({content}) {
    content.categories.sort((a, b) => b.year.localeCompare(a.year))
    const [category, setCategory] = useState(content.categories[0]);

    return (
        <>
        <div className="photos-grid-container">
            <div className="photos-grid-header-row">
                <h2>Photos</h2>
                {content.categories[1] && <div className="photos-grid-header-sub-row">
                    <button className="photos-grid-category" onClick={() => setCategory(content.categories[0])}>{content.categories[0].year}</button>
                    {content.categories.slice(1).map((category) => (
                        <button className="photos-grid-category" onClick={() => setCategory(category)}> | {category.year}</button>             
                    ))}
                </div>}
            </div>
            <div className="photos-grid">
                {category.items.map((item) => (
                    <div className="photos-grid-item">
                        <img src={item}/>
                    </div>
                ))}
            </div>
        </div>
        </>

    )
}

export default PhotosGrid;