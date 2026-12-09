import "./Block.css"

import Hero from "./Hero/Hero"
import Grid from "./Grid/Grid"
import List from "./List/List"
import Image from "./Image/Image"
import Content from "./Content/Content"
import Timeline from "./Timeline/Timeline"
import PeopleGrid from "./PeopleGrid/PeopleGrid"
import EventsGrid from "./EventsGrid/EventsGrid"
import PhotosGrid from "./PhotosGrid/PhotosGrid"
import SlidingGallery from "./SlidingGallery/SlidingGallery";
import Calendar from "./Calendar/Calendar";
import Blog from "./Blog/Blog";
import Resources from "./Resources/Resources";

function Block({type, content, line = true}) {
    let element = <></>;
    switch (type) {
        case "hero" :
            return <Hero content={content}/>;
            break;
        case "grid" :
            element = <Grid content={content}/>;
            break;
        case "list" :
            element = <List content={content}/>;
            break;
        case "image" :
            element = <Image content={content}/>;
            break;
        case "content" :
            element = <Content content={content}/>;
            break;
        case "timeline" :
            element = <Timeline content={content}/>;
            break;
        case "peoplegrid" :
            element= <PeopleGrid content={content}/>;
            break;
        case "eventsgrid" :
            element=<EventsGrid content={content}/>;
            break;
        case "photosgrid" : 
            element = <PhotosGrid content={content}/>;
            break;
        case "slidinggallery" :
            element = <SlidingGallery content={content}/>;
            return element;
        case "calendar":
            element = <Calendar content = {content}/>;
            break;
        case "blog":
            element = <Blog content={content}/>
            break;
        case "resources":
            element = <Resources content = {content}/>;
            break;
        default :
            element = null;
    }

    return (
        <div className={line ? "block line" : "block"}>
            {element}
        </div>
    );
}

export default Block;