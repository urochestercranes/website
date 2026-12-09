import Block from "../components/Block"

import "./Page.css"


function Page({page}) {

    const blocks = [...page.blocks].sort((a, b) => a.position - b.position);
    const blockList = blocks.slice(0, blocks.length - 1);
    const finalBlock = blocks[blocks.length - 1];

    return (
        <div className="page">
            {blockList.map((block) => {
                    return <Block type={block.type} content={block.content} line={true}/>
                })
            }
            <Block type={finalBlock.type} content={finalBlock.content} line={false}/>
        </div>
    )
}

export default Page;

