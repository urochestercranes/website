import { useState, useEffect } from "react";

import "./Hero.css";

function Hero({ content }) {  

  const [fadeIn, setfadeIn] = useState(false)

  //this bit sets the "fade" for when a page changes
  useEffect(() => {
    setfadeIn(false);
    const timer = setTimeout(() => setfadeIn(true), 10);
    return() => clearTimeout(timer);
  }, [content]);

  const height = Math.max(30, content.bgImgHeight);
  const color = content.textColor ? content.textColor : "#FFF1E1";

  if (content.bgImgURL) {
    return (
    <section className="hero" style={{ backgroundImage: `url(${content.bgImgURL})`, height: `${height}vh`, color: color}}>
      <div className="hero-overlay">
        <div className={`hero-content ${fadeIn ? "fade-in" : ""}`}>
            <h1>{ content.title }</h1>
            <h2>{ content.subtitle }</h2>
            <p>{ content.info }</p>
        </div>
      </div>
    </section>
  );
}

  return (
    <section className="hero-normal-margin">
        <div className={`hero-content-normal-margin`}>
            <h1><i>{ content.title }</i></h1>
            <h2>{ content.subtitle }</h2>
            <p>{ content.info }</p>
        </div>
    </section>
  );
};

export default Hero;