import {useState, useEffect} from "react";

import DocumentEditor from "./DocumentEditor";

import "./Admin.css"

const BLOCK_NAMES = {
  hero: "Hero",
  grid: "Grid",
  list: "List",
  image: "Image",
  content: "Text Block",
  timeline: "Timeline",
  peoplegrid: "Team Member Grid",
  eventsgrid: "Events Grid",
  photosgrid: "Photos Grid",
  slidinggallery: "Sliding Gallery",
  calendar: "Calendar",
  blog: "Blog",
  resources: "Resources",
};

function Admin() {

    const [schemas, setSchemas] = useState({});

    const [page, setPage] = useState(null);
    const [pages, setPages] = useState([]);
    const [footer, setFooter] = useState({});
    const [title, setTitle] = useState("");
    const [blocks, setBlocks] = useState([]);

    const [newBlock, setNewBlock] = useState({});

    const [buttonText, setButtonText] = useState("Save");


    async function fetch_pages() {
        try {
            const res = await fetch('/.netlify/functions/pages');
            if (!res.ok) {
                throw new Error(`Request failed: ${res.status}`);
            }
            const data = await res.json();
            setPages(data);
        } catch (err) {
            console.log(err);
        }
    }

    async function fetch_footer() {
        try {
            const res = await fetch("/.netlify/functions/footer");
            if (!res.ok) {
                throw new Error(`Reqest failed: ${res.status}`);
            }
            const data = await res.json();
            setFooter(data);
        } catch (err) {
            console.log(err);
        }
    }

    async function fetch_schemas() {
        try {
            const res = await fetch('/.netlify/functions/schema');
            if (!res.ok) {
                throw new Error(`Request failed: ${res.status}`);
            }
            const data = await res.json();
            setSchemas(data);
        } catch (err) {
            console.log(err);
        }
    }
    useEffect(() => {
        fetch_pages();
        fetch_footer();
        fetch_schemas();
    }, []);

    const set_selected_page = (pageOption) => {
        if (page?._id === pageOption?._id) {
            setPage(null);
            return;
        }
        setPage(pageOption);
        setTitle(pageOption.title);
        setBlocks([...pageOption.blocks].sort((a, b) => a.position - b.position));
    }

    const update_page = async () => {
        try {
           const res = await fetch(`/.netlify/functions/pages?id=${page._id}`, {
                method: "PATCH",
                headers:{
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    title,
                    blocks
                }),
            });
            if (!res.ok) {
                throw new Error(`Request failed: ${res.status}`);
            }
        } catch (err) {
            console.log(err);
        }
    }

    const update_footer = async () => {
        console.log(footer);
        try {
           const res = await fetch(`/.netlify/functions/footer`, {
                method: "PATCH",
                headers:{
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    footer
                }),
            });
            if (!res.ok) {
                throw new Error(`Request failed: ${res.status}`);
            }
        } catch (err) {
            console.log(err);
        }
    }

    const admin_save_button_pressed = async () => {
        setButtonText("Loading...");
        await update_page();
        await update_footer();
        await fetch_pages();
        setButtonText("Save");
    }

    const add_new_block = () => {
        setBlocks(prev => [...prev, structuredClone(schemas[newBlock])]);
        console.log(schemas[newBlock]);
    }

    return(
        <div className="page">
            <div className="admin-page-selector">
                {pages.map((pageOption, index) => {
                    let selected = "";
                    if (page?.title == pageOption.title){
                        selected = "selected";
                    }
                    return(
                        <div key={index} className={`page-option ${selected}`} onClick={() => set_selected_page(pageOption)}> 
                            <h3>{pageOption.title}</h3>
                        </div>
                    )
                })}
            </div>
            {page && 
            <>
            <div className="page-modifier-container">
                <input type="text" value={title} onChange={e => setTitle(e.target.value)}></input>
                {blocks.map((block, index) => (
                    <DocumentEditor
                        key={block._id ?? index}
                        document={block}
                        setDocument={(key, value) =>
                        setBlocks(prev => prev.map((b, i) => (i === index ? { ...b, [key]: value } : b)))
                        }
                        schema={schemas[block.type]}
                        schema_root={schemas}
                        on_trash={() => setBlocks(prev => prev.filter((_, i) => i !== index))}
                    />
                    ))}
            </div>

            <br/>
            <br/>
            <div className="page-modifier-container">
                <h2 className="">Footer</h2>
                    <DocumentEditor
                        key={footer._id ?? -1}
                        document={footer}
                        setDocument={(key, value) =>
                            setFooter(prev => ({ ...prev, [key]: value }))
                        }
                        schema={null}
                        schema_root={null}
                        on_trash={null}
                    />
            </div>

            <select
                value={newBlock ?? ""}
                onChange={(e) => setNewBlock(e.target.value)}
                >
                <option value="" disabled>
                    Select a block...
                </option>
                {Object.entries(BLOCK_NAMES).map(([key, name]) => (
                    <option key={key} value={key}>
                    {name}
                    </option>
                ))}
            </select>
            <button className="document-editor-row-button" onClick={() => add_new_block()}>+ Add New Block</button>

            <button className="admin-save-button" disabled={buttonText === "Loading..."} onClick={() => admin_save_button_pressed()}>{buttonText}</button>
            </>
            }
        </div>
    )
}

export default Admin;