import {useState, useEffect} from "react";

import DocumentEditor from "./DocumentEditor";

import "./Admin.css"

function Admin() {

    const [schemas, setSchemas] = useState({});

    const [page, setPage] = useState(null);
    const [pages, setPages] = useState([]);
    const [title, setTitle] = useState("");
    const [blocks, setBlocks] = useState([]);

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
        fetch_schemas();
    }, []);

    const set_selected_page = (pageOption) => {
        if (page?._id === pageOption?._id) {
            setPage(null);
            return;
        }
        setPage(pageOption);
        setTitle(pageOption.title);
        setBlocks(pageOption.blocks);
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

    const admin_save_button_pressed = async () => {
        setButtonText("Loading...");
        await update_page();
        await fetch_pages();
        setButtonText("Save");
    }

    console.log(schemas);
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
                {blocks.map((block, index) => {
                    return(<DocumentEditor key={index} document={block} setDocument={(key, value) => setBlocks(prev => prev.map((b, i) => (i === index ? { ...b, [key]: value } : b)))} schema={schemas[block.type]}></DocumentEditor>)
                })}
                
                {/*
                *   we know each page has a title and blocks
                *   so we can set a title modifier here
                *   and a map from each block in the blocks array to documenteditor, also containing the full schema (w/ sub-schemas) for each block
                *   the pass of sub-schema ensures that adding new elements to arrays in blocks doesn't miss a schema
                *   within each block, need to render name and content --> string and object
                * 
                * 
                */}
            </div>

            <button className="admin-save-button" disabled={buttonText === "Loading..."} onClick={() => admin_save_button_pressed()}>{buttonText}</button>
            </>
            }
        </div>
    )
}

export default Admin;