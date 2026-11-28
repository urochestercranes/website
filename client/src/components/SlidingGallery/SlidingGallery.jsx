import "./SlidingGallery.css"
import { useState, useRef } from "react"

const IMAGE_WIDTH = 750
const OFFSET = 0.5

function SlidingGallery({ content }) {
    const images = content.items
    const n = images.length

    // render the list twice so the beginning appears after the end
    const looped = [...images, ...images]

    const [currentIndex, setCurrentIndex] = useState(0)
    const [animate, setAnimate] = useState(true)
    const trackRef = useRef(null)

    const handleNext = () => {
        if (currentIndex >= n) return // mid-snap, ignore
        setAnimate(true)
        setCurrentIndex(currentIndex + 1)
    }

    const handlePrev = () => {
        if (currentIndex <= 0) {
            // jump (no animation) to the cloned copy, then slide back one
            setAnimate(false)
            setCurrentIndex(n)
            requestAnimationFrame(() =>
                requestAnimationFrame(() => {
                    setAnimate(true)
                    setCurrentIndex(n - 1)
                })
            )
        } else {
            setAnimate(true)
            setCurrentIndex(currentIndex - 1)
        }
    }

    // after sliding onto the clone of image 0, snap back to the real image 0
    const handleTransitionEnd = () => {
        if (currentIndex >= n) {
            setAnimate(false)
            setCurrentIndex(0)
        }
    }

    return (
        <div className="gallery-block">
            <h1 className="gallery-h2">{content.title}</h1>
            <div className="gallery-row">
                <div className="viewport">
                    <div
                        className="track"
                        ref={trackRef}
                        onTransitionEnd={handleTransitionEnd}
                        style={{
                            transform: `translateX(-${(currentIndex + OFFSET) * IMAGE_WIDTH}px)`,
                            transition: animate ? "transform 0.5s ease" : "none",
                        }}
                    >
                        {looped.map((img, index) => (
                            <img key={index} src={img} alt="" />
                        ))}
                    </div>
                </div>
            </div>
            <div className="gallery-button-row">
                <button className="button-left" onClick={handlePrev} aria-label="Scroll left">&#8592;</button>
                <button className="button-right" onClick={handleNext} aria-label="Scroll right">&#8594;</button>
            </div>
        </div>
    )
}

export default SlidingGallery;