import Block from "../Block"

import "./Grid.css"

function Grid({ content }) {
    const blocks = [...content.blocks].sort((a, b) => a.position - b.position);
    return (
        <section className="grid">
            <h2>{content?.title}</h2>
            <div className="grid-main" style={{
                    gridTemplateColumns: `repeat(${content.columns}, 1fr)`,
                    gridTemplateRows: `repeat(${content.rows}, 1fr)`,
                }}>

                {blocks.map((block) =>{
                    return (
                    <div className="grid-item">
                        <Block type={block.type} content={block.content}/>
                    </div>
                );
                })}
            </div>
        </section>
    )
};

export default Grid;