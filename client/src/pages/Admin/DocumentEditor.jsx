import { useState } from "react";
import { FaTrash } from "react-icons/fa";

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

const HIDDEN_KEYS = ["_id", "type"];

const isPlainObject = (value) =>
  value !== null && typeof value === "object" && !Array.isArray(value);

const cloneTemplate = (template) => 
  template === undefined ? null : structuredClone(template);

function DocumentEditor({ document, setDocument, title , schema, schema_root, on_trash}) {
    const [selectedBlock, setSelectedBlock] = useState(null);
    if (!isPlainObject(document)) return null;

    const heading = title || BLOCK_NAMES[document.type];

  return (
    <div className="document-editor-container">
        <div className='admin-heading-row'>
        
            {heading && <h3>{heading}</h3>}

            {on_trash && <FaTrash className="trash-button" onClick={on_trash}/>}

        </div>

      {Object.keys(document).map((key) => {
        if (HIDDEN_KEYS.includes(key)) return null;
        const value = document[key];
        const label = key;

        if (Array.isArray(value)) {
            const itemSchema = schema?.[key]?.[0];
            

            const isBlocksArray = key === "blocks";

            const addItem = () => {
                let newItem;

                if (isBlocksArray) {
                    if (!selectedBlock) return;                     // nothing chosen yet
                    const template = schema_root?.[selectedBlock];  // e.g. schema_root["hero"]
                    if (!template) {
                    console.warn("No schema for block type:", selectedBlock, schema_root);
                    return;
                    }
                    newItem = cloneTemplate(template);
                } else {
                    newItem = cloneTemplate(schema?.[key]?.[0]);
                }

                if (newItem === null) return;
                setDocument(key, [...value, newItem]);
            };

            return (
            <div key={key} className="document-editor-row">
              <h4>{label} (Collection)</h4>

              {value.map((item, index) => {
                const removeItem = () =>
                  setDocument(
                    key,
                    value.filter((_, i) => i !== index)
                  );

                if (typeof item === "string" || typeof item === "number") {
                  return (
                    <div
                      key={index}
                      className="document-editor-field array-primitive-item"
                    >
                      <input
                        type={typeof item === "number" ? "number" : "text"}
                        value={item}
                        onChange={(e) => {
                          const newArr = [...value];
                          newArr[index] =
                            typeof item === "number"
                              ? Number(e.target.value)
                              : e.target.value;
                          setDocument(key, newArr);
                        }}
                      />
                      <FaTrash className="trash-button" onClick={removeItem} />
                    </div>
                  );
                }

                if (isPlainObject(item)) {
                  const dropdownTitle =
                    item.name || item.title || `Item ${index + 1}`;

                    const childSchema = isBlocksArray
                        ? schema_root?.[item.type]   // schema for this block's own type
                        : itemSchema;
                  return (
                    <ArrayItemDropdown
                      key={item._id || index}
                      title={dropdownTitle}
                      onTrash={removeItem}
                    >
                      <DocumentEditor
                        document={item}
                        setDocument={(k, v) => {
                          const newArr = [...value];
                          newArr[index] = { ...item, [k]: v };
                          setDocument(key, newArr);
                        }}
                        schema_root = {schema_root}
                        schema={childSchema}
                      />
                    </ArrayItemDropdown>
                  );
                }

                return null;
              })}
                
                {isBlocksArray && (
                    <select
                        value={selectedBlock ?? ""}
                        onChange={(e) => setSelectedBlock(e.target.value)}
                    >
                        <option value="" disabled>Select a block...</option>
                        {Object.entries(BLOCK_NAMES).map(([blockKey, name]) => (
                        <option key={blockKey} value={blockKey}>{name}</option>
                        ))}
                    </select>
                    )}

                    <button
                    type="button"
                    disabled={isBlocksArray && !selectedBlock}
                    onClick={addItem}
                    >
                    + Add {label}
                    </button>

            </div>
          );
        }

        if (isPlainObject(value)) {
          return (
            <DocumentEditor
              key={key}
              title={label}
              document={value}
              setDocument={(k, v) => setDocument(key, { ...value, [k]: v })}
              schema={schema?.[key]}
              schema_root = {schema_root}
            />
          );
        }

        switch (typeof value) {
          case "number":
            return (
              <div key={key} className="document-editor-field">
                <h5>{label}</h5>
                <input
                  type="number"
                  value={value}
                  onChange={(e) => setDocument(key, Number(e.target.value))}
                />
              </div>
            );

          case "boolean":
            return (
              <div key={key} className="document-editor-field">
                <h5>{label}</h5>
                <input
                  type="checkbox"
                  checked={value}
                  onChange={(e) => setDocument(key, e.target.checked)}
                />
              </div>
            );

          case "string": {
            if (key === "date") {
              return (
                <div key={key} className="document-editor-field">
                  <h5>{label} (MM/DD/YYYY)</h5>
                  <input
                    type="date"
                    value={value}
                    onChange={(e) => setDocument(key, e.target.value)}
                  />
                </div>
              );
            }

            const isLong = value.length > 80 || value.includes("\n");

            return (
              <div key={key} className="document-editor-field">
                <h5>{label}</h5>
                {isLong ? (
                  <textarea
                    value={value}
                    onChange={(e) => setDocument(key, e.target.value)}
                  />
                ) : (
                  <input
                    value={value}
                    onChange={(e) => setDocument(key, e.target.value)}
                  />
                )}
              </div>
            );
          }

          default:
            return null;
        }
      })}
    </div>
  );
}

function ArrayItemDropdown({ title, children, onTrash }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="array-dropdown">
      <div
        className="array-dropdown-header"
        onClick={() => setOpen((prev) => !prev)}
      >
        <strong>
          {open ? "▼" : "▶"} {title}
        </strong>

        <FaTrash
          onClick={(e) => {
            e.stopPropagation();
            onTrash();
          }}
          className="trash-button"
        />
      </div>

      {open && <div className="array-dropdown-body">{children}</div>}
    </div>
  );
}

export default DocumentEditor;