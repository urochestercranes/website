import Block from "../Block"

import "./Grid.css"

function Grid({ content }) {
    const blocks = [...content.blocks].sort((a, b) => a.position - b.position);
    console.log(content.columns);
    return (
        <section className="grid">
            <h2>{content?.title}</h2>
            <div className="grid-main" style={{ "--columns": content.columns }}>

                {blocks.map((block) =>{
                    return (
                    <div className="grid-item">
                        <Block type={block.type} content={block.content} line={false}/>
                    </div>
                );
                })}
            </div>
        </section>
    )
};

export default Grid;