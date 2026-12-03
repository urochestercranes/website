import {useState, useEffect} from 'react';
import { FaTrash } from "react-icons/fa";


function DocumentEditor ({document, setDocument, schema}) {
    const block_names = {
        "hero" : "Hero",
        "grid" : "Grid",
        "list" : "List",
        "image" : "Image",
        "content" : "Text Block",
        "timeline" : "Timeline",
        "peoplegrid" : "Team Member Grid",
        "eventsgrid" : "Events Grid",
        "photosgrid" : "Photos Grid",
        "slidinggallery" : "Sliding Gallery",
        "calendar" : "Calendar",
        "blog" : "Blog",
        "resources" : "Resources"

    };
    return (
        <div className="document-editor-container">
            <h4>{block_names[document.type]}</h4>
            {Object.keys(document).map((key) => {
                if (key === "_id" || key === "type"){
                    return;
                }
                let label = key;
                if (Array.isArray(value)) {
                    return (
                        <div key={key} className="document-editor-row">
                        <h4>{label} (Collection)</h4>

                        {// for every element in the array map it to a dropdown containing a recursive documentFields call
                        //the dropdown is listed as a function at the end of this doc
                        document[key].map((item, index) => {
                            const dropdownTitle =
                                item?.name ||
                                item?.title ||
                                `Item ${index + 1}`;

                            return (
                                <ArrayItemDropdown
                                    key={item._id || index}
                                    title={dropdownTitle}
                                    // if trash hit then splice the item out of the array
                                    onTrash={() => {
                                        setData(prev => {
                                        const current = [...prev[key]];
                                        current.splice(index, 1);
                                        return { ...prev, [key]: current };
                                        });
                                    }}
                                >
                                <DocumentEditor
                                    document={item}
                                    setDocument={(updatedItem) => {
                                    setData(prev => {
                                        //this is the function that helps the edit propogation in the recursion work
                                        //when an array element gets edited, propogate changes up by one layer
                                        const newArr = [...prev[key]];

                                        // editing array elements actually returns the edit function, because it's a nested component, so it passes the function back up instead of the object
                                        // this fixes that issue
                                        const resolved = typeof updatedItem === "function" ? updatedItem(prev[key][index]) : updatedItem;
                                        newArr[index] = resolved;
                                        return { ...prev, [key]: newArr };
                                    });
                                    }}
                                />
                                </ArrayItemDropdown>
                            );
                            })}
                            {/*
                            <button 
                            type="button"
                            className="add-item-btn"
                            onClick={() => {
                                //adds element to the array, nothing too crazy
                                //key aspect here is data.schema, which is stored in every document with an array
                                //the schema outlines what a new array element must contain
                            setData(prev => ({
                                ...prev,
                                [key]: [...(prev[key] || []), data.schema]
                            }));
                            }}
                            >
                            + Add Item
                        </button>
                        */}
                        </div>
                    );
                    }
                switch (typeof(document[key])) {
                    case "number" :
                        return (
                            <div key={key} className="document-editor-field">
                                <h5>{label}</h5>
                                <input
                                type="number"
                                value={document[key]}
                                onChange={e => setDocument(key, Number(e.target.value))}
                                />
                            </div>
                        )
                    case "boolean" :
                        return (
                            <div key={key} className="document-editor-field">
                                <h5>{label}</h5>
                                <input
                                type="checkbox"
                                checked={document[key]}
                                onChange={e => setDocument(key, e.target.checked)}
                                />
                            </div>
                        );
                    case "string" :
                        if(key === "date"){
                            return (
                                <div key={key} className="document-editor-field">
                                    <h5>{label} (MM/DD/YYYY)</h5>
                                    <input
                                    type= "date"
                                    value={document[key]}
                                    onChange={e => setDocument(key, e.target.value)}
                                    />
                                </div>
                                );
                        }

                        console.log(document[key])
                        const isLong = document[key].length > 80 || document[key].includes("\n");

                        return (
                        <div key={key} className="document-editor-field">
                            <h5>{label}</h5>
                            {isLong ? (
                            <textarea
                                value={document[key]}
                                onChange={e => setDocument(key, e.target.value)}
                            />
                            ) : (
                            <input
                                value={document[key]}
                                onChange={e => setDocument(key, e.target.value)}
                            />
                            )}
                        </div>
                        );
                    case "object" :
                        return <DocumentEditor document={document[key]} setDocument={(key, value) => setDocument(prev => prev.map((b, i) => (i === index ? { ...b, [key]: value } : b)))}></DocumentEditor>
                    default :
                        return null;
                }
            })}
        </div>
    )
}

function ArrayItemDropdown({ title, children, onTrash }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="array-dropdown">
      <div className="array-dropdown-header" onClick={() => setOpen(prev => !prev)}>
        <strong>
          {open ? "▼" : "▶"} {title}
        </strong>

        <FaTrash onClick={onTrash} />
      </div>

      {open && (
        <div className="array-dropdown-body">
          {children}
        </div>
      )}
    </div>
  );
}

export default DocumentEditor;