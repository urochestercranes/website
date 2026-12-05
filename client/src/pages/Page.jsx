import Block from "../components/Block"

import "./Page.css"


function Page({page}) {

    const blocks = [...page.blocks].sort((a, b) => a.position - b.position);

    return (
        <div className="page">
            {blocks.map((block) => {
                    return <Block type={block.type} content={block.content}/>
                })
            }
        </div>
    )
}

export default Page;

