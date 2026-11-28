import "./SlidingGallery.css"
import { useState, useRef, useEffect } from "react"

//the way this one works is a little confusing
//basically, there's a viewport that's exactly the width of 1 image
//and behind the viewport, there's a number of images arranged horizontally that stretch outside of the viewport
//so, when the gallery "slides", it's really just transposing the images behind the viewport one "image unit" to the left or right
function SlidingGallery({ content }) {
    const images = content.items

    const [currentIndex, setCurrentIndex] = useState(0)
    const trackRef = useRef(null)

    const handleNext = () => {
        setCurrentIndex((prev) => (prev >= images.length - 1 ? 0 : prev + 1))
    }

    const handlePrev = () => {
        setCurrentIndex((prev) => (prev <= 0 ? images.length - 1 : prev - 1))
    }

    return(
        <div className="gallery-block">
            <h1 className="gallery-h1">{content.title}</h1>
            <div className="gallery-row">
                <button className="button-left" onClick={() => handlePrev()} alt="Scroll Left.">&#10094;</button>
                <div className="viewport">
                    <div className="track" ref={trackRef} style={{transform : `translateX(-${currentIndex * 100}%)`}}>
                        {images.map((img, index) => {
                        return <img key={index} src={img}></img>
                    })}
                    </div>
                </div>
                <button className="button-right" onClick={() => handleNext()} alt="Scroll right.">&#10095;</button>
            </div>
        </div>
    )
}

export default SlidingGallery;